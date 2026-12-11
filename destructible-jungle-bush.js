// Asset: destructible_jungle_bush | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Style: vinyl_chibi
// Features: Split-canopy destructible pivots, tropical fronds, chopped stump core & bioluminescent buds

export const meta = {
  id: 'destructible_jungle_bush',
  name: 'Destructible Jungle Bush',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_prop', 'loot_source', 'night_bioluminescence'],
  sceneTags: ['jungle', 'bush', 'destructible', 'foliage', 'tropical', 'debris', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Hidden stump hollow inside the bush for loot drops or glowing collectibles',
    top_stack: 'Crown anchor atop the foliage canopy for birds, butterflies, or quest markers',
    slot_1: 'Front-base debris anchor for slash impact VFX or scattered leaf particles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_canopy',
      options: ['emerald_canopy', 'sunlit_hibiscus', 'twilight_spore']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bushWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    hasFlowersAndBerries: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    damageSplit: {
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
      label: 'Emerald Jungle Bush',
      values: { colorway: 'emerald_canopy', accentColor: '', bushWidth: 1.05, hasFlowersAndBerries: true, damageSplit: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Jungle Shrub',
      values: { colorway: 'emerald_canopy', accentColor: '', bushWidth: 0.80, hasFlowersAndBerries: false, damageSplit: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Lush Hibiscus Thicket',
      values: { colorway: 'sunlit_hibiscus', accentColor: '', bushWidth: 1.35, hasFlowersAndBerries: true, damageSplit: 0.0, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Sliced Bioluminescent Bush',
      values: { colorway: 'twilight_spore', accentColor: '#00E5FF', bushWidth: 1.10, hasFlowersAndBerries: true, damageSplit: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Shattered Bare Thicket',
      values: { colorway: 'sunlit_hibiscus', accentColor: '#FF9E2C', bushWidth: 1.20, hasFlowersAndBerries: false, damageSplit: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'jungle_loot_crate',
    'mossy_ruin_urn',
    'tropical_fern_cluster',
    'ancient_vine_totem'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_canopy', 'sunlit_hibiscus', 'twilight_spore'], 'emerald_canopy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bushWidth = clamp(options.bushWidth, 0.80, 1.35, 1.05);
  const hasFlowersAndBerries = options.hasFlowersAndBerries !== undefined ? Boolean(options.hasFlowersAndBerries) : true;
  const damageSplit = clamp(options.damageSplit, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bushWidth, hasFlowersAndBerries, damageSplit, nightMode, scale: S
  });

  inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    emerald_canopy: {
      soil: '#5E4632', bark: '#6E4726', heartwood: '#C89B62', stone: '#737D7A',
      leafMain: '#3F9A44', leafBright: '#67C24E', leafDark: '#236937',
      flower: '#FF5A6E', berry: '#FF8A2B', glow: '#FFCE45'
    },
    sunlit_hibiscus: {
      soil: '#664B34', bark: '#784E2C', heartwood: '#D6AA6E', stone: '#7E847C',
      leafMain: '#4EA640', leafBright: '#82CF4F', leafDark: '#2C7234',
      flower: '#FF3B6B', berry: '#FFAE2B', glow: '#FF9E2C'
    },
    twilight_spore: {
      soil: '#463A48', bark: '#523C42', heartwood: '#A98A74', stone: '#616A78',
      leafMain: '#287D6A', leafBright: '#3EAB8E', leafDark: '#194F4E',
      flower: '#D65AFF', berry: '#3FD8FF', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_canopy;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rPlinth = bushWidth * 0.44 * S;
  const plinthH = 0.11 * S;
  const rStump = bushWidth * 0.16 * S;
  const stumpH = 0.30 * S;
  const rPuff = bushWidth * 0.28 * S;
  const splitSpread = damageSplit * 0.18 * S;
  const splitTilt = damageSplit * 0.46;
  const canopyTopLocalY = 0.56 * S;
  const L = strictLayout({
    S, bushWidth: bushWidth * S, rPlinth, plinthH, rStump, stumpH, rPuff,
    splitSpread, splitTilt, canopyTopLocalY
  });

  const matSoil = makeMat('mat_bush_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.0, aoMode: 'warm', aoBottom: 0.55, aoTop: 1.0
  });
  const matBark = makeMat('mat_bush_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.82, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
  });
  const matStone = makeMat('mat_bush_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, aoMode: 'cool'
  });
  const matLeafMain = makeMat('mat_bush_leaf_main', 'primary_surface', {
    color: pal.leafMain, roughness: 0.56, metalness: 0.02, aoMode: 'warm', aoBottom: 0.54, aoTop: 1.06
  });
  const matLeafBright = makeMat('mat_bush_leaf_bright', 'secondary_trim', {
    color: pal.leafBright, roughness: 0.48, metalness: 0.03, aoMode: 'warm', aoBottom: 0.62, aoTop: 1.08
  });
  const matLeafDark = makeMat('mat_bush_leaf_dark', 'primary_surface', {
    color: pal.leafDark, roughness: 0.64, metalness: 0.02, aoMode: 'warm', aoBottom: 0.48, aoTop: 0.98
  });
  const matFlower = makeMat('mat_bush_flower', 'cloth_accent', {
    color: pal.flower, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
  });
  const matBerry = makeMat('mat_bush_berry', 'organic_skin', {
    color: pal.berry, roughness: 0.16, metalness: 0.08, clearcoat: 0.6, clearcoatRoughness: 0.14
  });
  const matGlow = makeMat('mat_bush_core_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.38 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_canopy;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bush_soil) matByName.mat_bush_soil.color.set(p.soil);
    if (matByName.mat_bush_bark) matByName.mat_bush_bark.color.set(p.bark);
    if (matByName.mat_bush_stone) matByName.mat_bush_stone.color.set(p.stone);
    if (matByName.mat_bush_leaf_main) matByName.mat_bush_leaf_main.color.set(p.leafMain);
    if (matByName.mat_bush_leaf_bright) matByName.mat_bush_leaf_bright.color.set(p.leafBright);
    if (matByName.mat_bush_leaf_dark) matByName.mat_bush_leaf_dark.color.set(p.leafDark);
    if (matByName.mat_bush_flower) matByName.mat_bush_flower.color.set(p.flower);
    if (matByName.mat_bush_berry) matByName.mat_bush_berry.color.set(p.berry);
    if (matByName.mat_bush_core_glow) {
      matByName.mat_bush_core_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bush_core_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_bush_core_glow, gHex, 1.38);
    }
  });

  const moundGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.94, 0],
    [L.rPlinth, L.plinthH * 0.28],
    [L.rPlinth * 0.88, L.plinthH * 0.72],
    [L.rPlinth * 0.56, L.plinthH * 0.96],
    [0, L.plinthH]
  ], 18, [1.06, 1.0, 0.96]);
  const moundMesh = markNamedPart(makeMesh('bush_earth_mound', moundGeo, matSoil));
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const stumpGeo = makeLatheProfile([
    [0, 0.02 * S],
    [L.rStump * 1.48, 0.02 * S],
    [L.rStump * 1.18, L.stumpH * 0.34],
    [L.rStump * 0.94, L.stumpH * 0.74],
    [L.rStump * 1.02, L.stumpH * 0.96],
    [L.rStump * 0.86, L.stumpH],
    [0, L.stumpH]
  ], 14);
  const stumpMesh = markNamedPart(makeMesh('bush_stump_core', stumpGeo, matBark));
  stumpMesh.position.set(0, L.plinthH * 0.45, 0);
  animGroup.add(stumpMesh);
  stumpGeo.dispose();

  const matCutRing = makeCanvasDecal('mat_bush_stump_rings', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const maxR = w * 0.46;
    ctx2d.fillStyle = pal.heartwood;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, maxR, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#8F5E30';
    ctx2d.lineWidth = 4;
    for (const frac of [0.86, 0.68, 0.48, 0.28]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, maxR * frac, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#5C381A';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - maxR * 0.62, cy - maxR * 0.24);
    ctx2d.lineTo(cx + maxR * 0.58, cy + maxR * 0.30);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.02, clipCircle: true });
  mountSurfaceDecal('bush_stump_cut_ring', stumpMesh, matCutRing, [L.rStump * 1.56, L.rStump * 1.56], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rootAngles = [0.35, 1.92, 3.45, 5.05];
  for (const [ri, ang] of rootAngles.entries()) {
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const rootLen = L.rPlinth * (0.76 + (ri % 2) * 0.10);
    const rootPts = [
      [ca * L.rStump * 0.55, L.plinthH * 0.65 + L.stumpH * 0.32, sa * L.rStump * 0.55],
      [ca * rootLen * 0.58, L.plinthH * 0.92 + 0.04 * S, sa * rootLen * 0.58],
      [ca * rootLen, L.plinthH * 0.28, sa * rootLen]
    ];
    const rootGeo = makeTaperedTube(rootPts, [0.052 * S, 0.036 * S, 0.018 * S], 8, 6);
    const rootMesh = makeMesh(`bush_root_${ri + 1}`, rootGeo, matBark);
    animGroup.add(rootMesh);
    rootGeo.dispose();
  }

  const stoneBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085 * S, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.25, scaleY: 0.68, scaleZ: 0.95, seed: 11
  })));
  for (const [si, sx, sz, sc, ry] of [
    [1, L.rPlinth * 0.62, L.rPlinth * 0.36, 1.0, 0.4],
    [2, -L.rPlinth * 0.56, L.rPlinth * 0.44, 0.82, 1.8],
    [3, L.rPlinth * 0.14, -L.rPlinth * 0.64, 0.92, 2.7]
  ]) {
    const stone = makeMesh(`bush_stone_${si}`, stoneBaseGeo, matStone);
    stone.position.set(sx, L.plinthH * 0.68, sz);
    stone.scale.setScalar(sc);
    stone.rotation.set((rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.08);
    animGroup.add(stone);
  }
  stoneBaseGeo.dispose();

  const rCore = 0.058 * S;
  const hiddenCore = markNamedPart(makeMesh(
    'bush_hidden_core',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCore, 0))),
    matGlow,
    false
  ));
  hiddenCore.position.set(0, L.plinthH * 0.45 + L.stumpH + rCore * 0.72, 0);
  hiddenCore.rotation.set(0.22, 0.65, 0.14);
  animGroup.add(hiddenCore);

  const frondShapePts = [
    [0, 0],
    [-0.075 * S, 0.08 * S],
    [-0.125 * S, 0.21 * S],
    [-0.085 * S, 0.26 * S],
    [-0.115 * S, 0.34 * S],
    [-0.055 * S, 0.44 * S],
    [0, 0.50 * S],
    [0.055 * S, 0.44 * S],
    [0.115 * S, 0.34 * S],
    [0.085 * S, 0.26 * S],
    [0.125 * S, 0.21 * S],
    [0.075 * S, 0.08 * S]
  ];
  const frondGeo = makeBeveledExtrude(frondShapePts, 0.026 * S, 0.009 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  });

  const petalGeo = makeSmoothBlob(0.044 * S, {
    wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.78, scaleY: 0.28, scaleZ: 1.38, seed: 5
  });
  const stamenGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
  const rBerry = 0.032 * S;
  const berryGeo = new THREE.SphereGeometry(rBerry, 8, 6);

  const crownBaseY = L.plinthH * 0.45 + L.stumpH * 0.78;
  const clusters = [
    {
      tag: 'l',
      pivotPos: [0.11 * S, crownBaseY, 0.08 * S],
      offsetPos: [L.splitSpread * 0.95, damageSplit * 0.04 * S, L.splitSpread * 0.45],
      offsetRot: [L.splitTilt * 0.42, 0, -L.splitTilt * 0.92],
      puffMainPos: [0.16 * S, 0.20 * S, 0.12 * S],
      puffTopPos: [0.06 * S, 0.38 * S, 0.04 * S],
      puffScale: [1.14, 0.88, 1.06],
      seed: 19,
      fronds: [
        { pos: [0.22 * S, 0.16 * S, 0.20 * S], rot: [1.12, 0.62, -0.24], sc: 0.95, mat: matLeafBright },
        { pos: [0.28 * S, 0.24 * S, 0.02 * S], rot: [0.96, 1.48, -0.18], sc: 1.02, mat: matLeafMain },
        { pos: [0.06 * S, 0.34 * S, 0.18 * S], rot: [0.78, 0.18, -0.12], sc: 0.86, mat: matLeafBright }
      ],
      flowerPos: [0.24 * S, 0.36 * S, 0.22 * S],
      flowerRot: [0.58, 0.55, -0.22],
      berryAnchor: [0.12 * S, 0.18 * S, 0.28 * S]
    },
    {
      tag: 'r',
      pivotPos: [-0.11 * S, crownBaseY, 0.09 * S],
      offsetPos: [-L.splitSpread * 0.95, damageSplit * 0.04 * S, L.splitSpread * 0.48],
      offsetRot: [L.splitTilt * 0.46, 0, L.splitTilt * 0.90],
      puffMainPos: [-0.16 * S, 0.19 * S, 0.11 * S],
      puffTopPos: [-0.05 * S, 0.35 * S, 0.05 * S],
      puffScale: [1.08, 0.84, 1.04],
      seed: 37,
      fronds: [
        { pos: [-0.22 * S, 0.15 * S, 0.18 * S], rot: [1.08, -0.68, 0.22], sc: 0.98, mat: matLeafBright },
        { pos: [-0.28 * S, 0.22 * S, -0.02 * S], rot: [0.94, -1.52, 0.16], sc: 0.94, mat: matLeafDark },
        { pos: [-0.08 * S, 0.33 * S, 0.16 * S], rot: [0.72, -0.22, 0.10], sc: 0.84, mat: matLeafMain }
      ],
      flowerPos: [-0.22 * S, 0.33 * S, 0.21 * S],
      flowerRot: [0.54, -0.58, 0.24],
      berryAnchor: [-0.22 * S, 0.17 * S, 0.18 * S]
    },
    {
      tag: 'back',
      pivotPos: [0, crownBaseY, -0.11 * S],
      offsetPos: [0, damageSplit * 0.05 * S, -L.splitSpread * 1.05],
      offsetRot: [-L.splitTilt * 0.95, 0, 0],
      puffMainPos: [0, 0.23 * S, -0.14 * S],
      puffTopPos: [0.02 * S, 0.41 * S, -0.05 * S],
      puffScale: [1.22, 0.92, 1.02],
      seed: 53,
      fronds: [
        { pos: [0.16 * S, 0.20 * S, -0.22 * S], rot: [1.06, 2.52, -0.16], sc: 0.96, mat: matLeafMain },
        { pos: [-0.18 * S, 0.20 * S, -0.22 * S], rot: [1.04, -2.48, 0.18], sc: 0.98, mat: matLeafDark },
        { pos: [0.02 * S, 0.42 * S, -0.06 * S], rot: [0.52, 3.05, 0.06], sc: 0.90, mat: matLeafBright }
      ],
      flowerPos: [0.05 * S, 0.44 * S, -0.20 * S],
      flowerRot: [-0.62, 0.18, -0.14],
      berryAnchor: null
    }
  ];

  let canopyBackOffset = null;
  for (const c of clusters) {
    const cPivot = markNamedPart(mountPivotAtLocal(`canopy_${c.tag}_pivot`, animGroup, c.pivotPos, {
      role: 'destructible_fragment',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-55, 55], z: [-55, 55] },
      defaultOpenRatio: damageSplit
    }));
    const cOffset = makeOffsetGroup(cPivot, `canopy_${c.tag}_offset`, { rot: c.offsetRot, pos: c.offsetPos });
    if (c.tag === 'back') canopyBackOffset = cOffset;

    const stemGeo = makeTaperedTube([
      [0, -0.03 * S, 0],
      [c.puffMainPos[0] * 0.55, c.puffMainPos[1] * 0.58, c.puffMainPos[2] * 0.55],
      [c.puffMainPos[0] * 0.92, c.puffMainPos[1] * 0.96, c.puffMainPos[2] * 0.92]
    ], [0.044 * S, 0.032 * S, 0.022 * S], 6, 6);
    cOffset.add(makeMesh(`canopy_${c.tag}_stem`, stemGeo, matBark));
    stemGeo.dispose();

    const puffMainGeo = makeSmoothBlob(L.rPuff, {
      wSeg: 12, hSeg: 9, amp: 0.12, freq: 2.8,
      scaleX: c.puffScale[0], scaleY: c.puffScale[1], scaleZ: c.puffScale[2], seed: c.seed
    });
    const puffMain = markNamedPart(makeMesh(`canopy_${c.tag}_puff_main`, puffMainGeo, matLeafMain));
    puffMain.position.set(...c.puffMainPos);
    cOffset.add(puffMain);
    puffMainGeo.dispose();

    const puffTopGeo = makeSmoothBlob(L.rPuff * 0.74, {
      wSeg: 10, hSeg: 8, amp: 0.11, freq: 3.1,
      scaleX: 1.08, scaleY: 0.82, scaleZ: 1.04, seed: c.seed + 7
    });
    const puffTop = makeMesh(`canopy_${c.tag}_puff_top`, puffTopGeo, matLeafBright);
    puffTop.position.set(...c.puffTopPos);
    cOffset.add(puffTop);
    puffTopGeo.dispose();

    for (const [fi, f] of c.fronds.entries()) {
      const frond = makeMesh(`canopy_${c.tag}_frond_${fi + 1}`, frondGeo, f.mat);
      frond.position.set(...f.pos);
      frond.rotation.set(...f.rot);
      frond.scale.setScalar(f.sc);
      cOffset.add(frond);
    }

    if (c.tag === 'l') {
      const vinePts = [
        [0.08 * S, 0.06 * S, 0.08 * S],
        [0.24 * S, 0.14 * S, 0.24 * S],
        [0.34 * S, 0.30 * S, 0.18 * S],
        [0.26 * S, 0.44 * S, 0.06 * S],
        [0.14 * S, 0.48 * S, 0.14 * S]
      ];
      const vineGeo = makeTaperedTube(vinePts, [0.022 * S, 0.018 * S, 0.015 * S, 0.012 * S, 0.008 * S], 12, 6);
      cOffset.add(markNamedPart(makeMesh('bush_hero_vine_curl', vineGeo, matLeafDark)));
      vineGeo.dispose();
    }

    if (hasFlowersAndBerries) {
      const flowerGroup = new THREE.Group();
      flowerGroup.name = `bush_flower_${c.tag}`;
      flowerGroup.position.set(...c.flowerPos);
      flowerGroup.rotation.set(...c.flowerRot);
      for (let pi = 0; pi < 5; pi++) {
        const pang = (pi / 5) * Math.PI * 2;
        const petal = makeMesh(`bush_flower_${c.tag}_petal_${pi + 1}`, petalGeo, matFlower);
        petal.position.set(Math.sin(pang) * 0.048 * S, 0.008 * S, Math.cos(pang) * 0.048 * S);
        petal.rotation.set(-0.24, pang, 0);
        flowerGroup.add(petal);
      }
      const stamen = makeMesh(`bush_flower_${c.tag}_stamen`, stamenGeo, matGlow, false);
      stamen.position.set(0, 0.022 * S, 0);
      flowerGroup.add(stamen);
      cOffset.add(flowerGroup);

      if (c.berryAnchor) {
        for (const [bi, ox, oy, oz] of [
          [1, 0, 0, 0],
          [2, 0.042 * S, -0.026 * S, 0.018 * S],
          [3, -0.036 * S, -0.028 * S, 0.024 * S]
        ]) {
          const berry = makeMesh(`bush_berry_${c.tag}_${bi}`, berryGeo, matBerry);
          berry.position.set(c.berryAnchor[0] + ox, c.berryAnchor[1] + oy, c.berryAnchor[2] + oz);
          cOffset.add(berry);
        }
      }
    }
  }
  frondGeo.dispose();
  petalGeo.dispose();
  stamenGeo.dispose();
  berryGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.plinthH * 0.45 + L.stumpH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', canopyBackOffset || animGroup, [0, L.canopyTopLocalY, -0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH + 0.06 * S, L.rPlinth * 0.78], [0, 0, 0], {
    accepts: ['vfx_impact', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_bush_main',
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