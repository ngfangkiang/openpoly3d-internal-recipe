// Asset: candelabra | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Ornate stylized standing/tabletop candelabra with turned baluster stem, scrolled S-arms,
// sculpted beeswax candles with melted drips, optional crystal prism drops, and day/night flame glow.

export const meta = {
  id: 'candelabra',
  name: 'Ornate Standing Candelabra',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_surface', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['lighting', 'lamp', 'candelabra', 'candle', 'gothic', 'baroque', 'interior', 'dungeon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center crown candle flame tip for dynamic fire/smoke VFX emitters',
    slot_1: 'Outer arm 1 candle flame tip for synced flame/ember VFX',
    slot_2: 'Outer arm 2 candle flame tip for synced flame/ember VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'gothic_iron', 'silver_cathedral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 0.75,
      max: 2.00,
      step: 0.05
    },
    armCount: {
      type: 'select',
      group: 'structure',
      default: '5',
      options: ['3', '5', '7']
    },
    hasCrystalDrops: {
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
      label: 'Antique Brass 5-Arm Candelabra',
      values: { colorway: 'antique_brass', accentColor: '', standHeight: 1.45, armCount: '5', hasCrystalDrops: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Silver 3-Arm Tabletop',
      values: { colorway: 'silver_cathedral', accentColor: '', standHeight: 0.75, armCount: '3', hasCrystalDrops: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Cathedral 7-Arm Candelabra',
      values: { colorway: 'antique_brass', accentColor: '', standHeight: 1.95, armCount: '7', hasCrystalDrops: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lit Gothic Banquet Candelabra',
      values: { colorway: 'gothic_iron', accentColor: '#FF9E2C', standHeight: 1.55, armCount: '5', hasCrystalDrops: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arcane Crypt 7-Arm Candelabra',
      values: { colorway: 'gothic_iron', accentColor: '#00E5FF', standHeight: 1.35, armCount: '7', hasCrystalDrops: false, nightMode: true, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wall_sconce_torch',
    'brass_table_lantern',
    'ornate_banquet_table',
    'gothic_hanging_chandelier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'gothic_iron', 'silver_cathedral'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.75, 2.00, 1.45);
  const armCount = pick(String(options.armCount ?? '5'), ['3', '5', '7'], '5');
  const hasCrystalDrops = options.hasCrystalDrops !== undefined ? Boolean(options.hasCrystalDrops) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, armCount, hasCrystalDrops, nightMode, scale: scaleVal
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
    antique_brass:    { metal: '#D4A24C', trim: '#7D5826', plinth: '#525964', wax: '#FFF2DC', flame: '#FF9E2C', crystal: '#CFEFFF' },
    gothic_iron:      { metal: '#3B424D', trim: '#8A6B3E', plinth: '#2F343D', wax: '#F5E8D3', flame: '#FF8A2B', crystal: '#B8D4F5' },
    silver_cathedral: { metal: '#C2CCD6', trim: '#768290', plinth: '#6B727E', wax: '#FFF8EC', flame: '#FFB347', crystal: '#E4F7FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const flameHex = resolveHex(accentColor, pal.flame);
  const armNum = parseInt(armCount, 10);
  const outerCount = armNum - 1;

  const S = scaleVal;
  const totalH = standHeight * S;
  const footPadH = 0.032 * S;
  const rBaseSpread = clamp(0.19 + (standHeight - 0.75) * 0.06, 0.19, 0.27, 0.23) * S;
  const rPlinthBell = rBaseSpread * 0.68;
  const baseTopY = Math.min(0.24 * S, totalH * 0.24);
  const crownY = totalH - 0.30 * S;
  const stemSpan = Math.max(0.28 * S, crownY - baseTopY);
  const rCollar = 0.056 * S;
  const rArmReach = (armNum === 7 ? 0.275 : (armNum === 5 ? 0.245 : 0.225)) * S;
  const armCupY = crownY + 0.038 * S;
  const centerCupY = crownY + 0.105 * S;
  const rBobeche = 0.058 * S;
  const rCandle = 0.025 * S;
  const centerCandleH = 0.175 * S;
  const outerCandleH = 0.145 * S;
  const flameH = 0.064 * S;

  const L = strictLayout({
    S, totalH, footPadH, rBaseSpread, rPlinthBell, baseTopY, crownY, stemSpan,
    rCollar, rArmReach, armCupY, centerCupY, rBobeche, rCandle,
    centerCandleH, outerCandleH, flameH, armNum, outerCount
  });

  const matMetal = makeMat('mat_candelabra_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: Math.min(0.30, roleProfile.roughnessLadder?.metal ?? 0.26),
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matTrim = makeMat('mat_candelabra_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matPlinth = makeMat('mat_candelabra_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.86,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone'
  });
  const matWax = makeMat('mat_candle_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.50,
    metalness: 0.02,
    aoMode: 'warm',
    emissive: flameHex,
    emissiveIntensity: nightMode ? 0.14 : 0.02,
    dayEmissive: '#3D2714',
    dayEmissiveIntensity: 0.02,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 0.14,
    nightUseAccent: true
  });
  const matWick = makeMat('mat_candle_wick', 'secondary_trim', {
    color: '#252220',
    roughness: 0.90,
    metalness: 0.0
  });
  const matFlame = makeMat('mat_flame_core', 'emissive_core', {
    color: flameHex,
    roughness: 0.12,
    metalness: 0.05,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.48,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.48,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matCrystal = makeMat('mat_crystal_drop', 'glass_clear', {
    color: pal.crystal,
    roughness: 0.10,
    metalness: 0.18,
    transparent: true,
    opacity: 0.78,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_candelabra_metal) matByName.mat_candelabra_metal.color.set(p.metal);
    if (matByName.mat_candelabra_trim) matByName.mat_candelabra_trim.color.set(p.trim);
    if (matByName.mat_candelabra_plinth) matByName.mat_candelabra_plinth.color.set(p.plinth);
    if (matByName.mat_crystal_drop) matByName.mat_crystal_drop.color.set(p.crystal);
    if (matByName.mat_candle_wax) {
      matByName.mat_candle_wax.color.set(p.wax);
      setDayEmissive(matByName.mat_candle_wax, '#3D2714', 0.02);
      setNightEmissive(matByName.mat_candle_wax, fHex, 0.14);
    }
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(fHex);
      setDayEmissive(matByName.mat_flame_core, fHex, 0.48);
      setNightEmissive(matByName.mat_flame_core, fHex, 1.85);
    }
  });

  // 1. Primary Base: Weighted Stone Plinth + Stepped Metal Bell + 3 Tripod Claw Feet
  const stonePlinthGeo = makeLatheProfile([
    [0, L.footPadH * 0.65],
    [L.rPlinthBell * 0.96, L.footPadH * 0.65],
    [L.rPlinthBell * 1.02, L.footPadH * 1.35],
    [L.rPlinthBell * 0.90, L.footPadH * 2.15],
    [0, L.footPadH * 2.15]
  ], lodSeg(18, 12));
  const stonePlinth = markNamedPart(makeMesh('candelabra_stone_plinth', stonePlinthGeo, matPlinth));
  animGroup.add(stonePlinth);
  stonePlinthGeo.dispose();

  const baseBellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.footPadH * 1.85],
    [L.rPlinthBell * 0.92, L.footPadH * 1.85],
    [L.rPlinthBell * 0.96, L.footPadH * 2.35],
    [L.rPlinthBell * 0.78, L.baseTopY * 0.56],
    [L.rPlinthBell * 0.52, L.baseTopY * 0.78],
    [L.rPlinthBell * 0.58, L.baseTopY * 0.90],
    [L.rCollar * 0.98, L.baseTopY],
    [0, L.baseTopY]
  ], lodSeg(20, 12)));
  const baseBell = markNamedPart(makeMesh('candelabra_base_bell', baseBellGeo, matMetal));
  animGroup.add(baseBell);
  baseBellGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footPadH, 0.082 * S, 0.012 * S, 2, 2.3));
  const legSegs = lodSeg(12, 8);
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const pad = makeMesh(`candelabra_foot_pad_${i + 1}`, footPadGeo, matTrim);
    pad.position.set(ca * L.rBaseSpread, L.footPadH * 0.5, sa * L.rBaseSpread);
    pad.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(pad);

    const legPts = [
      [ca * L.rPlinthBell * 0.42, L.baseTopY * 0.78, sa * L.rPlinthBell * 0.42],
      [ca * L.rBaseSpread * 0.64, L.baseTopY * 0.62, sa * L.rBaseSpread * 0.64],
      [ca * L.rBaseSpread * 0.94, L.footPadH * 2.15, sa * L.rBaseSpread * 0.94],
      [ca * L.rBaseSpread * 0.98, L.footPadH * 0.65, sa * L.rBaseSpread * 0.98]
    ];
    const legGeo = makeTaperedTube(legPts, [0.022 * S, 0.026 * S, 0.020 * S, 0.016 * S], legSegs, lodSeg(8, 6), {
      profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0]
    });
    const legMesh = markNamedPart(makeMesh(`candelabra_tripod_leg_${i + 1}`, legGeo, matMetal));
    animGroup.add(legMesh);
    legGeo.dispose();

    const scrollPts = [
      [ca * L.rPlinthBell * 0.72, L.footPadH * 1.45, sa * L.rPlinthBell * 0.72],
      [ca * L.rBaseSpread * 0.84, L.footPadH * 1.20, sa * L.rBaseSpread * 0.84],
      [ca * L.rBaseSpread * 0.80, L.footPadH * 2.40, sa * L.rBaseSpread * 0.80]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.011 * S, 0.012 * S, 0.008 * S], 8, 6);
    const scrollMesh = makeMesh(`candelabra_foot_scroll_${i + 1}`, scrollGeo, matTrim);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();
  }
  footPadGeo.dispose();

  // Front & Back Relief Medallions on Plinth Bell (360-deg front_34 & back_34 polish)
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.036 * S], [0.036 * S, 0.036 * S], [0.040 * S, 0], [0.028 * S, -0.040 * S], [0, -0.052 * S], [-0.028 * S, -0.040 * S], [-0.040 * S, 0]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  let frontMedallion = null;
  for (const [mTag, sz] of [['front', 1], ['back', -1]]) {
    const med = markNamedPart(makeMesh(`candelabra_medallion_${mTag}`, medGeo, matTrim));
    med.position.set(0, L.baseTopY * 0.56, sz * (L.rPlinthBell * 0.78));
    if (sz < 0) med.rotation.y = Math.PI;
    animGroup.add(med);
    if (sz > 0) frontMedallion = med;
  }
  medGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_candelabra_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B2218';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    for (let k = 0; k < 4; k++) {
      const a = (k * Math.PI) / 2;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * h * 0.28);
      ctx2d.lineTo(w * 0.5 + Math.cos(a + 0.35) * w * 0.09, h * 0.5 + Math.sin(a + 0.35) * h * 0.09);
      ctx2d.lineTo(w * 0.5 + Math.cos(a - 0.35) * w * 0.09, h * 0.5 + Math.sin(a - 0.35) * h * 0.09);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.30, metalness: 0.35 });

  if (frontMedallion) {
    mountSurfaceDecal('candelabra_front_crest', frontMedallion, matCrestDecal, [0.056 * S, 0.056 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }

  // 2. Primary Turned Baluster Column + Urn Ribs + Center Knop Studs
  const yB = L.baseTopY - 0.015 * S;
  const hS = L.stemSpan + 0.015 * S;
  const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, yB],
    [L.rCollar * 0.96, yB],
    [L.rCollar * 1.12, yB + hS * 0.04],
    [L.rCollar * 0.72, yB + hS * 0.09],
    [L.rCollar * 1.24, yB + hS * 0.18],
    [L.rCollar * 0.96, yB + hS * 0.28],
    [L.rCollar * 0.58, yB + hS * 0.34],
    [L.rCollar * 0.54, yB + hS * 0.50],
    [L.rCollar * 1.08, yB + hS * 0.56],
    [L.rCollar * 1.16, yB + hS * 0.60],
    [L.rCollar * 0.56, yB + hS * 0.66],
    [L.rCollar * 0.48, yB + hS * 0.82],
    [L.rCollar * 0.88, yB + hS * 0.88],
    [L.rCollar * 1.22, yB + hS * 0.95],
    [L.rCollar * 1.06, L.crownY + 0.018 * S],
    [0, L.crownY + 0.018 * S]
  ], lodSeg(20, 12)));
  const stemMesh = markNamedPart(makeMesh('candelabra_baluster_stem', stemGeo, matMetal));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  // Accent collar rings on stem
  const ringGeo = new THREE.TorusGeometry(L.rCollar * 1.08, 0.0085 * S, 8, lodSeg(16, 10));
  for (const [rIdx, ry] of [[1, yB + hS * 0.045], [2, yB + hS * 0.58], [3, yB + hS * 0.93]]) {
    const ring = makeMesh(`candelabra_stem_ring_${rIdx}`, ringGeo, matTrim);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, ry, 0);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  // 6 chunky decorative studs around the central knop
  const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const knopY = yB + hS * 0.58;
  for (let k = 0; k < 6; k++) {
    const a = (k * Math.PI * 2) / 6;
    const stud = makeMesh(`candelabra_knop_stud_${k + 1}`, studGeo, matTrim);
    stud.position.set(Math.cos(a) * L.rCollar * 1.16, knopY, Math.sin(a) * L.rCollar * 1.16);
    animGroup.add(stud);
  }
  studGeo.dispose();

  // 3 sculpted ribs hugging the lower bulbous urn
  for (let r = 0; r < 3; r++) {
    const a = (r * Math.PI * 2) / 3;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const ribPts = [
      [ca * L.rCollar * 0.72, yB + hS * 0.09, sa * L.rCollar * 0.72],
      [ca * L.rCollar * 1.28, yB + hS * 0.18, sa * L.rCollar * 1.28],
      [ca * L.rCollar * 0.96, yB + hS * 0.28, sa * L.rCollar * 0.96],
      [ca * L.rCollar * 0.56, yB + hS * 0.34, sa * L.rCollar * 0.56]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.008 * S, 0.013 * S, 0.010 * S, 0.007 * S], 10, 6);
    const rib = makeMesh(`candelabra_urn_rib_${r + 1}`, ribGeo, matTrim);
    animGroup.add(rib);
    ribGeo.dispose();
  }

  // Center crown riser connecting capital to elevated central bobeche
  const centerRiserGeo = makeLatheProfile([
    [0, L.crownY - 0.012 * S],
    [L.rCollar * 0.74, L.crownY - 0.012 * S],
    [L.rCollar * 0.42, L.crownY + 0.045 * S],
    [L.rCollar * 0.62, L.centerCupY + 0.008 * S],
    [0, L.centerCupY + 0.008 * S]
  ], lodSeg(14, 10));
  const centerRiser = markNamedPart(makeMesh('candelabra_center_riser', centerRiserGeo, matMetal));
  animGroup.add(centerRiser);
  centerRiserGeo.dispose();

  // Shared Reusable Geometries for Bobeches, Flames, Wicks & Crystal Drops
  const bobecheGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [L.rBobeche * 0.38, -0.014 * S],
    [L.rBobeche * 0.62, -0.004 * S],
    [L.rBobeche * 1.00, 0.012 * S],
    [L.rBobeche * 1.04, 0.020 * S],
    [L.rBobeche * 0.90, 0.022 * S],
    [L.rBobeche * 0.58, 0.010 * S],
    [L.rCandle * 1.24, 0.012 * S],
    [L.rCandle * 1.28, 0.036 * S],
    [L.rCandle * 1.06, 0.036 * S],
    [L.rCandle * 1.02, 0.014 * S],
    [0, 0.014 * S]
  ], lodSeg(16, 10)));

  const flameGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, L.flameH * 0.18],
    [0.0145 * S, L.flameH * 0.38],
    [0.010 * S, L.flameH * 0.68],
    [0.0035 * S, L.flameH * 0.90],
    [0, L.flameH]
  ], lodSeg(10, 8));

  const dripGeo = makeLatheProfile([
    [0, 0],
    [0.0055 * S, 0.008 * S],
    [0.0065 * S, 0.018 * S],
    [0.0042 * S, 0.032 * S],
    [0, 0.038 * S]
  ], 7);

  const dropRingGeo = new THREE.TorusGeometry(0.008 * S, 0.0024 * S, 6, 10);
  const dropPrismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  dropPrismGeo.scale(0.72, 1.55, 0.72);

  // Build Candle Station (bobeche + beeswax pillar + melted wax drips + wick + flame + optional crystals)
  const buildCandleStation = (tag, cx, cy, cz, cHeight, isCenter, armAzimuth) => {
    const bobeche = markNamedPart(makeMesh(`candelabra_bobeche_${tag}`, bobecheGeo, matMetal));
    bobeche.position.set(cx, cy, cz);
    animGroup.add(bobeche);

    const candleBaseY = cy + 0.010 * S;
    const candleTopY = candleBaseY + cHeight;
    const cGeo = makeLatheProfile([
      [0, candleBaseY],
      [L.rCandle, candleBaseY],
      [L.rCandle * 0.98, candleTopY - 0.014 * S],
      [L.rCandle * 1.04, candleTopY - 0.004 * S],
      [L.rCandle * 0.88, candleTopY + 0.002 * S],
      [L.rCandle * 0.42, candleTopY - 0.007 * S],
      [0, candleTopY - 0.008 * S]
    ], lodSeg(14, 8));
    const candleMesh = markNamedPart(makeMesh(`candelabra_candle_${tag}`, cGeo, matWax));
    candleMesh.position.set(cx, 0, cz);
    animGroup.add(candleMesh);
    cGeo.dispose();

    // Sculpted melted wax drips hugging candle upper rim
    const dripCount = isCenter ? 3 : 2;
    for (let d = 0; d < dripCount; d++) {
      const da = armAzimuth + (d * Math.PI * 2) / dripCount + (rand() - 0.5) * 0.4;
      const dLenScale = 0.8 + rand() * 0.55;
      const drip = makeMesh(`candelabra_drip_${tag}_${d + 1}`, dripGeo, matWax);
      drip.scale.set(1, dLenScale, 1);
      drip.position.set(
        cx + Math.cos(da) * (L.rCandle * 0.92),
        candleTopY - 0.036 * S * dLenScale,
        cz + Math.sin(da) * (L.rCandle * 0.92)
      );
      animGroup.add(drip);
    }

    // Braided wick rising from concave wax dish
    const wickPts = [
      [cx, candleTopY - 0.010 * S, cz],
      [cx + 0.002 * S, candleTopY + 0.006 * S, cz - 0.001 * S],
      [cx + 0.003 * S, candleTopY + 0.017 * S, cz]
    ];
    const wickGeo = makeTaperedTube(wickPts, [0.0028 * S, 0.0024 * S, 0.0018 * S], 5, 5);
    const wickMesh = makeMesh(`candelabra_wick_${tag}`, wickGeo, matWick, false);
    animGroup.add(wickMesh);
    wickGeo.dispose();

    // Teardrop stylized flame anchored onto wick tip
    const flame = markNamedPart(makeMesh(`candelabra_flame_${tag}`, flameGeo, matFlame, false));
    flame.position.set(cx + 0.0025 * S, candleTopY + 0.012 * S, cz);
    flame.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
    animGroup.add(flame);

    // Optional dangling crystal drops under bobeche rim
    if (hasCrystalDrops && !isCenter) {
      for (const [ci, offsetAng] of [[1, -0.55], [2, 0.55]]) {
        const ca = armAzimuth + offsetAng;
        const rx = cx + Math.cos(ca) * (L.rBobeche * 0.86);
        const rz = cz + Math.sin(ca) * (L.rBobeche * 0.86);
        const ring = makeMesh(`candelabra_drop_ring_${tag}_${ci}`, dropRingGeo, matTrim, false);
        ring.position.set(rx, cy - 0.002 * S, rz);
        ring.rotation.y = -ca;
        animGroup.add(ring);

        const prism = makeMesh(`candelabra_crystal_${tag}_${ci}`, dropPrismGeo, matCrystal, false);
        prism.position.set(rx, cy - 0.028 * S, rz);
        prism.rotation.y = ca;
        animGroup.add(prism);
      }
    }

    return candleTopY + 0.012 * S + L.flameH;
  };

  // Build Center Candle Station
  const centerFlameTipY = buildCandleStation('center', 0, L.centerCupY, 0, L.centerCandleH, true, 0);
  addSocket('top_stack', animGroup, [0, centerFlameTipY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  // Optional 3 collar crystal drops under the central crown capital
  if (hasCrystalDrops) {
    for (let c = 0; c < 3; c++) {
      const ca = (c * Math.PI * 2) / 3 + Math.PI / 6;
      const rx = Math.cos(ca) * (L.rCollar * 1.12);
      const rz = Math.sin(ca) * (L.rCollar * 1.12);
      const cRing = makeMesh(`candelabra_collar_ring_${c + 1}`, dropRingGeo, matTrim, false);
      cRing.position.set(rx, L.crownY - 0.022 * S, rz);
      cRing.rotation.y = -ca;
      animGroup.add(cRing);

      const cPrism = makeMesh(`candelabra_collar_crystal_${c + 1}`, dropPrismGeo, matCrystal, false);
      cPrism.position.set(rx, L.crownY - 0.048 * S, rz);
      cPrism.rotation.y = ca;
      animGroup.add(cPrism);
    }
  }

  // 3. Secondary Scrolled S-Curve Arms + Lower Volute Braces + Outer Candle Stations
  const armSegs = lodSeg(14, 10);
  const armRadSegs = lodSeg(8, 6);
  for (let i = 0; i < L.outerCount; i++) {
    let az = 0;
    if (L.outerCount === 2) {
      az = i === 0 ? 0 : Math.PI;
    } else if (L.outerCount === 4) {
      az = (i * Math.PI) / 2 + Math.PI / 4;
    } else {
      az = (i * Math.PI * 2) / L.outerCount;
    }
    const ca = Math.cos(az);
    const sa = Math.sin(az);
    const tipX = ca * L.rArmReach;
    const tipZ = sa * L.rArmReach;

    // Graceful S-curve primary arm embedded into capital collar and rising into bobeche base
    const armPts = [
      [ca * L.rCollar * 0.45, L.crownY - 0.012 * S, sa * L.rCollar * 0.45],
      [ca * L.rArmReach * 0.36, L.crownY - 0.072 * S, sa * L.rArmReach * 0.36],
      [ca * L.rArmReach * 0.74, L.crownY - 0.064 * S, sa * L.rArmReach * 0.74],
      [ca * L.rArmReach * 0.98, L.crownY - 0.012 * S, sa * L.rArmReach * 0.98],
      [tipX, L.armCupY - 0.006 * S, tipZ]
    ];
    const armGeo = makeTaperedTube(armPts, [0.018 * S, 0.015 * S, 0.013 * S, 0.011 * S, 0.013 * S], armSegs, armRadSegs, {
      profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0]
    });
    const armMesh = markNamedPart(makeMesh(`candelabra_arm_${i + 1}`, armGeo, matMetal));
    animGroup.add(armMesh);
    armGeo.dispose();

    // Lower C-scroll structural volute brace under each arm
    const bracePts = [
      [ca * L.rCollar * 0.48, L.crownY - 0.135 * S, sa * L.rCollar * 0.48],
      [ca * L.rArmReach * 0.48, L.crownY - 0.125 * S, sa * L.rArmReach * 0.48],
      [ca * L.rArmReach * 0.66, L.crownY - 0.068 * S, sa * L.rArmReach * 0.66]
    ];
    const braceGeo = makeTaperedTube(bracePts, [0.010 * S, 0.009 * S, 0.008 * S], 10, 6);
    const braceMesh = makeMesh(`candelabra_arm_brace_${i + 1}`, braceGeo, matTrim);
    animGroup.add(braceMesh);
    braceGeo.dispose();

    const hVar = L.outerCandleH * (0.94 + (i % 2) * 0.08);
    const tipY = buildCandleStation(`arm_${i + 1}`, tipX, L.armCupY, tipZ, hVar, false, az);
    addSocket(`slot_${i + 1}`, animGroup, [tipX, tipY, tipZ], [0, 0, 0], {
      accepts: ['vfx_status']
    });
  }

  bobecheGeo.dispose();
  flameGeo.dispose();
  dripGeo.dispose();
  dropRingGeo.dispose();
  dropPrismGeo.dispose();

  // 4. Analytical Physics Colliders
  addAutoCollider([stonePlinth, baseBell], {
    name: 'col_candelabra_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_candelabra_body',
    type: 'capsule',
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