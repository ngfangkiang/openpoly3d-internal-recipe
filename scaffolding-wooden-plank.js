// Asset: scaffolding_wooden_plank | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m modular industrial scaffolding timber deck with flat-mating steel end-caps, hook cleats, optional toe-board & beacon.

export const meta = {
  id: 'scaffolding_wooden_plank',
  name: 'Scaffolding Wooden Plank',
  pack: 'modular_building_kit',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'walkable_deck', 'tiling_platform', 'customizable_colorway'],
  sceneTags: ['scaffolding', 'wooden', 'plank', 'construction', 'modular', 'platform', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 36, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular snap point at x = -1.0m for seamless end-to-end scaffolding runs',
    snap_right: 'Right 2.0m modular snap point at x = +1.0m for seamless end-to-end scaffolding runs',
    top_stack: 'Top center of wooden plank deck for placing toolboxes, paint buckets, or crates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pine_galvanized',
      options: ['pine_galvanized', 'weathered_oak', 'hazard_composite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.46,
      max: 0.86,
      step: 0.04
    },
    plankCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasToeBoard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWorkBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Site Timber Deck',
      values: { colorway: 'pine_galvanized', accentColor: '', deckWidth: 0.62, plankCount: 3, hasToeBoard: true, hasWorkBeacon: true, nightMode: false }
    },
    compact_min: {
      label: 'Narrow Bare Plank',
      values: { colorway: 'weathered_oak', accentColor: '', deckWidth: 0.46, plankCount: 2, hasToeBoard: false, hasWorkBeacon: false, nightMode: false }
    },
    grand_max: {
      label: 'Heavy 4-Board Catwalk',
      values: { colorway: 'hazard_composite', accentColor: '', deckWidth: 0.86, plankCount: 4, hasToeBoard: true, hasWorkBeacon: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Workzone Deck',
      values: { colorway: 'pine_galvanized', accentColor: '#FF9E2C', deckWidth: 0.66, plankCount: 3, hasToeBoard: true, hasWorkBeacon: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Beacon Plank',
      values: { colorway: 'weathered_oak', accentColor: '#00E5FF', deckWidth: 0.74, plankCount: 3, hasToeBoard: false, hasWorkBeacon: true, nightMode: false }
    }
  },
  relatedAssets: [
    'steel_scaffold_frame',
    'construction_paint_bucket',
    'industrial_tool_crate',
    'warning_safety_cone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pine_galvanized', 'weathered_oak', 'hazard_composite'], 'pine_galvanized');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.46, 0.86, 0.62);
  const plankCount = clampInt(options.plankCount, 2, 4, 3);
  const hasToeBoard = options.hasToeBoard !== undefined ? Boolean(options.hasToeBoard) : true;
  const hasWorkBeacon = options.hasWorkBeacon !== undefined ? Boolean(options.hasWorkBeacon) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, deckWidth, plankCount, hasToeBoard, hasWorkBeacon, nightMode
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
    pine_galvanized:  { woodA: '#B5834C', woodB: '#9E6E3B', steel: '#AEB9C4', iron: '#3A424C', hazard: '#E5A924', grip: '#32373E', beacon: '#FF9E2C' },
    weathered_oak:    { woodA: '#86603E', woodB: '#704E30', steel: '#8B95A1', iron: '#2F353D', hazard: '#D97B29', grip: '#2D3138', beacon: '#FF9E2C' },
    hazard_composite: { woodA: '#9C6B3F', woodB: '#855832', steel: '#525C68', iron: '#282E36', hazard: '#F2B830', grip: '#232830', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.pine_galvanized;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const spanX = 2.000;
  const cleatH = 0.056;
  const plankH = 0.068;
  const deckTopY = cleatH + plankH;
  const toeH = 0.165;
  const totalH = hasToeBoard ? deckTopY + toeH : deckTopY + 0.04;
  const capOuterW = 0.052;
  const flangeW = 0.116;
  const flangeH = 0.014;
  const plankLen = spanX - capOuterW * 1.15;
  const plankGap = 0.014;
  const boardD = (deckWidth - plankGap * (plankCount - 1)) / plankCount;
  const smooth = roleProfile.smoothness || 2.45;
  const rBolt = 0.014;
  const rLens = 0.036;

  const L = strictLayout({
    spanX,
    deckD: deckWidth,
    cleatH,
    plankH,
    deckTopY,
    toeH,
    totalH,
    capOuterW,
    flangeW,
    flangeH,
    plankLen,
    plankGap,
    boardD,
    plankCount,
    hasToeBoard,
    hasWorkBeacon,
    smooth,
    rBolt,
    rLens
  });

  const matWoodA = makeMat('mat_plank_wood_a', 'wood_natural', {
    color: pal.woodA, roughness: 0.75, metalness: 0.02, aoYRange: [0, L.totalH]
  });
  const matWoodB = makeMat('mat_plank_wood_b', 'wood_natural', {
    color: pal.woodB, roughness: 0.78, metalness: 0.02, aoYRange: [0, L.totalH]
  });
  const matSteel = makeMat('mat_steel_cap', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoYRange: [0, L.totalH]
  });
  const matIron = makeMat('mat_iron_bolt', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matHazard = makeMat('mat_hazard_trim', 'secondary_trim', {
    color: pal.hazard, roughness: 0.44, metalness: 0.06, aoYRange: [0, L.totalH]
  });
  const matGrip = makeMat('mat_grip_rubber', 'primary_surface', {
    color: pal.grip, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBeacon = makeMat('mat_beacon_lens', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pine_galvanized;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_plank_wood_a) matByName.mat_plank_wood_a.color.set(p.woodA);
    if (matByName.mat_plank_wood_b) matByName.mat_plank_wood_b.color.set(p.woodB);
    if (matByName.mat_steel_cap) matByName.mat_steel_cap.color.set(p.steel);
    if (matByName.mat_iron_bolt) matByName.mat_iron_bolt.color.set(p.iron);
    if (matByName.mat_hazard_trim) matByName.mat_hazard_trim.color.set(p.hazard);
    if (matByName.mat_grip_rubber) matByName.mat_grip_rubber.color.set(p.grip);
    if (matByName.mat_beacon_lens) {
      matByName.mat_beacon_lens.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_lens, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_lens, bHex, 1.55);
    }
  });

  // 1. Primary Wooden Deck Planks (multi-board silhouette with subtle organic micro-variation)
  const plankGeo = makeRoundedBox(L.plankLen, L.plankH, L.boardD, 0.010, { segments: 2, smoothness: L.smooth });
  const plankMeshes = [];
  const zStart = -L.deckD * 0.5 + L.boardD * 0.5;
  for (let i = 0; i < L.plankCount; i++) {
    const pz = zStart + i * (L.boardD + L.plankGap);
    const matP = i % 2 === 0 ? matWoodA : matWoodB;
    const plank = markNamedPart(makeMesh(`deck_plank_${i + 1}`, plankGeo, matP));
    const microY = (rand() - 0.5) * 0.002;
    const microTilt = (rand() - 0.5) * 0.006;
    plank.position.set(0, L.cleatH + L.plankH * 0.5 + microY, pz);
    plank.rotation.x = microTilt;
    animGroup.add(plank);
    plankMeshes.push({ mesh: plank, z: pz });
  }
  plankGeo.dispose();

  // 2. Flat-Mating Steel End-Caps (strict x = ±1.000m lock via flatAxes: ['x']) & Hook Cleat Saddles
  const capOuterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capOuterW, L.plankH + L.flangeH * 2, L.deckD + 0.016, 0.008, {
    segments: 1, smoothness: 2.8, flatAxes: ['x']
  }));
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.deckD + 0.016, 0.005, {
    segments: 1, smoothness: 2.8, flatAxes: ['x']
  }));
  const hookPts = [
    [-0.045, 0.010], [0.045, 0.010], [0.045, -L.cleatH],
    [0.022, -L.cleatH], [0.016, -0.020], [-0.016, -0.020],
    [-0.022, -L.cleatH], [-0.045, -L.cleatH]
  ];
  const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hookPts, 0.056, 0.005, {
    axis: 'z', cornerRadius: 0.006, bevelSegments: 1
  }));
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
  boltGeo.scale(1.0, 0.55, 1.0);

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const capOuter = markNamedPart(makeMesh(`steel_end_cap_${tag}`, capOuterGeo, matSteel));
    capOuter.position.set(sgn * (L.spanX * 0.5 - L.capOuterW * 0.5), L.cleatH + L.plankH * 0.5, 0);
    animGroup.add(capOuter);

    const flangeTop = makeMesh(`end_flange_top_${tag}`, flangeGeo, matSteel);
    flangeTop.position.set(sgn * (L.spanX * 0.5 - L.flangeW * 0.5), L.deckTopY + L.flangeH * 0.5 + 0.002, 0);
    animGroup.add(flangeTop);

    const flangeBot = makeMesh(`end_flange_bot_${tag}`, flangeGeo, matSteel);
    flangeBot.position.set(sgn * (L.spanX * 0.5 - L.flangeW * 0.5), L.cleatH - L.flangeH * 0.5 - 0.002, 0);
    animGroup.add(flangeBot);

    const hookZPositions = [-L.deckD * 0.34, L.deckD * 0.34];
    for (let hi = 0; hi < hookZPositions.length; hi++) {
      const hook = makeMesh(`ledger_hook_${tag}_${hi + 1}`, hookGeo, matIron);
      hook.position.set(sgn * 0.910, L.cleatH, hookZPositions[hi]);
      animGroup.add(hook);
    }

    for (let bi = 0; bi < plankMeshes.length; bi++) {
      const bolt = makeMesh(`end_bolt_${tag}_${bi + 1}`, boltGeo, matIron);
      bolt.position.set(sgn * 0.916, L.deckTopY + L.flangeH + 0.003, plankMeshes[bi].z);
      animGroup.add(bolt);
    }
  }
  capOuterGeo.dispose();
  flangeGeo.dispose();
  hookGeo.dispose();

  // 3. Underside Transverse Steel Cross-Bearers (grounded at y = 0, embedded into plank undersides)
  const battenH = L.cleatH + 0.008;
  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, battenH, L.deckD - 0.012, 0.008, { segments: 1, smoothness: 2.6 }));
  const battenXs = [-0.56, 0.0, 0.56];
  for (let i = 0; i < battenXs.length; i++) {
    const batten = markNamedPart(makeMesh(`underside_batten_${i + 1}`, battenGeo, matSteel));
    batten.position.set(battenXs[i], battenH * 0.5, 0);
    animGroup.add(batten);
  }
  battenGeo.dispose();

  // 4. Anti-Slip Rubberized Tread Cleats across the top planks
  const stripGeo = makeRoundedBox(0.036, 0.008, L.boardD * 0.78, 0.003, { segments: 1, smoothness: 2.2 });
  const stripXs = [-0.64, -0.22, 0.22, 0.64];
  for (let pi = 0; pi < plankMeshes.length; pi++) {
    for (let si = 0; si < stripXs.length; si++) {
      const strip = makeMesh(`grip_strip_${pi + 1}_${si + 1}`, stripGeo, matGrip);
      strip.position.set(stripXs[si], L.deckTopY + 0.002, plankMeshes[pi].z);
      animGroup.add(strip);
    }
  }
  stripGeo.dispose();

  // 5. Industrial Load-Rating Stencil Decal on Top Center/Front Plank
  const matDeckStencil = makeCanvasDecal('mat_deck_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2118';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2B2118';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SCAFFOLD GRADE', w * 0.5, h * 0.36, w - 44);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('MAX LOAD 250 KG', w * 0.5, h * 0.68, w - 44);
  }, { width: 384, height: 128, roughness: 0.76, metalness: 0.02 });

  const stencilHost = plankMeshes[plankMeshes.length - 1].mesh;
  mountSurfaceDecal('deck_load_stencil', stencilHost, matDeckStencil, [0.36, Math.min(L.boardD * 0.72, 0.13)], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 6. Optional Safety Toe-Board / Kickplate along Rear (-Z) Edge
  if (L.hasToeBoard) {
    const toeBoardLen = 1.84;
    const toeThick = 0.036;
    const toeZ = -L.deckD * 0.5 + toeThick * 0.5 + 0.006;
    const toeGeo = makeRoundedBox(toeBoardLen, L.toeH, toeThick, 0.008, { segments: 2, smoothness: L.smooth });
    const toeMesh = markNamedPart(makeMesh('safety_toe_board', toeGeo, matWoodA));
    toeMesh.position.set(0, L.deckTopY + L.toeH * 0.5 - 0.008, toeZ);
    animGroup.add(toeMesh);
    toeGeo.dispose();

    const capStripGeo = makeRoundedBox(toeBoardLen + 0.012, 0.022, toeThick + 0.012, 0.005, { segments: 1, smoothness: 2.5 });
    const capStrip = makeMesh('toe_board_top_trim', capStripGeo, matHazard);
    capStrip.position.set(0, L.deckTopY + L.toeH - 0.006, toeZ);
    animGroup.add(capStrip);
    capStripGeo.dispose();

    const bracketPts = [
      [-0.014, L.toeH * 0.85], [0.010, L.toeH * 0.85], [0.010, 0.016],
      [0.068, 0.016], [0.068, -0.012], [-0.014, -0.012]
    ];
    const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, 0.036, 0.004, {
      axis: 'x', cornerRadius: 0.004, bevelSegments: 1
    }));
    const bracketXs = [-0.76, 0.0, 0.76];
    for (let i = 0; i < bracketXs.length; i++) {
      const brk = makeMesh(`toe_bracket_${i + 1}`, bracketGeo, matIron);
      brk.position.set(bracketXs[i], L.deckTopY, toeZ - toeThick * 0.5 - 0.004);
      animGroup.add(brk);

      const brkBolt = makeMesh(`toe_bracket_bolt_${i + 1}`, boltGeo, matSteel);
      brkBolt.rotation.x = Math.PI * 0.5;
      brkBolt.position.set(bracketXs[i], L.deckTopY + L.toeH * 0.52, toeZ + toeThick * 0.5 + 0.005);
      animGroup.add(brkBolt);
    }
    bracketGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_toe_hazard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E5A924';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#22262C';
      const stripeW = 36;
      for (let sx = -h; sx < w + h; sx += stripeW * 2) {
        ctx2d.beginPath();
        ctx2d.moveTo(sx, h);
        ctx2d.lineTo(sx + h * 0.75, 0);
        ctx2d.lineTo(sx + h * 0.75 + stripeW, 0);
        ctx2d.lineTo(sx + stripeW, h);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.strokeStyle = '#22262C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(3, 3, w - 6, h - 6);
    }, { width: 512, height: 64, roughness: 0.42, metalness: 0.05 });

    mountSurfaceDecal('toe_hazard_stripe', toeMesh, matHazardDecal, [1.32, 0.068], {
      face: '+z',
      offsetUV: [0, -0.012],
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  // 7. Optional Forged Edge Clamps & Industrial LED Work Beacon (Localized Night Emissive)
  if (L.hasWorkBeacon) {
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.086, 0.052, 0.009, { segments: 1, smoothness: 2.6 }));
    const handleGeo = new THREE.TorusGeometry(0.026, 0.007, 6, 12, Math.PI);
    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      const clampBody = markNamedPart(makeMesh(`side_clamp_${tag}`, clampGeo, matIron));
      clampBody.position.set(sgn * 0.76, L.cleatH + L.plankH * 0.5, L.deckD * 0.5 + 0.016);
      animGroup.add(clampBody);

      const clampHandle = makeMesh(`clamp_latch_${tag}`, handleGeo, matHazard);
      clampHandle.rotation.z = Math.PI;
      clampHandle.position.set(sgn * 0.76, L.cleatH + 0.012, L.deckD * 0.5 + 0.036);
      animGroup.add(clampHandle);
    }
    clampGeo.dispose();
    handleGeo.dispose();

    const beaconX = -0.76;
    const beaconZ = L.deckD * 0.5 + 0.016;
    const beaconBaseY = L.deckTopY + 0.018;
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078, 0.034, 0.068, 0.008, { segments: 1, smoothness: 2.5 }));
    const beaconBase = markNamedPart(makeMesh('work_beacon_base', beaconBaseGeo, matHazard));
    beaconBase.position.set(beaconX, beaconBaseY, beaconZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const lensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLens, 1)));
    const lensMesh = markNamedPart(makeMesh('work_beacon_lens', lensGeo, matBeacon, false));
    lensMesh.position.set(beaconX, beaconBaseY + 0.044, beaconZ);
    lensMesh.scale.set(0.92, 1.18, 0.92);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rLens + 0.009, 0.005, 6, 12);
    const cageRing = makeMesh('work_beacon_cage', cageRingGeo, matIron);
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(beaconX, beaconBaseY + 0.056, beaconZ);
    animGroup.add(cageRing);
    cageRingGeo.dispose();
  }

  boltGeo.dispose();

  // 8. Modular 2m Snap Sockets & Analytical Physics Collider
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall', 'pipe_port']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall', 'pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.deckTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_scaffolding_plank',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}