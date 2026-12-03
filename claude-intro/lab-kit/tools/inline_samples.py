"""실습 가이드(public/content/*.md) 안의 샘플 자리표시를 lab-kit 파일 내용으로 채운다.
자리표시: <!-- sample: data/트랙A_설비점검_로그.csv --> ... <!-- /sample -->
사용법 (claude-intro 폴더에서): python3 lab-kit/tools/inline_samples.py
샘플 파일을 고쳤으면 이 스크립트를 다시 돌리면 가이드 속 내용이 바뀐다."""
import glob, os, re
from urllib.parse import quote

REPO = "bsmkorea1216sj/AIEdu"
BASE = "claude-intro/lab-kit/"

LANG = {".csv": "csv", ".txt": "text", ".md": "markdown", ".gs": "javascript", ".html": "html"}
PAT = re.compile(r"<!-- sample: (\S+) -->\n.*?<!-- /sample -->", re.S)

def block(rel):
    path = os.path.join("lab-kit", rel)
    text = open(path, encoding="utf-8-sig").read().rstrip("\n")
    name = os.path.basename(rel)
    lines = text.count("\n") + 1
    rows = f" · 데이터 {lines - 1}행" if name.endswith(".csv") else ""
    fence = "````" if "```" in text else "```"
    q = quote(BASE + rel)
    links = (f"[GitHub에서 표로 보기](https://github.com/{REPO}/blob/main/{q}) · "
             f"[원본 주소(raw)](https://raw.githubusercontent.com/{REPO}/main/{q})") if name.endswith(".csv") else \
            f"[GitHub에서 보기](https://github.com/{REPO}/blob/main/{q})"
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
