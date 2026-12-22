import json
from pathlib import Path

import shapefile
from pyproj import Transformer
from shapely.geometry import Polygon, MultiPolygon, mapping
from shapely.ops import transform

_SHP = Path(__file__).parent / "data_zones" / "SG_DataZone_Bdry_2011.shp"
_GEOJSON = Path(__file__).parent / "data" / "data_zones_simplified.geojson"

_transformer = Transformer.from_crs("EPSG:27700", "EPSG:4326", always_xy=True)

# Simplification tolerance in degrees (~50m at Scottish latitudes)
_SIMPLIFY_TOLERANCE = 0.0005

_cache: dict | None = None


def load_geojson(simd: dict[str, dict]) -> dict:
    global _cache
    if _cache is None:
        if _GEOJSON.exists():
            with open(_GEOJSON) as f:
                _cache = json.load(f)
        elif _SHP.exists():
            _cache = _shp_to_geojson()
            with open(_GEOJSON, "w") as f:
                json.dump(_cache, f)
        else:
            raise FileNotFoundError(
                "No boundary data found. Expected shapefile at "
                f"{_SHP} or GeoJSON at {_GEOJSON}."
            )
    return _merge(_cache, simd)


def _shp_to_geojson() -> dict:
    sf = shapefile.Reader(str(_SHP))
    fields = [f[0] for f in sf.fields[1:]]
    features = []

    for shape_rec in sf.iterShapeRecords():
        props = dict(zip(fields, shape_rec.record))
        geometry = _reproject_and_simplify(shape_rec.shape)
        if geometry:
            features.append({"type": "Feature", "properties": props, "geometry": geometry})

    return {"type": "FeatureCollection", "features": features}


def _reproject_and_simplify(shape) -> dict | None:
    if shape.shapeType != 5:
        return None

    parts = list(shape.parts) + [len(shape.points)]
    rings = [shape.points[parts[i]:parts[i + 1]] for i in range(len(parts) - 1)]

    if not rings:
        return None

    exterior = rings[0]
    holes = rings[1:]

    poly = Polygon(exterior, holes)
    poly = transform(_transformer.transform, poly)
    poly = poly.simplify(_SIMPLIFY_TOLERANCE, preserve_topology=True)

    return mapping(poly)


def _merge(geojson: dict, simd: dict[str, dict]) -> dict:
    features = []
    for feature in geojson["features"]:
        props = dict(feature.get("properties") or {})
        dz = props.get("DataZone")
        if dz and dz in simd:
            props.update(simd[dz])
        features.append({**feature, "properties": props})
    return {"type": "FeatureCollection", "features": features}
