// Asset: racing_tool_cabinet | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Pit-lane rolling motorsport tool cabinet with hollow top tool bay, hinged lid, prismatic top drawer & caster wheels.
// Rig: hinge_mechanism (lid_pivot + drawer_top_pivot + twin telescoping lid gas struts) | Pivot: bottom-center

export const meta = {
  id: 'racing_tool_cabinet',
  name: 'Racing Tool Cabinet',
  pack: 'racing_pack',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'openable_container', 'tool_storage', 'customizable_colorway'],
  sceneTags: ['racing', 'garage', 'pit_lane', 'tool_cabinet', 'mechanic', 'motorsport', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed top tool bay for wrenches, torque guns, or telemetry tablets',
    top_stack: 'Top rubberized worktop of closed lid for spare parts, oil cans, or diagnostic laptops',
    slot_1: 'Right-side utility tray for lug nuts, socket sets, or aerosol cans'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'scuderia_red',
      options: ['scuderia_red', 'gt_cobalt', 'carbon_stealth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.74,
      max: 1.18,
      step: 0.04
    },
    hasSideRackAndTools: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Scuderia Pit Roll-Cab',
      values: { colorway: 'scuderia_red', accentColor: '', cabinetWidth: 0.94, hasSideRackAndTools: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trackside Chest',
      values: { colorway: 'gt_cobalt', accentColor: '', cabinetWidth: 0.74, hasSideRackAndTools: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Endurance Pit Rig',
      values: { colorway: 'scuderia_red', accentColor: '', cabinetWidth: 1.16, hasSideRackAndTools: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Pit-Stop Open Bay',
      values: { colorway: 'carbon_stealth', accentColor: '#00E5FF', cabinetWidth: 0.98, hasSideRackAndTools: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Clean GT Cabinet',
      values: { colorway: 'gt_cobalt', accentColor: '#FF9E2C', cabinetWidth: 1.08, hasSideRackAndTools: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pit_impact_wrench',
    'racing_tire_stack',
    'pit_lane_fuel_rig',
    'motorsport_floor_jack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['scuderia_red', 'gt_cobalt', 'carbon_stealth'], 'scuderia_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.74, 1.18, 0.94);
  const hasSideRackAndTools = options.hasSideRackAndTools !== undefined ? Boolean(options.hasSideRackAndTools) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasSideRackAndTools, openAmount, nightMode, scale: scaleVal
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
    scuderia_red:   { body: '#C92A35', trim: '#2A2F37', steel: '#C2CCD6', rubber: '#23272E', foam: '#353B45', stripe: '#F5F7FA', led: '#FF9E2C', canA: '#2F6FD6', canB: '#E6B84C' },
    gt_cobalt:      { body: '#245AC4', trim: '#252B36', steel: '#C6D0DA', rubber: '#22262D', foam: '#2E3746', stripe: '#FFFFFF', led: '#00E5FF', canA: '#C92A35', canB: '#F2B83B' },
    carbon_stealth: { body: '#363C46', trim: '#1E2229', steel: '#B4C0CC', rubber: '#1C2026', foam: '#2B303A', stripe: '#FF9E2C', led: '#00E5FF', canA: '#C92A35', canB: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.scuderia_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabD = 0.54 * S;
  const rCaster = 0.052 * S;
  const casterW = 0.036 * S;
  const casterH = 0.132 * S;
  const chassisH = 0.044 * S;
  const bodyBotY = casterH + chassisH;
  const lowerCabH = 0.64 * S;
  const topBayH = 0.145 * S;
  const topBayBotY = bodyBotY + lowerCabH;
  const lidHingeY = topBayBotY + topBayH;
  const lidHingeZ = -cabD * 0.5;
  const lidH = 0.095 * S;
  const topBayFloorY = topBayBotY + topBayH * 0.22;
  const drawerW = cabW - 0.088 * S;
  const drawerGap = 0.012 * S;
  const topDrawerH = 0.092 * S;
  const topDrawerY = topBayBotY - 0.042 * S - topDrawerH * 0.5;
  const drawerRestZ = cabD * 0.5 - 0.022 * S;
  const smooth = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, cabW, cabD, rCaster, casterW, casterH, chassisH,
    bodyBotY, lowerCabH, topBayH, topBayBotY, lidHingeY, lidHingeZ,
    lidH, topBayFloorY, drawerW, drawerGap, topDrawerH, topDrawerY, drawerRestZ, smooth
  });

  const matBody = makeMat('mat_cab_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'carbon_stealth' ? 0.38 : 0.32,
    metalness: 0.22,
    hdrMetalness: 0.42,
    clearcoat: colorway === 'carbon_stealth' ? 0.25 : 0.48,
    clearcoatRoughness: 0.22,
    microTexture: colorway === 'carbon_stealth',
    microKind: colorway === 'carbon_stealth' ? 'carbon_weave' : 'metal',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cab_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.56,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_cab_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkSteel = makeMat('mat_cab_dark_steel', 'metal_hardware', {
    color: '#3A414A',
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_cab_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    aoAxis: 'radial_x'
  });
  const matWheelHub = makeMat('mat_cab_wheel_hub', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88,
    aoAxis: 'radial_x'
  });
  const matFoam = makeMat('mat_cab_foam', 'cloth_accent', {
    color: pal.foam,
    roughness: 0.84,
    metalness: 0.02
  });
  const matCanA = makeMat('mat_cab_can_a', 'cloth_accent', {
    color: pal.canA,
    roughness: 0.34,
    metalness: 0.28
  });
  const matCanB = makeMat('mat_cab_can_b', 'cloth_accent', {
    color: pal.canB,
    roughness: 0.34,
    metalness: 0.28
  });
  const matLed = makeMat('mat_cab_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.scuderia_red;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cab_body) matByName.mat_cab_body.color.set(p.body);
    if (matByName.mat_cab_trim) matByName.mat_cab_trim.color.set(p.trim);
    if (matByName.mat_cab_steel) matByName.mat_cab_steel.color.set(p.steel);
    if (matByName.mat_cab_wheel_hub) matByName.mat_cab_wheel_hub.color.set(p.steel);
    if (matByName.mat_cab_rubber) matByName.mat_cab_rubber.color.set(p.rubber);
    if (matByName.mat_cab_foam) matByName.mat_cab_foam.color.set(p.foam);
    if (matByName.mat_cab_can_a) matByName.mat_cab_can_a.color.set(p.canA);
    if (matByName.mat_cab_can_b) matByName.mat_cab_can_b.color.set(p.canB);
    if (matByName.mat_cab_led) {
      matByName.mat_cab_led.color.set(lHex);
      setDayEmissive(matByName.mat_cab_led, lHex, 0.22);
      setNightEmissive(matByName.mat_cab_led, lHex, 1.55);
    }
  });

  // 1. Heavy-Duty Rolling Chassis Skirt & 4 Swivel Caster Wheels
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, L.chassisH, L.cabD + 0.024 * S, 0.012 * S, 2, L.smooth));
  const chassisMesh = markNamedPart(makeMesh('cabinet_chassis_skirt', chassisGeo, matTrim));
  chassisMesh.position.set(0, L.casterH + L.chassisH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const wheelTireGeo = makeLatheProfile([
    [0, -L.casterW * 0.5],
    [L.rCaster * 0.84, -L.casterW * 0.5],
    [L.rCaster, -L.casterW * 0.34],
    [L.rCaster, L.casterW * 0.34],
    [L.rCaster * 0.84, L.casterW * 0.5],
    [0, L.casterW * 0.5]
  ], 18);
  const wheelHubGeo = makeLatheProfile([
    [0, -(L.casterW * 0.5 + 0.004 * S)],
    [L.rCaster * 0.52, -(L.casterW * 0.5 + 0.004 * S)],
    [L.rCaster * 0.56, 0],
    [L.rCaster * 0.52, L.casterW * 0.5 + 0.004 * S],
    [0, L.casterW * 0.5 + 0.004 * S]
  ], 14);
  const casterPlateGeo = makeRoundedBox(0.088 * S, 0.016 * S, 0.088 * S, 0.004 * S, 1, 2.8);
  const casterForkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028 * S, 0.036 * S], [0.028 * S, 0.036 * S], [0.018 * S, -0.048 * S], [-0.018 * S, -0.048 * S]],
    0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const brakePedalGeo = makeRoundedBox(0.034 * S, 0.010 * S, 0.046 * S, 0.003 * S, 1, 2.6);

  const casterOffX = L.cabW * 0.5 - 0.082 * S;
  const casterOffZ = L.cabD * 0.5 - 0.082 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * casterOffX;
      const cz = sz * casterOffZ;

      const tire = makeMesh(`caster_tire_${tag}`, wheelTireGeo, matRubber);
      tire.rotation.z = Math.PI * 0.5;
      tire.position.set(cx, L.rCaster, cz);
      animGroup.add(tire);

      const hub = makeMesh(`caster_hub_${tag}`, wheelHubGeo, matWheelHub);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rCaster, cz);
      animGroup.add(hub);

      const plate = makeMesh(`caster_plate_${tag}`, casterPlateGeo, matDarkSteel);
      plate.position.set(cx, L.casterH - 0.004 * S, cz);
      animGroup.add(plate);

      for (const fx of [-1, 1]) {
        const fork = makeMesh(`caster_fork_${tag}_${fx > 0 ? 'l' : 'r'}`, casterForkGeo, matDarkSteel);
        fork.position.set(cx + fx * (L.casterW * 0.5 + 0.009 * S), L.rCaster + 0.042 * S, cz);
        animGroup.add(fork);
      }

      if (sz > 0) {
        const brake = makeMesh(`caster_brake_${tag}`, brakePedalGeo, matBody);
        brake.position.set(cx, L.rCaster + 0.042 * S, cz + L.rCaster * 0.82);
        brake.rotation.x = 0.28;
        animGroup.add(brake);
      }
    }
  }
  wheelTireGeo.dispose(); wheelHubGeo.dispose(); casterPlateGeo.dispose(); casterForkGeo.dispose(); brakePedalGeo.dispose();

  // 2. Lower Cabinet Shell (Hollow Front Drawer Bay) & Upper Recessed Top Tool Bay
  const lowerCabGeo = makeRecessedPanel(L.cabW, L.lowerCabH, L.cabD, 0.038 * S, 0.16 * S, 0.014 * S, { upAxis: '+z' });
  const lowerCabMesh = markNamedPart(makeMesh('cabinet_lower_body', lowerCabGeo, matBody));
  lowerCabMesh.position.set(0, L.bodyBotY + L.lowerCabH * 0.5, 0);
  animGroup.add(lowerCabMesh);
  lowerCabGeo.dispose();

  const waistBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016 * S, 0.022 * S, L.cabD + 0.016 * S, 0.006 * S, 1, 2.6));
  const waistBand = makeMesh('cabinet_waist_trim', waistBandGeo, matTrim);
  waistBand.position.set(0, L.topBayBotY, 0);
  animGroup.add(waistBand);
  waistBandGeo.dispose();

  const topBayGeo = makeRecessedPanel(L.cabW, L.topBayH, L.cabD, 0.036 * S, L.topBayH * 0.78, 0.012 * S, { upAxis: '+y' });
  const topBayMesh = markNamedPart(makeMesh('cabinet_top_bay', topBayGeo, matBody));
  topBayMesh.position.set(0, L.topBayBotY + L.topBayH * 0.5, 0);
  animGroup.add(topBayMesh);
  topBayGeo.dispose();

  // Corner Bumper Strips, Rivets & Rear Structural Ribs
  const cornerBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.lowerCabH + L.topBayH - 0.012 * S, 0.038 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  const fullBodyMidY = L.bodyBotY + (L.lowerCabH + L.topBayH) * 0.5;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`cabinet_corner_bumper_${cTag}`, cornerBumperGeo, matTrim);
      bumper.position.set(sx * (L.cabW * 0.5 - 0.008 * S), fullBodyMidY, sz * (L.cabD * 0.5 - 0.008 * S));
      animGroup.add(bumper);

      for (const [ryIdx, ry] of [L.bodyBotY + 0.08 * S, L.lidHingeY - 0.045 * S].entries()) {
        const rivet = makeMesh(`cabinet_rivet_${cTag}_${ryIdx}`, rivetGeo, matSteel);
        rivet.position.set(sx * (L.cabW * 0.5 - 0.004 * S), ry, sz * (L.cabD * 0.5 + 0.012 * S));
        animGroup.add(rivet);
      }
    }
  }
  cornerBumperGeo.dispose(); rivetGeo.dispose();

  const rearRibGeo = makeRoundedBox(0.026 * S, L.lowerCabH * 0.82, 0.016 * S, 0.005 * S, 1, 2.4);
  for (const [ri, rx] of [-L.cabW * 0.28, 0, L.cabW * 0.28].entries()) {
    const rib = makeMesh(`cabinet_rear_rib_${ri + 1}`, rearRibGeo, matTrim);
    rib.position.set(rx, L.bodyBotY + L.lowerCabH * 0.5, -L.cabD * 0.5 - 0.006 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const cordHookGeo = makeTaperedTube([[0, 0, 0], [0, 0, -0.042 * S], [0, 0.036 * S, -0.052 * S]], 0.009 * S, 8, 8);
  for (const [hi, hx] of [-L.cabW * 0.16, L.cabW * 0.16].entries()) {
    const hook = makeMesh(`cabinet_rear_hook_${hi + 1}`, cordHookGeo, matDarkSteel);
    hook.position.set(hx, L.bodyBotY + L.lowerCabH * 0.72, -L.cabD * 0.5 + 0.008 * S);
    animGroup.add(hook);
  }
  cordHookGeo.dispose();

  // 3. Articulated Top Sliding Drawer (Prismatic Slide) + 4 Graduated Lower Drawers
  const drawerTopPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [0, L.topDrawerY, L.drawerRestZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.24 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerTopOffset = makeOffsetGroup(drawerTopPivot, 'drawer_top_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * 0.21 * S] });

  const topDrawerTrayD = 0.24 * S;
  const topDrawerTrayGeo = makeRecessedPanel(L.drawerW - 0.016 * S, L.topDrawerH - 0.012 * S, topDrawerTrayD, 0.016 * S, L.topDrawerH * 0.70, 0.006 * S, { upAxis: '+y' });
  const topDrawerTray = markNamedPart(makeMesh('drawer_top_tray', topDrawerTrayGeo, matTrim));
  topDrawerTray.position.set(0, 0, -topDrawerTrayD * 0.5);
  drawerTopOffset.add(topDrawerTray);
  topDrawerTrayGeo.dispose();

  const topDrawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW, L.topDrawerH, 0.026 * S, 0.008 * S, 1, L.smooth));
  const topDrawerFront = makeMesh('drawer_top_front', topDrawerFrontGeo, matBody);
  topDrawerFront.position.set(0, 0, 0.010 * S);
  drawerTopOffset.add(topDrawerFront);
  topDrawerFrontGeo.dispose();

  const pullBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.88, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  const topPull = makeMesh('drawer_top_handle', pullBarGeo, matSteel);
  topPull.position.set(0, L.topDrawerH * 0.24, 0.028 * S);
  drawerTopOffset.add(topPull);

  const slideRailGeo = makeRoundedBox(0.012 * S, 0.020 * S, topDrawerTrayD * 0.92, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`drawer_top_rail_${sx > 0 ? 'l' : 'r'}`, slideRailGeo, matSteel);
    rail.position.set(sx * (L.drawerW * 0.5 - 0.006 * S), 0, -topDrawerTrayD * 0.48);
    drawerTopOffset.add(rail);
  }
  slideRailGeo.dispose();

  const miniWrenchGeo = makeRoundedBox(0.22 * S, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.4);
  for (const [wi, wz] of [-0.075 * S, -0.145 * S].entries()) {
    const wMesh = makeMesh(`drawer_top_wrench_${wi + 1}`, miniWrenchGeo, matSteel);
    wMesh.position.set((wi === 0 ? -0.06 : 0.05) * S, -L.topDrawerH * 0.18, wz);
    wMesh.rotation.y = wi === 0 ? 0.08 : -0.10;
    drawerTopOffset.add(wMesh);
  }
  miniWrenchGeo.dispose();

  const lowerHeights = [0.095 * S, 0.105 * S, 0.125 * S, 0.165 * S];
  let cursorY = L.topDrawerY - L.topDrawerH * 0.5 - L.drawerGap;
  let bottomDrawerMesh = null;
  for (const [dIdx, dh] of lowerHeights.entries()) {
    const dy = cursorY - dh * 0.5;
    const dGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW, dh, 0.028 * S, 0.008 * S, 1, L.smooth));
    const dMesh = makeMesh(`cabinet_drawer_${dIdx + 2}`, dGeo, matBody);
    dMesh.position.set(0, dy, L.drawerRestZ + 0.008 * S);
    animGroup.add(dMesh);
    dGeo.dispose();

    const handle = makeMesh(`cabinet_drawer_handle_${dIdx + 2}`, pullBarGeo, matSteel);
    handle.position.set(0, dy + dh * 0.30, L.drawerRestZ + 0.026 * S);
    animGroup.add(handle);

    if (dIdx === lowerHeights.length - 1) bottomDrawerMesh = dMesh;
    cursorY -= dh + L.drawerGap;
  }
  pullBarGeo.dispose();

  // Central Lock Bezel & Pit Status LED (Focal Affordance)
  const lockBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const lockBezel = markNamedPart(makeMesh('cabinet_lock_bezel', lockBezelGeo, matTrim));
  lockBezel.position.set(0, L.topBayBotY + L.topBayH * 0.52, L.cabD * 0.5 + 0.006 * S);
  animGroup.add(lockBezel);
  lockBezelGeo.dispose();

  const lockCylGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.018 * S, 12);
  const lockCyl = makeMesh('cabinet_key_lock', lockCylGeo, matSteel);
  lockCyl.rotation.x = Math.PI * 0.5;
  lockCyl.position.set(-0.022 * S, L.topBayBotY + L.topBayH * 0.52, L.cabD * 0.5 + 0.014 * S);
  animGroup.add(lockCyl);
  lockCylGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.032 * S, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  const statusLed = makeMesh('cabinet_status_led', statusLedGeo, matLed, false);
  statusLed.position.set(0.024 * S, L.topBayBotY + L.topBayH * 0.52, L.cabD * 0.5 + 0.015 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  // 4. Left-Side Tubular Push Handle (Hero Asymmetry)
  const pushPts = [
    [L.cabW * 0.5 - 0.012 * S, L.topBayBotY - 0.035 * S, -L.cabD * 0.34],
    [L.cabW * 0.5 + 0.088 * S, L.topBayBotY - 0.035 * S, -L.cabD * 0.34],
    [L.cabW * 0.5 + 0.096 * S, L.topBayBotY - 0.035 * S, 0],
    [L.cabW * 0.5 + 0.088 * S, L.topBayBotY - 0.035 * S, L.cabD * 0.34],
    [L.cabW * 0.5 - 0.012 * S, L.topBayBotY - 0.035 * S, L.cabD * 0.34]
  ];
  const pushBarGeo = makeTaperedTube(pushPts, 0.016 * S, 20, 10);
  const pushBar = markNamedPart(makeMesh('cabinet_push_handle', pushBarGeo, matSteel));
  animGroup.add(pushBar);
  pushBarGeo.dispose();

  const gripSleeveGeo = new THREE.CylinderGeometry(0.021 * S, 0.021 * S, L.cabD * 0.52, 12);
  const gripSleeve = makeMesh('cabinet_push_grip', gripSleeveGeo, matRubber);
  gripSleeve.rotation.x = Math.PI * 0.5;
  gripSleeve.position.set(L.cabW * 0.5 + 0.095 * S, L.topBayBotY - 0.035 * S, 0);
  animGroup.add(gripSleeve);
  gripSleeveGeo.dispose();

  // 5. Optional Side Magnetic Utility Tray, Aerosol Cans & Interior Foam Tool Set
  if (hasSideRackAndTools) {
    const trayW = 0.135 * S;
    const trayH = 0.068 * S;
    const trayD = L.cabD * 0.72;
    const sideTrayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.014 * S, trayH * 0.72, 0.006 * S, { upAxis: '+y' });
    const sideTray = markNamedPart(makeMesh('cabinet_side_tray', sideTrayGeo, matTrim));
    sideTray.position.set(-L.cabW * 0.5 - trayW * 0.5 + 0.008 * S, L.bodyBotY + L.lowerCabH * 0.76, 0);
    animGroup.add(sideTray);
    sideTrayGeo.dispose();

    const rCan = 0.031 * S;
    const canH = 0.165 * S;
    const canGeo = makeLatheProfile([
      [0, 0],
      [rCan, 0],
      [rCan, canH * 0.76],
      [rCan * 0.74, canH * 0.88],
      [rCan * 0.38, canH * 0.90],
      [rCan * 0.38, canH],
      [0, canH]
    ], 14);
    const trayFloorY = L.bodyBotY + L.lowerCabH * 0.76 - trayH * 0.22;
    const canA = makeMesh('side_aerosol_can_1', canGeo, matCanA);
    canA.position.set(-L.cabW * 0.5 - trayW * 0.52, trayFloorY, -0.085 * S);
    animGroup.add(canA);

    const canB = makeMesh('side_aerosol_can_2', canGeo, matCanB);
    canB.position.set(-L.cabW * 0.5 - trayW * 0.52, trayFloorY, 0.015 * S);
    animGroup.add(canB);
    canGeo.dispose();

    // Interior EVA Foam Insert & Pit Tools inside Top Bay
    const foamGeo = makeRoundedBox(L.cabW - 0.086 * S, 0.022 * S, L.cabD - 0.086 * S, 0.004 * S, 1, 2.4);
    const foamPad = markNamedPart(makeMesh('top_bay_eva_foam', foamGeo, matFoam));
    foamPad.position.set(0, L.topBayFloorY + 0.010 * S, 0);
    animGroup.add(foamPad);
    foamGeo.dispose();

    const torqueShaftGeo = makeRoundedBox(0.42 * S, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.4);
    const torqueShaft = markNamedPart(makeMesh('tool_torque_wrench', torqueShaftGeo, matSteel));
    torqueShaft.position.set(-0.04 * S, L.topBayFloorY + 0.028 * S, 0.095 * S);
    torqueShaft.rotation.y = 0.06;
    animGroup.add(torqueShaft);
    torqueShaftGeo.dispose();

    const torqueGripGeo = new THREE.CylinderGeometry(0.016 * S, 0.015 * S, 0.13 * S, 10);
    const torqueGrip = makeMesh('tool_torque_grip', torqueGripGeo, matRubber);
    torqueGrip.rotation.z = Math.PI * 0.5;
    torqueGrip.position.set(-0.21 * S, L.topBayFloorY + 0.028 * S, 0.105 * S);
    animGroup.add(torqueGrip);
    torqueGripGeo.dispose();

    const socketRailGeo = makeRoundedBox(0.30 * S, 0.012 * S, 0.028 * S, 0.003 * S, 1, 2.4);
    const socketRail = makeMesh('tool_socket_rail', socketRailGeo, matBody);
    socketRail.position.set(-0.08 * S, L.topBayFloorY + 0.024 * S, -0.085 * S);
    animGroup.add(socketRail);
    socketRailGeo.dispose();

    for (let si = 0; si < 6; si++) {
      const rSock = (0.011 + si * 0.0018) * S;
      const sockH = (0.030 + si * 0.003) * S;
      const sGeo = new THREE.CylinderGeometry(rSock, rSock, sockH, 8);
      const sock = makeMesh(`tool_hex_socket_${si + 1}`, sGeo, matSteel);
      sock.position.set((-0.20 + si * 0.048) * S, L.topBayFloorY + 0.026 * S + sockH * 0.5, -0.085 * S);
      animGroup.add(sock);
      sGeo.dispose();
    }

    // Circular Tire Pressure Gauge with Circular Dial Decal
    const rGauge = 0.048 * S;
    const gaugeGeo = makeLatheProfile([
      [0, 0],
      [rGauge, 0],
      [rGauge, 0.026 * S],
      [rGauge * 0.88, 0.030 * S],
      [0, 0.030 * S]
    ], 18);
    const gaugeMesh = markNamedPart(makeMesh('tool_tire_gauge', gaugeGeo, matDarkSteel));
    gaugeMesh.position.set(0.22 * S, L.topBayFloorY + 0.020 * S, -0.065 * S);
    animGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_tire_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#F4F6F9';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#23272E';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      for (let i = 0; i <= 8; i++) {
        const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
        ctx2d.strokeStyle = i >= 6 ? '#C92A35' : '#23272E';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * h * 0.30);
        ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * h * 0.40);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#C92A35';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + w * 0.24, cy - h * 0.16);
      ctx2d.stroke();
      ctx2d.fillStyle = '#23272E';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('PSI', cx, cy + h * 0.28, w * 0.45);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.05 });

    mountSurfaceDecal('tool_tire_gauge_face', gaugeMesh, matGaugeDial, [rGauge * 1.62, rGauge * 1.62], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }

  // 6. Articulated Hinged Top Lid + Twin Telescoping Gas Struts + Under-Lid LED Workbar
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = makeRecessedPanel(L.cabW + 0.012 * S, L.lidH, L.cabD + 0.012 * S, 0.030 * S, L.lidH * 0.72, 0.014 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('cabinet_top_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.cabD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const workMatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.055 * S, 0.014 * S, L.cabD - 0.055 * S, 0.005 * S, 1, 2.6));
  const workMat = markNamedPart(makeMesh('lid_rubber_worktop', workMatGeo, matRubber));
  workMat.position.set(0, L.lidH + 0.006 * S, L.cabD * 0.5);
  lidOffset.add(workMat);
  workMatGeo.dispose();

  const lidHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.62, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const lidHandle = makeMesh('lid_front_handle', lidHandleGeo, matSteel);
  lidHandle.position.set(0, L.lidH * 0.42, L.cabD + 0.018 * S);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.cabW * 0.64, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('lid_led_workbar', ledBarGeo, matLed, false));
  ledBar.position.set(0, L.lidH * 0.34, L.cabD - 0.055 * S);
  lidOffset.add(ledBar);
  ledBarGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.078 * S, 10);
  for (const [hIdx, hx] of [-L.cabW * 0.32, L.cabW * 0.32].entries()) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${hIdx + 1}`, hingeKnuckleGeo, matSteel);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // Twin Internal Lid Gas-Strut Dampers (Coupled Telescoping Pistons)
  const strutX = L.cabW * 0.5 - 0.052 * S;
  for (const [sIdx, sx] of [-1, 1].entries()) {
    buildTelescopingPiston(
      `lid_gas_strut_${sIdx === 0 ? 'r' : 'l'}`,
      animGroup,
      [sx * strutX, L.topBayBotY + L.topBayH * 0.52, L.lidHingeZ + 0.14 * S],
      lidOffset,
      [sx * strutX, L.lidH * 0.32, 0.24 * S],
      [0.009 * S, 0.005 * S],
      { cylinder: matDarkSteel, rod: matSteel },
      { maxExtensionMeters: 0.34 * S, embed: 0.010 * S }
    );
  }

  // 7. Motorsport Livery & Spec Decals
  const matFrontLivery = makeCanvasDecal('mat_racing_front_livery', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    const sq = 20;
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 6; c++) {
        if ((r + c) % 2 === 0) ctx2d.fillRect(14 + c * sq, 18 + r * sq, sq, sq);
      }
    }
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.fillRect(14, h - 22, w - 28, 8);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('PIT CREW 07', 156, 62, w - 176);
    ctx2d.fillStyle = '#C2CCD6';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('MOTORSPORT TOOL SYSTEM', 156, 94, w - 176);
  }, { width: 512, height: 128, roughness: 0.32, metalness: 0.18 });

  if (bottomDrawerMesh) {
    mountSurfaceDecal('cabinet_front_livery', bottomDrawerMesh, matFrontLivery, [L.drawerW * 0.72, 0.095 * S], {
      face: '+z',
      offsetUV: [0, -0.012 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const matRearSpec = makeCanvasDecal('mat_racing_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#23272E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION: LOCK CASTERS', w * 0.5, 58, w - 40);
    ctx2d.fillStyle = '#F4F6F9';
    ctx2d.font = '24px sans-serif';
    ctx2d.fillText('MAX LOAD 450 KG  |  PIT SPEC', w * 0.5, 98, w - 40);
  }, { width: 384, height: 128, roughness: 0.36, metalness: 0.16 });

  mountSurfaceDecal('cabinet_rear_spec_plate', lowerCabMesh, matRearSpec, [L.cabW * 0.38, 0.11 * S], {
    face: '-z',
    offsetUV: [0, -0.14 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.topBayFloorY + 0.030 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'tool', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.015 * S, L.cabD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [-L.cabW * 0.5 - 0.072 * S, L.bodyBotY + L.lowerCabH * 0.78, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_cabinet_body',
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