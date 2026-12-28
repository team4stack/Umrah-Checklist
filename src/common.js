export async function api(op, data = {}) {
  const result = await fetch("/api", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ op, ...data }),
    signal: AbortSignal.timeout(15000),
  });
  if (!result.ok)
    throw Object.assign(new Error("Request failed"), { status: result.status });
  return result.json();
}
export function stats(items, statuses) {
  let ready = 0,
    na = 0;
  for (const { id } of items) {
    if (statuses[id] === "done") ready++;
    if (statuses[id] === "na") na++;
  }
  const total = items.length - na;
  return {
    ready,
    na,
    total,
    left: total - ready,
    pct: total
      ? ready === total
        ? 100
        : Math.min(99, Math.round((100 * ready) / total))
      : null,
  };
}
export const percent = (s) => (s.pct === null ? "N/A" : s.pct + "%");
export function csvCell(value) {
  const s = String(value);
  return (
    '"' +
    (/^[\s\u200b\ufeff]*[=+@-]/.test(s) ? "'" : "") +
    s.replaceAll('"', '""') +
    '"'
  );
}
