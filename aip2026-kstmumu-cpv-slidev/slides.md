---
theme: default
title: CP violation analysis of local and nonlocal amplitudes in the B⁰ → K*⁰μ⁺μ⁻ decay
info: |
  AIP Congress, 8 December 2026. Based on LHCb-PAPER-2026-007,
  Phys. Rev. Lett. 137 (2026) 061801, arXiv:2605.07582.
  Figures reproduced from the paper (CC-BY-4.0, CERN for the benefit of the LHCb collaboration).
colorSchema: light
fonts:
  sans: Arial
  provider: none
transition: fade
mdc: true
layout: default
class: title
---

# CP violation analysis of local and nonlocal amplitudes in the B<sup>0</sup> → K\*<sup>0</sup>μ<sup>+</sup>μ<sup>-</sup> decay.

<div class="title-rule"></div>

<div class="authors">Ulrik Egede, Tom Hadavizadeh, <strong>Tom Harris</strong>, Riley Henderson, Zahra Moghaddam,<br/>Kostas Petridis, Rongrong Song</div>

<div class="venue">AIP Congress 8/12/2026</div>

<img class="logo-l" src="/logos/lhcb.png" alt="LHCb" />
<div class="logo-r"><img src="/logos/monash.png" alt="Monash University" /><img src="/logos/bristol.png" alt="University of Bristol" /></div>


---

# Flavour changing neutral currents

<div class="grid grid-cols-[1fr_1.05fr] gap-10 items-center">
<div>

- $b\to s$ changes flavour but not charge: no tree-level diagram in the SM, only loops
- Branching fractions of order $10^{-6}$
- Heavy new particles can run in the same loop and compete with the SM contribution
- So these decays are a sensitive probe of physics beyond the SM

</div>
<div>
<Penguin />
</div>
</div>

<!--
Penguin draws itself once on entry: b emits a W, becomes u/c/t, radiates a photon or Z to the muon pair, reabsorbs the W as an s.
-->

---

# Flavour anomalies in b → sll
 
<div class="grid grid-cols-[1.5fr_1.5fr_1fr] gap-4 mt-1 cards anom">
<div>

### Angular observables
 
<img class="anom-fig" src="/anomalies/p5new.svg" style="width: 100%; height: auto; max-height: 17rem; object-fit: contain;" alt="P5-prime versus q squared: LHCb, CMS, Belle and ATLAS measurements compared with the SM prediction" />
<div class="small"><a href="https://journals.aps.org/prl/abstract/10.1103/24g9-yn9d">LHCb, PRL 137 (2026) 021802</a></div>
</div>
<div>

### Branching fractions
 
<img class="anom-fig" src="/anomalies/bf.svg" style="width: 100%; height: auto; max-height: 17rem; object-fit: contain;" alt="Differential branching fraction versus q squared: CDF, Belle and LHCb measurements compared with the SM prediction band" />
<div class="small"><a href="https://journals.aps.org/prd/abstract/10.1103/PhysRevD.107.014511">HPQCD, PRD 107 (2023) 014511</a></div>
</div>
<div>

### A shift in $\mathcal{C}_9$?
 
<img class="anom-fig" src="/anomalies/c9.svg" style="width: 100%; height: auto; max-height: 17rem; object-fit: contain;" alt="Measurements of NP in C9" />
<div class="small"><a href="https://link.springer.com/article/10.1140/epjc/s10052-023-11824-0">Algueró et al., EPJC 83 (2023) 648</a></div>
</div>
</div>
 
- The problem is QCD. Without reliable control of the hadronic effects, no firm conclusion on new physics is possible. By including these nonlocal effects in our modelling, we can isolate and draw out NP contributions.


<!-- <div class="credit">LHCb, PRL 137 (2026) 021802; CMS, PLB 864 (2025) 139406</div> -->

<!--
Lepton universality: the 2022 LHCb R_K / R_K* update is consistent with the SM, so the remaining tension is in the muon modes, and it projects onto C9.
-->

