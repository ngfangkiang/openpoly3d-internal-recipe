// Asset: siege_torch_stand | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'siege_torch_stand',
  name: 'Siege Torch Stand',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['medieval', 'siege', 'torch', 'brazier', 'lighting', 'fortress', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    flame_fx: 'Center of the brazier fire cage for dynamic fire or ember VFX particles',
    top_stack: 'Crown apex above the brazier cage for beacon or status signifiers',
    slot_1: 'Side iron rack cradle for spare pitch flasks or handheld torches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iron_citadel',
      options: ['iron_citadel', 'gilded_vanguard', 'ashen_bastion']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.45,
      min: 1.90,
      max: 3.10,
      step: 0.10
    },
    cageRibCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasWarBanner: {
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
      label: 'Iron Citadel Brazier',
      values: { colorway: 'iron_citadel', accentColor: '', standHeight: 2.45, cageRibCount: 6, hasWarBanner: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Outpost Torch',
      values: { colorway: 'ashen_bastion', accentColor: '', standHeight: 1.90, cageRibCount: 4, hasWarBanner: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Vanguard Beacon',
      values: { colorway: 'gilded_vanguard', accentColor: '', standHeight: 3.10, cageRibCount: 8, hasWarBanner: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Siege Watchfire',
      values: { colorway: 'iron_citadel', accentColor: '#FF9E2C', standHeight: 2.55, cageRibCount: 6, hasWarBanner: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arcane Bastion Spire',
      values: { colorway: 'gilded_vanguard', accentColor: '#00E5FF', standHeight: 2.25, cageRibCount: 8, hasWarBanner: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wall_mounted_iron_sconce',
    'siege_pitch_barrel',
    'medieval_watch_lantern',
    'ironbound_brazier_pit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iron_citadel', 'gilded_vanguard', 'ashen_bastion'], 'iron_citadel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.90, 3.10, 2.45);
  const rawRibs = clampInt(options.cageRibCount, 4, 8, 6);
  const cageRibCount = rawRibs % 2 === 0 ? rawRibs : clampInt(rawRibs + 1, 4, 8, 6);
  const hasWarBanner = options.hasWarBanner !== undefined ? Boolean(options.hasWarBanner) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, cageRibCount, hasWarBanner, nightMode, scale: scaleVal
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
    iron_citadel:    { stone: '#737B86', wood: '#7D512D', iron: '#3A414A', brass: '#D4A24C', cloth: '#B8333F', flame: '#FF9E2C', ember: '#E8531A' },
    gilded_vanguard: { stone: '#868C94', wood: '#8E5E36', iron: '#444C56', brass: '#E2B455', cloth: '#2B5EB8', flame: '#FFB340', ember: '#F06224' },
    ashen_bastion:   { stone: '#5F6670', wood: '#5B3D24', iron: '#2F353D', brass: '#A68D5B', cloth: '#3B6E4C', flame: '#FF8426', ember: '#D9441A' }
  };
  const pal = PALETTES[colorway] || PALETTES.iron_citadel;
  const flameHex = resolveHex(accentColor, pal.flame);
  const clothHex = resolveHex(accentColor, pal.cloth);

  const S = scaleVal;
  const totalH = standHeight * S;
  const plinthH = 0.28 * S;
  const rPlinthBot = 0.34 * S;
  const rPlinthTop = 0.24 * S;
  const footH = 0.14 * S;
  const rPostBot = 0.115 * S;
  const rPostTop = 0.088 * S;
  const cageH = 0.44 * S;
  const dishH = 0.14 * S;
  const postTopY = totalH - cageH - dishH;
  const dishBaseY = postTopY - 0.02 * S;
  const dishTopY = dishBaseY + dishH;
  const rDishBot = 0.13 * S;
  const rDishTop = 0.27 * S;
  const rCageMid = 0.33 * S;
  const rCageTop = 0.30 * S;
  const cageTopY = dishTopY + cageH;
  const flameBaseY = dishTopY + 0.04 * S;
  const flameH = 0.36 * S;
  const lowerCollarY = plinthH + (postTopY - plinthH) * 0.26;
  const midCollarY = plinthH + (postTopY - plinthH) * 0.58;
  const upperCollarY = postTopY - 0.14 * S;
  const rFlask = 0.068 * S;
  const flaskH = 0.20 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinthBot, rPlinthTop, footH,
    rPostBot, rPostTop, cageH, dishH, postTopY, dishBaseY, dishTopY,
    rDishBot, rDishTop, rCageMid, rCageTop, cageTopY,
    flameBaseY, flameH, lowerCollarY, midCollarY, upperCollarY,
    rFlask, flaskH, cageRibCount, hasWarBanner
  });

  const matStone = makeMat('mat_torch_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_torch_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_torch_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_torch_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_torch_cloth', 'cloth_accent', {
    color: clothHex,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'cloth_fold',
    side: THREE.DoubleSide
  });
  const matCharcoal = makeMat('mat_torch_charcoal', 'stone_mineral', {
    color: '#2A282B',
    roughness: 0.91,
    metalness: 0.02,
    microKind: 'bark'
  });
  const matLeather = makeMat('mat_torch_leather', 'secondary_trim', {
    color: '#5A3A22',
    roughness: 0.72,
    metalness: 0.03,
    microKind: 'leather'
  });
  const matEmber = makeMat('mat_torch_ember', 'emissive_core', {
    color: pal.ember,
    roughness: 0.32,
    metalness: 0.04,
    emissive: pal.ember,
    emissiveIntensity: nightMode ? 1.25 : 0.24,
    dayEmissive: pal.ember,
    dayEmissiveIntensity: 0.24,
    nightEmissive: pal.ember,
    nightEmissiveIntensity: 1.25
  });
  const matFlame = makeMat('mat_torch_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.75 : 0.45,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iron_citadel;
    const fHex = rHex(applied.accentColor, p.flame);
    const cHex = rHex(applied.accentColor, p.cloth);
    if (matByName.mat_torch_stone) matByName.mat_torch_stone.color.set(p.stone);
    if (matByName.mat_torch_wood) matByName.mat_torch_wood.color.set(p.wood);
    if (matByName.mat_torch_iron) matByName.mat_torch_iron.color.set(p.iron);
    if (matByName.mat_torch_brass) matByName.mat_torch_brass.color.set(p.brass);
    if (matByName.mat_torch_cloth) matByName.mat_torch_cloth.color.set(cHex);
    if (matByName.mat_torch_ember) {
      matByName.mat_torch_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_torch_ember, p.ember, 0.24);
      setNightEmissive(matByName.mat_torch_ember, p.ember, 1.25);
    }
    if (matByName.mat_torch_flame) {
      matByName.mat_torch_flame.color.set(fHex);
      setDayEmissive(matByName.mat_torch_flame, fHex, 0.45);
      setNightEmissive(matByName.mat_torch_flame, fHex, 1.75);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, 0.06 * S],
    [L.rPlinthBot * 0.88, 0.14 * S],
    [L.rPlinthTop, L.plinthH - 0.03 * S],
    [L.rPlinthTop * 0.88, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('torch_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const baseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPostBot + 0.065 * S, 0],
    [L.rPostBot + 0.070 * S, 0.045 * S],
    [L.rPostBot + 0.035 * S, 0.11 * S],
    [L.rPostBot + 0.022 * S, 0.14 * S],
    [0, 0.14 * S]
  ], 10));
  const baseCollar = markNamedPart(makeMesh('torch_base_collar', baseCollarGeo, matIron));
  baseCollar.position.set(0, L.plinthH - 0.015 * S, 0);
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.17 * S, 0.016 * S, 2, 2.5, 0.82));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const rFoot = L.rPlinthBot - 0.03 * S;

    const foot = makeMesh(`torch_claw_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(ca * rFoot, L.footH * 0.5, sa * rFoot);
    foot.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(foot);

    const bolt = makeMesh(`torch_foot_bolt_${i + 1}`, rivetGeo, matBrass);
    bolt.position.set(ca * (rFoot + 0.035 * S), L.footH * 0.72, sa * (rFoot + 0.035 * S));
    animGroup.add(bolt);

    const rAnchor = L.rPlinthTop * 0.84;
    const rCollarTarget = L.rPostBot + 0.010 * S;
    makeStrutBetween(
      `torch_brace_strut_${i + 1}`,
      [ca * rAnchor, L.plinthH - 0.02 * S, sa * rAnchor],
      [ca * rCollarTarget, L.lowerCollarY, sa * rCollarTarget],
      [0.024 * S, 0.018 * S],
      matIron,
      { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
    );
  }
  footGeo.dispose();

  const postGeo = makeLatheProfile([
    [0, L.plinthH - 0.03 * S],
    [L.rPostBot, L.plinthH - 0.03 * S],
    [L.rPostBot * 0.94, L.lowerCollarY],
    [L.rPostBot * 0.86, L.midCollarY],
    [L.rPostTop, L.postTopY + 0.02 * S],
    [0, L.postTopY + 0.02 * S]
  ], 10);
  const postMesh = markNamedPart(makeMesh('torch_timber_post', postGeo, matWood));
  animGroup.add(postMesh);
  postGeo.dispose();

  const collarBands = [
    ['lower', L.lowerCollarY, L.rPostBot * 0.94 + 0.022 * S, 0.095 * S],
    ['mid', L.midCollarY, L.rPostBot * 0.86 + 0.020 * S, 0.085 * S],
    ['upper', L.upperCollarY, L.rPostTop + 0.022 * S, 0.095 * S]
  ];
  for (const [tag, cy, cr, ch] of collarBands) {
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -ch * 0.5],
      [cr - 0.008 * S, -ch * 0.5],
      [cr, -ch * 0.34],
      [cr, ch * 0.34],
      [cr - 0.008 * S, ch * 0.5],
      [0, ch * 0.5]
    ], 10));
    const band = markNamedPart(makeMesh(`torch_collar_${tag}`, bandGeo, matIron));
    band.position.set(0, cy, 0);
    animGroup.add(band);
    bandGeo.dispose();

    for (let r = 0; r < 4; r++) {
      const ra = r * Math.PI * 0.5;
      const rv = makeMesh(`torch_collar_${tag}_rivet_${r + 1}`, rivetGeo, matBrass);
      rv.position.set(Math.cos(ra) * (cr + 0.004 * S), cy, Math.sin(ra) * (cr + 0.004 * S));
      animGroup.add(rv);
    }
  }

  const plaqueW = 0.16 * S;
  const plaqueH = 0.21 * S;
  const plaqueD = 0.032 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.010 * S, 2, 2.4, 0.88));
  const plaqueMesh = markNamedPart(makeMesh('torch_heraldic_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.midCollarY, L.rPostBot * 0.86 + 0.026 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_siege_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B455';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.20);
    ctx2d.quadraticCurveTo(w * 0.74, h * 0.48, w * 0.5, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.26, h * 0.48, w * 0.5, h * 0.20);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF0C2';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('KEEP', w * 0.5, h * 0.87, w - 48);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.24 });
  mountSurfaceDecal('torch_front_crest_decal', plaqueMesh, matCrestDecal, [plaqueW * 0.80, plaqueH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const rearLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.075 * S, 0.048 * S, 0.010 * S, 1, 2.5));
  const rearLug = makeMesh('torch_rear_chain_lug', rearLugGeo, matIron);
  rearLug.position.set(0, L.midCollarY, -(L.rPostBot * 0.86 + 0.022 * S));
  animGroup.add(rearLug);
  rearLugGeo.dispose();

  const rearRingGeo = new THREE.TorusGeometry(0.052 * S, 0.012 * S, 8, 16);
  const rearRing = markNamedPart(makeMesh('torch_rear_mooring_ring', rearRingGeo, matBrass));
  rearRing.position.set(0, L.midCollarY - 0.048 * S, -(L.rPostBot * 0.86 + 0.048 * S));
  rearRing.rotation.x = 0.22;
  animGroup.add(rearRing);
  rearRingGeo.dispose();

  const shelfX = -(L.rPostBot * 0.88 + 0.088 * S);
  const shelfY = L.midCollarY - 0.10 * S;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.026 * S, 0.16 * S, 0.008 * S, 1, 2.5));
  const shelfMesh = markNamedPart(makeMesh('torch_fuel_shelf', shelfGeo, matIron));
  shelfMesh.position.set(shelfX, shelfY, 0);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  makeStrutBetween(
    'torch_fuel_shelf_brace',
    [-(L.rPostBot * 0.90), shelfY - 0.16 * S, 0],
    [shelfX - 0.04 * S, shelfY, 0],
    0.015 * S,
    matIron,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );

  const flaskGeo = makeLatheProfile([
    [0, 0],
    [L.rFlask * 0.78, 0],
    [L.rFlask, L.flaskH * 0.25],
    [L.rFlask * 0.96, L.flaskH * 0.62],
    [L.rFlask * 0.42, L.flaskH * 0.84],
    [L.rFlask * 0.48, L.flaskH],
    [0, L.flaskH]
  ], 12);
  const flaskMesh = markNamedPart(makeMesh('torch_pitch_flask', flaskGeo, matBrass));
  flaskMesh.position.set(shelfX - 0.01 * S, shelfY + 0.010 * S, 0);
  animGroup.add(flaskMesh);
  flaskGeo.dispose();

  const stopperGeo = makeLatheProfile([
    [0, 0],
    [L.rFlask * 0.34, 0],
    [L.rFlask * 0.40, 0.036 * S],
    [0, 0.036 * S]
  ], 8);
  const stopperMesh = makeMesh('torch_flask_stopper', stopperGeo, matLeather);
  stopperMesh.position.set(shelfX - 0.01 * S, shelfY + 0.006 * S + L.flaskH, 0);
  animGroup.add(stopperMesh);
  stopperGeo.dispose();

  const strapGeo = new THREE.TorusGeometry(L.rFlask + 0.007 * S, 0.010 * S, 6, 14);
  const strapMesh = makeMesh('torch_flask_strap', strapGeo, matLeather);
  strapMesh.rotation.x = Math.PI * 0.5;
  strapMesh.position.set(shelfX - 0.01 * S, shelfY + 0.010 * S + L.flaskH * 0.46, 0);
  animGroup.add(strapMesh);
  strapGeo.dispose();

  if (L.hasWarBanner) {
    const armLen = 0.44 * S;
    const armY = L.upperCollarY + 0.01 * S;
    const armStartX = L.rPostTop * 0.85;
    const armEndX = armStartX + armLen;

    makeStrutBetween(
      'torch_banner_arm',
      [armStartX, armY, 0],
      [armEndX, armY + 0.03 * S, 0],
      [0.020 * S, 0.016 * S],
      matIron,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'torch_banner_arm_brace',
      [L.rPostTop * 0.90, armY - 0.22 * S, 0],
      [armStartX + armLen * 0.52, armY + 0.015 * S, 0],
      0.013 * S,
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const finialMesh = makeMesh('torch_banner_finial', finialGeo, matBrass);
    finialMesh.position.set(armEndX + 0.018 * S, armY + 0.032 * S, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    const bannerW = 0.28 * S;
    const bannerH = 0.62 * S;
    const bannerCenterX = armStartX + armLen * 0.55;
    const bannerGeo = makeSubdividedSheet(bannerW, bannerH, 0.010 * S, {
      segX: 8,
      segY: 10,
      topWidthRatio: 1.0,
      bottomWidthRatio: 0.62,
      curveZ: 0.032 * S,
      pleatAmp: 0.012 * S,
      pleatCount: 2,
      centered: false
    });
    const bannerMesh = markNamedPart(makeMesh('torch_war_banner', bannerGeo, matCloth));
    bannerMesh.receiveShadow = false;
    bannerMesh.position.set(bannerCenterX, armY - 0.012 * S, 0);
    animGroup.add(bannerMesh);
    bannerGeo.dispose();

    const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(bannerW + 0.02 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.5));
    const trimBar = makeMesh('torch_banner_trim_bar', trimBarGeo, matBrass);
    trimBar.position.set(bannerCenterX, armY - 0.010 * S, 0);
    animGroup.add(trimBar);
    trimBarGeo.dispose();

    const ringLoopGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 10);
    for (const [rIdx, rx] of [-bannerW * 0.34, 0, bannerW * 0.34].entries()) {
      const loop = makeMesh(`torch_banner_ring_${rIdx + 1}`, ringLoopGeo, matBrass);
      loop.rotation.y = Math.PI * 0.5;
      loop.position.set(bannerCenterX + rx, armY + 0.010 * S, 0);
      animGroup.add(loop);
    }
    ringLoopGeo.dispose();
  }

  const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDishBot, 0],
    [L.rDishBot + 0.03 * S, 0.035 * S],
    [L.rDishTop, L.dishH - 0.025 * S],
    [L.rDishTop + 0.022 * S, L.dishH],
    [L.rDishTop - 0.030 * S, L.dishH],
    [L.rDishBot * 0.85, 0.045 * S],
    [0, 0.045 * S]
  ], 12));
  const dishMesh = markNamedPart(makeMesh('torch_brazier_dish', dishGeo, matIron));
  dishMesh.position.set(0, L.dishBaseY, 0);
  animGroup.add(dishMesh);
  dishGeo.dispose();

  const crownRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rCageTop, 0.024 * S, 10, 20));
  const crownRing = markNamedPart(makeMesh('torch_cage_crown_ring', crownRingGeo, matIron));
  crownRing.rotation.x = Math.PI * 0.5;
  crownRing.position.set(0, L.cageTopY, 0);
  animGroup.add(crownRing);
  crownRingGeo.dispose();

  const midRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rCageMid - 0.006 * S, 0.016 * S, 8, 20));
  const midRing = makeMesh('torch_cage_mid_ring', midRingGeo, matBrass);
  midRing.rotation.x = Math.PI * 0.5;
  midRing.position.set(0, L.dishTopY + L.cageH * 0.54, 0);
  animGroup.add(midRing);
  midRingGeo.dispose();

  const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.018 * S, 0.045 * S],
    [0, 0.115 * S]
  ], 4)));

  for (let i = 0; i < L.cageRibCount; i++) {
    const ang = (i / L.cageRibCount) * Math.PI * 2;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const ribPts = [
      [ca * (L.rDishTop - 0.02 * S), L.dishTopY - 0.018 * S, sa * (L.rDishTop - 0.02 * S)],
      [ca * (L.rCageMid + 0.015 * S), L.dishTopY + L.cageH * 0.36, sa * (L.rCageMid + 0.015 * S)],
      [ca * (L.rCageMid + 0.006 * S), L.dishTopY + L.cageH * 0.72, sa * (L.rCageMid + 0.006 * S)],
      [ca * L.rCageTop, L.cageTopY + 0.010 * S, sa * L.rCageTop]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.020 * S, 0.018 * S, 0.016 * S, 0.018 * S], 10, 6, {
      profile: 'rect',
      aspect: 1.35,
      capEnds: true
    });
    const ribMesh = makeMesh(`torch_cage_rib_${i + 1}`, ribGeo, matIron);
    animGroup.add(ribMesh);
    ribGeo.dispose();

    const spike = makeMesh(`torch_crown_spike_${i + 1}`, spikeGeo, matBrass);
    spike.position.set(ca * L.rCageTop, L.cageTopY + 0.012 * S, sa * L.rCageTop);
    spike.rotation.y = -ang;
    animGroup.add(spike);
  }
  spikeGeo.dispose();
  rivetGeo.dispose();

  const logGeo = makeRoundedBox(0.068 * S, 0.064 * S, 0.32 * S, 0.014 * S, 1, 2.3);
  for (let i = 0; i < 4; i++) {
    const log = makeMesh(`torch_charred_log_${i + 1}`, logGeo, matCharcoal);
    const la = (i / 4) * Math.PI + (rand() - 0.5) * 0.25;
    log.position.set(
      Math.cos(la) * 0.035 * S,
      L.dishTopY + 0.025 * S + (i % 2) * 0.032 * S,
      Math.sin(la) * 0.035 * S
    );
    log.rotation.set(0.18 + (rand() - 0.5) * 0.14, la, (rand() - 0.5) * 0.18);
    animGroup.add(log);
  }
  logGeo.dispose();

  const emberGeo = makeSmoothBlob(0.17 * S, {
    wSeg: 12,
    hSeg: 8,
    amp: 0.12,
    freq: 3.4,
    scaleX: 1.05,
    scaleY: 0.52,
    scaleZ: 1.05,
    seed: 19
  });
  const emberMesh = markNamedPart(makeMesh('torch_ember_bed', emberGeo, matEmber, false));
  emberMesh.position.set(0, L.dishTopY + 0.045 * S, 0);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.flameBaseY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 1.6 }
  }));

  const flameMainGeo = makeLatheProfile([
    [0, 0],
    [0.095 * S, 0.03 * S],
    [0.125 * S, 0.11 * S],
    [0.092 * S, 0.22 * S],
    [0.038 * S, 0.31 * S],
    [0, L.flameH]
  ], 10);
  const flameMain = markNamedPart(makeMesh('torch_flame_core', flameMainGeo, matFlame, false));
  corePivot.add(flameMain);
  flameMainGeo.dispose();

  const tongueGeo = makeLatheProfile([
    [0, 0],
    [0.052 * S, 0.02 * S],
    [0.064 * S, 0.09 * S],
    [0.032 * S, 0.19 * S],
    [0, 0.25 * S]
  ], 8);
  for (let t = 0; t < 3; t++) {
    const ta = (t / 3) * Math.PI * 2 + 0.35;
    const tongue = makeMesh(`torch_flame_tongue_${t + 1}`, tongueGeo, matEmber, false);
    tongue.position.set(Math.cos(ta) * 0.068 * S, 0.02 * S, Math.sin(ta) * 0.068 * S);
    tongue.rotation.set(Math.sin(ta) * 0.22, -ta, -Math.cos(ta) * 0.22);
    corePivot.add(tongue);
  }
  tongueGeo.dispose();

  addSocket('flame_fx', corePivot, [0, L.flameH * 0.65, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, L.cageTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [shelfX - 0.01 * S, shelfY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, baseCollar], {
    name: 'col_torch_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([postMesh, dishMesh, crownRing], {
    name: 'col_torch_shaft_brazier',
    type: 'capsule',
    axis: 'y',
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