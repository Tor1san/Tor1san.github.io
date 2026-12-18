// 出演イベント（data/events.json ← 出演イベント.xlsx から自動生成）
// カテゴリ（Real / VRC・Stream）をタブで切り替え。最初は新しい順に PAGE 件だけ表示。
window.Sections = window.Sections || {};
window.Sections.events = function (data) {
  const PAGE = 10;
  const cats = data.categories || [];
  const events = [...(data.events || [])].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const list = h('ul', { class: 'events' });
  const tabs = h('div', { class: 'tabs', role: 'tablist' });
  const more = h('button', { type: 'button', class: 'events__more' });
  let current = null, limit = PAGE;

  const fmt = d => (d || '').replace(/-/g, '.');
  const render = () => {
    const items = events.filter(e => e.category === current);
    tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.key === current));
    list.replaceChildren(...items.slice(0, limit).map(e =>
      h('li', { class: 'event' },
        h('time', { class: 'event__date', datetime: e.date }, fmt(e.date)),
        h('div', { class: 'event__body' },
          e.url ? h('a', { class: 'event__name', href: e.url, target: '_blank', rel: 'noopener' }, e.name)
                : h('span', { class: 'event__name' }, e.name),
          e.venue && h('span', { class: 'event__venue' }, e.venue),
          e.note && h('span', { class: 'event__note' }, e.note)))));
    if (!items.length) list.append(h('li', { class: 'event event--empty' }, 'まだありません'));
    more.hidden = items.length <= PAGE;
    more.textContent = limit < items.length ? `もっと見る（全 ${items.length} 件）` : '閉じる';
  };
  more.addEventListener('click', () => {
    const total = events.filter(e => e.category === current).length;
    limit = limit < total ? total : PAGE;
    render();
  });

  cats.forEach(c => {
    const count = events.filter(e => e.category === c.key).length;
    tabs.append(h('button', { type: 'button', role: 'tab', 'data-key': c.key,
      onclick: () => { current = c.key; limit = PAGE; render(); } },
      c.label, h('span', { class: 'tabs__count' }, count)));
  });
  if (cats[0]) { current = cats[0].key; render(); }
  return h('div', { class: 'card' }, tabs, list, more);
};
