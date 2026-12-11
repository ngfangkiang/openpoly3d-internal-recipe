// Asset: compact_mini_fridge | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Retro-Modern Vinyl Chibi Mini Fridge
// Features: True hollow recessed cavity, articulated front door + racks, sliding crisper, condenser back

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
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_door', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['fridge', 'appliance', 'kitchen', 'dorm', 'interior', 'furniture', 'retro', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top surface center for placing a kettle, coffee mug, plant, or small appliance',
    top_stack: 'Top stacking anchor matching container placement contracts',
    interior_socket: 'Main interior shelf cavity for beverages, snacks, or pickup items',
    slot_1: 'Upper glass shelf slot for cans or jars',
    slot_2: 'Lower glass shelf slot for bottles or meal containers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_mint',
      options: ['retro_mint', 'cream_vanilla', 'cherry_red', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fridgeHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.82,
      min: 0.68,
      max: 0.96,
      step: 0.04
    },
    hasInteriorStock: {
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Retro Mint Mini Fridge',
      values: { colorway: 'retro_mint', accentColor: '', fridgeHeight: 0.82, hasInteriorStock: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Dorm Fridge',
      values: { colorway: 'cream_vanilla', accentColor: '', fridgeHeight: 0.68, hasInteriorStock: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Cherry Open Fridge',
      values: { colorway: 'cherry_red', accentColor: '', fridgeHeight: 0.96, hasInteriorStock: true, openAmount: 0.65, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Midnight Obsidian Chill',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', fridgeHeight: 0.86, hasInteriorStock: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vanilla Countertop Chiller',
      values: { colorway: 'cream_vanilla', accentColor: '#FF9E2C', fridgeHeight: 0.78, hasInteriorStock: false, openAmount: 0.40, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_electric_kettle',
    'dorm_microwave_oven',
    'kitchen_counter_cabinet',
    'beverage_can_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_mint', 'cream_vanilla', 'cherry_red', 'matte_obsidian'], 'retro_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fridgeHeight = clamp(options.fridgeHeight, 0.68, 0.96, 0.82);
  const hasInteriorStock = options.hasInteriorStock !== undefined ? Boolean(options.hasInteriorStock) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, fridgeHeight, hasInteriorStock, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    retro_mint:     { body: '#7EC8B8', trim: '#D6DEE6', liner: '#EEF4F8', dark: '#2E343D', rubber: '#333840', led: '#A8F0FF', drinkA: '#E04850', drinkB: '#2F7CE0', drinkC: '#F4A636' },
    cream_vanilla:  { body: '#F2E7D3', trim: '#D4A24C', liner: '#F7F9FB', dark: '#3A3530', rubber: '#3D3834', led: '#FFF2C2', drinkA: '#D9434F', drinkB: '#3B8C5A', drinkC: '#E88A3E' },
    cherry_red:     { body: '#C93B4B', trim: '#DCE4EC', liner: '#F2F6FA', dark: '#2B2F36', rubber: '#2F333A', led: '#B8F3FF', drinkA: '#2F6FD6', drinkB: '#F2B83B', drinkC: '#48A868' },
    matte_obsidian: { body: '#2F3540', trim: '#B8C4D0', liner: '#DCE5EE', dark: '#1D2128', rubber: '#23272F', led: '#00E5FF', drinkA: '#FF5E6C', drinkB: '#3FB950', drinkC: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_mint;
  const ledHex = resolveHex(accentColor, pal.led);

  const cabW = 0.52 * S;
  const cabH = fridgeHeight * S;
  const cabD = 0.50 * S;
  const footH = 0.042 * S;
  const wallT = 0.040 * S;
  const cavityD = cabD - 0.080 * S;
  const innerW = cabW - wallT * 2;
  const innerH = cabH - wallT * 2;
  const innerBotY = footH + wallT;
  const innerTopY = footH + cabH - wallT;
  const innerBackZ = cabD * 0.5 - cavityD;
  const doorThick = 0.056 * S;
  const shelfD = cavityD - 0.108 * S;
  const shelfZ = innerBackZ + 0.014 * S + shelfD * 0.5;
  const crisperH = Math.min(0.145 * S, innerH * 0.23);
  const crisperW = innerW - 0.024 * S;
  const crisperD = shelfD - 0.012 * S;
  const crisperStroke = 0.22 * S;
  const chillerH = Math.min(0.145 * S, innerH * 0.23);
  const shelf1Y = innerBotY + crisperH + (innerH - crisperH - chillerH) * 0.54;
  const shelf2Y = innerBotY + crisperH + 0.016 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, footH, wallT, cavityD, innerW, innerH,
    innerBotY, innerTopY, innerBackZ, doorThick, shelfD, shelfZ,
    crisperH, crisperW, crisperD, crisperStroke, chillerH, shelf1Y, shelf2Y,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.55, 2.35)
  });

  const matBody = makeMat('mat_fridge_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.12, hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.14
  });
  const matLiner = makeMat('mat_fridge_liner', 'secondary_trim', {
    color: pal.liner, roughness: 0.30, metalness: 0.02
  });
  const matChrome = makeMat('mat_fridge_chrome', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_fridge_dark_metal', 'metal_hardware', {
    color: pal.dark, roughness: 0.48, metalness: 0.46, hdrMetalness: 0.78
  });
  const matCopper = makeMat('mat_fridge_copper', 'metal_hardware', {
    color: '#B86B43', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_fridge_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_fridge_glass', 'glass_clear', {
    color: '#CBEAF8', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matFrosted = makeMat('mat_fridge_frosted', 'glass_clear', {
    color: '#E6F4FA', roughness: 0.26, metalness: 0.05, transparent: true, opacity: 0.62, depthWrite: false
  });
  const matLed = makeMat('mat_fridge_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.05,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matDrinkA = makeMat('mat_fridge_drink_a', 'cloth_accent', { color: pal.drinkA, roughness: 0.34, metalness: 0.22 });
  const matDrinkB = makeMat('mat_fridge_drink_b', 'cloth_accent', { color: pal.drinkB, roughness: 0.34, metalness: 0.22 });
  const matDrinkC = makeMat('mat_fridge_drink_c', 'cloth_accent', { color: pal.drinkC, roughness: 0.38, metalness: 0.08 });
  const matCarton = makeMat('mat_fridge_carton', 'secondary_trim', { color: '#FFF6E5', roughness: 0.66, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_mint;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_fridge_body) matByName.mat_fridge_body.color.set(p.body);
    if (matByName.mat_fridge_chrome) matByName.mat_fridge_chrome.color.set(p.trim);
    if (matByName.mat_fridge_liner) matByName.mat_fridge_liner.color.set(p.liner);
    if (matByName.mat_fridge_dark_metal) matByName.mat_fridge_dark_metal.color.set(p.dark);
    if (matByName.mat_fridge_rubber) matByName.mat_fridge_rubber.color.set(p.rubber);
    if (matByName.mat_fridge_drink_a) matByName.mat_fridge_drink_a.color.set(p.drinkA);
    if (matByName.mat_fridge_drink_b) matByName.mat_fridge_drink_b.color.set(p.drinkB);
    if (matByName.mat_fridge_drink_c) matByName.mat_fridge_drink_c.color.set(p.drinkC);
    if (matByName.mat_fridge_led) {
      matByName.mat_fridge_led.color.set(lHex);
      setDayEmissive(matByName.mat_fridge_led, lHex, 0.25);
      setNightEmissive(matByName.mat_fridge_led, lHex, 1.45);
    }
  });

  // 1. Leveling Feet (4x turned rubber pads + chrome collar ferrules)
  const rFoot = 0.030 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 0.96, L.footH * 0.42], [rFoot * 0.72, L.footH * 0.78],
    [rFoot * 0.78, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  const footCollarGeo = makeLatheProfile([
    [0, L.footH * 0.62], [rFoot * 0.88, L.footH * 0.62], [rFoot * 0.92, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.cabW * 0.5 - 0.068 * S);
      const fz = sz * (L.cabD * 0.5 - 0.068 * S);
      const foot = makeMesh(`fridge_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      const collar = makeMesh(`fridge_foot_collar_${tag}`, footCollarGeo, matChrome);
      collar.position.set(fx, 0, fz);
      animGroup.add(foot, collar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  // 2. Main Hollow Cabinet Shell (true +Z cavity) & Top Counter Pad
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.cavityD, 0.020 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('fridge_cabinet', cabGeo, matBody));
  cabMesh.position.set(0, L.footH + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const topMatGeo = makeRoundedBox(L.cabW - 0.072 * S, 0.010 * S, L.cabD - 0.072 * S, 0.004 * S, 1, 2.5);
  const topMat = markNamedPart(makeMesh('fridge_top_mat', topMatGeo, matRubber));
  topMat.position.set(0, L.footH + L.cabH + 0.004 * S, -0.004 * S);
  animGroup.add(topMat);
  topMatGeo.dispose();

  // 3. Interior Liner, Chiller Box, Glass Shelves, Thermostat & LED Bar
  const linerBackGeo = makeRoundedBox(L.innerW - 0.008 * S, L.innerH - 0.008 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const linerBack = makeMesh('fridge_interior_liner', linerBackGeo, matLiner);
  linerBack.position.set(0, L.footH + L.cabH * 0.5, L.innerBackZ + 0.008 * S);
  animGroup.add(linerBack);
  linerBackGeo.dispose();

  const chillerBoxGeo = makeRecessedPanel(L.innerW - 0.014 * S, L.chillerH, L.shelfD, 0.014 * S, L.shelfD - 0.022 * S, 0.006 * S, { upAxis: '+z' });
  const chillerBox = markNamedPart(makeMesh('fridge_chiller_box', chillerBoxGeo, matLiner));
  chillerBox.position.set(0, L.innerTopY - L.chillerH * 0.5 - 0.006 * S, L.shelfZ);
  animGroup.add(chillerBox);
  chillerBoxGeo.dispose();

  const chillerFlapGeo = makeRoundedBox(L.innerW - 0.044 * S, L.chillerH - 0.026 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  const chillerFlap = makeMesh('fridge_chiller_flap', chillerFlapGeo, matFrosted, false);
  chillerFlap.position.set(0, L.innerTopY - L.chillerH * 0.5 - 0.006 * S, L.shelfZ + L.shelfD * 0.5 + 0.004 * S);
  animGroup.add(chillerFlap);
  chillerFlapGeo.dispose();

  const shelfGlassGeo = makeRoundedBox(L.innerW - 0.012 * S, 0.010 * S, L.shelfD, 0.003 * S, 1, 2.4);
  const shelfRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.010 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  for (const [sIdx, sy] of [[1, L.shelf1Y], [2, L.shelf2Y]]) {
    const shelfGlass = markNamedPart(makeMesh(`fridge_shelf_${sIdx}`, shelfGlassGeo, matGlass, false));
    shelfGlass.position.set(0, sy, L.shelfZ);
    const shelfRail = makeMesh(`fridge_shelf_rail_${sIdx}`, shelfRailGeo, matChrome);
    shelfRail.position.set(0, sy, L.shelfZ + L.shelfD * 0.5 + 0.004 * S);
    animGroup.add(shelfGlass, shelfRail);
  }
  shelfGlassGeo.dispose();
  shelfRailGeo.dispose();

  const thermoBoxGeo = makeRoundedBox(0.032 * S, 0.088 * S, 0.056 * S, 0.008 * S, 1, 2.4);
  const thermoBox = makeMesh('fridge_thermostat_housing', thermoBoxGeo, matLiner);
  thermoBox.position.set(L.innerW * 0.5 - 0.018 * S, L.innerTopY - L.chillerH - 0.068 * S, L.shelfZ + 0.03 * S);
  const rDial = 0.014 * S;
  const dialGeo = makeLatheProfile([[0, 0], [rDial, 0], [rDial * 0.85, 0.014 * S], [0, 0.014 * S]], 10);
  const thermoDial = makeMesh('fridge_thermostat_dial', dialGeo, matChrome);
  thermoDial.rotation.z = Math.PI * 0.5;
  thermoDial.position.set(L.innerW * 0.5 - 0.032 * S, L.innerTopY - L.chillerH - 0.068 * S, L.shelfZ + 0.03 * S);
  const ledBarGeo = makeRoundedBox(L.innerW * 0.56, 0.014 * S, 0.020 * S, 0.005 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('fridge_interior_led', ledBarGeo, matLed, false));
  ledBar.position.set(0, L.innerTopY - L.chillerH - 0.018 * S, L.shelfZ + L.shelfD * 0.34);
  animGroup.add(thermoBox, thermoDial, ledBar);
  thermoBoxGeo.dispose();
  dialGeo.dispose();
  ledBarGeo.dispose();

  // 4. Sliding Crisper Drawer (prismatic_slide)
  const crisperPivot = markNamedPart(mountPivotAtLocal('drawer_crisper_pivot', animGroup, [0, L.innerBotY + L.crisperH * 0.5 + 0.004 * S, L.shelfZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.crisperStroke] },
    defaultOpenRatio: 0
  }));
  const crisperPreviewSlide = openAmount > 0.6 ? (openAmount - 0.6) * 0.35 * L.crisperStroke : 0;
  const crisperOff = makeOffsetGroup(crisperPivot, 'crisper_slide_offset', { pos: [0, 0, crisperPreviewSlide] });
  const crisperGeo = makeRecessedPanel(L.crisperW, L.crisperH, L.crisperD, 0.014 * S, L.crisperH * 0.80, 0.006 * S, { upAxis: '+y' });
  const crisperBox = markNamedPart(makeMesh('fridge_crisper_drawer', crisperGeo, matFrosted, false));
  const crisperPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crisperW * 0.42, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const crisperPull = makeMesh('fridge_crisper_pull', crisperPullGeo, matChrome);
  crisperPull.position.set(0, L.crisperH * 0.28, L.crisperD * 0.5 + 0.006 * S);
  crisperOff.add(crisperBox, crisperPull);
  crisperGeo.dispose();
  crisperPullGeo.dispose();

  // 5. Articulated Front Door (Zeroed Rest Pose, swings outward toward -X/+Z so front_34 reveals interior)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.cabW * 0.5, L.footH + L.cabH * 0.5, L.cabD * 0.5 + 0.008 * S], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.75, 0] });

  const gasketGeo = makeRoundedBox(L.cabW - 0.022 * S, L.cabH - 0.022 * S, 0.014 * S, 0.006 * S, 1, 2.4);
  const gasketMesh = makeMesh('fridge_door_gasket', gasketGeo, matRubber);
  gasketMesh.position.set(L.cabW * 0.5, 0, 0.001 * S);
  doorOff.add(gasketMesh);
  gasketGeo.dispose();

  const doorGeo = makeRoundedBox(L.cabW, L.cabH, L.doorThick, 0.026 * S, 2, L.smoothness);
  const doorMesh = markNamedPart(makeMesh('fridge_door_panel', doorGeo, matBody));
  doorMesh.position.set(L.cabW * 0.5, 0, 0.005 * S + L.doorThick * 0.5);
  doorOff.add(doorMesh);
  doorGeo.dispose();

  // Retro Chrome Handle (mounted on +X free edge of door)
  const handleX = L.cabW - 0.058 * S;
  const handleY = L.cabH * 0.16;
  const handleH = 0.21 * S;
  const handleFrontZ = 0.005 * S + L.doorThick;
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.032 * S, 0.044 * S, 0.007 * S, 1, 2.6));
  for (const [mIdx, my] of [[1, handleY + handleH * 0.36], [2, handleY - handleH * 0.36]]) {
    const hMount = makeMesh(`fridge_handle_mount_${mIdx}`, handleMountGeo, matChrome);
    hMount.position.set(handleX, my, handleFrontZ + 0.014 * S);
    doorOff.add(hMount);
  }
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, handleH, 0.022 * S, 0.009 * S, 2, 2.4));
  const handleBar = markNamedPart(makeMesh('fridge_door_handle', handleBarGeo, matChrome));
  handleBar.position.set(handleX, handleY, handleFrontZ + 0.036 * S);
  doorOff.add(handleBar);
  handleMountGeo.dispose();
  handleBarGeo.dispose();

  // Hinge Knuckles bridging cabinet & door
  const rHinge = 0.012 * S;
  const hingeGeo = makeLatheProfile([[0, -0.024 * S], [rHinge, -0.024 * S], [rHinge, 0.024 * S], [0, 0.024 * S]], 10);
  for (const [hIdx, hy] of [[1, L.cabH * 0.5 - 0.075 * S], [2, -L.cabH * 0.5 + 0.075 * S]]) {
    const hinge = makeMesh(`fridge_hinge_knuckle_${hIdx}`, hingeGeo, matChrome);
    hinge.position.set(0.002 * S, hy, 0);
    doorOff.add(hinge);
  }
  hingeGeo.dispose();

  // Front Chrome Nameplate Emblem + Decal + Status LED
  const emblemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.044 * S, 0.014 * S, 0.006 * S, 1, 2.5));
  const emblemFrame = markNamedPart(makeMesh('fridge_brand_emblem', emblemGeo, matChrome));
  emblemFrame.position.set(L.cabW * 0.5, L.cabH * 0.33, handleFrontZ + 0.004 * S);
  doorOff.add(emblemFrame);
  emblemGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_fridge_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FROST-O', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.24, metalness: 0.35 });
  mountSurfaceDecal('fridge_brand_decal', emblemFrame, matBrandDecal, [0.138 * S, 0.032 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: doorOff
  });

  const statusLedGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  const statusLed = makeMesh('fridge_status_led', statusLedGeo, matLed, false);
  statusLed.position.set(L.cabW * 0.5 + 0.115 * S, L.cabH * 0.33, handleFrontZ + 0.004 * S);
  doorOff.add(statusLed);
  statusLedGeo.dispose();

  // Inner Door Storage Racks (2 tiers recessed cleanly inside cavity bounds)
  const rackW = L.innerW - 0.042 * S;
  const rackD = 0.056 * S;
  const rackTrayGeo = makeRoundedBox(rackW, 0.014 * S, rackD, 0.004 * S, 1, 2.4);
  const rackRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(rackW, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  for (const [rIdx, ry] of [[1, L.cabH * 0.14], [2, -L.cabH * 0.24]]) {
    const rackTray = markNamedPart(makeMesh(`fridge_door_rack_${rIdx}`, rackTrayGeo, matLiner));
    rackTray.position.set(L.cabW * 0.5, ry, -rackD * 0.5 + 0.004 * S);
    const rackRail = makeMesh(`fridge_door_guard_${rIdx}`, rackRailGeo, matChrome);
    rackRail.position.set(L.cabW * 0.5, ry + 0.046 * S, -rackD + 0.009 * S);
    doorOff.add(rackTray, rackRail);
  }
  rackTrayGeo.dispose();
  rackRailGeo.dispose();

  // 6. Optional Interior Stock (Beverage Cans, Milk Carton, Bottles, Door Rack Drinks)
  if (hasInteriorStock) {
    const rCan = 0.028 * S;
    const canH = 0.108 * S;
    const canGeo = makeLatheProfile([
      [0, 0], [rCan * 0.86, 0], [rCan, 0.010 * S], [rCan, canH - 0.012 * S],
      [rCan * 0.84, canH], [0, canH]
    ], 12);
    const canMats = [matDrinkA, matDrinkB, matDrinkC];
    for (let i = 0; i < 3; i++) {
      const can = makeMesh(`fridge_soda_can_${i + 1}`, canGeo, canMats[i]);
      can.position.set((-0.125 + i * 0.072) * S, L.shelf1Y + 0.004 * S, L.shelfZ + (i === 1 ? -0.028 : 0.024) * S);
      can.rotation.y = (rand() - 0.5) * 0.5;
      animGroup.add(can);
    }
    canGeo.dispose();

    const cartonGeo = makeRoundedBox(0.068 * S, 0.145 * S, 0.068 * S, 0.007 * S, 1, 2.5);
    const carton = markNamedPart(makeMesh('fridge_milk_carton', cartonGeo, matCarton));
    carton.position.set(0.118 * S, L.shelf1Y + 0.076 * S, L.shelfZ - 0.015 * S);
    carton.rotation.y = -0.18;
    const cartonCapGeo = makeRoundedBox(0.064 * S, 0.032 * S, 0.046 * S, 0.006 * S, 1, 2.4);
    const cartonCap = makeMesh('fridge_milk_gable', cartonCapGeo, matDrinkB);
    cartonCap.position.set(0.118 * S, L.shelf1Y + 0.156 * S, L.shelfZ - 0.015 * S);
    cartonCap.rotation.y = -0.18;
    animGroup.add(carton, cartonCap);
    cartonGeo.dispose();
    cartonCapGeo.dispose();

    const rBottle = 0.032 * S;
    const botH = 0.172 * S;
    const bottleGeo = makeLatheProfile([
      [0, 0], [rBottle, 0], [rBottle, botH * 0.56], [rBottle * 0.44, botH * 0.78],
      [rBottle * 0.44, botH * 0.94], [rBottle * 0.50, botH], [0, botH]
    ], 12);
    for (const [bIdx, bx, bz, bMat] of [[1, -0.115 * S, L.shelfZ + 0.022 * S, matDrinkC], [2, -0.028 * S, L.shelfZ - 0.032 * S, matDrinkA]]) {
      const bottle = makeMesh(`fridge_bottle_${bIdx}`, bottleGeo, bMat);
      bottle.position.set(bx, L.shelf2Y + 0.004 * S, bz);
      animGroup.add(bottle);
    }
    const lunchboxGeo = makeRoundedBox(0.135 * S, 0.064 * S, 0.105 * S, 0.012 * S, 1, 2.4);
    const lunchbox = makeMesh('fridge_snack_box', lunchboxGeo, matDrinkB);
    lunchbox.position.set(0.095 * S, L.shelf2Y + 0.036 * S, L.shelfZ + 0.015 * S);
    lunchbox.rotation.y = 0.08;
    animGroup.add(lunchbox);
    lunchboxGeo.dispose();

    // Door rack mini bottles moving with doorOff
    const rMini = 0.020 * S;
    const miniH = 0.112 * S;
    const miniGeo = makeLatheProfile([
      [0, 0], [rMini, 0], [rMini, miniH * 0.62], [rMini * 0.48, miniH * 0.85], [rMini * 0.52, miniH], [0, miniH]
    ], 10);
    for (const [dIdx, dx, dMat] of [[1, L.cabW * 0.5 - 0.075 * S, matDrinkA], [2, L.cabW * 0.5 + 0.065 * S, matDrinkC]]) {
      const dBottle = makeMesh(`fridge_door_bottle_${dIdx}`, miniGeo, dMat);
      dBottle.position.set(dx, -L.cabH * 0.24 + 0.006 * S, -rackD * 0.5 + 0.004 * S);
      doorOff.add(dBottle);
    }
    bottleGeo.dispose();
    miniGeo.dispose();
  }

  // 7. Rear Mechanical Detail (Compressor Bay, Condenser Coils, Power Cord, Spec Label)
  const bayW = L.cabW - 0.09 * S;
  const bayH = 0.175 * S;
  const bayD = 0.048 * S;
  const rearBayGeo = makeRecessedPanel(bayW, bayH, bayD, 0.022 * S, 0.026 * S, 0.008 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('fridge_rear_compressor_bay', rearBayGeo, matDarkMetal));
  rearBay.position.set(0, L.footH + bayH * 0.5 + 0.018 * S, -L.cabD * 0.5 - 0.014 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rComp = 0.044 * S;
  const compGeo = makeLatheProfile([
    [0, -0.055 * S], [rComp * 0.88, -0.055 * S], [rComp, -0.036 * S], [rComp, 0.036 * S], [rComp * 0.88, 0.055 * S], [0, 0.055 * S]
  ], 12);
  const compressor = makeMesh('fridge_rear_compressor', compGeo, matDarkMetal);
  compressor.rotation.z = Math.PI * 0.5;
  compressor.position.set(-0.045 * S, L.footH + 0.098 * S, -L.cabD * 0.5 - 0.026 * S);
  animGroup.add(compressor);
  compGeo.dispose();

  const coilTubeGeo = makeTaperedTube([
    [0.012 * S, L.footH + 0.098 * S, -L.cabD * 0.5 - 0.026 * S],
    [0.095 * S, L.footH + 0.112 * S, -L.cabD * 0.5 - 0.032 * S],
    [0.125 * S, L.footH + 0.165 * S, -L.cabD * 0.5 - 0.022 * S]
  ], 0.008 * S, 10, 8);
  animGroup.add(makeMesh('fridge_copper_line', coilTubeGeo, matCopper));
  coilTubeGeo.dispose();

  const coilTopY = L.footH + L.cabH - 0.085 * S;
  const coilBotY = L.footH + bayH + 0.055 * S;
  const coilZ = -L.cabD * 0.5 - 0.020 * S;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `fridge_condenser_rail_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.cabW * 0.34), coilBotY, coilZ],
      [sx * (L.cabW * 0.34), coilTopY, coilZ],
      0.008 * S, matDarkMetal, { parent: animGroup, embed: 0.008 * S }
    );
  }
  for (let c = 0; c < 4; c++) {
    const cy = coilBotY + ((coilTopY - coilBotY) * (c + 0.5)) / 4;
    makeStrutBetween(
      `fridge_condenser_coil_${c + 1}`,
      [-L.cabW * 0.36, cy, coilZ - 0.004 * S],
      [L.cabW * 0.36, cy, coilZ - 0.004 * S],
      0.006 * S, matDarkMetal, { parent: animGroup, embed: 0.004 * S }
    );
  }

  const cordGeo = makeTaperedTube([
    [0.11 * S, L.footH + 0.075 * S, -L.cabD * 0.5 - 0.022 * S],
    [0.145 * S, L.footH + 0.042 * S, -L.cabD * 0.5 - 0.045 * S],
    [0.185 * S, L.footH + 0.012 * S, -L.cabD * 0.5 - 0.028 * S]
  ], 0.007 * S, 10, 8);
  animGroup.add(makeMesh('fridge_power_cord', cordGeo, matRubber));
  cordGeo.dispose();

  const matRearSpecDecal = makeCanvasDecal('mat_fridge_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EAECEF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B313A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E242C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('MODEL MF-82', 18, 38, w - 36);
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('220V ~ 50Hz  R600a', 18, 72, w - 36);
    ctx2d.fillStyle = '#2E8B57';
    ctx2d.fillRect(18, 90, w - 36, 18);
  }, { width: 256, height: 128, roughness: 0.65, metalness: 0.05 });
  mountSurfaceDecal('fridge_rear_spec_label', cabMesh, matRearSpecDecal, [0.14 * S, 0.07 * S], {
    face: '-z',
    offsetUV: [0, L.cabH * 0.41],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Standard Sockets & Physics Collider
  addSocket('tabletop_center', animGroup, [0, L.footH + L.cabH + 0.009 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.footH + L.cabH + 0.009 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.shelf1Y + 0.01 * S, L.shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.shelf1Y + 0.01 * S, L.shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.shelf2Y + 0.01 * S, L.shelfZ], [0, 0, 0], {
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