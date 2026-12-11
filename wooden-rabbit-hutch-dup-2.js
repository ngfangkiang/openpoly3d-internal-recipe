// Asset: wooden_rabbit_hutch | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy artisan wooden rabbit hutch with hinged pent roof, wire-mesh run door,
// pull-out galvanized tray, sleeping cubby, hay rack, water bottle & brass lantern.

export const meta = {
  id: 'wooden_rabbit_hutch',
  name: 'Wooden Rabbit Hutch',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['rabbit_hutch', 'wooden', 'cozy', 'outdoor', 'homestead', 'pet_shelter', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside wire-mesh run floor for rabbit pet, bedding, or small treats',
    top_stack: 'Top of hinged roof lid for placing hay bales, feed bags, or small tools',
    slot_1: 'Right exterior wall hook for hanging water bottle or outdoor accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_barn',
      options: ['cedar_barn', 'honey_pine', 'sage_cottage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hutchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.96,
      max: 1.56,
      step: 0.06
    },
    hasSideLanternAndFeeder: {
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
      label: 'Cedar Barn Hutch',
      values: { colorway: 'cedar_barn', accentColor: '', hutchWidth: 1.24, hasSideLanternAndFeeder: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Honey Pine Hutch',
      values: { colorway: 'honey_pine', accentColor: '', hutchWidth: 0.96, hasSideLanternAndFeeder: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sage Cottage Hutch',
      values: { colorway: 'sage_cottage', accentColor: '', hutchWidth: 1.56, hasSideLanternAndFeeder: true, openAmount: 0.55, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Evening Hutch',
      values: { colorway: 'cedar_barn', accentColor: '#FF9E2C', hutchWidth: 1.30, hasSideLanternAndFeeder: true, openAmount: 0.35, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Sage Hutch',
      values: { colorway: 'sage_cottage', accentColor: '#56A846', hutchWidth: 1.44, hasSideLanternAndFeeder: false, openAmount: 0.70, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_hay_bale',
    'ceramic_pet_bowl',
    'garden_watering_can',
    'carrot_harvest_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeTaperedTube,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_barn', 'honey_pine', 'sage_cottage'], 'cedar_barn');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hutchWidth = clamp(options.hutchWidth, 0.96, 1.56, 1.24);
  const hasSideLanternAndFeeder = options.hasSideLanternAndFeeder !== undefined ? Boolean(options.hasSideLanternAndFeeder) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hutchWidth, hasSideLanternAndFeeder, openAmount, nightMode, scale: scaleVal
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
    cedar_barn:   { wood: '#A56A3F', trim: '#6B4226', roof: '#4A5248', iron: '#383E46', brass: '#D4A24C', ceramic: '#FFF4E0', glow: '#FF9E2C' },
    honey_pine:   { wood: '#C89252', trim: '#82532C', roof: '#5C4A3B', iron: '#3F454E', brass: '#DDA84E', ceramic: '#E8F0E8', glow: '#FFB347' },
    sage_cottage: { wood: '#7D967B', trim: '#ECE4D4', roof: '#4D555E', iron: '#353C45', brass: '#CFA049', ceramic: '#F9E8DC', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_barn;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const w = hutchWidth * S;
  const d = 0.64 * S;
  const footH = 0.032 * S;
  const legH = 0.42 * S;
  const legW = 0.068 * S;
  const bodyH = 0.50 * S;
  const roofRise = 0.085 * S;
  const rearTopY = legH + bodyH + roofRise;
  const frontTopY = legH + bodyH;
  const wallT = 0.032 * S;
  const floorT = 0.036 * S;
  const trayH = 0.034 * S;
  const innerW = w - legW;
  const innerD = d - legW;
  const cubbyW = innerW * 0.37;
  const splitX = -innerW * 0.5 + cubbyW;
  const runW = innerW - cubbyW;
  const roofSlopeRad = Math.atan2(roofRise, d);
  const roofLenZ = Math.hypot(d + 0.06 * S, roofRise);
  const lidHingeY = rearTopY + 0.012 * S;
  const lidHingeZ = -d * 0.5 - 0.008 * S;

  const L = strictLayout({
    S, w, d, footH, legH, legW, bodyH, roofRise, rearTopY, frontTopY,
    wallT, floorT, trayH, innerW, innerD, cubbyW, splitX, runW,
    roofSlopeRad, roofLenZ, lidHingeY, lidHingeZ,
    hasSideLanternAndFeeder
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matWood = makeMat('mat_hutch_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_hutch_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.70, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matRoof = makeMat('mat_roof_shingle', 'primary_surface', {
    color: pal.roof, roughness: 0.84, metalness: 0.02, microKind: 'roof_tiles', weathering: 'subtle'
  });
  const matStraw = makeMat('mat_straw_hay', 'cloth_accent', {
    color: '#D8B256', roughness: 0.90, metalness: 0.0, microKind: 'woven_basket'
  });
  const matBurlap = makeMat('mat_burlap_sack', 'cloth_accent', {
    color: '#B5946B', roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_iron_wire', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.57, hdrMetalness: 0.90
  });
  const matGalv = makeMat('mat_galv_tray', 'metal_hardware', {
    color: '#A8B3BE', roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88
  });
  const matCeramic = makeMat('mat_ceramic_bowl', 'organic_skin', {
    color: pal.ceramic, roughness: 0.36, metalness: 0.04
  });
  const matCarrot = makeMat('mat_carrot_orange', 'cloth_accent', {
    color: '#E66C2C', roughness: 0.58, metalness: 0.02
  });
  const matLeaf = makeMat('mat_leaf_green', 'cloth_accent', {
    color: '#4E9A42', roughness: 0.78, metalness: 0.0
  });
  const matGlass = makeMat('mat_glass_clear', 'glass_clear', {
    color: '#CBEAF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matWater = makeMat('mat_water_core', 'glass_clear', {
    color: '#58C4E8', roughness: 0.12, metalness: 0.14
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_barn;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hutch_wood) matByName.mat_hutch_wood.color.set(p.wood);
    if (matByName.mat_hutch_trim) matByName.mat_hutch_trim.color.set(p.trim);
    if (matByName.mat_roof_shingle) matByName.mat_roof_shingle.color.set(p.roof);
    if (matByName.mat_iron_wire) matByName.mat_iron_wire.color.set(p.iron);
    if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
    if (matByName.mat_ceramic_bowl) matByName.mat_ceramic_bowl.color.set(p.ceramic);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.65);
    }
  });

  // 1. Four Corner Posts + Protective Iron Foot Shoes
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.014 * S, L.footH, L.legW + 0.014 * S, 0.008 * S, 1, 2.8));
  const frontPostH = L.frontTopY - L.footH + 0.010 * S;
  const rearPostH = L.rearTopY - L.footH + 0.010 * S;
  const frontPostGeo = makeRoundedBox(L.legW, frontPostH, L.legW, 0.011 * S, 2, smoothVal);
  const rearPostGeo = makeRoundedBox(L.legW, rearPostH, L.legW, 0.011 * S, 2, smoothVal);

  const postX = L.w * 0.5 - L.legW * 0.5;
  const postZ = L.d * 0.5 - L.legW * 0.5;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
      const shoe = makeMesh(`hutch_foot_${tag}`, footGeo, matIron);
      shoe.position.set(sx * postX, L.footH * 0.5, sz * postZ);
      animGroup.add(shoe);

      const isFront = sz > 0;
      const pH = isFront ? frontPostH : rearPostH;
      const post = markNamedPart(makeMesh(`hutch_post_${tag}`, isFront ? frontPostGeo : rearPostGeo, matTrim));
      post.position.set(sx * postX, L.footH + pH * 0.5 - 0.005 * S, sz * postZ);
      animGroup.add(post);
    }
  }
  footGeo.dispose(); frontPostGeo.dispose(); rearPostGeo.dispose();

  // 2. Lower Leg Stretchers & Floor Frame Aprons (inset from posts to avoid coplanar Z-fighting)
  const railSpanX = L.w - L.legW * 2 + 0.020 * S;
  const railSpanZ = L.d - L.legW * 2 + 0.020 * S;
  const lowRailY = 0.14 * S;

  const apronXGeo = makeRoundedBox(railSpanX, 0.044 * S, 0.036 * S, 0.007 * S, 1, smoothVal);
  const apronZGeo = makeRoundedBox(0.036 * S, 0.044 * S, railSpanZ, 0.007 * S, 1, smoothVal);
  const lowStretcherXGeo = makeRoundedBox(railSpanX, 0.038 * S, 0.034 * S, 0.006 * S, 1, smoothVal);
  const lowStretcherZGeo = makeRoundedBox(0.034 * S, 0.038 * S, railSpanZ, 0.006 * S, 1, smoothVal);

  for (const sz of [-1, 1]) {
    const topApron = makeMesh(`hutch_apron_${sz > 0 ? 'f' : 'b'}`, apronXGeo, matTrim);
    topApron.position.set(0, L.legH - 0.018 * S, sz * postZ);
    animGroup.add(topApron);

    const lowRail = makeMesh(`hutch_low_rail_${sz > 0 ? 'f' : 'b'}`, lowStretcherXGeo, matTrim);
    lowRail.position.set(0, lowRailY, sz * postZ);
    animGroup.add(lowRail);
  }
  for (const sx of [-1, 1]) {
    const sideApron = makeMesh(`hutch_side_apron_${sx > 0 ? 'r' : 'l'}`, apronZGeo, matTrim);
    sideApron.position.set(sx * postX, L.legH - 0.018 * S, 0);
    animGroup.add(sideApron);

    const lowSide = makeMesh(`hutch_low_side_${sx > 0 ? 'r' : 'l'}`, lowStretcherZGeo, matTrim);
    lowSide.position.set(sx * postX, lowRailY, 0);
    animGroup.add(lowSide);
  }
  apronXGeo.dispose(); apronZGeo.dispose(); lowStretcherXGeo.dispose(); lowStretcherZGeo.dispose();

  // 3. Main Floor Deck + Enclosure Walls (all aoOccluder = false for clean interior illumination)
  const floorGeo = makeRoundedBox(L.innerW + 0.012 * S, L.floorT, L.innerD + 0.012 * S, 0.006 * S, 1, smoothVal);
  const floorMesh = markNamedPart(makeMesh('hutch_floor_deck', floorGeo, matWood));
  floorMesh.position.set(0, L.legH + L.floorT * 0.5, 0);
  floorMesh.userData.aoOccluder = false;
  animGroup.add(floorMesh);
  floorGeo.dispose();

  // Back Wall with vertical planks + rear diagonal X-braces
  const backWallH = L.bodyH + L.roofRise - L.floorT * 0.5;
  const backWallGeo = makeRoundedBox(L.innerW + 0.010 * S, backWallH, L.wallT, 0.005 * S, 1, smoothVal);
  const backWall = markNamedPart(makeMesh('hutch_back_wall', backWallGeo, matWood));
  backWall.position.set(0, L.legH + L.floorT * 0.5 + backWallH * 0.5, -postZ);
  backWall.userData.aoOccluder = false;
  animGroup.add(backWall);
  backWallGeo.dispose();

  // Back vertical battens & diagonal braces for rich back_34 view
  const battenCount = Math.max(4, Math.round(L.w / (0.24 * S)));
  const battenGeo = makeRoundedBox(0.028 * S, backWallH - 0.03 * S, 0.014 * S, 0.004 * S, 1, smoothVal);
  for (let i = 0; i < battenCount; i++) {
    const u = (i + 0.5) / battenCount;
    const bx = -L.innerW * 0.45 + u * L.innerW * 0.90;
    const bat = makeMesh(`hutch_back_batten_${i + 1}`, battenGeo, matTrim);
    bat.position.set(bx, L.legH + L.floorT * 0.5 + backWallH * 0.5, -postZ - L.wallT * 0.5 - 0.004 * S);
    animGroup.add(bat);
  }
  battenGeo.dispose();

  const braceZ = -postZ - L.wallT * 0.5 - 0.012 * S;
  const braceBotY = L.legH + 0.04 * S;
  const braceTopY = L.rearTopY - 0.04 * S;
  makeStrutBetween('hutch_back_brace_1', [-postX + 0.03 * S, braceBotY, braceZ], [postX - 0.03 * S, braceTopY, braceZ], 0.014 * S, matTrim, { embed: 0.01 * S, parent: animGroup });
  makeStrutBetween('hutch_back_brace_2', [postX - 0.03 * S, braceBotY, braceZ], [-postX + 0.03 * S, braceTopY, braceZ], 0.014 * S, matTrim, { embed: 0.01 * S, parent: animGroup });

  // Left & Right Sloped Trapezoid Side Walls via makeBeveledExtrude (axis: 'x' maps 2D (u,v) -> (-w, v, u), u -> +Z)
  const halfSideZ = (L.innerD + 0.010 * S) * 0.5;
  const sideWallPts = [
    [-halfSideZ, 0],
    [halfSideZ, 0],
    [halfSideZ, L.bodyH - L.floorT * 0.5],
    [-halfSideZ, L.bodyH + L.roofRise - L.floorT * 0.5]
  ];
  const sideWallGeo = makeBeveledExtrude(sideWallPts, L.wallT, 0.005 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  });
  for (const sx of [-1, 1]) {
    const sWall = markNamedPart(makeMesh(`hutch_side_wall_${sx > 0 ? 'r' : 'l'}`, sideWallGeo, matWood));
    sWall.position.set(sx * postX, L.legH + L.floorT * 0.5, 0);
    sWall.userData.aoOccluder = false;
    animGroup.add(sWall);
  }
  sideWallGeo.dispose();

  // Inner Divider Wall with Arched Rabbit Passage Doorway (between left sleeping cubby and right wire-mesh run)
  const archW = 0.16 * S;
  const archH = 0.22 * S;
  const divPts = [
    [-halfSideZ + 0.01 * S, 0],
    [-archW * 0.5, 0],
    [-archW * 0.5, archH * 0.62],
    [-archW * 0.36, archH * 0.88],
    [0, archH],
    [archW * 0.36, archH * 0.88],
    [archW * 0.5, archH * 0.62],
    [archW * 0.5, 0],
    [halfSideZ - 0.01 * S, 0],
    [halfSideZ - 0.01 * S, L.bodyH - L.floorT * 0.8],
    [-halfSideZ + 0.01 * S, L.bodyH + L.roofRise - L.floorT * 0.8]
  ];
  const divGeo = makeBeveledExtrude(divPts, 0.026 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  });
  const divWall = markNamedPart(makeMesh('hutch_inner_divider', divGeo, matTrim));
  divWall.position.set(L.splitX, L.legH + L.floorT * 0.9, 0);
  divWall.userData.aoOccluder = false;
  animGroup.add(divWall);
  divGeo.dispose();

  // Center Front Mullion Post separating Sleeping Cubby and Wire-Mesh Run
  const centerPostH = L.bodyH - L.floorT * 0.4;
  const centerPostGeo = makeRoundedBox(0.048 * S, centerPostH, 0.052 * S, 0.008 * S, 1, smoothVal);
  const centerPost = markNamedPart(makeMesh('hutch_center_mullion', centerPostGeo, matTrim));
  centerPost.position.set(L.splitX, L.legH + L.floorT * 0.5 + centerPostH * 0.5, postZ);
  animGroup.add(centerPost);
  centerPostGeo.dispose();

  // Top Front Header Beam spanning across the front posts
  const topHeaderGeo = makeRoundedBox(railSpanX, 0.048 * S, 0.046 * S, 0.008 * S, 1, smoothVal);
  const topHeader = makeMesh('hutch_front_header', topHeaderGeo, matTrim);
  topHeader.position.set(0, L.frontTopY - 0.024 * S, postZ);
  animGroup.add(topHeader);
  topHeaderGeo.dispose();

  // 4. Left Sleeping Cubby Recessed Front Panel + Nameplate Decal + Brass Latch
  const cubbyPanelW = L.cubbyW - 0.022 * S;
  const cubbyPanelH = L.bodyH - L.floorT - 0.052 * S;
  const cubbyCenterX = (-postX + L.legW * 0.5 + L.splitX - 0.024 * S) * 0.5;
  const cubbyCenterY = L.legH + L.floorT + cubbyPanelH * 0.5;

  const cubbyPanelGeo = makeRecessedPanel(cubbyPanelW, cubbyPanelH, 0.036 * S, 0.042 * S, 0.014 * S, 0.006 * S, { face: '+z' });
  const cubbyPanel = markNamedPart(makeMesh('hutch_cubby_door', cubbyPanelGeo, matWood));
  cubbyPanel.position.set(cubbyCenterX, cubbyCenterY, postZ);
  animGroup.add(cubbyPanel);
  cubbyPanelGeo.dispose();

  const cubbyLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const cubbyLatch = makeMesh('hutch_cubby_latch', cubbyLatchGeo, matBrass);
  cubbyLatch.position.set(L.splitX - 0.028 * S, cubbyCenterY, postZ + 0.022 * S);
  animGroup.add(cubbyLatch);
  cubbyLatchGeo.dispose();

  const matNameplate = makeCanvasDecal('mat_hutch_nameplate', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#53331C';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, cw - 20, ch - 20);
    // Stylized rabbit ear emblem
    ctx2d.fillStyle = '#F6E8CC';
    ctx2d.beginPath();
    ctx2d.ellipse(cw * 0.19, ch * 0.36, 7, 18, -0.22, 0, Math.PI * 2);
    ctx2d.ellipse(cw * 0.25, ch * 0.36, 7, 18, 0.22, 0, Math.PI * 2);
    ctx2d.arc(cw * 0.22, ch * 0.62, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF4E0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CLOVER HUTCH', cw * 0.61, ch * 0.52, cw * 0.56);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.14 });

  mountSurfaceDecal('hutch_cubby_nameplate', cubbyPanel, matNameplate, [Math.min(0.24 * S, cubbyPanelW * 0.72), 0.11 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Right Wire-Mesh Hinged Door (door_r_pivot on right front post, swings outward +Y)
  const doorW = (postX - L.legW * 0.5) - (L.splitX + 0.024 * S) - 0.008 * S;
  const doorH = cubbyPanelH;
  const doorHingeX = postX - L.legW * 0.5 + 0.004 * S;
  const doorHingeY = cubbyCenterY;
  const doorHingeZ = postZ + 0.012 * S;

  const doorPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [doorHingeX, doorHingeY, doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 110] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_r_open_offset', { rot: [0, openAmount * 1.25, 0] });

  const frameT = 0.036 * S;
  const frameD = 0.028 * S;
  const topBotRailGeo = makeRoundedBox(doorW, frameT, frameD, 0.006 * S, 1, smoothVal);
  const sideStileGeo = makeRoundedBox(frameT, doorH - frameT * 2 + 0.012 * S, frameD, 0.006 * S, 1, smoothVal);

  const dTop = makeMesh('hutch_door_top_rail', topBotRailGeo, matTrim);
  dTop.position.set(-doorW * 0.5, doorH * 0.5 - frameT * 0.5, 0);
  doorOffset.add(dTop);

  const dBot = makeMesh('hutch_door_bot_rail', topBotRailGeo, matTrim);
  dBot.position.set(-doorW * 0.5, -doorH * 0.5 + frameT * 0.5, 0);
  doorOffset.add(dBot);

  const dStileR = makeMesh('hutch_door_stile_r', sideStileGeo, matTrim);
  dStileR.position.set(-frameT * 0.5, 0, 0);
  doorOffset.add(dStileR);

  const dStileL = makeMesh('hutch_door_stile_l', sideStileGeo, matTrim);
  dStileL.position.set(-doorW + frameT * 0.5, 0, 0);
  doorOffset.add(dStileL);
  topBotRailGeo.dispose(); sideStileGeo.dispose();

  // Wire Mesh Grid (vertical and horizontal bars offset in Z by 0.006*S for zero coplanar clipping)
  const vCols = Math.max(5, Math.round(doorW / (0.085 * S)));
  const hRows = 4;
  const rWire = 0.0042 * S;
  const vWireGeo = new THREE.CylinderGeometry(rWire, rWire, doorH - frameT * 1.6, 6);
  const hWireGeo = new THREE.CylinderGeometry(rWire, rWire, doorW - frameT * 1.6, 6);
  hWireGeo.rotateZ(Math.PI * 0.5);

  for (let i = 1; i < vCols; i++) {
    const wx = -(i / vCols) * (doorW - frameT * 2) - frameT;
    const vw = makeMesh(`hutch_wire_v_${i}`, vWireGeo, matIron, false);
    vw.position.set(wx, 0, -0.003 * S);
    doorOffset.add(vw);
  }
  for (let j = 1; j < hRows; j++) {
    const wy = -doorH * 0.5 + frameT + (j / hRows) * (doorH - frameT * 2);
    const hw = makeMesh(`hutch_wire_h_${j}`, hWireGeo, matIron, false);
    hw.position.set(-doorW * 0.5, wy, 0.003 * S);
    doorOffset.add(hw);
  }
  vWireGeo.dispose(); hWireGeo.dispose();

  // Door Brass Hinges & Turn-Button Latch
  const doorHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  for (const [hi, hy] of [[1, doorH * 0.30], [2, -doorH * 0.30]]) {
    const dh = makeMesh(`hutch_door_hinge_${hi}`, doorHingeGeo, matBrass);
    dh.position.set(-0.010 * S, hy, frameD * 0.5 + 0.004 * S);
    doorOffset.add(dh);
  }
  doorHingeGeo.dispose();

  const turnLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.020 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const turnLatch = markNamedPart(makeMesh('hutch_door_latch', turnLatchGeo, matBrass));
  turnLatch.position.set(-doorW + frameT * 0.5, 0.01 * S, frameD * 0.5 + 0.008 * S);
  turnLatch.rotation.z = openAmount * 1.1;
  doorOffset.add(turnLatch);
  turnLatchGeo.dispose();

  // 6. Pull-Out Galvanized Cleaning Tray (drawer_tray_pivot, prismatic_slide)
  const trayW = L.runW - 0.03 * S;
  const trayD = L.innerD - 0.02 * S;
  const trayX = L.splitX + L.runW * 0.5;
  const trayY = L.legH - L.trayH * 0.5 - 0.006 * S;

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [trayX, trayY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.28 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * 0.18 * S] });

  const trayGeo = makeRecessedPanel(trayW, L.trayH, trayD, 0.016 * S, L.trayH * 0.65, 0.004 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('hutch_cleaning_tray', trayGeo, matGalv));
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  const trayHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  const trayHandle = makeMesh('hutch_tray_handle', trayHandleGeo, matBrass);
  trayHandle.position.set(0, 0, trayD * 0.5 + 0.012 * S);
  drawerOffset.add(trayHandle);
  trayHandleGeo.dispose();

  // 7. Interior Cozy Bedding (always present)
  const hayBedGeo = makeSmoothBlob(L.runW * 0.24, {
    wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.4, scaleX: 1.45, scaleY: 0.24, scaleZ: 1.05, seed: 19
  });
  const hayBed = markNamedPart(makeMesh('hutch_straw_bedding', hayBedGeo, matStraw));
  hayBed.position.set(L.splitX + L.runW * 0.44, L.legH + L.floorT + 0.024 * S, -0.02 * S);
  animGroup.add(hayBed);
  hayBedGeo.dispose();

  // 8. Hinged Sloped Pent Roof (lid_pivot at upper-rear rim, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.05, 0, 0] });

  const roofSlopeGroup = makeGroup('hutch_roof_slope_frame');
  roofSlopeGroup.rotation.x = L.roofSlopeRad;
  lidOffset.add(roofSlopeGroup);

  const roofW = L.w + 0.12 * S;
  const roofDeckT = 0.028 * S;
  const roofDeckGeo = makeRoundedBox(roofW, roofDeckT, L.roofLenZ, 0.008 * S, 1, smoothVal);
  const roofDeck = markNamedPart(makeMesh('hutch_roof_deck', roofDeckGeo, matTrim));
  roofDeck.position.set(0, roofDeckT * 0.5, L.roofLenZ * 0.5);
  roofSlopeGroup.add(roofDeck);
  roofDeckGeo.dispose();

  // Overlapping Stepped Shingle Courses (4 courses, zero Z-fighting, subtle artisan micro-tilts)
  const courseCount = 4;
  const courseZ = (L.roofLenZ + 0.02 * S) / courseCount;
  const shingleGeo = makeRoundedBox(roofW + 0.012 * S, 0.018 * S, courseZ + 0.022 * S, 0.005 * S, 1, 2.6);
  for (let c = 0; c < courseCount; c++) {
    const sh = makeMesh(`hutch_roof_shingle_${c + 1}`, shingleGeo, matRoof);
    const cz = (c + 0.5) * courseZ;
    sh.position.set(0, roofDeckT + 0.010 * S + (courseCount - 1 - c) * 0.004 * S, cz);
    sh.rotation.x = -0.045;
    sh.rotation.z = (rand() - 0.5) * 0.012;
    roofSlopeGroup.add(sh);
  }
  shingleGeo.dispose();

  // Rear Metal Ridge Flashing + Twin Brass Strap Hinges + Front Eave Lip
  const ridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(roofW + 0.020 * S, 0.026 * S, 0.056 * S, 0.006 * S, 1, 2.8));
  const ridgeCap = makeMesh('hutch_roof_ridge_cap', ridgeCapGeo, matIron);
  ridgeCap.position.set(0, roofDeckT + 0.024 * S, 0.028 * S);
  roofSlopeGroup.add(ridgeCap);
  ridgeCapGeo.dispose();

  const strapHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.012 * S, 0.13 * S, 0.004 * S, 1, 2.6));
  const hingePinGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.056 * S, 8);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  for (const [hi, hx] of [[1, -L.w * 0.30], [2, L.w * 0.30]]) {
    const strap = makeMesh(`hutch_roof_strap_${hi}`, strapHingeGeo, matBrass);
    strap.position.set(hx, roofDeckT + 0.036 * S, 0.068 * S);
    roofSlopeGroup.add(strap);

    const pin = makeMesh(`hutch_roof_hinge_pin_${hi}`, hingePinGeo, matBrass);
    pin.position.set(hx, 0, 0);
    lidOffset.add(pin);
  }
  strapHingeGeo.dispose(); hingePinGeo.dispose();

  // 9. Structure Knob Toggle: Side Brass Lantern, Water Bottle, Hay Rack, Food Bowl & Lower Shelf
  if (L.hasSideLanternAndFeeder) {
    // A. Ceramic Food Bowl + 2 Carrots inside the wire-mesh run
    const bowlY = L.legH + L.floorT;
    const bowlX = L.splitX + L.runW * 0.72;
    const bowlZ = 0.10 * S;
    const bowlPts = [
      [0, 0], [0.058 * S, 0], [0.072 * S, 0.014 * S], [0.066 * S, 0.048 * S],
      [0.054 * S, 0.048 * S], [0.046 * S, 0.016 * S], [0, 0.016 * S]
    ];
    const bowlGeo = makeLatheProfile(bowlPts, 14);
    const bowlMesh = markNamedPart(makeMesh('hutch_food_bowl', bowlGeo, matCeramic));
    bowlMesh.position.set(bowlX, bowlY, bowlZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const pelletGeo = makeSmoothBlob(0.040 * S, { wSeg: 10, hSeg: 6, amp: 0.08, freq: 4.0, scaleX: 1.0, scaleY: 0.35, scaleZ: 1.0, seed: 5 });
    const pellets = makeMesh('hutch_bowl_pellets', pelletGeo, matTrim);
    pellets.position.set(bowlX, bowlY + 0.026 * S, bowlZ);
    animGroup.add(pellets);
    pelletGeo.dispose();

    // Two Stylized Carrots resting on straw bedding
    const carrotPts = [
      [0, 0], [0.008 * S, 0.012 * S], [0.018 * S, 0.065 * S], [0.022 * S, 0.115 * S], [0.012 * S, 0.132 * S], [0, 0.134 * S]
    ];
    const carrotGeo = makeLatheProfile(carrotPts, 10);
    const leafGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 3.5, scaleX: 0.85, scaleY: 1.4, scaleZ: 0.85, seed: 11 });
    for (const [ci, cx, cz, ry] of [[1, L.splitX + L.runW * 0.32, 0.13 * S, 0.55], [2, L.splitX + L.runW * 0.44, 0.16 * S, -0.35]]) {
      const cGroup = makeGroup(`hutch_carrot_${ci}`);
      cGroup.position.set(cx, bowlY + 0.022 * S, cz);
      cGroup.rotation.set(0, ry, Math.PI * 0.48);
      const cBody = makeMesh(`hutch_carrot_body_${ci}`, carrotGeo, matCarrot);
      cGroup.add(cBody);
      const cLeaf = makeMesh(`hutch_carrot_leaf_${ci}`, leafGeo, matLeaf);
      cLeaf.position.set(0, 0.145 * S, 0);
      cGroup.add(cLeaf);
      animGroup.add(cGroup);
    }
    carrotGeo.dispose(); leafGeo.dispose();

    // B. Slatted Wall Hay Rack on inner back wall of the run
    const rackW = Math.min(0.28 * S, L.runW * 0.45);
    const rackH = 0.18 * S;
    const rackX = L.splitX + L.runW * 0.50;
    const rackY = L.legH + L.floorT + 0.25 * S;
    const rackZ = -postZ + L.wallT * 0.5 + 0.048 * S;

    const rackFrameGeo = makeRoundedBox(rackW, 0.022 * S, 0.088 * S, 0.005 * S, 1, 2.5);
    const rackTop = makeMesh('hutch_hayrack_top', rackFrameGeo, matTrim);
    rackTop.position.set(rackX, rackY + rackH * 0.48, rackZ);
    animGroup.add(rackTop);
    const rackBot = makeMesh('hutch_hayrack_bot', rackFrameGeo, matTrim);
    rackBot.position.set(rackX, rackY - rackH * 0.48, rackZ - 0.018 * S);
    animGroup.add(rackBot);
    rackFrameGeo.dispose();

    const hayTuftGeo = makeSmoothBlob(rackW * 0.34, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.6, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.55, seed: 23 });
    const hayTuft = makeMesh('hutch_hayrack_hay', hayTuftGeo, matStraw);
    hayTuft.position.set(rackX, rackY, rackZ - 0.014 * S);
    animGroup.add(hayTuft);
    hayTuftGeo.dispose();

    for (let s = 0; s < 5; s++) {
      const sxOff = -rackW * 0.40 + (s / 4) * rackW * 0.80;
      makeStrutBetween(
        `hutch_hayrack_bar_${s + 1}`,
        [rackX + sxOff, rackY - rackH * 0.48, rackZ - 0.002 * S],
        [rackX + sxOff, rackY + rackH * 0.48, rackZ + 0.036 * S],
        0.0055 * S, matIron, { embed: 0.005 * S, parent: animGroup }
      );
    }

    // C. Hanging Water Bottle on Right Exterior Wall
    const wbX = postX + L.wallT * 0.5 + 0.048 * S;
    const wbY = L.legH + L.floorT + 0.24 * S;
    const wbZ = 0.06 * S;
    const rBottle = 0.036 * S;
    const bottlePts = [
      [0, 0], [0.014 * S, 0], [0.016 * S, 0.018 * S], [rBottle, 0.042 * S],
      [rBottle, 0.165 * S], [0.022 * S, 0.185 * S], [0, 0.185 * S]
    ];
    const bottleGeo = makeLatheProfile(bottlePts, 12);
    const bottleMesh = markNamedPart(makeMesh('hutch_water_bottle', bottleGeo, matGlass, false));
    bottleMesh.position.set(wbX, wbY, wbZ);
    animGroup.add(bottleMesh);
    bottleGeo.dispose();

    const waterCoreGeo = new THREE.CylinderGeometry(rBottle * 0.84, rBottle * 0.84, 0.105 * S, 10);
    const waterCore = makeMesh('hutch_water_level', waterCoreGeo, matWater, false);
    waterCore.position.set(wbX, wbY + 0.095 * S, wbZ);
    animGroup.add(waterCore);
    waterCoreGeo.dispose();

    const capGeo = new THREE.CylinderGeometry(0.020 * S, 0.022 * S, 0.026 * S, 10);
    const bottleCap = makeMesh('hutch_water_cap', capGeo, matBrass);
    bottleCap.position.set(wbX, wbY + 0.008 * S, wbZ);
    animGroup.add(bottleCap);
    capGeo.dispose();

    // Metal drinking nozzle + collar strap penetrating cleanly into right wall
    makeStrutBetween('hutch_water_spout', [wbX, wbY - 0.004 * S, wbZ], [postX - 0.025 * S, wbY - 0.028 * S, wbZ], 0.006 * S, matGalv, { embed: 0.008 * S, parent: animGroup });
    const collarGeo = makeRoundedBox(0.085 * S, 0.018 * S, rBottle * 2.3, 0.004 * S, 1, 2.4);
    const collar = makeMesh('hutch_water_bracket', collarGeo, matBrass);
    collar.position.set(postX + 0.042 * S, wbY + 0.11 * S, wbZ);
    animGroup.add(collar);
    collarGeo.dispose();

    // D. Hero Asymmetric Hanging Brass Lantern on Left Exterior Post (clear of lid sweep!)
    const lanWallX = -postX - L.legW * 0.5;
    const lanArmY = L.frontTopY - 0.10 * S;
    const lanX = lanWallX - 0.11 * S;
    const lanZ = postZ * 0.65;

    makeStrutBetween('hutch_lantern_arm', [lanWallX + 0.015 * S, lanArmY, lanZ], [lanX - 0.015 * S, lanArmY, lanZ], 0.009 * S, matIron, { embed: 0.008 * S, parent: animGroup });
    makeStrutBetween('hutch_lantern_brace', [lanWallX + 0.015 * S, lanArmY - 0.085 * S, lanZ], [lanX + 0.025 * S, lanArmY, lanZ], 0.007 * S, matIron, { embed: 0.008 * S, parent: animGroup });
    makeStrutBetween('hutch_lantern_chain', [lanX, lanArmY, lanZ], [lanX, lanArmY - 0.045 * S, lanZ], 0.006 * S, matBrass, { embed: 0.006 * S, parent: animGroup });

    const lanY = lanArmY - 0.125 * S;
    const lanCapGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.044 * S, 0.026 * S], [0.018 * S, 0.046 * S], [0, 0.048 * S]], 10);
    const lanCap = markNamedPart(makeMesh('hutch_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanX, lanY + 0.042 * S, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.048 * S, 0.022 * S], [0, 0.022 * S]], 10);
    const lanBase = makeMesh('hutch_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanX, lanY - 0.062 * S, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = new THREE.CylinderGeometry(0.038 * S, 0.034 * S, 0.084 * S, 8);
    const lanGlass = makeMesh('hutch_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanY, lanZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.06, freq: 3.0, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 3 });
    const lanCore = markNamedPart(makeMesh('hutch_lantern_core', lanCoreGeo, matGlow, false));
    lanCore.position.set(lanX, lanY - 0.004 * S, lanZ);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    // E. Lower Slatted Storage Shelf + Rolled Burlap Feed Sack
    const slatCount = 5;
    const slatW = railSpanX - 0.02 * S;
    const slatD = (L.innerD - 0.08 * S) / slatCount - 0.016 * S;
    const slatGeo = makeRoundedBox(slatW, 0.018 * S, slatD, 0.004 * S, 1, 2.4);
    for (let si = 0; si < slatCount; si++) {
      const szPos = -L.innerD * 0.42 + (si + 0.5) * ((L.innerD * 0.84) / slatCount);
      const slat = makeMesh(`hutch_shelf_slat_${si + 1}`, slatGeo, matWood);
      slat.position.set(0, lowRailY + 0.024 * S, szPos);
      animGroup.add(slat);
    }
    slatGeo.dispose();

    const sackGeo = makeSmoothBlob(0.115 * S, { wSeg: 12, hSeg: 8, amp: 0.07, freq: 2.8, scaleX: 1.55, scaleY: 0.65, scaleZ: 1.05, seed: 13 });
    const sack = markNamedPart(makeMesh('hutch_feed_sack', sackGeo, matBurlap));
    sack.position.set(-L.w * 0.22, lowRailY + 0.095 * S, 0.02 * S);
    sack.rotation.y = 0.14;
    animGroup.add(sack);
    sackGeo.dispose();

    const tiePts = [];
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2;
      tiePts.push([0, Math.sin(a) * 0.076 * S, Math.cos(a) * 0.122 * S]);
    }
    const tieGeo = makeTaperedTube(tiePts, 0.007 * S, 14, 6, { closed: true, profile: 'strap' });
    const tieMesh = makeMesh('hutch_sack_strap', tieGeo, matTrim);
    tieMesh.position.set(-L.w * 0.22, lowRailY + 0.095 * S, 0.02 * S);
    tieMesh.rotation.y = 0.14;
    animGroup.add(tieMesh);
    tieGeo.dispose();
  }

  // 10. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [L.splitX + L.runW * 0.45, L.legH + L.floorT + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, roofDeckT + 0.04 * S, L.roofLenZ * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [postX + L.legW * 0.5 + 0.02 * S, L.legH + L.bodyH * 0.5, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_hutch_body',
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