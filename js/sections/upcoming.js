// これからの出演（data/events.json のうち、今日以降の日付のもの）
window.Sections = window.Sections || {};
window.Sections.upcoming = function (data) {
  const today = new Date().toLocaleDateString('sv-SE'); // YYYY-MM-DD（PCの日付）
  const labels = Object.fromEntries((data.categories || []).map(c => [c.key, c.label]));
  const items = (data.events || []).filter(e => (e.date || '') >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
  const week = ['日', '月', '火', '水', '木', '金', '土'];

  if (!items.length) return h('div', { class: 'card upcoming upcoming--empty' }, '次の出演は準備中です。お楽しみに！');
  return h('div', { class: 'upcoming' }, items.map((e, i) => {
    const d = new Date(e.date + 'T00:00:00');
    return h('article', { class: `card gig${i === 0 ? ' gig--next' : ''} gig--${e.category}` },
      h('div', { class: 'gig__date' },
        h('span', { class: 'gig__md' }, `${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}`),
        h('span', { class: 'gig__wd' }, `${d.getFullYear()} (${week[d.getDay()]})`)),
      h('div', { class: 'gig__body' },
        h('span', { class: 'gig__cat' }, e.date === today ? 'TODAY' : (labels[e.category] || '')),
        e.url ? h('a', { class: 'gig__name', href: e.url, target: '_blank', rel: 'noopener' }, e.name)
              : h('span', { class: 'gig__name' }, e.name),
        e.venue && h('span', { class: 'gig__venue' }, e.venue)));
  }));
};
