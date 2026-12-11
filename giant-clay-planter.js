// Asset: giant_clay_planter | Pack: nature | OpenPoly3D V1.0 Recipe
// Monumental stylized terracotta courtyard planter with sculpted relief bands, succulent bed, branching olive tree, and optional night lantern.

export const meta = {
  id: 'giant_clay_planter',
  name: 'Giant Clay Planter',
  pack: 'nature',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'courtyard_foliage', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['planter', 'clay', 'terracotta', 'garden', 'courtyard', 'tree', 'nature', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front courtyard approach point aligned with the glazed medallion',
    top_stack: 'Center of the soil basin for placing alternate plants, statues, or VFX',
    roof_mount: 'Upper crown anchor for status VFX or perched small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tuscan_terracotta',
      options: ['tuscan_terracotta', 'celadon_glaze', 'sandstone_ochre']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.95,
      max: 1.55,
      step: 0.05
    },
    hasOrnamentalTree: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGardenLantern: {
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
      label: 'Tuscan Olive Planter',
      values: { colorway: 'tuscan_terracotta', accentColor: '', potWidth: 1.25, hasOrnamentalTree: true, hasGardenLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Succulent Urn',
      values: { colorway: 'sandstone_ochre', accentColor: '', potWidth: 0.95, hasOrnamentalTree: false, hasGardenLantern: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Celadon Courtyard Urn',
      values: { colorway: 'celadon_glaze', accentColor: '', potWidth: 1.55, hasOrnamentalTree: true, hasGardenLantern: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Lantern Lit Garden Urn',
      values: { colorway: 'tuscan_terracotta', accentColor: '#FF9E2C', potWidth: 1.25, hasOrnamentalTree: true, hasGardenLantern: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Lantern Herb Basin',
      values: { colorway: 'celadon_glaze', accentColor: '#00E5FF', potWidth: 1.40, hasOrnamentalTree: false, hasGardenLantern: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'terracotta_garden_bench',
    'courtyard_stone_fountain',
    'potted_citrus_sapling',
    'wrought_iron_garden_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
    makeTaperedTube, makeStrutBetween, makeBranchingTree,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tuscan_terracotta', 'celadon_glaze', 'sandstone_ochre'], 'tuscan_terracotta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potWidth = clamp(options.potWidth, 0.95, 1.55, 1.25);
  const hasOrnamentalTree = options.hasOrnamentalTree !== undefined ? Boolean(options.hasOrnamentalTree) : true;
  const hasGardenLantern = options.hasGardenLantern !== undefined ? Boolean(options.hasGardenLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, potWidth, hasOrnamentalTree, hasGardenLantern, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    tuscan_terracotta: {
      clay: '#C86D46',
      glaze: '#A64D2E',
      stone: '#8C8982',
      soil: '#4A3425',
      bark: '#6E4C32',
      foliageDark: '#3B7A44',
      foliageLight: '#63A854',
      hardware: '#C99642',
      glow: '#FF9E2C'
    },
    celadon_glaze: {
      clay: '#79A396',
      glaze: '#4F7B70',
      stone: '#7E858C',
      soil: '#443326',
      bark: '#63452E',
      foliageDark: '#2E6F48',
      foliageLight: '#58A866',
      hardware: '#D4A24C',
      glow: '#00E5FF'
    },
    sandstone_ochre: {
      clay: '#D4A36A',
      glaze: '#B27C44',
      stone: '#9C8F7C',
      soil: '#523B2A',
      bark: '#755336',
      foliageDark: '#4D8242',
      foliageLight: '#7CB358',
      hardware: '#464D57',
      glow: '#FFAE38'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tuscan_terracotta;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rBelly = potWidth * 0.5 * S;
  const rBase = rBelly * 0.68;
  const rNeck = rBelly * 0.84;
  const rRim = rBelly * 0.96;
  const rInner = rRim * 0.78;
  const plinthH = 0.11 * S;
  const footH = 0.075 * S;
  const potBaseY = plinthH + footH - 0.015 * S;
  const potH = 1.02 * S;
  const rimTopY = potBaseY + potH;
  const soilY = rimTopY - 0.10 * S;
  const trunkH = 1.05 * S;

  const L = strictLayout({
    S,
    rBelly,
    rBase,
    rNeck,
    rRim,
    rInner,
    plinthW: rBase * 2.55,
    plinthH,
    footH,
    potBaseY,
    potH,
    rimTopY,
    soilY,
    trunkH,
    hasOrnamentalTree,
    hasGardenLantern
  });

  const matClay = makeMat('mat_planter_clay', 'primary_surface', {
    color: pal.clay, roughness: 0.84, metalness: 0.02, microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matGlaze = makeMat('mat_planter_glaze', 'secondary_trim', {
    color: pal.glaze, roughness: 0.44, metalness: 0.06
  });
  const matStone = makeMat('mat_planter_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matSoil = makeMat('mat_planter_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.92, metalness: 0.0, aoBottom: 0.52
  });
  const matBark = makeMat('mat_planter_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark'
  });
  const matFoliageDark = makeMat('mat_planter_foliage_dark', 'primary_surface', {
    color: pal.foliageDark, roughness: 0.62, metalness: 0.02
  });
  const matFoliageLight = makeMat('mat_planter_foliage_light', 'primary_surface', {
    color: pal.foliageLight, roughness: 0.56, metalness: 0.02
  });
  const matHardware = makeMat('mat_planter_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlow = makeMat('mat_planter_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tuscan_terracotta;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_planter_clay) matByName.mat_planter_clay.color.set(p.clay);
    if (matByName.mat_planter_glaze) matByName.mat_planter_glaze.color.set(p.glaze);
    if (matByName.mat_planter_stone) matByName.mat_planter_stone.color.set(p.stone);
    if (matByName.mat_planter_soil) matByName.mat_planter_soil.color.set(p.soil);
    if (matByName.mat_planter_bark) matByName.mat_planter_bark.color.set(p.bark);
    if (matByName.mat_planter_foliage_dark) matByName.mat_planter_foliage_dark.color.set(p.foliageDark);
    if (matByName.mat_planter_foliage_light) matByName.mat_planter_foliage_light.color.set(p.foliageLight);
    if (matByName.mat_planter_hardware) matByName.mat_planter_hardware.color.set(p.hardware);
    if (matByName.mat_planter_glow) {
      matByName.mat_planter_glow.color.set(g);
      setDayEmissive(matByName.mat_planter_glow, g, 0.20);
      setNightEmissive(matByName.mat_planter_glow, g, 1.45);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.036 * S, 2, 2.45));
  const plinthMesh = markNamedPart(makeMesh('planter_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.footH + 0.02 * S, 0.16 * S, 0.025 * S, 2, 2.4, 0.88));
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const rFoot = L.rBase * 0.84;
    const foot = makeMesh(`planter_foot_${i + 1}`, footGeo, matClay);
    foot.position.set(Math.cos(ang) * rFoot, L.plinthH + L.footH * 0.45, Math.sin(ang) * rFoot);
    foot.rotation.y = -ang + Math.PI * 0.25;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const saucerPts = [
    [0, 0],
    [L.rBase * 0.94, 0],
    [L.rBase * 1.06, 0.035 * S],
    [L.rBase * 1.09, 0.068 * S],
    [L.rBase * 1.02, 0.072 * S],
    [L.rBase * 0.92, 0.028 * S],
    [0, 0.028 * S]
  ];
  const saucerGeo = makeLatheProfile(saucerPts, lodSeg(24, 16), null, 35);
  const saucerMesh = markNamedPart(makeMesh('planter_drainage_saucer', saucerGeo, matGlaze));
  saucerMesh.position.set(0, L.plinthH - 0.008 * S, 0);
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  const potPts = [
    [0, 0],
    [L.rBase * 0.92, 0],
    [L.rBase * 0.98, L.potH * 0.08],
    [L.rBase * 0.94, L.potH * 0.15],
    [L.rBelly * 0.96, L.potH * 0.36],
    [L.rBelly * 1.02, L.potH * 0.56],
    [L.rBelly * 0.98, L.potH * 0.72],
    [L.rNeck, L.potH * 0.84],
    [L.rRim * 0.97, L.potH * 0.91],
    [L.rRim, L.potH * 0.96],
    [L.rRim * 0.94, L.potH],
    [L.rInner * 1.04, L.potH],
    [L.rInner, L.potH * 0.94],
    [L.rInner * 0.95, L.potH * 0.72],
    [0, L.potH * 0.72]
  ];
  const potGeo = makeLatheProfile(potPts, lodSeg(28, 18), null, 42);
  const potMesh = markNamedPart(makeMesh('planter_clay_vessel', potGeo, matClay));
  potMesh.position.set(0, L.potBaseY, 0);
  animGroup.add(potMesh);
  potGeo.dispose();

  const rimBandGeo = new THREE.TorusGeometry(L.rRim * 0.975, 0.042 * S, 10, lodSeg(28, 18));
  const rimBand = markNamedPart(makeMesh('planter_rolled_rim', rimBandGeo, matGlaze));
  rimBand.rotation.x = Math.PI * 0.5;
  rimBand.position.set(0, L.potBaseY + L.potH * 0.95, 0);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const upperCordGeo = new THREE.TorusGeometry(L.rNeck * 1.015, 0.026 * S, 8, lodSeg(26, 16));
  const upperCord = makeMesh('planter_cordon_upper', upperCordGeo, matGlaze);
  upperCord.rotation.x = Math.PI * 0.5;
  upperCord.position.set(0, L.potBaseY + L.potH * 0.82, 0);
  animGroup.add(upperCord);
  upperCordGeo.dispose();

  const lowerCordGeo = new THREE.TorusGeometry(L.rBelly * 0.955, 0.022 * S, 8, lodSeg(26, 16));
  const lowerCord = makeMesh('planter_cordon_lower', lowerCordGeo, matGlaze);
  lowerCord.rotation.x = Math.PI * 0.5;
  lowerCord.position.set(0, L.potBaseY + L.potH * 0.34, 0);
  animGroup.add(lowerCord);
  lowerCordGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 0.85, scaleZ: 0.65 }));
  const bossY = L.potBaseY + L.potH * 0.75;
  const rBossOrbit = L.rBelly * 0.965;
  for (let b = 0; b < 8; b++) {
    const ang = (b / 8) * Math.PI * 2 + Math.PI / 8;
    const boss = makeMesh(`planter_shoulder_boss_${b + 1}`, bossGeo, matHardware);
    boss.position.set(Math.sin(ang) * rBossOrbit, bossY, Math.cos(ang) * rBossOrbit);
    boss.rotation.y = ang;
    animGroup.add(boss);
  }
  bossGeo.dispose();

  const mountCapGeo = new THREE.CylinderGeometry(0.056 * S, 0.068 * S, 0.036 * S, 10);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const handlePts = [
      [sgn * (L.rBelly * 0.90), L.potBaseY + L.potH * 0.72, 0],
      [sgn * (L.rBelly * 1.15), L.potBaseY + L.potH * 0.68, 0],
      [sgn * (L.rBelly * 1.17), L.potBaseY + L.potH * 0.55, 0],
      [sgn * (L.rBelly * 1.10), L.potBaseY + L.potH * 0.44, 0],
      [sgn * (L.rBelly * 0.92), L.potBaseY + L.potH * 0.42, 0]
    ];
    const hGeo = makeTaperedTube(handlePts, [0.038 * S, 0.044 * S, 0.040 * S, 0.042 * S, 0.038 * S], 14, 10, { profile: 'round' });
    const handleMesh = markNamedPart(makeMesh(`planter_handle_${tag}`, hGeo, matGlaze));
    animGroup.add(handleMesh);
    hGeo.dispose();

    for (const [mi, my, rMul] of [[1, L.potBaseY + L.potH * 0.72, 0.965], [2, L.potBaseY + L.potH * 0.42, 0.975]]) {
      const cap = makeMesh(`planter_handle_mount_${tag}_${mi}`, mountCapGeo, matHardware);
      cap.position.set(sgn * (L.rBelly * rMul), my, 0);
      cap.rotation.z = -sgn * Math.PI * 0.5;
      animGroup.add(cap);
    }
  }
  mountCapGeo.dispose();

  const rMedallion = 0.145 * S;
  const medGeo = new THREE.CylinderGeometry(rMedallion, rMedallion * 1.08, 0.048 * S, 18);
  const medMesh = markNamedPart(makeMesh('planter_front_medallion', medGeo, matGlaze));
  medMesh.rotation.x = Math.PI * 0.5;
  medMesh.position.set(0, L.potBaseY + L.potH * 0.56, L.rBelly * 1.01);
  animGroup.add(medMesh);
  medGeo.dispose();

  const matBotanicalDecal = makeCanvasDecal('mat_planter_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C99642';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 12, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3B7A44';
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(a) * r * 0.36, cy + Math.sin(a) * r * 0.36);
      ctx2d.rotate(a);
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, r * 0.24, r * 0.10, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }
    ctx2d.fillStyle = '#C86D46';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.15, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('planter_medallion_decal', medMesh, matBotanicalDecal, [rMedallion * 1.76, rMedallion * 1.76], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const soilGeo = makeSmoothBlob(L.rInner * 0.99, {
    wSeg: 18, hSeg: 10, amp: 0.055, freq: 3.2, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
  });
  const soilMesh = markNamedPart(makeMesh('planter_soil_mound', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const pebbleGeo = makeSmoothBlob(0.058 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.95, seed: 23 });
  for (let p = 0; p < 6; p++) {
    const ang = (p / 6) * Math.PI * 2 + 0.35;
    const dist = L.rInner * (0.46 + (p % 2) * 0.20);
    const peb = makeMesh(`planter_pebble_${p + 1}`, pebbleGeo, matStone);
    peb.position.set(Math.cos(ang) * dist, L.soilY + 0.055 * S, Math.sin(ang) * dist);
    peb.rotation.set((rand() - 0.5) * 0.22, ang, (rand() - 0.5) * 0.22);
    peb.scale.setScalar(0.85 + (p % 3) * 0.18);
    animGroup.add(peb);
  }
  pebbleGeo.dispose();

  const succGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.8, scaleX: 1.12, scaleY: 0.68, scaleZ: 1.12, seed: 31 });
  const succRingCount = L.hasOrnamentalTree ? 6 : 8;
  for (let c = 0; c < succRingCount; c++) {
    const ang = (c / succRingCount) * Math.PI * 2 + 0.15;
    const dist = L.hasOrnamentalTree ? L.rInner * 0.60 : L.rInner * (c % 2 === 0 ? 0.58 : 0.28);
    const succMat = c % 2 === 0 ? matFoliageLight : matFoliageDark;
    const succ = makeMesh(`planter_succulent_${c + 1}`, succGeo, succMat);
    succ.position.set(Math.cos(ang) * dist, L.soilY + 0.10 * S, Math.sin(ang) * dist);
    succ.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
    succ.scale.setScalar(L.hasOrnamentalTree ? (0.85 + (c % 3) * 0.15) : (1.15 + (c % 2) * 0.28));
    animGroup.add(succ);
  }
  succGeo.dispose();

  let topCrownY = L.rimTopY + 0.26 * S;

  if (L.hasOrnamentalTree) {
    const tree = makeBranchingTree('planter_olive_trunk', matBark, {
      trunkHeight: L.trunkH,
      baseRadius: 0.115 * S,
      rootFlare: 1.65,
      branchCount: 4,
      subBranches: 1,
      lean: 0.08,
      seed: 19
    });
    tree.group.position.set(0.02 * S, L.soilY + 0.02 * S, -0.02 * S);
    markNamedPart(tree.group);
    animGroup.add(tree.group);

    const puffSpecs = [
      [1, 0.04, 1.18, 0.02, 0.44, 1.18, 0.78, 1.12, matFoliageLight],
      [2, -0.34, 0.98, 0.16, 0.34, 1.15, 0.76, 1.05, matFoliageDark],
      [3, 0.36, 1.02, -0.14, 0.36, 1.12, 0.80, 1.08, matFoliageDark],
      [4, 0.08, 0.94, 0.32, 0.31, 1.08, 0.74, 1.05, matFoliageLight],
      [5, -0.14, 1.00, -0.30, 0.32, 1.10, 0.76, 1.08, matFoliageLight]
    ];
    for (const [pi, px, py, pz, rPuff, sx, sy, sz, pMat] of puffSpecs) {
      const puffGeo = makeSmoothBlob(rPuff * S, {
        wSeg: 14, hSeg: 10, amp: 0.10, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 40 + pi
      });
      const puff = markNamedPart(makeMesh(`planter_canopy_puff_${pi}`, puffGeo, pMat));
      puff.position.set(px * S, L.soilY + py * S, pz * S);
      animGroup.add(puff);
      puffGeo.dispose();
    }

    const blossomGeo = new THREE.SphereGeometry(0.034 * S, 8, 6);
    for (const [bi, bx, by, bz] of [
      [1, 0.24, 1.24, 0.26],
      [2, -0.28, 1.06, 0.28],
      [3, 0.38, 1.06, -0.02],
      [4, -0.06, 1.28, -0.24]
    ]) {
      const blossom = makeMesh(`planter_blossom_${bi}`, blossomGeo, matGlow, false);
      blossom.position.set(bx * S, L.soilY + by * S, bz * S);
      animGroup.add(blossom);
    }
    blossomGeo.dispose();

    const vinePts = [
      [L.rInner * 0.55, L.soilY + 0.08 * S, L.rInner * 0.35],
      [L.rRim * 0.96, L.rimTopY + 0.05 * S, L.rRim * 0.42],
      [L.rRim * 1.05, L.rimTopY - 0.14 * S, L.rRim * 0.46],
      [L.rBelly * 1.04, L.potBaseY + L.potH * 0.68, L.rBelly * 0.44],
      [L.rBelly * 1.02, L.potBaseY + L.potH * 0.48, L.rBelly * 0.40]
    ];
    const vineGeo = makeTaperedTube(vinePts, [0.026 * S, 0.024 * S, 0.022 * S, 0.018 * S, 0.010 * S], 14, 8);
    const vineMesh = markNamedPart(makeMesh('planter_trailing_vine', vineGeo, matFoliageDark));
    animGroup.add(vineMesh);
    vineGeo.dispose();

    const leafGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.35, seed: 55 });
    for (let li = 1; li < vinePts.length; li++) {
      const [vx, vy, vz] = vinePts[li];
      const leaf = makeMesh(`planter_vine_leaf_${li}`, leafGeo, matFoliageLight);
      leaf.position.set(vx + 0.02 * S, vy, vz + 0.02 * S);
      leaf.rotation.set(0.35, li * 0.65, -0.25);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    topCrownY = L.soilY + 1.54 * S;
  } else {
    const centerSuccGeo = makeSmoothBlob(0.24 * S, { wSeg: 14, hSeg: 10, amp: 0.14, freq: 3.4, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.15, seed: 61 });
    const centerSucc = markNamedPart(makeMesh('planter_center_agave', centerSuccGeo, matFoliageDark));
    centerSucc.position.set(0, L.soilY + 0.18 * S, 0);
    animGroup.add(centerSucc);
    centerSuccGeo.dispose();
    topCrownY = L.soilY + 0.42 * S;
  }

  if (L.hasGardenLantern) {
    const stakeX = -L.rInner * 0.64;
    const stakeZ = L.rInner * 0.42;
    const hookTopY = L.rimTopY + 0.62 * S;
    const lanternX = stakeX - 0.16 * S;
    const lanternZ = stakeZ + 0.14 * S;
    const lanternY = hookTopY - 0.16 * S;

    const hookPts = [
      [stakeX, L.soilY - 0.04 * S, stakeZ],
      [stakeX, L.rimTopY + 0.25 * S, stakeZ],
      [stakeX - 0.02 * S, hookTopY, stakeZ + 0.02 * S],
      [lanternX, hookTopY + 0.04 * S, lanternZ],
      [lanternX, hookTopY - 0.06 * S, lanternZ]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.015 * S, 16, 8);
    const hookMesh = markNamedPart(makeMesh('planter_lantern_hook', hookGeo, matHardware));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.088 * S, 0.024 * S], [0.042 * S, 0.072 * S], [0, 0.082 * S]
    ], 12));
    const lanternCap = makeMesh('planter_lantern_cap', capGeo, matHardware);
    lanternCap.position.set(lanternX, lanternY + 0.055 * S, lanternZ);
    animGroup.add(lanternCap);
    capGeo.dispose();

    const coreGeo = new THREE.CylinderGeometry(0.055 * S, 0.046 * S, 0.115 * S, 10);
    const lanternCore = markNamedPart(makeMesh('planter_lantern_core', coreGeo, matGlow, false));
    lanternCore.position.set(lanternX, lanternY, lanternZ);
    animGroup.add(lanternCore);
    coreGeo.dispose();

    const baseCapGeo = new THREE.CylinderGeometry(0.062 * S, 0.048 * S, 0.028 * S, 10);
    const lanternBase = makeMesh('planter_lantern_base', baseCapGeo, matHardware);
    lanternBase.position.set(lanternX, lanternY - 0.068 * S, lanternZ);
    animGroup.add(lanternBase);
    baseCapGeo.dispose();

    makeStrutBetween('planter_lantern_chain', [lanternX, hookTopY - 0.05 * S, lanternZ], [lanternX, lanternY + 0.13 * S, lanternZ], 0.008 * S, matHardware, {
      parent: animGroup, embed: 0.015 * S
    });
  }

  addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthW * 0.5 + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.soilY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, topCrownY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_planter_main',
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