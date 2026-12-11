// Asset: wooden_vendor_cart | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi artisan wooden street vendor cart with spoked wheels,
// rear cash drawer & outward service door, produce crates, and striped awning lantern.

export const meta = {
  id: 'wooden_vendor_cart',
  name: 'Wooden Vendor Cart',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'openable_drawer', 'surface_placement', 'retail_vendor_stall', 'customizable_colorway'],
  sceneTags: ['market', 'vendor', 'cart', 'retail', 'wood', 'stall', 'canopy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Main counter display surface for market wares, scales, or baskets',
    interior_socket: 'Inside vendor cash drawer for coins, ledgers, or small pickups',
    slot_1: 'Right counter display zone for extra crates, jars, or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harvest_oak',
      options: ['harvest_oak', 'bazaar_crimson', 'seaside_pine']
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
    hasAwningCanopy: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Harvest Oak Market Cart',
      values: { colorway: 'harvest_oak', accentColor: '', cartWidth: 1.36, hasAwningCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Pushcart',
      values: { colorway: 'seaside_pine', accentColor: '', cartWidth: 1.10, hasAwningCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Bazaar Stall',
      values: { colorway: 'bazaar_crimson', accentColor: '', cartWidth: 1.65, hasAwningCanopy: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Lantern Night Market',
      values: { colorway: 'harvest_oak', accentColor: '#FF9E2C', cartWidth: 1.40, hasAwningCanopy: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Uncovered Handcart',
      values: { colorway: 'bazaar_crimson', accentColor: '#00E5FF', cartWidth: 1.50, hasAwningCanopy: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_produce_crate',
    'market_hanging_lantern',
    'brass_merchant_scale',
    'canvas_market_umbrella'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harvest_oak', 'bazaar_crimson', 'seaside_pine'], 'harvest_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 1.10, 1.65, 1.36);
  const hasAwningCanopy = options.hasAwningCanopy !== undefined ? Boolean(options.hasAwningCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartWidth, hasAwningCanopy, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    harvest_oak: {
      wood: '#9C6B3F', darkWood: '#6A4223', canopyA: '#C93B4B', canopyB: '#FFF6E5',
      iron: '#3A414A', brass: '#D4A24C', fruitA: '#D9433B', fruitB: '#E8A838', glow: '#FF9E2C'
    },
    bazaar_crimson: {
      wood: '#7C4B2A', darkWood: '#4D2C18', canopyA: '#2F6FD6', canopyB: '#F4D38C',
      iron: '#2F3540', brass: '#E6B84C', fruitA: '#C83E6B', fruitB: '#56A846', glow: '#FFB84D'
    },
    seaside_pine: {
      wood: '#C49A6C', darkWood: '#7D5A3B', canopyA: '#2E8B6E', canopyB: '#F7F3E8',
      iron: '#47525E', brass: '#C8A252', fruitA: '#E86A33', fruitB: '#F2C94C', glow: '#FFE082'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.harvest_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bodyW = cartWidth * S;
  const bodyD = 0.74 * S;
  const counterY = 0.82 * S;
  const topThick = 0.056 * S;
  const bodyBotY = 0.24 * S;
  const bodyH = counterY - topThick - bodyBotY;
  const splitX = bodyW * 0.04;
  const leftBayW = splitX + bodyW * 0.5;
  const rightBayW = bodyW * 0.5 - splitX;
  const rWheel = 0.23 * S;
  const wheelX = bodyW * 0.27;
  const wheelZOff = bodyD * 0.5 + 0.062 * S;
  const drawerW = leftBayW - 0.14 * S;
  const drawerH = 0.135 * S;
  const drawerD = bodyD * 0.62;
  const drawerStroke = 0.26 * S;
  const drawerCenterX = -bodyW * 0.5 + leftBayW * 0.5;
  const drawerY = counterY - topThick - 0.095 * S;
  const alcoveH = bodyH - drawerH - 0.075 * S;
  const alcoveY = bodyBotY + alcoveH * 0.5 + 0.025 * S;
  const doorW = drawerW;
  const doorH = alcoveH - 0.024 * S;
  const canopyBaseY = 1.92 * S;
  const canopyPeakY = 2.16 * S;
  const smooth = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, bodyW, bodyD, counterY, topThick, bodyBotY, bodyH,
    splitX, leftBayW, rightBayW, rWheel, wheelX, wheelZOff,
    drawerW, drawerH, drawerD, drawerStroke, drawerCenterX, drawerY,
    alcoveH, alcoveY, doorW, doorH, canopyBaseY, canopyPeakY, smooth
  });

  const matWood = makeMat('mat_cart_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
  const matDarkWood = makeMat('mat_cart_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.02 });
  const matCanopyA = makeMat('mat_cart_canopy_a', 'cloth_accent', { color: pal.canopyA, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
  const matCanopyB = makeMat('mat_cart_canopy_b', 'cloth_accent', { color: pal.canopyB, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matFruitA = makeMat('mat_cart_fruit_a', 'primary_surface', { color: pal.fruitA, roughness: 0.42, metalness: 0.02 });
  const matFruitB = makeMat('mat_cart_fruit_b', 'secondary_trim', { color: pal.fruitB, roughness: 0.48, metalness: 0.02 });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#A9E2F8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_cart_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harvest_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_dark_wood) matByName.mat_cart_dark_wood.color.set(p.darkWood);
    if (matByName.mat_cart_canopy_a) matByName.mat_cart_canopy_a.color.set(p.canopyA);
    if (matByName.mat_cart_canopy_b) matByName.mat_cart_canopy_b.color.set(p.canopyB);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_fruit_a) matByName.mat_cart_fruit_a.color.set(p.fruitA);
    if (matByName.mat_cart_fruit_b) matByName.mat_cart_fruit_b.color.set(p.fruitB);
    if (matByName.mat_cart_glow) {
      matByName.mat_cart_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cart_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_cart_glow, gHex, 1.65);
    }
  });

  // 1. Countertop & Main Cart Chassis
  const counterGeo = makeRoundedBox(L.bodyW + 0.10 * S, L.topThick, L.bodyD + 0.10 * S, 0.018 * S, 2, L.smooth);
  const counterMesh = markNamedPart(makeMesh('cart_countertop', counterGeo, matWood));
  counterMesh.position.set(0, L.counterY - L.topThick * 0.5, 0);
  animGroup.add(counterMesh);
  counterGeo.dispose();

  const counterTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.112 * S, 0.022 * S, L.bodyD + 0.112 * S, 0.008 * S, 1, 2.8));
  const counterTrim = makeMesh('cart_counter_trim', counterTrimGeo, matDarkWood);
  counterTrim.position.set(0, L.counterY - L.topThick + 0.008 * S, 0);
  animGroup.add(counterTrim);
  counterTrimGeo.dispose();

  const rightBayGeo = makeRoundedBox(L.rightBayW, L.bodyH, L.bodyD, 0.014 * S, 2, L.smooth);
  const rightBay = markNamedPart(makeMesh('cart_chassis_wheel_bay', rightBayGeo, matWood));
  rightBay.position.set(L.splitX + L.rightBayW * 0.5, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(rightBay);
  rightBayGeo.dispose();

  const leftTopBandH = L.bodyH - L.alcoveH - 0.025 * S;
  const leftDrawerShellGeo = makeRecessedPanel(L.leftBayW, leftTopBandH, L.bodyD, 0.048 * S, L.bodyD * 0.72, 0.010 * S, { upAxis: '-z' });
  const leftDrawerShell = makeMesh('cart_drawer_housing', leftDrawerShellGeo, matWood);
  leftDrawerShell.position.set(L.drawerCenterX, L.counterY - L.topThick - leftTopBandH * 0.5, 0);
  animGroup.add(leftDrawerShell);
  leftDrawerShellGeo.dispose();

  const leftAlcoveGeo = makeRecessedPanel(L.leftBayW, L.alcoveH + 0.025 * S, L.bodyD, 0.048 * S, L.bodyD * 0.76, 0.010 * S, { upAxis: '-z' });
  const leftAlcove = markNamedPart(makeMesh('cart_storage_alcove', leftAlcoveGeo, matWood));
  leftAlcove.position.set(L.drawerCenterX, L.bodyBotY + (L.alcoveH + 0.025 * S) * 0.5, 0);
  animGroup.add(leftAlcove);
  leftAlcoveGeo.dispose();

  const innerShelfGeo = makeRoundedBox(L.leftBayW - 0.11 * S, 0.022 * S, L.bodyD * 0.62, 0.005 * S, 1, 2.6);
  const innerShelf = makeMesh('cart_alcove_shelf', innerShelfGeo, matDarkWood);
  innerShelf.position.set(L.drawerCenterX, L.alcoveY - 0.01 * S, 0.03 * S);
  animGroup.add(innerShelf);
  innerShelfGeo.dispose();

  const supplySackGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.8, scaleX: 1.15, scaleY: 0.78, scaleZ: 0.95, seed: 11 });
  const supplySack = makeMesh('cart_alcove_sack', supplySackGeo, matCanopyB);
  supplySack.position.set(L.drawerCenterX + 0.04 * S, L.alcoveY + 0.075 * S, 0.04 * S);
  animGroup.add(supplySack);
  supplySackGeo.dispose();

  // Chassis base skirt rails & vertical wainscoting battens
  const bottomRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.024 * S, 0.046 * S, L.bodyD + 0.024 * S, 0.010 * S, 1, 2.8));
  const bottomRail = makeMesh('cart_chassis_base_rail', bottomRailGeo, matDarkWood);
  bottomRail.position.set(0, L.bodyBotY + 0.016 * S, 0);
  animGroup.add(bottomRail);
  bottomRailGeo.dispose();

  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.bodyH + 0.016 * S, 0.052 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cPost = makeMesh(`cart_body_corner_${tag}`, cornerPostGeo, matDarkWood);
      cPost.position.set(sx * (L.bodyW * 0.5 - 0.012 * S), L.bodyBotY + L.bodyH * 0.5, sz * (L.bodyD * 0.5 - 0.012 * S));
      animGroup.add(cPost);
    }
  }
  cornerPostGeo.dispose();

  const slatGeo = makeRoundedBox(0.028 * S, L.bodyH - 0.07 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  for (const [si, sx] of [-0.40, -0.26, -0.12, 0.02, 0.16, 0.30, 0.42].entries()) {
    const slatF = makeMesh(`cart_front_slat_${si + 1}`, slatGeo, matDarkWood);
    slatF.position.set(sx * L.bodyW, L.bodyBotY + L.bodyH * 0.5 + 0.01 * S, L.bodyD * 0.5 + 0.006 * S);
    animGroup.add(slatF);
  }
  slatGeo.dispose();

  // Front Market Signboard Plaque (mounted proud of slats on unobstructed -X front zone)
  const plaqueW = Math.min(0.46 * S, L.leftBayW * 0.72);
  const plaqueH = 0.24 * S;
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.024 * S, 0.008 * S, 2, 2.6));
  const plaqueFrame = markNamedPart(makeMesh('cart_front_sign_plaque', plaqueFrameGeo, matDarkWood));
  mountOnBounds(plaqueFrame, leftAlcove, '+z', -0.010 * S, [0, 0.075 * S, 0], animGroup);
  plaqueFrameGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const rx of [-1, 1]) {
    for (const ry of [-1, 1]) {
      const rv = makeMesh(`cart_plaque_rivet_${rx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(plaqueFrame.position.x + rx * (plaqueW * 0.43), plaqueFrame.position.y + ry * (plaqueH * 0.38), plaqueFrame.position.z + 0.013 * S);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_cart_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRESH MARKET', w * 0.5, h * 0.42, w - 44);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('DAILY HARVEST', w * 0.5, h * 0.72, w - 48);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.06 });
  mountSurfaceDecal('cart_front_sign_face', plaqueFrame, matSignDecal, [plaqueW * 0.88, plaqueH * 0.82], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Articulated Rear Vendor Cash Drawer (prismatic_slide along -Z) & Outward Rear Storage Door
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [L.drawerCenterX, L.drawerY, -L.bodyD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.drawerStroke, 0] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.74, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('cart_cash_drawer_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, L.drawerD * 0.5);
  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, 2.6));
  const drawerFront = makeMesh('cart_cash_drawer_front', drawerFrontGeo, matDarkWood);
  drawerFront.position.set(0, 0, -0.010 * S);
  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const drawerPull = makeMesh('cart_cash_drawer_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, 0, -0.028 * S);
  const coinMoundGeo = makeSmoothBlob(0.055 * S, { wSeg: 10, hSeg: 6, amp: 0.07, freq: 3.0, scaleX: 1.5, scaleY: 0.35, scaleZ: 1.0, seed: 4 });
  const coinMound = makeMesh('cart_cash_coins', coinMoundGeo, matBrass);
  coinMound.position.set(-0.04 * S, -0.015 * S, L.drawerD * 0.36);
  drawerOff.add(drawerBox, drawerFront, drawerPull, coinMound);
  drawerBoxGeo.dispose(); drawerFrontGeo.dispose(); drawerPullGeo.dispose(); coinMoundGeo.dispose();

  const doorHingeX = L.drawerCenterX - L.doorW * 0.5;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_storage_pivot', animGroup, [doorHingeX, L.alcoveY, -L.bodyD * 0.5 - 0.004 * S], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_storage_offset', { rot: [0, openAmount * 1.38, 0] });

  const doorPanelGeo = makeRecessedPanel(L.doorW, L.doorH, 0.024 * S, 0.032 * S, 0.009 * S, 0.005 * S, { upAxis: '-z' });
  const doorPanel = markNamedPart(makeMesh('cart_storage_door_panel', doorPanelGeo, matDarkWood));
  doorPanel.position.set(L.doorW * 0.5, 0, -0.012 * S);
  const doorKnobGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  const doorKnob = makeMesh('cart_storage_door_knob', doorKnobGeo, matBrass);
  doorKnob.position.set(L.doorW - 0.045 * S, 0.015 * S, -0.034 * S);
  const strapHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const hingeTop = makeMesh('cart_door_hinge_top', strapHingeGeo, matIron);
  hingeTop.position.set(0.036 * S, L.doorH * 0.30, -0.024 * S);
  const hingeBot = makeMesh('cart_door_hinge_bot', strapHingeGeo, matIron);
  hingeBot.position.set(0.036 * S, -L.doorH * 0.30, -0.024 * S);
  doorOff.add(doorPanel, doorKnob, hingeTop, hingeBot);
  doorPanelGeo.dispose(); doorKnobGeo.dispose(); strapHingeGeo.dispose();

  // 3. Spoked Wooden Wheels (Z-Axle Roll), Axle Beam, Resting Legs & Push Handles
  const axleBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.075 * S, L.bodyD + 0.04 * S, 0.010 * S, 1, 2.6));
  const axleBlock = makeMesh('cart_axle_block', axleBlockGeo, matDarkWood);
  axleBlock.position.set(L.wheelX, L.rWheel + 0.015 * S, 0);
  animGroup.add(axleBlock);
  axleBlockGeo.dispose();

  makeStrutBetween('cart_iron_axle', [L.wheelX, L.rWheel, -L.wheelZOff - 0.02 * S], [L.wheelX, L.rWheel, L.wheelZOff + 0.02 * S], 0.022 * S, matIron, {
    parent: animGroup, embed: 0.01 * S
  });

  const wheelRimGeo = makeLatheProfile([
    [L.rWheel - 0.016 * S, -0.026 * S],
    [L.rWheel, -0.026 * S],
    [L.rWheel, 0.026 * S],
    [L.rWheel - 0.016 * S, 0.026 * S],
    [L.rWheel - 0.016 * S, -0.026 * S]
  ], 18);
  const wheelFelloeGeo = makeLatheProfile([
    [L.rWheel - 0.052 * S, -0.022 * S],
    [L.rWheel - 0.014 * S, -0.022 * S],
    [L.rWheel - 0.014 * S, 0.022 * S],
    [L.rWheel - 0.052 * S, 0.022 * S],
    [L.rWheel - 0.052 * S, -0.022 * S]
  ], 18);
  const wheelHubGeo = makeLatheProfile([
    [0, -0.040 * S],
    [0.052 * S, -0.036 * S],
    [0.058 * S, 0],
    [0.052 * S, 0.036 * S],
    [0, 0.040 * S]
  ], 12);
  const hubCapGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.028 * S, 0.018 * S],
    [0, 0.024 * S]
  ], 10);

  for (const [wTag, sz] of [['front', 1], ['rear', -1]]) {
    const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${wTag}_pivot`, animGroup, [L.wheelX, L.rWheel, sz * L.wheelZOff], {
      role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const rimMesh = makeMesh(`cart_wheel_rim_${wTag}`, wheelRimGeo, matIron);
    rimMesh.rotation.x = Math.PI * 0.5;
    const felloeMesh = makeMesh(`cart_wheel_felloe_${wTag}`, wheelFelloeGeo, matDarkWood);
    felloeMesh.rotation.x = Math.PI * 0.5;
    const hubMesh = makeMesh(`cart_wheel_hub_${wTag}`, wheelHubGeo, matWood);
    hubMesh.rotation.x = Math.PI * 0.5;
    const capMesh = makeMesh(`cart_wheel_cap_${wTag}`, hubCapGeo, matBrass);
    capMesh.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    capMesh.position.set(0, 0, sz * 0.036 * S);
    wPivot.add(rimMesh, felloeMesh, hubMesh, capMesh);

    for (let sp = 0; sp < 8; sp++) {
      const ang = (sp / 8) * Math.PI * 2;
      const px = Math.cos(ang) * (L.rWheel - 0.042 * S);
      const py = Math.sin(ang) * (L.rWheel - 0.042 * S);
      makeStrutBetween(`cart_wheel_${wTag}_spoke_${sp + 1}`, [0, 0, 0], [px, py, 0], [0.013 * S, 0.010 * S], matWood, {
        parent: wPivot, embedA: 0.01 * S, embedB: 0.014 * S, radialSeg: 6
      });
    }
  }
  wheelRimGeo.dispose(); wheelFelloeGeo.dispose(); wheelHubGeo.dispose(); hubCapGeo.dispose();

  // Resting Legs (-X end) + Stretcher Bar
  const legX = -L.bodyW * 0.40;
  const legGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.026 * S, 0.05 * S],
    [0.034 * S, L.bodyBotY * 0.55], [0.038 * S, L.bodyBotY + 0.03 * S], [0, L.bodyBotY + 0.03 * S]
  ], 10);
  const ferruleGeo = makeLatheProfile([[0, 0], [0.025 * S, 0], [0.028 * S, 0.055 * S], [0, 0.055 * S]], 10);
  for (const [lTag, sz] of [['f', 1], ['b', -1]]) {
    const lz = sz * (L.bodyD * 0.37);
    const leg = markNamedPart(makeMesh(`cart_rest_leg_${lTag}`, legGeo, matDarkWood));
    leg.position.set(legX, 0, lz);
    const fer = makeMesh(`cart_rest_ferrule_${lTag}`, ferruleGeo, matIron);
    fer.position.set(legX, 0, lz);
    animGroup.add(leg, fer);
  }
  legGeo.dispose(); ferruleGeo.dispose();

  makeStrutBetween('cart_leg_stretcher', [legX, 0.11 * S, -L.bodyD * 0.37], [legX, 0.11 * S, L.bodyD * 0.37], 0.018 * S, matDarkWood, {
    parent: animGroup, embed: 0.015 * S
  });

  // Twin Ergonomic Push Handles (-X side)
  const handleY = L.counterY - 0.12 * S;
  const handleEndX = -L.bodyW * 0.5 - 0.36 * S;
  const capEndGeo = new THREE.SphereGeometry(0.023 * S, 8, 6);
  for (const [hTag, sz] of [['f', 1], ['b', -1]]) {
    const hz = sz * (L.bodyD * 0.32);
    const handlePts = [
      [-L.bodyW * 0.5 + 0.03 * S, handleY, hz],
      [-L.bodyW * 0.5 - 0.14 * S, handleY + 0.015 * S, hz],
      [handleEndX, handleY + 0.055 * S, hz]
    ];
    const hGeo = makeTaperedTube(handlePts, [0.022 * S, 0.020 * S, 0.024 * S], 10, 8, { capEnds: true });
    const hMesh = markNamedPart(makeMesh(`cart_push_handle_${hTag}`, hGeo, matDarkWood));
    animGroup.add(hMesh);
    hGeo.dispose();

    const endCap = makeMesh(`cart_handle_cap_${hTag}`, capEndGeo, matBrass);
    endCap.position.set(handleEndX - 0.008 * S, handleY + 0.056 * S, hz);
    animGroup.add(endCap);
  }
  capEndGeo.dispose();

  makeStrutBetween('cart_handle_crossbar', [handleEndX + 0.09 * S, handleY + 0.042 * S, -L.bodyD * 0.32], [handleEndX + 0.09 * S, handleY + 0.042 * S, L.bodyD * 0.32], 0.015 * S, matIron, {
    parent: animGroup, embed: 0.015 * S
  });

  // 4. Countertop Display Goods (Tilted Produce Crates, Fruits, Glass Jar & Mini Price Sign)
  const crateW = 0.36 * S;
  const crateH = 0.12 * S;
  const crateD = 0.32 * S;
  const crateGeo = makeRecessedPanel(crateW, crateH, crateD, 0.022 * S, crateH * 0.72, 0.006 * S, { upAxis: '+y' });
  const fruitGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.6, scaleX: 1.0, scaleY: 0.94, scaleZ: 1.0, seed: 5 });

  for (const [ci, cx, fMat, yawOff] of [[1, -0.18 * L.bodyW, matFruitA, 0.06], [2, 0.18 * L.bodyW, matFruitB, -0.05]]) {
    const crateGrp = markNamedPart(makeMesh(`cart_produce_crate_${ci}`, crateGeo, matWood));
    crateGrp.position.set(cx, L.counterY + crateH * 0.5 - 0.004 * S, 0.04 * S);
    crateGrp.rotation.y = yawOff + (rand() - 0.5) * 0.05;
    animGroup.add(crateGrp);

    for (const [fi, fx, fy, fz] of [
      [1, -0.09, 0.015, -0.05], [2, 0.0, 0.018, -0.06], [3, 0.09, 0.015, -0.04],
      [4, -0.08, 0.016, 0.05], [5, 0.02, 0.020, 0.06], [6, 0.09, 0.015, 0.05],
      [7, -0.04, 0.064, 0.0], [8, 0.05, 0.066, 0.01]
    ]) {
      const fMesh = makeMesh(`cart_fruit_${ci}_${fi}`, fruitGeo, fMat);
      fMesh.position.set(cx + fx * S, L.counterY + crateH * 0.55 + fy * S, 0.04 * S + fz * S);
      animGroup.add(fMesh);
    }
  }
  crateGeo.dispose(); fruitGeo.dispose();

  // Artisan Honey/Spice Glass Jar (Left Counter)
  const jarX = -L.bodyW * 0.40;
  const jarZ = -0.12 * S;
  const jarGlassGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.064 * S, 0.03 * S], [0.064 * S, 0.13 * S],
    [0.046 * S, 0.16 * S], [0.050 * S, 0.18 * S], [0, 0.18 * S]
  ], 12);
  const jarCoreGeo = makeLatheProfile([
    [0, 0.012 * S], [0.050 * S, 0.012 * S], [0.052 * S, 0.115 * S], [0, 0.115 * S]
  ], 10);
  const jarCorkGeo = makeLatheProfile([
    [0, 0.172 * S], [0.042 * S, 0.172 * S], [0.046 * S, 0.212 * S], [0, 0.212 * S]
  ], 10);
  const jarCore = makeMesh('cart_jar_honey', jarCoreGeo, matFruitB);
  jarCore.position.set(jarX, L.counterY - 0.004 * S, jarZ);
  const jarGlass = markNamedPart(makeMesh('cart_jar_glass', jarGlassGeo, matGlass, false));
  jarGlass.position.set(jarX, L.counterY - 0.004 * S, jarZ);
  const jarCork = makeMesh('cart_jar_cork', jarCorkGeo, matDarkWood);
  jarCork.position.set(jarX, L.counterY - 0.004 * S, jarZ);
  animGroup.add(jarCore, jarGlass, jarCork);
  jarGlassGeo.dispose(); jarCoreGeo.dispose(); jarCorkGeo.dispose();

  // Mini Countertop Price Tag Stand (Right Counter)
  const tagX = L.bodyW * 0.40;
  const tagZ = 0.14 * S;
  const tagBoardGeo = makeRoundedBox(0.14 * S, 0.11 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  const tagBoard = makeMesh('cart_price_tag_board', tagBoardGeo, matDarkWood);
  tagBoard.position.set(tagX, L.counterY + 0.065 * S, tagZ);
  tagBoard.rotation.set(-0.22, -0.28, 0);
  animGroup.add(tagBoard);
  tagBoardGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_cart_price_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#26221F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFE082';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('5 GOLD', w * 0.5, h * 0.52, w - 24);
  }, { width: 128, height: 96, roughness: 0.58, metalness: 0.04 });
  mountSurfaceDecal('cart_price_tag_face', tagBoard, matTagDecal, [0.12 * S, 0.09 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 5. Overhead Striped Awning Canopy, Corner Posts & Hanging Brass Lantern (Structure Knob)
  if (hasAwningCanopy) {
    const postH = L.canopyBaseY - L.counterY + 0.03 * S;
    const postGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.024 * S, postH * 0.12],
      [0.022 * S, postH * 0.88], [0.028 * S, postH], [0, postH]
    ], 10);
    const postX = L.bodyW * 0.5 - 0.01 * S;
    const postZ = L.bodyD * 0.5 - 0.01 * S;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const px = sx * postX;
        const pz = sz * postZ;
        const post = markNamedPart(makeMesh(`cart_canopy_post_${tag}`, postGeo, matDarkWood));
        post.position.set(px, L.counterY - 0.015 * S, pz);
        animGroup.add(post);

        makeStrutBetween(`cart_post_brace_${tag}`, [px, L.canopyBaseY - 0.18 * S, pz], [px - sx * 0.16 * S, L.canopyBaseY - 0.01 * S, pz], 0.011 * S, matIron, {
          parent: animGroup, embed: 0.014 * S
        });
      }
    }
    postGeo.dispose();

    // Canopy Header Frame Beams
    const beamFrontBackGeo = makeRoundedBox(L.bodyW + 0.08 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.6);
    for (const [bTag, sz] of [['front', 1], ['rear', -1]]) {
      const bm = makeMesh(`cart_canopy_beam_${bTag}`, beamFrontBackGeo, matDarkWood);
      bm.position.set(0, L.canopyBaseY, sz * postZ);
      animGroup.add(bm);
    }
    beamFrontBackGeo.dispose();

    const beamSideGeo = makeRoundedBox(0.042 * S, 0.042 * S, L.bodyD + 0.08 * S, 0.008 * S, 1, 2.6);
    for (const [bTag, sx] of [['l', 1], ['r', -1]]) {
      const bm = makeMesh(`cart_canopy_beam_side_${bTag}`, beamSideGeo, matDarkWood);
      bm.position.set(sx * postX, L.canopyBaseY, 0);
      animGroup.add(bm);
    }
    beamSideGeo.dispose();

    // Sloped Striped Fabric Awning Roof (Front & Rear Pitches + Ridge Cap + Scalloped Valance)
    const canopyW = L.bodyW + 0.22 * S;
    const canopyHalfD = L.bodyD * 0.5 + 0.16 * S;
    const pitchRise = L.canopyPeakY - L.canopyBaseY;
    const slopeLen = Math.hypot(canopyHalfD, pitchRise) + 0.02 * S;
    const slopeAng = Math.atan2(pitchRise, canopyHalfD);
    const stripeCount = 7;
    const stripeW = canopyW / stripeCount;
    const stripeGeo = makeRoundedBox(stripeW - 0.004 * S, 0.026 * S, slopeLen, 0.008 * S, 1, 2.4);
    const scallopGeo = makeRoundedBox(stripeW - 0.006 * S, 0.11 * S, 0.022 * S, 0.010 * S, 2, 2.2);

    for (let i = 0; i < stripeCount; i++) {
      const sx = -canopyW * 0.5 + (i + 0.5) * stripeW;
      const sMat = i % 2 === 0 ? matCanopyA : matCanopyB;

      const panelF = makeMesh(`cart_awning_front_${i + 1}`, stripeGeo, sMat);
      panelF.position.set(sx, L.canopyBaseY + pitchRise * 0.5 + 0.014 * S, canopyHalfD * 0.5);
      panelF.rotation.x = slopeAng;
      animGroup.add(panelF);

      const panelB = makeMesh(`cart_awning_rear_${i + 1}`, stripeGeo, sMat);
      panelB.position.set(sx, L.canopyBaseY + pitchRise * 0.5 + 0.014 * S, -canopyHalfD * 0.5);
      panelB.rotation.x = -slopeAng;
      animGroup.add(panelB);

      const valF = makeMesh(`cart_valance_front_${i + 1}`, scallopGeo, sMat);
      valF.position.set(sx, L.canopyBaseY - 0.044 * S, canopyHalfD + 0.004 * S);
      animGroup.add(valF);

      const valB = makeMesh(`cart_valance_rear_${i + 1}`, scallopGeo, sMat);
      valB.position.set(sx, L.canopyBaseY - 0.044 * S, -canopyHalfD - 0.004 * S);
      animGroup.add(valB);
    }
    stripeGeo.dispose(); scallopGeo.dispose();

    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(canopyW + 0.02 * S, 0.042 * S, 0.068 * S, 0.014 * S, 2, 2.4));
    const ridgeCap = markNamedPart(makeMesh('cart_awning_ridge', ridgeGeo, matDarkWood));
    ridgeCap.position.set(0, L.canopyPeakY + 0.018 * S, 0);
    animGroup.add(ridgeCap);
    ridgeGeo.dispose();

    // Side gable cloth triangles (cleanly enclosing left/right awning ends)
    const gableGeo = makeRoundedBox(0.024 * S, pitchRise * 0.82, L.bodyD * 0.88, 0.008 * S, 1, 2.4);
    for (const [gTag, sx] of [['l', 1], ['r', -1]]) {
      const gable = makeMesh(`cart_awning_gable_${gTag}`, gableGeo, matCanopyB);
      gable.position.set(sx * (postX + 0.012 * S), L.canopyBaseY + pitchRise * 0.44, 0);
      animGroup.add(gable);
    }
    gableGeo.dispose();

    // Hero Asymmetric Accent: Curved Iron Crook & Hanging Brass Lantern (+X, +Z corner)
    const lanX = postX + 0.14 * S;
    const lanZ = postZ + 0.12 * S;
    const lanTopY = L.canopyBaseY - 0.08 * S;
    const crookPts = [
      [postX - 0.01 * S, L.canopyBaseY - 0.22 * S, postZ],
      [postX + 0.06 * S, L.canopyBaseY - 0.06 * S, postZ + 0.06 * S],
      [lanX, lanTopY + 0.03 * S, lanZ],
      [lanX, lanTopY, lanZ]
    ];
    const crookGeo = makeTaperedTube(crookPts, 0.011 * S, 10, 6, { capEnds: true });
    const crookMesh = markNamedPart(makeMesh('cart_lantern_crook', crookGeo, matIron));
    animGroup.add(crookMesh);
    crookGeo.dispose();

    const lanHoodGeo = makeLatheProfile([
      [0, 0.08 * S], [0.022 * S, 0.072 * S], [0.086 * S, 0.012 * S], [0.092 * S, 0], [0, 0]
    ], 10);
    const lanHood = markNamedPart(makeMesh('cart_lantern_hood', lanHoodGeo, matBrass));
    lanHood.position.set(lanX, lanTopY - 0.08 * S, lanZ);
    const lanGlassGeo = makeLatheProfile([
      [0, 0], [0.054 * S, 0], [0.066 * S, 0.13 * S], [0, 0.13 * S]
    ], 10);
    const lanGlass = makeMesh('cart_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanTopY - 0.21 * S, lanZ);
    const lanBaseGeo = makeLatheProfile([
      [0, -0.024 * S], [0.048 * S, -0.020 * S], [0.064 * S, 0.012 * S], [0, 0.012 * S]
    ], 10);
    const lanBase = makeMesh('cart_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanX, lanTopY - 0.21 * S, lanZ);
    const lanFlame = markNamedPart(makeMesh('cart_lantern_flame', new THREE.OctahedronGeometry(0.032 * S, 1), matGlow, false));
    lanFlame.position.set(lanX, lanTopY - 0.145 * S, lanZ);
    lanFlame.scale.set(0.85, 1.35, 0.85);
    animGroup.add(lanHood, lanGlass, lanBase, lanFlame);
    lanHoodGeo.dispose(); lanGlassGeo.dispose(); lanBaseGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.counterY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.01 * S, L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.24, L.counterY, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([counterMesh, rightBay, leftAlcove], {
    name: 'col_cart_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasAwningCanopy) {
    addAutoCollider(animGroup, {
      name: 'col_cart_overall',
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