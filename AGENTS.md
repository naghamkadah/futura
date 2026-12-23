# FUTURA (ParallelMe) — הנחיות לעבודה עם סוכן הקוד

## כללי בסיס
- קובץ `docs/SPEC.md` מכיל את אפיון המוצר ואת חוזה ה-AI.
- מפתחות API נשמרים אך ורק בקובץ `.env` בצד השרת (ולא בקוד הדפדפן או ב-Git).
- כל תשובה שחוזרת ממודל ה-AI עוברת בדיקת תקינות בצד השרת (`validate_ai_output`) לפני הצגתה.

## איך בודקים
להרצת הבדיקות האוטומטיות של בדיקת הפלט בצד השרת (ללא רשת וללא מפתח API):
```bash
python tests/test_validation.py
```
(או ב-Windows עם Anaconda: `C:\Users\nnagh\anaconda3\python.exe tests/test_validation.py`)
