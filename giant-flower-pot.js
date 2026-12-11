// Asset: giant_flower_pot | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'giant_flower_pot',
  name: 'Giant Flower Pot',
  pack: 'nature',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'botanical_centerpiece', 'night_bioluminescence', 'customizable_colorway'],
  sceneTags: ['nature', 'flower_pot', 'planter', 'botanical', 'garden', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ground approach point in front of the planter saucer',
    tile_center: 'Center of the soil bed for small garden ornaments or butterflies',
    top_stack: 'Crown apex above the primary bloom for floating pollen or glow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_sun',
      options: ['terracotta_sun', 'celadon_jade', 'cobalt_porcelain']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.95,
      max: 1.65,
      step: 0.05
    },
    bloomCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 1,
      max: 5,
      step: 1
    },
    hasTrellisAndVines: {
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
      label: 'Terracotta Sun Planter',
      values: { colorway: 'terracotta_sun', accentColor: '', potHeight: 1.25, bloomCount: 3, hasTrellisAndVines: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Celadon Sprout',
      values: { colorway: 'celadon_jade', accentColor: '', potHeight: 0.95, bloomCount: 1, hasTrellisAndVines: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Porcelain Conservatory',
      values: { colorway: 'cobalt_porcelain', accentColor: '', potHeight: 1.60, bloomCount: 5, hasTrellisAndVines: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Bioluminescent Planter',
      values: { colorway: 'celadon_jade', accentColor: '#00E5FF', potHeight: 1.30, bloomCount: 4, hasTrellisAndVines: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Bare Terracotta Urn',
      values: { colorway: 'terracotta_sun', accentColor: '#FF9E2C', potHeight: 1.45, bloomCount: 2, hasTrellisAndVines: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'vintage_copper_watering_can',
    'wooden_garden_bench',
    'stone_garden_lantern',
    'potted_bonsai_tree'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferWorldTerrainRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_sun', 'celadon_jade', 'cobalt_porcelain'], 'terracotta_sun');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potHeight = clamp(options.potHeight, 0.95, 1.65, 1.25);
  const bloomCount = clampInt(options.bloomCount, 1, 5, 3);
  const hasTrellisAndVines = options.hasTrellisAndVines !== undefined ? Boolean(options.hasTrellisAndVines) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, potHeight, bloomCount, hasTrellisAndVines, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    terracotta_sun: {
      pot: '#C46845', trim: '#E2A679', brass: '#D4A24C', wood: '#8B5A32',
      petal: '#FF6B7A', petalInner: '#FFD166', stem: '#4A9C48', leaf: '#2E7D43', glow: '#FF9E2C'
    },
    celadon_jade: {
      pot: '#7FA896', trim: '#CBE0D4', brass: '#CFA458', wood: '#6E4726',
      petal: '#F48FB1', petalInner: '#FFF1C9', stem: '#428C57', leaf: '#276B45', glow: '#00E5FF'
    },
    cobalt_porcelain: {
      pot: '#3B64A8', trim: '#EEF3FA', brass: '#DFB256', wood: '#5C3A21',
      petal: '#FF9A5A', petalInner: '#FFE88A', stem: '#3E9454', leaf: '#23683E', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_sun;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const saucerH = 0.13 * S;
  const saucerInnerY = 0.055 * S;
  const rSaucer = 0.72 * S;
  const footH = 0.065 * S;
  const potBaseY = saucerInnerY + footH - 0.015 * S;
  const potH = potHeight * S;
  const potTopY = potBaseY + potH;
  const rBase = 0.46 * S;
  const rBelly = 0.68 * S;
  const rNeck = 0.64 * S;
  const rRim = 0.74 * S;
  const rRimInner = 0.60 * S;
  const waistY = potBaseY + potH * 0.56;
  const handleY = potBaseY + potH * 0.64;
  const soilY = potTopY - 0.11 * S;
  const rSoil = rRimInner * 0.98;
  const trellisTopY = potTopY + 1.18 * S;
  const heroTopY = potTopY + 1.05 * S;

  const L = strictLayout({
    S, saucerH, saucerInnerY, rSaucer, footH, potBaseY, potH, potTopY,
    rBase, rBelly, rNeck, rRim, rRimInner, waistY, handleY, soilY, rSoil,
    trellisTopY, heroTopY
  });

  const matPot = makeMat('mat_pot_body', 'primary_surface', {
    color: pal.pot, roughness: 0.68, metalness: 0.04,
    microKind: 'stone', weathering: roleProfile.weatheringPreset,
    aoMode: 'warm', aoBottom: 0.60, aoTop: 1.04
  });
  const matTrim = makeMat('mat_pot_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.06,
    aoMode: 'warm', aoBottom: 0.70, aoTop: 1.05
  });
  const matBrass = makeMat('mat_pot_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSoil = makeMat('mat_pot_soil', 'stone_mineral', {
    color: '#4B3626', roughness: 0.92, metalness: 0.0,
    microKind: 'stone', aoMode: 'warm', aoBottom: 0.52, aoTop: 0.95
  });
  const matPebble = makeMat('mat_pot_pebble', 'stone_mineral', {
    color: '#9A968C', roughness: 0.84, metalness: 0.02
  });
  const matWood = makeMat('mat_trellis_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matStem = makeMat('mat_flower_stem', 'organic_skin', {
    color: pal.stem, roughness: 0.56, metalness: 0.02,
    aoMode: 'warm', aoBottom: 0.62, aoTop: 1.06
  });
  const matLeaf = makeMat('mat_flower_leaf', 'organic_skin', {
    color: pal.leaf, roughness: 0.50, metalness: 0.02,
    aoMode: 'warm', aoBottom: 0.58, aoTop: 1.06
  });
  const matPetal = makeMat('mat_flower_petal', 'cloth_accent', {
    color: pal.petal, roughness: 0.42, metalness: 0.04,
    aoMode: 'warm', aoBottom: 0.74, aoTop: 1.06
  });
  const matPetalInner = makeMat('mat_flower_petal_inner', 'cloth_accent', {
    color: pal.petalInner, roughness: 0.36, metalness: 0.04,
    aoMode: 'warm', aoBottom: 0.78, aoTop: 1.06
  });
  const matGlow = makeMat('mat_flower_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.38 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_sun;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pot_body) matByName.mat_pot_body.color.set(p.pot);
    if (matByName.mat_pot_trim) matByName.mat_pot_trim.color.set(p.trim);
    if (matByName.mat_pot_brass) matByName.mat_pot_brass.color.set(p.brass);
    if (matByName.mat_trellis_wood) matByName.mat_trellis_wood.color.set(p.wood);
    if (matByName.mat_flower_stem) matByName.mat_flower_stem.color.set(p.stem);
    if (matByName.mat_flower_leaf) matByName.mat_flower_leaf.color.set(p.leaf);
    if (matByName.mat_flower_petal) matByName.mat_flower_petal.color.set(p.petal);
    if (matByName.mat_flower_petal_inner) matByName.mat_flower_petal_inner.color.set(p.petalInner);
    if (matByName.mat_flower_glow) {
      matByName.mat_flower_glow.color.set(gHex);
      setDayEmissive(matByName.mat_flower_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_flower_glow, gHex, 1.38);
    }
  });

  const segLathe = lodSeg(28, 18);
  const saucerGeo = makeLatheProfile([
    [0, 0],
    [L.rSaucer * 0.84, 0],
    [L.rSaucer * 0.96, L.saucerH * 0.45],
    [L.rSaucer, L.saucerH],
    [L.rSaucer * 0.91, L.saucerH],
    [L.rSaucer * 0.82, L.saucerInnerY],
    [0, L.saucerInnerY]
  ], segLathe);
  const saucerMesh = markNamedPart(makeMesh('pot_saucer', saucerGeo, matTrim));
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.footH + 0.02 * S, 0.16 * S, 0.028 * S, 2, 2.5));
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const foot = makeMesh(`pot_foot_${i + 1}`, footGeo, matPot);
    foot.position.set(Math.cos(ang) * L.rBase * 0.78, L.saucerInnerY + L.footH * 0.45, Math.sin(ang) * L.rBase * 0.78);
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const potGeo = makeLatheProfile([
    [0, L.potBaseY],
    [L.rBase * 0.92, L.potBaseY],
    [L.rBase, L.potBaseY + 0.05 * S],
    [L.rBelly * 0.94, L.potBaseY + L.potH * 0.30],
    [L.rBelly, L.waistY],
    [L.rBelly * 0.98, L.potTopY - 0.24 * S],
    [L.rNeck, L.potTopY - 0.15 * S],
    [L.rRim, L.potTopY - 0.12 * S],
    [L.rRim * 1.02, L.potTopY - 0.04 * S],
    [L.rRim * 0.96, L.potTopY],
    [L.rRimInner, L.potTopY - 0.015 * S],
    [L.rRimInner * 0.95, L.soilY - 0.09 * S],
    [0, L.soilY - 0.09 * S]
  ], segLathe);
  const potMesh = markNamedPart(makeMesh('pot_body', potGeo, matPot));
  animGroup.add(potMesh);
  potGeo.dispose();

  const waistBandGeo = makeLatheProfile([
    [0, L.waistY - 0.055 * S],
    [L.rBelly + 0.018 * S, L.waistY - 0.055 * S],
    [L.rBelly + 0.028 * S, L.waistY - 0.025 * S],
    [L.rBelly + 0.028 * S, L.waistY + 0.025 * S],
    [L.rBelly + 0.018 * S, L.waistY + 0.055 * S],
    [0, L.waistY + 0.055 * S]
  ], segLathe);
  const waistBand = markNamedPart(makeMesh('pot_waist_band', waistBandGeo, matTrim));
  animGroup.add(waistBand);
  waistBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI * 2) / 8 + Math.PI / 8;
    const rivet = makeMesh(`pot_waist_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(ang) * (L.rBelly + 0.026 * S), L.waistY, Math.sin(ang) * (L.rBelly + 0.026 * S));
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.16 * S, 0.16 * S, 0.018 * S, 2, 2.5));
  const ringGeo = new THREE.TorusGeometry(0.088 * S, 0.020 * S, 8, 16);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const plate = makeMesh(`pot_handle_plate_${tag}`, plateGeo, matBrass);
    plate.position.set(sgn * (L.rBelly - 0.005 * S), L.handleY, 0);
    animGroup.add(plate);

    const ring = markNamedPart(makeMesh(`pot_handle_ring_${tag}`, ringGeo, matBrass));
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sgn * (L.rBelly + 0.048 * S), L.handleY - 0.03 * S, 0);
    animGroup.add(ring);
  }
  plateGeo.dispose();
  ringGeo.dispose();

  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.32 * S, 0.065 * S, 0.036 * S, 2, 2.4));
  const frontPlaque = markNamedPart(makeMesh('pot_front_plaque', frontPlaqueGeo, matTrim));
  frontPlaque.position.set(0, L.waistY + 0.01 * S, L.rBelly + 0.015 * S);
  animGroup.add(frontPlaque);

  const backSealGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.20 * S, 0.055 * S, 0.028 * S, 2, 2.4));
  const backSeal = makeMesh('pot_back_seal', backSealGeo, matTrim);
  backSeal.position.set(0, L.waistY + 0.01 * S, -(L.rBelly + 0.012 * S));
  animGroup.add(backSeal);
  frontPlaqueGeo.dispose();
  backSealGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_pot_botanical_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
      bgColor: pal.trim,
      primaryColor: pal.brass,
      accentColor: pal.petal
    });
  }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16, clipCircle: true });
  mountSurfaceDecal('pot_front_crest_decal', frontPlaque, matCrestDecal, [0.22 * S, 0.22 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const soilGeo = makeSmoothBlob(L.rSoil, {
    wSeg: 14, hSeg: 10, amp: 0.05, freq: 2.8, scaleX: 1.0, scaleY: 0.22, scaleZ: 1.0, seed: 11
  });
  const soilMesh = markNamedPart(makeMesh('pot_soil_bed', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const pebbleGeo = makeSmoothBlob(0.068 * S, {
    wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.5, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.95, seed: 23
  });
  const pebbleCoords = [
    [-0.36, 0.26, 0.95], [0.34, 0.30, 0.85], [-0.22, 0.42, 0.72],
    [0.42, -0.14, 0.90], [-0.40, -0.22, 0.78], [0.16, 0.40, 0.68]
  ];
  for (const [idx, [px, pz, pScale]] of pebbleCoords.entries()) {
    const pebble = makeMesh(`pot_pebble_${idx + 1}`, pebbleGeo, matPebble);
    pebble.position.set(px * S, L.soilY + 0.045 * S, pz * S);
    pebble.scale.setScalar(pScale);
    pebble.rotation.set((rand() - 0.5) * 0.25, idx * 1.15, (rand() - 0.5) * 0.25);
    animGroup.add(pebble);
  }
  pebbleGeo.dispose();

  const tagStake = makeMesh('pot_garden_marker_stake', makeRoundedBox(0.045 * S, 0.24 * S, 0.018 * S, 0.006 * S, 1, 2.5), matWood);
  tagStake.position.set(0.38 * S, L.soilY + 0.09 * S, 0.22 * S);
  tagStake.rotation.set(0.14, -0.35, -0.12);
  animGroup.add(tagStake);

  const tagBoard = markNamedPart(makeMesh('pot_garden_marker_head', makeRoundedBox(0.16 * S, 0.10 * S, 0.022 * S, 0.010 * S, 1, 2.5), matWood));
  tagBoard.position.set(0.40 * S, L.soilY + 0.20 * S, 0.24 * S);
  tagBoard.rotation.set(0.14, -0.35, -0.12);
  animGroup.add(tagBoard);

  for (let i = 0; i < 6; i++) {
    const az = (i * Math.PI * 2) / 6 + 0.28 + (rand() - 0.5) * 0.14;
    const reach = (0.74 + (i % 2) * 0.14) * S;
    const archY = (0.34 + (i % 3) * 0.07) * S;
    const tipDrop = (0.04 - (i % 2) * 0.08) * S;
    const cx = Math.cos(az);
    const sz = Math.sin(az);
    const leafPts = [
      [cx * 0.12 * S, L.soilY - 0.02 * S, sz * 0.12 * S],
      [cx * reach * 0.42, L.soilY + archY * 0.82, sz * reach * 0.42],
      [cx * reach * 0.78, L.soilY + archY, sz * reach * 0.78],
      [cx * reach, L.soilY + archY * 0.48 + tipDrop, sz * reach]
    ];
    const leafGeo = makeTaperedTube(
      leafPts,
      [0.032 * S, 0.135 * S, 0.165 * S, 0.024 * S],
      lodSeg(12, 8),
      lodSeg(8, 6),
      { profile: 'ribbon', aspect: 0.24, normalHint: [0, 1, 0], capEnds: true }
    );
    const leafMesh = markNamedPart(makeMesh(`pot_leaf_${i + 1}`, leafGeo, i % 2 === 0 ? matLeaf : matStem));
    animGroup.add(leafMesh);
    leafGeo.dispose();
  }

  const bloomConfigs = [
    { x: -0.06, z: 0.05, h: 1.02, leanX: -0.10, leanZ: 0.18, tiltX: 0.42, yaw: 0.18, rScale: 1.00 },
    { x: 0.24, z: 0.14, h: 0.76, leanX: 0.34, leanZ: 0.28, tiltX: 0.54, yaw: -0.62, rScale: 0.78 },
    { x: -0.26, z: -0.06, h: 0.84, leanX: -0.36, leanZ: 0.10, tiltX: 0.48, yaw: 0.82, rScale: 0.82 },
    { x: 0.18, z: -0.22, h: 0.68, leanX: 0.28, leanZ: -0.28, tiltX: 0.50, yaw: -2.20, rScale: 0.70 },
    { x: -0.14, z: 0.26, h: 0.62, leanX: -0.20, leanZ: 0.38, tiltX: 0.58, yaw: 0.45, rScale: 0.66 }
  ];

  const outerPetalGeo = makeSmoothBlob(0.145 * S, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 0.78, scaleY: 0.30, scaleZ: 1.48, seed: 31
  });
  const innerPetalGeo = makeSmoothBlob(0.105 * S, {
    wSeg: 8, hSeg: 6, amp: 0.05, freq: 2.4, scaleX: 0.74, scaleY: 0.32, scaleZ: 1.32, seed: 47
  });
  const stamenGeo = makeSmoothBlob(0.095 * S, {
    wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.2, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 59
  });
  const calyxGeo = makeLatheProfile([
    [0, -0.04 * S],
    [0.055 * S, -0.04 * S],
    [0.125 * S, 0.03 * S],
    [0.105 * S, 0.065 * S],
    [0, 0.045 * S]
  ], lodSeg(12, 8));

  for (let b = 0; b < bloomCount; b++) {
    const cfg = bloomConfigs[b];
    const topX = cfg.leanX * S;
    const topY = L.soilY + cfg.h * S;
    const topZ = cfg.leanZ * S;
    const stemPts = [
      [cfg.x * S, L.soilY - 0.05 * S, cfg.z * S],
      [(cfg.x * 0.65 + cfg.leanX * 0.35) * S, L.soilY + cfg.h * 0.36 * S, (cfg.z * 0.65 + cfg.leanZ * 0.35) * S],
      [(cfg.x * 0.25 + cfg.leanX * 0.75) * S, L.soilY + cfg.h * 0.72 * S, (cfg.z * 0.25 + cfg.leanZ * 0.75) * S],
      [topX, topY, topZ]
    ];
    const stemGeo = makeTaperedTube(
      stemPts,
      [0.052 * S * cfg.rScale, 0.044 * S * cfg.rScale, 0.038 * S * cfg.rScale, 0.034 * S * cfg.rScale],
      lodSeg(12, 8),
      lodSeg(8, 6),
      { profile: 'round', capEnds: true }
    );
    const stemMesh = markNamedPart(makeMesh(`flower_stem_${b + 1}`, stemGeo, matStem));
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const headGroup = makeGroup(`flower_bloom_${b + 1}`);
    headGroup.position.set(topX, topY, topZ);
    headGroup.rotation.set(cfg.tiltX, cfg.yaw, 0);
    headGroup.scale.setScalar(cfg.rScale);
    animGroup.add(headGroup);

    const calyx = makeMesh(`flower_calyx_${b + 1}`, calyxGeo, matLeaf);
    headGroup.add(calyx);

    for (let p = 0; p < 6; p++) {
      const pAng = (p * Math.PI * 2) / 6;
      const petal = makeMesh(`flower_${b + 1}_petal_out_${p + 1}`, outerPetalGeo, matPetal);
      petal.position.set(Math.sin(pAng) * 0.165 * S, 0.048 * S, Math.cos(pAng) * 0.165 * S);
      petal.rotation.set(-0.24, pAng, 0);
      headGroup.add(petal);
    }

    for (let p = 0; p < 5; p++) {
      const pAng = (p * Math.PI * 2) / 5 + Math.PI / 5;
      const petal = makeMesh(`flower_${b + 1}_petal_in_${p + 1}`, innerPetalGeo, matPetalInner);
      petal.position.set(Math.sin(pAng) * 0.105 * S, 0.088 * S, Math.cos(pAng) * 0.105 * S);
      petal.rotation.set(-0.50, pAng, 0);
      headGroup.add(petal);
    }

    const stamen = markNamedPart(makeMesh(`flower_stamen_${b + 1}`, stamenGeo, matGlow, false));
    stamen.position.set(0, 0.092 * S, 0);
    headGroup.add(stamen);
  }
  outerPetalGeo.dispose();
  innerPetalGeo.dispose();
  stamenGeo.dispose();
  calyxGeo.dispose();

  if (hasTrellisAndVines) {
    const trZ = -0.34 * S;
    const trHalfW = 0.42 * S;
    const archPts = [
      [-trHalfW, L.soilY - 0.06 * S, trZ],
      [-trHalfW, L.soilY + 0.72 * S, trZ],
      [-trHalfW * 0.76, L.trellisTopY - 0.12 * S, trZ],
      [0, L.trellisTopY, trZ],
      [trHalfW * 0.76, L.trellisTopY - 0.12 * S, trZ],
      [trHalfW, L.soilY + 0.72 * S, trZ],
      [trHalfW, L.soilY - 0.06 * S, trZ]
    ];
    const archGeo = makeTaperedTube(archPts, 0.032 * S, lodSeg(20, 14), lodSeg(8, 6), { profile: 'round', capEnds: true });
    const trellisArch = markNamedPart(makeMesh('pot_trellis_arch', archGeo, matWood));
    animGroup.add(trellisArch);
    archGeo.dispose();

    const rungHeights = [L.soilY + 0.34 * S, L.soilY + 0.68 * S, L.trellisTopY - 0.24 * S];
    const rungHalfWidths = [trHalfW, trHalfW, trHalfW * 0.80];
    for (let r = 0; r < rungHeights.length; r++) {
      makeStrutBetween(
        `pot_trellis_rung_${r + 1}`,
        [-rungHalfWidths[r], rungHeights[r], trZ],
        [rungHalfWidths[r], rungHeights[r], trZ],
        0.020 * S,
        matWood,
        { parent: animGroup, embed: 0.018 * S }
      );
    }

    const vinePts = [
      [-trHalfW + 0.03 * S, L.soilY - 0.02 * S, trZ + 0.03 * S],
      [-trHalfW - 0.04 * S, L.soilY + 0.36 * S, trZ + 0.04 * S],
      [-trHalfW + 0.04 * S, L.soilY + 0.74 * S, trZ - 0.03 * S],
      [-trHalfW * 0.45, L.trellisTopY - 0.06 * S, trZ + 0.04 * S],
      [trHalfW * 0.35, L.trellisTopY - 0.05 * S, trZ + 0.03 * S]
    ];
    const vineGeo = makeTaperedTube(vinePts, [0.022 * S, 0.018 * S, 0.016 * S, 0.014 * S, 0.010 * S], lodSeg(16, 10), 6, { capEnds: true });
    const vineMesh = markNamedPart(makeMesh('pot_trellis_vine', vineGeo, matStem));
    animGroup.add(vineMesh);
    vineGeo.dispose();

    const puffGeo = makeSmoothBlob(0.11 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.15, scaleY: 0.88, scaleZ: 0.85, seed: 73
    });
    const puffCoords = [
      [-trHalfW - 0.03 * S, L.soilY + 0.46 * S, trZ + 0.04 * S],
      [-trHalfW + 0.02 * S, L.soilY + 0.84 * S, trZ + 0.03 * S],
      [-trHalfW * 0.40, L.trellisTopY - 0.02 * S, trZ + 0.04 * S],
      [trHalfW * 0.28, L.trellisTopY - 0.03 * S, trZ + 0.04 * S]
    ];
    for (const [idx, [vx, vy, vz]] of puffCoords.entries()) {
      const puff = makeMesh(`pot_vine_leaf_puff_${idx + 1}`, puffGeo, matLeaf);
      puff.position.set(vx, vy, vz);
      puff.rotation.set(0.2 * idx, 0.8 * idx, 0.15 * idx);
      animGroup.add(puff);
    }
    puffGeo.dispose();

    const lanternX = trHalfW * 0.56;
    const lanternTopY = L.trellisTopY - 0.11 * S;
    const lanternY = lanternTopY - 0.24 * S;
    makeStrutBetween(
      'pot_lantern_chain',
      [lanternX, lanternTopY + 0.02 * S, trZ],
      [lanternX, lanternY + 0.07 * S, trZ + 0.04 * S],
      0.010 * S,
      matBrass,
      { parent: animGroup, embed: 0.015 * S }
    );
    const lanternCapGeo = makeLatheProfile([
      [0, 0.045 * S],
      [0.068 * S, 0.045 * S],
      [0.042 * S, 0.085 * S],
      [0, 0.095 * S]
    ], lodSeg(12, 8));
    const lanternCap = makeMesh('pot_dew_lantern_cap', lanternCapGeo, matBrass);
    lanternCap.position.set(lanternX, lanternY, trZ + 0.04 * S);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternOrbGeo = makeSmoothBlob(0.056 * S, {
      wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.92, scaleY: 1.15, scaleZ: 0.92, seed: 89
    });
    const lanternOrb = markNamedPart(makeMesh('pot_dew_lantern_orb', lanternOrbGeo, matGlow, false));
    lanternOrb.position.set(lanternX, lanternY, trZ + 0.04 * S);
    animGroup.add(lanternOrb);
    lanternOrbGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, 0, L.rSaucer + 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tile_center', animGroup, [0, L.soilY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.heroTopY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_giant_flower_pot',
    type: 'box',
    parentNode: animGroup,
    layer: 'foliage'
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