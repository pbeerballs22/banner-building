# 🏗 Banner Builder — Internal Self-Service Tool

A browser-based tool for ops/support teams to create, configure, and export admin page banners without engineering involvement.

## Features

- **Visual banner editor** with live preview inside a simulated admin page
- **Hyperlinked KB articles** — add link text + URL that renders inline
- **Collapsible banners** — optional hide/show toggle for end users
- **Targeting rules** — multi-select dropdowns for Retailer, Zone, Order Type, and Restricted Items
- **Theme presets** — Info, Warning, Critical, Success, Maintenance, New Feature
- **Full style control** — custom colors, font size, border accent placement
- **Export** — copy-paste HTML snippet or JSON config with targeting rules included

## Quick Start

```bash
npm install
npm run dev
```

Opens at `http://localhost:3000`.

## Build for Production

```bash
npm run build
```

Output goes to `dist/`. Deploy anywhere that serves static files.

## Customizing Targeting Data

The placeholder targeting options live in `src/BannerBuilder.jsx` in the `TARGETING_FIELDS` array near the top of the file. Each field looks like:

```js
{
  key: "retailer_id",        // key used in the JSON export
  label: "Retailer",         // display label in the UI
  icon: "🏪",                // emoji shown next to the label
  options: [
    { value: "ret_001", label: "Retailer Alpha" },
    { value: "ret_002", label: "Retailer Bravo" },
    // ... add your real retailer IDs and names here
  ],
},
```

Replace the `options` arrays with your actual data. The `value` field should match whatever ID your backend expects (e.g., the actual `retailer_id` from your database).

### Loading options dynamically (future enhancement)

If you want to pull options from an internal API instead of hardcoding:

```js
// In BannerBuilder.jsx, add a useEffect to fetch on mount:
const [targetingFields, setTargetingFields] = useState(TARGETING_FIELDS);

useEffect(() => {
  fetch('/api/internal/banner-targeting-options')
    .then(res => res.json())
    .then(data => setTargetingFields(data));
}, []);
```

## How Your Team Uses It

1. **Content tab** — Write banner message, set KB link text + URL
2. **Targeting tab** — Select which retailers, zones, order types, and restricted items the banner applies to
3. **Style tab** — Pick a theme or customize colors
4. **Export tab** — Copy the HTML or JSON output and ship it

## Project Structure

```
banner-builder/
├── index.html              # Entry point
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx            # React mount
    └── BannerBuilder.jsx   # All components (single-file)
```
