// Asset: metal_first_aid_box | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'metal_first_aid_box',
  name: 'Metal First Aid Box',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'health_pickup_source', 'customizable_colorway'],
  sceneTags: ['medical', 'first_aid', 'medkit', 'metal', 'box', 'emergency', 'clinic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside metal first aid cavity for extra syringes, stims, or medical pickups',
    top_stack: 'Top center of closed lid for stacking clipboards, bottles, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'rescue_red', 'field_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.64,
      step: 0.02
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
      min: 0.75,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical White Medkit',
      values: { colorway: 'clinical_white', accentColor: '', boxWidth: 0.48, hasMedicalSupplies: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Field Tin',
      values: { colorway: 'field_olive', accentColor: '', boxWidth: 0.38, hasMedicalSupplies: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Large Open Rescue Kit',
      values: { colorway: 'rescue_red', accentColor: '', boxWidth: 0.62, hasMedicalSupplies: true, openAmount: 0.65, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Emergency Beacon Medkit',
      values: { colorway: 'clinical_white', accentColor: '#00E5FF', boxWidth: 0.50, hasMedicalSupplies: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Trauma Case',
      values: { colorway: 'rescue_red', accentColor: '#FF9E2C', boxWidth: 0.58, hasMedicalSupplies: false, openAmount: 0.35, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wall_mounted_defibrillator',
    'medical_supply_cabinet',
    'sterile_bandage_roll',
    'emergency_oxygen_cylinder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeLoftSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'rescue_red', 'field_olive'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.38, 0.64, 0.48);
  const hasMedicalSupplies = options.hasMedicalSupplies !== undefined ? Boolean(options.hasMedicalSupplies) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasMedicalSupplies, openAmount, nightMode, scale: scaleVal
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
    clinical_white: { body: '#EDF1F5', cross: '#D63244', chrome: '#B8C4D0', liner: '#D4DCE6', led: '#3FB950', bottle: '#3E9CD6' },
    rescue_red:     { body: '#C93B4B', cross: '#F5F7FA', chrome: '#C2CCD6', liner: '#E8ECF0', led: '#FF9E2C', bottle: '#D48A3B' },
    field_olive:    { body: '#55664C', cross: '#E8B84B', chrome: '#9BA5AE', liner: '#CBD1C6', led: '#00E5FF', bottle: '#5E996C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const baseW = boxWidth * S;
  const baseD = 0.32 * S;
  const baseH = 0.20 * S;
  const footH = 0.020 * S;
  const lidH = 0.068 * S;
  const wallT = 0.022 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + baseH * 0.22;
  const innerW = baseW - wallT * 2.2;
  const innerD = baseD - wallT * 2.2;
  const latchOffsetX = baseW * 0.31;
  const hingeOffsetX = baseW * 0.28;

  const L = strictLayout({
    S, smoothVal, baseW, baseD, baseH, footH, lidH, wallT,
    lidHingeY, lidHingeZ, cavityFloorY, innerW, innerD,
    latchOffsetX, hingeOffsetX
  });

  const matBody = makeMat('mat_medbox_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.30, hdrMetalness: 0.56,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matCross = makeMat('mat_medbox_cross', 'secondary_trim', {
    color: pal.cross, roughness: 0.44, metalness: 0.12, hdrMetalness: 0.22
  });
  const matChrome = makeMat('mat_medbox_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_medbox_rubber', 'secondary_trim', {
    color: '#2E333B', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matLiner = makeMat('mat_medbox_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.76, metalness: 0.02
  });
  const matGauze = makeMat('mat_medbox_gauze', 'cloth_accent', {
    color: '#FFF6E5', roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBottleGlass = makeMat('mat_medbox_glass', 'glass_clear', {
    color: pal.bottle, roughness: 0.12, metalness: 0.14,
    transparent: true, opacity: 0.76, depthWrite: false, side: THREE.FrontSide
  });
  const matLiquid = makeMat('mat_medbox_liquid', 'secondary_trim', {
    color: pal.bottle, roughness: 0.18, metalness: 0.06
  });
  const matLed = makeMat('mat_medbox_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_medbox_body) matByName.mat_medbox_body.color.set(p.body);
    if (matByName.mat_medbox_cross) matByName.mat_medbox_cross.color.set(p.cross);
    if (matByName.mat_medbox_chrome) matByName.mat_medbox_chrome.color.set(p.chrome);
    if (matByName.mat_medbox_liner) matByName.mat_medbox_liner.color.set(p.liner);
    if (matByName.mat_medbox_glass) matByName.mat_medbox_glass.color.set(p.bottle);
    if (matByName.mat_medbox_liquid) matByName.mat_medbox_liquid.color.set(p.bottle);
    if (matByName.mat_medbox_led) {
      matByName.mat_medbox_led.color.set(lHex);
      setDayEmissive(matByName.mat_medbox_led, lHex, 0.22);
      setNightEmissive(matByName.mat_medbox_led, lHex, 1.45);
    }
  });

  // --- Primary Base Housing (Hollow Upward Cavity) ---
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.78, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('medbox_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Waterproof rubber gasket lip seated along top rim of base
  const gasketGeo = makeRecessedPanel(L.baseW - 0.010 * S, 0.008 * S, L.baseD - 0.010 * S, 0.012 * S, 0.007 * S, 0.002 * S, { upAxis: '+y' });
  const gasketMesh = markNamedPart(makeMesh('medbox_gasket_rim', gasketGeo, matRubber));
  gasketMesh.position.set(0, L.lidHingeY + 0.002 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // Rubber anti-slip feet, reinforced steel corner guards & chunky rivets
  const footGeo = makeRoundedBox(0.056 * S, L.footH + 0.008 * S, 0.056 * S, 0.008 * S, 2, L.smoothVal);
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH * 0.34, 0.036 * S, 0.008 * S, 2, L.smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`medbox_foot_${sideTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.044 * S), L.footH * 0.5 + 0.002 * S, sz * (L.baseD * 0.5 - 0.044 * S));
      animGroup.add(foot);

      const guard = makeMesh(`medbox_corner_guard_${sideTag}`, cornerGuardGeo, matChrome);
      guard.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.18, sz * (L.baseD * 0.5 - 0.010 * S));
      animGroup.add(guard);

      const rivet = makeMesh(`medbox_rivet_${sideTag}`, rivetGeo, matChrome);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.25, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }

    // Side stamped reinforcement ribs
    const sideRibGeo = makeRoundedBox(0.014 * S, L.baseH * 0.46, L.baseD * 0.58, 0.005 * S, 2, L.smoothVal);
    const sideRib = makeMesh(`medbox_side_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matBody);
    sideRib.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.footH + L.baseH * 0.52, 0);
    animGroup.add(sideRib);
    sideRibGeo.dispose();
  }
  footGeo.dispose();
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  // --- Front Latch Catch Plates, Status LED Module & Spec Decal ---
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.016 * S, 0.005 * S, 2, L.smoothVal));
  for (const sx of [-1, 1]) {
    const catchPlate = markNamedPart(makeMesh(`medbox_latch_catch_${sx > 0 ? 'l' : 'r'}`, catchGeo, matChrome));
    catchPlate.position.set(sx * L.latchOffsetX, L.lidHingeY - 0.036 * S, L.baseD * 0.5 + 0.006 * S);
    animGroup.add(catchPlate);
  }
  catchGeo.dispose();

  const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, L.smoothVal));
  const ledBezel = markNamedPart(makeMesh('medbox_led_bezel', ledBezelGeo, matRubber));
  ledBezel.position.set(0, L.lidHingeY - 0.026 * S, L.baseD * 0.5 + 0.005 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = makeRoundedBox(0.036 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const ledLens = markNamedPart(makeMesh('medbox_status_led', ledLensGeo, matLed, false));
  ledLens.position.set(0, L.lidHingeY - 0.026 * S, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_medbox_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D63244';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#D63244';
    ctx2d.fillRect(18, 22, 34, 12);
    ctx2d.fillRect(29, 11, 12, 34);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIRST AID', 66, h * 0.38, w - 82);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('EMERGENCY KIT · 01', 66, h * 0.72, w - 82);
  }, { width: 256, height: 80, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('medbox_front_plate', baseMesh, matFrontDecal, [0.16 * S, 0.050 * S], {
    face: '+z',
    offsetUV: [0, -0.048 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Articulated Front Carry Handle (handle_pivot) ---
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.footH + L.baseH * 0.56, L.baseD * 0.5 + 0.008 * S], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 10] }
  }));
  const handleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.020 * S, 0.004 * S, 1, 2.4));
  const handleHalfW = 0.078 * S;
  for (const sx of [-1, 1]) {
    const brk = makeMesh(`medbox_handle_mount_${sx > 0 ? 'l' : 'r'}`, handleBracketGeo, matChrome);
    brk.position.set(sx * handleHalfW, L.footH + L.baseH * 0.56, L.baseD * 0.5 + 0.006 * S);
    animGroup.add(brk);
  }
  handleBracketGeo.dispose();

  const handleOffset = makeOffsetGroup(handlePivot, 'handle_rest_offset', { rot: [0.12, 0, 0] });
  const rHandle = 0.0065 * S;
  const bailPts = [
    [-handleHalfW, 0, 0],
    [-handleHalfW, -0.028 * S, 0.018 * S],
    [-handleHalfW * 0.82, -0.052 * S, 0.026 * S],
    [handleHalfW * 0.82, -0.052 * S, 0.026 * S],
    [handleHalfW, -0.028 * S, 0.018 * S],
    [handleHalfW, 0, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, rHandle, 22, 10, { profile: 'round' });
  const bailMesh = markNamedPart(makeMesh('medbox_handle_bail', bailGeo, matChrome));
  handleOffset.add(bailMesh);
  bailGeo.dispose();

  const gripLen = handleHalfW * 1.15;
  const gripGeo = makeLatheProfile([
    [0, -gripLen * 0.5],
    [0.011 * S, -gripLen * 0.48],
    [0.0135 * S, -gripLen * 0.25],
    [0.0145 * S, 0],
    [0.0135 * S, gripLen * 0.25],
    [0.011 * S, gripLen * 0.48],
    [0, gripLen * 0.5]
  ], 14);
  const gripMesh = markNamedPart(makeMesh('medbox_handle_grip', gripGeo, matRubber));
  gripMesh.rotation.z = -Math.PI * 0.5;
  gripMesh.position.set(0, -0.052 * S, 0.026 * S);
  handleOffset.add(gripMesh);
  gripGeo.dispose();

  // --- Back-3/4 Polish: Rear Piano Hinges, Wall Keyhole Tabs & Serial Plate ---
  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.032 * S],
    [0.010 * S, -0.030 * S],
    [0.010 * S, 0.030 * S],
    [0, 0.032 * S]
  ], 10);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, 0.034 * S, 0.010 * S, 0.003 * S, 1, 2.4));
  const keyholeTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, 0.018 * S], [0.024 * S, 0.018 * S], [0.018 * S, -0.022 * S], [-0.018 * S, -0.022 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));

  for (const sx of [-1, 1]) {
    const knuckle = markNamedPart(makeMesh(`medbox_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matChrome));
    knuckle.rotation.z = -Math.PI * 0.5;
    knuckle.position.set(sx * L.hingeOffsetX, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);

    const leaf = makeMesh(`medbox_hinge_leaf_${sx > 0 ? 'l' : 'r'}`, hingeLeafGeo, matChrome);
    leaf.position.set(sx * L.hingeOffsetX, L.lidHingeY - 0.022 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(leaf);

    const tab = makeMesh(`medbox_wall_tab_${sx > 0 ? 'l' : 'r'}`, keyholeTabGeo, matChrome);
    tab.position.set(sx * (L.baseW * 0.34), L.footH + L.baseH * 0.42, L.lidHingeZ - 0.004 * S);
    animGroup.add(tab);
  }
  hingeKnuckleGeo.dispose();
  hingeLeafGeo.dispose();
  keyholeTabGeo.dispose();

  const matBackSpecDecal = makeCanvasDecal('mat_medbox_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D4DCE6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E333B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ISO-7010 · MED-STEEL', w * 0.5, h * 0.35, w - 20);
    ctx2d.font = '14px monospace';
    ctx2d.fillText('SN 2026-FA-0094', w * 0.5, h * 0.68, w - 20);
  }, { width: 256, height: 64, roughness: 0.40, metalness: 0.25 });
  mountSurfaceDecal('medbox_rear_spec_plate', baseMesh, matBackSpecDecal, [0.15 * S, 0.038 * S], {
    face: '-z',
    offsetUV: [0, -0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Interior Organizer & Medical Supplies (Structure Knob) ---
  if (hasMedicalSupplies) {
    const divH = L.baseH * 0.58;
    const divGeo = makeRoundedBox(0.012 * S, divH, L.innerD - 0.006 * S, 0.003 * S, 1, 2.4);
    for (const [dIdx, dx] of [[1, -L.innerW * 0.17], [2, L.innerW * 0.18]]) {
      const divMesh = makeMesh(`medbox_tray_divider_${dIdx}`, divGeo, matLiner);
      divMesh.position.set(dx, L.cavityFloorY + divH * 0.5 - 0.004 * S, 0);
      animGroup.add(divMesh);
    }
    divGeo.dispose();

    // Left bay: Twin rolled cotton gauze bandages + bandage tin
    const rGauze = 0.032 * S;
    const gauzeH = 0.068 * S;
    const gauzeGeo = makeLatheProfile([
      [0, 0],
      [rGauze * 0.36, 0.006 * S],
      [rGauze, 0.002 * S],
      [rGauze * 1.04, gauzeH * 0.5],
      [rGauze, gauzeH - 0.002 * S],
      [rGauze * 0.36, gauzeH - 0.006 * S],
      [0, gauzeH]
    ], 14);
    for (const [gIdx, gz] of [[1, -L.innerD * 0.22], [2, L.innerD * 0.22]]) {
      const gauze = markNamedPart(makeMesh(`medbox_gauze_roll_${gIdx}`, gauzeGeo, matGauze));
      gauze.position.set(-L.innerW * 0.34, L.cavityFloorY - 0.002 * S, gz);
      gauze.rotation.set((rand() - 0.5) * 0.05, rand() * Math.PI, (rand() - 0.5) * 0.05);
      animGroup.add(gauze);
    }
    gauzeGeo.dispose();

    // Center bay: Antiseptic glass bottle (with inner liquid + cap) & pill vial
    const rBottle = 0.028 * S;
    const bottleH = 0.118 * S;
    const bottleGeo = makeLatheProfile([
      [0, 0],
      [rBottle, 0.004 * S],
      [rBottle * 1.03, bottleH * 0.58],
      [rBottle * 0.45, bottleH * 0.78],
      [rBottle * 0.42, bottleH],
      [0, bottleH]
    ], 14);
    const bottle = markNamedPart(makeMesh('medbox_antiseptic_bottle', bottleGeo, matBottleGlass));
    bottle.position.set(-0.025 * S, L.cavityFloorY - 0.002 * S, -0.022 * S);
    animGroup.add(bottle);
    bottleGeo.dispose();

    const liqGeo = makeLatheProfile([
      [0, 0.006 * S],
      [rBottle * 0.84, 0.008 * S],
      [rBottle * 0.84, bottleH * 0.48],
      [0, bottleH * 0.49]
    ], 12);
    const liqMesh = makeMesh('medbox_antiseptic_liquid', liqGeo, matLiquid, false);
    liqMesh.position.set(-0.025 * S, L.cavityFloorY - 0.002 * S, -0.022 * S);
    animGroup.add(liqMesh);
    liqGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0],
      [rBottle * 0.52, 0.002 * S],
      [rBottle * 0.52, 0.024 * S],
      [0, 0.026 * S]
    ], 12);
    const capMesh = makeMesh('medbox_antiseptic_cap', capGeo, matRubber);
    capMesh.position.set(-0.025 * S, L.cavityFloorY + bottleH - 0.008 * S, -0.022 * S);
    animGroup.add(capMesh);
    capGeo.dispose();

    const rVial = 0.022 * S;
    const vialH = 0.088 * S;
    const vialGeo = makeLatheProfile([
      [0, 0],
      [rVial, 0.003 * S],
      [rVial, vialH * 0.82],
      [rVial * 0.86, vialH],
      [0, vialH]
    ], 12);
    const vial = markNamedPart(makeMesh('medbox_pill_vial', vialGeo, matGauze));
    vial.position.set(0.036 * S, L.cavityFloorY - 0.002 * S, 0.036 * S);
    animGroup.add(vial);
    vialGeo.dispose();

    const vialCapGeo = makeLatheProfile([
      [0, 0],
      [rVial * 1.06, 0.002 * S],
      [rVial * 1.06, 0.020 * S],
      [0, 0.022 * S]
    ], 12);
    const vialCap = makeMesh('medbox_pill_vial_cap', vialCapGeo, matCross);
    vialCap.position.set(0.036 * S, L.cavityFloorY + vialH - 0.006 * S, 0.036 * S);
    animGroup.add(vialCap);
    vialCapGeo.dispose();

    // Right bay: Ointment tube + sterile bandage packet
    const tubeGeo = makeLoftSurface(
      [[0, 0, -0.055 * S], [0, 0, 0], [0, 0, 0.045 * S], [0, 0, 0.062 * S]],
      [
        { t: 0.0, profile: 'rect', scaleX: 0.024 * S, scaleY: 0.005 * S },
        { t: 0.45, profile: 'circle', scaleX: 0.018 * S, scaleY: 0.015 * S },
        { t: 0.82, profile: 'circle', scaleX: 0.016 * S, scaleY: 0.016 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.007 * S, scaleY: 0.007 * S }
      ],
      { tubularSeg: 14, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    );
    const tube = markNamedPart(makeMesh('medbox_ointment_tube', tubeGeo, matChrome));
    tube.position.set(L.innerW * 0.34, L.cavityFloorY + 0.018 * S, -0.010 * S);
    tube.rotation.y = 0.08;
    animGroup.add(tube);
    tubeGeo.dispose();

    const packetGeo = makeRoundedBox(L.innerW * 0.24, 0.028 * S, L.innerD * 0.62, 0.006 * S, 2, L.smoothVal);
    const packet = markNamedPart(makeMesh('medbox_bandage_pack', packetGeo, matCross));
    packet.position.set(L.innerW * 0.34, L.cavityFloorY + 0.056 * S, 0.012 * S);
    packet.rotation.y = -0.06;
    animGroup.add(packet);
    packetGeo.dispose();
  }

  // --- Hinged Hollow Metal Lid (lid_pivot -> lid_open_offset) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.wallT, L.lidH * 0.68, 0.012 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('medbox_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Raised top stamped boss panel
  const topBossGeo = makeRoundedBox(L.baseW * 0.78, 0.012 * S, L.baseD * 0.70, 0.005 * S, 2, L.smoothVal);
  const topBoss = markNamedPart(makeMesh('medbox_lid_boss', topBossGeo, matBody));
  topBoss.position.set(0, L.lidH + 0.003 * S, L.baseD * 0.5);
  lidOffset.add(topBoss);
  topBossGeo.dispose();

  // Sculpted 3D raised medical cross emblem (single 12-point beveled extrude, zero self-intersection)
  const cArm = 0.068 * S;
  const cThick = 0.022 * S;
  const crossPts = [
    [-cThick, cArm], [cThick, cArm],
    [cThick, cThick], [cArm, cThick],
    [cArm, -cThick], [cThick, -cThick],
    [cThick, -cArm], [-cThick, -cArm],
    [-cThick, -cThick], [-cArm, -cThick],
    [-cArm, cThick], [-cThick, cThick]
  ];
  const crossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crossPts, 0.012 * S, 0.003 * S, {
    axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const crossMesh = markNamedPart(makeMesh('medbox_top_cross', crossGeo, matCross));
  crossMesh.position.set(0, L.lidH + 0.011 * S, L.baseD * 0.5);
  lidOffset.add(crossMesh);
  crossGeo.dispose();

  // Top-down corner stripe decal accents flanking the cross
  const matTopStripeDecal = makeCanvasDecal('mat_medbox_top_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D63244';
    ctx2d.fillRect(0, 0, w, 14);
    ctx2d.fillRect(0, h - 14, w, 14);
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MEDICAL · FIRST AID', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('medbox_top_label_decal', topBoss, matTopStripeDecal, [0.16 * S, 0.036 * S], {
    face: '+y',
    offsetUV: [0, -L.baseD * 0.26],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Interior lid emergency instructions card (visible when lid is opened)
  const matLidGuideDecal = makeCanvasDecal('mat_medbox_lid_guide', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D63244';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D63244';
    ctx2d.fillRect(16, 16, w - 32, 36);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EMERGENCY CHECKLIST', w * 0.5, 34, w - 48);
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('1. STERILE GAUZE & TAPE', 28, 76, w - 56);
    ctx2d.fillText('2. ANTISEPTIC SOLUTION', 28, 102, w - 56);
    ctx2d.fillText('3. OINTMENT & BANDAGES', 28, 128, w - 56);
  }, { width: 256, height: 160, roughness: 0.58, metalness: 0.04 });
  const guideBackGeo = makeRoundedBox(L.innerW * 0.72, 0.006 * S, L.innerD * 0.68, 0.002 * S, 1, 2.2);
  const guideCard = makeMesh('medbox_lid_guide_card', guideBackGeo, matLiner);
  guideCard.position.set(0, L.lidH * 0.70, L.baseD * 0.5);
  lidOffset.add(guideCard);
  guideBackGeo.dispose();
  mountSurfaceDecal('medbox_lid_guide_decal', guideCard, matLidGuideDecal, [L.innerW * 0.66, L.innerD * 0.60], {
    face: '-y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Upper toggle-latch hasps mounted on lid front rim
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.056 * S, 0.018 * S, 0.005 * S, 2, L.smoothVal));
  for (const sx of [-1, 1]) {
    const hasp = markNamedPart(makeMesh(`medbox_lid_hasp_${sx > 0 ? 'l' : 'r'}`, haspGeo, matChrome));
    hasp.position.set(sx * L.latchOffsetX, 0.004 * S, L.baseD + 0.009 * S);
    lidOffset.add(hasp);
  }
  haspGeo.dispose();

  // --- Standard Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.016 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_medbox_body',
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