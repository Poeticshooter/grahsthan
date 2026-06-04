from datetime import date
from astro.kundli import compute_full_chart, NAKSHATRAS, NAKSHATRA_LORDS, SIGNS

GANA_MAP = {
    "Ashwini": "Deva", "Bharani": "Manushya", "Krittika": "Rakshasa",
    "Rohini": "Manushya", "Mrigashira": "Deva", "Ardra": "Manushya",
    "Punarvasu": "Deva", "Pushya": "Deva", "Ashlesha": "Rakshasa",
    "Magha": "Rakshasa", "Purva Phalguni": "Manushya", "Uttara Phalguni": "Manushya",
    "Hasta": "Deva", "Chitra": "Rakshasa", "Swati": "Deva",
    "Vishakha": "Rakshasa", "Anuradha": "Deva", "Jyeshtha": "Rakshasa",
    "Mula": "Rakshasa", "Purva Ashadha": "Manushya", "Uttara Ashadha": "Manushya",
    "Shravana": "Deva", "Dhanishtha": "Rakshasa", "Shatabhisha": "Deva",
    "Purva Bhadrapada": "Manushya", "Uttara Bhadrapada": "Manushya", "Revati": "Deva",
}

NADI_MAP = {
    "Ashwini": "Adi", "Bharani": "Madhya", "Krittika": "Antya",
    "Rohini": "Madhya", "Mrigashira": "Adi", "Ardra": "Madhya",
    "Punarvasu": "Antya", "Pushya": "Adi", "Ashlesha": "Madhya",
    "Magha": "Antya", "Purva Phalguni": "Adi", "Uttara Phalguni": "Madhya",
    "Hasta": "Antya", "Chitra": "Adi", "Swati": "Madhya",
    "Vishakha": "Antya", "Anuradha": "Adi", "Jyeshtha": "Madhya",
    "Mula": "Antya", "Purva Ashadha": "Adi", "Uttara Ashadha": "Madhya",
    "Shravana": "Antya", "Dhanishtha": "Adi", "Shatabhisha": "Madhya",
    "Purva Bhadrapada": "Antya", "Uttara Bhadrapada": "Adi", "Revati": "Madhya",
}

YONI_MAP = {
    "Ashwini": ("Horse", "Male"), "Bharani": ("Elephant", "Female"), "Krittika": ("Sheep", "Female"),
    "Rohini": ("Serpent", "Male"), "Mrigashira": ("Serpent", "Female"), "Ardra": ("Dog", "Female"),
    "Punarvasu": ("Cat", "Female"), "Pushya": ("Sheep", "Male"), "Ashlesha": ("Cat", "Male"),
    "Magha": ("Rat", "Male"), "Purva Phalguni": ("Rat", "Female"), "Uttara Phalguni": ("Cow", "Male"),
    "Hasta": ("Buffalo", "Female"), "Chitra": ("Tiger", "Female"), "Swati": ("Buffalo", "Male"),
    "Vishakha": ("Tiger", "Male"), "Anuradha": ("Deer", "Female"), "Jyeshtha": ("Deer", "Male"),
    "Mula": ("Dog", "Male"), "Purva Ashadha": ("Monkey", "Female"), "Uttara Ashadha": ("Mongoose", "Male"),
    "Shravana": ("Monkey", "Male"), "Dhanishtha": ("Lion", "Male"), "Shatabhisha": ("Horse", "Female"),
    "Purva Bhadrapada": ("Lion", "Female"), "Uttara Bhadrapada": ("Cow", "Female"), "Revati": ("Elephant", "Female"),
}

