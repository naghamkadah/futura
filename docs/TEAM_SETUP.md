# Running FUTURA locally

Use Python 3.11 or newer in a virtual environment. From the repository root, run:

    python -m pip install -r requirements.txt
    python -X utf8 server.py

Open http://127.0.0.1:8080/ and sign in with your own FUTURA account.
This checkout uses the shared Firebase project. Use designated test accounts and avoid submitting real student data.

## Gemini

Copy .env.example to .env on your machine and set GEMINI_API_KEY to your own authorized key. Restart the server. Without a key, or with AI_MODE=mock, the website shows a local comparison only. Do not put credentials in frontend files or commits.

GitHub Pages serves static assets only. The AI summary requires the Python API at /api/compare on the same origin. For shared hosting set the secret on the server, enforce usage controls and test with synthetic data before rollout.

## Administration

For one-field login on localhost or 127.0.0.1, create admin.local.json at the project root with {"email":"your-admin@example.com"}. Enter your own FUTURA admin password in the code field. The email is a local convenience setting, never authorization. Never include a password in this file. Other hosts use email and password.

Firebase must issue the futuraRole custom claim (super, or tenant with futuraTenant). Changes to firestore.rules in Git do not change live permissions. Review and test the rules separately before applying them.

## Offline checks

    python -X utf8 tests/test_validation.py
    python -X utf8 tests/test_comparison.py
