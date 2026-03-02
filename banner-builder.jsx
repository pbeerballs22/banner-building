import { useState, useCallback } from "react";

const PRESET_THEMES = [
  { name: "Info", bg: "#1e40af", text: "#ffffff", accent: "#93c5fd", icon: "ℹ️" },
  { name: "Warning", bg: "#b45309", text: "#ffffff", accent: "#fcd34d", icon: "⚠️" },
  { name: "Critical", bg: "#dc2626", text: "#ffffff", accent: "#fca5a5", icon: "🚨" },
  { name: "Success", bg: "#15803d", text: "#ffffff", accent: "#86efac", icon: "✅" },
  { name: "Maintenance", bg: "#6b21a8", text: "#ffffff", accent: "#d8b4fe", icon: "🔧" },
  { name: "New Feature", bg: "#0f766e", text: "#ffffff", accent: "#5eead4", icon: "✨" },
];

// ── Placeholder data — swap these arrays with real values from your DB ──
const TARGETING_FIELDS = [
  {
    key: "retailer_id",
    label: "Retailer",
    icon: "🏪",
    options: [
      { value: "ret_001", label: "Retailer Alpha" },
      { value: "ret_002", label: "Retailer Bravo" },
      { value: "ret_003", label: "Retailer Charlie" },
      { value: "ret_004", label: "Retailer Delta" },
      { value: "ret_005", label: "Retailer Echo" },
      { value: "ret_006", label: "Retailer Foxtrot" },
    ],
  },
  {
    key: "zone_id",
    label: "Zone",
    icon: "📍",
    options: [
      { value: "zone_west", label: "West" },
      { value: "zone_east", label: "East" },
      { value: "zone_central", label: "Central" },
      { value: "zone_south", label: "South" },
      { value: "zone_northeast", label: "Northeast" },
    ],
  },
  {
    key: "order_type",
    label: "Order Type",
    icon: "📦",
    options: [
      { value: "delivery", label: "Delivery" },
      { value: "pickup", label: "Pickup" },
      { value: "catering", label: "Catering" },
      { value: "express", label: "Express" },
      { value: "scheduled", label: "Scheduled" },
    ],
  },
  {
    key: "restricted_items",
    label: "Restricted Items",
    icon: "🚫",
    options: [
      { value: "alcohol", label: "Alcohol" },
      { value: "tobacco", label: "Tobacco" },
      { value: "pharmacy", label: "Pharmacy / Rx" },
      { value: "hazmat", label: "Hazardous Materials" },
      { value: "age_restricted", label: "Age-Restricted" },
      { value: "high_value", label: "High Value Items" },
    ],
  },
];
// ── End placeholder data ──

const DEFAULT_BANNER = {
  text: "We've updated our refund policy. Please review the new guidelines before processing requests.",
  linkText: "View KB Article →",
  linkUrl: "https://support.example.com/kb/refund-policy",
  bgColor: "#1e40af",
  textColor: "#ffffff",
  accentColor: "#93c5fd",
  icon: "ℹ️",
  collapsible: true,
  showIcon: true,
  fontSize: "14",
  borderStyle: "left",
};

const DEFAULT_TARGETING = {
  retailer_id: [],
  zone_id: [],
  order_type: [],
  restricted_items: [],
};