YONI_COMPATIBILITY = {
    ("Horse", "Horse"): 4, ("Horse", "Buffalo"): 1, ("Horse", "Elephant"): 2,
    ("Elephant", "Elephant"): 4, ("Elephant", "Lion"): 0, ("Elephant", "Horse"): 2,
    ("Sheep", "Sheep"): 4, ("Sheep", "Cow"): 2,
    ("Serpent", "Serpent"): 4, ("Serpent", "Mongoose"): 0,
    ("Dog", "Dog"): 4, ("Dog", "Deer"): 0, ("Dog", "Rat"): 1,
    ("Cat", "Cat"): 4, ("Cat", "Rat"): 0, ("Cat", "Deer"): 1,
    ("Rat", "Rat"): 4, ("Rat", "Cat"): 0, ("Rat", "Dog"): 1,
    ("Cow", "Cow"): 4, ("Cow", "Tiger"): 0, ("Cow", "Sheep"): 2,
    ("Buffalo", "Buffalo"): 4, ("Buffalo", "Horse"): 1,
    ("Tiger", "Tiger"): 4, ("Tiger", "Cow"): 0, ("Tiger", "Deer"): 1,
    ("Deer", "Deer"): 4, ("Deer", "Dog"): 0, ("Deer", "Tiger"): 1,
    ("Monkey", "Monkey"): 4, ("Monkey", "Mongoose"): 2,
    ("Mongoose", "Mongoose"): 4, ("Mongoose", "Serpent"): 0, ("Mongoose", "Monkey"): 2,
    ("Lion", "Lion"): 4, ("Lion", "Elephant"): 0, ("Lion", "Buffalo"): 1,
}

PLANET_FRIENDSHIPS = {
    "Sun": {"Sun": 0, "Moon": 1, "Mars": -1, "Mercury": 1, "Jupiter": 1, "Venus": -1, "Saturn": -1, "Rahu": -1, "Ketu": -1},
    "Moon": {"Sun": 1, "Moon": 0, "Mars": -1, "Mercury": 1, "Jupiter": 1, "Venus": -1, "Saturn": -1, "Rahu": -1, "Ketu": 1},
    "Mars": {"Sun": -1, "Moon": -1, "Mars": 0, "Mercury": -1, "Jupiter": 1, "Venus": 1, "Saturn": 1, "Rahu": 1, "Ketu": -1},
    "Mercury": {"Sun": 1, "Moon": 1, "Mars": -1, "Mercury": 0, "Jupiter": 1, "Venus": 1, "Saturn": -1, "Rahu": -1, "Ketu": -1},
    "Jupiter": {"Sun": 1, "Moon": 1, "Mars": 1, "Mercury": 1, "Jupiter": 0, "Venus": 1, "Saturn": -1, "Rahu": -1, "Ketu": -1},
    "Venus": {"Sun": -1, "Moon": -1, "Mars": 1, "Mercury": 1, "Jupiter": 1, "Venus": 0, "Saturn": 1, "Rahu": 1, "Ketu": -1},
    "Saturn": {"Sun": -1, "Moon": -1, "Mars": 1, "Mercury": -1, "Jupiter": -1, "Venus": 1, "Saturn": 0, "Rahu": 1, "Ketu": 1},
    "Rahu": {"Sun": -1, "Moon": -1, "Mars": 1, "Mercury": -1, "Jupiter": -1, "Venus": 1, "Saturn": 1, "Rahu": 0, "Ketu": 1},
    "Ketu": {"Sun": -1, "Moon": 1, "Mars": -1, "Mercury": -1, "Jupiter": -1, "Venus": -1, "Saturn": 1, "Rahu": 1, "Ketu": 0},
}


def compute_varna(nak_idx_male: int, nak_idx_female: int) -> int:
    lord_order = ["Ketu", "Venus", "Sun", "Moon", "Mars", "Rahu", "Jupiter", "Saturn", "Mercury"]
    male_lord = NAKSHATRA_LORDS[nak_idx_male]
    female_lord = NAKSHATRA_LORDS[nak_idx_female]
    male_varna = lord_order.index(male_lord) % 4 if male_lord in lord_order else 0
    female_varna = lord_order.index(female_lord) % 4 if female_lord in lord_order else 0
    return 1 if male_varna == female_varna else 0


