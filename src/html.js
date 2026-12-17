export function serveHtml() {
  return new Response(HTML, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}

const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Lost and Found</title>

<!-- PWA -->
<link rel="manifest" href="/manifest.webmanifest">
<meta name="theme-color" content="#2a231e">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Lost and Found">

<!-- Favicons -->
<link rel="icon" type="image/x-icon" href="/favicon.ico">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">

<!-- Fonts: Google Sans Flex self-hosted, Material Symbols from CDN -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block" rel="stylesheet">
<style>
@font-face {
  font-family: 'Google Sans Flex';
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
  src: url('/fonts/google-sans-flex-latin-ext.woff2') format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF,
                 U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF,
                 U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
}
@font-face {
  font-family: 'Google Sans Flex';
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
  src: url('/fonts/google-sans-flex-latin.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA,
                 U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122,
                 U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
</style>
<style>
/* ============================================================
   Color tokens from dark.txt
   ============================================================ */
:root {
  --md-sys-color-background:               #231e1c;
  --md-sys-color-on-background:            #e3d8c9;
  --md-sys-color-surface:                  #231e1c;
  --md-sys-color-surface-dim:              #1a1614;
  --md-sys-color-surface-bright:           #2a231e;
  --md-sys-color-surface-container-lowest: #0f0d0c;
  --md-sys-color-surface-container-low:    #1a1614;
  --md-sys-color-surface-container:        #2a231e;
  --md-sys-color-surface-container-high:   #1a1614;
  --md-sys-color-surface-container-highest:#352c26;
  --md-sys-color-on-surface:               #e3d8c9;
  --md-sys-color-surface-variant:          #2a231e;
  --md-sys-color-on-surface-variant:       #c5b7a3;
  --md-sys-color-inverse-surface:          #d4875d;
  --md-sys-color-inverse-on-surface:       #231e1c;
  --md-sys-color-outline:                  #7a6e64;
  --md-sys-color-outline-variant:          #3a3530;
  --md-sys-color-primary:                  #d4875d;
  --md-sys-color-on-primary:               #231e1c;
  --md-sys-color-primary-container:        #402f28;
  --md-sys-color-on-primary-container:     #e7c8a9;
  --md-sys-color-inverse-primary:          #e3d8c9;
  --md-sys-color-secondary:               #e7c8a9;
  --md-sys-color-on-secondary:            #231e1c;
  --md-sys-color-secondary-container:     #352c26;
  --md-sys-color-on-secondary-container:  #e3d8c9;
  --md-sys-color-tertiary:                #8a6a9a;
  --md-sys-color-on-tertiary:             #231e1c;
  --md-sys-color-tertiary-container:      #352c26;
  --md-sys-color-on-tertiary-container:   #e7c8a9;
  --md-sys-color-error:                   #c96d6d;
  --md-sys-color-on-error:                #231e1c;
  --md-sys-color-error-container:         #6d1e1e;
  --md-sys-color-on-error-container:      #e7c8a9;
  --md-sys-color-success:                 #5c7c46;
  --md-sys-color-on-success:              #e3d8c9;
  --md-sys-color-success-container:       #352c26;
  --md-sys-color-on-success-container:    #c5b7a3;

  --shape-xs:   4px;
  --shape-s:    8px;
  --shape-m:    12px;
  --shape-l:    16px;
  --shape-xl:   28px;
  --shape-full: 50px;
}

/* ============================================================
   Reset & base
   ============================================================ */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html, body {
  height: 100%;
  font-family: 'Google Sans Flex', sans-serif;
  background: var(--md-sys-color-background);
  color: var(--md-sys-color-on-background);
  -webkit-font-smoothing: antialiased;
}

button { font-family: inherit; cursor: pointer; border: none; background: none; }
input, textarea, select { font-family: inherit; }
a { color: var(--md-sys-color-primary); text-decoration: none; }

.material-symbols-outlined {
  font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
  font-size: 24px;
  line-height: 1;
  vertical-align: middle;
  user-select: none;
}

/* ============================================================
   App shell
   ============================================================ */
#app {
  display: flex;
  flex-direction: column;
  height: 100%;
  max-width: 900px;
  margin: 0 auto;
}

/* ============================================================
   Top app bar
   ============================================================ */
.top-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 16px;
  height: 64px;
  background: var(--md-sys-color-surface-container);
  border-bottom: 1px solid var(--md-sys-color-outline-variant);
  position: sticky;
  top: 0;
  z-index: 10;
  flex-shrink: 0;
}

.top-bar__title {
  flex: 1;
  font-size: 22px;
  font-weight: 500;
  color: var(--md-sys-color-on-surface);
}

/* ============================================================
   Navigation bar
   ============================================================ */
.nav-bar {
  display: flex;
  background: var(--md-sys-color-surface-container);
  border-top: 1px solid var(--md-sys-color-outline-variant);
  flex-shrink: 0;
  position: sticky;
  bottom: 0;
}

.nav-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 12px 0 16px;
  color: var(--md-sys-color-on-surface-variant);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.5px;
  transition: color 200ms ease;
  position: relative;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.nav-item .pill {
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  width: 64px;
  height: 32px;
  border-radius: var(--shape-full);
  background: transparent;
  transition: background 200ms ease;
  pointer-events: none;
}

.nav-item.active .pill { background: var(--md-sys-color-secondary-container); }
.nav-item.active { color: var(--md-sys-color-on-surface); }

.nav-item .material-symbols-outlined {
  font-size: 24px;
  position: relative;
  z-index: 1;
}

.nav-item.active .material-symbols-outlined {
  font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
}

/* ============================================================
   Content area
   ============================================================ */
.content {
  flex: 1;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.tab-panel {
  display: none;
  padding: 16px;
  animation: fadeIn 180ms ease;
}

.tab-panel.active { display: block; }

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(6px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ============================================================
   Search bar
   ============================================================ */
.search-row {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.search-field {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--md-sys-color-surface-container-highest);
  border-radius: var(--shape-full);
  padding: 0 16px;
  height: 48px;
  outline: 2px solid transparent;
  transition: outline 200ms ease;
}

.search-field:focus-within { outline: 2px solid var(--md-sys-color-primary); }

.search-field input {
  flex: 1;
  background: none;
  border: none;
  color: var(--md-sys-color-on-surface);
  font-size: 16px;
  line-height: 1;
}

.search-field input:focus { outline: none; }
.search-field input::placeholder { color: var(--md-sys-color-on-surface-variant); }
.search-field .material-symbols-outlined { color: var(--md-sys-color-on-surface-variant); }

/* ============================================================
   FAB
   ============================================================ */
.fab {
  position: fixed;
  bottom: calc(80px + 16px);
  right: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 20px;
  height: 56px;
  border-radius: var(--shape-full);
  background: var(--md-sys-color-primary-container);
  color: var(--md-sys-color-on-primary-container);
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.1px;
  box-shadow: 0 3px 8px rgba(0,0,0,.4);
  transition: transform 150ms ease, box-shadow 150ms ease, background 200ms ease;
  z-index: 8;
}

.fab:hover {
  background: color-mix(in srgb, var(--md-sys-color-primary-container) 90%, var(--md-sys-color-on-primary-container));
  transform: translateY(-1px);
  box-shadow: 0 6px 14px rgba(0,0,0,.45);
}

.fab:active { transform: scale(.97); }

/* ============================================================
   Item cards
   ============================================================ */
.items-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.item-card {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--md-sys-color-surface-container);
  border-radius: var(--shape-l);
  padding: 12px;
  overflow: hidden;
  animation: slideIn 220ms ease;
  transition: background 200ms ease;
}

@keyframes slideIn {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}

.item-card:hover { background: var(--md-sys-color-surface-container-highest); }

.item-thumb {
  width: 72px;
  height: 72px;
  border-radius: var(--shape-m);
  object-fit: cover;
  flex-shrink: 0;
  cursor: pointer;
  background: var(--md-sys-color-surface-container-highest);
  transition: transform 200ms ease;
}

.item-thumb:hover { transform: scale(1.04); }

.item-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  cursor: pointer;
}

.item-name {
  font-size: 15px;
  font-weight: 500;
  color: var(--md-sys-color-on-surface);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item-desc {
  font-size: 13px;
  color: var(--md-sys-color-on-surface-variant);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.item-meta {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: var(--md-sys-color-on-surface-variant);
  margin-top: 4px;
}

.item-meta .material-symbols-outlined { font-size: 14px; }

.status-chip {
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  padding: 2px 8px;
  border-radius: var(--shape-full);
  margin-top: 4px;
  display: inline-block;
}

.status-chip.unclaimed {
  background: var(--md-sys-color-secondary-container);
  color: var(--md-sys-color-on-secondary-container);
}

.status-chip.pending {
  background: color-mix(in srgb, #d4af37 20%, transparent);
  color: #d4af37;
}

.status-chip.claimed {
  background: color-mix(in srgb, var(--md-sys-color-success) 20%, transparent);
  color: var(--md-sys-color-success);
}

.item-actions {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

/* ============================================================
   Buttons
   ============================================================ */
.btn-filled {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0 24px;
  height: 40px;
  border-radius: var(--shape-full);
  background: var(--md-sys-color-primary);
  color: var(--md-sys-color-on-primary);
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.1px;
  transition: background 200ms ease, transform 150ms ease;
}

.btn-filled:hover {
  background: color-mix(in srgb, var(--md-sys-color-primary) 90%, var(--md-sys-color-on-primary));
}

.btn-filled:active { transform: scale(.97); }

.btn-tonal {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0 20px;
  height: 40px;
  border-radius: var(--shape-full);
  background: var(--md-sys-color-secondary-container);
  color: var(--md-sys-color-on-secondary-container);
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.1px;
  transition: background 200ms ease, transform 150ms ease;
}

.btn-tonal:hover {
  background: color-mix(in srgb, var(--md-sys-color-secondary-container) 88%, var(--md-sys-color-on-secondary-container));
}

.btn-tonal:active { transform: scale(.97); }

.btn-text {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 12px;
  height: 36px;
  border-radius: var(--shape-full);
  color: var(--md-sys-color-primary);
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.1px;
  transition: background 200ms ease;
}

.btn-text:hover {
  background: color-mix(in srgb, var(--md-sys-color-primary) 10%, transparent);
}

.btn-outlined {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0 20px;
  height: 40px;
  border-radius: var(--shape-full);
  border: 1px solid var(--md-sys-color-outline);
  color: var(--md-sys-color-primary);
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.1px;
  transition: background 200ms ease, transform 150ms ease;
}

.btn-outlined:hover {
  background: color-mix(in srgb, var(--md-sys-color-primary) 10%, transparent);
}

.btn-outlined:active { transform: scale(.97); }

.btn-sm { height: 32px; padding: 0 14px; font-size: 12px; }

/* ============================================================
   Modal (dialog)
   ============================================================ */
.modal-scrim {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.54);
  z-index: 100;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  opacity: 0;
  pointer-events: none;
  transition: opacity 250ms ease;
}

.modal-scrim.open {
  opacity: 1;
  pointer-events: auto;
}

@media (min-width: 480px) {
  .modal-scrim { align-items: center; }
}

.modal {
  background: var(--md-sys-color-surface-container-high);
  border-radius: var(--shape-xl) var(--shape-xl) 0 0;
  width: 100%;
  max-width: 560px;
  max-height: 90vh;
  overflow-y: auto;
  overscroll-behavior: contain;
  transform: translateY(32px);
  transition: transform 250ms cubic-bezier(.3,0,0,1);
}

.modal-scrim.open .modal { transform: translateY(0); }

@media (min-width: 480px) {
  .modal { border-radius: var(--shape-xl); transform: scale(.96); }
  .modal-scrim.open .modal { transform: scale(1); }
}

.modal-header {
  display: flex;
  align-items: center;
  padding: 20px 24px 12px;
  gap: 12px;
}

.modal-title {
  flex: 1;
  font-size: 20px;
  font-weight: 500;
  color: var(--md-sys-color-on-surface);
}

.modal-body {
  padding: 0 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 20px 24px;
}

/* ============================================================
   Item viewer modal
   ============================================================ */
.viewer-image {
  width: 100%;
  max-height: 280px;
  object-fit: cover;
  border-radius: var(--shape-l) var(--shape-l) 0 0;
  display: block;
  cursor: zoom-in;
}

.viewer-body {
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.viewer-title {
  font-size: 22px;
  font-weight: 500;
  color: var(--md-sys-color-on-surface);
}

.viewer-desc {
  font-size: 15px;
  color: var(--md-sys-color-on-surface-variant);
  line-height: 1.55;
  white-space: pre-wrap;
}

.viewer-meta-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px 0;
  border-top: 1px solid var(--md-sys-color-outline-variant);
  border-bottom: 1px solid var(--md-sys-color-outline-variant);
}

.viewer-meta-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--md-sys-color-on-surface-variant);
}

.viewer-meta-item .material-symbols-outlined { font-size: 16px; color: var(--md-sys-color-primary); }

.viewer-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  padding-bottom: 4px;
}

/* ============================================================
   Text fields
   ============================================================ */
.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field label {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.5px;
  color: var(--md-sys-color-on-surface-variant);
  text-transform: uppercase;
}

.field input,
.field textarea {
  background: var(--md-sys-color-surface-container-highest);
  border: 1px solid var(--md-sys-color-outline-variant);
  border-radius: var(--shape-m);
  padding: 12px 16px;
  font-size: 15px;
  color: var(--md-sys-color-on-surface);
  transition: border-color 200ms ease;
  outline: 2px solid transparent;
  width: 100%;
}

.field input:focus,
.field textarea:focus {
  outline: none;
  border-color: var(--md-sys-color-primary);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--md-sys-color-primary) 20%, transparent);
}

