// Asset: halloween_bat_prop | Pack: holiday | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Halloween bat prop perched on a gnarled gothic stand with articulated wings, witch hat & hanging lantern.
// Zeroed rest pose on head_pivot, wing_l/r_pivot, core_pivot; day/night emissive roundtrip safe.

export const meta = {
  id: 'halloween_bat_prop',
  name: 'Halloween Bat Prop',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'holiday_decor', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['halloween', 'bat', 'holiday', 'spooky', 'lantern', 'prop', 'gothic', 'pumpkin'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown perch above the bat head for small spooky VFX or floating icons',
    vfx_emitter: 'Glowing core anchor on the lantern flame or chest brooch for night aura particles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'midnight_plum',
      options: ['midnight_plum', 'pumpkin_spice', 'gothic_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wingSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasWitchHat: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLantern: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Midnight Plum Bat',
      values: { colorway: 'midnight_plum', accentColor: '', wingSpan: 1.0, hasWitchHat: true, hasLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Bat',
      values: { colorway: 'gothic_crimson', accentColor: '', wingSpan: 0.75, hasWitchHat: false, hasLantern: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Pumpkin Sovereign',
      values: { colorway: 'pumpkin_spice', accentColor: '', wingSpan: 1.35, hasWitchHat: true, hasLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Haunted Night Glow',
      values: { colorway: 'midnight_plum', accentColor: '#FF9E2C', wingSpan: 1.15, hasWitchHat: true, hasLantern: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Crimson Lantern Keeper',
      values: { colorway: 'gothic_crimson', accentColor: '#FF3B6B', wingSpan: 1.25, hasWitchHat: false, hasLantern: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'jack_o_lantern_lamp',
    'haunted_candelabra_prop',
    'witch_cauldron_prop',
    'spooky_graveyard_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeVinylHead, makeFaceted, bakeConvexEdgeHighlight,
    buildStylizedEye, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['midnight_plum', 'pumpkin_spice', 'gothic_crimson'], 'midnight_plum');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wingSpan = clamp(options.wingSpan, 0.75, 1.35, 1.0);
  const hasWitchHat = options.hasWitchHat !== undefined ? Boolean(options.hasWitchHat) : true;
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, wingSpan, hasWitchHat, hasLantern, nightMode, scale: scaleVal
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
    midnight_plum: {
      fur: '#3A2A4D',
      chest: '#594273',
      membrane: '#6B366E',
      cloth: '#2B1F3A',
      ribbon: '#D96B27',
      stone: '#5B5E68',
      wood: '#5A3D2B',
      iron: '#2D313A',
      brass: '#D4A24C',
      pumpkin: '#E06D22',
      glow: '#FF9E2C',
      iris: '#FF9E2C'
    },
    pumpkin_spice: {
      fur: '#463339',
      chest: '#6E5056',
      membrane: '#9E472A',
      cloth: '#3B2330',
      ribbon: '#E88B28',
      stone: '#69625C',
      wood: '#6B4628',
      iron: '#343238',
      brass: '#E2B14C',
      pumpkin: '#F07C24',
      glow: '#FFB340',
      iris: '#FFD166'
    },
    gothic_crimson: {
      fur: '#2E2A36',
      chest: '#4A4254',
      membrane: '#8E2438',
      cloth: '#261822',
      ribbon: '#C93B4B',
      stone: '#525660',
      wood: '#4B3228',
      iron: '#262930',
      brass: '#C9A252',
      pumpkin: '#D95B26',
      glow: '#FF3B6B',
      iris: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.midnight_plum;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const L = strictLayout({
    S,
    rPlinth1: 0.25 * S,
    rPlinth2: 0.185 * S,
    plinthH1: 0.068 * S,
    plinthH2: 0.056 * S,
    plinthTopY: 0.124 * S,
    rPost: 0.026 * S,
    perchY: 0.50 * S,
    rBody: 0.105 * S,
    bodyH: 0.20 * S,
    bodyCenterY: 0.625 * S,
    headH: 0.195 * S,
    headPivotY: 0.715 * S,
    wingY: 0.655 * S,
    wingLen: 0.33 * wingSpan * S,
    wingH: 0.23 * S,
    rPumpkin: 0.062 * S,
    rLantern: 0.058 * S,
    lanternH: 0.135 * S,
    hasWitchHat,
    hasLantern
  });

  const matStone = makeMat('mat_bat_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_bat_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark',
    weathering: 'subtle'
  });
  const matFur = makeMat('mat_bat_fur', 'organic_skin', {
    color: pal.fur,
    roughness: 0.54,
    metalness: 0.03,
    aoMode: 'cool'
  });
  const matChest = makeMat('mat_bat_chest', 'organic_skin', {
    color: pal.chest,
    roughness: 0.58,
    metalness: 0.02,
    aoMode: 'cool'
  });
  const matMembrane = makeMat('mat_bat_membrane', 'cloth_accent', {
    color: pal.membrane,
    roughness: 0.64,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matCloth = makeMat('mat_bat_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matRibbon = makeMat('mat_bat_ribbon', 'cloth_accent', {
    color: pal.ribbon,
    roughness: 0.66,
    metalness: 0.04
  });
  const matIron = makeMat('mat_bat_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_bat_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matPumpkin = makeMat('mat_bat_pumpkin', 'organic_skin', {
    color: pal.pumpkin,
    roughness: 0.48,
    metalness: 0.02
  });
  const matFang = makeMat('mat_bat_fang', 'organic_skin', {
    color: '#FFF6E5',
    roughness: 0.16,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_bat_glass', 'glass_clear', {
    color: '#FFF2D6',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_bat_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.midnight_plum;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bat_stone) matByName.mat_bat_stone.color.set(p.stone);
    if (matByName.mat_bat_wood) matByName.mat_bat_wood.color.set(p.wood);
    if (matByName.mat_bat_fur) matByName.mat_bat_fur.color.set(p.fur);
    if (matByName.mat_bat_chest) matByName.mat_bat_chest.color.set(p.chest);
    if (matByName.mat_bat_membrane) matByName.mat_bat_membrane.color.set(p.membrane);
    if (matByName.mat_bat_cloth) matByName.mat_bat_cloth.color.set(p.cloth);
    if (matByName.mat_bat_ribbon) matByName.mat_bat_ribbon.color.set(p.ribbon);
    if (matByName.mat_bat_iron) matByName.mat_bat_iron.color.set(p.iron);
    if (matByName.mat_bat_brass) matByName.mat_bat_brass.color.set(p.brass);
    if (matByName.mat_bat_pumpkin) matByName.mat_bat_pumpkin.color.set(p.pumpkin);
    if (matByName.mat_bat_glow) {
      matByName.mat_bat_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bat_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_bat_glow, gHex, 1.45);
    }
  });

  // 1. Gothic Octagonal Stone Plinth & Iron Scroll Brackets
  const plinth1Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth1, 0],
    [L.rPlinth1 * 0.98, L.plinthH1 * 0.72],
    [L.rPlinth1 * 0.90, L.plinthH1],
    [0, L.plinthH1]
  ], 8)));
  const plinth1 = markNamedPart(makeMesh('bat_plinth_base', plinth1Geo, matStone));
  plinth1.rotation.y = Math.PI / 8;
  animGroup.add(plinth1);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH1 - 0.008 * S],
    [L.rPlinth2, L.plinthH1 - 0.008 * S],
    [L.rPlinth2 * 0.94, L.plinthTopY - 0.010 * S],
    [L.rPlinth2 * 0.86, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8)));
  const plinth2 = markNamedPart(makeMesh('bat_plinth_upper', plinth2Geo, matStone));
  plinth2.rotation.y = Math.PI / 8;
  animGroup.add(plinth2);
  plinth2Geo.dispose();

  const trimRingGeo = makeLatheProfile([
    [0, L.plinthTopY - 0.012 * S],
    [L.rPlinth2 * 0.56, L.plinthTopY - 0.012 * S],
    [L.rPlinth2 * 0.62, L.plinthTopY + 0.008 * S],
    [L.rPlinth2 * 0.42, L.plinthTopY + 0.022 * S],
    [0, L.plinthTopY + 0.022 * S]
  ], lodSeg(14, 10));
  const trimRing = makeMesh('stand_base_collar', trimRingGeo, matIron);
  animGroup.add(trimRing);
  trimRingGeo.dispose();

  const scrollAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  for (let i = 0; i < scrollAngles.length; i++) {
    const ang = scrollAngles[i];
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const scrollGeo = makeTaperedTube([
      [ca * L.rPlinth2 * 0.35, L.plinthTopY + 0.075 * S, sa * L.rPlinth2 * 0.35],
      [ca * L.rPlinth2 * 0.72, L.plinthTopY + 0.055 * S, sa * L.rPlinth2 * 0.72],
      [ca * L.rPlinth2 * 0.96, L.plinthTopY + 0.005 * S, sa * L.rPlinth2 * 0.96],
      [ca * L.rPlinth1 * 0.80, L.plinthH1 - 0.010 * S, sa * L.rPlinth1 * 0.80]
    ], [0.011 * S, 0.013 * S, 0.012 * S, 0.010 * S], 10, 6);
    animGroup.add(makeMesh(`stand_scroll_${i + 1}`, scrollGeo, matIron));
    scrollGeo.dispose();
  }

  // Front Brass Plaque + Canvas Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.056 * S, 0.018 * S, 0.005 * S, 2, 2.5));
  const plaque = markNamedPart(makeMesh('plinth_front_plaque', plaqueGeo, matBrass));
  plaque.position.set(0, L.plinthH1 * 0.56, L.rPlinth1 * 0.90 + 0.005 * S);
  animGroup.add(plaque);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_bat_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241B2E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OCT 31', w * 0.5, h * 0.53, w - 44);
  }, {
    width: 256,
    height: 112,
    roughness: 0.36,
    metalness: 0.20,
    dayEmissive: '#FF9E2C',
    dayEmissiveIntensity: 0.08,
    nightEmissive: '#FF9E2C',
    nightEmissiveIntensity: 0.55
  });
  mountSurfaceDecal('plinth_plaque_text', plaque, matPlaqueDecal, [0.122 * S, 0.042 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Asymmetric Carved Mini Pumpkin on Left Plinth Step
  const pumpX = -0.148 * S;
  const pumpZ = 0.095 * S;
  const pumpY = L.plinthH1 + L.rPumpkin * 0.72 - 0.008 * S;
  const pumpGroup = markNamedPart(makeGroup('mini_pumpkin_group'));
  pumpGroup.position.set(pumpX, pumpY, pumpZ);
  pumpGroup.rotation.y = 0.35;
  animGroup.add(pumpGroup);

  const pumpGeo = makeSmoothBlob(L.rPumpkin, {
    wSeg: 14, hSeg: 10, amp: 0.07, freq: 6.0, scaleX: 1.08, scaleY: 0.80, scaleZ: 1.08, seed: 31
  });
  pumpGroup.add(makeMesh('mini_pumpkin_body', pumpGeo, matPumpkin));
  pumpGeo.dispose();

  const stemGeo = makeTaperedTube([
    [0, L.rPumpkin * 0.62, 0],
    [0.006 * S, L.rPumpkin * 0.96, -0.004 * S],
    [0.020 * S, L.rPumpkin * 1.18, -0.010 * S]
  ], [0.012 * S, 0.009 * S, 0.005 * S], 8, 6);
  pumpGroup.add(makeMesh('mini_pumpkin_stem', stemGeo, matWood));
  stemGeo.dispose();

  const pumpEyeGeo = makeBeveledExtrude([
    [-0.010 * S, -0.006 * S], [0.010 * S, -0.006 * S], [0, 0.010 * S]
  ], 0.012 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
  for (const [eTag, ex] of [['l', 0.019 * S], ['r', -0.019 * S]]) {
    const pEye = makeMesh(`mini_pumpkin_eye_${eTag}`, pumpEyeGeo, matGlow, false);
    pEye.position.set(ex, 0.009 * S, L.rPumpkin * 0.96);
    pEye.rotation.y = ex > 0 ? 0.25 : -0.25;
    pumpGroup.add(pEye);
  }
  pumpEyeGeo.dispose();

  const pumpSmileGeo = makeRoundedBox(0.036 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const pumpSmile = makeMesh('mini_pumpkin_grin', pumpSmileGeo, matGlow, false);
  pumpSmile.position.set(0, -0.014 * S, L.rPumpkin * 0.98);
  pumpGroup.add(pumpSmile);
  pumpSmileGeo.dispose();

  // 2. Wrought-Iron Pedestal Post & Gnarled Wood Branch Perch
  const postGeo = makeLatheProfile([
    [0, L.plinthTopY - 0.010 * S],
    [L.rPost * 1.25, L.plinthTopY - 0.010 * S],
    [L.rPost * 0.95, L.plinthTopY + 0.08 * S],
    [L.rPost * 1.32, L.plinthTopY + 0.14 * S],
    [L.rPost * 0.85, L.plinthTopY + 0.20 * S],
    [L.rPost * 0.92, L.perchY - 0.05 * S],
    [L.rPost * 1.55, L.perchY - 0.015 * S],
    [L.rPost * 1.15, L.perchY + 0.012 * S],
    [0, L.perchY + 0.012 * S]
  ], lodSeg(14, 10));
  const postMesh = markNamedPart(makeMesh('stand_iron_post', postGeo, matIron));
  animGroup.add(postMesh);
  postGeo.dispose();

  const collarRingGeo = new THREE.TorusGeometry(L.rPost * 1.28, 0.008 * S, 8, 14);
  for (const [cIdx, cy] of [[1, L.plinthTopY + 0.14 * S], [2, L.perchY - 0.025 * S]]) {
    const ring = makeMesh(`stand_brass_ring_${cIdx}`, collarRingGeo, matBrass);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, cy, 0);
    animGroup.add(ring);
  }
  collarRingGeo.dispose();

  const branchGeo = makeTaperedTube([
    [-0.25 * S, L.perchY + 0.045 * S, -0.018 * S],
    [-0.14 * S, L.perchY + 0.012 * S, 0.008 * S],
    [0, L.perchY + 0.004 * S, 0],
    [0.14 * S, L.perchY + 0.025 * S, 0.010 * S],
    [0.27 * S, L.perchY + 0.095 * S, 0.018 * S]
  ], [0.011 * S, 0.022 * S, 0.028 * S, 0.023 * S, 0.013 * S], 18, 8);
  const branchMesh = markNamedPart(makeMesh('perch_gnarled_branch', branchGeo, matWood));
  animGroup.add(branchMesh);
  branchGeo.dispose();

  const twigGeo = makeTaperedTube([
    [-0.15 * S, L.perchY + 0.016 * S, 0.004 * S],
    [-0.20 * S, L.perchY + 0.085 * S, -0.025 * S],
    [-0.23 * S, L.perchY + 0.135 * S, -0.042 * S]
  ], [0.013 * S, 0.009 * S, 0.004 * S], 10, 6);
  animGroup.add(makeMesh('perch_side_twig', twigGeo, matWood));
  twigGeo.dispose();

  // 3. Optional Hanging Gothic Lantern on +X Branch Arm
  let corePivot = null;
  if (L.hasLantern) {
    const hookTop = [0.245 * S, L.perchY + 0.075 * S, 0.016 * S];
    const lanternCapY = L.perchY - 0.045 * S;
    const lanternBaseY = lanternCapY - L.lanternH;

    const hookRing = makeMesh('lantern_branch_ring', new THREE.TorusGeometry(0.019 * S, 0.005 * S, 6, 12), matIron);
    hookRing.position.set(hookTop[0], hookTop[1], hookTop[2]);
    animGroup.add(hookRing);

    makeStrutBetween('lantern_hang_chain', hookTop, [hookTop[0], lanternCapY + 0.028 * S, hookTop[2]], 0.0055 * S, matIron, {
      embed: 0.012 * S, radialSeg: 6, parent: animGroup
    });

    const lanternGroup = markNamedPart(makeGroup('hanging_lantern_group'));
    lanternGroup.position.set(hookTop[0], lanternBaseY, hookTop[2]);
    animGroup.add(lanternGroup);

    const lCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, L.lanternH - 0.006 * S],
      [L.rLantern * 1.18, L.lanternH - 0.006 * S],
      [L.rLantern * 0.92, L.lanternH + 0.018 * S],
      [L.rLantern * 0.34, L.lanternH + 0.042 * S],
      [0, L.lanternH + 0.048 * S]
    ], 6)));
    lanternGroup.add(makeMesh('lantern_cap', lCapGeo, matBrass));
    lCapGeo.dispose();

    const lBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.022 * S],
      [L.rLantern * 0.55, -0.016 * S],
      [L.rLantern * 1.05, 0],
      [L.rLantern * 0.92, 0.016 * S],
      [0, 0.016 * S]
    ], 6)));
    lanternGroup.add(makeMesh('lantern_base', lBaseGeo, matBrass));
    lBaseGeo.dispose();

    const lGlassGeo = new THREE.CylinderGeometry(L.rLantern * 0.80, L.rLantern * 0.72, L.lanternH - 0.016 * S, 6);
    const lGlass = makeMesh('lantern_glass', lGlassGeo, matGlass, false);
    lGlass.position.set(0, L.lanternH * 0.5, 0);
    lanternGroup.add(lGlass);
    lGlassGeo.dispose();

    for (let rIdx = 0; rIdx < 4; rIdx++) {
      const rAng = rIdx * Math.PI * 0.5 + Math.PI * 0.25;
      const rx = Math.cos(rAng) * L.rLantern * 0.88;
      const rz = Math.sin(rAng) * L.rLantern * 0.88;
      makeStrutBetween(`lantern_rib_${rIdx + 1}`, [rx, 0.006 * S, rz], [rx * 1.04, L.lanternH - 0.004 * S, rz * 1.04], 0.0045 * S, matIron, {
        embed: 0.008 * S, radialSeg: 6, parent: lanternGroup
      });
    }

    corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lanternGroup, [0, L.lanternH * 0.44, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.2 }
    }));
    const flameGeo = makeSmoothBlob(L.rLantern * 0.38, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.0, scaleX: 0.82, scaleY: 1.45, scaleZ: 0.82, seed: 13
    });
    corePivot.add(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
    flameGeo.dispose();
  }

  // 4. Perched Vinyl-Chibi Halloween Bat Body & Claws
  const bodyGeo = makeLatheProfile([
    [0, -L.bodyH * 0.52],
    [L.rBody * 0.72, -L.bodyH * 0.45],
    [L.rBody * 1.04, -L.bodyH * 0.14],
    [L.rBody * 0.96, L.bodyH * 0.20],
    [L.rBody * 0.66, L.bodyH * 0.46],
    [0, L.bodyH * 0.52]
  ], lodSeg(16, 12), [1.0, 1.0, 0.92]);
  const batBody = markNamedPart(makeMesh('bat_torso', bodyGeo, matFur));
  batBody.position.set(0, L.bodyCenterY, 0);
  animGroup.add(batBody);
  bodyGeo.dispose();

  const chestTuftGeo = makeSmoothBlob(L.rBody * 0.64, {
    wSeg: 12, hSeg: 10, amp: 0.08, freq: 3.6, scaleX: 0.92, scaleY: 1.08, scaleZ: 0.56, seed: 5
  });
  const chestTuft = makeMesh('bat_chest_tuft', chestTuftGeo, matChest);
  chestTuft.position.set(0, L.bodyCenterY + 0.015 * S, L.rBody * 0.66);
  animGroup.add(chestTuft);
  chestTuftGeo.dispose();

  const dorsalTuftGeo = makeSmoothBlob(L.rBody * 0.52, {
    wSeg: 10, hSeg: 8, amp: 0.09, freq: 4.0, scaleX: 0.85, scaleY: 1.10, scaleZ: 0.48, seed: 19
  });
  const dorsalTuft = makeMesh('bat_dorsal_tuft', dorsalTuftGeo, matChest);
  dorsalTuft.position.set(0, L.bodyCenterY + 0.018 * S, -L.rBody * 0.68);
  animGroup.add(dorsalTuft);
  dorsalTuftGeo.dispose();

  const tailGeo = makeBeveledExtrude([
    [-0.042 * S, 0.025 * S], [0.042 * S, 0.025 * S], [0.018 * S, -0.052 * S], [0, -0.072 * S], [-0.018 * S, -0.052 * S]
  ], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });
  const batTail = makeMesh('bat_tail_membrane', tailGeo, matMembrane);
  batTail.position.set(0, L.bodyCenterY - L.bodyH * 0.36, -L.rBody * 0.72);
  batTail.rotation.x = 0.35;
  animGroup.add(batTail);
  tailGeo.dispose();

  // Gothic Collar & Glowing Brooch
  const collarGeo = new THREE.TorusGeometry(L.rBody * 0.68, 0.014 * S, 8, 16);
  const collar = makeMesh('bat_collar_band', collarGeo, matRibbon);
  collar.rotation.x = Math.PI / 2 + 0.14;
  collar.position.set(0, L.headPivotY - 0.012 * S, 0.006 * S);
  animGroup.add(collar);
  collarGeo.dispose();

  const broochFrameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const broochFrame = makeMesh('bat_brooch_frame', broochFrameGeo, matBrass);
  broochFrame.scale.set(1.0, 1.15, 0.55);
  broochFrame.position.set(0, L.headPivotY - 0.024 * S, L.rBody * 0.72);
  animGroup.add(broochFrame);
  broochFrameGeo.dispose();

  const broochGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  const broochGem = makeMesh('bat_brooch_gem', broochGemGeo, matGlow, false);
  broochGem.scale.set(0.95, 1.10, 0.62);
  broochGem.position.set(0, L.headPivotY - 0.024 * S, L.rBody * 0.78);
  animGroup.add(broochGem);
  broochGemGeo.dispose();

  // Sculpted Claws Gripping the Branch Perch
  for (const [fTag, sgn] of [['l', 1], ['r', -1]]) {
    const footX = sgn * 0.048 * S;
    makeStrutBetween(`bat_leg_${fTag}`, [footX, L.bodyCenterY - L.bodyH * 0.38, 0], [footX, L.perchY + 0.024 * S, 0.004 * S], [0.015 * S, 0.012 * S], matFur, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });
    for (let tIdx = -1; tIdx <= 1; tIdx++) {
      const tx = footX + tIdx * 0.013 * S;
      const toeGeo = makeTaperedTube([
        [tx, L.perchY + 0.028 * S, 0.002 * S],
        [tx, L.perchY + 0.024 * S, 0.028 * S],
        [tx, L.perchY + 0.002 * S, 0.032 * S]
      ], [0.007 * S, 0.006 * S, 0.0035 * S], 6, 6);
      animGroup.add(makeMesh(`bat_claw_${fTag}_${tIdx + 2}`, toeGeo, matBrass));
      toeGeo.dispose();
    }
  }

  // 5. Bat Head Pivot (Zeroed Rest Pose) + Facial Features + Ears + Optional Witch Hat
  const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', animGroup, [0, L.headPivotY, 0.008 * S], {
    role: 'head_look',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-22, 22], y: [-38, 38], z: [-18, 18] }
  }));

  const headGeo = makeVinylHead(L.headH, lodSeg(18, 14));
  const headMesh = markNamedPart(makeMesh('bat_head', headGeo, matFur));
  headMesh.position.set(0, L.headH * 0.45, 0);
  headMesh.scale.set(1.10, 0.92, 0.96);
  headPivot.add(headMesh);
  headGeo.dispose();

  const cheekGeo = makeSmoothBlob(0.036 * S, {
    wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.2, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.75, seed: 23
  });
  for (const [cTag, sgn] of [['l', 1], ['r', -1]]) {
    const cheek = makeMesh(`bat_cheek_tuft_${cTag}`, cheekGeo, matChest);
    cheek.position.set(sgn * 0.088 * S, L.headH * 0.34, 0.025 * S);
    cheek.rotation.z = sgn * -0.25;
    headPivot.add(cheek);
  }
  cheekGeo.dispose();

  // Large Pointed Scalloped Bat Ears (Outer Fur + Stepped Inner Membrane)
  const earOuterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.038 * S, 0],
    [0.038 * S, 0],
    [0.044 * S, 0.068 * S],
    [0.008 * S, 0.148 * S],
    [-0.030 * S, 0.075 * S]
  ], 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const earInnerGeo = makeBeveledExtrude([
    [-0.023 * S, 0.012 * S],
    [0.023 * S, 0.012 * S],
    [0.026 * S, 0.062 * S],
    [0.005 * S, 0.118 * S],
    [-0.018 * S, 0.066 * S]
  ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 });

  for (const [eTag, sgn] of [['l', 1], ['r', -1]]) {
    const earHolder = makeGroup(`bat_ear_group_${eTag}`);
    earHolder.position.set(sgn * 0.066 * S, L.headH * 0.76, -0.006 * S);
    earHolder.rotation.set(0.08, sgn * 0.24, sgn * -0.34);
    headPivot.add(earHolder);

    const outer = makeMesh(`bat_ear_outer_${eTag}`, earOuterGeo, matFur);
    if (sgn < 0) outer.rotation.y = Math.PI;
    earHolder.add(outer);

    const inner = makeMesh(`bat_ear_inner_${eTag}`, earInnerGeo, matMembrane);
    inner.position.set(0, 0, 0.009 * S);
    if (sgn < 0) inner.rotation.y = Math.PI;
    earHolder.add(inner);
  }
  earOuterGeo.dispose();
  earInnerGeo.dispose();

  // Stylized Glossy Eyes + Brows + Nose Leaf + Fangs
  const rEye = 0.028 * S;
  for (const [eTag, sgn] of [['l', 1], ['r', -1]]) {
    const eyeRes = buildStylizedEye(`bat_eye_${eTag}`, {
      radius: rEye,
      irisColor: pal.iris,
      scleraColor: '#1E1528',
      pupilShape: 'slit',
      highlightStyle: 'anime_dual',
      showLash: false,
      showEyelid: false
    });
    eyeRes.group.position.set(sgn * 0.044 * S, L.headH * 0.48, 0.086 * S);
    eyeRes.group.rotation.y = sgn * 0.24;
    headPivot.add(eyeRes.group);

    const browGeo = makeTaperedTube([
      [sgn * 0.018 * S, L.headH * 0.60, 0.095 * S],
      [sgn * 0.044 * S, L.headH * 0.64, 0.092 * S],
      [sgn * 0.068 * S, L.headH * 0.61, 0.076 * S]
    ], [0.005 * S, 0.007 * S, 0.004 * S], 6, 6);
    headPivot.add(makeMesh(`bat_brow_${eTag}`, browGeo, matCloth));
    browGeo.dispose();
  }

  const noseGeo = makeBeveledExtrude([
    [-0.015 * S, -0.006 * S], [0.015 * S, -0.006 * S], [0.009 * S, 0.012 * S], [0, 0.026 * S], [-0.009 * S, 0.012 * S]
  ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
  const batNose = makeMesh('bat_nose_leaf', noseGeo, matMembrane);
  batNose.position.set(0, L.headH * 0.37, 0.096 * S);
  headPivot.add(batNose);
  noseGeo.dispose();

  const fangGeo = makeLatheProfile([
    [0, 0],
    [0.0075 * S, 0],
    [0.0045 * S, -0.015 * S],
    [0, -0.024 * S]
  ], 8);
  for (const [fTag, sgn] of [['l', 1], ['r', -1]]) {
    const fang = makeMesh(`bat_fang_${fTag}`, fangGeo, matFang);
    fang.position.set(sgn * 0.021 * S, L.headH * 0.27, 0.095 * S);
    fang.rotation.z = sgn * 0.10;
    headPivot.add(fang);
  }
  fangGeo.dispose();

  // Optional Jaunty Tilted Mini Witch Hat (Asymmetric Focal Accent)
  if (L.hasWitchHat) {
    const hatGroup = markNamedPart(makeGroup('bat_witch_hat_group'));
    hatGroup.position.set(-0.014 * S, L.headH * 0.87, -0.004 * S);
    hatGroup.rotation.set(-0.10, 0.14, 0.20);
    headPivot.add(hatGroup);

    const brimGeo = makeLatheProfile([
      [0, -0.006 * S],
      [0.072 * S, -0.006 * S],
      [0.125 * S, -0.014 * S],
      [0.132 * S, 0.002 * S],
      [0.072 * S, 0.012 * S],
      [0, 0.012 * S]
    ], lodSeg(18, 12));
    hatGroup.add(makeMesh('witch_hat_brim', brimGeo, matCloth));
    brimGeo.dispose();

    const crownGeo = makeTaperedTube([
      [0, 0.004 * S, 0],
      [-0.006 * S, 0.068 * S, -0.008 * S],
      [-0.026 * S, 0.132 * S, -0.028 * S],
      [-0.064 * S, 0.158 * S, -0.048 * S]
    ], [0.068 * S, 0.046 * S, 0.022 * S, 0.005 * S], 14, 12);
    hatGroup.add(makeMesh('witch_hat_crown', crownGeo, matCloth));
    crownGeo.dispose();

    const hatBandGeo = makeLatheProfile([
      [0, 0.008 * S],
      [0.070 * S, 0.008 * S],
      [0.064 * S, 0.036 * S],
      [0, 0.036 * S]
    ], lodSeg(16, 12));
    hatGroup.add(makeMesh('witch_hat_band', hatBandGeo, matRibbon));
    hatBandGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.030 * S, 0.012 * S, 0.004 * S, 1, 2.6));
    const buckle = makeMesh('witch_hat_buckle', buckleGeo, matBrass);
    buckle.position.set(0, 0.022 * S, 0.068 * S);
    hatGroup.add(buckle);
    buckleGeo.dispose();
  }

  // 6. Articulated Scalloped Bat Wings (wing_l_pivot, wing_r_pivot - Zeroed Rest Pose)
  const wl = L.wingLen;
  const wh = L.wingH;
  const wingPtsL = [
    [0, 0.020 * S],
    [wl * 0.36, wh * 0.44],
    [wl * 0.72, wh * 0.48],
    [wl * 1.00, wh * 0.18],
    [wl * 0.84, -wh * 0.22],
    [wl * 0.66, -wh * 0.08],
    [wl * 0.50, -wh * 0.36],
    [wl * 0.32, -wh * 0.14],
    [wl * 0.16, -wh * 0.32],
    [0, -wh * 0.18]
  ];
  const wingGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPtsL, 0.012 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1
  }));
  const wingPtsR = wingPtsL.map(([x, y]) => [-x, y]).reverse();
  const wingGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPtsR, 0.012 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1
  }));

  for (const [wTag, sgn] of [['l', 1], ['r', -1]]) {
    const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${wTag}_pivot`, animGroup, [sgn * 0.086 * S, L.wingY, -0.022 * S], {
      role: 'wing_flap',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y', 'z'],
      limitsDeg: { y: sgn > 0 ? [-55, 25] : [-25, 55], z: sgn > 0 ? [-35, 45] : [-45, 35] }
    }));
    const wingOffset = makeOffsetGroup(wingPivot, `wing_${wTag}_offset`, {
      rot: [0, sgn * -0.24, sgn * 0.06]
    });

    const membrane = makeMesh(`bat_wing_membrane_${wTag}`, sgn > 0 ? wingGeoL : wingGeoR, matMembrane);
    wingOffset.add(membrane);

    const pShld = [-sgn * 0.012 * S, 0.018 * S, 0];
    const pElbow = [sgn * wl * 0.36, wh * 0.44, 0.004 * S];
    const pWrist = [sgn * wl * 0.72, wh * 0.48, 0.004 * S];
    const pTip1 = [sgn * wl * 1.00, wh * 0.18, 0.002 * S];
    const pTip2 = [sgn * wl * 0.84, -wh * 0.22, 0.002 * S];
    const pTip3 = [sgn * wl * 0.50, -wh * 0.36, 0.002 * S];

    makeStrutBetween(`bat_wing_arm_${wTag}`, pShld, pElbow, [0.014 * S, 0.011 * S], matFur, { embed: 0.010 * S, radialSeg: 8, parent: wingOffset });
    makeStrutBetween(`bat_wing_forearm_${wTag}`, pElbow, pWrist, [0.011 * S, 0.009 * S], matFur, { embed: 0.008 * S, radialSeg: 8, parent: wingOffset });
    makeStrutBetween(`bat_wing_finger1_${wTag}`, pWrist, pTip1, [0.008 * S, 0.0045 * S], matFur, { embed: 0.006 * S, radialSeg: 6, parent: wingOffset });
    makeStrutBetween(`bat_wing_finger2_${wTag}`, pWrist, pTip2, [0.0075 * S, 0.004 * S], matFur, { embed: 0.006 * S, radialSeg: 6, parent: wingOffset });
    makeStrutBetween(`bat_wing_finger3_${wTag}`, pElbow, pTip3, [0.0075 * S, 0.004 * S], matFur, { embed: 0.006 * S, radialSeg: 6, parent: wingOffset });

    const thumbGeo = makeTaperedTube([
      pWrist,
      [pWrist[0] + sgn * 0.012 * S, pWrist[1] + 0.026 * S, 0.010 * S],
      [pWrist[0] + sgn * 0.006 * S, pWrist[1] + 0.042 * S, 0.018 * S]
    ], [0.007 * S, 0.005 * S, 0.0025 * S], 6, 6);
    wingOffset.add(makeMesh(`bat_wing_thumb_${wTag}`, thumbGeo, matBrass));
    thumbGeo.dispose();
  }
  wingGeoL.dispose();
  wingGeoR.dispose();

  // 7. Sockets & Analytical Colliders
  const crownTopY = L.headPivotY + L.headH * (L.hasWitchHat ? 1.55 : 1.05);
  addSocket('top_stack', animGroup, [0, crownTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_emitter', corePivot || animGroup, corePivot ? [0, 0, 0] : [0, L.headPivotY - 0.024 * S, L.rBody * 0.80], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_bat_prop_body',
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