// Asset: stage_light_truss | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Modular concert & stage aluminum box-truss gantry with articulated PAR spotlights,
// DMX-512 control unit, outrigger strobe wings, and day/night emissive lighting.

export const meta = {
  id: 'stage_light_truss',
  name: 'Stage Light Truss',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.9,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stage_lighting', 'articulated_spotlights', 'customizable_colorway'],
  sceneTags: ['lighting', 'truss', 'stage', 'concert', 'spotlight', 'gantry', 'industrial', 'music'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of overhead truss span for banners, hazers, or secondary beacons',
    slot_1: 'Left baseplate deck slot for floor wedge monitors or fog machines',
    slot_2: 'Right baseplate deck slot for floor wedge monitors or cable trunks',
    front_entry: 'Center stage floor anchor beneath the open lighting gantry archway'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_alu',
      options: ['brushed_alu', 'matte_black_tour', 'neon_cyber_rig']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trussSpan: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.6,
      step: 0.2
    },
    fixtureCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasSideWingTowers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Festival Aluminum Rig',
      values: { colorway: 'brushed_alu', accentColor: '', trussSpan: 2.8, fixtureCount: 4, hasSideWingTowers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Club Black Mini Truss',
      values: { colorway: 'matte_black_tour', accentColor: '', trussSpan: 2.2, fixtureCount: 2, hasSideWingTowers: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Mainstage Arena Gantry',
      values: { colorway: 'brushed_alu', accentColor: '#FF9E2C', trussSpan: 3.6, fixtureCount: 6, hasSideWingTowers: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Cyber Showtime Night Rig',
      values: { colorway: 'neon_cyber_rig', accentColor: '#00E5FF', trussSpan: 3.0, fixtureCount: 4, hasSideWingTowers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Touring 6-Lamp Arch',
      values: { colorway: 'matte_black_tour', accentColor: '#FF3B6B', trussSpan: 2.6, fixtureCount: 6, hasSideWingTowers: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_par_spotlight',
    'dmx_lighting_console',
    'stage_monitor_speaker',
    'concert_haze_machine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_alu', 'matte_black_tour', 'neon_cyber_rig'], 'brushed_alu');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trussSpan = clamp(options.trussSpan, 2.2, 3.6, 2.8);
  const fixtureCount = clampInt(options.fixtureCount, 2, 6, 4);
  const hasSideWingTowers = options.hasSideWingTowers !== undefined ? Boolean(options.hasSideWingTowers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, trussSpan, fixtureCount, hasSideWingTowers, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    brushed_alu: {
      truss: '#C2CCD6',
      steel: '#353C46',
      rubber: '#23272E',
      hardware: '#D4A24C',
      lensA: '#FF9E2C',
      lensB: '#00E5FF'
    },
    matte_black_tour: {
      truss: '#343B45',
      steel: '#232830',
      rubber: '#1C2026',
      hardware: '#B8C4D0',
      lensA: '#FF3B6B',
      lensB: '#FF9E2C'
    },
    neon_cyber_rig: {
      truss: '#445063',
      steel: '#272E3B',
      rubber: '#1B1F28',
      hardware: '#D4A24C',
      lensA: '#00E5FF',
      lensB: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_alu;
  const lensAHex = resolveHex(accentColor, pal.lensA);
  const lensBHex = pal.lensB;

  const S = scaleVal;
  const spanW = trussSpan * S;
  const towerX = spanW * 0.5;
  const baseW = 0.64 * S;
  const baseH = 0.044 * S;
  const baseD = 0.64 * S;
  const padH = 0.016 * S;
  const trussW = 0.24 * S;
  const chordOff = trussW * 0.5 - 0.018 * S;
  const rChord = 0.018 * S;
  const rBrace = 0.0085 * S;
  const towerH = 2.66 * S;
  const topY = padH + baseH + towerH;
  const junctionW = trussW + 0.048 * S;
  const vBays = 6;
  const hBays = Math.max(5, Math.round(trussSpan * 2.4));
  const wingLen = 0.52 * S;
  const wingY = topY - 0.34 * S;
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, spanW, towerX, baseW, baseH, baseD, padH, trussW, chordOff,
    rChord, rBrace, towerH, topY, junctionW, vBays, hBays,
    wingLen, wingY, fixtureCount, hasSideWingTowers, smooth
  });

  const matTruss = makeMat('mat_truss_alu', 'metal_hardware', {
    color: pal.truss,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_truss_steel', 'secondary_trim', {
    color: pal.steel,
    roughness: 0.44,
    metalness: 0.44,
    hdrMetalness: 0.76,
    microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_truss_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matHardware = makeMat('mat_truss_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLensA = makeMat('mat_spot_lens_a', 'emissive_core', {
    color: lensAHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: lensAHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: lensAHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: lensAHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLensB = makeMat('mat_spot_lens_b', 'emissive_core', {
    color: lensBHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: lensBHex,
    emissiveIntensity: nightMode ? 1.25 : 0.18,
    dayEmissive: lensBHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: lensBHex,
    nightEmissiveIntensity: 1.25
  });
  const matGlass = makeMat('mat_spot_glass', 'glass_clear', {
    color: '#A8DCF8',
    roughness: 0.10,
    metalness: 0.15,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_alu;
    const aHex = rHex(applied.accentColor, p.lensA);
    if (matByName.mat_truss_alu) matByName.mat_truss_alu.color.set(p.truss);
    if (matByName.mat_truss_steel) matByName.mat_truss_steel.color.set(p.steel);
    if (matByName.mat_truss_rubber) matByName.mat_truss_rubber.color.set(p.rubber);
    if (matByName.mat_truss_hardware) matByName.mat_truss_hardware.color.set(p.hardware);
    if (matByName.mat_spot_lens_a) {
      matByName.mat_spot_lens_a.color.set(aHex);
      setDayEmissive(matByName.mat_spot_lens_a, aHex, 0.22);
      setNightEmissive(matByName.mat_spot_lens_a, aHex, 1.45);
    }
    if (matByName.mat_spot_lens_b) {
      matByName.mat_spot_lens_b.color.set(p.lensB);
      setDayEmissive(matByName.mat_spot_lens_b, p.lensB, 0.18);
      setNightEmissive(matByName.mat_spot_lens_b, p.lensB, 1.25);
    }
  });

  // 1. Baseplates, rubber leveling pads, spigot receivers & twin vertical box-truss towers
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.012 * S, 2, L.smooth));
  const footPadGeo = makeRoundedBox(0.11 * S, L.padH, 0.11 * S, 0.008 * S, 1, 2.8);
  const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trussW + 0.056 * S, 0.072 * S, L.trussW + 0.056 * S, 0.012 * S, 2, L.smooth));
  const couplerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trussW + 0.036 * S, 0.054 * S, L.trussW + 0.036 * S, 0.010 * S, 1, L.smooth));
  const junctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.junctionW, L.junctionW, L.junctionW, 0.016 * S, 2, L.smooth));
  const boltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.020 * S, 6);
  const eyeRingGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14);

  const chordCorners = [
    [-L.chordOff, -L.chordOff],
    [L.chordOff, -L.chordOff],
    [L.chordOff, L.chordOff],
    [-L.chordOff, L.chordOff]
  ];

  const yTowerBot = L.padH + L.baseH + 0.04 * S;
  const yTowerTop = L.topY - L.junctionW * 0.42;
  const vBayStep = (yTowerTop - yTowerBot) / L.vBays;

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx < 0 ? 'r' : 'l';
    const tx = sx * L.towerX;

    const basePlate = markNamedPart(makeMesh(`truss_baseplate_${tag}`, basePlateGeo, matSteel));
    basePlate.position.set(tx, L.padH + L.baseH * 0.5, 0);
    animGroup.add(basePlate);

    for (const px of [-1, 1]) {
      for (const pz of [-1, 1]) {
        const pad = makeMesh(`truss_pad_${tag}_${px > 0 ? 'o' : 'i'}_${pz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
        pad.position.set(tx + px * (L.baseW * 0.5 - 0.065 * S), L.padH * 0.5, pz * (L.baseD * 0.5 - 0.065 * S));
        animGroup.add(pad);

        const bolt = makeMesh(`truss_anchor_bolt_${tag}_${px > 0 ? 'o' : 'i'}_${pz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
        bolt.position.set(tx + px * (L.baseW * 0.5 - 0.08 * S), L.padH + L.baseH + 0.008 * S, pz * (L.baseD * 0.5 - 0.08 * S));
        animGroup.add(bolt);
      }
    }

    const receiver = makeMesh(`truss_receiver_${tag}`, receiverGeo, matTruss);
    receiver.position.set(tx, L.padH + L.baseH + 0.032 * S, 0);
    animGroup.add(receiver);

    // 4 diagonal base stabilizer gussets
    for (const [gx, gz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      makeStrutBetween(
        `truss_gusset_${tag}_${gx > 0 ? 'p' : 'n'}_${gz > 0 ? 'f' : 'b'}`,
        [tx + gx * (L.baseW * 0.40), L.padH + L.baseH - 0.005 * S, gz * (L.baseD * 0.40)],
        [tx + gx * L.chordOff, yTowerBot + 0.28 * S, gz * L.chordOff],
        0.011 * S, matSteel, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // 4 vertical main chords
    for (const [ci, [cx, cz]] of chordCorners.entries()) {
      makeStrutBetween(
        `tower_${tag}_chord_${ci + 1}`,
        [tx + cx, L.padH + L.baseH * 0.6, cz],
        [tx + cx, L.topY, cz],
        L.rChord, matTruss, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Mid-height modular coupler collar
    const midCoupler = makeMesh(`tower_${tag}_coupler`, couplerGeo, matHardware);
    midCoupler.position.set(tx, yTowerBot + (yTowerTop - yTowerBot) * 0.5, 0);
    animGroup.add(midCoupler);

    // Warren diagonal cross-bracing on all 4 vertical faces
    for (let b = 0; b < L.vBays; b++) {
      const y0 = yTowerBot + b * vBayStep;
      const y1 = y0 + vBayStep;
      const flip = (b + sideIdx) % 2 === 0;
      for (let f = 0; f < 4; f++) {
        const cA = chordCorners[f];
        const cB = chordCorners[(f + 1) % 4];
        const pStart = flip ? [tx + cA[0], y0, cA[1]] : [tx + cB[0], y0, cB[1]];
        const pEnd = flip ? [tx + cB[0], y1, cB[1]] : [tx + cA[0], y1, cA[1]];
        makeStrutBetween(
          `tower_${tag}_brace_${b}_${f}`,
          pStart, pEnd,
          L.rBrace, matTruss, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }

    // Top 6-way junction corner cube + hoisting eye ring
    const junction = markNamedPart(makeMesh(`truss_junction_${tag}`, junctionGeo, matSteel));
    junction.position.set(tx, L.topY, 0);
    animGroup.add(junction);

    const eyeRing = makeMesh(`truss_hoist_ring_${tag}`, eyeRingGeo, matHardware);
    eyeRing.position.set(tx, L.topY + L.junctionW * 0.5 + 0.022 * S, 0);
    animGroup.add(eyeRing);
  }

  basePlateGeo.dispose();
  footPadGeo.dispose();
  receiverGeo.dispose();
  couplerGeo.dispose();
  junctionGeo.dispose();
  boltGeo.dispose();
  eyeRingGeo.dispose();

  // 2. Horizontal overhead box-truss bridge span
  const hStartX = -L.towerX + L.junctionW * 0.42;
  const hEndX = L.towerX - L.junctionW * 0.42;
  const hBayStep = (hEndX - hStartX) / L.hBays;
  const hChordOffsets = [
    [-L.chordOff, -L.chordOff],
    [L.chordOff, -L.chordOff],
    [L.chordOff, L.chordOff],
    [-L.chordOff, L.chordOff]
  ];

  for (const [hi, [hy, hz]] of hChordOffsets.entries()) {
    makeStrutBetween(
      `bridge_chord_${hi + 1}`,
      [-L.towerX, L.topY + hy, hz],
      [L.towerX, L.topY + hy, hz],
      L.rChord, matTruss, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }

  for (let b = 0; b < L.hBays; b++) {
    const x0 = hStartX + b * hBayStep;
    const x1 = x0 + hBayStep;
    const flip = b % 2 === 0;
    for (let f = 0; f < 4; f++) {
      const cA = hChordOffsets[f];
      const cB = hChordOffsets[(f + 1) % 4];
      const pStart = flip ? [x0, L.topY + cA[0], cA[1]] : [x0, L.topY + cB[0], cB[1]];
      const pEnd = flip ? [x1, L.topY + cB[0], cB[1]] : [x1, L.topY + cA[0], cA[1]];
      makeStrutBetween(
        `bridge_brace_${b}_${f}`,
        pStart, pEnd,
        L.rBrace, matTruss, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // Center bridge splice collar & double-sided rig banner nameplate
  const centerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.17 * S, L.trussW + 0.036 * S, 0.012 * S, 2, L.smooth));
  const centerPlate = markNamedPart(makeMesh('truss_center_banner', centerPlateGeo, matSteel));
  centerPlate.position.set(0, L.topY + 0.015 * S, 0);
  animGroup.add(centerPlate);
  centerPlateGeo.dispose();

  const matBannerFront = makeCanvasDecal('mat_truss_banner_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(24, 24, 22, h - 48);
    ctx2d.fillRect(w - 46, 24, 22, h - 48);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO-TRUSS RIG', w * 0.5, h * 0.44, w - 130);
    ctx2d.fillStyle = '#A8B6C6';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MAX LOAD 450 KG · DMX-512', w * 0.5, h * 0.74, w - 130);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.22, transparent: false });

  mountSurfaceDecal('truss_banner_front_decal', centerPlate, matBannerFront, [0.68 * S, 0.13 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBannerBack = makeCanvasDecal('mat_truss_banner_back', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B84C';
    for (let i = -2; i < 16; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 44, 0);
      ctx2d.lineTo(i * 44 + 20, 0);
      ctx2d.lineTo(i * 44 - 12, 26);
      ctx2d.lineTo(i * 44 - 32, 26);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RIGGING SPEC · 240V AC', w * 0.5, h * 0.64, w - 48);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.15, transparent: false });

  mountSurfaceDecal('truss_banner_back_decal', centerPlate, matBannerBack, [0.68 * S, 0.13 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Overhead rear power conduit & feeder cable running down right-side tower
  makeStrutBetween(
    'bridge_power_conduit',
    [-L.towerX + 0.14 * S, L.topY + L.chordOff + 0.028 * S, -L.chordOff - 0.012 * S],
    [L.towerX - 0.14 * S, L.topY + L.chordOff + 0.028 * S, -L.chordOff - 0.012 * S],
    0.014 * S, matRubber, { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
  );

  const feederCableGeo = makeTaperedTube(
    [
      [L.towerX - 0.12 * S, L.topY + L.chordOff + 0.02 * S, -L.chordOff - 0.015 * S],
      [L.towerX + L.chordOff + 0.028 * S, L.topY - 0.18 * S, -L.chordOff - 0.022 * S],
      [L.towerX + L.chordOff + 0.024 * S, L.topY * 0.52, -L.chordOff - 0.026 * S],
      [L.towerX + L.chordOff + 0.032 * S, L.padH + L.baseH + 0.18 * S, -L.chordOff - 0.020 * S],
      [L.towerX + 0.16 * S, L.padH + L.baseH + 0.025 * S, -0.18 * S]
    ],
    0.013 * S, 18, 8
  );
  const feederCable = makeMesh('truss_power_feeder_cable', feederCableGeo, matRubber);
  animGroup.add(feederCable);
  feederCableGeo.dispose();

  // 3. Articulated Stage Spotlight Fixtures (2..6 hung from front-bottom bridge chord)
  const clampBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.072 * S, 0.010 * S, 1, L.smooth));
  const yokeTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.8));
  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.16 * S, 0.032 * S, 0.006 * S, 1, 2.8));
  const knobGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.022 * S, 8);

  // Watertight sculpted PAR spotlight barrel along +Y (rotated +90 deg X so lens points +Z)
  const barrelGeo = makeLatheProfile(
    [
      [0, -0.115 * S],
      [0.056 * S, -0.115 * S],
      [0.066 * S, -0.095 * S],
      [0.074 * S, -0.020 * S],
      [0.088 * S, 0.058 * S],
      [0.094 * S, 0.085 * S],
      [0.084 * S, 0.092 * S],
      [0.072 * S, 0.082 * S],
      [0, 0.078 * S]
    ],
    14
  );
  const lensCoreGeo = new THREE.CylinderGeometry(0.070 * S, 0.070 * S, 0.014 * S, 14);
  const lensGlassGeo = new THREE.CylinderGeometry(0.075 * S, 0.075 * S, 0.008 * S, 14);
  const heatFinGeo = makeRoundedBox(0.012 * S, 0.086 * S, 0.030 * S, 0.003 * S, 1, 2.6);
  const barnDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.010 * S, 0.064 * S, 0.003 * S, 1, 2.6));

  const usableSpan = (L.spanW - L.junctionW * 1.45) * 0.88;
  const chordFrontY = L.topY - L.chordOff;
  const chordFrontZ = L.chordOff;

  for (let i = 0; i < L.fixtureCount; i++) {
    const t = L.fixtureCount === 1 ? 0.5 : i / (L.fixtureCount - 1);
    const fx = -usableSpan * 0.5 + t * usableSpan;
    const isAlt = i % 2 === 1;
    const lensMat = isAlt ? matLensB : matLensA;

    const clampBlock = makeMesh(`spot_${i + 1}_clamp`, clampBlockGeo, matHardware);
    clampBlock.position.set(fx, chordFrontY, chordFrontZ);
    animGroup.add(clampBlock);

    const yokeTop = makeMesh(`spot_${i + 1}_yoke_top`, yokeTopGeo, matSteel);
    yokeTop.position.set(fx, chordFrontY - 0.046 * S, chordFrontZ);
    animGroup.add(yokeTop);

    for (const ysx of [-1, 1]) {
      const yokeArm = makeMesh(`spot_${i + 1}_yoke_${ysx > 0 ? 'l' : 'r'}`, yokeArmGeo, matSteel);
      yokeArm.position.set(fx + ysx * 0.098 * S, chordFrontY - 0.118 * S, chordFrontZ);
      animGroup.add(yokeArm);

      const lockKnob = makeMesh(`spot_${i + 1}_knob_${ysx > 0 ? 'l' : 'r'}`, knobGeo, matHardware);
      lockKnob.rotation.z = Math.PI * 0.5;
      lockKnob.position.set(fx + ysx * 0.118 * S, chordFrontY - 0.184 * S, chordFrontZ);
      animGroup.add(lockKnob);
    }

    // Zeroed spotlight tilt pivot with preview aim angle sunk into offset group
    const spotPivot = markNamedPart(mountPivotAtLocal(`spot_${i + 1}_pivot`, animGroup, [fx, chordFrontY - 0.184 * S, chordFrontZ], {
      role: 'lamp_tilt',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-45, 75] }
    }));
    const aimPitch = 0.44 + (isAlt ? 0.08 : -0.05);
    const spotOffset = makeOffsetGroup(spotPivot, `spot_${i + 1}_aim_offset`, { rot: [aimPitch, 0, 0] });

    const barrel = makeMesh(`spot_${i + 1}_housing`, barrelGeo, matSteel);
    barrel.rotation.x = Math.PI * 0.5;
    spotOffset.add(barrel);

    const lensCore = makeMesh(`spot_${i + 1}_lens_core`, lensCoreGeo, lensMat, false);
    lensCore.rotation.x = Math.PI * 0.5;
    lensCore.position.set(0, 0, 0.082 * S);
    spotOffset.add(lensCore);

    const lensGlass = makeMesh(`spot_${i + 1}_lens_glass`, lensGlassGeo, matGlass, false);
    lensGlass.rotation.x = Math.PI * 0.5;
    lensGlass.position.set(0, 0, 0.093 * S);
    spotOffset.add(lensGlass);

    // Rear heatsink fins for back-3/4 silhouette detail
    for (const [fi, finX] of [-0.032, 0, 0.032].entries()) {
      const fin = makeMesh(`spot_${i + 1}_fin_${fi + 1}`, heatFinGeo, matTruss);
      fin.position.set(finX * S, 0, -0.116 * S);
      spotOffset.add(fin);
    }

    // 4-leaf barn-door visor flaps
    for (const [bi, bAng] of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
      const flap = makeMesh(`spot_${i + 1}_barndoor_${bi + 1}`, barnDoorGeo, matRubber);
      const rFlap = 0.098 * S;
      flap.position.set(Math.sin(bAng) * rFlap, Math.cos(bAng) * rFlap, 0.104 * S);
      flap.rotation.z = -bAng;
      flap.rotateX(-0.42);
      spotOffset.add(flap);
    }

    // Safety lanyard cable to rear chord
    const safetyGeo = makeTaperedTube(
      [
        [fx, chordFrontY - 0.12 * S, chordFrontZ - 0.06 * S],
        [fx, chordFrontY - 0.05 * S, -0.02 * S],
        [fx, chordFrontY, -L.chordOff]
      ],
      0.005 * S, 8, 6
    );
    const safetyLine = makeMesh(`spot_${i + 1}_safety_cable`, safetyGeo, matRubber);
    animGroup.add(safetyLine);
    safetyGeo.dispose();
  }

  clampBlockGeo.dispose();
  yokeTopGeo.dispose();
  yokeArmGeo.dispose();
  knobGeo.dispose();
  barrelGeo.dispose();
  lensCoreGeo.dispose();
  lensGlassGeo.dispose();
  heatFinGeo.dispose();
  barnDoorGeo.dispose();

  // 4. Asymmetric Hero Detail: DMX-512 Power & Dimmer Control Box mounted on right-side (-X) tower
  const dmxX = -L.towerX;
  const dmxY = 1.18 * S;
  const dmxZ = L.chordOff + 0.082 * S;
  const dmxBoxGeo = makeRecessedPanel(0.30 * S, 0.36 * S, 0.14 * S, 0.026 * S, 0.028 * S, 0.010 * S, { upAxis: '+z' });
  const dmxBox = markNamedPart(makeMesh('truss_dmx_controller', dmxBoxGeo, matSteel));
  dmxBox.position.set(dmxX, dmxY, dmxZ);
  animGroup.add(dmxBox);
  dmxBoxGeo.dispose();

  // Twin steel mounting brackets clamping DMX box onto tower chords
  const dmxBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trussW + 0.05 * S, 0.032 * S, 0.10 * S, 0.006 * S, 1, 2.8));
  for (const [bi, by] of [-0.11, 0.11].entries()) {
    const brk = makeMesh(`dmx_bracket_${bi + 1}`, dmxBracketGeo, matHardware);
    brk.position.set(dmxX, dmxY + by * S, L.chordOff + 0.012 * S);
    animGroup.add(brk);
  }
  dmxBracketGeo.dispose();

  const matDmxScreen = makeCanvasDecal('mat_dmx_faceplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E27';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B5563';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#0B131E';
    ctx2d.fillRect(24, 24, w - 48, 86);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('DMX-512 LIVE', 38, 60, w - 80);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('UNI 01 · 512 CH', 38, 94, w - 80);
    for (let ch = 0; ch < 6; ch++) {
      const bx = 32 + ch * 36;
      ctx2d.fillStyle = '#2E3744';
      ctx2d.fillRect(bx, 134, 20, 118);
      const lvl = 42 + ((ch * 23) % 66);
      ctx2d.fillStyle = ch % 2 === 0 ? '#00E5FF' : '#FF9E2C';
      ctx2d.fillRect(bx + 3, 252 - lvl, 14, lvl);
    }
  }, {
    width: 256, height: 288, roughness: 0.28, metalness: 0.15, transparent: false,
    dayEmissive: '#143344', dayEmissiveIntensity: 0.14,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.55
  });

  mountSurfaceDecal('dmx_faceplate_decal', dmxBox, matDmxScreen, [0.23 * S, 0.27 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.028 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // DMX tactile E-stop button + status LED
  const estopGeo = new THREE.CylinderGeometry(0.024 * S, 0.020 * S, 0.026 * S, 10);
  const estop = makeMesh('dmx_estop_button', estopGeo, matLensB);
  estop.position.set(dmxX + 0.08 * S, dmxY + 0.19 * S, dmxZ);
  animGroup.add(estop);
  estopGeo.dispose();

  const dmxSnakeGeo = makeTaperedTube(
    [
      [dmxX, dmxY - 0.16 * S, dmxZ],
      [dmxX - 0.08 * S, dmxY - 0.52 * S, L.chordOff + 0.04 * S],
      [dmxX - 0.12 * S, L.padH + L.baseH + 0.18 * S, 0.16 * S],
      [dmxX - 0.16 * S, L.padH + L.baseH + 0.02 * S, 0.18 * S]
    ],
    0.014 * S, 14, 8
  );
  const dmxSnake = makeMesh('dmx_power_snake', dmxSnakeGeo, matRubber);
  animGroup.add(dmxSnake);
  dmxSnakeGeo.dispose();

  // 5. Optional Side Outrigger Wing Booms, Twin-Cell LED Strobe Pods & Baseplate Ballast Weights
  if (L.hasSideWingTowers) {
    const strobeHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.15 * S, 0.13 * S, 0.016 * S, 2, L.smooth));
    const strobeCellGeo = makeRoundedBox(0.10 * S, 0.095 * S, 0.022 * S, 0.010 * S, 1, 2.6);
    const sandbagGeo = makeSmoothBlob(0.12 * S, {
      wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.6, scaleX: 1.35, scaleY: 0.56, scaleZ: 0.92, seed: 19
    });

    for (const sx of [-1, 1]) {
      const tag = sx < 0 ? 'r' : 'l';
      const innerX = sx * (L.towerX + L.chordOff);
      const outerX = sx * (L.towerX + L.wingLen);

      // Upper & lower horizontal wing rails
      for (const [wi, wz] of [-0.055 * S, 0.055 * S].entries()) {
        makeStrutBetween(
          `wing_${tag}_rail_${wi + 1}`,
          [innerX - sx * 0.02 * S, L.wingY, wz],
          [outerX, L.wingY, wz],
          0.015 * S, matTruss, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
        );
      }

      // Diagonal under-brace knee strut back to vertical tower
      makeStrutBetween(
        `wing_${tag}_knee_strut`,
        [innerX - sx * 0.01 * S, L.wingY - 0.44 * S, 0],
        [outerX - sx * 0.08 * S, L.wingY, 0],
        0.013 * S, matTruss, { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
      );

      // Twin-cell LED blinder/strobe pod
      const pod = markNamedPart(makeMesh(`wing_${tag}_strobe_pod`, strobeHousingGeo, matSteel));
      pod.position.set(outerX - sx * 0.06 * S, L.wingY + 0.085 * S, 0.018 * S);
      pod.rotation.y = -sx * 0.22;
      animGroup.add(pod);

      for (const [ci, cx] of [-0.064 * S, 0.064 * S].entries()) {
        const cell = makeMesh(`wing_${tag}_strobe_cell_${ci + 1}`, strobeCellGeo, sx > 0 ? matLensA : matLensB, false);
        cell.position.set(cx, 0, 0.062 * S);
        pod.add(cell);
      }

      // Weighted rubber ballast sandbag seated cleanly on outer edge of baseplate
      const sandbag = makeMesh(`truss_ballast_${tag}`, sandbagGeo, matRubber);
      sandbag.position.set(sx * (L.towerX + 0.15 * S), L.padH + L.baseH + 0.058 * S, -0.14 * S);
      sandbag.rotation.y = sx * 0.18;
      animGroup.add(sandbag);
    }

    strobeHousingGeo.dispose();
    strobeCellGeo.dispose();
    sandbagGeo.dispose();
  }

  // 6. Standard Sockets & Open-Archway Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topY + L.junctionW * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.towerX, L.padH + L.baseH, L.baseD * 0.26], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.towerX, L.padH + L.baseH, L.baseD * 0.26], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small']
  });

  // 3-piece portal colliders keep the center stage archway physically open
  addCollider({
    name: 'col_tower_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.towerX, (L.topY + L.junctionW * 0.5) * 0.5, 0],
    halfExtents: [L.baseW * 0.5, (L.topY + L.junctionW * 0.5) * 0.5, L.baseD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_tower_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.towerX, (L.topY + L.junctionW * 0.5) * 0.5, 0],
    halfExtents: [L.baseW * 0.5, (L.topY + L.junctionW * 0.5) * 0.5, L.baseD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_bridge_top',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.topY - 0.08 * S, 0.04 * S],
    halfExtents: [L.towerX + (L.hasSideWingTowers ? L.wingLen : L.junctionW * 0.5), 0.28 * S, 0.26 * S],
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}