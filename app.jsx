import { useState } from "react";

const F1_TRACKS = [
  { name: "Bahrain", laps: 57 }, { name: "Saudi Arabia", laps: 50 }, { name: "Australia", laps: 58 },
  { name: "Japan", laps: 53 }, { name: "China", laps: 56 }, { name: "Miami", laps: 57 },
  { name: "Imola", laps: 63 }, { name: "Monaco", laps: 78 }, { name: "Canada", laps: 70 },
  { name: "Spain", laps: 66 }, { name: "Austria", laps: 71 }, { name: "United Kingdom", laps: 52 },
  { name: "Hungary", laps: 70 }, { name: "Belgium", laps: 44 }, { name: "Netherlands", laps: 72 },
  { name: "Monza", laps: 53 }, { name: "Baku", laps: 51 }, { name: "Singapore", laps: 62 },
  { name: "Austin", laps: 56 }, { name: "Mexico", laps: 71 }, { name: "Brazil", laps: 71 },
  { name: "Las Vegas", laps: 50 }, { name: "Qatar", laps: 57 }, { name: "Abu Dhabi", laps: 58 },
];

const s = {
  wrap:     { background: "#0f172a", color: "#f8fafc", fontFamily: "system-ui,sans-serif", minHeight: "100vh", padding: "1.25rem", boxSizing: "border-box" },
  box:      { maxWidth: 1200, margin: "0 auto", background: "#1e293b", borderRadius: "1rem", border: "1px solid #334155", padding: "1.25rem" },
  topbar:   { display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #334155", paddingBottom: "1.25rem", marginBottom: "1.25rem", flexWrap: "wrap", gap: "1rem" },
  title:    { margin: 0, fontSize: "1.5rem", fontWeight: 900, textTransform: "uppercase", letterSpacing: 1, color: "#fff" },
  controls: { display: "flex", gap: "1.5rem", alignItems: "center", flexWrap: "wrap" },
  cg:       { display: "flex", flexDirection: "column", gap: 4 },
  clabel:   { fontSize: "0.65rem", color: "#94a3b8", textTransform: "uppercase", fontWeight: "bold", letterSpacing: 1 },
  select:   { padding: "0.4rem 0.6rem", background: "#020617", color: "#fff", border: "1px solid #475569", borderRadius: 4, fontSize: "0.85rem", cursor: "pointer" },
  grid:     { display: "grid", gridTemplateColumns: "220px 1fr 1fr", gap: "0.75rem" },
  hcell:    { padding: "0.75rem", textAlign: "center", background: "#0f172a", borderRadius: "0.5rem", fontWeight: 900, fontSize: "1.3rem", letterSpacing: 2, border: "1px solid #334155" },
  lcell:    { padding: "1.25rem 0.75rem", display: "flex", flexDirection: "column", justifyContent: "center", borderBottom: "1px solid #334155" },
  dcell:    { padding: "1rem 0.75rem", background: "#0f172a", borderRadius: "0.5rem", border: "1px solid #334155", display: "flex", flexDirection: "column", gap: "0.75rem" },
  igrid:    { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" },
  icol:     { display: "flex", flexDirection: "column", alignItems: "center", gap: 3 },
  ih:       { fontSize: "0.6rem", color: "#94a3b8", fontWeight: "bold", letterSpacing: 1 },
  inp:      { width: "100%", background: "#020617", color: "#fff", border: "1px solid #475569", padding: "0.4rem", borderRadius: 4, textAlign: "center", fontSize: "0.95rem", fontWeight: "bold", boxSizing: "border-box" },
  fuelbox:  { display: "flex", flexDirection: "column", gap: "0.5rem", background: "#431407", padding: "0.65rem", borderRadius: "0.5rem", border: "1px solid #9a3412" },
  frow:     { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" },
  hier:     { display: "flex", gap: "0.5rem", marginTop: 4 },
  eblock:   { flex: 1, background: "#082f49", padding: "0.65rem", borderRadius: "0.5rem", textAlign: "center", border: "1px solid #0284c7", display: "flex", flexDirection: "column", justifyContent: "center" },
  iblock:   { flex: 1, background: "#431407", padding: "0.65rem", borderRadius: "0.5rem", textAlign: "center", border: "1px solid #ea580c", display: "flex", flexDirection: "column", justifyContent: "center" },
};

function calcPhysics(d, laps, iceEff, genEff) {
  const fuelMjLap      = (d.fuelKg * d.density) / laps;
  const usableCombLap  = fuelMjLap * (iceEff / 100);
  const trueElecLap    = d.mgukLap + d.mguhLap;

  const greenwashLoss  = d.superLap * (1 - genEff / 100);
  const netElecLap     = Math.max(0, trueElecLap - greenwashLoss);
  const pureIceLap     = Math.max(0, usableCombLap - d.superLap);

  const totalLap       = netElecLap + greenwashLoss + pureIceLap;

  const pctNetElec     = totalLap > 0 ? (netElecLap    / totalLap) * 100 : 0;
  const pctGreenLoss   = totalLap > 0 ? (greenwashLoss / totalLap) * 100 : 0;
  const pctPureIce     = totalLap > 0 ? (pureIceLap    / totalLap) * 100 : 0;

  return {
    trueElecLap, greenwashLoss, netElecLap, pureIceLap,
    totalLap, totalGp: totalLap * laps,
    pctNetElec, pctGreenLoss, pctPureIce,
  };
}

const fmt = (v, d = 2) => Number(v).toFixed(d);

function InputRow({ d, setEra, lapField, laps, disabled, inputStyle = {} }) {
  return (
    <div style={{ ...s.igrid, opacity: disabled ? 0.35 : 1, pointerEvents: disabled ? "none" : "auto" }}>
      <div style={s.icol}>
        <span style={s.ih}>PER LAP (MJ)</span>
        <input type="number" value={fmt(d[lapField])} disabled={disabled}
          style={{ ...s.inp, ...inputStyle }}
          onChange={e => setEra(p => ({ ...p, [lapField]: parseFloat(e.target.value) || 0 }))} />
      </div>
      <div style={s.icol}>
        <span style={s.ih}>FULL GP (MJ)</span>
        <input type="number" value={fmt(d[lapField] * laps)} disabled={disabled}
          style={{ ...s.inp, ...inputStyle }}
          onChange={e => setEra(p => ({ ...p, [lapField]: (parseFloat(e.target.value) || 0) / laps }))} />
      </div>
    </div>
  );
}

function FuelRow({ d, setEra }) {
  return (
    <div style={s.fuelbox}>
      <div style={s.frow}>
        <span style={{ fontSize: "0.65rem", color: "#fdba74", fontWeight: "bold", flex: 1 }}>FUEL MASS (KG)</span>
        <input type="number" value={fmt(d.fuelKg, 1)}
          style={{ ...s.inp, width: 90, background: "#2a0a04", borderColor: "#c2410c" }}
          onChange={e => setEra(p => ({ ...p, fuelKg: parseFloat(e.target.value) || 0 }))} />
      </div>
      <div style={s.frow}>
        <span style={{ fontSize: "0.65rem", color: "#fdba74", fontWeight: "bold", flex: 1 }}>DENSITY (MJ/KG)</span>
        <input type="number" step="0.1" value={d.density}
          style={{ ...s.inp, width: 90, background: "#2a0a04", borderColor: "#c2410c" }}
          onChange={e => setEra(p => ({ ...p, density: parseFloat(e.target.value) || 0 }))} />
      </div>
      <div style={{ height: 1, background: "#7c2d12", margin: "0.2rem 0" }} />
      <div style={s.frow}>
        <span style={{ fontSize: "0.65rem", color: "#fff", fontWeight: 900, flex: 1 }}>TOTAL ENERGY (MJ)</span>
        <input type="number" value={fmt(d.fuelKg * d.density, 0)}
          style={{ ...s.inp, width: 90, background: "#f97316", color: "#000", borderColor: "#ea580c" }}
          onChange={e => {
            const mj = parseFloat(e.target.value) || 0;
            setEra(p => ({ ...p, fuelKg: p.density > 0 ? mj / p.density : 0 }));
          }} />
      </div>
    </div>
  );
}

function PctPill({ value, color, label }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: "0.55rem", color: "#64748b", fontWeight: "bold", textTransform: "uppercase", letterSpacing: 1 }}>{label}</div>
      <div style={{ fontSize: "1.05rem", fontWeight: 900, color }}>{fmt(value, 1)}%</div>
    </div>
  );
}

