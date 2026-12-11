// Asset: artisan_bread_box | Pack: interior | OpenPoly3D V1.0 Recipe
// Countertop artisan bread box with hollow vaulted hinged lid, slide-out slicing board, and baked loaves.
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'artisan_bread_box',
  name: 'Artisan Bread Box',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.30,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'openable_container', 'kitchen_storage', 'customizable_colorway'],
  sceneTags: ['kitchen', 'bread_box', 'bakery', 'interior', 'storage', 'wood', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside bread box cavity for loaves, pastries, or bakery pickups',
    top_stack: 'Top crest shelf of closed lid for stacking spice jars, butter dishes, or mugs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'mint_enamel', 'cherry_bistro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.54,
      step: 0.02
    },
    hasBakedLoaves: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Oak Bakery Box',
      values: { colorway: 'warm_oak', accentColor: '', boxWidth: 0.42, hasBakedLoaves: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Enamel',
      values: { colorway: 'mint_enamel', accentColor: '', boxWidth: 0.34, hasBakedLoaves: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Cherry Bistro',
      values: { colorway: 'cherry_bistro', accentColor: '', boxWidth: 0.54, hasBakedLoaves: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Evening Bakery Counter',
      values: { colorway: 'warm_oak', accentColor: '#FF9E2C', boxWidth: 0.44, hasBakedLoaves: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Mint Case',
      values: { colorway: 'mint_enamel', accentColor: '#00E5FF', boxWidth: 0.48, hasBakedLoaves: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_butter_dish',
    'wooden_cutting_board_set',
    'countertop_spice_rack',
    'vintage_kitchen_toaster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'mint_enamel', 'cherry_bistro'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.34, 0.54, 0.42);
  const hasBakedLoaves = options.hasBakedLoaves !== undefined ? Boolean(options.hasBakedLoaves) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasBakedLoaves, openAmount, nightMode, scale: scaleVal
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
    warm_oak:      { body: '#9C6B3F', wood: '#7A4E28', metal: '#D4A24C', dark: '#3A322C', linen: '#F3E8D2', crust: '#C67F3C', flour: '#F7EFE0', glow: '#FF9E2C', badgeBg: '#3D2714' },
    mint_enamel:   { body: '#78BFB0', wood: '#B9895B', metal: '#C8D2DC', dark: '#37444A', linen: '#FFF6E8', crust: '#C9823E', flour: '#FAF3E6', glow: '#00E5FF', badgeBg: '#274C46' },
    cherry_bistro: { body: '#A63A43', wood: '#6E4226', metal: '#E0B254', dark: '#2E2628', linen: '#F6EBD8', crust: '#BF7635', flour: '#F8F0E2', glow: '#FF9E2C', badgeBg: '#4A1B20' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxD = 0.27 * S;
  const footH = 0.018 * S;
  const plinthH = 0.036 * S;
  const plinthW = boxW - 0.016 * S;
  const plinthD = boxD - 0.016 * S;
  const baseH = 0.115 * S;
  const lidH = 0.048 * S;
  const archH = 0.056 * S;
  const wallThick = 0.022 * S;
  const lidHingeY = footH + plinthH + baseH;
  const lidHingeZ = -boxD * 0.5;
  const trayStroke = 0.135 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const L = strictLayout({
    S, boxW, boxD, footH, plinthH, plinthW, plinthD, baseH, lidH, archH,
    wallThick, lidHingeY, lidHingeZ, trayStroke, smooth, hasBakedLoaves
  });

  const isWoodBody = colorway === 'warm_oak';
  const matBody = makeMat('mat_breadbox_body', isWoodBody ? 'wood_natural' : 'primary_surface', {
    color: pal.body,
    roughness: isWoodBody ? 0.72 : 0.44,
    metalness: isWoodBody ? 0.02 : 0.08
  });
  const matWood = makeMat('mat_breadbox_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02
  });
  const matMetal = makeMat('mat_breadbox_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_breadbox_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.84,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matLinen = makeMat('mat_breadbox_linen', 'cloth_accent', {
    color: pal.linen,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matCrust = makeMat('mat_breadbox_crust', 'organic_skin', {
    color: pal.crust,
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'cork'
  });
  const matFlour = makeMat('mat_breadbox_flour', 'secondary_trim', {
    color: pal.flour,
    roughness: 0.90,
    metalness: 0.0
  });
  const matGlow = makeMat('mat_breadbox_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    const woodMode = applied.colorway === 'warm_oak';
    if (matByName.mat_breadbox_body) {
      matByName.mat_breadbox_body.color.set(p.body);
      setBasePbr(matByName.mat_breadbox_body, { roughness: woodMode ? 0.72 : 0.44, metalness: woodMode ? 0.02 : 0.08 });
    }
    if (matByName.mat_breadbox_wood) matByName.mat_breadbox_wood.color.set(p.wood);
    if (matByName.mat_breadbox_metal) matByName.mat_breadbox_metal.color.set(p.metal);
    if (matByName.mat_breadbox_dark) matByName.mat_breadbox_dark.color.set(p.dark);
    if (matByName.mat_breadbox_linen) matByName.mat_breadbox_linen.color.set(p.linen);
    if (matByName.mat_breadbox_crust) matByName.mat_breadbox_crust.color.set(p.crust);
    if (matByName.mat_breadbox_flour) matByName.mat_breadbox_flour.color.set(p.flour);
    if (matByName.mat_breadbox_glow) {
      matByName.mat_breadbox_glow.color.set(gHex);
      setDayEmissive(matByName.mat_breadbox_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_breadbox_glow, gHex, 1.40);
    }
  });

  // 1. Stepped lower plinth housing + 4 turned rubber-tipped feet
  const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, L.plinthD * 0.86, 0.005 * S, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('breadbox_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.019 * S, 0.006 * S], [0.017 * S, L.footH], [0.015 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  const footRingGeo = makeLatheProfile([
    [0, 0.008 * S], [0.0195 * S, 0.008 * S], [0.0195 * S, 0.015 * S], [0, 0.015 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.plinthW * 0.5 - 0.032 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.032 * S);
      const foot = makeMesh(`breadbox_foot_${tag}`, footGeo, matDark);
      foot.position.set(fx, 0, fz);
      const collar = makeMesh(`breadbox_foot_collar_${tag}`, footRingGeo, matMetal);
      collar.position.set(fx, 0, fz);
      animGroup.add(foot, collar);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // 2. Slide-out wooden slicing / crumb board (prismatic_slide)
  const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.footH + L.plinthH * 0.5, L.plinthD * 0.5 - 0.006 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount
  }));
  const trayOff = makeOffsetGroup(trayPivot, 'tray_slide_offset', { pos: [0, 0, openAmount * 0.65 * L.trayStroke] });

  const boardW = L.plinthW - 0.034 * S;
  const boardH = L.plinthH * 0.56;
  const boardD = L.plinthD - 0.022 * S;
  const boardGeo = makeRecessedPanel(boardW, boardH, boardD, 0.016 * S, 0.004 * S, 0.003 * S, { upAxis: '+y' });
  const boardMesh = markNamedPart(makeMesh('breadbox_slicing_board', boardGeo, matWood));
  boardMesh.position.set(0, 0, -boardD * 0.5);
  const boardFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(boardW + 0.008 * S, L.plinthH * 0.72, 0.014 * S, 0.004 * S, 2, L.smooth));
  const boardFront = makeMesh('breadbox_tray_front', boardFrontGeo, matWood);
  boardFront.position.set(0, 0, 0.004 * S);
  const boardPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.6));
  const boardPull = makeMesh('breadbox_tray_pull', boardPullGeo, matMetal);
  boardPull.position.set(0, 0, 0.015 * S);
  trayOff.add(boardMesh, boardFront, boardPull);
  boardGeo.dispose();
  boardFrontGeo.dispose();
  boardPullGeo.dispose();

  // 3. Main hollow bread chamber base (upAxis: '+y')
  const baseGeo = makeRecessedPanel(L.boxW, L.baseH, L.boxD, L.wallThick, L.baseH * 0.80, 0.009 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('breadbox_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.plinthH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Corner L-trim posts, rivets, and side carry handles
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.baseH + 0.006 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
  const baseMidY = L.footH + L.plinthH + L.baseH * 0.5;
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const tag = `${sideTag}_${sz > 0 ? 'f' : 'b'}`;
      const post = makeMesh(`breadbox_corner_${tag}`, cornerGeo, matMetal);
      post.position.set(sx * (L.boxW * 0.5 - 0.007 * S), baseMidY, sz * (L.boxD * 0.5 - 0.007 * S));
      const rivet = makeMesh(`breadbox_rivet_${tag}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.boxW * 0.5 - 0.006 * S), L.footH + L.plinthH + L.baseH * 0.80, sz * (L.boxD * 0.5 + 0.006 * S));
      animGroup.add(post, rivet);
    }

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.036 * S, 0.095 * S, 0.003 * S, 1, 2.6));
    const sidePlate = makeMesh(`breadbox_side_plate_${sideTag}`, plateGeo, matMetal);
    sidePlate.position.set(sx * (L.boxW * 0.5 + 0.003 * S), baseMidY + 0.006 * S, 0);
    animGroup.add(sidePlate);
    plateGeo.dispose();

    const handlePts = [
      [sx * (L.boxW * 0.5 + 0.004 * S), baseMidY + 0.006 * S, -0.034 * S],
      [sx * (L.boxW * 0.5 + 0.022 * S), baseMidY + 0.002 * S, -0.026 * S],
      [sx * (L.boxW * 0.5 + 0.026 * S), baseMidY - 0.002 * S, 0],
      [sx * (L.boxW * 0.5 + 0.022 * S), baseMidY + 0.002 * S, 0.026 * S],
      [sx * (L.boxW * 0.5 + 0.004 * S), baseMidY + 0.006 * S, 0.034 * S]
    ];
    const sideHandleGeo = makeTaperedTube(handlePts, 0.0055 * S, 14, 8);
    const sideHandle = markNamedPart(makeMesh(`breadbox_side_handle_${sideTag}`, sideHandleGeo, matMetal));
    animGroup.add(sideHandle);
    sideHandleGeo.dispose();
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Front brass catch plate + freshness status glow indicator
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const claspPlate = markNamedPart(makeMesh('breadbox_clasp_plate', claspGeo, matMetal));
  claspPlate.position.set(0, L.lidHingeY - 0.024 * S, L.boxD * 0.5 + 0.005 * S);
  const statusGlow = makeMesh('breadbox_status_glow', new THREE.SphereGeometry(0.0075 * S, 10, 8), matGlow, false);
  statusGlow.position.set(0, L.lidHingeY - 0.024 * S, L.boxD * 0.5 + 0.012 * S);
  animGroup.add(claspPlate, statusGlow);
  claspGeo.dispose();

  // 4. Back 3/4 polish: recessed rear panel, louvered ventilation slats, and twin brass strap hinges
  const rearPanelW = L.boxW * 0.72;
  const rearPanelH = L.baseH * 0.68;
  const rearPanelGeo = makeRecessedPanel(rearPanelW, rearPanelH, 0.012 * S, 0.014 * S, 0.007 * S, 0.003 * S, { upAxis: '+z' });
  const rearPanel = markNamedPart(makeMesh('breadbox_rear_panel', rearPanelGeo, matWood));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, baseMidY, -L.boxD * 0.5 - 0.003 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const ventGeo = makeRoundedBox(rearPanelW - 0.044 * S, 0.009 * S, 0.006 * S, 0.002 * S, 1, 2.6);
  for (let vi = 0; vi < 4; vi++) {
    const vy = baseMidY - 0.021 * S + vi * 0.014 * S;
    const vent = makeMesh(`breadbox_rear_vent_${vi + 1}`, ventGeo, matMetal);
    vent.position.set(0, vy, -L.boxD * 0.5 - 0.006 * S);
    vent.rotation.x = 0.28;
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.036 * S, 0.008 * S, 0.002 * S, 1, 2.6));
  const hingePinGeo = makeLatheProfile([[0, -0.016 * S], [0.0055 * S, -0.016 * S], [0.0055 * S, 0.016 * S], [0, 0.016 * S]], 10);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hx = sgn * L.boxW * 0.30;
    const hingeLeaf = makeMesh(`breadbox_rear_hinge_${tag}`, hingeLeafGeo, matMetal);
    hingeLeaf.position.set(hx, L.lidHingeY - 0.016 * S, L.lidHingeZ - 0.004 * S);
    const hingePin = makeMesh(`breadbox_hinge_pin_${tag}`, hingePinGeo, matMetal);
    hingePin.rotation.z = Math.PI * 0.5;
    hingePin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.005 * S);
    animGroup.add(hingeLeaf, hingePin);
  }
  hingeLeafGeo.dispose();
  hingePinGeo.dispose();

  // 5. Interior baked loaves & folded linen cloth (structure knob)
  const cavityFloorY = L.footH + L.plinthH + L.baseH * 0.20;
  if (hasBakedLoaves) {
    const linenGeo = makeRoundedBox(L.boxW - L.wallThick * 2.3, 0.012 * S, L.boxD - L.wallThick * 2.3, 0.005 * S, 2, 2.3);
    const linenMesh = markNamedPart(makeMesh('breadbox_linen_cloth', linenGeo, matLinen));
    linenMesh.position.set(0, cavityFloorY + 0.006 * S, 0);
    animGroup.add(linenMesh);
    linenGeo.dispose();

    const rBoule = 0.056 * S;
    const bouleGeo = makeSmoothBlob(rBoule, {
      wSeg: 16, hSeg: 12, amp: 0.05, freq: 2.6, scaleX: 1.18, scaleY: 0.72, scaleZ: 1.05, seed: 11
    });
    const bouleX = -L.boxW * 0.16;
    const bouleY = cavityFloorY + 0.012 * S + rBoule * 0.58;
    const bouleMesh = markNamedPart(makeMesh('breadbox_sourdough_loaf', bouleGeo, matCrust));
    bouleMesh.position.set(bouleX, bouleY, 0.004 * S);
    bouleMesh.rotation.y = (rand() - 0.5) * 0.12;
    animGroup.add(bouleMesh);
    bouleGeo.dispose();

    const scoreGeo = makeRoundedBox(0.052 * S, 0.006 * S, 0.010 * S, 0.003 * S, 1, 2.2);
    for (let si = -1; si <= 1; si++) {
      const score = makeMesh(`breadbox_loaf_score_${si + 2}`, scoreGeo, matFlour);
      score.position.set(bouleX + si * 0.014 * S, bouleY + rBoule * 0.66 - Math.abs(si) * 0.004 * S, 0.004 * S + si * 0.018 * S);
      score.rotation.set(0.08 * si, 0.35, -0.06 * si);
      animGroup.add(score);
    }
    scoreGeo.dispose();

    const bagGeo = makeSmoothBlob(0.030 * S, {
      wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.8, scaleX: 0.92, scaleY: 0.78, scaleZ: 2.35, seed: 19
    });
    const bagX = L.boxW * 0.18;
    const bagY = cavityFloorY + 0.012 * S + 0.022 * S;
    const bagMesh = markNamedPart(makeMesh('breadbox_baguette', bagGeo, matCrust));
    bagMesh.position.set(bagX, bagY, -0.004 * S);
    bagMesh.rotation.y = 0.08 + (rand() - 0.5) * 0.06;
    animGroup.add(bagMesh);
    bagGeo.dispose();

    const bagScoreGeo = makeRoundedBox(0.026 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    for (const [bi, bz] of [[1, -0.026 * S], [2, 0.020 * S]]) {
      const bScore = makeMesh(`breadbox_baguette_score_${bi}`, bagScoreGeo, matFlour);
      bScore.position.set(bagX, bagY + 0.020 * S, bz);
      bScore.rotation.y = 0.55;
      animGroup.add(bScore);
    }
    bagScoreGeo.dispose();
  }

  // 6. Hinged hollow vaulted roll-top lid + brass bands + top shelf rail + front badge decal
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.boxW, L.boxW * 0.99, L.lidH, L.boxD, L.boxD * 0.99, L.archH, {
    hollow: true,
    wallThickness: 0.018 * S
  });
  const lidMesh = markNamedPart(makeMesh('breadbox_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOff.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.024 * S, 0.026 * S, L.lidH + 0.008 * S, L.boxD + 0.012 * S, L.boxD + 0.014 * S, L.archH + 0.008 * S,
    { hollow: true, wallThickness: 0.014 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.boxW * 0.34], [2, L.boxW * 0.34]]) {
    const band = makeMesh(`breadbox_lid_band_${bIdx}`, bandGeo, matMetal);
    band.position.set(bx, L.lidH * 0.5, L.boxD * 0.5);
    lidOff.add(band);
  }
  bandGeo.dispose();

  // Turned wood & brass roll-top front handle
  const handleLen = 0.135 * S;
  const lidHandleGeo = makeLatheProfile([
    [0, -handleLen * 0.5], [0.008 * S, -handleLen * 0.5], [0.011 * S, -handleLen * 0.25],
    [0.012 * S, 0], [0.011 * S, handleLen * 0.25], [0.008 * S, handleLen * 0.5], [0, handleLen * 0.5]
  ], 12);
  const lidHandle = markNamedPart(makeMesh('breadbox_lid_handle', lidHandleGeo, matWood));
  lidHandle.rotation.z = Math.PI * 0.5;
  lidHandle.position.set(0, 0.018 * S, L.boxD + 0.022 * S);
  lidOff.add(lidHandle);
  lidHandleGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.016 * S, 0.028 * S, 0.003 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const brk = makeMesh(`breadbox_handle_bracket_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matMetal);
    brk.position.set(sgn * (handleLen * 0.42), 0.018 * S, L.boxD + 0.010 * S);
    lidOff.add(brk);
  }
  bracketGeo.dispose();

  // Front vintage bakery badge frame + 256px canvas decal
  const badgeW = 0.118 * S;
  const badgeH = 0.036 * S;
  const badgeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.010 * S, 0.004 * S, 1, 2.6));
  const badgeFrame = markNamedPart(makeMesh('breadbox_badge_frame', badgeFrameGeo, matMetal));
  badgeFrame.position.set(0, L.lidH * 0.72, L.boxD + 0.004 * S);
  lidOff.add(badgeFrame);
  badgeFrameGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_breadbox_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6BD6A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BREAD', w * 0.5, h * 0.54, w - 40);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('breadbox_front_badge', badgeFrame, matBadgeDecal, [badgeW * 0.88, badgeH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: lidOff
  });

  // Top-down polish: flat crest landing pad + brass countertop gallery rail
  const topY = L.lidH + L.archH;
  const crestW = L.boxW * 0.62;
  const crestD = L.boxD * 0.44;
  const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(crestW, 0.010 * S, crestD, 0.004 * S, 1, 2.6));
  const crestPad = markNamedPart(makeMesh('breadbox_top_crest', crestGeo, matWood));
  crestPad.position.set(0, topY - 0.001 * S, L.boxD * 0.5);
  lidOff.add(crestPad);
  crestGeo.dispose();

  const railPostGeo = makeLatheProfile([[0, 0], [0.0045 * S, 0], [0.0045 * S, 0.018 * S], [0, 0.018 * S]], 8);
  const railBackGeo = makeRoundedBox(crestW - 0.016 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  const railSideGeo = makeRoundedBox(0.006 * S, 0.006 * S, crestD - 0.016 * S, 0.002 * S, 1, 2.5);
  const railBack = makeMesh('breadbox_top_rail_back', railBackGeo, matMetal);
  railBack.position.set(0, topY + 0.016 * S, L.boxD * 0.5 - crestD * 0.5 + 0.010 * S);
  lidOff.add(railBack);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rx = sgn * (crestW * 0.5 - 0.010 * S);
    const railSide = makeMesh(`breadbox_top_rail_${tag}`, railSideGeo, matMetal);
    railSide.position.set(rx, topY + 0.016 * S, L.boxD * 0.5);
    lidOff.add(railSide);
    for (const sz of [-1, 1]) {
      const post = makeMesh(`breadbox_rail_post_${tag}_${sz > 0 ? 'f' : 'b'}`, railPostGeo, matMetal);
      post.position.set(rx, topY + 0.002 * S, L.boxD * 0.5 + sz * (crestD * 0.5 - 0.010 * S));
      lidOff.add(post);
    }
  }
  railPostGeo.dispose();
  railBackGeo.dispose();
  railSideGeo.dispose();

  // 7. Standard sockets & analytical physics collider
  addSocket('interior_socket', animGroup, [0, cavityFloorY + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOff, [0, topY + 0.004 * S, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_breadbox_body',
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