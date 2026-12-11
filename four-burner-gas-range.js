// Asset: four_burner_gas_range | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Primary: recessed hollow oven + warming drawer + 4-burner cast-iron cooktop + optional backsplash

export const meta = {
  id: 'four_burner_gas_range',
  name: 'Four Burner Gas Range',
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
  affordances: ['kitchen_appliance', 'cooking_station', 'openable_oven', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['kitchen', 'stove', 'range', 'oven', 'appliance', 'interior', 'cooking'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of cooktop grates for large griddle or stockpot placement',
    interior_socket: 'Center of hollow oven cavity on main wire rack for baking trays or roasters',
    slot_1: 'Front-left power burner grate center for skillets or pots',
    slot_2: 'Front-right simmer burner grate center for saucepans or kettles',
    slot_3: 'Rear-left simmer burner grate center for saucepans',
    slot_4: 'Rear-right power burner grate center for stockpots'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stainless_pro',
      options: ['stainless_pro', 'retro_cream', 'obsidian_chef']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rangeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.64,
      max: 0.94,
      step: 0.06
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
      step: 0.2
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
      label: 'Stainless Pro Range',
      values: { colorway: 'stainless_pro', accentColor: '', rangeWidth: 0.76, hasBacksplash: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Retro Slide-In',
      values: { colorway: 'retro_cream', accentColor: '', rangeWidth: 0.64, hasBacksplash: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Grand Chef Open Oven',
      values: { colorway: 'obsidian_chef', accentColor: '', rangeWidth: 0.94, hasBacksplash: true, openAmount: 0.7, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Midnight Simmer Mode',
      values: { colorway: 'obsidian_chef', accentColor: '#00E5FF', rangeWidth: 0.82, hasBacksplash: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Cream Island Range',
      values: { colorway: 'retro_cream', accentColor: '#FF9E2C', rangeWidth: 0.88, hasBacksplash: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'kitchen_range_hood',
    'cast_iron_skillet',
    'kitchen_island_counter',
    'stainless_fridge_freezer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stainless_pro', 'retro_cream', 'obsidian_chef'], 'stainless_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rangeWidth = clamp(options.rangeWidth, 0.64, 0.94, 0.76);
  const hasBacksplash = options.hasBacksplash !== undefined ? Boolean(options.hasBacksplash) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, rangeWidth, hasBacksplash, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    stainless_pro: { body: '#C4CED8', trim: '#DCE4EC', iron: '#272C34', cavity: '#353C48', glass: '#1D2834', flame: '#00C8FF', ovenGlow: '#FF9E2C', brass: '#D4A24C' },
    retro_cream:   { body: '#F0E4CE', trim: '#D4A24C', iron: '#2A2D33', cavity: '#3A3E46', glass: '#242A32', flame: '#2FA8FF', ovenGlow: '#FFB347', brass: '#C89238' },
    obsidian_chef: { body: '#2E343E', trim: '#C8A054', iron: '#1E2228', cavity: '#262C35', glass: '#161F2A', flame: '#00E5FF', ovenGlow: '#FF8C24', brass: '#D4A24C' }
  };
  const pal = PALETTES[colorway] || PALETTES.stainless_pro;
  const flameHex = resolveHex(accentColor, pal.flame);
  const bodyRough = colorway === 'retro_cream' ? 0.40 : (colorway === 'obsidian_chef' ? 0.34 : 0.28);
  const bodyMetal = colorway === 'retro_cream' ? 0.06 : (colorway === 'obsidian_chef' ? 0.38 : 0.54);

  const rangeW = rangeWidth * S;
  const rangeD = 0.66 * S;
  const footH = 0.052 * S;
  const drawerSectionH = 0.165 * S;
  const ovenSectionH = 0.445 * S;
  const ctrlSectionH = 0.148 * S;
  const cooktopY = footH + drawerSectionH + ovenSectionH + ctrlSectionH;
  const drawerCenterY = footH + drawerSectionH * 0.5;
  const ovenBotY = footH + drawerSectionH;
  const ovenCenterY = ovenBotY + ovenSectionH * 0.5;
  const ovenTopY = ovenBotY + ovenSectionH;
  const ctrlCenterY = ovenTopY + ctrlSectionH * 0.5;
  const grateH = 0.036 * S;
  const backsplashH = 0.24 * S;
  const backsplashD = 0.095 * S;
  const drawerW = rangeW - 0.09 * S;
  const drawerH = drawerSectionH - 0.032 * S;
  const drawerD = rangeD - 0.12 * S;
  const drawerStroke = 0.28 * S;
  const burnerOffX = rangeW * 0.235;
  const burnerOffZ = rangeD * 0.195;

  const L = strictLayout({
    S, rangeW, rangeD, footH, drawerSectionH, ovenSectionH, ctrlSectionH,
    cooktopY, drawerCenterY, ovenBotY, ovenCenterY, ovenTopY, ctrlCenterY,
    grateH, backsplashH, backsplashD, drawerW, drawerH, drawerD, drawerStroke,
    burnerOffX, burnerOffZ, hasBacksplash
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const matBody = makeMat('mat_range_body', 'primary_surface', {
    color: pal.body, roughness: bodyRough, metalness: bodyMetal,
    hdrMetalness: colorway === 'retro_cream' ? 0.12 : 0.86,
    clearcoat: colorway === 'retro_cream' ? 0.32 : 0.0,
    microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_range_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_range_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.86, metalness: 0.14, microKind: 'metal'
  });
  const matCavity = makeMat('mat_range_cavity', 'secondary_trim', {
    color: pal.cavity, roughness: 0.62, metalness: 0.08
  });
  const matBrass = makeMat('mat_range_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_range_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_range_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.12,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matOvenGlow = makeMat('mat_range_oven_glow', 'emissive_core', {
    color: pal.ovenGlow, roughness: 0.18, metalness: 0.04,
    emissive: pal.ovenGlow, emissiveIntensity: nightMode ? 1.35 : 0.08,
    dayEmissive: pal.ovenGlow, dayEmissiveIntensity: 0.08,
    nightEmissive: pal.ovenGlow, nightEmissiveIntensity: 1.35
  });

  const matClockDecal = makeCanvasDecal('mat_range_clock_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E151C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A3E52';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('18:45', w * 0.34, h * 0.52, w * 0.46);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('375F', w * 0.78, h * 0.52, w * 0.32);
  }, {
    width: 256, height: 96, roughness: 0.16, metalness: 0.05, transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
  });

  const matSpecDecal = makeCanvasDecal('mat_range_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6E9EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A313C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E242C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('GAS RANGE 4B', w * 0.5, 42, w - 32);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(22, 60, w - 44, 24);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('SHUT OFF VALVE', w * 0.5, 77, w - 52);
    ctx2d.fillStyle = '#38404C';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('240V / NG 4-BURNER', w * 0.5, 108, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stainless_pro;
    const fHex = rHex(applied.accentColor, p.flame);
    const isCream = applied.colorway === 'retro_cream';
    const isObs = applied.colorway === 'obsidian_chef';
    if (matByName.mat_range_body) {
      matByName.mat_range_body.color.set(p.body);
      setBasePbr(matByName.mat_range_body, {
        roughness: isCream ? 0.40 : (isObs ? 0.34 : 0.28),
        metalness: isCream ? 0.06 : (isObs ? 0.38 : 0.54),
        hdrMetalness: isCream ? 0.12 : 0.86
      });
    }
    if (matByName.mat_range_trim) matByName.mat_range_trim.color.set(p.trim);
    if (matByName.mat_range_iron) matByName.mat_range_iron.color.set(p.iron);
    if (matByName.mat_range_cavity) matByName.mat_range_cavity.color.set(p.cavity);
    if (matByName.mat_range_brass) matByName.mat_range_brass.color.set(p.brass);
    if (matByName.mat_range_flame) {
      matByName.mat_range_flame.color.set(fHex);
      setDayEmissive(matByName.mat_range_flame, fHex, 0.12);
      setNightEmissive(matByName.mat_range_flame, fHex, 1.45);
    }
    if (matByName.mat_range_oven_glow) {
      matByName.mat_range_oven_glow.color.set(p.ovenGlow);
      setDayEmissive(matByName.mat_range_oven_glow, p.ovenGlow, 0.08);
      setNightEmissive(matByName.mat_range_oven_glow, p.ovenGlow, 1.35);
    }
    if (matByName.mat_range_clock_decal) {
      setDayEmissive(matByName.mat_range_clock_decal, '#00E5FF', 0.22);
      setNightEmissive(matByName.mat_range_clock_decal, '#00E5FF', 1.15);
    }
  });

  // 1. Leveling feet (watertight lathe profiles embedded into chassis)
  const footGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.012 * S],
    [0.018 * S, 0.024 * S], [0.022 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`range_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.rangeW * 0.5 - 0.075 * S), 0, sz * (L.rangeD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Lower warming-drawer housing (true recessed bay)
  const lowerCarcassGeo = makeRecessedPanel(
    L.rangeW, L.drawerSectionH, L.rangeD,
    0.040 * S, L.rangeD * 0.72, 0.012 * S, { upAxis: '+z' }
  );
  const lowerCarcass = markNamedPart(makeMesh('range_lower_carcass', lowerCarcassGeo, matBody));
  lowerCarcass.position.set(0, L.drawerCenterY, 0);
  animGroup.add(lowerCarcass);
  lowerCarcassGeo.dispose();

  // 3. Warming drawer prismatic slide assembly
  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_warming_pivot', animGroup, [0, L.drawerCenterY, L.rangeD * 0.5 - 0.018 * S],
    { role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: 0 }
  ));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_warming_offset', { pos: [0, 0, 0] });
  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('range_warming_drawer_box', drawerBoxGeo, matCavity));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rangeW - 0.028 * S, L.drawerH + 0.012 * S, 0.026 * S, 0.008 * S, 2, smooth));
  const drawerFront = makeMesh('range_warming_drawer_front', drawerFrontGeo, matBody);
  drawerFront.position.set(0, 0, 0.016 * S);
  drawerFrontGeo.dispose();

  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rangeW * 0.44, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const drawerPull = makeMesh('range_warming_drawer_pull', drawerPullGeo, matTrim);
  drawerPull.position.set(0, L.drawerH * 0.18, 0.036 * S);
  drawerPullGeo.dispose();
  drawerOff.add(drawerBox, drawerFront, drawerPull);

  // 4. Hollow oven carcass (true +Z recessed cavity — zero blind sealed door)
  const ovenCarcassGeo = makeRecessedPanel(
    L.rangeW, L.ovenSectionH, L.rangeD,
    0.052 * S, L.rangeD * 0.74, 0.012 * S, { upAxis: '+z' }
  );
  const ovenCarcass = markNamedPart(makeMesh('range_oven_carcass', ovenCarcassGeo, matBody));
  ovenCarcass.position.set(0, L.ovenCenterY, 0);
  animGroup.add(ovenCarcass);
  ovenCarcassGeo.dispose();

  // Oven cavity dark liner floor, interior racks, broiler element & oven lamp
  const cavityInnerW = L.rangeW - 0.13 * S;
  const cavityInnerD = L.rangeD * 0.66;
  const cavityFloor = makeMesh('range_oven_floor_liner', makeRoundedBox(cavityInnerW, 0.014 * S, cavityInnerD, 0.004 * S, 1, 2.5), matCavity);
  cavityFloor.position.set(0, L.ovenBotY + 0.058 * S, 0.02 * S);
  animGroup.add(cavityFloor);

  for (const [rIdx, ry] of [[1, L.ovenCenterY - 0.045 * S], [2, L.ovenCenterY + 0.068 * S]]) {
    const rackFrame = makeMesh(`range_oven_rack_${rIdx}`, makeRoundedBox(cavityInnerW - 0.016 * S, 0.008 * S, cavityInnerD - 0.04 * S, 0.003 * S, 1, 2.5), matTrim);
    rackFrame.position.set(0, ry, 0.015 * S);
    animGroup.add(rackFrame);
  }

  const broilerPts = [
    [-cavityInnerW * 0.34, L.ovenBotY + 0.078 * S, -cavityInnerD * 0.36],
    [-cavityInnerW * 0.34, L.ovenBotY + 0.078 * S, cavityInnerD * 0.28],
    [0, L.ovenBotY + 0.078 * S, cavityInnerD * 0.32],
    [cavityInnerW * 0.34, L.ovenBotY + 0.078 * S, cavityInnerD * 0.28],
    [cavityInnerW * 0.34, L.ovenBotY + 0.078 * S, -cavityInnerD * 0.36]
  ];
  const broilerMesh = makeMesh('range_oven_broiler_coil', makeTaperedTube(broilerPts, 0.008 * S, 16, 6), matOvenGlow, false);
  const ovenLamp = makeMesh('range_oven_interior_lamp', new THREE.SphereGeometry(0.026 * S, 10, 8), matOvenGlow, false);
  ovenLamp.position.set(0, L.ovenTopY - 0.075 * S, -cavityInnerD * 0.34);
  animGroup.add(broilerMesh, ovenLamp);

  // 5. Articulated drop-down front oven door (hinged at bottom edge, opens +X forward)
  const doorPivot = markNamedPart(mountPivotAtLocal(
    'oven_door_pivot', animGroup, [0, L.ovenBotY + 0.010 * S, L.rangeD * 0.5 + 0.006 * S],
    { role: 'oven_door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 82] }, defaultOpenRatio: openAmount }
  ));
  const doorOff = makeOffsetGroup(doorPivot, 'oven_door_offset', { rot: [openAmount * 1.28, 0, 0] });

  const doorW = L.rangeW - 0.024 * S;
  const doorH = L.ovenSectionH - 0.018 * S;
  const doorThick = 0.036 * S;
  const railW = 0.088 * S;
  const topRailH = 0.095 * S;
  const botRailH = 0.078 * S;
  const winW = doorW - railW * 2;
  const winH = doorH - topRailH - botRailH;
  const winCenterY = botRailH + winH * 0.5;

  const doorTopRail = markNamedPart(makeMesh('oven_door_top_rail', bakeConvexEdgeHighlight(makeRoundedBox(doorW, topRailH, doorThick, 0.009 * S, 2, smooth)), matBody));
  doorTopRail.position.set(0, doorH - topRailH * 0.5, doorThick * 0.5);
  const doorBotRail = makeMesh('oven_door_bot_rail', bakeConvexEdgeHighlight(makeRoundedBox(doorW, botRailH, doorThick, 0.009 * S, 2, smooth)), matBody);
  doorBotRail.position.set(0, botRailH * 0.5, doorThick * 0.5);
  doorOff.add(doorTopRail, doorBotRail);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideRail = makeMesh(`oven_door_side_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(railW, winH, doorThick - 0.006 * S, 0.007 * S, 2, smooth)), matBody);
    sideRail.position.set(sx * (doorW * 0.5 - railW * 0.5), winCenterY, doorThick * 0.5);
    const hingeKnuckle = makeMesh(`oven_door_hinge_${tag}`, makeRoundedBox(0.028 * S, 0.032 * S, 0.034 * S, 0.006 * S, 1, 2.6), matIron);
    hingeKnuckle.position.set(sx * (doorW * 0.40), 0.012 * S, 0.004 * S);
    doorOff.add(sideRail, hingeKnuckle);
  }

  const winBezel = makeMesh('oven_door_window_bezel', makeRecessedPanel(winW + 0.016 * S, winH + 0.016 * S, 0.016 * S, 0.012 * S, 0.010 * S, 0.004 * S, { omitBack: true }), matIron);
  winBezel.position.set(0, winCenterY, doorThick * 0.5 + 0.004 * S);
  const winGlass = markNamedPart(makeMesh('oven_door_window_glass', makeRoundedBox(winW - 0.006 * S, winH - 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.8), matGlass, false));
  winGlass.position.set(0, winCenterY, doorThick * 0.5);
  doorOff.add(winBezel, winGlass);

  // Heavy tubular oven door handle
  const handleY = doorH - topRailH * 0.46;
  const handleHalfW = doorW * 0.36;
  const handleBarGeo = makeLatheProfile([
    [0, -handleHalfW], [0.013 * S, -handleHalfW], [0.013 * S, handleHalfW], [0, handleHalfW]
  ], 10);
  const handleBar = markNamedPart(makeMesh('oven_door_handle_bar', handleBarGeo, matTrim));
  handleBar.rotation.z = -Math.PI * 0.5;
  handleBar.position.set(0, handleY, doorThick + 0.044 * S);
  doorOff.add(handleBar);
  handleBarGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `oven_door_handle_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * (handleHalfW - 0.025 * S), handleY, doorThick - 0.006 * S],
      [sx * (handleHalfW - 0.025 * S), handleY, doorThick + 0.044 * S],
      0.011 * S, matTrim, { parent: doorOff, embed: 0.008 * S }
    );
  }

  // 6. Upper control manifold & 5 tactile rotary knobs
  const ctrlPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rangeW + 0.008 * S, L.ctrlSectionH, L.rangeD + 0.018 * S, 0.016 * S, 2, smooth));
  const ctrlPanel = markNamedPart(makeMesh('range_control_manifold', ctrlPanelGeo, matBody));
  ctrlPanel.position.set(0, L.ctrlCenterY, 0.006 * S);
  animGroup.add(ctrlPanel);
  ctrlPanelGeo.dispose();

  const knobBezelGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.026 * S, 0.010 * S], [0, 0.010 * S]
  ], 12);
  const knobBodyGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.012 * S], [0.020 * S, 0.032 * S], [0, 0.034 * S]
  ], 12);
  const knobPointerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.6));
  const knobSpan = L.rangeW * 0.74;
  for (let i = 0; i < 5; i++) {
    const kx = -knobSpan * 0.5 + (knobSpan / 4) * i;
    const isCenterOven = i === 2;
    const kScale = isCenterOven ? 1.18 : 1.0;
    const bezel = makeMesh(`range_knob_bezel_${i + 1}`, knobBezelGeo, matIron);
    bezel.rotation.x = Math.PI * 0.5;
    bezel.scale.set(kScale, 1, kScale);
    bezel.position.set(kx, L.ctrlCenterY - 0.004 * S, L.rangeD * 0.5 + 0.014 * S);
    const knob = markNamedPart(makeMesh(`range_knob_${i + 1}`, knobBodyGeo, isCenterOven ? matBrass : matTrim));
    knob.rotation.x = Math.PI * 0.5;
    knob.scale.set(kScale, 1, kScale);
    knob.position.set(kx, L.ctrlCenterY - 0.004 * S, L.rangeD * 0.5 + 0.020 * S);
    const pointer = makeMesh(`range_knob_ptr_${i + 1}`, knobPointerGeo, matIron);
    pointer.position.set(kx, L.ctrlCenterY + 0.003 * S, L.rangeD * 0.5 + 0.052 * S);
    animGroup.add(bezel, knob, pointer);
  }
  knobBezelGeo.dispose(); knobBodyGeo.dispose(); knobPointerGeo.dispose();

  for (const [ledIdx, lx] of [[1, -L.rangeW * 0.42], [2, L.rangeW * 0.42]]) {
    const led = makeMesh(`range_pilot_led_${ledIdx}`, new THREE.SphereGeometry(0.009 * S, 8, 6), ledIdx === 1 ? matFlame : matOvenGlow, false);
    led.position.set(lx, L.ctrlCenterY + 0.028 * S, L.rangeD * 0.5 + 0.016 * S);
    animGroup.add(led);
  }

  // 7. Recessed cooktop spill pan, 4 gas burners & twin cast-iron grates
  const spillW = L.rangeW - 0.055 * S;
  const spillD = L.rangeD - 0.095 * S;
  const spillPanGeo = makeRecessedPanel(spillW, 0.026 * S, spillD, 0.028 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' });
  const spillPan = markNamedPart(makeMesh('range_cooktop_spill_pan', spillPanGeo, matIron));
  spillPan.position.set(0, L.cooktopY + 0.005 * S, 0.012 * S);
  animGroup.add(spillPan);
  spillPanGeo.dispose();

  const burnerConfigs = [
    { id: 1, x: -L.burnerOffX, z: L.burnerOffZ, rBurner: 0.064 * S },
    { id: 2, x: L.burnerOffX, z: L.burnerOffZ, rBurner: 0.052 * S },
    { id: 3, x: -L.burnerOffX, z: -L.burnerOffZ + 0.02 * S, rBurner: 0.052 * S },
    { id: 4, x: L.burnerOffX, z: -L.burnerOffZ + 0.02 * S, rBurner: 0.062 * S }
  ];

  for (const b of burnerConfigs) {
    const baseGeo = makeLatheProfile([
      [0, 0], [b.rBurner * 0.96, 0], [b.rBurner * 0.86, 0.018 * S],
      [b.rBurner * 0.92, 0.024 * S], [0, 0.024 * S]
    ], 14);
    const capGeo = makeLatheProfile([
      [0, 0], [b.rBurner * 1.02, 0], [b.rBurner * 0.98, 0.008 * S],
      [b.rBurner * 0.55, 0.011 * S], [0, 0.012 * S]
    ], 14);
    const bBase = makeMesh(`range_burner_base_${b.id}`, baseGeo, matTrim);
    bBase.position.set(b.x, L.cooktopY + 0.002 * S, b.z);
    const bCap = markNamedPart(makeMesh(`range_burner_cap_${b.id}`, capGeo, matIron));
    bCap.position.set(b.x, L.cooktopY + 0.024 * S, b.z);
    const flameRing = makeMesh(`range_burner_flame_${b.id}`, new THREE.TorusGeometry(b.rBurner * 0.94, 0.007 * S, 6, 16), matFlame, false);
    flameRing.rotation.x = Math.PI * 0.5;
    flameRing.position.set(b.x, L.cooktopY + 0.021 * S, b.z);
    animGroup.add(bBase, bCap, flameRing);
    baseGeo.dispose(); capGeo.dispose();
  }

  // Twin heavy cast-iron grates (left & right pair)
  const grateW = spillW * 0.46;
  const grateD = spillD - 0.05 * S;
  const grateTopY = L.cooktopY + L.grateH;
  const grateRailH = 0.014 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const gx = sx * L.burnerOffX;
    const gz = 0.012 * S;
    for (const sz of [-1, 1]) {
      const railZ = makeMesh(`range_grate_${tag}_rail_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(grateW, grateRailH, 0.016 * S, 0.004 * S, 1, 2.5), matIron);
      railZ.position.set(gx, grateTopY - grateRailH * 0.5, gz + sz * (grateD * 0.5 - 0.008 * S));
      animGroup.add(railZ);
    }
    for (const ex of [-1, 1]) {
      const railX = makeMesh(`range_grate_${tag}_side_${ex > 0 ? 'o' : 'i'}`, makeRoundedBox(0.016 * S, grateRailH - 0.003 * S, grateD - 0.024 * S, 0.003 * S, 1, 2.5), matIron);
      railX.position.set(gx + ex * (grateW * 0.5 - 0.008 * S), grateTopY - grateRailH * 0.5 - 0.001 * S, gz);
      animGroup.add(railX);
      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `range_grate_${tag}_leg_${ex > 0 ? 'o' : 'i'}_${sz > 0 ? 'f' : 'b'}`,
          [gx + ex * (grateW * 0.5 - 0.014 * S), L.cooktopY + 0.002 * S, gz + sz * (grateD * 0.5 - 0.014 * S)],
          [gx + ex * (grateW * 0.5 - 0.014 * S), grateTopY - 0.006 * S, gz + sz * (grateD * 0.5 - 0.014 * S)],
          0.007 * S, matIron, { parent: animGroup, embed: 0.004 * S }
        );
      }
    }
    const midBar = makeMesh(`range_grate_${tag}_midbar`, makeRoundedBox(grateW - 0.024 * S, grateRailH - 0.003 * S, 0.014 * S, 0.003 * S, 1, 2.5), matIron);
    midBar.position.set(gx, grateTopY - grateRailH * 0.5 - 0.001 * S, gz);
    animGroup.add(midBar);

    const sideBurners = burnerConfigs.filter((b) => Math.sign(b.x) === sx);
    for (const b of sideBurners) {
      for (const [fIdx, dx, dz] of [[1, -1, -1], [2, 1, -1], [3, -1, 1], [4, 1, 1]]) {
        makeStrutBetween(
          `range_grate_finger_${b.id}_${fIdx}`,
          [gx + dx * (grateW * 0.45), grateTopY - 0.005 * S, b.z + dz * (grateD * 0.23)],
          [b.x + dx * (b.rBurner * 0.42), grateTopY - 0.004 * S, b.z + dz * (b.rBurner * 0.42)],
          0.006 * S, matIron, { parent: animGroup, embed: 0.004 * S }
        );
      }
    }
  }

  // 8. Optional backsplash control riser (structure knob) vs low-profile island vent strip
  if (L.hasBacksplash) {
    const bsY = L.cooktopY + L.backsplashH * 0.5 - 0.006 * S;
    const bsZ = -L.rangeD * 0.5 + L.backsplashD * 0.5;
    const bsBody = markNamedPart(makeMesh('range_backsplash_body', makeRoundedBox(L.rangeW, L.backsplashH, L.backsplashD, 0.014 * S, 2, smooth), matBody));
    bsBody.position.set(0, bsY, bsZ);
    const bsCap = makeMesh('range_backsplash_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.rangeW + 0.012 * S, 0.022 * S, L.backsplashD + 0.014 * S, 0.008 * S, 2, smooth)), matTrim);
    bsCap.position.set(0, L.cooktopY + L.backsplashH - 0.004 * S, bsZ + 0.004 * S);
    animGroup.add(bsBody, bsCap);

    const clockBezel = markNamedPart(makeMesh('range_timer_bezel', makeRecessedPanel(0.24 * S, 0.092 * S, 0.022 * S, 0.014 * S, 0.012 * S, 0.004 * S), matIron));
    clockBezel.position.set(0, bsY + 0.012 * S, bsZ + L.backsplashD * 0.5 + 0.004 * S);
    animGroup.add(clockBezel);
    mountSurfaceDecal('range_timer_display', clockBezel, matClockDecal, [0.205 * S, 0.062 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    for (const sx of [-1, 1]) {
      const ventGrille = makeMesh(`range_backsplash_vent_${sx > 0 ? 'l' : 'r'}`, makeRecessedPanel(L.rangeW * 0.24, 0.044 * S, 0.016 * S, 0.008 * S, 0.010 * S, 0.003 * S), matIron);
      ventGrille.position.set(sx * (L.rangeW * 0.30), L.cooktopY + 0.036 * S, bsZ + L.backsplashD * 0.5 + 0.002 * S);
      animGroup.add(ventGrille);
    }
  } else {
    const islandTrim = markNamedPart(makeMesh('range_island_vent_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.rangeW - 0.02 * S, 0.032 * S, 0.068 * S, 0.008 * S, 2, smooth)), matTrim));
    islandTrim.position.set(0, L.cooktopY + 0.014 * S, -L.rangeD * 0.5 + 0.038 * S);
    animGroup.add(islandTrim);
  }

  // 9. Back-3/4 utility detail (recessed service panel, gas manifold valve & spec plate)
  const rearPanel = markNamedPart(makeMesh('range_rear_service_panel', makeRecessedPanel(L.rangeW * 0.78, L.ovenSectionH * 0.84, 0.024 * S, 0.024 * S, 0.014 * S, 0.005 * S), matCavity));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.ovenCenterY, -L.rangeD * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);

  mountSurfaceDecal('range_rear_spec_plate', rearPanel, matSpecDecal, [0.22 * S, 0.11 * S], {
    face: '+z', offsetUV: [-0.12 * S, 0.04 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const gasPipePts = [
    [L.rangeW * 0.26, L.ovenBotY + 0.08 * S, -L.rangeD * 0.5 + 0.01 * S],
    [L.rangeW * 0.26, L.ovenBotY + 0.08 * S, -L.rangeD * 0.5 - 0.048 * S],
    [L.rangeW * 0.26, L.footH + 0.06 * S, -L.rangeD * 0.5 - 0.048 * S],
    [L.rangeW * 0.26, L.footH + 0.06 * S, -L.rangeD * 0.5 - 0.01 * S]
  ];
  const gasPipe = makeMesh('range_rear_gas_manifold', makeTaperedTube(gasPipePts, 0.014 * S, 14, 8), matBrass);
  const gasValve = makeMesh('range_rear_gas_valve', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.6)), matIron);
  gasValve.position.set(L.rangeW * 0.26, L.ovenBotY + 0.02 * S, -L.rangeD * 0.5 - 0.062 * S);
  animGroup.add(gasPipe, gasValve);

  // 10. Sockets & Analytical Physics Collider
  addSocket('tabletop_center', animGroup, [0, grateTopY, 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.ovenCenterY - 0.035 * S, 0.015 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  for (const b of burnerConfigs) {
    addSocket(`slot_${b.id}`, animGroup, [b.x, grateTopY, b.z], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_gas_range_body',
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