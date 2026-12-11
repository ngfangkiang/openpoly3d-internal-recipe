// Asset: mic_stand_with_clip | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted vocal & studio microphone stand with tripod/weighted base, height clutch, optional boom arm, and articulated C-clamp clip.

export const meta = {
  id: 'mic_stand_with_clip',
  name: 'Mic Stand With Clip',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'adjustable_height', 'pivoting_boom', 'microphone_mount', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'microphone', 'stand', 'studio', 'concert', 'audio', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Center of the spring-flex microphone clip cradle for snapping handheld vocal microphones',
    top_stack: 'Upper shaft / boom accessory clamp mount for pop filters, phone holders, or stage indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stage_matte_black',
      options: ['stage_matte_black', 'chrome_vintage', 'studio_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.05,
      max: 1.65,
      step: 0.10
    },
    baseStyle: {
      type: 'select',
      group: 'structure',
      default: 'tripod',
      options: ['tripod', 'weighted_round']
    },
    hasBoomArm: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    boomTilt: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.15
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Stage Boom Stand',
      values: {
        colorway: 'stage_matte_black',
        accentColor: '',
        standHeight: 1.38,
        baseStyle: 'tripod',
        hasBoomArm: true,
        boomTilt: 0.25,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Straight Stand',
      values: {
        colorway: 'stage_matte_black',
        accentColor: '',
        standHeight: 1.05,
        baseStyle: 'weighted_round',
        hasBoomArm: false,
        boomTilt: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Tall Studio Brass Boom',
      values: {
        colorway: 'studio_brass',
        accentColor: '',
        standHeight: 1.65,
        baseStyle: 'tripod',
        hasBoomArm: true,
        boomTilt: 0.65,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Live Stage Night Mode',
      values: {
        colorway: 'stage_matte_black',
        accentColor: '#00E5FF',
        standHeight: 1.45,
        baseStyle: 'tripod',
        hasBoomArm: true,
        boomTilt: 0.45,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Vintage Chrome Weighted Boom',
      values: {
        colorway: 'chrome_vintage',
        accentColor: '#FF9E2C',
        standHeight: 1.35,
        baseStyle: 'weighted_round',
        hasBoomArm: true,
        boomTilt: 0.35,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'dynamic_stage_microphone',
    'stage_monitor_wedge',
    'studio_pop_filter_clamp',
    'guitar_amplifier_combo'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stage_matte_black', 'chrome_vintage', 'studio_brass'], 'stage_matte_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.05, 1.65, 1.38);
  const baseStyle = pick(options.baseStyle, ['tripod', 'weighted_round'], 'tripod');
  const hasBoomArm = options.hasBoomArm !== undefined ? Boolean(options.hasBoomArm) : true;
  const boomTilt = clamp(options.boomTilt, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, standHeight, baseStyle, hasBoomArm, boomTilt, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    stage_matte_black: { body: '#2E333C', chrome: '#B8C4D0', rubber: '#22262D', grip: '#3A414C', accent: '#D4A24C', led: '#00E5FF' },
    chrome_vintage:    { body: '#8E99A8', chrome: '#CFD8E3', rubber: '#282C34', grip: '#454D5A', accent: '#C93B4B', led: '#FF9E2C' },
    studio_brass:      { body: '#3B3532', chrome: '#D4A24C', rubber: '#262220', grip: '#4A423C', accent: '#E8BC5A', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.stage_matte_black;
  const ledHex = resolveHex(accentColor, pal.led);

  const rColLower = 0.0145;
  const rColUpper = 0.0102;
  const rBoom = 0.0088;
  const baseTopY = baseStyle === 'tripod' ? 0.22 : 0.095;
  const clutchY = standHeight * 0.56;
  const upperStartY = clutchY + 0.042;
  const upperLen = Math.max(0.32, standHeight - upperStartY - (hasBoomArm ? 0.06 : 0.085));
  const tripodSpread = 0.30;
  const rRoundBase = 0.175;
  const boomFrontLen = 0.34;
  const boomRearLen = 0.22;

  const L = strictLayout({
    standHeight,
    rColLower,
    rColUpper,
    rBoom,
    baseTopY,
    clutchY,
    upperStartY,
    upperLen,
    tripodSpread,
    rRoundBase,
    boomFrontLen,
    boomRearLen,
    clipStemH: 0.030,
    clipHingeY: 0.042,
    clipCradleY: 0.072,
    rJawInner: 0.0195
  });

  const matBody = makeMat('mat_stand_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.40,
    metalness: 0.46,
    hdrMetalness: 0.80,
    weathering: roleProfile.weatheringPreset
  });
  const matChrome = makeMat('mat_stand_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGrip = makeMat('mat_stand_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.72,
    metalness: 0.08,
    microKind: 'knurled_grip'
  });
  const matAccent = makeMat('mat_stand_accent', 'metal_hardware', {
    color: pal.accent,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matLed = makeMat('mat_stand_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stage_matte_black;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_stand_body) matByName.mat_stand_body.color.set(p.body);
    if (matByName.mat_stand_chrome) matByName.mat_stand_chrome.color.set(p.chrome);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_stand_grip) matByName.mat_stand_grip.color.set(p.grip);
    if (matByName.mat_stand_accent) matByName.mat_stand_accent.color.set(p.accent);
    if (matByName.mat_stand_led) {
      matByName.mat_stand_led.color.set(gHex);
      setDayEmissive(matByName.mat_stand_led, gHex, 0.18);
      setNightEmissive(matByName.mat_stand_led, gHex, 1.45);
    }
  });

  // ---- A. Base Assembly ----
  if (baseStyle === 'tripod') {
    const hubGeo = makeLatheProfile([
      [0, 0.135], [0.022, 0.135], [0.034, 0.152], [0.036, 0.205],
      [0.030, 0.222], [0.020, 0.228], [0, 0.228]
    ], 16);
    const baseHub = markNamedPart(makeMesh('base_tripod_hub', hubGeo, matBody));
    animGroup.add(baseHub);
    hubGeo.dispose();

    const lowerCollarGeo = makeLatheProfile([
      [0, 0.056], [0.022, 0.056], [0.028, 0.066], [0.028, 0.098], [0.020, 0.106], [0, 0.106]
    ], 14);
    const lowerCollar = makeMesh('base_lower_collar', lowerCollarGeo, matGrip);
    animGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    const endCapGeo = makeLatheProfile([
      [0, 0.040], [0.015, 0.042], [0.017, 0.058], [0, 0.058]
    ], 12);
    const endCap = makeMesh('base_center_cap', endCapGeo, matRubber);
    animGroup.add(endCap);
    endCapGeo.dispose();

    const hubKnob = makeMesh('base_hub_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.028, 0.032, 0.008, 2, 2.5)), matGrip);
    hubKnob.position.set(0, 0.180, -0.040);
    animGroup.add(hubKnob);

    const footGeo = makeLatheProfile([
      [0, 0], [0.022, 0], [0.023, 0.014], [0.017, 0.032], [0.012, 0.036], [0, 0.036]
    ], 12);
    const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.034, 0.028, 0.006, 1, 2.6));
    const legAngles = [Math.PI * 0.333, Math.PI, Math.PI * 1.667];

    for (let i = 0; i < 3; i++) {
      const ang = legAngles[i];
      const cx = Math.sin(ang);
      const cz = Math.cos(ang);
      const pHub = [cx * 0.030, 0.184, cz * 0.030];
      const pFoot = [cx * L.tripodSpread, 0.022, cz * L.tripodSpread];
      const pMid = [cx * (L.tripodSpread * 0.46), 0.108, cz * (L.tripodSpread * 0.46)];
      const pCollar = [cx * 0.024, 0.082, cz * 0.024];

      markNamedPart(makeStrutBetween(`tripod_leg_${i + 1}`, pHub, pFoot, [0.0115, 0.010], matBody, {
        parent: animGroup, embed: 0.014, radialSeg: 10
      }));
      makeStrutBetween(`tripod_brace_${i + 1}`, pCollar, pMid, 0.0065, matChrome, {
        parent: animGroup, embed: 0.012, radialSeg: 8
      });

      const foot = makeMesh(`tripod_foot_${i + 1}`, footGeo, matRubber);
      foot.position.set(cx * L.tripodSpread, 0, cz * L.tripodSpread);
      animGroup.add(foot);

      const clevis = makeMesh(`tripod_clevis_${i + 1}`, clevisGeo, matAccent);
      clevis.position.set(cx * 0.034, 0.182, cz * 0.034);
      clevis.rotation.y = ang;
      animGroup.add(clevis);
    }
    footGeo.dispose();
    clevisGeo.dispose();
  } else {
    const rubberRingGeo = makeLatheProfile([
      [0, 0], [L.rRoundBase + 0.006, 0], [L.rRoundBase + 0.006, 0.012], [L.rRoundBase - 0.002, 0.018], [0, 0.018]
    ], 24);
    const rubberRing = markNamedPart(makeMesh('base_rubber_ring', rubberRingGeo, matRubber));
    animGroup.add(rubberRing);
    rubberRingGeo.dispose();

    const plinthGeo = makeLatheProfile([
      [0, 0.012], [L.rRoundBase, 0.014], [L.rRoundBase - 0.006, 0.032],
      [L.rRoundBase * 0.72, 0.050], [0.068, 0.066], [0.042, 0.078], [0, 0.078]
    ], 24);
    const plinth = markNamedPart(makeMesh('base_weighted_plinth', plinthGeo, matBody));
    animGroup.add(plinth);
    plinthGeo.dispose();

    const rimBevel = makeMesh('base_rim_bevel', new THREE.TorusGeometry(0.112, 0.0055, 8, 24), matAccent);
    rimBevel.rotation.x = Math.PI * 0.5;
    rimBevel.position.set(0, 0.052, 0);
    animGroup.add(rimBevel);

    const flangeGeo = makeLatheProfile([
      [0, 0.072], [0.044, 0.072], [0.042, 0.092], [0.026, 0.104], [0.022, 0.116], [0, 0.116]
    ], 16);
    const flange = makeMesh('base_neck_flange', flangeGeo, matChrome);
    animGroup.add(flange);
    flangeGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.0055, 0.0055, 0.010, 6);
    for (let i = 0; i < 3; i++) {
      const a = i * ((Math.PI * 2) / 3) + Math.PI / 6;
      const bolt = makeMesh(`base_flange_bolt_${i + 1}`, boltGeo, matAccent);
      bolt.position.set(Math.sin(a) * 0.032, 0.092, Math.cos(a) * 0.032);
      animGroup.add(bolt);
    }
    boltGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.014, 0.074, 0.005, 1, 2.6));
    for (let i = 0; i < 4; i++) {
      const a = i * (Math.PI * 0.5) + Math.PI * 0.25;
      const rib = makeMesh(`base_weight_rib_${i + 1}`, ribGeo, matGrip);
      rib.position.set(Math.sin(a) * 0.125, 0.044, Math.cos(a) * 0.125);
      rib.rotation.y = a;
      rib.rotation.x = 0.22;
      animGroup.add(rib);
    }
    ribGeo.dispose();

    const rearCableGuard = makeMesh('base_rear_cable_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.024, 0.032, 0.007, 1, 2.5)), matRubber);
    rearCableGuard.position.set(0, 0.026, -L.rRoundBase + 0.004);
    animGroup.add(rearCableGuard);
  }

  // ---- B. Lower Column & Height-Adjustment Clutch ----
  const colBotY = baseStyle === 'tripod' ? 0.056 : 0.092;
  const lowerColGeo = makeLatheProfile([
    [0, colBotY], [L.rColLower, colBotY], [L.rColLower, L.clutchY + 0.012], [0, L.clutchY + 0.012]
  ], 14);
  const lowerCol = markNamedPart(makeMesh('column_lower_tube', lowerColGeo, matBody));
  animGroup.add(lowerCol);
  lowerColGeo.dispose();

  const cableClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.026, 0.030, 0.006, 1, 2.5));
  const clipLow = makeMesh('column_cable_clip_low', cableClipGeo, matRubber);
  clipLow.position.set(0, colBotY + (L.clutchY - colBotY) * 0.45, -L.rColLower - 0.010);
  animGroup.add(clipLow);

  const clutchGeo = makeLatheProfile([
    [0, L.clutchY - 0.046], [0.018, L.clutchY - 0.046], [0.026, L.clutchY - 0.034],
    [0.022, L.clutchY - 0.004], [0.026, L.clutchY + 0.028], [0.021, L.clutchY + 0.044],
    [0.014, L.clutchY + 0.048], [0, L.clutchY + 0.048]
  ], 16);
  const clutchBody = markNamedPart(makeMesh('clutch_height_collar', clutchGeo, matGrip));
  animGroup.add(clutchBody);
  clutchGeo.dispose();

  const clutchRibGeo = makeRoundedBox(0.007, 0.056, 0.009, 0.0025, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const a = i * (Math.PI * 0.5) + Math.PI * 0.25;
    const rib = makeMesh(`clutch_grip_rib_${i + 1}`, clutchRibGeo, matRubber);
    rib.position.set(Math.sin(a) * 0.0235, L.clutchY - 0.002, Math.cos(a) * 0.0235);
    rib.rotation.y = a;
    animGroup.add(rib);
  }
  clutchRibGeo.dispose();

  const clutchRing = makeMesh('clutch_accent_ring', new THREE.TorusGeometry(0.0215, 0.0038, 8, 18), matAccent);
  clutchRing.rotation.x = Math.PI * 0.5;
  clutchRing.position.set(0, L.clutchY + 0.036, 0);
  animGroup.add(clutchRing);

  const clutchLed = makeMesh('clutch_status_led', new THREE.TorusGeometry(0.0235, 0.0028, 8, 18), matLed, false);
  clutchLed.rotation.x = Math.PI * 0.5;
  clutchLed.position.set(0, L.clutchY - 0.036, 0);
  animGroup.add(clutchLed);

  const badgePlate = makeMesh('column_badge_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.056, 0.012, 0.003, 1, 2.6)), matChrome);
  badgePlate.position.set(0, L.clutchY - 0.115, L.rColLower + 0.004);
  animGroup.add(badgePlate);

  const matBadgeDecal = makeCanvasDecal('mat_stand_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8BC5A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STAGE', w * 0.5, h * 0.44, w - 24);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('MS-01', w * 0.5, h * 0.76, w - 24);
  }, { width: 128, height: 192, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('column_brand_badge', badgePlate, matBadgeDecal, [0.028, 0.048], {
    face: '+z',
    surfaceOffset: 0.0025,
    parent: animGroup
  });

  // ---- C. Telescoping Upper Shaft (Prismatic Slide) ----
  const shaftSlidePivot = markNamedPart(mountPivotAtLocal('shaft_slide_pivot', animGroup, [0, L.upperStartY, 0], {
    role: 'height_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-0.20, 0.20] },
    defaultOpenRatio: 0.0
  }));

  const upperColGeo = makeLatheProfile([
    [0, -0.045], [L.rColUpper, -0.045], [L.rColUpper, L.upperLen], [0, L.upperLen]
  ], 14);
  const upperCol = markNamedPart(makeMesh('column_upper_tube', upperColGeo, matChrome));
  shaftSlidePivot.add(upperCol);
  upperColGeo.dispose();

  const clipMid = makeMesh('column_cable_clip_mid', cableClipGeo, matRubber);
  clipMid.position.set(0, L.upperLen * 0.52, -L.rColUpper - 0.009);
  shaftSlidePivot.add(clipMid);
  cableClipGeo.dispose();

  const topCollarGeo = makeLatheProfile([
    [0, L.upperLen - 0.015], [0.014, L.upperLen - 0.015], [0.017, L.upperLen + 0.004],
    [0.014, L.upperLen + 0.022], [0.011, L.upperLen + 0.036], [0, L.upperLen + 0.036]
  ], 14);
  const topCollar = makeMesh('top_adapter_collar', topCollarGeo, matAccent);
  shaftSlidePivot.add(topCollar);
  topCollarGeo.dispose();

  const jamNut = makeMesh('top_jam_nut', new THREE.CylinderGeometry(0.0165, 0.0165, 0.011, 6), matChrome);
  jamNut.position.set(0, L.upperLen + 0.018, 0);
  shaftSlidePivot.add(jamNut);

  // ---- D. Optional Articulated Boom Arm ----
  let clipParent = shaftSlidePivot;
  let clipMountPos = [0, L.upperLen + 0.032, 0];
  let topStackParent = shaftSlidePivot;
  let topStackPos = [0, L.upperLen * 0.85, L.rColUpper + 0.012];

  if (hasBoomArm) {
    const swivelY = L.upperLen + 0.044;
    const swivelHousing = markNamedPart(makeMesh(
      'boom_swivel_housing',
      bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.052, 0.048, 0.010, 2, 2.5)),
      matBody
    ));
    swivelHousing.position.set(0, swivelY, 0);
    shaftSlidePivot.add(swivelHousing);

    makeStrutBetween('boom_tbar_stem', [0.018, swivelY, 0], [0.058, swivelY, 0], 0.0065, matChrome, {
      parent: shaftSlidePivot, embed: 0.008, radialSeg: 8
    });
    const tbarHandle = makeMesh('boom_tbar_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.072, 0.020, 0.006, 2, 2.5)), matGrip);
    tbarHandle.position.set(0.062, swivelY, 0);
    shaftSlidePivot.add(tbarHandle);

    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', shaftSlidePivot, [0, swivelY + 0.008, 0], {
      role: 'boom_tilt',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-55, 45] },
      defaultOpenRatio: boomTilt
    }));
    const boomTiltRad = -(boomTilt - 0.35) * 0.65;
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_tilt_offset', { rot: [boomTiltRad, 0, 0] });

    markNamedPart(makeStrutBetween('boom_arm_tube', [0, 0, -L.boomRearLen], [0, 0, L.boomFrontLen], L.rBoom, matChrome, {
      parent: boomOffset, embed: 0.012, radialSeg: 12
    }));

    const sleeveGeo = makeLatheProfile([
      [0, -0.042], [0.016, -0.042], [0.019, -0.026], [0.019, 0.026], [0.016, 0.042], [0, 0.042]
    ], 14);
    const clampSleeve = makeMesh('boom_clamp_sleeve', sleeveGeo, matGrip);
    clampSleeve.rotation.x = Math.PI * 0.5;
    boomOffset.add(clampSleeve);
    sleeveGeo.dispose();

    const cwGeo = makeLatheProfile([
      [0, -0.052], [0.018, -0.050], [0.028, -0.036], [0.028, 0.016], [0.017, 0.036], [0, 0.036]
    ], 16);
    const counterweight = markNamedPart(makeMesh('boom_counterweight', cwGeo, matBody));
    counterweight.rotation.x = Math.PI * 0.5;
    counterweight.position.set(0, 0, -L.boomRearLen);
    boomOffset.add(counterweight);
    cwGeo.dispose();

    const cwCap = makeMesh('boom_counterweight_cap', new THREE.TorusGeometry(0.024, 0.0045, 8, 16), matAccent);
    cwCap.position.set(0, 0, -L.boomRearLen - 0.036);
    boomOffset.add(cwCap);

    const boomClip = makeMesh('boom_cable_clip', bakeConvexEdgeHighlight(makeRoundedBox(0.020, 0.024, 0.022, 0.005, 1, 2.5)), matRubber);
    boomClip.position.set(0, -L.rBoom - 0.008, L.boomFrontLen * 0.45);
    boomOffset.add(boomClip);

    const tipCollarGeo = makeLatheProfile([
      [0, -0.016], [0.013, -0.016], [0.016, 0.002], [0.012, 0.018], [0, 0.018]
    ], 12);
    const tipCollar = makeMesh('boom_tip_collar', tipCollarGeo, matAccent);
    tipCollar.rotation.x = Math.PI * 0.5;
    tipCollar.position.set(0, 0, L.boomFrontLen);
    boomOffset.add(tipCollar);
    tipCollarGeo.dispose();

    clipParent = boomOffset;
    clipMountPos = [0, 0.010, L.boomFrontLen + 0.012];
    topStackParent = boomOffset;
    topStackPos = [0, L.rBoom + 0.010, L.boomFrontLen * 0.68];
  }

  // ---- E. Pivoting Microphone Clip ----
  const clipPivot = markNamedPart(mountPivotAtLocal('clip_pivot', clipParent, clipMountPos, {
    role: 'clip_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 75] },
    defaultOpenRatio: boomTilt
  }));
  const clipPreviewRotX = hasBoomArm ? (boomTilt - 0.35) * 0.45 - 0.16 : -(boomTilt - 0.25) * 0.42 - 0.12;
  const clipOffset = makeOffsetGroup(clipPivot, 'clip_tilt_offset', { rot: [clipPreviewRotX, 0, 0] });

  const stemGeo = makeLatheProfile([
    [0, -0.010], [0.013, -0.010], [0.016, 0.006], [0.015, 0.024], [0.012, L.clipStemH], [0, L.clipStemH]
  ], 14);
  const clipStem = markNamedPart(makeMesh('clip_base_stem', stemGeo, matBody));
  clipOffset.add(clipStem);
  stemGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009, 0.032, 0.028, 0.003, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const yoke = makeMesh(`clip_hinge_yoke_${sgn > 0 ? 'l' : 'r'}`, yokeGeo, matBody);
    yoke.position.set(sgn * 0.015, L.clipHingeY, 0);
    clipOffset.add(yoke);
  }
  yokeGeo.dispose();

  const thumbKnobGeo = makeLatheProfile([
    [0, 0], [0.012, 0.002], [0.015, 0.008], [0.014, 0.020], [0.009, 0.024], [0, 0.024]
  ], 12);
  const thumbKnob = makeMesh('clip_tension_knob', thumbKnobGeo, matAccent);
  thumbKnob.rotation.z = -Math.PI * 0.5;
  thumbKnob.position.set(0.019, L.clipHingeY, 0);
  clipOffset.add(thumbKnob);
  thumbKnobGeo.dispose();

  const knobNut = makeMesh('clip_tension_nut', new THREE.CylinderGeometry(0.010, 0.010, 0.010, 6), matChrome);
  knobNut.rotation.z = Math.PI * 0.5;
  knobNut.position.set(-0.021, L.clipHingeY, 0);
  clipOffset.add(knobNut);

  const saddle = markNamedPart(makeMesh(
    'clip_cradle_saddle',
    bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.018, 0.056, 0.005, 2, 2.5)),
    matBody
  ));
  saddle.position.set(0, L.clipCradleY - 0.020, 0.004);
  clipOffset.add(saddle);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const jawPts = [];
    const linerPts = [];
    for (let k = 0; k <= 8; k++) {
      const u = k / 8;
      const theta = -Math.PI * 0.44 + u * (Math.PI * 0.78);
      const rOuter = L.rJawInner + 0.006;
      const rIn = L.rJawInner + 0.0015;
      jawPts.push([sgn * Math.cos(theta) * rOuter, L.clipCradleY + Math.sin(theta) * rOuter, 0.004]);
      linerPts.push([sgn * Math.cos(theta) * rIn, L.clipCradleY + Math.sin(theta) * rIn, 0.004]);
    }
    const jawGeo = makeTaperedTube(jawPts, [0.0062, 0.0056, 0.0048], 12, 8, {
      profile: 'strap',
      aspect: 4.2,
      normalHint: [0, 0, 1]
    });
    const jawMesh = markNamedPart(makeMesh(`clip_jaw_${tag}`, jawGeo, matBody));
    clipOffset.add(jawMesh);
    jawGeo.dispose();

    const linerGeo = makeTaperedTube(linerPts, [0.0038, 0.0036, 0.0032], 10, 6, {
      profile: 'strap',
      aspect: 3.6,
      normalHint: [0, 0, 1]
    });
    const linerMesh = makeMesh(`clip_rubber_liner_${tag}`, linerGeo, matRubber);
    clipOffset.add(linerMesh);
    linerGeo.dispose();
  }

  const clipLed = makeMesh('clip_ready_led', new THREE.SphereGeometry(0.0045, 8, 6), matLed, false);
  clipLed.position.set(0, L.clipCradleY - 0.020, 0.032);
  clipOffset.add(clipLed);

  // ---- F. Sockets & Analytical Colliders ----
  addSocket('slot_1', clipOffset, [0, L.clipCradleY, 0.004], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('top_stack', topStackParent, topStackPos, [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  const baseHalf = baseStyle === 'tripod' ? L.tripodSpread : L.rRoundBase;
  addCollider({
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.baseTopY * 0.5, 0],
    halfExtents: [baseHalf, L.baseTopY * 0.5, baseHalf],
    layer: 'prop'
  });
  addCollider({
    name: 'col_stand_column',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.standHeight * 0.5, 0],
    radius: 0.036,
    height: L.standHeight,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider(clipOffset, {
    name: 'col_mic_clip',
    type: 'box',
    parentNode: clipOffset,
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