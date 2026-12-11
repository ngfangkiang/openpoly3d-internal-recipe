// Asset: modern_flat_mop | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'modern_flat_mop',
  name: 'Modern Flat Mop',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cleaning_tool', 'swivel_head', 'spray_trigger', 'customizable_colorway'],
  sceneTags: ['mop', 'flat_mop', 'cleaning', 'household', 'interior', 'appliance', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    grip_main: 'Upper ergonomic handle grip anchor for character tool equipping',
    top_hang_hook: 'Top hanging eyelet loop for wall hook storage',
    top_stack: 'Base plate top deck anchor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_mint',
      options: ['nordic_mint', 'studio_coral', 'minimal_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    headWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.52,
      step: 0.02
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.34,
      min: 1.18,
      max: 1.48,
      step: 0.05
    },
    hasSprayTank: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic Mint Spray Mop',
      values: { colorway: 'nordic_mint', accentColor: '', headWidth: 0.42, poleHeight: 1.34, hasSprayTank: true, tiltAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Dry Flat Mop',
      values: { colorway: 'minimal_slate', accentColor: '', headWidth: 0.34, poleHeight: 1.18, hasSprayTank: false, tiltAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Pro Spray Mop',
      values: { colorway: 'studio_coral', accentColor: '', headWidth: 0.52, poleHeight: 1.48, hasSprayTank: true, tiltAmount: 0.4, nightMode: false }
    },
    night_or_state: {
      label: 'LED Mist Night Mode',
      values: { colorway: 'minimal_slate', accentColor: '#00E5FF', headWidth: 0.44, poleHeight: 1.38, hasSprayTank: true, tiltAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Sweeper',
      values: { colorway: 'studio_coral', accentColor: '#FF9E2C', headWidth: 0.50, poleHeight: 1.28, hasSprayTank: false, tiltAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'spin_mop_bucket',
    'cordless_stick_vacuum',
    'standing_broom_dustpan',
    'utility_cleaning_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_mint', 'studio_coral', 'minimal_slate'], 'nordic_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const headWidth = clamp(options.headWidth, 0.34, 0.52, 0.42);
  const poleHeight = clamp(options.poleHeight, 1.18, 1.48, 1.34);
  const hasSprayTank = options.hasSprayTank !== undefined ? Boolean(options.hasSprayTank) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, headWidth, poleHeight, hasSprayTank, tiltAmount, nightMode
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
    nordic_mint:   { shell: '#F4F3EE', accent: '#48B89F', pad: '#DCEBE6', grip: '#353C46', metal: '#C6D0DA', water: '#7ADAF5', led: '#00E5FF' },
    studio_coral:  { shell: '#FAF5EF', accent: '#E46458', pad: '#F0DFD8', grip: '#3A3538', metal: '#CFD5DC', water: '#82D9F0', led: '#FF9E2C' },
    minimal_slate: { shell: '#E7EBF0', accent: '#4A5768', pad: '#CFD6DF', grip: '#252A32', metal: '#B8C4D0', water: '#6FD0F2', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_mint;
  const ledHex = resolveHex(accentColor, pal.led);

  const padH = 0.024;
  const plateH = 0.022;
  const plateW = headWidth;
  const plateD = 0.132;
  const padW = plateW + 0.024;
  const padD = plateD + 0.022;
  const shroudH = 0.026;
  const hingeY = padH + plateH + shroudH + 0.014;
  const poleLen = poleHeight - hingeY;
  const rPoleLower = 0.0145;
  const rPoleUpper = 0.0125;
  const leverY = poleLen - 0.145;

  const L = strictLayout({
    padH, plateH, plateW, plateD, padW, padD, shroudH,
    hingeY, poleLen, rPoleLower, rPoleUpper, leverY,
    smooth: clamp(roleProfile.smoothness, 2.25, 2.65, 2.45)
  });

  const matShell = makeMat('mat_mop_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.38, metalness: 0.04
  });
  const matAccent = makeMat('mat_mop_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.44, metalness: 0.04
  });
  const matPad = makeMat('mat_mop_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGrip = makeMat('mat_mop_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_mop_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBottle = makeMat('mat_mop_bottle', 'glass_clear', {
    color: '#E8F7FC', roughness: 0.12, metalness: 0.08,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false, renderOrder: 2
  });
  const matWater = makeMat('mat_mop_water', 'primary_surface', {
    color: pal.water, roughness: 0.10, metalness: 0.12, renderOrder: 1
  });
  const matLed = makeMat('mat_mop_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_mint;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_mop_shell) matByName.mat_mop_shell.color.set(p.shell);
    if (matByName.mat_mop_accent) matByName.mat_mop_accent.color.set(p.accent);
    if (matByName.mat_mop_pad) matByName.mat_mop_pad.color.set(p.pad);
    if (matByName.mat_mop_grip) matByName.mat_mop_grip.color.set(p.grip);
    if (matByName.mat_mop_metal) matByName.mat_mop_metal.color.set(p.metal);
    if (matByName.mat_mop_water) matByName.mat_mop_water.color.set(p.water);
    if (matByName.mat_mop_led) {
      matByName.mat_mop_led.color.set(gHex);
      setDayEmissive(matByName.mat_mop_led, gHex, 0.22);
      setNightEmissive(matByName.mat_mop_led, gHex, 1.55);
    }
  });

  // ---- 1. Microfiber Pad Base & Scrubbing Strips ----
  const padGeo = makeRoundedBox(L.padW, L.padH, L.padD, 0.011, 2, 2.25);
  const padMesh = markNamedPart(makeMesh('mop_microfiber_pad', padGeo, matPad));
  padMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const scrubGeo = makeRoundedBox(L.padW - 0.028, 0.007, 0.016, 0.003, 1, 2.4);
  for (const [idx, sz] of [[1, -0.042], [2, 0.042]]) {
    const strip = makeMesh(`mop_pad_scrub_band_${idx}`, scrubGeo, matAccent);
    strip.position.set(0, L.padH - 0.002, sz);
    animGroup.add(strip);
  }
  scrubGeo.dispose();

  // ---- 2. Main Base Plate, Rubber Bumpers & Top Shroud ----
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.010, 2, L.smooth, 0.94));
  const plateMesh = markNamedPart(makeMesh('mop_base_plate', plateGeo, matShell));
  plateMesh.position.set(0, L.padH + L.plateH * 0.5 - 0.004, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const plateTopY = L.padH + L.plateH - 0.004;

  const sideBumperGeo = makeRoundedBox(0.016, L.plateH * 0.78, L.plateD - 0.022, 0.006, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const bumper = makeMesh(`mop_bumper_${sgn > 0 ? 'l' : 'r'}`, sideBumperGeo, matGrip);
    bumper.position.set(sgn * (L.plateW * 0.5 + 0.002), plateTopY - L.plateH * 0.45, 0);
    animGroup.add(bumper);
  }
  sideBumperGeo.dispose();

  const shroudW = L.plateW * 0.62;
  const shroudD = L.plateD * 0.72;
  const shroudGeo = makeRecessedPanel(shroudW, L.shroudH, shroudD, 0.018, 0.009, 0.006, { upAxis: '+y' });
  const shroudMesh = markNamedPart(makeMesh('mop_top_shroud', shroudGeo, matAccent));
  shroudMesh.position.set(0, plateTopY + L.shroudH * 0.5 - 0.003, 0);
  animGroup.add(shroudMesh);
  shroudGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.012, 0.022, 0.004, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const clip = makeMesh(`mop_pad_clip_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clipGeo, matGrip);
      clip.position.set(sx * (L.plateW * 0.39), plateTopY + 0.003, sz * (L.plateD * 0.32));
      animGroup.add(clip);
    }
  }
  clipGeo.dispose();

  const pedalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.014, 0.026, 0.005, 1, 2.5));
  const pedalMesh = markNamedPart(makeMesh('mop_rear_release_pedal', pedalGeo, matGrip));
  pedalMesh.position.set(0, plateTopY + 0.006, -L.plateD * 0.44);
  animGroup.add(pedalMesh);
  pedalGeo.dispose();

  // Front atomizer nozzle + localized LED strip
  const nozzlePodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.022, 0.032, 0.007, 2, 2.5));
  const nozzlePod = markNamedPart(makeMesh('mop_nozzle_housing', nozzlePodGeo, matShell));
  nozzlePod.position.set(0, plateTopY + 0.010, L.plateD * 0.42);
  animGroup.add(nozzlePod);
  nozzlePodGeo.dispose();

  const nozzleTipGeo = makeLatheProfile([
    [0, 0], [0.0085, 0], [0.0085, 0.008], [0.0055, 0.014], [0, 0.014]
  ], 10);
  const nozzleTip = makeMesh('mop_nozzle_tip', nozzleTipGeo, matMetal);
  nozzleTip.rotation.x = Math.PI * 0.5;
  nozzleTip.position.set(0, plateTopY + 0.010, L.plateD * 0.42 + 0.012);
  animGroup.add(nozzleTip);
  nozzleTipGeo.dispose();

  const ledGeo = makeRoundedBox(0.038, 0.005, 0.008, 0.002, 1, 2.6);
  const ledStrip = markNamedPart(makeMesh('mop_status_led', ledGeo, matLed, false));
  ledStrip.position.set(0, plateTopY + 0.021, L.plateD * 0.42);
  animGroup.add(ledStrip);
  ledGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_mop_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#263038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#68D8C2';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F4F6F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PUREFLOW', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.15 });
  mountSurfaceDecal('mop_deck_badge_l', plateMesh, matBrandDecal, [0.088, 0.032], {
    face: '+y',
    offsetUV: [-L.plateW * 0.39, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // ---- 3. Clevis Base Saddle & Swivel Yoke Pivot (Zeroed Rest Pose) ----
  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.018, 0.056, 0.006, 2, 2.5));
  const saddleMesh = markNamedPart(makeMesh('mop_yoke_saddle', saddleGeo, matGrip));
  saddleMesh.position.set(0, plateTopY + L.shroudH - 0.002, 0);
  animGroup.add(saddleMesh);
  saddleGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018, -0.010], [0.018, -0.010], [0.014, 0.024], [0, 0.030], [-0.014, 0.024]],
    0.011, 0.003, { axis: 'x', cornerRadius: 0.004, bevelSegments: 1 }
  ));
  for (const sgn of [-1, 1]) {
    const ear = makeMesh(`mop_clevis_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matMetal);
    ear.position.set(sgn * 0.022, L.hingeY - 0.014, 0);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const pinGeo = makeLatheProfile([
    [0, -0.032], [0.0085, -0.032], [0.0085, -0.026], [0.0065, -0.026],
    [0.0065, 0.026], [0.0085, 0.026], [0.0085, 0.032], [0, 0.032]
  ], 10);
  const pinMesh = makeMesh('mop_hinge_pin', pinGeo, matMetal);
  pinMesh.rotation.z = -Math.PI * 0.5;
  pinMesh.position.set(0, L.hingeY, 0);
  animGroup.add(pinMesh);
  pinGeo.dispose();

  const swivelPivot = markNamedPart(mountPivotAtLocal('swivel_yoke_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'swivel_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 15] },
    defaultOpenRatio: tiltAmount
  }));
  const swivelOffset = makeOffsetGroup(swivelPivot, 'swivel_offset', {
    rot: [-tiltAmount * 0.72, 0, 0]
  });

  // ---- 4. Articulated Pole Assembly inside swivelOffset ----
  const yokeNeckGeo = makeLatheProfile([
    [0, -0.012], [0.015, -0.012], [0.020, 0.012], [0.021, 0.048], [0.017, 0.088], [0, 0.088]
  ], 12);
  const yokeNeck = markNamedPart(makeMesh('mop_yoke_neck', yokeNeckGeo, matShell));
  swivelOffset.add(yokeNeck);
  yokeNeckGeo.dispose();

  const splitY = L.poleLen * 0.48;
  const lowerShaftGeo = makeLatheProfile([
    [0, 0.070], [L.rPoleLower, 0.070], [L.rPoleLower, splitY], [0, splitY]
  ], 14);
  const lowerShaft = markNamedPart(makeMesh('mop_pole_lower', lowerShaftGeo, matMetal));
  swivelOffset.add(lowerShaft);
  lowerShaftGeo.dispose();

  const lockCollarGeo = makeLatheProfile([
    [0, splitY - 0.030], [L.rPoleLower + 0.003, splitY - 0.030],
    [L.rPoleLower + 0.007, splitY - 0.016], [L.rPoleLower + 0.007, splitY + 0.016],
    [L.rPoleUpper + 0.004, splitY + 0.030], [0, splitY + 0.030]
  ], 14);
  const lockCollar = markNamedPart(makeMesh('mop_telescopic_collar', lockCollarGeo, matAccent));
  swivelOffset.add(lockCollar);
  lockCollarGeo.dispose();

  const upperShaftTopY = L.poleLen - 0.16;
  const upperShaftGeo = makeLatheProfile([
    [0, splitY + 0.018], [L.rPoleUpper, splitY + 0.018], [L.rPoleUpper, upperShaftTopY], [0, upperShaftTopY]
  ], 14);
  const upperShaft = markNamedPart(makeMesh('mop_pole_upper', upperShaftGeo, matMetal));
  swivelOffset.add(upperShaft);
  upperShaftGeo.dispose();

  const midGripY0 = splitY + 0.08;
  const midGripY1 = midGripY0 + 0.19;
  const midGripGeo = makeLatheProfile([
    [0, midGripY0], [L.rPoleUpper + 0.002, midGripY0], [L.rPoleUpper + 0.006, midGripY0 + 0.015],
    [L.rPoleUpper + 0.006, midGripY1 - 0.015], [L.rPoleUpper + 0.002, midGripY1], [0, midGripY1]
  ], 14);
  const midGrip = markNamedPart(makeMesh('mop_mid_foam_grip', midGripGeo, matGrip));
  swivelOffset.add(midGrip);
  midGripGeo.dispose();

  // ---- 5. Optional Translucent Spray Reservoir & Dock ----
  if (hasSprayTank) {
    const dockY = 0.155;
    const tankZ = L.rPoleLower + 0.044;
    const dockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.062, 0.086, 0.010, 2, 2.5));
    const dockMesh = markNamedPart(makeMesh('mop_tank_dock', dockGeo, matShell));
    dockMesh.position.set(0, dockY, tankZ * 0.52);
    swivelOffset.add(dockMesh);
    dockGeo.dispose();

    const clampBandGeo = makeRoundedBox(0.042, 0.022, 0.056, 0.007, 1, 2.5);
    const clampBand = makeMesh('mop_tank_upper_clamp', clampBandGeo, matAccent);
    clampBand.position.set(0, dockY + 0.185, tankZ * 0.48);
    swivelOffset.add(clampBand);
    clampBandGeo.dispose();

    const bottleGeo = makeLatheProfile([
      [0, 0], [0.022, 0], [0.036, 0.016], [0.039, 0.045], [0.038, 0.185],
      [0.033, 0.225], [0.018, 0.245], [0, 0.245]
    ], 16, [0.92, 1.0, 1.08]);
    const bottleMesh = markNamedPart(makeMesh('mop_water_tank', bottleGeo, matBottle, false));
    bottleMesh.position.set(0, dockY + 0.022, tankZ);
    swivelOffset.add(bottleMesh);
    bottleGeo.dispose();

    const waterGeo = makeLatheProfile([
      [0, 0], [0.018, 0], [0.030, 0.012], [0.032, 0.040], [0.031, 0.165], [0, 0.165]
    ], 14, [0.90, 1.0, 1.04]);
    const waterMesh = makeMesh('mop_water_fill', waterGeo, matWater, false);
    waterMesh.position.set(0, dockY + 0.028, tankZ);
    swivelOffset.add(waterMesh);
    waterGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [0.021, 0], [0.021, 0.022], [0.017, 0.026], [0, 0.026]
    ], 12);
    const capMesh = markNamedPart(makeMesh('mop_tank_cap', capGeo, matAccent));
    capMesh.position.set(0, dockY + 0.264, tankZ);
    swivelOffset.add(capMesh);
    capGeo.dispose();

    makeStrutBetween(
      'mop_spray_feed_tube',
      [0, dockY - 0.022, tankZ * 0.65],
      [0, 0.012, 0.018],
      0.0045,
      matGrip,
      { parent: swivelOffset, embed: 0.010, radialSeg: 8 }
    );
  }

  // ---- 6. Ergonomic Contoured Handle & Mandatory lever_pivot ----
  const handlePts = [
    [0, upperShaftTopY - 0.012, 0],
    [0, upperShaftTopY + 0.055, -0.008],
    [0, upperShaftTopY + 0.125, -0.020],
    [0, L.poleLen, -0.010]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.016, 0.019, 0.020, 0.017], 14, 12);
  const handleMesh = markNamedPart(makeMesh('mop_handle_grip', handleGeo, matShell));
  swivelOffset.add(handleMesh);
  handleGeo.dispose();

  const gripInlayGeo = makeRoundedBox(0.036, 0.115, 0.018, 0.008, 2, 2.4);
  const gripInlay = makeMesh('mop_handle_rubber_pad', gripInlayGeo, matGrip);
  gripInlay.position.set(0, upperShaftTopY + 0.095, -0.026);
  swivelOffset.add(gripInlay);
  gripInlayGeo.dispose();

  const pommelGeo = makeLatheProfile([
    [0, 0], [0.019, 0], [0.021, 0.016], [0.016, 0.028], [0, 0.030]
  ], 12);
  const pommelMesh = makeMesh('mop_handle_pommel', pommelGeo, matAccent);
  pommelMesh.position.set(0, L.poleLen - 0.008, -0.010);
  swivelOffset.add(pommelMesh);
  pommelGeo.dispose();

  const hangLoop = markNamedPart(makeMesh(
    'mop_hang_eyelet',
    new THREE.TorusGeometry(0.018, 0.0045, 8, 16),
    matGrip
  ));
  hangLoop.position.set(0, L.poleLen + 0.028, -0.010);
  swivelOffset.add(hangLoop);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', swivelOffset, [0, L.leverY, 0.012], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 0] },
    defaultOpenRatio: tiltAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', {
    rot: [-tiltAmount * 0.34, 0, 0]
  });

  const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.006], [0.034, 0.002], [0.042, -0.026], [0.036, -0.088], [0.022, -0.094], [0.024, -0.024], [0, -0.012]],
    0.015, 0.003, { axis: 'x', cornerRadius: 0.004, bevelSegments: 1 }
  ));
  const triggerMesh = markNamedPart(makeMesh('mop_spray_trigger', triggerGeo, matAccent));
  leverOffset.add(triggerMesh);
  triggerGeo.dispose();

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('grip_main', swivelOffset, [0, L.poleLen - 0.085, -0.012], [0, 0, 0], {
    provides: 'tool',
    accepts: ['prop_small']
  });
  addSocket('top_hang_hook', swivelOffset, [0, L.poleLen + 0.034, -0.010], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, plateTopY + L.shroudH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plateMesh, {
    name: 'col_mop_head',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(swivelOffset, {
    name: 'col_mop_pole',
    type: 'capsule',
    parentNode: swivelOffset,
    axis: 'y',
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