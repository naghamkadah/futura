"""FUTURA Server — Step B: Server-side Gemini API integration with .env & mock fallback.

Reads GEMINI_API_KEY only from server environment / local .env file.
Never exposes the key to browser/client files.
"""

from __future__ import annotations

import json
import os
import sys
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent
DEMO_LABEL = "הדגמה ללא מודל חי"

# JSON Schema matching Section 9 ("חוזה ה-AI") of docs/SPEC.md
AI_CONTRACT_SCHEMA: dict[str, Any] = {
    "type": "object",
    "properties": {
        "student_goal": {"type": "string"},
        "tracks": {
            "type": "array",
            "minItems": 2,
            "maxItems": 2,
            "items": {
                "type": "object",
                "properties": {
                    "name": {"type": "string"},
                    "fit_score": {"type": "integer"},
                    "pros": {"type": "array", "items": {"type": "string"}},
                    "challenges": {"type": "array", "items": {"type": "string"}},
                },
                "required": ["name", "fit_score", "pros", "challenges"],
            },
        },
        "recommended_focus": {"type": ["string", "null"]},
        "budget_limit_nis": {"type": ["integer", "null"]},
        "needs_clarification": {"type": "boolean"},
    },
    "required": [
        "student_goal",
        "tracks",
        "recommended_focus",
        "budget_limit_nis",
        "needs_clarification",
    ],
}


def load_dotenv_safe(env_path: Path) -> None:
    """Load KEY=VALUE pairs from local .env into os.environ without overwriting existing vars."""
    if not env_path.is_file():
        return
    for raw_line in env_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        if key and key not in os.environ:
            os.environ[key] = value


def build_stub_response(prompt_text: str) -> dict[str, Any]:
    """Return the fixed Step B stub response clearly labeled as a non-live demo."""
    return {
        "source": "mock",
        "label": DEMO_LABEL,
        "data": {
            "student_goal": (
                "בחירה בין חשבונאות לפסיכולוגיה עם דגש על ניתוח נתונים, "
                "עבודה עם אנשים, יציבות כלכלית ותקציב עד 15,000 ש״ח."
            ),
            "tracks": [
                {
                    "name": "חשבונאות",
                    "fit_score": 86,
                    "pros": ["יציבות תעסוקתית גבוהה", "שימוש חזק בניתוח נתונים ומספרים"],
                    "challenges": ["שנת השלמה והתמחות ממושכת", "עבודה משרדית אינטנסיבית"],
                },
                {
                    "name": "פסיכולוגיה",
                    "fit_score": 78,
                    "pros": ["עבודה משמעותית עם אנשים", "התאמה לתחומי עניין אנושיים"],
                    "challenges": ["מסלול ארוך לתואר שני קליני", "התחלה כלכלית איטית יותר"],
                },
            ],
            "recommended_focus": "חשבונאות",
            "budget_limit_nis": 15000,
            "needs_clarification": False,
        },
        "input_preview": prompt_text[:120],
    }


def compare_tracks(prompt_text: str) -> dict[str, Any]:
    """Call Gemini API on the server using google-genai, or return the labeled stub if mock/no key."""
    load_dotenv_safe(ROOT_DIR / ".env")
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    ai_mode = os.environ.get("AI_MODE", "").strip().lower()
    model_name = os.environ.get("GEMINI_MODEL", "gemini-2.5-flash").strip() or "gemini-2.5-flash"

    if not api_key or ai_mode == "mock":
        return build_stub_response(prompt_text)

    from google import genai  # Official Google GenAI SDK

    client = genai.Client(api_key=api_key)
    system_instruction = (
        "אתה יועץ אקדמי אובייקטיבי במערכת FUTURA. "
        "ענה אך ורק ב-JSON התואם לסכימה. "
        "אם לא צוין תקציב בקלט, החזר budget_limit_nis: null ו-needs_clarification: true. "
        "אם חסר מידע להכרעה, החזר recommended_focus: null."
    )
    response = client.models.generate_content(
        model=model_name,
        contents=f"{system_instruction}\n\nקלט הסטודנט:\n{prompt_text}",
        config={
            "response_mime_type": "application/json",
            "response_schema": AI_CONTRACT_SCHEMA,
        },
    )
    parsed = json.loads(response.text)
    return {
        "source": "gemini",
        "model": model_name,
        "label": None,
        "data": parsed,
    }


class FuturaHandler(SimpleHTTPRequestHandler):
    """Serves static site files and the server-side /api/compare endpoint."""

    def __init__(self, *args: Any, **kwargs: Any) -> None:
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def do_POST(self) -> None:
        if self.path != "/api/compare":
            self.send_error(HTTPStatus.NOT_FOUND, "Not Found")
            return
        length = int(self.headers.get("Content-Length", "0") or 0)
        raw = self.rfile.read(length) if length > 0 else b"{}"
        try:
            body = json.loads(raw.decode("utf-8"))
            prompt_text = str(body.get("prompt") or "").strip()
        except Exception:
            self.send_error(HTTPStatus.BAD_REQUEST, "Invalid JSON body")
            return
        if not prompt_text:
            self.send_error(HTTPStatus.BAD_REQUEST, "Missing 'prompt'")
            return

        result = compare_tracks(prompt_text)
        payload = json.dumps(result, ensure_ascii=False, indent=2).encode("utf-8")
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)


def main() -> None:
    if "--test-spec-example" in sys.argv:
        example_1 = (
            "סטודנטית מתלבטת בין חשבונאות לפסיכולוגיה. אוהבת לעבוד עם אנשים, "
            "טובה בניתוח נתונים, מעדיפה יציבות כלכלית, ותקציב שכר הלימוד שלה הוא עד 15,000 ש״ח בשנה."
        )
        result = compare_tracks(example_1)
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return

    port = int(os.environ.get("PORT", "8080"))
    server = ThreadingHTTPServer(("127.0.0.1", port), FuturaHandler)
    print(f"FUTURA server listening on http://127.0.0.1:{port}")
    server.serve_forever()


if __name__ == "__main__":
    main()
