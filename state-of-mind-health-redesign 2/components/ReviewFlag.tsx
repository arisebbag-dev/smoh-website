/**
 * Editorial review notes are intentionally hidden from the public website.
 * Source content can continue to carry review metadata without exposing
 * internal drafting labels to visitors.
 */
export const SHOW_REVIEW_FLAGS = false;

export function ReviewFlag({ label = "Draft — provider review required" }: { label?: string }) {
  void label;
  return null;
}
