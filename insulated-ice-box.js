// Asset: insulated_ice_box | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'insulated_ice_box',
  name: 'Insulated Ice Box',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'storage_cooler', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'cooler', 'icebox', 'picnic', 'survival', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside insulated ice cavity for chilled supplies or pickups',
    top_stack: 'Top center of lid deck for stacking lanterns, trays, or small camp gear',
    slot_1: 'Front-left molded cup holder on cooler lid',
    slot_2: 'Front-right molded cup holder on cooler lid'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_cobalt',
      options: ['alpine_cobalt', 'glacier_mint', 'trail_crimson', 'sand_expedition']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.04,
      step: 0.02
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
      label: 'Alpine Cobalt Expedition',
      values: { colorway: 'alpine_cobalt', accentColor: '', boxWidth: 0.78, hasIceAndDrinks: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Day-Cooler',
      values: { colorway: 'glacier_mint', accentColor: '', boxWidth: 0.58, hasIceAndDrinks: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Crimson Basecamp Chest',
      values: { colorway: 'trail_crimson', accentColor: '', boxWidth: 1.04, hasIceAndDrinks: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Camp Frost-Glow',
      values: { colorway: 'alpine_cobalt', accentColor: '#00E5FF', boxWidth: 0.84, hasIceAndDrinks: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Overland Box',
      values: { colorway: 'sand_expedition', accentColor: '#FF9E2C', boxWidth: 0.94, hasIceAndDrinks: false, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'camping_lantern',
    'folding_camp_chair',
    'portable_camp_stove',
    'insulated_thermos_flask'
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
    makeCanvasDecal, mountSurfaceDecal, packObjectsInBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_cobalt', 'glacier_mint', 'trail_crimson', 'sand_expedition'], 'alpine_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.58, 1.04, 0.78);
  const hasIceAndDrinks = options.hasIceAndDrinks !== undefined ? Boolean(options.hasIceAndDrinks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasIceAndDrinks, openAmount, nightMode, scale: scaleVal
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
    alpine_cobalt:   { body: '#2B67B2', lid: '#EEF4FA', rubber: '#2D343E', steel: '#BCC8D4', brass: '#D4A24C', canA: '#D9434E', canB: '#38A869', led: '#00E5FF' },
    glacier_mint:    { body: '#4FA99B', lid: '#F4F8F7', rubber: '#333C42', steel: '#C2CDD8', brass: '#D8AB5A', canA: '#F08A3C', canB: '#3C7FD9', led: '#4DF3E0' },
    trail_crimson:   { body: '#B83942', lid: '#F7F1E8', rubber: '#2B2E35', steel: '#B9C4CF', brass: '#DFAA46', canA: '#2E86C1', canB: '#E5B43C', led: '#FF9E2C' },
    sand_expedition: { body: '#C7A97C', lid: '#F3ECE0', rubber: '#38332E', steel: '#AEB8C2', brass: '#C9923E', canA: '#3B8C5A', canB: '#C94A3B', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_cobalt;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.36 * S;
  const boxD = 0.46 * S;
  const footH = 0.032 * S;
  const wallThick = 0.048 * S;
  const cavityDepth = boxH * 0.78;
  const baseCenterY = footH + boxH * 0.5;
  const rimY = footH + boxH;
  const cavityFloorY = rimY - cavityDepth;
  const innerW = boxW - wallThick * 2;
  const innerD = boxD - wallThick * 2;
  const lidH = 0.086 * S;
  const lidW = boxW + 0.022 * S;
  const lidD = boxD + 0.022 * S;
  const lidHingeY = rimY;
  const lidHingeZ = -boxD * 0.5;
  const latchX = boxW * 0.28;
  const hingeX = boxW * 0.27;
  const cupX = boxW * 0.33;
  const cupZ = boxD * 0.5 + boxD * 0.22;
  const rCup = 0.044 * S;
  const rRivet = 0.0085 * S;
  const smooth = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, boxW, boxH, boxD, footH, wallThick, cavityDepth,
    baseCenterY, rimY, cavityFloorY, innerW, innerD,
    lidH, lidW, lidD, lidHingeY, lidHingeZ,
    latchX, hingeX, cupX, cupZ, rCup, rRivet, smooth
  });

  const matBody = makeMat('mat_cooler_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.03,
    weathering: 'subtle', aoMode: 'warm'
  });
  const matLid = makeMat('mat_cooler_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.38, metalness: 0.02,
    weathering: 'subtle', aoMode: 'warm'
  });
  const matRubber = makeMat('mat_cooler_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_cooler_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_cooler_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
  });
  const matIceBed = makeMat('mat_cooler_ice_bed', 'stone_mineral', {
    color: '#E6F5FC', roughness: 0.58, metalness: 0.02
  });
  const matIceCube = makeMat('mat_cooler_ice_cube', 'glass_clear', {
    color: '#D4F2FF', roughness: 0.14, metalness: 0.08,
    transparent: true, opacity: 0.84, depthWrite: false, side: THREE.FrontSide
  });
  const matCanA = makeMat('mat_cooler_can_a', 'primary_surface', {
    color: pal.canA, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.78
  });
  const matCanB = makeMat('mat_cooler_can_b', 'secondary_trim', {
    color: pal.canB, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.78
  });
  const matLed = makeMat('mat_cooler_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_cobalt;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cooler_body) matByName.mat_cooler_body.color.set(p.body);
    if (matByName.mat_cooler_lid) matByName.mat_cooler_lid.color.set(p.lid);
    if (matByName.mat_cooler_rubber) matByName.mat_cooler_rubber.color.set(p.rubber);
    if (matByName.mat_cooler_steel) matByName.mat_cooler_steel.color.set(p.steel);
    if (matByName.mat_cooler_brass) matByName.mat_cooler_brass.color.set(p.brass);
    if (matByName.mat_cooler_can_a) matByName.mat_cooler_can_a.color.set(p.canA);
    if (matByName.mat_cooler_can_b) matByName.mat_cooler_can_b.color.set(p.canB);
    if (matByName.mat_cooler_led) {
      matByName.mat_cooler_led.color.set(gHex);
      setDayEmissive(matByName.mat_cooler_led, gHex, 0.22);
      setNightEmissive(matByName.mat_cooler_led, gHex, 1.45);
    }
  });

  // Primary hollow rotomolded insulated shell
  const baseGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallThick, L.cavityDepth, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('cooler_body', baseGeo, matBody));
  baseMesh.position.set(0, L.baseCenterY, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Inner thermal liner rim bars recessed inside upper lip
  const gasketThick = 0.012 * S;
  const gasketH = 0.014 * S;
  const gFBGeo = makeRoundedBox(L.innerW + gasketThick * 2, gasketH, gasketThick, 0.004 * S, 1, 2.4);
  const gLRGeo = makeRoundedBox(gasketThick, gasketH, L.innerD, 0.004 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const gFB = makeMesh(`cooler_gasket_${sz > 0 ? 'f' : 'b'}`, gFBGeo, matRubber);
    gFB.position.set(0, L.rimY - gasketH * 0.45, sz * (L.innerD * 0.5 + gasketThick * 0.5));
    animGroup.add(gFB);
  }
  for (const sx of [-1, 1]) {
    const gLR = makeMesh(`cooler_gasket_${sx > 0 ? 'l' : 'r'}`, gLRGeo, matRubber);
    gLR.position.set(sx * (L.innerW * 0.5 + gasketThick * 0.5), L.rimY - gasketH * 0.45, 0);
    animGroup.add(gLR);
  }
  gFBGeo.dispose(); gLRGeo.dispose();

  // Non-slip rubber feet, molded corner bumpers, and lower skid rails
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, L.footH + 0.014 * S, 0.098 * S, 0.014 * S, 2, L.smooth));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.boxH * 0.86, 0.044 * S, 0.012 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cooler_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.boxW * 0.5 - 0.068 * S), (L.footH + 0.014 * S) * 0.5, sz * (L.boxD * 0.5 - 0.062 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`cooler_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matLid);
      bumper.position.set(sx * (L.boxW * 0.5 - 0.012 * S), L.baseCenterY, sz * (L.boxD * 0.5 - 0.012 * S));
      animGroup.add(bumper);
    }
  }
  footGeo.dispose(); bumperGeo.dispose();

  const skidFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.72, 0.036 * S, 0.018 * S, 0.008 * S, 1, 2.4));
  for (const sz of [-1, 1]) {
    const skid = makeMesh(`cooler_skid_${sz > 0 ? 'f' : 'b'}`, skidFBGeo, matRubber);
    skid.position.set(0, L.footH + 0.034 * S, sz * (L.boxD * 0.5 + 0.004 * S));
    animGroup.add(skid);
  }
  skidFBGeo.dispose();

  // Rear structural reinforcement ribs for back-3/4 silhouette richness
  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.boxH * 0.62, 0.016 * S, 0.007 * S, 1, 2.4));
  for (const [ri, rx] of [[1, -L.boxW * 0.16], [2, 0], [3, L.boxW * 0.16]]) {
    const rib = makeMesh(`cooler_rear_rib_${ri}`, rearRibGeo, matBody);
    rib.position.set(rx, L.baseCenterY - 0.01 * S, -L.boxD * 0.5 - 0.004 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  // Side carry handles (bolted steel brackets + curved rope/wire bail + rubber grip)
  const hBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.056 * S, 0.16 * S, 0.007 * S, 1, 2.5));
  const gripProfile = [
    [0, -0.068 * S], [0.016 * S, -0.068 * S], [0.020 * S, -0.054 * S],
    [0.021 * S, 0], [0.020 * S, 0.054 * S], [0.016 * S, 0.068 * S], [0, 0.068 * S]
  ];
  const hGripGeo = makeLatheProfile(gripProfile, 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bkt = markNamedPart(makeMesh(`handle_bracket_${tag}`, hBracketGeo, matSteel));
    bkt.position.set(sx * (L.boxW * 0.5 + 0.006 * S), L.footH + L.boxH * 0.72, 0);
    animGroup.add(bkt);

    const bailPts = [
      [sx * (L.boxW * 0.5 + 0.004 * S), L.footH + L.boxH * 0.72, -0.062 * S],
      [sx * (L.boxW * 0.5 + 0.044 * S), L.footH + L.boxH * 0.62, -0.066 * S],
      [sx * (L.boxW * 0.5 + 0.054 * S), L.footH + L.boxH * 0.46, -0.056 * S],
      [sx * (L.boxW * 0.5 + 0.054 * S), L.footH + L.boxH * 0.46, 0.056 * S],
      [sx * (L.boxW * 0.5 + 0.044 * S), L.footH + L.boxH * 0.62, 0.066 * S],
      [sx * (L.boxW * 0.5 + 0.004 * S), L.footH + L.boxH * 0.72, 0.062 * S]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0085 * S, 16, 8, { profile: 'round' });
    const bail = makeMesh(`handle_bail_${tag}`, bailGeo, matSteel);
    animGroup.add(bail);
    bailGeo.dispose();

    const grip = makeMesh(`handle_grip_${tag}`, hGripGeo, matRubber);
    grip.rotation.x = Math.PI * 0.5;
    grip.position.set(sx * (L.boxW * 0.5 + 0.054 * S), L.footH + L.boxH * 0.46, 0);
    animGroup.add(grip);
  }
  hBracketGeo.dispose(); hGripGeo.dispose();

  // Asymmetric right-side drain plug assembly (-X lower front corner)
  const drainBossGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.012 * S],
    [0.021 * S, 0.014 * S], [0.021 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const drainBoss = markNamedPart(makeMesh('drain_plug_boss', drainBossGeo, matSteel));
  drainBoss.rotation.z = Math.PI * 0.5;
  drainBoss.position.set(-L.boxW * 0.5 + 0.006 * S, L.footH + 0.064 * S, L.boxD * 0.25);
  animGroup.add(drainBoss);
  drainBossGeo.dispose();

  const drainCapGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.025 * S, 0.016 * S], [0.020 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const drainCap = makeMesh('drain_plug_cap', drainCapGeo, matRubber);
  drainCap.rotation.z = Math.PI * 0.5;
  drainCap.position.set(-L.boxW * 0.5 - 0.014 * S, L.footH + 0.064 * S, L.boxD * 0.25);
  animGroup.add(drainCap);
  drainCapGeo.dispose();

  // Asymmetric front-left stainless bottle opener plate
  const openerPts = [
    [-0.026 * S, 0.032 * S], [0.026 * S, 0.032 * S],
    [0.022 * S, -0.022 * S], [0.012 * S, -0.032 * S],
    [-0.012 * S, -0.032 * S], [-0.022 * S, -0.022 * S]
  ];
  const openerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(openerPts, 0.014 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  const opener = markNamedPart(makeMesh('front_bottle_opener', openerGeo, matSteel));
  opener.position.set(L.boxW * 0.39, L.rimY - 0.062 * S, L.boxD * 0.5 + 0.006 * S);
  animGroup.add(opener);
  openerGeo.dispose();

  // Front cold-status digital thermometer module + localized LED indicator
  const tempBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.056 * S, 0.018 * S, 0.008 * S, 1, 2.5));
  const tempBezel = markNamedPart(makeMesh('temp_gauge_bezel', tempBezelGeo, matRubber));
  tempBezel.position.set(0, L.rimY - 0.064 * S, L.boxD * 0.5 + 0.006 * S);
  animGroup.add(tempBezel);
  tempBezelGeo.dispose();

  const tempLedGeo = makeRoundedBox(0.082 * S, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  const tempLed = markNamedPart(makeMesh('temp_status_led', tempLedGeo, matLed, false));
  tempLed.position.set(0, L.rimY - 0.080 * S, L.boxD * 0.5 + 0.015 * S);
  animGroup.add(tempLed);
  tempLedGeo.dispose();

  const matTempDecal = makeCanvasDecal('mat_temp_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#E0F7FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('-2.4 C', w * 0.5, h * 0.52, w - 24);
  }, {
    width: 192, height: 64, roughness: 0.16, metalness: 0.1, transparent: false,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.16,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.72
  });
  mountSurfaceDecal('temp_screen_decal', tempBezel, matTempDecal, [0.086 * S, 0.026 * S], {
    face: '+z',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Front embossed brand crest decal
  const matFrontBadge = makeCanvasDecal('mat_cooler_front_badge', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#E2E8F0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 36px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FROSTPEAK', w * 0.5, h * 0.44, w - 44);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('INSULATED 55L', w * 0.5, h * 0.74, w - 48);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('cooler_front_badge', baseMesh, matFrontBadge, [0.24 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [0, -0.056 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear spec plate decal for back-3/4 view polish
  const matRearSpec = makeCanvasDecal('mat_cooler_rear_spec', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('72H ICE LOCK', w * 0.5, h * 0.5, w - 32);
  }, { width: 192, height: 64, roughness: 0.38, metalness: 0.15 });
  mountSurfaceDecal('cooler_rear_spec', baseMesh, matRearSpec, [0.16 * S, 0.052 * S], {
    face: '-z',
    offsetUV: [0, 0.098 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Front lower latch catch brackets + rear stainless hinge base plates
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const hingePinGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.074 * S, 10);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const catchMesh = makeMesh(`latch_catch_${tag}`, catchGeo, matSteel);
    catchMesh.position.set(sx * L.latchX, L.rimY - 0.078 * S, L.boxD * 0.5 + 0.007 * S);
    animGroup.add(catchMesh);

    const hBase = makeMesh(`hinge_base_${tag}`, hingeBaseGeo, matSteel);
    hBase.position.set(sx * L.hingeX, L.rimY - 0.030 * S, -L.boxD * 0.5 - 0.005 * S);
    animGroup.add(hBase);

    const hPin = makeMesh(`hinge_knuckle_${tag}`, hingePinGeo, matBrass);
    hPin.rotation.z = Math.PI * 0.5;
    hPin.position.set(sx * L.hingeX, L.lidHingeY, L.lidHingeZ - 0.009 * S);
    animGroup.add(hPin);

    for (const rx of [-0.020 * S, 0.020 * S]) {
      const rv = makeMesh(`hinge_rivet_${tag}_${rx > 0 ? 'a' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * L.hingeX + rx, L.rimY - 0.042 * S, -L.boxD * 0.5 - 0.015 * S);
      animGroup.add(rv);
    }
  }
  catchGeo.dispose(); hingeBaseGeo.dispose(); hingePinGeo.dispose();

  // Optional interior crushed-ice bed, faceted ice cubes, and chilled drinks
  if (hasIceAndDrinks) {
    const iceBedGeo = makeSmoothBlob(Math.min(L.innerW, L.innerD) * 0.38, {
      wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.2,
      scaleX: (L.innerW * 0.45) / (Math.min(L.innerW, L.innerD) * 0.38),
      scaleY: 0.34,
      scaleZ: (L.innerD * 0.43) / (Math.min(L.innerW, L.innerD) * 0.38),
      seed: 19
    });
    const iceBed = markNamedPart(makeMesh('cooler_ice_bed', iceBedGeo, matIceBed));
    iceBed.position.set(0, L.cavityFloorY + 0.068 * S, 0);
    animGroup.add(iceBed);
    iceBedGeo.dispose();

    const rCan = 0.033 * S;
    const canH = 0.122 * S;
    const rBottle = 0.036 * S;
    const bottleH = 0.175 * S;

    const packedDrinks = packObjectsInBounds([
      { id: 'can_1', radius: rCan },
      { id: 'can_2', radius: rCan },
      { id: 'can_3', radius: rCan },
      { id: 'can_4', radius: rCan },
      { id: 'bottle_1', radius: rBottle },
      { id: 'bottle_2', radius: rBottle }
    ], L.innerW * 0.84, L.innerD * 0.80, 0.012 * S);

    const canGeo = makeLatheProfile([
      [0, 0], [rCan * 0.86, 0], [rCan, 0.008 * S],
      [rCan, canH - 0.016 * S], [rCan * 0.84, canH - 0.003 * S],
      [rCan * 0.88, canH], [0, canH]
    ], 12);
    const canTopGeo = new THREE.CylinderGeometry(rCan * 0.82, rCan * 0.82, 0.004 * S, 12);

    const bottleGeo = makeLatheProfile([
      [0, 0], [rBottle * 0.88, 0], [rBottle, 0.010 * S],
      [rBottle, bottleH * 0.62], [rBottle * 0.44, bottleH * 0.80],
      [rBottle * 0.40, bottleH * 0.94], [rBottle * 0.45, bottleH], [0, bottleH]
    ], 12);
    const capGeo = makeLatheProfile([
      [0, 0], [rBottle * 0.48, 0], [rBottle * 0.48, 0.022 * S], [0, 0.022 * S]
    ], 10);

    for (const [idx, item] of packedDrinks.entries()) {
      if (item.overflow) continue;
      if (item.id.startsWith('can_')) {
        const isA = idx % 2 === 0;
        const can = makeMesh(`cooler_drink_${item.id}`, canGeo, isA ? matCanA : matCanB);
        const baseY = L.cavityFloorY + 0.072 * S;
        can.position.set(item.x, baseY, item.z);
        can.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
        animGroup.add(can);

        const lidDisk = makeMesh(`cooler_drink_top_${item.id}`, canTopGeo, matSteel);
        lidDisk.position.set(0, canH, 0);
        can.add(lidDisk);
      } else {
        const btl = makeMesh(`cooler_drink_${item.id}`, bottleGeo, idx % 2 === 0 ? matSteel : matCanB);
        const baseY = L.cavityFloorY + 0.048 * S;
        btl.position.set(item.x, baseY, item.z);
        btl.rotation.set((rand() - 0.5) * 0.06, rand() * Math.PI, (rand() - 0.5) * 0.06);
        animGroup.add(btl);

        const cap = makeMesh(`cooler_drink_cap_${item.id}`, capGeo, matRubber);
        cap.position.set(0, bottleH - 0.004 * S, 0);
        btl.add(cap);
      }
    }
    canGeo.dispose(); canTopGeo.dispose(); bottleGeo.dispose(); capGeo.dispose();

    const cubeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.044 * S, 0.040 * S, 0.044 * S, 0.008 * S, 1, 2.2)));
    const cubeSlots = [
      [-0.24, 0.14], [0.22, 0.16], [-0.12, -0.18], [0.16, -0.14], [0.02, 0.18], [-0.26, -0.06]
    ];
    for (const [ci, [cxF, czF]] of cubeSlots.entries()) {
      const cube = makeMesh(`cooler_ice_cube_${ci + 1}`, cubeGeo, matIceCube, false);
      cube.position.set(cxF * L.innerW, L.cavityFloorY + 0.112 * S + (ci % 2) * 0.012 * S, czF * L.innerD);
      cube.rotation.set(0.35 + rand() * 0.4, rand() * Math.PI, 0.25 + rand() * 0.4);
      animGroup.add(cube);
    }
    cubeGeo.dispose();
  }

  // Hinged lid assembly (Zeroed Rest Pose on lid_pivot, preview openAmount sunk into lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.020 * S, 2, L.smooth));
  const lidMesh = markNamedPart(makeMesh('cooler_lid', lidGeo, matLid));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid underside insulated plug lip (nests cleanly inside cavity when closed)
  const innerPlugGeo = makeRoundedBox(L.innerW - 0.022 * S, 0.016 * S, L.innerD - 0.022 * S, 0.006 * S, 1, 2.4);
  const innerPlug = makeMesh('cooler_lid_underside_plug', innerPlugGeo, matLid);
  innerPlug.position.set(0, -0.004 * S, L.boxD * 0.5);
  lidOffset.add(innerPlug);
  innerPlugGeo.dispose();

  // Stepped non-slip top deck pad + molded ruler decal
  const topPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.84, 0.014 * S, L.boxD * 0.72, 0.007 * S, 2, 2.4));
  const topPad = markNamedPart(makeMesh('cooler_lid_top_pad', topPadGeo, matBody));
  topPad.position.set(0, L.lidH + 0.003 * S, L.boxD * 0.5 - 0.018 * S);
  lidOffset.add(topPad);
  topPadGeo.dispose();

  const matRulerDecal = makeCanvasDecal('mat_lid_ruler_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#0F172A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2E8F0';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    for (let i = 1; i <= 15; i++) {
      const x = (i / 16) * w;
      const tickH = i % 4 === 0 ? h * 0.42 : h * 0.24;
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 6);
      ctx2d.lineTo(x, h - 6 - tickH);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'top';
    ctx2d.fillText('CM  10   20   30   40   50', w * 0.5, 8, w - 24);
  }, { width: 320, height: 64, roughness: 0.42, metalness: 0.1 });
  mountSurfaceDecal('cooler_lid_ruler', topPad, matRulerDecal, [L.boxW * 0.68, 0.054 * S], {
    face: '+y',
    offsetUV: [0, 0.088 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Twin molded cup-holder rings on top-front corners of lid
  const cupRingGeo = makeLatheProfile([
    [0, 0], [L.rCup * 1.18, 0], [L.rCup * 1.18, 0.014 * S],
    [L.rCup * 0.94, 0.014 * S], [L.rCup * 0.88, 0.005 * S], [0, 0.005 * S]
  ], 16);
  for (const sx of [-1, 1]) {
    const cup = makeMesh(`lid_cup_holder_${sx > 0 ? 'l' : 'r'}`, cupRingGeo, matRubber);
    cup.position.set(sx * L.cupX, L.lidH + 0.002 * S, L.cupZ);
    lidOffset.add(cup);
  }
  cupRingGeo.dispose();

  // Lid-mounted rubber T-handle latches & upper hinge leaves
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.095 * S, 0.014 * S, 0.005 * S, 1, 2.4));
  const tBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.022 * S, 0.022 * S, 0.008 * S, 1, 2.3));
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.5));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strap = makeMesh(`lid_latch_strap_${tag}`, strapGeo, matRubber);
    strap.position.set(sx * L.latchX, 0.002 * S, L.boxD + 0.014 * S);
    lidOffset.add(strap);

    const tBar = makeMesh(`lid_latch_tbar_${tag}`, tBarGeo, matRubber);
    tBar.position.set(sx * L.latchX, -0.050 * S, L.boxD + 0.017 * S);
    lidOffset.add(tBar);

    const hLeaf = makeMesh(`lid_hinge_leaf_${tag}`, hingeLeafGeo, matSteel);
    hLeaf.position.set(sx * L.hingeX, 0.028 * S, -0.006 * S);
    lidOffset.add(hLeaf);

    for (const rx of [-0.020 * S, 0.020 * S]) {
      const rv = makeMesh(`lid_hinge_rivet_${tag}_${rx > 0 ? 'a' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * L.hingeX + rx, 0.036 * S, -0.016 * S);
      lidOffset.add(rv);
    }
  }
  strapGeo.dispose(); tBarGeo.dispose(); hingeLeafGeo.dispose(); rivetGeo.dispose();

  // Standard sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.085 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.011 * S, L.boxD * 0.5 - 0.018 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lidOffset, [L.cupX, L.lidH + 0.008 * S, L.cupZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', lidOffset, [-L.cupX, L.lidH + 0.008 * S, L.cupZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(baseMesh, {
    name: 'col_ice_box_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_ice_box_lid',
    type: 'box',
    parentNode: lidOffset,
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