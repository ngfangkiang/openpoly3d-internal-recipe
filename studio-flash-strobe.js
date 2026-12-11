// Asset: studio_flash_strobe | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Studio monolight flash strobe on telescoping tripod stand with articulated yoke, parabolic dish, xenon core & optional barn doors.

export const meta = {
  id: 'studio_flash_strobe',
  name: 'Studio Flash Strobe',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'articulated_head', 'customizable_colorway'],
  sceneTags: ['lighting', 'studio', 'strobe', 'flash', 'photography', 'lamp', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Front center of xenon reflector dish for strobe burst VFX or light cones',
    top_stack: 'Top cold-shoe rail on strobe head for wireless triggers or receivers',
    base_slot: 'Lower tripod spreader hub for sandbags or portable battery packs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_graphite',
      options: ['studio_graphite', 'cinema_amber', 'cyber_cyan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.15,
      max: 2.15,
      step: 0.05
    },
    hasBarnDoors: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    headTiltDeg: {
      type: 'number',
      group: 'state',
      default: -8,
      min: -35,
      max: 35,
      step: 5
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
      label: 'Studio Graphite 600Ws',
      values: { colorway: 'studio_graphite', accentColor: '', standHeight: 1.55, hasBarnDoors: true, headTiltDeg: -8, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Rim-Light Bare Dish',
      values: { colorway: 'cinema_amber', accentColor: '', standHeight: 1.15, hasBarnDoors: false, headTiltDeg: 0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Key-Light Rig',
      values: { colorway: 'studio_graphite', accentColor: '#FF9E2C', standHeight: 2.15, hasBarnDoors: true, headTiltDeg: -15, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Flash Strobe (Night)',
      values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', standHeight: 1.65, hasBarnDoors: true, headTiltDeg: -5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'High Up-Lit Backdrop Strobe',
      values: { colorway: 'cinema_amber', accentColor: '#FF3B6B', standHeight: 1.85, hasBarnDoors: false, headTiltDeg: 20, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'studio_softbox_light',
    'photography_tripod_camera',
    'studio_backdrop_stand',
    'portable_battery_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeCogPoints, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_graphite', 'cinema_amber', 'cyber_cyan'], 'studio_graphite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.15, 2.15, 1.55);
  const hasBarnDoors = options.hasBarnDoors !== undefined ? Boolean(options.hasBarnDoors) : true;
  const headTiltDeg = clamp(options.headTiltDeg, -35, 35, -8);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasBarnDoors, headTiltDeg, nightMode, scale: scaleVal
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
    studio_graphite: { body: '#363C46', rubber: '#22262E', metal: '#B8C4D0', trim: '#D4A24C', flash: '#FFF6E5', lcd: '#00E5FF' },
    cinema_amber:    { body: '#453B34', rubber: '#262220', metal: '#C4B8A8', trim: '#E59A38', flash: '#FFE4B5', lcd: '#FF9E2C' },
    cyber_cyan:      { body: '#2B3544', rubber: '#1C222B', metal: '#A6C0D8', trim: '#2F6FD6', flash: '#E6FAFF', lcd: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_graphite;
  const flashHex = resolveHex(accentColor, pal.flash);
  const lcdHex = resolveHex(accentColor, pal.lcd);

  const S = scaleVal;
  const totalH = standHeight * S;
  const footH = 0.032 * S;
  const legSpreadR = 0.44 * S;
  const hubY = 0.14 * S;
  const collarBotY = 0.42 * S;
  const mastBaseY = hubY;
  const yokeBaseY = totalH - 0.24 * S;
  const mastLen = Math.max(0.45 * S, yokeBaseY - mastBaseY);
  const stage1TopY = mastBaseY + mastLen * 0.44;
  const stage2TopY = mastBaseY + mastLen * 0.76;
  const headPivotY = totalH;

  const bodyW = 0.20 * S;
  const bodyH = 0.20 * S;
  const bodyD = 0.30 * S;
  const yokeHalfW = bodyW * 0.5 + 0.036 * S;
  const rMast1 = 0.024 * S;
  const rMast2 = 0.019 * S;
  const rMast3 = 0.014 * S;
  const rMount = 0.072 * S;
  const rDish = 0.155 * S;
  const dishDepth = 0.165 * S;
  const dishBackZ = bodyD * 0.5 + 0.028 * S;
  const dishFrontZ = dishBackZ + dishDepth;
  const tiltRad = (headTiltDeg * Math.PI) / 180;

  const L = strictLayout({
    S, totalH, footH, legSpreadR, hubY, collarBotY, mastBaseY, yokeBaseY,
    mastLen, stage1TopY, stage2TopY, headPivotY,
    bodyW, bodyH, bodyD, yokeHalfW,
    rMast1, rMast2, rMast3, rMount, rDish, dishDepth, dishBackZ, dishFrontZ,
    tiltRad, hasBarnDoors
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matBody = makeMat('mat_strobe_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_strobe_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_strobe_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_strobe_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
  });
  const matReflector = makeMat('mat_strobe_reflector', 'metal_hardware', {
    color: '#DDE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
  });
  const matGlass = makeMat('mat_strobe_glass', 'glass_clear', {
    color: '#DCF0FA', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matFlashCore = makeMat('mat_strobe_flash', 'emissive_core', {
    color: flashHex, roughness: 0.12, metalness: 0.10,
    emissive: flashHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: flashHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flashHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_strobe_led', 'emissive_core', {
    color: '#3FB950', roughness: 0.16, metalness: 0.10,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.28,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.45
  });

  const matLcdDecal = makeCanvasDecal('mat_strobe_lcd', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B4C6F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 64px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('1/1  600Ws', 28, 96, w - 56);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('CH 04 · GRP A · HSS', 28, 154, w - 56);

    for (let i = 0; i < 10; i++) {
      ctx2d.fillStyle = i < 8 ? '#00E5FF' : '#26384B';
      ctx2d.fillRect(28 + i * 44, 184, 34, 36);
    }
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.10, transparent: false,
    emissive: lcdHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: lcdHex, dayEmissiveIntensity: 0.22,
    nightEmissive: lcdHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matSideBadge = makeCanvasDecal('mat_strobe_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STROBE 600X', w * 0.5, h * 0.64, w - 32);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_graphite;
    const fHex = rHex(applied.accentColor, p.flash);
    const lHex = rHex(applied.accentColor, p.lcd);
    if (matByName.mat_strobe_body) matByName.mat_strobe_body.color.set(p.body);
    if (matByName.mat_strobe_rubber) matByName.mat_strobe_rubber.color.set(p.rubber);
    if (matByName.mat_strobe_metal) matByName.mat_strobe_metal.color.set(p.metal);
    if (matByName.mat_strobe_trim) matByName.mat_strobe_trim.color.set(p.trim);
    if (matByName.mat_strobe_flash) {
      matByName.mat_strobe_flash.color.set(fHex);
      setDayEmissive(matByName.mat_strobe_flash, fHex, 0.22);
      setNightEmissive(matByName.mat_strobe_flash, fHex, 1.65);
    }
    if (matByName.mat_strobe_led) {
      setDayEmissive(matByName.mat_strobe_led, '#3FB950', 0.28);
      setNightEmissive(matByName.mat_strobe_led, '#3FB950', 1.45);
    }
    if (matByName.mat_strobe_lcd) {
      setDayEmissive(matByName.mat_strobe_lcd, lHex, 0.22);
      setNightEmissive(matByName.mat_strobe_lcd, lHex, 1.15);
    }
  });

  // ---- [1] Tripod Light Stand & Telescoping Mast ----
  const standGroup = makeGroup('tripod_stand_group');
  animGroup.add(standGroup);

  const legAngles = [-Math.PI * 0.5, Math.PI / 6, (5 * Math.PI) / 6];
  const footGeo = makeRoundedBox(0.056 * S, L.footH, 0.072 * S, 0.010 * S, { smoothness: 2.3 });

  for (const [idx, ang] of legAngles.entries()) {
    const fx = Math.cos(ang) * L.legSpreadR;
    const fz = Math.sin(ang) * L.legSpreadR;

    const foot = makeMesh(`stand_foot_${idx + 1}`, footGeo, matRubber);
    foot.position.set(fx, L.footH * 0.5, fz);
    foot.rotation.y = -ang + Math.PI * 0.5;
    standGroup.add(foot);

    makeStrutBetween(
      `stand_leg_${idx + 1}`,
      [fx, L.footH * 0.65, fz],
      [0, L.collarBotY, 0],
      [0.013 * S, 0.014 * S],
      matBody,
      { embed: 0.016 * S, radialSeg: lodSeg(10, 6), parent: standGroup }
    );

    const midX = fx * 0.54;
    const midZ = fz * 0.54;
    const midY = L.footH * 0.65 + (L.collarBotY - L.footH * 0.65) * 0.46;
    makeStrutBetween(
      `stand_brace_${idx + 1}`,
      [midX, midY, midZ],
      [0, L.hubY, 0],
      0.009 * S,
      matMetal,
      { embed: 0.014 * S, radialSeg: lodSeg(8, 6), parent: standGroup }
    );
  }
  footGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -0.025 * S], [0.036 * S, -0.025 * S], [0.042 * S, -0.010 * S],
    [0.042 * S, 0.022 * S], [0.030 * S, 0.032 * S], [0, 0.032 * S]
  ], lodSeg(16, 10));
  const hubMesh = markNamedPart(makeMesh('stand_spreader_hub', hubGeo, matRubber));
  hubMesh.position.set(0, L.hubY, 0);
  standGroup.add(hubMesh);
  hubGeo.dispose();

  const makeMastStage = (name, y0, y1, rTube, mat) => {
    const geo = makeLatheProfile([
      [0, y0], [rTube, y0], [rTube, y1], [0, y1]
    ], lodSeg(16, 10));
    const m = makeMesh(name, geo, mat);
    standGroup.add(m);
    geo.dispose();
    return m;
  };
  markNamedPart(makeMastStage('stand_mast_lower', L.mastBaseY, L.stage1TopY, L.rMast1, matBody));
  makeMastStage('stand_mast_mid', L.stage1TopY - 0.02 * S, L.stage2TopY, L.rMast2, matMetal);
  makeMastStage('stand_mast_upper', L.stage2TopY - 0.02 * S, L.yokeBaseY + 0.02 * S, L.rMast3, matMetal);

  const lockKnobGeo = makeRoundedBox(0.036 * S, 0.026 * S, 0.024 * S, 0.006 * S, { smoothness: 2.4 });
  const collarHeights = [
    [1, L.collarBotY, L.rMast1 + 0.015 * S, 0.052 * S],
    [2, L.stage1TopY, L.rMast1 + 0.010 * S, 0.048 * S],
    [3, L.stage2TopY, L.rMast2 + 0.010 * S, 0.044 * S]
  ];
  for (const [cIdx, cy, rCol, ch] of collarHeights) {
    const colGeo = makeLatheProfile([
      [0, -ch * 0.5], [rCol * 0.92, -ch * 0.5], [rCol, -ch * 0.35],
      [rCol, ch * 0.35], [rCol * 0.90, ch * 0.5], [0, ch * 0.5]
    ], lodSeg(14, 10));
    const collar = makeMesh(`stand_lock_collar_${cIdx}`, colGeo, matRubber);
    collar.position.set(0, cy, 0);
    standGroup.add(collar);
    colGeo.dispose();

    const knob = makeMesh(`stand_lock_knob_${cIdx}`, lockKnobGeo, matTrim);
    knob.position.set(rCol + 0.018 * S, cy, 0);
    standGroup.add(knob);
  }
  lockKnobGeo.dispose();

  // ---- [2] Yoke Bracket & Tilt Lock Handwheels ----
  const yokeRecGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.068 * S, 0.064 * S, 0.010 * S, { smoothness: 2.4 }));
  const yokeReceiver = markNamedPart(makeMesh('yoke_spigot_receiver', yokeRecGeo, matRubber));
  yokeReceiver.position.set(0, L.yokeBaseY, 0);
  standGroup.add(yokeReceiver);
  yokeRecGeo.dispose();

  const yokeCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.028 * S, 0.028 * S, 0.044 * S, 0.008 * S, { smoothness: 2.4 }));
  const yokeCross = makeMesh('yoke_crossbar', yokeCrossGeo, matMetal);
  yokeCross.position.set(0, L.yokeBaseY + 0.038 * S, 0);
  standGroup.add(yokeCross);
  yokeCrossGeo.dispose();

  const armH = L.headPivotY - (L.yokeBaseY + 0.032 * S) + 0.034 * S;
  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, armH, 0.042 * S, 0.007 * S, { smoothness: 2.4 }));
  const wheelPts = makeCogPoints(10, 0.034 * S, 0.027 * S, 0.5);
  const wheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wheelPts, 0.022 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const arm = makeMesh(`yoke_arm_${sideTag}`, yokeArmGeo, matMetal);
    arm.position.set(sx * L.yokeHalfW, L.yokeBaseY + 0.032 * S + armH * 0.5, 0);
    standGroup.add(arm);

    const wheel = makeMesh(`yoke_tilt_wheel_${sideTag}`, wheelGeo, matTrim);
    wheel.position.set(sx * (L.yokeHalfW + 0.022 * S), L.headPivotY, 0);
    standGroup.add(wheel);

    makeStrutBetween(
      `yoke_axle_${sideTag}`,
      [sx * (L.yokeHalfW + 0.015 * S), L.headPivotY, 0],
      [sx * (L.bodyW * 0.44), L.headPivotY, 0],
      0.011 * S,
      matMetal,
      { embed: 0.010 * S, radialSeg: lodSeg(10, 6), parent: standGroup }
    );
  }
  yokeArmGeo.dispose();
  wheelGeo.dispose();

  // ---- [3] Articulated Strobe Head Pivot & Offset ----
  const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', animGroup, [0, L.headPivotY, 0], {
    role: 'head_tilt_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] }
  }));
  const headTiltOffset = makeOffsetGroup(headTiltPivot, 'head_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  // Main Monolight Housing
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.034 * S, { smoothness: smoothVal });
  const bodyMesh = markNamedPart(makeMesh('strobe_housing', bodyGeo, matBody));
  headTiltOffset.add(bodyMesh);
  bodyGeo.dispose();

  // Front Anodized Shroud Band (stepped slightly proud for zero coplanar Z-fighting)
  const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.014 * S, L.bodyH + 0.014 * S, 0.056 * S, 0.024 * S, { smoothness: 2.4 }));
  const shroudMesh = makeMesh('strobe_front_shroud', shroudGeo, matTrim);
  shroudMesh.position.set(0, 0, L.bodyD * 0.5 - 0.048 * S);
  headTiltOffset.add(shroudMesh);
  shroudGeo.dispose();

  // Side Recessed Cooling Vents & Branding Badges
  const ventGeoL = makeRecessedPanel(0.024 * S, L.bodyH * 0.44, L.bodyD * 0.42, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '+x' });
  const ventL = makeMesh('strobe_vent_l', ventGeoL, matRubber);
  ventL.position.set(L.bodyW * 0.5 + 0.004 * S, -0.018 * S, -0.02 * S);
  headTiltOffset.add(ventL);
  ventGeoL.dispose();

  const ventGeoR = makeRecessedPanel(0.024 * S, L.bodyH * 0.44, L.bodyD * 0.42, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '-x' });
  const ventR = makeMesh('strobe_vent_r', ventGeoR, matRubber);
  ventR.position.set(-L.bodyW * 0.5 - 0.004 * S, -0.018 * S, -0.02 * S);
  headTiltOffset.add(ventR);
  ventGeoR.dispose();

  mountSurfaceDecal('strobe_badge_l', bodyMesh, matSideBadge, [0.11 * S, 0.040 * S], {
    face: '+x', offsetUV: [-0.02 * S, 0.048 * S], surfaceOffset: 0.0045 * S, parent: headTiltOffset
  });
  mountSurfaceDecal('strobe_badge_r', bodyMesh, matSideBadge, [0.11 * S, 0.040 * S], {
    face: '-x', offsetUV: [0.02 * S, 0.048 * S], surfaceOffset: 0.0045 * S, parent: headTiltOffset
  });

  // Top Carry Handle, Cold-Shoe Mount & Asymmetric Sync Antenna (Top-Down + Hero Asymmetry)
  const handleGeo = makeTaperedTube([
    [0, L.bodyH * 0.46, -0.095 * S],
    [0, L.bodyH * 0.5 + 0.056 * S, -0.072 * S],
    [0, L.bodyH * 0.5 + 0.062 * S, 0.045 * S],
    [0, L.bodyH * 0.46, 0.070 * S]
  ], 0.012 * S, lodSeg(14, 10), lodSeg(10, 6));
  const handleMesh = markNamedPart(makeMesh('strobe_top_handle', handleGeo, matRubber));
  headTiltOffset.add(handleMesh);
  handleGeo.dispose();

  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.044 * S, 0.004 * S, { smoothness: 2.5 }));
  const shoeMesh = makeMesh('strobe_cold_shoe', shoeGeo, matMetal);
  shoeMesh.position.set(0, L.bodyH * 0.5 + 0.006 * S, -0.015 * S);
  headTiltOffset.add(shoeMesh);
  shoeGeo.dispose();

  const slaveDomeGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.010 * S], [0.013 * S, 0.022 * S], [0, 0.026 * S]
  ], lodSeg(12, 8));
  const slaveDome = makeMesh('strobe_optical_slave', slaveDomeGeo, matGlass, false);
  slaveDome.position.set(-0.045 * S, L.bodyH * 0.5 - 0.002 * S, 0.055 * S);
  headTiltOffset.add(slaveDome);
  slaveDomeGeo.dispose();

  // Asymmetric wireless sync antenna on +X upper rear
  const antGeo = makeTaperedTube([
    [L.bodyW * 0.46, L.bodyH * 0.28, -L.bodyD * 0.34],
    [L.bodyW * 0.5 + 0.024 * S, L.bodyH * 0.32, -L.bodyD * 0.34],
    [L.bodyW * 0.5 + 0.026 * S, L.bodyH * 0.5 + 0.095 * S, -L.bodyD * 0.36]
  ], [0.010 * S, 0.008 * S, 0.005 * S], lodSeg(10, 6), lodSeg(8, 6));
  const antMesh = makeMesh('strobe_sync_antenna', antGeo, matRubber);
  headTiltOffset.add(antMesh);
  antGeo.dispose();

  // ---- [4] Rear Control Panel & Telemetry LCD (Back-3/4 Polish) ----
  const rearBezelGeo = makeRecessedPanel(L.bodyW * 0.78, L.bodyH * 0.78, 0.030 * S, 0.016 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' });
  const rearBezel = markNamedPart(makeMesh('strobe_rear_panel', rearBezelGeo, matRubber));
  rearBezel.position.set(0, 0, -L.bodyD * 0.5 - 0.006 * S);
  headTiltOffset.add(rearBezel);
  rearBezelGeo.dispose();

  mountSurfaceDecal('strobe_lcd_screen', rearBezel, matLcdDecal, [L.bodyW * 0.58, L.bodyH * 0.29], {
    face: '-z', offsetUV: [0, 0.032 * S], surfaceOffset: 0.0045 * S, insideRecess: true, recessDepth: 0.011 * S, parent: headTiltOffset
  });

  const dialGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.018 * S], [0.020 * S, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(16, 10));
  const powerDial = makeMesh('strobe_power_dial', dialGeo, matTrim);
  powerDial.rotation.x = -Math.PI * 0.5;
  powerDial.position.set(-0.042 * S, -0.038 * S, -L.bodyD * 0.5 - 0.014 * S);
  headTiltOffset.add(powerDial);
  dialGeo.dispose();

  const btnGeo = makeRoundedBox(0.020 * S, 0.014 * S, 0.014 * S, 0.004 * S, { smoothness: 2.4 });
  for (const [bIdx, bx] of [[1, 0.006 * S], [2, 0.034 * S], [3, 0.062 * S]]) {
    const btn = makeMesh(`strobe_ctrl_btn_${bIdx}`, btnGeo, bIdx === 1 ? matTrim : matMetal);
    btn.position.set(bx, -0.038 * S, -L.bodyD * 0.5 - 0.016 * S);
    headTiltOffset.add(btn);
  }
  btnGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  const readyLed = makeMesh('strobe_ready_led', ledGeo, matStatusLed, false);
  readyLed.position.set(0.056 * S, 0.058 * S, -L.bodyD * 0.5 - 0.014 * S);
  headTiltOffset.add(readyLed);
  ledGeo.dispose();

  // Power Cord Boot on Lower Rear
  const cordGeo = makeTaperedTube([
    [0, -L.bodyH * 0.44, -L.bodyD * 0.36],
    [0, -L.bodyH * 0.5 - 0.055 * S, -L.bodyD * 0.38],
    [0.018 * S, -L.bodyH * 0.5 - 0.14 * S, -L.bodyD * 0.24]
  ], [0.014 * S, 0.009 * S, 0.007 * S], lodSeg(10, 6), lodSeg(8, 6));
  const cordBoot = makeMesh('strobe_power_boot', cordGeo, matRubber);
  headTiltOffset.add(cordBoot);
  cordGeo.dispose();

  // ---- [5] Bowens Mount, Parabolic Reflector Dish & Xenon Core ----
  const mountGeo = makeLatheProfile([
    [0, 0], [L.rMount + 0.014 * S, 0], [L.rMount + 0.014 * S, 0.024 * S],
    [L.rMount, 0.034 * S], [0, 0.034 * S]
  ], lodSeg(20, 12));
  const mountMesh = makeMesh('strobe_bowens_collar', mountGeo, matMetal);
  mountMesh.rotation.x = Math.PI * 0.5;
  mountMesh.position.set(0, 0, L.bodyD * 0.5 - 0.006 * S);
  headTiltOffset.add(mountMesh);
  mountGeo.dispose();

  // Watertight Double-Walled Parabolic Reflector Dish (+Y lathe rotated +90° X -> +Z)
  const dishWall = 0.010 * S;
  const dishGeo = makeLatheProfile([
    [0, 0],
    [L.rMount, 0],
    [L.rMount * 1.12, L.dishDepth * 0.22],
    [L.rDish * 0.84, L.dishDepth * 0.62],
    [L.rDish, L.dishDepth * 0.94],
    [L.rDish + 0.008 * S, L.dishDepth],
    [L.rDish - dishWall, L.dishDepth],
    [L.rDish * 0.84 - dishWall, L.dishDepth * 0.62],
    [L.rMount * 1.06 - dishWall, L.dishDepth * 0.24],
    [L.rMount * 0.82, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(28, 16));
  const dishMesh = markNamedPart(makeMesh('strobe_reflector_dish', dishGeo, matReflector));
  dishMesh.rotation.x = Math.PI * 0.5;
  dishMesh.position.set(0, 0, L.dishBackZ);
  headTiltOffset.add(dishMesh);
  dishGeo.dispose();

  // Standard Energy Core Node (core_pivot) inside Reflector Dish
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headTiltOffset, [0, 0, L.dishBackZ + 0.024 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const socketBaseGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.040 * S, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(14, 10));
  const socketBase = makeMesh('xenon_ceramic_base', socketBaseGeo, matBody);
  socketBase.rotation.x = Math.PI * 0.5;
  corePivot.add(socketBase);
  socketBaseGeo.dispose();

  const xenonTubeGeo = new THREE.TorusGeometry(0.046 * S, 0.011 * S, lodSeg(10, 6), lodSeg(22, 14));
  const xenonTube = markNamedPart(makeMesh('xenon_flash_tube', xenonTubeGeo, matFlashCore, false));
  xenonTube.position.set(0, 0, 0.048 * S);
  corePivot.add(xenonTube);
  xenonTubeGeo.dispose();

  const bulbGeo = makeLatheProfile([
    [0, 0.012 * S], [0.014 * S, 0.014 * S], [0.022 * S, 0.046 * S],
    [0.016 * S, 0.068 * S], [0, 0.074 * S]
  ], lodSeg(14, 10));
  const modelingBulb = makeMesh('modeling_lamp_bulb', bulbGeo, matFlashCore, false);
  modelingBulb.rotation.x = Math.PI * 0.5;
  corePivot.add(modelingBulb);
  bulbGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, 0.014 * S], [0.062 * S, 0.014 * S], [0.064 * S, 0.058 * S],
    [0.048 * S, 0.092 * S], [0.022 * S, 0.106 * S], [0, 0.110 * S]
  ], lodSeg(20, 12));
  const glassDome = markNamedPart(makeMesh('strobe_pyrex_dome', domeGeo, matGlass, false));
  glassDome.rotation.x = Math.PI * 0.5;
  corePivot.add(glassDome);
  domeGeo.dispose();

  // ---- [6] Optional 4-Leaf Barn Doors (Structure Knob) ----
  if (hasBarnDoors) {
    const ringGeo = new THREE.TorusGeometry(L.rDish + 0.008 * S, 0.013 * S, lodSeg(8, 6), lodSeg(24, 16));
    const bdRing = markNamedPart(makeMesh('barndoor_clamp_ring', ringGeo, matRubber));
    bdRing.position.set(0, 0, L.dishFrontZ);
    headTiltOffset.add(bdRing);
    ringGeo.dispose();

    const leafW0 = L.rDish * 1.18;
    const leafW1 = L.rDish * 1.62;
    const leafLen = 0.135 * S;
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-leafW0 * 0.5, 0],
      [leafW0 * 0.5, 0],
      [leafW1 * 0.5, leafLen],
      [-leafW1 * 0.5, leafLen]
    ], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));

    const hingeGeo = makeRoundedBox(0.038 * S, 0.016 * S, 0.018 * S, 0.004 * S, { smoothness: 2.4 });
    const splayRad = 0.62;
    const flapConfigs = [
      { tag: 'top',   angZ: 0 },
      { tag: 'bot',   angZ: Math.PI },
      { tag: 'left',  angZ: Math.PI * 0.5 },
      { tag: 'right', angZ: -Math.PI * 0.5 }
    ];
    for (const fc of flapConfigs) {
      const holder = makeGroup(`barndoor_holder_${fc.tag}`);
      holder.position.set(0, 0, L.dishFrontZ);
      holder.rotation.z = fc.angZ;
      headTiltOffset.add(holder);

      const hinge = makeMesh(`barndoor_hinge_${fc.tag}`, hingeGeo, matTrim);
      hinge.position.set(0, L.rDish + 0.006 * S, 0.006 * S);
      holder.add(hinge);

      const flapPivot = makeGroup(`barndoor_splay_${fc.tag}`);
      flapPivot.position.set(0, L.rDish + 0.006 * S, 0.010 * S);
      flapPivot.rotation.x = Math.PI * 0.5 - splayRad;
      holder.add(flapPivot);

      const leaf = makeMesh(`barndoor_leaf_${fc.tag}`, leafGeo, matRubber);
      flapPivot.add(leaf);
    }
    leafGeo.dispose();
    hingeGeo.dispose();
  }

  // ---- [7] Sockets & Colliders ----
  addSocket('vfx_emitter', headTiltOffset, [0, 0, L.dishFrontZ + (hasBarnDoors ? 0.13 * S : 0.04 * S)], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('top_stack', headTiltOffset, [0, L.bodyH * 0.5 + 0.018 * S, -0.015 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('base_slot', animGroup, [0, L.hubY + 0.032 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(standGroup, {
    name: 'col_strobe_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(headTiltOffset, {
    name: 'col_strobe_head',
    type: 'box',
    parentNode: headTiltOffset,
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