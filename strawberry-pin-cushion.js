// Asset: strawberry_pin_cushion | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Cozy artisan strawberry pincushion on a turned wooden craft dish with glass-headed pins, stitched tag, and optional tethered emery berry & brass thimble.

export const meta = {
  id: 'strawberry_pin_cushion',
  name: 'Strawberry Pin Cushion',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'crafting_tool', 'customizable_colorway'],
  sceneTags: ['sewing', 'craft', 'strawberry', 'pincushion', 'tailor', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top stem crown anchor for hanging charms or craft status VFX',
    slot_1: 'Front-right craft dish slot for a thimble, button, or mini thread spool',
    slot_2: 'Front-left berry shoulder anchor for extra needles or craft pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_berry',
      options: ['classic_berry', 'pastel_blush', 'heirloom_velvet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cushionPlumpness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    pinCount: {
      type: 'number',
      group: 'structure',
      default: 7,
      min: 3,
      max: 11,
      step: 1
    },
    hasEmeryAndThimble: {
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
      min: 0.70,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Tailor Berry',
      values: { colorway: 'classic_berry', accentColor: '', cushionPlumpness: 1.0, pinCount: 7, hasEmeryAndThimble: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Petite Blush Cushion',
      values: { colorway: 'pastel_blush', accentColor: '', cushionPlumpness: 0.82, pinCount: 3, hasEmeryAndThimble: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Heirloom Atelier',
      values: { colorway: 'heirloom_velvet', accentColor: '', cushionPlumpness: 1.22, pinCount: 11, hasEmeryAndThimble: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Candlelit Velvet Workshop',
      values: { colorway: 'heirloom_velvet', accentColor: '#FF9E2C', cushionPlumpness: 1.05, pinCount: 9, hasEmeryAndThimble: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Plump Minimalist Berry',
      values: { colorway: 'pastel_blush', accentColor: '#00E5FF', cushionPlumpness: 1.15, pinCount: 5, hasEmeryAndThimble: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'vintage_tailor_shears',
    'wooden_thread_spools_rack',
    'woven_sewing_basket',
    'measuring_tape_coil'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_berry', 'pastel_blush', 'heirloom_velvet'], 'classic_berry');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cushionPlumpness = clamp(options.cushionPlumpness, 0.80, 1.25, 1.0);
  const pinCount = clampInt(options.pinCount, 3, 11, 7);
  const hasEmeryAndThimble = options.hasEmeryAndThimble !== undefined ? Boolean(options.hasEmeryAndThimble) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, cushionPlumpness, pinCount, hasEmeryAndThimble, nightMode, scale: scaleVal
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
    classic_berry: {
      berry: '#C93B4B',
      rib: '#A42A39',
      leaf: '#3B8C5A',
      stem: '#2E6F40',
      seed: '#EBC260',
      wood: '#9C6B3F',
      feltMat: '#E8D8BE',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      pinA: '#FFF6E5',
      pinB: '#2F6FD6',
      pinGlow: '#FF9E2C',
      thread: '#FFF6E5'
    },
    pastel_blush: {
      berry: '#E86F82',
      rib: '#C95568',
      leaf: '#56A846',
      stem: '#3B8C5A',
      seed: '#FFF1B8',
      wood: '#B8895A',
      feltMat: '#FFF6E5',
      brass: '#E2B86B',
      steel: '#C4D0DC',
      pinA: '#FFF6E5',
      pinB: '#70B8E8',
      pinGlow: '#FF8A80',
      thread: '#FFE1A8'
    },
    heirloom_velvet: {
      berry: '#8F2436',
      rib: '#6E1827',
      leaf: '#2E6F40',
      stem: '#245432',
      seed: '#D4A24C',
      wood: '#6E4726',
      feltMat: '#D9C7A8',
      brass: '#D4A24C',
      steel: '#A8B5C2',
      pinA: '#F4DFC8',
      pinB: '#3B8C5A',
      pinGlow: '#FF9E2C',
      thread: '#E2C285'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_berry;
  const glowHex = resolveHex(accentColor, pal.pinGlow);

  const S = scaleVal;
  const rBerry = 0.135 * cushionPlumpness * S;
  const berryH = 0.235 * S;
  const dishFloorY = 0.022 * S;
  const dishRimY = 0.044 * S;
  const berryBaseY = dishFloorY - 0.004 * S;
  const berryZ = hasEmeryAndThimble ? -0.022 * S : 0;
  const rBerryBelly = rBerry * 1.07;
  const rEmery = 0.036 * S;
  const emeryH = 0.062 * S;
  const rThimble = 0.026 * S;
  const thimbleH = 0.056 * S;
  const rDishInner = hasEmeryAndThimble
    ? rBerryBelly + rEmery * 2.15 + 0.028 * S
    : rBerryBelly + 0.032 * S;
  const rDishOuter = rDishInner + 0.024 * S;

  const L = strictLayout({
    S,
    rBerry,
    berryH,
    dishFloorY,
    dishRimY,
    berryBaseY,
    berryZ,
    rBerryBelly,
    rEmery,
    emeryH,
    rThimble,
    thimbleH,
    rDishInner,
    rDishOuter
  });

  const matBerry = makeMat('mat_strawberry_felt', 'cloth_accent', {
    color: pal.berry,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.45,
    weathering: roleProfile.weatheringPreset
  });
  const matRib = makeMat('mat_strawberry_rib', 'secondary_trim', {
    color: pal.rib,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.35
  });
  const matLeaf = makeMat('mat_calyx_leaf', 'cloth_accent', {
    color: pal.leaf,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.40
  });
  const matStem = makeMat('mat_calyx_stem', 'cloth_accent', {
    color: pal.stem,
    roughness: 0.80,
    metalness: 0.02
  });
  const matSeed = makeMat('mat_strawberry_seed', 'secondary_trim', {
    color: pal.seed,
    roughness: 0.46,
    metalness: 0.08
  });
  const matWood = makeMat('mat_craft_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    normalScale: 0.42
  });
  const matFeltMat = makeMat('mat_dish_liner', 'cloth_accent', {
    color: pal.feltMat,
    roughness: 0.88,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.35
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_pin_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matPinPearl = makeMat('mat_pin_pearl', 'primary_surface', {
    color: pal.pinA,
    roughness: 0.12,
    metalness: 0.10,
    surfaceFinish: 'glossy'
  });
  const matPinGlass = makeMat('mat_pin_glass', 'primary_surface', {
    color: pal.pinB,
    roughness: 0.10,
    metalness: 0.14,
    surfaceFinish: 'glossy'
  });
  const matPinGlow = makeMat('mat_pin_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matThread = makeMat('mat_silk_thread', 'secondary_trim', {
    color: pal.thread,
    roughness: 0.62,
    metalness: 0.04
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_berry;
    const gHex = rHex(applied.accentColor, p.pinGlow);
    if (matByName.mat_strawberry_felt) matByName.mat_strawberry_felt.color.set(p.berry);
    if (matByName.mat_strawberry_rib) matByName.mat_strawberry_rib.color.set(p.rib);
    if (matByName.mat_calyx_leaf) matByName.mat_calyx_leaf.color.set(p.leaf);
    if (matByName.mat_calyx_stem) matByName.mat_calyx_stem.color.set(p.stem);
    if (matByName.mat_strawberry_seed) matByName.mat_strawberry_seed.color.set(p.seed);
    if (matByName.mat_craft_wood) matByName.mat_craft_wood.color.set(p.wood);
    if (matByName.mat_dish_liner) matByName.mat_dish_liner.color.set(p.feltMat);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_pin_steel) matByName.mat_pin_steel.color.set(p.steel);
    if (matByName.mat_pin_pearl) matByName.mat_pin_pearl.color.set(p.pinA);
    if (matByName.mat_pin_glass) matByName.mat_pin_glass.color.set(p.pinB);
    if (matByName.mat_silk_thread) matByName.mat_silk_thread.color.set(p.thread);
    if (matByName.mat_pin_glow) {
      matByName.mat_pin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pin_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_pin_glow, gHex, 1.35);
    }
  });

  const evalBerryRadius = (u) => {
    if (u <= 0.001 || u >= 0.999) return 0;
    const sCurve = Math.sin(Math.pow(u, 0.78) * Math.PI);
    const fullness = 0.94 + 0.14 * Math.sin(u * Math.PI * 1.15);
    return L.rBerry * sCurve * fullness;
  };

  const evalBerryY = (u) => {
    const dimple = u > 0.88 ? -0.011 * S * Math.pow((u - 0.88) / 0.12, 2) : 0;
    return L.berryBaseY + u * L.berryH + dimple;
  };

  const evalBerrySurface = (u, theta, radialOffset = 0) => {
    const rad = Math.max(0.001 * S, evalBerryRadius(u) + radialOffset);
    return [
      Math.cos(theta) * rad,
      evalBerryY(u),
      L.berryZ + Math.sin(theta) * rad
    ];
  };

  // 1. Turned wooden craft dish + felt liner + brass rim band
  const dishPairs = [
    [0, 0],
    [L.rDishOuter * 0.86, 0],
    [L.rDishOuter * 0.95, 0.009 * S],
    [L.rDishOuter, L.dishRimY * 0.62],
    [L.rDishOuter * 0.995, L.dishRimY],
    [L.rDishInner + 0.008 * S, L.dishRimY],
    [L.rDishInner, L.dishFloorY + 0.004 * S],
    [L.rDishInner * 0.95, L.dishFloorY],
    [0, L.dishFloorY]
  ];
  const dishGeo = makeLatheProfile(dishPairs, lodSeg(28, 16), null, 38);
  const dishMesh = markNamedPart(makeMesh('craft_wood_dish', dishGeo, matWood));
  animGroup.add(dishMesh);
  dishGeo.dispose();

  const linerPairs = [
    [0, L.dishFloorY - 0.002 * S],
    [L.rDishInner * 0.93, L.dishFloorY - 0.002 * S],
    [L.rDishInner * 0.94, L.dishFloorY + 0.004 * S],
    [0, L.dishFloorY + 0.004 * S]
  ];
  const linerGeo = makeLatheProfile(linerPairs, lodSeg(24, 14), null, 45);
  const linerMesh = makeMesh('dish_felt_liner', linerGeo, matFeltMat);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const brassRimGeo = new THREE.TorusGeometry(L.rDishOuter - 0.002 * S, 0.0045 * S, 8, lodSeg(28, 16));
  const brassRim = makeMesh('dish_brass_rim', brassRimGeo, matBrass);
  brassRim.rotation.x = Math.PI * 0.5;
  brassRim.position.set(0, L.dishRimY * 0.72, 0);
  animGroup.add(brassRim);
  brassRimGeo.dispose();

  // 2. Plump strawberry pincushion body
  const berrySteps = lodSeg(18, 12);
  const berryPairs = [[0, evalBerryY(0)]];
  for (let i = 1; i < berrySteps; i++) {
    const u = i / berrySteps;
    berryPairs.push([evalBerryRadius(u), evalBerryY(u)]);
  }
  berryPairs.push([0, evalBerryY(1)]);
  const berryGeo = makeLatheProfile(berryPairs, lodSeg(28, 18), null, 60);
  const berryMesh = markNamedPart(makeMesh('strawberry_cushion_body', berryGeo, matBerry));
  berryMesh.position.set(0, 0, L.berryZ);
  animGroup.add(berryMesh);
  berryGeo.dispose();

  // 3. Eight tufted meridional cord ribs hugging the strawberry silhouette
  const ribCount = 8;
  for (let i = 0; i < ribCount; i++) {
    const theta = (i / ribCount) * Math.PI * 2 + 0.22;
    const pts = [];
    const radii = [];
    for (let s = 0; s <= 10; s++) {
      const u = 0.08 + (s / 10) * 0.88;
      pts.push(evalBerrySurface(u, theta, -0.0015 * S));
      radii.push((0.0038 + 0.0016 * Math.sin((s / 10) * Math.PI)) * S);
    }
    const ribGeo = makeTaperedTube(pts, radii, lodSeg(14, 10), 6, { profile: 'round', capEnds: true });
    const ribMesh = makeMesh(`cushion_seam_rib_${i + 1}`, ribGeo, matRib);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // 4. Sculpted 6-leaf felt calyx crown + curved felt stem + satin bow loop
  const crownY = evalBerryY(0.95);
  const leafCount = 6;
  const leafShape = [
    [-0.018 * S, 0],
    [-0.025 * S, 0.036 * S],
    [-0.015 * S, 0.072 * S],
    [0, 0.098 * S],
    [0.015 * S, 0.072 * S],
    [0.025 * S, 0.036 * S],
    [0.018 * S, 0]
  ];
  const leafBaseGeo = makeBeveledExtrude(leafShape, 0.009 * S, 0.003 * S, {
    axis: 'y',
    cornerRadius: 0.004 * S,
    bevelSegments: 2
  });

  for (let i = 0; i < leafCount; i++) {
    const yaw = (i / leafCount) * Math.PI * 2 + 0.15 + (rand() - 0.5) * 0.08;
    const leaf = makeMesh(`calyx_leaf_${i + 1}`, leafBaseGeo, matLeaf);
    leaf.position.set(
      Math.cos(yaw) * 0.012 * S,
      crownY + 0.003 * S,
      L.berryZ + Math.sin(yaw) * 0.012 * S
    );
    leaf.rotation.order = 'YXZ';
    leaf.rotation.y = Math.PI * 0.5 - yaw;
    leaf.rotation.x = 0.42 + (i % 2) * 0.08 + (rand() - 0.5) * 0.05;
    leaf.rotation.z = (rand() - 0.5) * 0.06;
    animGroup.add(leaf);
  }
  leafBaseGeo.dispose();

  const calyxButtonGeo = new THREE.SphereGeometry(0.024 * S, 12, 8);
  calyxButtonGeo.scale(1.0, 0.55, 1.0);
  const calyxButton = makeMesh('calyx_crown_collar', calyxButtonGeo, matStem);
  calyxButton.position.set(0, crownY + 0.005 * S, L.berryZ);
  animGroup.add(calyxButton);
  calyxButtonGeo.dispose();

  const stemPts = [
    [0, crownY - 0.004 * S, L.berryZ],
    [0.004 * S, crownY + 0.028 * S, L.berryZ - 0.003 * S],
    [0.014 * S, crownY + 0.056 * S, L.berryZ - 0.009 * S],
    [0.026 * S, crownY + 0.072 * S, L.berryZ - 0.012 * S]
  ];
  const stemGeo = makeTaperedTube(stemPts, [0.013 * S, 0.010 * S, 0.0085 * S, 0.0105 * S], lodSeg(12, 8), 8, {
    profile: 'round',
    capEnds: true
  });
  const stemMesh = markNamedPart(makeMesh('strawberry_stem', stemGeo, matStem));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const loopPts = [
    [-0.008 * S, crownY + 0.016 * S, L.berryZ + 0.005 * S],
    [-0.032 * S, crownY + 0.034 * S, L.berryZ + 0.018 * S],
    [-0.040 * S, crownY + 0.018 * S, L.berryZ + 0.028 * S],
    [-0.012 * S, crownY + 0.012 * S, L.berryZ + 0.012 * S]
  ];
  const loopGeo = makeTaperedTube(loopPts, 0.0042 * S, lodSeg(12, 8), 6, {
    profile: 'ribbon',
    aspect: 0.45,
    capEnds: true
  });
  const loopMesh = makeMesh('crown_satin_loop', loopGeo, matThread);
  animGroup.add(loopMesh);
  loopGeo.dispose();

  // 5. Woven tailor's cloth label tag protruding from front-right seam + stitched canvas decal
  const tagAnchor = evalBerrySurface(0.32, 0.56, -0.006 * S);
  const tagGeo = makeRoundedBox(0.052 * S, 0.026 * S, 0.005 * S, 0.002 * S, 1, 2.4);
  const tagMesh = markNamedPart(makeMesh('tailor_cloth_tag', tagGeo, matFeltMat));
  tagMesh.position.set(tagAnchor[0] + 0.016 * S, tagAnchor[1], tagAnchor[2] + 0.012 * S);
  tagMesh.rotation.set(0.08, 0.52, -0.10);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_tailor_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 4;
    ctx2d.setLineDash([8, 6]);
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#6E4726';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.52, w - 34);
  }, { width: 192, height: 96, roughness: 0.78, metalness: 0.02 });
  mountSurfaceDecal('tailor_tag_emblem', tagMesh, matTagDecal, [0.044 * S, 0.020 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // 6. Embroidered golden strawberry seeds distributed across 3 rings (full 360-degree polish)
  const seedGeo = new THREE.SphereGeometry(0.0055 * S, 7, 5);
  seedGeo.scale(0.75, 1.35, 0.65);
  const seedRings = [
    { u: 0.28, count: 8, offset: 0.38 },
    { u: 0.52, count: 8, offset: 0.0 },
    { u: 0.74, count: 6, offset: 0.52 }
  ];
  let seedIdx = 0;
  for (const ring of seedRings) {
    for (let j = 0; j < ring.count; j++) {
      seedIdx += 1;
      const theta = (j / ring.count) * Math.PI * 2 + ring.offset;
      const pos = evalBerrySurface(ring.u, theta, -0.0012 * S);
      const seed = makeMesh(`strawberry_seed_${seedIdx}`, seedGeo, matSeed, false);
      seed.position.set(pos[0], pos[1], pos[2]);
      seed.rotation.set(0.22 * Math.sin(theta), -theta + Math.PI * 0.5, -0.22 * Math.cos(theta));
      animGroup.add(seed);
    }
  }
  seedGeo.dispose();

  // 7. Colorful glass-headed & pearl-headed sewing pins (controlled by pinCount)
  const pinSlots = [
    { u: 0.78, theta: 0.92, len: 0.088, mat: matPinGlow, rHead: 0.0115 },
    { u: 0.66, theta: 2.05, len: 0.082, mat: matPinPearl, rHead: 0.0105 },
    { u: 0.72, theta: -0.78, len: 0.086, mat: matPinGlass, rHead: 0.0110 },
    { u: 0.60, theta: -2.18, len: 0.078, mat: matPinGlow, rHead: 0.0112 },
    { u: 0.82, theta: 2.85, len: 0.090, mat: matPinPearl, rHead: 0.0102 },
    { u: 0.56, theta: 0.35, len: 0.076, mat: matPinGlass, rHead: 0.0105 },
    { u: 0.74, theta: -1.48, len: 0.084, mat: matPinPearl, rHead: 0.0108 },
    { u: 0.62, theta: 1.42, len: 0.080, mat: matPinGlow, rHead: 0.0110 },
    { u: 0.68, theta: -2.85, len: 0.082, mat: matPinGlass, rHead: 0.0104 },
    { u: 0.54, theta: 2.55, len: 0.074, mat: matPinPearl, rHead: 0.0100 },
    { u: 0.80, theta: -0.18, len: 0.088, mat: matPinGlass, rHead: 0.0106 }
  ];

  const pinHeadGeo = new THREE.SphereGeometry(1, 10, 8);
  const activePins = Math.min(pinCount, pinSlots.length);
  for (let i = 0; i < activePins; i++) {
    const slot = pinSlots[i];
    const entry = evalBerrySurface(slot.u, slot.theta, -0.022 * S);
    const dirX = Math.cos(slot.theta) * 0.72;
    const dirY = 0.68 + (slot.u - 0.65) * 0.45;
    const dirZ = Math.sin(slot.theta) * 0.72;
    const dLen = Math.hypot(dirX, dirY, dirZ) || 1;
    const tip = [
      entry[0] + (dirX / dLen) * slot.len * S,
      entry[1] + (dirY / dLen) * slot.len * S,
      entry[2] + (dirZ / dLen) * slot.len * S
    ];
    makeStrutBetween(`sewing_pin_shaft_${i + 1}`, entry, tip, 0.0022 * S, matSteel, {
      embed: 0.004 * S,
      radialSeg: 6,
      parent: animGroup
    });
    const head = makeMesh(`sewing_pin_head_${i + 1}`, pinHeadGeo, slot.mat);
    head.scale.setScalar(slot.rHead * S);
    head.position.set(tip[0], tip[1], tip[2]);
    animGroup.add(head);
  }
  pinHeadGeo.dispose();

  // 8. Threaded embroidery needle on back-left shoulder (360-degree storytelling)
  const needleIn = evalBerrySurface(0.68, -2.55, -0.016 * S);
  const needleOut = [
    needleIn[0] - 0.052 * S,
    needleIn[1] + 0.056 * S,
    needleIn[2] - 0.036 * S
  ];
  makeStrutBetween('embroidery_needle', needleIn, needleOut, [0.0018 * S, 0.0024 * S], matSteel, {
    embed: 0.003 * S,
    radialSeg: 6,
    parent: animGroup
  });
  const threadPts = [
    needleOut,
    [needleOut[0] - 0.018 * S, needleOut[1] + 0.014 * S, needleOut[2] - 0.016 * S],
    [needleOut[0] - 0.024 * S, needleOut[1] - 0.032 * S, needleOut[2] - 0.028 * S],
    [needleIn[0] - 0.020 * S, L.dishFloorY + 0.006 * S, needleIn[2] - 0.020 * S]
  ];
  const threadGeo = makeTaperedTube(threadPts, 0.0020 * S, lodSeg(12, 8), 6, { profile: 'round', capEnds: true });
  const threadMesh = makeMesh('needle_silk_thread', threadGeo, matThread, false);
  animGroup.add(threadMesh);
  threadGeo.dispose();

  // 9. Optional tethered mini emery strawberry + knurled brass thimble on the dish
  const slot1Pos = [-L.rBerryBelly * 0.72, L.dishFloorY + 0.004 * S, L.rBerryBelly * 0.92];
  if (hasEmeryAndThimble) {
    const emeryDist = L.rBerryBelly + L.rEmery + 0.016 * S;
    const emeryAng = 0.88;
    const emeryX = Math.cos(emeryAng) * emeryDist;
    const emeryZ = L.berryZ + Math.sin(emeryAng) * emeryDist;

    const emeryPairs = [
      [0, 0],
      [L.rEmery * 0.58, L.emeryH * 0.14],
      [L.rEmery, L.emeryH * 0.42],
      [L.rEmery * 0.78, L.emeryH * 0.74],
      [L.rEmery * 0.34, L.emeryH * 0.94],
      [0, L.emeryH]
    ];
    const emeryGeo = makeLatheProfile(emeryPairs, lodSeg(18, 12), null, 55);
    const emeryMesh = markNamedPart(makeMesh('mini_emery_strawberry', emeryGeo, matBerry));
    emeryMesh.position.set(emeryX, L.dishFloorY + 0.001 * S, emeryZ);
    animGroup.add(emeryMesh);
    emeryGeo.dispose();

    const miniLeafGeo = makeBeveledExtrude(
      [[-0.007 * S, 0], [-0.009 * S, 0.015 * S], [0, 0.028 * S], [0.009 * S, 0.015 * S], [0.007 * S, 0]],
      0.004 * S, 0.0015 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 }
    );
    for (let k = 0; k < 4; k++) {
      const mYaw = (k / 4) * Math.PI * 2 + 0.35;
      const mLeaf = makeMesh(`emery_leaf_${k + 1}`, miniLeafGeo, matLeaf);
      mLeaf.position.set(emeryX, L.dishFloorY + L.emeryH - 0.002 * S, emeryZ);
      mLeaf.rotation.order = 'YXZ';
      mLeaf.rotation.y = mYaw;
      mLeaf.rotation.x = 0.48;
      animGroup.add(mLeaf);
    }
    miniLeafGeo.dispose();

    const cordPts = [
      [0.010 * S, crownY + 0.014 * S, L.berryZ + 0.010 * S],
      [emeryX * 0.48, crownY - 0.055 * S, L.berryZ + (emeryZ - L.berryZ) * 0.56],
      [emeryX * 0.84, L.dishFloorY + L.emeryH + 0.036 * S, L.berryZ + (emeryZ - L.berryZ) * 0.88],
      [emeryX, L.dishFloorY + L.emeryH - 0.002 * S, emeryZ]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0026 * S, lodSeg(14, 10), 6, { profile: 'round', capEnds: true });
    const cordMesh = makeMesh('emery_tether_cord', cordGeo, matThread, false);
    animGroup.add(cordMesh);
    cordGeo.dispose();

    // Knurled brass thimble on front-right dish shelf
    const thimbleDist = L.rBerryBelly + L.rThimble + 0.018 * S;
    const thimbleAng = Math.PI - 0.82;
    const thimbleX = Math.cos(thimbleAng) * thimbleDist;
    const thimbleZ = L.berryZ + Math.sin(thimbleAng) * thimbleDist;
    slot1Pos[0] = thimbleX;
    slot1Pos[1] = L.dishFloorY + L.thimbleH;
    slot1Pos[2] = thimbleZ;

    const thimblePairs = [
      [0, 0],
      [L.rThimble * 1.08, 0],
      [L.rThimble * 1.08, 0.007 * S],
      [L.rThimble * 0.96, 0.010 * S],
      [L.rThimble * 0.84, L.thimbleH * 0.78],
      [L.rThimble * 0.64, L.thimbleH * 0.94],
      [0, L.thimbleH]
    ];
    const thimbleGeo = bakeConvexEdgeHighlight(makeLatheProfile(thimblePairs, lodSeg(18, 12), null, 38));
    const thimbleMesh = markNamedPart(makeMesh('brass_sewing_thimble', thimbleGeo, matBrass));
    thimbleMesh.position.set(thimbleX, L.dishFloorY + 0.002 * S, thimbleZ);
    animGroup.add(thimbleMesh);
    thimbleGeo.dispose();

    const thimbleBandGeo = new THREE.TorusGeometry(L.rThimble * 0.92, 0.0030 * S, 6, lodSeg(18, 12));
    const thimbleBand = makeMesh('thimble_rim_band', thimbleBandGeo, matBrass);
    thimbleBand.rotation.x = Math.PI * 0.5;
    thimbleBand.position.set(thimbleX, L.dishFloorY + 0.014 * S, thimbleZ);
    animGroup.add(thimbleBand);
    thimbleBandGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0.022 * S, crownY + 0.072 * S, L.berryZ - 0.010 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, slot1Pos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  const slot2Anchor = evalBerrySurface(0.70, 1.35, 0.006 * S);
  addSocket('slot_2', animGroup, slot2Anchor, [0, 0, 0], {
    accepts: ['pickup', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_strawberry_pincushion',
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