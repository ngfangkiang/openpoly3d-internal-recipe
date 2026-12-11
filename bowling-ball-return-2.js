// Asset: bowling_ball_return | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'bowling_ball_return',
  name: 'Retro Bowling Ball Return',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['bowling', 'arcade', 'minigame', 'retro', 'sports', 'alley', 'ball_return'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside rear lift-hood cavity for service tools or power core pickups',
    top_stack: 'Top of streamlined hood behind hand dryer for chalk bags or small trophies',
    slot_1: 'Primary upper rail rest slot for interactive bowling ball pickup',
    slot_2: 'Secondary upper rail rest slot for interactive bowling ball pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_teal',
      options: ['retro_teal', 'classic_cherry', 'cosmic_neon']
    },
    rackLength: {
      type: 'number',
      group: 'proportion',
      default: 1.75,
      min: 1.45,
      max: 2.10,
      step: 0.05
    },
    hasLowerRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasScoreConsole: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Retro Teal Alley Return',
      values: { colorway: 'retro_teal', rackLength: 1.75, hasLowerRack: true, hasScoreConsole: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cherry Return',
      values: { colorway: 'classic_cherry', rackLength: 1.45, hasLowerRack: false, hasScoreConsole: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Service-Open Return',
      values: { colorway: 'classic_cherry', rackLength: 2.10, hasLowerRack: true, hasScoreConsole: true, openAmount: 0.6, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Cosmic Glow Bowling Return',
      values: { colorway: 'cosmic_neon', rackLength: 1.85, hasLowerRack: true, hasScoreConsole: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Single-Tier Open Maintenance',
      values: { colorway: 'retro_teal', rackLength: 1.65, hasLowerRack: false, hasScoreConsole: true, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bowling_pin_set',
    'bowling_lane_bench',
    'arcade_shoe_rental_rack',
    'retro_overhead_scoreboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_teal', 'classic_cherry', 'cosmic_neon'], 'retro_teal');
  const rackLength = clamp(options.rackLength, 1.45, 2.10, 1.75);
  const hasLowerRack = options.hasLowerRack !== undefined ? Boolean(options.hasLowerRack) : true;
  const hasScoreConsole = options.hasScoreConsole !== undefined ? Boolean(options.hasScoreConsole) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, rackLength, hasLowerRack, hasScoreConsole, openAmount, nightMode, scale: scaleVal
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
    retro_teal: {
      body: '#2C8C8C',
      trim: '#F5EDE0',
      chrome: '#C8D2DC',
      darkMetal: '#39414B',
      rubber: '#262B33',
      neon: '#00E5FF',
      ballA: '#D63848',
      ballB: '#2868D6',
      ballC: '#E8A828'
    },
    classic_cherry: {
      body: '#C63442',
      trim: '#FFF5E4',
      chrome: '#CDD6DF',
      darkMetal: '#3B3D44',
      rubber: '#25282F',
      neon: '#FF9E2C',
      ballA: '#2466C8',
      ballB: '#2D9E62',
      ballC: '#E6A82E'
    },
    cosmic_neon: {
      body: '#2B3263',
      trim: '#DDE6F2',
      chrome: '#BFCAD6',
      darkMetal: '#272C3A',
      rubber: '#1E222B',
      neon: '#FF3B9A',
      ballA: '#00C8E8',
      ballB: '#A838E8',
      ballC: '#32D874'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_teal;

  const S = scaleVal;
  const totalLen = rackLength * S;
  const hoodW = 0.54 * S;
  const hoodD = 0.56 * S;
  const plinthH = 0.046 * S;
  const baseH = 0.42 * S;
  const lidH = 0.13 * S;
  const archH = 0.15 * S;
  const lidHingeY = plinthH + baseH;
  const hoodRearZ = -totalLen * 0.5;
  const hoodCenterZ = hoodRearZ + hoodD * 0.5;
  const hoodFrontZ = hoodRearZ + hoodD;
  const rackFrontZ = totalLen * 0.5;
  const rackSpan = rackFrontZ - hoodFrontZ;

  const railY = plinthH + baseH - 0.03 * S;
  const lowerRailY = 0.145 * S;
  const railSpreadX = 0.072 * S;
  const rRail = 0.017 * S;
  const rBall = 0.106 * S;
  const rLiftWheel = 0.135 * S;
  const rFingerHole = 0.011 * S;
  const ballSeatDy = Math.sqrt(Math.max(0.0001, (rBall + rRail) * (rBall + rRail) - railSpreadX * railSpreadX));
  const ballCenterY = railY + ballSeatDy - 0.002 * S;
  const lowerBallCenterY = lowerRailY + ballSeatDy - 0.002 * S;
  const frontPedZ = rackFrontZ - 0.085 * S;
  const midStanchionZ = hoodFrontZ + rackSpan * 0.46;
  const upperBallCount = clampInt(Math.floor((rackSpan - 0.22 * S) / (rBall * 2.26)), 2, 4, 3);
  const lowerBallCount = hasLowerRack ? clampInt(Math.floor((rackSpan - 0.34 * S) / (rBall * 2.42)), 2, 3, 2) : 0;

  const L = strictLayout({
    S, totalLen, hoodW, hoodD, plinthH, baseH, lidH, archH,
    lidHingeY, hoodRearZ, hoodCenterZ, hoodFrontZ, rackFrontZ, rackSpan,
    railY, lowerRailY, railSpreadX, rRail, rBall, rLiftWheel, rFingerHole,
    ballCenterY, lowerBallCenterY, frontPedZ, midStanchionZ,
    upperBallCount, lowerBallCount, hasLowerRack, hasScoreConsole
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const matBody = makeMat('mat_return_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.06,
    clearcoat: 0.42, clearcoatRoughness: 0.18
  });
  const matTrim = makeMat('mat_return_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.04
  });
  const matChrome = makeMat('mat_return_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_return_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_return_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matNeon = makeMat('mat_return_neon', 'emissive_core', {
    color: pal.neon, roughness: 0.18, metalness: 0.10,
    emissive: pal.neon, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.neon, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.neon, nightEmissiveIntensity: 1.45
  });
  const matGlass = makeMat('mat_return_glass', 'glass_clear', {
    color: '#9ADAF6', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false
  });
  const matBallA = makeMat('mat_ball_a', 'cloth_accent', {
    color: pal.ballA, roughness: 0.12, metalness: 0.08, clearcoat: 0.85, clearcoatRoughness: 0.08
  });
  const matBallB = makeMat('mat_ball_b', 'cloth_accent', {
    color: pal.ballB, roughness: 0.12, metalness: 0.08, clearcoat: 0.85, clearcoatRoughness: 0.08
  });
  const matBallC = makeMat('mat_ball_c', 'cloth_accent', {
    color: pal.ballC, roughness: 0.12, metalness: 0.08, clearcoat: 0.85, clearcoatRoughness: 0.08
  });
  const ballMats = [matBallA, matBallB, matBallC];

  const matScoreDecal = makeCanvasDecal('mat_score_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1524';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#152540';
    ctx2d.fillRect(20, 22, w - 40, 44);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('LANE 07', 32, 54, 160);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('STRIKE!', w - 32, 54, 160);
    ctx2d.strokeStyle = '#33527A';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      const bx = 24 + i * 116;
      ctx2d.strokeRect(bx, 82, 106, 78);
      ctx2d.fillStyle = '#EAF4FF';
      ctx2d.font = 'bold 32px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(i === 2 ? '9/' : 'X', bx + 53, 134, 92);
    }
    ctx2d.fillStyle = '#FFE066';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SCORE  218', w * 0.5, 222, w - 64);
  }, {
    width: 512, height: 256, roughness: 0.24, metalness: 0.08,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.05 : 0.28,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.05
  });

  const matBadgeDecal = makeCanvasDecal('mat_lane_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F5EDE0';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BOWL 07', w * 0.5, h * 0.62, w - 40);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.14 });

  const matRearPlateDecal = makeCanvasDecal('mat_rear_service_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#EAB308';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5C438';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AUTO BALL LIFT', w * 0.5, 52, w - 40);
    ctx2d.fillStyle = '#D8E2EC';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SERVICE ACCESS', w * 0.5, 92, w - 40);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_teal;
    if (matByName.mat_return_body) matByName.mat_return_body.color.set(p.body);
    if (matByName.mat_return_trim) matByName.mat_return_trim.color.set(p.trim);
    if (matByName.mat_return_chrome) matByName.mat_return_chrome.color.set(p.chrome);
    if (matByName.mat_return_dark_metal) matByName.mat_return_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_return_rubber) matByName.mat_return_rubber.color.set(p.rubber);
    if (matByName.mat_ball_a) matByName.mat_ball_a.color.set(p.ballA);
    if (matByName.mat_ball_b) matByName.mat_ball_b.color.set(p.ballB);
    if (matByName.mat_ball_c) matByName.mat_ball_c.color.set(p.ballC);
    if (matByName.mat_return_neon) {
      matByName.mat_return_neon.color.set(p.neon);
      setDayEmissive(matByName.mat_return_neon, p.neon, 0.22);
      setNightEmissive(matByName.mat_return_neon, p.neon, 1.45);
    }
    if (matByName.mat_score_screen_decal) {
      setDayEmissive(matByName.mat_score_screen_decal, '#FFFFFF', 0.28);
      setNightEmissive(matByName.mat_score_screen_decal, '#FFFFFF', 1.05);
    }
  });

  // 1. Rear Hood Floor Plinth & Hollow Pedestal Base
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.05 * S, L.plinthH, L.hoodD + 0.05 * S, 0.014 * S, 2, smoothVal));
  const plinthMesh = markNamedPart(makeMesh('hood_floor_plinth', plinthGeo, matRubber));
  plinthMesh.position.set(0, L.plinthH * 0.5, L.hoodCenterZ);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const baseGeo = makeRecessedPanel(L.hoodW, L.baseH, L.hoodD, 0.048 * S, L.baseH * 0.78, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('hood_base_housing', baseGeo, matBody));
  baseMesh.position.set(0, L.plinthH + L.baseH * 0.5, L.hoodCenterZ);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.056 * S, L.hoodD - 0.06 * S, 0.008 * S, 2, smoothVal));
  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = idx === 0 ? 'r' : 'l';
    const sideTrim = makeMesh(`hood_side_stripe_${tag}`, sideTrimGeo, matTrim);
    sideTrim.position.set(sx * (L.hoodW * 0.5 + 0.006 * S), L.plinthH + L.baseH * 0.62, L.hoodCenterZ);
    animGroup.add(sideTrim);

    const sideNeon = makeMesh(`hood_side_neon_${tag}`, makeRoundedBox(0.010 * S, 0.016 * S, L.hoodD - 0.14 * S, 0.004 * S, 1, 2.4), matNeon, false);
    sideNeon.position.set(sx * (L.hoodW * 0.5 + 0.015 * S), L.plinthH + L.baseH * 0.62, L.hoodCenterZ);
    animGroup.add(sideNeon);
  }
  sideTrimGeo.dispose();

  mountSurfaceDecal('hood_rear_service_plate', baseMesh, matRearPlateDecal, [0.28 * S, 0.14 * S], {
    face: '-z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Front ball exit arch bezel on hood base
  const exitArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.175 * S, 0],
      [-0.175 * S, 0.16 * S],
      [-0.125 * S, 0.25 * S],
      [0, 0.285 * S],
      [0.125 * S, 0.25 * S],
      [0.175 * S, 0.16 * S],
      [0.175 * S, 0],
      [0.125 * S, 0],
      [0.125 * S, 0.14 * S],
      [0.085 * S, 0.205 * S],
      [0, 0.228 * S],
      [-0.085 * S, 0.205 * S],
      [-0.125 * S, 0.14 * S],
      [-0.125 * S, 0]
    ],
    0.044 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const exitArch = markNamedPart(makeMesh('hood_ball_exit_arch', exitArchGeo, matChrome));
  exitArch.position.set(0, L.plinthH + L.baseH * 0.36, L.hoodFrontZ + 0.008 * S);
  animGroup.add(exitArch);
  exitArchGeo.dispose();

  const exitTunnelMesh = makeMesh('hood_exit_tunnel_mouth', makeRoundedBox(0.24 * S, 0.19 * S, 0.04 * S, 0.016 * S, 2, 2.4), matRubber);
  exitTunnelMesh.position.set(0, L.plinthH + L.baseH * 0.56, L.hoodFrontZ - 0.004 * S);
  animGroup.add(exitTunnelMesh);

  // 2. Internal Ball-Lift Wheel & Chute Assembly (visible inside hollow base)
  const liftWheelPivot = markNamedPart(mountPivotAtLocal('lift_wheel_pivot', animGroup, [0, L.plinthH + L.baseH * 0.56, L.hoodCenterZ - 0.04 * S], {
    role: 'rotary_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'x' }
  }));

  const wheelTireGeo = makeLatheProfile([
    [0, -0.048 * S],
    [L.rLiftWheel * 0.72, -0.048 * S],
    [L.rLiftWheel, -0.036 * S],
    [L.rLiftWheel, 0.036 * S],
    [L.rLiftWheel * 0.72, 0.048 * S],
    [0, 0.048 * S]
  ], 20);
  const liftWheelMesh = markNamedPart(makeMesh('internal_lift_wheel', wheelTireGeo, matRubber));
  liftWheelMesh.rotation.z = Math.PI * 0.5;
  liftWheelPivot.add(liftWheelMesh);
  wheelTireGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -0.058 * S],
    [L.rLiftWheel * 0.44, -0.058 * S],
    [L.rLiftWheel * 0.44, 0.058 * S],
    [0, 0.058 * S]
  ], 14);
  const liftHub = makeMesh('internal_lift_hub', hubGeo, matChrome);
  liftHub.rotation.z = Math.PI * 0.5;
  liftWheelPivot.add(liftHub);
  hubGeo.dispose();

  makeStrutBetween('internal_lift_axle',
    [-L.hoodW * 0.44, L.plinthH + L.baseH * 0.56, L.hoodCenterZ - 0.04 * S],
    [L.hoodW * 0.44, L.plinthH + L.baseH * 0.56, L.hoodCenterZ - 0.04 * S],
    0.016 * S, matDarkMetal, { parent: animGroup, embed: 0.02 * S }
  );

  const chuteRamp = makeMesh('internal_ball_chute', makeRoundedBox(0.24 * S, 0.024 * S, 0.24 * S, 0.006 * S, 1, 2.4), matDarkMetal);
  chuteRamp.position.set(0, L.plinthH + L.baseH * 0.68, L.hoodCenterZ + 0.11 * S);
  chuteRamp.rotation.x = 0.24;
  animGroup.add(chuteRamp);

  // 3. Hinged Retro Streamlined Service Hood (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.hoodRearZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.22, 0, 0] });

  const hoodDomeGeo = makeVaultedChestBox(L.hoodW, L.hoodW * 0.94, L.lidH, L.hoodD, L.hoodD * 0.94, L.archH, {
    hollow: true, wallThickness: 0.032 * S
  });
  const hoodDomeMesh = markNamedPart(makeMesh('hood_service_dome', hoodDomeGeo, matBody));
  hoodDomeMesh.position.set(0, L.lidH * 0.5, L.hoodD * 0.5);
  lidOffset.add(hoodDomeMesh);
  hoodDomeGeo.dispose();

  // Rear chrome hinges
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.040 * S, 0.028 * S, 0.008 * S, 1, 2.6));
  for (const [hi, hx] of [-L.hoodW * 0.28, L.hoodW * 0.28].entries()) {
    const hinge = makeMesh(`hood_rear_hinge_${hi + 1}`, hingeGeo, matChrome);
    hinge.position.set(hx, L.lidHingeY, L.hoodRearZ - 0.008 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // Iconic retro chrome dorsal fin + hand dryer vent on top of hood
  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.22 * S, 0],
      [-0.18 * S, 0.078 * S],
      [0.06 * S, 0.068 * S],
      [0.21 * S, 0.022 * S],
      [0.22 * S, 0]
    ],
    0.032 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const dorsalFin = markNamedPart(makeMesh('hood_dorsal_fin', finGeo, matChrome));
  dorsalFin.position.set(0, L.lidH + L.archH - 0.022 * S, L.hoodD * 0.48);
  lidOffset.add(dorsalFin);
  finGeo.dispose();

  // Hand dryer nozzle & illuminated ring at front top of hood
  const dryerHousingGeo = makeRecessedPanel(0.15 * S, 0.058 * S, 0.14 * S, 0.022 * S, 0.032 * S, 0.008 * S, { upAxis: '+y' });
  const dryerHousing = markNamedPart(makeMesh('hood_hand_dryer_vent', dryerHousingGeo, matDarkMetal));
  dryerHousing.position.set(0, L.lidH + L.archH - 0.018 * S, L.hoodD * 0.72);
  dryerHousing.rotation.x = 0.28;
  lidOffset.add(dryerHousing);
  dryerHousingGeo.dispose();

  const dryerRingGeo = new THREE.TorusGeometry(0.052 * S, 0.008 * S, 8, 20);
  const dryerRing = makeMesh('hood_dryer_glow_ring', dryerRingGeo, matNeon, false);
  dryerRing.rotation.x = Math.PI * 0.5 + 0.28;
  dryerRing.position.set(0, L.lidH + L.archH + 0.012 * S, L.hoodD * 0.72);
  lidOffset.add(dryerRing);
  dryerRingGeo.dispose();

  // Front chrome service handle on hood nose
  const hoodLatch = makeMesh('hood_front_handle', makeRoundedBox(0.14 * S, 0.026 * S, 0.028 * S, 0.008 * S, 1, 2.5), matChrome);
  hoodLatch.position.set(0, 0.048 * S, L.hoodD + 0.010 * S);
  lidOffset.add(hoodLatch);

  mountSurfaceDecal('hood_lane_badge_l', hoodDomeMesh, matBadgeDecal, [0.22 * S, 0.095 * S], {
    face: '+x',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });
  mountSurfaceDecal('hood_lane_badge_r', hoodDomeMesh, matBadgeDecal, [0.22 * S, 0.095 * S], {
    face: '-x',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  // 4. Twin Parallel Chrome Ball Return Rails & Under-Rail Spine
  for (const [ri, sx] of [-1, 1].entries()) {
    const tag = ri === 0 ? 'r' : 'l';
    const xRail = sx * L.railSpreadX;
    const upperRailGeo = makeTaperedTube([
      [xRail, L.railY - 0.018 * S, L.hoodFrontZ - 0.06 * S],
      [xRail, L.railY, L.hoodFrontZ + 0.08 * S],
      [xRail, L.railY, L.frontPedZ - 0.04 * S],
      [xRail, L.railY - 0.025 * S, L.frontPedZ + 0.025 * S]
    ], L.rRail, 22, 12);
    const upperRail = markNamedPart(makeMesh(`upper_return_rail_${tag}`, upperRailGeo, matChrome));
    animGroup.add(upperRail);
    upperRailGeo.dispose();

    if (L.hasLowerRack) {
      const lowerRailGeo = makeTaperedTube([
        [xRail, L.lowerRailY, L.hoodFrontZ - 0.04 * S],
        [xRail, L.lowerRailY, L.midStanchionZ],
        [xRail, L.lowerRailY, L.frontPedZ + 0.01 * S]
      ], L.rRail * 0.92, 16, 10);
      const lowerRail = makeMesh(`lower_spare_rail_${tag}`, lowerRailGeo, matChrome);
      animGroup.add(lowerRail);
      lowerRailGeo.dispose();
    }
  }

  // Spine beam & glowing neon under-rail strip
  const spineLen = L.frontPedZ - L.hoodFrontZ + 0.08 * S;
  const spineCenterZ = (L.hoodFrontZ + L.frontPedZ) * 0.5;
  const spineBeam = markNamedPart(makeMesh('rail_support_spine', makeRoundedBox(0.11 * S, 0.052 * S, spineLen, 0.012 * S, 2, smoothVal), matDarkMetal));
  spineBeam.position.set(0, L.railY - 0.052 * S, spineCenterZ);
  animGroup.add(spineBeam);

  const underNeon = makeMesh('rail_under_neon_strip', makeRoundedBox(0.032 * S, 0.014 * S, spineLen - 0.14 * S, 0.004 * S, 1, 2.4), matNeon, false);
  underNeon.position.set(0, L.railY - 0.082 * S, spineCenterZ);
  animGroup.add(underNeon);

  // Rail cross-tie brackets
  const tieBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railSpreadX * 2 + 0.046 * S, 0.024 * S, 0.038 * S, 0.006 * S, 1, 2.5));
  for (const [ti, tz] of [L.hoodFrontZ + 0.14 * S, L.midStanchionZ, L.frontPedZ - 0.08 * S].entries()) {
    const tie = makeMesh(`rail_cross_tie_${ti + 1}`, tieBracketGeo, matDarkMetal);
    tie.position.set(0, L.railY - 0.024 * S, tz);
    animGroup.add(tie);
  }
  tieBracketGeo.dispose();

  // Mid stanchion leg & floor foot
  const midLegH = L.railY - 0.04 * S;
  const midLeg = markNamedPart(makeMesh('mid_support_stanchion', makeRoundedBox(0.086 * S, midLegH, 0.086 * S, 0.016 * S, 2, smoothVal), matDarkMetal));
  midLeg.position.set(0, midLegH * 0.5 + 0.018 * S, L.midStanchionZ);
  animGroup.add(midLeg);

  const midFoot = makeMesh('mid_stanchion_foot', makeRoundedBox(0.22 * S, 0.036 * S, 0.15 * S, 0.010 * S, 2, smoothVal), matRubber);
  midFoot.position.set(0, 0.018 * S, L.midStanchionZ);
  animGroup.add(midFoot);

  // 5. Front Curved Bumper Pedestal
  const frontPedH = L.railY + 0.065 * S;
  const frontFoot = makeMesh('front_pedestal_foot', makeRoundedBox(0.28 * S, 0.042 * S, 0.22 * S, 0.012 * S, 2, smoothVal), matRubber);
  frontFoot.position.set(0, 0.021 * S, L.frontPedZ);
  animGroup.add(frontFoot);

  const frontColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, frontPedH - 0.03 * S, 0.15 * S, 0.024 * S, 2, smoothVal, 0.90));
  const frontCol = markNamedPart(makeMesh('front_bumper_pedestal', frontColGeo, matBody));
  frontCol.position.set(0, 0.032 * S + (frontPedH - 0.03 * S) * 0.5, L.frontPedZ);
  animGroup.add(frontCol);
  frontColGeo.dispose();

  const frontTrimCap = makeMesh('front_pedestal_trim', makeRoundedBox(0.232 * S, 0.045 * S, 0.162 * S, 0.012 * S, 2, smoothVal), matTrim);
  frontTrimCap.position.set(0, frontPedH - 0.04 * S, L.frontPedZ);
  animGroup.add(frontTrimCap);

  // Chunky curved rubber end-stop bumper facing the incoming balls
  const bumperPad = markNamedPart(makeMesh('front_ball_bumper_pad', makeRoundedBox(0.19 * S, 0.12 * S, 0.042 * S, 0.014 * S, 2, 2.3), matRubber));
  bumperPad.position.set(0, L.railY + 0.055 * S, L.frontPedZ - 0.072 * S);
  animGroup.add(bumperPad);

  const frontGlowBar = makeMesh('front_pedestal_glow_bar', makeRoundedBox(0.14 * S, 0.022 * S, 0.016 * S, 0.006 * S, 1, 2.4), matNeon, false);
  frontGlowBar.position.set(0, frontPedH * 0.52, L.frontPedZ + 0.076 * S);
  animGroup.add(frontGlowBar);

  // 6. Bowling Balls Nestled Analytically on Rails
  const ballGeo = new THREE.SphereGeometry(L.rBall, 18, 14);
  const holeGeo = new THREE.CylinderGeometry(L.rFingerHole, L.rFingerHole * 0.85, 0.018 * S, 8);
  const addBowlingBall = (name, zPos, yCenter, matIdx) => {
    const bGroup = makeGroup(`${name}_grp`);
    bGroup.position.set(0, yCenter, zPos);
    bGroup.rotation.set((rand() - 0.5) * 0.35, (rand() - 0.5) * 1.4, (rand() - 0.5) * 0.25);
    const sphere = makeMesh(name, ballGeo, ballMats[matIdx % ballMats.length]);
    bGroup.add(sphere);
    const holeOffsets = [
      [-0.018 * S, L.rBall * 0.94, 0.016 * S],
      [0.018 * S, L.rBall * 0.94, 0.016 * S],
      [0, L.rBall * 0.92, -0.028 * S]
    ];
    for (const [hi, hp] of holeOffsets.entries()) {
      const hole = makeMesh(`${name}_hole_${hi + 1}`, holeGeo, matRubber, false);
      hole.position.set(hp[0], hp[1], hp[2]);
      bGroup.add(hole);
    }
    animGroup.add(bGroup);
    return bGroup;
  };

  const upperStartZ = L.hoodFrontZ + L.rBall + 0.075 * S;
  const upperEndZ = L.frontPedZ - 0.095 * S - L.rBall - 0.025 * S;
  const upperStepZ = L.upperBallCount > 1 ? (upperEndZ - upperStartZ) / (L.upperBallCount - 1) : 0;
  for (let i = 0; i < L.upperBallCount; i++) {
    const bz = L.upperBallCount > 1 ? upperStartZ + i * upperStepZ : (upperStartZ + upperEndZ) * 0.5;
    addBowlingBall(`bowling_ball_upper_${i + 1}`, bz, L.ballCenterY, i);
  }

  if (L.hasLowerRack && L.lowerBallCount > 0) {
    // Place lower spare balls cleanly in front and rear bays around midStanchionZ
    const rearBayZ = (L.hoodFrontZ + L.midStanchionZ) * 0.5;
    const frontBayZ = (L.midStanchionZ + L.frontPedZ) * 0.5;
    addBowlingBall('bowling_ball_lower_1', rearBayZ, L.lowerBallCenterY, 2);
    addBowlingBall('bowling_ball_lower_2', frontBayZ, L.lowerBallCenterY, 1);
    if (L.lowerBallCount >= 3 && (L.frontPedZ - L.midStanchionZ) > L.rBall * 4.4) {
      addBowlingBall('bowling_ball_lower_3', frontBayZ + L.rBall * 2.18, L.lowerBallCenterY, 0);
    }
  }
  ballGeo.dispose();
  holeGeo.dispose();

  // 7. Optional Front Scoring Console & Arcade Keypad
  if (L.hasScoreConsole) {
    const consoleTopY = L.railY + 0.42 * S;
    const consoleZ = L.frontPedZ + 0.09 * S;
    makeStrutBetween('score_console_neck',
      [0, frontPedH - 0.04 * S, L.frontPedZ + 0.01 * S],
      [0, consoleTopY - 0.04 * S, consoleZ - 0.02 * S],
      [0.032 * S, 0.026 * S], matChrome, { parent: animGroup, embed: 0.025 * S }
    );

    const consoleGrp = makeGroup('score_console_head');
    consoleGrp.position.set(0, consoleTopY, consoleZ);
    consoleGrp.rotation.x = -0.62;
    animGroup.add(consoleGrp);

    const consoleBodyGeo = makeRecessedPanel(0.36 * S, 0.24 * S, 0.068 * S, 0.026 * S, 0.020 * S, 0.010 * S, { upAxis: '+z' });
    const consoleBody = markNamedPart(makeMesh('score_console_housing', consoleBodyGeo, matDarkMetal));
    consoleGrp.add(consoleBody);
    consoleBodyGeo.dispose();

    mountSurfaceDecal('score_console_display', consoleBody, matScoreDecal, [0.30 * S, 0.15 * S], {
      face: '+z',
      offsetUV: [0, 0.015 * S],
      insideRecess: true,
      recessDepth: 0.020 * S,
      surfaceOffset: 0.004 * S,
      parent: consoleGrp
    });

    const screenGlass = makeMesh('score_console_glass', makeRoundedBox(0.305 * S, 0.155 * S, 0.008 * S, 0.002 * S, 1, 2.4), matGlass, false);
    screenGlass.position.set(0, 0.015 * S, 0.024 * S);
    consoleGrp.add(screenGlass);

    const btnGeo = makeRoundedBox(0.034 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.4);
    for (const [bi, bx] of [-0.096 * S, -0.032 * S, 0.032 * S, 0.096 * S].entries()) {
      const btn = makeMesh(`score_console_btn_${bi + 1}`, btnGeo, bi === 3 ? matNeon : matTrim, false);
      btn.position.set(bx, -0.088 * S, 0.036 * S);
      consoleGrp.add(btn);
    }
    btnGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.plinthH + L.baseH * 0.56, L.hoodCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.hoodD * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.ballCenterY, upperStartZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.ballCenterY, upperEndZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, baseMesh, hoodDomeMesh], {
    name: 'col_return_hood',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([spineBeam, midLeg, frontCol], {
    name: 'col_return_rack',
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