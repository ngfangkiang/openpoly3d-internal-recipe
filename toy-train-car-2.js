// Asset: toy_train_car | Pack: holiday | OpenPoly3D V1.0 Recipe
// Chunky wooden & enamel toy train carriage with rolling axles, hollow vaulted hinged roof, magnetic couplers, and toy block cargo.

export const meta = {
  id: 'toy_train_car',
  name: 'Wooden Toy Train Car',
  pack: 'holiday',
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
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['toy', 'train', 'wooden', 'holiday', 'playroom', 'prop', 'carriage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow carriage bed for toy blocks, gifts, or small pickups',
    top_stack: 'Top of roof cupola for stacking mini ornaments or small props',
    custom_coupler_front: 'Front magnetic toy coupler pin for linking to a locomotive or another car',
    custom_coupler_rear: 'Rear magnetic toy coupler pin for linking trailing train cars'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_wooden',
      options: ['classic_wooden', 'pastel_nursery', 'holiday_express']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    carLength: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    hasCargoBlocks: {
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
      label: 'Classic Wooden Toy Car',
      values: { colorway: 'classic_wooden', accentColor: '', carLength: 1.08, hasCargoBlocks: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Nursery Car',
      values: { colorway: 'pastel_nursery', accentColor: '', carLength: 0.85, hasCargoBlocks: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Holiday Express Car',
      values: { colorway: 'holiday_express', accentColor: '', carLength: 1.35, hasCargoBlocks: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Lantern Express Car',
      values: { colorway: 'holiday_express', accentColor: '#FF9E2C', carLength: 1.15, hasCargoBlocks: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Empty Pastel Coach',
      values: { colorway: 'pastel_nursery', accentColor: '#00E5FF', carLength: 1.25, hasCargoBlocks: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'toy_steam_locomotive',
    'wooden_train_caboose',
    'wooden_track_switch',
    'stacked_toy_gift_blocks'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_wooden', 'pastel_nursery', 'holiday_express'], 'classic_wooden');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const carLength = clamp(options.carLength, 0.85, 1.35, 1.08);
  const hasCargoBlocks = options.hasCargoBlocks !== undefined ? Boolean(options.hasCargoBlocks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, carLength, hasCargoBlocks, openAmount, nightMode, scale: scaleVal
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
    classic_wooden: {
      paint: '#C93B4B',
      trim: '#2F6FD6',
      wood: '#C58E52',
      woodDark: '#8C5B2E',
      brass: '#D4A24C',
      iron: '#3E4652',
      cargoA: '#3B8C5A',
      cargoB: '#F2B83B',
      glow: '#FF9E2C',
      tailGlow: '#FF3B6B'
    },
    pastel_nursery: {
      paint: '#4BB38A',
      trim: '#E86F7A',
      wood: '#DFC196',
      woodDark: '#B38E5D',
      brass: '#D9B266',
      iron: '#4C5664',
      cargoA: '#64A6E8',
      cargoB: '#F7C96B',
      glow: '#00E5FF',
      tailGlow: '#FF7096'
    },
    holiday_express: {
      paint: '#B8293A',
      trim: '#2E6F40',
      wood: '#7A4E29',
      woodDark: '#4F3017',
      brass: '#E6B84C',
      iron: '#323842',
      cargoA: '#2F6FD6',
      cargoB: '#E6B84C',
      glow: '#FF9E2C',
      tailGlow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_wooden;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheel = 0.135 * S;
  const wheelW = 0.052 * S;
  const rAxle = 0.022 * S;
  const axleY = rWheel;
  const carW = 0.56 * S;
  const carL = carLength * S;
  const chassisW = carW * 0.72;
  const wheelHalfX = chassisW * 0.5 + wheelW * 0.5 + 0.028 * S;
  const axleZ = carL * 0.30;
  const bodyBotY = rWheel * 2 + 0.028 * S;
  const chassisBotY = axleY - 0.026 * S;
  const chassisH = bodyBotY - chassisBotY + 0.018 * S;
  const bodyL = carL - 0.12 * S;
  const bodyH = 0.34 * S;
  const wallThick = 0.052 * S;
  const cavityFloorY = bodyBotY + bodyH * 0.26;
  const lidHingeY = bodyBotY + bodyH;
  const lidHingeZ = -bodyL * 0.5;
  const lidH = 0.085 * S;
  const archH = 0.095 * S;
  const cupolaH = 0.072 * S;
  const couplerY = chassisBotY + chassisH * 0.42;

  const L = strictLayout({
    S, rWheel, wheelW, rAxle, axleY, carW, carL, chassisW, wheelHalfX, axleZ,
    bodyBotY, chassisBotY, chassisH, bodyL, bodyH, wallThick, cavityFloorY,
    lidHingeY, lidHingeZ, lidH, archH, cupolaH, couplerY
  });

  const matPaint = makeMat('mat_train_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.42, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_train_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.04
  });
  const matWood = makeMat('mat_train_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_train_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_train_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_train_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matWheelWood = makeMat('mat_train_wheel', 'wood_natural', {
    color: pal.trim, roughness: 0.44, metalness: 0.04, aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_train_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.12, metalness: 0.18,
    transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
  });
  const matCargoA = makeMat('mat_train_cargo_a', 'cloth_accent', {
    color: pal.cargoA, roughness: 0.52, metalness: 0.02
  });
  const matCargoB = makeMat('mat_train_cargo_b', 'cloth_accent', {
    color: pal.cargoB, roughness: 0.48, metalness: 0.04
  });
  const matGlow = makeMat('mat_train_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matTailGlow = makeMat('mat_train_tail_glow', 'emissive_core', {
    color: pal.tailGlow, roughness: 0.16, metalness: 0.12,
    emissive: pal.tailGlow, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: pal.tailGlow, dayEmissiveIntensity: 0.12,
    nightEmissive: pal.tailGlow, nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_wooden;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_train_paint) matByName.mat_train_paint.color.set(p.paint);
    if (matByName.mat_train_trim) matByName.mat_train_trim.color.set(p.trim);
    if (matByName.mat_train_wood) matByName.mat_train_wood.color.set(p.wood);
    if (matByName.mat_train_wood_dark) matByName.mat_train_wood_dark.color.set(p.woodDark);
    if (matByName.mat_train_brass) matByName.mat_train_brass.color.set(p.brass);
    if (matByName.mat_train_iron) matByName.mat_train_iron.color.set(p.iron);
    if (matByName.mat_train_wheel) matByName.mat_train_wheel.color.set(p.trim);
    if (matByName.mat_train_cargo_a) matByName.mat_train_cargo_a.color.set(p.cargoA);
    if (matByName.mat_train_cargo_b) matByName.mat_train_cargo_b.color.set(p.cargoB);
    if (matByName.mat_train_glow) {
      matByName.mat_train_glow.color.set(gHex);
      setDayEmissive(matByName.mat_train_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_train_glow, gHex, 1.45);
    }
    if (matByName.mat_train_tail_glow) {
      matByName.mat_train_tail_glow.color.set(p.tailGlow);
      setDayEmissive(matByName.mat_train_tail_glow, p.tailGlow, 0.12);
      setNightEmissive(matByName.mat_train_tail_glow, p.tailGlow, 1.25);
    }
  });

  const chassisGeo = makeRoundedBox(L.chassisW, L.chassisH, L.carL, 0.022 * S, { segments: 2, smoothness: 2.35 });
  const chassisMesh = markNamedPart(makeMesh('train_chassis_block', chassisGeo, matWoodDark));
  chassisMesh.position.set(0, L.chassisBotY + L.chassisH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const endDeckGeo = makeRoundedBox(L.carW - 0.02 * S, 0.044 * S, L.carL + 0.02 * S, 0.014 * S, { segments: 2, smoothness: 2.3 });
  const endDeckMesh = markNamedPart(makeMesh('train_base_deck', endDeckGeo, matWood));
  endDeckMesh.position.set(0, L.bodyBotY - 0.008 * S, 0);
  animGroup.add(endDeckMesh);
  endDeckGeo.dispose();

  const bodyGeo = makeRecessedPanel(L.carW, L.bodyH, L.bodyL, L.wallThick, L.bodyH * 0.74, 0.018 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('train_carriage_body', bodyGeo, matPaint));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const waistBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.carW + 0.024 * S, 0.042 * S, L.bodyL + 0.024 * S, 0.010 * S, { segments: 2, smoothness: 2.4 }));
  const waistBand = makeMesh('train_waist_trim', waistBandGeo, matWood);
  waistBand.position.set(0, L.bodyBotY + 0.048 * S, 0);
  animGroup.add(waistBand);
  waistBandGeo.dispose();

  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.bodyH + 0.008 * S, 0.044 * S, 0.010 * S, { segments: 2, smoothness: 2.4 }));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`train_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matTrim);
      post.position.set(sx * (L.carW * 0.5 - 0.014 * S), L.bodyBotY + L.bodyH * 0.5, sz * (L.bodyL * 0.5 - 0.014 * S));
      animGroup.add(post);

      const rivet = makeMesh(`train_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.carW * 0.5 + 0.008 * S), L.bodyBotY + L.bodyH * 0.84, sz * (L.bodyL * 0.5 - 0.014 * S));
      animGroup.add(rivet);
    }
  }
  cornerPostGeo.dispose();
  rivetGeo.dispose();

  const winCount = carLength >= 1.2 ? 3 : 2;
  const winSpan = L.bodyL * 0.56;
  const winW = 0.145 * S;
  const winH = 0.135 * S;
  const winFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, winH + 0.028 * S, winW + 0.028 * S, 0.008 * S, { segments: 2, smoothness: 2.4 }));
  const winGlassGeo = makeRoundedBox(0.014 * S, winH, winW, 0.004 * S, { segments: 1, smoothness: 2.2 });
  const winSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, winW + 0.042 * S, 0.005 * S, { segments: 1, smoothness: 2.4 }));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (let wi = 0; wi < winCount; wi++) {
      const t = winCount === 1 ? 0 : (wi / (winCount - 1) - 0.5);
      const wz = t * winSpan;
      const wy = L.bodyBotY + L.bodyH * 0.62;

      const frame = makeMesh(`train_win_frame_${tag}_${wi + 1}`, winFrameGeo, matWood);
      frame.position.set(sx * (L.carW * 0.5 + 0.004 * S), wy, wz);
      animGroup.add(frame);

      const glass = makeMesh(`train_win_glass_${tag}_${wi + 1}`, winGlassGeo, matGlass, false);
      glass.position.set(sx * (L.carW * 0.5 + 0.014 * S), wy, wz);
      animGroup.add(glass);

      const sill = makeMesh(`train_win_sill_${tag}_${wi + 1}`, winSillGeo, matBrass);
      sill.position.set(sx * (L.carW * 0.5 + 0.008 * S), wy - winH * 0.5 - 0.014 * S, wz);
      animGroup.add(sill);
    }
  }
  winFrameGeo.dispose();
  winGlassGeo.dispose();
  winSillGeo.dispose();

  const wheelProfile = [
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.96, -L.wheelW * 0.5],
    [L.rWheel * 1.04, -L.wheelW * 0.42],
    [L.rWheel * 1.04, -L.wheelW * 0.24],
    [L.rWheel * 0.95, -L.wheelW * 0.20],
    [L.rWheel * 0.95, L.wheelW * 0.36],
    [L.rWheel * 0.84, L.wheelW * 0.5],
    [L.rWheel * 0.48, L.wheelW * 0.5],
    [L.rWheel * 0.44, L.wheelW * 0.34],
    [0, L.wheelW * 0.34]
  ];
  const wheelGeo = makeLatheProfile(wheelProfile, 18, null, 36);
  const hubCapGeo = makeLatheProfile([
    [0, 0],
    [L.rWheel * 0.34, 0],
    [L.rWheel * 0.30, 0.018 * S],
    [L.rWheel * 0.14, 0.026 * S],
    [0, 0.028 * S]
  ], 12, null, 32);
  const spokeBossGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.014 * S, 8);
  const axleShaftGeo = new THREE.CylinderGeometry(L.rAxle, L.rAxle, L.wheelHalfX * 2 + 0.01 * S, 10);
  const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.068 * S, 0.072 * S, 0.010 * S, { segments: 1, smoothness: 2.3 }));

  for (const [aTag, az] of [['f', L.axleZ], ['r', -L.axleZ]]) {
    for (const sx of [-1, 1]) {
      const bearing = makeMesh(`train_axle_bearing_${aTag}_${sx > 0 ? 'l' : 'r'}`, bearingGeo, matIron);
      bearing.position.set(sx * (L.chassisW * 0.5 - 0.008 * S), L.axleY + 0.012 * S, az);
      animGroup.add(bearing);
    }

    const axlePivot = markNamedPart(mountPivotAtLocal(`axle_${aTag}_pivot`, animGroup, [0, L.axleY, az], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const shaft = makeMesh(`train_axle_shaft_${aTag}`, axleShaftGeo, matIron);
    shaft.rotation.z = Math.PI * 0.5;
    axlePivot.add(shaft);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const wMesh = makeMesh(`train_wheel_${aTag}_${sideTag}`, wheelGeo, matWheelWood);
      wMesh.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      wMesh.position.set(sx * L.wheelHalfX, 0, 0);
      axlePivot.add(wMesh);

      const hub = makeMesh(`train_hub_${aTag}_${sideTag}`, hubCapGeo, matBrass);
      hub.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      hub.position.set(sx * (L.wheelHalfX + L.wheelW * 0.28), 0, 0);
      axlePivot.add(hub);

      for (let bi = 0; bi < 4; bi++) {
        const ang = (bi * Math.PI) * 0.5 + 0.35;
        const boss = makeMesh(`train_spoke_boss_${aTag}_${sideTag}_${bi + 1}`, spokeBossGeo, matWood);
        boss.rotation.z = Math.PI * 0.5;
        boss.position.set(
          sx * (L.wheelHalfX + L.wheelW * 0.36),
          Math.sin(ang) * L.rWheel * 0.62,
          Math.cos(ang) * L.rWheel * 0.62
        );
        axlePivot.add(boss);
      }
    }
  }
  wheelGeo.dispose();
  hubCapGeo.dispose();
  spokeBossGeo.dispose();
  axleShaftGeo.dispose();
  bearingGeo.dispose();

  const couplerGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.036 * S],
    [0.044 * S, 0.044 * S],
    [0.046 * S, 0.064 * S],
    [0.032 * S, 0.076 * S],
    [0, 0.078 * S]
  ], 14, null, 34);
  const bufferGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.014 * S, 0.028 * S],
    [0.030 * S, 0.034 * S],
    [0.030 * S, 0.044 * S],
    [0, 0.046 * S]
  ], 12, null, 32);

  for (const sz of [1, -1]) {
    const endTag = sz > 0 ? 'front' : 'rear';
    const coupler = markNamedPart(makeMesh(`train_coupler_${endTag}`, couplerGeo, matBrass));
    coupler.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    coupler.position.set(0, L.couplerY, sz * (L.carL * 0.5 - 0.012 * S));
    animGroup.add(coupler);

    for (const sx of [-1, 1]) {
      const buf = makeMesh(`train_buffer_${endTag}_${sx > 0 ? 'l' : 'r'}`, bufferGeo, matIron);
      buf.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      buf.position.set(sx * (L.chassisW * 0.36), L.bodyBotY - 0.012 * S, sz * (L.carL * 0.5 - 0.006 * S));
      animGroup.add(buf);
    }

    const railY0 = L.bodyBotY;
    const railY1 = L.bodyBotY + L.bodyH * 0.54;
    const railZ = sz * (L.bodyL * 0.5 + 0.032 * S);
    const railX = L.carW * 0.34;
    makeStrutBetween(`train_rail_post_l_${endTag}`, [railX, railY0, railZ], [railX, railY1, railZ], 0.009 * S, matBrass, { embed: 0.012 * S, parent: animGroup });
    makeStrutBetween(`train_rail_post_r_${endTag}`, [-railX, railY0, railZ], [-railX, railY1, railZ], 0.009 * S, matBrass, { embed: 0.012 * S, parent: animGroup });
    makeStrutBetween(`train_rail_top_${endTag}`, [-railX, railY1, railZ], [railX, railY1, railZ], 0.010 * S, matBrass, { embed: 0.010 * S, parent: animGroup });
  }
  couplerGeo.dispose();
  bufferGeo.dispose();

  const lampHousingGeo = makeLatheProfile([
    [0, 0],
    [0.042 * S, 0],
    [0.048 * S, 0.032 * S],
    [0.042 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 14, null, 34);
  const lampLensGeo = new THREE.SphereGeometry(0.032 * S, 12, 8);

  const frontLamp = markNamedPart(makeMesh('train_headlamp_housing', lampHousingGeo, matBrass));
  frontLamp.rotation.x = Math.PI * 0.5;
  frontLamp.position.set(0, L.bodyBotY + L.bodyH * 0.72, L.bodyL * 0.5 - 0.006 * S);
  animGroup.add(frontLamp);

  const frontLens = makeMesh('train_headlamp_lens', lampLensGeo, matGlow, false);
  frontLens.scale.set(1, 1, 0.55);
  frontLens.position.set(0, L.bodyBotY + L.bodyH * 0.72, L.bodyL * 0.5 + 0.034 * S);
  animGroup.add(frontLens);

  const rearLamp = markNamedPart(makeMesh('train_taillamp_housing', lampHousingGeo, matBrass));
  rearLamp.rotation.x = -Math.PI * 0.5;
  rearLamp.position.set(0, L.bodyBotY + L.bodyH * 0.72, -L.bodyL * 0.5 + 0.006 * S);
  animGroup.add(rearLamp);

  const rearLens = makeMesh('train_taillamp_lens', lampLensGeo, matTailGlow, false);
  rearLens.scale.set(1, 1, 0.55);
  rearLens.position.set(0, L.bodyBotY + L.bodyH * 0.72, -L.bodyL * 0.5 - 0.034 * S);
  animGroup.add(rearLens);
  lampHousingGeo.dispose();
  lampLensGeo.dispose();

  const matSideDecal = makeCanvasDecal('mat_train_side_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 07', w * 0.5, h * 0.54, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.10 });

  mountSurfaceDecal('train_side_plaque_l', bodyMesh, matSideDecal, [0.22 * S, 0.082 * S], {
    face: '+x', offsetUV: [0, -0.072 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('train_side_plaque_r', bodyMesh, matSideDecal, [0.22 * S, 0.082 * S], {
    face: '-x', offsetUV: [0, -0.072 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_train_rear_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E2B14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TOY EXPRESS', w * 0.5, h * 0.54, w - 28);
  }, { width: 256, height: 80, roughness: 0.38, metalness: 0.15 });
  mountSurfaceDecal('train_rear_plaque', bodyMesh, matRearDecal, [0.24 * S, 0.075 * S], {
    face: '-z', offsetUV: [0, -0.055 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  if (hasCargoBlocks) {
    const blockA = makeRoundedBox(0.16 * S, 0.16 * S, 0.16 * S, 0.018 * S, { segments: 2, smoothness: 2.4 });
    const blockB = makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.016 * S, { segments: 2, smoothness: 2.4 });
    const giftBox = makeRoundedBox(0.20 * S, 0.15 * S, 0.20 * S, 0.016 * S, { segments: 2, smoothness: 2.4 });
    const ribbonX = makeRoundedBox(0.214 * S, 0.162 * S, 0.036 * S, 0.006 * S, { segments: 1, smoothness: 2.3 });
    const ribbonZ = makeRoundedBox(0.036 * S, 0.164 * S, 0.214 * S, 0.006 * S, { segments: 1, smoothness: 2.3 });

    const b1 = markNamedPart(makeMesh('cargo_toy_block_1', blockA, matCargoA));
    b1.position.set(-0.095 * S, L.cavityFloorY + 0.078 * S, L.bodyL * 0.22);
    b1.rotation.y = (rand() - 0.5) * 0.12;
    animGroup.add(b1);

    const b2 = makeMesh('cargo_toy_block_2', blockB, matCargoB);
    b2.position.set(0.105 * S, L.cavityFloorY + 0.068 * S, L.bodyL * 0.18);
    b2.rotation.y = (rand() - 0.5) * 0.14;
    animGroup.add(b2);

    const b3 = makeMesh('cargo_toy_block_3', blockB, matWood);
    b3.position.set(-0.075 * S, L.cavityFloorY + 0.218 * S, L.bodyL * 0.20);
    b3.rotation.y = 0.22 + (rand() - 0.5) * 0.10;
    animGroup.add(b3);

    const gZ = -L.bodyL * 0.18;
    const gY = L.cavityFloorY + 0.074 * S;
    const gift = markNamedPart(makeMesh('cargo_gift_parcel', giftBox, matTrim));
    gift.position.set(0.01 * S, gY, gZ);
    animGroup.add(gift);

    const r1 = makeMesh('cargo_gift_ribbon_x', ribbonX, matBrass);
    r1.position.set(0.01 * S, gY, gZ);
    animGroup.add(r1);

    const r2 = makeMesh('cargo_gift_ribbon_z', ribbonZ, matBrass);
    r2.position.set(0.01 * S, gY, gZ);
    animGroup.add(r2);

    blockA.dispose();
    blockB.dispose();
    giftBox.dispose();
    ribbonX.dispose();
    ribbonZ.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const roofW = L.carW + 0.044 * S;
  const roofL = L.bodyL + 0.048 * S;
  const roofGeo = makeVaultedChestBox(roofW, roofW * 1.02, L.lidH, roofL, roofL * 1.02, L.archH, {
    hollow: true, wallThickness: 0.032 * S
  });
  const roofMesh = markNamedPart(makeMesh('train_roof_lid', roofGeo, matTrim));
  roofMesh.position.set(0, L.lidH * 0.5, L.bodyL * 0.5);
  lidOffset.add(roofMesh);
  roofGeo.dispose();

  const roofRibGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    roofW + 0.018 * S, roofW + 0.022 * S, L.lidH + 0.012 * S, 0.044 * S, 0.046 * S, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.022 * S }
  ));
  for (const [rIdx, rz] of [[1, L.bodyL * 0.22], [2, L.bodyL * 0.78]]) {
    const rib = makeMesh(`train_roof_rib_${rIdx}`, roofRibGeo, matBrass);
    rib.position.set(0, L.lidH * 0.5, rz);
    lidOffset.add(rib);
  }
  roofRibGeo.dispose();

  const cupolaGeo = makeRoundedBox(L.carW * 0.48, L.cupolaH, L.bodyL * 0.36, 0.014 * S, { segments: 2, smoothness: 2.35 });
  const cupola = markNamedPart(makeMesh('train_roof_cupola', cupolaGeo, matWood));
  cupola.position.set(0, L.lidH + L.archH * 0.78 + L.cupolaH * 0.5, L.bodyL * 0.5);
  lidOffset.add(cupola);
  cupolaGeo.dispose();

  const cupolaGlowGeo = makeRoundedBox(L.carW * 0.48 + 0.012 * S, L.cupolaH * 0.36, L.bodyL * 0.22, 0.004 * S, { segments: 1, smoothness: 2.2 });
  const cupolaGlow = makeMesh('train_cupola_lantern_strip', cupolaGlowGeo, matGlow, false);
  cupolaGlow.position.set(0, L.lidH + L.archH * 0.78 + L.cupolaH * 0.52, L.bodyL * 0.5);
  lidOffset.add(cupolaGlow);
  cupolaGlowGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.016 * S, 0.024 * S],
    [0.036 * S, 0.044 * S],
    [0.032 * S, 0.064 * S],
    [0, 0.072 * S]
  ], 14, null, 36);
  const roofKnob = markNamedPart(makeMesh('train_roof_pull_knob', knobGeo, matBrass));
  roofKnob.position.set(0, L.lidH + L.archH * 0.78 + L.cupolaH - 0.008 * S, L.bodyL * 0.5);
  lidOffset.add(roofKnob);
  knobGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.062 * S, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));
  const clasp = makeMesh('train_lid_clasp', claspGeo, matBrass);
  clasp.position.set(0, -0.008 * S, L.bodyL + 0.024 * S);
  lidOffset.add(clasp);
  claspGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH * 0.78 + L.cupolaH + 0.064 * S, L.bodyL * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('custom_coupler_front', animGroup, [0, L.couplerY, L.carL * 0.5 + 0.066 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('custom_coupler_rear', animGroup, [0, L.couplerY, -(L.carL * 0.5 + 0.066 * S)], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_train_car_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_train_roof_lid',
    type: 'box',
    parentNode: lidOffset,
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