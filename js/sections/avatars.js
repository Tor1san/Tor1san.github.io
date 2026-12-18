// アバター紹介（data/avatars.json）。写真のみのギャラリー。クリックで拡大表示。
// "name" は画像の代替テキスト（読み上げ・画像が出ないとき用）として使います。
window.Sections = window.Sections || {};
window.Sections.avatars = function (avatars) {
  const open = (src, alt) => {
    const box = h('div', { class: 'lightbox', onclick: () => box.remove() },
      h('img', { src, alt }));
    document.body.append(box);
  };
  return h('div', { class: 'avatars' },
    avatars.map(a => h('button', { class: 'card avatar avatar__img', type: 'button', 'aria-label': a.name, onclick: () => open(a.image, a.name) },
      h('img', { src: a.image, alt: a.name || '', loading: 'lazy' }))));
};