.field textarea { resize: vertical; min-height: 80px; }

.field input::placeholder,
.field textarea::placeholder { color: var(--md-sys-color-on-surface-variant); opacity: 0.6; }

/* Image upload */
.image-upload {
  border: 2px dashed var(--md-sys-color-outline);
  border-radius: var(--shape-l);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 24px;
  cursor: pointer;
  transition: border-color 200ms ease, background 200ms ease;
  color: var(--md-sys-color-on-surface-variant);
  font-size: 14px;
  text-align: center;
  position: relative;
  overflow: hidden;
  min-height: 120px;
}

.image-upload:hover {
  border-color: var(--md-sys-color-primary);
  background: color-mix(in srgb, var(--md-sys-color-primary) 6%, transparent);
}

.image-upload input[type=file] {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
  width: 100%;
  height: 100%;
}

.image-upload img {
  max-height: 160px;
  max-width: 100%;
  border-radius: var(--shape-s);
  object-fit: cover;
}

.image-upload .material-symbols-outlined {
  font-size: 36px;
  color: var(--md-sys-color-on-surface-variant);
}

/* ============================================================
   Lightbox (image zoom from viewer)
   ============================================================ */
.lightbox {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.88);
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  pointer-events: none;
  transition: opacity 200ms ease;
}