function VisCell({ p, accent }) {
  return (
    <div style={{ ...s.dcell, borderColor: accent }}>

      {/* Header totals */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <span style={{ fontSize: "1.6rem", fontWeight: 900, color: "#fff" }}>
          {fmt(p.totalLap)} <span style={{ fontSize: "0.75rem", color: "#94a3b8" }}>MJ/LAP</span>
        </span>
        <span style={{ fontSize: "0.9rem", fontWeight: "bold", color: "#94a3b8" }}>
          {fmt(p.totalGp, 0)} <span style={{ fontSize: "0.65rem" }}>GP Total</span>
        </span>
      </div>

      {/* Stacked bar */}
      <div style={{ display: "flex", width: "100%", height: "1.5rem", borderRadius: 4, overflow: "hidden", background: "#334155" }}>
        <div style={{ width: `${p.pctNetElec}%`,   background: "#06b6d4", transition: "width 0.15s" }} />
        <div style={{ width: `${p.pctGreenLoss}%`, background: "#dc2626", transition: "width 0.15s" }} />
        <div style={{ width: `${p.pctPureIce}%`,   background: "#f97316", transition: "width 0.15s" }} />
      </div>

      {/* Percentage labels under bar */}
      <div style={{ display: "flex", justifyContent: "space-between", padding: "0 2px" }}>
        <PctPill value={p.pctNetElec}   color="#06b6d4" label="Net Elec" />
        <PctPill value={p.pctGreenLoss} color="#dc2626" label="GW Loss" />
        <PctPill value={p.pctPureIce}   color="#f97316" label="Pure ICE" />
      </div>

      {/* Detail blocks */}
      <div style={s.hier}>

        {/* Electric detail */}
        <div style={s.eblock}>
          <div style={{ fontSize: "0.58rem", color: "#7dd3fc", fontWeight: "bold", textTransform: "uppercase" }}>Electric</div>
          <div style={{ fontSize: "0.6rem", color: "#64748b", marginTop: 4 }}>Gross</div>
          <div style={{ fontSize: "1rem", color: "#fff", fontWeight: 900 }}>{fmt(p.trueElecLap)} MJ</div>
          <div style={{ height: 1, background: "#0284c7", margin: "5px 0" }} />
          <div style={{ fontSize: "0.6rem", color: "#fca5a5" }}>− GW Loss</div>
          <div style={{ fontSize: "1rem", color: "#dc2626", fontWeight: 900 }}>−{fmt(p.greenwashLoss)} MJ</div>
          <div style={{ height: 1, background: "#0284c7", margin: "5px 0" }} />
          <div style={{ fontSize: "0.6rem", color: "#7dd3fc" }}>Net</div>
          <div style={{ fontSize: "1.1rem", color: "#06b6d4", fontWeight: 900 }}>{fmt(p.netElecLap)} MJ</div>
        </div>

        {/* ICE detail */}
        <div style={s.iblock}>
          <div style={{ fontSize: "0.58rem", color: "#fdba74", fontWeight: "bold", textTransform: "uppercase" }}>Pure ICE</div>
          <div style={{ fontSize: "1.3rem", color: "#fff", fontWeight: 900, marginTop: 6 }}>{fmt(p.pureIceLap)} MJ</div>
          <div style={{ fontSize: "0.65rem", color: "#94a3b8", marginTop: 4 }}>{fmt(p.pctPureIce, 1)}% of total</div>
        </div>

      </div>
    </div>
  );
}

// Small muted override field — unobtrusive but editable
function OverrideField({ label, value, onChange, placeholder }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <span style={{ fontSize: "0.55rem", color: "#475569", textTransform: "uppercase", fontWeight: "bold", letterSpacing: 1 }}>{label}</span>
      <input
        type="number"
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        style={{
          width: 64,
          background: "transparent",
          color: "#64748b",
          border: "1px dashed #334155",
          borderRadius: 4,
          padding: "0.3rem 0.4rem",
          fontSize: "0.8rem",
          textAlign: "center",
          fontWeight: "bold",
          boxSizing: "border-box",
        }}
      />
    </div>
  );
}

