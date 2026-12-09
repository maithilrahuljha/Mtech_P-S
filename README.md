# EMC5103 · Probability and Statistics learning hub

A complete, responsive, static learning website built **only** from the supplied Google Drive course materials. It follows the required order: **structured theory → 500-question interactive quiz (50 per topic) → instant evaluation/reinforcement**, with three downloadable PDFs and a working GitHub Pages Actions workflow.

## Repo structure

```text
.
├── index.html                         # Theory, quiz UI, evaluation, downloads, source trace
├── assets/
│   ├── css/styles.css                 # Responsive self-contained styling
│   ├── js/
│   │   ├── questions.js               # Generated single source of truth for all question sets
│   │   └── app.js                     # Quiz rendering, scoring, answer key, reinforcement
│   ├── pdfs/
│   │   ├── assignment.pdf             # 30 exam-level practice questions + answer key
│   │   ├── quiz.pdf                   # 20 quick-check questions + answer key
│   │   └── topic-bank.pdf             # 500 website questions, 50 per topic, + answer key
│   └── images/fallback/               # Verified local fallbacks for the 8 external images
├── docs/
│   ├── SOURCE-MAP.md                  # Section-by-section trace to the Drive files
│   └── IMAGE-SOURCES.md               # Verified external image URLs, captions and alt text
├── tools/
│   ├── content_meta.py                # Theory sections, source list, question constructors
│   ├── topic_fact_bank.py             # 9 source-linked fact cards per topic, expanded into 450 questions
│   ├── site_questions.py              # 500 interactive quiz questions, 50 per topic
│   ├── assignment_questions.py        # 30 assignment-PDF questions
│   ├── quiz_pdf_questions.py          # 20 quiz-PDF questions
│   ├── build_site_assets.py           # Regenerates questions.js and all three PDFs
│   ├── validate_content.py            # Content/link/workflow validation
│   └── requirements.txt               # reportlab, used only to regenerate PDFs
├── .github/workflows/deploy.yml       # GitHub Pages deployment
├── .nojekyll                          # Keep all static assets on GitHub Pages
└── .gitignore
```

## Run locally

No build step is needed. From the repository root:

```bash
python3 -m http.server 8000 --bind 0.0.0.0
```

Then open `http://localhost:8000/`. All site logic is plain HTML/CSS/JS; the only external runtime resources are the eight captioned concept-image URLs, each with a local fallback.

## Regenerate the question bank and PDFs

The committed `questions.js` and PDFs are ready to deploy. To regenerate them after editing a question module:

```bash
python3 -m venv .venv
.venv/bin/pip install -r tools/requirements.txt
.venv/bin/python tools/build_site_assets.py
.venv/bin/python tools/validate_content.py
```

## Deploy on GitHub Pages

1. Push this branch to GitHub.
2. In the repository, open **Settings → Pages**.
3. Set **Build and deployment → Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` runs on pushes to `main` or `arena/93de2b4e-mtech-p-s`, and can also be started manually with **Run workflow**.
5. GitHub publishes the repository root as the static site; the workflow reports the live `page_url` in the deployment job.

No Jekyll processing is used (`.nojekyll` is present), so `assets/`, `docs/` and the PDFs are published unchanged.

## Content provenance

- Lecture flow: `F-1.pdf` → `F-2.pdf` → `F-3.pdf` → `Updated F-4.pdf` → `Updated F5.pdf`, plus the named topic handouts.
- Lab style: `EMC5103_Lab1.ipynb` … `EMC5103_Lab12.ipynb` and the plotting/random-sample handouts.
- Exam style: `Probability_Statistics_Quiz_Questions_1.pdf` (80-question revision pack) and the supplied assignment-style questions.
- Definitions/checks: `Book-1(Mathematical Statistics by Ramchandran  Tsokos).pdf`.
- Every theory section, website question and PDF question carries a source badge and a Theory §1–§10 link. See `docs/SOURCE-MAP.md`.

The assignment and quick-check PDFs are intentionally **one level up** in difficulty: they combine definitions with short calculations and interpretation of the exact lab scenarios, but introduce no topics beyond the supplied materials. The `topic-bank.pdf` is the offline copy of all 500 website questions, grouped 50 per topic.
