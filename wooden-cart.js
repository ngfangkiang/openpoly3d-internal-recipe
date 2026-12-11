// Asset: wooden_cart | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized wooden merchant cart with spoked rolling wheels, hinged double rear cargo doors,
// optional arched canvas canopy, packed barrel/crate/sack load, and hanging front-left brass lantern.

export const meta = {
  id: 'wooden_cart',
  name: 'Wooden Merchant Cart',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cargo_transport', 'customizable_colorway'],
  sceneTags: ['cart', 'wooden', 'merchant', 'wagon', 'farm', 'medieval', 'crafting', 'cargo', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of wooden cargo bed for crates, barrels, or resource bundles',
    slot_1: 'Front-left cargo bay slot inside cart bed',
    slot_2: 'Rear-right cargo bay slot inside cart bed',
    top_stack: 'Top ridge above cart bed or canopy for hanging banners or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harvest_oak',
      options: ['harvest_oak', 'guild_walnut', 'nordic_pine']
    },
    bedLength: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.25,
      max: 1.95,
      step: 0.05
    },
    hasCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCargoLoad: {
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
      label: 'Harvest Merchant Cart',
      values: { colorway: 'harvest_oak', bedLength: 1.56, hasCanopy: true, hasCargoLoad: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Pine Handcart',
      values: { colorway: 'nordic_pine', bedLength: 1.25, hasCanopy: false, hasCargoLoad: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Guild Wagon',
      values: { colorway: 'guild_walnut', bedLength: 1.95, hasCanopy: true, hasCargoLoad: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Lantern Peddler',
      values: { colorway: 'guild_walnut', bedLength: 1.60, hasCanopy: true, hasCargoLoad: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Supply Cart',
      values: { colorway: 'nordic_pine', bedLength: 1.70, hasCanopy: false, hasCargoLoad: true, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'oak_storage_barrel',
    'reinforced_supply_crate',
    'burlap_grain_sacks',
    'wooden_market_stall'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeLoftSurface, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harvest_oak', 'guild_walnut', 'nordic_pine'], 'harvest_oak');
  const bedLength = clamp(options.bedLength, 1.25, 1.95, 1.56);
  const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
  const hasCargoLoad = options.hasCargoLoad !== undefined ? Boolean(options.hasCargoLoad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, bedLength, hasCanopy, hasCargoLoad, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    harvest_oak: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      canvas: '#EFE4CE',
      stripe: '#C93B4B',
      burlap: '#C7A97B',
      leather: '#5A3A22',
      glow: '#FF9E2C'
    },
    guild_walnut: {
      wood: '#734B2D',
      woodDark: '#4D311C',
      iron: '#313740',
      brass: '#E2B454',
      canvas: '#E4D8C3',
      stripe: '#2F6FD6',
      burlap: '#B89B6E',
      leather: '#4A2E1B',
      glow: '#FFB347'
    },
    nordic_pine: {
      wood: '#B48856',
      woodDark: '#825D36',
      iron: '#444C57',
      brass: '#C99A49',
      canvas: '#F2ECE0',
      stripe: '#3B8C5A',
      burlap: '#CDB287',
      leather: '#664328',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.harvest_oak;

  const S = scaleVal;
  const rWheel = 0.44 * S;
  const wheelW = 0.084 * S;
  const rHub = 0.088 * S;
  const hubLen = 0.16 * S;
  const axleY = rWheel;
  const axleZ = -0.06 * S;
  const bedW = 1.08 * S;
  const bedL = bedLength * S;
  const wheelX = bedW * 0.5 + 0.058 * S + wheelW * 0.5;
  const bedBotY = axleY + 0.095 * S;
  const floorThick = 0.044 * S;
  const bedFloorTopY = bedBotY + floorThick;
  const sideWallH = 0.44 * S;
  const bedTopY = bedFloorTopY + sideWallH;
  const postW = 0.062 * S;
  const canopyArchH = 0.58 * S;
  const shaftLen = 0.78 * S;

  const L = strictLayout({
    S, rWheel, wheelW, rHub, hubLen, axleY, axleZ,
    bedW, bedL, wheelX, bedBotY, floorThick, bedFloorTopY,
    sideWallH, bedTopY, postW, canopyArchH, shaftLen,
    hasCanopy, hasCargoLoad, openAmount
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;
  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_cart_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matWheelWood = makeMat('mat_cart_wheel_wood', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02, aoAxis: 'radial_y'
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matWheelIron = makeMat('mat_cart_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y'
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCanvas = makeMat('mat_cart_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matStripe = makeMat('mat_cart_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBurlap = makeMat('mat_cart_burlap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_cart_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.70, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matLanternCore = makeMat('mat_cart_lantern_core', 'emissive_core', {
    color: '#FFF2CC',
    roughness: 0.14,
    metalness: 0.08,
    emissive: pal.glow,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: pal.glow,
    dayEmissiveIntensity: 0.20,
    nightEmissive: pal.glow,
    nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harvest_oak;
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_wood_dark) matByName.mat_cart_wood_dark.color.set(p.woodDark);
    if (matByName.mat_cart_wheel_wood) matByName.mat_cart_wheel_wood.color.set(p.woodDark);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_wheel_iron) matByName.mat_cart_wheel_iron.color.set(p.iron);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_canvas) matByName.mat_cart_canvas.color.set(p.canvas);
    if (matByName.mat_cart_stripe) matByName.mat_cart_stripe.color.set(p.stripe);
    if (matByName.mat_cart_burlap) matByName.mat_cart_burlap.color.set(p.burlap);
    if (matByName.mat_cart_leather) matByName.mat_cart_leather.color.set(p.leather);
    if (matByName.mat_cart_lantern_core) {
      setDayEmissive(matByName.mat_cart_lantern_core, p.glow, 0.20);
      setNightEmissive(matByName.mat_cart_lantern_core, p.glow, 1.45);
    }
  });

  const bodyGroup = makeGroup('cart_body_group');
  animGroup.add(bodyGroup);

  // 1. Underframe Chassis, Axle Beam & Bolsters
  const axleBeamGeo = makeRoundedBox(L.wheelX * 2 + 0.14 * S, 0.082 * S, 0.092 * S, 0.016 * S, 2, smoothVal);
  const axleBeam = markNamedPart(makeMesh('cart_axle_beam', axleBeamGeo, matWoodDark));
  axleBeam.position.set(0, L.axleY, L.axleZ);
  bodyGroup.add(axleBeam);
  axleBeamGeo.dispose();

  const railGeo = makeRoundedBox(0.068 * S, 0.062 * S, L.bedL + 0.06 * S, 0.012 * S, 2, smoothVal);
  const bolsterGeo = makeRoundedBox(0.088 * S, L.bedBotY - L.axleY + 0.02 * S, 0.12 * S, 0.014 * S, 2, smoothVal);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.022 * S, 0.132 * S, 0.005 * S, 1, 3.0));
  for (const [si, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const rail = makeMesh(`chassis_rail_${tag}`, railGeo, matWoodDark);
    rail.position.set(sx * (L.bedW * 0.38), L.bedBotY - 0.026 * S, 0);
    bodyGroup.add(rail);

    const bolster = makeMesh(`axle_bolster_${tag}`, bolsterGeo, matWoodDark);
    bolster.position.set(sx * (L.bedW * 0.38), (L.axleY + L.bedBotY) * 0.5, L.axleZ);
    bodyGroup.add(bolster);

    const strap = makeMesh(`axle_clamp_${tag}_${si}`, strapGeo, matIron);
    strap.position.set(sx * (L.bedW * 0.38), L.axleY - 0.042 * S, L.axleZ);
    bodyGroup.add(strap);
  }
  railGeo.dispose();
  bolsterGeo.dispose();
  strapGeo.dispose();

  const crossGeo = makeRoundedBox(L.bedW - 0.04 * S, 0.052 * S, 0.064 * S, 0.010 * S, 2, smoothVal);
  for (const [ci, cz] of [-L.bedL * 0.42, 0, L.bedL * 0.42].entries()) {
    const cross = makeMesh(`chassis_cross_${ci}`, crossGeo, matWoodDark);
    cross.position.set(0, L.bedBotY - 0.024 * S, cz);
    bodyGroup.add(cross);
  }
  crossGeo.dispose();

  // 2. Planked Cargo Bed Floor
  const plankCount = 5;
  const plankW = (L.bedW - 0.06 * S) / plankCount - 0.006 * S;
  const plankGeo = makeRoundedBox(plankW, L.floorThick, L.bedL - 0.02 * S, 0.008 * S, 2, smoothVal);
  for (let i = 0; i < plankCount; i++) {
    const px = -((plankCount - 1) * 0.5 - i) * (plankW + 0.006 * S);
    const plank = makeMesh(`bed_floor_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
    plank.position.set(px, L.bedBotY + L.floorThick * 0.5, 0);
    plank.rotation.z = (rand() - 0.5) * 0.016;
    bodyGroup.add(plank);
  }
  plankGeo.dispose();

  // 3. Corner & Side Posts + Slatted Side Walls
  const postH = L.sideWallH + 0.075 * S;
  const postGeo = makeRoundedBox(L.postW, postH, L.postW, 0.012 * S, 2, smoothVal);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.014 * S, 0.042 * S, L.postW + 0.014 * S, 0.006 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  const postZs = [-L.bedL * 0.5 + L.postW * 0.5, 0, L.bedL * 0.5 - L.postW * 0.5];
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const [pi, pz] of postZs.entries()) {
      const post = makeMesh(`bed_post_${sideTag}_${pi}`, postGeo, matWoodDark);
      post.position.set(sx * (L.bedW * 0.5 - L.postW * 0.5), L.bedBotY + postH * 0.5, pz);
      bodyGroup.add(post);

      const cap = makeMesh(`bed_post_cap_${sideTag}_${pi}`, bracketGeo, matIron);
      cap.position.set(sx * (L.bedW * 0.5 - L.postW * 0.5), L.bedTopY + 0.012 * S, pz);
      bodyGroup.add(cap);

      const riv = makeMesh(`bed_post_rivet_${sideTag}_${pi}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.bedW * 0.5 + 0.008 * S), L.bedTopY + 0.012 * S, pz);
      bodyGroup.add(riv);
    }

    const lowerSideGeo = makeRoundedBox(0.036 * S, L.sideWallH * 0.46, L.bedL - L.postW * 1.1, 0.008 * S, 2, smoothVal);
    const lowerSide = makeMesh(`bed_side_lower_${sideTag}`, lowerSideGeo, matWood);
    lowerSide.position.set(sx * (L.bedW * 0.5 - L.postW * 0.5), L.bedFloorTopY + L.sideWallH * 0.24, 0);
    bodyGroup.add(lowerSide);
    lowerSideGeo.dispose();

    const slatGeo = makeRoundedBox(0.030 * S, L.sideWallH * 0.22, L.bedL - L.postW * 1.1, 0.007 * S, 2, smoothVal);
    for (const [ri, frac] of [0.64, 0.90].entries()) {
      const slat = makeMesh(`bed_side_rail_${sideTag}_${ri + 1}`, slatGeo, ri === 1 ? matWoodDark : matWood);
      slat.position.set(sx * (L.bedW * 0.5 - L.postW * 0.5), L.bedFloorTopY + L.sideWallH * frac, 0);
      bodyGroup.add(slat);
    }
    slatGeo.dispose();

    makeStrutBetween(
      `bed_side_brace_${sideTag}_f`,
      [sx * (L.bedW * 0.5 - L.postW * 0.5), L.bedFloorTopY + 0.05 * S, 0.02 * S],
      [sx * (L.bedW * 0.5 - L.postW * 0.5), L.bedTopY - 0.05 * S, L.bedL * 0.44],
      0.016 * S, matWoodDark, { parent: bodyGroup, embed: 0.012 * S }
    );
    makeStrutBetween(
      `bed_side_brace_${sideTag}_b`,
      [sx * (L.bedW * 0.5 - L.postW * 0.5), L.bedFloorTopY + 0.05 * S, -0.02 * S],
      [sx * (L.bedW * 0.5 - L.postW * 0.5), L.bedTopY - 0.05 * S, -L.bedL * 0.44],
      0.016 * S, matWoodDark, { parent: bodyGroup, embed: 0.012 * S }
    );
  }
  postGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  // 4. Front Arched Headboard + Guild Crest Decal
  const hbW = L.bedW - L.postW * 1.15;
  const hbH = L.sideWallH + 0.08 * S;
  const hbPts = [
    [-hbW * 0.5, 0],
    [hbW * 0.5, 0],
    [hbW * 0.5, hbH * 0.78],
    [hbW * 0.24, hbH],
    [-hbW * 0.24, hbH],
    [-hbW * 0.5, hbH * 0.78]
  ];
  const frontBoardGeo = makeBeveledExtrude(hbPts, 0.042 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  });
  const frontBoard = markNamedPart(makeMesh('cart_front_headboard', frontBoardGeo, matWood));
  frontBoard.position.set(0, L.bedFloorTopY, L.bedL * 0.5 - L.postW * 0.5);
  bodyGroup.add(frontBoard);
  frontBoardGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_cart_guild_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2F18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F3D69E';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUILD CO.', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('cart_front_crest', frontBoard, matCrestDecal, [0.42 * S, 0.19 * S], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: bodyGroup
  });

  // 5. Front Pull Shafts & Grounded Kickstand Legs
  const rShaft = 0.026 * S;
  const legShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.032 * S, 0.072 * S, 0.007 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xBase = sx * (L.bedW * 0.36);
    const xTip = sx * (L.bedW * 0.30);
    const shaftPts = [
      [xBase, L.bedBotY - 0.015 * S, L.bedL * 0.20],
      [xBase, L.bedBotY - 0.005 * S, L.bedL * 0.5 + L.shaftLen * 0.35],
      [xTip, L.bedBotY + 0.065 * S, L.bedL * 0.5 + L.shaftLen * 0.72],
      [xTip, L.bedBotY + 0.105 * S, L.bedL * 0.5 + L.shaftLen]
    ];
    const shaftGeo = makeTaperedTube(shaftPts, [rShaft * 1.15, rShaft, rShaft * 0.92, rShaft * 0.85], 16, 10, { capEnds: true });
    const shaft = markNamedPart(makeMesh(`pull_shaft_${tag}`, shaftGeo, matWoodDark));
    bodyGroup.add(shaft);
    shaftGeo.dispose();

    const gripPts = [
      [xTip, L.bedBotY + 0.078 * S, L.bedL * 0.5 + L.shaftLen * 0.78],
      [xTip, L.bedBotY + 0.102 * S, L.bedL * 0.5 + L.shaftLen * 0.96]
    ];
    const gripGeo = makeTaperedTube(gripPts, rShaft * 1.05, 8, 10, { capEnds: true });
    bodyGroup.add(makeMesh(`pull_grip_${tag}`, gripGeo, matLeather));
    gripGeo.dispose();

    // Resting kickstand leg touching y = 0.0
    const legTopZ = L.bedL * 0.5 + 0.16 * S;
    const legBotZ = L.bedL * 0.5 + 0.24 * S;
    makeStrutBetween(
      `rest_leg_${tag}`,
      [xBase, L.bedBotY - 0.01 * S, legTopZ],
      [xBase, 0.022 * S, legBotZ],
      [0.024 * S, 0.020 * S], matWoodDark, { parent: bodyGroup, embedA: 0.018 * S, embedB: 0.010 * S }
    );
    const shoe = makeMesh(`rest_leg_shoe_${tag}`, legShoeGeo, matIron);
    shoe.position.set(xBase, 0.016 * S, legBotZ);
    bodyGroup.add(shoe);
  }
  legShoeGeo.dispose();

  makeStrutBetween(
    'pull_shaft_crossbar',
    [-L.bedW * 0.35, L.bedBotY + 0.006 * S, L.bedL * 0.5 + 0.24 * S],
    [L.bedW * 0.35, L.bedBotY + 0.006 * S, L.bedL * 0.5 + 0.24 * S],
    0.022 * S, matWood, { parent: bodyGroup, embed: 0.015 * S }
  );

  // 6. Spoked Wooden Rolling Wheels (wheel_l_pivot, wheel_r_pivot)
  const buildWoodenWheel = (sideTag, sx) => {
    const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${sideTag}_pivot`, animGroup, [sx * L.wheelX, L.axleY, L.axleZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const halfW = L.wheelW * 0.5;
    const rInnerFelloe = L.rWheel - 0.068 * S;
    const rOuterFelloe = L.rWheel - 0.016 * S;

    const tireProfile = [
      [rOuterFelloe, -halfW],
      [L.rWheel, -halfW * 0.92],
      [L.rWheel, halfW * 0.92],
      [rOuterFelloe, halfW],
      [rOuterFelloe, -halfW]
    ];
    const tireGeo = makeLatheProfile(tireProfile, 24);
    const tireMesh = makeMesh(`wheel_tire_${sideTag}`, tireGeo, matWheelIron);
    tireMesh.rotation.z = Math.PI * 0.5;
    wPivot.add(tireMesh);
    tireGeo.dispose();

    const felloeProfile = [
      [rInnerFelloe, -halfW * 0.88],
      [rOuterFelloe + 0.003 * S, -halfW * 0.88],
      [rOuterFelloe + 0.003 * S, halfW * 0.88],
      [rInnerFelloe, halfW * 0.88],
      [rInnerFelloe, -halfW * 0.88]
    ];
    const felloeGeo = makeLatheProfile(felloeProfile, 24);
    const felloeMesh = makeMesh(`wheel_felloe_${sideTag}`, felloeGeo, matWheelWood);
    felloeMesh.rotation.z = Math.PI * 0.5;
    wPivot.add(felloeMesh);
    felloeGeo.dispose();

    const hubProfile = [
      [0, -L.hubLen * 0.5],
      [L.rHub * 0.78, -L.hubLen * 0.5],
      [L.rHub, -L.hubLen * 0.28],
      [L.rHub, L.hubLen * 0.28],
      [L.rHub * 0.78, L.hubLen * 0.5],
      [0, L.hubLen * 0.5]
    ];
    const hubGeo = makeLatheProfile(hubProfile, 16);
    const hubMesh = makeMesh(`wheel_hub_${sideTag}`, hubGeo, matWheelWood);
    hubMesh.rotation.z = Math.PI * 0.5;
    wPivot.add(hubMesh);
    hubGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0],
      [L.rHub * 0.56, 0],
      [L.rHub * 0.52, 0.028 * S],
      [0, 0.036 * S]
    ], 12);
    const capMesh = makeMesh(`wheel_hubcap_${sideTag}`, capGeo, matBrass);
    capMesh.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    capMesh.position.set(sx * (L.hubLen * 0.48), 0, 0);
    wPivot.add(capMesh);
    capGeo.dispose();

    const spokeCount = 8;
    const spokeLen = rInnerFelloe - L.rHub * 0.75 + 0.022 * S;
    const spokeGeo = makeRoundedBox(0.032 * S, spokeLen, 0.034 * S, 0.007 * S, 1, 2.5);
    for (let k = 0; k < spokeCount; k++) {
      const ang = (k / spokeCount) * Math.PI * 2;
      const spoke = makeMesh(`wheel_spoke_${sideTag}_${k + 1}`, spokeGeo, matWheelWood);
      const rMid = L.rHub * 0.75 + spokeLen * 0.5 - 0.008 * S;
      spoke.position.set(0, Math.cos(ang) * rMid, Math.sin(ang) * rMid);
      spoke.rotation.x = ang;
      wPivot.add(spoke);
    }
    spokeGeo.dispose();
  };
  buildWoodenWheel('l', 1);
  buildWoodenWheel('r', -1);

  // 7. Hinged Double Rear Cargo Doors (door_l_pivot, door_r_pivot)
  const doorClearW = L.bedW - L.postW * 2.0;
  const singleDoorW = doorClearW * 0.5 - 0.006 * S;
  const doorH = L.sideWallH - 0.016 * S;
  const doorZ = -L.bedL * 0.5 + L.postW * 0.5;

  const buildRearDoor = (sideTag, sx) => {
    const hingeX = sx * (L.bedW * 0.5 - L.postW);
    const openSign = sx > 0 ? -1 : 1;
    const dPivot = markNamedPart(mountPivotAtLocal(`door_${sideTag}_pivot`, animGroup, [hingeX, L.bedFloorTopY + L.sideWallH * 0.5, doorZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: sx > 0 ? [-125, 0] : [0, 125] },
      defaultOpenRatio: openAmount
    }));
    const dOffset = makeOffsetGroup(dPivot, `door_${sideTag}_offset`, {
      rot: [0, openSign * openAmount * 1.65, 0]
    });

    const panelGeo = makeRoundedBox(singleDoorW, doorH, 0.038 * S, 0.008 * S, 2, smoothVal);
    const panel = makeMesh(`rear_door_panel_${sideTag}`, panelGeo, matWood);
    panel.position.set(-sx * (singleDoorW * 0.5 + 0.002 * S), 0, 0);
    dOffset.add(panel);
    panelGeo.dispose();

    const hingeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(singleDoorW * 0.74, 0.036 * S, 0.014 * S, 0.004 * S, 1, 3.0));
    for (const [hi, hy] of [-doorH * 0.30, doorH * 0.30].entries()) {
      const hBar = makeMesh(`rear_door_hinge_${sideTag}_${hi + 1}`, hingeBarGeo, matIron);
      hBar.position.set(-sx * (singleDoorW * 0.38), hy, -0.022 * S);
      dOffset.add(hBar);
    }
    hingeBarGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.072 * S, 0.024 * S, 0.006 * S, 1, 3.0));
    const latch = makeMesh(`rear_door_latch_${sideTag}`, latchGeo, matBrass);
    latch.position.set(-sx * (singleDoorW - 0.038 * S), 0.02 * S, -0.024 * S);
    dOffset.add(latch);
    latchGeo.dispose();
  };
  buildRearDoor('l', 1);
  buildRearDoor('r', -1);

  // 8. Hero Asymmetry: Front-Left Hanging Brass Lantern (+X) & Right-Side Coiled Rope (-X)
  const postFrontLX = L.bedW * 0.5 - L.postW * 0.5;
  const postFrontZ = L.bedL * 0.5 - L.postW * 0.5;
  const hookPts = [
    [postFrontLX, L.bedTopY + 0.02 * S, postFrontZ],
    [postFrontLX + 0.02 * S, L.bedTopY + 0.24 * S, postFrontZ + 0.02 * S],
    [postFrontLX + 0.08 * S, L.bedTopY + 0.28 * S, postFrontZ + 0.14 * S],
    [postFrontLX + 0.10 * S, L.bedTopY + 0.23 * S, postFrontZ + 0.18 * S]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.012 * S, 12, 8, { capEnds: true });
  bodyGroup.add(markNamedPart(makeMesh('lantern_bracket', hookGeo, matIron)));
  hookGeo.dispose();

  const lx = postFrontLX + 0.10 * S;
  const ly = L.bedTopY + 0.12 * S;
  const lz = postFrontZ + 0.18 * S;
  const lanternCapGeo = makeLatheProfile([
    [0, 0.075 * S], [0.022 * S, 0.068 * S], [0.072 * S, 0.028 * S], [0.078 * S, 0], [0, 0]
  ], 6);
  const lanternCap = makeMesh('lantern_cap', lanternCapGeo, matBrass);
  lanternCap.position.set(lx, ly + 0.035 * S, lz);
  bodyGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [0.064 * S, 0], [0.056 * S, 0.026 * S], [0, 0.026 * S]
  ], 6);
  const lanternBase = makeMesh('lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lx, ly - 0.085 * S, lz);
  bodyGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternCoreGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.050 * S, 0.048 * S], [0.044 * S, 0.098 * S], [0, 0.098 * S]
  ], 6);
  const lanternCore = markNamedPart(makeMesh('lantern_glow_core', lanternCoreGeo, matLanternCore, false));
  lanternCore.position.set(lx, ly - 0.062 * S, lz);
  bodyGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  // Right-side coiled rope on iron peg (asymmetric balance)
  const ropePeg = makeMesh('rope_peg_r', new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.075 * S, 8), matIron);
  ropePeg.rotation.z = Math.PI * 0.5;
  ropePeg.position.set(-L.bedW * 0.5 - 0.028 * S, L.bedTopY - 0.08 * S, L.bedL * 0.24);
  bodyGroup.add(ropePeg);
  const ropeTorusGeo = new THREE.TorusGeometry(0.085 * S, 0.016 * S, 8, 16);
  for (let ri = 0; ri < 2; ri++) {
    const coil = makeMesh(`side_rope_coil_${ri + 1}`, ropeTorusGeo, matBurlap);
    coil.rotation.y = Math.PI * 0.5;
    coil.position.set(-L.bedW * 0.5 - (0.036 + ri * 0.026) * S, L.bedTopY - 0.14 * S, L.bedL * 0.24);
    bodyGroup.add(coil);
  }
  ropeTorusGeo.dispose();

  // 9. Optional Arched Canvas Canopy (hasCanopy)
  if (hasCanopy) {
    const canopyHalfW = L.bedW * 0.5 - L.postW * 0.45;
    const hoopZs = [-L.bedL * 0.46, 0, L.bedL * 0.46];
    for (const [hi, hz] of hoopZs.entries()) {
      const hoopPts = [];
      for (let s = 0; s <= 12; s++) {
        const ang = (s / 12) * Math.PI;
        hoopPts.push([
          Math.cos(ang) * canopyHalfW,
          L.bedTopY - 0.01 * S + Math.sin(ang) * L.canopyArchH,
          hz
        ]);
      }
      const hoopGeo = makeTaperedTube(hoopPts, 0.018 * S, 18, 8, { capEnds: true });
      bodyGroup.add(makeMesh(`canopy_hoop_${hi + 1}`, hoopGeo, matWoodDark));
      hoopGeo.dispose();
    }

    makeStrutBetween(
      'canopy_ridge_pole',
      [0, L.bedTopY + L.canopyArchH - 0.015 * S, -L.bedL * 0.52],
      [0, L.bedTopY + L.canopyArchH - 0.015 * S, L.bedL * 0.52],
      0.020 * S, matWoodDark, { parent: bodyGroup }
    );

    const buildCanopyArchProfile = (rOutX, rOutY, thick) => {
      const pts = [];
      const steps = 14;
      for (let i = 0; i <= steps; i++) {
        const ang = (i / steps) * Math.PI;
        pts.push([Math.cos(ang) * rOutX, Math.sin(ang) * rOutY]);
      }
      for (let i = steps; i >= 0; i--) {
        const ang = (i / steps) * Math.PI;
        pts.push([Math.cos(ang) * (rOutX - thick), Math.sin(ang) * (rOutY - thick)]);
      }
      return pts;
    };

    const archProfile = buildCanopyArchProfile(canopyHalfW + 0.042 * S, L.canopyArchH + 0.036 * S, 0.022 * S);
    const canopyPath = [
      [0, L.bedTopY + 0.02 * S, -L.bedL * 0.54],
      [0, L.bedTopY + 0.02 * S, 0],
      [0, L.bedTopY + 0.02 * S, L.bedL * 0.54]
    ];
    const canopyStations = [
      { t: 0.0, profile: archProfile, scaleX: 1.0, scaleY: 1.0 },
      { t: 0.5, profile: archProfile, scaleX: 1.01, scaleY: 0.99 },
      { t: 1.0, profile: archProfile, scaleX: 1.0, scaleY: 1.0 }
    ];
    const canopyGeo = makeLoftSurface(canopyPath, canopyStations, {
      tubularSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    bodyGroup.add(markNamedPart(makeMesh('cart_canopy_canvas', canopyGeo, matCanvas)));
    canopyGeo.dispose();

    const stripeProfile = buildCanopyArchProfile(canopyHalfW + 0.052 * S, L.canopyArchH + 0.046 * S, 0.012 * S);
    const stripePath = [
      [0, L.bedTopY + 0.02 * S, -0.14 * S],
      [0, L.bedTopY + 0.02 * S, 0.14 * S]
    ];
    const stripeGeo = makeLoftSurface(stripePath, [
      { t: 0.0, profile: stripeProfile, scaleX: 1.0, scaleY: 1.0 },
      { t: 1.0, profile: stripeProfile, scaleX: 1.0, scaleY: 1.0 }
    ], { tubularSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    bodyGroup.add(makeMesh('cart_canopy_stripe', stripeGeo, matStripe));
    stripeGeo.dispose();
  }

  // 10. Optional Packed Cargo Load (hasCargoLoad) — Sum-of-Radii Spaced
  if (hasCargoLoad) {
    // Oak Barrel (front-left)
    const rBarrel = 0.165 * S;
    const barrelH = 0.44 * S;
    const barrelX = -0.20 * S;
    const barrelZ = 0.22 * S;
    const barrelGeo = makeLatheProfile([
      [0, 0],
      [rBarrel * 0.84, 0],
      [rBarrel, barrelH * 0.5],
      [rBarrel * 0.84, barrelH],
      [0, barrelH]
    ], 16);
    const barrel = markNamedPart(makeMesh('cargo_oak_barrel', barrelGeo, matWood));
    barrel.position.set(barrelX, L.bedFloorTopY, barrelZ);
    bodyGroup.add(barrel);
    barrelGeo.dispose();

    const hoopGeo = new THREE.TorusGeometry(rBarrel * 0.96, 0.011 * S, 6, 16);
    for (const [hi, frac] of [0.24, 0.76].entries()) {
      const hoop = makeMesh(`cargo_barrel_hoop_${hi + 1}`, hoopGeo, matIron);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(barrelX, L.bedFloorTopY + barrelH * frac, barrelZ);
      bodyGroup.add(hoop);
    }
    hoopGeo.dispose();

    // Reinforced Supply Crate (rear-right)
    const crateW = 0.34 * S;
    const crateH = 0.31 * S;
    const crateD = 0.34 * S;
    const crateX = 0.18 * S;
    const crateZ = -0.23 * S;
    const crateGeo = makeRoundedBox(crateW, crateH, crateD, 0.016 * S, 2, smoothVal);
    const crate = markNamedPart(makeMesh('cargo_supply_crate', crateGeo, matWoodDark));
    crate.position.set(crateX, L.bedFloorTopY + crateH * 0.5, crateZ);
    crate.rotation.y = 0.08;
    bodyGroup.add(crate);
    crateGeo.dispose();

    const crateBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW + 0.016 * S, 0.036 * S, crateD + 0.016 * S, 0.006 * S, 1, 3.0));
    const crateBand = makeMesh('cargo_crate_band', crateBandGeo, matBrass);
    crateBand.position.set(crateX, L.bedFloorTopY + crateH * 0.78, crateZ);
    crateBand.rotation.y = 0.08;
    bodyGroup.add(crateBand);
    crateBandGeo.dispose();

    // Two Plump Burlap Grain Sacks (front-right & rear-left)
    const rSack = 0.145 * S;
    const sackGeo = makeSmoothBlob(rSack, {
      wSeg: 12, hSeg: 10, amp: 0.07, freq: 2.6, scaleX: 1.0, scaleY: 1.18, scaleZ: 0.94, seed: 19
    });
    const sackSpecs = [
      { id: 1, x: 0.20 * S, z: 0.22 * S, ry: 0.45 },
      { id: 2, x: -0.20 * S, z: -0.22 * S, ry: -0.62 }
    ];
    for (const sk of sackSpecs) {
      const sack = makeMesh(`cargo_grain_sack_${sk.id}`, sackGeo, matBurlap);
      sack.position.set(sk.x, L.bedFloorTopY + rSack * 1.05, sk.z);
      sack.rotation.y = sk.ry;
      bodyGroup.add(sack);

      const tie = makeMesh(`cargo_sack_tie_${sk.id}`, new THREE.TorusGeometry(0.038 * S, 0.010 * S, 6, 12), matLeather);
      tie.rotation.x = Math.PI * 0.5;
      tie.position.set(sk.x, L.bedFloorTopY + rSack * 2.02, sk.z);
      bodyGroup.add(tie);
    }
    sackGeo.dispose();
  }

  // 11. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.bedFloorTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-0.20 * S, L.bedFloorTopY + 0.04 * S, 0.22 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0.18 * S, L.bedFloorTopY + 0.04 * S, -0.23 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, hasCanopy ? L.bedTopY + L.canopyArchH + 0.04 * S : L.bedTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bodyGroup, {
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