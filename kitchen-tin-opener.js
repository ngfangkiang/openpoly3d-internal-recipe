// Asset: kitchen_tin_opener | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Manual rotary kitchen tin opener on a tabletop showcase plinth with hinged lower jaw, spinning butterfly crank, traction gear, and cutting wheel.

export const meta = {
  id: 'kitchen_tin_opener',
  name: 'Rotary Kitchen Tin Opener',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.60,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'interactive_tool', 'customizable_colorway'],
  sceneTags: ['kitchen', 'tin_opener', 'can_opener', 'utensil', 'product', 'hardware', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the tin opener head for floating UI product callouts or price tags',
    grip: 'Primary upper handle grasp point for equipping as a handheld kitchen tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_crimson',
      options: ['brushed_crimson', 'nordic_slate', 'heritage_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.68,
      step: 0.04
    },
    hasBottleOpenerHook: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    jawOpen: {
      type: 'number',
      group: 'state',
      default: 0.15,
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Chef Opener',
      values: { colorway: 'brushed_crimson', accentColor: '', handleLength: 0.56, hasBottleOpenerHook: true, jawOpen: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Minimalist Opener',
      values: { colorway: 'nordic_slate', accentColor: '', handleLength: 0.44, hasBottleOpenerHook: false, jawOpen: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Heritage Opener',
      values: { colorway: 'heritage_brass', accentColor: '', handleLength: 0.68, hasBottleOpenerHook: true, jawOpen: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Showcase Edition',
      values: { colorway: 'nordic_slate', accentColor: '#00E5FF', handleLength: 0.56, hasBottleOpenerHook: true, jawOpen: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Streamlined Pro Opener',
      values: { colorway: 'heritage_brass', accentColor: '#FF9E2C', handleLength: 0.60, hasBottleOpenerHook: false, jawOpen: 0.25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stainless_chef_whisk',
    'artisan_garlic_press',
    'vintage_kitchen_timer',
    'ceramic_spice_grinder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeCogPoints, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_crimson', 'nordic_slate', 'heritage_brass'], 'brushed_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleLength = clamp(options.handleLength, 0.44, 0.68, 0.56);
  const hasBottleOpenerHook = options.hasBottleOpenerHook !== undefined ? Boolean(options.hasBottleOpenerHook) : true;
  const jawOpen = clamp(options.jawOpen, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleLength, hasBottleOpenerHook, jawOpen, nightMode, scale: S
  });

  const PALETTES = {
    brushed_crimson: { grip: '#C93B4B', steel: '#C2CDD8', accentMetal: '#D4A24C', darkMetal: '#3A414A', plinth: '#262C35', led: '#FF9E2C' },
    nordic_slate:    { grip: '#3A4B5C', steel: '#CDD7E0', accentMetal: '#8FA3B8', darkMetal: '#2B313B', plinth: '#232830', led: '#00E5FF' },
    heritage_brass:  { grip: '#5A3A22', steel: '#BFC8D2', accentMetal: '#DDA94B', darkMetal: '#3B322C', plinth: '#2C241E', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_crimson;
  const ledHex = resolveHex(accentColor, pal.led);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.022 * S;
  const plinthW = (0.46 + handleLength * 0.72) * S;
  const plinthH = 0.105 * S;
  const plinthD = 0.42 * S;
  const plinthTopY = footH + plinthH;
  const headY = plinthTopY + 0.34 * S;
  const headX = 0.24 * S;
  const fulcrumX = headX - 0.062 * S;
  const fulcrumY = headY - 0.018 * S;
  const gearX = headX + 0.016 * S;
  const gearY = headY + 0.010 * S;
  const handleLen = handleLength * S;
  const handleStartX = fulcrumX - 0.048 * S;
  const handleEndX = handleStartX - handleLen;
  const jawOpenRad = jawOpen * 0.38;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthTopY,
    headY, headX, fulcrumX, fulcrumY, gearX, gearY,
    handleLen, handleStartX, handleEndX, jawOpenRad,
    hasBottleOpenerHook
  });

  const matGrip = makeMat('mat_opener_grip', 'primary_surface', {
    color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_opener_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matAccentMetal = makeMat('mat_opener_brass', 'metal_hardware', {
    color: pal.accentMetal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_opener_dark_metal', 'secondary_trim', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
  });
  const matPlinth = makeMat('mat_opener_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'stone'
  });
  const matLed = makeMat('mat_opener_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_crimson;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_opener_grip) matByName.mat_opener_grip.color.set(p.grip);
    if (matByName.mat_opener_steel) matByName.mat_opener_steel.color.set(p.steel);
    if (matByName.mat_opener_brass) matByName.mat_opener_brass.color.set(p.accentMetal);
    if (matByName.mat_opener_dark_metal) matByName.mat_opener_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_opener_plinth) matByName.mat_opener_plinth.color.set(p.plinth);
    if (matByName.mat_opener_led) {
      matByName.mat_opener_led.color.set(lHex);
      setDayEmissive(matByName.mat_opener_led, lHex, 0.28);
      setNightEmissive(matByName.mat_opener_led, lHex, 1.45);
    }
  });

  // ---- Display Plinth & Spec Plaque ----
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness);
  const plinth = markNamedPart(makeMesh('showcase_plinth', plinthGeo, matPlinth));
  plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const trayGeo = makeRecessedPanel(L.plinthW * 0.88, 0.026 * S, L.plinthD * 0.78, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' });
  const tray = makeMesh('plinth_top_tray', trayGeo, matDarkMetal);
  tray.position.set(0, L.plinthTopY + 0.004 * S, 0);
  animGroup.add(tray);
  trayGeo.dispose();

  const footGeo = makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.010 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkMetal);
      foot.position.set(sx * (L.plinthW * 0.40), L.footH * 0.5, sz * (L.plinthD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.plinthW * 0.62, 0.010 * S, 0.014 * S, 0.004 * S, 2, 2.4);
  const ledBar = makeMesh('plinth_led_strip', ledBarGeo, matLed, false);
  ledBar.position.set(0, L.footH + L.plinthH * 0.22, L.plinthD * 0.5 + 0.002 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  const plaqueBezelGeo = makeRoundedBox(0.28 * S, 0.068 * S, 0.034 * S, 0.009 * S, 2, 2.6);
  const plaqueBezel = markNamedPart(makeMesh('plinth_spec_bezel', plaqueBezelGeo, matSteel));
  mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0.014 * S, 0], animGroup);
  plaqueBezelGeo.dispose();

  const matPlaque = makeCanvasDecal('mat_opener_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROTARY TIN OPENER', w * 0.5, h * 0.38, w - 48);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('HARDENED STEEL · GEAR DRIVE', w * 0.5, h * 0.72, w - 48);
  }, {
    width: 512, height: 140, roughness: 0.30, metalness: 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
  });
  mountSurfaceDecal('plinth_spec_plaque', plaqueBezel, matPlaque, [0.24 * S, 0.050 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearVentGeo = makeRecessedPanel(L.plinthW * 0.42, 0.052 * S, 0.028 * S, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const rearVent = makeMesh('plinth_rear_vent', rearVentGeo, matDarkMetal);
  rearVent.position.set(0, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 + 0.008 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  // ---- Support Cradles (Clear of Lower Handle Swing Plane) ----
  const headRiserX = L.headX + 0.010 * S;
  const headRiserGeo = makeRoundedBox(0.044 * S, L.headY - L.plinthTopY - 0.030 * S, 0.044 * S, 0.012 * S, 2, 2.5);
  const headRiser = makeMesh('cradle_riser_head', headRiserGeo, matDarkMetal);
  headRiser.position.set(headRiserX, L.plinthTopY + (L.headY - L.plinthTopY - 0.030 * S) * 0.5 - 0.008 * S, 0.010 * S);
  animGroup.add(headRiser);
  headRiserGeo.dispose();

  const headCradleCollarGeo = makeRoundedBox(0.072 * S, 0.026 * S, 0.068 * S, 0.008 * S, 2, 2.4);
  const headCradleCollar = makeMesh('cradle_head_collar', headCradleCollarGeo, matAccentMetal);
  headCradleCollar.position.set(headRiserX, L.plinthTopY + 0.012 * S, 0.010 * S);
  animGroup.add(headCradleCollar);
  headCradleCollarGeo.dispose();

  const rearRiserX = L.handleStartX - L.handleLen * 0.54;
  const rearRiserZ = -0.078 * S;
  const rearRiserTopY = L.headY + 0.052 * S;
  const rearRiserH = rearRiserTopY - L.plinthTopY + 0.012 * S;
  const rearRiserGeo = makeRoundedBox(0.038 * S, rearRiserH, 0.038 * S, 0.010 * S, 2, 2.5);
  const rearRiser = makeMesh('cradle_riser_rear', rearRiserGeo, matDarkMetal);
  rearRiser.position.set(rearRiserX, L.plinthTopY + rearRiserH * 0.5 - 0.010 * S, rearRiserZ);
  animGroup.add(rearRiser);
  rearRiserGeo.dispose();

  const rearArm = makeStrutBetween(
    'cradle_rear_arm',
    [rearRiserX, rearRiserTopY - 0.012 * S, rearRiserZ + 0.008 * S],
    [rearRiserX, rearRiserTopY - 0.004 * S, 0.0],
    [0.014 * S, 0.016 * S],
    matAccentMetal,
    { embed: 0.014 * S, parent: animGroup }
  );
  markNamedPart(rearArm);

  // ---- Tin Opener Head Chassis (Fixed to Upper Handle) ----
  const headShape = [
    [-0.105 * S, -0.048 * S],
    [0.078 * S, -0.052 * S],
    [0.105 * S, -0.014 * S],
    [0.098 * S, 0.052 * S],
    [0.024 * S, 0.072 * S],
    [-0.098 * S, 0.064 * S]
  ];
  const headPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headShape, 0.044 * S, 0.009 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const headPlate = markNamedPart(makeMesh('opener_head_chassis', headPlateGeo, matSteel));
  headPlate.position.set(L.headX, L.headY, 0.008 * S);
  animGroup.add(headPlate);
  headPlateGeo.dispose();

  const rearBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.082 * S, 0.018 * S, 0.007 * S, 2, 2.5));
  const rearBridge = makeMesh('opener_rear_guard_plate', rearBridgeGeo, matDarkMetal);
  rearBridge.position.set(L.headX - 0.014 * S, L.headY + 0.012 * S, -0.018 * S);
  animGroup.add(rearBridge);
  rearBridgeGeo.dispose();

  // ---- Structure Knob: Front Bottle Opener Hook & Rear Magnetic Lid Lifter ----
  if (L.hasBottleOpenerHook) {
    const hookPts = [
      [-0.018 * S, 0.036 * S],
      [0.088 * S, 0.038 * S],
      [0.108 * S, 0.014 * S],
      [0.092 * S, -0.010 * S],
      [0.054 * S, -0.008 * S],
      [0.066 * S, 0.012 * S],
      [0.014 * S, 0.012 * S],
      [-0.016 * S, -0.022 * S]
    ];
    const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hookPts, 0.022 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
    }));
    const bottleHook = markNamedPart(makeMesh('bottle_opener_hook', hookGeo, matSteel));
    bottleHook.position.set(L.headX + 0.092 * S, L.headY + 0.008 * S, 0.008 * S);
    animGroup.add(bottleHook);
    hookGeo.dispose();

    const hookRivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const hookRivet = makeMesh('bottle_hook_rivet', hookRivetGeo, matAccentMetal);
    hookRivet.position.set(L.headX + 0.085 * S, L.headY + 0.024 * S, 0.026 * S);
    animGroup.add(hookRivet);
    hookRivetGeo.dispose();

    const lifterArm = makeStrutBetween(
      'lid_lifter_arm',
      [L.headX + 0.036 * S, L.headY + 0.044 * S, -0.020 * S],
      [L.headX + 0.125 * S, L.headY + 0.072 * S, -0.034 * S],
      [0.011 * S, 0.009 * S],
      matDarkMetal,
      { embed: 0.012 * S, parent: animGroup }
    );
    markNamedPart(lifterArm);

    const magnetGeo = makeLatheProfile([
      [0, -0.012 * S], [0.022 * S, -0.012 * S], [0.024 * S, 0.006 * S], [0.018 * S, 0.014 * S], [0, 0.014 * S]
    ], 14);
    const magnetTip = makeMesh('lid_lifter_magnet', magnetGeo, matLed, false);
    magnetTip.rotation.x = Math.PI * 0.5;
    magnetTip.position.set(L.headX + 0.128 * S, L.headY + 0.074 * S, -0.036 * S);
    animGroup.add(magnetTip);
    magnetGeo.dispose();
  } else {
    const noseCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.078 * S, 0.040 * S, 0.012 * S, 2, 2.5));
    const noseCap = markNamedPart(makeMesh('opener_minimal_nose_cap', noseCapGeo, matAccentMetal));
    noseCap.position.set(L.headX + 0.098 * S, L.headY + 0.004 * S, 0.008 * S);
    animGroup.add(noseCap);
    noseCapGeo.dispose();
  }

  // ---- Upper Fixed Tang & Ergonomic Grip ----
  const upperTang = makeStrutBetween(
    'upper_steel_tang',
    [L.headX - 0.06 * S, L.headY + 0.038 * S, 0.004 * S],
    [L.handleEndX + 0.06 * S, L.headY + 0.056 * S, 0.004 * S],
    [0.016 * S, 0.013 * S],
    matSteel,
    { embed: 0.016 * S, parent: animGroup }
  );
  markNamedPart(upperTang);

  const upperGripPts = [
    [L.handleStartX + 0.010 * S, L.headY + 0.042 * S, 0.004 * S],
    [L.handleStartX - L.handleLen * 0.30, L.headY + 0.052 * S, 0.004 * S],
    [L.handleStartX - L.handleLen * 0.72, L.headY + 0.060 * S, 0.004 * S],
    [L.handleEndX, L.headY + 0.056 * S, 0.004 * S]
  ];
  const upperGripGeo = makeTaperedTube(
    upperGripPts,
    [0.022 * S, 0.032 * S, 0.036 * S, 0.026 * S],
    18, 12,
    { profile: 'round', aspect: 0.72, normalHint: [0, 0, 1], capEnds: true }
  );
  const upperGrip = markNamedPart(makeMesh('upper_handle_grip', upperGripGeo, matGrip));
  animGroup.add(upperGrip);
  upperGripGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, -0.018 * S], [0.026 * S, -0.018 * S], [0.029 * S, 0.0], [0.025 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const upperFerrule = makeMesh('upper_handle_ferrule', ferruleGeo, matAccentMetal);
  upperFerrule.rotation.z = Math.PI * 0.5;
  upperFerrule.position.set(L.handleStartX + 0.008 * S, L.headY + 0.042 * S, 0.004 * S);
  animGroup.add(upperFerrule);

  const loopGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 8, 16);
  const upperLoop = makeMesh('upper_hang_loop', loopGeo, matSteel);
  upperLoop.position.set(L.handleEndX - 0.014 * S, L.headY + 0.056 * S, 0.004 * S);
  animGroup.add(upperLoop);

  const gripRibGeo = makeRoundedBox(L.handleLen * 0.56, 0.010 * S, 0.050 * S, 0.004 * S, 2, 2.4);
  const upperRib = makeMesh('upper_grip_inlay', gripRibGeo, matDarkMetal);
  upperRib.position.set(L.handleStartX - L.handleLen * 0.52, L.headY + 0.056 * S, 0.004 * S);
  animGroup.add(upperRib);

  // ---- Main Fulcrum Hinge Pin ----
  const fulcrumGeo = makeLatheProfile([
    [0, -0.036 * S], [0.020 * S, -0.036 * S], [0.022 * S, -0.028 * S],
    [0.018 * S, -0.024 * S], [0.018 * S, 0.024 * S],
    [0.024 * S, 0.028 * S], [0.020 * S, 0.038 * S], [0, 0.038 * S]
  ], 14);
  const fulcrumPin = markNamedPart(makeMesh('fulcrum_hinge_bolt', fulcrumGeo, matAccentMetal));
  fulcrumPin.rotation.x = Math.PI * 0.5;
  fulcrumPin.position.set(L.fulcrumX, L.fulcrumY, 0.002 * S);
  animGroup.add(fulcrumPin);
  fulcrumGeo.dispose();

  // ---- Articulated Lower Scissor Handle & Cutting Wheel Jaw ----
  const handleLowerPivot = markNamedPart(mountPivotAtLocal('handle_lower_pivot', animGroup, [L.fulcrumX, L.fulcrumY, 0], {
    role: 'jaw_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-4, 24] },
    defaultOpenRatio: jawOpen
  }));
  const handleLowerOffset = makeOffsetGroup(handleLowerPivot, 'handle_lower_offset', { rot: [0, 0, L.jawOpenRad] });

  const lowerJawArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.044 * S, 0.022 * S, 0.008 * S, 2, 2.5));
  const lowerJawArm = markNamedPart(makeMesh('lower_jaw_arm', lowerJawArmGeo, matSteel));
  lowerJawArm.position.set(0.042 * S, -0.010 * S, -0.012 * S);
  handleLowerOffset.add(lowerJawArm);
  lowerJawArmGeo.dispose();

  const lowerTang = makeStrutBetween(
    'lower_steel_tang',
    [0.008 * S, -0.006 * S, 0.002 * S],
    [-L.handleLen + 0.02 * S, -0.056 * S, 0.002 * S],
    [0.015 * S, 0.013 * S],
    matSteel,
    { embed: 0.014 * S, parent: handleLowerOffset }
  );
  markNamedPart(lowerTang);

  const lowerGripPts = [
    [-0.048 * S, -0.016 * S, 0.002 * S],
    [-0.048 * S - L.handleLen * 0.30, -0.036 * S, 0.002 * S],
    [-0.048 * S - L.handleLen * 0.72, -0.054 * S, 0.002 * S],
    [-0.048 * S - L.handleLen, -0.062 * S, 0.002 * S]
  ];
  const lowerGripGeo = makeTaperedTube(
    lowerGripPts,
    [0.022 * S, 0.031 * S, 0.035 * S, 0.025 * S],
    18, 12,
    { profile: 'round', aspect: 0.72, normalHint: [0, 0, 1], capEnds: true }
  );
  const lowerGrip = markNamedPart(makeMesh('lower_handle_grip', lowerGripGeo, matGrip));
  handleLowerOffset.add(lowerGrip);
  lowerGripGeo.dispose();

  const lowerFerrule = makeMesh('lower_handle_ferrule', ferruleGeo, matAccentMetal);
  lowerFerrule.rotation.z = Math.PI * 0.5;
  lowerFerrule.position.set(-0.046 * S, -0.016 * S, 0.002 * S);
  handleLowerOffset.add(lowerFerrule);

  const lowerLoop = makeMesh('lower_hang_loop', loopGeo, matSteel);
  lowerLoop.position.set(-0.048 * S - L.handleLen - 0.014 * S, -0.062 * S, 0.002 * S);
  handleLowerOffset.add(lowerLoop);

  const lowerRib = makeMesh('lower_grip_inlay', gripRibGeo, matDarkMetal);
  lowerRib.rotation.z = 0.08;
  lowerRib.position.set(-0.048 * S - L.handleLen * 0.52, -0.044 * S, 0.002 * S);
  handleLowerOffset.add(lowerRib);

  ferruleGeo.dispose();
  loopGeo.dispose();
  gripRibGeo.dispose();

  // ---- Hardened Circular Cutting Wheel (Mounted on Lower Jaw) ----
  const bladePivot = markNamedPart(mountPivotAtLocal('blade_wheel_pivot', handleLowerOffset, [0.078 * S, -0.012 * S, -0.030 * S], {
    role: 'cutting_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: -18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const bladeGeo = makeLatheProfile([
    [0, -0.010 * S], [0.018 * S, -0.010 * S], [0.040 * S, -0.005 * S],
    [0.048 * S, 0.0], [0.040 * S, 0.005 * S], [0.018 * S, 0.010 * S], [0, 0.010 * S]
  ], 18);
  const bladeMesh = markNamedPart(makeMesh('cutting_wheel_disc', bladeGeo, matSteel));
  bladeMesh.rotation.x = Math.PI * 0.5;
  bladePivot.add(bladeMesh);
  bladeGeo.dispose();

  const bladeAxleGeo = makeLatheProfile([
    [0, -0.016 * S], [0.012 * S, -0.016 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const bladeAxle = makeMesh('cutting_wheel_axle', bladeAxleGeo, matAccentMetal);
  bladeAxle.rotation.x = Math.PI * 0.5;
  bladePivot.add(bladeAxle);
  bladeAxleGeo.dispose();

  // ---- Drive Axle & Rear Toothed Traction Gear ----
  const driveAxleGeo = makeLatheProfile([
    [0, -0.056 * S], [0.015 * S, -0.056 * S], [0.015 * S, 0.068 * S], [0, 0.068 * S]
  ], 12);
  const driveAxle = makeMesh('gear_drive_axle', driveAxleGeo, matDarkMetal);
  driveAxle.rotation.x = Math.PI * 0.5;
  driveAxle.position.set(L.gearX, L.gearY, 0.004 * S);
  animGroup.add(driveAxle);
  driveAxleGeo.dispose();

  const gearPivot = markNamedPart(mountPivotAtLocal('gear_wheel_pivot', animGroup, [L.gearX, L.gearY, -0.036 * S], {
    role: 'traction_gear',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const cogPts = makeCogPoints(14, 0.048 * S, 0.037 * S, 0.46);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.018 * S, 0.003 * S, {
    axis: 'z', bevelSegments: 1
  }));
  const cogMesh = markNamedPart(makeMesh('traction_gear_wheel', cogGeo, matAccentMetal));
  gearPivot.add(cogMesh);
  cogGeo.dispose();

  // ---- Rotary Butterfly Turn-Key Crank (Front +Z Hero Feature) ----
  const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [L.gearX, L.gearY, 0.062 * S], {
    role: 'rotary_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const crankHubGeo = makeLatheProfile([
    [0, -0.026 * S], [0.022 * S, -0.026 * S], [0.028 * S, -0.006 * S],
    [0.030 * S, 0.012 * S], [0.024 * S, 0.024 * S], [0, 0.024 * S]
  ], 16);
  const crankHub = markNamedPart(makeMesh('crank_center_hub', crankHubGeo, matSteel));
  crankHub.rotation.x = Math.PI * 0.5;
  crankPivot.add(crankHub);
  crankHubGeo.dispose();

  const wingPts = [
    [-0.014 * S, -0.026 * S],
    [0.088 * S, -0.046 * S],
    [0.106 * S, -0.018 * S],
    [0.106 * S, 0.018 * S],
    [0.088 * S, 0.046 * S],
    [-0.014 * S, 0.026 * S]
  ];
  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.022 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const crankWingL = markNamedPart(makeMesh('crank_wing_l', wingGeo, matGrip));
  crankWingL.position.set(0.014 * S, 0, 0.004 * S);
  const crankWingR = markNamedPart(makeMesh('crank_wing_r', wingGeo, matGrip));
  crankWingR.rotation.z = Math.PI;
  crankWingR.position.set(-0.014 * S, 0, 0.004 * S);
  crankPivot.add(crankWingL, crankWingR);
  wingGeo.dispose();

  const crankCapGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.012 * S, 12);
  const crankCap = makeMesh('crank_accent_cap', crankCapGeo, matAccentMetal);
  crankCap.rotation.x = Math.PI * 0.5;
  crankCap.position.set(0, 0, 0.022 * S);
  crankPivot.add(crankCap);
  crankCapGeo.dispose();

  // ---- Sockets & Colliders ----
  addSocket('label_anchor', animGroup, [0, L.headY + 0.22 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('grip', animGroup, [L.handleStartX - L.handleLen * 0.5, L.headY + 0.052 * S, 0.004 * S], [0, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(plinth, {
    name: 'col_opener_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([headPlate, upperGrip, lowerGrip], {
    name: 'col_opener_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'equipment'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}