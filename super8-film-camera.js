// Asset: super8_film_camera | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
export const meta = {
  id: 'super8_film_camera',
  name: 'Super 8 Film Camera',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['retro', 'camera', 'super8', 'film', 'cinema', 'vintage', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top cold-shoe accessory mount for movie lights, microphones, or small props',
    interior_socket: 'Inside the hinged Super 8 film cartridge chamber',
    slot_1: 'Front optical lens ring mount for filters or projector light effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'braun_silver',
      options: ['braun_silver', 'kodak_charcoal', 'vintage_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lensLength: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.34,
      step: 0.02
    },
    hasMovieLight: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Silver Cine-8',
      values: { colorway: 'braun_silver', accentColor: '', lensLength: 0.24, hasMovieLight: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pocket Super 8',
      values: { colorway: 'kodak_charcoal', accentColor: '', lensLength: 0.18, hasMovieLight: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Studio Telephoto Rig',
      values: { colorway: 'vintage_olive', accentColor: '', lensLength: 0.34, hasMovieLight: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Rolling Shoot',
      values: { colorway: 'kodak_charcoal', accentColor: '#FF9E2C', lensLength: 0.26, hasMovieLight: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Bay Tele-Camera',
      values: { colorway: 'braun_silver', accentColor: '#FF3B6B', lensLength: 0.30, hasMovieLight: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'super8_film_projector',
    'vintage_clapboard_slate',
    'retro_reel_to_reel_deck',
    'classic_film_canister_stack'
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
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['braun_silver', 'kodak_charcoal', 'vintage_olive'], 'braun_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lensLength = clamp(options.lensLength, 0.18, 0.34, 0.24);
  const hasMovieLight = options.hasMovieLight !== undefined ? Boolean(options.hasMovieLight) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, lensLength, hasMovieLight, openAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    braun_silver: {
      body: '#C6CDD6', leather: '#242830', darkMetal: '#2E343E', chrome: '#DCE4EC',
      cartridge: '#E8A828', recLed: '#FF3B4E', lampGlow: '#FF9E2C'
    },
    kodak_charcoal: {
      body: '#3C424D', leather: '#1E2126', darkMetal: '#262A32', chrome: '#C8D0DA',
      cartridge: '#F2B83B', recLed: '#FF3B6B', lampGlow: '#FFAE42'
    },
    vintage_olive: {
      body: '#5D6B58', leather: '#3B2B20', darkMetal: '#2D312C', chrome: '#D4B878',
      cartridge: '#D9822B', recLed: '#FF4D3B', lampGlow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.braun_silver;
  const lampHex = resolveHex(accentColor, pal.lampGlow);
  const recHex = pal.recLed;

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const footH = 0.028 * S;
  const gripH = 0.225 * S;
  const gripW = 0.092 * S;
  const gripD = 0.112 * S;
  const bodyW = 0.168 * S;
  const bodyH = 0.275 * S;
  const bodyD = 0.355 * S;
  const bodyBotY = footH + gripH - 0.014 * S;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const bodyTopY = bodyBotY + bodyH;
  const bodyFrontZ = bodyD * 0.5;
  const bodyRearZ = -bodyD * 0.5;
  const doorD = bodyD - 0.048 * S;
  const doorH = bodyH - 0.036 * S;
  const doorFrontZ = bodyFrontZ - 0.024 * S;
  const lensLen = lensLength * S;
  const lensY = bodyCenterY - 0.016 * S;
  const lensTipZ = bodyFrontZ + lensLen + 0.028 * S;
  const vfY = bodyCenterY + 0.088 * S;
  const rLensBase = 0.068 * S;
  const rLensMid = 0.062 * S;
  const rLensFront = 0.072 * S;
  const rDial = 0.032 * S;
  const rSpool = 0.038 * S;
  const rEyeCup = 0.034 * S;

  const L = strictLayout({
    S, footH, gripH, gripW, gripD,
    bodyW, bodyH, bodyD, bodyBotY, bodyCenterY, bodyTopY, bodyFrontZ, bodyRearZ,
    doorD, doorH, doorFrontZ, lensLen, lensY, lensTipZ, vfY,
    rLensBase, rLensMid, rLensFront, rDial, rSpool, rEyeCup,
    hasMovieLight
  });

  const matBody = makeMat('mat_cam_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.80,
    weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_cam_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matRubber = makeMat('mat_cam_rubber', 'secondary_trim', {
    color: '#1C1F24', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matDarkMetal = makeMat('mat_cam_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microKind: 'knurled_grip'
  });
  const matChrome = makeMat('mat_cam_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCartridge = makeMat('mat_cam_cartridge', 'secondary_trim', {
    color: pal.cartridge, roughness: 0.48, metalness: 0.04
  });
  const matGlass = makeMat('mat_cam_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.08, metalness: 0.18,
    transparent: true, opacity: 0.40, depthWrite: false
  });
  const matRecLed = makeMat('mat_cam_rec_led', 'emissive_core', {
    color: recHex, roughness: 0.14, metalness: 0.10,
    emissive: recHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: recHex, dayEmissiveIntensity: 0.25,
    nightEmissive: recHex, nightEmissiveIntensity: 1.55
  });
  const matLampGlow = makeMat('mat_cam_lamp_glow', 'emissive_core', {
    color: lampHex, roughness: 0.12, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.braun_silver;
    const lHex = rHex(applied.accentColor, p.lampGlow);
    if (matByName.mat_cam_body) matByName.mat_cam_body.color.set(p.body);
    if (matByName.mat_cam_leather) matByName.mat_cam_leather.color.set(p.leather);
    if (matByName.mat_cam_dark_metal) matByName.mat_cam_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_cam_chrome) matByName.mat_cam_chrome.color.set(p.chrome);
    if (matByName.mat_cam_cartridge) matByName.mat_cam_cartridge.color.set(p.cartridge);
    if (matByName.mat_cam_rec_led) {
      matByName.mat_cam_rec_led.color.set(p.recLed);
      setDayEmissive(matByName.mat_cam_rec_led, p.recLed, 0.25);
      setNightEmissive(matByName.mat_cam_rec_led, p.recLed, 1.55);
    }
    if (matByName.mat_cam_lamp_glow) {
      matByName.mat_cam_lamp_glow.color.set(lHex);
      setDayEmissive(matByName.mat_cam_lamp_glow, lHex, 0.16);
      setNightEmissive(matByName.mat_cam_lamp_glow, lHex, 1.65);
    }
  });

  // --- Base Foot & Ergonomic Pistol Grip ---
  const footGeo = makeRoundedBox(0.132 * S, L.footH, 0.168 * S, 0.010 * S, 2, 2.5);
  const footMesh = markNamedPart(makeMesh('camera_grip_foot', footGeo, matRubber));
  footMesh.position.set(0, L.footH * 0.5, 0.012 * S);
  animGroup.add(footMesh);
  footGeo.dispose();

  const tripodPlateGeo = makeLatheProfile(
    [[0, 0], [0.032 * S, 0], [0.034 * S, 0.008 * S], [0.026 * S, 0.012 * S], [0, 0.012 * S]], 16
  );
  const tripodPlate = makeMesh('camera_tripod_boss', tripodPlateGeo, matChrome);
  tripodPlate.position.set(0, L.footH - 0.004 * S, 0.012 * S);
  animGroup.add(tripodPlate);
  tripodPlateGeo.dispose();

  const gripGeo = makeRoundedBox(L.gripW, L.gripH, L.gripD, 0.022 * S, 3, 2.35, 1.12);
  const gripMesh = markNamedPart(makeMesh('camera_pistol_grip', gripGeo, matLeather));
  gripMesh.position.set(0, L.footH + L.gripH * 0.5 - 0.004 * S, 0.016 * S);
  gripMesh.rotation.x = 0.14;
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const gripCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW + 0.026 * S, 0.036 * S, L.gripD + 0.032 * S, 0.010 * S, 2, 2.6));
  const gripCollar = makeMesh('camera_grip_collar', gripCollarGeo, matChrome);
  gripCollar.position.set(0, L.bodyBotY + 0.004 * S, 0.028 * S);
  animGroup.add(gripCollar);
  gripCollarGeo.dispose();

  // Front shutter trigger lever (articulated joint)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.bodyBotY - 0.028 * S, 0.072 * S], {
    role: 'shutter_trigger',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 22] }
  }));
  const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014 * S, 0.012 * S], [0.014 * S, 0.012 * S], [0.011 * S, -0.052 * S], [-0.011 * S, -0.052 * S]],
    0.036 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const triggerMesh = makeMesh('camera_shutter_trigger', triggerGeo, matRecLed);
  triggerMesh.position.set(0, -0.018 * S, 0.018 * S);
  leverPivot.add(triggerMesh);
  triggerGeo.dispose();

  const guardPts = [
    [0, L.bodyBotY - 0.006 * S, 0.105 * S],
    [0, L.bodyBotY - 0.054 * S, 0.118 * S],
    [0, L.bodyBotY - 0.095 * S, 0.088 * S],
    [0, L.bodyBotY - 0.102 * S, 0.048 * S]
  ];
  const guardGeo = makeTaperedTube(guardPts, 0.0075 * S, 10, 8, { profile: 'strap', aspect: 2.2, widthHint: [1, 0, 0] });
  const guardMesh = makeMesh('camera_trigger_guard', guardGeo, matDarkMetal);
  animGroup.add(guardMesh);
  guardGeo.dispose();

  // --- Main Camera Body (Hollow +X Super 8 Film Cartridge Bay) ---
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.024 * S, L.bodyW * 0.46, 0.012 * S, { upAxis: '+x' });
  const bodyMesh = markNamedPart(makeMesh('camera_main_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Top & Bottom Beveled Trim Caps
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.016 * S, 0.022 * S, L.bodyD - 0.016 * S, 0.008 * S, 2, 2.6));
  const topCap = markNamedPart(makeMesh('camera_top_deck', topCapGeo, matChrome));
  topCap.position.set(0, L.bodyTopY + 0.006 * S, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  // Left (-X) Flank Leatherette Inlay & Technical Panel (Back-3/4 Polish)
  const flankInlayGeo = makeRoundedBox(0.016 * S, L.bodyH - 0.044 * S, L.bodyD - 0.056 * S, 0.006 * S, 2, 2.5);
  const flankInlay = markNamedPart(makeMesh('camera_flank_leather', flankInlayGeo, matLeather));
  flankInlay.position.set(-L.bodyW * 0.5 - 0.004 * S, L.bodyCenterY, -0.006 * S);
  animGroup.add(flankInlay);
  flankInlayGeo.dispose();

  const matFlankSpec = makeCanvasDecal('mat_cam_flank_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181B22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C6CDD6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('FPS  1  18  24  36', 24, 52, w - 48);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(24, 72, w - 48, 8);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('AUTO TTL · ASA 40/160', 24, 114, w - 48);
  }, { width: 256, height: 140, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('camera_flank_spec_plate', flankInlay, matFlankSpec, [0.16 * S, 0.088 * S], {
    face: '-x', offsetUV: [0, 0.02 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // -X Side FPS Selector Knob & Battery Cap
  const fpsKnobGeo = makeLatheProfile(
    [[0, 0], [0.028 * S, 0], [0.028 * S, 0.016 * S], [0.024 * S, 0.022 * S], [0, 0.022 * S]], 16
  );
  const fpsKnob = makeMesh('camera_fps_dial', fpsKnobGeo, matChrome);
  fpsKnob.rotation.z = Math.PI * 0.5;
  fpsKnob.position.set(-L.bodyW * 0.5 - 0.008 * S, L.bodyCenterY - 0.062 * S, 0.065 * S);
  animGroup.add(fpsKnob);
  fpsKnobGeo.dispose();

  const powerSwitchGeo = makeRoundedBox(0.018 * S, 0.026 * S, 0.044 * S, 0.005 * S, 2, 2.5);
  const powerSwitch = makeMesh('camera_power_switch', powerSwitchGeo, matRecLed);
  powerSwitch.position.set(-L.bodyW * 0.5 - 0.010 * S, L.bodyCenterY - 0.062 * S, -0.075 * S);
  animGroup.add(powerSwitch);
  powerSwitchGeo.dispose();

  // --- Internal Super 8 Film Cartridge (Visible Inside Recessed +X Bay) ---
  const cartGeo = makeRoundedBox(L.bodyW * 0.36, L.bodyH * 0.68, L.bodyD * 0.68, 0.012 * S, 2, 2.5);
  const cartMesh = markNamedPart(makeMesh('camera_film_cartridge', cartGeo, matCartridge));
  cartMesh.position.set(L.bodyW * 0.24, L.bodyCenterY, -0.012 * S);
  animGroup.add(cartMesh);
  cartGeo.dispose();

  const spoolGeo = makeLatheProfile(
    [[0, 0], [L.rSpool, 0], [L.rSpool, 0.014 * S], [L.rSpool * 0.45, 0.016 * S], [L.rSpool * 0.45, 0.024 * S], [0, 0.024 * S]], 16
  );
  const spoolMesh = makeMesh('camera_cartridge_spool', spoolGeo, matDarkMetal);
  spoolMesh.rotation.z = -Math.PI * 0.5;
  spoolMesh.position.set(L.bodyW * 0.40, L.bodyCenterY - 0.010 * S, -0.036 * S);
  animGroup.add(spoolMesh);
  spoolGeo.dispose();

  const matCartLabel = makeCanvasDecal('mat_cam_cart_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(0, 0, w, h * 0.32);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('SUPER 8 · 40T', 18, 42, w - 36);
    ctx2d.fillStyle = '#1E2126';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('15m / 50ft COLOR', 18, 96, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.05 });
  mountSurfaceDecal('camera_cartridge_label', cartMesh, matCartLabel, [0.16 * S, 0.08 * S], {
    face: '+x', offsetUV: [0.02 * S, 0.035 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // --- Hinged +X Film Cartridge Door (Zeroed Rest Pose, Opens Outward -Y) ---
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.bodyW * 0.5, L.bodyCenterY, L.doorFrontZ], {
    role: 'cartridge_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -openAmount * 1.48, 0] });

  const doorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.doorH, L.doorD, 0.007 * S, 2, 2.5));
  const doorPlate = markNamedPart(makeMesh('camera_cartridge_door', doorPlateGeo, matBody));
  doorPlate.position.set(0.009 * S, 0, -L.doorD * 0.5);
  doorLOffset.add(doorPlate);
  doorPlateGeo.dispose();

  const doorTrimGeo = makeRoundedBox(0.010 * S, L.doorH * 0.64, L.doorD * 0.80, 0.004 * S, 2, 2.4);
  const doorTrim = makeMesh('camera_door_inlay', doorTrimGeo, matLeather);
  doorTrim.position.set(0.016 * S, -0.012 * S, -L.doorD * 0.5);
  doorLOffset.add(doorTrim);
  doorTrimGeo.dispose();

  const hingeGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.044 * S, 10);
  for (const sy of [-1, 1]) {
    const hinge = makeMesh(`camera_door_hinge_${sy > 0 ? 't' : 'b'}`, hingeGeo, matChrome);
    hinge.position.set(0.004 * S, sy * (L.doorH * 0.30), 0);
    doorLOffset.add(hinge);
  }
  hingeGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.048 * S, 0.022 * S, 0.004 * S, 2, 2.6));
  const latchMesh = makeMesh('camera_door_latch', latchGeo, matChrome);
  latchMesh.position.set(0.016 * S, 0, -L.doorD + 0.016 * S);
  doorLOffset.add(latchMesh);
  latchGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_cam_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF3B4E';
    ctx2d.beginPath();
    ctx2d.arc(46, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('SUPER 8', 80, h * 0.52, w - 104);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CINE-814 · ZOOM', 80, h * 0.80, w - 104);
  }, { width: 320, height: 128, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('camera_door_brand_plate', doorTrim, matBrandDecal, [0.175 * S, 0.070 * S], {
    face: '+x', offsetUV: [0, 0.014 * S], surfaceOffset: 0.0045 * S, parent: doorLOffset
  });

  // --- Front Optical Zoom Lens Assembly (+Z) ---
  const flangeGeo = makeLatheProfile(
    [[0, 0], [L.rLensBase * 1.12, 0], [L.rLensBase * 1.12, 0.018 * S], [L.rLensBase, 0.024 * S], [0, 0.024 * S]], 24
  );
  const flangeMesh = markNamedPart(makeMesh('camera_lens_flange', flangeGeo, matChrome));
  flangeMesh.rotation.x = Math.PI * 0.5;
  flangeMesh.position.set(0, L.lensY, L.bodyFrontZ - 0.006 * S);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const barrelGeo = makeLatheProfile([
    [0, 0],
    [L.rLensBase, 0],
    [L.rLensBase, L.lensLen * 0.32],
    [L.rLensMid, L.lensLen * 0.36],
    [L.rLensMid, L.lensLen * 0.72],
    [L.rLensFront, L.lensLen * 0.78],
    [L.rLensFront, L.lensLen],
    [L.rLensFront * 0.84, L.lensLen],
    [L.rLensFront * 0.76, L.lensLen - 0.024 * S],
    [0, L.lensLen - 0.024 * S]
  ], 24);
  const barrelMesh = markNamedPart(makeMesh('camera_lens_barrel', barrelGeo, matDarkMetal));
  barrelMesh.rotation.x = Math.PI * 0.5;
  barrelMesh.position.set(0, L.lensY, L.bodyFrontZ + 0.012 * S);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // Articulated Zoom Ring Pivot
  const lensRingPivot = markNamedPart(mountPivotAtLocal('lens_ring_pivot', animGroup, [0, L.lensY, L.bodyFrontZ + 0.012 * S + L.lensLen * 0.54], {
    role: 'zoom_ring',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-90, 90] }
  }));
  const ringBandGeo = new THREE.CylinderGeometry(L.rLensMid + 0.008 * S, L.rLensMid + 0.008 * S, L.lensLen * 0.28, 24);
  const ringBand = makeMesh('camera_zoom_ring', ringBandGeo, matChrome);
  ringBand.rotation.x = Math.PI * 0.5;
  lensRingPivot.add(ringBand);
  ringBandGeo.dispose();

  const zoomLeverGeo = makeRoundedBox(0.014 * S, 0.044 * S, 0.016 * S, 0.004 * S, 2, 2.5);
  const zoomLever = makeMesh('camera_zoom_lever', zoomLeverGeo, matDarkMetal);
  zoomLever.position.set(0, -(L.rLensMid + 0.022 * S), 0);
  lensRingPivot.add(zoomLever);
  zoomLeverGeo.dispose();

  // Front Optical Glass Element & Lens Sun Hood
  const glassGeo = new THREE.SphereGeometry(L.rLensFront * 0.78, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.42);
  const glassMesh = markNamedPart(makeMesh('camera_lens_glass', glassGeo, matGlass, false));
  glassMesh.rotation.x = Math.PI * 0.5;
  glassMesh.position.set(0, L.lensY, L.bodyFrontZ + 0.012 * S + L.lensLen - 0.036 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const hoodGeo = makeLatheProfile([
    [L.rLensFront * 0.92, 0],
    [L.rLensFront * 1.02, 0],
    [L.rLensFront * 1.24, 0.042 * S],
    [L.rLensFront * 1.15, 0.042 * S],
    [L.rLensFront * 0.92, 0.006 * S],
    [L.rLensFront * 0.92, 0]
  ], 24);
  const hoodMesh = markNamedPart(makeMesh('camera_lens_hood', hoodGeo, matRubber));
  hoodMesh.rotation.x = Math.PI * 0.5;
  hoodMesh.position.set(0, L.lensY, L.bodyFrontZ + 0.012 * S + L.lensLen - 0.008 * S);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  // Front Viewfinder Objective Window & Front REC Tally LED
  const vfBezelGeo = makeRoundedBox(0.064 * S, 0.048 * S, 0.026 * S, 0.008 * S, 2, 2.5);
  const vfBezel = makeMesh('camera_vf_front_bezel', vfBezelGeo, matDarkMetal);
  vfBezel.position.set(-0.024 * S, L.vfY, L.bodyFrontZ + 0.006 * S);
  animGroup.add(vfBezel);
  vfBezelGeo.dispose();

  const vfGlassGeo = makeRoundedBox(0.044 * S, 0.030 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const vfGlass = makeMesh('camera_vf_front_glass', vfGlassGeo, matGlass, false);
  vfGlass.position.set(-0.024 * S, L.vfY, L.bodyFrontZ + 0.018 * S);
  animGroup.add(vfGlass);
  vfGlassGeo.dispose();

  const recLedGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  const frontRecLed = makeMesh('camera_front_rec_led', recLedGeo, matRecLed, false);
  frontRecLed.position.set(0.042 * S, L.vfY, L.bodyFrontZ + 0.008 * S);
  animGroup.add(frontRecLed);

  // --- Rear Eyepiece & Wrist Strap Loop (-Z Face for Back-3/4 Polish) ---
  const eyeCupGeo = makeLatheProfile([
    [0, 0], [L.rEyeCup * 0.72, 0], [L.rEyeCup * 0.78, 0.024 * S],
    [L.rEyeCup * 1.15, 0.056 * S], [L.rEyeCup * 0.96, 0.060 * S],
    [L.rEyeCup * 0.64, 0.032 * S], [0, 0.032 * S]
  ], 18);
  const eyeCup = markNamedPart(makeMesh('camera_rear_eyecup', eyeCupGeo, matRubber));
  eyeCup.rotation.x = -Math.PI * 0.5;
  eyeCup.position.set(-0.018 * S, L.vfY, L.bodyRearZ + 0.006 * S);
  animGroup.add(eyeCup);
  eyeCupGeo.dispose();

  const rearRecLed = makeMesh('camera_rear_rec_led', recLedGeo, matRecLed, false);
  rearRecLed.position.set(0.036 * S, L.vfY, L.bodyRearZ - 0.006 * S);
  animGroup.add(rearRecLed);
  recLedGeo.dispose();

  const strapPts = [
    [-0.032 * S, L.bodyCenterY - 0.04 * S, L.bodyRearZ + 0.006 * S],
    [-0.052 * S, L.bodyCenterY - 0.12 * S, L.bodyRearZ - 0.042 * S],
    [-0.036 * S, L.bodyCenterY - 0.21 * S, L.bodyRearZ - 0.028 * S],
    [-0.018 * S, L.bodyCenterY - 0.14 * S, L.bodyRearZ + 0.008 * S]
  ];
  const strapGeo = makeTaperedTube(strapPts, 0.007 * S, 14, 8, { profile: 'strap', aspect: 2.0, widthHint: [1, 0, 0] });
  const strapMesh = makeMesh('camera_wrist_strap', strapGeo, matLeather);
  animGroup.add(strapMesh);
  strapGeo.dispose();

  // --- Top Deck Footage Counter Dial & Cold-Shoe Mount (Top-Down Polish) ---
  const dialBaseGeo = makeLatheProfile(
    [[0, 0], [L.rDial, 0], [L.rDial, 0.016 * S], [L.rDial * 0.92, 0.020 * S], [0, 0.020 * S]], 18
  );
  const dialBase = markNamedPart(makeMesh('camera_footage_dial', dialBaseGeo, matChrome));
  dialBase.position.set(0.028 * S, L.bodyTopY + 0.012 * S, -0.095 * S);
  animGroup.add(dialBase);
  dialBaseGeo.dispose();

  const matDialFace = makeCanvasDecal('mat_cam_dial_face', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('0  25  50', w * 0.5, h * 0.42, w * 0.72);
    ctx2d.strokeStyle = '#FF3B4E';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.52);
    ctx2d.lineTo(w * 0.72, h * 0.28);
    ctx2d.stroke();
  }, { width: 192, height: 192, clipCircle: true, roughness: 0.22, metalness: 0.10 });
  mountSurfaceDecal('camera_footage_dial_face', dialBase, matDialFace, [L.rDial * 1.65, L.rDial * 1.65], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.018 * S, 0.064 * S, 0.004 * S, 2, 2.6));
  const shoeMesh = markNamedPart(makeMesh('camera_cold_shoe', shoeGeo, matDarkMetal));
  shoeMesh.position.set(0, L.bodyTopY + 0.020 * S, 0.025 * S);
  animGroup.add(shoeMesh);
  shoeGeo.dispose();

  // --- Optional Structure Knob: Top-Mounted Quartz Movie Light ---
  if (L.hasMovieLight) {
    const stemP0 = [0, L.bodyTopY + 0.024 * S, 0.025 * S];
    const stemP1 = [0, L.bodyTopY + 0.112 * S, 0.048 * S];
    makeStrutBetween('camera_light_bracket', stemP0, stemP1, 0.014 * S, matChrome, { embed: 0.010 * S, parent: animGroup });

    const lampHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.148 * S, 0.096 * S, 0.102 * S, 0.018 * S, 3, 2.5));
    const lampHousing = markNamedPart(makeMesh('camera_movie_light', lampHousingGeo, matDarkMetal));
    lampHousing.position.set(0, L.bodyTopY + 0.145 * S, 0.062 * S);
    animGroup.add(lampHousing);
    lampHousingGeo.dispose();

    const lampReflectorGeo = makeRecessedPanel(0.122 * S, 0.072 * S, 0.026 * S, 0.012 * S, 0.018 * S, 0.005 * S, { upAxis: '+z' });
    const lampReflector = makeMesh('camera_light_reflector', lampReflectorGeo, matChrome);
    mountOnBounds(lampReflector, lampHousing, '+z', 0.008 * S, [0, 0, 0], animGroup);
    lampReflectorGeo.dispose();

    const lampBulbGeo = makeRoundedBox(0.092 * S, 0.044 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const lampBulb = makeMesh('camera_light_bulb', lampBulbGeo, matLampGlow, false);
    lampBulb.position.set(0, L.bodyTopY + 0.145 * S, 0.114 * S);
    animGroup.add(lampBulb);
    lampBulbGeo.dispose();

    const barnDoorGeo = makeRoundedBox(0.142 * S, 0.008 * S, 0.036 * S, 0.003 * S, 1, 2.4);
    for (const sy of [-1, 1]) {
      const door = makeMesh(`camera_light_barn_${sy > 0 ? 't' : 'b'}`, barnDoorGeo, matDarkMetal);
      door.position.set(0, L.bodyTopY + 0.145 * S + sy * 0.048 * S, 0.124 * S);
      door.rotation.x = sy * -0.32;
      animGroup.add(door);
    }
    barnDoorGeo.dispose();
  }

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.bodyTopY + 0.028 * S, 0.025 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [L.bodyW * 0.24, L.bodyCenterY, -0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.lensY, L.lensTipZ], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'prop_small']
  });

  addAutoCollider([bodyMesh, gripMesh, footMesh], {
    name: 'col_camera_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([barrelMesh, hoodMesh], {
    name: 'col_camera_lens',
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