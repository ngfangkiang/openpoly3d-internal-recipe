// Asset: hard_plastic_medical_case | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Hard-shell injection-molded medical trauma case with hollow base/lid, double-throw latches,
// folding carry handle, purge valve, status LED, and removable interior medical supply tray.

export const meta = {
  id: 'hard_plastic_medical_case',
  name: 'Hard Plastic Medical Case',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['medical', 'first_aid', 'case', 'trauma_kit', 'emergency', 'clinic', 'prop', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower case cavity for medical pickups or equipment packs',
    top_stack: 'Top center of closed lid for stacking additional cases or small supplies'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinic_white',
      options: ['clinic_white', 'rescue_red', 'field_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.05
    },
    hasMedicalSupplies: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical White Med Case',
      values: { colorway: 'clinic_white', accentColor: '', caseWidth: 0.62, hasMedicalSupplies: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Rescue Kit',
      values: { colorway: 'rescue_red', accentColor: '', caseWidth: 0.48, hasMedicalSupplies: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Field Trauma Case',
      values: { colorway: 'field_olive', accentColor: '', caseWidth: 0.78, hasMedicalSupplies: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Triage Beacon Case',
      values: { colorway: 'clinic_white', accentColor: '#00E5FF', caseWidth: 0.65, hasMedicalSupplies: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Emergency Shell',
      values: { colorway: 'rescue_red', accentColor: '#FF9E2C', caseWidth: 0.72, hasMedicalSupplies: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'field_defibrillator_unit',
    'sterile_iv_drip_stand',
    'portable_oxygen_cylinder',
    'foldable_rescue_stretcher'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinic_white', 'rescue_red', 'field_olive'], 'clinic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.48, 0.78, 0.62);
  const hasMedicalSupplies = options.hasMedicalSupplies !== undefined ? Boolean(options.hasMedicalSupplies) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasMedicalSupplies, openAmount, nightMode, scale: scaleVal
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
    clinic_white: { shell: '#EBF0F5', bumper: '#343B44', metal: '#B8C4D0', cross: '#D63848', pouch: '#2F6FD6', serum: '#00D4FF', led: '#2EE6A6' },
    rescue_red:   { shell: '#C93B4B', bumper: '#2E333B', metal: '#C2CDD8', cross: '#FFF6E5', pouch: '#3A414A', serum: '#FF9E2C', led: '#00E5FF' },
    field_olive:  { shell: '#4E6346', bumper: '#2C312B', metal: '#9AA4AE', cross: '#E0483E', pouch: '#7A6448', serum: '#48E57A', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinic_white;
  const ledHex = resolveHex(accentColor, pal.led);
  const serumHex = resolveHex(accentColor, pal.serum);

  const S = scaleVal;
  const caseW = caseWidth * S;
  const caseD = 0.42 * S;
  const wallThick = 0.028 * S;
  const footH = 0.020 * S;
  const baseH = 0.175 * S;
  const lidH = 0.072 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -caseD * 0.5;
  const innerW = caseW - wallThick * 2 - 0.012 * S;
  const innerD = caseD - wallThick * 2 - 0.012 * S;
  const cavityFloorY = footH + baseH * 0.24;
  const handleW = Math.min(0.20 * S, caseW * 0.34);
  const latchX = Math.min(caseW * 0.34, handleW * 0.5 + 0.095 * S);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, caseW, caseD, wallThick, footH, baseH, lidH,
    lidHingeY, lidHingeZ, innerW, innerD, cavityFloorY,
    handleW, latchX, smooth, hasMedicalSupplies
  });

  const matShell = makeMat('mat_case_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.42,
    metalness: 0.04,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matBumper = makeMat('mat_case_bumper', 'secondary_trim', {
    color: pal.bumper,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    weathering: 'subtle'
  });
  const matMetal = makeMat('mat_case_hardware', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCross = makeMat('mat_case_cross', 'cloth_accent', {
    color: pal.cross,
    roughness: 0.46,
    metalness: 0.04
  });
  const matPouch = makeMat('mat_case_pouch', 'cloth_accent', {
    color: pal.pouch,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBandage = makeMat('mat_case_bandage', 'cloth_accent', {
    color: '#F5F0E6',
    roughness: 0.84,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matVialGlass = makeMat('mat_case_vial_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matSerum = makeMat('mat_case_serum', 'emissive_core', {
    color: serumHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: serumHex,
    emissiveIntensity: nightMode ? 0.85 : 0.14,
    dayEmissive: serumHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: serumHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_case_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinic_white;
    const nextLed = rHex(applied.accentColor, p.led);
    const nextSerum = rHex(applied.accentColor, p.serum);
    if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.shell);
    if (matByName.mat_case_bumper) matByName.mat_case_bumper.color.set(p.bumper);
    if (matByName.mat_case_hardware) matByName.mat_case_hardware.color.set(p.metal);
    if (matByName.mat_case_cross) matByName.mat_case_cross.color.set(p.cross);
    if (matByName.mat_case_pouch) matByName.mat_case_pouch.color.set(p.pouch);
    if (matByName.mat_case_serum) {
      matByName.mat_case_serum.color.set(nextSerum);
      setDayEmissive(matByName.mat_case_serum, nextSerum, 0.14);
      setNightEmissive(matByName.mat_case_serum, nextSerum, 0.85);
    }
    if (matByName.mat_case_led) {
      matByName.mat_case_led.color.set(nextLed);
      setDayEmissive(matByName.mat_case_led, nextLed, 0.22);
      setNightEmissive(matByName.mat_case_led, nextLed, 1.45);
    }
  });

  // ---- Primary Base Shell (True Hollow Upward-Opening Cavity) ----
  const baseGeo = makeRecessedPanel(L.caseW, L.baseH, L.caseD, L.wallThick, L.baseH * 0.76, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('case_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Molded rubber feet & corner impact bumpers
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.008 * S, 0.078 * S, 0.010 * S, 2, L.smooth));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH * 0.86, 0.044 * S, 0.010 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`case_foot_${tag}`, footGeo, matBumper);
      foot.position.set(sx * (L.caseW * 0.5 - 0.062 * S), L.footH * 0.5 + 0.002 * S, sz * (L.caseD * 0.5 - 0.056 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`case_bumper_${tag}`, bumperGeo, matBumper);
      bumper.position.set(sx * (L.caseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.48, sz * (L.caseD * 0.5 - 0.010 * S));
      animGroup.add(bumper);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();

  // Waterproof gasket lip around cavity top
  const gasketRailXGeo = makeRoundedBox(L.caseW - 0.036 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const gasketRailZGeo = makeRoundedBox(0.014 * S, 0.010 * S, L.caseD - 0.056 * S, 0.003 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const gRail = makeMesh(`case_gasket_${sz > 0 ? 'f' : 'b'}`, gasketRailXGeo, matBumper);
    gRail.position.set(0, L.lidHingeY - 0.002 * S, sz * (L.caseD * 0.5 - 0.015 * S));
    animGroup.add(gRail);
  }
  for (const sx of [-1, 1]) {
    const gSide = makeMesh(`case_gasket_${sx > 0 ? 'l' : 'r'}`, gasketRailZGeo, matBumper);
    gSide.position.set(sx * (L.caseW * 0.5 - 0.015 * S), L.lidHingeY - 0.002 * S, 0);
    animGroup.add(gSide);
  }
  gasketRailXGeo.dispose();
  gasketRailZGeo.dispose();

  // Molded structural reinforcement ribs on front (+Z), back (-Z), and sides (+/-X)
  const ribZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.baseH * 0.72, 0.018 * S, 0.005 * S, 1, 2.5));
  const ribXGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.baseH * 0.72, 0.022 * S, 0.005 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const frontRib = makeMesh(`case_rib_front_${sx > 0 ? 'l' : 'r'}`, ribZGeo, matShell);
    frontRib.position.set(sx * (L.latchX * 0.62), L.footH + L.baseH * 0.48, L.caseD * 0.5 + 0.004 * S);
    animGroup.add(frontRib);

    const rearRib = makeMesh(`case_rib_rear_${sx > 0 ? 'l' : 'r'}`, ribZGeo, matShell);
    rearRib.position.set(sx * (L.caseW * 0.16), L.footH + L.baseH * 0.48, -L.caseD * 0.5 - 0.004 * S);
    animGroup.add(rearRib);

    for (const sz of [-0.24, 0.24]) {
      const sideRib = makeMesh(`case_rib_side_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribXGeo, matShell);
      sideRib.position.set(sx * (L.caseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.48, sz * L.caseD);
      animGroup.add(sideRib);
    }
  }
  ribZGeo.dispose();
  ribXGeo.dispose();

  // ---- Front Articulated Carry Handle (handle_pivot) ----
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.034 * S, 0.007 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const mount = makeMesh(`case_handle_mount_${sx > 0 ? 'l' : 'r'}`, handleMountGeo, matBumper);
    mount.position.set(sx * (L.handleW * 0.5 + 0.012 * S), L.footH + L.baseH * 0.50, L.caseD * 0.5 + 0.010 * S);
    animGroup.add(mount);
  }
  handleMountGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.footH + L.baseH * 0.50, L.caseD * 0.5 + 0.020 * S], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 20] },
    defaultOpenRatio: 0
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_rest_offset', { rot: [0.18, 0, 0] });
  const rHandle = 0.012 * S;
  const hHalf = L.handleW * 0.5;
  const handleLoopGeo = makeTaperedTube([
    [-hHalf - 0.008 * S, 0, -0.006 * S],
    [-hHalf, 0, 0.044 * S],
    [-hHalf * 0.65, 0, 0.056 * S],
    [hHalf * 0.65, 0, 0.056 * S],
    [hHalf, 0, 0.044 * S],
    [hHalf + 0.008 * S, 0, -0.006 * S]
  ], rHandle, 22, 10, { profile: 'round' });
  const handleLoop = markNamedPart(makeMesh('case_handle_bar', handleLoopGeo, matBumper));
  handleOffset.add(handleLoop);
  handleLoopGeo.dispose();

  const handleGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleW * 0.68, 0.028 * S, 0.030 * S, 0.009 * S, 2, 2.3));
  const handleGrip = makeMesh('case_handle_grip', handleGripGeo, matCross);
  handleGrip.position.set(0, 0, 0.056 * S);
  handleOffset.add(handleGrip);
  handleGripGeo.dispose();

  // ---- Twin Front Double-Throw Latches & Padlock Hasps ----
  const latchBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.072 * S, 0.024 * S, 0.007 * S, 2, 2.5));
  const latchTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.024 * S, 0.028 * S, 0.005 * S, 1, 2.5));
  const haspLoopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.015 * S, 0.016 * S], [0.015 * S, 0.016 * S], [0.015 * S, -0.016 * S], [-0.015 * S, -0.016 * S]],
    0.012 * S, 0.003 * S, {
      axis: 'x',
      cornerRadius: 0.005 * S,
      holes: [[[-0.007 * S, 0.007 * S], [0.007 * S, 0.007 * S], [0.007 * S, -0.007 * S], [-0.007 * S, -0.007 * S]]]
    }
  ));
  const latchTilt = openAmount > 0.05 ? 0.38 : 0.0;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const latch = markNamedPart(makeMesh(`case_latch_${tag}`, latchBodyGeo, matBumper));
    latch.position.set(sx * L.latchX, L.lidHingeY - 0.018 * S, L.caseD * 0.5 + 0.012 * S);
    latch.rotation.x = latchTilt;
    animGroup.add(latch);

    const tab = makeMesh(`case_latch_tab_${tag}`, latchTabGeo, matCross);
    tab.position.set(sx * L.latchX, L.lidHingeY - 0.048 * S, L.caseD * 0.5 + 0.018 * S);
    tab.rotation.x = latchTilt;
    animGroup.add(tab);

    const hasp = makeMesh(`case_padlock_hasp_${tag}`, haspLoopGeo, matMetal);
    hasp.position.set(sx * (L.latchX + 0.052 * S), L.lidHingeY - 0.012 * S, L.caseD * 0.5 + 0.010 * S);
    animGroup.add(hasp);
  }
  latchBodyGeo.dispose();
  latchTabGeo.dispose();
  haspLoopGeo.dispose();

  // ---- Pressure Equalization Purge Valve & Front Status LED ----
  const rValve = 0.018 * S;
  const valveGeo = makeLatheProfile([
    [0, 0], [rValve, 0], [rValve, 0.010 * S],
    [rValve * 0.78, 0.014 * S], [rValve * 0.78, 0.020 * S],
    [rValve * 0.45, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const valveMesh = markNamedPart(makeMesh('case_purge_valve', valveGeo, matMetal));
  valveMesh.rotation.x = Math.PI * 0.5;
  valveMesh.position.set(-L.handleW * 0.5 - 0.048 * S, L.footH + L.baseH * 0.25, L.caseD * 0.5 - 0.002 * S);
  animGroup.add(valveMesh);
  valveGeo.dispose();

  const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  const ledHousing = makeMesh('case_led_housing', ledHousingGeo, matBumper);
  ledHousing.position.set(L.handleW * 0.5 + 0.048 * S, L.footH + L.baseH * 0.25, L.caseD * 0.5 + 0.005 * S);
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.048 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('case_status_led', ledStripGeo, matLed, false));
  ledStrip.position.set(L.handleW * 0.5 + 0.048 * S, L.footH + L.baseH * 0.25, L.caseD * 0.5 + 0.013 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // ---- Rear Heavy-Duty Barrel Hinges & Spec Plate (-Z View Polish) ----
  const hingeBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.042 * S, 0.028 * S, 0.007 * S, 1, 2.4));
  const rPin = 0.007 * S;
  const hingePinGeo = makeLatheProfile([
    [0, -0.048 * S], [rPin, -0.048 * S], [rPin, 0.048 * S], [0, 0.048 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hBlock = makeMesh(`case_rear_hinge_${tag}`, hingeBlockGeo, matBumper);
    hBlock.position.set(sx * (L.caseW * 0.30), L.lidHingeY - 0.004 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(hBlock);

    const hPin = makeMesh(`case_hinge_pin_${tag}`, hingePinGeo, matMetal);
    hPin.rotation.z = Math.PI * 0.5;
    hPin.position.set(sx * (L.caseW * 0.30), L.lidHingeY, L.lidHingeZ - 0.014 * S);
    animGroup.add(hPin);
  }
  hingeBlockGeo.dispose();
  hingePinGeo.dispose();

  // Rear spec plaque + decal (-Z)
  const rearPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.068 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  const rearPlaque = makeMesh('case_rear_spec_plaque', rearPlaqueGeo, matBumper);
  rearPlaque.position.set(0, L.footH + L.baseH * 0.48, -L.caseD * 0.5 - 0.004 * S);
  animGroup.add(rearPlaque);
  rearPlaqueGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_case_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EBF0F5';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('IP67 SEALED MED-CASE', w * 0.5, 48, w - 32);
    ctx2d.fillStyle = '#9AA8B8';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('UNIT #04-TRAUMA // 18C', w * 0.5, 86, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22, transparent: false });
  mountSurfaceDecal('case_rear_spec_label', rearPlaque, matRearDecal, [0.145 * S, 0.056 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- Interior Molded Foam Organizer & Medical Supplies (Structure Knob) ----
  if (hasMedicalSupplies) {
    const foamH = 0.036 * S;
    const foamGeo = makeRoundedBox(L.innerW, foamH, L.innerD, 0.006 * S, 1, 2.6);
    const foamTray = markNamedPart(makeMesh('case_foam_tray', foamGeo, matBumper));
    foamTray.position.set(0, L.cavityFloorY + foamH * 0.5, 0);
    animGroup.add(foamTray);
    foamGeo.dispose();

    const trayTopY = L.cavityFloorY + foamH;
    const divGeo = makeRoundedBox(0.016 * S, 0.068 * S, L.innerD - 0.016 * S, 0.004 * S, 1, 2.5);
    for (const [dIdx, dx] of [[1, -L.innerW * 0.18], [2, L.innerW * 0.18]]) {
      const div = makeMesh(`case_foam_divider_${dIdx}`, divGeo, matBumper);
      div.position.set(dx, trayTopY + 0.028 * S, 0);
      animGroup.add(div);
    }
    divGeo.dispose();

    // Left Bay: Twin Sterile Bandage Rolls
    const rBandage = 0.030 * S;
    const bandageLen = Math.min(0.115 * S, L.innerW * 0.26);
    const bandageGeo = makeLatheProfile([
      [0, -bandageLen * 0.5], [rBandage * 0.92, -bandageLen * 0.5],
      [rBandage, -bandageLen * 0.42], [rBandage, bandageLen * 0.42],
      [rBandage * 0.92, bandageLen * 0.5], [0, bandageLen * 0.5]
    ], 14);
    const bandTapeGeo = makeLatheProfile([
      [0, -0.010 * S], [rBandage + 0.0025 * S, -0.010 * S],
      [rBandage + 0.0025 * S, 0.010 * S], [0, 0.010 * S]
    ], 14);
    const leftBayX = -L.innerW * 0.34;
    for (const [bIdx, bz] of [[1, -0.052 * S], [2, 0.052 * S]]) {
      const roll = markNamedPart(makeMesh(`case_bandage_roll_${bIdx}`, bandageGeo, matBandage));
      roll.rotation.z = Math.PI * 0.5;
      roll.position.set(leftBayX, trayTopY + rBandage * 0.85, bz);
      animGroup.add(roll);

      const tape = makeMesh(`case_bandage_tape_${bIdx}`, bandTapeGeo, matCross);
      tape.rotation.z = Math.PI * 0.5;
      tape.position.set(leftBayX, trayTopY + rBandage * 0.85, bz);
      animGroup.add(tape);
    }
    bandageGeo.dispose();
    bandTapeGeo.dispose();

    // Center Bay: 3 Serum Vials + Trauma Auto-Injector
    const rVial = 0.016 * S;
    const vialH = 0.072 * S;
    const vialGlassGeo = makeLatheProfile([
      [0, 0], [rVial * 0.9, 0], [rVial, 0.008 * S], [rVial, vialH * 0.72],
      [rVial * 0.58, vialH * 0.84], [rVial * 0.58, vialH], [0, vialH]
    ], 12);
    const serumGeo = makeLatheProfile([
      [0, 0.005 * S], [rVial * 0.76, 0.005 * S], [rVial * 0.76, vialH * 0.58], [0, vialH * 0.58]
    ], 10);
    const vialCapGeo = makeLatheProfile([
      [0, 0], [rVial * 0.66, 0], [rVial * 0.66, 0.014 * S], [0, 0.014 * S]
    ], 10);
    const vialSpanX = Math.min(0.044 * S, L.innerW * 0.11);
    for (const [vIdx, vx] of [[1, -vialSpanX], [2, 0], [3, vialSpanX]]) {
      const glass = markNamedPart(makeMesh(`case_serum_vial_${vIdx}`, vialGlassGeo, matVialGlass, false));
      glass.position.set(vx, trayTopY - 0.004 * S, -0.055 * S);
      animGroup.add(glass);

      const serum = makeMesh(`case_serum_core_${vIdx}`, serumGeo, matSerum, false);
      serum.position.set(vx, trayTopY - 0.004 * S, -0.055 * S);
      animGroup.add(serum);

      const cap = makeMesh(`case_vial_cap_${vIdx}`, vialCapGeo, matMetal);
      cap.position.set(vx, trayTopY + vialH - 0.006 * S, -0.055 * S);
      animGroup.add(cap);
    }
    vialGlassGeo.dispose();
    serumGeo.dispose();
    vialCapGeo.dispose();

    // Auto-Injector Syringe resting in front of vials
    const rSyringe = 0.013 * S;
    const syrLen = Math.min(0.135 * S, L.innerW * 0.30);
    const syrBodyGeo = makeLatheProfile([
      [0, -syrLen * 0.5], [rSyringe * 0.45, -syrLen * 0.5],
      [rSyringe, -syrLen * 0.36], [rSyringe, syrLen * 0.36],
      [rSyringe * 1.25, syrLen * 0.42], [rSyringe * 1.25, syrLen * 0.5], [0, syrLen * 0.5]
    ], 12);
    const syrBody = markNamedPart(makeMesh('case_auto_injector', syrBodyGeo, matCross));
    syrBody.rotation.z = Math.PI * 0.5;
    syrBody.position.set(0, trayTopY + rSyringe * 0.85, 0.068 * S);
    animGroup.add(syrBody);
    syrBodyGeo.dispose();

    // Right Bay: Padded Trauma Field Pouch
    const pouchW = Math.min(0.125 * S, L.innerW * 0.26);
    const pouchD = Math.min(0.20 * S, L.innerD * 0.68);
    const pouchH = 0.056 * S;
    const pouchGeo = makeRoundedBox(pouchW, pouchH, pouchD, 0.012 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('case_trauma_pouch', pouchGeo, matPouch));
    pouchMesh.position.set(L.innerW * 0.34, trayTopY + pouchH * 0.44, 0);
    animGroup.add(pouchMesh);
    pouchGeo.dispose();

    const pouchStrapGeo = makeRoundedBox(pouchW + 0.012 * S, 0.012 * S, 0.028 * S, 0.003 * S, 1, 2.4);
    const pouchStrap = makeMesh('case_pouch_strap', pouchStrapGeo, matBumper);
    pouchStrap.position.set(L.innerW * 0.34, trayTopY + pouchH * 0.90, 0);
    animGroup.add(pouchStrap);
    pouchStrapGeo.dispose();
  }

  // ---- Hinged Upper Lid (lid_pivot -> lid_open_offset) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const lidGeo = makeRecessedPanel(L.caseW, L.lidH, L.caseD, L.wallThick, L.lidH * 0.64, 0.014 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('case_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.caseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top-Down Hero Detail: Molded Reinforcement Ribs & Stacking Corner Lugs
  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.016 * S, L.caseD * 0.78, 0.005 * S, 1, 2.5));
  for (const [rIdx, rx] of [[1, -L.caseW * 0.36], [2, -L.caseW * 0.24], [3, L.caseW * 0.24], [4, L.caseW * 0.36]]) {
    const lidRib = makeMesh(`case_lid_rib_${rIdx}`, lidRibGeo, matShell);
    lidRib.position.set(rx, L.lidH + 0.005 * S, L.caseD * 0.5);
    lidOffset.add(lidRib);
  }
  lidRibGeo.dispose();

  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, L.lidH * 0.80, 0.050 * S, 0.010 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lidCorner = makeMesh(`case_lid_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCornerGeo, matBumper);
      lidCorner.position.set(sx * (L.caseW * 0.5 - 0.012 * S), L.lidH * 0.52, L.caseD * 0.5 + sz * (L.caseD * 0.5 - 0.012 * S));
      lidOffset.add(lidCorner);
    }
  }
  lidCornerGeo.dispose();

  // Raised Sculpted 3D Medical Cross Medallion on Top Lid (+Y)
  const plaqueW = Math.min(0.18 * S, L.caseW * 0.32);
  const crossPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, 0.014 * S, 0.16 * S, 0.006 * S, 2, 2.5));
  const crossPlaque = markNamedPart(makeMesh('case_cross_plaque', crossPlaqueGeo, matBumper));
  crossPlaque.position.set(0, L.lidH + 0.004 * S, L.caseD * 0.5 - 0.016 * S);
  lidOffset.add(crossPlaque);
  crossPlaqueGeo.dispose();

  const crossArmLen = Math.min(0.115 * S, plaqueW * 0.72);
  const crossArmW = crossArmLen * 0.34;
  const crossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossArmW, 0.012 * S, crossArmLen, 0.004 * S, 1, 2.5));
  const crossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossArmLen, 0.012 * S, crossArmW, 0.004 * S, 1, 2.5));
  const crossV = markNamedPart(makeMesh('case_medical_cross_v', crossVGeo, matCross));
  crossV.position.set(0, L.lidH + 0.014 * S, L.caseD * 0.5 - 0.016 * S);
  lidOffset.add(crossV);
  const crossH = makeMesh('case_medical_cross_h', crossHGeo, matCross);
  crossH.position.set(0, L.lidH + 0.0145 * S, L.caseD * 0.5 - 0.016 * S);
  lidOffset.add(crossH);
  crossVGeo.dispose();
  crossHGeo.dispose();

  // Top Lid Front Identification Decal (+Y face; -V = +Z forward)
  const matTopDecal = makeCanvasDecal('mat_case_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262D36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D63848';
    ctx2d.fillRect(0, 0, 20, h);
    ctx2d.fillRect(w - 20, 0, 20, h);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FIRST AID // MED-KIT', w * 0.5, 42, w - 56);
  }, { width: 256, height: 64, roughness: 0.38, metalness: 0.14, transparent: false });
  mountSurfaceDecal('case_lid_top_label', lidMesh, matTopDecal, [Math.min(0.24 * S, L.caseW * 0.42), 0.048 * S], {
    face: '+y',
    offsetUV: [0, -0.135 * S],
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  // Upper Lid Latch Catches (+Z edge of lid)
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const catchMesh = makeMesh(`case_lid_catch_${sx > 0 ? 'l' : 'r'}`, catchGeo, matMetal);
    catchMesh.position.set(sx * L.latchX, 0.022 * S, L.caseD + 0.006 * S);
    lidOffset.add(catchMesh);
  }
  catchGeo.dispose();

  // Lid Interior Egg-Crate Foam Liner & Elastic Strap (Visible when open)
  if (hasMedicalSupplies) {
    const lidFoamGeo = makeRoundedBox(L.innerW - 0.010 * S, 0.022 * S, L.innerD - 0.010 * S, 0.005 * S, 1, 2.5);
    const lidFoam = markNamedPart(makeMesh('case_lid_foam', lidFoamGeo, matBumper));
    lidFoam.position.set(0, L.lidH * 0.58, L.caseD * 0.5);
    lidOffset.add(lidFoam);
    lidFoamGeo.dispose();

    const elasticGeo = makeRoundedBox(L.innerW * 0.84, 0.008 * S, 0.022 * S, 0.002 * S, 1, 2.4);
    for (const [eIdx, ez] of [[1, -0.06 * S], [2, 0.06 * S]]) {
      const strap = makeMesh(`case_lid_strap_${eIdx}`, elasticGeo, matCross);
      strap.position.set(0, L.lidH * 0.38, L.caseD * 0.5 + ez);
      lidOffset.add(strap);
    }
    elasticGeo.dispose();
  }

  // ---- Sockets & Analytical Collider ----
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.62, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.018 * S, L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_medical_case_body',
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