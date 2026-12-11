// Asset: telescoping_boom_mic_stand | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pro Studio Boom Mic Stand
export const meta = {
  id: 'telescoping_boom_mic_stand',
  name: 'Telescoping Boom Mic Stand',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'articulated_boom', 'telescoping_mast', 'studio_recording'],
  sceneTags: ['music', 'stage', 'microphone', 'boom_stand', 'studio', 'recording', 'audio'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Microphone capsule acoustic pickup point for status VFX or windscreen',
    slot_1: 'Boom arm accessory clamp point for clip-on lights or lyric tablet holder'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stage_matte',
      options: ['stage_matte', 'studio_chrome', 'broadcast_brass']
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.05,
      max: 1.65,
      step: 0.05
    },
    baseStyle: {
      type: 'select',
      group: 'structure',
      default: 'tripod_folding',
      options: ['tripod_folding', 'weighted_round']
    },
    hasPopFilter: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    boomTilt: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Stage Tripod Pro',
      values: { colorway: 'stage_matte', standHeight: 1.36, baseStyle: 'tripod_folding', hasPopFilter: true, boomTilt: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Vocal Base',
      values: { colorway: 'studio_chrome', standHeight: 1.05, baseStyle: 'weighted_round', hasPopFilter: false, boomTilt: 0.15, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Broadcast Boom',
      values: { colorway: 'broadcast_brass', standHeight: 1.65, baseStyle: 'tripod_folding', hasPopFilter: true, boomTilt: 0.70, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'On-Air Studio Session',
      values: { colorway: 'stage_matte', standHeight: 1.40, baseStyle: 'tripod_folding', hasPopFilter: true, boomTilt: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Round Base Vocal Rig',
      values: { colorway: 'broadcast_brass', standHeight: 1.25, baseStyle: 'weighted_round', hasPopFilter: true, boomTilt: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'studio_monitor_speaker',
    'stage_wedge_monitor',
    'acoustic_guitar_stand',
    'broadcast_mixing_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stage_matte', 'studio_chrome', 'broadcast_brass'], 'stage_matte');
  const standHeight = clamp(options.standHeight, 1.05, 1.65, 1.36);
  const baseStyle = pick(options.baseStyle, ['tripod_folding', 'weighted_round'], 'tripod_folding');
  const hasPopFilter = options.hasPopFilter !== undefined ? Boolean(options.hasPopFilter) : true;
  const boomTilt = clamp(options.boomTilt, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, standHeight, baseStyle, hasPopFilter, boomTilt, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'ergonomic_furniture',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    stage_matte:     { body: '#2B3038', tube: '#B6C2CE', trim: '#D4A24C', rubber: '#1D2026', mesh: '#3A404A', glow: '#FF3B4E' },
    studio_chrome:   { body: '#464E5C', tube: '#D2DCE6', trim: '#7F90A6', rubber: '#22262E', mesh: '#4A5260', glow: '#00E5FF' },
    broadcast_brass: { body: '#2F2C2A', tube: '#C8A35A', trim: '#E0B862', rubber: '#1F1C1A', mesh: '#3F3A36', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.stage_matte;

  const totalMastH = standHeight * S;
  const lowerMastTopY = totalMastH * 0.56;
  const upperMastLen = totalMastH - lowerMastTopY;
  const boomPitchRad = -(0.12 + boomTilt * 0.44);
  const boomExtendSlide = boomTilt * 0.14 * S;

  const L = strictLayout({
    S,
    totalMastH,
    lowerMastTopY,
    upperMastLen,
    rMastLower: 0.017 * S,
    rMastUpper: 0.0125 * S,
    rTripod: 0.34 * S,
    rRoundBase: 0.185 * S,
    boomRearLen: 0.24 * S,
    boomFrontOuterLen: 0.34 * S,
    boomInnerLen: 0.28 * S,
    rBoomOuter: 0.0115 * S,
    rBoomInner: 0.0085 * S,
    boomPitchRad,
    boomExtendSlide,
    rMic: 0.029 * S,
    micBodyH: 0.135 * S,
    rPop: 0.078 * S,
    smooth: roleProfile.smoothness || 2.45
  });

  const matBody = makeMat('mat_stand_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.36, hdrMetalness: 0.62, microKind: 'metal'
  });
  const matTube = makeMat('mat_stand_tube', 'metal_hardware', {
    color: pal.tube, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTrim = makeMat('mat_stand_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matPopMesh = makeMat('mat_pop_mesh', 'cloth_accent', {
    color: pal.mesh, roughness: 0.88, metalness: 0.0, microKind: 'cloth'
  });
  const matGlow = makeMat('mat_onair_led', 'emissive_core', {
    color: pal.glow, roughness: 0.12, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stage_matte;
    if (matByName.mat_stand_body) matByName.mat_stand_body.color.set(p.body);
    if (matByName.mat_stand_tube) matByName.mat_stand_tube.color.set(p.tube);
    if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_pop_mesh) matByName.mat_pop_mesh.color.set(p.mesh);
    if (matByName.mat_onair_led) {
      matByName.mat_onair_led.color.set(p.glow);
      setDayEmissive(matByName.mat_onair_led, p.glow, 0.22);
      setNightEmissive(matByName.mat_onair_led, p.glow, 1.45);
    }
  });

  if (baseStyle === 'tripod_folding') {
    const hubGeo = makeLatheProfile([
      [0, 0.072 * S], [0.028 * S, 0.072 * S], [0.036 * S, 0.088 * S],
      [0.038 * S, 0.155 * S], [0.031 * S, 0.175 * S], [0.026 * S, 0.205 * S], [0, 0.205 * S]
    ], 14);
    const hubMesh = markNamedPart(makeMesh('tripod_center_hub', hubGeo, matBody));
    animGroup.add(hubMesh);
    hubGeo.dispose();

    const lowerCollarGeo = makeLatheProfile([
      [0, 0.048 * S], [0.024 * S, 0.048 * S], [0.030 * S, 0.058 * S],
      [0.030 * S, 0.082 * S], [0.024 * S, 0.090 * S], [0, 0.090 * S]
    ], 12);
    const lowerCollar = makeMesh('tripod_brace_collar', lowerCollarGeo, matRubber);
    animGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    const hubKnob = makeMesh('tripod_hub_lock_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.048 * S, 0.008 * S, 1, L.smooth)), matRubber);
    hubKnob.position.set(0, 0.142 * S, -0.046 * S);
    animGroup.add(hubKnob);

    const footGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.026 * S, 0.012 * S],
      [0.020 * S, 0.034 * S], [0.014 * S, 0.042 * S], [0, 0.042 * S]
    ], 12);

    const legAngles = [0, (2 * Math.PI) / 3, -(2 * Math.PI) / 3];
    for (let i = 0; i < legAngles.length; i++) {
      const ang = legAngles[i];
      const sinA = Math.sin(ang);
      const cosA = Math.cos(ang);
      const pTop = [sinA * 0.026 * S, 0.145 * S, cosA * 0.026 * S];
      const pBot = [sinA * L.rTripod, 0.020 * S, cosA * L.rTripod];
      makeStrutBetween(`tripod_leg_${i + 1}`, pTop, pBot, [0.012 * S, 0.0105 * S], matBody, {
        parent: animGroup, embed: 0.014 * S, radialSeg: 10
      });

      const pMid = [sinA * L.rTripod * 0.48, 0.086 * S, cosA * L.rTripod * 0.48];
      const pCol = [sinA * 0.022 * S, 0.068 * S, cosA * 0.022 * S];
      makeStrutBetween(`tripod_brace_${i + 1}`, pCol, pMid, 0.0065 * S, matTube, {
        parent: animGroup, embed: 0.010 * S, radialSeg: 8
      });

      const foot = markNamedPart(makeMesh(`tripod_foot_${i + 1}`, footGeo, matRubber));
      foot.position.set(sinA * L.rTripod, 0, cosA * L.rTripod);
      animGroup.add(foot);
    }
    footGeo.dispose();
  } else {
    const baseGeo = makeLatheProfile([
      [0, 0], [L.rRoundBase * 0.96, 0], [L.rRoundBase, 0.010 * S],
      [L.rRoundBase * 0.99, 0.028 * S], [L.rRoundBase * 0.88, 0.046 * S],
      [0.068 * S, 0.056 * S], [0.048 * S, 0.068 * S], [0.036 * S, 0.095 * S],
      [0.030 * S, 0.135 * S], [0, 0.135 * S]
    ], 22);
    const roundBase = markNamedPart(makeMesh('weighted_round_base', baseGeo, matBody));
    animGroup.add(roundBase);
    baseGeo.dispose();

    const trimRing = makeMesh('base_rubber_isolation_ring', new THREE.TorusGeometry(L.rRoundBase * 0.96, 0.008 * S, 8, 24), matRubber);
    trimRing.rotation.x = Math.PI / 2;
    trimRing.position.set(0, 0.008 * S, 0);
    animGroup.add(trimRing);

    const flangeRing = makeMesh('base_brass_collar', new THREE.TorusGeometry(0.035 * S, 0.006 * S, 8, 16), matTrim);
    flangeRing.rotation.x = Math.PI / 2;
    flangeRing.position.set(0, 0.096 * S, 0);
    animGroup.add(flangeRing);

    const matBaseBadge = makeCanvasDecal('mat_base_badge_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#22262E';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.stroke();
      ctx2d.fillStyle = '#EEF3F8';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PRO', w * 0.5, h * 0.42, w * 0.68);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('STAGE', w * 0.5, h * 0.66, w * 0.68);
    }, { size: 128, clipCircle: true, roughness: 0.30, metalness: 0.25 });

    const badgePlinth = makeMesh('base_badge_disc', new THREE.CylinderGeometry(0.028 * S, 0.030 * S, 0.008 * S, 16), matTrim);
    badgePlinth.position.set(0, 0.052 * S, L.rRoundBase * 0.58);
    badgePlinth.rotation.x = 0.08;
    animGroup.add(badgePlinth);
    mountSurfaceDecal('base_brand_badge', badgePlinth, matBaseBadge, [0.048 * S, 0.048 * S], {
      face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
    });
  }

  const lowerMastStart = baseStyle === 'tripod_folding' ? 0.15 * S : 0.10 * S;
  const lowerMastGeo = makeLatheProfile([
    [0, lowerMastStart], [L.rMastLower, lowerMastStart],
    [L.rMastLower, L.lowerMastTopY], [0, L.lowerMastTopY]
  ], 14);
  const lowerMast = markNamedPart(makeMesh('mast_lower_tube', lowerMastGeo, matBody));
  animGroup.add(lowerMast);
  lowerMastGeo.dispose();

  const clutchGeo = makeLatheProfile([
    [0, L.lowerMastTopY - 0.048 * S], [0.020 * S, L.lowerMastTopY - 0.048 * S],
    [0.026 * S, L.lowerMastTopY - 0.032 * S], [0.023 * S, L.lowerMastTopY - 0.008 * S],
    [0.027 * S, L.lowerMastTopY + 0.018 * S], [0.022 * S, L.lowerMastTopY + 0.038 * S],
    [0.016 * S, L.lowerMastTopY + 0.046 * S], [0, L.lowerMastTopY + 0.046 * S]
  ], 14);
  const heightClutch = markNamedPart(makeMesh('mast_height_clutch', clutchGeo, matRubber));
  animGroup.add(heightClutch);
  clutchGeo.dispose();

  const clutchTrimRing = makeMesh('mast_clutch_ring', new THREE.TorusGeometry(0.025 * S, 0.0045 * S, 8, 16), matTrim);
  clutchTrimRing.rotation.x = Math.PI / 2;
  clutchTrimRing.position.set(0, L.lowerMastTopY - 0.008 * S, 0);
  animGroup.add(clutchTrimRing);

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.026 * S, 0.034 * S, 0.007 * S, 1, L.smooth));
  for (const [ci, cyFrac] of [[1, 0.42], [2, 0.78]]) {
    const clip = makeMesh(`mast_cable_clip_${ci}`, clipGeo, matRubber);
    clip.position.set(0, lowerMastStart + (L.lowerMastTopY - lowerMastStart) * cyFrac, -0.012 * S);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  const mastSlidePivot = markNamedPart(mountPivotAtLocal('mast_slide_pivot', animGroup, [0, L.lowerMastTopY, 0], {
    role: 'mast_telescope',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, 0.36 * S] },
    defaultOpenRatio: 0.0
  }));
  const mastOffset = makeOffsetGroup(mastSlidePivot, 'mast_slide_offset', { pos: [0, 0, 0] });

  const upperMastGeo = makeLatheProfile([
    [0, -0.04 * S], [L.rMastUpper, -0.04 * S],
    [L.rMastUpper, L.upperMastLen - 0.01 * S], [0, L.upperMastLen - 0.01 * S]
  ], 12);
  const upperMast = markNamedPart(makeMesh('mast_upper_tube', upperMastGeo, matTube));
  mastOffset.add(upperMast);
  upperMastGeo.dispose();

  const yokeBase = markNamedPart(makeMesh('boom_swivel_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.054 * S, 0.012 * S, 2, L.smooth)), matBody));
  yokeBase.position.set(0, L.upperMastLen + 0.014 * S, 0);
  mastOffset.add(yokeBase);

  const tHandlePts = [
    [-0.038 * S, -0.014 * S], [0.038 * S, -0.014 * S],
    [0.044 * S, 0], [0.038 * S, 0.014 * S],
    [-0.038 * S, 0.014 * S], [-0.044 * S, 0]
  ];
  const tHandleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tHandlePts, 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const tHandle = markNamedPart(makeMesh('boom_clutch_t_handle', tHandleGeo, matRubber));
  tHandle.position.set(0.052 * S, L.upperMastLen + 0.022 * S, 0);
  mastOffset.add(tHandle);
  tHandleGeo.dispose();

  makeStrutBetween('boom_clutch_spindle', [-0.034 * S, L.upperMastLen + 0.022 * S, 0], [0.050 * S, L.upperMastLen + 0.022 * S, 0], 0.009 * S, matTrim, {
    parent: mastOffset, embed: 0.006 * S, radialSeg: 10
  });

  const washerGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.008 * S, 14);
  const washerL = makeMesh('boom_clutch_washer_l', washerGeo, matTrim);
  washerL.rotation.z = Math.PI / 2;
  washerL.position.set(0.030 * S, L.upperMastLen + 0.022 * S, 0);
  const washerR = makeMesh('boom_clutch_washer_r', washerGeo, matTrim);
  washerR.rotation.z = Math.PI / 2;
  washerR.position.set(-0.030 * S, L.upperMastLen + 0.022 * S, 0);
  mastOffset.add(washerL, washerR);
  washerGeo.dispose();

  const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', mastOffset, [0, L.upperMastLen + 0.022 * S, 0], {
    role: 'boom_tilt_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 55] },
    defaultOpenRatio: boomTilt
  }));
  const boomOffset = makeOffsetGroup(boomPivot, 'boom_tilt_offset', { rot: [L.boomPitchRad, 0, 0] });

  const boomOuterGeo = makeLatheProfile([
    [0, -L.boomRearLen], [L.rBoomOuter, -L.boomRearLen],
    [L.rBoomOuter, L.boomFrontOuterLen], [0, L.boomFrontOuterLen]
  ], 12);
  const boomOuter = markNamedPart(makeMesh('boom_outer_tube', boomOuterGeo, matBody));
  boomOuter.rotation.x = Math.PI / 2;
  boomOffset.add(boomOuter);
  boomOuterGeo.dispose();

  const cwGeo = makeLatheProfile([
    [0, -0.092 * S], [0.022 * S, -0.092 * S], [0.032 * S, -0.076 * S],
    [0.034 * S, -0.026 * S], [0.026 * S, 0.008 * S], [0.015 * S, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const counterweight = markNamedPart(makeMesh('boom_counterweight', cwGeo, matBody));
  counterweight.rotation.x = Math.PI / 2;
  counterweight.position.set(0, 0, -L.boomRearLen);
  boomOffset.add(counterweight);
  cwGeo.dispose();

  const cwRing = makeMesh('boom_counterweight_ring', new THREE.TorusGeometry(0.034 * S, 0.005 * S, 8, 16), matTrim);
  cwRing.position.set(0, 0, -L.boomRearLen - 0.052 * S);
  boomOffset.add(cwRing);

  const boomMidClutchGeo = makeLatheProfile([
    [0, -0.028 * S], [0.016 * S, -0.028 * S], [0.020 * S, -0.014 * S],
    [0.020 * S, 0.016 * S], [0.015 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const boomMidClutch = markNamedPart(makeMesh('boom_extend_clutch', boomMidClutchGeo, matRubber));
  boomMidClutch.rotation.x = Math.PI / 2;
  boomMidClutch.position.set(0, 0, L.boomFrontOuterLen);
  boomOffset.add(boomMidClutch);
  boomMidClutchGeo.dispose();

  const boomExtendPivot = markNamedPart(mountPivotAtLocal('boom_extend_pivot', boomOffset, [0, 0, L.boomFrontOuterLen], {
    role: 'boom_telescope',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.26 * S] },
    defaultOpenRatio: boomTilt
  }));
  const boomExtendOffset = makeOffsetGroup(boomExtendPivot, 'boom_extend_offset', { pos: [0, 0, L.boomExtendSlide] });

  const boomInnerGeo = makeLatheProfile([
    [0, -0.05 * S], [L.rBoomInner, -0.05 * S],
    [L.rBoomInner, L.boomInnerLen], [0, L.boomInnerLen]
  ], 12);
  const boomInner = markNamedPart(makeMesh('boom_inner_tube', boomInnerGeo, matTube));
  boomInner.rotation.x = Math.PI / 2;
  boomExtendOffset.add(boomInner);
  boomInnerGeo.dispose();

  const tipNutGeo = makeLatheProfile([
    [0, -0.014 * S], [0.014 * S, -0.014 * S], [0.016 * S, 0],
    [0.016 * S, 0.018 * S], [0.011 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const tipNut = makeMesh('boom_thread_adapter', tipNutGeo, matTrim);
  tipNut.rotation.x = Math.PI / 2;
  tipNut.position.set(0, 0, L.boomInnerLen - 0.008 * S);
  boomExtendOffset.add(tipNut);
  tipNutGeo.dispose();

  const micPivot = markNamedPart(mountPivotAtLocal('mic_pivot', boomExtendOffset, [0, 0, L.boomInnerLen], {
    role: 'mic_angle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 65] },
    defaultOpenRatio: 0.0
  }));
  const micOffset = makeOffsetGroup(micPivot, 'mic_angle_offset', { rot: [-L.boomPitchRad, 0, 0] });

  const micClamp = markNamedPart(makeMesh('mic_mount_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.040 * S, 0.044 * S, 0.008 * S, 1, L.smooth)), matBody));
  micClamp.position.set(0, 0.012 * S, 0.006 * S);
  micOffset.add(micClamp);

  const shockCenterY = 0.095 * S;
  const shockCenterZ = 0.052 * S;
  makeStrutBetween('shock_mount_arm', [0, 0.018 * S, 0.012 * S], [0, shockCenterY - 0.032 * S, shockCenterZ - 0.028 * S], 0.008 * S, matBody, {
    parent: micOffset, embed: 0.008 * S, radialSeg: 8
  });

  const outerRingGeo = new THREE.TorusGeometry(0.048 * S, 0.0055 * S, 8, 18);
  const shockRingBot = markNamedPart(makeMesh('shock_mount_ring_bot', outerRingGeo, matBody));
  shockRingBot.rotation.x = Math.PI / 2;
  shockRingBot.position.set(0, shockCenterY - 0.028 * S, shockCenterZ);
  const shockRingTop = makeMesh('shock_mount_ring_top', outerRingGeo, matBody);
  shockRingTop.rotation.x = Math.PI / 2;
  shockRingTop.position.set(0, shockCenterY + 0.026 * S, shockCenterZ);
  micOffset.add(shockRingBot, shockRingTop);
  outerRingGeo.dispose();

  for (let si = 0; si < 4; si++) {
    const a1 = (si * Math.PI) / 2 + Math.PI / 4;
    const a2 = a1 + Math.PI / 4;
    makeStrutBetween(
      `shock_post_${si + 1}`,
      [Math.cos(a1) * 0.048 * S, shockCenterY - 0.028 * S, shockCenterZ + Math.sin(a1) * 0.048 * S],
      [Math.cos(a1) * 0.048 * S, shockCenterY + 0.026 * S, shockCenterZ + Math.sin(a1) * 0.048 * S],
      0.004 * S, matTrim, { parent: micOffset, embed: 0.004 * S, radialSeg: 6 }
    );
    makeStrutBetween(
      `shock_cord_${si + 1}`,
      [Math.cos(a1) * 0.046 * S, shockCenterY - 0.024 * S, shockCenterZ + Math.sin(a1) * 0.046 * S],
      [Math.cos(a2) * (L.rMic + 0.005 * S), shockCenterY + 0.022 * S, shockCenterZ + Math.sin(a2) * (L.rMic + 0.005 * S)],
      0.0032 * S, matRubber, { parent: micOffset, embed: 0.004 * S, radialSeg: 6 }
    );
  }

  const micBodyGeo = makeLatheProfile([
    [0, -0.055 * S], [0.015 * S, -0.055 * S], [0.020 * S, -0.035 * S],
    [L.rMic * 0.92, -0.018 * S], [L.rMic, 0.015 * S], [L.rMic, L.micBodyH * 0.65],
    [L.rMic * 0.98, L.micBodyH * 0.72], [0, L.micBodyH * 0.72]
  ], 16);
  const micBody = markNamedPart(makeMesh('condenser_mic_body', micBodyGeo, matBody));
  micBody.position.set(0, shockCenterY, shockCenterZ);
  micOffset.add(micBody);
  micBodyGeo.dispose();

  const micLedRing = makeMesh('mic_phantom_led_ring', new THREE.TorusGeometry(L.rMic * 1.01, 0.0042 * S, 8, 18), matGlow, false);
  micLedRing.rotation.x = Math.PI / 2;
  micLedRing.position.set(0, shockCenterY + L.micBodyH * 0.68, shockCenterZ);
  micOffset.add(micLedRing);

  const micGrilleGeo = makeLatheProfile([
    [0, 0], [L.rMic * 0.98, 0], [L.rMic * 1.02, 0.022 * S],
    [L.rMic * 0.98, 0.056 * S], [L.rMic * 0.76, 0.074 * S],
    [L.rMic * 0.38, 0.082 * S], [0, 0.084 * S]
  ], 16);
  const micGrille = markNamedPart(makeMesh('condenser_mic_grille', micGrilleGeo, matTube));
  micGrille.position.set(0, shockCenterY + L.micBodyH * 0.70, shockCenterZ);
  micOffset.add(micGrille);
  micGrilleGeo.dispose();

  const grilleRibGeo = new THREE.TorusGeometry(L.rMic * 1.01, 0.0036 * S, 6, 16, Math.PI);
  const grilleRib = makeMesh('condenser_mic_grille_band', grilleRibGeo, matTrim);
  grilleRib.position.set(0, shockCenterY + L.micBodyH * 0.72 + 0.038 * S, shockCenterZ);
  micOffset.add(grilleRib);
  grilleRibGeo.dispose();

  const matMicLabel = makeCanvasDecal('mat_mic_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#EEF3F8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('48V PRO', w * 0.5, h * 0.52, w - 16);
  }, { width: 128, height: 64, roughness: 0.32, metalness: 0.20 });
  mountSurfaceDecal('mic_front_plate', micBody, matMicLabel, [0.036 * S, 0.018 * S], {
    face: '+z', offsetUV: [0, 0.022 * S], surfaceOffset: 0.003 * S, conformToSurface: 'auto', parent: micOffset
  });

  const xlrPlugGeo = makeLatheProfile([
    [0, -0.045 * S], [0.007 * S, -0.045 * S], [0.011 * S, -0.024 * S],
    [0.012 * S, 0.008 * S], [0, 0.008 * S]
  ], 10);
  const xlrPlug = makeMesh('mic_xlr_connector', xlrPlugGeo, matRubber);
  xlrPlug.position.set(0, shockCenterY - 0.056 * S, shockCenterZ);
  micOffset.add(xlrPlug);
  xlrPlugGeo.dispose();

  const micCableLoopGeo = makeTaperedTube([
    [0, shockCenterY - 0.095 * S, shockCenterZ],
    [-0.018 * S, shockCenterY - 0.135 * S, shockCenterZ - 0.018 * S],
    [-0.024 * S, -0.015 * S, -0.025 * S],
    [-0.010 * S, 0.004 * S, -0.006 * S]
  ], 0.0042 * S, 12, 6);
  const micCableLoop = makeMesh('mic_xlr_drip_loop', micCableLoopGeo, matRubber);
  micOffset.add(micCableLoop);
  micCableLoopGeo.dispose();

  if (hasPopFilter) {
    const popClamp = markNamedPart(makeMesh('pop_filter_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.034 * S, 0.032 * S, 0.006 * S, 1, L.smooth)), matBody));
    popClamp.position.set(0.022 * S, -0.008 * S, 0.004 * S);
    micOffset.add(popClamp);

    const gooseneckPts = [
      [0.032 * S, -0.008 * S, 0.008 * S],
      [0.088 * S, 0.030 * S, 0.055 * S],
      [0.092 * S, 0.118 * S, 0.118 * S],
      [0.048 * S, shockCenterY + L.micBodyH * 0.72 + 0.018 * S, shockCenterZ + 0.082 * S],
      [0.0, shockCenterY + L.micBodyH * 0.72 + 0.018 * S, shockCenterZ + 0.088 * S]
    ];
    const gooseneckGeo = makeTaperedTube(gooseneckPts, 0.0055 * S, 16, 8);
    const gooseneck = markNamedPart(makeMesh('pop_filter_gooseneck', gooseneckGeo, matRubber));
    micOffset.add(gooseneck);
    gooseneckGeo.dispose();

    const popY = shockCenterY + L.micBodyH * 0.72 + 0.034 * S;
    const popZ = shockCenterZ + 0.088 * S;
    const popFrame = markNamedPart(makeMesh('pop_filter_frame', new THREE.TorusGeometry(L.rPop, 0.0065 * S, 8, 22), matBody));
    popFrame.position.set(0, popY, popZ);
    const popScreen = makeMesh('pop_filter_screen', new THREE.CylinderGeometry(L.rPop * 0.96, L.rPop * 0.96, 0.005 * S, 20), matPopMesh);
    popScreen.rotation.x = Math.PI / 2;
    popScreen.position.set(0, popY, popZ);
    micOffset.add(popFrame, popScreen);

    const cableMastPts = [
      [0, L.lowerMastTopY - 0.02 * S, -0.024 * S],
      [-0.014 * S, L.lowerMastTopY * 0.65, -0.032 * S],
      [0.012 * S, L.lowerMastTopY * 0.35, -0.028 * S],
      [-0.022 * S, 0.09 * S, -0.055 * S],
      [-0.085 * S, 0.010 * S, -0.115 * S],
      [-0.145 * S, 0.010 * S, -0.055 * S],
      [-0.105 * S, 0.010 * S, 0.025 * S],
      [-0.042 * S, 0.010 * S, -0.015 * S]
    ];
    const cableMastGeo = makeTaperedTube(cableMastPts, 0.0046 * S, 20, 6);
    const cableMast = markNamedPart(makeMesh('stand_xlr_cable_coil', cableMastGeo, matRubber));
    animGroup.add(cableMast);
    cableMastGeo.dispose();
  }

  addSocket('top_stack', micOffset, [0, shockCenterY + L.micBodyH * 0.70 + 0.086 * S, shockCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', boomExtendOffset, [0, 0.018 * S, L.boomInnerLen * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([lowerMast, heightClutch], {
    name: 'col_stand_mast',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider(boomOffset, {
    name: 'col_boom_arm',
    type: 'box',
    parentNode: boomOffset,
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