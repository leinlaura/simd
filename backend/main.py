from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from data_loader import load_simd
from geo_loader import load_geojson

simd_data: dict = {}


@asynccontextmanager
async def lifespan(app: FastAPI):
    global simd_data
    simd_data = load_simd()
    yield


app = FastAPI(title="Deprivation Index API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=r"http://localhost:\d+",
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "ok", "zones_loaded": len(simd_data)}


@app.get("/api/simd")
def get_simd():
    return simd_data


@app.get("/api/geojson")
def get_geojson():
    try:
        return load_geojson(simd_data)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to load GeoJSON: {e}")
