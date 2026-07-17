ChatGPT Plus




Yesterday 3:36 PM

f1-power-unit-2026-vs-2025 (2).html
File
This seems wrong? I think fuel flow might be literally calculated per hour, while in reality it is always adjusted to match any period? 

Worked for 6m 40s
Fixed. The SC section now separates the full energy chain:

Fuel input to SC: chemical fuel energy consumed

Normal ICE thermal loss: ordinary combustion inefficiency

ICE shaft energy to generator: mechanical power available after combustion losses

SC conversion loss: only the additional shaft-to-electric loss

Electric delivered: usable SC electrical energy

“SC waste” is no longer used as a bucket for all fuel losses. The charts, comparison panel, legend, input summary, and tooltips now use the clearer accounting. The JSX syntax check passed.

f1-power-unit-2026-vs-2025-full-app-sc-accounting-fixed.html



Good. Bedcause everything amber/red/yellow IS conbustion, so seems honest and clrear. COmbined they are what pure ICE putput would be

Worked for 34s
Yes, with one important accounting distinction:

SC electric + SC conversion loss equals the ICE shaft output that could have gone directly to propulsion.

Add normal ICE thermal loss, and the result equals the total chemical fuel energy used for SC, not pure ICE output.

So:

E
SC electric
+
E
conversion loss
=
E
equivalent direct ICE output
E 
SC electric
​
 +E 
conversion loss
​
 =E 
equivalent direct ICE output
​
 
and:

E
thermal loss
+
E
conversion loss
+
E
SC electric
=
E
fuel used for SC
E 
thermal loss
​
 +E 
conversion loss
​
 +E 
SC electric
​
 =E 
fuel used for SC
​
 
That makes the honest interpretation:

Blue regen is genuinely recovered energy.

Amber SC electricity is still combustion-origin.

Red conversion loss is the extra penalty for routing shaft power through the generator.

Orange thermal loss is ordinary combustion inefficiency.

The fuel input figure should be displayed as the parent total, not added again to its components. Otherwise it would double-count the same energy.

A particularly clear extra line in the app would be:

Equivalent direct ICE output from SC fuel: X MJ/lap
SC electric plus conversion loss. This is the shaft energy that could have driven the car directly instead.

That exposes the central tradeoff neatly: the generator does not create additional combustion energy, it repackages some shaft power as electricity and loses a slice during conversion.


One more thing: We houdl add an honest split based on actual "to wheel" source. So we DO consider SC electric, but the real sustained level based on energy we have. Makes sense?

Worked for 2m 30s
Yes, that distinction makes sense. I added two separate honest views:

Energy-origin split: recovered energy versus combustion-origin energy. SC electricity remains combustion-origin here.

Actual to-wheel sustained split: direct ICE versus electric-motor delivery. SC electricity counts as electric here because that is how it reaches the wheels.

The new to-wheel split uses the modeled sustainable WOT output, constrained by:

Actual lap energy available

Two-zone fuel allocation

Fuel-flow ceiling

Electric deployment limits

It appears as a dedicated bar beneath sustained power and in the 2025/2026 comparison panel. The JSX passes the parse/transpile check.

f1-power-unit-2026-vs-2025-full-app-wheel-source-split.html



Library
/
f1-power-unit-2026-vs-2025-full-app-wheel-source-split.html




