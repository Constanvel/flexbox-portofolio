import { readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToString, renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const server = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
  ssr: { noExternal: ['gsap'] },
});

try {
  const {
    default: App,
    meta,
    pageMetadata,
  } = await server.ssrLoadModule('/src/App.jsx');
  const template = await readFile('dist/index.html', 'utf8');
  for (const path of Object.keys(meta)) {
    const { title, description, url } = pageMetadata(path);
    const body = renderToString(createElement(App, { path }));
    const tags = [
      ['title', createElement('title', null, title)],
      [
        'link rel="canonical"',
        createElement('link', { rel: 'canonical', href: url }),
      ],
      [
        'meta name="description"',
        createElement('meta', { name: 'description', content: description }),
      ],
      [
        'meta property="og:title"',
        createElement('meta', { property: 'og:title', content: title }),
      ],
      [
        'meta property="og:description"',
        createElement('meta', {
          property: 'og:description',
          content: description,
        }),
      ],
      [
        'meta property="og:url"',
        createElement('meta', { property: 'og:url', content: url }),
      ],
    ];
    let page = template;
    for (const [tag, element] of tags) {
      const pattern = new RegExp(
        `<${tag.replace(' ', '\\s+')}[^>]*>(?:[^<]*</title>)?`,
      );
      if (!pattern.test(page)) throw new Error(`Missing HTML tag: ${tag}`);
      page = page.replace(pattern, () => renderToStaticMarkup(element));
    }
    page = page.replace(
      '<div id="root"></div>',
      () => `<div id="root" data-path="${path}">${body}</div>`,
    );
    await writeFile(
      path === '/' ? 'dist/index.html' : `dist${path}.html`,
      page,
    );
  }
} finally {
  await server.close();
}