def compute_vashya(nak_idx_male: int, nak_idx_female: int) -> int:
    male_sign = nak_idx_male * 2 // 9
    female_sign = nak_idx_female * 2 // 9
    vashya_map = [
        ("Chatushpada", "Chatushpada"),
        ("Chatushpada", "Vanachara"),
    ]
    male_type_idx = (nak_idx_male * 2) % 5
    female_type_idx = (nak_idx_female * 2) % 5
    vashya_types = ["Manava", "Vanachara", "Chatushpada", "Jalaja", "Kita"]
    m_type = vashya_types[male_type_idx] if male_type_idx < len(vashya_types) else "Manava"
    f_type = vashya_types[female_type_idx] if female_type_idx < len(vashya_types) else "Manava"
    if m_type == f_type:
        return 2
    compatible = [
        ("Manava", "Jalaja"), ("Vanachara", "Kita"), ("Chatushpada", "Jalaja"),
    ]
    return 2 if (m_type, f_type) in compatible or (f_type, m_type) in compatible else 0


def compute_tara(nak_idx_male: int, nak_idx_female: int) -> int:
    diff = (nak_idx_male - nak_idx_female) % 27
    tara_type = diff % 9
    tara_scores = {0: 3, 1: 1, 2: 1, 3: 0, 4: 1, 5: 3, 6: 1, 7: 0, 8: 1}
    return tara_scores.get(tara_type, 1)


def compute_yoni(nak_idx_male: int, nak_idx_female: int) -> int:
    male_nak = NAKSHATRAS[nak_idx_male]
    female_nak = NAKSHATRAS[nak_idx_female]
    male_yoni_data = YONI_MAP.get(male_nak, ("", ""))
    female_yoni_data = YONI_MAP.get(female_nak, ("", ""))
    male_yoni = male_yoni_data[0]
    female_yoni = female_yoni_data[0]
    if not male_yoni or not female_yoni:
        return 2
    key = (male_yoni, female_yoni)
    reversed_key = (female_yoni, male_yoni)
    if male_yoni == female_yoni:
        return 4
    score = YONI_COMPATIBILITY.get(key)
    if score is not None:
        return score
    score = YONI_COMPATIBILITY.get(reversed_key)
    if score is not None:
        return score
    return 2


def compute_grah_maitri(nak_idx_male: int, nak_idx_female: int) -> int:
    lord_male = NAKSHATRA_LORDS[nak_idx_male]
    lord_female = NAKSHATRA_LORDS[nak_idx_female]
    friendship = PLANET_FRIENDSHIPS.get(lord_male, {}).get(lord_female, 0)
    if friendship == 1:
        return 5
    elif friendship == -1:
        return 0
    else:
        return 2


def compute_gana(nak_idx_male: int, nak_idx_female: int) -> int:
    male_gana = GANA_MAP.get(NAKSHATRAS[nak_idx_male], "Manushya")
    female_gana = GANA_MAP.get(NAKSHATRAS[nak_idx_female], "Manushya")
    if male_gana == female_gana:
        return 6
    if ("Deva", "Manushya") in [(male_gana, female_gana), (female_gana, male_gana)]:
        return 5
    if ("Rakshasa", "Manushya") in [(male_gana, female_gana), (female_gana, male_gana)]:
        return 3
    if ("Deva", "Rakshasa") == (male_gana, female_gana):
        return 0
    if ("Rakshasa", "Deva") == (male_gana, female_gana):
        return 1
    return 0


def compute_bhakoota(nak_idx_male: int, nak_idx_female: int) -> int:
    male_sign_num = (nak_idx_male * 2) % 12
    female_sign_num = (nak_idx_female * 2) % 12
    diff = abs(male_sign_num - female_sign_num)
    if diff == 0:
        return 0
    if diff == 6:
        return 0
    if diff in [4, 5, 7, 8]:
        return 0
    return 7


def compute_nadi(nak_idx_male: int, nak_idx_female: int) -> int:
    male_nadi = NADI_MAP.get(NAKSHATRAS[nak_idx_male], "")
    female_nadi = NADI_MAP.get(NAKSHATRAS[nak_idx_female], "")
    if male_nadi and female_nadi and male_nadi != female_nadi:
        return 8
    return 0


