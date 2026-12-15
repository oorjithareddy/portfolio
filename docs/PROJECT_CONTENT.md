# Project content: sources and gaps

Rule: nothing is stated that is not in a repo, a README, source code, the public GitHub profile README, the publication, or the owner's brief.

| Project | Source | Notes |
| --- | --- | --- |
| Manan | `manan` code + README, live at manan-sepia.vercel.app | Prototype. Replaces the resume's "Mental Wellness Website" extracurricular entry. Breathing demo copies the app's 4-2-6 timings. |
| Vensora | brief, profile README | Private. No stack, dates or metrics published. "Not commercially launched." |
| Wonderfoundry | brief, profile README | Private. In development. |
| CodeAtlas | `codeatlas` code + README | Wexa AI CognoDB take-home assignment |
| Collaborative Canvas | code, README, ARCHITECTURE.md | |
| Enterprise Knowledge Assistant | code (README is empty) | Gemini + FAISS + SQLite (Olist). Validator ported verbatim to JS. No hit-rate numbers were found, so none are claimed. |
| Warehouse Robot | README, `rts_code.ino` | Demo reproduces the firmware's non-preemptive loop |
| Material Recognition Glove | profile README, RAG test questions (BME688, ESP32-S3) | "83%" is quoted as reported. Paper not yet listed as published |
| Smart Diet Curation | README, notebook, DOI 10.1007/978-981-96-6537-2_21, EasyChair abstract (86%) | Demo counts computed from `IndianFoodDatasetCSV_edited.csv` (6,871 rows) by keyword match: dairy = milk, curd, yogurt, paneer, cheese, butter, ghee, cream, khoya; gluten = wheat, maida, atta, semolina, sooji, rava, barley, rye, bread, noodles, pasta; nuts = peanut, almond, cashew, walnut, pistachio |
| FOD | README, training notes | README says imgsz 416; the notebook trains at 640. The site avoids stating either. Single "FOD" class. |
| Water Supply | code + README | README says React; the code is Flask + Jinja, so the site says Flask/Jinja |
| SafeNav, Smart Soil Irrigation | READMEs | |

**Needs the owner**
1. Personal Study Planner: repo or description (currently omitted).
2. Vensora / Wonderfoundry: role dates, stack you're happy to publish, any screenshots.
3. Glove: your exact role, venue status, images.
4. Experience: any internships or roles not on GitHub, with dates.
5. Screenshots for CodeAtlas, Canvas and Water Supply. Put them in `public/projects/<slug>/` and they can replace the generated covers.
6. Personal interests and creative side (About page currently sticks to verified facts).

**Security findings in other public repos (recommend fixing)**
- `FOD/CODE (OL).txt` contains a Roboflow API key in plain text. Revoke it in Roboflow and remove it from the file.
- `Water-Supply-Management/app.py` hard-codes the Flask `secret_key` and local DB credentials.
