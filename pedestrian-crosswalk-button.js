// Asset: pedestrian_crosswalk_button | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (prismatic button plunger) | Pivot: bottom-center

export const meta = {
  id: 'pedestrian_crosswalk_button',
  name: 'Pedestrian Crosswalk Button',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_button', 'civic_signage', 'customizable_colorway'],
  sceneTags: ['crosswalk', 'pedestrian', 'button', 'traffic', 'street', 'signage', 'urban', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Center of tactile push-button face for interaction ring or status VFX',
    top_stack: 'Top crown of bollard cap or signal head for perched birds, beacons, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civic_yellow',
      options: ['civic_yellow', 'metro_slate', 'vintage_green']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.05,
      max: 1.85,
      step: 0.05
    },
    hasWalkSignalHead: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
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
      label: 'Civic Yellow Crosswalk Post',
      values: { colorway: 'civic_yellow', accentColor: '', postHeight: 1.45, hasWalkSignalHead: true, pressAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Metro Bollard',
      values: { colorway: 'metro_slate', accentColor: '', postHeight: 1.05, hasWalkSignalHead: false, pressAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Downtown Signal Post',
      values: { colorway: 'civic_yellow', accentColor: '', postHeight: 1.85, hasWalkSignalHead: true, pressAmount: 0.5, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Active Night Crosswalk',
      values: { colorway: 'metro_slate', accentColor: '#00E5FF', postHeight: 1.50, hasWalkSignalHead: true, pressAmount: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vintage Park Bollard',
      values: { colorway: 'vintage_green', accentColor: '#FF9E2C', postHeight: 1.25, hasWalkSignalHead: false, pressAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'traffic_signal_pole',
    'street_bollard_post',
    'pedestrian_zebra_sign',
    'sidewalk_trash_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civic_yellow', 'metro_slate', 'vintage_green'], 'civic_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 1.05, 1.85, 1.45);
  const hasWalkSignalHead = options.hasWalkSignalHead !== undefined ? Boolean(options.hasWalkSignalHead) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasWalkSignalHead, pressAmount, nightMode, scale: scaleVal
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
    civic_yellow:  { housing: '#F0B429', post: '#9AA6B4', dark: '#343B46', chrome: '#CFD8E3', signBg: '#F4F7FA', led: '#FF3B30', walk: '#2ECC71' },
    metro_slate:   { housing: '#4C566A', post: '#7B8794', dark: '#262B33', chrome: '#D8E0EA', signBg: '#EDF2F7', led: '#00E5FF', walk: '#00E5FF' },
    vintage_green: { housing: '#2F6F4E', post: '#4A5D52', dark: '#2A332E', chrome: '#D4B46A', signBg: '#F6F1E3', led: '#FF9E2C', walk: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.civic_yellow;
  const ledHex = resolveHex(accentColor, pal.led);
  const walkHex = resolveHex(accentColor, pal.walk);
  const isTriggered = pressAmount >= 0.4;

  const S = scaleVal;
  const postH = postHeight * S;
  const rFlange = 0.145 * S;
  const flangeH = 0.036 * S;
  const collarH = 0.068 * S;
  const rPost = 0.056 * S;
  const rBolt = 0.015 * S;
  const rLed = 0.016 * S;
  const rButton = 0.044 * S;
  const rConduit = 0.014 * S;

  const boxW = 0.155 * S;
  const boxH = 0.275 * S;
  const boxD = 0.092 * S;
  const boxY = Math.min(0.92 * S, postH * 0.62);
  const boxCenterZ = rPost + boxD * 0.5 - 0.016 * S;
  const boxFrontZ = boxCenterZ + boxD * 0.5;
  const buttonY = boxY - 0.032 * S;
  const buttonStroke = 0.016 * S;

  const signW = 0.175 * S;
  const signH = 0.215 * S;
  const signD = 0.016 * S;
  const signY = boxY + boxH * 0.5 + signH * 0.5 + 0.035 * S;
  const signCenterZ = rPost + 0.022 * S;

  const junctionW = 0.115 * S;
  const junctionH = 0.145 * S;
  const junctionD = 0.068 * S;
  const junctionY = boxY - 0.015 * S;
  const junctionCenterZ = -(rPost + junctionD * 0.5 - 0.015 * S);

  const signalW = 0.24 * S;
  const signalH = 0.26 * S;
  const signalD = 0.14 * S;
  const signalY = Math.max(postH - 0.02 * S, signY + signH * 0.5 + signalH * 0.5 + 0.045 * S);
  const signalCenterZ = rPost + signalD * 0.5 + 0.018 * S;

  const smooth = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const L = strictLayout({
    S, postH, rFlange, flangeH, collarH, rPost, rBolt, rLed, rButton, rConduit,
    boxW, boxH, boxD, boxY, boxCenterZ, boxFrontZ, buttonY, buttonStroke,
    signW, signH, signD, signY, signCenterZ,
    junctionW, junctionH, junctionD, junctionY, junctionCenterZ,
    signalW, signalH, signalD, signalY, signalCenterZ, smooth,
    hasWalkSignalHead: hasWalkSignalHead ? 1 : 0
  });

  const matHousing = makeMat('mat_crosswalk_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.35,
    weathering: roleProfile.weatheringPreset
  });
  const matPost = makeMat('mat_crosswalk_post', 'metal_hardware', {
    color: pal.post, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matDark = makeMat('mat_crosswalk_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.56, metalness: 0.32, hdrMetalness: 0.65,
    microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_crosswalk_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_crosswalk_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSignBack = makeMat('mat_crosswalk_sign_plate', 'secondary_trim', {
    color: pal.signBg, roughness: 0.48, metalness: 0.14
  });
  const matLed = makeMat('mat_crosswalk_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: (nightMode || isTriggered) ? 1.45 : 0.25,
    dayEmissive: ledHex, dayEmissiveIntensity: isTriggered ? 1.15 : 0.25,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matHalo = makeMat('mat_crosswalk_halo', 'emissive_core', {
    color: walkHex, roughness: 0.16, metalness: 0.12,
    emissive: walkHex, emissiveIntensity: nightMode ? 1.10 : (isTriggered ? 0.75 : 0.12),
    dayEmissive: walkHex, dayEmissiveIntensity: isTriggered ? 0.75 : 0.12,
    nightEmissive: walkHex, nightEmissiveIntensity: 1.20,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_crosswalk_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civic_yellow;
    const lHex = rHex(applied.accentColor, p.led);
    const wHex = rHex(applied.accentColor, p.walk);
    const pressed = Number(applied.pressAmount || 0) >= 0.4;
    if (matByName.mat_crosswalk_housing) matByName.mat_crosswalk_housing.color.set(p.housing);
    if (matByName.mat_crosswalk_post) matByName.mat_crosswalk_post.color.set(p.post);
    if (matByName.mat_crosswalk_dark) matByName.mat_crosswalk_dark.color.set(p.dark);
    if (matByName.mat_crosswalk_chrome) matByName.mat_crosswalk_chrome.color.set(p.chrome);
    if (matByName.mat_crosswalk_sign_plate) matByName.mat_crosswalk_sign_plate.color.set(p.signBg);
    if (matByName.mat_crosswalk_led) {
      matByName.mat_crosswalk_led.color.set(lHex);
      setDayEmissive(matByName.mat_crosswalk_led, lHex, pressed ? 1.15 : 0.25);
      setNightEmissive(matByName.mat_crosswalk_led, lHex, 1.55);
    }
    if (matByName.mat_crosswalk_halo) {
      matByName.mat_crosswalk_halo.color.set(wHex);
      setDayEmissive(matByName.mat_crosswalk_halo, wHex, pressed ? 0.75 : 0.12);
      setNightEmissive(matByName.mat_crosswalk_halo, wHex, 1.20);
    }
    if (matByName.mat_signal_screen_decal) {
      setDayEmissive(matByName.mat_signal_screen_decal, '#FFFFFF', 0.42);
      setNightEmissive(matByName.mat_signal_screen_decal, '#FFFFFF', 1.25);
    }
  });

  // 1. Base Flange, Gasket, Anchor Bolts & Vertical Bollard Post
  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, L.flangeH * 0.65],
    [L.rFlange * 0.90, L.flangeH],
    [0, L.flangeH]
  ], 16);
  const flangeMesh = markNamedPart(makeMesh('base_flange', flangeGeo, matDark));
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [0, L.flangeH - 0.004 * S],
    [L.rFlange * 0.76, L.flangeH - 0.004 * S],
    [L.rFlange * 0.76, L.flangeH + 0.010 * S],
    [L.rFlange * 0.70, L.flangeH + 0.014 * S],
    [0, L.flangeH + 0.014 * S]
  ], 16);
  animGroup.add(makeMesh('base_gasket', gasketGeo, matRubber));
  gasketGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, L.flangeH + 0.006 * S],
    [L.rPost * 1.48, L.flangeH + 0.006 * S],
    [L.rPost * 1.42, L.flangeH + L.collarH * 0.55],
    [L.rPost * 1.18, L.flangeH + L.collarH],
    [0, L.flangeH + L.collarH]
  ], 16);
  const collarMesh = markNamedPart(makeMesh('post_collar', collarGeo, matDark));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.024 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`anchor_bolt_${i + 1}`, boltGeo, matChrome);
    bolt.position.set(Math.cos(ang) * L.rFlange * 0.78, L.flangeH + 0.008 * S, Math.sin(ang) * L.rFlange * 0.78);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const postGeo = makeLatheProfile([
    [0, L.flangeH + 0.01 * S],
    [L.rPost * 1.03, L.flangeH + 0.01 * S],
    [L.rPost, L.flangeH + L.collarH + 0.08 * S],
    [L.rPost * 0.96, L.postH - 0.02 * S],
    [0, L.postH - 0.02 * S]
  ], 18);
  const postMesh = markNamedPart(makeMesh('main_post', postGeo, matPost));
  animGroup.add(postMesh);
  postGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, L.postH - 0.028 * S],
    [L.rPost * 1.12, L.postH - 0.028 * S],
    [L.rPost * 1.14, L.postH - 0.004 * S],
    [L.rPost * 0.82, L.postH + 0.022 * S],
    [0, L.postH + 0.028 * S]
  ], 18);
  const capMesh = markNamedPart(makeMesh('post_cap', capGeo, matDark));
  animGroup.add(capMesh);
  capGeo.dispose();

  // 2. Crosswalk Push-Button Housing & Mounting Clamps
  const clampBandGeo = makeLatheProfile([
    [L.rPost * 0.94, -0.014 * S],
    [L.rPost * 1.16, -0.014 * S],
    [L.rPost * 1.16, 0.014 * S],
    [L.rPost * 0.94, 0.014 * S],
    [L.rPost * 0.94, -0.014 * S]
  ], 18);
  for (const [idx, cy] of [[1, L.boxY + L.boxH * 0.32], [2, L.boxY - L.boxH * 0.32]]) {
    const band = makeMesh(`housing_clamp_${idx}`, clampBandGeo, matChrome);
    band.position.set(0, cy, 0);
    animGroup.add(band);
  }
  clampBandGeo.dispose();

  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.018 * S, 2, L.smooth, 0.96));
  const housingMesh = markNamedPart(makeMesh('button_housing', housingGeo, matHousing));
  housingMesh.position.set(0, L.boxY, L.boxCenterZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.boxD * 0.45, 0],
    [L.boxD * 0.56, -0.016 * S],
    [L.boxD * 0.56, 0.012 * S],
    [-L.boxD * 0.45, 0.036 * S]
  ], L.boxW * 1.04, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const browMesh = markNamedPart(makeMesh('housing_rain_brow', browGeo, matHousing));
  browMesh.position.set(0, L.boxY + L.boxH * 0.5 - 0.008 * S, L.boxCenterZ + 0.006 * S);
  animGroup.add(browMesh);
  browGeo.dispose();

  // Recessed circular bezel cup for tactile push button
  const bezelGeo = makeLatheProfile([
    [0, 0],
    [L.rButton * 1.38, 0],
    [L.rButton * 1.38, 0.018 * S],
    [L.rButton * 1.18, 0.026 * S],
    [L.rButton * 1.04, 0.024 * S],
    [L.rButton * 1.02, 0.008 * S],
    [0, 0.008 * S]
  ], 20);
  const bezelMesh = markNamedPart(makeMesh('button_bezel', bezelGeo, matDark));
  bezelMesh.rotation.x = Math.PI / 2;
  bezelMesh.position.set(0, L.buttonY, L.boxFrontZ - 0.008 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  // Speaker grille louvres above LED
  const louvreGeo = makeRoundedBox(L.boxW * 0.58, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const louvre = makeMesh(`speaker_louvre_${i + 1}`, louvreGeo, matDark);
    louvre.position.set(0, L.boxY + L.boxH * 0.34 - i * 0.017 * S, L.boxFrontZ + 0.002 * S);
    animGroup.add(louvre);
  }
  louvreGeo.dispose();

  // Indicator LED bezel & glowing lens
  const ledBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rLed * 1.42, 0],
    [L.rLed * 1.30, 0.014 * S],
    [0, 0.014 * S]
  ], 14);
  const ledBezel = makeMesh('wait_led_bezel', ledBezelGeo, matDark);
  ledBezel.rotation.x = Math.PI / 2;
  ledBezel.position.set(0, L.boxY + L.boxH * 0.14, L.boxFrontZ - 0.003 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(L.rLed, 14, 10);
  const ledLens = markNamedPart(makeMesh('wait_led_lens', ledLensGeo, matLed, false));
  ledLens.scale.set(1, 1, 0.65);
  ledLens.position.set(0, L.boxY + L.boxH * 0.14, L.boxFrontZ + 0.009 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // Tactile raised arrow bar below button
  const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.040 * S, -0.009 * S],
    [0.014 * S, -0.009 * S],
    [0.014 * S, -0.020 * S],
    [0.044 * S, 0],
    [0.014 * S, 0.020 * S],
    [0.014 * S, 0.009 * S],
    [-0.040 * S, 0.009 * S]
  ], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }));
  const arrowMesh = markNamedPart(makeMesh('tactile_arrow', arrowGeo, matChrome));
  arrowMesh.position.set(0, L.boxY - L.boxH * 0.36, L.boxFrontZ + 0.004 * S);
  animGroup.add(arrowMesh);
  arrowGeo.dispose();

  // Housing faceplate corner rivets
  const screwGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.012 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`housing_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matChrome);
      screw.rotation.x = Math.PI / 2;
      screw.position.set(sx * (L.boxW * 0.39), L.boxY + sy * (L.boxH * 0.40), L.boxFrontZ + 0.001 * S);
      animGroup.add(screw);
    }
  }
  screwGeo.dispose();

  // 3. Articulated Prismatic Push-Button Plunger (Zeroed Rest Pose)
  const buttonPivot = markNamedPart(mountPivotAtLocal('drawer_button_pivot', animGroup, [0, L.buttonY, L.boxFrontZ + 0.012 * S], {
    role: 'push_button_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.buttonStroke, 0] },
    defaultOpenRatio: pressAmount
  }));
  const buttonOffset = makeOffsetGroup(buttonPivot, 'button_press_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, -pressAmount * L.buttonStroke]
  });

  const plungerGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rButton * 0.94, -0.014 * S],
    [L.rButton * 0.94, 0.016 * S],
    [L.rButton * 0.80, 0.022 * S],
    [L.rButton * 0.32, 0.017 * S],
    [0, 0.016 * S]
  ], 22);
  const plungerMesh = markNamedPart(makeMesh('button_plunger', plungerGeo, matChrome));
  plungerMesh.rotation.x = Math.PI / 2;
  buttonOffset.add(plungerMesh);
  plungerGeo.dispose();

  const haloGeo = new THREE.TorusGeometry(L.rButton * 0.97, 0.0055 * S, 8, 22);
  const haloMesh = makeMesh('button_halo_ring', haloGeo, matHalo, false);
  haloMesh.position.set(0, 0, 0.008 * S);
  buttonOffset.add(haloMesh);
  haloGeo.dispose();

  // 4. Instruction Sign Plate & Decal above Housing
  const signBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.007 * S, 1, 2.8));
  const signMesh = markNamedPart(makeMesh('instruction_sign_plate', signBackGeo, matSignBack));
  signMesh.position.set(0, L.signY, L.signCenterZ);
  animGroup.add(signMesh);
  signBackGeo.dispose();

  const signClampGeo = makeRoundedBox(L.rPost * 2.15, 0.020 * S, L.rPost * 1.95, 0.005 * S, 1, 2.6);
  for (const [idx, sy] of [[1, L.signY + L.signH * 0.28], [2, L.signY - L.signH * 0.28]]) {
    const sc = makeMesh(`sign_clamp_${idx}`, signClampGeo, matDark);
    sc.position.set(0, sy, 0.010 * S);
    animGroup.add(sc);
  }
  signClampGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_crosswalk_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = '#1E242B';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.fillText('PUSH BUTTON', w * 0.5, 92, w - 72);
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.fillText('FOR WALK', w * 0.5, 144, w - 72);

    // Stylized walking pedestrian icon
    ctx2d.fillStyle = '#1E242B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 212, 24, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.lineWidth = 20;
    ctx2d.lineCap = 'round';
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 242);
    ctx2d.lineTo(w * 0.48, 326);
    ctx2d.moveTo(w * 0.49, 266);
    ctx2d.lineTo(w * 0.34, 304);
    ctx2d.moveTo(w * 0.49, 266);
    ctx2d.lineTo(w * 0.66, 294);
    ctx2d.moveTo(w * 0.48, 326);
    ctx2d.lineTo(w * 0.36, 396);
    ctx2d.moveTo(w * 0.48, 326);
    ctx2d.lineTo(w * 0.64, 392);
    ctx2d.stroke();

    // Directional yellow accent bar + arrow
    ctx2d.fillStyle = '#F0B429';
    ctx2d.fillRect(42, h - 94, w - 84, 54);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('CROSSING  \u2192', w * 0.5, h - 55, w - 104);
  }, { width: 512, height: 512, roughness: 0.46, metalness: 0.08 });

  mountSurfaceDecal('sign_front_decal', signMesh, matSignDecal, [L.signW * 0.92, L.signH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rear Electrical Junction Box & Flexible Conduit (Back-3/4 Polish)
  const junctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.junctionW, L.junctionH, L.junctionD, 0.012 * S, 1, 2.6));
  const junctionMesh = markNamedPart(makeMesh('rear_junction_box', junctionGeo, matDark));
  junctionMesh.position.set(0, L.junctionY, L.junctionCenterZ);
  animGroup.add(junctionMesh);
  junctionGeo.dispose();

  const junctionPlateGeo = makeRoundedBox(L.junctionW * 0.78, L.junctionH * 0.76, 0.012 * S, 0.004 * S, 1, 2.5);
  const junctionPlate = makeMesh('rear_junction_cover', junctionPlateGeo, matPost);
  junctionPlate.position.set(0, L.junctionY, L.junctionCenterZ - L.junctionD * 0.5 - 0.004 * S);
  animGroup.add(junctionPlate);
  junctionPlateGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [0, L.junctionY - L.junctionH * 0.42, L.junctionCenterZ],
    [0, L.junctionY - L.junctionH * 0.85, L.junctionCenterZ * 0.92],
    [0.042 * S, L.junctionY - L.junctionH * 0.95, 0],
    [0, L.boxY - L.boxH * 0.62, L.boxCenterZ * 0.82],
    [0, L.boxY - L.boxH * 0.42, L.boxCenterZ]
  ], L.rConduit, 18, 10);
  const conduitMesh = markNamedPart(makeMesh('conduit_pipe', conduitGeo, matRubber));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 6. Optional Upper Pedestrian Walk Signal Head (Structure Knob)
  let topSocketY = L.postH + 0.028 * S;
  let topSocketZ = 0;

  if (hasWalkSignalHead) {
    const signalArm = makeStrutBetween(
      'signal_mount_arm',
      [0, L.signalY - 0.02 * S, 0],
      [0, L.signalY - 0.02 * S, L.signalCenterZ],
      0.022 * S,
      matDark,
      { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(signalArm);

    const signalHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signalW, L.signalH, L.signalD, 0.020 * S, 2, L.smooth, 0.96));
    const signalHousing = markNamedPart(makeMesh('walk_signal_housing', signalHousingGeo, matDark));
    signalHousing.position.set(0, L.signalY, L.signalCenterZ);
    animGroup.add(signalHousing);
    signalHousingGeo.dispose();

    const signalRecessGeo = makeRecessedPanel(L.signalW * 0.90, L.signalH * 0.88, 0.036 * S, 0.020 * S, 0.022 * S, 0.006 * S, { face: '+z' });
    const signalRecess = makeMesh('walk_signal_bezel', signalRecessGeo, matHousing);
    signalRecess.position.set(0, L.signalY, L.signalCenterZ + L.signalD * 0.5 + 0.006 * S);
    animGroup.add(signalRecess);
    signalRecessGeo.dispose();

    const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.015 * S, 0],
      [0.095 * S, -0.028 * S],
      [0.095 * S, -0.008 * S],
      [-0.015 * S, 0.022 * S]
    ], L.signalW * 0.94, 0.006 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    const visorMesh = markNamedPart(makeMesh('walk_signal_visor', visorGeo, matDark));
    visorMesh.position.set(0, L.signalY + L.signalH * 0.44, L.signalCenterZ + L.signalD * 0.5 + 0.012 * S);
    animGroup.add(visorMesh);
    visorGeo.dispose();

    const matSignalDecal = makeCanvasDecal('mat_signal_screen_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0F141A';
      ctx2d.fillRect(0, 0, w, h);

      // Subtle LED dot matrix backdrop
      ctx2d.fillStyle = '#1B222C';
      for (let gx = 24; gx < w - 16; gx += 28) {
        for (let gy = 24; gy < h - 16; gy += 28) {
          ctx2d.beginPath();
          ctx2d.arc(gx, gy, 3.2, 0, Math.PI * 2);
          ctx2d.fill();
        }
      }

      const showWalk = isTriggered || nightMode;
      const glowColor = showWalk ? walkHex : '#FF5A2C';
      ctx2d.fillStyle = glowColor;
      ctx2d.strokeStyle = glowColor;

      if (showWalk) {
        // Glowing WALK icon + countdown digits
        ctx2d.beginPath();
        ctx2d.arc(w * 0.34, 156, 26, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.lineWidth = 22;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.34, 192);
        ctx2d.lineTo(w * 0.32, 286);
        ctx2d.moveTo(w * 0.33, 218);
        ctx2d.lineTo(w * 0.19, 260);
        ctx2d.moveTo(w * 0.33, 218);
        ctx2d.lineTo(w * 0.48, 250);
        ctx2d.moveTo(w * 0.32, 286);
        ctx2d.lineTo(w * 0.21, 370);
        ctx2d.moveTo(w * 0.32, 286);
        ctx2d.lineTo(w * 0.45, 366);
        ctx2d.stroke();

        ctx2d.textAlign = 'center';
        ctx2d.font = 'bold 148px monospace';
        ctx2d.fillText('15', w * 0.72, 316, w * 0.44);
      } else {
        // Glowing WAIT / raised hand emblem
        ctx2d.beginPath();
        ctx2d.roundRect(w * 0.35, 224, w * 0.30, 140, 28);
        ctx2d.fill();
        for (let f = 0; f < 4; f++) {
          ctx2d.beginPath();
          ctx2d.roundRect(w * 0.35 + f * 39, 128 + (f === 0 || f === 3 ? 20 : 0), 28, 114, 14);
          ctx2d.fill();
        }
        ctx2d.beginPath();
        ctx2d.roundRect(w * 0.25, 250, 48, 28, 12);
        ctx2d.fill();
        ctx2d.textAlign = 'center';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('WAIT', w * 0.5, 434, w - 80);
      }
    }, {
      width: 512, height: 512,
      transparent: false,
      roughness: 0.22, metalness: 0.05,
      emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.25 : 0.42,
      dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
      nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.25
    });

    mountSurfaceDecal('walk_signal_screen', signalRecess, matSignalDecal, [L.signalW * 0.72, L.signalH * 0.70], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.018 * S,
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const signalGlassGeo = makeRoundedBox(L.signalW * 0.74, L.signalH * 0.72, 0.006 * S, 0.002 * S, 1, 2.5);
    const signalGlass = makeMesh('walk_signal_glass', signalGlassGeo, matGlass, false);
    signalGlass.position.set(0, L.signalY, L.signalCenterZ + L.signalD * 0.5 + 0.018 * S);
    animGroup.add(signalGlass);
    signalGlassGeo.dispose();

    const ribGeo = makeRoundedBox(0.016 * S, L.signalH * 0.72, 0.014 * S, 0.004 * S, 1, 2.4);
    for (const [rIdx, rx] of [[1, -L.signalW * 0.24], [2, L.signalW * 0.24]]) {
      const rib = makeMesh(`signal_rear_rib_${rIdx}`, ribGeo, matHousing);
      rib.position.set(rx, L.signalY, L.signalCenterZ - L.signalD * 0.5 - 0.004 * S);
      animGroup.add(rib);
    }
    ribGeo.dispose();

    topSocketY = L.signalY + L.signalH * 0.5;
    topSocketZ = L.signalCenterZ;
  }

  // 7. Sockets & Analytical Colliders
  addSocket('slot_1', buttonOffset, [0, 0, 0.022 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, topSocketZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_crosswalk_post',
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