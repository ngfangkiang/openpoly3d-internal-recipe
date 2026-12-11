// Asset: hard_cooler_chest | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Rotomolded outdoor hard cooler with hollow insulated cavity, hinged lid, T-latches, rope handles, drain plug & chilled drinks.

export const meta = {
  id: 'hard_cooler_chest',
  name: 'Hard Cooler Chest',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'cooler', 'chest', 'picnic', 'beach', 'survival', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside insulated cooler cavity for chilled beverages, rations, or ice packs',
    top_stack: 'Top center of cooler lid for stacking camp mugs, lanterns, or picnic gear',
    cup_slot_1: 'Left molded cup holder recess on the cooler lid',
    cup_slot_2: 'Right molded cup holder recess on the cooler lid'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_teal',
      options: ['alpine_teal', 'expedition_tan', 'sunset_coral', 'midnight_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coolerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.56,
      max: 0.98,
      step: 0.04
    },
    hasIceAndDrinks: {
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
      label: 'Alpine Teal 65QT',
      values: { colorway: 'alpine_teal', accentColor: '', coolerWidth: 0.76, hasIceAndDrinks: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Day Cooler',
      values: { colorway: 'sunset_coral', accentColor: '', coolerWidth: 0.56, hasIceAndDrinks: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Expedition Camp Chest',
      values: { colorway: 'expedition_tan', accentColor: '', coolerWidth: 0.96, hasIceAndDrinks: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Camp Cooler',
      values: { colorway: 'midnight_slate', accentColor: '#00E5FF', coolerWidth: 0.80, hasIceAndDrinks: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Cooler',
      values: { colorway: 'expedition_tan', accentColor: '#FF9E2C', coolerWidth: 0.88, hasIceAndDrinks: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camp_insulated_tumbler',
    'camping_gas_lantern',
    'folding_camp_chair',
    'portable_camp_stove'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_teal', 'expedition_tan', 'sunset_coral', 'midnight_slate'], 'alpine_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coolerWidth = clamp(options.coolerWidth, 0.56, 0.98, 0.76);
  const hasIceAndDrinks = options.hasIceAndDrinks !== undefined ? Boolean(options.hasIceAndDrinks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coolerWidth, hasIceAndDrinks, openAmount, nightMode, scale: scaleVal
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
    alpine_teal:    { shell: '#2E8B8B', liner: '#EDF4F7', rubber: '#2F353D', metal: '#B8C4D0', rope: '#D8C7A8', accent: '#00E5FF', canA: '#D94848', canB: '#F2B83B' },
    expedition_tan: { shell: '#C8B08A', liner: '#F3EFE6', rubber: '#3A342E', metal: '#B4BCC4', rope: '#5B4632', accent: '#FF9E2C', canA: '#2F6FD6', canB: '#3B8C5A' },
    sunset_coral:   { shell: '#D95D4E', liner: '#FFF6EE', rubber: '#333740', metal: '#C0C9D4', rope: '#E2D4BC', accent: '#FFD166', canA: '#2E8B8B', canB: '#F4A261' },
    midnight_slate: { shell: '#3C4654', liner: '#E6EEF5', rubber: '#22262C', metal: '#AAB6C2', rope: '#7E8A97', accent: '#00E5FF', canA: '#E63946', canB: '#48CAE4' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_teal;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const baseW = coolerWidth * S;
  const baseH = 0.34 * S;
  const baseD = 0.44 * S;
  const footH = 0.026 * S;
  const wallThick = 0.048 * S;
  const recessDepth = baseH * 0.78;
  const cavityFloorY = footH + baseH - recessDepth;
  const innerW = baseW - wallThick * 2;
  const innerD = baseD - wallThick * 2;
  const lidH = 0.082 * S;
  const lidOverhang = 0.014 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rHandle = 0.013 * S;
  const rDrain = 0.022 * S;
  const rCan = 0.032 * S;
  const rHingePin = 0.0085 * S;
  const rCup = 0.044 * S;
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, recessDepth, cavityFloorY,
    innerW, innerD, lidH, lidOverhang, lidHingeY, lidHingeZ,
    rHandle, rDrain, rCan, rHingePin, rCup,
    smooth: clamp(roleProfile.smoothness, 2.2, 2.55, 2.35)
  });

  const matShell = makeMat('mat_cooler_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.04, clearcoat: 0.14, clearcoatRoughness: 0.38
  });
  const matLiner = makeMat('mat_cooler_liner', 'secondary_trim', {
    color: pal.liner, roughness: 0.54, metalness: 0.02
  });
  const matRubber = makeMat('mat_cooler_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_cooler_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_cooler_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'cloth'
  });
  const matAccent = makeMat('mat_cooler_accent', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.16,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matFrost = makeMat('mat_cooler_frost', 'secondary_trim', {
    color: '#E6F5FC', roughness: 0.64, metalness: 0.02
  });
  const matIce = makeMat('mat_cooler_ice', 'glass_clear', {
    color: '#CBEFFF', roughness: 0.12, metalness: 0.08, transparent: true, opacity: 0.82, depthWrite: false
  });
  const matCanA = makeMat('mat_can_primary', 'cloth_accent', {
    color: pal.canA, roughness: 0.24, metalness: 0.52, hdrMetalness: 0.84
  });
  const matCanB = makeMat('mat_can_secondary', 'cloth_accent', {
    color: pal.canB, roughness: 0.24, metalness: 0.52, hdrMetalness: 0.84
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_teal;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_cooler_shell) matByName.mat_cooler_shell.color.set(p.shell);
    if (matByName.mat_cooler_liner) matByName.mat_cooler_liner.color.set(p.liner);
    if (matByName.mat_cooler_rubber) matByName.mat_cooler_rubber.color.set(p.rubber);
    if (matByName.mat_cooler_metal) matByName.mat_cooler_metal.color.set(p.metal);
    if (matByName.mat_cooler_rope) matByName.mat_cooler_rope.color.set(p.rope);
    if (matByName.mat_can_primary) matByName.mat_can_primary.color.set(p.canA);
    if (matByName.mat_can_secondary) matByName.mat_can_secondary.color.set(p.canB);
    if (matByName.mat_cooler_accent) {
      matByName.mat_cooler_accent.color.set(aHex);
      setDayEmissive(matByName.mat_cooler_accent, aHex, 0.16);
      setNightEmissive(matByName.mat_cooler_accent, aHex, 1.35);
    }
  });

  // --- Primary Body: Hollow Upward-Opening Insulated Shell ---
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.recessDepth, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('cooler_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Rubber freezer-style gasket rim seated along top lip
  const gasketThick = 0.008 * S;
  const gasketH = 0.006 * S;
  const gasketFBGeo = makeRoundedBox(L.innerW + gasketThick * 2, gasketH, gasketThick, 0.002 * S, 1, 2.4);
  const gasketLRGeo = makeRoundedBox(gasketThick, gasketH, L.innerD, 0.002 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const gFB = makeMesh(`cooler_gasket_${sz > 0 ? 'f' : 'b'}`, gasketFBGeo, matRubber);
    gFB.position.set(0, L.lidHingeY + gasketH * 0.35, sz * (L.innerD * 0.5 + gasketThick * 0.5));
    animGroup.add(gFB);
  }
  for (const sx of [-1, 1]) {
    const gLR = makeMesh(`cooler_gasket_${sx > 0 ? 'l' : 'r'}`, gasketLRGeo, matRubber);
    gLR.position.set(sx * (L.innerW * 0.5 + gasketThick * 0.5), L.lidHingeY + gasketH * 0.35, 0);
    animGroup.add(gLR);
  }
  gasketFBGeo.dispose(); gasketLRGeo.dispose();

  // --- Secondary Massing: Non-Slip Feet, Corner Bumpers, Tie-Downs & Rear Ribs ---
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH + 0.006 * S, 0.088 * S, 0.010 * S, 1, 2.4));
  const cornerRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH * 0.88, 0.044 * S, 0.012 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cooler_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.072 * S), L.footH * 0.5 + 0.003 * S, sz * (L.baseD * 0.5 - 0.068 * S));
      animGroup.add(foot);

      const rib = makeMesh(`cooler_corner_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerRibGeo, matShell);
      rib.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.48, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(rib);
    }
  }
  footGeo.dispose(); cornerRibGeo.dispose();

  // Rear structural molded ribs (-Z back-3/4 polish)
  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.baseH * 0.72, 0.020 * S, 0.007 * S, 1, 2.4));
  for (const [rIdx, rx] of [-L.baseW * 0.26, 0, L.baseW * 0.26].entries()) {
    const rRib = makeMesh(`cooler_rear_rib_${rIdx + 1}`, rearRibGeo, matShell);
    rRib.position.set(rx, L.footH + L.baseH * 0.46, -L.baseD * 0.5 - 0.005 * S);
    animGroup.add(rRib);
  }
  rearRibGeo.dispose();

  // Rear base hinge knuckles & stainless pins
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.034 * S, 0.028 * S, 0.007 * S, 1, 2.4));
  const pinGeo = new THREE.CylinderGeometry(L.rHingePin, L.rHingePin, 0.092 * S, 10);
  pinGeo.rotateZ(Math.PI * 0.5);
  for (const [hIdx, hx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
    const hBase = makeMesh(`cooler_hinge_base_${hIdx === 0 ? 'r' : 'l'}`, hingeBaseGeo, matShell);
    hBase.position.set(hx, L.lidHingeY - 0.016 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(hBase);

    const hPin = makeMesh(`cooler_hinge_pin_${hIdx === 0 ? 'r' : 'l'}`, pinGeo, matMetal);
    hPin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(hPin);
  }
  hingeBaseGeo.dispose(); pinGeo.dispose();

  // Front tie-down anchor plates + base latch keepers
  const lockPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.026 * S, 0.006 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const plate = makeMesh(`cooler_padlock_plate_${sx > 0 ? 'l' : 'r'}`, lockPlateGeo, matMetal);
    plate.position.set(sx * (L.baseW * 0.42), L.lidHingeY - 0.024 * S, L.baseD * 0.5 + 0.004 * S);
    animGroup.add(plate);

    const keeper = makeMesh(`cooler_latch_keeper_${sx > 0 ? 'l' : 'r'}`, keeperGeo, matShell);
    keeper.position.set(sx * (L.baseW * 0.27), L.lidHingeY - 0.092 * S, L.baseD * 0.5 + 0.006 * S);
    animGroup.add(keeper);
  }
  lockPlateGeo.dispose(); keeperGeo.dispose();

  // --- Side Heavy-Duty Rope Carry Handles ---
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.034 * S, 0.038 * S, 0.006 * S, 1, 2.4));
  const gripGeo = makeLatheProfile([
    [0, -0.056 * S], [L.rHandle * 1.15, -0.056 * S], [L.rHandle * 1.38, -0.042 * S],
    [L.rHandle * 1.48, 0], [L.rHandle * 1.38, 0.042 * S], [L.rHandle * 1.15, 0.056 * S], [0, 0.056 * S]
  ], 12);
  gripGeo.rotateX(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wallX = sx * (L.baseW * 0.5);
    const bossY = L.footH + L.baseH * 0.78;
    const gripY = L.footH + L.baseH * 0.44;
    const gripX = sx * (L.baseW * 0.5 + 0.046 * S);

    for (const sz of [-1, 1]) {
      const boss = makeMesh(`cooler_handle_boss_${tag}_${sz > 0 ? 'f' : 'b'}`, bossGeo, matShell);
      boss.position.set(wallX + sx * 0.006 * S, bossY, sz * 0.088 * S);
      animGroup.add(boss);
    }

    const ropePts = [
      [wallX - sx * 0.006 * S, bossY, -0.088 * S],
      [wallX + sx * 0.028 * S, bossY - 0.025 * S, -0.084 * S],
      [gripX, gripY + 0.015 * S, -0.056 * S],
      [gripX, gripY, 0],
      [gripX, gripY + 0.015 * S, 0.056 * S],
      [wallX + sx * 0.028 * S, bossY - 0.025 * S, 0.084 * S],
      [wallX - sx * 0.006 * S, bossY, 0.088 * S]
    ];
    const ropeGeo = makeTaperedTube(ropePts, 0.0075 * S, 18, 8);
    const ropeMesh = markNamedPart(makeMesh(`cooler_handle_rope_${tag}`, ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    const gripMesh = markNamedPart(makeMesh(`cooler_handle_grip_${tag}`, gripGeo, matRubber));
    gripMesh.position.set(gripX, gripY, 0);
    animGroup.add(gripMesh);
  }
  bossGeo.dispose(); gripGeo.dispose();

  // --- Asymmetric Side Vortex Drain Plug & Tether (-X Lower Side) ---
  const drainBossGeo = makeLatheProfile([
    [0, 0], [L.rDrain * 1.28, 0], [L.rDrain * 1.28, 0.016 * S],
    [L.rDrain * 0.96, 0.020 * S], [L.rDrain * 0.96, 0.032 * S], [0, 0.032 * S]
  ], 14);
  drainBossGeo.rotateZ(Math.PI * 0.5);
  const drainMesh = markNamedPart(makeMesh('cooler_drain_plug', drainBossGeo, matRubber));
  drainMesh.position.set(-L.baseW * 0.5 + 0.006 * S, L.footH + 0.056 * S, L.baseD * 0.24);
  animGroup.add(drainMesh);
  drainBossGeo.dispose();

  const tetherGeo = makeTaperedTube([
    [-L.baseW * 0.5 - 0.008 * S, L.footH + 0.056 * S, L.baseD * 0.24 - L.rDrain * 0.95],
    [-L.baseW * 0.5 - 0.018 * S, L.footH + 0.038 * S, L.baseD * 0.24 - 0.036 * S],
    [-L.baseW * 0.5 + 0.006 * S, L.footH + 0.050 * S, L.baseD * 0.24 - 0.056 * S]
  ], 0.004 * S, 10, 6);
  animGroup.add(makeMesh('cooler_drain_tether', tetherGeo, matRubber));
  tetherGeo.dispose();

  // --- Asymmetric Stainless Bottle Opener (+Z Front-Right) ---
  const openerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0.032 * S], [0.022 * S, 0.032 * S], [0.020 * S, -0.028 * S], [0, -0.036 * S], [-0.020 * S, -0.028 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const openerMesh = markNamedPart(makeMesh('cooler_bottle_opener', openerGeo, matMetal));
  openerMesh.position.set(-L.baseW * 0.40, L.footH + L.baseH * 0.58, L.baseD * 0.5 + 0.005 * S);
  animGroup.add(openerMesh);
  openerGeo.dispose();

  // --- Front Integrated Frost-Temp Status Indicator (Localized Night Emissive Affordance) ---
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.026 * S, 0.014 * S, 0.005 * S, 1, 2.4));
  const tempBezel = markNamedPart(makeMesh('cooler_temp_bezel', bezelGeo, matRubber));
  tempBezel.position.set(0, L.footH + L.baseH * 0.28, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(tempBezel);
  bezelGeo.dispose();

  const ledGeo = makeRoundedBox(0.082 * S, 0.009 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const tempLed = markNamedPart(makeMesh('cooler_temp_led', ledGeo, matAccent, false));
  tempLed.position.set(0, L.footH + L.baseH * 0.28, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(tempLed);
  ledGeo.dispose();

  // --- Front Expedition Brand Decal ---
  const matBadgeDecal = makeCanvasDecal('mat_cooler_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE6F0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5F9FC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FROSTPEAK', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#9BB5C9';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('EXPEDITION 65', w * 0.5, h * 0.76, w - 40);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('cooler_front_badge', baseMesh, matBadgeDecal, [0.23 * S, 0.082 * S], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Interior Chilled Ice Bed, Cubes, Beverage Cans & Dry-Goods Tray ---
  if (hasIceAndDrinks) {
    const frostGeo = makeSmoothBlob(L.innerD * 0.42, {
      wSeg: 14, hSeg: 8, amp: 0.07, freq: 3.2,
      scaleX: (L.innerW * 0.45) / (L.innerD * 0.42),
      scaleY: 0.34,
      scaleZ: 0.94,
      seed: 19
    });
    const frostBed = markNamedPart(makeMesh('cooler_frost_bed', frostGeo, matFrost));
    frostBed.position.set(0, L.cavityFloorY + 0.068 * S, 0);
    animGroup.add(frostBed);
    frostGeo.dispose();

    const cubeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.036 * S, 0.032 * S, 0.036 * S, 0.007 * S, 1, 2.2)));
    const cubeSlots = [
      [-0.32, -0.22], [-0.14, 0.24], [0.06, -0.26], [0.24, 0.18],
      [-0.26, 0.08], [0.16, -0.06], [-0.04, 0.16], [0.30, -0.18]
    ];
    for (const [ci, [ux, uz]] of cubeSlots.entries()) {
      const cube = makeMesh(`cooler_ice_cube_${ci + 1}`, cubeGeo, matIce, false);
      cube.position.set(ux * L.innerW * 0.78, L.cavityFloorY + 0.105 * S + (rand() - 0.5) * 0.012 * S, uz * L.innerD * 0.72);
      cube.rotation.set(rand() * 0.7, rand() * 1.4, rand() * 0.7);
      animGroup.add(cube);
    }
    cubeGeo.dispose();

    const canH = 0.118 * S;
    const canGeo = makeLatheProfile([
      [0, 0], [L.rCan * 0.86, 0], [L.rCan, 0.010 * S],
      [L.rCan, canH - 0.016 * S], [L.rCan * 0.86, canH - 0.004 * S],
      [L.rCan * 0.88, canH], [L.rCan * 0.78, canH], [L.rCan * 0.74, canH - 0.005 * S], [0, canH - 0.005 * S]
    ], 14);
    const canCapGeo = new THREE.CylinderGeometry(L.rCan * 0.82, L.rCan * 0.82, 0.004 * S, 12);
    const canLayout = [
      { x: -L.innerW * 0.28, z: -L.innerD * 0.14, rx: 0.12, rz: -0.08, mat: matCanA },
      { x: -L.innerW * 0.12, z:  L.innerD * 0.12, rx: -0.10, rz: 0.09, mat: matCanB },
      { x: -L.innerW * 0.26, z:  L.innerD * 0.20, rx: 0.08, rz: 0.11, mat: matCanB },
      { x:  L.innerW * 0.04, z: -L.innerD * 0.12, rx: -0.14, rz: -0.06, mat: matCanA },
      { x:  L.innerW * 0.06, z:  L.innerD * 0.16, rx: 0.11, rz: -0.10, mat: matCanA }
    ];
    for (const [k, item] of canLayout.entries()) {
      const can = makeMesh(`cooler_drink_can_${k + 1}`, canGeo, item.mat);
      can.position.set(item.x, L.cavityFloorY + 0.082 * S, item.z);
      can.rotation.set(item.rx, k * 0.8, item.rz);
      const cap = makeMesh(`cooler_drink_cap_${k + 1}`, canCapGeo, matMetal);
      cap.position.set(0, canH - 0.002 * S, 0);
      can.add(cap);
      animGroup.add(can);
    }
    canGeo.dispose(); canCapGeo.dispose();

    // Removable upper-right dry-goods basket tray
    const trayW = L.innerW * 0.32;
    const trayH = 0.056 * S;
    const trayD = L.innerD * 0.90;
    const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.012 * S, trayH * 0.72, 0.004 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('cooler_dry_tray', trayGeo, matLiner));
    trayMesh.position.set(L.innerW * 0.30, L.lidHingeY - trayH * 0.56, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();
  }

  // --- Articulated Hinged Lid (Zeroed Rest Pose + Preview Open Offset) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidW = L.baseW + L.lidOverhang * 2;
  const lidD = L.baseD + L.lidOverhang * 2;
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW, L.lidH, lidD, 0.020 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.96, taperAnchor: 'bottom'
  }));
  const lidMesh = markNamedPart(makeMesh('cooler_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Insulated white underside liner plug (visible when lid opens)
  const underPlugGeo = makeRoundedBox(L.innerW - 0.014 * S, 0.018 * S, L.innerD - 0.014 * S, 0.006 * S, 1, 2.4);
  const underPlug = markNamedPart(makeMesh('cooler_lid_liner', underPlugGeo, matLiner));
  underPlug.position.set(0, -0.005 * S, L.baseD * 0.5);
  lidOffset.add(underPlug);
  underPlugGeo.dispose();

  // Rear lid hinge knuckles (interlocking on lidOffset)
  const hingeLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.032 * S, 0.028 * S, 0.006 * S, 1, 2.4));
  for (const [hIdx, hx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
    const hLid = makeMesh(`cooler_hinge_lid_${hIdx === 0 ? 'r' : 'l'}`, hingeLidGeo, matShell);
    hLid.position.set(hx, 0.016 * S, -0.006 * S);
    lidOffset.add(hLid);
  }
  hingeLidGeo.dispose();

  // Top-down polish: non-slip center seat pad + twin molded cup holders + fish ruler decal
  const padGeo = makeRoundedBox(L.baseW * 0.44, 0.008 * S, L.baseD * 0.54, 0.004 * S, 1, 2.4);
  const treadPad = markNamedPart(makeMesh('cooler_lid_tread_pad', padGeo, matRubber));
  treadPad.position.set(0, L.lidH + 0.002 * S, L.baseD * 0.5 - 0.016 * S);
  lidOffset.add(treadPad);
  padGeo.dispose();

  const cupCollarGeo = new THREE.TorusGeometry(L.rCup, 0.008 * S, 8, 18);
  cupCollarGeo.rotateX(Math.PI * 0.5);
  const cupCoasterGeo = new THREE.CylinderGeometry(L.rCup * 0.88, L.rCup * 0.88, 0.004 * S, 16);
  for (const sx of [-1, 1]) {
    const cTag = sx > 0 ? 'l' : 'r';
    const cx = sx * (L.baseW * 0.34);
    const cz = L.baseD * 0.5 - 0.012 * S;
    const collar = makeMesh(`cooler_cup_collar_${cTag}`, cupCollarGeo, matShell);
    collar.position.set(cx, L.lidH + 0.003 * S, cz);
    lidOffset.add(collar);

    const coaster = makeMesh(`cooler_cup_coaster_${cTag}`, cupCoasterGeo, matRubber);
    coaster.position.set(cx, L.lidH + 0.002 * S, cz);
    lidOffset.add(coaster);
  }
  cupCollarGeo.dispose(); cupCoasterGeo.dispose();

  const matRulerDecal = makeCanvasDecal('mat_lid_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE6F0';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#E8F0F8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    for (let i = 0; i <= 12; i++) {
      const x = 24 + (i / 12) * (w - 48);
      const tickH = i % 2 === 0 ? 22 : 12;
      ctx2d.fillRect(x - 1.5, 6, 3, tickH);
      if (i % 2 === 0) ctx2d.fillText(`${i * 2}"`, x, h - 14, 34);
    }
  }, { width: 512, height: 64, roughness: 0.45, metalness: 0.08 });
  mountSurfaceDecal('cooler_lid_ruler', lidMesh, matRulerDecal, [L.baseW * 0.72, 0.044 * S], {
    face: '+y',
    offsetUV: [0, -L.baseD * 0.36],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Twin Heavy-Duty T-Rex Rubber Latches on Lid Front
  const latchTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.4));
  const latchStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.088 * S, 0.016 * S, 0.005 * S, 1, 2.4));
  const latchPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.4));
  const latchFrontZ = L.baseD + L.lidOverhang + 0.006 * S;
  for (const sx of [-1, 1]) {
    const lTag = sx > 0 ? 'l' : 'r';
    const lx = sx * (L.baseW * 0.27);

    const tab = makeMesh(`cooler_latch_tab_${lTag}`, latchTabGeo, matRubber);
    tab.position.set(lx, L.lidH * 0.46, latchFrontZ - 0.004 * S);
    lidOffset.add(tab);

    const strap = markNamedPart(makeMesh(`cooler_latch_strap_${lTag}`, latchStrapGeo, matRubber));
    strap.position.set(lx, -0.006 * S, latchFrontZ + 0.004 * S);
    lidOffset.add(strap);

    const pull = makeMesh(`cooler_latch_pull_${lTag}`, latchPullGeo, matRubber);
    pull.position.set(lx, -0.056 * S, latchFrontZ + 0.006 * S);
    lidOffset.add(pull);
  }
  latchTabGeo.dispose(); latchStrapGeo.dispose(); latchPullGeo.dispose();

  // --- Standard Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.095 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.008 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('cup_slot_1', lidOffset, [-L.baseW * 0.34, L.lidH + 0.004 * S, L.baseD * 0.5 - 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('cup_slot_2', lidOffset, [L.baseW * 0.34, L.lidH + 0.004 * S, L.baseD * 0.5 - 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cooler_body',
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