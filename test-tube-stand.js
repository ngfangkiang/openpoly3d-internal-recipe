// Asset: test_tube_stand | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'test_tube_stand',
  name: 'Test Tube Stand',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'science_lab_prop', 'customizable_colorway'],
  sceneTags: ['science', 'chemistry', 'laboratory', 'test_tube', 'rack', 'edu', 'clinical_lab'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Overhead anchor above the rack for specimen telemetry or educational callout labels',
    vfx_emitter: 'Center tube rim anchor for rising vapor, bubbles, or reaction shimmer VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_enamel',
      options: ['clinical_enamel', 'artisan_walnut', 'cobalt_lab']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.70,
      step: 0.04
    },
    tubeCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    hasTelemetryPlaque: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical 5-Tube Rack',
      values: { colorway: 'clinical_enamel', accentColor: '', rackHeight: 0.56, tubeCount: 5, hasTelemetryPlaque: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Tube Bench Rack',
      values: { colorway: 'artisan_walnut', accentColor: '', rackHeight: 0.44, tubeCount: 3, hasTelemetryPlaque: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand 6-Tube Assay Array',
      values: { colorway: 'cobalt_lab', accentColor: '', rackHeight: 0.70, tubeCount: 6, hasTelemetryPlaque: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bioluminescent Assay Rack',
      values: { colorway: 'cobalt_lab', accentColor: '#00E5FF', rackHeight: 0.60, tubeCount: 5, hasTelemetryPlaque: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Walnut 4-Tube Field Rack',
      values: { colorway: 'artisan_walnut', accentColor: '#FF9E2C', rackHeight: 0.52, tubeCount: 4, hasTelemetryPlaque: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'erlenmeyer_flask_set',
    'lab_microscope',
    'bunsen_burner',
    'digital_lab_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_enamel', 'artisan_walnut', 'cobalt_lab'], 'clinical_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackHeight = clamp(options.rackHeight, 0.44, 0.70, 0.56);
  const tubeCount = clampInt(options.tubeCount, 3, 6, 5);
  const hasTelemetryPlaque = options.hasTelemetryPlaque !== undefined ? Boolean(options.hasTelemetryPlaque) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackHeight, tubeCount, hasTelemetryPlaque, nightMode, scale: S
  });

  const PALETTES = {
    clinical_enamel: {
      frame: '#EDF2F7',
      frameRough: 0.42,
      frameMetal: 0.06,
      metal: '#B8C4D0',
      rubber: '#2B313B',
      stopper: '#C98A5B',
      glow: '#00E5FF'
    },
    artisan_walnut: {
      frame: '#8C5A32',
      frameRough: 0.74,
      frameMetal: 0.02,
      metal: '#D4A24C',
      rubber: '#342B24',
      stopper: '#B87B4B',
      glow: '#FF9E2C'
    },
    cobalt_lab: {
      frame: '#2E4A70',
      frameRough: 0.36,
      frameMetal: 0.14,
      metal: '#C4D0DC',
      rubber: '#202630',
      stopper: '#3B4554',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_enamel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const tubePitch = 0.155 * S;
  const rTube = 0.044 * S;
  const rHole = rTube + 0.006 * S;
  const rLiquid = rTube - 0.0065 * S;
  const rStopper = rTube * 0.90;
  const rRod = 0.011 * S;
  const rBubble = 0.011 * S;
  const pillarThick = 0.046 * S;
  const innerSpanW = tubeCount * tubePitch + 0.08 * S;
  const rackW = innerSpanW + pillarThick * 2 + 0.05 * S;
  const rackD = 0.28 * S;
  const footH = 0.028 * S;
  const baseH = 0.095 * S;
  const dripH = 0.030 * S;
  const pillarH = rackHeight * S;
  const deckH = 0.026 * S;
  const midDeckY = footH + baseH + pillarH * 0.36;
  const topDeckY = footH + baseH + pillarH * 0.80;
  const tubeLen = pillarH * 1.18;
  const tubeBottomY = footH + baseH + 0.014 * S;

  const L = strictLayout({
    S,
    tubeCount,
    tubePitch,
    rTube,
    rHole,
    rLiquid,
    rStopper,
    rRod,
    rBubble,
    pillarThick,
    innerSpanW,
    rackW,
    rackD,
    footH,
    baseH,
    dripH,
    pillarH,
    deckH,
    midDeckY,
    topDeckY,
    tubeLen,
    tubeBottomY
  });

  const matFrame = makeMat('mat_rack_frame', colorway === 'artisan_walnut' ? 'wood_natural' : 'primary_surface', {
    color: pal.frame,
    roughness: pal.frameRough,
    metalness: pal.frameMetal,
    hdrClearcoat: colorway === 'artisan_walnut' ? 0.15 : 0.45
  });
  const matMetal = makeMat('mat_rack_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matStopper = makeMat('mat_rack_stopper', 'secondary_trim', {
    color: pal.stopper,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'cork'
  });
  const matGlass = makeMat('mat_tube_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.09,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    hdrClearcoat: 0.85
  });
  const matReagentHero = makeMat('mat_reagent_hero', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matLedStrip = makeMat('mat_plaque_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.30,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const reagentPalette = ['#3FB950', '#FF9E2C', '#FF3B6B', '#2F6FD6', '#A855F7'];
  const reagentMats = reagentPalette.map((hex, idx) =>
    makeMat(`mat_reagent_sample_${idx + 1}`, 'cloth_accent', {
      color: hex,
      roughness: 0.14,
      metalness: 0.06,
      hdrClearcoat: 0.70
    })
  );

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_enamel;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_frame) {
      matByName.mat_rack_frame.color.set(p.frame);
      setBasePbr(matByName.mat_rack_frame, { roughness: p.frameRough, metalness: p.frameMetal });
    }
    if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_stopper) matByName.mat_rack_stopper.color.set(p.stopper);
    if (matByName.mat_reagent_hero) {
      matByName.mat_reagent_hero.color.set(g);
      setDayEmissive(matByName.mat_reagent_hero, g, 0.22);
      setNightEmissive(matByName.mat_reagent_hero, g, 1.35);
    }
    if (matByName.mat_plaque_led) {
      matByName.mat_plaque_led.color.set(g);
      setDayEmissive(matByName.mat_plaque_led, g, 0.30);
      setNightEmissive(matByName.mat_plaque_led, g, 1.45);
    }
    if (matByName.mat_rack_plaque_decal) {
      setDayEmissive(matByName.mat_rack_plaque_decal, g, 0.22);
      setNightEmissive(matByName.mat_rack_plaque_decal, g, 1.15);
    }
  });

  // 1. Base Plinth, Anti-Slip Rubber Feet & Recessed Drip Tray
  const baseGeo = makeRoundedBox(L.rackW, L.baseH, L.rackD, 0.024 * S, 3, roleProfile.smoothness);
  const baseMesh = markNamedPart(makeMesh('rack_base_deck', baseGeo, matFrame));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeRoundedBox(0.088 * S, L.footH + 0.010 * S, 0.088 * S, 0.012 * S, 2, roleProfile.smoothness);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.rackW * 0.5 - 0.072 * S), (L.footH + 0.010 * S) * 0.5, sz * (L.rackD * 0.5 - 0.062 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const dripGeo = makeRecessedPanel(L.innerSpanW - 0.016 * S, L.dripH, L.rackD * 0.62, 0.022 * S, L.dripH * 0.62, 0.007 * S, { upAxis: '+y' });
  const dripTray = markNamedPart(makeMesh('rack_drip_tray', dripGeo, matRubber));
  dripTray.position.set(0, L.footH + L.baseH + L.dripH * 0.5 - 0.008 * S, 0);
  animGroup.add(dripTray);
  dripGeo.dispose();

  // 2. Sculpted Side Pillars, Perforated Horizontal Decks & Steel Tie-Rods
  const halfD = L.rackD * 0.44;
  const topHalfD = L.rackD * 0.34;
  const pillarProfile = [
    [-halfD, 0],
    [halfD, 0],
    [halfD * 0.94, L.pillarH * 0.38],
    [topHalfD, L.pillarH * 0.92],
    [topHalfD * 0.65, L.pillarH],
    [-topHalfD * 0.65, L.pillarH],
    [-topHalfD, L.pillarH * 0.92],
    [-halfD * 0.94, L.pillarH * 0.38]
  ];
  const pillarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pillarProfile, L.pillarThick, 0.007 * S, {
    axis: 'x',
    cornerRadius: 0.016 * S,
    bevelSegments: 2
  }));
  const pillarX = L.innerSpanW * 0.5 + L.pillarThick * 0.5;
  for (const sx of [-1, 1]) {
    const pillar = markNamedPart(makeMesh(`rack_pillar_${sx > 0 ? 'l' : 'r'}`, pillarGeo, matFrame));
    pillar.position.set(sx * pillarX, L.footH + L.baseH - 0.012 * S, 0);
    animGroup.add(pillar);
  }
  pillarGeo.dispose();

  // Compute tube X positions and build real perforated deck plates with circular holes
  const tubeXs = [];
  for (let i = 0; i < L.tubeCount; i++) {
    tubeXs.push((i - (L.tubeCount - 1) * 0.5) * L.tubePitch);
  }

  const deckHalfW = L.innerSpanW * 0.5 + 0.014 * S;
  const deckHalfD = L.rackD * 0.33;
  const deckOutline = [
    [-deckHalfW, -deckHalfD],
    [deckHalfW, -deckHalfD],
    [deckHalfW, deckHalfD],
    [-deckHalfW, deckHalfD]
  ];
  const holeSegs = 16;
  const deckHoles = tubeXs.map((tx) => {
    const loop = [];
    for (let k = 0; k < holeSegs; k++) {
      const a = -(k / holeSegs) * Math.PI * 2;
      loop.push([tx + Math.cos(a) * L.rHole, Math.sin(a) * L.rHole]);
    }
    return loop;
  });

  const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(deckOutline, L.deckH, 0.0045 * S, {
    axis: 'y',
    cornerRadius: 0.014 * S,
    bevelSegments: 2,
    holes: deckHoles
  }));
  const midDeck = markNamedPart(makeMesh('rack_mid_deck', deckGeo, matFrame));
  midDeck.position.set(0, L.midDeckY, 0);
  const topDeck = markNamedPart(makeMesh('rack_top_deck', deckGeo, matFrame));
  topDeck.position.set(0, L.topDeckY, 0);
  animGroup.add(midDeck, topDeck);
  deckGeo.dispose();

  // Horizontal brushed steel tie-rods & chunky outer hex bolts
  const rodZ = L.rackD * 0.25;
  const topRodY = L.footH + L.baseH + L.pillarH * 0.90;
  makeStrutBetween('rack_tie_rod_front', [-pillarX, topRodY, rodZ], [pillarX, topRodY, rodZ], L.rRod, matMetal, { embed: 0.018 * S, radialSeg: 10, parent: animGroup });
  makeStrutBetween('rack_tie_rod_rear', [-pillarX, topRodY, -rodZ], [pillarX, topRodY, -rodZ], L.rRod, matMetal, { embed: 0.018 * S, radialSeg: 10, parent: animGroup });
  makeStrutBetween('rack_rear_brace', [-pillarX, L.midDeckY, -rodZ], [pillarX, L.midDeckY, -rodZ], L.rRod * 0.92, matMetal, { embed: 0.018 * S, radialSeg: 10, parent: animGroup });

  const boltGeo = new THREE.CylinderGeometry(0.019 * S, 0.019 * S, 0.018 * S, 6);
  boltGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const [bTag, by, bz] of [['top_f', topRodY, rodZ], ['top_b', topRodY, -rodZ], ['mid_b', L.midDeckY, -rodZ]]) {
      const bolt = makeMesh(`rack_bolt_${sx > 0 ? 'l' : 'r'}_${bTag}`, boltGeo, matMetal);
      bolt.position.set(sx * (pillarX + L.pillarThick * 0.5 + 0.005 * S), by, bz);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 3. Test Tubes, Rubber Grommets, Well Cups, Reagent Liquids & Stoppers
  const cupGeo = makeLatheProfile([
    [0, 0],
    [L.rTube * 1.18, 0],
    [L.rTube * 1.24, 0.022 * S],
    [L.rTube * 1.06, 0.026 * S],
    [L.rTube * 0.96, 0.010 * S],
    [0, 0.008 * S]
  ], 16);

  const grommetGeo = new THREE.TorusGeometry(L.rHole + 0.002 * S, 0.0085 * S, 8, 16);
  grommetGeo.rotateX(Math.PI * 0.5);

  const glassProfile = [];
  const botSegs = 6;
  for (let s = 0; s <= botSegs; s++) {
    const phi = (s / botSegs) * (Math.PI * 0.5);
    glassProfile.push([Math.sin(phi) * L.rTube, L.rTube * (1 - Math.cos(phi))]);
  }
  glassProfile.push(
    [L.rTube, L.tubeLen - 0.022 * S],
    [L.rTube * 1.16, L.tubeLen - 0.008 * S],
    [L.rTube * 1.14, L.tubeLen],
    [L.rTube * 0.88, L.tubeLen],
    [0, L.tubeLen - 0.004 * S]
  );
  const glassGeo = makeLatheProfile(glassProfile, 18);

  const stopperGeo = makeLatheProfile([
    [0, 0],
    [L.rStopper * 0.82, 0],
    [L.rStopper * 1.04, 0.052 * S],
    [L.rStopper * 1.08, 0.068 * S],
    [L.rStopper * 0.94, 0.076 * S],
    [0, 0.076 * S]
  ], 14);

  const fillRatios = [0.46, 0.72, 0.62, 0.78, 0.52, 0.68];
  const heroIdx = Math.floor(L.tubeCount * 0.5);
  const heroFillH = L.tubeLen * fillRatios[heroIdx % fillRatios.length];

  for (let i = 0; i < L.tubeCount; i++) {
    const tx = tubeXs[i];
    const idx = i + 1;
    const isHero = i === heroIdx;
    const fillH = L.tubeLen * fillRatios[i % fillRatios.length];
    const liqMat = isHero ? matReagentHero : reagentMats[i % reagentMats.length];

    const cup = makeMesh(`tube_cup_${idx}`, cupGeo, matRubber);
    cup.position.set(tx, L.tubeBottomY - 0.008 * S, 0);
    animGroup.add(cup);

    const gromMid = makeMesh(`tube_grommet_mid_${idx}`, grommetGeo, matRubber);
    gromMid.position.set(tx, L.midDeckY + L.deckH * 0.5 + 0.002 * S, 0);
    const gromTop = makeMesh(`tube_grommet_top_${idx}`, grommetGeo, matRubber);
    gromTop.position.set(tx, L.topDeckY + L.deckH * 0.5 + 0.002 * S, 0);
    animGroup.add(gromMid, gromTop);

    const liqProfile = [];
    for (let s = 0; s <= 5; s++) {
      const phi = (s / 5) * (Math.PI * 0.5);
      liqProfile.push([Math.sin(phi) * L.rLiquid, L.rLiquid * (1 - Math.cos(phi))]);
    }
    liqProfile.push(
      [L.rLiquid, fillH - 0.006 * S],
      [L.rLiquid * 0.92, fillH],
      [0, fillH - 0.003 * S]
    );
    const liqGeo = makeLatheProfile(liqProfile, 14);
    const liqMesh = markNamedPart(makeMesh(`tube_liquid_${idx}`, liqGeo, liqMat, false));
    liqMesh.position.set(tx, L.tubeBottomY + 0.006 * S, 0);
    animGroup.add(liqMesh);
    liqGeo.dispose();

    const glassMesh = markNamedPart(makeMesh(`tube_glass_${idx}`, glassGeo, matGlass, false));
    glassMesh.position.set(tx, L.tubeBottomY, 0);
    animGroup.add(glassMesh);

    if (i % 2 === 0 && !isHero) {
      const stopper = markNamedPart(makeMesh(`tube_stopper_${idx}`, stopperGeo, matStopper));
      stopper.position.set(tx, L.tubeBottomY + L.tubeLen - 0.024 * S, 0);
      animGroup.add(stopper);
    }
  }
  cupGeo.dispose();
  grommetGeo.dispose();
  glassGeo.dispose();
  stopperGeo.dispose();

  // Suspended reaction bubble cluster in the hero center tube (core_pivot)
  const heroX = tubeXs[heroIdx];
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [heroX, L.tubeBottomY + heroFillH + 0.036 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
  }));
  const bubbleGeo = new THREE.SphereGeometry(L.rBubble, 10, 8);
  for (const [bIdx, bx, by, bz, bScale] of [
    [1, 0, 0, 0, 1.0],
    [2, 0.014 * S, 0.024 * S, 0.008 * S, 0.68],
    [3, -0.012 * S, -0.018 * S, -0.007 * S, 0.56]
  ]) {
    const bubble = makeMesh(`reagent_bubble_${bIdx}`, bubbleGeo, matReagentHero, false);
    bubble.position.set(bx, by, bz);
    bubble.scale.setScalar(bScale);
    bubble.userData.allowFloat = true;
    corePivot.add(bubble);
  }
  bubbleGeo.dispose();

  // 4. Front Telemetry Plaque & Rear Calibration Module / Drying Pegs
  if (hasTelemetryPlaque) {
    const plaqueW = Math.min(L.innerSpanW * 0.72, 0.42 * S);
    const plaqueBezelGeo = makeRoundedBox(plaqueW, 0.072 * S, 0.034 * S, 0.010 * S, 2, roleProfile.smoothness);
    const plaqueBezel = markNamedPart(makeMesh('rack_plaque_bezel', plaqueBezelGeo, matMetal));
    mountOnBounds(plaqueBezel, baseMesh, '+z', 0.010 * S, [0, 0.004 * S, 0], animGroup);
    plaqueBezelGeo.dispose();

    const ledGeo = makeRoundedBox(plaqueW * 0.76, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.5);
    const ledStrip = makeMesh('rack_plaque_led', ledGeo, matLedStrip, false);
    mountOnBounds(ledStrip, plaqueBezel, '+y', 0.003 * S, [0, 0, 0.004 * S], animGroup);
    ledGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_rack_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141B24';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#EAF4FF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(`ASSAY RACK ${L.tubeCount}X`, 28, h * 0.38, w - 56);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 26px monospace';
      ctx2d.fillText('A1  A2  A3  A4  A5  A6', 28, h * 0.74, w - 56);
    }, {
      width: 512,
      height: 160,
      transparent: false,
      roughness: 0.28,
      metalness: 0.12,
      dayEmissive: glowHex,
      dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 1.15,
      nightUseAccent: true
    });
    mountSurfaceDecal('rack_plaque_face', plaqueBezel, matPlaqueDecal, [plaqueW * 0.86, 0.052 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const rearVentGeo = makeRecessedPanel(plaqueW * 0.82, 0.056 * S, 0.026 * S, 0.012 * S, 0.014 * S, 0.005 * S);
    const rearVent = markNamedPart(makeMesh('rack_rear_vent', rearVentGeo, matRubber));
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.footH + L.baseH * 0.52, -L.rackD * 0.5 + 0.006 * S);
    animGroup.add(rearVent);
    rearVentGeo.dispose();

    for (const sx of [-1, 1]) {
      const pegX = sx * (L.innerSpanW * 0.30);
      makeStrutBetween(
        `rack_drying_peg_${sx > 0 ? 'l' : 'r'}`,
        [pegX, L.footH + L.baseH * 0.62, -L.rackD * 0.5 + 0.012 * S],
        [pegX, L.footH + L.baseH * 0.62 + 0.068 * S, -L.rackD * 0.5 - 0.048 * S],
        [0.010 * S, 0.007 * S],
        matMetal,
        { embedA: 0.014 * S, embedB: 0, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // 5. Sockets & Analytical Physics Collider
  addSocket('label_anchor', animGroup, [0, L.tubeBottomY + L.tubeLen + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('vfx_emitter', animGroup, [heroX, L.tubeBottomY + L.tubeLen + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_test_tube_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}