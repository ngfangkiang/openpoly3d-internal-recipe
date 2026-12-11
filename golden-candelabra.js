// Asset: golden_candelabra | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Baroque 3-to-5 branch golden candelabra with turned baluster stem, S-scroll arms, wax drips & day/night flames.
export const meta = {
  id: 'golden_candelabra',
  name: 'Golden Candelabra',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'light_source', 'customizable_colorway'],
  sceneTags: ['candelabra', 'gold', 'candle', 'lighting', 'royal', 'gothic', 'lamp', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_flame_center: 'Top of central candle wick for custom flame or magic aura VFX',
    slot_1: 'Left outer branch bobeche mount for custom candle or hanging charm',
    slot_2: 'Right outer branch bobeche mount for custom candle or hanging charm'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_gold',
      options: ['royal_gold', 'antique_bronze', 'silver_gothic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    candelabraHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.52,
      max: 1.15,
      step: 0.05
    },
    armPairs: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal 5-Branch Candelabra',
      values: { colorway: 'royal_gold', accentColor: '', candelabraHeight: 0.78, armPairs: 2, hasCrystalDrops: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Branch Table Stand',
      values: { colorway: 'antique_bronze', accentColor: '', candelabraHeight: 0.54, armPairs: 1, hasCrystalDrops: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cathedral Candelabra',
      values: { colorway: 'royal_gold', accentColor: '#FF9E2C', candelabraHeight: 1.12, armPairs: 2, hasCrystalDrops: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Gothic Lit Stand',
      values: { colorway: 'silver_gothic', accentColor: '#FF9E2C', candelabraHeight: 0.84, armPairs: 2, hasCrystalDrops: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall 3-Branch Arcane Stand',
      values: { colorway: 'silver_gothic', accentColor: '#00E5FF', candelabraHeight: 0.90, armPairs: 1, hasCrystalDrops: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ornate_wall_sconce',
    'royal_chandelier',
    'brass_table_lantern',
    'wax_pillar_candle_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_gold', 'antique_bronze', 'silver_gothic'], 'royal_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const candelabraHeight = clamp(options.candelabraHeight, 0.52, 1.15, 0.78);
  const armPairs = clampInt(options.armPairs, 1, 2, 2);
  const hasCrystalDrops = options.hasCrystalDrops !== undefined ? Boolean(options.hasCrystalDrops) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, candelabraHeight, armPairs, hasCrystalDrops, nightMode, scale: scaleVal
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
    royal_gold: {
      gold: '#D8A644',
      trim: '#A37026',
      velvet: '#8E2434',
      wax: '#FFF5E1',
      crystal: '#E6F5FF',
      flame: '#FF9E2C'
    },
    antique_bronze: {
      gold: '#A87C46',
      trim: '#694B2A',
      velvet: '#3B5E48',
      wax: '#F5E7CC',
      crystal: '#FFE8C2',
      flame: '#FF8A2B'
    },
    silver_gothic: {
      gold: '#BCC6D4',
      trim: '#687382',
      velvet: '#3E2A5C',
      wax: '#F3F4F8',
      crystal: '#C8EAFF',
      flame: '#FFAE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_gold;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = candelabraHeight * S;
  const footLift = 0.024 * S;
  const baseH = totalH * 0.17;
  const rBase = Math.max(0.115 * S, totalH * 0.165);
  const stemBotY = footLift + baseH - 0.012 * S;
  const stemTopY = totalH * 0.74;
  const stemH = stemTopY - stemBotY;
  const hubY = stemBotY + stemH * 0.62;
  const rStemMid = 0.022 * S;
  const rKnop = 0.044 * S;
  const armReach = Math.max(0.165 * S, totalH * 0.245);
  const armTopY = stemTopY - 0.028 * S;
  const rCup = 0.046 * S;
  const cupH = 0.048 * S;
  const rCandle = 0.0175 * S;
  const candleH = Math.max(0.11 * S, totalH * 0.19);
  const centerCupTopY = stemTopY + cupH * 0.85;
  const armCupTopY = armTopY + cupH * 0.85;
  const centerFlameY = centerCupTopY + candleH + 0.024 * S;

  const L = strictLayout({
    S, totalH, footLift, baseH, rBase, stemBotY, stemTopY, stemH, hubY,
    rStemMid, rKnop, armReach, armTopY, rCup, cupH, rCandle, candleH,
    centerCupTopY, armCupTopY, centerFlameY, armPairs, hasCrystalDrops
  });

  const matGold = makeMat('mat_candelabra_gold', 'primary_surface', {
    color: pal.gold,
    roughness: Math.min(0.28, roleProfile.roughnessLadder.metal || 0.25),
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal',
    aoMode: 'warm'
  });
  const matTrim = makeMat('mat_candelabra_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    aoMode: 'warm'
  });
  const matVelvet = makeMat('mat_candelabra_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    aoMode: 'warm'
  });
  const matWax = makeMat('mat_candle_wax', 'stone_mineral', {
    color: pal.wax,
    roughness: 0.68,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matWick = makeMat('mat_candle_wick', 'metal_hardware', {
    color: '#2B2E35',
    roughness: 0.84,
    metalness: 0.06
  });
  const matCrystal = makeMat('mat_crystal_drop', 'glass_clear', {
    color: pal.crystal,
    roughness: 0.10,
    metalness: 0.18,
    transparent: true,
    opacity: 0.74,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_flame_core', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.0,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.65 : 0.36,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.36,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_gold;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_candelabra_gold) matByName.mat_candelabra_gold.color.set(p.gold);
    if (matByName.mat_candelabra_trim) matByName.mat_candelabra_trim.color.set(p.trim);
    if (matByName.mat_candelabra_velvet) matByName.mat_candelabra_velvet.color.set(p.velvet);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_crystal_drop) matByName.mat_crystal_drop.color.set(p.crystal);
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(fHex);
      setDayEmissive(matByName.mat_flame_core, fHex, 0.36);
      setNightEmissive(matByName.mat_flame_core, fHex, 1.65);
    }
  });

  const radialMain = lodSeg(20, 12);
  const radialMed = lodSeg(14, 10);
  const radialSm = lodSeg(10, 6);

  // 1. Pedestal base & velvet collar band
  const pedestalPts = [
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, L.baseH * 0.14],
    [L.rBase * 0.92, L.baseH * 0.28],
    [L.rBase * 0.80, L.baseH * 0.42],
    [L.rBase * 0.72, L.baseH * 0.62],
    [L.rBase * 0.52, L.baseH * 0.78],
    [L.rBase * 0.36, L.baseH * 0.92],
    [L.rBase * 0.30, L.baseH],
    [0, L.baseH]
  ];
  const pedestalGeo = makeLatheProfile(pedestalPts, radialMain, null, 40);
  const pedestalMesh = markNamedPart(makeMesh('candelabra_pedestal', pedestalGeo, matGold));
  pedestalMesh.position.set(0, L.footLift, 0);
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  const velvetPts = [
    [0, L.baseH * 0.24],
    [L.rBase * 0.95, L.baseH * 0.26],
    [L.rBase * 0.86, L.baseH * 0.42],
    [L.rBase * 0.80, L.baseH * 0.56],
    [0, L.baseH * 0.58]
  ];
  const velvetGeo = makeLatheProfile(velvetPts, radialMain, null, 45);
  const velvetMesh = markNamedPart(makeMesh('candelabra_velvet_band', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.footLift, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  // 4 Baroque scroll feet + paw pads resting cleanly on y = 0
  const pawGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.15, seed: 3 });
  for (let fi = 0; fi < 4; fi++) {
    const ang = (fi * Math.PI) / 2 + Math.PI / 4;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const footPts = [
      [ca * (L.rBase * 0.70), L.footLift + L.baseH * 0.48, sa * (L.rBase * 0.70)],
      [ca * (L.rBase * 0.98), L.footLift + L.baseH * 0.30, sa * (L.rBase * 0.98)],
      [ca * (L.rBase * 1.10), L.footLift + L.baseH * 0.08, sa * (L.rBase * 1.10)],
      [ca * (L.rBase * 1.04), 0.014 * S, sa * (L.rBase * 1.04)]
    ];
    const footGeo = makeTaperedTube(footPts, [0.015 * S, 0.018 * S, 0.016 * S, 0.013 * S], 10, radialSm, { profile: 'd_trim', normalHint: [0, 1, 0] });
    const footMesh = makeMesh(`candelabra_foot_${fi}`, footGeo, matTrim);
    animGroup.add(footMesh);
    footGeo.dispose();

    const pawMesh = makeMesh(`candelabra_paw_${fi}`, pawGeo, matGold);
    pawMesh.position.set(ca * (L.rBase * 1.04), 0.012 * S, sa * (L.rBase * 1.04));
    pawMesh.rotation.y = -ang;
    animGroup.add(pawMesh);
  }
  pawGeo.dispose();

  // Front & back circular medallion bosses + filigree decals
  const rBoss = 0.028 * S;
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S],
    [rBoss, -0.010 * S],
    [rBoss * 1.04, 0.002 * S],
    [rBoss * 0.90, 0.010 * S],
    [0, 0.010 * S]
  ], radialMed, null, 35));
  bossGeo.rotateX(Math.PI / 2);

  const matCrestDecal = makeCanvasDecal('mat_candelabra_crest', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#5C1B24';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE08A';
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.10, cy + Math.sin(a) * h * 0.10);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.34, cy + Math.sin(a) * h * 0.34);
      ctx2d.strokeStyle = '#F2C14E';
      ctx2d.lineWidth = 5;
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 128, clipCircle: true, roughness: 0.32, metalness: 0.35 });

  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const boss = makeMesh(`candelabra_crest_boss_${tag}`, bossGeo, matTrim);
    boss.position.set(0, L.footLift + L.baseH * 0.40, sz * (L.rBase * 0.84));
    if (sz < 0) boss.rotation.y = Math.PI;
    animGroup.add(boss);
    mountSurfaceDecal(`candelabra_crest_decal_${tag}`, boss, matCrestDecal, [rBoss * 1.56, rBoss * 1.56], {
      face: sz > 0 ? '+z' : '-z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }
  bossGeo.dispose();

  // 2. Sculpted Baluster Central Column + Knop Pearls
  const stemPts = [
    [0, 0],
    [L.rBase * 0.32, 0],
    [L.rStemMid * 1.25, L.stemH * 0.08],
    [L.rStemMid * 0.88, L.stemH * 0.18],
    [L.rKnop * 0.86, L.stemH * 0.30],
    [L.rKnop, L.stemH * 0.38],
    [L.rKnop * 0.72, L.stemH * 0.46],
    [L.rStemMid * 0.82, L.stemH * 0.54],
    [L.rKnop * 0.92, L.stemH * 0.62],
    [L.rKnop * 0.78, L.stemH * 0.68],
    [L.rStemMid * 0.78, L.stemH * 0.78],
    [L.rStemMid * 1.15, L.stemH * 0.90],
    [L.rCup * 0.65, L.stemH],
    [0, L.stemH]
  ];
  const stemGeo = makeLatheProfile(stemPts, radialMain, null, 45);
  const stemMesh = markNamedPart(makeMesh('candelabra_stem', stemGeo, matGold));
  stemMesh.position.set(0, L.stemBotY, 0);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const collarRingGeo = new THREE.TorusGeometry(L.rKnop * 0.84, 0.0085 * S, 8, radialMed);
  collarRingGeo.rotateX(Math.PI / 2);
  const collarRingLow = makeMesh('candelabra_collar_low', collarRingGeo, matTrim);
  collarRingLow.position.set(0, L.stemBotY + L.stemH * 0.28, 0);
  animGroup.add(collarRingLow);
  const collarRingHigh = makeMesh('candelabra_collar_high', collarRingGeo, matTrim);
  collarRingHigh.position.set(0, L.hubY + 0.024 * S, 0);
  animGroup.add(collarRingHigh);
  collarRingGeo.dispose();

  const pearlGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  for (let pi = 0; pi < 6; pi++) {
    const a = (pi * Math.PI) / 3;
    const pearl = makeMesh(`candelabra_knop_pearl_${pi}`, pearlGeo, matTrim);
    pearl.position.set(Math.cos(a) * (L.rKnop * 0.98), L.stemBotY + L.stemH * 0.38, Math.sin(a) * (L.rKnop * 0.98));
    animGroup.add(pearl);
  }
  pearlGeo.dispose();

  // Shared geometries for bobeche cup, candle, wax drip, wick, flame, crystal
  const cupPts = [
    [0, 0],
    [L.rCup * 0.36, 0],
    [L.rCup * 0.56, L.cupH * 0.22],
    [L.rCup, L.cupH * 0.44],
    [L.rCup * 0.94, L.cupH * 0.56],
    [L.rCup * 0.58, L.cupH * 0.50],
    [L.rCup * 0.62, L.cupH * 0.96],
    [L.rCup * 0.48, L.cupH],
    [L.rCup * 0.42, L.cupH * 0.56],
    [0, L.cupH * 0.52]
  ];
  const cupGeo = makeLatheProfile(cupPts, radialMed, null, 38);
  const wickGeo = new THREE.CylinderGeometry(0.0024 * S, 0.0030 * S, 0.018 * S, 6);
  const flamePts = [
    [0, 0],
    [0.0085 * S, 0.008 * S],
    [0.0115 * S, 0.020 * S],
    [0.0080 * S, 0.036 * S],
    [0.0032 * S, 0.050 * S],
    [0, 0.058 * S]
  ];
  const flameGeo = makeLatheProfile(flamePts, radialSm, null, 60);
  const dripGeo = makeSmoothBlob(0.0068 * S, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.5, scaleX: 0.82, scaleY: 1.95, scaleZ: 0.82, seed: 11 });
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  crystalGeo.scale(0.68, 1.85, 0.68);

  // Build candle holders list: index 0 is central crown, followed by branch arms
  const holderSpecs = [
    { key: 'center', x: 0, y: L.stemTopY - 0.006 * S, z: 0, hMul: 1.12, isBranch: false, angle: 0 }
  ];

  const branchConfigs = [
    { key: 'arm_l', angle: 0, reachMul: 1.0, yOff: 0 },
    { key: 'arm_r', angle: Math.PI, reachMul: 1.0, yOff: 0 }
  ];
  if (L.armPairs >= 2) {
    branchConfigs.push(
      { key: 'arm_f', angle: Math.PI * 0.5, reachMul: 0.86, yOff: -0.022 * S },
      { key: 'arm_b', angle: -Math.PI * 0.5, reachMul: 0.86, yOff: -0.022 * S }
    );
  }

  // 3. Curved S-Scroll Arms + Inner Filigree Scrolls + Collars
  const collarGeo = new THREE.TorusGeometry(0.014 * S, 0.0055 * S, 6, 10);
  for (let bi = 0; bi < branchConfigs.length; bi++) {
    const cfg = branchConfigs[bi];
    const ca = Math.cos(cfg.angle);
    const sa = Math.sin(cfg.angle);
    const reach = L.armReach * cfg.reachMul;
    const tipY = L.armTopY + cfg.yOff;
    const startR = L.rKnop * 0.52;

    const armPts = [
      [ca * startR, L.hubY, sa * startR],
      [ca * (reach * 0.34), L.hubY - 0.055 * S, sa * (reach * 0.34)],
      [ca * (reach * 0.68), L.hubY - 0.042 * S, sa * (reach * 0.68)],
      [ca * (reach * 0.96), tipY - 0.058 * S, sa * (reach * 0.96)],
      [ca * reach, tipY + 0.008 * S, sa * reach]
    ];
    const armGeo = makeTaperedTube(armPts, [0.0125 * S, 0.011 * S, 0.0095 * S, 0.009 * S, 0.0105 * S], 16, radialSm, {
      profile: 'round',
      normalHint: [0, 1, 0]
    });
    const armMesh = markNamedPart(makeMesh(`candelabra_${cfg.key}`, armGeo, matGold));
    animGroup.add(armMesh);
    armGeo.dispose();

    const scrollPts = [
      [ca * (reach * 0.24), L.hubY - 0.044 * S, sa * (reach * 0.24)],
      [ca * (reach * 0.42), L.hubY + 0.014 * S, sa * (reach * 0.42)],
      [ca * (reach * 0.56), L.hubY + 0.004 * S, sa * (reach * 0.56)],
      [ca * (reach * 0.48), L.hubY - 0.022 * S, sa * (reach * 0.48)]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.0068 * S, 0.0058 * S, 0.0050 * S, 0.0042 * S], 10, 6, {
      profile: 'round',
      normalHint: [0, 1, 0]
    });
    const scrollMesh = makeMesh(`candelabra_scroll_${cfg.key}`, scrollGeo, matTrim);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const armCollar = makeMesh(`candelabra_arm_collar_${cfg.key}`, collarGeo, matTrim);
    armCollar.position.set(ca * (L.rKnop * 0.86), L.hubY - 0.010 * S, sa * (L.rKnop * 0.86));
    armCollar.rotation.y = -cfg.angle + Math.PI * 0.5;
    animGroup.add(armCollar);

    holderSpecs.push({
      key: cfg.key,
      x: ca * reach,
      y: tipY,
      z: sa * reach,
      hMul: 0.96 + (rand() - 0.5) * 0.08,
      isBranch: true,
      angle: cfg.angle
    });
  }
  collarGeo.dispose();

  // 4. Bobeches, Candles, Wax Drips, Wicks, Flames & Optional Hanging Crystals
  for (let hi = 0; hi < holderSpecs.length; hi++) {
    const hs = holderSpecs[hi];
    const cupMesh = markNamedPart(makeMesh(`candelabra_cup_${hs.key}`, cupGeo, matGold));
    cupMesh.position.set(hs.x, hs.y, hs.z);
    animGroup.add(cupMesh);

    const cH = L.candleH * hs.hMul;
    const candlePts = [
      [0, 0],
      [L.rCandle * 0.96, 0],
      [L.rCandle, cH * 0.14],
      [L.rCandle * 0.95, cH * 0.72],
      [L.rCandle * 0.90, cH * 0.96],
      [L.rCandle * 0.65, cH],
      [L.rCandle * 0.30, cH * 0.94],
      [0, cH * 0.93]
    ];
    const candleGeo = makeLatheProfile(candlePts, radialSm, null, 45);
    const candleBaseY = hs.y + L.cupH * 0.50;
    const candleMesh = markNamedPart(makeMesh(`candelabra_candle_${hs.key}`, candleGeo, matWax));
    candleMesh.position.set(hs.x, candleBaseY, hs.z);
    animGroup.add(candleMesh);
    candleGeo.dispose();

    for (let di = 0; di < 2; di++) {
      const dAng = hs.angle + di * 2.2 + 0.55;
      const drip = makeMesh(`candelabra_drip_${hs.key}_${di}`, dripGeo, matWax);
      drip.position.set(
        hs.x + Math.cos(dAng) * (L.rCandle * 0.88),
        candleBaseY + cH * (0.86 - di * 0.10),
        hs.z + Math.sin(dAng) * (L.rCandle * 0.88)
      );
      animGroup.add(drip);
    }

    const wickMesh = makeMesh(`candelabra_wick_${hs.key}`, wickGeo, matWick, false);
    wickMesh.position.set(hs.x, candleBaseY + cH * 0.96, hs.z);
    animGroup.add(wickMesh);

    const flameMesh = markNamedPart(makeMesh(`candelabra_flame_${hs.key}`, flameGeo, matFlame, false));
    flameMesh.position.set(hs.x, candleBaseY + cH * 0.98, hs.z);
    flameMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
    animGroup.add(flameMesh);

    if (L.hasCrystalDrops && hs.isBranch) {
      for (const sideSign of [-1, 1]) {
        const dropAng = hs.angle + sideSign * 0.72;
        const rx = hs.x + Math.cos(dropAng) * (L.rCup * 0.84);
        const rz = hs.z + Math.sin(dropAng) * (L.rCup * 0.84);
        const rimY = hs.y + L.cupH * 0.42;
        const crystalY = rimY - 0.044 * S;

        const pin = makeStrutBetween(
          `candelabra_crystal_pin_${hs.key}_${sideSign > 0 ? 'l' : 'r'}`,
          [rx, rimY, rz],
          [rx, crystalY + 0.018 * S, rz],
          0.0022 * S,
          matTrim,
          { embed: 0.005 * S, radialSeg: 6, parent: animGroup }
        );
        pin.castShadow = false;

        const crystal = makeMesh(`candelabra_crystal_${hs.key}_${sideSign > 0 ? 'l' : 'r'}`, crystalGeo, matCrystal, false);
        crystal.position.set(rx, crystalY, rz);
        animGroup.add(crystal);
      }
    }
  }
  cupGeo.dispose();
  wickGeo.dispose();
  flameGeo.dispose();
  dripGeo.dispose();
  crystalGeo.dispose();

  // 5. Sockets & Analytical Colliders
  addSocket('vfx_flame_center', animGroup, [0, L.centerFlameY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('slot_1', animGroup, [L.armReach, L.armCupTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.armReach, L.armCupTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([pedestalMesh, stemMesh], {
    name: 'col_candelabra_column',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_candelabra_bounds',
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