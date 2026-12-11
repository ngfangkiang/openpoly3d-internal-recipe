// Asset: bagless_upright_vacuum | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'bagless_upright_vacuum',
  name: 'Bagless Upright Vacuum',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'hinged_recline', 'customizable_colorway'],
  sceneTags: ['vacuum', 'appliance', 'interior', 'cleaning', 'bagless', 'cyclone', 'modern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    interior_socket: 'Inside transparent cyclone dust canister for dust/VFX status attachments',
    top_stack: 'Top carry-lid crown of the dust canister',
    slot_1: 'Onboard side accessory caddy for crevice or brush tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'titanium_magenta',
      options: ['titanium_magenta', 'arctic_cyan', 'obsidian_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.94,
      max: 1.22,
      step: 0.04
    },
    hasHoseAndTools: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Titanium Cyclone Pro',
      values: { colorway: 'titanium_magenta', accentColor: '', handleHeight: 1.08, hasHoseAndTools: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Arctic Upright',
      values: { colorway: 'arctic_cyan', accentColor: '', handleHeight: 0.94, hasHoseAndTools: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Obsidian Open-Bin',
      values: { colorway: 'obsidian_amber', accentColor: '', handleHeight: 1.22, hasHoseAndTools: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night LED Headlight Run',
      values: { colorway: 'titanium_magenta', accentColor: '#00E5FF', handleHeight: 1.12, hasHoseAndTools: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sleek Hose-Free Edition',
      values: { colorway: 'arctic_cyan', accentColor: '#FF9E2C', handleHeight: 1.16, hasHoseAndTools: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'robot_floor_vacuum_dock',
    'cordless_stick_vacuum',
    'utility_broom_dustpan_set',
    'modern_laundry_hamper'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['titanium_magenta', 'arctic_cyan', 'obsidian_amber'], 'titanium_magenta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleHeight = clamp(options.handleHeight, 0.94, 1.22, 1.08);
  const hasHoseAndTools = options.hasHoseAndTools !== undefined ? Boolean(options.hasHoseAndTools) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleHeight, hasHoseAndTools, openAmount, nightMode, scale: scaleVal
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
    titanium_magenta: {
      body: '#8E97A4',
      trim: '#353B45',
      rubber: '#23272E',
      metal: '#C5CFD9',
      accent: '#C93B6B',
      led: '#00E5FF',
      glass: '#BCE4F7'
    },
    arctic_cyan: {
      body: '#E8EEF4',
      trim: '#46505E',
      rubber: '#262B33',
      metal: '#B8C4D0',
      accent: '#2F8AD6',
      led: '#00E5FF',
      glass: '#CBEBFA'
    },
    obsidian_amber: {
      body: '#3C424D',
      trim: '#252931',
      rubber: '#1C1F25',
      metal: '#B4BCC6',
      accent: '#E08A2B',
      led: '#FF9E2C',
      glass: '#C9D8E6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.titanium_magenta;
  const accentHex = resolveHex(accentColor, pal.accent);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
  const rWheel = 0.082 * S;
  const rCaster = 0.018 * S;
  const rBall = 0.074 * S;
  const rBin = 0.088 * S;
  const rShroud = 0.044 * S;
  const headW = 0.34 * S;
  const headH = 0.068 * S;
  const headD = 0.23 * S;
  const headZ = 0.075 * S;
  const wheelX = 0.162 * S;
  const wheelZ = -0.062 * S;
  const reclineY = rWheel + 0.004 * S;
  const reclineZ = wheelZ;
  const canisterBotY = 0.165 * S;
  const canisterH = 0.38 * S;
  const canisterTopY = canisterBotY + canisterH;
  const canisterZ = 0.078 * S;
  const spineZ = -0.028 * S;
  const totalH = handleHeight * S;
  const spineTopY = totalH - reclineY - 0.185 * S;
  const handleTopY = totalH - reclineY;

  const L = strictLayout({
    S, smooth, rWheel, rCaster, rBall, rBin, rShroud,
    headW, headH, headD, headZ, wheelX, wheelZ,
    reclineY, reclineZ, canisterBotY, canisterH, canisterTopY, canisterZ,
    spineZ, totalH, spineTopY, handleTopY
  });

  const matBody = makeMat('mat_vac_body', 'primary_surface', {
    color: pal.body, roughness: 0.40, metalness: 0.10, hdrMetalness: 0.22
  });
  const matTrim = makeMat('mat_vac_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.74, metalness: 0.04, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_vac_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
  });
  const matMetal = makeMat('mat_vac_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_vac_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.34, metalness: 0.16, hdrMetalness: 0.35
  });
  const matGlass = makeMat('mat_vac_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_vac_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.titanium_magenta;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_vac_body) matByName.mat_vac_body.color.set(p.body);
    if (matByName.mat_vac_trim) matByName.mat_vac_trim.color.set(p.trim);
    if (matByName.mat_vac_rubber) matByName.mat_vac_rubber.color.set(p.rubber);
    if (matByName.mat_vac_metal) matByName.mat_vac_metal.color.set(p.metal);
    if (matByName.mat_vac_accent) matByName.mat_vac_accent.color.set(aHex);
    if (matByName.mat_vac_glass) matByName.mat_vac_glass.color.set(p.glass);
    if (matByName.mat_vac_led) {
      matByName.mat_vac_led.color.set(lHex);
      setDayEmissive(matByName.mat_vac_led, lHex, 0.22);
      setNightEmissive(matByName.mat_vac_led, lHex, 1.65);
    }
  });

  // ---- 1. Cleaner Head & Floor Carriage (Stationary on Floor) ----
  const headBaseGeo = makeRoundedBox(L.headW, L.headH, L.headD, 0.020 * S, 2, L.smooth);
  const headBase = markNamedPart(makeMesh('vac_cleaner_head', headBaseGeo, matBody));
  headBase.position.set(0, L.rCaster + L.headH * 0.5 - 0.004 * S, L.headZ);
  animGroup.add(headBase);
  headBaseGeo.dispose();

  const solePlateGeo = makeRoundedBox(L.headW - 0.018 * S, 0.016 * S, L.headD - 0.018 * S, 0.006 * S, 1, 2.6);
  const solePlate = makeMesh('vac_sole_plate', solePlateGeo, matTrim);
  solePlate.position.set(0, 0.016 * S, L.headZ);
  animGroup.add(solePlate);
  solePlateGeo.dispose();

  const bumperGeo = makeRoundedBox(L.headW + 0.018 * S, 0.026 * S, 0.032 * S, 0.010 * S, 2, 2.4);
  const bumper = markNamedPart(makeMesh('vac_front_bumper', bumperGeo, matRubber));
  bumper.position.set(0, 0.032 * S, L.headZ + L.headD * 0.5 - 0.004 * S);
  animGroup.add(bumper);
  bumperGeo.dispose();

  // Front LED Headlight Strip
  const ledBezelGeo = makeRecessedPanel(L.headW * 0.62, 0.022 * S, 0.018 * S, 0.004 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' });
  const ledBezel = makeMesh('vac_headlight_bezel', ledBezelGeo, matTrim);
  ledBezel.position.set(0, 0.056 * S, L.headZ + L.headD * 0.5 + 0.002 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.headW * 0.54, 0.011 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('vac_headlight_led', ledBarGeo, matLed, false));
  ledBar.position.set(0, 0.056 * S, L.headZ + L.headD * 0.5 + 0.008 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  // Recessed Brushroll Bay + Spinning Brushroll + Clear Viewing Window
  const brushBayGeo = makeRecessedPanel(L.headW * 0.78, 0.028 * S, 0.072 * S, 0.010 * S, 0.020 * S, 0.005 * S, { upAxis: '+y' });
  const brushBay = makeMesh('vac_brushroll_bay', brushBayGeo, matTrim);
  brushBay.position.set(0, L.rCaster + L.headH - 0.002 * S, L.headZ + 0.042 * S);
  animGroup.add(brushBay);
  brushBayGeo.dispose();

  const brushPivot = markNamedPart(mountPivotAtLocal('brushroll_pivot', animGroup, [0, 0.056 * S, L.headZ + 0.042 * S], {
    role: 'brushroll_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 160, spinAxis: 'x' }
  }));

  const brushCoreGeo = makeLatheProfile([
    [0, -L.headW * 0.34],
    [0.017 * S, -L.headW * 0.34],
    [0.017 * S, L.headW * 0.34],
    [0, L.headW * 0.34]
  ], 10);
  const brushCore = makeMesh('vac_brushroll_core', brushCoreGeo, matMetal);
  brushCore.rotation.z = -Math.PI * 0.5;
  brushPivot.add(brushCore);
  brushCoreGeo.dispose();

  const bristleRingGeo = makeRoundedBox(0.014 * S, 0.042 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 6; i++) {
    const bx = (-0.28 + i * 0.112) * L.headW;
    const bristle = makeMesh(`vac_brush_fin_${i + 1}`, bristleRingGeo, i % 2 === 0 ? matAccent : matRubber);
    bristle.position.set(bx, 0, 0);
    bristle.rotation.x = i * 0.52;
    brushPivot.add(bristle);
  }
  bristleRingGeo.dispose();

  const brushWindowGeo = makeRoundedBox(L.headW * 0.74, 0.018 * S, 0.064 * S, 0.008 * S, 2, 2.2);
  const brushWindow = makeMesh('vac_brushroll_window', brushWindowGeo, matGlass, false);
  brushWindow.position.set(0, L.rCaster + L.headH + 0.010 * S, L.headZ + 0.042 * S);
  animGroup.add(brushWindow);
  brushWindowGeo.dispose();

  // Front Floor Casters (Touching y = 0)
  const casterGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rCaster, -0.012 * S],
    [L.rCaster, 0.012 * S],
    [0, 0.012 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const caster = makeMesh(`vac_front_caster_${sx > 0 ? 'l' : 'r'}`, casterGeo, matRubber);
    caster.rotation.z = -Math.PI * 0.5;
    caster.position.set(sx * 0.115 * S, L.rCaster, L.headZ + 0.055 * S);
    animGroup.add(caster);
  }
  casterGeo.dispose();

  // Swivel Steering Ball & Suction Throat Bridge
  const ballGeo = new THREE.SphereGeometry(L.rBall, 14, 10);
  const swivelBall = markNamedPart(makeMesh('vac_swivel_ball', ballGeo, matBody));
  swivelBall.position.set(0, L.rWheel, L.wheelZ);
  animGroup.add(swivelBall);
  ballGeo.dispose();

  const throatGeo = makeTaperedTube([
    [0, 0.058 * S, L.headZ - 0.015 * S],
    [0, 0.072 * S, L.headZ - 0.075 * S],
    [0, L.rWheel, L.wheelZ + 0.010 * S]
  ], [0.036 * S, 0.032 * S, 0.038 * S], 10, 10, { capEnds: true });
  const suctionThroat = makeMesh('vac_suction_throat', throatGeo, matTrim);
  animGroup.add(suctionThroat);
  throatGeo.dispose();

  // Rear Main Axle & Twin Transport Wheels (Touching y = 0)
  makeStrutBetween(
    'vac_rear_axle',
    [-L.wheelX, L.rWheel, L.wheelZ],
    [L.wheelX, L.rWheel, L.wheelZ],
    0.015 * S,
    matMetal,
    { parent: animGroup, embed: 0.015 * S }
  );

  const wheelTireGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rWheel * 0.90, -0.022 * S],
    [L.rWheel, -0.014 * S],
    [L.rWheel, 0.014 * S],
    [L.rWheel * 0.90, 0.022 * S],
    [0, 0.022 * S]
  ], 16);
  const wheelHubGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rWheel * 0.56, -0.024 * S],
    [L.rWheel * 0.56, 0.024 * S],
    [0, 0.024 * S]
  ], 12);
  const wheelCapGeo = new THREE.SphereGeometry(L.rWheel * 0.24, 10, 8);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sx * L.wheelX, L.rWheel, L.wheelZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    const tire = makeMesh(`vac_wheel_tire_${tag}`, wheelTireGeo, matRubber);
    tire.rotation.z = -Math.PI * 0.5;
    const hub = makeMesh(`vac_wheel_hub_${tag}`, wheelHubGeo, matMetal);
    hub.rotation.z = -Math.PI * 0.5;
    const cap = makeMesh(`vac_wheel_cap_${tag}`, wheelCapGeo, matAccent);
    cap.position.set(sx * 0.020 * S, 0, 0);
    wPivot.add(tire, hub, cap);
  }
  wheelTireGeo.dispose(); wheelHubGeo.dispose(); wheelCapGeo.dispose();

  // Asymmetric Rear Foot Recline Pedal (-X side)
  const pedalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.020 * S, 0.068 * S, 0.007 * S, 1, 2.5));
  const pedal = markNamedPart(makeMesh('vac_recline_pedal', pedalGeo, matAccent));
  pedal.position.set(-0.095 * S, 0.068 * S, L.wheelZ - 0.062 * S);
  pedal.rotation.x = 0.22;
  animGroup.add(pedal);
  pedalGeo.dispose();

  // ---- 2. Reclining Upright Body Assembly (`lever_pivot`) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.reclineY, L.reclineZ], {
    role: 'recline_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: 0
  }));
  const reclineOff = makeOffsetGroup(leverPivot, 'recline_offset', { rot: [0, 0, 0] });

  // Lower Motor Pod Housing
  const motorPodGeo = makeRoundedBox(0.195 * S, 0.165 * S, 0.185 * S, 0.036 * S, 2, L.smooth);
  const motorPod = markNamedPart(makeMesh('vac_motor_pod', motorPodGeo, matBody));
  motorPod.position.set(0, 0.095 * S, 0.032 * S);
  reclineOff.add(motorPod);
  motorPodGeo.dispose();

  // Side HEPA Exhaust Louver Vents on Motor Pod
  const ventGeo = makeRecessedPanel(0.016 * S, 0.072 * S, 0.095 * S, 0.008 * S, 0.009 * S, 0.003 * S, { upAxis: '+x' });
  for (const sx of [-1, 1]) {
    const vent = makeMesh(`vac_hepa_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matTrim);
    vent.position.set(sx * 0.096 * S, 0.098 * S, 0.032 * S);
    if (sx < 0) vent.rotation.y = Math.PI;
    reclineOff.add(vent);
  }
  ventGeo.dispose();

  // Rear HEPA Cartridge Service Panel (Back 3/4 detail)
  const rearPanelGeo = makeRecessedPanel(0.125 * S, 0.110 * S, 0.022 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('vac_rear_hepa_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, 0.095 * S, -0.056 * S);
  reclineOff.add(rearPanel);
  rearPanelGeo.dispose();

  // Twin Brushed Aluminum Structural Spine Rails (Behind Canister, clear of lid arc)
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `vac_spine_rail_${tag}`,
      [sx * 0.048 * S, 0.14 * S, L.spineZ],
      [sx * 0.040 * S, L.spineTopY + 0.02 * S, L.spineZ],
      0.015 * S,
      matMetal,
      { parent: reclineOff, embed: 0.016 * S }
    );
  }

  // Rear Structural Spine Plate + Cord Wrap Hooks + Coiled Power Cable
  const spineCoreGeo = makeRoundedBox(0.088 * S, L.spineTopY - 0.16 * S, 0.034 * S, 0.012 * S, 2, L.smooth);
  const spineCore = markNamedPart(makeMesh('vac_spine_core', spineCoreGeo, matTrim));
  spineCore.position.set(0, (0.16 * S + L.spineTopY) * 0.5, L.spineZ - 0.006 * S);
  reclineOff.add(spineCore);
  spineCoreGeo.dispose();

  const cordHookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.042 * S, 0.034 * S, 0.008 * S, 1, 2.6));
  const lowerHookY = 0.28 * S;
  const upperHookY = L.spineTopY - 0.08 * S;
  for (const [hIdx, hy] of [[1, lowerHookY], [2, upperHookY]]) {
    const hook = makeMesh(`vac_cord_hook_${hIdx}`, cordHookGeo, matAccent);
    hook.position.set(0, hy, L.spineZ - 0.034 * S);
    reclineOff.add(hook);
  }
  cordHookGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0, lowerHookY - 0.015 * S, L.spineZ - 0.034 * S],
    [0.022 * S, (lowerHookY + upperHookY) * 0.5, L.spineZ - 0.036 * S],
    [0, upperHookY + 0.015 * S, L.spineZ - 0.034 * S],
    [-0.022 * S, (lowerHookY + upperHookY) * 0.5, L.spineZ - 0.036 * S]
  ], 0.0075 * S, 20, 8, { closed: true });
  const powerCord = makeMesh('vac_coiled_cord', cordGeo, matRubber);
  reclineOff.add(powerCord);
  cordGeo.dispose();

  // ---- 3. Bagless Multi-Cyclone Dust Canister & Hinged Lid (`lid_pivot`) ----
  const binCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rBin + 0.005 * S, 0],
    [L.rBin + 0.005 * S, 0.036 * S],
    [L.rBin, 0.044 * S],
    [0, 0.044 * S]
  ], 18);
  const binBaseCollar = markNamedPart(makeMesh('vac_canister_base', binCollarGeo, matTrim));
  binBaseCollar.position.set(0, L.canisterBotY, L.canisterZ);
  reclineOff.add(binBaseCollar);
  binCollarGeo.dispose();

  // Inner Perforated Metal Cyclone Shroud (Visible through glass)
  const shroudGeo = makeLatheProfile([
    [0, 0.038 * S],
    [L.rShroud * 1.18, 0.042 * S],
    [L.rShroud * 0.96, 0.145 * S],
    [L.rShroud * 1.04, 0.255 * S],
    [L.rBin * 0.86, 0.275 * S],
    [L.rBin * 0.86, 0.345 * S],
    [0, 0.352 * S]
  ], 16);
  const cycloneShroud = markNamedPart(makeMesh('vac_cyclone_shroud', shroudGeo, matMetal));
  cycloneShroud.position.set(0, L.canisterBotY, L.canisterZ);
  reclineOff.add(cycloneShroud);
  shroudGeo.dispose();

  // Vortex Baffle Disc & MAX Fill Ring
  const baffleGeo = makeLatheProfile([
    [0, 0],
    [L.rBin * 0.72, 0.006 * S],
    [L.rBin * 0.72, 0.018 * S],
    [0, 0.024 * S]
  ], 14);
  const baffle = makeMesh('vac_vortex_baffle', baffleGeo, matAccent);
  baffle.position.set(0, L.canisterBotY + 0.115 * S, L.canisterZ);
  reclineOff.add(baffle);
  baffleGeo.dispose();

  // 8 Radial Multi-Cyclone Cones inside Upper Bin Crown
  const coneGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0.004 * S],
    [0.019 * S, 0.088 * S],
    [0, 0.092 * S]
  ], 10);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const rRing = L.rBin * 0.56;
    const cone = makeMesh(`vac_cyclone_cone_${i + 1}`, coneGeo, matAccent);
    cone.position.set(
      Math.cos(ang) * rRing,
      L.canisterBotY + 0.245 * S,
      L.canisterZ + Math.sin(ang) * rRing
    );
    cone.rotation.z = -Math.cos(ang) * 0.14;
    cone.rotation.x = Math.sin(ang) * 0.14;
    reclineOff.add(cone);
  }
  coneGeo.dispose();

  // Transparent Outer Polycarbonate Dust Bin (FrontSide, depthWrite: false)
  const binGlassGeo = makeLatheProfile([
    [0, 0.036 * S],
    [L.rBin, 0.038 * S],
    [L.rBin, L.canisterH - 0.014 * S],
    [L.rBin * 0.96, L.canisterH],
    [0, L.canisterH]
  ], 20);
  const binGlass = markNamedPart(makeMesh('vac_dust_bin_glass', binGlassGeo, matGlass, false));
  binGlass.position.set(0, L.canisterBotY, L.canisterZ);
  reclineOff.add(binGlass);
  binGlassGeo.dispose();

  // Hinged Canister Lid (`lid_pivot` at upper-rear rim of canister: Z <= canisterZ)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', reclineOff, [0, L.canisterTopY, L.canisterZ - L.rBin], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidCapGeo = makeLatheProfile([
    [0, 0],
    [L.rBin + 0.008 * S, 0],
    [L.rBin + 0.008 * S, 0.026 * S],
    [L.rBin * 0.88, 0.044 * S],
    [0, 0.048 * S]
  ], 18);
  const lidCap = markNamedPart(makeMesh('vac_canister_lid', lidCapGeo, matBody));
  lidCap.position.set(0, 0, L.rBin);
  lidOffset.add(lidCap);
  lidCapGeo.dispose();

  const lidLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.034 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const lidLatch = makeMesh('vac_lid_latch', lidLatchGeo, matAccent);
  lidLatch.position.set(0, 0.012 * S, L.rBin * 2.0 + 0.008 * S);
  lidOffset.add(lidLatch);
  lidLatchGeo.dispose();

  const carryArchGeo = makeTaperedTube([
    [-0.048 * S, 0.038 * S, L.rBin],
    [-0.038 * S, 0.088 * S, L.rBin],
    [0.038 * S, 0.088 * S, L.rBin],
    [0.048 * S, 0.038 * S, L.rBin]
  ], 0.011 * S, 14, 8, { capEnds: true });
  const carryArch = makeMesh('vac_bin_carry_handle', carryArchGeo, matTrim);
  lidOffset.add(carryArch);
  carryArchGeo.dispose();

  // ---- 4. Upper Ergonomic Handle, Control Pod & Brand Badge ----
  const upperPodGeo = makeRoundedBox(0.118 * S, 0.105 * S, 0.086 * S, 0.024 * S, 2, L.smooth);
  const upperPod = markNamedPart(makeMesh('vac_upper_console', upperPodGeo, matBody));
  upperPod.position.set(0, L.spineTopY + 0.028 * S, L.spineZ + 0.012 * S);
  reclineOff.add(upperPod);
  upperPodGeo.dispose();

  // Front Console Telemetry & Brand Badge Decal
  const matConsoleDecal = makeCanvasDecal('mat_vac_console_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6C7A8C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CYCLONE', w * 0.5, h * 0.36, w - 44);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('HEPA PRO', w * 0.5, h * 0.58, w - 48);
    for (let b = 0; b < 4; b++) {
      ctx2d.fillStyle = b < 3 ? '#00E5FF' : '#46505E';
      ctx2d.fillRect(46 + b * 44, h * 0.72, 32, 18);
    }
  }, { width: 256, height: 192, roughness: 0.24, metalness: 0.12, transparent: false });

  mountSurfaceDecal('vac_console_badge', upperPod, matConsoleDecal, [0.084 * S, 0.064 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: reclineOff
  });

  // Ergonomic Closed-Loop D-Grip Handle
  const handleLoopGeo = makeTaperedTube([
    [0, L.spineTopY + 0.065 * S, L.spineZ + 0.008 * S],
    [0, L.handleTopY - 0.024 * S, L.spineZ - 0.012 * S],
    [0, L.handleTopY, L.spineZ + 0.048 * S],
    [0, L.handleTopY - 0.052 * S, L.spineZ + 0.086 * S],
    [0, L.spineTopY + 0.072 * S, L.spineZ + 0.044 * S]
  ], [0.020 * S, 0.019 * S, 0.021 * S, 0.018 * S, 0.016 * S], 22, 10, { capEnds: true });
  const handleLoop = markNamedPart(makeMesh('vac_ergo_handle', handleLoopGeo, matTrim));
  reclineOff.add(handleLoop);
  handleLoopGeo.dispose();

  const gripPadGeo = makeTaperedTube([
    [0, L.handleTopY - 0.006 * S, L.spineZ + 0.008 * S],
    [0, L.handleTopY + 0.003 * S, L.spineZ + 0.046 * S],
    [0, L.handleTopY - 0.028 * S, L.spineZ + 0.076 * S]
  ], 0.023 * S, 12, 10, { capEnds: true });
  const gripPad = makeMesh('vac_handle_grip_pad', gripPadGeo, matRubber);
  reclineOff.add(gripPad);
  gripPadGeo.dispose();

  // Power Button + Illuminated Status Ring on Handle Crown
  const powerRingGeo = new THREE.TorusGeometry(0.015 * S, 0.004 * S, 8, 16);
  const powerRing = makeMesh('vac_power_led_ring', powerRingGeo, matLed, false);
  powerRing.rotation.x = Math.PI * 0.5;
  powerRing.position.set(0, L.handleTopY + 0.022 * S, L.spineZ + 0.028 * S);
  reclineOff.add(powerRing);
  powerRingGeo.dispose();

  const powerBtnGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.011 * S, 0.012 * S],
    [0, 0.014 * S]
  ], 10);
  const powerBtn = markNamedPart(makeMesh('vac_power_button', powerBtnGeo, matAccent));
  powerBtn.position.set(0, L.handleTopY + 0.014 * S, L.spineZ + 0.028 * S);
  reclineOff.add(powerBtn);
  powerBtnGeo.dispose();

  // ---- 5. Optional Stretch Hose, Wand Holster & Onboard Tools (`hasHoseAndTools`) ----
  if (hasHoseAndTools) {
    // Stretch Accordion Hose looping along +X side
    const hoseGeo = makeTaperedTube([
      [0.088 * S, 0.135 * S, 0.005 * S],
      [0.128 * S, 0.250 * S, -0.022 * S],
      [0.122 * S, 0.480 * S, -0.042 * S],
      [0.095 * S, L.spineTopY - 0.02 * S, -0.026 * S],
      [0.078 * S, 0.420 * S, -0.056 * S],
      [0.082 * S, 0.205 * S, -0.046 * S]
    ], 0.020 * S, 26, 10, { capEnds: true });
    const stretchHose = markNamedPart(makeMesh('vac_stretch_hose', hoseGeo, matRubber));
    reclineOff.add(stretchHose);
    hoseGeo.dispose();

    // Hose Collar Clip at Upper Spine (+X)
    const hoseClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.036 * S, 0.048 * S, 0.008 * S, 1, 2.6));
    const hoseClip = makeMesh('vac_hose_clip', hoseClipGeo, matAccent);
    hoseClip.position.set(0.084 * S, L.spineTopY - 0.025 * S, -0.026 * S);
    reclineOff.add(hoseClip);
    hoseClipGeo.dispose();

    // Onboard Tool Caddy on -X side (Crevice Nozzle + Dusting Brush)
    const caddyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.078 * S, 0.052 * S, 0.008 * S, 1, 2.6));
    const toolCaddy = markNamedPart(makeMesh('vac_tool_caddy', caddyGeo, matTrim));
    toolCaddy.position.set(-0.072 * S, 0.36 * S, L.spineZ + 0.004 * S);
    reclineOff.add(toolCaddy);
    caddyGeo.dispose();

    const creviceGeo = makeLatheProfile([
      [0, 0],
      [0.017 * S, 0],
      [0.016 * S, 0.065 * S],
      [0.009 * S, 0.195 * S],
      [0, 0.200 * S]
    ], 10, [0.75, 1.0, 1.35]);
    const creviceTool = markNamedPart(makeMesh('vac_crevice_nozzle', creviceGeo, matBody));
    creviceTool.position.set(-0.096 * S, 0.34 * S, L.spineZ + 0.018 * S);
    reclineOff.add(creviceTool);
    creviceGeo.dispose();

    const brushToolGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.018 * S, 0.055 * S],
      [0.028 * S, 0.072 * S],
      [0.026 * S, 0.102 * S],
      [0, 0.104 * S]
    ], 12);
    const dustBrush = makeMesh('vac_dusting_brush', brushToolGeo, matAccent);
    dustBrush.position.set(-0.094 * S, 0.24 * S, L.spineZ - 0.022 * S);
    dustBrush.rotation.x = Math.PI;
    reclineOff.add(dustBrush);
    brushToolGeo.dispose();
  }

  // ---- 6. Standard Sockets & Colliders ----
  addSocket('interior_socket', reclineOff, [0, L.canisterBotY + L.canisterH * 0.45, L.canisterZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.095 * S, L.rBin], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', reclineOff, [-0.096 * S, 0.36 * S, L.spineZ + 0.010 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider([headBase, swivelBall], {
    name: 'col_vacuum_head',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(reclineOff, {
    name: 'col_vacuum_body',
    type: 'box',
    parentNode: reclineOff,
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