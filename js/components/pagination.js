// components/pagination.js — Prompt 2 pagination. Pure function, no state.
// Usage: pagination({ page: 1, totalPages: 5, baseUrl: "rent.html", params: { state: "Lagos" } })
export function pagination({
  page = 1,
  totalPages = 1,
  baseUrl = "rent.html",
  params = {},
} = {}) {
  if (totalPages <= 1) return "";
  const qs = (p) => {
    const sp = new URLSearchParams(params);
    sp.set("page", String(p));
    return `${baseUrl}?${sp.toString()}`;
  };
  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - page) <= 1) pages.push(i);
    else if (pages[pages.length - 1] !== "…") pages.push("…");
  }
  return `<nav class="pagination" aria-label="Pagination">
    <button ${page <= 1 ? "disabled" : ""} onclick="location.href='${qs(page - 1)}'" aria-label="Previous page">\u2190 Prev</button>
    ${pages.map((p) => (p === "…" ? `<span aria-hidden="true">\u2026</span>` : `<a href="${qs(p)}" ${p === page ? 'aria-current="page" class="active"' : ""}>${p}</a>`)).join("")}
    <button ${page >= totalPages ? "disabled" : ""} onclick="location.href='${qs(page + 1)}'" aria-label="Next page">Next \u2192</button>
  </nav>`;
}
export function paginate(items, page = 1, perPage = 9) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * perPage;
  return {
    pageItems: items.slice(start, start + perPage),
    page: safePage,
    totalPages,
    total: items.length,
  };
}
