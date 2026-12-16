const languages = ['zh-Hans', 'zh-Hant', 'en'];
const labels = {
  home: ['游戏介绍', '遊戲介紹', 'Game'],
  support: ['技术支持', '技術支援', 'Support'],
  privacy: ['隐私政策', '隱私權政策', 'Privacy Policy'],
  title: ['仓鼠搬砖', '倉鼠搬磚', 'Hamster Brick Crew'],
  genre: ['iPhone 休闲益智游戏', 'iPhone 休閒益智遊戲', 'Puzzle game for iPhone'],
  intro: [
    '派出蹬蹬的仓鼠小队，搬走同色砖块。集齐九块拼图，看看藏在方砖里的画！',
    '派出蹬蹬的倉鼠小隊，搬走同色磚塊。集齊九塊拼圖，看看藏在方磚裡的畫！',
    'Send DengDeng’s hamsters to carry away matching bricks. Collect all nine pieces to reveal the hidden picture!'
  ],
  preview: ['游戏预览', '遊戲預覽', 'Preview game'],
  contact: ['联系开发者', '聯絡開發者', 'Contact us'],
  themes: ['四大主题，400 关', '四大主題，400 關', '4 themes, 400 levels'],
  bird: ['基础关卡', '基礎關卡', 'Basic Levels'],
  tour: ['环游世界', '環遊世界', 'World Tour'],
  sports: ['体育竞技', '體育競技', 'Sports Arena'],
  wave: ['世界名画', '世界名畫', 'World Masterpieces'],
  hint: ['点开主题，对照看看开局的方砖和通关后的原画。', '點選主題，比較開局的方磚與過關後的原畫。', 'Choose a theme to compare a puzzle with the artwork it reveals.'],
  creative: ['把喜欢的照片也变成关卡', '把喜歡的照片也變成關卡', 'Turn a favorite photo into a puzzle'],
  details: [
    '在自由创作里选一张照片，蹬蹬就能搬出你的作品。照片在 iPhone 上处理。全部内置关卡都能离线玩，无需登录，没有广告。',
    '在自由創作裡選一張照片，蹬蹬就能搬出你的作品。照片在 iPhone 上處理。所有內建關卡都能離線玩，無需登入，沒有廣告。',
    'Choose a photo in Creative mode to make a puzzle right on your iPhone. All 400 built-in levels work offline, with no ads or sign-in.'
  ],
  birdTitle: ['蓝尾翠鸟', '藍尾翠鳥', 'Blue-Tailed Kingfisher'],
  tourTitle: ['金秋慕田峪', '金秋慕田峪', 'Autumn at Mutianyu'],
  sportsTitle: ['擦板上篮', '擦板上籃', 'Off the Backboard'],
  waveTitle: ['神奈川冲浪里 · 葛饰北斋', '神奈川衝浪裡 · 葛飾北齋', 'The Great Wave off Kanagawa · Hokusai'],
  original: ['查看原画', '查看原畫', 'Show artwork'],
  board: ['查看棋盘', '查看棋盤', 'Show puzzle'],
  basic: ['蓝尾翠鸟', '藍尾翠鳥', 'Blue-Tailed Kingfisher'],
  'game-haul': ['小队搬砖', '小隊搬磚', 'Crews at work'],
  'theme-cards': ['选择主题', '選擇主題', 'Choose a theme'],
  start: ['游戏首页', '遊戲首頁', 'Home screen'],
  close: ['关闭', '關閉', 'Close'],
  previous: ['上一张', '上一張', 'Previous screenshot'],
  next: ['下一张', '下一張', 'Next screenshot']
};

const select = document.querySelector('.language select');
const viewer = document.querySelector('#viewer');
let language;
const t = key => labels[key][languages.indexOf(language)];

function localize() {
  const requested = location.hash.slice(1);
  const preferred = navigator.language;
  const automatic = /^zh-(Hant|TW|HK|MO)/i.test(preferred) ? 'zh-Hant'
    : /^zh/i.test(preferred) ? 'zh-Hans' : 'en';
  language = languages.includes(requested) ? requested : automatic;
  document.documentElement.lang = select.value = language;
  const page = document.body.dataset.page;
  document.title = [page !== 'index' && t(page), t('title'), 'DengDeng'].filter(Boolean).join(' · ');
  for (const el of document.querySelectorAll('[data-t]')) el.textContent = t(el.dataset.t);
  for (const el of document.querySelectorAll('article')) el.hidden = el.lang !== language;
  for (const link of document.querySelectorAll('a[href*=".html"]')) link.hash = language;
  viewer?.close();
  for (const el of document.querySelectorAll('[data-label]')) el.setAttribute('aria-label', t(el.dataset.label));
}

select.addEventListener('change', () => {
  history.replaceState(null, '', '#' + select.value);
  localize();
});
window.addEventListener('hashchange', localize);
localize();

if (viewer) {
  const frame = viewer.querySelector('#frame');
  const caption = viewer.querySelector('#caption');
  const reveal = viewer.querySelector('#reveal');
  const shots = ['game-haul', 'basic', 'theme-cards', 'home'];
  let current = 0;
  let art;
  let original;

  function showShot(offset) {
    current = (current + offset + shots.length) % shots.length;
    const shot = shots[current];
    frame.src = language + '-' + shot + '.jpg';
    frame.alt = t(shot === 'home' ? 'start' : shot);
    viewer.querySelector('.controls span').textContent = frame.alt + '  ·  ' + (current + 1) + ' / ' + shots.length;
  }

  function showArt() {
    frame.src = art + (original ? '.jpg' : '-board.png');
    frame.alt = t(art + 'Title') + (original ? '' : ' · 42 × 42');
    reveal.textContent = t(original ? 'board' : 'original');
  }

  document.querySelector('#preview').onclick = () => {
    viewer.className = 'preview';
    caption.textContent = t('preview');
    current = 0;
    showShot(0);
    viewer.showModal();
  };
  for (const button of document.querySelectorAll('[data-art]')) {
    button.onclick = () => {
      art = button.dataset.art;
      viewer.className = 'art';
      caption.textContent = t(art + 'Title');
      original = false;
      showArt();
      viewer.showModal();
    };
  }
  reveal.onclick = () => { original = !original; showArt(); };
  viewer.querySelector('#previous').onclick = () => showShot(-1);
  viewer.querySelector('#next').onclick = () => showShot(1);
  viewer.onkeydown = e => {
    if (viewer.className !== 'preview') return;
    if (e.key === 'ArrowRight') showShot(1);
    if (e.key === 'ArrowLeft') showShot(-1);
  };
  viewer.onclick = e => { if (e.target === viewer) viewer.close(); };
}
