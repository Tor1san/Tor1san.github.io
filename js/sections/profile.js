// プロフィール（data/profile.json）
window.Sections = window.Sections || {};
window.Sections.profile = function (p) {
  return h('div', { class: 'card profile' },
    p.icon && h('img', { class: 'profile__icon', src: p.icon, alt: p.name || '' }),
    h('div', { class: 'profile__body' },
      h('p', { class: 'profile__name' }, p.name || '', p.kana && h('span', { class: 'profile__kana' }, p.kana)),
      h('div', { class: 'chips' }, (p.tags || []).map(t => h('span', { class: 'chip chip--pink' }, t))),
      (p.bio || []).map(line => h('p', { class: 'profile__bio' }, line)),
      p.genres && p.genres.length && h('div', { class: 'profile__genres' },
        h('span', { class: 'label' }, 'Genre'),
        h('div', { class: 'chips' }, p.genres.map(g => h('span', { class: 'chip' }, g))))
    )
  );
};
