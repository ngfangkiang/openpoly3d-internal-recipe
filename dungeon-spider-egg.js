// Asset: dungeon_spider_egg | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized hatching dungeon spider egg sac on webbed stone plinth with hinged crown lid & glowing core.
// Rig: hinge_mechanism (lid_pivot, core_pivot) | Sockets: interior_socket, top_stack, slot_1

export const meta = {
  id: 'dungeon_spider_egg',
  name: 'Dungeon Spider Egg',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'hazard_trigger', 'customizable_colorway'],
  sceneTags: ['dungeon', 'spider', 'egg', 'nest', 'organic', 'fantasy', 'prop', 'trap'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Hollow interior egg cavity for hatchling spawns, venom loot, or status VFX',
    top_stack: 'Apex of the hatching egg crown for perched spiderlings or overhead VFX',
    slot_1: 'Front-left webbed stone ledge for loot drops or dungeon scatter'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_silk',
      options: ['crypt_silk', 'venom_brood', 'abyssal_void']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    eggHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.18,
      step: 0.04
    },
    hasBroodCluster: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crypt Silk Egg Cluster',
      values: { colorway: 'crypt_silk', accentColor: '', eggHeight: 0.92, hasBroodCluster: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Solitary Dormant Egg',
      values: { colorway: 'crypt_silk', accentColor: '', eggHeight: 0.72, hasBroodCluster: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Venom Brood Nest',
      values: { colorway: 'venom_brood', accentColor: '', eggHeight: 1.18, hasBroodCluster: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Abyssal Hatching Night Egg',
      values: { colorway: 'abyssal_void', accentColor: '#00E5FF', eggHeight: 0.96, hasBroodCluster: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Amber Cracked Sac',
      values: { colorway: 'venom_brood', accentColor: '#FF9E2C', eggHeight: 1.08, hasBroodCluster: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_spider_web_curtain',
    'dungeon_hanging_cocoon',
    'venom_fang_dagger',
    'crypt_stone_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_silk', 'venom_brood', 'abyssal_void'], 'crypt_silk');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const eggHeight = clamp(options.eggHeight, 0.72, 1.18, 0.92);
  const hasBroodCluster = options.hasBroodCluster !== undefined ? Boolean(options.hasBroodCluster) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, eggHeight, hasBroodCluster, openAmount, nightMode, scale: scaleVal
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
    crypt_silk:   { stone: '#5A606B', silk: '#DDD6C5', web: '#EFECE3', chitin: '#3E323D', venom: '#7CFF4F' },
    venom_brood:  { stone: '#4B524E', silk: '#C9D1B8', web: '#E2E8D5', chitin: '#2F3B2E', venom: '#A8FF2A' },
    abyssal_void: { stone: '#3E4252', silk: '#B6B0C9', web: '#D8D4E8', chitin: '#282238', venom: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_silk;
  const venomHex = resolveHex(accentColor, pal.venom);

  const S = scaleVal;
  const plinthH = 0.11 * S;
  const rPlinth = 0.46 * S;
  const nestH = 0.12 * S;
  const rNest = 0.36 * S;
  const totalEggH = eggHeight * S;
  const cupBaseY = plinthH * 0.68;
  const cupH = totalEggH * 0.62;
  const lidH = totalEggH * 0.38;
  const rEgg = clamp(0.28 + (eggHeight - 0.92) * 0.08, 0.24, 0.34, 0.28) * S;
  const rRim = rEgg * 0.80;
  const wallT = 0.032 * S;
  const hingeY = cupBaseY + cupH;
  const hingeZ = -rRim * 0.88;
  const coreY = cupBaseY + cupH * 0.56;
  const rCore = rEgg * 0.36;

  const L = strictLayout({
    S, plinthH, rPlinth, nestH, rNest, totalEggH, cupBaseY, cupH, lidH,
    rEgg, rRim, wallT, hingeY, hingeZ, coreY, rCore, hasBroodCluster
  });

  const matStone = makeMat('mat_egg_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matSilk = makeMat('mat_egg_silk', 'primary_surface', {
    color: pal.silk,
    roughness: 0.66,
    metalness: 0.02,
    microKind: 'cloth_fold',
    aoMode: 'warm'
  });
  const matWeb = makeMat('mat_egg_web', 'cloth_accent', {
    color: pal.web,
    roughness: 0.56,
    metalness: 0.02,
    microKind: 'woven_basket'
  });
  const matChitin = makeMat('mat_egg_chitin', 'secondary_trim', {
    color: pal.chitin,
    roughness: 0.28,
    metalness: 0.36,
    hdrMetalness: 0.64,
    microKind: 'horn_bone'
  });
  const matVenom = makeMat('mat_egg_venom', 'emissive_core', {
    color: venomHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: venomHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: venomHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: venomHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_egg_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = venomHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 6;
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.14, h * 0.5 + Math.sin(ang) * h * 0.14);
      ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.38, h * 0.5 + Math.sin(ang) * h * 0.38);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = venomHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    size: 256,
    roughness: 0.38,
    metalness: 0.08,
    clipCircle: true,
    dayEmissive: venomHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: venomHex,
    nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_silk;
    const vHex = rHex(applied.accentColor, p.venom);
    if (matByName.mat_egg_stone) matByName.mat_egg_stone.color.set(p.stone);
    if (matByName.mat_egg_silk) matByName.mat_egg_silk.color.set(p.silk);
    if (matByName.mat_egg_web) matByName.mat_egg_web.color.set(p.web);
    if (matByName.mat_egg_chitin) matByName.mat_egg_chitin.color.set(p.chitin);
    if (matByName.mat_egg_venom) {
      matByName.mat_egg_venom.color.set(vHex);
      setDayEmissive(matByName.mat_egg_venom, vHex, 0.24);
      setNightEmissive(matByName.mat_egg_venom, vHex, 1.45);
    }
    if (matByName.mat_egg_rune_decal) {
      setDayEmissive(matByName.mat_egg_rune_decal, vHex, 0.12);
      setNightEmissive(matByName.mat_egg_rune_decal, vHex, 1.05);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.96, 0],
    [L.rPlinth * 1.02, L.plinthH * 0.36],
    [L.rPlinth * 0.92, L.plinthH * 0.84],
    [L.rPlinth * 0.78, L.plinthH],
    [0, L.plinthH]
  ], lodSeg(12, 8))));
  const plinthMesh = markNamedPart(makeMesh('egg_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const frontStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.08 * S, 0.16 * S, 0.014 * S, 2, 2.35, 0.92));
  const frontStone = markNamedPart(makeMesh('egg_front_stone_tablet', frontStoneGeo, matStone));
  frontStone.position.set(0, 0.04 * S, L.rPlinth * 0.78);
  frontStone.rotation.x = 0.18;
  animGroup.add(frontStone);
  frontStoneGeo.dispose();

  mountSurfaceDecal('egg_front_rune_decal', frontStone, matRuneDecal, [0.11 * S, 0.11 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const nestGeo = makeSmoothBlob(L.rNest, {
    wSeg: lodSeg(14, 10),
    hSeg: lodSeg(10, 7),
    amp: 0.09,
    freq: 3.4,
    scaleX: 1.04,
    scaleY: 0.34,
    scaleZ: 1.02,
    seed: 11
  });
  const nestMesh = markNamedPart(makeMesh('egg_silk_nest_pad', nestGeo, matWeb));
  nestMesh.position.set(0, L.plinthH * 0.92, 0);
  animGroup.add(nestMesh);
  nestGeo.dispose();

  const cobblePositions = [
    [-0.36, 0.24, 0.085, 0.055],
    [0.37, -0.20, 0.092, 0.062],
    [-0.28, -0.32, 0.078, 0.052],
    [0.24, 0.34, 0.072, 0.048]
  ];
  for (const [ci, [cx, cz, rCob, hCob]] of cobblePositions.entries()) {
    const cobGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rCob * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.15, scaleY: hCob / rCob, scaleZ: 0.92, seed: 21 + ci
    })));
    const cob = makeMesh(`egg_floor_cobble_${ci + 1}`, cobGeo, matStone);
    cob.position.set(cx * S, hCob * 0.56 * S, cz * S);
    cob.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
    animGroup.add(cob);
    cobGeo.dispose();
  }

  const cupGeo = makeLatheProfile([
    [0, 0],
    [L.rEgg * 0.54, L.cupH * 0.05],
    [L.rEgg * 0.88, L.cupH * 0.24],
    [L.rEgg * 1.00, L.cupH * 0.52],
    [L.rEgg * 0.94, L.cupH * 0.78],
    [L.rRim, L.cupH],
    [L.rRim - L.wallT * 0.45, L.cupH + 0.008 * S],
    [L.rRim - L.wallT, L.cupH - 0.012 * S],
    [L.rEgg * 0.82 - L.wallT, L.cupH * 0.70],
    [L.rEgg * 0.70 - L.wallT, L.cupH * 0.34],
    [0, L.cupH * 0.24]
  ], lodSeg(22, 14));
  const cupMesh = markNamedPart(makeMesh('egg_cup_lower', cupGeo, matSilk));
  cupMesh.position.set(0, L.cupBaseY, 0);
  animGroup.add(cupMesh);
  cupGeo.dispose();

  const rimCollarGeo = makeLatheProfile([
    [L.rRim - 0.006 * S, -0.016 * S],
    [L.rRim + 0.014 * S, -0.012 * S],
    [L.rRim + 0.018 * S, 0.004 * S],
    [L.rRim + 0.006 * S, 0.014 * S],
    [L.rRim - 0.006 * S, 0.008 * S]
  ], lodSeg(22, 14));
  const rimCollar = markNamedPart(makeMesh('egg_rim_collar', rimCollarGeo, matChitin));
  rimCollar.position.set(0, L.hingeY - 0.008 * S, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const ribCount = 5;
  for (let i = 0; i < ribCount; i++) {
    const ang = (i / ribCount) * Math.PI * 2 + 0.22;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const ribPts = [
      [ca * L.rEgg * 0.62, L.cupBaseY + L.cupH * 0.04, sa * L.rEgg * 0.62],
      [ca * L.rEgg * 0.96, L.cupBaseY + L.cupH * 0.28, sa * L.rEgg * 0.96],
      [ca * (L.rEgg * 1.02), L.cupBaseY + L.cupH * 0.54, sa * (L.rEgg * 1.02)],
      [ca * L.rEgg * 0.94, L.cupBaseY + L.cupH * 0.80, sa * L.rEgg * 0.94],
      [ca * (L.rRim + 0.006 * S), L.hingeY - 0.014 * S, sa * (L.rRim + 0.006 * S)]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.018 * S, 0.022 * S, 0.020 * S, 0.016 * S, 0.012 * S], lodSeg(10, 7), lodSeg(7, 5), {
      profile: 'd_trim',
      dFlat: 0.45
    });
    const ribMesh = makeMesh(`egg_silk_rib_${i + 1}`, ribGeo, matWeb);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  const tendrilCount = 6;
  for (let i = 0; i < tendrilCount; i++) {
    const ang = (i / tendrilCount) * Math.PI * 2 + 0.52;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const tPts = [
      [ca * L.rEgg * 0.92, L.cupBaseY + L.cupH * 0.64, sa * L.rEgg * 0.92],
      [ca * (L.rEgg * 1.18), L.cupBaseY + L.cupH * 0.34, sa * (L.rEgg * 1.18)],
      [ca * (L.rPlinth * 0.86), L.plinthH * 0.72, sa * (L.rPlinth * 0.86)]
    ];
    const tGeo = makeTaperedTube(tPts, [0.014 * S, 0.008 * S, 0.016 * S], lodSeg(9, 6), lodSeg(6, 5), {
      profile: 'round'
    });
    const tendril = makeMesh(`egg_anchor_tendril_${i + 1}`, tGeo, matWeb);
    animGroup.add(tendril);
    tGeo.dispose();
  }

  const pustuleSpecs = [
    [0.35, 0.58, 0.032],
    [1.62, 0.44, 0.026],
    [2.78, 0.66, 0.030],
    [4.12, 0.48, 0.028],
    [5.35, 0.62, 0.024]
  ];
  for (const [pi, [pAng, pFrac, rPust]] of pustuleSpecs.entries()) {
    const rAtH = L.rEgg * (0.94 + Math.sin(pFrac * Math.PI) * 0.06);
    const pGeo = makeSmoothBlob(rPust * S, {
      wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.5, scaleX: 1.0, scaleY: 0.78, scaleZ: 1.0, seed: 40 + pi
    });
    const pMesh = makeMesh(`egg_venom_pustule_${pi + 1}`, pGeo, matVenom, false);
    pMesh.position.set(
      Math.cos(pAng) * (rAtH - 0.008 * S),
      L.cupBaseY + L.cupH * pFrac,
      Math.sin(pAng) * (rAtH - 0.008 * S)
    );
    animGroup.add(pMesh);
    pGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] },
    idleMotion: { bobAmpMeters: 0.012 * S, bobHz: 1.1 }
  }));

  const coreGeo = makeSmoothBlob(L.rCore, {
    wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 6), amp: 0.10, freq: 3.2, scaleX: 1.02, scaleY: 1.18, scaleZ: 1.02, seed: 77
  });
  const coreMesh = markNamedPart(makeMesh('egg_embryo_core', coreGeo, matVenom, false));
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const innerNodeGeo = new THREE.SphereGeometry(0.028 * S, 8, 6);
  for (const [ni, nx, ny, nz] of [[1, -0.055, 0.04, 0.045], [2, 0.052, 0.025, -0.038]]) {
    const node = makeMesh(`egg_embryo_node_${ni}`, innerNodeGeo, matChitin);
    node.position.set(nx * S, ny * S, nz * S);
    corePivot.add(node);
  }
  innerNodeGeo.dispose();

  if (L.hasBroodCluster) {
    const eyeGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (const [eTag, ex, ey, ez] of [['l', 0.036, 0.055, 0.088], ['r', -0.036, 0.055, 0.088]]) {
      const eye = makeMesh(`egg_hatchling_eye_${eTag}`, eyeGeo, matChitin, false);
      eye.position.set(ex * S, ey * S, ez * S);
      corePivot.add(eye);
    }
    eyeGeo.dispose();

    const broodSpecs = [
      { id: 1, x: -0.29 * S, z: 0.16 * S, rBrood: 0.115 * S, hBrood: 0.28 * S, tiltX: 0.14, tiltZ: 0.18 },
      { id: 2, x: 0.30 * S, z: 0.14 * S, rBrood: 0.102 * S, hBrood: 0.24 * S, tiltX: 0.12, tiltZ: -0.16 },
      { id: 3, x: -0.08 * S, z: -0.32 * S, rBrood: 0.108 * S, hBrood: 0.26 * S, tiltX: -0.16, tiltZ: 0.08 }
    ];
    for (const b of broodSpecs) {
      const bGeo = makeLatheProfile([
        [0, 0],
        [b.rBrood * 0.65, b.hBrood * 0.08],
        [b.rBrood * 1.00, b.hBrood * 0.40],
        [b.rBrood * 0.78, b.hBrood * 0.74],
        [b.rBrood * 0.34, b.hBrood * 0.94],
        [0, b.hBrood]
      ], lodSeg(14, 10));
      const bMesh = markNamedPart(makeMesh(`egg_brood_sac_${b.id}`, bGeo, matSilk));
      bMesh.position.set(b.x, L.plinthH * 0.65, b.z);
      bMesh.rotation.set(b.tiltX, b.id * 1.2, b.tiltZ);
      animGroup.add(bMesh);
      bGeo.dispose();

      const spotGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
      const spot = makeMesh(`egg_brood_spot_${b.id}`, spotGeo, matVenom, false);
      spot.position.set(b.x * 1.06, L.plinthH * 0.65 + b.hBrood * 0.52, b.z * 1.06);
      animGroup.add(spot);
      spotGeo.dispose();

      const webBridgeGeo = makeTaperedTube([
        [b.x * 0.55, L.cupBaseY + L.cupH * 0.34, b.z * 0.55],
        [b.x * 0.82, L.plinthH * 0.85 + b.hBrood * 0.62, b.z * 0.82],
        [b.x * 1.02, L.plinthH * 0.65 + b.hBrood * 0.44, b.z * 1.02]
      ], [0.011 * S, 0.007 * S, 0.012 * S], 8, 6);
      const webBridge = makeMesh(`egg_brood_web_${b.id}`, webBridgeGeo, matWeb);
      animGroup.add(webBridge);
      webBridgeGeo.dispose();
    }

    const boneGeo = makeLatheProfile([
      [0, -0.095 * S],
      [0.024 * S, -0.088 * S],
      [0.012 * S, -0.055 * S],
      [0.011 * S, 0.055 * S],
      [0.024 * S, 0.088 * S],
      [0, 0.095 * S]
    ], 10);
    for (const [bi, bx, bz, rotY] of [[1, 0.24, -0.29, 0.65], [2, -0.22, 0.32, -0.82]]) {
      const bone = makeMesh(`egg_nest_bone_${bi}`, boneGeo, matChitin);
      bone.position.set(bx * S, L.plinthH * 0.92, bz * S);
      bone.rotation.set(Math.PI / 2, rotY, 0.14);
      animGroup.add(bone);
    }
    boneGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.40, 0, 0] });
  const lidCenterZ = -L.hingeZ;

  const lidGeo = makeLatheProfile([
    [0, L.lidH - L.wallT * 1.15],
    [L.rRim * 0.26, L.lidH * 0.78],
    [L.rRim * 0.56, L.lidH * 0.52],
    [L.rRim - L.wallT, L.lidH * 0.14],
    [L.rRim - L.wallT, 0.004 * S],
    [L.rRim, 0],
    [L.rRim * 0.96, L.lidH * 0.20],
    [L.rRim * 0.80, L.lidH * 0.50],
    [L.rRim * 0.54, L.lidH * 0.78],
    [L.rRim * 0.24, L.lidH * 0.94],
    [0, L.lidH]
  ], lodSeg(22, 14));
  const lidMesh = markNamedPart(makeMesh('egg_lid_crown', lidGeo, matSilk));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + 0.45;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const ridgePts = [
      [ca * (L.rRim * 0.96), 0.012 * S, lidCenterZ + sa * (L.rRim * 0.96)],
      [ca * (L.rRim * 0.76), L.lidH * 0.50, lidCenterZ + sa * (L.rRim * 0.76)],
      [ca * (L.rRim * 0.22), L.lidH * 0.92, lidCenterZ + sa * (L.rRim * 0.22)]
    ];
    const ridgeGeo = makeTaperedTube(ridgePts, [0.015 * S, 0.014 * S, 0.010 * S], 8, 6, {
      profile: 'd_trim',
      dFlat: 0.45
    });
    const ridge = makeMesh(`egg_lid_ridge_${i + 1}`, ridgeGeo, matWeb);
    lidOffset.add(ridge);
    ridgeGeo.dispose();

    const lPustGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    const lPust = makeMesh(`egg_lid_pustule_${i + 1}`, lPustGeo, matVenom, false);
    lPust.position.set(
      Math.cos(ang + 1.05) * (L.rRim * 0.72),
      L.lidH * 0.48,
      lidCenterZ + Math.sin(ang + 1.05) * (L.rRim * 0.72)
    );
    lidOffset.add(lPust);
    lPustGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.coreY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rPlinth * 0.62, L.plinthH * 0.88, L.rPlinth * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_egg_body',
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