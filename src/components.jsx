/**
 * UI primitives for Splitty.
 * Every color references a CSS variable from styles.css.
 */

/* ── Input base style ── */
export const INP = {
  fontFamily: "var(--body)",
  fontSize: 14,
  fontWeight: 900,
  padding: "10px 12px",
  border: "2px solid var(--line)",
  background: "var(--card2)",
  color: "var(--ink)",
  borderRadius: "var(--r-sm)",
  outline: "none",
};

/* ── Card frame ── */
export function PixelFrame({ children, style = {} }) {
  return (
    <div
      style={{
        position: "relative",
        background: "var(--card)",
        border: "2px solid var(--line2)",
        borderRadius: "var(--r)",
        boxShadow: "var(--shadow)",
        overflow: "hidden",
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "linear-gradient(180deg, rgba(255,134,182,0.10) 0%, rgba(185,154,242,0.08) 40%, transparent 100%)",
        }}
      />
      <div style={{ position: "relative" }}>{children}</div>
    </div>
  );
}

/* ── Checkerboard overlay ── */
export function Checker({ opacity = 0.18, size = 8 }) {
  const c = "rgba(255,134,182,0.18)";
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity,
        pointerEvents: "none",
        backgroundImage: [
          `linear-gradient( 45deg, ${c} 25%, transparent 25%)`,
          `linear-gradient(-45deg, ${c} 25%, transparent 25%)`,
          `linear-gradient( 45deg, transparent 75%, ${c} 75%)`,
          `linear-gradient(-45deg, transparent 75%, ${c} 75%)`,
        ].join(","),
        backgroundSize: `${size * 2}px ${size * 2}px`,
        backgroundPosition: `0 0, 0 ${size}px, ${size}px -${size}px, -${size}px 0`,
      }}
    />
  );
}

/* ── Button ── */
const BTN_THEMES = {
  pink:   { bg: "var(--pink)",  bd: "rgba(255,134,182,0.65)", fg: "#fff" },
  purple: { bg: "var(--lav)",   bd: "rgba(185,154,242,0.65)", fg: "#fff" },
  light:  { bg: "var(--card2)", bd: "var(--line2)",            fg: "var(--ink)" },
};

export function Btn({ children, onClick, v = "pink", style = {}, disabled = false }) {
  const t = BTN_THEMES[v];
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        fontFamily: "var(--body)",
        fontWeight: 900,
        fontSize: 13,
        padding: "10px 14px",
        borderRadius: "var(--r-sm)",
        background: t.bg,
        color: t.fg,
        border: `2px solid ${t.bd}`,
        boxShadow: "var(--shadow-sm)",
        cursor: disabled ? "default" : "pointer",
        opacity: disabled ? 0.55 : 1,
        transition: "transform .06s ease",
        minHeight: 44,
        WebkitTapHighlightColor: "transparent",
        ...style,
      }}
      onMouseDown={(e) => !disabled && (e.currentTarget.style.transform = "translateY(1px)")}
      onMouseUp={(e) => (e.currentTarget.style.transform = "")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "")}
    >
      {children}
    </button>
  );
}

/* ── Section divider ── */
export function Divider({ label }) {
  const line = {
    flex: 1,
    height: 1,
    background: "linear-gradient(90deg, transparent, var(--line2), transparent)",
  };
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "18px 0 10px" }}>
      <div style={line} />
      {label && (
        <span style={{ fontFamily: "var(--px)", fontSize: 8, color: "var(--muted)" }}>
          {label}
        </span>
      )}
      <div style={line} />
    </div>
  );
}

/* ── Summary row: label ··· value ── */
export function SRow({ label, value, bold }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "baseline",
        marginBottom: 7,
        fontSize: bold ? 13 : 11,
        fontWeight: bold ? 800 : 600,
        color: "var(--ink-soft)",
      }}
    >
      <span style={{ whiteSpace: "nowrap" }}>{label}</span>
      <span
        style={{
          flex: 1,
          margin: "0 6px",
          minWidth: 16,
          borderBottom: "2px dotted var(--line)",
          alignSelf: "flex-end",
          marginBottom: 2,
        }}
      />
      <span
        style={{
          color: "var(--ink)",
          whiteSpace: "nowrap",
          fontFamily: bold ? "var(--px)" : "inherit",
          fontSize: bold ? 11 : "inherit",
        }}
      >
        {value}
      </span>
    </div>
  );
}

/* ── Avatar ── */
const avatarModules = import.meta.glob("./assets/avatars/*.png", { eager: true });
export const avatarList = Object.keys(avatarModules)
  .sort()
  .map((k) => avatarModules[k].default);

export function Avatar({ src, size = 44 }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "var(--r-xs)",
        border: "2px solid var(--line2)",
        overflow: "hidden",
        background: "var(--card2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {src ? (
        <img
          src={src}
          alt=""
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            imageRendering: "pixelated",
          }}
        />
      ) : (
        <span style={{ fontFamily: "var(--px)", fontSize: 7, color: "var(--muted)" }}>?</span>
      )}
    </div>
  );
}

/* ── Pixel heart ── */
export function PixelHeart() {
  return (
    <svg width="14" height="14" viewBox="0 0 8 8" style={{ imageRendering: "pixelated" }}>
      <rect x="3" y="0" width="2" height="2" fill="#fff" />
      <rect x="1" y="2" width="6" height="2" fill="#fff" />
      <rect x="0" y="2" width="2" height="2" fill="#ffd0e0" />
      <rect x="6" y="2" width="2" height="2" fill="#ffd0e0" />
      <rect x="1" y="4" width="6" height="2" fill="#fff" />
      <rect x="3" y="6" width="2" height="2" fill="#fff" />
    </svg>
  );
}

/* ── Delete button (×) ── */
export function DeleteBtn({ onClick, label = "Eliminar", size = 16 }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      style={{
        background: "none",
        border: "none",
        fontSize: size,
        color: "var(--line2)",
        cursor: "pointer",
        padding: "2px 4px",
        lineHeight: 1,
        borderRadius: 4,
        transition: "color .1s",
        WebkitTapHighlightColor: "transparent",
        minWidth: 28,
        minHeight: 28,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      ×
    </button>
  );
}
