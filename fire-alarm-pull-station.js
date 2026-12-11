// Asset: fire_alarm_pull_station | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted stylized fire alarm pull station with hinged T-bar lever, optional polycarbonate guard cover & top horn/strobe module.
// Rig: hinge_mechanism (lever_pivot + optional cover_pivot) | Pivot: wall-back (+Z forward)

export const meta = {
  id: 'fire_alarm_pull_station',
  name: 'Fire Alarm Pull Station',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_trigger', 'pull_lever', 'alarm_beacon', 'customizable_colorway'],
  sceneTags: ['fire_alarm', 'pull_station', 'emergency', 'safety', 'trigger', 'wall_prop', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    conduit_port: 'Top EMT conduit coupling port for wall-mounted electrical pipe connections',
    alarm_fx: 'Front strobe and status beacon focal point for emergency light or sound VFX',
    slot_1: 'Side inspection lug anchor for attaching small safety tags or tamper seals'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_red',
      options: ['safety_red', 'hazard_yellow', 'industrial_slate']
    },
    housingHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasGuardCover: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStrobeBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pullAmount: {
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
      label: 'Safety Red Pull Station',
      values: { colorway: 'safety_red', housingHeight: 0.36, hasGuardCover: true, hasStrobeBeacon: true, pullAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Pull Box',
      values: { colorway: 'safety_red', housingHeight: 0.28, hasGuardCover: false, hasStrobeBeacon: false, pullAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Strobe Guard Station',
      values: { colorway: 'hazard_yellow', housingHeight: 0.46, hasGuardCover: true, hasStrobeBeacon: true, pullAmount: 0.3, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Triggered Night Alarm',
      values: { colorway: 'safety_red', housingHeight: 0.38, hasGuardCover: true, hasStrobeBeacon: true, pullAmount: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Industrial Strobe Only',
      values: { colorway: 'industrial_slate', housingHeight: 0.34, hasGuardCover: false, hasStrobeBeacon: true, pullAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'emergency_exit_sign',
    'wall_fire_extinguisher',
    'sprinkler_valve_box',
    'emergency_strobe_siren'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_red', 'hazard_yellow', 'industrial_slate'], 'safety_red');
  const housingHeight = clamp(options.housingHeight, 0.28, 0.46, 0.36);
  const hasGuardCover = options.hasGuardCover !== undefined ? Boolean(options.hasGuardCover) : true;
  const hasStrobeBeacon = options.hasStrobeBeacon !== undefined ? Boolean(options.hasStrobeBeacon) : true;
  const pullAmount = clamp(options.pullAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, housingHeight, hasGuardCover, hasStrobeBeacon, pullAmount, nightMode, scale: scaleVal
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
    safety_red:       { body: '#C92A35', trim: '#2E333B', lever: '#F4F2EC', metal: '#B8C4D0', brass: '#D4A24C', led: '#FF3B30', strobe: '#FFF2D6', flag: '#FF9E2C' },
    hazard_yellow:    { body: '#D99B26', trim: '#282D34', lever: '#C92A35', metal: '#9AA5B1', brass: '#C8963E', led: '#FF9E2C', strobe: '#FFE8B0', flag: '#FF3B30' },
    industrial_slate: { body: '#465260', trim: '#252A30', lever: '#E03E3E', metal: '#B8C4D0', brass: '#D4A24C', led: '#00E5FF', strobe: '#D8F8FF', flag: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_red;

  const S = scaleVal;
  const boxH = housingHeight * S;
  const boxW = boxH * 0.72;
  const boxD = 0.088 * S;
  const plateW = boxW + 0.036 * S;
  const plateH = boxH + 0.036 * S;
  const plateD = 0.018 * S;
  const boxBackZ = plateD - 0.006 * S;
  const boxCenterZ = boxBackZ + boxD * 0.5;
  const boxFrontZ = boxBackZ + boxD;

  const faceW = boxW * 0.88;
  const faceH = boxH * 0.54;
  const faceD = 0.034 * S;
  const faceBorder = 0.020 * S;
  const recessDepth = 0.022 * S;
  const faceCenterY = -boxH * 0.16;
  const faceCenterZ = boxFrontZ + 0.013 * S;
  const faceFrontZ = faceCenterZ + faceD * 0.5;
  const recessBackZ = faceFrontZ - recessDepth;

  const headerW = boxW * 0.86;
  const headerH = boxH * 0.21;
  const headerD = 0.022 * S;
  const headerCenterY = boxH * 0.34;
  const headerCenterZ = boxFrontZ + 0.007 * S;

  const midStripY = boxH * 0.175;
  const midStripH = boxH * 0.085;

  const leverPivotY = faceCenterY - faceH * 0.28;
  const leverPivotZ = recessBackZ + 0.015 * S;
  const leverH = faceH * 0.52;
  const leverBarW = faceW - faceBorder * 2.35;
  const leverBarH = 0.042 * S;
  const leverBarD = 0.024 * S;

  const coverW = boxW + 0.026 * S;
  const coverH = boxH + 0.020 * S;
  const coverD = 0.056 * S;
  const coverPivotY = boxH * 0.5 + 0.012 * S;
  const coverPivotZ = faceFrontZ + 0.016 * S;
  const coverOpenRatio = pullAmount > 0.05 ? Math.min(1.0, 0.45 + pullAmount * 0.55) : 0.0;

  const strobeCollarH = 0.042 * S;
  const strobeW = boxW * 0.94;
  const strobeH = 0.135 * S;
  const strobeD = 0.082 * S;
  const strobeCenterY = boxH * 0.5 + strobeCollarH + strobeH * 0.5 - 0.008 * S;
  const strobeCenterZ = boxBackZ + strobeD * 0.5;
  const topY = hasStrobeBeacon ? strobeCenterY + strobeH * 0.5 : boxH * 0.5;

  const rScrew = 0.0085 * S;
  const rRod = 0.0055 * S;
  const rLed = 0.010 * S;
  const rConduit = 0.016 * S;
  const rDome = 0.036 * S;

  const L = strictLayout({
    S, boxH, boxW, boxD, plateW, plateH, plateD, boxBackZ, boxCenterZ, boxFrontZ,
    faceW, faceH, faceD, faceBorder, recessDepth, faceCenterY, faceCenterZ, faceFrontZ, recessBackZ,
    headerW, headerH, headerD, headerCenterY, headerCenterZ, midStripY, midStripH,
    leverPivotY, leverPivotZ, leverH, leverBarW, leverBarH, leverBarD,
    coverW, coverH, coverD, coverPivotY, coverPivotZ, coverOpenRatio,
    strobeCollarH, strobeW, strobeH, strobeD, strobeCenterY, strobeCenterZ, topY,
    rScrew, rRod, rLed, rConduit, rDome,
    smoothness: roleProfile.smoothness || 2.35
  });

  const isTriggered = pullAmount > 0.15;
  const ledDayInt = isTriggered ? 0.85 : 0.18;
  const ledNightInt = isTriggered ? 1.85 : 1.15;
  const strobeDayInt = isTriggered ? 0.95 : 0.12;
  const strobeNightInt = isTriggered ? 2.10 : 1.05;

  const matBody = makeMat('mat_alarm_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_alarm_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matLever = makeMat('mat_alarm_lever', 'cloth_accent', {
    color: pal.lever, roughness: 0.44, metalness: 0.04
  });
  const matMetal = makeMat('mat_alarm_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_alarm_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matFlag = makeMat('mat_alarm_flag', 'cloth_accent', {
    color: pal.flag, roughness: 0.46, metalness: 0.05
  });
  const matGlass = makeMat('mat_alarm_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_alarm_led', 'emissive_core', {
    color: pal.led, roughness: 0.14, metalness: 0.10,
    emissive: pal.led, emissiveIntensity: nightMode ? ledNightInt : ledDayInt,
    dayEmissive: pal.led, dayEmissiveIntensity: ledDayInt,
    nightEmissive: pal.led, nightEmissiveIntensity: ledNightInt
  });
  const matStrobeCore = makeMat('mat_alarm_strobe_core', 'emissive_core', {
    color: pal.strobe, roughness: 0.12, metalness: 0.10,
    emissive: pal.strobe, emissiveIntensity: nightMode ? strobeNightInt : strobeDayInt,
    dayEmissive: pal.strobe, dayEmissiveIntensity: strobeDayInt,
    nightEmissive: pal.strobe, nightEmissiveIntensity: strobeNightInt
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_red;
    const trig = Number(applied.pullAmount || 0) > 0.15;
    if (matByName.mat_alarm_body) matByName.mat_alarm_body.color.set(p.body);
    if (matByName.mat_alarm_trim) matByName.mat_alarm_trim.color.set(p.trim);
    if (matByName.mat_alarm_lever) matByName.mat_alarm_lever.color.set(p.lever);
    if (matByName.mat_alarm_metal) matByName.mat_alarm_metal.color.set(p.metal);
    if (matByName.mat_alarm_brass) matByName.mat_alarm_brass.color.set(p.brass);
    if (matByName.mat_alarm_flag) matByName.mat_alarm_flag.color.set(p.flag);
    if (matByName.mat_alarm_led) {
      matByName.mat_alarm_led.color.set(p.led);
      setDayEmissive(matByName.mat_alarm_led, p.led, trig ? 0.85 : 0.18);
      setNightEmissive(matByName.mat_alarm_led, p.led, trig ? 1.85 : 1.15);
    }
    if (matByName.mat_alarm_strobe_core) {
      matByName.mat_alarm_strobe_core.color.set(p.strobe);
      setDayEmissive(matByName.mat_alarm_strobe_core, p.strobe, trig ? 0.95 : 0.12);
      setNightEmissive(matByName.mat_alarm_strobe_core, p.strobe, trig ? 2.10 : 1.05);
    }
  });

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.012 * S, 1, 2.6));
  const wallPlate = markNamedPart(makeMesh('alarm_wall_plate', plateGeo, matTrim));
  wallPlate.position.set(0, 0, L.plateD * 0.5);
  animGroup.add(wallPlate);
  plateGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.032 * S, L.plateD * 0.92, 0.006 * S, 1, 2.8));
  const mountBoltGeo = makeLatheProfile([
    [0, 0], [L.rScrew * 1.15, 0], [L.rScrew * 1.15, 0.008 * S], [L.rScrew * 0.72, 0.012 * S], [0, 0.012 * S]
  ], 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const ear = makeMesh(`alarm_mount_ear_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, earGeo, matTrim);
      ear.position.set(sx * (L.plateW * 0.5 + 0.006 * S), sy * (L.plateH * 0.36), L.plateD * 0.48);
      animGroup.add(ear);

      const bolt = makeMesh(`alarm_mount_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, mountBoltGeo, matMetal);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * (L.plateW * 0.5 + 0.008 * S), sy * (L.plateH * 0.36), L.plateD * 0.82);
      animGroup.add(bolt);
    }
  }
  earGeo.dispose();
  mountBoltGeo.dispose();

  const mainBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.016 * S, { segments: 2, smoothness: L.smoothness }));
  const mainBox = markNamedPart(makeMesh('alarm_main_box', mainBoxGeo, matBody));
  mainBox.position.set(0, 0, L.boxCenterZ);
  animGroup.add(mainBox);
  mainBoxGeo.dispose();

  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.008 * S, 1, 2.5));
  const headerPlate = markNamedPart(makeMesh('alarm_header_plate', headerGeo, matBody));
  headerPlate.position.set(0, L.headerCenterY, L.headerCenterZ);
  animGroup.add(headerPlate);
  headerGeo.dispose();

  const matHeaderDecal = makeCanvasDecal('mat_alarm_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#9E1A22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 88px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIRE', w * 0.5, h * 0.38, w - 56);
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillStyle = '#FFE4C4';
    ctx2d.fillText('ALARM', w * 0.5, h * 0.74, w - 56);
  }, { width: 512, height: 192, roughness: 0.32, metalness: 0.06, transparent: false });
  mountSurfaceDecal('alarm_header_decal', headerPlate, matHeaderDecal, [L.headerW * 0.90, L.headerH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const midStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.midStripH, 0.018 * S, 0.006 * S, 1, 2.6));
  const midStrip = markNamedPart(makeMesh('alarm_mid_strip', midStripGeo, matTrim));
  midStrip.position.set(0, L.midStripY, L.boxFrontZ + 0.005 * S);
  animGroup.add(midStrip);
  midStripGeo.dispose();

  const keyCollarGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.012 * S], [0.012 * S, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const keyCollar = markNamedPart(makeMesh('alarm_keylock_collar', keyCollarGeo, matMetal));
  keyCollar.rotation.x = Math.PI * 0.5;
  keyCollar.position.set(-L.headerW * 0.32, L.midStripY, L.boxFrontZ + 0.010 * S);
  animGroup.add(keyCollar);
  keyCollarGeo.dispose();

  const keySlotGeo = makeRoundedBox(0.004 * S, 0.014 * S, 0.006 * S, 0.001 * S, 1, 2.4);
  const keySlot = makeMesh('alarm_keylock_slot', keySlotGeo, matTrim);
  keySlot.position.set(-L.headerW * 0.32, L.midStripY, L.boxFrontZ + 0.025 * S);
  animGroup.add(keySlot);
  keySlotGeo.dispose();

  const ledBezelGeo = makeLatheProfile([
    [0, 0], [L.rLed * 1.45, 0], [L.rLed * 1.45, 0.010 * S], [L.rLed * 1.15, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const ledBezel = makeMesh('alarm_led_bezel', ledBezelGeo, matMetal);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(L.headerW * 0.32, L.midStripY, L.boxFrontZ + 0.010 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledJewelGeo = makeLatheProfile([
    [0, 0], [L.rLed, 0], [L.rLed * 0.96, 0.007 * S], [L.rLed * 0.62, 0.012 * S], [0, 0.014 * S]
  ], 12);
  const ledJewel = markNamedPart(makeMesh('alarm_status_led', ledJewelGeo, matLed, false));
  ledJewel.rotation.x = Math.PI * 0.5;
  ledJewel.position.set(L.headerW * 0.32, L.midStripY, L.boxFrontZ + 0.017 * S);
  animGroup.add(ledJewel);
  ledJewelGeo.dispose();

  const recessGeo = makeRecessedPanel(L.faceW, L.faceH, L.faceD, L.faceBorder, L.recessDepth, 0.007 * S, { upAxis: '+z' });
  const frontRecess = markNamedPart(makeMesh('alarm_front_recess', recessGeo, matBody));
  frontRecess.position.set(0, L.faceCenterY, L.faceCenterZ);
  animGroup.add(frontRecess);
  recessGeo.dispose();

  const cavityGeo = makeRoundedBox(L.faceW - L.faceBorder * 2.15, L.faceH - L.faceBorder * 2.15, 0.008 * S, 0.002 * S, 1, 2.4);
  const cavityPlate = makeMesh('alarm_cavity_plate', cavityGeo, matTrim);
  cavityPlate.position.set(0, L.faceCenterY, L.recessBackZ + 0.002 * S);
  animGroup.add(cavityPlate);
  cavityGeo.dispose();

  const railGeo = makeRoundedBox(0.010 * S, L.faceH - L.faceBorder * 2.4, 0.012 * S, 0.003 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`alarm_guide_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matMetal);
    rail.position.set(sx * (L.faceW * 0.5 - L.faceBorder - 0.008 * S), L.faceCenterY, L.recessBackZ + 0.008 * S);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const rodLen = L.faceW - L.faceBorder * 2.2;
  const breakRodGeo = makeLatheProfile([
    [0, -rodLen * 0.5], [L.rRod, -rodLen * 0.5], [L.rRod, rodLen * 0.5], [0, rodLen * 0.5]
  ], 10);
  const breakRod = markNamedPart(makeMesh('alarm_break_glass_rod', breakRodGeo, matGlass, false));
  breakRod.rotation.z = Math.PI * 0.5;
  breakRod.position.set(0, L.faceCenterY - L.faceH * 0.16, L.recessBackZ + 0.016 * S);
  animGroup.add(breakRod);
  breakRodGeo.dispose();

  const clipGeo = makeRoundedBox(0.012 * S, 0.016 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const clip = makeMesh(`alarm_rod_clip_${sx > 0 ? 'l' : 'r'}`, clipGeo, matBrass);
    clip.position.set(sx * (rodLen * 0.44), L.faceCenterY - L.faceH * 0.16, L.recessBackZ + 0.014 * S);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  const faceScrewGeo = makeLatheProfile([
    [0, 0], [L.rScrew, 0], [L.rScrew, 0.005 * S], [L.rScrew * 0.65, 0.008 * S], [0, 0.008 * S]
  ], 8);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`alarm_face_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, faceScrewGeo, matMetal);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(sx * (L.faceW * 0.5 - L.faceBorder * 0.52), L.faceCenterY + sy * (L.faceH * 0.5 - L.faceBorder * 0.52), L.faceFrontZ - 0.002 * S);
      animGroup.add(screw);
    }
  }
  faceScrewGeo.dispose();

  const sideLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.036 * S, 0.026 * S, 0.005 * S, 1, 2.5));
  const sideLug = markNamedPart(makeMesh('alarm_tamper_lug_r', sideLugGeo, matBrass));
  sideLug.position.set(-L.boxW * 0.5 - 0.006 * S, -L.boxH * 0.12, L.boxCenterZ + 0.008 * S);
  animGroup.add(sideLug);
  sideLugGeo.dispose();

  const grommetGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.010 * S], [0.013 * S, 0.016 * S], [0, 0.016 * S]
  ], 10);
  const bottomGrommet = makeMesh('alarm_bottom_grommet', grommetGeo, matTrim);
  bottomGrommet.rotation.x = Math.PI;
  bottomGrommet.position.set(0, -L.boxH * 0.5 + 0.004 * S, L.boxCenterZ);
  animGroup.add(bottomGrommet);
  grommetGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverPivotY, L.leverPivotZ], {
    role: 'pull_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 62] },
    defaultOpenRatio: pullAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [pullAmount * 1.05, 0, 0] });

  const barrelLen = L.leverBarW * 0.88;
  const barrelGeo = makeLatheProfile([
    [0, -barrelLen * 0.5], [0.011 * S, -barrelLen * 0.5], [0.011 * S, barrelLen * 0.5], [0, barrelLen * 0.5]
  ], 10);
  const leverBarrel = makeMesh('alarm_lever_barrel', barrelGeo, matMetal);
  leverBarrel.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverBarrel);
  barrelGeo.dispose();

  const stemGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leverBarW * 0.42, L.leverH, 0.016 * S, 0.004 * S, 1, 2.5));
  const leverStem = makeMesh('alarm_lever_stem', stemGeo, matLever);
  leverStem.position.set(0, L.leverH * 0.5, 0.006 * S);
  leverOffset.add(leverStem);
  stemGeo.dispose();

  const tbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leverBarW, L.leverBarH, L.leverBarD, 0.008 * S, 2, 2.3));
  const leverTbar = markNamedPart(makeMesh('alarm_lever_tbar', tbarGeo, matLever));
  leverTbar.position.set(0, L.leverH, 0.014 * S);
  leverOffset.add(leverTbar);
  tbarGeo.dispose();

  const gripRibGeo = makeRoundedBox(L.leverBarW * 0.82, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const leverGripRib = makeMesh('alarm_lever_grip_rib', gripRibGeo, matTrim);
  leverGripRib.position.set(0, L.leverH - L.leverBarH * 0.46, 0.018 * S);
  leverOffset.add(leverGripRib);
  gripRibGeo.dispose();

  const flagGeo = makeRoundedBox(L.leverBarW * 0.62, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  const activatedFlag = markNamedPart(makeMesh('alarm_activated_flag', flagGeo, matFlag));
  activatedFlag.position.set(0, L.leverH + L.leverBarH * 0.48, -0.002 * S);
  leverOffset.add(activatedFlag);
  flagGeo.dispose();

  const matPullDecal = makeCanvasDecal('mat_alarm_pull_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4F2EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#B81D24';
    ctx2d.font = 'bold 62px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PULL DOWN', w * 0.5, h * 0.52, w - 36);
  }, { width: 384, height: 128, roughness: 0.40, metalness: 0.04, transparent: false });
  mountSurfaceDecal('alarm_lever_decal', leverTbar, matPullDecal, [L.leverBarW * 0.86, L.leverBarH * 0.68], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: leverOffset
  });

  if (hasGuardCover) {
    const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coverW * 0.62, 0.024 * S, 0.036 * S, 0.006 * S, 1, 2.6));
    const hingeBase = markNamedPart(makeMesh('alarm_cover_hinge_base', hingeBaseGeo, matTrim));
    hingeBase.position.set(0, L.coverPivotY - 0.008 * S, L.coverPivotZ - 0.018 * S);
    animGroup.add(hingeBase);
    hingeBaseGeo.dispose();

    const pinLen = L.coverW * 0.68;
    const hingePinGeo = makeLatheProfile([
      [0, -pinLen * 0.5], [0.006 * S, -pinLen * 0.5], [0.006 * S, pinLen * 0.5], [0, pinLen * 0.5]
    ], 10);
    const hingePin = makeMesh('alarm_cover_hinge_pin', hingePinGeo, matMetal);
    hingePin.rotation.z = Math.PI * 0.5;
    hingePin.position.set(0, L.coverPivotY, L.coverPivotZ);
    animGroup.add(hingePin);
    hingePinGeo.dispose();

    const coverPivot = markNamedPart(mountPivotAtLocal('cover_pivot', animGroup, [0, L.coverPivotY, L.coverPivotZ], {
      role: 'guard_cover',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-90, 0] },
      defaultOpenRatio: L.coverOpenRatio
    }));
    const coverOffset = makeOffsetGroup(coverPivot, 'cover_open_offset', { rot: [-L.coverOpenRatio * 1.48, 0, 0] });

    const shieldGeo = makeRoundedBox(L.coverW, L.coverH, 0.010 * S, 0.006 * S, 1, 2.4);
    const shieldMesh = markNamedPart(makeMesh('alarm_cover_shield', shieldGeo, matGlass, false));
    shieldMesh.position.set(0, -L.coverH * 0.5, 0.016 * S);
    coverOffset.add(shieldMesh);
    shieldGeo.dispose();

    const sideWallGeo = makeRoundedBox(0.010 * S, L.coverH, L.coverD, 0.004 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const sideWall = makeMesh(`alarm_cover_side_${sx > 0 ? 'l' : 'r'}`, sideWallGeo, matGlass, false);
      sideWall.position.set(sx * (L.coverW * 0.5 - 0.005 * S), -L.coverH * 0.5, -L.coverD * 0.5 + 0.018 * S);
      coverOffset.add(sideWall);
    }
    sideWallGeo.dispose();

    const topFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coverW + 0.008 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.6));
    const topFrame = makeMesh('alarm_cover_top_bar', topFrameGeo, matBody);
    topFrame.position.set(0, -0.010 * S, 0.016 * S);
    coverOffset.add(topFrame);
    topFrameGeo.dispose();

    const liftLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coverW * 0.72, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.6));
    const liftLip = markNamedPart(makeMesh('alarm_cover_lift_lip', liftLipGeo, matBody));
    liftLip.position.set(0, -L.coverH + 0.008 * S, 0.022 * S);
    coverOffset.add(liftLip);
    liftLipGeo.dispose();

    const knuckleGeo = makeRoundedBox(0.020 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      const knuckle = makeMesh(`alarm_cover_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
      knuckle.position.set(sx * (L.coverW * 0.24), 0, 0.006 * S);
      coverOffset.add(knuckle);
    }
    knuckleGeo.dispose();
  }

  if (hasStrobeBeacon) {
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.44, L.strobeCollarH, L.boxD * 0.56, 0.006 * S, 1, 2.6));
    const strobeCollar = makeMesh('alarm_strobe_collar', collarGeo, matTrim);
    strobeCollar.position.set(0, L.boxH * 0.5 + L.strobeCollarH * 0.5 - 0.006 * S, L.boxCenterZ - 0.004 * S);
    animGroup.add(strobeCollar);
    collarGeo.dispose();

    const strobeBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strobeW, L.strobeH, L.strobeD, 0.014 * S, { segments: 2, smoothness: L.smoothness }));
    const strobeBox = markNamedPart(makeMesh('alarm_strobe_housing', strobeBoxGeo, matBody));
    strobeBox.position.set(0, L.strobeCenterY, L.strobeCenterZ);
    animGroup.add(strobeBox);
    strobeBoxGeo.dispose();

    const strobeFrontZ = L.strobeCenterZ + L.strobeD * 0.5;
    const hornW = L.strobeW * 0.36;
    const hornH = L.strobeH * 0.68;
    const hornGeo = makeRecessedPanel(hornW, hornH, 0.018 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' });
    const hornGrille = markNamedPart(makeMesh('alarm_horn_grille', hornGeo, matTrim));
    hornGrille.position.set(-L.strobeW * 0.24, L.strobeCenterY, strobeFrontZ + 0.006 * S);
    animGroup.add(hornGrille);
    hornGeo.dispose();

    const slatGeo = makeRoundedBox(hornW - 0.022 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4);
    for (const [si, sy] of [[1, -0.022], [2, 0.0], [3, 0.022]]) {
      const slat = makeMesh(`alarm_horn_slat_${si}`, slatGeo, matBody);
      slat.position.set(-L.strobeW * 0.24, L.strobeCenterY + sy * S, strobeFrontZ + 0.010 * S);
      animGroup.add(slat);
    }
    slatGeo.dispose();

    const bezelGeo = makeLatheProfile([
      [0, 0], [L.rDome * 1.24, 0], [L.rDome * 1.24, 0.014 * S], [L.rDome * 1.06, 0.020 * S], [0, 0.020 * S]
    ], 16);
    const strobeBezel = makeMesh('alarm_strobe_bezel', bezelGeo, matTrim);
    strobeBezel.rotation.x = Math.PI * 0.5;
    strobeBezel.position.set(L.strobeW * 0.20, L.strobeCenterY, strobeFrontZ - 0.002 * S);
    animGroup.add(strobeBezel);
    bezelGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rDome * 0.56, 0)));
    const strobeCore = markNamedPart(makeMesh('alarm_strobe_core', coreGeo, matStrobeCore, false));
    strobeCore.position.set(L.strobeW * 0.20, L.strobeCenterY, strobeFrontZ + 0.022 * S);
    animGroup.add(strobeCore);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0], [L.rDome, 0], [L.rDome * 0.96, 0.024 * S], [L.rDome * 0.72, 0.044 * S], [L.rDome * 0.32, 0.052 * S], [0, 0.054 * S]
    ], 16);
    const strobeDome = markNamedPart(makeMesh('alarm_strobe_dome', domeGeo, matGlass, false));
    strobeDome.rotation.x = Math.PI * 0.5;
    strobeDome.position.set(L.strobeW * 0.20, L.strobeCenterY, strobeFrontZ + 0.012 * S);
    animGroup.add(strobeDome);
    domeGeo.dispose();
  }

  const conduitZ = L.plateD + L.rConduit + 0.008 * S;
  const hubGeo = makeLatheProfile([
    [0, 0], [L.rConduit * 1.55, 0], [L.rConduit * 1.55, 0.016 * S], [L.rConduit * 1.22, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const conduitHub = markNamedPart(makeMesh('alarm_conduit_hub', hubGeo, matMetal));
  conduitHub.position.set(0, L.topY - 0.006 * S, conduitZ);
  animGroup.add(conduitHub);
  hubGeo.dispose();

  const pipeLen = 0.095 * S;
  const pipeGeo = makeLatheProfile([
    [0, 0], [L.rConduit, 0], [L.rConduit, pipeLen], [0, pipeLen]
  ], 12);
  const conduitPipe = markNamedPart(makeMesh('alarm_conduit_pipe', pipeGeo, matMetal));
  conduitPipe.position.set(0, L.topY + 0.010 * S, conduitZ);
  animGroup.add(conduitPipe);
  pipeGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rConduit * 3.4, 0.016 * S, L.rConduit * 2.2, 0.004 * S, 1, 2.5));
  const conduitClamp = makeMesh('alarm_conduit_clamp', clampGeo, matTrim);
  conduitClamp.position.set(0, L.topY + pipeLen * 0.62, conduitZ - L.rConduit * 0.35);
  animGroup.add(conduitClamp);
  clampGeo.dispose();

  addSocket('conduit_port', animGroup, [0, L.topY + 0.010 * S + pipeLen, conduitZ], [-Math.PI * 0.5, 0, 0], {
    accepts: ['pipe_port']
  });
  addSocket(
    'alarm_fx',
    animGroup,
    hasStrobeBeacon
      ? [L.strobeW * 0.20, L.strobeCenterY, L.strobeCenterZ + L.strobeD * 0.5 + 0.068 * S]
      : [L.headerW * 0.32, L.midStripY, L.boxFrontZ + 0.036 * S],
    [0, 0, 0],
    { accepts: ['vfx_status'] }
  );
  addSocket('slot_1', animGroup, [-L.boxW * 0.5 - 0.016 * S, -L.boxH * 0.12, L.boxCenterZ + 0.008 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_alarm_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}