// Asset: siege_powder_cart | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'siege_powder_cart',
  name: 'Siege Powder Cart',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'destructible_hazard', 'customizable_colorway'],
  sceneTags: ['siege', 'medieval', 'gunpowder', 'cart', 'explosive', 'keg', 'hazard', 'destructible'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of cart bed cavity for extra powder kegs, crates, or fuse pickups',
    top_stack: 'Top center of blast-cover lid for stacking sandbags, lanterns, or small props',
    slot_1: 'Front tow-yoke hitch ring for attaching draft harnesses or pull ropes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'siege_oak',
      options: ['siege_oak', 'iron_bastion', 'crimson_bastion']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartLength: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.05,
      max: 1.55,
      step: 0.05
    },
    hasStormLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.6,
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
      label: 'Siege Oak Powder Cart',
      values: { colorway: 'siege_oak', accentColor: '', cartLength: 1.28, hasStormLantern: true, openAmount: 0.6, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sealed Munitions Cart',
      values: { colorway: 'iron_bastion', accentColor: '', cartLength: 1.05, hasStormLantern: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Siege Sapper Wagon',
      values: { colorway: 'crimson_bastion', accentColor: '', cartLength: 1.55, hasStormLantern: true, openAmount: 0.8, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Raid Lit Fuse Cart',
      values: { colorway: 'iron_bastion', accentColor: '#FF9E2C', cartLength: 1.30, hasStormLantern: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Armored Bastion Powder Cart',
      values: { colorway: 'crimson_bastion', accentColor: '#FF3B6B', cartLength: 1.45, hasStormLantern: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'black_powder_keg_cluster',
    'siege_battering_ram',
    'wooden_barricade_spikes',
    'iron_siege_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['siege_oak', 'iron_bastion', 'crimson_bastion'], 'siege_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartLength = clamp(options.cartLength, 1.05, 1.55, 1.28);
  const hasStormLantern = options.hasStormLantern !== undefined ? Boolean(options.hasStormLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.6);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartLength, hasStormLantern, openAmount, nightMode, scale: scaleVal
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
    siege_oak:       { wood: '#8E5E35', darkWood: '#5D3B20', kegWood: '#7A4C28', iron: '#383F49', brass: '#D4A24C', rope: '#C8A977', ember: '#FF9E2C', decalBg: '#2E2218', decalFg: '#F2B83B' },
    iron_bastion:    { wood: '#5A4A3D', darkWood: '#3D3229', kegWood: '#68462C', iron: '#2B313B', brass: '#B6965A', rope: '#B59B72', ember: '#FF6B2C', decalBg: '#22262E', decalFg: '#E6A835' },
    crimson_bastion: { wood: '#7D3B32', darkWood: '#4E2620', kegWood: '#6E4226', iron: '#353A44', brass: '#E2B24E', rope: '#CFAF7E', ember: '#FF3B6B', decalBg: '#3A1916', decalFg: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.siege_oak;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rWheel = 0.36 * S;
  const wheelTireW = 0.088 * S;
  const bedW = 0.86 * S;
  const bedL = cartLength * S;
  const bedH = 0.34 * S;
  const bedWallT = 0.052 * S;
  const axleY = rWheel;
  const axleZ = -0.04 * S;
  const bedBottomY = axleY + 0.055 * S;
  const bedCenterY = bedBottomY + bedH * 0.5;
  const bedTopY = bedBottomY + bedH;
  const bedFloorY = bedTopY - bedH * 0.78;
  const wheelTrackHalfX = bedW * 0.5 + wheelTireW * 0.5 + 0.055 * S;
  const shaftExtendZ = 0.64 * S;
  const lidH = 0.11 * S;
  const archH = 0.14 * S;
  const lidHingeY = bedTopY;
  const lidHingeZ = -bedL * 0.5;
  const kegH = 0.34 * S;
  const rKegBelly = 0.148 * S;
  const rKegEnd = 0.118 * S;
  const kegCount = cartLength >= 1.40 ? 4 : cartLength <= 1.12 ? 2 : 3;

  const L = strictLayout({
    S, rWheel, wheelTireW, bedW, bedL, bedH, bedWallT,
    axleY, axleZ, bedBottomY, bedCenterY, bedTopY, bedFloorY,
    wheelTrackHalfX, shaftExtendZ, lidH, archH, lidHingeY, lidHingeZ,
    kegH, rKegBelly, rKegEnd, kegCount, hasStormLantern
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_cart_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.02, aoAxis: 'radial_y', weathering: 'subtle'
  });
  const matKegWood = makeMat('mat_keg_wood', 'wood_natural', {
    color: pal.kegWood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_cart_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matEmber = makeMat('mat_fuse_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.10,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.28,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.siege_oak;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_dark_wood) matByName.mat_cart_dark_wood.color.set(p.darkWood);
    if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.darkWood);
    if (matByName.mat_keg_wood) matByName.mat_keg_wood.color.set(p.kegWood);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_rope) matByName.mat_cart_rope.color.set(p.rope);
    if (matByName.mat_fuse_ember) {
      matByName.mat_fuse_ember.color.set(eHex);
      setDayEmissive(matByName.mat_fuse_ember, eHex, 0.28);
      setNightEmissive(matByName.mat_fuse_ember, eHex, 1.65);
    }
  });

  // 1. Hollow Cart Bed
  const bedGeo = makeRecessedPanel(L.bedW, L.bedH, L.bedL, L.bedWallT, L.bedH * 0.78, 0.016 * S, { upAxis: '+y' });
  const bedMesh = markNamedPart(makeMesh('cart_bed', bedGeo, matWood));
  bedMesh.position.set(0, L.bedCenterY, 0);
  animGroup.add(bedMesh);
  bedGeo.dispose();

  // Undercarriage bolster & axle
  const bolsterGeo = makeRoundedBox(L.bedW * 0.94, 0.075 * S, 0.14 * S, 0.014 * S, 2, smoothVal);
  const bolster = markNamedPart(makeMesh('cart_axle_bolster', bolsterGeo, matDarkWood));
  bolster.position.set(0, L.axleY + 0.025 * S, L.axleZ);
  animGroup.add(bolster);
  bolsterGeo.dispose();

  const axleShaft = markNamedPart(makeStrutBetween(
    'cart_axle_shaft',
    [-(L.wheelTrackHalfX + 0.04 * S), L.axleY, L.axleZ],
    [+(L.wheelTrackHalfX + 0.04 * S), L.axleY, L.axleZ],
    [0.032 * S, 0.032 * S],
    matIron,
    { embed: 0.0, radialSeg: 10, parent: animGroup }
  ));

  // Longitudinal stringers extending forward as pulling shafts
  const shaftTotalL = L.bedL + L.shaftExtendZ;
  const shaftGeo = makeRoundedBox(0.064 * S, 0.068 * S, shaftTotalL, 0.014 * S, 2, smoothVal);
  const shaftX = L.bedW * 0.31;
  const shaftCenterZ = L.shaftExtendZ * 0.5;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const shaft = markNamedPart(makeMesh(`cart_pull_shaft_${tag}`, shaftGeo, matDarkWood));
    shaft.position.set(sx * shaftX, L.bedBottomY - 0.022 * S, shaftCenterZ);
    animGroup.add(shaft);

    const tipCap = makeMesh(`cart_shaft_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.076 * S, 0.075 * S, 0.010 * S, 1, 2.8)), matIron);
    tipCap.position.set(sx * shaftX, L.bedBottomY - 0.022 * S, L.bedL * 0.5 + L.shaftExtendZ - 0.028 * S);
    animGroup.add(tipCap);
  }
  shaftGeo.dispose();

  // Front crossbar yoke & tow ring
  const yokeGeo = makeRoundedBox(shaftX * 2 + 0.14 * S, 0.056 * S, 0.064 * S, 0.014 * S, 2, smoothVal);
  const yoke = markNamedPart(makeMesh('cart_tow_yoke', yokeGeo, matDarkWood));
  yoke.position.set(0, L.bedBottomY + 0.022 * S, L.bedL * 0.5 + L.shaftExtendZ - 0.09 * S);
  animGroup.add(yoke);
  yokeGeo.dispose();

  const towRing = makeMesh('cart_tow_ring', new THREE.TorusGeometry(0.048 * S, 0.012 * S, 8, 16), matIron);
  towRing.rotation.x = Math.PI * 0.5;
  towRing.position.set(0, L.bedBottomY + 0.022 * S, L.bedL * 0.5 + L.shaftExtendZ - 0.025 * S);
  animGroup.add(towRing);

  // Front support kickstand legs resting at y = 0
  const footH = 0.024 * S;
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, footH, 0.105 * S, 0.008 * S, 1, 2.8));
  const kickTopZ = L.bedL * 0.42;
  const kickBotZ = L.bedL * 0.48;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `cart_kickstand_leg_${tag}`,
      [sx * shaftX, L.bedBottomY - 0.02 * S, kickTopZ],
      [sx * shaftX, footH, kickBotZ],
      [0.026 * S, 0.022 * S],
      matDarkWood,
      { embedA: 0.025 * S, embedB: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    const pad = makeMesh(`cart_kickstand_foot_${tag}`, footGeo, matIron);
    pad.position.set(sx * shaftX, footH * 0.5, kickBotZ);
    animGroup.add(pad);
  }
  footGeo.dispose();
  makeStrutBetween(
    'cart_kickstand_brace',
    [-shaftX, L.bedBottomY * 0.42, (kickTopZ + kickBotZ) * 0.5],
    [+shaftX, L.bedBottomY * 0.42, (kickTopZ + kickBotZ) * 0.5],
    [0.015 * S, 0.015 * S],
    matIron,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );

  // Corner iron brackets, side ribs, rivets, rear latch & hinges
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.bedH + 0.016 * S, 0.056 * S, 0.010 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const sideRibGeo = makeRoundedBox(0.026 * S, L.bedH - 0.024 * S, 0.048 * S, 0.007 * S, 1, 2.8);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const endTag = sz > 0 ? 'f' : 'b';
      const bracket = makeMesh(`cart_corner_${sideTag}_${endTag}`, cornerGeo, matIron);
      bracket.position.set(sx * (L.bedW * 0.5 - 0.014 * S), L.bedCenterY, sz * (L.bedL * 0.5 - 0.014 * S));
      animGroup.add(bracket);

      const rivetTop = makeMesh(`cart_rivet_top_${sideTag}_${endTag}`, rivetGeo, matBrass);
      rivetTop.position.set(sx * (L.bedW * 0.5 + 0.015 * S), L.bedTopY - 0.045 * S, sz * (L.bedL * 0.5 - 0.018 * S));
      animGroup.add(rivetTop);

      const rivetBot = makeMesh(`cart_rivet_bot_${sideTag}_${endTag}`, rivetGeo, matBrass);
      rivetBot.position.set(sx * (L.bedW * 0.5 + 0.015 * S), L.bedBottomY + 0.045 * S, sz * (L.bedL * 0.5 - 0.018 * S));
      animGroup.add(rivetBot);
    }

    for (const [rIdx, rz] of [-L.bedL * 0.24, +L.bedL * 0.24].entries()) {
      const rib = makeMesh(`cart_side_rib_${sideTag}_${rIdx + 1}`, sideRibGeo, matDarkWood);
      rib.position.set(sx * (L.bedW * 0.5 + 0.006 * S), L.bedCenterY, rz);
      animGroup.add(rib);
    }

    makeStrutBetween(
      `cart_bed_brace_${sideTag}`,
      [sx * (L.bedW * 0.34), L.axleY + 0.02 * S, L.axleZ],
      [sx * (L.bedW * 0.49), L.bedCenterY - 0.04 * S, L.axleZ],
      [0.016 * S, 0.016 * S],
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }
  cornerGeo.dispose(); rivetGeo.dispose(); sideRibGeo.dispose();

  // Rear tailgate iron strap hinges & latch bar (back_34 detail)
  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.72, 0.036 * S, 0.024 * S, 0.007 * S, 1, 2.8));
  const rearBar = makeMesh('cart_rear_latch_bar', rearBarGeo, matIron);
  rearBar.position.set(0, L.bedCenterY + 0.03 * S, -(L.bedL * 0.5 + 0.012 * S));
  animGroup.add(rearBar);
  rearBarGeo.dispose();

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.11 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  for (const [hIdx, hx] of [-L.bedW * 0.28, L.bedW * 0.28].entries()) {
    const hinge = makeMesh(`cart_rear_hinge_${hIdx + 1}`, hingeGeo, matBrass);
    hinge.position.set(hx, L.bedTopY - 0.02 * S, -(L.bedL * 0.5 + 0.012 * S));
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // 2. Spoked Wooden Siege Wheels (wheel_l_pivot, wheel_r_pivot)
  const rRimOuter = L.rWheel - 0.018 * S;
  const rRimInner = L.rWheel - 0.072 * S;
  const halfTireW = L.wheelTireW * 0.5;
  const felloeGeo = makeLatheProfile([
    [rRimInner, -halfTireW * 0.92],
    [rRimOuter, -halfTireW * 0.92],
    [rRimOuter, +halfTireW * 0.92],
    [rRimInner, +halfTireW * 0.92],
    [rRimInner, -halfTireW * 0.92]
  ], 22, null, 40);
  const tireGeo = makeLatheProfile([
    [rRimOuter - 0.004 * S, -halfTireW],
    [L.rWheel, -halfTireW * 0.88],
    [L.rWheel, +halfTireW * 0.88],
    [rRimOuter - 0.004 * S, +halfTireW],
    [rRimOuter - 0.004 * S, -halfTireW]
  ], 22, null, 40);
  const hubGeo = makeLatheProfile([
    [0, -halfTireW * 1.45],
    [0.068 * S, -halfTireW * 1.45],
    [0.088 * S, -halfTireW * 0.75],
    [0.088 * S, +halfTireW * 0.75],
    [0.068 * S, +halfTireW * 1.45],
    [0, +halfTireW * 1.45]
  ], 14, null, 45);
  const capGeo = makeLatheProfile([
    [0, 0],
    [0.052 * S, 0],
    [0.044 * S, 0.036 * S],
    [0, 0.044 * S]
  ], 12, null, 40);

  const spokeCount = 8;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sx * L.wheelTrackHalfX, L.axleY, L.axleZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const felloe = makeMesh(`wheel_felloe_${tag}`, felloeGeo, matWheelWood);
    felloe.rotation.z = Math.PI * 0.5;
    wheelPivot.add(felloe);

    const tire = makeMesh(`wheel_tire_${tag}`, tireGeo, matWheelIron);
    tire.rotation.z = Math.PI * 0.5;
    wheelPivot.add(tire);

    const hub = makeMesh(`wheel_hub_${tag}`, hubGeo, matWheelWood);
    hub.rotation.z = Math.PI * 0.5;
    wheelPivot.add(hub);

    const cap = makeMesh(`wheel_cap_${tag}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (halfTireW * 1.38), 0, 0);
    wheelPivot.add(cap);

    for (let si = 0; si < spokeCount; si++) {
      const ang = (si / spokeCount) * Math.PI * 2;
      const sy = Math.cos(ang);
      const sz = Math.sin(ang);
      makeStrutBetween(
        `wheel_spoke_${tag}_${si + 1}`,
        [0, sy * 0.065 * S, sz * 0.065 * S],
        [0, sy * (rRimInner + 0.016 * S), sz * (rRimInner + 0.016 * S)],
        [0.022 * S, 0.017 * S],
        matWheelWood,
        { embed: 0.015 * S, radialSeg: 8, parent: wheelPivot }
      );
    }
  }
  felloeGeo.dispose(); tireGeo.dispose(); hubGeo.dispose(); capGeo.dispose();

  // 3. Gunpowder Keg Cluster (Sum-of-Radii Spaced Inside Hollow Bed)
  const kegGeo = makeLatheProfile([
    [0, 0],
    [L.rKegEnd * 0.88, 0],
    [L.rKegEnd, 0.014 * S],
    [L.rKegBelly * 0.96, L.kegH * 0.25],
    [L.rKegBelly, L.kegH * 0.50],
    [L.rKegBelly * 0.96, L.kegH * 0.75],
    [L.rKegEnd, L.kegH - 0.014 * S],
    [L.rKegEnd * 0.84, L.kegH],
    [L.rKegEnd * 0.78, L.kegH - 0.018 * S],
    [0, L.kegH - 0.018 * S]
  ], 16, null, 45);
  const hoopGeo = makeLatheProfile([
    [L.rKegBelly * 0.94, -0.014 * S],
    [L.rKegBelly * 1.03, -0.014 * S],
    [L.rKegBelly * 1.03, +0.014 * S],
    [L.rKegBelly * 0.94, +0.014 * S],
    [L.rKegBelly * 0.94, -0.014 * S]
  ], 16, null, 35);
  const bungGeo = new THREE.CylinderGeometry(0.016 * S, 0.019 * S, 0.026 * S, 8);

  const kegLayouts = {
    2: [[-0.175 * S, -0.14 * S], [+0.175 * S, +0.14 * S]],
    3: [[-0.175 * S, -0.22 * S], [+0.175 * S, -0.16 * S], [0.0, +0.20 * S]],
    4: [[-0.175 * S, -0.26 * S], [+0.175 * S, -0.22 * S], [-0.175 * S, +0.22 * S], [+0.175 * S, +0.26 * S]]
  };
  const kegCoords = kegLayouts[L.kegCount] || kegLayouts[3];

  for (const [kIdx, [kx, kz]] of kegCoords.entries()) {
    const kegGroup = makeOffsetGroup(animGroup, `powder_keg_${kIdx + 1}`, {
      rot: [0, (rand() - 0.5) * 0.6, 0],
      pos: [kx, L.bedFloorY, kz]
    });
    const kBody = markNamedPart(makeMesh(`powder_keg_body_${kIdx + 1}`, kegGeo, matKegWood));
    kegGroup.add(kBody);

    for (const [hIdx, hy] of [L.kegH * 0.24, L.kegH * 0.76].entries()) {
      const hoop = makeMesh(`powder_keg_hoop_${kIdx + 1}_${hIdx + 1}`, hoopGeo, matIron);
      hoop.position.set(0, hy, 0);
      kegGroup.add(hoop);
    }

    const bung = makeMesh(`powder_keg_bung_${kIdx + 1}`, bungGeo, matBrass);
    bung.position.set(0.032 * S, L.kegH - 0.012 * S, 0.022 * S);
    kegGroup.add(bung);
  }
  kegGeo.dispose(); hoopGeo.dispose(); bungGeo.dispose();

  // Braided slow-match fuse from front keg to front rim + glowing ember tip
  const frontKeg = kegCoords[kegCoords.length - 1];
  const fuseTipPos = [frontKeg[0] * 0.4, L.bedTopY + 0.045 * S, L.bedL * 0.5 + 0.065 * S];
  const fusePts = [
    [frontKeg[0] + 0.02 * S, L.bedFloorY + L.kegH - 0.015 * S, frontKeg[1] + 0.02 * S],
    [frontKeg[0] * 0.7, L.bedFloorY + L.kegH + 0.03 * S, (frontKeg[1] + L.bedL * 0.5) * 0.5],
    [frontKeg[0] * 0.5, L.bedTopY + 0.032 * S, L.bedL * 0.5 - 0.01 * S],
    fuseTipPos
  ];
  const fuseGeo = makeTaperedTube(fusePts, [0.011 * S, 0.010 * S, 0.010 * S, 0.008 * S], 14, 8, { capEnds: true });
  const fuseMesh = markNamedPart(makeMesh('cart_powder_fuse', fuseGeo, matRope));
  animGroup.add(fuseMesh);
  fuseGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const emberMesh = markNamedPart(makeMesh('cart_fuse_ember', emberGeo, matEmber, false));
  emberMesh.position.set(fuseTipPos[0], fuseTipPos[1], fuseTipPos[2]);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  // Exterior asymmetric right-side gear: coiled rope & wooden powder rammer
  const ropeCoil = makeMesh('cart_side_rope_coil', new THREE.TorusGeometry(0.082 * S, 0.018 * S, 8, 16), matRope);
  ropeCoil.rotation.y = Math.PI * 0.5;
  ropeCoil.position.set(-(L.bedW * 0.5 + 0.024 * S), L.bedCenterY + 0.02 * S, L.bedL * 0.34);
  animGroup.add(ropeCoil);

  const ropePeg = makeMesh('cart_rope_peg', new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.055 * S, 8), matIron);
  ropePeg.rotation.z = Math.PI * 0.5;
  ropePeg.position.set(-(L.bedW * 0.5 + 0.018 * S), L.bedCenterY + 0.088 * S, L.bedL * 0.34);
  animGroup.add(ropePeg);

  makeStrutBetween(
    'cart_powder_rammer',
    [-(L.bedW * 0.5 + 0.028 * S), L.bedBottomY + 0.085 * S, -L.bedL * 0.42],
    [-(L.bedW * 0.5 + 0.028 * S), L.bedBottomY + 0.085 * S, +L.bedL * 0.16],
    [0.014 * S, 0.014 * S],
    matDarkWood,
    { embed: 0.0, radialSeg: 8, parent: animGroup }
  );
  const rammerHeadGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.095 * S, 0.012 * S, 1, 2.8);
  const rammerHead = makeMesh('cart_rammer_head', rammerHeadGeo, matBrass);
  rammerHead.position.set(-(L.bedW * 0.5 + 0.028 * S), L.bedBottomY + 0.085 * S, -L.bedL * 0.42);
  animGroup.add(rammerHead);
  rammerHeadGeo.dispose();

  // 4. Optional Asymmetric Front-Left Storm Lantern (outside rear lid sweep)
  if (L.hasStormLantern) {
    const lntX = L.bedW * 0.5 + 0.115 * S;
    const lntZ = L.bedL * 0.46;
    const lntHookY = L.bedTopY + 0.24 * S;

    const bracketPts = [
      [L.bedW * 0.5 - 0.012 * S, L.bedTopY - 0.08 * S, lntZ],
      [L.bedW * 0.5 + 0.045 * S, L.bedTopY + 0.08 * S, lntZ],
      [L.bedW * 0.5 + 0.085 * S, lntHookY + 0.03 * S, lntZ],
      [lntX, lntHookY, lntZ]
    ];
    const bracketGeo = makeTaperedTube(bracketPts, [0.016 * S, 0.014 * S, 0.012 * S, 0.010 * S], 12, 8, { capEnds: true });
    const bracketMesh = markNamedPart(makeMesh('lantern_bracket', bracketGeo, matIron));
    animGroup.add(bracketMesh);
    bracketGeo.dispose();

    const lntTopY = lntHookY - 0.025 * S;
    const lntGlassH = 0.115 * S;
    const lntBotY = lntTopY - 0.048 * S - lntGlassH;

    const capLathe = makeLatheProfile([
      [0, 0.052 * S],
      [0.024 * S, 0.046 * S],
      [0.068 * S, 0.012 * S],
      [0.072 * S, 0],
      [0, 0]
    ], 12, null, 35);
    const lntCap = markNamedPart(makeMesh('lantern_cap', capLathe, matBrass));
    lntCap.position.set(lntX, lntTopY - 0.048 * S, lntZ);
    animGroup.add(lntCap);
    capLathe.dispose();

    const baseLathe = makeLatheProfile([
      [0, -0.028 * S],
      [0.056 * S, -0.028 * S],
      [0.068 * S, 0],
      [0, 0]
    ], 12, null, 35);
    const lntBase = makeMesh('lantern_base', baseLathe, matBrass);
    lntBase.position.set(lntX, lntBotY, lntZ);
    animGroup.add(lntBase);
    baseLathe.dispose();

    const glassGeo = new THREE.CylinderGeometry(0.050 * S, 0.046 * S, lntGlassH, 12);
    const lntGlass = makeMesh('lantern_glass', glassGeo, matGlass, false);
    lntGlass.position.set(lntX, lntBotY + lntGlassH * 0.5, lntZ);
    animGroup.add(lntGlass);
    glassGeo.dispose();

    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    const lntFlame = makeMesh('lantern_flame', flameGeo, matEmber, false);
    lntFlame.position.set(lntX, lntBotY + lntGlassH * 0.45, lntZ);
    lntFlame.scale.set(0.85, 1.35, 0.85);
    animGroup.add(lntFlame);
    flameGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ca = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = lntX + Math.cos(ca) * 0.056 * S;
      const cz = lntZ + Math.sin(ca) * 0.056 * S;
      makeStrutBetween(
        `lantern_cage_${ci + 1}`,
        [cx, lntBotY, cz],
        [cx, lntTopY - 0.048 * S, cz],
        [0.005 * S, 0.005 * S],
        matIron,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 5. Hazard Stencil Decals (Left, Right & Rear)
  const matHazardDecal = makeCanvasDecal('mat_powder_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalFg;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Hazard stripes at bottom
    ctx2d.fillStyle = pal.decalFg;
    for (let sx = -40; sx < w + 40; sx += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - 38);
      ctx2d.lineTo(sx + 22, h - 38);
      ctx2d.lineTo(sx + 6, h - 14);
      ctx2d.lineTo(sx - 16, h - 14);
      ctx2d.closePath();
      ctx2d.fill();
    }
    // Stylized bomb icon
    ctx2d.beginPath();
    ctx2d.arc(w * 0.22, h * 0.44, 34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.20, h * 0.39, 10, 0, Math.PI * 2);
    ctx2d.fill();
    // Stencil text with explicit maxWidth
    ctx2d.fillStyle = pal.decalFg;
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BLACK', w * 0.36, h * 0.34, w * 0.56);
    ctx2d.fillText('POWDER', w * 0.36, h * 0.58, w * 0.56);
  }, { width: 512, height: 256, roughness: 0.48, metalness: 0.08 });

  mountSurfaceDecal('cart_hazard_decal_l', bedMesh, matHazardDecal, [0.34 * S, 0.17 * S], {
    face: '+x',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });
  mountSurfaceDecal('cart_hazard_decal_r', bedMesh, matHazardDecal, [0.34 * S, 0.17 * S], {
    face: '-x',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });
  mountSurfaceDecal('cart_hazard_decal_rear', bedMesh, matHazardDecal, [0.32 * S, 0.16 * S], {
    face: '-z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 6. Hinged Vaulted Blast-Cover Lid (lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.bedW, L.bedW * 1.02, L.lidH, L.bedL, L.bedL * 1.02, L.archH, {
    hollow: true, wallThickness: 0.032 * S
  });
  const lidMesh = markNamedPart(makeMesh('cart_blast_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.bedL * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.064 * S, 0.068 * S, L.lidH + 0.016 * S, L.bedL + 0.024 * S, L.bedL + 0.028 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [bIdx, bx] of [-L.bedW * 0.30, L.bedW * 0.30].entries()) {
    const band = makeMesh(`cart_lid_band_${bIdx + 1}`, lidBandGeo, matIron);
    band.position.set(bx, L.lidH * 0.5, L.bedL * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.105 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const hasp = makeMesh('cart_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.012 * S, L.bedL + 0.016 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const lidHandle = makeMesh('cart_lid_handle', new THREE.TorusGeometry(0.055 * S, 0.012 * S, 8, 14, Math.PI), matIron);
  lidHandle.position.set(0, L.lidH + L.archH - 0.006 * S, L.bedL * 0.5);
  lidOffset.add(lidHandle);

  // 7. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.bedFloorY + 0.18 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.bedL * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.bedBottomY + 0.022 * S, L.bedL * 0.5 + L.shaftExtendZ], [0, 0, 0], {
    accepts: ['prop_small', 'reins_anchor']
  });

  addAutoCollider(animGroup, {
    name: 'col_cart_body',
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