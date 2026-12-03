"""사이트 실습 가이드(public/content)를 GitHub에서 바로 읽는 가이드북(guidebook/)으로 변환한다.
사용법 (claude-intro 폴더에서): python3 lab-kit/tools/build_guidebook.py
원본은 public/content/*.md 하나만 고치고, 이 스크립트로 가이드북을 다시 만든다."""
import os, re
from urllib.parse import quote

ROOT = os.getcwd()
OUT = os.path.join(ROOT, "guidebook")
CHAPTERS = [  # (폴더, 원본, 짧은 제목)
    ("00-setup", "public/content/setup.md", "사전 준비 & 실습 키트"),
    ("01-prompt-style", "public/content/week1/1-1-prompt-style.md", "1교시 · 프롬프트 & 스타일"),
    ("02-csv-projects", "public/content/week1/1-2-csv-projects.md", "2교시 · CSV 분석 & Projects"),
    ("03-artifacts-dashboard", "public/content/week1/1-3-artifacts-dashboard.md", "3교시 · Artifacts 대시보드"),
    ("04-verify-prd", "public/content/week1/1-4-verify-prd.md", "4교시 · AI 거짓말 잡기 & PRD"),
    ("05-csv-homepage", "public/content/week2/2-1-csv-homepage.md", "5교시 · CSV로 나만의 홈페이지"),
    ("06-bi-webapp", "public/content/week2/2-2-bi-webapp.md", "6교시 · BI 웹앱 풀코스"),
    ("07-github-pages", "public/content/week2/2-3-github-pages.md", "7교시 · GitHub Pages 배포"),
    ("08-case-sharing", "public/content/week2/2-4-case-sharing.md", "8교시 · 우리 회사 적용 사례 공유"),
]
SITE = "https://bsmkorea1216sj.github.io/AIEdu"
SITE_PATH = {"00-setup": "/setup", "01-prompt-style": "/week/1/session/1", "02-csv-projects": "/week/1/session/2",
             "03-artifacts-dashboard": "/week/1/session/3", "04-verify-prd": "/week/1/session/4",
             "05-csv-homepage": "/week/2/session/1", "06-bi-webapp": "/week/2/session/2", "07-github-pages": "/week/2/session/3", "08-case-sharing": "/week/2/session/4"}

import json
_D = json.load(open(os.path.join(ROOT, "lab-kit/drive.json"), encoding="utf-8"))
_S = json.load(open(os.path.join(ROOT, "lab-kit/sheets.json"), encoding="utf-8"))
DRIVE_URL = {os.path.basename(k): f"https://drive.google.com/file/d/{v}/view" for k, v in _D.items()}
SHEET_URL = {os.path.basename(k): f"https://docs.google.com/spreadsheets/d/{v}/edit" for k, v in _S.items() if k.endswith(".csv")}

# lab-kit 안의 실습 파일 이름 → 경로 (강사용 폴더 제외)
KIT = {}
for d, _, fs in os.walk(os.path.join(ROOT, "lab-kit")):
    if "instructor" in d or "tools" in d:
        continue
    for f in fs:
        KIT[f] = os.path.relpath(os.path.join(d, f), ROOT)

def rel(path):  # 가이드북 챕터 폴더 기준 상대 링크
    return quote("../../" + path, safe="/._-~")

def front_matter(text):
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not m:
        return {}, text
    meta, key = {}, None
    for line in m.group(1).splitlines():
        if re.match(r"^\w+:", line):
            key, val = line.split(":", 1)
            val = val.strip().strip("'\"")
            meta[key] = val if val else []
        elif line.strip().startswith("- ") and key:
            meta[key].append(line.strip()[2:])
    return meta, text[m.end():]

