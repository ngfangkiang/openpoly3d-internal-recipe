// Asset: vision_scryer_bloom | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: #11 interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized arcane vision blossom with hinged crown petals, mossy runestone plinth, and pulsing scrying core.

export const meta = {
  id: 'vision_scryer_bloom',
  name: 'Vision Scryer Bloom',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'vision_reveal', 'customizable_colorway'],
  sceneTags: ['moba', 'fantasy', 'jungle', 'vision', 'plant', 'bloom', 'trigger', 'arcane'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the calyx bowl for vision spores, arcane pickups, or status VFX',
    top_stack: 'Outer crown of the primary rear bloom petal for hovering quest markers or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_cyan',
      options: ['arcane_cyan', 'solar_oracle', 'void_lotus']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stemHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.55,
      max: 1.10,
      step: 0.05
    },
    hasVisionSpores: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Arcane Scryer Bloom',
      values: { colorway: 'arcane_cyan', accentColor: '', stemHeight: 0.78, hasVisionSpores: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Dormant Sapling Bud',
      values: { colorway: 'arcane_cyan', accentColor: '', stemHeight: 0.55, hasVisionSpores: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Solar Oracle',
      values: { colorway: 'solar_oracle', accentColor: '', stemHeight: 1.08, hasVisionSpores: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Nocturne Void Lotus',
      values: { colorway: 'void_lotus', accentColor: '#00E5FF', stemHeight: 0.85, hasVisionSpores: true, openAmount: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Stripped Bloom',
      values: { colorway: 'solar_oracle', accentColor: '#FF9E2C', stemHeight: 0.95, hasVisionSpores: false, openAmount: 0.55, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'healing_honeyfruit_vine',
    'blast_cone_pod',
    'arcane_vision_ward',
    'runic_shrine_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeCurvedPatch, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, inferSpatialPropRoleProfile,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_cyan', 'solar_oracle', 'void_lotus'], 'arcane_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stemHeight = clamp(options.stemHeight, 0.55, 1.10, 0.78);
  const hasVisionSpores = options.hasVisionSpores !== undefined ? Boolean(options.hasVisionSpores) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, stemHeight, hasVisionSpores, openAmount, nightMode, scale: scaleVal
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
    arcane_cyan: {
      stone: '#6D7784',
      moss: '#487A4E',
      stem: '#3B6E52',
      leaf: '#4E8F5B',
      petal: '#2E68C8',
      petalDark: '#23447A',
      brass: '#D4A24C',
      core: '#00E5FF',
      lens: '#8FD3F4'
    },
    solar_oracle: {
      stone: '#7E766B',
      moss: '#5C7F44',
      stem: '#526B3A',
      leaf: '#689348',
      petal: '#D97B29',
      petalDark: '#7A421E',
      brass: '#E2B455',
      core: '#FF9E2C',
      lens: '#FFE09E'
    },
    void_lotus: {
      stone: '#525768',
      moss: '#3E5E59',
      stem: '#3A4A5E',
      leaf: '#475F7A',
      petal: '#7B3FA0',
      petalDark: '#3E2359',
      brass: '#C9A062',
      core: '#FF3B6B',
      lens: '#F29CC2'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_cyan;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const plinthW = 0.64 * S;
  const plinthD = 0.64 * S;
  const plinthH = 0.088 * S;
  const rimH = 0.048 * S;
  const rRimOuter = 0.248 * S;
  const rimTopY = plinthH + rimH - 0.008 * S;
  const rMound = 0.168 * S;
  const stemSpan = stemHeight * 0.62 * S;
  const calyxBaseY = rimTopY + stemSpan;
  const calyxH = 0.145 * S;
  const calyxTopY = calyxBaseY + calyxH;
  const rCollar = 0.086 * S;
  const rCalyx = 0.162 * S;
  const petalW = 0.195 * S;
  const petalH = 0.295 * S;
  const petalThick = 0.022 * S;
  const rCore = 0.068 * S;
  const rLens = 0.086 * S;
  const coreY = calyxTopY + 0.072 * S;

  const L = strictLayout({
    S, plinthW, plinthD, plinthH, rimH, rRimOuter, rimTopY, rMound,
    stemSpan, calyxBaseY, calyxH, calyxTopY, rCollar, rCalyx,
    petalW, petalH, petalThick, rCore, rLens, coreY, hasVisionSpores
  });

  const matStone = makeMat('mat_scryer_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matMoss = makeMat('mat_scryer_moss', 'organic_skin', {
    color: pal.moss, roughness: 0.84, metalness: 0.01, microKind: 'bark'
  });
  const matStem = makeMat('mat_scryer_stem', 'wood_natural', {
    color: pal.stem, roughness: 0.72, metalness: 0.02, microKind: 'bark'
  });
  const matLeaf = makeMat('mat_scryer_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPetal = makeMat('mat_scryer_petal', 'primary_surface', {
    color: pal.petal, roughness: 0.44, metalness: 0.05, surfaceFinish: 'satin'
  });
  const matSepal = makeMat('mat_scryer_sepal', 'secondary_trim', {
    color: pal.petalDark, roughness: 0.56, metalness: 0.04
  });
  const matBrass = makeMat('mat_scryer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCore = makeMat('mat_scryer_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.14,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.26,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matVein = makeMat('mat_scryer_vein', 'emissive_core', {
    color: coreHex, roughness: 0.22, metalness: 0.10,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.05 : 0.16,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.16,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });
  const matLens = makeMat('mat_scryer_lens', 'glass_clear', {
    color: pal.lens, roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });

  registerMaterialEffect(matCore, {
    pulseHz: 0.85,
    pulseAmpRange: [0.78, 1.32]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_cyan;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_scryer_stone) matByName.mat_scryer_stone.color.set(p.stone);
    if (matByName.mat_scryer_moss) matByName.mat_scryer_moss.color.set(p.moss);
    if (matByName.mat_scryer_stem) matByName.mat_scryer_stem.color.set(p.stem);
    if (matByName.mat_scryer_leaf) matByName.mat_scryer_leaf.color.set(p.leaf);
    if (matByName.mat_scryer_petal) matByName.mat_scryer_petal.color.set(p.petal);
    if (matByName.mat_scryer_sepal) matByName.mat_scryer_sepal.color.set(p.petalDark);
    if (matByName.mat_scryer_brass) matByName.mat_scryer_brass.color.set(p.brass);
    if (matByName.mat_scryer_lens) matByName.mat_scryer_lens.color.set(p.lens);
    if (matByName.mat_scryer_core) {
      matByName.mat_scryer_core.color.set(cHex);
      setDayEmissive(matByName.mat_scryer_core, cHex, 0.26);
      setNightEmissive(matByName.mat_scryer_core, cHex, 1.45);
    }
    if (matByName.mat_scryer_vein) {
      matByName.mat_scryer_vein.color.set(cHex);
      setDayEmissive(matByName.mat_scryer_vein, cHex, 0.16);
      setNightEmissive(matByName.mat_scryer_vein, cHex, 1.05);
    }
  });

  // 1. Grounded Runestone Plinth, Stepped Rim & Moss Mound
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW, L.plinthH, L.plinthD, 0.042 * S,
    { segments: 2, smoothness: roleProfile.smoothness || 2.35, taper: 0.90 }
  ));
  const plinthMesh = markNamedPart(makeMesh('scryer_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rRimOuter, 0],
    [L.rRimOuter * 0.98, L.rimH * 0.65],
    [L.rRimOuter * 0.92, L.rimH],
    [0, L.rimH]
  ], 16));
  const rimMesh = markNamedPart(makeMesh('scryer_plinth_rim', rimGeo, matStone));
  rimMesh.position.set(0, L.plinthH - 0.008 * S, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_scryer_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.37, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.37, cy + Math.sin(a) * h * 0.37);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.44, cy + Math.sin(a) * h * 0.44);
      ctx2d.stroke();
    }
  }, {
    size: 256, clipCircle: true, roughness: 0.36, metalness: 0.18,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.12,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  mountSurfaceDecal('scryer_plinth_rune_decal', rimMesh, matRuneDecal, [L.rRimOuter * 1.68, L.rRimOuter * 1.68], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const moundGeo = makeSmoothBlob(L.rMound, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 2.8, scaleX: 1.05, scaleY: 0.44, scaleZ: 1.02, seed: 11
  });
  const moundMesh = markNamedPart(makeMesh('scryer_moss_mound', moundGeo, matMoss));
  moundMesh.position.set(0, L.rimTopY + 0.022 * S, 0);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  // Flared Organic Roots Anchored Into Plinth
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + 0.38 + (rand() - 0.5) * 0.14;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const rootPts = [
      [ca * 0.045 * S, L.rimTopY + 0.048 * S, sa * 0.045 * S],
      [ca * 0.155 * S, L.rimTopY + 0.032 * S, sa * 0.155 * S],
      [ca * 0.235 * S, L.plinthH + 0.012 * S, sa * 0.235 * S],
      [ca * 0.268 * S, L.plinthH - 0.012 * S, sa * 0.268 * S]
    ];
    const rootGeo = makeTaperedTube(rootPts, [0.034 * S, 0.028 * S, 0.021 * S, 0.014 * S], 10, 8);
    const rootMesh = makeMesh(`scryer_root_${i + 1}`, rootGeo, matStem);
    animGroup.add(rootMesh);
    rootGeo.dispose();
  }

  // Asymmetric Mossy Pebbles Clamped Inside Plinth Footprint
  const pebbleSpecs = [
    { name: 'scryer_pebble_1', x: -0.215 * S, z: 0.175 * S, r: 0.046 * S, sy: 0.65, ry: 0.5 },
    { name: 'scryer_pebble_2', x: 0.205 * S, z: -0.185 * S, r: 0.038 * S, sy: 0.72, ry: 1.9 }
  ];
  for (const ps of pebbleSpecs) {
    const pGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(ps.r, 0)));
    const pMesh = makeMesh(ps.name, pGeo, matStone);
    pMesh.scale.set(1.12, ps.sy, 0.94);
    pMesh.position.set(ps.x, L.plinthH + ps.r * ps.sy * 0.42, ps.z);
    pMesh.rotation.set((rand() - 0.5) * 0.06, ps.ry, (rand() - 0.5) * 0.06);
    animGroup.add(pMesh);
    pGeo.dispose();
  }

  // 2. Curved Botanical Stem, Asymmetric Leaves & Bronze Calyx Collar
  const stemPts = [
    [0, L.rimTopY + 0.008 * S, 0],
    [-0.022 * S, L.rimTopY + L.stemSpan * 0.33, -0.026 * S],
    [0.016 * S, L.rimTopY + L.stemSpan * 0.68, 0.014 * S],
    [0, L.calyxBaseY + 0.026 * S, 0]
  ];
  const stemGeo = makeTaperedTube(stemPts, [0.066 * S, 0.052 * S, 0.044 * S, 0.056 * S], 14, 10);
  const stemMesh = markNamedPart(makeMesh('scryer_stem', stemGeo, matStem));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const leafGeo = makeCurvedPatch(0.145 * S, 0.245 * S, 0.016 * S, 1.45, 2.2, { segX: 6, segY: 8, oval: 0.95 });
  const leafVeinGeo = makeTaperedTube(
    [[0, -0.105 * S, -0.006 * S], [0, 0.0, -0.014 * S], [0, 0.095 * S, -0.004 * S]],
    [0.009 * S, 0.007 * S, 0.003 * S], 6, 6
  );

  const leafConfigs = [
    { tag: 'l', pos: [0.024 * S, L.rimTopY + L.stemSpan * 0.46, 0.012 * S], rot: [0.68, 0.62, -0.78], sc: 1.04 },
    { tag: 'r', pos: [-0.022 * S, L.rimTopY + L.stemSpan * 0.64, -0.016 * S], rot: [-0.62, -2.35, 0.72], sc: 0.88 }
  ];
  for (const lc of leafConfigs) {
    const leafPivot = new THREE.Group();
    leafPivot.name = `scryer_leaf_grp_${lc.tag}`;
    leafPivot.position.set(lc.pos[0], lc.pos[1], lc.pos[2]);
    leafPivot.rotation.set(lc.rot[0], lc.rot[1], lc.rot[2]);
    const leafMesh = markNamedPart(makeMesh(`scryer_leaf_${lc.tag}`, leafGeo, matLeaf));
    leafMesh.position.set(0, 0.105 * S * lc.sc, 0);
    leafMesh.scale.setScalar(lc.sc);
    leafPivot.add(leafMesh);
    const veinMesh = makeMesh(`scryer_leaf_vein_${lc.tag}`, leafVeinGeo, matVein, false);
    veinMesh.position.set(0, 0.105 * S * lc.sc, 0);
    veinMesh.scale.setScalar(lc.sc);
    leafPivot.add(veinMesh);
    animGroup.add(leafPivot);
  }
  leafGeo.dispose();
  leafVeinGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S],
    [L.rCollar * 0.74, -0.028 * S],
    [L.rCollar, -0.008 * S],
    [L.rCollar * 0.96, 0.022 * S],
    [L.rCollar * 0.82, 0.034 * S],
    [0, 0.034 * S]
  ], 14));
  const collarMesh = markNamedPart(makeMesh('scryer_calyx_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.calyxBaseY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rivet = makeMesh(`scryer_collar_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(a) * (L.rCollar - 0.003 * S), L.calyxBaseY + 0.006 * S, Math.sin(a) * (L.rCollar - 0.003 * S));
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 3. Sculpted Calyx Bowl & Outer Sepals
  const calyxGeo = makeLatheProfile([
    [0, 0],
    [L.rCollar * 0.82, 0],
    [L.rCalyx * 0.84, L.calyxH * 0.42],
    [L.rCalyx, L.calyxH * 0.88],
    [L.rCalyx * 0.94, L.calyxH],
    [L.rCalyx * 0.72, L.calyxH * 0.86],
    [L.rCalyx * 0.52, L.calyxH * 0.45],
    [0, L.calyxH * 0.36]
  ], 16);
  const calyxMesh = markNamedPart(makeMesh('scryer_calyx_cup', calyxGeo, matSepal));
  calyxMesh.position.set(0, L.calyxBaseY + 0.012 * S, 0);
  animGroup.add(calyxMesh);
  calyxGeo.dispose();

  const sepalGeo = makeCurvedPatch(0.115 * S, 0.165 * S, 0.016 * S, 1.35, 1.8, { segX: 5, segY: 6, oval: 0.92 });
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const sepalWrap = new THREE.Group();
    sepalWrap.name = `scryer_sepal_grp_${i + 1}`;
    sepalWrap.position.set(Math.cos(a) * L.rCalyx * 0.76, L.calyxTopY - 0.036 * S, Math.sin(a) * L.rCalyx * 0.76);
    sepalWrap.rotation.y = Math.atan2(Math.cos(a), Math.sin(a));
    const sepalMesh = makeMesh(`scryer_sepal_${i + 1}`, sepalGeo, matSepal);
    sepalMesh.position.set(0, 0.068 * S, 0.012 * S);
    sepalMesh.rotation.x = 0.52;
    sepalWrap.add(sepalMesh);
    animGroup.add(sepalWrap);
  }
  sepalGeo.dispose();

  // 4. Articulated Blooming Petals (Zeroed Hinge Pivots + Offset Groups)
  const petalGeo = makeCurvedPatch(L.petalW, L.petalH, L.petalThick, 1.65, 1.95, { segX: 6, segY: 8, oval: 0.96 });
  const petalVeinGeo = makeTaperedTube(
    [[0, -L.petalH * 0.42, -0.012 * S], [0, 0, -0.022 * S], [0, L.petalH * 0.38, -0.008 * S]],
    [0.011 * S, 0.009 * S, 0.004 * S], 8, 6
  );

  // Mandatory hinge_mechanism lid_pivot at upper-rear calyx rim (Z <= baseCenter.z, opens -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.calyxTopY - 0.014 * S, -L.rCalyx * 0.74], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.22, 0, 0] });
  const rearPetalWrap = new THREE.Group();
  rearPetalWrap.rotation.set(0.24, Math.PI, 0);
  const rearPetal = markNamedPart(makeMesh('scryer_petal_rear', petalGeo, matPetal));
  rearPetal.position.set(0, L.petalH * 0.46, 0);
  rearPetalWrap.add(rearPetal);
  const rearVein = makeMesh('scryer_petal_rear_vein', petalVeinGeo, matVein, false);
  rearVein.position.set(0, L.petalH * 0.46, 0);
  rearPetalWrap.add(rearVein);
  lidOffset.add(rearPetalWrap);

  // Front Lip Petal Hinge (+Z, opens +X)
  const petalFrontPivot = markNamedPart(mountPivotAtLocal('petal_front_pivot', animGroup, [0, L.calyxTopY - 0.014 * S, L.rCalyx * 0.74], {
    role: 'petal_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 88] },
    defaultOpenRatio: openAmount
  }));
  const frontOffset = makeOffsetGroup(petalFrontPivot, 'petal_front_offset', { rot: [openAmount * 1.15, 0, 0] });
  const frontPetalWrap = new THREE.Group();
  frontPetalWrap.rotation.set(-0.22, 0, 0);
  const frontPetal = markNamedPart(makeMesh('scryer_petal_front', petalGeo, matPetal));
  frontPetal.position.set(0, L.petalH * 0.44, 0);
  frontPetal.scale.set(0.92, 0.92, 0.92);
  frontPetalWrap.add(frontPetal);
  const frontVein = makeMesh('scryer_petal_front_vein', petalVeinGeo, matVein, false);
  frontVein.position.set(0, L.petalH * 0.44, 0);
  frontVein.scale.set(0.92, 0.92, 0.92);
  frontPetalWrap.add(frontVein);
  frontOffset.add(frontPetalWrap);

  // Left & Right Blooming Petals (+/-X, open -Z / +Z)
  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const pPivot = markNamedPart(mountPivotAtLocal(`petal_${side}_pivot`, animGroup, [sgn * L.rCalyx * 0.74, L.calyxTopY - 0.014 * S, 0], {
      role: 'petal_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: side === 'l' ? [-88, 0] : [0, 88] },
      defaultOpenRatio: openAmount
    }));
    const pOffset = makeOffsetGroup(pPivot, `petal_${side}_offset`, { rot: [0, 0, -sgn * openAmount * 1.12] });
    const pWrap = new THREE.Group();
    pWrap.rotation.set(0, sgn * Math.PI * 0.5, sgn * 0.22);
    const pMesh = markNamedPart(makeMesh(`scryer_petal_${side}`, petalGeo, matPetal));
    pMesh.position.set(0, L.petalH * 0.45, 0);
    pMesh.scale.set(0.95, 0.95, 0.95);
    pWrap.add(pMesh);
    const vMesh = makeMesh(`scryer_petal_${side}_vein`, petalVeinGeo, matVein, false);
    vMesh.position.set(0, L.petalH * 0.45, 0);
    vMesh.scale.set(0.95, 0.95, 0.95);
    pWrap.add(vMesh);
    pOffset.add(pWrap);
  }
  petalGeo.dispose();
  petalVeinGeo.dispose();

  // 5. Pulsing Arcane Scrying Core & Optional Orbiting Vision Spores
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.9 }
  }));

  const coreOrbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
  const coreOrb = markNamedPart(makeMesh('scryer_eye_core', coreOrbGeo, matCore, false));
  coreOrb.scale.set(0.92, 1.16, 0.92);
  corePivot.add(coreOrb);
  coreOrbGeo.dispose();

  const lensGeo = new THREE.SphereGeometry(L.rLens, 16, 12);
  const lensMesh = markNamedPart(makeMesh('scryer_eye_lens', lensGeo, matLens, false));
  corePivot.add(lensMesh);
  lensGeo.dispose();

  const sightRingGeo = new THREE.TorusGeometry(L.rLens * 1.16, 0.0085 * S, 8, 22);
  const sightRing = markNamedPart(makeMesh('scryer_eye_ring', sightRingGeo, matBrass, false));
  sightRing.rotation.x = Math.PI * 0.5;
  corePivot.add(sightRing);
  sightRingGeo.dispose();

  if (L.hasVisionSpores) {
    const astroGeo = new THREE.TorusGeometry(L.rLens * 1.46, 0.006 * S, 8, 24);
    const astroRing = markNamedPart(makeMesh('scryer_astrolabe_ring', astroGeo, matBrass, false));
    astroRing.rotation.set(0.62, 0.35, 0.25);
    astroRing.userData.allowFloat = true;
    corePivot.add(astroRing);
    astroGeo.dispose();

    const sporeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    const sporeSpots = [
      [0.145 * S, 0.095 * S, 0.065 * S],
      [-0.135 * S, 0.135 * S, -0.055 * S],
      [0.055 * S, 0.168 * S, -0.115 * S],
      [-0.075 * S, 0.065 * S, 0.135 * S]
    ];
    for (let i = 0; i < sporeSpots.length; i++) {
      const sp = makeMesh(`scryer_spore_${i + 1}`, sporeGeo, matCore, false);
      sp.position.set(sporeSpots[i][0], sporeSpots[i][1], sporeSpots[i][2]);
      sp.rotation.set(0.4 * i, 0.9 * i, 0.3 * i);
      sp.userData.allowFloat = true;
      corePivot.add(sp);
    }
    sporeGeo.dispose();

    const budStemGeo = makeTaperedTube([[0, 0, 0], [0, 0.065 * S, 0]], [0.014 * S, 0.009 * S], 6, 6);
    const budTipGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    const budLocations = [
      { id: 1, x: 0.125 * S, z: 0.115 * S, rx: 0.18, rz: -0.22 },
      { id: 2, x: -0.118 * S, z: -0.105 * S, rx: -0.16, rz: 0.20 }
    ];
    for (const bl of budLocations) {
      const budGrp = new THREE.Group();
      budGrp.name = `scryer_dew_bud_grp_${bl.id}`;
      budGrp.position.set(bl.x, L.rimTopY + 0.012 * S, bl.z);
      budGrp.rotation.set(bl.rx, 0, bl.rz);
      const bStem = makeMesh(`scryer_dew_bud_stem_${bl.id}`, budStemGeo, matStem);
      budGrp.add(bStem);
      const bTip = makeMesh(`scryer_dew_bud_tip_${bl.id}`, budTipGeo, matVein, false);
      bTip.position.set(0, 0.068 * S, 0);
      budGrp.add(bTip);
      animGroup.add(budGrp);
    }
    budStemGeo.dispose();
    budTipGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.coreY, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.petalH * 0.92, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthMesh, rimMesh, moundMesh], {
    name: 'col_scryer_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([calyxMesh, coreOrb, lensMesh], {
    name: 'col_scryer_bloom',
    type: 'sphere',
    parentNode: animGroup,
    pad: 0.04 * S,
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