// Asset: kitchen_gas_stove | Pack: interior | OpenPoly3D V1.0 Recipe
// Freestanding Stylized Gas Stove & Oven Range | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'kitchen_gas_stove',
  name: 'Kitchen Gas Stove',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['kitchen_appliance', 'openable_oven', 'cooking_surface', 'customizable_colorway'],
  sceneTags: ['kitchen', 'stove', 'gas_range', 'oven', 'appliance', 'interior', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of stovetop grates for placing cookware or kettles',
    interior_socket: 'Center of oven rack cavity for baking trays or roasts',
    slot_1: 'Front-left power burner grate center for pots and skillets',
    slot_2: 'Front-right power burner grate center for pots and skillets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_enamel',
      options: ['cream_enamel', 'stainless_pro', 'retro_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stoveWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    hasBacksplash: {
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
      label: 'Cream Enamel Range',
      values: { colorway: 'cream_enamel', accentColor: '', stoveWidth: 0.86, hasBacksplash: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Stove',
      values: { colorway: 'retro_mint', accentColor: '', stoveWidth: 0.68, hasBacksplash: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Pro Chef Range Open',
      values: { colorway: 'stainless_pro', accentColor: '', stoveWidth: 1.08, hasBacksplash: true, openAmount: 0.7, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Evening Simmer Active',
      values: { colorway: 'cream_enamel', accentColor: '#00E5FF', stoveWidth: 0.88, hasBacksplash: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slide-In Retro Range',
      values: { colorway: 'retro_mint', accentColor: '#FF9E2C', stoveWidth: 0.96, hasBacksplash: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_kitchen_fridge',
    'butcher_block_island',
    'cast_iron_dutch_oven',
    'range_hood_exhaust'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_enamel', 'stainless_pro', 'retro_mint'], 'cream_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stoveWidth = clamp(options.stoveWidth, 0.68, 1.08, 0.86);
  const hasBacksplash = options.hasBacksplash !== undefined ? Boolean(options.hasBacksplash) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, stoveWidth, hasBacksplash, openAmount, nightMode, scale: scaleVal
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
    cream_enamel: {
      body: '#F4ECDC',
      trim: '#D4A24C',
      iron: '#2E333B',
      cavity: '#3B414B',
      panel: '#E8DEC8',
      flame: '#00E5FF',
      knobCap: '#4A3828'
    },
    stainless_pro: {
      body: '#B8C4D0',
      trim: '#DCE4EC',
      iron: '#282D34',
      cavity: '#343A44',
      panel: '#9BA8B6',
      flame: '#00E5FF',
      knobCap: '#2B313A'
    },
    retro_mint: {
      body: '#9AD4C2',
      trim: '#D8B25C',
      iron: '#30363E',
      cavity: '#3C434D',
      panel: '#F7F1E3',
      flame: '#00E5FF',
      knobCap: '#3A4A46'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_enamel;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const stoveW = stoveWidth * S;
  const stoveD = 0.66 * S;
  const footH = 0.055 * S;
  const drawerH = 0.135 * S;
  const drawerY = footH + drawerH * 0.5 + 0.008 * S;
  const drawerW = stoveW - 0.08 * S;
  const drawerD = stoveD - 0.10 * S;
  const drawerStroke = 0.28 * S;
  const ovenBotY = footH + drawerH + 0.024 * S;
  const ovenH = 0.445 * S;
  const ovenTopY = ovenBotY + ovenH;
  const ovenW = stoveW - 0.08 * S;
  const ovenD = stoveD - 0.09 * S;
  const panelH = 0.145 * S;
  const panelY = ovenTopY + panelH * 0.5 + 0.006 * S;
  const deckY = ovenTopY + panelH + 0.032 * S;
  const grateTopY = deckY + 0.036 * S;
  const backsplashH = 0.235 * S;
  const backsplashD = 0.075 * S;
  const doorThick = 0.038 * S;
  const rBurnerFront = 0.068 * S;
  const rBurnerRear = 0.054 * S;
  const rDial = 0.025 * S;

  const L = strictLayout({
    S, stoveW, stoveD, footH, drawerH, drawerY, drawerW, drawerD, drawerStroke,
    ovenBotY, ovenH, ovenTopY, ovenW, ovenD, panelH, panelY, deckY, grateTopY,
    backsplashH, backsplashD, doorThick, rBurnerFront, rBurnerRear, rDial,
    hasBacksplash, smoothness: roleProfile.smoothness
  });

  const isSteel = colorway === 'stainless_pro';
  const matBody = makeMat('mat_stove_body', 'primary_surface', {
    color: pal.body,
    roughness: isSteel ? 0.28 : 0.36,
    metalness: isSteel ? 0.54 : 0.08,
    hdrMetalness: isSteel ? 0.88 : 0.12,
    clearcoat: isSteel ? 0.15 : 0.35,
    clearcoatRoughness: 0.24,
    weathering: 'subtle'
  });
  const matPanel = makeMat('mat_stove_panel', 'primary_surface', {
    color: pal.panel,
    roughness: isSteel ? 0.26 : 0.40,
    metalness: isSteel ? 0.52 : 0.10,
    hdrMetalness: isSteel ? 0.86 : 0.16
  });
  const matHardware = makeMat('mat_stove_hardware', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_stove_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.86,
    metalness: 0.10,
    microKind: 'stone'
  });
  const matCavity = makeMat('mat_stove_cavity', 'secondary_trim', {
    color: pal.cavity,
    roughness: 0.78,
    metalness: 0.08
  });
  const matKnobCap = makeMat('mat_stove_knob_cap', 'secondary_trim', {
    color: pal.knobCap,
    roughness: 0.52,
    metalness: 0.06,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_oven_glass', 'glass_clear', {
    color: '#2B3540',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_gas_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.12,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matOvenGlow = makeMat('mat_oven_glow', 'emissive_core', {
    color: '#FF9E2C',
    roughness: 0.14,
    metalness: 0.04,
    emissive: '#FF9E2C',
    emissiveIntensity: nightMode ? 1.25 : 0.16,
    dayEmissive: '#FF9E2C',
    dayEmissiveIntensity: 0.16,
    nightEmissive: '#FF9E2C',
    nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_enamel;
    const fHex = rHex(applied.accentColor, p.flame);
    const steel = applied.colorway === 'stainless_pro';
    if (matByName.mat_stove_body) {
      matByName.mat_stove_body.color.set(p.body);
      setBasePbr(matByName.mat_stove_body, { roughness: steel ? 0.28 : 0.36, metalness: steel ? 0.54 : 0.08, hdrMetalness: steel ? 0.88 : 0.12 });
    }
    if (matByName.mat_stove_panel) {
      matByName.mat_stove_panel.color.set(p.panel);
      setBasePbr(matByName.mat_stove_panel, { roughness: steel ? 0.26 : 0.40, metalness: steel ? 0.52 : 0.10, hdrMetalness: steel ? 0.86 : 0.16 });
    }
    if (matByName.mat_stove_hardware) matByName.mat_stove_hardware.color.set(p.trim);
    if (matByName.mat_stove_iron) matByName.mat_stove_iron.color.set(p.iron);
    if (matByName.mat_stove_cavity) matByName.mat_stove_cavity.color.set(p.cavity);
    if (matByName.mat_stove_knob_cap) matByName.mat_stove_knob_cap.color.set(p.knobCap);
    if (matByName.mat_gas_flame) {
      matByName.mat_gas_flame.color.set(fHex);
      setDayEmissive(matByName.mat_gas_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_gas_flame, fHex, 1.45);
    }
    if (matByName.mat_oven_glow) {
      setDayEmissive(matByName.mat_oven_glow, '#FF9E2C', 0.16);
      setNightEmissive(matByName.mat_oven_glow, '#FF9E2C', 1.25);
    }
  });

  // 1. Turned leveling feet (seated cleanly at y = 0)
  const footGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.014 * S],
    [0.018 * S, 0.022 * S], [0.028 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  const footCollarGeo = makeLatheProfile([
    [0, 0], [0.029 * S, 0], [0.029 * S, 0.014 * S], [0, 0.014 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.stoveW * 0.5 - 0.075 * S);
      const fz = sz * (L.stoveD * 0.5 - 0.075 * S);
      const foot = makeMesh(`stove_foot_${tag}`, footGeo, matIron);
      foot.position.set(fx, 0, fz);
      const collar = makeMesh(`stove_foot_collar_${tag}`, footCollarGeo, matHardware);
      collar.position.set(fx, L.footH - 0.012 * S, fz);
      animGroup.add(foot, collar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  // 2. Lower plinth & true recessed oven cavity shell
  const bodyH = L.deckY - L.footH - 0.032 * S;
  const plinthMesh = markNamedPart(makeMesh(
    'stove_base_plinth',
    makeRoundedBox(L.stoveW, 0.026 * S, L.stoveD, 0.010 * S, 2, L.smoothness),
    matBody
  ));
  plinthMesh.position.set(0, L.footH + 0.013 * S, 0);
  animGroup.add(plinthMesh);

  // Recessed warming drawer housing bay
  const drawerBay = makeMesh(
    'stove_drawer_bay',
    makeRecessedPanel(L.stoveW - 0.008 * S, L.drawerH + 0.016 * S, L.stoveD - 0.012 * S, 0.038 * S, L.stoveD * 0.80, 0.008 * S, { upAxis: '+z' }),
    matCavity
  );
  drawerBay.position.set(0, L.drawerY, 0);
  animGroup.add(drawerBay);

  // True recessed hollow oven cavity (zero BLIND_SEALED_DOOR)
  const ovenCavityGeo = makeRecessedPanel(L.stoveW - 0.008 * S, L.ovenH + 0.012 * S, L.stoveD - 0.012 * S, 0.044 * S, L.ovenD * 0.86, 0.010 * S, { upAxis: '+z' });
  const ovenCavity = markNamedPart(makeMesh('stove_oven_cavity', ovenCavityGeo, matCavity));
  ovenCavity.position.set(0, L.ovenBotY + L.ovenH * 0.5, 0);
  animGroup.add(ovenCavity);
  ovenCavityGeo.dispose();

  // Side recessed decorative panels (+X and -X)
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sidePanel = markNamedPart(makeMesh(
      `stove_side_panel_${tag}`,
      makeRecessedPanel(0.034 * S, bodyH, L.stoveD - 0.004 * S, 0.055 * S, 0.014 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
      matBody
    ));
    sidePanel.position.set(sgn * (L.stoveW * 0.5 - 0.017 * S), L.footH + bodyH * 0.5 + 0.016 * S, 0);
    animGroup.add(sidePanel);
  }

  // Detailed rear service panel (-Z) with vent louvers & brass gas inlet pipe
  const rearPanel = markNamedPart(makeMesh(
    'stove_rear_service_panel',
    makeRecessedPanel(L.stoveW - 0.036 * S, bodyH - 0.02 * S, 0.032 * S, 0.05 * S, 0.014 * S, 0.007 * S, { upAxis: '-z' }),
    matBody
  ));
  rearPanel.position.set(0, L.footH + bodyH * 0.5 + 0.016 * S, -L.stoveD * 0.5 + 0.016 * S);
  animGroup.add(rearPanel);

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stoveW * 0.44, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`stove_rear_louver_${i + 1}`, louverGeo, matIron);
    louver.position.set(0, L.ovenTopY - 0.06 * S - i * 0.036 * S, -L.stoveD * 0.5 - 0.004 * S);
    louver.rotation.x = 0.35;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const pipeX = -L.stoveW * 0.32;
  const gasPipeGeo = makeTaperedTube([
    [pipeX, L.footH + 0.12 * S, -L.stoveD * 0.5 + 0.02 * S],
    [pipeX, L.footH + 0.12 * S, -L.stoveD * 0.5 - 0.045 * S],
    [pipeX, L.footH + 0.04 * S, -L.stoveD * 0.5 - 0.045 * S]
  ], 0.014 * S, 10, 8);
  const gasPipe = makeMesh('stove_rear_gas_inlet', gasPipeGeo, matHardware);
  const valveWheel = makeMesh('stove_rear_gas_valve', makeRoundedBox(0.046 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5), matKnobCap);
  valveWheel.position.set(pipeX, L.footH + 0.135 * S, -L.stoveD * 0.5 - 0.045 * S);
  animGroup.add(gasPipe, valveWheel);
  gasPipeGeo.dispose();

  // Interior oven wire racks & convection fan lamp
  const rackW = L.ovenW - 0.05 * S;
  const rackD = L.ovenD - 0.10 * S;
  const rackYs = [L.ovenBotY + L.ovenH * 0.30, L.ovenBotY + L.ovenH * 0.58];
  const barCount = 7;
  for (const [rIdx, ry] of rackYs.entries()) {
    const rackFront = makeMesh(`oven_rack_front_${rIdx + 1}`, makeRoundedBox(rackW, 0.009 * S, 0.009 * S, 0.003 * S, 1, 2.4), matHardware);
    rackFront.position.set(0, ry, rackD * 0.5 - 0.02 * S);
    const rackBack = makeMesh(`oven_rack_back_${rIdx + 1}`, makeRoundedBox(rackW, 0.009 * S, 0.009 * S, 0.003 * S, 1, 2.4), matHardware);
    rackBack.position.set(0, ry, -rackD * 0.5 - 0.02 * S);
    animGroup.add(rackFront, rackBack);
    for (let bi = 0; bi < barCount; bi++) {
      const bx = -rackW * 0.46 + (bi / (barCount - 1)) * rackW * 0.92;
      makeStrutBetween(
        `oven_rack_${rIdx + 1}_bar_${bi + 1}`,
        [bx, ry, -rackD * 0.5 - 0.02 * S],
        [bx, ry, rackD * 0.5 - 0.02 * S],
        0.0042 * S,
        matHardware,
        { parent: animGroup, embed: 0.004 * S, radialSeg: 6 }
      );
    }
  }

  const fanShroud = makeMesh('oven_convection_shroud', makeLatheProfile([
    [0, 0], [0.085 * S, 0], [0.075 * S, 0.018 * S], [0, 0.018 * S]
  ], 14), matIron);
  fanShroud.rotation.x = Math.PI * 0.5;
  fanShroud.position.set(0, L.ovenBotY + L.ovenH * 0.52, -L.ovenD * 0.41);
  const ovenLight = makeMesh('oven_interior_lamp', makeRoundedBox(0.095 * S, 0.028 * S, 0.042 * S, 0.009 * S, 1, 2.4), matOvenGlow, false);
  ovenLight.position.set(0, L.ovenTopY - 0.036 * S, -L.ovenD * 0.20);
  animGroup.add(fanShroud, ovenLight);

  // 3. Prismatic-slide lower warming drawer
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_warming_pivot', animGroup, [0, L.drawerY, L.stoveD * 0.5 - 0.02 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount * 0.45
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * 0.45 * L.drawerStroke] });
  const drawerBox = markNamedPart(makeMesh(
    'stove_warming_drawer_box',
    makeRecessedPanel(L.drawerW - 0.02 * S, L.drawerH - 0.018 * S, L.drawerD - 0.04 * S, 0.018 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }),
    matCavity
  ));
  drawerBox.position.set(0, -0.004 * S, -(L.drawerD - 0.04 * S) * 0.5);
  const drawerFront = makeMesh(
    'stove_warming_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.006 * S, 0.028 * S, 0.010 * S, 2, L.smoothness)),
    matBody
  );
  drawerFront.position.set(0, 0, 0.012 * S);
  const drawerHandle = makeMesh(
    'stove_warming_drawer_handle',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.48, 0.020 * S, 0.024 * S, 0.008 * S, 1, 2.6)),
    matHardware
  );
  drawerHandle.position.set(0, 0.016 * S, 0.044 * S);
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `drawer_handle_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.drawerW * 0.21, 0.016 * S, 0.022 * S],
      [sx * L.drawerW * 0.21, 0.016 * S, 0.044 * S],
      0.009 * S,
      matHardware,
      { parent: drawerOff, embed: 0.006 * S }
    );
  }
  drawerOff.add(drawerBox, drawerFront, drawerHandle);

  // 4. Hinged drop-down oven door (Zeroed Rest Pose; opens outward around +X)
  const ovenDoorPivot = markNamedPart(mountPivotAtLocal('oven_door_pivot', animGroup, [0, L.ovenBotY, L.stoveD * 0.5], {
    role: 'oven_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 88] },
    defaultOpenRatio: openAmount
  }));
  const ovenDoorOff = makeOffsetGroup(ovenDoorPivot, 'oven_door_offset', { rot: [openAmount * 1.32, 0, 0] });

  const doorW = L.ovenW + 0.026 * S;
  const doorH = L.ovenH - 0.008 * S;
  const winW = doorW * 0.66;
  const winH = doorH * 0.56;
  const sideRailW = (doorW - winW) * 0.5;
  const botRailH = doorH * 0.22;
  const topRailH = doorH - botRailH - winH;

  const doorBotRail = makeMesh('oven_door_bot_rail', bakeConvexEdgeHighlight(makeRoundedBox(doorW, botRailH, L.doorThick, 0.010 * S, 2, L.smoothness)), matBody);
  doorBotRail.position.set(0, 0.008 * S + botRailH * 0.5, L.doorThick * 0.5);
  const doorTopRail = makeMesh('oven_door_top_rail', bakeConvexEdgeHighlight(makeRoundedBox(doorW, topRailH, L.doorThick, 0.010 * S, 2, L.smoothness)), matBody);
  doorTopRail.position.set(0, 0.008 * S + botRailH + winH + topRailH * 0.5, L.doorThick * 0.5);
  ovenDoorOff.add(doorBotRail, doorTopRail);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sideRail = makeMesh(`oven_door_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(sideRailW, winH + 0.016 * S, L.doorThick, 0.009 * S, 2, L.smoothness)), matBody);
    sideRail.position.set(sgn * (winW * 0.5 + sideRailW * 0.5), 0.008 * S + botRailH + winH * 0.5, L.doorThick * 0.5);
    ovenDoorOff.add(sideRail);

    const hingeKnuckle = makeMesh(`oven_hinge_knuckle_${tag}`, makeRoundedBox(0.032 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5), matHardware);
    hingeKnuckle.position.set(sgn * (doorW * 0.36), 0.012 * S, 0.004 * S);
    ovenDoorOff.add(hingeKnuckle);
  }

  const winBezel = makeMesh('oven_window_bezel', makeRecessedPanel(winW + 0.028 * S, winH + 0.028 * S, 0.016 * S, 0.014 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' }), matHardware);
  winBezel.position.set(0, 0.008 * S + botRailH + winH * 0.5, L.doorThick - 0.004 * S);
  const winGlass = markNamedPart(makeMesh('oven_door_glass', makeRoundedBox(winW + 0.008 * S, winH + 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlass, false));
  winGlass.position.set(0, 0.008 * S + botRailH + winH * 0.5, L.doorThick * 0.52);
  ovenDoorOff.add(winBezel, winGlass);

  // Oven door towel bar handle
  const handleY = 0.008 * S + doorH - topRailH * 0.48;
  const handleHalfW = doorW * 0.38;
  const handleBarGeo = makeLatheProfile([
    [0, -handleHalfW], [0.014 * S, -handleHalfW], [0.016 * S, 0], [0.014 * S, handleHalfW], [0, handleHalfW]
  ], 12);
  const handleBar = markNamedPart(makeMesh('oven_door_handle_bar', handleBarGeo, matHardware));
  handleBar.rotation.z = -Math.PI * 0.5;
  handleBar.position.set(0, handleY, L.doorThick + 0.044 * S);
  ovenDoorOff.add(handleBar);
  handleBarGeo.dispose();

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `oven_handle_standoff_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (handleHalfW - 0.035 * S), handleY, L.doorThick - 0.004 * S],
      [sgn * (handleHalfW - 0.035 * S), handleY, L.doorThick + 0.044 * S],
      0.011 * S,
      matHardware,
      { parent: ovenDoorOff, embed: 0.006 * S }
    );
  }

  // 5. Front control fascia & 5 rotary burner/oven knobs
  const fasciaMesh = markNamedPart(makeMesh(
    'stove_control_fascia',
    bakeConvexEdgeHighlight(makeRoundedBox(L.stoveW + 0.008 * S, L.panelH, L.stoveD + 0.012 * S, 0.016 * S, 2, L.smoothness)),
    matPanel
  ));
  fasciaMesh.position.set(0, L.panelY, 0.006 * S);
  animGroup.add(fasciaMesh);

  const dialBezelGeo = makeLatheProfile([
    [0, 0], [L.rDial * 1.24, 0], [L.rDial * 1.16, 0.010 * S], [0, 0.010 * S]
  ], 14);
  const dialBodyGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial * 0.94, 0.026 * S], [L.rDial * 0.80, 0.032 * S], [0, 0.032 * S]
  ], 14);
  const dialGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, L.rDial * 1.55, 0.018 * S, 0.004 * S, 1, 2.5));

  const knobCount = 5;
  const knobSpan = L.stoveW * 0.72;
  const fasciaFrontZ = (L.stoveD + 0.012 * S) * 0.5 + 0.006 * S;
  for (let ki = 0; ki < knobCount; ki++) {
    const kx = -knobSpan * 0.5 + (ki / (knobCount - 1)) * knobSpan;
    const isOvenDial = ki === 2;
    const bezel = makeMesh(`stove_dial_bezel_${ki + 1}`, dialBezelGeo, matHardware);
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(kx, L.panelY - 0.008 * S, fasciaFrontZ - 0.002 * S);

    const dial = markNamedPart(makeMesh(`stove_dial_${ki + 1}`, dialBodyGeo, isOvenDial ? matHardware : matKnobCap));
    dial.rotation.x = Math.PI * 0.5;
    dial.position.set(kx, L.panelY - 0.008 * S, fasciaFrontZ + 0.006 * S);

    const grip = makeMesh(`stove_dial_grip_${ki + 1}`, dialGripGeo, isOvenDial ? matKnobCap : matHardware);
    grip.position.set(kx, L.panelY - 0.008 * S, fasciaFrontZ + 0.034 * S);
    const rotAngle = nightMode ? (isOvenDial ? -0.65 : -0.45 + (rand() - 0.5) * 0.35) : (rand() - 0.5) * 0.08;
    grip.rotation.z = rotAngle;
    animGroup.add(bezel, dial, grip);
  }
  dialBezelGeo.dispose();
  dialBodyGeo.dispose();
  dialGripGeo.dispose();

  // Brand & indicator strip decal on upper fascia
  const matFasciaDecal = makeCanvasDecal('mat_stove_fascia_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHEF RANGE · GAS', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('stove_brand_badge', fasciaMesh, matFasciaDecal, [0.20 * S, 0.036 * S], {
    face: '+z',
    offsetUV: [0, 0.044 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Recessed cooktop spill pan, 4 gas burners, flames & cast-iron spider grates
  const cooktopGeo = makeRecessedPanel(L.stoveW + 0.012 * S, 0.034 * S, L.stoveD + 0.012 * S, 0.045 * S, 0.018 * S, 0.008 * S, { upAxis: '+y' });
  const cooktopMesh = markNamedPart(makeMesh('stove_cooktop_deck', cooktopGeo, matCavity));
  cooktopMesh.position.set(0, L.deckY - 0.017 * S, 0);
  animGroup.add(cooktopMesh);
  cooktopGeo.dispose();

  const cooktopRim = makeMesh('stove_cooktop_rim', makeRoundedBox(L.stoveW + 0.018 * S, 0.016 * S, L.stoveD + 0.018 * S, 0.007 * S, 1, 2.6), matHardware);
  cooktopRim.position.set(0, L.deckY - 0.026 * S, 0);
  animGroup.add(cooktopRim);

  const burnerOffsets = [
    { id: 'fl', x: -L.stoveW * 0.25, z: L.stoveD * 0.20, r: L.rBurnerFront },
    { id: 'fr', x: L.stoveW * 0.25, z: L.stoveD * 0.20, r: L.rBurnerFront },
    { id: 'bl', x: -L.stoveW * 0.25, z: -L.stoveD * 0.20, r: L.rBurnerRear },
    { id: 'br', x: L.stoveW * 0.25, z: -L.stoveD * 0.20, r: L.rBurnerRear }
  ];
  const panFloorY = L.deckY - 0.018 * S;

  for (const b of burnerOffsets) {
    const baseGeo = makeLatheProfile([
      [0, 0], [b.r * 1.12, 0], [b.r * 0.96, 0.014 * S], [b.r * 0.86, 0.024 * S], [0, 0.024 * S]
    ], 14);
    const capGeo = makeLatheProfile([
      [0, 0], [b.r * 1.04, 0], [b.r * 1.00, 0.009 * S], [0, 0.011 * S]
    ], 14);
    const burnerBase = makeMesh(`stove_burner_base_${b.id}`, baseGeo, matHardware);
    burnerBase.position.set(b.x, panFloorY, b.z);
    const burnerCap = markNamedPart(makeMesh(`stove_burner_cap_${b.id}`, capGeo, matIron));
    burnerCap.position.set(b.x, panFloorY + 0.023 * S, b.z);
    animGroup.add(burnerBase, burnerCap);
    baseGeo.dispose();
    capGeo.dispose();

    // Stylized gas flame crown ring around burner spreader
    const flameRing = makeMesh(`stove_burner_flame_${b.id}`, new THREE.TorusGeometry(b.r * 0.98, 0.0085 * S, 6, 16), matFlame, false);
    flameRing.rotation.x = Math.PI * 0.5;
    flameRing.scale.set(1, 1, nightMode ? 1.55 : 0.72);
    flameRing.position.set(b.x, panFloorY + 0.022 * S, b.z);
    animGroup.add(flameRing);
  }

  // Left & Right Cast-Iron Grate Frames + Spider Pot Fingers
  const grateW = L.stoveW * 0.44;
  const grateD = L.stoveD * 0.78;
  const grateY = L.grateTopY - 0.010 * S;
  const grateBarH = 0.018 * S;
  const grateBarT = 0.016 * S;
  for (const sgn of [-1, 1]) {
    const sideTag = sgn > 0 ? 'r' : 'l';
    const gx = sgn * L.stoveW * 0.25;
    const frontBar = makeMesh(`stove_grate_front_${sideTag}`, makeRoundedBox(grateW, grateBarH, grateBarT, 0.005 * S, 1, 2.5), matIron);
    frontBar.position.set(gx, grateY, grateD * 0.5);
    const rearBar = makeMesh(`stove_grate_rear_${sideTag}`, makeRoundedBox(grateW, grateBarH, grateBarT, 0.005 * S, 1, 2.5), matIron);
    rearBar.position.set(gx, grateY, -grateD * 0.5);
    const leftBar = makeMesh(`stove_grate_outer_${sideTag}`, makeRoundedBox(grateBarT, grateBarH, grateD + grateBarT, 0.005 * S, 1, 2.5), matIron);
    leftBar.position.set(gx - grateW * 0.5, grateY, 0);
    const rightBar = makeMesh(`stove_grate_inner_${sideTag}`, makeRoundedBox(grateBarT, grateBarH, grateD + grateBarT, 0.005 * S, 1, 2.5), matIron);
    rightBar.position.set(gx + grateW * 0.5, grateY, 0);
    const midBar = makeMesh(`stove_grate_mid_${sideTag}`, makeRoundedBox(grateW - grateBarT, grateBarH * 0.85, grateBarT * 0.9, 0.004 * S, 1, 2.5), matIron);
    midBar.position.set(gx, grateY - 0.001 * S, 0);
    animGroup.add(frontBar, rearBar, leftBar, rightBar, midBar);

    // 4 rubber grate feet resting cleanly on pan floor
    for (const fx of [-1, 1]) {
      for (const fz of [-1, 1]) {
        const gFoot = makeMesh(`stove_grate_foot_${sideTag}_${fx > 0 ? 1 : 0}_${fz > 0 ? 1 : 0}`, makeRoundedBox(0.018 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.4), matIron);
        gFoot.position.set(gx + fx * (grateW * 0.5 - 0.012 * S), panFloorY + 0.011 * S, fz * (grateD * 0.5 - 0.012 * S));
        animGroup.add(gFoot);
      }
    }

    // Diagonal spider pot-support fingers per burner
    for (const bz of [L.stoveD * 0.20, -L.stoveD * 0.20]) {
      const bTag = bz > 0 ? 'f' : 'b';
      for (const [fIdx, ang] of [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75].entries()) {
        const rIn = 0.042 * S;
        const rOut = Math.min(grateW * 0.46, grateD * 0.24);
        makeStrutBetween(
          `stove_grate_finger_${sideTag}_${bTag}_${fIdx + 1}`,
          [gx + Math.cos(ang) * rIn, grateY + 0.002 * S, bz + Math.sin(ang) * rIn],
          [gx + Math.cos(ang) * rOut, grateY - 0.001 * S, bz + Math.sin(ang) * rOut],
          0.007 * S,
          matIron,
          { parent: animGroup, embed: 0.006 * S, radialSeg: 6 }
        );
      }
    }
  }

  // 7. Optional Backsplash Console + Vintage Timer Clock + Asymmetric Utensil Rail
  let backsplashMesh = null;
  if (L.hasBacksplash) {
    const bsZ = -L.stoveD * 0.5 + L.backsplashD * 0.5;
    const bsY = L.deckY + L.backsplashH * 0.5 - 0.010 * S;
    backsplashMesh = markNamedPart(makeMesh(
      'stove_backsplash_console',
      bakeConvexEdgeHighlight(makeRoundedBox(L.stoveW + 0.008 * S, L.backsplashH, L.backsplashD, 0.016 * S, 2, L.smoothness)),
      matBody
    ));
    backsplashMesh.position.set(0, bsY, bsZ);
    const bsTopCap = makeMesh(
      'stove_backsplash_cap',
      bakeConvexEdgeHighlight(makeRoundedBox(L.stoveW + 0.016 * S, 0.022 * S, L.backsplashD + 0.014 * S, 0.008 * S, 2, 2.5)),
      matHardware
    );
    bsTopCap.position.set(0, L.deckY + L.backsplashH - 0.004 * S, bsZ);
    animGroup.add(backsplashMesh, bsTopCap);

    // Center vintage analog timer dial bezel + circular backlit clock decal
    const rClock = 0.056 * S;
    const clockBezel = markNamedPart(makeMesh('stove_timer_bezel', makeLatheProfile([
      [0, 0], [rClock * 1.15, 0], [rClock * 1.08, 0.018 * S], [0, 0.018 * S]
    ], 18), matHardware));
    clockBezel.rotation.x = Math.PI * 0.5;
    clockBezel.position.set(0, bsY + 0.010 * S, bsZ + L.backsplashD * 0.5 - 0.004 * S);
    animGroup.add(clockBezel);

    const matClockDecal = makeCanvasDecal('mat_stove_timer_clock', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.44;
      ctx2d.fillStyle = '#FFF8E8';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#2E333B';
      ctx2d.lineWidth = 6;
      ctx2d.stroke();
      for (let t = 0; t < 12; t++) {
        const a = (t / 12) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * rad * 0.76, cy + Math.sin(a) * rad * 0.76);
        ctx2d.lineTo(cx + Math.cos(a) * rad * 0.90, cy + Math.sin(a) * rad * 0.90);
        ctx2d.lineWidth = t % 3 === 0 ? 5 : 3;
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + rad * 0.45, cy - rad * 0.35);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#2E333B';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx - rad * 0.25, cy - rad * 0.55);
      ctx2d.stroke();
    }, {
      size: 256,
      clipCircle: true,
      roughness: 0.16,
      metalness: 0.05,
      dayEmissive: '#FFF2CC',
      dayEmissiveIntensity: 0.06,
      nightEmissive: '#FFE4A8',
      nightEmissiveIntensity: 0.65
    });
    mountSurfaceDecal('stove_timer_face', clockBezel, matClockDecal, [rClock * 1.82, rClock * 1.82], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    // Asymmetric hero accent: right-side brass utensil rail with 2 hanging hooks
    const railX0 = L.stoveW * 0.14;
    const railX1 = L.stoveW * 0.42;
    const railY = bsY + 0.036 * S;
    const railZ = bsZ + L.backsplashD * 0.5 + 0.022 * S;
    makeStrutBetween('stove_utensil_rail', [railX0, railY, railZ], [railX1, railY, railZ], 0.0065 * S, matHardware, { parent: animGroup, embed: 0.004 * S });
    for (const [hIdx, hx] of [railX0, railX1].entries()) {
      makeStrutBetween(`stove_rail_bracket_${hIdx + 1}`, [hx, railY, bsZ + L.backsplashD * 0.45], [hx, railY, railZ], 0.006 * S, matHardware, { parent: animGroup, embed: 0.005 * S });
    }
    for (const [kIdx, kx] of [railX0 + 0.06 * S, railX1 - 0.06 * S].entries()) {
      const hook = makeMesh(`stove_utensil_hook_${kIdx + 1}`, new THREE.TorusGeometry(0.012 * S, 0.0035 * S, 6, 10, Math.PI * 1.35), matHardware);
      hook.position.set(kx, railY - 0.016 * S, railZ);
      hook.rotation.z = -Math.PI * 0.3;
      animGroup.add(hook);
    }
  }

  // 8. Standard Sockets & Colliders
  addSocket('tabletop_center', animGroup, [0, L.grateTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.ovenBotY + L.ovenH * 0.58 + 0.006 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.stoveW * 0.25, L.grateTopY, L.stoveD * 0.20], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.stoveW * 0.25, L.grateTopY, L.stoveD * 0.20], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, ovenCavity, fasciaMesh, cooktopMesh], {
    name: 'col_stove_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (backsplashMesh) {
    addAutoCollider(backsplashMesh, {
      name: 'col_stove_backsplash',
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