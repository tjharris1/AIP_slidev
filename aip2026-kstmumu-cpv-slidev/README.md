# AIP Congress 2026 talk: CP violation in B0 -> K*0 mu+ mu-

Slidev deck following the AIP.pdf template: 12 slides, white background,
Arial, orange rules and bullets, LHCb / Monash / Bristol logos on the title.
At most one animation per slide; slide 5 swaps its diagrams for an A_CP(q²) toy animation on click.
Based on LHCb-PAPER-2026-007 (arXiv:2605.07582, PRL 137 (2026) 061801).
Figures in public/ are cropped from the paper (CC-BY-4.0).

Requires Node >= 22.12.

    npm install
    npx slidev            # present (press P for presenter view with speaker notes)
    npx slidev export     # PDF (needs playwright-chromium)

components/
  Penguin.vue     static penguin diagram, gamma/Z radiated from the W (slide 2)
  Diagram.vue     static effective (WET) diagrams, local O9 and nonlocal O1,2 + c cbar loop (slide 5)
  Detector.vue    LHCb side-view image with K, pi and muon tracks drawn once on top (slide 7)
  Phasor.vue      J/psi phasor and A_CP trace; starts on the click that reveals it (slide 5)
  Resolution.vue  illustrative q2 spectrum before and after resolution smearing (slide 9)
  WilsonOverlay.vue  Figure 2 with arrows for the measured |C9|, |C10| and phase arcs from the SM direction (slide 11)
