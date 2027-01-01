import { useState, useEffect, useCallback } from "react";
import { apiFetchArticles, apiCreateArticle, apiUpdateArticle, apiDeleteArticle, apiSeedArticles } from "@/api/journal";

const CATEGORIES = [
  "tea-ritual",
  "ingredients",
  "origins",
  "the-harvest-theory",
  "brewing",
];

const BLOCK_TYPES = ["lead", "p", "h2", "quote", "image", "fact", "list"];

const EMPTY_ARTICLE = {
  slug: "",
  category: "tea-ritual",
  title: "",
  date: new Date().toISOString().slice(0, 10),
  image: "",
  imageAlt: "",
  excerpt: "",
  seoDescription: "",
  featured: false,
  products: "",
  sources: [],
  body: [],
};

function emptyBlock(type) {
  switch (type) {
    case "list":
      return { type, items: [""] };
    case "image":
      return { type, src: "", alt: "", caption: "" };
    case "fact":
      return { type, label: "", text: "" };
    case "quote":
      return { type, text: "" };
    default:
      return { type, text: "" };
  }
}

const inputStyle = {
  width: "100%",
  padding: "8px 10px",
  border: "1px solid #ccc",
  borderRadius: 3,
  fontSize: 14,
  fontFamily: "inherit",
  boxSizing: "border-box",
};

const taStyle = { ...inputStyle, resize: "vertical", minHeight: 72 };

const btnSmall = {
  padding: "4px 10px",
  fontSize: 11,
  border: "1px solid #ccc",
  borderRadius: 3,
  background: "transparent",
  cursor: "pointer",
};

function Field({ label, hint, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label
        style={{
          display: "block",
          fontSize: 11,
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          color: "#555",
          marginBottom: 4,
        }}
      >
        {label}
        {hint && (
          <span
            style={{
              fontWeight: 400,
              textTransform: "none",
              letterSpacing: 0,
              marginLeft: 6,
              color: "#999",
            }}
          >
            {hint}
          </span>
        )}
      </label>
      {children}
    </div>
  );
}

function SourceEditor({ sources, onChange }) {
  const update = (idx, key, val) => {
    const next = sources.map((s, i) => (i === idx ? { ...s, [key]: val } : s));
    onChange(next);
  };
  const add = () => onChange([...sources, { label: "", url: "" }]);
  const remove = (idx) => onChange(sources.filter((_, i) => i !== idx));

  return (
    <div>
      {sources.map((s, i) => (
        <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6, alignItems: "center" }}>
          <input
            style={{ ...inputStyle, flex: 1 }}
            placeholder="Label"
            value={s.label}
            onChange={(e) => update(i, "label", e.target.value)}
          />
          <input
            style={{ ...inputStyle, flex: 2 }}
            placeholder="URL"
            value={s.url}
            onChange={(e) => update(i, "url", e.target.value)}
          />
          <button type="button" onClick={() => remove(i)} style={{ ...btnSmall, color: "#c0392b", borderColor: "#c0392b" }}>
            ✕
          </button>
        </div>
      ))}
      <button type="button" onClick={add} style={{ ...btnSmall, color: "#5A5C37", borderColor: "#5A5C37" }}>
        + Add source
      </button>
    </div>
  );
}

