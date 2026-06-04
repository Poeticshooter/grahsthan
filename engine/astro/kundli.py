import swisseph as swe
from datetime import datetime, date, timedelta
from typing import Optional
import functools

swe.set_ephe_path(None)

NAKSHATRAS = [
    "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira",
    "Ardra", "Punarvasu", "Pushya", "Ashlesha", "Magha",
    "Purva Phalguni", "Uttara Phalguni", "Hasta", "Chitra",
    "Swati", "Vishakha", "Anuradha", "Jyeshtha", "Mula",
    "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishtha",
    "Shatabhisha", "Purva Bhadrapada", "Uttara Bhadrapada", "Revati",
]

NAKSHATRA_LORDS = [
    "Ketu", "Venus", "Sun", "Moon", "Mars",
    "Rahu", "Jupiter", "Saturn", "Mercury", "Ketu",
    "Venus", "Sun", "Moon", "Mars",
    "Rahu", "Jupiter", "Saturn", "Mercury", "Ketu",
    "Venus", "Sun", "Moon", "Mars",
    "Rahu", "Jupiter", "Saturn", "Mercury",
]

SIGNS = [
    "Aries", "Taurus", "Gemini", "Cancer",
    "Leo", "Virgo", "Libra", "Scorpio",
    "Sagittarius", "Capricorn", "Aquarius", "Pisces",
]

# Swiss Ephemeris planet IDs to Vedic planet names
# SE_SUN=0, SE_MOON=1, SE_MERCURY=2, SE_VENUS=3, SE_MARS=4,
# SE_JUPITER=5, SE_SATURN=6, SE_MEAN_NODE=10
SWE_IDS = {0: "sun", 1: "moon", 2: "mercury", 3: "venus", 4: "mars", 5: "jupiter", 6: "saturn", 10: "rahu"}
PLANET_NAMES_BY_ID = {0: "Sun", 1: "Moon", 2: "Mercury", 3: "Venus", 4: "Mars", 5: "Jupiter", 6: "Saturn", 10: "Rahu", 8: "Ketu"}

DASHA_ORDER = ["Ketu", "Venus", "Sun", "Moon", "Mars", "Rahu", "Jupiter", "Saturn", "Mercury"]
DASHA_YEARS = {"Ketu": 7, "Venus": 20, "Sun": 6, "Moon": 10, "Mars": 7, "Rahu": 18, "Jupiter": 16, "Saturn": 19, "Mercury": 17}

NAK_FACTOR = 360.0 / 27.0


@functools.lru_cache(maxsize=128)
def _julian_day(dob: date, hours: float, tz_offset: float = 5.5) -> float:
    return swe.julday(dob.year, dob.month, dob.day, hours - tz_offset)


def get_ayanamsa(jd: float) -> float:
    return swe.get_ayanamsa_ut(jd)


def _to_sidereal(lon: float, jd: float) -> float:
    return (lon - get_ayanamsa(jd)) % 360


def _calc_planet(jd: float, swe_pid: int) -> dict:
    flags = swe.FLG_SWIEPH | swe.FLG_SPEED
    try:
        pos, _ = swe.calc_ut(jd, swe_pid, flags)
    except:
        pos = [0, 0, 0, 0]
    tropical_lon = pos[0] % 360
    speed = pos[3]
    return {"tropical_lon": round(tropical_lon, 4), "speed": round(speed, 4)}


def _make_planet_data(tropical_lon: float, name: str, speed: float = 0) -> dict:
    sid_lon = tropical_lon
    sign_index = int(sid_lon / 30)
    nak_index = int(sid_lon / NAK_FACTOR)
    pada = int((sid_lon % NAK_FACTOR) / (NAK_FACTOR / 4)) + 1
    return {
        "id": 0,
        "name": name,
        "longitude": round(sid_lon, 4),
        "speed": round(speed, 4),
        "sign": SIGNS[sign_index],
        "sign_num": sign_index + 1,
        "degree": round(sid_lon % 30, 2),
        "nakshatra": NAKSHATRAS[nak_index] if nak_index < len(NAKSHATRAS) else "Unknown",
        "nakshatra_lord": NAKSHATRA_LORDS[nak_index] if nak_index < len(NAKSHATRA_LORDS) else "Unknown",
        "pada": pada,
        "retrograde": speed < 0,
    }


def get_all_planet_positions(jd: float) -> dict:
    results = {}
    for swe_pid, key in SWE_IDS.items():
        raw = _calc_planet(jd, swe_pid)
        ayanamsa = get_ayanamsa(jd)
        tropical_lon = raw["tropical_lon"]
        sid_lon = (tropical_lon - ayanamsa) % 360
        results[key] = _make_planet_data(sid_lon, key.capitalize(), raw["speed"])
    # Ketu = 180° from Rahu
    rahu_sid = results["rahu"]["longitude"]
    ketu_sid = (rahu_sid + 180) % 360
    results["ketu"] = _make_planet_data(ketu_sid, "Ketu", 0)
    return results


