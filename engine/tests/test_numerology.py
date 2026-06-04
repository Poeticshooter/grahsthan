import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from datetime import date
from numerology.chaldean import compute


def test_numerology_returns_all_numbers():
    result = compute("John Doe", date(1990, 6, 15))
    assert "soul_number" in result
    assert "destiny_number" in result
    assert "personality_number" in result
    assert "life_path_number" in result
    assert isinstance(result["soul_number"], int)
    assert isinstance(result["destiny_number"], int)
    assert isinstance(result["personality_number"], int)
    assert isinstance(result["life_path_number"], int)


def test_numerology_range():
    result = compute("John Doe", date(1990, 6, 15))
    for key in ["soul_number", "destiny_number", "personality_number", "life_path_number"]:
        assert 1 <= result[key] <= 9 or result[key] in (11, 22)
