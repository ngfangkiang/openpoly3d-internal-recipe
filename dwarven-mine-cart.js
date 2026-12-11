// Asset: dwarven_mine_cart | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Dwarven ironbound mine cart with flanged rail wheels, hinged front dump gate,
// side ratchet brake lever, glowing rune lantern, stowed pickaxe, and ore hoard.

export const meta = {
  id: 'dwarven_mine_cart',
  name: 'Dwarven Mine Cart',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'openable_container',
    'loot_source',
    'customizable_colorway'
  ],
  sceneTags: ['dungeon', 'dwarven', 'mine', 'cart', 'ore', 'fantasy', 'prop', 'mining'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow hopper cavity for ore drops, chests, or glowing crystals',
    top_stack: 'Top center above hopper rim for stacking crates, lanterns, or mining gear',
    slot_1: 'Front iron coupling clevis for linking chains or additional mine carts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'khazad_bronze',
      options: ['khazad_bronze', 'mithril_deep', 'obsidian_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartLength: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.15,
      max: 1.85,
      step: 0.05
    },
    hasOreLoad: {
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
      label: 'Khazad Ore Hauler',
      values: {
        colorway: 'khazad_bronze',
        accentColor: '',
        cartLength: 1.48,
        hasOreLoad: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Empty Scout Cart',
      values: {
        colorway: 'mithril_deep',
        accentColor: '',
        cartLength: 1.15,
        hasOreLoad: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.78
      }
    },
    grand_max: {
      label: 'Grand Mithril Freight Cart',
      values: {
        colorway: 'mithril_deep',
        accentColor: '',
        cartLength: 1.85,
        hasOreLoad: true,
        openAmount: 0.5,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Deep-Mine Rune Hauler',
      values: {
        colorway: 'obsidian_forge',
        accentColor: '#00E5FF',
        cartLength: 1.55,
        hasOreLoad: true,
        openAmount: 0.3,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Unloading Dump Cart',
      values: {
        colorway: 'obsidian_forge',
        accentColor: '#FF9E2C',
        cartLength: 1.65,
        hasOreLoad: false,
        openAmount: 0.85,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'dwarven_mine_rail_straight',
    'glowing_crystal_ore_vein',
    'dwarven_forge_anvil',
    'mine_support_timber_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['khazad_bronze', 'mithril_deep', 'obsidian_forge'], 'khazad_bronze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartLength = clamp(options.cartLength, 1.15, 1.85, 1.48);
  const hasOreLoad = options.hasOreLoad !== undefined ? Boolean(options.hasOreLoad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartLength, hasOreLoad, openAmount, nightMode, scale: scaleVal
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
    khazad_bronze: {
      wood: '#7B4E2D',
      iron: '#3A414A',
      bronze: '#D4A24C',
      rock: '#4C5460',
      oreMetal: '#F2B83B',
      leather: '#5A3A22',
      crystal: '#FF9E2C',
      crestBg: '#3A281A'
    },
    mithril_deep: {
      wood: '#5E5348',
      iron: '#343C48',
      bronze: '#A8B8C8',
      rock: '#414956',
      oreMetal: '#B8D4E8',
      leather: '#4A392E',
      crystal: '#00E5FF',
      crestBg: '#253140'
    },
    obsidian_forge: {
      wood: '#4E3529',
      iron: '#2E323A',
      bronze: '#C98A3C',
      rock: '#3C3940',
      oreMetal: '#E07A40',
      leather: '#4B2822',
      crystal: '#FF3B6B',
      crestBg: '#2A1D20'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.khazad_bronze;
  const crystalHex = resolveHex(accentColor, pal.crystal);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.35;
  const rWheel = 0.19 * S;
  const wheelThick = 0.072 * S;
  const trackHalfW = 0.36 * S;
  const chassisW = 0.76 * S;
  const chassisD = cartLength * S;
  const chassisH = 0.11 * S;
  const axleY = rWheel;
  const axleZ = chassisD * 0.29;
  const frameCenterY = rWheel + 0.088 * S;
  const deckY = frameCenterY + chassisH * 0.5;

  const tubW = 0.90 * S;
  const tubD = chassisD * 0.86;
  const tubH = 0.52 * S;
  const wallThick = 0.068 * S;
  const tubTopY = deckY + tubH;
  const rimH = 0.052 * S;
  const rimOut = 0.036 * S;

  const L = strictLayout({
    S, smooth,
    rWheel, wheelThick, trackHalfW,
    chassisW, chassisD, chassisH,
    axleY, axleZ, frameCenterY, deckY,
    tubW, tubD, tubH, wallThick, tubTopY, rimH, rimOut,
    hasOreLoad, openAmount
  });

  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matWheelIron = makeMat('mat_cart_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
    aoAxis: 'radial_y', weathering: 'subtle'
  });
  const matBronze = makeMat('mat_cart_bronze', 'secondary_trim', {
    color: pal.bronze, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    weathering: 'subtle'
  });
  const matRock = makeMat('mat_cart_ore_rock', 'stone_mineral', {
    color: pal.rock, roughness: 0.88, metalness: 0.04,
    microTexture: true, microKind: 'stone'
  });
  const matOreMetal = makeMat('mat_cart_ore_metal', 'metal_hardware', {
    color: pal.oreMetal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_cart_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#D6EEF8', roughness: 0.12, metalness: 0.14,
    transparent: true, opacity: 0.52, depthWrite: false, renderOrder: 4
  });
  const matCrystal = makeMat('mat_cart_crystal', 'emissive_core', {
    color: crystalHex, roughness: 0.14, metalness: 0.12,
    emissive: crystalHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: crystalHex, dayEmissiveIntensity: 0.22,
    nightEmissive: crystalHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.khazad_bronze;
    const cHex = rHex(applied.accentColor, p.crystal);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_wheel_iron) matByName.mat_cart_wheel_iron.color.set(p.iron);
    if (matByName.mat_cart_bronze) matByName.mat_cart_bronze.color.set(p.bronze);
    if (matByName.mat_cart_ore_rock) matByName.mat_cart_ore_rock.color.set(p.rock);
    if (matByName.mat_cart_ore_metal) matByName.mat_cart_ore_metal.color.set(p.oreMetal);
    if (matByName.mat_cart_leather) matByName.mat_cart_leather.color.set(p.leather);
    if (matByName.mat_cart_crystal) {
      matByName.mat_cart_crystal.color.set(cHex);
      setDayEmissive(matByName.mat_cart_crystal, cHex, 0.22);
      setNightEmissive(matByName.mat_cart_crystal, cHex, 1.45);
    }
  });

  // ---- 1. UNDERCARRIAGE CHASSIS, BUMPERS & AXLES ----
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.chassisH, L.chassisD, 0.016 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const rail = markNamedPart(makeMesh(`chassis_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matIron));
    rail.position.set(sx * (L.trackHalfW - 0.09 * S), L.frameCenterY, 0);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH * 0.92, 0.11 * S, 0.014 * S, 2, L.smooth));
  for (const [tag, bz] of [['front', L.chassisD * 0.44], ['mid', 0], ['rear', -L.chassisD * 0.44]]) {
    const beam = makeMesh(`chassis_cross_${tag}`, crossBeamGeo, matIron);
    beam.position.set(0, L.frameCenterY, bz);
    animGroup.add(beam);
  }
  crossBeamGeo.dispose();

  const bumperPts = [
    [-L.chassisW * 0.46, -0.055 * S],
    [L.chassisW * 0.46, -0.055 * S],
    [L.chassisW * 0.36, 0.068 * S],
    [-L.chassisW * 0.36, 0.068 * S]
  ];
  const bumperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bumperPts, 0.08 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.075 * S, 0.095 * S, 0.012 * S, 1, 2.8));
  const ringGeo = new THREE.TorusGeometry(0.052 * S, 0.013 * S, 8, 16);

  for (const sz of [1, -1]) {
    const tag = sz > 0 ? 'front' : 'rear';
    const bumper = markNamedPart(makeMesh(`cart_bumper_${tag}`, bumperGeo, matBronze));
    bumper.position.set(0, L.frameCenterY + 0.004 * S, sz * (L.chassisD * 0.5 + 0.02 * S));
    animGroup.add(bumper);

    const clevis = makeMesh(`cart_clevis_${tag}`, clevisGeo, matIron);
    clevis.position.set(0, L.frameCenterY - 0.01 * S, sz * (L.chassisD * 0.5 + 0.068 * S));
    animGroup.add(clevis);

    const towRing = makeMesh(`cart_tow_ring_${tag}`, ringGeo, matIron);
    towRing.rotation.x = Math.PI * 0.5;
    towRing.position.set(0, L.frameCenterY - 0.012 * S, sz * (L.chassisD * 0.5 + 0.135 * S));
    animGroup.add(towRing);
  }
  bumperGeo.dispose();
  clevisGeo.dispose();
  ringGeo.dispose();

  const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.135 * S, 0.115 * S, 0.014 * S, 2, L.smooth));
  const capGeo = new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 0.026 * S, 8);
  for (const sz of [1, -1]) {
    const az = sz * L.axleZ;
    const axleTag = sz > 0 ? 'front' : 'rear';
    makeStrutBetween(
      `cart_axle_${axleTag}`,
      [-L.trackHalfW, L.axleY, az],
      [L.trackHalfW, L.axleY, az],
      0.032 * S,
      matIron,
      { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
    );
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const brg = makeMesh(`axle_bearing_${axleTag}_${sideTag}`, bearingGeo, matIron);
      brg.position.set(sx * (L.trackHalfW - 0.088 * S), L.axleY + 0.032 * S, az);
      animGroup.add(brg);

      const cap = makeMesh(`axle_cap_${axleTag}_${sideTag}`, capGeo, matBronze);
      cap.position.set(sx * (L.trackHalfW - 0.088 * S), L.axleY + 0.105 * S, az);
      animGroup.add(cap);
    }
  }
  bearingGeo.dispose();
  capGeo.dispose();

  // ---- 2. FOUR FLANGED DWARVEN RAIL WHEELS ----
  const rTread = L.rWheel * 0.87;
  const rWeb = L.rWheel * 0.68;
  const rHub = L.rWheel * 0.34;
  const hw = L.wheelThick * 0.5;
  const wheelProfile = [
    [0, -hw],
    [rHub, -hw],
    [rHub * 1.04, -hw * 0.72],
    [rWeb, -hw * 0.58],
    [rWeb, -hw * 0.94],
    [rTread, -hw * 0.94],
    [rTread, hw * 0.42],
    [L.rWheel, hw * 0.56],
    [L.rWheel, hw * 0.96],
    [rTread * 0.96, hw],
    [rWeb, hw * 0.92],
    [rWeb, hw * 0.52],
    [rHub * 1.04, hw * 0.68],
    [rHub, hw],
    [0, hw]
  ];
  const wheelRimGeo = bakeConvexEdgeHighlight(makeLatheProfile(wheelProfile, 18, null, 38));
  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.rWheel * 1.38, 0.036 * S, 0.008 * S, 1, 2.6));
  const hubNutGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.044 * S, 0.048 * S, L.wheelThick + 0.036 * S, 6));

  for (const [wName, sx, sz] of [
    ['wheel_fl_pivot', 1, 1],
    ['wheel_fr_pivot', -1, 1],
    ['wheel_rl_pivot', 1, -1],
    ['wheel_rr_pivot', -1, -1]
  ]) {
    const wPivot = markNamedPart(mountPivotAtLocal(wName, animGroup, [sx * L.trackHalfW, L.axleY, sz * L.axleZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    const rimMesh = makeMesh(`${wName}_rim`, wheelRimGeo, matWheelIron);
    rimMesh.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    wPivot.add(rimMesh);

    for (let si = 0; si < 2; si++) {
      const sp = makeMesh(`${wName}_spoke_${si}`, spokeGeo, matWheelIron);
      sp.rotation.x = si * Math.PI * 0.5 + Math.PI * 0.25;
      wPivot.add(sp);
    }

    const hub = makeMesh(`${wName}_hub`, hubNutGeo, matBronze);
    hub.rotation.z = Math.PI * 0.5;
    wPivot.add(hub);
  }
  wheelRimGeo.dispose();
  spokeGeo.dispose();
  hubNutGeo.dispose();

  // ---- 3. HOLLOW DWARVEN HOPPER TUB, ARMOR BANDS & RIVETS ----
  const tubGeo = makeRecessedPanel(L.tubW, L.tubH, L.tubD, L.wallThick, L.tubH * 0.82, 0.018 * S, { upAxis: '+y' });
  const tubMesh = markNamedPart(makeMesh('cart_hopper_tub', tubGeo, matWood));
  tubMesh.position.set(0, L.deckY + L.tubH * 0.5, 0);
  animGroup.add(tubMesh);
  tubGeo.dispose();

  const sideRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick + L.rimOut * 1.4, L.rimH, L.tubD + L.rimOut * 2.0, 0.012 * S, 2, L.smooth));
  const endRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tubW - L.wallThick * 1.6, L.rimH * 0.94, L.wallThick + L.rimOut * 1.4, 0.012 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const sRim = makeMesh(`hopper_rim_${sx > 0 ? 'l' : 'r'}`, sideRimGeo, matBronze);
    sRim.position.set(sx * (L.tubW * 0.5 - L.wallThick * 0.35 + L.rimOut * 0.35), L.tubTopY + L.rimH * 0.42, 0);
    animGroup.add(sRim);
  }
  for (const sz of [-1, 1]) {
    const eRim = makeMesh(`hopper_rim_${sz > 0 ? 'f' : 'b'}`, endRimGeo, matBronze);
    eRim.position.set(0, L.tubTopY + L.rimH * 0.40, sz * (L.tubD * 0.5 - L.wallThick * 0.35 + L.rimOut * 0.35));
    animGroup.add(eRim);
  }
  sideRimGeo.dispose();
  endRimGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.tubH + 0.02 * S, 0.056 * S, 0.008 * S, 1, 2.8));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.tubH + 0.028 * S, 0.068 * S, 0.012 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const beltSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.058 * S, L.tubD + 0.018 * S, 0.007 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const belt = makeMesh(`hopper_belt_${sideTag}`, beltSideGeo, matIron);
    belt.position.set(sx * (L.tubW * 0.5 + 0.008 * S), L.deckY + L.tubH * 0.32, 0);
    animGroup.add(belt);

    for (const [ri, rzFrac] of [[1, -0.26], [2, 0.0], [3, 0.26]]) {
      const rib = makeMesh(`hopper_rib_${sideTag}_${ri}`, ribGeo, matIron);
      rib.position.set(sx * (L.tubW * 0.5 + 0.014 * S), L.deckY + L.tubH * 0.5, rzFrac * L.tubD);
      animGroup.add(rib);

      for (const [ryIdx, ryFrac] of [[1, 0.22], [2, 0.78]]) {
        const riv = makeMesh(`hopper_rivet_${sideTag}_${ri}_${ryIdx}`, rivetGeo, matBronze);
        riv.position.set(sx * (L.tubW * 0.5 + 0.028 * S), L.deckY + L.tubH * ryFrac, rzFrac * L.tubD);
        animGroup.add(riv);
      }
    }

    for (const sz of [-1, 1]) {
      const cTag = `${sideTag}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`hopper_corner_${cTag}`, cornerGeo, matIron);
      corner.position.set(sx * (L.tubW * 0.5 - 0.014 * S), L.deckY + L.tubH * 0.5, sz * (L.tubD * 0.5 - 0.014 * S));
      animGroup.add(corner);
    }
  }
  ribGeo.dispose();
  cornerGeo.dispose();
  beltSideGeo.dispose();

  // ---- 4. BACK-3/4 POLISH: REAR PUSH BAR & DWARVEN CLAN DECAL ----
  const rearZ = -L.tubD * 0.5;
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `push_bar_arm_${sideTag}`,
      [sx * L.tubW * 0.34, L.tubTopY - 0.06 * S, rearZ + 0.015 * S],
      [sx * L.tubW * 0.34, L.tubTopY + 0.08 * S, rearZ - 0.145 * S],
      0.022 * S,
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }
  const pushHandle = markNamedPart(makeStrutBetween(
    'rear_push_handle',
    [-L.tubW * 0.37, L.tubTopY + 0.08 * S, rearZ - 0.145 * S],
    [L.tubW * 0.37, L.tubTopY + 0.08 * S, rearZ - 0.145 * S],
    0.026 * S,
    matLeather,
    { embed: 0.01 * S, radialSeg: 10, parent: animGroup }
  ));
  if (pushHandle) pushHandle.castShadow = true;

  const matRuneCrest = makeCanvasDecal('mat_dwarven_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.crestBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.bronze;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = pal.oreMetal;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.68, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 22);
    ctx2d.lineTo(w * 0.32, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = pal.bronze;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.42, h * 0.46);
    ctx2d.lineTo(w * 0.58, h * 0.46);
    ctx2d.lineTo(w * 0.54, h * 0.64);
    ctx2d.lineTo(w * 0.46, h * 0.64);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KHAZAD-IV', w * 0.5, h * 0.80, w - 48);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });

  mountSurfaceDecal('rear_dwarven_crest', tubMesh, matRuneCrest, [0.40 * S, 0.20 * S], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.006 * S,
    parent: animGroup
  });

  // ---- 5. HINGED FRONT DUMP-CHUTE GATE (dump_gate_pivot) ----
  const gateH = L.tubH * 0.72;
  const gateW = L.tubW * 0.64;
  const dumpGatePivot = markNamedPart(mountPivotAtLocal('dump_gate_pivot', animGroup, [0, L.tubTopY - 0.03 * S, L.tubD * 0.5 + 0.022 * S], {
    role: 'chute_gate',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-80, 0] },
    defaultOpenRatio: openAmount
  }));
  const dumpGateOffset = makeOffsetGroup(dumpGatePivot, 'dump_gate_offset', {
    rot: [-openAmount * 1.15, 0, 0]
  });

  const gatePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(gateW, gateH, 0.038 * S, 0.010 * S, 2, L.smooth));
  const gatePlate = markNamedPart(makeMesh('front_dump_gate', gatePlateGeo, matIron));
  gatePlate.position.set(0, -gateH * 0.5 - 0.01 * S, 0.016 * S);
  dumpGateOffset.add(gatePlate);
  gatePlateGeo.dispose();

  const gateTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(gateW + 0.028 * S, 0.044 * S, 0.048 * S, 0.008 * S, 1, 2.8));
  for (const [gTag, gy] of [['top', -0.022 * S], ['bot', -gateH + 0.006 * S]]) {
    const gTrim = makeMesh(`dump_gate_trim_${gTag}`, gateTrimGeo, matBronze);
    gTrim.position.set(0, gy, 0.018 * S);
    dumpGateOffset.add(gTrim);
  }
  gateTrimGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.08 * S, 10);
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`dump_gate_hinge_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matBronze);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(sx * gateW * 0.34, 0, 0);
    dumpGatePivot.add(kn);
  }
  knuckleGeo.dispose();

  mountSurfaceDecal('front_gate_crest', gatePlate, matRuneCrest, [0.34 * S, 0.17 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: dumpGateOffset
  });

  // ---- 6. KINETIC SIDE BRAKE / RELEASE LEVER (lever_pivot) ----
  const leverX = -(L.tubW * 0.5 + 0.052 * S);
  const leverY = L.deckY + 0.045 * S;
  const leverZ = L.tubD * 0.14;

  const quadPts = [
    [-0.14 * S, -0.02 * S],
    [0.14 * S, -0.02 * S],
    [0.12 * S, 0.08 * S],
    [0.05 * S, 0.14 * S],
    [-0.05 * S, 0.14 * S],
    [-0.12 * S, 0.08 * S]
  ];
  const quadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(quadPts, 0.026 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const ratchetQuad = makeMesh('brake_ratchet_quadrant', quadGeo, matBronze);
  ratchetQuad.position.set(leverX + 0.022 * S, leverY + 0.02 * S, leverZ);
  animGroup.add(ratchetQuad);
  quadGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, leverY, leverZ], {
    role: 'brake_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-52, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', {
    rot: [0.16 - openAmount * 0.78, 0, 0]
  });

  const leverLen = 0.44 * S;
  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, leverLen, 0.032 * S, 0.006 * S, 1, 2.8));
  const leverArm = markNamedPart(makeMesh('brake_lever_arm', leverArmGeo, matIron));
  leverArm.position.set(0, leverLen * 0.5, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0.006 * S],
    [0.026 * S, 0.055 * S],
    [0.028 * S, 0.115 * S],
    [0.020 * S, 0.132 * S],
    [0, 0.138 * S]
  ], 12);
  const leverGrip = makeMesh('brake_lever_grip', leverGripGeo, matLeather);
  leverGrip.position.set(0, leverLen - 0.02 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  const leverKnob = makeMesh('brake_lever_knob', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0))), matCrystal, false);
  leverKnob.position.set(0, leverLen + 0.132 * S, 0);
  leverOffset.add(leverKnob);

  // ---- 7. HERO ASYMMETRY A: FRONT-LEFT FORGED RUNE LANTERN (+X, +Z) ----
  const lantX = L.tubW * 0.48 + 0.065 * S;
  const lantBaseY = L.tubTopY - 0.04 * S;
  const lantZ = L.tubD * 0.5 + 0.09 * S;

  const bracketGeo = makeTaperedTube(
    [
      [L.tubW * 0.46, lantBaseY - 0.12 * S, L.tubD * 0.44],
      [lantX, lantBaseY - 0.02 * S, L.tubD * 0.50],
      [lantX, lantBaseY + 0.17 * S, lantZ],
      [lantX, lantBaseY + 0.14 * S, lantZ + 0.04 * S]
    ],
    [0.020 * S, 0.018 * S, 0.015 * S, 0.012 * S],
    14,
    8
  );
  const lantBracket = markNamedPart(makeMesh('lantern_bracket', bracketGeo, matIron));
  animGroup.add(lantBracket);
  bracketGeo.dispose();

  const lantY = lantBaseY + 0.02 * S;
  const lantCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.088 * S, 0.008 * S],
    [0.078 * S, 0.032 * S],
    [0.044 * S, 0.072 * S],
    [0.024 * S, 0.098 * S],
    [0, 0.106 * S]
  ], 8));
  const lantCap = markNamedPart(makeMesh('rune_lantern_cap', lantCapGeo, matBronze));
  lantCap.position.set(lantX, lantY + 0.075 * S, lantZ + 0.03 * S);
  animGroup.add(lantCap);
  lantCapGeo.dispose();

  const lantBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.068 * S, 0.010 * S],
    [0.082 * S, 0.034 * S],
    [0, 0.038 * S]
  ], 8));
  const lantBase = makeMesh('rune_lantern_base', lantBaseGeo, matBronze);
  lantBase.position.set(lantX, lantY - 0.078 * S, lantZ + 0.03 * S);
  animGroup.add(lantBase);
  lantBaseGeo.dispose();

  const lantGlassGeo = new THREE.CylinderGeometry(0.062 * S, 0.056 * S, 0.125 * S, 8);
  const lantGlass = makeMesh('rune_lantern_glass', lantGlassGeo, matGlass, false);
  lantGlass.position.set(lantX, lantY + 0.016 * S, lantZ + 0.03 * S);
  animGroup.add(lantGlass);
  lantGlassGeo.dispose();

  const lantCore = markNamedPart(makeMesh('rune_lantern_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matCrystal, false));
  lantCore.position.set(lantX, lantY + 0.016 * S, lantZ + 0.03 * S);
  animGroup.add(lantCore);

  // ---- 8. HERO ASYMMETRY B: LEFT-SIDE STOWED DWARVEN PICKAXE (+X) ----
  const pickX = L.tubW * 0.5 + 0.056 * S;
  const pickY = L.deckY + L.tubH * 0.56;
  const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.034 * S, 0.032 * S, 0.006 * S, 1, 2.6));
  for (const [hTag, hz] of [['f', 0.18 * S], ['b', -0.22 * S]]) {
    const hk = makeMesh(`pickaxe_hook_${hTag}`, hookGeo, matIron);
    hk.position.set(pickX - 0.02 * S, pickY - 0.014 * S, hz);
    animGroup.add(hk);
  }
  hookGeo.dispose();

  const pickHaft = markNamedPart(makeStrutBetween(
    'stowed_pickaxe_haft',
    [pickX, pickY - 0.015 * S, -0.34 * S],
    [pickX, pickY + 0.025 * S, 0.28 * S],
    0.020 * S,
    matWood,
    { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
  ));
  if (pickHaft) pickHaft.castShadow = true;

  const pickHeadPts = [
    [-0.025 * S, 0.21 * S],
    [0.032 * S, 0.10 * S],
    [0.044 * S, 0.0],
    [0.032 * S, -0.10 * S],
    [-0.025 * S, -0.21 * S],
    [-0.006 * S, -0.08 * S],
    [-0.018 * S, 0.0],
    [-0.006 * S, 0.08 * S]
  ];
  const pickHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pickHeadPts, 0.042 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const pickHead = markNamedPart(makeMesh('stowed_pickaxe_head', pickHeadGeo, matIron));
  pickHead.position.set(pickX + 0.006 * S, pickY + 0.022 * S, 0.22 * S);
  pickHead.rotation.x = 0.08;
  animGroup.add(pickHead);
  pickHeadGeo.dispose();

  // ---- 9. ORE MOUND, GOLD NUGGETS & GLOWING RUNE CRYSTALS (hasOreLoad) ----
  if (L.hasOreLoad) {
    const moundGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.tubW * 0.36, {
      wSeg: 12,
      hSeg: 8,
      amp: 0.14,
      freq: 2.8,
      scaleX: 1.06,
      scaleY: 0.62,
      scaleZ: (L.tubD / L.tubW) * 0.96,
      seed: 19
    })));
    const oreMound = markNamedPart(makeMesh('cart_ore_mound', moundGeo, matRock));
    oreMound.position.set(0, L.tubTopY - 0.06 * S, -0.02 * S);
    animGroup.add(oreMound);
    moundGeo.dispose();

    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.115 * S, 0)));
    const boulderLayout = [
      [-0.18, 0.06, 0.18, 1.05],
      [0.20, 0.04, 0.12, 0.92],
      [-0.14, 0.09, -0.20, 1.12],
      [0.16, 0.07, -0.18, 0.98],
      [0.02, 0.12, 0.02, 1.08],
      [-0.04, 0.04, 0.28, 0.85]
    ];
    for (let bi = 0; bi < boulderLayout.length; bi++) {
      const [bx, by, bz, bs] = boulderLayout[bi];
      const bMesh = makeMesh(`ore_boulder_${bi + 1}`, boulderGeo, matRock);
      bMesh.position.set(bx * S, L.tubTopY + by * S, bz * (L.tubD / 1.28));
      bMesh.scale.setScalar(bs);
      bMesh.rotation.set(rand() * 2.4, rand() * 2.4, rand() * 2.4);
      animGroup.add(bMesh);
    }
    boulderGeo.dispose();

    const nuggetGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    const nuggetLayout = [
      [-0.22, 0.12, -0.04],
      [0.14, 0.15, 0.10],
      [-0.05, 0.17, -0.14],
      [0.22, 0.10, -0.24],
      [0.04, 0.11, 0.26]
    ];
    for (let ni = 0; ni < nuggetLayout.length; ni++) {
      const [nx, ny, nz] = nuggetLayout[ni];
      const nug = makeMesh(`ore_nugget_${ni + 1}`, nuggetGeo, matOreMetal);
      nug.position.set(nx * S, L.tubTopY + ny * S, nz * (L.tubD / 1.28));
      nug.rotation.set(0.4 * (ni + 1), 0.9 * ni, 0.3 * ni);
      animGroup.add(nug);
    }
    nuggetGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.054 * S, 0.02 * S],
      [0.062 * S, 0.14 * S],
      [0.036 * S, 0.21 * S],
      [0, 0.26 * S]
    ], 6));
    const crystalLayout = [
      [0.02, 0.12, -0.03, 0.18, 0.3, -0.12, 1.15],
      [-0.12, 0.09, 0.10, 0.32, 1.1, 0.26, 0.92],
      [0.14, 0.10, -0.12, -0.24, 2.2, -0.28, 0.96],
      [-0.16, 0.07, -0.18, -0.35, 0.6, 0.22, 0.80],
      [0.10, 0.06, 0.20, 0.42, 1.8, -0.18, 0.78]
    ];
    for (let ci = 0; ci < crystalLayout.length; ci++) {
      const [cx, cy, cz, rx, ry, rz, cs] = crystalLayout[ci];
      const crys = makeMesh(`ore_crystal_${ci + 1}`, crystalGeo, matCrystal, false);
      crys.position.set(cx * S, L.tubTopY + cy * S, cz * (L.tubD / 1.28));
      crys.rotation.set(rx, ry, rz);
      crys.scale.setScalar(cs);
      animGroup.add(crys);
    }
    crystalGeo.dispose();
  }
  rivetGeo.dispose();

  // ---- 10. SOCKETS & ANALYTICAL COLLIDERS ----
  addSocket('interior_socket', animGroup, [0, L.deckY + L.tubH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.tubTopY + (L.hasOreLoad ? 0.22 * S : 0.05 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.frameCenterY - 0.012 * S, L.chassisD * 0.5 + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(tubMesh, {
    name: 'col_cart_hopper',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_cart_overall',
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