/**
 * Converts a string into a URL-safe slug.
 * "Dried Mango Slices" → "dried-mango-slices"
 */
export const generateSlug = (text) =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
    .replace(/^-+|-+$/g, "");

/**
 * Basic input sanitizer — strips HTML tags.
 */
export const sanitize = (input) => {
  if (typeof input !== "string") return input;
  return input.replace(/<[^>]*>/g, "").trim();
};
