// Asset: museum_dome_camera | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Motorized PTZ museum security dome camera with optional architectural wall bracket, glare hood, and IR night-vision array.
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot) | Zeroed Rest Pose | PBR Roughness Spread >= 0.50

export const meta = {
  id: 'museum_dome_camera',
  name: 'Museum Dome Camera',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['security_surveillance', 'motorized_ptz', 'night_vision_ir', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'security', 'camera', 'cctv', 'dome', 'surveillance', 'fixture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    turret_muzzle: 'Optical lens center on the motorized PTZ camera barrel for vision cone or scan VFX',
    port_a: 'Electrical conduit port on the mounting bracket or ceiling collar for power cabling'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gallery_ivory',
      options: ['gallery_ivory', 'curator_brass', 'obsidian_stealth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    domeDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasWallBracket: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGlareHood: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Gallery Ivory Wall-Mount',
      values: { colorway: 'gallery_ivory', accentColor: '', domeDiameter: 0.34, hasWallBracket: true, hasGlareHood: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ceiling Dome',
      values: { colorway: 'obsidian_stealth', accentColor: '', domeDiameter: 0.26, hasWallBracket: false, hasGlareHood: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Curator Brass PTZ',
      values: { colorway: 'curator_brass', accentColor: '', domeDiameter: 0.44, hasWallBracket: true, hasGlareHood: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night IR Surveillance',
      values: { colorway: 'obsidian_stealth', accentColor: '#FF3B6B', domeDiameter: 0.36, hasWallBracket: true, hasGlareHood: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Hooded Ceiling Dome',
      values: { colorway: 'curator_brass', accentColor: '#00E5FF', domeDiameter: 0.38, hasWallBracket: false, hasGlareHood: true, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'museum_display_vitrine',
    'gallery_laser_barrier',
    'museum_security_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gallery_ivory', 'curator_brass', 'obsidian_stealth'], 'gallery_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const domeDiameter = clamp(options.domeDiameter, 0.26, 0.44, 0.34);
  const hasWallBracket = options.hasWallBracket !== undefined ? Boolean(options.hasWallBracket) : true;
  const hasGlareHood = options.hasGlareHood !== undefined ? Boolean(options.hasGlareHood) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, domeDiameter, hasWallBracket, hasGlareHood, nightMode, scale: scaleVal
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
    gallery_ivory:    { body: '#EDE6D8', trim: '#D4A24C', dark: '#2F353F', metal: '#B8C4D0', glass: '#7FA9C4', lens: '#1B385C', led: '#2ECC71', ir: '#FF3B6B' },
    curator_brass:    { body: '#4A3B30', trim: '#D4A24C', dark: '#242220', metal: '#E2B659', glass: '#90B0C8', lens: '#1D3354', led: '#FF9E2C', ir: '#FF3B6B' },
    obsidian_stealth: { body: '#2C323B', trim: '#6B7787', dark: '#1B1F26', metal: '#98A4B3', glass: '#4A5D70', lens: '#142642', led: '#00E5FF', ir: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.gallery_ivory;
  const ledHex = resolveHex(accentColor, pal.led);
  const irHex = resolveHex(accentColor, pal.ir);

  const S = scaleVal;
  const rDome = domeDiameter * 0.5 * S;
  const domeCenterY = rDome;
  const bezelH = 0.046 * S;
  const rBezel = rDome * 1.15;
  const housingH = 0.118 * S;
  const rHousing = rDome * 1.09;
  const housingBotY = domeCenterY + bezelH - 0.012 * S;
  const housingTopY = housingBotY + housingH;
  const crownH = 0.038 * S;
  const rCrown = rDome * 0.80;
  const crownTopY = housingTopY + crownH;
  const armRiseY = crownTopY + 0.145 * S;
  const wallPlateZ = -(rBezel + 0.175 * S);
  const wallPlateW = Math.max(0.18 * S, rDome * 1.12);
  const wallPlateH = Math.max(0.22 * S, rDome * 1.32);
  const wallPlateD = 0.028 * S;
  const rInner = rDome * 0.84;
  const rLens = rDome * 0.29;
  const lensLen = rDome * 0.54;

  const L = strictLayout({
    S, rDome, domeCenterY, bezelH, rBezel, housingH, rHousing,
    housingBotY, housingTopY, crownH, rCrown, crownTopY,
    armRiseY, wallPlateZ, wallPlateW, wallPlateH, wallPlateD,
    rInner, rLens, lensLen, hasWallBracket, hasGlareHood
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_camera_body', 'primary_surface', {
    color: pal.body, roughness: 0.48, metalness: 0.06,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_camera_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_camera_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.78, metalness: 0.08, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_camera_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matDomeGlass = makeMat('mat_camera_dome_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false,
    side: THREE.FrontSide, transparentLayer: 'outer'
  });
  const matLensGlass = makeMat('mat_camera_lens_glass', 'glass_clear', {
    color: pal.lens, roughness: 0.08, metalness: 0.28, hdrClearcoat: 1.0, hdrClearcoatRoughness: 0.06
  });
  const matLed = makeMat('mat_camera_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matIr = makeMat('mat_camera_ir', 'emissive_core', {
    color: irHex, roughness: 0.16, metalness: 0.10,
    emissive: irHex, emissiveIntensity: nightMode ? 1.45 : 0.06,
    dayEmissive: irHex, dayEmissiveIntensity: 0.06,
    nightEmissive: irHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gallery_ivory;
    const lHex = rHex(applied.accentColor, p.led);
    const iHex = rHex(applied.accentColor, p.ir);
    if (matByName.mat_camera_body) matByName.mat_camera_body.color.set(p.body);
    if (matByName.mat_camera_trim) matByName.mat_camera_trim.color.set(p.trim);
    if (matByName.mat_camera_dark) matByName.mat_camera_dark.color.set(p.dark);
    if (matByName.mat_camera_metal) matByName.mat_camera_metal.color.set(p.metal);
    if (matByName.mat_camera_dome_glass) matByName.mat_camera_dome_glass.color.set(p.glass);
    if (matByName.mat_camera_lens_glass) matByName.mat_camera_lens_glass.color.set(p.lens);
    if (matByName.mat_camera_led) {
      matByName.mat_camera_led.color.set(lHex);
      setDayEmissive(matByName.mat_camera_led, lHex, 0.32);
      setNightEmissive(matByName.mat_camera_led, lHex, 1.55);
    }
    if (matByName.mat_camera_ir) {
      matByName.mat_camera_ir.color.set(iHex);
      setDayEmissive(matByName.mat_camera_ir, iHex, 0.06);
      setNightEmissive(matByName.mat_camera_ir, iHex, 1.45);
    }
  });

  const housingGeo = makeLatheProfile([
    [0, L.housingBotY],
    [L.rHousing * 0.96, L.housingBotY],
    [L.rHousing, L.housingBotY + 0.014 * S],
    [L.rHousing * 0.99, L.housingTopY - 0.022 * S],
    [L.rHousing * 0.91, L.housingTopY - 0.004 * S],
    [L.rCrown * 1.04, L.housingTopY],
    [0, L.housingTopY]
  ], 24);
  const housingBody = markNamedPart(makeMesh('camera_housing_body', housingGeo, matBody));
  animGroup.add(housingBody);
  housingGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rDome * 0.96, L.domeCenterY - 0.008 * S],
    [L.rBezel * 0.96, L.domeCenterY - 0.008 * S],
    [L.rBezel, L.domeCenterY + 0.006 * S],
    [L.rBezel, L.domeCenterY + L.bezelH - 0.010 * S],
    [L.rHousing * 1.01, L.domeCenterY + L.bezelH],
    [L.rDome * 0.96, L.domeCenterY + L.bezelH],
    [L.rDome * 0.96, L.domeCenterY - 0.008 * S]
  ], 24));
  const bezelRing = markNamedPart(makeMesh('camera_bezel_ring', bezelGeo, matTrim));
  animGroup.add(bezelRing);
  bezelGeo.dispose();

  const crownGeo = makeLatheProfile([
    [0, L.housingTopY - 0.010 * S],
    [L.rCrown * 1.06, L.housingTopY - 0.010 * S],
    [L.rCrown * 1.02, L.housingTopY + 0.010 * S],
    [L.rCrown * 0.90, L.crownTopY - 0.006 * S],
    [L.rCrown * 0.82, L.crownTopY],
    [0, L.crownTopY]
  ], 20);
  const crownCollar = markNamedPart(makeMesh('camera_crown_collar', crownGeo, matDark));
  animGroup.add(crownCollar);
  crownGeo.dispose();

  const domePairs = [];
  const domeSteps = 12;
  for (let i = 0; i <= domeSteps; i++) {
    const phi = (i / domeSteps) * (Math.PI * 0.52);
    const rx = Math.sin(phi) * L.rDome;
    const ry = L.domeCenterY - Math.cos(phi) * L.rDome;
    domePairs.push([rx, ry]);
  }
  const domeGeo = makeLatheProfile(domePairs, 24);
  const domeMesh = markNamedPart(makeMesh('camera_dome_glass', domeGeo, matDomeGlass, false));
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const shroudGeo = makeLatheProfile([
    [0, L.domeCenterY + 0.022 * S],
    [L.rInner * 1.08, L.domeCenterY + 0.022 * S],
    [L.rInner * 1.08, L.domeCenterY - 0.004 * S],
    [L.rInner * 0.96, L.domeCenterY - 0.004 * S],
    [L.rInner * 0.96, L.domeCenterY + 0.012 * S],
    [0, L.domeCenterY + 0.012 * S]
  ], 20);
  const innerShroud = makeMesh('camera_inner_shroud', shroudGeo, matDark);
  animGroup.add(innerShroud);
  shroudGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.010 * S, 0.014 * S, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bx = Math.cos(ang) * (L.rBezel - 0.006 * S);
    const bz = Math.sin(ang) * (L.rBezel - 0.006 * S);
    const bolt = makeMesh(`camera_tamper_bolt_${i + 1}`, boltGeo, matMetal);
    bolt.position.set(bx, L.domeCenterY - 0.008 * S, bz);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const ventGeoL = makeRecessedPanel(0.024 * S, L.housingH * 0.48, L.rHousing * 0.62, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '+x' });
  const ventL = makeMesh('camera_vent_l', ventGeoL, matDark);
  ventL.position.set(L.rHousing - 0.004 * S, L.housingBotY + L.housingH * 0.52, 0);
  animGroup.add(ventL);
  ventGeoL.dispose();

  const ventGeoR = makeRecessedPanel(0.024 * S, L.housingH * 0.48, L.rHousing * 0.62, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '-x' });
  const ventR = makeMesh('camera_vent_r', ventGeoR, matDark);
  ventR.position.set(-(L.rHousing - 0.004 * S), L.housingBotY + L.housingH * 0.52, 0);
  animGroup.add(ventR);
  ventGeoR.dispose();

  const statusBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.022 * S, 0.006 * S, 2, smoothVal));
  const statusBezel = markNamedPart(makeMesh('camera_status_bezel', statusBezelGeo, matDark));
  statusBezel.position.set(0, L.housingBotY + L.housingH * 0.34, L.rHousing + 0.003 * S);
  const statusLed = makeMesh('camera_status_led', new THREE.SphereGeometry(0.0075 * S, 8, 6), matLed, false);
  statusLed.position.set(0, L.housingBotY + L.housingH * 0.34, L.rHousing + 0.014 * S);
  animGroup.add(statusBezel, statusLed);
  statusBezelGeo.dispose();

  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.064 * S, 0.046 * S, 0.010 * S, 2, smoothVal));
  const jBox = markNamedPart(makeMesh('camera_junction_box', jBoxGeo, matDark));
  jBox.position.set(0, L.housingBotY + L.housingH * 0.54, -(L.rHousing + 0.010 * S));
  animGroup.add(jBox);
  jBoxGeo.dispose();

  const glandGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.018 * S, 0.012 * S], [0.014 * S, 0.028 * S], [0, 0.028 * S]
  ], 8);
  const cableGland = makeMesh('camera_cable_gland', glandGeo, matTrim);
  cableGland.rotation.z = -Math.PI * 0.5;
  cableGland.position.set(0.032 * S, L.housingBotY + L.housingH * 0.54, -(L.rHousing + 0.014 * S));
  animGroup.add(cableGland);
  glandGeo.dispose();

  if (L.hasGlareHood) {
    const hoodPts = [];
    const hoodSegs = 12;
    const rHoodOut = L.rBezel + 0.024 * S;
    const rHoodIn = L.rBezel - 0.004 * S;
    for (let i = 0; i <= hoodSegs; i++) {
      const a = -Math.PI * 0.42 + (i / hoodSegs) * (Math.PI * 0.84);
      hoodPts.push([Math.sin(a) * rHoodOut, Math.cos(a) * rHoodOut]);
    }
    for (let i = hoodSegs; i >= 0; i--) {
      const a = -Math.PI * 0.42 + (i / hoodSegs) * (Math.PI * 0.84);
      hoodPts.push([Math.sin(a) * rHoodIn, Math.cos(a) * rHoodIn]);
    }
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, 0.056 * S, 0.006 * S, {
      axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 2
    }));
    const glareHood = markNamedPart(makeMesh('camera_glare_hood', hoodGeo, matBody));
    glareHood.position.set(0, L.domeCenterY + 0.014 * S, 0);
    animGroup.add(glareHood);
    hoodGeo.dispose();

    const hoodTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBezel * 0.64, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.6));
    const hoodTrim = makeMesh('camera_hood_trim', hoodTrimGeo, matTrim);
    hoodTrim.position.set(0, L.domeCenterY + 0.044 * S, L.rBezel + 0.014 * S);
    animGroup.add(hoodTrim);
    hoodTrimGeo.dispose();

    const micPodGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.021 * S, 0.018 * S], [0.016 * S, 0.036 * S], [0, 0.036 * S]
    ], 10);
    const micPod = markNamedPart(makeMesh('camera_mic_pod', micPodGeo, matMetal));
    micPod.position.set(-L.rHousing * 0.86, L.housingTopY - 0.012 * S, L.rHousing * 0.42);
    animGroup.add(micPod);
    micPodGeo.dispose();
  }

  let portPos = [0.056 * S, L.housingBotY + L.housingH * 0.54, -(L.rHousing + 0.014 * S)];
  let wallPlateMesh = null;

  if (L.hasWallBracket) {
    const armPts = [
      [0, L.crownTopY - 0.014 * S, 0],
      [0, L.crownTopY + 0.068 * S, -0.005 * S],
      [0, L.armRiseY, -0.045 * S],
      [0, L.armRiseY, L.wallPlateZ + 0.010 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.036 * S, 0.032 * S, 0.030 * S, 0.034 * S], 18, 12, {
      profile: 'round', capEnds: true
    });
    const pendantArm = markNamedPart(makeMesh('camera_pendant_arm', armGeo, matBody));
    animGroup.add(pendantArm);
    armGeo.dispose();

    const armCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.050 * S, 0.018 * S], [0.042 * S, 0.030 * S], [0, 0.030 * S]
    ], 14));
    const armCollar = makeMesh('camera_arm_collar', armCollarGeo, matTrim);
    armCollar.position.set(0, L.crownTopY - 0.004 * S, 0);
    animGroup.add(armCollar);
    armCollarGeo.dispose();

    const wpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallPlateW, L.wallPlateH, L.wallPlateD, 0.010 * S, 2, smoothVal));
    wallPlateMesh = markNamedPart(makeMesh('camera_wall_plate', wpGeo, matBody));
    wallPlateMesh.position.set(0, L.armRiseY - 0.016 * S, L.wallPlateZ);
    animGroup.add(wallPlateMesh);
    wpGeo.dispose();

    const wpTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallPlateW * 0.72, L.wallPlateH * 0.64, 0.016 * S, 0.006 * S, 1, 2.6));
    const wpTrim = makeMesh('camera_wall_trim', wpTrimGeo, matTrim);
    wpTrim.position.set(0, L.armRiseY - 0.016 * S, L.wallPlateZ + L.wallPlateD * 0.5 + 0.004 * S);
    animGroup.add(wpTrim);
    wpTrimGeo.dispose();

    makeStrutBetween(
      'camera_wall_gusset',
      [0, L.armRiseY - 0.072 * S, L.wallPlateZ + 0.012 * S],
      [0, L.armRiseY - 0.008 * S, L.wallPlateZ + 0.095 * S],
      [0.016 * S, 0.013 * S],
      matDark,
      { parent: animGroup, embed: 0.014 * S }
    );

    const wBoltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.016 * S, 6);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const wb = makeMesh(`camera_wall_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, wBoltGeo, matMetal);
        wb.rotation.x = Math.PI * 0.5;
        wb.position.set(
          sx * (L.wallPlateW * 0.5 - 0.024 * S),
          L.armRiseY - 0.016 * S + sy * (L.wallPlateH * 0.5 - 0.026 * S),
          L.wallPlateZ + L.wallPlateD * 0.5 + 0.005 * S
        );
        animGroup.add(wb);
      }
    }
    wBoltGeo.dispose();

    const rearConduitGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.024 * S, 0.016 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]
    ], 10);
    const rearConduit = makeMesh('camera_rear_conduit', rearConduitGeo, matDark);
    rearConduit.rotation.x = -Math.PI * 0.5;
    rearConduit.position.set(0, L.armRiseY - 0.016 * S, L.wallPlateZ - L.wallPlateD * 0.5);
    animGroup.add(rearConduit);
    rearConduitGeo.dispose();

    portPos = [0, L.armRiseY - 0.016 * S, L.wallPlateZ - L.wallPlateD * 0.5 - 0.030 * S];
  } else {
    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.crownTopY - 0.008 * S],
      [L.rBezel * 1.12, L.crownTopY - 0.008 * S],
      [L.rBezel * 1.14, L.crownTopY + 0.010 * S],
      [L.rBezel * 1.06, L.crownTopY + 0.022 * S],
      [0, L.crownTopY + 0.022 * S]
    ], 24));
    const ceilingFlange = markNamedPart(makeMesh('camera_ceiling_flange', flangeGeo, matTrim));
    animGroup.add(ceilingFlange);
    flangeGeo.dispose();

    const finGeo = makeRoundedBox(0.014 * S, 0.018 * S, L.rCrown * 0.92, 0.004 * S, 1, 2.4);
    for (let fi = -2; fi <= 2; fi++) {
      const fin = makeMesh(`camera_heatsink_fin_${fi + 3}`, finGeo, matDark);
      fin.position.set(fi * 0.034 * S, L.crownTopY + 0.024 * S, 0);
      animGroup.add(fin);
    }
    finGeo.dispose();

    portPos = [0, L.crownTopY + 0.028 * S, 0];
  }

  const matPlaqueDecal = makeCanvasDecal('mat_camera_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5EFE0';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MUSEUM SEC-04', w * 0.5, h * 0.48, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('PTZ-4K // GALLERY', w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });

  if (wallPlateMesh) {
    mountSurfaceDecal('camera_asset_plaque', wallPlateMesh, matPlaqueDecal, [L.wallPlateW * 0.62, L.wallPlateH * 0.24], {
      face: '+z',
      offsetUV: [0, -L.wallPlateH * 0.30],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  } else {
    mountSurfaceDecal('camera_asset_plaque', jBox, matPlaqueDecal, [0.056 * S, 0.028 * S], {
      face: '-z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.domeCenterY + 0.008 * S, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 3.5, spinAxis: 'y' }
  }));
  const panOffset = makeOffsetGroup(turretYaw, 'pan_preview_offset', { rot: [0, 0.24, 0] });

  const gimbalDeckGeo = makeLatheProfile([
    [0, 0.006 * S], [L.rInner * 0.76, 0.006 * S], [L.rInner * 0.78, -0.012 * S], [0, -0.012 * S]
  ], 16);
  const gimbalDeck = markNamedPart(makeMesh('camera_gimbal_deck', gimbalDeckGeo, matDark));
  panOffset.add(gimbalDeck);
  gimbalDeckGeo.dispose();

  const yokeHalfW = L.rLens + 0.018 * S;
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.054 * S, 0.038 * S, 0.005 * S, 1, 2.5));
  const trunGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.022 * S, 10);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const yokeArm = makeMesh(`camera_yoke_${tag}`, yokeGeo, matMetal);
    yokeArm.position.set(sgn * yokeHalfW, -0.026 * S, 0);
    const trun = makeMesh(`camera_trunnion_${tag}`, trunGeo, matTrim);
    trun.rotation.z = Math.PI * 0.5;
    trun.position.set(sgn * (yokeHalfW + 0.004 * S), -0.044 * S, 0);
    panOffset.add(yokeArm, trun);
  }
  yokeGeo.dispose();
  trunGeo.dispose();

  const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', panOffset, [0, -0.044 * S, 0], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-15, 75] }
  }));
  const tiltOffset = makeOffsetGroup(barrelPitch, 'tilt_preview_offset', { rot: [0.44, 0, 0] });

  const lensBodyGeo = makeLatheProfile([
    [0, -L.lensLen * 0.42],
    [L.rLens * 0.88, -L.lensLen * 0.42],
    [L.rLens * 1.04, -L.lensLen * 0.18],
    [L.rLens * 1.04, L.lensLen * 0.34],
    [L.rLens * 0.92, L.lensLen * 0.58],
    [0, L.lensLen * 0.58]
  ], 18);
  const lensBody = markNamedPart(makeMesh('camera_lens_body', lensBodyGeo, matDark));
  lensBody.rotation.x = Math.PI * 0.5;
  tiltOffset.add(lensBody);
  lensBodyGeo.dispose();

  const focusRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rLens * 0.90, L.lensLen * 0.22],
    [L.rLens * 1.12, L.lensLen * 0.24],
    [L.rLens * 1.12, L.lensLen * 0.44],
    [L.rLens * 0.90, L.lensLen * 0.46]
  ], 18));
  const focusRing = markNamedPart(makeMesh('camera_focus_ring', focusRingGeo, matTrim));
  focusRing.rotation.x = Math.PI * 0.5;
  tiltOffset.add(focusRing);
  focusRingGeo.dispose();

  const lensBezelGeo = makeLatheProfile([
    [L.rLens * 0.56, L.lensLen * 0.52],
    [L.rLens * 0.94, L.lensLen * 0.52],
    [L.rLens * 0.94, L.lensLen * 0.64],
    [L.rLens * 0.62, L.lensLen * 0.64],
    [L.rLens * 0.56, L.lensLen * 0.52]
  ], 16);
  const lensBezel = makeMesh('camera_lens_bezel', lensBezelGeo, matMetal);
  lensBezel.rotation.x = Math.PI * 0.5;
  tiltOffset.add(lensBezel);
  lensBezelGeo.dispose();

  const lensGlassGeo = new THREE.SphereGeometry(L.rLens * 0.60, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.45);
  const lensGlass = markNamedPart(makeMesh('camera_lens_glass', lensGlassGeo, matLensGlass, false));
  lensGlass.rotation.x = Math.PI * 0.5;
  lensGlass.position.set(0, 0, L.lensLen * 0.42);
  tiltOffset.add(lensGlass);
  lensGlassGeo.dispose();

  const irLedGeo = new THREE.SphereGeometry(0.0045 * S, 6, 6);
  const rIrRing = L.rLens * 0.78;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const irLed = makeMesh(`camera_ir_led_${i + 1}`, irLedGeo, matIr, false);
    irLed.position.set(Math.cos(ang) * rIrRing, Math.sin(ang) * rIrRing, L.lensLen * 0.63);
    tiltOffset.add(irLed);
  }
  irLedGeo.dispose();

  addSocket('turret_muzzle', tiltOffset, [0, 0, L.lensLen * 0.66], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('port_a', animGroup, portPos, [0, 0, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([housingBody, bezelRing, crownCollar], {
    name: 'col_camera_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(domeMesh, {
    name: 'col_camera_dome',
    type: 'sphere',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (wallPlateMesh) {
    addAutoCollider(wallPlateMesh, {
      name: 'col_camera_wall_mount',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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