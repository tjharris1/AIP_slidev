<script setup lang="ts">
import { useReplay } from './useReplay'
const go = useReplay()
// Overlay on the LHCb side view (y-z plane, image 2140 x 1359 px).
// The dipole bends in x, out of this plane, so tracks are drawn straight here.
const W = 2140, H = 1359
const PV = [150, 734]                       // interaction region inside the vertex locator
const tracks = [
  { id: 'mup', end: [1705, 468], label: 'μ⁺', cls: 'mup', lx: 1725, ly: 470 },
  { id: 'mum', end: [1705, 1002], label: 'μ⁻', cls: 'mum', lx: 1725, ly: 1020 },
  { id: 'k', end: [1330, 600], label: 'K⁺', cls: 'had', lx: 1300, ly: 690 },
  { id: 'pi', end: [1330, 868], label: 'π⁻', cls: 'had', lx: 1300, ly: 815 },
]
</script>

<template>
  <div class="det-wrap" :class="{ go }">
    <img src="/lhcb-detector.jpg" alt="Side view of the LHCb detector: vertex locator, RICH1, TT, magnet, tracking stations T1 to T3, RICH2, calorimeters and muon stations M1 to M5" />
    <svg :viewBox="`0 0 ${W} ${H}`" class="overlay" aria-hidden="true">
      <line v-for="t in tracks" :key="t.id" :x1="PV[0]" :y1="PV[1]" :x2="t.end[0]" :y2="t.end[1]"
            :class="['trk', t.cls]" pathLength="1" />
      <circle :cx="PV[0]" :cy="PV[1]" r="16" class="pv" />
      <text v-for="t in tracks" :key="t.id + 'l'" :x="t.lx" :y="t.ly" :class="['tl', t.cls]">{{ t.label }}</text>
    </svg>
  </div>
</template>

<style scoped>
.det-wrap { position: relative; }
.det-wrap img { display: block; width: 100%; height: auto; }
.overlay { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.trk { stroke-width: 11; stroke-linecap: round; stroke-dasharray: 1; stroke-dashoffset: 1; }
.trk.mup { stroke: #6B3FA0; }
.trk.mum { stroke: #00838A; }
.trk.had { stroke: #222; stroke-width: 8; }
.pv { fill: #000; opacity: 0; }
.tl { font: italic 72px 'Times New Roman', Times, serif; opacity: 0; paint-order: stroke; stroke: #fff; stroke-width: 10px; }
.tl.mup { fill: #6B3FA0; } .tl.mum { fill: #00838A; } .tl.had { fill: #222; text-anchor: end; }
.go .trk { animation: draw 1.6s ease-in-out .3s forwards; }
.go .pv { animation: fade .3s ease .2s forwards; }
.go .tl { animation: fade .5s ease 1.7s forwards; }
@keyframes draw { to { stroke-dashoffset: 0; } }
@keyframes fade { to { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .trk { stroke-dashoffset: 0; } .pv, .tl { opacity: 1; } .go .trk, .go .pv, .go .tl { animation: none; } }
</style>