---

# In Weak Effective Theory

- Weak Effective Theory is the framework within which the contributions to $B^0\to K^{*0}\mu^+\mu^-$ are described

$$
\mathcal{H}_{\rm eff} = -\frac{4G_F}{\sqrt2}\,\lambda_t \sum_i \mathcal{C}^{(\prime)}_i\,\mathcal{O}^{(\prime)}_i ,
\qquad \lambda_q = V_{qb}V^*_{qs}
$$

- Heavy physics ($W$, $Z$, $t$, and anything new) is integrated out with the Wilson coefficients $\mathcal{C}_i$ describing the strength of effective multibody interactions
- Primed coefficients are the right-handed counterparts

<div class="grid grid-cols-3 gap-8 mt-5 wc">
<div>
<div class="name">

$\mathcal{C}_7$

</div>
<p>electromagnetic dipole</p>
</div>
<div>
<div class="name">

$\mathcal{C}_9$

</div>
<p>vector lepton current</p>
</div>
<div>
<div class="name">

$\mathcal{C}_{10}$

</div>
<p>axial-vector lepton current</p>
</div>
</div>

- In the SM every $\mathcal{C}_i$ is real, so an imaginary part is a direct sign of new CP violation.


---
class: origin
---

# CP violation in $B^0\to K^{*0}\mu^+\mu^-$

<div class="grid grid-cols-[0.82fr_1.5fr] gap-7">
<div class="cp-left">

- The SM mechanism for CP violation is too weak to explain the matter dominance of the Universe
- $K^-\pi^+$ tags $\overline{B}{}^0$ and $K^+\pi^-$ tags $B^0$ making it possible to tell them apart
- Each amplitude has a strong phase $\delta$, common to both, and a weak phase $\phi$, which flips sign

$$\Gamma(\overline{B}{}^0)-\Gamma(B^0) \propto \sin\delta_1 - \delta_2\;\sin\phi_1 - \phi_2$$

</div>
<div>
<div class="swap">
<div v-click-hide="1" class="swap-item">

<div class="grid grid-cols-[1fr_auto_1fr] gap-2 items-center">
<div>
<div class="dg-head b0">

**Penguin** (local): $\;\lambda_t\,\mathcal{C}_9$

</div>
<div class="dg-wrap"><Diagram kind="local" /></div>
</div>
<div class="plus">+</div>
<div>
<div class="dg-head b0bar">

**Charm** (nonlocal): $\;\lambda_c\,\mathcal{A}_{c\bar c}(q^2)$

</div>
<div class="dg-wrap"><Diagram kind="nonlocal" /></div>
</div>
</div>

</div>
<div v-click="1" class="swap-item">
<Phasor :run="$clicks >= 1" />
<div class="toy-line">

Toy model: one $J/\psi$ Breit–Wigner (width broadened for visibility), 90° coupling phase, $\phi=0.067$

</div>
</div>
</div>


