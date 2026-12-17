import { handleApi } from './api.js';
import { serveHtml } from './html.js';
import { serveStatic } from './static.js';
import { MANIFEST } from './manifest.js';
import { SW } from './sw-content.js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/api/')) {
      return handleApi(request, env, url);
    }

    if (url.pathname === '/manifest.webmanifest') {
      return new Response(MANIFEST, {
        headers: {
          'Content-Type': 'application/manifest+json',
          'Cache-Control': 'public, max-age=86400',
        },
      });
    }

    if (url.pathname === '/sw.js') {
      return new Response(SW, {
        headers: {
          'Content-Type': 'application/javascript',
          'Cache-Control': 'no-cache',
          'Service-Worker-Allowed': '/',
        },
      });
    }

    const staticResponse = await serveStatic(url.pathname);
    if (staticResponse) return staticResponse;

    return serveHtml();
  },
};
