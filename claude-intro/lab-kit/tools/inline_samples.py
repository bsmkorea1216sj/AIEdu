"""실습 가이드(public/content/*.md) 안의 샘플 자리표시를 lab-kit 파일 내용으로 채운다.
자리표시: <!-- sample: data/트랙A_설비점검_로그.csv --> ... <!-- /sample -->
사용법 (claude-intro 폴더에서): python3 lab-kit/tools/inline_samples.py
샘플 파일을 고쳤으면 이 스크립트를 다시 돌리면 가이드 속 내용이 바뀐다."""
import glob, json, os, re
from urllib.parse import quote

REPO = "bsmkorea1216sj/AIEdu"
BASE = "claude-intro/lab-kit/"
# 강사 구글 드라이브에 올린 공유 시트(링크가 있는 사람 누구나 보기) — 파일 ↔ 시트 ID
SHEETS = json.load(open("lab-kit/sheets.json", encoding="utf-8"))
# 강사 구글 드라이브에 올린 실습 파일(링크가 있는 사람 누구나 보기) — 파일 ↔ 드라이브 파일 ID
DRIVE = json.load(open("lab-kit/drive.json", encoding="utf-8"))

LANG = {".csv": "csv", ".txt": "text", ".md": "markdown", ".gs": "javascript", ".html": "html"}
PAT = re.compile(r"<!-- sample: (\S+) -->\n.*?<!-- /sample -->", re.S)

def block(rel):
    path = os.path.join("lab-kit", rel)
    text = open(path, encoding="utf-8-sig").read().rstrip("\n")
    name = os.path.basename(rel)
    lines = text.count("\n") + 1
    rows = f" · 데이터 {lines - 1}행" if name.endswith(".csv") else ""
    fence = "````" if "```" in text else "```"
    sid = SHEETS.get(rel)
    if sid:
        links = (f"[구글시트로 보기](https://docs.google.com/spreadsheets/d/{sid}/edit) · "
                 f"[CSV 파일 받기](https://docs.google.com/spreadsheets/d/{sid}/export?format=csv)")
    elif rel in DRIVE:
        links = f"[파일 보기](https://drive.google.com/file/d/{DRIVE[rel]}/view)"
    else:
        raise SystemExit(f"드라이브 연결 없음: {rel} — lab-kit/drive.json에 파일 ID를 추가하세요 (GitHub 링크는 쓰지 않습니다)")
    return (f"<!-- sample: {rel} -->\n"
            f"**📄 {name}** ({lines}줄{rows}) · {links}\n\n"
            f"{fence}{LANG.get(os.path.splitext(name)[1], 'text')}\n{text}\n{fence}\n"
            f"<!-- /sample -->")

for md in glob.glob("public/content/**/*.md", recursive=True):
    s = open(md, encoding="utf-8").read()
    n = len(PAT.findall(s))
    if n:
        s = PAT.sub(lambda m: block(m.group(1)), s)
        open(md, "w", encoding="utf-8").write(s)
        print(md, n)
