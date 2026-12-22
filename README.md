# Scottish Deprivation Index

Interactive map of the Scottish Index of Multiple Deprivation (SIMD) 2020. Visualises 6,976 data zones across Scotland with a choropleth coloured by any of 37 indicators across income, employment, health, education, access, crime, and housing domains.

## Stack

- **Backend** — FastAPI, serving parsed SIMD data and simplified GeoJSON
- **Frontend** — React + Vite, Leaflet choropleth map

## Setup

### Data files required

The following files are excluded from version control and must be sourced separately from the [Scottish Government open data](https://spatialdata.gov.scot):

```
backend/data/SIMD+2020v2+-+indicators.xlsx
backend/data/SIMD+2020v2+-+ranks.xlsx
backend/data_zones/SG_DataZone_Bdry_2011.shp  (+ .dbf, .prj, .shx, .cpg, .sbn, .sbx)
```

### Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

Runs on `http://localhost:8000`.

On first request to `/api/geojson`, the shapefile is reprojected from British National Grid to WGS84, simplified, and cached to `backend/data/data_zones_simplified.geojson`. Subsequent startups load from the cache (~1s).

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on `http://localhost:5173` (or next available port).

## Usage

- **Indicator selector** — dropdown in the header switches the choropleth between 37 indicators grouped by domain
- **Colour scale** — quantile-based, so the full green→red spectrum is always used regardless of data skew
- **Click a zone** — side panel shows all indicator values for that data zone, with the selected indicator highlighted
- **Legend** — shows the actual min/max values for the selected indicator
