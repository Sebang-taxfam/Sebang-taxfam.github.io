/* 계산기 공통 도우미 + 상단 계산기 탭 */
window.SB = (() => {
  const CALCS = [
    ['insurance.html', '4대보험'],
    ['income-tax.html', '종합소득세'],
    ['inheritance-tax.html', '상속세'],
    ['gift-tax.html', '증여세'],
    ['vat-type.html', '간이·일반과세 비교'],
    ['car.html', '업무용 승용차']
  ];
  const sw = document.getElementById('switch');
  if (sw) {
    const here = location.pathname.split('/').pop();
    sw.innerHTML = CALCS.map(([h, t]) => `<a href="${h}"${h === here ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  }
  const won = x => Math.round(x).toLocaleString('ko-KR');
  const parse = s => Number(String(s).replace(/[^0-9]/g, '')) || 0;
  const f10 = x => Math.floor(Math.round(x * 100) / 1000) * 10;          // 10원 미만 절사
  const man = x => {                                                       // 1억 2,345만원 형식
    x = Math.round(x);
    if (Math.abs(x) < 10000) return won(x) + '원';
    const eok = Math.floor(x / 1e8), m = Math.round((x % 1e8) / 1e4);
    return [eok ? eok + '억' : '', m ? m.toLocaleString('ko-KR') + '만' : ''].filter(Boolean).join(' ') + '원';
  };
  // 금액 입력칸: 쉼표 자동, 값 바뀌면 cb
  const money = (el, cb) => el.addEventListener('input', () => { const v = parse(el.value); el.value = v ? won(v) : ''; cb(); });
  // 세그먼트 버튼: [data-v] 버튼 묶음
  const seg = (el, cb) => {
    el.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      el.querySelectorAll('button').forEach(x => x.setAttribute('aria-selected', String(x === b)));
      cb(b.dataset.v);
    });
    return () => el.querySelector('[aria-selected="true"]').dataset.v;
  };
  // 누진세율표 계산: rows = [[구간상한, 세율, 누진공제]]
  const progressive = (base, rows) => {
    if (base <= 0) return { tax: 0, rate: rows[0][1] };
    for (const [cap, rate, ded] of rows) if (base <= cap) return { tax: base * rate - ded, rate };
  };
  return { won, parse, f10, man, money, seg, progressive };
})();