function BlockEditor({ block, onChange, onRemove, onMoveUp, onMoveDown, isFirst, isLast }) {
  const set = (key, val) => onChange({ ...block, [key]: val });

  const typeLabel = {
    lead: "Lead paragraph",
    p: "Paragraph",
    h2: "Heading (H2)",
    quote: "Quote",
    image: "Image",
    fact: "Fact box",
    list: "List",
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: 4,
        padding: 16,
        marginBottom: 10,
        background: "#fafaf8",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <span style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#5A5C37" }}>
          {typeLabel[block.type] || block.type}
        </span>
        <div style={{ display: "flex", gap: 4 }}>
          {!isFirst && (
            <button type="button" onClick={onMoveUp} style={btnSmall}>↑</button>
          )}
          {!isLast && (
            <button type="button" onClick={onMoveDown} style={btnSmall}>↓</button>
          )}
          <button type="button" onClick={onRemove} style={{ ...btnSmall, color: "#c0392b", borderColor: "#c0392b" }}>
            Remove
          </button>
        </div>
      </div>

      {(block.type === "lead" || block.type === "p" || block.type === "h2" || block.type === "quote") && (
        <textarea
          style={taStyle}
          placeholder="Text content…"
          value={block.text || ""}
          onChange={(e) => set("text", e.target.value)}
        />
      )}

      {block.type === "image" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <input style={inputStyle} placeholder="Image src" value={block.src || ""} onChange={(e) => set("src", e.target.value)} />
          <input style={inputStyle} placeholder="Alt text" value={block.alt || ""} onChange={(e) => set("alt", e.target.value)} />
          <div style={{ gridColumn: "1 / -1" }}>
            <input style={inputStyle} placeholder="Caption (optional)" value={block.caption || ""} onChange={(e) => set("caption", e.target.value)} />
          </div>
        </div>
      )}

      {block.type === "fact" && (
        <>
          <input style={{ ...inputStyle, marginBottom: 6 }} placeholder="Label (e.g. Did you know?)" value={block.label || ""} onChange={(e) => set("label", e.target.value)} />
          <textarea style={taStyle} placeholder="Fact text…" value={block.text || ""} onChange={(e) => set("text", e.target.value)} />
        </>
      )}

      {block.type === "list" && (
        <div>
          {(block.items || []).map((item, i) => (
            <div key={i} style={{ display: "flex", gap: 6, marginBottom: 4 }}>
              <input
                style={{ ...inputStyle, flex: 1 }}
                placeholder={`Item ${i + 1}`}
                value={item}
                onChange={(e) => {
                  const next = [...block.items];
                  next[i] = e.target.value;
                  set("items", next);
                }}
              />
              <button
                type="button"
                onClick={() => set("items", block.items.filter((_, j) => j !== i))}
                style={{ ...btnSmall, color: "#c0392b", borderColor: "#c0392b" }}
              >
                ✕
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => set("items", [...(block.items || []), ""])}
            style={{ ...btnSmall, color: "#5A5C37", borderColor: "#5A5C37", marginTop: 4 }}
          >
            + Add item
          </button>
        </div>
      )}
    </div>
  );
}

function ArticleForm({ initial, onSave, onCancel, saving }) {
  const [form, setForm] = useState(initial);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const setBool = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.checked }));

  const updateBlock = (idx, block) =>
    setForm((f) => ({ ...f, body: f.body.map((b, i) => (i === idx ? block : b)) }));
  const removeBlock = (idx) =>
    setForm((f) => ({ ...f, body: f.body.filter((_, i) => i !== idx) }));
  const moveBlock = (idx, dir) =>
    setForm((f) => {
      const body = [...f.body];
      const target = idx + dir;
      if (target < 0 || target >= body.length) return f;
      [body[idx], body[target]] = [body[target], body[idx]];
      return { ...f, body };
    });
  const addBlock = (type) =>
    setForm((f) => ({ ...f, body: [...f.body, emptyBlock(type)] }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const products = form.products
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    onSave({ ...form, products });
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 24px" }}>
      <Field label="Slug" hint="url-safe, e.g. why-silver-needle">
        <input style={inputStyle} value={form.slug} onChange={set("slug")} required pattern="[a-z0-9-]+" />
      </Field>
      <Field label="Category">
        <select style={inputStyle} value={form.category} onChange={set("category")}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </Field>
      <div style={{ gridColumn: "1 / -1" }}>
        <Field label="Title">
          <input style={inputStyle} value={form.title} onChange={set("title")} required />
        </Field>
      </div>
      <Field label="Date" hint="YYYY-MM-DD">
        <input style={inputStyle} type="date" value={form.date} onChange={set("date")} required />
      </Field>
      <Field label="Featured">
        <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, cursor: "pointer" }}>
          <input type="checkbox" checked={form.featured} onChange={setBool("featured")} />
          Show as featured article
        </label>
      </Field>
      <div style={{ gridColumn: "1 / -1" }}>
        <Field label="Hero image path" hint="e.g. /images/journal/my-article.jpg">
          <input style={inputStyle} value={form.image} onChange={set("image")} />
        </Field>
      </div>
      <Field label="Image alt text">
        <input style={inputStyle} value={form.imageAlt} onChange={set("imageAlt")} />
      </Field>
      <Field label="Linked products" hint="comma-separated slugs">
        <input style={inputStyle} value={form.products} onChange={set("products")} placeholder="blue-moon-blue-pea-spiced-tea, lean-ritual" />
      </Field>
      <div style={{ gridColumn: "1 / -1" }}>
        <Field label="Excerpt" hint="short summary for cards">
          <textarea style={taStyle} value={form.excerpt} onChange={set("excerpt")} />
        </Field>
      </div>
      <div style={{ gridColumn: "1 / -1" }}>
        <Field label="SEO description" hint="optional, falls back to excerpt">
          <textarea style={{ ...taStyle, minHeight: 56 }} value={form.seoDescription} onChange={set("seoDescription")} />
        </Field>
      </div>

      {/* Body blocks editor */}
      <div style={{ gridColumn: "1 / -1", marginTop: 8, marginBottom: 14 }}>
        <label
          style={{
            display: "block",
            fontSize: 11,
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "#555",
            marginBottom: 10,
          }}
        >
          Article body
        </label>
        {form.body.map((block, i) => (
          <BlockEditor
            key={i}
            block={block}
            onChange={(b) => updateBlock(i, b)}
            onRemove={() => removeBlock(i)}
            onMoveUp={() => moveBlock(i, -1)}
            onMoveDown={() => moveBlock(i, 1)}
            isFirst={i === 0}
            isLast={i === form.body.length - 1}
          />
        ))}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 6 }}>
          {BLOCK_TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => addBlock(t)}
              style={{
                ...btnSmall,
                color: "#5A5C37",
                borderColor: "#5A5C37",
                fontSize: 12,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              + {t}
            </button>
          ))}
        </div>
      </div>

      {/* Sources editor */}
      <div style={{ gridColumn: "1 / -1", marginBottom: 14 }}>
        <Field label="Sources & further reading">
          <SourceEditor sources={form.sources} onChange={(s) => setForm((f) => ({ ...f, sources: s }))} />
        </Field>
      </div>

      <div style={{ gridColumn: "1 / -1", display: "flex", gap: 10, marginTop: 8 }}>
        <button
          type="submit"
          disabled={saving}
          style={{
            padding: "9px 22px",
            background: "#242716",
            color: "#fff",
            border: "none",
            borderRadius: 3,
            cursor: saving ? "not-allowed" : "pointer",
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          {saving ? "Saving…" : "Save Article"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          style={{
            padding: "9px 22px",
            background: "transparent",
            color: "#555",
            border: "1px solid #ccc",
            borderRadius: 3,
            cursor: "pointer",
            fontSize: 13,
          }}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

function toFormData(a) {
  return {
    ...a,
    products: (a.products || []).join(", "),
    sources: a.sources || [],
    body: a.body || [],
    seoDescription: a.seoDescription || "",
    imageAlt: a.imageAlt || "",
  };
}

export default function AdminJournal() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mode, setMode] = useState(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);

  const load = useCallback(() => {
    setLoading(true);
    apiFetchArticles()
      .then((data) => { setArticles(data); setLoading(false); })
      .catch(() => { setError("Could not load articles from the API. Is the backend running?"); setLoading(false); });
  }, []);

  useEffect(() => { load(); }, [load]);

  const flash = (text, isError = false) => {
    setMsg({ text, isError });
    setTimeout(() => setMsg(null), 4000);
  };

  const handleSeed = async () => {
    setSaving(true);
    try {
      const res = await apiSeedArticles();
      flash(res.message);
      load();
    } catch {
      flash("Seed failed.", true);
    }
    setSaving(false);
  };

  const handleSave = async (data) => {
    setSaving(true);
    try {
      if (mode === "add") {
        await apiCreateArticle(data);
        flash(`"${data.title}" added.`);
      } else {
        await apiUpdateArticle(mode.article.slug, data);
        flash(`"${data.title}" updated.`);
      }
      setMode(null);
      load();
    } catch (e) {
      flash(e?.detail || "Save failed.", true);
    }
    setSaving(false);
  };

  const handleDelete = async (slug, title) => {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    try {
      await apiDeleteArticle(slug);
      flash(`"${title}" deleted.`);
      load();
    } catch {
      flash("Delete failed.", true);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f7f6f2", fontFamily: "system-ui, sans-serif", padding: "140px 24px 40px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28, flexWrap: "wrap", gap: 12 }}>
          <div>
            <p style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.2em", color: "#888", margin: 0 }}>Admin  - Staging only</p>
            <h1 style={{ fontSize: 26, fontWeight: 300, color: "#242716", margin: "4px 0 0" }}>Journal Manager</h1>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <a href="/admin/products" style={{ padding: "8px 18px", background: "transparent", color: "#5A5C37", border: "1px solid #5A5C37", borderRadius: 3, textDecoration: "none", fontSize: 13 }}>
              Products
            </a>
            {articles.length === 0 && !loading && (
              <button onClick={handleSeed} disabled={saving} style={{ padding: "8px 18px", background: "#5A5C37", color: "#fff", border: "none", borderRadius: 3, cursor: "pointer", fontSize: 13 }}>
                Seed from defaults
              </button>
            )}
            <button
              onClick={() => setMode("add")}
              style={{ padding: "8px 18px", background: "#242716", color: "#fff", border: "none", borderRadius: 3, cursor: "pointer", fontSize: 13, fontWeight: 600 }}
            >
              + Add article
            </button>
          </div>
        </div>

        {msg && (
          <div style={{ padding: "10px 16px", marginBottom: 20, borderRadius: 3, background: msg.isError ? "#fde8e8" : "#e8f5e9", color: msg.isError ? "#b71c1c" : "#1b5e20", fontSize: 13 }}>
            {msg.text}
          </div>
        )}

        {mode && (
          <div style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 4, padding: 28, marginBottom: 28 }}>
            <h2 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 600, color: "#242716" }}>
              {mode === "add" ? "Add new article" : `Edit  - ${mode.article.title}`}
            </h2>
            <ArticleForm
              initial={mode === "add" ? EMPTY_ARTICLE : toFormData(mode.article)}
              onSave={handleSave}
              onCancel={() => setMode(null)}
              saving={saving}
            />
          </div>
        )}

        {loading ? (
          <p style={{ color: "#888", fontSize: 14 }}>Loading…</p>
        ) : error ? (
          <div style={{ padding: 20, background: "#fde8e8", borderRadius: 4, color: "#b71c1c", fontSize: 14 }}>{error}</div>
        ) : articles.length === 0 ? (
          <div style={{ padding: 40, textAlign: "center", background: "#fff", borderRadius: 4, border: "1px solid #eee" }}>
            <p style={{ color: "#888", fontSize: 14, margin: 0 }}>No articles in the database yet.</p>
            <p style={{ color: "#aaa", fontSize: 13, margin: "6px 0 0" }}>Click "+ Add article" to create your first journal post.</p>
          </div>
        ) : (
          <div style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 4, overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "#f0efe9" }}>
                  {["Title", "Category", "Date", "Featured", ""].map((h, i) => (
                    <th key={i} style={{ padding: "10px 14px", textAlign: "left", fontWeight: 600, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "#555", borderBottom: "1px solid #ddd" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {articles.map((a, i) => (
                  <tr key={a.slug} style={{ borderBottom: "1px solid #eee", background: i % 2 === 0 ? "#fff" : "#fafaf8" }}>
                    <td style={{ padding: "10px 14px" }}>
                      <strong style={{ color: "#242716" }}>{a.title}</strong>
                      <div style={{ color: "#888", fontSize: 12, marginTop: 2 }}>/journal/{a.slug}</div>
                    </td>
                    <td style={{ padding: "10px 14px", color: "#555" }}>{a.category}</td>
                    <td style={{ padding: "10px 14px", color: "#555" }}>{a.date}</td>
                    <td style={{ padding: "10px 14px", color: "#555" }}>{a.featured ? "★" : " -"}</td>
                    <td style={{ padding: "10px 14px", whiteSpace: "nowrap" }}>
                      <button onClick={() => setMode({ type: "edit", article: a })} style={{ padding: "5px 12px", marginRight: 6, background: "transparent", border: "1px solid #5A5C37", color: "#5A5C37", borderRadius: 3, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>
                        Edit
                      </button>
                      <button onClick={() => handleDelete(a.slug, a.title)} style={{ padding: "5px 12px", background: "transparent", border: "1px solid #c0392b", color: "#c0392b", borderRadius: 3, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ padding: "10px 14px", background: "#f7f6f2", borderTop: "1px solid #eee", fontSize: 12, color: "#999" }}>
              {articles.length} article{articles.length !== 1 ? "s" : ""}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
