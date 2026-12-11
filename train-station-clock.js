// Asset: train_station_clock | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Heritage double-sided cast-iron platform clock with animated hands, twin lanterns, and hanging station sign.
export const meta = {
  id: 'train_station_clock',
  name: 'Train Station Clock',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_timepiece', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['railway', 'train', 'station', 'clock', 'signage', 'lamp', 'victorian', 'platform'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown finial perch for perched birds, snow caps, or status VFX',
    slot_1: 'Front stone plinth step for luggage, briefcases, or small station props',
    wall_mount: 'Mid-column brass collar mount for schedule plaques or flower baskets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_iron',
      options: ['heritage_iron', 'victorian_brass', 'alpine_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.20,
      max: 3.60,
      step: 0.10
    },
    clockDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.18,
      step: 0.04
    },
    hasSideLanterns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPlatformSign: {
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
      label: 'Grand Central Clock',
      values: { colorway: 'heritage_iron', accentColor: '', postHeight: 2.85, clockDiameter: 0.92, hasSideLanterns: true, hasPlatformSign: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Platform Post',
      values: { colorway: 'alpine_teal', accentColor: '', postHeight: 2.20, clockDiameter: 0.72, hasSideLanterns: false, hasPlatformSign: false, nightMode: false }
    },
    grand_max: {
      label: 'Imperial Terminal Clock',
      values: { colorway: 'victorian_brass', accentColor: '', postHeight: 3.60, clockDiameter: 1.18, hasSideLanterns: true, hasPlatformSign: true, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Express Glow',
      values: { colorway: 'heritage_iron', accentColor: '#FF9E2C', postHeight: 2.95, clockDiameter: 0.96, hasSideLanterns: true, hasPlatformSign: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Signpost Express Clock',
      values: { colorway: 'victorian_brass', accentColor: '#00E5FF', postHeight: 2.60, clockDiameter: 1.04, hasSideLanterns: false, hasPlatformSign: true, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_station_bench',
    'platform_departure_board',
    'railway_ticket_kiosk',
    'cast_iron_platform_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_iron', 'victorian_brass', 'alpine_teal'], 'heritage_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.20, 3.60, 2.85);
  const clockDiameter = clamp(options.clockDiameter, 0.72, 1.18, 0.92);
  const hasSideLanterns = options.hasSideLanterns !== undefined ? Boolean(options.hasSideLanterns) : true;
  const hasPlatformSign = options.hasPlatformSign !== undefined ? Boolean(options.hasPlatformSign) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, postHeight, clockDiameter, hasSideLanterns, hasPlatformSign, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    heritage_iron:   { iron: '#353D47', brass: '#D4A24C', stone: '#7C8490', enamel: '#1F3A5F', hand: '#222730', second: '#C93B4B', glow: '#FF9E2C', dialGlow: '#FFF2CC' },
    victorian_brass: { iron: '#43352D', brass: '#E2B454', stone: '#8A8176', enamel: '#6B1F2B', hand: '#2A1E17', second: '#D94336', glow: '#FFB347', dialGlow: '#FFF4D6' },
    alpine_teal:     { iron: '#2B4C52', brass: '#C9A86A', stone: '#7D898D', enamel: '#1D4E56', hand: '#1E2D30', second: '#E0483E', glow: '#FF9E2C', dialGlow: '#F4FAFF' }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthW = 0.76;
  const plinthH = 0.14;
  const subPlinthW = 0.60;
  const subPlinthH = 0.12;
  const pedBaseY = plinthH + subPlinthH;
  const rClock = clockDiameter * 0.5;
  const rDial = rClock * 0.80;
  const drumHalfD = clamp(clockDiameter * 0.17, 0.12, 0.21, 0.155);
  const colTopY = postHeight - rClock * 0.12;
  const clockCenterY = colTopY + rClock * 0.96;
  const rPostBase = 0.185;
  const rPostMid = 0.088;
  const rPostTop = 0.105;
  const collarY = pedBaseY + (colTopY - pedBaseY) * 0.44;
  const signArmY = pedBaseY + (colTopY - pedBaseY) * 0.72;
  const signW = 0.68;
  const signH = 0.24;
  const signD = 0.036;
  const signCenterX = -(rPostMid + 0.14 + signW * 0.5);
  const signCenterY = signArmY - 0.11 - signH * 0.5;
  const lanternX = rClock + 0.26;
  const lanternTopY = clockCenterY + rClock * 0.18;
  const finialBaseY = clockCenterY + rClock * 0.98;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    postHeight, clockDiameter, plinthW, plinthH, subPlinthW, subPlinthH, pedBaseY,
    rClock, rDial, drumHalfD, colTopY, clockCenterY, rPostBase, rPostMid, rPostTop,
    collarY, signArmY, signW, signH, signD, signCenterX, signCenterY,
    lanternX, lanternTopY, finialBaseY, smoothVal,
    hasSideLanterns: hasSideLanterns ? 1 : 0,
    hasPlatformSign: hasPlatformSign ? 1 : 0
  });

  const matStone = makeMat('mat_clock_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
  const matIron = makeMat('mat_clock_iron', 'primary_surface', { color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82, weathering: 'subtle' });
  const matBrass = makeMat('mat_clock_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matEnamel = makeMat('mat_clock_enamel', 'secondary_trim', { color: pal.enamel, roughness: 0.34, metalness: 0.12 });
  const matHand = makeMat('mat_clock_hand', 'metal_hardware', { color: pal.hand, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.84 });
  const matSecond = makeMat('mat_clock_second', 'cloth_accent', { color: pal.second, roughness: 0.32, metalness: 0.18 });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.26, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_clock_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
    grad.addColorStop(0, '#FFFDF7');
    grad.addColorStop(0.82, '#F7EED8');
    grad.addColorStop(1, '#DFC99B');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#2A2F38';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.81, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isHour = i % 5 === 0;
      const isQuarter = i % 15 === 0;
      const rOuter = rad * 0.91;
      const rInner = isQuarter ? rad * 0.72 : (isHour ? rad * 0.77 : rad * 0.84);
      ctx2d.strokeStyle = '#1E232B';
      ctx2d.lineWidth = isQuarter ? 10 : (isHour ? 7 : 3);
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rInner, cy + Math.sin(a) * rInner);
      ctx2d.lineTo(cx + Math.cos(a) * rOuter, cy + Math.sin(a) * rOuter);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#1D222B';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 44px Georgia, serif';
    const numerals = [['XII', 0], ['III', 3], ['VI', 6], ['IX', 9]];
    for (const [txt, hr] of numerals) {
      const a = (hr / 12) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.fillText(txt, cx + Math.cos(a) * rad * 0.57, cy + Math.sin(a) * rad * 0.57, 92);
    }
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = '#3B424D';
    ctx2d.fillText('CENTRAL', cx, cy - rad * 0.25, rad * 0.72);
    ctx2d.font = '600 15px sans-serif';
    ctx2d.fillText('RAILWAY', cx, cy + rad * 0.27, rad * 0.68);
  }, {
    width: 512, height: 512, roughness: 0.36, metalness: 0.04, clipCircle: true,
    emissive: pal.dialGlow, emissiveIntensity: nightMode ? 0.85 : 0.06,
    dayEmissive: pal.dialGlow, dayEmissiveIntensity: 0.06,
    nightEmissive: pal.dialGlow, nightEmissiveIntensity: 0.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_clock_stone) matByName.mat_clock_stone.color.set(p.stone);
    if (matByName.mat_clock_iron) matByName.mat_clock_iron.color.set(p.iron);
    if (matByName.mat_clock_brass) matByName.mat_clock_brass.color.set(p.brass);
    if (matByName.mat_clock_enamel) matByName.mat_clock_enamel.color.set(p.enamel);
    if (matByName.mat_clock_hand) matByName.mat_clock_hand.color.set(p.hand);
    if (matByName.mat_clock_second) matByName.mat_clock_second.color.set(p.second);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.65);
    }
    if (matByName.mat_clock_dial_decal) {
      setDayEmissive(matByName.mat_clock_dial_decal, p.dialGlow, 0.06);
      setNightEmissive(matByName.mat_clock_dial_decal, p.dialGlow, 0.85);
    }
  });

  // 1. Stepped Stone Plinth & Cast-Iron Pedestal
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.022, 2, L.smoothVal, 0.94));
  const plinthMesh = markNamedPart(makeMesh('clock_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const subPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.subPlinthW, L.subPlinthH, L.subPlinthW, 0.018, 2, L.smoothVal, 0.92));
  const subPlinthMesh = markNamedPart(makeMesh('clock_iron_subplinth', subPlinthGeo, matIron));
  subPlinthMesh.position.set(0, L.plinthH + L.subPlinthH * 0.5 - 0.008, 0);
  animGroup.add(subPlinthMesh);
  subPlinthGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.018, 0.020, 0.026, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.subPlinthW * 0.40), L.pedBaseY + 0.004, sz * (L.subPlinthW * 0.40));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Sculpted Tapered Cast-Iron Column & Moulded Capital
  const colSpan = L.colTopY - L.pedBaseY;
  const colProfile = [
    [0, 0],
    [L.rPostBase * 1.18, 0],
    [L.rPostBase * 1.16, 0.06],
    [L.rPostBase * 0.96, 0.14],
    [L.rPostBase * 0.88, colSpan * 0.18],
    [L.rPostMid * 1.32, colSpan * 0.24],
    [L.rPostMid * 1.06, colSpan * 0.29],
    [L.rPostMid * 1.00, colSpan * 0.42],
    [L.rPostMid * 1.24, colSpan * 0.44],
    [L.rPostMid * 0.96, colSpan * 0.47],
    [L.rPostMid * 0.84, colSpan * 0.88],
    [L.rPostTop * 1.28, colSpan * 0.94],
    [L.rPostTop * 1.48, colSpan * 0.98],
    [L.rPostTop * 1.15, colSpan + 0.04],
    [0, colSpan + 0.04]
  ];
  const colGeo = bakeConvexEdgeHighlight(makeLatheProfile(colProfile, 16));
  const colMesh = markNamedPart(makeMesh('clock_post_column', colGeo, matIron));
  colMesh.position.set(0, L.pedBaseY - 0.015, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  // 4 Scrolled Cast-Iron Pedestal Buttress Ribs
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0.0, 0.0], [0.13, 0.0], [0.11, 0.08], [0.05, 0.24], [0.0, 0.36]],
    0.036, 0.008, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const rib = makeMesh(`pedestal_buttress_${i + 1}`, ribGeo, matIron);
    rib.position.set(Math.cos(a) * 0.11, L.pedBaseY - 0.01, Math.sin(a) * 0.11);
    rib.rotation.y = -a;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Brass Mid-Collar Ring & Pedestal Inspection Plaque
  const collarGeo = new THREE.TorusGeometry(L.rPostMid * 1.22, 0.018, 8, 18);
  const collarRing = markNamedPart(makeMesh('column_brass_collar', collarGeo, matBrass));
  collarRing.rotation.x = Math.PI * 0.5;
  collarRing.position.set(0, L.collarY, 0);
  animGroup.add(collarRing);
  collarGeo.dispose();

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.22, 0.028, 0.008, 1, 2.8));
  const hatchMesh = markNamedPart(makeMesh('pedestal_inspection_hatch', hatchGeo, matBrass));
  hatchMesh.position.set(0, L.pedBaseY + colSpan * 0.11, L.rPostBase * 0.92);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  // 3. Double-Sided Cylindrical Clock Drum, Brass Bezels & Support Scrolls
  const drumProfile = [
    [0, -L.drumHalfD],
    [L.rClock * 0.88, -L.drumHalfD],
    [L.rClock * 0.98, -L.drumHalfD * 0.86],
    [L.rClock * 1.02, -L.drumHalfD * 0.45],
    [L.rClock * 1.04, 0],
    [L.rClock * 1.02, L.drumHalfD * 0.45],
    [L.rClock * 0.98, L.drumHalfD * 0.86],
    [L.rClock * 0.88, L.drumHalfD],
    [0, L.drumHalfD]
  ];
  const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile(drumProfile, 28));
  const drumMesh = markNamedPart(makeMesh('clock_drum_housing', drumGeo, matIron));
  drumMesh.rotation.x = Math.PI * 0.5;
  drumMesh.position.set(0, L.clockCenterY, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(L.rClock * 0.88, 0.036, 10, 28);
  const innerRimGeo = new THREE.TorusGeometry(L.rDial * 1.02, 0.015, 8, 24);
  const glassProfile = [
    [0, 0.024],
    [L.rDial * 0.45, 0.021],
    [L.rDial * 0.82, 0.013],
    [L.rDial * 1.02, 0.0],
    [L.rDial * 0.98, -0.004],
    [L.rDial * 0.45, 0.017],
    [0, 0.020]
  ];
  const glassGeo = makeLatheProfile(glassProfile, 24);
  const rivetGeo = new THREE.SphereGeometry(0.013, 8, 6);

  for (const sz of [1, -1]) {
    const tag = sz > 0 ? 'front' : 'back';
    const bezel = markNamedPart(makeMesh(`clock_bezel_${tag}`, bezelGeo, matBrass));
    bezel.position.set(0, L.clockCenterY, sz * (L.drumHalfD - 0.004));
    animGroup.add(bezel);

    const innerRim = makeMesh(`clock_inner_rim_${tag}`, innerRimGeo, matIron);
    innerRim.position.set(0, L.clockCenterY, sz * (L.drumHalfD + 0.008));
    animGroup.add(innerRim);

    const glassMesh = markNamedPart(makeMesh(`clock_glass_${tag}`, glassGeo, matGlass, false));
    glassMesh.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    glassMesh.position.set(0, L.clockCenterY, sz * (L.drumHalfD + 0.014));
    animGroup.add(glassMesh);

    mountSurfaceDecal(`clock_dial_${tag}`, drumMesh, matDialDecal, [L.rDial * 2, L.rDial * 2], {
      face: sz > 0 ? '+z' : '-z',
      shape: 'circle',
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    for (let r = 0; r < 8; r++) {
      const a = (r / 8) * Math.PI * 2;
      const riv = makeMesh(`bezel_rivet_${tag}_${r + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.cos(a) * L.rClock * 0.93, L.clockCenterY + Math.sin(a) * L.rClock * 0.93, sz * (L.drumHalfD + 0.018));
      animGroup.add(riv);
    }
  }
  bezelGeo.dispose(); innerRimGeo.dispose(); glassGeo.dispose(); rivetGeo.dispose();

  // Drum-to-Column Support Cradle & Ornamental Scrolls
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rClock * 0.72, 0.12, L.drumHalfD * 1.45, 0.018, 2, L.smoothVal));
  const cradleMesh = markNamedPart(makeMesh('clock_support_cradle', cradleGeo, matBrass));
  cradleMesh.position.set(0, L.colTopY + 0.03, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  for (const sx of [-1, 1]) {
    const scrollGeo = makeTaperedTube([
      [sx * (L.rPostTop * 0.85), L.colTopY - 0.18, 0],
      [sx * (L.rClock * 0.52), L.colTopY - 0.06, 0],
      [sx * (L.rClock * 0.68), L.colTopY + 0.16, 0],
      [sx * (L.rClock * 0.54), L.clockCenterY - L.rClock * 0.72, 0]
    ], [0.024, 0.022, 0.018, 0.022], 14, 8);
    const scrollMesh = makeMesh(`drum_support_scroll_${sx > 0 ? 'l' : 'r'}`, scrollGeo, matIron);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();
  }

  // 4. Articulated Clock Hands (Front Pivots + Matching Back Hands)
  const hourLen = L.rDial * 0.54;
  const minLen = L.rDial * 0.78;
  const secLen = L.rDial * 0.82;

  const hourGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.014, -0.04], [0.014, -0.04], [0.019, hourLen * 0.72], [0.0, hourLen], [-0.019, hourLen * 0.72]
  ], 0.008, 0.002, { axis: 'z', cornerRadius: 0.002, bevelSegments: 1 }));
  const minGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.011, -0.05], [0.011, -0.05], [0.013, minLen * 0.78], [0.0, minLen], [-0.013, minLen * 0.78]
  ], 0.007, 0.002, { axis: 'z', cornerRadius: 0.002, bevelSegments: 1 }));
  const secGeo = makeRoundedBox(0.009, secLen + 0.08, 0.005, 0.002, 1, 2.2);
  const lollipopGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.006, 12);
  const centerPinGeo = new THREE.SphereGeometry(0.026, 10, 8);

  const hourPivot = markNamedPart(mountPivotAtLocal('hour_hand_pivot', animGroup, [0, L.clockCenterY, L.drumHalfD + 0.011], {
    role: 'clock_hour_hand', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
    limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 0.0014, spinAxis: 'z' }
  }));
  const hourOff = makeOffsetGroup(hourPivot, 'hour_hand_offset', { rot: [0, 0, 1.05] });
  hourOff.add(makeMesh('clock_hour_hand_front', hourGeo, matHand));

  const minutePivot = markNamedPart(mountPivotAtLocal('minute_hand_pivot', animGroup, [0, L.clockCenterY, L.drumHalfD + 0.016], {
    role: 'clock_minute_hand', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
    limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 0.0167, spinAxis: 'z' }
  }));
  const minuteOff = makeOffsetGroup(minutePivot, 'minute_hand_offset', { rot: [0, 0, -1.05] });
  minuteOff.add(makeMesh('clock_minute_hand_front', minGeo, matHand));

  const secondPivot = markNamedPart(mountPivotAtLocal('second_hand_pivot', animGroup, [0, L.clockCenterY, L.drumHalfD + 0.021], {
    role: 'clock_second_hand', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
    limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 1.0, spinAxis: 'z' }
  }));
  const secondOff = makeOffsetGroup(secondPivot, 'second_hand_offset', { rot: [0, 0, Math.PI * 0.85] });
  const secBarF = makeMesh('clock_second_hand_front', secGeo, matSecond);
  secBarF.position.set(0, secLen * 0.42, 0);
  secondOff.add(secBarF);
  const lolliF = makeMesh('clock_second_tip_front', lollipopGeo, matSecond);
  lolliF.rotation.x = Math.PI * 0.5;
  lolliF.position.set(0, secLen * 0.72, 0);
  secondOff.add(lolliF);

  const capFront = makeMesh('clock_center_cap_front', centerPinGeo, matBrass);
  capFront.position.set(0, L.clockCenterY, L.drumHalfD + 0.023);
  animGroup.add(capFront);

  // Back Face Hands (Viewing from -Z reads 10:10)
  const hourBack = makeMesh('clock_hour_hand_back', hourGeo, matHand);
  hourBack.position.set(0, L.clockCenterY, -(L.drumHalfD + 0.011));
  hourBack.rotation.z = -1.05;
  animGroup.add(hourBack);

  const minBack = makeMesh('clock_minute_hand_back', minGeo, matHand);
  minBack.position.set(0, L.clockCenterY, -(L.drumHalfD + 0.016));
  minBack.rotation.z = 1.05;
  animGroup.add(minBack);

  const secBack = makeMesh('clock_second_hand_back', secGeo, matSecond);
  secBack.position.set(0, L.clockCenterY, -(L.drumHalfD + 0.021));
  secBack.rotation.z = -Math.PI * 0.85;
  animGroup.add(secBack);

  const capBack = makeMesh('clock_center_cap_back', centerPinGeo, matBrass);
  capBack.position.set(0, L.clockCenterY, -(L.drumHalfD + 0.023));
  animGroup.add(capBack);

  hourGeo.dispose(); minGeo.dispose(); secGeo.dispose(); lollipopGeo.dispose(); centerPinGeo.dispose();

  // 5. Ornate Brass Spire Finial & Cresting (Top-Down Hero Detail)
  const finialProfile = [
    [0, 0], [0.11, 0], [0.10, 0.03], [0.055, 0.06], [0.072, 0.11],
    [0.068, 0.16], [0.032, 0.21], [0.022, 0.30], [0.008, 0.38], [0, 0.40]
  ];
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile(finialProfile, 16));
  const finialMesh = markNamedPart(makeMesh('clock_crown_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.finialBaseY - 0.02, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  for (const sx of [-1, 1]) {
    const crestGeo = makeTaperedTube([
      [sx * 0.06, L.finialBaseY + 0.04, 0],
      [sx * (L.rClock * 0.34), L.finialBaseY + 0.10, 0],
      [sx * (L.rClock * 0.44), L.finialBaseY - 0.04, 0],
      [sx * (L.rClock * 0.32), L.finialBaseY - 0.10, 0]
    ], [0.016, 0.015, 0.013, 0.015], 12, 8);
    animGroup.add(makeMesh(`crown_crest_scroll_${sx > 0 ? 'l' : 'r'}`, crestGeo, matBrass));
    crestGeo.dispose();
  }

  // 6. Optional Twin Cantilevered Station Lanterns (Structure Knob)
  if (hasSideLanterns) {
    const capProfile = [
      [0, 0], [0.145, 0], [0.135, 0.035], [0.085, 0.095], [0.032, 0.135], [0.018, 0.165], [0, 0.175]
    ];
    const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(capProfile, 6));
    const lanBaseProfile = [
      [0, -0.07], [0.022, -0.05], [0.068, -0.02], [0.095, 0.0], [0, 0.0]
    ];
    const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile(lanBaseProfile, 6));
    const lanGlassGeo = new THREE.CylinderGeometry(0.112, 0.082, 0.21, 6, 1, false);
    const lanBulbGeo = new THREE.SphereGeometry(0.048, 10, 8);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const lx = sx * L.lanternX;
      const armGeo = makeTaperedTube([
        [sx * (L.rClock * 0.88), L.clockCenterY - 0.08, 0],
        [sx * (L.rClock + 0.14), L.clockCenterY + 0.06, 0],
        [lx, L.lanternTopY + 0.12, 0],
        [lx, L.lanternTopY + 0.03, 0]
      ], [0.024, 0.020, 0.018, 0.016], 14, 8);
      animGroup.add(makeMesh(`lantern_bracket_${sideTag}`, armGeo, matIron));
      armGeo.dispose();

      makeStrutBetween(`lantern_brace_${sideTag}`,
        [sx * (L.rClock * 0.82), L.clockCenterY - 0.24, 0],
        [sx * (L.rClock + 0.14), L.clockCenterY + 0.04, 0],
        [0.016, 0.014], matBrass, { embed: 0.016, parent: animGroup });

      const lanCap = markNamedPart(makeMesh(`station_lantern_cap_${sideTag}`, lanCapGeo, matIron));
      lanCap.position.set(lx, L.lanternTopY - 0.12, 0);
      animGroup.add(lanCap);

      const lanGlass = makeMesh(`station_lantern_glass_${sideTag}`, lanGlassGeo, matGlass, false);
      lanGlass.position.set(lx, L.lanternTopY - 0.22, 0);
      animGroup.add(lanGlass);

      const lanBulb = markNamedPart(makeMesh(`station_lantern_bulb_${sideTag}`, lanBulbGeo, matGlow, false));
      lanBulb.position.set(lx, L.lanternTopY - 0.22, 0);
      animGroup.add(lanBulb);

      const lanBase = makeMesh(`station_lantern_base_${sideTag}`, lanBaseGeo, matBrass);
      lanBase.position.set(lx, L.lanternTopY - 0.325, 0);
      animGroup.add(lanBase);
    }
    lanCapGeo.dispose(); lanBaseGeo.dispose(); lanGlassGeo.dispose(); lanBulbGeo.dispose();
  }

  // 7. Optional Asymmetric Hanging Platform Enamel Sign (Structure Knob)
  if (hasPlatformSign) {
    const armEndX = L.signCenterX - L.signW * 0.56;
    makeStrutBetween('platform_sign_arm',
      [-L.rPostMid * 0.4, L.signArmY, 0],
      [armEndX, L.signArmY, 0],
      [0.022, 0.018], matIron, { embed: 0.018, parent: animGroup });

    const armTip = makeMesh('platform_sign_arm_tip', new THREE.SphereGeometry(0.032, 10, 8), matBrass);
    armTip.position.set(armEndX - 0.01, L.signArmY, 0);
    animGroup.add(armTip);

    const signBraceGeo = makeTaperedTube([
      [-L.rPostMid * 0.6, L.signArmY - 0.28, 0],
      [-L.rPostMid - 0.18, L.signArmY - 0.14, 0],
      [L.signCenterX + L.signW * 0.15, L.signArmY - 0.01, 0]
    ], [0.018, 0.016, 0.015], 12, 8);
    animGroup.add(makeMesh('platform_sign_scroll_brace', signBraceGeo, matIron));
    signBraceGeo.dispose();

    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.012, 2, 2.6));
    const signMesh = markNamedPart(makeMesh('platform_sign_board', signGeo, matEnamel));
    signMesh.position.set(L.signCenterX, L.signCenterY, 0);
    animGroup.add(signMesh);
    signGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_platform_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.enamel;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F7F1E1';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#FFFDF7';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.fillText('PLATFORM 9', w * 0.5, h * 0.44, w - 64);
      ctx2d.fillStyle = '#E6B84C';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('EXPRESS  •  TRACK A', w * 0.5, h * 0.74, w - 72);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.08 });

    for (const sz of [1, -1]) {
      mountSurfaceDecal(`platform_sign_face_${sz > 0 ? 'front' : 'back'}`, signMesh, matSignDecal, [L.signW * 0.90, L.signH * 0.84], {
        face: sz > 0 ? '+z' : '-z',
        surfaceOffset: 0.0045,
        parent: animGroup
      });
    }

    for (const [ci, cx] of [[1, L.signCenterX - L.signW * 0.34], [2, L.signCenterX + L.signW * 0.34]]) {
      makeStrutBetween(`platform_sign_chain_${ci}`,
        [cx, L.signArmY - 0.01, 0],
        [cx, L.signCenterY + L.signH * 0.48, 0],
        [0.010, 0.010], matBrass, { embed: 0.012, parent: animGroup });
    }
  }

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.finialBaseY + 0.39, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH, L.plinthW * 0.38], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.collarY, L.rPostMid * 1.28], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider([plinthMesh, subPlinthMesh, colMesh], {
    name: 'col_clock_post', type: 'box', parentNode: animGroup, layer: 'prop'
  });
  addAutoCollider(drumMesh, {
    name: 'col_clock_drum', type: 'box', parentNode: animGroup, layer: 'prop'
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