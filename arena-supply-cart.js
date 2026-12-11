// Asset: arena_supply_cart | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized gladiator/fantasy arena supply cart with rolling spoked wheels, hollow armory chest, cargo bay, and awning.

export const meta = {
  id: 'arena_supply_cart',
  name: 'Arena Supply Cart',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'light_source', 'customizable_colorway'],
  sceneTags: ['arena', 'cart', 'supply', 'dungeon', 'gladiator', 'prop', 'fantasy', 'wagon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside rear armory coffer cavity for arena relics, potions, or loot drops',
    top_stack: 'Top center of closed armory coffer lid for stacking small supplies',
    slot_1: 'Front-left cargo bay deck slot for kegs, crates, or melee gear',
    slot_2: 'Front-right cargo bay deck slot for rations, shields, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'colosseum_crimson',
      options: ['colosseum_crimson', 'champion_cobalt', 'obsidian_forge']
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.02,
      min: 0.85,
      max: 1.25,
      step: 0.05
    },
    hasSupplyCargo: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCanopy: {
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
      label: 'Colosseum Supply Cart',
      values: { colorway: 'colosseum_crimson', cartWidth: 1.02, hasSupplyCargo: true, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Forge Handcart',
      values: { colorway: 'obsidian_forge', cartWidth: 0.85, hasSupplyCargo: false, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Champion Wagon',
      values: { colorway: 'champion_cobalt', cartWidth: 1.25, hasSupplyCargo: true, hasCanopy: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Arena Resupply',
      values: { colorway: 'obsidian_forge', cartWidth: 1.05, hasSupplyCargo: true, hasCanopy: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Cargo Cart',
      values: { colorway: 'champion_cobalt', cartWidth: 1.15, hasSupplyCargo: true, hasCanopy: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'gladiator_shield_stand',
    'ironbound_supply_crate',
    'colosseum_brazier_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeSubdividedSheet, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['colosseum_crimson', 'champion_cobalt', 'obsidian_forge'], 'colosseum_crimson');
  const cartWidth = clamp(options.cartWidth, 0.85, 1.25, 1.02);
  const hasSupplyCargo = options.hasSupplyCargo !== undefined ? Boolean(options.hasSupplyCargo) : true;
  const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, cartWidth, hasSupplyCargo, hasCanopy, openAmount, nightMode, scale: scaleVal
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
    colosseum_crimson: {
      wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C',
      cloth: '#C93B4B', clothTrim: '#FFF6E5', leather: '#5A3A22', glow: '#FF9E2C'
    },
    champion_cobalt: {
      wood: '#8F6138', woodDark: '#5E3D22', iron: '#434C59', brass: '#E2B44C',
      cloth: '#2F6FD6', clothTrim: '#FFF6E5', leather: '#52341F', glow: '#00E5FF'
    },
    obsidian_forge: {
      wood: '#5E493A', woodDark: '#3E3026', iron: '#2C313A', brass: '#C78A3B',
      cloth: '#8F2D3A', clothTrim: '#E2C285', leather: '#3F2B1D', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.colosseum_crimson;

  const S = scaleVal;
  const bedW = cartWidth * S;
  const bedL = 1.46 * S;
  const bedWallH = 0.34 * S;
  const wallThick = 0.055 * S;
  const recessDepth = 0.25 * S;
  const innerW = bedW - 2 * wallThick;
  const innerL = bedL - 2 * wallThick;

  const rWheel = 0.34 * S;
  const tireTubeR = 0.032 * S;
  const axleY = rWheel;
  const axleZ = -0.06 * S;
  const wheelX = bedW * 0.5 + 0.115 * S;

  const bolsterH = 0.085 * S;
  const deckY = axleY + bolsterH;
  const bedTopY = deckY + bedWallH;
  const cavityFloorY = bedTopY - recessDepth;

  const chestW = innerW - 0.06 * S;
  const chestD = 0.46 * S;
  const chestBaseH = 0.26 * S;
  const chestLidH = 0.10 * S;
  const chestArchH = 0.085 * S;
  const chestCenterZ = -bedL * 0.20;
  const lidHingeY = cavityFloorY + chestBaseH;
  const lidHingeZ = chestCenterZ - chestD * 0.5;
  const canopyBaseY = bedTopY + 0.68 * S;

  const L = strictLayout({
    S, bedW, bedL, bedWallH, wallThick, recessDepth, innerW, innerL,
    rWheel, tireTubeR, axleY, axleZ, wheelX, bolsterH, deckY, bedTopY, cavityFloorY,
    chestW, chestD, chestBaseH, chestLidH, chestArchH, chestCenterZ, lidHingeY, lidHingeZ,
    canopyBaseY, hasSupplyCargo, hasCanopy
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_cart_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03, weathering: 'subtle'
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_cart_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matClothTrim = makeMat('mat_cart_cloth_trim', 'cloth_accent', {
    color: pal.clothTrim, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_cart_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_cart_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.14,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.colosseum_crimson;
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_wood_dark) matByName.mat_cart_wood_dark.color.set(p.woodDark);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_cloth) matByName.mat_cart_cloth.color.set(p.cloth);
    if (matByName.mat_cart_cloth_trim) matByName.mat_cart_cloth_trim.color.set(p.clothTrim);
    if (matByName.mat_cart_leather) matByName.mat_cart_leather.color.set(p.leather);
    if (matByName.mat_cart_glow) {
      matByName.mat_cart_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_cart_glow, p.glow, 0.22);
      setNightEmissive(matByName.mat_cart_glow, p.glow, 1.45);
    }
  });

  // 1. Primary Cart Bed (Hollow Recessed Box) + Chassis Undercarriage
  const bedGeo = makeRecessedPanel(L.bedW, L.bedWallH, L.bedL, L.wallThick, L.recessDepth, 0.016 * S, { upAxis: '+y' });
  const bedMesh = markNamedPart(makeMesh('cart_bed', bedGeo, matWood));
  bedMesh.position.set(0, L.deckY + L.bedWallH * 0.5, 0);
  animGroup.add(bedMesh);
  bedGeo.dispose();

  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.92, L.bolsterH + 0.02 * S, 0.14 * S, 0.014 * S, 2, smoothVal));
  const bolster = markNamedPart(makeMesh('cart_axle_bolster', bolsterGeo, matWoodDark));
  bolster.position.set(0, L.axleY + L.bolsterH * 0.5, L.axleZ);
  animGroup.add(bolster);
  bolsterGeo.dispose();

  const axleShaft = markNamedPart(makeStrutBetween(
    'cart_axle_shaft',
    [-L.wheelX - 0.02 * S, L.axleY, L.axleZ],
    [L.wheelX + 0.02 * S, L.axleY, L.axleZ],
    [0.032 * S, 0.032 * S],
    matIron,
    { radialSeg: 10, parent: animGroup }
  ));
  axleShaft.castShadow = true;

  // Front Support Kickstands + Pull Shafts (+Z)
  const legFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.042 * S, 0.085 * S, 0.010 * S, 1, 2.8));
  const shaftX = L.bedW * 0.34;
  const shaftFrontZ = L.bedL * 0.5 + 0.54 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `cart_kickstand_${tag}`,
      [sx * shaftX, L.deckY + 0.02 * S, L.bedL * 0.32],
      [sx * shaftX, 0.02 * S, L.bedL * 0.38],
      [0.026 * S, 0.022 * S],
      matWoodDark,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
    const legFoot = makeMesh(`cart_kickstand_foot_${tag}`, legFootGeo, matIron);
    legFoot.position.set(sx * shaftX, 0.021 * S, L.bedL * 0.38);
    animGroup.add(legFoot);

    makeStrutBetween(
      `cart_pull_shaft_${tag}`,
      [sx * shaftX, L.deckY - 0.02 * S, L.bedL * 0.12],
      [sx * (shaftX * 0.92), L.deckY + 0.08 * S, shaftFrontZ],
      [0.032 * S, 0.024 * S],
      matWoodDark,
      { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    );

    const ferruleGeo = makeLatheProfile(
      [[0, -0.02 * S], [0.028 * S, -0.02 * S], [0.030 * S, 0.025 * S], [0.022 * S, 0.04 * S], [0, 0.04 * S]],
      10
    );
    const ferrule = makeMesh(`cart_shaft_ferrule_${tag}`, ferruleGeo, matBrass);
    ferrule.rotation.x = Math.PI * 0.5;
    ferrule.position.set(sx * (shaftX * 0.92), L.deckY + 0.08 * S, shaftFrontZ);
    animGroup.add(ferrule);
    ferruleGeo.dispose();
  }
  legFootGeo.dispose();

  makeStrutBetween(
    'cart_pull_crossbar',
    [-shaftX * 0.92, L.deckY + 0.08 * S, shaftFrontZ - 0.05 * S],
    [shaftX * 0.92, L.deckY + 0.08 * S, shaftFrontZ - 0.05 * S],
    [0.024 * S, 0.024 * S],
    matLeather,
    { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
  );

  // Corner Iron Brackets, Side Rails & Chunky Brass Rivets
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.bedWallH + 0.018 * S, 0.054 * S, 0.010 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`cart_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matIron);
      post.position.set(sx * (L.bedW * 0.5 - 0.015 * S), L.deckY + L.bedWallH * 0.5, sz * (L.bedL * 0.5 - 0.015 * S));
      animGroup.add(post);

      for (const ry of [0.24, 0.78]) {
        const rv = makeMesh(`cart_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.bedW * 0.5 - 0.014 * S), L.deckY + L.bedWallH * ry, sz * (L.bedL * 0.5 + 0.014 * S));
        animGroup.add(rv);
      }
    }

    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, L.bedL - 0.08 * S, 0.010 * S, 1, 2.8));
    const sideRail = makeMesh(`cart_top_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matWoodDark);
    sideRail.position.set(sx * (L.bedW * 0.5 - 0.022 * S), L.bedTopY + 0.016 * S, 0);
    animGroup.add(sideRail);
    sideRailGeo.dispose();

    const ironStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.bedWallH * 0.92, 0.052 * S, 0.005 * S, 1, 3.0));
    for (const [si, szOff] of [[1, -0.34], [2, 0.34]]) {
      const strap = makeMesh(`cart_side_strap_${sx > 0 ? 'l' : 'r'}_${si}`, ironStrapGeo, matIron);
      strap.position.set(sx * (L.bedW * 0.5 + 0.004 * S), L.deckY + L.bedWallH * 0.5, L.bedL * szOff);
      animGroup.add(strap);
    }
    ironStrapGeo.dispose();
  }
  cornerPostGeo.dispose();

  // Rear Iron Bumper & Grab Handle (Back-3/4 Detail)
  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.84, 0.038 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const rearBar = makeMesh('cart_rear_bumper', rearBarGeo, matIron);
  rearBar.position.set(0, L.deckY + 0.05 * S, -L.bedL * 0.5 - 0.014 * S);
  animGroup.add(rearBar);
  rearBarGeo.dispose();

  const rearRing = makeMesh('cart_rear_tow_ring', new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 14), matBrass);
  rearRing.position.set(0, L.deckY + 0.05 * S, -L.bedL * 0.5 - 0.045 * S);
  animGroup.add(rearRing);

  // Front Arena Crest Decal (+Z unobstructed panel)
  const matCrestDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.5 + 26, 36);
    ctx2d.lineTo(w * 0.5 + 20, 70);
    ctx2d.lineTo(w * 0.5, 86);
    ctx2d.lineTo(w * 0.5 - 20, 70);
    ctx2d.lineTo(w * 0.5 - 26, 36);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARENA SUPPLY', w * 0.5, h - 18, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('cart_front_plaque', bedMesh, matCrestDecal, [Math.min(0.42 * S, L.bedW * 0.44), 0.19 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Rolling Spoked Wooden Wheels (wheel_l_pivot, wheel_r_pivot)
  const wheelOuterR = L.rWheel - L.tireTubeR;
  const felloeR = wheelOuterR - 0.032 * S;
  const tireGeo = new THREE.TorusGeometry(wheelOuterR, L.tireTubeR, 10, 24);
  tireGeo.rotateY(Math.PI * 0.5);
  const felloeGeo = new THREE.TorusGeometry(felloeR, 0.028 * S, 8, 22);
  felloeGeo.rotateY(Math.PI * 0.5);
  const hubGeo = makeLatheProfile([
    [0, -0.058 * S], [0.068 * S, -0.056 * S], [0.076 * S, -0.015 * S],
    [0.076 * S, 0.015 * S], [0.064 * S, 0.055 * S], [0.042 * S, 0.072 * S], [0, 0.074 * S]
  ], 14);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sx * L.wheelX, L.axleY, L.axleZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const tire = makeMesh(`wheel_tire_${tag}`, tireGeo, matIron);
    wheelPivot.add(tire);

    const felloe = makeMesh(`wheel_felloe_${tag}`, felloeGeo, matWoodDark);
    wheelPivot.add(felloe);

    const hub = makeMesh(`wheel_hub_${tag}`, hubGeo, matBrass);
    hub.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    wheelPivot.add(hub);

    const spokeCount = 8;
    for (let i = 0; i < spokeCount; i++) {
      const ang = (i / spokeCount) * Math.PI * 2;
      const sy = Math.sin(ang) * felloeR;
      const sz = Math.cos(ang) * felloeR;
      makeStrutBetween(
        `wheel_spoke_${tag}_${i + 1}`,
        [0, 0, 0],
        [0, sy, sz],
        [0.020 * S, 0.015 * S],
        matWood,
        { embed: 0.012 * S, radialSeg: 8, parent: wheelPivot }
      );
    }
  }
  tireGeo.dispose();
  felloeGeo.dispose();
  hubGeo.dispose();

  // 3. Rear Openable Armory Coffer (hinge_mechanism primary lid_pivot)
  const chestBaseGeo = makeRecessedPanel(L.chestW, L.chestBaseH, L.chestD, 0.042 * S, L.chestBaseH * 0.74, 0.012 * S, { upAxis: '+y' });
  const chestBase = markNamedPart(makeMesh('armory_chest_base', chestBaseGeo, matWoodDark));
  chestBase.position.set(0, L.cavityFloorY + L.chestBaseH * 0.5, L.chestCenterZ);
  animGroup.add(chestBase);
  chestBaseGeo.dispose();

  const velvetGeo = makeRoundedBox(L.chestW - 0.095 * S, 0.036 * S, L.chestD - 0.095 * S, 0.008 * S, 1, 2.4);
  const velvet = makeMesh('armory_chest_velvet', velvetGeo, matCloth);
  velvet.position.set(0, L.cavityFloorY + L.chestBaseH * 0.34, L.chestCenterZ);
  animGroup.add(velvet);
  velvetGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.055 * S, 0.042 * S], [0.055 * S, 0.042 * S], [0.042 * S, -0.052 * S], [0, -0.072 * S], [-0.042 * S, -0.052 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('armory_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.036 * S, L.chestCenterZ + L.chestD * 0.5 + 0.006 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGem = makeMesh('armory_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0))), matGlow, false);
  lockGem.position.set(0, L.lidHingeY - 0.034 * S, L.chestCenterZ + L.chestD * 0.5 + 0.020 * S);
  animGroup.add(lockGem);

  if (L.hasSupplyCargo) {
    const relicGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    for (const [ri, rx, rz] of [[1, -0.14, 0.02], [2, 0.0, -0.03], [3, 0.14, 0.03]]) {
      const relic = makeMesh(`armory_crystal_${ri}`, relicGeo, matGlow, false);
      relic.position.set(rx * S, L.cavityFloorY + L.chestBaseH * 0.62, L.chestCenterZ + rz * S);
      relic.rotation.set(0.25 * ri, 0.6 * ri, 0.2 * ri);
      animGroup.add(relic);
    }
    relicGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.chestW, L.chestW * 1.02, L.chestLidH, L.chestD, L.chestD * 1.02, L.chestArchH, {
    hollow: true, wallThickness: 0.028 * S
  });
  const lidMesh = markNamedPart(makeMesh('armory_chest_lid', lidGeo, matWoodDark));
  lidMesh.position.set(0, L.chestLidH * 0.5, L.chestD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.056 * S, 0.060 * S, L.chestLidH + 0.014 * S, L.chestD + 0.020 * S, L.chestD + 0.024 * S, L.chestArchH + 0.012 * S,
    { hollow: true, wallThickness: 0.022 * S }
  ));
  for (const [bi, bx] of [[1, -L.chestW * 0.30], [2, L.chestW * 0.30]]) {
    const band = makeMesh(`armory_lid_band_${bi}`, lidBandGeo, matBrass);
    band.position.set(bx, L.chestLidH * 0.5, L.chestD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.072 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const hasp = makeMesh('armory_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.008 * S, L.chestD + 0.012 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 4. Front Cargo Bay Props (Elixir Keg, Ration Crate, Shield, Rope)
  if (L.hasSupplyCargo) {
    const rKeg = Math.min(0.165 * S, L.innerW * 0.21);
    const kegH = 0.38 * S;
    const kegX = L.innerW * 0.24;
    const kegZ = 0.30 * S;
    const kegGeo = makeLatheProfile([
      [0, 0], [rKeg * 0.80, 0], [rKeg * 0.94, kegH * 0.22], [rKeg, kegH * 0.50],
      [rKeg * 0.94, kegH * 0.78], [rKeg * 0.80, kegH], [0, kegH]
    ], 16);
    const keg = markNamedPart(makeMesh('supply_elixir_keg', kegGeo, matWood));
    keg.position.set(kegX, L.cavityFloorY - 0.006 * S, kegZ);
    animGroup.add(keg);
    kegGeo.dispose();

    for (const [hi, hy, hr] of [[1, 0.20, 0.95], [2, 0.80, 0.95]]) {
      const hoop = makeMesh(`supply_keg_hoop_${hi}`, new THREE.TorusGeometry(rKeg * hr, 0.011 * S, 8, 18), matIron);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(kegX, L.cavityFloorY + kegH * hy, kegZ);
      animGroup.add(hoop);
    }

    const crateW = Math.min(0.32 * S, L.innerW * 0.36);
    const crateH = 0.26 * S;
    const crateD = 0.32 * S;
    const crateX = -L.innerW * 0.24;
    const crateZ = 0.33 * S;
    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.014 * S, 2, smoothVal));
    const crate = markNamedPart(makeMesh('supply_ration_crate', crateGeo, matWood));
    crate.position.set(crateX, L.cavityFloorY + crateH * 0.5 - 0.006 * S, crateZ);
    crate.rotation.y = 0.08;
    animGroup.add(crate);
    crateGeo.dispose();

    const rShield = Math.min(0.155 * S, crateW * 0.48);
    const shieldGeo = makeLatheProfile([
      [0, 0], [rShield, 0.008 * S], [rShield * 0.96, 0.032 * S], [rShield * 0.32, 0.052 * S], [0, 0.072 * S]
    ], 16);
    const shield = markNamedPart(makeMesh('supply_arena_buckler', shieldGeo, matBrass));
    shield.position.set(crateX, L.cavityFloorY + crateH - 0.012 * S, crateZ);
    animGroup.add(shield);
    shieldGeo.dispose();

    const ropePts = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ropePts.push([kegX + Math.cos(a) * (rKeg * 0.52), L.cavityFloorY + kegH + 0.014 * S, kegZ + Math.sin(a) * (rKeg * 0.52)]);
    }
    const ropeGeo = makeTaperedTube(ropePts, 0.018 * S, 18, 8, { closed: true });
    const rope = makeMesh('supply_rope_coil', ropeGeo, matClothTrim);
    animGroup.add(rope);
    ropeGeo.dispose();
  }

  // 5. Hero Asymmetric Accents: Front-Left Brass Lantern (+X) & Front-Right Javelin Quiver (-X)
  const lanternPostX = L.bedW * 0.5 - 0.015 * S;
  const lanternPostZ = L.bedL * 0.5 - 0.015 * S;
  const lanternArmTopY = L.bedTopY + 0.44 * S;
  makeStrutBetween(
    'lantern_post',
    [lanternPostX, L.bedTopY - 0.02 * S, lanternPostZ],
    [lanternPostX, lanternArmTopY, lanternPostZ],
    [0.018 * S, 0.015 * S],
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_arm',
    [lanternPostX, lanternArmTopY - 0.01 * S, lanternPostZ],
    [lanternPostX + 0.14 * S, lanternArmTopY - 0.01 * S, lanternPostZ + 0.06 * S],
    [0.014 * S, 0.012 * S],
    matIron,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );

  const lX = lanternPostX + 0.14 * S;
  const lZ = lanternPostZ + 0.06 * S;
  const lTopY = lanternArmTopY - 0.06 * S;
  const lanternCapGeo = makeLatheProfile([
    [0, -0.02 * S], [0.068 * S, -0.018 * S], [0.056 * S, 0.022 * S], [0.022 * S, 0.052 * S], [0, 0.058 * S]
  ], 10);
  const lanternCap = markNamedPart(makeMesh('arena_lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(lX, lTopY, lZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternGlassGeo = makeRoundedBox(0.095 * S, 0.125 * S, 0.095 * S, 0.012 * S, 1, 2.4);
  const lanternGlass = makeMesh('arena_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lX, lTopY - 0.082 * S, lZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternBaseGeo = makeRoundedBox(0.105 * S, 0.028 * S, 0.105 * S, 0.008 * S, 1, 2.6);
  const lanternBase = makeMesh('arena_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lX, lTopY - 0.155 * S, lZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternFlame = markNamedPart(makeMesh(
    'arena_lantern_flame',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))),
    matGlow,
    false
  ));
  lanternFlame.scale.set(0.85, 1.35, 0.85);
  lanternFlame.position.set(lX, lTopY - 0.082 * S, lZ);
  animGroup.add(lanternFlame);

  // Asymmetric Right-Side Javelin Rack (-X, forward of wheel)
  const rackX = -L.bedW * 0.5 - 0.042 * S;
  const rackZ = L.bedL * 0.30;
  const quiverGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0.008 * S], [0.058 * S, 0.24 * S], [0.064 * S, 0.26 * S], [0.046 * S, 0.26 * S], [0.042 * S, 0.03 * S], [0, 0.02 * S]
  ], 12);
  const quiver = markNamedPart(makeMesh('side_javelin_quiver', quiverGeo, matLeather));
  quiver.position.set(rackX, L.deckY + 0.04 * S, rackZ);
  quiver.rotation.x = -0.18;
  animGroup.add(quiver);
  quiverGeo.dispose();

  makeStrutBetween(
    'quiver_bracket',
    [-L.bedW * 0.5 + 0.01 * S, L.deckY + 0.18 * S, rackZ],
    [rackX, L.deckY + 0.18 * S, rackZ],
    [0.018 * S, 0.018 * S],
    matIron,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );

  const spearTipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.13 * S], [0.026 * S, 0.03 * S], [0, 0], [-0.026 * S, 0.03 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }
  ));
  for (const [ji, jzOff, jTilt] of [[1, -0.02, -0.16], [2, 0.022, -0.22]]) {
    const baseY = L.deckY + 0.08 * S;
    const tipY = L.bedTopY + 0.56 * S;
    const tipZ = rackZ + jzOff * S + Math.sin(jTilt) * (tipY - baseY);
    makeStrutBetween(
      `arena_javelin_shaft_${ji}`,
      [rackX, baseY, rackZ + jzOff * S],
      [rackX, tipY, tipZ],
      [0.013 * S, 0.011 * S],
      matWood,
      { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
    );
    const tip = makeMesh(`arena_javelin_tip_${ji}`, spearTipGeo, matIron);
    tip.position.set(rackX, tipY, tipZ);
    tip.rotation.x = jTilt;
    tip.rotation.y = Math.PI * 0.5;
    animGroup.add(tip);
  }
  spearTipGeo.dispose();

  // 6. Optional Striped Arena Canvas Awning (hasCanopy)
  if (L.hasCanopy) {
    const postX = L.bedW * 0.5 - 0.020 * S;
    const postZ = L.bedL * 0.5 - 0.040 * S;
    const finialGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0.01 * S], [0.020 * S, 0.045 * S], [0.030 * S, 0.068 * S], [0, 0.105 * S]
    ], 10);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `canopy_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [sx * postX, L.bedTopY - 0.02 * S, sz * postZ],
          [sx * postX, L.canopyBaseY + 0.02 * S, sz * postZ],
          [0.020 * S, 0.017 * S],
          matIron,
          { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
        );
        const fin = makeMesh(`canopy_finial_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, finialGeo, matBrass);
        fin.position.set(sx * postX, L.canopyBaseY + 0.02 * S, sz * postZ);
        animGroup.add(fin);
      }
      makeStrutBetween(
        `canopy_purlin_${sx > 0 ? 'l' : 'r'}`,
        [sx * postX, L.canopyBaseY, -postZ],
        [sx * postX, L.canopyBaseY, postZ],
        [0.016 * S, 0.016 * S],
        matWoodDark,
        { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
      );
    }
    finialGeo.dispose();

    const archPts = [];
    const archHalfW = postX + 0.06 * S;
    const archRise = 0.24 * S;
    for (let i = 0; i <= 10; i++) {
      const u = i / 10;
      const x = -archHalfW + u * (archHalfW * 2);
      const y = L.canopyBaseY + Math.sin(u * Math.PI) * archRise;
      archPts.push([x, y, 0]);
    }
    for (const [ri, rz] of [[1, -postZ], [2, postZ]]) {
      const ribPts = archPts.map(([x, y]) => [x, y, rz]);
      const ribGeo = makeTaperedTube(ribPts, 0.015 * S, 14, 8);
      const rib = makeMesh(`canopy_arch_rib_${ri}`, ribGeo, matIron);
      animGroup.add(rib);
      ribGeo.dispose();
    }

    const canopyGeo = makeSubdividedSheet(archHalfW * 2.04, L.bedL + 0.14 * S, 0.024 * S, {
      segX: 14, segY: 8, wrapCurvX: 1.45 / S, pleatAmp: 0.008 * S, pleatCount: 6, centered: true
    });
    canopyGeo.rotateX(Math.PI * 0.5);
    const canopy = markNamedPart(makeMesh('arena_canopy_awning', canopyGeo, matCloth));
    canopy.position.set(0, L.canopyBaseY + archRise + 0.012 * S, 0);
    animGroup.add(canopy);
    canopyGeo.dispose();

    const stripeGeo = makeSubdividedSheet(archHalfW * 2.05, 0.22 * S, 0.028 * S, {
      segX: 14, segY: 3, wrapCurvX: 1.45 / S, centered: true
    });
    stripeGeo.rotateX(Math.PI * 0.5);
    for (const [si, sz] of [[1, -L.bedL * 0.28], [2, L.bedL * 0.28]]) {
      const stripe = makeMesh(`arena_canopy_stripe_${si}`, stripeGeo, matClothTrim);
      stripe.position.set(0, L.canopyBaseY + archRise + 0.016 * S, sz);
      animGroup.add(stripe);
    }
    stripeGeo.dispose();

    const valanceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.11 * S, L.bedL + 0.12 * S, 0.006 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const val = makeMesh(`canopy_valance_${sx > 0 ? 'l' : 'r'}`, valanceGeo, matClothTrim);
      val.position.set(sx * (archHalfW + 0.01 * S), L.canopyBaseY - 0.045 * S, 0);
      animGroup.add(val);
    }
    valanceGeo.dispose();
  }

  rivetGeo.dispose();

  // 7. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.chestBaseH * 0.55, L.chestCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.chestLidH + L.chestArchH, L.chestD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.innerW * 0.24, L.cavityFloorY + 0.02 * S, 0.30 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'weapon_melee']
  });
  addSocket('slot_2', animGroup, [-L.innerW * 0.24, L.cavityFloorY + 0.02 * S, 0.33 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'shield']
  });

  addAutoCollider(animGroup, {
    name: 'col_arena_supply_cart',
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