export default function F1PhysicsDashboard() {
  const [trackIdx,    setTrackIdx]    = useState(0);
  const [iceEff,      setIceEff]      = useState(50);
  const [genEff,      setGenEff]      = useState(90);
  const [lapOverride, setLapOverride] = useState('');
  const [e25, setE25] = useState({ mgukLap: 2.0, mguhLap: 5.0, superLap: 0.0, fuelKg: 110, density: 44 });
  const [e26, setE26] = useState({ mgukLap: 4.5, mguhLap: 0.0, superLap: 4.0, fuelKg: 75,  density: 42 });

  const baseLaps = F1_TRACKS[trackIdx].laps;
  const laps     = lapOverride !== '' && Number(lapOverride) > 0 ? Number(lapOverride) : baseLaps;

  const p25 = calcPhysics(e25, laps, iceEff, genEff);
  const p26 = calcPhysics(e26, laps, iceEff, genEff);

  return (
    <div style={s.wrap}>
      <div style={s.box}>

        <div style={s.topbar}>
          <h1 style={s.title}>F1 Power Unit Efficiency Calculator Pro</h1>
          <div style={s.controls}>

            {/* Circuit + lap override grouped together */}
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={s.clabel}>Circuit Select</span>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <select style={s.select} value={trackIdx} onChange={e => { setTrackIdx(Number(e.target.value)); setLapOverride(''); }}>
                  {F1_TRACKS.map((t, i) => <option key={i} value={i}>{t.name} ({t.laps} laps)</option>)}
                </select>
                <OverrideField
                  label="Laps ↗"
                  value={lapOverride}
                  placeholder={String(baseLaps)}
                  onChange={e => setLapOverride(e.target.value)}
                />
              </div>
            </div>

            <div style={s.cg}>
              <span style={s.clabel}>ICE Efficiency (%)</span>
              <input type="number" value={iceEff} step="1"
                style={{ ...s.inp, width: 80, color: "#f97316" }}
                onChange={e => setIceEff(Number(e.target.value))} />
            </div>
            <div style={s.cg}>
              <span style={s.clabel}>Generator Eff (%)</span>
              <input type="number" value={genEff} step="1"
                style={{ ...s.inp, width: 80, color: "#ec4899" }}
                onChange={e => setGenEff(Number(e.target.value))} />
            </div>
          </div>
        </div>

        <div style={s.grid}>

          <div />
          <div style={{ ...s.hcell, color: "#e0f2fe", borderColor: "#0ea5e9" }}>2025 REGS</div>
          <div style={{ ...s.hcell, color: "#fbcfe8", borderColor: "#db2777" }}>2026 REGS</div>

          {/* NET OUTPUT ROW */}
          <div style={s.lcell}>
            <div style={{ color: "#fff", fontWeight: "bold", fontSize: "1.1rem", textTransform: "uppercase" }}>Net Output</div>
            <div style={{ fontSize: "0.72rem", color: "#94a3b8", marginTop: "0.6rem", lineHeight: 2 }}>
              <span style={{ color: "#06b6d4", fontWeight: "bold" }}>■ Net Electric</span><br />
              <span style={{ color: "#dc2626", fontWeight: "bold" }}>■ Greenwash Loss</span><br />
              <span style={{ color: "#f97316", fontWeight: "bold" }}>■ Pure ICE</span>
            </div>
          </div>
          <VisCell p={p25} accent="#0ea5e9" />
          <VisCell p={p26} accent="#db2777" />

          {/* MGU-K */}
          <div style={s.lcell}>
            <div style={{ color: "#06b6d4", fontWeight: "bold", fontSize: "0.95rem", textTransform: "uppercase" }}>MGU-K Braking</div>
            <div style={{ fontSize: "0.72rem", color: "#64748b" }}>Kinetic Recovery</div>
            {/* Electric total summary */}
            <div style={{ marginTop: 8, display: "flex", gap: 6, alignItems: "baseline" }}>
              <span style={{ fontSize: "0.6rem", color: "#475569", textTransform: "uppercase", fontWeight: "bold" }}>Total elec/lap</span>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <span style={{ fontSize: "0.85rem", color: "#06b6d4", fontWeight: 900 }}>{fmt(p25.trueElecLap)} <span style={{ fontSize: "0.6rem", color: "#475569" }}>MJ</span></span>
              <span style={{ fontSize: "0.85rem", color: "#fbcfe8", fontWeight: 900 }}>{fmt(p26.trueElecLap)} <span style={{ fontSize: "0.6rem", color: "#475569" }}>MJ</span></span>
            </div>
          </div>
          <div style={s.dcell}><InputRow d={e25} setEra={setE25} lapField="mgukLap" laps={laps} /></div>
          <div style={s.dcell}><InputRow d={e26} setEra={setE26} lapField="mgukLap" laps={laps} /></div>

          {/* MGU-H — 2026 disabled */}
          <div style={s.lcell}>
            <div style={{ color: "#06b6d4", fontWeight: "bold", fontSize: "0.95rem", textTransform: "uppercase" }}>MGU-H Harvest</div>
            <div style={{ fontSize: "0.72rem", color: "#64748b" }}>Exhaust Heat Recovery</div>
          </div>
          <div style={s.dcell}><InputRow d={e25} setEra={setE25} lapField="mguhLap" laps={laps} /></div>
          <div style={s.dcell}><InputRow d={e26} setEra={setE26} lapField="mguhLap" laps={laps} disabled /></div>

          {/* SUPERCLIPPING — 2025 locked at 0 */}
          <div style={s.lcell}>
            <div style={{ color: "#dc2626", fontWeight: 900, fontSize: "1.05rem", textTransform: "uppercase" }}>Superclipping Level</div>
            <div style={{ fontSize: "0.62rem", color: "#475569", marginTop: 6, lineHeight: 1.7 }}>
              Loss = superLap × (1 − genEff)<br />
              Subtracts from electric output
            </div>
          </div>
          <div style={s.dcell}><InputRow d={e25} setEra={setE25} lapField="superLap" laps={laps} disabled /></div>
          <div style={{ ...s.dcell, borderColor: "#991b1b" }}>
            <InputRow d={e26} setEra={setE26} lapField="superLap" laps={laps}
              inputStyle={{ borderColor: "#dc2626" }} />
          </div>

          {/* FUEL */}
          <div style={s.lcell}>
            <div style={{ color: "#f97316", fontWeight: "bold", fontSize: "0.95rem", textTransform: "uppercase" }}>Combustion Fuel</div>
            <div style={{ fontSize: "0.72rem", color: "#64748b" }}>Total Race Allowance Override</div>
          </div>
          <div style={s.dcell}><FuelRow d={e25} setEra={setE25} /></div>
          <div style={s.dcell}><FuelRow d={e26} setEra={setE26} /></div>

        </div>
      </div>
    </div>
  );
}
