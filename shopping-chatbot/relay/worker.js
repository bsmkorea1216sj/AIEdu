/**
 * 카카오 오픈빌더 → Apps Script 중계 (Cloudflare Workers)
 *
 * 왜 필요한가: Apps Script 웹 앱(/exec)은 POST 를 받으면 302 로 다른 주소에 넘겨 답을 준다.
 * 오픈빌더는 302 를 따라가지 않는다(2026-12-12 실험: "302 FOUND" 오류).
 * 이 Worker 가 카카오 요청을 받아 /exec 로 보내고, 리다이렉트를 따라가 받은 JSON 을 그대로 돌려준다.
 *
 * 설정: Worker 의 "변수 및 비밀"에 GAS_URL = 웹 앱 /exec 주소 (저장소에는 주소를 넣지 않는다)
 *
 * 깨우기: Worker 설정 > 트리거 이벤트 > Cron 을 "5분마다"(INSTALL-KAKAO.md 4-1)로 추가하면 5분마다 scheduled() 가
 * 웹 앱을 빈 말(user.id = keep-warm)로 부른다. 웹 앱은 인사말만 돌려주고 지식 캐시를 채운다.
 * 질문로그·Gemini·메일은 건드리지 않는다. 한동안 안 쓴 뒤 첫 질문이 4.5초를 넘던 문제 대책.
 * (Apps Script 시간 트리거 대신 이쪽을 쓰는 이유: 구글 트리거 관리 권한을 따로 받지 않아도 된다.)
 */
const LIMIT_MS = 4500; // 오픈빌더 5초 제한보다 조금 짧게

function kakaoText(text) {
  return new Response(JSON.stringify({
    version: '2.0',
    template: { outputs: [{ simpleText: { text } }] }
  }), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}

export default {
  async fetch(request, env) {
    if (request.method !== 'POST') return new Response('ok');
    if (!env.GAS_URL) return kakaoText('설정 오류: GAS_URL 이 비어 있습니다.');

    const body = await request.text();
    try {
      const res = await fetch(env.GAS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        redirect: 'follow',
        signal: AbortSignal.timeout(LIMIT_MS)
      });
      const text = await res.text();
      JSON.parse(text); // JSON 이 아니면(구글 오류 화면 등) 아래 catch 로
      return new Response(text, { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
    } catch (e) {
      return kakaoText('지금 답변이 늦어지고 있습니다. 잠시 후 다시 물어봐 주세요.');
    }
  },

  async scheduled(event, env, ctx) {
    if (!env.GAS_URL) return;
    ctx.waitUntil(fetch(env.GAS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userRequest: { utterance: '', user: { id: 'keep-warm' } } }),
      redirect: 'follow'
    }).then(r => r.text()).catch(() => null));
  }
};
