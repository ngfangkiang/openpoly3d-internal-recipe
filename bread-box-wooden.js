// Asset: bread_box_wooden | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan wooden roll-top bread box with articulated slatted lid, pull-out crumb board, and interior sourdough loaf.
// Rig: hinge_mechanism (lid_pivot + prismatic drawer_crumb_pivot) | alignMode: bottom-only

export const meta = {
  id: 'bread_box_wooden',
  name: 'Wooden Bread Box',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'openable_container', 'storage_box', 'customizable_colorway'],
  sceneTags: ['kitchen', 'bakery', 'bread_box', 'wood', 'storage', 'cozy', 'interior', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hollow bread box cavity for loaves, pastries, or kitchen pickups',
    top_stack: 'Flat rear crown shelf on top of the bread box for spice jars, mugs, or small props',
    slot_1: 'Pull-out front cutting board surface for sliced bread or butter dishes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'honey_oak',
      options: ['honey_oak', 'walnut_farmhouse', 'nordic_birch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.60,
      step: 0.04
    },
    hasLoafAndBoard: {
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
      step: 0.2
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Honey Oak Bakery Box',
      values: { colorway: 'honey_oak', accentColor: '', boxWidth: 0.46, hasLoafAndBoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Box',
      values: { colorway: 'nordic_birch', accentColor: '', boxWidth: 0.36, hasLoafAndBoard: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Walnut Bread Box',
      values: { colorway: 'walnut_farmhouse', accentColor: '', boxWidth: 0.60, hasLoafAndBoard: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm Kitchen Night',
      values: { colorway: 'walnut_farmhouse', accentColor: '#FF9E2C', boxWidth: 0.48, hasLoafAndBoard: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Nordic Box',
      values: { colorway: 'nordic_birch', accentColor: '#56A846', boxWidth: 0.54, hasLoafAndBoard: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_cutting_board',
    'artisan_sourdough_loaf',
    'ceramic_butter_dish',
    'kitchen_spice_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['honey_oak', 'walnut_farmhouse', 'nordic_birch'], 'honey_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.36, 0.60, 0.46);
  const hasLoafAndBoard = options.hasLoafAndBoard !== undefined ? Boolean(options.hasLoafAndBoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasLoafAndBoard, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    honey_oak:        { wood: '#B07B46', woodDark: '#7D5029', brass: '#D4A24C', cloth: '#E8D8BE', crust: '#B87233', crumb: '#F5E6C8', glow: '#FF9E2C' },
    walnut_farmhouse: { wood: '#6E4726', woodDark: '#4A2E17', brass: '#C9963F', cloth: '#C95A4B', crust: '#A8642A', crumb: '#F2E0BD', glow: '#FF9E2C' },
    nordic_birch:     { wood: '#D8BA8E', woodDark: '#A8865A', brass: '#B8C4D0', cloth: '#6F8F72', crust: '#C47E3E', crumb: '#FFF4DE', glow: '#FFE599' }
  };
  const pal = PALETTES[colorway] || PALETTES.honey_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxD = 0.31 * S;
  const footH = 0.022 * S;
  const trayH = 0.024 * S;
  const trayHousingH = 0.032 * S;
  const wallT = 0.020 * S;
  const floorBotY = footH + trayHousingH;
  const floorTopY = floorBotY + wallT;
  const boxH = 0.215 * S;
  const topY = floorBotY + boxH;
  const zBack = -boxD * 0.5;
  const zFront = boxD * 0.5;
  const topShelfD = 0.135 * S;
  const lidHingeZ = zBack + topShelfD;
  const lidHingeY = topY + 0.002 * S;
  const arcDz = zFront - lidHingeZ;
  const arcDy = topY - floorTopY;
  const innerW = boxW - wallT * 2;
  const lidW = innerW - 0.008 * S;
  const trayW = innerW - 0.010 * S;
  const trayD = boxD - wallT - 0.014 * S;
  const trayStroke = 0.14 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, boxW, boxD, footH, trayH, trayHousingH, wallT,
    floorBotY, floorTopY, boxH, topY, zBack, zFront,
    topShelfD, lidHingeZ, lidHingeY, arcDz, arcDy,
    innerW, lidW, trayW, trayD, trayStroke, smooth
  });

  const matWood = makeMat('mat_breadbox_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matWoodDark = makeMat('mat_breadbox_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });
  const matBrass = makeMat('mat_breadbox_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_breadbox_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCrust = makeMat('mat_breadbox_crust', 'primary_surface', {
    color: pal.crust, roughness: 0.78, metalness: 0.01, microKind: 'cork'
  });
  const matCrumb = makeMat('mat_breadbox_crumb', 'organic_skin', {
    color: pal.crumb, roughness: 0.86, metalness: 0.0
  });
  const matGlow = makeMat('mat_breadbox_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.honey_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_breadbox_wood) matByName.mat_breadbox_wood.color.set(p.wood);
    if (matByName.mat_breadbox_wood_dark) matByName.mat_breadbox_wood_dark.color.set(p.woodDark);
    if (matByName.mat_breadbox_brass) matByName.mat_breadbox_brass.color.set(p.brass);
    if (matByName.mat_breadbox_cloth) matByName.mat_breadbox_cloth.color.set(p.cloth);
    if (matByName.mat_breadbox_crust) matByName.mat_breadbox_crust.color.set(p.crust);
    if (matByName.mat_breadbox_crumb) matByName.mat_breadbox_crumb.color.set(p.crumb);
    if (matByName.mat_breadbox_glow) {
      matByName.mat_breadbox_glow.color.set(gHex);
      setDayEmissive(matByName.mat_breadbox_glow, gHex, 0.08);
      setNightEmissive(matByName.mat_breadbox_glow, gHex, 1.35);
    }
  });

  // 1. Turned wooden bun feet & brass collars
  const footGeo = makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.022 * S, L.footH * 0.48], [0.018 * S, L.footH], [0, L.footH]
  ], 12);
  const footRingGeo = makeLatheProfile([
    [0, 0], [0.021 * S, 0], [0.021 * S, 0.005 * S], [0, 0.005 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.boxW * 0.5 - 0.044 * S);
      const fz = sz * (L.boxD * 0.5 - 0.042 * S);
      const foot = makeMesh(`breadbox_foot_${tag}`, footGeo, matWoodDark);
      foot.position.set(fx, 0, fz);
      const ring = makeMesh(`breadbox_foot_ring_${tag}`, footRingGeo, matBrass);
      ring.position.set(fx, L.footH - 0.004 * S, fz);
      animGroup.add(foot, ring);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // 2. Sculpted quarter-round side cheeks (BeveledExtrude along X: u -> +Z, v -> +Y)
  const cheekPts = [
    [L.zBack, L.footH],
    [L.zBack, L.topY],
    [L.lidHingeZ, L.topY]
  ];
  const arcSteps = 8;
  for (let i = 1; i <= arcSteps; i++) {
    const th = (i / arcSteps) * Math.PI * 0.5;
    cheekPts.push([
      L.lidHingeZ + L.arcDz * Math.sin(th),
      L.floorTopY + L.arcDy * Math.cos(th)
    ]);
  }
  cheekPts.push([L.zFront, L.footH]);

  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.wallT, 0.005 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const sideTrimGeo = makeRoundedBox(0.008 * S, L.boxH * 0.54, L.boxD * 0.42, 0.003 * S, 1, L.smooth);
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.016 * S, 0.095 * S, 0.005 * S, 2, 2.4));
  const handlePostGeo = new THREE.CylinderGeometry(0.006 * S, 0.007 * S, 0.018 * S, 8);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sideX = sgn * (L.boxW * 0.5 - L.wallT * 0.5);
    const cheek = markNamedPart(makeMesh(`breadbox_side_${tag}`, cheekGeo, matWood));
    cheek.position.set(sideX, 0, 0);
    animGroup.add(cheek);

    const trimPanel = makeMesh(`breadbox_side_trim_${tag}`, sideTrimGeo, matWoodDark);
    trimPanel.position.set(sgn * (L.boxW * 0.5 + 0.002 * S), L.floorTopY + L.boxH * 0.36, -0.028 * S);
    animGroup.add(trimPanel);

    const hBar = makeMesh(`breadbox_handle_${tag}`, handleBarGeo, matBrass);
    hBar.position.set(sgn * (L.boxW * 0.5 + 0.016 * S), L.floorTopY + L.boxH * 0.42, -0.028 * S);
    animGroup.add(hBar);

    for (const hz of [-0.032 * S, 0.032 * S]) {
      const post = makeMesh(`breadbox_handle_post_${tag}_${hz > 0 ? 'f' : 'b'}`, handlePostGeo, matBrass);
      post.rotation.z = Math.PI * 0.5;
      post.position.set(sgn * (L.boxW * 0.5 + 0.008 * S), L.floorTopY + L.boxH * 0.42, -0.028 * S + hz);
      animGroup.add(post);
    }
  }
  cheekGeo.dispose();
  sideTrimGeo.dispose();
  handleBarGeo.dispose();
  handlePostGeo.dispose();

  // 3. Hollow cabinet floor, sub-base skirt, rear louvered panel, and flat rear crown shelf
  const floorGeo = makeRoundedBox(L.innerW + 0.008 * S, L.wallT, L.boxD - 0.006 * S, 0.005 * S, 1, L.smooth);
  const floorMesh = markNamedPart(makeMesh('breadbox_floor', floorGeo, matWood));
  floorMesh.position.set(0, L.floorBotY + L.wallT * 0.5, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const subBaseGeo = makeRoundedBox(L.innerW + 0.008 * S, 0.010 * S, L.boxD - 0.012 * S, 0.003 * S, 1, L.smooth);
  const subBase = makeMesh('breadbox_sub_base', subBaseGeo, matWoodDark);
  subBase.position.set(0, L.footH + 0.005 * S, -0.004 * S);
  animGroup.add(subBase);
  subBaseGeo.dispose();

  const backH = L.topY - L.footH - 0.006 * S;
  const backGeo = makeRecessedPanel(L.innerW + 0.008 * S, backH, L.wallT, 0.024 * S, 0.009 * S, 0.004 * S, { upAxis: '-z' });
  const backMesh = markNamedPart(makeMesh('breadbox_back_panel', backGeo, matWood));
  backMesh.position.set(0, L.footH + backH * 0.5 + 0.003 * S, L.zBack + L.wallT * 0.5);
  animGroup.add(backMesh);
  backGeo.dispose();

  const louverGeo = makeRoundedBox(L.innerW * 0.62, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const louver = makeMesh(`breadbox_back_louver_${i + 1}`, louverGeo, matWoodDark);
    louver.position.set(0, L.floorTopY + 0.055 * S + i * 0.036 * S, L.zBack + 0.004 * S);
    louver.rotation.x = 0.24;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const backBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.024 * S, 0.006 * S, 0.003 * S, 1, 2.8));
  const backBadge = makeMesh('breadbox_back_badge', backBadgeGeo, matBrass);
  backBadge.position.set(0, L.footH + 0.034 * S, L.zBack - 0.002 * S);
  animGroup.add(backBadge);
  backBadgeGeo.dispose();

  const topShelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.008 * S, L.wallT, L.topShelfD, 0.006 * S, 2, L.smooth));
  const topShelf = markNamedPart(makeMesh('breadbox_top_shelf', topShelfGeo, matWood));
  topShelf.position.set(0, L.topY - L.wallT * 0.5, L.zBack + L.topShelfD * 0.5);
  animGroup.add(topShelf);
  topShelfGeo.dispose();

  const railBackGeo = makeRoundedBox(L.innerW - 0.012 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const railBack = makeMesh('breadbox_top_rail_back', railBackGeo, matWoodDark);
  railBack.position.set(0, L.topY + 0.006 * S, L.zBack + 0.014 * S);
  animGroup.add(railBack);
  railBackGeo.dispose();

  // Subtle under-shelf warm interior bakery light strip (localized night accent)
  const nightStripGeo = makeRoundedBox(L.innerW * 0.56, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const nightStrip = makeMesh('breadbox_night_strip', nightStripGeo, matGlow, false);
  nightStrip.position.set(0, L.topY - L.wallT - 0.003 * S, L.zBack + L.topShelfD * 0.58);
  animGroup.add(nightStrip);
  nightStripGeo.dispose();

  // 4. Pull-out crumb / cutting board drawer (prismatic_slide)
  const drawerY = L.footH + 0.010 * S + L.trayH * 0.5;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_crumb_pivot', animGroup, [0, drawerY, L.zFront - 0.008 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount * 0.7
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_crumb_offset', { pos: [0, 0, openAmount * L.trayStroke * 0.7] });

  const boardGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, 0.006 * S, 0.004 * S, { upAxis: '+y' });
  const boardMesh = markNamedPart(makeMesh('breadbox_crumb_board', boardGeo, matWoodDark));
  boardMesh.position.set(0, 0, -L.trayD * 0.5 + 0.006 * S);
  drawerOff.add(boardMesh);
  boardGeo.dispose();

  const boardPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const boardPull = makeMesh('breadbox_crumb_pull', boardPullGeo, matBrass);
  boardPull.position.set(0, 0, 0.010 * S);
  drawerOff.add(boardPull);
  boardPullGeo.dispose();

  // 5. Interior linen cloth & artisan sourdough loaf (structure knob)
  if (hasLoafAndBoard) {
    const clothGeo = makeRoundedBox(L.innerW * 0.86, 0.008 * S, L.boxD * 0.78, 0.004 * S, 1, 2.4);
    const clothMesh = markNamedPart(makeMesh('breadbox_linen_cloth', clothGeo, matCloth));
    clothMesh.position.set(0, L.floorTopY + 0.004 * S, -0.006 * S);
    animGroup.add(clothMesh);
    clothGeo.dispose();

    const rLoaf = Math.min(0.088 * S, L.innerW * 0.25);
    const loafGeo = makeSmoothBlob(rLoaf, {
      wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.6, scaleX: 1.32, scaleY: 0.62, scaleZ: 0.84, seed: 19
    });
    const loafMesh = markNamedPart(makeMesh('breadbox_sourdough_loaf', loafGeo, matCrust));
    const loafY = L.floorTopY + 0.008 * S + rLoaf * 0.52;
    const loafTiltY = (rand() - 0.5) * 0.10;
    loafMesh.position.set(-0.022 * S, loafY, -0.028 * S);
    loafMesh.rotation.set(0, loafTiltY, 0);
    animGroup.add(loafMesh);
    loafGeo.dispose();

    const scoreGeo = makeRoundedBox(0.012 * S, 0.006 * S, rLoaf * 0.82, 0.003 * S, 1, 2.5);
    for (let sIdx = -1; sIdx <= 1; sIdx++) {
      const score = makeMesh(`breadbox_loaf_score_${sIdx + 2}`, scoreGeo, matCrumb);
      score.position.set(-0.022 * S + sIdx * 0.036 * S, loafY + rLoaf * 0.56, -0.028 * S);
      score.rotation.set(0, loafTiltY + 0.28, -sIdx * 0.14);
      animGroup.add(score);
    }
    scoreGeo.dispose();

    const sliceGeo = makeRoundedBox(0.018 * S, rLoaf * 0.86, rLoaf * 1.18, 0.006 * S, 2, 2.3);
    const sliceMesh = makeMesh('breadbox_loaf_slice', sliceGeo, matCrumb);
    sliceMesh.position.set(rLoaf * 1.24, L.floorTopY + 0.008 * S + rLoaf * 0.42, -0.018 * S);
    sliceMesh.rotation.set(0, -0.18, -0.22);
    animGroup.add(sliceMesh);
    sliceGeo.dispose();
  }

  // 6. Articulated curved tambour roll-top lid (lid_pivot at upper-rear rim Z <= 0)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-92, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  // Twin brass barrel hinges bridging rear shelf and lid
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, 0.028 * S, 0.004 * S, 1, 2.6));
  const hingePinGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.044 * S, 8);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hx = sgn * (L.lidW * 0.34);
    const hingeLeaf = makeMesh(`breadbox_hinge_leaf_${tag}`, hingeGeo, matBrass);
    hingeLeaf.position.set(hx, L.topY + 0.004 * S, L.lidHingeZ - 0.012 * S);
    animGroup.add(hingeLeaf);

    const pin = makeMesh(`breadbox_hinge_pin_${tag}`, hingePinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, 0, 0);
    lidOffset.add(pin);
  }
  hingeGeo.dispose();
  hingePinGeo.dispose();

  // 7 contoured tambour wood slats along the quarter-ellipse arc
  const slatCount = 7;
  const slatThick = 0.015 * S;
  const slatChord = (Math.PI * 0.5 * Math.hypot(L.arcDz, L.arcDy) * 0.74) / slatCount;
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, slatThick, slatChord, 0.004 * S, 2, 2.4));

  let frontFasciaMesh = null;
  for (let i = 0; i < slatCount; i++) {
    const th = ((i + 0.5) / slatCount) * Math.PI * 0.5;
    const ly = (L.floorTopY - L.lidHingeY) + L.arcDy * Math.cos(th);
    const lz = L.arcDz * Math.sin(th);
    const rotX = Math.atan2(L.arcDy * Math.sin(th), L.arcDz * Math.cos(th));
    const slatMat = i % 2 === 0 ? matWood : matWoodDark;
    const slat = makeMesh(`breadbox_lid_slat_${i + 1}`, slatGeo, slatMat);
    slat.position.set(0, ly, lz);
    slat.rotation.x = rotX;
    lidOffset.add(slat);
    if (i === slatCount - 2) frontFasciaMesh = slat;
  }
  slatGeo.dispose();

  // Front brass bakery plaque & vintage typography canvas decal
  const plaqueW = Math.min(0.18 * S, L.lidW * 0.54);
  const plaqueH = 0.044 * S;
  const thPlaque = ((slatCount - 1.5) / slatCount) * Math.PI * 0.5;
  const pLy = (L.floorTopY - L.lidHingeY) + (L.arcDy + 0.008 * S) * Math.cos(thPlaque);
  const pLz = (L.arcDz + 0.008 * S) * Math.sin(thPlaque);
  const pRotX = Math.atan2(L.arcDy * Math.sin(thPlaque), L.arcDz * Math.cos(thPlaque)) - Math.PI * 0.5;

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.008 * S, 0.003 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('breadbox_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, pLy, pLz);
  plaqueMesh.rotation.x = pRotX;
  lidOffset.add(plaqueMesh);
  plaqueGeo.dispose();

  const matBakeryDecal = makeCanvasDecal('mat_breadbox_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2514';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRESH BREAD', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.18 });

  mountSurfaceDecal('breadbox_bakery_label', plaqueMesh, matBakeryDecal, [plaqueW * 0.88, plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Chunky brass & wood front roll-top handle bar at the bottom slat
  const hLy = (L.floorTopY - L.lidHingeY) + 0.022 * S;
  const hLz = L.arcDz + 0.018 * S;
  const lidHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(Math.min(0.14 * S, L.lidW * 0.38), 0.018 * S, 0.018 * S, 0.006 * S, 2, 2.4));
  const lidHandle = markNamedPart(makeMesh('breadbox_lid_handle', lidHandleGeo, matBrass));
  lidHandle.position.set(0, hLy, hLz);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const knobPostGeo = new THREE.CylinderGeometry(0.006 * S, 0.007 * S, 0.018 * S, 8);
  for (const sgn of [-1, 1]) {
    const post = makeMesh(`breadbox_lid_handle_post_${sgn > 0 ? 'l' : 'r'}`, knobPostGeo, matBrass);
    post.rotation.x = Math.PI * 0.5;
    post.position.set(sgn * Math.min(0.052 * S, L.lidW * 0.14), hLy, L.arcDz + 0.009 * S);
    lidOffset.add(post);
  }
  knobPostGeo.dispose();

  // 7. Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.floorTopY + 0.012 * S, -0.018 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topY, L.zBack + L.topShelfD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', drawerOff, [0, L.trayH * 0.5, -L.trayD * 0.22], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_bread_box_main',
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