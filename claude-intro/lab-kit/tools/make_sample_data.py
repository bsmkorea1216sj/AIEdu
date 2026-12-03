"""클로드 입문교육 실습용 샘플 CSV 생성 (사용법: python3 tools/make_sample_data.py lab-kit)
1~8교시 + 강사용 정답(이상치 목록) 계산.
모든 데이터는 가상 데이터. 결과는 UTF-8 BOM(엑셀 한글 호환)으로 저장."""
import csv, random, sys, os, json
from datetime import datetime, timedelta

random.seed(20261203)
OUT = sys.argv[1]
DATA = os.path.join(OUT, "data")
os.makedirs(DATA, exist_ok=True)
os.makedirs(os.path.join(OUT, "instructor"), exist_ok=True)

def write(name, header, rows):
    with open(os.path.join(DATA, name), "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f); w.writerow(header); w.writerows(rows)

answers = {}

# ---------------- 트랙 A: 설비점검_로그.csv ----------------
machines = {"A-프레스": (72, 4, 3.0), "B-냉각수펌프": (45, 3, 2.2),
            "C-사출기": (85, 4, 3.5), "D-컨베이어": (38, 3, 1.8)}
workers = ["박민수", "이서연", "정우진", "최하늘"]
normal_memo = ["이상 없음", "정상", "특이사항 없음", "윤활유 보충", "필터 청소 완료", ""]
start = datetime(2026, 11, 23, 8, 0)
rowsA = []
for d in range(7):
    for h in (8, 12, 16, 20):
        t = start.replace(hour=h) + timedelta(days=d)
        for m, (bt, sd, vb) in machines.items():
            temp = round(random.gauss(bt, sd), 1)
            vib = round(max(0.5, random.gauss(vb, 0.4)), 1)
            rowsA.append([t.strftime("%Y-%m-%d %H:%M"), m, temp, vib,
                          workers[(d + h) % 4], random.choice(normal_memo)])
# 이상 징후 심기 (데이터 행 번호 기준, 헤더 제외 1부터)
plantA = {
    23: ("C-사출기", 103.4, None, "히터 쪽에서 타는 냄새 남. 일단 가동 유지"),
    59: ("C-사출기", 108.9, None, "온도 경고등 점등. 팀장 보고 예정"),
    73: ("A-프레스", None, 9.6, "금형 교체 후 덜덜거림 심함"),
    94: ("B-냉각수펌프", 101.2, None, "냉각수 부족? 보충 필요해 보임"),
    108: ("D-컨베이어", None, None, "벨트에서 이상음(끼익) 간헐적 발생"),
}
for i, (m, temp, vib, memo) in plantA.items():
    r = rowsA[i - 1]
    assert r[1] == m, (i, r[1], m)
    if temp: r[2] = temp
    if vib: r[3] = vib
    r[5] = memo
write("트랙A_설비점검_로그.csv", ["점검일시", "설비명", "온도(℃)", "진동(mm/s)", "작업자", "메모"], rowsA)
answers["A"] = [(i + 1, r) for i, r in enumerate(rowsA) if r[2] >= 100 or r[3] >= 7.1 or "이상음" in r[5]]

# ---------------- 트랙 B: 월간_매출_및_고객VOC.csv ----------------
branches = ["강남점", "판교점", "부산점", "온라인몰"]
items = {"무선청소기": 320000, "공기청정기": 410000, "전기포트": 39000, "가습기": 89000}
voc_pool = ["배송 빨라서 좋아요", "", "", "설명서가 너무 어려워요", "", "포장 상태 양호",
            "AS 접수 전화 연결이 안 됩니다", "", "색상이 사진과 달라요", ""]
ret_reasons = ["단순 변심", "초기 불량", "배송 중 파손", "색상 상이"]
rowsB = []
for month in (10, 11):
    for day in range(1, 31, 3):
        dt = f"2026-{month:02d}-{day:02d}"
        for b in branches:
            for it, price in items.items():
                qty = random.randint(4, 12)
                # 11월 판교점 공기청정기 급락, 11월 온라인몰 무선청소기 급락
                if month == 11 and ((b == "판교점" and it == "공기청정기") or (b == "온라인몰" and it == "무선청소기")):
                    qty = random.randint(0, 2)
                ret = random.random() < 0.08
                reason = random.choice(ret_reasons) if ret else ""
                voc = random.choice(voc_pool)
                if month == 11 and it == "무선청소기" and random.random() < 0.5:
                    ret, reason = True, "초기 불량"
                    voc = random.choice(["배터리가 10분도 안 가요", "충전이 안 돼요. 불량 같아요",
                                         "흡입력이 갑자기 약해졌어요", "배터리 불량으로 교환 요청합니다"])
                rowsB.append([dt, b, "온라인" if b == "온라인몰" else "오프라인", it,
                              qty * price, "Y" if ret else "N", reason, voc])
write("트랙B_월간_매출_및_고객VOC.csv", ["거래일", "지점", "채널", "품목", "매출액(원)", "반품여부", "반품사유", "고객VOC"], rowsB)
agg = {}
for r in rowsB:
    k = (r[1], r[3]); m = int(r[0][5:7])
    agg.setdefault(k, {10: 0, 11: 0})[m] += r[4]
answers["B"] = sorted([(k, v[10], v[11], round((v[11] - v[10]) / v[10] * 100, 1)) for k, v in agg.items()
                       if (v[11] - v[10]) / v[10] <= -0.3], key=lambda x: x[3])
answers["B_returns"] = sum(1 for r in rowsB if r[0].startswith("2026-11") and r[3] == "무선청소기" and r[6] == "초기 불량")

# ---------------- 트랙 C: 부서별_경비_및_근태.csv ----------------
depts = {"영업팀": 3_500_000, "개발팀": 2_000_000, "인사팀": 1_200_000, "총무팀": 2_000_000}
expense = [("식대", 15000, 60000), ("교통비", 5000, 40000), ("회의비", 30000, 150000),
           ("소모품", 10000, 90000), ("접대비", 80000, 300000)]
payers = ["김도윤", "한지민", "오세훈", "윤가람", "장미래", "서준호"]
rowsC = []
for d in range(1, 31):
    dt = datetime(2026, 11, d)
    for dept in depts:
        for _ in range(random.randint(0, 2)):
            cat, lo, hi = random.choice(expense)
            amt = random.randrange(lo, hi, 1000)
            hh = random.randint(9, 19)
            rowsC.append([dt.strftime("%Y-%m-%d"), dept, cat, amt, f"{hh:02d}:{random.randint(0,59):02d}",
                          "Y" if dt.weekday() >= 5 else "N", f"{cat} 사용", random.choice(payers)])
# 위반 의심 건 심기
rowsC += [
    ["2026-11-14", "영업팀", "접대비", 680000, "23:40", "N", "거래처 2차", "김도윤"],
    ["2026-11-21", "개발팀", "식대", 48000, "01:15", "N", "야근 식대", "오세훈"],
    ["2026-11-22", "총무팀", "소모품", 210000, "14:10", "Y", "사무용품 구매", "장미래"],
    ["2026-11-18", "인사팀", "회의비", 132000, "12:30", "N", "채용 면접 다과", "윤가람"],
    ["2026-11-18", "인사팀", "회의비", 132000, "12:31", "N", "채용 면접 다과", "윤가람"],
]
rowsC += [["2026-11-27", "영업팀", "접대비", 900000, "19:30", "N", "연말 고객사 만찬", "김도윤"]]
rowsC.sort(key=lambda r: (r[0], r[4]))
write("트랙C_부서별_경비_및_근태.csv", ["사용일자", "부서", "지출항목", "금액(원)", "사용시각", "휴일여부", "적요", "결제자"], rowsC)
spend = {k: 0 for k in depts}
for r in rowsC: spend[r[1]] += r[3]
answers["C_budget"] = {k: (spend[k], depts[k], round(spend[k] / depts[k] * 100, 1)) for k in depts}
flags = []
for i, r in enumerate(rowsC, 1):
    hh = int(r[4][:2])
    if hh >= 22 or hh < 6: flags.append((i, "심야 사용", r))
    if r[5] == "Y" and r[3] >= 100000: flags.append((i, "휴일 사용", r))
for i, r in enumerate(rowsC, 1):
    for j, s in enumerate(rowsC[i:], i + 1):
        if r[0] == s[0] and r[1] == s[1] and r[3] == s[3] and r[2] == s[2]:
            flags.append((i, f"중복결제 의심({j}행과 동일)", r))
answers["C_flags"] = flags

# ---------------- 4교시 함정 CSV (트랙별, 원본을 일부러 훼손) ----------------
phones = {w: f"010-{1000+i*1111:04d}-{2000+i*1357:04d}" for i, w in enumerate(workers + payers)}
# A: 11/26~27 오후 16시 점검 기록 통째로 누락(긴급 온도 108.9℃가 들어 있던 구간) + 측정불가 + 연락처(PII)
trapA = []
for r in rowsA:
    if r[0][:10] in ("2026-11-26", "2026-11-27") and r[0][11:13] == "16":
        continue
    trapA.append(r[:5] + [phones[r[4]]] + r[5:])
trapA[10][2] = "측정불가"; trapA[31][3] = ""
write("함정_트랙A_설비점검_로그.csv", ["점검일시", "설비명", "온도(℃)", "진동(mm/s)", "작업자", "작업자연락처", "메모"], trapA)
answers["trapA"] = {"removed": "2026-11-26·27 16:00 행 전체(8행) 누락 — 원본 59행 C-사출기 108.9℃ 포함",
                    "bad_cells": [(11, "온도=측정불가"), (32, "진동=빈칸")]}
# B: 11/16~11/22 거래 누락, 일부 매출액 '미집계'
trapB = [r[:] for r in rowsB if not ("2026-11-16" <= r[0] <= "2026-11-22")]
for i in (5, 77, 160):
    trapB[i][4] = "미집계"
write("함정_트랙B_월간_매출_및_고객VOC.csv", ["거래일", "지점", "채널", "품목", "매출액(원)", "반품여부", "반품사유", "고객VOC"], trapB)
answers["trapB"] = {"removed": "2026-11-16~22 거래 누락(11/16·19·22 3일치 48행)", "bad_cells": [(i + 1, "매출액=미집계") for i in (5, 77, 160)]}
# C: 11/10~11/12 경비 누락, 금액 빈칸, 결제자 연락처(PII)
trapC = [r[:7] + [r[7], phones[r[7]]] for r in rowsC if not ("2026-11-10" <= r[0] <= "2026-11-12")]
trapC[20][3] = ""; trapC[44][4] = ""
write("함정_트랙C_부서별_경비_및_근태.csv", ["사용일자", "부서", "지출항목", "금액(원)", "사용시각", "휴일여부", "적요", "결제자", "결제자연락처"], trapC)
answers["trapC"] = {"removed": "2026-11-10~12 경비 기록 누락", "bad_cells": [(21, "금액=빈칸"), (45, "사용시각=빈칸")]}

# ---------------- 스톱워치 대결용 (30행, 이상치 3개) ----------------
rowsS = []
t0 = datetime(2026, 11, 30, 8, 0)
for i in range(30):
    m = list(machines)[i % 4]; bt, sd, vb = machines[m]
    rowsS.append([(t0 + timedelta(minutes=30 * (i // 4))).strftime("%Y-%m-%d %H:%M"), m,
                  round(random.gauss(bt, sd * 0.6), 1), round(max(0.5, random.gauss(vb, 0.3)), 1),
                  workers[i % 4], random.choice(["이상 없음", "정상", ""])])
rowsS[8][2], rowsS[8][5] = 104.7, "온도 높은데 일단 계속 돌림"     # 9행 C-사출기? (i=8 -> A-프레스)
rowsS[17][3] = 8.4                                                # 18행 진동
rowsS[26][5] = "베어링 쪽 이상음 들림"                             # 27행 메모
write("스톱워치_대결_설비점검.csv", ["점검일시", "설비명", "온도(℃)", "진동(mm/s)", "작업자", "메모"], rowsS)
answers["S"] = [(9, rowsS[8]), (18, rowsS[17]), (27, rowsS[26])]

json.dump(answers, open(os.path.join(OUT, "instructor", "answers.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1, default=str)
print(len(rowsA), len(rowsB), len(rowsC), len(rowsS))
