<script setup lang="ts">
// Static effective (WET) diagrams for the origin-of-CP-violation slide.
//   kind="local":    b -> s mu mu at a point-like O9 vertex (the penguin loop shrunk to a point), ~ lambda_t C9
//   kind="nonlocal": b -> s c cbar at a four-quark O1,2 vertex; the c cbar loop (J/psi, psi(2S), D Dbar, ...)
//                    radiates a virtual photon that gives the muon pair, ~ lambda_c
const props = defineProps<{ kind: 'local' | 'nonlocal' }>()

function wavy(a: number[], b: number[], waves: number, amp = 6, n = 160) {
  let d = ''
  const tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty)
  for (let i = 0; i <= n; i++) {
    const t = i / n, s = amp * Math.sin(t * waves * 2 * Math.PI)
    d += `${i ? 'L' : 'M'} ${(a[0] + tx * t - ty / l * s).toFixed(1)} ${(a[1] + ty * t + tx / l * s).toFixed(1)} `
  }
  return d
}

// local
const L = { v: [230, 140] }
// nonlocal
const N = { v: [170, 205], loop: [170, 140], r: 58, v2: [340, 105] }
const loopExit = [N.loop[0] + N.r * Math.cos(-0.45), N.loop[1] + N.r * Math.sin(-0.45)]
const gam = wavy(loopExit, N.v2, 4)
</script>

<template>
  <svg v-if="props.kind === 'local'" viewBox="0 0 460 290" class="dg loc" role="img" aria-label="Effective diagram: the b quark turns into an s quark and a muon pair at a single point-like vertex, the operator O9 with coefficient C9">
    <line x1="30" :y1="L.v[1]" :x2="L.v[0]" :y2="L.v[1]" class="q" />
    <line :x1="L.v[0]" :y1="L.v[1]" x2="430" :y2="L.v[1]" class="q" />
    <line :x1="L.v[0]" :y1="L.v[1]" x2="430" y2="215" class="q" />
    <line :x1="L.v[0]" :y1="L.v[1]" x2="405" y2="280" class="q" />
    <rect :x="L.v[0] - 9" :y="L.v[1] - 9" width="18" height="18" class="op" :transform="`rotate(45 ${L.v[0]} ${L.v[1]})`" />
    <text x="32" :y="L.v[1] - 12" class="sym">b</text>
    <text x="414" :y="L.v[1] - 12" class="sym">s</text>
    <text x="436" y="226" class="sym">μ⁺</text>
    <text x="410" y="294" class="sym">μ⁻</text>
    <text :x="L.v[0]" :y="L.v[1] - 26" text-anchor="middle" class="opl">C₉ O₉</text>
    <text :x="L.v[0]" y="40" text-anchor="middle" class="note">point-like: heavy W, Z, t (and new physics)</text>
    <text :x="L.v[0]" y="56" text-anchor="middle" class="note">integrated out</text>
  </svg>

  <svg v-else viewBox="0 0 460 290" class="dg nonloc" role="img" aria-label="Effective diagram: the b quark turns into an s quark and a c c-bar pair at a four-quark vertex, operators O1 and O2; the c c-bar loop, including the J/psi, psi(2S) and D D-bar states, emits a virtual photon that gives the muon pair">
    <line x1="30" :y1="N.v[1]" :x2="N.v[0]" :y2="N.v[1]" class="q" />
    <line :x1="N.v[0]" :y1="N.v[1]" x2="430" :y2="N.v[1]" class="q" />
    <circle :cx="N.loop[0]" :cy="N.loop[1]" :r="N.r" class="blob" />
    <circle :cx="N.loop[0]" :cy="N.loop[1]" :r="N.r" class="loopq" />
    <path :d="gam" class="bos" />
    <line :x1="N.v2[0]" :y1="N.v2[1]" x2="430" y2="40" class="q" />
    <line :x1="N.v2[0]" :y1="N.v2[1]" x2="430" y2="140" class="q" />
    <circle :cx="N.v2[0]" :cy="N.v2[1]" r="4" class="vx" />
    <circle :cx="loopExit[0]" :cy="loopExit[1]" r="4" class="vx" />
    <rect :x="N.v[0] - 9" :y="N.v[1] - 9" width="18" height="18" class="op" :transform="`rotate(45 ${N.v[0]} ${N.v[1]})`" />
    <text x="32" :y="N.v[1] - 12" class="sym">b</text>
    <text x="414" :y="N.v[1] - 12" class="sym">s</text>
    <text :x="N.loop[0] - N.r - 16" :y="N.loop[1] + 6" class="sym sm">c</text>
    <text :x="N.loop[0] + N.r + 6" :y="N.loop[1] + 34" class="sym sm">c̄</text>
    <text :x="N.loop[0]" :y="N.loop[1] - 2" text-anchor="middle" class="inloop">J/ψ, ψ(2S),</text>
    <text :x="N.loop[0]" :y="N.loop[1] + 15" text-anchor="middle" class="inloop">DD̄, …</text>
    <text x="268" y="70" class="sym">γ*</text>
    <text x="436" y="44" class="sym">μ⁺</text>
    <text x="436" y="150" class="sym">μ⁻</text>
    <text :x="N.v[0]" :y="N.v[1] + 34" text-anchor="middle" class="opl">C₁,₂ O₁,₂</text>
  </svg>
</template>

<style scoped>
.dg { width: 100%; height: auto; overflow: visible; }
.loc { --c: var(--matter); }
.nonloc { --c: var(--anti); }
line, path { fill: none; stroke-linecap: round; }
.q { stroke: var(--ink); stroke-width: 2.6; }
.bos { stroke: var(--c); stroke-width: 2.3; }
.vx { fill: var(--ink); }
.op { fill: var(--c); stroke: var(--ink); stroke-width: 1.5; }
.blob { fill: color-mix(in srgb, var(--c) 12%, white); stroke: none; }
.loopq { fill: none; stroke: var(--c); stroke-width: 3; }
.sym { fill: var(--ink); font: italic 21px 'Times New Roman', Times, serif; }
.sym.sm { fill: var(--c); font-size: 19px; }
.opl { fill: var(--c); font: italic 20px 'Times New Roman', Times, serif; }
.inloop { fill: var(--c); font: 13px Arial, Helvetica, sans-serif; }
.note { fill: var(--muted); font: 12px Arial, Helvetica, sans-serif; }
</style>
