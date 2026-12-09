#!/usr/bin/env python3
"""Build questions.js and three downloadable PDFs from the shared question bank.

Run from the repository root:
    python3 tools/build_site_assets.py

The generated files are committed so the static site needs no build step.
"""
from __future__ import annotations

import json
import sys
import unicodedata
from itertools import groupby
from pathlib import Path
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parents[1]
TOOLS = ROOT / "tools"
sys.path.insert(0, str(TOOLS))

from content_meta import THEORY_SECTIONS, SOURCE_FILES  # noqa: E402
from site_questions import SITE_QUESTIONS  # noqa: E402
from assignment_questions import ASSIGNMENT_QUESTIONS  # noqa: E402
from quiz_pdf_questions import QUIZ_PDF_QUESTIONS  # noqa: E402

JS_PATH = ROOT / "assets/js/questions.js"
PDF_DIR = ROOT / "assets/pdfs"
PREFIX = "window.LEARNING_DATA = "


def payload():
    return {
        "theorySections": THEORY_SECTIONS,
        "sourceFiles": SOURCE_FILES,
        "site": SITE_QUESTIONS,
        "assignment": ASSIGNMENT_QUESTIONS,
        "quizPdf": QUIZ_PDF_QUESTIONS,
    }


def write_questions_js():
    data = payload()
    expected = {"site": 500, "assignment": 30, "quizPdf": 20}
    for key, count in expected.items():
        if len(data[key]) != count:
            raise RuntimeError(f"{key} must contain {count} questions, found {len(data[key])}")
    JS_PATH.parent.mkdir(parents=True, exist_ok=True)
    JS_PATH.write_text(
        PREFIX + json.dumps(data, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
    print(f"Wrote {JS_PATH.relative_to(ROOT)}")


def load_questions_js():
    text = JS_PATH.read_text(encoding="utf-8")
    if not text.startswith(PREFIX):
        raise RuntimeError("questions.js has an unexpected prefix")
    body = text[len(PREFIX):].strip()
    if body.endswith(";"):
        body = body[:-1]
    return json.loads(body)


def find_fonts():
    candidates = [
        Path("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"),
        Path("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"),
        Path("/Library/Fonts/DejaVuSans.ttf"),
        Path("/Library/Fonts/DejaVuSans-Bold.ttf"),
    ]
    regular = next((p for p in candidates if p.exists() and "Bold" not in p.name), None)
    bold = next((p for p in candidates if p.exists() and "Bold" in p.name), None)
    return regular, bold


def ascii_fallback(text):
    normalized = unicodedata.normalize("NFKD", text)
    return normalized.encode("ascii", "ignore").decode("ascii")


def answer_label(q):
    if q["type"] == "tf":
        return "A (True)" if q["answer"] == 0 else "B (False)"
    return chr(65 + q["answer"])


def make_pdf(path, title, subtitle, questions, level_note):
    from reportlab.lib import colors
    from reportlab.lib.enums import TA_LEFT
    from reportlab.lib.pagesizes import A4
    from reportlab.lib.styles import ParagraphStyle
    from reportlab.lib.units import mm
    from reportlab.pdfbase import pdfmetrics
    from reportlab.pdfbase.ttfonts import TTFont
    from reportlab.platypus import (
        KeepTogether, PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle,
    )

    regular, bold = find_fonts()
    use_unicode = regular is not None and bold is not None
    if use_unicode:
        pdfmetrics.registerFont(TTFont("DejaVu", str(regular)))
        pdfmetrics.registerFont(TTFont("DejaVu-Bold", str(bold)))
        font = "DejaVu"
        font_bold = "DejaVu-Bold"
    else:
        font = "Helvetica"
        font_bold = "Helvetica-Bold"

    def clean(text):
        text = str(text)
        if not use_unicode:
            text = ascii_fallback(text)
        return escape(text)

    navy = colors.HexColor("#102a43")
    slate = colors.HexColor("#486581")
    teal = colors.HexColor("#0f766e")
    pale = colors.HexColor("#edf7f6")

    styles = {
        "title": ParagraphStyle("title", fontName=font_bold, fontSize=17, leading=21, textColor=navy, spaceAfter=6),
        "subtitle": ParagraphStyle("subtitle", fontName=font, fontSize=9, leading=13, textColor=slate, spaceAfter=8),
        "note": ParagraphStyle("note", fontName=font, fontSize=8.5, leading=12, textColor=slate, backColor=pale, borderPadding=6, spaceAfter=10),
        "section": ParagraphStyle("section", fontName=font_bold, fontSize=10.5, leading=14, textColor=teal, spaceBefore=10, spaceAfter=5),
        "question": ParagraphStyle("question", fontName=font_bold, fontSize=9, leading=12.5, textColor=navy, spaceAfter=3),
        "option": ParagraphStyle("option", fontName=font, fontSize=8.6, leading=11.5, leftIndent=10, spaceAfter=1),
        "source": ParagraphStyle("source", fontName=font, fontSize=7.2, leading=9, textColor=slate, spaceAfter=6),
        "answerTitle": ParagraphStyle("answerTitle", fontName=font_bold, fontSize=13, leading=16, textColor=navy, spaceAfter=6),
        "answerSmall": ParagraphStyle("answerSmall", fontName=font, fontSize=7.6, leading=9.5, textColor=navy),
        "answerHeader": ParagraphStyle("answerHeader", fontName=font_bold, fontSize=7.8, leading=9.5, textColor=colors.white),
        "footer": ParagraphStyle("footer", fontName=font, fontSize=7.5, leading=9, textColor=slate, alignment=TA_LEFT),
    }

    def footer(canvas, doc):
        canvas.saveState()
        canvas.setStrokeColor(colors.HexColor("#d9e2ec"))
        canvas.setLineWidth(0.5)
        canvas.line(18 * mm, 14 * mm, A4[0] - 18 * mm, 14 * mm)
        canvas.setFont(font, 7.5)
        canvas.setFillColor(slate)
        canvas.drawString(18 * mm, 9 * mm, "EMC5103 · Probability and Statistics · source-linked practice")
        canvas.drawRightString(A4[0] - 18 * mm, 9 * mm, f"Page {doc.page}")
        canvas.restoreState()

    story = [
        Paragraph(clean(title), styles["title"]),
        Paragraph(clean(subtitle), styles["subtitle"]),
        Paragraph(clean(level_note), styles["note"]),
        Paragraph(clean("Instructions: choose one option for each item. True/False items use A = True and B = False. Each question names its supplied source and theory section."), styles["subtitle"]),
    ]

    for section_number, group in groupby(questions, key=lambda q: q["section"]):
        sec = THEORY_SECTIONS[section_number - 1]
        story.append(Paragraph(clean(f"Section {section_number} · {sec['title']}"), styles["section"]))
        for q in group:
            block = [Paragraph(clean(f"Q{q['id']}. {q['prompt']}"), styles["question"])]
            for idx, option in enumerate(q["options"]):
                block.append(Paragraph(clean(f"{chr(65 + idx)}. {option}"), styles["option"]))
            block.append(Paragraph(clean(f"Source: {q['source']} · Theory §{q['section']}"), styles["source"]))
            story.append(KeepTogether(block))

    story.append(PageBreak())
    story.append(Paragraph(clean("Answer key and reinforcement"), styles["answerTitle"]))
    story.append(Paragraph(clean("Use this key after attempting the full paper. The short cue points back to the relevant theory section."), styles["subtitle"]))

    table_data = [[
        Paragraph(clean("Q"), styles["answerHeader"]),
        Paragraph(clean("Key"), styles["answerHeader"]),
        Paragraph(clean("Reinforcement cue"), styles["answerHeader"]),
    ]]
    for q in questions:
        table_data.append([
            Paragraph(clean(str(q["id"])), styles["answerSmall"]),
            Paragraph(clean(answer_label(q)), styles["answerSmall"]),
            Paragraph(clean(f"§{q['section']} · {q['rationale']}"), styles["answerSmall"]),
        ])
    table = Table(table_data, colWidths=[26, 64, 420], repeatRows=1)
    table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), navy),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("GRID", (0, 0), (-1, -1), 0.25, colors.HexColor("#bcccdc")),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#f5f9fb")]),
        ("LEFTPADDING", (0, 0), (-1, -1), 5),
        ("RIGHTPADDING", (0, 0), (-1, -1), 5),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
    ]))
    story.append(table)

    PDF_DIR.mkdir(parents=True, exist_ok=True)
    doc = SimpleDocTemplate(
        str(path), pagesize=A4,
        leftMargin=18 * mm, rightMargin=18 * mm,
        topMargin=16 * mm, bottomMargin=20 * mm,
        title=title, author="EMC5103 Learning Hub",
        subject="Probability and Statistics practice from supplied course materials",
    )
    doc.build(story, onFirstPage=footer, onLaterPages=footer)
    print(f"Wrote {path.relative_to(ROOT)} ({path.stat().st_size:,} bytes)")


