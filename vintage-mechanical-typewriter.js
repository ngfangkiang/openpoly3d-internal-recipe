// Asset: vintage_mechanical_typewriter | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'vintage_mechanical_typewriter',
  name: 'Vintage Mechanical Typewriter',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'interactive_mechanism', 'openable_container', 'customizable_colorway'],
  sceneTags: ['typewriter', 'retro', 'vintage', 'desk', 'mechanical', 'writing', 'office', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hinged ribbon bay for spare ink spools or miniature props',
    top_stack: 'Top center of the hinged ribbon hood for lightweight desk notes or trinkets',
    slot_1: 'Carriage paper feed slot for custom sheets or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_enamel',
      options: ['mint_enamel', 'noir_gloss', 'crimson_reporter']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    carriageWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.50,
      min: 0.42,
      max: 0.62,
      step: 0.02
    },
    hasPaperSheet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      label: 'Mint Enamel Classic',
      values: { colorway: 'mint_enamel', accentColor: '', carriageWidth: 0.50, hasPaperSheet: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Noir Portable',
      values: { colorway: 'noir_gloss', accentColor: '', carriageWidth: 0.42, hasPaperSheet: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide-Carriage Reporter',
      values: { colorway: 'crimson_reporter', accentColor: '', carriageWidth: 0.62, hasPaperSheet: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Noir Desk',
      values: { colorway: 'noir_gloss', accentColor: '#FF9E2C', carriageWidth: 0.52, hasPaperSheet: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Hood Service View',
      values: { colorway: 'crimson_reporter', accentColor: '#00E5FF', carriageWidth: 0.56, hasPaperSheet: false, openAmount: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_bankers_desk_lamp',
    'rotary_dial_telephone',
    'brass_inkwell_and_quill',
    'retro_cassette_tape_recorder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_enamel', 'noir_gloss', 'crimson_reporter'], 'mint_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const carriageWidth = clamp(options.carriageWidth, 0.42, 0.62, 0.50);
  const hasPaperSheet = options.hasPaperSheet !== undefined ? Boolean(options.hasPaperSheet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, carriageWidth, hasPaperSheet, openAmount, nightMode, scale: scaleVal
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
    mint_enamel:      { body: '#6FB8A6', chassis: '#2F363C', chrome: '#C6D1DC', brass: '#D4A24C', keycap: '#FFF5E1', rubber: '#262A30', jewel: '#FF9E2C', ribbonRed: '#C93B4B' },
    noir_gloss:       { body: '#2B3038', chassis: '#1E2228', chrome: '#C2CDD8', brass: '#D8A64E', keycap: '#F5EAD6', rubber: '#1F2227', jewel: '#00E5FF', ribbonRed: '#B83442' },
    crimson_reporter: { body: '#B83B48', chassis: '#2E2B30', chrome: '#CAD4DE', brass: '#DFB054', keycap: '#FFF7E8', rubber: '#27292E', jewel: '#FF9E2C', ribbonRed: '#D94452' }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_enamel;
  const jewelHex = resolveHex(accentColor, pal.jewel);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const carriageW = carriageWidth * S;
  const bodyW = clamp(carriageWidth * 0.84, 0.36, 0.50) * S;
  const bodyD = 0.39 * S;
  const footH = 0.022 * S;
  const baseH = 0.088 * S;
  const upperH = 0.082 * S;
  const upperD = 0.21 * S;
  const upperZ = -0.068 * S;
  const deckTopY = footH + baseH;
  const upperTopY = deckTopY + upperH;
  const lidW = bodyW * 0.84;
  const lidD = 0.118 * S;
  const lidH = 0.028 * S;
  const lidHingeY = upperTopY;
  const lidHingeZ = upperZ - 0.008 * S;
  const carriageY = upperTopY + 0.026 * S;
  const carriageZ = upperZ - upperD * 0.5 + 0.028 * S;
  const rPlaten = 0.032 * S;
  const rKnob = 0.026 * S;
  const rFoot = 0.024 * S;
  const rKey = 0.0145 * S;
  const rSpool = 0.038 * S;
  const rBell = 0.024 * S;
  const rJewel = 0.011 * S;

  const L = strictLayout({
    S, smooth, carriageW, bodyW, bodyD, footH, baseH, upperH, upperD, upperZ,
    deckTopY, upperTopY, lidW, lidD, lidH, lidHingeY, lidHingeZ,
    carriageY, carriageZ, rPlaten, rKnob, rFoot, rKey, rSpool, rBell, rJewel
  });

  const matBody = makeMat('mat_tw_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.08,
    clearcoat: 0.55, clearcoatRoughness: 0.18,
    aoMode: 'warm', weathering: 'subtle'
  });
  const matChassis = makeMat('mat_tw_chassis', 'secondary_trim', {
    color: pal.chassis, roughness: 0.78, metalness: 0.12,
    microTexture: true, microKind: 'panel_lines'
  });
  const matChrome = makeMat('mat_tw_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_tw_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_tw_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matKeycap = makeMat('mat_tw_keycap', 'secondary_trim', {
    color: pal.keycap, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
  });
  const matPaper = makeMat('mat_tw_paper', 'cloth_accent', {
    color: '#FAF3E3', roughness: 0.88, metalness: 0.0, aoMode: 'warm'
  });
  const matRibbon = makeMat('mat_tw_ribbon', 'cloth_accent', {
    color: pal.ribbonRed, roughness: 0.84, metalness: 0.02
  });
  const matJewel = makeMat('mat_tw_jewel', 'emissive_core', {
    color: jewelHex, roughness: 0.12, metalness: 0.15,
    emissive: jewelHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: jewelHex, dayEmissiveIntensity: 0.18,
    nightEmissive: jewelHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_enamel;
    const jHex = rHex(applied.accentColor, p.jewel);
    if (matByName.mat_tw_body) matByName.mat_tw_body.color.set(p.body);
    if (matByName.mat_tw_chassis) matByName.mat_tw_chassis.color.set(p.chassis);
    if (matByName.mat_tw_chrome) matByName.mat_tw_chrome.color.set(p.chrome);
    if (matByName.mat_tw_brass) matByName.mat_tw_brass.color.set(p.brass);
    if (matByName.mat_tw_keycap) matByName.mat_tw_keycap.color.set(p.keycap);
    if (matByName.mat_tw_rubber) matByName.mat_tw_rubber.color.set(p.rubber);
    if (matByName.mat_tw_ribbon) matByName.mat_tw_ribbon.color.set(p.ribbonRed);
    if (matByName.mat_tw_jewel) {
      matByName.mat_tw_jewel.color.set(jHex);
      setDayEmissive(matByName.mat_tw_jewel, jHex, 0.18);
      setNightEmissive(matByName.mat_tw_jewel, jHex, 1.35);
    }
  });

  // 1. Primary Lower Chassis & 4 Rubber Feet
  const baseGeo = makeRoundedBox(L.bodyW, L.baseH, L.bodyD, 0.022 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.96, taperAnchor: 'bottom'
  });
  const baseMesh = markNamedPart(makeMesh('tw_lower_chassis', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.55],
    [L.rFoot * 0.80, L.footH], [0, L.footH]
  ], 12);
  const footCollarGeo = new THREE.CylinderGeometry(L.rFoot * 0.88, L.rFoot * 0.92, 0.008 * S, 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tw_foot_${fTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.048 * S), 0, sz * (L.bodyD * 0.5 - 0.048 * S));
      animGroup.add(foot);
      const collar = makeMesh(`tw_foot_collar_${fTag}`, footCollarGeo, matChrome);
      collar.position.set(sx * (L.bodyW * 0.5 - 0.048 * S), L.footH + 0.002 * S, sz * (L.bodyD * 0.5 - 0.048 * S));
      animGroup.add(collar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  // Front Recessed Keyboard Well & Sculpted Side Cheeks
  const keyWellW = L.bodyW * 0.86;
  const keyWellD = 0.168 * S;
  const keyWellH = 0.036 * S;
  const keyWellZ = L.bodyD * 0.5 - keyWellD * 0.5 - 0.016 * S;
  const keyWellGeo = makeRecessedPanel(keyWellW, keyWellH, keyWellD, 0.014 * S, 0.020 * S, 0.006 * S, { upAxis: '+y' });
  const keyWell = markNamedPart(makeMesh('tw_keyboard_well', keyWellGeo, matChassis));
  keyWell.position.set(0, L.deckTopY - 0.004 * S, keyWellZ);
  keyWell.rotation.x = 0.16;
  animGroup.add(keyWell);
  keyWellGeo.dispose();

  // Front Chrome Bumper Strip
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.92, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.4));
  const bumper = makeMesh('tw_front_bumper', bumperGeo, matChrome);
  bumper.position.set(0, L.footH + 0.022 * S, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(bumper);
  bumperGeo.dispose();

  // 2. Upper Rear Housing (Hollow Ribbon & Typebar Cavity)
  const upperGeo = makeRecessedPanel(L.bodyW * 0.94, L.upperH, L.upperD, 0.030 * S, L.upperH * 0.68, 0.014 * S, { upAxis: '+y' });
  const upperMesh = markNamedPart(makeMesh('tw_upper_housing', upperGeo, matBody));
  upperMesh.position.set(0, L.deckTopY + L.upperH * 0.5 - 0.008 * S, L.upperZ);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  // Sculpted Side Wing Cheeks bridging Upper Housing to Front Chassis
  const cheekPts = [
    [-0.08 * S, 0],
    [0.16 * S, 0],
    [0.16 * S, 0.036 * S],
    [0.05 * S, 0.056 * S],
    [-0.02 * S, L.upperH + 0.004 * S],
    [-0.08 * S, L.upperH + 0.004 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.026 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`tw_side_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBody);
    cheek.position.set(sx * (L.bodyW * 0.5 - 0.014 * S), L.deckTopY - 0.006 * S, 0.018 * S);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // Back-3/4 Detail: Rear Recessed Louver Panel & Brass Serial Plate
  const rearVentGeo = makeRecessedPanel(L.bodyW * 0.56, L.upperH * 0.58, 0.020 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('tw_rear_vent_panel', rearVentGeo, matChassis));
  rearVent.position.set(0, L.deckTopY + L.upperH * 0.42, L.upperZ - L.upperD * 0.5 - 0.002 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverSlatGeo = makeRoundedBox(L.bodyW * 0.48, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  for (let i = 0; i < 3; i++) {
    const slat = makeMesh(`tw_rear_louver_${i + 1}`, louverSlatGeo, matChrome);
    slat.position.set(0, L.deckTopY + L.upperH * (0.28 + i * 0.14), L.upperZ - L.upperD * 0.5 - 0.006 * S);
    animGroup.add(slat);
  }
  louverSlatGeo.dispose();

  const matRearPlate = makeCanvasDecal('mat_tw_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2318';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6C27A';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL NO. 5 · 1954', w * 0.5, h * 0.38, w - 28);
    ctx2d.font = '15px monospace';
    ctx2d.fillText('SN-0482-RETRO', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 80, roughness: 0.30, metalness: 0.42 });
  mountSurfaceDecal('tw_rear_serial_plate', baseMesh, matRearPlate, [0.14 * S, 0.044 * S], {
    face: '-z',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Interior Ribbon Spools, Ink Ribbon, Typebar Basket & Brass Bell
  const spoolGeo = makeLatheProfile([
    [0, 0], [L.rSpool, 0], [L.rSpool, 0.005 * S], [L.rSpool * 0.48, 0.006 * S],
    [L.rSpool * 0.48, 0.024 * S], [L.rSpool, 0.025 * S], [L.rSpool, 0.030 * S],
    [L.rSpool * 0.24, 0.030 * S], [L.rSpool * 0.24, 0.038 * S], [0, 0.038 * S]
  ], 14);
  const spoolWoundGeo = new THREE.CylinderGeometry(L.rSpool * 0.82, L.rSpool * 0.82, 0.018 * S, 12);
  const bayFloorY = L.deckTopY + 0.024 * S;
  const spoolX = L.bodyW * 0.24;
  const spoolZ = L.upperZ + 0.034 * S;
  for (const sx of [-1, 1]) {
    const spool = markNamedPart(makeMesh(`tw_ribbon_spool_${sx > 0 ? 'l' : 'r'}`, spoolGeo, matBrass));
    spool.position.set(sx * spoolX, bayFloorY, spoolZ);
    animGroup.add(spool);

    const wound = makeMesh(`tw_ribbon_coil_${sx > 0 ? 'l' : 'r'}`, spoolWoundGeo, matRibbon);
    wound.position.set(sx * spoolX, bayFloorY + 0.015 * S, spoolZ);
    animGroup.add(wound);
  }
  spoolGeo.dispose();
  spoolWoundGeo.dispose();

  // Stretched Ink Ribbon Strip & Vibrator Fork
  const ribbonPath = [
    [-spoolX, bayFloorY + 0.016 * S, spoolZ - 0.016 * S],
    [-0.032 * S, bayFloorY + 0.036 * S, L.carriageZ + L.rPlaten + 0.010 * S],
    [0.032 * S, bayFloorY + 0.036 * S, L.carriageZ + L.rPlaten + 0.010 * S],
    [spoolX, bayFloorY + 0.016 * S, spoolZ - 0.016 * S]
  ];
  const ribbonGeo = makeTaperedTube(ribbonPath, 0.008 * S, 14, 6, {
    profile: 'ribbon', aspect: 0.22, normalHint: [0, 0, 1]
  });
  const ribbonMesh = makeMesh('tw_ink_ribbon_strip', ribbonGeo, matRibbon);
  animGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  // Semi-circular Typebar Basket Fan
  const basketArcPts = [];
  for (let i = 0; i <= 8; i++) {
    const a = -Math.PI * 0.88 + (i / 8) * Math.PI * 0.76;
    basketArcPts.push([Math.cos(a) * 0.072 * S, bayFloorY + 0.014 * S, spoolZ + 0.022 * S + Math.sin(a) * 0.052 * S]);
  }
  const basketGeo = makeTaperedTube(basketArcPts, 0.008 * S, 14, 8, { profile: 'round' });
  const basketMesh = markNamedPart(makeMesh('tw_typebar_basket', basketGeo, matChrome));
  animGroup.add(basketMesh);
  basketGeo.dispose();

  for (let i = 0; i < 7; i++) {
    const a = -Math.PI * 0.80 + (i / 6) * Math.PI * 0.60;
    const pA = [Math.cos(a) * 0.068 * S, bayFloorY + 0.012 * S, spoolZ + 0.018 * S + Math.sin(a) * 0.048 * S];
    const pB = [Math.cos(a) * 0.020 * S, bayFloorY + 0.030 * S, L.carriageZ + L.rPlaten + 0.016 * S];
    makeStrutBetween(`tw_typebar_${i + 1}`, pA, pB, 0.0032 * S, matChrome, { embed: 0.004 * S, radialSeg: 6, parent: animGroup });
  }

  // Brass Margin Bell under Right Rear Rail
  const bellGeo = makeLatheProfile([
    [0, 0], [L.rBell, 0], [L.rBell * 0.96, 0.010 * S],
    [L.rBell * 0.62, 0.022 * S], [0, 0.025 * S]
  ], 12);
  const bellMesh = markNamedPart(makeMesh('tw_margin_bell', bellGeo, matBrass));
  bellMesh.position.set(L.bodyW * 0.34, L.deckTopY + L.upperH * 0.45, L.carriageZ + 0.016 * S);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  // 4. Tactile Circular Keyboard Matrix (3 Staggered Rows + Shift + Spacebar + Tab)
  const keycapGeo = makeLatheProfile([
    [0, 0], [L.rKey * 0.38, 0], [L.rKey * 0.38, 0.016 * S],
    [L.rKey * 1.06, 0.018 * S], [L.rKey * 1.06, 0.025 * S],
    [L.rKey * 0.88, 0.026 * S], [0, 0.024 * S]
  ], 10);
  const keyRimGeo = new THREE.TorusGeometry(L.rKey * 0.98, 0.0022 * S, 6, 12);

  const rowCounts = [9, 9, 8];
  const keyPitchX = (keyWellW * 0.84) / 9;
  for (let r = 0; r < rowCounts.length; r++) {
    const count = rowCounts[r];
    const rowZ = keyWellZ - 0.044 * S + r * 0.036 * S;
    const rowY = L.deckTopY + 0.014 * S - r * 0.006 * S;
    const rowOffsetX = (r === 1 ? 0.006 * S : (r === 2 ? -0.004 * S : 0));
    for (let c = 0; c < count; c++) {
      const kx = (c - (count - 1) * 0.5) * keyPitchX + rowOffsetX;
      const cap = makeMesh(`tw_key_r${r + 1}_c${c + 1}`, keycapGeo, matKeycap);
      cap.position.set(kx, rowY, rowZ);
      cap.rotation.x = 0.16;
      animGroup.add(cap);

      const rim = makeMesh(`tw_key_rim_r${r + 1}_c${c + 1}`, keyRimGeo, matChrome, false);
      rim.position.set(kx, rowY + 0.022 * S, rowZ + 0.003 * S);
      rim.rotation.x = Math.PI * 0.5 + 0.16;
      animGroup.add(rim);
    }
  }
  keycapGeo.dispose();
  keyRimGeo.dispose();

  // Wide Spacebar & Twin Shift Keys
  const spaceW = keyWellW * 0.48;
  const spaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(spaceW, 0.016 * S, 0.024 * S, 0.006 * S, 1, 2.4));
  const spacebar = markNamedPart(makeMesh('tw_spacebar', spaceGeo, matChassis));
  spacebar.position.set(0, L.deckTopY + 0.014 * S, keyWellZ + 0.062 * S);
  spacebar.rotation.x = 0.16;
  animGroup.add(spacebar);
  spaceGeo.dispose();

  const shiftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const shiftKey = makeMesh(`tw_shift_key_${sx > 0 ? 'l' : 'r'}`, shiftGeo, matKeycap);
    shiftKey.position.set(sx * (spaceW * 0.5 + 0.036 * S), L.deckTopY + 0.016 * S, keyWellZ + 0.056 * S);
    shiftKey.rotation.x = 0.16;
    animGroup.add(shiftKey);
  }
  shiftGeo.dispose();

  // 5. Right-Side Focal Affordance: Chrome-Bezeled Pilot Lamp & Ribbon Color Selector Lever
  const lampBezelGeo = makeLatheProfile([
    [0, 0], [L.rJewel * 1.45, 0], [L.rJewel * 1.35, 0.010 * S],
    [L.rJewel * 1.15, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const lampX = L.bodyW * 0.39;
  const lampY = L.upperTopY - 0.006 * S;
  const lampZ = L.upperZ + L.upperD * 0.38;
  const lampBezel = makeMesh('tw_pilot_bezel', lampBezelGeo, matChrome);
  lampBezel.position.set(lampX, lampY, lampZ);
  animGroup.add(lampBezel);
  lampBezelGeo.dispose();

  const jewelGeo = new THREE.SphereGeometry(L.rJewel, 12, 8);
  const pilotJewel = markNamedPart(makeMesh('tw_pilot_jewel', jewelGeo, matJewel, false));
  pilotJewel.scale.set(1, 0.65, 1);
  pilotJewel.position.set(lampX, lampY + 0.013 * S, lampZ);
  animGroup.add(pilotJewel);
  jewelGeo.dispose();

  // Ribbon Selector Switch on Left Cheek
  const toggleBaseGeo = makeRoundedBox(0.028 * S, 0.012 * S, 0.034 * S, 0.004 * S, 1, 2.4);
  const toggleBase = makeMesh('tw_ribbon_switch_base', toggleBaseGeo, matChrome);
  toggleBase.position.set(-lampX, lampY + 0.004 * S, lampZ);
  animGroup.add(toggleBase);
  toggleBaseGeo.dispose();
  makeStrutBetween('tw_ribbon_switch_pin', [-lampX, lampY + 0.006 * S, lampZ], [-lampX, lampY + 0.026 * S, lampZ + 0.008 * S], 0.0035 * S, matBrass, { embed: 0.004 * S, radialSeg: 6, parent: animGroup });

  // 6. Hinged Ribbon Cover Hood (`lid_pivot` — Zeroed Rest Pose, Opens -X, Clears Carriage)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-80, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.18, 0, 0] });

  const hoodGeo = makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.010 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.94, taperAnchor: 'bottom'
  });
  const hoodMesh = markNamedPart(makeMesh('tw_ribbon_hood', hoodGeo, matBody));
  hoodMesh.position.set(0, L.lidH * 0.35, L.lidD * 0.5);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  // Twin Chrome Hood Trim Strips & Center Emblem Crest
  const hoodStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.88, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.2));
  for (const [idx, szOff] of [[1, 0.026 * S], [2, L.lidD - 0.024 * S]]) {
    const strip = makeMesh(`tw_hood_trim_${idx}`, hoodStripGeo, matChrome);
    strip.position.set(0, L.lidH * 0.84, szOff);
    lidOffset.add(strip);
  }
  hoodStripGeo.dispose();

  const matBrandBadge = makeCanvasDecal('mat_tw_brand_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYALTY', w * 0.5, h * 0.52, w - 26);
  }, { width: 256, height: 64, roughness: 0.26, metalness: 0.40 });
  mountSurfaceDecal('tw_brand_badge', hoodMesh, matBrandBadge, [0.135 * S, 0.032 * S], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 7. Dual Chrome Carriage Rails & Sliding Carriage (`carriage_pivot` — prismatic_slide along X)
  const railSpan = L.bodyW * 0.96;
  const railGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, railSpan, 10);
  for (const [rIdx, rz] of [[1, L.carriageZ - 0.024 * S], [2, L.carriageZ + 0.024 * S]]) {
    const rail = makeMesh(`tw_carriage_rail_${rIdx}`, railGeo, matChrome);
    rail.rotation.z = Math.PI * 0.5;
    rail.position.set(0, L.upperTopY + 0.006 * S, rz);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const carriagePivot = markNamedPart(mountPivotAtLocal('carriage_pivot', animGroup, [0, L.carriageY, L.carriageZ], {
    role: 'carriage_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['x'],
    limitsMeters: { x: [-0.085 * S, 0.085 * S] },
    defaultOpenRatio: 0
  }));
  const carriageOffset = makeOffsetGroup(carriagePivot, 'carriage_slide_offset', { pos: [0, 0, 0] });

  // Horizontal Rubber Platen Roller & Chrome End Flanges
  const platenLen = L.carriageW * 0.84;
  const platenGeo = makeLatheProfile([
    [0, -platenLen * 0.5], [L.rPlaten, -platenLen * 0.5],
    [L.rPlaten, platenLen * 0.5], [0, platenLen * 0.5]
  ], 18);
  const platenMesh = markNamedPart(makeMesh('tw_platen_roller', platenGeo, matRubber));
  platenMesh.rotation.z = -Math.PI * 0.5;
  carriageOffset.add(platenMesh);
  platenGeo.dispose();

  // Twin Knurled Platen Knobs & Carriage End-Cheeks
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rPlaten * 0.42, 0], [L.rPlaten * 0.42, 0.018 * S],
    [L.rKnob, 0.022 * S], [L.rKnob * 1.04, 0.036 * S],
    [L.rKnob * 0.92, 0.048 * S], [0, 0.050 * S]
  ], 14);
  const endCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.072 * S, 0.088 * S, 0.006 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const endCheek = makeMesh(`tw_carriage_cheek_${sx > 0 ? 'l' : 'r'}`, endCheekGeo, matChassis);
    endCheek.position.set(sx * (platenLen * 0.5 + 0.008 * S), 0.004 * S, -0.004 * S);
    carriageOffset.add(endCheek);

    const knob = markNamedPart(makeMesh(`tw_platen_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matChrome));
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * (platenLen * 0.5 + 0.012 * S), 0, 0);
    carriageOffset.add(knob);
  }
  knobGeo.dispose();
  endCheekGeo.dispose();

  // Rear Angled Paper Table Backing Plate
  const paperTableGeo = bakeConvexEdgeHighlight(makeRoundedBox(platenLen * 0.94, 0.082 * S, 0.010 * S, 0.004 * S, 1, 2.4));
  const paperTable = markNamedPart(makeMesh('tw_paper_table', paperTableGeo, matBody));
  paperTable.position.set(0, 0.042 * S, -L.rPlaten - 0.014 * S);
  paperTable.rotation.x = -0.34;
  carriageOffset.add(paperTable);
  paperTableGeo.dispose();

  // Chrome Paper Bail Bar & Twin Mini Rollers
  const bailBarGeo = new THREE.CylinderGeometry(0.004 * S, 0.004 * S, platenLen * 0.96, 8);
  const bailBar = makeMesh('tw_paper_bail_bar', bailBarGeo, matChrome);
  bailBar.rotation.z = Math.PI * 0.5;
  bailBar.position.set(0, L.rPlaten + 0.008 * S, 0.012 * S);
  carriageOffset.add(bailBar);
  bailBarGeo.dispose();

  const bailRollerGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.016 * S, 10);
  for (const sx of [-1, 1]) {
    const roller = makeMesh(`tw_bail_roller_${sx > 0 ? 'l' : 'r'}`, bailRollerGeo, matRubber);
    roller.rotation.z = Math.PI * 0.5;
    roller.position.set(sx * platenLen * 0.26, L.rPlaten + 0.008 * S, 0.012 * S);
    carriageOffset.add(roller);
  }
  bailRollerGeo.dispose();

  // 8. Asymmetric Chrome Carriage Return Lever (`lever_pivot` on Viewer-Left `-X`)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', carriageOffset, [-(platenLen * 0.5 + 0.006 * S), 0.022 * S, 0.012 * S], {
    role: 'return_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-35, 10] },
    defaultOpenRatio: 0
  }));
  const leverArmPts = [
    [0, 0, 0],
    [-0.018 * S, 0.024 * S, 0.030 * S],
    [-0.010 * S, 0.036 * S, 0.078 * S],
    [0.022 * S, 0.038 * S, 0.112 * S]
  ];
  const leverGeo = makeTaperedTube(leverArmPts, [0.006 * S, 0.0055 * S, 0.005 * S, 0.0045 * S], 14, 8, { profile: 'round' });
  const leverMesh = makeMesh('tw_return_lever_arm', leverGeo, matChrome);
  leverPivot.add(leverMesh);
  leverGeo.dispose();

  const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.4));
  const paddle = makeMesh('tw_return_lever_paddle', paddleGeo, matChrome);
  paddle.position.set(0.032 * S, 0.038 * S, 0.116 * S);
  paddle.rotation.y = 0.28;
  leverPivot.add(paddle);
  paddleGeo.dispose();

  // 9. Optional Curved Typed Paper Sheet (`hasPaperSheet` Structure Knob)
  if (hasPaperSheet) {
    const paperW = platenLen * 0.64;
    const paperH = 0.19 * S;
    const paperGeo = makeSubdividedSheet(paperW, paperH, 0.0028 * S, {
      segX: 8, segY: 12, curveZ: -0.048 * S, slopeZ: -0.036 * S, centered: false
    });
    const paperMesh = markNamedPart(makeMesh('tw_paper_sheet', paperGeo, matPaper));
    paperMesh.position.set(0, L.rPlaten * 0.72, -0.006 * S);
    carriageOffset.add(paperMesh);
    paperGeo.dispose();

    const matTypedText = makeCanvasDecal('mat_tw_typed_text', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#262422';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('CHAPTER ONE', 26, 44, w - 52);
      ctx2d.font = '15px monospace';
      const lines = [
        'The rain tapped steadily',
        'against the studio glass',
        'as the brass bell rang',
        'at the end of the line.',
        'Every keystroke echoed',
        'through the quiet room.'
      ];
      for (let i = 0; i < lines.length; i++) {
        ctx2d.fillText(lines[i], 26, 84 + i * 28, w - 52);
      }
    }, { width: 256, height: 256, roughness: 0.88, metalness: 0.0 });
    mountSurfaceDecal('tw_typed_text_decal', paperMesh, matTypedText, [paperW * 0.86, paperH * 0.76], {
      face: '+z',
      offsetUV: [0, 0.012 * S],
      surfaceOffset: 0.0035 * S,
      conformToSurface: 'auto',
      parent: carriageOffset
    });
  }

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, bayFloorY + 0.020 * S, spoolZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH * 0.90, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', carriageOffset, [0, L.rPlaten + 0.030 * S, -0.006 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_typewriter_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(carriageOffset, {
    name: 'col_typewriter_carriage',
    type: 'box',
    parentNode: carriagePivot,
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