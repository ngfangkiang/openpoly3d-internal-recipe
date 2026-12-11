// Asset: iron_lantern_flickering | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'iron_lantern_flickering',
  name: 'Flickering Iron Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'openable_door', 'customizable_colorway'],
  sceneTags: ['lantern', 'iron', 'lamp', 'flame', 'flickering', 'medieval', 'dungeon', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center candle dish inside the glass chamber for flame VFX or relic placement',
    top_stack: 'Top chimney finial loop for hanging chain attachment or overhead light VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'verdigris_brass', 'gilded_chapel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.38,
      max: 0.64,
      step: 0.02
    },
    hasCageGuards: {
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Watchman Lantern',
      values: { colorway: 'forged_iron', accentColor: '', lanternHeight: 0.52, hasCageGuards: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Verdigris Lamp',
      values: { colorway: 'verdigris_brass', accentColor: '', lanternHeight: 0.38, hasCageGuards: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Chapel Lantern',
      values: { colorway: 'gilded_chapel', accentColor: '', lanternHeight: 0.64, hasCageGuards: true, openAmount: 0.4, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Midnight Flicker Glow',
      values: { colorway: 'forged_iron', accentColor: '#FF9E2C', lanternHeight: 0.54, hasCageGuards: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Spectral Open Cage',
      values: { colorway: 'verdigris_brass', accentColor: '#00E5FF', lanternHeight: 0.50, hasCageGuards: false, openAmount: 0.6, nightMode: true, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'wrought_iron_lamp_post',
    'brass_oil_lamp',
    'dungeon_wall_sconce'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeCogPoints,
    makeCurvedPatch, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'verdigris_brass', 'gilded_chapel'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.38, 0.64, 0.52);
  const hasCageGuards = options.hasCageGuards !== undefined ? Boolean(options.hasCageGuards) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, hasCageGuards, openAmount, nightMode, scale: scaleVal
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
    forged_iron:     { iron: '#343B45', trim: '#C89646', dish: '#4A505A', wax: '#F2E5C9', glass: '#B5DFF2', flame: '#FF9E2C', halo: '#FF6A1A', plaqueBg: '#272C34' },
    verdigris_brass: { iron: '#43645D', trim: '#D6AA56', dish: '#3C4746', wax: '#EDE2C8', glass: '#AEE8E2', flame: '#FFAD33', halo: '#FF7B24', plaqueBg: '#2B3E3A' },
    gilded_chapel:   { iron: '#3B3438', trim: '#E5B94E', dish: '#544B48', wax: '#FFF4DC', glass: '#C6E7F5', flame: '#FFB347', halo: '#FF7A29', plaqueBg: '#332528' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const flameHex = resolveHex(accentColor, pal.flame);
  const haloHex = resolveHex(accentColor, pal.halo);

  const S = scaleVal;
  const totalH = lanternHeight * S;
  const footH = 0.024 * S;
  const baseW = 0.225 * S;
  const plinthH = 0.056 * S;
  const collarW = 0.194 * S;
  const collarH = 0.024 * S;
  const deckY = footH + plinthH + collarH - 0.006 * S;
  const chamberH = Math.max(0.16 * S, totalH * 0.44);
  const chamberBotW = 0.162 * S;
  const chamberTopW = 0.184 * S;
  const crownBotY = deckY + chamberH;
  const eaveW = 0.236 * S;
  const eaveH = 0.028 * S;
  const domeH = totalH * 0.19;
  const chimneyBaseY = crownBotY + eaveH + domeH - 0.008 * S;
  const chimneyH = 0.052 * S;
  const capTopY = chimneyBaseY + chimneyH + 0.022 * S;
  const finialTopY = capTopY + 0.036 * S;
  const pillarThick = 0.020 * S;
  const glassInset = 0.008 * S;
  const doorHalfW = (chamberBotW + chamberTopW) * 0.25 - pillarThick * 0.45;
  const doorH = chamberH - 0.012 * S;
  const chamberMidY = deckY + chamberH * 0.5;
  const frontZ = (chamberBotW + chamberTopW) * 0.25 + 0.004 * S;
  const rCandle = 0.028 * S;
  const candleH = chamberH * 0.34;
  const wickTopY = deckY + 0.018 * S + candleH + 0.012 * S;
  const bailHingeY = crownBotY + eaveH + domeH * 0.48;
  const bailSpanX = eaveW * 0.44;
  const bailArchH = domeH * 0.65 + chimneyH + 0.075 * S;

  const L = strictLayout({
    S, totalH, footH, baseW, plinthH, collarW, collarH, deckY,
    chamberH, chamberBotW, chamberTopW, crownBotY, eaveW, eaveH,
    domeH, chimneyBaseY, chimneyH, capTopY, finialTopY,
    pillarThick, glassInset, doorHalfW, doorH, chamberMidY, frontZ,
    rCandle, candleH, wickTopY, bailHingeY, bailSpanX, bailArchH
  });

  const matIron = makeMat('mat_lantern_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.42,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_lantern_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDish = makeMat('mat_lantern_dish', 'stone_mineral', {
    color: pal.dish,
    roughness: 0.86,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone'
  });
  const matWax = makeMat('mat_lantern_wax', 'secondary_trim', {
    color: pal.wax,
    roughness: 0.58,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 6
  });
  const matFlameCore = makeMat('mat_lantern_flame_core', 'emissive_core', {
    color: '#FFF2C2',
    roughness: 0.14,
    metalness: 0.02,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 2.15 : 0.72,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.72,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 2.15,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_lantern_flame_halo', 'emissive_core', {
    color: haloHex,
    roughness: 0.18,
    metalness: 0.0,
    transparent: true,
    opacity: 0.56,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 4,
    emissive: haloHex,
    emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: haloHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: haloHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerMaterialEffect(matFlameCore, { pulseHz: 6.4, pulseAmpRange: [0.72, 1.32] });
  registerMaterialEffect(matFlameHalo, { pulseHz: 8.1, pulseAmpRange: [0.58, 1.38] });

  const matPlaqueDecal = makeCanvasDecal('mat_lantern_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.trim;
    ctx2d.beginPath();
    ctx2d.arc(24, h * 0.5, 5, 0, Math.PI * 2);
    ctx2d.arc(w - 24, h * 0.5, 5, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. IV', w * 0.5, h * 0.5 + 1, w - 68);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    const hHex = rHex(applied.accentColor, p.halo);
    if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.iron);
    if (matByName.mat_lantern_trim) matByName.mat_lantern_trim.color.set(p.trim);
    if (matByName.mat_lantern_dish) matByName.mat_lantern_dish.color.set(p.dish);
    if (matByName.mat_lantern_wax) matByName.mat_lantern_wax.color.set(p.wax);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_flame_core) {
      setDayEmissive(matByName.mat_lantern_flame_core, fHex, 0.72);
      setNightEmissive(matByName.mat_lantern_flame_core, fHex, 2.15);
    }
    if (matByName.mat_lantern_flame_halo) {
      matByName.mat_lantern_flame_halo.color.set(hHex);
      setDayEmissive(matByName.mat_lantern_flame_halo, hHex, 0.42);
      setNightEmissive(matByName.mat_lantern_flame_halo, hHex, 1.55);
    }
  });

  // 1. Base feet, stepped plinth, collar, and drip pan
  const rFoot = 0.022 * S;
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rFoot * 0.82, 0],
    [rFoot, L.footH * 0.38],
    [rFoot * 0.86, L.footH * 0.78],
    [rFoot * 0.68, L.footH],
    [0, L.footH]
  ], 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`lantern_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.39), 0, sz * (L.baseW * 0.39));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.plinthH, L.baseW, 0.012 * S, {
    segments: 2, smoothness: 2.4, taper: 0.90, taperAnchor: 'bottom'
  }));
  const plinthMesh = markNamedPart(makeMesh('lantern_base_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  mountSurfaceDecal('lantern_front_plaque', plinthMesh, matPlaqueDecal, [0.095 * S, 0.032 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarW, 0.008 * S, {
    segments: 2, smoothness: 2.35, taper: 0.92, taperAnchor: 'bottom'
  }));
  const collarMesh = markNamedPart(makeMesh('lantern_base_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.footH + L.plinthH + L.collarH * 0.5 - 0.006 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rDish = L.chamberBotW * 0.36;
  const dishGeo = makeLatheProfile([
    [0, 0],
    [rDish * 0.85, 0],
    [rDish, 0.010 * S],
    [rDish * 1.06, 0.018 * S],
    [rDish * 0.92, 0.018 * S],
    [rDish * 0.78, 0.009 * S],
    [0, 0.009 * S]
  ], 14);
  const dishMesh = markNamedPart(makeMesh('lantern_drip_pan', dishGeo, matDish));
  dishMesh.position.set(0, L.deckY - 0.002 * S, 0);
  animGroup.add(dishMesh);
  dishGeo.dispose();

  // Asymmetric side hardware: brass oil filler cap & wick adjuster thumb-wheel on -X side
  const rOilCap = 0.014 * S;
  const oilCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rOilCap * 0.78, 0],
    [rOilCap * 0.82, 0.016 * S],
    [rOilCap * 1.05, 0.020 * S],
    [rOilCap * 1.02, 0.028 * S],
    [rOilCap * 0.55, 0.032 * S],
    [0, 0.032 * S]
  ], 10));
  const oilCap = markNamedPart(makeMesh('lantern_oil_filler_cap', oilCapGeo, matTrim));
  oilCap.position.set(-(L.baseW * 0.44), L.footH + L.plinthH * 0.58, 0.042 * S);
  oilCap.rotation.z = 0.52;
  animGroup.add(oilCap);
  oilCapGeo.dispose();

  const wickStem = makeStrutBetween(
    'lantern_wick_stem',
    [-(L.collarW * 0.35), L.footH + L.plinthH + L.collarH * 0.35, -0.022 * S],
    [-(L.collarW * 0.5 + 0.024 * S), L.footH + L.plinthH + L.collarH * 0.35, -0.022 * S],
    0.0055 * S,
    matTrim,
    { parent: animGroup, embed: 0.006 * S, radialSeg: 8 }
  );
  markNamedPart(wickStem);

  const wickWheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, 0.018 * S, 0.0135 * S, 0.46),
    0.008 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const wickWheel = markNamedPart(makeMesh('lantern_wick_wheel', wickWheelGeo, matTrim));
  wickWheel.position.set(-(L.collarW * 0.5 + 0.024 * S), L.footH + L.plinthH + L.collarH * 0.35, -0.022 * S);
  animGroup.add(wickWheel);
  wickWheelGeo.dispose();

  // 2. Four corner pillars, horizontal rails, back reflector, and 3 fixed glass panes
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarThick * 1.38, 0.018 * S, L.pillarThick * 1.38, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const botX = sx * (L.chamberBotW * 0.5);
      const botZ = sz * (L.chamberBotW * 0.5);
      const topX = sx * (L.chamberTopW * 0.5);
      const topZ = sz * (L.chamberTopW * 0.5);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pillar = makeStrutBetween(
        `lantern_pillar_${tag}`,
        [botX, L.deckY, botZ],
        [topX, L.crownBotY, topZ],
        [L.pillarThick * 0.56, L.pillarThick * 0.62],
        matIron,
        { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
      );
      if (sx === 1 && sz === 1) markNamedPart(pillar);

      const ferBot = makeMesh(`lantern_ferrule_bot_${tag}`, ferruleGeo, matTrim);
      ferBot.position.set(botX, L.deckY + 0.010 * S, botZ);
      animGroup.add(ferBot);

      const ferTop = makeMesh(`lantern_ferrule_top_${tag}`, ferruleGeo, matTrim);
      ferTop.position.set(topX, L.crownBotY - 0.010 * S, topZ);
      animGroup.add(ferTop);

      const riv = makeMesh(`lantern_eave_rivet_${tag}`, rivetGeo, matTrim);
      riv.position.set(sx * (L.eaveW * 0.42), L.crownBotY + L.eaveH * 0.55, sz * (L.eaveW * 0.42));
      animGroup.add(riv);
    }
  }
  ferruleGeo.dispose();

  const midHalfW = (L.chamberBotW + L.chamberTopW) * 0.25;
  const sideTilt = Math.atan2((L.chamberTopW - L.chamberBotW) * 0.5, L.chamberH);
  const paneW = L.chamberBotW - L.pillarThick * 1.15;
  const paneH = L.chamberH - 0.022 * S;
  const paneGeo = makeRoundedBox(paneW, paneH, 0.006 * S, 0.0015 * S, 1, 2.2);

  // Back (-Z), Left (+X), Right (-X) fixed glass panes
  const glassBack = markNamedPart(makeMesh('lantern_glass_back', paneGeo, matGlass, false));
  glassBack.position.set(0, L.chamberMidY, -(midHalfW - L.glassInset));
  glassBack.rotation.x = sideTilt;
  animGroup.add(glassBack);

  const glassLeft = makeMesh('lantern_glass_left', paneGeo, matGlass, false);
  glassLeft.position.set(midHalfW - L.glassInset, L.chamberMidY, 0);
  glassLeft.rotation.y = Math.PI * 0.5;
  glassLeft.rotation.z = -sideTilt;
  animGroup.add(glassLeft);

  const glassRight = makeMesh('lantern_glass_right', paneGeo, matGlass, false);
  glassRight.position.set(-(midHalfW - L.glassInset), L.chamberMidY, 0);
  glassRight.rotation.y = -Math.PI * 0.5;
  glassRight.rotation.z = sideTilt;
  animGroup.add(glassRight);
  paneGeo.dispose();

  // Curved brass interior reflector on back (-Z) wall
  const reflectorGeo = bakeConvexEdgeHighlight(makeCurvedPatch(paneW * 0.72, paneH * 0.66, 0.005 * S, 0.018 * S, 0.008 * S, {
    segX: 8, segY: 6, oval: 0.75
  }));
  const reflector = markNamedPart(makeMesh('lantern_back_reflector', reflectorGeo, matTrim));
  reflector.position.set(0, L.chamberMidY + 0.006 * S, -(midHalfW - L.glassInset - 0.014 * S));
  reflector.rotation.x = sideTilt;
  animGroup.add(reflector);
  reflectorGeo.dispose();

  // Optional exterior forged cage guard bars (structure knob)
  if (hasCageGuards) {
    const guardR = 0.0042 * S;
    const gMidX = midHalfW + 0.006 * S;
    const gBotX = L.chamberBotW * 0.5 + 0.006 * S;
    const gTopX = L.chamberTopW * 0.5 + 0.006 * S;
    const yLo = L.deckY + L.chamberH * 0.28;
    const yHi = L.deckY + L.chamberH * 0.72;

    // Rear horizontal & X-brace bars
    makeStrutBetween('lantern_guard_back_h1', [-gMidX * 0.92, yLo, -(gMidX - 0.002 * S)], [gMidX * 0.92, yLo, -(gMidX - 0.002 * S)], guardR, matIron, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 });
    makeStrutBetween('lantern_guard_back_h2', [-gMidX * 0.96, yHi, -(gMidX + 0.002 * S)], [gMidX * 0.96, yHi, -(gMidX + 0.002 * S)], guardR, matIron, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 });
    makeStrutBetween('lantern_guard_back_x1', [-gBotX * 0.88, L.deckY + 0.018 * S, -gBotX], [gTopX * 0.88, L.crownBotY - 0.018 * S, -gTopX], guardR * 0.9, matTrim, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 });
    makeStrutBetween('lantern_guard_back_x2', [gBotX * 0.88, L.deckY + 0.018 * S, -gBotX], [-gTopX * 0.88, L.crownBotY - 0.018 * S, -gTopX], guardR * 0.9, matTrim, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 });

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(`lantern_guard_${tag}_h1`, [sx * (gMidX - 0.002 * S), yLo, -gMidX * 0.92], [sx * (gMidX - 0.002 * S), yLo, gMidX * 0.92], guardR, matIron, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 });
      makeStrutBetween(`lantern_guard_${tag}_h2`, [sx * (gMidX + 0.002 * S), yHi, -gMidX * 0.96], [sx * (gMidX + 0.002 * S), yHi, gMidX * 0.96], guardR, matIron, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 });
      makeStrutBetween(`lantern_guard_${tag}_v1`, [sx * gBotX, L.deckY + 0.012 * S, 0], [sx * gTopX, L.crownBotY - 0.012 * S, 0], guardR * 0.95, matTrim, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 });
    }
  }

  // 3. Hinged Front Access Door (door_l_pivot at viewer-left -X, opens outward around -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorHalfW, L.chamberMidY, L.frontZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.55, 0] });

  const doorW = L.doorHalfW * 2;
  const stileW = 0.014 * S;
  const railH = 0.014 * S;
  const doorDepth = 0.012 * S;
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, doorDepth, 0.003 * S, 1, 2.4));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW - stileW * 1.9, railH, doorDepth * 0.92, 0.003 * S, 1, 2.4));

  const leftStile = makeMesh('lantern_door_stile_l', stileGeo, matIron);
  leftStile.position.set(stileW * 0.5, 0, 0);
  doorOffset.add(leftStile);

  const rightStile = makeMesh('lantern_door_stile_r', stileGeo, matIron);
  rightStile.position.set(doorW - stileW * 0.5, 0, 0);
  doorOffset.add(rightStile);

  const topRail = makeMesh('lantern_door_rail_top', railGeo, matIron);
  topRail.position.set(doorW * 0.5, L.doorH * 0.5 - railH * 0.5, 0);
  doorOffset.add(topRail);

  const botRail = makeMesh('lantern_door_rail_bot', railGeo, matIron);
  botRail.position.set(doorW * 0.5, -(L.doorH * 0.5 - railH * 0.5), 0);
  doorOffset.add(botRail);
  stileGeo.dispose();
  railGeo.dispose();

  const doorGlassGeo = makeRoundedBox(doorW - stileW * 1.85, L.doorH - railH * 1.85, 0.005 * S, 0.001 * S, 1, 2.0);
  const doorGlass = markNamedPart(makeMesh('lantern_door_glass', doorGlassGeo, matGlass, false));
  doorGlass.position.set(doorW * 0.5, 0, 0);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  if (hasCageGuards) {
    const fgR = 0.0038 * S;
    makeStrutBetween('lantern_door_guard_v', [doorW * 0.5, -(L.doorH * 0.45), 0.007 * S], [doorW * 0.5, L.doorH * 0.45, 0.007 * S], fgR, matTrim, { parent: doorOffset, embed: 0.005 * S, radialSeg: 6 });
    makeStrutBetween('lantern_door_guard_h', [stileW * 0.7, 0, 0.009 * S], [doorW - stileW * 0.7, 0, 0.009 * S], fgR, matIron, { parent: doorOffset, embed: 0.005 * S, radialSeg: 6 });
  }

  // Barrel hinges & thumb latch on door
  const hingePinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [0.006 * S, -0.012 * S],
    [0.006 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 8));
  for (const [hi, hy] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
    const hp = makeMesh(`lantern_door_hinge_${hi}`, hingePinGeo, matTrim);
    hp.position.set(0, hy, 0.004 * S);
    doorOffset.add(hp);
  }
  hingePinGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.028 * S, 0.014 * S, 0.003 * S, 1, 2.4));
  const doorLatch = markNamedPart(makeMesh('lantern_door_latch', latchGeo, matTrim));
  doorLatch.position.set(doorW - 0.002 * S, 0, 0.009 * S);
  doorOffset.add(doorLatch);
  latchGeo.dispose();

  // 4. Interior Wax Candle & Flickering Flame Core (core_pivot)
  const candleGeo = makeLatheProfile([
    [0, 0],
    [L.rCandle * 1.04, 0],
    [L.rCandle * 1.02, L.candleH * 0.45],
    [L.rCandle * 0.96, L.candleH * 0.88],
    [L.rCandle * 1.04, L.candleH * 0.96],
    [L.rCandle * 0.72, L.candleH],
    [L.rCandle * 0.35, L.candleH * 0.94],
    [0, L.candleH * 0.94]
  ], 14);
  const candleMesh = markNamedPart(makeMesh('lantern_candle_body', candleGeo, matWax));
  candleMesh.position.set(0, L.deckY + 0.008 * S, 0);
  animGroup.add(candleMesh);
  candleGeo.dispose();

  const dripGeo = makeSmoothBlob(0.0085 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.0, scaleX: 0.75, scaleY: 1.8, scaleZ: 0.75, seed: 11 });
  for (const [di, ang] of [[1, 0.4], [2, 2.3], [3, -1.6]]) {
    const drip = makeMesh(`lantern_wax_drip_${di}`, dripGeo, matWax);
    drip.position.set(Math.cos(ang) * L.rCandle * 0.94, L.deckY + L.candleH * 0.78, Math.sin(ang) * L.rCandle * 0.94);
    animGroup.add(drip);
  }
  dripGeo.dispose();

  makeStrutBetween(
    'lantern_candle_wick',
    [0, L.deckY + L.candleH * 0.92, 0],
    [0, L.wickTopY + 0.004 * S, 0],
    0.0026 * S,
    matDish,
    { parent: animGroup, embed: 0.003 * S, radialSeg: 6 }
  );

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.wickTopY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.005 * S, bobHz: 4.8 }
  }));

  const rFlame = 0.016 * S;
  const flameH = Math.min(0.068 * S, L.chamberH * 0.34);
  const flameCoreGeo = makeLatheProfile([
    [0, 0],
    [rFlame * 0.65, flameH * 0.14],
    [rFlame * 0.85, flameH * 0.34],
    [rFlame * 0.56, flameH * 0.66],
    [rFlame * 0.22, flameH * 0.88],
    [0, flameH]
  ], 12);
  const flameCore = markNamedPart(makeMesh('lantern_flame_core', flameCoreGeo, matFlameCore, false));
  corePivot.add(flameCore);
  flameCoreGeo.dispose();

  const flameHaloGeo = makeLatheProfile([
    [0, -0.002 * S],
    [rFlame * 1.15, flameH * 0.16],
    [rFlame * 1.38, flameH * 0.38],
    [rFlame * 0.94, flameH * 0.72],
    [rFlame * 0.36, flameH * 1.04],
    [0, flameH * 1.24]
  ], 12);
  const flameHalo = markNamedPart(makeMesh('lantern_flame_halo', flameHaloGeo, matFlameHalo, false));
  flameHalo.rotation.z = 0.08;
  corePivot.add(flameHalo);
  flameHaloGeo.dispose();

  // 5. Stepped Crown Eave, Cupola Dome, Vented Chimney & Finial
  const eaveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eaveW, L.eaveH, L.eaveW, 0.008 * S, {
    segments: 2, smoothness: 2.35, taper: 0.84, taperAnchor: 'bottom'
  }));
  const eaveMesh = markNamedPart(makeMesh('lantern_crown_eave', eaveGeo, matIron));
  eaveMesh.position.set(0, L.crownBotY + L.eaveH * 0.5 - 0.004 * S, 0);
  animGroup.add(eaveMesh);
  eaveGeo.dispose();

  const rDomeBot = L.eaveW * 0.54;
  const rChimney = 0.038 * S;
  const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rDomeBot, 0],
    [rDomeBot * 0.92, L.domeH * 0.22],
    [rDomeBot * 0.68, L.domeH * 0.56],
    [rChimney * 1.38, L.domeH * 0.86],
    [rChimney * 1.08, L.domeH],
    [0, L.domeH]
  ], 8));
  const domeMesh = markNamedPart(makeMesh('lantern_roof_dome', domeGeo, matIron));
  domeMesh.position.set(0, L.crownBotY + L.eaveH - 0.008 * S, 0);
  domeMesh.rotation.y = Math.PI * 0.125;
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const chimneyRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rChimney * 1.12, 0],
    [rChimney * 1.18, 0.010 * S],
    [rChimney * 0.96, 0.016 * S],
    [0, 0.016 * S]
  ], 12));
  const chimneyRing = makeMesh('lantern_chimney_collar', chimneyRingGeo, matTrim);
  chimneyRing.position.set(0, L.chimneyBaseY, 0);
  animGroup.add(chimneyRing);
  chimneyRingGeo.dispose();

  for (let vi = 0; vi < 4; vi++) {
    const ang = vi * Math.PI * 0.5 + Math.PI * 0.25;
    const vx = Math.cos(ang) * rChimney * 0.84;
    const vz = Math.sin(ang) * rChimney * 0.84;
    makeStrutBetween(
      `lantern_chimney_vent_${vi + 1}`,
      [vx, L.chimneyBaseY + 0.008 * S, vz],
      [vx * 0.92, L.chimneyBaseY + L.chimneyH, vz * 0.92],
      0.005 * S,
      matIron,
      { parent: animGroup, embed: 0.006 * S, radialSeg: 6 }
    );
  }

  const rainCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rChimney * 1.55, 0],
    [rChimney * 1.48, 0.008 * S],
    [rChimney * 0.82, 0.022 * S],
    [rChimney * 0.36, 0.032 * S],
    [0, 0.034 * S]
  ], 12));
  const rainCap = markNamedPart(makeMesh('lantern_chimney_cap', rainCapGeo, matIron));
  rainCap.position.set(0, L.chimneyBaseY + L.chimneyH - 0.006 * S, 0);
  animGroup.add(rainCap);
  rainCapGeo.dispose();

  const finialRing = markNamedPart(makeMesh('lantern_finial_loop', new THREE.TorusGeometry(0.016 * S, 0.0042 * S, 8, 16), matTrim));
  finialRing.position.set(0, L.capTopY + 0.018 * S, 0);
  animGroup.add(finialRing);
  rivetGeo.dispose();

  // 6. Swinging Top Bail Handle (handle_pivot)
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.024 * S, 0.020 * S, 0.004 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`lantern_bail_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matTrim);
    ear.position.set(sx * (L.bailSpanX - 0.008 * S), L.bailHingeY, 0);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.bailHingeY, 0], {
    role: 'carry_bail',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 75] }
  }));

  const bailPts = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const ang = Math.PI * t;
    bailPts.push([
      -Math.cos(ang) * L.bailSpanX,
      Math.sin(ang) * L.bailArchH,
      0
    ]);
  }
  const bailGeo = makeTaperedTube(bailPts, 0.0052 * S, 18, 8, { profile: 'round', capEnds: true });
  const bailMesh = markNamedPart(makeMesh('lantern_bail_arch', bailGeo, matIron));
  handlePivot.add(bailMesh);
  bailGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.036 * S],
    [0.008 * S, -0.036 * S],
    [0.0115 * S, -0.022 * S],
    [0.0125 * S, 0],
    [0.0115 * S, 0.022 * S],
    [0.008 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 10));
  const bailGrip = markNamedPart(makeMesh('lantern_bail_grip', gripGeo, matTrim));
  bailGrip.rotation.z = Math.PI * 0.5;
  bailGrip.position.set(0, L.bailArchH, 0);
  handlePivot.add(bailGrip);
  gripGeo.dispose();

  // 7. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.deckY + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_lantern_body',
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