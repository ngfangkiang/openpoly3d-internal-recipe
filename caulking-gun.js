// Asset: caulking_gun | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'caulking_gun',
  name: 'Heavy-Duty Caulking Gun',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'interactive_tool', 'trigger_mechanism', 'customizable_colorway'],
  sceneTags: ['tool', 'caulking', 'workshop', 'construction', 'diy', 'crafting', 'hardware', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the half-barrel steel cradle for mounting or swapping sealant cartridges',
    top_stack: 'Upper receiver rail for attaching work-light modules or pressure gauges',
    muzzle_fx: 'Front applicator nozzle tip for sealant bead or dispense VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_orange',
      options: ['pro_orange', 'workshop_blue', 'industrial_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.42,
      step: 0.02
    },
    hasCartridge: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    squeezeAmount: {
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
      label: 'Pro Orange Caulking Gun',
      values: { colorway: 'pro_orange', accentColor: '', barrelLength: 0.34, hasCartridge: true, squeezeAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unloaded Frame',
      values: { colorway: 'workshop_blue', accentColor: '', barrelLength: 0.28, hasCartridge: false, squeezeAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Jumbo Industrial Applicator',
      values: { colorway: 'industrial_yellow', accentColor: '', barrelLength: 0.42, hasCartridge: true, squeezeAmount: 0.3, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Dispense Night Mode',
      values: { colorway: 'pro_orange', accentColor: '#00E5FF', barrelLength: 0.36, hasCartridge: true, squeezeAmount: 0.8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Extended Bare Skeleton',
      values: { colorway: 'workshop_blue', accentColor: '#FF9E2C', barrelLength: 0.40, hasCartridge: false, squeezeAmount: 0.4, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'silicone_sealant_tube',
    'putty_scraper_knife',
    'workshop_tool_caddy',
    'masking_tape_roll'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_orange', 'workshop_blue', 'industrial_yellow'], 'pro_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 0.28, 0.42, 0.34);
  const hasCartridge = options.hasCartridge !== undefined ? Boolean(options.hasCartridge) : true;
  const squeezeAmount = clamp(options.squeezeAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelLength, hasCartridge, squeezeAmount, nightMode, scale: scaleVal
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
    pro_orange:        { body: '#E85D22', trim: '#2E343D', cart: '#F2F5F8', label: '#1E4E8C', led: '#00E5FF', bead: '#FFF8EC' },
    workshop_blue:     { body: '#2B6CB0', trim: '#28303B', cart: '#ECEFF4', label: '#D94E28', led: '#3FB950', bead: '#F7FAFC' },
    industrial_yellow: { body: '#E5A91A', trim: '#2A2D34', cart: '#F4F1EA', label: '#222831', led: '#FF9E2C', bead: '#FFF5E1' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_orange;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const barrelL = barrelLength * S;
  const receiverW = 0.056 * S;
  const receiverH = 0.092 * S;
  const receiverD = 0.104 * S;
  const gripPadH = 0.018 * S;
  const gripTopY = 0.138 * S;
  const receiverCenterY = gripTopY + receiverH * 0.38;
  const receiverCenterZ = -barrelL * 0.36;
  const receiverFrontZ = receiverCenterZ + receiverD * 0.5;
  const receiverRearZ = receiverCenterZ - receiverD * 0.5;
  const cradleCenterY = receiverCenterY + 0.008 * S;
  const cradleFrontZ = receiverFrontZ + barrelL;
  const rCradleInner = 0.033 * S;
  const rCradleOuter = 0.039 * S;
  const collarThick = 0.016 * S;
  const rTube = 0.030 * S;
  const tubeLen = barrelL - 0.022 * S;
  const nozzleLen = 0.098 * S;
  const rNozzleBase = 0.012 * S;
  const rNozzleTip = 0.0038 * S;
  const rRod = 0.0058 * S;
  const rodLen = barrelL + 0.165 * S;
  const rodTravel = 0.085 * S;
  const plungerSlideZ = squeezeAmount * rodTravel;
  const triggerPivotY = receiverCenterY - receiverH * 0.30;
  const triggerPivotZ = receiverFrontZ - 0.016 * S;
  const releasePivotY = receiverCenterY + 0.018 * S;
  const releasePivotZ = receiverRearZ - 0.006 * S;

  const L = strictLayout({
    S, barrelL, receiverW, receiverH, receiverD,
    gripPadH, gripTopY, receiverCenterY, receiverCenterZ,
    receiverFrontZ, receiverRearZ, cradleCenterY, cradleFrontZ,
    rCradleInner, rCradleOuter, collarThick, rTube, tubeLen,
    nozzleLen, rNozzleBase, rNozzleTip, rRod, rodLen,
    rodTravel, plungerSlideZ, triggerPivotY, triggerPivotZ,
    releasePivotY, releasePivotZ
  });

  const matBody = makeMat('mat_gun_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.38,
    metalness: 0.28,
    hdrMetalness: 0.62,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRubber = makeMat('mat_gun_rubber', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_gun_steel', 'metal_hardware', {
    color: '#C2CDD8',
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_gun_dark_metal', 'metal_hardware', {
    color: '#3A414A',
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_gun_brass', 'metal_hardware', {
    color: '#D4A24C',
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCartridge = makeMat('mat_cartridge_tube', 'primary_surface', {
    color: pal.cart,
    roughness: 0.52,
    metalness: 0.02
  });
  const matNozzle = makeMat('mat_cartridge_nozzle', 'secondary_trim', {
    color: '#E9EEF3',
    roughness: 0.44,
    metalness: 0.02
  });
  const matBead = makeMat('mat_sealant_bead', 'secondary_trim', {
    color: pal.bead,
    roughness: 0.16,
    metalness: 0.04
  });
  const matLed = makeMat('mat_gun_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_orange;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_gun_body) matByName.mat_gun_body.color.set(p.body);
    if (matByName.mat_gun_rubber) matByName.mat_gun_rubber.color.set(p.trim);
    if (matByName.mat_cartridge_tube) matByName.mat_cartridge_tube.color.set(p.cart);
    if (matByName.mat_sealant_bead) matByName.mat_sealant_bead.color.set(p.bead);
    if (matByName.mat_gun_led) {
      matByName.mat_gun_led.color.set(lHex);
      setDayEmissive(matByName.mat_gun_led, lHex, 0.22);
      setNightEmissive(matByName.mat_gun_led, lHex, 1.45);
    }
  });

  const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, L.receiverD, 0.011 * S, 2, 2.55));
  const receiverMesh = markNamedPart(makeMesh('gun_receiver_body', receiverGeo, matBody));
  receiverMesh.position.set(0, L.receiverCenterY, L.receiverCenterZ);
  animGroup.add(receiverMesh);
  receiverGeo.dispose();

  const sideRecessGeoL = makeRecessedPanel(0.010 * S, L.receiverH * 0.56, L.receiverD * 0.64, 0.008 * S, 0.005 * S, 0.003 * S, { upAxis: '+x' });
  const sideRecessL = makeMesh('gun_receiver_bay_l', sideRecessGeoL, matDarkMetal);
  sideRecessL.position.set(L.receiverW * 0.5 + 0.002 * S, L.receiverCenterY, L.receiverCenterZ);
  animGroup.add(sideRecessL);
  sideRecessGeoL.dispose();

  const sideRecessGeoR = makeRecessedPanel(0.010 * S, L.receiverH * 0.56, L.receiverD * 0.64, 0.008 * S, 0.005 * S, 0.003 * S, { upAxis: '-x' });
  const sideRecessR = makeMesh('gun_receiver_bay_r', sideRecessGeoR, matDarkMetal);
  sideRecessR.position.set(-L.receiverW * 0.5 - 0.002 * S, L.receiverCenterY, L.receiverCenterZ);
  animGroup.add(sideRecessR);
  sideRecessGeoR.dispose();

  const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.88, L.receiverH * 0.84, 0.016 * S, 0.006 * S, 2, 2.5));
  const rearCap = markNamedPart(makeMesh('gun_receiver_rear_cap', rearCapGeo, matDarkMetal));
  rearCap.position.set(0, L.receiverCenterY, L.receiverRearZ - 0.005 * S);
  animGroup.add(rearCap);
  rearCapGeo.dispose();

  const gripProfile = [
    [-0.032 * S, 0.0],
    [0.022 * S, 0.0],
    [0.034 * S, L.gripTopY * 0.35],
    [0.038 * S, L.gripTopY * 0.72],
    [0.030 * S, L.gripTopY + 0.018 * S],
    [-0.022 * S, L.gripTopY + 0.018 * S],
    [-0.034 * S, L.gripTopY * 0.56]
  ];
  const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gripProfile, 0.038 * S, 0.006 * S, {
    axis: 'x',
    cornerRadius: 0.009 * S,
    bevelSegments: 2
  }));
  const gripMesh = markNamedPart(makeMesh('gun_grip_handle', gripGeo, matBody));
  gripMesh.position.set(0, L.gripPadH * 0.65, L.receiverCenterZ - 0.014 * S);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const overmoldProfile = [
    [-0.030 * S, 0.016 * S],
    [0.018 * S, 0.016 * S],
    [0.028 * S, L.gripTopY * 0.42],
    [0.029 * S, L.gripTopY * 0.78],
    [-0.018 * S, L.gripTopY * 0.84],
    [-0.032 * S, L.gripTopY * 0.48]
  ];
  const overmoldGeo = makeBeveledExtrude(overmoldProfile, 0.044 * S, 0.004 * S, {
    axis: 'x',
    cornerRadius: 0.007 * S,
    bevelSegments: 2
  });
  const overmoldMesh = markNamedPart(makeMesh('gun_grip_overmold', overmoldGeo, matRubber));
  overmoldMesh.position.set(0, L.gripPadH * 0.65, L.receiverCenterZ - 0.015 * S);
  animGroup.add(overmoldMesh);
  overmoldGeo.dispose();

  const gripPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.gripPadH, 0.072 * S, 0.006 * S, 2, 2.5));
  const gripPad = markNamedPart(makeMesh('gun_grip_base_pad', gripPadGeo, matRubber));
  gripPad.position.set(0, L.gripPadH * 0.5, L.receiverCenterZ - 0.018 * S);
  animGroup.add(gripPad);
  gripPadGeo.dispose();

  const cradlePts = [];
  const arcSegs = 12;
  const startAng = -0.22;
  const endAng = -Math.PI + 0.22;
  for (let i = 0; i <= arcSegs; i++) {
    const a = startAng + (endAng - startAng) * (i / arcSegs);
    cradlePts.push([Math.cos(a) * L.rCradleOuter, Math.sin(a) * L.rCradleOuter]);
  }
  for (let i = arcSegs; i >= 0; i--) {
    const a = startAng + (endAng - startAng) * (i / arcSegs);
    cradlePts.push([Math.cos(a) * L.rCradleInner, Math.sin(a) * L.rCradleInner]);
  }
  const cradleGeo = bakeConvexEdgeHighlight(makeLoftSurface(
    [[0, L.cradleCenterY, L.receiverFrontZ - 0.008 * S], [0, L.cradleCenterY, L.cradleFrontZ]],
    [
      { t: 0, profile: cradlePts, scaleX: 1, scaleY: 1 },
      { t: 1, profile: cradlePts, scaleX: 1, scaleY: 1 }
    ],
    { tubularSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false }
  ));
  const cradleMesh = markNamedPart(makeMesh('gun_cradle_trough', cradleGeo, matBody));
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, 0.013 * S, L.barrelL + 0.010 * S, 0.003 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`gun_cradle_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matDarkMetal);
    rail.position.set(
      sx * (L.rCradleOuter - 0.001 * S),
      L.cradleCenterY - 0.006 * S,
      L.receiverFrontZ + L.barrelL * 0.5 - 0.002 * S
    );
    animGroup.add(rail);
  }
  railGeo.dispose();

  const collarOuter = [];
  const collarHole = [];
  const collarSegs = 20;
  for (let i = 0; i < collarSegs; i++) {
    const a = (i / collarSegs) * Math.PI * 2;
    collarOuter.push([Math.cos(a) * (L.rCradleOuter + 0.005 * S), Math.sin(a) * (L.rCradleOuter + 0.005 * S)]);
  }
  for (let i = collarSegs - 1; i >= 0; i--) {
    const a = (i / collarSegs) * Math.PI * 2;
    collarHole.push([Math.cos(a) * (L.rNozzleBase + 0.005 * S), Math.sin(a) * (L.rNozzleBase + 0.005 * S)]);
  }
  const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarOuter, L.collarThick, 0.0035 * S, {
    axis: 'z',
    bevelSegments: 2,
    holes: [collarHole]
  }));
  const noseCollar = markNamedPart(makeMesh('gun_nose_collar', collarGeo, matDarkMetal));
  noseCollar.position.set(0, L.cradleCenterY, L.cradleFrontZ + L.collarThick * 0.35);
  animGroup.add(noseCollar);
  collarGeo.dispose();

  const frontFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.032 * S, 0.005 * S, 2, 2.4));
  const frontRestPad = makeMesh('gun_front_chin_guard', frontFootGeo, matRubber);
  frontRestPad.position.set(0, L.cradleCenterY - L.rCradleOuter - 0.006 * S, L.cradleFrontZ - 0.004 * S);
  animGroup.add(frontRestPad);
  frontFootGeo.dispose();

  const rearMountCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCradleOuter * 2.08, L.rCradleOuter * 1.42, 0.022 * S, 0.007 * S, 2, 2.5));
  const rearMountCollar = markNamedPart(makeMesh('gun_cradle_yoke', rearMountCollarGeo, matDarkMetal));
  rearMountCollar.position.set(0, L.cradleCenterY - 0.006 * S, L.receiverFrontZ + 0.002 * S);
  animGroup.add(rearMountCollar);
  rearMountCollarGeo.dispose();

  const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.022 * S, 0.044 * S, 0.006 * S, 2, 2.5));
  const ledHousing = markNamedPart(makeMesh('gun_led_module', ledHousingGeo, matDarkMetal));
  ledHousing.position.set(0, L.receiverCenterY + L.receiverH * 0.5 + 0.007 * S, L.receiverCenterZ + 0.012 * S);
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledLensGeo = makeRoundedBox(0.024 * S, 0.010 * S, 0.010 * S, 0.003 * S, 2, 2.4);
  const ledLens = markNamedPart(makeMesh('gun_led_worklight', ledLensGeo, matLed, false));
  ledLens.position.set(0, L.receiverCenterY + L.receiverH * 0.5 + 0.008 * S, L.receiverCenterZ + 0.034 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  const punctureWireGeo = makeTaperedTube([
    [L.receiverW * 0.5 + 0.008 * S, L.receiverCenterY - 0.012 * S, L.receiverCenterZ - 0.024 * S],
    [L.receiverW * 0.5 + 0.012 * S, L.receiverCenterY - 0.016 * S, L.receiverFrontZ + 0.020 * S],
    [L.receiverW * 0.5 + 0.010 * S, L.receiverCenterY - 0.012 * S, L.receiverFrontZ + 0.072 * S]
  ], [0.0035 * S, 0.0032 * S, 0.0018 * S], 12, 8);
  const punctureWire = markNamedPart(makeMesh('gun_puncture_needle', punctureWireGeo, matSteel));
  animGroup.add(punctureWire);
  punctureWireGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.016 * S, 0.016 * S, 0.003 * S, 1, 2.4));
  const needleClip = makeMesh('gun_needle_clip', clipGeo, matBrass);
  needleClip.position.set(L.receiverW * 0.5 + 0.005 * S, L.receiverCenterY - 0.014 * S, L.receiverFrontZ - 0.008 * S);
  animGroup.add(needleClip);
  clipGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [0.0068 * S, 0], [0.0068 * S, 0.004 * S], [0.0048 * S, 0.0065 * S], [0, 0.0065 * S]
  ], 6);
  const boltCoords = [
    [L.receiverCenterY + 0.028 * S, L.receiverCenterZ + 0.032 * S],
    [L.receiverCenterY - 0.028 * S, L.receiverCenterZ + 0.032 * S],
    [L.receiverCenterY + 0.028 * S, L.receiverCenterZ - 0.032 * S],
    [L.receiverCenterY - 0.028 * S, L.receiverCenterZ - 0.032 * S]
  ];
  for (const [bIdx, [by, bz]] of boltCoords.entries()) {
    for (const sx of [-1, 1]) {
      const bolt = makeMesh(`gun_receiver_bolt_${sx > 0 ? 'l' : 'r'}_${bIdx + 1}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.receiverW * 0.5 + 0.002 * S), by, bz);
      bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.triggerPivotY, L.triggerPivotZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-32, 0] },
    defaultOpenRatio: squeezeAmount
  }));
  const triggerOffset = makeOffsetGroup(leverPivot, 'trigger_offset', { rot: [-squeezeAmount * 0.45, 0, 0] });

  const triggerPts = [
    [-0.012 * S, 0.010 * S],
    [0.012 * S, 0.010 * S],
    [0.038 * S, -0.028 * S],
    [0.032 * S, -0.072 * S],
    [0.010 * S, -0.106 * S],
    [-0.006 * S, -0.102 * S],
    [0.012 * S, -0.064 * S],
    [0.014 * S, -0.024 * S]
  ];
  const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(triggerPts, 0.016 * S, 0.004 * S, {
    axis: 'x',
    cornerRadius: 0.005 * S,
    bevelSegments: 2
  }));
  const triggerMesh = markNamedPart(makeMesh('gun_trigger_lever', triggerGeo, matSteel));
  triggerOffset.add(triggerMesh);
  triggerGeo.dispose();

  const triggerPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.056 * S, 0.016 * S, 0.005 * S, 2, 2.5));
  const triggerPad = makeMesh('gun_trigger_pad', triggerPadGeo, matRubber);
  triggerPad.position.set(0, -0.056 * S, 0.024 * S);
  triggerPad.rotation.x = 0.24;
  triggerOffset.add(triggerPad);
  triggerPadGeo.dispose();

  const pinGeo = makeLatheProfile([
    [0, -0.032 * S], [0.0075 * S, -0.032 * S], [0.0075 * S, 0.032 * S], [0, 0.032 * S]
  ], 10);
  const triggerPin = makeMesh('gun_trigger_hinge_pin', pinGeo, matBrass);
  triggerPin.rotation.z = Math.PI * 0.5;
  leverPivot.add(triggerPin);
  pinGeo.dispose();

  const releasePivot = markNamedPart(mountPivotAtLocal('release_lever_pivot', animGroup, [0, L.releasePivotY, L.releasePivotZ], {
    role: 'release_latch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 28] },
    defaultOpenRatio: 0
  }));
  const releaseOffset = makeOffsetGroup(releasePivot, 'release_offset', { rot: [0, 0, 0] });

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.034 * S, 0.012 * S, 0.004 * S, 2, 2.4));
  const releaseTab = markNamedPart(makeMesh('gun_thumb_release', tabGeo, matDarkMetal));
  releaseTab.position.set(0, 0.014 * S, -0.014 * S);
  releaseTab.rotation.x = -0.35;
  releaseOffset.add(releaseTab);
  tabGeo.dispose();

  const plungerRodPivot = markNamedPart(mountPivotAtLocal('plunger_rod_pivot', animGroup, [0, L.cradleCenterY, L.receiverCenterZ], {
    role: 'plunger_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.rodTravel * 0.5, L.rodTravel] },
    defaultOpenRatio: squeezeAmount
  }));
  const plungerOffset = makeOffsetGroup(plungerRodPivot, 'plunger_slide_offset', { pos: [0, 0, L.plungerSlideZ] });

  const rodBackZ = -0.145 * S;
  const rodFrontZ = L.receiverD * 0.5 + 0.026 * S;
  const rodPairs = [
    [0, rodBackZ],
    [L.rRod, rodBackZ],
    [L.rRod, rodFrontZ],
    [0, rodFrontZ]
  ];
  const rodGeo = makeLatheProfile(rodPairs, 8);
  const rodMesh = markNamedPart(makeMesh('gun_plunger_rod', rodGeo, matSteel));
  rodMesh.rotation.x = Math.PI * 0.5;
  plungerOffset.add(rodMesh);
  rodGeo.dispose();

  const hookGeo = makeTaperedTube([
    [0, 0, rodBackZ + 0.006 * S],
    [0, -0.006 * S, rodBackZ - 0.022 * S],
    [0, -0.026 * S, rodBackZ - 0.030 * S],
    [0, -0.040 * S, rodBackZ - 0.014 * S],
    [0, -0.036 * S, rodBackZ + 0.004 * S]
  ], [L.rRod * 1.15, L.rRod * 1.12, L.rRod * 1.10, L.rRod * 1.05, L.rRod * 0.95], 16, 10);
  const hookMesh = markNamedPart(makeMesh('gun_plunger_j_hook', hookGeo, matRubber));
  plungerOffset.add(hookMesh);
  hookGeo.dispose();

  const discGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.007 * S],
    [0.024 * S, -0.007 * S],
    [0.026 * S, -0.004 * S],
    [0.026 * S, 0.004 * S],
    [0.024 * S, 0.007 * S],
    [0, 0.007 * S]
  ], 18));
  const thrustDisc = markNamedPart(makeMesh('gun_thrust_disc', discGeo, matSteel));
  thrustDisc.rotation.x = Math.PI * 0.5;
  thrustDisc.position.set(0, 0, rodFrontZ);
  plungerOffset.add(thrustDisc);
  discGeo.dispose();

  makeStrutBetween(
    'gun_trigger_return_strut',
    [0, L.receiverCenterY - 0.024 * S, L.receiverCenterZ - 0.010 * S],
    [0, L.gripTopY - 0.030 * S, L.receiverCenterZ + 0.012 * S],
    [0.0042 * S, 0.0042 * S],
    matDarkMetal,
    { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
  );

  const matBadgeDecal = makeCanvasDecal('mat_gun_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5A91A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('18:1 THRUST', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('gun_top_spec_badge', receiverMesh, matBadgeDecal, [0.036 * S, 0.048 * S], {
    face: '+y',
    offsetUV: [0, 0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasCartridge) {
    const cartStartZ = L.receiverFrontZ + 0.024 * S;
    const cartEndZ = cartStartZ + L.tubeLen;
    const tubeGeo = makeLatheProfile([
      [0, 0],
      [L.rTube * 0.96, 0],
      [L.rTube, 0.006 * S],
      [L.rTube, L.tubeLen - 0.006 * S],
      [L.rTube * 0.92, L.tubeLen],
      [0, L.tubeLen]
    ], 22);
    const cartMesh = markNamedPart(makeMesh('sealant_cartridge_body', tubeGeo, matCartridge));
    cartMesh.rotation.x = Math.PI * 0.5;
    cartMesh.position.set(0, L.cradleCenterY, cartStartZ);
    animGroup.add(cartMesh);
    tubeGeo.dispose();

    const nozzleBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rNozzleBase * 1.18, 0],
      [L.rNozzleBase * 1.18, 0.016 * S],
      [L.rNozzleBase, 0.020 * S],
      [L.rNozzleTip, L.nozzleLen],
      [0, L.nozzleLen]
    ], 16);
    const nozzleMesh = markNamedPart(makeMesh('cartridge_nozzle_cone', nozzleBaseGeo, matNozzle));
    nozzleMesh.rotation.x = Math.PI * 0.5;
    nozzleMesh.position.set(0, L.cradleCenterY, cartEndZ - 0.004 * S);
    animGroup.add(nozzleMesh);
    nozzleBaseGeo.dispose();

    const beadLen = (0.012 + squeezeAmount * 0.026) * S;
    const beadGeo = makeTaperedTube([
      [0, L.cradleCenterY, cartEndZ + L.nozzleLen - 0.006 * S],
      [0, L.cradleCenterY - 0.003 * S, cartEndZ + L.nozzleLen + beadLen * 0.55],
      [0, L.cradleCenterY - 0.009 * S, cartEndZ + L.nozzleLen + beadLen]
    ], [L.rNozzleTip * 0.95, L.rNozzleTip * 1.25, L.rNozzleTip * 0.72], 10, 8);
    const beadMesh = markNamedPart(makeMesh('cartridge_sealant_bead', beadGeo, matBead));
    animGroup.add(beadMesh);
    beadGeo.dispose();

    const matLabelDecal = makeCanvasDecal('mat_cartridge_label_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.cart;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = pal.label;
      ctx2d.fillRect(0, 0, w, h * 0.34);
      ctx2d.fillStyle = pal.body;
      ctx2d.fillRect(0, h * 0.34, w, h * 0.12);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PRO-SEAL 300', w * 0.5, h * 0.17, w - 36);
      ctx2d.fillStyle = '#222831';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.fillText('WATERPROOF SILICONE', w * 0.5, h * 0.64, w - 40);
      ctx2d.fillStyle = '#525964';
      ctx2d.font = '22px sans-serif';
      ctx2d.fillText('310 ML · ALL-WEATHER GRADE', w * 0.5, h * 0.84, w - 40);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.04 });

    mountSurfaceDecal('cartridge_brand_label', cartMesh, matLabelDecal, [L.rTube * 1.55, L.tubeLen * 0.68], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  addSocket('interior_socket', animGroup, [0, L.cradleCenterY, L.receiverFrontZ + L.barrelL * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.receiverCenterY + L.receiverH * 0.5 + 0.018 * S, L.receiverCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('muzzle_fx', animGroup, [0, L.cradleCenterY, L.cradleFrontZ + (hasCartridge ? L.nozzleLen + 0.012 * S : 0.022 * S)], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_trail']
  });

  addAutoCollider([receiverMesh, cradleMesh, noseCollar], {
    name: 'col_gun_barrel',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([gripMesh, gripPad], {
    name: 'col_gun_grip',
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