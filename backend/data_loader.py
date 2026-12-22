from pathlib import Path
import openpyxl

_XLSX = Path(__file__).parent / "data" / "SIMD+2020v2+-+indicators.xlsx"

_cache: dict[str, dict] | None = None


def load_simd() -> dict[str, dict]:
    global _cache
    if _cache is not None:
        return _cache

    wb = openpyxl.load_workbook(_XLSX, read_only=True)
    ws = wb["Data"]
    rows = ws.iter_rows(values_only=True)
    headers = next(rows)

    _cache = {}
    for row in rows:
        record = dict(zip(headers, row))
        dz = record.pop("Data_Zone")
        _cache[dz] = record

    return _cache
