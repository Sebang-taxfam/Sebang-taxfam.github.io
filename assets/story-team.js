/* 「세금 이야기」 글 하단의 세무사 소개와 문의 버튼. nav.js 가 글 화면에서만 불러옵니다.
   세무사가 바뀌면 아래 PEOPLE 만 고치면 이미 발행한 글까지 모두 바뀝니다. */
(function () {
  const PEOPLE = [
    ['lee-seulgi', '이슬기', '대표이사, 세무사', '법인·개인사업자 컨설팅'],
    ['lee-seongno', '이성노', '고문세무사', '법인세, 종합소득세, 부가가치세'],
    ['kim-giyoung', '김기영', '고문세무사', '양도세, 증여세, 상속세'],
    ['lee-junghee', '이중희', '세무사', '세무조사, 국제조세, 정책자금'],
    ['han-jiyeon', '한지연', '세무사', '기업회계, 이의신청, 경정청구'],
    ['sim-jaehoon', '심재훈', '세무사', '양도·상속·증여 컨설팅']
  ];
  /* 글 분야마다 다른 제목 */
  const TITLE = {
    '개인사업자': '내 경우는 어떨까요?',
    '법인': '우리 회사는 어떨까요?',
    '양도·상속·증여': '우리 가족은 어떨까요?',
    '세무조사': '세무서 연락을 받으셨나요?'
  };
  const by = document.querySelector('.by'), post = document.querySelector('main > article');
  if (!by || !post) return;
  const cat = (document.querySelector('.crumb')?.lastChild?.textContent || '').trim();
  const s = document.createElement('section');
  s.className = 'ask-team';
  s.innerHTML = `<div class="wrap"><div class="ask-in">
<div class="ask-head"><div><h2>${TITLE[cat] || '내 경우는 어떨까요?'}</h2><p class="lead">같은 규정도 상황에 따라 결과가 달라집니다. 상황을 짧게 남겨 주시면 세방 세무사가 확인하고 전화드립니다.</p></div>
<div class="btns"><a class="btn btn-primary" href="../index.html#inquiry">문의 바로가기</a><a class="btn btn-ghost" href="tel:032-813-6102">전화 032-813-6102</a></div></div>
<ul class="ask-people">${PEOPLE.map(([f, n, r, w]) => `<li><img src="../images/web/${f}.jpg" width="640" height="800" alt="${n} ${r}" loading="lazy"><b>${n}</b><span>${r}</span><p>${w}</p></li>`).join('')}</ul>
</div></div>`;
  post.after(s);
  by.remove();
})();
