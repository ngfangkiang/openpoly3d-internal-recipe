// Asset: mechanical_adding_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Vintage cast-enamel mechanical adding machine with sloped bakelite key bank,
// illuminated odometer register window, rear paper-tape carriage, and articulated side pull crank.

export const meta = {
  id: 'mechanical_adding_machine',
  name: 'Mechanical Adding Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'desk_prop', 'customizable_colorway'],
  sceneTags: ['retro', 'office', 'calculator', 'adding_machine', 'mechanical', 'vintage', 'desk'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Rear paper carriage cradle for receipt rolls or printed ledger slips',
    top_stack: 'Top register hood surface for small desk items or notes',
    slot_1: 'Side crank grip focal anchor for interaction prompts or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_mint',
      options: ['vintage_mint', 'cast_iron_black', 'brass_banker']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
    },
    hasPaperRoll: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    crankPull: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vintage Mint Desk Unit',
      values: { colorway: 'vintage_mint', accentColor: '', chassisWidth: 0.44, hasPaperRoll: true, crankPull: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cast-Iron Adder',
      values: { colorway: 'cast_iron_black', accentColor: '', chassisWidth: 0.36, hasPaperRoll: false, crankPull: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Banker Ledger Unit',
      values: { colorway: 'brass_banker', accentColor: '', chassisWidth: 0.54, hasPaperRoll: true, crankPull: 0.6, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Late-Night Audit Station',
      values: { colorway: 'cast_iron_black', accentColor: '#FF9E2C', chassisWidth: 0.46, hasPaperRoll: true, crankPull: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Brass Counter Unit',
      values: { colorway: 'brass_banker', accentColor: '#00E5FF', chassisWidth: 0.48, hasPaperRoll: false, crankPull: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_rotary_telephone',
    'brass_cash_register',
    'analog_desk_typewriter',
    'banker_green_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_mint', 'cast_iron_black', 'brass_banker'], 'vintage_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.36, 0.54, 0.44);
  const hasPaperRoll = options.hasPaperRoll !== undefined ? Boolean(options.hasPaperRoll) : true;
  const crankPull = clamp(options.crankPull, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, hasPaperRoll, crankPull, nightMode, scale: scaleVal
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
    vintage_mint:    { body: '#6EA89E', trim: '#2E353D', chrome: '#C8D3DC', brass: '#D4A24C', keyIvory: '#F6EEDB', accent: '#C93B4B', lamp: '#FF9E2C', paper: '#FBF6EA' },
    cast_iron_black: { body: '#343A42', trim: '#20242A', chrome: '#BDC7D1', brass: '#C99846', keyIvory: '#EDE5D2', accent: '#D6453A', lamp: '#FF9E2C', paper: '#F7F1E3' },
    brass_banker:    { body: '#3B6E52', trim: '#2B241E', chrome: '#D0D8DF', brass: '#DFAD52', keyIvory: '#FAF2E1', accent: '#B8333E', lamp: '#FFD166', paper: '#FFF8EC' }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_mint;
  const accentHex = resolveHex(accentColor, pal.accent);
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const bodyW = chassisWidth * S;
  const bodyD = 0.46 * S;
  const halfW = bodyW * 0.5;
  const halfD = bodyD * 0.5;
  const footH = 0.028 * S;
  const plinthH = 0.026 * S;
  const baseY = footH + plinthH;
  const frontH = 0.068 * S;
  const deckTopH = 0.168 * S;
  const hoodH = 0.238 * S;
  const deckFrontZ = halfD - 0.022 * S;
  const deckBackZ = 0.012 * S;
  const hoodFrontZ = -0.018 * S;
  const hoodBackZ = -halfD + 0.024 * S;
  const slopeRun = deckFrontZ - deckBackZ;
  const slopeRise = deckTopH - frontH;
  const slopeAng = Math.atan2(slopeRise, slopeRun);
  const slopeLen = Math.hypot(slopeRun, slopeRise);
  const crankX = halfW + 0.016 * S;
  const crankY = baseY + deckTopH * 0.62;
  const crankZ = -0.025 * S;
  const topDeckY = baseY + hoodH;

  const L = strictLayout({
    S, bodyW, bodyD, halfW, halfD, footH, plinthH, baseY,
    frontH, deckTopH, hoodH, deckFrontZ, deckBackZ, hoodFrontZ, hoodBackZ,
    slopeRun, slopeRise, slopeAng, slopeLen,
    crankX, crankY, crankZ, topDeckY,
    hasPaperRoll: hasPaperRoll ? 1 : 0
  });

  const matBody = makeMat('mat_adder_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.22,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_adder_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.12,
    microTexture: true, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_adder_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_adder_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
  });
  const matKeyIvory = makeMat('mat_adder_key_ivory', 'primary_surface', {
    color: pal.keyIvory, roughness: 0.36, metalness: 0.04
  });
  const matKeyAccent = makeMat('mat_adder_key_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.34, metalness: 0.05
  });
  const matRubber = makeMat('mat_adder_rubber', 'secondary_trim', {
    color: '#262B31', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_adder_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.0
  });
  const matGlass = makeMat('mat_adder_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matLamp = makeMat('mat_adder_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.12,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.18,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matRegisterDecal = makeCanvasDecal('mat_adder_register_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C20';
    ctx2d.fillRect(0, 0, w, h);
    const digits = ['0', '0', '4', '8', '2', '5', '5', '0'];
    const padX = 16;
    const cellW = (w - padX * 2) / digits.length;
    for (let i = 0; i < digits.length; i++) {
      const x = padX + i * cellW;
      ctx2d.fillStyle = i >= 6 ? '#3D171A' : '#232830';
      ctx2d.fillRect(x + 3, 14, cellW - 6, h - 28);
      ctx2d.strokeStyle = '#55606E';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(x + 3, 14, cellW - 6, h - 28);
      ctx2d.fillStyle = i >= 6 ? '#FFB4B8' : '#F4EFE2';
      ctx2d.font = 'bold 58px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(digits[i], x + cellW * 0.5, h * 0.52, cellW - 14);
    }
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(padX + 6 * cellW, h * 0.72, 6, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512, height: 128, roughness: 0.28, metalness: 0.08, transparent: false,
    dayEmissive: '#332C20', dayEmissiveIntensity: 0.08,
    nightEmissive: lampHex, nightEmissiveIntensity: 0.42
  });

  const matBadgeDecal = makeCanvasDecal('mat_adder_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#23272D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUMMA-88', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.32 });

  const matTapeDecal = makeCanvasDecal('mat_adder_tape_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FBF6EA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C94A4A';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(14, 0); ctx2d.lineTo(14, h);
    ctx2d.moveTo(w - 14, 0); ctx2d.lineTo(w - 14, h);
    ctx2d.stroke();
    const lines = ['+ 1,240.00', '+ 2,585.50', '+ 1,000.00', '----------', '* 4,825.50'];
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < lines.length; i++) {
      ctx2d.fillStyle = i === 4 ? '#B8333E' : '#2A2F36';
      ctx2d.fillText(lines[i], w - 22, 34 + i * 44, w - 42);
    }
  }, { width: 192, height: 256, roughness: 0.86, metalness: 0.0, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_mint;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_adder_body) matByName.mat_adder_body.color.set(p.body);
    if (matByName.mat_adder_trim) matByName.mat_adder_trim.color.set(p.trim);
    if (matByName.mat_adder_chrome) matByName.mat_adder_chrome.color.set(p.chrome);
    if (matByName.mat_adder_brass) matByName.mat_adder_brass.color.set(p.brass);
    if (matByName.mat_adder_key_ivory) matByName.mat_adder_key_ivory.color.set(p.keyIvory);
    if (matByName.mat_adder_key_accent) matByName.mat_adder_key_accent.color.set(aHex);
    if (matByName.mat_adder_paper) matByName.mat_adder_paper.color.set(p.paper);
    if (matByName.mat_adder_lamp) {
      matByName.mat_adder_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_adder_lamp, lHex, 0.18);
      setNightEmissive(matByName.mat_adder_lamp, lHex, 1.35);
    }
    if (matByName.mat_adder_register_decal) {
      setDayEmissive(matByName.mat_adder_register_decal, '#332C20', 0.08);
      setNightEmissive(matByName.mat_adder_register_decal, lHex, 0.42);
    }
  });

  // 1. Base Plinth & 4 Chunky Rubber Feet (Planted cleanly at y = 0)
  const rFootBot = 0.028 * S;
  const rFootTop = 0.022 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFootBot, 0], [rFootBot, L.footH * 0.35],
    [rFootTop, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`adder_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.halfW - 0.056 * S), 0, sz * (L.halfD - 0.058 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.024 * S, L.plinthH + 0.012 * S, L.bodyD - 0.024 * S, 0.010 * S, 2, 2.5));
  const plinthMesh = markNamedPart(makeMesh('adder_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Sculpted Sloped Main Cast-Enamel Casing (Extruded along X: u -> +Z, v -> +Y)
  const bodyProfile2D = [
    [-L.halfD, 0],
    [L.halfD, 0],
    [L.halfD, L.frontH],
    [L.deckBackZ, L.deckTopH],
    [L.hoodFrontZ, L.hoodH],
    [L.hoodBackZ, L.hoodH],
    [-L.halfD, L.hoodH - 0.032 * S]
  ];
  const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyProfile2D, L.bodyW, 0.016 * S, {
    axis: 'x', cornerRadius: 0.020 * S, cornerSegments: 3, bevelSegments: 2
  }));
  const bodyMesh = markNamedPart(makeMesh('adder_chassis', bodyGeo, matBody));
  bodyMesh.position.set(0, L.baseY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Front brand badge decal
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.036 * S, 0.010 * S, 0.004 * S, 1, 2.8));
  const badgePlate = makeMesh('adder_front_badge_plate', badgePlateGeo, matBrass);
  badgePlate.position.set(0, L.baseY + L.frontH * 0.50, L.halfD + 0.004 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  mountSurfaceDecal('adder_front_badge_decal', badgePlate, matBadgeDecal, [0.126 * S, 0.030 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Side chrome trim rails & domed brass rivets
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.018 * S, L.bodyD * 0.80, 0.005 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const rail = makeMesh(`adder_side_rail_${sideTag}`, sideRailGeo, matChrome);
    rail.position.set(sx * (L.halfW + 0.005 * S), L.baseY + 0.038 * S, -0.01 * S);
    animGroup.add(rail);

    for (const [ri, rz] of [[1, L.halfD * 0.62], [2, -L.halfD * 0.68]]) {
      const rv = makeMesh(`adder_side_rivet_${sideTag}_${ri}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.halfW + 0.010 * S), L.baseY + 0.038 * S, rz);
      animGroup.add(rv);
    }
  }
  sideRailGeo.dispose();
  rivetGeo.dispose();

  // Left-side (-X) secondary carriage release dial for asymmetric silhouette interest
  const rDial = 0.026 * S;
  const dialGeo = makeLatheProfile([
    [0, 0], [rDial * 0.68, 0], [rDial * 0.68, 0.014 * S],
    [rDial, 0.016 * S], [rDial, 0.034 * S], [rDial * 0.82, 0.038 * S], [0, 0.038 * S]
  ], 14);
  const leftDial = markNamedPart(makeMesh('adder_carriage_dial', dialGeo, matBrass));
  leftDial.rotation.z = Math.PI * 0.5;
  leftDial.position.set(-L.halfW + 0.004 * S, L.baseY + L.deckTopH * 0.68, -0.04 * S);
  animGroup.add(leftDial);
  dialGeo.dispose();

  // Back-3/4 Polish: Rear recessed inspection panel, horizontal vent louvers, serial plate & rubber bumpers
  const rearVentGeo = makeRecessedPanel(L.bodyW * 0.68, 0.125 * S, 0.024 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('adder_rear_vent_panel', rearVentGeo, matTrim));
  rearVent.position.set(0, L.baseY + L.hoodH * 0.44, -L.halfD - 0.002 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.58, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const lv = makeMesh(`adder_rear_louver_${i + 1}`, louverGeo, matChrome);
    lv.position.set(0, L.baseY + L.hoodH * 0.44 + (1.5 - i) * 0.022 * S, -L.halfD - 0.008 * S);
    lv.rotation.x = 0.25;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const bumperGeo = new THREE.CylinderGeometry(0.013 * S, 0.016 * S, 0.014 * S, 10);
  for (const sx of [-1, 1]) {
    const bmp = makeMesh(`adder_rear_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
    bmp.rotation.x = Math.PI * 0.5;
    bmp.position.set(sx * (L.halfW - 0.048 * S), L.baseY + 0.042 * S, -L.halfD - 0.006 * S);
    animGroup.add(bmp);
  }
  bumperGeo.dispose();

  // 3. Sloped Keyboard Bed & Sculpted Bakelite Key Bank
  const deckGroup = new THREE.Group();
  deckGroup.name = 'adder_keyboard_deck';
  deckGroup.position.set(0, L.baseY + (L.frontH + L.deckTopH) * 0.5, (L.deckFrontZ + L.deckBackZ) * 0.5);
  deckGroup.rotation.x = L.slopeAng;
  animGroup.add(deckGroup);

  const bedW = L.bodyW * 0.80;
  const bedD = L.slopeLen * 0.82;
  const bedGeo = bakeConvexEdgeHighlight(makeRoundedBox(bedW, 0.022 * S, bedD, 0.008 * S, 2, 2.5));
  const bedMesh = markNamedPart(makeMesh('adder_keypad_bed', bedGeo, matTrim));
  bedMesh.position.set(0, 0.002 * S, 0);
  deckGroup.add(bedMesh);
  bedGeo.dispose();

  const rKeyStem = 0.008 * S;
  const rKeyCap = 0.018 * S;
  const keyCapH = 0.028 * S;
  const keyGeo = makeLatheProfile([
    [0, 0], [rKeyStem, 0], [rKeyStem, keyCapH * 0.52],
    [rKeyCap, keyCapH * 0.62], [rKeyCap * 0.96, keyCapH],
    [rKeyCap * 0.55, keyCapH * 0.91], [0, keyCapH * 0.89]
  ], 12);
  const collarGeo = makeLatheProfile([
    [0, 0], [rKeyCap * 0.72, 0], [rKeyCap * 0.66, 0.008 * S], [0, 0.008 * S]
  ], 10);

  const cols = 4;
  const rows = 3;
  const colSpan = bedW * 0.72;
  const rowSpan = bedD * 0.58;
  for (let r = 0; r < rows; r++) {
    const kz = -rowSpan * 0.5 + (r / (rows - 1)) * rowSpan - 0.014 * S;
    for (let c = 0; c < cols; c++) {
      const kx = -colSpan * 0.5 + (c / (cols - 1)) * colSpan;
      const isAccentKey = c === cols - 1 && r === 0;
      const keyMat = isAccentKey ? matKeyAccent : matKeyIvory;
      const keyMesh = makeMesh(`adder_key_r${r + 1}_c${c + 1}`, keyGeo, keyMat);
      keyMesh.position.set(kx, 0.010 * S, kz);
      deckGroup.add(keyMesh);

      const collarMesh = makeMesh(`adder_key_collar_r${r + 1}_c${c + 1}`, collarGeo, matBrass);
      collarMesh.position.set(kx, 0.010 * S, kz);
      deckGroup.add(collarMesh);
    }
  }
  keyGeo.dispose();
  collarGeo.dispose();

  // Wide focal Total Bar at front of keyboard bed
  const totalBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(bedW * 0.54, 0.022 * S, 0.026 * S, 0.007 * S, 2, 2.4));
  const totalBar = markNamedPart(makeMesh('adder_total_bar', totalBarGeo, matKeyAccent));
  totalBar.position.set(-bedW * 0.08, 0.018 * S, bedD * 0.36);
  deckGroup.add(totalBar);
  totalBarGeo.dispose();

  // Secondary Clear Key beside Total Bar
  const clearKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(bedW * 0.22, 0.024 * S, 0.026 * S, 0.007 * S, 2, 2.4));
  const clearKey = makeMesh('adder_clear_key', clearKeyGeo, matBrass);
  clearKey.position.set(bedW * 0.31, 0.019 * S, bedD * 0.36);
  deckGroup.add(clearKey);
  clearKeyGeo.dispose();

  // 4. Illuminated Mechanical Odometer Register Window (Front of Hood)
  const regW = L.bodyW * 0.64;
  const regH = 0.056 * S;
  const regY = L.baseY + L.deckTopH + (L.hoodH - L.deckTopH) * 0.50;
  const regZ = (L.deckBackZ + L.hoodFrontZ) * 0.5 + 0.008 * S;
  const regBezelGeo = makeRecessedPanel(regW, regH, 0.028 * S, 0.009 * S, 0.018 * S, 0.004 * S, { upAxis: '+z' });
  const regBezel = markNamedPart(makeMesh('adder_register_bezel', regBezelGeo, matChrome));
  regBezel.position.set(-0.022 * S, regY, regZ);
  regBezel.rotation.x = -0.32;
  animGroup.add(regBezel);
  regBezelGeo.dispose();

  const regBackGeo = makeRoundedBox(regW - 0.020 * S, regH - 0.020 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const regBack = makeMesh('adder_register_backing', regBackGeo, matTrim);
  regBack.position.set(0, 0, -0.004 * S);
  regBezel.add(regBack);
  regBackGeo.dispose();

  mountSurfaceDecal('adder_register_digits', regBack, matRegisterDecal, [regW - 0.024 * S, regH - 0.024 * S], {
    face: '+z', surfaceOffset: 0.0042 * S, parent: regBezel
  });

  const regBacklightGeo = makeRoundedBox(regW - 0.032 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const regBacklight = makeMesh('adder_register_backlight', regBacklightGeo, matLamp, false);
  regBacklight.position.set(0, (regH - 0.022 * S) * 0.5, 0.002 * S);
  regBezel.add(regBacklight);
  regBacklightGeo.dispose();

  const regGlassGeo = makeRoundedBox(regW - 0.020 * S, regH - 0.020 * S, 0.004 * S, 0.002 * S, 1, 2.0);
  const regGlass = makeMesh('adder_register_glass', regGlassGeo, matGlass, false);
  regGlass.position.set(0, 0, 0.009 * S);
  regBezel.add(regGlass);
  regGlassGeo.dispose();

  // Status Indicator Jewel beside Register Window
  const rJewelBezel = 0.015 * S;
  const jewelBezelGeo = makeLatheProfile([
    [0, 0], [rJewelBezel, 0], [rJewelBezel * 0.88, 0.012 * S], [0, 0.012 * S]
  ], 12);
  const jewelBezel = makeMesh('adder_status_bezel', jewelBezelGeo, matBrass);
  jewelBezel.rotation.x = Math.PI * 0.5 - 0.32;
  jewelBezel.position.set(L.halfW - 0.056 * S, regY, regZ + 0.002 * S);
  animGroup.add(jewelBezel);
  jewelBezelGeo.dispose();

  const jewelLamp = markNamedPart(makeMesh('adder_status_lamp', new THREE.SphereGeometry(0.010 * S, 10, 8), matLamp, false));
  jewelLamp.position.set(L.halfW - 0.056 * S, regY + 0.002 * S, regZ + 0.010 * S);
  animGroup.add(jewelLamp);

  // 5. Rear Paper Tape Carriage & Platen Assembly (Conditional Structure Knob)
  if (hasPaperRoll) {
    const platenW = L.bodyW * 0.62;
    const platenY = L.topDeckY + 0.044 * S;
    const platenZ = L.hoodFrontZ - 0.046 * S;
    const rPlaten = 0.024 * S;

    const bracket2D = [
      [-0.036 * S, -0.012 * S], [0.032 * S, -0.012 * S],
      [0.024 * S, 0.058 * S], [-0.022 * S, 0.062 * S]
    ];
    const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracket2D, 0.016 * S, 0.004 * S, {
      axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    for (const sx of [-1, 1]) {
      const brk = makeMesh(`adder_platen_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matBrass);
      brk.position.set(sx * (platenW * 0.5 + 0.010 * S), L.topDeckY, platenZ);
      animGroup.add(brk);
    }
    bracketGeo.dispose();

    const platenGeo = makeLatheProfile([
      [0, -platenW * 0.5], [rPlaten, -platenW * 0.5],
      [rPlaten, platenW * 0.5], [0, platenW * 0.5]
    ], 16);
    const platenMesh = markNamedPart(makeMesh('adder_platen_roller', platenGeo, matRubber));
    platenMesh.rotation.z = Math.PI * 0.5;
    platenMesh.position.set(0, platenY, platenZ);
    animGroup.add(platenMesh);
    platenGeo.dispose();

    const axleGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, platenW + 0.095 * S, 10);
    const axleMesh = makeMesh('adder_platen_axle', axleGeo, matChrome);
    axleMesh.rotation.z = Math.PI * 0.5;
    axleMesh.position.set(0, platenY, platenZ);
    animGroup.add(axleMesh);
    axleGeo.dispose();

    const rKnob = 0.018 * S;
    const knobGeo = makeLatheProfile([
      [0, 0], [rKnob * 0.72, 0], [rKnob, 0.006 * S],
      [rKnob, 0.024 * S], [rKnob * 0.78, 0.028 * S], [0, 0.028 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      const kb = makeMesh(`adder_platen_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matTrim);
      kb.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      kb.position.set(sx * (platenW * 0.5 + 0.030 * S), platenY, platenZ);
      animGroup.add(kb);
    }
    knobGeo.dispose();

    // Chrome serrated tear bar in front of platen
    const tearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(platenW + 0.012 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.4));
    const tearBar = markNamedPart(makeMesh('adder_paper_tear_bar', tearBarGeo, matChrome));
    tearBar.position.set(0, platenY + 0.014 * S, platenZ + rPlaten + 0.008 * S);
    tearBar.rotation.x = 0.28;
    animGroup.add(tearBar);
    tearBarGeo.dispose();

    // Rear paper roll spool & cradle struts
    const spoolY = L.topDeckY + 0.068 * S;
    const spoolZ = L.hoodBackZ - 0.008 * S;
    const spoolW = platenW * 0.52;
    const rSpool = 0.044 * S;

    for (const sx of [-1, 1]) {
      const armX = sx * (spoolW * 0.5 + 0.012 * S);
      makeStrutBetween(`adder_spool_arm_${sx > 0 ? 'l' : 'r'}`,
        [armX, L.topDeckY - 0.010 * S, spoolZ + 0.036 * S],
        [armX, spoolY, spoolZ],
        [0.009 * S, 0.007 * S], matBrass, { parent: animGroup });
    }

    const spoolGeo = makeLatheProfile([
      [0, -spoolW * 0.5], [rSpool, -spoolW * 0.5],
      [rSpool, spoolW * 0.5], [0, spoolW * 0.5]
    ], 18);
    const spoolMesh = markNamedPart(makeMesh('adder_paper_spool', spoolGeo, matPaper));
    spoolMesh.rotation.z = Math.PI * 0.5;
    spoolMesh.position.set(0, spoolY, spoolZ);
    animGroup.add(spoolMesh);
    spoolGeo.dispose();

    const coreGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, spoolW + 0.036 * S, 10);
    const coreMesh = makeMesh('adder_spool_core', coreGeo, matTrim);
    coreMesh.rotation.z = Math.PI * 0.5;
    coreMesh.position.set(0, spoolY, spoolZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    // Curled printed receipt tape rising from the platen
    const tapeW = spoolW * 0.94;
    const tapeH = 0.135 * S;
    const tapeGeo = makeSubdividedSheet(tapeW, tapeH, 0.004 * S, {
      segX: 4, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 1.0,
      curveZ: 0.028 * S, slopeZ: -0.022 * S, centered: false
    });
    const tapeMesh = markNamedPart(makeMesh('adder_paper_tape', tapeGeo, matPaper));
    tapeMesh.position.set(0, platenY + 0.006 * S, platenZ + 0.008 * S);
    animGroup.add(tapeMesh);
    tapeGeo.dispose();

    mountSurfaceDecal('adder_tape_print', tapeMesh, matTapeDecal, [tapeW * 0.92, tapeH * 0.86], {
      face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });
  }

  // 6. Articulated Side Pull Crank Assembly (Zeroed Rest Pose `lever_pivot` on +X flank)
  const rHub = 0.034 * S;
  const hubBossGeo = makeLatheProfile([
    [0, -0.012 * S], [rHub, -0.012 * S], [rHub * 0.92, 0.016 * S],
    [rHub * 0.64, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const hubBoss = makeMesh('adder_crank_hub_boss', hubBossGeo, matChrome);
  hubBoss.rotation.z = -Math.PI * 0.5;
  hubBoss.position.set(L.halfW, L.crankY, L.crankZ);
  animGroup.add(hubBoss);
  hubBossGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.crankX, L.crankY, L.crankZ], {
    role: 'crank_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 85] },
    defaultOpenRatio: crankPull
  }));
  const crankOffset = makeOffsetGroup(leverPivot, 'crank_pull_offset', {
    rot: [crankPull * 1.15, 0, 0]
  });

  const crankCollarGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.026 * S, 12);
  const crankCollar = makeMesh('adder_crank_collar', crankCollarGeo, matBrass);
  crankCollar.rotation.z = -Math.PI * 0.5;
  crankCollar.position.set(0.012 * S, 0, 0);
  crankOffset.add(crankCollar);
  crankCollarGeo.dispose();

  const armPts = [
    [0.012 * S, 0, 0],
    [0.038 * S, 0.022 * S, -0.008 * S],
    [0.044 * S, 0.082 * S, -0.024 * S],
    [0.046 * S, 0.146 * S, -0.036 * S]
  ];
  const armGeo = makeTaperedTube(armPts, [0.012 * S, 0.011 * S, 0.010 * S, 0.011 * S], 14, 10, {
    profile: 'round', capEnds: true
  });
  const crankArm = markNamedPart(makeMesh('adder_crank_arm', armGeo, matChrome));
  crankOffset.add(crankArm);
  armGeo.dispose();

  const rGrip = 0.019 * S;
  const gripLen = 0.072 * S;
  const gripGeo = makeLatheProfile([
    [0, 0], [rGrip * 0.62, 0], [rGrip * 0.92, gripLen * 0.22],
    [rGrip, gripLen * 0.62], [rGrip * 0.86, gripLen * 0.90],
    [rGrip * 0.55, gripLen], [0, gripLen]
  ], 14);
  const crankGrip = markNamedPart(makeMesh('adder_crank_grip', gripGeo, matKeyAccent));
  crankGrip.rotation.z = -Math.PI * 0.5;
  crankGrip.position.set(0.040 * S, 0.146 * S, -0.036 * S);
  crankOffset.add(crankGrip);
  gripGeo.dispose();

  const gripCap = makeMesh('adder_crank_grip_cap', new THREE.SphereGeometry(0.011 * S, 10, 8), matBrass);
  gripCap.position.set(0.040 * S + gripLen, 0.146 * S, -0.036 * S);
  crankOffset.add(gripCap);

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topDeckY, L.hoodFrontZ - 0.045 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.topDeckY + 0.055 * S, L.hoodBackZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', crankOffset, [0.040 * S + gripLen * 0.5, 0.146 * S, -0.036 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_adder_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(crankOffset, {
    name: 'col_adder_crank',
    type: 'capsule',
    parentNode: crankOffset,
    axis: 'y',
    layer: 'mechanism'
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