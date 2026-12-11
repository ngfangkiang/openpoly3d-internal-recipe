// Asset: skeeball_alley | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Arcade/Boardwalk Skeeball Alley with inclined maple lane, ski-jump ramp, concentric scoring rings,
// illuminated marquee scoreboard, ball-return trough, hinged release lever, and sliding coin drawer.

export const meta = {
  id: 'skeeball_alley',
  name: 'Skeeball Alley',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_minigame', 'pull_lever', 'customizable_colorway'],
  sceneTags: ['arcade', 'carnival', 'boardwalk', 'skeeball', 'minigame', 'retro', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding coin-collection drawer for tokens or small pickups',
    slot_1: 'Ball-return cup on front-right console for spawning or holding skeeballs',
    top_stack: 'Top center of scoreboard marquee hood for trophies, plushies, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_boardwalk',
      options: ['classic_boardwalk', 'neon_arcade', 'vintage_carnival']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    alleyLength: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.85,
      max: 2.85,
      step: 0.10
    },
    hasCrownMarquee: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Boardwalk Alley',
      values: { colorway: 'classic_boardwalk', accentColor: '', alleyLength: 2.35, hasCrownMarquee: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tabletop Lane',
      values: { colorway: 'vintage_carnival', accentColor: '', alleyLength: 1.85, hasCrownMarquee: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Championship Alley',
      values: { colorway: 'classic_boardwalk', accentColor: '#FF9E2C', alleyLength: 2.85, hasCrownMarquee: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Neon Midnight Arcade',
      values: { colorway: 'neon_arcade', accentColor: '#00E5FF', alleyLength: 2.45, hasCrownMarquee: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Vintage Lane',
      values: { colorway: 'vintage_carnival', accentColor: '#FF3B6B', alleyLength: 2.15, hasCrownMarquee: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcade_claw_machine',
    'carnival_ticket_booth',
    'retro_pinball_cabinet',
    'prize_plush_shelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_boardwalk', 'neon_arcade', 'vintage_carnival'], 'classic_boardwalk');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const alleyLength = clamp(options.alleyLength, 1.85, 2.85, 2.35);
  const hasCrownMarquee = options.hasCrownMarquee !== undefined ? Boolean(options.hasCrownMarquee) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, alleyLength, hasCrownMarquee, openAmount, nightMode, scale: scaleVal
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
    classic_boardwalk: {
      cabinet: '#C93B4B', lane: '#D8A86C', darkWood: '#6E4726', trim: '#FFF6E5',
      ringAlt: '#2F6FD6', metal: '#D4A24C', iron: '#3A414A', ball: '#E6B84C',
      bulb: '#FF9E2C', glow: '#FF3B6B'
    },
    neon_arcade: {
      cabinet: '#2A3152', lane: '#C99E68', darkWood: '#3B2D3E', trim: '#2F6FD6',
      ringAlt: '#FF3B6B', metal: '#B8C4D0', iron: '#2B303A', ball: '#00E5FF',
      bulb: '#00E5FF', glow: '#FF3B6B'
    },
    vintage_carnival: {
      cabinet: '#2F6F5E', lane: '#CFA065', darkWood: '#5A3A22', trim: '#F2C14E',
      ringAlt: '#C93B4B', metal: '#D4A24C', iron: '#3E3630', ball: '#D9483B',
      bulb: '#FF9E2C', glow: '#FFD166'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_boardwalk;
  const bulbHex = resolveHex(accentColor, pal.bulb);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalL = alleyLength * S;
  const halfL = totalL * 0.5;
  const alleyW = 0.78 * S;
  const halfW = alleyW * 0.5;
  const footH = 0.055 * S;
  const chassisH = 0.64 * S;
  const railThick = 0.058 * S;
  const railH = 0.14 * S;
  const innerW = alleyW - railThick * 2;
  const targetD = 0.84 * S;
  const targetFrontZ = -halfL + targetD;
  const laneLen = totalL - targetD - 0.14 * S;
  const laneCenterZ = targetFrontZ + laneLen * 0.5;
  const laneY = footH + chassisH;
  const targetBaseH = 0.94 * S;
  const targetTowerTopY = footH + 1.56 * S;
  const marqueeH = 0.44 * S;
  const marqueeD = 0.34 * S;
  const marqueeCenterZ = -halfL + marqueeD * 0.5;
  const marqueeCenterY = targetTowerTopY + marqueeH * 0.5 - 0.015 * S;
  const marqueeTopY = marqueeCenterY + marqueeH * 0.5;
  const targetTilt = 0.62;
  const targetDeckLen = 0.74 * S;
  const targetDeckCenterY = footH + 0.95 * S;
  const targetDeckCenterZ = -halfL + 0.44 * S;
  const rBall = 0.039 * S;
  const rBulb = 0.019 * S;
  const rRivet = 0.009 * S;
  const rKnob = 0.028 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, totalL, halfL, alleyW, halfW, footH, chassisH, railThick, railH, innerW,
    targetD, targetFrontZ, laneLen, laneCenterZ, laneY, targetBaseH, targetTowerTopY,
    marqueeH, marqueeD, marqueeCenterZ, marqueeCenterY, marqueeTopY,
    targetTilt, targetDeckLen, targetDeckCenterY, targetDeckCenterZ,
    rBall, rBulb, rRivet, rKnob, smooth, hasCrownMarquee
  });

  // Materials (5-tier PBR roughness ladder >= 0.22 spread)
  const matCabinet = makeMat('mat_skee_cabinet', 'primary_surface', {
    color: pal.cabinet, roughness: 0.46, metalness: 0.04, microKind: 'wood', weathering: 'subtle'
  });
  const matLane = makeMat('mat_skee_lane', 'wood_natural', {
    color: pal.lane, roughness: 0.56, metalness: 0.02, microKind: 'wood'
  });
  const matDarkWood = makeMat('mat_skee_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });
  const matTrim = makeMat('mat_skee_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.06
  });
  const matRingAlt = makeMat('mat_skee_ring_alt', 'secondary_trim', {
    color: pal.ringAlt, roughness: 0.40, metalness: 0.08
  });
  const matMetal = makeMat('mat_skee_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_skee_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matPocket = makeMat('mat_skee_pocket', 'stone_mineral', {
    color: '#23262E', roughness: 0.90, metalness: 0.02
  });
  const matBall = makeMat('mat_skee_ball', 'primary_surface', {
    color: pal.ball, roughness: 0.16, metalness: 0.06, clearcoat: 0.5, clearcoatRoughness: 0.15
  });
  const matGlass = makeMat('mat_skee_glass', 'glass_clear', {
    color: '#AEE3FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matBulb = makeMat('mat_skee_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.16, metalness: 0.08,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.22,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlow = makeMat('mat_skee_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matScoreDecal = makeCanvasDecal('mat_skee_score_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SKEE-BALL', w * 0.5, 76, w - 56);
    ctx2d.fillStyle = '#0D1017';
    ctx2d.fillRect(36, 98, 210, 120);
    ctx2d.fillRect(266, 98, 210, 120);
    ctx2d.strokeStyle = '#4B5568';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(36, 98, 210, 120);
    ctx2d.strokeRect(266, 98, 210, 120);
    ctx2d.fillStyle = '#9AA5B8';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('SCORE', 141, 130, 190);
    ctx2d.fillText('BALL', 371, 130, 190);
    ctx2d.fillStyle = '#FF4D6D';
    ctx2d.font = 'bold 64px monospace';
    ctx2d.fillText('0450', 141, 198, 190);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillText('06', 371, 198, 190);
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.08, transparent: false,
    dayEmissive: '#FFE8C2', dayEmissiveIntensity: 0.16,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.05
  });

  const matLaneDecal = makeCanvasDecal('mat_skee_lane_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(20, h - 42, w - 40, 16);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 6;
    for (const gx of [w * 0.25, w * 0.5, w * 0.75]) {
      ctx2d.beginPath();
      ctx2d.moveTo(gx, 32);
      ctx2d.lineTo(gx, h - 68);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#C93B4B';
    for (const cy of [120, 230, 340]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, cy - 30);
      ctx2d.lineTo(w * 0.5 + 48, cy + 16);
      ctx2d.lineTo(w * 0.5 + 24, cy + 16);
      ctx2d.lineTo(w * 0.5, cy - 8);
      ctx2d.lineTo(w * 0.5 - 24, cy + 16);
      ctx2d.lineTo(w * 0.5 - 48, cy + 16);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 256, height: 512, roughness: 0.52, metalness: 0.02 });

  const matRearBadgeDecal = makeCanvasDecal('mat_skee_rear_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A303C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BOARDWALK MFG', w * 0.5, 48, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MODEL SK-100', w * 0.5, 86, w - 32);
    ctx2d.fillStyle = '#9AA5B8';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('120V ~ 60HZ', w * 0.5, 114, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_boardwalk;
    const bHex = rHex(applied.accentColor, p.bulb);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_skee_cabinet) matByName.mat_skee_cabinet.color.set(p.cabinet);
    if (matByName.mat_skee_lane) matByName.mat_skee_lane.color.set(p.lane);
    if (matByName.mat_skee_dark_wood) matByName.mat_skee_dark_wood.color.set(p.darkWood);
    if (matByName.mat_skee_trim) matByName.mat_skee_trim.color.set(p.trim);
    if (matByName.mat_skee_ring_alt) matByName.mat_skee_ring_alt.color.set(p.ringAlt);
    if (matByName.mat_skee_metal) matByName.mat_skee_metal.color.set(p.metal);
    if (matByName.mat_skee_iron) matByName.mat_skee_iron.color.set(p.iron);
    if (matByName.mat_skee_ball) matByName.mat_skee_ball.color.set(p.ball);
    if (matByName.mat_skee_bulb) {
      matByName.mat_skee_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_skee_bulb, bHex, 0.22);
      setNightEmissive(matByName.mat_skee_bulb, bHex, 1.45);
    }
    if (matByName.mat_skee_glow) {
      matByName.mat_skee_glow.color.set(gHex);
      setDayEmissive(matByName.mat_skee_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_skee_glow, gHex, 1.35);
    }
    if (matByName.mat_skee_score_decal) {
      setDayEmissive(matByName.mat_skee_score_decal, '#FFE8C2', 0.16);
      setNightEmissive(matByName.mat_skee_score_decal, '#FFFFFF', 1.05);
    }
  });

  // 1. Leveling Feet & Under-Frame
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.014 * S, 2, L.smooth));
  const footZList = [-L.halfL + 0.10 * S, 0, L.halfL - 0.10 * S];
  for (const [zi, fz] of footZList.entries()) {
    for (const sx of [-1, 1]) {
      const foot = makeMesh(`alley_foot_${sx > 0 ? 'l' : 'r'}_${zi + 1}`, footGeo, matIron);
      foot.position.set(sx * (L.halfW - 0.08 * S), L.footH * 0.5, fz);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Main Alley Chassis & Recessed Front Console
  const laneBodyLen = L.totalL - L.targetD;
  const laneBodyCenterZ = L.targetFrontZ + laneBodyLen * 0.5;
  const chassisGeo = makeRecessedPanel(L.alleyW, L.chassisH, laneBodyLen, 0.09 * S, 0.24 * S, 0.018 * S, { upAxis: '+z' });
  const chassisMesh = markNamedPart(makeMesh('alley_chassis', chassisGeo, matCabinet));
  chassisMesh.position.set(0, L.footH + L.chassisH * 0.5, laneBodyCenterZ);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Side accent trim stripes along alley cabinet
  const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.055 * S, laneBodyLen - 0.10 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const stripe = makeMesh(`alley_side_stripe_${sx > 0 ? 'l' : 'r'}`, sideTrimGeo, matTrim);
    stripe.position.set(sx * (L.halfW + 0.006 * S), L.footH + L.chassisH * 0.62, laneBodyCenterZ);
    animGroup.add(stripe);
  }
  sideTrimGeo.dispose();

  // 3. Rolling Maple Lane + Foul Line Decal + Side Bumper Rails + Ski-Jump Ramp
  const laneSlabGeo = makeRoundedBox(L.innerW, 0.048 * S, L.laneLen, 0.010 * S, 2, L.smooth);
  const laneSlab = markNamedPart(makeMesh('rolling_lane', laneSlabGeo, matLane));
  laneSlab.position.set(0, L.laneY + 0.018 * S, L.laneCenterZ);
  animGroup.add(laneSlab);
  laneSlabGeo.dispose();

  mountSurfaceDecal('lane_guide_decal', laneSlab, matLaneDecal, [L.innerW * 0.86, L.laneLen * 0.82], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Sculpted ski-jump launch ramp at far end of lane
  const rampPts = [
    [-0.14 * S, 0],
    [0.14 * S, 0],
    [0.14 * S, 0.018 * S],
    [0.04 * S, 0.032 * S],
    [-0.06 * S, 0.068 * S],
    [-0.14 * S, 0.118 * S]
  ];
  const rampGeo = makeBeveledExtrude(rampPts, L.innerW - 0.016 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  });
  const rampMesh = markNamedPart(makeMesh('launch_ramp', rampGeo, matLane));
  rampMesh.position.set(0, L.laneY + 0.036 * S, L.targetFrontZ + 0.14 * S);
  animGroup.add(rampMesh);
  rampGeo.dispose();

  // Raised padded side rails along the rolling lane
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, L.railH, laneBodyLen + 0.02 * S, 0.016 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const rail = markNamedPart(makeMesh(`lane_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matDarkWood));
    rail.position.set(sx * (L.halfW - L.railThick * 0.5), L.laneY + L.railH * 0.44, laneBodyCenterZ);
    animGroup.add(rail);
  }
  sideRailGeo.dispose();

  // Front cushioned bumper lip
  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.alleyW + 0.016 * S, 0.065 * S, 0.075 * S, 0.016 * S, 2, L.smooth));
  const frontLip = makeMesh('front_bumper_lip', frontLipGeo, matTrim);
  frontLip.position.set(0, L.laneY + 0.035 * S, L.halfL - 0.022 * S);
  animGroup.add(frontLip);
  frontLipGeo.dispose();

  // 4. Rear Target Cabinet, Banked Target Board & Concentric Scoring Rings
  const targetCabinetGeo = makeRoundedBox(L.alleyW + 0.012 * S, L.targetBaseH, L.targetD, 0.020 * S, 2, L.smooth);
  const targetCabinet = markNamedPart(makeMesh('target_cabinet', targetCabinetGeo, matCabinet));
  targetCabinet.position.set(0, L.footH + L.targetBaseH * 0.5, -L.halfL + L.targetD * 0.5);
  animGroup.add(targetCabinet);
  targetCabinetGeo.dispose();

  // Rear service louver panel & conduit detail for back_34 polish
  const rearPanelGeo = makeRecessedPanel(L.alleyW * 0.72, L.targetBaseH * 0.58, 0.055 * S, 0.045 * S, 0.032 * S, 0.008 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('rear_service_panel', rearPanelGeo, matIron));
  rearPanel.position.set(0, L.footH + L.targetBaseH * 0.44, -L.halfL - 0.008 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.alleyW * 0.52, 0.018 * S, 0.020 * S, 0.004 * S, 1, 2.4);
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`rear_louver_${li + 1}`, louverGeo, matDarkWood);
    louver.position.set(0, L.footH + L.targetBaseH * (0.28 + li * 0.095), -L.halfL - 0.018 * S);
    louver.rotation.x = 0.25;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  mountSurfaceDecal('rear_mfg_badge', targetCabinet, matRearBadgeDecal, [0.24 * S, 0.12 * S], {
    face: '-z',
    offsetUV: [0, 0.34 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Coiled power cord stub on rear-left
  const cordGeo = makeTaperedTube([
    [-L.halfW * 0.58, L.footH + 0.18 * S, -L.halfL + 0.01 * S],
    [-L.halfW * 0.62, L.footH + 0.14 * S, -L.halfL - 0.055 * S],
    [-L.halfW * 0.52, L.footH + 0.09 * S, -L.halfL - 0.065 * S],
    [-L.halfW * 0.44, L.footH + 0.05 * S, -L.halfL - 0.025 * S]
  ], 0.011 * S, 14, 8);
  animGroup.add(makeMesh('rear_power_cord', cordGeo, matIron));
  cordGeo.dispose();

  // Banked Target Board Assembly (tilted +X so +Y face aims up and toward +Z player)
  const targetDeckGroup = makeGroup('target_deck_group');
  targetDeckGroup.position.set(0, L.targetDeckCenterY, L.targetDeckCenterZ);
  targetDeckGroup.rotation.x = L.targetTilt;
  animGroup.add(targetDeckGroup);

  const boardGeo = makeRoundedBox(L.innerW - 0.012 * S, 0.044 * S, L.targetDeckLen, 0.012 * S, 2, L.smooth);
  const boardMesh = markNamedPart(makeMesh('target_board', boardGeo, matLane));
  targetDeckGroup.add(boardMesh);
  boardGeo.dispose();

  const boardTopY = 0.022 * S;
  // Concentric scoring rings (10, 20, 30, 40, 50 pt)
  const ringSpecs = [
    { name: 'ring_10', r: 0.255 * S, tube: 0.018 * S, z: 0.055 * S, mat: matTrim, holeR: 0 },
    { name: 'ring_20', r: 0.195 * S, tube: 0.017 * S, z: 0.015 * S, mat: matRingAlt, holeR: 0 },
    { name: 'ring_30', r: 0.140 * S, tube: 0.016 * S, z: -0.025 * S, mat: matTrim, holeR: 0 },
    { name: 'ring_40', r: 0.090 * S, tube: 0.015 * S, z: -0.065 * S, mat: matRingAlt, holeR: 0.072 * S },
    { name: 'ring_50', r: 0.048 * S, tube: 0.014 * S, z: -0.105 * S, mat: matGlow, holeR: 0.036 * S }
  ];
  for (const [idx, rs] of ringSpecs.entries()) {
    const rGeo = new THREE.TorusGeometry(rs.r, rs.tube, 10, 24);
    const rMesh = makeMesh(`target_${rs.name}`, rGeo, rs.mat);
    rMesh.rotation.x = Math.PI * 0.5;
    rMesh.position.set(0, boardTopY + rs.tube * 0.65 + idx * 0.002 * S, rs.z);
    targetDeckGroup.add(rMesh);
    rGeo.dispose();

    if (rs.holeR > 0) {
      const hGeo = new THREE.CylinderGeometry(rs.holeR, rs.holeR, 0.008 * S, 16);
      const hMesh = makeMesh(`target_hole_${rs.name}`, hGeo, matPocket, false);
      hMesh.position.set(0, boardTopY + 0.004 * S + idx * 0.002 * S, rs.z);
      targetDeckGroup.add(hMesh);
      hGeo.dispose();
    }
  }

  // Twin 100-pt bonus corner pockets at upper left & upper right
  const rPocket100 = 0.044 * S;
  const pocketRingGeo = new THREE.TorusGeometry(rPocket100, 0.013 * S, 10, 18);
  const pocketDiskGeo = new THREE.CylinderGeometry(rPocket100 * 0.78, rPocket100 * 0.78, 0.008 * S, 16);
  for (const sx of [-1, 1]) {
    const px = sx * (L.innerW * 0.34);
    const pz = -L.targetDeckLen * 0.34;
    const pr = makeMesh(`target_100_ring_${sx > 0 ? 'l' : 'r'}`, pocketRingGeo, matBulb, false);
    pr.rotation.x = Math.PI * 0.5;
    pr.position.set(px, boardTopY + 0.012 * S, pz);
    targetDeckGroup.add(pr);

    const pd = makeMesh(`target_100_hole_${sx > 0 ? 'l' : 'r'}`, pocketDiskGeo, matPocket, false);
    pd.position.set(px, boardTopY + 0.005 * S, pz);
    targetDeckGroup.add(pd);
  }
  pocketRingGeo.dispose();
  pocketDiskGeo.dispose();

  // 5. Target Enclosure Stanchions, Side Glass Panels & Overhead Scoreboard Marquee
  const hoodWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.targetTowerTopY - (L.footH + L.targetBaseH) + 0.06 * S, 0.058 * S, 0.010 * S, 1, 2.6));
  const glassSideH = L.targetTowerTopY - (L.footH + L.targetBaseH) - 0.04 * S;
  const glassSideD = L.targetD - 0.14 * S;
  const glassSideGeo = makeRoundedBox(0.014 * S, glassSideH, glassSideD, 0.004 * S, 1, 2.2);

  for (const sx of [-1, 1]) {
    const postX = sx * (L.halfW - 0.022 * S);
    const frontPost = makeMesh(`cage_post_front_${sx > 0 ? 'l' : 'r'}`, hoodWallGeo, matIron);
    frontPost.position.set(postX, (L.footH + L.targetBaseH + L.targetTowerTopY) * 0.5, L.targetFrontZ + 0.028 * S);
    animGroup.add(frontPost);

    const rearPost = makeMesh(`cage_post_rear_${sx > 0 ? 'l' : 'r'}`, hoodWallGeo, matIron);
    rearPost.position.set(postX, (L.footH + L.targetBaseH + L.targetTowerTopY) * 0.5, -L.halfL + 0.032 * S);
    animGroup.add(rearPost);

    // Top side crossbar bridging front & rear stanchions
    makeStrutBetween(`cage_top_bar_${sx > 0 ? 'l' : 'r'}`,
      [postX, L.targetTowerTopY - 0.02 * S, L.targetFrontZ + 0.028 * S],
      [postX, L.targetTowerTopY - 0.02 * S, -L.halfL + 0.032 * S],
      0.018 * S, matMetal, { embed: 0.02 * S, parent: animGroup });

    // Side protective plexiglass panel
    const sideGlass = makeMesh(`cage_glass_${sx > 0 ? 'l' : 'r'}`, glassSideGeo, matGlass, false);
    sideGlass.position.set(postX, (L.footH + L.targetBaseH + L.targetTowerTopY) * 0.5, -L.halfL + L.targetD * 0.5);
    animGroup.add(sideGlass);
  }
  hoodWallGeo.dispose();
  glassSideGeo.dispose();

  // Rear protective backplate above target cabinet up to marquee
  const backWallH = L.targetTowerTopY - (L.footH + L.targetBaseH) + 0.04 * S;
  const backWallGeo = makeRoundedBox(L.alleyW + 0.012 * S, backWallH, 0.052 * S, 0.012 * S, 1, 2.4);
  const backWall = makeMesh('target_back_wall', backWallGeo, matDarkWood);
  backWall.position.set(0, L.footH + L.targetBaseH + backWallH * 0.5 - 0.02 * S, -L.halfL + 0.026 * S);
  animGroup.add(backWall);
  backWallGeo.dispose();

  // Front top crossbar over target entrance
  makeStrutBetween('cage_front_header',
    [-L.halfW + 0.02 * S, L.targetTowerTopY - 0.02 * S, L.targetFrontZ + 0.028 * S],
    [L.halfW - 0.02 * S, L.targetTowerTopY - 0.02 * S, L.targetFrontZ + 0.028 * S],
    0.020 * S, matMetal, { embed: 0.02 * S, parent: animGroup });

  // Overhead Scoreboard Marquee Box
  const marqueeGeo = makeRecessedPanel(L.alleyW + 0.04 * S, L.marqueeH, L.marqueeD, 0.055 * S, 0.045 * S, 0.016 * S, { upAxis: '+z' });
  const marqueeMesh = markNamedPart(makeMesh('scoreboard_marquee', marqueeGeo, matCabinet));
  marqueeMesh.position.set(0, L.marqueeCenterY, L.marqueeCenterZ);
  animGroup.add(marqueeMesh);
  marqueeGeo.dispose();

  // Scoreboard recessed backing slab + high-res LED display decal
  const screenBackGeo = makeRoundedBox(L.alleyW - 0.08 * S, L.marqueeH - 0.11 * S, 0.024 * S, 0.006 * S, 1, 2.2);
  const screenBack = makeMesh('scoreboard_screen_back', screenBackGeo, matIron);
  screenBack.position.set(0, L.marqueeCenterY, L.marqueeCenterZ + L.marqueeD * 0.5 - 0.042 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('scoreboard_led_decal', screenBack, matScoreDecal, [L.alleyW - 0.10 * S, L.marqueeH - 0.13 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Protective glass cover over scoreboard
  const scoreGlassGeo = makeRoundedBox(L.alleyW - 0.085 * S, L.marqueeH - 0.115 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  const scoreGlass = makeMesh('scoreboard_glass', scoreGlassGeo, matGlass, false);
  scoreGlass.position.set(0, L.marqueeCenterY, L.marqueeCenterZ + L.marqueeD * 0.5 - 0.014 * S);
  animGroup.add(scoreGlass);
  scoreGlassGeo.dispose();

  // Optional Carnival Crown Marquee Topper (structure knob adds/removes meshes)
  if (L.hasCrownMarquee) {
    const crownPts = [
      [-L.halfW * 0.86, 0],
      [L.halfW * 0.86, 0],
      [L.halfW * 0.72, 0.14 * S],
      [L.halfW * 0.36, 0.22 * S],
      [0, 0.25 * S],
      [-L.halfW * 0.36, 0.22 * S],
      [-L.halfW * 0.72, 0.14 * S]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.068 * S, 0.012 * S, {
      axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
    }));
    const crownMesh = markNamedPart(makeMesh('marquee_crown_arch', crownGeo, matTrim));
    crownMesh.position.set(0, L.marqueeTopY - 0.012 * S, L.marqueeCenterZ + 0.06 * S);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(L.rBulb, 10, 8);
    const bulbSocketGeo = new THREE.CylinderGeometry(L.rBulb * 0.72, L.rBulb * 0.85, 0.016 * S, 8);
    for (let bi = 0; bi < 7; bi++) {
      const t = (bi / 6) * 2 - 1;
      const bx = t * L.halfW * 0.70;
      const by = L.marqueeTopY + (1 - t * t) * 0.16 * S + 0.042 * S;
      const bz = L.marqueeCenterZ + 0.102 * S;
      const bSock = makeMesh(`crown_bulb_socket_${bi + 1}`, bulbSocketGeo, matMetal);
      bSock.rotation.x = Math.PI * 0.5;
      bSock.position.set(bx, by, bz - 0.010 * S);
      animGroup.add(bSock);

      const bulb = makeMesh(`crown_bulb_${bi + 1}`, bulbGeo, matBulb, false);
      bulb.position.set(bx, by, bz + 0.004 * S);
      animGroup.add(bulb);
    }
    bulbGeo.dispose();
    bulbSocketGeo.dispose();

    // Corner brass finials
    const finialGeo = new THREE.SphereGeometry(0.030 * S, 10, 8);
    for (const sx of [-1, 1]) {
      const finial = makeMesh(`marquee_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matMetal);
      finial.position.set(sx * (L.halfW - 0.02 * S), L.marqueeTopY + 0.024 * S, L.marqueeCenterZ + 0.06 * S);
      animGroup.add(finial);
    }
    finialGeo.dispose();
  }

  // 6. Ball-Return Trough (Right side +X) & Skeeballs
  const troughX = L.halfW + 0.052 * S;
  const troughStartZ = L.targetFrontZ + 0.04 * S;
  const troughEndZ = L.halfL - 0.12 * S;
  const troughStartY = L.laneY + 0.08 * S;
  const troughEndY = L.laneY - 0.02 * S;

  // Twin parallel chrome guide rails for returning skeeballs
  makeStrutBetween('ball_return_rail_inner',
    [troughX - 0.024 * S, troughStartY, troughStartZ],
    [troughX - 0.024 * S, troughEndY, troughEndZ],
    0.010 * S, matMetal, { embed: 0.018 * S, parent: animGroup });
  makeStrutBetween('ball_return_rail_outer',
    [troughX + 0.028 * S, troughStartY, troughStartZ],
    [troughX + 0.028 * S, troughEndY, troughEndZ],
    0.010 * S, matMetal, { embed: 0.018 * S, parent: animGroup });

  // Support brackets attaching ball-return rail to right side wall
  for (const [bi, frac] of [0.15, 0.55, 0.92].entries()) {
    const bz = troughStartZ + (troughEndZ - troughStartZ) * frac;
    const by = troughStartY + (troughEndY - troughStartY) * frac;
    makeStrutBetween(`ball_return_bracket_${bi + 1}`,
      [L.halfW - 0.015 * S, by - 0.022 * S, bz],
      [troughX + 0.032 * S, by - 0.008 * S, bz],
      0.011 * S, matIron, { embed: 0.012 * S, parent: animGroup });
  }

  // Front ball-return catcher cup
  const cupGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.11 * S, 0.016 * S, 2, L.smooth));
  const ballCup = markNamedPart(makeMesh('ball_return_cup', cupGeo, matDarkWood));
  ballCup.position.set(troughX, troughEndY - 0.015 * S, troughEndZ + 0.045 * S);
  animGroup.add(ballCup);
  cupGeo.dispose();

  // Skeeballs resting cleanly in return trough + 1 hero ball on rolling lane
  const ballGeo = new THREE.SphereGeometry(L.rBall, 14, 10);
  const ballSpacing = L.rBall * 2 + 0.010 * S;
  for (let i = 0; i < 4; i++) {
    const bz = troughEndZ - 0.02 * S - i * ballSpacing;
    const t = (bz - troughStartZ) / (troughEndZ - troughStartZ);
    const by = troughStartY + (troughEndY - troughStartY) * t + L.rBall * 0.72;
    const bMesh = makeMesh(`skeeball_trough_${i + 1}`, ballGeo, matBall);
    bMesh.position.set(troughX + 0.002 * S, by, bz);
    animGroup.add(bMesh);
  }
  const laneBall = markNamedPart(makeMesh('skeeball_hero', ballGeo, matBall));
  laneBall.position.set(-0.04 * S, L.laneY + 0.042 * S + L.rBall, L.laneCenterZ + L.laneLen * 0.24);
  animGroup.add(laneBall);
  ballGeo.dispose();

  // 7. Front Console Hardware: Coin Acceptor, Ticket Dispenser & Rivets
  const coinBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const coinBox = makeMesh('coin_acceptor_bezel', coinBoxGeo, matIron);
  coinBox.position.set(-L.halfW * 0.56, L.footH + L.chassisH * 0.68, L.halfL - 0.010 * S);
  animGroup.add(coinBox);
  coinBoxGeo.dispose();

  const coinGlowGeo = makeRoundedBox(0.048 * S, 0.032 * S, 0.016 * S, 0.005 * S, 1, 2.2);
  const coinGlow = makeMesh('coin_return_light', coinGlowGeo, matGlow, false);
  coinGlow.position.set(-L.halfW * 0.56, L.footH + L.chassisH * 0.72, L.halfL + 0.008 * S);
  animGroup.add(coinGlow);
  coinGlowGeo.dispose();

  // Ticket dispenser chute + protruding carnival ticket strip
  const ticketChuteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.052 * S, 0.028 * S, 0.006 * S, 1, 2.4));
  const ticketChute = makeMesh('ticket_dispenser_bezel', ticketChuteGeo, matMetal);
  ticketChute.position.set(-L.halfW * 0.56, L.footH + L.chassisH * 0.44, L.halfL - 0.010 * S);
  animGroup.add(ticketChute);
  ticketChuteGeo.dispose();

  const ticketGeo = makeRoundedBox(0.056 * S, 0.010 * S, 0.068 * S, 0.002 * S, 1, 2.0);
  const ticket = makeMesh('carnival_ticket_strip', ticketGeo, matTrim);
  ticket.position.set(-L.halfW * 0.56, L.footH + L.chassisH * 0.43, L.halfL + 0.028 * S);
  ticket.rotation.x = 0.28 + (rand() - 0.5) * 0.05;
  animGroup.add(ticket);
  ticketGeo.dispose();

  // Corner brass rivets on front apron
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [0.16, 0.84]) {
      const riv = makeMesh(`front_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0.5 ? 't' : 'b'}`, rivetGeo, matMetal);
      riv.position.set(sx * (L.halfW - 0.042 * S), L.footH + L.chassisH * sy, L.halfL + 0.005 * S);
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  // 8. Articulated Joints (`hinge_mechanism`): Pull Lever + Sliding Coin Drawer
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.halfW * 0.56, L.footH + L.chassisH * 0.66, L.halfL - 0.012 * S], {
    role: 'ball_release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.72, 0, 0] });

  // Lever housing plate (static on animGroup)
  const leverPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.028 * S, 0.008 * S, 1, 2.6));
  const leverPlate = makeMesh('lever_housing_plate', leverPlateGeo, matIron);
  leverPlate.position.set(L.halfW * 0.56, L.footH + L.chassisH * 0.66, L.halfL - 0.012 * S);
  animGroup.add(leverPlate);
  leverPlateGeo.dispose();

  // Lever shaft & chunky knob (inside leverOffset)
  makeStrutBetween('lever_arm', [0, 0, 0], [0, 0.065 * S, 0.115 * S], 0.011 * S, matMetal, { embed: 0.010 * S, parent: leverOffset });
  const knobGeo = new THREE.SphereGeometry(L.rKnob, 12, 10);
  const knobMesh = markNamedPart(makeMesh('lever_knob', knobGeo, matGlow));
  knobMesh.position.set(0, 0.068 * S, 0.122 * S);
  leverOffset.add(knobMesh);
  knobGeo.dispose();

  // Sliding Coin-Collection Drawer (inside recessed front chassis cavity)
  const drawerW = L.alleyW * 0.44;
  const drawerH = 0.18 * S;
  const drawerD = 0.22 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_coin_pivot', animGroup, [0, L.footH + 0.18 * S, L.halfL - drawerD * 0.5 - 0.02 * S], {
    role: 'coin_drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, 0.20 * S] },
    slideAxis: [0, 0, 1],
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * 0.18 * S] });

  const drawerBoxGeo = makeRecessedPanel(drawerW, drawerH, drawerD, 0.024 * S, drawerH * 0.72, 0.008 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('coin_drawer_box', drawerBoxGeo, matDarkWood));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.020 * S, drawerH + 0.016 * S, 0.024 * S, 0.008 * S, 1, 2.6));
  const drawerFace = makeMesh('coin_drawer_face', drawerFaceGeo, matCabinet);
  drawerFace.position.set(0, 0, drawerD * 0.5 + 0.006 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  makeStrutBetween('coin_drawer_handle',
    [-0.055 * S, 0, drawerD * 0.5 + 0.032 * S],
    [0.055 * S, 0, drawerD * 0.5 + 0.032 * S],
    0.010 * S, matMetal, { embed: 0.006 * S, parent: drawerOffset });
  for (const sx of [-1, 1]) {
    makeStrutBetween(`coin_drawer_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.050 * S, 0, drawerD * 0.5 + 0.012 * S],
      [sx * 0.050 * S, 0, drawerD * 0.5 + 0.032 * S],
      0.008 * S, matMetal, { embed: 0.006 * S, parent: drawerOffset });
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOffset, [0, 0.015 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [troughX, troughEndY + L.rBall * 1.1, troughEndZ + 0.045 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.marqueeTopY + (L.hasCrownMarquee ? 0.25 * S : 0.01 * S), L.marqueeCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([chassisMesh, laneSlab], {
    name: 'col_alley_lane',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([targetCabinet, marqueeMesh], {
    name: 'col_target_tower',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOffset, {
    name: 'col_coin_drawer',
    type: 'box',
    parentNode: drawerOffset,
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