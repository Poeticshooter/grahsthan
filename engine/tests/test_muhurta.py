import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from astro.muhurta import find_muhurta
from datetime import date


def test_muhurta_returns_data():
    result = find_muhurta("Wedding", days=15)
    assert "event_type" in result
    assert result["event_type"] == "Wedding"
    assert "total_dates_analyzed" in result
    assert result["total_dates_analyzed"] == 15
    assert "top_dates" in result
    assert len(result["top_dates"]) > 0
    assert "best_date" in result


def test_muhurta_date_fields():
    result = find_muhurta("Wedding", days=7)
    d = result["top_dates"][0]
    assert "date" in d
    assert "weekday" in d
    assert "moon_nakshatra" in d
    assert "score" in d
    assert "max_score" in d
    assert "auspicious" in d
    assert "reasons" in d


def test_muhurta_all_event_types():
    for event in ["Wedding", "Business Launch", "Travel", "House Warming", "Naming Ceremony"]:
        result = find_muhurta(event, days=3)
        assert result["event_type"] == event
        assert len(result["top_dates"]) > 0
