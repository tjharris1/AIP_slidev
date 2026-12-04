<script setup lang="ts">
// Illustrative q^2 spectrum before and after convolution with the resolution function.
// Not the analysis model: shapes, yields and widths are chosen only to show the effect.
//   true spectrum  = smooth nonresonant part + Breit-Wigners for phi, J/psi, psi(2S)
//   resolution     = Gaussian + low-side Crystal Ball + high-side Crystal Ball, one width per region
// The natural widths are far below the resolution, so each smeared peak is (area) x R(q^2 - m^2).

const QMIN = 0.1, QMAX = 18
const regions = [
  { lo: 0.1, hi: 3.24, name: 'region 1' },
  { lo: 3.24, hi: 11.56, name: 'region 2' },
  { lo: 11.56, hi: 18, name: 'region 3' },
]
const res = [
  { n: 'φ', m2: 1.0386, g: 0.0043, A: 0.03, s: 0.012 },
  { n: 'J/ψ', m2: 9.5917, g: 0.00029, A: 60, s: 0.09 },
  { n: 'ψ(2S)', m2: 13.587, g: 0.0011, A: 4, s: 0.13 },
]
const nonres = (q: number) => 0.15 / q + Math.sqrt(Math.max(0, 1 - q / 19.25))
const bw = (q: number, r: typeof res[0]) => r.A * r.g / Math.PI / ((q - r.m2) ** 2 + r.g ** 2)

// Crystal Ball in t = x / sigma, tail on the low side
const ALPHA = 1.5, N = 3
const cb = (t: number) => {
  if (t > -ALPHA) return Math.exp(-t * t / 2)
  const a = (N / ALPHA) ** N * Math.exp(-ALPHA * ALPHA / 2), b = N / ALPHA - ALPHA
  return a * (b - t) ** -N
}
const cbNorm = (() => { let s = 0; for (let t = -60; t <= 10; t += 0.002) s += cb(t) * 0.002; return s })()
const FG = 0.6, FLO = 0.25, FHI = 0.15, WCB = 1.4
const parts = (d: number, s: number) => ({
  g: FG * Math.exp(-0.5 * (d / s) ** 2) / (Math.sqrt(2 * Math.PI) * s),
  lo: FLO * cb(d / (WCB * s)) / (cbNorm * WCB * s),
  hi: FHI * cb(-d / (WCB * s)) / (cbNorm * WCB * s),
})
const R = (d: number, s: number) => { const p = parts(d, s); return p.g + p.lo + p.hi }

const before = (q: number) => nonres(q) + res.reduce((t, r) => t + bw(q, r), 0)
const after = (q: number) => nonres(q) + res.reduce((t, r) => t + r.A * R(q - r.m2, r.s), 0)

// sampling: uniform plus dense points around each pole
const grid = (() => {
  const pts = new Set<number>()
  for (let i = 0; i <= 900; i++) pts.add(QMIN + (QMAX - QMIN) * i / 900)
  for (const r of res) for (let k = -400; k <= 400; k++) {
    const u = k / 400, q = r.m2 + Math.sign(u) * (Math.exp(Math.abs(u) * 9) - 1) * r.g * 0.2
    if (q > QMIN && q < QMAX) pts.add(q)
    const q2 = r.m2 + u * 8 * r.s
    if (q2 > QMIN && q2 < QMAX) pts.add(q2)
  }
  return [...pts].sort((a, b) => a - b)
})()

// full-range panels (log y)
const F = { x0: 50, x1: 470 }
const panels = { before: { y0: 120, h: 92 }, after: { y0: 245, h: 92 } }
const LO = -1, HI = 5
const fx = (q: number) => F.x0 + (q - QMIN) / (QMAX - QMIN) * (F.x1 - F.x0)
const ly = (v: number, p: { y0: number; h: number }) => p.y0 - (Math.min(HI, Math.max(LO, Math.log10(v))) - LO) / (HI - LO) * p.h
const path = (f: (q: number) => number, p: { y0: number; h: number }) =>
  grid.map((q, i) => `${i ? 'L' : 'M'} ${fx(q).toFixed(1)} ${ly(f(q), p).toFixed(1)}`).join(' ')
const beforePath = path(before, panels.before)
const afterPath = path(after, panels.after)
const ticks = [0, 3, 6, 9, 12, 15, 18]

// J/psi zoom (linear y)
const J = res[1]
const Z = { x0: 540, x1: 750, y0: 245, h: 200, q0: 8.75, q1: 10.35 }
const zmax = after(J.m2) * 1.12
const zx = (q: number) => Z.x0 + (q - Z.q0) / (Z.q1 - Z.q0) * (Z.x1 - Z.x0)
const zy = (v: number) => Z.y0 - Math.min(v / zmax, 1.04) * Z.h
const zgrid = grid.filter(q => q >= Z.q0 && q <= Z.q1)
const zpath = (f: (q: number) => number) => zgrid.map((q, i) => `${i ? 'L' : 'M'} ${zx(q).toFixed(1)} ${zy(f(q)).toFixed(1)}`).join(' ')
const zAfter = zpath(after)
const zG = zpath(q => J.A * parts(q - J.m2, J.s).g)
const zLo = zpath(q => J.A * parts(q - J.m2, J.s).lo)
const zHi = zpath(q => J.A * parts(q - J.m2, J.s).hi)
const ratio = Math.round(before(J.m2) / after(J.m2) / 10) * 10
</script>

