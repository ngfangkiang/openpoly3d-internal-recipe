// Asset: wooden_plant_label_stake | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Cozy artisan wooden garden plant label stake with botanical decal, twine wrap, solar marker cap, and optional herb sprout bed.

export const meta = {
  id: 'wooden_plant_label_stake',
  name: 'Wooden Plant Label Stake',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'readable_signage', 'customizable_colorway', 'garden_marker'],
  sceneTags: ['garden', 'plant', 'label', 'stake', 'signage', 'wood', 'herb', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the label plaque for small garden clips, ornaments, or perched insects',
    slot_1: 'Front-left soil space beside the stake for a small stone, seed packet, or potted sprout'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_herb',
      options: ['cedar_herb', 'weathered_birch', 'slate_botanical']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stakeHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.38,
      max: 0.85,
      step: 0.04
    },
    plaqueStyle: {
      type: 'select',
      group: 'structure',
      default: 't_plaque',
      options: ['t_plaque', 'angled_board', 'framed_slate']
    },
    hasSproutCluster: {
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
      label: 'Cedar Herb T-Stake',
      values: { colorway: 'cedar_herb', accentColor: '', stakeHeight: 0.58, plaqueStyle: 't_plaque', hasSproutCluster: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Marker',
      values: { colorway: 'weathered_birch', accentColor: '', stakeHeight: 0.40, plaqueStyle: 't_plaque', hasSproutCluster: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Botanical Slate',
      values: { colorway: 'slate_botanical', accentColor: '', stakeHeight: 0.82, plaqueStyle: 'framed_slate', hasSproutCluster: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Solar Firefly Stake',
      values: { colorway: 'cedar_herb', accentColor: '#FF9E2C', stakeHeight: 0.62, plaqueStyle: 'framed_slate', hasSproutCluster: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Angled Nursery Board',
      values: { colorway: 'weathered_birch', accentColor: '#56A846', stakeHeight: 0.52, plaqueStyle: 'angled_board', hasSproutCluster: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'terracotta_herb_planter',
    'wooden_watering_can',
    'garden_seed_crate',
    'brass_solar_path_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
    wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_herb', 'weathered_birch', 'slate_botanical'], 'cedar_herb');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stakeHeight = clamp(options.stakeHeight, 0.38, 0.85, 0.58);
  const plaqueStyle = pick(options.plaqueStyle, ['t_plaque', 'angled_board', 'framed_slate'], 't_plaque');
  const hasSproutCluster = options.hasSproutCluster !== undefined ? Boolean(options.hasSproutCluster) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, stakeHeight, plaqueStyle, hasSproutCluster, nightMode, scale: scaleVal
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
    cedar_herb: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      board: '#FFF6E5',
      ink: '#4A311D',
      brass: '#D4A24C',
      twine: '#C9B18A',
      soil: '#5E4634',
      pebble: '#7A828E',
      leaf: '#56A846',
      glow: '#FF9E2C',
      labelTitle: 'ROSEMARY',
      labelSub: 'FULL SUN · HERB'
    },
    weathered_birch: {
      wood: '#C8A986',
      woodDark: '#8F7152',
      board: '#F7EFE0',
      ink: '#3E332A',
      brass: '#B89B5E',
      twine: '#B8A482',
      soil: '#65503E',
      pebble: '#8B929B',
      leaf: '#3B8C5A',
      glow: '#FFD166',
      labelTitle: 'LAVENDER',
      labelSub: 'DRY SOIL · PERENNIAL'
    },
    slate_botanical: {
      wood: '#7A5032',
      woodDark: '#4D311E',
      board: '#333B45',
      ink: '#FFF6E5',
      brass: '#E0AE52',
      twine: '#C4A87E',
      soil: '#503B2C',
      pebble: '#6E7682',
      leaf: '#4E9E52',
      glow: '#00E5FF',
      labelTitle: 'SWEET BASIL',
      labelSub: 'WATER DAILY · CULINARY'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_herb;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const stakeH = stakeHeight * S;
  const stakeW = 0.056 * S;
  const stakeD = 0.026 * S;
  const tipH = 0.085 * S;
  const plaqueW = (plaqueStyle === 'framed_slate' ? 0.34 : 0.30) * S;
  const plaqueH = (plaqueStyle === 'framed_slate' ? 0.175 : 0.145) * S;
  const plaqueD = (plaqueStyle === 'framed_slate' ? 0.032 : 0.024) * S;
  const plaqueCenterY = stakeH - plaqueH * 0.32;
  const plaqueTiltRad = plaqueStyle === 'angled_board' ? 0.46 : 0.16;
  const moundR = 0.145 * S;
  const moundH = 0.068 * S;
  const rLamp = 0.021 * S;
  const rRivet = 0.0085 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, stakeH, stakeW, stakeD, tipH,
    plaqueW, plaqueH, plaqueD, plaqueCenterY, plaqueTiltRad,
    moundR, moundH, rLamp, rRivet, smooth
  });

  const matWood = makeMat('mat_stake_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_stake_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matBoard = makeMat('mat_plaque_board', 'primary_surface', {
    color: pal.board, roughness: 0.80, metalness: 0.03
  });
  const matBrass = makeMat('mat_stake_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTwine = makeMat('mat_stake_twine', 'cloth_accent', {
    color: pal.twine, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matSoil = makeMat('mat_garden_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.02
  });
  const matPebble = makeMat('mat_garden_pebble', 'stone_mineral', {
    color: pal.pebble, roughness: 0.88, metalness: 0.03
  });
  const matLeaf = makeMat('mat_herb_leaf', 'organic_skin', {
    color: pal.leaf, roughness: 0.46, metalness: 0.02
  });
  const matGlow = makeMat('mat_solar_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_herb;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stake_wood) matByName.mat_stake_wood.color.set(p.wood);
    if (matByName.mat_stake_wood_dark) matByName.mat_stake_wood_dark.color.set(p.woodDark);
    if (matByName.mat_plaque_board) matByName.mat_plaque_board.color.set(p.board);
    if (matByName.mat_stake_brass) matByName.mat_stake_brass.color.set(p.brass);
    if (matByName.mat_stake_twine) matByName.mat_stake_twine.color.set(p.twine);
    if (matByName.mat_garden_soil) matByName.mat_garden_soil.color.set(p.soil);
    if (matByName.mat_garden_pebble) matByName.mat_garden_pebble.color.set(p.pebble);
    if (matByName.mat_herb_leaf) matByName.mat_herb_leaf.color.set(p.leaf);
    if (matByName.mat_solar_glow) {
      matByName.mat_solar_glow.color.set(gHex);
      setDayEmissive(matByName.mat_solar_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_solar_glow, gHex, 1.45);
    }
  });

  // 1. Primary Tapered Chisel-Point Wooden Stake
  const shaftTopY = L.plaqueCenterY + L.plaqueH * 0.12;
  const stakePts = [
    [-0.011 * S, 0],
    [0.011 * S, 0],
    [L.stakeW * 0.46, L.tipH],
    [L.stakeW * 0.52, shaftTopY],
    [-L.stakeW * 0.52, shaftTopY],
    [-L.stakeW * 0.46, L.tipH]
  ];
  const stakeGeo = makeBeveledExtrude(stakePts, L.stakeD, 0.005 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
  });
  const stakeMesh = markNamedPart(makeMesh('stake_shaft', stakeGeo, matWood));
  stakeMesh.position.set(0, 0, 0);
  animGroup.add(stakeMesh);
  stakeGeo.dispose();

  // Brass ground ferrule shoe sheathing the pointed bottom tip
  const ferrulePts = [
    [-0.014 * S, 0],
    [0.014 * S, 0],
    [L.stakeW * 0.50, L.tipH * 0.88],
    [-L.stakeW * 0.50, L.tipH * 0.88]
  ];
  const ferruleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ferrulePts, L.stakeD + 0.008 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const ferruleMesh = markNamedPart(makeMesh('stake_tip_ferrule', ferruleGeo, matBrass));
  ferruleMesh.position.set(0, 0, 0);
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  // Mid-shaft decorative wooden collar ring
  const collarGeo = makeRoundedBox(L.stakeW + 0.016 * S, 0.022 * S, L.stakeD + 0.014 * S, 0.006 * S, 2, L.smooth);
  const collarMesh = markNamedPart(makeMesh('stake_collar_ring', collarGeo, matWoodDark));
  collarMesh.position.set(0, L.plaqueCenterY - L.plaqueH * 0.5 - 0.042 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Hand-wrapped jute twine around upper neck below plaque
  const twineY0 = L.plaqueCenterY - L.plaqueH * 0.5 - 0.088 * S;
  const twineY1 = L.plaqueCenterY - L.plaqueH * 0.5 - 0.048 * S;
  const rTwine = Math.hypot(L.stakeW * 0.5, L.stakeD * 0.5) + 0.003 * S;
  const twineGeo = wrapRibbonOnSurface(rTwine, twineY0, twineY1, {
    turns: 3.5, samples: 44, thickness: 0.0055 * S, width: 0.0085 * S, embed: 0.002 * S, profile: 'round'
  });
  const twineMesh = markNamedPart(makeMesh('stake_twine_wrap', twineGeo, matTwine));
  twineMesh.scale.set(1.0, 1.0, 0.72);
  animGroup.add(twineMesh);
  twineGeo.dispose();

  // Asymmetric twine knot & hanging tails on left side (+X)
  const knotGeo = makeSmoothBlob(0.011 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.0, scaleX: 1.15, scaleY: 0.9, scaleZ: 0.95, seed: 11 });
  const knotMesh = makeMesh('twine_knot', knotGeo, matTwine);
  knotMesh.position.set(L.stakeW * 0.56, (twineY0 + twineY1) * 0.5, 0.006 * S);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  const tail1Geo = makeTaperedTube([
    [L.stakeW * 0.56, (twineY0 + twineY1) * 0.5, 0.006 * S],
    [L.stakeW * 0.88, twineY0 - 0.018 * S, 0.016 * S],
    [L.stakeW * 0.96, twineY0 - 0.056 * S, 0.022 * S]
  ], [0.0045 * S, 0.0038 * S, 0.0024 * S], 10, 6);
  const tail1Mesh = makeMesh('twine_tail_1', tail1Geo, matTwine);
  animGroup.add(tail1Mesh);
  tail1Geo.dispose();

  const tail2Geo = makeTaperedTube([
    [L.stakeW * 0.56, (twineY0 + twineY1) * 0.5, 0.006 * S],
    [L.stakeW * 0.72, twineY0 - 0.028 * S, -0.008 * S],
    [L.stakeW * 0.78, twineY0 - 0.072 * S, -0.014 * S]
  ], [0.0045 * S, 0.0036 * S, 0.0022 * S], 10, 6);
  const tail2Mesh = makeMesh('twine_tail_2', tail2Geo, matTwine);
  animGroup.add(tail2Mesh);
  tail2Geo.dispose();

  // 2. Hero Label Plaque Assembly (Built unrotated for clean decal projection, then tilted)
  const plaqueGroup = makeGroup('plaque_assembly');
  plaqueGroup.position.set(0, L.plaqueCenterY, L.stakeD * 0.5 + L.plaqueD * 0.34);
  animGroup.add(plaqueGroup);

  let decalHostMesh = null;
  let decalW = L.plaqueW * 0.72;
  let decalH = L.plaqueH * 0.72;

  if (plaqueStyle === 'framed_slate') {
    const frameGeo = makeRecessedPanel(L.plaqueW, L.plaqueH, L.plaqueD, 0.022 * S, L.plaqueD * 0.45, 0.006 * S, { upAxis: '+z' });
    const frameMesh = markNamedPart(makeMesh('label_plaque_body', frameGeo, matWoodDark));
    plaqueGroup.add(frameMesh);
    frameGeo.dispose();

    const slateW = L.plaqueW - 0.048 * S;
    const slateH = L.plaqueH - 0.048 * S;
    const slateD = 0.010 * S;
    const slateGeo = makeRoundedBox(slateW, slateH, slateD, 0.004 * S, 1, L.smooth);
    decalHostMesh = markNamedPart(makeMesh('plaque_slate_insert', slateGeo, matBoard));
    decalHostMesh.position.set(0, 0, L.plaqueD * 0.14);
    plaqueGroup.add(decalHostMesh);
    slateGeo.dispose();
    decalW = slateW * 0.88;
    decalH = slateH * 0.84;

    // 4 Chunky brass corner brackets
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.028 * S, L.plaqueD + 0.008 * S, 0.004 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const cb = makeMesh(`plaque_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerGeo, matBrass);
        cb.position.set(sx * (L.plaqueW * 0.5 - 0.011 * S), sy * (L.plaqueH * 0.5 - 0.011 * S), 0.002 * S);
        plaqueGroup.add(cb);
      }
    }
    cornerGeo.dispose();

    // Pitched rain-cap eave along top edge
    const eaveGeo = makeRoundedBox(L.plaqueW + 0.032 * S, 0.018 * S, L.plaqueD + 0.036 * S, 0.006 * S, 2, L.smooth);
    const eaveMesh = markNamedPart(makeMesh('plaque_rain_eave', eaveGeo, matWood));
    eaveMesh.position.set(0, L.plaqueH * 0.5 + 0.006 * S, 0.008 * S);
    eaveMesh.rotation.x = 0.14;
    plaqueGroup.add(eaveMesh);
    eaveGeo.dispose();
  } else {
    const boardGeo = makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.010 * S, 2, L.smooth);
    decalHostMesh = markNamedPart(makeMesh('label_plaque_body', boardGeo, matBoard));
    plaqueGroup.add(decalHostMesh);
    boardGeo.dispose();

    // Upper hardwood trim bar
    const trimGeo = makeRoundedBox(L.plaqueW * 0.94, 0.016 * S, L.plaqueD + 0.008 * S, 0.005 * S, 2, L.smooth);
    const trimMesh = markNamedPart(makeMesh('plaque_top_trim', trimGeo, matWoodDark));
    trimMesh.position.set(0, L.plaqueH * 0.5 - 0.002 * S, 0);
    plaqueGroup.add(trimMesh);
    trimGeo.dispose();

    if (plaqueStyle === 'angled_board') {
      // Decorative side ear tabs & beveled support wedge
      const earGeo = makeRoundedBox(0.026 * S, L.plaqueH * 0.58, L.plaqueD * 0.85, 0.006 * S, 2, L.smooth);
      for (const sx of [-1, 1]) {
        const ear = makeMesh(`plaque_side_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matWood);
        ear.position.set(sx * (L.plaqueW * 0.5 + 0.006 * S), 0, -0.002 * S);
        plaqueGroup.add(ear);
      }
      earGeo.dispose();

      const wedgePts = [
        [-0.022 * S, -0.036 * S],
        [0.022 * S, -0.036 * S],
        [0.022 * S, 0.026 * S],
        [-0.014 * S, 0.010 * S]
      ];
      const wedgeGeo = makeBeveledExtrude(wedgePts, L.stakeW * 0.96, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 });
      const wedgeMesh = markNamedPart(makeMesh('plaque_tilt_wedge', wedgeGeo, matWoodDark));
      wedgeMesh.position.set(0, -0.006 * S, -L.plaqueD * 0.5 - 0.012 * S);
      plaqueGroup.add(wedgeMesh);
      wedgeGeo.dispose();
    }
  }

  // Twin oversized domed brass tacks flanking the front label
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const rv = makeMesh(`plaque_front_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rv.scale.set(1.0, 1.0, 0.55);
    rv.position.set(sx * (L.plaqueW * 0.43), 0, L.plaqueD * 0.5 + 0.002 * S);
    plaqueGroup.add(rv);
  }
  rivetGeo.dispose();

  // Back-3/4 Polish: Rear mounting cleat, twin carriage bolts, and stamped brass maker tag
  const cleatGeo = makeRoundedBox(L.stakeW * 1.45, L.plaqueH * 0.62, 0.018 * S, 0.005 * S, 2, L.smooth);
  const cleatMesh = markNamedPart(makeMesh('back_mount_cleat', cleatGeo, matWoodDark));
  cleatMesh.position.set(0, -0.008 * S, -L.plaqueD * 0.5 - 0.006 * S);
  plaqueGroup.add(cleatMesh);
  cleatGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.010 * S, 8);
  for (const [bIdx, by] of [[1, 0.024 * S], [2, -0.036 * S]]) {
    const bolt = makeMesh(`back_bolt_${bIdx}`, boltGeo, matBrass);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(0, by, -L.plaqueD * 0.5 - 0.015 * S);
    plaqueGroup.add(bolt);
  }
  boltGeo.dispose();

  const makerTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.026 * S, 0.006 * S, 0.003 * S, 1, 2.8));
  const makerTag = makeMesh('back_maker_tag', makerTagGeo, matBrass);
  makerTag.position.set(L.plaqueW * 0.28, -L.plaqueH * 0.24, -L.plaqueD * 0.5 - 0.002 * S);
  plaqueGroup.add(makerTag);
  makerTagGeo.dispose();

  // Asymmetric Top-Right Solar Firefly Marker Cap (Night Mode Focal Glow <= 3% Surface)
  const lampGroup = makeGroup('solar_marker_cap');
  lampGroup.position.set(-L.plaqueW * 0.34, L.plaqueH * 0.5 + 0.008 * S, 0.002 * S);
  plaqueGroup.add(lampGroup);

  const lampBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rLamp * 0.85, 0],
    [L.rLamp * 0.95, 0.008 * S],
    [L.rLamp * 0.78, 0.014 * S],
    [0, 0.014 * S]
  ], 14));
  const lampBase = markNamedPart(makeMesh('solar_cap_base', lampBaseGeo, matBrass));
  lampGroup.add(lampBase);
  lampBaseGeo.dispose();

  const lampLensGeo = makeLatheProfile([
    [0, 0.012 * S],
    [L.rLamp * 0.68, 0.012 * S],
    [L.rLamp * 0.74, 0.024 * S],
    [L.rLamp * 0.62, 0.036 * S],
    [0, 0.036 * S]
  ], 14);
  const lampLens = markNamedPart(makeMesh('solar_glow_lens', lampLensGeo, matGlow, false));
  lampGroup.add(lampLens);
  lampLensGeo.dispose();

  const lampHoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.034 * S],
    [L.rLamp * 1.15, 0.034 * S],
    [L.rLamp * 1.05, 0.042 * S],
    [L.rLamp * 0.48, 0.050 * S],
    [0, 0.052 * S]
  ], 14));
  const lampHood = markNamedPart(makeMesh('solar_cap_hood', lampHoodGeo, matBrass));
  lampGroup.add(lampHood);
  lampHoodGeo.dispose();

  const lampRingGeo = new THREE.TorusGeometry(L.rLamp * 0.78, 0.0035 * S, 6, 12);
  const lampRing = makeMesh('solar_cap_ring', lampRingGeo, matBrass);
  lampRing.rotation.x = Math.PI * 0.5;
  lampRing.position.set(0, 0.024 * S, 0);
  lampGroup.add(lampRing);
  lampRingGeo.dispose();

  // High-Res 512x256 Botanical Plant Label Decal
  const matLabelDecal = makeCanvasDecal('mat_plant_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.board;
    ctx2d.fillRect(0, 0, w, h);

    // Double botanical border
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    // Left stylized botanical herb sprig
    ctx2d.strokeStyle = pal.leaf;
    ctx2d.fillStyle = pal.leaf;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(86, h - 54);
    ctx2d.quadraticCurveTo(92, h * 0.5, 114, 58);
    ctx2d.stroke();

    for (const [lx, ly, ang] of [[86, 152, -0.7], [104, 146, 0.65], [96, 112, -0.65], [112, 106, 0.6], [106, 76, -0.4]]) {
      ctx2d.save();
      ctx2d.translate(lx, ly);
      ctx2d.rotate(ang);
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, 18, 8, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }

    // Plant Name & Care Subtext (explicit maxWidth on every fillText)
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.labelTitle, 152, h * 0.42, w - 190);

    ctx2d.fillStyle = pal.brass;
    ctx2d.fillRect(152, h * 0.58, w - 210, 4);

    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText(pal.labelSub, 152, h * 0.72, w - 190);
  }, { width: 512, height: 256, roughness: 0.68, metalness: 0.04, transparent: false });

  mountSurfaceDecal('label_front_decal', decalHostMesh, matLabelDecal, [decalW, decalH], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: plaqueGroup
  });

  // Apply reading tilt after decal mount so plaque, hardware, lamp, and decal tilt as one unit
  plaqueGroup.rotation.x = -L.plaqueTiltRad;

  // 3. Optional Loamy Soil Mound, Pebbles & Herb Sprout Cluster
  if (hasSproutCluster) {
    const moundGeo = makeLatheProfile([
      [0, 0],
      [L.moundR, 0],
      [L.moundR * 0.94, L.moundH * 0.35],
      [L.moundR * 0.66, L.moundH * 0.82],
      [L.moundR * 0.30, L.moundH],
      [0, L.moundH]
    ], 16, [1.08, 1.0, 0.92]);
    const moundMesh = markNamedPart(makeMesh('garden_soil_mound', moundGeo, matSoil));
    moundMesh.position.set(0, 0, 0);
    animGroup.add(moundMesh);
    moundGeo.dispose();

    const pebbleCoords = [
      [0.085 * S, 0.016 * S, 0.052 * S, 0.022 * S],
      [-0.078 * S, 0.018 * S, 0.044 * S, 0.019 * S],
      [0.032 * S, 0.015 * S, -0.072 * S, 0.021 * S]
    ];
    for (const [pIdx, [px, py, pz, rPebble]] of pebbleCoords.entries()) {
      const pGeo = makeSmoothBlob(rPebble, {
        wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.25, scaleY: 0.68, scaleZ: 0.95, seed: 21 + pIdx
      });
      const pebble = makeMesh(`garden_pebble_${pIdx + 1}`, pGeo, matPebble);
      pebble.position.set(px, py, pz);
      pebble.rotation.set((rand() - 0.5) * 0.15, rand() * Math.PI, (rand() - 0.5) * 0.15);
      animGroup.add(pebble);
      pGeo.dispose();
    }

    // Two curved green herb stems + 4 sculpted leaves on front-right (+X, +Z)
    const stemSpecs = [
      {
        pts: [[0.048 * S, L.moundH * 0.62, 0.032 * S], [0.076 * S, L.moundH + 0.046 * S, 0.048 * S], [0.095 * S, L.moundH + 0.096 * S, 0.056 * S]],
        leafPos: [0.095 * S, L.moundH + 0.096 * S, 0.056 * S],
        leafRotY: 0.45
      },
      {
        pts: [[-0.044 * S, L.moundH * 0.58, 0.038 * S], [-0.068 * S, L.moundH + 0.034 * S, 0.054 * S], [-0.082 * S, L.moundH + 0.072 * S, 0.064 * S]],
        leafPos: [-0.082 * S, L.moundH + 0.072 * S, 0.064 * S],
        leafRotY: -0.65
      }
    ];
    const leafGeo = makeCurvedPatch(0.052 * S, 0.030 * S, 0.005 * S, 0.25, 0.35, { segX: 6, segY: 4, oval: 1.0 });
    for (const [sIdx, st] of stemSpecs.entries()) {
      const sGeo = makeTaperedTube(st.pts, [0.0075 * S, 0.0055 * S, 0.0035 * S], 10, 6);
      const sMesh = markNamedPart(makeMesh(`herb_stem_${sIdx + 1}`, sGeo, matLeaf));
      animGroup.add(sMesh);
      sGeo.dispose();

      for (const sideSgn of [-1, 1]) {
        const leaf = makeMesh(`herb_leaf_${sIdx + 1}_${sideSgn > 0 ? 'a' : 'b'}`, leafGeo, matLeaf);
        leaf.position.set(
          st.leafPos[0] + sideSgn * 0.016 * S,
          st.leafPos[1] + 0.004 * S,
          st.leafPos[2] + 0.006 * S
        );
        leaf.rotation.set(-0.45, st.leafRotY + sideSgn * 0.72, sideSgn * 0.32);
        animGroup.add(leaf);
      }
    }
    leafGeo.dispose();
  }

  // 4. Standard Sockets & Analytical Collider
  addSocket('top_stack', plaqueGroup, [0, L.plaqueH * 0.5 + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.plaqueW * 0.34, hasSproutCluster ? L.moundH * 0.65 : 0.01 * S, 0.09 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_plant_stake',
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