def get_matching_details(nak_idx_male: int, nak_idx_female: int) -> dict:
    varna = compute_varna(nak_idx_male, nak_idx_female)
    vashya = compute_vashya(nak_idx_male, nak_idx_female)
    tara = compute_tara(nak_idx_male, nak_idx_female)
    yoni = compute_yoni(nak_idx_male, nak_idx_female)
    grah_maitri = compute_grah_maitri(nak_idx_male, nak_idx_female)
    gana = compute_gana(nak_idx_male, nak_idx_female)
    bhakoota = compute_bhakoota(nak_idx_male, nak_idx_female)
    nadi = compute_nadi(nak_idx_male, nak_idx_female)

    total = varna + vashya + tara + yoni + grah_maitri + gana + bhakoota + nadi

    if total >= 32:
        verdict = "Excellent Compatibility"
    elif total >= 28:
        verdict = "Very Good Compatibility"
    elif total >= 24:
        verdict = "Good Compatibility"
    elif total >= 18:
        verdict = "Average Compatibility"
    elif total >= 12:
        verdict = "Below Average Compatibility"
    else:
        verdict = "Poor Compatibility"

    verdict_note = ""
    if total >= 32:
        verdict_note = "A highly compatible match. Both partners share deep understanding, mutual respect, and strong emotional bonds."
    elif total >= 24:
        verdict_note = "A compatible match with good understanding. Minor differences exist but can be managed with mutual respect."
    elif total >= 18:
        verdict_note = "An average match. Some areas of compatibility exist but others may require effort and compromise."
    elif total >= 12:
        verdict_note = "Below average compatibility. Significant differences may require conscious effort and understanding."
    else:
        verdict_note = "This match faces considerable challenges. Seek guidance from a qualified astrologer for deeper analysis."

    return {
        "total_points": total,
        "max_points": 36,
        "categories": {
            "Varna": {"max": 1, "obtained": varna, "meaning": "Spiritual compatibility & ego harmony"},
            "Vashya": {"max": 2, "obtained": vashya, "meaning": "Mutual attraction & control dynamics"},
            "Tara": {"max": 3, "obtained": tara, "meaning": "Birth star compatibility & fortune"},
            "Yoni": {"max": 4, "obtained": yoni, "meaning": "Sexual & instinctual compatibility"},
            "Graha Maitri": {"max": 5, "obtained": grah_maitri, "meaning": "Mental & temperamental harmony"},
            "Gana": {"max": 6, "obtained": gana, "meaning": "Temperamental nature & disposition"},
            "Bhakoota": {"max": 7, "obtained": bhakoota, "meaning": "Love, understanding & emotional bond"},
            "Nadi": {"max": 8, "obtained": nadi, "meaning": "Health & genetic compatibility"},
        },
        "verdict": verdict,
        "verdict_note": verdict_note,
    }


def compute_compatibility(
    male_dob: date, male_hours: float, male_lat: float, male_lng: float, male_tz: float,
    female_dob: date, female_hours: float, female_lat: float, female_lng: float, female_tz: float,
) -> dict:
    male_chart = compute_full_chart(male_dob, male_hours, male_lat, male_lng, male_tz)
    female_chart = compute_full_chart(female_dob, female_hours, female_lat, female_lng, female_tz)

    male_nak = male_chart["summary"]["moon_nakshatra"]
    male_nak_idx = NAKSHATRAS.index(male_nak) if male_nak in NAKSHATRAS else 0
    female_nak = female_chart["summary"]["moon_nakshatra"]
    female_nak_idx = NAKSHATRAS.index(female_nak) if female_nak in NAKSHATRAS else 0

    details = get_matching_details(male_nak_idx, female_nak_idx)

    return {
        "male": {
            "name": "Person 1",
            "sun_sign": male_chart["summary"]["sun_sign"],
            "moon_sign": male_chart["summary"]["moon_sign"],
            "moon_nakshatra": male_chart["summary"]["moon_nakshatra"],
            "moon_nakshatra_lord": male_chart["summary"]["moon_nakshatra_lord"],
            "ascendant": male_chart["summary"]["ascendant_sign"],
        },
        "female": {
            "name": "Person 2",
            "sun_sign": female_chart["summary"]["sun_sign"],
            "moon_sign": female_chart["summary"]["moon_sign"],
            "moon_nakshatra": female_chart["summary"]["moon_nakshatra"],
            "moon_nakshatra_lord": female_chart["summary"]["moon_nakshatra_lord"],
            "ascendant": female_chart["summary"]["ascendant_sign"],
        },
        "compatibility": details,
    }
