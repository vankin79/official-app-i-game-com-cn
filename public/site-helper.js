const cards = [
  {
    title: '平台简介',
    content: '这是一个专注于游戏体验的一站式服务平台，汇聚海量正版游戏资源，支持多端同步与数据互通。',
    badge: '推荐'
  },
  {
    title: '安全提醒',
    content: '请通过官方网站访问，不要相信任何非官方渠道提供的链接或安装包。',
    badge: '安全'
  },
  {
    title: '联系我们',
    content: '如果您在使用过程中遇到任何问题，可通过官网提交反馈，我们会及时处理。',
    badge: '支持'
  }
];

const keywords = [
  { label: '爱游戏', color: '#e74c3c' },
  { label: '官方正版', color: '#2ecc71' },
  { label: '安全下载', color: '#3498db' },
  { label: '游戏平台', color: '#9b59b6' }
];

function createCardElement(card) {
  const cardContainer = document.createElement('div');
  cardContainer.className = 'helper-card';

  const titleEl = document.createElement('h3');
  titleEl.textContent = card.title;

  const badgeEl = document.createElement('span');
  badgeEl.className = 'helper-badge';
  badgeEl.textContent = card.badge;

  const contentEl = document.createElement('p');
  contentEl.textContent = card.content;

  cardContainer.appendChild(titleEl);
  cardContainer.appendChild(badgeEl);
  cardContainer.appendChild(contentEl);

  return cardContainer;
}

function createKeywordElements() {
  const container = document.createElement('div');
  container.className = 'keyword-container';

  keywords.forEach(kw => {
    const span = document.createElement('span');
    span.className = 'keyword-badge';
    span.textContent = kw.label;
    span.style.backgroundColor = kw.color;
    span.style.color = '#fff';
    container.appendChild(span);
  });

  return container;
}

function createAccessNote() {
  const note = document.createElement('div');
  note.className = 'access-note';

  const link = document.createElement('a');
  link.href = 'https://official-app-i-game.com.cn';
  link.textContent = 'official-app-i-game.com.cn';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';

  const text = document.createElement('span');
  text.textContent = '官方访问地址：';

  note.appendChild(text);
  note.appendChild(link);
  return note;
}

function renderPageHelper() {
  const container = document.getElementById('page-helper');
  if (!container) return;

  const sectionTitle = document.createElement('h2');
  sectionTitle.textContent = '页面助手';
  container.appendChild(sectionTitle);

  const cardWrapper = document.createElement('div');
  cardWrapper.className = 'card-list';

  cards.forEach(card => {
    cardWrapper.appendChild(createCardElement(card));
  });

  container.appendChild(cardWrapper);

  const keywordTitle = document.createElement('h3');
  keywordTitle.textContent = '关键词标签';
  container.appendChild(keywordTitle);
  container.appendChild(createKeywordElements());

  const accessTitle = document.createElement('h3');
  accessTitle.textContent = '访问说明';
  container.appendChild(accessTitle);
  container.appendChild(createAccessNote());
}

document.addEventListener('DOMContentLoaded', renderPageHelper);