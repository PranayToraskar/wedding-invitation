const WISH_KEY = "all";
const PHOTO_KEY = "photos";
const MAX_WISHES = 200;
const MAX_PHOTOS = 400;
const MAX_PHOTO_BYTES = 4.5 * 1024 * 1024;
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const CACHE_URL = "https://wedding.local/api/wishes-store";
const PHOTO_CACHE_URL = "https://wedding.local/api/photos-store";

function corsHeaders(extra = {}) {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept, X-Admin-Token, X-Delete-Token, Authorization",
    ...extra
  };
}

function adminToken(env) {
  return String(env.PHOTO_ADMIN_TOKEN || "").trim();
}

function requestAdminToken(request) {
  const header = String(request.headers.get("X-Admin-Token") || "").trim();
  const auth = String(request.headers.get("Authorization") || "").trim();
  const bearer = auth.toLowerCase().startsWith("bearer ")
    ? auth.slice(7).trim()
    : "";
  return header || bearer;
}

function requestDeleteToken(request) {
  return String(request.headers.get("X-Delete-Token") || "").trim();
}

function isPhotoAdmin(request, env) {
  const expected = adminToken(env);
  if (!expected) return false;
  return requestAdminToken(request) === expected;
}

function canDeletePhoto(request, env, meta) {
  if (isPhotoAdmin(request, env)) return true;
  const token = requestDeleteToken(request);
  return Boolean(token && meta?.deleteToken && token === meta.deleteToken);
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: corsHeaders({ "Content-Type": "application/json; charset=utf-8" })
  });
}

function cleanText(value, max) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function extForType(type) {
  if (type === "image/png") return "png";
  if (type === "image/webp") return "webp";
  return "jpg";
}

async function readWishes(env) {
  if (env.WISHES) {
    const stored = await env.WISHES.get(WISH_KEY, { type: "json" });
    return Array.isArray(stored) ? stored : [];
  }
  const cached = await caches.default.match(CACHE_URL);
  if (!cached) return [];
  try {
    const data = await cached.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

async function writeWishes(env, list) {
  if (env.WISHES) {
    await env.WISHES.put(WISH_KEY, JSON.stringify(list));
    return;
  }
  await caches.default.put(
    CACHE_URL,
    new Response(JSON.stringify(list), {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "max-age=31536000"
      }
    })
  );
}

async function readPhotoIndex(env) {
  if (env.PHOTOS) {
    const obj = await env.PHOTOS.get("_index.json");
    if (obj) {
      try {
        const data = await obj.json();
        return Array.isArray(data) ? data : [];
      } catch {
        return [];
      }
    }
  }
  if (env.WISHES) {
    const stored = await env.WISHES.get(PHOTO_KEY, { type: "json" });
    return Array.isArray(stored) ? stored : [];
  }
  const cached = await caches.default.match(PHOTO_CACHE_URL);
  if (!cached) return [];
  try {
    const data = await cached.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

async function writePhotoIndex(env, list) {
  const body = JSON.stringify(list);
  if (env.PHOTOS) {
    await env.PHOTOS.put("_index.json", body, {
      httpMetadata: { contentType: "application/json" }
    });
  }
  if (env.WISHES) {
    await env.WISHES.put(PHOTO_KEY, body);
    return;
  }
  if (!env.PHOTOS) {
    await caches.default.put(
      PHOTO_CACHE_URL,
      new Response(body, {
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "max-age=31536000"
        }
      })
    );
  }
}

function isApprovedPhoto(item) {
  return item && item.approved !== false;
}

function publicPhoto(item, requestUrl) {
  const base = new URL(requestUrl);
  return {
    id: item.id,
    name: item.name || "",
    at: item.at,
    approved: isApprovedPhoto(item),
    url: `${base.origin}/api/photos/${encodeURIComponent(item.id)}`
  };
}

function photosForRequest(request, env, list, requestUrl) {
  const mapped = list.map(item => publicPhoto(item, requestUrl));
  if (isPhotoAdmin(request, env)) return mapped;
  return mapped.filter(item => item.approved);
}

async function handleWishes(request, env) {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders() });
  }

  if (request.method === "GET") {
    return json(await readWishes(env));
  }

  if (request.method === "POST") {
    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: "Invalid JSON" }, 400);
    }
    const name = cleanText(body.name, 60);
    const text = cleanText(body.text, 300);
    if (!name || !text) return json({ error: "Name and blessing required" }, 400);

    const list = await readWishes(env);
    list.push({
      name,
      text,
      at: new Date().toISOString()
    });
    const trimmed = list.slice(-MAX_WISHES);
    await writeWishes(env, trimmed);
    return json(trimmed);
  }

  return json({ error: "Method not allowed" }, 405);
}

