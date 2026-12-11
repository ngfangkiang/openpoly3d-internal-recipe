// Asset: brass_chamber_candle | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'brass_chamber_candle',
  name: 'Brass Chamber Candle',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['candle', 'candlestick', 'lamp', 'lighting', 'brass', 'wax', 'medieval', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    flame_fx: 'Tip of main candle flame for ember, smoke, or magical spark VFX',
    saucer_slot: 'Front-left saucer tray recess for placing small keys, rings, or matchboxes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_beeswax',
      options: ['warm_beeswax', 'gothic_crimson', 'arcane_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    candleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.14,
      max: 0.34,
      step: 0.02
    },
    hasClusterCandles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBrassSnuffer: {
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
      label: 'Warm Beeswax Trio',
      values: { colorway: 'warm_beeswax', accentColor: '', candleHeight: 0.24, hasClusterCandles: true, hasBrassSnuffer: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stubby Lone Candle',
      values: { colorway: 'warm_beeswax', accentColor: '', candleHeight: 0.14, hasClusterCandles: false, hasBrassSnuffer: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Cathedral Trio',
      values: { colorway: 'gothic_crimson', accentColor: '', candleHeight: 0.34, hasClusterCandles: true, hasBrassSnuffer: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Midnight Arcane Glow',
      values: { colorway: 'arcane_sage', accentColor: '#00E5FF', candleHeight: 0.26, hasClusterCandles: true, hasBrassSnuffer: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Single & Snuffer',
      values: { colorway: 'gothic_crimson', accentColor: '#FF6B35', candleHeight: 0.30, hasClusterCandles: false, hasBrassSnuffer: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wrought_iron_lantern',
    'ornate_wall_sconce',
    'wax_sealed_scroll',
    'brass_oil_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight, makeStrutBetween,
    makeVolumetricShellPair, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_beeswax', 'gothic_crimson', 'arcane_sage'], 'warm_beeswax');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const candleHeight = clamp(options.candleHeight, 0.14, 0.34, 0.24);
  const hasClusterCandles = options.hasClusterCandles !== undefined ? Boolean(options.hasClusterCandles) : true;
  const hasBrassSnuffer = options.hasBrassSnuffer !== undefined ? Boolean(options.hasBrassSnuffer) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, candleHeight, hasClusterCandles, hasBrassSnuffer, nightMode, scale: scaleVal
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
    warm_beeswax:   { wax: '#F4E3BF', pool: '#FFEEC8', brass: '#D4A24C', dark: '#4B3E34', leather: '#6B4226', flameCore: '#FFF5BE', flameHalo: '#FF9E2C' },
    gothic_crimson: { wax: '#B6343C', pool: '#DF5B52', brass: '#B68942', dark: '#353942', leather: '#472B24', flameCore: '#FFF0B8', flameHalo: '#FF6B2B' },
    arcane_sage:    { wax: '#88AD96', pool: '#B6D9C2', brass: '#B8C4D0', dark: '#394552', leather: '#3B4F4A', flameCore: '#D9FFF8', flameHalo: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_beeswax;
  const flameHaloHex = resolveHex(accentColor, pal.flameHalo);
  const flameCoreHex = accentColor ? resolveHex(accentColor, pal.flameCore) : pal.flameCore;

  const S = scaleVal;
  const footH = 0.018 * S;
  const saucerH = 0.036 * S;
  const rSaucer = 0.145 * S;
  const rSaucerInner = 0.118 * S;
  const saucerFloorY = footH + 0.011 * S;
  const stemH = 0.064 * S;
  const rStemBase = 0.048 * S;
  const rBobeche = 0.064 * S;
  const bobecheTopY = saucerFloorY + stemH;
  const rPillar = 0.040 * S;
  const pillarH = candleHeight * S;
  const pillarTopY = bobecheTopY + pillarH;
  const wickH = 0.022 * S;
  const flameH = 0.068 * S;
  const rFlame = 0.017 * S;
  const flameBaseY = pillarTopY + wickH * 0.72;
  const flameTipY = flameBaseY + flameH;
  const rMedallion = 0.018 * S;

  const L = strictLayout({
    S, footH, saucerH, rSaucer, rSaucerInner, saucerFloorY,
    stemH, rStemBase, rBobeche, bobecheTopY,
    rPillar, pillarH, pillarTopY, wickH, flameH, rFlame, flameBaseY, flameTipY, rMedallion,
    hasClusterCandles, hasBrassSnuffer
  });

  const matWax = makeMat('mat_candle_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.46,
    metalness: 0.02,
    aoMode: 'warm',
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matWaxPool = makeMat('mat_candle_wax_pool', 'secondary_trim', {
    color: pal.pool,
    roughness: 0.24,
    metalness: 0.02,
    emissive: flameHaloHex,
    emissiveIntensity: nightMode ? 0.30 : 0.06,
    dayEmissive: flameHaloHex,
    dayEmissiveIntensity: 0.06,
    nightEmissive: flameHaloHex,
    nightEmissiveIntensity: 0.30,
    nightUseAccent: true
  });
  const matBrass = makeMat('mat_holder_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matDark = makeMat('mat_holder_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.42,
    metalness: 0.50,
    hdrMetalness: 0.82
  });
  const matLeather = makeMat('mat_handle_wrap', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.35
  });
  const matWick = makeMat('mat_wick_char', 'stone_mineral', {
    color: '#2A2523',
    roughness: 0.90,
    metalness: 0.0
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: flameCoreHex,
    roughness: 0.14,
    metalness: 0.0,
    emissive: flameCoreHex,
    emissiveIntensity: nightMode ? 2.10 : 0.85,
    dayEmissive: flameCoreHex,
    dayEmissiveIntensity: 0.85,
    nightEmissive: flameCoreHex,
    nightEmissiveIntensity: 2.10,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'glass_clear', {
    color: flameHaloHex,
    roughness: 0.12,
    metalness: 0.0,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    emissive: flameHaloHex,
    emissiveIntensity: nightMode ? 1.45 : 0.45,
    dayEmissive: flameHaloHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: flameHaloHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_beeswax;
    const hHex = rHex(applied.accentColor, p.flameHalo);
    const cHex = applied.accentColor ? rHex(applied.accentColor, p.flameCore) : p.flameCore;
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_holder_brass) matByName.mat_holder_brass.color.set(p.brass);
    if (matByName.mat_holder_dark) matByName.mat_holder_dark.color.set(p.dark);
    if (matByName.mat_handle_wrap) matByName.mat_handle_wrap.color.set(p.leather);
    if (matByName.mat_candle_wax_pool) {
      matByName.mat_candle_wax_pool.color.set(p.pool);
      setDayEmissive(matByName.mat_candle_wax_pool, hHex, 0.06);
      setNightEmissive(matByName.mat_candle_wax_pool, hHex, 0.30);
    }
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(cHex);
      setDayEmissive(matByName.mat_flame_core, cHex, 0.85);
      setNightEmissive(matByName.mat_flame_core, cHex, 2.10);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(hHex);
      setDayEmissive(matByName.mat_flame_halo, hHex, 0.45);
      setNightEmissive(matByName.mat_flame_halo, hHex, 1.45);
    }
  });

  const radialSeg = lodSeg(24, 14);

  // Primary: Chunky Brass Chamber Saucer Dish
  const saucerGeo = makeLatheProfile([
    [0, L.footH * 0.45],
    [L.rSaucer * 0.72, L.footH * 0.45],
    [L.rSaucer * 0.80, L.footH * 0.72],
    [L.rSaucer * 0.94, L.footH + L.saucerH * 0.35],
    [L.rSaucer, L.footH + L.saucerH * 0.78],
    [L.rSaucer * 1.02, L.footH + L.saucerH],
    [L.rSaucer * 0.95, L.footH + L.saucerH * 1.04],
    [L.rSaucer * 0.87, L.footH + L.saucerH * 0.76],
    [L.rSaucerInner, L.saucerFloorY + 0.005 * S],
    [L.rSaucer * 0.58, L.saucerFloorY],
    [0, L.saucerFloorY]
  ], radialSeg);
  const saucerMesh = markNamedPart(makeMesh('candle_saucer', saucerGeo, matBrass));
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  // 4 Sculpted Brass Bun Feet
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.020 * S, L.footH * 0.45],
    [0.016 * S, L.footH * 0.95],
    [0.012 * S, L.footH * 1.15],
    [0, L.footH * 1.15]
  ], lodSeg(12, 8));
  for (let fi = 0; fi < 4; fi++) {
    const ang = (fi * Math.PI) / 2 + Math.PI / 4;
    const fx = Math.cos(ang) * (L.rSaucer * 0.68);
    const fz = Math.sin(ang) * (L.rSaucer * 0.68);
    const foot = makeMesh(`saucer_foot_${fi + 1}`, footGeo, matDark);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Beaded Brass Rim Studs (6 around lip)
  const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (let si = 0; si < 6; si++) {
    const ang = (si * Math.PI * 2) / 6 + Math.PI / 6;
    const stud = makeMesh(`saucer_rim_stud_${si + 1}`, studGeo, matBrass);
    stud.position.set(
      Math.cos(ang) * (L.rSaucer * 0.96),
      L.footH + L.saucerH * 1.01,
      Math.sin(ang) * (L.rSaucer * 0.96)
    );
    animGroup.add(stud);
  }
  studGeo.dispose();

  // Turned Central Pedestal Stem & Flared Bobeche Cup
  const stemGeo = makeLatheProfile([
    [0, L.saucerFloorY - 0.005 * S],
    [L.rStemBase, L.saucerFloorY - 0.005 * S],
    [L.rStemBase * 0.92, L.saucerFloorY + L.stemH * 0.18],
    [L.rStemBase * 0.56, L.saucerFloorY + L.stemH * 0.36],
    [L.rStemBase * 0.72, L.saucerFloorY + L.stemH * 0.52],
    [L.rStemBase * 0.48, L.saucerFloorY + L.stemH * 0.68],
    [L.rBobeche * 0.96, L.bobecheTopY - 0.010 * S],
    [L.rBobeche, L.bobecheTopY + 0.008 * S],
    [L.rBobeche * 0.90, L.bobecheTopY + 0.011 * S],
    [L.rPillar * 1.12, L.bobecheTopY - 0.004 * S],
    [0, L.bobecheTopY - 0.004 * S]
  ], radialSeg);
  const stemMesh = markNamedPart(makeMesh('holder_pedestal', stemGeo, matBrass));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  // Dark Patina Accent Collar around Stem Waist
  const collarGeo = new THREE.TorusGeometry(L.rStemBase * 0.64, 0.0065 * S, 8, lodSeg(18, 12));
  const collarMesh = markNamedPart(makeMesh('holder_stem_collar', collarGeo, matDark));
  collarMesh.rotation.x = Math.PI / 2;
  collarMesh.position.set(0, L.saucerFloorY + L.stemH * 0.52, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Asymmetric Thumb-Loop Chamber Handle on +X Side
  const handlePts = [
    [L.rSaucer * 0.92, L.footH + L.saucerH * 0.70, 0],
    [L.rSaucer * 1.24, L.footH + L.saucerH * 0.65, 0],
    [L.rSaucer * 1.46, L.footH + L.saucerH * 1.28, 0],
    [L.rSaucer * 1.38, L.footH + L.saucerH * 2.15, 0],
    [L.rSaucer * 1.06, L.footH + L.saucerH * 2.32, 0],
    [L.rSaucer * 0.90, L.footH + L.saucerH * 1.72, 0],
    [L.rSaucer * 0.95, L.footH + L.saucerH * 0.92, 0]
  ];
  const handleLoopGeo = makeTaperedTube(handlePts, [
    0.009 * S, 0.010 * S, 0.011 * S, 0.010 * S, 0.009 * S, 0.0085 * S, 0.008 * S
  ], lodSeg(22, 14), lodSeg(10, 6), { profile: 'strap', aspect: 0.65 });
  const handleLoop = markNamedPart(makeMesh('handle_thumb_loop', handleLoopGeo, matBrass));
  animGroup.add(handleLoop);
  handleLoopGeo.dispose();

  const wrapPts = [
    [L.rSaucer * 1.32, L.footH + L.saucerH * 0.92, 0],
    [L.rSaucer * 1.46, L.footH + L.saucerH * 1.32, 0],
    [L.rSaucer * 1.43, L.footH + L.saucerH * 1.85, 0]
  ];
  const wrapGeo = makeTaperedTube(wrapPts, 0.0135 * S, 10, lodSeg(10, 6), { profile: 'round' });
  const wrapMesh = markNamedPart(makeMesh('handle_leather_wrap', wrapGeo, matLeather));
  animGroup.add(wrapMesh);
  wrapGeo.dispose();

  const thumbRestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.014 * S, -0.008 * S],
    [0.016 * S, -0.004 * S],
    [0.024 * S, 0.016 * S],
    [0.006 * S, 0.022 * S],
    [-0.012 * S, 0.010 * S]
  ], 0.022 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const thumbRest = markNamedPart(makeMesh('handle_thumb_rest', thumbRestGeo, matBrass));
  thumbRest.position.set(L.rSaucer * 1.06, L.footH + L.saucerH * 2.38, 0);
  thumbRest.rotation.z = -0.25;
  animGroup.add(thumbRest);
  thumbRestGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.032 * S, 0.005 * S, 1, 2.6));
  const handleBracket = makeMesh('handle_mount_bracket', bracketGeo, matDark);
  handleBracket.position.set(L.rSaucer * 0.95, L.footH + L.saucerH * 0.80, 0);
  animGroup.add(handleBracket);
  bracketGeo.dispose();

  // Front Medallion Boss + Embossed Foundry Seal Decal (+Z)
  const medGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rMedallion * 1.10, -0.008 * S],
    [L.rMedallion * 1.06, 0.004 * S],
    [L.rMedallion * 0.96, 0.007 * S],
    [0, 0.007 * S]
  ], lodSeg(16, 10));
  const medMesh = markNamedPart(makeMesh('saucer_front_medallion', medGeo, matDark));
  medMesh.rotation.x = Math.PI / 2;
  medMesh.position.set(0, L.footH + L.saucerH * 0.58, L.rSaucer * 0.95);
  animGroup.add(medMesh);
  medGeo.dispose();

  const matSealDecal = makeCanvasDecal('mat_foundry_seal_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3A2C1E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.24);
    ctx2d.quadraticCurveTo(cx + w * 0.16, cy + w * 0.04, cx, cy + w * 0.22);
    ctx2d.quadraticCurveTo(cx - w * 0.16, cy + w * 0.04, cx, cy - w * 0.24);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF5BE';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + w * 0.04, w * 0.06, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('saucer_crest_decal', medMesh, matSealDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Main Hand-Poured Wax Pillar
  const mainPillarGeo = makeLatheProfile([
    [0, L.bobecheTopY - 0.008 * S],
    [L.rPillar * 1.04, L.bobecheTopY - 0.008 * S],
    [L.rPillar * 1.02, L.bobecheTopY + L.pillarH * 0.16],
    [L.rPillar * 0.96, L.bobecheTopY + L.pillarH * 0.52],
    [L.rPillar * 0.99, L.bobecheTopY + L.pillarH * 0.86],
    [L.rPillar * 0.95, L.pillarTopY + 0.004 * S],
    [L.rPillar * 0.78, L.pillarTopY + 0.002 * S],
    [L.rPillar * 0.62, L.pillarTopY - 0.011 * S],
    [0, L.pillarTopY - 0.013 * S]
  ], radialSeg);
  const mainPillar = markNamedPart(makeMesh('candle_pillar_main', mainPillarGeo, matWax));
  animGroup.add(mainPillar);
  mainPillarGeo.dispose();

  // Melted Wax Pool Inside Dished Top
  const poolGeo = makeLatheProfile([
    [0, L.pillarTopY - 0.014 * S],
    [L.rPillar * 0.74, L.pillarTopY - 0.014 * S],
    [L.rPillar * 0.76, L.pillarTopY - 0.004 * S],
    [L.rPillar * 0.42, L.pillarTopY - 0.006 * S],
    [0, L.pillarTopY - 0.005 * S]
  ], lodSeg(18, 12));
  const poolMesh = markNamedPart(makeMesh('candle_wax_pool_main', poolGeo, matWaxPool));
  animGroup.add(poolMesh);
  poolGeo.dispose();

  // Melted Wax Puddle Nestled in Bobeche Cup
  const puddleGeo = makeSmoothBlob(L.rPillar * 1.16, {
    wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.06, scaleY: 0.24, scaleZ: 1.02, seed: 19
  });
  const puddleMesh = markNamedPart(makeMesh('wax_puddle_base', puddleGeo, matWax));
  puddleMesh.position.set(0, L.bobecheTopY + 0.004 * S, 0);
  animGroup.add(puddleMesh);
  puddleGeo.dispose();

  // 5 Sculpted Organic Wax Drips Cascading Down Main Pillar
  const dripSpecs = [
    [0.35, 0.56, 0.0075],
    [1.42, 0.34, 0.0065],
    [2.58, 0.68, 0.0080],
    [3.92, 0.42, 0.0068],
    [5.18, 0.28, 0.0062]
  ];
  for (let di = 0; di < dripSpecs.length; di++) {
    const [ang, lenFrac, rDripBase] = dripSpecs[di];
    const dLen = L.pillarH * lenFrac;
    const rAttach = L.rPillar * 0.94;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const sway = (rand() - 0.5) * 0.006 * S;
    const dPts = [
      [ca * (rAttach * 0.82), L.pillarTopY - 0.002 * S, sa * (rAttach * 0.82)],
      [ca * (rAttach + 0.002 * S), L.pillarTopY - dLen * 0.14, sa * (rAttach + 0.002 * S)],
      [ca * (rAttach + 0.003 * S) - sa * sway, L.pillarTopY - dLen * 0.55, sa * (rAttach + 0.003 * S) + ca * sway],
      [ca * (rAttach + 0.004 * S), L.pillarTopY - dLen, sa * (rAttach + 0.004 * S)]
    ];
    const rD = rDripBase * S;
    const dripGeo = makeTaperedTube(dPts, [rD * 0.55, rD * 0.72, rD * 0.68, rD * 1.15], 10, 8, { profile: 'round' });
    const dripMesh = makeMesh(`wax_drip_main_${di + 1}`, dripGeo, matWax);
    animGroup.add(dripMesh);
    dripGeo.dispose();
  }

  // Charred Curved Wick
  const wickPts = [
    [0, L.pillarTopY - 0.010 * S, 0],
    [0.002 * S, L.pillarTopY + L.wickH * 0.48, 0.001 * S],
    [0.005 * S, L.pillarTopY + L.wickH, 0.002 * S]
  ];
  const wickGeo = makeTaperedTube(wickPts, [0.0038 * S, 0.0032 * S, 0.0024 * S], 8, 6, { profile: 'round' });
  const wickMesh = markNamedPart(makeMesh('candle_wick_main', wickGeo, matWick));
  animGroup.add(wickMesh);
  wickGeo.dispose();

  // Multi-Layered Stylized Teardrop Flame (Opaque Core + Translucent Halo)
  const flameGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.62, L.flameH * 0.08],
    [L.rFlame, L.flameH * 0.28],
    [L.rFlame * 0.84, L.flameH * 0.56],
    [L.rFlame * 0.42, L.flameH * 0.82],
    [L.rFlame * 0.10, L.flameH * 0.96],
    [0, L.flameH]
  ], lodSeg(16, 10));
  const mainFlamePair = makeVolumetricShellPair('candle_flame_main', flameGeo, matFlameCore, matFlameHalo, {
    coreScale: 0.58,
    gltfSafeOpaqueCore: true
  });
  mainFlamePair.group.position.set(0.004 * S, L.flameBaseY, 0.002 * S);
  markNamedPart(mainFlamePair.coreMesh);
  animGroup.add(mainFlamePair.group);
  flameGeo.dispose();

  // Structure Option 1: Secondary Votive Cluster Candles Seated on Saucer Dish
  if (L.hasClusterCandles) {
    const subConfigs = [
      { id: 'sub_a', ang: -2.25, rSub: 0.024 * S, hSub: L.pillarH * 0.52 },
      { id: 'sub_b', ang: 2.38, rSub: 0.020 * S, hSub: L.pillarH * 0.36 }
    ];
    for (const sc of subConfigs) {
      const rOrbit = Math.max(L.rStemBase + sc.rSub + 0.012 * S, L.rSaucerInner - sc.rSub - 0.010 * S);
      const sx = Math.cos(sc.ang) * rOrbit;
      const sz = Math.sin(sc.ang) * rOrbit;
      const subBaseY = L.saucerFloorY - 0.004 * S;
      const subTopY = subBaseY + sc.hSub;

      const ringGeo = new THREE.TorusGeometry(sc.rSub * 1.06, 0.0045 * S, 6, lodSeg(14, 10));
      const ringMesh = makeMesh(`candle_cup_${sc.id}`, ringGeo, matDark);
      ringMesh.rotation.x = Math.PI / 2;
      ringMesh.position.set(sx, L.saucerFloorY + 0.003 * S, sz);
      animGroup.add(ringMesh);
      ringGeo.dispose();

      const subGeo = makeLatheProfile([
        [0, subBaseY],
        [sc.rSub * 1.03, subBaseY],
        [sc.rSub * 0.98, subBaseY + sc.hSub * 0.55],
        [sc.rSub * 0.94, subTopY + 0.002 * S],
        [sc.rSub * 0.66, subTopY - 0.006 * S],
        [0, subTopY - 0.007 * S]
      ], lodSeg(16, 10));
      const subMesh = markNamedPart(makeMesh(`candle_pillar_${sc.id}`, subGeo, matWax));
      subMesh.position.set(sx, 0, sz);
      animGroup.add(subMesh);
      subGeo.dispose();

      const sDripAng = sc.ang + 0.8;
      const sDripPts = [
        [sx + Math.cos(sDripAng) * sc.rSub * 0.82, subTopY - 0.002 * S, sz + Math.sin(sDripAng) * sc.rSub * 0.82],
        [sx + Math.cos(sDripAng) * sc.rSub * 0.98, subTopY - sc.hSub * 0.42, sz + Math.sin(sDripAng) * sc.rSub * 0.98]
      ];
      const sDripGeo = makeTaperedTube(sDripPts, [0.0035 * S, 0.0052 * S], 6, 6, { profile: 'round' });
      animGroup.add(makeMesh(`wax_drip_${sc.id}`, sDripGeo, matWax));
      sDripGeo.dispose();

      const sWickGeo = makeTaperedTube([
        [sx, subTopY - 0.006 * S, sz],
        [sx + 0.002 * S, subTopY + 0.015 * S, sz]
      ], [0.0026 * S, 0.0018 * S], 6, 6, { profile: 'round' });
      animGroup.add(makeMesh(`candle_wick_${sc.id}`, sWickGeo, matWick));
      sWickGeo.dispose();

      const sFlameH = L.flameH * 0.68;
      const sFlameR = L.rFlame * 0.68;
      const sFlameGeo = makeLatheProfile([
        [0, 0],
        [sFlameR * 0.65, sFlameH * 0.10],
        [sFlameR, sFlameH * 0.30],
        [sFlameR * 0.55, sFlameH * 0.72],
        [0, sFlameH]
      ], lodSeg(12, 8));
      const sFlamePair = makeVolumetricShellPair(`candle_flame_${sc.id}`, sFlameGeo, matFlameCore, matFlameHalo, {
        coreScale: 0.58,
        gltfSafeOpaqueCore: true
      });
      sFlamePair.group.position.set(sx + 0.002 * S, subTopY + 0.011 * S, sz);
      animGroup.add(sFlamePair.group);
      sFlameGeo.dispose();
    }
  }

  // Structure Option 2: Brass Candle Snuffer Mounted on Opposite (-X) Rim Cradle
  if (L.hasBrassSnuffer) {
    const cradleX = -L.rSaucer * 0.95;
    const cradleBaseY = L.footH + L.saucerH * 0.82;
    const cradleTopY = cradleBaseY + 0.056 * S;

    const cradlePost = makeStrutBetween(
      'snuffer_cradle_post',
      [cradleX, cradleBaseY - 0.008 * S, 0],
      [cradleX - 0.014 * S, cradleTopY, 0],
      [0.0065 * S, 0.0055 * S],
      matDark,
      { embed: 0.006 * S, parent: animGroup }
    );
    markNamedPart(cradlePost);

    const cradleForkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.5));
    const cradleFork = makeMesh('snuffer_cradle_fork', cradleForkGeo, matBrass);
    cradleFork.position.set(cradleX - 0.014 * S, cradleTopY, 0);
    animGroup.add(cradleFork);
    cradleForkGeo.dispose();

    const rodStart = [cradleX - 0.014 * S, cradleTopY + 0.006 * S, -0.068 * S];
    const rodEnd = [cradleX - 0.014 * S, cradleTopY + 0.018 * S, 0.088 * S];
    const snufferRod = makeStrutBetween('snuffer_rod', rodStart, rodEnd, [0.0045 * S, 0.0038 * S], matBrass, {
      embed: 0.004 * S,
      parent: animGroup
    });
    markNamedPart(snufferRod);

    const snufferGripGeo = makeTaperedTube([
      [cradleX - 0.014 * S, cradleTopY + 0.005 * S, -0.072 * S],
      [cradleX - 0.014 * S, cradleTopY + 0.008 * S, -0.026 * S]
    ], [0.0072 * S, 0.0064 * S], 8, 8, { profile: 'round' });
    animGroup.add(makeMesh('snuffer_grip', snufferGripGeo, matLeather));
    snufferGripGeo.dispose();

    const bellGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.019 * S, 0.012 * S],
      [0.013 * S, 0.036 * S],
      [0.007 * S, 0.044 * S],
      [0, 0.046 * S]
    ], lodSeg(16, 10));
    const snufferBell = markNamedPart(makeMesh('snuffer_bell', bellGeo, matBrass));
    snufferBell.position.set(cradleX - 0.014 * S, cradleTopY - 0.024 * S, 0.086 * S);
    snufferBell.rotation.x = 0.14;
    animGroup.add(snufferBell);
    bellGeo.dispose();
  }

  // Sockets & Analytical Colliders
  addSocket('flame_fx', animGroup, [0.004 * S, L.flameTipY, 0.002 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('saucer_slot', animGroup, [-0.048 * S, L.saucerFloorY, 0.068 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_candle_body',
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