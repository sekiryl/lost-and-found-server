export const MANIFEST = JSON.stringify({
  name: 'Lost and Found',
  short_name: 'Lost & Found',
  description: 'Report and reclaim lost items on campus.',
  start_url: '/',
  display: 'standalone',
  background_color: '#231e1c',
  theme_color: '#2a231e',
  orientation: 'portrait-primary',
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
    { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
  ],
});
