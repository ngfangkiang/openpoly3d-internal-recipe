// Asset: racing_tire_wall | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.0m modular FIA-style racing tire wall barrier with stacked painted slicks, concrete backing, optional catch fence, and marshal beacon.

export const meta = {
  id: 'racing_tire_wall',
  name: 'Racing Tire Wall',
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
  affordances: ['modular_2m_snap', 'track_barrier', 'impact_absorber', 'customizable_colorway'],
  sceneTags: ['racing', 'tire', 'wall', 'barrier', 'fence', 'track', 'motorsport', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular barrier snap point at x = -1.0m',
    snap_right: 'Right 2.0m modular barrier snap point at x = +1.0m',
    top_stack: 'Top backing wall mount for marshal flags, cameras, or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fia_red_white',
      options: ['fia_red_white', 'apex_yellow_black', 'gt_blue_white']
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
    hasCatchFence: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTrackBeacon: {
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
      label: 'FIA Red-White Circuit Barrier',
      values: { colorway: 'fia_red_white', accentColor: '', tireRows: 3, hasCatchFence: true, hasTrackBeacon: true, nightMode: false }
    },
    compact_min: {
      label: 'Low Pit-Lane Tire Stack',
      values: { colorway: 'apex_yellow_black', accentColor: '', tireRows: 2, hasCatchFence: false, hasTrackBeacon: false, nightMode: false }
    },
    grand_max: {
      label: 'High-Speed 4-Tier Catch Wall',
      values: { colorway: 'fia_red_white', accentColor: '', tireRows: 4, hasCatchFence: true, hasTrackBeacon: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Endurance Marshal Wall',
      values: { colorway: 'gt_blue_white', accentColor: '#FF9E2C', tireRows: 3, hasCatchFence: false, hasTrackBeacon: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Apex Hazard 4-Tier Fence',
      values: { colorway: 'apex_yellow_black', accentColor: '#00E5FF', tireRows: 4, hasCatchFence: true, hasTrackBeacon: false, nightMode: false }
    }
  },
  relatedAssets: [
    'trackside_starting_gantry',
    'racing_pit_lane_board',
    'modular_jersey_barrier',
    'circuit_curb_rumble_strip'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fia_red_white', 'apex_yellow_black', 'gt_blue_white'], 'fia_red_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tireRows = clampInt(options.tireRows, 2, 4, 3);
  const hasCatchFence = options.hasCatchFence !== undefined ? Boolean(options.hasCatchFence) : true;
  const hasTrackBeacon = options.hasTrackBeacon !== undefined ? Boolean(options.hasTrackBeacon) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, tireRows, hasCatchFence, hasTrackBeacon, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    fia_red_white:     { tireA: '#C93B4B', tireB: '#EEF2F6', concrete: '#8A919C', steel: '#B4C0CC', iron: '#353C46', rubber: '#262A30', beacon: '#FF9E2C', bannerBg: '#1E2530', bannerAccent: '#C93B4B' },
    apex_yellow_black: { tireA: '#E5B429', tireB: '#2C313A', concrete: '#7D848F', steel: '#AEB9C4', iron: '#2D333C', rubber: '#22262C', beacon: '#FF9E2C', bannerBg: '#23272F', bannerAccent: '#E5B429' },
    gt_blue_white:     { tireA: '#2F6FD6', tireB: '#EEF4FA', concrete: '#858E9A', steel: '#B8C4D0', iron: '#323944', rubber: '#252930', beacon: '#00E5FF', bannerBg: '#192942', bannerAccent: '#2F6FD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.fia_red_white;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const plinthH = 0.14;
  const plinthD = 0.94;
  const tireH = 0.255;
  const rTireOuter = 0.324;
  const rTireInner = 0.166;
  const tireCenterZ = 0.088;
  const backWallD = 0.22;
  const backWallZ = -0.34;
  const backWallH = Math.max(0.78, tireRows * tireH + 0.06);
  const wallTopY = plinthH + backWallH;
  const fenceH = hasCatchFence ? 1.04 : 0;
  const totalH = wallTopY + fenceH + (hasTrackBeacon ? 0.28 : 0.06);

  const L = strictLayout({
    wallW: 2.0,
    plinthH,
    plinthD,
    tireRows,
    tireH,
    rTireOuter,
    rTireInner,
    tireCenterZ,
    backWallD,
    backWallZ,
    backWallH,
    wallTopY,
    fenceH,
    totalH,
    colSpanX: 0.658
  });

  const matConcrete = makeMat('mat_tw_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.totalH]
  });
  const matTireA = makeMat('mat_tw_tire_a', 'primary_surface', {
    color: pal.tireA, roughness: 0.62, metalness: 0.02,
    microTexture: true, microKind: 'rubber', aoYRange: [0, L.wallTopY]
  });
  const matTireB = makeMat('mat_tw_tire_b', 'secondary_trim', {
    color: pal.tireB, roughness: 0.64, metalness: 0.02,
    microTexture: true, microKind: 'rubber', aoYRange: [0, L.wallTopY]
  });
  const matRubber = makeMat('mat_tw_rubber_dark', 'secondary_trim', {
    color: pal.rubber, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_tw_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_tw_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matBeacon = makeMat('mat_tw_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matReflector = makeMat('mat_tw_reflector', 'emissive_core', {
    color: beaconHex, roughness: 0.18, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.15 : 0.06,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.06,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fia_red_white;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_tw_concrete) matByName.mat_tw_concrete.color.set(p.concrete);
    if (matByName.mat_tw_tire_a) matByName.mat_tw_tire_a.color.set(p.tireA);
    if (matByName.mat_tw_tire_b) matByName.mat_tw_tire_b.color.set(p.tireB);
    if (matByName.mat_tw_steel) matByName.mat_tw_steel.color.set(p.steel);
    if (matByName.mat_tw_iron) matByName.mat_tw_iron.color.set(p.iron);
    if (matByName.mat_tw_beacon) {
      matByName.mat_tw_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_tw_beacon, bHex, 0.28);
      setNightEmissive(matByName.mat_tw_beacon, bHex, 1.65);
    }
    if (matByName.mat_tw_reflector) {
      matByName.mat_tw_reflector.color.set(bHex);
      setDayEmissive(matByName.mat_tw_reflector, bHex, 0.06);
      setNightEmissive(matByName.mat_tw_reflector, bHex, 1.15);
    }
  });

  const smoothVal = roleProfile.smoothness || 2.5;

  // 1. Seamless 2.0m concrete base plinth + front curb strip
  const plinthGeo = makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.014, {
    segments: 1, smoothness: smoothVal, flatAxes: ['x']
  });
  const plinthMesh = markNamedPart(makeMesh('barrier_base_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const curbGeo = makeRoundedBox(L.wallW, 0.056, 0.082, 0.010, {
    segments: 1, smoothness: 2.4, flatAxes: ['x']
  });
  const curbMesh = markNamedPart(makeMesh('barrier_front_curb', curbGeo, matTireA));
  curbMesh.position.set(0, 0.042, L.plinthD * 0.5 - 0.028);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.032, 0.022, 0.005, 1, 2.6));
  for (const [si, sx] of [[-1, -0.66], [1, 0.66]]) {
    const stud = makeMesh(`curb_reflector_${si < 0 ? 'l' : 'r'}`, studGeo, matReflector, false);
    stud.position.set(sx, 0.052, L.plinthD * 0.5 + 0.012);
    animGroup.add(stud);
  }
  studGeo.dispose();

  // 2. Seamless 2.0m rear concrete backing wall + coping cap + back-3/4 buttresses & guardrail
  const backWallGeo = makeRoundedBox(L.wallW, L.backWallH, L.backWallD, 0.012, {
    segments: 1, smoothness: smoothVal, flatAxes: ['x']
  });
  const backWallMesh = markNamedPart(makeMesh('barrier_back_wall', backWallGeo, matConcrete));
  backWallMesh.position.set(0, L.plinthH + L.backWallH * 0.5, L.backWallZ);
  animGroup.add(backWallMesh);
  backWallGeo.dispose();

  const copingGeo = makeRoundedBox(L.wallW, 0.052, L.backWallD + 0.044, 0.010, {
    segments: 1, smoothness: 2.5, flatAxes: ['x']
  });
  const copingMesh = markNamedPart(makeMesh('barrier_wall_coping', copingGeo, matIron));
  copingMesh.position.set(0, L.wallTopY + 0.018, L.backWallZ);
  animGroup.add(copingMesh);
  copingGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, 0.14, 0.042, 0.008, {
    segments: 1, smoothness: 2.6, flatAxes: ['x']
  }));
  const backRail = markNamedPart(makeMesh('back_guardrail', railGeo, matSteel));
  backRail.position.set(0, L.plinthH + L.backWallH * 0.54, L.backWallZ - L.backWallD * 0.5 - 0.024);
  animGroup.add(backRail);
  railGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.backWallH * 0.78, 0.088, 0.012, 1, 2.6));
  const anchorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.024, 0.13, 0.006, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.026, 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const bx = sgn * 0.64;
    const buttress = makeMesh(`back_buttress_${tag}`, buttressGeo, matConcrete);
    buttress.position.set(bx, L.plinthH + L.backWallH * 0.39, L.backWallZ - L.backWallD * 0.5 - 0.036);
    animGroup.add(buttress);

    const plate = makeMesh(`back_anchor_plate_${tag}`, anchorPlateGeo, matSteel);
    plate.position.set(bx, L.plinthH + 0.012, L.backWallZ - L.backWallD * 0.5 - 0.042);
    animGroup.add(plate);

    for (const [bi, bOff] of [[1, -0.055], [2, 0.055]]) {
      const bolt = makeMesh(`back_anchor_bolt_${tag}_${bi}`, boltGeo, matIron);
      bolt.position.set(bx + bOff, L.plinthH + 0.026, L.backWallZ - L.backWallD * 0.5 - 0.068);
      animGroup.add(bolt);
    }
  }
  buttressGeo.dispose(); anchorPlateGeo.dispose(); boltGeo.dispose();

  const matRearStencil = makeCanvasDecal('mat_tw_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#303640';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B429';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF2F6';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SECTOR 04 · FIA', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.48, metalness: 0.06 });
  mountSurfaceDecal('back_sector_stencil', backWallMesh, matRearStencil, [0.58, 0.21], {
    face: '-z',
    offsetUV: [0, -0.04],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 3. Sculpted racing slick tire stacks (3 columns x tireRows) with internal steel tie-rod posts & clamps
  const rIn = L.rTireInner;
  const rOut = L.rTireOuter;
  const hHalf = L.tireH * 0.5;
  const tireProfile = [
    [rIn, -hHalf + 0.012],
    [rIn + 0.036, -hHalf],
    [rOut - 0.044, -hHalf],
    [rOut - 0.010, -hHalf + 0.024],
    [rOut, -hHalf * 0.42],
    [rOut, hHalf * 0.42],
    [rOut - 0.010, hHalf - 0.024],
    [rOut - 0.044, hHalf],
    [rIn + 0.036, hHalf],
    [rIn, hHalf - 0.012],
    [rIn - 0.008, 0],
    [rIn, -hHalf + 0.012]
  ];
  const tireGeo = makeLatheProfile(tireProfile, lodSeg(18, 12), null, 38);

  const postH = L.tireRows * L.tireH + 0.056;
  const rPost = 0.042;
  const postGeo = new THREE.CylinderGeometry(rPost, rPost, postH, lodSeg(10, 8));
  const capGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(rIn * 0.88, rIn * 0.94, 0.034, lodSeg(12, 8)));
  const nutGeo = new THREE.CylinderGeometry(0.056, 0.056, 0.028, 6);
  const rimCoreGeo = new THREE.CylinderGeometry(rIn + 0.010, rIn + 0.010, L.tireRows * L.tireH - 0.024, lodSeg(12, 8));

  const colXs = [-L.colSpanX, 0, L.colSpanX];
  for (let c = 0; c < colXs.length; c++) {
    const cx = colXs[c];
    const colMat = c % 2 === 0 ? matTireA : matTireB;
    const stackTopY = L.plinthH + L.tireRows * L.tireH;

    for (let r = 0; r < L.tireRows; r++) {
      const jitterX = (rand() - 0.5) * 0.008;
      const jitterZ = (rand() - 0.5) * 0.012;
      const tireY = L.plinthH + (r + 0.5) * L.tireH;
      const tireMesh = makeMesh(`tire_c${c + 1}_r${r + 1}`, tireGeo, colMat);
      tireMesh.position.set(cx + jitterX, tireY, L.tireCenterZ + jitterZ);
      tireMesh.rotation.y = rand() * Math.PI * 2;
      if (r === L.tireRows - 1 && c === 1) markNamedPart(tireMesh);
      animGroup.add(tireMesh);
    }

    const coreMesh = makeMesh(`tire_stack_core_${c + 1}`, rimCoreGeo, matRubber);
    coreMesh.position.set(cx, L.plinthH + L.tireRows * L.tireH * 0.5, L.tireCenterZ);
    animGroup.add(coreMesh);

    const postMesh = makeMesh(`tire_tie_post_${c + 1}`, postGeo, matIron);
    postMesh.position.set(cx, L.plinthH + postH * 0.5 - 0.018, L.tireCenterZ);
    animGroup.add(postMesh);

    const capMesh = makeMesh(`tire_clamp_cap_${c + 1}`, capGeo, matSteel);
    capMesh.position.set(cx, stackTopY + 0.014, L.tireCenterZ);
    animGroup.add(capMesh);

    const nutMesh = makeMesh(`tire_clamp_nut_${c + 1}`, nutGeo, matIron);
    nutMesh.position.set(cx, stackTopY + 0.042, L.tireCenterZ);
    animGroup.add(nutMesh);
  }
  tireGeo.dispose(); postGeo.dispose(); capGeo.dispose(); nutGeo.dispose(); rimCoreGeo.dispose();

  // Horizontal steel tie-brackets anchoring outer tire stacks into rear backing wall
  const strapY = L.plinthH + L.tireRows * L.tireH * 0.52;
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const bracket = makeStrutBetween(
      `tire_wall_tie_${tag}`,
      [sgn * L.colSpanX, strapY, L.tireCenterZ],
      [sgn * L.colSpanX, strapY, L.backWallZ],
      [0.024, 0.024],
      matSteel,
      { embed: 0.02, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(bracket);
  }

  // 4. Optional FIA galvanized catch fence + overhead debris deflector + sponsor fascia
  if (hasCatchFence) {
    const fenceBaseY = L.wallTopY;
    const fenceTopY = L.wallTopY + L.fenceH;
    const fenceZ = L.backWallZ;
    const postGeoF = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.fenceH + 0.04, 0.068, 0.008, 1, 2.6));

    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      const px = sgn * 0.82;
      const fPost = markNamedPart(makeMesh(`catch_fence_post_${tag}`, postGeoF, matSteel));
      fPost.position.set(px, fenceBaseY + L.fenceH * 0.5 - 0.01, fenceZ);
      animGroup.add(fPost);

      makeStrutBetween(
        `catch_fence_overhang_${tag}`,
        [px, fenceTopY - 0.04, fenceZ],
        [px, fenceTopY + 0.16, fenceZ + 0.24],
        [0.024, 0.020],
        matSteel,
        { embed: 0.02, radialSeg: 8, parent: animGroup }
      );
    }
    postGeoF.dispose();

    const cableGeo = makeRoundedBox(L.wallW, 0.024, 0.024, 0.004, {
      segments: 1, smoothness: 2.4, flatAxes: ['x']
    });
    for (let i = 0; i < 4; i++) {
      const cy = fenceBaseY + 0.18 + i * 0.24;
      const cable = makeMesh(`catch_fence_cable_${i + 1}`, cableGeo, matSteel);
      cable.position.set(0, cy, fenceZ + 0.036);
      animGroup.add(cable);
    }
    const topBar = makeMesh('catch_fence_top_bar', cableGeo, matSteel);
    topBar.position.set(0, fenceTopY + 0.15, fenceZ + 0.23);
    animGroup.add(topBar);
    cableGeo.dispose();

    const picketGeo = new THREE.CylinderGeometry(0.010, 0.010, L.fenceH - 0.06, 6);
    for (const [vi, vx] of [[1, -0.40], [2, 0.0], [3, 0.40]]) {
      const picket = makeMesh(`catch_fence_picket_${vi}`, picketGeo, matIron);
      picket.position.set(vx, fenceBaseY + L.fenceH * 0.5, fenceZ + 0.036);
      animGroup.add(picket);
    }
    picketGeo.dispose();

    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.84, 0.24, 0.036, 0.008, 1, 2.6));
    const sponsorBoard = markNamedPart(makeMesh('catch_fence_sponsor_board', boardGeo, matIron));
    sponsorBoard.position.set(0, fenceBaseY + 0.20, fenceZ + 0.062);
    animGroup.add(sponsorBoard);
    boardGeo.dispose();

    const matSponsorDecal = makeCanvasDecal('mat_tw_sponsor_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.bannerBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = pal.bannerAccent;
      ctx2d.fillRect(0, 0, w, 18);
      ctx2d.fillRect(0, h - 18, w, 18);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 44px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('APEX CIRCUIT · GP', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.08 });
    mountSurfaceDecal('sponsor_board_graphic', sponsorBoard, matSponsorDecal, [1.78, 0.20], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  // 5. Optional FIA trackside marshal LED warning beacon (asymmetric focal accent)
  if (hasTrackBeacon) {
    const bx = hasCatchFence ? 0.82 : 0.58;
    const by = hasCatchFence ? (L.wallTopY + L.fenceH * 0.68) : (L.wallTopY + 0.14);
    const bz = hasCatchFence ? (L.backWallZ + 0.072) : L.backWallZ;

    const mountPedestalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, hasCatchFence ? 0.068 : 0.14, 0.092, 0.008, 1, 2.6));
    const mountPedestal = makeMesh('marshal_beacon_mount', mountPedestalGeo, matIron);
    mountPedestal.position.set(bx, hasCatchFence ? by : (L.wallTopY + 0.058), hasCatchFence ? (L.backWallZ + 0.032) : bz);
    animGroup.add(mountPedestal);
    mountPedestalGeo.dispose();

    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.22, 0.11, 0.014, 1, 2.6));
    const housing = markNamedPart(makeMesh('marshal_beacon_housing', housingGeo, matIron));
    housing.position.set(bx, by, bz);
    animGroup.add(housing);
    housingGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19, 0.026, 0.095, 0.006, 1, 2.6));
    const hood = makeMesh('marshal_beacon_hood', hoodGeo, matSteel);
    hood.position.set(bx, by + 0.105, bz + 0.038);
    animGroup.add(hood);
    hoodGeo.dispose();

    const lensGeo = makeRoundedBox(0.132, 0.068, 0.022, 0.006, 1, 2.4);
    for (const [li, lyOff] of [[1, 0.044], [2, -0.044]]) {
      const lens = makeMesh(`marshal_beacon_lens_${li}`, lensGeo, matBeacon, false);
      lens.position.set(bx, by + lyOff, bz + 0.054);
      animGroup.add(lens);
    }
    lensGeo.dispose();
  }

  // 6. Standard 2m modular snap sockets + top stack socket + analytical collider
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('top_stack', animGroup, [0, L.wallTopY + 0.044, L.backWallZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_tire_wall_main',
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