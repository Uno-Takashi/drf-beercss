// What is particular to Beer CSS: where its rules go, its stylesheet and licences.
export const NOTICES = [{ name: 'Beer CSS', dir: 'beercss', used: 'The stylesheet' }];

export const map = {
  light: ['body.light'],
  dark: ['body.dark'],
  map: {
    button: ['.btn', '.-page'],
    '.button': ['.btn', '.-page'],
    '.border': '.-button',
    '.transparent': '.-page-ghost',
    '.small': '.-page',
    '.error': '.btn-danger',
    '.error-container': '.-login-error',
    article: ['.-card', '.modal-content', '.tab-content'],
    menu: '.dropdown-menu',
    table: '.table',
    thead: '.table > thead',
    tbody: '.table > tbody',
    tr: '.table tr',
    th: '.table th',
    td: '.table td',
  },
  // Beer CSS sets plain elements for its own layout; of them only the page itself is wanted.
  skip: /^table\.|article > |progress\.max|^menu(\.|:| >)|^(?!:root|html$|body$)(?!.*(\.transparent|\.error|button|article|menu|table|thead|tbody|\btr\b|\bt[hd]\b))/,
};

const DARK = /body\.dark \{[^}]*\}/g;

export function sheets(read) {
  const { version } = JSON.parse(read('beercss/package.json'));
  const css = read('beercss/dist/cdn/beer.css');
  const source = `${css.replace(DARK, '')}\n${css.match(DARK).join('\n')}`;
  return [{ name: 'beercss', title: `Beer CSS ${version}`, source }];
}
