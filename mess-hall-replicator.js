// Asset: mess_hall_replicator | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Starship mess hall food synthesizer kiosk with hollow dispensing bay, hinged viewport door, sliding tray drawer, and pressurized nutrient canisters.

export const meta = {
  id: 'mess_hall_replicator',
  name: 'Mess Hall Replicator',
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
  affordances: ['placeable_floor', 'openable_container', 'dispense_food', 'customizable_colorway'],
  sceneTags: ['scifi', 'mess_hall', 'replicator', 'galley', 'food_dispenser', 'retro_tech', 'kiosk'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the synthesis bay drip grate for spawning replicated meal trays or glowing food items',
    slot_1: 'Front counter tray ledge for resting mugs, ration packs, or secondary dishes',
    top_stack: 'Top service deck beside the heat-exchanger vent for stacking canisters or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galley_cream',
      options: ['galley_cream', 'orbital_slate', 'colony_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.74,
      max: 1.06,
      step: 0.04
    },
    hasCanisterRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMealTray: {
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
      label: 'Galley Cream Replicator',
      values: { colorway: 'galley_cream', accentColor: '', unitWidth: 0.86, hasCanisterRack: true, hasMealTray: true, openAmount: 0.2, nightMode: false }
    },
    compact_min: {
      label: 'Compact Berth Dispenser',
      values: { colorway: 'orbital_slate', accentColor: '', unitWidth: 0.74, hasCanisterRack: false, hasMealTray: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Mess Hall Synthesizer',
      values: { colorway: 'colony_olive', accentColor: '#FF9E2C', unitWidth: 1.06, hasCanisterRack: true, hasMealTray: true, openAmount: 0.75, nightMode: false }
    },
    night_or_state: {
      label: 'Night Shift Active Cycle',
      values: { colorway: 'orbital_slate', accentColor: '#00E5FF', unitWidth: 0.90, hasCanisterRack: true, hasMealTray: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Built-In Bulkhead Unit',
      values: { colorway: 'galley_cream', accentColor: '#FF3B6B', unitWidth: 0.96, hasCanisterRack: false, hasMealTray: true, openAmount: 0.35, nightMode: false }
    }
  },
  relatedAssets: [
    'scifi_ration_tray',
    'mess_hall_dining_table',
    'nutrient_storage_crate',
    'galley_beverage_dispenser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galley_cream', 'orbital_slate', 'colony_olive'], 'galley_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitWidth = clamp(options.unitWidth, 0.74, 1.06, 0.86);
  const hasCanisterRack = options.hasCanisterRack !== undefined ? Boolean(options.hasCanisterRack) : true;
  const hasMealTray = options.hasMealTray !== undefined ? Boolean(options.hasMealTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, unitWidth, hasCanisterRack, hasMealTray, openAmount, nightMode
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
    galley_cream:  { body: '#E5DCCB', trim: '#3D4652', steel: '#B8C4D0', brass: '#D4A24C', stripe: '#C94B3B', core: '#00E5FF', fluidA: '#FF9E2C', fluidB: '#00E5FF', tray: '#CFD7DF' },
    orbital_slate: { body: '#6D7A8A', trim: '#2A303A', steel: '#C2CDD8', brass: '#D6A44E', stripe: '#2F6FD6', core: '#00E5FF', fluidA: '#3FB950', fluidB: '#00E5FF', tray: '#B9C4CF' },
    colony_olive:  { body: '#6E7A5B', trim: '#353B34', steel: '#B4BFC8', brass: '#DFA646', stripe: '#D97B29', core: '#FF9E2C', fluidA: '#FF9E2C', fluidB: '#56D679', tray: '#D6CEBC' }
  };
  const pal = PALETTES[colorway] || PALETTES.galley_cream;
  const coreHex = resolveHex(accentColor, pal.core);

  const footH = 0.045;
  const plinthH = 0.075;
  const lowerH = 0.72;
  const lowerW = unitWidth;
  const lowerD = 0.56;
  const counterY = footH + plinthH + lowerH;
  const counterH = 0.048;
  const counterOverhangZ = 0.085;
  const bayY = counterY + counterH;
  const bayH = 0.54;
  const bayD = 0.50;
  const ctrlW = 0.22;
  const bayW = unitWidth - ctrlW - 0.02;
  const bayCenterX = -ctrlW * 0.5 - 0.005;
  const ctrlCenterX = bayW * 0.5 + 0.005;
  const bayBorder = 0.042;
  const bayInnerW = bayW - bayBorder * 2;
  const bayInnerH = bayH - bayBorder * 2;
  const bayBackZ = -lowerD * 0.5 + 0.02;
  const bayCenterZ = bayBackZ + bayD * 0.5;
  const bayFrontZ = bayBackZ + bayD;
  const headerY = bayY + bayH;
  const headerH = 0.22;
  const headerD = 0.52;
  const topY = headerY + headerH;
  const smooth = roleProfile.smoothness || 2.35;
  const L = strictLayout({
    footH, plinthH, lowerH, lowerW, lowerD,
    counterY, counterH, counterOverhangZ,
    bayY, bayH, bayD, bayW, ctrlW, bayCenterX, ctrlCenterX,
    bayBorder, bayInnerW, bayInnerH, bayBackZ, bayCenterZ, bayFrontZ,
    headerY, headerH, headerD, topY, smooth,
    hasCanisterRack, hasMealTray
  });

  const matBody = makeMat('mat_rep_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_rep_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04,
    microKind: 'rubber', weathering: 'subtle'
  });
  const matStripe = makeMat('mat_rep_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.46, metalness: 0.06
  });
  const matSteel = makeMat('mat_rep_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_rep_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTray = makeMat('mat_rep_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.62, metalness: 0.04
  });
  const matFood = makeMat('mat_rep_food', 'organic_skin', {
    color: '#D97B29', roughness: 0.36, metalness: 0.02
  });
  const matGlass = makeMat('mat_rep_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_rep_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.15,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFluidA = makeMat('mat_rep_fluid_a', 'emissive_core', {
    color: pal.fluidA, roughness: 0.18, metalness: 0.08,
    emissive: pal.fluidA, emissiveIntensity: nightMode ? 0.85 : 0.14,
    dayEmissive: pal.fluidA, dayEmissiveIntensity: 0.14,
    nightEmissive: pal.fluidA, nightEmissiveIntensity: 0.85
  });
  const matFluidB = makeMat('mat_rep_fluid_b', 'emissive_core', {
    color: pal.fluidB, roughness: 0.18, metalness: 0.08,
    emissive: pal.fluidB, emissiveIntensity: nightMode ? 0.85 : 0.14,
    dayEmissive: pal.fluidB, dayEmissiveIntensity: 0.14,
    nightEmissive: pal.fluidB, nightEmissiveIntensity: 0.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galley_cream;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_rep_body) matByName.mat_rep_body.color.set(p.body);
    if (matByName.mat_rep_trim) matByName.mat_rep_trim.color.set(p.trim);
    if (matByName.mat_rep_stripe) matByName.mat_rep_stripe.color.set(p.stripe);
    if (matByName.mat_rep_steel) matByName.mat_rep_steel.color.set(p.steel);
    if (matByName.mat_rep_brass) matByName.mat_rep_brass.color.set(p.brass);
    if (matByName.mat_rep_tray) matByName.mat_rep_tray.color.set(p.tray);
    if (matByName.mat_rep_core) {
      matByName.mat_rep_core.color.set(cHex);
      setDayEmissive(matByName.mat_rep_core, cHex, 0.28);
      setNightEmissive(matByName.mat_rep_core, cHex, 1.45);
    }
    if (matByName.mat_rep_fluid_a) {
      matByName.mat_rep_fluid_a.color.set(p.fluidA);
      setDayEmissive(matByName.mat_rep_fluid_a, p.fluidA, 0.14);
      setNightEmissive(matByName.mat_rep_fluid_a, p.fluidA, 0.85);
    }
    if (matByName.mat_rep_fluid_b) {
      matByName.mat_rep_fluid_b.color.set(p.fluidB);
      setDayEmissive(matByName.mat_rep_fluid_b, p.fluidB, 0.14);
      setNightEmissive(matByName.mat_rep_fluid_b, p.fluidB, 0.85);
    }
  });

  const bodyNodes = [];

  // 1. Leveling feet & steel plinth base
  const rFoot = 0.044;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot, L.footH * 0.55], [rFoot * 0.72, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rep_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.lowerW * 0.5 - 0.075), 0, sz * (L.lowerD * 0.5 - 0.075));
      animGroup.add(foot);
      bodyNodes.push(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lowerW * 0.96, L.plinthH, L.lowerD * 0.94, 0.016, 2, L.smooth, 0.98));
  const plinthMesh = markNamedPart(makeMesh('replicator_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.004, 0);
  animGroup.add(plinthMesh);
  bodyNodes.push(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower cabinet housing + recessed intake vent + sliding tray drawer
  const lowerGeo = makeRoundedBox(L.lowerW, L.lowerH, L.lowerD, 0.026, 2, L.smooth);
  const lowerMesh = markNamedPart(makeMesh('replicator_lower_cabinet', lowerGeo, matBody));
  lowerMesh.position.set(0, L.footH + L.plinthH + L.lowerH * 0.5 - 0.008, 0);
  animGroup.add(lowerMesh);
  bodyNodes.push(lowerMesh);
  lowerGeo.dispose();

  const stripeGeo = makeRoundedBox(L.lowerW + 0.014, 0.042, L.lowerD + 0.014, 0.010, 2, L.smooth);
  const stripeMesh = makeMesh('replicator_accent_band', stripeGeo, matStripe);
  stripeMesh.position.set(0, L.counterY - 0.068, 0);
  animGroup.add(stripeMesh);
  stripeGeo.dispose();

  const ventW = L.lowerW * 0.72;
  const ventH = 0.19;
  const ventGeo = makeRecessedPanel(ventW, ventH, 0.036, 0.024, 0.022, 0.008, { upAxis: '+z' });
  const ventMesh = makeMesh('replicator_lower_vent', ventGeo, matTrim);
  ventMesh.position.set(0, L.footH + L.plinthH + 0.16, L.lowerD * 0.5 + 0.006);
  animGroup.add(ventMesh);
  ventGeo.dispose();

  const slatGeo = makeRoundedBox(ventW - 0.064, 0.014, 0.016, 0.004, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`rep_vent_slat_${i + 1}`, slatGeo, matSteel);
    slat.position.set(0, L.footH + L.plinthH + 0.115 + i * 0.030, L.lowerD * 0.5 + 0.012);
    slat.rotation.x = 0.24;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Sliding lower tray/utensil drawer (prismatic_slide)
  const drawerW = L.lowerW * 0.74;
  const drawerH = 0.17;
  const drawerD = 0.26;
  const drawerY = L.counterY - 0.21;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, drawerY, L.lowerD * 0.5 - 0.02], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.20] },
    defaultOpenRatio: openAmount * 0.5
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * 0.10] });

  const drawerBoxGeo = makeRecessedPanel(drawerW, drawerH, drawerD, 0.022, drawerH * 0.65, 0.008, { upAxis: '+y' });
  const drawerBox = makeMesh('rep_drawer_bin', drawerBoxGeo, matSteel);
  drawerBox.position.set(0, 0, -drawerD * 0.5 + 0.02);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.022, drawerH + 0.014, 0.032, 0.010, 2, L.smooth));
  const drawerFace = makeMesh('rep_drawer_face', drawerFaceGeo, matBody);
  drawerFace.position.set(0, 0, 0.026);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const drawerHandleGeo = makeTaperedTube([
    [-drawerW * 0.26, 0, 0.038],
    [-drawerW * 0.24, 0, 0.072],
    [drawerW * 0.24, 0, 0.072],
    [drawerW * 0.26, 0, 0.038]
  ], 0.011, 14, 8);
  const drawerHandle = makeMesh('rep_drawer_handle', drawerHandleGeo, matBrass);
  drawerOffset.add(drawerHandle);
  drawerHandleGeo.dispose();

  // 3. Protruding counter tray shelf
  const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.lowerW + 0.036, L.counterH, L.lowerD + L.counterOverhangZ, 0.016, 2, L.smooth
  ));
  const counterMesh = markNamedPart(makeMesh('replicator_counter_ledge', counterGeo, matSteel));
  counterMesh.position.set(0, L.counterY + L.counterH * 0.5 - 0.006, L.counterOverhangZ * 0.5);
  animGroup.add(counterMesh);
  bodyNodes.push(counterMesh);
  counterGeo.dispose();

  // 4. Hollow synthesis bay (+Z recessed chamber) + right-side control column
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, L.bayBorder, L.bayD * 0.78, 0.018, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('replicator_synthesis_bay', bayGeo, matBody));
  bayMesh.position.set(L.bayCenterX, L.bayY + L.bayH * 0.5 - 0.008, L.bayCenterZ);
  animGroup.add(bayMesh);
  bodyNodes.push(bayMesh);
  bayGeo.dispose();

  const bayLinerGeo = makeRoundedBox(L.bayInnerW - 0.012, 0.022, L.bayD * 0.72, 0.006, 1, 2.4);
  const bayLiner = makeMesh('replicator_drip_grate', bayLinerGeo, matSteel);
  bayLiner.position.set(L.bayCenterX, L.bayY + L.bayBorder + 0.010, L.bayCenterZ + 0.035);
  animGroup.add(bayLiner);
  bayLinerGeo.dispose();

  const grateBarGeo = makeRoundedBox(L.bayInnerW - 0.048, 0.008, 0.012, 0.003, 1, 2.2);
  for (let g = 0; g < 5; g++) {
    const gz = L.bayCenterZ - 0.065 + g * 0.048;
    const bar = makeMesh(`rep_grate_bar_${g + 1}`, grateBarGeo, matTrim);
    bar.position.set(L.bayCenterX, L.bayY + L.bayBorder + 0.024, gz);
    animGroup.add(bar);
  }
  grateBarGeo.dispose();

  // Energy Core inside synthesis bay ceiling (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.bayCenterX, L.bayY + L.bayH - L.bayBorder - 0.024, L.bayCenterZ + 0.04], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y' }
  }));

  const rCore = 0.072;
  const emitterCowlGeo = makeLatheProfile([
    [0, 0.022], [rCore * 1.25, 0.022], [rCore * 1.15, -0.016], [rCore * 0.78, -0.028], [0, -0.028]
  ], 16);
  const emitterCowl = makeMesh('rep_emitter_cowl', emitterCowlGeo, matBrass);
  corePivot.add(emitterCowl);
  emitterCowlGeo.dispose();

  const emitterRing = makeMesh('rep_emitter_ring', new THREE.TorusGeometry(rCore * 0.88, 0.012, 8, 20), matCore, false);
  emitterRing.rotation.x = Math.PI / 2;
  emitterRing.position.y = -0.022;
  corePivot.add(emitterRing);

  const emitterLens = makeMesh('rep_emitter_lens', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028, 0))), matCore, false);
  emitterLens.scale.set(1.2, 0.55, 1.2);
  emitterLens.position.y = -0.030;
  corePivot.add(emitterLens);

  // Optional synthesized meal tray inside bay
  if (hasMealTray) {
    const trayBaseY = L.bayY + L.bayBorder + 0.028;
    const trayGroup = makeGroup('replicator_meal_tray_group');
    trayGroup.position.set(L.bayCenterX, trayBaseY, L.bayCenterZ + 0.045);
    animGroup.add(trayGroup);

    const trayGeo = makeRecessedPanel(L.bayInnerW * 0.78, 0.024, 0.24, 0.018, 0.012, 0.005, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('rep_meal_tray', trayGeo, matTray));
    trayMesh.position.set(0, 0.012, 0);
    trayGroup.add(trayMesh);
    trayGeo.dispose();

    const rBowl = 0.068;
    const bowlGeo = makeLatheProfile([
      [0, 0], [rBowl * 0.62, 0], [rBowl * 0.96, 0.045], [rBowl, 0.068], [rBowl * 0.86, 0.068], [rBowl * 0.78, 0.018], [0, 0.018]
    ], 16);
    const bowl = makeMesh('rep_ration_bowl', bowlGeo, matBody);
    bowl.position.set(-0.055, 0.014, 0.0);
    trayGroup.add(bowl);
    bowlGeo.dispose();

    const stewGeo = makeLatheProfile([
      [0, 0], [rBowl * 0.82, 0], [rBowl * 0.84, 0.016], [0, 0.022]
    ], 14);
    const stew = makeMesh('rep_stew_fill', stewGeo, matFood);
    stew.position.set(-0.055, 0.044, 0.0);
    trayGroup.add(stew);
    stewGeo.dispose();

    const rMug = 0.036;
    const mugGeo = makeLatheProfile([
      [0, 0], [rMug * 0.92, 0], [rMug, 0.088], [rMug * 0.84, 0.088], [rMug * 0.80, 0.016], [0, 0.016]
    ], 14);
    const mug = makeMesh('rep_synth_mug', mugGeo, matStripe);
    mug.position.set(0.085, 0.014, -0.025);
    trayGroup.add(mug);
    mugGeo.dispose();

    const mugHandle = makeMesh('rep_mug_handle', new THREE.TorusGeometry(0.022, 0.006, 6, 12, Math.PI), matStripe);
    mugHandle.rotation.z = -Math.PI / 2;
    mugHandle.position.set(0.085 + rMug - 0.004, 0.056, -0.025);
    trayGroup.add(mugHandle);

    const rationBarGeo = makeRoundedBox(0.075, 0.022, 0.042, 0.006, 1, 2.2);
    const rationBar = makeMesh('rep_ration_cube', rationBarGeo, matBrass);
    rationBar.position.set(0.072, 0.024, 0.058);
    rationBar.rotation.y = 0.14;
    trayGroup.add(rationBar);
    rationBarGeo.dispose();
  }

  // Hinged transparent bay shield door (door_l_pivot on left jamb, swings open to -X)
  const doorHingeX = L.bayCenterX - L.bayInnerW * 0.5 - 0.006;
  const doorHingeY = L.bayY + L.bayH * 0.5 - 0.008;
  const doorHingeZ = L.bayFrontZ + 0.010;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, doorHingeY, doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.62, 0] });

  const doorW = L.bayInnerW + 0.024;
  const doorH = L.bayInnerH + 0.022;
  const doorFrameGeo = makeRecessedPanel(doorW, doorH, 0.022, 0.028, 0.018, 0.006, { upAxis: '+z', omitBack: true });
  const doorFrame = markNamedPart(makeMesh('rep_bay_door_frame', doorFrameGeo, matSteel));
  doorFrame.position.set(doorW * 0.5, 0, 0.010);
  doorOffset.add(doorFrame);
  doorFrameGeo.dispose();

  const doorGlassGeo = makeRoundedBox(doorW - 0.046, doorH - 0.046, 0.008, 0.003, 1, 2.0);
  const doorGlass = makeMesh('rep_bay_door_glass', doorGlassGeo, matGlass, false);
  doorGlass.position.set(doorW * 0.5, 0, 0.010);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const doorHandleGeo = makeTaperedTube([
    [doorW - 0.026, -0.075, 0.020],
    [doorW - 0.026, -0.068, 0.052],
    [doorW - 0.026, 0.068, 0.052],
    [doorW - 0.026, 0.075, 0.020]
  ], 0.0095, 12, 8);
  const doorHandle = makeMesh('rep_bay_door_handle', doorHandleGeo, matBrass);
  doorOffset.add(doorHandle);
  doorHandleGeo.dispose();

  // Hinge knuckles bridging door to jamb
  const knuckleGeo = makeLatheProfile([[0, -0.022], [0.013, -0.022], [0.013, 0.022], [0, 0.022]], 10);
  for (const ky of [-doorH * 0.32, doorH * 0.32]) {
    const knuckle = makeMesh(`rep_door_knuckle_${ky > 0 ? 'top' : 'bot'}`, knuckleGeo, matTrim);
    knuckle.position.set(0, ky, 0.004);
    doorOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // 5. Right-side control console column + touchscreen menu decal + tactile buttons
  const ctrlGeo = makeRoundedBox(L.ctrlW, L.bayH, L.bayD, 0.022, 2, L.smooth);
  const ctrlMesh = markNamedPart(makeMesh('replicator_control_column', ctrlGeo, matTrim));
  ctrlMesh.position.set(L.ctrlCenterX, L.bayY + L.bayH * 0.5 - 0.008, L.bayCenterZ);
  animGroup.add(ctrlMesh);
  bodyNodes.push(ctrlMesh);
  ctrlGeo.dispose();

  const screenBezelGeo = makeRecessedPanel(L.ctrlW - 0.036, 0.22, 0.024, 0.014, 0.012, 0.005, { upAxis: '+z' });
  const screenBezel = makeMesh('rep_screen_bezel', screenBezelGeo, matSteel);
  screenBezel.position.set(L.ctrlCenterX, L.bayY + L.bayH * 0.68, L.bayFrontZ + 0.006);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const matMenuDecal = makeCanvasDecal('mat_rep_menu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1926';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SYNTH MENU', w * 0.5, 50, w - 32);
    const items = [
      { label: '01 RAMEN', col: '#FF9E2C' },
      { label: '02 STEW', col: '#3FB950' },
      { label: '03 CAF-9', col: '#00E5FF' },
      { label: '04 RATION', col: '#FF5E7E' }
    ];
    items.forEach((it, idx) => {
      const y = 78 + idx * 54;
      ctx2d.fillStyle = '#152B3E';
      ctx2d.fillRect(22, y, w - 44, 42);
      ctx2d.fillStyle = it.col;
      ctx2d.fillRect(22, y, 12, 42);
      ctx2d.fillStyle = '#EEF6FF';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(it.label, 44, y + 28, w - 76);
    });
  }, {
    width: 256, height: 320, transparent: false, roughness: 0.22, metalness: 0.1,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.32,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.32,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('rep_menu_screen', screenBezel, matMenuDecal, [L.ctrlW - 0.068, 0.188], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Tactile buttons & chunky dispense start button
  const btnGeo = makeRoundedBox(0.036, 0.024, 0.018, 0.005, 1, 2.2);
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const btn = makeMesh(`rep_keypad_btn_${row}_${col}`, btnGeo, (row === 0 && col === 0) ? matBrass : matSteel);
      btn.position.set(
        L.ctrlCenterX + (col - 1) * 0.048,
        L.bayY + 0.175 - row * 0.038,
        L.bayFrontZ + 0.010
      );
      animGroup.add(btn);
    }
  }
  btnGeo.dispose();

  const startBtnGeo = makeRoundedBox(0.125, 0.046, 0.024, 0.010, 2, 2.4);
  const startBtn = markNamedPart(makeMesh('rep_dispense_button', startBtnGeo, matStripe));
  startBtn.position.set(L.ctrlCenterX, L.bayY + 0.072, L.bayFrontZ + 0.012);
  animGroup.add(startBtn);
  startBtnGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.011, 8, 6);
  const statusLed = makeMesh('rep_status_led', ledGeo, matCore, false);
  statusLed.position.set(L.ctrlCenterX + 0.056, L.bayY + 0.215, L.bayFrontZ + 0.010);
  animGroup.add(statusLed);
  ledGeo.dispose();

  // 6. Top header canopy, marquee signage, heat-exchanger vent & status beacon
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lowerW + 0.018, L.headerH, L.headerD, 0.026, 2, L.smooth, 0.96));
  const headerMesh = markNamedPart(makeMesh('replicator_header_cap', headerGeo, matBody));
  headerMesh.position.set(0, L.headerY + L.headerH * 0.5 - 0.012, L.bayCenterZ + 0.01);
  animGroup.add(headerMesh);
  bodyNodes.push(headerMesh);
  headerGeo.dispose();

  const marqueeFrameGeo = makeRecessedPanel(L.lowerW * 0.78, 0.11, 0.026, 0.014, 0.012, 0.005, { upAxis: '+z' });
  const marqueeFrame = makeMesh('rep_marquee_frame', marqueeFrameGeo, matTrim);
  marqueeFrame.position.set(0, L.headerY + L.headerH * 0.5 - 0.008, L.bayCenterZ + 0.01 + L.headerD * 0.5 + 0.004);
  animGroup.add(marqueeFrame);
  marqueeFrameGeo.dispose();

  const matMarqueeDecal = makeCanvasDecal('mat_rep_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14202B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF2D6';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MESS HALL SYNTH-04', w * 0.5, h * 0.64, w - 36);
  }, {
    width: 512, height: 96, transparent: false, roughness: 0.25, metalness: 0.1,
    emissive: '#FFE8B8', emissiveIntensity: nightMode ? 0.85 : 0.22,
    dayEmissive: '#FFE8B8', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('rep_marquee_sign', marqueeFrame, matMarqueeDecal, [L.lowerW * 0.74, 0.082], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Top-down detail: circular exhaust fan cowl, roof grab rails & status beacon
  const rVent = 0.135;
  const ventCowlGeo = makeLatheProfile([
    [0, 0], [rVent, 0], [rVent * 0.96, 0.048], [rVent * 0.76, 0.056], [rVent * 0.70, 0.022], [0, 0.022]
  ], 18);
  const ventCowl = markNamedPart(makeMesh('rep_roof_vent_cowl', ventCowlGeo, matSteel));
  ventCowl.position.set(-L.lowerW * 0.18, L.topY - 0.016, L.bayCenterZ);
  animGroup.add(ventCowl);
  ventCowlGeo.dispose();

  const rBeacon = 0.042;
  const beaconBaseGeo = makeLatheProfile([[0, 0], [rBeacon * 1.15, 0], [rBeacon, 0.026], [0, 0.026]], 14);
  const beaconBase = makeMesh('rep_beacon_base', beaconBaseGeo, matBrass);
  beaconBase.position.set(L.lowerW * 0.30, L.topY - 0.016, L.bayCenterZ + 0.08);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [rBeacon * 0.86, 0], [rBeacon * 0.84, 0.036], [rBeacon * 0.55, 0.062], [0, 0.072]
  ], 14);
  const beaconDome = markNamedPart(makeMesh('rep_status_beacon', beaconDomeGeo, matCore, false));
  beaconDome.position.set(L.lowerW * 0.30, L.topY + 0.008, L.bayCenterZ + 0.08);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const railGeo = makeTaperedTube([
    [-L.lowerW * 0.36, L.topY - 0.018, L.bayCenterZ - 0.16],
    [-L.lowerW * 0.36, L.topY + 0.042, L.bayCenterZ - 0.16],
    [L.lowerW * 0.36, L.topY + 0.042, L.bayCenterZ - 0.16],
    [L.lowerW * 0.36, L.topY - 0.018, L.bayCenterZ - 0.16]
  ], 0.012, 16, 8);
  const roofRail = makeMesh('rep_roof_grab_rail', railGeo, matTrim);
  animGroup.add(roofRail);
  railGeo.dispose();

  // 7. Back-3/4 service detail (-Z face): recessed hatch, power conduit, bumper rails & stencil
  const rearHatchGeo = makeRecessedPanel(L.lowerW * 0.66, 0.54, 0.034, 0.028, 0.020, 0.008, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('rep_rear_service_hatch', rearHatchGeo, matSteel));
  rearHatch.position.set(0, L.footH + L.plinthH + 0.44, -L.lowerD * 0.5 - 0.006);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [-L.lowerW * 0.26, L.footH + 0.18, -L.lowerD * 0.5 + 0.01],
    [-L.lowerW * 0.26, L.footH + 0.18, -L.lowerD * 0.5 - 0.065],
    [-L.lowerW * 0.26, L.bayY + 0.36, -L.lowerD * 0.5 - 0.065],
    [-L.lowerW * 0.26, L.bayY + 0.36, L.bayBackZ + 0.02]
  ], 0.019, 18, 8);
  const rearConduit = makeMesh('rep_rear_power_conduit', conduitGeo, matBrass);
  animGroup.add(rearConduit);
  conduitGeo.dispose();

  const bumperGeo = makeRoundedBox(L.lowerW * 0.88, 0.038, 0.034, 0.010, 1, 2.4);
  for (const by of [L.footH + L.plinthH + 0.12, L.headerY + 0.06]) {
    const bumper = makeMesh(`rep_rear_bumper_${by > 1 ? 'top' : 'bot'}`, bumperGeo, matTrim);
    bumper.position.set(0, by, -L.lowerD * 0.5 - 0.012);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_rep_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E5B23A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#22262C';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 18 - h * 0.35, h); ctx2d.lineTo(x - h * 0.35, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.fillStyle = '#22262C';
    ctx2d.fillRect(14, h * 0.26, w - 28, h * 0.48);
    ctx2d.fillStyle = '#F7E7B4';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIGH THERMAL SYNTH', w * 0.5, h * 0.58, w - 40);
  }, { width: 256, height: 96, transparent: false, roughness: 0.48, metalness: 0.05 });
  mountSurfaceDecal('rep_rear_hazard_plate', rearHatch, matHazardDecal, [L.lowerW * 0.46, 0.11], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Corner hardware rivets
  const rRivet = 0.010;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const ry of [L.footH + L.plinthH + 0.08, L.counterY - 0.03, L.headerY + L.headerH - 0.04]) {
      const riv = makeMesh(`rep_rivet_${sx > 0 ? 'l' : 'r'}_${Math.round(ry * 100)}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.lowerW * 0.5 - 0.022), ry, L.lowerD * 0.5 + 0.004);
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  // 8. Asymmetric Macro Accent: Right-side pressurized nutrient canister rack (+X)
  let rackGroup = null;
  if (hasCanisterRack) {
    rackGroup = makeGroup('replicator_canister_rack');
    animGroup.add(rackGroup);

    const rackX = L.lowerW * 0.5 + 0.095;
    const rackBaseY = L.counterY - 0.06;
    const canH = 0.44;
    const rCanister = 0.062;

    const shelfGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.085, -0.175], [0.085, -0.175], [0.085, 0.175], [-0.085, 0.175]
    ], 0.028, 0.006, { axis: 'y', cornerRadius: 0.016, bevelSegments: 1 }));
    const rackShelf = markNamedPart(makeMesh('rep_canister_shelf', shelfGeo, matTrim));
    rackShelf.position.set(rackX - 0.012, rackBaseY, L.bayCenterZ - 0.02);
    rackGroup.add(rackShelf);
    shelfGeo.dispose();

    const braceGeo = makeRoundedBox(0.14, 0.032, 0.30, 0.008, 1, 2.4);
    const upperBrace = makeMesh('rep_canister_upper_brace', braceGeo, matSteel);
    upperBrace.position.set(rackX - 0.028, rackBaseY + canH * 0.72, L.bayCenterZ - 0.02);
    rackGroup.add(upperBrace);
    braceGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [rCanister * 1.06, 0], [rCanister * 1.06, 0.036], [rCanister * 0.72, 0.054], [0, 0.054]
    ], 14);
    const glassTubeGeo = makeLatheProfile([
      [0, 0], [rCanister, 0], [rCanister, canH - 0.08], [0, canH - 0.08]
    ], 16);
    const fluidGeo = makeLatheProfile([
      [0, 0], [rCanister * 0.78, 0], [rCanister * 0.78, canH - 0.14], [0, canH - 0.14]
    ], 14);

    for (const [idx, cz, fMat] of [[1, L.bayCenterZ - 0.11, matFluidA], [2, L.bayCenterZ + 0.07, matFluidB]]) {
      const botCap = makeMesh(`rep_canister_bot_${idx}`, capGeo, matBrass);
      botCap.position.set(rackX, rackBaseY + 0.014, cz);
      rackGroup.add(botCap);

      const fluid = makeMesh(`rep_canister_fluid_${idx}`, fluidGeo, fMat, false);
      fluid.position.set(rackX, rackBaseY + 0.052, cz);
      rackGroup.add(fluid);

      const tube = makeMesh(`rep_canister_glass_${idx}`, glassTubeGeo, matGlass, false);
      tube.position.set(rackX, rackBaseY + 0.044, cz);
      rackGroup.add(tube);

      const topCap = makeMesh(`rep_canister_top_${idx}`, capGeo, matBrass);
      topCap.position.set(rackX, rackBaseY + canH - 0.042, cz);
      rackGroup.add(topCap);

      const hoseGeo = makeTaperedTube([
        [rackX, rackBaseY + canH + 0.008, cz],
        [rackX, rackBaseY + canH + 0.075, cz],
        [L.lowerW * 0.5 - 0.015, rackBaseY + canH + 0.075, cz]
      ], 0.014, 14, 8);
      const hose = makeMesh(`rep_canister_hose_${idx}`, hoseGeo, matTrim);
      rackGroup.add(hose);
      hoseGeo.dispose();
    }
    capGeo.dispose(); glassTubeGeo.dispose(); fluidGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.bayCenterX, L.bayY + L.bayBorder + 0.032, L.bayCenterZ + 0.045], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.ctrlCenterX, L.counterY + L.counterH - 0.004, L.lowerD * 0.5 + L.counterOverhangZ * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [L.lowerW * 0.08, L.topY - 0.012, L.bayCenterZ + 0.04], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bodyNodes, {
    name: 'col_replicator_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (rackGroup) {
    addAutoCollider(rackGroup, {
      name: 'col_canister_rack',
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