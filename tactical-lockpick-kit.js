// Asset: tactical_lockpick_kit | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Clamshell tactical lockpick case with hinged lid, EVA foam tray, precision picks, tensioners & optional LED worklight.

export const meta = {
  id: 'tactical_lockpick_kit',
  name: 'Tactical Lockpick Kit',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'tactical_tool_kit', 'customizable_colorway'],
  sceneTags: ['tactical', 'lockpick', 'kit', 'tool', 'case', 'stealth', 'prop', 'gameplay'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the EVA foam tray for placing extra bypass tools or pickups',
    top_stack: 'Top outer surface of the clamshell lid for stacking small tactical gear',
    slot_1: 'Primary lockpick bay inside the lower foam organizer'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_black',
      options: ['matte_black', 'olive_drab', 'desert_tan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.52,
      step: 0.02
    },
    pickCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasWorklightModule: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.7,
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
      label: 'Stealth Ops Kit (Open)',
      values: { colorway: 'matte_black', accentColor: '', caseWidth: 0.44, pickCount: 5, hasWorklightModule: true, openAmount: 0.7, nightMode: false }
    },
    compact_min: {
      label: 'Compact Field Case (Closed)',
      values: { colorway: 'olive_drab', accentColor: '', caseWidth: 0.36, pickCount: 3, hasWorklightModule: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Master Bypass Kit (Wide Open)',
      values: { colorway: 'desert_tan', accentColor: '', caseWidth: 0.52, pickCount: 7, hasWorklightModule: true, openAmount: 0.9, nightMode: false }
    },
    night_or_state: {
      label: 'Night Ops Illuminated Kit',
      values: { colorway: 'matte_black', accentColor: '#00E5FF', caseWidth: 0.46, pickCount: 6, hasWorklightModule: true, openAmount: 0.8, nightMode: true }
    },
    alt_silhouette: {
      label: 'Field Recon Ajar Kit',
      values: { colorway: 'olive_drab', accentColor: '#FF9E2C', caseWidth: 0.48, pickCount: 4, hasWorklightModule: false, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'tactical_keypad_panel',
    'heavy_padlock_prop',
    'portable_hacking_deck',
    'field_tool_pouch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_black', 'olive_drab', 'desert_tan'], 'matte_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.36, 0.52, 0.44);
  const pickCount = clampInt(options.pickCount, 3, 7, 5);
  const hasWorklightModule = options.hasWorklightModule !== undefined ? Boolean(options.hasWorklightModule) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.7);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, caseWidth, pickCount, hasWorklightModule, openAmount, nightMode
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
    matte_black: {
      shell: '#2D333B',
      bumper: '#1F242B',
      foam: '#252B33',
      darkMetal: '#3E4752',
      steel: '#C4CFD9',
      brass: '#D4A24C',
      strap: '#46505C',
      led: '#00E5FF'
    },
    olive_drab: {
      shell: '#4B5E40',
      bumper: '#2B322A',
      foam: '#242A25',
      darkMetal: '#3B424A',
      steel: '#C0CBD6',
      brass: '#D8A64A',
      strap: '#7C684C',
      led: '#FF9E2C'
    },
    desert_tan: {
      shell: '#9E8361',
      bumper: '#3B322A',
      foam: '#272420',
      darkMetal: '#48403A',
      steel: '#C2CCD6',
      brass: '#D4A24C',
      strap: '#546148',
      led: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_black;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = 1.0;
  const baseW = caseWidth * S;
  const baseD = 0.28 * S;
  const footH = 0.012 * S;
  const baseH = 0.058 * S;
  const lidH = 0.038 * S;
  const wallT = 0.016 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const trayW = baseW - wallT * 2 - 0.008 * S;
  const trayD = baseD - wallT * 2 - 0.008 * S;
  const trayH = baseH * 0.44;
  const trayFloorY = footH + baseH * 0.26;
  const trayTopY = trayFloorY + trayH;

  const L = strictLayout({
    S, baseW, baseD, footH, baseH, lidH, wallT,
    lidHingeY, lidHingeZ, trayW, trayD, trayH, trayFloorY, trayTopY,
    pickCount, hasWorklightModule: hasWorklightModule ? 1 : 0
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matShell = makeMat('mat_case_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matBumper = makeMat('mat_case_bumper', 'secondary_trim', {
    color: pal.bumper, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matFoam = makeMat('mat_foam_tray', 'cloth_accent', {
    color: pal.foam, roughness: 0.90, metalness: 0.01,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matStrap = makeMat('mat_tactical_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matDarkMetal = makeMat('mat_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_steel_tool', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
    color: '#9ADCF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_led_core', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_black;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.shell);
    if (matByName.mat_case_bumper) matByName.mat_case_bumper.color.set(p.bumper);
    if (matByName.mat_foam_tray) matByName.mat_foam_tray.color.set(p.foam);
    if (matByName.mat_tactical_strap) matByName.mat_tactical_strap.color.set(p.strap);
    if (matByName.mat_dark_metal) matByName.mat_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_steel_tool) matByName.mat_steel_tool.color.set(p.steel);
    if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
    if (matByName.mat_led_core) {
      matByName.mat_led_core.color.set(lHex);
      setDayEmissive(matByName.mat_led_core, lHex, 0.22);
      setNightEmissive(matByName.mat_led_core, lHex, 1.45);
    }
  });

  // 1. Lower Clamshell Base (True Hollow Cavity)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.74, 0.006 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('case_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Rubber gasket rim along top lip of base
  const gasketGeo = makeRecessedPanel(L.baseW - 0.008 * S, 0.006 * S, L.baseD - 0.008 * S, 0.008 * S, 0.005 * S, 0.002 * S, { upAxis: '+y' });
  const gasketMesh = makeMesh('case_gasket_rim', gasketGeo, matBumper);
  gasketMesh.position.set(0, L.lidHingeY - 0.001 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // Corner Feet & Protective Bumpers
  const footGeo = makeRoundedBox(0.046 * S, L.footH + 0.004 * S, 0.046 * S, 0.006 * S, 2, smoothVal);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH * 0.88, 0.036 * S, 0.008 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`case_foot_${tag}`, footGeo, matBumper);
      foot.position.set(sx * (L.baseW * 0.5 - 0.032 * S), L.footH * 0.5 + 0.002 * S, sz * (L.baseD * 0.5 - 0.032 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`case_bumper_${tag}`, bumperGeo, matBumper);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.009 * S), L.footH + L.baseH * 0.48, sz * (L.baseD * 0.5 - 0.009 * S));
      animGroup.add(bumper);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();

  // Molded Side & Rear Structural Ribs (back_34 & side detail)
  const sideRibGeo = makeRoundedBox(0.012 * S, L.baseH * 0.66, 0.018 * S, 0.004 * S, 2, smoothVal);
  for (const sx of [-1, 1]) {
    for (const [ri, rz] of [-0.065, 0.0, 0.065].entries()) {
      const rib = makeMesh(`case_side_rib_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, sideRibGeo, matShell);
      rib.position.set(sx * (L.baseW * 0.5 + 0.001 * S), L.footH + L.baseH * 0.48, rz * S);
      animGroup.add(rib);
    }
  }
  sideRibGeo.dispose();

  const rearRibGeo = makeRoundedBox(0.018 * S, L.baseH * 0.68, 0.012 * S, 0.004 * S, 2, smoothVal);
  for (const [ri, rx] of [-L.baseW * 0.14, 0, L.baseW * 0.14].entries()) {
    const rRib = makeMesh(`case_rear_rib_${ri + 1}`, rearRibGeo, matShell);
    rRib.position.set(rx, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.001 * S);
    animGroup.add(rRib);
  }
  rearRibGeo.dispose();

  // Rear Twin Barrel Hinges
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.020 * S, 0.005 * S, 2, smoothVal));
  const rPin = 0.0055 * S;
  const hingePinGeo = new THREE.CylinderGeometry(rPin, rPin, 0.064 * S, 8);
  for (const [hi, hx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const sideTag = hi === 0 ? 'r' : 'l';
    const knuckle = markNamedPart(makeMesh(`hinge_knuckle_${sideTag}`, hingeKnuckleGeo, matDarkMetal));
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`hinge_pin_${sideTag}`, hingePinGeo, matSteel);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.007 * S);
    animGroup.add(pin);
  }
  hingeKnuckleGeo.dispose();
  hingePinGeo.dispose();

  // Front Pressure Valve & Status LED Affordance
  const rValve = 0.013 * S;
  const valveGeo = makeLatheProfile([
    [0, 0], [rValve, 0], [rValve, 0.008 * S], [rValve * 0.72, 0.011 * S], [0, 0.011 * S]
  ], 12);
  const valveMesh = makeMesh('case_pressure_valve', valveGeo, matDarkMetal);
  valveMesh.rotation.x = Math.PI * 0.5;
  valveMesh.position.set(-L.baseW * 0.21, L.footH + L.baseH * 0.46, L.baseD * 0.5 - 0.002 * S);
  animGroup.add(valveMesh);
  valveGeo.dispose();

  const statusBezelGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, smoothVal);
  const statusBezel = makeMesh('status_led_bezel', statusBezelGeo, matDarkMetal);
  statusBezel.position.set(L.baseW * 0.21, L.footH + L.baseH * 0.50, L.baseD * 0.5 + 0.002 * S);
  animGroup.add(statusBezel);
  statusBezelGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.012 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const statusLed = markNamedPart(makeMesh('status_led_core', statusLedGeo, matLed, false));
  statusLed.position.set(L.baseW * 0.21, L.footH + L.baseH * 0.50, L.baseD * 0.5 + 0.0065 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  // Front Folding Tactical Carry Handle (Zeroed Pivot + Offset)
  const handleBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.024 * S, 0.018 * S, 0.004 * S, 1, smoothVal));
  const handleSpan = 0.064 * S;
  for (const sx of [-1, 1]) {
    const boss = makeMesh(`handle_boss_${sx > 0 ? 'l' : 'r'}`, handleBossGeo, matDarkMetal);
    boss.position.set(sx * handleSpan, L.footH + L.baseH * 0.46, L.baseD * 0.5 + 0.004 * S);
    animGroup.add(boss);
  }
  handleBossGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.footH + L.baseH * 0.46, L.baseD * 0.5 + 0.008 * S], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 15] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_fold_offset', { rot: [0.12, 0, 0] });
  const handleArmL = makeStrutBetween('handle_arm_l', [handleSpan, 0, 0], [handleSpan * 0.88, 0, 0.036 * S], 0.0065 * S, matDarkMetal, { embed: 0.004 * S, parent: handleOffset });
  const handleArmR = makeStrutBetween('handle_arm_r', [-handleSpan, 0, 0], [-handleSpan * 0.88, 0, 0.036 * S], 0.0065 * S, matDarkMetal, { embed: 0.004 * S, parent: handleOffset });
  void handleArmL;
  void handleArmR;

  const handleGripGeo = makeRoundedBox(handleSpan * 1.92, 0.018 * S, 0.018 * S, 0.006 * S, 2, smoothVal);
  const handleGrip = markNamedPart(makeMesh('carry_handle_grip', handleGripGeo, matBumper));
  handleGrip.position.set(0, 0, 0.038 * S);
  handleOffset.add(handleGrip);
  handleGripGeo.dispose();

  // Twin Articulated Front Latches (Swing slightly open when openAmount > 0)
  const latchBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.016 * S, 0.004 * S, 2, smoothVal));
  const latchPinGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.040 * S, 8);
  const latchReleaseRad = openAmount > 0.02 ? 0.42 * openAmount : 0.0;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const latchX = sx * (L.baseW * 0.34);
    const latchPivot = markNamedPart(mountPivotAtLocal(`latch_${tag}_pivot`, animGroup, [latchX, L.lidHingeY - 0.014 * S, L.baseD * 0.5 + 0.006 * S], {
      role: 'case_latch',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 55] },
      defaultOpenRatio: openAmount > 0.02 ? openAmount : 0
    }));
    const latchOffset = makeOffsetGroup(latchPivot, `latch_${tag}_offset`, { rot: [latchReleaseRad, 0, 0] });

    const latchBody = makeMesh(`case_latch_${tag}`, latchBodyGeo, matDarkMetal);
    latchBody.position.set(0, 0.008 * S, 0.006 * S);
    latchOffset.add(latchBody);

    const latchRoller = makeMesh(`case_latch_pin_${tag}`, latchPinGeo, matBrass);
    latchRoller.rotation.z = Math.PI * 0.5;
    latchRoller.position.set(0, 0.022 * S, 0.010 * S);
    latchOffset.add(latchRoller);
  }
  latchBodyGeo.dispose();
  latchPinGeo.dispose();

  // 2. Interior EVA Foam Tray + Precision Lockpick Array + Tensioners
  const foamGeo = makeRoundedBox(L.trayW, L.trayH, L.trayD, 0.005 * S, 2, smoothVal);
  const foamMesh = markNamedPart(makeMesh('eva_foam_tray', foamGeo, matFoam));
  foamMesh.position.set(0, L.trayFloorY + L.trayH * 0.5, 0);
  animGroup.add(foamMesh);
  foamGeo.dispose();

  // Precision Lockpick Blades (pickCount: 3..7, distributed across left/center bay)
  const pickBayLeft = -L.trayW * 0.42;
  const pickBayRight = L.trayW * 0.14;
  const pickStep = L.pickCount > 1 ? (pickBayRight - pickBayLeft) / (L.pickCount - 1) : 0;
  const pickHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.007 * S, 0.092 * S, 0.0025 * S, 1, 2.3));
  const pickCollarGeo = makeRoundedBox(0.016 * S, 0.0085 * S, 0.012 * S, 0.002 * S, 1, 2.2);

  const pickProfiles = [
    // 0: Standard Hook
    [[-0.0022, 0], [0.0022, 0], [0.0018, 0.068], [0.0085, 0.075], [0.0065, 0.080], [-0.0018, 0.073]],
    // 1: Half-Diamond
    [[-0.0022, 0], [0.0022, 0], [0.0018, 0.062], [0.0078, 0.071], [0.0016, 0.080], [-0.0020, 0.078]],
    // 2: Wave Rake (Bogota)
    [[-0.0022, 0], [0.0022, 0], [0.0065, 0.056], [0.0020, 0.063], [0.0068, 0.070], [0.0018, 0.078], [-0.0020, 0.078]],
    // 3: Deep Hook
    [[-0.0022, 0], [0.0022, 0], [0.0018, 0.064], [0.0105, 0.074], [0.0082, 0.080], [-0.0018, 0.070]],
    // 4: City Rake
    [[-0.0022, 0], [0.0022, 0], [0.0052, 0.054], [0.0052, 0.064], [0.0074, 0.068], [0.0022, 0.079], [-0.0020, 0.079]]
  ];

  for (let i = 0; i < L.pickCount; i++) {
    const px = pickBayLeft + i * pickStep;
    const handleMat = i % 2 === 0 ? matDarkMetal : matBrass;
    const handleMesh = makeMesh(`lockpick_handle_${i + 1}`, pickHandleGeo, handleMat);
    handleMesh.position.set(px, L.trayTopY + 0.0025 * S, -0.042 * S);
    animGroup.add(handleMesh);

    const collarMesh = makeMesh(`lockpick_collar_${i + 1}`, pickCollarGeo, matBrass);
    collarMesh.position.set(px, L.trayTopY + 0.0028 * S, 0.004 * S);
    animGroup.add(collarMesh);

    const rawPts = pickProfiles[i % pickProfiles.length];
    const scaledPts = rawPts.map(([u, v]) => [u * S, v * S]);
    const bladeGeo = makeBeveledExtrude(scaledPts, 0.0028 * S, 0.0005 * S, {
      axis: 'y', cornerRadius: 0.0006 * S, bevelSegments: 1
    });
    const bladeMesh = markNamedPart(makeMesh(`lockpick_blade_${i + 1}`, bladeGeo, matSteel));
    bladeMesh.position.set(px, L.trayTopY + 0.0022 * S, 0.006 * S);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();
  }
  pickHandleGeo.dispose();
  pickCollarGeo.dispose();

  // Elastic Retention Strap across Lockpick Handles
  const strapW = (pickBayRight - pickBayLeft) + 0.036 * S;
  const strapGeo = makeRoundedBox(strapW, 0.0038 * S, 0.022 * S, 0.0015 * S, 1, 2.2);
  const strapMesh = makeMesh('pick_retention_strap', strapGeo, matStrap);
  strapMesh.position.set((pickBayLeft + pickBayRight) * 0.5, L.trayTopY + 0.0072 * S, -0.044 * S);
  animGroup.add(strapMesh);
  strapGeo.dispose();

  // Twin Tension Wrenches (Right Tray Bay)
  const tensionGeoA = makeBeveledExtrude([
    [-0.004 * S, -0.072 * S], [0.004 * S, -0.072 * S], [0.004 * S, 0.056 * S],
    [0.024 * S, 0.056 * S], [0.024 * S, 0.064 * S], [-0.004 * S, 0.064 * S]
  ], 0.0032 * S, 0.0006 * S, { axis: 'y', cornerRadius: 0.001 * S, bevelSegments: 1 });
  const tension1 = markNamedPart(makeMesh('tension_wrench_1', tensionGeoA, matSteel));
  tension1.position.set(L.trayW * 0.27, L.trayTopY + 0.0024 * S, -0.005 * S);
  animGroup.add(tension1);
  tensionGeoA.dispose();

  const tensionGeoB = makeBeveledExtrude([
    [-0.0035 * S, -0.054 * S], [0.0035 * S, -0.054 * S], [0.0035 * S, 0.036 * S],
    [0.018 * S, 0.036 * S], [0.018 * S, 0.043 * S], [-0.0035 * S, 0.043 * S]
  ], 0.0030 * S, 0.0005 * S, { axis: 'y', cornerRadius: 0.0008 * S, bevelSegments: 1 });
  const tension2 = makeMesh('tension_wrench_2', tensionGeoB, matBrass);
  tension2.position.set(L.trayW * 0.38, L.trayTopY + 0.0024 * S, -0.022 * S);
  animGroup.add(tension2);
  tensionGeoB.dispose();

  // Optional Practice Lock Cylinder Module in Front-Right Bay
  if (hasWorklightModule) {
    const rCyl = 0.016 * S;
    const cylGeo = makeLatheProfile([
      [0, 0], [rCyl, 0], [rCyl, 0.038 * S], [rCyl * 0.88, 0.042 * S], [0, 0.042 * S]
    ], 14);
    const pracCyl = markNamedPart(makeMesh('practice_lock_cylinder', cylGeo, matBrass));
    pracCyl.rotation.x = Math.PI * 0.5;
    pracCyl.position.set(L.trayW * 0.35, L.trayTopY + 0.008 * S, 0.038 * S);
    animGroup.add(pracCyl);
    cylGeo.dispose();

    const keywayGeo = makeRoundedBox(0.005 * S, 0.014 * S, 0.004 * S, 0.001 * S, 1, 2.2);
    const keyway = makeMesh('practice_cylinder_keyway', keywayGeo, matBumper);
    keyway.position.set(L.trayW * 0.35, L.trayTopY + 0.008 * S, 0.080 * S);
    animGroup.add(keyway);
    keywayGeo.dispose();
  }

  // 3. Hinged Clamshell Lid (Zeroed Pivot at Upper-Rear Rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  // Downward-opening hollow clamshell lid shell
  const lidGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.wallT, L.lidH * 0.68, 0.006 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('case_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Upper Corner Bumpers on Lid
  const lidBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.lidH * 0.86, 0.036 * S, 0.008 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lb = makeMesh(`lid_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidBumperGeo, matBumper);
      lb.position.set(sx * (L.baseW * 0.5 - 0.009 * S), L.lidH * 0.52, L.baseD * 0.5 + sz * (L.baseD * 0.5 - 0.009 * S));
      lidOffset.add(lb);
    }
  }
  lidBumperGeo.dispose();

  // Top Outer Reinforcing Ribs (top_down & closed view detail)
  const topRibGeo = makeRoundedBox(L.baseW * 0.78, 0.008 * S, 0.020 * S, 0.003 * S, 2, smoothVal);
  for (const [ti, tz] of [-0.082, 0.082].entries()) {
    const tRib = makeMesh(`lid_top_rib_${ti + 1}`, topRibGeo, matShell);
    tRib.position.set(0, L.lidH + 0.002 * S, L.baseD * 0.5 + tz * S);
    lidOffset.add(tRib);
  }
  topRibGeo.dispose();

  // Top Stencil Nameplate Decal
  const matLidDecal = makeCanvasDecal('mat_kit_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TACTICAL BYPASS KIT', w * 0.5, h * 0.38, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('SPEC-OPS // MK-IV', w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('lid_top_nameplate', lidMesh, matLidDecal, [L.baseW * 0.46, 0.088 * S], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Lid Interior Organizer Liner & Tool Pouches
  const lidLinerGeo = makeRoundedBox(L.trayW, 0.008 * S, L.trayD, 0.003 * S, 1, smoothVal);
  const lidLiner = makeMesh('lid_interior_liner', lidLinerGeo, matFoam);
  lidLiner.position.set(0, L.lidH * 0.66, L.baseD * 0.5);
  lidOffset.add(lidLiner);
  lidLinerGeo.dispose();

  const pouchGeo = makeRoundedBox(L.trayW * 0.40, 0.010 * S, L.trayD * 0.46, 0.003 * S, 1, smoothVal);
  for (const [pi, px] of [-L.trayW * 0.24, L.trayW * 0.24].entries()) {
    const pouch = makeMesh(`lid_pouch_${pi + 1}`, pouchGeo, matStrap);
    pouch.position.set(px, L.lidH * 0.50, L.baseD * 0.5 - 0.036 * S);
    lidOffset.add(pouch);
  }
  pouchGeo.dispose();

  // Optional Tactical LED Worklight Bar inside Lid
  if (hasWorklightModule) {
    const barW = L.trayW * 0.68;
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, 0.014 * S, 0.024 * S, 0.004 * S, 1, smoothVal));
    const housing = markNamedPart(makeMesh('worklight_housing', housingGeo, matDarkMetal));
    housing.position.set(0, L.lidH * 0.48, L.baseD * 0.5 + L.trayD * 0.30);
    lidOffset.add(housing);
    housingGeo.dispose();

    const ledStripGeo = makeRoundedBox(barW * 0.84, 0.005 * S, 0.011 * S, 0.0015 * S, 1, 2.2);
    const ledStrip = markNamedPart(makeMesh('worklight_led_bar', ledStripGeo, matLed, false));
    ledStrip.position.set(0, L.lidH * 0.32, L.baseD * 0.5 + L.trayD * 0.30);
    lidOffset.add(ledStrip);
    ledStripGeo.dispose();

    const lensGeo = makeRoundedBox(barW * 0.88, 0.004 * S, 0.015 * S, 0.0015 * S, 1, 2.2);
    const lensMesh = makeMesh('worklight_lens', lensGeo, matGlass, false);
    lensMesh.position.set(0, L.lidH * 0.26, L.baseD * 0.5 + L.trayD * 0.30);
    lidOffset.add(lensMesh);
    lensGeo.dispose();
  }

  // 4. Strongly-Bound Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.trayTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.trayW * 0.14, L.trayTopY + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.006 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_case_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_case_lid',
    type: 'box',
    parentNode: lidOffset,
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