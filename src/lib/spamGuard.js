export const HONEYPOT_FIELD = "company_website";

const MIN_FILL_MS = 2500;
const URL_PATTERN = /(?:https?:\/\/|www\.)[^\s]+/gi;

const SPAM_PATTERNS = [
  /\b(viagra|cialis|casino|poker|lottery|bitcoin|crypto|forex|nft)\b/i,
  /\b(seo|backlinks?|guest\s*posts?|link\s*building)\b/i,
  /\b(payday\s*loans?|weight\s*loss|replica\s*watches?)\b/i,
  /\b(rank(?:ing)?\s+(?:your|on)\s+google|increase\s+your\s+(?:sales|traffic|ranking))\b/i,
];

export function getSpamDecision({ honeypot, startedAt, text }) {
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return "bot";
  }

  if (!startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return "bot";
  }

  const value = text || "";
  const urls = value.match(URL_PATTERN) || [];
  if (urls.length >= 2) {
    return "spam";
  }

  if (SPAM_PATTERNS.some((pattern) => pattern.test(value))) {
    return "spam";
  }

  return "ok";
}
