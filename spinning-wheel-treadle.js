// Asset: spinning_wheel_treadle | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Saxony treadle spinning wheel with articulated foot treadle, spoked drive wheel, flyer/bobbin, and optional wool distaff.
// Built for OpenPoly3D V1.0 modular compiler (models/spinning_wheel_treadle/recipe.js).

export const meta = {
  id: 'spinning_wheel_treadle',
  name: 'Spinning Wheel with Treadle',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'animated_mechanism', 'customizable_colorway'],
  sceneTags: ['crafting', 'spinning_wheel', 'treadle', 'textile', 'wood', 'artisan', 'cottage', 'workshop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Bench deck workspace between drive wheel and flyer for shears, spools, or craft tools',
    interior_socket: 'Flyer and bobbin focal point for spinning fiber or arcane enchantment VFX',
    top_stack: 'Mother-of-all upper mount for placing small lantern charms or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heirloom_oak',
      options: ['heirloom_oak', 'nordic_birch', 'enchanted_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.48,
      max: 0.68,
      step: 0.02
    },
    spokeCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasDistaff: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    treadlePress: {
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
      label: 'Heirloom Oak Wheel',
      values: { colorway: 'heirloom_oak', accentColor: '', wheelDiameter: 0.58, spokeCount: 8, hasDistaff: true, treadlePress: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Birch Wheel',
      values: { colorway: 'nordic_birch', accentColor: '', wheelDiameter: 0.48, spokeCount: 6, hasDistaff: false, treadlePress: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Guild Walnut Wheel',
      values: { colorway: 'enchanted_walnut', accentColor: '#FF9E2C', wheelDiameter: 0.68, spokeCount: 12, hasDistaff: true, treadlePress: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Moonlit Enchanted Loom',
      values: { colorway: 'enchanted_walnut', accentColor: '#00E5FF', wheelDiameter: 0.60, spokeCount: 10, hasDistaff: true, treadlePress: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Minimalist Spindle Bench',
      values: { colorway: 'nordic_birch', accentColor: '#C93B4B', wheelDiameter: 0.64, spokeCount: 8, hasDistaff: false, treadlePress: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_weaving_loom',
    'wool_yarn_basket',
    'tailor_cutting_table',
    'artisan_dye_vat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heirloom_oak', 'nordic_birch', 'enchanted_walnut'], 'heirloom_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelDiameter = clamp(options.wheelDiameter, 0.48, 0.68, 0.58);
  const spokeCount = clampInt(options.spokeCount, 6, 12, 8);
  const hasDistaff = options.hasDistaff !== undefined ? Boolean(options.hasDistaff) : true;
  const treadlePress = clamp(options.treadlePress, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wheelDiameter, spokeCount, hasDistaff, treadlePress, nightMode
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
    heirloom_oak: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      brass: '#D4A24C',
      iron: '#3A414A',
      leather: '#5A3A22',
      yarn: '#C93B4B',
      wool: '#FFF6E5',
      basket: '#B98C56',
      glow: '#FF9E2C'
    },
    nordic_birch: {
      wood: '#C8A477',
      darkWood: '#8E6B43',
      brass: '#D9B15F',
      iron: '#4B5460',
      leather: '#734B2D',
      yarn: '#2F6FD6',
      wool: '#F7F1E3',
      basket: '#C9A878',
      glow: '#FFAE42'
    },
    enchanted_walnut: {
      wood: '#6A442A',
      darkWood: '#462B1A',
      brass: '#E2B657',
      iron: '#2F3540',
      leather: '#492E1C',
      yarn: '#8A4FFF',
      wool: '#EFE8F8',
      basket: '#8F6A44',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.heirloom_oak;
  const accentHex = resolveHex(accentColor, pal.yarn);
  const glowHex = resolveHex(accentColor, pal.glow);

  const rWheel = wheelDiameter * 0.5;
  const benchW = 0.88;
  const benchD = 0.25;
  const benchH = 0.052;
  const benchY = 0.44;
  const benchTopY = benchY + benchH * 0.5;
  const benchBotY = benchY - benchH * 0.5;
  const legTopX = 0.35;
  const legTopZ = 0.082;
  const legBotX = 0.43;
  const legBotZ = 0.175;
  const stretcherY = 0.115;
  const stretcherT = stretcherY / (benchBotY + 0.012);
  const stretcherX = legBotX + (legTopX - legBotX) * stretcherT;
  const stretcherZ = legBotZ + (legTopZ - legBotZ) * stretcherT;
  const wheelX = -0.15;
  const grooveZ = -0.028;
  const wheelY = benchTopY + rWheel + 0.056;
  const rimHalfT = 0.022;
  const rRimOut = rWheel;
  const rRimIn = rWheel - 0.038;
  const rHub = 0.044;
  const uprightZFront = 0.072;
  const uprightZRear = -0.105;
  const flyerX = 0.255;
  const flyerY = benchTopY + 0.235;
  const rWhorl = 0.046;
  const rBobbin = 0.036;
  const treadleLen = 0.37;
  const treadleW = 0.155;
  const treadleThick = 0.022;
  const treadleHingeZ = -stretcherZ;
  const treadleAngle = treadlePress * 0.165;
  const rBasket = 0.135;

  const L = strictLayout({
    rWheel, benchW, benchD, benchH, benchY, benchTopY, benchBotY,
    legTopX, legTopZ, legBotX, legBotZ, stretcherY, stretcherX, stretcherZ,
    wheelX, grooveZ, wheelY, rimHalfT, rRimOut, rRimIn, rHub,
    uprightZFront, uprightZRear, flyerX, flyerY, rWhorl, rBobbin,
    treadleLen, treadleW, treadleThick, treadleHingeZ, treadleAngle, rBasket,
    spokeCount, hasDistaff
  });

  const smooth = roleProfile.smoothness || 2.35;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_wheel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: weather
  });
  const matDarkWood = makeMat('mat_wheel_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.02, weathering: weather
  });
  const matWheelRim = makeMat('mat_wheel_rim_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02, aoAxis: 'radial_y', weathering: weather
  });
  const matWheelSpoke = makeMat('mat_wheel_spoke_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.74, metalness: 0.02, aoAxis: 'radial_z', weathering: weather
  });
  const matBrass = makeMat('mat_wheel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, weathering: weather
  });
  const matIron = makeMat('mat_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: weather
  });
  const matLeather = makeMat('mat_wheel_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matYarn = makeMat('mat_wheel_yarn', 'cloth_accent', {
    color: accentHex, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matWool = makeMat('mat_wheel_wool', 'cloth_accent', {
    color: pal.wool, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBasket = makeMat('mat_wheel_basket', 'primary_surface', {
    color: pal.basket, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_wheel_glass', 'glass_clear', {
    color: '#DDF3FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matFlame = makeMat('mat_wheel_flame', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heirloom_oak;
    const yHex = rHex(applied.accentColor, p.yarn);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
    if (matByName.mat_wheel_dark_wood) matByName.mat_wheel_dark_wood.color.set(p.darkWood);
    if (matByName.mat_wheel_rim_wood) matByName.mat_wheel_rim_wood.color.set(p.wood);
    if (matByName.mat_wheel_spoke_wood) matByName.mat_wheel_spoke_wood.color.set(p.darkWood);
    if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
    if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
    if (matByName.mat_wheel_leather) matByName.mat_wheel_leather.color.set(p.leather);
    if (matByName.mat_wheel_yarn) matByName.mat_wheel_yarn.color.set(yHex);
    if (matByName.mat_wheel_wool) matByName.mat_wheel_wool.color.set(p.wool);
    if (matByName.mat_wheel_basket) matByName.mat_wheel_basket.color.set(p.basket);
    if (matByName.mat_wheel_flame) {
      matByName.mat_wheel_flame.color.set(gHex);
      setDayEmissive(matByName.mat_wheel_flame, gHex, 0.22);
      setNightEmissive(matByName.mat_wheel_flame, gHex, 1.55);
    }
  });

  // 1. Primary Bench Plank & Carved Edge Moulding
  const benchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.benchH, L.benchD, 0.014, 2, smooth));
  const benchMesh = markNamedPart(makeMesh('wheel_bench_deck', benchGeo, matWood));
  benchMesh.position.set(0, L.benchY, 0);
  animGroup.add(benchMesh);
  benchGeo.dispose();

  const apronGeo = makeRoundedBox(L.benchW - 0.08, 0.026, L.benchD - 0.05, 0.008, 1, 2.5);
  const apronMesh = makeMesh('wheel_bench_apron', apronGeo, matDarkWood);
  apronMesh.position.set(0, L.benchBotY - 0.006, 0);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const matBadge = makeCanvasDecal('mat_wheel_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2512';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(46, h * 0.5, 22, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(46, h * 0.5);
      ctx2d.lineTo(46 + Math.cos(a) * 20, h * 0.5 + Math.sin(a) * 20);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F7DF9B';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUILD MILL', 82, h * 0.42, w - 98);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('CRAFTED 1842', 82, h * 0.72, w - 98);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('bench_maker_plaque', benchMesh, matBadge, [0.17, 0.036], {
    face: '+z',
    offsetUV: [0.05, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 2. Four Splayed Turned Legs, Foot Ferrules & Lower H-Frame Stretchers
  const footPadGeo = makeLatheProfile([
    [0, 0], [0.029, 0], [0.030, 0.009], [0.025, 0.020], [0.020, 0.026], [0, 0.026]
  ], 14);
  const legRingGeo = new THREE.TorusGeometry(0.024, 0.0055, 8, 14);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pBot = [sx * L.legBotX, 0.016, sz * L.legBotZ];
      const pTop = [sx * L.legTopX, L.benchBotY + 0.012, sz * L.legTopZ];
      makeStrutBetween(`bench_leg_${tag}`, pBot, pTop, [0.020, 0.025], matDarkWood, {
        embedA: 0.008, embedB: 0.014, radialSeg: 12, parent: animGroup
      });

      const footPad = makeMesh(`bench_foot_pad_${tag}`, footPadGeo, matBrass);
      footPad.position.set(sx * L.legBotX, 0, sz * L.legBotZ);
      animGroup.add(footPad);

      const midX = (pBot[0] + pTop[0]) * 0.5;
      const midY = (pBot[1] + pTop[1]) * 0.52;
      const midZ = (pBot[2] + pTop[2]) * 0.5;
      const collar = makeMesh(`bench_leg_collar_${tag}`, legRingGeo, matBrass);
      collar.rotation.x = Math.PI / 2;
      collar.position.set(midX, midY, midZ);
      animGroup.add(collar);
    }

    makeStrutBetween(
      `side_stretcher_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.stretcherX, L.stretcherY, -L.stretcherZ],
      [sx * L.stretcherX, L.stretcherY, L.stretcherZ],
      [0.015, 0.015], matWood, { embed: 0.014, radialSeg: 10, parent: animGroup }
    );
  }
  footPadGeo.dispose();
  legRingGeo.dispose();

  makeStrutBetween(
    'rear_treadle_axle_bar',
    [-L.stretcherX, L.stretcherY, -L.stretcherZ],
    [L.stretcherX, L.stretcherY, -L.stretcherZ],
    [0.016, 0.016], matDarkWood, { embed: 0.016, radialSeg: 10, parent: animGroup }
  );

  // 3. Hinged Foot Treadle (lever_pivot, Zeroed Rest Pose + makeOffsetGroup preview)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.wheelX, L.stretcherY, L.treadleHingeZ], {
    role: 'foot_treadle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-12, 11] },
    defaultOpenRatio: treadlePress
  }));
  const treadleOffset = makeOffsetGroup(leverPivot, 'treadle_press_offset', { rot: [L.treadleAngle, 0, 0] });

  const treadleShape = [
    [-L.treadleW * 0.40, 0],
    [L.treadleW * 0.40, 0],
    [L.treadleW * 0.50, L.treadleLen * 0.85],
    [L.treadleW * 0.36, L.treadleLen],
    [-L.treadleW * 0.36, L.treadleLen],
    [-L.treadleW * 0.50, L.treadleLen * 0.85]
  ];
  const treadleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(treadleShape, L.treadleThick, 0.005, {
    axis: 'y', cornerRadius: 0.016, bevelSegments: 2
  }));
  const treadleMesh = markNamedPart(makeMesh('treadle_pedal', treadleGeo, matWood));
  treadleMesh.position.set(0, 0.008, 0);
  treadleOffset.add(treadleMesh);
  treadleGeo.dispose();

  const hingeCollarGeo = makeRoundedBox(0.026, 0.036, 0.038, 0.006, 1, 2.5);
  for (const sx of [-1, 1]) {
    const collar = makeMesh(`treadle_hinge_${sx > 0 ? 'l' : 'r'}`, hingeCollarGeo, matBrass);
    collar.position.set(sx * (L.treadleW * 0.34), 0.002, 0.006);
    treadleOffset.add(collar);
  }
  hingeCollarGeo.dispose();

  const ribGeo = makeRoundedBox(L.treadleW * 0.72, 0.006, 0.014, 0.002, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const rib = makeMesh(`treadle_grip_rib_${i + 1}`, ribGeo, matDarkWood);
    rib.position.set(0, L.treadleThick * 0.5 + 0.009, 0.11 + i * 0.062);
    treadleOffset.add(rib);
  }
  ribGeo.dispose();

  const clevisLocalZ = L.treadleLen * 0.76;
  const clevisLocalX = L.treadleW * 0.44;
  const clevisLoop = makeMesh('treadle_clevis_loop', new THREE.TorusGeometry(0.016, 0.005, 8, 12), matLeather);
  clevisLoop.rotation.y = Math.PI / 2;
  clevisLoop.position.set(clevisLocalX, 0.014, clevisLocalZ);
  treadleOffset.add(clevisLoop);

  // 4. Drive Wheel Support Uprights, Brass Bearings, Iron Axle & Forged Crank
  const uprightH = L.wheelY - L.benchTopY + 0.048;
  const uprightGeo = makeLatheProfile([
    [0, 0], [0.032, 0], [0.032, 0.022], [0.024, 0.055],
    [0.018, uprightH * 0.35], [0.026, uprightH * 0.52], [0.019, uprightH * 0.72],
    [0.025, uprightH - 0.045], [0.023, uprightH - 0.012], [0.014, uprightH], [0, uprightH]
  ], 14);
  const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.046, 0.028, 0.008, 1, 2.6));

  for (const [tag, uz] of [['front', L.uprightZFront], ['rear', L.uprightZRear]]) {
    const post = markNamedPart(makeMesh(`wheel_upright_${tag}`, uprightGeo, matWood));
    post.position.set(L.wheelX, L.benchTopY - 0.010, uz);
    animGroup.add(post);

    const bearing = makeMesh(`wheel_bearing_${tag}`, bearingGeo, matBrass);
    bearing.position.set(L.wheelX, L.wheelY, uz);
    animGroup.add(bearing);
  }
  uprightGeo.dispose();
  bearingGeo.dispose();

  makeStrutBetween(
    'wheel_main_axle',
    [L.wheelX, L.wheelY, L.uprightZRear - 0.022],
    [L.wheelX, L.wheelY, L.uprightZFront + 0.042],
    [0.012, 0.012], matIron, { embed: 0.004, radialSeg: 12, parent: animGroup }
  );

  // Crank arm & Footman connecting rod coupled dynamically to treadlePress
  const crankZ = L.uprightZFront + 0.034;
  const crankPinX = L.wheelX + 0.052;
  const crankPinY = L.wheelY - 0.028 - treadlePress * 0.035;
  makeStrutBetween(
    'wheel_crank_arm',
    [L.wheelX, L.wheelY, crankZ],
    [crankPinX, crankPinY, crankZ],
    [0.011, 0.010], matIron, { embed: 0.006, radialSeg: 10, parent: animGroup }
  );
  const crankPinCap = makeMesh('wheel_crank_pin', new THREE.CylinderGeometry(0.011, 0.011, 0.036, 10), matBrass);
  crankPinCap.rotation.x = Math.PI / 2;
  crankPinCap.position.set(crankPinX, crankPinY, crankZ + 0.012);
  animGroup.add(crankPinCap);

  const clevisWorldX = L.wheelX + clevisLocalX;
  const clevisWorldY = L.stretcherY + 0.014 * Math.cos(L.treadleAngle) - clevisLocalZ * Math.sin(L.treadleAngle);
  const clevisWorldZ = L.treadleHingeZ + 0.014 * Math.sin(L.treadleAngle) + clevisLocalZ * Math.cos(L.treadleAngle);
  makeStrutBetween(
    'footman_pitman_rod',
    [clevisWorldX, clevisWorldY, clevisWorldZ],
    [crankPinX, crankPinY, crankZ + 0.014],
    [0.011, 0.010], matDarkWood, { embedA: 0.008, embedB: 0.008, radialSeg: 10, parent: animGroup }
  );

  // 5. Spoked Drive Wheel (rotor_pivot, centered at local [0, 0, 0])
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.wheelX, L.wheelY, L.grooveZ], {
    role: 'drive_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 34, spinAxis: 'z' }
  }));

  const rimProfile = [
    [L.rRimIn, -L.rimHalfT],
    [L.rRimOut, -L.rimHalfT * 0.92],
    [L.rRimOut, -L.rimHalfT * 0.40],
    [L.rRimOut - 0.013, 0],
    [L.rRimOut, L.rimHalfT * 0.40],
    [L.rRimOut, L.rimHalfT * 0.92],
    [L.rRimIn, L.rimHalfT],
    [L.rRimIn - 0.004, L.rimHalfT * 0.50],
    [L.rRimIn - 0.004, -L.rimHalfT * 0.50],
    [L.rRimIn, -L.rimHalfT]
  ];
  const rimGeo = makeLatheProfile(rimProfile, 36);
  const rimMesh = markNamedPart(makeMesh('drive_wheel_rim', rimGeo, matWheelRim));
  rimMesh.rotation.x = Math.PI / 2;
  rotorPivot.add(rimMesh);
  rimGeo.dispose();

  const innerRing = makeMesh('drive_wheel_brass_inlay', new THREE.TorusGeometry(L.rRimIn + 0.004, 0.0055, 8, 32), matBrass);
  rotorPivot.add(innerRing);

  const hubGeo = makeLatheProfile([
    [0, -0.042], [0.032, -0.042], [L.rHub, -0.022], [L.rHub + 0.006, 0],
    [L.rHub, 0.022], [0.032, 0.042], [0, 0.042]
  ], 18);
  const hubMesh = markNamedPart(makeMesh('drive_wheel_hub', hubGeo, matWheelRim));
  hubMesh.rotation.x = Math.PI / 2;
  rotorPivot.add(hubMesh);
  hubGeo.dispose();

  for (const sz of [-1, 1]) {
    const cap = makeMesh(`drive_wheel_hub_cap_${sz > 0 ? 'f' : 'b'}`, new THREE.TorusGeometry(0.030, 0.006, 8, 16), matBrass);
    cap.position.set(0, 0, sz * 0.038);
    rotorPivot.add(cap);
  }

  const spokeLen = L.rRimIn - L.rHub * 0.65 + 0.012;
  const spokeGeo = makeLatheProfile([
    [0, 0], [0.011, 0], [0.013, spokeLen * 0.18], [0.008, spokeLen * 0.38],
    [0.014, spokeLen * 0.55], [0.009, spokeLen * 0.78], [0.012, spokeLen], [0, spokeLen]
  ], 10);
  for (let i = 0; i < L.spokeCount; i++) {
    const ang = (i / L.spokeCount) * Math.PI * 2;
    const spoke = makeMesh(`drive_wheel_spoke_${i + 1}`, spokeGeo, matWheelSpoke);
    spoke.rotation.z = ang;
    spoke.position.set(-Math.sin(ang) * (L.rHub * 0.65), Math.cos(ang) * (L.rHub * 0.65), 0);
    rotorPivot.add(spoke);
  }
  spokeGeo.dispose();

  // 6. Mother-of-All, Tension Screw, Maidens & Flyer/Bobbin (flyer_pivot)
  const motherGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.042, 0.23, 0.010, 2, smooth));
  const motherMesh = markNamedPart(makeMesh('mother_of_all_block', motherGeo, matDarkWood));
  motherMesh.position.set(L.flyerX, L.benchTopY + 0.018, 0.005);
  animGroup.add(motherMesh);
  motherGeo.dispose();

  const screwGeo = makeLatheProfile([
    [0, 0], [0.015, 0], [0.015, 0.075], [0.022, 0.088],
    [0.036, 0.105], [0.038, 0.125], [0.028, 0.140], [0, 0.144]
  ], 14);
  const tensionScrew = markNamedPart(makeMesh('tension_adjust_screw', screwGeo, matWood));
  tensionScrew.rotation.z = -Math.PI / 2;
  tensionScrew.position.set(L.benchW * 0.5 - 0.03, L.benchY, 0);
  animGroup.add(tensionScrew);
  screwGeo.dispose();

  const maidenH = L.flyerY - L.benchTopY + 0.025;
  const maidenGeo = makeLatheProfile([
    [0, 0], [0.022, 0], [0.017, maidenH * 0.25], [0.023, maidenH * 0.52],
    [0.015, maidenH * 0.78], [0.021, maidenH - 0.016], [0.012, maidenH], [0, maidenH]
  ], 12);
  for (const [tag, mz] of [['rear', -0.095], ['front', 0.102]]) {
    const maiden = markNamedPart(makeMesh(`flyer_maiden_${tag}`, maidenGeo, matWood));
    maiden.position.set(L.flyerX, L.benchTopY + 0.028, mz);
    animGroup.add(maiden);

    const strap = makeMesh(`maiden_leather_bearing_${tag}`, new THREE.TorusGeometry(0.018, 0.0055, 8, 14), matLeather);
    strap.position.set(L.flyerX, L.flyerY, mz);
    animGroup.add(strap);
  }
  maidenGeo.dispose();

  const flyerPivot = markNamedPart(mountPivotAtLocal('flyer_pivot', animGroup, [L.flyerX, L.flyerY, 0], {
    role: 'flyer_spindle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 136, spinAxis: 'z' }
  }));

  const spindleBar = makeMesh('flyer_spindle_shaft', new THREE.CylinderGeometry(0.008, 0.008, 0.23, 10), matIron);
  spindleBar.rotation.x = Math.PI / 2;
  spindleBar.position.set(0, 0, 0.004);
  flyerPivot.add(spindleBar);

  const whorlGeo = makeLatheProfile([
    [0, -0.014], [L.rWhorl, -0.014], [L.rWhorl, -0.006],
    [L.rWhorl - 0.009, 0], [L.rWhorl, 0.006], [L.rWhorl, 0.014], [0, 0.014]
  ], 20);
  const whorlMesh = markNamedPart(makeMesh('flyer_pulley_whorl', whorlGeo, matWheelRim));
  whorlMesh.rotation.x = Math.PI / 2;
  whorlMesh.position.set(0, 0, L.grooveZ);
  flyerPivot.add(whorlMesh);
  whorlGeo.dispose();

  const bobbinGeo = makeLatheProfile([
    [0, -0.052], [0.036, -0.052], [0.036, -0.044], [0.014, -0.042],
    [0.014, 0.042], [0.036, 0.044], [0.036, 0.052], [0, 0.052]
  ], 16);
  const bobbinMesh = markNamedPart(makeMesh('flyer_bobbin_spool', bobbinGeo, matDarkWood));
  bobbinMesh.rotation.x = Math.PI / 2;
  bobbinMesh.position.set(0, 0, 0.034);
  flyerPivot.add(bobbinMesh);
  bobbinGeo.dispose();

  const yarnRollGeo = makeLatheProfile([
    [0, -0.042], [0.018, -0.042], [L.rBobbin, -0.022], [L.rBobbin + 0.004, 0],
    [L.rBobbin, 0.022], [0.018, 0.042], [0, 0.042]
  ], 16);
  const yarnRoll = markNamedPart(makeMesh('bobbin_spun_yarn', yarnRollGeo, matYarn));
  yarnRoll.rotation.x = Math.PI / 2;
  yarnRoll.position.set(0, 0, 0.034);
  flyerPivot.add(yarnRoll);
  yarnRollGeo.dispose();

  for (const sx of [-1, 1]) {
    const armGeo = makeTaperedTube([
      [0, 0, 0.088],
      [sx * 0.046, 0, 0.084],
      [sx * 0.056, 0, 0.048],
      [sx * 0.054, 0, -0.018]
    ], [0.009, 0.0085, 0.008, 0.007], 14, 8);
    const arm = makeMesh(`flyer_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matWood);
    flyerPivot.add(arm);
    armGeo.dispose();

    for (let h = 0; h < 3; h++) {
      const hook = makeMesh(`flyer_hook_${sx > 0 ? 'l' : 'r'}_${h + 1}`, new THREE.TorusGeometry(0.006, 0.0022, 6, 10), matBrass);
      hook.position.set(sx * 0.048, 0, 0.004 + h * 0.026);
      flyerPivot.add(hook);
    }
  }

  const orificeGeo = makeLatheProfile([
    [0, 0], [0.012, 0], [0.010, 0.018], [0.016, 0.030], [0.007, 0.030], [0, 0.018]
  ], 12);
  const orifice = makeMesh('flyer_brass_orifice', orificeGeo, matBrass);
  orifice.rotation.x = Math.PI / 2;
  orifice.position.set(0, 0, 0.095);
  flyerPivot.add(orifice);
  orificeGeo.dispose();

  // 7. Mathematically Tangent Endless Drive Band
  const rBelt1 = L.rRimOut - 0.010;
  const rBelt2 = L.rWhorl - 0.004;
  const dxBelt = L.flyerX - L.wheelX;
  const dyBelt = L.flyerY - L.wheelY;
  const distBelt = Math.hypot(dxBelt, dyBelt);
  const phiBelt = Math.atan2(dyBelt, dxBelt);
  const alphaBelt = Math.acos(clamp((rBelt1 - rBelt2) / distBelt, -0.95, 0.95, 0.5));
  const beltPts = [];
  const arcSteps1 = 18;
  const a1Start = phiBelt + alphaBelt;
  const a1End = phiBelt + Math.PI * 2 - alphaBelt;
  for (let i = 0; i <= arcSteps1; i++) {
    const a = a1Start + (a1End - a1Start) * (i / arcSteps1);
    beltPts.push([L.wheelX + Math.cos(a) * rBelt1, L.wheelY + Math.sin(a) * rBelt1, L.grooveZ]);
  }
  const arcSteps2 = 10;
  const a2Start = phiBelt - alphaBelt;
  const a2End = phiBelt + alphaBelt;
  for (let i = 0; i <= arcSteps2; i++) {
    const a = a2Start + (a2End - a2Start) * (i / arcSteps2);
    beltPts.push([L.flyerX + Math.cos(a) * rBelt2, L.flyerY + Math.sin(a) * rBelt2, L.grooveZ]);
  }
  const driveBandGeo = makeTaperedTube(beltPts, 0.0045, 36, 6, { closed: true });
  const driveBand = markNamedPart(makeMesh('wheel_drive_band', driveBandGeo, matLeather));
  animGroup.add(driveBand);
  driveBandGeo.dispose();

  // 8. Hanging Artisan Brass Oil Lantern (Localized Night Emissive Focal Affordance)
  const lanternBaseX = L.wheelX - 0.255;
  const lanternTopY = L.benchTopY + 0.34;
  const bracketGeo = makeTaperedTube([
    [L.wheelX - 0.22, L.benchTopY - 0.006, 0.06],
    [L.wheelX - 0.23, L.benchTopY + 0.24, 0.06],
    [L.wheelX - 0.24, lanternTopY + 0.05, 0.06],
    [lanternBaseX - 0.055, lanternTopY + 0.04, 0.06],
    [lanternBaseX - 0.06, lanternTopY, 0.06]
  ], [0.011, 0.009, 0.008, 0.007, 0.006], 18, 8);
  const bracketMesh = markNamedPart(makeMesh('lantern_bracket_arm', bracketGeo, matIron));
  animGroup.add(bracketMesh);
  bracketGeo.dispose();

  const lanternX = lanternBaseX - 0.06;
  const lanternZ = 0.06;
  const lanternGroup = makeGroup('artisan_oil_lantern');
  lanternGroup.position.set(lanternX, lanternTopY - 0.085, lanternZ);
  animGroup.add(lanternGroup);

  const lCapGeo = makeLatheProfile([
    [0, 0.050], [0.016, 0.050], [0.036, 0.032], [0.044, 0.022], [0, 0.022]
  ], 14);
  lanternGroup.add(makeMesh('lantern_brass_cap', lCapGeo, matBrass));
  lCapGeo.dispose();

  const lBaseGeo = makeLatheProfile([
    [0, -0.052], [0.036, -0.052], [0.044, -0.034], [0.034, -0.022], [0, -0.022]
  ], 14);
  lanternGroup.add(makeMesh('lantern_brass_base', lBaseGeo, matBrass));
  lBaseGeo.dispose();

  const lGlassGeo = makeLatheProfile([
    [0, -0.026], [0.030, -0.026], [0.036, 0], [0.030, 0.026], [0, 0.026]
  ], 14);
  lanternGroup.add(makeMesh('lantern_glass_globe', lGlassGeo, matGlass, false));
  lGlassGeo.dispose();

  const lFlameGeo = makeLatheProfile([
    [0, -0.016], [0.012, -0.010], [0.013, 0.002], [0.006, 0.016], [0, 0.022]
  ], 10);
  lanternGroup.add(makeMesh('lantern_flame_core', lFlameGeo, matFlame, false));
  lFlameGeo.dispose();

  const lRing = makeMesh('lantern_hang_ring', new THREE.TorusGeometry(0.014, 0.0035, 6, 12), matBrass);
  lRing.position.set(0, 0.068, 0);
  lanternGroup.add(lRing);

  // 9. Optional Tall Distaff with Wool Roving & Cozy Wicker Yarn Basket (hasDistaff structure knob)
  if (L.hasDistaff) {
    const distX = L.flyerX + 0.135;
    const distZ = -0.068;
    const distH = 0.78;
    const distPoleGeo = makeLatheProfile([
      [0, 0], [0.020, 0], [0.016, 0.06], [0.012, distH * 0.55],
      [0.016, distH * 0.72], [0.011, distH - 0.03], [0.015, distH - 0.01], [0, distH]
    ], 12);
    const distPole = markNamedPart(makeMesh('distaff_wooden_pole', distPoleGeo, matWood));
    distPole.position.set(distX, L.benchTopY - 0.010, distZ);
    distPole.rotation.z = -0.06;
    animGroup.add(distPole);
    distPoleGeo.dispose();

    const woolTopX = distX + Math.sin(0.06) * (distH * 0.80);
    const woolTopY = L.benchTopY + Math.cos(0.06) * (distH * 0.80);
    const rovingGeo = makeSmoothBlob(0.072, {
      wSeg: 14, hSeg: 10, amp: 0.11, freq: 3.2, scaleX: 0.88, scaleY: 1.65, scaleZ: 0.88, seed: 19
    });
    const rovingMesh = markNamedPart(makeMesh('distaff_wool_roving', rovingGeo, matWool));
    rovingMesh.position.set(woolTopX, woolTopY, distZ);
    rovingMesh.rotation.z = -0.06;
    animGroup.add(rovingMesh);
    rovingGeo.dispose();

    const ribbonGeo = new THREE.TorusGeometry(0.060, 0.010, 8, 18);
    const ribbon = makeMesh('distaff_wool_ribbon', ribbonGeo, matYarn);
    ribbon.rotation.x = Math.PI / 2;
    ribbon.rotation.y = -0.06;
    ribbon.position.set(woolTopX, woolTopY - 0.012, distZ);
    animGroup.add(ribbon);
    ribbonGeo.dispose();

    const wispGeo = makeTaperedTube([
      [woolTopX - 0.02, woolTopY - 0.09, distZ + 0.03],
      [L.flyerX + 0.09, L.flyerY + 0.14, 0.06],
      [L.flyerX + 0.02, L.flyerY + 0.02, 0.11],
      [L.flyerX, L.flyerY, 0.105]
    ], [0.011, 0.006, 0.0035, 0.0025], 16, 6);
    const wisp = makeMesh('spinning_wool_thread', wispGeo, matWool);
    animGroup.add(wisp);
    wispGeo.dispose();

    // Floor-resting wicker yarn basket spaced outside the +X leg footprint (sum-of-radii safe)
    const basketX = L.legBotX + L.rBasket + 0.065;
    const basketZ = 0.08;
    const basketGeo = makeLatheProfile([
      [0, 0], [L.rBasket * 0.78, 0], [L.rBasket * 0.96, 0.055], [L.rBasket, 0.145],
      [L.rBasket * 1.04, 0.168], [L.rBasket * 0.92, 0.172], [L.rBasket * 0.86, 0.145],
      [L.rBasket * 0.72, 0.028], [0, 0.028]
    ], 18);
    const basketMesh = markNamedPart(makeMesh('yarn_wicker_basket', basketGeo, matBasket));
    basketMesh.position.set(basketX, 0, basketZ);
    animGroup.add(basketMesh);
    basketGeo.dispose();

    const ballGeo = makeSmoothBlob(0.052, { wSeg: 12, hSeg: 10, amp: 0.05, freq: 4.0, seed: 31 });
    const yarnBalls = [
      { dx: -0.042, dy: 0.125, dz: 0.022, mat: matYarn },
      { dx: 0.044, dy: 0.128, dz: 0.018, mat: matWool },
      { dx: 0.002, dy: 0.158, dz: -0.030, mat: matYarn }
    ];
    for (let bi = 0; bi < yarnBalls.length; bi++) {
      const b = yarnBalls[bi];
      const ball = makeMesh(`basket_yarn_ball_${bi + 1}`, ballGeo, b.mat);
      ball.position.set(basketX + b.dx, b.dy, basketZ + b.dz);
      ball.rotation.set((rand() - 0.5) * 0.5, (rand() - 0.5) * 0.8, (rand() - 0.5) * 0.5);
      animGroup.add(ball);
    }
    ballGeo.dispose();
  }

  // 10. Strongly-Bound Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0.05, L.benchTopY + 0.004, 0.02], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('interior_socket', animGroup, [L.flyerX, L.flyerY, 0.034], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.flyerX, L.benchTopY + 0.040, 0.005], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_spinning_wheel_frame',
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