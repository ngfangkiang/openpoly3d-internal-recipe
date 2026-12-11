// Asset: bowling_ball_return_rack | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl bowling ball return rack with hollow hood, hinged lid, twin rails, optional upper tier & bowling balls.

export const meta = {
  id: 'bowling_ball_return_rack',
  name: 'Bowling Ball Return Rack',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'ball_dispenser', 'customizable_colorway'],
  sceneTags: ['bowling', 'arcade', 'minigame', 'retro', 'prop', 'sports'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside ball-lift hood bay for service tools or power cores',
    top_stack: 'Top crown of return hood for placing rosin bags, towels, or cups',
    slot_1: 'Primary front rail cradle for placing or picking up a bowling ball',
    slot_2: 'Mid rail cradle for placing or picking up a bowling ball',
    slot_3: 'Rear rail cradle near hood chute exit'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_cherry',
      options: ['retro_cherry', 'cosmic_midnight', 'classic_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackLength: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.15,
      max: 1.75,
      step: 0.10
    },
    hasUpperTier: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Retro Cherry Dual-Tier',
      values: { colorway: 'retro_cherry', accentColor: '', rackLength: 1.45, hasUpperTier: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Single-Rail',
      values: { colorway: 'classic_mint', accentColor: '', rackLength: 1.15, hasUpperTier: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Tournament Rack',
      values: { colorway: 'retro_cherry', accentColor: '#FF9E2C', rackLength: 1.75, hasUpperTier: true, openAmount: 0.5, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Cosmic Midnight Bowling',
      values: { colorway: 'cosmic_midnight', accentColor: '#00E5FF', rackLength: 1.55, hasUpperTier: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Maintenance Single-Tier',
      values: { colorway: 'classic_mint', accentColor: '#FF3B6B', rackLength: 1.65, hasUpperTier: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bowling_pin_set',
    'bowling_scoring_console',
    'bowling_ball_rack_locker',
    'retro_bowling_lane_segment'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeTaperedTube,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_cherry', 'cosmic_midnight', 'classic_mint'], 'retro_cherry');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackLength = clamp(options.rackLength, 1.15, 1.75, 1.45);
  const hasUpperTier = options.hasUpperTier !== undefined ? Boolean(options.hasUpperTier) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackLength, hasUpperTier, openAmount, nightMode, scale: scaleVal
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
    retro_cherry: {
      hood: '#C93B4B',
      stripe: '#FFF6E5',
      frame: '#3A414A',
      rubber: '#282D34',
      chrome: '#C8D2DC',
      glow: '#FF9E2C',
      ballA: '#2F6FD6',
      ballB: '#F2B83B',
      ballC: '#3B8C5A',
      ballStripe: '#FFF6E5'
    },
    cosmic_midnight: {
      hood: '#2B3552',
      stripe: '#8FD3F4',
      frame: '#232833',
      rubber: '#1E222B',
      chrome: '#B8C4D0',
      glow: '#00E5FF',
      ballA: '#FF3B6B',
      ballB: '#7B4DFF',
      ballC: '#00B8D4',
      ballStripe: '#E6F7FF'
    },
    classic_mint: {
      hood: '#4EA898',
      stripe: '#FFF6E5',
      frame: '#434C56',
      rubber: '#2C323A',
      chrome: '#D2DCE4',
      glow: '#FF3B6B',
      ballA: '#D9534F',
      ballB: '#E6A23C',
      ballC: '#3A6EA5',
      ballStripe: '#FFF6E5'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_cherry;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalL = rackLength * S;
  const zRear = -totalL * 0.5;
  const zFront = totalL * 0.5;
  const footH = 0.032 * S;
  const hoodW = 0.46 * S;
  const hoodD = 0.48 * S;
  const hoodZ = zRear + hoodD * 0.5;
  const hoodFrontZ = zRear + hoodD;
  const hoodBaseH = 0.46 * S;
  const hoodLidH = 0.11 * S;
  const hoodArchH = 0.14 * S;
  const lidHingeY = footH + hoodBaseH;
  const lidHingeZ = zRear;
  const railY = 0.54 * S;
  const rRail = 0.022 * S;
  const railHalfSpanX = 0.086 * S;
  const railStartZ = hoodFrontZ - 0.04 * S;
  const railEndZ = zFront - 0.075 * S;
  const railLen = railEndZ - railStartZ;
  const railMidZ = (railStartZ + railEndZ) * 0.5;
  const upperRailY = railY + 0.285 * S;
  const upperStartZ = hoodFrontZ + 0.10 * S;
  const upperEndZ = railEndZ - 0.02 * S;
  const rBall = 0.108 * S;
  const rBallSum = rBall + rRail;
  const dyBall = Math.sqrt(Math.max(0.001, rBallSum * rBallSum - railHalfSpanX * railHalfSpanX));
  const lowerBallY = railY + dyBall - 0.002 * S;
  const rUpperRail = rRail * 0.88;
  const rUpperSum = rBall + rUpperRail;
  const dyUpperBall = Math.sqrt(Math.max(0.001, rUpperSum * rUpperSum - railHalfSpanX * railHalfSpanX));
  const upperBallY = upperRailY + dyUpperBall - 0.002 * S;
  const pedFrontZ = railEndZ - 0.045 * S;

  const L = strictLayout({
    S, totalL, zRear, zFront, footH,
    hoodW, hoodD, hoodZ, hoodFrontZ, hoodBaseH, hoodLidH, hoodArchH,
    lidHingeY, lidHingeZ,
    railY, rRail, railHalfSpanX, railStartZ, railEndZ, railLen, railMidZ,
    upperRailY, upperStartZ, upperEndZ, rUpperRail,
    rBall, dyBall, lowerBallY, upperBallY, pedFrontZ,
    hasUpperTier, smoothness: roleProfile.smoothness || 2.35
  });

  const matHood = makeMat('mat_rack_hood', 'primary_surface', {
    color: pal.hood, roughness: 0.32, metalness: 0.06, clearcoat: 0.65, clearcoatRoughness: 0.18
  });
  const matStripe = makeMat('mat_rack_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.42, metalness: 0.04
  });
  const matFrame = makeMat('mat_rack_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.46, metalness: 0.50, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_rack_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBallA = makeMat('mat_ball_a', 'primary_surface', {
    color: pal.ballA, roughness: 0.12, metalness: 0.08, clearcoat: 0.92, clearcoatRoughness: 0.08
  });
  const matBallB = makeMat('mat_ball_b', 'cloth_accent', {
    color: pal.ballB, roughness: 0.14, metalness: 0.08, clearcoat: 0.90, clearcoatRoughness: 0.08
  });
  const matBallC = makeMat('mat_ball_c', 'organic_skin', {
    color: pal.ballC, roughness: 0.14, metalness: 0.08, clearcoat: 0.90, clearcoatRoughness: 0.08
  });
  const matBallStripe = makeMat('mat_ball_stripe', 'secondary_trim', {
    color: pal.ballStripe, roughness: 0.24, metalness: 0.04
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_cherry;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_hood) matByName.mat_rack_hood.color.set(p.hood);
    if (matByName.mat_rack_stripe) matByName.mat_rack_stripe.color.set(p.stripe);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_chrome) matByName.mat_rack_chrome.color.set(p.chrome);
    if (matByName.mat_ball_a) matByName.mat_ball_a.color.set(p.ballA);
    if (matByName.mat_ball_b) matByName.mat_ball_b.color.set(p.ballB);
    if (matByName.mat_ball_c) matByName.mat_ball_c.color.set(p.ballC);
    if (matByName.mat_ball_stripe) matByName.mat_ball_stripe.color.set(p.ballStripe);
    if (matByName.mat_rack_glow) {
      matByName.mat_rack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rack_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_rack_glow, gHex, 1.45);
    }
  });

  // 1. Rear Hood Base (Hollow Cavity) + Floor Plinth
  const hoodBaseGeo = makeRecessedPanel(
    L.hoodW, L.hoodBaseH, L.hoodD, 0.042 * S, L.hoodBaseH * 0.74, 0.016 * S, { upAxis: '+y' }
  );
  const hoodBaseMesh = markNamedPart(makeMesh('rack_hood_base', hoodBaseGeo, matHood));
  hoodBaseMesh.position.set(0, L.footH + L.hoodBaseH * 0.5, L.hoodZ);
  animGroup.add(hoodBaseMesh);
  hoodBaseGeo.dispose();

  const hoodPlinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.hoodW + 0.045 * S, L.footH, L.hoodD + 0.045 * S, 0.012 * S, 2, L.smoothness)
  );
  const hoodPlinth = markNamedPart(makeMesh('rack_hood_plinth', hoodPlinthGeo, matRubber));
  hoodPlinth.position.set(0, L.footH * 0.5, L.hoodZ);
  animGroup.add(hoodPlinth);
  hoodPlinthGeo.dispose();

  // Floor Spine Runner connecting Hood Plinth to Front Pedestal
  const runnerLen = Math.max(0.2 * S, L.pedFrontZ - L.hoodFrontZ + 0.06 * S);
  const runnerGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.22 * S, L.footH * 0.85, runnerLen, 0.010 * S, 2, L.smoothness)
  );
  const runner = makeMesh('rack_floor_runner', runnerGeo, matFrame);
  runner.position.set(0, L.footH * 0.425, (L.hoodFrontZ + L.pedFrontZ) * 0.5);
  animGroup.add(runner);
  runnerGeo.dispose();

  // Front Hood Chute Collar (Ball Exit Tunnel)
  const chuteGeo = makeRecessedPanel(0.25 * S, 0.25 * S, 0.055 * S, 0.030 * S, 0.042 * S, 0.010 * S, { face: '+z' });
  const chuteFrame = markNamedPart(makeMesh('rack_chute_collar', chuteGeo, matRubber));
  chuteFrame.position.set(0, L.footH + L.hoodBaseH * 0.68, L.hoodFrontZ + 0.012 * S);
  animGroup.add(chuteFrame);
  chuteGeo.dispose();

  // Rear Hood Service Louver Grille (Back-3/4 Detail)
  const rearGrilleGeo = makeRecessedPanel(0.26 * S, 0.22 * S, 0.026 * S, 0.024 * S, 0.018 * S, 0.008 * S, { face: '-z' });
  const rearGrille = makeMesh('rack_rear_louver_panel', rearGrilleGeo, matFrame);
  rearGrille.position.set(0, L.footH + L.hoodBaseH * 0.46, L.zRear - 0.004 * S);
  animGroup.add(rearGrille);
  rearGrilleGeo.dispose();

  const louverSlatGeo = makeRoundedBox(0.19 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`rack_rear_slat_${i + 1}`, louverSlatGeo, matChrome);
    slat.position.set(0, L.footH + L.hoodBaseH * (0.34 + i * 0.08), L.zRear - 0.010 * S);
    slat.rotation.x = 0.35;
    animGroup.add(slat);
  }
  louverSlatGeo.dispose();

  // Side Trim Moldings & Corner Rivets on Hood Base
  const sideTrimGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.018 * S, 0.048 * S, L.hoodD - 0.04 * S, 0.006 * S, 1, 2.6)
  );
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const sideTrim = makeMesh(`rack_hood_trim_${sx > 0 ? 'l' : 'r'}`, sideTrimGeo, matStripe);
    sideTrim.position.set(sx * (L.hoodW * 0.5 + 0.004 * S), L.footH + L.hoodBaseH * 0.24, L.hoodZ);
    animGroup.add(sideTrim);

    for (const sz of [-1, 1]) {
      const rvt = makeMesh(`rack_hood_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matChrome);
      rvt.position.set(sx * (L.hoodW * 0.5 + 0.009 * S), L.footH + L.hoodBaseH * 0.86, L.hoodZ + sz * (L.hoodD * 0.36));
      animGroup.add(rvt);
    }
  }
  sideTrimGeo.dispose();
  rivetGeo.dispose();

  // 2. Internal Ball-Lift Mechanism (Inside Hollow Hood Bay)
  const rLiftWheel = 0.145 * S;
  const liftWheelGeo = makeLatheProfile([
    [0, -0.036 * S], [rLiftWheel * 0.88, -0.036 * S], [rLiftWheel, -0.022 * S],
    [rLiftWheel, 0.022 * S], [rLiftWheel * 0.88, 0.036 * S], [0, 0.036 * S]
  ], 18);
  const liftWheel = markNamedPart(makeMesh('rack_internal_lift_wheel', liftWheelGeo, matRubber));
  liftWheel.rotation.z = Math.PI * 0.5;
  liftWheel.position.set(0, L.footH + 0.24 * S, L.hoodZ - 0.02 * S);
  animGroup.add(liftWheel);
  liftWheelGeo.dispose();

  const hubGeo = new THREE.CylinderGeometry(0.044 * S, 0.044 * S, 0.088 * S, 12);
  const liftHub = makeMesh('rack_lift_hub', hubGeo, matChrome);
  liftHub.rotation.z = Math.PI * 0.5;
  liftHub.position.set(0, L.footH + 0.24 * S, L.hoodZ - 0.02 * S);
  animGroup.add(liftHub);
  hubGeo.dispose();

  const motorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.14 * S, 0.014 * S, 1, 2.6));
  const motorBlock = makeMesh('rack_drive_motor', motorGeo, matFrame);
  motorBlock.position.set(0.11 * S, L.footH + 0.21 * S, L.hoodZ - 0.04 * S);
  animGroup.add(motorBlock);
  motorGeo.dispose();

  const guideRollerGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.24 * S, 10);
  const guideRoller = makeMesh('rack_guide_roller', guideRollerGeo, matChrome);
  guideRoller.rotation.z = Math.PI * 0.5;
  guideRoller.position.set(0, L.footH + 0.35 * S, L.hoodZ + 0.12 * S);
  animGroup.add(guideRoller);
  guideRollerGeo.dispose();

  const bayGlowGeo = makeRoundedBox(0.24 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.2);
  const bayGlow = makeMesh('rack_bay_status_led', bayGlowGeo, matGlow, false);
  bayGlow.position.set(0, L.footH + L.hoodBaseH - 0.05 * S, L.hoodZ - L.hoodD * 0.36);
  animGroup.add(bayGlow);
  bayGlowGeo.dispose();

  // 3. Hinged Maintenance Hood Dome (lid_pivot at upper-rear rim Z = zRear)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const hoodLidGeo = makeVaultedChestBox(
    L.hoodW, L.hoodW * 0.94, L.hoodLidH, L.hoodD, L.hoodD * 0.94, L.hoodArchH,
    { hollow: true, wallThickness: 0.032 * S }
  );
  const hoodLidMesh = markNamedPart(makeMesh('rack_hood_lid', hoodLidGeo, matHood));
  hoodLidMesh.position.set(0, L.hoodLidH * 0.5, L.hoodD * 0.5);
  lidOffset.add(hoodLidMesh);
  hoodLidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.044 * S, 0.046 * S, L.hoodLidH + 0.014 * S, L.hoodD + 0.018 * S, L.hoodD * 0.94 + 0.018 * S, L.hoodArchH + 0.012 * S,
    { hollow: true, wallThickness: 0.020 * S }
  ));
  for (const [idx, bx] of [[-L.hoodW * 0.24, 1], [L.hoodW * 0.24, 2]].map(([x, i]) => [i, x])) {
    const band = makeMesh(`rack_hood_band_${idx}`, lidBandGeo, matStripe);
    band.position.set(bx, L.hoodLidH * 0.5, L.hoodD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // Recessed Hand Dryer Vent + Illuminated Halo Ring on Top Crown of Hood
  const dryerBezelGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.072 * S, 0.022 * S], [0.056 * S, 0.026 * S],
    [0.050 * S, 0.010 * S], [0, 0.010 * S]
  ], 16);
  const dryerBezel = markNamedPart(makeMesh('rack_hand_dryer_vent', dryerBezelGeo, matChrome));
  dryerBezel.position.set(0, L.hoodLidH + L.hoodArchH - 0.010 * S, L.hoodD * 0.58);
  lidOffset.add(dryerBezel);
  dryerBezelGeo.dispose();

  const dryerGlowRing = makeMesh('rack_dryer_glow_ring', new THREE.TorusGeometry(0.056 * S, 0.007 * S, 8, 18), matGlow, false);
  dryerGlowRing.rotation.x = Math.PI * 0.5;
  dryerGlowRing.position.set(0, L.hoodLidH + L.hoodArchH + 0.014 * S, L.hoodD * 0.58);
  lidOffset.add(dryerGlowRing);

  // Rear Hinge Knuckles & Front Release Latch
  const hingeGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.065 * S, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`rack_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matChrome);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.hoodW * 0.32), L.lidHingeY, L.zRear - 0.006 * S);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.032 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const frontLatch = makeMesh('rack_hood_latch', latchGeo, matChrome);
  frontLatch.position.set(0, 0.022 * S, L.hoodD + 0.010 * S);
  lidOffset.add(frontLatch);
  latchGeo.dispose();

  // 4. Twin Parallel Lower Return Rails + Front U-Bend Bumper + Cosmic Neon Strips
  const lowerRailGeo = new THREE.CylinderGeometry(L.rRail, L.rRail, L.railLen, 12);
  const neonStripGeo = makeRoundedBox(0.012 * S, 0.014 * S, L.railLen - 0.12 * S, 0.004 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const rail = markNamedPart(makeMesh(`rack_lower_rail_${sx > 0 ? 'l' : 'r'}`, lowerRailGeo, matRubber));
    rail.rotation.x = Math.PI * 0.5;
    rail.position.set(sx * L.railHalfSpanX, L.railY, L.railMidZ);
    animGroup.add(rail);

    const neon = makeMesh(`rack_neon_strip_${sx > 0 ? 'l' : 'r'}`, neonStripGeo, matGlow, false);
    neon.position.set(sx * (L.railHalfSpanX + 0.002 * S), L.railY - L.rRail - 0.008 * S, L.railMidZ + 0.02 * S);
    animGroup.add(neon);
  }
  lowerRailGeo.dispose();
  neonStripGeo.dispose();

  const uBendPts = [];
  for (let i = 0; i <= 10; i++) {
    const a = (i / 10) * Math.PI;
    uBendPts.push([
      Math.cos(a) * L.railHalfSpanX,
      L.railY,
      L.railEndZ + Math.sin(a) * (0.062 * S)
    ]);
  }
  const frontUBendGeo = makeTaperedTube(uBendPts, L.rRail, 14, 10, { capEnds: true });
  const frontUBend = markNamedPart(makeMesh('rack_front_return_loop', frontUBendGeo, matChrome));
  animGroup.add(frontUBend);
  frontUBendGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.062 * S, 0.044 * S, 0.016 * S, 2, L.smoothness));
  const frontBumper = makeMesh('rack_front_bumper', bumperGeo, matHood);
  frontBumper.position.set(0, L.railY, L.railEndZ + 0.064 * S);
  animGroup.add(frontBumper);
  bumperGeo.dispose();

  // 5. Sculpted Pedestal Support(s) & Structural Braces
  const pedZs = rackLength >= 1.50 ? [(L.hoodFrontZ + L.pedFrontZ) * 0.5, L.pedFrontZ] : [L.pedFrontZ];
  const pedFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.footH, 0.16 * S, 0.012 * S, 2, L.smoothness));
  const pedColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.railY - L.footH, 0.095 * S, 0.018 * S, 2, L.smoothness, 0.84));
  const pedCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railHalfSpanX * 2 + 0.065 * S, 0.046 * S, 0.068 * S, 0.012 * S, 1, 2.6));

  for (const [pIdx, pz] of pedZs.entries()) {
    const pFoot = makeMesh(`rack_pedestal_foot_${pIdx + 1}`, pedFootGeo, matRubber);
    pFoot.position.set(0, L.footH * 0.5, pz);
    animGroup.add(pFoot);

    const pCol = markNamedPart(makeMesh(`rack_pedestal_col_${pIdx + 1}`, pedColGeo, matFrame));
    pCol.position.set(0, L.footH + (L.railY - L.footH) * 0.5, pz);
    animGroup.add(pCol);

    const pCross = makeMesh(`rack_pedestal_yoke_${pIdx + 1}`, pedCrossGeo, matChrome);
    pCross.position.set(0, L.railY - 0.022 * S, pz);
    animGroup.add(pCross);

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `rack_pedestal_brace_${pIdx + 1}_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.03 * S, L.footH + 0.14 * S, pz],
        [sx * L.railHalfSpanX, L.railY - 0.018 * S, pz],
        0.015 * S,
        matFrame,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  pedFootGeo.dispose();
  pedColGeo.dispose();
  pedCrossGeo.dispose();

  // 6. Optional Upper Storage Rack Tier (Structure Knob)
  if (L.hasUpperTier) {
    const upperLen = L.upperEndZ - L.upperStartZ;
    const upperMidZ = (L.upperStartZ + L.upperEndZ) * 0.5;
    const upperRailGeo = new THREE.CylinderGeometry(L.rUpperRail, L.rUpperRail, upperLen, 10);

    for (const sx of [-1, 1]) {
      const uRail = markNamedPart(makeMesh(`rack_upper_rail_${sx > 0 ? 'l' : 'r'}`, upperRailGeo, matRubber));
      uRail.rotation.x = Math.PI * 0.5;
      uRail.position.set(sx * L.railHalfSpanX, L.upperRailY, upperMidZ);
      animGroup.add(uRail);

      for (const [sIdx, sz] of [[1, L.upperStartZ + 0.03 * S], [2, L.upperEndZ - 0.03 * S]]) {
        makeStrutBetween(
          `rack_upper_stanchion_${sIdx}_${sx > 0 ? 'l' : 'r'}`,
          [sx * (L.railHalfSpanX + 0.012 * S), L.railY - 0.010 * S, sz],
          [sx * (L.railHalfSpanX + 0.008 * S), L.upperRailY - 0.006 * S, sz],
          0.014 * S,
          matChrome,
          { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }
    upperRailGeo.dispose();

    for (const [endIdx, ez, dir] of [[1, L.upperEndZ, 1], [2, L.upperStartZ, -1]]) {
      const loopPts = [];
      for (let i = 0; i <= 8; i++) {
        const a = (i / 8) * Math.PI;
        loopPts.push([Math.cos(a) * L.railHalfSpanX, L.upperRailY, ez + dir * Math.sin(a) * (0.048 * S)]);
      }
      const uLoopGeo = makeTaperedTube(loopPts, L.rUpperRail, 12, 8, { capEnds: true });
      const uLoop = makeMesh(`rack_upper_loop_${endIdx}`, uLoopGeo, matChrome);
      animGroup.add(uLoop);
      uLoopGeo.dispose();
    }
  }

  // 7. Glossy Bowling Balls Seated Analytically on Twin Rails
  const ballGeo = new THREE.SphereGeometry(L.rBall, 18, 14);
  const ballRingGeo = new THREE.TorusGeometry(L.rBall - 0.001 * S, 0.007 * S, 6, 20);
  const rHole = 0.012 * S;
  const holeGeo = new THREE.CylinderGeometry(rHole, rHole * 0.85, 0.016 * S, 8);
  const ballMats = [matBallA, matBallB, matBallC];

  const usableLowerStart = L.hoodFrontZ + L.rBall + 0.055 * S;
  const usableLowerEnd = L.railEndZ - L.rBall - 0.020 * S;
  const ballStepZ = L.rBall * 2 + 0.016 * S;
  const lowerCount = Math.max(2, Math.min(4, Math.floor((usableLowerEnd - usableLowerStart) / ballStepZ) + 1));

  const spawnBowlingBall = (tag, bz, by, matIdx) => {
    const bGroup = new THREE.Group();
    bGroup.name = `bowling_ball_grp_${tag}`;
    bGroup.position.set(0, by, bz);
    bGroup.rotation.set((rand() - 0.5) * 0.28, (rand() - 0.5) * 1.4, (rand() - 0.5) * 0.28);

    const sphere = markNamedPart(makeMesh(`bowling_ball_${tag}`, ballGeo, ballMats[matIdx % ballMats.length]));
    bGroup.add(sphere);

    const stripe = makeMesh(`bowling_ball_stripe_${tag}`, ballRingGeo, matBallStripe, false);
    stripe.rotation.x = Math.PI * 0.5;
    bGroup.add(stripe);

    const holeOffsets = [
      [-0.018 * S, L.rBall - 0.006 * S, 0.016 * S],
      [0.018 * S, L.rBall - 0.006 * S, 0.016 * S],
      [0, L.rBall - 0.005 * S, -0.026 * S]
    ];
    for (const [hi, [hx, hy, hz]] of holeOffsets.entries()) {
      const hole = makeMesh(`bowling_ball_hole_${tag}_${hi + 1}`, holeGeo, matRubber, false);
      hole.position.set(hx, hy, hz);
      bGroup.add(hole);
    }
    animGroup.add(bGroup);
  };

  for (let i = 0; i < lowerCount; i++) {
    const bz = usableLowerEnd - i * ballStepZ;
    spawnBowlingBall(`low_${i + 1}`, bz, L.lowerBallY, i);
  }

  if (L.hasUpperTier) {
    const usableUpperStart = L.upperStartZ + L.rBall + 0.015 * S;
    const usableUpperEnd = L.upperEndZ - L.rBall - 0.015 * S;
    const upperCount = Math.max(1, Math.min(3, Math.floor((usableUpperEnd - usableUpperStart) / ballStepZ) + 1));
    const upperSpan = (upperCount - 1) * ballStepZ;
    const upperCenterZ = (usableUpperStart + usableUpperEnd) * 0.5;
    for (let i = 0; i < upperCount; i++) {
      const bz = upperCenterZ - upperSpan * 0.5 + i * ballStepZ;
      spawnBowlingBall(`top_${i + 1}`, bz, L.upperBallY, i + 1);
    }
  }
  ballGeo.dispose();
  ballRingGeo.dispose();
  holeGeo.dispose();

  // 8. Retro Arcade Side Emblem & Rear Spec Plate Decals
  const matSideBadge = makeCanvasDecal('mat_rack_side_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STRIKE 07', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.15 });

  for (const face of ['+x', '-x']) {
    mountSurfaceDecal(`rack_side_badge_${face === '+x' ? 'l' : 'r'}`, hoodBaseMesh, matSideBadge, [0.26 * S, 0.12 * S], {
      face,
      offsetUV: [0, 0.06 * S],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
  }

  const matRearPlate = makeCanvasDecal('mat_rack_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, 24);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AUTO RETURN', w * 0.5, h * 0.62, w - 28);
  }, { width: 256, height: 96, roughness: 0.38, metalness: 0.25 });

  mountSurfaceDecal('rack_rear_spec_plate', hoodBaseMesh, matRearPlate, [0.22 * S, 0.075 * S], {
    face: '-z',
    offsetUV: [0, 0.145 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.hoodBaseH * 0.58, L.hoodZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hoodLidH + L.hoodArchH, L.hoodD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.lowerBallY, usableLowerEnd], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.lowerBallY, (usableLowerStart + usableLowerEnd) * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_3', animGroup, [0, L.lowerBallY, usableLowerStart], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_rack_body',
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