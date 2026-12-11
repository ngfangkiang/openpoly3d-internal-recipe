// Asset: hand_pulled_cart | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan two-wheeled wooden hand-pulled cart with spoked wheels, twin swinging rear tailgate doors,
// curved pulling shafts with leather-wrapped crossbar, modular cargo load, and asymmetric brass lantern.

export const meta = {
  id: 'hand_pulled_cart',
  name: 'Hand Pulled Cart',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cargo_transport', 'customizable_colorway'],
  sceneTags: ['cart', 'handcart', 'wagon', 'crafting', 'merchant', 'farm', 'wood', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of wooden cargo bed for crates, sacks, or resource bundles',
    slot_1: 'Front-right cargo bed slot for small props or pickups',
    slot_2: 'Rear-left cargo bed slot for small props or pickups',
    top_stack: 'Top front headboard rail for hanging signs or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_oak',
      options: ['artisan_oak', 'weathered_pine', 'guild_walnut']
    },
    cartLength: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.05,
      max: 1.55,
      step: 0.05
    },
    cargoStyle: {
      type: 'select',
      group: 'structure',
      default: 'merchant_mix',
      options: ['merchant_mix', 'grain_sacks', 'empty']
    },
    hasLantern: {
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
      label: 'Artisan Merchant Cart',
      values: { colorway: 'artisan_oak', cartLength: 1.28, cargoStyle: 'merchant_mix', hasLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Barrow',
      values: { colorway: 'weathered_pine', cartLength: 1.05, cargoStyle: 'empty', hasLantern: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Guild Hauler',
      values: { colorway: 'guild_walnut', cartLength: 1.55, cargoStyle: 'merchant_mix', hasLantern: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Market Lantern Cart',
      values: { colorway: 'guild_walnut', cartLength: 1.32, cargoStyle: 'merchant_mix', hasLantern: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Grain Sack Cart',
      values: { colorway: 'weathered_pine', cartLength: 1.40, cargoStyle: 'grain_sacks', hasLantern: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_supply_crate',
    'burlap_grain_sack',
    'banded_oak_keg',
    'brass_hanging_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_oak', 'weathered_pine', 'guild_walnut'], 'artisan_oak');
  const cartLength = clamp(options.cartLength, 1.05, 1.55, 1.28);
  const cargoStyle = pick(options.cargoStyle, ['merchant_mix', 'grain_sacks', 'empty'], 'merchant_mix');
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, cartLength, cargoStyle, hasLantern, openAmount, nightMode, scale: scaleVal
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
    artisan_oak: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      leather: '#5A3A22',
      burlap: '#D6BE96',
      crateWood: '#B58352',
      glow: '#FF9E2C'
    },
    weathered_pine: {
      wood: '#B08963',
      woodDark: '#7C5D41',
      iron: '#48505B',
      brass: '#C49A52',
      leather: '#6B482E',
      burlap: '#DFCFAF',
      crateWood: '#C29B70',
      glow: '#FFB347'
    },
    guild_walnut: {
      wood: '#734B2D',
      woodDark: '#4D311D',
      iron: '#2F353F',
      brass: '#E2B252',
      leather: '#472B19',
      burlap: '#C9B188',
      crateWood: '#8E5E38',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_oak;

  const S = scaleVal;
  const bedW = 0.86 * S;
  const bedD = cartLength * S;
  const bedH = 0.42 * S;
  const rWheel = 0.34 * S;
  const tireW = 0.078 * S;
  const axleY = rWheel;
  const axleZ = -0.04 * S;
  const wheelX = bedW * 0.5 + 0.068 * S + tireW * 0.5;
  const frameH = 0.064 * S;
  const deckThick = 0.036 * S;
  const bedBotY = axleY + 0.036 * S + frameH + deckThick;
  const postW = 0.052 * S;
  const shaftLen = 0.88 * S;
  const shaftTipY = bedBotY + 0.22 * S;
  const legZ = bedD * 0.5 - 0.14 * S;
  const rHub = 0.072 * S;
  const rKeg = 0.145 * S;
  const rLantern = 0.068 * S;

  const L = strictLayout({
    S, bedW, bedD, bedH, rWheel, tireW, axleY, axleZ, wheelX,
    frameH, deckThick, bedBotY, postW, shaftLen, shaftTipY, legZ,
    rHub, rKeg, rLantern
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_cart_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    aoAxis: 'radial_x', microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    aoAxis: 'radial_x'
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_cart_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matBurlap = makeMat('mat_cargo_burlap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matCrate = makeMat('mat_cargo_crate', 'wood_natural', {
    color: pal.crateWood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: pal.glow, roughness: 0.16, metalness: 0.05,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_wood_dark) matByName.mat_cart_wood_dark.color.set(p.woodDark);
    if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
    if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_leather) matByName.mat_cart_leather.color.set(p.leather);
    if (matByName.mat_cargo_burlap) matByName.mat_cargo_burlap.color.set(p.burlap);
    if (matByName.mat_cargo_crate) matByName.mat_cargo_crate.color.set(p.crateWood);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(p.glow);
      setDayEmissive(matByName.mat_lantern_flame, p.glow, 0.22);
      setNightEmissive(matByName.mat_lantern_flame, p.glow, 1.55);
    }
  });

  // ---- 1. Undercarriage, Axle, Frame Rails & Resting Support Legs ----
  const axleLen = (L.wheelX + L.tireW * 0.45) * 2;
  const axleGeo = makeRoundedBox(axleLen, 0.072 * S, 0.076 * S, 0.014 * S, 2, smooth);
  const axleMesh = markNamedPart(makeMesh('cart_axle_beam', axleGeo, matWoodDark));
  axleMesh.position.set(0, L.axleY, L.axleZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  const frameRailGeo = makeRoundedBox(0.068 * S, L.frameH, L.bedD + 0.04 * S, 0.012 * S, 2, smooth);
  const axleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.frameH + 0.072 * S, 0.096 * S, 0.010 * S, 1, 3.0));
  const frameX = L.bedW * 0.5 - 0.11 * S;
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const rail = makeMesh(`cart_frame_rail_${sideTag}`, frameRailGeo, matWoodDark);
    rail.position.set(sx * frameX, L.axleY + 0.036 * S + L.frameH * 0.5, 0);
    animGroup.add(rail);

    const brk = makeMesh(`cart_axle_bracket_${sideTag}`, axleBracketGeo, matIron);
    brk.position.set(sx * frameX, L.axleY + 0.036 * S, L.axleZ);
    animGroup.add(brk);
  }
  frameRailGeo.dispose();
  axleBracketGeo.dispose();

  const bearerGeo = makeRoundedBox(L.bedW - 0.02 * S, L.frameH * 0.82, 0.056 * S, 0.010 * S, 2, smooth);
  for (const [bIdx, bz] of [[1, -L.bedD * 0.38], [2, 0], [3, L.bedD * 0.38]]) {
    const bearer = makeMesh(`cart_cross_bearer_${bIdx}`, bearerGeo, matWoodDark);
    bearer.position.set(0, L.axleY + 0.036 * S + L.frameH * 0.52, bz);
    animGroup.add(bearer);
  }
  bearerGeo.dispose();

  const legH = L.axleY + 0.036 * S + 0.02 * S;
  const shoeH = 0.034 * S;
  const legGeo = makeRoundedBox(0.056 * S, legH - shoeH, 0.056 * S, 0.010 * S, 2, smooth);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, shoeH, 0.074 * S, 0.010 * S, 1, 3.0));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const leg = makeMesh(`cart_support_leg_${sideTag}`, legGeo, matWoodDark);
    leg.position.set(sx * frameX, shoeH + (legH - shoeH) * 0.5, L.legZ);
    animGroup.add(leg);

    const shoe = makeMesh(`cart_support_shoe_${sideTag}`, shoeGeo, matIron);
    shoe.position.set(sx * frameX, shoeH * 0.5, L.legZ);
    animGroup.add(shoe);

    makeStrutBetween(
      `cart_support_brace_${sideTag}`,
      [sx * frameX, shoeH + 0.08 * S, L.legZ],
      [sx * frameX, L.axleY + 0.036 * S + L.frameH * 0.4, L.legZ - 0.24 * S],
      [0.015 * S, 0.015 * S],
      matIron,
      { embed: 0.016 * S, parent: animGroup }
    );
  }
  legGeo.dispose();
  shoeGeo.dispose();

  // ---- 2. Spoked Wooden Wheels with Iron Tire Bands (Radial-X AO) ----
  const ringSegs = lodSeg(24, 16);
  const makeCirclePts = (rad, segs) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };
  const rIronOuter = L.rWheel;
  const rWoodOuter = L.rWheel - 0.018 * S;
  const rWoodInner = L.rWheel - 0.068 * S;

  const ironTireGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCirclePts(rIronOuter, ringSegs),
    L.tireW + 0.004 * S,
    0.005 * S,
    { axis: 'x', bevelSegments: 1, holes: [makeCirclePts(rWoodOuter - 0.004 * S, ringSegs)] }
  ));
  const woodFelloeGeo = makeBeveledExtrude(
    makeCirclePts(rWoodOuter, ringSegs),
    L.tireW - 0.006 * S,
    0.007 * S,
    { axis: 'x', bevelSegments: 1, holes: [makeCirclePts(rWoodInner, ringSegs)] }
  );
  const hubLatheGeo = makeLatheProfile([
    [0, -L.tireW * 0.72],
    [L.rHub * 0.62, -L.tireW * 0.72],
    [L.rHub * 0.95, -L.tireW * 0.34],
    [L.rHub, 0],
    [L.rHub * 0.95, L.tireW * 0.34],
    [L.rHub * 0.62, L.tireW * 0.72],
    [0, L.tireW * 0.72]
  ], lodSeg(14, 10));
  const hubCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHub * 0.66, 0],
    [L.rHub * 0.66, 0.022 * S],
    [L.rHub * 0.42, 0.036 * S],
    [0, 0.040 * S]
  ], lodSeg(12, 8)));
  const spokeLen = rWoodInner - L.rHub * 0.65 + 0.032 * S;
  const spokeGeo = makeRoundedBox(0.026 * S, spokeLen, 0.032 * S, 0.006 * S, 1, 2.2);
  const wheelRivetGeo = new THREE.SphereGeometry(0.009 * S, 6, 5);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${sideTag}_pivot`, animGroup, [sx * L.wheelX, L.axleY, L.axleZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const tireMesh = makeMesh(`wheel_${sideTag}_iron_tire`, ironTireGeo, matWheelIron);
    wPivot.add(tireMesh);

    const felloeMesh = makeMesh(`wheel_${sideTag}_wood_felloe`, woodFelloeGeo, matWheelWood);
    wPivot.add(felloeMesh);

    const hubMesh = makeMesh(`wheel_${sideTag}_hub`, hubLatheGeo, matWheelWood);
    hubMesh.rotation.z = -Math.PI * 0.5;
    wPivot.add(hubMesh);

    const capMesh = makeMesh(`wheel_${sideTag}_hubcap`, hubCapGeo, matBrass);
    capMesh.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    capMesh.position.set(sx * L.tireW * 0.66, 0, 0);
    wPivot.add(capMesh);

    const spokeCount = 8;
    for (let i = 0; i < spokeCount; i++) {
      const ang = (i / spokeCount) * Math.PI * 2;
      const spoke = makeMesh(`wheel_${sideTag}_spoke_${i + 1}`, spokeGeo, matWheelWood);
      const rMid = (L.rHub * 0.65 + rWoodInner) * 0.5;
      spoke.position.set(0, Math.cos(ang) * rMid, Math.sin(ang) * rMid);
      spoke.rotation.x = ang;
      wPivot.add(spoke);

      const riv = makeMesh(`wheel_${sideTag}_rivet_${i + 1}`, wheelRivetGeo, matBrass);
      riv.position.set(sx * (L.tireW * 0.46), Math.cos(ang) * (rIronOuter - 0.012 * S), Math.sin(ang) * (rIronOuter - 0.012 * S));
      wPivot.add(riv);
    }
  }
  ironTireGeo.dispose();
  woodFelloeGeo.dispose();
  hubLatheGeo.dispose();
  hubCapGeo.dispose();
  spokeGeo.dispose();
  wheelRivetGeo.dispose();

  // ---- 3. Wooden Cargo Bed, Slatted Side Walls & Front Headboard ----
  const plankCount = 5;
  const plankW = (L.bedW - 0.02 * S) / plankCount - 0.008 * S;
  const plankGeo = makeRoundedBox(plankW, L.deckThick, L.bedD, 0.007 * S, 2, smooth);
  const bedBodyGroup = animGroup;
  let centerPlankMesh = null;
  for (let i = 0; i < plankCount; i++) {
    const px = -L.bedW * 0.5 + 0.01 * S + (i + 0.5) * ((L.bedW - 0.02 * S) / plankCount);
    const plank = makeMesh(`cart_deck_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matCrate);
    plank.position.set(px, L.bedBotY - L.deckThick * 0.5, 0);
    if (i === 2) centerPlankMesh = markNamedPart(plank);
    bedBodyGroup.add(plank);
  }
  plankGeo.dispose();

  const postGeo = makeRoundedBox(L.postW, L.bedH + 0.04 * S, L.postW, 0.010 * S, 2, smooth);
  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.012 * S, 0.024 * S, L.postW + 0.012 * S, 0.006 * S, 1, 3.0));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018 * S, 0.056 * S, L.postW + 0.018 * S, 0.008 * S, 1, 3.0));
  const postZs = [
    ['f', L.bedD * 0.5 - L.postW * 0.5],
    ['m', 0],
    ['r', -L.bedD * 0.5 + L.postW * 0.5]
  ];
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const px = sx * (L.bedW * 0.5 - L.postW * 0.5);
    for (const [zTag, pz] of postZs) {
      const post = makeMesh(`cart_post_${sideTag}_${zTag}`, postGeo, matWoodDark);
      post.position.set(px, L.bedBotY + L.bedH * 0.5 - 0.01 * S, pz);
      animGroup.add(post);

      const cap = makeMesh(`cart_post_cap_${sideTag}_${zTag}`, postCapGeo, matIron);
      cap.position.set(px, L.bedBotY + L.bedH + 0.016 * S, pz);
      animGroup.add(cap);

      if (zTag !== 'm') {
        const cBrk = makeMesh(`cart_corner_bracket_${sideTag}_${zTag}`, cornerBracketGeo, matIron);
        cBrk.position.set(px, L.bedBotY + 0.018 * S, pz);
        animGroup.add(cBrk);
      }
    }
  }
  postGeo.dispose();
  postCapGeo.dispose();
  cornerBracketGeo.dispose();

  const slatH = 0.095 * S;
  const slatThick = 0.026 * S;
  const slatGeo = makeRoundedBox(slatThick, slatH, L.bedD - 0.02 * S, 0.007 * S, 2, smooth);
  const topRailGeo = makeRoundedBox(0.056 * S, 0.044 * S, L.bedD + 0.016 * S, 0.010 * S, 2, smooth);
  const slatYs = [L.bedBotY + 0.068 * S, L.bedBotY + 0.195 * S, L.bedBotY + 0.322 * S];
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    for (let si = 0; si < slatYs.length; si++) {
      const slat = makeMesh(`cart_side_slat_${sideTag}_${si + 1}`, slatGeo, matWood);
      slat.position.set(sx * (L.bedW * 0.5 - slatThick * 0.5 - 0.008 * S), slatYs[si], 0);
      slat.rotation.x = (rand() - 0.5) * 0.014;
      animGroup.add(slat);
    }
    const topRail = makeMesh(`cart_top_rail_${sideTag}`, topRailGeo, matWoodDark);
    topRail.position.set(sx * (L.bedW * 0.5 - L.postW * 0.5), L.bedBotY + L.bedH + 0.004 * S, 0);
    animGroup.add(topRail);
  }
  slatGeo.dispose();
  topRailGeo.dispose();

  const headboardGeo = makeRoundedBox(L.bedW - L.postW * 1.4, L.bedH - 0.02 * S, 0.036 * S, 0.010 * S, 2, smooth);
  const headboardMesh = markNamedPart(makeMesh('cart_front_headboard', headboardGeo, matWood));
  headboardMesh.position.set(0, L.bedBotY + L.bedH * 0.5, L.bedD * 0.5 - L.postW * 0.5);
  animGroup.add(headboardMesh);
  headboardGeo.dispose();

  const frontCapGeo = makeRoundedBox(L.bedW + 0.012 * S, 0.046 * S, 0.058 * S, 0.010 * S, 2, smooth);
  const frontCap = makeMesh('cart_front_top_rail', frontCapGeo, matWoodDark);
  frontCap.position.set(0, L.bedBotY + L.bedH + 0.005 * S, L.bedD * 0.5 - L.postW * 0.5);
  animGroup.add(frontCap);
  frontCapGeo.dispose();

  const matPlateDecal = makeCanvasDecal('mat_cart_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2616';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUILD CART', w * 0.5, h * 0.44, w - 44);
    ctx2d.fillStyle = '#D6BE96';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('NO. 04 · CARGO', w * 0.5, h * 0.74, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('cart_front_nameplate', headboardMesh, matPlateDecal, [0.36 * S, 0.16 * S], {
    face: '+z',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 4. Twin Hinged Rear Tailgate Doors (Zeroed Rest Pose + Outward -Z Swing) ----
  const leafW = (L.bedW - L.postW * 2) * 0.5 - 0.008 * S;
  const leafH = L.bedH - 0.024 * S;
  const leafThick = 0.032 * S;
  const doorLeafGeo = makeRoundedBox(leafW, leafH, leafThick, 0.009 * S, 2, smooth);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.62, 0.034 * S, leafThick + 0.012 * S, 0.006 * S, 1, 3.0));
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.042 * S, 0.024 * S, 0.006 * S, 1, 3.0));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const hingeX = sx * (L.bedW * 0.5 - L.postW);
    const hingeY = L.bedBotY + L.bedH * 0.5;
    const hingeZ = -L.bedD * 0.5 + L.postW * 0.5;
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${sideTag}_pivot`, animGroup, [hingeX, hingeY, hingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: sx > 0 ? [-110, 0] : [0, 110] },
      defaultOpenRatio: openAmount
    }));
    const openRad = sx > 0 ? -openAmount * 1.65 : openAmount * 1.65;
    const doorOffset = makeOffsetGroup(doorPivot, `door_${sideTag}_open_offset`, { rot: [0, openRad, 0] });

    const leaf = makeMesh(`cart_tailgate_leaf_${sideTag}`, doorLeafGeo, matWood);
    leaf.position.set(-sx * (leafW * 0.5 + 0.004 * S), 0, 0);
    doorOffset.add(leaf);

    for (const [stIdx, sy] of [[1, leafH * 0.28], [2, -leafH * 0.28]]) {
      const strap = makeMesh(`cart_tailgate_strap_${sideTag}_${stIdx}`, hingeStrapGeo, matIron);
      strap.position.set(-sx * (leafW * 0.34), sy, -0.003 * S);
      doorOffset.add(strap);
    }

    if (sideTag === 'l') {
      const latch = makeMesh('cart_tailgate_latch', latchGeo, matBrass);
      latch.position.set(-leafW + 0.012 * S, 0.02 * S, -leafThick * 0.5 - 0.008 * S);
      doorOffset.add(latch);
    }
  }
  doorLeafGeo.dispose();
  hingeStrapGeo.dispose();
  latchGeo.dispose();

  // ---- 5. Twin Curved Front Pulling Shafts & Leather-Wrapped Crossbar ----
  const shaftXBase = frameX;
  const shaftXTip = L.bedW * 0.34;
  const shaftZStart = L.bedD * 0.5 - 0.16 * S;
  const shaftZTip = L.bedD * 0.5 + L.shaftLen;
  const shaftYBase = L.axleY + 0.036 * S + L.frameH * 0.55;
  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.072 * S, 0.076 * S, 0.010 * S, 1, 3.0));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const shaftPts = [
      [sx * shaftXBase, shaftYBase, shaftZStart],
      [sx * shaftXBase, shaftYBase + 0.04 * S, L.bedD * 0.5 + 0.12 * S],
      [sx * (shaftXBase * 0.55 + shaftXTip * 0.45), (shaftYBase + L.shaftTipY) * 0.52, L.bedD * 0.5 + L.shaftLen * 0.55],
      [sx * shaftXTip, L.shaftTipY, shaftZTip]
    ];
    const shaftGeo = makeTaperedTube(shaftPts, [0.030 * S, 0.028 * S, 0.024 * S, 0.022 * S], lodSeg(14, 10), lodSeg(10, 8), {
      profile: 'round', capEnds: true
    });
    const shaftMesh = markNamedPart(makeMesh(`cart_pull_shaft_${sideTag}`, shaftGeo, matWoodDark));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const ferrule = makeMesh(`cart_shaft_ferrule_${sideTag}`, ferruleGeo, matIron);
    ferrule.position.set(sx * shaftXBase, shaftYBase + 0.01 * S, L.bedD * 0.5 + 0.01 * S);
    animGroup.add(ferrule);
  }
  ferruleGeo.dispose();

  const crossbarGeo = makeRoundedBox(shaftXTip * 2 + 0.09 * S, 0.044 * S, 0.044 * S, 0.016 * S, 2, 2.2);
  const crossbar = markNamedPart(makeMesh('cart_pull_crossbar', crossbarGeo, matWood));
  crossbar.position.set(0, L.shaftTipY, shaftZTip - 0.018 * S);
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  const gripGeo = makeRoundedBox(shaftXTip * 1.15, 0.052 * S, 0.052 * S, 0.018 * S, 2, 2.2);
  const gripMesh = makeMesh('cart_handle_grip', gripGeo, matLeather);
  gripMesh.position.set(0, L.shaftTipY, shaftZTip - 0.018 * S);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.056 * S, 0.056 * S, 0.008 * S, 1, 3.0));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const col = makeMesh(`cart_grip_collar_${sideTag}`, collarGeo, matBrass);
    col.position.set(sx * shaftXTip * 0.58, L.shaftTipY, shaftZTip - 0.018 * S);
    animGroup.add(col);
  }
  collarGeo.dispose();

  // ---- 6. Asymmetric Brass Hanging Lantern (Structure Toggle + Night Mode) ----
  if (hasLantern) {
    const postTopX = L.bedW * 0.5 - L.postW * 0.5;
    const postTopY = L.bedBotY + L.bedH + 0.01 * S;
    const postTopZ = L.bedD * 0.5 - L.postW * 0.5;
    const hookX = postTopX + 0.14 * S;
    const hookY = postTopY + 0.24 * S;
    const hookZ = postTopZ + 0.04 * S;

    const armGeo = makeTaperedTube([
      [postTopX, postTopY - 0.04 * S, postTopZ],
      [postTopX + 0.02 * S, postTopY + 0.22 * S, postTopZ + 0.01 * S],
      [hookX, hookY + 0.02 * S, hookZ],
      [hookX, hookY - 0.02 * S, hookZ]
    ], [0.014 * S, 0.012 * S, 0.010 * S, 0.009 * S], 12, 8, { profile: 'round', capEnds: true });
    const armMesh = markNamedPart(makeMesh('cart_lantern_bracket', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    const lanternY = hookY - 0.135 * S;
    const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.082 * S],
      [L.rLantern * 0.35, 0.072 * S],
      [L.rLantern * 1.05, 0.044 * S],
      [L.rLantern * 0.88, 0.036 * S],
      [0, 0.036 * S]
    ], 10));
    const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.078 * S],
      [L.rLantern * 0.92, -0.078 * S],
      [L.rLantern * 1.02, -0.056 * S],
      [L.rLantern * 0.84, -0.046 * S],
      [0, -0.046 * S]
    ], 10));
    const lanGlassGeo = makeLatheProfile([
      [0, -0.046 * S],
      [L.rLantern * 0.78, -0.046 * S],
      [L.rLantern * 0.84, 0],
      [L.rLantern * 0.78, 0.036 * S],
      [0, 0.036 * S]
    ], 10);
    const flameGeo = makeSmoothBlob(L.rLantern * 0.36, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 1.45, seed: 3 });

    const lanCap = markNamedPart(makeMesh('cart_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(hookX, lanternY, hookZ);
    animGroup.add(lanCap);

    const lanBase = makeMesh('cart_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(hookX, lanternY, hookZ);
    animGroup.add(lanBase);

    const lanGlass = makeMesh('cart_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(hookX, lanternY, hookZ);
    animGroup.add(lanGlass);

    const lanFlame = makeMesh('cart_lantern_flame', flameGeo, matFlame, false);
    lanFlame.position.set(hookX, lanternY - 0.004 * S, hookZ);
    animGroup.add(lanFlame);

    const bailRing = makeMesh('cart_lantern_ring', new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 10), matBrass);
    bailRing.position.set(hookX, lanternY + 0.092 * S, hookZ);
    animGroup.add(bailRing);

    lanCapGeo.dispose();
    lanBaseGeo.dispose();
    lanGlassGeo.dispose();
    flameGeo.dispose();
  }

  // ---- 7. Modular Cargo Load (Structure Toggle: merchant_mix / grain_sacks / empty) ----
  const innerW = L.bedW - L.postW * 2 - 0.04 * S;
  const innerD = L.bedD - L.postW * 2 - 0.04 * S;
  if (cargoStyle === 'merchant_mix') {
    const crateW = Math.min(0.36 * S, innerW * 0.48);
    const crateH = 0.32 * S;
    const crateD = Math.min(0.36 * S, innerD * 0.38);
    const crateGeo = makeRoundedBox(crateW, crateH, crateD, 0.014 * S, 2, smooth);
    const crateMesh = markNamedPart(makeMesh('cargo_supply_crate', crateGeo, matCrate));
    crateMesh.position.set(-innerW * 0.23, L.bedBotY + crateH * 0.5, innerD * 0.22);
    crateMesh.rotation.y = 0.06;
    animGroup.add(crateMesh);
    crateGeo.dispose();

    const crateBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW + 0.014 * S, 0.032 * S, crateD + 0.014 * S, 0.006 * S, 1, 3.0));
    for (const [bIdx, by] of [[1, -crateH * 0.34], [2, crateH * 0.34]]) {
      const band = makeMesh(`cargo_crate_band_${bIdx}`, crateBandGeo, matIron);
      band.position.set(crateMesh.position.x, crateMesh.position.y + by, crateMesh.position.z);
      band.rotation.y = crateMesh.rotation.y;
      animGroup.add(band);
    }
    crateBandGeo.dispose();

    const kegH = 0.36 * S;
    const kegGeo = makeLatheProfile([
      [0, 0],
      [L.rKeg * 0.80, 0],
      [L.rKeg * 0.96, kegH * 0.25],
      [L.rKeg, kegH * 0.50],
      [L.rKeg * 0.96, kegH * 0.75],
      [L.rKeg * 0.80, kegH],
      [0, kegH]
    ], lodSeg(14, 10));
    const kegMesh = markNamedPart(makeMesh('cargo_oak_keg', kegGeo, matWoodDark));
    kegMesh.position.set(innerW * 0.24, L.bedBotY, innerD * 0.20);
    animGroup.add(kegMesh);
    kegGeo.dispose();

    const hoopGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rKeg * 0.97, 0.009 * S, 6, 14));
    for (const [hIdx, hy] of [[1, kegH * 0.22], [2, kegH * 0.78]]) {
      const hoop = makeMesh(`cargo_keg_hoop_${hIdx}`, hoopGeo, matIron);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(kegMesh.position.x, L.bedBotY + hy, kegMesh.position.z);
      animGroup.add(hoop);
    }
    hoopGeo.dispose();

    const sackGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.6, scaleX: 1.12, scaleY: 0.82, scaleZ: 1.24, seed: 11 });
    const sack1 = markNamedPart(makeMesh('cargo_grain_sack_1', sackGeo, matBurlap));
    sack1.position.set(-innerW * 0.16, L.bedBotY + 0.135 * S, -innerD * 0.22);
    sack1.rotation.y = -0.22;
    animGroup.add(sack1);

    const sack2 = makeMesh('cargo_grain_sack_2', sackGeo, matBurlap);
    sack2.position.set(innerW * 0.20, L.bedBotY + 0.135 * S, -innerD * 0.20);
    sack2.rotation.y = 0.35;
    animGroup.add(sack2);
    sackGeo.dispose();
  } else if (cargoStyle === 'grain_sacks') {
    const sackGeo = makeSmoothBlob(0.19 * S, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.5, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.25, seed: 19 });
    const sackSpots = [
      [-innerW * 0.22, L.bedBotY + 0.135 * S, innerD * 0.22, 0.12],
      [innerW * 0.22, L.bedBotY + 0.135 * S, innerD * 0.18, -0.18],
      [-innerW * 0.20, L.bedBotY + 0.135 * S, -innerD * 0.20, -0.25],
      [innerW * 0.22, L.bedBotY + 0.135 * S, -innerD * 0.22, 0.22],
      [0, L.bedBotY + 0.32 * S, 0.02 * S, 0.42]
    ];
    for (let i = 0; i < sackSpots.length; i++) {
      const [sx, sy, sz, ry] = sackSpots[i];
      const sack = makeMesh(`cargo_sack_${i + 1}`, sackGeo, matBurlap);
      sack.position.set(sx, sy, sz);
      sack.rotation.y = ry;
      if (i === 4) markNamedPart(sack);
      animGroup.add(sack);
    }
    sackGeo.dispose();
  }

  // ---- 8. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.bedBotY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.bedW * 0.22, L.bedBotY + 0.02 * S, L.bedD * 0.20], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.bedW * 0.22, L.bedBotY + 0.02 * S, -L.bedD * 0.20], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.bedBotY + L.bedH + 0.03 * S, L.bedD * 0.5 - L.postW * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  if (centerPlankMesh) {
    addAutoCollider([centerPlankMesh, headboardMesh, axleMesh], {
      name: 'col_cart_body',
      type: 'box',
      parentNode: animGroup,
      pad: 0.08 * S,
      layer: 'prop'
    });
  }
  addCollider({
    name: 'col_cart_shafts',
    type: 'box',
    parentNode: animGroup,
    center: [0, (shaftYBase + L.shaftTipY) * 0.5, L.bedD * 0.5 + L.shaftLen * 0.5],
    halfExtents: [shaftXBase + 0.04 * S, 0.14 * S, L.shaftLen * 0.52],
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