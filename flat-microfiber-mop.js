// Asset: flat_microfiber_mop | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized flat microfiber spray mop with 360-deg swivel yoke, telescoping pole, & UV-C lip LED.
// Rig: hinge_mechanism (swivel_yaw_pivot -> pole_pivot -> pole_slide_pivot + optional trigger_pivot).

export const meta = {
  id: 'flat_microfiber_mop',
  name: 'Flat Microfiber Mop',
  pack: 'interior',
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
  affordances: ['placeable_floor', 'swivel_hinge', 'telescoping_handle', 'customizable_colorway'],
  sceneTags: ['interior', 'cleaning', 'mop', 'microfiber', 'household', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Upper ergonomic handle grip for character hand attachment',
    slot_1: 'Lower pole cradle mount for cleaning solution bottle or accessory clip',
    top_stack: 'Flat mop head deck anchor for small accessories or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_clean',
      options: ['mint_clean', 'coral_home', 'pro_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    headWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.56,
      step: 0.02
    },
    hasSprayBottle: {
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
      label: 'Mint Clean Spray Mop',
      values: { colorway: 'mint_clean', accentColor: '', headWidth: 0.44, hasSprayBottle: true, tiltAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dry Flat Mop',
      values: { colorway: 'coral_home', accentColor: '', headWidth: 0.36, hasSprayBottle: false, tiltAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Commercial Wide Spray Mop',
      values: { colorway: 'pro_slate', accentColor: '', headWidth: 0.56, hasSprayBottle: true, tiltAmount: 0.3, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'UV-C Sanitizer Night Mop',
      values: { colorway: 'pro_slate', accentColor: '#00E5FF', headWidth: 0.46, hasSprayBottle: true, tiltAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Classic Swivel Mop',
      values: { colorway: 'coral_home', accentColor: '#FF9E2C', headWidth: 0.50, hasSprayBottle: false, tiltAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'collapsible_mop_bucket',
    'microfiber_refill_pack',
    'long_handle_broom_dustpan',
    'wall_mounted_mop_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_clean', 'coral_home', 'pro_slate'], 'mint_clean');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const headWidth = clamp(options.headWidth, 0.36, 0.56, 0.44);
  const hasSprayBottle = options.hasSprayBottle !== undefined ? Boolean(options.hasSprayBottle) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, headWidth, hasSprayBottle, tiltAmount, nightMode, scale: S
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
    mint_clean: {
      body: '#F2EFE9',
      accent: '#38B2AC',
      pad: '#7AD7D2',
      padStripe: '#EBF7F6',
      rubber: '#343C47',
      metal: '#C2CDD8',
      liquid: '#5CE1E6',
      led: '#00E5FF'
    },
    coral_home: {
      body: '#F5EFE6',
      accent: '#D9534F',
      pad: '#E8DFD1',
      padStripe: '#F4A69E',
      rubber: '#3C404A',
      metal: '#CFC2AC',
      liquid: '#FFB26B',
      led: '#FF9E2C'
    },
    pro_slate: {
      body: '#3C4452',
      accent: '#2F6FD6',
      pad: '#8FA8C2',
      padStripe: '#D6E2EE',
      rubber: '#252A33',
      metal: '#AEB9C6',
      liquid: '#4DA6FF',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_clean;
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = roleProfile ? roleProfile.smoothness : 2.45;

  const headW = headWidth * S;
  const headD = 0.145 * S;
  const padH = 0.028 * S;
  const plateW = headW - 0.036 * S;
  const plateD = headD - 0.020 * S;
  const plateH = 0.022 * S;
  const plateY = padH + plateH * 0.5 - 0.004 * S;
  const swivelY = padH + plateH - 0.004 * S;
  const hingeLocalY = 0.036 * S;
  const lowerPoleH = 0.62 * S;
  const upperPoleH = 0.56 * S;
  const slideStroke = 0.14 * S;
  const rPoleLower = 0.0155 * S;
  const rPoleUpper = 0.0135 * S;
  const rCollar = 0.023 * S;
  const rGrip = 0.020 * S;
  const L = strictLayout({
    S, headW, headD, padH, plateW, plateD, plateH, plateY,
    swivelY, hingeLocalY, lowerPoleH, upperPoleH, slideStroke,
    rPoleLower, rPoleUpper, rCollar, rGrip
  });

  const matBody = makeMat('mat_mop_body', 'primary_surface', { color: pal.body, roughness: 0.42, metalness: 0.04 });
  const matAccent = makeMat('mat_mop_accent', 'secondary_trim', { color: pal.accent, roughness: 0.36, metalness: 0.05 });
  const matPad = makeMat('mat_mop_pad', 'cloth_accent', { color: pal.pad, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold' });
  const matPadStripe = makeMat('mat_mop_pad_stripe', 'cloth_accent', { color: pal.padStripe, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
  const matRubber = makeMat('mat_mop_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber' });
  const matMetal = makeMat('mat_mop_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
  const matGlass = makeMat('mat_mop_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.12, metalness: 0.06,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matLiquid = makeMat('mat_mop_liquid', 'primary_surface', { color: pal.liquid, roughness: 0.14, metalness: 0.08 });
  const matLed = makeMat('mat_mop_led', 'emissive_core', {
    color: ledHex, roughness: 0.10, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_clean;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_mop_body) matByName.mat_mop_body.color.set(p.body);
    if (matByName.mat_mop_accent) matByName.mat_mop_accent.color.set(p.accent);
    if (matByName.mat_mop_pad) matByName.mat_mop_pad.color.set(p.pad);
    if (matByName.mat_mop_pad_stripe) matByName.mat_mop_pad_stripe.color.set(p.padStripe);
    if (matByName.mat_mop_rubber) matByName.mat_mop_rubber.color.set(p.rubber);
    if (matByName.mat_mop_metal) matByName.mat_mop_metal.color.set(p.metal);
    if (matByName.mat_mop_liquid) matByName.mat_mop_liquid.color.set(p.liquid);
    if (matByName.mat_mop_led) {
      matByName.mat_mop_led.color.set(lHex);
      setDayEmissive(matByName.mat_mop_led, lHex, 0.16);
      setNightEmissive(matByName.mat_mop_led, lHex, 1.45);
    }
  });

  const headMeshes = [];

  const padGeo = makeRoundedBox(L.headW, L.padH, L.headD, 0.013 * S, 2, 2.2);
  const padMesh = markNamedPart(makeMesh('mop_pad_main', padGeo, matPad));
  padMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(padMesh);
  headMeshes.push(padMesh);
  padGeo.dispose();

  const stripeGeo = makeRoundedBox(L.headW * 0.88, 0.010 * S, 0.018 * S, 0.004 * S, 1, 2.2);
  for (const [idx, sz] of [[1, -L.headD * 0.34], [2, L.headD * 0.34]]) {
    const stripe = makeMesh(`mop_pad_scrub_band_${idx}`, stripeGeo, matPadStripe);
    stripe.position.set(0, L.padH * 0.45, sz);
    animGroup.add(stripe);
  }
  stripeGeo.dispose();

  const tabGeo = makeRoundedBox(0.022 * S, 0.012 * S, L.headD * 0.42, 0.005 * S, 1, 2.2);
  for (const sgn of [-1, 1]) {
    const tab = makeMesh(`mop_pad_pull_tab_${sgn > 0 ? 'l' : 'r'}`, tabGeo, matAccent);
    tab.position.set(sgn * (L.headW * 0.5 + 0.004 * S), L.padH * 0.55, 0);
    animGroup.add(tab);
  }
  tabGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.010 * S, 2, smooth, 0.94));
  const plateMesh = markNamedPart(makeMesh('mop_plate_base', plateGeo, matBody));
  plateMesh.position.set(0, L.plateY, 0);
  animGroup.add(plateMesh);
  headMeshes.push(plateMesh);
  plateGeo.dispose();

  const bumperGeo = makeRoundedBox(0.028 * S, L.plateH + 0.004 * S, L.plateD * 0.86, 0.009 * S, 2, 2.3);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.014 * S, 0.036 * S, 0.005 * S, 1, 2.5));
  const pinGeo = makeLatheProfile([[0, -0.020 * S], [0.0045 * S, -0.020 * S], [0.0045 * S, 0.020 * S], [0, 0.020 * S]], 8);
  const ribGeo = makeRoundedBox(L.plateW * 0.24, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.4);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bumper = makeMesh(`mop_bumper_${tag}`, bumperGeo, matRubber);
    bumper.position.set(sgn * (L.plateW * 0.5 - 0.006 * S), L.plateY, 0);
    animGroup.add(bumper);

    const clampClip = markNamedPart(makeMesh(`mop_pad_clamp_${tag}`, clampGeo, matAccent));
    clampClip.position.set(sgn * (L.plateW * 0.30), L.swivelY + 0.004 * S, -L.plateD * 0.24);
    animGroup.add(clampClip);

    const clampPin = makeMesh(`mop_clamp_pin_${tag}`, pinGeo, matMetal);
    clampPin.rotation.z = Math.PI * 0.5;
    clampPin.position.set(sgn * (L.plateW * 0.30), L.swivelY + 0.005 * S, -L.plateD * 0.34);
    animGroup.add(clampPin);

    const deckRib = makeMesh(`mop_deck_rib_${tag}`, ribGeo, matBody);
    deckRib.position.set(sgn * (L.plateW * 0.26), L.swivelY + 0.002 * S, L.plateD * 0.16);
    animGroup.add(deckRib);
  }
  bumperGeo.dispose(); clampGeo.dispose(); pinGeo.dispose(); ribGeo.dispose();

  const uvHousingGeo = makeRoundedBox(L.plateW * 0.52, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  const uvHousing = makeMesh('mop_uv_bar_housing', uvHousingGeo, matRubber);
  uvHousing.position.set(0, L.plateY + 0.001 * S, L.plateD * 0.5 + 0.002 * S);
  animGroup.add(uvHousing);
  uvHousingGeo.dispose();

  const uvLedGeo = makeRoundedBox(L.plateW * 0.44, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const uvLed = markNamedPart(makeMesh('mop_uv_led_strip', uvLedGeo, matLed, false));
  uvLed.position.set(0, L.plateY + 0.001 * S, L.plateD * 0.5 + 0.010 * S);
  animGroup.add(uvLed);
  uvLedGeo.dispose();

  const crestGeo = makeRoundedBox(0.088 * S, 0.006 * S, 0.028 * S, 0.002 * S, 1, 2.5);
  const crestPlate = makeMesh('mop_crest_plate', crestGeo, matAccent);
  crestPlate.position.set(L.plateW * 0.28, L.swivelY + 0.003 * S, L.plateD * 0.30);
  animGroup.add(crestPlate);
  crestGeo.dispose();

  const matDeckBadge = makeCanvasDecal('mat_mop_deck_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#38B2AC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2EFE9';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MICRO-PRO', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.15 });
  mountSurfaceDecal('mop_top_badge', crestPlate, matDeckBadge, [0.078 * S, 0.022 * S], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const swivelBaseGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.034 * S, 0.012 * S], [0.028 * S, 0.020 * S], [0, 0.020 * S]
  ], 14);
  const swivelBase = markNamedPart(makeMesh('mop_swivel_base', swivelBaseGeo, matAccent));
  swivelBase.position.set(0, L.swivelY - 0.004 * S, 0);
  animGroup.add(swivelBase);
  swivelBaseGeo.dispose();

  const swivelYawPivot = markNamedPart(mountPivotAtLocal('swivel_yaw_pivot', animGroup, [0, L.swivelY + 0.012 * S, 0], {
    role: 'swivel_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const turretGeo = makeLatheProfile([
    [0, -0.004 * S], [0.026 * S, -0.004 * S], [0.026 * S, 0.016 * S], [0.022 * S, 0.020 * S], [0, 0.020 * S]
  ], 14);
  const turretMesh = makeMesh('mop_swivel_turret', turretGeo, matRubber);
  swivelYawPivot.add(turretMesh);
  turretGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0], [0.018 * S, 0], [0.015 * S, 0.038 * S], [0, 0.046 * S], [-0.015 * S, 0.038 * S]],
    0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  for (const sgn of [-1, 1]) {
    const cheek = makeMesh(`mop_yoke_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matBody);
    cheek.position.set(sgn * 0.019 * S, 0.008 * S, 0);
    swivelYawPivot.add(cheek);
  }
  cheekGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, -0.030 * S], [0.008 * S, -0.030 * S], [0.008 * S, 0.030 * S], [0, 0.030 * S]
  ], 10);
  const hingeBolt = makeMesh('mop_hinge_bolt', boltGeo, matMetal);
  hingeBolt.rotation.z = Math.PI * 0.5;
  hingeBolt.position.set(0, L.hingeLocalY, 0);
  swivelYawPivot.add(hingeBolt);
  boltGeo.dispose();

  const polePivot = markNamedPart(mountPivotAtLocal('pole_pivot', swivelYawPivot, [0, L.hingeLocalY, 0], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 75] },
    defaultOpenRatio: tiltAmount
  }));
  const poleOffset = makeOffsetGroup(polePivot, 'pole_tilt_offset', { rot: [-tiltAmount * 0.65, 0, 0] });
  const poleMeshes = [];

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.056 * S, 0.028 * S, 0.008 * S, 2, 2.4));
  const knuckleMesh = markNamedPart(makeMesh('mop_pole_knuckle', knuckleGeo, matAccent));
  knuckleMesh.position.set(0, 0.018 * S, 0);
  poleOffset.add(knuckleMesh);
  poleMeshes.push(knuckleMesh);
  knuckleGeo.dispose();

  const lowerSocketGeo = makeLatheProfile([
    [0, 0], [0.021 * S, 0], [0.021 * S, 0.034 * S], [L.rPoleLower + 0.004 * S, 0.052 * S], [0, 0.052 * S]
  ], 12);
  const lowerSocket = makeMesh('mop_pole_socket_collar', lowerSocketGeo, matRubber);
  lowerSocket.position.set(0, 0.034 * S, 0);
  poleOffset.add(lowerSocket);
  lowerSocketGeo.dispose();

  const lowerPoleGeo = makeLatheProfile([
    [0, 0.040 * S], [L.rPoleLower, 0.040 * S], [L.rPoleLower, L.lowerPoleH + 0.02 * S], [0, L.lowerPoleH + 0.02 * S]
  ], 14);
  const lowerPoleMesh = markNamedPart(makeMesh('mop_pole_lower', lowerPoleGeo, matMetal));
  poleOffset.add(lowerPoleMesh);
  poleMeshes.push(lowerPoleMesh);
  lowerPoleGeo.dispose();

  const lockCollarGeo = makeLatheProfile([
    [0, -0.028 * S], [L.rPoleLower + 0.003 * S, -0.028 * S], [L.rCollar, -0.014 * S],
    [L.rCollar, 0.018 * S], [L.rPoleUpper + 0.004 * S, 0.030 * S], [0, 0.030 * S]
  ], 14);
  const lockCollar = markNamedPart(makeMesh('mop_telescoping_collar', lockCollarGeo, matRubber));
  lockCollar.position.set(0, L.lowerPoleH, 0);
  poleOffset.add(lockCollar);
  lockCollarGeo.dispose();

  const lockRingGeo = makeLatheProfile([
    [0, -0.006 * S], [L.rCollar + 0.002 * S, -0.006 * S], [L.rCollar + 0.002 * S, 0.006 * S], [0, 0.006 * S]
  ], 14);
  const lockRing = makeMesh('mop_collar_accent_ring', lockRingGeo, matAccent);
  lockRing.position.set(0, L.lowerPoleH + 0.004 * S, 0);
  poleOffset.add(lockRing);
  lockRingGeo.dispose();

  const poleSlidePivot = markNamedPart(mountPivotAtLocal('pole_slide_pivot', poleOffset, [0, L.lowerPoleH, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.slideStroke] },
    defaultOpenRatio: tiltAmount * 0.5
  }));
  const poleSlideOffset = makeOffsetGroup(poleSlidePivot, 'pole_slide_offset', { pos: [0, tiltAmount * L.slideStroke * 0.5, 0] });

  const upperPoleGeo = makeLatheProfile([
    [0, -0.03 * S], [L.rPoleUpper, -0.03 * S], [L.rPoleUpper, L.upperPoleH], [0, L.upperPoleH]
  ], 14);
  const upperPoleMesh = markNamedPart(makeMesh('mop_pole_upper', upperPoleGeo, matMetal));
  poleSlideOffset.add(upperPoleMesh);
  poleMeshes.push(upperPoleMesh);
  upperPoleGeo.dispose();

  const midGripGeo = makeLatheProfile([
    [0, 0], [L.rPoleUpper + 0.002 * S, 0], [L.rGrip, 0.016 * S],
    [L.rGrip, 0.145 * S], [L.rPoleUpper + 0.002 * S, 0.160 * S], [0, 0.160 * S]
  ], 14);
  const midGrip = markNamedPart(makeMesh('mop_grip_mid_sleeve', midGripGeo, matRubber));
  midGrip.position.set(0, L.upperPoleH * 0.24, 0);
  poleSlideOffset.add(midGrip);
  midGripGeo.dispose();

  const handleBaseY = L.upperPoleH - 0.02 * S;
  const handleBodyGeo = makeRoundedBox(0.036 * S, 0.145 * S, 0.044 * S, 0.014 * S, 2, 2.3);
  const handleBody = markNamedPart(makeMesh('mop_handle_grip', handleBodyGeo, matBody));
  handleBody.position.set(0, handleBaseY + 0.072 * S, 0.003 * S);
  poleSlideOffset.add(handleBody);
  poleMeshes.push(handleBody);
  handleBodyGeo.dispose();

  const handleOvermoldGeo = makeRoundedBox(0.039 * S, 0.105 * S, 0.030 * S, 0.011 * S, 2, 2.3);
  const handleOvermold = makeMesh('mop_handle_rubber_pad', handleOvermoldGeo, matRubber);
  handleOvermold.position.set(0, handleBaseY + 0.072 * S, -0.012 * S);
  poleSlideOffset.add(handleOvermold);
  handleOvermoldGeo.dispose();

  const handleCapGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.019 * S, 0.014 * S], [0.012 * S, 0.024 * S], [0, 0.026 * S]
  ], 12);
  const handleCap = makeMesh('mop_handle_top_cap', handleCapGeo, matAccent);
  handleCap.position.set(0, handleBaseY + 0.138 * S, 0.002 * S);
  poleSlideOffset.add(handleCap);
  handleCapGeo.dispose();

  const hangLoop = makeMesh('mop_hang_eyelet', new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 8, 16), matRubber);
  hangLoop.position.set(0, handleBaseY + 0.172 * S, 0.002 * S);
  poleSlideOffset.add(hangLoop);

  if (hasSprayBottle) {
    const dockY = 0.22 * S;
    const dockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.042 * S, 0.095 * S, 0.010 * S, 2, 2.4));
    const dockMesh = markNamedPart(makeMesh('mop_bottle_dock', dockGeo, matBody));
    dockMesh.position.set(0, dockY, 0.034 * S);
    poleOffset.add(dockMesh);
    dockGeo.dispose();

    const dockLedGeo = makeRoundedBox(0.026 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.4);
    const dockLed = makeMesh('mop_dock_status_led', dockLedGeo, matLed, false);
    dockLed.position.set(0, dockY, 0.082 * S);
    poleOffset.add(dockLed);
    dockLedGeo.dispose();

    const bottleCapGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.020 * S, 0.024 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    const bottleCap = makeMesh('mop_bottle_cap', bottleCapGeo, matAccent);
    bottleCap.position.set(0, dockY + 0.012 * S, 0.056 * S);
    poleOffset.add(bottleCap);
    bottleCapGeo.dispose();

    const bottleH = 0.185 * S;
    const bottleW = 0.068 * S;
    const bottleD = 0.056 * S;
    const bottleY = dockY + 0.032 * S + bottleH * 0.5;

    const liquidGeo = makeRoundedBox(bottleW - 0.012 * S, bottleH * 0.68, bottleD - 0.012 * S, 0.012 * S, 2, 2.3);
    const liquidMesh = makeMesh('mop_bottle_liquid', liquidGeo, matLiquid, false);
    liquidMesh.position.set(0, dockY + 0.040 * S + bottleH * 0.34, 0.056 * S);
    poleOffset.add(liquidMesh);
    liquidGeo.dispose();

    const bottleGeo = makeRoundedBox(bottleW, bottleH, bottleD, 0.018 * S, 2, 2.35, 0.94);
    const bottleMesh = markNamedPart(makeMesh('mop_bottle_shell', bottleGeo, matGlass, false));
    bottleMesh.position.set(0, bottleY, 0.056 * S);
    poleOffset.add(bottleMesh);
    bottleGeo.dispose();

    const strapGeo = makeRoundedBox(bottleW + 0.010 * S, 0.018 * S, 0.076 * S, 0.005 * S, 1, 2.4);
    const strapMesh = makeMesh('mop_bottle_retainer_strap', strapGeo, matRubber);
    strapMesh.position.set(0, dockY + 0.155 * S, 0.036 * S);
    poleOffset.add(strapMesh);
    strapGeo.dispose();

    const matBottleScale = makeCanvasDecal('mat_mop_bottle_scale', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = 'rgba(37, 42, 51, 0.85)';
      ctx2d.fillRect(10, 10, w - 20, h - 20);
      ctx2d.strokeStyle = '#F2EFE9';
      ctx2d.lineWidth = 4;
      for (let i = 0; i < 4; i++) {
        const yy = 44 + i * 48;
        ctx2d.beginPath();
        ctx2d.moveTo(22, yy);
        ctx2d.lineTo(54, yy);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#F2EFE9';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'right';
      ctx2d.fillText('400mL', w - 18, 50, w - 68);
      ctx2d.fillText('200mL', w - 18, 146, w - 68);
    }, { width: 128, height: 256, roughness: 0.25, metalness: 0.05 });
    mountSurfaceDecal('mop_bottle_scale_decal', bottleMesh, matBottleScale, [0.038 * S, 0.115 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: poleOffset
    });

    const nozzleGeo = makeRoundedBox(0.028 * S, 0.022 * S, 0.034 * S, 0.006 * S, 1, 2.4);
    const nozzleMesh = markNamedPart(makeMesh('mop_spray_nozzle', nozzleGeo, matAccent));
    nozzleMesh.position.set(0, 0.068 * S, 0.026 * S);
    nozzleMesh.rotation.x = 0.35;
    poleOffset.add(nozzleMesh);
    nozzleGeo.dispose();

    const nozzleTipGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.005 * S, 0.012 * S], [0, 0.012 * S]], 8);
    const nozzleTip = makeMesh('mop_spray_nozzle_tip', nozzleTipGeo, matMetal);
    nozzleTip.rotation.x = Math.PI * 0.5 + 0.35;
    nozzleTip.position.set(0, 0.062 * S, 0.038 * S);
    poleOffset.add(nozzleTip);
    nozzleTipGeo.dispose();

    const feedTubeGeo = makeTaperedTube(
      [[0, dockY - 0.012 * S, 0.038 * S], [0, dockY - 0.075 * S, 0.030 * S], [0, 0.074 * S, 0.022 * S]],
      0.0045 * S, 10, 8
    );
    const feedTube = makeMesh('mop_spray_feed_tube', feedTubeGeo, matRubber);
    poleOffset.add(feedTube);
    feedTubeGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', poleSlideOffset, [0, handleBaseY + 0.092 * S, 0.018 * S], {
      role: 'trigger_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 28] },
      defaultOpenRatio: tiltAmount * 0.4
    }));
    const triggerOffset = makeOffsetGroup(triggerPivot, 'trigger_squeeze_offset', { rot: [tiltAmount * 0.32, 0, 0] });
    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.008 * S], [0.026 * S, -0.006 * S], [0.024 * S, -0.068 * S], [0.010 * S, -0.074 * S], [0.006 * S, -0.016 * S]],
      0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const triggerMesh = markNamedPart(makeMesh('mop_spray_trigger', triggerGeo, matAccent));
    triggerOffset.add(triggerMesh);
    triggerGeo.dispose();
  }

  addSocket('grip', poleSlideOffset, [0, handleBaseY + 0.072 * S, 0], [0, 0, 0], {
    provides: 'tool'
  });
  addSocket('slot_1', poleOffset, [0, 0.28 * S, 0.056 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.swivelY + 0.006 * S, -L.plateD * 0.25], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(headMeshes, {
    name: 'col_mop_head',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(poleMeshes, {
    name: 'col_mop_pole',
    type: 'capsule',
    parentNode: poleOffset,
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