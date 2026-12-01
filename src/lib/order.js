// Newest first. `date` is day-only, so posts on the same day tie; the optional
// `published` time, when present, breaks the tie. Entries
// without one (everything before December 2026) sort after timed ones on
// their day, in the order they were loaded, as before.
export function newestFirst(a, b) {
  return (
    b.data.date.getTime() - a.data.date.getTime() ||
    (b.data.published?.getTime() ?? 0) - (a.data.published?.getTime() ?? 0)
  );
}

// The exact moment a post went out, when it has a `published` time; otherwise
// its day-only date. Feeds use this, so older entries stay exactly as they were.
export function publishedAt(entry) {
  return entry.data.published ?? entry.data.date;
}
