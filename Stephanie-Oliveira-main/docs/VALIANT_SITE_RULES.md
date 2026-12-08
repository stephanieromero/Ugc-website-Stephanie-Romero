# Valiant Admin Site Rules & Compatibility Guide

When modifying or extending this website in AI Studio, always preserve Valiant Admin compatibility by adhering to the following rules.

---

## 1. Core Architecture
- **Single Source of Truth**: All user-editable content is stored in `src/data/siteContent.json`.
- **Administrative Schema**: Content fields are defined in `src/data/adminSchema.json`.
- **Configuration Pointer**: Root `valiant.config.json` points to the content and schema files with `"connected": false` (until connected by Valiant Admin).
- **Public Rendering**: Public components import and read from `src/data/siteContent.json`. If Valiant Admin is offline or disconnected, the website continues to build, render, and function normally.

---

## 2. Schema Structure (`src/data/adminSchema.json`)
The admin schema MUST strictly follow this structure:

```json
{
  "version": 1,
  "sections": [
    {
      "id": "unique-section-id",
      "label": "Human Readable Label",
      "fields": [
        {
          "key": "fieldKey",
          "label": "Field Label",
          "type": "text"
        }
      ]
    }
  ]
}
```

### ⚠️ CRITICAL WARNING: `fields` Must ALWAYS Be an Array
- Every section MUST have a `"fields"` property, and it **MUST ALWAYS BE AN ARRAY (`[]`)**.
- **NEVER** use an object for `"fields"` under any circumstance.
- For repeating items (`type: "array"`), child item definitions inside `"fields"` must also be an array of field objects:
  ```json
  {
    "key": "items",
    "label": "Items List",
    "type": "array",
    "fields": [
      { "key": "id", "label": "ID", "type": "text" },
      { "key": "title", "label": "Title", "type": "text" }
    ]
  }
  ```

---

## 3. Supported Field Types
Use only these supported field types in `adminSchema.json`:
- `text` — Single-line string
- `textarea` — Multi-line text
- `richtext` — Rich text content
- `number` — Numeric value
- `url` — Valid URL
- `email` — Email address
- `image` — Image URL or asset path (handled centrally by Valiant)
- `boolean` — True/false flag
- `select` — Option selection
- `array` — Repeating items list (items must have stable, unique `id` values)

---

## 4. Content Mapping (`src/data/siteContent.json`)
- Every section `id` in `adminSchema.json` maps directly to a top-level key in `src/data/siteContent.json`.
- Every field `key` inside a section maps directly to the corresponding property on that section's object in `siteContent.json`.
- Do not invent fields in the schema that do not exist in `siteContent.json`.
- For repeating items, use arrays of objects and ensure each item has a stable, unique `id`.

---

## 5. Image Handling
- Store all editable image references as URLs or root-relative paths (`/images/...`) inside `siteContent.json`.
- In `adminSchema.json`, image fields must specify `"type": "image"`.
- Do NOT implement custom client-side upload widgets or APIs in this repository; image uploads are managed centrally by Valiant Admin.

---

## 6. Prohibited Implementations
Do NOT add any of the following to this site:
- Local admin panels or `/admin` routes
- In-site authentication or login screens
- GitHub PATs/tokens or GitHub App secrets
- Publishing APIs or upload server endpoints
- Local databases (SQLite, etc.) or per-site CMS environment variables
- `localStorage`/`sessionStorage` CMS persistence layers
