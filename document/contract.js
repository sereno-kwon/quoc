/* 2027 QUOC 스폰서십 계약: 라이더 화면(/document/)과 루비 내부 화면(/document/manage/)이 함께 쓰는 문구 틀.
   두 화면이 같은 함수로 문구를 만들어야 최종 조건 대조가 맞습니다. 저장이나 전송은 하지 않습니다.
   계약서를 고치면 EDITION과 EDITION_KO를 함께 바꿉니다. */
(function (root) {
  'use strict';
  const EDITION = '2026-12-22';
  const EDITION_KO = '2026년 12월 22일 온라인 판';
  const PAGE = 'https://quoc.rubiworkshop.com/document/';
  const DOW = ['일', '월', '화', '수', '목', '금', '토'];
  const pad = n => String(n).padStart(2, '0');
  const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const dated = d => `${ymd(d)}(${DOW[d.getDay()]})`;
  const one = t => String(t == null ? '' : t).replace(/\s+/g, ' ').trim();
  const termList = t => String(t || '').split(/\r?\n/).map(x => one(x).replace(/^[-·•]\s*/, '')).filter(x => x && x !== '없음');

  const RIDER = [
    ['name', '성명'], ['birth', '생년월일'], ['tel', '연락처'], ['mail', '이메일'],
    ['addr', '제품 수령 주소'], ['ig', '프로필 표시 계정'], ['team', '기존 후원·팀 소속'], ['memo', '전달 사항']
  ];
  const INFO_HEAD = '[2027 QUOC Rider 정보 제출]';
  const FINAL_HEAD = '[2027 QUOC 스폰서십 계약 최종 동의]';

  const birthDate = v => {
    const d = String(v || '').replace(/[^0-9]/g, '');
    if (d.length !== 8) return null;
    const y = +d.slice(0, 4), m = +d.slice(4, 6), day = +d.slice(6, 8), b = new Date(y, m - 1, day);
    return (b.getFullYear() !== y || b.getMonth() !== m - 1 || b.getDate() !== day || y < 1920) ? null : b;
  };
  const age = (b, now) => { let a = now.getFullYear() - b.getFullYear(); if (now.getMonth() < b.getMonth() || (now.getMonth() === b.getMonth() && now.getDate() < b.getDate())) a--; return a; };

  /* 1단계: 라이더 정보 제출 문구 (청약 아님) */
  const infoText = (r, checks, now) => [
    INFO_HEAD,
    ...RIDER.filter(([k]) => k !== 'memo' || one(r.memo)).map(([k, l]) => `${l}: ${one(r[k])}`),
    '',
    ...checks,
    '',
    '이 문구는 개별 조건을 정하기 위한 정보 제출이며, 계약의 청약이 아닙니다.',
    '제출일: ' + dated(now)
  ].join('\n');

  const parseInfo = text => {
    const at = String(text).lastIndexOf(INFO_HEAD);
    if (at < 0) return null;
    const lines = String(text).slice(at).split(/\r?\n/), r = {};
    RIDER.forEach(([k, l]) => { const x = lines.find(s => s.trim().startsWith(l + ':')); r[k] = x ? one(x.trim().slice(l.length + 1)) : ''; });
    const d = lines.find(s => s.trim().startsWith('제출일:'));
    r.date = d ? (d.match(/\d{4}-\d{2}-\d{2}/) || [''])[0] : '';
    return r;
  };

  /* 최종 조건: { v 판, id 확인 번호, i 정보 제출일, model, color, size, qty, date, terms[] } 개인정보는 넣지 않습니다 */
  const condRows = c => [
    ['모델', one(c.model)], ['컬러', one(c.color)], ['사이즈', 'EU ' + one(c.size)], ['수량', one(c.qty) + '족'], ['지급일', one(c.date)]
  ];
  const condText = c => [
    '제14조 최종 조건',
    ...condRows(c).map(([l, v]) => `${l}: ${v}`),
    ...(c.terms.length ? ['개별 합의 조건:', ...c.terms.map(t => '- ' + t)] : ['개별 합의 조건: 없음'])
  ].join('\n');

  /* 조건은 주소의 # 뒤에 담습니다. # 뒤의 값은 서버로 전송되지 않습니다 */
  const encode = c => {
    const b = new TextEncoder().encode(JSON.stringify([c.v, c.id, c.i, c.model, c.color, c.size, c.qty, c.date, c.terms]));
    let s = ''; b.forEach(x => { s += String.fromCharCode(x); });
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  };
  const decode = t => {
    try {
      const s = atob(t.replace(/-/g, '+').replace(/_/g, '/'));
      const a = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(s, x => x.charCodeAt(0))));
      if (!Array.isArray(a) || a.length !== 9 || !Array.isArray(a[8])) return null;
      const [v, id, i, model, color, size, qty, date] = a.slice(0, 8).map(one);
      const c = { v, id, i, model, color, size, qty, date, terms: a[8].map(one).filter(Boolean) };
      return v && id && model && color && size && qty && date ? c : null;
    } catch (e) { return null; }
  };
  const fromLink = t => { const m = String(t).match(/#c=([A-Za-z0-9_-]+)/); return m ? decode(m[1]) : null; };
  const link = c => PAGE + '#c=' + encode(c);

  /* 3단계: 최종 조건 동의 문구 (청약) */
  const AGREE = [
    '계약서 전문(제1조~제15조, 별지 1과 별지 3)과 제14조 최종 조건',
    "제3조 제2항 체결일로부터 7일 이내 프로필에 'QUOC Rider'와 @quoc_korea 표시, 계약 기간 유지",
    '제3조 제6항 라이드 행사 연간 2회 이상 참여, 행사와 일정은 사전 협의',
    '제4조 제3항 제품 추천, 사용 후기 등 표시가 필요한 콘텐츠에 후원 관계 표시',
    '제6조 계약 기간 중 다른 사이클링 슈즈 브랜드 후원 제한',
    '제11조 해지와 지급품 반환·차액 청구 조건',
    '제15조 이 메시지를 청약으로, 후원사 승낙 메일 발송 시 계약 성립'
  ];
  const finalText = (c, name, checked, now) => [
    FINAL_HEAD,
    `계약서: 2027 QUOC 스폰서십 계약서 (${EDITION_KO})`,
    PAGE,
    '확인 번호: ' + c.id,
    '라이더 정보: ' + c.i + ' 제출한 내용',
    '',
    condText(c),
    '',
    '동의',
    ...AGREE.map((a, n) => (checked[n] ? '[동의] ' : '[ ] ') + a),
    '',
    '저는 위 계약서 전문과 제14조 최종 조건을 확인하고 동의하며, 이 메시지로 루비컴퍼니에 2027 QUOC 스폰서십 계약을 청약합니다. 루비컴퍼니가 제가 제출한 이메일로 같은 내용의 승낙 메일과 계약서 PDF를 보낸 때에 계약이 성립하는 데 동의합니다.',
    '동의일: ' + dated(now),
    '라이더 성명(서명): ' + one(name)
  ].join('\n');

  /* 받은 동의 문구를 보낸 최종 조건과 대조. 문제 목록과 성명, 동의일을 돌려줍니다 */
  const checkFinal = (text, c, riderName) => {
    const bad = [], at = String(text).lastIndexOf(FINAL_HEAD);
    if (at < 0) return { bad: ['최종 동의 문구가 아닙니다. 첫 줄부터 전체를 붙여 넣어 주세요.'] };
    const lines = String(text).slice(at).split(/\r?\n/).map(one).filter(Boolean);
    const get = l => { const x = lines.find(s => s.startsWith(l + ':')); return x ? one(x.slice(l.length + 1)) : ''; };
    if (!get('계약서').includes(EDITION_KO)) bad.push('계약서 판이 다릅니다.');
    if (get('확인 번호') !== c.id) bad.push(`확인 번호가 다릅니다 (받은 문구 ${get('확인 번호') || '없음'}).`);
    if (get('라이더 정보') !== c.i + ' 제출한 내용') bad.push('라이더 정보 제출일이 다릅니다.');
    const from = lines.indexOf('제14조 최종 조건'), to = lines.indexOf('동의');
    const got = from >= 0 && to > from ? lines.slice(from, to).join('\n') : '';
    if (got !== condText(c)) bad.push('지급 제품이나 개별 합의 조건이 보낸 최종 조건과 다릅니다.');
    const miss = AGREE.filter(a => !lines.includes('[동의] ' + a)).length;
    if (miss) bad.push(`동의하지 않은 항목이 ${miss}개 있습니다.`);
    if (!lines.some(l => l.includes('제14조 최종 조건을 확인하고 동의하며') && l.includes('계약을 청약합니다'))) bad.push('청약 문장이 빠져 있습니다.');
    const name = get('라이더 성명(서명)'), date = (get('동의일').match(/\d{4}-\d{2}-\d{2}/) || [''])[0];
    if (!name) bad.push('라이더 성명(서명)이 없습니다.');
    else if (name !== one(riderName)) bad.push(`성명이 제출한 라이더 정보와 다릅니다 (${name}).`);
    if (!date) bad.push('동의일이 없습니다.');
    return { bad, name, date };
  };

  const copy = async (el) => {
    try { if (navigator.clipboard && root.isSecureContext) { await navigator.clipboard.writeText(el.value); return true; } } catch (e) { /* 아래 방식으로 다시 시도 */ }
    const ro = el.readOnly; el.readOnly = false; el.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    el.readOnly = ro; return ok;
  };

  root.QRC = { EDITION, EDITION_KO, PAGE, RIDER, AGREE, one, ymd, dated, termList, birthDate, age, infoText, parseInfo, condRows, condText, encode, decode, fromLink, link, finalText, checkFinal, copy };
})(typeof window === 'undefined' ? globalThis : window);
