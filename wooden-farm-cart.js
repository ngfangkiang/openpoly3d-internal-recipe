// Asset: wooden_farm_cart | Pack: farm | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized two-wheeled wooden farm cart with spoked wheels, articulated rear tailgate,
// twin pull shafts, optional harvest cargo (hay bales, pumpkins, apple crate, grain sack), and brass lantern.

export const meta = {
  id: 'wooden_farm_cart',
  name: 'Wooden Farm Cart',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cargo_carrier', 'openable_tailgate', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['farm', 'cart', 'wagon', 'harvest', 'wooden', 'rural', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front pull-handle grip anchor for a farmer or draft animal harness',
    cargo_slot_1: 'Primary rear cargo bed slot for hay bales, barrels, or crates',
    cargo_slot_2: 'Front cargo bed slot for produce baskets or grain sacks',
    top_stack: 'Upper stack point over the cargo bed for lanterns or banners'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harvest_oak',
      options: ['harvest_oak', 'barn_crimson', 'weathered_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bedLength: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.26,
      max: 1.86,
      step: 0.10
    },
    hasHarvestCargo: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tailgateOpen: {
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
      label: 'Harvest Oak Cart',
      values: { colorway: 'harvest_oak', accentColor: '', bedLength: 1.56, hasHarvestCargo: true, tailgateOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Handcart',
      values: { colorway: 'weathered_pine', accentColor: '', bedLength: 1.26, hasHarvestCargo: false, tailgateOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Barn Harvest Wagon',
      values: { colorway: 'barn_crimson', accentColor: '', bedLength: 1.86, hasHarvestCargo: true, tailgateOpen: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Delivery',
      values: { colorway: 'barn_crimson', accentColor: '#FF9E2C', bedLength: 1.66, hasHarvestCargo: true, tailgateOpen: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Unloaded Flatbed',
      values: { colorway: 'weathered_pine', accentColor: '#FFBE42', bedLength: 1.76, hasHarvestCargo: false, tailgateOpen: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'farm_hay_bale_stack',
    'wooden_water_trough',
    'rustic_scarecrow_post',
    'red_timber_barn'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harvest_oak', 'barn_crimson', 'weathered_pine'], 'harvest_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bedLength = clamp(options.bedLength, 1.26, 1.86, 1.56);
  const hasHarvestCargo = options.hasHarvestCargo !== undefined ? Boolean(options.hasHarvestCargo) : true;
  const tailgateOpen = clamp(options.tailgateOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, bedLength, hasHarvestCargo, tailgateOpen, nightMode, scale: scaleVal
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
    harvest_oak:    { wood: '#9C6B3F', darkWood: '#6E4726', iron: '#3A414A', brass: '#D4A24C', hay: '#DFB657', burlap: '#C7A97B', pumpkin: '#E37424', apple: '#C93B4B', leaf: '#4E8C3A', glow: '#FF9E2C' },
    barn_crimson:   { wood: '#A33E38', darkWood: '#5C3824', iron: '#343A42', brass: '#E2B24E', hay: '#E5BE62', burlap: '#CBB188', pumpkin: '#EA7B26', apple: '#4FA846', leaf: '#3B7A34', glow: '#FF9E2C' },
    weathered_pine: { wood: '#8D7B64', darkWood: '#5B4D3E', iron: '#434A54', brass: '#C79B4B', hay: '#D6B05A', burlap: '#BCA37E', pumpkin: '#D96B27', apple: '#C93B4B', leaf: '#48823A', glow: '#FFBE42' }
  };
  const pal = PALETTES[colorway] || PALETTES.harvest_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheel = 0.44 * S;
  const wheelThick = 0.092 * S;
  const rTireTube = 0.022 * S;
  const rFelloeTube = 0.036 * S;
  const rHub = 0.092 * S;
  const rSpoke = 0.022 * S;
  const axleY = rWheel;
  const axleZ = -0.10 * S;
  const bedW = 1.04 * S;
  const bedL = bedLength * S;
  const bedFrontZ = bedL * 0.5;
  const bedRearZ = -bedL * 0.5;
  const wheelX = bedW * 0.5 + 0.125 * S;
  const stringerY = axleY + 0.075 * S;
  const bedFloorY = axleY + 0.145 * S;
  const bedWallH = 0.44 * S;
  const shaftTipZ = bedFrontZ + 0.96 * S;
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, rWheel, wheelThick, rTireTube, rFelloeTube, rHub, rSpoke,
    axleY, axleZ, bedW, bedL, bedFrontZ, bedRearZ, wheelX,
    stringerY, bedFloorY, bedWallH, shaftTipZ, smooth, hasHarvestCargo
  });

  const matWoodMain = makeMat('mat_cart_wood_main', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_cart_wood_dark', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWheelWood = makeMat('mat_cart_wheel_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.02, aoAxis: 'radial_x'
  });
  const matWheelIron = makeMat('mat_cart_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_cart_leather', 'cloth_accent', {
    color: '#5A3A22', roughness: 0.68, metalness: 0.03, microKind: 'leather'
  });
  const matHay = makeMat('mat_cart_hay', 'cloth_accent', {
    color: pal.hay, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matBurlap = makeMat('mat_cart_burlap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matPumpkin = makeMat('mat_cart_pumpkin', 'organic_skin', {
    color: pal.pumpkin, roughness: 0.44, metalness: 0.02
  });
  const matApple = makeMat('mat_cart_apple', 'organic_skin', {
    color: pal.apple, roughness: 0.38, metalness: 0.04
  });
  const matLeaf = makeMat('mat_cart_leaf', 'primary_surface', {
    color: pal.leaf, roughness: 0.68, metalness: 0.02
  });
  const matLanternGlow = makeMat('mat_cart_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harvest_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_wood_main) matByName.mat_cart_wood_main.color.set(p.wood);
    if (matByName.mat_cart_wood_dark) matByName.mat_cart_wood_dark.color.set(p.darkWood);
    if (matByName.mat_cart_wheel_wood) matByName.mat_cart_wheel_wood.color.set(p.darkWood);
    if (matByName.mat_cart_wheel_iron) matByName.mat_cart_wheel_iron.color.set(p.iron);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_hay) matByName.mat_cart_hay.color.set(p.hay);
    if (matByName.mat_cart_burlap) matByName.mat_cart_burlap.color.set(p.burlap);
    if (matByName.mat_cart_pumpkin) matByName.mat_cart_pumpkin.color.set(p.pumpkin);
    if (matByName.mat_cart_apple) matByName.mat_cart_apple.color.set(p.apple);
    if (matByName.mat_cart_leaf) matByName.mat_cart_leaf.color.set(p.leaf);
    if (matByName.mat_cart_lantern_glow) {
      matByName.mat_cart_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cart_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_cart_lantern_glow, gHex, 1.45);
    }
  });

  // 1. Undercarriage: Axle Beam, Bolsters, Chassis Stringers & Pull Shafts
  const axleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelX * 2 + 0.08 * S, 0.084 * S, 0.088 * S, 0.016 * S, 2, L.smooth));
  const axleMesh = markNamedPart(makeMesh('cart_axle_beam', axleGeo, matWoodDark));
  axleMesh.position.set(0, L.axleY, L.axleZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.11 * S, 0.16 * S, 0.014 * S, 1, L.smooth));
  const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.082 * S, L.bedL + 0.08 * S, 0.014 * S, 2, L.smooth));
  const axleStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.115 * S, 0.042 * S, 0.008 * S, 1, 2.8));
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.044 * S, 0.125 * S, 0.014 * S, 2, L.smooth));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * (L.bedW * 0.36);

    const bolster = makeMesh(`cart_bolster_${tag}`, bolsterGeo, matWoodDark);
    bolster.position.set(sx, L.axleY + 0.048 * S, L.axleZ);
    animGroup.add(bolster);

    const strap = makeMesh(`cart_axle_strap_${tag}`, axleStrapGeo, matIron);
    strap.position.set(sx, L.axleY + 0.036 * S, L.axleZ);
    animGroup.add(strap);

    const stringer = markNamedPart(makeMesh(`cart_stringer_${tag}`, stringerGeo, matWoodDark));
    stringer.position.set(sx, L.stringerY, 0);
    animGroup.add(stringer);

    // Sculpted curved pull shaft extending forward (+Z)
    const shaftPts = [
      [sx, L.stringerY, L.bedFrontZ - 0.12 * S],
      [sx * 0.98, L.stringerY + 0.03 * S, L.bedFrontZ + 0.28 * S],
      [sx * 0.94, L.stringerY + 0.12 * S, L.bedFrontZ + 0.64 * S],
      [sx * 0.92, L.stringerY + 0.21 * S, L.shaftTipZ]
    ];
    const shaftGeo = makeTaperedTube(shaftPts, [0.036 * S, 0.033 * S, 0.029 * S, 0.025 * S], 14, 8, {
      profile: 'rect', aspect: 1.15, normalHint: [0, 1, 0], capEnds: true
    });
    const shaftMesh = markNamedPart(makeMesh(`cart_pull_shaft_${tag}`, shaftGeo, matWoodDark));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Leather hand grip wrap near pull shaft tip
    const gripPts = [
      [sx * 0.93, L.stringerY + 0.165 * S, L.shaftTipZ - 0.19 * S],
      [sx * 0.92, L.stringerY + 0.205 * S, L.shaftTipZ - 0.03 * S]
    ];
    const gripGeo = makeTaperedTube(gripPts, [0.033 * S, 0.031 * S], 8, 8, { profile: 'round', capEnds: true });
    animGroup.add(makeMesh(`cart_pull_grip_${tag}`, gripGeo, matLeather));
    gripGeo.dispose();

    // Front support stand leg reaching cleanly to y = 0
    const legTop = [sx, L.stringerY + 0.01 * S, L.bedFrontZ + 0.18 * S];
    const legBot = [sx, 0.024 * S, L.bedFrontZ + 0.13 * S];
    makeStrutBetween(`cart_front_leg_${tag}`, legTop, legBot, [0.030 * S, 0.026 * S], matWoodDark, {
      parent: animGroup, embedA: 0.025 * S, embedB: 0.015 * S, radialSeg: 8
    });
    const footPad = makeMesh(`cart_front_foot_${tag}`, footPadGeo, matIron);
    footPad.position.set(sx, 0.022 * S, L.bedFrontZ + 0.13 * S);
    animGroup.add(footPad);
  }
  bolsterGeo.dispose(); stringerGeo.dispose(); axleStrapGeo.dispose(); footPadGeo.dispose();

  // Horizontal cross-brace between front support legs + front pull crossbar
  makeStrutBetween(
    'cart_front_leg_brace',
    [-L.bedW * 0.36, 0.18 * S, L.bedFrontZ + 0.15 * S],
    [L.bedW * 0.36, 0.18 * S, L.bedFrontZ + 0.15 * S],
    0.022 * S, matWoodDark, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
  );
  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.78, 0.052 * S, 0.064 * S, 0.012 * S, 2, L.smooth));
  const crossbar = markNamedPart(makeMesh('cart_pull_crossbar', crossbarGeo, matWoodMain));
  crossbar.position.set(0, L.stringerY + 0.115 * S, L.bedFrontZ + 0.62 * S);
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  // 2. Spoked Wooden Wheels with Iron Tires (Zeroed Rest Pose Rotary Pivots)
  const hubProfile = [
    [0, -0.072 * S],
    [L.rHub * 0.72, -0.072 * S],
    [L.rHub * 0.86, -0.048 * S],
    [L.rHub, -0.018 * S],
    [L.rHub, 0.018 * S],
    [L.rHub * 0.86, 0.048 * S],
    [L.rHub * 0.72, 0.072 * S],
    [0, 0.072 * S]
  ];
  const hubGeo = makeLatheProfile(hubProfile, 14);
  const capGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.042 * S, 0.032 * S], [0.024 * S, 0.046 * S], [0, 0.048 * S]], 10);
  const felloeGeo = new THREE.TorusGeometry(L.rWheel - L.rFelloeTube - 0.012 * S, L.rFelloeTube, 10, 24);
  felloeGeo.rotateY(Math.PI * 0.5);
  const tireGeo = new THREE.TorusGeometry(L.rWheel - L.rTireTube, L.rTireTube, 8, 24);
  tireGeo.rotateY(Math.PI * 0.5);

  const spokeCount = 8;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sgn * L.wheelX, L.axleY, L.axleZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const hubMesh = makeMesh(`wheel_hub_${tag}`, hubGeo, matWheelWood);
    hubMesh.rotation.z = -sgn * Math.PI * 0.5;
    wPivot.add(hubMesh);

    const capMesh = makeMesh(`wheel_cap_${tag}`, capGeo, matWheelIron);
    capMesh.rotation.z = -sgn * Math.PI * 0.5;
    capMesh.position.set(sgn * 0.056 * S, 0, 0);
    wPivot.add(capMesh);

    wPivot.add(makeMesh(`wheel_felloe_${tag}`, felloeGeo, matWheelWood));
    wPivot.add(makeMesh(`wheel_tire_${tag}`, tireGeo, matWheelIron));

    const innerRimR = L.rWheel - L.rFelloeTube * 1.45;
    for (let i = 0; i < spokeCount; i++) {
      const ang = (i / spokeCount) * Math.PI * 2;
      const pA = [0, Math.sin(ang) * (L.rHub * 0.72), Math.cos(ang) * (L.rHub * 0.72)];
      const pB = [0, Math.sin(ang) * innerRimR, Math.cos(ang) * innerRimR];
      makeStrutBetween(`wheel_spoke_${tag}_${i + 1}`, pA, pB, [L.rSpoke, L.rSpoke * 0.82], matWheelWood, {
        parent: wPivot, embed: 0.022 * S, radialSeg: 7
      });
    }
  }
  hubGeo.dispose(); capGeo.dispose(); felloeGeo.dispose(); tireGeo.dispose();

  // 3. Cart Bed Deck, Headboard, Corner Posts, Slatted Sidewalls & Hardware
  const subFloorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.04 * S, 0.042 * S, L.bedL - 0.02 * S, 0.012 * S, 2, L.smooth));
  const subFloor = markNamedPart(makeMesh('cart_bed_subfloor', subFloorGeo, matWoodDark));
  subFloor.position.set(0, L.bedFloorY - 0.028 * S, 0);
  animGroup.add(subFloor);
  subFloorGeo.dispose();

  const plankCount = 5;
  const plankW = (L.bedW - 0.06 * S) / plankCount - 0.008 * S;
  const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW, 0.028 * S, L.bedL - 0.04 * S, 0.008 * S, 1, L.smooth));
  for (let i = 0; i < plankCount; i++) {
    const px = -((plankCount - 1) * 0.5) * (plankW + 0.008 * S) + i * (plankW + 0.008 * S);
    const plank = makeMesh(`cart_deck_plank_${i + 1}`, plankGeo, matWoodMain);
    plank.position.set(px, L.bedFloorY - 0.006 * S, 0);
    plank.rotation.z = (rand() - 0.5) * 0.018;
    animGroup.add(plank);
  }
  plankGeo.dispose();

  // 4 Chunky Corner Posts
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.bedWallH + 0.06 * S, 0.068 * S, 0.014 * S, 2, L.smooth));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.085 * S, 0.082 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.bedW * 0.5 - 0.024 * S);
      const pz = sz * (L.bedL * 0.5 - 0.024 * S);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const post = makeMesh(`cart_corner_post_${tag}`, postGeo, matWoodDark);
      post.position.set(px, L.bedFloorY + L.bedWallH * 0.5 - 0.01 * S, pz);
      animGroup.add(post);

      const brk = makeMesh(`cart_corner_bracket_${tag}`, bracketGeo, matIron);
      brk.position.set(px, L.bedFloorY + 0.03 * S, pz);
      animGroup.add(brk);

      const riv = makeMesh(`cart_corner_rivet_${tag}`, rivetGeo, matBrass);
      riv.position.set(px + sx * 0.042 * S, L.bedFloorY + 0.03 * S, pz);
      animGroup.add(riv);
    }
  }
  postGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose();

  // Front Headboard (2 chunky horizontal planks)
  const headPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.04 * S, 0.165 * S, 0.042 * S, 0.010 * S, 2, L.smooth));
  for (const [hi, hy] of [[1, 0.11 * S], [2, 0.30 * S]]) {
    const hp = markNamedPart(makeMesh(`cart_headboard_${hi}`, headPlankGeo, matWoodMain));
    hp.position.set(0, L.bedFloorY + hy, L.bedFrontZ - 0.024 * S);
    animGroup.add(hp);
  }
  headPlankGeo.dispose();

  // Slatted Left & Right Sidewalls (slightly flared outward for chunky vinyl diorama silhouette)
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.135 * S, L.bedL - 0.04 * S, 0.010 * S, 2, L.smooth));
  const sideStakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.bedWallH + 0.02 * S, 0.056 * S, 0.010 * S, 1, L.smooth));
  let rightSignHost = null;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const baseSideX = sgn * (L.bedW * 0.5 - 0.018 * S);
    for (const [ri, ry, flareX] of [[1, 0.11 * S, 0.0], [2, 0.29 * S, 0.014 * S]]) {
      const rail = markNamedPart(makeMesh(`cart_side_rail_${tag}_${ri}`, sideRailGeo, matWoodMain));
      rail.position.set(baseSideX + sgn * flareX, L.bedFloorY + ry, 0);
      rail.rotation.z = -sgn * 0.055;
      animGroup.add(rail);
    }
    for (const [si, sz] of [[1, -L.bedL * 0.18], [2, L.bedL * 0.18]]) {
      const stake = makeMesh(`cart_side_stake_${tag}_${si}`, sideStakeGeo, matWoodDark);
      stake.position.set(baseSideX + sgn * 0.012 * S, L.bedFloorY + L.bedWallH * 0.5 - 0.01 * S, sz);
      stake.rotation.z = -sgn * 0.055;
      animGroup.add(stake);
    }
  }
  sideRailGeo.dispose(); sideStakeGeo.dispose();

  // Right-side mounted wooden market signboard + 512px painted Harvest decal
  const signPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.22 * S, 0.54 * S, 0.009 * S, 2, L.smooth));
  rightSignHost = markNamedPart(makeMesh('cart_side_sign_board', signPlankGeo, matWoodDark));
  rightSignHost.position.set(-(L.bedW * 0.5 + 0.022 * S), L.bedFloorY + 0.22 * S, 0);
  animGroup.add(rightSignHost);
  signPlankGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_cart_harvest_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B2E18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#C98F36';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    // Stylized wheat ear emblem on left
    ctx2d.fillStyle = '#F2C14E';
    for (let i = 0; i < 4; i++) {
      ctx2d.beginPath();
      ctx2d.ellipse(74 + i * 12, h * 0.44 - i * 6, 12, 6, -0.5, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.ellipse(74 + i * 12, h * 0.58 + i * 4, 12, 6, 0.5, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARVEST', w * 0.58, h * 0.52, w - 170);
  }, { width: 512, height: 210, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('cart_harvest_sign_decal', rightSignHost, matSignDecal, [0.48 * S, 0.18 * S], {
    face: '-x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Articulated Rear Tailgate (Zeroed Rest Pose + makeOffsetGroup preview sink)
  const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', animGroup, [0, L.bedFloorY, L.bedRearZ + 0.022 * S], {
    role: 'tailgate_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: tailgateOpen
  }));
  const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_open_offset', { rot: [-tailgateOpen * 1.45, 0, 0] });

  const tgW = L.bedW - 0.12 * S;
  const tgPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(tgW, 0.155 * S, 0.036 * S, 0.009 * S, 2, L.smooth));
  for (const [ti, ty] of [[1, 0.10 * S], [2, 0.28 * S]]) {
    const tp = makeMesh(`cart_tailgate_plank_${ti}`, tgPlankGeo, matWoodMain);
    tp.position.set(0, ty, 0);
    tailgateOffset.add(tp);
  }
  tgPlankGeo.dispose();

  const tgBattenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.36 * S, 0.028 * S, 0.008 * S, 1, L.smooth));
  const tgHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.11 * S, 0.048 * S, 0.008 * S, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const batten = makeMesh(`cart_tailgate_batten_${tag}`, tgBattenGeo, matWoodDark);
    batten.position.set(sgn * (tgW * 0.36), 0.19 * S, -0.022 * S);
    tailgateOffset.add(batten);

    const hinge = makeMesh(`cart_tailgate_hinge_${tag}`, tgHingeGeo, matIron);
    hinge.position.set(sgn * (tgW * 0.36), 0.03 * S, -0.012 * S);
    tailgateOffset.add(hinge);
  }
  tgBattenGeo.dispose(); tgHingeGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.032 * S, 0.026 * S, 0.007 * S, 1, 2.8));
  const latchMesh = makeMesh('cart_tailgate_latch', latchGeo, matBrass);
  latchMesh.position.set(0, 0.34 * S, -0.026 * S);
  tailgateOffset.add(latchMesh);
  latchGeo.dispose();

  // 5. Hero Asymmetric Accent: Front-Left Hanging Brass Farm Lantern
  const lanBaseX = L.bedW * 0.5 - 0.024 * S;
  const lanBaseY = L.bedFloorY + L.bedWallH + 0.01 * S;
  const lanBaseZ = L.bedFrontZ - 0.024 * S;
  const lanHookPos = [lanBaseX + 0.12 * S, lanBaseY + 0.24 * S, lanBaseZ + 0.10 * S];
  makeStrutBetween('cart_lantern_post', [lanBaseX, lanBaseY - 0.02 * S, lanBaseZ], [lanBaseX, lanBaseY + 0.25 * S, lanBaseZ], 0.018 * S, matIron, {
    parent: animGroup, embed: 0.02 * S, radialSeg: 8
  });
  makeStrutBetween('cart_lantern_arm', [lanBaseX, lanBaseY + 0.24 * S, lanBaseZ], lanHookPos, 0.016 * S, matIron, {
    parent: animGroup, embed: 0.015 * S, radialSeg: 8
  });
  makeStrutBetween('cart_lantern_chain', lanHookPos, [lanHookPos[0], lanHookPos[1] - 0.07 * S, lanHookPos[2]], 0.009 * S, matIron, {
    parent: animGroup, embed: 0.01 * S, radialSeg: 6
  });

  const lanCenterY = lanHookPos[1] - 0.16 * S;
  const lanCapGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.056 * S, 0.022 * S], [0.026 * S, 0.048 * S], [0, 0.052 * S]], 8);
  const lanCap = markNamedPart(makeMesh('cart_lantern_cap', lanCapGeo, matBrass));
  lanCap.position.set(lanHookPos[0], lanCenterY + 0.052 * S, lanHookPos[2]);
  animGroup.add(lanCap);
  lanCapGeo.dispose();

  const lanBaseGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.064 * S, 0.024 * S], [0, 0.024 * S]], 8);
  const lanBase = makeMesh('cart_lantern_base', lanBaseGeo, matBrass);
  lanBase.position.set(lanHookPos[0], lanCenterY - 0.074 * S, lanHookPos[2]);
  animGroup.add(lanBase);
  lanBaseGeo.dispose();

  const lanCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.044 * S, 0.038 * S, 0.105 * S, 6)));
  const lanCore = markNamedPart(makeMesh('cart_lantern_core', lanCoreGeo, matLanternGlow, false));
  lanCore.position.set(lanHookPos[0], lanCenterY, lanHookPos[2]);
  animGroup.add(lanCore);
  lanCoreGeo.dispose();

  // 6. Optional Harvest Cargo (Structure Knob: Adds/Removes Meshes)
  if (L.hasHarvestCargo) {
    const bale1W = 0.40 * S, bale1H = 0.30 * S, bale1D = 0.50 * S;
    const bale1X = -0.21 * S, bale1Z = L.bedRearZ + 0.35 * S;
    const bale1Geo = makeRoundedBox(bale1W, bale1H, bale1D, 0.045 * S, 2, 2.3);
    const bale1 = markNamedPart(makeMesh('cargo_hay_bale_1', bale1Geo, matHay));
    bale1.position.set(bale1X, L.bedFloorY + bale1H * 0.5 - 0.005 * S, bale1Z);
    bale1.rotation.y = 0.04;
    animGroup.add(bale1);
    bale1Geo.dispose();

    const bale2W = 0.38 * S, bale2H = 0.26 * S, bale2D = 0.46 * S;
    const bale2X = 0.21 * S, bale2Z = L.bedRearZ + 0.34 * S;
    const bale2Geo = makeRoundedBox(bale2W, bale2H, bale2D, 0.042 * S, 2, 2.3);
    const bale2 = markNamedPart(makeMesh('cargo_hay_bale_2', bale2Geo, matHay));
    bale2.position.set(bale2X, L.bedFloorY + bale2H * 0.5 - 0.005 * S, bale2Z);
    bale2.rotation.y = -0.05;
    animGroup.add(bale2);
    bale2Geo.dispose();

    // Twine binding straps around both hay bales
    const twine1Geo = makeRoundedBox(bale1W + 0.016 * S, bale1H + 0.016 * S, 0.022 * S, 0.008 * S, 1, 2.5);
    for (const dz of [-0.12 * S, 0.12 * S]) {
      const tw = makeMesh(`cargo_bale1_twine_${dz > 0 ? 'f' : 'b'}`, twine1Geo, matWoodDark);
      tw.position.set(bale1X, L.bedFloorY + bale1H * 0.5 - 0.005 * S, bale1Z + dz);
      tw.rotation.y = 0.04;
      animGroup.add(tw);
    }
    twine1Geo.dispose();

    const twine2Geo = makeRoundedBox(bale2W + 0.016 * S, bale2H + 0.016 * S, 0.022 * S, 0.008 * S, 1, 2.5);
    for (const dz of [-0.11 * S, 0.11 * S]) {
      const tw = makeMesh(`cargo_bale2_twine_${dz > 0 ? 'f' : 'b'}`, twine2Geo, matWoodDark);
      tw.position.set(bale2X, L.bedFloorY + bale2H * 0.5 - 0.005 * S, bale2Z + dz);
      tw.rotation.y = -0.05;
      animGroup.add(tw);
    }
    twine2Geo.dispose();

    // 3 Sculpted Pumpkins nestled on the hay bales
    const pumpkinSpecs = [
      { id: 1, r: 0.145 * S, pos: [bale1X + 0.03 * S, L.bedFloorY + bale1H + 0.092 * S, bale1Z + 0.02 * S], seed: 11 },
      { id: 2, r: 0.118 * S, pos: [bale2X - 0.02 * S, L.bedFloorY + bale2H + 0.075 * S, bale2Z - 0.04 * S], seed: 23 },
      { id: 3, r: 0.095 * S, pos: [bale2X + 0.03 * S, L.bedFloorY + bale2H + 0.062 * S, bale2Z + 0.14 * S], seed: 37 }
    ];
    for (const pk of pumpkinSpecs) {
      const pGeo = makeSmoothBlob(pk.r, {
        wSeg: 14, hSeg: 10, amp: 0.07, freq: 6.0, scaleX: 1.12, scaleY: 0.80, scaleZ: 1.12, seed: pk.seed
      });
      const pMesh = markNamedPart(makeMesh(`cargo_pumpkin_${pk.id}`, pGeo, matPumpkin));
      pMesh.position.set(pk.pos[0], pk.pos[1], pk.pos[2]);
      pMesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
      animGroup.add(pMesh);
      pGeo.dispose();

      const stemPts = [
        [pk.pos[0], pk.pos[1] + pk.r * 0.68, pk.pos[2]],
        [pk.pos[0] + 0.012 * S, pk.pos[1] + pk.r * 0.98, pk.pos[2] + 0.01 * S],
        [pk.pos[0] + 0.032 * S, pk.pos[1] + pk.r * 1.16, pk.pos[2] + 0.024 * S]
      ];
      const stemGeo = makeTaperedTube(stemPts, [pk.r * 0.15, pk.r * 0.11, pk.r * 0.07], 6, 6, { capEnds: true });
      animGroup.add(makeMesh(`cargo_pumpkin_stem_${pk.id}`, stemGeo, matLeaf));
      stemGeo.dispose();
    }

    // Open Wooden Apple Crate in front-right bed corner
    const crateW = 0.36 * S, crateH = 0.24 * S, crateD = 0.34 * S;
    const crateX = 0.20 * S, crateZ = L.bedFrontZ - 0.28 * S;
    const crateGeo = makeRecessedPanel(crateW, crateH, crateD, 0.036 * S, crateH * 0.68, 0.012 * S, { upAxis: '+y' });
    const crateMesh = markNamedPart(makeMesh('cargo_apple_crate', crateGeo, matWoodMain));
    crateMesh.position.set(crateX, L.bedFloorY + crateH * 0.5 - 0.004 * S, crateZ);
    crateMesh.rotation.y = -0.06;
    animGroup.add(crateMesh);
    crateGeo.dispose();

    const rApple = 0.048 * S;
    const appleGeo = makeSmoothBlob(rApple, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.04, scaleY: 0.92, scaleZ: 1.04, seed: 5 });
    const appleOffsets = [
      [-0.075, 0.18, -0.055],
      [0.065, 0.18, -0.045],
      [-0.055, 0.18, 0.065],
      [0.072, 0.18, 0.060],
      [0.005, 0.235, 0.005]
    ];
    for (const [ai, [ax, ay, az]] of appleOffsets.entries()) {
      const apple = makeMesh(`cargo_apple_${ai + 1}`, appleGeo, matApple);
      apple.position.set(crateX + ax * S, L.bedFloorY + ay * S, crateZ + az * S);
      animGroup.add(apple);
    }
    appleGeo.dispose();

    // Plump Tied Burlap Grain Sack in front-left bed corner
    const sackX = -0.22 * S, sackZ = L.bedFrontZ - 0.28 * S;
    const sackGeo = makeSmoothBlob(0.175 * S, {
      wSeg: 12, hSeg: 10, amp: 0.06, freq: 3.5, scaleX: 1.05, scaleY: 1.28, scaleZ: 0.96, seed: 19
    });
    const sackMesh = markNamedPart(makeMesh('cargo_grain_sack', sackGeo, matBurlap));
    sackMesh.position.set(sackX, L.bedFloorY + 0.20 * S, sackZ);
    sackMesh.rotation.set(0.14, 0.25, -0.08);
    animGroup.add(sackMesh);
    sackGeo.dispose();

    const sackTieGeo = new THREE.TorusGeometry(0.068 * S, 0.015 * S, 7, 12);
    sackTieGeo.rotateX(Math.PI * 0.5);
    const sackTie = makeMesh('cargo_grain_sack_tie', sackTieGeo, matWoodDark);
    sackTie.position.set(sackX - 0.015 * S, L.bedFloorY + 0.37 * S, sackZ + 0.025 * S);
    animGroup.add(sackTie);
    sackTieGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('front_entry', animGroup, [0, L.stringerY + 0.16 * S, L.shaftTipZ + 0.06 * S], [0, 0, 0], {
    accepts: ['character_driver', 'prop_small']
  });
  addSocket('cargo_slot_1', animGroup, [0, L.bedFloorY + 0.02 * S, L.bedRearZ + 0.36 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('cargo_slot_2', animGroup, [0, L.bedFloorY + 0.02 * S, L.bedFrontZ - 0.28 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.bedFloorY + L.bedWallH + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_cart_body',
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