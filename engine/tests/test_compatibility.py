import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from datetime import date
from astro.compatibility import compute_compatibility


def test_compatibility_returns_all_fields():
    result = compute_compatibility(
        date(1990, 6, 15), 14.5, 28.61, 77.21, 5.5,
        date(1995, 3, 20), 9.0, 18.52, 73.86, 5.5,
    )
    assert "male" in result
    assert "female" in result
    assert "compatibility" in result
    comp = result["compatibility"]
    assert "total_points" in comp
    assert "max_points" in comp
    assert "categories" in comp
    assert "verdict" in comp
    assert comp["max_points"] == 36


def test_compatibility_categories():
    result = compute_compatibility(
        date(1990, 6, 15), 14.5, 28.61, 77.21, 5.5,
        date(1995, 3, 20), 9.0, 18.52, 73.86, 5.5,
    )
    cats = result["compatibility"]["categories"]
    expected = {"Varna", "Vashya", "Tara", "Yoni", "Graha Maitri", "Gana", "Bhakoota", "Nadi"}
    assert set(cats.keys()) == expected


def test_compatibility_score_in_range():
    result = compute_compatibility(
        date(1990, 6, 15), 14.5, 28.61, 77.21, 5.5,
        date(1995, 3, 20), 9.0, 18.52, 73.86, 5.5,
    )
    total = result["compatibility"]["total_points"]
    assert 0 <= total <= 36
