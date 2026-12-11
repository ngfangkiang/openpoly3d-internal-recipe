// Asset: skatepark_quarter_pipe | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Quarter-pipe skatepark ramp with smooth concave transition, steel coping, rear timber/steel truss framing,
// optional rear safety rail & asymmetric grind-ledge extension, plus night LED coping accents.

export const meta = {
  id: 'skatepark_quarter_pipe',
  name: 'Skatepark Quarter Pipe',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'skate_ramp', 'grind_coping', 'customizable_colorway'],
  sceneTags: ['skatepark', 'ramp', 'quarter_pipe', 'sport', 'street', 'obstacle', 'urban'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top deck platform center for placing skateboards, cones, or small props',
    front_entry: 'Bottom threshold entry point for approach trail VFX or pickups',
    coping_fx: 'Top steel coping rail center for grind spark or trick impact VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'plywood_street',
      options: ['plywood_street', 'concrete_bowl', 'neon_park']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rampWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.6,
      min: 1.8,
      max: 3.6,
      step: 0.2
    },
    rampHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.5,
      min: 1.1,
      max: 2.0,
      step: 0.1
    },
    hasSafetyRail: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideExtension: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Street Plywood Quarter Pipe',
      values: { colorway: 'plywood_street', accentColor: '', rampWidth: 2.6, rampHeight: 1.5, hasSafetyRail: true, hasSideExtension: false, nightMode: false }
    },
    compact_min: {
      label: 'Compact Concrete Mini-Quarter',
      values: { colorway: 'concrete_bowl', accentColor: '', rampWidth: 1.8, rampHeight: 1.1, hasSafetyRail: false, hasSideExtension: false, nightMode: false }
    },
    grand_max: {
      label: 'Pro Vert Quarter & Grind Ledge',
      values: { colorway: 'plywood_street', accentColor: '', rampWidth: 3.6, rampHeight: 2.0, hasSafetyRail: true, hasSideExtension: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Neon Skatepark Ramp',
      values: { colorway: 'neon_park', accentColor: '#00E5FF', rampWidth: 2.8, rampHeight: 1.6, hasSafetyRail: true, hasSideExtension: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Deck with Grind Box Wing',
      values: { colorway: 'concrete_bowl', accentColor: '#FF9E2C', rampWidth: 2.4, rampHeight: 1.4, hasSafetyRail: false, hasSideExtension: true, nightMode: false }
    }
  },
  relatedAssets: [
    'skatepark_funbox_rail',
    'street_grind_bench',
    'skatepark_launch_kicker',
    'park_skateboard_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['plywood_street', 'concrete_bowl', 'neon_park'], 'plywood_street');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rampWidth = clamp(options.rampWidth, 1.8, 3.6, 2.6);
  const rampHeight = clamp(options.rampHeight, 1.1, 2.0, 1.5);
  const hasSafetyRail = options.hasSafetyRail !== undefined ? Boolean(options.hasSafetyRail) : true;
  const hasSideExtension = options.hasSideExtension !== undefined ? Boolean(options.hasSideExtension) : false;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rampWidth, rampHeight, hasSafetyRail, hasSideExtension, nightMode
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
    plywood_street: {
      surface: '#B98756',
      cheek: '#5B6470',
      deck: '#3A4049',
      frame: '#8C5E35',
      steel: '#C4CFD9',
      iron: '#343B44',
      accent: '#E04F3E',
      glow: '#FF9E2C'
    },
    concrete_bowl: {
      surface: '#9BA2AB',
      cheek: '#7A828E',
      deck: '#5C636E',
      frame: '#68707C',
      steel: '#B8C4D0',
      iron: '#3A414A',
      accent: '#2F6FD6',
      glow: '#FFB833'
    },
    neon_park: {
      surface: '#4B5362',
      cheek: '#2E3440',
      deck: '#232832',
      frame: '#3B4252',
      steel: '#C8D4E0',
      iron: '#262B34',
      accent: '#FF3B6B',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.plywood_street;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const deckDepth = 0.74;
  const transDepth = Math.max(rampHeight * 1.12, 1.38);
  const totalD = deckDepth + transDepth;
  const zBack = -totalD * 0.5;
  const zLip = zBack + deckDepth;
  const zFront = totalD * 0.5;
  const cheekThick = 0.085;
  const coreW = rampWidth - cheekThick * 2;
  const deckThick = 0.044;
  const rCoping = 0.036;
  const plateLipH = 0.018;
  const railH = 0.88;
  const rRail = 0.022;
  const extW = 0.48;
  const extH = Math.min(rampHeight * 0.50, 0.76);
  const extD = transDepth * 0.68 + deckDepth * 0.55;
  const extZCenter = zLip + (extD * 0.5 - deckDepth * 0.45);
  const studCount = rampWidth >= 3.0 ? 5 : rampWidth >= 2.3 ? 4 : 3;

  const L = strictLayout({
    rampWidth,
    rampHeight,
    deckDepth,
    transDepth,
    totalD,
    zBack,
    zLip,
    zFront,
    cheekThick,
    coreW,
    deckThick,
    rCoping,
    plateLipH,
    railH,
    rRail,
    extW,
    extH,
    extD,
    extZCenter,
    studCount,
    hasSafetyRail,
    hasSideExtension
  });

  const matSurface = makeMat('mat_ramp_surface', 'wood_natural', {
    color: pal.surface,
    roughness: colorway === 'concrete_bowl' ? 0.86 : 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: colorway === 'concrete_bowl' ? 'stone' : 'wood',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matCheek = makeMat('mat_ramp_cheek', 'primary_surface', {
    color: pal.cheek,
    roughness: 0.58,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matDeck = makeMat('mat_ramp_deck', 'secondary_trim', {
    color: pal.deck,
    roughness: 0.88,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber'
  });
  const matFrame = makeMat('mat_ramp_frame', 'wood_natural', {
    color: pal.frame,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matSteel = makeMat('mat_ramp_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_ramp_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matAccent = makeMat('mat_ramp_accent', 'cloth_accent', {
    color: accentHex,
    roughness: 0.44,
    metalness: 0.06
  });
  const matLed = makeMat('mat_ramp_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.plywood_street;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ramp_surface) matByName.mat_ramp_surface.color.set(p.surface);
    if (matByName.mat_ramp_cheek) matByName.mat_ramp_cheek.color.set(p.cheek);
    if (matByName.mat_ramp_deck) matByName.mat_ramp_deck.color.set(p.deck);
    if (matByName.mat_ramp_frame) matByName.mat_ramp_frame.color.set(p.frame);
    if (matByName.mat_ramp_steel) matByName.mat_ramp_steel.color.set(p.steel);
    if (matByName.mat_ramp_iron) matByName.mat_ramp_iron.color.set(p.iron);
    if (matByName.mat_ramp_accent) matByName.mat_ramp_accent.color.set(aHex);
    if (matByName.mat_ramp_led) {
      matByName.mat_ramp_led.color.set(gHex);
      setDayEmissive(matByName.mat_ramp_led, gHex, 0.15);
      setNightEmissive(matByName.mat_ramp_led, gHex, 1.45);
    }
  });

  const curveSteps = lodSeg(16, 10);
  const buildRampProfile = (topInset, backPad, frontPad) => {
    const pts = [];
    const hTop = L.rampHeight - topInset;
    const zB = L.zBack - backPad;
    const zF = L.zFront + frontPad;
    const tSpan = zF - L.zLip;
    pts.push([zB, 0]);
    pts.push([zB, hTop]);
    pts.push([L.zLip, hTop]);
    for (let i = 1; i <= curveSteps; i++) {
      const t = i / curveSteps;
      const ang = t * Math.PI * 0.5;
      const u = zF - tSpan * Math.cos(ang);
      const v = hTop - (hTop - L.plateLipH) * Math.sin(ang);
      pts.push([u, v]);
    }
    pts.push([zF, 0]);
    return pts;
  };

  // Primary: Core curved ramp body
  const corePts = buildRampProfile(0.012, 0, 0);
  const coreGeo = makeBeveledExtrude(corePts, L.coreW, 0.010, {
    axis: 'x',
    bevelSegments: 2,
    creaseDeg: 38
  });
  const coreMesh = markNamedPart(makeMesh('ramp_core_body', coreGeo, matSurface));
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // Primary: Left & Right proud outer structural cheek panels (stepped proud to avoid coplanar overlap)
  const cheekPts = buildRampProfile(0, 0.014, 0.014);
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.012, {
    axis: 'x',
    bevelSegments: 2,
    creaseDeg: 38
  }));
  const cheekX = L.coreW * 0.5 + L.cheekThick * 0.5 + 0.002;
  const cheekMeshes = [];
  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`ramp_cheek_${tag}`, cheekGeo, matCheek));
    cheek.position.set(sx * cheekX, 0, 0);
    animGroup.add(cheek);
    cheekMeshes.push({ mesh: cheek, sx, idx, tag });
  }
  cheekGeo.dispose();

  // Primary: Top standing deck platform (sits cleanly proud of core top)
  const deckW = L.coreW - 0.016;
  const deckGeo = makeRoundedBox(deckW, L.deckThick, L.deckDepth - 0.048, 0.010, {
    segments: 2,
    smoothness: 2.4
  });
  const deckMesh = markNamedPart(makeMesh('ramp_deck_platform', deckGeo, matDeck));
  deckMesh.position.set(0, L.rampHeight + L.deckThick * 0.36, L.zBack + L.deckDepth * 0.5 - 0.008);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Primary: Chunky tubular steel coping pipe (watertight lathe profile)
  const copingLen = L.rampWidth + 0.036;
  const copingHalf = copingLen * 0.5;
  const copingGeo = makeLatheProfile([
    [0, -copingHalf],
    [L.rCoping * 0.86, -copingHalf],
    [L.rCoping, -copingHalf + 0.012],
    [L.rCoping, copingHalf - 0.012],
    [L.rCoping * 0.86, copingHalf],
    [0, copingHalf]
  ], lodSeg(16, 10));
  const copingMesh = markNamedPart(makeMesh('ramp_coping_pipe', copingGeo, matSteel));
  copingMesh.rotation.z = -Math.PI * 0.5;
  copingMesh.position.set(0, L.rampHeight + L.rCoping * 0.22, L.zLip + L.rCoping * 0.20);
  animGroup.add(copingMesh);
  copingGeo.dispose();

  // Coping end-cap collars + accent end rings
  const capGeo = makeLatheProfile([
    [0, -0.018],
    [L.rCoping * 1.18, -0.018],
    [L.rCoping * 1.18, 0.018],
    [0, 0.018]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`ramp_coping_collar_${sx > 0 ? 'l' : 'r'}`, capGeo, matAccent);
    cap.rotation.z = -Math.PI * 0.5;
    cap.position.set(sx * (L.rampWidth * 0.5 + 0.008), L.rampHeight + L.rCoping * 0.22, L.zLip + L.rCoping * 0.20);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // Primary: Bottom angled steel threshold transition plate
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coreW + 0.02, 0.016, 0.22, 0.005, {
    segments: 2,
    smoothness: 2.5
  }));
  const plateMesh = markNamedPart(makeMesh('ramp_bottom_plate', plateGeo, matSteel));
  plateMesh.position.set(0, 0.011, L.zFront + 0.075);
  plateMesh.rotation.x = 0.055;
  animGroup.add(plateMesh);
  plateGeo.dispose();

  // Threshold hex bolts (tertiary hardware)
  const rBolt = 0.014;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.012, 6);
  const boltCount = L.studCount + 2;
  for (let i = 0; i < boltCount; i++) {
    const u = boltCount > 1 ? i / (boltCount - 1) : 0.5;
    const bx = -L.coreW * 0.44 + u * (L.coreW * 0.88);
    const bolt = makeMesh(`ramp_plate_bolt_${i + 1}`, boltGeo, matIron);
    bolt.position.set(bx, 0.020, L.zFront + 0.035);
    animGroup.add(bolt);
  }

  // Secondary: Side base skid runners & painted accent trim strips on cheeks
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.072, L.totalD + 0.04, 0.010, {
    segments: 1,
    smoothness: 2.6
  }));
  const sideAccentGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.064, L.deckDepth + 0.02, 0.006, {
    segments: 1,
    smoothness: 2.6
  }));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skid = makeMesh(`ramp_base_skid_${tag}`, skidGeo, matIron);
    skid.position.set(sx * (L.rampWidth * 0.5 + 0.016), 0.036, 0);
    animGroup.add(skid);

    const stripe = makeMesh(`ramp_cheek_stripe_${tag}`, sideAccentGeo, matAccent);
    stripe.position.set(sx * (L.rampWidth * 0.5 + 0.006), L.rampHeight - 0.14, L.zBack + L.deckDepth * 0.5);
    animGroup.add(stripe);

    // Side structural bolts
    for (let bi = 0; bi < 3; bi++) {
      const bz = L.zBack + 0.16 + bi * 0.24;
      const sBolt = makeMesh(`ramp_cheek_bolt_${tag}_${bi + 1}`, boltGeo, matSteel);
      sBolt.rotation.z = Math.PI * 0.5;
      sBolt.position.set(sx * (L.rampWidth * 0.5 + 0.010), L.rampHeight - 0.055, bz);
      animGroup.add(sBolt);
    }
  }
  skidGeo.dispose();
  sideAccentGeo.dispose();
  boltGeo.dispose();

  // Secondary: Rear structural framing (back_34 rich detail — studs, mid ledger, X-braces, rear plaque)
  const studW = 0.078;
  const studD = 0.072;
  const studH = L.rampHeight - 0.03;
  const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(studW, studH, studD, 0.010, {
    segments: 1,
    smoothness: 2.5
  }));
  const studXs = [];
  for (let i = 0; i < L.studCount; i++) {
    const u = L.studCount > 1 ? i / (L.studCount - 1) : 0.5;
    const sx = -L.coreW * 0.44 + u * (L.coreW * 0.88);
    studXs.push(sx);
    const stud = makeMesh(`ramp_rear_stud_${i + 1}`, studGeo, matFrame);
    stud.position.set(sx, studH * 0.5, L.zBack - studD * 0.42);
    animGroup.add(stud);
  }
  studGeo.dispose();

  const ledgerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coreW * 0.94, 0.082, 0.056, 0.008, {
    segments: 1,
    smoothness: 2.5
  }));
  const midLedger = markNamedPart(makeMesh('ramp_rear_mid_ledger', ledgerGeo, matFrame));
  midLedger.position.set(0, L.rampHeight * 0.50, L.zBack - 0.048);
  animGroup.add(midLedger);

  const topLedger = makeMesh('ramp_rear_top_ledger', ledgerGeo, matIron);
  topLedger.position.set(0, L.rampHeight - 0.055, L.zBack - 0.046);
  animGroup.add(topLedger);
  ledgerGeo.dispose();

  // Diagonal structural X-bracing struts between rear studs
  for (let i = 0; i < studXs.length - 1; i++) {
    const x0 = studXs[i];
    const x1 = studXs[i + 1];
    const zBrace = L.zBack - 0.032;
    const yBot = 0.09;
    const yTop = L.rampHeight * 0.48;
    makeStrutBetween(`ramp_rear_brace_a_${i + 1}`, [x0, yBot, zBrace], [x1, yTop, zBrace], 0.020, matIron, {
      embed: 0.018, radialSeg: 8, parent: animGroup
    });
    if (i === 0 || i === studXs.length - 2) {
      makeStrutBetween(`ramp_rear_brace_b_${i + 1}`, [x1, yBot, zBrace], [x0, yTop, zBrace], 0.020, matIron, {
        embed: 0.018, radialSeg: 8, parent: animGroup
      });
    }
  }

  // Rear metal inspection/safety sign board
  const rearBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.28, 0.022, 0.006, {
    segments: 1,
    smoothness: 2.6
  }));
  const rearBoard = markNamedPart(makeMesh('ramp_rear_sign_board', rearBoardGeo, matIron));
  rearBoard.position.set(0, L.rampHeight * 0.74, L.zBack - 0.044);
  animGroup.add(rearBoard);
  rearBoardGeo.dispose();

  // Localized LED accent strip under rear deck lip & front coping saddle brackets (nightMode)
  const ledHousingGeo = makeRoundedBox(L.coreW * 0.86, 0.032, 0.034, 0.006, { segments: 1, smoothness: 2.6 });
  const ledHousing = makeMesh('ramp_led_housing_rear', ledHousingGeo, matIron);
  ledHousing.position.set(0, L.rampHeight - 0.018, L.zBack - 0.068);
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.coreW * 0.82, 0.016, 0.016, 0.004, { segments: 1, smoothness: 2.2 });
  const ledStripRear = markNamedPart(makeMesh('ramp_led_strip_rear', ledStripGeo, matLed, false));
  ledStripRear.position.set(0, L.rampHeight - 0.018, L.zBack - 0.082);
  animGroup.add(ledStripRear);

  const ledStripFront = makeMesh('ramp_led_strip_coping', ledStripGeo, matLed, false);
  ledStripFront.position.set(0, L.rampHeight - 0.042, L.zLip + 0.022);
  animGroup.add(ledStripFront);
  ledStripGeo.dispose();

  // Optional Structure 1: Rear tubular steel safety handrail
  if (L.hasSafetyRail) {
    const railPostCount = L.studCount;
    const railZ = L.zBack + 0.075;
    const railBaseY = L.rampHeight + L.deckThick * 0.82;
    const railTopY = railBaseY + L.railH;
    const railHalfW = L.coreW * 0.46;
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.022, 0.11, 0.006, { segments: 1, smoothness: 2.6 }));

    for (let i = 0; i < railPostCount; i++) {
      const u = railPostCount > 1 ? i / (railPostCount - 1) : 0.5;
      const px = -railHalfW + u * (railHalfW * 2);
      const flange = makeMesh(`rail_post_flange_${i + 1}`, flangeGeo, matIron);
      flange.position.set(px, railBaseY + 0.008, railZ);
      animGroup.add(flange);

      makeStrutBetween(`rail_post_${i + 1}`, [px, railBaseY, railZ], [px, railTopY, railZ], L.rRail, matIron, {
        embed: 0.016, radialSeg: lodSeg(10, 8), parent: animGroup
      });
    }
    flangeGeo.dispose();

    // Wrap-around top handrail tube (slightly returns forward on left/right sides)
    const sideReturnZ = railZ + L.deckDepth * 0.48;
    const topRailPts = [
      [-railHalfW, railBaseY + 0.01, sideReturnZ],
      [-railHalfW, railTopY - 0.08, sideReturnZ],
      [-railHalfW, railTopY, railZ + 0.04],
      [-railHalfW, railTopY, railZ],
      [railHalfW, railTopY, railZ],
      [railHalfW, railTopY, railZ + 0.04],
      [railHalfW, railTopY - 0.08, sideReturnZ],
      [railHalfW, railBaseY + 0.01, sideReturnZ]
    ];
    const topRailGeo = makeTaperedTube(topRailPts, L.rRail * 1.12, lodSeg(24, 16), lodSeg(10, 8), {
      profile: 'round',
      capEnds: true
    });
    const topRailMesh = markNamedPart(makeMesh('ramp_safety_handrail_top', topRailGeo, matSteel));
    animGroup.add(topRailMesh);
    topRailGeo.dispose();

    // Mid horizontal safety bar
    makeStrutBetween('ramp_safety_handrail_mid', [-railHalfW, railBaseY + L.railH * 0.50, railZ], [railHalfW, railBaseY + L.railH * 0.50, railZ], L.rRail * 0.78, matAccent, {
      embed: 0.015, radialSeg: lodSeg(10, 8), parent: animGroup
    });
  }

  // Optional Structure 2: Asymmetric +X side grind-ledge extension box + steel coping edge + corner beacon
  if (L.hasSideExtension) {
    const extX = L.rampWidth * 0.5 + L.extW * 0.5 - 0.014;
    const extGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.extW, L.extH, L.extD, 0.018, {
      segments: 2,
      smoothness: 2.4
    }));
    const extMesh = markNamedPart(makeMesh('ramp_side_grind_box', extGeo, matCheek));
    extMesh.position.set(extX, L.extH * 0.5, L.extZCenter);
    animGroup.add(extMesh);
    extGeo.dispose();

    // Steel L-angle grind coping along the outer +X top edge of the side box
    const grindEdgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.056, L.extD + 0.018, 0.010, {
      segments: 2,
      smoothness: 2.8
    }));
    const grindEdge = markNamedPart(makeMesh('ramp_side_grind_edge', grindEdgeGeo, matSteel));
    grindEdge.position.set(extX + L.extW * 0.5 - 0.012, L.extH - 0.008, L.extZCenter);
    animGroup.add(grindEdge);
    grindEdgeGeo.dispose();

    // Top grip cap on grind box
    const extTopGeo = makeRoundedBox(L.extW - 0.068, 0.022, L.extD - 0.044, 0.006, { segments: 1, smoothness: 2.5 });
    const extTop = makeMesh('ramp_side_grind_top', extTopGeo, matDeck);
    extTop.position.set(extX - 0.016, L.extH + 0.008, L.extZCenter);
    animGroup.add(extTop);
    extTopGeo.dispose();

    // Diagonal brace under front overhang + corner bollard with night beacon
    makeStrutBetween(
      'ramp_side_ext_brace',
      [L.rampWidth * 0.5, L.extH * 0.25, L.extZCenter + L.extD * 0.36],
      [extX + L.extW * 0.32, L.extH * 0.85, L.extZCenter + L.extD * 0.36],
      0.024,
      matIron,
      { embed: 0.018, radialSeg: 8, parent: animGroup }
    );

    const bollardH = 0.24;
    const bollardPos = [extX + L.extW * 0.34, L.extH + bollardH * 0.5, L.extZCenter - L.extD * 0.38];
    const bollardGeo = makeLatheProfile([
      [0, -bollardH * 0.5],
      [0.046, -bollardH * 0.5],
      [0.042, bollardH * 0.32],
      [0.036, bollardH * 0.5],
      [0, bollardH * 0.5]
    ], lodSeg(12, 8));
    const bollard = markNamedPart(makeMesh('ramp_side_corner_bollard', bollardGeo, matIron));
    bollard.position.set(bollardPos[0], bollardPos[1], bollardPos[2]);
    animGroup.add(bollard);
    bollardGeo.dispose();

    const rBeacon = 0.030;
    const beaconGeo = makeLatheProfile([
      [0, -0.022],
      [rBeacon, -0.022],
      [rBeacon * 0.92, 0.014],
      [rBeacon * 0.45, 0.026],
      [0, 0.028]
    ], lodSeg(12, 8));
    const beacon = makeMesh('ramp_side_beacon_cap', beaconGeo, matLed, false);
    beacon.position.set(bollardPos[0], L.extH + bollardH + 0.018, bollardPos[2]);
    animGroup.add(beacon);
    beaconGeo.dispose();
  }

  // Procedural 2D Decals (side skatepark graphics, rear safety plaque, top deck chevron)
  const matSideDecal = makeCanvasDecal('mat_ramp_side_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(10, 14, w - 20, h - 28);
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 22, w - 36, h - 44);
    ctx2d.fillStyle = accentHex;
    ctx2d.beginPath();
    ctx2d.moveTo(28, h - 32);
    ctx2d.lineTo(118, h - 32);
    ctx2d.lineTo(154, 32);
    ctx2d.lineTo(64, 32);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 52px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PARK 01', w * 0.60, h * 0.43, w * 0.56);
    ctx2d.fillStyle = '#C4CFD9';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('QUARTER PIPE', w * 0.60, h * 0.70, w * 0.56);
  }, { width: 512, height: 256, roughness: 0.48, metalness: 0.06 });

  const sideDecalW = Math.min(L.deckDepth * 1.05, 0.76);
  const sideDecalH = sideDecalW * 0.5;
  for (const cm of cheekMeshes) {
    mountSurfaceDecal(`ramp_cheek_decal_${cm.tag}`, cm.mesh, matSideDecal, [sideDecalW, sideDecalH], {
      face: cm.sx > 0 ? '+x' : '-x',
      offsetUV: [cm.sx > 0 ? L.transDepth * 0.36 : -L.transDepth * 0.36, -L.rampHeight * 0.14],
      surfaceOffset: 0.005,
      parent: animGroup
    });
  }

  const matRearDecal = makeCanvasDecal('mat_ramp_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFB833';
    for (let sx = -h; sx < w + h; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 18, 0);
      ctx2d.lineTo(sx + 4, 24);
      ctx2d.lineTo(sx - 14, 24);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DROP-IN ZONE', w * 0.5, h * 0.52, w - 24);
    ctx2d.fillStyle = '#A8B3C2';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HELMET RECOMMENDED', w * 0.5, h * 0.78, w - 24);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('ramp_rear_safety_decal', rearBoard, matRearDecal, [0.48, 0.23], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const matDeckDecal = makeCanvasDecal('mat_ramp_deck_chevron', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 14;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    for (const cy of [h * 0.34, h * 0.66]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.18, cy - 22);
      ctx2d.lineTo(w * 0.50, cy + 16);
      ctx2d.lineTo(w * 0.82, cy - 22);
      ctx2d.stroke();
    }
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02 });

  mountSurfaceDecal('ramp_deck_chevron_decal', deckMesh, matDeckDecal, [0.52, 0.26], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Standard Hardware Sockets
  addSocket('top_stack', animGroup, [0, L.rampHeight + L.deckThick * 0.86, L.zBack + L.deckDepth * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0.02, L.zFront + 0.18], [0, 0, 0], {
    accepts: ['vfx_trail', 'pickup']
  });
  addSocket('coping_fx', animGroup, [0, L.rampHeight + L.rCoping * 0.85, L.zLip + L.rCoping * 0.20], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_trail']
  });

  // Analytical Physics Colliders (deck block + OBB slanted ramp + optional side grind box)
  addCollider({
    name: 'col_ramp_deck',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.rampHeight * 0.5, L.zBack + L.deckDepth * 0.5],
    halfExtents: [L.rampWidth * 0.5, L.rampHeight * 0.5, L.deckDepth * 0.5],
    layer: 'prop'
  });

  const slopeAngle = Math.atan2(L.rampHeight, L.transDepth);
  const slopeLen = Math.hypot(L.rampHeight, L.transDepth);
  addCollider({
    name: 'col_ramp_transition',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.rampHeight * 0.36, L.zLip + L.transDepth * 0.5],
    rot: [slopeAngle, 0, 0],
    halfExtents: [L.rampWidth * 0.5, 0.14, slopeLen * 0.5],
    layer: 'prop'
  });

  if (L.hasSideExtension) {
    addCollider({
      name: 'col_side_grind_box',
      type: 'box',
      parentNode: animGroup,
      center: [L.rampWidth * 0.5 + L.extW * 0.5, L.extH * 0.5, L.extZCenter],
      halfExtents: [L.extW * 0.5, L.extH * 0.5, L.extD * 0.5],
      layer: 'prop'
    });
  }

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