<template>
  <svg viewBox="0 0 760 290" class="reso" role="img" aria-label="Illustrative q squared spectrum. Before convolution the phi, J/psi and psi(2S) are needle-thin peaks; after convolution with the resolution function they become much lower and wider, with tails. The resolution model is defined separately in three q squared regions. A zoom on the J/psi shows the smeared peak as a Gaussian plus two Crystal Ball functions.">
    <!-- region shading behind both full-range panels -->
    <g v-for="(rg, i) in regions" :key="rg.name">
      <rect :x="fx(rg.lo)" :y="panels.before.y0 - panels.before.h - 4" :width="fx(rg.hi) - fx(rg.lo)"
            :height="panels.after.y0 - panels.before.y0 + panels.before.h + 4" :class="'rg rg' + (i + 1)" />
      <text :x="(fx(rg.lo) + fx(rg.hi)) / 2" :y="panels.before.y0 - panels.before.h - 10" text-anchor="middle" class="lab">{{ rg.name }}</text>
    </g>

    <!-- before -->
    <line :x1="F.x0" :x2="F.x1" :y1="panels.before.y0" :y2="panels.before.y0" class="axis" />
    <path :d="beforePath" class="true" />
    <text :x="F.x1 - 4" :y="panels.before.y0 - panels.before.h + 12" text-anchor="end" class="tag true-tag">true</text>

    <!-- after -->
    <line :x1="F.x0" :x2="F.x1" :y1="panels.after.y0" :y2="panels.after.y0" class="axis" />
    <path :d="afterPath" class="meas" />
    <text :x="F.x1 - 4" :y="panels.after.y0 - panels.after.h + 12" text-anchor="end" class="tag meas-tag">⊗ resolution</text>

    <text :x="F.x0 - 10" :y="(panels.before.y0 + panels.after.y0 - panels.after.h) / 2" text-anchor="middle" class="lab"
          :transform="`rotate(-90 ${F.x0 - 10} ${(panels.before.y0 + panels.after.y0 - panels.after.h) / 2})`">dΓ/dq², log scale</text>
    <g v-for="t in ticks" :key="t">
      <line :x1="fx(Math.max(t, QMIN))" :x2="fx(Math.max(t, QMIN))" :y1="panels.after.y0" :y2="panels.after.y0 + 5" class="axis" />
      <text :x="fx(Math.max(t, QMIN))" :y="panels.after.y0 + 19" text-anchor="middle" class="lab">{{ t }}</text>
    </g>
    <text :x="F.x1" :y="panels.after.y0 + 38" text-anchor="end" class="lab">q² [GeV²/c⁴]</text>
    <text v-for="r in res" :key="r.n" :x="fx(r.m2)" :y="panels.after.y0 + 38" text-anchor="middle" class="lab res-lab">{{ r.n }}</text>

    <!-- J/psi zoom -->
    <line :x1="Z.x0" :x2="Z.x1" :y1="Z.y0" :y2="Z.y0" class="axis" />
    <path :d="zG" class="comp" />
    <path :d="zLo" class="comp" />
    <path :d="zHi" class="comp" />
    <path :d="zAfter" class="meas" />
    <line :x1="zx(J.m2)" :x2="zx(J.m2)" :y1="Z.y0" :y2="Z.y0 - Z.h * 1.04" class="true needle" />
    <text :x="zx(J.m2) - 6" :y="Z.y0 - Z.h * 1.04 + 4" text-anchor="end" class="lab true-tag">true peak</text>
    <text :x="zx(J.m2) - 6" :y="Z.y0 - Z.h * 1.04 + 19" text-anchor="end" class="lab true-tag">~{{ ratio }}× higher</text>
    <text :x="(Z.x0 + Z.x1) / 2" :y="Z.y0 + 19" text-anchor="middle" class="lab">J/ψ, linear scale</text>
    <text :x="(Z.x0 + Z.x1) / 2" :y="Z.y0 + 38" text-anchor="middle" class="lab small">illustrative shapes and widths</text>
    <text :x="zx(J.m2 - 0.42)" :y="Z.y0 - 26" text-anchor="middle" class="lab small">CB tail</text>
    <text :x="zx(J.m2 + 0.42)" :y="Z.y0 - 26" text-anchor="middle" class="lab small">CB tail</text>
    <text :x="zx(J.m2) + 26" :y="Z.y0 - Z.h * 0.55" class="lab small">Gaussian</text>
  </svg>
</template>

<style scoped>
.reso { width: 100%; height: auto; overflow: visible; }
.axis { stroke: var(--rule-strong); stroke-width: 1.5; }
.lab { fill: var(--muted); font-size: 13px; font-family: Arial, Helvetica, sans-serif; }
.lab.small { font-size: 11px; }
.res-lab { fill: var(--ink); }
.rg1 { fill: rgba(107, 63, 160, .08); }
.rg2 { fill: rgba(0, 131, 138, .07); }
.rg3 { fill: rgba(244, 145, 0, .09); }
path { fill: none; stroke-linejoin: round; }
.true { stroke: var(--anti); stroke-width: 1.8; }
.needle { stroke-width: 2.2; }
.meas { stroke: var(--matter); stroke-width: 2.4; }
.comp { stroke: var(--muted); stroke-width: 1.3; stroke-dasharray: 4 3; }
.tag { font-size: 13px; font-family: Arial, Helvetica, sans-serif; font-weight: 700; }
.true-tag { fill: var(--anti); }
.meas-tag { fill: var(--matter); }
</style>
