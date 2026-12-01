// A post's `date` is a day. `published`, when a post has it, is the moment
// it went out, so it orders posts on the same day and dates them in the feed.

// The moment to show for a post: when it went out, or else its day.
export function publishedMoment(entry) {
  return entry.data.published ?? entry.data.date;
}

// Newest first: by day, then by when each went out. Posts without a time
// (everything older) sort after timed ones on their day, in load order.
export function newestFirst(a, b) {
  return (
    b.data.date.getTime() - a.data.date.getTime() ||
    (b.data.published?.getTime() ?? 0) - (a.data.published?.getTime() ?? 0)
  );
}