/* ── Multi-select dropdown component ── */
function MultiSelect({ field, selected, onChange }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = field.options.filter((o) =>
    o.label.toLowerCase().includes(search.toLowerCase())
  );

  const toggle = (value) => {
    onChange(
      selected.includes(value)
        ? selected.filter((v) => v !== value)
        : [...selected, value]
    );
  };

  const selectedLabels = field.options
    .filter((o) => selected.includes(o.value))
    .map((o) => o.label);

  return (
    <div style={{ position: "relative", marginBottom: "16px" }}>
      <label
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          fontSize: "12px",
          fontWeight: 600,
          color: "#94a3b8",
          marginBottom: "6px",
          textTransform: "uppercase",
          letterSpacing: "0.5px",
        }}
      >
        <span>{field.icon}</span>
        {field.label}
        {selected.length === 0 && (
          <span
            style={{
              color: "#f87171",
              fontSize: "10px",
              fontWeight: 700,
              background: "#451a1a",
              padding: "1px 6px",
              borderRadius: "4px",
              marginLeft: "4px",
            }}
          >
            REQUIRED
          </span>
        )}
      </label>

      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          padding: "10px 12px",
          borderRadius: "8px",
          border: `1px solid ${selected.length === 0 ? "#5a2a2a" : "#2a3441"}`,
          background: "#0f1923",
          color: selected.length > 0 ? "#e2e8f0" : "#64748b",
          fontSize: "14px",
          fontFamily: "inherit",
          cursor: "pointer",
          textAlign: "left",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          transition: "border-color 0.15s",
        }}
      >
        <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }}>
          {selected.length === 0 ? `Select ${field.label.toLowerCase()}...` : selectedLabels.join(", ")}
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: "6px", flexShrink: 0 }}>
          {selected.length > 0 && (
            <span style={{ background: "#334155", color: "#93c5fd", fontSize: "11px", fontWeight: 700, padding: "2px 7px", borderRadius: "10px" }}>
              {selected.length}
            </span>
          )}
          <span style={{ fontSize: "10px", color: "#64748b" }}>{open ? "▲" : "▼"}</span>
        </span>
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            zIndex: 50,
            marginTop: "4px",
            background: "#141e2b",
            border: "1px solid #2a3441",
            borderRadius: "8px",
            boxShadow: "0 12px 32px rgba(0,0,0,0.5)",
            overflow: "hidden",
          }}
        >
          {field.options.length > 4 && (
            <div style={{ padding: "8px 8px 4px" }}>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={`Search ${field.label.toLowerCase()}...`}
                autoFocus
                style={{
                  width: "100%",
                  padding: "8px 10px",
                  borderRadius: "6px",
                  border: "1px solid #2a3441",
                  background: "#0f1923",
                  color: "#e2e8f0",
                  fontSize: "13px",
                  fontFamily: "inherit",
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />
            </div>
          )}
          <div style={{ display: "flex", gap: "4px", padding: "6px 8px", borderBottom: "1px solid #1e293b" }}>
            <button
              onClick={() => onChange(field.options.map((o) => o.value))}
              style={{ flex: 1, padding: "5px", background: "#1e293b", border: "none", borderRadius: "4px", color: "#93c5fd", fontSize: "11px", fontWeight: 600, cursor: "pointer" }}
            >
              Select All
            </button>
            <button
              onClick={() => onChange([])}
              style={{ flex: 1, padding: "5px", background: "#1e293b", border: "none", borderRadius: "4px", color: "#f87171", fontSize: "11px", fontWeight: 600, cursor: "pointer" }}
            >
              Clear All
            </button>
          </div>
          <div style={{ maxHeight: "200px", overflowY: "auto" }}>
            {filtered.map((option) => {
              const isSelected = selected.includes(option.value);
              return (
                <div
                  key={option.value}
                  onClick={() => toggle(option.value)}
                  style={{
                    padding: "9px 12px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    background: isSelected ? "#1a2a3d" : "transparent",
                    transition: "background 0.1s",
                  }}
                  onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.background = "#1a2332"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = isSelected ? "#1a2a3d" : "transparent"; }}
                >
                  <div
                    style={{
                      width: "18px",
                      height: "18px",
                      borderRadius: "4px",
                      border: `2px solid ${isSelected ? "#3b82f6" : "#475569"}`,
                      background: isSelected ? "#3b82f6" : "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "11px",
                      color: "#fff",
                      flexShrink: 0,
                      transition: "all 0.15s",
                    }}
                  >
                    {isSelected && "✓"}
                  </div>
                  <span style={{ fontSize: "13px", color: "#e2e8f0" }}>{option.label}</span>
                  <span style={{ fontSize: "11px", color: "#475569", fontFamily: "monospace", marginLeft: "auto" }}>
                    {option.value}
                  </span>
                </div>
              );
            })}
            {filtered.length === 0 && (
              <div style={{ padding: "16px", textAlign: "center", color: "#475569", fontSize: "13px" }}>No matches found</div>
            )}
          </div>
          <div style={{ padding: "6px 8px", borderTop: "1px solid #1e293b" }}>
            <button
              onClick={() => { setOpen(false); setSearch(""); }}
              style={{ width: "100%", padding: "7px", background: "#334155", border: "none", borderRadius: "6px", color: "#e2e8f0", fontSize: "13px", fontWeight: 600, cursor: "pointer" }}
            >
              Done
            </button>
          </div>
        </div>
      )}

      {selected.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "8px" }}>
          {field.options
            .filter((o) => selected.includes(o.value))
            .map((o) => (
              <span
                key={o.value}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "4px 10px",
                  background: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "6px",
                  fontSize: "12px",
                  color: "#cbd5e1",
                }}
              >
                {o.label}
                <span
                  onClick={() => toggle(o.value)}
                  style={{ cursor: "pointer", color: "#64748b", fontWeight: 700, fontSize: "14px", lineHeight: 1 }}
                >
                  ×
                </span>
              </span>
            ))}
        </div>
      )}
    </div>
  );
}

