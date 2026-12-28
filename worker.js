import { ITEM_IDS } from "./src/catalog.ts";
const bytes = (s) => new TextEncoder().encode(s);
const hex = (b) =>
  Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, "0")).join(
    "",
  );
const hash = async (s) => hex(await crypto.subtle.digest("SHA-256", bytes(s)));
function json(data, status = 200, headers = {}) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...headers,
    },
  });
}
const deny = (status = 400) => json({ error: status }, status);
const cookie = (value, age) => ({
  "Set-Cookie":
    "__Host-organizer=" +
    value +
    "; Max-Age=" +
    age +
    "; HttpOnly; Secure; SameSite=Strict; Path=/",
});
async function signature(password, time) {
  const key = await crypto.subtle.importKey(
    "raw",
    bytes(password),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return hex(await crypto.subtle.sign("HMAC", key, bytes("organizer:" + time)));
}
async function equal(a, b) {
  const x = await hash(a),
    y = await hash(b);
  let diff = 0;
  for (let i = 0; i < 64; i++) diff |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return diff === 0;
}
async function limited(req, db, group, cap) {
  const bucket = await hash(
    group + ":" + (req.headers.get("cf-connecting-ip") || "local"),
  );
  const now = Date.now();
  const row = await db
    .prepare(
      `INSERT INTO limits VALUES(?,?,1) ON CONFLICT(bucket)
 DO UPDATE SET hits=CASE WHEN expires<=? THEN 1 ELSE hits+1 END,
 expires=CASE WHEN expires<=? THEN excluded.expires ELSE expires END RETURNING hits`,
    )
    .bind(bucket, now + 60000, now, now)
    .first();
  if (row.hits === 1)
    await db.prepare("DELETE FROM limits WHERE expires<=?").bind(now).run();
  return row.hits > cap;
}
async function api(request, { DB: db, ADMIN_PASSWORD: password }) {
  const url = new URL(request.url);
  if (
    request.method !== "POST" ||
    request.headers.get("origin") !== url.origin ||
    request.headers.get("content-type") !== "application/json"
  )
    return deny(403);
  if (!request.body || Number(request.headers.get("content-length")) > 12000)
    return deny(413);
  let body;
  try {
    const reader = request.body.getReader();
    let size = 0,
      chunks = [];
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 12000) return deny(413);
      chunks.push(value);
    }
    body = JSON.parse(await new Blob(chunks).text());
  } catch {
    return deny();
  }
  if (!body || typeof body !== "object") return deny();
  const { op, token, patch, name } = body;
  const now = Date.now();
  if (op === "logout") return json({}, 200, cookie("", 0));
  if (["login", "list", "remove"].includes(op)) {
    if (!password || password.length < 24) return deny(503);
    if (op === "login") {
      if (await limited(request, db, "login", 8)) return deny(429);
      if (
        typeof body.password !== "string" ||
        !(await equal(body.password, password))
      )
        return deny(401);
      const until = now + 8 * 3600000;
      return json(
        {},
        200,
        cookie(until + "." + (await signature(password, until)), 28800),
      );
    }
    const match = request.headers
      .get("cookie")
      ?.match(/(?:^|; *)__Host-organizer=(\d+)\.([0-9a-f]{64})(?:;|$)/);
    if (
      !match ||
      +match[1] <= now ||
      !(await equal(match[2], await signature(password, match[1])))
    )
      return deny(401);
    if (op === "remove") {
      if (body.confirm !== true || typeof body.id !== "string") return deny();
      await db.prepare("DELETE FROM checklists WHERE id=?").bind(body.id).run();
      return json({});
    }
    const { version } = await db
      .prepare("SELECT version FROM changes WHERE id=1")
      .first();
    if (body.version === version) return json({ version });
    const rows = [];
    let after = "";
    while (true) {
      const { results } = await db
        .prepare(
          "SELECT id,name,statuses,updated_at FROM checklists WHERE id>? ORDER BY id LIMIT 250",
        )
        .bind(after)
        .all();
      rows.push(...results.map(unpack));
      if (results.length < 250) break;
      after = results.at(-1).id;
    }
    return json({ version, rows });
  }
  if (
    typeof token !== "string" ||
    !/^[a-f0-9]{64}$/.test(token) ||
    !["start", "read", "save", "delete"].includes(op)
  )
    return deny();
  const digest = await hash(token);
  if (
    await limited(
      request,
      db,
      op === "start" ? "start" : "work",
      op === "start" ? 40 : 1200,
    )
  )
    return deny(429);
  if (op === "start") {
    if (
      body.consent !== true ||
      typeof name !== "string" ||
      !name.trim() ||
      name.length > 60 ||
      /[\p{Cc}\u202a-\u202e]/u.test(name)
    )
      return deny();
    await db
      .prepare(
        "INSERT INTO checklists(id,digest,name,consent_at,updated_at) VALUES(?,?,?,?,?) ON CONFLICT(digest) DO NOTHING",
      )
      .bind(crypto.randomUUID(), digest, name.trim(), now, now)
      .run();
  }
  if (op === "delete") {
    if (body.confirm !== true) return deny();
    await db
      .prepare("DELETE FROM checklists WHERE digest=?")
      .bind(digest)
      .run();
    return json({});
  }
  let row;
  if (op === "save") {
    if (
      !patch ||
      typeof patch !== "object" ||
      Array.isArray(patch) ||
      !Object.entries(patch).every(
        ([k, v]) => ITEM_IDS.has(k) && ["done", "na", null].includes(v),
      )
    )
      return deny();
    row = await db
      .prepare(
        "UPDATE checklists SET statuses=json_patch(statuses,?),updated_at=? WHERE digest=? RETURNING name,statuses,updated_at",
      )
      .bind(JSON.stringify(patch), now, digest)
      .first();
  } else
    row = await db
      .prepare("SELECT name,statuses,updated_at FROM checklists WHERE digest=?")
      .bind(digest)
      .first();
  return row ? json(unpack(row)) : deny(404);
}
function unpack(row) {
  return { ...row, statuses: JSON.parse(row.statuses) };
}
export default {
  async fetch(req, env) {
    if (new URL(req.url).pathname !== "/api") return env.ASSETS.fetch(req);
    try {
      return await api(req, env);
    } catch {
      return deny(500);
    }
  },
};
