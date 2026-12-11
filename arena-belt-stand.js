// Asset: arena_belt_stand | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Championship arena title belt display stand with sliding gear drawer, velvet bolster cradle, sculpted belt, and hinged glass vitrine hood.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'arena_belt_stand',
  name: 'Arena Belt Stand',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'storage_display_case', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['arena', 'belt', 'stand', 'trophy', 'championship', 'gym', 'display', 'pedestal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of velvet belt cradle for championship belts or trophies',
    interior_socket: 'Inside sliding front gear drawer for spare side plates or hand wraps',
    top_stack: 'Top center of display hood or pedestal deck for small spotlight props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'championship_gold',
      options: ['championship_gold', 'iron_octagon', 'neon_pro_league']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.82,
      max: 1.18,
      step: 0.04
    },
    displayConfig: {
      type: 'select',
      group: 'structure',
      default: 'belt_with_hood',
      options: ['belt_with_hood', 'belt_open_air', 'empty_pedestal']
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Championship Title Stand',
      values: { colorway: 'championship_gold', accentColor: '', standHeight: 0.96, displayConfig: 'belt_with_hood', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Pedestal',
      values: { colorway: 'iron_octagon', accentColor: '', standHeight: 0.82, displayConfig: 'empty_pedestal', openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Main-Event Showcase',
      values: { colorway: 'championship_gold', accentColor: '', standHeight: 1.18, displayConfig: 'belt_with_hood', openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Spotlight Arena Reveal',
      values: { colorway: 'neon_pro_league', accentColor: '#00E5FF', standHeight: 1.00, displayConfig: 'belt_with_hood', openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Air Weigh-In Stand',
      values: { colorway: 'iron_octagon', accentColor: '#FF9E2C', standHeight: 0.92, displayConfig: 'belt_open_air', openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'championship_boxing_ring',
    'arena_corner_stool',
    'heavy_punching_bag_rack',
    'gym_trophy_locker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['championship_gold', 'iron_octagon', 'neon_pro_league'], 'championship_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.82, 1.18, 0.96);
  const displayConfig = pick(options.displayConfig, ['belt_with_hood', 'belt_open_air', 'empty_pedestal'], 'belt_with_hood');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, displayConfig, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    championship_gold: {
      body: '#2C323B', trim: '#D4A24C', steel: '#98A4B2', rubber: '#22262C',
      velvet: '#8E1E2B', leather: '#2A1D17', glow: '#FF9E2C', gem: '#C93B4B'
    },
    iron_octagon: {
      body: '#353B45', trim: '#C6B07B', steel: '#B4C0CC', rubber: '#1F2329',
      velvet: '#2A3E59', leather: '#3A281E', glow: '#FF9E2C', gem: '#FF3B6B'
    },
    neon_pro_league: {
      body: '#242A36', trim: '#E0B24C', steel: '#A8B8C8', rubber: '#1C2028',
      velvet: '#28326B', leather: '#232630', glow: '#00E5FF', gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.championship_gold;
  const glowHex = resolveHex(accentColor, pal.glow);
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const hasBelt = displayConfig !== 'empty_pedestal';
  const hasGlassHood = displayConfig === 'belt_with_hood';
  const sm = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
  const footH = 0.036 * S;
  const plinthH = 0.105 * S;
  const plinthW = 0.72 * S;
  const plinthD = 0.58 * S;
  const deckW = 0.66 * S;
  const deckD = 0.52 * S;
  const deckThick = 0.068 * S;
  const totalStandH = standHeight * S;
  const colW = 0.52 * S;
  const colD = 0.42 * S;
  const colH = Math.max(0.42 * S, totalStandH - footH - plinthH - deckThick);
  const colBotY = footH + plinthH;
  const colCenterY = colBotY + colH * 0.5;
  const deckTopY = colBotY + colH + deckThick;
  const drawerW = colW * 0.68;
  const drawerH = 0.112 * S;
  const drawerD = colD * 0.76;
  const drawerStroke = 0.24 * S;
  const drawerY = colBotY + colH - drawerH * 0.5 - 0.052 * S;
  const cradleBaseH = 0.036 * S;
  const cradleW = 0.46 * S;
  const cradleD = 0.34 * S;
  const rBolsterX = 0.155 * S;
  const rBolsterY = 0.098 * S;
  const bolsterY = deckTopY + cradleBaseH + rBolsterY * 0.92;
  const hoodW = 0.58 * S;
  const hoodD = 0.44 * S;
  const hoodH = 0.36 * S;

  const L = strictLayout({
    S, sm, hasBelt, hasGlassHood,
    footH, plinthH, plinthW, plinthD,
    deckW, deckD, deckThick, totalStandH,
    colW, colD, colH, colBotY, colCenterY, deckTopY,
    drawerW, drawerH, drawerD, drawerStroke, drawerY,
    cradleBaseH, cradleW, cradleD, rBolsterX, rBolsterY, bolsterY,
    hoodW, hoodD, hoodH
  });

  const matBody = makeMat('mat_stand_body', 'primary_surface', {
    color: pal.body, roughness: 0.56, metalness: 0.24, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_belt_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
  });
  const matGold = makeMat('mat_stand_gold', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_stand_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_stand_glass', 'glass_clear', {
    color: '#BEE9FA', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGem = makeMat('mat_belt_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.25 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.championship_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    const gmHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_stand_body) matByName.mat_stand_body.color.set(p.body);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
    if (matByName.mat_belt_leather) matByName.mat_belt_leather.color.set(p.leather);
    if (matByName.mat_stand_gold) matByName.mat_stand_gold.color.set(p.trim);
    if (matByName.mat_stand_steel) matByName.mat_stand_steel.color.set(p.steel);
    if (matByName.mat_stand_glow) {
      matByName.mat_stand_glow.color.set(gHex);
      setDayEmissive(matByName.mat_stand_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_stand_glow, gHex, 1.45);
    }
    if (matByName.mat_belt_gem) {
      matByName.mat_belt_gem.color.set(gmHex);
      setDayEmissive(matByName.mat_belt_gem, gmHex, 0.16);
      setNightEmissive(matByName.mat_belt_gem, gmHex, 1.25);
    }
  });

  // 1. Stepped Heavy Arena Plinth & Rubber Feet
  const plinthLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH * 0.58, L.plinthD, 0.022 * S, 2, L.sm));
  const plinthLow = markNamedPart(makeMesh('stand_plinth_lower', plinthLowGeo, matBody));
  plinthLow.position.set(0, L.footH + L.plinthH * 0.29, 0);
  animGroup.add(plinthLow);
  plinthLowGeo.dispose();

  const plinthUpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.86, L.plinthH * 0.52, L.plinthD * 0.86, 0.018 * S, 2, L.sm, 0.94));
  const plinthUp = markNamedPart(makeMesh('stand_plinth_upper', plinthUpGeo, matSteel));
  plinthUp.position.set(0, L.footH + L.plinthH * 0.74, 0);
  animGroup.add(plinthUp);
  plinthUpGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.056 * S, L.footH * 0.45],
    [0.044 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.plinthH * 0.62, 0.068 * S, 0.012 * S, 1, 2.8));
  const rRivet = 0.010 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`stand_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.082 * S), 0, sz * (L.plinthD * 0.5 - 0.082 * S));
      animGroup.add(foot);

      const gusset = makeMesh(`stand_bumper_${tag}`, gussetGeo, matRubber);
      gusset.position.set(sx * (L.plinthW * 0.5 - 0.022 * S), L.footH + L.plinthH * 0.30, sz * (L.plinthD * 0.5 - 0.022 * S));
      animGroup.add(gusset);

      const rivet = makeMesh(`stand_plinth_rivet_${tag}`, rivetGeo, matGold);
      rivet.position.set(sx * (L.plinthW * 0.42 - 0.018 * S), L.footH + L.plinthH * 0.96, sz * (L.plinthD * 0.42 - 0.018 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose(); gussetGeo.dispose();

  // 2. Main Pedestal Column, Corner Rails, Front Plaque & Rear Service Panel
  const colGeo = makeRoundedBox(L.colW, L.colH + 0.016 * S, L.colD, 0.022 * S, 2, L.sm, 0.96);
  const colMesh = markNamedPart(makeMesh('stand_column', colGeo, matBody));
  colMesh.position.set(0, L.colCenterY, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.colH - 0.02 * S, 0.036 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rail = makeMesh(`stand_corner_rail_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, railGeo, matSteel);
      rail.position.set(sx * (L.colW * 0.5 - 0.012 * S), L.colCenterY, sz * (L.colD * 0.5 - 0.012 * S));
      animGroup.add(rail);
    }
  }
  railGeo.dispose();

  // Front wainscoting & championship nameplate plaque
  const frontBayH = Math.max(0.18 * S, L.colH - L.drawerH - 0.14 * S);
  const frontBayY = L.colBotY + frontBayH * 0.5 + 0.036 * S;
  const frontBayGeo = makeRecessedPanel(L.colW * 0.72, frontBayH, 0.026 * S, 0.024 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const frontBay = makeMesh('stand_front_wainscot', frontBayGeo, matSteel);
  frontBay.position.set(0, frontBayY, L.colD * 0.5 + 0.004 * S);
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  const plaqueW = L.colW * 0.58;
  const plaqueH = Math.min(0.115 * S, frontBayH * 0.62);
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.006 * S, 1, 2.8));
  const plaqueFrame = markNamedPart(makeMesh('stand_front_plaque', plaqueFrameGeo, matGold));
  mountOnBounds(plaqueFrame, frontBay, '+z', 0.003 * S, [0, 0, 0], animGroup);
  plaqueFrameGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#9E7428';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = '#F7D26A';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WORLD CHAMPION', w * 0.5, h * 0.38, w - 76);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('ARENA TITLE BELT', w * 0.5, h * 0.70, w - 90);
  }, { width: 512, height: 224, roughness: 0.30, metalness: 0.32 });
  mountSurfaceDecal('stand_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear service panel, louvers & status LED (BACK 3/4 polish)
  const rearPanelGeo = makeRecessedPanel(L.colW * 0.70, L.colH * 0.72, 0.026 * S, 0.026 * S, 0.015 * S, 0.006 * S, { upAxis: '+z' });
  const rearPanel = markNamedPart(makeMesh('stand_rear_service_panel', rearPanelGeo, matSteel));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.colCenterY, -L.colD * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.colW * 0.50, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`stand_rear_louver_${i + 1}`, louverGeo, matBody);
    louver.position.set(0, L.colBotY + 0.12 * S + i * 0.036 * S, -L.colD * 0.5 - 0.010 * S);
    louver.rotation.x = 0.22;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const rearLed = makeMesh('stand_rear_status_led', new THREE.SphereGeometry(0.012 * S, 8, 6), matGlow, false);
  rearLed.position.set(L.colW * 0.22, L.colBotY + L.colH * 0.74, -L.colD * 0.5 - 0.014 * S);
  animGroup.add(rearLed);

  // 3. Sliding Front Gear Drawer (Mandatory Prismatic Joint)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_gear_pivot', animGroup, [0, L.drawerY, L.colD * 0.5 - 0.012 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('stand_drawer_box', drawerBoxGeo, matVelvet));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.008 * S, 2, L.sm));
  const drawerFront = makeMesh('stand_drawer_front', drawerFrontGeo, matBody);
  drawerFront.position.set(0, 0, 0.008 * S);
  drawerFrontGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const drawerPull = makeMesh('stand_drawer_pull', pullGeo, matGold);
  drawerPull.position.set(0, 0, 0.026 * S);
  pullGeo.dispose();

  const sparePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.032 * S], [0.044 * S, 0.032 * S], [0.052 * S, 0], [0.044 * S, -0.032 * S], [-0.044 * S, -0.032 * S], [-0.052 * S, 0]],
    0.012 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (const sgn of [-1, 1]) {
    const sparePlate = makeMesh(`stand_spare_plate_${sgn > 0 ? 'l' : 'r'}`, sparePlateGeo, matGold);
    sparePlate.position.set(sgn * 0.075 * S, -L.drawerH * 0.24, -L.drawerD * 0.44);
    drawerOff.add(sparePlate);
  }
  sparePlateGeo.dispose();
  drawerOff.add(drawerBox, drawerFront, drawerPull);

  // 4. Upper Display Deck & Corner Uplight Rings
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.deckD, 0.018 * S, 2, L.sm));
  const deckMesh = markNamedPart(makeMesh('stand_display_deck', deckGeo, matBody));
  deckMesh.position.set(0, L.deckTopY - L.deckThick * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const deckTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.016 * S, 0.018 * S, L.deckD + 0.016 * S, 0.008 * S, 1, 2.8));
  const deckTrim = makeMesh('stand_deck_trim', deckTrimGeo, matGold);
  deckTrim.position.set(0, L.deckTopY - L.deckThick + 0.012 * S, 0);
  animGroup.add(deckTrim);
  deckTrimGeo.dispose();

  const rSpot = 0.024 * S;
  const spotBezelGeo = makeLatheProfile([
    [0, 0], [rSpot * 1.18, 0], [rSpot * 1.10, 0.014 * S], [rSpot * 0.78, 0.014 * S], [0, 0.006 * S]
  ], 12);
  const spotLensGeo = new THREE.CylinderGeometry(rSpot * 0.72, rSpot * 0.72, 0.008 * S, 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const ux = sx * (L.deckW * 0.5 - 0.056 * S);
      const uz = sz * (L.deckD * 0.5 - 0.056 * S);
      const bezel = makeMesh(`stand_uplight_bezel_${tag}`, spotBezelGeo, matSteel);
      bezel.position.set(ux, L.deckTopY - 0.002 * S, uz);
      const lens = makeMesh(`stand_uplight_lens_${tag}`, spotLensGeo, matGlow, false);
      lens.position.set(ux, L.deckTopY + 0.010 * S, uz);
      animGroup.add(bezel, lens);
    }
  }
  spotBezelGeo.dispose(); spotLensGeo.dispose();

  // 5. Velvet Belt Display Cradle (Always Present)
  const cradleBaseGeo = makeRoundedBox(L.cradleW, L.cradleBaseH, L.cradleD, 0.012 * S, 2, L.sm);
  const cradleBase = markNamedPart(makeMesh('stand_cradle_base', cradleBaseGeo, matSteel));
  cradleBase.position.set(0, L.deckTopY + L.cradleBaseH * 0.5 - 0.004 * S, 0);
  animGroup.add(cradleBase);
  cradleBaseGeo.dispose();

  const velvetPadGeo = makeRoundedBox(L.cradleW * 0.88, 0.024 * S, L.cradleD * 0.86, 0.010 * S, 2, 2.2);
  const velvetPad = makeMesh('stand_cradle_pad', velvetPadGeo, matVelvet);
  velvetPad.position.set(0, L.deckTopY + L.cradleBaseH + 0.006 * S, 0);
  animGroup.add(velvetPad);
  velvetPadGeo.dispose();

  const bolsterGeo = makeLatheProfile([
    [0, -0.105 * S], [L.rBolsterY * 0.86, -0.105 * S], [L.rBolsterY, -0.075 * S],
    [L.rBolsterY * 1.04, 0], [L.rBolsterY, 0.075 * S], [L.rBolsterY * 0.86, 0.105 * S], [0, 0.105 * S]
  ], 18, [1.45, 1.0, 1.0]);
  const bolster = markNamedPart(makeMesh('stand_velvet_bolster', bolsterGeo, matVelvet));
  bolster.rotation.z = -Math.PI * 0.5;
  bolster.position.set(0, L.bolsterY, -0.012 * S);
  animGroup.add(bolster);
  bolsterGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.095 * S, 0.18 * S, 0.008 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const cheek = makeMesh(`stand_cradle_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matGold);
    cheek.position.set(sgn * (L.cradleW * 0.42), L.deckTopY + L.cradleBaseH + 0.042 * S, -0.010 * S);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // 6. Hero Championship Belt (Toggleable via displayConfig)
  if (L.hasBelt) {
    const beltGroup = makeGroup('championship_belt_assembly');
    beltGroup.position.set(0, L.bolsterY + 0.012 * S, -0.008 * S);
    beltGroup.rotation.x = -0.18;
    animGroup.add(beltGroup);

    const rLoopX = L.rBolsterX * 1.12;
    const rLoopZ = L.rBolsterY * 1.24;
    const strapPts = [];
    const strapSteps = 24;
    for (let i = 0; i < strapSteps; i++) {
      const a = (i / strapSteps) * Math.PI * 2;
      strapPts.push([Math.sin(a) * rLoopX, 0, Math.cos(a) * rLoopZ]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.056 * S, 32, 10, {
      profile: 'strap', aspect: 0.24, closed: true, normalHint: [0, 1, 0]
    });
    const strapMesh = markNamedPart(makeMesh('belt_leather_strap', strapGeo, matLeather));
    beltGroup.add(strapMesh);
    strapGeo.dispose();

    // Ornate Gold Center Main Plate
    const mainPlatePts = [
      [0, 0.098 * S], [0.048 * S, 0.086 * S], [0.092 * S, 0.058 * S],
      [0.098 * S, 0.0], [0.084 * S, -0.062 * S], [0.042 * S, -0.086 * S],
      [0, -0.094 * S], [-0.042 * S, -0.086 * S], [-0.084 * S, -0.062 * S],
      [-0.098 * S, 0.0], [-0.092 * S, 0.058 * S], [-0.048 * S, 0.086 * S]
    ];
    const mainPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mainPlatePts, 0.022 * S, 0.007 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }));
    const mainPlate = markNamedPart(makeMesh('belt_main_plate', mainPlateGeo, matGold));
    mainPlate.position.set(0, 0.004 * S, rLoopZ + 0.008 * S);
    beltGroup.add(mainPlate);
    mainPlateGeo.dispose();

    const matBeltCrest = makeCanvasDecal('mat_belt_crest_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#241B12';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#F7D26A';
      ctx2d.lineWidth = 10;
      ctx2d.stroke();
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F7D26A';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CHAMP', w * 0.5, h * 0.5, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.42 });
    mountSurfaceDecal('belt_main_emblem', mainPlate, matBeltCrest, [0.115 * S, 0.115 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: beltGroup
    });

    const centerGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    const centerGem = makeMesh('belt_center_gem', centerGemGeo, matGem, false);
    centerGem.position.set(0, 0.068 * S, rLoopZ + 0.024 * S);
    beltGroup.add(centerGem);

    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const stud = makeMesh(`belt_main_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matGem, false);
        stud.position.set(sx * 0.068 * S, 0.004 * S + sy * 0.048 * S, rLoopZ + 0.022 * S);
        beltGroup.add(stud);
      }
    }

    // Side Plates (Left & Right)
    const sidePlatePts = [
      [0, 0.056 * S], [0.046 * S, 0.042 * S], [0.052 * S, 0], [0.046 * S, -0.042 * S],
      [0, -0.056 * S], [-0.046 * S, -0.042 * S], [-0.052 * S, 0], [-0.046 * S, 0.042 * S]
    ];
    const sidePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sidePlatePts, 0.016 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const sideGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    for (const sgn of [-1, 1]) {
      const ang = sgn * 0.88;
      const sx = Math.sin(ang) * (rLoopX + 0.006 * S);
      const sz = Math.cos(ang) * (rLoopZ + 0.006 * S);
      const sidePlate = markNamedPart(makeMesh(`belt_side_plate_${sgn > 0 ? 'l' : 'r'}`, sidePlateGeo, matGold));
      sidePlate.position.set(sx, 0, sz);
      sidePlate.rotation.y = ang;
      beltGroup.add(sidePlate);

      const sGem = makeMesh(`belt_side_gem_${sgn > 0 ? 'l' : 'r'}`, sideGemGeo, matGem, false);
      sGem.position.set(Math.sin(ang) * (rLoopX + 0.020 * S), 0, Math.cos(ang) * (rLoopZ + 0.020 * S));
      beltGroup.add(sGem);
    }
    sidePlateGeo.dispose(); sideGemGeo.dispose(); centerGemGeo.dispose();

    // Rear Clasp & Snap Studs (Back-3/4 Polish)
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.072 * S, 0.016 * S, 0.005 * S, 1, 2.8));
    const rearClasp = makeMesh('belt_rear_clasp', claspGeo, matGold);
    rearClasp.position.set(0, 0, -(rLoopZ + 0.008 * S));
    beltGroup.add(rearClasp);
    claspGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const snap = makeMesh(`belt_rear_snap_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
        snap.position.set(sx * 0.028 * S, sy * 0.020 * S, -(rLoopZ + 0.016 * S));
        beltGroup.add(snap);
      }
    }
  }
  rivetGeo.dispose();

  // 7. Hinged Protective Glass Vitrine Hood (Toggleable via displayConfig)
  let topStackHost = animGroup;
  let topStackPos = [0, L.deckTopY + L.cradleBaseH + L.rBolsterY * 1.9, 0];

  if (L.hasGlassHood) {
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.deckTopY, -L.hoodD * 0.5], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-95, 0] },
      defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.12, 0, 0] });
    topStackHost = lidOffset;
    topStackPos = [0, L.hoodH + 0.016 * S, L.hoodD * 0.5];

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.hoodH, 0.022 * S, 0.005 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [0, 1]) {
        const post = makeMesh(`hood_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matSteel);
        post.position.set(sx * (L.hoodW * 0.5 - 0.011 * S), L.hoodH * 0.5, sz * (L.hoodD - 0.022 * S) + 0.011 * S);
        lidOffset.add(post);
      }
    }
    postGeo.dispose();

    const railXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.8));
    const railZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, L.hoodD - 0.022 * S, 0.005 * S, 1, 2.8));
    for (const [ri, rz] of [[1, 0.011 * S], [2, L.hoodD - 0.011 * S]]) {
      const rx = makeMesh(`hood_top_rail_x_${ri}`, railXGeo, matGold);
      rx.position.set(0, L.hoodH + 0.004 * S, rz);
      lidOffset.add(rx);
    }
    for (const sgn of [-1, 1]) {
      const rz = makeMesh(`hood_top_rail_z_${sgn > 0 ? 'l' : 'r'}`, railZGeo, matGold);
      rz.position.set(sgn * (L.hoodW * 0.5 - 0.011 * S), L.hoodH + 0.004 * S, L.hoodD * 0.5);
      lidOffset.add(rz);
    }
    railXGeo.dispose(); railZGeo.dispose();

    const glassThick = 0.008 * S;
    const glassFBGeo = makeRoundedBox(L.hoodW - 0.046 * S, L.hoodH - 0.024 * S, glassThick, 0.002 * S, 1, 2.6);
    const glassLRGeo = makeRoundedBox(glassThick, L.hoodH - 0.024 * S, L.hoodD - 0.046 * S, 0.002 * S, 1, 2.6);
    const glassTopGeo = makeRoundedBox(L.hoodW - 0.046 * S, glassThick, L.hoodD - 0.046 * S, 0.002 * S, 1, 2.6);

    const glassFront = markNamedPart(makeMesh('hood_glass_front', glassFBGeo, matGlass, false));
    glassFront.position.set(0, L.hoodH * 0.5, L.hoodD - 0.012 * S);
    const glassBack = makeMesh('hood_glass_back', glassFBGeo, matGlass, false);
    glassBack.position.set(0, L.hoodH * 0.5, 0.012 * S);
    const glassL = makeMesh('hood_glass_l', glassLRGeo, matGlass, false);
    glassL.position.set(L.hoodW * 0.5 - 0.012 * S, L.hoodH * 0.5, L.hoodD * 0.5);
    const glassR = makeMesh('hood_glass_r', glassLRGeo, matGlass, false);
    glassR.position.set(-(L.hoodW * 0.5 - 0.012 * S), L.hoodH * 0.5, L.hoodD * 0.5);
    const glassTop = makeMesh('hood_glass_top', glassTopGeo, matGlass, false);
    glassTop.position.set(0, L.hoodH - 0.002 * S, L.hoodD * 0.5);
    lidOffset.add(glassFront, glassBack, glassL, glassR, glassTop);
    glassFBGeo.dispose(); glassLRGeo.dispose(); glassTopGeo.dispose();

    const hoodHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.8));
    const hoodHandle = makeMesh('hood_front_handle', hoodHandleGeo, matGold);
    hoodHandle.position.set(0, 0.028 * S, L.hoodD + 0.008 * S);
    lidOffset.add(hoodHandle);
    hoodHandleGeo.dispose();
  }

  // 8. Standard Hardware Sockets & Colliders
  addSocket('tabletop_center', animGroup, [0, L.bolsterY + L.rBolsterY * 0.85, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', topStackHost, topStackPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthLow, colMesh, deckMesh], {
    name: 'col_stand_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_stand_bounds',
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