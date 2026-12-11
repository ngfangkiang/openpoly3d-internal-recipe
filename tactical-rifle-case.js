// Asset: tactical_rifle_case | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Hard-shell polymer tactical rifle case with hinged lid, foam bay, latches, wheels & stencil decals.
export const meta = {
  id: 'tactical_rifle_case',
  name: 'Tactical Rifle Case',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['tactical', 'military', 'rifle', 'case', 'weapon', 'storage', 'loadout', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Main recessed foam bay inside the case for a primary rifle or long tactical gear',
    slot_1: 'Secondary foam cutout pocket for spare magazines, optics, or tactical accessories',
    top_stack: 'Flat ribbed top deck of the closed lid for stacking ammo boxes or small equipment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'obsidian_ops']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseLength: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.90,
      max: 1.45,
      step: 0.05
    },
    hasFoamInsert: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Olive Drab Standard',
      values: { colorway: 'olive_drab', accentColor: '', caseLength: 1.18, hasFoamInsert: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Carbine Shell',
      values: { colorway: 'obsidian_ops', accentColor: '', caseLength: 0.90, hasFoamInsert: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Long-Range Desert Case',
      values: { colorway: 'desert_tan', accentColor: '', caseLength: 1.45, hasFoamInsert: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Loadout Open',
      values: { colorway: 'obsidian_ops', accentColor: '#00E5FF', caseLength: 1.22, hasFoamInsert: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Tan Utility Case',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', caseLength: 1.32, hasFoamInsert: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_ammo_crate',
    'field_optics_case',
    'foldable_armory_table',
    'portable_radio_transceiver'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'obsidian_ops'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseLength = clamp(options.caseLength, 0.90, 1.45, 1.18);
  const hasFoamInsert = options.hasFoamInsert !== undefined ? Boolean(options.hasFoamInsert) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseLength, hasFoamInsert, openAmount, nightMode, scale: scaleVal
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
    olive_drab: {
      shell: '#4B5642',
      bumper: '#2B3036',
      latch: '#3A414A',
      metal: '#8A94A0',
      foam: '#2A2E34',
      strap: '#C68B3C',
      led: '#FF9E2C'
    },
    desert_tan: {
      shell: '#B59B76',
      bumper: '#3D362E',
      latch: '#544A3E',
      metal: '#969FA8',
      foam: '#2E2C2A',
      strap: '#8F4D2A',
      led: '#FF9E2C'
    },
    obsidian_ops: {
      shell: '#333942',
      bumper: '#1E2228',
      latch: '#464E59',
      metal: '#A6B2BF',
      foam: '#22262C',
      strap: '#2F6FD6',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const caseW = caseLength * S;
  const caseD = 0.44 * S;
  const skidH = 0.022 * S;
  const baseH = 0.138 * S;
  const wallT = 0.034 * S;
  const lidH = 0.074 * S;
  const ribH = 0.014 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -caseD * 0.5;
  const innerW = caseW - wallT * 2;
  const innerD = caseD - wallT * 2;
  const rWheel = 0.036 * S;
  const rPin = 0.006 * S;
  const rValve = 0.022 * S;

  const L = strictLayout({
    S, caseW, caseD, skidH, baseH, wallT, lidH, ribH,
    lidHingeY, lidHingeZ, innerW, innerD, rWheel, rPin, rValve
  });

  const smoothVal = Math.min(2.65, Math.max(2.2, roleProfile.smoothness || 2.45));

  const matShell = makeMat('mat_case_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.54,
    metalness: 0.04,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matBumper = makeMat('mat_case_bumper', 'secondary_trim', {
    color: pal.bumper,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matLatch = makeMat('mat_case_latch', 'secondary_trim', {
    color: pal.latch,
    roughness: 0.44,
    metalness: 0.08,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_case_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matFoam = makeMat('mat_case_foam', 'cloth_accent', {
    color: pal.foam,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matStrap = makeMat('mat_case_strap', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_case_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.shell);
    if (matByName.mat_case_bumper) matByName.mat_case_bumper.color.set(p.bumper);
    if (matByName.mat_case_latch) matByName.mat_case_latch.color.set(p.latch);
    if (matByName.mat_case_metal) matByName.mat_case_metal.color.set(p.metal);
    if (matByName.mat_case_foam) matByName.mat_case_foam.color.set(p.foam);
    if (matByName.mat_case_strap) matByName.mat_case_strap.color.set(p.strap);
    if (matByName.mat_case_led) {
      matByName.mat_case_led.color.set(lHex);
      setDayEmissive(matByName.mat_case_led, lHex, 0.20);
      setNightEmissive(matByName.mat_case_led, lHex, 1.40);
    }
  });

  // --- Primary Base Tub (True Hollow Upward-Opening Cavity) ---
  const baseGeo = makeRecessedPanel(L.caseW, L.baseH, L.caseD, L.wallT, L.baseH * 0.78, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('case_base', baseGeo, matShell));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // --- Bottom Skids & Underside Feet ---
  const skidFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.skidH, 0.095 * S, 0.008 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_skid_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, skidFootGeo, matBumper);
      foot.position.set(sx * (L.caseW * 0.5 - 0.11 * S), L.skidH * 0.5, sz * (L.caseD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }
  }
  skidFootGeo.dispose();

  const centerSkidGeo = makeRoundedBox(L.caseW * 0.42, L.skidH * 0.85, 0.048 * S, 0.006 * S, 2, smoothVal);
  for (const sz of [-1, 1]) {
    const cSkid = makeMesh(`case_center_skid_${sz > 0 ? 'f' : 'b'}`, centerSkidGeo, matBumper);
    cSkid.position.set(0, L.skidH * 0.5 + 0.003 * S, sz * (L.caseD * 0.26));
    animGroup.add(cSkid);
  }
  centerSkidGeo.dispose();

  // --- Corner Impact Bumpers (Base) ---
  const cornerBumperGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.064 * S, L.baseH * 0.92, 0.064 * S, 0.012 * S, 2, smoothVal)
  );
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`case_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBumperGeo, matBumper);
      bumper.position.set(
        sx * (L.caseW * 0.5 - 0.022 * S),
        L.skidH + L.baseH * 0.5,
        sz * (L.caseD * 0.5 - 0.022 * S)
      );
      animGroup.add(bumper);
    }
  }
  cornerBumperGeo.dispose();

  // --- Molded Side Stiffening Ribs on Base Front & Back ---
  const baseRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.baseH * 0.72, 0.016 * S, 0.005 * S, 2, smoothVal));
  const ribPositionsX = [-L.caseW * 0.30, -L.caseW * 0.09, L.caseW * 0.09, L.caseW * 0.30];
  for (const [idx, rx] of ribPositionsX.entries()) {
    const backRib = makeMesh(`case_back_rib_${idx + 1}`, baseRibGeo, matShell);
    backRib.position.set(rx, L.skidH + L.baseH * 0.5, -L.caseD * 0.5 - 0.004 * S);
    animGroup.add(backRib);
  }
  baseRibGeo.dispose();

  // --- Waterproof O-Ring Seal Rim (Stepped inside wall lip, zero Z-fighting) ---
  const sealFbGeo = makeRoundedBox(L.innerW + 0.024 * S, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const sealLrGeo = makeRoundedBox(0.010 * S, 0.009 * S, L.innerD + 0.004 * S, 0.003 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const sFb = makeMesh(`case_gasket_${sz > 0 ? 'f' : 'b'}`, sealFbGeo, matBumper);
    sFb.position.set(0, L.lidHingeY + 0.002 * S, sz * (L.caseD * 0.5 - L.wallT * 0.5));
    animGroup.add(sFb);
  }
  for (const sx of [-1, 1]) {
    const sLr = makeMesh(`case_gasket_${sx > 0 ? 'l' : 'r'}`, sealLrGeo, matBumper);
    sLr.position.set(sx * (L.caseW * 0.5 - L.wallT * 0.5), L.lidHingeY + 0.002 * S, 0);
    animGroup.add(sLr);
  }
  sealFbGeo.dispose();
  sealLrGeo.dispose();

  // --- Front Double-Throw Latches (4x) & Padlock Hasps (2x) ---
  const latchXs = [-L.caseW * 0.38, -L.caseW * 0.19, L.caseW * 0.19, L.caseW * 0.38];
  const latchBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.024 * S, 0.007 * S, 2, smoothVal));
  const latchTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.028 * S, 0.005 * S, 2, smoothVal));
  const pinGeo = makeLatheProfile(
    [[0, -0.038 * S], [L.rPin, -0.038 * S], [L.rPin, 0.038 * S], [0, 0.038 * S]],
    10
  );

  for (const [i, lx] of latchXs.entries()) {
    const lBody = makeMesh(`case_latch_${i + 1}`, latchBodyGeo, matLatch);
    lBody.position.set(lx, L.lidHingeY - 0.034 * S, L.caseD * 0.5 + 0.010 * S);
    animGroup.add(lBody);

    const lTab = makeMesh(`case_latch_tab_${i + 1}`, latchTabGeo, matBumper);
    lTab.position.set(lx, L.lidHingeY - 0.064 * S, L.caseD * 0.5 + 0.016 * S);
    animGroup.add(lTab);

    const lPin = makeMesh(`case_latch_pin_${i + 1}`, pinGeo, matMetal);
    lPin.rotation.z = Math.PI * 0.5;
    lPin.position.set(lx, L.lidHingeY - 0.006 * S, L.caseD * 0.5 + 0.018 * S);
    animGroup.add(lPin);
  }
  latchBodyGeo.dispose();
  latchTabGeo.dispose();

  // Twin Stainless Padlock Protectors near front corners
  const padlockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0.020 * S], [0.022 * S, 0.020 * S], [0.018 * S, -0.024 * S], [-0.018 * S, -0.024 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const pad = makeMesh(`case_padlock_${sx > 0 ? 'l' : 'r'}`, padlockGeo, matMetal);
    pad.position.set(sx * (L.caseW * 0.5 - 0.088 * S), L.lidHingeY - 0.020 * S, L.caseD * 0.5 + 0.004 * S);
    animGroup.add(pad);
  }
  padlockGeo.dispose();

  // --- Front Ergonomic Carry Handle ---
  const handleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.042 * S, 0.034 * S, 0.006 * S, 2, smoothVal));
  const handleSpan = 0.19 * S;
  for (const sx of [-1, 1]) {
    const brk = makeMesh(`case_handle_bracket_${sx > 0 ? 'l' : 'r'}`, handleBracketGeo, matBumper);
    brk.position.set(sx * (handleSpan * 0.5), L.skidH + L.baseH * 0.50, L.caseD * 0.5 + 0.006 * S);
    animGroup.add(brk);
  }
  handleBracketGeo.dispose();

  const handleBarGeo = makeTaperedTube(
    [
      [-handleSpan * 0.5, 0, 0.006 * S],
      [-handleSpan * 0.46, 0, 0.056 * S],
      [0, 0, 0.062 * S],
      [handleSpan * 0.46, 0, 0.056 * S],
      [handleSpan * 0.5, 0, 0.006 * S]
    ],
    [0.012 * S, 0.014 * S, 0.017 * S, 0.014 * S, 0.012 * S],
    18, 10,
    { profile: 'round', capEnds: true }
  );
  const frontHandle = markNamedPart(makeMesh('case_front_handle', handleBarGeo, matLatch));
  frontHandle.position.set(0, L.skidH + L.baseH * 0.50, L.caseD * 0.5);
  animGroup.add(frontHandle);
  handleBarGeo.dispose();

  // --- Pressure Equalization Purge Valve + Status LED (Front Affordance) ---
  const valveGeo = makeLatheProfile(
    [
      [0, 0],
      [L.rValve, 0],
      [L.rValve, 0.012 * S],
      [L.rValve * 0.78, 0.016 * S],
      [L.rValve * 0.78, 0.020 * S],
      [0, 0.020 * S]
    ],
    14
  );
  const valveMesh = markNamedPart(makeMesh('case_pressure_valve', valveGeo, matBumper));
  valveMesh.rotation.x = Math.PI * 0.5;
  valveMesh.position.set(L.caseW * 0.11, L.skidH + L.baseH * 0.48, L.caseD * 0.5 - 0.004 * S);
  animGroup.add(valveMesh);
  valveGeo.dispose();

  const ledBezelGeo = makeRoundedBox(0.030 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, smoothVal);
  const ledBezel = makeMesh('case_led_bezel', ledBezelGeo, matMetal);
  ledBezel.position.set(-L.caseW * 0.11, L.skidH + L.baseH * 0.52, L.caseD * 0.5 + 0.004 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledCoreGeo = makeRoundedBox(0.018 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const ledCore = markNamedPart(makeMesh('case_status_led', ledCoreGeo, matLed, false));
  ledCore.position.set(-L.caseW * 0.11, L.skidH + L.baseH * 0.52, L.caseD * 0.5 + 0.010 * S);
  animGroup.add(ledCore);
  ledCoreGeo.dispose();

  // --- Macro Asymmetry: Right-End Transport Roller Wheels (-X) & Left-End Tow Handle (+X) ---
  const wheelGeo = makeLatheProfile(
    [
      [0, -0.016 * S],
      [L.rWheel * 0.72, -0.016 * S],
      [L.rWheel, -0.011 * S],
      [L.rWheel, 0.011 * S],
      [L.rWheel * 0.72, 0.016 * S],
      [0, 0.016 * S]
    ],
    14
  );
  const wheelGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.062 * S, 0.052 * S, 0.008 * S, 2, smoothVal));
  const axleGeo = makeLatheProfile(
    [[0, -0.022 * S], [0.007 * S, -0.022 * S], [0.007 * S, 0.022 * S], [0, 0.022 * S]],
    8
  );
  for (const sz of [-1, 1]) {
    const wz = sz * (L.caseD * 0.5 - 0.072 * S);
    const guard = makeMesh(`case_wheel_guard_${sz > 0 ? 'f' : 'b'}`, wheelGuardGeo, matBumper);
    guard.position.set(-L.caseW * 0.5 + 0.006 * S, L.rWheel + 0.012 * S, wz);
    animGroup.add(guard);

    const wheel = makeMesh(`case_transport_wheel_${sz > 0 ? 'f' : 'b'}`, wheelGeo, matLatch);
    wheel.rotation.x = Math.PI * 0.5;
    wheel.position.set(-L.caseW * 0.5 - 0.006 * S, L.rWheel, wz);
    animGroup.add(wheel);

    const axle = makeMesh(`case_wheel_axle_${sz > 0 ? 'f' : 'b'}`, axleGeo, matMetal);
    axle.rotation.x = Math.PI * 0.5;
    axle.position.set(-L.caseW * 0.5 - 0.006 * S, L.rWheel, wz);
    animGroup.add(axle);
  }
  wheelGeo.dispose();
  wheelGuardGeo.dispose();
  axleGeo.dispose();

  const endBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.036 * S, 0.028 * S, 0.006 * S, 2, smoothVal));
  const endSpan = 0.15 * S;
  for (const sz of [-1, 1]) {
    const eBrk = makeMesh(`case_end_bracket_${sz > 0 ? 'f' : 'b'}`, endBracketGeo, matBumper);
    eBrk.position.set(L.caseW * 0.5 + 0.004 * S, L.skidH + L.baseH * 0.52, sz * (endSpan * 0.5));
    animGroup.add(eBrk);
  }
  endBracketGeo.dispose();

  const endHandleGeo = makeTaperedTube(
    [
      [0.004 * S, 0, -endSpan * 0.5],
      [0.046 * S, 0, -endSpan * 0.44],
      [0.052 * S, 0, 0],
      [0.046 * S, 0, endSpan * 0.44],
      [0.004 * S, 0, endSpan * 0.5]
    ],
    [0.011 * S, 0.013 * S, 0.015 * S, 0.013 * S, 0.011 * S],
    16, 10,
    { profile: 'round', capEnds: true }
  );
  const endHandle = markNamedPart(makeMesh('case_end_tow_handle', endHandleGeo, matLatch));
  endHandle.position.set(L.caseW * 0.5, L.skidH + L.baseH * 0.52, 0);
  animGroup.add(endHandle);
  endHandleGeo.dispose();

  // --- Rear Heavy-Duty Hinge Knuckles (4x for Back-3/4 Detail) ---
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.036 * S, 0.028 * S, 0.007 * S, 2, smoothVal));
  for (const [i, hx] of latchXs.entries()) {
    const knuckle = makeMesh(`case_hinge_knuckle_${i + 1}`, hingeKnuckleGeo, matBumper);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);

    const hPin = makeMesh(`case_hinge_pin_${i + 1}`, pinGeo, matMetal);
    hPin.rotation.z = Math.PI * 0.5;
    hPin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(hPin);
  }
  hingeKnuckleGeo.dispose();
  pinGeo.dispose();

  // --- Interior Foam Insert & Tactical Cutout Bay ---
  if (hasFoamInsert) {
    const foamPadW = L.innerW - 0.014 * S;
    const foamPadD = L.innerD - 0.014 * S;
    const foamBaseH = L.baseH * 0.36;
    const foamFloorY = L.skidH + L.baseH * 0.24;

    const foamBedGeo = makeRoundedBox(foamPadW, foamBaseH, foamPadD, 0.008 * S, 2, 2.3);
    const foamBed = markNamedPart(makeMesh('case_foam_bed', foamBedGeo, matFoam));
    foamBed.position.set(0, foamFloorY + foamBaseH * 0.5, 0);
    animGroup.add(foamBed);
    foamBedGeo.dispose();

    const bolsterH = L.baseH * 0.32;
    const bolsterY = foamFloorY + foamBaseH + bolsterH * 0.46;

    // Front & rear foam rails framing the central rifle silhouette cutout
    const railRearGeo = makeRoundedBox(foamPadW * 0.96, bolsterH, foamPadD * 0.26, 0.007 * S, 2, 2.3);
    const railRear = makeMesh('case_foam_rail_rear', railRearGeo, matFoam);
    railRear.position.set(0, bolsterY, -foamPadD * 0.36);
    animGroup.add(railRear);
    railRearGeo.dispose();

    const railFrontGeo = makeRoundedBox(foamPadW * 0.56, bolsterH, foamPadD * 0.24, 0.007 * S, 2, 2.3);
    const railFront = makeMesh('case_foam_rail_front', railFrontGeo, matFoam);
    railFront.position.set(-foamPadW * 0.20, bolsterY, foamPadD * 0.37);
    animGroup.add(railFront);
    railFrontGeo.dispose();

    // Magazine & optic pocket divider blocks on the right front side
    const divGeo = makeRoundedBox(0.034 * S, bolsterH, foamPadD * 0.24, 0.005 * S, 2, 2.3);
    for (const [di, dx] of [[1, foamPadW * 0.14], [2, foamPadW * 0.28], [3, foamPadW * 0.42]]) {
      const div = makeMesh(`case_foam_divider_${di}`, divGeo, matFoam);
      div.position.set(dx, bolsterY, foamPadD * 0.37);
      animGroup.add(div);
    }
    divGeo.dispose();

    // Retention straps + metal buckles across the rifle bay
    const strapGeo = makeRoundedBox(0.032 * S, 0.008 * S, foamPadD * 0.48, 0.003 * S, 1, 2.2);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.012 * S, 0.026 * S, 0.004 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const strap = makeMesh(`case_retention_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matStrap);
      strap.position.set(sx * (foamPadW * 0.24), foamFloorY + foamBaseH + 0.004 * S, 0);
      animGroup.add(strap);

      const buckle = makeMesh(`case_retention_buckle_${sx > 0 ? 'l' : 'r'}`, buckleGeo, matMetal);
      buckle.position.set(sx * (foamPadW * 0.24), foamFloorY + foamBaseH + 0.007 * S, foamPadD * 0.06);
      animGroup.add(buckle);
    }
    strapGeo.dispose();
    buckleGeo.dispose();

    // Interior localized night LED strip along inner front rim
    const intLedGeo = makeRoundedBox(foamPadW * 0.28, 0.007 * S, 0.009 * S, 0.002 * S, 1, 2.2);
    const intLed = makeMesh('case_interior_led_strip', intLedGeo, matLed, false);
    intLed.position.set(0, L.lidHingeY - 0.018 * S, L.innerD * 0.5 - 0.008 * S);
    animGroup.add(intLed);
    intLedGeo.dispose();
  }

  // --- Hinged Upper Lid (Zeroed Rest Pose + Open Offset Sink) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  // True downward-opening hollow lid shell (zero interior clipping)
  const lidGeo = makeRecessedPanel(L.caseW, L.lidH, L.caseD, L.wallT, L.lidH * 0.72, 0.014 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('case_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.caseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid Corner Bumpers
  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.lidH * 0.90, 0.064 * S, 0.012 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lc = makeMesh(`case_lid_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCornerGeo, matBumper);
      lc.position.set(
        sx * (L.caseW * 0.5 - 0.022 * S),
        L.lidH * 0.5,
        L.caseD * 0.5 + sz * (L.caseD * 0.5 - 0.022 * S)
      );
      lidOffset.add(lc);
    }
  }
  lidCornerGeo.dispose();

  // Top Structural Stacking Ribs (Top-Down Polish)
  const topRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW * 0.24, L.ribH, 0.032 * S, 0.005 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`case_top_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, topRibGeo, matShell);
      rib.position.set(sx * (L.caseW * 0.29), L.lidH + L.ribH * 0.36, L.caseD * 0.5 + sz * (L.caseD * 0.26));
      lidOffset.add(rib);
    }
  }
  topRibGeo.dispose();

  const crossRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.ribH, L.caseD * 0.76, 0.005 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    const cRib = makeMesh(`case_top_cross_rib_${sx > 0 ? 'l' : 'r'}`, crossRibGeo, matShell);
    cRib.position.set(sx * (L.caseW * 0.14), L.lidH + L.ribH * 0.36, L.caseD * 0.5);
    lidOffset.add(cRib);
  }
  crossRibGeo.dispose();

  // Upper Lid Latch Catches
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.018 * S, 0.005 * S, 2, smoothVal));
  for (const [i, lx] of latchXs.entries()) {
    const cMesh = makeMesh(`case_lid_catch_${i + 1}`, catchGeo, matBumper);
    cMesh.position.set(lx, 0.022 * S, L.caseD + 0.006 * S);
    lidOffset.add(cMesh);
  }
  catchGeo.dispose();

  // Underside Lid Convoluted Egg-Crate Foam (visible when openAmount > 0)
  if (hasFoamInsert) {
    const lidFoamGeo = makeRoundedBox(L.innerW - 0.016 * S, L.lidH * 0.44, L.innerD - 0.016 * S, 0.008 * S, 2, 2.3);
    const lidFoam = makeMesh('case_lid_foam', lidFoamGeo, matFoam);
    lidFoam.position.set(0, L.lidH * 0.54, L.caseD * 0.5);
    lidOffset.add(lidFoam);
    lidFoamGeo.dispose();

    const waveBarGeo = makeRoundedBox(L.innerW - 0.036 * S, 0.014 * S, 0.028 * S, 0.006 * S, 1, 2.2);
    for (let wi = -2; wi <= 2; wi++) {
      const wave = makeMesh(`case_lid_foam_wave_${wi + 3}`, waveBarGeo, matFoam);
      wave.position.set(0, L.lidH * 0.30, L.caseD * 0.5 + wi * (L.innerD * 0.16));
      lidOffset.add(wave);
    }
    waveBarGeo.dispose();
  }

  // --- Crisp Tactical Stencil Decal on Top Lid Deck ---
  const matStencilDecal = makeCanvasDecal('mat_case_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F2429';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    // Hazard stripe header
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(16, 16, w - 32, 22);
    ctx2d.fillStyle = '#1F2429';
    ctx2d.font = 'bold 15px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPEC-OPS // LONG ARM', w * 0.5, 27, w - 44);

    // Main stencil code
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('MK-IV 7.62', w * 0.5, h * 0.56, w - 36);

    // Bottom barcode + serial
    ctx2d.fillStyle = '#9BA6B2';
    ctx2d.font = 'bold 12px monospace';
    ctx2d.fillText('WATERPROOF IP67 // SN-0492', w * 0.5, h - 22, w - 40);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('case_top_stencil', lidMesh, matStencilDecal, [0.22 * S, 0.11 * S], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // --- Standard Hardware Sockets & Physics Collider ---
  addSocket('interior_socket', animGroup, [0, L.skidH + L.baseH * 0.58, 0], [0, 0, 0], {
    accepts: ['weapon_ranged', 'pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.caseW * 0.28, L.skidH + L.baseH * 0.58, L.caseD * 0.14], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.ribH, L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_case_body',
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