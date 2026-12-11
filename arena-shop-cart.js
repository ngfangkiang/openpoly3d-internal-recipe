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
  affordances: [
    'placeable_floor',
    'openable_container',
    'vendor_station',
    'customizable_colorway',
    'night_luminaire'
  ],
  sceneTags: ['arena', 'shop', 'cart', 'merchant', 'vendor', 'dungeon', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the merchant strongbox cavity for gold, keys, or relic pickups',
    top_stack: 'Top center of the closed strongbox lid for stacking ledgers or small props',
    slot_1: 'Left countertop display zone for potions, weapons, or arena consumables',
    slot_2: 'Center countertop display zone for featured gear, tomes, or upgrades'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'champion_crimson',
      options: ['champion_crimson', 'arcane_cobalt', 'gilded_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.24,
      max: 1.84,
      step: 0.06
    },
    hasCanopyAwning: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDisplayWares: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      label: 'Champion Arena Cart',
      values: {
        colorway: 'champion_crimson',
        accentColor: '',
        cartWidth: 1.48,
        hasCanopyAwning: true,
        hasDisplayWares: true,
        openAmount: 0.2,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Supply Cart',
      values: {
        colorway: 'arcane_cobalt',
        accentColor: '',
        cartWidth: 1.24,
        hasCanopyAwning: false,
        hasDisplayWares: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Emporium Cart',
      values: {
        colorway: 'gilded_emerald',
        accentColor: '',
        cartWidth: 1.84,
        hasCanopyAwning: true,
        hasDisplayWares: true,
        openAmount: 0.7,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Market Cart',
      values: {
        colorway: 'arcane_cobalt',
        accentColor: '#00E5FF',
        cartWidth: 1.54,
        hasCanopyAwning: true,
        hasDisplayWares: true,
        openAmount: 0.6,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Open-Air Armory Cart',
      values: {
        colorway: 'gilded_emerald',
        accentColor: '#FF9E2C',
        cartWidth: 1.66,
        hasCanopyAwning: false,
        hasDisplayWares: true,
        openAmount: 0.4,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'arena_potion_crate',
    'arena_banner_stand',
    'merchant_coin_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeFlaredRoof, evalFlaredRoofY,
    makeDiamondBlade, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['champion_crimson', 'arcane_cobalt', 'gilded_emerald'], 'champion_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 1.24, 1.84, 1.48);
  const hasCanopyAwning = options.hasCanopyAwning !== undefined ? Boolean(options.hasCanopyAwning) : true;
  const hasDisplayWares = options.hasDisplayWares !== undefined ? Boolean(options.hasDisplayWares) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    accentColor,
    cartWidth,
    hasCanopyAwning,
    hasDisplayWares,
    openAmount,
    nightMode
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
    champion_crimson: {
      wood: '#946137',
      darkWood: '#633F22',
      clothA: '#C93B4B',
      clothB: '#F5E8D0',
      brass: '#D4A24C',
      iron: '#3A414A',
      gold: '#F2B83B',
      glow: '#FF9E2C',
      potion: '#FF3B6B'
    },
    arcane_cobalt: {
      wood: '#7E5A42',
      darkWood: '#4B3629',
      clothA: '#2F6FD6',
      clothB: '#EBF2FA',
      brass: '#C6B38E',
      iron: '#343C47',
      gold: '#E5B952',
      glow: '#00E5FF',
      potion: '#00E5FF'
    },
    gilded_emerald: {
      wood: '#885830',
      darkWood: '#56361C',
      clothA: '#2E7D52',
      clothB: '#F8EED8',
      brass: '#E2B24E',
      iron: '#3D3B38',
      gold: '#FFCA3A',
      glow: '#FFB340',
      potion: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.champion_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);
  const potionHex = resolveHex(accentColor, pal.potion);

  const S = 1.0;
  const cartW = cartWidth * S;
  const cartD = 0.88 * S;
  const rWheel = 0.34 * S;
  const wheelThick = 0.068 * S;
  const wheelX = cartW * 0.5 + 0.082 * S;
  const axleZ = -0.06 * S;
  const deckY = 0.40 * S;
  const bodyH = 0.54 * S;
  const counterThick = 0.058 * S;
  const counterTopY = deckY + bodyH + counterThick * 0.5;
  const postTopY = 1.98 * S;
  const canopyW = cartW + 0.30 * S;
  const canopyD = cartD + 0.34 * S;
  const canopyPitchH = 0.36 * S;

  const cofferW = 0.42 * S;
  const cofferH = 0.19 * S;
  const cofferD = 0.28 * S;
  const cofferLidH = 0.075 * S;
  const cofferArchH = 0.065 * S;
  const cofferX = cartW * 0.25;
  const cofferZ = 0.04 * S;
  const cofferHingeY = counterTopY + cofferH;
  const cofferHingeZ = cofferZ - cofferD * 0.5;

  const L = strictLayout({
    S,
    cartW,
    cartD,
    rWheel,
    wheelThick,
    wheelX,
    axleZ,
    deckY,
    bodyH,
    counterThick,
    counterTopY,
    postTopY,
    canopyW,
    canopyD,
    canopyPitchH,
    cofferW,
    cofferH,
    cofferD,
    cofferLidH,
    cofferArchH,
    cofferX,
    cofferZ,
    cofferHingeY,
    cofferHingeZ,
    smoothness: clamp(roleProfile.smoothness, 2.15, 2.55, 2.35)
  });

  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_cart_dark_wood', 'wood_natural', {
    color: pal.darkWood,
    roughness: 0.78,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matClothA = makeMat('mat_cart_cloth_a', 'cloth_accent', {
    color: pal.clothA,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matClothB = makeMat('mat_cart_cloth_b', 'cloth_accent', {
    color: pal.clothB,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matGold = makeMat('mat_cart_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#AEE4FA',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matGlowCore = makeMat('mat_cart_glow_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matPotionCore = makeMat('mat_cart_potion_core', 'emissive_core', {
    color: potionHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: potionHex,
    emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: potionHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: potionHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.champion_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    const pHex = rHex(applied.accentColor, p.potion);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_dark_wood) matByName.mat_cart_dark_wood.color.set(p.darkWood);
    if (matByName.mat_cart_cloth_a) matByName.mat_cart_cloth_a.color.set(p.clothA);
    if (matByName.mat_cart_cloth_b) matByName.mat_cart_cloth_b.color.set(p.clothB);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_gold) matByName.mat_cart_gold.color.set(p.gold);
    if (matByName.mat_cart_glow_core) {
      matByName.mat_cart_glow_core.color.set(gHex);
      setDayEmissive(matByName.mat_cart_glow_core, gHex, 0.28);
      setNightEmissive(matByName.mat_cart_glow_core, gHex, 1.55);
    }
    if (matByName.mat_cart_potion_core) {
      matByName.mat_cart_potion_core.color.set(pHex);
      setDayEmissive(matByName.mat_cart_potion_core, pHex, 0.22);
      setNightEmissive(matByName.mat_cart_potion_core, pHex, 1.25);
    }
  });

  // 1. Primary Cart Body & Countertop
  const bodyGeo = makeRoundedBox(L.cartW, L.bodyH, L.cartD, 0.032 * S, {
    segments: 2,
    smoothness: L.smoothness,
    taper: 1.04
  });
  const bodyMesh = markNamedPart(makeMesh('cart_body', bodyGeo, matWood));
  bodyMesh.position.set(0, L.deckY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const counterGeo = makeRoundedBox(L.cartW + 0.09 * S, L.counterThick, L.cartD + 0.09 * S, 0.018 * S, 2, 2.4);
  const counterMesh = markNamedPart(makeMesh('cart_counter_top', counterGeo, matDarkWood));
  counterMesh.position.set(0, L.counterTopY - L.counterThick * 0.5, 0);
  animGroup.add(counterMesh);
  counterGeo.dispose();

  const counterTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW + 0.106 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  for (const [ti, tz] of [[1, (L.cartD + 0.09 * S) * 0.5], [2, -(L.cartD + 0.09 * S) * 0.5]]) {
    const cTrim = makeMesh(`counter_lip_trim_${ti}`, counterTrimGeo, matBrass);
    cTrim.position.set(0, L.counterTopY - L.counterThick * 0.5, tz);
    animGroup.add(cTrim);
  }
  counterTrimGeo.dispose();

  // Front decorative recessed fascia + Arena Shop crest decal
  const frontPanelW = L.cartW * 0.80;
  const frontPanelH = L.bodyH * 0.66;
  const frontPanelGeo = makeRecessedPanel(frontPanelW, frontPanelH, 0.042 * S, 0.038 * S, 0.020 * S, 0.009 * S, { upAxis: '+z' });
  const frontPanel = markNamedPart(makeMesh('cart_front_fascia', frontPanelGeo, matDarkWood));
  frontPanel.position.set(0, L.deckY + L.bodyH * 0.52, L.cartD * 0.5 + 0.026 * S);
  animGroup.add(frontPanel);
  frontPanelGeo.dispose();

  const matShopSignDecal = makeCanvasDecal('mat_arena_shop_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2514';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#946137';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA SHOP', w * 0.5, h * 0.44, w - 56);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('GEAR  •  POTIONS  •  RELICS', w * 0.5, h * 0.74, w - 56);
  }, { width: 384, height: 160, roughness: 0.42, metalness: 0.14 });
  mountSurfaceDecal('cart_front_sign_decal', frontPanel, matShopSignDecal, [frontPanelW * 0.78, frontPanelH * 0.68], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.020 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Corner iron brackets & brass rivets
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.bodyH + 0.012 * S, 0.056 * S, 0.010 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`cart_corner_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
      brk.position.set(sx * (L.cartW * 0.5 - 0.006 * S), L.deckY + L.bodyH * 0.5, sz * (L.cartD * 0.5 - 0.006 * S));
      animGroup.add(brk);

      for (const ry of [0.18, 0.50, 0.82]) {
        const riv = makeMesh(`cart_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${Math.round(ry * 10)}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.cartW * 0.5 + 0.004 * S), L.deckY + L.bodyH * ry, sz * (L.cartD * 0.5 + 0.022 * S));
        animGroup.add(riv);
      }
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  // Rear merchant drawers, lower shelf & twin push handles (back_34 detail)
  const drawerGeo = makeRecessedPanel(L.cartW * 0.36, L.bodyH * 0.34, 0.032 * S, 0.022 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' });
  const pullRingGeo = new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 14);
  for (const [di, dx] of [[1, -L.cartW * 0.23], [2, L.cartW * 0.23]]) {
    const drw = makeMesh(`rear_drawer_${di}`, drawerGeo, matDarkWood);
    drw.position.set(dx, L.deckY + L.bodyH * 0.68, -L.cartD * 0.5 - 0.018 * S);
    animGroup.add(drw);

    const pull = makeMesh(`rear_drawer_pull_${di}`, pullRingGeo, matBrass);
    pull.position.set(dx, L.deckY + L.bodyH * 0.66, -L.cartD * 0.5 - 0.038 * S);
    animGroup.add(pull);
  }
  drawerGeo.dispose();
  pullRingGeo.dispose();

  const rearShelfGeo = makeRoundedBox(L.cartW * 0.76, 0.034 * S, 0.22 * S, 0.008 * S, 1, 2.6);
  const rearShelf = makeMesh('rear_supply_shelf', rearShelfGeo, matDarkWood);
  rearShelf.position.set(0, L.deckY + 0.055 * S, -L.cartD * 0.5 - 0.095 * S);
  animGroup.add(rearShelf);
  rearShelfGeo.dispose();

  for (const sx of [-1, 1]) {
    const hx = sx * (L.cartW * 0.34);
    const handleBar = makeStrutBetween(
      `push_handle_${sx > 0 ? 'l' : 'r'}`,
      [hx, L.counterTopY - 0.06 * S, -L.cartD * 0.5 + 0.02 * S],
      [hx, L.counterTopY - 0.02 * S, -L.cartD * 0.5 - 0.26 * S],
      [0.020 * S, 0.018 * S],
      matDarkWood,
      { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(handleBar);
  }
  makeStrutBetween(
    'push_handle_crossbar',
    [-L.cartW * 0.34, L.counterTopY - 0.02 * S, -L.cartD * 0.5 - 0.24 * S],
    [L.cartW * 0.34, L.counterTopY - 0.02 * S, -L.cartD * 0.5 - 0.24 * S],
    [0.019 * S, 0.019 * S],
    matBrass,
    { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
  );

  // 2. Undercarriage, Front Support Legs & Spoked Wheels
  const sillGeo = makeRoundedBox(0.068 * S, 0.062 * S, L.cartD * 0.92, 0.010 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    const sill = makeMesh(`chassis_sill_${sx > 0 ? 'l' : 'r'}`, sillGeo, matDarkWood);
    sill.position.set(sx * (L.cartW * 0.38), L.deckY - 0.022 * S, 0);
    animGroup.add(sill);
  }
  sillGeo.dispose();

  const bolsterGeo = makeRoundedBox(L.cartW * 0.92, 0.072 * S, 0.088 * S, 0.010 * S, 1, 2.8);
  const axleBolster = makeMesh('axle_bolster', bolsterGeo, matDarkWood);
  axleBolster.position.set(0, L.rWheel + 0.036 * S, L.axleZ);
  animGroup.add(axleBolster);
  bolsterGeo.dispose();

  const legH = L.deckY - 0.01 * S;
  const legGeo = makeRoundedBox(0.056 * S, legH, 0.056 * S, 0.010 * S, { segments: 1, smoothness: 2.8, taper: 1.15 });
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.068 * S, 0.008 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const lx = sx * (L.cartW * 0.38);
    const lz = L.cartD * 0.34;
    const leg = makeMesh(`front_support_leg_${sx > 0 ? 'l' : 'r'}`, legGeo, matDarkWood);
    leg.position.set(lx, legH * 0.5, lz);
    animGroup.add(leg);

    const shoe = makeMesh(`front_leg_shoe_${sx > 0 ? 'l' : 'r'}`, shoeGeo, matIron);
    shoe.position.set(lx, 0.022 * S, lz);
    animGroup.add(shoe);
  }
  legGeo.dispose();
  shoeGeo.dispose();

  // Continuous iron axle shaft bridging undercarriage into both wheels
  makeStrutBetween(
    'cart_axle_shaft',
    [-L.wheelX - 0.025 * S, L.rWheel, L.axleZ],
    [L.wheelX + 0.025 * S, L.rWheel, L.axleZ],
    [0.024 * S, 0.024 * S],
    matIron,
    { embed: 0.01 * S, radialSeg: 10, parent: animGroup }
  );

  // Spoked wheels
  const rRimTube = 0.022 * S;
  const tireGeo = new THREE.TorusGeometry(L.rWheel - rRimTube, rRimTube, 10, 24);
  const felloeGeo = new THREE.TorusGeometry(L.rWheel - 0.048 * S, 0.024 * S, 8, 22);
  const hubGeo = makeLatheProfile([
    [0, -0.052 * S],
    [0.056 * S, -0.050 * S],
    [0.066 * S, -0.018 * S],
    [0.066 * S, 0.018 * S],
    [0.056 * S, 0.050 * S],
    [0, 0.052 * S]
  ], 14);
  const hubCapGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.032 * S, 0.020 * S],
    [0.014 * S, 0.030 * S],
    [0, 0.032 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const wx = sx * L.wheelX;

    const tire = markNamedPart(makeMesh(`cart_wheel_tire_${sideTag}`, tireGeo, matIron));
    tire.rotation.y = Math.PI / 2;
    tire.position.set(wx, L.rWheel, L.axleZ);
    animGroup.add(tire);

    const felloe = makeMesh(`cart_wheel_felloe_${sideTag}`, felloeGeo, matWood);
    felloe.rotation.y = Math.PI / 2;
    felloe.position.set(wx, L.rWheel, L.axleZ);
    animGroup.add(felloe);

    const hub = makeMesh(`cart_wheel_hub_${sideTag}`, hubGeo, matDarkWood);
    hub.rotation.z = Math.PI / 2;
    hub.position.set(wx, L.rWheel, L.axleZ);
    animGroup.add(hub);

    const cap = makeMesh(`cart_wheel_cap_${sideTag}`, hubCapGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    cap.position.set(wx + sx * 0.048 * S, L.rWheel, L.axleZ);
    animGroup.add(cap);

    const spokeCount = 8;
    for (let si = 0; si < spokeCount; si++) {
      const ang = (si / spokeCount) * Math.PI * 2;
      const sy = L.rWheel + Math.sin(ang) * (L.rWheel - 0.048 * S);
      const sz = L.axleZ + Math.cos(ang) * (L.rWheel - 0.048 * S);
      makeStrutBetween(
        `cart_wheel_spoke_${sideTag}_${si + 1}`,
        [wx, L.rWheel, L.axleZ],
        [wx, sy, sz],
        [0.014 * S, 0.012 * S],
        matDarkWood,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  tireGeo.dispose();
  felloeGeo.dispose();
  hubGeo.dispose();
  hubCapGeo.dispose();

  // 3. Openable Merchant Strongbox / Arena Coffer (Zeroed Rest Pose hinge_mechanism)
  const cofferBaseGeo = makeRecessedPanel(L.cofferW, L.cofferH, L.cofferD, 0.026 * S, L.cofferH * 0.72, 0.008 * S, { upAxis: '+y' });
  const cofferBase = markNamedPart(makeMesh('coffer_base', cofferBaseGeo, matDarkWood));
  cofferBase.position.set(L.cofferX, L.counterTopY + L.cofferH * 0.5 - 0.004 * S, L.cofferZ);
  animGroup.add(cofferBase);
  cofferBaseGeo.dispose();

  const cofferLockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.064 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const cofferLock = makeMesh('coffer_lock_plate', cofferLockGeo, matBrass);
  cofferLock.position.set(L.cofferX, L.cofferHingeY - 0.024 * S, L.cofferZ + L.cofferD * 0.5 + 0.006 * S);
  animGroup.add(cofferLock);
  cofferLockGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const cofferLockGem = makeMesh('coffer_lock_gem', lockGemGeo, matGlowCore, false);
  cofferLockGem.position.set(L.cofferX, L.cofferHingeY - 0.024 * S, L.cofferZ + L.cofferD * 0.5 + 0.018 * S);
  animGroup.add(cofferLockGem);
  lockGemGeo.dispose();

  if (hasDisplayWares) {
    const coinMoundGeo = makeSmoothBlob(L.cofferW * 0.24, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.2, scaleX: 1.38, scaleY: 0.40, scaleZ: 0.78, seed: 11
    });
    const coinMound = markNamedPart(makeMesh('coffer_coin_hoard', coinMoundGeo, matGold));
    coinMound.position.set(L.cofferX, L.counterTopY + L.cofferH * 0.56, L.cofferZ);
    animGroup.add(coinMound);
    coinMoundGeo.dispose();

    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    for (const [gi, gx, gy, gz] of [[1, -0.06, 0.028, 0.02], [2, 0.05, 0.032, -0.02], [3, 0.0, 0.040, 0.01]]) {
      const hg = makeMesh(`coffer_hoard_gem_${gi}`, hoardGemGeo, matPotionCore, false);
      hg.position.set(L.cofferX + gx * S, L.counterTopY + L.cofferH * 0.64 + gy * S, L.cofferZ + gz * S);
      hg.rotation.set(0.35 * gi, 0.65 * gi, 0.22 * gi);
      animGroup.add(hg);
    }
    hoardGemGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.cofferX, L.cofferHingeY - 0.004 * S, L.cofferHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const cofferLidGeo = makeVaultedChestBox(L.cofferW, L.cofferW * 1.02, L.cofferLidH, L.cofferD, L.cofferD * 1.02, L.cofferArchH, {
    hollow: true,
    wallThickness: 0.022 * S
  });
  const cofferLid = markNamedPart(makeMesh('coffer_lid', cofferLidGeo, matDarkWood));
  cofferLid.position.set(0, L.cofferLidH * 0.5, L.cofferD * 0.5);
  lidOffset.add(cofferLid);
  cofferLidGeo.dispose();

  const cofferBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.036 * S, 0.038 * S, L.cofferLidH + 0.010 * S, L.cofferD + 0.014 * S, L.cofferD + 0.016 * S, L.cofferArchH + 0.008 * S,
    { hollow: true, wallThickness: 0.016 * S }
  ));
  for (const [bi, bx] of [[1, -L.cofferW * 0.30], [2, L.cofferW * 0.30]]) {
    const band = makeMesh(`coffer_lid_band_${bi}`, cofferBandGeo, matBrass);
    band.position.set(bx, L.cofferLidH * 0.5, L.cofferD * 0.5);
    lidOffset.add(band);
  }
  cofferBandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.056 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const hasp = makeMesh('coffer_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.008 * S, L.cofferD + 0.010 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 4. Overhead Canopy Awning & Header Signboard (structure knob)
  const canopyGroup = [];
  if (hasCanopyAwning) {
    const postH = L.postTopY - L.counterTopY + 0.04 * S;
    const postGeo = makeRoundedBox(0.064 * S, postH, 0.064 * S, 0.012 * S, 1, 2.8);
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.052 * S, 0.082 * S, 0.009 * S, 1, 3.0));
    const pxOff = L.cartW * 0.5 - 0.038 * S;
    const pzOff = L.cartD * 0.5 - 0.038 * S;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const post = markNamedPart(makeMesh(`canopy_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matDarkWood));
        post.position.set(sx * pxOff, L.counterTopY + postH * 0.5 - 0.02 * S, sz * pzOff);
        animGroup.add(post);
        canopyGroup.push(post);

        const collar = makeMesh(`canopy_post_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matIron);
        collar.position.set(sx * pxOff, L.counterTopY + 0.022 * S, sz * pzOff);
        animGroup.add(collar);

        // Diagonal corner knee-brace
        makeStrutBetween(
          `canopy_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [sx * pxOff, L.postTopY - 0.24 * S, sz * pzOff],
          [sx * (pxOff - 0.20 * S), L.postTopY - 0.02 * S, sz * pzOff],
          [0.016 * S, 0.016 * S],
          matIron,
          { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }
    postGeo.dispose();
    collarGeo.dispose();

    // Eave tie beams
    const beamXGeo = makeRoundedBox(L.cartW + 0.06 * S, 0.052 * S, 0.056 * S, 0.009 * S, 1, 2.8);
    for (const sz of [-1, 1]) {
      const bxBeam = makeMesh(`canopy_beam_${sz > 0 ? 'f' : 'b'}`, beamXGeo, matDarkWood);
      bxBeam.position.set(0, L.postTopY - 0.02 * S, sz * pzOff);
      animGroup.add(bxBeam);
      canopyGroup.push(bxBeam);
    }
    beamXGeo.dispose();

    // Pitched flared canvas canopy roof
    const roofGeo = makeFlaredRoof(L.canopyW, L.canopyPitchH, L.canopyD, 0.044 * S, 0.052 * S, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('canopy_awning_roof', roofGeo, matClothA));
    roofMesh.position.set(0, L.postTopY, 0);
    animGroup.add(roofMesh);
    canopyGroup.push(roofMesh);
    roofGeo.dispose();

    // Alternating cream canvas stripe ribs conformed to roof slope
    const stripeCount = 5;
    const stripeW = (L.canopyW * 0.86) / (stripeCount * 2 - 1);
    const stripeGeo = makeRoundedBox(stripeW, 0.020 * S, L.canopyD * 0.48, 0.006 * S, 1, 2.4);
    for (let si = 0; si < stripeCount; si++) {
      const sx = -L.canopyW * 0.43 + stripeW * 0.5 + si * stripeW * 2;
      for (const sz of [-1, 1]) {
        const zMid = sz * L.canopyD * 0.25;
        const ySlope = evalFlaredRoofY(sx, zMid, L.canopyW, L.canopyPitchH, L.canopyD, 0.052 * S, 'x');
        const slopeAng = Math.atan2(L.canopyPitchH, L.canopyD * 0.5);
        const stripe = makeMesh(`canopy_stripe_${si + 1}_${sz > 0 ? 'f' : 'b'}`, stripeGeo, matClothB);
        stripe.position.set(sx, L.postTopY + ySlope + 0.020 * S, zMid);
        stripe.rotation.x = sz * slopeAng;
        animGroup.add(stripe);
      }
    }
    stripeGeo.dispose();

    // Ridge beam & brass finials
    const ridgeGeo = makeRoundedBox(L.canopyW + 0.06 * S, 0.056 * S, 0.068 * S, 0.012 * S, 1, 2.6);
    const ridgeMesh = makeMesh('canopy_ridge_cap', ridgeGeo, matDarkWood);
    ridgeMesh.position.set(0, L.postTopY + L.canopyPitchH + 0.022 * S, 0);
    animGroup.add(ridgeMesh);
    canopyGroup.push(ridgeMesh);
    ridgeGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.036 * S, 0.032 * S],
      [0.024 * S, 0.068 * S],
      [0.012 * S, 0.095 * S],
      [0, 0.115 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      const fin = makeMesh(`canopy_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
      fin.position.set(sx * (L.canopyW * 0.5 + 0.015 * S), L.postTopY + L.canopyPitchH + 0.038 * S, 0);
      animGroup.add(fin);
    }
    finialGeo.dispose();

    // Scalloped front & rear cloth valance tabs
    const tabCount = Math.max(6, Math.round(L.canopyW / 0.22));
    const tabW = (L.canopyW - 0.08 * S) / tabCount;
    const tabGeo = makeRoundedBox(tabW * 0.90, 0.125 * S, 0.022 * S, 0.012 * S, 1, 2.2);
    for (let ti = 0; ti < tabCount; ti++) {
      const tx = -(L.canopyW - 0.08 * S) * 0.5 + tabW * (ti + 0.5);
      const tabMat = ti % 2 === 0 ? matClothA : matClothB;
      for (const sz of [-1, 1]) {
        const tab = makeMesh(`canopy_valance_${ti + 1}_${sz > 0 ? 'f' : 'b'}`, tabGeo, tabMat);
        tab.position.set(tx, L.postTopY - 0.056 * S, sz * (L.canopyD * 0.5 - 0.012 * S));
        animGroup.add(tab);
      }
    }
    tabGeo.dispose();
  }

  // 5. Hero Asymmetry: Hanging Brass Arena Lantern (+X front) & Side Shield (-X side)
  const lanternAnchorX = L.cartW * 0.5 + 0.15 * S;
  const lanternAnchorZ = L.cartD * 0.5 - 0.04 * S;
  const lanternTopY = hasCanopyAwning ? L.postTopY - 0.18 * S : L.counterTopY + 0.62 * S;

  if (!hasCanopyAwning) {
    makeStrutBetween(
      'lantern_corner_post',
      [L.cartW * 0.5 - 0.04 * S, L.counterTopY - 0.02 * S, lanternAnchorZ],
      [L.cartW * 0.5 - 0.04 * S, lanternTopY + 0.06 * S, lanternAnchorZ],
      [0.022 * S, 0.018 * S],
      matIron,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }
  makeStrutBetween(
    'lantern_crane_arm',
    [L.cartW * 0.5 - 0.04 * S, lanternTopY + 0.04 * S, lanternAnchorZ],
    [lanternAnchorX, lanternTopY + 0.04 * S, lanternAnchorZ],
    [0.014 * S, 0.012 * S],
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_crane_brace',
    [L.cartW * 0.5 - 0.04 * S, lanternTopY - 0.10 * S, lanternAnchorZ],
    [lanternAnchorX - 0.05 * S, lanternTopY + 0.04 * S, lanternAnchorZ],
    [0.011 * S, 0.011 * S],
    matIron,
    { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_chain',
    [lanternAnchorX, lanternTopY + 0.04 * S, lanternAnchorZ],
    [lanternAnchorX, lanternTopY - 0.07 * S, lanternAnchorZ],
    [0.008 * S, 0.008 * S],
    matBrass,
    { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
  );

  const lanternCapGeo = makeLatheProfile([
    [0, 0],
    [0.088 * S, 0],
    [0.072 * S, 0.036 * S],
    [0.032 * S, 0.064 * S],
    [0, 0.072 * S]
  ], 6);
  const lanternCap = markNamedPart(makeMesh('arena_lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(lanternAnchorX, lanternTopY - 0.135 * S, lanternAnchorZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternGlassGeo = new THREE.CylinderGeometry(0.064 * S, 0.052 * S, 0.145 * S, 6);
  const lanternGlass = makeMesh('arena_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternAnchorX, lanternTopY - 0.205 * S, lanternAnchorZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0));
  const lanternCore = markNamedPart(makeMesh('arena_lantern_core', lanternCoreGeo, matGlowCore, false));
  lanternCore.position.set(lanternAnchorX, lanternTopY - 0.205 * S, lanternAnchorZ);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0],
    [0.042 * S, 0.008 * S],
    [0.066 * S, 0.030 * S],
    [0, 0.032 * S]
  ], 6);
  const lanternBase = makeMesh('arena_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lanternAnchorX, lanternTopY - 0.305 * S, lanternAnchorZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  // Side-mounted Arena Shield on -X side (above wheel clearance, asymmetric focal)
  const rShield = 0.21 * S;
  const shieldGeo = makeLatheProfile([
    [0, -0.018 * S],
    [rShield * 0.94, -0.016 * S],
    [rShield, 0],
    [rShield * 0.96, 0.022 * S],
    [rShield * 0.35, 0.040 * S],
    [0, 0.046 * S]
  ], 18);
  const shieldMesh = markNamedPart(makeMesh('side_arena_shield', shieldGeo, matWood));
  shieldMesh.rotation.z = Math.PI / 2;
  shieldMesh.position.set(-L.cartW * 0.5 - 0.024 * S, L.deckY + L.bodyH * 0.72, 0.16 * S);
  animGroup.add(shieldMesh);
  shieldGeo.dispose();

  const shieldRimGeo = new THREE.TorusGeometry(rShield - 0.008 * S, 0.014 * S, 8, 22);
  const shieldRim = makeMesh('side_shield_rim', shieldRimGeo, matBrass);
  shieldRim.rotation.y = Math.PI / 2;
  shieldRim.position.set(-L.cartW * 0.5 - 0.034 * S, L.deckY + L.bodyH * 0.72, 0.16 * S);
  animGroup.add(shieldRim);
  shieldRimGeo.dispose();

  const matShieldCrest = makeCanvasDecal('mat_shield_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#56361C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.20);
    ctx2d.lineTo(w * 0.74, h * 0.50);
    ctx2d.lineTo(w * 0.5, h * 0.80);
    ctx2d.lineTo(w * 0.26, h * 0.50);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.45, metalness: 0.12 });
  mountSurfaceDecal('side_shield_decal', shieldMesh, matShieldCrest, [rShield * 1.45, rShield * 1.45], {
    face: '-x',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 6. Display Wares on Counter & Rear Shelf (structure knob)
  if (hasDisplayWares) {
    const flaskGeo = makeLatheProfile([
      [0, 0],
      [0.044 * S, 0.004 * S],
      [0.056 * S, 0.048 * S],
      [0.046 * S, 0.092 * S],
      [0.020 * S, 0.118 * S],
      [0.024 * S, 0.146 * S],
      [0, 0.148 * S]
    ], 14);
    const liquidGeo = makeLatheProfile([
      [0, 0.010 * S],
      [0.038 * S, 0.014 * S],
      [0.046 * S, 0.048 * S],
      [0.038 * S, 0.080 * S],
      [0, 0.082 * S]
    ], 12);
    const corkGeo = new THREE.CylinderGeometry(0.016 * S, 0.014 * S, 0.026 * S, 8);

    const flaskOffsets = [
      [-L.cartW * 0.34, 0.14 * S, 1.0],
      [-L.cartW * 0.23, 0.20 * S, 0.88],
      [-L.cartW * 0.17, 0.04 * S, 1.06]
    ];
    for (const [fi, [fx, fz, fScale]] of flaskOffsets.entries()) {
      const fGlass = makeMesh(`potion_flask_${fi + 1}`, flaskGeo, matGlass, false);
      fGlass.position.set(fx, L.counterTopY - 0.003 * S, fz);
      fGlass.scale.setScalar(fScale);
      animGroup.add(fGlass);

      const fLiq = makeMesh(`potion_liquid_${fi + 1}`, liquidGeo, fi === 1 ? matGlowCore : matPotionCore, false);
      fLiq.position.set(fx, L.counterTopY - 0.003 * S, fz);
      fLiq.scale.setScalar(fScale);
      animGroup.add(fLiq);

      const fCork = makeMesh(`potion_cork_${fi + 1}`, corkGeo, matWood);
      fCork.position.set(fx, L.counterTopY + 0.152 * S * fScale, fz);
      fCork.scale.setScalar(fScale);
      animGroup.add(fCork);
    }
    flaskGeo.dispose();
    liquidGeo.dispose();
    corkGeo.dispose();

    // Countertop display dagger on wooden cradle
    const cradleGeo = makeRoundedBox(0.24 * S, 0.032 * S, 0.072 * S, 0.007 * S, 1, 2.6);
    const cradle = makeMesh('display_blade_cradle', cradleGeo, matDarkWood);
    cradle.position.set(-L.cartW * 0.03, L.counterTopY + 0.012 * S, -0.14 * S);
    cradle.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(cradle);
    cradleGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.32 * S, 0.038 * S, 0.046 * S, 0.016 * S, 0.24));
    const displayBlade = markNamedPart(makeMesh('display_arena_blade', bladeGeo, matIron));
    displayBlade.rotation.z = -Math.PI / 2;
    displayBlade.position.set(-L.cartW * 0.03 - 0.04 * S, L.counterTopY + 0.044 * S, -0.14 * S);
    animGroup.add(displayBlade);
    bladeGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.11 * S, 0.026 * S, 0.005 * S, 1, 2.8));
    const displayGuard = makeMesh('display_blade_guard', guardGeo, matBrass);
    displayGuard.position.set(-L.cartW * 0.03 - 0.045 * S, L.counterTopY + 0.044 * S, -0.14 * S);
    animGroup.add(displayGuard);
    guardGeo.dispose();

    // Rear lower shelf supply crate
    const crateGeo = makeRoundedBox(0.26 * S, 0.22 * S, 0.18 * S, 0.012 * S, 1, 2.6);
    const rearCrate = markNamedPart(makeMesh('rear_supply_crate', crateGeo, matWood));
    rearCrate.position.set(-L.cartW * 0.14, L.deckY + 0.072 * S + 0.106 * S, -L.cartD * 0.5 - 0.095 * S);
    rearCrate.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(rearCrate);
    crateGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.cofferX, L.counterTopY + L.cofferH * 0.55, L.cofferZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.cofferLidH + L.cofferArchH, L.cofferD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.cartW * 0.26, L.counterTopY, 0.12 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'weapon_melee']
  });
  addSocket('slot_2', animGroup, [-L.cartW * 0.02, L.counterTopY, 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });

  addAutoCollider([bodyMesh, counterMesh], {
    name: 'col_cart_body',
    type: 'box',
    parentNode: animGroup,
    pad: 0.04 * S,
    layer: 'prop'
  });
  if (hasCanopyAwning && canopyGroup.length > 0) {
    addAutoCollider(canopyGroup, {
      name: 'col_cart_canopy',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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