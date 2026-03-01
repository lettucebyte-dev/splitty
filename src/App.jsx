import { useSplittyState } from "./state.js";
import { computeAll } from "./calc.js";
import MainView from "./views/MainView.jsx";
import SummaryView from "./views/SummaryView.jsx";
import logo from "./assets/logo.svg";

export default function App() {
  const state = useSplittyState();
  const computed = computeAll(
    state.people,
    state.shared,
    state.tipPre,
    state.tipCustom
  );

  return (
    <div style={{ width: "100%", maxWidth: 420 }}>
      {state.view === "main" && (
        <MainView logoSrc={logo} state={state} computed={computed} />
      )}
      {state.view === "summary" && (
        <SummaryView state={state} computed={computed} />
      )}
    </div>
  );
}