<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>F1 Power Unit Efficiency Calculator</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.2.0/umd/react.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.2.0/umd/react-dom.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.23.2/babel.min.js"></script>
<style>
  html, body { margin: 0; padding: 0; background: #070B14; }
  * { box-sizing: border-box; }
  /* hide number input spinners to match the app's clean look */
  input[type=number]::-webkit-inner-spin-button,
  input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
  input[type=number] { -moz-appearance: textfield; }
</style>
</head>
<body>
<div id="root"></div>
<script type="text/babel" data-presets="react">
const { useState, useRef, useEffect } = React;

const TRACKS = [
  { name: "★ Baseline Nice Numbers Raceway", laps: 65, lapTime: 90.0, throttle: 65 },
  { name: "Bahrain",        laps: 57, lapTime: 93.5,  throttle: 65 },
  { name: "Saudi Arabia",   laps: 50, lapTime: 90.0,  throttle: 79 },
  { name: "Australia",      laps: 58, lapTime: 81.0,  throttle: 72 },
  { name: "Japan",          laps: 53, lapTime: 92.0,  throttle: 65 },
  { name: "China",          laps: 56, lapTime: 96.5,  throttle: 56 },
  { name: "Miami",          laps: 57, lapTime: 90.5,  throttle: 58 },
  { name: "Imola",          laps: 63, lapTime: 77.0,  throttle: 71 },
  { name: "Monaco",         laps: 78, lapTime: 74.0,  throttle: 34 },
  { name: "Canada",         laps: 70, lapTime: 75.5,  throttle: 60 },
  { name: "Spain",          laps: 66, lapTime: 80.0,  throttle: 68 },
  { name: "Austria",        laps: 71, lapTime: 66.5,  throttle: 73 },
  { name: "United Kingdom", laps: 52, lapTime: 89.0,  throttle: 70 },
  { name: "Hungary",        laps: 70, lapTime: 80.5,  throttle: 55 },
  { name: "Belgium",        laps: 44, lapTime: 106.0, throttle: 73 },
  { name: "Netherlands",    laps: 72, lapTime: 73.5,  throttle: 65 },
  { name: "Monza",          laps: 53, lapTime: 82.0,  throttle: 76 },
  { name: "Baku",           laps: 51, lapTime: 106.0, throttle: 56 },
  { name: "Singapore",      laps: 62, lapTime: 100.0, throttle: 50 },
  { name: "Austin",         laps: 56, lapTime: 97.5,  throttle: 62 },
  { name: "Mexico",         laps: 71, lapTime: 80.5,  throttle: 58 },
  { name: "Brazil",         laps: 71, lapTime: 72.0,  throttle: 65 },
  { name: "Las Vegas",      laps: 50, lapTime: 97.0,  throttle: 78 },
  { name: "Qatar",          laps: 57, lapTime: 84.0,  throttle: 72 },
  { name: "Abu Dhabi",      laps: 58, lapTime: 88.0,  throttle: 60 },
];

// Contrast-tuned palette for dark-background readability
const C = {
  elec:   "#60A5FA",
  scElec: "#FCD34D",
  ice:    "#FB923C",
  waste:  "#EF6A5B",
  wasteLt:"#F59E0B",
  bg:     "#070B14",
  surf:   "#0F1623",
  surf2:  "#141E2E",
  surf3:  "#1E2E44",
  border: "#49658F",
  border2:"#6686B3",
  text:   "#F1F5FB",
  muted:  "#A9BED6",
  dim:    "#7F98B7",
  era25:  "#60A5FA",
  era26:  "#F472B6",
  green:  "#34D399",
  red:    "#F87171",
  neutral:"#B5C4D6",
  extra:  "#C4B5FD",
  tip:    "#0D1F38",
};

// ── Tooltip system ────────────────────────────────────────────────────────────
function Tip({ children, text, block, style }) {
  const [show, setShow] = useState(false);
  const [pos,  setPos]  = useState({ x: 0, y: 0 });
  const ref = useRef(null);
  const Tag = block ? "div" : "span";

  // Use window safely to avoid SSR issues
  const leftPos = typeof window !== 'undefined' ? Math.min(pos.x + 15, window.innerWidth - 350) : pos.x + 15;
  const topPos = typeof window !== 'undefined' ? Math.min(pos.y + 15, window.innerHeight - 200) : pos.y + 15;

  return (
    <Tag ref={ref}
      style={{ cursor: "help", display: block ? "block" : "inline-block", ...style }}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onMouseMove={e => setPos({ x: e.clientX, y: e.clientY })}>
      {children}
      {show && (
        <div style={{
          position: "fixed",
          left: leftPos,
          top: topPos,
          zIndex: 99999,
          background: "#0D1F38",
          border: `1px solid ${C.border2}`,
          borderRadius: 6,
          padding: "12px 16px",
          fontSize: 12,
          color: "#F1F5FB",
          lineHeight: 1.6,
          whiteSpace: "pre-wrap",
          width: "max-content",
          maxWidth: 450,
          pointerEvents: "none",
          boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
          fontWeight: 400,
          letterSpacing: 0,
          textTransform: "none",
          textAlign: "left"
        }}>
          {text}
        </div>
      )}
    </Tag>
  );
}

// ── Physics ───────────────────────────────────────────────────────────────────
const KG_PER_LITER = 0.745;
const FLOW_STEP_MS = 10;

// Fuel-flow input remains kg/h, but the regulatory ceiling is applied to each
// small time slice. This prevents fuel from being borrowed from one moment and
// spent above the instantaneous limit in another moment.
function fuelFlowStepLimits(d) {
  const stepSec = FLOW_STEP_MS / 1000;
  const maxFuelKgPerStep = Math.max(0, d.fuelFlowKgh) / 3600 * stepSec;
  const maxFuelMJPerStep = maxFuelKgPerStep * d.density;
  const maxIceMJPerStep  = maxFuelMJPerStep * (d.iceEff / 100);
  return { stepSec, maxFuelKgPerStep, maxFuelMJPerStep, maxIceMJPerStep };
}

function calc(d, laps, lapTime, genEff, throttlePct, nonWotFlowPct) {
  const ie = d.iceEff / 100;
  const ge = genEff / 100;

  const fuelMJTotal = d.fuelKg * d.density;
  const nominalFuelKgLap = laps > 0 ? d.fuelKg / laps : 0;
  const nominalFuelMJLap = nominalFuelKgLap * d.density;

  // Two-zone ICE sensibility profile. The kg/h input remains the regulatory
  // instantaneous ceiling. Zone A is the flat-out portion; Zone B is the rest
  // of the lap at an editable average flow fraction. Zone B is not telemetry:
  // it reserves a plausible share of fuel for partial-load running so the model
  // cannot pretend the whole lap fuel budget is concentrated into WOT. Unused
  // flow is never banked for a later slice.
  const wotFrac = Math.max(0, Math.min(100, throttlePct)) / 100;
  const nonWotFrac = 1 - wotFrac;
  const nonWotFactor = Math.max(0, Math.min(100, nonWotFlowPct)) / 100;
  const equivalentFlowFactor = wotFrac + nonWotFrac * nonWotFactor;
  const maxFlowKgSec = Math.max(0, d.fuelFlowKgh) / 3600;
  const profileFuelKgLap = maxFlowKgSec * Math.max(0, lapTime) * equivalentFlowFactor;
  const profileFuelMJLap = profileFuelKgLap * d.density;

  // Two related diagnostics:
  // 1) fullFlowTankKg is the actual race-fuel mass required to sustain the
  //    entered kg/h value through the selected two-zone profile.
  // 2) tankCrossoverFlowKgh is only the inverse reference: the maximum profile
  //    flow rate the currently selected tank could support. It is not a tank size.
  const tankCrossoverFlowKgh = lapTime > 0 && equivalentFlowFactor > 0
    ? (nominalFuelKgLap * 3600) / (lapTime * equivalentFlowFactor)
    : 0;
  const fullFlowTankKg = profileFuelKgLap * Math.max(0, laps);
  const fullFlowTankDeltaKg = fullFlowTankKg - Math.max(0, d.fuelKg);
  const tankLimitsEnteredFlow = Math.max(0, d.fuelFlowKgh) > tankCrossoverFlowKgh + 1e-9;

  // Usable fuel is bounded both by the race allocation and by what the
  // instantaneous profile can pass during this lap.
  const fuelKgLap = Math.min(nominalFuelKgLap, profileFuelKgLap);
  const fuelMJLap = fuelKgLap * d.density;
  const flowCapped = profileFuelKgLap + 1e-12 < nominalFuelKgLap;

  // When race fuel is tighter than the profile capacity, scale both zones
  // together so the profile shape is preserved.
  const profileScale = profileFuelKgLap > 0
    ? Math.min(1, nominalFuelKgLap / profileFuelKgLap)
    : 0;
  const modeledWotFlowKgh = Math.max(0, d.fuelFlowKgh) * profileScale;
  const modeledNonWotFlowKgh = Math.max(0, d.fuelFlowKgh) * nonWotFactor * profileScale;
  const wotFuelShare = equivalentFlowFactor > 0 ? wotFrac / equivalentFlowFactor : 0;
  const nonWotFuelShare = equivalentFlowFactor > 0
    ? (nonWotFrac * nonWotFactor) / equivalentFlowFactor
    : 0;

  const stepLimits = fuelFlowStepLimits(d);
  const modeledWotFuelKgPerStep = stepLimits.maxFuelKgPerStep * profileScale;
  const modeledNonWotFuelKgPerStep = stepLimits.maxFuelKgPerStep * nonWotFactor * profileScale;

  // Free recovered energy.
  const regenElec = d.mgukLap + d.mguhLap;

  // Superclipping accounting. d.scLap is target delivered electric energy.
  // "SC conversion loss" means only the extra loss after combustion,
  // while turning ICE shaft power into electricity.
  const scElec = d.scLap;
  const scMechRequired = scElec > 0 ? scElec / ge : 0;
  const scConversionLoss = scMechRequired - scElec;
  const scFuelInput = scMechRequired > 0 ? scMechRequired / ie : 0;
  const scCombustionLoss = scFuelInput - scMechRequired;
  const scTotalLoss = scCombustionLoss + scConversionLoss;

  // Compatibility aliases for older internal references.
  const scFuelCost = scFuelInput;
  const scGenWaste = scConversionLoss;
  const scIceWaste = scCombustionLoss;
  const scWaste = scConversionLoss;

  // Direct ICE gets whatever fuel remains in the lap budget.
  const remainFuel = Math.max(0, fuelMJLap - scFuelCost);
  const pureIceOut = remainFuel * ie;

  const totalOut = regenElec + scElec + pureIceOut;
  // The visual breakdown adds only the extra SC conversion loss to useful
  // output. Normal ICE thermal loss is reported separately below.
  const totalAll = totalOut + scConversionLoss;
  const pct = v => totalAll > 0 ? (v / totalAll) * 100 : 0;
  const scConversionLossPct = scMechRequired > 0 ? (scConversionLoss / scMechRequired) * 100 : 0;
  const scFuelToElectricEff = scFuelInput > 0 ? (scElec / scFuelInput) * 100 : 0;

  const allCombustion = pureIceOut + scElec;
  const honestTotal = regenElec + allCombustion;
  const totalElecOut = regenElec + scElec;
  const pctElecOut = totalOut > 0 ? (totalElecOut / totalOut) * 100 : 0;
  const pctIceOut = totalOut > 0 ? (pureIceOut / totalOut) * 100 : 0;

  return {
    fuelMJLap, fuelKgLap, nominalFuelMJLap, nominalFuelKgLap,
    profileFuelMJLap, profileFuelKgLap, fuelMJTotal, fuelKg: d.fuelKg, laps,
    tankCrossoverFlowKgh, fullFlowTankKg, fullFlowTankDeltaKg, tankLimitsEnteredFlow,
    flowCapped, profileScale, wotFrac, nonWotFrac, nonWotFactor,
    equivalentFlowFactor, modeledWotFlowKgh, modeledNonWotFlowKgh,
    wotFuelShare, nonWotFuelShare,
    modeledWotFuelKgPerStep, modeledNonWotFuelKgPerStep,
    ...stepLimits, flowStepMs: FLOW_STEP_MS,
    regenElec, scElec, scWaste, pureIceOut,
    scMechRequired, scFuelInput, scConversionLoss, scCombustionLoss, scTotalLoss,
    scConversionLossPct, scFuelToElectricEff,
    scGenWaste, scIceWaste, scFuelCost,
    totalOut, totalAll, totalOutGP: totalOut * laps,
    allCombustion, honestTotal,
    totalElecOut, pctElecOut, pctIceOut,
    honestPctGreen: honestTotal > 0 ? (regenElec / honestTotal) * 100 : 0,
    honestPctCombust: honestTotal > 0 ? (allCombustion / honestTotal) * 100 : 0,
    pctRegen: pct(regenElec),
    pctScWaste: pct(scConversionLoss),
    pctScElec: pct(scElec),
    pctIce: pct(pureIceOut),
    pctWaste: pct(scConversionLoss),
  };
}

function calcPower(p, d, lapTimeSec, throttlePct) {
  if (lapTimeSec <= 0) {
    return {
      avgKw: 0, onKw: 0, iceOnKw: 0, elecOnKw: 0, uncappedOnKw: 0,
      sustainedWheelIcePct: 0, sustainedWheelElecPct: 0,
      sustainedIceEnergyMJ: 0, sustainedElecEnergyMJ: 0
    };
  }

  const avgKw  = (p.totalOut * 1000) / lapTimeSec;
  const onTime = lapTimeSec * (Math.max(0, Math.min(100, throttlePct)) / 100);
  if (onTime <= 0) {
    return {
      avgKw, onKw: 0, iceOnKw: 0, elecOnKw: 0, uncappedOnKw: 0,
      sustainedWheelIcePct: 0, sustainedWheelElecPct: 0,
      sustainedIceEnergyMJ: 0, sustainedElecEnergyMJ: 0
    };
  }

  // Allocate direct ICE energy across WOT and non-WOT according to the chosen
  // flow profile, rather than pretending every fuel joule is burned flat-out.
  const wotIceEnergyMJ = p.pureIceOut * p.wotFuelShare;
  const requestedIceKw = (wotIceEnergyMJ * 1000) / onTime;
  const requestedElecKw = (p.totalElecOut * 1000) / onTime;

  // Keep regulatory peak separate from the modeled WOT level. Race fuel may
  // scale the modeled level below the regulatory ceiling.
  const icePeakKw = (Math.max(0, d.fuelFlowKgh) / 3600)
    * d.density * (d.iceEff / 100) * 1000;
  const modeledWotIceKw = (Math.max(0, p.modeledWotFlowKgh) / 3600)
    * d.density * (d.iceEff / 100) * 1000;

  const mguhAvgKw = lapTimeSec > 0 ? (d.mguhLap / lapTimeSec) * 1000 : 0;
  const mguhPeakKw = d.mguhLap > 0 ? mguhAvgKw * (d.mguhPeakMult || 1.5) : 0;
  const electricPeakKw = Math.max(0, d.mgukDeployKw || 0) + mguhPeakKw;

  const iceOnKw = Math.min(requestedIceKw, modeledWotIceKw, icePeakKw);
  const elecOnKw = Math.min(requestedElecKw, electricPeakKw);
  const onKw = iceOnKw + elecOnKw;

  // Actual sustained delivery route at the wheels. This is deliberately
  // different from the fuel-origin split: SC electricity counts as electric
  // here because it reaches the wheels through the electric motor, even though
  // its upstream energy came from combustion.
  const sustainedWheelIcePct = onKw > 0 ? (iceOnKw / onKw) * 100 : 0;
  const sustainedWheelElecPct = onKw > 0 ? (elecOnKw / onKw) * 100 : 0;
  const sustainedIceEnergyMJ = (iceOnKw * onTime) / 1000;
  const sustainedElecEnergyMJ = (elecOnKw * onTime) / 1000;

  return {
    avgKw, onKw, iceOnKw, elecOnKw,
    sustainedWheelIcePct, sustainedWheelElecPct,
    sustainedIceEnergyMJ, sustainedElecEnergyMJ,
    uncappedOnKw: requestedIceKw + requestedElecKw,
    icePeakKw, modeledWotIceKw, electricPeakKw, onTime
  };
}
function mjPerLiter(fuelKg, fuelMJTotal) {
  const l = fuelKg / KG_PER_LITER;
  return l > 0 ? fuelMJTotal / l : 0;
}

const fmt  = (v, d = 2) => isNaN(v) || v == null ? "0.00" : Number(v).toFixed(d);
const fmtI = v => isNaN(v) ? "0" : Math.round(v).toLocaleString();
const pctChg = (a, b) => a === 0 ? null : ((b - a) / Math.abs(a)) * 100;
const sign = v => v >= 0 ? "+" : "";

// ── NumInput ──────────────────────────────────────────────────────────────────
function NumInput({ value, onChange, disabled, color, width = 80 }) {
  const [editing, setEditing] = useState(false);
  const [draft,   setDraft]   = useState("");
  return (
    <input type="number"
      value={editing ? draft : fmt(value)}
      disabled={disabled}
      onFocus={() => { setEditing(true); setDraft(String(value ?? "")); }}
      onBlur={() => { setEditing(false); const n = parseFloat(draft); if (!isNaN(n)) onChange(n); }}
      onChange={e => setDraft(e.target.value)}
      onKeyDown={e => { if (e.key === "Enter") e.target.blur(); if (e.key === "Escape") { setEditing(false); e.target.blur(); } }}
      style={{
        width, background: disabled ? "transparent" : C.surf3,
        color: disabled ? C.dim : (color || C.text),
        border: `1px solid ${disabled ? C.dim : C.border2}`,
        borderRadius: 5, padding: "6px 8px",
        fontFamily: "inherit", fontSize: 13, fontWeight: 700,
        textAlign: "center", outline: "none",
        MozAppearance: "textfield", opacity: disabled ? 0.65 : 1,
        boxSizing: "border-box",
      }}
    />
  );
}

// ── Bars ──────────────────────────────────────────────────────────────────────
function Bars({ p }) {
  const segs1 = [
    { pct: p.pctRegen,   color: C.elec,   label: "Regen electric",   mj: p.regenElec,  tip: "REGEN ELECTRIC (blue)\nKinetic braking (MGU-K) + exhaust heat (MGU-H) recovery.\nCompletely fuel-free — the only genuinely green energy.\nPasses through at 100% with no losses modeled." },
    { pct: p.pctScWaste, color: C.waste, label: "SC conversion loss", mj: p.scConversionLoss, tip: `SC CONVERSION LOSS
Only the extra loss after combustion, while turning ICE shaft power into electricity.

Fuel energy committed to SC: ${fmt(p.scFuelInput)} MJ
Normal ICE thermal loss: ${fmt(p.scCombustionLoss)} MJ
ICE shaft energy into generator: ${fmt(p.scMechRequired)} MJ
Conversion loss: ${fmt(p.scConversionLoss)} MJ
Electric delivered: ${fmt(p.scElec)} MJ

Normal ICE thermal loss is shown separately and is not called SC conversion waste.` },
    { pct: p.pctScElec,  color: C.scElec, label: "SC electric",      mj: p.scElec,     tip: `SUPERCLIPPED ELECTRIC (amber)\nTarget electrical energy delivered.\nCost ${fmt(p.scFuelCost)} MJ of fuel to create.` },
    { pct: p.pctIce,     color: C.ice,    label: "Pure ICE",         mj: p.pureIceOut, tip: `PURE ICE (orange)\nRemaining fuel combustion delivered directly to wheels.\nFormula: (fuelLap - scFuelCost) × iceEff.` },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {/* Bar 1 — detailed breakdown */}
      <div>
        <div style={{ fontSize: 9, color: C.muted, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 3 }}>Useful output + extra SC conversion loss — hover segments</div>
        <div style={{ display: "flex", height: 26, borderRadius: 4, overflow: "hidden", background: "#0a1020" }}>
          {segs1.map((s, i) => s.pct > 0.5 ? (
            <Tip key={i} text={`${s.tip}\n\n${fmt(s.pct,1)}% of total · ${fmt(s.mj)} MJ/lap`} block style={{ width: `${s.pct}%`, height: "100%", background: s.color, transition: "width .2s" }} />
          ) : (
            <div key={i} style={{ width: `${s.pct}%`, height: "100%", background: s.color, transition: "width .2s" }} />
          ))}
        </div>
        {/* Segment labels below bar */}
        <div style={{ display: "flex", gap: 10, marginTop: 5, flexWrap: "wrap" }}>
          {segs1.filter(s => s.pct > 0.5).map((s, i) => (
            <span key={i} style={{ fontSize: 10, color: s.color, fontWeight: 700 }}>
              {s.label}: {fmt(s.pct,1)}% · {fmt(s.mj)} MJ
            </span>
          ))}
        </div>
      </div>
      {/* Bar 2 — honest split */}
      <div>
        <div style={{ fontSize: 9, color: C.muted, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 3 }}>Honest split — true green vs all combustion</div>
        <div style={{ display: "flex", height: 16, borderRadius: 4, overflow: "hidden", background: "#0a1020" }}>
          <Tip text={`TRUE GREEN (blue): ${fmt(p.regenElec)} MJ (${fmt(p.honestPctGreen,1)}%)\nOnly kinetic + exhaust heat recovery.\nZero fuel burned for this energy.`} block style={{ width: `${p.honestPctGreen}%`, height: "100%", background: C.elec, transition: "width .2s" }} />
          <Tip text={`ALL COMBUSTION (orange): ${fmt(p.allCombustion)} MJ (${fmt(p.honestPctCombust,1)}%)\nPure ICE + superclipped electric combined.\nEverything that started as fuel — SC electric is combustion-origin\neven though it's delivered as electric power.`} block style={{ width: `${p.honestPctCombust}%`, height: "100%", background: C.ice, transition: "width .2s" }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
          <span style={{ fontSize: 11, color: C.elec, fontWeight: 700 }}>{fmt(p.honestPctGreen,1)}% true green · {fmt(p.regenElec)} MJ</span>
          <span style={{ fontSize: 11, color: C.ice,  fontWeight: 700 }}>{fmt(p.honestPctCombust,1)}% combustion · {fmt(p.allCombustion)} MJ</span>
        </div>
      </div>
    </div>
  );
}

// ── StatItem ──────────────────────────────────────────────────────────────────
function StatItem({ label, val, unit, color, tip }) {
  const inner = (
    <div>
      <div style={{ fontSize: 10, color: C.muted, marginBottom: 2 }}>{label}</div>
      <div style={{ fontSize: 14, fontWeight: 700, color }}>
        {val} <span style={{ fontSize: 10, color: C.dim }}>{unit}</span>
      </div>
    </div>
  );
  return tip ? <Tip text={tip}>{inner}</Tip> : inner;
}

// ── Era card ──────────────────────────────────────────────────────────────────
function EraCard({ label, accentColor, headerBg, p, pw, throttlePct, lapTime, era, setEra }) {
  return (
    <div style={{ flex: 1, minWidth: 0, background: C.surf2, border: `1px solid ${accentColor}55`, borderRadius: 10, padding: "1rem 1.25rem" }}>
      <div style={{ textAlign: "center", fontSize: 12, fontWeight: 700, color: accentColor, letterSpacing: "0.14em", textTransform: "uppercase", padding: "7px 0", background: headerBg, borderRadius: 6, marginBottom: 14 }}>
        {label}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
        <Tip text={"Total useful energy delivered per lap.\nRegenerated electric + SC electric delivered + pure ICE output.\nSC conversion loss and normal combustion losses are excluded — they never reached the wheels."}>
          <div>
            <span style={{ fontSize: 36, fontWeight: 700, color: C.text, lineHeight: 1 }}>{fmt(p.totalOut)}</span>
            <span style={{ fontSize: 12, color: C.muted, marginLeft: 6 }}>MJ / lap</span>
          </div>
        </Tip>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.muted }}>{fmtI(p.totalOutGP)} MJ total</div>
          {p.scConversionLoss > 0.001 && <div style={{ fontSize: 11, color: C.wasteLt }}>
            <Tip text={`SC fuel input: ${fmt(p.scFuelInput)} MJ/lap.
Normal ICE thermal loss: ${fmt(p.scCombustionLoss)} MJ/lap.
ICE shaft into generator: ${fmt(p.scMechRequired)} MJ/lap.
Extra shaft-to-electric conversion loss: ${fmt(p.scConversionLoss)} MJ/lap.
Electric delivered: ${fmt(p.scElec)} MJ/lap.`}>
              SC conversion loss {fmt(p.scConversionLossPct, 1)}% of shaft input
            </Tip>
          </div>}
        </div>
      </div>

      <Bars p={p} />

      {/* Bucket pills */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 5, marginTop: 8 }}>
        {[
          { label: "Regen elec",  pct: p.pctRegen,   mj: p.regenElec,  color: C.elec,   tip: "Regenerated electric (MGU-K + MGU-H).\nKinetic braking + exhaust heat recovery.\nCompletely fuel-free — the real green number." },
          { label: "SC conv. loss", pct: p.pctScWaste, mj: p.scConversionLoss, color: C.wasteLt, tip: `Extra loss only in the shaft-to-electric conversion stage.
Fuel input: ${fmt(p.scFuelInput)} MJ
Normal ICE thermal loss: ${fmt(p.scCombustionLoss)} MJ
Shaft into generator: ${fmt(p.scMechRequired)} MJ
Electric delivered: ${fmt(p.scElec)} MJ` },
          { label: "SC elec",     pct: p.pctScElec,   mj: p.scElec,     color: C.scElec, tip: "Superclipped electric delivered.\nFuel burned → ICE → generator → electric output.\nFuel-origin energy presented as electric." },
          { label: "Pure ICE",    pct: p.pctIce,      mj: p.pureIceOut, color: C.ice,    tip: "Pure ICE output.\nRemaining fuel after regen and SC allocation,\nconverted at ICE efficiency to wheel power." },
        ].map((s, i) => (
          <Tip key={i} text={s.tip}>
            <div style={{ background: C.surf3, border: `1px solid ${C.border}`, borderRadius: 6, padding: "7px 8px", textAlign: "center" }}>
              <div style={{ fontSize: 10, color: C.muted, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 3 }}>{s.label}</div>
              <div style={{ fontSize: 17, fontWeight: 700, color: s.color }}>{fmt(s.pct, 1)}%</div>
              <div style={{ fontSize: 11, color: C.muted, marginTop: 1 }}>{fmt(s.mj)} MJ</div>
            </div>
          </Tip>
        ))}
      </div>

      {/* Power */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginTop: 8 }}>
        <Tip text={"Average horsepower across the full lap.\nCalculation: total output MJ ÷ lap time in seconds × 1341.\nIncludes braking zones, slow corners — everything.\nThis is the true average, not peak power."}>
          <div style={{ background: C.surf3, border: `1px solid ${C.border}`, borderRadius: 6, padding: "9px 10px" }}>
            <div style={{ fontSize: 10, color: C.muted, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>Avg power — full lap</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: C.text, lineHeight: 1 }}>
              {fmtI(pw.avgKw * 1.34102)} <span style={{ fontSize: 12, color: C.muted, fontWeight: 400 }}>hp</span>
            </div>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 3 }}>{fmtI(pw.avgKw)} kW · energy ÷ lap time</div>
          </div>
        </Tip>
        <Tip text={`Estimated sustained power during the full-throttle (WOT) portion of the lap.

The regulatory kg/h figure is only a maximum instantaneous ceiling. To avoid treating that ceiling as realistic throughout the lap, the ICE fuel budget is divided between:
• Zone A: flat-out time, allowed up to the ceiling
• Zone B: the rest of the lap, assigned the editable average flow fraction

Zone B is a sensibility check, not claimed telemetry. It reserves fuel for partial-load acceleration, corner exits and other non-flat running, preventing all lap fuel from being unrealistically concentrated into WOT. Every ${FLOW_STEP_MS} ms slice remains individually capped. Electric delivery is capped separately by the entered deployment limits.

Modeled WOT ICE flow: ${fmt(p.modeledWotFlowKgh, 1)} kg/h. Regulatory ceiling: ${fmt(era.fuelFlowKgh, 1)} kg/h.`}>
          <div style={{ background: C.surf3, border: `1px solid ${C.border}`, borderRadius: 6, padding: "9px 10px" }}>
            <div style={{ fontSize: 10, color: C.muted, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>Sustained power — full throttle est.</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: C.text, lineHeight: 1 }}>
              {fmtI(pw.onKw * 1.34102)} <span style={{ fontSize: 12, color: C.muted, fontWeight: 400 }}>hp</span>
            </div>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 3 }}>{fmtI(pw.onKw)} kW · ICE sensibility-checked profile</div>
            <div style={{ marginTop: 7, paddingTop: 7, borderTop: `1px solid ${C.border}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4 }}>
                <div style={{ fontSize: 9, color: C.text, textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 700 }}>
                  Actual to-wheel split · sustained
                </div>
                <div style={{ fontSize: 9, color: C.dim }}>energy + deploy limited</div>
              </div>
              <div style={{ display: "flex", height: 10, borderRadius: 3, overflow: "hidden", background: "#08101c", border: `1px solid ${C.border2}` }}>
                <Tip text={`DIRECT ICE AT WHEELS
${fmtI(pw.iceOnKw)} kW · ${fmtI(pw.iceOnKw * 1.34102)} hp
${fmt(pw.sustainedWheelIcePct, 1)}% of the modeled sustained WOT total.

This uses only the direct ICE energy assigned to the flat-out zone and remains capped by both the modeled tank profile and the regulatory fuel-flow ceiling.`} block style={{ width: `${pw.sustainedWheelIcePct}%`, height: "100%", background: C.ice }} />
                <Tip text={`ELECTRIC AT WHEELS
${fmtI(pw.elecOnKw)} kW · ${fmtI(pw.elecOnKw * 1.34102)} hp
${fmt(pw.sustainedWheelElecPct, 1)}% of the modeled sustained WOT total.

Includes recovered MGU energy and SC electricity because both reach the wheels through the electric motor. This is a delivery-path split, not an energy-origin claim.`} block style={{ width: `${pw.sustainedWheelElecPct}%`, height: "100%", background: C.elec }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginTop: 5 }}>
                <span style={{ fontSize: 10, color: C.ice, fontWeight: 700 }}>Direct ICE: {fmtI(pw.iceOnKw * 1.34102)} hp · {fmt(pw.sustainedWheelIcePct, 1)}%</span>
                <span style={{ fontSize: 10, color: C.elec, fontWeight: 700, textAlign: "right" }}>Electric: {fmtI(pw.elecOnKw * 1.34102)} hp · {fmt(pw.sustainedWheelElecPct, 1)}%</span>
              </div>
              <div style={{ fontSize: 9, color: C.muted, lineHeight: 1.45, marginTop: 4 }}>
                SC electricity is counted as electric here because this split describes the final delivery route to the wheels. The separate origin split still counts SC as combustion-origin.
              </div>
            </div>
          </div>
        </Tip>
      </div>

      {/* Fuel Flow Limit */}
      <div style={{ marginTop: 8 }}>
        <Tip text={`Regulated maximum fuel-flow input, kept in kg/h.

Internally it becomes a ceiling for every ${FLOW_STEP_MS} ms slice:
maximum fuel in one slice = kg/h ÷ 3600 × ${FLOW_STEP_MS / 1000} s.

The second zone exists as an ICE-power sensibility check. The headline flow limit tells us what the engine may do at an instant, not what it realistically does for every second. Flat-out slices may use up to the ceiling; the rest-of-lap slices use the editable average percentage. This keeps some fuel assigned to partial-load running instead of letting the model concentrate the whole lap budget into WOT. If the race allocation is tighter, both zones are scaled together.`}>
          <div style={{ background: C.surf3, border: `1px solid ${C.border}`, borderRadius: 6, padding: "10px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 10, color: C.muted, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700 }}>Fuel Flow Limit</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <NumInput value={era.fuelFlowKgh} onChange={v => setEra(d => ({ ...d, fuelFlowKgh: v }))} color={C.text} width={70} />
                <span style={{ fontSize: 14, color: C.dim, fontWeight: 700 }}>kg/h</span>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 8, paddingTop: 7, borderTop: `1px solid ${C.border}` }}>
              <div>
                <div style={{ fontSize: 9, color: C.muted, textTransform: "uppercase" }}>Zone A · flat-out flow</div>
                <div style={{ fontSize: 13, color: C.ice, fontWeight: 700 }}>{fmt(p.modeledWotFlowKgh, 1)} kg/h</div>
              </div>
              <div>
                <div style={{ fontSize: 9, color: C.muted, textTransform: "uppercase" }}>Zone B · rest-of-lap check</div>
                <div style={{ fontSize: 13, color: C.ice, fontWeight: 700 }}>{fmt(p.modeledNonWotFlowKgh, 1)} kg/h</div>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 7 }}>
              <div style={{ background: `${C.elec}0D`, border: `1px solid ${C.elec}55`, borderRadius: 5, padding: "6px 7px" }}>
                <div style={{ fontSize: 9, color: C.elec, textTransform: "uppercase", letterSpacing: "0.05em" }}>Zone A · flat-out</div>
                <div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>{fmt(p.wotFrac * 100, 1)}% of lap time · {fmt(p.wotFuelShare * 100, 1)}% of modeled ICE fuel</div>
              </div>
              <div style={{ background: `${C.ice}0D`, border: `1px solid ${C.ice}55`, borderRadius: 5, padding: "6px 7px" }}>
                <div style={{ fontSize: 9, color: C.ice, textTransform: "uppercase", letterSpacing: "0.05em" }}>Zone B · sensibility check</div>
                <div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>{fmt(p.nonWotFrac * 100, 1)}% of lap time · {fmt(p.nonWotFuelShare * 100, 1)}% of modeled ICE fuel</div>
              </div>
            </div>
            <div style={{ fontSize: 10, color: p.flowCapped ? C.red : C.dim, marginTop: 6 }}>
              {p.flowCapped
                ? `The two-zone check can pass only ${fmt(p.fuelKgLap, 3)} kg this lap, below the ${fmt(p.nominalFuelKgLap, 3)} kg tank allocation.`
                : `The race allocation scales both zones to ${fmt(p.profileScale * 100, 1)}% of their maximum modeled demand.`}
            </div>

            <div style={{ marginTop: 8, paddingTop: 8, borderTop: `1px dashed ${C.border2}` }}>
              <div style={{ fontSize: 9, color: C.extra, textTransform: "uppercase", letterSpacing: "0.07em", fontWeight: 700, marginBottom: 6 }}>
                Tank-size threshold · extra diagnostic
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 7 }}>
                <div style={{ background: `${C.extra}0D`, border: `1px solid ${C.extra}66`, borderRadius: 5, padding: "7px 8px" }}>
                  <div style={{ fontSize: 9, color: C.muted, textTransform: "uppercase", letterSpacing: "0.04em" }}>Tank required at entered flow</div>
                  <div style={{ fontSize: 18, color: C.extra, fontWeight: 700, marginTop: 2 }}>{fmt(p.fullFlowTankKg, 1)} <span style={{ fontSize: 10, color: C.dim }}>kg / GP</span></div>
                  <div style={{ fontSize: 9, color: C.muted, lineHeight: 1.45, marginTop: 3 }}>This is the actual tank-size threshold needed to sustain the entered fuel-flow limit through the selected two-zone lap profile.</div>
                </div>
                <div style={{ background: `${C.extra}0D`, border: `1px solid ${C.extra}55`, borderRadius: 5, padding: "7px 8px" }}>
                  <div style={{ fontSize: 9, color: C.muted, textTransform: "uppercase", letterSpacing: "0.04em" }}>Selected tank</div>
                  <div style={{ fontSize: 18, color: C.text, fontWeight: 700, marginTop: 2 }}>{fmt(p.fuelKg, 1)} <span style={{ fontSize: 10, color: C.dim }}>kg</span></div>
                  <div style={{ fontSize: 9, color: p.fullFlowTankDeltaKg > 0.01 ? C.red : C.green, lineHeight: 1.45, marginTop: 3 }}>
                    {p.fullFlowTankDeltaKg > 0.01
                      ? `Short by ${fmt(p.fullFlowTankDeltaKg, 1)} kg at the entered flow/profile.`
                      : `${fmt(Math.abs(p.fullFlowTankDeltaKg), 1)} kg of headroom at the entered flow/profile.`}
                  </div>
                </div>
              </div>
              <div style={{ fontSize: 9, color: p.tankLimitsEnteredFlow ? C.red : C.green, marginTop: 6, lineHeight: 1.5 }}>
                {p.tankLimitsEnteredFlow
                  ? `The selected tank is the tighter constraint. Main sustained ICE power is therefore scaled below the ${fmt(era.fuelFlowKgh, 1)} kg/h regulatory ceiling.`
                  : `The selected tank is large enough for this profile. The entered ${fmt(era.fuelFlowKgh, 1)} kg/h limit remains the tighter constraint.`}
              </div>
              <div style={{ fontSize: 9, color: C.dim, marginTop: 5, lineHeight: 1.45 }}>
                Secondary reference only: the current tank corresponds to a profile crossover of <span style={{ color: C.extra, fontWeight: 700 }}>{fmt(p.tankCrossoverFlowKgh, 1)} kg/h</span>. That number is a flow rate, not a tank size.
              </div>
            </div>
          </div>
        </Tip>
      </div>

      {/* Electric boost + peak power analysis */}
      <div style={{ marginTop: 8, background: `${C.elec}10`, border: `1px solid ${C.elec}66`, borderRadius: 6, padding: "8px 10px" }}>
        <div style={{ fontSize: 10, color: C.elec, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8, fontWeight: 700 }}>
          <Tip text={"Peak power estimate — reads carefully before sharing!\n\nICE peak: derived from the regulated fuel flow limit.\nfuelFlow (kg/h) ÷ 3600 × fuel density (MJ/kg) × ICE eff = peak ICE kW.\nThis is a hard ceiling set by FIA regulations — no multiplier needed.\n\nMGU-K peak: the regulated maximum deployment rate.\n2025: 120 kW  |  2026: ~350 kW. Editable below.\n\nMGU-H peak: the lap-average (MJ ÷ lapTime) scaled by a peak\nmultiplier, since MGU-H output is NOT flow-limited — it spikes\ndramatically on long straights where exhaust flow is highest.\n⚠ The MGU-H peak multiplier is a rough estimate. Real peak\ncould be 2-4× the lap average depending on turbo characteristics,\nexhaust temperature, and deployment strategy. Treat as ballpark.\n\nTotal peak HP = (ICE peak + MGU-K limit + MGU-H avg × mult) × 1.341"}>Peak power estimate (?)</Tip>
        </div>

        {/* Inputs row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 8 }}>
          <div style={{ background: C.surf3, border: `1px solid ${C.border}`, borderRadius: 5, padding: "7px 8px" }}>
            <div style={{ fontSize: 9, color: C.muted, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>
              <Tip text={"Regulated MGU-K maximum deployment rate.\n2025 regs: 120 kW  |  2026 regs: ~350 kW.\nThis is the controlled electric boost the driver fires on straights."}>MGU-K deploy limit</Tip>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <NumInput value={era.mgukDeployKw} onChange={v => setEra(d => ({ ...d, mgukDeployKw: v }))} color={C.elec} width={60} />
              <span style={{ fontSize: 10, color: C.dim }}>kW</span>
            </div>
          </div>
          {era.mguhLap > 0 ? (
            <div style={{ background: C.surf3, border: `1px solid ${C.border}`, borderRadius: 5, padding: "7px 8px" }}>
              <div style={{ fontSize: 9, color: C.muted, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>
                <Tip text={"MGU-H peak multiplier — how much higher than the lap average\nthe MGU-H outputs at peak (full throttle, long straight).\n\n⚠ ROUGH ESTIMATE ONLY. MGU-H is not flow-limited — it depends\non turbo speed, exhaust heat, and deployment strategy.\nTypical range: 1.5× to 3×. Default 1.5× is conservative."}>MGU-H peak mult ⚠</Tip>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <NumInput value={era.mguhPeakMult} onChange={v => setEra(d => ({ ...d, mguhPeakMult: v }))} color={C.elec} width={60} />
                <span style={{ fontSize: 10, color: C.dim }}>×avg</span>
              </div>
            </div>
          ) : (
            <div style={{ background: C.surf3, border: `1px solid ${C.border}`, borderRadius: 5, padding: "7px 8px", opacity: 0.72 }}>
              <div style={{ fontSize: 9, color: C.muted, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>
                MGU-H peak mult
              </div>
              <div style={{ fontSize: 11, color: C.dim, marginTop: 5 }}>N/A in 2026</div>
            </div>
          )}
        </div>

        {/* Computed values row */}
        {(() => {
          const icePeakKw   = (era.fuelFlowKgh / 3600) * era.density * (era.iceEff / 100) * 1000;
          const mguhAvgKw   = lapTime > 0 ? (era.mguhLap / lapTime) * 1000 : 0;
          const mguhPeakKw  = era.mguhLap > 0 ? mguhAvgKw * (era.mguhPeakMult || 1.5) : 0;
          const mgukKw      = era.mgukDeployKw || 0;
          const totalPeakKw = icePeakKw + mgukKw + mguhPeakKw;
          const boostSec    = mgukKw > 0 ? (era.mgukLap / mgukKw) * 1000 : 0;
          return (
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
                <Tip text={`ICE peak power from fuel flow limit.\n${fmt(era.fuelFlowKgh)} kg/h ÷ 3600 × ${fmt(era.density)} MJ/kg × ${era.iceEff}% ICE eff\n= ${fmtI(icePeakKw)} kW peak ICE`}>
                  <div style={{ background: C.surf3, border: `1px solid ${C.border}`, borderRadius: 5, padding: "7px 8px" }}>
                    <div style={{ fontSize: 9, color: C.ice, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 3 }}>ICE peak</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: C.ice }}>{fmtI(icePeakKw)} <span style={{ fontSize: 10, color: C.dim }}>kW</span></div>
                    <div style={{ fontSize: 10, color: C.dim }}>{fmtI(icePeakKw * 1.341)} hp</div>
                  </div>
                </Tip>
                <Tip text={`MGU-K fires at ${fmtI(mgukKw)} kW for ${fmt(boostSec, 1)}s per lap.\n${era.mguhLap > 0 ? `MGU-H outputs ~${fmtI(mguhAvgKw)} kW average, ${fmtI(mguhPeakKw)} kW at peak (${era.mguhPeakMult}× avg).\n` : ''}Total electric at peak boost moment: ${fmtI(mgukKw + mguhPeakKw)} kW`}>
                  <div style={{ background: C.surf3, border: `1px solid ${C.border}`, borderRadius: 5, padding: "7px 8px" }}>
                    <div style={{ fontSize: 9, color: C.elec, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 3 }}>Electric peak</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: C.elec }}>{fmtI(mgukKw + mguhPeakKw)} <span style={{ fontSize: 10, color: C.dim }}>kW</span></div>
                    <div style={{ fontSize: 10, color: C.dim }}>{fmt(boostSec, 1)}s MGU-K boost/lap</div>
                  </div>
                </Tip>
                <Tip text={`Total peak power estimate.\nICE: ${fmtI(icePeakKw)} kW (flow-limited, hard ceiling)\nMGU-K: ${fmtI(mgukKw)} kW (regulated limit)\n${era.mguhLap > 0 ? `MGU-H: ~${fmtI(mguhPeakKw)} kW (${era.mguhPeakMult}× avg estimate ⚠)\n` : ''}Total: ${fmtI(totalPeakKw)} kW = ${fmtI(totalPeakKw * 1.341)} hp\n\n⚠ Total peak is an estimate based on maximum possible deployment overlap.`}>
                  <div style={{ background: `${C.text}08`, border: `1px solid ${C.text}44`, borderRadius: 5, padding: "7px 8px" }}>
                    <div style={{ fontSize: 9, color: C.text, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 3 }}>Total peak est. ⚠</div>
                    <div style={{ fontSize: 22, fontWeight: 700, color: C.text }}>{fmtI(totalPeakKw * 1.341)} <span style={{ fontSize: 11, color: C.muted }}>hp</span></div>
                    <div style={{ fontSize: 10, color: C.dim }}>{fmtI(totalPeakKw)} kW combined</div>
                  </div>
                </Tip>
              </div>
            </div>
          );
        })()}
      </div>

      {/* Explicitly secondary engineering what-if; never feeds the main scenario */}
      {(() => {
        const whatIfIceKw = Math.max(0, pw.icePeakKw || 0);
        const whatIfElecKw = Math.max(0, pw.elecOnKw || 0);
        const whatIfTotalKw = whatIfIceKw + whatIfElecKw;
        const whatIfTotalHp = whatIfTotalKw * 1.34102;
        const iceShare = whatIfTotalKw > 0 ? whatIfIceKw / whatIfTotalKw * 100 : 0;
        const elecShare = whatIfTotalKw > 0 ? whatIfElecKw / whatIfTotalKw * 100 : 0;
        return (
          <div style={{ marginTop: 8, background: `${C.extra}0A`, border: `2px dashed ${C.extra}88`, borderRadius: 7, padding: "9px 10px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 7 }}>
              <div style={{ fontSize: 10, color: C.extra, textTransform: "uppercase", letterSpacing: "0.09em", fontWeight: 700 }}>
                Extra engineering what-if · not the main scenario
              </div>
              <div style={{ fontSize: 9, color: C.extra, border: `1px solid ${C.extra}88`, borderRadius: 999, padding: "2px 6px", whiteSpace: "nowrap", fontWeight: 700 }}>
                DIAGNOSTIC ONLY
              </div>
            </div>
            <div style={{ fontSize: 10, color: C.muted, lineHeight: 1.55, marginBottom: 8 }}>
              This temporarily replaces the main model's sensibility-checked ICE level with the regulatory peak ICE implied by the entered fuel-flow limit for the entire WOT window. It then adds only the electric power that the current lap inputs can actually sustain after electric-energy and deployment caps. It does not alter any main result above.
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1.25fr 1fr", gap: 7 }}>
              <Tip text={`EXTRA WHAT-IF ONLY.

ICE is forced to the regulatory fuel-flow peak for the whole WOT window: ${fmtI(whatIfIceKw)} kW.
Electric remains the current energy- and deployment-limited sustained value: ${fmtI(whatIfElecKw)} kW.

This deliberately ignores the main tank/profile scaling for ICE, so use it as a ceiling-style comparison rather than a prediction.`}>
                <div style={{ background: C.surf3, border: `1px solid ${C.extra}66`, borderRadius: 5, padding: "8px 9px" }}>
                  <div style={{ fontSize: 9, color: C.muted, textTransform: "uppercase", letterSpacing: "0.05em" }}>Peak-flow ICE + available electric</div>
                  <div style={{ fontSize: 23, color: C.text, fontWeight: 700, marginTop: 3 }}>{fmtI(whatIfTotalHp)} <span style={{ fontSize: 11, color: C.muted }}>hp sustained WOT</span></div>
                  <div style={{ fontSize: 10, color: C.dim, marginTop: 2 }}>{fmtI(whatIfTotalKw)} kW combined</div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 7, borderTop: `1px solid ${C.border}`, paddingTop: 5, marginTop: 6 }}>
                    <span style={{ fontSize: 9, color: C.ice, fontWeight: 700 }}>ICE {fmtI(whatIfIceKw * 1.34102)} hp · {fmt(iceShare, 0)}%</span>
                    <span style={{ fontSize: 9, color: C.elec, fontWeight: 700 }}>ELEC {fmtI(whatIfElecKw * 1.34102)} hp · {fmt(elecShare, 0)}%</span>
                  </div>
                </div>
              </Tip>
              <Tip text={`Fuel-flow-only tank requirement for the complete race.

Entered flow is applied at 100% through Zone A and at ${fmt(p.nonWotFactor * 100, 1)}% through Zone B, for ${fmt(p.laps, 0)} laps.
Required tank: ${fmt(p.fullFlowTankKg, 2)} kg.
Selected tank: ${fmt(p.fuelKg, 2)} kg.

This is a simplified profile requirement. It does not include formation-lap use, safety cars, lift-and-coast variations, fuel sampling reserve, or real telemetry.`}>
                <div style={{ background: C.surf3, border: `1px solid ${C.extra}66`, borderRadius: 5, padding: "8px 9px" }}>
                  <div style={{ fontSize: 9, color: C.muted, textTransform: "uppercase", letterSpacing: "0.05em" }}>Fuel-flow-only tank needed</div>
                  <div style={{ fontSize: 21, color: C.extra, fontWeight: 700, marginTop: 3 }}>{fmt(p.fullFlowTankKg, 1)} <span style={{ fontSize: 11, color: C.muted }}>kg</span></div>
                  <div style={{ fontSize: 10, color: C.dim, marginTop: 2 }}>to permit the entered two-zone flow profile for the GP</div>
                  <div style={{ fontSize: 10, color: p.fullFlowTankDeltaKg > 0.01 ? C.red : C.green, marginTop: 6, paddingTop: 5, borderTop: `1px solid ${C.border}` }}>
                    {p.fullFlowTankDeltaKg > 0.01
                      ? `Shortfall: ${fmt(p.fullFlowTankDeltaKg, 1)} kg versus current tank`
                      : `Headroom: ${fmt(Math.abs(p.fullFlowTankDeltaKg), 1)} kg versus current tank`}
                  </div>
                </div>
              </Tip>
            </div>
            <div style={{ fontSize: 9, color: C.muted, marginTop: 7, lineHeight: 1.5 }}>
              Tank-size result: the entered flow/profile requires <span style={{ color: C.extra, fontWeight: 700 }}>{fmt(p.fullFlowTankKg, 1)} kg</span> for the GP. Secondary flow reference: the current tank supports a crossover of <span style={{ color: C.extra, fontWeight: 700 }}>{fmt(p.tankCrossoverFlowKgh, 1)} kg/h</span>; that rate is not the tank-size threshold.
            </div>
          </div>
        );
      })()}

      {/* Fuel density */}
      <div style={{ marginTop: 8, background: `${C.ice}12`, border: `1px solid ${C.ice}66`, borderRadius: 6, padding: "8px 10px" }}>
        <div style={{ fontSize: 10, color: C.ice, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6, fontWeight: 700 }}>
          <Tip text="How much energy is packed into each liter of fuel.\nF1 fuel density assumed at 0.745 kg/liter.\nHigher = more energetic fuel blend.">Fuel energy density</Tip>
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          <StatItem label="MJ per liter" val={fmt(mjPerLiter(p.fuelKg, p.fuelMJTotal), 1)} unit="MJ/ltr" color={C.ice} tip={"Total fuel energy ÷ liters in tank.\nF1 fuel: ~0.745 kg/liter.\nRepresents energy density of the fuel blend."} />
          <StatItem label="Liters used" val={fmt(p.fuelKg / KG_PER_LITER, 1)} unit="ltr" color={C.ice} tip="Fuel mass ÷ 0.745 kg/liter = volume in tank." />
          <StatItem label="Total fuel MJ" val={fmtI(p.fuelMJTotal)} unit="MJ" color={C.ice} tip="Total chemical energy in the fuel load.\nMass × energy density (MJ/kg)." />
        </div>
      </div>

      {/* Regen detail */}
      <div style={{ marginTop: 6, background: `${C.elec}18`, border: `1px solid ${C.elec}44`, borderRadius: 6, padding: "8px 10px" }}>
        <div style={{ fontSize: 10, color: C.elec, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6, fontWeight: 700 }}>
          <Tip text="Genuinely recovered energy — no fuel burned.\nMGU-K recovers kinetic energy under braking.\nMGU-H (2025 only) recovers exhaust heat.\nBoth deliver straight to the battery at full value.">Regenerated electric</Tip>
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          <StatItem label="MGU-K + MGU-H" val={fmt(p.regenElec)} unit="MJ/lap" color={C.elec} tip="Sum of kinetic (MGU-K) and heat (MGU-H) recovery per lap.\nThis is the genuine green number — no combustion involved." />
          <StatItem label="Full GP" val={fmtI(p.regenElec * (p.totalOutGP / (p.totalOut || 1)))} unit="MJ" color={C.elec} tip="Regen electric scaled to the full race distance." />
        </div>
      </div>

      {/* SC detail */}
      {(p.scElec + p.scFuelInput) > 0.001 && (
        <div style={{ marginTop: 6, background: `${C.scElec}12`, border: `1px solid ${C.scElec}66`, borderRadius: 6, padding: "9px 10px" }}>
          <div style={{ fontSize: 10, color: C.scElec, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4, fontWeight: 700 }}>
            <Tip text={"Superclipping energy chain. Fuel is combusted to make ICE shaft power, then a generator turns that shaft power into electricity. Normal ICE thermal loss is separated from the additional shaft-to-electric conversion loss."}>Superclipping energy accounting</Tip>
          </div>
          <div style={{ fontSize: 10, color: C.muted, lineHeight: 1.55, marginBottom: 8 }}>
            <span style={{ color: C.ice, fontWeight: 700 }}>Fuel input</span> → <span style={{ color: C.text, fontWeight: 700 }}>ICE shaft to generator</span> → <span style={{ color: C.scElec, fontWeight: 700 }}>electric delivered</span>.
            Only the final shaft-to-electric loss is labeled <span style={{ color: C.wasteLt, fontWeight: 700 }}>SC conversion loss</span>.
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 7 }}>
            <div style={{ background: C.surf3, border: `1px solid ${C.ice}66`, borderRadius: 5, padding: "7px 8px" }}>
              <StatItem label="Fuel input to SC" val={fmt(p.scFuelInput)} unit="MJ/lap" color={C.ice} tip="Total chemical fuel energy committed to producing the selected SC electricity." />
            </div>
            <div style={{ background: C.surf3, border: `1px solid ${C.border2}`, borderRadius: 5, padding: "7px 8px" }}>
              <StatItem label="ICE shaft → generator" val={fmt(p.scMechRequired)} unit="MJ/lap" color={C.text} tip="Mechanical energy that survives normal ICE thermal losses and enters the generator." />
            </div>
            <div style={{ background: C.surf3, border: `1px solid ${C.scElec}66`, borderRadius: 5, padding: "7px 8px" }}>
              <StatItem label="Electric delivered" val={fmt(p.scElec)} unit="MJ/lap" color={C.scElec} tip={`Target SC electricity delivered. Overall fuel-to-electric efficiency here is ${fmt(p.scFuelToElectricEff, 1)}%.`} />
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7, marginTop: 7 }}>
            <div style={{ background: `${C.ice}0D`, border: `1px solid ${C.ice}55`, borderRadius: 5, padding: "7px 8px" }}>
              <StatItem label="Normal ICE thermal loss" val={fmt(p.scCombustionLoss)} unit="MJ/lap" color={C.ice} tip="Heat lost while combusting the fuel allocated to SC. This is normal ICE inefficiency, not the extra generator-conversion penalty." />
            </div>
            <div style={{ background: `${C.wasteLt}12`, border: `1px solid ${C.wasteLt}77`, borderRadius: 5, padding: "7px 8px" }}>
              <StatItem label="SC conversion loss" val={fmt(p.scConversionLoss)} unit="MJ/lap" color={C.wasteLt} tip={`Extra energy lost after combustion while converting ICE shaft power into electricity. ${fmt(p.scConversionLossPct, 1)}% of shaft energy entering the generator.`} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── InputPair ─────────────────────────────────────────────────────────────────
function InputPair({ lapVal, onLapChange, laps, disabled, color }) {
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 3, alignItems: "center" }}>
        <span style={{ fontSize: 10, color: C.muted, textTransform: "uppercase", letterSpacing: "0.06em" }}>Lap MJ</span>
        <NumInput value={lapVal} onChange={onLapChange} disabled={disabled} color={color} width={82} />
      </div>
      <div style={{ color: C.dim, fontSize: 11, marginTop: 14 }}>×{laps}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 3, alignItems: "center" }}>
        <span style={{ fontSize: 10, color: C.muted, textTransform: "uppercase", letterSpacing: "0.06em" }}>GP MJ</span>
        <NumInput value={lapVal * laps} onChange={v => onLapChange(v / laps)} disabled={disabled} color={color} width={90} />
      </div>
    </div>
  );
}

function FuelInputs({ d, setD }) {
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "flex-end", flexWrap: "wrap" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 3, alignItems: "center" }}>
        <span style={{ fontSize: 10, color: C.muted, textTransform: "uppercase", letterSpacing: "0.06em" }}>kg</span>
        <NumInput value={d.fuelKg} onChange={v => setD(p => ({ ...p, fuelKg: v }))} color={C.ice} width={72} />
      </div>
      <div style={{ color: C.dim, fontSize: 13, paddingBottom: 8 }}>×</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 3, alignItems: "center" }}>
        <Tip text="Energy content per kg of fuel.\nFormula 1 fuel: ~44 MJ/kg (varies by blend).">
          <span style={{ fontSize: 10, color: C.muted, textTransform: "uppercase", letterSpacing: "0.06em", cursor: "help" }}>MJ/kg</span>
        </Tip>
        <NumInput value={d.density} onChange={v => setD(p => ({ ...p, density: v }))} color={C.ice} width={72} />
      </div>
      <div style={{ color: C.dim, fontSize: 13, paddingBottom: 8 }}>=</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 3, alignItems: "center" }}>
        <span style={{ fontSize: 10, color: C.muted, textTransform: "uppercase", letterSpacing: "0.06em" }}>Total MJ</span>
        <NumInput value={d.fuelKg * d.density} onChange={v => setD(p => ({ ...p, fuelKg: p.density > 0 ? v / p.density : p.fuelKg }))} color={C.ice} width={90} />
      </div>
    </div>
  );
}

function InputRow({ label, sub, color, left, right, last }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "150px 1fr 1fr", gap: 8, alignItems: "start", paddingBottom: last ? 0 : 10, marginBottom: last ? 0 : 10, borderBottom: last ? "none" : `1px solid ${C.border}` }}>
      <div style={{ paddingTop: 4 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: color || C.text, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
        {sub && <div style={{ fontSize: 10, color: C.muted, marginTop: 3, lineHeight: 1.5 }}>{sub}</div>}
      </div>
      <div style={{ background: C.surf2, border: `1px solid ${C.border}`, borderRadius: 7, padding: "10px 12px" }}>{left}</div>
      <div style={{ background: C.surf2, border: `1px solid ${C.border}`, borderRadius: 7, padding: "10px 12px" }}>{right}</div>
    </div>
  );
}

// ── Comparer panel ────────────────────────────────────────────────────────────
const TIPS = {
  "Total output":         "Total useful energy per lap delivered to the wheels.\nRegenerated electric + SC electric + pure ICE output.",
  "GP total":             "Total output × number of laps.",
  "Avg hp — full lap":    "Average horsepower across the entire lap.\nTotal MJ ÷ lap time × 1341. Includes all phases of the lap.",
  "Sustained hp (WOT)":   `Estimated power during the full-throttle portion after the ICE sensibility check.
The model reserves an editable share of fuel for the rest of the lap instead of concentrating all lap fuel into WOT.
This is a two-zone estimate, not telemetry.`,
  "Wheel Elec Share":     "The percentage of total lap output that reaches the wheels via the electric motor (MGU-K regen + SC electric). This is a whole-lap energy split, not the sustained WOT split.",
  "Sustained wheel ICE %": "Direct ICE share of the modeled sustained full-throttle output. It is based on the actual WOT energy allocation and the fuel-flow/tank constraints.",
  "Sustained wheel electric %": "Electric-motor share of the modeled sustained full-throttle output. It includes both recovered electricity and SC electricity, capped by the actual energy available and entered deployment limits.",
  "Avg kW — full lap":    "Average kilowatts across the full lap. Full-lap hp ÷ 1.341.",
  "ICE eff":              "Combustion thermal efficiency per era. 2025: ~45%, 2026: ~46%.",
  "Regen electric":       "MGU-K + MGU-H recovery per lap.\nGenuinely green — no fuel burned.",
  "SC electric":          "Superclipped electric delivered per lap.\nFuel-origin energy presented as electric output.",
  "Pure ICE":             "Remaining fuel combustion delivered to wheels directly.\nAfter regen and SC allocations are subtracted.",
  "SC fuel input":        "Chemical fuel energy committed to producing superclipped electricity.",
  "SC conversion loss":   "Extra loss after combustion while converting ICE shaft power into electricity. Normal ICE thermal loss is reported separately.",
  "SC combustion loss":   "Normal ICE thermal loss on the fuel allocated to superclipping. This is not the additional generator-conversion penalty.",
  "Fuel / lap":           `Usable fuel energy per lap.
The smaller of the race-tank allocation and the two-zone ICE sensibility profile. Zone B prevents an implausible assumption that all lap fuel can be concentrated into flat-out running.`,
  "MJ per liter":         "Total fuel energy ÷ liters in tank.\nF1 fuel ≈ 0.745 kg/liter.",
  "True green %":         "Regenerated electric as % of total honest output.\nOnly kinetic/exhaust recovery — zero combustion.",
  "Combustion %":         "All combustion-origin power as % of honest output.\nPure ICE + superclipped electric combined.",
};

function ComparerPanel({ p25, p26, pw25, pw26 }) {
  const honestRows = [
    { label: "True green %",  unit: "%",     good: "up",      fmtFn: v => fmt(v,1), v25: p25.honestPctGreen,   v26: p26.honestPctGreen   },
    { label: "Combustion %",  unit: "%",     good: "down",    fmtFn: v => fmt(v,1), v25: p25.honestPctCombust, v26: p26.honestPctCombust },
  ];
  const deliveryRows = [
    { label: "Sustained wheel ICE %",      unit: "%", good: "neutral", fmtFn: v => fmt(v,1), v25: pw25.sustainedWheelIcePct,  v26: pw26.sustainedWheelIcePct  },
    { label: "Sustained wheel electric %", unit: "%", good: "neutral", fmtFn: v => fmt(v,1), v25: pw25.sustainedWheelElecPct, v26: pw26.sustainedWheelElecPct },
  ];
  const rows = [
    { label: "Total output",        unit: "MJ/lap", good: "up",      fmtFn: fmt,  v25: p25.totalOut,     v26: p26.totalOut     },
    { label: "GP total",            unit: "MJ",     good: "up",      fmtFn: fmtI, v25: p25.totalOutGP,   v26: p26.totalOutGP   },
    { label: "Avg hp — full lap",   unit: "hp",     good: "up",      fmtFn: fmtI, v25: pw25.avgKw*1.341, v26: pw26.avgKw*1.341 },
    { label: "Sustained hp (WOT)",  unit: "hp",     good: "up",      fmtFn: fmtI, v25: pw25.onKw*1.341,  v26: pw26.onKw*1.341  },
    { label: "Wheel Elec Share",    unit: "% lap",      good: "up",      fmtFn: v=>fmt(v,1), v25: p25.pctElecOut, v26: p26.pctElecOut },
    { label: "Avg kW — full lap",   unit: "kW",     good: "up",      fmtFn: fmtI, v25: pw25.avgKw,       v26: pw26.avgKw       },
    { label: "Regen electric",      unit: "MJ/lap", good: "up",      fmtFn: fmt,  v25: p25.regenElec,    v26: p26.regenElec    },
    { label: "SC fuel input",       unit: "MJ/lap", good: "down",    fmtFn: fmt,  v25: p25.scFuelInput,      v26: p26.scFuelInput      },
    { label: "SC electric",         unit: "MJ/lap", good: "neutral", fmtFn: fmt,  v25: p25.scElec,           v26: p26.scElec           },
    { label: "SC conversion loss",  unit: "MJ/lap", good: "down",    fmtFn: fmt,  v25: p25.scConversionLoss, v26: p26.scConversionLoss },
    { label: "SC combustion loss",  unit: "MJ/lap", good: "down",    fmtFn: fmt,  v25: p25.scCombustionLoss, v26: p26.scCombustionLoss },
    { label: "Pure ICE",            unit: "MJ/lap", good: "down",    fmtFn: fmt,  v25: p25.pureIceOut,       v26: p26.pureIceOut       },
    { label: "Fuel / lap",          unit: "MJ",     good: "down",    fmtFn: fmt,  v25: p25.fuelMJLap,    v26: p26.fuelMJLap    },
    { label: "MJ per liter",        unit: "MJ/ltr", good: "up",      fmtFn: v=>fmt(v,1), v25: mjPerLiter(p25.fuelKg,p25.fuelMJTotal), v26: mjPerLiter(p26.fuelKg,p26.fuelMJTotal) },
  ];

  const Row = ({ r, i, accent }) => {
    const delta  = r.v26 - r.v25;
    const chg    = pctChg(r.v25, r.v26);
    const isPos  = delta >= 0;
    const isGood = r.good === "neutral" ? null : r.good === "up" ? isPos : !isPos;
    const dColor = isGood === null ? C.neutral : isGood ? C.green : C.red;
    const bg     = i % 2 === 0 ? "#0a1120" : "transparent";
    const tip    = TIPS[r.label];
    return (
      <div style={{ background: accent ? `${C.elec}10` : bg, borderRadius: 5, padding: "6px 6px", marginBottom: 1, border: accent ? `1px solid ${C.elec}55` : "none" }}>
        <div style={{ fontSize: 9, color: accent ? C.elec : C.muted, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>
          {tip ? <Tip text={tip}>{r.label} <span style={{ color: C.dim }}>({r.unit})</span></Tip> : <>{r.label} <span style={{ color: C.dim }}>({r.unit})</span></>}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 72px 72px 54px", gap: 3, alignItems: "center" }}>
          <div />
          <div style={{ textAlign: "right", fontSize: 14, fontWeight: 700, color: C.era25 }}>{r.fmtFn(r.v25)}</div>
          <div style={{ textAlign: "right", fontSize: 14, fontWeight: 700, color: C.era26 }}>{r.fmtFn(r.v26)}</div>
          <div style={{ textAlign: "center" }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: dColor, background: `${dColor}25`, borderRadius: 3, padding: "2px 5px", display: "inline-block", whiteSpace: "nowrap" }}>
              {chg === null ? "—" : `${sign(chg)}${Math.abs(chg) < 0.05 ? "~0" : fmt(chg, 1)}%`}
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={{ width: 320, flexShrink: 0, background: C.surf2, border: `1px solid ${C.border2}`, borderRadius: 10, padding: "1rem", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 72px 72px 54px", gap: 3, marginBottom: 8, paddingBottom: 8, borderBottom: `1px solid ${C.border}` }}>
        <div style={{ fontSize: 10, color: C.muted, textTransform: "uppercase", letterSpacing: "0.08em" }}>Metric</div>
        <div style={{ fontSize: 10, color: C.era25, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700, textAlign: "right" }}>2025</div>
        <div style={{ fontSize: 10, color: C.era26, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700, textAlign: "right" }}>2026</div>
        <div style={{ fontSize: 10, color: C.muted, textTransform: "uppercase", letterSpacing: "0.06em", textAlign: "center" }}>Chg</div>
      </div>

      {/* Honest split section */}
      <div style={{ fontSize: 9, color: C.elec, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4, fontWeight: 700 }}>
        <Tip text={"Honest green vs combustion split.\nTrue green = only regen electric (MGU-K + MGU-H).\nCombustion = pure ICE + SC electric (SC is fuel-origin)."}>Honest split</Tip>
      </div>
      {/* Honest bars */}
      <div style={{ marginBottom: 8 }}>
        {[{ label: "2025", p: p25, color: C.era25 }, { label: "2026", p: p26, color: C.era26 }].map(({ label, p, color }) => (
          <div key={label} style={{ marginBottom: 5 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: C.dim, marginBottom: 2 }}>
              <span style={{ color }}>{label}</span>
              <span style={{ color: C.elec }}>{fmt(p.honestPctGreen, 1)}% green</span>
              <span style={{ color: C.ice }}>{fmt(p.honestPctCombust, 1)}% combustion</span>
            </div>
            <div style={{ display: "flex", height: 10, borderRadius: 3, overflow: "hidden", background: "#0a1020" }}>
              <div style={{ width: `${p.honestPctGreen}%`,   background: C.elec, transition: "width .2s" }} />
              <div style={{ width: `${p.honestPctCombust}%`, background: C.ice,  transition: "width .2s" }} />
            </div>
          </div>
        ))}
      </div>
      {honestRows.map((r, i) => <Row key={i} r={r} i={i} accent />)}

      <div style={{ height: 1, background: C.border, margin: "9px 0" }} />

      {/* Actual wheel-delivery split: energy- and deployment-limited sustained WOT */}
      <div style={{ fontSize: 9, color: C.text, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4, fontWeight: 700 }}>
        <Tip text={`Actual to-wheel source split during the modeled sustained full-throttle window.

Direct ICE is the sensibility-checked WOT combustion output. Electric includes recovered MGU energy plus SC electricity, because both are delivered through the motor. Both sides are limited by the real per-lap energy available and their instantaneous deployment ceilings.

This answers how the power reaches the wheels, while the origin split above answers where the energy originally came from.`}>Wheel delivery · sustained WOT</Tip>
      </div>
      <div style={{ marginBottom: 7 }}>
        {[
          { label: "2025", pw: pw25, color: C.era25 },
          { label: "2026", pw: pw26, color: C.era26 }
        ].map(({ label, pw, color }) => (
          <div key={label} style={{ marginBottom: 5 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: C.dim, marginBottom: 2 }}>
              <span style={{ color }}>{label}</span>
              <span style={{ color: C.ice }}>{fmt(pw.sustainedWheelIcePct, 1)}% direct ICE</span>
              <span style={{ color: C.elec }}>{fmt(pw.sustainedWheelElecPct, 1)}% electric</span>
            </div>
            <div style={{ display: "flex", height: 10, borderRadius: 3, overflow: "hidden", background: "#08101c", border: `1px solid ${C.border2}` }}>
              <div style={{ width: `${pw.sustainedWheelIcePct}%`, background: C.ice, transition: "width .2s" }} />
              <div style={{ width: `${pw.sustainedWheelElecPct}%`, background: C.elec, transition: "width .2s" }} />
            </div>
          </div>
        ))}
      </div>
      {deliveryRows.map((r, i) => <Row key={`delivery-${i}`} r={r} i={i} accent />)}

      <div style={{ height: 1, background: C.border, margin: "8px 0" }} />

      {rows.map((r, i) => <Row key={i} r={r} i={i} />)}
    </div>
  );
}

function CtrlInput({ label, value, onChange, color, width = 72, tip }) {
  const inner = (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <label style={{ fontSize: 10, color: C.muted, textTransform: "uppercase", letterSpacing: "0.08em", whiteSpace: "nowrap", cursor: tip ? "help" : "default" }}>{label}</label>
      <NumInput value={value} onChange={onChange} color={color} width={width} />
    </div>
  );
  return tip ? <Tip text={tip}>{inner}</Tip> : inner;
}

// ── Main ──────────────────────────────────────────────────────────────────────
function F1Calculator() {
  const [trackIdx,    setTrackIdx]    = useState(0);
  const [lapOverride, setLapOverride] = useState("");
  const [lapTimeOvr,  setLapTimeOvr]  = useState("");
  const [genEff,      setGenEff]      = useState(90);
  
  const [throttlePct, setThrottlePct] = useState(TRACKS[0].throttle);
  const [nonWotFlowPct, setNonWotFlowPct] = useState(25);

  const [e25, setE25] = useState({ mgukLap: 2.0, mguhLap: 5.0, scLap: 0.0, fuelKg: 110, density: 44, mgukDeployKw: 120, fuelFlowKgh: 100, mguhPeakMult: 1.5, iceEff: 45 });
  const [e26, setE26] = useState({ mgukLap: 4.5, mguhLap: 0.0, scLap: 4.0, fuelKg:  75, density: 42, mgukDeployKw: 350, fuelFlowKgh: 75,  mguhPeakMult: 1.5, iceEff: 46 });

  const track   = TRACKS[trackIdx];
  const laps    = lapOverride !== "" && Number(lapOverride) > 0 ? Number(lapOverride) : track.laps;
  const lapTime = lapTimeOvr  !== "" && Number(lapTimeOvr)  > 0 ? Number(lapTimeOvr)  : track.lapTime;

  const p25  = calc(e25, laps, lapTime, genEff, throttlePct, nonWotFlowPct);
  const p26  = calc(e26, laps, lapTime, genEff, throttlePct, nonWotFlowPct);
  const pw25 = calcPower(p25, e25, lapTime, throttlePct);
  const pw26 = calcPower(p26, e26, lapTime, throttlePct);

  const set25 = f => v => setE25(p => ({ ...p, [f]: v }));
  const set26 = f => v => setE26(p => ({ ...p, [f]: v }));

  return (
    <div style={{ background: C.bg, color: C.text, fontFamily: "'DM Mono','Fira Mono','Courier New',monospace", minHeight: "100vh", padding: "1.5rem", fontSize: 13 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "flex-end", marginBottom: 16, paddingBottom: 14, borderBottom: `1px solid ${C.border}` }}>
          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={{ fontSize: 10, color: C.muted, textTransform: "uppercase", letterSpacing: "0.14em", marginBottom: 3 }}>Formula 1</div>
            <h1 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: C.text, letterSpacing: "0.04em" }}>Power Unit Efficiency Calculator</h1>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "flex-end" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <label style={{ fontSize: 10, color: C.muted, textTransform: "uppercase", letterSpacing: "0.08em" }}>Circuit</label>
              <select value={trackIdx} onChange={e => { 
                  const newIdx = Number(e.target.value);
                  setTrackIdx(newIdx); 
                  setLapOverride(""); 
                  setLapTimeOvr(""); 
                  setThrottlePct(TRACKS[newIdx].throttle);
                }}
                style={{ background: C.surf3, color: C.text, border: `1px solid ${C.border2}`, borderRadius: 5, padding: "6px 8px", fontFamily: "inherit", fontSize: 13 }}>
                {TRACKS.map((t, i) => <option key={i} value={i}>{t.name} ({t.laps} laps)</option>)}
              </select>
            </div>
            <CtrlInput label="Laps ↗" value={lapOverride || laps} onChange={setLapOverride} width={68} tip="Override the number of laps for this circuit.\nUseful for sprint races or custom scenarios." />
            <CtrlInput label={`Lap time (s) [est. ${track.lapTime}]`} value={lapTimeOvr || lapTime} onChange={setLapTimeOvr} color={C.scElec} width={90} tip={`Estimated lap time for ${track.name}.\nUsed to calculate average power (MJ ÷ seconds).\nOverride for qualifying pace vs race pace.`} />
            <CtrlInput label="Generator eff %" value={genEff} onChange={setGenEff} color={C.scElec} width={78} tip={"Superclipping generator efficiency.\nWhat fraction of mechanical SC energy becomes electric.\nOnly affects the SC path — not regen electric.\nCapped at ICE eff (can't recover more than ICE produced)."} />
            <CtrlInput label="Full throttle % of lap" value={throttlePct} onChange={setThrottlePct} color={C.elec} width={88} tip={"Percentage of the lap spent at or near WOT (wide open throttle).\nNOT the same as 'on throttle' — this is flat-out only.\n\nExamples:\nMonaco ~20% — short straights, constant braking\nSilverstone ~55% — fast flowing, long straights\nMonza ~68% — temple of speed, minimal cornering\n\nThis compresses total lap energy into fewer seconds,\ngiving the sustained peak power the engine must deliver\nat full throttle. Closest to real 'max continuous output'."} />
            <CtrlInput label="Rest-of-lap ICE check %" value={nonWotFlowPct} onChange={setNonWotFlowPct} color={C.ice} width={94} tip={`WHY THIS PARAMETER EXISTS

The fuel-flow limit is an instantaneous maximum, not a realistic average for the whole lap. Without a second zone, the calculator could effectively assign nearly all available lap fuel to the flat-out seconds and exaggerate sustained ICE power.

This editable percentage reserves a plausible average fuel-flow demand for the rest of the lap: partial-load acceleration, corner exits, short lifts, braking transitions and coasting. It is a sensibility check, not literal throttle position or known telemetry.

25% is the practical default. A rough tuning range is 15–35%. Every ${FLOW_STEP_MS} ms rest-of-lap slice receives this fraction of the entered kg/h ceiling.`} />
          </div>
        </div>

        {/* General disclaimer retained from the original app */}
        <div style={{ background: `${C.elec}10`, border: `1px solid ${C.elec}66`, borderRadius: 8, padding: "12px 16px", marginBottom: 10, fontSize: 12, color: C.muted, lineHeight: 1.6 }}>
          <span style={{ color: C.elec, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginRight: 8 }}>Disclaimer</span>
          Numbers are largely estimates and guesstimates, though most data fields are fully editable so you can test your own theories. The full throttle percentage is a simplified approximation of the natural flat-out parts of the track. In reality, this varies by car type, aero settings, specific engine mapping, and grip levels, but the basic model still gives a reasonable ballpark figure per circuit.
        </div>

        {/* Specific explanation for the two-zone ICE sensibility model */}
        <div style={{ background: `${C.elec}10`, border: `1px solid ${C.elec}66`, borderRadius: 8, padding: "12px 16px", marginBottom: 16, fontSize: 12, color: C.muted, lineHeight: 1.6 }}>
          <div style={{ color: C.elec, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>ICE power sensibility check · why the lap has two zones</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 7 }}>
            <div style={{ background: `${C.elec}0D`, border: `1px solid ${C.elec}55`, borderRadius: 6, padding: "8px 10px" }}>
              <span style={{ color: C.elec, fontWeight: 700 }}>Zone A · flat-out:</span> the selected WOT share may use up to the regulatory fuel-flow ceiling in each 10 ms slice.
            </div>
            <div style={{ background: `${C.ice}0D`, border: `1px solid ${C.ice}55`, borderRadius: 6, padding: "8px 10px" }}>
              <span style={{ color: C.ice, fontWeight: 700 }}>Zone B · rest of lap:</span> an editable average flow reserves fuel for partial-load running outside the flat-out sections.
            </div>
          </div>
          <span style={{ color: C.text, fontWeight: 700 }}>Why Zone B exists:</span> the kg/h limit describes an instantaneous ceiling, not realistic continuous use. This second zone prevents the calculator from concentrating the whole lap fuel budget into WOT and inflating sustained ICE power. It is a transparent sanity check, not a claim about actual throttle telemetry. The race-fuel allocation still caps the complete profile.
        </div>
        {/* End header information blocks */}

        <div style={{ display: "flex", gap: 12, marginBottom: 10, alignItems: "stretch" }}>
          <EraCard label="2025 regs" accentColor={C.era25} headerBg="#0C1E3D" p={p25} pw={pw25} throttlePct={throttlePct} lapTime={lapTime} era={e25} setEra={setE25} />
          <EraCard label="2026 regs" accentColor={C.era26} headerBg="#2D0A20" p={p26} pw={pw26} throttlePct={throttlePct} lapTime={lapTime} era={e26} setEra={setE26} />
          <ComparerPanel p25={p25} p26={p26} pw25={pw25} pw26={pw26} />
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "5px 18px", marginBottom: 12 }}>
          {[
            { color: C.elec,    label: "Regenerated electric — kinetic/exhaust recovery, no fuel burned" },
            { color: C.wasteLt, label: "SC conversion loss — extra shaft-to-electric loss only" },
            { color: C.scElec,  label: "Superclipped electric — fuel-origin, delivered via generator" },
            { color: C.ice,     label: "Pure ICE — combustion direct to wheels" },
          ].map((l, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: C.muted }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, background: l.color, flexShrink: 0 }} />
              {l.label}
            </div>
          ))}
        </div>

        <div style={{ background: C.surf, border: `1px solid ${C.border}`, borderRadius: 10, padding: "1rem 1.25rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "150px 1fr 1fr", gap: 8, marginBottom: 10 }}>
            <div style={{ fontSize: 10, color: C.muted, textTransform: "uppercase", letterSpacing: "0.08em" }}>Input</div>
            <div style={{ fontSize: 10, color: C.era25, textTransform: "uppercase", letterSpacing: "0.08em", textAlign: "center", fontWeight: 700 }}>2025 regs</div>
            <div style={{ fontSize: 10, color: C.era26, textTransform: "uppercase", letterSpacing: "0.08em", textAlign: "center", fontWeight: 700 }}>2026 regs</div>
          </div>

          <InputRow label="MGU-K" color={C.elec}
            sub={<Tip text={"Motor Generator Unit — Kinetic.\nRecovers energy under braking, stores in battery.\nCapped at 2 MJ/lap in 2025 regs, increased in 2026.\nThis energy is genuinely green — no fuel burned."}>Kinetic braking recovery</Tip>}
            left={<InputPair lapVal={e25.mgukLap} onLapChange={set25("mgukLap")} laps={laps} color={C.elec} />}
            right={<InputPair lapVal={e26.mgukLap} onLapChange={set26("mgukLap")} laps={laps} color={C.elec} />}
          />
          <InputRow label="MGU-H" color={C.elec}
            sub={<Tip text={"Motor Generator Unit — Heat.\nRecovers energy from exhaust heat via turbo.\nRemoved entirely in 2026 regulations — too complex and expensive.\nWas a major green energy source in 2025 and earlier."}>Exhaust heat recovery</Tip>}
            left={<InputPair lapVal={e25.mguhLap} onLapChange={set25("mguhLap")} laps={laps} color={C.elec} />}
            right={
              <div>
                <InputPair lapVal={0} onLapChange={() => {}} laps={laps} disabled />
                <div style={{ fontSize: 10, color: C.dim, marginTop: 5 }}>Removed in 2026</div>
              </div>
            }
          />
          <InputRow label="Superclipping" color={C.scElec}
            sub={<Tip text={"Target electrical energy delivered to the battery via overdriving the ICE.\nThe calculator works backwards to find the required fuel cost.\nOnly present in 2026 regs."}>Target SC Delivery</Tip>}
            left={
              <div>
                <InputPair lapVal={0} onLapChange={() => {}} laps={laps} disabled />
                <div style={{ fontSize: 10, color: C.dim, marginTop: 5 }}>No SC in 2025</div>
              </div>
            }
            right={
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <InputPair lapVal={e26.scLap} onLapChange={set26("scLap")} laps={laps} color={C.scElec} />
                <div style={{ display: "flex", gap: 16, paddingTop: 6, borderTop: `1px solid ${C.border}` }}>
                  <StatItem label="Fuel input" val={fmt(p26.scFuelInput)} unit="MJ/lap" color={C.ice} tip="Total chemical fuel energy committed to the selected SC target." />
                  <StatItem label="SC conv. loss" val={fmt(p26.scConversionLoss)} unit="MJ/lap" color={C.wasteLt} tip="Only the extra mechanical-to-electrical conversion loss. Normal ICE thermal loss is shown separately in the result card." />
                </div>
              </div>
            }
          />
          <InputRow label="Thermal Eff." color={C.ice}
            sub={<Tip text={"ICE combustion thermal efficiency — pure fuel burning only.\n\nThis is NOT the '50%+' figure quoted by F1 and teams.\nThat figure is system efficiency including MGU-H exhaust recovery,\nwhich is already modeled separately in this app as regen electric.\nUsing 50%+ here would double-count MGU-H energy.\n\nThe foundation of pure ICE output and superclipped electric output."}>ICE Efficiency</Tip>}
            left={
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <NumInput value={e25.iceEff} onChange={set25("iceEff")} color={C.ice} width={82} />
                <span style={{ fontSize: 13, color: C.dim }}>%</span>
              </div>
            }
            right={
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <NumInput value={e26.iceEff} onChange={set26("iceEff")} color={C.ice} width={82} />
                <span style={{ fontSize: 13, color: C.dim }}>%</span>
              </div>
            }
          />
          <InputRow label="Fuel" color={C.ice} last
            sub={<Tip text={"Total fuel allowance for the race.\nSet the mass (kg) and energy density (MJ/kg) separately,\nor edit total MJ directly.\n2025 regs: up to 110 kg. 2026 regs: ~70 kg cap."}>Race fuel allowance</Tip>}
            left={
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <FuelInputs d={e25} setD={setE25} />
                <div style={{ display: "flex", gap: 16, paddingTop: 6, borderTop: `1px solid ${C.border}` }}>
                  <StatItem
                    label="Fuel / lap"
                    val={fmt(p25.fuelMJLap)}
                    unit="MJ"
                    color={C.ice}
                    tip={`Usable lap fuel is the smaller of the race allocation (${fmt(p25.nominalFuelMJLap)} MJ) and the two-zone ICE sensibility capacity (${fmt(p25.profileFuelMJLap)} MJ). Zone A flat-out step: ${fmt(p25.modeledWotFuelKgPerStep * 1000, 4)} g per ${p25.flowStepMs} ms. Zone B rest-of-lap check: ${fmt(p25.modeledNonWotFuelKgPerStep * 1000, 4)} g. Zone B is an editable plausibility assumption, not telemetry.`}
                  />
                  <StatItem label="ICE out" val={fmt(p25.pureIceOut)} unit="MJ/lap" color={C.ice} tip="Remaining fuel after scFuelCost is removed, × ICE eff." />
                </div>
              </div>
            }
            right={
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <FuelInputs d={e26} setD={setE26} />
                <div style={{ display: "flex", gap: 16, paddingTop: 6, borderTop: `1px solid ${C.border}` }}>
                  <StatItem
                    label="Fuel / lap"
                    val={fmt(p26.fuelMJLap)}
                    unit="MJ"
                    color={C.ice}
                    tip={`Usable lap fuel is the smaller of the race allocation (${fmt(p26.nominalFuelMJLap)} MJ) and the two-zone ICE sensibility capacity (${fmt(p26.profileFuelMJLap)} MJ). Zone A flat-out step: ${fmt(p26.modeledWotFuelKgPerStep * 1000, 4)} g per ${p26.flowStepMs} ms. Zone B rest-of-lap check: ${fmt(p26.modeledNonWotFuelKgPerStep * 1000, 4)} g. Zone B is an editable plausibility assumption, not telemetry.`}
                  />
                  <StatItem label="ICE out" val={fmt(p26.pureIceOut)} unit="MJ/lap" color={C.ice} tip="Remaining fuel after scFuelCost is removed, × ICE eff." />
                </div>
              </div>
            }
          />
        </div>

        <div style={{ marginTop: 10, fontSize: 10, color: C.dim, textAlign: "right" }}>
          ICE sensibility model: kg/h → 10 ms ceiling · Zone A flat-out · Zone B editable rest-of-lap demand · race allocation enforced
        </div>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<F1Calculator />);
</script>
</body>
</html>
