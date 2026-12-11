// Asset: music_stage_guitar_stand | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Pro-stage tripod guitar stand with telescoping height column, auto-grip neck yoke gates, and clamped pick tray.

export const meta = {
  id: 'music_stage_guitar_stand',
  name: 'Music Stage Guitar Stand',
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
  affordances: ['placeable_floor', 'instrument_holder', 'height_adjustable', 'foldable_stage_gear', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'guitar', 'stand', 'concert', 'studio', 'instrument', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    guitar_cradle: 'Lower EVA-padded cradle supporting an electric, acoustic, or bass guitar body',
    neck_yoke: 'Upper cushioned auto-grip yoke cradling the instrument neck',
    top_stack: 'Top crown above the neck yoke for clip-on tuners or stage markers',
    accessory_tray: 'Clamped side tray holding guitar picks, capo, or small stage pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stage_matte_black',
      options: ['stage_matte_black', 'studio_walnut_brass', 'tour_chrome_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.94,
      step: 0.04
    },
    hasPickTray: {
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
      step: 0.2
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
      label: 'Stage Pro Matte Black',
      values: { colorway: 'stage_matte_black', accentColor: '', standHeight: 0.78, hasPickTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Acoustic Stand',
      values: { colorway: 'stage_matte_black', accentColor: '', standHeight: 0.62, hasPickTray: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Extended Bass Studio',
      values: { colorway: 'studio_walnut_brass', accentColor: '', standHeight: 0.94, hasPickTray: true, openAmount: 0.8, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Live Concert Stage Glow',
      values: { colorway: 'tour_chrome_red', accentColor: '#00E5FF', standHeight: 0.82, hasPickTray: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Walnut Studio',
      values: { colorway: 'studio_walnut_brass', accentColor: '#FF9E2C', standHeight: 0.74, hasPickTray: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stage_guitar_amplifier',
    'concert_microphone_stand',
    'studio_pedalboard_rig',
    'stage_wedge_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stage_matte_black', 'studio_walnut_brass', 'tour_chrome_red'], 'stage_matte_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.62, 0.94, 0.78);
  const hasPickTray = options.hasPickTray !== undefined ? Boolean(options.hasPickTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, standHeight, hasPickTray, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    stage_matte_black:   { frame: '#2E333B', foam: '#23262C', hardware: '#B8C4D0', accent: '#FF9E2C', glow: '#FF9E2C', pickA: '#C93B4B', pickB: '#2F6FD6', pickC: '#F2B83B' },
    studio_walnut_brass: { frame: '#6E4726', foam: '#3B2B22', hardware: '#D4A24C', accent: '#E2C285', glow: '#FF9E2C', pickA: '#D4A24C', pickB: '#3B8C5A', pickC: '#FFF6E5' },
    tour_chrome_red:     { frame: '#3A414A', foam: '#22252A', hardware: '#D6DEE8', accent: '#C93B4B', glow: '#00E5FF', pickA: '#FF3B6B', pickB: '#00E5FF', pickC: '#FFF6E5' }
  };
  const pal = PALETTES[colorway] || PALETTES.stage_matte_black;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalH = standHeight * S;
  const legSpreadR = 0.255 * S;
  const hubY = 0.145 * S;
  const hubH = 0.105 * S;
  const footH = 0.026 * S;
  const rFoot = 0.024 * S;
  const rLegTube = 0.013 * S;
  const rColOuter = 0.020 * S;
  const rColInner = 0.014 * S;
  const colTopY = Math.max(0.42 * S, totalH * 0.62);
  const slideStroke = 0.14 * S;
  const upperRodH = Math.max(0.18 * S, totalH - colTopY);
  const cradleY = hubY + 0.032 * S;
  const cradleReachZ = 0.155 * S;
  const cradleSpanX = 0.125 * S;
  const rCradleTube = 0.011 * S;
  const rYokeTube = 0.010 * S;
  const yokeW = 0.088 * S;
  const yokeD = 0.092 * S;
  const trayX = 0.092 * S;
  const trayY = colTopY - 0.11 * S;
  const trayZ = 0.026 * S;

  const L = strictLayout({
    S, totalH, legSpreadR, hubY, hubH, footH, rFoot, rLegTube,
    rColOuter, rColInner, colTopY, slideStroke, upperRodH,
    cradleY, cradleReachZ, cradleSpanX, rCradleTube, rYokeTube,
    yokeW, yokeD, trayX, trayY, trayZ, hasPickTray
  });

  const frameIsWood = colorway === 'studio_walnut_brass';
  const matFrame = makeMat('mat_stand_frame', frameIsWood ? 'wood_natural' : 'primary_surface', {
    color: pal.frame,
    roughness: frameIsWood ? 0.68 : 0.44,
    metalness: frameIsWood ? 0.04 : 0.46,
    hdrMetalness: frameIsWood ? 0.08 : 0.78,
    microKind: frameIsWood ? 'wood' : 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matFoam = makeMat('mat_stand_foam', 'secondary_trim', {
    color: pal.foam, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matHardware = makeMat('mat_stand_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_stand_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.46, metalness: 0.14, microKind: 'leather'
  });
  const matPickB = makeMat('mat_stand_pick_b', 'cloth_accent', {
    color: pal.pickB, roughness: 0.36, metalness: 0.06
  });
  const matPickC = makeMat('mat_stand_pick_c', 'cloth_accent', {
    color: pal.pickC, roughness: 0.38, metalness: 0.06
  });
  const matLed = makeMat('mat_stand_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stage_matte_black;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
    if (matByName.mat_stand_foam) matByName.mat_stand_foam.color.set(p.foam);
    if (matByName.mat_stand_hardware) matByName.mat_stand_hardware.color.set(p.hardware);
    if (matByName.mat_stand_accent) matByName.mat_stand_accent.color.set(aHex);
    if (matByName.mat_stand_pick_b) matByName.mat_stand_pick_b.color.set(p.pickB);
    if (matByName.mat_stand_pick_c) matByName.mat_stand_pick_c.color.set(p.pickC);
    if (matByName.mat_stand_led) {
      matByName.mat_stand_led.color.set(gHex);
      setDayEmissive(matByName.mat_stand_led, gHex, 0.18);
      setNightEmissive(matByName.mat_stand_led, gHex, 1.45);
    }
  });

  // ---- Primary: Tripod Hub, 3 Splayed Legs, Braces & Anti-Slip Rubber Feet ----
  const hubGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.036 * S, 0.012 * S], [0.038 * S, L.hubH * 0.45],
    [0.034 * S, L.hubH * 0.85], [0.026 * S, L.hubH], [0, L.hubH]
  ], 14);
  const hubMesh = markNamedPart(makeMesh('stand_tripod_hub', hubGeo, matFrame));
  hubMesh.position.set(0, L.hubY - L.hubH * 0.45, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const lowerRingGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.031 * S, 0.008 * S], [0.031 * S, 0.030 * S],
    [0.026 * S, 0.038 * S], [0, 0.038 * S]
  ], 12);
  const lowerRing = markNamedPart(makeMesh('stand_lower_ring', lowerRingGeo, matHardware));
  lowerRing.position.set(0, 0.056 * S, 0);
  animGroup.add(lowerRing);
  lowerRingGeo.dispose();

  const hubLedGeo = makeLatheProfile([
    [0.034 * S, 0], [0.040 * S, 0.004 * S], [0.040 * S, 0.011 * S], [0.034 * S, 0.015 * S]
  ], 14);
  const hubLed = makeMesh('stand_hub_led_ring', hubLedGeo, matLed, false);
  hubLed.position.set(0, L.hubY + L.hubH * 0.34, 0);
  animGroup.add(hubLed);
  hubLedGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 1.15, 0], [L.rFoot * 1.18, L.footH * 0.35],
    [L.rFoot * 0.92, L.footH * 0.78], [L.rFoot * 0.72, L.footH], [0, L.footH]
  ], 12);
  const legDefs = [
    { tag: 'fl', angDeg: 52 },
    { tag: 'fr', angDeg: -52 },
    { tag: 'back', angDeg: 180 }
  ];
  for (const legDef of legDefs) {
    const rad = legDef.angDeg * Math.PI / 180;
    const fx = Math.sin(rad) * L.legSpreadR;
    const fz = Math.cos(rad) * L.legSpreadR;
    const hx = Math.sin(rad) * 0.026 * S;
    const hz = Math.cos(rad) * 0.026 * S;

    const foot = markNamedPart(makeMesh(`stand_foot_${legDef.tag}`, footGeo, matFoam));
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);

    makeStrutBetween(`stand_leg_${legDef.tag}`, [hx, L.hubY, hz], [fx, L.footH * 0.72, fz], [L.rLegTube * 1.08, L.rLegTube * 0.94], matFrame, {
      parent: animGroup, embed: 0.016 * S, radialSeg: 10
    });

    const mx = fx * 0.56;
    const mz = fz * 0.56;
    const my = L.hubY * 0.46 + L.footH * 0.54;
    makeStrutBetween(`stand_brace_${legDef.tag}`, [Math.sin(rad) * 0.022 * S, 0.075 * S, Math.cos(rad) * 0.022 * S], [mx, my, mz], 0.0075 * S, matHardware, {
      parent: animGroup, embed: 0.012 * S, radialSeg: 8
    });

    const lug = makeMesh(`stand_leg_lug_${legDef.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.032 * S, 0.036 * S, 0.006 * S, 1, 2.5)), matHardware);
    lug.position.set(Math.sin(rad) * 0.032 * S, L.hubY, Math.cos(rad) * 0.032 * S);
    lug.rotation.y = rad;
    animGroup.add(lug);
  }
  footGeo.dispose();

  // ---- Front Stage Badge & Decal ----
  const badgeBoss = makeMesh('stand_front_badge_boss', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1, 2.4)), matHardware);
  badgeBoss.position.set(0, L.hubY - 0.006 * S, 0.036 * S);
  animGroup.add(badgeBoss);

  const matBadgeDecal = makeCanvasDecal('mat_stand_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STAGE PRO', w * 0.5, h * 0.40, w - 34);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CH-01', w * 0.5, h * 0.72, w - 40);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.28 });
  mountSurfaceDecal('stand_front_badge_decal', badgeBoss, matBadgeDecal, [0.048 * S, 0.024 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // ---- Secondary: Lower Outer Column, Body Bumper & Lower Guitar Cradle ----
  const outerColGeo = makeLatheProfile([
    [0, 0], [L.rColOuter, 0], [L.rColOuter, L.colTopY - 0.068 * S],
    [L.rColOuter * 1.12, L.colTopY - 0.060 * S], [0, L.colTopY - 0.060 * S]
  ], 14);
  const outerCol = markNamedPart(makeMesh('stand_outer_column', outerColGeo, matFrame));
  outerCol.position.set(0, 0.068 * S, 0);
  animGroup.add(outerCol);
  outerColGeo.dispose();

  const cradleMount = markNamedPart(makeMesh('stand_cradle_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.048 * S, 0.056 * S, 0.010 * S, 2, 2.5)), matFrame));
  cradleMount.position.set(0, L.cradleY, 0.022 * S);
  animGroup.add(cradleMount);

  const bumperMesh = markNamedPart(makeMesh('stand_body_bumper', makeRoundedBox(0.066 * S, 0.095 * S, 0.038 * S, 0.014 * S, 2, 2.3), matFoam));
  bumperMesh.position.set(0, L.cradleY + 0.145 * S, 0.024 * S);
  animGroup.add(bumperMesh);

  const boltGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.008 * S, 0.014 * S], [0.015 * S, 0.016 * S], [0.015 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const armPts = [
      [sgn * 0.028 * S, L.cradleY, 0.032 * S],
      [sgn * L.cradleSpanX * 0.62, L.cradleY - 0.012 * S, L.cradleReachZ * 0.42],
      [sgn * L.cradleSpanX * 0.96, L.cradleY - 0.016 * S, L.cradleReachZ * 0.86],
      [sgn * L.cradleSpanX, L.cradleY + 0.024 * S, L.cradleReachZ * 1.04]
    ];
    const armMesh = markNamedPart(makeMesh(`stand_cradle_arm_${tag}`, makeTaperedTube(armPts, L.rCradleTube, 14, 10), matHardware));
    animGroup.add(armMesh);

    const foamPts = [
      [sgn * L.cradleSpanX * 0.42, L.cradleY - 0.008 * S, L.cradleReachZ * 0.28],
      [sgn * L.cradleSpanX * 0.68, L.cradleY - 0.013 * S, L.cradleReachZ * 0.48],
      [sgn * L.cradleSpanX * 0.95, L.cradleY - 0.015 * S, L.cradleReachZ * 0.85],
      [sgn * L.cradleSpanX, L.cradleY + 0.020 * S, L.cradleReachZ * 1.02]
    ];
    const foamSleeve = markNamedPart(makeMesh(`stand_cradle_foam_${tag}`, makeTaperedTube(foamPts, L.rCradleTube * 1.82, 14, 10), matFoam));
    animGroup.add(foamSleeve);

    const tipCap = makeMesh(`stand_cradle_tip_${tag}`, new THREE.SphereGeometry(L.rCradleTube * 1.78, 10, 8), matAccent);
    tipCap.position.set(sgn * L.cradleSpanX, L.cradleY + 0.024 * S, L.cradleReachZ * 1.04);
    animGroup.add(tipCap);

    const bolt = makeMesh(`stand_cradle_bolt_${tag}`, boltGeo, matHardware);
    bolt.rotation.z = -sgn * Math.PI * 0.5;
    bolt.position.set(sgn * 0.034 * S, L.cradleY, 0.022 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // ---- Back-3/4 Detail: Rear Cable Clip & Coiled Patch Cable Accent ----
  const cableClipGeo = makeBeveledExtrude([
    [-0.020 * S, -0.024 * S], [0.020 * S, -0.024 * S], [0.024 * S, 0.024 * S], [-0.024 * S, 0.024 * S]
  ], 0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });
  const cableClip = markNamedPart(makeMesh('stand_rear_cable_clip', cableClipGeo, matFrame));
  cableClip.position.set(0, L.colTopY - 0.16 * S, -L.rColOuter - 0.008 * S);
  animGroup.add(cableClip);
  cableClipGeo.dispose();

  const cableLoopPts = [
    [0.014 * S, L.colTopY - 0.16 * S, -L.rColOuter - 0.018 * S],
    [0.036 * S, L.colTopY - 0.21 * S, -L.rColOuter - 0.028 * S],
    [0.0, L.colTopY - 0.27 * S, -L.rColOuter - 0.032 * S],
    [-0.036 * S, L.colTopY - 0.21 * S, -L.rColOuter - 0.028 * S],
    [-0.014 * S, L.colTopY - 0.16 * S, -L.rColOuter - 0.018 * S]
  ];
  const cableLoop = makeMesh('stand_rear_cable_loop', makeTaperedTube(cableLoopPts, 0.0065 * S, 14, 8, { closed: true }), matAccent);
  animGroup.add(cableLoop);

  // ---- Height Clutch Collar & Quick-Release Lever (hinge_mechanism) ----
  const clutchMesh = markNamedPart(makeMesh('stand_height_clutch', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.058 * S, 0.012 * S, 2, 2.5)), matFrame));
  clutchMesh.position.set(0, L.colTopY - 0.008 * S, 0);
  animGroup.add(clutchMesh);

  const clutchRing = makeMesh('stand_clutch_ring', makeLatheProfile([
    [L.rColOuter * 1.10, 0], [L.rColOuter * 1.48, 0.005 * S], [L.rColOuter * 1.48, 0.014 * S], [L.rColOuter * 1.10, 0.018 * S]
  ], 14), matAccent);
  clutchRing.position.set(0, L.colTopY + 0.018 * S, 0);
  animGroup.add(clutchRing);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-0.028 * S, L.colTopY - 0.008 * S, 0], {
    role: 'clutch_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
    limitsDeg: { z: [-45, 0] }, defaultOpenRatio: openAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, -openAmount * 0.65] });
  const leverArm = makeMesh('stand_clutch_lever', bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.5)), matHardware);
  leverArm.position.set(-0.022 * S, 0, 0);
  const leverTip = makeMesh('stand_clutch_lever_tip', new THREE.SphereGeometry(0.012 * S, 8, 6), matAccent);
  leverTip.position.set(-0.044 * S, 0, 0);
  leverOff.add(leverArm, leverTip);

  // ---- Telescoping Inner Column (prismatic_slide) & Auto-Grip Neck Yoke ----
  const columnSlidePivot = markNamedPart(mountPivotAtLocal('column_slide_pivot', animGroup, [0, L.colTopY, 0], {
    role: 'height_slide', kind: 'prismatic_slide', axes: ['y'],
    limitsMeters: { y: [0, L.slideStroke] }, defaultOpenRatio: openAmount
  }));
  const columnOff = makeOffsetGroup(columnSlidePivot, 'column_slide_offset', { pos: [0, openAmount * L.slideStroke, 0] });

  const rodBottomLocal = -L.slideStroke - 0.08 * S;
  const innerRodGeo = makeLatheProfile([
    [0, rodBottomLocal], [L.rColInner, rodBottomLocal],
    [L.rColInner, L.upperRodH], [0, L.upperRodH]
  ], 12);
  const innerRod = markNamedPart(makeMesh('stand_inner_rod', innerRodGeo, matHardware));
  columnOff.add(innerRod);
  innerRodGeo.dispose();

  const yokeHubY = L.upperRodH;
  const yokeHousing = markNamedPart(makeMesh('stand_yoke_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.060 * S, 0.012 * S, 2, 2.4)), matFrame));
  yokeHousing.position.set(0, yokeHubY, 0.008 * S);
  columnOff.add(yokeHousing);

  const yokeLed = makeMesh('stand_yoke_led', makeRoundedBox(0.026 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4), matLed, false);
  yokeLed.position.set(0, yokeHubY + 0.012 * S, -0.022 * S);
  columnOff.add(yokeLed);

  const yokeBackPad = makeMesh('stand_yoke_back_pad', makeRoundedBox(0.044 * S, 0.036 * S, 0.020 * S, 0.008 * S, 2, 2.3), matFoam);
  yokeBackPad.position.set(0, yokeHubY + 0.004 * S, 0.038 * S);
  columnOff.add(yokeBackPad);

  const yokeUPts = [
    [L.yokeW * 0.5, yokeHubY + 0.008 * S, 0.032 * S + L.yokeD],
    [L.yokeW * 0.52, yokeHubY + 0.004 * S, 0.032 * S + L.yokeD * 0.45],
    [L.yokeW * 0.26, yokeHubY + 0.002 * S, 0.028 * S],
    [-L.yokeW * 0.26, yokeHubY + 0.002 * S, 0.028 * S],
    [-L.yokeW * 0.52, yokeHubY + 0.004 * S, 0.032 * S + L.yokeD * 0.45],
    [-L.yokeW * 0.5, yokeHubY + 0.008 * S, 0.032 * S + L.yokeD]
  ];
  const yokeUMesh = markNamedPart(makeMesh('stand_yoke_u', makeTaperedTube(yokeUPts, L.rYokeTube * 1.55, 18, 10), matFoam));
  columnOff.add(yokeUMesh);

  // Articulated Auto-Grip Neck Safety Gates (door_l_pivot / door_r_pivot)
  const gateZ = 0.032 * S + L.yokeD;
  const gateY = yokeHubY + 0.008 * S;
  const gateLen = L.yokeW * 0.44;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const gatePivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, columnOff, [sgn * L.yokeW * 0.5, gateY, gateZ], {
      role: 'yoke_gate', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
      limitsDeg: sgn > 0 ? { y: [0, 75] } : { y: [-75, 0] },
      defaultOpenRatio: openAmount
    }));
    const gateOff = makeOffsetGroup(gatePivot, `door_${tag}_open_offset`, { rot: [0, sgn * openAmount * 1.15, 0] });
    const hingeCap = makeMesh(`stand_yoke_hinge_${tag}`, new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.024 * S, 8), matHardware);
    const gateArm = makeMesh(`stand_yoke_gate_${tag}`, makeRoundedBox(gateLen, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.5), matAccent);
    gateArm.position.set(-sgn * gateLen * 0.5, 0, 0);
    gateOff.add(hingeCap, gateArm);
  }

  // ---- Optional Structure Knob: Clamped Stage Pick & Capo Tray ----
  if (L.hasPickTray) {
    const clampMesh = markNamedPart(makeMesh('stand_tray_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.040 * S, 0.048 * S, 0.009 * S, 1, 2.5)), matFrame));
    clampMesh.position.set(0, L.trayY, 0);
    animGroup.add(clampMesh);

    makeStrutBetween('stand_tray_arm', [0.020 * S, L.trayY, 0.004 * S], [L.trayX - 0.035 * S, L.trayY, L.trayZ], 0.008 * S, matHardware, {
      parent: animGroup, embed: 0.012 * S, radialSeg: 8
    });

    const trayGeo = makeRecessedPanel(0.135 * S, 0.024 * S, 0.090 * S, 0.011 * S, 0.015 * S, 0.005 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('stand_pick_tray', trayGeo, matFrame));
    trayMesh.position.set(L.trayX, L.trayY, L.trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const trayLed = makeMesh('stand_tray_led', makeRoundedBox(0.028 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4), matLed, false);
    trayLed.position.set(L.trayX, L.trayY, L.trayZ + 0.045 * S);
    animGroup.add(trayLed);

    const pickGeo = makeBeveledExtrude([
      [0, 0.016 * S], [0.013 * S, 0.006 * S], [0.010 * S, -0.012 * S], [0, -0.018 * S], [-0.010 * S, -0.012 * S], [-0.013 * S, 0.006 * S]
    ], 0.003 * S, 0.001 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 });
    const pickSpecs = [
      { idx: 1, dx: -0.032, dz: -0.010, mat: matAccent },
      { idx: 2, dx: 0.004, dz: 0.008, mat: matPickB },
      { idx: 3, dx: 0.034, dz: -0.006, mat: matPickC }
    ];
    for (const ps of pickSpecs) {
      const pk = makeMesh(`stand_guitar_pick_${ps.idx}`, pickGeo, ps.mat);
      pk.position.set(L.trayX + ps.dx * S, L.trayY + 0.002 * S, L.trayZ + ps.dz * S);
      pk.rotation.set(0, (rand() - 0.5) * 0.7, (rand() - 0.5) * 0.08);
      animGroup.add(pk);
    }
    pickGeo.dispose();

    const capoBody = markNamedPart(makeMesh('stand_stage_capo', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.056 * S, 0.005 * S, 1, 2.5)), matHardware));
    capoBody.position.set(L.trayX + 0.064 * S, L.trayY + 0.008 * S, L.trayZ + 0.004 * S);
    capoBody.rotation.z = -0.18;
    animGroup.add(capoBody);
  }

  // ---- Sockets & Colliders ----
  addSocket('guitar_cradle', animGroup, [0, L.cradleY + 0.012 * S, L.cradleReachZ * 0.62], [-0.14, 0, 0], {
    accepts: ['prop_small', 'weapon_melee', 'tool']
  });
  addSocket('neck_yoke', columnOff, [0, yokeHubY + 0.006 * S, 0.032 * S + L.yokeD * 0.52], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', columnOff, [0, yokeHubY + 0.032 * S, 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (L.hasPickTray) {
    addSocket('accessory_tray', animGroup, [L.trayX, L.trayY + 0.014 * S, L.trayZ], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_guitar_stand_main',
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