import { useState, useEffect } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Heebo:wght@400;600;700;800;900&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --g900: #0d2b0f; --g800: #14401a; --g700: #1a5422; --g600: #22692c;
    --g500: #2d8a3a; --g400: #48b05a; --g300: #72cc81; --g200: #aee4b8;
    --g100: #d6f3dc; --g50:  #eefaf0;
    --white: #f8fef9; --text: #0f1f10; --muted: #4a6b50;
    --radius: 18px; --radius-sm: 10px;
    --shadow: 0 4px 24px rgba(13,43,15,.13);
    --shadow-lg: 0 8px 40px rgba(13,43,15,.18);
  }

  body {
    font-family: 'Heebo', sans-serif;
    background: var(--g50);
    color: var(--text);
    min-height: 100vh;
    overscroll-behavior: none;
    direction: rtl;
  }

  .app {
    max-width: 440px;
    margin: 0 auto;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background: var(--white);
    position: relative;
    overflow: hidden;
    direction: rtl;
  }

  /* ── Topbar ── */
  .topbar {
    display: flex; align-items: center; justify-content: space-between;
    padding: 18px 20px 12px;
    background: var(--white);
    border-bottom: 1.5px solid var(--g100);
    position: sticky; top: 0; z-index: 100;
  }
  .topbar-logo { font-family: 'Heebo', sans-serif; font-size: 1.3rem; color: var(--g700); font-weight: 800; letter-spacing: 0; }
  .topbar-logo span { color: var(--g400); }
  .avatar { width: 36px; height: 36px; border-radius: 50%; background: var(--g200); display: flex; align-items: center; justify-content: center; font-size: 1rem; cursor: pointer; border: 2px solid var(--g300); }

  /* ── Pages ── */
  .page { flex: 1; padding: 24px 20px 100px; animation: fadeUp .3s ease; }
  @keyframes fadeUp { from { opacity:0; transform: translateY(12px); } to { opacity:1; transform: translateY(0); } }

  /* ── Home ── */
  .home-greeting { font-size: 1rem; color: var(--muted); margin-bottom: 4px; font-weight: 600; }
  .home-title { font-family: 'Heebo', sans-serif; font-size: 1.6rem; color: var(--g800); margin-bottom: 28px; line-height: 1.4; font-weight: 800; }

  .btn-log {
    width: 100%; padding: 28px 20px;
    background: linear-gradient(135deg, var(--g500) 0%, var(--g600) 100%);
    border: none; border-radius: 24px;
    color: #fff; font-family: 'Heebo', sans-serif;
    font-size: 1.5rem; font-weight: 900;
    cursor: pointer;
    box-shadow: 0 6px 32px rgba(45,138,58,.35);
    display: flex; flex-direction: column; align-items: center; gap: 6px;
    transition: transform .15s, box-shadow .15s;
    margin-bottom: 28px;
  }
  .btn-log:active { transform: scale(.97); box-shadow: 0 3px 16px rgba(45,138,58,.25); }
  .btn-log-sub { font-size: .85rem; font-weight: 600; opacity: .8; }
  .btn-log-icon { font-size: 2.2rem; }

  .quick-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .quick-btn {
    border: 2px solid var(--g100); background: var(--white);
    border-radius: var(--radius); padding: 18px 14px;
    display: flex; flex-direction: column; align-items: flex-end; gap: 6px;
    cursor: pointer; transition: border-color .15s, background .15s, transform .15s;
    font-family: 'Heebo', sans-serif; text-align: right;
  }
  .quick-btn:active { transform: scale(.97); }
  .quick-btn:hover { border-color: var(--g300); background: var(--g50); }
  .quick-btn-icon { font-size: 1.6rem; }
  .quick-btn-label { font-size: .95rem; font-weight: 800; color: var(--g800); }
  .quick-btn-sub { font-size: .75rem; color: var(--muted); font-weight: 600; }

  /* ── Shared section header ── */
  .sec-header { margin-bottom: 20px; }
  .sec-title { font-family: 'Heebo', sans-serif; font-size: 1.4rem; color: var(--g800); margin-bottom: 4px; font-weight: 800; }
  .sec-sub { font-size: .85rem; color: var(--muted); font-weight: 600; }

  /* ── Cards ── */
  .card {
    background: var(--white); border: 1.5px solid var(--g100);
    border-radius: var(--radius); padding: 18px 16px; margin-bottom: 12px;
    box-shadow: var(--shadow);
  }
  .card-title { font-weight: 800; font-size: 1rem; color: var(--g800); margin-bottom: 4px; }
  .card-sub { font-size: .82rem; color: var(--muted); font-weight: 600; }
  .card-row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px; flex-direction: row-reverse; }
  .tag {
    background: var(--g100); color: var(--g700); border-radius: 20px;
    padding: 3px 10px; font-size: .78rem; font-weight: 700;
  }
  .tag-green { background: var(--g400); color: #fff; }
  .tag-orange { background: #f59e0b20; color: #92400e; }

  /* ── Bottom nav ── */
  .bottom-nav {
    position: fixed; bottom: 0; left: 50%; transform: translateX(-50%);
    width: 100%; max-width: 440px;
    display: flex; align-items: center; justify-content: space-around;
    background: var(--white); border-top: 1.5px solid var(--g100);
    padding: 10px 0 18px; z-index: 200;
  }
  .nav-btn {
    display: flex; flex-direction: column; align-items: center; gap: 3px;
    background: none; border: none; cursor: pointer;
    font-family: 'Heebo', sans-serif; color: var(--muted);
    font-size: .72rem; font-weight: 700;
    transition: color .15s;
    padding: 4px 12px; border-radius: 12px;
  }
  .nav-btn.active { color: var(--g500); }
  .nav-btn-icon { font-size: 1.4rem; }

  /* ── Log Session flow ── */
  .log-step { animation: fadeUp .25s ease; }
  .step-indicator { display: flex; gap: 6px; margin-bottom: 24px; flex-direction: row-reverse; }
  .step-dot { flex: 1; height: 5px; border-radius: 3px; background: var(--g100); }
  .step-dot.done { background: var(--g400); }
  .step-dot.active { background: var(--g500); }

  .field-label { font-size: .82rem; font-weight: 800; color: var(--g700); margin-bottom: 8px; letter-spacing: .3px; text-transform: uppercase; }
  .field-row { margin-bottom: 20px; }

  .option-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .option-btn {
    border: 2px solid var(--g100); background: var(--white);
    border-radius: var(--radius-sm); padding: 14px 10px;
    font-family: 'Heebo', sans-serif; font-size: .9rem; font-weight: 700;
    color: var(--g800); cursor: pointer; text-align: center;
    transition: border-color .15s, background .15s;
  }
  .option-btn.selected { border-color: var(--g400); background: var(--g50); color: var(--g600); }

  input[type=range] { width: 100%; accent-color: var(--g500); height: 6px; direction: ltr; }
  .slider-row { display: flex; justify-content: space-between; font-size: .78rem; color: var(--muted); font-weight: 700; margin-top: 4px; }

  .scale-val { font-size: 2rem; font-weight: 900; color: var(--g500); text-align: center; margin-bottom: 8px; }

  .text-input {
    width: 100%; border: 2px solid var(--g100); border-radius: var(--radius-sm);
    padding: 12px 14px; font-family: 'Heebo', sans-serif; font-size: 1rem;
    color: var(--text); background: var(--white); outline: none;
    transition: border-color .15s; text-align: right;
  }
  .text-input:focus { border-color: var(--g400); }

  .btn-primary {
    width: 100%; padding: 18px; border: none; border-radius: var(--radius);
    background: linear-gradient(135deg, var(--g500), var(--g600));
    color: #fff; font-family: 'Heebo', sans-serif; font-size: 1.1rem; font-weight: 800;
    cursor: pointer; margin-top: 8px;
    box-shadow: 0 4px 20px rgba(45,138,58,.25);
    transition: transform .15s;
  }
  .btn-primary:active { transform: scale(.98); }
  .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
  .btn-secondary {
    width: 100%; padding: 14px; border: 2px solid var(--g200); border-radius: var(--radius);
    background: var(--white); color: var(--g600); font-family: 'Heebo', sans-serif;
    font-size: 1rem; font-weight: 800; cursor: pointer; margin-top: 10px;
  }

  /* ── Timer overlay ── */
  .timer-overlay {
    position: fixed; inset: 0; background: rgba(13,43,15,.7);
    display: flex; align-items: center; justify-content: center; z-index: 500;
    animation: fadeIn .3s ease;
  }
  @keyframes fadeIn { from{opacity:0} to{opacity:1} }
  .timer-card {
    background: var(--white); border-radius: 28px; padding: 36px 28px;
    max-width: 340px; width: 90%; text-align: center; box-shadow: var(--shadow-lg);
  }
  .timer-ring { font-size: 3.5rem; margin-bottom: 12px; }
  .timer-title { font-family:'Heebo',sans-serif; font-size: 1.4rem; color: var(--g800); margin-bottom: 8px; font-weight: 800; }
  .timer-sub { font-size: .9rem; color: var(--muted); font-weight: 600; margin-bottom: 24px; }
  .timer-countdown { font-size: 2.8rem; font-weight: 900; color: var(--g500); margin-bottom: 24px; font-variant-numeric: tabular-nums; direction: ltr; }

  /* ── Dashboard ── */
  .dash-kpi-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 20px; }
  .kpi-card {
    background: var(--g50); border: 1.5px solid var(--g100); border-radius: var(--radius);
    padding: 16px 14px;
  }
  .kpi-val { font-size: 1.8rem; font-weight: 900; color: var(--g600); }
  .kpi-label { font-size: .78rem; color: var(--muted); font-weight: 700; margin-top: 2px; }

  .trend-card { background: var(--white); border: 1.5px solid var(--g100); border-radius: var(--radius); padding: 18px 16px; margin-bottom: 14px; box-shadow: var(--shadow); }
  .trend-title { font-weight: 800; font-size: .95rem; color: var(--g800); margin-bottom: 14px; }
  .bar-row { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; flex-direction: row-reverse; }
  .bar-label { font-size: .8rem; font-weight: 700; color: var(--muted); width: 90px; flex-shrink: 0; text-align: right; }
  .bar-track { flex: 1; background: var(--g100); border-radius: 6px; height: 10px; overflow: hidden; }
  .bar-fill { height: 100%; border-radius: 6px; background: linear-gradient(90deg, var(--g400), var(--g500)); }
  .bar-pct { font-size: .78rem; font-weight: 800; color: var(--g600); width: 34px; text-align: left; }

  .insight-chip {
    background: var(--g100); color: var(--g700); border-radius: 20px;
    padding: 6px 14px; font-size: .82rem; font-weight: 700;
    display: inline-flex; align-items: center; gap: 6px; margin: 4px 0 4px 4px;
  }

  /* ── Strain book ── */
  .strain-card { border-right: 4px solid var(--g400); border-left: none; }
  .thc-badge { background: var(--g500); color:#fff; border-radius:20px; padding:3px 10px; font-size:.8rem; font-weight:800; }

  /* ── Symptoms ── */
  .symptom-row { display:flex; align-items:center; gap:12px; margin-bottom:14px; flex-direction: row-reverse; }
  .symptom-name { font-weight:800; font-size:.95rem; color:var(--g800); flex:1; text-align: right; }
  .severity-dots { display:flex; gap:4px; flex-direction: row-reverse; }
  .dot { width:10px; height:10px; border-radius:50%; background:var(--g100); }
  .dot.on { background:var(--g400); }
  .dot.high { background:#ef4444; }

  /* ── Settings ── */
  .settings-section { margin-bottom: 24px; }
  .settings-label { font-size: .75rem; font-weight: 800; color: var(--muted); text-transform: uppercase; letter-spacing: .5px; margin-bottom: 10px; }
  .settings-row {
    display: flex; align-items: center; justify-content: space-between;
    padding: 16px 0; border-bottom: 1.5px solid var(--g100);
    flex-direction: row-reverse;
  }
  .settings-row-label { font-weight: 700; font-size: .95rem; color: var(--text); text-align: right; }
  .settings-row-sub { font-size: .8rem; color: var(--muted); font-weight: 600; margin-top: 2px; text-align: right; }
  .toggle { width: 44px; height: 24px; border-radius: 12px; background: var(--g100); position: relative; cursor: pointer; transition: background .2s; border: none; flex-shrink: 0; }
  .toggle.on { background: var(--g400); }
  .toggle::after { content:''; position:absolute; top:3px; right:3px; width:18px; height:18px; border-radius:50%; background:#fff; transition: transform .2s; box-shadow: 0 1px 4px rgba(0,0,0,.15); }
  .toggle.on::after { transform: translateX(-20px); }

  .export-btn {
    display: flex; align-items: center; gap: 12px; flex-direction: row-reverse;
    width: 100%; border: 2px solid var(--g200); border-radius: var(--radius);
    background: var(--white); padding: 16px; cursor: pointer; margin-bottom: 10px;
    font-family: 'Heebo', sans-serif; font-size: 1rem; font-weight: 800; color: var(--g700);
    transition: background .15s; text-align: right;
  }
  .export-btn:hover { background: var(--g50); }
  .export-icon { font-size: 1.4rem; }

  /* ── Toast ── */
  .toast {
    position: fixed; bottom: 90px; left: 50%; transform: translateX(-50%);
    background: var(--g800); color: #fff; padding: 12px 22px; border-radius: 30px;
    font-size: .9rem; font-weight: 700; z-index: 1000;
    animation: toastAnim .3s ease;
    white-space: nowrap;
  }
  @keyframes toastAnim { from{opacity:0;transform:translateX(-50%) translateY(10px)} to{opacity:1;transform:translateX(-50%) translateY(0)} }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-thumb { background: var(--g200); border-radius: 4px; }
`;

// ─── Sample Data ─────────────────────────────────────────────────────
const STRAINS = [
  { id: 1, name: "OG Kush", thc: 22, company: "גרין ליף", type: "אינדיקה", helpScore: 87, notes: "מעולה להקלה על כאב בערב" },
  { id: 2, name: "Blue Dream", thc: 18, company: "קנאקו", type: "סאטיבה", helpScore: 74, notes: "טוב לחרדה ביום" },
  { id: 3, name: "שמן CBD 10%", thc: 0, company: "מדיקאלם", type: "CBD", helpScore: 91, notes: "מדורג ראשון להפחתת דלקת" },
];

const SYMPTOMS = [
  { id: 1, name: "כאב כרוני", severity: 7, trend: "improving", bestStrain: "שמן CBD 10%", key: "pain" },
  { id: 2, name: "חרדה", severity: 5, trend: "stable", bestStrain: "Blue Dream", key: "anxiety" },
  { id: 3, name: "נדודי שינה", severity: 8, trend: "improving", bestStrain: "OG Kush", key: "insomnia" },
];

const SIDE_EFFECTS = [
  { id: 1, name: "יובש בפה", frequency: 65, mainStrain: "OG Kush" },
  { id: 2, name: "ישנוניות", frequency: 40, mainStrain: "OG Kush" },
  { id: 3, name: "כאב ראש קל", frequency: 15, mainStrain: "Blue Dream" },
];

// ─── Components ────────────────────────────────────────────────────────
function ScaleSlider({ label, value, onChange, min = 0, max = 10 }) {
  return (
    <div className="field-row">
      <div className="field-label">{label}</div>
      <div className="scale-val">{value}</div>
      <input type="range" min={min} max={max} value={value} onChange={e => onChange(+e.target.value)} />
      <div className="slider-row"><span>ללא (0)</span><span>חמור (10)</span></div>
    </div>
  );
}

function OptionGrid({ label, options, value, onChange, cols = 2 }) {
  return (
    <div className="field-row">
      <div className="field-label">{label}</div>
      <div className="option-grid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {options.map(o => (
          <button key={o} className={`option-btn${value === o ? " selected" : ""}`} onClick={() => onChange(o)}>{o}</button>
        ))}
      </div>
    </div>
  );
}

function StepDots({ total, current }) {
  return (
    <div className="step-indicator">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className={`step-dot${i < current ? " done" : i === current ? " active" : ""}`} />
      ))}
    </div>
  );
}

// ─── Log Session ──────────────────────────────────────────────────────
function LogSession({ onDone, onMethodChange }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    strain: "", method: "", dosage: 1,
    environment: "", loudness: "", location: "",
    mood: 5, focus: 5, intent: "",
    symptoms: { pain: 5, anxiety: 5, insomnia: 5 },
  });

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }));
    if (k === "method") onMethodChange(v);
  };

  const STEPS = [
    <div className="log-step" key="s0">
      <StepDots total={5} current={0} />
      <div className="sec-header">
        <div className="sec-title">זן ושיטת צריכה</div>
        <div className="sec-sub">מה אתה משתמש היום?</div>
      </div>
      <OptionGrid label="זן" options={STRAINS.map(s => s.name)} value={form.strain} onChange={v => set("strain", v)} cols={1} />
      <OptionGrid label="שיטת צריכה" options={["ג'וינט", "וופורייזר", "שמן", "אכיל", "קפסולה", "טינקטורה"]} value={form.method} onChange={v => set("method", v)} />
      <div className="field-row">
        <div className="field-label">מינון</div>
        <div className="scale-val">{form.dosage} {form.method === "שמן" || form.method === "טינקטורה" ? "טיפות" : "יחידות"}</div>
        <input type="range" min={1} max={10} value={form.dosage} onChange={e => set("dosage", +e.target.value)} />
      </div>
    </div>,

    <div className="log-step" key="s1">
      <StepDots total={5} current={1} />
      <div className="sec-header">
        <div className="sec-title">סט – הסביבה</div>
        <div className="sec-sub">איפה ואיך?</div>
      </div>
      <OptionGrid label="סביבה" options={["בית", "בחוץ", "אצל חבר", "קליניקה"]} value={form.environment} onChange={v => set("environment", v)} />
      <OptionGrid label="רמת רעש" options={["שקט מוחלט", "שקט", "בינוני", "רועש"]} value={form.loudness} onChange={v => set("loudness", v)} />
      <OptionGrid label="לבד או עם אחרים?" options={["לבד", "בן/בת זוג", "חברים", "מטפל"]} value={form.location} onChange={v => set("location", v)} />
    </div>,

    <div className="log-step" key="s2">
      <StepDots total={5} current={2} />
      <div className="sec-header">
        <div className="sec-title">סטינג – מצב פנימי</div>
        <div className="sec-sub">איך אתה מרגיש עכשיו?</div>
      </div>
      <ScaleSlider label="מצב רוח (0 = נמוך מאוד, 10 = מצוין)" value={form.mood} onChange={v => set("mood", v)} />
      <ScaleSlider label="רמת ריכוז" value={form.focus} onChange={v => set("focus", v)} />
      <OptionGrid label="כוונת הסשן" options={["הקלה על כאב", "שינה", "הקלה על חרדה", "הרפיה", "תיאבון", "אחר"]} value={form.intent} onChange={v => set("intent", v)} />
    </div>,

    <div className="log-step" key="s3">
      <StepDots total={5} current={3} />
      <div className="sec-header">
        <div className="sec-title">לפני הסשן</div>
        <div className="sec-sub">דרג את הסימפטומים שלך כעת</div>
      </div>
      {SYMPTOMS.map(s => (
        <ScaleSlider key={s.id} label={s.name} value={form.symptoms[s.key] ?? 5}
          onChange={v => setForm(f => ({ ...f, symptoms: { ...f.symptoms, [s.key]: v } }))} />
      ))}
    </div>,

    <div className="log-step" key="s4">
      <StepDots total={5} current={4} />
      <div className="sec-header">
        <div className="sec-title">מוכן לתיעוד</div>
        <div className="sec-sub">סקירת הסשן שלך</div>
      </div>
      <div className="card">
        <div className="card-title">{form.strain || "—"}</div>
        <div className="card-row">
          {form.method && <span className="tag">{form.method}</span>}
          {form.intent && <span className="tag tag-green">{form.intent}</span>}
          {form.environment && <span className="tag">{form.environment}</span>}
        </div>
        <div style={{ marginTop: 12, fontSize: ".85rem", color: "var(--muted)", fontWeight: 600 }}>
          מצב רוח {form.mood}/10 · ריכוז {form.focus}/10 · מינון {form.dosage}
        </div>
      </div>
      <div style={{ fontSize: ".85rem", color: "var(--muted)", fontWeight: 600, margin: "16px 0 8px" }}>
        ⏱ תקבל תזכורת לתעד אפקטים אחרי {["שמן", "אכיל"].includes(form.method) ? "60 דקות" : "10 דקות"}.
      </div>
    </div>,
  ];

  return (
    <div className="page">
      {STEPS[step]}
      {step < STEPS.length - 1 && (
        <button className="btn-primary" onClick={() => setStep(s => s + 1)} disabled={step === 0 && !form.strain}>
          המשך ←
        </button>
      )}
      {step === STEPS.length - 1 && (
        <button className="btn-primary" onClick={onDone}>התחל סשן 🌿</button>
      )}
      {step > 0 && (
        <button className="btn-secondary" onClick={() => setStep(s => s - 1)}>→ חזור</button>
      )}
    </div>
  );
}

// ─── Timer ─────────────────────────────────────────────────────────
function TimerOverlay({ minutes, onDismiss, onLogEffect }) {
  const total = minutes * 60;
  const [left, setLeft] = useState(total);
  const done = left <= 0;

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => setLeft(l => Math.max(0, l - 1)), 1000);
    return () => clearInterval(t);
  }, [done]);

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");

  return (
    <div className="timer-overlay" onClick={e => e.stopPropagation()}>
      <div className="timer-card">
        <div className="timer-ring">{done ? "🔔" : "⏱"}</div>
        <div className="timer-title">{done ? "זמן לבדוק איך אתה מרגיש!" : "סשן פעיל"}</div>
        <div className="timer-sub">
          {done ? "כיצד אתה מרגיש עכשיו?" : `תיעוד האפקטים בעוד ${mm}:${ss}`}
        </div>
        {!done && <div className="timer-countdown">{mm}:{ss}</div>}
        {done ? (
          <>
            <button className="btn-primary" onClick={onLogEffect}>תעד אפקטים עכשיו</button>
            <button className="btn-secondary" onClick={onDismiss}>דלג לעת עתה</button>
          </>
        ) : (
          <button className="btn-secondary" onClick={onDismiss}>מזער טיימר</button>
        )}
      </div>
    </div>
  );
}

// ─── Log Effects ───────────────────────────────────────────────────────
function LogEffects({ onDone }) {
  const [symptoms, setSymptoms] = useState({ pain: 3, anxiety: 2, insomnia: 3 });
  const [sideEffects, setSideEffects] = useState([]);
  const SE = ["יובש בפה", "ישנוניות", "כאב ראש", "תיאבון מוגבר", "סחרחורת", "אופוריה"];

  return (
    <div className="page">
      <div className="sec-header">
        <div className="sec-title">אחרי הסשן</div>
        <div className="sec-sub">איך אתה מרגיש עכשיו?</div>
      </div>
      {SYMPTOMS.map(s => (
        <ScaleSlider key={s.id} label={`${s.name} (אחרי)`} value={symptoms[s.key] ?? 5}
          onChange={v => setSymptoms(p => ({ ...p, [s.key]: v }))} />
      ))}
      <div className="field-row">
        <div className="field-label">תופעות לוואי שחווית</div>
        <div className="option-grid">
          {SE.map(e => (
            <button key={e} className={`option-btn${sideEffects.includes(e) ? " selected" : ""}`}
              onClick={() => setSideEffects(p => p.includes(e) ? p.filter(x => x !== e) : [...p, e])}>
              {e}
            </button>
          ))}
        </div>
      </div>
      <button className="btn-primary" onClick={onDone}>שמור וסיים ✓</button>
    </div>
  );
}

// ─── Strain Book ──────────────────────────────────────────────────────
function StrainBook() {
  return (
    <div className="page">
      <div className="sec-header">
        <div className="sec-title">ספר הזנים</div>
        <div className="sec-sub">{STRAINS.length} זנים מתועדים</div>
      </div>
      {STRAINS.map(s => (
        <div key={s.id} className="card strain-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <span className="thc-badge">{s.thc}% THC</span>
            <div style={{ textAlign: "right" }}>
              <div className="card-title">{s.name}</div>
              <div className="card-sub">{s.company}</div>
            </div>
          </div>
          <div className="card-row">
            <span className="tag">{s.type}</span>
            <span className="tag tag-green">עוזר {s.helpScore}%</span>
          </div>
          <div style={{ fontSize: ".82rem", color: "var(--muted)", marginTop: 10, fontWeight: 600, textAlign: "right" }}>{s.notes}</div>
        </div>
      ))}
      <button className="btn-secondary" style={{ marginTop: 8 }}>+ הוסף זן</button>
    </div>
  );
}

// ─── Symptoms Page ──────────────────────────────────────────────────────
function SymptomsPage() {
  return (
    <div className="page">
      <div className="sec-header">
        <div className="sec-title">סימפטומים</div>
        <div className="sec-sub">המצבים הרפואיים שלך</div>
      </div>
      {SYMPTOMS.map(s => (
        <div key={s.id} className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, flexDirection: "row-reverse" }}>
            <div className="card-title">{s.name}</div>
            <span className={`tag${s.trend === "improving" ? " tag-green" : ""}`}>
              {s.trend === "improving" ? "↓ משתפר" : "→ יציב"}
            </span>
          </div>
          <div className="symptom-row">
            <div style={{ fontSize: ".85rem", fontWeight: 800, color: s.severity > 6 ? "#ef4444" : "var(--g500)" }}>{s.severity}/10</div>
            <div className="severity-dots">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className={`dot${i < s.severity ? (s.severity > 6 ? " high" : " on") : ""}`} />
              ))}
            </div>
            <div className="card-sub" style={{ flex: 0 }}>חומרה</div>
          </div>
          <div style={{ fontSize: ".82rem", color: "var(--muted)", fontWeight: 600, textAlign: "right" }}>הכי טוב עם: {s.bestStrain}</div>
        </div>
      ))}
      <button className="btn-secondary" style={{ marginTop: 8 }}>+ הוסף סימפטום</button>
    </div>
  );
}

// ─── Side Effects Page ────────────────────────────────────────────────────
function SideEffectsPage() {
  return (
    <div className="page">
      <div className="sec-header">
        <div className="sec-title">תופעות לוואי</div>
        <div className="sec-sub">על פני כל הסשנים</div>
      </div>
      {SIDE_EFFECTS.map(e => (
        <div key={e.id} className="card">
          <div className="card-title" style={{ textAlign: "right" }}>{e.name}</div>
          <div className="bar-row" style={{ marginTop: 10 }}>
            <div className="bar-pct">{e.frequency}%</div>
            <div className="bar-track" style={{ flex: 1 }}>
              <div className="bar-fill" style={{ width: `${e.frequency}%` }} />
            </div>
          </div>
          <div className="card-sub" style={{ textAlign: "right" }}>בעיקר עם {e.mainStrain}</div>
        </div>
      ))}
    </div>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────
function Dashboard() {
  return (
    <div className="page">
      <div className="sec-header">
        <div className="sec-title">דשבורד</div>
        <div className="sec-sub">30 ימים אחרונים · 24 סשנים</div>
      </div>

      <div className="dash-kpi-row">
        <div className="kpi-card"><div className="kpi-val">24</div><div className="kpi-label">סשנים</div></div>
        <div className="kpi-card"><div className="kpi-val">-34%</div><div className="kpi-label">ממוצע כאב</div></div>
        <div className="kpi-card"><div className="kpi-val">91%</div><div className="kpi-label">הקלה מקסימלית</div></div>
        <div className="kpi-card"><div className="kpi-val">ערב</div><div className="kpi-label">זמן אופטימלי</div></div>
      </div>

      <div className="trend-card">
        <div className="trend-title">🌿 יעילות הזנים</div>
        {[["שמן CBD 10%", 91], ["OG Kush", 87], ["Blue Dream", 74]].map(([n, p]) => (
          <div key={n} className="bar-row">
            <div className="bar-label">{n}</div>
            <div className="bar-track"><div className="bar-fill" style={{ width: `${p}%` }} /></div>
            <div className="bar-pct">{p}%</div>
          </div>
        ))}
      </div>

      <div className="trend-card">
        <div className="trend-title">💡 תובנות מרכזיות</div>
        {[
          "שמן CBD הכי יעיל לכאב בשעות הערב",
          "חרדה נמוכה ביותר עם Blue Dream + סביבה שקטה",
          "השינה השתפרה ב-40% בשבועיים האחרונים",
        ].map(i => (
          <div key={i} style={{ fontSize: ".85rem", color: "var(--muted)", fontWeight: 600, padding: "6px 0", borderBottom: "1px solid var(--g100)", textAlign: "right" }}>{i}</div>
        ))}
      </div>

      <div className="trend-card">
        <div className="trend-title">🕐 תנאים אופטימליים</div>
        <div style={{ textAlign: "right" }}>
          {["סשן ערב", "סביבת בית", "כוונת הרפיה", "סביבה שקטה"].map(c => (
            <span key={c} className="insight-chip">✓ {c}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Settings Page ────────────────────────────────────────────────────────
function SettingsPage({ showToast }) {
  const [toggles, setToggles] = useState({ notifications: true, research: true });
  const tog = k => setToggles(t => ({ ...t, [k]: !t[k] }));

  return (
    <div className="page">
      <div className="sec-header">
        <div className="sec-title">הגדרות</div>
      </div>

      <div className="settings-section">
        <div className="settings-label">חשבון</div>
        <div className="settings-row">
          <button className="toggle" style={{ visibility: "hidden" }} />
          <div style={{ textAlign: "right" }}>
            <div className="settings-row-label">👤 מטופל</div>
            <div className="settings-row-sub">יוחנן ד. · חשבון Google</div>
          </div>
          <span className="tag tag-green">מחובר</span>
        </div>
        <div className="settings-row">
          <button className="toggle" style={{ visibility: "hidden" }} />
          <div className="settings-row-label">החלף חשבון</div>
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-label">העדפות</div>
        {[
          ["תזכורות והתראות", "קבל התראות עבור בדיקת סשן בזמן", "notifications"],
          ["שתף למחקר", "נתונים אנונימיים לשיפור הטיפול", "research"],
        ].map(([label, sub, key]) => (
          <div key={key} className="settings-row">
            <button className={`toggle${toggles[key] ? " on" : ""}`} onClick={() => tog(key)} />
            <div style={{ textAlign: "right" }}>
              <div className="settings-row-label">{label}</div>
              <div className="settings-row-sub">{sub}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="settings-section">
        <div className="settings-label">ייצוא נתונים</div>
        <button className="export-btn" onClick={() => showToast("📊 מכין קובץ Excel…")}>
          <span className="export-icon">📊</span> הורד כ-Excel (xlsx.)
        </button>
        <button className="export-btn" onClick={() => showToast("📄 מכין PDF…")}>
          <span className="export-icon">📄</span> הורד דשבורד כ-PDF
        </button>
      </div>

      <div style={{ textAlign: "center", color: "var(--muted)", fontSize: ".78rem", fontWeight: 600, marginTop: 8 }}>
        CannaDocs גרסה 1.0 · לשימוש רפואי בלבד
      </div>
    </div>
  );
}

// ─── Home Page ────────────────────────────────────────────────────────
function Home({ onLog }) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "בוקר טוב" : hour < 18 ? "צהריים טובים" : "ערב טוב";

  return (
    <div className="page">
      <div className="home-greeting">{greeting} 👋</div>
      <div className="home-title">מוכן לתעד<br />את הסשן שלך?</div>

      <button className="btn-log" onClick={onLog}>
        <span className="btn-log-icon">🌿</span>
        תעד סשן
        <span className="btn-log-sub">לחץ להתחלת סשן חדש</span>
      </button>

      <div className="quick-grid">
        {[
          { icon: "📚", label: "ספר הזנים", sub: `${STRAINS.length} זנים`, page: "strains" },
          { icon: "💊", label: "סימפטומים", sub: `${SYMPTOMS.length} מעוקבים`, page: "symptoms" },
          { icon: "⚠️", label: "תופעות לוואי", sub: `${SIDE_EFFECTS.length} מתועדות`, page: "effects" },
          { icon: "📊", label: "דשבורד", sub: "צפה במגמות", page: "dashboard" },
        ].map(({ icon, label, sub, page }) => (
          <button key={page} className="quick-btn" onClick={() => onLog(page)}>
            <span className="quick-btn-icon">{icon}</span>
            <span className="quick-btn-label">{label}</span>
            <span className="quick-btn-sub">{sub}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Main App Component ───────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [timer, setTimer] = useState(null);
  const [toast, setToast] = useState(null);
  const [method, setMethod] = useState("ג'וינט");

  const showToast = msg => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const handleLogDone = () => {
    const mins = ["שמן", "אכיל"].includes(method) ? 60 : 10;
    setTimer({ minutes: mins });
    setPage("home");
    showToast("הסשן התחיל! טיימר הופעל ✓");
  };

  const handleMethodChange = newMethod => {
    setMethod(newMethod);
  };

  const navItems = [
    { id: "home", icon: "🏠", label: "בית" },
    { id: "strains", icon: "📚", label: "זנים" },
    { id: "symptoms", icon: "💊", label: "סימפטומים" },
    { id: "dashboard", icon: "📊", label: "דשבורד" },
    { id: "settings", icon: "⚙️", label: "הגדרות" },
  ];

  const handleHomeNav = dest => {
    if (typeof dest === "string" && dest !== "home") setPage(dest);
    else setPage("log");
  };

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <div className="topbar">
          <div className="avatar">🌿</div>
          <div className="topbar-logo">קנה<span>דוקס</span></div>
        </div>

        {page === "home" && <Home onLog={handleHomeNav} />}
        {page === "log" && <LogSession onDone={handleLogDone} onMethodChange={handleMethodChange} />}
        {page === "effects" && <SideEffectsPage />}
        {page === "strains" && <StrainBook />}
        {page === "symptoms" && <SymptomsPage />}
        {page === "dashboard" && <Dashboard />}
        {page === "settings" && <SettingsPage showToast={showToast} />}
        {page === "logeffects" && <LogEffects onDone={() => { setPage("home"); showToast("האפקטים נשמרו! 🌿"); }} />}

        <div className="bottom-nav">
          {navItems.map(n => (
            <button key={n.id} className={`nav-btn${page === n.id ? " active" : ""}`} onClick={() => setPage(n.id)}>
              <span className="nav-btn-icon">{n.icon}</span>
              {n.label}
            </button>
          ))}
        </div>

        {timer && (
          <TimerOverlay
            minutes={timer.minutes}
            onDismiss={() => setTimer(null)}
            onLogEffect={() => { setTimer(null); setPage("logeffects"); }}
          />
        )}

        {toast && <div className="toast">{toast}</div>}
      </div>
    </>
  );
}
