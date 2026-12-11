// Asset: toy_train_car | Pack: holiday | OpenPoly3D V1.0 Recipe
// Cozy artisan wooden toy train car with hollow cargo bay, hinged arched roof, rolling wheels, and brass lantern.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'toy_train_car',
  name: 'Toy Train Car',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'collectible_toy', 'customizable_colorway'],
  sceneTags: ['holiday', 'toy', 'train', 'wooden_toy', 'cozy', 'prop', 'gift'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow toy train car bay for wooden blocks, gifts, or small pickups',
    top_stack: 'Top center of arched roof for stacking miniature ornaments or figurines',
    slot_1: 'Front brass coupler hook for linking to a toy locomotive or preceding car',
    slot_2: 'Rear brass coupler eyelet for towing another toy train car'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'festive_red',
      options: ['festive_red', 'nordic_pine', 'pastel_birch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    carLength: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.10,
      step: 0.04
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Festive Toy Car',
      values: { colorway: 'festive_red', accentColor: '', carLength: 0.86, hasCargoBlocks: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Car',
      values: { colorway: 'pastel_birch', accentColor: '', carLength: 0.68, hasCargoBlocks: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Holiday Express',
      values: { colorway: 'nordic_pine', accentColor: '', carLength: 1.10, hasCargoBlocks: true, openAmount: 0.6, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Starlight Night Express',
      values: { colorway: 'festive_red', accentColor: '#FF9E2C', carLength: 0.92, hasCargoBlocks: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Passenger Coach',
      values: { colorway: 'nordic_pine', accentColor: '#00E5FF', carLength: 1.02, hasCargoBlocks: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'toy_steam_locomotive',
    'wooden_train_track_curve',
    'holiday_gift_box_stack',
    'nutcracker_toy_soldier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['festive_red', 'nordic_pine', 'pastel_birch'], 'festive_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const carLength = clamp(options.carLength, 0.68, 1.10, 0.86);
  const hasCargoBlocks = options.hasCargoBlocks !== undefined ? Boolean(options.hasCargoBlocks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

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
    festive_red: {
      body: '#C93B4B', wood: '#D6A771', chassis: '#6E4726', roof: '#2E6F40',
      brass: '#D4A24C', wheel: '#9C6B3F', cream: '#FFF6E5',
      blockA: '#2F6FD6', blockB: '#F2B83B', glow: '#FF9E2C'
    },
    nordic_pine: {
      body: '#2E6F40', wood: '#C99A63', chassis: '#5A3A22', roof: '#C93B4B',
      brass: '#D4A24C', wheel: '#8C5B34', cream: '#FFF6E5',
      blockA: '#C93B4B', blockB: '#E6B84C', glow: '#FF9E2C'
    },
    pastel_birch: {
      body: '#3B82B8', wood: '#E4C39A', chassis: '#7A5536', roof: '#D97A54',
      brass: '#D4A24C', wheel: '#B07F4F', cream: '#FFF6E5',
      blockA: '#E06C75', blockB: '#56A846', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.festive_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.35;
  const carLen = carLength * S;
  const carW = 0.40 * S;
  const rWheel = 0.088 * S;
  const wheelW = 0.044 * S;
  const axleZ = carLen * 0.30;
  const underW = carW * 0.60;
  const underH = 0.085 * S;
  const underD = carLen * 0.78;
  const wheelX = underW * 0.5 + wheelW * 0.5 + 0.016 * S;
  const deckY = rWheel * 2.0 + 0.028 * S;
  const deckH = 0.044 * S;
  const bodyBotY = deckY + deckH;
  const bodyW = carW * 0.90;
  const bodyH = 0.245 * S;
  const bodyD = carLen * 0.80;
  const wallThick = 0.036 * S;
  const interiorFloorY = bodyBotY + bodyH * 0.22;
  const lidHingeY = bodyBotY + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const lidH = 0.042 * S;
  const archH = 0.072 * S;
  const roofW = bodyW + 0.044 * S;
  const roofD = bodyD + 0.056 * S;

  const L = strictLayout({
    S, smooth, carLen, carW, rWheel, wheelW, axleZ, underW, underH, underD,
    wheelX, deckY, deckH, bodyBotY, bodyW, bodyH, bodyD, wallThick,
    interiorFloorY, lidHingeY, lidHingeZ, lidH, archH, roofW, roofD
  });

  const matBody = makeMat('mat_train_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, microTexture: true, microKind: 'wood'
  });
  const matWood = makeMat('mat_train_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matChassis = makeMat('mat_train_chassis', 'wood_natural', {
    color: pal.chassis, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matRoof = makeMat('mat_train_roof', 'secondary_trim', {
    color: pal.roof, roughness: 0.46, metalness: 0.04, microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_train_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWheel = makeMat('mat_train_wheel', 'wood_natural', {
    color: pal.wheel, roughness: 0.64, metalness: 0.02, aoAxis: 'radial_y'
  });
  const matCream = makeMat('mat_train_cream', 'secondary_trim', {
    color: pal.cream, roughness: 0.48, metalness: 0.02
  });
  const matBlockA = makeMat('mat_train_block_a', 'cloth_accent', {
    color: pal.blockA, roughness: 0.46, metalness: 0.03
  });
  const matBlockB = makeMat('mat_train_block_b', 'cloth_accent', {
    color: pal.blockB, roughness: 0.46, metalness: 0.03
  });
  const matGlass = makeMat('mat_train_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.52, depthWrite: false
  });
  const matGlow = makeMat('mat_train_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.festive_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_train_body) matByName.mat_train_body.color.set(p.body);
    if (matByName.mat_train_wood) matByName.mat_train_wood.color.set(p.wood);
    if (matByName.mat_train_chassis) matByName.mat_train_chassis.color.set(p.chassis);
    if (matByName.mat_train_roof) matByName.mat_train_roof.color.set(p.roof);
    if (matByName.mat_train_brass) matByName.mat_train_brass.color.set(p.brass);
    if (matByName.mat_train_wheel) matByName.mat_train_wheel.color.set(p.wheel);
    if (matByName.mat_train_cream) matByName.mat_train_cream.color.set(p.cream);
    if (matByName.mat_train_block_a) matByName.mat_train_block_a.color.set(p.blockA);
    if (matByName.mat_train_block_b) matByName.mat_train_block_b.color.set(p.blockB);
    if (matByName.mat_train_glow) {
      matByName.mat_train_glow.color.set(gHex);
      setDayEmissive(matByName.mat_train_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_train_glow, gHex, 1.45);
    }
  });

  // 1. Undercarriage bolster, axles & 4 articulated rolling wooden wheels
  const bolsterGeo = makeRoundedBox(L.underW, L.underH, L.underD, 0.016 * S, 2, L.smooth);
  const bolster = markNamedPart(makeMesh('train_bolster', bolsterGeo, matChassis));
  bolster.position.set(0, L.deckY - L.underH * 0.42, 0);
  animGroup.add(bolster);
  bolsterGeo.dispose();

  const axleBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.underW + 0.024 * S, 0.044 * S, 0.068 * S, 0.010 * S, 1, 2.8));
  for (const [tag, az] of [['front', L.axleZ], ['rear', -L.axleZ]]) {
    const axleBox = makeMesh(`train_axle_box_${tag}`, axleBoxGeo, matChassis);
    axleBox.position.set(0, L.rWheel + 0.014 * S, az);
    animGroup.add(axleBox);

    makeStrutBetween(
      `train_axle_${tag}`,
      [-L.wheelX, L.rWheel, az],
      [L.wheelX, L.rWheel, az],
      0.016 * S,
      matBrass,
      { embed: 0.012 * S, radialSeg: lodSeg(10, 8), parent: animGroup }
    );
  }
  axleBoxGeo.dispose();

  const wheelProf = [
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.88, -L.wheelW * 0.5],
    [L.rWheel * 1.0, -L.wheelW * 0.36],
    [L.rWheel * 1.0, -L.wheelW * 0.22],
    [L.rWheel * 0.92, -L.wheelW * 0.16],
    [L.rWheel * 0.92, L.wheelW * 0.38],
    [L.rWheel * 0.82, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ];
  const wheelGeo = makeLatheProfile(wheelProf, lodSeg(20, 14), null, 42);
  const hubGeo = makeLatheProfile([
    [0, 0],
    [L.rWheel * 0.36, 0],
    [L.rWheel * 0.34, 0.014 * S],
    [L.rWheel * 0.18, 0.024 * S],
    [0, 0.026 * S]
  ], lodSeg(14, 10), null, 45);
  const spokePinGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.016 * S, 8);

  const wheelDefs = [
    ['wheel_fl_pivot', 1, 1],
    ['wheel_fr_pivot', -1, 1],
    ['wheel_rl_pivot', 1, -1],
    ['wheel_rr_pivot', -1, -1]
  ];
  for (const [wName, sx, sz] of wheelDefs) {
    const wPivot = markNamedPart(mountPivotAtLocal(wName, animGroup, [sx * L.wheelX, L.rWheel, sz * L.axleZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const wDisc = makeMesh(`${wName}_tire`, wheelGeo, matWheel);
    wDisc.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    wPivot.add(wDisc);

    const wHub = makeMesh(`${wName}_hub`, hubGeo, matBrass);
    wHub.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    wHub.position.set(sx * (L.wheelW * 0.42), 0, 0);
    wPivot.add(wHub);

    for (let si = 0; si < 3; si++) {
      const ang = (si / 3) * Math.PI * 2;
      const pin = makeMesh(`${wName}_pin_${si + 1}`, spokePinGeo, matCream);
      pin.rotation.z = Math.PI * 0.5;
      pin.position.set(
        sx * (L.wheelW * 0.44),
        Math.cos(ang) * L.rWheel * 0.58,
        Math.sin(ang) * L.rWheel * 0.58
      );
      wPivot.add(pin);
    }
  }
  wheelGeo.dispose(); hubGeo.dispose(); spokePinGeo.dispose();

  // 2. Chunky wooden deck, bumpers, couplers & side steps
  const deckGeo = makeRoundedBox(L.carW, L.deckH, L.carLen, 0.016 * S, 2, L.smooth);
  const deckMesh = markNamedPart(makeMesh('train_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.deckY + L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.carW * 0.88, 0.036 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const bufferGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.014 * S, 0.026 * S],
    [0.028 * S, 0.030 * S], [0.028 * S, 0.042 * S], [0, 0.044 * S]
  ], lodSeg(12, 10), null, 45);
  for (const [bTag, sz] of [['front', 1], ['rear', -1]]) {
    const bumper = makeMesh(`train_bumper_${bTag}`, bumperGeo, matChassis);
    bumper.position.set(0, L.deckY + L.deckH * 0.44, sz * (L.carLen * 0.5 + 0.008 * S));
    animGroup.add(bumper);

    for (const sx of [-1, 1]) {
      const buf = makeMesh(`train_buffer_${bTag}_${sx > 0 ? 'l' : 'r'}`, bufferGeo, matBrass);
      buf.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      buf.position.set(sx * L.carW * 0.30, L.deckY + L.deckH * 0.44, sz * (L.carLen * 0.5 + 0.016 * S));
      animGroup.add(buf);
    }
  }
  bumperGeo.dispose(); bufferGeo.dispose();

  const hookGeo = makeTaperedTube(
    [
      [0, 0, -0.015 * S],
      [0, 0, 0.038 * S],
      [0, -0.012 * S, 0.064 * S],
      [0, 0.014 * S, 0.072 * S],
      [0, 0.028 * S, 0.052 * S]
    ],
    [0.011 * S, 0.010 * S, 0.009 * S, 0.009 * S, 0.008 * S],
    14, 8, { profile: 'round' }
  );
  const frontHook = markNamedPart(makeMesh('train_coupler_front', hookGeo, matBrass));
  frontHook.position.set(0, L.deckY + L.deckH * 0.44, L.carLen * 0.5 + 0.012 * S);
  animGroup.add(frontHook);
  hookGeo.dispose();

  const rearEye = markNamedPart(makeMesh('train_coupler_rear', new THREE.TorusGeometry(0.026 * S, 0.009 * S, 8, 14), matBrass));
  rearEye.rotation.x = Math.PI * 0.5;
  rearEye.position.set(0, L.deckY + L.deckH * 0.44, -(L.carLen * 0.5 + 0.034 * S));
  animGroup.add(rearEye);

  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, L.bodyD * 0.42, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const step = makeMesh(`train_step_${sx > 0 ? 'l' : 'r'}`, stepGeo, matChassis);
    step.position.set(sx * (L.carW * 0.5 - 0.004 * S), L.deckY - 0.012 * S, 0);
    animGroup.add(step);
  }
  stepGeo.dispose();

  // 3. Hollow painted car body, recessed side windows, trim pilasters & balcony railings
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallThick, L.bodyH * 0.78, 0.014 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('train_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const trimBandGeo = makeRoundedBox(L.bodyW + 0.016 * S, 0.026 * S, L.bodyD + 0.016 * S, 0.008 * S, 1, 2.6);
  const trimBand = makeMesh('train_waist_band', trimBandGeo, matCream);
  trimBand.position.set(0, L.bodyBotY + 0.024 * S, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.bodyH + 0.008 * S, 0.034 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`train_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matWood);
      corner.position.set(sx * (L.bodyW * 0.5 - 0.008 * S), L.bodyBotY + L.bodyH * 0.5, sz * (L.bodyD * 0.5 - 0.008 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`train_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.bodyBotY + L.bodyH * 0.84, sz * (L.bodyD * 0.5 - 0.008 * S));
      animGroup.add(rivet);
    }
  }
  cornerGeo.dispose(); rivetGeo.dispose();

  const winW = 0.026 * S;
  const winH = 0.115 * S;
  const winD = L.bodyD * 0.28;
  const winPaneGeo = makeRoundedBox(0.008 * S, winH - 0.028 * S, winD - 0.028 * S, 0.003 * S, 1, 2.2);
  const winSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, winD + 0.016 * S, 0.005 * S, 1, 2.6));
  const winOffsetsZ = [-L.bodyD * 0.21, L.bodyD * 0.21];

  for (const sx of [-1, 1]) {
    const winFrameGeo = makeRecessedPanel(winW, winH, winD, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' });
    for (const [wi, wz] of winOffsetsZ.entries()) {
      const wFrame = makeMesh(`train_win_${sx > 0 ? 'l' : 'r'}_${wi + 1}`, winFrameGeo, matCream);
      wFrame.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.bodyBotY + L.bodyH * 0.58, wz);
      animGroup.add(wFrame);

      const wPane = makeMesh(`train_glass_${sx > 0 ? 'l' : 'r'}_${wi + 1}`, winPaneGeo, matGlass, false);
      wPane.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.bodyBotY + L.bodyH * 0.58, wz);
      animGroup.add(wPane);

      const wSill = makeMesh(`train_sill_${sx > 0 ? 'l' : 'r'}_${wi + 1}`, winSillGeo, matWood);
      wSill.position.set(sx * (L.bodyW * 0.5 + 0.009 * S), L.bodyBotY + L.bodyH * 0.58 - winH * 0.5 - 0.004 * S, wz);
      animGroup.add(wSill);
    }
    winFrameGeo.dispose();
  }
  winPaneGeo.dispose(); winSillGeo.dispose();

  // Front & rear end balcony railings (kept cleanly below lidHingeY so lid sweeps with zero clipping)
  const railH = 0.095 * S;
  const postGeo = new THREE.CylinderGeometry(0.009 * S, 0.010 * S, railH, 8);
  const railTopGeo = makeRoundedBox(L.bodyW * 0.86, 0.016 * S, 0.018 * S, 0.006 * S, 1, 2.6);
  for (const [rTag, sz] of [['front', 1], ['rear', -1]]) {
    const rz = sz * (L.carLen * 0.5 - 0.024 * S);
    const topRail = makeMesh(`train_rail_${rTag}`, railTopGeo, matBrass);
    topRail.position.set(0, L.bodyBotY + railH, rz);
    animGroup.add(topRail);

    for (const [pi, px] of [-L.bodyW * 0.38, 0, L.bodyW * 0.38].entries()) {
      const post = makeMesh(`train_baluster_${rTag}_${pi + 1}`, postGeo, matBrass);
      post.position.set(px, L.bodyBotY + railH * 0.5 - 0.006 * S, rz);
      animGroup.add(post);
    }
  }
  postGeo.dispose(); railTopGeo.dispose();

  // Side vintage nameplate decals
  const matNameplate = makeCanvasDecal('mat_train_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2314';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 24 EXPRESS', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.22 });

  for (const [sideTag, face] of [['l', '+x'], ['r', '-x']]) {
    mountSurfaceDecal(`train_nameplate_${sideTag}`, bodyMesh, matNameplate, [L.bodyD * 0.44, 0.052 * S], {
      face,
      offsetUV: [0, -L.bodyH * 0.26],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
  }

  // 4. Optional hollow-bay wooden toy blocks & wrapped gift cargo
  if (hasCargoBlocks) {
    const blockSize = 0.092 * S;
    const blockGeo = makeRoundedBox(blockSize, blockSize, blockSize, 0.014 * S, 2, 2.5);
    const cargoSpecs = [
      ['cargo_block_1', -0.058 * S, L.bodyD * 0.16, matBlockA, (rand() - 0.5) * 0.12],
      ['cargo_block_2', 0.056 * S, L.bodyD * 0.12, matBlockB, (rand() - 0.5) * 0.14],
      ['cargo_block_3', -0.048 * S, -L.bodyD * 0.16, matWood, (rand() - 0.5) * 0.10]
    ];
    for (const [cName, cx, cz, cMat, cYaw] of cargoSpecs) {
      const blk = makeMesh(cName, blockGeo, cMat);
      blk.position.set(cx, L.interiorFloorY + blockSize * 0.5, cz);
      blk.rotation.y = cYaw;
      animGroup.add(blk);
    }
    blockGeo.dispose();

    const giftSize = 0.102 * S;
    const giftGeo = makeRoundedBox(giftSize, giftSize, giftSize, 0.012 * S, 2, 2.6);
    const giftBox = markNamedPart(makeMesh('cargo_gift_box', giftGeo, matRoof));
    const gx = 0.052 * S;
    const gz = -L.bodyD * 0.14;
    giftBox.position.set(gx, L.interiorFloorY + giftSize * 0.5, gz);
    animGroup.add(giftBox);
    giftGeo.dispose();

    const ribA = makeMesh('cargo_gift_ribbon_x', makeRoundedBox(giftSize + 0.008 * S, giftSize + 0.008 * S, 0.020 * S, 0.004 * S, 1, 2.4), matBrass);
    ribA.position.set(gx, L.interiorFloorY + giftSize * 0.5, gz);
    animGroup.add(ribA);

    const ribB = makeMesh('cargo_gift_ribbon_z', makeRoundedBox(0.020 * S, giftSize + 0.008 * S, giftSize + 0.008 * S, 0.004 * S, 1, 2.4), matBrass);
    ribB.position.set(gx, L.interiorFloorY + giftSize * 0.5, gz);
    animGroup.add(ribB);

    const starGem = makeMesh('cargo_star_token', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))), matGlow, false);
    starGem.position.set(-0.054 * S, L.interiorFloorY + blockSize + 0.026 * S, L.bodyD * 0.14);
    starGem.rotation.set(0.35, 0.65, 0.25);
    animGroup.add(starGem);
  }

  // 5. Hinged hollow arched coach roof (lid_pivot -> lid_open_offset) + asymmetric brass roof lantern
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const roofGeo = makeVaultedChestBox(L.roofW, L.roofW * 0.96, L.lidH, L.roofD, L.roofD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.024 * S
  });
  const roofMesh = markNamedPart(makeMesh('train_roof', roofGeo, matRoof));
  roofMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(roofMesh);
  roofGeo.dispose();

  const roofRibGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    L.roofW + 0.012 * S, L.roofW * 0.96 + 0.012 * S, L.lidH + 0.010 * S,
    0.044 * S, 0.044 * S, L.archH + 0.010 * S,
    { hollow: true, wallThickness: 0.018 * S }
  ));
  for (const [rIdx, rz] of [L.bodyD * 0.20, L.bodyD * 0.80].entries()) {
    const rib = makeMesh(`train_roof_rib_${rIdx + 1}`, roofRibGeo, matBrass);
    rib.position.set(0, L.lidH * 0.5, rz);
    lidOffset.add(rib);
  }
  roofRibGeo.dispose();

  const roofClasp = makeMesh('train_roof_clasp', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.018 * S, 0.006 * S, 1, 2.8)), matBrass);
  roofClasp.position.set(0, -0.008 * S, L.bodyD + 0.010 * S);
  lidOffset.add(roofClasp);

  // Off-center cupola vent & asymmetric front-right brass lantern (hero asymmetry + night glow)
  const cupolaY = L.lidH + L.archH - 0.014 * S;
  const cupolaGeo = makeRoundedBox(L.roofW * 0.42, 0.046 * S, L.bodyD * 0.30, 0.010 * S, 2, 2.5);
  const cupola = markNamedPart(makeMesh('train_roof_cupola', cupolaGeo, matCream));
  cupola.position.set(0, cupolaY + 0.020 * S, L.bodyD * 0.36);
  lidOffset.add(cupola);
  cupolaGeo.dispose();

  const cupolaCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW * 0.48, 0.018 * S, L.bodyD * 0.34, 0.007 * S, 1, 2.6));
  const cupolaCap = makeMesh('train_roof_cupola_cap', cupolaCapGeo, matBrass);
  cupolaCap.position.set(0, cupolaY + 0.048 * S, L.bodyD * 0.36);
  lidOffset.add(cupolaCap);
  cupolaCapGeo.dispose();

  const lanX = -L.roofW * 0.16;
  const lanZ = L.bodyD * 0.74;
  const lanBaseY = L.lidH + L.archH * 0.86;
  const lanBaseGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.024 * S, 0.014 * S], [0.018 * S, 0.020 * S], [0, 0.020 * S]
  ], 12, null, 45);
  const lanBase = markNamedPart(makeMesh('train_lantern_base', lanBaseGeo, matBrass));
  lanBase.position.set(lanX, lanBaseY - 0.008 * S, lanZ);
  lidOffset.add(lanBase);
  lanBaseGeo.dispose();

  const lanCore = makeMesh('train_lantern_core', new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.044 * S, 10), matGlow, false);
  lanCore.position.set(lanX, lanBaseY + 0.032 * S, lanZ);
  lidOffset.add(lanCore);

  const lanGlass = makeMesh('train_lantern_glass', new THREE.CylinderGeometry(0.020 * S, 0.019 * S, 0.048 * S, 12), matGlass, false);
  lanGlass.position.set(lanX, lanBaseY + 0.032 * S, lanZ);
  lidOffset.add(lanGlass);

  const lanCapGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.022 * S, 0.016 * S], [0.008 * S, 0.028 * S], [0, 0.032 * S]
  ], 12, null, 45);
  const lanCap = makeMesh('train_lantern_cap', lanCapGeo, matBrass);
  lanCap.position.set(lanX, lanBaseY + 0.054 * S, lanZ);
  lidOffset.add(lanCap);
  lanCapGeo.dispose();

  // 6. Standard sockets & analytical physics collider
  addSocket('interior_socket', animGroup, [0, L.interiorFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, cupolaY + 0.058 * S, L.bodyD * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.deckY + L.deckH * 0.44, L.carLen * 0.5 + 0.078 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, L.deckY + L.deckH * 0.44, -(L.carLen * 0.5 + 0.060 * S)], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_train_body',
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