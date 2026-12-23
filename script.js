// ---------- 방명록 (localStorage 저장) ----------
const KEY = 'portfolio-guestbook';
const form = document.getElementById('gbForm');
const nameEl = document.getElementById('gbName');
const msgEl = document.getElementById('gbMsg');
const listEl = document.getElementById('gbList');
const totalEl = document.getElementById('gbTotal');
const countEl = document.getElementById('gbCount');

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; }
  catch { return []; }
}
function save(entries) {
  localStorage.setItem(KEY, JSON.stringify(entries));
}
function formatDate(ts) {
  const d = new Date(ts);
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

function render() {
  const entries = load();
  totalEl.textContent = entries.length + '개';
  listEl.innerHTML = '';
  if (!entries.length) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = '아직 방명록이 없어요. 첫 번째 소감을 남겨 주세요!';
    listEl.appendChild(li);
    return;
  }
  entries.forEach(e => {
    const li = document.createElement('li');
    li.className = 'entry';

    const top = document.createElement('div');
    top.className = 'entry-top';
    const name = document.createElement('span');
    name.className = 'entry-name';
    name.textContent = e.name;
    const right = document.createElement('span');
    const date = document.createElement('span');
    date.className = 'entry-date';
    date.textContent = formatDate(e.time);
    const del = document.createElement('button');
    del.className = 'entry-del';
    del.type = 'button';
    del.textContent = '삭제';
    del.addEventListener('click', () => {
      if (!confirm('이 방명록을 삭제할까요?')) return;
      save(load().filter(x => x.id !== e.id));
      render();
    });
    right.append(date, del);
    top.append(name, right);

    const msg = document.createElement('p');
    msg.className = 'entry-msg';
    msg.textContent = e.msg;

    li.append(top, msg);
    listEl.appendChild(li);
  });
}

msgEl.addEventListener('input', () => { countEl.textContent = msgEl.value.length; });

form.addEventListener('submit', ev => {
  ev.preventDefault();
  const name = nameEl.value.trim();
  const msg = msgEl.value.trim();
  if (!name) { alert('닉네임을 입력해 주세요.'); nameEl.focus(); return; }
  if (!msg) { alert('소감을 입력해 주세요.'); msgEl.focus(); return; }

  const entries = load();
  entries.unshift({ id: Date.now() + Math.random(), name, msg, time: Date.now() });
  save(entries);
  msgEl.value = '';
  countEl.textContent = '0';
  render();
});

render();

// ---------- 메뉴: 현재 보고 있는 구역 표시 ----------
const links = document.querySelectorAll('.site-menu a');
const observer = new IntersectionObserver(items => {
  items.forEach(item => {
    if (!item.isIntersecting) return;
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + item.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section').forEach(s => observer.observe(s));
