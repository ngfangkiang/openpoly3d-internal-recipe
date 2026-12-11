// Asset: fishing_waders | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Waterproof chest waders with chunky lugged boots, interactive chest tackle pocket, and optional cedar drying stand.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'fishing_waders',
  name: 'Fishing Waders',
  pack: 'fishing_cozy',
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
  affordances: ['placeable_floor', 'interactive_prop', 'storage_pouch', 'customizable_colorway'],
  sceneTags: ['fishing', 'waders', 'boots', 'gear', 'outdoor', 'cozy', 'river', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    interior_socket: 'Inside front waterproof chest tackle pocket for lures or small pickups',
    slot_1: 'Chest D-ring clip mount for angler tools, forceps, or mini tackle beacon',
    slot_2: 'Right wading-belt hip mount for landing net, fly box, or creel'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'marsh_olive',
      options: ['marsh_olive', 'canyon_tan', 'storm_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bibHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.15,
      step: 0.05
    },
    hasDryingStand: {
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
      label: 'Marsh Olive Waders on Stand',
      values: { colorway: 'marsh_olive', accentColor: '', bibHeight: 1.0, hasDryingStand: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Waist-High Waders',
      values: { colorway: 'canyon_tan', accentColor: '', bibHeight: 0.80, hasDryingStand: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Expedition Waders Open',
      values: { colorway: 'marsh_olive', accentColor: '#FF9E2C', bibHeight: 1.15, hasDryingStand: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night River Storm Waders',
      values: { colorway: 'storm_navy', accentColor: '#00E5FF', bibHeight: 1.05, hasDryingStand: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standing Canyon Tan Waders',
      values: { colorway: 'canyon_tan', accentColor: '#C93B4B', bibHeight: 0.90, hasDryingStand: false, openAmount: 0.8, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'wooden_tackle_box',
    'bamboo_fishing_rod',
    'wicker_fish_creel',
    'river_landing_net'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeSmoothBlob, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['marsh_olive', 'canyon_tan', 'storm_navy'], 'marsh_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bibHeight = clamp(options.bibHeight, 0.80, 1.15, 1.0);
  const hasDryingStand = options.hasDryingStand !== undefined ? Boolean(options.hasDryingStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bibHeight, hasDryingStand, openAmount, nightMode, scale: scaleVal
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
    marsh_olive: {
      wader: '#4C6447',
      waderDark: '#364933',
      boot: '#3B423B',
      rand: '#C6924E',
      strap: '#2B302C',
      leather: '#744829',
      wood: '#9C6B3F',
      brass: '#D4A24C',
      iron: '#3A414A',
      beacon: '#FF9E2C',
      lure: '#D94B43'
    },
    canyon_tan: {
      wader: '#B39368',
      waderDark: '#876B47',
      boot: '#463A31',
      rand: '#D6A45C',
      strap: '#3A312A',
      leather: '#683E22',
      wood: '#946238',
      brass: '#D8A64E',
      iron: '#3E444D',
      beacon: '#FF9E2C',
      lure: '#2F6FD6'
    },
    storm_navy: {
      wader: '#344B66',
      waderDark: '#23344A',
      boot: '#2D343E',
      rand: '#D89B3C',
      strap: '#232830',
      leather: '#5E3D26',
      wood: '#885B37',
      brass: '#C99E4E',
      iron: '#363E49',
      beacon: '#00E5FF',
      lure: '#FF6B4A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.marsh_olive;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const lureHex = resolveHex(accentColor, pal.lure);

  const S = scaleVal;
  const plinthH = hasDryingStand ? 0.048 * S : 0.0;
  const plinthW = 0.56 * S;
  const plinthD = 0.44 * S;
  const footH = 0.016 * S;
  const floorY = plinthH;

  const bootCenterX = 0.112 * S;
  const bootLen = 0.245 * S;
  const bootW = 0.126 * S;
  const soleH = 0.030 * S;
  const bootShaftTopY = floorY + 0.275 * S;
  const kneeY = floorY + 0.43 * S;
  const hipY = floorY + 0.61 * S;
  const waistY = floorY + 0.72 * S;
  const bibTopY = waistY + 0.29 * bibHeight * S;
  const strapArchY = bibTopY + 0.155 * S;

  const hipHalfW = 0.185 * S;
  const hipHalfD = 0.115 * S;
  const waistHalfW = 0.168 * S;
  const waistHalfD = 0.105 * S;
  const chestHalfW = 0.158 * S;
  const chestHalfD = 0.098 * S;

  const pocketW = 0.178 * S;
  const pocketH = 0.122 * S;
  const pocketD = 0.042 * S;
  const pocketCenterY = waistY + (bibTopY - waistY) * 0.54;
  const pocketBackZ = chestHalfD - 0.006 * S;
  const pocketFrontZ = pocketBackZ + pocketD;

  const postZ = -0.162 * S;
  const postW = 0.056 * S;
  const crossbarY = strapArchY - 0.018 * S;
  const rAnkle = 0.058 * S;
  const rKnee = 0.068 * S;
  const rThigh = 0.084 * S;
  const rBeacon = 0.020 * S;
  const rRivet = 0.0075 * S;

  const L = strictLayout({
    S,
    plinthH,
    plinthW,
    plinthD,
    footH,
    floorY,
    bootCenterX,
    bootLen,
    bootW,
    soleH,
    bootShaftTopY,
    kneeY,
    hipY,
    waistY,
    bibTopY,
    strapArchY,
    hipHalfW,
    hipHalfD,
    waistHalfW,
    waistHalfD,
    chestHalfW,
    chestHalfD,
    pocketW,
    pocketH,
    pocketD,
    pocketCenterY,
    pocketBackZ,
    pocketFrontZ,
    postZ,
    postW,
    crossbarY,
    rAnkle,
    rKnee,
    rThigh,
    rBeacon,
    rRivet
  });

  const matWader = makeMat('mat_wader_body', 'primary_surface', {
    color: pal.wader,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    weathering: roleProfile.weatheringPreset
  });
  const matWaderDark = makeMat('mat_wader_patch', 'secondary_trim', {
    color: pal.waderDark,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBoot = makeMat('mat_wader_boot', 'secondary_trim', {
    color: pal.boot,
    roughness: 0.78,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber',
    weathering: 'subtle'
  });
  const matRand = makeMat('mat_boot_rand', 'secondary_trim', {
    color: pal.rand,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matStrap = makeMat('mat_wader_strap', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth'
  });
  const matLeather = makeMat('mat_wader_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.70,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_wader_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_wader_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.86
  });
  const matLure = makeMat('mat_wader_lure', 'cloth_accent', {
    color: lureHex,
    roughness: 0.38,
    metalness: 0.08
  });
  const matBeacon = makeMat('mat_wader_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.marsh_olive;
    const bHex = rHex(applied.accentColor, p.beacon);
    const lHex = rHex(applied.accentColor, p.lure);
    if (matByName.mat_wader_body) matByName.mat_wader_body.color.set(p.wader);
    if (matByName.mat_wader_patch) matByName.mat_wader_patch.color.set(p.waderDark);
    if (matByName.mat_wader_boot) matByName.mat_wader_boot.color.set(p.boot);
    if (matByName.mat_boot_rand) matByName.mat_boot_rand.color.set(p.rand);
    if (matByName.mat_wader_strap) matByName.mat_wader_strap.color.set(p.strap);
    if (matByName.mat_wader_leather) matByName.mat_wader_leather.color.set(p.leather);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_wader_brass) matByName.mat_wader_brass.color.set(p.brass);
    if (matByName.mat_wader_iron) matByName.mat_wader_iron.color.set(p.iron);
    if (matByName.mat_wader_lure) matByName.mat_wader_lure.color.set(lHex);
    if (matByName.mat_wader_beacon) {
      matByName.mat_wader_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_wader_beacon, bHex, 0.14);
      setNightEmissive(matByName.mat_wader_beacon, bHex, 1.35);
    }
  });

  // ---- 1. Optional Cozy Cedar Boot-Drying Stand ----
  const standMeshes = [];
  if (hasDryingStand) {
    const frameH = L.plinthH - L.footH;
    const frameGeo = makeRecessedPanel(L.plinthW, frameH, L.plinthD, 0.036 * S, frameH * 0.45, 0.008 * S, { upAxis: '+y' });
    const frameMesh = markNamedPart(makeMesh('stand_drip_plinth', frameGeo, matWood));
    frameMesh.position.set(0, L.footH + frameH * 0.5, -0.015 * S);
    animGroup.add(frameMesh);
    standMeshes.push(frameMesh);
    frameGeo.dispose();

    const footGeo = makeRoundedBox(0.068 * S, L.footH, 0.068 * S, 0.006 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBoot);
        foot.position.set(sx * (L.plinthW * 0.5 - 0.052 * S), L.footH * 0.5, -0.015 * S + sz * (L.plinthD * 0.5 - 0.052 * S));
        animGroup.add(foot);
        standMeshes.push(foot);
      }
    }
    footGeo.dispose();

    const slatGeo = makeRoundedBox(L.plinthW - 0.088 * S, 0.012 * S, 0.052 * S, 0.004 * S, 1, 2.3);
    for (let si = 0; si < 5; si++) {
      const slat = makeMesh(`stand_slat_${si + 1}`, slatGeo, matWood);
      const szPos = -0.015 * S + (si - 2) * 0.072 * S;
      slat.position.set(0, L.plinthH - 0.007 * S, szPos);
      animGroup.add(slat);
      standMeshes.push(slat);
    }
    slatGeo.dispose();

    const postH = L.crossbarY - L.plinthH + 0.03 * S;
    const postGeo = makeRoundedBox(L.postW, postH, L.postW, 0.011 * S, 2, 2.4, 0.90);
    const postMesh = markNamedPart(makeMesh('stand_rear_post', postGeo, matWood));
    postMesh.position.set(0, L.plinthH + postH * 0.5 - 0.012 * S, L.postZ);
    animGroup.add(postMesh);
    standMeshes.push(postMesh);
    postGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.044 * S, L.postW + 0.022 * S, 0.008 * S, 1, 2.8));
    const baseCollar = makeMesh('stand_post_bracket', collarGeo, matIron);
    baseCollar.position.set(0, L.plinthH + 0.022 * S, L.postZ);
    animGroup.add(baseCollar);
    standMeshes.push(baseCollar);
    collarGeo.dispose();

    const barW = 0.34 * S;
    const barGeo = makeRoundedBox(barW, 0.044 * S, 0.048 * S, 0.010 * S, 2, 2.4);
    const crossbar = markNamedPart(makeMesh('stand_crossbar', barGeo, matWood));
    crossbar.position.set(0, L.crossbarY, L.postZ + 0.008 * S);
    animGroup.add(crossbar);
    standMeshes.push(crossbar);
    barGeo.dispose();

    const pegGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.020 * S, 0.03 * S],
      [0.016 * S, 0.125 * S],
      [0.023 * S, 0.148 * S],
      [0.021 * S, 0.168 * S],
      [0, 0.174 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      const peg = makeMesh(`stand_hanger_peg_${sx > 0 ? 'l' : 'r'}`, pegGeo, matWood);
      peg.rotation.x = Math.PI * 0.5;
      peg.position.set(sx * 0.108 * S, L.crossbarY, L.postZ + 0.018 * S);
      animGroup.add(peg);
      standMeshes.push(peg);
    }
    pegGeo.dispose();

    const sideHook = makeStrutBetween(
      'stand_side_hook',
      [-barW * 0.48, L.crossbarY, L.postZ + 0.008 * S],
      [-barW * 0.58, L.crossbarY + 0.032 * S, L.postZ + 0.035 * S],
      [0.007 * S, 0.006 * S],
      matBrass,
      { embed: 0.010 * S, parent: animGroup }
    );
    standMeshes.push(sideHook);
  }

  // ---- 2. Chunky Vulcanized Rubber Boots (Left +X, Right -X) ----
  const solePts = [
    [-L.bootW * 0.42, -L.bootLen * 0.36],
    [L.bootW * 0.42, -L.bootLen * 0.36],
    [L.bootW * 0.45, -L.bootLen * 0.08],
    [L.bootW * 0.52, L.bootLen * 0.24],
    [L.bootW * 0.44, L.bootLen * 0.52],
    [0, L.bootLen * 0.62],
    [-L.bootW * 0.44, L.bootLen * 0.52],
    [-L.bootW * 0.52, L.bootLen * 0.24],
    [-L.bootW * 0.45, -L.bootLen * 0.08]
  ];
  const soleGeo = makeBeveledExtrude(solePts, L.soleH, 0.006 * S, {
    axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2
  });
  const randGeo = makeBeveledExtrude(solePts.map(([px, pz]) => [px * 1.03, pz * 1.02]), 0.022 * S, 0.005 * S, {
    axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 1
  });
  const vampGeo = makeSmoothBlob(0.068 * S, {
    wSeg: 14, hSeg: 10, amp: 0.025, freq: 2.2, scaleX: 0.90, scaleY: 0.66, scaleZ: 1.55, seed: 11
  });
  const shaftGeo = makeLatheProfile([
    [0, 0],
    [L.rAnkle * 0.96, 0],
    [L.rAnkle * 1.02, 0.04 * S],
    [L.rAnkle * 0.94, 0.11 * S],
    [L.rAnkle * 1.12, 0.195 * S],
    [L.rAnkle * 1.18, 0.228 * S],
    [0, 0.228 * S]
  ], 16);
  const cuffGeo = makeLatheProfile([
    [0, 0],
    [L.rAnkle * 1.24, 0],
    [L.rAnkle * 1.30, 0.018 * S],
    [L.rAnkle * 1.24, 0.036 * S],
    [0, 0.036 * S]
  ], 16);
  const heelSpurGeo = makeRoundedBox(0.026 * S, 0.028 * S, 0.026 * S, 0.006 * S, 1, 2.4);
  const lugGeo = makeRoundedBox(L.bootW * 0.78, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.2);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bootGroup = markNamedPart(makeOffsetGroup(animGroup, `boot_group_${tag}`, {
      pos: [sx * L.bootCenterX, L.floorY, 0.02 * S],
      rot: [0, sx * 0.13, 0]
    }));

    const soleMesh = makeMesh(`boot_sole_${tag}`, soleGeo, matBoot);
    soleMesh.position.set(0, L.soleH * 0.5, 0);
    bootGroup.add(soleMesh);

    for (let li = 0; li < 4; li++) {
      const lug = makeMesh(`boot_lug_${tag}_${li + 1}`, lugGeo, matIron);
      lug.position.set(0, 0.005 * S, (-0.062 + li * 0.052) * S);
      bootGroup.add(lug);
    }

    const randMesh = makeMesh(`boot_rand_${tag}`, randGeo, matRand);
    randMesh.position.set(0, L.soleH + 0.008 * S, 0);
    bootGroup.add(randMesh);

    const vampMesh = makeMesh(`boot_vamp_${tag}`, vampGeo, matBoot);
    vampMesh.position.set(0, L.soleH + 0.042 * S, 0.036 * S);
    bootGroup.add(vampMesh);

    const shaftMesh = makeMesh(`boot_shaft_${tag}`, shaftGeo, matBoot);
    shaftMesh.position.set(0, L.soleH + 0.024 * S, -0.022 * S);
    bootGroup.add(shaftMesh);

    const cuffMesh = makeMesh(`boot_cuff_${tag}`, cuffGeo, matRand);
    cuffMesh.position.set(0, L.bootShaftTopY - L.floorY - 0.022 * S, -0.022 * S);
    bootGroup.add(cuffMesh);

    const heelSpur = makeMesh(`boot_heel_spur_${tag}`, heelSpurGeo, matRand);
    heelSpur.position.set(0, L.soleH + 0.026 * S, -0.088 * S);
    bootGroup.add(heelSpur);

    const laceHook = makeMesh(`boot_lace_hook_${tag}`, new THREE.SphereGeometry(0.009 * S, 8, 6), matBrass);
    laceHook.position.set(0, L.bootShaftTopY - L.floorY - 0.004 * S, 0.052 * S);
    bootGroup.add(laceHook);
  }
  soleGeo.dispose();
  randGeo.dispose();
  vampGeo.dispose();
  shaftGeo.dispose();
  cuffGeo.dispose();
  heelSpurGeo.dispose();
  lugGeo.dispose();

  // ---- 3. Sculpted Waterproof Legs, Knee Pads & Hip Gusset ----
  const kneePadGeo = makeRoundedBox(0.098 * S, 0.118 * S, 0.032 * S, 0.012 * S, 2, 2.5);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const legPath = [
      [sx * L.bootCenterX, L.bootShaftTopY - 0.03 * S, 0.0],
      [sx * (L.bootCenterX * 0.94), L.kneeY, 0.010 * S],
      [sx * (L.bootCenterX * 0.80), L.hipY + 0.02 * S, 0.0]
    ];
    const legStations = [
      { t: 0.0, profile: 'circle', scaleX: L.rAnkle * 1.10, scaleY: L.rAnkle * 1.06 },
      { t: 0.48, profile: 'circle', scaleX: L.rKnee * 1.08, scaleY: L.rKnee * 1.12 },
      { t: 1.0, profile: 'circle', scaleX: L.rThigh * 1.08, scaleY: L.rThigh * 1.04 }
    ];
    const legGeo = makeLoftSurface(legPath, legStations, {
      tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1]
    });
    const legMesh = markNamedPart(makeMesh(`wader_leg_${tag}`, legGeo, matWader));
    animGroup.add(legMesh);
    legGeo.dispose();

    const kneePad = makeMesh(`wader_knee_pad_${tag}`, kneePadGeo, matWaderDark);
    kneePad.position.set(sx * (L.bootCenterX * 0.94), L.kneeY, L.rKnee * 0.94 + 0.010 * S);
    kneePad.rotation.y = sx * 0.10;
    animGroup.add(kneePad);

    for (const rx of [-1, 1]) {
      for (const ry of [-1, 1]) {
        const rv = makeMesh(`knee_rivet_${tag}_${rx > 0 ? 'a' : 'b'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(
          sx * (L.bootCenterX * 0.94) + rx * 0.036 * S,
          L.kneeY + ry * 0.044 * S,
          L.rKnee * 0.94 + 0.025 * S
        );
        animGroup.add(rv);
      }
    }
  }
  kneePadGeo.dispose();

  const hipGeo = makeRoundedBox(L.hipHalfW * 2.0, 0.165 * S, L.hipHalfD * 2.0, 0.046 * S, 2, 2.35, 0.94);
  const hipMesh = markNamedPart(makeMesh('wader_hip_gusset', hipGeo, matWader));
  hipMesh.position.set(0, L.hipY + 0.042 * S, 0);
  animGroup.add(hipMesh);
  hipGeo.dispose();

  // ---- 4. Chest Bib Torso, Hollow Liner Top & Wading Belt ----
  const bibPath = [
    [0, L.hipY + 0.05 * S, 0],
    [0, L.waistY, 0.004 * S],
    [0, L.waistY + (L.bibTopY - L.waistY) * 0.55, 0.006 * S],
    [0, L.bibTopY, 0.0]
  ];
  const bibStations = [
    { t: 0.0, profile: 'circle', scaleX: L.hipHalfW * 0.98, scaleY: L.hipHalfD * 0.98 },
    { t: 0.34, profile: 'circle', scaleX: L.waistHalfW, scaleY: L.waistHalfD },
    { t: 0.72, profile: 'circle', scaleX: L.chestHalfW * 1.03, scaleY: L.chestHalfD * 1.04 },
    { t: 1.0, profile: 'circle', scaleX: L.chestHalfW * 0.95, scaleY: L.chestHalfD * 0.92 }
  ];
  const bibGeo = makeLoftSurface(bibPath, bibStations, {
    tubularSeg: 14, radialSeg: 20, normalHint: [1, 0, 0], binormalHint: [0, 0, 1]
  });
  const bibMesh = markNamedPart(makeMesh('wader_chest_bib', bibGeo, matWader));
  animGroup.add(bibMesh);
  bibGeo.dispose();

  const topTrimPts = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    topTrimPts.push([
      Math.cos(a) * L.chestHalfW * 0.94,
      L.bibTopY + (Math.sin(a) > 0 ? 0.010 * S : -0.006 * S),
      Math.sin(a) * L.chestHalfD * 0.91
    ]);
  }
  const topTrimGeo = makeTaperedTube(topTrimPts, 0.013 * S, 24, 8, { closed: true });
  const topTrimMesh = makeMesh('wader_top_trim', topTrimGeo, matWaderDark);
  animGroup.add(topTrimMesh);
  topTrimGeo.dispose();

  const linerGeo = makeLatheProfile([
    [0, 0],
    [0.088 * S, 0],
    [0.092 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 16, [1.45, 1.0, 0.85]);
  const linerMesh = makeMesh('wader_inner_liner', linerGeo, matStrap);
  linerMesh.position.set(0, L.bibTopY - 0.004 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Wading belt + chunky front buckle + 4 keeper loops
  const beltPts = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    beltPts.push([
      Math.cos(a) * (L.waistHalfW + 0.011 * S),
      L.waistY,
      Math.sin(a) * (L.waistHalfD + 0.011 * S) + 0.004 * S
    ]);
  }
  const beltGeo = makeTaperedTube(beltPts, 0.022 * S, 24, 8, {
    closed: true, profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0]
  });
  const beltMesh = markNamedPart(makeMesh('wader_belt', beltGeo, matStrap));
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const beltBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.052 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  const beltBuckle = markNamedPart(makeMesh('wader_belt_buckle', beltBuckleGeo, matBrass));
  beltBuckle.position.set(0, L.waistY, L.waistHalfD + 0.019 * S);
  animGroup.add(beltBuckle);
  beltBuckleGeo.dispose();

  const buckleBar = makeMesh('wader_belt_buckle_bar', makeRoundedBox(0.034 * S, 0.030 * S, 0.028 * S, 0.005 * S, 1, 2.6), matIron);
  buckleBar.position.set(0, L.waistY, L.waistHalfD + 0.022 * S);
  animGroup.add(buckleBar);

  const loopGeo = makeRoundedBox(0.016 * S, 0.058 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  for (const [lTag, ang] of [['fl', 0.95], ['fr', 2.19], ['bl', -0.95], ['br', -2.19]]) {
    const lp = makeMesh(`wader_belt_loop_${lTag}`, loopGeo, matWaderDark);
    lp.position.set(
      Math.cos(ang) * (L.waistHalfW + 0.014 * S),
      L.waistY,
      Math.sin(ang) * (L.waistHalfD + 0.014 * S) + 0.004 * S
    );
    lp.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(lp);
  }
  loopGeo.dispose();

  // ---- 5. Interactive Front Waterproof Chest Pocket + Emblem Decal ----
  const pocketGeo = makeRecessedPanel(L.pocketW, L.pocketH, L.pocketD, 0.017 * S, L.pocketD * 0.68, 0.008 * S, { upAxis: '+z' });
  const pocketMesh = markNamedPart(makeMesh('chest_pocket_base', pocketGeo, matWaderDark));
  pocketMesh.position.set(0, L.pocketCenterY, L.pocketBackZ + L.pocketD * 0.5);
  animGroup.add(pocketMesh);
  pocketGeo.dispose();

  const flyTinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.052 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const flyTin = makeMesh('pocket_fly_tin', flyTinGeo, matBrass);
  flyTin.position.set(-0.026 * S, L.pocketCenterY - 0.012 * S, L.pocketBackZ + 0.022 * S);
  flyTin.rotation.z = 0.08;
  animGroup.add(flyTin);
  flyTinGeo.dispose();

  const bobberGeo = new THREE.SphereGeometry(0.017 * S, 10, 8);
  const bobber = makeMesh('pocket_bobber', bobberGeo, matLure);
  bobber.position.set(0.042 * S, L.pocketCenterY - 0.010 * S, L.pocketBackZ + 0.022 * S);
  animGroup.add(bobber);
  bobberGeo.dispose();

  const flapHingeY = L.pocketCenterY + L.pocketH * 0.5;
  const pocketFlapPivot = markNamedPart(mountPivotAtLocal('pocket_flap_pivot', animGroup, [0, flapHingeY, L.pocketFrontZ - 0.004 * S], {
    role: 'pocket_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const pocketFlapOffset = makeOffsetGroup(pocketFlapPivot, 'pocket_flap_offset', {
    rot: [-openAmount * 1.45, 0, 0]
  });

  const flapH = 0.068 * S;
  const flapGeo = makeRoundedBox(L.pocketW + 0.010 * S, flapH, 0.016 * S, 0.007 * S, 2, 2.5);
  const flapMesh = markNamedPart(makeMesh('chest_pocket_flap', flapGeo, matWader));
  flapMesh.position.set(0, -flapH * 0.44, 0.006 * S);
  pocketFlapOffset.add(flapMesh);
  flapGeo.dispose();

  const snapGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.008 * S, 10);
  const snapMesh = makeMesh('chest_pocket_snap', snapGeo, matBrass);
  snapMesh.rotation.x = Math.PI * 0.5;
  snapMesh.position.set(0, -flapH * 0.72, 0.015 * S);
  pocketFlapOffset.add(snapMesh);
  snapGeo.dispose();

  const matEmblem = makeCanvasDecal('mat_wader_emblem', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#3B2A1A';
    ctx2d.beginPath();
    ctx2d.roundRect(8, 8, w - 16, h - 16, 18);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = '#E2C285';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.46, h * 0.42, 34, 15, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.62, h * 0.42);
    ctx2d.lineTo(w * 0.74, h * 0.27);
    ctx2d.lineTo(w * 0.74, h * 0.57);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('COZY ANGLER', w * 0.5, h * 0.80, w - 36);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.05 });
  mountSurfaceDecal('chest_emblem_patch', flapMesh, matEmblem, [0.118 * S, 0.044 * S], {
    face: '+z',
    offsetUV: [0, 0.006 * S],
    surfaceOffset: 0.0045 * S,
    parent: pocketFlapOffset
  });

  // ---- 6. Suspender Straps, Quick-Release Buckles & Rear Leather H-Back Yoke ----
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const strapTabGeo = makeRoundedBox(0.036 * S, 0.038 * S, 0.014 * S, 0.005 * S, 1, 2.4);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strapX = sx * 0.106 * S;
    const frontZ = L.chestHalfD * 0.84;
    const backZ = -L.chestHalfD * 0.84;

    const strapPts = [
      [strapX, L.bibTopY - 0.015 * S, frontZ],
      [strapX * 1.03, L.bibTopY + 0.068 * S, frontZ * 0.72],
      [strapX * 1.02, L.strapArchY, 0.005 * S],
      [strapX * 0.96, L.bibTopY + 0.062 * S, backZ * 0.75],
      [strapX * 0.82, L.bibTopY - 0.025 * S, backZ]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.022 * S, 18, 8, {
      profile: 'strap', aspect: 0.28, normalHint: [0, 0, 1]
    });
    const strapMesh = markNamedPart(makeMesh(`suspender_strap_${tag}`, strapGeo, matStrap));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const buckleMesh = markNamedPart(makeMesh(`suspender_buckle_${tag}`, buckleGeo, matIron));
    buckleMesh.position.set(strapX, L.bibTopY + 0.016 * S, frontZ + 0.005 * S);
    animGroup.add(buckleMesh);

    const tabMesh = makeMesh(`suspender_tab_${tag}`, strapTabGeo, matLeather);
    tabMesh.position.set(strapX, L.bibTopY - 0.016 * S, frontZ + 0.003 * S);
    animGroup.add(tabMesh);

    const tabRivet = makeMesh(`suspender_rivet_${tag}`, rivetGeo, matBrass);
    tabRivet.position.set(strapX, L.bibTopY - 0.022 * S, frontZ + 0.011 * S);
    animGroup.add(tabRivet);
  }
  buckleGeo.dispose();
  strapTabGeo.dispose();

  // Rear leather H-back divider yoke + brass rivets + rear D-ring (Back-3/4 focal detail)
  const backYokeZ = -L.chestHalfD * 0.88 - 0.006 * S;
  const backYokeY = L.bibTopY - 0.016 * S;
  const yokeGeo = makeRoundedBox(0.185 * S, 0.068 * S, 0.016 * S, 0.007 * S, 2, 2.4);
  const yokeMesh = markNamedPart(makeMesh('rear_leather_yoke', yokeGeo, matLeather));
  yokeMesh.position.set(0, backYokeY, backYokeZ);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  for (const rx of [-1, 1]) {
    for (const ry of [-1, 1]) {
      const rv = makeMesh(`yoke_rivet_${rx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(rx * 0.072 * S, backYokeY + ry * 0.018 * S, backYokeZ - 0.008 * S);
      animGroup.add(rv);
    }
  }
  const rearDRing = makeMesh('rear_gear_dring', new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 12), matBrass);
  rearDRing.position.set(0, backYokeY - 0.044 * S, backYokeZ - 0.004 * S);
  animGroup.add(rearDRing);

  // ---- 7. Hero Asymmetry: Chest Fly-Patch, Clip-On Beacon & Right Hip Gear Pouch ----
  const flyPatchGeo = makeRoundedBox(0.058 * S, 0.046 * S, 0.016 * S, 0.006 * S, 1, 2.2);
  const flyPatch = markNamedPart(makeMesh('chest_fly_patch', flyPatchGeo, matLeather));
  flyPatch.position.set(0.118 * S, L.pocketCenterY + 0.036 * S, L.chestHalfD * 0.72 + 0.008 * S);
  flyPatch.rotation.set(0, 0.48, -0.05 + (rand() - 0.5) * 0.05);
  animGroup.add(flyPatch);
  flyPatchGeo.dispose();

  const flyGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
  for (let fi = 0; fi < 2; fi++) {
    const fly = makeMesh(`chest_fly_lure_${fi + 1}`, flyGeo, fi === 0 ? matLure : matBrass);
    fly.position.set(
      (0.114 + fi * 0.016) * S,
      L.pocketCenterY + (0.044 - fi * 0.014) * S,
      L.chestHalfD * 0.72 + 0.019 * S
    );
    fly.rotation.set(0.2, 0.48, 0.4 + fi * 0.5);
    animGroup.add(fly);
  }
  flyGeo.dispose();

  // Clip-on waterproof LED angler beacon (left upper strap D-ring, localized night accent)
  const chestDRing = makeMesh('chest_clip_dring', new THREE.TorusGeometry(0.015 * S, 0.004 * S, 8, 12), matBrass);
  chestDRing.position.set(-0.108 * S, L.bibTopY - 0.044 * S, L.chestHalfD * 0.86 + 0.006 * S);
  animGroup.add(chestDRing);

  const beaconHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.048 * S, 0.026 * S, 0.008 * S, 1, 2.6));
  const beaconHousing = markNamedPart(makeMesh('angler_beacon_housing', beaconHousingGeo, matIron));
  beaconHousing.position.set(-0.108 * S, L.bibTopY - 0.072 * S, L.chestHalfD * 0.86 + 0.010 * S);
  beaconHousing.rotation.z = 0.06;
  animGroup.add(beaconHousing);
  beaconHousingGeo.dispose();

  const beaconLensGeo = new THREE.SphereGeometry(L.rBeacon * 0.66, 12, 10);
  const beaconLens = markNamedPart(makeMesh('angler_beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.position.set(-0.108 * S, L.bibTopY - 0.074 * S, L.chestHalfD * 0.86 + 0.022 * S);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // Right hip asymmetric leather tackle pouch + hanging brass forceps
  const hipPouchX = -(L.waistHalfW + 0.028 * S);
  const hipPouchGeo = makeRoundedBox(0.056 * S, 0.098 * S, 0.088 * S, 0.012 * S, 2, 2.4);
  const hipPouch = markNamedPart(makeMesh('hip_tackle_pouch', hipPouchGeo, matLeather));
  hipPouch.position.set(hipPouchX, L.waistY - 0.036 * S, 0.012 * S);
  hipPouch.rotation.z = -0.06;
  animGroup.add(hipPouch);
  hipPouchGeo.dispose();

  const hipPouchSnap = makeMesh('hip_pouch_snap', rivetGeo, matBrass);
  hipPouchSnap.position.set(hipPouchX - 0.029 * S, L.waistY - 0.034 * S, 0.012 * S);
  animGroup.add(hipPouchSnap);

  const forcepsTop = [hipPouchX - 0.012 * S, L.waistY - 0.068 * S, 0.064 * S];
  const forcepsTip = [hipPouchX - 0.018 * S, L.waistY - 0.148 * S, 0.072 * S];
  makeStrutBetween('hip_forceps_shaft', forcepsTop, forcepsTip, [0.0045 * S, 0.0025 * S], matBrass, {
    embed: 0.004 * S, parent: animGroup
  });
  const forcepsLoop = makeMesh('hip_forceps_loop', new THREE.TorusGeometry(0.012 * S, 0.003 * S, 8, 12), matBrass);
  forcepsLoop.position.set(forcepsTop[0], forcepsTop[1] + 0.006 * S, forcepsTop[2]);
  forcepsLoop.rotation.y = Math.PI * 0.5;
  animGroup.add(forcepsLoop);

  rivetGeo.dispose();

  // ---- 8. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.pocketCenterY, L.pocketBackZ + 0.024 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-0.108 * S, L.bibTopY - 0.044 * S, L.chestHalfD * 0.86 + 0.022 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [hipPouchX - 0.034 * S, L.waistY, 0.012 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_fishing_waders',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  if (hasDryingStand && standMeshes.length > 0) {
    addAutoCollider(standMeshes, {
      name: 'col_drying_stand',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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