// Asset: paint_roller_tray | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted deep-well workshop paint roller tray with ribbed ramp, glossy paint pool, ladder legs, optional resting roller, and clip-on LED work light.
export const meta = {
  id: 'paint_roller_tray',
  name: 'Paint Roller Tray',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['workshop', 'painting', 'diy', 'crafting', 'tool', 'renovation', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Deep front paint reservoir well for dipping rollers or brushes',
    top_stack: 'Upper ribbed rolling ramp for resting paint rollers or small workshop tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'workshop_blue',
      options: ['workshop_blue', 'industrial_steel', 'artisan_terracotta']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.02
    },
    hasRoller: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    ribCount: {
      type: 'integer',
      group: 'structure',
      default: 7,
      min: 4,
      max: 10,
      step: 1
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Workshop Blue Roller Kit',
      values: { colorway: 'workshop_blue', accentColor: '', trayWidth: 0.38, hasRoller: true, ribCount: 7, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Galvanized Tray',
      values: { colorway: 'industrial_steel', accentColor: '#FF9E2C', trayWidth: 0.30, hasRoller: false, ribCount: 4, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Pro-Coat Studio Tray',
      values: { colorway: 'artisan_terracotta', accentColor: '#3B8C5A', trayWidth: 0.48, hasRoller: true, ribCount: 10, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Shift LED Tray',
      values: { colorway: 'industrial_steel', accentColor: '#00E5FF', trayWidth: 0.40, hasRoller: true, ribCount: 8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Terracotta Tray',
      values: { colorway: 'artisan_terracotta', accentColor: '#E84A5F', trayWidth: 0.44, hasRoller: false, ribCount: 6, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'paint_bucket_gallon',
    'wooden_step_ladder',
    'angled_trim_paintbrush',
    'painter_masking_tape_roll'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['workshop_blue', 'industrial_steel', 'artisan_terracotta'], 'workshop_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.30, 0.48, 0.38);
  const hasRoller = options.hasRoller !== undefined ? Boolean(options.hasRoller) : true;
  const ribCount = clampInt(options.ribCount, 4, 10, 7);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, hasRoller, ribCount, nightMode, scale: scaleVal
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
    workshop_blue:      { body: '#2F6FD6', rim: '#1F4FA3', rubber: '#333942', steel: '#B8C4D0', handle: '#D9534F', paint: '#FFCA3A', led: '#00E5FF' },
    industrial_steel:   { body: '#8D99A6', rim: '#697482', rubber: '#2C313A', steel: '#C8D2DC', handle: '#E69F2C', paint: '#2FB380', led: '#FF9E2C' },
    artisan_terracotta: { body: '#C46849', rim: '#9C4B32', rubber: '#3D3530', steel: '#B6BFC8', handle: '#3B6E5C', paint: '#FFF3D6', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.workshop_blue;
  const paintHex = resolveHex(accentColor, pal.paint);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const trayW = trayWidth * S;
  const trayD = 0.52 * S;
  const trayH = 0.115 * S;
  const halfW = trayW * 0.5;
  const halfD = trayD * 0.5;
  const wallT = 0.018 * S;
  const lipW = 0.022 * S;
  const footH = 0.014 * S;
  const wellFloorY = footH + 0.008 * S;
  const wellBackZ = 0.02 * S;
  const rampRearZ = -halfD + wallT * 0.5;
  const rampTopY = trayH - 0.022 * S;
  const rampRun = wellBackZ - rampRearZ;
  const rampRise = rampTopY - wellFloorY;
  const rampLen = Math.hypot(rampRun, rampRise);
  const rampAng = Math.atan2(rampRise, rampRun);
  const rampMidZ = (wellBackZ + rampRearZ) * 0.5;
  const rampMidY = (wellFloorY + rampTopY) * 0.5;
  const paintY = wellFloorY + 0.044 * S;
  const rSleeve = 0.032 * S;
  const rollerLen = Math.min(trayW - wallT * 3.8, 0.24 * S);
  const rollerZ = rampMidZ + 0.014 * S;
  const rollerSurfaceY = wellFloorY + 0.014 * S + ((wellBackZ - rollerZ) / rampRun) * rampRise;
  const rollerY = rollerSurfaceY + rSleeve - 0.002 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, trayW, trayD, trayH, halfW, halfD, wallT, lipW, footH,
    wellFloorY, wellBackZ, rampRearZ, rampTopY, rampRun, rampRise, rampLen, rampAng,
    rampMidZ, rampMidY, paintY, rSleeve, rollerLen, rollerZ, rollerY, smoothness
  });

  const isSteel = colorway === 'industrial_steel';
  const matBody = makeMat('mat_tray_body', 'primary_surface', {
    color: pal.body,
    roughness: isSteel ? 0.34 : 0.44,
    metalness: isSteel ? 0.48 : 0.06,
    hdrMetalness: isSteel ? 0.82 : 0.08,
    weathering: roleProfile.weatheringPreset
  });
  const matRim = makeMat('mat_tray_rim', 'secondary_trim', {
    color: pal.rim,
    roughness: isSteel ? 0.30 : 0.40,
    metalness: isSteel ? 0.52 : 0.08,
    hdrMetalness: isSteel ? 0.85 : 0.10
  });
  const matRubber = makeMat('mat_tray_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_roller_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matHandle = makeMat('mat_roller_handle', 'primary_surface', {
    color: pal.handle,
    roughness: 0.46,
    metalness: 0.04
  });
  const matPaint = makeMat('mat_paint_liquid', 'secondary_trim', {
    color: paintHex,
    roughness: 0.12,
    metalness: 0.05,
    clearcoat: 0.85,
    clearcoatRoughness: 0.10
  });
  const matNap = makeMat('mat_roller_nap', 'cloth_accent', {
    color: paintHex,
    roughness: 0.88,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_led_lens', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.workshop_blue;
    const steelMode = applied.colorway === 'industrial_steel';
    const pHex = rHex(applied.accentColor, p.paint);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_tray_body) {
      matByName.mat_tray_body.color.set(p.body);
      setBasePbr(matByName.mat_tray_body, { roughness: steelMode ? 0.34 : 0.44, metalness: steelMode ? 0.48 : 0.06, hdrMetalness: steelMode ? 0.82 : 0.08 });
    }
    if (matByName.mat_tray_rim) {
      matByName.mat_tray_rim.color.set(p.rim);
      setBasePbr(matByName.mat_tray_rim, { roughness: steelMode ? 0.30 : 0.40, metalness: steelMode ? 0.52 : 0.08, hdrMetalness: steelMode ? 0.85 : 0.10 });
    }
    if (matByName.mat_tray_rubber) matByName.mat_tray_rubber.color.set(p.rubber);
    if (matByName.mat_roller_steel) matByName.mat_roller_steel.color.set(p.steel);
    if (matByName.mat_roller_handle) matByName.mat_roller_handle.color.set(p.handle);
    if (matByName.mat_paint_liquid) matByName.mat_paint_liquid.color.set(pHex);
    if (matByName.mat_roller_nap) matByName.mat_roller_nap.color.set(pHex);
    if (matByName.mat_led_lens) {
      matByName.mat_led_lens.color.set(lHex);
      setDayEmissive(matByName.mat_led_lens, lHex, 0.12);
      setNightEmissive(matByName.mat_led_lens, lHex, 1.45);
    }
  });

  // 1. Primary Tray Shell (Side Walls, Front/Rear Walls, Well Floor, Sloped Ramp, Beveled Rim)
  const sideWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-L.halfD, L.rampTopY - 0.012 * S],
      [L.wellBackZ, L.wellFloorY - 0.008 * S],
      [L.halfD, L.wellFloorY - 0.008 * S],
      [L.halfD, L.trayH],
      [-L.halfD, L.trayH]
    ],
    L.wallT,
    0.004 * S,
    { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const wall = markNamedPart(makeMesh(`tray_wall_${sideTag}`, sideWallGeo, matBody));
    wall.position.set(sx * (L.halfW - L.wallT * 0.5), 0, 0);
    animGroup.add(wall);
  }
  sideWallGeo.dispose();

  const frontWallH = L.trayH - L.wellFloorY + 0.008 * S;
  const frontWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW - L.wallT * 1.3, frontWallH, L.wallT, 0.005 * S, 2, L.smoothness));
  const frontWall = markNamedPart(makeMesh('tray_wall_front', frontWallGeo, matBody));
  frontWall.position.set(0, L.wellFloorY - 0.004 * S + frontWallH * 0.5, L.halfD - L.wallT * 0.5);
  animGroup.add(frontWall);
  frontWallGeo.dispose();

  const rearWallH = L.trayH - L.rampTopY + 0.020 * S;
  const rearWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW - L.wallT * 1.3, rearWallH, L.wallT, 0.005 * S, 2, L.smoothness));
  const rearWall = markNamedPart(makeMesh('tray_wall_rear', rearWallGeo, matBody));
  rearWall.position.set(0, L.rampTopY - 0.010 * S + rearWallH * 0.5, -L.halfD + L.wallT * 0.5);
  animGroup.add(rearWall);
  rearWallGeo.dispose();

  const wellLenZ = L.halfD - L.wellBackZ;
  const wellFloorGeo = makeRoundedBox(L.trayW - L.wallT * 1.2, 0.016 * S, wellLenZ, 0.004 * S, 2, L.smoothness);
  const wellFloor = markNamedPart(makeMesh('tray_well_floor', wellFloorGeo, matBody));
  wellFloor.position.set(0, L.wellFloorY, L.wellBackZ + wellLenZ * 0.5);
  animGroup.add(wellFloor);
  wellFloorGeo.dispose();

  const rampGroup = makeGroup('tray_ramp_group');
  rampGroup.position.set(0, L.rampMidY, L.rampMidZ);
  rampGroup.rotation.x = L.rampAng;
  animGroup.add(rampGroup);

  const rampDeckGeo = makeRoundedBox(L.trayW - L.wallT * 1.25, 0.016 * S, L.rampLen + 0.012 * S, 0.004 * S, 2, L.smoothness);
  const rampDeck = markNamedPart(makeMesh('tray_ramp_deck', rampDeckGeo, matBody));
  rampGroup.add(rampDeck);
  rampDeckGeo.dispose();

  const ribW = L.trayW - L.wallT * 2.8;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribW, 0.010 * S, 0.011 * S, 0.003 * S, 1, 2.4));
  const ribSpan = L.rampLen * 0.78;
  for (let i = 0; i < ribCount; i++) {
    const t = ribCount > 1 ? i / (ribCount - 1) - 0.5 : 0;
    const rib = makeMesh(`tray_ramp_rib_${i + 1}`, ribGeo, matRim);
    rib.position.set(0, 0.008 * S, t * ribSpan);
    rampGroup.add(rib);
  }
  ribGeo.dispose();

  const outerRim = [
    [-L.halfW - L.lipW, -L.halfD - L.lipW],
    [L.halfW + L.lipW, -L.halfD - L.lipW],
    [L.halfW + L.lipW, L.halfD + L.lipW],
    [-L.halfW - L.lipW, L.halfD + L.lipW]
  ];
  const innerRim = [
    [-L.halfW + L.wallT * 0.65, -L.halfD + L.wallT * 0.65],
    [L.halfW - L.wallT * 0.65, -L.halfD + L.wallT * 0.65],
    [L.halfW - L.wallT * 0.65, L.halfD - L.wallT * 0.65],
    [-L.halfW + L.wallT * 0.65, L.halfD - L.wallT * 0.65]
  ];
  const topRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerRim, 0.015 * S, 0.0045 * S, {
    axis: 'y',
    cornerRadius: 0.014 * S,
    bevelSegments: 2,
    holes: [innerRim]
  }));
  const topRim = markNamedPart(makeMesh('tray_top_rim', topRimGeo, matRim));
  topRim.position.set(0, L.trayH + 0.004 * S, 0);
  animGroup.add(topRim);
  topRimGeo.dispose();

  // 2. Support Legs, Ladder Brace, Front Feet, Side Grips & Pour Spout
  const rearLegH = L.rampTopY - 0.004 * S;
  const rearLegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, rearLegH, 0.044 * S, 0.007 * S, 2, L.smoothness, 0.88));
  const footPadGeo = makeRoundedBox(0.048 * S, L.footH + 0.006 * S, 0.048 * S, 0.006 * S, 1, 2.3);
  const sideGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, 0.115 * S, 0.005 * S, 2, 2.3));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const leg = markNamedPart(makeMesh(`tray_leg_${sideTag}`, rearLegGeo, matBody));
    leg.position.set(sx * (L.halfW - 0.036 * S), rearLegH * 0.5, -L.halfD + 0.042 * S);
    animGroup.add(leg);

    const fPad = makeMesh(`tray_foot_f_${sideTag}`, footPadGeo, matRubber);
    fPad.position.set(sx * (L.halfW - 0.044 * S), (L.footH + 0.006 * S) * 0.5, L.halfD - 0.046 * S);
    animGroup.add(fPad);

    const grip = makeMesh(`tray_grip_${sideTag}`, sideGripGeo, matRubber);
    grip.position.set(sx * (L.halfW + L.lipW + 0.004 * S), L.trayH + 0.004 * S, -0.02 * S);
    animGroup.add(grip);
  }
  rearLegGeo.dispose();
  footPadGeo.dispose();
  sideGripGeo.dispose();

  makeStrutBetween(
    'tray_leg_brace',
    [-(L.halfW - 0.036 * S), rearLegH * 0.36, -L.halfD + 0.042 * S],
    [L.halfW - 0.036 * S, rearLegH * 0.36, -L.halfD + 0.042 * S],
    0.010 * S,
    matRim,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );

  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.030 * S, 0], [0.030 * S, 0], [0.014 * S, 0.032 * S], [-0.014 * S, 0.032 * S]],
    0.012 * S,
    0.003 * S,
    { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const spout = markNamedPart(makeMesh('tray_pour_spout', spoutGeo, matRim));
  spout.position.set(L.halfW - 0.032 * S, L.trayH + 0.006 * S, L.halfD + L.lipW - 0.006 * S);
  spout.rotation.y = Math.PI * 0.18;
  animGroup.add(spout);
  spoutGeo.dispose();

  // 3. Glossy Wet Paint Pool & Ramp Paint Streak
  const poolW = L.trayW - L.wallT * 2.05;
  const poolD = L.halfD - L.wellBackZ - L.wallT * 0.85;
  const paintPoolGeo = makeRoundedBox(poolW, 0.028 * S, poolD, 0.006 * S, 2, 2.3);
  const paintPool = markNamedPart(makeMesh('paint_pool_surface', paintPoolGeo, matPaint));
  paintPool.position.set(0, L.paintY - 0.012 * S, L.wellBackZ + poolD * 0.5 + 0.004 * S);
  animGroup.add(paintPool);
  paintPoolGeo.dispose();

  const streakGeo = makeRoundedBox(poolW * 0.62, 0.006 * S, L.rampLen * 0.44, 0.0025 * S, 2, 2.3);
  const streak = makeMesh('paint_ramp_streak', streakGeo, matPaint);
  streak.position.set(0.012 * S, 0.010 * S, L.rampLen * 0.18);
  rampGroup.add(streak);
  streakGeo.dispose();

  // 4. Front Brand Decal (Workshop Spec Badge)
  const matFrontDecal = makeCanvasDecal('mat_tray_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO-COAT 9"', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('DEEP WELL · 2.5L', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('tray_front_label', frontWall, matFrontDecal, [Math.min(L.trayW * 0.52, 0.18 * S), 0.056 * S], {
    face: '+z',
    offsetUV: [0, 0.002 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Clip-on Magnetic Workshop LED Inspection Pod (Night Mode Accent <= 4% surface)
  const ledPodX = -L.halfW + 0.042 * S;
  const ledPodZ = -L.halfD - L.lipW * 0.35;
  const ledPodY = L.trayH + 0.022 * S;
  const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.032 * S, 0.006 * S, 2, 2.4));
  const ledHousing = markNamedPart(makeMesh('led_pod_housing', ledHousingGeo, matRubber));
  ledHousing.position.set(ledPodX, ledPodY, ledPodZ);
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledClipGeo = makeRoundedBox(0.042 * S, 0.022 * S, 0.020 * S, 0.004 * S, 1, 2.3);
  const ledClip = makeMesh('led_pod_clip', ledClipGeo, matSteel);
  ledClip.position.set(ledPodX, L.trayH + 0.006 * S, ledPodZ + 0.006 * S);
  animGroup.add(ledClip);
  ledClipGeo.dispose();

  const ledLensGeo = makeRoundedBox(0.040 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  const ledLens = markNamedPart(makeMesh('led_pod_lens', ledLensGeo, matLed, false));
  ledLens.position.set(ledPodX, ledPodY, ledPodZ + 0.014 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // 6. Optional Resting Paint Roller Assembly (Zeroed Spin Pivot + Wire Frame + Sculpted Handle)
  if (hasRoller) {
    const rollerSpinPivot = markNamedPart(mountPivotAtLocal('roller_spin_pivot', animGroup, [0, L.rollerY, L.rollerZ], {
      role: 'roller_nap_spin',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const halfNap = L.rollerLen * 0.5;
    const napGeo = makeLatheProfile([
      [0, -halfNap],
      [L.rSleeve * 0.84, -halfNap],
      [L.rSleeve, -halfNap + 0.010 * S],
      [L.rSleeve * 1.02, 0],
      [L.rSleeve, halfNap - 0.010 * S],
      [L.rSleeve * 0.84, halfNap],
      [0, halfNap]
    ], 18);
    const napMesh = markNamedPart(makeMesh('roller_nap_sleeve', napGeo, matNap));
    napMesh.rotation.z = -Math.PI * 0.5;
    rollerSpinPivot.add(napMesh);
    napGeo.dispose();

    const endCapGeo = makeLatheProfile([
      [0, 0],
      [L.rSleeve * 0.72, 0],
      [L.rSleeve * 0.72, 0.009 * S],
      [L.rSleeve * 0.42, 0.012 * S],
      [0, 0.012 * S]
    ], 14);
    for (const [capTag, sx] of [['l', 1], ['r', -1]]) {
      const cap = makeMesh(`roller_cap_${capTag}`, endCapGeo, matRubber);
      cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      cap.position.set(sx * (halfNap - 0.002 * S), 0, 0);
      rollerSpinPivot.add(cap);
    }
    endCapGeo.dispose();

    const wireStartX = -(halfNap + 0.008 * S);
    const handleAnchorZ = -L.halfD - 0.036 * S;
    const handleAnchorY = L.trayH + 0.034 * S;
    const wireGeo = makeTaperedTube([
      [wireStartX + 0.014 * S, L.rollerY, L.rollerZ],
      [wireStartX - 0.018 * S, L.rollerY, L.rollerZ],
      [wireStartX - 0.020 * S, L.rollerY + 0.018 * S, L.rollerZ - 0.055 * S],
      [-0.036 * S, L.trayH + 0.030 * S, -L.halfD + 0.025 * S],
      [0, handleAnchorY, handleAnchorZ + 0.014 * S],
      [0, handleAnchorY, handleAnchorZ - 0.012 * S]
    ], 0.0055 * S, 18, 10, { profile: 'round', capEnds: true });
    const wireMesh = markNamedPart(makeMesh('roller_wire_frame', wireGeo, matSteel));
    animGroup.add(wireMesh);
    wireGeo.dispose();

    const handleLen = 0.145 * S;
    const handleGeo = makeLatheProfile([
      [0, 0],
      [0.013 * S, 0],
      [0.016 * S, 0.020 * S],
      [0.019 * S, 0.055 * S],
      [0.017 * S, 0.105 * S],
      [0.020 * S, handleLen - 0.012 * S],
      [0.014 * S, handleLen],
      [0, handleLen]
    ], 16);
    const handleMesh = markNamedPart(makeMesh('roller_handle_grip', handleGeo, matHandle));
    handleMesh.position.set(0, handleAnchorY, handleAnchorZ);
    handleMesh.rotation.x = -Math.PI * 0.5 + 0.10;
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, 0],
      [0.0145 * S, 0],
      [0.0145 * S, 0.022 * S],
      [0, 0.022 * S]
    ], 14);
    const ferrule = makeMesh('roller_handle_ferrule', ferruleGeo, matSteel);
    ferrule.position.set(0, handleAnchorY, handleAnchorZ + 0.006 * S);
    ferrule.rotation.x = -Math.PI * 0.5 + 0.10;
    animGroup.add(ferrule);
    ferruleGeo.dispose();

    const thumbPadGeo = makeRoundedBox(0.024 * S, 0.010 * S, 0.048 * S, 0.004 * S, 2, 2.3);
    const thumbPad = makeMesh('roller_handle_pad', thumbPadGeo, matRubber);
    thumbPad.position.set(0, handleAnchorY + 0.017 * S, handleAnchorZ - 0.058 * S);
    thumbPad.rotation.x = 0.10;
    animGroup.add(thumbPad);
    thumbPadGeo.dispose();

    const brushClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, 0.042 * S, 0.005 * S, 2, 2.3));
    const brushClip = markNamedPart(makeMesh('tray_brush_clip', brushClipGeo, matSteel));
    brushClip.position.set(L.halfW + L.lipW * 0.25, L.trayH + 0.014 * S, 0.08 * S);
    animGroup.add(brushClip);
    brushClipGeo.dispose();
  }

  // 7. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.paintY, L.wellBackZ + poolD * 0.5], [0, 0, 0], {
    accepts: ['tool', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.rampMidY + 0.024 * S, L.rampMidZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_paint_roller_tray',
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