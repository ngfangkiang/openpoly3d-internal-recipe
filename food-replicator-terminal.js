// Asset: food_replicator_terminal | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Features: recessed matter-synthesis bay, hinged clear hatch, sliding tray drawer, 512px CRT menu decal & side condiment rack

export const meta = {
  id: 'food_replicator_terminal',
  name: 'Food Replicator Terminal',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'illuminated_display', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'scifi', 'food', 'replicator', 'terminal', 'kiosk', 'kitchen', 'interactive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the illuminated matter-synthesis dispensing bay for replicated meal trays or beverage cups',
    top_stack: 'Top crown deck of the terminal housing for status beacons, potted plants, or small props',
    slot_1: 'Side condiment and utensil shelf slot for mugs, squeeze bottles, or nutrient canisters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'starship_cream',
      options: ['starship_cream', 'orbital_teal', 'industrial_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    terminalHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.68,
      min: 1.42,
      max: 1.96,
      step: 0.06
    },
    hasSideRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasReplicatedMeal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Starship Galley Unit',
      values: { colorway: 'starship_cream', accentColor: '', terminalHeight: 1.68, hasSideRack: true, hasReplicatedMeal: true, openAmount: 0.25, nightMode: false }
    },
    compact_min: {
      label: 'Compact Crew Dispenser',
      values: { colorway: 'orbital_teal', accentColor: '', terminalHeight: 1.42, hasSideRack: false, hasReplicatedMeal: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Cafeteria Synthesizer',
      values: { colorway: 'industrial_amber', accentColor: '', terminalHeight: 1.96, hasSideRack: true, hasReplicatedMeal: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Night Shift Synthesis',
      values: { colorway: 'orbital_teal', accentColor: '#00E5FF', terminalHeight: 1.72, hasSideRack: true, hasReplicatedMeal: true, openAmount: 0.65, nightMode: true }
    },
    alt_silhouette: {
      label: 'Standby Canteen Kiosk',
      values: { colorway: 'industrial_amber', accentColor: '#FF9E2C', terminalHeight: 1.56, hasSideRack: true, hasReplicatedMeal: false, openAmount: 0.0, nightMode: false }
    }
  },
  relatedAssets: [
    'nutrient_paste_canister',
    'retro_galley_stool',
    'replicated_ramen_tray',
    'wall_mounted_menu_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['starship_cream', 'orbital_teal', 'industrial_amber'], 'starship_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const terminalHeight = clamp(options.terminalHeight, 1.42, 1.96, 1.68);
  const hasSideRack = options.hasSideRack !== undefined ? Boolean(options.hasSideRack) : true;
  const hasReplicatedMeal = options.hasReplicatedMeal !== undefined ? Boolean(options.hasReplicatedMeal) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, terminalHeight, hasSideRack, hasReplicatedMeal, openAmount, nightMode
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
    starship_cream:   { body: '#EAE2D2', chassis: '#3A424D', steel: '#BCC7D4', brass: '#D4A24C', ceramic: '#C93B4B', glow: '#00E5FF' },
    orbital_teal:     { body: '#3F7D85', chassis: '#28323D', steel: '#C2CDD8', brass: '#D9A84E', ceramic: '#F4EFE4', glow: '#00E5FF' },
    industrial_amber: { body: '#CC8A38', chassis: '#36322E', steel: '#AEB8C2', brass: '#E0B24C', ceramic: '#3B8C5A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.starship_cream;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = terminalHeight / 1.68;
  const footH = 0.04 * S;
  const plinthH = 0.10 * S;
  const lowerH = 0.52 * S;
  const bayH = 0.48 * S;
  const upperH = 0.42 * S;
  const crownH = 0.12 * S;

  const plinthW = 0.90 * S;
  const plinthD = 0.62 * S;
  const lowerW = 0.86 * S;
  const lowerD = 0.58 * S;
  const bodyW = 0.88 * S;
  const bodyD = 0.60 * S;
  const upperW = 0.86 * S;
  const upperD = 0.56 * S;
  const crownW = 0.78 * S;
  const crownD = 0.48 * S;

  const plinthMidY = footH + plinthH * 0.5;
  const lowerBotY = footH + plinthH;
  const lowerMidY = lowerBotY + lowerH * 0.5;
  const bayBotY = lowerBotY + lowerH;
  const bayMidY = bayBotY + bayH * 0.5;
  const bayTopY = bayBotY + bayH;
  const upperMidY = bayTopY + upperH * 0.5;
  const upperTopY = bayTopY + upperH;
  const crownMidY = upperTopY + crownH * 0.5;
  const crownTopY = upperTopY + crownH;

  const bayBorder = 0.068 * S;
  const bayRecess = 0.44 * S;
  const bayInnerW = bodyW - bayBorder * 2;
  const bayInnerH = bayH - bayBorder * 2;
  const bayFloorY = bayBotY + bayBorder;
  const bayCeilY = bayTopY - bayBorder;
  const bayCenterZ = 0.08 * S;
  const upperCenterZ = -0.01 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, footH, plinthH, lowerH, bayH, upperH, crownH,
    plinthW, plinthD, lowerW, lowerD, bodyW, bodyD, upperW, upperD, crownW, crownD,
    plinthMidY, lowerBotY, lowerMidY, bayBotY, bayMidY, bayTopY,
    upperMidY, upperTopY, crownMidY, crownTopY,
    bayBorder, bayRecess, bayInnerW, bayInnerH, bayFloorY, bayCeilY, bayCenterZ, upperCenterZ,
    smoothness, hasSideRack, hasReplicatedMeal
  });

  const matBody = makeMat('mat_rep_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.05, microTexture: true, microKind: 'panel_lines'
  });
  const matChassis = makeMat('mat_rep_chassis', 'secondary_trim', {
    color: pal.chassis, roughness: 0.76, metalness: 0.06, microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_rep_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_rep_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCeramic = makeMat('mat_rep_ceramic', 'cloth_accent', {
    color: pal.ceramic, roughness: 0.46, metalness: 0.02
  });
  const matCream = makeMat('mat_rep_cream', 'cloth_accent', {
    color: '#FFF6E5', roughness: 0.42, metalness: 0.02
  });
  const matBroth = makeMat('mat_rep_broth', 'organic_skin', {
    color: '#E5953A', roughness: 0.16, metalness: 0.04
  });
  const matGlass = makeMat('mat_rep_glass', 'glass_clear', {
    color: '#A7E4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_rep_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_rep_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1E26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#143340';
    ctx2d.fillRect(18, 18, w - 36, 44);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SYNTH-CHEF MK.IV', 28, 40, w - 180);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('ONLINE', w - 28, 40, 110);

    const items = [
      { label: 'RAMEN', col: '#FF9E2C', x: 26 },
      { label: 'STEAK', col: '#FF5A6E', x: 184 },
      { label: 'BREW',  col: '#56D888', x: 342 }
    ];
    for (const it of items) {
      ctx2d.fillStyle = '#122933';
      ctx2d.fillRect(it.x, 76, 144, 116);
      ctx2d.strokeStyle = it.col;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(it.x, 76, 144, 116);
      ctx2d.fillStyle = it.col;
      ctx2d.beginPath();
      ctx2d.arc(it.x + 72, 122, 26, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#E8F6FA';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(it.label, it.x + 72, 174, 128);
    }

    ctx2d.fillStyle = '#1B3A47';
    ctx2d.fillRect(26, 206, w - 52, 26);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(30, 210, (w - 60) * 0.72, 18);
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.08,
    transparent: false,
    emissive: '#35C8DC', emissiveIntensity: nightMode ? 0.95 : 0.26,
    dayEmissive: '#35C8DC', dayEmissiveIntensity: 0.26,
    nightEmissive: '#35C8DC', nightEmissiveIntensity: 0.95
  });

  const matRearPlateDecal = makeCanvasDecal('mat_rep_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A93B';
    ctx2d.fillRect(8, 8, w - 16, 32);
    ctx2d.fillStyle = '#1B1F24';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NUTRI-CORE 240V', w * 0.5, 24, w - 28);
    ctx2d.fillStyle = '#D8E0E8';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('PRESSURIZED TANK BAY', w * 0.5, 68, w - 28);
    ctx2d.fillText('MODEL SC-4000 · SER 09', w * 0.5, 100, w - 28);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.starship_cream;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rep_body) matByName.mat_rep_body.color.set(p.body);
    if (matByName.mat_rep_chassis) matByName.mat_rep_chassis.color.set(p.chassis);
    if (matByName.mat_rep_steel) matByName.mat_rep_steel.color.set(p.steel);
    if (matByName.mat_rep_brass) matByName.mat_rep_brass.color.set(p.brass);
    if (matByName.mat_rep_ceramic) matByName.mat_rep_ceramic.color.set(p.ceramic);
    if (matByName.mat_rep_glow) {
      matByName.mat_rep_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rep_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_rep_glow, gHex, 1.45);
    }
    if (matByName.mat_rep_screen_decal) {
      setDayEmissive(matByName.mat_rep_screen_decal, gHex, 0.26);
      setNightEmissive(matByName.mat_rep_screen_decal, gHex, 0.95);
    }
  });

  // 1. Plinth & Leveling Feet
  const footGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.062 * S, 0.012 * S], [0.048 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rep_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matChassis);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.11 * S), 0, sz * (L.plinthD * 0.5 - 0.10 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, L.smoothness));
  const plinthMesh = markNamedPart(makeMesh('rep_plinth', plinthGeo, matChassis));
  plinthMesh.position.set(0, L.plinthMidY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower Cabinet (Hollow front recess for sliding service drawer + ventilation louvers)
  const lowerGeo = makeRecessedPanel(L.lowerW, L.lowerH, L.lowerD, 0.062 * S, 0.16 * S, 0.018 * S, { face: '+z' });
  const lowerMesh = markNamedPart(makeMesh('rep_lower_cabinet', lowerGeo, matBody));
  lowerMesh.position.set(0, L.lowerMidY, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lowerW * 0.66, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  for (let i = 0; i < 3; i++) {
    const lv = makeMesh(`rep_front_louver_${i + 1}`, louverGeo, matChassis);
    lv.position.set(0, L.lowerBotY + 0.09 * S + i * 0.042 * S, L.lowerD * 0.5 - 0.018 * S);
    animGroup.add(lv);
  }
  louverGeo.dispose();

  // Prismatic Sliding Service Drawer (drawer_tray_pivot)
  const drawerW = L.lowerW - 0.148 * S;
  const drawerH = 0.165 * S;
  const drawerD = 0.22 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.lowerBotY + L.lowerH * 0.68, L.lowerD * 0.5 - 0.08 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, 0.20 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * 0.16 * S] });

  const drawerBoxGeo = makeRecessedPanel(drawerW, drawerH, drawerD, 0.022 * S, drawerH * 0.65, 0.008 * S, { upAxis: '+y' });
  const drawerBox = makeMesh('rep_drawer_box', drawerBoxGeo, matChassis);
  drawerBox.position.set(0, 0, -drawerD * 0.12);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.022 * S, drawerH + 0.016 * S, 0.026 * S, 0.009 * S, 1, 2.6));
  const drawerFace = markNamedPart(makeMesh('rep_drawer_face', drawerFaceGeo, matSteel));
  drawerFace.position.set(0, 0, drawerD * 0.42);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const drawerHandleGeo = makeTaperedTube([
    [-0.12 * S, 0, drawerD * 0.42],
    [-0.12 * S, 0, drawerD * 0.42 + 0.036 * S],
    [0.12 * S, 0, drawerD * 0.42 + 0.036 * S],
    [0.12 * S, 0, drawerD * 0.42]
  ], 0.011 * S, 16, 8);
  drawerOffset.add(makeMesh('rep_drawer_handle', drawerHandleGeo, matBrass));
  drawerHandleGeo.dispose();

  // 3. Matter-Synthesis Dispensing Bay (Hero Hollow Cavity)
  const bayGeo = makeRecessedPanel(L.bodyW, L.bayH, L.bodyD, L.bayBorder, L.bayRecess, 0.020 * S, { face: '+z' });
  const bayMesh = markNamedPart(makeMesh('rep_synthesis_bay', bayGeo, matBody));
  bayMesh.position.set(0, L.bayMidY, 0);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const bayLinerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayInnerW - 0.016 * S, 0.016 * S, L.bayRecess - 0.04 * S, 0.005 * S, 1, 2.6));
  const bayLiner = makeMesh('rep_bay_floor_plate', bayLinerGeo, matChassis);
  bayLiner.position.set(0, L.bayFloorY + 0.006 * S, L.bayCenterZ);
  animGroup.add(bayLiner);
  bayLinerGeo.dispose();

  const platterGeo = makeLatheProfile([
    [0, 0], [0.22 * S, 0], [0.23 * S, 0.012 * S], [0.21 * S, 0.022 * S], [0, 0.022 * S]
  ], 20);
  const platterMesh = markNamedPart(makeMesh('rep_synthesis_platter', platterGeo, matSteel));
  platterMesh.position.set(0, L.bayFloorY + 0.012 * S, L.bayCenterZ);
  animGroup.add(platterMesh);
  platterGeo.dispose();

  const platterGlowRing = makeMesh('rep_platter_glow_ring', new THREE.TorusGeometry(0.215 * S, 0.007 * S, 8, 24), matGlow, false);
  platterGlowRing.rotation.x = Math.PI / 2;
  platterGlowRing.position.set(0, L.bayFloorY + 0.022 * S, L.bayCenterZ);
  animGroup.add(platterGlowRing);

  // Overhead Matter-Synthesis Core (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bayCeilY - 0.014 * S, L.bayCenterZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y' }
  }));
  const emitterHousingGeo = makeLatheProfile([
    [0, 0.016 * S], [0.15 * S, 0.016 * S], [0.14 * S, -0.018 * S], [0.09 * S, -0.032 * S], [0, -0.032 * S]
  ], 18);
  corePivot.add(makeMesh('rep_emitter_housing', emitterHousingGeo, matSteel));
  emitterHousingGeo.dispose();

  const emitterRing = makeMesh('rep_emitter_ring', new THREE.TorusGeometry(0.105 * S, 0.012 * S, 8, 20), matGlow, false);
  emitterRing.rotation.x = Math.PI / 2;
  emitterRing.position.set(0, -0.024 * S, 0);
  corePivot.add(emitterRing);

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.028 * S, 0.056 * S, 0.004 * S, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const fin = makeMesh(`rep_emitter_fin_${i + 1}`, finGeo, matBrass);
    fin.position.set(Math.sin(ang) * 0.125 * S, -0.014 * S, Math.cos(ang) * 0.125 * S);
    fin.rotation.y = ang;
    corePivot.add(fin);
  }
  finGeo.dispose();

  // Optional Replicated Meal inside Synthesis Bay
  if (L.hasReplicatedMeal) {
    const mealY = L.bayFloorY + 0.034 * S;
    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.016 * S, 0.24 * S, 0.007 * S, 1, 2.4));
    const trayMesh = markNamedPart(makeMesh('rep_meal_tray', trayGeo, matChassis));
    trayMesh.position.set(0, mealY + 0.008 * S, L.bayCenterZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const bowlGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.068 * S, 0.025 * S], [0.088 * S, 0.082 * S], [0.082 * S, 0.088 * S], [0, 0.082 * S]
    ], 18);
    const bowlMesh = makeMesh('rep_meal_bowl', bowlGeo, matCeramic);
    bowlMesh.position.set(-0.055 * S, mealY + 0.014 * S, L.bayCenterZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const brothGeo = makeLatheProfile([
      [0, 0], [0.074 * S, 0], [0.068 * S, 0.012 * S], [0, 0.018 * S]
    ], 14);
    const brothMesh = makeMesh('rep_meal_broth', brothGeo, matBroth);
    brothMesh.position.set(-0.055 * S, mealY + 0.090 * S, L.bayCenterZ);
    animGroup.add(brothMesh);
    brothGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.038 * S, 0.088 * S], [0.034 * S, 0.092 * S], [0, 0.086 * S]
    ], 14);
    const cupMesh = makeMesh('rep_meal_cup', cupGeo, matCream);
    cupMesh.position.set(0.095 * S, mealY + 0.014 * S, L.bayCenterZ - 0.02 * S);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const clocheGeo = makeLatheProfile([
      [0, 0.016 * S], [0.096 * S, 0.016 * S], [0.092 * S, 0.075 * S], [0.055 * S, 0.118 * S], [0, 0.128 * S]
    ], 18);
    const clocheMesh = makeMesh('rep_meal_cloche', clocheGeo, matGlass, false);
    clocheMesh.position.set(-0.055 * S, mealY + 0.004 * S, L.bayCenterZ);
    animGroup.add(clocheMesh);
    clocheGeo.dispose();

    const clocheKnob = makeMesh('rep_cloche_knob', new THREE.SphereGeometry(0.016 * S, 10, 8), matBrass);
    clocheKnob.position.set(-0.055 * S, mealY + 0.138 * S, L.bayCenterZ);
    animGroup.add(clocheKnob);
  }

  // 4. Articulated Clear Bay Door (door_l_pivot)
  const doorW = L.bayInnerW + 0.028 * S;
  const doorH = L.bayInnerH + 0.028 * S;
  const doorThick = 0.022 * S;
  const railW = 0.028 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-doorW * 0.5, L.bayMidY, L.bodyD * 0.5 + 0.016 * S], {
    role: 'bay_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.55, 0] });

  const railHorizGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, railW, doorThick, 0.007 * S, 1, 2.6));
  for (const [tag, ry] of [['top', doorH * 0.5 - railW * 0.5], ['bot', -doorH * 0.5 + railW * 0.5]]) {
    const rMesh = makeMesh(`rep_door_rail_${tag}`, railHorizGeo, matSteel);
    rMesh.position.set(doorW * 0.5, ry, 0);
    doorOffset.add(rMesh);
  }
  railHorizGeo.dispose();

  const railVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, doorH - railW * 2 + 0.010 * S, doorThick, 0.007 * S, 1, 2.6));
  for (const [tag, rx] of [['l', railW * 0.5], ['r', doorW - railW * 0.5]]) {
    const rMesh = makeMesh(`rep_door_stile_${tag}`, railVertGeo, matSteel);
    rMesh.position.set(rx, 0, 0);
    doorOffset.add(rMesh);
  }
  railVertGeo.dispose();

  const doorGlassGeo = makeRoundedBox(doorW - railW * 1.6, doorH - railW * 1.6, 0.008 * S, 0.003 * S, 1, 2.2);
  const doorGlass = markNamedPart(makeMesh('rep_door_glass', doorGlassGeo, matGlass, false));
  doorGlass.position.set(doorW * 0.5, 0, 0);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const doorHandleGeo = makeTaperedTube([
    [doorW - railW * 0.5, -0.08 * S, doorThick * 0.45],
    [doorW - railW * 0.5, -0.08 * S, doorThick * 0.45 + 0.036 * S],
    [doorW - railW * 0.5,  0.08 * S, doorThick * 0.45 + 0.036 * S],
    [doorW - railW * 0.5,  0.08 * S, doorThick * 0.45]
  ], 0.011 * S, 14, 8);
  doorOffset.add(makeMesh('rep_door_handle', doorHandleGeo, matBrass));
  doorHandleGeo.dispose();

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.026 * S], [0.016 * S, -0.026 * S], [0.016 * S, 0.026 * S], [0, 0.026 * S]
  ], 10);
  for (const [tag, hy] of [['top', doorH * 0.30], ['bot', -doorH * 0.30]]) {
    const hk = makeMesh(`rep_door_hinge_${tag}`, hingeKnuckleGeo, matBrass);
    hk.position.set(0, hy, -0.008 * S);
    doorOffset.add(hk);
  }
  hingeKnuckleGeo.dispose();

  // 5. Upper Console Hood, Recessed CRT Screen & Tactile Buttons
  const upperGeo = makeRecessedPanel(L.upperW, L.upperH, L.upperD, 0.056 * S, 0.054 * S, 0.020 * S, { face: '+z' });
  const upperMesh = markNamedPart(makeMesh('rep_upper_console', upperGeo, matBody));
  upperMesh.position.set(0, L.upperMidY, L.upperCenterZ);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  const screenBackGeo = makeRoundedBox(L.upperW - 0.14 * S, 0.215 * S, 0.016 * S, 0.004 * S, 1, 2.2);
  const screenBack = markNamedPart(makeMesh('rep_screen_backing', screenBackGeo, matChassis));
  screenBack.position.set(0, L.upperMidY + 0.042 * S, L.upperCenterZ + L.upperD * 0.5 - 0.042 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('rep_screen_display', screenBack, matScreenDecal, [L.upperW - 0.165 * S, 0.195 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(L.upperW - 0.13 * S, 0.220 * S, 0.006 * S, 0.003 * S, 1, 2.2);
  const screenGlass = makeMesh('rep_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.upperMidY + 0.042 * S, L.upperCenterZ + L.upperD * 0.5 - 0.014 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // Tactile Control Strip below CRT
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, 0.026 * S, 0.008 * S, 1, 2.6));
  const btnCols = [matCeramic, matBrass, matCream, matSteel];
  for (let i = 0; i < 4; i++) {
    const bx = -0.24 * S + i * 0.088 * S;
    const btn = makeMesh(`rep_ctrl_btn_${i + 1}`, btnGeo, btnCols[i]);
    btn.position.set(bx, L.upperMidY - 0.115 * S, L.upperCenterZ + L.upperD * 0.5 - 0.030 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const dispenseBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.042 * S, 0.028 * S, 0.009 * S, 1, 2.6));
  const dispenseBar = markNamedPart(makeMesh('rep_dispense_button', dispenseBarGeo, matGlow, false));
  dispenseBar.position.set(0.20 * S, L.upperMidY - 0.115 * S, L.upperCenterZ + L.upperD * 0.5 - 0.028 * S);
  animGroup.add(dispenseBar);
  dispenseBarGeo.dispose();

  // 6. Top Crown Cowling, Beacon Bar & Grab Rails (Top-Down Polish)
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.024 * S, 2, L.smoothness, 0.94));
  const crownMesh = markNamedPart(makeMesh('rep_top_crown', crownGeo, matBody));
  crownMesh.position.set(0, L.crownMidY, -0.02 * S);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const beaconGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.032 * S, 0.036 * S, 0.009 * S, 1, 2.4));
  const beaconMesh = markNamedPart(makeMesh('rep_status_beacon', beaconGeo, matGlow, false));
  beaconMesh.position.set(0, L.crownMidY + 0.014 * S, -0.02 * S + L.crownD * 0.5 - 0.004 * S);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  const topFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, L.crownD * 0.62, 0.006 * S, 1, 2.6));
  for (let i = -2; i <= 2; i++) {
    const tf = makeMesh(`rep_top_vent_${i + 3}`, topFinGeo, matChassis);
    tf.position.set(i * 0.085 * S, L.crownTopY + 0.004 * S, -0.04 * S);
    animGroup.add(tf);
  }
  topFinGeo.dispose();

  for (const sx of [-1, 1]) {
    const railGeo = makeTaperedTube([
      [sx * (L.crownW * 0.42), L.crownTopY - 0.01 * S, -0.14 * S],
      [sx * (L.crownW * 0.42), L.crownTopY + 0.046 * S, -0.14 * S],
      [sx * (L.crownW * 0.42), L.crownTopY + 0.046 * S,  0.10 * S],
      [sx * (L.crownW * 0.42), L.crownTopY - 0.01 * S,  0.10 * S]
    ], 0.013 * S, 16, 8);
    animGroup.add(makeMesh(`rep_top_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matSteel));
    railGeo.dispose();
  }

  // 7. Side Conduit & Shutoff Valve (-X Side)
  const conduitGeo = makeTaperedTube([
    [-L.lowerW * 0.5 + 0.01 * S, L.lowerMidY - 0.08 * S, -0.06 * S],
    [-L.bodyW * 0.5 - 0.065 * S, L.lowerMidY - 0.08 * S, -0.06 * S],
    [-L.bodyW * 0.5 - 0.065 * S, L.bayMidY + 0.06 * S,   -0.06 * S],
    [-L.bodyW * 0.5 + 0.01 * S,  L.bayMidY + 0.06 * S,   -0.06 * S]
  ], 0.022 * S, 20, 10);
  animGroup.add(makeMesh('rep_side_conduit', conduitGeo, matSteel));
  conduitGeo.dispose();

  const valveWheel = makeMesh('rep_shutoff_valve', new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 16), matCeramic);
  valveWheel.rotation.y = Math.PI / 2;
  valveWheel.position.set(-L.bodyW * 0.5 - 0.082 * S, L.lowerMidY + 0.12 * S, -0.06 * S);
  animGroup.add(valveWheel);

  // 8. Optional Cantilevered Side Condiment & Mug Rack (+X Side, Hero Asymmetry)
  if (L.hasSideRack) {
    const rackX = L.bodyW * 0.5;
    const shelfY = L.bayBotY + 0.06 * S;
    const shelfW = 0.22 * S;
    const shelfD = 0.36 * S;

    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW, 0.024 * S, shelfD, 0.008 * S, 1, 2.6));
    const shelfMesh = markNamedPart(makeMesh('rep_condiment_shelf', shelfGeo, matSteel));
    shelfMesh.position.set(rackX + shelfW * 0.5 - 0.012 * S, shelfY, 0.02 * S);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    for (const sz of [-0.11 * S, 0.15 * S]) {
      makeStrutBetween(
        `rep_shelf_brace_${sz > 0 ? 'f' : 'b'}`,
        [rackX - 0.015 * S, shelfY - 0.14 * S, sz],
        [rackX + shelfW * 0.72, shelfY - 0.008 * S, sz],
        0.012 * S, matChassis, { embed: 0.015 * S, parent: animGroup }
      );
    }

    const guardGeo = makeTaperedTube([
      [rackX - 0.01 * S, shelfY + 0.048 * S, 0.02 * S - shelfD * 0.44],
      [rackX + shelfW - 0.022 * S, shelfY + 0.048 * S, 0.02 * S - shelfD * 0.44],
      [rackX + shelfW - 0.022 * S, shelfY + 0.048 * S, 0.02 * S + shelfD * 0.44],
      [rackX - 0.01 * S, shelfY + 0.048 * S, 0.02 * S + shelfD * 0.44]
    ], 0.008 * S, 18, 8);
    animGroup.add(makeMesh('rep_shelf_guard_rail', guardGeo, matBrass));
    guardGeo.dispose();

    const bottleGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.034 * S, 0.11 * S], [0.018 * S, 0.135 * S], [0.007 * S, 0.175 * S], [0, 0.175 * S]
    ], 14);
    const b1 = makeMesh('rep_condiment_bottle_1', bottleGeo, matCeramic);
    b1.position.set(rackX + 0.095 * S, shelfY + 0.010 * S, -0.07 * S);
    animGroup.add(b1);

    const b2 = makeMesh('rep_condiment_bottle_2', bottleGeo, matBrass);
    b2.position.set(rackX + 0.095 * S, shelfY + 0.010 * S, 0.02 * S);
    animGroup.add(b2);
    bottleGeo.dispose();

    const mugGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.038 * S, 0.092 * S], [0.034 * S, 0.096 * S], [0, 0.090 * S]
    ], 14);
    const mug = makeMesh('rep_side_mug', mugGeo, matCream);
    mug.position.set(rackX + 0.095 * S, shelfY + 0.010 * S, 0.115 * S);
    animGroup.add(mug);
    mugGeo.dispose();
  }

  // 9. Rear Detail: Pressurized Nutrient Tanks, Radiator Fins & Spec Plate (Back-3/4 Polish)
  const rearZ = -L.bodyD * 0.5;
  const tankGeo = makeLatheProfile([
    [0, 0], [0.088 * S, 0.024 * S], [0.094 * S, 0.08 * S], [0.094 * S, 0.46 * S],
    [0.084 * S, 0.52 * S], [0.032 * S, 0.56 * S], [0, 0.56 * S]
  ], 16);
  const tankRingGeo = new THREE.TorusGeometry(0.098 * S, 0.011 * S, 8, 16);

  for (const sx of [-1, 1]) {
    const tx = sx * 0.19 * S;
    const tank = markNamedPart(makeMesh(`rep_nutrient_tank_${sx > 0 ? 'l' : 'r'}`, tankGeo, matSteel));
    tank.position.set(tx, L.lowerBotY + 0.06 * S, rearZ - 0.075 * S);
    animGroup.add(tank);

    for (const ry of [L.lowerBotY + 0.18 * S, L.lowerBotY + 0.44 * S]) {
      const clampRing = makeMesh(`rep_tank_clamp_${sx > 0 ? 'l' : 'r'}_${ry > L.lowerMidY ? 't' : 'b'}`, tankRingGeo, matBrass);
      clampRing.rotation.x = Math.PI / 2;
      clampRing.position.set(tx, ry, rearZ - 0.075 * S);
      animGroup.add(clampRing);
    }

    const manifoldGeo = makeTaperedTube([
      [tx, L.lowerBotY + 0.61 * S, rearZ - 0.075 * S],
      [tx, L.bayBotY + 0.14 * S, rearZ - 0.075 * S],
      [tx, L.bayBotY + 0.14 * S, rearZ + 0.015 * S]
    ], 0.018 * S, 14, 8);
    animGroup.add(makeMesh(`rep_tank_manifold_${sx > 0 ? 'l' : 'r'}`, manifoldGeo, matChassis));
    manifoldGeo.dispose();
  }
  tankGeo.dispose();
  tankRingGeo.dispose();

  const radFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.28 * S, 0.036 * S, 0.005 * S, 1, 2.6));
  for (let i = -2; i <= 2; i++) {
    const rf = makeMesh(`rep_rear_radiator_${i + 3}`, radFinGeo, matChassis);
    rf.position.set(i * 0.095 * S, L.upperMidY, L.upperCenterZ - L.upperD * 0.5 - 0.012 * S);
    animGroup.add(rf);
  }
  radFinGeo.dispose();

  mountSurfaceDecal('rep_rear_spec_plate', bayMesh, matRearPlateDecal, [0.34 * S, 0.15 * S], {
    face: '-z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bayFloorY + 0.036 * S, L.bayCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.crownTopY + 0.012 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup,
    L.hasSideRack
      ? [L.bodyW * 0.5 + 0.095 * S, L.bayBotY + 0.072 * S, 0.02 * S]
      : [0, L.bayBotY + 0.01 * S, L.bodyD * 0.5 + 0.04 * S],
    [0, 0, 0],
    { accepts: ['pickup', 'prop_small'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_replicator_body',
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