def main():
    write_questions_js()
    data = load_questions_js()
    make_pdf(
        PDF_DIR / "assignment.pdf",
        "Assignment practice · Probability and Statistics",
        "30 exam-level MCQ / True-False questions · 3 per theory section · self-check answer key included",
        data["assignment"],
        "Level: one step above the supplied lab and assignment questions. Items combine definitions, short computations, and interpretation of the exact lab/notebook scenarios. All content is drawn only from F-1–F-5, the topic handouts, Lab 1–12, the 80-question revision pack and Book-1.",
    )
    make_pdf(
        PDF_DIR / "quiz.pdf",
        "Quick-check quiz · Probability and Statistics",
        "20 quick-check MCQ / True-False questions · 2 per theory section · answer key included",
        data["quizPdf"],
        "Level: one step above the supplied materials, but kept short for rapid revision. Each item requires a concept check rather than recall alone. All content is drawn only from F-1–F-5, the topic handouts, Lab 1–12, the 80-question revision pack and Book-1.",
    )
    make_pdf(
        PDF_DIR / "topic-bank.pdf",
        "Topic-wise question bank · Probability and Statistics",
        "500 website questions · 50 per theory section · full answer key and reinforcement cues included",
        data["site"],
        "Offline copy of the complete interactive quiz. Every topic contains exactly 50 exam-level MCQ / True-False questions. Each item names its supplied source and theory section; the answer key gives a short reinforcement cue. All content is drawn only from F-1–F-5, the topic handouts, Lab 1–12, the 80-question revision pack and Book-1.",
    )


if __name__ == "__main__":
    main()
