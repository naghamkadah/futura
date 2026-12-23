"""Vercel Serverless Function for POST /api/compare — reuses server.py contract, validation, and retry logic."""

from __future__ import annotations

import json
import sys
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from server import ExternalServiceError, ValidationError, compare_tracks  # noqa: E402


class handler(BaseHTTPRequestHandler):
    """Vercel Python runtime entrypoint."""

    def _send_json(self, status: int, obj: dict) -> None:
        payload = json.dumps(obj, ensure_ascii=False, indent=2).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def do_POST(self) -> None:
        length = int(self.headers.get("Content-Length", "0") or 0)
        raw = self.rfile.read(length) if length > 0 else b"{}"
        try:
            body = json.loads(raw.decode("utf-8"))
            prompt_text = str(body.get("prompt") or "").strip()
        except Exception:
            self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "קלט JSON לא תקין."})
            return

        if not prompt_text:
            self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "חסר שדה prompt."})
            return

        try:
            result = compare_tracks(prompt_text)
        except ValidationError as exc:
            self._send_json(HTTPStatus.UNPROCESSABLE_ENTITY, {"ok": False, "error": str(exc)})
            return
        except ExternalServiceError as exc:
            self._send_json(
                exc.status_code,
                {"ok": False, "error": str(exc), "attempts": getattr(exc, "attempts", 1)},
            )
            return

        self._send_json(HTTPStatus.OK, result)
