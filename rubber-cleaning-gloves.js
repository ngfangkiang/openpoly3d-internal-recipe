// Asset: rubber_cleaning_gloves | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Pair of sculpted vinyl-chibi rubber cleaning gloves on brushed-steel drying stands with countertop drip plinth
// Knobs: colorway, accentColor, cuffLength, hasSpongeCaddy, hasSoapBubbles, nightMode, scale

export const meta = {
  id: 'rubber_cleaning_gloves',
  name: 'Rubber Cleaning Gloves',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'commercial_product', 'customizable_colorway'],
  sceneTags: ['cleaning', 'gloves', 'rubber', 'household', 'kitchen', 'ecommerce', 'product', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the glove pair for floating product callouts, badges, or status icons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'marigold_yellow',
      options: ['marigold_yellow', 'coral_pink', 'aqua_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cuffLength: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.34,
      step: 0.04
    },
    hasSpongeCaddy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSoapBubbles: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Marigold Pair',
      values: { colorway: 'marigold_yellow', accentColor: '', cuffLength: 0.24, hasSpongeCaddy: true, hasSoapBubbles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Aqua Gloves Only',
      values: { colorway: 'aqua_mint', accentColor: '', cuffLength: 0.18, hasSpongeCaddy: false, hasSoapBubbles: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Long Coral Gauntlets',
      values: { colorway: 'coral_pink', accentColor: '', cuffLength: 0.34, hasSpongeCaddy: true, hasSoapBubbles: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Suds Showcase',
      values: { colorway: 'aqua_mint', accentColor: '#00E5FF', cuffLength: 0.26, hasSpongeCaddy: true, hasSoapBubbles: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Marigold & Suds',
      values: { colorway: 'marigold_yellow', accentColor: '#FF9E2C', cuffLength: 0.30, hasSpongeCaddy: false, hasSoapBubbles: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dish_soap_pump_bottle',
    'kitchen_scrub_brush',
    'plastic_cleaning_bucket',
    'microfiber_towel_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['marigold_yellow', 'coral_pink', 'aqua_mint'], 'marigold_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cuffLength = clamp(options.cuffLength, 0.18, 0.34, 0.24);
  const hasSpongeCaddy = options.hasSpongeCaddy !== undefined ? Boolean(options.hasSpongeCaddy) : true;
  const hasSoapBubbles = options.hasSoapBubbles !== undefined ? Boolean(options.hasSoapBubbles) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, cuffLength, hasSpongeCaddy, hasSoapBubbles, nightMode, scale: S
  });

  const PALETTES = {
    marigold_yellow: { rubber: '#F4C430', grip: '#D99B16', trim: '#FFF6E5', plinth: '#E8E4DC', steel: '#BCC6D2', glow: '#38D9FF' },
    coral_pink:      { rubber: '#F06A82', grip: '#CC4660', trim: '#FFE8EC', plinth: '#EAE4E2', steel: '#C2C8D0', glow: '#FF8A80' },
    aqua_mint:       { rubber: '#38B6A8', grip: '#228A7E', trim: '#E6F9F6', plinth: '#E2EAEB', steel: '#B8C4D0', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.marigold_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const footH = 0.024 * S;
  const plinthW = 0.86 * S;
  const plinthH = 0.115 * S;
  const plinthD = 0.56 * S;
  const plinthTopY = footH + plinthH;
  const trayFloorY = plinthTopY + 0.008 * S;
  const cuffH = cuffLength * S;
  const palmH = 0.195 * S;
  const fingerMaxLen = 0.160 * S;
  const gloveBaseY = trayFloorY + 0.055 * S;
  const gloveTopY = gloveBaseY + cuffH + palmH + fingerMaxLen;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthTopY, trayFloorY,
    cuffH, palmH, fingerMaxLen, gloveBaseY, gloveTopY
  });

  const matRubber = makeMat('mat_glove_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.38,
    metalness: 0.04,
    hdrClearcoat: 0.52,
    hdrClearcoatRoughness: 0.26,
    microKind: 'rubber'
  });
  const matGrip = makeMat('mat_glove_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.62,
    metalness: 0.02,
    microKind: 'knurled_grip'
  });
  const matCuffBand = makeMat('mat_glove_cuff_band', 'cloth_accent', {
    color: pal.trim,
    roughness: 0.50,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_stand_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matPlinth = makeMat('mat_plinth_ceramic', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.84,
    metalness: 0.03,
    microKind: 'stone'
  });
  const matFootRubber = makeMat('mat_plinth_foot', 'secondary_trim', {
    color: '#3A414A',
    roughness: 0.86,
    metalness: 0.03,
    microKind: 'rubber'
  });
  const matSpongeFoam = makeMat('mat_sponge_foam', 'cloth_accent', {
    color: '#F7DC6F',
    roughness: 0.90,
    metalness: 0.0,
    microKind: 'cork'
  });
  const matSpongeScrub = makeMat('mat_sponge_scrub', 'secondary_trim', {
    color: '#3B8C5A',
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'woven_basket'
  });
  const matBubbleGlass = makeMat('mat_bubble_glass', 'glass_clear', {
    color: '#D8F5FF',
    roughness: 0.08,
    metalness: 0.14,
    transparent: true,
    opacity: 0.56,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_accent_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.marigold_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_glove_rubber) matByName.mat_glove_rubber.color.set(p.rubber);
    if (matByName.mat_glove_grip) matByName.mat_glove_grip.color.set(p.grip);
    if (matByName.mat_glove_cuff_band) matByName.mat_glove_cuff_band.color.set(p.trim);
    if (matByName.mat_plinth_ceramic) matByName.mat_plinth_ceramic.color.set(p.plinth);
    if (matByName.mat_stand_steel) matByName.mat_stand_steel.color.set(p.steel);
    if (matByName.mat_accent_glow) {
      matByName.mat_accent_glow.color.set(gHex);
      setDayEmissive(matByName.mat_accent_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_accent_glow, gHex, 1.45);
    }
  });

  const plinthBodyGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness);
  const plinthBody = markNamedPart(makeMesh('plinth_body', plinthBodyGeo, matPlinth));
  plinthBody.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthBody);
  plinthBodyGeo.dispose();

  const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.008 * S, 0.11 * S, 0.010 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFootRubber);
      foot.position.set(sx * (L.plinthW * 0.39), L.footH * 0.5 + 0.004 * S, sz * (L.plinthD * 0.37));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const dripTrayGeo = makeRecessedPanel(L.plinthW * 0.86, 0.036 * S, L.plinthD * 0.78, 0.030 * S, 0.020 * S, 0.008 * S, { upAxis: '+y' });
  const dripTray = markNamedPart(makeMesh('plinth_drip_tray', dripTrayGeo, matPlinth));
  dripTray.position.set(0, L.plinthTopY + 0.004 * S, 0);
  animGroup.add(dripTray);
  dripTrayGeo.dispose();

  const rearDrainGeo = makeRecessedPanel(L.plinthW * 0.54, L.plinthH * 0.52, 0.032 * S, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' });
  const rearDrain = makeMesh('plinth_rear_drain', rearDrainGeo, matFootRubber);
  rearDrain.position.set(0, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 + 0.008 * S);
  animGroup.add(rearDrain);
  rearDrainGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.plinthW * 0.56, 0.012 * S, 0.018 * S, 0.004 * S, 2, 2.4);
  const ledStrip = makeMesh('plinth_led_strip', ledStripGeo, matGlow, false);
  ledStrip.position.set(0, L.footH + 0.018 * S, L.plinthD * 0.5 - 0.002 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.076 * S, 0.032 * S, 0.010 * S, 2, 2.6));
  const plaqueBezel = markNamedPart(makeMesh('plaque_bezel', plaqueBezelGeo, matSteel));
  mountOnBounds(plaqueBezel, plinthBody, '+z', 0.010 * S, [0, 0.008 * S, 0], animGroup);
  plaqueBezelGeo.dispose();

  const matPlaque = makeCanvasDecal('mat_glove_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2430';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(58, h * 0.52, 20, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CLEANING GLOVES', 96, h * 0.40, w - 120);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('NON-SLIP GRIP · LATEX', 96, h * 0.72, w - 120);
  }, {
    width: 512,
    height: 144,
    transparent: false,
    roughness: 0.28,
    metalness: 0.12,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  mountSurfaceDecal('glove_plaque_face', plaqueBezel, matPlaque, [0.26 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const standCollarGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.068 * S, 0.012 * S],
    [0.050 * S, 0.024 * S],
    [0.028 * S, 0.038 * S],
    [0, 0.038 * S]
  ], 18);

  const cuffRimGeo = new THREE.TorusGeometry(0.088 * S, 0.014 * S, 10, 22);
  cuffRimGeo.rotateX(Math.PI * 0.5);
  cuffRimGeo.scale(1.0, 1.0, 0.68);

  const cuffBandGeo = new THREE.TorusGeometry(0.083 * S, 0.008 * S, 8, 22);
  cuffBandGeo.rotateX(Math.PI * 0.5);
  cuffBandGeo.scale(1.0, 1.0, 0.68);

  const hangLoopGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 14);

  const cuffGeo = makeLoftSurface(
    [[0, 0.010 * S, 0], [0, L.cuffH * 0.38, 0], [0, L.cuffH * 0.76, 0], [0, L.cuffH, 0]],
    [
      { t: 0.0, profile: 'circle', scaleX: 0.088 * S, scaleY: 0.058 * S },
      { t: 0.38, profile: 'circle', scaleX: 0.076 * S, scaleY: 0.050 * S },
      { t: 0.76, profile: 'circle', scaleX: 0.064 * S, scaleY: 0.042 * S },
      { t: 1.0, profile: 'circle', scaleX: 0.076 * S, scaleY: 0.046 * S }
    ],
    { tubularSeg: 14, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  );

  const palmGeo = makeLoftSurface(
    [
      [0, L.cuffH - 0.018 * S, 0],
      [0, L.cuffH + L.palmH * 0.35, 0.004 * S],
      [0, L.cuffH + L.palmH * 0.75, 0.006 * S],
      [0, L.cuffH + L.palmH, 0.004 * S]
    ],
    [
      { t: 0.0, profile: 'circle', scaleX: 0.076 * S, scaleY: 0.046 * S },
      { t: 0.35, profile: 'circle', scaleX: 0.098 * S, scaleY: 0.049 * S },
      { t: 0.75, profile: 'circle', scaleX: 0.096 * S, scaleY: 0.045 * S },
      { t: 1.0, profile: 'circle', scaleX: 0.088 * S, scaleY: 0.036 * S }
    ],
    { tubularSeg: 12, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  );

  const gripRibGeo = makeRoundedBox(0.112 * S, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.4);
  const knuckleBarGeo = makeRoundedBox(0.148 * S, 0.026 * S, 0.024 * S, 0.010 * S, 2, 2.3);

  const gloveConfigs = [
    { side: 'l', gx: -0.165 * S, gz: -0.022 * S, yaw: 0.14, roll: 0.045, outerSgn: -1 },
    { side: 'r', gx: 0.105 * S, gz: 0.026 * S, yaw: -0.17, roll: -0.04, outerSgn: 1 }
  ];

  for (const cfg of gloveConfigs) {
    const { side, gx, gz, yaw, roll, outerSgn } = cfg;

    const standCollar = makeMesh(`stand_collar_${side}`, standCollarGeo, matSteel);
    standCollar.position.set(gx, L.trayFloorY - 0.004 * S, gz);
    animGroup.add(standCollar);

    const rodTopY = L.gloveBaseY + L.cuffH * 0.72;
    const standRodGeo = makeTaperedTube(
      [[gx, L.trayFloorY - 0.008 * S, gz], [gx, rodTopY, gz]],
      [0.016 * S, 0.014 * S],
      8, 10, { capEnds: true }
    );
    const standRod = makeMesh(`stand_rod_${side}`, standRodGeo, matSteel);
    animGroup.add(standRod);
    standRodGeo.dispose();

    const gloveGroup = markNamedPart(makeGroup(`glove_${side}_group`));
    gloveGroup.position.set(gx, L.gloveBaseY, gz);
    gloveGroup.rotation.set(0, yaw, roll);
    animGroup.add(gloveGroup);

    const cuffRim = makeMesh(`glove_cuff_rim_${side}`, cuffRimGeo, matRubber);
    cuffRim.position.set(0, 0.014 * S, 0);
    gloveGroup.add(cuffRim);

    const cuffBand = makeMesh(`glove_cuff_band_${side}`, cuffBandGeo, matCuffBand);
    cuffBand.position.set(0, 0.044 * S, 0);
    gloveGroup.add(cuffBand);

    const hangLoop = makeMesh(`glove_hang_loop_${side}`, hangLoopGeo, matCuffBand);
    hangLoop.position.set(outerSgn * 0.094 * S, 0.022 * S, 0);
    gloveGroup.add(hangLoop);

    const cuffMesh = makeMesh(`glove_cuff_${side}`, cuffGeo, matRubber);
    gloveGroup.add(cuffMesh);

    const palmMesh = makeMesh(`glove_palm_${side}`, palmGeo, matRubber);
    gloveGroup.add(palmMesh);

    for (let rIdx = 0; rIdx < 4; rIdx++) {
      const rib = makeMesh(`glove_grip_rib_${side}_${rIdx + 1}`, gripRibGeo, matGrip);
      rib.position.set(0, L.cuffH + L.palmH * (0.28 + rIdx * 0.16), 0.044 * S);
      gloveGroup.add(rib);
    }

    const knuckleBar = makeMesh(`glove_knuckle_bar_${side}`, knuckleBarGeo, matRubber);
    knuckleBar.position.set(0, L.cuffH + L.palmH * 0.84, -0.032 * S);
    gloveGroup.add(knuckleBar);

    const fingerSpecs = [
      { key: 'pinky',  x: -outerSgn * 0.068 * S, len: 0.115 * S, rBase: 0.018 * S, curlZ: 0.020 * S, splayX: -outerSgn * 0.012 * S },
      { key: 'ring',   x: -outerSgn * 0.023 * S, len: 0.145 * S, rBase: 0.020 * S, curlZ: 0.026 * S, splayX: -outerSgn * 0.004 * S },
      { key: 'middle', x: outerSgn * 0.022 * S,  len: 0.160 * S, rBase: 0.021 * S, curlZ: 0.028 * S, splayX: outerSgn * 0.003 * S },
      { key: 'index',  x: outerSgn * 0.066 * S,  len: 0.142 * S, rBase: 0.020 * S, curlZ: 0.024 * S, splayX: outerSgn * 0.012 * S }
    ];

    const yFingerRoot = L.cuffH + L.palmH - 0.022 * S;
    for (const f of fingerSpecs) {
      const fPts = [
        [f.x, yFingerRoot, 0.002 * S],
        [f.x + f.splayX * 0.35, yFingerRoot + f.len * 0.42, f.curlZ * 0.30],
        [f.x + f.splayX * 0.72, yFingerRoot + f.len * 0.78, f.curlZ * 0.72],
        [f.x + f.splayX, yFingerRoot + f.len, f.curlZ]
      ];
      const fRadii = [f.rBase, f.rBase * 0.92, f.rBase * 0.84, f.rBase * 0.72];
      const fGeo = makeTaperedTube(fPts, fRadii, 10, 10, { capEnds: true });
      const fMesh = makeMesh(`glove_finger_${f.key}_${side}`, fGeo, matRubber);
      gloveGroup.add(fMesh);
      fGeo.dispose();
    }

    const thumbPts = [
      [outerSgn * 0.064 * S, L.cuffH + L.palmH * 0.30, 0.008 * S],
      [outerSgn * 0.110 * S, L.cuffH + L.palmH * 0.54, 0.022 * S],
      [outerSgn * 0.136 * S, L.cuffH + L.palmH * 0.76, 0.034 * S],
      [outerSgn * 0.148 * S, L.cuffH + L.palmH * 0.94, 0.042 * S]
    ];
    const thumbGeo = makeTaperedTube(thumbPts, [0.025 * S, 0.022 * S, 0.019 * S, 0.015 * S], 10, 10, { capEnds: true });
    const thumbMesh = makeMesh(`glove_thumb_${side}`, thumbGeo, matRubber);
    gloveGroup.add(thumbMesh);
    thumbGeo.dispose();
  }

  standCollarGeo.dispose();
  cuffRimGeo.dispose();
  cuffBandGeo.dispose();
  hangLoopGeo.dispose();
  cuffGeo.dispose();
  palmGeo.dispose();
  gripRibGeo.dispose();
  knuckleBarGeo.dispose();

  if (hasSpongeCaddy) {
    const railPts = [
      [0.235 * S, L.trayFloorY - 0.006 * S, -0.14 * S],
      [0.235 * S, L.trayFloorY + 0.056 * S, -0.12 * S],
      [0.235 * S, L.trayFloorY + 0.056 * S, 0.12 * S],
      [0.235 * S, L.trayFloorY - 0.006 * S, 0.14 * S]
    ];
    const caddyRailGeo = makeTaperedTube(railPts, 0.008 * S, 12, 8, { capEnds: true });
    const caddyRail = markNamedPart(makeMesh('caddy_divider_rail', caddyRailGeo, matSteel));
    animGroup.add(caddyRail);
    caddyRailGeo.dispose();

    const spongeGroup = markNamedPart(makeGroup('scrub_sponge_group'));
    spongeGroup.position.set(0.308 * S, L.trayFloorY - 0.002 * S, 0.012 * S);
    spongeGroup.rotation.set(0, -0.10, 0);
    animGroup.add(spongeGroup);

    const spongeFoamGeo = makeRoundedBox(0.118 * S, 0.046 * S, 0.168 * S, 0.014 * S, 2, 2.4);
    const spongeFoam = makeMesh('scrub_sponge_foam', spongeFoamGeo, matSpongeFoam);
    spongeFoam.position.set(0, 0.023 * S, 0);
    spongeGroup.add(spongeFoam);
    spongeFoamGeo.dispose();

    const spongePadGeo = makeRoundedBox(0.112 * S, 0.016 * S, 0.162 * S, 0.006 * S, 2, 2.4);
    const spongePad = makeMesh('scrub_sponge_pad', spongePadGeo, matSpongeScrub);
    spongePad.position.set(0, 0.050 * S, 0);
    spongeGroup.add(spongePad);
    spongePadGeo.dispose();
  }

  if (hasSoapBubbles) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-0.02 * S, L.gloveTopY + 0.045 * S, 0.04 * S], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
    }));

    const rHeroBubble = 0.054 * S;
    const heroBubbleGeo = new THREE.SphereGeometry(rHeroBubble, 16, 12);
    const heroBubble = makeMesh('soap_bubble_hero', heroBubbleGeo, matBubbleGlass, false);
    heroBubble.userData.allowFloat = true;
    corePivot.add(heroBubble);
    heroBubbleGeo.dispose();

    const rCoreSheen = 0.019 * S;
    const coreSheenGeo = new THREE.SphereGeometry(rCoreSheen, 10, 8);
    const coreSheen = makeMesh('soap_bubble_core', coreSheenGeo, matGlow, false);
    coreSheen.userData.allowFloat = true;
    corePivot.add(coreSheen);
    coreSheenGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [-0.02 * S, L.gloveBaseY + L.cuffH + L.palmH * 0.72, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.65 }
    }));

    const orbitBubbles = [
      { id: 1, x: -0.34 * S, y: 0.14 * S, z: 0.10 * S, r: 0.036 * S },
      { id: 2, x: 0.30 * S,  y: 0.18 * S, z: -0.08 * S, r: 0.028 * S },
      { id: 3, x: -0.24 * S, y: -0.06 * S, z: -0.18 * S, r: 0.022 * S }
    ];
    for (const ob of orbitBubbles) {
      const bGeo = new THREE.SphereGeometry(ob.r, 12, 10);
      const bMesh = makeMesh(`soap_bubble_orbit_${ob.id}`, bGeo, matBubbleGlass, false);
      bMesh.position.set(ob.x, ob.y, ob.z);
      bMesh.userData.allowFloat = true;
      ringPivot.add(bMesh);
      bGeo.dispose();
    }
  }

  addSocket('label_anchor', animGroup, [0, L.gloveTopY + 0.15 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_rubber_gloves_showcase',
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