def convert_block(lines):
    head = lines[0]
    m = re.match(r"^>\s*\[!(\w+)\]\s*(.*)$", head)
    kind, title = m.group(1), m.group(2).strip()
    body = lines[1:]
    if kind in ("NOTE", "TIP", "IMPORTANT", "WARNING", "CAUTION"):
        return [f"> [!{kind}]"] + ([f"> **{title}**"] if title else []) + body
    if kind == "CONCEPT":
        return ["> [!NOTE]", f"> **💡 {title}**"] + body
    if kind == "ARCHITECTURE":
        return ["> [!NOTE]", f"> **🏗️ {title}**"] + body
    if kind == "OUTPUT":
        return ["> [!NOTE]", "> **실행 결과 예시**"] + body
    if kind == "TROUBLESHOOTING":
        return ["> [!WARNING]", "> **문제가 생기면**"] + body
    if kind == "DOWNLOAD":
        out = ["> [!TIP]", "> **📦 실습 자료** — 파일 이름을 누르면 구글 드라이브에서 열립니다."]
        for b in body:
            zm = re.match(r"^>\s*\[([^\]]+)\]\((/files/[^)]+)\)\s*$", b)
            if zm:
                out.append(f"> - 한 번에 받기: [{zm.group(1)}]({rel('public' + zm.group(2))})")
                continue
            def link(mm):
                name = mm.group(1)
                url = DRIVE_URL.get(name) or SHEET_URL.get(name)
                return f"[`{name}`]({url})" if url else mm.group(0)
            out.append(re.sub(r"`([^`]+)`", link, b, count=1))
        return out
    return lines

def fold_long_samples(text):
    """GitHub 화면에서는 긴 샘플을 접어 두고 '펼쳐 보기'로 연다 (사이트에서는 스크롤 상자)"""
    def fold(m):
        fence, lang, body = m.group(1), m.group(2), m.group(3)
        n = body.count("\n") + 1
        if n <= 25:
            return m.group(0)
        return (f"<details><summary>📂 펼쳐 보기 ({n}줄) — 펼친 뒤 상자 오른쪽 위 복사 버튼</summary>\n\n"
                f"{fence}{lang}\n{body}\n{fence}\n\n</details>")
    return re.sub(r"^(`{3,4})(\w*)\n(.*?)\n\1$", fold, text, flags=re.S | re.M)

def convert(text):
    text = fold_long_samples(text)
    text = re.sub(r"\[\[([^\]]+)\]\]", r"**\1**", text)
    text = re.sub(r"\]\((/files/[^)]+)\)", lambda m: "](" + rel("public" + m.group(1)) + ")", text)
    lines, out, i = text.splitlines(), [], 0
    while i < len(lines):
        if re.match(r"^>\s*\[!\w+\]", lines[i]):
            j = i + 1
            while j < len(lines) and lines[j].startswith(">"):
                j += 1
            out += convert_block(lines[i:j]); i = j
        else:
            out.append(lines[i]); i += 1
    return "\n".join(out)

os.makedirs(OUT, exist_ok=True)
for n, (folder, src, short) in enumerate(CHAPTERS):
    meta, body = front_matter(open(os.path.join(ROOT, src), encoding="utf-8").read())
    body = convert(body).strip()
    title = meta.get("title") or short
    body = re.sub(r"^# .*\n", "", body, count=1).lstrip()  # 원본 H1은 아래에서 다시 씀
    parts = [f"# {title}", ""]
    parts.append(f"[← 가이드북 목차](../README.md) · [웹에서 보기]({SITE}{SITE_PATH[folder]})")
    parts.append("")
    objs = meta.get("learningObjectives") or []
    if objs:
        parts += ["## 이 교시를 마치면", ""] + [f"- {o}" for o in objs] + [""]
    tasks = re.findall(r"^## (태스크 \d+: .+)$", body, re.M)
    if tasks:
        parts += ["## 한눈에 보기", ""] + [f"{k}. {t}" for k, t in enumerate(tasks, 1)] + [""]
    parts += ["---", "", body, "", "---", ""]
    prev = CHAPTERS[n - 1] if n > 0 else None
    nxt = CHAPTERS[n + 1] if n + 1 < len(CHAPTERS) else None
    nav = []
    if prev:
        nav.append(f"[← {prev[2]}](../{prev[0]}/README.md)")
    nav.append("[목차](../README.md)")
    if nxt:
        nav.append(f"[{nxt[2]} →](../{nxt[0]}/README.md)")
    parts.append(" · ".join(nav))
    os.makedirs(os.path.join(OUT, folder), exist_ok=True)
    open(os.path.join(OUT, folder, "README.md"), "w", encoding="utf-8").write("\n".join(parts) + "\n")
    print(folder, len(tasks), "tasks")
