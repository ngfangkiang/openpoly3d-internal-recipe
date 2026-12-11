// Asset: skeeball_lane_machine | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Classic boardwalk skeeball arcade lane with jump ramp, concentric target rings, ball return & pull lever.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'skeeball_lane_machine',
  name: 'Skeeball Lane Machine',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.5,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'arcade_minigame', 'customizable_colorway'],
  sceneTags: ['arcade', 'skeeball', 'carnival', 'minigame', 'retro', 'boardwalk'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front ball-return catch tray for spawning or grabbing skeeballs',
    interior_socket: 'Center of the 50-point target bullseye for score burst VFX',
    top_stack: 'Top center of the illuminated scoreboard marquee for plush prizes or trophies'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_boardwalk',
      options: ['classic_boardwalk', 'neon_arcade', 'retro_carnival']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    laneLength: {
      type: 'number',
      group: 'proportion',
      default: 2.60,
      min: 2.10,
      max: 3.20,
      step: 0.10
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    leverPull: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Boardwalk Lane',
      values: { colorway: 'classic_boardwalk', accentColor: '', laneLength: 2.60, hasProtectiveCage: true, leverPull: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Carnival Lane',
      values: { colorway: 'retro_carnival', accentColor: '', laneLength: 2.10, hasProtectiveCage: false, leverPull: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Championship Long Lane',
      values: { colorway: 'classic_boardwalk', accentColor: '', laneLength: 3.20, hasProtectiveCage: true, leverPull: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Neon Midnight Arcade',
      values: { colorway: 'neon_arcade', accentColor: '#00E5FF', laneLength: 2.70, hasProtectiveCage: true, leverPull: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Synthwave Lane',
      values: { colorway: 'neon_arcade', accentColor: '#FF3B6B', laneLength: 2.40, hasProtectiveCage: false, leverPull: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'arcade_claw_machine',
    'carnival_ticket_booth',
    'retro_pinball_cabinet',
    'arcade_prize_counter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_boardwalk', 'neon_arcade', 'retro_carnival'], 'classic_boardwalk');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const laneLength = clamp(options.laneLength, 2.10, 3.20, 2.60);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const leverPull = clamp(options.leverPull, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, laneLength, hasProtectiveCage, leverPull, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    classic_boardwalk: { wood: '#9C6B3F', deck: '#E2C285', cabinet: '#C93B4B', trim: '#D4A24C', dark: '#3A414A', ball: '#D8A25E', accent: '#FF9E2C', marqueeBg: '#2A181B' },
    neon_arcade:       { wood: '#4A5264', deck: '#9EAAC0', cabinet: '#2F4696', trim: '#B8C4D0', dark: '#242934', ball: '#E6B84C', accent: '#00E5FF', marqueeBg: '#11182C' },
    retro_carnival:    { wood: '#7E502B', deck: '#EAD098', cabinet: '#2E6F40', trim: '#E0B24A', dark: '#35312E', ball: '#CFA05A', accent: '#FF3B6B', marqueeBg: '#1A261E' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_boardwalk;
  const accHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const totalL = laneLength * S;
  const halfL = totalL * 0.5;
  const cabW = 0.78 * S;
  const halfW = cabW * 0.5;
  const footH = 0.06 * S;
  const deckY = 0.72 * S;
  const rearBoxL = 0.88 * S;
  const rearBoxFrontZ = -halfL + rearBoxL;
  const laneFrontZ = halfL;
  const laneRunL = laneFrontZ - rearBoxFrontZ;
  const laneMidZ = (rearBoxFrontZ + laneFrontZ) * 0.5;
  const rearCabH = 1.88 * S;
  const marqueeH = 0.34 * S;
  const marqueeD = 0.24 * S;
  const targetSlopeZ0 = rearBoxFrontZ + 0.04 * S;
  const targetSlopeY0 = deckY + 0.09 * S;
  const targetSlopeZ1 = -halfL + 0.14 * S;
  const targetSlopeY1 = rearCabH - 0.16 * S;
  const targetDz = targetSlopeZ0 - targetSlopeZ1;
  const targetDy = targetSlopeY1 - targetSlopeY0;
  const targetLen = Math.hypot(targetDz, targetDy);
  const targetPitch = Math.atan2(targetDy, targetDz);
  const targetMidY = (targetSlopeY0 + targetSlopeY1) * 0.5;
  const targetMidZ = (targetSlopeZ0 + targetSlopeZ1) * 0.5;
  const rBall = 0.036 * S;
  const rBulb = 0.017 * S;
  const rKnob = 0.032 * S;

  const L = strictLayout({
    S, totalL, halfL, cabW, halfW, footH, deckY, rearBoxL, rearBoxFrontZ,
    laneFrontZ, laneRunL, laneMidZ, rearCabH, marqueeH, marqueeD,
    targetSlopeZ0, targetSlopeY0, targetSlopeZ1, targetSlopeY1,
    targetLen, targetPitch, targetMidY, targetMidZ, rBall, rBulb, rKnob,
    smooth: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_skee_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03 });
  const matDeck = makeMat('mat_skee_deck', 'wood_natural', { color: pal.deck, roughness: 0.44, metalness: 0.04 });
  const matCabinet = makeMat('mat_skee_cabinet', 'primary_surface', { color: pal.cabinet, roughness: 0.46, metalness: 0.06 });
  const matTrim = makeMat('mat_skee_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matDark = makeMat('mat_skee_dark', 'secondary_trim', { color: pal.dark, roughness: 0.82, metalness: 0.06, microKind: 'rubber' });
  const matBall = makeMat('mat_skee_ball', 'wood_natural', { color: pal.ball, roughness: 0.34, metalness: 0.04 });
  const matGlass = makeMat('mat_skee_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.28, depthWrite: false
  });
  const matGlow = makeMat('mat_skee_glow', 'emissive_core', {
    color: accHex, roughness: 0.16, metalness: 0.12,
    emissive: accHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: accHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScoreDecal = makeCanvasDecal('mat_skee_scoreboard', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.marqueeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SKEE-BALL', w * 0.5, h * 0.30, w - 56);
    ctx2d.fillStyle = '#12151C';
    ctx2d.fillRect(42, h * 0.52, w * 0.44, h * 0.32);
    ctx2d.fillRect(w * 0.54, h * 0.52, w * 0.38, h * 0.32);
    ctx2d.fillStyle = accHex;
    ctx2d.font = 'bold 46px monospace';
    ctx2d.fillText('0450', 42 + w * 0.22, h * 0.69, w * 0.40);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('BALL 06', w * 0.73, h * 0.69, w * 0.34);
  }, {
    width: 512, height: 256, roughness: 0.24, metalness: 0.10, transparent: false,
    emissive: accHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
    dayEmissive: accHex, dayEmissiveIntensity: 0.18,
    nightEmissive: accHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matLaneDecal = makeCanvasDecal('mat_skee_lane_art', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(110, 71, 38, 0.35)';
    ctx2d.lineWidth = 4;
    for (let i = 1; i < 6; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo((w / 6) * i, 16);
      ctx2d.lineTo((w / 6) * i, h - 16);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = pal.cabinet;
    ctx2d.fillRect(16, h * 0.80, w - 32, 16);
    ctx2d.strokeStyle = pal.cabinet;
    ctx2d.lineWidth = 10;
    for (const cy of [h * 0.32, h * 0.50, h * 0.68]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.30, cy + 28);
      ctx2d.lineTo(w * 0.50, cy - 18);
      ctx2d.lineTo(w * 0.70, cy + 28);
      ctx2d.stroke();
    }
  }, { width: 256, height: 512, roughness: 0.46, metalness: 0.04 });

  const matCoinDecal = makeCanvasDecal('mat_skee_coin_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('25c · 9 BALLS', w * 0.5, h * 0.50, w - 28);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.20, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_boardwalk;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_skee_wood) matByName.mat_skee_wood.color.set(p.wood);
    if (matByName.mat_skee_deck) matByName.mat_skee_deck.color.set(p.deck);
    if (matByName.mat_skee_cabinet) matByName.mat_skee_cabinet.color.set(p.cabinet);
    if (matByName.mat_skee_trim) matByName.mat_skee_trim.color.set(p.trim);
    if (matByName.mat_skee_dark) matByName.mat_skee_dark.color.set(p.dark);
    if (matByName.mat_skee_ball) matByName.mat_skee_ball.color.set(p.ball);
    if (matByName.mat_skee_glow) {
      matByName.mat_skee_glow.color.set(aHex);
      setDayEmissive(matByName.mat_skee_glow, aHex, 0.22);
      setNightEmissive(matByName.mat_skee_glow, aHex, 1.45);
    }
    if (matByName.mat_skee_scoreboard) {
      setDayEmissive(matByName.mat_skee_scoreboard, aHex, 0.18);
      setNightEmissive(matByName.mat_skee_scoreboard, aHex, 0.95);
    }
  });

  // 1. Leveling feet & base pedestals
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.014 * S, 2, 2.4));
  const footZPositions = [-L.halfL + 0.12 * S, L.rearBoxFrontZ, L.laneFrontZ - 0.12 * S];
  for (const [fi, fz] of footZPositions.entries()) {
    for (const sx of [-1, 1]) {
      const foot = makeMesh(`skee_foot_${fi}_${sx > 0 ? 'l' : 'r'}`, footPadGeo, matDark);
      foot.position.set(sx * (L.halfW - 0.09 * S), L.footH * 0.5, fz);
      animGroup.add(foot);
    }
  }
  footPadGeo.dispose();

  // 2. Forward lower lane cabinet & recessed side panels
  const laneBodyH = L.deckY - L.footH - 0.03 * S;
  const laneBodyGeo = makeRoundedBox(L.cabW - 0.04 * S, laneBodyH, L.laneRunL + 0.06 * S, 0.022 * S, 2, L.smooth);
  const laneBody = markNamedPart(makeMesh('skee_lane_cabinet', laneBodyGeo, matCabinet));
  laneBody.position.set(0, L.footH + laneBodyH * 0.5, L.laneMidZ);
  animGroup.add(laneBody);
  laneBodyGeo.dispose();

  for (const sx of [-1, 1]) {
    const sideRecGeo = makeRecessedPanel(0.026 * S, laneBodyH * 0.66, L.laneRunL * 0.78, 0.045 * S, 0.014 * S, 0.008 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const sideRec = makeMesh(`skee_side_panel_${sx > 0 ? 'l' : 'r'}`, sideRecGeo, matWood);
    sideRec.position.set(sx * (L.halfW - 0.016 * S), L.footH + laneBodyH * 0.5, L.laneMidZ);
    animGroup.add(sideRec);
    sideRecGeo.dispose();
  }

  // 3. Waxed wooden rolling lane deck + lane art decal + side rails
  const deckSlabGeo = makeRoundedBox(L.cabW - 0.13 * S, 0.045 * S, L.laneRunL + 0.02 * S, 0.010 * S, 2, L.smooth);
  const deckSlab = markNamedPart(makeMesh('skee_rolling_deck', deckSlabGeo, matDeck));
  deckSlab.position.set(0, L.deckY - 0.0225 * S, L.laneMidZ);
  animGroup.add(deckSlab);
  deckSlabGeo.dispose();

  mountSurfaceDecal('skee_lane_arrows', deckSlab, matLaneDecal, [L.cabW - 0.22 * S, L.laneRunL * 0.80], {
    face: '+y', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.125 * S, L.laneRunL + 0.04 * S, 0.018 * S, 2, L.smooth));
  const railCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, L.laneRunL + 0.02 * S, 0.006 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const rail = markNamedPart(makeMesh(`skee_side_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matWood));
    rail.position.set(sx * (L.halfW - 0.036 * S), L.deckY + 0.042 * S, L.laneMidZ);
    animGroup.add(rail);

    const railCap = makeMesh(`skee_rail_trim_${sx > 0 ? 'l' : 'r'}`, railCapGeo, matTrim);
    railCap.position.set(sx * (L.halfW - 0.036 * S), L.deckY + 0.106 * S, L.laneMidZ);
    animGroup.add(railCap);
  }
  railGeo.dispose();
  railCapGeo.dispose();

  // 4. Curved ski-jump launch ramp at end of lane
  const rampPts = [
    [0.00 * S, -0.012 * S],
    [0.34 * S, -0.012 * S],
    [0.34 * S, 0.006 * S],
    [0.24 * S, 0.018 * S],
    [0.14 * S, 0.048 * S],
    [0.06 * S, 0.092 * S],
    [0.00 * S, 0.132 * S]
  ];
  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampPts, L.cabW - 0.15 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const rampMesh = markNamedPart(makeMesh('skee_jump_ramp', rampGeo, matDeck));
  rampMesh.position.set(0, L.deckY, L.rearBoxFrontZ);
  animGroup.add(rampMesh);
  rampGeo.dispose();

  const rampLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.16 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.4));
  const rampLip = makeMesh('skee_ramp_lip', rampLipGeo, matTrim);
  rampLip.position.set(0, L.deckY + 0.128 * S, L.rearBoxFrontZ + 0.010 * S);
  animGroup.add(rampLip);
  rampLipGeo.dispose();

  // 5. Rear target cabinet pedestal, backboard, tapered side cheeks & back-3/4 service detail
  const rearPedH = L.deckY - L.footH + 0.04 * S;
  const rearPedGeo = makeRoundedBox(L.cabW, rearPedH, L.rearBoxL, 0.024 * S, 2, L.smooth);
  const rearPed = markNamedPart(makeMesh('skee_rear_pedestal', rearPedGeo, matCabinet));
  rearPed.position.set(0, L.footH + rearPedH * 0.5, -L.halfL + L.rearBoxL * 0.5);
  animGroup.add(rearPed);
  rearPedGeo.dispose();

  const backWallH = L.rearCabH - L.deckY;
  const backWallGeo = makeRoundedBox(L.cabW, backWallH, 0.12 * S, 0.022 * S, 2, L.smooth);
  const backWall = markNamedPart(makeMesh('skee_rear_backboard', backWallGeo, matCabinet));
  backWall.position.set(0, L.deckY + backWallH * 0.5, -L.halfL + 0.06 * S);
  animGroup.add(backWall);
  backWallGeo.dispose();

  const cheekPts = [
    [-L.rearBoxL * 0.5 + 0.04 * S, 0.0],
    [L.rearBoxL * 0.5 - 0.02 * S, 0.0],
    [L.rearBoxL * 0.5 - 0.02 * S, 0.28 * S],
    [0.06 * S, backWallH * 0.68],
    [-L.rearBoxL * 0.5 + 0.04 * S, backWallH]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.052 * S, 0.010 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`skee_target_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood));
    cheek.position.set(sx * (L.halfW - 0.026 * S), L.deckY, -L.halfL + L.rearBoxL * 0.5);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // Back-3/4 recessed service panel, cooling louvers, latch & power box
  const servicePanelGeo = makeRecessedPanel(L.cabW * 0.72, backWallH * 0.56, 0.030 * S, 0.048 * S, 0.016 * S, 0.008 * S, { upAxis: '-z' });
  const servicePanel = makeMesh('skee_rear_service_door', servicePanelGeo, matDark);
  servicePanel.position.set(0, L.deckY + backWallH * 0.46, -L.halfL - 0.008 * S);
  animGroup.add(servicePanel);
  servicePanelGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.48, 0.024 * S, 0.020 * S, 0.005 * S, 1, 2.2));
  for (let lv = 0; lv < 4; lv++) {
    const louver = makeMesh(`skee_rear_louver_${lv + 1}`, louverGeo, matTrim);
    louver.position.set(0, L.deckY + backWallH * (0.32 + lv * 0.09), -L.halfL - 0.014 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const powerBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.055 * S, 0.010 * S, 1, 2.4));
  const powerBox = makeMesh('skee_rear_power_box', powerBoxGeo, matDark);
  powerBox.position.set(-L.halfW * 0.45, L.footH + 0.24 * S, -L.halfL - 0.020 * S);
  animGroup.add(powerBox);
  powerBoxGeo.dispose();

  // 6. Inclined scoring target board + concentric rings (10, 20, 30, 40, 50, twin 100s)
  const targetGroup = makeGroup('skee_target_deck_group');
  targetGroup.position.set(0, L.targetMidY, L.targetMidZ);
  targetGroup.rotation.x = L.targetPitch;
  animGroup.add(targetGroup);

  const targetBoardW = L.cabW - 0.12 * S;
  const targetBoardGeo = makeRoundedBox(targetBoardW, 0.046 * S, L.targetLen, 0.012 * S, 2, L.smooth);
  const targetBoard = markNamedPart(makeMesh('skee_target_board', targetBoardGeo, matWood));
  targetBoard.position.set(0, -0.023 * S, 0);
  targetGroup.add(targetBoard);
  targetBoardGeo.dispose();

  const ringDefs = [
    { id: '10', x: 0, z: 0.30 * S, r: 0.135 * S, mat: matTrim },
    { id: '20', x: 0, z: 0.11 * S, r: 0.106 * S, mat: matTrim },
    { id: '30', x: 0, z: -0.06 * S, r: 0.086 * S, mat: matTrim },
    { id: '40', x: 0, z: -0.21 * S, r: 0.070 * S, mat: matTrim },
    { id: '50', x: 0, z: -0.34 * S, r: 0.058 * S, mat: matCabinet },
    { id: '100_l', x: 0.195 * S, z: -0.35 * S, r: 0.048 * S, mat: matGlow },
    { id: '100_r', x: -0.195 * S, z: -0.35 * S, r: 0.048 * S, mat: matGlow }
  ];
  for (const rd of ringDefs) {
    const holeGeo = new THREE.CylinderGeometry(rd.r * 0.88, rd.r * 0.88, 0.012 * S, 16);
    const holeMesh = makeMesh(`skee_pocket_${rd.id}`, holeGeo, matDark, false);
    holeMesh.position.set(rd.x, 0.005 * S, rd.z);
    targetGroup.add(holeMesh);
    holeGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(rd.r, 0.015 * S, 10, 20);
    const rimMesh = makeMesh(`skee_ring_${rd.id}`, rimGeo, rd.mat);
    rimMesh.rotation.x = Math.PI * 0.5;
    rimMesh.position.set(rd.x, 0.018 * S, rd.z);
    targetGroup.add(rimMesh);
    rimGeo.dispose();
  }

  // 7. Illuminated retro scoreboard marquee + chaser bulbs + crest crown
  const marqueeBoxGeo = makeRoundedBox(L.cabW + 0.06 * S, L.marqueeH, L.marqueeD, 0.026 * S, 2, L.smooth);
  const marqueeBox = markNamedPart(makeMesh('skee_marquee_header', marqueeBoxGeo, matCabinet));
  marqueeBox.position.set(0, L.rearCabH + L.marqueeH * 0.5 - 0.012 * S, -L.halfL + L.marqueeD * 0.5 + 0.01 * S);
  animGroup.add(marqueeBox);
  marqueeBoxGeo.dispose();

  const scoreBezelGeo = makeRecessedPanel(L.cabW * 0.88, L.marqueeH * 0.78, 0.032 * S, 0.026 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' });
  const scoreBezel = makeMesh('skee_scoreboard_bezel', scoreBezelGeo, matTrim);
  scoreBezel.position.set(0, L.rearCabH + L.marqueeH * 0.5 - 0.012 * S, -L.halfL + L.marqueeD + 0.014 * S);
  animGroup.add(scoreBezel);
  scoreBezelGeo.dispose();

  mountSurfaceDecal('skee_scoreboard_screen', scoreBezel, matScoreDecal, [L.cabW * 0.78, L.marqueeH * 0.60], {
    face: '+z', insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  const crownPts = [
    [-L.halfW * 0.88, 0],
    [L.halfW * 0.88, 0],
    [L.halfW * 0.62, 0.095 * S],
    [0, 0.135 * S],
    [-L.halfW * 0.62, 0.095 * S]
  ];
  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, L.marqueeD * 0.72, 0.010 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const crown = markNamedPart(makeMesh('skee_marquee_crown', crownGeo, matTrim));
  crown.position.set(0, L.rearCabH + L.marqueeH - 0.020 * S, -L.halfL + L.marqueeD * 0.5 + 0.01 * S);
  animGroup.add(crown);
  crownGeo.dispose();

  const bulbGeo = new THREE.SphereGeometry(L.rBulb, 10, 8);
  for (let b = 0; b < 7; b++) {
    const t = b / 6;
    const bx = (t - 0.5) * (L.cabW * 0.92);
    const by = L.rearCabH + L.marqueeH + 0.012 * S + Math.sin(t * Math.PI) * 0.065 * S;
    const bulb = makeMesh(`skee_marquee_bulb_${b + 1}`, bulbGeo, matGlow, false);
    bulb.position.set(bx, by, -L.halfL + L.marqueeD + 0.016 * S);
    animGroup.add(bulb);
  }
  bulbGeo.dispose();

  // 8. Optional protective wire-frame cage & clear plexi side shields
  if (hasProtectiveCage) {
    for (const sx of [-1, 1]) {
      const xCage = sx * (L.halfW - 0.022 * S);
      const archPts = [
        [xCage, L.deckY + 0.08 * S, L.rearBoxFrontZ + 0.06 * S],
        [xCage, L.deckY + 0.54 * S, L.rearBoxFrontZ + 0.02 * S],
        [xCage, L.rearCabH - 0.14 * S, -L.halfL + 0.56 * S],
        [xCage, L.rearCabH - 0.03 * S, -L.halfL + 0.20 * S]
      ];
      const archGeo = makeTaperedTube(archPts, 0.016 * S, 18, 10, { profile: 'round' });
      const arch = markNamedPart(makeMesh(`skee_cage_arch_${sx > 0 ? 'l' : 'r'}`, archGeo, matTrim));
      animGroup.add(arch);
      archGeo.dispose();

      const shieldGeo = makeRoundedBox(0.012 * S, 0.56 * S, 0.66 * S, 0.004 * S, 1, 2.2);
      const shield = makeMesh(`skee_cage_shield_${sx > 0 ? 'l' : 'r'}`, shieldGeo, matGlass, false);
      shield.position.set(xCage, L.deckY + 0.44 * S, -L.halfL + 0.56 * S);
      animGroup.add(shield);
      shieldGeo.dispose();
    }

    const barCoords = [
      [L.rearCabH - 0.12 * S, -L.halfL + 0.56 * S],
      [L.deckY + 0.54 * S, L.rearBoxFrontZ + 0.02 * S],
      [L.rearCabH - 0.03 * S, -L.halfL + 0.24 * S]
    ];
    for (const [bi, [by, bz]] of barCoords.entries()) {
      makeStrutBetween(
        `skee_cage_bar_${bi + 1}`,
        [-(L.halfW - 0.022 * S), by, bz],
        [L.halfW - 0.022 * S, by, bz],
        0.013 * S, matTrim, { embed: 0.014 * S, parent: animGroup }
      );
    }
  }

  // 9. Front control apron, coin mech, ticket dispenser & articulated pull lever
  const consoleGeo = makeRoundedBox(L.cabW + 0.02 * S, 0.24 * S, 0.10 * S, 0.020 * S, 2, L.smooth);
  const consoleMesh = markNamedPart(makeMesh('skee_front_console', consoleGeo, matCabinet));
  consoleMesh.position.set(0, L.deckY - 0.11 * S, L.laneFrontZ + 0.03 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const coinBezelGeo = makeRecessedPanel(0.24 * S, 0.14 * S, 0.028 * S, 0.020 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const coinBezel = markNamedPart(makeMesh('skee_coin_box', coinBezelGeo, matDark));
  coinBezel.position.set(0, L.deckY - 0.11 * S, L.laneFrontZ + 0.082 * S);
  animGroup.add(coinBezel);
  coinBezelGeo.dispose();

  mountSurfaceDecal('skee_coin_label', coinBezel, matCoinDecal, [0.19 * S, 0.068 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  const ticketBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.09 * S, 0.026 * S, 0.008 * S, 1, 2.4));
  const ticketBezel = makeMesh('skee_ticket_dispenser', ticketBezelGeo, matTrim);
  ticketBezel.position.set(-L.halfW * 0.56, L.deckY - 0.11 * S, L.laneFrontZ + 0.080 * S);
  animGroup.add(ticketBezel);
  ticketBezelGeo.dispose();

  const ticketStripGeo = makeRoundedBox(0.048 * S, 0.010 * S, 0.055 * S, 0.002 * S, 1, 2.2);
  const ticketStrip = makeMesh('skee_ticket_strip', ticketStripGeo, matDeck);
  ticketStrip.position.set(-L.halfW * 0.56, L.deckY - 0.125 * S, L.laneFrontZ + 0.105 * S);
  ticketStrip.rotation.x = 0.25;
  animGroup.add(ticketStrip);
  ticketStripGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.halfW - 0.10 * S, L.deckY - 0.11 * S, L.laneFrontZ + 0.075 * S], {
    role: 'ball_release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 55] },
    defaultOpenRatio: leverPull
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [leverPull * 0.85, 0, 0] });

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.095 * S, 0.026 * S, 0.008 * S, 1, 2.4));
  const collar = makeMesh('skee_lever_collar', collarGeo, matTrim);
  collar.position.set(0, 0, 0.006 * S);
  animGroup.add(collar);
  collar.position.set(L.halfW - 0.10 * S, L.deckY - 0.11 * S, L.laneFrontZ + 0.078 * S);
  collarGeo.dispose();

  makeStrutBetween('skee_lever_shaft', [0, 0, 0], [0, 0.08 * S, 0.12 * S], 0.011 * S, matTrim, { embed: 0.010 * S, parent: leverOffset });
  const knobGeo = new THREE.SphereGeometry(L.rKnob, 12, 10);
  const knob = markNamedPart(makeMesh('skee_lever_knob', knobGeo, matCabinet));
  knob.position.set(0, 0.08 * S, 0.12 * S);
  leverOffset.add(knob);
  knobGeo.dispose();

  // 10. Right-side (+X) external ball-return rails, catch tray & wooden skeeballs
  const troughX = L.halfW + 0.056 * S;
  const troughZStart = L.rearBoxFrontZ + 0.04 * S;
  const troughZEnd = L.laneFrontZ - 0.06 * S;
  const troughYStart = L.deckY + 0.05 * S;
  const troughYEnd = L.deckY - 0.04 * S;

  for (const [ri, dx] of [[-0.026 * S], [0.026 * S]].map((v, i) => [i, v[0]])) {
    makeStrutBetween(
      `skee_return_rail_${ri + 1}`,
      [troughX + dx, troughYStart, troughZStart],
      [troughX + dx, troughYEnd, troughZEnd],
      0.010 * S, matTrim, { embed: 0.014 * S, parent: animGroup }
    );
  }

  for (let br = 0; br < 3; br++) {
    const t = br / 2;
    const bz = troughZStart + t * (troughZEnd - troughZStart);
    const by = troughYStart + t * (troughYEnd - troughYStart) - 0.022 * S;
    makeStrutBetween(
      `skee_return_bracket_${br + 1}`,
      [L.halfW - 0.02 * S, by - 0.03 * S, bz],
      [troughX + 0.026 * S, by, bz],
      0.012 * S, matDark, { embed: 0.016 * S, parent: animGroup }
    );
  }

  const catchTrayGeo = makeRecessedPanel(0.11 * S, 0.08 * S, 0.34 * S, 0.014 * S, 0.052 * S, 0.008 * S, { upAxis: '+y' });
  const catchTray = markNamedPart(makeMesh('skee_ball_catch_tray', catchTrayGeo, matWood));
  catchTray.position.set(troughX, troughYEnd - 0.032 * S, troughZEnd - 0.14 * S);
  animGroup.add(catchTray);
  catchTrayGeo.dispose();

  const ballGeo = new THREE.SphereGeometry(L.rBall, 12, 10);
  for (let bi = 0; bi < 4; bi++) {
    const bz = troughZEnd - 0.06 * S - bi * (L.rBall * 2.18);
    const t = (bz - troughZStart) / (troughZEnd - troughZStart);
    const by = troughYStart + t * (troughYEnd - troughYStart) + L.rBall * 0.72;
    const bMesh = makeMesh(`skee_return_ball_${bi + 1}`, ballGeo, matBall);
    bMesh.position.set(troughX, by, bz);
    animGroup.add(bMesh);
  }

  const activeBall = markNamedPart(makeMesh('skee_lane_ball_hero', ballGeo, matBall));
  activeBall.position.set(0.02 * S, L.deckY + L.rBall - 0.002 * S, L.laneMidZ - 0.08 * S);
  animGroup.add(activeBall);
  ballGeo.dispose();

  // 11. Sockets & analytical colliders
  addSocket('slot_1', animGroup, [troughX, troughYEnd + 0.02 * S, troughZEnd - 0.12 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', targetGroup, [0, 0.04 * S, -0.34 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.rearCabH + L.marqueeH + 0.11 * S, -L.halfL + L.marqueeD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_skee_lane',
    type: 'box',
    parentNode: animGroup,
    center: [0.03 * S, (L.deckY + 0.10 * S) * 0.5, L.laneMidZ],
    halfExtents: [L.halfW + 0.06 * S, (L.deckY + 0.10 * S) * 0.5, L.laneRunL * 0.5 + 0.06 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_skee_tower',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.rearCabH + L.marqueeH) * 0.5, -L.halfL + L.rearBoxL * 0.5],
    halfExtents: [L.halfW + 0.03 * S, (L.rearCabH + L.marqueeH) * 0.5, L.rearBoxL * 0.5],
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