.lightbox.open { opacity: 1; pointer-events: auto; }

.lightbox img {
  max-width: 92vw;
  max-height: 88vh;
  border-radius: var(--shape-m);
  transform: scale(.9);
  transition: transform 250ms cubic-bezier(.3,0,0,1);
  object-fit: contain;
}

.lightbox.open img { transform: scale(1); }

/* ============================================================
   Empty state
   ============================================================ */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 64px 16px;
  color: var(--md-sys-color-on-surface-variant);
  text-align: center;
}

.empty-state .material-symbols-outlined { font-size: 48px; opacity: 0.5; }

.empty-state h3 {
  font-size: 18px;
  font-weight: 500;
  color: var(--md-sys-color-on-surface);
}

.empty-state p { font-size: 14px; max-width: 280px; }

/* ============================================================
   Requests tab
   ============================================================ */
.requests-list { display: flex; flex-direction: column; gap: 8px; }

.request-card {
  background: var(--md-sys-color-surface-container);
  border-radius: var(--shape-l);
  padding: 16px;
  animation: slideIn 220ms ease;
}

.request-card__item {
  font-size: 15px;
  font-weight: 500;
  color: var(--md-sys-color-on-surface);
  margin-bottom: 4px;
}

.request-card__meta {
  font-size: 13px;
  color: var(--md-sys-color-on-surface-variant);
  margin-bottom: 8px;
}

.request-card__status { display: flex; align-items: center; gap: 8px; }

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.3px;
  padding: 4px 10px;
  border-radius: var(--shape-full);
}

.status-badge.pending {
  background: color-mix(in srgb, #d4af37 18%, transparent);
  color: #d4af37;
}

.status-badge.approved {
  background: color-mix(in srgb, var(--md-sys-color-success) 18%, transparent);
  color: var(--md-sys-color-success);
}

.status-badge.rejected {
  background: color-mix(in srgb, var(--md-sys-color-error) 18%, transparent);
  color: var(--md-sys-color-error);
}

.status-badge .material-symbols-outlined { font-size: 15px; }

/* ============================================================
   Admin panel
   ============================================================ */
.admin-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  gap: 12px;
  flex-wrap: wrap;
}

.admin-request-card {
  background: var(--md-sys-color-surface-container);
  border-radius: var(--shape-l);
  padding: 16px;
  margin-bottom: 8px;
  animation: slideIn 220ms ease;
}

.admin-request-card__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.admin-request-card__title {
  font-size: 15px;
  font-weight: 500;
  color: var(--md-sys-color-on-surface);
}

.admin-request-card__details {
  font-size: 13px;
  color: var(--md-sys-color-on-surface-variant);
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 10px;
}

.admin-request-card__details span {
  display: flex;
  align-items: center;
  gap: 6px;
}

.admin-request-card__details .material-symbols-outlined { font-size: 15px; }

.admin-request-card__actions { display: flex; gap: 8px; flex-wrap: wrap; }

/* ============================================================
   Snackbar
   ============================================================ */
.snackbar {
  position: fixed;
  bottom: calc(80px + 16px);
  left: 50%;
  transform: translateX(-50%) translateY(32px);
  background: var(--md-sys-color-inverse-surface);
  color: var(--md-sys-color-inverse-on-surface);
  padding: 14px 24px;
  border-radius: var(--shape-s);
  font-size: 14px;
  font-weight: 500;
  z-index: 300;
  opacity: 0;
  transition: opacity 200ms ease, transform 200ms ease;
  white-space: nowrap;
  max-width: calc(100vw - 32px);
  pointer-events: none;
}

.snackbar.show { opacity: 1; transform: translateX(-50%) translateY(0); }

/* ============================================================
   Skeleton
   ============================================================ */
