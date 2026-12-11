// Asset: sanitizer_floor_stand | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical freestanding hand-sanitizer floor stand with hinged refill door, drip tray, foot pedal, and optional hygiene signboard.

export const meta = {
  id: 'sanitizer_floor_stand',
  name: 'Sanitizer Floor Stand',
  pack: 'hospital_clinic',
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
  affordances: ['placeable_floor', 'hygiene_dispenser', 'openable_refill_door', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'sanitizer', 'dispenser', 'hygiene', 'stand', 'medical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside dispenser cavity for sanitizer gel refill cartridge',
    top_stack: 'Top crown of stand for clinic status beacon or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'brushed_steel', 'sage_clinic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.20,
      max: 1.70,
      step: 0.05
    },
    hasInfoSign: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical White Station',
      values: { colorway: 'clinical_white', accentColor: '', standHeight: 1.45, hasInfoSign: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Steel Post',
      values: { colorway: 'brushed_steel', accentColor: '', standHeight: 1.20, hasInfoSign: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Open Refill Unit',
      values: { colorway: 'sage_clinic', accentColor: '', standHeight: 1.70, hasInfoSign: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Lobby Sensor Mode',
      values: { colorway: 'clinical_white', accentColor: '#00E5FF', standHeight: 1.48, hasInfoSign: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Signless Open Maintenance',
      values: { colorway: 'sage_clinic', accentColor: '#3FB950', standHeight: 1.35, hasInfoSign: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_medical_cart',
    'clinic_waiting_bench',
    'wall_mounted_sanitizer',
    'biohazard_pedal_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'brushed_steel', 'sage_clinic'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.20, 1.70, 1.45);
  const hasInfoSign = options.hasInfoSign !== undefined ? Boolean(options.hasInfoSign) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, standHeight, hasInfoSign, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    clinical_white: { body: '#EEF3F7', base: '#3E4652', metal: '#B8C4D0', dark: '#2A3038', gel: '#38C8E8', led: '#00E5FF', signBg: '#F4F8FB', signInk: '#1A5276' },
    brushed_steel:  { body: '#CFD8E2', base: '#2E343D', metal: '#A6B4C2', dark: '#232830', gel: '#42D4B0', led: '#3FB950', signBg: '#EBF0F5', signInk: '#1E2D3B' },
    sage_clinic:    { body: '#DCE8E2', base: '#354842', metal: '#B2C0BA', dark: '#26322E', gel: '#48C9B0', led: '#3FB950', signBg: '#F1F7F4', signInk: '#1E5645' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const totalH = standHeight * S;
  const signH = 0.34 * S;
  const signW = 0.27 * S;
  const signD = 0.026 * S;
  const colTopY = hasInfoSign ? (totalH - signH - 0.045 * S) : totalH;
  const dispCenterY = Math.min(colTopY - 0.19 * S, 1.04 * S);
  const dispW = 0.165 * S;
  const dispH = 0.285 * S;
  const dispD = 0.115 * S;
  const colW = 0.088 * S;
  const colD = 0.068 * S;
  const dispBackZ = colD * 0.5 + 0.008 * S;
  const dispCenterZ = dispBackZ + dispD * 0.5;
  const dispFrontZ = dispBackZ + dispD;

  const L = strictLayout({
    S,
    totalH,
    rBase: 0.215 * S,
    rFlange: 0.086 * S,
    rPad: 0.026 * S,
    padH: 0.010 * S,
    baseH: 0.044 * S,
    colW,
    colD,
    colTopY,
    dispW,
    dispH,
    dispD,
    dispCenterY,
    dispBackZ,
    dispCenterZ,
    dispFrontZ,
    trayY: dispCenterY - dispH * 0.5 - 0.125 * S,
    trayW: 0.175 * S,
    trayH: 0.036 * S,
    trayD: 0.145 * S,
    signW,
    signH,
    signD,
    signCenterY: totalH - signH * 0.5,
    pedalY: 0.085 * S,
    rBottle: 0.044 * S,
    rNozzle: 0.014 * S,
    rLock: 0.010 * S,
    smooth: roleProfile.smoothness || 2.45
  });

  const matBody = makeMat('mat_stand_body', 'primary_surface', {
    color: pal.body, roughness: 0.40, metalness: 0.05
  });
  const matBase = makeMat('mat_stand_base', 'secondary_trim', {
    color: pal.base, roughness: 0.78, metalness: 0.08, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_stand_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_stand_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_stand_glass', 'glass_clear', {
    color: '#AEE4F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGel = makeMat('mat_stand_gel', 'primary_surface', {
    color: pal.gel, roughness: 0.14, metalness: 0.05
  });
  const matLed = makeMat('mat_stand_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_stand_body) matByName.mat_stand_body.color.set(p.body);
    if (matByName.mat_stand_base) matByName.mat_stand_base.color.set(p.base);
    if (matByName.mat_stand_metal) matByName.mat_stand_metal.color.set(p.metal);
    if (matByName.mat_stand_dark) matByName.mat_stand_dark.color.set(p.dark);
    if (matByName.mat_stand_gel) matByName.mat_stand_gel.color.set(p.gel);
    if (matByName.mat_stand_led) {
      matByName.mat_stand_led.color.set(gHex);
      setDayEmissive(matByName.mat_stand_led, gHex, 0.22);
      setNightEmissive(matByName.mat_stand_led, gHex, 1.45);
    }
  });

  // ---- 1. Weighted Plinth Base, Leveling Pads & Floor Collar ----
  const padGeo = makeLatheProfile([
    [0, 0], [L.rPad, 0], [L.rPad * 0.92, L.padH], [0, L.padH]
  ], 10);
  for (const [idx, px, pz] of [
    ['fl', 0.145 * S, 0.145 * S], ['fr', -0.145 * S, 0.145 * S],
    ['bl', 0.145 * S, -0.145 * S], ['br', -0.145 * S, -0.145 * S]
  ]) {
    const pad = makeMesh(`stand_foot_pad_${idx}`, padGeo, matDark);
    pad.position.set(px, 0, pz);
    animGroup.add(pad);
  }
  padGeo.dispose();

  const plinthGeo = makeLatheProfile([
    [0, L.padH * 0.6],
    [L.rBase, L.padH * 0.6],
    [L.rBase, L.padH + L.baseH * 0.45],
    [L.rBase * 0.94, L.padH + L.baseH * 0.75],
    [L.rBase * 0.72, L.padH + L.baseH],
    [0, L.padH + L.baseH]
  ], 24);
  const plinthMesh = markNamedPart(makeMesh('stand_base_plinth', plinthGeo, matBase));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, L.padH + L.baseH - 0.008 * S],
    [L.rFlange, L.padH + L.baseH - 0.008 * S],
    [L.rFlange * 0.96, L.padH + L.baseH + 0.016 * S],
    [L.rFlange * 0.72, L.padH + L.baseH + 0.036 * S],
    [0, L.padH + L.baseH + 0.036 * S]
  ], 18);
  const flangeMesh = markNamedPart(makeMesh('stand_base_flange', flangeGeo, matMetal));
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.014 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const bolt = makeMesh(`stand_flange_bolt_${i + 1}`, boltGeo, matDark);
    bolt.position.set(Math.cos(ang) * L.rFlange * 0.80, L.padH + L.baseH + 0.016 * S, Math.sin(ang) * L.rFlange * 0.80);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // ---- 2. Upright Pedestal Column & Rear Service Polish ----
  const colStartY = L.padH + L.baseH + 0.012 * S;
  const colH = L.colTopY - colStartY;
  const colGeo = makeRoundedBox(L.colW, colH, L.colD, 0.014 * S, 2, L.smooth);
  const colMesh = markNamedPart(makeMesh('stand_column_main', colGeo, matMetal));
  colMesh.position.set(0, colStartY + colH * 0.5, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, colH - 0.06 * S, L.colD * 0.42, 0.005 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const rail = makeMesh(`stand_column_rail_${sgn > 0 ? 'l' : 'r'}`, sideRailGeo, matBase);
    rail.position.set(sgn * (L.colW * 0.5 + 0.002 * S), colStartY + colH * 0.5, 0);
    animGroup.add(rail);
  }
  sideRailGeo.dispose();

  const rearServiceGeo = makeRecessedPanel(L.colW * 0.72, 0.24 * S, 0.018 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
  const rearService = markNamedPart(makeMesh('stand_rear_service_panel', rearServiceGeo, matBase));
  rearService.rotation.y = Math.PI;
  rearService.position.set(0, L.dispCenterY - 0.14 * S, -L.colD * 0.5 - 0.004 * S);
  animGroup.add(rearService);
  rearServiceGeo.dispose();

  const rearHandleGeo = makeTaperedTube([
    [-0.026 * S, L.colTopY - 0.14 * S, -L.colD * 0.5 + 0.008 * S],
    [-0.026 * S, L.colTopY - 0.14 * S, -L.colD * 0.5 - 0.032 * S],
    [0.026 * S, L.colTopY - 0.14 * S, -L.colD * 0.5 - 0.032 * S],
    [0.026 * S, L.colTopY - 0.14 * S, -L.colD * 0.5 + 0.008 * S]
  ], 0.007 * S, 14, 8);
  const rearHandle = markNamedPart(makeMesh('stand_rear_carry_handle', rearHandleGeo, matDark));
  animGroup.add(rearHandle);
  rearHandleGeo.dispose();

  const rearGussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.075 * S, 0], [0, 0.12 * S]],
    0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const rearGusset = makeMesh('stand_rear_gusset', rearGussetGeo, matBase);
  rearGusset.rotation.y = Math.PI;
  rearGusset.position.set(0, L.padH + L.baseH - 0.004 * S, -L.colD * 0.5 + 0.008 * S);
  animGroup.add(rearGusset);
  rearGussetGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.016 * S, 0.024 * S, L.colD + 0.016 * S, 0.008 * S, 2, 2.5));
  const topCap = markNamedPart(makeMesh('stand_column_cap', topCapGeo, matBase));
  topCap.position.set(0, L.colTopY + 0.004 * S, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  // ---- 3. Mechanical Foot-Pedal Lever Assembly (lever_pivot) ----
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.044 * S, 0.008 * S, 1, 2.5));
  const clevis = makeMesh('stand_pedal_clevis', clevisGeo, matBase);
  clevis.position.set(0, L.pedalY, L.colD * 0.5 + 0.010 * S);
  animGroup.add(clevis);
  clevisGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.pedalY, L.colD * 0.5 + 0.018 * S], {
    role: 'foot_pedal',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 18] },
    defaultOpenRatio: 0
  }));
  const pedalArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.135 * S, 0.005 * S, 1, 2.5));
  const pedalArm = makeMesh('stand_pedal_arm', pedalArmGeo, matMetal);
  pedalArm.position.set(0, 0, 0.065 * S);
  const pedalPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.058 * S, 0.007 * S, 2, 2.4));
  const pedalPad = markNamedPart(makeMesh('stand_pedal_pad', pedalPadGeo, matDark));
  pedalPad.position.set(0, 0.008 * S, 0.132 * S);
  leverPivot.add(pedalArm, pedalPad);
  pedalArmGeo.dispose();
  pedalPadGeo.dispose();

  const treadGeo = makeRoundedBox(0.068 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.6);
  for (const tz of [-0.015 * S, 0, 0.015 * S]) {
    const tread = makeMesh(`stand_pedal_tread_${tz > 0 ? 'f' : tz < 0 ? 'b' : 'm'}`, treadGeo, matMetal);
    tread.position.set(0, 0.018 * S, 0.132 * S + tz);
    leverPivot.add(tread);
  }
  treadGeo.dispose();

  makeStrutBetween(
    'stand_pedal_pushrod',
    [0, L.pedalY + 0.012 * S, L.colD * 0.5 + 0.014 * S],
    [0, L.dispCenterY - L.dispH * 0.5 + 0.012 * S, L.colD * 0.5 + 0.014 * S],
    0.007 * S,
    matMetal,
    { parent: animGroup, embed: 0.012 * S }
  );

  // ---- 4. Cantilevered Drip Tray & Slotted Grate ----
  const trayBasinGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.68, 0.008 * S, { upAxis: '+y' });
  const trayBasin = markNamedPart(makeMesh('stand_drip_tray', trayBasinGeo, matBody));
  trayBasin.position.set(0, L.trayY, L.colD * 0.5 + L.trayD * 0.5 - 0.008 * S);
  animGroup.add(trayBasin);
  trayBasinGeo.dispose();

  const trayBracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.095 * S, 0], [0, -0.072 * S]],
    0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (const sgn of [-1, 1]) {
    const brk = makeMesh(`stand_tray_bracket_${sgn > 0 ? 'l' : 'r'}`, trayBracketGeo, matBase);
    brk.position.set(sgn * (L.colW * 0.34), L.trayY - L.trayH * 0.5 + 0.008 * S, L.colD * 0.5 - 0.010 * S);
    animGroup.add(brk);
  }
  trayBracketGeo.dispose();

  const grateBarGeo = makeRoundedBox(L.trayW - 0.044 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  for (const [gi, gz] of [[1, -0.028 * S], [2, 0], [3, 0.028 * S]]) {
    const bar = makeMesh(`stand_drip_grate_${gi}`, grateBarGeo, matDark);
    bar.position.set(0, L.trayY + L.trayH * 0.5 - 0.010 * S, L.colD * 0.5 + L.trayD * 0.5 - 0.008 * S + gz);
    animGroup.add(bar);
  }
  grateBarGeo.dispose();

  // ---- 5. Hollow Dispenser Housing, Interior Cartridge & Sensor Nozzle ----
  const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dispW * 0.88, L.dispH * 0.94, 0.024 * S, 0.008 * S, 1, 2.5));
  const mountPlate = makeMesh('stand_disp_mount_plate', mountPlateGeo, matBase);
  mountPlate.position.set(0, L.dispCenterY, L.colD * 0.5 + 0.004 * S);
  animGroup.add(mountPlate);
  mountPlateGeo.dispose();

  const dispBodyGeo = makeRecessedPanel(L.dispW, L.dispH, L.dispD, 0.018 * S, L.dispD * 0.74, 0.012 * S, { upAxis: '+z' });
  const dispBody = markNamedPart(makeMesh('stand_disp_housing', dispBodyGeo, matBody));
  dispBody.position.set(0, L.dispCenterY, L.dispCenterZ);
  animGroup.add(dispBody);
  dispBodyGeo.dispose();

  const bottleGeo = makeLatheProfile([
    [0, 0],
    [L.rBottle * 0.86, 0],
    [L.rBottle, 0.018 * S],
    [L.rBottle, 0.145 * S],
    [L.rBottle * 0.52, 0.172 * S],
    [L.rBottle * 0.52, 0.195 * S],
    [0, 0.195 * S]
  ], 14);
  const bottleMesh = markNamedPart(makeMesh('stand_refill_bottle', bottleGeo, matGel));
  bottleMesh.position.set(0, L.dispCenterY - L.dispH * 0.36, L.dispCenterZ + 0.006 * S);
  animGroup.add(bottleMesh);
  bottleGeo.dispose();

  const pumpCollarGeo = makeLatheProfile([
    [0, 0], [L.rBottle * 0.58, 0], [L.rBottle * 0.58, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const pumpCollar = makeMesh('stand_refill_collar', pumpCollarGeo, matBase);
  pumpCollar.position.set(0, L.dispCenterY - L.dispH * 0.36 + 0.175 * S, L.dispCenterZ + 0.006 * S);
  animGroup.add(pumpCollar);
  pumpCollarGeo.dispose();

  const nozzleGeo = makeLatheProfile([
    [0, 0], [L.rNozzle * 0.55, 0], [L.rNozzle * 0.75, 0.024 * S], [L.rNozzle, 0.032 * S], [0, 0.032 * S]
  ], 10);
  const nozzle = markNamedPart(makeMesh('stand_disp_nozzle', nozzleGeo, matMetal));
  nozzle.position.set(0, L.dispCenterY - L.dispH * 0.5 - 0.022 * S, L.dispCenterZ + 0.012 * S);
  animGroup.add(nozzle);
  nozzleGeo.dispose();

  const sensorPodGeo = makeRoundedBox(0.056 * S, 0.020 * S, 0.036 * S, 0.006 * S, 1, 2.5);
  const sensorPod = makeMesh('stand_ir_sensor_pod', sensorPodGeo, matDark);
  sensorPod.position.set(0, L.dispCenterY - L.dispH * 0.5 - 0.006 * S, L.dispFrontZ - 0.028 * S);
  animGroup.add(sensorPod);
  sensorPodGeo.dispose();

  const sensorLedGeo = new THREE.TorusGeometry(0.015 * S, 0.0038 * S, 8, 16);
  const sensorLed = makeMesh('stand_sensor_led_ring', sensorLedGeo, matLed, false);
  sensorLed.rotation.x = Math.PI * 0.5;
  sensorLed.position.set(0, L.dispCenterY - L.dispH * 0.5 - 0.014 * S, L.dispCenterZ + 0.012 * S);
  animGroup.add(sensorLed);
  sensorLedGeo.dispose();

  // ---- 6. Articulated Front Refill Door (door_l_pivot) ----
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.dispW * 0.5, L.dispCenterY, L.dispFrontZ], {
    role: 'refill_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.55, 0] });

  const doorThick = 0.026 * S;
  const doorShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dispW, L.dispH, doorThick, 0.011 * S, 2, 2.35));
  const doorShell = markNamedPart(makeMesh('stand_disp_door', doorShellGeo, matBody));
  doorShell.position.set(-L.dispW * 0.5, 0, doorThick * 0.5);
  doorOffset.add(doorShell);
  doorShellGeo.dispose();

  const winFrameGeo = makeRecessedPanel(0.044 * S, 0.115 * S, 0.014 * S, 0.008 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' });
  const winFrame = makeMesh('stand_level_window_frame', winFrameGeo, matMetal);
  winFrame.position.set(-L.dispW * 0.5, -0.024 * S, doorThick + 0.003 * S);
  doorOffset.add(winFrame);
  winFrameGeo.dispose();

  const winBackGeo = makeRoundedBox(0.026 * S, 0.096 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const winBack = makeMesh('stand_level_gel_gauge', winBackGeo, matGel);
  winBack.position.set(-L.dispW * 0.5, -0.024 * S, doorThick + 0.003 * S);
  const winGlassGeo = makeRoundedBox(0.030 * S, 0.100 * S, 0.005 * S, 0.002 * S, 1, 2.4);
  const winGlass = makeMesh('stand_level_window_glass', winGlassGeo, matGlass, false);
  winGlass.position.set(-L.dispW * 0.5, -0.024 * S, doorThick + 0.009 * S);
  doorOffset.add(winBack, winGlass);
  winBackGeo.dispose();
  winGlassGeo.dispose();

  const statusBarGeo = makeRoundedBox(L.dispW * 0.44, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.5);
  const statusBar = markNamedPart(makeMesh('stand_status_led_bar', statusBarGeo, matLed, false));
  statusBar.position.set(-L.dispW * 0.5, L.dispH * 0.36, doorThick + 0.003 * S);
  doorOffset.add(statusBar);
  statusBarGeo.dispose();

  const lockGeo = makeLatheProfile([[0, 0], [L.rLock, 0], [L.rLock, 0.014 * S], [0, 0.014 * S]], 10);
  const lockCyl = makeMesh('stand_door_lock', lockGeo, matMetal);
  lockCyl.rotation.x = Math.PI * 0.5;
  lockCyl.position.set(-L.dispW + 0.024 * S, L.dispH * 0.34, doorThick - 0.002 * S);
  doorOffset.add(lockCyl);
  lockGeo.dispose();

  const hingeGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.032 * S, 8);
  for (const hy of [-L.dispH * 0.30, L.dispH * 0.30]) {
    const hinge = makeMesh(`stand_door_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matMetal);
    hinge.position.set(0.003 * S, hy, 0.003 * S);
    doorOffset.add(hinge);
  }
  hingeGeo.dispose();

  const matDoorDecal = makeCanvasDecal('mat_disp_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.signInk;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.gel;
    ctx2d.beginPath();
    ctx2d.moveTo(46, 22);
    ctx2d.quadraticCurveTo(66, 52, 46, 62);
    ctx2d.quadraticCurveTo(26, 52, 46, 22);
    ctx2d.fill();
    ctx2d.fillStyle = pal.signInk;
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SANITIZER', 76, 48, w - 92);
  }, { width: 256, height: 84, roughness: 0.34, metalness: 0.05 });

  mountSurfaceDecal('stand_door_badge_decal', doorShell, matDoorDecal, [L.dispW * 0.76, 0.044 * S], {
    face: '+z',
    offsetUV: [0, L.dispH * 0.19],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // ---- 7. Optional Top Hygiene Instruction Signboard (hasInfoSign) ----
  if (hasInfoSign) {
    for (const sgn of [-1, 1]) {
      makeStrutBetween(
        `stand_sign_post_${sgn > 0 ? 'l' : 'r'}`,
        [sgn * 0.026 * S, L.colTopY - 0.010 * S, 0],
        [sgn * 0.026 * S, L.signCenterY - L.signH * 0.5 + 0.022 * S, 0],
        0.009 * S,
        matMetal,
        { parent: animGroup, embed: 0.012 * S }
      );
    }

    const signFrameGeo = makeRecessedPanel(L.signW, L.signH, L.signD, 0.018 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' });
    const signFrame = markNamedPart(makeMesh('stand_info_sign_frame', signFrameGeo, matMetal));
    signFrame.position.set(0, L.signCenterY, 0);
    animGroup.add(signFrame);
    signFrameGeo.dispose();

    const signBackGeo = makeRoundedBox(L.signW - 0.028 * S, L.signH - 0.028 * S, 0.010 * S, 0.004 * S, 1, 2.5);
    const signBack = makeMesh('stand_info_sign_backplate', signBackGeo, matBase);
    signBack.position.set(0, L.signCenterY, -L.signD * 0.5 - 0.002 * S);
    animGroup.add(signBack);
    signBackGeo.dispose();

    const matSignPoster = makeCanvasDecal('mat_hygiene_sign_poster', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = pal.signInk;
      ctx2d.fillRect(0, 0, w, 68);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('HAND HYGIENE', w * 0.5, 44, w - 28);

      ctx2d.fillStyle = pal.gel;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, 145, 46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(w * 0.5 - 10, 117, 20, 56);
      ctx2d.fillRect(w * 0.5 - 28, 135, 56, 20);

      ctx2d.fillStyle = pal.signInk;
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('SANITIZE HANDS', w * 0.5, 230, w - 32);
      ctx2d.font = '18px sans-serif';
      ctx2d.fillText('Place hands below sensor', w * 0.5, 264, w - 32);
      ctx2d.fillText('or press foot pedal', w * 0.5, 290, w - 32);
    }, {
      width: 256, height: 320, roughness: 0.36, metalness: 0.04, transparent: false
    });

    mountSurfaceDecal('stand_info_sign_poster', signFrame, matSignPoster, [L.signW - 0.040 * S, L.signH - 0.040 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.008 * S,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // ---- 8. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.dispCenterY - 0.02 * S, L.dispCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, hasInfoSign ? L.totalH : (L.colTopY + 0.016 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, flangeMesh], {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([colMesh, dispBody, trayBasin], {
    name: 'col_stand_body',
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