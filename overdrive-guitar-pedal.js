// Asset: overdrive_guitar_pedal | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'overdrive_guitar_pedal',
  name: 'Overdrive Guitar Pedal',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_controls', 'customizable_colorway'],
  sceneTags: ['music', 'guitar', 'pedal', 'overdrive', 'stompbox', 'retro_tech', 'audio', 'stage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed 9V battery and footswitch bay beneath the hinged treadle',
    top_stack: 'Top center of the hinged stomp treadle for status indicators or small props',
    slot_1: 'Right-side 1/4-inch instrument input jack port',
    slot_2: 'Left-side 1/4-inch amplifier output jack port'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'screamer_green',
      options: ['screamer_green', 'sunset_amber', 'boutique_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedalWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.48,
      max: 0.72,
      step: 0.04
    },
    hasSideJacksAndToggle: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Screamer Green',
      values: { colorway: 'screamer_green', accentColor: '', pedalWidth: 0.58, hasSideJacksAndToggle: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Amber Stompbox',
      values: { colorway: 'sunset_amber', accentColor: '', pedalWidth: 0.48, hasSideJacksAndToggle: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Boutique Crimson Open Bay',
      values: { colorway: 'boutique_crimson', accentColor: '', pedalWidth: 0.72, hasSideJacksAndToggle: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Stage Night Overdrive',
      values: { colorway: 'screamer_green', accentColor: '#00E5FF', pedalWidth: 0.60, hasSideJacksAndToggle: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Battery Service',
      values: { colorway: 'sunset_amber', accentColor: '#FF9E2C', pedalWidth: 0.64, hasSideJacksAndToggle: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_tube_combo_amp',
    'studio_patch_cable_coil',
    'analog_pedalboard_case',
    'retro_condenser_mic'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['screamer_green', 'sunset_amber', 'boutique_crimson'], 'screamer_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedalWidth = clamp(options.pedalWidth, 0.48, 0.72, 0.58);
  const hasSideJacksAndToggle = options.hasSideJacksAndToggle !== undefined ? Boolean(options.hasSideJacksAndToggle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedalWidth, hasSideJacksAndToggle, openAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    screamer_green:   { body: '#3B8C5A', rubber: '#262B33', metal: '#C2CDD8', knob: '#1F242C', brass: '#D4A24C', led: '#FF3B4E', plate: '#17261E' },
    sunset_amber:     { body: '#E09F36', rubber: '#242830', metal: '#BCC7D4', knob: '#23262E', brass: '#C9953B', led: '#FF3B6B', plate: '#2A1F12' },
    boutique_crimson: { body: '#C43849', rubber: '#23262E', metal: '#D4A24C', knob: '#1E2026', brass: '#E2B454', led: '#00E5FF', plate: '#2B141A' }
  };
  const pal = PALETTES[colorway] || PALETTES.screamer_green;
  const ledHex = resolveHex(accentColor, pal.led);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const bodyW = pedalWidth * S;
  const bodyD = 0.88 * S;
  const footH = 0.024 * S;
  const baseChassisH = 0.14 * S;
  const tubH = 0.095 * S;
  const rearDeckH = 0.16 * S;
  const hingeZ = -0.05 * S;
  const frontDeckD = bodyD * 0.5 - hingeZ - 0.024 * S;
  const rearDeckD = bodyD * 0.5 + hingeZ - 0.018 * S;
  const hingeY = footH + baseChassisH + tubH - 0.012 * S;
  const treadleW = bodyW - 0.052 * S;
  const treadleD = frontDeckD - 0.012 * S;
  const treadleH = 0.044 * S;
  const rearTopY = footH + baseChassisH + rearDeckH - 0.008 * S;
  const smooth = Math.min(2.6, Math.max(2.3, roleProfile.smoothness || 2.5));

  const L = strictLayout({
    S, bodyW, bodyD, footH, baseChassisH, tubH, rearDeckH,
    hingeZ, frontDeckD, rearDeckD, hingeY, treadleW, treadleD, treadleH, rearTopY, smooth
  });

  const matBody = makeMat('mat_pedal_enclosure', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.24, hdrMetalness: 0.46, hdrClearcoat: 0.55, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_pedal_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_pedal_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'knurled_grip'
  });
  const matKnob = makeMat('mat_pedal_knob', 'secondary_trim', {
    color: pal.knob, roughness: 0.44, metalness: 0.06
  });
  const matBrass = makeMat('mat_pedal_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_pedal_glass', 'glass_clear', {
    color: '#EEF6FF', roughness: 0.08, metalness: 0.10, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matLed = makeMat('mat_pedal_led', 'emissive_core', {
    color: ledHex, roughness: 0.10, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.screamer_green;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_pedal_enclosure) matByName.mat_pedal_enclosure.color.set(p.body);
    if (matByName.mat_pedal_rubber) matByName.mat_pedal_rubber.color.set(p.rubber);
    if (matByName.mat_pedal_metal) matByName.mat_pedal_metal.color.set(p.metal);
    if (matByName.mat_pedal_knob) matByName.mat_pedal_knob.color.set(p.knob);
    if (matByName.mat_pedal_brass) matByName.mat_pedal_brass.color.set(p.brass);
    if (matByName.mat_pedal_led) {
      matByName.mat_pedal_led.color.set(gHex);
      setDayEmissive(matByName.mat_pedal_led, gHex, 0.32);
      setNightEmissive(matByName.mat_pedal_led, gHex, 1.55);
    }
    if (matByName.mat_pedal_panel_decal) {
      setDayEmissive(matByName.mat_pedal_panel_decal, gHex, 0.04);
      setNightEmissive(matByName.mat_pedal_panel_decal, gHex, 0.52);
    }
  });

  // 1. Anti-slip rubber base plate & 4 corner feet
  const basePadGeo = makeRoundedBox(L.bodyW - 0.024 * S, L.footH * 0.65, L.bodyD - 0.024 * S, 0.008 * S, 2, L.smooth);
  const basePad = makeMesh('pedal_rubber_base_pad', basePadGeo, matRubber);
  basePad.position.set(0, L.footH * 0.68, 0);
  animGroup.add(basePad);
  basePadGeo.dispose();

  const footGeo = makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.010 * S, 2, L.smooth);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pedal_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.068 * S), L.footH * 0.5, sz * (L.bodyD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Main die-cast lower chassis
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.baseChassisH, L.bodyD, 0.024 * S, 3, L.smooth));
  const chassisMesh = markNamedPart(makeMesh('pedal_chassis_base', chassisGeo, matBody));
  chassisMesh.position.set(0, L.footH + L.baseChassisH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // 3. Front hollow 9V battery & footswitch tub (inset cleanly from chassis outer walls)
  const frontTubCenterZ = L.hingeZ + 0.014 * S + L.frontDeckD * 0.5;
  const frontTubGeo = makeRecessedPanel(
    L.bodyW - 0.028 * S, L.tubH, L.frontDeckD, 0.036 * S, L.tubH * 0.78, 0.010 * S, { upAxis: '+y' }
  );
  const frontTubMesh = markNamedPart(makeMesh('pedal_battery_tub', frontTubGeo, matBody));
  frontTubMesh.position.set(0, L.footH + L.baseChassisH + L.tubH * 0.5 - 0.008 * S, frontTubCenterZ);
  animGroup.add(frontTubMesh);
  frontTubGeo.dispose();

  // Interior 9V battery, spring plunger switch & wire loop inside the hollow cavity
  const bayFloorY = L.footH + L.baseChassisH + 0.014 * S;
  const batGeo = makeRoundedBox(0.145 * S, 0.052 * S, 0.215 * S, 0.008 * S, 2, 2.4);
  const batMesh = markNamedPart(makeMesh('pedal_9v_battery', batGeo, matKnob));
  batMesh.position.set(-0.045 * S, bayFloorY + 0.026 * S, frontTubCenterZ + 0.025 * S);
  animGroup.add(batMesh);
  batGeo.dispose();

  const batCapGeo = makeRoundedBox(0.148 * S, 0.016 * S, 0.048 * S, 0.004 * S, 1, 2.4);
  const batCap = makeMesh('pedal_9v_snap_cap', batCapGeo, matBrass);
  batCap.position.set(-0.045 * S, bayFloorY + 0.032 * S, frontTubCenterZ - 0.095 * S);
  animGroup.add(batCap);
  batCapGeo.dispose();

  const plungerGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.016 * S], [0.020 * S, 0.018 * S],
    [0.020 * S, 0.056 * S], [0.016 * S, 0.062 * S], [0, 0.062 * S]
  ], 14);
  const plungerMesh = markNamedPart(makeMesh('pedal_switch_plunger', plungerGeo, matMetal));
  plungerMesh.position.set(0.095 * S, bayFloorY, frontTubCenterZ - 0.02 * S);
  animGroup.add(plungerMesh);
  plungerGeo.dispose();

  const wireGeo = makeTaperedTube([
    [-0.065 * S, bayFloorY + 0.030 * S, frontTubCenterZ - 0.115 * S],
    [-0.015 * S, bayFloorY + 0.036 * S, frontTubCenterZ - 0.145 * S],
    [0.055 * S, bayFloorY + 0.024 * S, frontTubCenterZ - 0.110 * S],
    [0.088 * S, bayFloorY + 0.018 * S, frontTubCenterZ - 0.040 * S]
  ], 0.008 * S, 12, 8);
  animGroup.add(makeMesh('pedal_battery_wire', wireGeo, matRubber));
  wireGeo.dispose();

  // 4. Raised rear control deck (stepped cleanly inward from lower chassis to prevent coplanar faces)
  const rearCenterZ = -L.bodyD * 0.5 + 0.008 * S + L.rearDeckD * 0.5;
  const rearDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW - 0.018 * S, L.rearDeckH, L.rearDeckD, 0.022 * S, 3, L.smooth, 0.96
  ));
  const rearDeckMesh = markNamedPart(makeMesh('pedal_control_deck', rearDeckGeo, matBody));
  rearDeckMesh.position.set(0, L.footH + L.baseChassisH + L.rearDeckH * 0.5 - 0.008 * S, rearCenterZ);
  animGroup.add(rearDeckMesh);
  rearDeckGeo.dispose();

  const panelW = L.bodyW - 0.072 * S;
  const panelD = L.rearDeckD - 0.056 * S;
  const wellGeo = makeRecessedPanel(panelW, 0.024 * S, panelD, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: '+y' });
  const wellMesh = makeMesh('pedal_control_well', wellGeo, matKnob);
  wellMesh.position.set(0, L.rearTopY + 0.004 * S, rearCenterZ);
  animGroup.add(wellMesh);
  wellGeo.dispose();

  // Silkscreen control faceplate decal (512x256)
  const matPanelDecal = makeCanvasDecal('mat_pedal_panel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plate;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DRIVE', w * 0.22, h * 0.84, 130);
    ctx2d.fillText('TONE', w * 0.50, h * 0.84, 130);
    ctx2d.fillText('LEVEL', w * 0.78, h * 0.84, 130);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('CHECK', w * 0.50, h * 0.24, 140);
    // Dial tick arcs
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 4;
    for (const cx of [w * 0.22, w * 0.50, w * 0.78]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, h * 0.50, 44, Math.PI * 0.75, Math.PI * 2.25);
      ctx2d.stroke();
    }
  }, {
    width: 512, height: 256, roughness: 0.34, metalness: 0.12,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.04,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.52, nightUseAccent: true
  });
  mountSurfaceDecal('pedal_control_faceplate', wellMesh, matPanelDecal, [panelW - 0.032 * S, panelD - 0.032 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.011 * S,
    parent: animGroup
  });

  // 5. Three articulated rotary potentiometer knobs (Drive, Tone, Level)
  const knobY = L.rearTopY + 0.006 * S;
  const knobZ = rearCenterZ + 0.012 * S;
  const knobSpreadX = (panelW - 0.12 * S) * 0.36;
  const knobConfigs = [
    { id: 'drive', x: -knobSpreadX, z: knobZ, rBase: 0.056 * S, hKnob: 0.072 * S, restYaw: 0.65 },
    { id: 'tone',  x: 0,            z: knobZ - 0.016 * S, rBase: 0.048 * S, hKnob: 0.064 * S, restYaw: -0.25 },
    { id: 'level', x: knobSpreadX,  z: knobZ, rBase: 0.056 * S, hKnob: 0.072 * S, restYaw: -0.85 }
  ];

  for (const cfg of knobConfigs) {
    const kPivot = markNamedPart(mountPivotAtLocal(`knob_${cfg.id}_pivot`, animGroup, [cfg.x, knobY, cfg.z], {
      role: 'rotary_knob', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-140, 140] }
    }));
    const kOffset = makeOffsetGroup(kPivot, `knob_${cfg.id}_offset`, { rot: [0, cfg.restYaw, 0] });

    const skirtGeo = makeLatheProfile([
      [0, 0], [cfg.rBase * 1.12, 0], [cfg.rBase * 1.12, 0.012 * S],
      [cfg.rBase * 0.96, 0.016 * S], [cfg.rBase * 0.86, cfg.hKnob],
      [cfg.rBase * 0.78, cfg.hKnob + 0.006 * S], [0, cfg.hKnob + 0.006 * S]
    ], 16);
    kOffset.add(makeMesh(`pedal_knob_${cfg.id}_body`, skirtGeo, matKnob));
    skirtGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, cfg.hKnob + 0.004 * S], [cfg.rBase * 0.70, cfg.hKnob + 0.004 * S],
      [cfg.rBase * 0.66, cfg.hKnob + 0.012 * S], [0, cfg.hKnob + 0.012 * S]
    ], 16);
    kOffset.add(makeMesh(`pedal_knob_${cfg.id}_cap`, capGeo, matMetal));
    capGeo.dispose();

    const ptrGeo = makeRoundedBox(0.010 * S, 0.010 * S, cfg.rBase * 0.68, 0.003 * S, 1, 2.4);
    const ptr = makeMesh(`pedal_knob_${cfg.id}_pointer`, ptrGeo, matBrass);
    ptr.position.set(0, cfg.hKnob + 0.012 * S, cfg.rBase * 0.28);
    kOffset.add(ptr);
    ptrGeo.dispose();
  }

  // 6. Check LED status light (bezel + glowing core + glass dome)
  const ledZ = rearCenterZ - panelD * 0.34;
  const ledBezelGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.014 * S], [0.022 * S, 0.020 * S],
    [0.015 * S, 0.020 * S], [0.015 * S, 0.006 * S], [0, 0.006 * S]
  ], 14);
  const ledBezel = markNamedPart(makeMesh('pedal_led_bezel', ledBezelGeo, matMetal));
  ledBezel.position.set(0, knobY, ledZ);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledCoreGeo = new THREE.SphereGeometry(0.016 * S, 12, 10);
  const ledCore = markNamedPart(makeMesh('pedal_led_core', ledCoreGeo, matLed, false));
  ledCore.position.set(0, knobY + 0.016 * S, ledZ);
  animGroup.add(ledCore);
  ledCoreGeo.dispose();

  const ledDomeGeo = new THREE.SphereGeometry(0.021 * S, 12, 10);
  const ledDome = makeMesh('pedal_led_lens', ledDomeGeo, matGlass, false);
  ledDome.position.set(0, knobY + 0.018 * S, ledZ);
  animGroup.add(ledDome);
  ledDomeGeo.dispose();

  // 7. Hinged Stomp Treadle (lid_pivot at rear hinge Z <= 0, swings upward without clipping rear deck)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-68, 0] }, defaultOpenRatio: openAmount
  }));
  const treadleOffset = makeOffsetGroup(lidPivot, 'treadle_open_offset', { rot: [-openAmount * 1.05, 0, 0] });

  // Twin rear barrel hinge knuckles
  const hingePinGeo = makeLatheProfile([
    [0, -0.042 * S], [0.015 * S, -0.042 * S], [0.015 * S, 0.042 * S], [0, 0.042 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`pedal_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingePinGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.treadleW * 0.30), 0, 0.008 * S);
    treadleOffset.add(knuckle);
  }
  hingePinGeo.dispose();

  const treadlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.treadleW, L.treadleH, L.treadleD, 0.014 * S, 3, L.smooth));
  const treadlePlate = markNamedPart(makeMesh('pedal_treadle_plate', treadlePlateGeo, matBody));
  treadlePlate.position.set(0, L.treadleH * 0.5, L.treadleD * 0.5 + 0.014 * S);
  treadleOffset.add(treadlePlate);
  treadlePlateGeo.dispose();

  const padW = L.treadleW - 0.048 * S;
  const padD = L.treadleD - 0.072 * S;
  const stompPadGeo = makeRoundedBox(padW, 0.022 * S, padD, 0.010 * S, 2, L.smooth);
  const stompPad = markNamedPart(makeMesh('pedal_stomp_rubber_pad', stompPadGeo, matRubber));
  stompPad.position.set(0, L.treadleH + 0.008 * S, L.treadleD * 0.5 + 0.004 * S);
  treadleOffset.add(stompPad);
  stompPadGeo.dispose();

  // Raised rubber traction ribs on front of stomp pad
  const ribGeo = makeRoundedBox(padW - 0.044 * S, 0.009 * S, 0.018 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const rib = makeMesh(`pedal_treadle_rib_${i + 1}`, ribGeo, matRubber);
    rib.position.set(0, L.treadleH + 0.020 * S, L.treadleD * 0.58 + i * 0.036 * S);
    treadleOffset.add(rib);
  }
  ribGeo.dispose();

  // Stomp emblem decal on upper half of rubber pad
  const matTreadleDecal = makeCanvasDecal('mat_pedal_treadle_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B1E24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.body;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OVERDRIVE', w * 0.5, h * 0.54, w - 64);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('OD-1 · ANALOG DRIVE', w * 0.5, h * 0.80, w - 80);
  }, { width: 512, height: 256, roughness: 0.58, metalness: 0.08 });
  mountSurfaceDecal('pedal_treadle_badge', stompPad, matTreadleDecal, [padW - 0.044 * S, padD * 0.44], {
    face: '+y',
    offsetUV: [0, padD * 0.22],
    surfaceOffset: 0.0045 * S,
    parent: treadleOffset
  });

  // Iconic front chrome thumbscrew latch on the treadle nose
  const thumbGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.028 * S], [0.022 * S, 0.036 * S],
    [0.014 * S, 0.036 * S], [0.014 * S, 0.048 * S], [0, 0.048 * S]
  ], 14);
  const thumbScrew = markNamedPart(makeMesh('pedal_front_thumbscrew', thumbGeo, matMetal));
  thumbScrew.rotation.x = Math.PI * 0.34;
  thumbScrew.position.set(0, L.treadleH * 0.62, L.treadleD + 0.012 * S);
  treadleOffset.add(thumbScrew);
  thumbGeo.dispose();

  // 8. Side 1/4" Input (-X) & Output (+X) Jacks
  const jackY = L.footH + L.baseChassisH * 0.56;
  const jackZ = rearCenterZ + 0.035 * S;
  const jackNutGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.038 * S, 0.016 * S], [0.028 * S, 0.018 * S],
    [0.028 * S, 0.034 * S], [0.018 * S, 0.034 * S], [0.018 * S, 0.012 * S], [0, 0.012 * S]
  ], 6);
  const jackSleeveGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.032 * S], [0, 0.032 * S]
  ], 10);

  for (const [sideTag, sx] of [['output', 1], ['input', -1]]) {
    const nut = markNamedPart(makeMesh(`pedal_jack_${sideTag}_nut`, jackNutGeo, matMetal));
    nut.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    nut.position.set(sx * (L.bodyW * 0.5 - 0.006 * S), jackY, jackZ);
    animGroup.add(nut);

    const sleeve = makeMesh(`pedal_jack_${sideTag}_sleeve`, jackSleeveGeo, matBrass);
    sleeve.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    sleeve.position.set(sx * (L.bodyW * 0.5 - 0.002 * S), jackY, jackZ);
    animGroup.add(sleeve);
  }
  jackNutGeo.dispose();
  jackSleeveGeo.dispose();

  // 9. Rear (-Z) 9V DC Barrel Jack, Heatsink Fins & Spec Plate (back_34 polish)
  const dcY = L.footH + L.baseChassisH * 0.62;
  const dcGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.030 * S, 0.018 * S], [0.020 * S, 0.020 * S],
    [0.020 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const dcJack = markNamedPart(makeMesh('pedal_rear_dc9v_jack', dcGeo, matKnob));
  dcJack.rotation.x = -Math.PI * 0.5;
  dcJack.position.set(-L.bodyW * 0.24, dcY, -L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(dcJack);
  dcGeo.dispose();

  const rearScrewGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const screw = makeMesh(`pedal_rear_screw_${sx > 0 ? 'l' : 'r'}`, rearScrewGeo, matMetal);
    screw.position.set(sx * (L.bodyW * 0.42), L.footH + L.baseChassisH * 0.78, -L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(screw);
  }
  rearScrewGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_pedal_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DC 9V IN', w * 0.5, h * 0.46, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CENTER NEG · 20mA', w * 0.5, h * 0.78, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.14 });
  mountSurfaceDecal('pedal_rear_spec_plate', chassisMesh, matRearDecal, [0.22 * S, 0.082 * S], {
    face: '-z',
    offsetUV: [0.06 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 10. Structure Knob: Mini-Toggle Clipping Switch, Right-Angle Patch Plugs & Side Bumper Rails
  if (hasSideJacksAndToggle) {
    const toggleBaseGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.022 * S, 0.014 * S], [0.015 * S, 0.018 * S],
      [0.015 * S, 0.026 * S], [0, 0.026 * S]
    ], 6);
    const toggleX = knobSpreadX * 0.52;
    const toggleZ = ledZ + 0.016 * S;
    const toggleBase = markNamedPart(makeMesh('pedal_clip_toggle_nut', toggleBaseGeo, matMetal));
    toggleBase.position.set(toggleX, knobY, toggleZ);
    animGroup.add(toggleBase);
    toggleBaseGeo.dispose();

    const toggleBatGeo = makeLatheProfile([
      [0, 0], [0.006 * S, 0], [0.009 * S, 0.044 * S], [0.005 * S, 0.052 * S], [0, 0.052 * S]
    ], 10);
    const toggleBat = makeMesh('pedal_clip_toggle_bat', toggleBatGeo, matMetal);
    toggleBat.position.set(toggleX, knobY + 0.020 * S, toggleZ);
    toggleBat.rotation.z = -0.32;
    animGroup.add(toggleBat);
    toggleBatGeo.dispose();

    // Right-angle pancake 1/4" patch plugs + protective side bumper rails
    const plugHeadGeo = makeRoundedBox(0.036 * S, 0.072 * S, 0.072 * S, 0.010 * S, 2, 2.4);
    const plugBootGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.015 * S, 0.058 * S], [0.011 * S, 0.064 * S], [0, 0.064 * S]
    ], 10);
    for (const [sideTag, sx] of [['output', 1], ['input', -1]]) {
      const plugHead = markNamedPart(makeMesh(`pedal_patch_plug_${sideTag}`, plugHeadGeo, matBrass));
      plugHead.position.set(sx * (L.bodyW * 0.5 + 0.038 * S), jackY, jackZ);
      animGroup.add(plugHead);

      const boot = makeMesh(`pedal_patch_boot_${sideTag}`, plugBootGeo, matRubber);
      boot.rotation.x = -Math.PI * 0.5;
      boot.position.set(sx * (L.bodyW * 0.5 + 0.040 * S), jackY, jackZ - 0.032 * S);
      animGroup.add(boot);

      // Protective side bumper rail along lower chassis flank
      makeStrutBetween(
        `pedal_side_rail_${sideTag}`,
        [sx * (L.bodyW * 0.5 + 0.012 * S), L.footH + L.baseChassisH * 0.34, L.bodyD * 0.36],
        [sx * (L.bodyW * 0.5 + 0.012 * S), L.footH + L.baseChassisH * 0.34, -L.bodyD * 0.36],
        0.012 * S, matMetal, { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
      );
      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `pedal_side_rail_post_${sideTag}_${sz > 0 ? 'f' : 'b'}`,
          [sx * (L.bodyW * 0.5 - 0.010 * S), L.footH + L.baseChassisH * 0.34, sz * L.bodyD * 0.33],
          [sx * (L.bodyW * 0.5 + 0.014 * S), L.footH + L.baseChassisH * 0.34, sz * L.bodyD * 0.33],
          0.010 * S, matMetal, { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }
    plugHeadGeo.dispose();
    plugBootGeo.dispose();
  }

  // 11. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, bayFloorY + 0.04 * S, frontTubCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', treadleOffset, [0, L.treadleH + 0.026 * S, L.treadleD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.bodyW * 0.5 - 0.028 * S, jackY, jackZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.bodyW * 0.5 + 0.028 * S, jackY, jackZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider([chassisMesh, rearDeckMesh, frontTubMesh], {
    name: 'col_pedal_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(treadleOffset, {
    name: 'col_pedal_treadle',
    type: 'box',
    parentNode: treadleOffset,
    layer: 'mechanism'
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