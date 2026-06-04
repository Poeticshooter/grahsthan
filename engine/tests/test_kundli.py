import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from datetime import date
from astro.kundli import compute_full_chart, _julian_day, get_ayanamsa, NAKSHATRAS, SIGNS


def test_julian_day():
    jd = _julian_day(date(2000, 1, 1), 12.0, 5.5)
    assert isinstance(jd, float)
    assert jd > 2450000


def test_ayanamsa_2000():
    jd = _julian_day(date(2000, 1, 1), 12.0, 5.5)
    aya = get_ayanamsa(jd)
    assert 24.0 < aya < 25.0


def test_ayanamsa_2026():
    jd = _julian_day(date(2026, 6, 1), 12.0, 5.5)
    aya = get_ayanamsa(jd)
    assert 25.0 < aya < 26.0


def test_full_chart_returns_all_keys():
    chart = compute_full_chart(date(1990, 6, 15), 14.5, 28.61, 77.21, 5.5)
    assert "planets" in chart
    assert "houses" in chart
    assert "ascendant" in chart
    assert "dasha" in chart
    assert "aspects" in chart
    assert "summary" in chart
    assert "ayanamsa" in chart
    assert len(chart["planets"]) == 9


def test_all_planets_present():
    chart = compute_full_chart(date(1990, 6, 15), 14.5, 28.61, 77.21, 5.5)
    expected = {"sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn", "rahu", "ketu"}
    assert set(chart["planets"].keys()) == expected


def test_planet_fields():
    chart = compute_full_chart(date(1990, 6, 15), 14.5, 28.61, 77.21, 5.5)
    for name, p in chart["planets"].items():
        assert "name" in p
        assert "sign" in p
        assert p["sign"] in SIGNS, f"{name} has invalid sign {p['sign']}"
        assert 0 <= p["degree"] < 30
        assert "nakshatra" in p
        assert p["nakshatra"] in NAKSHATRAS, f"{name} has invalid nakshatra {p['nakshatra']}"
        assert 1 <= p["pada"] <= 4


def test_12_houses():
    chart = compute_full_chart(date(1990, 6, 15), 14.5, 28.61, 77.21, 5.5)
    assert len(chart["houses"]) == 12
    for h in chart["houses"]:
        assert 1 <= h["house"] <= 12
        assert h["sign"] in SIGNS


def test_dasha_9_periods():
    chart = compute_full_chart(date(1990, 6, 15), 14.5, 28.61, 77.21, 5.5)
    assert len(chart["dasha"]) == 9
    for d in chart["dasha"]:
        assert "planet" in d
        assert "years" in d
        assert d["years"] > 0


def test_summary_fields():
    chart = compute_full_chart(date(1990, 6, 15), 14.5, 28.61, 77.21, 5.5)
    s = chart["summary"]
    assert s["sun_sign"] in SIGNS
    assert s["moon_sign"] in SIGNS
    assert s["ascendant_sign"] in SIGNS
    assert s["moon_nakshatra"] in NAKSHATRAS


def test_ketu_is_opposite_rahu():
    chart = compute_full_chart(date(1990, 6, 15), 14.5, 28.61, 77.21, 5.5)
    rahu_lon = chart["planets"]["rahu"]["longitude"]
    ketu_lon = chart["planets"]["ketu"]["longitude"]
    diff = abs(rahu_lon - ketu_lon)
    assert abs(diff - 180) < 0.5 or abs(360 - diff - 180) < 0.5


def test_aspects_at_least_one():
    chart = compute_full_chart(date(1990, 6, 15), 14.5, 28.61, 77.21, 5.5)
    assert len(chart["aspects"]) > 0
