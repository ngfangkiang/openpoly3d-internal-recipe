// Asset: adding_machine_vintage | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Vintage 1950s mechanical adding machine with sloped dish-keybed, recessed odometer register,
// articulated right-side pull crank (hinge_mechanism), and optional rear paper-tape printer carriage.

export const meta = {
  id: 'adding_machine_vintage',
  name: 'Vintage Mechanical Adding Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'pull_crank', 'mechanical_printer', 'customizable_colorway'],
  sceneTags: ['retro', 'vintage', 'adding_machine', 'calculator', 'office', 'mechanical', 'accounting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of the upper printer hood for stacking a notepad, coin tray, or small desk prop',
    interior_socket: 'Paper feed slot bay for receipt strips or status VFX signifiers',
    slot_1: 'Right-side crank grip handle interaction anchor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sage_enamel',
      options: ['sage_enamel', 'classic_noir', 'cream_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.30,
      max: 0.44,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sage Enamel Classic',
      values: { colorway: 'sage_enamel', accentColor: '', bodyWidth: 0.36, hasPaperRoll: true, crankPull: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Noir Desk Unit',
      values: { colorway: 'classic_noir', accentColor: '', bodyWidth: 0.30, hasPaperRoll: false, crankPull: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Brass Ledger Machine',
      values: { colorway: 'cream_brass', accentColor: '', bodyWidth: 0.44, hasPaperRoll: true, crankPull: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Late-Night Audit Session',
      values: { colorway: 'classic_noir', accentColor: '#FF9E2C', bodyWidth: 0.38, hasPaperRoll: true, crankPull: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Cream Non-Printer',
      values: { colorway: 'cream_brass', accentColor: '#00E5FF', bodyWidth: 0.40, hasPaperRoll: false, crankPull: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_mechanical_typewriter',
    'rotary_desk_telephone',
    'bankers_green_desk_lamp',
    'accounting_ledger_book'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sage_enamel', 'classic_noir', 'cream_brass'], 'sage_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.30, 0.44, 0.36);
  const hasPaperRoll = options.hasPaperRoll !== undefined ? Boolean(options.hasPaperRoll) : true;
  const crankPull = clamp(options.crankPull, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasPaperRoll, crankPull, nightMode, scale: scaleVal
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
    sage_enamel: {
      body: '#6E8B7A', plinth: '#343A42', trim: '#C6D0DA', brass: '#D4A24C',
      keyNum: '#F5EEDB', keyFn: '#C93B4B', keySub: '#D4A24C', grip: '#4A3122',
      rubber: '#282C32', paper: '#F7F1E1', core: '#9C734B', pilot: '#FF9E2C'
    },
    classic_noir: {
      body: '#363C45', plinth: '#22262C', trim: '#D0DAE4', brass: '#D4A24C',
      keyNum: '#EFE6D2', keyFn: '#D64550', keySub: '#3B8C5A', grip: '#2C231E',
      rubber: '#1E2126', paper: '#F5EFE2', core: '#8B623D', pilot: '#00E5FF'
    },
    cream_brass: {
      body: '#E6DCC6', plinth: '#4A3B31', trim: '#D8A84E', brass: '#B88432',
      keyNum: '#48524C', keyFn: '#C84B31', keySub: '#2F6FD6', grip: '#5A3A22',
      rubber: '#2C2623', paper: '#FAF5E8', core: '#9C734B', pilot: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sage_enamel;
  const pilotHex = resolveHex(accentColor, pal.pilot);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyD = 0.42 * S;
  const footH = 0.022 * S;
  const plinthH = 0.044 * S;
  const plinthTopY = footH + plinthH;
  const frontDeckZ = bodyD * 0.44;
  const frontDeckY = plinthTopY + 0.056 * S;
  const backDeckZ = -bodyD * 0.03;
  const backDeckY = plinthTopY + 0.146 * S;
  const hoodTopY = plinthTopY + 0.204 * S;
  const hoodFrontZ = -bodyD * 0.07;
  const hoodRearZ = -bodyD * 0.45;
  const slopeDz = frontDeckZ - backDeckZ;
  const slopeDy = backDeckY - frontDeckY;
  const slopeLen = Math.hypot(slopeDz, slopeDy);
  const slopeRad = Math.atan2(slopeDy, slopeDz);
  const keybedW = bodyW * 0.80;
  const keybedD = slopeLen * 0.84;
  const crankX = bodyW * 0.5 + 0.008 * S;
  const crankY = plinthTopY + 0.105 * S;
  const crankZ = -bodyD * 0.06;
  const rFoot = 0.024 * S;
  const rRoll = 0.046 * S;
  const rPlaten = 0.022 * S;
  const rKnob = 0.024 * S;
  const rGrip = 0.019 * S;
  const rLamp = 0.011 * S;
  const rBolt = 0.008 * S;

  const L = strictLayout({
    S, bodyW, bodyD, footH, plinthH, plinthTopY,
    frontDeckZ, frontDeckY, backDeckZ, backDeckY,
    hoodTopY, hoodFrontZ, hoodRearZ,
    slopeDz, slopeDy, slopeLen, slopeRad,
    keybedW, keybedD, crankX, crankY, crankZ,
    rFoot, rRoll, rPlaten, rKnob, rGrip, rLamp, rBolt,
    hasPaperRoll
  });

  const matBody = makeMat('mat_add_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matPlinth = makeMat('mat_add_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.62, metalness: 0.18,
    microTexture: true, microKind: 'metal'
  });
  const matChrome = makeMat('mat_add_chrome', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_add_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matKeyNum = makeMat('mat_add_key_num', 'secondary_trim', {
    color: pal.keyNum, roughness: 0.36, metalness: 0.04
  });
  const matKeyFn = makeMat('mat_add_key_fn', 'cloth_accent', {
    color: pal.keyFn, roughness: 0.38, metalness: 0.04
  });
  const matKeySub = makeMat('mat_add_key_sub', 'cloth_accent', {
    color: pal.keySub, roughness: 0.36, metalness: 0.08
  });
  const matGrip = makeMat('mat_add_grip', 'wood_natural', {
    color: pal.grip, roughness: 0.52, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matRubber = makeMat('mat_add_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_add_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.84, metalness: 0.0
  });
  const matCore = makeMat('mat_add_core', 'wood_natural', {
    color: pal.core, roughness: 0.82, metalness: 0.0
  });
  const matGlass = makeMat('mat_add_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false
  });
  const matPilot = makeMat('mat_add_pilot', 'emissive_core', {
    color: pilotHex, roughness: 0.12, metalness: 0.14,
    emissive: pilotHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: pilotHex, dayEmissiveIntensity: 0.16,
    nightEmissive: pilotHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplay = makeCanvasDecal('mat_add_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14171C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E7885';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    const digits = ['0', '0', '4', '8', '2', '5', '0'];
    const padX = 24;
    const cellW = (w - padX * 2) / digits.length;
    for (let i = 0; i < digits.length; i++) {
      const cx = padX + i * cellW;
      ctx2d.fillStyle = i >= 5 ? '#2B1F1F' : '#1E232B';
      ctx2d.fillRect(cx + 4, 14, cellW - 8, h - 28);
      ctx2d.strokeStyle = '#3B424D';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(cx + 4, 14, cellW - 8, h - 28);
      ctx2d.fillStyle = i >= 5 ? '#FFB48A' : '#F6F2E4';
      ctx2d.font = 'bold 58px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(digits[i], cx + cellW * 0.5, h * 0.52, cellW - 14);
    }
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(padX + 5 * cellW, h - 20, 6, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512, height: 128, roughness: 0.28, metalness: 0.08,
    transparent: false,
    emissive: '#FFE4B0', emissiveIntensity: nightMode ? 0.65 : 0.04,
    dayEmissive: '#FFE4B0', dayEmissiveIntensity: 0.04,
    nightEmissive: '#FFE4B0', nightEmissiveIntensity: 0.65
  });

  const matBrandDecal = makeCanvasDecal('mat_add_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2E8D0';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ADDO-MATIC 54', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });

  const matSerialDecal = makeCanvasDecal('mat_add_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B8893A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2D2418';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1D1812';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL 54-B', w * 0.5, h * 0.36, w - 28);
    ctx2d.font = '20px monospace';
    ctx2d.fillText('SER. NO. 19548', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.45 });

  const matReceiptDecal = makeCanvasDecal('mat_add_receipt_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF5E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(16, 0);
    ctx2d.lineTo(16, h);
    ctx2d.moveTo(w - 16, 0);
    ctx2d.lineTo(w - 16, h);
    ctx2d.stroke();
    const lines = ['  124.50 +', '   85.00 +', '  273.00 +', '----------', '  482.50 T'];
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < lines.length; i++) {
      ctx2d.fillStyle = i === lines.length - 1 ? '#B8323A' : '#2A3038';
      ctx2d.fillText(lines[i], w - 26, 40 + i * 44, w - 52);
    }
  }, { width: 256, height: 256, roughness: 0.84, metalness: 0.0, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sage_enamel;
    const pHex = rHex(applied.accentColor, p.pilot);
    if (matByName.mat_add_body) matByName.mat_add_body.color.set(p.body);
    if (matByName.mat_add_plinth) matByName.mat_add_plinth.color.set(p.plinth);
    if (matByName.mat_add_chrome) matByName.mat_add_chrome.color.set(p.trim);
    if (matByName.mat_add_brass) matByName.mat_add_brass.color.set(p.brass);
    if (matByName.mat_add_key_num) matByName.mat_add_key_num.color.set(p.keyNum);
    if (matByName.mat_add_key_fn) matByName.mat_add_key_fn.color.set(p.keyFn);
    if (matByName.mat_add_key_sub) matByName.mat_add_key_sub.color.set(p.keySub);
    if (matByName.mat_add_grip) matByName.mat_add_grip.color.set(p.grip);
    if (matByName.mat_add_rubber) matByName.mat_add_rubber.color.set(p.rubber);
    if (matByName.mat_add_paper) matByName.mat_add_paper.color.set(p.paper);
    if (matByName.mat_add_pilot) {
      matByName.mat_add_pilot.color.set(pHex);
      setDayEmissive(matByName.mat_add_pilot, pHex, 0.16);
      setNightEmissive(matByName.mat_add_pilot, pHex, 1.45);
    }
    if (matByName.mat_add_display_decal) {
      setDayEmissive(matByName.mat_add_display_decal, '#FFE4B0', 0.04);
      setNightEmissive(matByName.mat_add_display_decal, '#FFE4B0', 0.65);
    }
  });

  // 1. Primary Base: 4 Rubber Feet + Stepped Cast-Iron Plinth
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.45],
    [L.rFoot * 0.78, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`machine_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.036 * S), 0, sz * (L.bodyD * 0.5 - 0.038 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW + 0.016 * S, L.plinthH, L.bodyD + 0.014 * S, 0.012 * S,
    { segments: 2, smoothness: 2.35, taper: 0.96 }
  ));
  const plinthMesh = markNamedPart(makeMesh('chassis_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Primary Enamel Sculpted Chassis Body (Side Profile Extruded Along X)
  const chassisProfile = [
    [-L.bodyD * 0.47, L.plinthTopY - 0.010 * S],
    [L.bodyD * 0.47, L.plinthTopY - 0.010 * S],
    [L.bodyD * 0.47, L.frontDeckY - 0.004 * S],
    [L.frontDeckZ, L.frontDeckY],
    [L.backDeckZ, L.backDeckY],
    [L.hoodFrontZ, L.hoodTopY - 0.006 * S],
    [L.hoodRearZ, L.hoodTopY],
    [-L.bodyD * 0.47, L.plinthTopY + 0.135 * S]
  ];
  const chassisGeo = makeBeveledExtrude(chassisProfile, L.bodyW - 0.024 * S, 0.014 * S, {
    axis: 'x', cornerRadius: 0.016 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
  });
  const chassisMesh = markNamedPart(makeMesh('chassis_body', chassisGeo, matBody));
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Side Chrome Trim Strips + Corner Rivet Bolts
  const trimStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.012 * S, L.bodyD * 0.78, 0.003 * S, 1, 2.4));
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`chassis_trim_${sx > 0 ? 'l' : 'r'}`, trimStripGeo, matChrome);
    strip.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), L.plinthTopY + 0.024 * S, 0);
    animGroup.add(strip);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`chassis_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.bodyW * 0.5 - 0.002 * S), L.plinthTopY + 0.052 * S, sz * (L.bodyD * 0.36));
      animGroup.add(bolt);
    }
  }
  trimStripGeo.dispose();
  boltGeo.dispose();

  // Front Brand Nameplate Decal
  const frontNoseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.56, 0.030 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  const frontNosePlate = markNamedPart(makeMesh('front_brand_plate', frontNoseGeo, matChrome));
  frontNosePlate.position.set(0, L.plinthTopY + 0.025 * S, L.bodyD * 0.47 + 0.006 * S);
  animGroup.add(frontNosePlate);
  frontNoseGeo.dispose();

  mountSurfaceDecal('front_brand_decal', frontNosePlate, matBrandDecal, [L.bodyW * 0.50, 0.024 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // 3. Sloped Recessed Keybed & 15 Chunky Retro Dish Keys
  const keybedGroup = markNamedPart(makeGroup('keybed_assembly'));
  keybedGroup.position.set(0, (L.frontDeckY + L.backDeckY) * 0.5, (L.frontDeckZ + L.backDeckZ) * 0.5);
  keybedGroup.rotation.x = L.slopeRad;
  animGroup.add(keybedGroup);

  const keywellGeo = makeRecessedPanel(L.keybedW, 0.024 * S, L.keybedD, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' });
  const keywellMesh = makeMesh('keybed_recess_tray', keywellGeo, matPlinth);
  keywellMesh.position.set(0, -0.004 * S, 0);
  keybedGroup.add(keywellMesh);
  keywellGeo.dispose();

  const keyCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.030 * S, 0.007 * S, {
    segments: 2, smoothness: 2.2, taper: 0.86
  }));
  const keyStemGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.020 * S, 8);
  const keyColOffsets = [-0.33, -0.11, 0.11];
  const keyRowOffsets = [-0.34, -0.11, 0.12, 0.35];

  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 3; col++) {
      const idx = row * 3 + col + 1;
      const kx = keyColOffsets[col] * (L.keybedW - 0.032 * S);
      const kz = keyRowOffsets[row] * (L.keybedD - 0.032 * S);
      const stepY = 0.015 * S + (3 - row) * 0.0035 * S;

      const cap = makeMesh(`key_num_${idx}`, keyCapGeo, matKeyNum);
      cap.position.set(kx, stepY, kz);
      keybedGroup.add(cap);

      const stem = makeMesh(`key_stem_${idx}`, keyStemGeo, matChrome, false);
      stem.position.set(kx, stepY - 0.014 * S, kz);
      keybedGroup.add(stem);
    }
  }
  keyCapGeo.dispose();

  // Right-Column Function Keys (Clear Red, Subtotal Brass, Tall Plus/Total Bar)
  const fnX = 0.34 * (L.keybedW - 0.032 * S);
  const fnKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.020 * S, 0.030 * S, 0.007 * S, {
    segments: 2, smoothness: 2.2, taper: 0.88
  }));
  const clearKey = markNamedPart(makeMesh('key_fn_clear', fnKeyGeo, matKeyFn));
  clearKey.position.set(fnX, 0.024 * S, keyRowOffsets[0] * (L.keybedD - 0.032 * S));
  keybedGroup.add(clearKey);

  const subKey = markNamedPart(makeMesh('key_fn_subtotal', fnKeyGeo, matKeySub));
  subKey.position.set(fnX, 0.021 * S, keyRowOffsets[1] * (L.keybedD - 0.032 * S));
  keybedGroup.add(subKey);
  fnKeyGeo.dispose();

  const totalBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.072 * S, 0.008 * S, {
    segments: 2, smoothness: 2.2, taper: 0.88
  }));
  const totalBar = markNamedPart(makeMesh('key_fn_total', totalBarGeo, matKeyFn));
  totalBar.position.set(fnX, 0.018 * S, (keyRowOffsets[2] + keyRowOffsets[3]) * 0.5 * (L.keybedD - 0.032 * S));
  keybedGroup.add(totalBar);
  totalBarGeo.dispose();
  keyStemGeo.dispose();

  // 4. Upper Register Display Window & Asymmetric Pilot Lamp
  const regW = L.bodyW * 0.62;
  const regH = 0.044 * S;
  const regBezelGeo = makeRecessedPanel(regW, regH, 0.024 * S, 0.007 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' });
  const regBezel = markNamedPart(makeMesh('register_window_bezel', regBezelGeo, matChrome));
  regBezel.position.set(-L.bodyW * 0.05, L.hoodTopY - 0.028 * S, L.hoodFrontZ + 0.014 * S);
  regBezel.rotation.x = -0.32;
  animGroup.add(regBezel);
  regBezelGeo.dispose();

  mountSurfaceDecal('register_odometer_decal', regBezel, matDisplay, [regW - 0.016 * S, regH - 0.016 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.008 * S, surfaceOffset: 0.002 * S, parent: animGroup
  });

  const regGlassGeo = makeRoundedBox(regW - 0.014 * S, regH - 0.014 * S, 0.004 * S, 0.0015 * S, 1, 2.2);
  const regGlass = makeMesh('register_glass_lens', regGlassGeo, matGlass, false);
  regGlass.position.set(-L.bodyW * 0.05, L.hoodTopY - 0.026 * S, L.hoodFrontZ + 0.023 * S);
  regGlass.rotation.x = -0.32;
  animGroup.add(regGlass);
  regGlassGeo.dispose();

  // Asymmetric Pilot Lamp (Upper-Right of Brow)
  const lampBezelGeo = makeLatheProfile([
    [0, 0], [L.rLamp * 1.45, 0], [L.rLamp * 1.35, 0.010 * S],
    [L.rLamp * 1.0, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const lampBezel = makeMesh('pilot_lamp_bezel', lampBezelGeo, matBrass);
  lampBezel.position.set(L.bodyW * 0.34, L.hoodTopY - 0.022 * S, L.hoodFrontZ + 0.012 * S);
  lampBezel.rotation.x = Math.PI * 0.5 - 0.32;
  animGroup.add(lampBezel);
  lampBezelGeo.dispose();

  const lampLensGeo = new THREE.SphereGeometry(L.rLamp, 12, 8);
  const lampLens = markNamedPart(makeMesh('pilot_lamp_lens', lampLensGeo, matPilot, false));
  lampLens.position.set(L.bodyW * 0.34, L.hoodTopY - 0.020 * S, L.hoodFrontZ + 0.022 * S);
  animGroup.add(lampLens);
  lampLensGeo.dispose();

  // 5. Articulated Right-Side Pull Crank (hinge_mechanism)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.crankX, L.crankY, L.crankZ], {
    role: 'crank_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 85] },
    defaultOpenRatio: crankPull
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [crankPull * 1.25, 0, 0] });

  const hubGeo = makeLatheProfile([
    [0, -0.022 * S], [0.026 * S, -0.022 * S], [0.026 * S, 0.010 * S],
    [0.018 * S, 0.020 * S], [0, 0.020 * S]
  ], 14);
  const hubMesh = markNamedPart(makeMesh('crank_hub_boss', hubGeo, matChrome));
  hubMesh.rotation.z = -Math.PI * 0.5;
  leverOffset.add(hubMesh);
  hubGeo.dispose();

  const crankArmGeo = makeTaperedTube([
    [0.010 * S, 0, 0],
    [0.026 * S, 0.045 * S, -0.008 * S],
    [0.034 * S, 0.105 * S, -0.012 * S],
    [0.036 * S, 0.148 * S, 0.004 * S]
  ], [0.012 * S, 0.010 * S, 0.009 * S, 0.009 * S], 14, 8, { profile: 'd_trim', aspect: 1.35 });
  const crankArm = markNamedPart(makeMesh('crank_lever_arm', crankArmGeo, matChrome));
  leverOffset.add(crankArm);
  crankArmGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [L.rGrip * 0.72, 0], [L.rGrip * 1.0, 0.018 * S],
    [L.rGrip * 0.92, 0.046 * S], [L.rGrip * 1.08, 0.070 * S],
    [L.rGrip * 0.78, 0.082 * S], [0, 0.084 * S]
  ], 14);
  const gripMesh = markNamedPart(makeMesh('crank_handle_grip', gripGeo, matGrip));
  gripMesh.rotation.z = -Math.PI * 0.5;
  gripMesh.position.set(0.032 * S, 0.148 * S, 0.004 * S);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  const gripCapGeo = new THREE.SphereGeometry(L.rGrip * 0.65, 10, 8);
  const gripCap = makeMesh('crank_handle_cap', gripCapGeo, matBrass);
  gripCap.position.set(0.114 * S, 0.148 * S, 0.004 * S);
  leverOffset.add(gripCap);
  gripCapGeo.dispose();

  // 6. Optional Rear Paper Roll & Printer Carriage (Structure Knob)
  const carriageCenterZ = (L.hoodFrontZ + L.hoodRearZ) * 0.52;
  if (L.hasPaperRoll) {
    const platenW = L.bodyW * 0.68;
    const platenY = L.hoodTopY + 0.022 * S;
    const platenZ = L.hoodFrontZ - 0.048 * S;

    const platenGeo = makeLatheProfile([
      [0, -platenW * 0.5], [L.rPlaten, -platenW * 0.5],
      [L.rPlaten, platenW * 0.5], [0, platenW * 0.5]
    ], 16);
    const platenMesh = markNamedPart(makeMesh('printer_platen_roller', platenGeo, matRubber));
    platenMesh.rotation.z = -Math.PI * 0.5;
    platenMesh.position.set(0, platenY, platenZ);
    animGroup.add(platenMesh);
    platenGeo.dispose();

    const shaftGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, L.bodyW * 0.92, 10);
    const shaftMesh = makeMesh('printer_platen_shaft', shaftGeo, matChrome);
    shaftMesh.rotation.z = -Math.PI * 0.5;
    shaftMesh.position.set(0, platenY, platenZ);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const knobGeo = makeLatheProfile([
      [0, 0], [L.rKnob * 0.75, 0], [L.rKnob, 0.008 * S],
      [L.rKnob, 0.022 * S], [L.rKnob * 0.72, 0.028 * S], [0, 0.028 * S]
    ], 14);
    for (const sx of [-1, 1]) {
      const knob = makeMesh(`platen_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matPlinth);
      knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      knob.position.set(sx * (L.bodyW * 0.44), platenY, platenZ);
      animGroup.add(knob);
    }
    knobGeo.dispose();

    // Twin Paper Roll Cradle Brackets
    const rollW = L.bodyW * 0.34;
    const rollY = L.hoodTopY + 0.062 * S;
    const rollZ = L.hoodRearZ + 0.045 * S;
    const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.028 * S, -0.014 * S], [0.026 * S, -0.014 * S],
      [0.016 * S, 0.072 * S], [-0.016 * S, 0.072 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
      const br = makeMesh(`paper_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matChrome);
      br.position.set(sx * (rollW * 0.5 + 0.009 * S), L.hoodTopY + 0.002 * S, rollZ);
      animGroup.add(br);
    }
    bracketGeo.dispose();

    // Paper Roll + Inner Cardboard Core
    const rollGeo = makeLatheProfile([
      [0, -rollW * 0.5], [L.rRoll, -rollW * 0.5],
      [L.rRoll, rollW * 0.5], [0, rollW * 0.5]
    ], 20);
    const rollMesh = markNamedPart(makeMesh('paper_tape_roll', rollGeo, matPaper));
    rollMesh.rotation.z = -Math.PI * 0.5;
    rollMesh.position.set(0, rollY, rollZ);
    animGroup.add(rollMesh);
    rollGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, -rollW * 0.52], [L.rRoll * 0.32, -rollW * 0.52],
      [L.rRoll * 0.32, rollW * 0.52], [0, rollW * 0.52]
    ], 12);
    const coreMesh = makeMesh('paper_roll_core', coreGeo, matCore);
    coreMesh.rotation.z = -Math.PI * 0.5;
    coreMesh.position.set(0, rollY, rollZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    // Serrated Tear Bar & Printed Receipt Tape Strip
    const tearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(rollW + 0.036 * S, 0.008 * S, 0.018 * S, 0.002 * S, 1, 2.2));
    const tearBar = markNamedPart(makeMesh('printer_tear_bar', tearBarGeo, matBrass));
    tearBar.position.set(0, platenY + L.rPlaten + 0.006 * S, platenZ + 0.014 * S);
    animGroup.add(tearBar);
    tearBarGeo.dispose();

    const receiptGeo = makeSubdividedSheet(rollW * 0.94, 0.115 * S, 0.0025 * S, {
      segX: 4, segY: 8, curveZ: 0.024 * S, centered: false
    });
    const receiptMesh = markNamedPart(makeMesh('printed_receipt_strip', receiptGeo, matReceiptDecal));
    receiptMesh.position.set(0, platenY + L.rPlaten + 0.004 * S, platenZ + 0.006 * S);
    receiptMesh.rotation.x = 0.22;
    animGroup.add(receiptMesh);
    receiptGeo.dispose();
  } else {
    // Sleek Flush Carriage Cover Plate when Paper Roll is disabled
    const coverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, 0.016 * S, L.bodyD * 0.26, 0.006 * S, 1, 2.4));
    const coverMesh = markNamedPart(makeMesh('carriage_flush_cover', coverGeo, matPlinth));
    coverMesh.position.set(0, L.hoodTopY + 0.004 * S, carriageCenterZ);
    animGroup.add(coverMesh);
    coverGeo.dispose();
  }

  // 7. Back-3/4 Polish: Rear Louvered Vent, Serial Plate & Calibration Knob
  const ventW = L.bodyW * 0.62;
  const ventH = 0.058 * S;
  const rearVentGeo = makeRecessedPanel(ventW, ventH, 0.018 * S, 0.008 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('rear_service_vent', rearVentGeo, matPlinth));
  rearVent.position.set(0, L.plinthTopY + 0.072 * S, -L.bodyD * 0.47 - 0.003 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(ventW - 0.022 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  for (const [li, ly] of [-0.014, 0, 0.014].entries()) {
    const louver = makeMesh(`rear_vent_louver_${li + 1}`, louverGeo, matChrome);
    louver.position.set(0, L.plinthTopY + 0.072 * S + ly * S, -L.bodyD * 0.47 - 0.006 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const serialPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.40, 0.032 * S, 0.010 * S, 0.003 * S, 1, 2.2));
  const serialPlate = makeMesh('rear_serial_plate', serialPlateGeo, matBrass);
  serialPlate.position.set(L.bodyW * 0.14, L.plinthTopY + 0.132 * S, -L.bodyD * 0.465 - 0.003 * S);
  animGroup.add(serialPlate);
  serialPlateGeo.dispose();

  mountSurfaceDecal('rear_serial_decal', serialPlate, matSerialDecal, [L.bodyW * 0.36, 0.026 * S], {
    face: '-z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const calKnobGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.016 * S, 0.010 * S],
    [0.012 * S, 0.018 * S], [0, 0.018 * S]
  ], 12);
  const calKnob = makeMesh('rear_calibration_knob', calKnobGeo, matBrass);
  calKnob.rotation.x = -Math.PI * 0.5;
  calKnob.position.set(-L.bodyW * 0.28, L.plinthTopY + 0.132 * S, -L.bodyD * 0.465);
  animGroup.add(calKnob);
  calKnobGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.hoodTopY + (L.hasPaperRoll ? 0.112 * S : 0.014 * S), carriageCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.hoodTopY + 0.032 * S, L.hoodFrontZ - 0.042 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', leverOffset, [0.074 * S, 0.148 * S, 0.004 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_adding_machine_body',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}