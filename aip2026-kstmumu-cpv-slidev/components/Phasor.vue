<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useIsSlideActive } from '@slidev/client'

// Toy model: one J/psi Breit-Wigner interfering with a real local amplitude.
//   resonance / local = r e^{i delta},  delta = delta_BW + theta
//   r = r0 * g / |m2 - q2 - i g|,  delta_BW = arg(1 / (m2 - q2 - i g)),  g = m Gamma (broadened for visibility)
//   theta: constant strong phase of the resonance coupling, ~90 degrees
//   A_CP = 2 r sin(delta) sin(phi) / (1 + r^2 + 2 r cos(delta) cos(phi))
//   CP-averaged rate  ~  1 + r^2 + 2 r cos(delta) cos(phi)
const m2 = 9.59, g = 0.04, r0 = 8, theta = Math.PI / 2, phi = 0.067
const Q0 = 6.09, Q1 = 13.09, half = 3.5          // q^2 range [GeV^2/c^4], centred on the J/psi
const rAt = (q: number) => r0 * g / Math.hypot(m2 - q, g)
const dBW = (q: number) => Math.atan2(g, m2 - q)  // 0 -> pi across the pole
const dAt = (q: number) => dBW(q) + theta
const rate = (q: number) => { const r = rAt(q), d = dAt(q); return 1 + r * r + 2 * r * Math.cos(d) * Math.cos(phi) }
const acp = (q: number) => { const r = rAt(q), d = dAt(q); return 2 * r * Math.sin(d) * Math.sin(phi) / rate(q) }

// sample densely near the pole, where everything changes fast
const K = 5
const qOf = (s: number) => m2 + half * Math.sinh(K * (2 * s - 1)) / Math.sinh(K)
const grid = Array.from({ length: 1201 }, (_, i) => qOf(i / 1200))
const acpMax = Math.max(...grid.map(q => Math.abs(acp(q))))
const logLo = Math.log10(Math.min(...grid.map(rate))) - 0.1
const logHi = Math.log10(Math.max(...grid.map(rate))) + 0.05
const rateN = (q: number) => (Math.log10(rate(q)) - logLo) / (logHi - logLo)

const q = ref(Q0)
const active = useIsSlideActive()
let raf = 0, t0 = 0
const period = 4000, sweep = 0.85
const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
// run=false holds the sweep at its start with an empty trace (e.g. before the click that reveals it)
const props = withDefaults(defineProps<{ run?: boolean }>(), { run: true })
function frame(t: number) {
  if (!props.run) { t0 = 0; q.value = Q0; raf = requestAnimationFrame(frame); return }
  if (!t0) t0 = t
  const u = ((t - t0) % period) / period
  q.value = qOf(u < sweep ? u / sweep : 1)     // the marker slows down near the pole
  raf = requestAnimationFrame(frame)
}
onMounted(() => { if (reduced) { q.value = Q1; return } raf = requestAnimationFrame(frame) })
onUnmounted(() => cancelAnimationFrame(raf))
watch(active, a => { if (a) t0 = 0 })
watch(() => props.run, r => { if (r) t0 = 0 })

// Argand panel: the resonance term, normalised to its peak; it traces a circle through the origin
const O = { x: 250, y: 150 }, S = 220
const amp = computed(() => {
  const r = rAt(q.value) / r0, d = dAt(q.value)
  return { re: r * Math.cos(d), im: r * Math.sin(d) }
})
const pt = computed(() => ({ x: O.x + amp.value.re * S, y: O.y - amp.value.im * S }))
const arc = computed(() => {
  const rr = 30, d = dAt(q.value)
  const e = { x: O.x + rr * Math.cos(d), y: O.y - rr * Math.sin(d) }
  return `M ${O.x + rr} ${O.y} A ${rr} ${rr} 0 ${d > Math.PI ? 1 : 0} 0 ${e.x.toFixed(1)} ${e.y.toFixed(1)}`
})
const deg = computed(() => Math.round(dAt(q.value) * 180 / Math.PI))
const rNow = computed(() => { const r = rAt(q.value); return r < 10 ? r.toFixed(1) : r.toFixed(0) })

// right-hand panels share one q^2 axis
const P = { x0: 370, x1: 750 }
const top = { y0: 135, h: 105 }                       // rate and phase
const bot = { mid: 245, h: 50, max: acpMax * 1.1 }    // A_CP, signed around the middle line
const px = (qq: number) => P.x0 + (qq - Q0) / (Q1 - Q0) * (P.x1 - P.x0)
const line = (f: (qq: number) => number, to = Q1) => {
  let d = ''
  for (const qq of grid) {
    if (qq > to) break
    d += `${d ? 'L' : 'M'} ${px(qq).toFixed(1)} ${f(qq).toFixed(1)} `
  }
  return d
}
const rateLine = line(qq => top.y0 - rateN(qq) * top.h)
const phaseLine = line(qq => top.y0 - (dAt(qq) - theta) / Math.PI * top.h)
const acpY = (qq: number) => bot.mid - acp(qq) / bot.max * bot.h
const acpTrace = computed(() => line(acpY, q.value))
const mx = computed(() => px(q.value))
const ticks = [7, 9, 11, 13]
</script>

