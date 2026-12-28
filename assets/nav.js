/* 공통 헤더 · 드롭다운 메뉴
   사용법: <div id="site-header" data-base="./"></div>  (하위 폴더 페이지는 data-base="../")
   메뉴를 바꾸려면 아래 MENU만 고치면 모든 페이지에 반영됩니다. */
(function () {
  const MENU = [
    { title: '회사소개', href: 'index.html#team', items: [
      { t: '세무사 소개', h: 'index.html#team' },
      { t: '고객 후기', h: 'index.html#reviews' },
      { t: '사무실 둘러보기', h: 'index.html#office' },
      { t: '오시는 길', h: 'index.html#location' }
    ]},

    { title: '세무 서비스', href: 'index.html#service', items: [
      { t: '개인사업자 기장', h: 'services/bookkeeping.html' },
      { t: '법인 기장·법인세', h: 'services/corporate.html' },
      { t: '양도·상속·증여', h: 'services/property.html' },
      { t: '세무조사·사후검증', h: 'services/tax-audit.html' },
      { t: '진행 절차', h: 'index.html#process' }
    ]},

    { title: '사업용 계산기', href: 'index.html#calc', items: [
      { t: '4대보험 계산기', h: 'calc/insurance.html' },
      { t: '종합소득세 계산기', h: 'calc/income-tax.html', n: 1 },
      { t: '상속세 계산기', h: 'calc/inheritance-tax.html', n: 1 },
      { t: '증여세 계산기', h: 'calc/gift-tax.html', n: 1 },
      { t: '간이·일반과세 비교 계산기', h: 'calc/vat-type.html', n: 1 },
      { t: '업무용 승용차 비용처리 계산기', h: 'calc/car.html', n: 1 }
    ]},

    { title: '세금 이야기', href: 'story/', items: [
      { t: '세금 이야기 글', h: 'story/', n: 1 },
      { t: '세방 네이버 블로그', h: 'https://blog.naver.com/sebangtax1/224134919816', ext: 1 },
      { t: '궁금한 이야기', h: 'index.html#faq' }
    ]}
  ];

  const mount = document.getElementById('site-header');
  if (!mount) return;
  const base = mount.dataset.base || './';
  const url = h => /^https?:/.test(h) ? h : base + h;
  const here = location.pathname.split('/').slice(-2).join('/');
  const link = i => `<a href="${url(i.h)}"${i.ext ? ' target="_blank" rel="noopener"' : ''}${here && i.h === here ? ' aria-current="page"' : ''}>${i.t}${i.n ? ' <span class="new">N</span>' : ''}</a>`;

  mount.outerHTML = `
<header class="site-header">
  <div class="bar">
    <a class="logo" href="${url('index.html')}"><img src="${url('images/web/logo-h.png')}" width="1042" height="345" alt="SEBANG 세무법인 세방"></a>
    <ul class="gnb">
      ${MENU.map(m => `<li><a href="${url(m.href)}"${/^https?:/.test(m.href) ? ' target="_blank" rel="noopener"' : ''}>${m.title}</a><div class="sub">${m.items.map(link).join('')}</div></li>`).join('')}
    </ul>
    <div class="hd-cta">
      <a class="tel" href="tel:032-813-6102">032-813-6102</a>
      <a class="btn btn-primary" href="${url('index.html#consult')}">상담 예약</a>
      <a class="btn btn-ghost" href="${url('index.html#inquiry')}">온라인 문의</a>
      <button class="burger" type="button" aria-label="메뉴 열기"><span></span></button>
    </div>
  </div>
</header>
<div class="drawer" aria-hidden="true">
  <div class="panel">
    <button class="close" type="button" aria-label="메뉴 닫기">✕</button>
    ${MENU.map(m => `<h4>${m.title}</h4>${m.items.map(link).join('')}`).join('')}
    <div class="d-cta">
      <a class="btn btn-primary" href="${url('index.html#consult')}">상담 예약하기</a>
      <a class="btn btn-ghost" href="${url('index.html#inquiry')}">온라인 문의 남기기</a>
      <a class="btn btn-ghost" href="tel:032-813-6102">전화 032-813-6102</a>
    </div>
  </div>
</div>`;

  const drawer = document.querySelector('.drawer');
  const toggle = open => { drawer.classList.toggle('open', open); drawer.setAttribute('aria-hidden', String(!open)); document.body.style.overflow = open ? 'hidden' : ''; };
  document.querySelector('.burger').addEventListener('click', () => toggle(true));
  drawer.querySelector('.close').addEventListener('click', () => toggle(false));
  drawer.addEventListener('click', e => { if (e.target === drawer || e.target.closest('a')) toggle(false); });

  // 맨 아래 링크 줄에 「세금 이야기」 관리자 로그인 (허락한 메일만 들어갈 수 있음)
  document.addEventListener('DOMContentLoaded', () => {
    const f = document.querySelector('.sb-foot .f-links');
    if (f) f.insertAdjacentHTML('beforeend', '<a href="https://sebang-story-admin.taxfam01.workers.dev/" target="_blank" rel="noopener nofollow">관리자 로그인</a>');
  });

  // 세금 이야기 글 하단의 세무사 소개·문의
  if (/\/story\/[^/]+$/.test(location.pathname)) document.addEventListener('DOMContentLoaded', () => {
    const s = document.createElement('script'); s.src = url('assets/story-team.js?v=1'); document.body.append(s);
  });
})();
