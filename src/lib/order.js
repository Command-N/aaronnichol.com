// Newest first. Posts on the same day share a date (Writer writes the day
// only), so the time each went out, `published`, breaks the tie. Entries
// without one (everything before December 2026) sort after timed ones on
// their day, in the order they were loaded, as before.
export function newestFirst(a, b) {
  return (
    b.data.date.getTime() - a.data.date.getTime() ||
    (b.data.published?.getTime() ?? 0) - (a.data.published?.getTime() ?? 0)
  );
}
