// 出演イベント（data/events.json）。カテゴリ（Real / VRC・Stream）をタブで切り替え。
window.Sections = window.Sections || {};
window.Sections.events = function (data) {
  const cats = data.categories || [];
  const events = [...(data.events || [])].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const list = h('ul', { class: 'events' });
  const tabs = h('div', { class: 'tabs', role: 'tablist' });

  const fmt = d => (d || '').replace(/-/g, '.');
  const show = key => {
    tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.key === key));
    list.replaceChildren(...events.filter(e => e.category === key).map(e =>
      h('li', { class: 'event' },
        h('time', { class: 'event__date', datetime: e.date }, fmt(e.date)),
        h('div', { class: 'event__body' },
          e.url ? h('a', { class: 'event__name', href: e.url, target: '_blank', rel: 'noopener' }, e.name)
                : h('span', { class: 'event__name' }, e.name),
          e.venue && h('span', { class: 'event__venue' }, e.venue),
          e.note && h('span', { class: 'event__note' }, e.note)))));
    if (!list.children.length) list.append(h('li', { class: 'event event--empty' }, 'まだありません'));
  };

  cats.forEach(c => {
    const count = events.filter(e => e.category === c.key).length;
    tabs.append(h('button', { type: 'button', role: 'tab', 'data-key': c.key, onclick: () => show(c.key) },
      c.label, h('span', { class: 'tabs__count' }, count)));
  });
  if (cats[0]) show(cats[0].key);
  return h('div', { class: 'card' }, tabs, list);
};