.skeleton {
  background: linear-gradient(90deg,
    var(--md-sys-color-surface-container) 0%,
    var(--md-sys-color-surface-container-highest) 50%,
    var(--md-sys-color-surface-container) 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite;
  border-radius: var(--shape-m);
}

@keyframes shimmer {
  from { background-position: 200% 0; }
  to   { background-position: -200% 0; }
}

.skeleton-card { height: 96px; border-radius: var(--shape-l); margin-bottom: 8px; }

/* ============================================================
   Phone lookup
   ============================================================ */
.phone-lookup { display: flex; gap: 8px; align-items: flex-end; margin-bottom: 20px; }
.phone-lookup .field { flex: 1; }

/* ============================================================
   Section header
   ============================================================ */
.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.section-header h2 {
  font-size: 16px;
  font-weight: 500;
  color: var(--md-sys-color-on-surface-variant);
  letter-spacing: 0.15px;
}

/* Admin item action buttons visible on cards */
.admin-item-actions {
  display: flex;
  gap: 4px;
  margin-top: 6px;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}
</style>
</head>
<body>
<div id="app">
  <header class="top-bar">
    <span class="material-symbols-outlined" style="color:var(--md-sys-color-primary)">inventory_2</span>
    <span class="top-bar__title">Lost and Found</span>
    <button class="btn-text btn-sm" onclick="App.openModal('infoModal')" style="padding:0 8px">
      <span class="material-symbols-outlined" style="font-size:20px">info</span>
    </button>
    <button class="btn-text btn-sm" id="adminBtn" onclick="App.goAdmin()" style="padding:0 8px">
      <span class="material-symbols-outlined" style="font-size:20px">admin_panel_settings</span>
    </button>
  </header>

  <main class="content" id="mainContent">

    <!-- Lost Items tab -->
    <div class="tab-panel active" id="tab-lost">
      <div class="search-row">
        <div class="search-field">
          <span class="material-symbols-outlined">search</span>
          <input type="search" id="searchInput" placeholder="Search items..." oninput="App.search(this.value)">
        </div>
      </div>
      <div class="section-header"><h2>Unclaimed Items</h2></div>
      <div id="itemsList" class="items-list"></div>
    </div>

    <!-- Claimed tab -->
    <div class="tab-panel" id="tab-found">
      <div class="section-header"><h2>Claimed Items</h2></div>
      <div id="claimedList" class="items-list"></div>
    </div>

    <!-- My Requests tab -->
    <div class="tab-panel" id="tab-requests">
      <div class="phone-lookup">
        <div class="field">
          <label>Your phone number</label>
          <input type="tel" id="myPhone" placeholder="+91 00000 00000">
        </div>
        <button class="btn-tonal" onclick="App.loadMyRequests()">
          <span class="material-symbols-outlined">refresh</span>
          Check
        </button>
      </div>
      <div id="myRequestsList" class="requests-list"></div>
    </div>

    <!-- Admin tab -->
    <div class="tab-panel" id="tab-admin">
      <div id="adminContent"></div>
    </div>

  </main>

  <nav class="nav-bar" id="navBar">
    <button class="nav-item active" data-tab="lost" onclick="App.switchTab('lost', this)">
      <div class="pill"></div>
      <span class="material-symbols-outlined">manage_search</span>
      <span>Lost Items</span>
    </button>
    <button class="nav-item" data-tab="found" onclick="App.switchTab('found', this)">
      <div class="pill"></div>
      <span class="material-symbols-outlined">inventory_2</span>
      <span>Claimed</span>
    </button>
    <button class="nav-item" data-tab="requests" onclick="App.switchTab('requests', this)">
      <div class="pill"></div>
      <span class="material-symbols-outlined">receipt_long</span>
      <span>My Requests</span>
    </button>
    <button class="nav-item" id="adminNav" data-tab="admin" style="display:none" onclick="App.switchTab('admin', this)">
      <div class="pill"></div>
      <span class="material-symbols-outlined">shield_person</span>
      <span>Admin</span>
    </button>
  </nav>
</div>

<!-- FAB -->
<button class="fab" id="fab" onclick="App.openAddModal()">
  <span class="material-symbols-outlined">add</span>
  Report Found Item
</button>

<!-- =====================================================
     Item viewer modal
     ===================================================== -->
<div class="modal-scrim" id="viewerModal">
  <div class="modal" style="max-width:600px;padding:0">
    <div style="position:relative">
      <img id="viewerImage" class="viewer-image" src="" alt="Item photo" onclick="App.openLightbox()">
      <button class="btn-text btn-sm" onclick="App.closeModal('viewerModal')"
              style="position:absolute;top:12px;right:12px;background:rgba(0,0,0,.55);color:#fff;backdrop-filter:blur(4px);border-radius:var(--shape-full)">
        <span class="material-symbols-outlined">close</span>
      </button>
    </div>
    <div class="viewer-body">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px">
        <div class="viewer-title" id="viewerTitle"></div>
        <span class="status-chip" id="viewerStatusChip"></span>
      </div>
      <div class="viewer-desc" id="viewerDesc"></div>
      <div class="viewer-meta-row">
        <div class="viewer-meta-item">
          <span class="material-symbols-outlined">location_on</span>
          <span id="viewerLocation"></span>
        </div>
        <div class="viewer-meta-item">
          <span class="material-symbols-outlined">schedule</span>
          <span id="viewerDate"></span>
        </div>
      </div>
      <div class="viewer-actions" id="viewerActions"></div>
    </div>
  </div>
</div>

<!-- =====================================================
     Info Modal
     ===================================================== -->
<div class="modal-scrim" id="infoModal">
  <div class="modal">
    <div class="modal-header">
      <span class="material-symbols-outlined" style="color:var(--md-sys-color-primary)">info</span>
      <span class="modal-title">About</span>
      <button class="btn-text btn-sm" onclick="App.closeModal('infoModal')">
        <span class="material-symbols-outlined">close</span>
      </button>
    </div>
    <div class="modal-body" style="gap:20px;padding-bottom:4px">
      <div>
        <div style="font-size:17px;font-weight:500;color:var(--md-sys-color-on-surface);margin-bottom:6px">Lost and Found Box</div>
        <div style="font-size:14px;color:var(--md-sys-color-on-surface-variant);line-height:1.6">
          An academic Innovation Lab project. A smart lost and found box with a QR code that links here,
          letting anyone report a found item or submit a reclaim request reviewed by an admin.
        </div>
      </div>
      <div style="height:1px;background:var(--md-sys-color-outline-variant)"></div>
      <div>
        <div style="font-size:12px;font-weight:500;letter-spacing:0.5px;text-transform:uppercase;color:var(--md-sys-color-on-surface-variant);margin-bottom:10px">License</div>
        <div style="font-size:14px;color:var(--md-sys-color-on-surface-variant);line-height:1.6">
          Source code is released under the
          <span style="color:var(--md-sys-color-primary);font-weight:500">MIT License</span>.
          <br>
          UI font (Google Sans Flex) and icons (Material Symbols) are by Google,
          licensed under the
          <span style="color:var(--md-sys-color-primary);font-weight:500">SIL Open Font License 1.1</span>
          and
          <span style="color:var(--md-sys-color-primary);font-weight:500">Apache License 2.0</span>
          respectively.
        </div>
      </div>
      <div style="height:1px;background:var(--md-sys-color-outline-variant)"></div>
      <div>
        <div style="font-size:12px;font-weight:500;letter-spacing:0.5px;text-transform:uppercase;color:var(--md-sys-color-on-surface-variant);margin-bottom:10px">Source</div>
        <a href="https://github.com/sekiryl/lost-and-found-server"
           target="_blank" rel="noopener noreferrer"
           style="display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:500;color:var(--md-sys-color-primary)">
          <span class="material-symbols-outlined" style="font-size:18px">open_in_new</span>
          github.com/sekiryl/lost-and-found-server
        </a>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn-text" onclick="App.closeModal('infoModal')">Close</button>
    </div>
  </div>
</div>

<!-- =====================================================
     Add Item Modal
     ===================================================== -->
<div class="modal-scrim" id="addModal">
  <div class="modal">
    <div class="modal-header">
      <span class="material-symbols-outlined" style="color:var(--md-sys-color-primary)">add_box</span>
      <span class="modal-title">Report a Found Item</span>
      <button class="btn-text btn-sm" onclick="App.closeModal('addModal')">
        <span class="material-symbols-outlined">close</span>
      </button>
    </div>
    <div class="modal-body">
      <div class="field">
        <label>Item name</label>
        <input type="text" id="addName" placeholder="e.g. Blue water bottle" maxlength="100">
      </div>
      <div class="field">
        <label>Description</label>
        <textarea id="addDesc" placeholder="Describe the item briefly" maxlength="500"></textarea>
      </div>
      <div class="field">
        <label>Photo</label>
        <div class="image-upload" id="imageUploadArea">
          <input type="file" id="addImage" accept="image/*" onchange="App.handleImagePick(this, 'add')">
          <span class="material-symbols-outlined">photo_camera</span>
          <span id="imageUploadLabel">Tap to upload a photo</span>
          <img id="imagePreview" style="display:none">
        </div>
      </div>
      <div class="field">
        <label>Location found</label>
        <input type="text" id="addLocation" placeholder="e.g. Library, 2nd floor" maxlength="200">
      </div>
      <div class="field">
        <label>Date and time found</label>
        <input type="datetime-local" id="addDateTime">
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn-text" onclick="App.closeModal('addModal')">Cancel</button>
      <button class="btn-filled" id="addSubmitBtn" onclick="App.submitItem()">
        <span class="material-symbols-outlined">send</span>
        Submit
      </button>
    </div>
  </div>
</div>

<!-- =====================================================
     Edit Item Modal (admin)
     ===================================================== -->
<div class="modal-scrim" id="editModal">
  <div class="modal">
    <div class="modal-header">
      <span class="material-symbols-outlined" style="color:var(--md-sys-color-primary)">edit</span>
      <span class="modal-title">Edit Item</span>
      <button class="btn-text btn-sm" onclick="App.closeModal('editModal')">
        <span class="material-symbols-outlined">close</span>
      </button>
    </div>
    <div class="modal-body">
      <div class="field">
        <label>Item name</label>
        <input type="text" id="editName" maxlength="100">
      </div>
      <div class="field">
        <label>Description</label>
        <textarea id="editDesc" maxlength="500"></textarea>
      </div>
      <div class="field">
        <label>Photo (leave blank to keep existing)</label>
        <div class="image-upload" id="editImageUploadArea">
          <input type="file" id="editImage" accept="image/*" onchange="App.handleImagePick(this, 'edit')">
          <span class="material-symbols-outlined">photo_camera</span>
          <span id="editImageUploadLabel">Tap to replace photo</span>
          <img id="editImagePreview" style="display:none">
        </div>
      </div>
      <div class="field">
        <label>Location found</label>
        <input type="text" id="editLocation" maxlength="200">
      </div>
      <div class="field">
        <label>Date and time found</label>
        <input type="datetime-local" id="editDateTime">
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn-text" onclick="App.closeModal('editModal')">Cancel</button>
      <button class="btn-filled" id="editSubmitBtn" onclick="App.submitEdit()">
        <span class="material-symbols-outlined">save</span>
        Save
      </button>
    </div>
  </div>
</div>

<!-- =====================================================
     Reclaim Modal
     ===================================================== -->
<div class="modal-scrim" id="reclaimModal">
  <div class="modal">
    <div class="modal-header">
      <span class="material-symbols-outlined" style="color:var(--md-sys-color-primary)">verified_user</span>
      <span class="modal-title">Claim This Item</span>
      <button class="btn-text btn-sm" onclick="App.closeModal('reclaimModal')">
        <span class="material-symbols-outlined">close</span>
      </button>
    </div>
    <div class="modal-body">
      <div id="reclaimItemName" style="font-size:14px;color:var(--md-sys-color-on-surface-variant);padding-bottom:4px;"></div>
      <div class="field">
        <label>Your name</label>
        <input type="text" id="reclaimName" placeholder="Full name" maxlength="100">
      </div>
      <div class="field">
        <label>Phone number</label>
        <input type="tel" id="reclaimPhone" placeholder="+91 00000 00000" maxlength="20">
      </div>
      <div class="field">
        <label>Ownership note</label>
        <textarea id="reclaimNote" placeholder="Describe a unique detail that proves this is yours" maxlength="500"></textarea>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn-text" onclick="App.closeModal('reclaimModal')">Cancel</button>
      <button class="btn-filled" id="reclaimSubmitBtn" onclick="App.submitReclaim()">
        <span class="material-symbols-outlined">task_alt</span>
        Submit Request
      </button>
    </div>
  </div>
</div>

<!-- =====================================================
     Admin Login Modal
     ===================================================== -->
<div class="modal-scrim" id="loginModal">
  <div class="modal">
    <div class="modal-header">
      <span class="material-symbols-outlined" style="color:var(--md-sys-color-primary)">lock</span>
      <span class="modal-title">Admin Login</span>
      <button class="btn-text btn-sm" onclick="App.closeModal('loginModal')">
        <span class="material-symbols-outlined">close</span>
      </button>
    </div>
    <div class="modal-body">
      <div class="field">
        <label>Password</label>
        <input type="password" id="adminPassword" placeholder="Enter admin password"
               onkeydown="if(event.key==='Enter')App.adminLogin()">
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn-text" onclick="App.closeModal('loginModal')">Cancel</button>
      <button class="btn-filled" onclick="App.adminLogin()">
        <span class="material-symbols-outlined">login</span>
        Login
      </button>
    </div>
  </div>
</div>

<!-- Lightbox (full-resolution zoom from viewer) -->
<div class="lightbox" id="lightbox" onclick="App.closeLightbox()">
  <img id="lightboxImg" src="" alt="Item photo">
</div>

<!-- Snackbar -->
<div class="snackbar" id="snackbar"></div>

<script>
const App = (() => {
  // ---- state ----------------------------------------------------------------
  let currentTab    = 'lost';
  let searchTimer   = null;
  let reclaimItemId = null;
  let editItemId    = null;
  let viewerItemSrc = null;   // current image src shown in viewer
  let adminToken    = sessionStorage.getItem('adminToken') || null;

  // Per-modal image state
  const img = { add: { b64: null, type: null }, edit: { b64: null, type: null } };

  // ---- init -----------------------------------------------------------------
  function init() {
    setDefaultDateTime('addDateTime');
    loadItems();
    if (adminToken) showAdminNav();
  }

  function setDefaultDateTime(fieldId) {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    const el = document.getElementById(fieldId);
    if (el) el.value = now.toISOString().slice(0, 16);
  }

  // ---- tabs -----------------------------------------------------------------
  function switchTab(tab, el) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.getElementById('tab-' + tab).classList.add('active');
    el.classList.add('active');
    currentTab = tab;

    document.getElementById('fab').style.display = (tab === 'lost') ? '' : 'none';

    if (tab === 'found')  loadClaimed();
    if (tab === 'admin')  renderAdmin();
  }

  // ---- API helpers ----------------------------------------------------------
  async function api(path, opts = {}) {
    if (adminToken) {
      opts.headers = opts.headers || {};
      opts.headers['Authorization'] = 'Bearer ' + adminToken;
    }
    const r = await fetch('/api' + path, opts);
    if (r.status === 204) return {};
    return r.json();
  }

  // ---- snackbar -------------------------------------------------------------
  function snack(msg) {
    const el = document.getElementById('snackbar');
    el.textContent = msg;
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 3000);
  }

  // ---- item lists -----------------------------------------------------------
  async function loadItems(q = '') {
    const list = document.getElementById('itemsList');
    list.innerHTML = '<div class="skeleton skeleton-card"></div>'.repeat(3);
    const params = new URLSearchParams({ status: 'unclaimed' });
    if (q) params.set('q', q);
    const data = await api('/items?' + params);
    renderItems(data, list, false);
  }

  async function loadClaimed() {
    const list = document.getElementById('claimedList');
    list.innerHTML = '<div class="skeleton skeleton-card"></div>'.repeat(3);
    const data = await api('/items?status=claimed');
    renderItems(data, list, true);
  }

  function renderItems(data, container, claimed) {
    if (!data || !data.length) {
      container.innerHTML = \`
        <div class="empty-state">
          <span class="material-symbols-outlined">inventory_2</span>
          <h3>\${claimed ? 'No items claimed yet' : 'Nothing here'}</h3>
          <p>\${claimed ? 'Claimed items will appear here.' : 'Found items will appear here. Use the button below to report one.'}</p>
        </div>\`;
      return;
    }

    container.innerHTML = data.map(item => {
      const statusChip = \`<span class="status-chip \${item.status}">\${item.status}</span>\`;

      const claimBtn = (!claimed && item.status !== 'claimed') ? \`
        <button class="btn-tonal btn-sm" onclick="event.stopPropagation();App.openReclaim(\${item.id},\${JSON.stringify(item.name).replace(/"/g,'&quot;')})">
          <span class="material-symbols-outlined" style="font-size:16px">verified_user</span>
          Claim
        </button>\` : '';

      const adminBtns = adminToken ? \`
        <div class="admin-item-actions">
          <button class="btn-outlined btn-sm" style="height:28px;padding:0 10px;font-size:11px"
                  onclick="event.stopPropagation();App.openEdit(\${item.id})">
            <span class="material-symbols-outlined" style="font-size:14px">edit</span>
            Edit
          </button>
          <button class="btn-text btn-sm" style="height:28px;padding:0 10px;font-size:11px;color:var(--md-sys-color-error)"
                  onclick="event.stopPropagation();App.deleteItem(\${item.id},\${JSON.stringify(item.name).replace(/"/g,'&quot;')})">
            <span class="material-symbols-outlined" style="font-size:14px">delete</span>
            Delete
          </button>
        </div>\` : '';

      return \`
        <div class="item-card">
          <img class="item-thumb"
               src="/api/items/\${item.id}/image"
               alt="\${esc(item.name)}"
               onclick="App.openViewer(\${item.id})"
               loading="lazy">
          <div class="item-body" onclick="App.openViewer(\${item.id})">
            <div class="item-name">\${esc(item.name)}</div>
            <div class="item-desc">\${esc(item.description)}</div>
            <div class="item-meta">
              <span class="material-symbols-outlined">location_on</span>
              \${esc(item.location)}
            </div>
            <div class="item-meta">
              <span class="material-symbols-outlined">schedule</span>
              \${formatDate(item.found_at)}
            </div>
            \${statusChip}
            \${adminBtns}
          </div>
          <div class="item-actions">\${claimBtn}</div>
        </div>\`;
    }).join('');
  }

  function search(val) {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => loadItems(val), 350);
  }

  // ---- item viewer modal ----------------------------------------------------
  async function openViewer(id) {
    const item = await api('/items/' + id);
    if (!item || item.error) { snack('Could not load item'); return; }

    const src = '/api/items/' + id + '/image';
    viewerItemSrc = src;

    document.getElementById('viewerImage').src = src;
    document.getElementById('viewerTitle').textContent = item.name;
    document.getElementById('viewerDesc').textContent = item.description;
    document.getElementById('viewerLocation').textContent = item.location;
    document.getElementById('viewerDate').textContent = formatDate(item.found_at);

    const chip = document.getElementById('viewerStatusChip');
    chip.className = 'status-chip ' + item.status;
    chip.textContent = item.status;

    // Build action buttons
    const actions = document.getElementById('viewerActions');
    let html = '';

    if (item.status !== 'claimed') {
      html += \`<button class="btn-filled" onclick="App.closeModal('viewerModal');App.openReclaim(\${item.id},\${JSON.stringify(item.name).replace(/"/g,'&quot;')})">
        <span class="material-symbols-outlined">verified_user</span>
        Claim This Item
      </button>\`;
    }

    if (adminToken) {
      html += \`<button class="btn-outlined" onclick="App.closeModal('viewerModal');App.openEdit(\${item.id})">
        <span class="material-symbols-outlined">edit</span>
        Edit
      </button>
      <button class="btn-text" style="color:var(--md-sys-color-error)"
              onclick="App.closeModal('viewerModal');App.deleteItem(\${item.id},\${JSON.stringify(item.name).replace(/"/g,'&quot;')})">
        <span class="material-symbols-outlined">delete</span>
        Delete
      </button>\`;
    }

    actions.innerHTML = html;
    openModal('viewerModal');
  }

  async function fetchItemById(id) {
    // Fallback: fetch all without status filter and find the item
    const data = await fetch('/api/items').then(r => r.json()).catch(() => []);
    const dataC = await fetch('/api/items?status=claimed').then(r => r.json()).catch(() => []);
    const dataP = await fetch('/api/items?status=pending').then(r => r.json()).catch(() => []);
    return [...data, ...dataC, ...dataP].find(i => i.id === id) || null;
  }

  // ---- add item modal -------------------------------------------------------
  function openAddModal() {
    openModal('addModal');
    setDefaultDateTime('addDateTime');
    document.getElementById('addName').focus();
  }

  function handleImagePick(input, context) {
    const file = input.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { snack('Image must be under 5 MB'); return; }

    const reader = new FileReader();
    reader.onload = e => {
      const dataUrl = e.target.result;
      const comma = dataUrl.indexOf(',');
      img[context].b64  = dataUrl.slice(comma + 1);
      img[context].type = file.type;

      const preview = document.getElementById(context + 'ImagePreview');
      const label   = document.getElementById(context + 'ImageUploadLabel');
      preview.src = dataUrl;
      preview.style.display = 'block';
      label.style.display   = 'none';
    };
    reader.readAsDataURL(file);
  }

  async function submitItem() {
    const name     = document.getElementById('addName').value.trim();
    const desc     = document.getElementById('addDesc').value.trim();
    const location = document.getElementById('addLocation').value.trim();
    const foundAt  = document.getElementById('addDateTime').value;

    if (!name)          { snack('Please enter an item name'); return; }
    if (!desc)          { snack('Please add a description'); return; }
    if (!img.add.b64)   { snack('Please upload a photo'); return; }
    if (!location)      { snack('Please enter where the item was found'); return; }
    if (!foundAt)       { snack('Please enter when the item was found'); return; }

    const btn = document.getElementById('addSubmitBtn');
    setLoading(btn, true, 'send', 'Submit');

    const result = await api('/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, description: desc, image_data: img.add.b64, image_type: img.add.type, location, found_at: foundAt }),
    });

    setLoading(btn, false, 'send', 'Submit');

    if (result.error) { snack(result.error); return; }

    closeModal('addModal');
    clearAddForm();
    snack('Item reported successfully');
    loadItems();
  }

  function clearAddForm() {
    ['addName','addDesc','addLocation'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('addImagePreview').style.display = 'none';
    document.getElementById('addImageUploadLabel').style.display = '';
    img.add.b64 = null; img.add.type = null;
    setDefaultDateTime('addDateTime');
  }

  // ---- edit item modal (admin) ----------------------------------------------
  async function openEdit(id) {
    editItemId = id;
    img.edit.b64 = null; img.edit.type = null;

    // Reset image picker
    document.getElementById('editImagePreview').style.display = 'none';
    document.getElementById('editImageUploadLabel').style.display = '';
    document.getElementById('editImage').value = '';

    const item = await api('/items/' + id);
    if (!item || item.error) { snack('Could not load item'); return; }

    document.getElementById('editName').value     = item.name;
    document.getElementById('editDesc').value     = item.description;
    document.getElementById('editLocation').value = item.location;

    // Normalise found_at for datetime-local input
    const dt = item.found_at.replace(' ', 'T').slice(0, 16);
    document.getElementById('editDateTime').value = dt;

    openModal('editModal');
    document.getElementById('editName').focus();
  }

  async function submitEdit() {
    const name     = document.getElementById('editName').value.trim();
    const desc     = document.getElementById('editDesc').value.trim();
    const location = document.getElementById('editLocation').value.trim();
    const foundAt  = document.getElementById('editDateTime').value;

    if (!name)     { snack('Item name cannot be empty'); return; }
    if (!desc)     { snack('Description cannot be empty'); return; }
    if (!location) { snack('Location cannot be empty'); return; }
    if (!foundAt)  { snack('Date cannot be empty'); return; }

    const btn = document.getElementById('editSubmitBtn');
    setLoading(btn, true, 'save', 'Save');

    const payload = { name, description: desc, location, found_at: foundAt };
    if (img.edit.b64) {
      payload.image_data = img.edit.b64;
      payload.image_type = img.edit.type;
    }

    const result = await api('/items/' + editItemId, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    setLoading(btn, false, 'save', 'Save');

    if (result.error) { snack(result.error); return; }

    closeModal('editModal');
    snack('Item updated');
    loadItems();
    if (currentTab === 'found') loadClaimed();
  }

  // ---- delete item (admin) --------------------------------------------------
  async function deleteItem(id, name) {
    if (!confirm(\`Delete "\${name}"? This cannot be undone.\`)) return;

    const result = await api('/items/' + id, { method: 'DELETE' });
    if (result.error) { snack(result.error); return; }

    snack('Item deleted');
    loadItems();
    if (currentTab === 'found') loadClaimed();
  }

  // ---- reclaim modal --------------------------------------------------------
  function openReclaim(id, name) {
    reclaimItemId = id;
    document.getElementById('reclaimItemName').textContent = 'Claiming: ' + name;
    ['reclaimName','reclaimPhone','reclaimNote'].forEach(i => document.getElementById(i).value = '');
    openModal('reclaimModal');
    document.getElementById('reclaimName').focus();
  }

  async function submitReclaim() {
    const name  = document.getElementById('reclaimName').value.trim();
    const phone = document.getElementById('reclaimPhone').value.trim();
    const note  = document.getElementById('reclaimNote').value.trim();

    if (!name)  { snack('Please enter your name'); return; }
    if (!phone) { snack('Please enter your phone number'); return; }
    if (!note)  { snack('Please add an ownership note'); return; }

    const btn = document.getElementById('reclaimSubmitBtn');
    setLoading(btn, true, 'task_alt', 'Submit Request');

    const result = await api('/items/' + reclaimItemId + '/reclaim', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone, note }),
    });

    setLoading(btn, false, 'task_alt', 'Submit Request');

    if (result.error) { snack(result.error); return; }

    closeModal('reclaimModal');
    snack('Request submitted. Check status in My Requests.');
  }

  // ---- my requests ----------------------------------------------------------
  async function loadMyRequests() {
    const phone = document.getElementById('myPhone').value.trim();
    if (!phone) { snack('Enter your phone number first'); return; }

    const list = document.getElementById('myRequestsList');
    list.innerHTML = '<div class="skeleton skeleton-card"></div>'.repeat(2);

    const data = await api('/requests/mine?phone=' + encodeURIComponent(phone));

    if (data.error) { list.innerHTML = ''; snack(data.error); return; }
    if (!data.length) {
      list.innerHTML = \`
        <div class="empty-state">
          <span class="material-symbols-outlined">receipt_long</span>
          <h3>No requests found</h3>
          <p>No reclaim requests were found for this phone number.</p>
        </div>\`;
      return;
    }

    list.innerHTML = data.map(r => {
      const icon = r.status === 'approved' ? 'task_alt' : r.status === 'rejected' ? 'cancel' : 'pending';
      return \`
        <div class="request-card">
          <div class="request-card__item">\${esc(r.item_name)}</div>
          <div class="request-card__meta">Submitted \${formatDate(r.submitted_at)}</div>
          <div class="request-card__status">
            <span class="status-badge \${r.status}">
              <span class="material-symbols-outlined">\${icon}</span>
              \${capitalise(r.status)}
            </span>
            \${r.reviewed_at
              ? '<span style="font-size:12px;color:var(--md-sys-color-on-surface-variant)">Reviewed ' + formatDate(r.reviewed_at) + '</span>'
              : ''}
          </div>
        </div>\`;
    }).join('');
  }

  // ---- admin ----------------------------------------------------------------
  function goAdmin() {
    if (adminToken) {
      showAdminNav();
      App.switchTab('admin', document.getElementById('adminNav'));
    } else {
      openModal('loginModal');
      setTimeout(() => document.getElementById('adminPassword').focus(), 300);
    }
  }

  async function adminLogin() {
    const pw = document.getElementById('adminPassword').value;
    if (!pw) { snack('Enter a password'); return; }

    const result = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: pw }),
    }).then(r => r.json());

    if (result.error) { snack('Incorrect password'); return; }

    adminToken = result.token;
    sessionStorage.setItem('adminToken', adminToken);
    document.getElementById('adminPassword').value = '';
    closeModal('loginModal');
    showAdminNav();
    snack('Logged in as admin');
    App.switchTab('admin', document.getElementById('adminNav'));
  }

  function showAdminNav() {
    document.getElementById('adminNav').style.display = '';
  }

  async function adminLogout() {
    await fetch('/api/admin/logout', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + adminToken },
    });
    adminToken = null;
    sessionStorage.removeItem('adminToken');
    document.getElementById('adminNav').style.display = 'none';
    App.switchTab('lost', document.querySelector('[data-tab="lost"]'));
    snack('Logged out');
  }

  async function renderAdmin() {
    const container = document.getElementById('adminContent');
    if (!adminToken) {
      container.innerHTML = \`
        <div class="empty-state">
          <span class="material-symbols-outlined">lock</span>
          <h3>Admin access required</h3>
          <button class="btn-filled" style="margin-top:8px" onclick="App.goAdmin()">Login</button>
        </div>\`;
      return;
    }

    container.innerHTML = \`
      <div class="admin-toolbar">
        <h2 style="font-size:18px;font-weight:500">Reclaim Requests</h2>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn-outlined btn-sm" onclick="App.renderAdmin()">
            <span class="material-symbols-outlined" style="font-size:16px">refresh</span>
            Refresh
          </button>
          <button class="btn-text btn-sm" onclick="App.adminLogout()" style="color:var(--md-sys-color-error)">
            <span class="material-symbols-outlined" style="font-size:16px">logout</span>
            Logout
          </button>
        </div>
      </div>
      <div id="adminRequestsList"></div>\`;

    const data = await api('/requests');
    const listEl = document.getElementById('adminRequestsList');

    if (data.error) {
      listEl.innerHTML = '<p style="color:var(--md-sys-color-error)">' + esc(data.error) + '</p>';
      return;
    }
    if (!data.length) {
      listEl.innerHTML = \`
        <div class="empty-state">
          <span class="material-symbols-outlined">inbox</span>
          <h3>No requests yet</h3>
          <p>Reclaim requests will appear here when users submit them.</p>
        </div>\`;
      return;
    }

    listEl.innerHTML = data.map(r => {
      const isPending = r.status === 'pending';
      const icon = r.status === 'approved' ? 'task_alt' : r.status === 'rejected' ? 'cancel' : 'pending';
      return \`
        <div class="admin-request-card">
          <div class="admin-request-card__header">
            <div>
              <div class="admin-request-card__title">\${esc(r.name)}</div>
              <div style="font-size:12px;color:var(--md-sys-color-on-surface-variant)">Item: \${esc(r.item_name)}</div>
            </div>
            <span class="status-badge \${r.status}">
              <span class="material-symbols-outlined">\${icon}</span>
              \${capitalise(r.status)}
            </span>
          </div>
          <div class="admin-request-card__details">
            <span><span class="material-symbols-outlined">call</span>\${esc(r.phone)}</span>
            <span><span class="material-symbols-outlined">notes</span>\${esc(r.note)}</span>
            <span><span class="material-symbols-outlined">schedule</span>\${formatDate(r.submitted_at)}</span>
          </div>
          \${isPending ? \`
          <div class="admin-request-card__actions">
            <button class="btn-filled btn-sm"
                    style="background:var(--md-sys-color-success);color:var(--md-sys-color-on-success)"
                    onclick="App.reviewRequest(\${r.id},'approved')">
              <span class="material-symbols-outlined" style="font-size:16px">task_alt</span>
              Approve
            </button>
            <button class="btn-outlined btn-sm"
                    style="color:var(--md-sys-color-error);border-color:var(--md-sys-color-error)"
                    onclick="App.reviewRequest(\${r.id},'rejected')">
              <span class="material-symbols-outlined" style="font-size:16px">cancel</span>
              Reject
            </button>
          </div>\` : ''}
        </div>\`;
    }).join('');
  }

  async function reviewRequest(id, status) {
    const result = await api('/requests/' + id, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (result.error) { snack(result.error); return; }
    snack(status === 'approved' ? 'Request approved' : 'Request rejected');
    renderAdmin();
    loadItems();
  }

  // ---- lightbox (zoom from viewer) ------------------------------------------
  function openLightbox() {
    if (!viewerItemSrc) return;
    document.getElementById('lightboxImg').src = viewerItemSrc;
    document.getElementById('lightbox').classList.add('open');
  }

  function closeLightbox() {
    document.getElementById('lightbox').classList.remove('open');
  }

  // ---- modals ---------------------------------------------------------------
  function openModal(id) {
    document.getElementById(id).classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    document.getElementById(id).classList.remove('open');
    // Only restore scroll if no other modal is open
    if (!document.querySelector('.modal-scrim.open')) {
      document.body.style.overflow = '';
    }
  }

  document.querySelectorAll('.modal-scrim').forEach(scrim => {
    scrim.addEventListener('click', e => {
      if (e.target === scrim) closeModal(scrim.id);
    });
  });

  // ---- utils ----------------------------------------------------------------
  function esc(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatDate(str) {
    if (!str) return '';
    try {
      return new Date(str).toLocaleString('en-IN', {
        day: 'numeric', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit',
      });
    } catch { return str; }
  }

  function capitalise(s) { return s ? s[0].toUpperCase() + s.slice(1) : ''; }

  function setLoading(btn, loading, icon, label) {
    btn.disabled = loading;
    btn.innerHTML = loading
      ? '<span class="material-symbols-outlined" style="animation:spin 1s linear infinite">sync</span> Loading...'
      : \`<span class="material-symbols-outlined">\${icon}</span> \${label}\`;
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (document.getElementById('lightbox').classList.contains('open')) {
        closeLightbox();
      } else {
        document.querySelectorAll('.modal-scrim.open').forEach(m => closeModal(m.id));
      }
    }
  });

  return {
    init, switchTab, search,
    openAddModal, handleImagePick, submitItem,
    openViewer,
    openEdit, submitEdit,
    deleteItem,
    openReclaim, submitReclaim,
    loadMyRequests,
    goAdmin, adminLogin, adminLogout, renderAdmin, reviewRequest,
    openLightbox, closeLightbox,
    openModal, closeModal,
    loadItems, loadClaimed,
  };
})();

document.addEventListener('DOMContentLoaded', App.init);
</script>

<script>
// Register service worker for PWA offline support
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(() => {});
}
</script>
</body>
</html>`;
