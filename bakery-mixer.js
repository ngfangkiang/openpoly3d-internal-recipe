// Asset: bakery_mixer | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan tilt-head planetary bakery stand mixer with hollow stainless bowl, swappable whisk/hook/beater, splash guard, and illuminated speed control.

export const meta = {
  id: 'bakery_mixer',
  name: 'Artisan Bakery Stand Mixer',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'interactive_crafting', 'tilt_head_hinge', 'customizable_colorway'],
  sceneTags: ['bakery', 'kitchen', 'mixer', 'crafting', 'appliance', 'dough', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the stainless mixing bowl for dough, batter, or ingredient pickups',
    top_stack: 'Front motor attachment hub for pasta rollers, slicers, or small prop attachments',
    slot_1: 'Counter space beside the mixer base for flour scoops or measuring cups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pastel_cream',
      options: ['pastel_cream', 'cherry_red', 'mint_vintage', 'matte_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    attachmentType: {
      type: 'select',
      group: 'structure',
      default: 'wire_whisk',
      options: ['wire_whisk', 'dough_hook', 'flat_beater']
    },
    hasSplashGuardAndDough: {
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
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Cream Whisk',
      values: {
        colorway: 'pastel_cream',
        accentColor: '',
        attachmentType: 'wire_whisk',
        hasSplashGuardAndDough: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Cherry Paddle',
      values: {
        colorway: 'cherry_red',
        accentColor: '',
        attachmentType: 'flat_beater',
        hasSplashGuardAndDough: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Commercial Cobalt Dough Mixer',
      values: {
        colorway: 'matte_cobalt',
        accentColor: '',
        attachmentType: 'dough_hook',
        hasSplashGuardAndDough: true,
        openAmount: 0.6,
        nightMode: false,
        scale: 1.35
      }
    },
    night_or_state: {
      label: 'Midnight Mint Baker',
      values: {
        colorway: 'mint_vintage',
        accentColor: '#00E5FF',
        attachmentType: 'wire_whisk',
        hasSplashGuardAndDough: false,
        openAmount: 0.4,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Tilted Cherry Dough Hook',
      values: {
        colorway: 'cherry_red',
        accentColor: '#FF9E2C',
        attachmentType: 'dough_hook',
        hasSplashGuardAndDough: false,
        openAmount: 1.0,
        nightMode: false,
        scale: 1.15
      }
    }
  },
  relatedAssets: [
    'artisan_bread_oven',
    'wooden_rolling_pin_board',
    'flour_sack_cluster',
    'pastry_display_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pastel_cream', 'cherry_red', 'mint_vintage', 'matte_cobalt'], 'pastel_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const attachmentType = pick(options.attachmentType, ['wire_whisk', 'dough_hook', 'flat_beater'], 'wire_whisk');
  const hasSplashGuardAndDough = options.hasSplashGuardAndDough !== undefined ? Boolean(options.hasSplashGuardAndDough) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, attachmentType, hasSplashGuardAndDough, openAmount, nightMode, scale: scaleVal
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
    pastel_cream: { body: '#F4EAD5', trim: '#C8D2DC', brass: '#D4A24C', dark: '#3E4550', led: '#FF9E2C', dough: '#F2D6A2' },
    cherry_red:   { body: '#C93B4B', trim: '#D0D9E2', brass: '#E0B252', dark: '#363C46', led: '#FFCA3A', dough: '#F0D29C' },
    mint_vintage: { body: '#7EC4B2', trim: '#D4DCE4', brass: '#D4A24C', dark: '#3B444E', led: '#00E5FF', dough: '#F5DCB0' },
    matte_cobalt: { body: '#2F5FA8', trim: '#BCC6D2', brass: '#D9A74A', dark: '#2E343E', led: '#00E5FF', dough: '#EDD098' }
  };
  const pal = PALETTES[colorway] || PALETTES.pastel_cream;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.020 * S;
  const rFoot = 0.024 * S;
  const baseW = 0.34 * S;
  const baseD = 0.50 * S;
  const baseH = 0.064 * S;
  const baseTopY = footH + baseH;
  const bowlZ = 0.088 * S;
  const bowlBaseY = baseTopY + 0.010 * S;
  const rBowlBot = 0.092 * S;
  const rBowlMid = 0.142 * S;
  const rBowlTop = 0.148 * S;
  const bowlH = 0.212 * S;
  const colZ = -0.142 * S;
  const hingeY = 0.352 * S;
  const hingeZ = -0.132 * S;
  const headLen = 0.365 * S;
  const headCenterY = 0.070 * S;
  const headHalfW = 0.084 * S;
  const headHalfH = 0.074 * S;
  const beaterLocalZ = bowlZ - hingeZ;
  const rHub = 0.036 * S;
  const rShaft = 0.011 * S;

  const L = strictLayout({
    S, footH, rFoot, baseW, baseD, baseH, baseTopY,
    bowlZ, bowlBaseY, rBowlBot, rBowlMid, rBowlTop, bowlH,
    colZ, hingeY, hingeZ, headLen, headCenterY, headHalfW, headHalfH,
    beaterLocalZ, rHub, rShaft
  });

  const matBody = makeMat('mat_mixer_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.34,
    metalness: 0.12,
    clearcoat: 0.55,
    clearcoatRoughness: 0.18,
    hdrClearcoat: 0.72,
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matChrome = makeMat('mat_mixer_chrome', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_mixer_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matDarkMetal = makeMat('mat_mixer_dark', 'metal_hardware', {
    color: pal.dark,
    roughness: 0.48,
    metalness: 0.44,
    hdrMetalness: 0.76
  });
  const matRubber = makeMat('mat_mixer_rubber', 'secondary_trim', {
    color: '#2B3038',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matDough = makeMat('mat_mixer_dough', 'organic_skin', {
    color: pal.dough,
    roughness: 0.78,
    metalness: 0.0
  });
  const matGlass = makeMat('mat_mixer_splash', 'glass_clear', {
    color: '#D8EEF8',
    roughness: 0.12,
    metalness: 0.08,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_mixer_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pastel_cream;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_mixer_body) matByName.mat_mixer_body.color.set(p.body);
    if (matByName.mat_mixer_chrome) matByName.mat_mixer_chrome.color.set(p.trim);
    if (matByName.mat_mixer_brass) matByName.mat_mixer_brass.color.set(p.brass);
    if (matByName.mat_mixer_dark) matByName.mat_mixer_dark.color.set(p.dark);
    if (matByName.mat_mixer_dough) matByName.mat_mixer_dough.color.set(p.dough);
    if (matByName.mat_mixer_led) {
      matByName.mat_mixer_led.color.set(gHex);
      setDayEmissive(matByName.mat_mixer_led, gHex, 0.22);
      setNightEmissive(matByName.mat_mixer_led, gHex, 1.45);
    }
  });

  // 1. Rubber feet & sculpted horseshoe plinth base
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.96, L.footH * 0.65],
    [L.rFoot * 0.80, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 14);
  const footCoords = [
    [-L.baseW * 0.34, L.bowlZ + 0.08 * S],
    [L.baseW * 0.34, L.bowlZ + 0.08 * S],
    [-L.baseW * 0.28, -L.baseD * 0.36],
    [L.baseW * 0.28, -L.baseD * 0.36]
  ];
  for (const [idx, [fx, fz]] of footCoords.entries()) {
    const foot = makeMesh(`mixer_foot_${idx + 1}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const basePts = [
    [-L.baseW * 0.36, -L.baseD * 0.46],
    [L.baseW * 0.36, -L.baseD * 0.46],
    [L.baseW * 0.44, -L.baseD * 0.10],
    [L.baseW * 0.50, L.bowlZ + 0.04 * S],
    [L.baseW * 0.34, L.baseD * 0.48],
    [-L.baseW * 0.34, L.baseD * 0.48],
    [-L.baseW * 0.50, L.bowlZ + 0.04 * S],
    [-L.baseW * 0.44, -L.baseD * 0.10]
  ];
  const baseGeo = makeBeveledExtrude(basePts, L.baseH, 0.016 * S, {
    axis: 'y',
    cornerRadius: 0.048 * S,
    cornerSegments: 6,
    bevelSegments: 2
  });
  const baseMesh = markNamedPart(makeMesh('mixer_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const lockPlateGeo = makeLatheProfile([
    [0, 0],
    [L.rBowlBot + 0.022 * S, 0],
    [L.rBowlBot + 0.022 * S, 0.012 * S],
    [L.rBowlBot + 0.010 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 24);
  const lockPlate = markNamedPart(makeMesh('bowl_lock_plate', lockPlateGeo, matChrome));
  lockPlate.position.set(0, L.baseTopY - 0.004 * S, L.bowlZ);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  // 2. Sculpted rear column pedestal, tilt lock lever, rear vent grille & power cord
  const colPath = [
    [0, L.baseTopY - 0.016 * S, L.colZ - 0.018 * S],
    [0, L.baseTopY + 0.095 * S, L.colZ - 0.010 * S],
    [0, L.baseTopY + 0.195 * S, L.colZ + 0.004 * S],
    [0, L.hingeY + 0.016 * S, L.hingeZ]
  ];
  const colStations = [
    { t: 0.0, profile: 'rect', scaleX: 0.175 * S, scaleY: 0.165 * S },
    { t: 0.35, profile: 'rect', scaleX: 0.145 * S, scaleY: 0.140 * S },
    { t: 0.72, profile: 'rect', scaleX: 0.126 * S, scaleY: 0.122 * S },
    { t: 1.0, profile: 'rect', scaleX: 0.118 * S, scaleY: 0.112 * S }
  ];
  const colGeo = makeLoftSurface(colPath, colStations, {
    tubularSeg: 14,
    radialSeg: 18,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const colMesh = markNamedPart(makeMesh('mixer_column', colGeo, matBody));
  animGroup.add(colMesh);
  colGeo.dispose();

  const rearVentGeo = makeRecessedPanel(0.088 * S, 0.115 * S, 0.022 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('rear_vent_plate', rearVentGeo, matDarkMetal));
  rearVent.position.set(0, L.baseTopY + 0.125 * S, L.colZ - 0.072 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const slatGeo = makeRoundedBox(0.062 * S, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`rear_vent_slat_${i + 1}`, slatGeo, matChrome);
    slat.position.set(0, L.baseTopY + 0.088 * S + i * 0.024 * S, L.colZ - 0.078 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const grommetGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.014 * S], [0.011 * S, 0.026 * S], [0, 0.026 * S]
  ], 10);
  const grommet = makeMesh('power_cord_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(0, L.footH + L.baseH * 0.50, -L.baseD * 0.45);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0, L.footH + L.baseH * 0.50, -L.baseD * 0.46],
    [0.012 * S, L.footH + L.baseH * 0.28, -L.baseD * 0.52],
    [0.055 * S, L.footH * 0.55, -L.baseD * 0.54],
    [0.105 * S, L.footH * 0.48, -L.baseD * 0.48]
  ], 0.0075 * S, 14, 8);
  const cordMesh = makeMesh('power_cord_tail', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const tiltLockBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.024 * S, 0.058 * S, 0.005 * S, 1, 2.8));
  const tiltLockBase = makeMesh('tilt_lock_housing', tiltLockBaseGeo, matChrome);
  tiltLockBase.position.set(0.064 * S, L.hingeY - 0.055 * S, L.colZ + 0.012 * S);
  animGroup.add(tiltLockBase);
  tiltLockBaseGeo.dispose();

  const tiltLockKnob = makeMesh('tilt_lock_knob', new THREE.SphereGeometry(0.014 * S, 12, 10), matBrass);
  tiltLockKnob.position.set(0.080 * S, L.hingeY - 0.055 * S, L.colZ + 0.026 * S);
  animGroup.add(tiltLockKnob);

  // 3. True hollow stainless steel mixing bowl + side D-handle + optional dough & splash guard
  const bowlGeo = makeLatheProfile([
    [0, 0],
    [L.rBowlBot, 0],
    [L.rBowlBot * 1.18, L.bowlH * 0.14],
    [L.rBowlMid, L.bowlH * 0.54],
    [L.rBowlTop, L.bowlH * 0.94],
    [L.rBowlTop + 0.011 * S, L.bowlH],
    [L.rBowlTop + 0.008 * S, L.bowlH - 0.012 * S],
    [L.rBowlTop - 0.008 * S, L.bowlH - 0.008 * S],
    [L.rBowlMid - 0.012 * S, L.bowlH * 0.54],
    [L.rBowlBot - 0.012 * S, 0.018 * S],
    [0, 0.016 * S]
  ], 32);
  const bowlMesh = markNamedPart(makeMesh('mixing_bowl', bowlGeo, matChrome));
  bowlMesh.position.set(0, L.bowlBaseY, L.bowlZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const handlePts = [
    [L.rBowlTop - 0.012 * S, L.bowlBaseY + L.bowlH * 0.80, L.bowlZ],
    [L.rBowlTop + 0.048 * S, L.bowlBaseY + L.bowlH * 0.78, L.bowlZ],
    [L.rBowlTop + 0.054 * S, L.bowlBaseY + L.bowlH * 0.46, L.bowlZ],
    [L.rBowlMid + 0.036 * S, L.bowlBaseY + L.bowlH * 0.24, L.bowlZ],
    [L.rBowlBot + 0.006 * S, L.bowlBaseY + L.bowlH * 0.22, L.bowlZ]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 16, 10, {
    profile: 'strap',
    aspect: 0.48,
    normalHint: [0, 0, 1]
  });
  const bowlHandle = markNamedPart(makeMesh('bowl_handle', handleGeo, matChrome));
  animGroup.add(bowlHandle);
  handleGeo.dispose();

  if (hasSplashGuardAndDough) {
    const doughGeo = makeSmoothBlob(L.rBowlBot * 0.88, {
      wSeg: 16, hSeg: 12, amp: 0.09, freq: 2.6, scaleX: 1.05, scaleY: 0.64, scaleZ: 1.02, seed: 19
    });
    const doughMesh = markNamedPart(makeMesh('brioche_dough_mound', doughGeo, matDough));
    doughMesh.position.set(0, L.bowlBaseY + 0.064 * S, L.bowlZ);
    animGroup.add(doughMesh);
    doughGeo.dispose();

    const guardGeo = makeLatheProfile([
      [L.rBowlTop - 0.042 * S, 0.022 * S],
      [L.rBowlTop + 0.015 * S, 0.018 * S],
      [L.rBowlTop + 0.015 * S, -0.008 * S],
      [L.rBowlTop + 0.006 * S, -0.008 * S],
      [L.rBowlTop + 0.006 * S, 0.010 * S],
      [L.rBowlTop - 0.042 * S, 0.014 * S],
      [L.rBowlTop - 0.042 * S, 0.022 * S]
    ], 28);
    const splashGuard = markNamedPart(makeMesh('bowl_splash_guard', guardGeo, matGlass, false));
    splashGuard.position.set(0, L.bowlBaseY + L.bowlH + 0.002 * S, L.bowlZ);
    animGroup.add(splashGuard);
    guardGeo.dispose();

    const chuteGeo = makeBeveledExtrude([
      [-0.038 * S, 0], [0.038 * S, 0], [0.048 * S, 0.056 * S], [-0.048 * S, 0.056 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 });
    const chute = makeMesh('pour_chute', chuteGeo, matGlass, false);
    chute.position.set(-L.rBowlTop * 0.72, L.bowlBaseY + L.bowlH + 0.020 * S, L.bowlZ + L.rBowlTop * 0.72);
    chute.rotation.set(0.55, -Math.PI * 0.25, 0);
    animGroup.add(chute);
    chuteGeo.dispose();
  }

  // 4. Articulated tilt-head motor housing (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-50, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.785, 0, 0] });

  const hingePinGeo = makeLatheProfile([
    [0, -0.068 * S], [0.015 * S, -0.068 * S], [0.015 * S, 0.068 * S], [0, 0.068 * S]
  ], 14);
  const hingePin = makeMesh('head_hinge_pin', hingePinGeo, matChrome);
  hingePin.rotation.z = Math.PI * 0.5;
  lidPivot.add(hingePin);
  hingePinGeo.dispose();

  const headPath = [
    [0, L.headCenterY, -0.062 * S],
    [0, L.headCenterY + 0.006 * S, 0.020 * S],
    [0, L.headCenterY + 0.004 * S, 0.145 * S],
    [0, L.headCenterY - 0.004 * S, 0.242 * S],
    [0, L.headCenterY - 0.008 * S, 0.298 * S]
  ];
  const headStations = [
    { t: 0.0, profile: 'circle', scaleX: 0.058 * S, scaleY: 0.056 * S },
    { t: 0.22, profile: 'circle', scaleX: L.headHalfW, scaleY: L.headHalfH },
    { t: 0.58, profile: 'circle', scaleX: L.headHalfW * 0.96, scaleY: L.headHalfH * 0.94 },
    { t: 0.86, profile: 'circle', scaleX: L.headHalfW * 0.80, scaleY: L.headHalfH * 0.80 },
    { t: 1.0, profile: 'circle', scaleX: L.headHalfW * 0.54, scaleY: L.headHalfH * 0.54 }
  ];
  const headGeo = makeLoftSurface(headPath, headStations, {
    tubularSeg: 18,
    radialSeg: 24,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const headMesh = markNamedPart(makeMesh('motor_head_housing', headGeo, matBody));
  lidOffset.add(headMesh);
  headGeo.dispose();

  // Signature brushed chrome waist trim band & top crown crest
  const bandPts = [
    [0, L.headCenterY, -0.056 * S],
    [0, L.headCenterY + 0.005 * S, 0.025 * S],
    [0, L.headCenterY + 0.003 * S, 0.148 * S],
    [0, L.headCenterY - 0.005 * S, 0.248 * S]
  ];
  const bandStations = [
    { t: 0.0, profile: 'rect', scaleX: 0.132 * S, scaleY: 0.032 * S },
    { t: 0.30, profile: 'rect', scaleX: L.headHalfW * 2.08, scaleY: 0.034 * S },
    { t: 0.70, profile: 'rect', scaleX: L.headHalfW * 2.00, scaleY: 0.032 * S },
    { t: 1.0, profile: 'rect', scaleX: L.headHalfW * 1.66, scaleY: 0.028 * S }
  ];
  const trimBandGeo = makeLoftSurface(bandPts, bandStations, {
    tubularSeg: 14,
    radialSeg: 12,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const trimBand = markNamedPart(makeMesh('head_chrome_band', trimBandGeo, matChrome));
  lidOffset.add(trimBand);
  trimBandGeo.dispose();

  const crownCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, 0.205 * S, 0.006 * S, 2, 2.4));
  const crownCrest = makeMesh('head_crown_crest', crownCrestGeo, matChrome);
  crownCrest.position.set(0, L.headCenterY + L.headHalfH + 0.002 * S, 0.095 * S);
  lidOffset.add(crownCrest);
  crownCrestGeo.dispose();

  const topLouverGeo = makeRoundedBox(0.016 * S, 0.008 * S, 0.058 * S, 0.003 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const louver = makeMesh(`top_cooling_louver_${sx > 0 ? 'l' : 'r'}`, topLouverGeo, matDarkMetal);
    louver.position.set(sx * 0.036 * S, L.headCenterY + L.headHalfH - 0.004 * S, 0.012 * S);
    lidOffset.add(louver);
  }
  topLouverGeo.dispose();

  // Front attachment hub cap + brass thumbscrew + circular brand medallion decal
  const hubCapGeo = makeLatheProfile([
    [0, 0], [L.rHub, 0], [L.rHub, 0.022 * S], [L.rHub * 0.88, 0.028 * S], [0, 0.028 * S]
  ], 20);
  const hubCap = markNamedPart(makeMesh('front_attachment_hub', hubCapGeo, matChrome));
  hubCap.rotation.x = Math.PI * 0.5;
  hubCap.position.set(0, L.headCenterY - 0.008 * S, 0.288 * S);
  lidOffset.add(hubCap);
  hubCapGeo.dispose();

  const thumbScrewGeo = makeLatheProfile([
    [0, 0], [0.007 * S, 0], [0.007 * S, 0.016 * S], [0.013 * S, 0.018 * S], [0.013 * S, 0.026 * S], [0, 0.026 * S]
  ], 12);
  const thumbScrew = makeMesh('hub_thumbscrew', thumbScrewGeo, matBrass);
  thumbScrew.rotation.z = Math.PI * 0.5;
  thumbScrew.position.set(-L.rHub * 0.82, L.headCenterY - 0.008 * S, 0.298 * S);
  lidOffset.add(thumbScrew);
  thumbScrewGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_mixer_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.47, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAKERY', w * 0.5, h * 0.44, w * 0.68);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('NO. 10', w * 0.5, h * 0.66, w * 0.58);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.28 });

  mountSurfaceDecal('hub_brand_medallion', hubCap, matBadgeDecal, [L.rHub * 1.56, L.rHub * 1.56], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // Speed control panel, decal scale, chrome lever, & power status LED (on -X / front-right hero side)
  const speedPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.036 * S, 0.148 * S, 0.005 * S, 1, 2.8));
  const speedPlate = markNamedPart(makeMesh('speed_control_plate', speedPlateGeo, matDarkMetal));
  speedPlate.position.set(-L.headHalfW - 0.002 * S, L.headCenterY + 0.004 * S, 0.095 * S);
  lidOffset.add(speedPlate);
  speedPlateGeo.dispose();

  const matSpeedDecal = makeCanvasDecal('mat_mixer_speed_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const labels = ['OFF', '2', '4', '6', '8', '10'];
    for (let i = 0; i < labels.length; i++) {
      const lx = 44 + i * ((w - 88) / (labels.length - 1));
      ctx2d.fillText(labels[i], lx, h * 0.5, 48);
    }
  }, { width: 384, height: 96, roughness: 0.34, metalness: 0.18 });

  mountSurfaceDecal('speed_scale_decal', speedPlate, matSpeedDecal, [0.132 * S, 0.026 * S], {
    face: '-x',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  const leverStemGeo = makeTaperedTube([
    [-L.headHalfW - 0.004 * S, L.headCenterY + 0.004 * S, 0.118 * S],
    [-L.headHalfW - 0.028 * S, L.headCenterY + 0.004 * S, 0.126 * S]
  ], 0.0055 * S, 6, 8);
  const leverStem = makeMesh('speed_lever_stem', leverStemGeo, matChrome);
  lidOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverKnob = markNamedPart(makeMesh('speed_lever_knob', new THREE.SphereGeometry(0.015 * S, 12, 10), matBrass));
  leverKnob.position.set(-L.headHalfW - 0.032 * S, L.headCenterY + 0.004 * S, 0.128 * S);
  lidOffset.add(leverKnob);

  const ledBezelGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.008 * S], [0.008 * S, 0.010 * S], [0, 0.010 * S]
  ], 12);
  const ledBezel = makeMesh('power_led_bezel', ledBezelGeo, matChrome);
  ledBezel.rotation.z = Math.PI * 0.5;
  ledBezel.position.set(-L.headHalfW - 0.002 * S, L.headCenterY + 0.032 * S, 0.150 * S);
  lidOffset.add(ledBezel);
  ledBezelGeo.dispose();

  const powerLed = markNamedPart(makeMesh('power_status_led', new THREE.SphereGeometry(0.0075 * S, 10, 8), matLed, false));
  powerLed.position.set(-L.headHalfW - 0.010 * S, L.headCenterY + 0.032 * S, 0.150 * S);
  lidOffset.add(powerLed);

  // Subtle underside bowl task-light ring on nose underside
  const taskLight = makeMesh('bowl_task_light_ring', new THREE.TorusGeometry(0.036 * S, 0.0045 * S, 8, 20), matLed, false);
  taskLight.rotation.x = Math.PI * 0.5;
  taskLight.position.set(0, L.headCenterY - L.headHalfH * 0.78, L.beaterLocalZ);
  lidOffset.add(taskLight);

  // 5. Planetary beater rotary assembly (beater_pivot under lidOffset)
  const planetaryCollarGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.042 * S, -0.016 * S], [0.030 * S, -0.026 * S], [0, -0.026 * S]
  ], 18);
  const planetaryCollar = markNamedPart(makeMesh('planetary_gear_collar', planetaryCollarGeo, matDarkMetal));
  planetaryCollar.position.set(0, L.headCenterY - L.headHalfH * 0.72, L.beaterLocalZ);
  lidOffset.add(planetaryCollar);
  planetaryCollarGeo.dispose();

  const beaterPivot = markNamedPart(mountPivotAtLocal('beater_pivot', lidOffset, [0, L.headCenterY - L.headHalfH * 0.72 - 0.022 * S, L.beaterLocalZ], {
    role: 'planetary_beater',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 45, spinAxis: 'y' }
  }));

  const shaftGeo = makeLatheProfile([
    [0, 0.012 * S], [L.rShaft, 0.012 * S], [L.rShaft, -0.042 * S], [L.rShaft * 1.45, -0.048 * S], [L.rShaft * 1.45, -0.064 * S], [0, -0.064 * S]
  ], 14);
  const beaterShaft = markNamedPart(makeMesh('beater_drive_shaft', shaftGeo, matChrome));
  beaterPivot.add(beaterShaft);
  shaftGeo.dispose();

  if (attachmentType === 'wire_whisk') {
    const wireCount = 6;
    for (let i = 0; i < wireCount; i++) {
      const ang = (i / wireCount) * Math.PI;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const wPts = [
        [ca * 0.010 * S, -0.056 * S, sa * 0.010 * S],
        [ca * 0.042 * S, -0.095 * S, sa * 0.042 * S],
        [ca * 0.054 * S, -0.155 * S, sa * 0.054 * S],
        [ca * 0.032 * S, -0.205 * S, sa * 0.032 * S],
        [0, -0.216 * S, 0],
        [-ca * 0.032 * S, -0.205 * S, -sa * 0.032 * S],
        [-ca * 0.054 * S, -0.155 * S, -sa * 0.054 * S],
        [-ca * 0.042 * S, -0.095 * S, -sa * 0.042 * S],
        [-ca * 0.010 * S, -0.056 * S, -sa * 0.010 * S]
      ];
      const wireGeo = makeTaperedTube(wPts, 0.0028 * S, 18, 6);
      const wireMesh = makeMesh(`whisk_wire_${i + 1}`, wireGeo, matChrome);
      beaterPivot.add(wireMesh);
      wireGeo.dispose();
    }
  } else if (attachmentType === 'dough_hook') {
    const shieldGeo = makeLatheProfile([
      [0, -0.054 * S], [0.036 * S, -0.054 * S], [0.036 * S, -0.064 * S], [0, -0.064 * S]
    ], 16);
    const shield = makeMesh('dough_hook_shield', shieldGeo, matChrome);
    beaterPivot.add(shield);
    shieldGeo.dispose();

    const hookPts = [];
    const hookRadii = [];
    const steps = 16;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const theta = t * Math.PI * 1.65;
      const rad = (0.008 + Math.sin(t * Math.PI) * 0.044) * S;
      const y = (-0.062 - t * 0.148) * S;
      hookPts.push([Math.cos(theta) * rad, y, Math.sin(theta) * rad]);
      hookRadii.push((0.010 - t * 0.0035) * S);
    }
    const hookGeo = makeTaperedTube(hookPts, hookRadii, 20, 10);
    const doughHook = markNamedPart(makeMesh('spiral_dough_hook', hookGeo, matChrome));
    beaterPivot.add(doughHook);
    hookGeo.dispose();
  } else {
    const rimPts = [
      [0, -0.058 * S, 0],
      [0.056 * S, -0.088 * S, 0],
      [0.062 * S, -0.148 * S, 0],
      [0.036 * S, -0.204 * S, 0],
      [0, -0.214 * S, 0],
      [-0.036 * S, -0.204 * S, 0],
      [-0.062 * S, -0.148 * S, 0],
      [-0.056 * S, -0.088 * S, 0],
      [0, -0.058 * S, 0]
    ];
    const rimGeo = makeTaperedTube(rimPts, 0.0075 * S, 20, 8, { profile: 'strap', aspect: 0.6, normalHint: [0, 0, 1] });
    const paddleRim = markNamedPart(makeMesh('flat_beater_rim', rimGeo, matChrome));
    beaterPivot.add(paddleRim);
    rimGeo.dispose();

    const webGeo = makeRoundedBox(0.011 * S, 0.146 * S, 0.008 * S, 0.003 * S, 1, 2.6);
    const centerWeb = makeMesh('flat_beater_spine', webGeo, matChrome);
    centerWeb.position.set(0, -0.136 * S, 0);
    beaterPivot.add(centerWeb);
    webGeo.dispose();

    const crossGeo = makeRoundedBox(0.104 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.6);
    for (const [ci, cy] of [[1, -0.112 * S], [2, -0.162 * S]]) {
      const bar = makeMesh(`flat_beater_bar_${ci}`, crossGeo, matChrome);
      bar.position.set(0, cy, 0);
      beaterPivot.add(bar);
    }
    crossGeo.dispose();
  }

  // 6. Standard sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0, L.bowlBaseY + L.bowlH * 0.42, L.bowlZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.headCenterY - 0.008 * S, 0.318 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.68, L.footH, L.bowlZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([baseMesh, colMesh, bowlMesh], {
    name: 'col_mixer_base_bowl',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(headMesh, {
    name: 'col_mixer_head',
    type: 'box',
    parentNode: lidOffset,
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