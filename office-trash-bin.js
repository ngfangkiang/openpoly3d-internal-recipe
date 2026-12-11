// Asset: office_trash_bin | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'office_trash_bin',
  name: 'Office Trash Bin',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_lid', 'pedal_actuated', 'customizable_colorway'],
  sceneTags: ['office', 'trash_bin', 'wastebasket', 'recycling', 'furniture', 'apple_minimal_saas', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside removable liner cavity for crumpled paper or small waste props',
    top_stack: 'Top center of closed lid for placing temporary lightweight desk items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'matte_graphite', 'nordic_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.64,
      step: 0.04
    },
    hasTrashContents: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel Pedal Bin',
      values: { colorway: 'brushed_steel', accentColor: '', binHeight: 0.48, hasTrashContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Under-Desk Bin',
      values: { colorway: 'nordic_cream', accentColor: '', binHeight: 0.36, hasTrashContents: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Studio Open Bin',
      values: { colorway: 'matte_graphite', accentColor: '', binHeight: 0.64, hasTrashContents: true, openAmount: 0.8, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Smart Sensor Night Bin',
      values: { colorway: 'matte_graphite', accentColor: '#00E5FF', binHeight: 0.52, hasTrashContents: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Nordic Empty Recycle Bin',
      values: { colorway: 'nordic_cream', accentColor: '#3B8C5A', binHeight: 0.56, hasTrashContents: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'office_swivel_chair',
    'minimalist_office_desk',
    'desktop_paper_shredder',
    'office_water_cooler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'matte_graphite', 'nordic_cream'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.36, 0.64, 0.48);
  const hasTrashContents = options.hasTrashContents !== undefined ? Boolean(options.hasTrashContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({ colorway, accentColor, binHeight, hasTrashContents, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'ergonomic_furniture',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    brushed_steel:  { body: '#C4CDD6', trim: '#2E343D', hardware: '#D8E0E8', liner: '#3A424D', led: '#3B8C5A', bodyRough: 0.28, bodyMetal: 0.54, bodyHdrMetal: 0.88 },
    matte_graphite: { body: '#3B414B', trim: '#22262D', hardware: '#B8C4D0', liner: '#2A3038', led: '#00E5FF', bodyRough: 0.50, bodyMetal: 0.18, bodyHdrMetal: 0.35 },
    nordic_cream:   { body: '#ECE6DA', trim: '#5A554E', hardware: '#C8B89A', liner: '#4A4E54', led: '#3B8C5A', bodyRough: 0.44, bodyMetal: 0.05, bodyHdrMetal: 0.12 }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const ledHex = resolveHex(accentColor, pal.led);

  const binW = 0.32 * S;
  const binD = 0.28 * S;
  const binH = binHeight * S;
  const footH = 0.014 * S;
  const plinthH = 0.040 * S;
  const lidH = 0.044 * S;
  const bodyH = binH - footH - plinthH - lidH + 0.008 * S;
  const wallThick = 0.024 * S;
  const collarH = 0.032 * S;
  const bodyBotY = footH + plinthH - 0.006 * S;
  const lidHingeY = bodyBotY + bodyH + 0.004 * S;
  const lidHingeZ = -binD * 0.5 + 0.014 * S;
  const lidCenterZ = binD * 0.5 - 0.014 * S;
  const pedalPivotY = footH + plinthH * 0.42;
  const pedalPivotZ = binD * 0.5 - 0.008 * S;
  const rFoot = 0.022 * S;
  const L = strictLayout({
    S, binW, binD, binH, footH, plinthH, lidH, bodyH, wallThick, collarH,
    bodyBotY, lidHingeY, lidHingeZ, lidCenterZ, pedalPivotY, pedalPivotZ, rFoot
  });

  const smoothVal = roleProfile.smoothness || 2.55;
  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal, hdrMetalness: pal.bodyHdrMetal, microKind: 'metal'
  });
  const matTrim = makeMat('mat_bin_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matHardware = makeMat('mat_bin_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLiner = makeMat('mat_bin_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_bin_paper', 'secondary_trim', {
    color: '#F4F1E8', roughness: 0.88, metalness: 0.0
  });
  const matCup = makeMat('mat_bin_cup', 'cloth_accent', {
    color: '#D9A773', roughness: 0.64, metalness: 0.02
  });
  const matLed = makeMat('mat_bin_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bin_body) {
      matByName.mat_bin_body.color.set(p.body);
      setBasePbr(matByName.mat_bin_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal });
    }
    if (matByName.mat_bin_trim) matByName.mat_bin_trim.color.set(p.trim);
    if (matByName.mat_bin_hardware) matByName.mat_bin_hardware.color.set(p.hardware);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_bin_led) {
      matByName.mat_bin_led.color.set(gHex);
      setDayEmissive(matByName.mat_bin_led, gHex, 0.22);
      setNightEmissive(matByName.mat_bin_led, gHex, 1.45);
    }
  });

  const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, L.footH], [0, L.footH]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`bin_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.binW * 0.5 - 0.044 * S), 0, sz * (L.binD * 0.5 - 0.044 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.binW + 0.012 * S, L.plinthH, L.binD + 0.012 * S, 0.014 * S, 2, smoothVal);
  const plinthMesh = markNamedPart(makeMesh('bin_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedalBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, L.plinthH * 0.88, 0.028 * S, 0.006 * S, 1, 2.8));
  const pedalBezel = makeMesh('bin_pedal_bezel', pedalBezelGeo, matHardware);
  pedalBezel.position.set(0, L.footH + L.plinthH * 0.46, L.binD * 0.5 + 0.006 * S);
  animGroup.add(pedalBezel);
  pedalBezelGeo.dispose();

  const bodyGeo = makeRecessedPanel(L.binW, L.bodyH, L.binD, L.wallThick, L.bodyH * 0.86, 0.014 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('bin_body_shell', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const collarGeo = makeRecessedPanel(L.binW + 0.014 * S, L.collarH, L.binD + 0.014 * S, 0.022 * S, L.collarH * 0.90, 0.007 * S, { upAxis: '+y' });
  const collarMesh = markNamedPart(makeMesh('bin_upper_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.bodyBotY + L.bodyH - L.collarH * 0.36, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const innerW = L.binW - L.wallThick * 2.18;
  const innerD = L.binD - L.wallThick * 2.18;
  const innerH = L.bodyH * 0.82;
  const linerGeo = makeRecessedPanel(innerW, innerH, innerD, 0.010 * S, innerH * 0.88, 0.005 * S, { upAxis: '+y' });
  const linerMesh = markNamedPart(makeMesh('bin_inner_liner', linerGeo, matLiner));
  linerMesh.position.set(0, L.bodyBotY + L.bodyH * 0.14 + innerH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const ribGeo = makeRoundedBox(L.binW + 0.010 * S, 0.012 * S, L.binD + 0.010 * S, 0.005 * S, 1, 2.8);
  for (const [rIdx, yFrac] of [[1, 0.18], [2, 0.78]]) {
    const rib = makeMesh(`bin_accent_rib_${rIdx}`, ribGeo, matHardware);
    rib.position.set(0, L.bodyBotY + L.bodyH * yFrac, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const sensorBezelGeo = makeRoundedBox(0.088 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.8);
  const sensorBezel = markNamedPart(makeMesh('bin_sensor_bezel', sensorBezelGeo, matTrim));
  sensorBezel.position.set(0, L.bodyBotY + L.bodyH - L.collarH * 0.36, L.binD * 0.5 + 0.009 * S);
  animGroup.add(sensorBezel);
  sensorBezelGeo.dispose();

  const sensorLedGeo = makeRoundedBox(0.058 * S, 0.007 * S, 0.008 * S, 0.003 * S, 1, 2.6);
  const sensorLed = markNamedPart(makeMesh('bin_sensor_led', sensorLedGeo, matLed, false));
  sensorLed.position.set(0, L.bodyBotY + L.bodyH - L.collarH * 0.36, L.binD * 0.5 + 0.016 * S);
  animGroup.add(sensorLed);
  sensorLedGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.124 * S, 0.124 * S, 0.012 * S, 0.005 * S, 1, 2.8));
  const frontPlaque = markNamedPart(makeMesh('bin_front_plaque', plaqueGeo, matTrim));
  mountOnBounds(frontPlaque, bodyMesh, '+z', 0.004 * S, [0, 0.012 * S, 0], animGroup);
  plaqueGeo.dispose();

  const matRecycleDecal = makeCanvasDecal('mat_bin_recycle_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#E8F2EC';
    ctx2d.lineWidth = 14;
    ctx2d.lineJoin = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.50, h * 0.22);
    ctx2d.lineTo(w * 0.72, h * 0.60);
    ctx2d.lineTo(w * 0.28, h * 0.60);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.46, 18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F0F4F8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WASTE', w * 0.50, h * 0.79, w - 48);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.08 });
  mountSurfaceDecal('bin_recycle_decal', frontPlaque, matRecycleDecal, [0.106 * S, 0.106 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const handleBossGeo = makeRoundedBox(0.018 * S, 0.026 * S, 0.096 * S, 0.005 * S, 1, 2.8);
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, 0.082 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const boss = makeMesh(`bin_handle_boss_${tag}`, handleBossGeo, matTrim);
    boss.position.set(sx * (L.binW * 0.5 + 0.003 * S), L.bodyBotY + L.bodyH * 0.72, 0);
    const bar = markNamedPart(makeMesh(`bin_carry_handle_${tag}`, handleBarGeo, matHardware));
    bar.position.set(sx * (L.binW * 0.5 + 0.016 * S), L.bodyBotY + L.bodyH * 0.72, 0);
    animGroup.add(boss, bar);
  }
  handleBossGeo.dispose(); handleBarGeo.dispose();

  const spineH = L.bodyH + L.plinthH * 0.55;
  const spineGeo = makeRoundedBox(0.044 * S, spineH, 0.022 * S, 0.007 * S, 1, 2.8);
  const rearSpine = markNamedPart(makeMesh('bin_rear_linkage_spine', spineGeo, matTrim));
  rearSpine.position.set(0, L.footH + spineH * 0.5, -L.binD * 0.5 - 0.004 * S);
  animGroup.add(rearSpine);
  spineGeo.dispose();

  const bumperGeo = makeRoundedBox(0.032 * S, 0.024 * S, 0.016 * S, 0.006 * S, 1, 2.5);
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bumper = makeMesh(`bin_rear_bumper_${tag}`, bumperGeo, matTrim);
    bumper.position.set(sx * (L.binW * 0.5 - 0.048 * S), L.bodyBotY + L.bodyH * 0.52, -L.binD * 0.5 - 0.005 * S);
    const knuckle = makeMesh(`bin_hinge_knuckle_${tag}`, knuckleGeo, matHardware);
    knuckle.position.set(sx * 0.072 * S, L.lidHingeY - 0.006 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(bumper, knuckle);
  }
  bumperGeo.dispose(); knuckleGeo.dispose();

  makeStrutBetween(
    'bin_hinge_pin',
    [-0.088 * S, L.lidHingeY, L.lidHingeZ],
    [0.088 * S, L.lidHingeY, L.lidHingeZ],
    0.007 * S, matHardware, { parent: animGroup, embed: 0.006 * S }
  );

  const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.pedalPivotY, L.pedalPivotZ], {
    role: 'foot_pedal',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 22] },
    defaultOpenRatio: openAmount
  }));
  const pedalOff = makeOffsetGroup(pedalPivot, 'pedal_press_offset', { rot: [openAmount * 0.30, 0, 0] });

  const pedalArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.014 * S, 0.078 * S, 0.005 * S, 1, 2.6));
  const pedalArm = markNamedPart(makeMesh('bin_pedal_arm', pedalArmGeo, matHardware));
  pedalArm.position.set(0, 0, 0.022 * S);
  const pedalPadGeo = makeRoundedBox(0.112 * S, 0.016 * S, 0.046 * S, 0.006 * S, 2, 2.4);
  const pedalPad = markNamedPart(makeMesh('bin_pedal_pad', pedalPadGeo, matTrim));
  pedalPad.position.set(0, 0.008 * S, 0.044 * S);
  const treadGeo = makeRoundedBox(0.086 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.6);
  const tread1 = makeMesh('bin_pedal_tread_1', treadGeo, matHardware);
  tread1.position.set(0, 0.017 * S, 0.036 * S);
  const tread2 = makeMesh('bin_pedal_tread_2', treadGeo, matHardware);
  tread2.position.set(0, 0.017 * S, 0.052 * S);
  pedalOff.add(pedalArm, pedalPad, tread1, tread2);
  pedalArmGeo.dispose(); pedalPadGeo.dispose(); treadGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.44, 0, 0] });

  const lidShellGeo = makeRoundedBox(L.binW + 0.018 * S, L.lidH, L.binD + 0.018 * S, 0.016 * S, 2, 2.4, 0.94);
  const lidShell = markNamedPart(makeMesh('bin_lid_shell', lidShellGeo, matBody));
  lidShell.position.set(0, L.lidH * 0.5, L.lidCenterZ);
  const lidInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW * 0.72, 0.010 * S, L.binD * 0.68, 0.004 * S, 1, 2.6));
  const lidInlay = markNamedPart(makeMesh('bin_lid_top_inlay', lidInlayGeo, matHardware));
  lidInlay.position.set(0, L.lidH + 0.002 * S, L.lidCenterZ);
  const lidLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  const lidLip = makeMesh('bin_lid_front_lip', lidLipGeo, matTrim);
  lidLip.position.set(0, 0.010 * S, L.binD - 0.004 * S);
  const hingeStrapGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`bin_lid_hinge_strap_${sx > 0 ? 'l' : 'r'}`, hingeStrapGeo, matHardware);
    strap.position.set(sx * 0.052 * S, 0.008 * S, 0.012 * S);
    lidOff.add(strap);
  }
  lidOff.add(lidShell, lidInlay, lidLip);
  lidShellGeo.dispose(); lidInlayGeo.dispose(); lidLipGeo.dispose(); hingeStrapGeo.dispose();

  if (hasTrashContents) {
    const trashFloorY = L.bodyBotY + L.bodyH * 0.24;
    const trashTopCapY = L.lidHingeY - 0.048 * S;
    const baseTrashY = Math.min(trashFloorY + L.bodyH * 0.34, trashTopCapY - 0.032 * S);

    const paperDefs = [
      [1, -0.048, 0.010,  0.032, 0.038, 11],
      [2,  0.046, 0.018, -0.028, 0.042, 23],
      [3, -0.012, 0.036, -0.036, 0.034, 37],
      [4,  0.032, 0.032,  0.038, 0.032, 53]
    ];
    for (const [pIdx, px, py, pz, rPaper, pSeed] of paperDefs) {
      const pGeo = makeSmoothBlob(rPaper * S, {
        wSeg: 10, hSeg: 8, amp: 0.24, freq: 3.4, scaleX: 1.08, scaleY: 0.90, scaleZ: 0.96, seed: pSeed
      });
      const paper = makeMesh(`bin_crumpled_paper_${pIdx}`, pGeo, matPaper);
      paper.position.set(px * S, baseTrashY + py * S, pz * S);
      paper.rotation.set(0.4 * pIdx, 0.9 * pIdx, 0.3 * pIdx);
      animGroup.add(paper);
      pGeo.dispose();
    }

    const cupGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.034 * S, 0.088 * S], [0.036 * S, 0.094 * S],
      [0.031 * S, 0.094 * S], [0.029 * S, 0.084 * S], [0, 0.084 * S]
    ], 12);
    const cupLidGeo = makeLatheProfile([
      [0, 0], [0.037 * S, 0], [0.037 * S, 0.010 * S], [0.032 * S, 0.015 * S], [0, 0.015 * S]
    ], 12);
    const cup = markNamedPart(makeMesh('bin_coffee_cup', cupGeo, matCup));
    cup.position.set(-0.042 * S, baseTrashY - 0.008 * S, -0.018 * S);
    cup.rotation.set(0.24, 0.42, -0.32);
    const cupLid = makeMesh('bin_coffee_cup_lid', cupLidGeo, matPaper);
    cupLid.position.set(0, 0.091 * S, 0);
    cup.add(cupLid);
    animGroup.add(cup);
    cupGeo.dispose(); cupLidGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.bodyBotY + L.bodyH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOff, [0, L.lidH + 0.007 * S, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_office_trash_bin',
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