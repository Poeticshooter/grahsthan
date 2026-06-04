import re
from datetime import date


CHALDEAN_MAP = {
    'a': 1, 'b': 2, 'c': 3, 'd': 4, 'e': 5, 'f': 8, 'g': 3, 'h': 5,
    'i': 1, 'j': 1, 'k': 2, 'l': 3, 'm': 4, 'n': 5, 'o': 7, 'p': 8,
    'q': 1, 'r': 2, 's': 3, 't': 4, 'u': 6, 'v': 6, 'w': 6, 'x': 5,
    'y': 1, 'z': 7,
}

VOWELS = set('aeiou')

CONSONANTS = set('bcdfghjklmnpqrstvwxyz')

INTERPRETATIONS = {
    1: "Leadership, independence, originality. You are a pioneer.",
    2: "Cooperation, diplomacy, sensitivity. You are a peacemaker.",
    3: "Creativity, communication, joy. You are an artist at heart.",
    4: "Stability, discipline, hard work. You are a builder.",
    5: "Freedom, adventure, versatility. You are a explorer.",
    6: "Nurturing, responsibility, harmony. You are a caretaker.",
    7: "Wisdom, introspection, spirituality. You are a seeker.",
    8: "Power, ambition, abundance. You are a achiever.",
    9: "Compassion, idealism, generosity. You are a humanitarian.",
}


def _reduce(n: int) -> int:
    while n > 9 and n not in (11, 22, 33):
        n = sum(int(d) for d in str(n))
    return n


def _letter_sum(text: str, include: set) -> int:
    total = 0
    for ch in text.lower():
        if ch in include and ch in CHALDEAN_MAP:
            total += CHALDEAN_MAP[ch]
    return total


def compute(name: str, dob: date) -> dict:
    name_clean = re.sub(r'[^a-zA-Z]', '', name)
    soul = _reduce(_letter_sum(name_clean, VOWELS))
    personality = _reduce(_letter_sum(name_clean, CONSONANTS))
    destiny = _reduce(_letter_sum(name_clean, set(CHALDEAN_MAP.keys())))
    dob_str = dob.strftime('%Y%m%d')
    birth_number = _reduce(sum(int(d) for d in dob_str[-2:]))
    life_path = _reduce(sum(int(d) for d in dob_str))
    return {
        "name": name,
        "soul_number": soul,
        "soul_meaning": INTERPRETATIONS.get(soul, ""),
        "personality_number": personality,
        "personality_meaning": INTERPRETATIONS.get(personality, ""),
        "destiny_number": destiny,
        "destiny_meaning": INTERPRETATIONS.get(destiny, ""),
        "birth_number": birth_number,
        "birth_meaning": INTERPRETATIONS.get(birth_number, ""),
        "life_path_number": life_path,
        "life_path_meaning": INTERPRETATIONS.get(life_path, ""),
    }
