// Asset: bowling_ball_return | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Hinged Return Hood + Dual Ball Rack

export const meta = {
  id: 'bowling_ball_return',
  name: 'Bowling Ball Return',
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
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the rear return hood chute chamber for mechanical maintenance or ball-return VFX',
    top_stack: 'Top crown of the hinged return hood for trophies, score pads, or chalk bowls',
    slot_1: 'Rear upper rail cradle position for a standard bowling ball',
    slot_2: 'Center upper rail cradle position for a standard bowling ball',
    slot_3: 'Front upper rail cradle position for a standard bowling ball'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_cherry',
      options: ['retro_cherry', 'neon_cosmic', 'vintage_teal']
    },
    rackLength: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.15,
      max: 1.85,
      step: 0.05
    },
    ballCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 0,
      max: 5,
      step: 1
    },
    hasLowerRack: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Retro Cherry Alley Return',
      values: { colorway: 'retro_cherry', rackLength: 1.50, ballCount: 3, hasLowerRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single-Tier Return',
      values: { colorway: 'vintage_teal', rackLength: 1.15, ballCount: 1, hasLowerRack: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand League Full Rack',
      values: { colorway: 'retro_cherry', rackLength: 1.85, ballCount: 5, hasLowerRack: true, openAmount: 0.0, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Cosmic Glow Service Open',
      values: { colorway: 'neon_cosmic', rackLength: 1.55, ballCount: 4, hasLowerRack: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vintage Open-Hood Compact',
      values: { colorway: 'vintage_teal', rackLength: 1.35, ballCount: 2, hasLowerRack: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bowling_pin_set',
    'bowling_lane_segment',
    'retro_bowling_score_console',
    'bowling_shoe_rental_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_cherry', 'neon_cosmic', 'vintage_teal'], 'retro_cherry');
  const rackLength = clamp(options.rackLength, 1.15, 1.85, 1.50);
  const ballCount = clampInt(options.ballCount, 0, 5, 3);
  const hasLowerRack = options.hasLowerRack !== undefined ? Boolean(options.hasLowerRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, rackLength, ballCount, hasLowerRack, openAmount, nightMode, scale: scaleVal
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
      trim: '#F4ECE0',
      chrome: '#C8D2DE',
      iron: '#343B46',
      rubber: '#252930',
      neon: '#FF9E2C',
      marqueeBg: '#231924',
      balls: ['#2F6FD6', '#E04848', '#2EA36B', '#F0A22E', '#8E44AD']
    },
    neon_cosmic: {
      hood: '#232B45',
      trim: '#2FB7C4',
      chrome: '#B5C2D4',
      iron: '#242936',
      rubber: '#1A1E28',
      neon: '#00E5FF',
      marqueeBg: '#12182B',
      balls: ['#FF3B6B', '#00C8E8', '#9B59FF', '#35D47A', '#FFB703']
    },
    vintage_teal: {
      hood: '#2E8B88',
      trim: '#E3B959',
      chrome: '#C2CCD6',
      iron: '#3A414A',
      rubber: '#282C32',
      neon: '#FFD166',
      marqueeBg: '#1E2E30',
      balls: ['#D94E4E', '#3A7CA5', '#E09F3E', '#4F9D69', '#6B5B95']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_cherry;

  const S = scaleVal;
  const totalL = rackLength * S;
  const halfL = totalL * 0.5;
  const zRear = -halfL;
  const zFront = halfL;
  const bodyW = 0.54 * S;
  const hoodLen = 0.50 * S;
  const hoodFrontZ = zRear + hoodLen;
  const footPadH = 0.024 * S;
  const plinthH = 0.068 * S;
  const rackY = 0.62 * S;
  const lowerRackY = 0.28 * S;
  const rRail = 0.018 * S;
  const railHalfX = 0.074 * S;
  const rBall = 0.108 * S;
  const ballSeatDy = Math.sqrt(Math.max(0.0001, (rBall + rRail) * (rBall + rRail) - railHalfX * railHalfX));
  const hoodH = 0.36 * S;
  const hoodWallT = 0.030 * S;
  const hingeY = rackY - 0.025 * S;
  const hingeZ = zRear + 0.022 * S;
  const rackStartZ = hoodFrontZ + 0.065 * S;
  const rackEndZ = zFront - 0.11 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalL, halfL, zRear, zFront, bodyW, hoodLen, hoodFrontZ,
    footPadH, plinthH, rackY, lowerRackY, rRail, railHalfX, rBall,
    ballSeatDy, hoodH, hoodWallT, hingeY, hingeZ, rackStartZ, rackEndZ,
    ballCount, hasLowerRack, smooth
  });

  const matHood = makeMat('mat_return_hood', 'primary_surface', {
    color: pal.hood, roughness: 0.28, metalness: 0.06, clearcoat: 0.52, clearcoatRoughness: 0.18
  });
  const matTrim = makeMat('mat_return_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.08
  });
  const matChrome = makeMat('mat_return_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_return_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.48, metalness: 0.48, hdrMetalness: 0.80
  });
  const matRubber = makeMat('mat_return_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matNeon = makeMat('mat_return_neon', 'emissive_core', {
    color: pal.neon, roughness: 0.16, metalness: 0.10,
    emissive: pal.neon, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: pal.neon, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.neon, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBallHole = makeMat('mat_ball_hole', 'secondary_trim', {
    color: '#181B22', roughness: 0.88, metalness: 0.02
  });
  const ballMats = pal.balls.map((hex, i) => makeMat(`mat_bowling_ball_${i + 1}`, 'primary_surface', {
    color: hex, roughness: 0.14, metalness: 0.06, clearcoat: 0.82, clearcoatRoughness: 0.10
  }));

  const matMarquee = makeCanvasDecal('mat_return_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.marqueeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = pal.neon;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = pal.neon;
    ctx2d.beginPath();
    ctx2d.arc(76, h * 0.5, 26, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.marqueeBg;
    ctx2d.beginPath();
    ctx2d.arc(70, h * 0.5 - 7, 4, 0, Math.PI * 2);
    ctx2d.arc(82, h * 0.5 - 7, 4, 0, Math.PI * 2);
    ctx2d.arc(76, h * 0.5 + 8, 5, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.trim;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STRIKE PRO', w * 0.58, h * 0.44, w * 0.62);
    ctx2d.fillStyle = pal.neon;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('AUTO BALL RETURN', w * 0.58, h * 0.72, w * 0.60);
  }, {
    width: 512, height: 192, roughness: 0.24, metalness: 0.10,
    dayEmissive: pal.neon, dayEmissiveIntensity: 0.10,
    nightEmissive: pal.neon, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_cherry;
    if (matByName.mat_return_hood) matByName.mat_return_hood.color.set(p.hood);
    if (matByName.mat_return_trim) matByName.mat_return_trim.color.set(p.trim);
    if (matByName.mat_return_chrome) matByName.mat_return_chrome.color.set(p.chrome);
    if (matByName.mat_return_iron) matByName.mat_return_iron.color.set(p.iron);
    if (matByName.mat_return_rubber) matByName.mat_return_rubber.color.set(p.rubber);
    if (matByName.mat_return_neon) {
      matByName.mat_return_neon.color.set(p.neon);
      setDayEmissive(matByName.mat_return_neon, p.neon, 0.18);
      setNightEmissive(matByName.mat_return_neon, p.neon, 1.45);
    }
    if (matByName.mat_return_marquee_decal) {
      setDayEmissive(matByName.mat_return_marquee_decal, p.neon, 0.10);
      setNightEmissive(matByName.mat_return_marquee_decal, p.neon, 0.85);
    }
    p.balls.forEach((hex, idx) => {
      const m = matByName[`mat_bowling_ball_${idx + 1}`];
      if (m) m.color.set(hex);
    });
  });

  // 1. Floor Plinths, Rubber Feet & Sub-Floor Return Tunnel Collar
  const padGeo = makeRoundedBox(0.088 * S, L.footPadH, 0.088 * S, 0.010 * S, 1, 2.4);
  const footCoords = [
    ['rl', L.bodyW * 0.40, L.zRear + 0.075 * S],
    ['rr', -L.bodyW * 0.40, L.zRear + 0.075 * S],
    ['ml', L.bodyW * 0.40, L.hoodFrontZ - 0.04 * S],
    ['mr', -L.bodyW * 0.40, L.hoodFrontZ - 0.04 * S],
    ['fl', L.bodyW * 0.34, L.zFront - 0.13 * S],
    ['fr', -L.bodyW * 0.34, L.zFront - 0.13 * S]
  ];
  for (const [tag, fx, fz] of footCoords) {
    const pad = makeMesh(`level_foot_${tag}`, padGeo, matRubber);
    pad.position.set(fx, L.footPadH * 0.5, fz);
    animGroup.add(pad);
  }
  padGeo.dispose();

  const rearPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.plinthH, L.hoodLen + 0.05 * S, 0.018 * S, 2, L.smooth));
  const rearPlinth = markNamedPart(makeMesh('rear_base_plinth', rearPlinthGeo, matIron));
  rearPlinth.position.set(0, L.footPadH + L.plinthH * 0.5 - 0.006 * S, L.zRear + L.hoodLen * 0.5 + 0.01 * S);
  animGroup.add(rearPlinth);
  rearPlinthGeo.dispose();

  const frontPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.84, L.plinthH * 0.90, 0.24 * S, 0.018 * S, 2, L.smooth));
  const frontPlinth = markNamedPart(makeMesh('front_base_plinth', frontPlinthGeo, matIron));
  frontPlinth.position.set(0, L.footPadH + L.plinthH * 0.45 - 0.006 * S, L.zFront - 0.13 * S);
  animGroup.add(frontPlinth);
  frontPlinthGeo.dispose();

  const spineLen = (L.zFront - 0.18 * S) - (L.hoodFrontZ - 0.02 * S);
  const floorSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.plinthH * 0.62, spineLen + 0.06 * S, 0.014 * S, 1, 2.4));
  const floorSpine = makeMesh('floor_tie_spine', floorSpineGeo, matIron);
  floorSpine.position.set(0, L.footPadH + L.plinthH * 0.31, (L.hoodFrontZ + L.zFront - 0.18 * S) * 0.5);
  animGroup.add(floorSpine);
  floorSpineGeo.dispose();

  const ductCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.14 * S, 0.075 * S, 0.014 * S, 1, 2.4));
  const ductCollar = markNamedPart(makeMesh('subfloor_duct_collar', ductCollarGeo, matRubber));
  ductCollar.position.set(0, L.footPadH + 0.07 * S, L.zRear - 0.018 * S);
  animGroup.add(ductCollar);
  ductCollarGeo.dispose();

  // 2. Rear Hollow Cabinet, Service Louvers & Internal Lift Rollers
  const cabH = L.hingeY - (L.footPadH + L.plinthH - 0.014 * S);
  const cabY = (L.footPadH + L.plinthH - 0.014 * S) + cabH * 0.5;
  const cabGeo = makeRecessedPanel(L.bodyW * 0.90, cabH, L.hoodLen * 0.88, 0.044 * S, cabH * 0.58, 0.016 * S, { upAxis: '+y' });
  const rearCab = markNamedPart(makeMesh('rear_return_cabinet', cabGeo, matIron));
  rearCab.position.set(0, cabY, L.zRear + L.hoodLen * 0.5);
  animGroup.add(rearCab);
  cabGeo.dispose();

  const cabStripeGeo = makeRoundedBox(L.bodyW * 0.93, 0.055 * S, L.hoodLen * 0.78, 0.010 * S, 1, 2.4);
  const cabStripe = makeMesh('rear_cabinet_trim_band', cabStripeGeo, matTrim);
  cabStripe.position.set(0, cabY + cabH * 0.18, L.zRear + L.hoodLen * 0.5);
  animGroup.add(cabStripe);
  cabStripeGeo.dispose();

  const rearVentGeo = makeRecessedPanel(0.32 * S, 0.24 * S, 0.032 * S, 0.026 * S, 0.018 * S, 0.008 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('rear_service_vent', rearVentGeo, matChrome));
  rearVent.position.set(0, cabY + 0.02 * S, L.zRear + 0.026 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(0.24 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`rear_vent_louver_${i + 1}`, louverGeo, matIron);
    slat.position.set(0, cabY - 0.045 * S + i * 0.044 * S, L.zRear + 0.018 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const rRoller = 0.052 * S;
  const rollerGeo = makeLatheProfile([
    [0, -0.052 * S], [rRoller * 0.85, -0.052 * S], [rRoller, -0.038 * S],
    [rRoller, 0.038 * S], [rRoller * 0.85, 0.052 * S], [0, 0.052 * S]
  ], 16);
  for (const [idx, sx] of [[1, 1], [2, -1]]) {
    const roller = markNamedPart(makeMesh(`internal_lift_roller_${idx}`, rollerGeo, matRubber));
    roller.rotation.z = Math.PI * 0.5;
    roller.position.set(sx * 0.092 * S, L.hingeY - 0.045 * S, L.zRear + L.hoodLen * 0.46);
    animGroup.add(roller);
  }
  rollerGeo.dispose();

  makeStrutBetween(
    'internal_lift_axle',
    [-0.17 * S, L.hingeY - 0.045 * S, L.zRear + L.hoodLen * 0.46],
    [0.17 * S, L.hingeY - 0.045 * S, L.zRear + L.hoodLen * 0.46],
    0.014 * S, matChrome, { parent: animGroup }
  );

  const chuteRampGeo = makeTaperedTube([
    [0, L.hingeY - 0.14 * S, L.zRear + L.hoodLen * 0.30],
    [0, L.hingeY - 0.03 * S, L.zRear + L.hoodLen * 0.58],
    [0, L.rackY - L.rRail * 1.4, L.hoodFrontZ + 0.04 * S]
  ], 0.016 * S, 12, 8, { profile: 'strap', aspect: 5.5, normalHint: [0, 1, 0] });
  const chuteRamp = markNamedPart(makeMesh('internal_chute_ramp', chuteRampGeo, matChrome));
  animGroup.add(chuteRamp);
  chuteRampGeo.dispose();

  const sensorGeo = makeRoundedBox(0.042 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.2);
  const sensorLed = makeMesh('optical_ball_sensor', sensorGeo, matNeon, false);
  sensorLed.position.set(L.bodyW * 0.34, L.hingeY - 0.01 * S, L.hoodFrontZ - 0.09 * S);
  animGroup.add(sensorLed);
  sensorGeo.dispose();

  // 3. Front Pedestal, Bumper Stop, Upper Chrome Rails & Side Guards
  const frontLegH = L.rackY - (L.footPadH + L.plinthH * 0.82);
  const frontLegY = (L.footPadH + L.plinthH * 0.82) + frontLegH * 0.5;
  const frontLegGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.50, frontLegH + 0.02 * S, 0.14 * S, 0.022 * S, 2, L.smooth, 0.88));
  const frontLeg = markNamedPart(makeMesh('front_pedestal_column', frontLegGeo, matHood));
  frontLeg.position.set(0, frontLegY, L.zFront - 0.11 * S);
  animGroup.add(frontLeg);
  frontLegGeo.dispose();

  const frontCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.54, 0.075 * S, 0.16 * S, 0.020 * S, 2, L.smooth));
  const frontCap = markNamedPart(makeMesh('front_rack_headpiece', frontCapGeo, matTrim));
  frontCap.position.set(0, L.rackY + 0.012 * S, L.zFront - 0.105 * S);
  animGroup.add(frontCap);
  frontCapGeo.dispose();

  const bumperGeo = makeRoundedBox(0.22 * S, 0.082 * S, 0.048 * S, 0.016 * S, 2, 2.2);
  const frontBumper = markNamedPart(makeMesh('front_ball_bumper', bumperGeo, matRubber));
  frontBumper.position.set(0, L.rackY + 0.048 * S, L.zFront - 0.032 * S);
  animGroup.add(frontBumper);
  bumperGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const railPts = [
      [sx * L.railHalfX, L.rackY - 0.015 * S, L.hoodFrontZ - 0.14 * S],
      [sx * L.railHalfX, L.rackY, L.hoodFrontZ + 0.04 * S],
      [sx * L.railHalfX, L.rackY, L.zFront - 0.14 * S],
      [sx * L.railHalfX, L.rackY - 0.015 * S, L.zFront - 0.06 * S]
    ];
    const railGeo = makeTaperedTube(railPts, L.rRail, 16, 10, { closed: false, capEnds: true });
    const railMesh = markNamedPart(makeMesh(`upper_ball_rail_${tag}`, railGeo, matChrome));
    animGroup.add(railMesh);
    railGeo.dispose();

    const cheekPts = [
      [L.hoodFrontZ - 0.04 * S, L.rackY - 0.08 * S],
      [L.zFront - 0.12 * S, L.rackY - 0.065 * S],
      [L.zFront - 0.05 * S, L.rackY + 0.025 * S],
      [L.hoodFrontZ - 0.04 * S, L.rackY + 0.032 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.034 * S, 0.008 * S, {
      axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const guardMesh = markNamedPart(makeMesh(`rack_side_guard_${tag}`, guardGeo, matHood));
    guardMesh.position.set(sx * (L.bodyW * 0.40), 0, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const neonLen = (L.zFront - 0.13 * S) - (L.hoodFrontZ + 0.02 * S);
    const neonGeo = makeRoundedBox(0.014 * S, 0.016 * S, neonLen, 0.004 * S, 1, 2.2);
    const neonStrip = makeMesh(`rack_neon_strip_${tag}`, neonGeo, matNeon, false);
    neonStrip.position.set(sx * (L.bodyW * 0.40 + 0.018 * S), L.rackY - 0.018 * S, (L.hoodFrontZ + 0.02 * S + L.zFront - 0.13 * S) * 0.5);
    animGroup.add(neonStrip);
    neonGeo.dispose();
  }

  const midBraceZ = (L.hoodFrontZ + L.zFront - 0.12 * S) * 0.5;
  makeStrutBetween(
    'upper_rail_cross_brace_1',
    [-L.bodyW * 0.40, L.rackY - 0.045 * S, midBraceZ],
    [L.bodyW * 0.40, L.rackY - 0.045 * S, midBraceZ],
    0.016 * S, matIron, { parent: animGroup }
  );
  makeStrutBetween(
    'upper_rail_cross_brace_2',
    [-L.bodyW * 0.40, L.rackY - 0.045 * S, L.hoodFrontZ + 0.07 * S],
    [L.bodyW * 0.40, L.rackY - 0.045 * S, L.hoodFrontZ + 0.07 * S],
    0.016 * S, matIron, { parent: animGroup }
  );

  // 4. Optional Lower Reserve Ball Rack (Structure Knob)
  if (L.hasLowerRack) {
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lowRailGeo = makeTaperedTube([
        [sx * L.railHalfX, L.lowerRackY, L.hoodFrontZ - 0.04 * S],
        [sx * L.railHalfX, L.lowerRackY, L.zFront - 0.12 * S]
      ], L.rRail * 0.88, 10, 8, { capEnds: true });
      const lowRail = markNamedPart(makeMesh(`lower_reserve_rail_${tag}`, lowRailGeo, matChrome));
      animGroup.add(lowRail);
      lowRailGeo.dispose();

      makeStrutBetween(
        `lower_rack_drop_strut_${tag}`,
        [sx * L.bodyW * 0.36, L.rackY - 0.04 * S, midBraceZ],
        [sx * L.railHalfX, L.lowerRackY, midBraceZ],
        0.014 * S, matIron, { parent: animGroup }
      );
    }
    makeStrutBetween(
      'lower_rack_front_stop',
      [-L.railHalfX - 0.02 * S, L.lowerRackY + 0.032 * S, L.zFront - 0.18 * S],
      [L.railHalfX + 0.02 * S, L.lowerRackY + 0.032 * S, L.zFront - 0.18 * S],
      0.015 * S, matRubber, { parent: animGroup }
    );
  }

  // 5. Hinged Streamlined Return Hood (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.032 * S], [0.018 * S, -0.032 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`hood_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matChrome);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.bodyW * 0.34), L.hingeY, L.hingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const hLen = L.hoodLen - 0.02 * S;
  const hTop = L.hoodH;
  const hT = L.hoodWallT;
  const hoodArchPts = [
    [0, 0],
    [0, hTop * 0.68],
    [hLen * 0.14, hTop * 0.96],
    [hLen * 0.58, hTop],
    [hLen * 0.90, hTop * 0.92],
    [hLen, hTop * 0.72],
    [hLen, hTop * 0.62],
    [hLen - hT, hTop * 0.62],
    [hLen - hT * 1.1, hTop * 0.84],
    [hLen * 0.58, hTop - hT],
    [hLen * 0.16, hTop * 0.86],
    [hT, hTop * 0.64],
    [hT, 0]
  ];
  const hoodShellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodArchPts, L.bodyW * 0.96, 0.016 * S, {
    axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const hoodShell = markNamedPart(makeMesh('return_hood_shell', hoodShellGeo, matHood));
  hoodShell.position.set(0, 0, 0);
  lidOffset.add(hoodShell);
  hoodShellGeo.dispose();

  const cheekHoodPts = [
    [0, 0],
    [0, hTop * 0.66],
    [hLen * 0.16, hTop * 0.92],
    [hLen * 0.60, hTop * 0.95],
    [hLen * 0.92, hTop * 0.84],
    [hLen * 0.98, hTop * 0.58],
    [hLen * 0.98, 0]
  ];
  const hoodCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekHoodPts, 0.032 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const chromeRibGeo = makeRoundedBox(0.018 * S, 0.032 * S, hLen * 0.72, 0.006 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`hood_side_cheek_${tag}`, hoodCheekGeo, matTrim));
    cheek.position.set(sx * (L.bodyW * 0.48), 0, 0);
    lidOffset.add(cheek);

    const rib = makeMesh(`hood_chrome_rib_${tag}`, chromeRibGeo, matChrome);
    rib.position.set(sx * (L.bodyW * 0.505), hTop * 0.52, hLen * 0.48);
    lidOffset.add(rib);
  }
  hoodCheekGeo.dispose();
  chromeRibGeo.dispose();

  const chuteArchGeo = makeTaperedTube([
    [-L.bodyW * 0.40, 0.02 * S, hLen - 0.01 * S],
    [-L.bodyW * 0.38, hTop * 0.54, hLen - 0.01 * S],
    [0, hTop * 0.62, hLen - 0.01 * S],
    [L.bodyW * 0.38, hTop * 0.54, hLen - 0.01 * S],
    [L.bodyW * 0.40, 0.02 * S, hLen - 0.01 * S]
  ], 0.018 * S, 16, 8, { capEnds: true });
  const chuteArch = markNamedPart(makeMesh('hood_exit_chute_arch', chuteArchGeo, matRubber));
  lidOffset.add(chuteArch);
  chuteArchGeo.dispose();

  const marqueeBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.80, 0.105 * S, 0.026 * S, 0.008 * S, 1, 2.4));
  const marqueeBoard = markNamedPart(makeMesh('hood_marquee_plaque', marqueeBoardGeo, matIron));
  marqueeBoard.position.set(0, hTop * 0.77, hLen + 0.006 * S);
  marqueeBoard.rotation.x = -0.34;
  lidOffset.add(marqueeBoard);
  marqueeBoardGeo.dispose();

  mountSurfaceDecal('hood_marquee_graphic', marqueeBoard, matMarquee, [L.bodyW * 0.74, 0.088 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Top Hand-Dryer Vent Assembly on Hood Crown (Top-Down Focal Detail)
  const dryerGeo = makeRecessedPanel(0.18 * S, 0.032 * S, 0.16 * S, 0.024 * S, 0.020 * S, 0.008 * S, { upAxis: '+y' });
  const dryerBezel = markNamedPart(makeMesh('hood_hand_dryer_vent', dryerGeo, matChrome));
  dryerBezel.position.set(0, hTop + 0.010 * S, hLen * 0.52);
  lidOffset.add(dryerBezel);
  dryerGeo.dispose();

  const dryerFinGeo = makeRoundedBox(0.125 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`dryer_vent_fin_${i + 1}`, dryerFinGeo, matIron);
    fin.position.set(0, hTop + 0.014 * S, hLen * 0.52 - 0.042 * S + i * 0.028 * S);
    lidOffset.add(fin);
  }
  dryerFinGeo.dispose();

  const dryerGlowGeo = makeRoundedBox(0.15 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.2);
  const dryerGlow = makeMesh('dryer_status_bar', dryerGlowGeo, matNeon, false);
  dryerGlow.position.set(0, hTop + 0.018 * S, hLen * 0.74);
  lidOffset.add(dryerGlow);
  dryerGlowGeo.dispose();

  // 6. Sculpted Bowling Balls with Finger Holes (Structure Knob)
  const ballGeo = new THREE.SphereGeometry(L.rBall, 20, 16);
  const holeGeo = new THREE.CylinderGeometry(0.012 * S, 0.010 * S, 0.014 * S, 8);
  const holeOffsets = [
    [0, 0.022 * S, 0],
    [-0.018 * S, -0.014 * S, 0],
    [0.018 * S, -0.014 * S, 0]
  ];

  const usableSpan = Math.max(0.22 * S, L.rackEndZ - L.rackStartZ);
  const minStep = L.rBall * 2 + 0.012 * S;
  const maxUpperBalls = Math.max(1, Math.floor((usableSpan + 0.012 * S) / minStep));
  const upperCount = Math.min(L.ballCount, maxUpperBalls);

  const placeBowlingBall = (name, x, y, z, matIdx, yawAngle, pitchAngle) => {
    const ball = markNamedPart(makeMesh(name, ballGeo, ballMats[matIdx % ballMats.length]));
    ball.position.set(x, y, z);
    ball.rotation.set(pitchAngle, yawAngle, 0);
    for (let h = 0; h < holeOffsets.length; h++) {
      const [hx, hy] = holeOffsets[h];
      const hole = makeMesh(`${name}_hole_${h + 1}`, holeGeo, matBallHole, false);
      hole.position.set(hx, L.rBall - 0.003 * S, hy);
      ball.add(hole);
    }
    animGroup.add(ball);
  };

  for (let i = 0; i < upperCount; i++) {
    const zPos = L.rackEndZ - L.rBall - i * (L.rBall * 2 + 0.014 * S);
    placeBowlingBall(
      `bowling_ball_upper_${i + 1}`,
      0,
      L.rackY + L.ballSeatDy,
      zPos,
      i,
      0.45 * i + 0.25,
      0.32 * (i % 2 === 0 ? 1 : -1)
    );
  }

  if (L.hasLowerRack && L.ballCount >= 2) {
    const lowerCount = Math.min(2, Math.max(1, L.ballCount - 2));
    for (let i = 0; i < lowerCount; i++) {
      const zPos = L.zFront - 0.24 * S - L.rBall - i * (L.rBall * 2 + 0.022 * S);
      if (zPos > L.hoodFrontZ + L.rBall * 0.7) {
        placeBowlingBall(
          `bowling_ball_reserve_${i + 1}`,
          0,
          L.lowerRackY + L.ballSeatDy,
          zPos,
          i + 3,
          1.1 + 0.6 * i,
          0.24
        );
      }
    }
  }
  ballGeo.dispose();
  holeGeo.dispose();

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.hingeY + 0.04 * S, L.zRear + L.hoodLen * 0.50], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, hTop + 0.025 * S, hLen * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  for (let sIdx = 0; sIdx < 3; sIdx++) {
    const t = (sIdx + 0.5) / 3;
    const slotZ = L.rackStartZ + t * (L.rackEndZ - L.rackStartZ);
    addSocket(`slot_${sIdx + 1}`, animGroup, [0, L.rackY + L.ballSeatDy, slotZ], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_bowling_return',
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