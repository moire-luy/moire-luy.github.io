const get = (id) => document.getElementById(id);
let current = 0,
  url,
  en = new URLSearchParams(location.search).get('lang') === 'en';
const names = [
  ['푸른 곡선들이 교차하며 둥글게 접힌 직물', 'A twisted loop of cobalt threads'],
  ['물결처럼 위아래로 접힌 푸른 천', 'A length of blue cloth folded in waves'],
  ['비틀린 네 귀퉁이가 안쪽으로 겹치는 선 무늬', 'Four corners twist into one another'],
];
function show(n) {
  const initial = !url;
  current = (n + 3) % 3;
  const svg = foldStudy(current);
  get('plate').innerHTML = svg;
  get('plate').setAttribute('aria-label', names[current][Number(en)]);
  if (url) URL.revokeObjectURL(url);
  url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  get('save').href = url;
  get('save').download = 'fold-0' + (current + 1) + '.svg';
  get('title').textContent = 'Fold Study 0' + (current + 1);
  get('number').textContent = current + 1 + ' / 3';
  if (!initial && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    get('plate').animate(
      [
        { opacity: 0.5, transform: 'translateY(5px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 210 },
    );
  }
}
function language() {
  document.documentElement.lang = en ? 'en' : 'ko';
  document.querySelectorAll('[data-en]').forEach((el) => {
    el.dataset.ko ||= el.textContent;
    el.textContent = en ? el.dataset.en : el.dataset.ko;
  });
  document.querySelectorAll('[data-label]').forEach((el) => {
    el.dataset.ko ||= el.getAttribute('aria-label');
    el.setAttribute('aria-label', en ? el.dataset.label : el.dataset.ko);
  });
  document.querySelectorAll('.project-link').forEach((a) => {
    a.dataset.original ||= a.getAttribute('href');
    a.href = a.dataset.original + (en ? '?lang=en' : '');
  });
  get('lang').textContent = en ? '한국어' : 'English';
  get('lang').lang = en ? 'ko' : 'en';
  get('plate').setAttribute('aria-label', names[current][Number(en)]);
}
get('prev').onclick = () => show(current - 1);
get('next').onclick = () => show(current + 1);
get('lang').onclick = () => {
  en = !en;
  language();
};

language();
show(0);
