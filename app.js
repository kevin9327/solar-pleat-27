(function () {
  "use strict";

  // 1. Optional YouTube Film Injection
  const stage = document.getElementById("film-stage");
  const ytId = stage ? (stage.dataset.ytId || "").trim() : "";
  if (stage && ytId) {
    stage.innerHTML =
      '<iframe src="https://www.youtube.com/embed/' +
      encodeURIComponent(ytId) +
      '?rel=0&modestbranding=1" title="SOLAR-PLEAT 27 Runway Film" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
  }

  // 2. Five-Look Paris Couture Dossier Selector
  const LOOK_DATA = {
    look01: {
      title: "Look 01: Obsidian Archival Vest & Asymmetric Wing",
      desc: "Entering the concrete hall carrying an unbroken 8mm flat-packed folio, Look 01 unfolds across shoulders and torso into a rigid cantilevered obsidian lacquer vest—igniting hidden vermilion cinnabar inside deep fold valleys at brisk stride velocity.",
      topo: "Miura-ori Spine + Asym Wing",
      chroma: "Vermilion Cinnabar (#C83E2B)",
      pack: "8 mm Archival Folio",
      bloom: "1.7× Shoulder Span",
      img: "plates/p_04.webp",
      fig: "PLATE 04 — LOOK 01 MID-STRIDE REVEAL",
      mat: "OTTCHIL HANJI + BLUED SPRING STEEL"
    },
    look02: {
      title: "Look 02: Mirror-Axis Dorsal Spine Trench",
      desc: "From the front, severe tailored wool-silk and matte obsidian coats project classic Paris discipline. In the monolithic runway mirror beside her, locked dorsal Miura-ori ribs fan open like sculptural obsidian wings flashing mineral malachite green.",
      topo: "Articulated Dorsal Spine",
      chroma: "Malachite + Cinnabar Valleys",
      pack: "10 mm Tailored Coat Pack",
      bloom: "1.9× Dorsal Spine Flare",
      img: "plates/p_06.webp",
      fig: "PLATE 06 — LOOK 02 MIRROR REFLECTION PROOF",
      mat: "LACQUERED HANJI + WOOL-SILK"
    },
    look03: {
      title: "Look 03: Backlit Raw Mulberry Halo Collar",
      desc: "Crafted from unbleached fibrous dak mulberry paper without obsidian over-coating, Look 03’s soaring halo collar becomes translucent golden light inside the Solar Oculus beam while inner malachite accordion gussets anchor structural poise.",
      topo: "Radial Curved-Crease Halo",
      chroma: "Mineral Malachite (#2A6B5C)",
      pack: "8 mm Unbleached Ring Folio",
      bloom: "2.1× Halo Elevation",
      img: "plates/p_07.webp",
      fig: "PLATE 07 — LOOK 03 SOLAR TRANSLUCENCY",
      mat: "RAW UNBLEACHED DAK HANJI"
    },
    look04: {
      title: "Look 04: Counter-Rotating Kinetic Lantern Skirt",
      desc: "Alternating glossy black ottchil blades and raw ivory knife-pleats swing asymmetrically in counter-phase to every split-toe boot heel strike—pulsing saturated vermilion and emerald malachite shadows across honed basalt.",
      topo: "Double-Helix Knife Pleats",
      chroma: "Alternating Cinnabar & Malachite",
      pack: "9 mm Accordion Wrap",
      bloom: "2.2× Stride Counter-Swing",
      img: "plates/p_08.webp",
      fig: "PLATE 08 — LOOK 04 LANTERN STRIDE",
      mat: "CONTRAST LACQUER + KNIFE PLEATS"
    },
    look05: {
      title: "Look 05: 144-Crease Monumental Solar Cape Finale",
      desc: "The architectural climax: all 144 hinged Miura-ori and spring-steel ribs deploy simultaneously to a monumental 2.4× symmetrical wingspan—casting razor-sharp sundial rays across dark basalt before collapsing cleanly back to 8mm flatness.",
      topo: "144-Hinge Hybrid Lattice",
      chroma: "Full Dual-Pigment Spectrum",
      pack: "8 mm Archival Monograph",
      bloom: "2.4× Full Architectural Span",
      img: "plates/p_10.webp",
      fig: "PLATE 10 — GRAND FINALE 2.4× WINGSPAN",
      mat: "COMPLETE SYSTEM + BASALT SUNDIAL"
    }
  };

  const lookBtns = document.querySelectorAll(".look-btn");
  const elTitle = document.getElementById("look-title");
  const elDesc = document.getElementById("look-desc");
  const elTopo = document.getElementById("look-topo");
  const elChroma = document.getElementById("look-chroma");
  const elPack = document.getElementById("look-pack");
  const elBloom = document.getElementById("look-bloom");
  const elImg = document.getElementById("look-img");
  const elFig = document.getElementById("look-fig");
  const elMat = document.getElementById("look-mat");

  lookBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const d = LOOK_DATA[btn.dataset.look];
      if (!d) return;
      lookBtns.forEach((b) => b.setAttribute("aria-selected", b === btn ? "true" : "false"));
      elTitle.textContent = d.title;
      elDesc.textContent = d.desc;
      elTopo.textContent = d.topo;
      elChroma.textContent = d.chroma;
      elPack.textContent = d.pack;
      elBloom.textContent = d.bloom;
      elImg.src = d.img;
      elFig.textContent = d.fig;
      elMat.textContent = d.mat;
    });
  });

  // 3. Stride-Velocity Kinetic Fold Simulator
  const slVel = document.getElementById("sl-vel");
  const slSteel = document.getElementById("sl-steel");
  const valVel = document.getElementById("val-vel");
  const valSteel = document.getElementById("val-steel");
  const outSpan = document.getElementById("out-span");
  const outChroma = document.getElementById("out-chroma");
  const svgPleats = document.getElementById("svg-pleats");
  const svgShadow = document.getElementById("svg-shadow");
  const svgCap = document.getElementById("svg-pleat-cap");
  const btnSnap = document.getElementById("btn-snap");

  function renderPleats() {
    const vel = parseFloat(slVel.value);
    const steel = parseFloat(slSteel.value);
    valVel.textContent = vel.toFixed(2) + " m/s";
    valSteel.textContent = steel.toFixed(0) + " % PRELOAD";

    // Opening factor modulated smoothly by stride acceleration vs steel tension
    const open = Math.min(1.0, Math.max(0.0, (vel / 2.2) * (1.25 - 0.35 * (steel / 100))));
    const ratio = 1.0 + 1.4 * open;
    const chromaPct = Math.round(open * 100);

    outSpan.textContent = ratio.toFixed(1) + "×";
    outChroma.textContent = chromaPct + " %";

    svgShadow.setAttribute("rx", String(Math.round(35 + 125 * open)));
    svgPleats.innerHTML = "";

    const cx = 190;
    const shoulderY = 104;
    const rays = 14;
    const maxRadius = 158;
    const minWidth = 22;

    [-1, 1].forEach((side) => {
      for (let i = 0; i < rays; i++) {
        const frac = i / rays;
        const nextFrac = (i + 1) / rays;
        const maxAngle = 0.08 + 1.48 * open;
        const a0 = maxAngle * frac;
        const a1 = maxAngle * nextFrac;
        const r = 135 + 24 * open * Math.sin(frac * Math.PI);

        const x0 = cx + side * (minWidth * 0.4 + Math.sin(a0) * r * (0.18 + 0.82 * open));
        const y0 = shoulderY + Math.cos(a0) * 145;
        const x1 = cx + side * (minWidth * 0.4 + Math.sin(a1) * r * (0.18 + 0.82 * open));
        const y1 = shoulderY + Math.cos(a1) * 145;

        const poly = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
        poly.setAttribute("points", `${cx + side * 8},${shoulderY} ${x0.toFixed(1)},${y0.toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)}`);

        let fill = "#1A1918";
        if (i % 2 === 1) {
          if (open > 0.22 && i >= 4 && i <= 9) {
            fill = i % 4 === 1 ? "#C83E2B" : "#2A6B5C";
          } else {
            fill = "#EBE5D9";
          }
        }
        poly.setAttribute("fill", fill);
        poly.setAttribute("stroke", "#111110");
        poly.setAttribute("stroke-width", "0.9");
        svgPleats.appendChild(poly);
      }
    });

    svgCap.textContent =
      open < 0.08
        ? "RESTING FOLIO 8 MM · CHROMA CONCEALED · 0.00 WATTS"
        : `STRIDE ${vel.toFixed(1)} M/S · ${ratio.toFixed(1)}× WINGSPAN · ${chromaPct}% VALLEY CHROMA`;
  }

  [slVel, slSteel].forEach((el) => el.addEventListener("input", renderPleats));
  renderPleats();

  // Tactile Web Audio crisp hanji paper snap + spring steel harmonic cue
  if (btnSnap) {
    btnSnap.addEventListener("click", () => {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const now = ctx.currentTime;
        // Brief filtered white-noise transient mimicking crisp starched hanji crease snap
        const len = ctx.sampleRate * 0.14;
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.025));
        }
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.setValueAtTime(2200, now);
        bp.Q.setValueAtTime(1.8, now);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.35, now);
        src.connect(bp);
        bp.connect(g);
        g.connect(ctx.destination);
        src.start(now);
      } catch (_) {}
      slVel.value = "2.25";
      renderPleats();
    });
  }

  // 4. 12-Plate Archival Exhibition Grid + Lightbox
  const PLATES = [
    { src: "plates/p_01.webp", id: "PLATE 01", title: "8 mm Archival Obsidian Folio", cap: "Zero-waste embossed hanji sheet with blued steel micro-rivets resting flat before unfolding." },
    { src: "plates/p_02.webp", id: "PLATE 02", title: "Gloved 3D Origination Bloom", cap: "Hands lifting the flat folio trigger rigid Miura-ori diamond creases flashing initial vermilion valleys." },
    { src: "plates/p_03.webp", id: "PLATE 03", title: "Solar Oculus Runway Entrance", cap: "Tadao Ando-inspired raw concrete hall sliced by diagonal daylight as Look 01 strides forward." },
    { src: "plates/p_04.webp", id: "PLATE 04", title: "Look 01: Cantilevered Vest Reveal", cap: "Rigid matte obsidian facets split sharply across shoulder planes revealing saturated cinnabar." },
    { src: "plates/p_05.webp", id: "PLATE 05", title: "Dak Fiber & Micro-Riveted Spring Steel", cap: "Long raw mulberry fibers meeting brushed ottchil lacquer crests and blued tempered flex ribs." },
    { src: "plates/p_06.webp", id: "PLATE 06", title: "Look 02: Mirror-Axis Dorsal Coat", cap: "Architectural mirror concurrently reveals front tailoring and kinetic dorsal spine ribs fanning open." },
    { src: "plates/p_07.webp", id: "PLATE 07", title: "Look 03: Backlit Ivory Hanji Halo", cap: "Raw unbleached mulberry collar glowing warm translucent through mineral malachite valley ribs." },
    { src: "plates/p_08.webp", id: "PLATE 08", title: "Look 04: Kinetic Lantern Skirt", cap: "Double-helix alternating lacquer & ivory knife-pleats countering heel-strike acceleration." },
    { src: "plates/p_09.webp", id: "PLATE 09", title: "Chromatic Speedometer Macro", cap: "Blued spring-steel tension bands holding crisp diamond pleats pulsing cinnabar & malachite." },
    { src: "plates/p_10.webp", id: "PLATE 10", title: "Look 05: 2.4× Grand Finale Wingspan", cap: "All 144 computed creases expand into colossal symmetry casting sharp sundial shadows over basalt." },
    { src: "plates/p_11.webp", id: "PLATE 11", title: "Look 05: Runway Apex Pivot", cap: "Fierce sculptural shoulder sweep glowing crimson cinnabar and malachite under raking concrete daylight." },
    { src: "plates/p_12.webp", id: "PLATE 12", title: "Return to 8 mm Archival Plate", cap: "Zero waste, zero motors: collapsed silently back onto the honed dark basalt plinth." }
  ];

  const grid = document.getElementById("plates-grid");
  const modal = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbTitle = document.getElementById("lb-title");
  const lbCap = document.getElementById("lb-cap");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");
  const lbClose = document.getElementById("lb-close");
  let activeIdx = 0;

  function openPlate(idx) {
    activeIdx = (idx + PLATES.length) % PLATES.length;
    const p = PLATES[activeIdx];
    lbImg.src = p.src;
    lbImg.alt = p.title;
    lbTitle.textContent = p.id + " — " + p.title.toUpperCase();
    lbCap.textContent = p.cap;
    modal.classList.add("open");
  }

  PLATES.forEach((p, idx) => {
    const card = document.createElement("article");
    card.className = "plate-card";
    card.tabIndex = 0;
    card.innerHTML =
      '<img src="' + p.src + '" alt="' + p.title + '" loading="lazy" />' +
      '<div class="plate-card-foot">' +
      '<span class="plate-id">' + p.id + '</span>' +
      '<span class="plate-title">' + p.title + '</span>' +
      '</div>';
    card.addEventListener("click", () => openPlate(idx));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openPlate(idx);
      }
    });
    grid.appendChild(card);
  });

  lbPrev.addEventListener("click", () => openPlate(activeIdx - 1));
  lbNext.addEventListener("click", () => openPlate(activeIdx + 1));
  lbClose.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") modal.classList.remove("open");
    if (e.key === "ArrowLeft") openPlate(activeIdx - 1);
    if (e.key === "ArrowRight") openPlate(activeIdx + 1);
  });
})();
