// ===== サイト本体 =====
// data/site.json の "sections" を上から順に読み込み、
// "type" に対応する描画関数（js/sections/*.js）でセクションを作ります。

window.Sections = window.Sections || {};

// HTMLエスケープ用の小さなヘルパー（各セクションで使えます）
window.h = function (tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v; // 信頼できる固定文字列（アイコン等）専用
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v);
  }
  for (const c of children.flat(Infinity)) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
};

async function loadJSON(path) {
  const res = await fetch(path, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`${path} を読み込めませんでした (${res.status})`);
  return res.json();
}

// ローディング画面を消す（最低 MIN_LOADING ミリ秒は表示）
const MIN_LOADING = 1200;
const loadStart = Date.now();
function hideLoader() {
  const wait = Math.max(0, MIN_LOADING - (Date.now() - loadStart));
  setTimeout(() => {
    document.getElementById('loader')?.classList.add('is-done');
    document.body.classList.remove('is-loading');
  }, wait);
}

async function init() {
  const main = document.getElementById('main');
  const nav = document.getElementById('nav');
  let site;
  try {
    site = await loadJSON('data/site.json');
  } catch (e) {
    main.append(h('p', { class: 'error' },
      'データを読み込めませんでした。ローカルで確認する場合は README の「ローカルで確認する」を参照してください。'));
    console.error(e);
    hideLoader();
    return;
  }

  if (site.title) document.title = site.title;

  // Google Analytics（data/site.json の googleAnalyticsId に G-XXXX を入れると有効）
  if (site.googleAnalyticsId) {
    const id = site.googleAnalyticsId;
    document.head.append(h('script', { async: true, src: `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}` }));
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', id);
  }
  if (site.logo) document.getElementById('logo').src = site.logo;
  document.getElementById('footer').textContent = site.footer || '';

  // トップ
  const hero = site.hero || {};
  document.getElementById('heroLabel').textContent = hero.label || '';
  document.getElementById('heroCatch').textContent = hero.catch || '';
  document.getElementById('heroSub').textContent = hero.sub || '';
  document.getElementById('heroButtons').append(...(hero.buttons || []).map(b =>
    h('a', { class: `btn${b.accent ? ' btn--accent' : ''}`, href: b.href }, b.label)));

  let no = 0;

  for (const sec of site.sections || []) {
    if (sec.hidden) continue;
    const render = window.Sections[sec.type];
    if (!render) { console.warn(`未登録のセクション type: ${sec.type}`); continue; }

    const num = String(no++).padStart(2, '0'); // 00, 01, 02 ... の番号を自動で付けます
    const section = h('section', { id: sec.id, class: `section section--${sec.type}` },
      h('div', { class: 'section__head' },
        h('span', { class: 'section__num' }, num),
        h('h2', { class: 'section__title' }, sec.title || ''),
        sec.sub && h('span', { class: 'section__sub' }, sec.sub)));
    main.append(section);
    nav.append(h('a', { href: `#${sec.id}` }, sec.title || sec.id));

    try {
      const data = sec.data ? await loadJSON(sec.data) : null;
      section.append(render(data, sec));
    } catch (e) {
      section.append(h('p', { class: 'error' }, `読み込みエラー: ${e.message}`));
      console.error(e);
    }
  }

  // 画像の読み込みも待ってからローディングを消す（最大 4 秒）
  const imgs = [...document.images].filter(i => !i.complete && i.loading !== 'lazy');
  await Promise.race([
    Promise.all(imgs.map(i => new Promise(r => { i.onload = i.onerror = r; }))),
    new Promise(r => setTimeout(r, 4000))
  ]);
  hideLoader();

  // スクロールでふわっと表示
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.section').forEach(s => io.observe(s));
}

document.addEventListener('DOMContentLoaded', init);
