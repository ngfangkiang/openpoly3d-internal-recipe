// Asset: detergent_vending_machine | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi laundromat detergent vending machine with recessed glass showcase,
// hinged front service door, prismatic pull-out pickup tray, coin/NFC column, and rooftop bubble topper.

export const meta = {
  id: 'detergent_vending_machine',
  name: 'Detergent Vending Machine',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'vending_dispenser',
    'openable_door',
    'openable_drawer',
    'customizable_colorway'
  ],
  sceneTags: ['retail', 'laundromat', 'vending_machine', 'detergent', 'appliance', 'shop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top cabinet roof deck for stacking laundry baskets or small props',
    interior_socket: 'Inside the pull-out dispensing tray for vended detergent boxes or pickups',
    slot_1: 'Middle showcase display shelf slot for custom featured detergent products'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fresh_aqua',
      options: ['fresh_aqua', 'retro_mint', 'sunny_citrus']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.78,
      max: 1.14,
      step: 0.06
    },
    hasTopperSign: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Fresh Aqua Laundromat',
      values: {
        colorway: 'fresh_aqua',
        accentColor: '',
        widthSpan: 0.94,
        hasTopperSign: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Corner Unit',
      values: {
        colorway: 'retro_mint',
        accentColor: '',
        widthSpan: 0.78,
        hasTopperSign: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Restock Open',
      values: {
        colorway: 'sunny_citrus',
        accentColor: '',
        widthSpan: 1.14,
        hasTopperSign: true,
        openAmount: 0.8,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: '24H Neon Laundromat',
      values: {
        colorway: 'fresh_aqua',
        accentColor: '#00E5FF',
        widthSpan: 0.96,
        hasTopperSign: true,
        openAmount: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Slim Low-Profile Mint',
      values: {
        colorway: 'retro_mint',
        accentColor: '#FF9E2C',
        widthSpan: 1.08,
        hasTopperSign: false,
        openAmount: 0.2,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'coin_laundry_washer',
    'laundry_folding_table',
    'woven_laundry_basket',
    'soap_bottle_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fresh_aqua', 'retro_mint', 'sunny_citrus'], 'fresh_aqua');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.78, 1.14, 0.94);
  const hasTopperSign = options.hasTopperSign !== undefined ? Boolean(options.hasTopperSign) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasTopperSign, openAmount, nightMode, scale: S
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
    fresh_aqua: {
      body: '#EBF4FA',
      trim: '#2B8FD9',
      dark: '#2D3746',
      boxA: '#FF6B4A',
      boxB: '#38B2AC',
      jug: '#2F6FD6',
      glow: '#00E5FF'
    },
    retro_mint: {
      body: '#E6F5EE',
      trim: '#3FA786',
      dark: '#323D3A',
      boxA: '#F4A236',
      boxB: '#E05A6D',
      jug: '#4B83D8',
      glow: '#7CF5C8'
    },
    sunny_citrus: {
      body: '#FFF8EA',
      trim: '#F08C2E',
      dark: '#3C352E',
      boxA: '#2E86DE',
      boxB: '#56A846',
      jug: '#E64B5E',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.fresh_aqua;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cabW = widthSpan * S;
  const cabD = 0.64 * S;
  const footH = 0.055 * S;
  const plinthH = 0.075 * S;
  const lowerH = 0.34 * S;
  const bayH = 1.02 * S;
  const headerH = 0.22 * S;
  const bayW = cabW * 0.64;
  const ctrlW = cabW - bayW;
  const bayCenterX = -cabW * 0.5 + bayW * 0.5;
  const ctrlCenterX = cabW * 0.5 - ctrlW * 0.5;
  const lowerCenterY = footH + plinthH + lowerH * 0.5;
  const bayBotY = footH + plinthH + lowerH;
  const bayCenterY = bayBotY + bayH * 0.5;
  const headerBotY = bayBotY + bayH;
  const headerCenterY = headerBotY + headerH * 0.5;
  const cabTopY = headerBotY + headerH;
  const trayStroke = 0.24 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, cabW, cabD, footH, plinthH, lowerH, bayH, headerH,
    bayW, ctrlW, bayCenterX, ctrlCenterX, lowerCenterY,
    bayBotY, bayCenterY, headerBotY, headerCenterY, cabTopY,
    trayStroke, smooth, hasTopperSign
  });

  const matBody = makeMat('mat_vend_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_vend_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.08
  });
  const matChrome = makeMat('mat_vend_chrome', 'metal_hardware', {
    color: '#C2CDD8', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_vend_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80
  });
  const matRubber = makeMat('mat_vend_rubber', 'secondary_trim', {
    color: '#252A32', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBoxA = makeMat('mat_vend_box_a', 'cloth_accent', {
    color: pal.boxA, roughness: 0.82, metalness: 0.0
  });
  const matBoxB = makeMat('mat_vend_box_b', 'cloth_accent', {
    color: pal.boxB, roughness: 0.80, metalness: 0.0
  });
  const matJug = makeMat('mat_vend_jug', 'primary_surface', {
    color: pal.jug, roughness: 0.34, metalness: 0.04
  });
  const matGlass = makeMat('mat_vend_glass', 'glass_clear', {
    color: '#B8E8FA', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_vend_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fresh_aqua;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vend_body) matByName.mat_vend_body.color.set(p.body);
    if (matByName.mat_vend_trim) matByName.mat_vend_trim.color.set(p.trim);
    if (matByName.mat_vend_dark) matByName.mat_vend_dark.color.set(p.dark);
    if (matByName.mat_vend_box_a) matByName.mat_vend_box_a.color.set(p.boxA);
    if (matByName.mat_vend_box_b) matByName.mat_vend_box_b.color.set(p.boxB);
    if (matByName.mat_vend_jug) matByName.mat_vend_jug.color.set(p.jug);
    if (matByName.mat_vend_glow) {
      matByName.mat_vend_glow.color.set(g);
      setDayEmissive(matByName.mat_vend_glow, g, 0.24);
      setNightEmissive(matByName.mat_vend_glow, g, 1.35);
    }
    if (matByName.mat_vend_header_decal) {
      setDayEmissive(matByName.mat_vend_header_decal, '#FFFFFF', 0.12);
      setNightEmissive(matByName.mat_vend_header_decal, '#E6FAFF', 0.85);
    }
    if (matByName.mat_vend_screen_decal) {
      setDayEmissive(matByName.mat_vend_screen_decal, g, 0.28);
      setNightEmissive(matByName.mat_vend_screen_decal, g, 1.10);
    }
  });

  // 1. Leveling Feet & Recessed Kickplate Plinth
  const footGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.018 * S],
    [0.022 * S, 0.024 * S], [0.022 * S, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`vend_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.08 * S), 0, sz * (L.cabD * 0.5 - 0.08 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.cabW - 0.036 * S, L.plinthH + 0.012 * S, L.cabD - 0.036 * S, 0.014 * S, 2, L.smooth);
  const plinthMesh = markNamedPart(makeMesh('vend_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower Dispenser Bay (Left) & Lower Service Box (Right)
  const lowerBayGeo = makeRecessedPanel(
    L.bayW, L.lowerH, L.cabD - 0.008 * S,
    0.042 * S, L.cabD * 0.54, 0.012 * S, { upAxis: '+z' }
  );
  const lowerBayMesh = markNamedPart(makeMesh('vend_dispenser_bay', lowerBayGeo, matBody));
  lowerBayMesh.position.set(L.bayCenterX, L.lowerCenterY, 0);
  animGroup.add(lowerBayMesh);
  lowerBayGeo.dispose();

  const lowerCtrlGeo = makeRoundedBox(L.ctrlW - 0.004 * S, L.lowerH - 0.004 * S, L.cabD - 0.018 * S, 0.012 * S, 2, L.smooth);
  const lowerCtrlMesh = makeMesh('vend_lower_ctrl_box', lowerCtrlGeo, matTrim);
  lowerCtrlMesh.position.set(L.ctrlCenterX + 0.002 * S, L.lowerCenterY, -0.004 * S);
  animGroup.add(lowerCtrlMesh);
  lowerCtrlGeo.dispose();

  const ventSlatGeo = makeRoundedBox(L.ctrlW * 0.64, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  for (let vi = 0; vi < 4; vi++) {
    const slat = makeMesh(`vend_front_vent_${vi + 1}`, ventSlatGeo, matDark);
    slat.position.set(L.ctrlCenterX, L.lowerCenterY - 0.075 * S + vi * 0.036 * S, L.cabD * 0.5 - 0.012 * S);
    animGroup.add(slat);
  }
  ventSlatGeo.dispose();

  // Prismatic Pull-Out Detergent Pickup Tray
  const trayW = L.bayW - 0.098 * S;
  const trayH = 0.12 * S;
  const trayD = L.cabD * 0.48;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_pickup_pivot', animGroup, [
    L.bayCenterX, L.lowerCenterY - 0.055 * S, L.cabD * 0.5 - 0.025 * S
  ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_pickup_offset', { pos: [0, 0, openAmount * L.trayStroke] });

  const trayBoxGeo = makeRecessedPanel(trayW, trayH, trayD, 0.018 * S, trayH * 0.74, 0.006 * S, { upAxis: '+y' });
  const trayBox = markNamedPart(makeMesh('vend_pickup_tray', trayBoxGeo, matDark));
  trayBox.position.set(0, 0, -trayD * 0.5);
  trayBoxGeo.dispose();

  const trayFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW + 0.018 * S, trayH + 0.024 * S, 0.024 * S, 0.008 * S, 2, 2.4));
  const trayFront = makeMesh('vend_pickup_front', trayFrontGeo, matChrome);
  trayFront.position.set(0, 0.006 * S, 0.008 * S);
  trayFrontGeo.dispose();

  const trayHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW * 0.48, 0.024 * S, 0.026 * S, 0.008 * S, 1, 2.4));
  const trayHandle = makeMesh('vend_pickup_handle', trayHandleGeo, matRubber);
  trayHandle.position.set(0, 0.024 * S, 0.028 * S);
  trayHandleGeo.dispose();

  const droppedBoxGeo = makeRoundedBox(0.11 * S, 0.055 * S, 0.085 * S, 0.008 * S, 2, 2.4);
  const droppedBox = makeMesh('vend_dropped_detergent_box', droppedBoxGeo, matBoxA);
  droppedBox.position.set(-0.02 * S, -trayH * 0.14, -trayD * 0.46);
  droppedBox.rotation.y = 0.22;
  droppedBoxGeo.dispose();

  drawerOff.add(trayBox, trayFront, trayHandle, droppedBox);

  // 3. Upper Main Showcase Bay (Left) & Payment Column (Right)
  const showcaseGeo = makeRecessedPanel(
    L.bayW, L.bayH, L.cabD,
    0.044 * S, L.cabD * 0.62, 0.014 * S, { upAxis: '+z' }
  );
  const showcaseMesh = markNamedPart(makeMesh('vend_showcase_bay', showcaseGeo, matBody));
  showcaseMesh.position.set(L.bayCenterX, L.bayCenterY, 0);
  animGroup.add(showcaseMesh);
  showcaseGeo.dispose();

  const innerLightStripGeo = makeRoundedBox(L.bayW - 0.11 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5);
  const innerLightStrip = makeMesh('vend_bay_led_strip', innerLightStripGeo, matGlow, false);
  innerLightStrip.position.set(L.bayCenterX, L.headerBotY - 0.054 * S, L.cabD * 0.28);
  animGroup.add(innerLightStrip);
  innerLightStripGeo.dispose();

  // Interior Shelves & Stocked Detergent Boxes / Liquid Jugs
  const shelfW = L.bayW - 0.096 * S;
  const shelfD = L.cabD * 0.50;
  const shelfZ = L.cabD * 0.16;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW, 0.018 * S, shelfD, 0.005 * S, 1, 2.6));
  const railGeo = makeRoundedBox(shelfW, 0.028 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const detBoxGeo = makeRoundedBox(0.088 * S, 0.135 * S, 0.068 * S, 0.009 * S, 2, 2.35);
  const jugBodyGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.044 * S, 0.018 * S], [0.044 * S, 0.115 * S],
    [0.026 * S, 0.145 * S], [0.018 * S, 0.155 * S], [0.018 * S, 0.175 * S], [0, 0.175 * S]
  ], 10, [1.0, 1.0, 0.78]);
  const jugCapGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.026 * S], [0, 0.026 * S]
  ], 10);
  const coilGeo = new THREE.TorusGeometry(0.024 * S, 0.0045 * S, 6, 12);

  const tierYs = [L.bayBotY + 0.10 * S, L.bayBotY + 0.40 * S, L.bayBotY + 0.70 * S];
  const itemCols = 3;
  const colStep = (shelfW - 0.06 * S) / itemCols;
  for (let ti = 0; ti < tierYs.length; ti++) {
    const sy = tierYs[ti];
    const shelf = markNamedPart(makeMesh(`vend_shelf_${ti + 1}`, shelfGeo, matChrome));
    shelf.position.set(L.bayCenterX, sy, shelfZ);
    const rail = makeMesh(`vend_shelf_rail_${ti + 1}`, railGeo, matTrim);
    rail.position.set(L.bayCenterX, sy + 0.012 * S, shelfZ + shelfD * 0.5 - 0.008 * S);
    animGroup.add(shelf, rail);

    for (let ci = 0; ci < itemCols; ci++) {
      const ix = L.bayCenterX - colStep + ci * colStep;
      const iz = shelfZ + 0.03 * S;
      const tiltY = (rand() - 0.5) * 0.10;
      const coil = makeMesh(`vend_coil_${ti + 1}_${ci + 1}`, coilGeo, matChrome);
      coil.position.set(ix, sy + 0.036 * S, shelfZ + shelfD * 0.38);
      animGroup.add(coil);

      if (ti === 0) {
        const jug = makeMesh(`vend_detergent_jug_${ti + 1}_${ci + 1}`, jugBodyGeo, ci % 2 === 0 ? matJug : matBoxB);
        jug.position.set(ix, sy + 0.009 * S, iz);
        jug.rotation.y = tiltY;
        const cap = makeMesh(`vend_detergent_cap_${ti + 1}_${ci + 1}`, jugCapGeo, matBoxA);
        cap.position.set(ix, sy + 0.175 * S, iz);
        animGroup.add(jug, cap);
      } else {
        const boxMat = (ti + ci) % 2 === 0 ? matBoxA : matBoxB;
        const prod = makeMesh(`vend_detergent_box_${ti + 1}_${ci + 1}`, detBoxGeo, boxMat);
        prod.position.set(ix, sy + 0.009 * S + 0.0675 * S, iz);
        prod.rotation.y = tiltY;
        animGroup.add(prod);
      }
    }
  }
  shelfGeo.dispose(); railGeo.dispose(); detBoxGeo.dispose(); jugBodyGeo.dispose(); jugCapGeo.dispose(); coilGeo.dispose();

  // Hinged Front Glass Showcase Door (Hinge at -X outer rim, swings outward -Y)
  const doorW = L.bayW - 0.024 * S;
  const doorH = L.bayH - 0.024 * S;
  const frameBar = 0.038 * S;
  const frameD = 0.028 * S;
  const doorHingeX = L.bayCenterX - doorW * 0.5;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    doorHingeX, L.bayCenterY, L.cabD * 0.5 + frameD * 0.5 + 0.004 * S
  ], {
    role: 'cabinet_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameBar, doorH, frameD, 0.008 * S, 2, 2.4));
  const doorRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW - frameBar * 2, frameBar, frameD, 0.008 * S, 2, 2.4));
  const stileL = markNamedPart(makeMesh('vend_door_stile_l', stileGeo, matChrome));
  stileL.position.set(frameBar * 0.5, 0, 0);
  const stileR = makeMesh('vend_door_stile_r', stileGeo, matChrome);
  stileR.position.set(doorW - frameBar * 0.5, 0, 0);
  const railTop = makeMesh('vend_door_rail_top', doorRailGeo, matChrome);
  railTop.position.set(doorW * 0.5, doorH * 0.5 - frameBar * 0.5, 0);
  const railBot = makeMesh('vend_door_rail_bot', doorRailGeo, matChrome);
  railBot.position.set(doorW * 0.5, -doorH * 0.5 + frameBar * 0.5, 0);
  stileGeo.dispose(); doorRailGeo.dispose();

  const glassGeo = new THREE.BoxGeometry(doorW - frameBar * 1.9, doorH - frameBar * 1.9, 0.008 * S);
  const glassMesh = markNamedPart(makeMesh('vend_door_glass', glassGeo, matGlass, false));
  glassMesh.position.set(doorW * 0.5, 0, 0);
  glassGeo.dispose();

  const doorHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.16 * S, 0.028 * S, 0.007 * S, 1, 2.5));
  const doorHandle = makeMesh('vend_door_handle', doorHandleGeo, matDark);
  doorHandle.position.set(doorW - frameBar * 0.5, -0.02 * S, frameD * 0.5 + 0.016 * S);
  doorHandleGeo.dispose();

  doorOff.add(stileL, stileR, railTop, railBot, glassMesh, doorHandle);

  // 4. Right Control & Payment Column
  const ctrlColGeo = makeRoundedBox(L.ctrlW - 0.004 * S, L.bayH - 0.006 * S, L.cabD - 0.012 * S, 0.014 * S, 2, L.smooth);
  const ctrlColMesh = markNamedPart(makeMesh('vend_control_column', ctrlColGeo, matTrim));
  ctrlColMesh.position.set(L.ctrlCenterX + 0.002 * S, L.bayCenterY, -0.006 * S);
  animGroup.add(ctrlColMesh);
  ctrlColGeo.dispose();

  const ctrlFrontZ = L.cabD * 0.5 - 0.012 * S;
  const screenBezelW = L.ctrlW * 0.78;
  const screenBezelH = 0.18 * S;
  const screenBezelGeo = makeRecessedPanel(screenBezelW, screenBezelH, 0.028 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' });
  const screenBezel = markNamedPart(makeMesh('vend_screen_bezel', screenBezelGeo, matDark));
  screenBezel.position.set(L.ctrlCenterX, L.bayCenterY + 0.30 * S, ctrlFrontZ + 0.010 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_vend_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1B2A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RM 2.00', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#E2F1FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('SELECT POD / JUG', w * 0.5, h * 0.76, w - 36);
  }, {
    width: 256, height: 160, roughness: 0.18, metalness: 0.05, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.10 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
  });
  mountSurfaceDecal('vend_oled_screen', screenBezel, matScreenDecal, [screenBezelW - 0.036 * S, screenBezelH - 0.036 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Backlit 2x3 Selection Keypad
  const padBackingGeo = makeRoundedBox(L.ctrlW * 0.74, 0.22 * S, 0.018 * S, 0.008 * S, 1, 2.5);
  const padBacking = makeMesh('vend_keypad_plate', padBackingGeo, matDark);
  padBacking.position.set(L.ctrlCenterX, L.bayCenterY + 0.05 * S, ctrlFrontZ + 0.008 * S);
  animGroup.add(padBacking);
  padBackingGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.038 * S, 0.018 * S, 0.006 * S, 1, 2.4));
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 2; col++) {
      const btn = makeMesh(`vend_key_btn_${row * 2 + col + 1}`, btnGeo, (row === 0 && col === 0) ? matGlow : matChrome);
      btn.position.set(
        L.ctrlCenterX + (col === 0 ? -0.042 * S : 0.042 * S),
        L.bayCenterY + 0.115 * S - row * 0.062 * S,
        ctrlFrontZ + 0.022 * S
      );
      animGroup.add(btn);
    }
  }
  btnGeo.dispose();

  // Coin Acceptor, NFC Tap Pad & Articulated Coin-Return Lever
  const coinPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW * 0.72, 0.16 * S, 0.020 * S, 0.008 * S, 1, 2.5));
  const coinPlate = markNamedPart(makeMesh('vend_coin_plate', coinPlateGeo, matChrome));
  coinPlate.position.set(L.ctrlCenterX, L.bayCenterY - 0.20 * S, ctrlFrontZ + 0.010 * S);
  animGroup.add(coinPlate);
  coinPlateGeo.dispose();

  const nfcPadGeo = makeRoundedBox(0.068 * S, 0.068 * S, 0.014 * S, 0.010 * S, 2, 2.4);
  const nfcPad = makeMesh('vend_nfc_pad', nfcPadGeo, matDark);
  nfcPad.position.set(L.ctrlCenterX - 0.036 * S, L.bayCenterY - 0.20 * S, ctrlFrontZ + 0.022 * S);
  animGroup.add(nfcPad);
  nfcPadGeo.dispose();

  const nfcRingGeo = new THREE.TorusGeometry(0.022 * S, 0.004 * S, 6, 14);
  const nfcRing = makeMesh('vend_nfc_ring', nfcRingGeo, matGlow, false);
  nfcRing.position.set(L.ctrlCenterX - 0.036 * S, L.bayCenterY - 0.20 * S, ctrlFrontZ + 0.031 * S);
  animGroup.add(nfcRing);
  nfcRingGeo.dispose();

  const coinSlotGeo = makeRoundedBox(0.012 * S, 0.048 * S, 0.016 * S, 0.003 * S, 1, 2.5);
  const coinSlot = makeMesh('vend_coin_slot', coinSlotGeo, matDark);
  coinSlot.position.set(L.ctrlCenterX + 0.045 * S, L.bayCenterY - 0.175 * S, ctrlFrontZ + 0.022 * S);
  animGroup.add(coinSlot);
  coinSlotGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    L.ctrlCenterX + 0.045 * S, L.bayCenterY - 0.245 * S, ctrlFrontZ + 0.022 * S
  ], {
    role: 'coin_return_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 36] },
    defaultOpenRatio: 0
  }));
  const leverKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.022 * S, 0.007 * S, 1, 2.4));
  const leverKnob = makeMesh('vend_return_lever', leverKnobGeo, matBoxA);
  leverKnob.position.set(0, 0, 0.010 * S);
  leverPivot.add(leverKnob);
  leverKnobGeo.dispose();

  // 5. Overhanging Header Marquee Crown & 512px Brand Decal
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.018 * S, L.headerH, L.cabD + 0.018 * S, 0.020 * S, 2, L.smooth));
  const headerMesh = markNamedPart(makeMesh('vend_header_crown', headerGeo, matTrim));
  headerMesh.position.set(0, L.headerCenterY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const marqueeFrameGeo = makeRoundedBox(L.cabW - 0.04 * S, L.headerH - 0.042 * S, 0.024 * S, 0.010 * S, 2, 2.4);
  const marqueeFrame = markNamedPart(makeMesh('vend_marquee_panel', marqueeFrameGeo, matChrome));
  marqueeFrame.position.set(0, L.headerCenterY, L.cabD * 0.5 + 0.018 * S);
  animGroup.add(marqueeFrame);
  marqueeFrameGeo.dispose();

  const matHeaderDecal = makeCanvasDecal('mat_vend_header_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#1668B2');
    grad.addColorStop(1, '#36C2CF');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    for (const [bx, by, br] of [[64, 54, 24], [102, 86, 15], [446, 56, 22], [412, 88, 13]]) {
      ctx2d.fillStyle = 'rgba(255,255,255,0.32)';
      ctx2d.beginPath();
      ctx2d.arc(bx, by, br, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx2d.lineWidth = 3;
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SUDS & FRESH', w * 0.5, h * 0.50, w - 150);
    ctx2d.fillStyle = '#FFF3B0';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('24H DETERGENT · SOFTENER', w * 0.5, h * 0.78, w - 120);
  }, {
    width: 512, height: 128, roughness: 0.22, metalness: 0.05, transparent: false,
    emissive: '#E6FAFF', emissiveIntensity: nightMode ? 0.85 : 0.12,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12,
    nightEmissive: '#E6FAFF', nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('vend_header_graphic', marqueeFrame, matHeaderDecal, [L.cabW - 0.068 * S, L.headerH - 0.068 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Back 3/4 & Top-Down Polish (Rear Service Panel, Louvers, Power Box, Roof Cap)
  const rearPanelGeo = makeRecessedPanel(L.cabW * 0.76, L.bayH * 0.78, 0.028 * S, 0.032 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' });
  const rearPanel = markNamedPart(makeMesh('vend_rear_service_panel', rearPanelGeo, matDark));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.bayCenterY, -L.cabD * 0.5 - 0.010 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.58, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  for (let li = 0; li < 6; li++) {
    const louver = makeMesh(`vend_rear_louver_${li + 1}`, louverGeo, matChrome);
    louver.position.set(0, L.bayCenterY - 0.22 * S + li * 0.052 * S, -L.cabD * 0.5 - 0.018 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const powerBoxGeo = makeRoundedBox(0.14 * S, 0.12 * S, 0.042 * S, 0.010 * S, 1, 2.5);
  const powerBox = makeMesh('vend_rear_power_box', powerBoxGeo, matRubber);
  powerBox.position.set(-L.cabW * 0.24, L.lowerCenterY + 0.02 * S, -L.cabD * 0.5 - 0.018 * S);
  animGroup.add(powerBox);
  powerBoxGeo.dispose();

  const roofCapGeo = makeRoundedBox(L.cabW - 0.08 * S, 0.028 * S, L.cabD - 0.08 * S, 0.010 * S, 2, 2.5);
  const roofCap = makeMesh('vend_roof_cap', roofCapGeo, matBody);
  roofCap.position.set(0, L.cabTopY + 0.010 * S, 0);
  animGroup.add(roofCap);
  roofCapGeo.dispose();

  // Side Recessed Accent Stripes
  for (const sgn of [-1, 1]) {
    const sideRibGeo = makeRoundedBox(0.016 * S, L.bayH * 0.72, L.cabD * 0.62, 0.006 * S, 1, 2.5);
    const sideRib = makeMesh(`vend_side_trim_${sgn > 0 ? 'l' : 'r'}`, sideRibGeo, matTrim);
    sideRib.position.set(sgn * (L.cabW * 0.5 + 0.004 * S), L.bayCenterY, 0);
    animGroup.add(sideRib);
    sideRibGeo.dispose();
  }

  // 7. Optional Rooftop Bubble Sign Topper (Structure Knob)
  let topStackY = L.cabTopY + 0.024 * S;
  if (L.hasTopperSign) {
    const topperH = 0.20 * S;
    const topperW = L.cabW * 0.74;
    const topperY = L.cabTopY + 0.065 * S + topperH * 0.5;
    for (const sgn of [-1, 1]) {
      makeStrutBetween(
        `vend_topper_post_${sgn > 0 ? 'l' : 'r'}`,
        [sgn * topperW * 0.34, L.cabTopY, 0.04 * S],
        [sgn * topperW * 0.34, topperY - topperH * 0.42, 0.04 * S],
        0.018 * S, matChrome, { parent: animGroup, embed: 0.018 * S }
      );
    }
    const topperPts = [
      [-topperW * 0.5, -topperH * 0.42], [topperW * 0.5, -topperH * 0.42],
      [topperW * 0.44, topperH * 0.5], [-topperW * 0.44, topperH * 0.5]
    ];
    const topperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(topperPts, 0.068 * S, 0.014 * S, {
      axis: 'z', cornerRadius: 0.045 * S, bevelSegments: 2
    }));
    const topperBoard = markNamedPart(makeMesh('vend_topper_sign', topperGeo, matTrim));
    topperBoard.position.set(0, topperY, 0.04 * S);
    animGroup.add(topperBoard);
    topperGeo.dispose();

    const topperGlowGeo = makeRoundedBox(topperW * 0.78, topperH * 0.48, 0.078 * S, 0.014 * S, 2, 2.3);
    const topperGlow = makeMesh('vend_topper_glow_core', topperGlowGeo, matGlow, false);
    topperGlow.position.set(0, topperY, 0.04 * S);
    animGroup.add(topperGlow);
    topperGlowGeo.dispose();

    // Asymmetric Soap-Bubble Cluster on Viewer-Left (-X) of Topper
    const bubbleSpecs = [
      [-topperW * 0.44, topperY + 0.065 * S, 0.055 * S, 0.062 * S],
      [-topperW * 0.34, topperY + 0.115 * S, 0.035 * S, 0.042 * S],
      [-topperW * 0.50, topperY + 0.005 * S, 0.065 * S, 0.036 * S]
    ];
    for (let bi = 0; bi < bubbleSpecs.length; bi++) {
      const [bx, by, bz, rBubble] = bubbleSpecs[bi];
      const bGeo = new THREE.SphereGeometry(rBubble, 12, 10);
      const bMesh = makeMesh(`vend_topper_bubble_${bi + 1}`, bGeo, matGlass, false);
      bMesh.position.set(bx, by, bz);
      animGroup.add(bMesh);
      bGeo.dispose();
    }
    topStackY = topperY + topperH * 0.5 + 0.015 * S;
  }

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -trayH * 0.15, -trayD * 0.46], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.bayCenterX, tierYs[1] + 0.012 * S, shelfZ + 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_vending_cabinet',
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