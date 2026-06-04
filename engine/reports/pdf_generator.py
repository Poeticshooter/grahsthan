from datetime import date
from io import BytesIO
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm, cm
from reportlab.lib.colors import HexColor
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
    HRFlowable, KeepTogether,
)
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT
from reportlab.lib import colors

from astro.kundli import compute_full_chart

ACCENT = HexColor("#7c3aed")
DARK_BG = HexColor("#0a0a0f")
LIGHT_BG = HexColor("#f8f8ff")
TEXT_DARK = HexColor("#1a1a2e")
TEXT_MUTED = HexColor("#6b6b80")
WHITE = HexColor("#ffffff")
BORDER = HexColor("#e0e0e8")


def _style():
    base = getSampleStyleSheet()
    s = {}
    for name, props in [
        ("Title", dict(fontName="Helvetica-Bold", fontSize=26, textColor=ACCENT, alignment=TA_CENTER, spaceAfter=4)),
        ("SubTitle", dict(fontName="Helvetica", fontSize=11, textColor=TEXT_MUTED, alignment=TA_CENTER, spaceAfter=20)),
        ("SectionHead", dict(fontName="Helvetica-Bold", fontSize=14, textColor=ACCENT, spaceBefore=16, spaceAfter=8)),
        ("BodyText2", dict(fontName="Helvetica", fontSize=10, textColor=TEXT_DARK, leading=14, spaceAfter=6)),
        ("SmallMuted", dict(fontName="Helvetica", fontSize=8, textColor=TEXT_MUTED)),
    ]:
        if name in base:
            s[name] = base[name]
        else:
            s[name] = ParagraphStyle(name, **props)
    return s


def _hr():
    return HRFlowable(width="100%", thickness=0.5, color=BORDER, spaceBefore=6, spaceAfter=6)


def _table(data, col_widths=None):
    t = Table(data, colWidths=col_widths, hAlign="CENTER")
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), ACCENT),
        ("TEXTCOLOR", (0, 0), (-1, 0), WHITE),
        ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
        ("FONTSIZE", (0, 0), (-1, 0), 9),
        ("FONTNAME", (0, 1), (-1, -1), "Helvetica"),
        ("FONTSIZE", (0, 1), (-1, -1), 9),
        ("ALIGN", (0, 0), (-1, -1), "CENTER"),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("GRID", (0, 0), (-1, -1), 0.5, BORDER),
        ("BACKGROUND", (0, 1), (-1, -1), WHITE),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [WHITE, LIGHT_BG]),
        ("TOPPADDING", (0, 0), (-1, -1), 5),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
    ]))
    return t


def generate_pdf(dob: date, hours: float, lat: float, lng: float, tz: float) -> BytesIO:
    buf = BytesIO()
    doc = SimpleDocTemplate(
        buf, pagesize=A4,
        topMargin=15*mm, bottomMargin=15*mm,
        leftMargin=15*mm, rightMargin=15*mm,
    )
    styles = _style()
    elements = []
    S = styles

    chart = compute_full_chart(dob, hours, lat, lng, tz)
    p = chart["planets"]
    h = chart["houses"]
    d = chart["dasha"]
    asc = chart["ascendant"]

    elements.append(Paragraph("GrahSthan", S["Title"]))
    elements.append(Paragraph("Complete Birth Chart Report", S["SubTitle"]))
    elements.append(_hr())

    dob_str = dob.strftime("%B %d, %Y")
    time_str = f"{int(hours)}:{int((hours % 1) * 60):02d}"
    elements.append(Paragraph(
        f"<b>Date:</b> {dob_str} &nbsp;&nbsp; <b>Time:</b> {time_str} &nbsp;&nbsp; "
        f"<b>Lat:</b> {lat}° &nbsp;&nbsp; <b>Lng:</b> {lng}° &nbsp;&nbsp; "
        f"<b>Ayanamsa:</b> {chart.get('ayanamsa', 0):.2f}°",
        S["BodyText2"]
    ))
    elements.append(Spacer(1, 4*mm))

    elements.append(Paragraph("Summary", S["SectionHead"]))
    s = chart["summary"]
    summary_data = [
        ["Sun Sign", "Moon Sign", "Ascendant", "Nakshatra", "Nakshatra Lord"],
        [s["sun_sign"], s["moon_sign"], s["ascendant_sign"],
         s["moon_nakshatra"], s["moon_nakshatra_lord"]],
    ]
    elements.append(_table(summary_data, col_widths=[50*mm, 50*mm, 45*mm, 45*mm, 40*mm]))
    elements.append(Spacer(1, 4*mm))

    elements.append(Paragraph("Planet Positions", S["SectionHead"]))
    planet_headers = ["Planet", "Sign", "Degree", "Nakshatra", "Lord", "Pada", "Rx"]
    planet_rows = [planet_headers]
    for pid, info in [
        ("sun", p["sun"]), ("moon", p["moon"]), ("mars", p["mars"]),
        ("mercury", p["mercury"]), ("jupiter", p["jupiter"]), ("venus", p["venus"]),
        ("saturn", p["saturn"]), ("rahu", p["rahu"]), ("ketu", p["ketu"]),
    ]:
        planet_rows.append([
            info["name"], info["sign"], f"{info['degree']}°",
            info["nakshatra"], info["nakshatra_lord"], str(info["pada"]),
            "✓" if info["retrograde"] else "−",
        ])
    elements.append(_table(planet_rows, col_widths=[30*mm, 30*mm, 25*mm, 40*mm, 30*mm, 15*mm, 15*mm]))
    elements.append(Spacer(1, 4*mm))

    elements.append(Paragraph("House Cusps (Placidus)", S["SectionHead"]))
    house_headers = ["House", "Sign", "Degree"]
    house_rows = [house_headers]
    for hh in h:
        house_rows.append([
            str(hh["house"]), hh["sign"], f"{hh['degree']}°"
        ])
    elements.append(_table(house_rows, col_widths=[40*mm, 60*mm, 60*mm]))
    elements.append(Spacer(1, 4*mm))

    aspects = chart.get("aspects", [])
    if aspects:
        elements.append(Paragraph("Planetary Aspects", S["SectionHead"]))
        aspect_headers = ["Planet", "Aspects", "Angle", "Type"]
        aspect_rows = [aspect_headers]
        for a in aspects[:12]:
            aspect_rows.append([a["planet"], a["aspects"], f"{a['angle']}°", a["type"].title()])
        elements.append(_table(aspect_rows, col_widths=[40*mm, 40*mm, 30*mm, 50*mm]))

    if d:
        elements.append(Paragraph("Vimshottari Dasha", S["SectionHead"]))
        dasha_headers = ["Planet", "Years"]
        dasha_rows = [dasha_headers]
        for dp in d:
            dasha_rows.append([dp["planet"], f"{dp['years']:.1f}"])
        elements.append(_table(dasha_rows, col_widths=[80*mm, 80*mm]))

    elements.append(Spacer(1, 8*mm))
    elements.append(_hr())
    elements.append(Paragraph(
        "Generated by GrahSthan · Powered by Swiss Ephemeris (NASA JPL DE431)",
        S["SmallMuted"]
    ))

    doc.build(elements)
    buf.seek(0)
    return buf
