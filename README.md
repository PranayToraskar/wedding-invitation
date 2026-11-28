# Pranay & Supriya — Wedding Invitation

A responsive wedding invitation website with guest blessings and a shared photo album.

## Run locally
```powershell
python -m http.server 8000
```
Then visit http://localhost:8000

Local uploads/blessings call the deployed Worker API when you open the site on localhost.

## Best free stack for guest photos
Use what you already have on Cloudflare:

| Piece | Free service | Role |
| --- | --- | --- |
| Site + API | Cloudflare Workers | Hosts the invitation and `/api/*` |
| Photo files | Cloudflare R2 | Stores uploaded wedding photos |
| Blessings list | Cloudflare KV (optional) | Durable wish wall |

Why this combo:
- Stays inside one free Cloudflare account
- R2 free tier includes **10 GB storage** (enough for many compressed guest photos)
- No separate paid database needed for a wedding album
- Worker already serves the site assets

## Enable the photo album (one-time Cloudflare setup)
1. Install / login Wrangler if needed:
   ```powershell
   npm i -g wrangler
   npx wrangler login
   ```
2. Create the free R2 bucket:
   ```powershell
   npx wrangler r2 bucket create wedding-photos
   ```
3. In `wrangler.toml`, uncomment:
   ```toml
   [[r2_buckets]]
   binding = "PHOTOS"
   bucket_name = "wedding-photos"
   ```
4. Deploy:
   ```powershell
   npx wrangler deploy
   ```

Optional (recommended for durable blessings):
```powershell
npx wrangler kv namespace create WISHES
```
Then paste the id into `wrangler.toml` and uncomment the `[[kv_namespaces]]` block.

## How the album works
- Guests upload from the **Memories** section
- Photos are resized in the browser before upload
- API stores files in R2 and keeps a small index
- The site shows a random **4–5 photo stack**
- Tap the stack to open the full album lightbox

## Photo approval + delete
New uploads are **pending** and stay hidden from the public gallery until you approve them.
Guests see: “Your photo will appear in the gallery once the admin approves it.”

**Admin (you):**
1. Open `your-site/?admin=1`
2. Enter the admin password from `wrangler.toml` (`PHOTO_ADMIN_TOKEN`)
3. Open the album — pending photos show **Approve** / **Delete**

**Guests:** can delete only their own uploads from the same phone/browser (before or after approval, if still visible to them via ownership).

Default password: `PranaySupriyaDelete2026`  
Change it in `wrangler.toml` (or `npx wrangler secret put PHOTO_ADMIN_TOKEN`) and redeploy.

## Edit wedding details
Edit `index.html` for names, family names, event details and venue.
Edit the countdown date in `script.js` (`VIVAH`).
