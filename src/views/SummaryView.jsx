import { useState } from "react";
import { Avatar, Btn, Checker, PixelFrame, PixelHeart, SRow } from "../components.jsx";
import { fmt, fmtX, buildSummaryText } from "../format.js";

export default function SummaryView({ state, computed }) {
  const { people, setView, resetAll } = state;
  const { pRnd, shTot, tipAmt, grand, target, sumRnd, diff, shPP } = computed;

  const [copied, setCopied] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const handleCopy = async () => {
    const text = buildSummaryText(people, computed);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* fallback for older browsers */
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDone = () => {
    if (!confirming) {
      setConfirming(true);
      return;
    }
    resetAll();
  };

  const handleBack = () => {
    setConfirming(false);
    setView("main");
  };

  return (
    <PixelFrame style={{ width: "100%", animation: "popIn .2s ease-out" }}>
      {/* Header */}
      <div
        style={{
          position: "relative",
          background: "linear-gradient(180deg, var(--pink-soft) 0%, var(--lav-soft) 100%)",
          padding: "14px 16px",
          textAlign: "center",
          borderBottom: "2px solid var(--line2)",
          overflow: "hidden",
        }}
      >
        <Checker opacity={0.18} size={8} />
        <div
          style={{
            position: "relative", zIndex: 1,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
          }}
        >
          <PixelHeart />
          <span style={{ fontFamily: "var(--px)", fontSize: 13, color: "var(--ink)", letterSpacing: 2 }}>
            Summary
          </span>
          <PixelHeart />
        </div>
      </div>

      <div style={{ padding: "14px 16px 16px" }}>
        {/* Receipt */}
        <div
          style={{
            background: "var(--card2)",
            border: "2px solid var(--line)",
            borderRadius: "var(--r-sm)",
            padding: "14px 12px 10px",
          }}
        >
          {people.map((p) => (
            <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <Avatar src={p.avatar} size={28} />
              <div style={{ flex: 1 }}>
                <SRow label={`${p.name}:`} value={fmt(pRnd(p))} bold />
                <div style={{ fontSize: 9, color: "var(--muted)", marginTop: -4, paddingLeft: 2 }}>
                  {p.prices.map((pr) => fmt(pr)).join(" + ")}
                  {shPP > 0 && (
                    <span style={{ color: "var(--lav)" }}> + {fmt(shPP)} compartido</span>
                  )}
                </div>
              </div>
            </div>
          ))}

          <div style={{ borderTop: "1px solid var(--line)", margin: "10px 0" }} />

          {shTot > 0 && <SRow label="Compartido:" value={fmt(shTot)} />}
          {tipAmt > 0 && <SRow label="Propina:" value={fmt(tipAmt)} />}

          <div style={{ borderTop: "2px solid var(--line2)", margin: "10px 0 8px" }} />

          <SRow label="Total:" value={fmtX(grand)} bold />
          <SRow label="Datáfonos:" value={fmt(sumRnd)} />
        </div>

        {/* Rounding check */}
        {diff !== 0 && (
          <div
            style={{
              marginTop: 10,
              padding: "7px 10px",
              textAlign: "center",
              borderRadius: "var(--r-sm)",
              border: "2px solid rgba(255,134,182,0.6)",
              background: "rgba(255,208,227,0.55)",
              fontFamily: "var(--px)",
              fontSize: 7,
              color: "var(--ink)",
            }}
          >
            Ajuste pendiente: {fmt(Math.abs(diff))}
          </div>
        )}

        {/* Copy feedback */}
        {copied && (
          <div
            style={{
              marginTop: 10,
              padding: "7px 10px",
              textAlign: "center",
              borderRadius: "var(--r-sm)",
              border: "2px solid var(--success)",
              background: "var(--success-bg)",
              fontFamily: "var(--px)",
              fontSize: 7,
              color: "var(--ink)",
              animation: "copied .3s ease-out",
            }}
          >
            ✓ Copiado al portapapeles
          </div>
        )}

        {/* Confirm reset message */}
        {confirming && (
          <div
            style={{
              marginTop: 10,
              padding: "8px 12px",
              textAlign: "center",
              borderRadius: "var(--r-sm)",
              border: "2px solid var(--pink)",
              background: "var(--active-bg)",
              fontSize: 12,
              fontWeight: 700,
              color: "var(--ink)",
              animation: "slideUp .15s ease-out",
            }}
          >
            ¿Empezar cuenta nueva? Tap "Done" otra vez para confirmar
          </div>
        )}

        {/* Actions */}
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 16, flexWrap: "wrap" }}>
          <Btn v="light" onClick={handleBack} style={{ fontSize: 11, padding: "10px 18px" }}>
            Back
          </Btn>
          <Btn v="light" onClick={handleCopy} style={{ fontSize: 11, padding: "10px 18px" }}>
            {copied ? "✓" : "Copiar"}
          </Btn>
          <Btn
            v={confirming ? "pink" : "purple"}
            onClick={handleDone}
            style={{ fontSize: 11, padding: "10px 18px" }}
          >
            {confirming ? "Confirmar" : "Done"}
          </Btn>
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          height: 10,
          background: "linear-gradient(180deg, var(--pink-soft), var(--line-dash))",
          borderTop: "2px solid var(--line2)",
          position: "relative",
        }}
      >
        <Checker opacity={0.15} size={4} />
      </div>
    </PixelFrame>
  );
}