$$
\Gamma(\overline{B}{}^0)-\Gamma(B^0)\;\propto\;
|\lambda_t\mathcal{C}_9|\,|\lambda_c\mathcal{A}_{c\bar c}|\;
\textcolor{#F49100}{\sin\delta_{c\bar c}(q^2)}\;
\textcolor{#6B3FA0}{\sin\!\big(\arg(\lambda_t/\lambda_c)+\delta\phi_{\mathcal{C}_9}\big)}
$$

</div>
</div>

<div class="grid grid-cols-2 gap-8 mt-2">
<div class="panel" style="border-color: #F49100">

Strong phase: only the nonlocal part has one, turning through 180° across each resonance, plus open-charm thresholds. So the difference appears near the charmonium.

</div>
<div class="panel" style="border-color: var(--anti)">

Weak phase: in the SM only $\arg(\lambda_t/\lambda_c) = 0.0189$, so the SM asymmetry is tiny. A complex $\mathcal{C}_9$ from new physics adds $\delta\phi_{\mathcal{C}_9}$.

</div>
</div>


---

# Putting it all together

$$
\mathcal{A}^{L,R}_\lambda = \mathcal{N}_\lambda\,\lambda_t\Big\{
\big[(\mathcal{C}^{\rm eff}_{9\lambda}(q^2)\pm\mathcal{C}'_9)\mp(\mathcal{C}_{10}\pm\mathcal{C}'_{10})\big]\mathcal{F}_\lambda
+ k_\lambda\big[\mathcal{C}_7+\Delta\mathcal{C}_{7\lambda}\pm\mathcal{C}'_7\big]\mathcal{T}_\lambda\Big\}
$$

- <span class="b0">Penguin</span> (local): the Wilson coefficients. Form factors $\mathcal{F}_\lambda$, $\mathcal{T}_\lambda$ from theory
- <span class="b0bar">Charmonium and charm loops</span> (nonlocal): folded into $\mathcal{C}^{\rm eff}_{9\lambda}(q^2)$ with a dispersion relation


$$
\mathcal{C}^{\rm eff}_{9\lambda}(q^2) = \textcolor{#00838A}{\mathcal{C}_9}
+ \textcolor{#6B3FA0}{\frac{\lambda_c}{\lambda_t}\Big[\mathcal{Y}_{c\bar c}(q_0^2) + \frac{q^2-q_0^2}{\pi}\!\int\!\frac{\rho_{c\bar c,\lambda}(s)\,ds}{(s-q_0^2)(s-q^2-i\epsilon)}\Big]}
+ \frac{\lambda_u}{\lambda_t}\big[\,q\bar q\ \text{analogue}\,\big]
$$

<div class="small">

Spectral density: $\rho(770)$, $\omega$, $\phi$, $J/\psi$, $\psi(2S)$, $\psi(3770)$, $\psi(4040)$, $\psi(4160)$, plus one effective P-wave $D^*\overline{D}$ term for open charm. Subtracted at $q_0^2=-4.6$ GeV²/c⁴.

</div>

- Prior results such as the binned LHCb analysis at low $q^2$ were only sensitive to CP violation in the interference between penguin amplitudes with the same strong phase
- By looking at the full $q^2$ spectrum we extend sensitivity to include interference between the rare penguin amplitude and the charm resonances


---

# The LHCb Experiment

<div class="grid grid-cols-[1.95fr_1fr] gap-6 items-center">
<div>
<Detector />
</div>
<div>

- Forward spectrometer, $2<\eta<5$
- Silicon vertex detector and tracking around a 4 Tm dipole: precise vertices and momenta
- Two RICH detectors and the muon system for particle ID: $K$ vs. $\pi$, and muon identification
- Magnet polarity regularly reversed to mitigate detection asymmetries

</div>
</div>

<div class="mt-3">

</div>


---

# Building the measurement

<div class="fig-grid">

- We consider the full Run 1 + Run 2 dataset from the LHCb Experiment for this analysis, corresponding to 8.4 fb⁻¹ of data
- Normalise to the common mode $B^0\to J/\Psi K^{*0}$ to control the yields.
- Simultaneous 4D unbinned fit to $B^0$ and $\overline{B}{}^0$, 153 free parameters: $|\mathcal{C}_9|$, $|\mathcal{C}_{10}|$ shared, phases $\pm\delta\phi_{\mathcal{C}_9}$, $\pm\delta\phi_{\mathcal{C}_{10}}$

<div class="fig-frame">
<!-- <img src="/measurement/angles.svg" class="meas-angles" alt="Definition of the decay angles theta_l, theta_K and phi in B0 to K*0 mu+ mu-" /> -->
<img src="/measurement/q2_spec.svg" class="fig" alt="Sketch of the q-squared spectrum: photon pole, light-quark resonances, J/psi, psi(2S), broad charmonium above open-charm threshold, and the regions sensitive to C7, C9 and C10" />
</div>
</div>


---

# $q^2$ resolution

<div class="reso-wrap"><Resolution /></div>

<div class="grid grid-cols-3 gap-8 mt-2 small-body">
<div>

- True shape of the $q^2$ spectrum is not accessible in experiment due to the finite resolution of the detector

</div>
<div>

- Resolution is modelled with Gaussian plus two Crystal Balls, from data around $J/\psi$ and $\psi(2S)$, simulation around $\phi$

</div>
<div>

- A convolution smears the true $q^2$ spectrum such that the shape can be fitted

</div>
</div>


---

# Results

<div class="fig-grid">
<div>

<div class="small">

Fit projections for $\overline{B}{}^0$ (top) and $B^0$ (middle). Bottom: the direct asymmetry $A_{CP}(q^2)$ from the fit.

</div>

- The fit describes the full spectrum, charmonium included
- $A_{CP}$ swings at the $J/\psi$ and $\psi(2S)$, where the strong phase turns
- Within a few per cent everywhere; the ±1σ band covers zero

</div>
<div class="fig-frame">
<img src="/fig1.png" class="fig" alt="q-squared distributions for B0bar and B0 with fit components, and A_CP versus q-squared" />
<div v-click class="ring" style="left: 53.5%; top: 77%; width: 8%; height: 15%"></div>
<div v-after class="ring" style="left: 71%; top: 77%; width: 7.5%; height: 15%"></div>
</div>
</div>

<div class="credit">Figure 1, LHCb-PAPER-2026-007 (CC-BY-4.0)</div>


---

# Results cont.

<div class="fig-grid" style="grid-template-columns: 1.1fr 1fr">
<div class="fig-frame">
<WilsonOverlay />
</div>
<div>

- $\mathrm{Re}\,\mathcal{C}_9 = 3.50 \pm 0.30 \pm 0.15$
- $\mathrm{Im}\,\mathcal{C}_9 = -0.23 \pm 0.11 \pm 0.04$
- $\mathrm{Re}\,\mathcal{C}_{10} = -4.04 \pm 0.18 \pm 0.15$
- $\mathrm{Im}\,\mathcal{C}_{10} = -0.17 \pm 0.14 \pm 0.04$
- No significant CP violation; imaginary parts now known better than real parts
- $\mathrm{Re}\,\mathcal{C}_9$ sits about 0.8 below the SM, at 2.1σ: the same direction as other analyses, weaker because nonlocal effects are fitted, not assumed

</div>
</div>

<div class="credit">Figure 2, LHCb-PAPER-2026-007 (CC-BY-4.0)</div>


---

# Conclusions and beyond

<div class="grid grid-cols-[1fr_1.55fr] gap-9">
<div>

### This result

- First direct measurement of the phases of $\mathcal{C}_9$ and $\mathcal{C}_{10}$, over the full $q^2$ spectrum
- More than an order of magnitude improvement over previous measurements of the weak phase
- Consistent with the SM with sensitivity at the level of the SM weak phase

</div>
<div>

### Towards a Run 3 measurement

<table class="syst">
<thead><tr><th>Run 1 + 2 analysis</th><th>Run 3 analysis</th></tr></thead>
<tbody>
<tr>
<td>

External $\mathcal{B}(B^0\to J/\psi K^{*0})$ needed for normalisation: dominant systematic for $|\mathcal{C}_9|$, $|\mathcal{C}_{10}|$

</td>
<td>

Normalise to $B^+\to J/\psi K^{+}$ instead, smaller external uncertainty for a smaller systematic.

</td>
</tr>
<tr>
<td>

$q^2$ resolution modelled in 3 distinct regions and matched at the edges.

</td>
<td>

$q^2$ resolution components weighted continuously as a function of $q^2$, no edges to match.

</td>
</tr>
<tr>
<td>

Likelihood calculation done on CPUs: glacially slow.

</td>
<td>

New fit framework that runs on GPUs for a much faster calculation.

</td>
</tr>
</tbody>
</table>

<div class="small mt-2">

</div>
</div>
</div>

<div class="thanks mt-6">Thank you</div>


