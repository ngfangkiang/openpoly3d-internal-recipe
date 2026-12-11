// Asset: platform_litter_bin | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Transit platform dual/single-stream litter bin with hinged rain-hood, front service door & sorting signage
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'platform_litter_bin',
  name: 'Platform Litter Bin',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'transit_fixture', 'customizable_colorway'],
  sceneTags: ['platform', 'railway', 'metro', 'transit', 'litter_bin', 'recycling', 'signage', 'civic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside bin cavity above the removable inner liner for waste bags or hidden pickups',
    top_stack: 'Top crown of the hinged rain-hood for placing a coffee cup or folded newspaper',
    slot_1: 'Right-side bumper rail mount for a compact station notice or sanitizer dispenser'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_steel',
      options: ['metro_steel', 'eco_green', 'heritage_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    compartmentCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    hasTopSignAndTray: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Twin-Sort Bin',
      values: { colorway: 'metro_steel', accentColor: '', compartmentCount: 2, hasTopSignAndTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single Bin',
      values: { colorway: 'eco_green', accentColor: '', compartmentCount: 1, hasTopSignAndTray: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Concourse Jumbo Twin',
      values: { colorway: 'metro_steel', accentColor: '#2F6FD6', compartmentCount: 2, hasTopSignAndTray: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Platform Service',
      values: { colorway: 'heritage_navy', accentColor: '#00E5FF', compartmentCount: 2, hasTopSignAndTray: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Heritage Hooded Single',
      values: { colorway: 'heritage_navy', accentColor: '#FF9E2C', compartmentCount: 1, hasTopSignAndTray: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'platform_waiting_bench',
    'station_departure_board',
    'metro_ticket_kiosk',
    'platform_safety_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_steel', 'eco_green', 'heritage_navy'], 'metro_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const compartmentCount = clampInt(options.compartmentCount, 1, 2, 2);
  const hasTopSignAndTray = options.hasTopSignAndTray !== undefined ? Boolean(options.hasTopSignAndTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, compartmentCount, hasTopSignAndTray, openAmount, nightMode, scale: scaleVal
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
    metro_steel:   { body: '#525964', hood: '#B8C4D0', plinth: '#343A42', accent: '#2F6FD6', waste: '#FF9E2C', led: '#00E5FF' },
    eco_green:     { body: '#3B7A57', hood: '#CBD4DC', plinth: '#2F363C', accent: '#56A846', waste: '#E09F3E', led: '#56E39F' },
    heritage_navy: { body: '#2B3E5A', hood: '#A8B3BE', plinth: '#262C34', accent: '#D4A24C', waste: '#C93B4B', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_steel;
  const ledHex = resolveHex(accentColor, pal.led);
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const binW = (compartmentCount === 2 ? 0.78 : 0.46) * S;
  const binD = 0.44 * S;
  const plinthH = 0.085 * S;
  const bodyH = 0.72 * S;
  const wallT = 0.032 * S;
  const hoodH = 0.16 * S;
  const hoodArchH = 0.085 * S;
  const bodyBotY = plinthH;
  const bodyTopY = plinthH + bodyH;
  const headerBarH = 0.052 * S;
  const doorW = binW - wallT * 2 - 0.008 * S;
  const doorH = bodyH - wallT - headerBarH - 0.008 * S;
  const doorT = 0.024 * S;
  const signPostH = 0.16 * S;
  const signW = binW * 0.88;
  const signH = 0.165 * S;
  const signD = 0.036 * S;
  const smoothness = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, binW, binD, plinthH, bodyH, wallT, hoodH, hoodArchH,
    bodyBotY, bodyTopY, headerBarH, doorW, doorH, doorT,
    signPostH, signW, signH, signD, smoothness,
    compartmentCount, hasTopSignAndTray
  });

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.45,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matHood = makeMat('mat_bin_hood', 'secondary_trim', {
    color: pal.hood, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matPlinth = makeMat('mat_bin_plinth', 'metal_hardware', {
    color: pal.plinth, roughness: 0.56, metalness: 0.46, hdrMetalness: 0.72,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matLiner = makeMat('mat_bin_liner', 'metal_hardware', {
    color: '#8E99A6', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal'
  });
  const matAccent = makeMat('mat_bin_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.38, metalness: 0.12
  });
  const matWasteTrim = makeMat('mat_bin_waste_trim', 'secondary_trim', {
    color: pal.waste, roughness: 0.40, metalness: 0.10
  });
  const matLed = makeMat('mat_bin_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.15,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_steel;
    const lHex = rHex(applied.accentColor, p.led);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_hood) matByName.mat_bin_hood.color.set(p.hood);
    if (matByName.mat_bin_plinth) matByName.mat_bin_plinth.color.set(p.plinth);
    if (matByName.mat_bin_accent) matByName.mat_bin_accent.color.set(aHex);
    if (matByName.mat_bin_waste_trim) matByName.mat_bin_waste_trim.color.set(p.waste);
    if (matByName.mat_bin_led) {
      matByName.mat_bin_led.color.set(lHex);
      setDayEmissive(matByName.mat_bin_led, lHex, 0.15);
      setNightEmissive(matByName.mat_bin_led, lHex, 1.35);
    }
  });

  // 1. Anchored Cast-Iron Plinth & Floor Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW + 0.042 * S, L.plinthH, L.binD + 0.042 * S, 0.014 * S, 2, L.smoothness, 0.94));
  const plinthMesh = markNamedPart(makeMesh('bin_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const kickGeo = makeRoundedBox(L.binW + 0.022 * S, 0.026 * S, L.binD + 0.022 * S, 0.008 * S, 1, 2.2);
  const kickMesh = makeMesh('bin_kick_bumper', kickGeo, matRubber);
  kickMesh.position.set(0, L.plinthH + 0.013 * S, 0);
  animGroup.add(kickMesh);
  kickGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.068 * S, 0.008 * S, 1, 2.6));
  const rBolt = 0.013 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.binW * 0.5 + 0.012 * S);
      const fz = sz * (L.binD * 0.5 + 0.012 * S);
      const flange = makeMesh(`anchor_flange_${tag}`, flangeGeo, matPlinth);
      flange.position.set(fx, 0.011 * S, fz);
      animGroup.add(flange);

      const bolt = makeMesh(`anchor_bolt_${tag}`, boltGeo, matHood);
      bolt.position.set(fx + sx * 0.008 * S, 0.026 * S, fz + sz * 0.008 * S);
      animGroup.add(bolt);
    }
  }
  flangeGeo.dispose();
  boltGeo.dispose();

  // 2. Hollow 4-Wall Cabinet Shell (Zero Z-Fighting, aoOccluder = false for clean open interior)
  const deckGeo = makeRoundedBox(L.binW - 0.004 * S, L.wallT, L.binD - 0.004 * S, 0.006 * S, 1, 2.4);
  const deckMesh = makeMesh('bin_floor_deck', deckGeo, matPlinth);
  deckMesh.position.set(0, L.bodyBotY + L.wallT * 0.5, 0);
  deckMesh.userData.aoOccluder = false;
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const sideWallH = L.bodyH - L.wallT;
  const sideWallY = L.bodyBotY + L.wallT + sideWallH * 0.5;
  const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, sideWallH, L.binD, 0.009 * S, 2, L.smoothness));
  const leftWall = markNamedPart(makeMesh('bin_wall_l', sideWallGeo, matBody));
  leftWall.position.set(L.binW * 0.5 - L.wallT * 0.5, sideWallY, 0);
  leftWall.userData.aoOccluder = false;
  animGroup.add(leftWall);

  const rightWall = markNamedPart(makeMesh('bin_wall_r', sideWallGeo, matBody));
  rightWall.position.set(-L.binW * 0.5 + L.wallT * 0.5, sideWallY, 0);
  rightWall.userData.aoOccluder = false;
  animGroup.add(rightWall);
  sideWallGeo.dispose();

  const innerW = L.binW - L.wallT * 2;
  const backWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW, sideWallH, L.wallT, 0.008 * S, 2, L.smoothness));
  const backWall = markNamedPart(makeMesh('bin_wall_back', backWallGeo, matBody));
  backWall.position.set(0, sideWallY, -L.binD * 0.5 + L.wallT * 0.5);
  backWall.userData.aoOccluder = false;
  animGroup.add(backWall);
  backWallGeo.dispose();

  const topBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW, L.headerBarH, L.wallT, 0.008 * S, 1, 2.4));
  const topBar = makeMesh('bin_front_lintel', topBarGeo, matPlinth);
  topBar.position.set(0, L.bodyTopY - L.headerBarH * 0.5, L.binD * 0.5 - L.wallT * 0.5);
  topBar.userData.aoOccluder = false;
  animGroup.add(topBar);
  topBarGeo.dispose();

  // Rear Service Detail (Back-3/4 Polish): Vent Louver Panel + Serial Plate Decal
  const rearVentGeo = makeRecessedPanel(L.binW * 0.62, 0.16 * S, 0.018 * S, 0.018 * S, 0.010 * S, 0.005 * S, { face: '-z' });
  const rearVent = makeMesh('bin_rear_vent', rearVentGeo, matPlinth);
  rearVent.position.set(0, L.bodyBotY + L.bodyH * 0.68, -L.binD * 0.5 - 0.004 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(L.binW * 0.52, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  for (let li = 0; li < 4; li++) {
    const slat = makeMesh(`bin_rear_louver_${li + 1}`, louverGeo, matHood);
    slat.position.set(0, L.bodyBotY + L.bodyH * 0.68 + (li - 1.5) * 0.028 * S, -L.binD * 0.5 - 0.009 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const matBackPlate = makeCanvasDecal('mat_bin_back_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRANSIT AUTH · PLB-04', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SERVICE ACCESS: FRONT', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('bin_back_service_plate', backWall, matBackPlate, [0.24 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, -0.14 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Side Bumper Rails (Left +X and Right -X)
  const rRail = 0.011 * S;
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const xOuter = sx * (L.binW * 0.5 + 0.024 * S);
    const xWall = sx * (L.binW * 0.5 - 0.006 * S);
    const yRail = L.bodyBotY + L.bodyH * 0.56;
    const railZSpan = L.binD * 0.34;
    makeStrutBetween(`side_rail_bar_${sideTag}`, [xOuter, yRail, -railZSpan], [xOuter, yRail, railZSpan], rRail, matHood, { embed: 0.006 * S, parent: animGroup });
    makeStrutBetween(`side_rail_post_f_${sideTag}`, [xWall, yRail, railZSpan], [xOuter, yRail, railZSpan], rRail * 0.9, matPlinth, { embed: 0.010 * S, parent: animGroup });
    makeStrutBetween(`side_rail_post_b_${sideTag}`, [xWall, yRail, -railZSpan], [xOuter, yRail, -railZSpan], rRail * 0.9, matPlinth, { embed: 0.010 * S, parent: animGroup });
  }

  // 3. Center Divider & Galvanized Removable Inner Liner(s)
  if (L.compartmentCount === 2) {
    const divGeo = makeRoundedBox(0.022 * S, sideWallH - 0.02 * S, L.binD - L.wallT * 2 - 0.02 * S, 0.005 * S, 1, 2.2);
    const divMesh = markNamedPart(makeMesh('bin_center_divider', divGeo, matPlinth));
    divMesh.position.set(0, sideWallY, -0.006 * S);
    divMesh.userData.aoOccluder = false;
    animGroup.add(divMesh);
    divGeo.dispose();
  }

  const bayW = L.compartmentCount === 2 ? (innerW - 0.022 * S) * 0.5 : innerW;
  const linerW = bayW - 0.036 * S;
  const linerH = sideWallH - 0.085 * S;
  const linerD = L.binD - L.wallT * 2 - 0.056 * S;
  const linerGeo = makeRecessedPanel(linerW, linerH, linerD, 0.016 * S, linerH * 0.78, 0.008 * S, { upAxis: '+y' });
  const bagCuffGeo = makeRecessedPanel(linerW + 0.012 * S, 0.048 * S, linerD + 0.012 * S, 0.020 * S, 0.042 * S, 0.008 * S, { upAxis: '+y' });

  for (let bi = 0; bi < L.compartmentCount; bi++) {
    const bx = L.compartmentCount === 2 ? (bi === 0 ? -bayW * 0.5 - 0.011 * S : bayW * 0.5 + 0.011 * S) : 0;
    const linerMesh = markNamedPart(makeMesh(`inner_liner_${bi + 1}`, linerGeo, matLiner));
    linerMesh.position.set(bx, L.bodyBotY + L.wallT + linerH * 0.5, -0.006 * S);
    linerMesh.userData.aoOccluder = false;
    animGroup.add(linerMesh);

    const bagCuff = makeMesh(`liner_bag_cuff_${bi + 1}`, bagCuffGeo, matRubber);
    bagCuff.position.set(bx, L.bodyBotY + L.wallT + linerH - 0.012 * S, -0.006 * S);
    animGroup.add(bagCuff);
  }
  linerGeo.dispose();
  bagCuffGeo.dispose();

  // 4. Front Hinged Service Door (door_l_pivot at -X front edge, opens outward via -Y rotation)
  const doorPivotX = -L.binW * 0.5 + L.wallT + 0.004 * S;
  const doorPivotY = L.bodyBotY + L.wallT + 0.004 * S + L.doorH * 0.5;
  const doorPivotZ = L.binD * 0.5 - 0.004 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorPivotX, doorPivotY, doorPivotZ], {
    role: 'service_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorT, 0.010 * S, 2, L.smoothness));
  const doorPanel = markNamedPart(makeMesh('bin_service_door', doorPanelGeo, matBody));
  doorPanel.position.set(L.doorW * 0.5, 0, -L.doorT * 0.5);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  // Recessed front trim frame on service door
  const doorBezelGeo = makeRecessedPanel(L.doorW - 0.052 * S, L.doorH - 0.056 * S, 0.016 * S, 0.018 * S, 0.009 * S, 0.005 * S, { face: '+z' });
  const doorBezel = makeMesh('door_front_bezel', doorBezelGeo, matPlinth);
  doorBezel.position.set(L.doorW * 0.5, 0, 0.004 * S);
  doorOffset.add(doorBezel);
  doorBezelGeo.dispose();

  // Front Door Key-Lock Cylinder + Recessed Latch + Night Status Ring
  const rLock = 0.018 * S;
  const lockHousing = makeMesh('door_lock_housing', new THREE.CylinderGeometry(rLock, rLock * 1.08, 0.016 * S, 12), matHood);
  lockHousing.rotation.x = Math.PI * 0.5;
  lockHousing.position.set(L.doorW - 0.052 * S, L.doorH * 0.34, 0.008 * S);
  doorOffset.add(lockHousing);

  const statusRing = makeMesh('door_status_led_ring', new THREE.TorusGeometry(rLock * 1.15, 0.0042 * S, 8, 16), matLed, false);
  statusRing.position.set(L.doorW - 0.052 * S, L.doorH * 0.34, 0.013 * S);
  doorOffset.add(statusRing);

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.088 * S, 0.022 * S, 0.006 * S, 1, 2.4));
  const latchMesh = makeMesh('door_latch_handle', latchGeo, matHood);
  latchMesh.position.set(L.doorW - 0.052 * S, L.doorH * 0.14, 0.014 * S);
  doorOffset.add(latchMesh);
  latchGeo.dispose();

  // Barrel hinge knuckles along -X door edge
  const rHinge = 0.011 * S;
  const knuckleGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.052 * S, 10);
  for (const [hi, hy] of [-L.doorH * 0.32, L.doorH * 0.32].entries()) {
    const knuckle = makeMesh(`door_hinge_knuckle_${hi + 1}`, knuckleGeo, matHood);
    knuckle.position.set(0, hy, 0.004 * S);
    doorOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // Sorting Pictogram Decals on Service Door Front
  const matDecalWaste = makeCanvasDecal('mat_decal_waste', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(0, 0, w, 54);
    ctx2d.strokeStyle = '#EEF5FB';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GENERAL WASTE', w * 0.5, 30, w - 28);
    // Stylized litter-drop pictogram
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.36, h * 0.42, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillRect(w * 0.30, h * 0.50, 26, 54);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(w * 0.54, h * 0.54, 52, 66);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.64, h * 0.44, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.08 });

  const matDecalRecycle = makeCanvasDecal('mat_decal_recycle', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F3A52';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(0, 0, w, 54);
    ctx2d.strokeStyle = '#EEF5FB';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RECYCLABLES', w * 0.5, 30, w - 28);
    // Triangular recycling emblem
    ctx2d.strokeStyle = '#56E39F';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.36);
    ctx2d.lineTo(w * 0.72, h * 0.74);
    ctx2d.lineTo(w * 0.28, h * 0.74);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('BOTTLES · CANS', w * 0.5, h * 0.87, w - 28);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.08 });

  if (L.compartmentCount === 2) {
    mountSurfaceDecal('door_decal_waste', doorPanel, matDecalWaste, [0.24 * S, 0.24 * S], {
      face: '+z',
      offsetUV: [-L.doorW * 0.22, -0.02 * S],
      surfaceOffset: 0.005 * S,
      parent: doorOffset
    });
    mountSurfaceDecal('door_decal_recycle', doorPanel, matDecalRecycle, [0.24 * S, 0.24 * S], {
      face: '+z',
      offsetUV: [L.doorW * 0.22, -0.02 * S],
      surfaceOffset: 0.005 * S,
      parent: doorOffset
    });
  } else {
    mountSurfaceDecal('door_decal_waste_single', doorPanel, matDecalWaste, [0.25 * S, 0.25 * S], {
      face: '+z',
      offsetUV: [0, -0.02 * S],
      surfaceOffset: 0.005 * S,
      parent: doorOffset
    });
  }

  // 5. Upper Hinged Rain-Hood Canopy (lid_pivot at upper-rear rim Z <= baseCenter.z, opens -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.bodyTopY, -L.binD * 0.5], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount * 0.55
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.82, 0, 0] });

  const hoodGeo = makeVaultedChestBox(L.binW + 0.016 * S, L.binW + 0.024 * S, L.hoodH, L.binD + 0.016 * S, L.binD + 0.024 * S, L.hoodArchH, {
    hollow: true, wallThickness: 0.028 * S
  });
  const hoodMesh = markNamedPart(makeMesh('bin_rain_hood', hoodGeo, matHood));
  hoodMesh.position.set(0, L.hoodH * 0.5, L.binD * 0.5);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  // Rear lid hinge knuckles bridging back wall & hood
  const lidKnuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.068 * S, 10);
  for (const [ki, kx] of [-L.binW * 0.30, L.binW * 0.30].entries()) {
    const lk = makeMesh(`lid_hinge_knuckle_${ki + 1}`, lidKnuckleGeo, matPlinth);
    lk.rotation.z = Math.PI * 0.5;
    lk.position.set(kx, 0, -0.008 * S);
    lidOffset.add(lk);
  }
  lidKnuckleGeo.dispose();

  // Front Deposit Chute Bezel(s) + Push Flaps + Color-Coded Collar Strips
  const chuteW = L.compartmentCount === 2 ? L.binW * 0.38 : L.binW * 0.64;
  const chuteH = L.hoodH * 0.68;
  const chuteBezelGeo = makeRecessedPanel(chuteW, chuteH, 0.032 * S, 0.018 * S, 0.022 * S, 0.006 * S, { face: '+z' });
  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(chuteW - 0.044 * S, chuteH - 0.040 * S, 0.012 * S, 0.004 * S, 1, 2.2));
  const collarStripGeo = makeRoundedBox(chuteW + 0.008 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.2);

  for (let ci = 0; ci < L.compartmentCount; ci++) {
    const cx = L.compartmentCount === 2 ? (ci === 0 ? -L.binW * 0.23 : L.binW * 0.23) : 0;
    const stripMat = ci === 0 ? matWasteTrim : matAccent;

    const bezel = markNamedPart(makeMesh(`chute_bezel_${ci + 1}`, chuteBezelGeo, matPlinth));
    bezel.position.set(cx, L.hoodH * 0.52, L.binD + 0.004 * S);
    lidOffset.add(bezel);

    const flap = makeMesh(`chute_push_flap_${ci + 1}`, flapGeo, matHood);
    flap.position.set(cx, L.hoodH * 0.52, L.binD - 0.002 * S);
    flap.rotation.x = 0.22;
    lidOffset.add(flap);

    const strip = makeMesh(`chute_color_strip_${ci + 1}`, collarStripGeo, stripMat);
    strip.position.set(cx, L.hoodH + 0.006 * S, L.binD + 0.006 * S);
    lidOffset.add(strip);
  }
  chuteBezelGeo.dispose();
  flapGeo.dispose();
  collarStripGeo.dispose();

  // 6. Optional Top Ashtray Dish & Illuminated Transit Sorting Header (Structure Toggle)
  const hoodCrownY = L.hoodH + L.hoodArchH;
  if (L.hasTopSignAndTray) {
    // Watertight Lathe Ashtray Bowl + Snuff Grid on Top-Right Crown
    const trayProfile = [
      [0, 0],
      [0.056 * S, 0],
      [0.068 * S, 0.018 * S],
      [0.064 * S, 0.030 * S],
      [0.052 * S, 0.030 * S],
      [0.048 * S, 0.014 * S],
      [0, 0.014 * S]
    ];
    const trayGeo = makeLatheProfile(trayProfile, 18);
    const trayMesh = markNamedPart(makeMesh('top_ashtray_dish', trayGeo, matHood));
    trayMesh.position.set(L.binW * 0.26, hoodCrownY - 0.012 * S, L.binD * 0.64);
    lidOffset.add(trayMesh);
    trayGeo.dispose();

    const gridGeo = makeRoundedBox(0.072 * S, 0.008 * S, 0.032 * S, 0.003 * S, 1, 2.2);
    const snuffGrid = makeMesh('top_ashtray_grid', gridGeo, matPlinth);
    snuffGrid.position.set(L.binW * 0.26, hoodCrownY + 0.012 * S, L.binD * 0.64);
    lidOffset.add(snuffGrid);
    gridGeo.dispose();

    // Twin Tubular Support Posts & Sorting Header Signboard
    const rPost = 0.013 * S;
    const postX = L.signW * 0.34;
    const signZ = L.binD * 0.34;
    const signBotY = hoodCrownY + L.signPostH - 0.02 * S;
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `sign_post_${sx > 0 ? 'l' : 'r'}`,
        [sx * postX, hoodCrownY - 0.018 * S, signZ],
        [sx * postX, signBotY + 0.018 * S, signZ],
        rPost,
        matPlinth,
        { embed: 0.012 * S, parent: lidOffset }
      );
    }

    const signFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.012 * S, 2, L.smoothness));
    const signFrame = markNamedPart(makeMesh('top_sorting_signboard', signFrameGeo, matPlinth));
    signFrame.position.set(0, signBotY + L.signH * 0.5, signZ);
    lidOffset.add(signFrame);
    signFrameGeo.dispose();

    // Localized Night Wayfinding LED Bar along Signboard Lower Rim
    const ledBarGeo = makeRoundedBox(L.signW - 0.048 * S, 0.014 * S, L.signD + 0.008 * S, 0.004 * S, 1, 2.0);
    const ledBar = markNamedPart(makeMesh('sign_led_strip', ledBarGeo, matLed, false));
    ledBar.position.set(0, signBotY + 0.010 * S, signZ);
    lidOffset.add(ledBar);
    ledBarGeo.dispose();

    const matHeaderDecal = makeCanvasDecal('mat_header_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1B222C';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.fillRect(0, 0, w * 0.5, 18);
      ctx2d.fillStyle = '#2F6FD6';
      ctx2d.fillRect(w * 0.5, 0, w * 0.5, 18);
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PLATFORM SORTING', w * 0.5, h * 0.44, w - 36);
      ctx2d.fillStyle = '#8FD3F4';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('WASTE  ·  RECYCLE  ·  KEEP CLEAN', w * 0.5, h * 0.78, w - 36);
    }, { width: 512, height: 128, roughness: 0.30, metalness: 0.12 });

    mountSurfaceDecal('sign_decal_front', signFrame, matHeaderDecal, [L.signW - 0.036 * S, L.signH - 0.038 * S], {
      face: '+z',
      offsetUV: [0, 0.004 * S],
      surfaceOffset: 0.0045 * S,
      parent: lidOffset
    });
    mountSurfaceDecal('sign_decal_back', signFrame, matHeaderDecal, [L.signW - 0.036 * S, L.signH - 0.038 * S], {
      face: '-z',
      offsetUV: [0, 0.004 * S],
      surfaceOffset: 0.0045 * S,
      parent: lidOffset
    });
  }

  // 7. Standard Hardware Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.bodyBotY + L.wallT + linerH * 0.75, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, hoodCrownY + 0.005 * S, L.binD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.binW * 0.5 + 0.026 * S, L.bodyBotY + L.bodyH * 0.56, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_platform_bin_body',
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