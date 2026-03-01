import { useCallback, useEffect, useRef, useState } from "react";
import { toCOPInt } from "./format.js";
import { avatarList } from "./components.jsx";

const STORAGE_KEY = "splitty_session";

/** Load saved session or return defaults */
function loadSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/** Persist current session */
function saveSession(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    /* silently fail */
  }
}

export function useSplittyState() {
  const saved = useRef(loadSession()).current;

  const [people, setPeople] = useState(saved?.people ?? []);
  const [name, setName] = useState("");
  const [active, setActive] = useState(null);
  const [priceInput, setPriceInput] = useState("");
  const [shared, setShared] = useState(saved?.shared ?? []);
  const [shN, setShN] = useState("");
  const [shPInput, setShPInput] = useState("");
  const [tipPre, setTipPre] = useState(saved?.tipPre ?? null);
  const [tipCustom, setTipCustom] = useState(saved?.tipCustom ?? "");
  const [view, setView] = useState("main");

  const pRef = useRef(null);
  const idRef = useRef(
    saved?.people?.length
      ? Math.max(...saved.people.map((p) => p.id)) + 1
      : 1
  );

  /* ── Persist on every change ── */
  useEffect(() => {
    saveSession({ people, shared, tipPre, tipCustom });
  }, [people, shared, tipPre, tipCustom]);

  /* ── Scroll active input into view (mobile keyboard) ── */
  const scrollToInput = useCallback(() => {
    setTimeout(() => {
      pRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      pRef.current?.focus();
    }, 120);
  }, []);

  /* ── People ── */
  const addPerson = () => {
    const n = name.trim();
    if (!n) return;

    const id = idRef.current++;
    const used = new Set(people.map((p) => p.avatar).filter(Boolean));
    const available = avatarList.filter((src) => !used.has(src));
    const pool = available.length > 0 ? available : avatarList;
    const avatar =
      pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : null;

    setPeople((p) => [...p, { id, name: n, avatar, prices: [] }]);
    setName("");
    setActive(id);
    scrollToInput();
  };

  const rmPerson = (id) => {
    setPeople((p) => p.filter((x) => x.id !== id));
    if (active === id) setActive(null);
  };

  const editPersonName = (id, newName) => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    setPeople((p) => p.map((x) => (x.id === id ? { ...x, name: trimmed } : x)));
  };

  /* ── Prices ── */
  const addPrice = () => {
    const v = toCOPInt(priceInput);
    if (!v || v <= 0 || !active) return false;
    setPeople((p) =>
      p.map((x) =>
        x.id === active ? { ...x, prices: [...x.prices, v] } : x
      )
    );
    setPriceInput("");
    pRef.current?.focus();
    return true;
  };

  const rmPrice = (pid, idx) => {
    setPeople((p) =>
      p.map((x) =>
        x.id === pid
          ? { ...x, prices: x.prices.filter((_, i) => i !== idx) }
          : x
      )
    );
  };

  const editPrice = (pid, idx, newVal) => {
    const v = toCOPInt(String(newVal));
    if (!v || v <= 0) return;
    setPeople((p) =>
      p.map((x) =>
        x.id === pid
          ? { ...x, prices: x.prices.map((pr, i) => (i === idx ? v : pr)) }
          : x
      )
    );
  };

  /* ── Shared items ── */
  const addShared = () => {
    const v = toCOPInt(shPInput);
    if (!v || v <= 0) return false;
    setShared((p) => [
      ...p,
      { id: crypto.randomUUID(), label: shN.trim() || "Compartido", price: v },
    ]);
    setShN("");
    setShPInput("");
    return true;
  };

  const rmShared = (id) => setShared((p) => p.filter((x) => x.id !== id));

  /* ── Tip ── */
  const selectTip = (pct) => {
    setTipCustom("");
    setTipPre(tipPre === pct ? null : pct);
  };

  const customTip = (v) => {
    setTipPre(null);
    setTipCustom(String(toCOPInt(v)));
  };

  /* ── Reset (new bill) ── */
  const resetAll = () => {
    setPeople([]);
    setActive(null);
    setPriceInput("");
    setShared([]);
    setShN("");
    setShPInput("");
    setTipPre(null);
    setTipCustom("");
    setView("main");
    localStorage.removeItem(STORAGE_KEY);
  };

  return {
    people,
    name, setName,
    active, setActive,
    priceInput, setPriceInput,
    shared,
    shN, setShN,
    shPInput, setShPInput,
    tipPre, tipCustom,
    view, setView,
    pRef,
    addPerson, rmPerson, editPersonName,
    addPrice, rmPrice, editPrice,
    addShared, rmShared,
    selectTip, customTip,
    resetAll,
    scrollToInput,
  };
}
