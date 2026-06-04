import os
import time
import hashlib
import hmac
from collections import defaultdict
from datetime import date
from fastapi import FastAPI, HTTPException, Request, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse, JSONResponse
from fastapi.security import APIKeyHeader
from pydantic import BaseModel, field_validator

import razorpay
import swisseph as swe

from astro.kundli import compute_full_chart
from astro.compatibility import compute_compatibility
from astro.muhurta import find_muhurta
from reports.pdf_generator import generate_pdf
from numerology.chaldean import compute as compute_numerology
from vastu.analyzer import analyze_zone, analyze_property, match_property_to_person

# --- Config ---
ALLOWED_ORIGINS = os.environ.get("ALLOWED_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000,https://grahsthan.com").split(",")
API_KEYS = [k.strip() for k in os.environ.get("API_KEYS", "").split(",") if k.strip()]
RATE_LIMIT = int(os.environ.get("RATE_LIMIT", "100"))
RATE_WINDOW = int(os.environ.get("RATE_WINDOW", "60"))

RAZORPAY_KEY_ID = os.environ.get("RAZORPAY_KEY_ID", "")
RAZORPAY_KEY_SECRET = os.environ.get("RAZORPAY_KEY_SECRET", "")
razorpay_client = None
if RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET:
    razorpay_client = razorpay.Client(auth=(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET))

# --- Rate limiter ---
_rate_store: dict = defaultdict(list)

def _rate_key(request: Request) -> str:
    key = request.headers.get("X-API-Key") or request.client.host or "unknown"
    return f"{request.url.path}:{key}"

def check_rate_limit(request: Request):
    now = time.time()
    rk = _rate_key(request)
    window = _rate_store[rk]
    cutoff = now - RATE_WINDOW
    while window and window[0] < cutoff:
        window.pop(0)
    if len(window) >= RATE_LIMIT:
        raise HTTPException(status_code=429, detail="Rate limit exceeded")
    window.append(now)

# --- API key auth (optional) ---
api_key_header = APIKeyHeader(name="X-API-Key", auto_error=False)

async def verify_api_key(api_key: str = Depends(api_key_header)):
    if not API_KEYS:
        return None
    if not api_key or api_key not in API_KEYS:
        raise HTTPException(status_code=403, detail="Invalid or missing API key")
    return api_key

# --- App ---
app = FastAPI(title="GrahSthan API", version="0.2.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "X-API-Key"],
    expose_headers=["Content-Disposition"],
)

@app.middleware("http")
async def security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["X-XSS-Protection"] = "1; mode=block"
    response.headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains"
    response.headers["Content-Security-Policy"] = "default-src 'none'; script-src 'none'; connect-src 'self'; img-src 'self'; style-src 'unsafe-inline'"
    return response

@app.middleware("http")
async def rate_limit_middleware(request: Request, call_next):
    if request.url.path.startswith("/health"):
        return await call_next(request)
    check_rate_limit(request)
    return await call_next(request)

# --- Models ---
class ChartRequest(BaseModel):
    dob: date
    hours: float = 12.0
    lat: float = 18.52
    lng: float = 73.86
    tz_offset: float = 5.5

    @field_validator("hours")
    @classmethod
    def valid_hours(cls, v):
        if v < 0 or v >= 24:
            raise ValueError("Hours must be 0-24")
        return v

    @field_validator("lat")
    @classmethod
    def valid_lat(cls, v):
        if v < -90 or v > 90:
            raise ValueError("Latitude must be -90 to 90")
        return v

    @field_validator("lng")
    @classmethod
    def valid_lng(cls, v):
        if v < -180 or v > 180:
            raise ValueError("Longitude must be -180 to 180")
        return v

    @field_validator("tz_offset")
    @classmethod
    def valid_tz(cls, v):
        if v < -12 or v > 14:
            raise ValueError("Timezone offset must be -12 to 14")
        return v

class NumerologyRequest(BaseModel):
    name: str
    dob: date

class VastuZoneRequest(BaseModel):
    zone: str
    facing: str = "north"

class VastuPropertyRequest(BaseModel):
    rooms: list
    facing: str = "north"

class CompatibilityRequest(BaseModel):
    property_facing: str
    sun_sign: str

class MuhurtaRequest(BaseModel):
    event: str = "Wedding"
    days: int = 30

class MatchCompatibilityRequest(BaseModel):
    male_dob: date
    male_hours: float = 12.0
    male_lat: float = 18.52
    male_lng: float = 73.86
    male_tz: float = 5.5
    female_dob: date
    female_hours: float = 12.0
    female_lat: float = 18.52
    female_lng: float = 73.86
    female_tz: float = 5.5

