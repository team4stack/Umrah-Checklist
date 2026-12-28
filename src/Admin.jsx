import React, { useState, useEffect, useRef } from "react";
import { api, stats, percent, csvCell } from "./common";
import { CATEGORIES, PACK_ITEMS, VERIFY_ITEMS } from "./catalog.ts";
function download(rows) {
  const values = [
    [
      "ID",
      "Name",
      "Preparation",
      "Prepared",
      "Remaining",
      "N/A",
      "Verification",
      "Updated (UTC)",
      ...CATEGORIES.map((c) => c.title.ro),
    ],
    ...rows.map((r) => [
      r.id,
      r.name,
      percent(r.s),
      r.s.ready,
      r.s.left,
      r.s.na,
      percent(stats(VERIFY_ITEMS, r.statuses)),
      new Date(r.updated_at).toISOString(),
      ...CATEGORIES.map((c) => percent(stats(c.items, r.statuses))),
    ]),
  ];
  const url = URL.createObjectURL(
    new Blob(
      ["\uFEFF" + values.map((row) => row.map(csvCell).join(",")).join("\r\n")],
      { type: "text/csv;charset=utf-8" },
    ),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = "umrah.csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export default function Admin() {
  const [rows, set] = useState(null),
    [error, warn] = useState(""),
    [q, search] = useState(""),
    [sort, order] = useState("latest"),
    [filter, choose] = useState("all");
  const version = useRef(-1),
    sequence = useRef(0);
  async function load() {
    const n = ++sequence.current;
    try {
      const result = await api("list", { version: version.current });
      if (n !== sequence.current) return;
      if (result.rows) {
        set(
          result.rows.map((r) => ({ ...r, s: stats(PACK_ITEMS, r.statuses) })),
        );
        version.current = result.version;
      }
      warn("");
    } catch (e) {
      if (n !== sequence.current) return;
      if (e.status === 401) {
        set(null);
        version.current = -1;
      } else warn("Refresh nahi hua. Internet aur server check karein.");
    }
  }
  useEffect(() => {
    load();
  }, []);
  useEffect(() => {
    if (!rows) return;
    const timer = setInterval(() => {
      if (!document.hidden) load();
    }, 5000);
    window.addEventListener("focus", load);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", load);
    };
  }, [!!rows]);
  if (!rows)
    return (
      <main className="panel login">
        <img width="48" src="/mark.svg" alt="" />
        <h1>Organizer login</h1>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const field = e.currentTarget.elements.password;
            try {
              await api("login", { password: field.value });
              field.value = "";
              await load();
            } catch (ex) {
              warn(
                ex.status === 429
                  ? "Ek minute baad koshish karein."
                  : ex.status === 503
                    ? "Admin password configure karein."
                    : "Login nahi hua. Password aur connection check karein.",
              );
            }
          }}
        >
          <label>
            Password
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              required
            />
          </label>
          {error && <p role="alert">{error}</p>}
          <button className="primary">Login</button>
        </form>
      </main>
    );
  const done = rows.filter((r) => r.s.pct === 100).length;
  const applicable = rows.filter((r) => r.s.pct !== null);
  const list = rows
    .filter(
      (r) =>
        r.name.toLowerCase().includes(q.toLowerCase()) &&
        (filter === "all" || (filter === "done") === (r.s.pct === 100)),
    )
    .sort((a, b) =>
      sort === "latest"
        ? b.updated_at - a.updated_at
        : sort === "name"
          ? a.name.localeCompare(b.name)
          : (b.s.pct ?? -1) - (a.s.pct ?? -1),
    );
  return (
    <main className="wrap admin">
      <div className="flex">
        <h1>Umrah · Organizer</h1>
        <button
          onClick={async () => {
            try {
              await api("logout");
              sequence.current++;
              version.current = -1;
              set(null);
            } catch {
              warn("Logout nahi hua. Dobara koshish karein.");
            }
          }}
        >
          Logout
        </button>
      </div>
      <div className="metrics">
        {[
          ["Total", rows.length],
          ["Mukammal", done],
          ["Baqi", rows.length - done],
          [
            "Average",
            applicable.length
              ? (
                  applicable.reduce((a, r) => a + r.s.pct, 0) /
                  applicable.length
                ).toFixed(1) + "%"
              : "N/A",
          ],
        ].map(([k, n]) => (
          <div key={k}>
            {k}
            <strong>{n}</strong>
          </div>
        ))}
      </div>
      <p role="status">
        {error || "Har 5 second mein update · Average mein N/A shamil nahi"}
      </p>
      <div className="tools">
        <input
          placeholder="Naam talaash karein"
          aria-label="Naam"
          value={q}
          onChange={(e) => search(e.target.value)}
        />
        <select
          aria-label="Status"
          value={filter}
          onChange={(e) => choose(e.target.value)}
        >
          <option value="all">Sab</option>
          <option value="done">Mukammal</option>
          <option value="left">Baqi</option>
        </select>
        <select
          aria-label="Sort"
          value={sort}
          onChange={(e) => order(e.target.value)}
        >
          <option value="latest">Taza tareen</option>
          <option value="name">Naam</option>
          <option value="pct">Tayyari</option>
        </select>
        <button onClick={() => download(list)}>CSV export</button>
      </div>
      {!list.length && <p>Abhi koi record nahi mila.</p>}
      {list.map((r) => (
        <details key={r.id} className="panel">
          <summary>
            <div className="grow">
              <div className="flex">
                <strong>
                  <bdi>{r.name}</bdi> · {r.id.slice(0, 8)}
                </strong>
                {percent(r.s)}
              </div>
              <div>
                {r.s.ready} tayyar · {r.s.left} baqi · {r.s.na} N/A
              </div>
              <small>{new Date(r.updated_at).toLocaleString()}</small>
            </div>
          </summary>
          {CATEGORIES.map((c) => (
            <details key={c.id}>
              <summary>
                {c.title.ro} · {percent(stats(c.items, r.statuses))}
              </summary>
              {c.items.map((i) => (
                <p key={i.id}>
                  {{ done: "✓", na: "N/A" }[r.statuses[i.id]] || "□"}{" "}
                  {i.label.ro}
                </p>
              ))}
            </details>
          ))}
          <button
            className="danger"
            onClick={async () => {
              if (
                confirm(
                  r.name + " (" + r.id.slice(0, 8) + ") ka record mita dein?",
                )
              )
                try {
                  await api("remove", { id: r.id, confirm: true });
                  load();
                } catch {
                  alert("Delete nahi hua.");
                }
            }}
          >
            Record mita dein
          </button>
        </details>
      ))}
    </main>
  );
}
