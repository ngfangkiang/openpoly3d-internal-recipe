// Asset: camera_top_tally_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Broadcast hot-shoe mounted camera top tally light with hinged glare visor, tilt knuckle, dual-side LEDs, rear OLED, and optional RF antenna.

export const meta = {
  id: 'camera_top_tally_light',
  name: 'Camera Top Tally Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_indicator', 'articulated_visor', 'customizable_colorway'],
  sceneTags: ['broadcast', 'camera', 'tally', 'light', 'studio', 'lamp', 'hardware'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top deck of the glare visor hood for mounting a mini mic or accessory flag',
    interior_socket: 'Front optical tally diffuser bay for status VFX or broadcast glow markers',
    slot_1: 'Bottom cold-shoe rail mount anchor for camera cage or tripod bracket attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'broadcast_slate',
      options: ['broadcast_slate', 'studio_silver', 'cinema_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    housingWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasWirelessAntenna: {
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
      label: 'On-Air Broadcast Tally',
      values: { colorway: 'broadcast_slate', accentColor: '', housingWidth: 0.36, hasWirelessAntenna: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Wired Mini Tally',
      values: { colorway: 'studio_silver', accentColor: '', housingWidth: 0.28, hasWirelessAntenna: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Wide Cinema Pro Tally',
      values: { colorway: 'cinema_brass', accentColor: '', housingWidth: 0.48, hasWirelessAntenna: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Live Studio On-Air Glow',
      values: { colorway: 'broadcast_slate', accentColor: '#FF2E4C', housingWidth: 0.38, hasWirelessAntenna: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Preview Green Wide Hood',
      values: { colorway: 'studio_silver', accentColor: '#24E06B', housingWidth: 0.44, hasWirelessAntenna: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cinema_matte_box',
    'wireless_lavalier_receiver',
    'studio_on_air_sign',
    'camera_field_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeCogPoints, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['broadcast_slate', 'studio_silver', 'cinema_brass'], 'broadcast_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const housingWidth = clamp(options.housingWidth, 0.28, 0.48, 0.36);
  const hasWirelessAntenna = options.hasWirelessAntenna !== undefined ? Boolean(options.hasWirelessAntenna) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, housingWidth, hasWirelessAntenna, openAmount, nightMode, scale: scaleVal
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
    broadcast_slate: { body: '#3A414C', rubber: '#262B33', metal: '#9AA6B5', brass: '#D4A24C', led: '#FF2E4C', oledGlow: '#00E5FF' },
    studio_silver:   { body: '#B8C4D0', rubber: '#333A44', metal: '#768292', brass: '#D8AD58', led: '#24E06B', oledGlow: '#00E5FF' },
    cinema_brass:    { body: '#46423E', rubber: '#282522', metal: '#8A847D', brass: '#E0AE4E', led: '#FF9E2C', oledGlow: '#FFCA64' }
  };
  const pal = PALETTES[colorway] || PALETTES.broadcast_slate;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const shoeW = 0.155 * S;
  const shoeH = 0.028 * S;
  const shoeD = 0.155 * S;
  const stemH = 0.095 * S;
  const rStem = 0.024 * S;
  const rWheelOuter = 0.072 * S;
  const rWheelInner = 0.062 * S;
  const knuckleBaseH = 0.032 * S;
  const knuckleBaseY = shoeH + stemH;
  const clevisH = 0.056 * S;
  const tiltPivotY = knuckleBaseY + knuckleBaseH + clevisH * 0.56;
  const bodyW = housingWidth * S;
  const bodyH = 0.215 * S;
  const bodyD = 0.175 * S;
  const bodyCenterLocalY = 0.044 * S + bodyH * 0.5;
  const bezelD = 0.036 * S;
  const bezelRecess = 0.022 * S;
  const lensW = bodyW - 0.048 * S;
  const lensH = bodyH - 0.048 * S;
  const rearBezelW = bodyW * 0.58;
  const rearBezelH = bodyH * 0.52;
  const visorHingeLocalY = bodyCenterLocalY + bodyH * 0.5 + 0.006 * S;
  const visorHingeLocalZ = -bodyD * 0.5 + 0.014 * S;
  const visorLen = bodyD + 0.062 * S;
  const visorThick = 0.018 * S;
  const rAntBase = 0.016 * S;
  const rAntTip = 0.010 * S;
  const antH = 0.225 * S;
  const rDial = 0.024 * S;

  const L = strictLayout({
    S, shoeW, shoeH, shoeD, stemH, rStem, rWheelOuter, rWheelInner,
    knuckleBaseH, knuckleBaseY, clevisH, tiltPivotY,
    bodyW, bodyH, bodyD, bodyCenterLocalY,
    bezelD, bezelRecess, lensW, lensH, rearBezelW, rearBezelH,
    visorHingeLocalY, visorHingeLocalZ, visorLen, visorThick,
    rAntBase, rAntTip, antH, rDial
  });

  const smoothVal = clamp(roleProfile && roleProfile.smoothness, 2.2, 2.65, 2.55);

  const matBody = makeMat('mat_tally_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.24, hdrMetalness: 0.65,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_tally_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_tally_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_tally_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLens = makeMat('mat_tally_lens', 'glass_clear', {
    color: '#F2F7FB', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_tally_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.45,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matRearOled = makeCanvasDecal('mat_tally_rear_oled', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B4257';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF3B5C';
    ctx2d.fillRect(26, 26, 170, 56);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ON AIR', 111, 55, 152);
    ctx2d.fillStyle = '#7CEEFF';
    ctx2d.font = 'bold 58px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CAM 01', 28, 152, 270);
    ctx2d.fillStyle = '#9FB6C8';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('CH 04  2.4G', 28, 212, 260);
    for (let i = 0; i < 4; i++) {
      ctx2d.fillStyle = i < 3 ? '#24E06B' : '#2C3A47';
      ctx2d.fillRect(352 + i * 28, 198 - i * 18, 18, 26 + i * 18);
    }
    ctx2d.strokeStyle = '#9FB6C8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(360, 34, 96, 40);
    ctx2d.fillStyle = '#9FB6C8';
    ctx2d.fillRect(456, 44, 10, 20);
    ctx2d.fillStyle = '#24E06B';
    ctx2d.fillRect(368, 42, 68, 24);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.08,
    emissive: pal.oledGlow, emissiveIntensity: nightMode ? 1.05 : 0.24,
    dayEmissive: pal.oledGlow, dayEmissiveIntensity: 0.24,
    nightEmissive: pal.oledGlow, nightEmissiveIntensity: 1.05
  });

  const matTopBadge = makeCanvasDecal('mat_tally_top_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TALLY PRO-X', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, transparent: false, roughness: 0.36, metalness: 0.20 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.broadcast_slate;
    const nextLed = rHex(applied.accentColor, p.led);
    if (matByName.mat_tally_body) matByName.mat_tally_body.color.set(p.body);
    if (matByName.mat_tally_rubber) matByName.mat_tally_rubber.color.set(p.rubber);
    if (matByName.mat_tally_metal) matByName.mat_tally_metal.color.set(p.metal);
    if (matByName.mat_tally_brass) matByName.mat_tally_brass.color.set(p.brass);
    if (matByName.mat_tally_led) {
      matByName.mat_tally_led.color.set(nextLed);
      setDayEmissive(matByName.mat_tally_led, nextLed, 0.45);
      setNightEmissive(matByName.mat_tally_led, nextLed, 1.65);
    }
    if (matByName.mat_tally_rear_oled) {
      setDayEmissive(matByName.mat_tally_rear_oled, p.oledGlow, 0.24);
      setNightEmissive(matByName.mat_tally_rear_oled, p.oledGlow, 1.05);
    }
  });

  // 1. Cold-Shoe Mount Pedestal & Knurled Lock Wheel
  const shoeFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shoeW, L.shoeH, L.shoeD, 0.008 * S, { segments: 2, smoothness: smoothVal }));
  const shoeFoot = markNamedPart(makeMesh('cold_shoe_foot', shoeFootGeo, matMetal));
  shoeFoot.position.set(0, L.shoeH * 0.5, 0);
  animGroup.add(shoeFoot);
  shoeFootGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, L.shoeD * 0.88, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`shoe_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matRubber);
    rail.position.set(sx * (L.shoeW * 0.5 + 0.003 * S), L.shoeH * 0.54, 0);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.010 * S, lodSeg(10, 6));
  for (const [idx, px] of [[1, -0.028], [2, 0], [3, 0.028]]) {
    const pin = makeMesh(`shoe_contact_pin_${idx}`, pinGeo, matBrass);
    pin.position.set(px * S, L.shoeH + 0.002 * S, L.shoeD * 0.34);
    animGroup.add(pin);
  }
  pinGeo.dispose();

  const stemGeo = makeLatheProfile([
    [0, 0],
    [L.rStem * 1.35, 0],
    [L.rStem * 1.35, 0.014 * S],
    [L.rStem, 0.020 * S],
    [L.rStem, L.stemH - 0.012 * S],
    [L.rStem * 1.25, L.stemH],
    [0, L.stemH]
  ], lodSeg(16, 10));
  const stemMesh = markNamedPart(makeMesh('mount_stem', stemGeo, matMetal));
  stemMesh.position.set(0, L.shoeH - 0.006 * S, 0);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const wheelPts = makeCogPoints(18, L.rWheelOuter, L.rWheelInner, 0.46);
  const wheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wheelPts, 0.026 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }));
  const lockWheel = markNamedPart(makeMesh('shoe_lock_wheel', wheelGeo, matRubber));
  lockWheel.position.set(0, L.shoeH + L.stemH * 0.44, 0);
  animGroup.add(lockWheel);
  wheelGeo.dispose();

  const wheelRingGeo = makeLatheProfile([
    [0, 0], [L.rWheelInner * 0.86, 0], [L.rWheelInner * 0.86, 0.032 * S], [0, 0.032 * S]
  ], lodSeg(16, 10));
  const wheelRing = makeMesh('shoe_lock_collar', wheelRingGeo, matBrass);
  wheelRing.position.set(0, L.shoeH + L.stemH * 0.44 - 0.016 * S, 0);
  animGroup.add(wheelRing);
  wheelRingGeo.dispose();

  const knuckleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.knuckleBaseH, 0.072 * S, 0.008 * S, { segments: 2, smoothness: smoothVal }));
  const knuckleBase = markNamedPart(makeMesh('knuckle_base', knuckleBaseGeo, matMetal));
  knuckleBase.position.set(0, L.knuckleBaseY + L.knuckleBaseH * 0.5, 0);
  animGroup.add(knuckleBase);
  knuckleBaseGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.clevisH, 0.056 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`clevis_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matMetal);
    ear.position.set(sx * 0.030 * S, L.knuckleBaseY + L.knuckleBaseH + L.clevisH * 0.44, 0);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const axleGeo = makeLatheProfile([
    [0, -0.048 * S], [0.013 * S, -0.048 * S], [0.013 * S, 0.048 * S], [0, 0.048 * S]
  ], lodSeg(12, 8));
  const axlePin = makeMesh('tilt_axle_pin', axleGeo, matBrass);
  axlePin.rotation.z = -Math.PI * 0.5;
  axlePin.position.set(0, L.tiltPivotY, 0);
  animGroup.add(axlePin);
  axleGeo.dispose();

  const knobGeo = makeBeveledExtrude(makeCogPoints(12, 0.026 * S, 0.021 * S, 0.45), 0.022 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 });
  const tiltKnob = markNamedPart(makeMesh('tilt_tension_knob', knobGeo, matRubber));
  tiltKnob.position.set(-0.052 * S, L.tiltPivotY, 0);
  animGroup.add(tiltKnob);
  knobGeo.dispose();

  // 2. Articulated Tilt Head & Broadcast Tally Housing
  const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', animGroup, [0, L.tiltPivotY, 0], {
    role: 'tilt_head',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] }
  }));

  const tongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.068 * S, 0.050 * S, 0.007 * S, 1, 2.5));
  const knuckleTongue = makeMesh('knuckle_tongue', tongueGeo, matMetal);
  knuckleTongue.position.set(0, 0.020 * S, 0);
  headTiltPivot.add(knuckleTongue);
  tongueGeo.dispose();

  const housingGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.024 * S, {
    segments: 3, smoothness: smoothVal, taper: 0.96
  });
  const tallyHousing = markNamedPart(makeMesh('tally_housing', housingGeo, matBody));
  tallyHousing.position.set(0, L.bodyCenterLocalY, 0);
  headTiltPivot.add(tallyHousing);
  housingGeo.dispose();

  const bumperGeo = makeRoundedBox(0.026 * S, L.bodyH * 0.88, L.bodyD * 0.90, 0.010 * S, { segments: 2, smoothness: 2.4 });
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`housing_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
    bumper.position.set(sx * (L.bodyW * 0.5 - 0.002 * S), L.bodyCenterLocalY, 0);
    headTiltPivot.add(bumper);
  }
  bumperGeo.dispose();

  // Front Optical Tally Bay (+Z)
  const frontHostZ = L.bodyD * 0.5;
  const frontBezelZ = frontHostZ + 0.006 * S + L.bezelRecess - L.bezelD * 0.5;
  const frontBezelGeo = makeRecessedPanel(L.lensW, L.lensH, L.bezelD, 0.018 * S, L.bezelRecess, 0.007 * S, { upAxis: '+z' });
  const frontBezel = markNamedPart(makeMesh('front_optical_bezel', frontBezelGeo, matRubber));
  frontBezel.position.set(0, L.bodyCenterLocalY, frontBezelZ);
  headTiltPivot.add(frontBezel);
  frontBezelGeo.dispose();

  const recessBackZ = frontHostZ + 0.006 * S;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headTiltPivot, [0, L.bodyCenterLocalY, recessBackZ + 0.008 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-15, 15] }
  }));

  const ledMainGeo = makeRoundedBox(L.lensW - 0.052 * S, L.lensH - 0.052 * S, 0.014 * S, 0.005 * S, { segments: 2, smoothness: 2.5 });
  const ledCoreMesh = markNamedPart(makeMesh('tally_led_core', ledMainGeo, matLed, false));
  corePivot.add(ledCoreMesh);
  ledMainGeo.dispose();

  const dividerGeo = makeRoundedBox(0.008 * S, L.lensH - 0.044 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const divBar = makeMesh(`diffuser_rib_${sx > 0 ? 'l' : 'r'}`, dividerGeo, matRubber, false);
    divBar.position.set(sx * (L.lensW * 0.16), 0, 0.008 * S);
    corePivot.add(divBar);
  }
  dividerGeo.dispose();

  const lensGeo = makeRoundedBox(L.lensW - 0.032 * S, L.lensH - 0.032 * S, 0.008 * S, 0.003 * S, { segments: 2, smoothness: 2.5 });
  const frontLens = markNamedPart(makeMesh('front_diffuser_lens', lensGeo, matLens, false));
  frontLens.position.set(0, L.bodyCenterLocalY, frontBezelZ + L.bezelD * 0.5 - 0.006 * S);
  headTiltPivot.add(frontLens);
  lensGeo.dispose();

  // Rear Operator Panel (-Z)
  const rearHostZ = -L.bodyD * 0.5;
  const rearFrameD = 0.022 * S;
  const rearFrameRecess = 0.012 * S;
  const rearFrameZ = rearHostZ - 0.006 * S - rearFrameRecess + rearFrameD * 0.5;
  const rearBezelGeo = makeRecessedPanel(L.rearBezelW, L.rearBezelH, rearFrameD, 0.012 * S, rearFrameRecess, 0.005 * S, { upAxis: '-z' });
  const rearBezel = markNamedPart(makeMesh('rear_oled_bezel', rearBezelGeo, matRubber));
  rearBezel.position.set(-L.bodyW * 0.11, L.bodyCenterLocalY - 0.016 * S, rearFrameZ);
  headTiltPivot.add(rearBezel);
  rearBezelGeo.dispose();

  const oledPlateGeo = makeRoundedBox(L.rearBezelW - 0.026 * S, L.rearBezelH - 0.026 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const oledPlate = makeMesh('rear_oled_plate', oledPlateGeo, matRubber, false);
  oledPlate.position.set(-L.bodyW * 0.11, L.bodyCenterLocalY - 0.016 * S, rearHostZ - 0.011 * S);
  headTiltPivot.add(oledPlate);
  oledPlateGeo.dispose();

  mountSurfaceDecal('rear_oled_screen', oledPlate, matRearOled, [L.rearBezelW - 0.030 * S, L.rearBezelH - 0.030 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: headTiltPivot
  });

  const rearLedGeo = makeRoundedBox(L.bodyW * 0.64, 0.022 * S, 0.014 * S, 0.005 * S, 1, 2.5);
  const rearLedBar = markNamedPart(makeMesh('rear_operator_tally', rearLedGeo, matLed, false));
  rearLedBar.position.set(0, L.bodyCenterLocalY + L.bodyH * 0.30, rearHostZ - 0.005 * S);
  headTiltPivot.add(rearLedBar);
  rearLedGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.016 * S], [L.rDial * 0.82, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(14, 8));
  const chDial = markNamedPart(makeMesh('rear_channel_dial', dialGeo, matMetal));
  chDial.rotation.x = -Math.PI * 0.5;
  chDial.position.set(L.bodyW * 0.31, L.bodyCenterLocalY + 0.006 * S, rearHostZ - 0.004 * S);
  headTiltPivot.add(chDial);
  dialGeo.dispose();

  const btnGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (const [bi, bx] of [[1, L.bodyW * 0.25], [2, L.bodyW * 0.36]]) {
    const btn = makeMesh(`rear_tactile_btn_${bi}`, btnGeo, matBrass);
    btn.position.set(bx, L.bodyCenterLocalY - 0.044 * S, rearHostZ - 0.005 * S);
    headTiltPivot.add(btn);
  }
  btnGeo.dispose();

  // Top Technical Badge & Corner Hex Screws
  mountSurfaceDecal('top_spec_badge', tallyHousing, matTopBadge, [L.bodyW * 0.54, 0.044 * S], {
    face: '+y',
    offsetUV: [0, 0.010 * S],
    surfaceOffset: 0.0045 * S,
    parent: headTiltPivot
  });

  const screwGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const screw = makeMesh(`top_screw_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matMetal);
      screw.position.set(sx * (L.bodyW * 0.38), L.bodyCenterLocalY + L.bodyH * 0.5 + 0.002 * S, sz * (L.bodyD * 0.34));
      headTiltPivot.add(screw);
    }
  }
  screwGeo.dispose();

  // Left Side (+X): Sync Jack & USB-C Port Bezel
  const portBezelGeo = makeRoundedBox(0.014 * S, 0.072 * S, 0.046 * S, 0.004 * S, 1, 2.5);
  const portBezel = makeMesh('side_io_bezel', portBezelGeo, matMetal);
  portBezel.position.set(L.bodyW * 0.5 + 0.011 * S, L.bodyCenterLocalY - 0.012 * S, 0);
  headTiltPivot.add(portBezel);
  portBezelGeo.dispose();

  const jackGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.018 * S], [0.009 * S, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(12, 8));
  const syncJack = makeMesh('sync_jack_collar', jackGeo, matBrass);
  syncJack.rotation.z = -Math.PI * 0.5;
  syncJack.position.set(L.bodyW * 0.5 + 0.014 * S, L.bodyCenterLocalY + 0.008 * S, 0);
  headTiltPivot.add(syncJack);
  jackGeo.dispose();

  // Right Side (-X): Conditional Wireless RF Antenna & SMA Module
  if (hasWirelessAntenna) {
    const antGroup = makeGroup('wireless_antenna_module');
    const smaBaseX = -(L.bodyW * 0.5 + 0.012 * S);

    const smaBulkGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.020 * S, 0.022 * S], [0.014 * S, 0.026 * S], [0, 0.026 * S]
    ], lodSeg(10, 6));
    const smaNut = markNamedPart(makeMesh('antenna_sma_bulkhead', smaBulkGeo, matBrass));
    smaNut.rotation.z = Math.PI * 0.5;
    smaNut.position.set(smaBaseX + 0.006 * S, L.bodyCenterLocalY + 0.018 * S, -0.012 * S);
    antGroup.add(smaNut);
    smaBulkGeo.dispose();

    const elbowGeo = makeRoundedBox(0.032 * S, 0.034 * S, 0.030 * S, 0.008 * S, 1, 2.4);
    const antElbow = makeMesh('antenna_elbow', elbowGeo, matRubber);
    antElbow.position.set(smaBaseX - 0.026 * S, L.bodyCenterLocalY + 0.024 * S, -0.012 * S);
    antGroup.add(antElbow);
    elbowGeo.dispose();

    const mastGeo = makeLatheProfile([
      [0, 0],
      [L.rAntBase, 0],
      [L.rAntBase * 0.92, L.antH * 0.22],
      [L.rAntBase * 0.78, L.antH * 0.65],
      [L.rAntTip, L.antH * 0.94],
      [L.rAntTip * 0.65, L.antH],
      [0, L.antH]
    ], lodSeg(14, 8));
    const antMast = markNamedPart(makeMesh('wireless_rf_antenna', mastGeo, matRubber));
    antMast.position.set(smaBaseX - 0.028 * S, L.bodyCenterLocalY + 0.036 * S, -0.012 * S);
    antGroup.add(antMast);
    mastGeo.dispose();

    const rfRingGeo = makeLatheProfile([
      [0, 0], [L.rAntBase * 1.12, 0], [L.rAntBase * 1.12, 0.012 * S], [0, 0.012 * S]
    ], lodSeg(12, 8));
    const rfRing = makeMesh('antenna_status_ring', rfRingGeo, matLed, false);
    rfRing.position.set(smaBaseX - 0.028 * S, L.bodyCenterLocalY + 0.050 * S, -0.012 * S);
    antGroup.add(rfRing);
    rfRingGeo.dispose();

    headTiltPivot.add(antGroup);
  }

  // 3. Hinged Glare Visor Hood (lid_pivot at upper-rear rim Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', headTiltPivot, [0, L.visorHingeLocalY, L.visorHingeLocalZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.022 * S], [0.012 * S, -0.022 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(10, 6));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`visor_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = -Math.PI * 0.5;
    knuckle.position.set(sx * L.bodyW * 0.30, 0, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const visorTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.024 * S, L.visorThick, L.visorLen, 0.007 * S, {
    segments: 2, smoothness: smoothVal
  }));
  const visorTop = markNamedPart(makeMesh('glare_visor_hood', visorTopGeo, matBody));
  visorTop.position.set(0, L.visorThick * 0.5 + 0.004 * S, L.visorLen * 0.5 - 0.008 * S);
  lidOffset.add(visorTop);
  visorTopGeo.dispose();

  const visorLipGeo = makeRoundedBox(L.bodyW + 0.012 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  const visorLip = makeMesh('visor_front_lip', visorLipGeo, matRubber);
  visorLip.position.set(0, 0.002 * S, L.visorLen - 0.018 * S);
  lidOffset.add(visorLip);
  visorLipGeo.dispose();

  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.010 * S, 0.012 * S],
    [L.visorLen - 0.012 * S, 0.012 * S],
    [L.visorLen - 0.024 * S, -0.068 * S],
    [L.bodyD * 0.52, -0.048 * S],
    [0.010 * S, -0.016 * S]
  ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const wing = makeMesh(`visor_side_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matRubber);
    wing.position.set(sx * (L.bodyW * 0.5 + 0.012 * S), 0.006 * S, -0.006 * S);
    lidOffset.add(wing);
  }
  wingGeo.dispose();

  // 4. Standard Sockets & Analytical Colliders
  addSocket('top_stack', lidOffset, [0, L.visorThick + 0.006 * S, L.visorLen * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', corePivot, [0, 0, 0.018 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider([shoeFoot, lockWheel, knuckleBase], {
    name: 'col_shoe_mount',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([tallyHousing, frontBezel, visorTop], {
    name: 'col_tally_body',
    type: 'box',
    parentNode: headTiltPivot,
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