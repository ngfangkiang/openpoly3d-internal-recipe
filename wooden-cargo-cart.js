// Asset: wooden_cargo_cart | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized merchant/crafting wooden cargo cart with spoked wheels, twin rear doors, optional cargo & canvas canopy.

export const meta = {
  id: 'wooden_cargo_cart',
  name: 'Wooden Cargo Cart',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cargo_transport', 'customizable_colorway'],
  sceneTags: ['cart', 'wagon', 'cargo', 'wood', 'medieval', 'merchant', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of wooden cargo bed for crates, barrels, or resource bundles',
    slot_1: 'Front-left bed cargo slot for stacked supplies or ore sacks',
    slot_2: 'Rear-right bed cargo slot for barrels or toolboxes',
    top_stack: 'Upper cargo rack or canopy crown anchor for banners or signal lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harvest_oak',
      options: ['harvest_oak', 'ironwood_guild', 'merchant_cedar']
    },
    bedLength: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.25,
      max: 1.95,
      step: 0.05
    },
    hasCargoLoad: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCanvasHoops: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Harvest Oak Supply Cart',
      values: { colorway: 'harvest_oak', bedLength: 1.55, hasCargoLoad: true, hasCanvasHoops: false, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Handcart',
      values: { colorway: 'ironwood_guild', bedLength: 1.25, hasCargoLoad: false, hasCanvasHoops: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Covered Merchant Wagon',
      values: { colorway: 'merchant_cedar', bedLength: 1.95, hasCargoLoad: true, hasCanvasHoops: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Watch Guild Cart',
      values: { colorway: 'ironwood_guild', bedLength: 1.60, hasCargoLoad: true, hasCanvasHoops: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Covered Empty Hauler',
      values: { colorway: 'merchant_cedar', bedLength: 1.45, hasCargoLoad: false, hasCanvasHoops: true, openAmount: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_supply_crate',
    'oak_storage_barrel',
    'burlap_grain_sack',
    'hanging_brass_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harvest_oak', 'ironwood_guild', 'merchant_cedar'], 'harvest_oak');
  const bedLength = clamp(options.bedLength, 1.25, 1.95, 1.55);
  const hasCargoLoad = options.hasCargoLoad !== undefined ? Boolean(options.hasCargoLoad) : true;
  const hasCanvasHoops = options.hasCanvasHoops !== undefined ? Boolean(options.hasCanvasHoops) : false;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, bedLength, hasCargoLoad, hasCanvasHoops, openAmount, nightMode, scale: scaleVal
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
    harvest_oak:    { wood: '#9C6B3F', woodDark: '#6B4526', iron: '#3A414A', brass: '#D4A24C', canvas: '#E8DCC4', rope: '#C8A878', glow: '#FF9E2C' },
    ironwood_guild: { wood: '#6E5540', woodDark: '#47362A', iron: '#2F3640', brass: '#C69A4B', canvas: '#D4CFC2', rope: '#A68C69', glow: '#FFB84D' },
    merchant_cedar: { wood: '#A85C3A', woodDark: '#733B24', iron: '#3D3B42', brass: '#E2B452', canvas: '#F2E7D3', rope: '#CFAF7E', glow: '#FF8F24' }
  };
  const pal = PALETTES[colorway] || PALETTES.harvest_oak;

  const S = scaleVal;
  const rWheel = 0.42 * S;
  const wheelW = 0.082 * S;
  const rHub = 0.095 * S;
  const rSpoke = 0.022 * S;
  const axleY = rWheel;
  const bedW = 1.06 * S;
  const bedD = bedLength * S;
  const bedFloorY = axleY + 0.13 * S;
  const bedFloorT = 0.055 * S;
  const wallH = 0.46 * S;
  const wallT = 0.044 * S;
  const wheelX = bedW * 0.5 + 0.12 * S;
  const wheelZ = -0.06 * S;
  const shaftLen = 0.90 * S;
  const shaftSpread = bedW * 0.34;
  const doorH = wallH - 0.018 * S;
  const doorHalfW = (bedW - wallT * 2 - 0.018 * S) * 0.5;
  const doorY = bedFloorY + bedFloorT + doorH * 0.5;
  const canopyRise = 0.56 * S;
  const deckTopY = bedFloorY + bedFloorT;
  const rBarrel = 0.185 * S;

  const L = strictLayout({
    S, rWheel, wheelW, rHub, rSpoke, axleY,
    bedW, bedD, bedFloorY, bedFloorT, deckTopY,
    wallH, wallT, wheelX, wheelZ, shaftLen, shaftSpread,
    doorH, doorHalfW, doorY, canopyRise, rBarrel,
    hasCargoLoad: hasCargoLoad ? 1 : 0,
    hasCanvasHoops: hasCanvasHoops ? 1 : 0
  });

  const smoothVal = roleProfile.smoothness || 2.4;

  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_cart_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal', aoAxis: 'radial_x'
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCanvas = makeMat('mat_cart_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matRope = makeMat('mat_cart_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternGlow = makeMat('mat_cart_lantern_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.05,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harvest_oak;
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_wood_dark) matByName.mat_cart_wood_dark.color.set(p.woodDark);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_canvas) matByName.mat_cart_canvas.color.set(p.canvas);
    if (matByName.mat_cart_rope) matByName.mat_cart_rope.color.set(p.rope);
    if (matByName.mat_cart_lantern_glow) {
      matByName.mat_cart_lantern_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_cart_lantern_glow, p.glow, 0.20);
      setNightEmissive(matByName.mat_cart_lantern_glow, p.glow, 1.55);
    }
  });

  // ---- 1. Undercarriage, Axle, Pull Shafts & Grounded Support Legs ----
  const axleGeo = bakeConvexEdgeHighlight(makeRoundedBox((L.wheelX + 0.08 * S) * 2, 0.095 * S, 0.095 * S, 0.016 * S, 2, smoothVal));
  const axleMesh = markNamedPart(makeMesh('cart_axle_beam', axleGeo, matWoodDark));
  axleMesh.position.set(0, L.axleY, L.wheelZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  const bolsterH = L.bedFloorY - L.axleY + 0.02 * S;
  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, bolsterH, 0.16 * S, 0.012 * S, 1, smoothVal));
  const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.085 * S, L.bedD - 0.04 * S, 0.012 * S, 1, smoothVal));
  const legH = L.bedFloorY - 0.02 * S;
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, legH, 0.068 * S, 0.010 * S, 1, smoothVal));
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.042 * S, 0.082 * S, 0.008 * S, 1, 2.8));
  const ringGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bolster = makeMesh(`cart_bolster_${tag}`, bolsterGeo, matWoodDark);
    bolster.position.set(sx * L.shaftSpread, L.axleY + bolsterH * 0.5 - 0.01 * S, L.wheelZ);
    animGroup.add(bolster);

    const stringer = makeMesh(`cart_stringer_${tag}`, stringerGeo, matWoodDark);
    stringer.position.set(sx * L.shaftSpread, L.bedFloorY - 0.032 * S, 0);
    animGroup.add(stringer);

    const shaftPts = [
      [sx * L.shaftSpread, L.bedFloorY - 0.025 * S, L.bedD * 0.5 - 0.08 * S],
      [sx * (L.shaftSpread - 0.02 * S), L.bedFloorY + 0.01 * S, L.bedD * 0.5 + L.shaftLen * 0.48],
      [sx * (L.shaftSpread - 0.04 * S), L.bedFloorY + 0.065 * S, L.bedD * 0.5 + L.shaftLen]
    ];
    const shaftGeo = makeTaperedTube(shaftPts, [0.038 * S, 0.034 * S, 0.028 * S], 12, 10, { profile: 'round', capEnds: true });
    const shaftMesh = markNamedPart(makeMesh(`cart_pull_shaft_${tag}`, shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const hitchRing = makeMesh(`cart_hitch_ring_${tag}`, ringGeo, matIron);
    hitchRing.position.set(sx * (L.shaftSpread - 0.04 * S), L.bedFloorY + 0.065 * S, L.bedD * 0.5 + L.shaftLen + 0.022 * S);
    hitchRing.rotation.x = Math.PI * 0.5;
    animGroup.add(hitchRing);

    const legZ = L.bedD * 0.5 - 0.14 * S;
    const leg = makeMesh(`cart_support_leg_${tag}`, legGeo, matWoodDark);
    leg.position.set(sx * L.shaftSpread, legH * 0.5 + 0.01 * S, legZ);
    animGroup.add(leg);

    const footShoe = makeMesh(`cart_support_shoe_${tag}`, footShoeGeo, matIron);
    footShoe.position.set(sx * L.shaftSpread, 0.021 * S, legZ);
    animGroup.add(footShoe);

    makeStrutBetween(
      `cart_leg_brace_${tag}`,
      [sx * L.shaftSpread, legH * 0.38, legZ],
      [sx * L.shaftSpread, L.bedFloorY - 0.03 * S, legZ - 0.24 * S],
      0.018 * S,
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }
  bolsterGeo.dispose(); stringerGeo.dispose(); legGeo.dispose(); footShoeGeo.dispose(); ringGeo.dispose();

  const shaftBarGeo = bakeConvexEdgeHighlight(makeRoundedBox((L.shaftSpread - 0.01 * S) * 2, 0.048 * S, 0.056 * S, 0.010 * S, 1, smoothVal));
  const shaftBar = makeMesh('cart_shaft_crossbar', shaftBarGeo, matWoodDark);
  shaftBar.position.set(0, L.bedFloorY + 0.018 * S, L.bedD * 0.5 + L.shaftLen * 0.55);
  animGroup.add(shaftBar);
  shaftBarGeo.dispose();

  const bearerGeo = makeRoundedBox(L.bedW - 0.04 * S, 0.052 * S, 0.075 * S, 0.008 * S, 1, smoothVal);
  for (const [bi, bz] of [[1, -L.bedD * 0.42], [2, 0], [3, L.bedD * 0.42]]) {
    const bearer = makeMesh(`cart_cross_bearer_${bi}`, bearerGeo, matWoodDark);
    bearer.position.set(0, L.bedFloorY - 0.018 * S, bz);
    animGroup.add(bearer);
  }
  bearerGeo.dispose();

  // ---- 2. Spoked Wooden Cart Wheels (wheel_l_pivot, wheel_r_pivot) ----
  const wheelSegs = 24;
  const makeAnnulus = (rOut, rIn, depth, bevel) => {
    const outer = [];
    const inner = [];
    for (let i = 0; i < wheelSegs; i++) {
      const a = (i / wheelSegs) * Math.PI * 2;
      outer.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
      inner.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
    }
    return makeBeveledExtrude(outer, depth, bevel, {
      axis: 'x', holes: [inner], bevelSegments: 2, smoothBevel: true
    });
  };

  const felloeGeo = bakeConvexEdgeHighlight(makeAnnulus(L.rWheel - 0.016 * S, L.rWheel - 0.078 * S, L.wheelW - 0.008 * S, 0.008 * S));
  const tireGeo = bakeConvexEdgeHighlight(makeAnnulus(L.rWheel, L.rWheel - 0.022 * S, L.wheelW, 0.006 * S));
  const hubProfile = [
    [0, -0.088 * S], [0.048 * S, -0.088 * S], [0.068 * S, -0.064 * S],
    [L.rHub, -0.036 * S], [L.rHub, 0.036 * S],
    [0.068 * S, 0.064 * S], [0.048 * S, 0.088 * S], [0, 0.088 * S]
  ];
  const hubGeo = makeLatheProfile(hubProfile, 16);
  const hubCapGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.042 * S, 0.022 * S], [0.022 * S, 0.032 * S], [0, 0.034 * S]], 12);
  const spokeLen = L.rWheel - 0.055 * S - L.rHub * 0.55;
  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSpoke * 1.45, spokeLen, L.rSpoke * 1.75, 0.005 * S, 1, 2.4));
  const rimBoltGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  const wheelPivots = {};
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sx * L.wheelX, L.axleY, L.wheelZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    wheelPivots[tag] = wPivot;

    wPivot.add(makeMesh(`wheel_felloe_${tag}`, felloeGeo, matWood));
    wPivot.add(makeMesh(`wheel_tire_${tag}`, tireGeo, matIron));

    const hub = makeMesh(`wheel_hub_${tag}`, hubGeo, matWoodDark);
    hub.rotation.z = Math.PI * 0.5;
    wPivot.add(hub);

    const hubCap = makeMesh(`wheel_hubcap_${tag}`, hubCapGeo, matBrass);
    hubCap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    hubCap.position.set(sx * 0.082 * S, 0, 0);
    wPivot.add(hubCap);

    for (let si = 0; si < 8; si++) {
      const ang = (si / 8) * Math.PI * 2;
      const midR = L.rHub * 0.55 + spokeLen * 0.5;
      const spoke = makeMesh(`wheel_spoke_${tag}_${si + 1}`, spokeGeo, matWood);
      spoke.position.set(0, Math.cos(ang) * midR, Math.sin(ang) * midR);
      spoke.rotation.x = ang;
      wPivot.add(spoke);
    }

    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi / 4) * Math.PI * 2 + Math.PI * 0.25;
      const boltR = L.rWheel - 0.046 * S;
      const bolt = makeMesh(`wheel_bolt_${tag}_${bi + 1}`, rimBoltGeo, matBrass);
      bolt.position.set(sx * (L.wheelW * 0.5 - 0.002 * S), Math.cos(ang) * boltR, Math.sin(ang) * boltR);
      wPivot.add(bolt);
    }
  }
  felloeGeo.dispose(); tireGeo.dispose(); hubGeo.dispose(); hubCapGeo.dispose(); spokeGeo.dispose(); rimBoltGeo.dispose();

  // ---- 3. Hollow Slatted Wooden Cargo Bed ----
  const plankCount = 5;
  const plankGap = 0.008 * S;
  const plankW = (L.bedW - plankGap * (plankCount - 1)) / plankCount;
  const plankGeo = makeRoundedBox(plankW, L.bedFloorT, L.bedD, 0.008 * S, 1, smoothVal);
  for (let pi = 0; pi < plankCount; pi++) {
    const px = -L.bedW * 0.5 + plankW * 0.5 + pi * (plankW + plankGap);
    const plank = makeMesh(`cart_deck_plank_${pi + 1}`, plankGeo, pi % 2 === 0 ? matWood : matWoodDark);
    plank.position.set(px, L.bedFloorY + L.bedFloorT * 0.5 + (rand() - 0.5) * 0.002 * S, 0);
    plank.rotation.z = (rand() - 0.5) * 0.012;
    animGroup.add(plank);
  }
  plankGeo.dispose();

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.wallH + 0.06 * S, 0.064 * S, 0.010 * S, 1, smoothVal));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.055 * S, 0.074 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cName = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.bedW * 0.5 - 0.022 * S);
      const pz = sz * (L.bedD * 0.5 - 0.022 * S);
      const post = makeMesh(`cart_corner_post_${cName}`, postGeo, matWoodDark);
      post.position.set(px, L.deckTopY + L.wallH * 0.5 + 0.01 * S, pz);
      animGroup.add(post);

      const brk = makeMesh(`cart_corner_bracket_${cName}`, bracketGeo, matIron);
      brk.position.set(px, L.deckTopY + L.wallH - 0.025 * S, pz);
      animGroup.add(brk);

      const rv = makeMesh(`cart_corner_rivet_${cName}`, rivetGeo, matBrass);
      rv.position.set(px + sx * 0.036 * S, L.deckTopY + L.wallH - 0.025 * S, pz + sz * 0.012 * S);
      animGroup.add(rv);
    }
  }
  postGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose();

  // Front Headboard (+Z)
  const headboardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.04 * S, L.wallH, L.wallT, 0.010 * S, 1, smoothVal));
  const headboard = markNamedPart(makeMesh('cart_headboard', headboardGeo, matWood));
  headboard.position.set(0, L.deckTopY + L.wallH * 0.5, L.bedD * 0.5 - L.wallT * 0.5);
  animGroup.add(headboard);
  headboardGeo.dispose();

  const archPts = [
    [-L.bedW * 0.44, 0], [L.bedW * 0.44, 0],
    [L.bedW * 0.34, 0.065 * S], [0, 0.092 * S], [-L.bedW * 0.34, 0.065 * S]
  ];
  const headArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.wallT + 0.012 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  const headArch = makeMesh('cart_headboard_arch', headArchGeo, matWoodDark);
  headArch.position.set(0, L.deckTopY + L.wallH - 0.008 * S, L.bedD * 0.5 - L.wallT * 0.5);
  animGroup.add(headArch);
  headArchGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_cart_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2514';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2E7D3';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUILD CARGO', w * 0.5, h * 0.44, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('NO. 04 · TRADE', w * 0.5, h * 0.74, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('cart_front_plaque', headboard, matPlaqueDecal, [0.46 * S, 0.21 * S], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Slatted Left & Right Side Walls
  const sidePlankH = 0.105 * S;
  const sidePlankGeo = makeRoundedBox(L.wallT, sidePlankH, L.bedD - 0.06 * S, 0.008 * S, 1, smoothVal);
  const stakeGeo = makeRoundedBox(0.052 * S, L.wallH + 0.03 * S, 0.052 * S, 0.008 * S, 1, smoothVal);
  const tieRingGeo = new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (let si = 0; si < 3; si++) {
      const py = L.deckTopY + 0.075 * S + si * 0.145 * S;
      const sp = makeMesh(`cart_side_plank_${tag}_${si + 1}`, sidePlankGeo, matWood);
      sp.position.set(sx * (L.bedW * 0.5 - L.wallT * 0.5), py, 0);
      animGroup.add(sp);
    }
    for (const [ki, kz] of [[1, -L.bedD * 0.18], [2, L.bedD * 0.18]]) {
      const stake = makeMesh(`cart_side_stake_${tag}_${ki}`, stakeGeo, matWoodDark);
      stake.position.set(sx * (L.bedW * 0.5 - 0.016 * S), L.deckTopY + L.wallH * 0.5, kz);
      animGroup.add(stake);

      const tieRing = makeMesh(`cart_tie_ring_${tag}_${ki}`, tieRingGeo, matIron);
      tieRing.position.set(sx * (L.bedW * 0.5 + 0.018 * S), L.deckTopY + 0.05 * S, kz);
      tieRing.rotation.y = Math.PI * 0.5;
      animGroup.add(tieRing);
    }
  }
  sidePlankGeo.dispose(); stakeGeo.dispose(); tieRingGeo.dispose();

  // ---- 4. Articulated Twin Rear Cargo Doors (door_l_pivot, door_r_pivot) ----
  const doorPlankGeo = makeRoundedBox(L.doorHalfW, 0.102 * S, 0.034 * S, 0.007 * S, 1, smoothVal);
  const doorStileGeo = makeRoundedBox(0.044 * S, L.doorH, 0.042 * S, 0.007 * S, 1, smoothVal);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorHalfW * 0.58, 0.034 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.078 * S, 0.022 * S, 0.006 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const isLeft = sx > 0;
    const pivotX = sx * (L.bedW * 0.5 - L.wallT);
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [pivotX, L.doorY, -L.bedD * 0.5], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: isLeft ? [-125, 0] : [0, 125] },
      defaultOpenRatio: openAmount
    }));
    const swingRad = (isLeft ? -1 : 1) * openAmount * 1.95;
    const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, swingRad, 0] });

    const dirIn = isLeft ? -1 : 1;
    const panelMidX = dirIn * (L.doorHalfW * 0.5 + 0.004 * S);
    for (let di = 0; di < 3; di++) {
      const dp = makeMesh(`cart_door_plank_${tag}_${di + 1}`, doorPlankGeo, matWood);
      dp.position.set(panelMidX, (di - 1) * 0.142 * S, 0);
      doorOffset.add(dp);
    }

    const stileOut = makeMesh(`cart_door_stile_${tag}`, doorStileGeo, matWoodDark);
    stileOut.position.set(dirIn * 0.026 * S, 0, 0);
    doorOffset.add(stileOut);

    makeStrutBetween(
      `cart_door_brace_${tag}`,
      [dirIn * 0.04 * S, -L.doorH * 0.36, 0.016 * S],
      [dirIn * (L.doorHalfW - 0.03 * S), L.doorH * 0.36, 0.016 * S],
      0.016 * S,
      matWoodDark,
      { embed: 0.012 * S, radialSeg: 8, parent: doorOffset }
    );

    for (const [hi, hy] of [[1, -L.doorH * 0.30], [2, L.doorH * 0.30]]) {
      const strap = makeMesh(`cart_door_hinge_${tag}_${hi}`, hingeStrapGeo, matIron);
      strap.position.set(dirIn * (L.doorHalfW * 0.30), hy, -0.020 * S);
      doorOffset.add(strap);
    }

    const latch = makeMesh(`cart_door_latch_${tag}`, latchGeo, matBrass);
    latch.position.set(dirIn * (L.doorHalfW - 0.028 * S), 0.02 * S, -0.022 * S);
    doorOffset.add(latch);
  }
  doorPlankGeo.dispose(); doorStileGeo.dispose(); hingeStrapGeo.dispose(); latchGeo.dispose();

  // ---- 5. Hero Asymmetry: Front-Right Hanging Brass Merchant Lantern ----
  const lanBaseX = -L.bedW * 0.5 + 0.01 * S;
  const lanBaseY = L.deckTopY + L.wallH + 0.01 * S;
  const lanBaseZ = L.bedD * 0.5 - 0.02 * S;
  const lanHookPos = [lanBaseX - 0.15 * S, lanBaseY + 0.18 * S, lanBaseZ + 0.09 * S];

  const hookGeo = makeTaperedTube([
    [lanBaseX, lanBaseY - 0.06 * S, lanBaseZ],
    [lanBaseX - 0.04 * S, lanBaseY + 0.14 * S, lanBaseZ + 0.03 * S],
    [lanBaseX - 0.11 * S, lanBaseY + 0.22 * S, lanBaseZ + 0.07 * S],
    lanHookPos
  ], [0.014 * S, 0.012 * S, 0.010 * S, 0.009 * S], 12, 8, { profile: 'round', capEnds: true });
  animGroup.add(makeMesh('cart_lantern_bracket', hookGeo, matIron));
  hookGeo.dispose();

  const lanCenter = [lanHookPos[0], lanHookPos[1] - 0.135 * S, lanHookPos[2]];
  makeStrutBetween('cart_lantern_chain', lanHookPos, [lanCenter[0], lanCenter[1] + 0.08 * S, lanCenter[2]], 0.007 * S, matIron, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });

  const lanCapGeo = makeLatheProfile([[0, 0.06 * S], [0.068 * S, 0.06 * S], [0.056 * S, 0.095 * S], [0.022 * S, 0.118 * S], [0, 0.122 * S]], 12);
  const lanCap = markNamedPart(makeMesh('cart_lantern_cap', lanCapGeo, matBrass));
  lanCap.position.set(lanCenter[0], lanCenter[1], lanCenter[2]);
  animGroup.add(lanCap);
  lanCapGeo.dispose();

  const lanFootGeo = makeLatheProfile([[0, -0.082 * S], [0.046 * S, -0.082 * S], [0.064 * S, -0.058 * S], [0, -0.058 * S]], 12);
  const lanFoot = makeMesh('cart_lantern_foot', lanFootGeo, matBrass);
  lanFoot.position.set(lanCenter[0], lanCenter[1], lanCenter[2]);
  animGroup.add(lanFoot);
  lanFootGeo.dispose();

  const lanGlassGeo = makeLatheProfile([[0, -0.058 * S], [0.050 * S, -0.058 * S], [0.052 * S, 0.060 * S], [0, 0.060 * S]], 12);
  const lanGlass = makeMesh('cart_lantern_glass', lanGlassGeo, matGlass, false);
  lanGlass.position.set(lanCenter[0], lanCenter[1], lanCenter[2]);
  animGroup.add(lanGlass);
  lanGlassGeo.dispose();

  const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const flameMesh = makeMesh('cart_lantern_flame', flameGeo, matLanternGlow, false);
  flameMesh.position.set(lanCenter[0], lanCenter[1], lanCenter[2]);
  flameMesh.scale.set(0.85, 1.35, 0.85);
  animGroup.add(flameMesh);
  flameGeo.dispose();

  for (let ci = 0; ci < 4; ci++) {
    const a = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
    const rCage = 0.058 * S;
    makeStrutBetween(
      `cart_lantern_bar_${ci + 1}`,
      [lanCenter[0] + Math.cos(a) * rCage, lanCenter[1] - 0.062 * S, lanCenter[2] + Math.sin(a) * rCage],
      [lanCenter[0] + Math.cos(a) * rCage, lanCenter[1] + 0.062 * S, lanCenter[2] + Math.sin(a) * rCage],
      0.005 * S,
      matBrass,
      { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // ---- 6. Optional Cargo Load (Sum-of-Radii Spaced Inside Hollow Bed) ----
  if (hasCargoLoad) {
    const barrelH = 0.46 * S;
    const barrelGeo = makeLatheProfile([
      [0, 0], [L.rBarrel * 0.82, 0], [L.rBarrel * 0.96, barrelH * 0.24],
      [L.rBarrel, barrelH * 0.50], [L.rBarrel * 0.96, barrelH * 0.76],
      [L.rBarrel * 0.82, barrelH], [0, barrelH]
    ], 16);
    const barrelX = L.bedW * 0.22;
    const barrelZ = -L.bedD * 0.20;
    const barrelMesh = markNamedPart(makeMesh('cargo_oak_barrel', barrelGeo, matWoodDark));
    barrelMesh.position.set(barrelX, L.deckTopY, barrelZ);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    for (const [hi, hy, hr] of [[1, barrelH * 0.16, L.rBarrel * 0.92], [2, barrelH * 0.50, L.rBarrel * 1.015], [3, barrelH * 0.84, L.rBarrel * 0.92]]) {
      const hoopGeo = new THREE.TorusGeometry(hr, 0.009 * S, 8, 18);
      const hoop = makeMesh(`cargo_barrel_hoop_${hi}`, hoopGeo, matIron);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(barrelX, L.deckTopY + hy, barrelZ);
      animGroup.add(hoop);
      hoopGeo.dispose();
    }

    const crateW = 0.38 * S;
    const crateH = 0.34 * S;
    const crateD = 0.40 * S;
    const crateX = -L.bedW * 0.21;
    const crateZ = L.bedD * 0.18;
    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.014 * S, 1, smoothVal));
    const crateMesh = markNamedPart(makeMesh('cargo_supply_crate', crateGeo, matWood));
    crateMesh.position.set(crateX, L.deckTopY + crateH * 0.5, crateZ);
    crateMesh.rotation.y = 0.05;
    animGroup.add(crateMesh);
    crateGeo.dispose();

    const cBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW + 0.018 * S, 0.036 * S, crateD + 0.018 * S, 0.006 * S, 1, 2.8));
    for (const [ci, cy] of [[1, crateH * 0.22], [2, crateH * 0.78]]) {
      const cb = makeMesh(`cargo_crate_band_${ci}`, cBandGeo, matIron);
      cb.position.set(crateX, L.deckTopY + cy, crateZ);
      cb.rotation.y = 0.05;
      animGroup.add(cb);
    }
    cBandGeo.dispose();

    const sackGeo = makeSmoothBlob(0.165 * S, { wSeg: 12, hSeg: 10, amp: 0.07, freq: 2.8, scaleX: 1.05, scaleY: 1.15, scaleZ: 0.92, seed: 19 });
    const sackPositions = [
      [L.bedW * 0.21, L.deckTopY + 0.16 * S, L.bedD * 0.22, 0.25],
      [-L.bedW * 0.20, L.deckTopY + 0.155 * S, -L.bedD * 0.21, -0.35]
    ];
    for (const [si, [sxPos, syPos, szPos, syRot]] of sackPositions.entries()) {
      const sack = makeMesh(`cargo_grain_sack_${si + 1}`, sackGeo, matCanvas);
      sack.position.set(sxPos, syPos, szPos);
      sack.rotation.y = syRot;
      animGroup.add(sack);

      const tieGeo = new THREE.TorusGeometry(0.068 * S, 0.011 * S, 8, 12);
      const tie = makeMesh(`cargo_sack_rope_${si + 1}`, tieGeo, matRope);
      tie.rotation.x = Math.PI * 0.5;
      tie.position.set(sxPos, syPos + 0.135 * S, szPos);
      animGroup.add(tie);
      tieGeo.dispose();
    }
    sackGeo.dispose();
  }

  // ---- 7. Optional Arched Canvas Canopy (hasCanvasHoops) ----
  if (hasCanvasHoops) {
    const hoopBaseY = L.deckTopY + L.wallH - 0.01 * S;
    const hoopHalfW = L.bedW * 0.5 - L.wallT * 0.5;
    const hoopZs = [-L.bedD * 0.42, 0, L.bedD * 0.42];
    const ferruleGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.048 * S], [0, 0.048 * S]], 10);

    for (const [hi, hz] of hoopZs.entries()) {
      const archCurve = [];
      for (let ai = 0; ai <= 10; ai++) {
        const a = (ai / 10) * Math.PI;
        archCurve.push([Math.cos(a) * hoopHalfW, hoopBaseY + Math.sin(a) * L.canopyRise, hz]);
      }
      const hoopTubeGeo = makeTaperedTube(archCurve, 0.018 * S, 16, 8, { profile: 'round', capEnds: true });
      animGroup.add(makeMesh(`cart_canopy_hoop_${hi + 1}`, hoopTubeGeo, matWoodDark));
      hoopTubeGeo.dispose();

      for (const sx of [-1, 1]) {
        const fer = makeMesh(`cart_hoop_ferrule_${hi + 1}_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matBrass);
        fer.position.set(sx * hoopHalfW, hoopBaseY - 0.015 * S, hz);
        animGroup.add(fer);
      }
    }
    ferruleGeo.dispose();

    const canopyProfile = [];
    for (let ai = 0; ai <= 12; ai++) {
      const a = (ai / 12) * Math.PI;
      canopyProfile.push([Math.cos(a) * (hoopHalfW + 0.022 * S), Math.sin(a) * (L.canopyRise + 0.024 * S)]);
    }
    const canopyPath = [
      [0, hoopBaseY, -L.bedD * 0.45],
      [0, hoopBaseY + 0.012 * S, 0],
      [0, hoopBaseY, L.bedD * 0.45]
    ];
    const canopyGeo = makeLoftSurface(canopyPath, [
      { t: 0, profile: canopyProfile, scaleX: 1.0, scaleY: 1.0 },
      { t: 0.5, profile: canopyProfile, scaleX: 1.015, scaleY: 0.985 },
      { t: 1, profile: canopyProfile, scaleX: 1.0, scaleY: 1.0 }
    ], {
      tubularSeg: 12,
      radialSeg: 12,
      closed: false,
      normalHint: [1, 0, 0],
      binormalHint: [0, 1, 0]
    });
    const canopyMesh = markNamedPart(makeMesh('cart_canvas_canopy', canopyGeo, matCanvas));
    canopyMesh.receiveShadow = false;
    animGroup.add(canopyMesh);
    canopyGeo.dispose();
  }

  // ---- 8. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.deckTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.bedW * 0.22, L.deckTopY + 0.02 * S, L.bedD * 0.22], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.bedW * 0.22, L.deckTopY + 0.02 * S, -L.bedD * 0.18], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.deckTopY + L.wallH + (hasCanvasHoops ? L.canopyRise + 0.03 * S : 0.04 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_cart_bed',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.bedFloorY + (L.wallH + (hasCanvasHoops ? L.canopyRise : 0)) * 0.5, 0],
    halfExtents: [L.bedW * 0.52, (L.wallH + (hasCanvasHoops ? L.canopyRise : 0)) * 0.52 + 0.06 * S, L.bedD * 0.52],
    layer: 'prop'
  });
  addAutoCollider(wheelPivots.l, { name: 'col_wheel_l', type: 'box', parentNode: wheelPivots.l, layer: 'prop' });
  addAutoCollider(wheelPivots.r, { name: 'col_wheel_r', type: 'box', parentNode: wheelPivots.r, layer: 'prop' });
  addCollider({
    name: 'col_pull_shafts',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.bedFloorY + 0.02 * S, L.bedD * 0.5 + L.shaftLen * 0.5],
    halfExtents: [L.shaftSpread + 0.05 * S, 0.08 * S, L.shaftLen * 0.52],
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