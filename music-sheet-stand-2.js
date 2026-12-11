// Asset: music_sheet_stand | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Orchestra Music Sheet Stand with tripod base, telescoping shaft, hinged tilting desk, sheet score & optional clip-on stand light.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'music_sheet_stand',
  name: 'Orchestra Sheet Stand',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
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
  affordances: ['music_stand', 'adjustable_tilt', 'telescoping_height', 'sheet_music_holder', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'sheet_stand', 'orchestra', 'lectern', 'concert', 'furniture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the music desk tray for placing sheet music, tablets, or conductor batons',
    slot_1: 'Mid-shaft accessory tray for metronomes, tuners, pencils, or small stage props',
    top_stack: 'Top rim of the music desk for attaching clip-on stand lights or stage microphones'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'concert_ebony',
      options: ['concert_ebony', 'orchestra_walnut', 'chrome_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    hasStandLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    deskTilt: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Concert Orchestra Stand',
      values: { colorway: 'concert_ebony', accentColor: '', standHeight: 1.05, hasStandLight: true, deskTilt: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Seated Practice Stand',
      values: { colorway: 'chrome_studio', accentColor: '', standHeight: 0.85, hasStandLight: false, deskTilt: 0.25, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Tall Conductor Lectern',
      values: { colorway: 'orchestra_walnut', accentColor: '', standHeight: 1.35, hasStandLight: true, deskTilt: 0.50, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Pit Stage Spotlight',
      values: { colorway: 'concert_ebony', accentColor: '#FF9E2C', standHeight: 1.10, hasStandLight: true, deskTilt: 0.40, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Acoustic Stand',
      values: { colorway: 'orchestra_walnut', accentColor: '#00E5FF', standHeight: 1.15, hasStandLight: false, deskTilt: 0.70, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_conductor_podium',
    'orchestra_musician_chair',
    'acoustic_cello_stand',
    'vintage_studio_microphone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeStrutBetween, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['concert_ebony', 'orchestra_walnut', 'chrome_studio'], 'concert_ebony');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.85, 1.35, 1.05);
  const hasStandLight = options.hasStandLight !== undefined ? Boolean(options.hasStandLight) : true;
  const deskTilt = clamp(options.deskTilt, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, standHeight, hasStandLight, deskTilt, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    concert_ebony:    { frame: '#2B3038', desk: '#353B45', hardware: '#D4A24C', rubber: '#1F2329', paper: '#FBF5E6', baton: '#8B5A32', glow: '#FF9E2C' },
    orchestra_walnut: { frame: '#32363E', desk: '#7A4B2A', hardware: '#DFB15B', rubber: '#22262C', paper: '#FFF8EB', baton: '#5C381E', glow: '#FFB84D' },
    chrome_studio:    { frame: '#525A66', desk: '#3B424D', hardware: '#C4D0DC', rubber: '#252930', paper: '#F7F9FC', baton: '#9C6B3F', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.concert_ebony;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.026 * S;
  const rFoot = 0.024 * S;
  const tripodRadius = 0.28 * S;
  const hubUpperY = 0.23 * S;
  const hubLowerY = 0.095 * S;
  const rHub = 0.036 * S;
  const rOuterCol = 0.019 * S;
  const rInnerCol = 0.013 * S;
  const rLeg = 0.011 * S;
  const rBrace = 0.007 * S;
  const deskPivotY = standHeight * S;
  const clutchY = Math.min(deskPivotY - 0.16 * S, 0.64 * S);
  const deskW = 0.50 * S;
  const deskH = 0.34 * S;
  const deskThick = 0.022 * S;
  const lipDepth = 0.058 * S;
  const lipThick = 0.016 * S;
  const trayY = clutchY + (deskPivotY - clutchY) * 0.42;
  const tiltRad = (0.18 + deskTilt * 0.92);

  const L = strictLayout({
    S, footH, rFoot, tripodRadius, hubUpperY, hubLowerY, rHub,
    rOuterCol, rInnerCol, rLeg, rBrace, deskPivotY, clutchY,
    deskW, deskH, deskThick, lipDepth, lipThick, trayY, tiltRad
  });

  const matFrame = makeMat('mat_stand_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matDesk = makeMat('mat_desk_panel', 'wood_natural', {
    color: pal.desk, roughness: colorway === 'orchestra_walnut' ? 0.68 : 0.54, metalness: colorway === 'orchestra_walnut' ? 0.03 : 0.18,
    hdrMetalness: colorway === 'orchestra_walnut' ? 0.05 : 0.35
  });
  const matHardware = makeMat('mat_stand_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_sheet_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.0, microKind: 'cloth'
  });
  const matBaton = makeMat('mat_conductor_baton', 'wood_natural', {
    color: pal.baton, roughness: 0.66, metalness: 0.02
  });
  const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.concert_ebony;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
    if (matByName.mat_desk_panel) matByName.mat_desk_panel.color.set(p.desk);
    if (matByName.mat_stand_hardware) matByName.mat_stand_hardware.color.set(p.hardware);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_sheet_paper) matByName.mat_sheet_paper.color.set(p.paper);
    if (matByName.mat_conductor_baton) matByName.mat_conductor_baton.color.set(p.baton);
    if (matByName.mat_lamp_glow) {
      matByName.mat_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lamp_glow, gHex, 1.55);
    }
  });

  // 1. Tripod Base, Rubber Feet & Folding Braces
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.45],
    [L.rFoot * 0.72, L.footH * 0.85], [L.rFoot * 0.52, L.footH], [0, L.footH]
  ], 12);
  const legAngles = [Math.PI, Math.PI / 3, -Math.PI / 3];
  for (let i = 0; i < legAngles.length; i++) {
    const ang = legAngles[i];
    const fx = Math.sin(ang) * L.tripodRadius;
    const fz = Math.cos(ang) * L.tripodRadius;
    const foot = markNamedPart(makeMesh(`tripod_foot_${i + 1}`, footGeo, matRubber));
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);

    makeStrutBetween(
      `tripod_leg_${i + 1}`,
      [0, L.hubUpperY, 0],
      [fx, L.footH * 0.75, fz],
      [L.rLeg * 1.15, L.rLeg * 0.92],
      matFrame,
      { parent: animGroup, embed: 0.014 * S, radialSeg: 10 }
    );

    const midX = fx * 0.56;
    const midZ = fz * 0.56;
    const midY = L.hubUpperY + (L.footH * 0.75 - L.hubUpperY) * 0.56;
    makeStrutBetween(
      `tripod_brace_${i + 1}`,
      [0, L.hubLowerY, 0],
      [midX, midY, midZ],
      L.rBrace,
      matHardware,
      { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
    );
  }
  footGeo.dispose();

  const upperHubGeo = makeLatheProfile([
    [0, L.hubUpperY - 0.032 * S], [L.rHub * 0.82, L.hubUpperY - 0.032 * S],
    [L.rHub, L.hubUpperY - 0.018 * S], [L.rHub, L.hubUpperY + 0.018 * S],
    [L.rHub * 0.74, L.hubUpperY + 0.034 * S], [0, L.hubUpperY + 0.034 * S]
  ], 14);
  animGroup.add(markNamedPart(makeMesh('tripod_upper_hub', upperHubGeo, matFrame)));
  upperHubGeo.dispose();

  const lowerCollarGeo = makeLatheProfile([
    [0, L.hubLowerY - 0.022 * S], [L.rHub * 0.78, L.hubLowerY - 0.022 * S],
    [L.rHub * 0.88, L.hubLowerY], [L.rHub * 0.78, L.hubLowerY + 0.022 * S],
    [0, L.hubLowerY + 0.022 * S]
  ], 12);
  animGroup.add(markNamedPart(makeMesh('tripod_lower_collar', lowerCollarGeo, matFrame)));
  lowerCollarGeo.dispose();

  const lowerKnob = makeMesh('tripod_lock_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.018 * S, 0.006 * S, 1, 2.4)), matHardware);
  lowerKnob.position.set(0, L.hubLowerY, L.rHub * 0.88 + 0.014 * S);
  animGroup.add(lowerKnob);

  // 2. Telescoping Column & Clutch Collar
  const outerColGeo = makeLatheProfile([
    [0, L.hubLowerY - 0.015 * S], [L.rOuterCol, L.hubLowerY - 0.015 * S],
    [L.rOuterCol, L.clutchY], [0, L.clutchY]
  ], 14);
  animGroup.add(markNamedPart(makeMesh('column_outer_tube', outerColGeo, matFrame)));
  outerColGeo.dispose();

  const clutchGeo = makeLatheProfile([
    [0, L.clutchY - 0.028 * S], [L.rOuterCol * 1.48, L.clutchY - 0.028 * S],
    [L.rOuterCol * 1.62, L.clutchY - 0.012 * S], [L.rOuterCol * 1.62, L.clutchY + 0.018 * S],
    [L.rOuterCol * 1.25, L.clutchY + 0.034 * S], [0, L.clutchY + 0.034 * S]
  ], 14);
  animGroup.add(markNamedPart(makeMesh('column_clutch_collar', clutchGeo, matRubber)));
  clutchGeo.dispose();

  makeStrutBetween('clutch_knob_stem', [L.rOuterCol * 1.1, L.clutchY, 0], [L.rOuterCol * 2.5, L.clutchY, 0], 0.006 * S, matHardware, { parent: animGroup, embed: 0.008 * S, radialSeg: 8 });
  const clutchKnob = markNamedPart(makeMesh('clutch_tension_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.048 * S, 0.022 * S, 0.006 * S, 2, 2.4)), matHardware));
  clutchKnob.position.set(L.rOuterCol * 2.6, L.clutchY, 0);
  animGroup.add(clutchKnob);

  // Prismatic telescoping inner shaft pivot (zeroed rest pose)
  const upperColPivot = markNamedPart(mountPivotAtLocal('column_upper_pivot', animGroup, [0, L.clutchY, 0], {
    role: 'height_telescoping',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-0.18 * S, 0.24 * S] },
    defaultOpenRatio: 0
  }));

  const innerColH = Math.max(0.14 * S, L.deskPivotY - L.clutchY);
  const innerColGeo = makeLatheProfile([
    [0, -0.02 * S], [L.rInnerCol, -0.02 * S],
    [L.rInnerCol, innerColH + 0.012 * S], [0, innerColH + 0.012 * S]
  ], 14);
  upperColPivot.add(markNamedPart(makeMesh('column_inner_shaft', innerColGeo, matHardware)));
  innerColGeo.dispose();

  // Mid-shaft accessory tray (asymmetric rear/side utility shelf)
  const trayLocalY = L.trayY - L.clutchY;
  const trayClamp = makeMesh('accessory_tray_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.046 * S, 0.007 * S, 1, 2.5)), matFrame);
  trayClamp.position.set(0, trayLocalY, 0);
  const trayArm = makeStrutBetween('accessory_tray_arm', [0, trayLocalY, -0.012 * S], [0.04 * S, trayLocalY, -0.072 * S], 0.007 * S, matFrame, { parent: upperColPivot, embed: 0.010 * S, radialSeg: 8 });
  const trayBox = markNamedPart(makeMesh('accessory_tray_box', makeRecessedPanel(0.13 * S, 0.024 * S, 0.082 * S, 0.012 * S, 0.015 * S, 0.005 * S, { upAxis: '+y' }), matFrame));
  trayBox.position.set(0.04 * S, trayLocalY + 0.004 * S, -0.095 * S);
  upperColPivot.add(trayClamp, trayArm, trayBox);

  // Top tilt clevis bracket on inner shaft
  const clevisBase = makeMesh('tilt_clevis_base', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, 0.042 * S, 0.007 * S, 1, 2.5)), matFrame);
  clevisBase.position.set(0, innerColH - 0.014 * S, 0);
  upperColPivot.add(clevisBase);

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.042 * S, 0.036 * S, 0.004 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const ear = makeMesh(`tilt_clevis_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matFrame);
    ear.position.set(sgn * 0.024 * S, innerColH + 0.004 * S, 0);
    upperColPivot.add(ear);
  }
  earGeo.dispose();

  makeStrutBetween('tilt_hinge_axle', [-0.046 * S, innerColH + 0.006 * S, 0], [0.036 * S, innerColH + 0.006 * S, 0], 0.007 * S, matHardware, { parent: upperColPivot, embed: 0.006 * S, radialSeg: 10 });
  const tiltKnob = markNamedPart(makeMesh('tilt_lock_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.052 * S, 0.024 * S, 0.006 * S, 2, 2.4)), matHardware));
  tiltKnob.position.set(-0.052 * S, innerColH + 0.006 * S, 0);
  upperColPivot.add(tiltKnob);

  // 3. Hinged Music Desk Assembly (Zeroed lid_pivot -> desk_tilt_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', upperColPivot, [0, innerColH + 0.006 * S, 0], {
    role: 'desk_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: deskTilt
  }));
  const deskOffset = makeOffsetGroup(lidPivot, 'desk_tilt_offset', { rot: [-L.tiltRad, 0, 0] });

  const deskCenterY = 0.042 * S;
  const deskFaceZ = 0.026 * S;

  // Main recessed music desk board
  const deskBoardGeo = makeRecessedPanel(L.deskW, L.deskH, L.deskThick, 0.024 * S, 0.009 * S, 0.007 * S, { upAxis: '+z' });
  const deskBoard = markNamedPart(makeMesh('music_desk_board', deskBoardGeo, matDesk));
  deskBoard.position.set(0, deskCenterY, deskFaceZ);
  deskOffset.add(deskBoard);
  deskBoardGeo.dispose();

  // Rear structural hub, reinforcing ribs & rivets (back_34 detail)
  const rearZ = deskFaceZ - L.deskThick * 0.5;
  const rearHub = markNamedPart(makeMesh('desk_rear_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.092 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matFrame));
  rearHub.position.set(0, 0.004 * S, rearZ - 0.010 * S);
  const rearSpine = makeMesh('desk_rear_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.deskH * 0.78, 0.014 * S, 0.005 * S, 1, 2.5)), matFrame);
  rearSpine.position.set(0, deskCenterY, rearZ - 0.005 * S);
  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deskW * 0.76, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  for (const [rIdx, ry] of [[1, deskCenterY + L.deskH * 0.24], [2, deskCenterY - L.deskH * 0.24]]) {
    const rib = makeMesh(`desk_rear_rib_${rIdx}`, rearRibGeo, matFrame);
    rib.position.set(0, ry, rearZ - 0.004 * S);
    deskOffset.add(rib);
  }
  rearRibGeo.dispose();
  deskOffset.add(rearHub, rearSpine);

  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`desk_rear_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matHardware);
      rv.position.set(sx * 0.028 * S, 0.004 * S + sy * 0.028 * S, rearZ - 0.021 * S);
      deskOffset.add(rv);
    }
  }
  rivetGeo.dispose();

  // Lower music shelf lip + front retaining rim
  const lipY = deskCenterY - L.deskH * 0.5 + L.lipThick * 0.5;
  const lipShelf = markNamedPart(makeMesh('music_desk_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW + 0.008 * S, L.lipThick, L.lipDepth, 0.006 * S, 2, 2.5)), matFrame));
  lipShelf.position.set(0, lipY, deskFaceZ + L.deskThick * 0.5 + L.lipDepth * 0.5 - 0.008 * S);
  const lipRim = makeMesh('music_desk_lip_rim', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW + 0.008 * S, 0.020 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matHardware);
  lipRim.position.set(0, lipY + L.lipThick * 0.5 + 0.004 * S, deskFaceZ + L.deskThick * 0.5 + L.lipDepth - 0.012 * S);
  deskOffset.add(lipShelf, lipRim);

  // Open Sheet Music Folio + 512px Musical Score Canvas Decal
  const pageW = L.deskW * 0.42;
  const pageH = L.deskH * 0.84;
  const pageThick = 0.008 * S;
  const pageBaseY = lipY + L.lipThick * 0.5 + pageH * 0.5 + 0.002 * S;
  const pageBaseZ = deskFaceZ + L.deskThick * 0.5 + pageThick * 0.5 + 0.003 * S;

  const matScoreDecal = makeCanvasDecal('mat_sheet_music_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FBF5E6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8B99B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#24201A';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SYMPHONY NO. 9', w * 0.5, 48, w - 48);
    ctx2d.font = 'italic 16px serif';
    ctx2d.fillText('Allegro ma non troppo', w * 0.5, 72, w - 64);

    const staffTops = [104, 186, 268, 350, 432];
    ctx2d.strokeStyle = '#332E26';
    ctx2d.lineWidth = 2;
    for (let s = 0; s < staffTops.length; s++) {
      const y0 = staffTops[s];
      for (let line = 0; line < 5; line++) {
        const ly = y0 + line * 9;
        ctx2d.beginPath();
        ctx2d.moveTo(32, ly);
        ctx2d.lineTo(w - 32, ly);
        ctx2d.stroke();
      }
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, y0);
      ctx2d.lineTo(w * 0.5, y0 + 36);
      ctx2d.moveTo(w - 32, y0);
      ctx2d.lineTo(w - 32, y0 + 36);
      ctx2d.stroke();

      for (let n = 0; n < 7; n++) {
        const nx = 68 + n * 56;
        const ny = y0 + ((s * 3 + n * 2) % 5) * 9;
        ctx2d.fillStyle = '#1D1A16';
        ctx2d.beginPath();
        ctx2d.ellipse(nx, ny, 7, 5, -0.35, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillRect(nx + 5, ny - 26, 2.5, 26);
        if (n % 2 === 0 && n < 6) {
          ctx2d.fillRect(nx + 5, ny - 26, 58, 5);
        }
      }
    }
  }, { width: 512, height: 512, roughness: 0.82, metalness: 0.0 });

  const pageGeo = makeRoundedBox(pageW, pageH, pageThick, 0.002 * S, 1, 2.8);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const page = markNamedPart(makeMesh(`sheet_music_page_${tag}`, pageGeo, matPaper));
    page.position.set(sgn * (pageW * 0.5 + 0.003 * S), pageBaseY, pageBaseZ + 0.004 * S);
    page.rotation.y = -sgn * 0.045;
    deskOffset.add(page);

    mountSurfaceDecal(`sheet_music_print_${tag}`, page, matScoreDecal, [pageW * 0.90, pageH * 0.90], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: deskOffset
    });
  }
  pageGeo.dispose();

  // Twin spring-loaded brass page retainers
  const pinGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.018 * S], [0, 0.018 * S]], 8);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rx = sgn * (L.deskW * 0.34);
    const pin = makeMesh(`page_retainer_pin_${tag}`, pinGeo, matHardware);
    pin.position.set(rx, lipY + L.lipThick * 0.5 - 0.002 * S, deskFaceZ + L.deskThick * 0.5 + 0.022 * S);
    deskOffset.add(pin);

    const armGeo = makeTaperedTube([
      [rx, lipY + L.lipThick * 0.5 + 0.012 * S, deskFaceZ + L.deskThick * 0.5 + 0.022 * S],
      [rx - sgn * 0.012 * S, lipY + L.lipThick * 0.5 + 0.052 * S, deskFaceZ + L.deskThick * 0.5 + 0.020 * S],
      [rx - sgn * 0.022 * S, lipY + L.lipThick * 0.5 + 0.095 * S, deskFaceZ + L.deskThick * 0.5 + 0.016 * S]
    ], [0.0045 * S, 0.0035 * S, 0.0028 * S], 10, 6);
    deskOffset.add(makeMesh(`page_retainer_arm_${tag}`, armGeo, matHardware));
    armGeo.dispose();
  }
  pinGeo.dispose();

  // Conductor's baton resting on the lower lip ledge
  const batonGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0.008 * S], [0.009 * S, 0.042 * S], [0.0045 * S, 0.052 * S],
    [0.0025 * S, 0.28 * S], [0, 0.285 * S]
  ], 10);
  const baton = markNamedPart(makeMesh('conductor_baton', batonGeo, matBaton));
  baton.rotation.z = -Math.PI * 0.5 + 0.04;
  baton.position.set(-0.14 * S, lipY + L.lipThick * 0.5 + 0.008 * S, deskFaceZ + L.deskThick * 0.5 + L.lipDepth * 0.62);
  deskOffset.add(baton);
  batonGeo.dispose();

  // 4. Optional Clip-On Concert Stand Light (structure knob)
  if (hasStandLight) {
    const topRimY = deskCenterY + L.deskH * 0.5;
    const clipHousing = markNamedPart(makeMesh('stand_light_clip', bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.036 * S, 0.046 * S, 0.007 * S, 2, 2.5)), matFrame));
    clipHousing.position.set(0, topRimY - 0.004 * S, deskFaceZ);
    deskOffset.add(clipHousing);

    const statusLed = makeMesh('stand_light_power_led', new THREE.SphereGeometry(0.0055 * S, 8, 6), matGlow, false);
    statusLed.position.set(0.018 * S, topRimY + 0.002 * S, deskFaceZ + 0.023 * S);
    deskOffset.add(statusLed);

    const neckGeo = makeTaperedTube([
      [0, topRimY + 0.010 * S, deskFaceZ - 0.004 * S],
      [0, topRimY + 0.072 * S, deskFaceZ + 0.018 * S],
      [0, topRimY + 0.095 * S, deskFaceZ + 0.078 * S],
      [0, topRimY + 0.078 * S, deskFaceZ + 0.118 * S]
    ], [0.007 * S, 0.006 * S, 0.0055 * S, 0.006 * S], 14, 8);
    deskOffset.add(markNamedPart(makeMesh('stand_light_gooseneck', neckGeo, matHardware)));
    neckGeo.dispose();

    const lampHood = markNamedPart(makeMesh('stand_light_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.026 * S, 0.038 * S, 0.009 * S, 2, 2.5)), matFrame));
    lampHood.position.set(0, topRimY + 0.076 * S, deskFaceZ + 0.125 * S);
    lampHood.rotation.x = 0.42;
    deskOffset.add(lampHood);

    const lampBar = makeMesh('stand_light_led_bar', makeRoundedBox(0.205 * S, 0.010 * S, 0.020 * S, 0.004 * S, 1, 2.6), matGlow, false);
    lampBar.position.set(0, topRimY + 0.065 * S, deskFaceZ + 0.120 * S);
    lampBar.rotation.x = 0.42;
    deskOffset.add(lampBar);

    const batteryPack = makeMesh('stand_light_battery_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.024 * S, 0.006 * S, 1, 2.5)), matRubber);
    batteryPack.position.set(0, topRimY - 0.012 * S, deskFaceZ - 0.024 * S);
    deskOffset.add(batteryPack);
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', deskOffset, [0, deskCenterY, deskFaceZ + L.deskThick * 0.5 + 0.012 * S], [0, 0, 0], {
    accepts: ['tome', 'prop_small', 'pickup']
  });
  addSocket('slot_1', upperColPivot, [0.04 * S, trayLocalY + 0.016 * S, -0.095 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', deskOffset, [0, deskCenterY + L.deskH * 0.5, deskFaceZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(deskOffset, {
    name: 'col_stand_desk',
    type: 'box',
    parentNode: deskOffset,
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