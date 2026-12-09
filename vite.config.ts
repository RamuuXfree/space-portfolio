import { createServer, defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function preloadHeroFontPlugin(): Plugin {
  return {
    name: 'preload-hero-font',
    enforce: 'post',
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html;
      const heroFontFile = Object.keys(ctx.bundle).find(
        (name) => name.includes('space-grotesk-latin-700-normal') && name.endsWith('.woff2'),
      );
      if (!heroFontFile) return html;
      const tag = `<link rel="preload" as="font" type="font/woff2" href="/${heroFontFile}" crossorigin />`;
      return html.replace('</head>', `    ${tag}\n  </head>`);
    },
  };
}

function readingCopy(): Plugin {
  return {
    name: 'static-reading-copy',
    apply: 'build',
    enforce: 'post',
    async transformIndexHtml(html, ctx) {
      const server = await createServer({
        configFile: false,
        server: { middlewareMode: true, hmr: false },
        appType: 'custom',
        plugins: [react()],
      });
      try {
        const { default: App } = await server.ssrLoadModule('/src/App.tsx');
        const { createElement } = await import('react');
        const { renderToStaticMarkup } = await import('react-dom/server');
        let markup = renderToStaticMarkup(createElement(App, { readingOnly: true }));
        const portrait = Object.keys(ctx.bundle ?? {}).find(
          (key) => key.includes('ramoo-portrait-card') && key.endsWith('.jpg'),
        );
        if (portrait)
          markup = markup.replaceAll('/src/assets/ramoo-portrait-card.jpg', '/' + portrait);
        return html.replace(
          '<div id="root"></div>',
          '<noscript>' + markup + '</noscript><div id="root"></div>',
        );
      } finally {
        await server.close();
      }
    },
  };
}
export default defineConfig({
  plugins: [react(), preloadHeroFontPlugin(), readingCopy()],
  css: {
    postcss: './postcss.config.js',
  },
  build: {
    chunkSizeWarningLimit: 950,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (/[\\/]node_modules[\\/]three[\\/]/.test(id)) {
            return 'three-core';
          }
          if (id.includes('@react-three')) {
            return 'r3f-vendor';
          }
          if (/[\\/]node_modules[\\/]framer-motion[\\/]/.test(id)) {
            return 'motion-vendor';
          }
          if (
            /[\\/]node_modules[\\/]gsap[\\/]/.test(id) ||
            /[\\/]node_modules[\\/]lenis[\\/]/.test(id)
          ) {
            return 'scroll-vendor';
          }
          if (
            /[\\/]node_modules[\\/]react[\\/]/.test(id) ||
            /[\\/]node_modules[\\/]react-dom[\\/]/.test(id)
          ) {
            return 'react-vendor';
          }
          return undefined;
        },
      },
    },
  },
  server: {
    port: 5173,
    open: false,
  },
});
