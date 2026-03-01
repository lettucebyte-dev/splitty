import { useState, useRef } from "react";
import { Avatar, Btn, Checker, DeleteBtn, Divider, INP, PixelFrame } from "../components.jsx";
import { fmt } from "../format.js";

export default function MainView({ logoSrc, state, computed }) {
  const {
    people, name, setName, active, setActive,
    priceInput, setPriceInput,
    shared, shN, setShN, shPInput, setShPInput,
    tipPre, tipCustom, pRef,
    addPerson, rmPerson, editPersonName,
    addPrice, rmPrice, editPrice,
    addShared, rmShared,
    selectTip, customTip,
    setView, scrollToInput,
  } = state;

  const { pSub, tipAmt, grand, hasPrices, n } = computed;
  const activeP = people.find((p) => p.id === active);

  const [shakePrice, setShakePrice] = useState(false);
  const [shakeShared, setShakeShared] = useState(false);
  const [editingName, setEditingName] = useState(null);
  const [editingPrice, setEditingPrice] = useState(null); // { pid, idx }
  const editNameRef = useRef(null);
  const editPriceRef = useRef(null);

  const triggerShake = (setter) => {
    setter(true);
    setTimeout(() => setter(false), 400);
  };

  const handleAddPrice = () => {
    const ok = addPrice();
    if (!ok) triggerShake(setShakePrice);
  };

  const handleAddShared = () => {
    const ok = addShared();
    if (!ok) triggerShake(setShakeShared);
  };

  /* ── Inline name edit ── */
  const startEditName = (e, pid) => {
    e.stopPropagation();
    const p = people.find((x) => x.id === pid);
    setEditingName({ id: pid, value: p.name });
    setTimeout(() => editNameRef.current?.select(), 50);
  };

  const commitEditName = () => {
    if (editingName) {
      editPersonName(editingName.id, editingName.value);
      setEditingName(null);
    }
  };

  /* ── Inline price edit ── */
  const startEditPrice = (pid, idx, price) => {
    setEditingPrice({ pid, idx, value: String(price) });
    setTimeout(() => editPriceRef.current?.select(), 50);
  };

  const commitEditPrice = () => {
    if (editingPrice) {
      editPrice(editingPrice.pid, editingPrice.idx, editingPrice.value);
      setEditingPrice(null);
    }
  };

  return (
    <PixelFrame style={{ width: "100%" }}>
      {/* ── Header ── */}
      <div
        style={{
          position: "relative",
          background: "linear-gradient(180deg, var(--pink-soft) 0%, var(--lav-soft) 100%)",
          display: "flex", alignItems: "center", justifyContent: "center",
          borderBottom: "2px solid var(--line2)",
          minHeight: 92, overflow: "hidden",
        }}
      >
        <Checker opacity={0.22} size={8} />
        <img
          src={logoSrc}
          alt="Splitty"
          style={{
            position: "relative", zIndex: 2,
            height: 82, imageRendering: "pixelated",
            filter: "drop-shadow(0 10px 18px rgba(45,25,60,0.10))",
          }}
        />
      </div>

      {/* ── Content ── */}
      <div style={{ padding: "14px 14px 12px" }}>
        {/* Add person */}
        <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addPerson()}
            placeholder="Nombre..."
            maxLength={12}
            style={{ ...INP, flex: 1, minWidth: 0 }}
          />
          <Btn v="purple" onClick={addPerson} style={{ fontSize: 14, padding: "9px 14px" }}>
            +
          </Btn>
        </div>

        {/* ── People list ── */}
        {people.map((p) => (
          <div
            key={p.id}
            onClick={() => {
              setActive(p.id);
              scrollToInput();
            }}
            style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "7px 6px", marginBottom: 2, cursor: "pointer",
              background: active === p.id ? "var(--active-bg)" : "transparent",
              borderLeft: `3px solid ${active === p.id ? "var(--pink)" : "transparent"}`,
              transition: "all .1s",
              WebkitTapHighlightColor: "transparent",
              borderRadius: "var(--r-xs)",
            }}
          >
            <Avatar src={p.avatar} size={40} />

            {/* Name (editable on double-tap) */}
            {editingName?.id === p.id ? (
              <input
                ref={editNameRef}
                value={editingName.value}
                onChange={(e) => setEditingName({ ...editingName, value: e.target.value })}
                onBlur={commitEditName}
                onKeyDown={(e) => e.key === "Enter" && commitEditName()}
                maxLength={12}
                style={{ ...INP, flex: 1, padding: "4px 8px", fontSize: 14, minWidth: 0 }}
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <span
                onDoubleClick={(e) => startEditName(e, p.id)}
                style={{ flex: 1, fontSize: 14, fontWeight: 800, color: "var(--ink-soft)" }}
                title="Doble clic para editar"
              >
                {p.name}
              </span>
            )}

            <span style={{ fontFamily: "var(--px)", fontSize: 10, color: "var(--muted)" }}>
              {fmt(pSub(p))}
            </span>

            <DeleteBtn onClick={(e) => { e.stopPropagation(); rmPerson(p.id); }} label={`Eliminar ${p.name}`} />
          </div>
        ))}

        {/* ── Price entry ── */}
        {activeP && (
          <div
            style={{
              background: "var(--card2)",
              border: "2px dashed var(--line-dash)",
              borderRadius: "var(--r-sm)",
              padding: 10, margin: "6px 0 4px",
              animation: "slideUp .12s ease-out",
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", marginBottom: 8 }}>
              Items de <strong style={{ color: "var(--ink)" }}>{activeP.name}</strong>
            </div>

            <div
              style={{
                display: "flex", gap: 6,
                marginBottom: activeP.prices.length > 0 ? 8 : 0,
                animation: shakePrice ? "shake .4s ease" : "none",
              }}
            >
              <div style={{ position: "relative", flex: 1 }}>
                <span style={dollarSign}>$</span>
                <input
                  ref={pRef}
                  value={priceInput}
                  onChange={(e) => setPriceInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddPrice()}
                  placeholder="Precio..."
                  inputMode="numeric"
                  style={{ ...INP, paddingLeft: 26, width: "100%" }}
                />
              </div>
              <Btn v="pink" onClick={handleAddPrice} style={{ fontSize: 14, padding: "9px 14px" }}>
                +
              </Btn>
            </div>

            {/* Price tags (tap to edit) */}
            {activeP.prices.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {activeP.prices.map((pr, i) => (
                  <span key={i} style={tagStyle}>
                    {editingPrice?.pid === activeP.id && editingPrice?.idx === i ? (
                      <input
                        ref={editPriceRef}
                        value={editingPrice.value}
                        onChange={(e) => setEditingPrice({ ...editingPrice, value: e.target.value })}
                        onBlur={commitEditPrice}
                        onKeyDown={(e) => e.key === "Enter" && commitEditPrice()}
                        inputMode="numeric"
                        style={{
                          ...INP,
                          width: 70,
                          padding: "2px 4px",
                          fontSize: 11,
                          textAlign: "center",
                          borderRadius: "var(--r-xs)",
                        }}
                        onClick={(e) => e.stopPropagation()}
                      />
                    ) : (
                      <span
                        onClick={() => startEditPrice(activeP.id, i, pr)}
                        title="Tap para editar"
                        style={{ cursor: "pointer" }}
                      >
                        {fmt(pr)}
                      </span>
                    )}
                    <button
                      onClick={() => rmPrice(activeP.id, i)}
                      aria-label="Eliminar precio"
                      style={tagDeleteStyle}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Shared items ── */}
        {people.length > 0 && (
          <>
            <Divider label="Shared Items" />

            {shared.map((item) => (
              <div key={item.id} style={sharedItemStyle}>
                <span style={{ flex: 1, fontSize: 12, fontWeight: 700, color: "var(--ink-soft)" }}>
                  {item.label}
                </span>
                <span style={{ fontFamily: "var(--px)", fontSize: 9, color: "var(--ink)" }}>
                  {fmt(item.price)}
                </span>
                <span style={{ fontSize: 10, color: "var(--muted)" }}>
                  ({fmt(item.price / n)} c/u)
                </span>
                <DeleteBtn onClick={() => rmShared(item.id)} label={`Eliminar ${item.label}`} size={14} />
              </div>
            ))}

            <div
              style={{
                display: "flex", gap: 5, alignItems: "center",
                animation: shakeShared ? "shake .4s ease" : "none",
              }}
            >
              <input
                placeholder="Qué?"
                value={shN}
                onChange={(e) => setShN(e.target.value)}
                style={{ ...INP, flex: 1, fontSize: 12, padding: "7px 8px" }}
              />
              <div style={{ position: "relative", flex: 1 }}>
                <span style={{ ...dollarSign, fontSize: 12, left: 8 }}>$</span>
                <input
                  placeholder="Precio"
                  value={shPInput}
                  onChange={(e) => setShPInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddShared()}
                  inputMode="numeric"
                  style={{ ...INP, width: "100%", fontSize: 12, padding: "7px 8px 7px 22px" }}
                />
              </div>
              <Btn v="light" onClick={handleAddShared} style={{ fontSize: 12, padding: "6px 10px" }}>
                +
              </Btn>
            </div>
          </>
        )}

        {/* ── Tip ── */}
        {people.length > 0 && (
          <>
            <Divider label="Tip" />
            <div style={{ display: "flex", gap: 5, justifyContent: "center", flexWrap: "wrap" }}>
              {[10, 15, 20].map((p) => (
                <Btn
                  key={p}
                  v={tipPre === p ? "purple" : "light"}
                  onClick={() => selectTip(p)}
                  style={{ fontSize: 9, padding: "7px 14px" }}
                >
                  {p}%
                </Btn>
              ))}
              <input
                placeholder="Custom $"
                value={tipCustom}
                onChange={(e) => customTip(e.target.value)}
                inputMode="numeric"
                style={{
                  ...INP, width: 90, textAlign: "center", fontSize: 11, padding: "7px 6px",
                  borderColor: tipCustom ? "var(--lav)" : undefined,
                }}
              />
            </div>

            {tipAmt > 0 && (
              <div style={{ textAlign: "center", marginTop: 8, fontFamily: "var(--px)", fontSize: 8, color: "var(--muted)" }}>
                Propina: {fmt(tipAmt)}
              </div>
            )}
          </>
        )}

        {/* ── Total + Split ── */}
        {hasPrices && (
          <>
            <div style={{ textAlign: "center", margin: "14px 0 6px", borderTop: "1px solid var(--line)", paddingTop: 12 }}>
              <span style={{ fontFamily: "var(--px)", fontSize: 7, color: "var(--faint)" }}>TOTAL </span>
              <span style={{ fontFamily: "var(--px)", fontSize: 13, color: "var(--ink)" }}>{fmt(grand)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Btn v="pink" onClick={() => setView("summary")} style={{ fontSize: 13, padding: "13px 36px", letterSpacing: 1 }}>
                Split Bill
              </Btn>
            </div>
          </>
        )}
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

/* ── Shared style objects ── */
const dollarSign = {
  position: "absolute",
  left: 10, top: "50%", transform: "translateY(-50%)",
  fontSize: 14, fontWeight: 800,
  color: "var(--muted)",
  pointerEvents: "none",
};

const tagStyle = {
  display: "inline-flex", alignItems: "center", gap: 4,
  background: "var(--tag-bg)",
  border: "2px solid var(--tag-border)",
  padding: "3px 8px",
  fontSize: 12, fontWeight: 800, color: "var(--ink-soft)",
  borderRadius: "var(--r-xs)",
};

const tagDeleteStyle = {
  background: "none", border: "none",
  fontSize: 10, color: "var(--muted)",
  cursor: "pointer", padding: "2px",
  lineHeight: 1, minWidth: 20, minHeight: 20,
  display: "flex", alignItems: "center", justifyContent: "center",
};

const sharedItemStyle = {
  display: "flex", alignItems: "center", gap: 6,
  marginBottom: 5,
  background: "var(--tag-bg)",
  border: "2px solid var(--tag-border)",
  padding: "6px 10px",
  borderRadius: "var(--r-xs)",
};
