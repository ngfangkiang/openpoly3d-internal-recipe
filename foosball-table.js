// Asset: foosball_table | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'foosball_table',
  name: 'Classic Foosball Table',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_minigame', 'customizable_colorway'],
  sceneTags: ['foosball', 'table', 'arcade', 'minigame', 'soccer', 'rec_room', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the recessed soccer pitch for ball drops or status effects',
    top_stack: 'Top center of the scoreboard arch or cabinet rim for trophy props',
    cup_slot_l: 'Front-left corner apron drink holder slot',
    cup_slot_r: 'Front-right corner apron drink holder slot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_arcade',
      options: ['classic_arcade', 'walnut_club', 'neon_lounge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tableLength: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.10,
      max: 1.60,
      step: 0.05
    },
    hasOverheadScoreArch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rodKickPose: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Arcade Stadium',
      values: { colorway: 'classic_arcade', accentColor: '', tableLength: 1.38, hasOverheadScoreArch: true, rodKickPose: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Club Table',
      values: { colorway: 'walnut_club', accentColor: '', tableLength: 1.10, hasOverheadScoreArch: false, rodKickPose: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Championship Table',
      values: { colorway: 'classic_arcade', accentColor: '', tableLength: 1.60, hasOverheadScoreArch: true, rodKickPose: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Lounge Night Match',
      values: { colorway: 'neon_lounge', accentColor: '#00E5FF', tableLength: 1.42, hasOverheadScoreArch: true, rodKickPose: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Walnut Pub Table',
      values: { colorway: 'walnut_club', accentColor: '#FF9E2C', tableLength: 1.38, hasOverheadScoreArch: false, rodKickPose: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'air_hockey_table',
    'arcade_claw_machine',
    'dartboard_cabinet',
    'table_tennis_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_arcade', 'walnut_club', 'neon_lounge'], 'classic_arcade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tableLength = clamp(options.tableLength, 1.10, 1.60, 1.38);
  const hasOverheadScoreArch = options.hasOverheadScoreArch !== undefined ? Boolean(options.hasOverheadScoreArch) : true;
  const rodKickPose = clamp(options.rodKickPose, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, tableLength, hasOverheadScoreArch, rodKickPose, nightMode, scale: scaleVal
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
    classic_arcade: {
      cabinet: '#9C6B3F', trim: '#2E333B', leg: '#3A414A', chrome: '#C4D0DC',
      pitch: '#3B8C5A', teamA: '#C93B4B', teamB: '#2F6FD6', accent: '#FF9E2C'
    },
    walnut_club: {
      cabinet: '#6E4726', trim: '#D4A24C', leg: '#4A311C', chrome: '#C9D2DB',
      pitch: '#2E6F40', teamA: '#D94343', teamB: '#FFF6E5', accent: '#FFCA3A'
    },
    neon_lounge: {
      cabinet: '#2C323E', trim: '#525964', leg: '#222730', chrome: '#B8C4D0',
      pitch: '#2A7A58', teamA: '#FF3B6B', teamB: '#2F9BFF', accent: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_arcade;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const cabW = tableLength * S;
  const cabD = 0.74 * S;
  const cabH = 0.28 * S;
  const wallT = 0.048 * S;
  const recessD = 0.20 * S;
  const footH = 0.045 * S;
  const legH = 0.60 * S;
  const legW = 0.082 * S;
  const cabBotY = footH + legH - 0.020 * S;
  const cabCenterY = cabBotY + cabH * 0.5;
  const cabTopY = cabBotY + cabH;
  const rimH = 0.026 * S;
  const innerW = cabW - wallT * 2;
  const innerD = cabD - wallT * 2;
  const recessFloorY = cabTopY - recessD;
  const pitchThick = 0.014 * S;
  const pitchY = recessFloorY + pitchThick + 0.004 * S;
  const rodY = pitchY + 0.118 * S;
  const rRod = 0.0085 * S;
  const rHandle = 0.019 * S;
  const handleLen = 0.125 * S;
  const rBall = 0.019 * S;
  const rHead = 0.017 * S;
  const rBead = 0.014 * S;
  const rFoot = 0.044 * S;
  const rCrossbar = 0.016 * S;
  const archTopY = cabTopY + 0.42 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, cabW, cabD, cabH, wallT, recessD, footH, legH, legW,
    cabBotY, cabCenterY, cabTopY, rimH, innerW, innerD,
    recessFloorY, pitchThick, pitchY, rodY,
    rRod, rHandle, handleLen, rBall, rHead, rBead, rFoot, rCrossbar, archTopY, smooth
  });

  const matCabinet = makeMat('mat_foos_cabinet', 'wood_natural', {
    color: pal.cabinet, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: colorway === 'neon_lounge' ? 'panel_lines' : 'wood'
  });
  const matTrim = makeMat('mat_foos_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: colorway === 'walnut_club' ? 0.52 : 0.18,
    hdrMetalness: colorway === 'walnut_club' ? 0.86 : 0.35
  });
  const matLeg = makeMat('mat_foos_leg', 'secondary_trim', {
    color: pal.leg, roughness: 0.56, metalness: 0.14
  });
  const matChrome = makeMat('mat_foos_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_foos_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matPitch = makeMat('mat_foos_pitch', 'primary_surface', {
    color: pal.pitch, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matTeamA = makeMat('mat_foos_team_a', 'cloth_accent', {
    color: pal.teamA, roughness: 0.42, metalness: 0.04
  });
  const matTeamB = makeMat('mat_foos_team_b', 'cloth_accent', {
    color: pal.teamB, roughness: 0.42, metalness: 0.04
  });
  const matSkin = makeMat('mat_foos_skin', 'organic_skin', {
    color: '#F4C6A8', roughness: 0.44, metalness: 0.02
  });
  const matBall = makeMat('mat_foos_ball', 'primary_surface', {
    color: '#FFF6E5', roughness: 0.20, metalness: 0.05
  });
  const matEmissive = makeMat('mat_foos_emissive', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.16,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matPitchDecal = makeCanvasDecal('mat_foos_pitch_decal', (ctx2d, w, h) => {
    const stripes = 10;
    const sw = w / stripes;
    for (let i = 0; i < stripes; i++) {
      ctx2d.fillStyle = i % 2 === 0 ? '#3E965A' : '#33834C';
      ctx2d.fillRect(i * sw, 0, sw + 1, h);
    }
    ctx2d.strokeStyle = '#F5F9F6';
    ctx2d.lineWidth = 5;
    const pad = 16;
    ctx2d.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, pad);
    ctx2d.lineTo(w * 0.5, h - pad);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, h * 0.21, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5F9F6';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 6, 0, Math.PI * 2);
    ctx2d.fill();
    const boxW = w * 0.14;
    const boxH = h * 0.54;
    ctx2d.strokeRect(pad, (h - boxH) * 0.5, boxW, boxH);
    ctx2d.strokeRect(w - pad - boxW, (h - boxH) * 0.5, boxW, boxH);
    const goalW = w * 0.055;
    const goalH = h * 0.28;
    ctx2d.strokeRect(pad, (h - goalH) * 0.5, goalW, goalH);
    ctx2d.strokeRect(w - pad - goalW, (h - goalH) * 0.5, goalW, goalH);
  }, { width: 512, height: 256, roughness: 0.86, metalness: 0.0, transparent: false });

  const matCrestDecal = makeCanvasDecal('mat_foos_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHAMPION CUP', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.25, transparent: false });

  const matScoreDecal = makeCanvasDecal('mat_foos_score_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF5A67';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('03', w * 0.25, h * 0.54, w * 0.34);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('VS', w * 0.5, h * 0.54, w * 0.16);
    ctx2d.fillStyle = '#4AA3FF';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.fillText('02', w * 0.75, h * 0.54, w * 0.34);
  }, {
    width: 512, height: 128, roughness: 0.18, metalness: 0.12, transparent: false,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.20,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_arcade;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_foos_cabinet) matByName.mat_foos_cabinet.color.set(p.cabinet);
    if (matByName.mat_foos_trim) matByName.mat_foos_trim.color.set(p.trim);
    if (matByName.mat_foos_leg) matByName.mat_foos_leg.color.set(p.leg);
    if (matByName.mat_foos_chrome) matByName.mat_foos_chrome.color.set(p.chrome);
    if (matByName.mat_foos_pitch) matByName.mat_foos_pitch.color.set(p.pitch);
    if (matByName.mat_foos_team_a) matByName.mat_foos_team_a.color.set(p.teamA);
    if (matByName.mat_foos_team_b) matByName.mat_foos_team_b.color.set(p.teamB);
    if (matByName.mat_foos_emissive) {
      matByName.mat_foos_emissive.color.set(aHex);
      setDayEmissive(matByName.mat_foos_emissive, aHex, 0.16);
      setNightEmissive(matByName.mat_foos_emissive, aHex, 1.35);
    }
    if (matByName.mat_foos_score_decal) {
      setDayEmissive(matByName.mat_foos_score_decal, aHex, 0.20);
      setNightEmissive(matByName.mat_foos_score_decal, aHex, 1.10);
    }
  });

  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.recessD, 0.016 * S, { upAxis: '+y' });
  const cabMesh = markNamedPart(makeMesh('foosball_cabinet', cabGeo, matCabinet));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const pitchGeo = makeRoundedBox(L.innerW - 0.008 * S, L.pitchThick, L.innerD - 0.008 * S, 0.003 * S, 1, 2.4);
  const pitchMesh = markNamedPart(makeMesh('foosball_pitch_floor', pitchGeo, matPitch));
  pitchMesh.position.set(0, L.recessFloorY + L.pitchThick * 0.5 + 0.004 * S, 0);
  animGroup.add(pitchMesh);
  pitchGeo.dispose();

  mountSurfaceDecal('foosball_pitch_lines', pitchMesh, matPitchDecal, [L.innerW - 0.022 * S, L.innerD - 0.022 * S], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  mountSurfaceDecal('foosball_front_crest', cabMesh, matCrestDecal, [0.34 * S, 0.085 * S], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const railSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016 * S, L.rimH, L.wallT + 0.012 * S, 0.009 * S, 2, L.smooth));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`cabinet_rim_${sz > 0 ? 'front' : 'back'}`, railSideGeo, matTrim);
    rail.position.set(0, L.cabTopY + L.rimH * 0.5 - 0.004 * S, sz * (L.cabD * 0.5 - L.wallT * 0.5 + 0.003 * S));
    animGroup.add(rail);
  }
  railSideGeo.dispose();

  const railEndGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.014 * S, L.rimH + 0.004 * S, L.cabD - L.wallT * 2 + 0.016 * S, 0.009 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const railE = makeMesh(`cabinet_rim_${sx < 0 ? 'l' : 'r'}`, railEndGeo, matTrim);
    railE.position.set(sx * (L.cabW * 0.5 - L.wallT * 0.5 + 0.003 * S), L.cabTopY + L.rimH * 0.5 - 0.002 * S, 0);
    animGroup.add(railE);
  }
  railEndGeo.dispose();

  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.cabH + 0.016 * S, 0.068 * S, 0.014 * S, 2, L.smooth));
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 1.04, L.footH * 0.45],
    [L.rFoot * 0.84, L.footH * 0.85], [L.rFoot * 0.72, L.footH], [0, L.footH]
  ], 14);
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, L.legH, L.legW, 0.016 * S, 2, L.smooth, 1.22));

  const legX = L.cabW * 0.5 - 0.11 * S;
  const legZ = L.cabD * 0.5 - 0.095 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cap = makeMesh(`cabinet_corner_cap_${tag}`, cornerCapGeo, matTrim);
      cap.position.set(sx * (L.cabW * 0.5 - 0.022 * S), L.cabCenterY, sz * (L.cabD * 0.5 - 0.022 * S));
      animGroup.add(cap);

      const foot = makeMesh(`table_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * legX, 0, sz * legZ);
      animGroup.add(foot);

      const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matLeg));
      leg.position.set(sx * legX, L.footH - 0.008 * S + L.legH * 0.5, sz * legZ);
      animGroup.add(leg);
    }

    const endBar = makeStrutBetween(
      `leg_crossbar_${sx < 0 ? 'l' : 'r'}`,
      [sx * legX, L.footH + L.legH * 0.28, -legZ],
      [sx * legX, L.footH + L.legH * 0.28, legZ],
      L.rCrossbar, matChrome, { embed: 0.020 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(endBar);
  }
  cornerCapGeo.dispose(); footGeo.dispose(); legGeo.dispose();

  makeStrutBetween(
    'leg_center_tie_bar',
    [-legX, L.footH + L.legH * 0.28, 0],
    [legX, L.footH + L.legH * 0.28, 0],
    L.rCrossbar * 0.92, matChrome, { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
  );

  const goalBoxW = 0.068 * S;
  const goalBoxH = 0.135 * S;
  const goalBoxD = 0.23 * S;
  const goalMouthGeo = makeRecessedPanel(0.022 * S, 0.115 * S, 0.20 * S, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: '+x' });
  const goalMouthGeoNeg = makeRecessedPanel(0.022 * S, 0.115 * S, 0.20 * S, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: '-x' });
  const goalHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(goalBoxW, goalBoxH, goalBoxD, 0.014 * S, 2, L.smooth));
  const goalLedGeo = makeRoundedBox(0.012 * S, 0.012 * S, goalBoxD - 0.05 * S, 0.003 * S, 1);
  const scorePostGeo = makeRoundedBox(0.018 * S, 0.048 * S, 0.018 * S, 0.004 * S, 1);
  const beadGeo = makeRoundedBox(0.018 * S, L.rBead * 1.9, L.rBead * 1.8, 0.005 * S, 1);

  for (const sx of [-1, 1]) {
    const sideTag = sx < 0 ? 'l' : 'r';
    const hood = markNamedPart(makeMesh(`goal_return_hood_${sideTag}`, goalHoodGeo, matTrim));
    hood.position.set(sx * (L.cabW * 0.5 + goalBoxW * 0.5 - 0.014 * S), L.pitchY + goalBoxH * 0.42, 0);
    animGroup.add(hood);

    const innerMouth = makeMesh(`goal_mouth_${sideTag}`, sx < 0 ? goalMouthGeo : goalMouthGeoNeg, matRubber);
    innerMouth.position.set(sx * (L.innerW * 0.5 - 0.008 * S), L.pitchY + 0.057 * S, 0);
    animGroup.add(innerMouth);

    const gLed = makeMesh(`goal_led_strip_${sideTag}`, goalLedGeo, matEmissive, false);
    gLed.position.set(sx * (L.innerW * 0.5 - 0.014 * S), L.pitchY + 0.122 * S, 0);
    animGroup.add(gLed);

    const abacusX = sx * (L.cabW * 0.5 - L.wallT * 0.5);
    const abacusBaseY = L.cabTopY + L.rimH - 0.004 * S;
    for (const sz of [-1, 1]) {
      const sp = makeMesh(`abacus_post_${sideTag}_${sz > 0 ? 'f' : 'b'}`, scorePostGeo, matChrome);
      sp.position.set(abacusX, abacusBaseY + 0.022 * S, sz * 0.135 * S);
      animGroup.add(sp);
    }
    makeStrutBetween(
      `abacus_rail_${sideTag}`,
      [abacusX, abacusBaseY + 0.036 * S, -0.135 * S],
      [abacusX, abacusBaseY + 0.036 * S, 0.135 * S],
      0.005 * S, matChrome, { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
    );
    const beadMat = sx < 0 ? matTeamA : matTeamB;
    for (let bi = 0; bi < 5; bi++) {
      const bz = bi < 3 ? (-0.095 + bi * 0.026) * S : (0.062 + (bi - 3) * 0.026) * S;
      const bead = makeMesh(`abacus_bead_${sideTag}_${bi + 1}`, beadGeo, beadMat);
      bead.position.set(abacusX, abacusBaseY + 0.036 * S, bz);
      animGroup.add(bead);
    }
  }
  goalMouthGeo.dispose(); goalMouthGeoNeg.dispose(); goalHoodGeo.dispose();
  goalLedGeo.dispose(); scorePostGeo.dispose(); beadGeo.dispose();

  const serveCupGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.032 * S, 0.028 * S], [0.024 * S, 0.032 * S], [0, 0.032 * S]
  ], 12);
  for (const sz of [-1, 1]) {
    const cup = makeMesh(`ball_serve_cup_${sz > 0 ? 'front' : 'back'}`, serveCupGeo, matChrome);
    cup.rotation.x = sz * Math.PI * 0.5;
    cup.position.set(0, L.cabCenterY + 0.055 * S, sz * (L.cabD * 0.5 - 0.006 * S));
    animGroup.add(cup);
  }
  serveCupGeo.dispose();

  const returnPocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.088 * S, 0.042 * S, 0.010 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const pocket = makeMesh(`ball_return_pocket_${sx < 0 ? 'l' : 'r'}`, returnPocketGeo, matRubber);
    pocket.position.set(sx * (L.cabW * 0.34), L.cabBotY + 0.062 * S, L.cabD * 0.5 + 0.010 * S);
    animGroup.add(pocket);
  }
  returnPocketGeo.dispose();

  const rodSpecs = [
    { id: 'rod_a_goalie', xFrac: -0.415, team: 'a', count: 1, articulated: false },
    { id: 'rod_a_def',    xFrac: -0.295, team: 'a', count: 2, articulated: false },
    { id: 'rod_b_fwd',    xFrac: -0.175, team: 'b', count: 3, articulated: true },
    { id: 'rod_a_mid',    xFrac: -0.058, team: 'a', count: 3, articulated: true },
    { id: 'rod_b_mid',    xFrac:  0.058, team: 'b', count: 3, articulated: true },
    { id: 'rod_a_fwd',    xFrac:  0.175, team: 'a', count: 3, articulated: true },
    { id: 'rod_b_def',    xFrac:  0.295, team: 'b', count: 2, articulated: false },
    { id: 'rod_b_goalie', xFrac:  0.415, team: 'b', count: 1, articulated: false }
  ];

  const rodLen = L.cabD + 0.24 * S;
  const rodShaftGeo = new THREE.CylinderGeometry(L.rRod, L.rRod, rodLen, 10);
  const bushingGeo = new THREE.CylinderGeometry(L.rRod * 2.1, L.rRod * 2.3, 0.018 * S, 10);
  const bumperGeo = new THREE.CylinderGeometry(L.rRod * 1.9, L.rRod * 1.9, 0.022 * S, 10);
  const endCapGeo = new THREE.SphereGeometry(L.rRod * 1.45, 8, 6);
  const handleGeo = makeLatheProfile([
    [0, 0], [L.rHandle * 0.86, 0], [L.rHandle * 1.05, L.handleLen * 0.22],
    [L.rHandle * 0.92, L.handleLen * 0.55], [L.rHandle * 1.08, L.handleLen * 0.85],
    [L.rHandle * 0.82, L.handleLen], [0, L.handleLen]
  ], 12);
  const playerBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.118 * S, 0.036 * S, 0.008 * S, 1, 2.3, 1.15));
  const playerFootGeo = makeRoundedBox(0.034 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1);
  const playerHeadGeo = new THREE.SphereGeometry(L.rHead, 8, 6);

  for (const [rIdx, spec] of rodSpecs.entries()) {
    const rodX = spec.xFrac * L.innerW;
    const handleSign = spec.team === 'a' ? 1 : -1;
    const teamMat = spec.team === 'a' ? matTeamA : matTeamB;

    for (const sz of [-1, 1]) {
      const bush = makeMesh(`${spec.id}_bushing_${sz > 0 ? 'f' : 'b'}`, bushingGeo, matRubber);
      bush.rotation.x = Math.PI * 0.5;
      bush.position.set(rodX, L.rodY, sz * (L.cabD * 0.5 + 0.003 * S));
      animGroup.add(bush);
    }

    let rodHost = animGroup;
    let baseX = rodX;
    let baseY = L.rodY;
    if (spec.articulated) {
      const pivot = markNamedPart(mountPivotAtLocal(`${spec.id}_pivot`, animGroup, [rodX, L.rodY, 0], {
        role: 'foosball_rod',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-180, 180] }
      }));
      const kickSign = spec.team === 'a' ? 1 : -1;
      const kickRad = kickSign * rodKickPose * (rIdx % 2 === 0 ? 0.62 : 0.42);
      rodHost = makeOffsetGroup(pivot, `${spec.id}_kick_offset`, { rot: [0, 0, kickRad] });
      baseX = 0;
      baseY = 0;
    }

    const shaft = makeMesh(`${spec.id}_shaft`, rodShaftGeo, matChrome);
    shaft.rotation.x = Math.PI * 0.5;
    shaft.position.set(baseX, baseY, handleSign * 0.06 * S);
    rodHost.add(shaft);

    const handle = makeMesh(`${spec.id}_handle`, handleGeo, matRubber);
    handle.rotation.x = handleSign * Math.PI * 0.5;
    handle.position.set(baseX, baseY, handleSign * (L.cabD * 0.5 + 0.055 * S));
    rodHost.add(handle);

    const endCap = makeMesh(`${spec.id}_endcap`, endCapGeo, matRubber);
    endCap.position.set(baseX, baseY, -handleSign * (L.cabD * 0.5 + 0.062 * S));
    rodHost.add(endCap);

    for (const sz of [-1, 1]) {
      const bump = makeMesh(`${spec.id}_bumper_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bump.rotation.x = Math.PI * 0.5;
      bump.position.set(baseX, baseY, sz * (L.innerD * 0.5 - 0.018 * S));
      rodHost.add(bump);
    }

    const spanZ = L.innerD * 0.66;
    for (let pi = 0; pi < spec.count; pi++) {
      const pz = spec.count === 1 ? 0 : (-0.5 + pi / (spec.count - 1)) * spanZ;
      const body = makeMesh(`${spec.id}_player_${pi + 1}_body`, playerBodyGeo, teamMat);
      body.position.set(baseX, baseY - 0.036 * S, pz);
      rodHost.add(body);

      const foot = makeMesh(`${spec.id}_player_${pi + 1}_foot`, playerFootGeo, matRubber);
      foot.position.set(baseX, baseY - 0.095 * S, pz);
      rodHost.add(foot);

      const head = makeMesh(`${spec.id}_player_${pi + 1}_head`, playerHeadGeo, matSkin);
      head.position.set(baseX, baseY + 0.038 * S, pz);
      rodHost.add(head);
    }
  }
  rodShaftGeo.dispose(); bushingGeo.dispose(); bumperGeo.dispose();
  endCapGeo.dispose(); handleGeo.dispose();
  playerBodyGeo.dispose(); playerFootGeo.dispose(); playerHeadGeo.dispose();

  const ballGeo = new THREE.SphereGeometry(L.rBall, 14, 10);
  const ballMesh = markNamedPart(makeMesh('foosball_soccer_ball', ballGeo, matBall));
  ballMesh.position.set(0.018 * S, L.pitchY + L.rBall, 0.015 * S);
  animGroup.add(ballMesh);
  ballGeo.dispose();

  if (hasOverheadScoreArch) {
    const archPts = [
      [-L.cabW * 0.44, L.cabTopY - 0.025 * S, -L.cabD * 0.5 + L.wallT * 0.5],
      [-L.cabW * 0.44, L.cabTopY + 0.24 * S, -L.cabD * 0.5 + L.wallT * 0.5],
      [-L.cabW * 0.26, L.archTopY - 0.02 * S, -L.cabD * 0.16],
      [0, L.archTopY, 0],
      [L.cabW * 0.26, L.archTopY - 0.02 * S, -L.cabD * 0.16],
      [L.cabW * 0.44, L.cabTopY + 0.24 * S, -L.cabD * 0.5 + L.wallT * 0.5],
      [L.cabW * 0.44, L.cabTopY - 0.025 * S, -L.cabD * 0.5 + L.wallT * 0.5]
    ];
    const archGeo = makeTaperedTube(archPts, 0.018 * S, 24, 10);
    const archMesh = markNamedPart(makeMesh('stadium_score_arch', archGeo, matChrome));
    animGroup.add(archMesh);
    archGeo.dispose();

    const boardW = 0.42 * S;
    const boardH = 0.125 * S;
    const boardD = 0.068 * S;
    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(boardW, boardH, boardD, 0.012 * S, 2, L.smooth));
    const boardMesh = markNamedPart(makeMesh('stadium_scoreboard_housing', boardGeo, matTrim));
    boardMesh.position.set(0, L.archTopY - 0.01 * S, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    mountSurfaceDecal('stadium_score_front', boardMesh, matScoreDecal, [boardW - 0.04 * S, boardH - 0.028 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('stadium_score_back', boardMesh, matScoreDecal, [boardW - 0.04 * S, boardH - 0.028 * S], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const lampStripGeo = makeRoundedBox(boardW - 0.06 * S, 0.014 * S, 0.032 * S, 0.004 * S, 1);
    const lampStrip = markNamedPart(makeMesh('stadium_overhead_lamp', lampStripGeo, matEmissive, false));
    lampStrip.position.set(0, L.archTopY - 0.01 * S - boardH * 0.5 - 0.004 * S, 0);
    animGroup.add(lampStrip);
    lampStripGeo.dispose();
  }

  addSocket('tabletop_center', animGroup, [0, L.pitchY + L.rBall * 2, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, hasOverheadScoreArch ? L.archTopY + 0.055 * S : L.cabTopY + L.rimH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('cup_slot_l', animGroup, [-(L.cabW * 0.5 - 0.12 * S), L.cabTopY + L.rimH, L.cabD * 0.5 - 0.03 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('cup_slot_r', animGroup, [L.cabW * 0.5 - 0.12 * S, L.cabTopY + L.rimH, L.cabD * 0.5 - 0.03 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_foosball_body',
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