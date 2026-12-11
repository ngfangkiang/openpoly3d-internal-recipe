// Asset: arena_shop_cart | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'arena_shop_cart',
  name: 'Arena Shop Cart',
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
  affordances: ['placeable_floor', 'openable_container', 'merchant_stall', 'customizable_colorway'],
  sceneTags: ['arena', 'shop', 'cart', 'merchant', 'vendor', 'dungeon', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the recessed cart counter bay for arena loot, potions, or relic displays',
    top_stack: 'Top center of the hinged counter lid for stacking scales, scrolls, or small wares',
    slot_1: 'Left exterior side rack mount for hanging arena weapons or shields'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_champion',
      options: ['crimson_champion', 'royal_cobalt', 'emerald_guild']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.10,
      max: 1.65,
      step: 0.05
    },
    hasCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMerchantGoods: {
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
      label: 'Crimson Arena Vendor',
      values: { colorway: 'crimson_champion', accentColor: '', cartWidth: 1.36, hasCanopy: true, hasMerchantGoods: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Stripped Supply Cart',
      values: { colorway: 'emerald_guild', accentColor: '', cartWidth: 1.10, hasCanopy: false, hasMerchantGoods: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Champion Stall',
      values: { colorway: 'royal_cobalt', accentColor: '', cartWidth: 1.65, hasCanopy: true, hasMerchantGoods: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Market Lantern Cart',
      values: { colorway: 'royal_cobalt', accentColor: '#00E5FF', cartWidth: 1.40, hasCanopy: true, hasMerchantGoods: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open-Air Armory Cart',
      values: { colorway: 'crimson_champion', accentColor: '#FF9E2C', cartWidth: 1.25, hasCanopy: false, hasMerchantGoods: true, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'alchemist_potion_crate',
    'merchant_coin_scale',
    'hanging_arena_banner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeDiamondBlade,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_champion', 'royal_cobalt', 'emerald_guild'], 'crimson_champion');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 1.10, 1.65, 1.36);
  const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
  const hasMerchantGoods = options.hasMerchantGoods !== undefined ? Boolean(options.hasMerchantGoods) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cartWidth, hasCanopy, hasMerchantGoods, openAmount, nightMode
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
    crimson_champion: {
      wood: '#946238',
      darkWood: '#633E22',
      cloth: '#C93B4B',
      cream: '#F5E9D3',
      iron: '#3A414A',
      brass: '#D4A24C',
      gold: '#F2B83B',
      glow: '#FF9E2C'
    },
    royal_cobalt: {
      wood: '#855834',
      darkWood: '#523620',
      cloth: '#2F6FD6',
      cream: '#EEF2F7',
      iron: '#343C47',
      brass: '#DFB158',
      gold: '#F7C948',
      glow: '#00E5FF'
    },
    emerald_guild: {
      wood: '#8C6239',
      darkWood: '#5A3D22',
      cloth: '#348352',
      cream: '#F4EEDB',
      iron: '#3B4248',
      brass: '#CCA04E',
      gold: '#EBB63E',
      glow: '#FFB84D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_champion;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const cartW = cartWidth * S;
  const cartD = 0.78 * S;
  const rWheel = 0.30 * S;
  const wheelW = 0.082 * S;
  const wheelY = rWheel;
  const wheelX = cartW * 0.5 + 0.036 * S + wheelW * 0.5;
  const rAxle = 0.024 * S;
  const bedY = 0.34 * S;
  const bodyH = 0.54 * S;
  const counterY = bedY + bodyH;
  const cavityFloorY = bedY + bodyH * 0.32;
  const postW = 0.056 * S;
  const postX = cartW * 0.5 - 0.042 * S;
  const postZFront = cartD * 0.5 - 0.042 * S;
  const postZRear = -cartD * 0.5 + 0.042 * S;
  const lidW = cartW - 0.24 * S;
  const lidD = cartD - 0.18 * S;
  const lidH = 0.105 * S;
  const lidArchH = 0.082 * S;
  const lidHingeZ = -cartD * 0.5 + 0.105 * S;
  const canopyBaseY = counterY + 0.96 * S;
  const canopyW = cartW + 0.28 * S;
  const canopyD = cartD + 0.28 * S;
  const canopyPitchH = 0.28 * S;

  const L = strictLayout({
    S, cartW, cartD, rWheel, wheelW, wheelY, wheelX, rAxle,
    bedY, bodyH, counterY, cavityFloorY,
    postW, postX, postZFront, postZRear,
    lidW, lidD, lidH, lidArchH, lidHingeZ,
    canopyBaseY, canopyW, canopyD, canopyPitchH
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_cart_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matWheelWood = makeMat('mat_cart_wheel_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.75, metalness: 0.02, aoAxis: 'radial_y'
  });
  const matCloth = makeMat('mat_cart_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matCream = makeMat('mat_cart_cream', 'cloth_accent', {
    color: pal.cream, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matWheelIron = makeMat('mat_cart_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: '#BCC8D4', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGold = makeMat('mat_cart_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_cart_leather', 'secondary_trim', {
    color: '#5A3A22', roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matCork = makeMat('mat_cart_cork', 'wood_natural', {
    color: '#C29B6B', roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#B8E8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_cart_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matPotionHp = makeMat('mat_cart_potion_hp', 'emissive_core', {
    color: '#E63956', roughness: 0.14, metalness: 0.08,
    emissive: '#FF3B6B', emissiveIntensity: nightMode ? 0.95 : 0.15,
    dayEmissive: '#FF3B6B', dayEmissiveIntensity: 0.15,
    nightEmissive: '#FF3B6B', nightEmissiveIntensity: 0.95
  });
  const matPotionMp = makeMat('mat_cart_potion_mp', 'emissive_core', {
    color: '#2B95FF', roughness: 0.14, metalness: 0.08,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.95 : 0.15,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.15,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_champion;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_dark_wood) matByName.mat_cart_dark_wood.color.set(p.darkWood);
    if (matByName.mat_cart_wheel_wood) matByName.mat_cart_wheel_wood.color.set(p.darkWood);
    if (matByName.mat_cart_cloth) matByName.mat_cart_cloth.color.set(p.cloth);
    if (matByName.mat_cart_cream) matByName.mat_cart_cream.color.set(p.cream);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_wheel_iron) matByName.mat_cart_wheel_iron.color.set(p.iron);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_gold) matByName.mat_cart_gold.color.set(p.gold);
    if (matByName.mat_cart_glow) {
      matByName.mat_cart_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cart_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_cart_glow, gHex, 1.45);
    }
    if (matByName.mat_cart_potion_hp) {
      setDayEmissive(matByName.mat_cart_potion_hp, '#FF3B6B', 0.15);
      setNightEmissive(matByName.mat_cart_potion_hp, '#FF3B6B', 0.95);
    }
    if (matByName.mat_cart_potion_mp) {
      setDayEmissive(matByName.mat_cart_potion_mp, '#00E5FF', 0.15);
      setNightEmissive(matByName.mat_cart_potion_mp, '#00E5FF', 0.95);
    }
  });

  // 1. Primary Cart Counter Cabinet (Hollow Recessed Bay)
  const baseGeo = makeRecessedPanel(L.cartW, L.bodyH, L.cartD, 0.058 * S, L.bodyH * 0.68, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('cart_base', baseGeo, matWood));
  baseMesh.position.set(0, L.bedY + L.bodyH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Undercarriage chassis rails & floor-resting support legs
  const railGeo = makeRoundedBox(L.cartW - 0.08 * S, 0.052 * S, 0.068 * S, 0.012 * S, 1, smoothVal);
  for (const [ri, rz] of [[1, -L.cartD * 0.34], [2, L.cartD * 0.34]]) {
    const rail = makeMesh(`cart_chassis_rail_${ri}`, railGeo, matDarkWood);
    rail.position.set(0, L.bedY - 0.018 * S, rz);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const legH = L.bedY + 0.012 * S;
  const legGeo = makeRoundedBox(0.058 * S, legH, 0.058 * S, 0.010 * S, 1, smoothVal, 0.88);
  const footCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.036 * S, 0.072 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const lx = sx * (L.cartW * 0.35);
      const lz = sz * (L.cartD * 0.34);
      const leg = makeMesh(`cart_support_leg_${tag}`, legGeo, matDarkWood);
      leg.position.set(lx, legH * 0.5, lz);
      animGroup.add(leg);

      const footCap = makeMesh(`cart_foot_cap_${tag}`, footCapGeo, matIron);
      footCap.position.set(lx, 0.018 * S, lz);
      animGroup.add(footCap);
    }
  }
  legGeo.dispose();
  footCapGeo.dispose();

  // Corner brass brackets, lower trim rails, rivets & rear cross-braces
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.bodyH + 0.010 * S, 0.048 * S, 0.010 * S, 1, 2.9));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bracket = makeMesh(`cart_corner_bracket_${tag}`, cornerBracketGeo, matIron);
      bracket.position.set(sx * (L.cartW * 0.5 - 0.014 * S), L.bedY + L.bodyH * 0.5, sz * (L.cartD * 0.5 - 0.014 * S));
      animGroup.add(bracket);

      const rivetTop = makeMesh(`cart_rivet_top_${tag}`, rivetGeo, matBrass);
      rivetTop.position.set(sx * (L.cartW * 0.5 - 0.012 * S), L.counterY - 0.06 * S, sz * (L.cartD * 0.5 + 0.010 * S));
      animGroup.add(rivetTop);

      const rivetBot = makeMesh(`cart_rivet_bot_${tag}`, rivetGeo, matBrass);
      rivetBot.position.set(sx * (L.cartW * 0.5 - 0.012 * S), L.bedY + 0.06 * S, sz * (L.cartD * 0.5 + 0.010 * S));
      animGroup.add(rivetBot);
    }
  }
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  const trimBandGeo = makeRoundedBox(L.cartW - 0.04 * S, 0.044 * S, 0.022 * S, 0.008 * S, 1, smoothVal);
  for (const [ti, tz] of [[1, L.cartD * 0.5 + 0.008 * S], [2, -L.cartD * 0.5 - 0.008 * S]]) {
    const band = makeMesh(`cart_waist_trim_${ti}`, trimBandGeo, matDarkWood);
    band.position.set(0, L.bedY + 0.055 * S, tz);
    animGroup.add(band);
  }
  trimBandGeo.dispose();

  // Back-3/4 timber X-bracing on rear wall
  makeStrutBetween('cart_rear_brace_1',
    [-L.cartW * 0.40, L.bedY + 0.08 * S, -L.cartD * 0.5 - 0.014 * S],
    [L.cartW * 0.40, L.counterY - 0.08 * S, -L.cartD * 0.5 - 0.014 * S],
    0.018 * S, matDarkWood, { parent: animGroup, embed: 0.01 * S }
  );
  makeStrutBetween('cart_rear_brace_2',
    [L.cartW * 0.40, L.bedY + 0.08 * S, -L.cartD * 0.5 - 0.014 * S],
    [-L.cartW * 0.40, L.counterY - 0.08 * S, -L.cartD * 0.5 - 0.014 * S],
    0.018 * S, matDarkWood, { parent: animGroup, embed: 0.01 * S }
  );

  // Front Counter Crest / Arena Shop Plaque Decal
  const matFrontPlaque = makeCanvasDecal('mat_cart_front_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#8F6A2E';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = '#F5E9D3';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA SHOP', w * 0.5, h * 0.42, w - 72);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('BLADES • POTIONS • GEAR', w * 0.5, h * 0.72, w - 72);
  }, { width: 512, height: 192, roughness: 0.46, metalness: 0.14 });

  mountSurfaceDecal('cart_front_plaque', baseMesh, matFrontPlaque, [Math.min(0.68 * S, L.cartW * 0.52), 0.24 * S], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Asymmetric Push-Handles on -X side (cart right)
  for (const [hi, hz] of [[1, -L.cartD * 0.24], [2, L.cartD * 0.24]]) {
    const handlePts = [
      [-L.cartW * 0.5 + 0.02 * S, L.counterY - 0.14 * S, hz],
      [-L.cartW * 0.5 - 0.18 * S, L.counterY - 0.10 * S, hz],
      [-L.cartW * 0.5 - 0.36 * S, L.counterY - 0.02 * S, hz]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.026 * S, 0.023 * S, 0.021 * S], 10, 8, { capEnds: true });
    const handleMesh = makeMesh(`cart_push_handle_${hi}`, handleGeo, matDarkWood);
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }
  makeStrutBetween('cart_push_crossbar',
    [-L.cartW * 0.5 - 0.33 * S, L.counterY - 0.03 * S, -L.cartD * 0.24],
    [-L.cartW * 0.5 - 0.33 * S, L.counterY - 0.03 * S, L.cartD * 0.24],
    0.018 * S, matLeather, { parent: animGroup, embed: 0.015 * S }
  );

  // 3. Solid Iron Axle & Articulated Spoked Wooden Wheels
  makeStrutBetween('cart_axle_shaft',
    [-L.wheelX - 0.03 * S, L.wheelY, 0],
    [L.wheelX + 0.03 * S, L.wheelY, 0],
    L.rAxle, matIron, { parent: animGroup, embed: 0.01 * S }
  );

  const rimPts = [
    [L.rWheel - 0.056 * S, -L.wheelW * 0.44],
    [L.rWheel - 0.014 * S, -L.wheelW * 0.44],
    [L.rWheel - 0.014 * S, L.wheelW * 0.44],
    [L.rWheel - 0.056 * S, L.wheelW * 0.44],
    [L.rWheel - 0.056 * S, -L.wheelW * 0.44]
  ];
  const rimGeo = makeLatheProfile(rimPts, 20);
  const tirePts = [
    [L.rWheel - 0.016 * S, -L.wheelW * 0.48],
    [L.rWheel, -L.wheelW * 0.46],
    [L.rWheel, L.wheelW * 0.46],
    [L.rWheel - 0.016 * S, L.wheelW * 0.48],
    [L.rWheel - 0.016 * S, -L.wheelW * 0.48]
  ];
  const tireGeo = makeLatheProfile(tirePts, 20);
  const hubPts = [
    [0, -L.wheelW * 0.68],
    [0.052 * S, -L.wheelW * 0.68],
    [0.068 * S, -L.wheelW * 0.42],
    [0.068 * S, L.wheelW * 0.42],
    [0.052 * S, L.wheelW * 0.68],
    [0, L.wheelW * 0.68]
  ];
  const hubGeo = makeLatheProfile(hubPts, 14);
  const spokeGeo = makeRoundedBox(0.024 * S, (L.rWheel - 0.045 * S) * 2, 0.024 * S, 0.006 * S, 1, 2.4);

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, animGroup, [sx * L.wheelX, L.wheelY, 0], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const rim = makeMesh(`cart_wheel_rim_${side}`, rimGeo, matWheelWood);
    rim.rotation.z = Math.PI * 0.5;
    wheelPivot.add(rim);

    const tire = makeMesh(`cart_wheel_tire_${side}`, tireGeo, matWheelIron);
    tire.rotation.z = Math.PI * 0.5;
    wheelPivot.add(tire);

    const hub = makeMesh(`cart_wheel_hub_${side}`, hubGeo, matBrass);
    hub.rotation.z = Math.PI * 0.5;
    wheelPivot.add(hub);

    for (let si = 0; si < 4; si++) {
      const spoke = makeMesh(`cart_wheel_spoke_${side}_${si + 1}`, spokeGeo, matWheelWood);
      spoke.rotation.x = (si * Math.PI) / 4;
      wheelPivot.add(spoke);
    }
  }
  rimGeo.dispose();
  tireGeo.dispose();
  hubGeo.dispose();
  spokeGeo.dispose();

  // 4. Hinged Vaulted Countertop Lid (Zeroed Pivot + Sweep-Safe Clearance)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.counterY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.lidW, L.lidW * 1.01, L.lidH, L.lidD, L.lidD * 1.01, L.lidArchH, {
    hollow: true, wallThickness: 0.032 * S
  });
  const lidMesh = markNamedPart(makeMesh('cart_counter_lid', lidGeo, matDarkWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.056 * S, 0.058 * S, L.lidH + 0.014 * S, L.lidD + 0.022 * S, L.lidD + 0.024 * S, L.lidArchH + 0.012 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [bi, bx] of [[1, -L.lidW * 0.30], [2, L.lidW * 0.30]]) {
    const band = makeMesh(`cart_lid_band_${bi}`, lidBandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.lidD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.088 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const hasp = makeMesh('cart_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.010 * S, L.lidD + 0.014 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const lockGem = makeMesh('cart_lid_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matGlow, false);
  lockGem.position.set(0, -0.010 * S, L.lidD + 0.030 * S);
  lidOffset.add(lockGem);

  // 5. Optional Striped Arena Canopy, Hanging Signboard & Lantern (hasCanopy)
  if (hasCanopy) {
    const postH = L.canopyBaseY - L.counterY + 0.04 * S;
    const postGeo = makeRoundedBox(L.postW, postH, L.postW, 0.010 * S, 1, smoothVal);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const px = sx * L.postX;
        const pz = sz > 0 ? L.postZFront : L.postZRear;
        const post = makeMesh(`cart_canopy_post_${tag}`, postGeo, matDarkWood);
        post.position.set(px, L.counterY - 0.015 * S + postH * 0.5, pz);
        animGroup.add(post);
      }
    }
    postGeo.dispose();

    // Top frame tie beams
    makeStrutBetween('cart_beam_front', [-L.postX, L.canopyBaseY - 0.02 * S, L.postZFront], [L.postX, L.canopyBaseY - 0.02 * S, L.postZFront], 0.022 * S, matDarkWood, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('cart_beam_rear', [-L.postX, L.canopyBaseY - 0.02 * S, L.postZRear], [L.postX, L.canopyBaseY - 0.02 * S, L.postZRear], 0.022 * S, matDarkWood, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('cart_beam_left', [L.postX, L.canopyBaseY - 0.02 * S, L.postZRear], [L.postX, L.canopyBaseY - 0.02 * S, L.postZFront], 0.022 * S, matDarkWood, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('cart_beam_right', [-L.postX, L.canopyBaseY - 0.02 * S, L.postZRear], [-L.postX, L.canopyBaseY - 0.02 * S, L.postZFront], 0.022 * S, matDarkWood, { parent: animGroup, embed: 0.015 * S });

    // Flared canvas canopy roof
    const roofGeo = makeFlaredRoof(L.canopyW, L.canopyPitchH, L.canopyD, 0.036 * S, 0.045 * S, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('cart_canopy_roof', roofGeo, matCloth));
    roofMesh.position.set(0, L.canopyBaseY, 0);
    animGroup.add(roofMesh);
    roofGeo.dispose();

    // Alternating cream awning stripes along the roof slopes (proud by +0.010 m)
    const stripeCount = 5;
    const stripeSpanW = (L.canopyW * 0.86) / stripeCount;
    for (let si = 0; si < stripeCount; si += 2) {
      const sx = -L.canopyW * 0.43 + (si + 0.5) * stripeSpanW;
      for (const [fTag, zSign] of [['f', 1], ['b', -1]]) {
        const yTop = L.canopyBaseY + evalFlaredRoofY(sx, zSign * 0.02 * S, L.canopyW, L.canopyPitchH, L.canopyD, 0.045 * S, 'x') + 0.024 * S;
        const yBot = L.canopyBaseY + evalFlaredRoofY(sx, zSign * (L.canopyD * 0.48), L.canopyW, L.canopyPitchH, L.canopyD, 0.045 * S, 'x') + 0.024 * S;
        const slopeLen = Math.hypot(L.canopyD * 0.46, yTop - yBot);
        const slopeAng = Math.atan2(yTop - yBot, L.canopyD * 0.46);
        const stripeGeo = makeRoundedBox(stripeSpanW * 0.82, 0.014 * S, slopeLen, 0.005 * S, 1, 2.2);
        const stripe = makeMesh(`cart_awning_stripe_${fTag}_${si + 1}`, stripeGeo, matCream);
        stripe.position.set(sx, (yTop + yBot) * 0.5, zSign * (L.canopyD * 0.25));
        stripe.rotation.x = zSign * slopeAng;
        animGroup.add(stripe);
        stripeGeo.dispose();
      }
    }

    // Ridge pole + brass finials
    const ridgeY = L.canopyBaseY + L.canopyPitchH + 0.032 * S;
    makeStrutBetween('cart_canopy_ridge', [-L.canopyW * 0.52, ridgeY, 0], [L.canopyW * 0.52, ridgeY, 0], 0.024 * S, matDarkWood, { parent: animGroup });
    const finialGeo = makeLatheProfile([
      [0, -0.03 * S], [0.028 * S, -0.02 * S], [0.036 * S, 0.015 * S], [0.016 * S, 0.055 * S], [0, 0.075 * S]
    ], 12);
    for (const [fi, fx] of [[1, -L.canopyW * 0.52], [2, L.canopyW * 0.52]]) {
      const finial = makeMesh(`cart_ridge_finial_${fi}`, finialGeo, matBrass);
      finial.position.set(fx, ridgeY, 0);
      finial.rotation.z = fx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      animGroup.add(finial);
    }
    finialGeo.dispose();

    // Front & rear valance flaps
    const valanceGeo = makeRoundedBox(L.canopyW - 0.04 * S, 0.095 * S, 0.020 * S, 0.008 * S, 1, 2.4);
    for (const [vi, vz] of [[1, L.canopyD * 0.48], [2, -L.canopyD * 0.48]]) {
      const val = makeMesh(`cart_canopy_valance_${vi}`, valanceGeo, matCloth);
      val.position.set(0, L.canopyBaseY - 0.048 * S, vz);
      animGroup.add(val);
    }
    valanceGeo.dispose();

    // Hanging Front Signboard bridged by twin iron chains
    const signW = 0.54 * S;
    const signH = 0.16 * S;
    const signY = L.canopyBaseY - 0.21 * S;
    const signZ = L.postZFront + 0.06 * S;
    const signBoardGeo = makeRoundedBox(signW, signH, 0.028 * S, 0.008 * S, 1, 2.6);
    const signBoard = markNamedPart(makeMesh('cart_hanging_sign', signBoardGeo, matDarkWood));
    signBoard.position.set(0, signY, signZ);
    animGroup.add(signBoard);
    signBoardGeo.dispose();

    for (const [ci, cx] of [[1, -signW * 0.34], [2, signW * 0.34]]) {
      makeStrutBetween(`cart_sign_chain_${ci}`,
        [cx, L.canopyBaseY - 0.02 * S, L.postZFront],
        [cx, signY + signH * 0.45, signZ],
        0.008 * S, matIron, { parent: animGroup, embed: 0.012 * S }
      );
    }

    const matSignDecal = makeCanvasDecal('mat_cart_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#332215';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 44px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('OPEN • SHOP', w * 0.5, h * 0.52, w - 48);
    }, {
      width: 384, height: 128, roughness: 0.42, metalness: 0.15,
      dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
      nightEmissive: '#FFCC80', nightEmissiveIntensity: 0.35
    });
    mountSurfaceDecal('cart_hanging_sign_decal', signBoard, matSignDecal, [signW * 0.88, signH * 0.80], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Hanging Arena Lantern on front-left (+X, +Z) iron jib arm
    const jibEndX = L.postX + 0.19 * S;
    const jibY = L.canopyBaseY - 0.12 * S;
    makeStrutBetween('cart_lantern_jib',
      [L.postX, jibY, L.postZFront],
      [jibEndX, jibY + 0.02 * S, L.postZFront],
      0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S }
    );
    makeStrutBetween('cart_lantern_brace',
      [L.postX, jibY - 0.14 * S, L.postZFront],
      [jibEndX - 0.04 * S, jibY + 0.01 * S, L.postZFront],
      0.010 * S, matIron, { parent: animGroup, embed: 0.015 * S }
    );

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [jibEndX, jibY + 0.01 * S, L.postZFront], {
      role: 'lantern_sway',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-20, 20], z: [-20, 20] },
      idleMotion: { swayAmpDeg: 4.5, swayHz: 0.55 }
    }));

    makeStrutBetween('cart_lantern_chain', [0, 0, 0], [0, -0.08 * S, 0], 0.007 * S, matIron, { parent: lanternPivot, embed: 0.01 * S });
    const lCapGeo = makeLatheProfile([
      [0, 0.04 * S], [0.022 * S, 0.028 * S], [0.072 * S, -0.018 * S], [0.068 * S, -0.032 * S], [0, -0.032 * S]
    ], 8);
    const lCap = makeMesh('cart_lantern_cap', lCapGeo, matIron);
    lCap.position.set(0, -0.105 * S, 0);
    lanternPivot.add(lCap);
    lCapGeo.dispose();

    const lBaseGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.006 * S, 1, 2.5);
    const lBase = makeMesh('cart_lantern_base', lBaseGeo, matIron);
    lBase.position.set(0, -0.265 * S, 0);
    lanternPivot.add(lBase);
    lBaseGeo.dispose();

    const lGlassGeo = makeRoundedBox(0.092 * S, 0.128 * S, 0.092 * S, 0.010 * S, 1, 2.4);
    const lGlass = makeMesh('cart_lantern_glass', lGlassGeo, matGlass, false);
    lGlass.position.set(0, -0.195 * S, 0);
    lanternPivot.add(lGlass);
    lGlassGeo.dispose();

    const lCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0));
    const lCore = markNamedPart(makeMesh('cart_lantern_core', lCoreGeo, matGlow, false));
    lCore.position.set(0, -0.195 * S, 0);
    lanternPivot.add(lCore);
    lCoreGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        makeStrutBetween(`cart_lantern_bar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [sx * 0.046 * S, -0.13 * S, sz * 0.046 * S],
          [sx * 0.046 * S, -0.26 * S, sz * 0.046 * S],
          0.006 * S, matIron, { parent: lanternPivot, embed: 0.008 * S }
        );
      }
    }
  }

  // 6. Optional Merchant Goods: Interior Loot + Side Armory Rack + Rear Crate Shelf (hasMerchantGoods)
  if (hasMerchantGoods) {
    // Interior gold coin mound & gems inside recessed counter cavity
    const moundGeo = makeSmoothBlob(L.lidW * 0.20, {
      wSeg: 12, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 1.25, scaleY: 0.42, scaleZ: 0.78, seed: 11
    });
    const mound = markNamedPart(makeMesh('cart_coin_mound', moundGeo, matGold));
    mound.position.set(-L.lidW * 0.18, L.cavityFloorY + 0.065 * S, 0.02 * S);
    animGroup.add(mound);
    moundGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    for (const [gi, gx, gy, gz] of [[1, -0.24, 0.11, 0.04], [2, -0.12, 0.12, -0.03], [3, -0.18, 0.135, 0.01]]) {
      const gem = makeMesh(`cart_hoard_gem_${gi}`, gemGeo, matGlow, false);
      gem.position.set(gx * S, L.cavityFloorY + gy * S, gz * S);
      gem.rotation.set(0.3 * gi, 0.8 * gi, 0.2 * gi);
      animGroup.add(gem);
    }
    gemGeo.dispose();

    // Two Arena Potion Flasks seated inside cavity right side
    const flaskOuterPts = [
      [0, 0], [0.052 * S, 0], [0.064 * S, 0.045 * S], [0.056 * S, 0.095 * S],
      [0.022 * S, 0.132 * S], [0.024 * S, 0.162 * S], [0.030 * S, 0.172 * S], [0, 0.172 * S]
    ];
    const flaskInnerPts = [
      [0, 0.012 * S], [0.044 * S, 0.014 * S], [0.054 * S, 0.048 * S], [0.046 * S, 0.088 * S], [0, 0.092 * S]
    ];
    const flaskOuterGeo = makeLatheProfile(flaskOuterPts, 14);
    const flaskInnerGeo = makeLatheProfile(flaskInnerPts, 12);
    const corkGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.022 * S, 0.032 * S], [0, 0.032 * S]], 10);

    for (const [pi, px, pz, pMat] of [[1, L.lidW * 0.16, 0.05 * S, matPotionHp], [2, L.lidW * 0.30, -0.05 * S, matPotionMp]]) {
      const bottle = makeMesh(`cart_potion_glass_${pi}`, flaskOuterGeo, matGlass, false);
      bottle.position.set(px, L.cavityFloorY, pz);
      animGroup.add(bottle);

      const liquid = makeMesh(`cart_potion_liquid_${pi}`, flaskInnerGeo, pMat, false);
      liquid.position.set(px, L.cavityFloorY, pz);
      animGroup.add(liquid);

      const cork = makeMesh(`cart_potion_cork_${pi}`, corkGeo, matCork);
      cork.position.set(px, L.cavityFloorY + 0.165 * S, pz);
      animGroup.add(cork);
    }
    flaskOuterGeo.dispose();
    flaskInnerGeo.dispose();
    corkGeo.dispose();

    // Side Armory Display Rack on +X side (cart left — balances -X push handles)
    const rackX = L.cartW * 0.5 + 0.024 * S;
    const rackBarGeo = makeRoundedBox(0.036 * S, 0.034 * S, L.cartD * 0.72, 0.008 * S, 1, 2.6);
    const rackBar = makeMesh('cart_side_rack_bar', rackBarGeo, matIron);
    rackBar.position.set(rackX, L.counterY - 0.08 * S, 0);
    animGroup.add(rackBar);
    rackBarGeo.dispose();

    // Arena Round Buckler Shield mounted on +X side rack
    const rShield = 0.21 * S;
    const shieldPts = [
      [0, -0.018 * S], [rShield * 0.88, -0.018 * S], [rShield, 0], [rShield * 0.94, 0.022 * S],
      [rShield * 0.78, 0.026 * S], [0.058 * S, 0.032 * S], [0.044 * S, 0.058 * S], [0, 0.064 * S]
    ];
    const shieldGeo = makeLatheProfile(shieldPts, 20);
    const shieldMesh = markNamedPart(makeMesh('cart_display_shield', shieldGeo, matWood));
    shieldMesh.rotation.z = -Math.PI * 0.5;
    shieldMesh.position.set(rackX + 0.032 * S, L.counterY - 0.15 * S, 0.12 * S);
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const shieldRimGeo = new THREE.TorusGeometry(rShield * 0.96, 0.014 * S, 8, 20);
    const shieldRim = makeMesh('cart_display_shield_rim', shieldRimGeo, matBrass);
    shieldRim.rotation.y = Math.PI * 0.5;
    shieldRim.position.set(rackX + 0.042 * S, L.counterY - 0.15 * S, 0.12 * S);
    animGroup.add(shieldRim);
    shieldRimGeo.dispose();

    const matShieldDecal = makeCanvasDecal('mat_cart_shield_emblem', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.cloth;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F5E9D3';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.20);
      ctx2d.lineTo(w * 0.62, h * 0.5);
      ctx2d.lineTo(w * 0.5, h * 0.80);
      ctx2d.lineTo(w * 0.38, h * 0.5);
      ctx2d.closePath();
      ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.44, metalness: 0.16 });

    mountSurfaceDecal('cart_shield_emblem_decal', shieldMesh, matShieldDecal, [rShield * 1.52, rShield * 1.52], {
      face: '+x',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Arena Broadsword displayed vertically on +X side rack
    const swordX = rackX + 0.028 * S;
    const swordZ = -0.17 * S;
    const bladeGeo = makeDiamondBlade(0.46 * S, 0.048 * S, 0.042 * S, 0.016 * S, 0.82);
    const swordBlade = markNamedPart(makeMesh('cart_display_sword_blade', bladeGeo, matSteel));
    swordBlade.position.set(swordX, L.counterY - 0.02 * S, swordZ);
    swordBlade.rotation.y = Math.PI * 0.5;
    animGroup.add(swordBlade);
    bladeGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.088 * S, 0.018 * S], [0.088 * S, 0.018 * S], [0.068 * S, -0.016 * S], [-0.068 * S, -0.016 * S]],
      0.028 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const swordGuard = makeMesh('cart_display_sword_guard', guardGeo, matBrass);
    swordGuard.position.set(swordX, L.counterY - 0.02 * S, swordZ);
    swordGuard.rotation.y = Math.PI * 0.5;
    animGroup.add(swordGuard);
    guardGeo.dispose();

    const gripGeo = makeLatheProfile([
      [0, -0.15 * S], [0.022 * S, -0.14 * S], [0.015 * S, -0.11 * S], [0.016 * S, 0], [0, 0]
    ], 10);
    const swordGrip = makeMesh('cart_display_sword_grip', gripGeo, matLeather);
    swordGrip.position.set(swordX, L.counterY - 0.03 * S, swordZ);
    animGroup.add(swordGrip);
    gripGeo.dispose();

    // Rear Supply Shelf & Supply Crate on -Z back wall (back_34 detail)
    const shelfW = 0.44 * S;
    const shelfD = 0.20 * S;
    const shelfY = L.bedY + 0.16 * S;
    const shelfZ = -L.cartD * 0.5 - shelfD * 0.5 - 0.008 * S;
    const shelfGeo = makeRoundedBox(shelfW, 0.032 * S, shelfD, 0.008 * S, 1, 2.5);
    const shelf = makeMesh('cart_rear_shelf', shelfGeo, matDarkWood);
    shelf.position.set(0.16 * S, shelfY, shelfZ);
    animGroup.add(shelf);
    shelfGeo.dispose();

    for (const [si, sx] of [[1, 0.02 * S], [2, 0.30 * S]]) {
      makeStrutBetween(`cart_rear_shelf_brace_${si}`,
        [sx, shelfY - 0.11 * S, -L.cartD * 0.5],
        [sx, shelfY - 0.01 * S, shelfZ - shelfD * 0.32],
        0.011 * S, matIron, { parent: animGroup, embed: 0.012 * S }
      );
    }

    const crateGeo = makeRoundedBox(0.24 * S, 0.19 * S, 0.16 * S, 0.012 * S, 1, 2.6);
    const crate = makeMesh('cart_rear_supply_crate', crateGeo, matWood);
    crate.position.set(0.14 * S, shelfY + 0.105 * S, shelfZ);
    crate.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(crate);
    crateGeo.dispose();

    const scrollGeo = makeLatheProfile([
      [0, -0.10 * S], [0.034 * S, -0.10 * S], [0.036 * S, 0.10 * S], [0, 0.10 * S]
    ], 12);
    const scroll = makeMesh('cart_rear_banner_roll', scrollGeo, matCream);
    scroll.rotation.z = Math.PI * 0.5;
    scroll.position.set(0.14 * S, shelfY + 0.228 * S, shelfZ);
    animGroup.add(scroll);
    scrollGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.cartW * 0.5 + 0.06 * S, L.counterY - 0.12 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['weapon_melee', 'shield', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_arena_shop_cart',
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