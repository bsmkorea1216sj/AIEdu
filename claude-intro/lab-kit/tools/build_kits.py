"""lab-kit 자료를 교시별 실습 키트 zip으로 묶어 public/files 에 넣는다.
사용법 (claude-intro 폴더에서): python3 lab-kit/tools/build_kits.py"""
import os, zipfile, json, shutil

KIT = "lab-kit"
OUT = "public/files"
D, M, P = f"{KIT}/data", f"{KIT}/materials", f"{KIT}/project-knowledge"
TRACKS = [f"{D}/트랙A_설비점검_로그.csv", f"{D}/트랙B_월간_매출_및_고객VOC.csv", f"{D}/트랙C_부서별_경비_및_근태.csv"]
TRAPS = [f"{D}/함정_트랙A_설비점검_로그.csv", f"{D}/함정_트랙B_월간_매출_및_고객VOC.csv", f"{D}/함정_트랙C_부서별_경비_및_근태.csv"]
KITS = {
    "week1/week1-1-prompt-style-kit.zip": [f"{M}/1교시_회의메모.txt", f"{M}/1교시_샘플_보고서_이메일.md"],
    "week1/week1-2-csv-projects-kit.zip": [f"{D}/스톱워치_대결_설비점검.csv", *TRACKS,
                                           f"{P}/주간_요약_리포트_양식.md", f"{P}/임계치_판단기준표.md"],
    "week1/week1-4-verify-prd-kit.zip": [*TRAPS, f"{M}/PRD_템플릿.md"],
    "week2/week2-1-csv-homepage-kit.zip": [f"{KIT}/homepage/홈페이지_콘텐츠.csv", f"{KIT}/homepage/UI_설계서_예시.md",
                                          f"{KIT}/homepage/Code.gs", f"{KIT}/homepage/Index.html", *TRACKS],
    "week2/week2-2-bi-webapp-kit.zip": [f"{M}/PRD_예시_트랙A.md", *TRACKS, *TRAPS],
}
# 아티팩트(zip을 올릴 수 없는 곳)용: 키트 파일 원본 + 목록(kits.json). 페이지가 브라우저에서 zip으로 묶는다
RAW = os.path.join(OUT, "kit")
shutil.rmtree(RAW, ignore_errors=True); os.makedirs(RAW)
manifest = {}
for name, files in KITS.items():
    entries = []
    for f in files:
        base = os.path.basename(f)
        served = base + ".txt" if base.endswith(".gs") else base  # .gs는 웹에서 내려주지 않아 .txt로 둔다
        shutil.copyfile(f, os.path.join(RAW, served))
        entries.append({"src": "files/kit/" + served, "name": base})
    manifest[os.path.basename(name)] = entries
json.dump(manifest, open(os.path.join(OUT, "kits.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

for name, files in KITS.items():
    path = os.path.join(OUT, name)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        for f in files:
            z.write(f, os.path.basename(f))
    print(path, len(files))
