"""Vercel Serverless Function for POST /api/compare — reuses server.py contract, validation, and retry logic."""

from __future__ import annotations

import json
import sys
import os
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError
from google.oauth2.id_token import verify_firebase_token
from google.auth.transport.requests import Request as GoogleRequest
from google.auth.exceptions import GoogleAuthError
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from server import ExternalServiceError, ValidationError, compare_request  # noqa: E402


PROJECT = "parallelme-ai"
PAGES = "https://naghamkadah.github.io"


def valid_user(header):
    if not header.startswith("Bearer "):
        return False
    try:
        claims = verify_firebase_token(header[7:], GoogleRequest(), audience=PROJECT)
    except (GoogleAuthError, ValueError, TypeError):
        return False
    return (claims.get("iss") == "https://securetoken.google.com/" + PROJECT
            and bool(claims.get("sub"))
            and claims.get("firebase", {}).get("sign_in_provider") == "password")


def admin_email(password):
    # Only resolve the login address after Firebase accepts the supplied password.
    email = os.environ["FUTURA_ADMIN_EMAIL"].strip()
    key = os.environ["FIREBASE_WEB_API_KEY"].strip()
    if not email or not key or not isinstance(password, str) or not 6 <= len(password) <= 4096:
        return None
    request = Request(
        "https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=" + key,
        data=json.dumps({"email": email, "password": password, "returnSecureToken": True}).encode(),
        headers={"Content-Type": "application/json"})
    with urlopen(request, timeout=10) as response:
        record = json.load(response)
    if record.get("idToken") and record.get("email", "").lower() == email.lower():
        return email
    return None


class handler(BaseHTTPRequestHandler):
    def _origin_ok(self):
        origin = self.headers.get("Origin")
        deployment = os.getenv("VERCEL_PROJECT_PRODUCTION_URL")
        return origin in (PAGES, "https://futura-study.vercel.app") or bool(deployment and origin == "https://" + deployment)

    def end_headers(self):
        if self._origin_ok():
            self.send_header("Access-Control-Allow-Origin", self.headers["Origin"])
            self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.send_header("Vary", "Origin")
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(204 if self._origin_ok() else 403)
        self.end_headers()

    """Vercel Python runtime entrypoint."""

    def _send_json(self, status: int, obj: dict) -> None:
        payload = json.dumps(obj, ensure_ascii=False, indent=2).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def do_POST(self) -> None:
        if not self._origin_ok() or self.headers.get_content_type() != "application/json":
            return self._send_json(403, {"ok": False})
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if not 0 < length <= 32768:
                raise ValueError()
            body = json.loads(self.rfile.read(length).decode("utf-8"))
            if not isinstance(body, dict):
                raise ValueError()
        except ValueError:
            self.send_error(HTTPStatus.BAD_REQUEST, "Invalid comparison request")
            return
        try:
            if body.get("action") == "admin-login":
                try:
                    email = admin_email(body.get("password"))
                except HTTPError as exc:
                    return self._send_json(429 if exc.code == 429 else 401, {"ok": False})
                except (KeyError, URLError, TimeoutError, ValueError):
                    return self._send_json(503, {"ok": False})
                if not email:
                    return self._send_json(401, {"ok": False})
                return self._send_json(200, {"email": email})
            if not valid_user(self.headers.get("Authorization", "")):
                return self._send_json(401, {"ok": False})
            result = compare_request(body)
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
