"use client";

import { useState } from "react";

/** Example questions and labels copied from the router prompt in app/services/query_router.py. */
const EXAMPLES: { q: string; route: "SQL" | "RAG" | "HYBRID" }[] = [
  { q: "How many orders were delivered?", route: "SQL" },
  { q: "Which product category has the most orders?", route: "SQL" },
  { q: "What is the company's return policy?", route: "RAG" },
  { q: "What does the shipping policy say?", route: "RAG" },
  { q: "Which product category has the most complaints and what does the company's customer policy say about complaints?", route: "HYBRID" },
];

const TABLES = [
  "olist_customers",
  "olist_geolocation",
  "olist_order_items",
  "olist_order_payments",
  "olist_order_reviews",
  "olist_orders",
  "olist_products",
  "olist_sellers",
  "olist_category_translation",
];

/** JavaScript port of validate_sql() from app/services/sql_validator.py. */
export function validateSql(query: string): { ok: true } | { ok: false; reason: string } {
  if (!query.trim()) return { ok: false, reason: "SQL query cannot be empty" };
  const q = query.trim();
  if (!/^(SELECT|WITH)\b/i.test(q)) return { ok: false, reason: "Only SELECT/WITH queries are allowed" };
  if (/\b(INSERT|UPDATE|DELETE|DROP|ALTER|CREATE|REPLACE|ATTACH|DETACH|PRAGMA)\b/i.test(q)) return { ok: false, reason: "Unsafe SQL operation detected" };
  if (q.replace(/;+\s*$/, "").includes(";")) return { ok: false, reason: "Multiple SQL statements are not allowed" };
  const ctes = new Set([...q.matchAll(/(?:WITH|,)\s*([A-Za-z_][A-Za-z0-9_]*)\s+AS\s*\(/gi)].map((m) => m[1].toLowerCase()));
  for (const m of q.matchAll(/\b(?:FROM|JOIN)\s+([A-Za-z_][A-Za-z0-9_]*)/gi)) {
    if (ctes.has(m[1].toLowerCase())) continue;
    if (!TABLES.includes(m[1])) return { ok: false, reason: `Unknown table referenced in SQL: ${m[1]}` };
  }
  return { ok: true };
}

const PATHS = {
  SQL: ["Generate SQL", "Validate", "Execute (read-only)"],
  RAG: ["Embed question", "FAISS top-k", "Ground answer"],
  HYBRID: ["SQL path", "RAG path", "Combine"],
};

export default function QueryRouterDemo() {
  const [sel, setSel] = useState(0);
  const [sql, setSql] = useState("SELECT order_status, COUNT(*) FROM olist_orders GROUP BY order_status");
  const ex = EXAMPLES[sel];
  const v = validateSql(sql);

  return (
    <div className="grid gap-12 lg:grid-cols-2">
      <div>
        <p className="label mb-3 text-graphite">1 · Pick a question</p>
        <ul className="space-y-1">
          {EXAMPLES.map((e, i) => (
            <li key={e.q}>
              <button
                type="button"
                aria-pressed={sel === i}
                onClick={() => setSel(i)}
                className={`w-full border-l-2 py-2 pl-4 text-left transition-colors ${sel === i ? "border-burgundy text-ink" : "border-ink/15 text-graphite hover:text-ink"}`}
              >
                {e.q}
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-8" aria-live="polite">
          <p className="label text-graphite">Router label</p>
          <p className="display mt-1 text-5xl text-burgundy">{ex.route}</p>
          <ol className="mt-5 flex flex-wrap items-center gap-2 text-sm">
            <li className="border border-ink px-3 py-1.5">Router</li>
            {PATHS[ex.route].map((s) => (
              <li key={s} className="flex items-center gap-2">
                <span aria-hidden="true">→</span>
                <span className="border border-ink/30 bg-paper px-3 py-1.5">{s}</span>
              </li>
            ))}
            <li className="flex items-center gap-2">
              <span aria-hidden="true">→</span>
              <span className="bg-ink px-3 py-1.5 text-ivory">Answer</span>
            </li>
          </ol>
        </div>
      </div>

      <div>
        <label htmlFor="sqlbox" className="label mb-3 block text-graphite">
          2 · Try the SQL guard (same rules as sql_validator.py)
        </label>
        <textarea
          id="sqlbox"
          value={sql}
          onChange={(e) => setSql(e.target.value)}
          rows={5}
          spellCheck={false}
          className="w-full resize-y border border-ink/25 bg-paper/60 p-4 font-mono text-sm focus:border-ink focus:outline-none"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          {["DELETE FROM olist_orders", "SELECT * FROM users", "SELECT 1; DROP TABLE olist_orders", "WITH t AS (SELECT * FROM olist_orders) SELECT COUNT(*) FROM t"].map((s) => (
            <button key={s} type="button" onClick={() => setSql(s)} className="label border border-ink/20 px-2 py-1 hover:border-ink">
              {s.length > 28 ? s.slice(0, 28) + "…" : s}
            </button>
          ))}
        </div>
        <p role="status" className={`mt-5 border-l-2 pl-4 ${v.ok ? "border-sage" : "border-burgundy"}`}>
          <span className="label block">{v.ok ? "Accepted" : "Rejected"}</span>
          <span className="text-sm text-graphite">{v.ok ? "Read-only query on known tables. It would be executed." : v.reason}</span>
        </p>
      </div>
    </div>
  );
}
