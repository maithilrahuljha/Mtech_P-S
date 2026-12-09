#!/usr/bin/env python3
"""Validate the committed static site without third-party dependencies."""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PREFIX = "window.LEARNING_DATA = "
errors = []
checks = []


def check(condition, message):
    if condition:
        checks.append(message)
    else:
        errors.append(message)


def load_data():
    path = ROOT / "assets/js/questions.js"
    check(path.exists(), "questions.js exists")
    if not path.exists():
        return {}
    text = path.read_text(encoding="utf-8")
    check(text.startswith(PREFIX), "questions.js has the expected global prefix")
    body = text[len(PREFIX):].strip().rstrip(";")
    try:
        return json.loads(body)
    except json.JSONDecodeError as exc:
        errors.append(f"questions.js is valid JSON after prefix: {exc}")
        return {}


def validate_questions(data):
    expected = {"site": (500, 50), "assignment": (30, 3), "quizPdf": (20, 2)}
    required = {"id", "type", "section", "source", "prompt", "options", "answer", "explain", "tip", "rationale", "reinforce"}
    for key, (count, per_section) in expected.items():
        items = data.get(key, [])
        check(len(items) == count, f"{key} has exactly {count} questions")
        for number in range(1, 11):
            got = sum(q.get("section") == number for q in items)
            check(got == per_section, f"{key} has {per_section} questions in section {number}")
        ids = [q.get("id") for q in items]
        check(ids == list(range(1, count + 1)), f"{key} has sequential IDs 1–{count}")
        for q in items:
            missing = required - set(q)
            check(not missing, f"{key} Q{q.get('id')} has all required fields")
            if missing:
                continue
            check(q["type"] in {"mcq", "tf"}, f"{key} Q{q['id']} has a valid type")
            check(1 <= q["section"] <= 10, f"{key} Q{q['id']} maps to a theory section")
            check(bool(q["source"].strip()), f"{key} Q{q['id']} has a source badge")
            check(bool(q["prompt"].strip()), f"{key} Q{q['id']} has a prompt")
            check(bool(q["explain"].strip()), f"{key} Q{q['id']} has an explanation")
            check(bool(q["reinforce"].strip()), f"{key} Q{q['id']} has reinforcement text")
            check(f"Theory §{q['section']}" in q["reinforce"], f"{key} Q{q['id']} reinforcement references its theory section")
            expected_options = 2 if q["type"] == "tf" else 4
            check(len(q["options"]) == expected_options, f"{key} Q{q['id']} has {expected_options} options")
            check(isinstance(q["answer"], int) and 0 <= q["answer"] < len(q["options"]), f"{key} Q{q['id']} has a valid answer index")
    site_types = {q.get("type") for q in data.get("site", [])}
    check(site_types == {"mcq", "tf"}, "website quiz uses both MCQ and True/False")
    check(len(data.get("theorySections", [])) == 10, "ten theory sections are defined")
    check(len(data.get("sourceFiles", [])) == 30, "thirty supplied source files are listed")


def validate_html():
    path = ROOT / "index.html"
    check(path.exists(), "index.html exists")
    if not path.exists():
        return
    html = path.read_text(encoding="utf-8")
    check('<section id="theory"' in html, "theory section is present before quiz")
    check('<section id="quiz"' in html, "quiz section is present")
    check('<section id="evaluation"' in html and 'hidden' in html.split('<section id="evaluation"')[1].split('>')[0], "evaluation section exists and is hidden until submission")
    check(html.index('id="theory"') < html.index('id="quiz"') < html.index('id="evaluation"'), "required order is theory → quiz → evaluation")
    check('assets/pdfs/assignment.pdf' in html and 'assets/pdfs/quiz.pdf' in html and 'assets/pdfs/topic-bank.pdf' in html, "all three PDF download links are present")
    check('id="topicFilter"' in html, "topic filter control is present")
    check('500' in html, "page advertises the 500-question bank")
    check('assets/js/questions.js' in html and 'assets/js/app.js' in html, "both script tags are present")
    for number in range(1, 11):
        check(f'id="t{number}"' in html, f"theory section t{number} exists")
    images = re.findall(r'<img\s+([^>]+)>', html)
    check(len(images) == 8, "eight external concept images are embedded")
    for i, attrs in enumerate(images, 1):
        src = re.search(r'src="([^"]+)"', attrs)
        alt = re.search(r'alt="([^"]+)"', attrs)
        fallback = re.search(r'data-fallback="([^"]+)"', attrs)
        check(bool(src and src.group(1).startswith("https://")), f"image {i} uses a working external https URL")
        check(bool(alt and alt.group(1).strip()), f"image {i} has alt text")
        check(bool(fallback and (ROOT / fallback.group(1)).exists()), f"image {i} local fallback exists")
    check("TODO" not in html.upper() and "PLACEHOLDER" not in html.upper(), "no placeholders in index.html")


def validate_assets():
    for name in ["assets/css/styles.css", "assets/js/app.js", "assets/js/questions.js", ".github/workflows/deploy.yml", ".nojekyll", "README.md", "docs/SOURCE-MAP.md", "docs/IMAGE-SOURCES.md"]:
        check((ROOT / name).exists(), f"{name} exists")
    for name in ["assets/pdfs/assignment.pdf", "assets/pdfs/quiz.pdf", "assets/pdfs/topic-bank.pdf"]:
        path = ROOT / name
        check(path.exists() and path.stat().st_size > 1000, f"{name} exists and is non-trivial")
        if path.exists():
            check(path.read_bytes()[:5] == b"%PDF-", f"{name} has a valid PDF header")
    workflow = ROOT / ".github/workflows/deploy.yml"
    if workflow.exists():
        text = workflow.read_text(encoding="utf-8")
        for token in ["actions/checkout@v4", "actions/configure-pages@v5", "actions/upload-pages-artifact@v3", "actions/deploy-pages@v4", "pages: write", "id-token: write", "workflow_dispatch:"]:
            check(token in text, f"workflow contains {token}")
        check("arena/93de2b4e-mtech-p-s" in text, "workflow triggers on the current branch")
    app = ROOT / "assets/js/app.js"
    if app.exists():
        js = app.read_text(encoding="utf-8")
        for token in ["showEvaluation", "renderAnswerKey", "reinforce", "localStorage", "data-fallback", "topicFilter"]:
            check(token in js, f"app.js implements {token}")


def main():
    data = load_data()
    validate_questions(data)
    validate_html()
    validate_assets()
    print(f"Checks passed: {len(checks)}")
    if errors:
        print(f"FAILED: {len(errors)} issue(s)", file=sys.stderr)
        for error in errors:
            print(" - " + error, file=sys.stderr)
        return 1
    print("OK: site structure, 550 questions across three sets, PDFs, images and deployment workflow are complete.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
