"""Regression tests for both HTTP handlers' shared comparison contract."""
import os
import sys
import unittest
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import server


class ComparisonTests(unittest.TestCase):
    def setUp(self):
        self.req = {"tracks": ["Nursing", "Physiotherapy"], "lang": "en",
                    "profile": {"yearlyBudget": 20000}, "consent": True}

    def test_no_unrelated_demo(self):
        with patch.dict(os.environ, AI_MODE="mock"):
            self.assertEqual(server.compare_request(self.req),
                             {"source": "local", "tracks": self.req["tracks"]})

    def test_reject_invalid_or_private_input(self):
        for change in ({"consent": False}, {"tracks": ["A", "A"]},
                       {"lang": "xx"}, {"profile": {"email": "x"}}):
            with self.subTest(change=change), self.assertRaises(server.ValidationError):
                server.compare_request({**self.req, **change})

    @patch.dict(os.environ, AI_MODE="live", GEMINI_API_KEY="unit-test-only")
    @patch.object(server, "compare_tracks")
    def test_match_and_language(self, model):
        for lang, label in (("ar","Arabic"), ("he","Hebrew"), ("en","English")):
            model.return_value = {"source":"gemini", "data":{
                "tracks":[{"name": name} for name in self.req["tracks"]]}}
            server.compare_request({**self.req,"lang":lang})
            prompt = model.call_args.args[0]
            self.assertIn(label, prompt)
            self.assertIn("20000", prompt)
            model.return_value["data"]["tracks"][0]["name"] = "Unrelated"
            with self.assertRaises(server.ValidationError):
                server.compare_request(self.req)


if __name__ == "__main__":
    unittest.main()
