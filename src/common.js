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
