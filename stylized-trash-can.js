// Asset: stylized_trash_can | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'stylized_trash_can',
  name: 'Stylized Street Trash Can',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['street', 'urban', 'trash', 'bin', 'debris', 'recycle', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow bin cavity for trash bags, recyclables, or hidden pickups',
    top_stack: 'Top center of closed lid for placing stray cups or small street props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civic_green',
      options: ['civic_green', 'galvanized_steel', 'hazard_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.65,
      max: 1.15,
      step: 0.05
    },
    hasTrashOverflow: {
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
      label: 'Civic Green Pedal Bin',
      values: { colorway: 'civic_green', accentColor: '', binHeight: 0.88, hasTrashOverflow: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Alley Bin',
      values: { colorway: 'galvanized_steel', accentColor: '', binHeight: 0.65, hasTrashOverflow: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Hazard Waste Drum',
      values: { colorway: 'hazard_yellow', accentColor: '', binHeight: 1.15, hasTrashOverflow: true, openAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Smart Night-Sensor Bin',
      values: { colorway: 'civic_green', accentColor: '#00E5FF', binHeight: 0.90, hasTrashOverflow: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Galvanized Bin',
      values: { colorway: 'galvanized_steel', accentColor: '#FF9E2C', binHeight: 1.00, hasTrashOverflow: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cardboard_recycling_stack',
    'street_traffic_cone',
    'urban_fire_hydrant',
    'wooden_shipping_pallet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civic_green', 'galvanized_steel', 'hazard_yellow'], 'civic_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.65, 1.15, 0.88);
  const hasTrashOverflow = options.hasTrashOverflow !== undefined ? Boolean(options.hasTrashOverflow) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, binHeight, hasTrashOverflow, openAmount, nightMode, scale: scaleVal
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
    civic_green:      { body: '#3B7A57', lid: '#2E6145', steel: '#B8C4D0', iron: '#38404A', rubber: '#2B3038', bag: '#242A32', canA: '#D9434E', canB: '#2F6FD6', glow: '#3FB950' },
    galvanized_steel: { body: '#9AA5B1', lid: '#7E8A98', steel: '#C9D3DC', iron: '#3A414A', rubber: '#2A2E35', bag: '#1F242B', canA: '#E68A2E', canB: '#3B8C5A', glow: '#00E5FF' },
    hazard_yellow:    { body: '#D9A528', lid: '#383E46', steel: '#B4BFC9', iron: '#2D323A', rubber: '#252930', bag: '#22272E', canA: '#C93B4B', canB: '#4A90E2', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.civic_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.028 * S;
  const bodyH = binHeight * 0.80 * S;
  const rBot = 0.215 * S;
  const rTop = 0.260 * S;
  const wallT = 0.024 * S;
  const innerFloorY = footH + 0.042 * S;
  const topY = footH + bodyH;
  const rLid = rTop + 0.026 * S;
  const lidSkirtH = 0.046 * S;
  const lidCrownH = 0.125 * S;
  const lidHingeY = topY + 0.006 * S;
  const lidHingeZ = -(rTop + 0.024 * S);
  const pedalPivotY = footH + 0.026 * S;
  const pedalPivotZ = rBot + 0.012 * S;

  const L = strictLayout({
    S, footH, bodyH, rBot, rTop, wallT, innerFloorY, topY,
    rLid, lidSkirtH, lidCrownH, lidHingeY, lidHingeZ,
    pedalPivotY, pedalPivotZ
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.45,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matLid = makeMat('mat_bin_lid', 'primary_surface', {
    color: pal.lid, roughness: 0.40, metalness: 0.24, hdrMetalness: 0.48,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_bin_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_bin_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBag = makeMat('mat_trash_bag', 'cloth_accent', {
    color: pal.bag, roughness: 0.38, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matCanA = makeMat('mat_can_a', 'metal_hardware', {
    color: pal.canA, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
  });
  const matCanB = makeMat('mat_can_b', 'metal_hardware', {
    color: pal.canB, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlow = makeMat('mat_bin_sensor_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civic_green;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_lid) matByName.mat_bin_lid.color.set(p.lid);
    if (matByName.mat_bin_steel) matByName.mat_bin_steel.color.set(p.steel);
    if (matByName.mat_bin_iron) matByName.mat_bin_iron.color.set(p.iron);
    if (matByName.mat_bin_rubber) matByName.mat_bin_rubber.color.set(p.rubber);
    if (matByName.mat_trash_bag) matByName.mat_trash_bag.color.set(p.bag);
    if (matByName.mat_can_a) matByName.mat_can_a.color.set(p.canA);
    if (matByName.mat_can_b) matByName.mat_can_b.color.set(p.canB);
    if (matByName.mat_bin_sensor_glow) {
      matByName.mat_bin_sensor_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bin_sensor_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_bin_sensor_glow, gHex, 1.35);
    }
  });

  // 1. Hollow Tapered Cylindrical Bin Body (watertight double-walled lathe)
  const bodyProfile = [
    [0, L.footH],
    [L.rBot - 0.018 * S, L.footH],
    [L.rBot, L.footH + 0.018 * S],
    [L.rBot + (L.rTop - L.rBot) * 0.45, L.footH + L.bodyH * 0.45],
    [L.rTop, L.topY - 0.024 * S],
    [L.rTop + 0.018 * S, L.topY - 0.012 * S],
    [L.rTop + 0.014 * S, L.topY],
    [L.rTop - L.wallT, L.topY],
    [L.rTop - L.wallT, L.topY - 0.020 * S],
    [L.rBot - L.wallT, L.innerFloorY + 0.014 * S],
    [L.rBot - L.wallT - 0.016 * S, L.innerFloorY],
    [0, L.innerFloorY]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, 24, null, 38);
  const bodyMesh = markNamedPart(makeMesh('trash_bin_body', bodyGeo, matBody));
  bodyMesh.userData._isConcave = true;
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Rubber Base Bumper Ring & 4 Anti-Slip Feet
  const baseRingProfile = [
    [L.rBot - 0.022 * S, L.footH - 0.002 * S],
    [L.rBot + 0.014 * S, L.footH - 0.002 * S],
    [L.rBot + 0.018 * S, L.footH + 0.016 * S],
    [L.rBot + 0.016 * S, L.footH + 0.044 * S],
    [L.rBot - 0.010 * S, L.footH + 0.048 * S],
    [L.rBot - 0.022 * S, L.footH + 0.044 * S],
    [L.rBot - 0.022 * S, L.footH - 0.002 * S]
  ];
  const baseRingGeo = makeLatheProfile(baseRingProfile, 24, null, 32);
  const baseRing = markNamedPart(makeMesh('bin_base_bumper', baseRingGeo, matRubber));
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  const footGeo = makeRoundedBox(0.068 * S, L.footH + 0.012 * S, 0.068 * S, 0.012 * S, 2, smoothVal);
  for (const [fIdx, fDeg] of [45, 135, 225, 315].entries()) {
    const rad = (fDeg * Math.PI) / 180;
    const rFoot = L.rBot - 0.024 * S;
    const foot = makeMesh(`bin_foot_${fIdx + 1}`, footGeo, matRubber);
    foot.position.set(Math.sin(rad) * rFoot, (L.footH + 0.012 * S) * 0.5, Math.cos(rad) * rFoot);
    foot.rotation.y = rad;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 3. Upper & Lower Reinforcing Metal Bands + Domed Rivets
  const rMidLow = L.rBot + (L.rTop - L.rBot) * 0.22;
  const bandLowGeo = makeLatheProfile([
    [rMidLow - 0.008 * S, L.footH + L.bodyH * 0.20],
    [rMidLow + 0.010 * S, L.footH + L.bodyH * 0.20],
    [rMidLow + 0.012 * S, L.footH + L.bodyH * 0.23],
    [rMidLow + 0.010 * S, L.footH + L.bodyH * 0.25],
    [rMidLow - 0.008 * S, L.footH + L.bodyH * 0.25],
    [rMidLow - 0.008 * S, L.footH + L.bodyH * 0.20]
  ], 24, null, 32);
  const bandLow = markNamedPart(makeMesh('bin_lower_hoop', bandLowGeo, matSteel));
  animGroup.add(bandLow);
  bandLowGeo.dispose();

  const bandTopY0 = L.topY - 0.085 * S;
  const bandTopY1 = L.topY - 0.036 * S;
  const rBandTop = L.rBot + (L.rTop - L.rBot) * 0.90;
  const bandTopGeo = makeLatheProfile([
    [rBandTop - 0.010 * S, bandTopY0],
    [rBandTop + 0.012 * S, bandTopY0],
    [rBandTop + 0.015 * S, (bandTopY0 + bandTopY1) * 0.5],
    [rBandTop + 0.012 * S, bandTopY1],
    [rBandTop - 0.010 * S, bandTopY1],
    [rBandTop - 0.010 * S, bandTopY0]
  ], 24, null, 32);
  const bandTop = markNamedPart(makeMesh('bin_upper_collar', bandTopGeo, matSteel));
  animGroup.add(bandTop);
  bandTopGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const [rIdx, deg] of [28, 65, 115, 152, 208, 245, 295, 332].entries()) {
    const a = (deg * Math.PI) / 180;
    const rPos = rBandTop + 0.013 * S;
    const rv = makeMesh(`bin_collar_rivet_${rIdx + 1}`, rivetGeo, matIron);
    rv.position.set(Math.sin(a) * rPos, (bandTopY0 + bandTopY1) * 0.5, Math.cos(a) * rPos);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 4. Vertical Corrugation Flutes (8 ribs, clear front badge & rear linkage zones)
  const fluteY0 = L.footH + L.bodyH * 0.26;
  const fluteY1 = L.topY - 0.095 * S;
  const fluteLen = Math.max(0.18 * S, fluteY1 - fluteY0);
  const wallSlopeRad = Math.atan2(L.rTop - L.rBot, L.bodyH);
  const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, fluteLen, 0.024 * S, 0.008 * S, 1, 2.5));
  const rFluteMid = L.rBot + (L.rTop - L.rBot) * 0.56;
  const fluteMidY = (fluteY0 + fluteY1) * 0.5;
  for (const [flIdx, deg] of [34, 68, 112, 146, 214, 248, 292, 326].entries()) {
    const a = (deg * Math.PI) / 180;
    const flute = makeMesh(`bin_flute_${flIdx + 1}`, fluteGeo, matBody);
    flute.position.set(Math.sin(a) * (rFluteMid - 0.002 * S), fluteMidY, Math.cos(a) * (rFluteMid - 0.002 * S));
    flute.rotation.order = 'YXZ';
    flute.rotation.y = a;
    flute.rotation.x = -wallSlopeRad;
    animGroup.add(flute);
  }
  fluteGeo.dispose();

  // 5. Twin Side Grab Handles (+X / -X)
  const handleY = L.footH + L.bodyH * 0.72;
  const rHandleWall = L.rBot + (L.rTop - L.rBot) * 0.72;
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.068 * S, 0.135 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`bin_handle_plate_${tag}`, handlePlateGeo, matIron);
    plate.position.set(sx * (rHandleWall - 0.002 * S), handleY, 0);
    animGroup.add(plate);

    const hGeo = makeTaperedTube([
      [sx * (rHandleWall - 0.005 * S), handleY, -0.046 * S],
      [sx * (rHandleWall + 0.048 * S), handleY - 0.006 * S, -0.040 * S],
      [sx * (rHandleWall + 0.048 * S), handleY - 0.006 * S, 0.040 * S],
      [sx * (rHandleWall - 0.005 * S), handleY, 0.046 * S]
    ], 0.011 * S, 12, 8, { profile: 'round' });
    const handle = markNamedPart(makeMesh(`bin_side_handle_${tag}`, hGeo, matSteel));
    animGroup.add(handle);
    hGeo.dispose();
  }
  handlePlateGeo.dispose();

  // 6. Front Smart-Sensor LED Affordance Bar & Civic Waste Badge Decal
  const sensorHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.036 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const sensorHousing = markNamedPart(makeMesh('bin_sensor_housing', sensorHousingGeo, matIron));
  sensorHousing.position.set(0, (bandTopY0 + bandTopY1) * 0.5, rBandTop + 0.008 * S);
  animGroup.add(sensorHousing);
  sensorHousingGeo.dispose();

  const sensorBarGeo = makeRoundedBox(0.086 * S, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.4);
  const sensorBar = markNamedPart(makeMesh('bin_sensor_led', sensorBarGeo, matGlow, false));
  sensorBar.position.set(0, (bandTopY0 + bandTopY1) * 0.5, rBandTop + 0.022 * S);
  animGroup.add(sensorBar);
  sensorBarGeo.dispose();

  const badgeY = L.footH + L.bodyH * 0.54;
  const rBadgeZ = L.rBot + (L.rTop - L.rBot) * 0.54;
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.175 * S, 0.024 * S, 0.012 * S, 1, 2.5));
  const badgePlate = markNamedPart(makeMesh('bin_front_badge_plate', badgePlateGeo, matSteel));
  badgePlate.position.set(0, badgeY, rBadgeZ + 0.002 * S);
  badgePlate.rotation.x = -wallSlopeRad;
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_bin_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#EEF5FB';
    ctx2d.lineWidth = 12;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.50, h * 0.24);
    ctx2d.lineTo(w * 0.72, h * 0.60);
    ctx2d.lineTo(w * 0.28, h * 0.60);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RECYCLE', w * 0.5, h * 0.80, w - 44);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('bin_front_emblem', badgePlate, matBadgeDecal, [0.148 * S, 0.148 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 7. Articulated Foot Pedal (+Z) & Rear Actuator Linkage (-Z)
  const pedalBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.044 * S, 0.068 * S, 0.010 * S, 1, 2.5));
  const pedalBase = markNamedPart(makeMesh('bin_pedal_housing', pedalBaseGeo, matIron));
  pedalBase.position.set(0, L.footH + 0.020 * S, L.rBot + 0.016 * S);
  animGroup.add(pedalBase);
  pedalBaseGeo.dispose();

  const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.pedalPivotY, L.pedalPivotZ], {
    role: 'foot_pedal',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 22] },
    defaultOpenRatio: openAmount
  }));
  const pedalOffset = makeOffsetGroup(pedalPivot, 'pedal_press_offset', { rot: [openAmount * 0.34, 0, 0] });

  const pedalArmGeo = makeRoundedBox(0.056 * S, 0.018 * S, 0.095 * S, 0.005 * S, 1, 2.4);
  const pedalArm = makeMesh('bin_pedal_arm', pedalArmGeo, matSteel);
  pedalArm.position.set(0, 0, 0.042 * S);
  pedalOffset.add(pedalArm);
  pedalArmGeo.dispose();

  const pedalPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.022 * S, 0.056 * S, 0.007 * S, 1, 2.4));
  const pedalPad = markNamedPart(makeMesh('bin_pedal_pad', pedalPadGeo, matRubber));
  pedalPad.position.set(0, 0.008 * S, 0.088 * S);
  pedalOffset.add(pedalPad);
  pedalPadGeo.dispose();

  // Rear linkage rod & brackets (details back_34 view)
  const rearLowerBracketGeo = makeRoundedBox(0.072 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.5);
  const rearLowerBracket = makeMesh('bin_rear_linkage_base', rearLowerBracketGeo, matIron);
  rearLowerBracket.position.set(0, L.footH + 0.032 * S, -(L.rBot + 0.014 * S));
  animGroup.add(rearLowerBracket);
  rearLowerBracketGeo.dispose();

  const linkageRod = makeStrutBetween(
    'bin_rear_linkage_rod',
    [0, L.footH + 0.034 * S, -(L.rBot + 0.022 * S)],
    [0, L.lidHingeY - 0.014 * S, L.lidHingeZ - 0.006 * S],
    0.009 * S,
    matSteel,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(linkageRod);

  const rearHingeBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.056 * S, 0.048 * S, 0.010 * S, 1, 2.6));
  const rearHingeBlock = markNamedPart(makeMesh('bin_hinge_bracket', rearHingeBlockGeo, matIron));
  rearHingeBlock.position.set(0, L.lidHingeY - 0.018 * S, L.lidHingeZ + 0.012 * S);
  animGroup.add(rearHingeBlock);
  rearHingeBlockGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.132 * S, 10);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('bin_hinge_pin', hingePinGeo, matSteel);
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // 8. Interior Trash Liner Bag & Crumpled Cans (when hasTrashOverflow is active)
  if (hasTrashOverflow) {
    const rBag = (L.rTop - L.wallT) * 0.78;
    const bagH = (L.topY - L.innerFloorY) * 0.88;
    const bagGeo = makeSmoothBlob(rBag, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.4,
      scaleX: 0.96, scaleY: (bagH * 0.52) / rBag, scaleZ: 0.92, seed: 19
    });
    const bagMesh = markNamedPart(makeMesh('trash_liner_bag', bagGeo, matBag));
    bagMesh.position.set(0.008 * S, L.innerFloorY + bagH * 0.50, -0.006 * S);
    animGroup.add(bagMesh);
    bagGeo.dispose();

    const knotGeo = makeSmoothBlob(0.052 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.8, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.90, seed: 31
    });
    const knot = makeMesh('trash_bag_knot', knotGeo, matBag);
    knot.position.set(-0.024 * S, L.topY - 0.018 * S, -0.016 * S);
    knot.rotation.set(0.18, 0.45, -0.22);
    animGroup.add(knot);
    knotGeo.dispose();

    const canGeo = makeLatheProfile([
      [0, -0.055 * S],
      [0.028 * S, -0.055 * S],
      [0.032 * S, -0.044 * S],
      [0.031 * S, 0.042 * S],
      [0.027 * S, 0.054 * S],
      [0, 0.054 * S]
    ], 12, null, 34);
    const canSpecs = [
      { id: 1, x: 0.068 * S, y: L.topY - 0.034 * S, z: 0.052 * S, rx: 0.42 + (rand() - 0.5) * 0.12, rz: -0.35, mat: matCanA },
      { id: 2, x: -0.064 * S, y: L.topY - 0.042 * S, z: 0.064 * S, rx: -0.58 + (rand() - 0.5) * 0.12, rz: 0.48, mat: matCanB },
      { id: 3, x: 0.034 * S, y: L.topY - 0.048 * S, z: -0.072 * S, rx: 0.72, rz: 0.25 + (rand() - 0.5) * 0.12, mat: matSteel }
    ];
    for (const cs of canSpecs) {
      const can = makeMesh(`trash_can_debris_${cs.id}`, canGeo, cs.mat);
      can.position.set(cs.x, cs.y, cs.z);
      can.rotation.set(cs.rx, cs.id * 1.1, cs.rz);
      animGroup.add(can);
    }
    canGeo.dispose();
  }

  // 9. Zeroed lid_pivot & Hollow Stepped Domed Lid
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidProfile = [
    [L.rLid - 0.018 * S, -0.014 * S],
    [L.rLid, -0.014 * S],
    [L.rLid + 0.008 * S, 0.012 * S],
    [L.rLid - 0.006 * S, L.lidSkirtH],
    [L.rLid * 0.84, L.lidSkirtH + 0.018 * S],
    [L.rLid * 0.62, L.lidCrownH * 0.84],
    [L.rLid * 0.34, L.lidCrownH],
    [0, L.lidCrownH + 0.008 * S],
    [0, L.lidCrownH - 0.020 * S],
    [L.rLid * 0.45, L.lidCrownH * 0.72],
    [L.rLid - 0.028 * S, L.lidSkirtH - 0.012 * S],
    [L.rLid - 0.018 * S, -0.014 * S]
  ];
  const lidGeo = makeLatheProfile(lidProfile, 24, null, 34);
  const lidMesh = markNamedPart(makeMesh('trash_bin_lid', lidGeo, matLid));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Hinge knuckle arm connecting lid rear to hinge axis
  const lidHingeArmGeo = makeRoundedBox(0.084 * S, 0.032 * S, 0.056 * S, 0.007 * S, 1, 2.5);
  const lidHingeArm = makeMesh('lid_hinge_arm', lidHingeArmGeo, matIron);
  lidHingeArm.position.set(0, 0.004 * S, 0.018 * S);
  lidOffset.add(lidHingeArm);
  lidHingeArmGeo.dispose();

  // Front thumb-lift lip on lid rim
  const thumbLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.110 * S, 0.022 * S, 0.042 * S, 0.007 * S, 1, 2.5));
  const thumbLip = markNamedPart(makeMesh('lid_thumb_lip', thumbLipGeo, matSteel));
  thumbLip.position.set(0, 0.008 * S, lidCenterZ + L.rLid + 0.010 * S);
  lidOffset.add(thumbLip);
  thumbLipGeo.dispose();

  // Sculpted Top Lid Handle + Bolted Ferrules
  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.028 * S, 0.034 * S, 0.007 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const ferrule = makeMesh(`lid_handle_ferrule_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matIron);
    ferrule.position.set(sx * 0.072 * S, L.lidCrownH - 0.006 * S, lidCenterZ);
    lidOffset.add(ferrule);
  }
  ferruleGeo.dispose();

  const topHandleGeo = makeTaperedTube([
    [-0.072 * S, L.lidCrownH - 0.004 * S, lidCenterZ],
    [-0.068 * S, L.lidCrownH + 0.052 * S, lidCenterZ],
    [0.068 * S, L.lidCrownH + 0.052 * S, lidCenterZ],
    [0.072 * S, L.lidCrownH - 0.004 * S, lidCenterZ]
  ], 0.013 * S, 14, 8, { profile: 'round' });
  const topHandle = markNamedPart(makeMesh('lid_top_handle', topHandleGeo, matSteel));
  lidOffset.add(topHandle);
  topHandleGeo.dispose();

  // 10. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + L.bodyH * 0.48, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidCrownH + 0.062 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_trash_can_body',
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