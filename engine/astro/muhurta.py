import swisseph as swe
from datetime import date, timedelta
from typing import Optional

from astro.kundli import _julian_day, get_ayanamsa, NAKSHATRAS, SIGNS, SWE_IDS, PLANET_NAMES_BY_ID

AUX_MUHURTA = {
    "Ashwini": ["Travel", "Business Launch"],
    "Bharani": ["House Warming"],
    "Krittika": ["Travel"],
    "Rohini": ["Wedding", "Business Launch", "Naming Ceremony"],
    "Mrigashira": ["Wedding", "Travel"],
    "Ardra": [],
    "Punarvasu": ["Business Launch", "Travel"],
    "Pushya": ["Business Launch", "House Warming"],
    "Ashlesha": [],
    "Magha": ["House Warming"],
    "Purva Phalguni": ["Wedding"],
    "Uttara Phalguni": ["Wedding", "Business Launch"],
    "Hasta": ["Wedding", "Business Launch"],
    "Chitra": ["Wedding", "Business Launch"],
    "Swati": ["Business Launch", "Travel"],
    "Vishakha": ["Business Launch"],
    "Anuradha": ["Wedding", "Business Launch"],
    "Jyeshtha": [],
    "Mula": [],
    "Purva Ashadha": ["Travel"],
    "Uttara Ashadha": ["Wedding", "Business Launch"],
    "Shravana": ["Travel", "House Warming"],
    "Dhanishtha": ["Business Launch", "House Warming"],
    "Shatabhisha": [],
    "Purva Bhadrapada": [],
    "Uttara Bhadrapada": ["Wedding"],
    "Revati": ["Travel", "Business Launch"],
}

EVENT_GOOD_DAYS = {
    "Wedding": [0, 2, 3, 5],
    "Business Launch": [0, 3, 4],
    "Travel": [0, 2, 3, 5],
    "House Warming": [1, 3, 5],
    "Naming Ceremony": [1, 3, 5],
}

DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

PLANET_GOOD = {
    "Wedding": ["Venus", "Jupiter", "Mercury"],
    "Business Launch": ["Jupiter", "Mercury", "Mars"],
    "Travel": ["Mercury", "Jupiter", "Sun"],
    "House Warming": ["Jupiter", "Venus", "Moon"],
    "Naming Ceremony": ["Mercury", "Jupiter", "Venus"],
}

PLANET_BAD = {
    "Wedding": ["Saturn", "Rahu", "Ketu", "Mars"],
    "Business Launch": ["Saturn", "Rahu", "Ketu"],
    "Travel": ["Saturn", "Rahu"],
    "House Warming": ["Saturn", "Rahu", "Ketu", "Mars"],
    "Naming Ceremony": ["Saturn", "Rahu", "Ketu", "Mars"],
}


def _get_moon_nak_idx(jd: float) -> int:
    raw = swe.calc_ut(jd, 1, swe.FLG_SWIEPH | swe.FLG_SPEED)[0]
    ayanamsa = get_ayanamsa(jd)
    sid_lon = (raw[0] - ayanamsa) % 360
    return int(sid_lon / 13.3333333)


def _calc_planet_brief(jd: float, swe_pid: int) -> dict:
    raw = swe.calc_ut(jd, swe_pid, swe.FLG_SWIEPH | swe.FLG_SPEED)[0]
    tropical_lon = raw[0] % 360
    ayanamsa = get_ayanamsa(jd)
    sid_lon = (tropical_lon - ayanamsa) % 360
    return {
        "sign": SIGNS[int(sid_lon / 30)],
        "degree": round(sid_lon % 30, 2),
        "retrograde": raw[3] < 0,
    }


def _score_date(dt: date, jd: float, event_type: str) -> dict:
    score = 0
    reasons = []

    weekday = dt.weekday()
    if weekday in EVENT_GOOD_DAYS.get(event_type, []):
        score += 2
        reasons.append(f"Good weekday ({DAY_NAMES[weekday]})")
    else:
        reasons.append(f"Avoid {DAY_NAMES[weekday]}")

    nak_idx = _get_moon_nak_idx(jd)
    nak_name = NAKSHATRAS[nak_idx] if nak_idx < len(NAKSHATRAS) else "Unknown"
    good_for = AUX_MUHURTA.get(nak_name, [])
    if event_type in good_for:
        score += 3
        reasons.append(f"{nak_name} nakshatra is favorable")
    elif not good_for:
        reasons.append(f"{nak_name} nakshatra is unfavorable")
        score -= 1
    else:
        reasons.append(f"{nak_name} nakshatra is neutral")
        score += 1

    planet_positions = {}
    for swe_pid in [0, 1, 2, 3, 4, 5, 6, 10]:
        pname = PLANET_NAMES_BY_ID.get(swe_pid, "Unknown")
        planet_positions[pname] = _calc_planet_brief(jd, swe_pid)

    good_planets = PLANET_GOOD.get(event_type, [])
    bad_planets = PLANET_BAD.get(event_type, [])
    planet_score = 0
    for p_name, p_info in planet_positions.items():
        if p_name in good_planets:
            planet_score += -1 if p_info["retrograde"] else 1
        if p_name in bad_planets:
            if p_info["retrograde"]:
                planet_score -= 2

    if planet_score > 0:
        score += min(planet_score, 3)
        reasons.append("Favorable planetary positions")
    elif planet_score < 0:
        reasons.append("Unfavorable planetary placements")
    else:
        reasons.append("Neutral planetary condition")

    return {
        "date": dt.isoformat(),
        "weekday": DAY_NAMES[weekday],
        "moon_nakshatra": nak_name,
        "score": score,
        "max_score": 8,
        "auspicious": score >= 5,
        "reasons": reasons[:3],
    }


def find_muhurta(event_type: str, start_date: Optional[date] = None, days: int = 30, tz_offset: float = 5.5) -> dict:
    if start_date is None:
        start_date = date.today()
    if event_type not in EVENT_GOOD_DAYS:
        return {"error": f"Unknown event type: {event_type}. Choose from: {', '.join(EVENT_GOOD_DAYS.keys())}"}

    results = []
    for i in range(days):
        dt = start_date + timedelta(days=i)
        jd = _julian_day(dt, 12.0, tz_offset)
        results.append(_score_date(dt, jd, event_type))

    results.sort(key=lambda r: r["score"], reverse=True)
    top = [r for r in results if r["auspicious"]]
    if not top:
        top = results[:5]

    return {
        "event_type": event_type,
        "start_date": start_date.isoformat(),
        "total_dates_analyzed": days,
        "top_dates": top[:10],
        "best_date": top[0] if top else results[0],
    }
