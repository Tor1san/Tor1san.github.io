// リンク（data/links.json）
window.Sections = window.Sections || {};
window.Sections.links = function (links) {
  return h('ul', { class: 'links' },
    links.map(l => h('li', {},
      h('a', { class: `link link--${l.service}`, href: l.url, target: '_blank', rel: 'noopener' },
        h('span', { class: 'link__icon', html: window.ICONS[l.service] || window.ICONS.link }),
        h('span', { class: 'link__text' },
          h('span', { class: 'link__label' }, l.label),
          l.handle && h('span', { class: 'link__handle' }, l.handle))
      ))));
};
