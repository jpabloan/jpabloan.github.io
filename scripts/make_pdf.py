"""Generate public/pdf/*.pdf from src/data/cv.ts and src/data/cv.en.ts.

Run manually from the repo root after changing the CV content:
    python3 scripts/make_pdf.py
Needs Node >= 22 (on PATH) and the reportlab Python package (in the nix dev shell).
"""
import json, subprocess, sys
from pathlib import Path
from reportlab.lib.pagesizes import letter
from reportlab.lib.colors import HexColor
from reportlab.lib.units import mm
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph,
                                Spacer, KeepTogether, HRFlowable)
from xml.sax.saxutils import escape as e

INK, MUTED, ACCENT, RULE = (HexColor(c) for c in ('#202925', '#526159', '#355f55', '#cbd3cd'))
W, H = letter
M = 20 * mm

def S(name, **kw):
    base = dict(fontName='Helvetica', fontSize=8.6, leading=12, textColor=INK)
    base.update(kw); return ParagraphStyle(name, **base)

st = {
    'name': S('name', fontName='Helvetica-Bold', fontSize=22, leading=26),
    'role': S('role', fontName='Helvetica-Bold', fontSize=10.5, leading=14, textColor=ACCENT),
    'meta': S('meta', fontSize=7.8, leading=11, textColor=MUTED),
    'link': S('link', fontName='Helvetica-Bold', fontSize=7.8, leading=11, textColor=ACCENT),
    'h2': S('h2', fontName='Helvetica-Bold', fontSize=9.5, leading=12),
    'company': S('company', fontName='Helvetica-Bold', fontSize=12.5, leading=15),
    'jobmeta': S('jobmeta', fontSize=7.8, leading=11, textColor=ACCENT),
    'h4': S('h4', fontName='Helvetica-Bold', fontSize=8.2, leading=11),
    'body': S('body'),
    'muted': S('muted', fontSize=7.8, leading=11, textColor=MUTED),
}

def section(title):
    return [Spacer(1, 10), Paragraph(e(title), st['h2']), Spacer(1, 3),
            HRFlowable(width='100%', thickness=0.5, color=RULE, spaceAfter=8)]

def job_block(job, cv):
    out = []
    head = []
    if job.get('company'):
        head.append(Paragraph(e(job['company']), st['company']))
        bits = [job.get('role'), job.get('location')]
        if job.get('start'):
            bits.append(job['start'] + ('–' + job['end'] if job.get('end') else ''))
        head.append(Paragraph(e(' · '.join(b for b in bits if b)), st['jobmeta']))
        head.append(Spacer(1, 6))
    items = []
    for title, *rest in job.get('contributions', []):
        p = [Paragraph(e(title), st['h4'])]
        if rest and rest[0]:
            p.append(Paragraph(e(rest[0]), st['body']))
        p.append(Spacer(1, 5))
        items.append(p)
    if items:
        out.append(KeepTogether(head + items[0]))
        out += [KeepTogether(i) for i in items[1:]]
    else:
        out.append(KeepTogether(head))
    if job.get('technologies'):
        out.append(KeepTogether([Paragraph(e(f"{cv['ui']['technologies']} {job['company']}"), st['h4']),
                                 Paragraph(e(job['technologies']), st['muted'])]))
    out.append(Spacer(1, 8))
    return out

def build(cv, lang, path):
    footer = f"{cv['name']} · " + ('Currículum en español' if lang == 'es' else 'Résumé in English')
    def decorate(c, doc):
        c.saveState()
        c.setStrokeColor(ACCENT); c.setLineWidth(1.5); c.line(M, H - 14 * mm, W - M, H - 14 * mm)
        if doc.page > 1:
            c.setFont('Helvetica-Bold', 6.5); c.setFillColor(MUTED)
            c.drawString(M, H - 18 * mm, cv['name'].upper())
        c.setStrokeColor(RULE); c.setLineWidth(0.5); c.line(M, 14 * mm, W - M, 14 * mm)
        c.setFont('Helvetica', 6.5); c.setFillColor(MUTED)
        c.drawString(M, 10 * mm, footer); c.drawRightString(W - M, 10 * mm, str(doc.page))
        c.restoreState()
    doc = BaseDocTemplate(path, pagesize=letter, leftMargin=M, rightMargin=M,
                          topMargin=24 * mm, bottomMargin=20 * mm,
                          title=f"{cv['name']} — CV", author=cv['name'])
    doc.addPageTemplates([PageTemplate(frames=[Frame(M, 20 * mm, W - 2 * M, H - 44 * mm, id='f')], onPage=decorate)])
    ui = cv['ui']; f = []
    f += [Paragraph(e(cv['name'].upper()), st['name']), Paragraph(e(cv['role']), st['role']), Spacer(1, 4),
          Paragraph(e(cv['location']), st['meta']),
          Paragraph(f'<a href="{e(cv["github"])}">{e(cv["github"].replace("https://", ""))}</a>', st['link'])]
    f += section(ui['headings']['profile'])
    f += [Paragraph(e(cv['profile'][0]), st['body']), Spacer(1, 4), Paragraph(e(cv['profile'][1]), st['muted'])]
    f += section(ui['headings']['experience'])
    for job in cv['experience']: f += job_block(job, cv)
    if cv.get('otherExperience'):
        f += section(ui['headings']['otherExperience'])
        for job in cv['otherExperience']: f += job_block(job, cv)
    f += section(ui['headings']['skills'])
    for label, val in cv['skills']:
        f += [Paragraph(f'<b>{e(label)}</b> · {e(val)}', st['body']), Spacer(1, 3)]
    f += section(ui['headings']['education'])
    f += [Paragraph(e(cv['education']), st['body'])]
    f += section(ui['headings']['languages'])
    for l, lvl in cv['languages']:
        f += [Paragraph(f'<b>{e(l)}</b> · {e(lvl)}', st['body'])]
    doc.build(f)

DUMP = """
const es = await import(process.argv[1]);
const en = await import(process.argv[2]);
console.log(JSON.stringify({ es: es.cv, en: en.cv }));
"""

if __name__ == '__main__':
    root = Path(__file__).resolve().parent.parent
    data_dir = root / 'src' / 'data'
    result = subprocess.run(
        ['node', '--experimental-strip-types', '--no-warnings', '--input-type=module', '-e', DUMP,
         str(data_dir / 'cv.ts'), str(data_dir / 'cv.en.ts')],
        capture_output=True, text=True, check=True)
    data = json.loads(result.stdout)
    out = root / 'public' / 'pdf'
    for lang in ('es', 'en'):
        path = out / f'juan-pablo-arceo-noriega-cv-{lang}.pdf'
        build(data[lang], lang, str(path))
        print(f'wrote {path.relative_to(root)}')
