// Asset: giant_garden_hose | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Oversized vinyl_chibi garden hose reel cart with brass nozzle, pressure gauge, shutoff valve & optional water spray.

export const meta = {
  id: 'giant_garden_hose',
  name: 'Giant Garden Hose',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_valve', 'rotating_reel', 'customizable_colorway'],
  sceneTags: ['garden', 'hose', 'backyard', 'giant', 'minigame', 'obstacle', 'water', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top push-handle crossbar for mounting small backyard props or signage',
    interior_socket: 'Front nozzle cradle deck for small pickups or status indicators',
    slot_1: 'Brass spray nozzle muzzle tip for pressurized water jet or mist VFX',
    slot_2: 'Left-side brass inlet manifold for connecting supply pipes or spigots'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_emerald',
      options: ['classic_emerald', 'sunburst_yellow', 'aqua_marine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.4,
      step: 0.05
    },
    coilTurns: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    hasWaterSpray: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Emerald Hose Reel',
      values: { colorway: 'classic_emerald', accentColor: '', scale: 1.0, coilTurns: 5, hasWaterSpray: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Dry Reel',
      values: { colorway: 'aqua_marine', accentColor: '', scale: 0.75, coilTurns: 3, hasWaterSpray: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Sunburst Full-Spray',
      values: { colorway: 'sunburst_yellow', accentColor: '', scale: 1.35, coilTurns: 6, hasWaterSpray: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Night Pressurized Glow',
      values: { colorway: 'classic_emerald', accentColor: '#00E5FF', scale: 1.05, coilTurns: 5, hasWaterSpray: true, openAmount: 1.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Mid-Coil Sunburst Cart',
      values: { colorway: 'sunburst_yellow', accentColor: '#FF9E2C', scale: 1.15, coilTurns: 4, hasWaterSpray: false, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'giant_watering_can',
    'oversized_garden_trowel',
    'backyard_sprinkler_turret',
    'giant_terracotta_flowerpot'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_emerald', 'sunburst_yellow', 'aqua_marine'], 'classic_emerald');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);
  const coilTurns = clampInt(options.coilTurns, 3, 6, 5);
  const hasWaterSpray = options.hasWaterSpray !== undefined ? Boolean(options.hasWaterSpray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, coilTurns, hasWaterSpray, openAmount, nightMode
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
    classic_emerald: {
      hose: '#38A852',
      stripe: '#82E07A',
      frame: '#36587A',
      flange: '#4A749E',
      brass: '#D8A648',
      valve: '#D64045',
      iron: '#3A414A',
      rubber: '#2A2F36',
      water: '#68D8FF',
      glow: '#00E5FF'
    },
    sunburst_yellow: {
      hose: '#F2B82E',
      stripe: '#FFF08A',
      frame: '#2E6B4E',
      flange: '#3E8A65',
      brass: '#D49E3F',
      valve: '#D9433B',
      iron: '#3B424B',
      rubber: '#2B3038',
      water: '#78DCFF',
      glow: '#FF9E2C'
    },
    aqua_marine: {
      hose: '#2AA8B8',
      stripe: '#8CF0F5',
      frame: '#D96B38',
      flange: '#EB8652',
      brass: '#DEB052',
      valve: '#E03E52',
      iron: '#39414C',
      rubber: '#2C313A',
      water: '#82E6FF',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_emerald;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rHose = 0.072 * S;
  const rDrumCore = 0.22 * S;
  const rFlange = 0.56 * S;
  const rWheel = 0.24 * S;
  const rFramePipe = 0.038 * S;
  const rGauge = 0.088 * S;
  const drumW = 0.84 * S;
  const frameHalfW = drumW * 0.5 + 0.095 * S;
  const axleY = 0.78 * S;
  const reelZ = -0.18 * S;
  const wheelZ = reelZ - 0.34 * S;
  const frontFootZ = reelZ + 0.44 * S;
  const footH = 0.065 * S;
  const handleTopY = 1.68 * S;
  const handleZ = reelZ - 0.54 * S;
  const cradleZ = 0.86 * S;
  const cradleY = 0.44 * S;
  const nozzleBaseZ = cradleZ - 0.04 * S;
  const nozzleBaseY = cradleY + 0.065 * S;
  const nozzleTipZ = cradleZ + 0.46 * S;
  const nozzleTipY = nozzleBaseY + 0.085 * S;

  const L = strictLayout({
    S, rHose, rDrumCore, rFlange, rWheel, rFramePipe, rGauge,
    drumW, frameHalfW, axleY, reelZ, wheelZ, frontFootZ, footH,
    handleTopY, handleZ, cradleZ, cradleY,
    nozzleBaseZ, nozzleBaseY, nozzleTipZ, nozzleTipY,
    coilTurns, hasWaterSpray
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matHose = makeMat('mat_hose_rubber', 'primary_surface', {
    color: pal.hose, roughness: 0.44, metalness: 0.04, microKind: 'rubber', weathering: 'subtle'
  });
  const matStripe = makeMat('mat_hose_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.48, metalness: 0.02, microKind: 'rubber'
  });
  const matFrame = makeMat('mat_frame_enamel', 'secondary_trim', {
    color: pal.frame, roughness: 0.36, metalness: 0.36, hdrMetalness: 0.68, microKind: 'metal', weathering: 'subtle'
  });
  const matFlange = makeMat('mat_flange_enamel', 'secondary_trim', {
    color: pal.flange, roughness: 0.34, metalness: 0.40, hdrMetalness: 0.72, microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matValve = makeMat('mat_valve_handle', 'cloth_accent', {
    color: pal.valve, roughness: 0.42, metalness: 0.08, microKind: 'rubber'
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85, microKind: 'metal'
  });
  const matRubber = makeMat('mat_tire_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
  });
  const matWater = makeMat('mat_water_stream', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.78, side: THREE.FrontSide, depthWrite: false,
    emissive: pal.water, emissiveIntensity: nightMode ? 0.55 : 0.08,
    dayEmissive: pal.water, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  const matGlow = makeMat('mat_pressure_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_emerald;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hose_rubber) matByName.mat_hose_rubber.color.set(p.hose);
    if (matByName.mat_hose_stripe) matByName.mat_hose_stripe.color.set(p.stripe);
    if (matByName.mat_frame_enamel) matByName.mat_frame_enamel.color.set(p.frame);
    if (matByName.mat_flange_enamel) matByName.mat_flange_enamel.color.set(p.flange);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_valve_handle) matByName.mat_valve_handle.color.set(p.valve);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.rubber);
    if (matByName.mat_water_stream) {
      matByName.mat_water_stream.color.set(p.water);
      setDayEmissive(matByName.mat_water_stream, p.water, 0.08);
      setNightEmissive(matByName.mat_water_stream, gHex, 0.55);
    }
    if (matByName.mat_pressure_glow) {
      matByName.mat_pressure_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pressure_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_pressure_glow, gHex, 1.35);
    }
  });

  // 1. Heavy-Duty Tubular Reel Cart Frame, Rubber Feet & Rear Wheels
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH, 0.22 * S, 0.018 * S, 2, smoothVal));
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.20 * S, 0.20 * S, 0.016 * S, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);

  const tireProfile = [
    [0.12 * S, -0.068 * S],
    [0.21 * S, -0.068 * S],
    [L.rWheel, -0.044 * S],
    [L.rWheel, 0.044 * S],
    [0.21 * S, 0.068 * S],
    [0.12 * S, 0.068 * S],
    [0.12 * S, -0.068 * S]
  ];
  const tireGeo = makeLatheProfile(tireProfile, lodSeg(22, 14));
  tireGeo.rotateZ(Math.PI * 0.5);

  const rimProfile = [
    [0, -0.056 * S],
    [0.125 * S, -0.056 * S],
    [0.132 * S, -0.025 * S],
    [0.132 * S, 0.025 * S],
    [0.125 * S, 0.056 * S],
    [0, 0.056 * S]
  ];
  const rimGeo = makeLatheProfile(rimProfile, lodSeg(18, 12));
  rimGeo.rotateZ(Math.PI * 0.5);

  const hubCapGeo = makeLatheProfile([
    [0, -0.02 * S], [0.058 * S, -0.02 * S], [0.052 * S, 0.025 * S], [0.028 * S, 0.038 * S], [0, 0.042 * S]
  ], lodSeg(12, 8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const railX = sx * L.frameHalfW;

    const framePts = [
      [railX, L.footH * 0.72, L.frontFootZ],
      [railX, L.footH * 0.72, L.wheelZ],
      [railX, L.rWheel, L.wheelZ],
      [railX, L.axleY, L.reelZ],
      [railX, L.handleTopY - 0.14 * S, L.handleZ + 0.08 * S],
      [railX, L.handleTopY, L.handleZ]
    ];
    const railGeo = makeTaperedTube(framePts, L.rFramePipe, lodSeg(28, 18), lodSeg(10, 8), { capEnds: true });
    const railMesh = markNamedPart(makeMesh(`cart_frame_rail_${tag}`, railGeo, matFrame));
    animGroup.add(railMesh);
    railGeo.dispose();

    const brace = makeStrutBetween(
      `cart_front_brace_${tag}`,
      [railX, L.footH * 0.85, L.frontFootZ - 0.04 * S],
      [railX, L.axleY - 0.02 * S, L.reelZ + 0.02 * S],
      L.rFramePipe * 0.84, matFrame, { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
    );
    brace.castShadow = true;

    const foot = makeMesh(`cart_foot_pad_${tag}`, footGeo, matRubber);
    foot.position.set(railX, L.footH * 0.5, L.frontFootZ);
    animGroup.add(foot);

    const gusset = makeMesh(`axle_pillow_block_${tag}`, gussetGeo, matIron);
    gusset.position.set(railX, L.axleY, L.reelZ);
    animGroup.add(gusset);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`axle_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(railX + sx * 0.030 * S, L.axleY + 0.055 * S, L.reelZ + sz * 0.055 * S);
      animGroup.add(bolt);
    }

    const wheelX = railX + sx * 0.088 * S;
    const tire = markNamedPart(makeMesh(`cart_wheel_tire_${tag}`, tireGeo, matRubber));
    tire.position.set(wheelX, L.rWheel, L.wheelZ);
    animGroup.add(tire);

    const rim = makeMesh(`cart_wheel_rim_${tag}`, rimGeo, matFlange);
    rim.position.set(wheelX, L.rWheel, L.wheelZ);
    animGroup.add(rim);

    const cap = makeMesh(`cart_wheel_cap_${tag}`, hubCapGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(wheelX + sx * 0.048 * S, L.rWheel, L.wheelZ);
    animGroup.add(cap);
  }
  footGeo.dispose(); gussetGeo.dispose(); rivetGeo.dispose(); tireGeo.dispose(); rimGeo.dispose(); hubCapGeo.dispose();

  // Rear Axle, Push Handlebar & Foam Grip, Front Cross-Beam + Brand Badge
  makeStrutBetween('rear_wheel_axle', [-L.frameHalfW - 0.11 * S, L.rWheel, L.wheelZ], [L.frameHalfW + 0.11 * S, L.rWheel, L.wheelZ], 0.030 * S, matIron, { embed: 0.02 * S, radialSeg: 10, parent: animGroup });
  makeStrutBetween('top_push_handlebar', [-L.frameHalfW, L.handleTopY, L.handleZ], [L.frameHalfW, L.handleTopY, L.handleZ], L.rFramePipe * 0.96, matFrame, { embed: 0.03 * S, radialSeg: 12, parent: animGroup });

  const gripGeo = makeLatheProfile([
    [0, -L.drumW * 0.34], [0.052 * S, -L.drumW * 0.34], [0.056 * S, -L.drumW * 0.28],
    [0.056 * S, L.drumW * 0.28], [0.052 * S, L.drumW * 0.34], [0, L.drumW * 0.34]
  ], lodSeg(14, 10));
  gripGeo.rotateZ(Math.PI * 0.5);
  const handleGrip = markNamedPart(makeMesh('push_handle_grip', gripGeo, matRubber));
  handleGrip.position.set(0, L.handleTopY, L.handleZ);
  animGroup.add(handleGrip);
  gripGeo.dispose();

  const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameHalfW * 2 - 0.04 * S, 0.16 * S, 0.08 * S, 0.016 * S, 2, smoothVal));
  const frontPlate = markNamedPart(makeMesh('cart_front_crossplate', frontPlateGeo, matFrame));
  frontPlate.position.set(0, L.footH + 0.075 * S, L.frontFootZ);
  animGroup.add(frontPlate);
  frontPlateGeo.dispose();

  // Rear Accessory Hook & Spare Brass Coupling (Back-3/4 Polish)
  makeStrutBetween('rear_mid_crossbar', [-L.frameHalfW, L.axleY + 0.36 * S, L.reelZ - 0.26 * S], [L.frameHalfW, L.axleY + 0.36 * S, L.reelZ - 0.26 * S], 0.026 * S, matFrame, { embed: 0.025 * S, radialSeg: 10, parent: animGroup });
  const spareCouplingGeo = makeLatheProfile([
    [0, -0.05 * S], [0.046 * S, -0.05 * S], [0.054 * S, -0.02 * S],
    [0.054 * S, 0.02 * S], [0.046 * S, 0.05 * S], [0, 0.05 * S]
  ], lodSeg(12, 8));
  const spareCoupling = makeMesh('rear_spare_coupling', spareCouplingGeo, matBrass);
  spareCoupling.position.set(-0.24 * S, L.axleY + 0.36 * S, L.reelZ - 0.31 * S);
  spareCoupling.rotation.x = Math.PI * 0.5;
  animGroup.add(spareCoupling);
  spareCouplingGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_hose_brand_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E3144';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A648';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(68, h * 0.5 + 8, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(68, h * 0.5 - 30);
    ctx2d.lineTo(48, h * 0.5 + 4);
    ctx2d.lineTo(88, h * 0.5 + 4);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AQUA-MAX 5000', w * 0.58, h * 0.5, w * 0.68);
  }, { width: 512, height: 128, roughness: 0.32, metalness: 0.22 });
  mountSurfaceDecal('cart_front_badge', frontPlate, matBadgeDecal, [0.56 * S, 0.115 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 2. Rotating Giant Hose Reel Drum & Multi-Layer Coiled Vinyl Hose (`reel_pivot`)
  const reelPivot = markNamedPart(mountPivotAtLocal('reel_pivot', animGroup, [0, L.axleY, L.reelZ], {
    role: 'hose_reel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    defaultOpenRatio: openAmount
  }));
  const reelOffset = makeOffsetGroup(reelPivot, 'reel_spin_offset', { rot: [openAmount * 1.25, 0, 0] });

  const drumCoreGeo = makeLatheProfile([
    [0, -L.drumW * 0.5], [L.rDrumCore, -L.drumW * 0.5],
    [L.rDrumCore, L.drumW * 0.5], [0, L.drumW * 0.5]
  ], lodSeg(20, 14));
  drumCoreGeo.rotateZ(Math.PI * 0.5);
  const drumCore = markNamedPart(makeMesh('reel_drum_core', drumCoreGeo, matIron));
  reelOffset.add(drumCore);
  drumCoreGeo.dispose();

  const flangeProfile = [
    [0, -0.022 * S],
    [L.rFlange - 0.04 * S, -0.022 * S],
    [L.rFlange, -0.032 * S],
    [L.rFlange, 0.032 * S],
    [L.rFlange - 0.04 * S, 0.022 * S],
    [0, 0.022 * S]
  ];
  const flangeGeo = makeLatheProfile(flangeProfile, lodSeg(28, 18));
  flangeGeo.rotateZ(Math.PI * 0.5);
  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.rFlange * 1.78, 0.048 * S, 0.008 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const fx = sx * (L.drumW * 0.5 + 0.022 * S);
    const flange = markNamedPart(makeMesh(`reel_flange_${tag}`, flangeGeo, matFlange));
    flange.position.set(fx, 0, 0);
    reelOffset.add(flange);

    for (let si = 0; si < 3; si++) {
      const spoke = makeMesh(`reel_spoke_${tag}_${si}`, spokeGeo, matFrame);
      spoke.position.set(fx + sx * 0.012 * S, 0, 0);
      spoke.rotation.x = (si * Math.PI) / 3;
      reelOffset.add(spoke);
    }
  }
  flangeGeo.dispose(); spokeGeo.dispose();

  // Hand Crank on Right Side (`+X` character-left / viewer-right)
  const crankArmX = L.frameHalfW + 0.068 * S;
  makeStrutBetween('reel_crank_axle', [L.drumW * 0.5, 0, 0], [crankArmX, 0, 0], 0.036 * S, matIron, { embed: 0.02 * S, radialSeg: 10, parent: reelOffset });
  const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.34 * S, 0.056 * S, 0.010 * S, 2, smoothVal));
  const crankArm = markNamedPart(makeMesh('reel_crank_arm', crankArmGeo, matBrass));
  crankArm.position.set(crankArmX, 0.14 * S, 0);
  reelOffset.add(crankArm);
  crankArmGeo.dispose();

  const crankHandleGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.042 * S, 0.04 * S], [0.040 * S, 0.15 * S], [0.028 * S, 0.175 * S], [0, 0.18 * S]
  ], lodSeg(14, 10));
  crankHandleGeo.rotateZ(-Math.PI * 0.5);
  const crankHandle = markNamedPart(makeMesh('reel_crank_handle', crankHandleGeo, matValve));
  crankHandle.position.set(crankArmX + 0.014 * S, 0.28 * S, 0);
  reelOffset.add(crankHandle);
  crankHandleGeo.dispose();

  // Giant Helical Coiled Hose Layers on the Drum
  const rLayer1 = L.rDrumCore + L.rHose * 0.90;
  const rLayer2 = rLayer1 + L.rHose * 1.72;
  const innerSpan = L.drumW - L.rHose * 2.15;

  const layer1Pts = [];
  const l1Samples = L.coilTurns * 16;
  for (let i = 0; i <= l1Samples; i++) {
    const t = i / l1Samples;
    const ang = t * L.coilTurns * Math.PI * 2;
    const x = -innerSpan * 0.5 + t * innerSpan;
    layer1Pts.push([x, Math.sin(ang) * rLayer1, Math.cos(ang) * rLayer1]);
  }
  const coil1Geo = makeTaperedTube(layer1Pts, L.rHose, lodSeg(L.coilTurns * 14, 48), lodSeg(10, 8), { capEnds: true });
  const coil1Mesh = markNamedPart(makeMesh('hose_coil_inner', coil1Geo, matHose));
  reelOffset.add(coil1Mesh);
  coil1Geo.dispose();

  const outerTurns = Math.max(2, L.coilTurns - 1);
  const outerSpan = innerSpan * 0.86;
  const layer2Pts = [];
  const stripePts = [];
  const l2Samples = outerTurns * 16;
  for (let i = 0; i <= l2Samples; i++) {
    const t = i / l2Samples;
    const ang = t * outerTurns * Math.PI * 2 + 0.5;
    const x = outerSpan * 0.5 - t * outerSpan;
    const cy = Math.sin(ang) * rLayer2;
    const cz = Math.cos(ang) * rLayer2;
    layer2Pts.push([x, cy, cz]);
    stripePts.push([x, Math.sin(ang) * (rLayer2 + L.rHose * 0.72), Math.cos(ang) * (rLayer2 + L.rHose * 0.72)]);
  }
  const coil2Geo = makeTaperedTube(layer2Pts, L.rHose, lodSeg(outerTurns * 16, 40), lodSeg(10, 8), { capEnds: true });
  const coil2Mesh = markNamedPart(makeMesh('hose_coil_outer', coil2Geo, matHose));
  reelOffset.add(coil2Mesh);
  coil2Geo.dispose();

  const stripeGeo = makeTaperedTube(stripePts, L.rHose * 0.26, lodSeg(outerTurns * 12, 32), 6, { capEnds: true });
  const stripeMesh = makeMesh('hose_coil_accent_stripe', stripeGeo, matStripe);
  reelOffset.add(stripeMesh);
  stripeGeo.dispose();

  // 3. Left-Side Brass Water Inlet Manifold, Pressure Gauge & Articulated Valve (`lever_pivot`)
  const maniX = -L.frameHalfW - 0.105 * S;
  makeStrutBetween('inlet_axle_pipe', [-L.drumW * 0.5, L.axleY, L.reelZ], [maniX, L.axleY, L.reelZ], 0.044 * S, matBrass, { embed: 0.02 * S, radialSeg: 12, parent: animGroup });

  const maniBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.13 * S, 0.022 * S, 2, smoothVal));
  const maniBlock = markNamedPart(makeMesh('brass_inlet_manifold', maniBlockGeo, matBrass));
  maniBlock.position.set(maniX, L.axleY, L.reelZ);
  animGroup.add(maniBlock);
  maniBlockGeo.dispose();

  const inletStubGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.056 * S, 0.03 * S], [0.056 * S, 0.075 * S], [0.042 * S, 0.095 * S], [0, 0.095 * S]
  ], lodSeg(14, 10));
  inletStubGeo.rotateX(-Math.PI * 0.5);
  const inletStub = makeMesh('brass_inlet_coupling', inletStubGeo, matBrass);
  inletStub.position.set(maniX, L.axleY, L.reelZ - 0.055 * S);
  animGroup.add(inletStub);
  inletStubGeo.dispose();

  // Analog Water Pressure Gauge on Top of Manifold
  makeStrutBetween('gauge_stem', [maniX, L.axleY + 0.05 * S, L.reelZ], [maniX, L.axleY + 0.16 * S, L.reelZ], 0.022 * S, matBrass, { embed: 0.015 * S, radialSeg: 10, parent: animGroup });
  const gaugeBodyGeo = makeLatheProfile([
    [0, -0.032 * S], [L.rGauge, -0.032 * S], [L.rGauge * 1.04, 0.022 * S],
    [L.rGauge * 0.94, 0.032 * S], [0, 0.032 * S]
  ], lodSeg(20, 14));
  gaugeBodyGeo.rotateX(Math.PI * 0.5);
  const gaugeBody = markNamedPart(makeMesh('water_pressure_gauge', gaugeBodyGeo, matBrass));
  gaugeBody.position.set(maniX, L.axleY + 0.23 * S, L.reelZ);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_pressure_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF7E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#38A852';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, Math.PI * 0.8, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D64045';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, Math.PI * 1.65, Math.PI * 2.2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#222831';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.24, cy - h * 0.16);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D64045';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#222831';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + h * 0.26, w * 0.48);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });
  mountSurfaceDecal('pressure_gauge_face', gaugeBody, matGaugeDial, [L.rGauge * 1.66, L.rGauge * 1.66], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Localized Pressure Indicator Lamp (Night Glow Anchor)
  const lampRingGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.026 * S, 0.024 * S], [0.016 * S, 0.036 * S], [0, 0.040 * S]
  ], lodSeg(12, 8));
  const pressureLamp = markNamedPart(makeMesh('pressure_status_lamp', lampRingGeo, matGlow, false));
  pressureLamp.position.set(maniX, L.axleY + 0.23 * S + L.rGauge - 0.008 * S, L.reelZ);
  animGroup.add(pressureLamp);
  lampRingGeo.dispose();

  // Articulated Brass Shutoff Valve Lever (`lever_pivot`)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [maniX - 0.062 * S, L.axleY, L.reelZ], {
    role: 'valve_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const valveHubGeo = makeLatheProfile([
    [0, -0.024 * S], [0.038 * S, -0.024 * S], [0.038 * S, 0.024 * S], [0, 0.024 * S]
  ], lodSeg(12, 8));
  valveHubGeo.rotateZ(Math.PI * 0.5);
  leverOffset.add(makeMesh('valve_lever_hub', valveHubGeo, matBrass));
  valveHubGeo.dispose();

  const leverBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.046 * S, 0.22 * S, 0.012 * S, 2, smoothVal));
  const leverBar = markNamedPart(makeMesh('valve_lever_grip', leverBarGeo, matValve));
  leverBar.position.set(-0.016 * S, 0, 0.095 * S);
  leverOffset.add(leverBar);
  leverBarGeo.dispose();

  // 4. Sweeping Unspooled Giant Hose Loop, Front Cradle & Oversized Brass Spray Nozzle
  const heroHosePts = [
    [0.14 * S, L.axleY - rLayer2 * 0.78, L.reelZ + rLayer2 * 0.52],
    [0.24 * S, L.rHose + 0.16 * S, 0.24 * S],
    [0.34 * S, L.rHose, 0.44 * S],
    [0.28 * S, L.rHose, 0.72 * S],
    [0.06 * S, L.rHose + 0.04 * S, 0.80 * S],
    [0, L.nozzleBaseY - 0.14 * S, L.nozzleBaseZ - 0.16 * S],
    [0, L.nozzleBaseY, L.nozzleBaseZ]
  ];
  const heroHoseGeo = makeTaperedTube(heroHosePts, L.rHose, lodSeg(42, 28), lodSeg(12, 8), { capEnds: true });
  const heroHoseMesh = markNamedPart(makeMesh('unspooled_hero_hose', heroHoseGeo, matHose));
  animGroup.add(heroHoseMesh);
  heroHoseGeo.dispose();

  // Front Cast-Iron Nozzle Stand / Cradle
  const cradleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.065 * S, 0.26 * S, 0.016 * S, 2, smoothVal));
  const cradleBase = makeMesh('nozzle_cradle_base', cradleBaseGeo, matRubber);
  cradleBase.position.set(0, 0.0325 * S, L.cradleZ);
  animGroup.add(cradleBase);
  cradleBaseGeo.dispose();

  makeStrutBetween('cradle_tie_rail', [0, L.footH + 0.04 * S, L.frontFootZ], [0, 0.05 * S, L.cradleZ], 0.026 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('cradle_post_l', [-0.075 * S, 0.04 * S, L.cradleZ], [-0.075 * S, L.cradleY + 0.04 * S, L.cradleZ], 0.024 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('cradle_post_r', [0.075 * S, 0.04 * S, L.cradleZ], [0.075 * S, L.cradleY + 0.04 * S, L.cradleZ], 0.024 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });

  const cradleYokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.11 * S, 0.06 * S], [-0.065 * S, 0.06 * S], [-0.055 * S, -0.01 * S],
    [0.055 * S, -0.01 * S], [0.065 * S, 0.06 * S], [0.11 * S, 0.06 * S],
    [0.10 * S, -0.055 * S], [-0.10 * S, -0.055 * S]
  ], 0.095 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const cradleYoke = markNamedPart(makeMesh('nozzle_cradle_yoke', cradleYokeGeo, matFrame));
  cradleYoke.position.set(0, L.cradleY + 0.02 * S, L.cradleZ);
  animGroup.add(cradleYoke);
  cradleYokeGeo.dispose();

  // Giant Brass Pistol-Grip Spray Nozzle Assembly (Tilted slightly upward toward +Z)
  const nozzleGroup = new THREE.Group();
  nozzleGroup.name = 'spray_nozzle_assembly';
  nozzleGroup.position.set(0, L.nozzleBaseY, L.nozzleBaseZ);
  nozzleGroup.rotation.x = -0.18;
  animGroup.add(nozzleGroup);

  const collarGeo = makeLatheProfile([
    [0, -0.06 * S], [0.092 * S, -0.06 * S], [0.102 * S, -0.02 * S],
    [0.102 * S, 0.05 * S], [0.088 * S, 0.07 * S], [0, 0.07 * S]
  ], lodSeg(18, 12));
  collarGeo.rotateX(Math.PI * 0.5);
  nozzleGroup.add(markNamedPart(makeMesh('nozzle_brass_collar', collarGeo, matBrass)));
  collarGeo.dispose();

  const barrelGeo = makeLatheProfile([
    [0, 0.06 * S], [0.082 * S, 0.06 * S], [0.074 * S, 0.24 * S],
    [0.098 * S, 0.30 * S], [0.104 * S, 0.39 * S], [0.086 * S, 0.44 * S], [0, 0.44 * S]
  ], lodSeg(20, 14));
  barrelGeo.rotateX(Math.PI * 0.5);
  nozzleGroup.add(markNamedPart(makeMesh('nozzle_brass_barrel', barrelGeo, matBrass)));
  barrelGeo.dispose();

  const nozzleFaceGeo = makeLatheProfile([
    [0, 0], [0.076 * S, 0], [0.076 * S, 0.022 * S], [0.056 * S, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(16, 10));
  nozzleFaceGeo.rotateX(Math.PI * 0.5);
  const nozzleFace = makeMesh('nozzle_spray_face', nozzleFaceGeo, matIron);
  nozzleFace.position.set(0, 0, 0.43 * S);
  nozzleGroup.add(nozzleFace);
  nozzleFaceGeo.dispose();

  const nozzleGlowCoreGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.036 * S, 0.018 * S], [0, 0.020 * S]
  ], lodSeg(12, 8));
  nozzleGlowCoreGeo.rotateX(Math.PI * 0.5);
  const nozzleGlowCore = makeMesh('nozzle_muzzle_glow', nozzleGlowCoreGeo, matGlow, false);
  nozzleGlowCore.position.set(0, 0, 0.445 * S);
  nozzleGroup.add(nozzleGlowCore);
  nozzleGlowCoreGeo.dispose();

  const gripHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.22 * S, 0.11 * S, 0.024 * S, 2, smoothVal, 0.88));
  const gripHandle = markNamedPart(makeMesh('nozzle_pistol_grip', gripHandleGeo, matRubber));
  gripHandle.position.set(0, -0.14 * S, 0.12 * S);
  gripHandle.rotation.x = 0.28;
  nozzleGroup.add(gripHandle);
  gripHandleGeo.dispose();

  // Articulated Spray Trigger (`trigger_pivot`)
  const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', nozzleGroup, [0, -0.05 * S, 0.21 * S], {
    role: 'nozzle_trigger',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 0] },
    defaultOpenRatio: openAmount
  }));
  const triggerOffset = makeOffsetGroup(triggerPivot, 'trigger_squeeze_offset', { rot: [-openAmount * 0.45, 0, 0] });
  const triggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.14 * S, 0.036 * S, 0.010 * S, 2, smoothVal));
  const triggerMesh = markNamedPart(makeMesh('nozzle_squeeze_trigger', triggerGeo, matValve));
  triggerMesh.position.set(0, -0.06 * S, 0.015 * S);
  triggerMesh.rotation.x = -0.22;
  triggerOffset.add(triggerMesh);
  triggerGeo.dispose();

  // 5. Optional Pressurized Water Spray Jet & Floor Splash Puddle (`hasWaterSpray`)
  if (L.hasWaterSpray) {
    const jetPts = [
      [0, L.nozzleTipY, L.nozzleTipZ - 0.04 * S],
      [0, L.nozzleTipY + 0.08 * S, L.nozzleTipZ + 0.28 * S],
      [0, L.nozzleTipY + 0.04 * S, L.nozzleTipZ + 0.58 * S],
      [0, 0.16 * S, L.nozzleTipZ + 0.86 * S],
      [0, 0.02 * S, L.nozzleTipZ + 0.96 * S]
    ];
    const jetGeo = makeTaperedTube(jetPts, [0.034 * S, 0.048 * S, 0.068 * S, 0.095 * S, 0.11 * S], lodSeg(20, 14), lodSeg(10, 8), { capEnds: true });
    const jetMesh = markNamedPart(makeMesh('water_spray_stream', jetGeo, matWater, false));
    animGroup.add(jetMesh);
    jetGeo.dispose();

    const puddleGeo = makeSmoothBlob(0.32 * S, {
      wSeg: 14, hSeg: 8, amp: 0.10, freq: 2.8, scaleX: 1.25, scaleY: 0.075, scaleZ: 1.05, seed: 19
    });
    const puddleMesh = markNamedPart(makeMesh('water_splash_puddle', puddleGeo, matWater, false));
    puddleMesh.position.set(0, 0.022 * S, L.nozzleTipZ + 0.94 * S);
    animGroup.add(puddleMesh);
    puddleGeo.dispose();

    const dropGeo = makeSmoothBlob(0.046 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.0, scaleY: 1.35, seed: 11 });
    for (const [di, dx, dy, dz] of [
      [1, -0.14, 0.14, 0.86],
      [2, 0.16, 0.18, 0.92],
      [3, -0.08, 0.24, 1.04],
      [4, 0.11, 0.11, 1.08]
    ]) {
      const drop = makeMesh(`water_splash_droplet_${di}`, dropGeo, matWater, false);
      drop.position.set(dx * S, dy * S, L.nozzleTipZ + dz * S);
      drop.userData.allowFloat = true;
      animGroup.add(drop);
    }
    dropGeo.dispose();
  }

  // 6. Standard Sockets & Low-Poly Analytical Physics Colliders
  addSocket('top_stack', animGroup, [0, L.handleTopY + 0.055 * S, L.handleZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.cradleY + 0.04 * S, L.cradleZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.nozzleTipY, L.nozzleTipZ], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status', 'pipe_port']
  });
  addSocket('slot_2', animGroup, [maniX, L.axleY, L.reelZ - 0.15 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addCollider({
    name: 'col_hose_reel_cart',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.axleY * 0.92, L.reelZ - 0.08 * S],
    halfExtents: [L.frameHalfW + 0.16 * S, L.axleY * 0.92, 0.62 * S],
    layer: 'prop'
  });
  addAutoCollider(nozzleGroup, {
    name: 'col_nozzle_cradle',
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