def get_houses(jd: float, lat: float, lng: float) -> list:
    cusps, ascmc = swe.houses(jd, lat, lng, b'P')
    ayanamsa = get_ayanamsa(jd)
    houses = []
    for i, cusp in enumerate(cusps):
        lon = (cusp - ayanamsa) % 360
        sign_index = int(lon / 30)
        houses.append({
            "house": i + 1,
            "longitude": round(lon, 4),
            "sign": SIGNS[sign_index],
            "sign_num": sign_index + 1,
            "degree": round(lon % 30, 2),
        })
    return houses


def get_ascendant(jd: float, lat: float, lng: float) -> dict:
    cusps, ascmc = swe.houses(jd, lat, lng, b'P')
    ayanamsa = get_ayanamsa(jd)
    asc_lon = (ascmc[0] - ayanamsa) % 360
    sign_index = int(asc_lon / 30)
    return {
        "longitude": round(asc_lon, 4),
        "sign": SIGNS[sign_index],
        "sign_num": sign_index + 1,
        "degree": round(asc_lon % 30, 2),
    }


def get_planet_aspects(planets: dict) -> list:
    aspects_list = []
    special_aspects = {
        "mars": [0, 90, 180],
        "jupiter": [0, 120, 240],
        "saturn": [0, 90, 270],
    }
    names = list(planets.keys())
    for i, p1_name in enumerate(names):
        p1_lon = planets[p1_name]["longitude"]
        for j in range(i + 1, len(names)):
            p2_name = names[j]
            diff = abs(p1_lon - planets[p2_name]["longitude"])
            if diff > 180:
                diff = 360 - diff
            aspects = special_aspects.get(p1_name, [0, 180])
            for asp_angle in aspects:
                if abs(diff - asp_angle) <= 6:
                    t = "harmonious" if asp_angle in (60, 120) else "challenging" if asp_angle in (90, 270) else "neutral"
                    aspects_list.append({
                        "planet": planets[p1_name]["name"],
                        "aspects": planets[p2_name]["name"],
                        "angle": asp_angle,
                        "orb": round(abs(diff - asp_angle), 2),
                        "type": t,
                    })
    return aspects_list


def get_vimshottari_dasha(moon_nak_idx: int, jd: float) -> list:
    lord_idx = moon_nak_idx % 9
    raw_moon = _calc_planet(jd, 1)
    tropical_lon = raw_moon["tropical_lon"]
    ayanamsa = get_ayanamsa(jd)
    moon_lon = (tropical_lon - ayanamsa) % 360
    elapsed_in_nak = moon_lon % NAK_FACTOR
    proportion_elapsed = elapsed_in_nak / NAK_FACTOR
    remaining = (1 - proportion_elapsed) * DASHA_YEARS[DASHA_ORDER[lord_idx]]
    dashas = []
    for offset in range(9):
        dasha_lord = DASHA_ORDER[(lord_idx + offset) % 9]
        years = DASHA_YEARS[dasha_lord]
        if offset == 0:
            years = round(remaining, 2)
        dashas.append({"planet": dasha_lord, "years": years})
    return dashas


@functools.lru_cache(maxsize=256)
def compute_full_chart(dob: date, hours: float, lat: float, lng: float, tz_offset: float) -> dict:
    jd = _julian_day(dob, hours, tz_offset)
    ayanamsa = get_ayanamsa(jd)
    planets = get_all_planet_positions(jd)
    houses = get_houses(jd, lat, lng)
    ascendant = get_ascendant(jd, lat, lng)
    aspects = get_planet_aspects(planets)
    moon_nak = planets["moon"]["nakshatra"]
    moon_nak_idx = NAKSHATRAS.index(moon_nak) if moon_nak in NAKSHATRAS else 0
    dashas = get_vimshottari_dasha(moon_nak_idx, jd)
    return {
        "julian_day": round(jd, 4),
        "ayanamsa": round(ayanamsa, 4),
        "ascendant": ascendant,
        "planets": planets,
        "houses": houses,
        "dasha": dashas,
        "aspects": aspects,
        "summary": {
            "sun_sign": planets["sun"]["sign"],
            "moon_sign": planets["moon"]["sign"],
            "ascendant_sign": ascendant["sign"],
            "moon_nakshatra": moon_nak,
            "moon_nakshatra_lord": planets["moon"]["nakshatra_lord"],
        }
    }
