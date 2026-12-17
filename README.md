# Lost and Found Box

A Progressive Web App for a smart lost and found box. Users can report found items, submit reclaim requests, and an admin can approve or reject them.

## Tech stack

| Layer | Technology |
|---|---|
| Runtime | [Cloudflare Workers](https://workers.cloudflare.com/) |
| Database | [Cloudflare D1](https://developers.cloudflare.com/d1/) (SQLite at the edge) |
| UI font | [Google Sans Flex](https://fonts.google.com/specimen/Google+Sans+Flex) by Google, served self-hosted |
| Icon font | [Material Symbols Outlined](https://fonts.google.com/icons) by Google, served self-hosted |
| Design system | [Material Design 3](https://m3.material.io/) guidelines, hand-implemented |
| Color scheme | [Sekiratte](https://sekiratte.sekiryl.is-a.dev), a custom theme by me ([@sekiryl](https://github.com/sekiryl)) |

The fonts are downloaded from Google Fonts and served directly from the Worker. They are excluded from version control — see [Setup](#setup) below.

## Features

- Report found items with photo, location, and timestamp
- Claim an item by submitting your name, phone number, and an ownership note
- Track your reclaim request status by phone number
- Admin panel to approve or reject requests
- Installable PWA with offline-capable font and icon caching
- Responsive layout optimised for mobile

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Download fonts

Fonts are not committed to the repository. Download them once after cloning:

```bash
npm run fonts:download
```

This saves three woff2 files into `assets/fonts/`.

### 3. Build static assets

Bundles the fonts and icons into `src/static.js` for the Worker to serve:

```bash
npm run build:static
```

This also runs automatically as part of `npm run dev` and `npm run deploy`.

### 4. Create the D1 database

```bash
npm run db:create
```

Copy the `database_id` from the output and paste it into `wrangler.jsonc`:

```jsonc
{
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "lost-and-found-db",
      "database_id": "your-id-here"
    }
  ]
}
```

### 5. Apply the schema

Remote (production):
```bash
npm run db:migrate
```

Local (development):
```bash
npm run db:migrate:local
```

### 6. Run locally

```bash
npm run dev
```

### 7. Deploy

```bash
npm run deploy
```

Wrangler will print the live Workers URL when done.

## Admin access
**Change the password before deploying to production.** Generate a SHA-256 hash of your new password and apply it:

```bash
$ echo -n "your-new-password" | sha256sum

$ npx wrangler d1 execute lost-and-found-db --remote --command \
  "UPDATE admin_credentials SET hash = '<your-hash>' WHERE id = 1"
```

## API reference

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/items` | Public | List items. Params: `q` (search), `status` |
| POST | `/api/items` | Public | Report a found item |
| GET | `/api/items/:id` | Public | Get a single item |
| GET | `/api/items/:id/image` | Public | Serve item image |
| PATCH | `/api/items/:id` | Admin | Edit item details |
| DELETE | `/api/items/:id` | Admin | Delete an item |
| POST | `/api/items/:id/reclaim` | Public | Submit a reclaim request |
| GET | `/api/requests/mine?phone=` | Public | Check own request statuses |
| GET | `/api/requests` | Admin | List all reclaim requests |
| PATCH | `/api/requests/:id` | Admin | Approve or reject a request |
| POST | `/api/admin/login` | - | Login and receive session token |
| POST | `/api/admin/logout` | Admin | Invalidate session token |

## License
Licensed under the MIT License. See [LICENSE](LICENSE) for more information.

### Font Licensing
- **Google Sans Flex**: Released by Google under the [SIL Open Font License 1.1](https://openfontlicense.org/) (OFL-1.1). Free to use, modify, and redistribute, including in commercial projects.
- **Material Symbols Outlined**: Licensed under the [Apache License 2.0](https://github.com/google/material-design-icons/blob/master/LICENSE). Redistribution is permitted with attribution.
