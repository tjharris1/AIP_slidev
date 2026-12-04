<script setup lang="ts">
// Static penguin diagram: b -> s through a loop of an up-type quark and a W boson;
// the photon or Z is radiated from the W and gives the muon pair.

// sinusoidal "boson" line along a parametric curve
function wavy(p: (t: number) => [number, number], waves: number, amp = 6, n = 260) {
  let d = ''
  for (let i = 0; i <= n; i++) {
    const t = i / n, e = 1e-3
    const [x, y] = p(t)
    const [x2, y2] = p(Math.min(1, t + e)); const [x1, y1] = p(Math.max(0, t - e))
    const tx = x2 - x1, ty = y2 - y1, l = Math.hypot(tx, ty) || 1
    const s = amp * Math.sin(t * waves * 2 * Math.PI)
    d += `${i ? 'L' : 'M'} ${(x - ty / l * s).toFixed(1)} ${(y + tx / l * s).toFixed(1)} `
  }
  return d
}
const Y = 90, R = 110
const v1 = [150, Y], v3 = [370, Y]
const v2 = [260, Y + R]          // bottom of the W loop: gamma/Z vertex
const v4 = [330, Y + R + 60]     // gamma/Z -> mu mu, muons leave to the right
// W: lower semicircle from v1 to v3
const W = wavy(t => [260 - R * Math.cos(Math.PI * t), Y + R * Math.sin(Math.PI * t)], 11)
const G = wavy(t => [v2[0] + (v4[0] - v2[0]) * t, v2[1] + (v4[1] - v2[1]) * t], 4)
</script>

<template>
  <svg viewBox="0 0 520 350" class="peng" role="img" aria-label="Penguin diagram: a b quark emits a W boson and becomes an up-type quark, then reabsorbs the W to become an s quark; a photon or Z radiated from the W gives the muon pair, which leaves to the right">
    <line x1="30" :y1="Y" :x2="v1[0]" :y2="Y" class="q" />
    <line :x1="v1[0]" :y1="Y" :x2="v3[0]" :y2="Y" class="q t" />
    <line :x1="v3[0]" :y1="Y" x2="490" :y2="Y" class="q" />
    <path :d="W" class="w" />
    <path :d="G" class="g" />
    <line :x1="v4[0]" :y1="v4[1]" x2="480" y2="225" class="q" />
    <line :x1="v4[0]" :y1="v4[1]" x2="470" y2="330" class="q" />
    <circle v-for="(v, i) in [v1, v2, v3, v4]" :key="i" :cx="v[0]" :cy="v[1]" r="4" class="vx" />
    <text x="34" :y="Y - 13" class="lab">b</text>
    <text x="470" :y="Y - 13" class="lab">s</text>
    <text x="260" :y="Y - 13" text-anchor="middle" class="lab small">u, c, t</text>
    <text x="148" :y="Y + 92" class="lab wl">W</text>
    <text x="356" :y="Y + 92" class="lab wl">W</text>
    <text :x="(v2[0] + v4[0]) / 2 - 22" :y="(v2[1] + v4[1]) / 2 + 34" text-anchor="end" class="lab gl">γ, Z</text>
    <text x="486" y="232" class="lab">μ⁺</text>
    <text x="476" y="342" class="lab">μ⁻</text>
  </svg>
</template>

<style scoped>
.peng { width: 100%; height: auto; overflow: visible; color: var(--ink); }
line, path { fill: none; stroke-linecap: round; }
.q { stroke: var(--ink); stroke-width: 3; }
.t { stroke: var(--anti); }
.w, .g { stroke: var(--matter); stroke-width: 2.5; }
.vx { fill: var(--ink); }
.lab { fill: var(--ink); font-family: 'Times New Roman', Times, serif; font-size: 24px; font-style: italic; }
.lab.small { font-size: 17px; fill: var(--anti); }
.lab.wl, .lab.gl { fill: var(--matter); }
</style>
