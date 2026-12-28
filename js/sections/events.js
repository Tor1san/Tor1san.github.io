// 出演イベント（data/events.json ← 出演イベント.xlsx から自動生成）
// カテゴリ（Real / VRC・Stream）ごとに上下に並べて表示。各リストは新しい順に PAGE 件まで表示し「もっと見る」で全件。
window.Sections = window.Sections || {};
window.Sections.events = function (data) {
  const PAGE = 5; // 最初に表示する件数
  const today = new Date().toLocaleDateString('sv-SE');
  const events = (data.events || []).filter(e => (e.date || '') < today); // 今日以降は「Next Gig」に表示
  events.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const fmt = d => (d || '').replace(/-/g, '/'); // 2026/01/09

  const column = cat => {
    const items = events.filter(e => e.category === cat.key);
    const list = h('ul', { class: 'events' });
    const more = h('button', { type: 'button', class: 'events__more' });
    let limit = PAGE;
    const render = () => {
      list.replaceChildren(...items.slice(0, limit).map(e =>
        h('li', { class: 'event' },
          h('time', { class: 'event__date', datetime: e.date }, fmt(e.date)),
          h('div', { class: 'event__body' },
            e.url ? h('a', { class: 'event__name', href: e.url, target: '_blank', rel: 'noopener', title: e.name }, e.name)
                  : h('span', { class: 'event__name', title: e.name }, e.name),
            e.venue && h('span', { class: 'event__venue', title: e.venue }, e.venue),
            e.note && h('span', { class: 'event__note' }, e.note)))));
      if (!items.length) list.append(h('li', { class: 'event event--empty' }, 'まだありません'));
      more.hidden = items.length <= PAGE;
      more.textContent = limit < items.length ? `もっと見る（全 ${items.length} 件）` : '閉じる';
    };
    more.addEventListener('click', () => { limit = limit < items.length ? items.length : PAGE; render(); });
    render();
    return h('div', { class: `card events__col events__col--${cat.key}` },
      h('h3', { class: 'events__heading' }, cat.label, h('span', { class: 'events__count' }, items.length)),
      list, more);
  };

  return h('div', { class: 'events__grid' }, (data.categories || []).map(column));
};
