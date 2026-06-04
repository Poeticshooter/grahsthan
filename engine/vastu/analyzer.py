ZONES = {
    "north": {"element": "Water", "planet": "Mercury", "beneficial": ["wealth", "career"]},
    "northeast": {"element": "Water", "planet": "Jupiter", "beneficial": ["spiritual", "health"]},
    "east": {"element": "Fire", "planet": "Sun", "beneficial": ["career", "reputation"]},
    "southeast": {"element": "Fire", "planet": "Venus", "beneficial": ["wealth", "relationships"]},
    "south": {"element": "Earth", "planet": "Mars", "beneficial": ["fame", "strength"]},
    "southwest": {"element": "Earth", "planet": "Rahu", "beneficial": ["stability", "relationships"]},
    "west": {"element": "Air", "planet": "Saturn", "beneficial": ["business", "discipline"]},
    "northwest": {"element": "Air", "planet": "Moon", "beneficial": ["communication", "travel"]},
    "center": {"element": "Ether", "planet": "Brihaspati", "beneficial": ["balance", "overall"]},
}

REMEDIES = {
    "north": {
        "good": "North is well-aligned for career growth.",
        "bad": "Place a water feature or mirror on the north wall to activate career energy.",
        "excessive": "Reduce water elements. Add earth tones to stabilize.",
    },
    "northeast": {
        "good": "Northeast is ideal for meditation and spiritual practices.",
        "bad": "Keep this zone clean and open. Remove heavy objects. Place a small fountain.",
        "excessive": "Drain excess water energy with a salt lamp or plants.",
    },
    "east": {
        "good": "East alignment boosts reputation and vitality.",
        "bad": "Ensure east is unobstructed. Place a lamp or candle here.",
        "excessive": "Too much fire — balance with a small plant or blue decor.",
    },
    "southeast": {
        "good": "Southeast supports wealth and partnership energy.",
        "bad": "Activate with a small lamp, citrine crystal, or wealth symbols.",
        "excessive": "Add wood elements (plants, wooden decor) to balance fire.",
    },
    "south": {
        "good": "South direction supports fame and recognition.",
        "bad": "Place a red lamp or fire element here to activate fame luck.",
        "excessive": "Cool down with blue/black accents or a water feature.",
    },
    "southwest": {
        "good": "Southwest grounds relationships and stability.",
        "bad": "Keep southwest heavy — place large furniture here.",
        "excessive": "Lighten with airy curtains or a wind chime.",
    },
    "west": {
        "good": "West supports business growth and discipline.",
        "bad": "Place a heavy object or safe in the west for financial stability.",
        "excessive": "Add fire elements (candles, lamps) to counter excess air.",
    },
    "northwest": {
        "good": "Northwest boosts communication and travel luck.",
        "bad": "Hang a picture of vehicles or a world map in the northwest.",
        "excessive": "Ground with earth elements — clay pots, terracotta.",
    },
    "center": {
        "good": "Center is balanced — keep it open and light.",
        "bad": "Avoid heavy objects in the center. Keep it clutter-free.",
        "excessive": "Harmonize with a small brass or copper pyramid.",
    },
}


def analyze_zone(zone: str, facing: str = "north") -> dict:
    zone = zone.lower()
    zone_info = ZONES.get(zone, ZONES["center"])
    remedy_key = "good"
    score = 75
    return {
        "zone": zone,
        "element": zone_info["element"],
        "ruling_planet": zone_info["planet"],
        "beneficial_for": zone_info["beneficial"],
        "score": score,
        "remedy": REMEDIES.get(zone, REMEDIES["center"])[remedy_key],
    }


def analyze_property(rooms: list, facing: str = "north") -> list:
    return [analyze_zone(r.get("zone", "center"), facing) for r in rooms]


def match_property_to_person(property_facing: str, birth_sun_sign: str) -> dict:
    compatibility_map = {
        "north": ["Leo", "Sagittarius", "Aries"],
        "east": ["Gemini", "Libra", "Aquarius"],
        "south": ["Taurus", "Virgo", "Capricorn"],
        "west": ["Cancer", "Scorpio", "Pisces"],
    }
    compatible = compatibility_map.get(property_facing.lower(), [])
    score = 85 if birth_sun_sign in compatible else 55
    return {
        "property_facing": property_facing,
        "sun_sign": birth_sun_sign,
        "compatible_signs": compatible,
        "compatibility_score": score,
        "is_good_match": score >= 70,
    }