async function handlePhotoFile(request, env, id) {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders() });
  }

  const safeId = cleanText(id, 80).replace(/[^a-zA-Z0-9_-]/g, "");
  if (!safeId) return json({ error: "Not found" }, 404);

  if (request.method === "DELETE") {
    if (!env.PHOTOS) {
      return json({ error: "Photo storage is not configured" }, 503);
    }
    const index = await readPhotoIndex(env);
    const meta = index.find(item => item.id === safeId);
    if (!meta) return json({ error: "Not found" }, 404);
    if (!canDeletePhoto(request, env, meta)) {
      return json({ error: "You can only delete photos you uploaded" }, 403);
    }
    const key = meta.key || `photos/${safeId}`;
    await env.PHOTOS.delete(key);
    const next = index.filter(item => item.id !== safeId);
    await writePhotoIndex(env, next);
    return json({
      ok: true,
      photos: photosForRequest(request, env, next, request.url)
    });
  }

  if (request.method === "POST") {
    const url = new URL(request.url);
    if (url.searchParams.get("approve") !== "1") {
      return json({ error: "Method not allowed" }, 405);
    }
    if (!isPhotoAdmin(request, env)) {
      return json({ error: "Admin password required" }, 401);
    }
    const index = await readPhotoIndex(env);
    const meta = index.find(item => item.id === safeId);
    if (!meta) return json({ error: "Not found" }, 404);
    meta.approved = true;
    await writePhotoIndex(env, index);
    return json({
      ok: true,
      photo: publicPhoto(meta, request.url),
      photos: photosForRequest(request, env, index, request.url)
    });
  }

  if (request.method !== "GET") {
    return json({ error: "Method not allowed" }, 405);
  }
  if (!env.PHOTOS) {
    return json({ error: "Photo storage is not configured" }, 503);
  }

  const index = await readPhotoIndex(env);
  const meta = index.find(item => item.id === safeId);
  if (!meta) return json({ error: "Not found" }, 404);

  // Pending photos are omitted from the public list. File GET still works by id so
  // admin <img> tags can load them; ids are random UUIDs.
  const object = await env.PHOTOS.get(meta.key || `photos/${safeId}`);
  if (!object) return json({ error: "Not found" }, 404);

  const headers = corsHeaders({
    "Content-Type": object.httpMetadata?.contentType || meta.type || "image/jpeg",
    "Cache-Control": isApprovedPhoto(meta)
      ? "public, max-age=31536000, immutable"
      : "private, no-store"
  });
  return new Response(object.body, { headers });
}

async function handlePhotos(request, env) {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders() });
  }

  if (request.method === "GET") {
    const list = await readPhotoIndex(env);
    return json(photosForRequest(request, env, list, request.url));
  }

  if (request.method === "POST") {
    const url = new URL(request.url);
    if (url.searchParams.get("auth") === "1") {
      if (!adminToken(env)) {
        return json({ error: "Admin password is not configured on the Worker" }, 503);
      }
      let bodyToken = "";
      try {
        const body = await request.clone().json();
        bodyToken = String(body?.token || "").trim();
      } catch {
        bodyToken = "";
      }
      const provided = requestAdminToken(request) || bodyToken;
      if (!provided || provided !== adminToken(env)) {
        return json({ error: "Wrong admin password" }, 401);
      }
      return json({ ok: true });
    }
    if (!env.PHOTOS) {
      return json({
        error: "Photo storage is not configured. Create an R2 bucket and bind it as PHOTOS."
      }, 503);
    }

    let form;
    try {
      form = await request.formData();
    } catch {
      return json({ error: "Invalid form data" }, 400);
    }

    const file = form.get("photo");
    const name = cleanText(form.get("name"), 60);
    if (!file || typeof file === "string" || !file.size) {
      return json({ error: "Photo required" }, 400);
    }
    if (!ALLOWED_TYPES.has(file.type)) {
      return json({ error: "Only JPEG, PNG, or WebP photos are allowed" }, 400);
    }
    if (file.size > MAX_PHOTO_BYTES) {
      return json({ error: "Photo is too large (max about 4.5 MB)" }, 400);
    }

    const id = crypto.randomUUID().replace(/-/g, "");
    const deleteToken = crypto.randomUUID().replace(/-/g, "");
    const key = `photos/${id}.${extForType(file.type)}`;
    const bytes = await file.arrayBuffer();
    await env.PHOTOS.put(key, bytes, {
      httpMetadata: { contentType: file.type }
    });

    const list = await readPhotoIndex(env);
    list.push({
      id,
      key,
      name,
      type: file.type,
      size: file.size,
      deleteToken,
      approved: false,
      at: new Date().toISOString()
    });
    const trimmed = list.slice(-MAX_PHOTOS);
    await writePhotoIndex(env, trimmed);
    const saved = trimmed[trimmed.length - 1];
    return json({
      ok: true,
      photo: {
        ...publicPhoto(saved, request.url),
        deleteToken
      },
      photos: photosForRequest(request, env, trimmed, request.url)
    });
  }

  return json({ error: "Method not allowed" }, 405);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/wishes") {
      return handleWishes(request, env);
    }

    const photoFile = url.pathname.match(/^\/api\/photos\/([^/]+)$/);
    if (photoFile && photoFile[1] !== "upload") {
      return handlePhotoFile(request, env, photoFile[1]);
    }

    if (url.pathname === "/api/photos") {
      return handlePhotos(request, env);
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }
    return new Response("Not found", { status: 404 });
  }
};
