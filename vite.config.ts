import react from '@vitejs/plugin-react';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer, defineConfig, type Plugin } from 'vite';

// Render the same components at build time. Vite then fingerprints the image
// paths in this HTML along with those imported by the client bundle.
function staticPage(): Plugin {
  return {
    name: 'portfolio-html',
    apply: 'build',
    transformIndexHtml: {
      order: 'pre',
      async handler(html) {
        const renderer = await createServer({
          configFile: false,
          appType: 'custom',
          server: { middlewareMode: true, watch: null, hmr: false },
          optimizeDeps: { noDiscovery: true },
        });
        try {
          const { default: App } = await renderer.ssrLoadModule('/src/App.tsx');
          const markup = renderToString(createElement(App));
          return html.replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`);
        } finally {
          await renderer.close();
        }
      },
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), staticPage()],
  server: { hmr: process.env.DISABLE_HMR !== 'true' },
});