class CreateOrderRequest(BaseModel):
    amount: int = 9900
    receipt: str = ""

class VerifyPaymentRequest(BaseModel):
    razorpay_order_id: str
    razorpay_payment_id: str
    razorpay_signature: str

# --- Routes ---
@app.get("/health")
def health():
    try:
        jd = swe.julday(2026, 6, 3, 5.5)
        ayanamsa = swe.get_ayanamsa_ut(jd)
        return {"status": "ok", "engine": "GrahSthan", "version": "0.2.0", "ephemeris_available": True, "ayanamsa": round(ayanamsa, 4)}
    except Exception as e:
        return JSONResponse(status_code=503, content={"status": "error", "engine": "GrahSthan", "detail": f"Ephemeris unavailable: {str(e)}"})

@app.post("/compute/kundli")
def kundli(req: ChartRequest, _: str = Depends(verify_api_key)):
    try:
        chart = compute_full_chart(req.dob, req.hours, req.lat, req.lng, req.tz_offset)
        return {"success": True, "data": chart}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/compute/numerology")
def numerology(req: NumerologyRequest, _: str = Depends(verify_api_key)):
    try:
        result = compute_numerology(req.name, req.dob)
        return {"success": True, "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/compute/vastu/zone")
def vastu_zone(req: VastuZoneRequest, _: str = Depends(verify_api_key)):
    try:
        result = analyze_zone(req.zone, req.facing)
        return {"success": True, "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/compute/vastu/property")
def vastu_property(req: VastuPropertyRequest, _: str = Depends(verify_api_key)):
    try:
        results = analyze_property(req.rooms, req.facing)
        return {"success": True, "data": results}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/compute/vastu/match")
def vastu_match(req: CompatibilityRequest, _: str = Depends(verify_api_key)):
    try:
        result = match_property_to_person(req.property_facing, req.sun_sign)
        return {"success": True, "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/compute/muhurta")
def muhurta(req: MuhurtaRequest, _: str = Depends(verify_api_key)):
    try:
        result = find_muhurta(req.event, days=req.days)
        return {"success": True, "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/compute/compatibility")
def compatibility(req: MatchCompatibilityRequest, _: str = Depends(verify_api_key)):
    try:
        result = compute_compatibility(
            req.male_dob, req.male_hours, req.male_lat, req.male_lng, req.male_tz,
            req.female_dob, req.female_hours, req.female_lat, req.female_lng, req.female_tz,
        )
        return {"success": True, "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/payment/config")
def payment_config(_: str = Depends(verify_api_key)):
    return {"key_id": RAZORPAY_KEY_ID, "test_mode": not bool(razorpay_client)}

@app.post("/payment/create-order")
def create_order(req: CreateOrderRequest, _: str = Depends(verify_api_key)):
    if razorpay_client is None:
        order_id = f"order_test_{abs(hash(str(req.amount)))}"
        return {"success": True, "data": {"id": order_id, "amount": req.amount, "currency": "INR", "test_mode": True}}
    try:
        order = razorpay_client.order.create({
            "amount": req.amount,
            "currency": "INR",
            "receipt": req.receipt or None,
        })
        return {"success": True, "data": order}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/payment/verify")
def verify_payment(req: VerifyPaymentRequest, _: str = Depends(verify_api_key)):
    if RAZORPAY_KEY_SECRET:
        expected_sig = hmac.new(
            RAZORPAY_KEY_SECRET.encode(),
            f"{req.razorpay_order_id}|{req.razorpay_payment_id}".encode(),
            hashlib.sha256,
        ).hexdigest()
        if expected_sig != req.razorpay_signature:
            raise HTTPException(status_code=400, detail="Invalid signature")
    return {"success": True, "data": {"verified": True}}

@app.post("/compute/report-pdf")
def report_pdf(req: ChartRequest, _: str = Depends(verify_api_key)):
    try:
        pdf_buf = generate_pdf(req.dob, req.hours, req.lat, req.lng, req.tz_offset)
        return StreamingResponse(pdf_buf, media_type="application/pdf",
            headers={"Content-Disposition": "attachment; filename=grahsthan_report.pdf"})
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/compute/free-preview")
def free_preview(req: ChartRequest, _: str = Depends(verify_api_key)):
    try:
        chart = compute_full_chart(req.dob, req.hours, req.lat, req.lng, req.tz_offset)
        summary = chart["summary"]
        return {
            "success": True,
            "data": {
                "sun_sign": summary["sun_sign"],
                "moon_sign": summary["moon_sign"],
                "ascendant_sign": summary["ascendant_sign"],
                "moon_nakshatra": summary["moon_nakshatra"],
                "moon_nakshatra_lord": summary["moon_nakshatra_lord"],
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
