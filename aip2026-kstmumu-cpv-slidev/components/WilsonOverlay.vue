<script setup lang="ts">
// Figure 2 (LHCb-PAPER-2026-007) with the measured C9 and C10 drawn on top:
// a line from the origin to each fitted point (magnitude) and an arc from the SM direction (phase).
// Image is 742 x 584 px; plot frame x 110..716 for Re -6..6, y 17..500 for Im 2..-2.
const IW = 742, IH = 584
const X0 = 110, X1 = 716, Y0 = 17, Y1 = 500
const px = (re: number) => X0 + (re + 6) / 12 * (X1 - X0)
const py = (im: number) => Y0 + (2 - im) / 4 * (Y1 - Y0)
const O = [px(0), py(0)]

// measured values (paper): |C9| = 3.50, Im C9 = -0.23, delta phi = -0.067; |C10| = 4.04, Im C10 = -0.17, delta phi = 0.043
const c9 = { mag: 3.50, im: -0.23, dphi: '−0.067' }
const c10 = { mag: 4.04, im: -0.17, dphi: '0.043' }
const p9 = [px(Math.sqrt(c9.mag ** 2 - c9.im ** 2)), py(c9.im)]
const p10 = [px(-Math.sqrt(c10.mag ** 2 - c10.im ** 2)), py(c10.im)]

// arcs drawn in screen space from the SM direction to the measured line
const R = 110
function arc(p: number[], dir: 1 | -1) {
  const a = Math.atan2(p[1] - O[1], (p[0] - O[0]) * dir)   // screen angle below the axis
  const sx = O[0] + dir * R, sy = O[1]
  const ex = O[0] + dir * R * Math.cos(a), ey = O[1] + R * Math.sin(a)
  return `M ${sx} ${sy} A ${R} ${R} 0 0 ${dir > 0 ? 1 : 0} ${ex.toFixed(1)} ${ey.toFixed(1)}`
}
const arc9 = arc(p9, 1)
const arc10 = arc(p10, -1)
</script>

<template>
  <div class="wo">
    <img src="/fig2.png" alt="Likelihood contours of C9 and C10 in the complex plane with SM predictions; lines from the origin mark the measured magnitude and phase of each" />
    <svg :viewBox="`0 0 ${IW} ${IH}`" class="ov" aria-hidden="true">
      <defs>
        <marker id="wo-a9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#1f3fbf" /></marker>
        <marker id="wo-a10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#b3261e" /></marker>
      </defs>
      <!-- C9 -->
      <line :x1="O[0]" :y1="O[1]" :x2="p9[0]" :y2="p9[1]" class="ln c9" marker-end="url(#wo-a9)" />
      <path :d="arc9" class="arc c9" />
      <text :x="(O[0] + p9[0]) / 2" :y="O[1] - 12" text-anchor="middle" class="lab c9">|C₉| = {{ c9.mag.toFixed(2) }}</text>
      <text :x="O[0] + 14" :y="O[1] + 62" class="lab c9">δφ = {{ c9.dphi }}</text>
      <!-- C10 -->
      <line :x1="O[0]" :y1="O[1]" :x2="p10[0]" :y2="p10[1]" class="ln c10" marker-end="url(#wo-a10)" />
      <path :d="arc10" class="arc c10" />
      <text :x="(O[0] + p10[0]) / 2" :y="O[1] - 12" text-anchor="middle" class="lab c10">|C₁₀| = {{ c10.mag.toFixed(2) }}</text>
      <text :x="O[0] - 14" :y="O[1] + 62" text-anchor="end" class="lab c10">δφ = {{ c10.dphi }}</text>
    </svg>
  </div>
</template>

<style scoped>
.wo { position: relative; width: 100%; max-width: calc(22.5rem * 742 / 584); margin: 0 auto; }
.wo img { display: block; width: 100%; height: auto; }
.ov { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.ln { stroke-width: 3; }
.arc { fill: none; stroke-width: 3; }
.c9 { stroke: #1f3fbf; fill: #1f3fbf; }
.c10 { stroke: #b3261e; fill: #b3261e; }
.arc.c9, .arc.c10 { fill: none; }
.lab { font: 21px Arial, Helvetica, sans-serif; stroke: none; paint-order: stroke; }
.lab { stroke: #fff; stroke-width: 5px; }
</style>