<template>
  <svg viewBox="0 0 760 352" class="phasor" role="img" aria-label="Toy model: as q squared crosses the J/psi, the resonance term circles the complex plane and its strong phase relative to the local amplitude runs from 90 to 270 degrees; the CP asymmetry traced below is positive below the resonance, zero at the peak and negative above it">
    <!-- Argand plane -->
    <line :x1="O.x - 240" :y1="O.y" :x2="O.x + 70" :y2="O.y" class="axis" />
    <line :x1="O.x" :y1="O.y + 120" :x2="O.x" :y2="O.y - 125" class="axis" />
    <text :x="O.x + 58" :y="O.y + 20" class="lab">Re</text>
    <text :x="O.x + 8" :y="O.y - 112" class="lab">Im</text>
    <circle :cx="O.x - S / 2" :cy="O.y" :r="S / 2" class="orbit" />
    <line :x1="O.x" :y1="O.y" :x2="O.x + 44" :y2="O.y" class="local" />
    <text :x="O.x + 8" :y="O.y + 40" class="lab" style="fill: var(--matter)">local, real</text>
    <path :d="arc" class="arc" />
    <line :x1="O.x" :y1="O.y" :x2="pt.x" :y2="pt.y" class="vec" />
    <circle :cx="pt.x" :cy="pt.y" r="6" style="fill: var(--anti)" />
    <text x="10" y="300" class="readout">δ = {{ deg }}°</text>
    <text x="10" y="326" class="readout">r = {{ rNow }}</text>

    <!-- rate and strong phase -->
    <line :x1="P.x0" :y1="top.y0" :x2="P.x1" :y2="top.y0" class="axis" />
    <path :d="rateLine" class="shape" />
    <path :d="phaseLine" class="phasecurve" />
    <text :x="P.x0" :y="top.y0 - top.h - 10" class="lab" style="fill: var(--matter)">rate, CP-averaged (log)</text>
    <text :x="P.x1" :y="top.y0 - top.h - 10" text-anchor="end" class="lab" style="fill: var(--anti)">δ, 90° → 270°</text>

    <!-- A_CP, traced as the marker moves -->
    <line :x1="P.x0" :y1="bot.mid" :x2="P.x1" :y2="bot.mid" class="axis" />
    <text :x="P.x0 - 8" :y="bot.mid + 4" text-anchor="end" class="lab">0</text>
    <text :x="P.x0" :y="bot.mid - bot.h - 6" class="lab acp-lab">A</text>
    <text :x="P.x0 + 10" :y="bot.mid - bot.h - 2" class="lab acp-lab" style="font-size: 10px">CP</text>
    <text :x="P.x0 + 26" :y="bot.mid - bot.h - 6" class="lab acp-lab">(q²)</text>
    <path :d="acpTrace" class="trace" />
    <circle :cx="mx" :cy="acpY(q)" r="5" class="tip" />

    <!-- shared q^2 axis -->
    <line :x1="P.x0" :y1="bot.mid + bot.h + 10" :x2="P.x1" :y2="bot.mid + bot.h + 10" class="axis" />
    <g v-for="t in ticks" :key="t">
      <line :x1="px(t)" :x2="px(t)" :y1="bot.mid + bot.h + 10" :y2="bot.mid + bot.h + 15" class="axis" />
      <text :x="px(t)" :y="bot.mid + bot.h + 29" text-anchor="middle" class="lab">{{ t }}</text>
    </g>
    <text :x="P.x1" :y="bot.mid + bot.h + 48" text-anchor="end" class="lab">q² [GeV²/c⁴]</text>
    <text :x="px(m2)" :y="bot.mid + bot.h + 48" text-anchor="middle" class="lab">J/ψ</text>

    <line :x1="mx" :y1="bot.mid + bot.h + 10" :x2="mx" :y2="top.y0 - top.h - 4" class="marker" />
  </svg>
</template>

<style scoped>
.phasor { width: 100%; height: auto; overflow: visible; }
.axis { stroke: var(--rule-strong); stroke-width: 1.5; }
.lab { fill: var(--muted); font-size: 14px; font-family: Arial, Helvetica, sans-serif; }
.acp-lab { fill: var(--orange); }
.orbit { fill: none; stroke: var(--rule-strong); stroke-dasharray: 4 6; }
.local { stroke: var(--matter); stroke-width: 3; opacity: .7; }
.vec { stroke: var(--anti); stroke-width: 3; stroke-linecap: round; }
.arc { fill: none; stroke: var(--ink); stroke-width: 1.5; opacity: .7; }
.readout { fill: var(--ink); font-size: 20px; font-family: 'Times New Roman', Times, serif; }
.shape { fill: none; stroke: var(--matter); stroke-width: 2.5; stroke-linejoin: round; }
.phasecurve { fill: none; stroke: var(--anti); stroke-width: 2.5; stroke-dasharray: 7 5; }
.trace { fill: none; stroke: var(--orange); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
.tip { fill: var(--orange); }
.marker { stroke: var(--ink); stroke-width: 1; opacity: .45; }
</style>
