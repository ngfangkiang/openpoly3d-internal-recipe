// Asset: reinforced_metal_locker | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Reinforced single-bay industrial steel locker with articulated door, shelves, rear service panel & optional tactical gear.

export const meta = {
  id: 'reinforced_metal_locker',
  name: 'Reinforced Metal Locker',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'storage_cabinet', 'customizable_colorway'],
  sceneTags: ['locker', 'metal', 'industrial', 'gym', 'reinforced', 'storage', 'cabinet'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Lower locker cavity floor for storing gear bags, crates, or pickups',
    slot_1: 'Upper interior steel shelf for small props, helmets, or medkits',
    top_stack: 'Reinforced top crown surface for stacking boxes or accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_slate',
      options: ['tactical_slate', 'hazard_olive', 'industrial_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lockerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.92,
      step: 0.06
    },
    shelfCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasInteriorGear: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Tactical Slate Locker',
      values: { colorway: 'tactical_slate', accentColor: '', lockerWidth: 0.72, shelfCount: 2, hasInteriorGear: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Slim Empty Olive Locker',
      values: { colorway: 'hazard_olive', accentColor: '', lockerWidth: 0.56, shelfCount: 1, hasInteriorGear: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Loaded Red Locker',
      values: { colorway: 'industrial_red', accentColor: '', lockerWidth: 0.92, shelfCount: 3, hasInteriorGear: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Security Locker',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', lockerWidth: 0.74, shelfCount: 2, hasInteriorGear: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Multi-Shelf Empty',
      values: { colorway: 'hazard_olive', accentColor: '#FF9E2C', lockerWidth: 0.80, shelfCount: 3, hasInteriorGear: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'gym_weight_bench',
    'tactical_gear_crate',
    'heavy_steel_padlock',
    'industrial_wall_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_slate', 'hazard_olive', 'industrial_red'], 'tactical_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lockerWidth = clamp(options.lockerWidth, 0.56, 0.92, 0.72);
  const shelfCount = clampInt(options.shelfCount, 1, 3, 2);
  const hasInteriorGear = options.hasInteriorGear !== undefined ? Boolean(options.hasInteriorGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, lockerWidth, shelfCount, hasInteriorGear, openAmount, nightMode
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
    tactical_slate: { body: '#4A5563', armor: '#2C333D', hardware: '#B8C4D0', rubber: '#22262C', gear: '#6E4B32', led: '#00E5FF', stripe: '#D4A24C' },
    hazard_olive:   { body: '#4B5D46', armor: '#2D352B', hardware: '#C4B38A', rubber: '#212520', gear: '#5C4430', led: '#FF9E2C', stripe: '#E0A82E' },
    industrial_red: { body: '#A4373D', armor: '#343942', hardware: '#C2CDD8', rubber: '#23262B', gear: '#4A5566', led: '#FF9E2C', stripe: '#F0C040' }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_slate;
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = clamp(roleProfile.smoothness, 2.35, 2.65, 2.55);

  const S = 1.0;
  const lockerW = lockerWidth * S;
  const lockerH = 1.88 * S;
  const lockerD = 0.58 * S;
  const footH = 0.045 * S;
  const plinthH = 0.085 * S;
  const crownH = 0.062 * S;
  const bodyH = lockerH - footH - plinthH - crownH;
  const wallThick = 0.042 * S;
  const recessDepth = lockerD - 0.048 * S;
  const innerW = lockerW - wallThick * 2;
  const innerH = bodyH - wallThick * 2;
  const bodyBottomY = footH + plinthH;
  const bodyCenterY = bodyBottomY + bodyH * 0.5;
  const bodyTopY = bodyBottomY + bodyH;
  const doorW = innerW + 0.028 * S;
  const doorH = innerH + 0.028 * S;
  const doorThick = 0.036 * S;
  const doorHingeX = -doorW * 0.5;
  const doorHingeY = bodyCenterY;
  const doorHingeZ = lockerD * 0.5 + 0.004 * S;
  const shelfThick = 0.024 * S;
  const topShelfY = bodyTopY - 0.34 * S;

  const L = strictLayout({
    S, lockerW, lockerH, lockerD, footH, plinthH, crownH, bodyH,
    wallThick, recessDepth, innerW, innerH, bodyBottomY, bodyCenterY, bodyTopY,
    doorW, doorH, doorThick, doorHingeX, doorHingeY, doorHingeZ, shelfThick, topShelfY,
    shelfCount, hasInteriorGear
  });

  const matBody = makeMat('mat_locker_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.76,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matArmor = makeMat('mat_locker_armor', 'secondary_trim', {
    color: pal.armor, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84,
    microKind: 'metal', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_locker_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_locker_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microKind: 'rubber'
  });
  const matGear = makeMat('mat_locker_gear', 'cloth_accent', {
    color: pal.gear, roughness: 0.76, metalness: 0.04,
    microKind: 'leather'
  });
  const matLed = makeMat('mat_locker_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_locker_body) matByName.mat_locker_body.color.set(p.body);
    if (matByName.mat_locker_armor) matByName.mat_locker_armor.color.set(p.armor);
    if (matByName.mat_locker_hardware) matByName.mat_locker_hardware.color.set(p.hardware);
    if (matByName.mat_locker_rubber) matByName.mat_locker_rubber.color.set(p.rubber);
    if (matByName.mat_locker_gear) matByName.mat_locker_gear.color.set(p.gear);
    if (matByName.mat_locker_led) {
      matByName.mat_locker_led.color.set(gHex);
      setDayEmissive(matByName.mat_locker_led, gHex, 0.22);
      setNightEmissive(matByName.mat_locker_led, gHex, 1.45);
    }
  });

  const bodyGeo = makeRecessedPanel(L.lockerW, L.bodyH, L.lockerD, L.wallThick, L.recessDepth, 0.012 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('locker_main_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lockerW - 0.026 * S, L.plinthH, L.lockerD - 0.026 * S, 0.010 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('locker_base_plinth', plinthGeo, matArmor));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rFoot = 0.036 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 0.96, L.footH * 0.65], [rFoot * 0.72, L.footH], [0, L.footH]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const f = makeMesh(`locker_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      f.position.set(sx * (L.lockerW * 0.5 - 0.075 * S), 0, sz * (L.lockerD * 0.5 - 0.075 * S));
      animGroup.add(f);
    }
  }
  footGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lockerW + 0.032 * S, L.crownH, L.lockerD + 0.032 * S, 0.014 * S, 2, smooth, 0.96));
  const crownMesh = markNamedPart(makeMesh('locker_top_crown', crownGeo, matArmor));
  crownMesh.position.set(0, L.bodyTopY + L.crownH * 0.5, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const roofPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lockerW * 0.72, 0.016 * S, L.lockerD * 0.68, 0.006 * S, 1, smooth));
  const roofPlate = makeMesh('locker_top_reinforce_plate', roofPlateGeo, matBody);
  roofPlate.position.set(0, L.bodyTopY + L.crownH + 0.008 * S, 0);
  animGroup.add(roofPlate);
  roofPlateGeo.dispose();

  const liftEyeGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
  for (const sx of [-1, 1]) {
    const eye = makeMesh(`locker_lift_eye_${sx > 0 ? 'l' : 'r'}`, liftEyeGeo, matHardware);
    eye.position.set(sx * (L.lockerW * 0.5 - 0.065 * S), L.bodyTopY + L.crownH + 0.014 * S, 0);
    eye.rotation.y = Math.PI * 0.5;
    animGroup.add(eye);
  }
  liftEyeGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.bodyH - 0.016 * S, 0.052 * S, 0.010 * S, 2, smooth));
  const bumperGeo = makeRoundedBox(0.062 * S, 0.085 * S, 0.062 * S, 0.012 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.lockerW * 0.5 - 0.014 * S);
      const cz = sz * (L.lockerD * 0.5 - 0.014 * S);
      const post = makeMesh(`locker_corner_${tag}`, cornerGeo, matArmor);
      post.position.set(cx, L.bodyCenterY, cz);
      animGroup.add(post);

      const bumpLow = makeMesh(`locker_bumper_low_${tag}`, bumperGeo, matRubber);
      bumpLow.position.set(cx, L.bodyBottomY + 0.065 * S, cz);
      const bumpTop = makeMesh(`locker_bumper_top_${tag}`, bumperGeo, matRubber);
      bumpTop.position.set(cx, L.bodyTopY - 0.065 * S, cz);
      animGroup.add(bumpLow, bumpTop);
    }
  }
  cornerGeo.dispose();
  bumperGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.044 * S, L.lockerD - 0.14 * S, 0.006 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const [ri, ry] of [L.bodyBottomY + 0.36 * S, L.bodyCenterY, L.bodyTopY - 0.36 * S].entries()) {
      const rib = makeMesh(`locker_side_rib_${sideTag}_${ri + 1}`, sideRibGeo, matArmor);
      rib.position.set(sx * (L.lockerW * 0.5 + 0.008 * S), ry, 0);
      animGroup.add(rib);
    }
  }
  sideRibGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(L.lockerW - 0.14 * S, L.bodyH * 0.78, 0.026 * S, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('locker_rear_service_panel', rearPanelGeo, matArmor));
  rearPanel.position.set(0, L.bodyCenterY, -L.lockerD * 0.5 - 0.010 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const rearVentGeo = makeRoundedBox(L.lockerW * 0.44, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  for (let vi = 0; vi < 4; vi++) {
    const slat = makeMesh(`locker_rear_vent_${vi + 1}`, rearVentGeo, matHardware);
    slat.position.set(0, L.bodyTopY - 0.28 * S - vi * 0.038 * S, -L.lockerD * 0.5 - 0.018 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  rearVentGeo.dispose();

  const anchorBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.055 * S, 0.022 * S, 0.006 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    const br = makeMesh(`locker_rear_anchor_${sx > 0 ? 'l' : 'r'}`, anchorBracketGeo, matHardware);
    br.position.set(sx * (L.lockerW * 0.30), L.bodyTopY - 0.10 * S, -L.lockerD * 0.5 - 0.014 * S);
    animGroup.add(br);
  }
  anchorBracketGeo.dispose();

  const floorMatGeo = makeRoundedBox(L.innerW - 0.016 * S, 0.012 * S, L.recessDepth - 0.024 * S, 0.004 * S, 1, 2.5);
  const floorMat = makeMesh('locker_interior_mat', floorMatGeo, matRubber);
  floorMat.position.set(0, L.bodyBottomY + L.wallThick + 0.006 * S, -L.lockerD * 0.5 + 0.048 * S + (L.recessDepth - 0.024 * S) * 0.5);
  animGroup.add(floorMat);
  floorMatGeo.dispose();

  const shelfYs = L.shelfCount === 1
    ? [L.topShelfY]
    : L.shelfCount === 2
      ? [L.topShelfY, L.bodyBottomY + 0.54 * S]
      : [L.topShelfY, L.bodyCenterY + 0.04 * S, L.bodyBottomY + 0.44 * S];

  const shelfD = L.recessDepth - 0.028 * S;
  const shelfZ = -L.lockerD * 0.5 + 0.048 * S + shelfD * 0.5;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.010 * S, L.shelfThick, shelfD, 0.006 * S, 1, smooth));
  const railGeo = makeRoundedBox(0.016 * S, 0.022 * S, shelfD - 0.04 * S, 0.004 * S, 1, 2.5);

  for (const [si, sy] of shelfYs.entries()) {
    const shelf = markNamedPart(makeMesh(`locker_shelf_${si + 1}`, shelfGeo, matArmor));
    shelf.position.set(0, sy, shelfZ);
    animGroup.add(shelf);
    for (const sx of [-1, 1]) {
      const rail = makeMesh(`locker_shelf_rail_${si + 1}_${sx > 0 ? 'l' : 'r'}`, railGeo, matHardware);
      rail.position.set(sx * (L.innerW * 0.5 - 0.010 * S), sy - L.shelfThick * 0.5 - 0.010 * S, shelfZ);
      animGroup.add(rail);
    }
  }
  shelfGeo.dispose();
  railGeo.dispose();

  const rodY = L.topShelfY - 0.095 * S;
  makeStrutBetween('locker_coat_rod', [-L.innerW * 0.5 + 0.008 * S, rodY, shelfZ], [L.innerW * 0.5 - 0.008 * S, rodY, shelfZ], 0.011 * S, matHardware, {
    parent: animGroup, embed: 0.012 * S
  });

  const interiorLedBar = makeMesh('locker_interior_led_bar', makeRoundedBox(L.innerW * 0.52, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.4), matLed, false);
  interiorLedBar.position.set(0, L.bodyTopY - L.wallThick - 0.008 * S, L.lockerD * 0.5 - 0.14 * S);
  animGroup.add(interiorLedBar);

  if (L.hasInteriorGear) {
    const crateW = Math.min(L.innerW * 0.66, 0.38 * S);
    const crateH = 0.22 * S;
    const crateD = 0.30 * S;
    const crateY = L.bodyBottomY + L.wallThick + 0.012 * S + crateH * 0.5;
    const crateMesh = markNamedPart(makeMesh('locker_interior_crate', bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.014 * S, 2, 2.4)), matGear));
    crateMesh.position.set(-L.innerW * 0.06, crateY, shelfZ + 0.02 * S);
    crateMesh.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(crateMesh);

    const crateLid = makeMesh('locker_interior_crate_lid', bakeConvexEdgeHighlight(makeRoundedBox(crateW + 0.014 * S, 0.034 * S, crateD + 0.014 * S, 0.008 * S, 1, 2.5)), matArmor);
    crateLid.position.set(-L.innerW * 0.06, crateY + crateH * 0.5 + 0.010 * S, shelfZ + 0.02 * S);
    crateLid.rotation.y = crateMesh.rotation.y;
    animGroup.add(crateLid);

    const rCanister = 0.056 * S;
    const canisterGeo = makeLatheProfile([
      [0, 0], [rCanister, 0], [rCanister, 0.17 * S], [rCanister * 0.72, 0.20 * S], [rCanister * 0.42, 0.20 * S], [rCanister * 0.42, 0.225 * S], [0, 0.225 * S]
    ], 12);
    const canister = markNamedPart(makeMesh('locker_top_canister', canisterGeo, matHardware));
    canister.position.set(L.innerW * 0.22, L.topShelfY + L.shelfThick * 0.5, shelfZ + 0.02 * S);
    animGroup.add(canister);
    canisterGeo.dispose();

    const kitMesh = makeMesh('locker_top_pouch', makeRoundedBox(0.18 * S, 0.095 * S, 0.14 * S, 0.016 * S, 2, 2.2), matGear);
    kitMesh.position.set(-L.innerW * 0.18, L.topShelfY + L.shelfThick * 0.5 + 0.0475 * S, shelfZ - 0.02 * S);
    kitMesh.rotation.y = 0.06;
    animGroup.add(kitMesh);

    makeStrutBetween('locker_side_utility_rail', [L.lockerW * 0.5 + 0.036 * S, L.bodyCenterY + 0.18 * S, -0.14 * S], [L.lockerW * 0.5 + 0.036 * S, L.bodyCenterY + 0.18 * S, 0.14 * S], 0.010 * S, matHardware, {
      parent: animGroup, embed: 0.005 * S
    });
    for (const sz of [-0.14 * S, 0.14 * S]) {
      makeStrutBetween(`locker_side_rail_post_${sz > 0 ? 'f' : 'b'}`, [L.lockerW * 0.5 - 0.010 * S, L.bodyCenterY + 0.18 * S, sz], [L.lockerW * 0.5 + 0.038 * S, L.bodyCenterY + 0.18 * S, sz], 0.009 * S, matArmor, {
        parent: animGroup, embed: 0.008 * S
      });
    }
  }

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorHingeY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.012 * S, 2, smooth));
  const doorMesh = markNamedPart(makeMesh('locker_door_leaf', doorGeo, matBody));
  doorMesh.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const rHinge = 0.015 * S;
  const hingeGeo = makeLatheProfile([[0, -0.042 * S], [rHinge, -0.042 * S], [rHinge, 0.042 * S], [0, 0.042 * S]], 10);
  for (const [hi, hy] of [L.doorH * 0.36, 0, -L.doorH * 0.36].entries()) {
    const hinge = makeMesh(`locker_hinge_${hi + 1}`, hingeGeo, matHardware);
    hinge.position.set(0.002 * S, hy, L.doorThick * 0.55);
    doorOffset.add(hinge);
  }
  hingeGeo.dispose();

  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.048 * S, 0.056 * S, 0.020 * S, 0.006 * S, 1, smooth));
  const rRivet = 0.008 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const [bi, by] of [L.doorH * 0.42, -L.doorH * 0.02, -L.doorH * 0.42].entries()) {
    const bar = makeMesh(`locker_door_armor_bar_${bi + 1}`, barGeo, matArmor);
    bar.position.set(L.doorW * 0.5, by, L.doorThick + 0.008 * S);
    doorOffset.add(bar);
    for (const rx of [0.065 * S, L.doorW - 0.065 * S]) {
      const rv = makeMesh(`locker_door_rivet_${bi + 1}_${rx < L.doorW * 0.5 ? 'l' : 'r'}`, rivetGeo, matHardware);
      rv.position.set(rx, by, L.doorThick + 0.018 * S);
      doorOffset.add(rv);
    }
  }
  barGeo.dispose();
  rivetGeo.dispose();

  const ventW = L.doorW * 0.62;
  const ventFrameGeo = makeRecessedPanel(ventW, 0.16 * S, 0.018 * S, 0.016 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
  const slatGeo = makeRoundedBox(ventW - 0.042 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  for (const [vi, vy] of [L.doorH * 0.30, -L.doorH * 0.28].entries()) {
    const vf = makeMesh(`locker_vent_frame_${vi + 1}`, ventFrameGeo, matArmor);
    vf.position.set(L.doorW * 0.5, vy, L.doorThick + 0.007 * S);
    doorOffset.add(vf);
    for (let si = 0; si < 4; si++) {
      const sl = makeMesh(`locker_vent_slat_${vi + 1}_${si + 1}`, slatGeo, matHardware);
      sl.position.set(L.doorW * 0.5, vy + 0.045 * S - si * 0.030 * S, L.doorThick + 0.012 * S);
      sl.rotation.x = -0.32;
      doorOffset.add(sl);
    }
  }
  ventFrameGeo.dispose();
  slatGeo.dispose();

  const plaqueW = L.doorW * 0.56;
  const plaqueH = 0.135 * S;
  const plaqueFrame = markNamedPart(makeMesh('locker_id_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.005 * S, 1, smooth)), matArmor));
  plaqueFrame.position.set(L.doorW * 0.5, L.doorH * 0.13, L.doorThick + 0.007 * S);
  doorOffset.add(plaqueFrame);

  const matStencilDecal = makeCanvasDecal('mat_locker_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillRect(16, 16, w - 32, 18);
    ctx2d.fillStyle = '#EEF4FA';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT-07', w * 0.5, h * 0.62, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('locker_id_decal', plaqueFrame, matStencilDecal, [plaqueW * 0.90, plaqueH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  const handleX = L.doorW - 0.072 * S;
  const handleY = -0.02 * S;
  const handlePocket = markNamedPart(makeMesh('locker_handle_pocket', makeRecessedPanel(0.088 * S, 0.24 * S, 0.022 * S, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' }), matArmor));
  handlePocket.position.set(handleX, handleY, L.doorThick + 0.009 * S);
  doorOffset.add(handlePocket);

  const handleBar = makeMesh('locker_handle_bar', makeRoundedBox(0.020 * S, 0.145 * S, 0.022 * S, 0.007 * S, 1, 2.4), matRubber);
  handleBar.position.set(handleX, handleY - 0.015 * S, L.doorThick + 0.042 * S);
  doorOffset.add(handleBar);
  for (const sy of [-0.056 * S, 0.056 * S]) {
    makeStrutBetween(`locker_handle_post_${sy > 0 ? 't' : 'b'}`, [handleX, handleY - 0.015 * S + sy, L.doorThick + 0.006 * S], [handleX, handleY - 0.015 * S + sy, L.doorThick + 0.042 * S], 0.008 * S, matHardware, {
      parent: doorOffset, embed: 0.006 * S
    });
  }

  const keypadLed = makeMesh('locker_status_led', makeRoundedBox(0.036 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4), matLed, false);
  keypadLed.position.set(handleX, handleY + 0.082 * S, L.doorThick + 0.022 * S);
  doorOffset.add(keypadLed);

  if (L.hasInteriorGear) {
    const padlockBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.026 * S, 0.024 * S], [0.026 * S, 0.024 * S], [0.026 * S, -0.028 * S], [-0.026 * S, -0.028 * S]],
      0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const padlockBody = markNamedPart(makeMesh('locker_padlock_body', padlockBodyGeo, matHardware));
    padlockBody.position.set(handleX, handleY - 0.135 * S, L.doorThick + 0.032 * S);
    doorOffset.add(padlockBody);
    padlockBodyGeo.dispose();

    const shackle = makeMesh('locker_padlock_shackle', new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12, Math.PI), matHardware);
    shackle.position.set(handleX, handleY - 0.110 * S, L.doorThick + 0.032 * S);
    doorOffset.add(shackle);
  }

  addSocket('interior_socket', animGroup, [0, L.bodyBottomY + L.wallThick + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.topShelfY + L.shelfThick * 0.5, shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.bodyTopY + L.crownH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_locker_body',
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