/* ── Banner Preview ── */
function BannerPreview({ config, collapsed, onToggle }) {
  const borderStyles = {
    left: { borderLeft: `4px solid ${config.accentColor}` },
    bottom: { borderBottom: `3px solid ${config.accentColor}` },
    top: { borderTop: `3px solid ${config.accentColor}` },
    none: {},
    full: { border: `2px solid ${config.accentColor}` },
  };

  return (
    <div
      style={{
        background: config.bgColor,
        color: config.textColor,
        padding: collapsed ? "10px 20px" : "14px 20px",
        fontSize: `${config.fontSize}px`,
        lineHeight: "1.5",
        position: "relative",
        transition: "all 0.25s ease",
        ...borderStyles[config.borderStyle],
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px", maxWidth: "1200px", margin: "0 auto" }}>
        {config.showIcon && <span style={{ fontSize: "18px", flexShrink: 0 }}>{config.icon}</span>}
        <div style={{ flex: 1, display: collapsed ? "none" : "block" }}>
          <span>{config.text}</span>
          {config.linkUrl && config.linkText && (
            <>
              {" "}
              <a
                href={config.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: config.accentColor, textDecoration: "underline", fontWeight: 600, textUnderlineOffset: "2px" }}
              >
                {config.linkText}
              </a>
            </>
          )}
        </div>
        {collapsed && (
          <div style={{ flex: 1, opacity: 0.8, fontSize: `${Math.max(12, config.fontSize - 2)}px` }}>
            Banner collapsed — click to expand
          </div>
        )}
        {config.collapsible && (
          <button
            onClick={onToggle}
            style={{
              background: "none",
              border: `1px solid ${config.accentColor}40`,
              color: config.textColor,
              cursor: "pointer",
              padding: "2px 8px",
              borderRadius: "4px",
              fontSize: "12px",
              opacity: 0.8,
              flexShrink: 0,
              transition: "opacity 0.15s",
            }}
            onMouseEnter={(e) => (e.target.style.opacity = "1")}
            onMouseLeave={(e) => (e.target.style.opacity = "0.8")}
          >
            {collapsed ? "▼ Show" : "▲ Hide"}
          </button>
        )}
      </div>
    </div>
  );
}

/* ── Code Output ── */
function CodeOutput({ config, targeting }) {
  const [copied, setCopied] = useState(false);
  const [format, setFormat] = useState("html");

  const targetingComment = () => {
    const rules = TARGETING_FIELDS.map((f) => {
      const vals = targeting[f.key];
      return vals.length > 0 ? `  ${f.key}: [${vals.join(", ")}]` : null;
    }).filter(Boolean).join("\n");
    return rules ? `\n<!-- Targeting Rules:\n${rules}\n-->` : "";
  };

  const generateHTML = () => {
    const collapsibleAttrs = config.collapsible ? `\n  data-collapsible="true" data-collapsed="false"` : "";
    const collapsibleBtn = config.collapsible
      ? `\n    <button class="banner-toggle" onclick="this.closest('.admin-banner').classList.toggle('collapsed')" aria-label="Toggle banner">▲ Hide</button>`
      : "";
    const iconHtml = config.showIcon ? `\n    <span class="banner-icon">${config.icon}</span>` : "";

    return `${targetingComment()}
<!-- Admin Banner -->
<div class="admin-banner"${collapsibleAttrs}
  style="background:${config.bgColor}; color:${config.textColor}; padding:14px 20px; font-size:${config.fontSize}px; line-height:1.5;${config.borderStyle === "left" ? ` border-left:4px solid ${config.accentColor};` : config.borderStyle === "bottom" ? ` border-bottom:3px solid ${config.accentColor};` : config.borderStyle === "top" ? ` border-top:3px solid ${config.accentColor};` : config.borderStyle === "full" ? ` border:2px solid ${config.accentColor};` : ""}">
  <div style="display:flex; align-items:center; gap:12px; max-width:1200px; margin:0 auto;">${iconHtml}
    <div class="banner-content" style="flex:1;">
      <span>${config.text}</span>${config.linkUrl && config.linkText ? `
      <a href="${config.linkUrl}" target="_blank" rel="noopener noreferrer"
        style="color:${config.accentColor}; text-decoration:underline; font-weight:600; text-underline-offset:2px;">
        ${config.linkText}
      </a>` : ""}
    </div>${collapsibleBtn}
  </div>
</div>${config.collapsible ? `

<style>
.admin-banner.collapsed .banner-content { display: none; }
.admin-banner .banner-toggle {
  background: none; border: 1px solid ${config.accentColor}40; color: ${config.textColor};
  cursor: pointer; padding: 2px 8px; border-radius: 4px; font-size: 12px; opacity: 0.8;
}
.admin-banner .banner-toggle:hover { opacity: 1; }
</style>` : ""}`;
  };

  const generateJSON = () => {
    return JSON.stringify(
      {
        type: "banner",
        text: config.text,
        link: { text: config.linkText, url: config.linkUrl },
        style: {
          backgroundColor: config.bgColor,
          textColor: config.textColor,
          accentColor: config.accentColor,
          fontSize: `${config.fontSize}px`,
          borderStyle: config.borderStyle,
        },
        icon: config.showIcon ? config.icon : null,
        collapsible: config.collapsible,
        targeting: {
          retailer_id: targeting.retailer_id,
          zone_id: targeting.zone_id,
          order_type: targeting.order_type,
          restricted_items: targeting.restricted_items,
        },
        active: true,
        createdAt: new Date().toISOString(),
      },
      null,
      2
    );
  };

  const output = format === "html" ? generateHTML() : generateJSON();

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(output).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [output]);

  return (
    <div>
      <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
        {["html", "json"].map((f) => (
          <button
            key={f}
            onClick={() => setFormat(f)}
            style={{
              padding: "6px 16px",
              borderRadius: "6px",
              border: "none",
              background: format === f ? "#334155" : "#1e293b",
              color: format === f ? "#e2e8f0" : "#64748b",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            {f}
          </button>
        ))}
      </div>
      <div style={{ position: "relative" }}>
        <pre
          style={{
            background: "#0f172a",
            border: "1px solid #1e293b",
            borderRadius: "8px",
            padding: "16px",
            fontSize: "12px",
            lineHeight: "1.6",
            color: "#94a3b8",
            overflowX: "auto",
            maxHeight: "300px",
            margin: 0,
            fontFamily: "'SF Mono', 'Fira Code', 'JetBrains Mono', monospace",
          }}
        >
          {output}
        </pre>
        <button
          onClick={handleCopy}
          style={{
            position: "absolute",
            top: "8px",
            right: "8px",
            padding: "6px 12px",
            borderRadius: "6px",
            border: "none",
            background: copied ? "#15803d" : "#334155",
            color: "#e2e8f0",
            cursor: "pointer",
            fontSize: "12px",
            fontWeight: 600,
            transition: "all 0.2s",
          }}
        >
          {copied ? "✓ Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}

/* ── Validation summary ── */
function ValidationSummary({ targeting }) {
  const missing = TARGETING_FIELDS.filter((f) => targeting[f.key].length === 0);
  if (missing.length === 0) return null;

  return (
    <div
      style={{
        background: "#1c1117",
        border: "1px solid #5a2a2a",
        borderRadius: "8px",
        padding: "12px 16px",
        marginBottom: "16px",
        fontSize: "13px",
        color: "#fca5a5",
        display: "flex",
        alignItems: "center",
        gap: "8px",
      }}
    >
      <span>⚠️</span>
      <span>
        Missing required selections: <strong>{missing.map((f) => f.label).join(", ")}</strong>
      </span>
    </div>
  );
}

/* ── Main App ── */
export default function BannerBuilder() {
  const [config, setConfig] = useState(DEFAULT_BANNER);
  const [targeting, setTargeting] = useState(DEFAULT_TARGETING);
  const [previewCollapsed, setPreviewCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState("content");

  const update = (field, value) => setConfig((prev) => ({ ...prev, [field]: value }));
  const updateTargeting = (key, values) => setTargeting((prev) => ({ ...prev, [key]: values }));

  const applyTheme = (theme) => {
    setConfig((prev) => ({ ...prev, bgColor: theme.bg, textColor: theme.text, accentColor: theme.accent, icon: theme.icon, showIcon: true }));
  };

  const allTargetingValid = TARGETING_FIELDS.every((f) => targeting[f.key].length > 0);
  const targetingSummaryCount = TARGETING_FIELDS.reduce((sum, f) => sum + targeting[f.key].length, 0);

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid #2a3441",
    background: "#0f1923",
    color: "#e2e8f0",
    fontSize: "14px",
    fontFamily: "inherit",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.15s",
  };

  const labelStyle = {
    display: "block",
    fontSize: "12px",
    fontWeight: 600,
    color: "#94a3b8",
    marginBottom: "6px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  };

  const fieldGroup = { marginBottom: "16px" };

  const tabs = [
    { key: "content", label: "Content" },
    { key: "targeting", label: "Targeting", badge: !allTargetingValid },
    { key: "style", label: "Style" },
    { key: "export", label: "Export" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a1019",
        color: "#e2e8f0",
        fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "#0f172a",
          borderBottom: "1px solid #1e293b",
          padding: "16px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "16px",
            }}
          >
            🏗
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: "16px", letterSpacing: "-0.3px" }}>Banner Builder</div>
            <div style={{ fontSize: "12px", color: "#64748b" }}>Admin Self-Service Tool</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {targetingSummaryCount > 0 && (
            <div style={{ fontSize: "11px", color: "#64748b", background: "#1e293b", padding: "4px 10px", borderRadius: "6px" }}>
              {targetingSummaryCount} targeting rule{targetingSummaryCount !== 1 ? "s" : ""} set
            </div>
          )}
          <div style={{ fontSize: "12px", color: "#475569" }}>Internal Use Only</div>
        </div>
      </div>

      {/* Live Preview */}
      <div style={{ background: "#1a2332", padding: "16px 24px", borderBottom: "1px solid #1e293b" }}>
        <div style={{ fontSize: "11px", color: "#64748b", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 600, marginBottom: "10px" }}>
          Live Preview
        </div>
        <div style={{ borderRadius: "8px", overflow: "hidden", border: "1px solid #2a3441", background: "#ffffff" }}>
          <div style={{ background: "#f8fafc", padding: "8px 16px", borderBottom: "1px solid #e2e8f0", display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ display: "flex", gap: "4px" }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#ef4444" }} />
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#f59e0b" }} />
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e" }} />
            </div>
            <div style={{ flex: 1, background: "#e2e8f0", borderRadius: "4px", padding: "3px 12px", fontSize: "11px", color: "#64748b" }}>
              admin.internal.company.com/dashboard
            </div>
          </div>
          <BannerPreview config={config} collapsed={previewCollapsed} onToggle={() => setPreviewCollapsed(!previewCollapsed)} />
          <div style={{ padding: "20px 24px" }}>
            <div style={{ height: 14, width: 200, background: "#e2e8f0", borderRadius: 4, marginBottom: 12 }} />
            <div style={{ height: 10, width: "100%", background: "#f1f5f9", borderRadius: 3, marginBottom: 8 }} />
            <div style={{ height: 10, width: "80%", background: "#f1f5f9", borderRadius: 3 }} />
          </div>
        </div>
      </div>

      {/* Builder Panel */}
      <div style={{ padding: "20px 24px" }}>
        {/* Tabs */}
        <div style={{ display: "flex", gap: "4px", background: "#0f172a", padding: "4px", borderRadius: "10px", marginBottom: "20px" }}>
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                flex: 1,
                padding: "10px",
                borderRadius: "8px",
                border: "none",
                background: activeTab === tab.key ? "#1e293b" : "transparent",
                color: activeTab === tab.key ? "#e2e8f0" : "#64748b",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: 600,
                transition: "all 0.2s",
                position: "relative",
              }}
            >
              {tab.label}
              {tab.badge && (
                <span style={{ position: "absolute", top: "6px", right: "12px", width: "8px", height: "8px", borderRadius: "50%", background: "#f87171" }} />
              )}
            </button>
          ))}
        </div>

        {/* Content Tab */}
        {activeTab === "content" && (
          <div>
            <div style={fieldGroup}>
              <label style={labelStyle}>Banner Message</label>
              <textarea
                value={config.text}
                onChange={(e) => update("text", e.target.value)}
                rows={3}
                style={{ ...inputStyle, resize: "vertical" }}
                placeholder="Enter the banner message your team will see..."
              />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div style={fieldGroup}>
                <label style={labelStyle}>Link Text</label>
                <input type="text" value={config.linkText} onChange={(e) => update("linkText", e.target.value)} style={inputStyle} placeholder="e.g., View KB Article →" />
              </div>
              <div style={fieldGroup}>
                <label style={labelStyle}>Link URL</label>
                <input type="url" value={config.linkUrl} onChange={(e) => update("linkUrl", e.target.value)} style={inputStyle} placeholder="https://support.example.com/kb/..." />
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div style={fieldGroup}>
                <label style={labelStyle}>Icon Emoji</label>
                <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  <input type="text" value={config.icon} onChange={(e) => update("icon", e.target.value)} style={{ ...inputStyle, width: "60px", textAlign: "center", fontSize: "20px" }} maxLength={2} />
                  <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", fontSize: "13px", color: "#94a3b8" }}>
                    <input type="checkbox" checked={config.showIcon} onChange={(e) => update("showIcon", e.target.checked)} style={{ accentColor: "#3b82f6" }} />
                    Show icon
                  </label>
                </div>
              </div>
              <div style={fieldGroup}>
                <label style={labelStyle}>Options</label>
                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", fontSize: "13px", color: "#94a3b8", padding: "10px 0" }}>
                  <input
                    type="checkbox"
                    checked={config.collapsible}
                    onChange={(e) => { update("collapsible", e.target.checked); if (!e.target.checked) setPreviewCollapsed(false); }}
                    style={{ accentColor: "#3b82f6" }}
                  />
                  Collapsible (user can hide/show)
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Targeting Tab */}
        {activeTab === "targeting" && (
          <div>
            <div
              style={{
                background: "#0f172a",
                border: "1px solid #1e293b",
                borderRadius: "8px",
                padding: "14px 16px",
                marginBottom: "20px",
                fontSize: "13px",
                color: "#94a3b8",
                lineHeight: "1.6",
              }}
            >
              <strong style={{ color: "#e2e8f0" }}>Targeting Rules:</strong> Select which retailers, zones, order types, and restricted item categories this banner applies to. All fields require at least one selection.
            </div>

            <ValidationSummary targeting={targeting} />

            {TARGETING_FIELDS.map((field) => (
              <MultiSelect key={field.key} field={field} selected={targeting[field.key]} onChange={(vals) => updateTargeting(field.key, vals)} />
            ))}

            {allTargetingValid && (
              <div
                style={{
                  background: "#0f2318",
                  border: "1px solid #15803d50",
                  borderRadius: "8px",
                  padding: "14px 16px",
                  marginTop: "8px",
                  fontSize: "13px",
                  color: "#86efac",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <span>✅</span>
                <span>All targeting rules configured — {targetingSummaryCount} total selections across {TARGETING_FIELDS.length} fields.</span>
              </div>
            )}
          </div>
        )}

        {/* Style Tab */}
        {activeTab === "style" && (
          <div>
            <div style={fieldGroup}>
              <label style={labelStyle}>Quick Themes</label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                {PRESET_THEMES.map((theme) => (
                  <button
                    key={theme.name}
                    onClick={() => applyTheme(theme)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "10px 12px",
                      borderRadius: "8px",
                      border: config.bgColor === theme.bg ? `2px solid ${theme.accent}` : "2px solid #1e293b",
                      background: "#0f172a",
                      color: "#e2e8f0",
                      cursor: "pointer",
                      fontSize: "13px",
                      fontWeight: 500,
                      transition: "all 0.15s",
                    }}
                  >
                    <div style={{ width: 24, height: 24, borderRadius: 6, background: theme.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, flexShrink: 0 }}>
                      {theme.icon}
                    </div>
                    {theme.name}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", marginBottom: "16px" }}>
              {[["bgColor", "Background"], ["textColor", "Text"], ["accentColor", "Link / Accent"]].map(([field, label]) => (
                <div key={field} style={fieldGroup}>
                  <label style={labelStyle}>{label}</label>
                  <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <input type="color" value={config[field]} onChange={(e) => update(field, e.target.value)} style={{ width: 36, height: 36, border: "none", borderRadius: 6, cursor: "pointer", padding: 0, background: "none" }} />
                    <input type="text" value={config[field]} onChange={(e) => update(field, e.target.value)} style={{ ...inputStyle, fontFamily: "monospace", fontSize: "13px" }} />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div style={fieldGroup}>
                <label style={labelStyle}>Font Size: {config.fontSize}px</label>
                <input type="range" min="12" max="18" value={config.fontSize} onChange={(e) => update("fontSize", e.target.value)} style={{ width: "100%", accentColor: "#3b82f6" }} />
              </div>
              <div style={fieldGroup}>
                <label style={labelStyle}>Border Accent</label>
                <select value={config.borderStyle} onChange={(e) => update("borderStyle", e.target.value)} style={{ ...inputStyle, cursor: "pointer" }}>
                  <option value="left">Left Border</option>
                  <option value="top">Top Border</option>
                  <option value="bottom">Bottom Border</option>
                  <option value="full">Full Border</option>
                  <option value="none">No Border</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Export Tab */}
        {activeTab === "export" && (
          <div>
            {!allTargetingValid && (
              <div
                style={{
                  background: "#1c1117",
                  border: "1px solid #5a2a2a",
                  borderRadius: "8px",
                  padding: "14px 16px",
                  marginBottom: "16px",
                  fontSize: "13px",
                  color: "#fca5a5",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <span>⚠️</span>
                <span>Targeting rules are incomplete. The export will still work, but make sure to fill out all targeting fields before shipping.</span>
              </div>
            )}
            <div
              style={{
                background: "#0f172a",
                border: "1px solid #1e293b",
                borderRadius: "8px",
                padding: "14px 16px",
                marginBottom: "16px",
                fontSize: "13px",
                color: "#94a3b8",
                lineHeight: "1.6",
              }}
            >
              <strong style={{ color: "#e2e8f0" }}>How to use:</strong> Copy the HTML snippet and paste it into the admin page template where banners are rendered. For API-driven banners, use the JSON config format — targeting rules are included in the output.
            </div>
            <CodeOutput config={config} targeting={targeting} />
          </div>
        )}
      </div>
    </div>
  );
}
