// Asset: compact_mini_fridge | Pack: interior | OpenPoly3D V1.0 Recipe
// Retro-modern vinyl-chibi mini fridge with hollow recessed interior, articulated door,
// sliding crisper drawer, chilled beverage assortment, and detailed rear condenser assembly.

export const meta = {
  id: 'compact_mini_fridge',
  name: 'Compact Mini Fridge',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'storage_appliance', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['fridge', 'appliance', 'interior', 'kitchen', 'dorm', 'retro', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of mini fridge for placing mugs, plants, or small countertop appliances',
    interior_socket: 'Main lower interior glass shelf bay for chilled drinks or food pickups',
    slot_1: 'Upper interior glass shelf slot for cans or snack containers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_retro',
      options: ['mint_retro', 'cherry_gloss', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fridgeHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.84,
      min: 0.68,
      max: 1.04,
      step: 0.06
    },
    hasInteriorDrinks: {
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
      label: 'Mint Retro Mini Fridge',
      values: { colorway: 'mint_retro', accentColor: '', fridgeHeight: 0.84, hasInteriorDrinks: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Dorm Fridge',
      values: { colorway: 'matte_obsidian', accentColor: '', fridgeHeight: 0.68, hasInteriorDrinks: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Cherry Stocked Open',
      values: { colorway: 'cherry_gloss', accentColor: '', fridgeHeight: 1.04, hasInteriorDrinks: true, openAmount: 0.75, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Midnight Chill Glow',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', fridgeHeight: 0.90, hasInteriorDrinks: true, openAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Empty Cherry Fridge',
      values: { colorway: 'cherry_gloss', accentColor: '#FF9E2C', fridgeHeight: 0.96, hasInteriorDrinks: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_toaster_oven',
    'countertop_espresso_maker',
    'kitchen_bar_stool',
    'ceramic_coffee_mug_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_retro', 'cherry_gloss', 'matte_obsidian'], 'mint_retro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fridgeHeight = clamp(options.fridgeHeight, 0.68, 1.04, 0.84);
  const hasInteriorDrinks = options.hasInteriorDrinks !== undefined ? Boolean(options.hasInteriorDrinks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, fridgeHeight, hasInteriorDrinks, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    mint_retro:     { body: '#8AD3C4', chrome: '#CFD9E2', liner: '#EEF4F8', dark: '#2E343D', glow: '#9CEBFF', badgeBg: '#274540' },
    cherry_gloss:   { body: '#C93B4B', chrome: '#D6DFE8', liner: '#F2F5F8', dark: '#2B2F36', glow: '#FFF0C2', badgeBg: '#4A1820' },
    matte_obsidian: { body: '#363C46', chrome: '#D4B475', liner: '#E6EDF2', dark: '#1F2329', glow: '#00E5FF', badgeBg: '#1C2026' }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_retro;
  const glowHex = resolveHex(accentColor, pal.glow);

  const w = 0.54 * S;
  const h = fridgeHeight * S;
  const d = 0.52 * S;
  const footH = 0.042 * S;
  const wallT = 0.044 * S;
  const innerW = w - wallT * 2;
  const innerH = h - wallT * 2;
  const innerD = d - 0.080 * S;
  const doorD = 0.068 * S;
  const doorHingeX = -w * 0.5;
  const doorHingeY = footH + h * 0.5;
  const doorHingeZ = d * 0.5 + 0.006 * S;
  const cavityBackZ = d * 0.5 - innerD;
  const freezerH = Math.max(0.11 * S, innerH * 0.21);
  const crisperH = Math.max(0.11 * S, innerH * 0.21);
  const crisperD = 0.27 * S;
  const crisperStroke = 0.22 * S;
  const shelfD = 0.285 * S;

  const L = strictLayout({
    S, w, h, d, footH, wallT, innerW, innerH, innerD, doorD,
    doorHingeX, doorHingeY, doorHingeZ, cavityBackZ,
    freezerH, crisperH, crisperD, crisperStroke, shelfD
  });

  const bodyRough = colorway === 'matte_obsidian' ? 0.44 : 0.28;
  const matBody = makeMat('mat_fridge_body', 'primary_surface', {
    color: pal.body, roughness: bodyRough, metalness: 0.06,
    clearcoat: colorway === 'matte_obsidian' ? 0.12 : 0.55, clearcoatRoughness: 0.18
  });
  const matLiner = makeMat('mat_fridge_liner', 'secondary_trim', {
    color: pal.liner, roughness: 0.50, metalness: 0.02
  });
  const matChrome = makeMat('mat_fridge_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDark = makeMat('mat_fridge_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matCopper = makeMat('mat_fridge_copper', 'metal_hardware', {
    color: '#C88446', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_fridge_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matLight = makeMat('mat_fridge_light', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matCanRed = makeMat('mat_drink_can_red', 'cloth_accent', {
    color: '#D93B4A', roughness: 0.26, metalness: 0.46, hdrMetalness: 0.78
  });
  const matCanBlue = makeMat('mat_drink_can_blue', 'cloth_accent', {
    color: '#2F78D8', roughness: 0.30, metalness: 0.38, hdrMetalness: 0.72
  });
  const matBottleAmber = makeMat('mat_drink_amber', 'wood_natural', {
    color: '#E5922C', roughness: 0.18, metalness: 0.14
  });
  const matFruitGreen = makeMat('mat_crisper_fruit', 'organic_skin', {
    color: '#6BBF4E', roughness: 0.44, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_retro;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fridge_body) {
      matByName.mat_fridge_body.color.set(p.body);
      setBasePbr(matByName.mat_fridge_body, { roughness: applied.colorway === 'matte_obsidian' ? 0.44 : 0.28 });
    }
    if (matByName.mat_fridge_chrome) matByName.mat_fridge_chrome.color.set(p.chrome);
    if (matByName.mat_fridge_liner) matByName.mat_fridge_liner.color.set(p.liner);
    if (matByName.mat_fridge_dark) matByName.mat_fridge_dark.color.set(p.dark);
    if (matByName.mat_fridge_light) {
      matByName.mat_fridge_light.color.set(gHex);
      setDayEmissive(matByName.mat_fridge_light, gHex, 0.16);
      setNightEmissive(matByName.mat_fridge_light, gHex, 1.45);
    }
  });

  // 1. Primary Insulated Cabinet Shell (true hollow +Z cavity)
  const smoothK = roleProfile.smoothness || 2.35;
  const cabinetGeo = makeRecessedPanel(L.w, L.h, L.d, L.wallT, L.innerD, 0.018 * S, { upAxis: '+z' });
  const cabinetMesh = markNamedPart(makeMesh('fridge_cabinet', cabinetGeo, matBody));
  cabinetMesh.position.set(0, L.footH + L.h * 0.5, 0);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  // Top decorative cap rim (inset slightly so zero coplanar overlap with cabinet sides)
  const topCapGeo = makeRoundedBox(L.w - 0.028 * S, 0.016 * S, L.d - 0.028 * S, 0.008 * S, 2, smoothK);
  const topCap = markNamedPart(makeMesh('fridge_top_cap', topCapGeo, matBody));
  topCap.position.set(0, L.footH + L.h + 0.005 * S, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  // 4 Rubber Leveling Feet
  const rFoot = 0.028 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 0.94, L.footH * 0.45],
    [rFoot * 0.72, L.footH * 0.68], [rFoot * 0.80, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`fridge_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.w * 0.5 - 0.068 * S), 0, sz * (L.d * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Interior ABS Liner, Freezer Box, LED Light, Shelves & Thermostat
  const linerBackGeo = makeRoundedBox(L.innerW - 0.008 * S, L.innerH - 0.008 * S, 0.010 * S, 0.004 * S, 1, 2.5);
  const linerBack = markNamedPart(makeMesh('fridge_liner_back', linerBackGeo, matLiner));
  linerBack.position.set(0, L.footH + L.h * 0.5, L.cavityBackZ + 0.009 * S);
  animGroup.add(linerBack);
  linerBackGeo.dispose();

  const innerFloorY = L.footH + L.wallT;
  const innerCeilY = L.footH + L.h - L.wallT;
  const freezerY = innerCeilY - L.freezerH * 0.5 - 0.004 * S;
  const freezerGeo = makeRecessedPanel(L.innerW - 0.010 * S, L.freezerH, L.shelfD, 0.014 * S, L.shelfD - 0.022 * S, 0.005 * S, { upAxis: '+z' });
  const freezerMesh = markNamedPart(makeMesh('fridge_freezer_box', freezerGeo, matLiner));
  freezerMesh.position.set(0, freezerY, L.cavityBackZ + 0.018 * S + L.shelfD * 0.5);
  animGroup.add(freezerMesh);
  freezerGeo.dispose();

  const freezerFlapGeo = makeRoundedBox(L.innerW - 0.028 * S, L.freezerH - 0.020 * S, 0.010 * S, 0.004 * S, 1, 2.6);
  const freezerFlap = makeMesh('fridge_freezer_flap', freezerFlapGeo, matGlass, false);
  freezerFlap.position.set(0, freezerY, L.cavityBackZ + 0.018 * S + L.shelfD + 0.006 * S);
  animGroup.add(freezerFlap);
  freezerFlapGeo.dispose();

  // Interior LED Light Bar + Thermostat Dial
  const lightHousingGeo = makeRoundedBox(L.innerW * 0.42, 0.016 * S, 0.036 * S, 0.005 * S, 1, 2.4);
  const lightHousing = makeMesh('fridge_led_housing', lightHousingGeo, matLiner);
  lightHousing.position.set(0, freezerY - L.freezerH * 0.5 - 0.008 * S, L.cavityBackZ + 0.08 * S);
  const lightLensGeo = makeRoundedBox(L.innerW * 0.34, 0.008 * S, 0.024 * S, 0.003 * S, 1, 2.4);
  const lightLens = markNamedPart(makeMesh('fridge_interior_led', lightLensGeo, matLight, false));
  lightLens.position.set(0, freezerY - L.freezerH * 0.5 - 0.015 * S, L.cavityBackZ + 0.08 * S);
  animGroup.add(lightHousing, lightLens);
  lightHousingGeo.dispose(); lightLensGeo.dispose();

  const dialGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.014 * S], [0.014 * S, 0.018 * S], [0, 0.018 * S]], 12);
  const dialMesh = makeMesh('fridge_thermostat_dial', dialGeo, matChrome);
  dialMesh.rotation.z = Math.PI * 0.5;
  dialMesh.position.set(L.innerW * 0.5 - 0.004 * S, freezerY - L.freezerH * 0.5 - 0.038 * S, L.cavityBackZ + 0.14 * S);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  // 2 Tempered Glass Shelves with Chrome Front Trim Rails
  const usableMidH = (freezerY - L.freezerH * 0.5) - (innerFloorY + L.crisperH + 0.016 * S);
  const shelf1Y = innerFloorY + L.crisperH + 0.018 * S;
  const shelf2Y = shelf1Y + usableMidH * 0.50;
  const shelfGlassGeo = makeRoundedBox(L.innerW - 0.014 * S, 0.009 * S, L.shelfD, 0.003 * S, 1, 2.5);
  const shelfTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.012 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const shelfZ = L.cavityBackZ + 0.018 * S + L.shelfD * 0.5;

  for (const [idx, sy] of [[1, shelf1Y], [2, shelf2Y]]) {
    const sGlass = markNamedPart(makeMesh(`fridge_shelf_glass_${idx}`, shelfGlassGeo, matGlass, false));
    sGlass.position.set(0, sy, shelfZ);
    const sTrim = makeMesh(`fridge_shelf_trim_${idx}`, shelfTrimGeo, matChrome);
    sTrim.position.set(0, sy, shelfZ + L.shelfD * 0.5 + 0.003 * S);
    animGroup.add(sGlass, sTrim);
  }
  shelfGlassGeo.dispose(); shelfTrimGeo.dispose();

  // 3. Articulated Sliding Crisper Drawer (prismatic_slide)
  const drawerOpenRatio = openAmount > 0.45 ? (openAmount - 0.45) / 0.55 : 0.0;
  const crisperY = innerFloorY + L.crisperH * 0.5 + 0.005 * S;
  const crisperFrontZ = L.cavityBackZ + 0.018 * S + L.crisperD;
  const crisperPivot = markNamedPart(mountPivotAtLocal('drawer_crisper_pivot', animGroup, [0, crisperY, crisperFrontZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.crisperStroke] },
    defaultOpenRatio: drawerOpenRatio
  }));
  const crisperOff = makeOffsetGroup(crisperPivot, 'drawer_crisper_offset', {
    pos: [0, 0, drawerOpenRatio * L.crisperStroke * 0.65]
  });

  const crisperBinGeo = makeRecessedPanel(L.innerW - 0.020 * S, L.crisperH, L.crisperD, 0.012 * S, L.crisperH * 0.82, 0.005 * S, { upAxis: '+y' });
  const crisperBin = markNamedPart(makeMesh('fridge_crisper_bin', crisperBinGeo, matLiner));
  crisperBin.position.set(0, 0, -L.crisperD * 0.5);
  const crisperLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.36, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const crisperLip = makeMesh('fridge_crisper_pull', crisperLipGeo, matChrome);
  crisperLip.position.set(0, L.crisperH * 0.34, 0.006 * S);
  crisperOff.add(crisperBin, crisperLip);
  crisperBinGeo.dispose(); crisperLipGeo.dispose();

  // 4. Optional Chilled Beverages & Crisper Produce (structure knob)
  if (hasInteriorDrinks) {
    const rCan = 0.032 * S;
    const canH = 0.112 * S;
    const canGeo = makeLatheProfile([
      [0, 0], [rCan * 0.82, 0], [rCan, 0.010 * S],
      [rCan, canH - 0.014 * S], [rCan * 0.84, canH], [0, canH]
    ], 12);
    const canCapGeo = makeLatheProfile([[0, 0], [rCan * 0.80, 0], [rCan * 0.80, 0.006 * S], [0, 0.006 * S]], 10);

    const canSpots = [
      [-L.innerW * 0.28, shelf2Y + 0.004 * S, shelfZ - 0.03 * S, matCanRed],
      [-L.innerW * 0.10, shelf2Y + 0.004 * S, shelfZ + 0.02 * S, matCanBlue],
      [L.innerW * 0.08, shelf2Y + 0.004 * S, shelfZ - 0.02 * S, matCanRed]
    ];
    for (const [ci, [cx, cy, cz, cMat]] of canSpots.entries()) {
      const can = makeMesh(`fridge_soda_can_${ci + 1}`, canGeo, cMat);
      can.position.set(cx, cy, cz);
      const cap = makeMesh(`fridge_soda_cap_${ci + 1}`, canCapGeo, matChrome);
      cap.position.set(cx, cy + canH - 0.002 * S, cz);
      animGroup.add(can, cap);
    }
    canGeo.dispose(); canCapGeo.dispose();

    // Milk/Juice Gable Carton on Upper Shelf
    const cartonH = 0.138 * S;
    const cartonW = 0.068 * S;
    const cartonGeo = makeBeveledExtrude(
      [[-cartonW * 0.5, 0], [cartonW * 0.5, 0], [cartonW * 0.5, cartonH * 0.78], [0, cartonH], [-cartonW * 0.5, cartonH * 0.78]],
      cartonW, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    );
    const carton = markNamedPart(makeMesh('fridge_milk_carton', cartonGeo, matLiner));
    carton.position.set(L.innerW * 0.28, shelf2Y + 0.004 * S, shelfZ);
    carton.rotation.y = -0.18;
    animGroup.add(carton);
    cartonGeo.dispose();

    // 2 Chilled Craft Bottles on Lower Shelf
    const rBottle = 0.033 * S;
    const bottleH = Math.min(0.185 * S, usableMidH * 0.44);
    const bottleGeo = makeLatheProfile([
      [0, 0], [rBottle, 0], [rBottle, bottleH * 0.56],
      [rBottle * 0.42, bottleH * 0.76], [rBottle * 0.36, bottleH * 0.94],
      [rBottle * 0.42, bottleH], [0, bottleH]
    ], 12);
    for (const [bi, [bx, bz, bMat]] of [[-L.innerW * 0.24, shelfZ + 0.01 * S, matBottleAmber], [L.innerW * 0.20, shelfZ - 0.02 * S, matCanBlue]].entries()) {
      const bottle = makeMesh(`fridge_bottle_${bi + 1}`, bottleGeo, bMat);
      bottle.position.set(bx, shelf1Y + 0.004 * S, bz);
      animGroup.add(bottle);
    }
    bottleGeo.dispose();

    // Crisper Produce inside Sliding Drawer
    const rFruit = 0.032 * S;
    const fruitGeo = makeSmoothBlob(rFruit, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.8, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.0, seed: 11 });
    for (const [fi, [fx, fz]] of [[-0.07 * S, -L.crisperD * 0.48], [0.06 * S, -L.crisperD * 0.56]].entries()) {
      const fruit = makeMesh(`fridge_crisper_apple_${fi + 1}`, fruitGeo, matFruitGreen);
      fruit.position.set(fx, -L.crisperH * 0.14, fz);
      crisperOff.add(fruit);
    }
    fruitGeo.dispose();
  }

  // 5. Hinged Retro Rounded Front Door (door_l_pivot at -X edge, swings outward via -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorHingeY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', {
    rot: [0, -openAmount * 1.80, 0]
  });

  const doorShellGeo = makeRoundedBox(L.w, L.h, L.doorD, 0.028 * S, 2, 2.35);
  const doorShell = markNamedPart(makeMesh('fridge_door_shell', doorShellGeo, matBody));
  doorShell.position.set(L.w * 0.5, 0, L.doorD * 0.5);
  doorOffset.add(doorShell);
  doorShellGeo.dispose();

  // Magnetic Rubber Door Gasket (inset on back of door, zero Z-fighting)
  const gasketW = L.w - 0.044 * S;
  const gasketH = L.h - 0.044 * S;
  const gasketGeo = makeRecessedPanel(gasketW, gasketH, 0.012 * S, 0.016 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' });
  const gasketMesh = makeMesh('fridge_door_gasket', gasketGeo, matDark);
  gasketMesh.position.set(L.w * 0.5, 0, -0.004 * S);
  doorOffset.add(gasketMesh);
  gasketGeo.dispose();

  // Inner Door Storage Rack (strictly inset from hinge edge so zero sweep clip)
  const rackW = L.innerW - 0.064 * S;
  const rackX = L.w * 0.5 + 0.010 * S;
  const rackBaseGeo = makeRoundedBox(rackW, 0.014 * S, 0.052 * S, 0.004 * S, 1, 2.5);
  const rackRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(rackW, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  for (const [ri, ry] of [[1, -L.h * 0.24], [2, L.h * 0.06]]) {
    const rackBase = makeMesh(`fridge_door_rack_base_${ri}`, rackBaseGeo, matLiner);
    rackBase.position.set(rackX, ry, -0.028 * S);
    const rackRail = makeMesh(`fridge_door_rack_rail_${ri}`, rackRailGeo, matChrome);
    rackRail.position.set(rackX, ry + 0.036 * S, -0.050 * S);
    doorOffset.add(rackBase, rackRail);
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `fridge_door_rack_post_${ri}_${sx > 0 ? 'l' : 'r'}`,
        [rackX + sx * (rackW * 0.5 - 0.008 * S), ry, -0.048 * S],
        [rackX + sx * (rackW * 0.5 - 0.008 * S), ry + 0.038 * S, -0.048 * S],
        0.005 * S, matChrome, { parent: doorOffset, embed: 0.004 * S }
      );
    }
  }
  rackBaseGeo.dispose(); rackRailGeo.dispose();

  // Retro Sculpted Chrome Pull Handle (mounted on +X opening edge of door front)
  const handleX = L.w - 0.062 * S;
  const handleTopY = L.h * 0.26;
  const handleBotY = L.h * 0.02;
  const handlePts = [
    [handleX, handleBotY, L.doorD - 0.006 * S],
    [handleX, handleBotY + 0.012 * S, L.doorD + 0.036 * S],
    [handleX, (handleTopY + handleBotY) * 0.5, L.doorD + 0.044 * S],
    [handleX, handleTopY - 0.012 * S, L.doorD + 0.036 * S],
    [handleX, handleTopY, L.doorD - 0.006 * S]
  ];
  const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, [0.011 * S, 0.014 * S, 0.016 * S, 0.014 * S, 0.011 * S], 18, 10, {
    profile: 'd_trim', normalHint: [0, 0, 1]
  }));
  const handleMesh = markNamedPart(makeMesh('fridge_door_handle', handleGeo, matChrome));
  doorOffset.add(handleMesh);
  handleGeo.dispose();

  const escGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.038 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  for (const [ei, ey] of [[1, handleBotY], [2, handleTopY]]) {
    const esc = makeMesh(`fridge_handle_mount_${ei}`, escGeo, matChrome);
    esc.position.set(handleX, ey, L.doorD + 0.002 * S);
    doorOffset.add(esc);
  }
  escGeo.dispose();

  // Twin External Chrome Hinge Knuckles bridging Cabinet to Door
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.042 * S, 0.034 * S, 0.006 * S, 1, 2.8));
  for (const [hi, hy] of [[1, L.h * 0.36], [2, -L.h * 0.36]]) {
    const kCab = makeMesh(`fridge_hinge_cab_${hi}`, knuckleGeo, matChrome);
    kCab.position.set(L.doorHingeX + 0.006 * S, L.doorHingeY + hy, L.doorHingeZ - 0.012 * S);
    animGroup.add(kCab);
    const kDoor = makeMesh(`fridge_hinge_door_${hi}`, knuckleGeo, matChrome);
    kDoor.position.set(0.008 * S, hy, 0.010 * S);
    doorOffset.add(kDoor);
  }
  knuckleGeo.dispose();

  // Front Retro Chrome Brand Emblem Plaque + Status LED Pip
  const badgeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.052 * S, 0.012 * S, 0.006 * S, 1, 2.8));
  const badgeFrame = markNamedPart(makeMesh('fridge_brand_plaque', badgeFrameGeo, matChrome));
  badgeFrame.position.set(L.w * 0.5, L.h * 0.32, L.doorD + 0.004 * S);
  doorOffset.add(badgeFrame);
  badgeFrameGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_fridge_brand_decal', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.strokeStyle = '#E6EEF5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, cw - 16, ch - 16);
    ctx2d.fillStyle = '#F5FAFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FROSTLINE', cw * 0.5, ch * 0.52, cw - 36);
  }, { width: 256, height: 96, roughness: 0.26, metalness: 0.30, transparent: false });
  mountSurfaceDecal('fridge_brand_decal', badgeFrame, matBrandDecal, [0.155 * S, 0.036 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: doorOffset
  });

  const statusLed = makeMesh('fridge_status_led', makeRoundedBox(0.022 * S, 0.009 * S, 0.008 * S, 0.003 * S, 1, 2.4), matLight, false);
  statusLed.position.set(L.w * 0.5, L.h * 0.32 - 0.036 * S, L.doorD + 0.002 * S);
  doorOffset.add(statusLed);

  // 6. Back 3/4 Polish (-Z Rear Condenser Grille, Compressor Bay, Copper Coil & Spec Label)
  const rearZ = -L.d * 0.5;
  const bayH = 0.20 * S;
  const bayGeo = makeRecessedPanel(L.w * 0.78, bayH, 0.048 * S, 0.018 * S, 0.036 * S, 0.006 * S, { upAxis: '-z' });
  const bayMesh = markNamedPart(makeMesh('fridge_rear_compressor_bay', bayGeo, matDark));
  bayMesh.position.set(0, L.footH + bayH * 0.5 + 0.018 * S, rearZ - 0.014 * S);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const compGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.062 * S, 0.02 * S],
    [0.062 * S, 0.11 * S], [0.048 * S, 0.13 * S], [0, 0.13 * S]
  ], 12);
  const compressor = markNamedPart(makeMesh('fridge_rear_compressor', compGeo, matDark));
  compressor.position.set(-L.w * 0.16, L.footH + 0.032 * S, rearZ - 0.016 * S);
  animGroup.add(compressor);
  compGeo.dispose();

  const rCoil = 0.007 * S;
  const coilPts = [
    [-L.w * 0.12, L.footH + 0.12 * S, rearZ - 0.016 * S],
    [0.02 * S, L.footH + 0.14 * S, rearZ - 0.028 * S],
    [0.10 * S, L.footH + 0.10 * S, rearZ - 0.028 * S],
    [0.14 * S, L.footH + 0.22 * S, rearZ - 0.020 * S]
  ];
  const coilMesh = makeMesh('fridge_rear_copper_coil', makeTaperedTube(coilPts, rCoil, 16, 8), matCopper);
  animGroup.add(coilMesh);

  // Rear Condenser Grille Bars (upper back)
  const grilleBotY = L.footH + bayH + 0.055 * S;
  const grilleTopY = L.footH + L.h - 0.065 * S;
  const grilleHalfW = L.w * 0.34;
  for (let i = 0; i < 6; i++) {
    const gx = -grilleHalfW + (i / 5) * (grilleHalfW * 2);
    makeStrutBetween(
      `fridge_condenser_fin_${i + 1}`,
      [gx, grilleBotY, rearZ - 0.018 * S],
      [gx, grilleTopY, rearZ - 0.018 * S],
      0.005 * S, matDark, { parent: animGroup, embed: 0.004 * S }
    );
  }
  for (const [bi, by] of [[1, grilleBotY + 0.02 * S], [2, grilleTopY - 0.02 * S]]) {
    makeStrutBetween(
      `fridge_condenser_bar_${bi}`,
      [-grilleHalfW - 0.012 * S, by, rearZ - 0.014 * S],
      [grilleHalfW + 0.012 * S, by, rearZ - 0.014 * S],
      0.007 * S, matDark, { parent: animGroup, embed: 0.006 * S }
    );
  }

  const matRearSpecDecal = makeCanvasDecal('mat_fridge_rear_spec', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, cw - 16, ch - 16);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL CF-84', cw * 0.5, ch * 0.38, cw - 32);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('230V ~ 50Hz · R600a', cw * 0.5, ch * 0.72, cw - 32);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.05, transparent: false });
  mountSurfaceDecal('fridge_rear_spec_plate', cabinetMesh, matRearSpecDecal, [0.16 * S, 0.08 * S], {
    face: '-z',
    offsetUV: [L.w * 0.22, -L.h * 0.34],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Standard Sockets & Physics Collider
  addSocket('top_stack', animGroup, [0, L.footH + L.h + 0.013 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, shelf1Y + 0.008 * S, shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, shelf2Y + 0.008 * S, shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_fridge_body',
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