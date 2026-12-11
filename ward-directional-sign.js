// Asset: ward_directional_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Hospital corridor wayfinding pylon with cantilevered directional ward blades,
// recessed backlit directory panel, and optional medical-cross status beacon.

export const meta = {
  id: 'ward_directional_sign',
  name: 'Ward Directional Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wayfinding_signage', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['hospital', 'ward', 'sign', 'wayfinding', 'directional', 'medical', 'signage', 'corridor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown anchor for status beacons, indicators, or small signage toppers',
    front_entry: 'Front corridor approach reference point facing +Z',
    slot_1: 'Lower front accessory mount for hospital map leaflets or hand sanitizer dispenser'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_teal',
      options: ['clinical_teal', 'emergency_coral', 'pediatric_warm']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 2.0,
      max: 2.9,
      step: 0.1
    },
    bladeCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasStatusBeacon: {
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
      label: 'Clinical Teal Wayfinder',
      values: { colorway: 'clinical_teal', accentColor: '', signHeight: 2.4, bladeCount: 3, hasStatusBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic Post',
      values: { colorway: 'pediatric_warm', accentColor: '', signHeight: 2.0, bladeCount: 2, hasStatusBeacon: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Emergency Hub Sign',
      values: { colorway: 'emergency_coral', accentColor: '', signHeight: 2.8, bladeCount: 4, hasStatusBeacon: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Shift Illuminated',
      values: { colorway: 'clinical_teal', accentColor: '#00E5FF', signHeight: 2.5, bladeCount: 4, hasStatusBeacon: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Multi-Ward Wing Pylon',
      values: { colorway: 'emergency_coral', accentColor: '#FF9E2C', signHeight: 2.2, bladeCount: 4, hasStatusBeacon: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hospital_wall_clock',
    'clinic_hand_sanitizer_stand',
    'hospital_corridor_bench',
    'emergency_exit_light_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_teal', 'emergency_coral', 'pediatric_warm'], 'clinical_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 2.0, 2.9, 2.4);
  const bladeCount = clampInt(options.bladeCount, 2, 4, 3);
  const hasStatusBeacon = options.hasStatusBeacon !== undefined ? Boolean(options.hasStatusBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, bladeCount, hasStatusBeacon, nightMode, scale: scaleVal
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
    clinical_teal: {
      body: '#E8EEF2',
      header: '#1E7E8C',
      trim: '#2A4E5C',
      bladeBg: '#F6FAFC',
      bladeStripe: '#2299A8',
      rubber: '#2F363D',
      steel: '#B8C4D0',
      glow: '#00E5FF',
      headerText: '#FFFFFF',
      dirBg: '#102A33'
    },
    emergency_coral: {
      body: '#EEF0F2',
      header: '#C93B4B',
      trim: '#3C4652',
      bladeBg: '#FFF8F6',
      bladeStripe: '#D94B56',
      rubber: '#2C3138',
      steel: '#BCC6D1',
      glow: '#FF5A5F',
      headerText: '#FFFFFF',
      dirBg: '#2B181C'
    },
    pediatric_warm: {
      body: '#F4F1E8',
      header: '#2F6FD6',
      trim: '#42556B',
      bladeBg: '#FFFDF7',
      bladeStripe: '#3B8C5A',
      rubber: '#343B44',
      steel: '#C0C9D2',
      glow: '#FF9E2C',
      headerText: '#FFFFFF',
      dirBg: '#192A42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_teal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = signHeight * S;
  const padH = 0.032 * S;
  const plinthH = 0.13 * S;
  const plinthW = 0.74 * S;
  const plinthD = 0.44 * S;
  const pylonBotY = padH + plinthH - 0.012 * S;
  const crownH = 0.12 * S;
  const beaconTotalH = hasStatusBeacon ? 0.24 * S : 0.04 * S;
  const crownBotY = totalH - beaconTotalH - crownH;
  const pylonH = Math.max(1.25 * S, crownBotY - pylonBotY + 0.02 * S);
  const pylonW = 0.46 * S;
  const pylonD = 0.125 * S;
  const stanchionX = pylonW * 0.5 + 0.042 * S;
  const rStanchion = 0.028 * S;
  const bladeZoneTopY = crownBotY - 0.08 * S;
  const bladeH = 0.145 * S;
  const bladeStepY = 0.185 * S;
  const bladeLen = 0.58 * S;
  const bladeThick = 0.028 * S;
  const dirPanelH = Math.min(0.62 * S, Math.max(0.42 * S, (bladeZoneTopY - bladeCount * bladeStepY) - (pylonBotY + 0.36 * S)));
  const dirPanelW = pylonW - 0.068 * S;
  const dirPanelCenterY = pylonBotY + 0.34 * S + dirPanelH * 0.5;
  const pocketY = pylonBotY + 0.17 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalH, padH, plinthH, plinthW, plinthD,
    pylonBotY, crownH, beaconTotalH, crownBotY, pylonH, pylonW, pylonD,
    stanchionX, rStanchion, bladeZoneTopY, bladeH, bladeStepY, bladeLen, bladeThick,
    dirPanelH, dirPanelW, dirPanelCenterY, pocketY, smoothness, bladeCount, hasStatusBeacon
  });

  const matBody = makeMat('mat_sign_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.05, aoMode: 'cool'
  });
  const matHeader = makeMat('mat_sign_header', 'secondary_trim', {
    color: pal.header, roughness: 0.42, metalness: 0.06, aoMode: 'cool'
  });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.08, aoMode: 'cool'
  });
  const matBlade = makeMat('mat_blade_body', 'primary_surface', {
    color: pal.bladeBg, roughness: 0.40, metalness: 0.04, aoMode: 'cool'
  });
  const matBladeStripe = makeMat('mat_blade_stripe', 'secondary_trim', {
    color: pal.bladeStripe, roughness: 0.38, metalness: 0.06
  });
  const matRubber = makeMat('mat_plinth_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_stanchion_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_leaflet_paper', 'cloth_accent', {
    color: '#FFFDF5', roughness: 0.82, metalness: 0.01
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#B8E8FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_status_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDirDecal = makeCanvasDecal('mat_directory_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.dirBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.header;
    ctx2d.fillRect(0, 0, w, 74);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(24, 24, 26, 8);
    ctx2d.fillRect(33, 15, 8, 26);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WARD DIRECTORY', 66, 38, w - 84);

    const rows = [
      ['1F', 'EMERGENCY & TRIAGE', '#FF5A5F'],
      ['2F', 'SURGICAL WARD A', '#2299A8'],
      ['3F', 'MATERNITY & PEDS', '#3B8C5A'],
      ['4F', 'CARDIOLOGY & ICU', '#F2B83B'],
      ['B1', 'RADIOLOGY & MRI', '#6DA4E8']
    ];
    rows.forEach(([fl, label, col], idx) => {
      const ry = 104 + idx * 72;
      ctx2d.fillStyle = 'rgba(255,255,255,0.08)';
      ctx2d.fillRect(22, ry, w - 44, 56);
      ctx2d.fillStyle = col;
      ctx2d.fillRect(22, ry, 14, 56);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText(fl, 48, ry + 29, 54);
      ctx2d.font = '600 22px sans-serif';
      ctx2d.fillStyle = '#DCE8F0';
      ctx2d.fillText(label, 114, ry + 29, w - 150);
    });
    ctx2d.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
  }, {
    width: 512, height: 512, transparent: false, roughness: 0.28, metalness: 0.04,
    emissive: '#D6F5FF', emissiveIntensity: nightMode ? 0.65 : 0.08,
    dayEmissive: '#D6F5FF', dayEmissiveIntensity: 0.08,
    nightEmissive: '#D6F5FF', nightEmissiveIntensity: 0.65
  });

  const matBackDecal = makeCanvasDecal('mat_back_service_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#26323C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7D91A3';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#2299A8';
    ctx2d.fillRect(28, 30, w - 56, 48);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CORRIDOR ZONE B', w * 0.5, 54, w - 72);
    ctx2d.fillStyle = '#CFD9E2';
    ctx2d.font = '600 20px sans-serif';
    ctx2d.fillText('QUIET ZONE • PLEASE LOWER VOICE', w * 0.5, 116, w - 56);
    ctx2d.fillStyle = '#8FA4B8';
    ctx2d.font = '500 18px sans-serif';
    ctx2d.fillText('FACILITIES EXT. 4100', w * 0.5, 160, w - 56);
  }, { width: 512, height: 224, transparent: false, roughness: 0.45, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_body) matByName.mat_sign_body.color.set(p.body);
    if (matByName.mat_sign_header) matByName.mat_sign_header.color.set(p.header);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_blade_body) matByName.mat_blade_body.color.set(p.bladeBg);
    if (matByName.mat_blade_stripe) matByName.mat_blade_stripe.color.set(p.bladeStripe);
    if (matByName.mat_plinth_rubber) matByName.mat_plinth_rubber.color.set(p.rubber);
    if (matByName.mat_stanchion_steel) matByName.mat_stanchion_steel.color.set(p.steel);
    if (matByName.mat_status_glow) {
      matByName.mat_status_glow.color.set(gHex);
      setDayEmissive(matByName.mat_status_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_status_glow, gHex, 1.45);
    }
    if (matByName.mat_directory_decal) {
      setDayEmissive(matByName.mat_directory_decal, '#D6F5FF', 0.08);
      setNightEmissive(matByName.mat_directory_decal, '#D6F5FF', 0.65);
    }
  });

  // 1. Weighted Floor Plinth Assembly
  const padGeo = makeRoundedBox(L.plinthW + 0.036 * S, L.padH, L.plinthD + 0.036 * S, 0.014 * S, {
    segments: 2, smoothness: L.smoothness, flatY: true
  });
  const padMesh = markNamedPart(makeMesh('plinth_rubber_pad', padGeo, matRubber));
  padMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.88, taperAnchor: 'bottom'
  }));
  const plinthMesh = markNamedPart(makeMesh('plinth_base', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.padH + L.plinthH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.16 * S, 0.038 * S, L.pylonD + 0.09 * S, 0.012 * S, {
    segments: 2, smoothness: L.smoothness
  }));
  const plinthCollar = makeMesh('plinth_top_collar', plinthCollarGeo, matSteel);
  plinthCollar.position.set(0, L.padH + L.plinthH + 0.006 * S, 0);
  animGroup.add(plinthCollar);
  plinthCollarGeo.dispose();

  const anchorBoltGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.012 * S], [0.012 * S, 0.018 * S], [0, 0.018 * S]
  ], 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matSteel);
      bolt.position.set(sx * (L.plinthW * 0.38), L.padH + L.plinthH - 0.012 * S, sz * (L.plinthD * 0.34));
      animGroup.add(bolt);
    }
  }
  anchorBoltGeo.dispose();

  // 2. Twin Brushed-Steel Stanchion Rails & Central Pylon Body
  const stanchionTopY = L.crownBotY + 0.024 * S;
  const stanchionBotY = L.padH + L.plinthH * 0.65;
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const railGeo = makeTaperedTube(
      [[sx * L.stanchionX, stanchionBotY, 0], [sx * L.stanchionX, (stanchionBotY + stanchionTopY) * 0.5, 0], [sx * L.stanchionX, stanchionTopY, 0]],
      [L.rStanchion, L.rStanchion, L.rStanchion],
      { tubularSeg: 8, radialSeg: 12, capEnds: true }
    );
    const railMesh = markNamedPart(makeMesh(`stanchion_rail_${sideTag}`, railGeo, matSteel));
    animGroup.add(railMesh);
    railGeo.dispose();

    const stripGeo = makeRoundedBox(0.012 * S, L.pylonH * 0.86, 0.016 * S, 0.004 * S, { segments: 1, smoothness: 2.2 });
    const stripMesh = makeMesh(`stanchion_glow_strip_${sideTag}`, stripGeo, matGlow, false);
    stripMesh.position.set(sx * (L.pylonW * 0.5 + 0.008 * S), L.pylonBotY + L.pylonH * 0.5, L.pylonD * 0.32);
    animGroup.add(stripMesh);
    stripGeo.dispose();
  }

  const pylonGeo = makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.018 * S, {
    segments: 2, smoothness: L.smoothness
  });
  const pylonMesh = markNamedPart(makeMesh('pylon_spine_body', pylonGeo, matBody));
  pylonMesh.position.set(0, L.pylonBotY + L.pylonH * 0.5, 0);
  animGroup.add(pylonMesh);
  pylonGeo.dispose();

  // 3. Recessed Front Directory Frame + Protective Glass + Backlit Canvas Decal
  const dirFrameD = 0.036 * S;
  const dirRecessD = 0.018 * S;
  const dirFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.dirPanelW + 0.032 * S, L.dirPanelH + 0.032 * S, dirFrameD,
    0.018 * S, dirRecessD, 0.006 * S, { face: '+z' }
  ));
  const dirFrame = markNamedPart(makeMesh('directory_recess_frame', dirFrameGeo, matTrim));
  dirFrame.position.set(0, L.dirPanelCenterY, L.pylonD * 0.5 + dirFrameD * 0.5 - 0.008 * S);
  animGroup.add(dirFrame);
  dirFrameGeo.dispose();

  mountSurfaceDecal('directory_screen_decal', dirFrame, matDirDecal, [L.dirPanelW - 0.008 * S, L.dirPanelH - 0.008 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: dirRecessD,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.dirPanelW - 0.004 * S, L.dirPanelH - 0.004 * S, 0.006 * S, 0.002 * S, {
    segments: 1, smoothness: 2.2
  });
  const glassMesh = makeMesh('directory_glass_cover', glassGeo, matGlass, false);
  glassMesh.position.set(0, L.dirPanelCenterY, L.pylonD * 0.5 + dirFrameD - 0.013 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 4. Back-Side Service & Corridor Info Panel (Polished Back-3/4 View)
  const backPlateW = L.pylonW * 0.84;
  const backPlateH = 0.24 * S;
  const backPlateD = 0.018 * S;
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(backPlateW, backPlateH, backPlateD, 0.006 * S, {
    segments: 1, smoothness: L.smoothness
  }));
  const backPlate = markNamedPart(makeMesh('back_service_panel', backPlateGeo, matTrim));
  backPlate.position.set(0, L.dirPanelCenterY + 0.04 * S, -L.pylonD * 0.5 - backPlateD * 0.5 + 0.005 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  mountSurfaceDecal('back_corridor_info_decal', backPlate, matBackDecal, [backPlateW * 0.90, backPlateH * 0.84], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const louverGeo = makeRoundedBox(backPlateW * 0.72, 0.012 * S, 0.014 * S, 0.004 * S, { segments: 1, smoothness: 2.2 });
  for (let li = 0; li < 3; li++) {
    const louver = makeMesh(`back_vent_louver_${li + 1}`, louverGeo, matSteel);
    louver.position.set(0, L.pocketY + 0.04 * S + li * 0.028 * S, -L.pylonD * 0.5 - 0.004 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 5. Cantilevered Directional Arrow Blades (bladeCount: 2..4)
  const WARD_SIGNS = [
    { dir: 1,  code: 'WARD A', title: 'ICU & CARDIOLOGY', stripe: '#2299A8' },
    { dir: -1, code: 'ER',     title: 'EMERGENCY TRAUMA', stripe: '#D94B56' },
    { dir: 1,  code: 'LAB 2',  title: 'RADIOLOGY & MRI',  stripe: '#3B8C5A' },
    { dir: -1, code: 'RX',     title: 'PHARMACY & LAB',   stripe: '#E09626' }
  ];

  const halfBH = L.bladeH * 0.5;
  const tipLen = 0.095 * S;
  const clampW = L.stanchionX * 2 + L.rStanchion * 2 + 0.028 * S;
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(clampW, L.bladeH * 0.52, L.pylonD + 0.026 * S, 0.010 * S, {
    segments: 2, smoothness: L.smoothness
  }));
  const clampBoltGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (let i = 0; i < L.bladeCount; i++) {
    const entry = WARD_SIGNS[i % WARD_SIGNS.length];
    const dir = entry.dir; // +1 points +X (viewer left), -1 points -X (viewer right)
    const by = L.bladeZoneTopY - i * L.bladeStepY;

    const clampMesh = makeMesh(`blade_clamp_${i + 1}`, clampGeo, matSteel);
    clampMesh.position.set(0, by, 0);
    animGroup.add(clampMesh);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cb = makeMesh(`blade_clamp_bolt_${i + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampBoltGeo, matTrim);
        cb.position.set(sx * (L.stanchionX + 0.008 * S), by, sz * (L.pylonD * 0.5 + 0.012 * S));
        animGroup.add(cb);
      }
    }

    const rootX = -dir * (L.stanchionX * 0.35);
    const bodyEndX = dir * (L.bladeLen - tipLen);
    const tipX = dir * L.bladeLen;
    const pts = dir > 0
      ? [[rootX, -halfBH], [bodyEndX, -halfBH], [tipX, 0], [bodyEndX, halfBH], [rootX, halfBH]]
      : [[rootX, halfBH], [bodyEndX, halfBH], [tipX, 0], [bodyEndX, -halfBH], [rootX, -halfBH]];

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.bladeThick, 0.007 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const bladeMesh = markNamedPart(makeMesh(`ward_blade_${i + 1}`, bladeGeo, matBlade));
    bladeMesh.position.set(0, by, L.pylonD * 0.5 + L.bladeThick * 0.5 + 0.006 * S);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const stripeGeo = makeRoundedBox(0.032 * S, L.bladeH - 0.018 * S, L.bladeThick + 0.006 * S, 0.006 * S, {
      segments: 1, smoothness: 2.2
    });
    const stripeMesh = makeMesh(`ward_blade_stripe_${i + 1}`, stripeGeo, matBladeStripe);
    stripeMesh.position.set(rootX + dir * 0.034 * S, by, L.pylonD * 0.5 + L.bladeThick * 0.5 + 0.006 * S);
    animGroup.add(stripeMesh);
    stripeGeo.dispose();

    const drawBladeFace = (ctx2d, w, h, flipArrow) => {
      ctx2d.fillStyle = pal.bladeBg;
      ctx2d.fillRect(0, 0, w, h);
      const arrowRight = flipArrow ? (dir < 0) : (dir > 0);
      const badgeX = arrowRight ? 16 : w - 126;
      ctx2d.fillStyle = entry.stripe;
      ctx2d.fillRect(badgeX, 16, 110, h - 32);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(entry.code, badgeX + 55, h * 0.5, 96);

      ctx2d.fillStyle = '#182A36';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = arrowRight ? 'left' : 'right';
      const textX = arrowRight ? 142 : w - 142;
      ctx2d.fillText(entry.title, textX, h * 0.5, w - 230);

      const ax = arrowRight ? w - 46 : 46;
      ctx2d.fillStyle = entry.stripe;
      ctx2d.beginPath();
      if (arrowRight) {
        ctx2d.moveTo(ax - 18, h * 0.5 - 20);
        ctx2d.lineTo(ax + 18, h * 0.5);
        ctx2d.lineTo(ax - 18, h * 0.5 + 20);
      } else {
        ctx2d.moveTo(ax + 18, h * 0.5 - 20);
        ctx2d.lineTo(ax - 18, h * 0.5);
        ctx2d.lineTo(ax + 18, h * 0.5 + 20);
      }
      ctx2d.closePath();
      ctx2d.fill();
    };

    const matBladeFront = makeCanvasDecal(`mat_blade_front_${i + 1}`, (ctx2d, w, h) => drawBladeFace(ctx2d, w, h, false), {
      width: 512, height: 128, transparent: false, roughness: 0.36, metalness: 0.04
    });
    const matBladeBack = makeCanvasDecal(`mat_blade_back_${i + 1}`, (ctx2d, w, h) => drawBladeFace(ctx2d, w, h, true), {
      width: 512, height: 128, transparent: false, roughness: 0.36, metalness: 0.04
    });

    const decalW = (L.bladeLen - tipLen) * 0.78;
    const decalH = L.bladeH * 0.76;
    const decalOffsetX = dir * ((L.bladeLen - tipLen) * 0.04);

    mountSurfaceDecal(`ward_blade_decal_f_${i + 1}`, bladeMesh, matBladeFront, [decalW, decalH], {
      face: '+z',
      offsetUV: [decalOffsetX, 0],
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
    mountSurfaceDecal(`ward_blade_decal_b_${i + 1}`, bladeMesh, matBladeBack, [decalW, decalH], {
      face: '-z',
      offsetUV: [-decalOffsetX, 0],
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }
  clampGeo.dispose();
  clampBoltGeo.dispose();

  // 6. Crown Header Cap & Optional Status Beacon + Lower Brochure Pocket
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.16 * S, L.crownH, L.pylonD + 0.045 * S, 0.022 * S, {
    segments: 2, smoothness: L.smoothness
  }));
  const crownMesh = markNamedPart(makeMesh('sign_crown_header', crownGeo, matHeader));
  crownMesh.position.set(0, L.crownBotY + L.crownH * 0.5, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  let topSocketY = L.crownBotY + L.crownH;

  if (L.hasStatusBeacon) {
    const collarGeo = makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.095 * S, 0.022 * S], [0.078 * S, 0.045 * S], [0, 0.045 * S]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('beacon_base_collar', collarGeo, matSteel));
    collarMesh.position.set(0, L.crownBotY + L.crownH - 0.010 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const ringGeo = makeLatheProfile([
      [0, 0], [0.072 * S, 0], [0.076 * S, 0.024 * S], [0.068 * S, 0.042 * S], [0, 0.042 * S]
    ], 16);
    const ringMesh = makeMesh('beacon_glow_ring', ringGeo, matGlow, false);
    ringMesh.position.set(0, L.crownBotY + L.crownH + 0.028 * S, 0);
    animGroup.add(ringMesh);
    ringGeo.dispose();

    const cArm = 0.068 * S;
    const cBar = 0.024 * S;
    const crossPts = [
      [-cBar, cArm], [cBar, cArm], [cBar, cBar], [cArm, cBar],
      [cArm, -cBar], [cBar, -cBar], [cBar, -cArm], [-cBar, -cArm],
      [-cBar, -cBar], [-cArm, -cBar], [-cArm, cBar], [-cBar, cBar]
    ];
    const crossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crossPts, 0.036 * S, 0.006 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
    }));
    const crossMesh = markNamedPart(makeMesh('beacon_medical_cross', crossGeo, matGlow, false));
    crossMesh.position.set(0, L.crownBotY + L.crownH + 0.135 * S, 0);
    animGroup.add(crossMesh);
    crossGeo.dispose();

    const domeGeo = makeRoundedBox(0.185 * S, 0.175 * S, 0.088 * S, 0.032 * S, {
      segments: 2, smoothness: L.smoothness
    });
    const domeMesh = makeMesh('beacon_acrylic_dome', domeGeo, matGlass, false);
    domeMesh.position.set(0, L.crownBotY + L.crownH + 0.135 * S, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    topSocketY = L.crownBotY + L.crownH + 0.225 * S;

    const pocketW = L.dirPanelW * 0.62;
    const pocketH = 0.13 * S;
    const pocketD = 0.056 * S;
    const pocketGeo = bakeConvexEdgeHighlight(makeRecessedPanel(pocketW, pocketH, pocketD, 0.012 * S, pocketH * 0.72, 0.006 * S, {
      upAxis: '+y'
    }));
    const pocketMesh = markNamedPart(makeMesh('brochure_map_pocket', pocketGeo, matTrim));
    pocketMesh.position.set(0, L.pocketY, L.pylonD * 0.5 + pocketD * 0.5 - 0.006 * S);
    animGroup.add(pocketMesh);
    pocketGeo.dispose();

    const leafletGeo = makeRoundedBox(pocketW * 0.40, 0.16 * S, 0.007 * S, 0.002 * S, { segments: 1, smoothness: 2.2 });
    for (const [li, lx, rotZ] of [[1, -pocketW * 0.18, 0.04], [2, pocketW * 0.16, -0.05]]) {
      const leaf = makeMesh(`hospital_map_leaflet_${li}`, leafletGeo, matPaper);
      leaf.position.set(lx, L.pocketY + 0.035 * S, L.pylonD * 0.5 + pocketD * 0.45);
      leaf.rotation.set(-0.08, 0, rotZ);
      animGroup.add(leaf);
    }
    leafletGeo.dispose();
  } else {
    const capPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.06 * S, 0.032 * S, L.pylonD + 0.012 * S, 0.008 * S, {
      segments: 2, smoothness: L.smoothness
    }));
    const capPlate = markNamedPart(makeMesh('crown_finisher_plate', capPlateGeo, matSteel));
    capPlate.position.set(0, L.crownBotY + L.crownH + 0.012 * S, 0);
    animGroup.add(capPlate);
    capPlateGeo.dispose();
    topSocketY = L.crownBotY + L.crownH + 0.028 * S;
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.14 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.pocketY, L.pylonD * 0.5 + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([padMesh, plinthMesh], {
    name: 'col_sign_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_sign_body',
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