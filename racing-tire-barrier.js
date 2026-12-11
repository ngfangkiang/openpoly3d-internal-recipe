// Asset: racing_tire_barrier | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m grid-locked) | Rig: static_diorama
// Features: 3-column bolted racing tire stacks, Armco guardrail, sponsor board, FIA LED beacons

export const meta = {
  id: 'racing_tire_barrier',
  name: 'Racing Tire Barrier',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'impact_barrier', 'trackside_safety', 'customizable_colorway'],
  sceneTags: ['racing', 'motorsport', 'tire', 'barrier', 'fence', 'trackside', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular mating plane for chaining adjacent barriers',
    snap_right: 'Right 2.0m modular mating plane for chaining adjacent barriers',
    top_stack: 'Top center of middle tire stack for cones, flags, or marshalling props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fia_red_white',
      options: ['fia_red_white', 'endurance_yellow_black', 'midnight_cyber_gp']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tireRows: {
      type: 'number',
      group: 'proportion',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSponsorBoard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWarningBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'FIA Red-White Apex Barrier',
      values: { colorway: 'fia_red_white', accentColor: '', tireRows: 3, hasSponsorBoard: true, hasWarningBeacon: true, nightMode: false }
    },
    compact_min: {
      label: 'Low Pit-Lane Tire Wall',
      values: { colorway: 'fia_red_white', accentColor: '', tireRows: 2, hasSponsorBoard: false, hasWarningBeacon: false, nightMode: false }
    },
    grand_max: {
      label: 'Tall Endurance Chicane Wall',
      values: { colorway: 'endurance_yellow_black', accentColor: '', tireRows: 4, hasSponsorBoard: true, hasWarningBeacon: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Circuit Marshalling Wall',
      values: { colorway: 'midnight_cyber_gp', accentColor: '#00E5FF', tireRows: 3, hasSponsorBoard: false, hasWarningBeacon: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Low Sponsor Chicane Wall',
      values: { colorway: 'endurance_yellow_black', accentColor: '#FF9E2C', tireRows: 2, hasSponsorBoard: true, hasWarningBeacon: false, nightMode: false }
    }
  },
  relatedAssets: [
    'apex_kerb_chicane_segment',
    'trackside_marshal_post',
    'racing_start_gantry',
    'pit_lane_speed_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fia_red_white', 'endurance_yellow_black', 'midnight_cyber_gp'], 'fia_red_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tireRows = clampInt(options.tireRows, 2, 4, 3);
  const hasSponsorBoard = options.hasSponsorBoard !== undefined ? Boolean(options.hasSponsorBoard) : true;
  const hasWarningBeacon = options.hasWarningBeacon !== undefined ? Boolean(options.hasWarningBeacon) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, tireRows, hasSponsorBoard, hasWarningBeacon, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    fia_red_white: {
      concrete: '#7A828E',
      tireDark: '#2A2E35',
      tireA: '#C93B4B',
      tireB: '#EEF2F6',
      kerbA: '#C93B4B',
      kerbB: '#EEF2F6',
      steel: '#B8C4D0',
      iron: '#3A414A',
      boardBg: '#1E2530',
      beacon: '#FF9E2C'
    },
    endurance_yellow_black: {
      concrete: '#767D87',
      tireDark: '#262A30',
      tireA: '#E8B32E',
      tireB: '#2E333B',
      kerbA: '#E8B32E',
      kerbB: '#2E333B',
      steel: '#A8B3BE',
      iron: '#343A42',
      boardBg: '#1F2329',
      beacon: '#FF9E2C'
    },
    midnight_cyber_gp: {
      concrete: '#525964',
      tireDark: '#22262E',
      tireA: '#2F6FD6',
      tireB: '#DCE6F2',
      kerbA: '#2F6FD6',
      kerbB: '#DCE6F2',
      steel: '#94A3B8',
      iron: '#2A303B',
      boardBg: '#141A24',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.fia_red_white;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const plinthW = 2.0;
  const plinthH = 0.14;
  const plinthD = 0.88;
  const rTireOuter = 0.312;
  const rTireInner = 0.162;
  const tireH = 0.24;
  const tireStepY = tireH - 0.006;
  const tireZ = 0.095;
  const stackTopY = plinthH - 0.008 + tireRows * tireStepY + 0.006;
  const railZ = -0.255;
  const postZ = -0.325;
  const postX = 0.70;
  const boardH = 0.44;
  const boardCenterY = stackTopY + 0.30;
  const postH = hasSponsorBoard ? (boardCenterY + boardH * 0.5 + 0.04) : (stackTopY + 0.16);
  const totalH = postH + (hasWarningBeacon ? 0.18 : 0.04);
  const smooth = roleProfile.smoothness || 2.5;

  const L = strictLayout({
    plinthW,
    plinthH,
    plinthD,
    rTireOuter,
    rTireInner,
    tireH,
    tireStepY,
    tireZ,
    stackTopY,
    railZ,
    postZ,
    postX,
    boardH,
    boardCenterY,
    postH,
    totalH,
    smooth,
    tireRows
  });

  const matConcrete = makeMat('mat_barrier_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    aoYRange: [0, L.totalH]
  });
  const matTireDark = makeMat('mat_tire_rubber_dark', 'primary_surface', {
    color: pal.tireDark,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    aoYRange: [0, L.totalH]
  });
  const matTireA = makeMat('mat_tire_paint_a', 'secondary_trim', {
    color: pal.tireA,
    roughness: 0.52,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber',
    aoYRange: [0, L.totalH]
  });
  const matTireB = makeMat('mat_tire_paint_b', 'secondary_trim', {
    color: pal.tireB,
    roughness: 0.48,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber',
    aoYRange: [0, L.totalH]
  });
  const matSteel = makeMat('mat_armco_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88,
    aoYRange: [0, L.totalH]
  });
  const matIron = makeMat('mat_frame_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.84,
    aoYRange: [0, L.totalH]
  });
  const matBeacon = makeMat('mat_beacon_led', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matReflector = makeMat('mat_safety_reflector', 'emissive_core', {
    color: beaconHex,
    roughness: 0.16,
    metalness: 0.15,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.15 : 0.08,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fia_red_white;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_barrier_concrete) matByName.mat_barrier_concrete.color.set(p.concrete);
    if (matByName.mat_tire_rubber_dark) matByName.mat_tire_rubber_dark.color.set(p.tireDark);
    if (matByName.mat_tire_paint_a) matByName.mat_tire_paint_a.color.set(p.tireA);
    if (matByName.mat_tire_paint_b) matByName.mat_tire_paint_b.color.set(p.tireB);
    if (matByName.mat_armco_steel) matByName.mat_armco_steel.color.set(p.steel);
    if (matByName.mat_frame_iron) matByName.mat_frame_iron.color.set(p.iron);
    if (matByName.mat_beacon_led) {
      matByName.mat_beacon_led.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_led, bHex, 0.25);
      setNightEmissive(matByName.mat_beacon_led, bHex, 1.55);
    }
    if (matByName.mat_safety_reflector) {
      matByName.mat_safety_reflector.color.set(bHex);
      setDayEmissive(matByName.mat_safety_reflector, bHex, 0.08);
      setNightEmissive(matByName.mat_safety_reflector, bHex, 1.15);
    }
  });

  // 1. Concrete Trackside Plinth (strictly 2.000m wide, flat mating faces on X)
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014, {
    segments: 1,
    smoothness: L.smooth,
    flatAxes: ['x']
  });
  const plinthMesh = markNamedPart(makeMesh('barrier_base_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Front alternating apex kerb blocks (inset cleanly within |x| <= 0.965m)
  const kerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.108, 0.048, 0.010, 1, L.smooth));
  const kerbXs = [-0.735, -0.245, 0.245, 0.735];
  for (let i = 0; i < kerbXs.length; i++) {
    const kerb = makeMesh(`kerb_stripe_${i + 1}`, kerbGeo, i % 2 === 0 ? matTireA : matTireB);
    kerb.position.set(kerbXs[i], 0.062, L.plinthD * 0.5 + 0.012);
    animGroup.add(kerb);
  }
  kerbGeo.dispose();

  // 2. 3-Column Bolted Racing Tire Stacks
  const rOut = L.rTireOuter;
  const rIn = L.rTireInner;
  const halfH = L.tireH * 0.5;
  const tireProfile = [
    [rIn, -halfH * 0.68],
    [rIn + 0.022, -halfH * 0.96],
    [rOut - 0.048, -halfH],
    [rOut - 0.012, -halfH * 0.84],
    [rOut, -halfH * 0.45],
    [rOut, halfH * 0.45],
    [rOut - 0.012, halfH * 0.84],
    [rOut - 0.048, halfH],
    [rIn + 0.022, halfH * 0.96],
    [rIn, halfH * 0.68],
    [rIn + 0.010, 0],
    [rIn, -halfH * 0.68]
  ];
  const tireGeo = makeLatheProfile(tireProfile, lodSeg(16, 10), null, 38);

  const coreH = L.stackTopY - L.plinthH + 0.010;
  const rCore = 0.142;
  const coreProfile = [
    [0, 0],
    [rCore, 0],
    [rCore, coreH - 0.025],
    [rCore - 0.018, coreH],
    [0, coreH]
  ];
  const coreGeo = bakeConvexEdgeHighlight(makeLatheProfile(coreProfile, lodSeg(12, 8), null, 35));

  const strapH = L.stackTopY - L.plinthH + 0.036;
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086, strapH, 0.030, 0.008, 1, 2.5));
  const strapHookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.028, 0.14, 0.007, 1, 2.5));
  const reflectorGeo = makeRoundedBox(0.064, 0.095, 0.014, 0.004, 1, 2.6);

  const colXs = [-0.66, 0.0, 0.66];
  for (let c = 0; c < colXs.length; c++) {
    const cx = colXs[c];
    for (let r = 0; r < L.tireRows; r++) {
      const cy = L.plinthH - 0.008 + halfH + r * L.tireStepY;
      const isTopRow = r === L.tireRows - 1;
      const tireMat = isTopRow
        ? (c % 2 === 0 ? matTireA : matTireB)
        : ((c + r) % 2 === 0 ? matTireA : matTireDark);
      const tireMesh = makeMesh(`tire_col_${c + 1}_row_${r + 1}`, tireGeo, tireMat);
      tireMesh.position.set(cx, cy, L.tireZ);
      animGroup.add(tireMesh);
    }

    const coreMesh = markNamedPart(makeMesh(`tire_core_${c + 1}`, coreGeo, matIron));
    coreMesh.position.set(cx, L.plinthH - 0.012, L.tireZ);
    animGroup.add(coreMesh);

    const strap = markNamedPart(makeMesh(`tire_strap_${c + 1}`, strapGeo, matIron));
    strap.position.set(cx, L.plinthH + strapH * 0.5 - 0.012, L.tireZ + L.rTireOuter + 0.006);
    animGroup.add(strap);

    const hook = makeMesh(`tire_strap_hook_${c + 1}`, strapHookGeo, matIron);
    hook.position.set(cx, L.stackTopY + 0.010, L.tireZ + L.rTireOuter - 0.050);
    animGroup.add(hook);

    const reflector = makeMesh(`reflector_pad_${c + 1}`, reflectorGeo, matReflector, false);
    reflector.position.set(cx, L.plinthH + strapH * 0.55, L.tireZ + L.rTireOuter + 0.023);
    animGroup.add(reflector);
  }
  tireGeo.dispose();
  coreGeo.dispose();
  strapGeo.dispose();
  strapHookGeo.dispose();
  reflectorGeo.dispose();

  // 3. Rear Armco Steel Guardrail & Galvanized I-Beam Stanchions (back_34 detail)
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092, L.postH - L.plinthH + 0.04, 0.092, 0.010, 1, 2.8));
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185, 0.032, 0.185, 0.008, 1, 2.8));
  const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.014, 0.014, 0.024, 6));
  const spacerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.135, 0.068, 0.008, 1, 2.6));

  const railLowerY = L.plinthH + 0.21;
  const railUpperY = Math.min(L.stackTopY - 0.11, L.plinthH + 0.58);
  const railGeo = makeRoundedBox(L.plinthW, 0.145, 0.052, 0.012, {
    segments: 1,
    smoothness: 2.6,
    flatAxes: ['x']
  });

  const railLower = markNamedPart(makeMesh('guardrail_lower', railGeo, matSteel));
  railLower.position.set(0, railLowerY, L.railZ);
  const railUpper = markNamedPart(makeMesh('guardrail_upper', railGeo, matSteel));
  railUpper.position.set(0, railUpperY, L.railZ);
  animGroup.add(railLower, railUpper);
  railGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.postX;

    const post = markNamedPart(makeMesh(`stanchion_${tag}`, postGeo, matIron));
    post.position.set(px, L.plinthH + (L.postH - L.plinthH) * 0.5 - 0.015, L.postZ);
    animGroup.add(post);

    const flange = makeMesh(`stanchion_flange_${tag}`, flangeGeo, matSteel);
    flange.position.set(px, L.plinthH + 0.010, L.postZ);
    animGroup.add(flange);

    for (const [bi, bxOff] of [[1, -0.058], [2, 0.058]]) {
      const bolt = makeMesh(`stanchion_bolt_${tag}_${bi}`, boltGeo, matIron);
      bolt.position.set(px + bxOff, L.plinthH + 0.032, L.postZ - 0.055);
      animGroup.add(bolt);
    }

    for (const [si, ry] of [[1, railLowerY], [2, railUpperY]]) {
      const spacer = makeMesh(`guardrail_spacer_${tag}_${si}`, spacerGeo, matIron);
      spacer.position.set(px, ry, (L.railZ + L.postZ) * 0.5);
      animGroup.add(spacer);
    }

    makeStrutBetween(
      `rear_brace_${tag}`,
      [px, L.plinthH + 0.010, -L.plinthD * 0.5 + 0.045],
      [px, L.plinthH + 0.42, L.postZ],
      0.022,
      matIron,
      { embed: 0.022, radialSeg: 6, parent: animGroup }
    );
  }
  postGeo.dispose();
  flangeGeo.dispose();
  boltGeo.dispose();
  spacerGeo.dispose();

  // 4. Optional Trackside Sponsor & FIA Chevron Safety Board (structure knob)
  if (hasSponsorBoard) {
    const boardW = 1.88;
    const boardD = 0.056;
    const boardGeo = makeRecessedPanel(boardW, L.boardH, boardD, 0.030, 0.014, 0.008, { upAxis: '+z' });
    const boardMesh = markNamedPart(makeMesh('sponsor_board_frame', boardGeo, matIron));
    boardMesh.position.set(0, L.boardCenterY, L.railZ);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.14, 0.078, 0.008, 1, 2.6));
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const clampMesh = makeMesh(`board_bracket_${tag}`, clampGeo, matSteel);
      clampMesh.position.set(sgn * L.postX, L.boardCenterY, (L.railZ + L.postZ) * 0.5);
      animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    const matSponsorDecal = makeCanvasDecal('mat_sponsor_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.boardBg;
      ctx2d.fillRect(0, 0, w, h);

      // Bold motorsport chevron stripes on left & right margins
      ctx2d.fillStyle = pal.tireA;
      for (let k = 0; k < 3; k++) {
        const ox = 14 + k * 28;
        ctx2d.beginPath();
        ctx2d.moveTo(ox, h - 12);
        ctx2d.lineTo(ox + 16, 12);
        ctx2d.lineTo(ox + 30, 12);
        ctx2d.lineTo(ox + 14, h - 12);
        ctx2d.closePath();
        ctx2d.fill();

        const rx = w - 14 - k * 28;
        ctx2d.beginPath();
        ctx2d.moveTo(rx, h - 12);
        ctx2d.lineTo(rx - 16, 12);
        ctx2d.lineTo(rx - 30, 12);
        ctx2d.lineTo(rx - 14, h - 12);
        ctx2d.closePath();
        ctx2d.fill();
      }

      ctx2d.strokeStyle = pal.tireB;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);

      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('APEX GP', w * 0.5, h * 0.42, w - 210);

      ctx2d.fillStyle = beaconHex;
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('SECTOR 04 // SAFETY ZONE', w * 0.5, h * 0.75, w - 220);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.12 });

    mountSurfaceDecal('sponsor_front_graphic', boardMesh, matSponsorDecal, [boardW - 0.08, L.boardH - 0.08], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.014,
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    const matRearStencil = makeCanvasDecal('mat_rear_stencil', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B313B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#8E99A8';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#D8E0EA';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('MOD-2M // FIA GRADE-1', w * 0.5, h * 0.5, w - 40);
    }, { width: 256, height: 64, roughness: 0.48, metalness: 0.15 });

    mountSurfaceDecal('sponsor_rear_stencil', boardMesh, matRearStencil, [1.10, 0.24], {
      face: '-z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  // 5. Optional Twin FIA LED Marshalling Beacons (structure knob)
  if (hasWarningBeacon) {
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.095, 0.115, 0.014, 1, 2.6));
    const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.128, 0.022, 0.135, 0.006, 1, 2.6));
    const lensGeo = makeLatheProfile(
      [[0, 0], [0.044, 0], [0.046, 0.042], [0.032, 0.072], [0, 0.082]],
      lodSeg(12, 8),
      null,
      36
    );

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const bx = sgn * L.postX;

      const housing = markNamedPart(makeMesh(`beacon_housing_${tag}`, housingGeo, matIron));
      housing.position.set(bx, L.postH + 0.025, L.postZ);
      animGroup.add(housing);

      const lens = markNamedPart(makeMesh(`beacon_lens_${tag}`, lensGeo, matBeacon, false));
      lens.position.set(bx, L.postH + 0.068, L.postZ);
      animGroup.add(lens);

      const visor = makeMesh(`beacon_visor_${tag}`, visorGeo, matSteel);
      visor.position.set(bx, L.postH + 0.152, L.postZ + 0.008);
      animGroup.add(visor);
    }
    housingGeo.dispose();
    visorGeo.dispose();
    lensGeo.dispose();
  }

  // 6. Modular Snap Sockets & Analytical Collider
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.stackTopY, L.tireZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_racing_tire_barrier',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}