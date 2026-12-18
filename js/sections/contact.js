// 出演依頼（data/contact.json）
window.Sections = window.Sections || {};
window.Sections.contact = function (c) {
  return h('div', { class: 'card contact' },
    (c.text || []).map(t => h('p', {}, t)),
    c.button && h('a', { class: 'btn btn--accent contact__btn', href: c.button.url, target: '_blank', rel: 'noopener' },
      c.button.service && h('span', { class: 'btn__icon', html: window.ICONS[c.button.service] || '' }),
      c.button.label));
};
