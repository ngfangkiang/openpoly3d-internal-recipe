// Asset: garden_hose | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'garden_hose',
  name: 'Garden Hose Reel',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_crank', 'water_source', 'customizable_colorway'],
  sceneTags: ['garden', 'hose', 'outdoor', 'yard', 'watering', 'reel', 'camping', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top handle crossbar mount for hanging small garden tags or lightweight accessories',
    slot_1: 'Front-right holster clip for docking the spray nozzle or hand watering wand',
    custom_water_inlet: 'Left-side brass threaded tap fitting accepting incoming water pipe or leader hose',
    custom_nozzle_muzzle: 'Front spray nozzle tip for attaching water jet or mist VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_garden',
      options: ['emerald_garden', 'sunburst_citrus', 'coastal_teal']
    },
    reelWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.62,
      step: 0.04
    },
    hoseCoilLayers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasSprayNozzle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    crankAngle: {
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
      label: 'Emerald Garden Reel',
      values: { colorway: 'emerald_garden', reelWidth: 0.48, hoseCoilLayers: 2, hasSprayNozzle: true, crankAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Spool',
      values: { colorway: 'coastal_teal', reelWidth: 0.36, hoseCoilLayers: 1, hasSprayNozzle: false, crankAngle: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Heavy Sunburst Cart Reel',
      values: { colorway: 'sunburst_citrus', reelWidth: 0.62, hoseCoilLayers: 3, hasSprayNozzle: true, crankAngle: 0.3, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Flow-Meter Active',
      values: { colorway: 'emerald_garden', reelWidth: 0.52, hoseCoilLayers: 2, hasSprayNozzle: true, crankAngle: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Coastal Bulk Spool',
      values: { colorway: 'coastal_teal', reelWidth: 0.56, hoseCoilLayers: 3, hasSprayNozzle: false, crankAngle: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_garden_watering_can',
    'outdoor_stone_faucet_post',
    'wooden_potting_bench',
    'terracotta_planter_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_garden', 'sunburst_citrus', 'coastal_teal'], 'emerald_garden');
  const reelWidth = clamp(options.reelWidth, 0.36, 0.62, 0.48);
  const hoseCoilLayers = clampInt(options.hoseCoilLayers, 1, 3, 2);
  const hasSprayNozzle = options.hasSprayNozzle !== undefined ? Boolean(options.hasSprayNozzle) : true;
  const crankAngle = clamp(options.crankAngle, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, reelWidth, hoseCoilLayers, hasSprayNozzle, crankAngle, nightMode, scale: scaleVal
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
    emerald_garden:  { hose: '#359E56', frame: '#EAE3D5', trim: '#2E5B42', rubber: '#2B313A', brass: '#D4A24C', steel: '#B8C4D0', led: '#00E5FF', trigger: '#D9483B' },
    sunburst_citrus: { hose: '#E5B429', frame: '#444E5A', trim: '#C95A2E', rubber: '#262B33', brass: '#D8A852', steel: '#C2CDD8', led: '#FF9E2C', trigger: '#E04F33' },
    coastal_teal:    { hose: '#2D9BA0', frame: '#F2EDE4', trim: '#2A4A68', rubber: '#2D343E', brass: '#CC8B4B', steel: '#B6C3CE', led: '#38E8C6', trigger: '#E06043' }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_garden;

  const S = scaleVal;
  const drumW = reelWidth * S;
  const drumHalfW = drumW * 0.5;
  const frameHalfW = drumHalfW + 0.056 * S;
  const rTube = 0.017 * S;
  const rHose = 0.0165 * S;
  const rDrum = 0.078 * S;
  const rFlange = rDrum + rHose * (1.0 + 3 * 1.88) + 0.024 * S;
  const rAxle = 0.020 * S;
  const footH = 0.032 * S;
  const skidHalfD = 0.225 * S;
  const axleY = footH + rFlange + 0.036 * S;
  const topHandleY = axleY + rFlange + 0.095 * S;
  const crankRadius = 0.115 * S;
  const rGauge = 0.036 * S;
  const rNozzle = 0.028 * S;
  const frontBarY = footH + 0.088 * S;
  const frontBarZ = skidHalfD - 0.030 * S;
  const rearBarY = footH + 0.072 * S;
  const rearBarZ = -skidHalfD + 0.030 * S;

  const L = strictLayout({
    S, drumW, drumHalfW, frameHalfW, rTube, rHose, rDrum, rFlange, rAxle,
    footH, skidHalfD, axleY, topHandleY, crankRadius, rGauge, rNozzle,
    frontBarY, frontBarZ, rearBarY, rearBarZ, hoseCoilLayers, hasSprayNozzle
  });

  const matHose = makeMat('mat_hose_rubber', 'primary_surface', {
    color: pal.hose, roughness: 0.44, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.35, weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_frame_paint', 'secondary_trim', {
    color: pal.frame, roughness: 0.36, metalness: 0.18, hdrMetalness: 0.42, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_accent_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.08,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.35
  });
  const matRubber = makeMat('mat_rubber_grip', 'stone_mineral', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.45
  });
  const matBrass = makeMat('mat_brass_fitting', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_axle', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matTrigger = makeMat('mat_nozzle_trigger', 'cloth_accent', {
    color: pal.trigger, roughness: 0.42, metalness: 0.06
  });
  const matFlowLed = makeMat('mat_flow_led', 'emissive_core', {
    color: pal.led, roughness: 0.14, metalness: 0.12,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.35
  });
  const matGaugeGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_garden;
    if (matByName.mat_hose_rubber) matByName.mat_hose_rubber.color.set(p.hose);
    if (matByName.mat_frame_paint) matByName.mat_frame_paint.color.set(p.frame);
    if (matByName.mat_accent_trim) matByName.mat_accent_trim.color.set(p.trim);
    if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
    if (matByName.mat_brass_fitting) matByName.mat_brass_fitting.color.set(p.brass);
    if (matByName.mat_steel_axle) matByName.mat_steel_axle.color.set(p.steel);
    if (matByName.mat_nozzle_trigger) matByName.mat_nozzle_trigger.color.set(p.trigger);
    if (matByName.mat_flow_led) {
      matByName.mat_flow_led.color.set(p.led);
      setDayEmissive(matByName.mat_flow_led, p.led, 0.18);
      setNightEmissive(matByName.mat_flow_led, p.led, 1.35);
    }
  });

  // 1. Primary A-Frame Tubular Stand & Carry Arch
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH, 0.082 * S, 0.012 * S, 2, 2.4));
  const hubBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S], [0.036 * S, -0.022 * S], [0.042 * S, -0.012 * S],
    [0.042 * S, 0.012 * S], [0.036 * S, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(14, 10)));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const fx = sx * L.frameHalfW;
    const skidPts = [
      [fx, L.footH + L.rTube * 0.6, L.skidHalfD],
      [fx, L.footH + L.rTube * 0.6, 0],
      [fx, L.footH + L.rTube * 0.6, -L.skidHalfD]
    ];
    const skidGeo = makeTaperedTube(skidPts, L.rTube, lodSeg(12, 8), lodSeg(10, 8), { capEnds: true });
    animGroup.add(makeMesh(`stand_skid_${tag}`, skidGeo, matFrame));
    skidGeo.dispose();

    const frontLegPts = [
      [fx, L.footH + L.rTube * 0.5, L.skidHalfD - 0.018 * S],
      [fx, L.axleY * 0.54, L.skidHalfD * 0.48],
      [fx, L.axleY, 0.008 * S]
    ];
    const fLegGeo = makeTaperedTube(frontLegPts, L.rTube, lodSeg(14, 10), lodSeg(10, 8), { capEnds: true });
    animGroup.add(makeMesh(`stand_leg_front_${tag}`, fLegGeo, matFrame));
    fLegGeo.dispose();

    const rearLegPts = [
      [fx, L.footH + L.rTube * 0.5, -L.skidHalfD + 0.018 * S],
      [fx, L.axleY * 0.54, -L.skidHalfD * 0.48],
      [fx, L.axleY, -0.008 * S]
    ];
    const rLegGeo = makeTaperedTube(rearLegPts, L.rTube, lodSeg(14, 10), lodSeg(10, 8), { capEnds: true });
    animGroup.add(makeMesh(`stand_leg_rear_${tag}`, rLegGeo, matFrame));
    rLegGeo.dispose();

    const hubBoss = makeMesh(`stand_hub_boss_${tag}`, hubBossGeo, matTrim);
    hubBoss.rotation.z = -Math.PI * 0.5;
    hubBoss.position.set(fx, L.axleY, 0);
    animGroup.add(hubBoss);

    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, L.footH * 0.5, sz * (L.skidHalfD - 0.032 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();
  hubBossGeo.dispose();

  // Top arched carry handle with ergonomic grip
  const handleArchPts = [
    [L.frameHalfW, L.axleY, 0],
    [L.frameHalfW, L.axleY + L.rFlange * 0.72, -0.024 * S],
    [L.frameHalfW * 0.76, L.topHandleY, -0.036 * S],
    [0, L.topHandleY + 0.010 * S, -0.038 * S],
    [-L.frameHalfW * 0.76, L.topHandleY, -0.036 * S],
    [-L.frameHalfW, L.axleY + L.rFlange * 0.72, -0.024 * S],
    [-L.frameHalfW, L.axleY, 0]
  ];
  const handleArchGeo = makeTaperedTube(handleArchPts, L.rTube * 0.92, lodSeg(26, 18), lodSeg(10, 8), { capEnds: true });
  const handleArchMesh = markNamedPart(makeMesh('stand_carry_arch', handleArchGeo, matFrame));
  animGroup.add(handleArchMesh);
  handleArchGeo.dispose();

  const gripHalfW = Math.min(L.drumHalfW * 0.52, 0.115 * S);
  const handleGripGeo = makeLatheProfile([
    [0, -gripHalfW], [L.rTube * 1.42, -gripHalfW], [L.rTube * 1.62, -gripHalfW * 0.82],
    [L.rTube * 1.56, -gripHalfW * 0.35], [L.rTube * 1.66, 0], [L.rTube * 1.56, gripHalfW * 0.35],
    [L.rTube * 1.62, gripHalfW * 0.82], [L.rTube * 1.42, gripHalfW], [0, gripHalfW]
  ], lodSeg(14, 10));
  const handleGrip = markNamedPart(makeMesh('stand_carry_grip', handleGripGeo, matRubber));
  handleGrip.rotation.z = -Math.PI * 0.5;
  handleGrip.position.set(0, L.topHandleY + 0.008 * S, -0.038 * S);
  animGroup.add(handleGrip);
  handleGripGeo.dispose();

  // Front & rear crossbars + hose guide roller + front badge plate
  animGroup.add(makeStrutBetween('stand_front_crossbar', [-L.frameHalfW, L.frontBarY, L.frontBarZ], [L.frameHalfW, L.frontBarY, L.frontBarZ], L.rTube * 0.88, matFrame, { embed: 0.015 * S }));
  animGroup.add(makeStrutBetween('stand_rear_crossbar', [-L.frameHalfW, L.rearBarY, L.rearBarZ], [L.frameHalfW, L.rearBarY, L.rearBarZ], L.rTube * 0.88, matFrame, { embed: 0.015 * S }));
  animGroup.add(makeStrutBetween('stand_rear_upper_brace', [-L.frameHalfW, L.axleY * 0.62, -L.skidHalfD * 0.42], [L.frameHalfW, L.axleY * 0.62, -L.skidHalfD * 0.42], L.rTube * 0.72, matTrim, { embed: 0.015 * S }));

  const rollerHalfW = L.drumHalfW * 0.58;
  const rollerGeo = makeLatheProfile([
    [0, -rollerHalfW], [0.024 * S, -rollerHalfW], [0.024 * S, -rollerHalfW * 0.86],
    [0.018 * S, -rollerHalfW * 0.80], [0.018 * S, rollerHalfW * 0.80],
    [0.024 * S, rollerHalfW * 0.86], [0.024 * S, rollerHalfW], [0, rollerHalfW]
  ], lodSeg(14, 10));
  const frontRoller = markNamedPart(makeMesh('hose_guide_roller', rollerGeo, matBrass));
  frontRoller.rotation.z = -Math.PI * 0.5;
  frontRoller.position.set(0, L.frontBarY, L.frontBarZ);
  animGroup.add(frontRoller);
  rollerGeo.dispose();

  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.052 * S, 0.018 * S, 0.006 * S, 2, 2.4));
  const badgePlate = markNamedPart(makeMesh('front_brand_plate', badgePlateGeo, matTrim));
  badgePlate.position.set(0, L.frontBarY - 0.036 * S, L.frontBarZ + 0.012 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_hose_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#233B30';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#7CE6FF';
    ctx2d.beginPath();
    ctx2d.moveTo(42, 24);
    ctx2d.bezierCurveTo(58, 52, 58, 88, 42, 92);
    ctx2d.bezierCurveTo(26, 88, 26, 52, 42, 24);
    ctx2d.fill();
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AQUAFLOW', w * 0.60, h * 0.52, w * 0.62);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('front_brand_decal', badgePlate, matBrandDecal, [0.122 * S, 0.042 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Left-Side Brass Water Inlet Manifold, Shutoff Valve & Pressure Gauge (Hero Asymmetry)
  const manifoldX = L.frameHalfW + 0.034 * S;
  const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.072 * S, 0.074 * S, 0.010 * S, 2, 2.4));
  const manifoldMesh = markNamedPart(makeMesh('water_inlet_manifold', manifoldGeo, matBrass));
  manifoldMesh.position.set(manifoldX, L.axleY, 0);
  animGroup.add(manifoldMesh);
  manifoldGeo.dispose();

  const inletTapGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.022 * S], [0.028 * S, 0.026 * S],
    [0.028 * S, 0.044 * S], [0.021 * S, 0.048 * S], [0.021 * S, 0.072 * S], [0, 0.072 * S]
  ], lodSeg(12, 8));
  const inletTap = markNamedPart(makeMesh('brass_inlet_coupling', inletTapGeo, matBrass));
  inletTap.rotation.x = -Math.PI * 0.5;
  inletTap.position.set(manifoldX, L.axleY, -0.028 * S);
  animGroup.add(inletTap);
  inletTapGeo.dispose();

  // Brass T-handle shutoff valve on top of manifold
  animGroup.add(makeStrutBetween('valve_stem', [manifoldX, L.axleY + 0.025 * S, 0], [manifoldX, L.axleY + 0.072 * S, 0], 0.011 * S, matSteel, { embed: 0.008 * S }));
  const valveHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.084 * S, 0.007 * S, 2, 2.2));
  const valveHandle = markNamedPart(makeMesh('shutoff_valve_handle', valveHandleGeo, matTrigger));
  valveHandle.position.set(manifoldX, L.axleY + 0.078 * S, 0);
  animGroup.add(valveHandle);
  valveHandleGeo.dispose();

  // Pressure gauge on front face of manifold
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [L.rGauge, 0], [L.rGauge * 1.04, 0.010 * S],
    [L.rGauge, 0.024 * S], [L.rGauge * 0.88, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(16, 12));
  const gaugeBezel = markNamedPart(makeMesh('pressure_gauge_bezel', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(manifoldX, L.axleY, 0.032 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_pressure_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F7F3E9';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#38A85A';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 0.78, Math.PI * 1.68);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D9483B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.68, Math.PI * 2.18);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#222831';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(-0.65) * rad * 0.68, cy + Math.sin(-0.65) * rad * 0.68);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 13, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#222831';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAR', cx, cy + rad * 0.44, rad * 0.9);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.08 });
  mountSurfaceDecal('pressure_gauge_dial', gaugeBezel, matGaugeDecal, [L.rGauge * 1.66, L.rGauge * 1.66], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const gaugeGlowRing = makeMesh('pressure_gauge_led_ring', new THREE.TorusGeometry(L.rGauge * 0.88, 0.0042 * S, 8, 18), matFlowLed, false);
  gaugeGlowRing.position.set(manifoldX, L.axleY, 0.059 * S);
  animGroup.add(gaugeGlowRing);

  const gaugeLens = makeMesh('pressure_gauge_lens', new THREE.SphereGeometry(L.rGauge * 0.86, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.38), matGaugeGlass, false);
  gaugeLens.rotation.x = Math.PI * 0.5;
  gaugeLens.scale.set(1, 0.42, 1);
  gaugeLens.position.set(manifoldX, L.axleY, 0.056 * S);
  animGroup.add(gaugeLens);

  // 3. Articulated Spool & Side Crank (`lever_pivot` — Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.axleY, 0], {
    role: 'reel_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    defaultOpenRatio: crankAngle
  }));
  const reelOffset = makeOffsetGroup(leverPivot, 'reel_spin_offset', { rot: [crankAngle * Math.PI * 1.5, 0, 0] });

  // Center steel axle running through hubs
  const axleHalfW = L.frameHalfW + 0.022 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleHalfW], [L.rAxle, -axleHalfW], [L.rAxle, axleHalfW], [0, axleHalfW]
  ], lodSeg(12, 8));
  const axleMesh = makeMesh('reel_steel_axle', axleGeo, matSteel);
  axleMesh.rotation.z = -Math.PI * 0.5;
  reelOffset.add(axleMesh);
  axleGeo.dispose();

  // Ribbed spool drum core
  const drumGeo = makeLatheProfile([
    [0, -L.drumHalfW], [L.rDrum, -L.drumHalfW],
    [L.rDrum * 1.04, -L.drumHalfW * 0.55], [L.rDrum * 0.98, 0],
    [L.rDrum * 1.04, L.drumHalfW * 0.55], [L.rDrum, L.drumHalfW], [0, L.drumHalfW]
  ], lodSeg(18, 12));
  const drumMesh = markNamedPart(makeMesh('reel_drum_core', drumGeo, matTrim));
  drumMesh.rotation.z = -Math.PI * 0.5;
  reelOffset.add(drumMesh);
  drumGeo.dispose();

  // Left & right sculpted spool side flanges with radial spokes & brass rivets
  const flangeThick = 0.022 * S;
  const flangeGeo = makeLatheProfile([
    [0, -flangeThick * 0.5], [L.rFlange * 0.96, -flangeThick * 0.5],
    [L.rFlange, -flangeThick * 0.22], [L.rFlange, flangeThick * 0.22],
    [L.rFlange * 0.96, flangeThick * 0.5], [L.rDrum * 1.15, flangeThick * 0.34],
    [L.rDrum * 1.05, flangeThick * 0.5], [0, flangeThick * 0.5]
  ], lodSeg(22, 16));
  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.rFlange * 0.72, 0.024 * S, 0.005 * S, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const fx = sx * (L.drumHalfW + flangeThick * 0.38);
    const flange = markNamedPart(makeMesh(`reel_flange_${tag}`, flangeGeo, matFrame));
    flange.rotation.z = -Math.PI * 0.5;
    flange.position.set(fx, 0, 0);
    reelOffset.add(flange);

    for (let k = 0; k < 6; k++) {
      const ang = (k / 6) * Math.PI * 2;
      const spoke = makeMesh(`reel_spoke_${tag}_${k + 1}`, spokeGeo, matTrim);
      spoke.position.set(fx + sx * 0.007 * S, Math.cos(ang) * (L.rFlange * 0.52), Math.sin(ang) * (L.rFlange * 0.52));
      spoke.rotation.x = ang;
      reelOffset.add(spoke);

      const riv = makeMesh(`reel_rivet_${tag}_${k + 1}`, rivetGeo, matBrass);
      riv.position.set(fx + sx * (flangeThick * 0.52), Math.cos(ang) * (L.rFlange * 0.88), Math.sin(ang) * (L.rFlange * 0.88));
      reelOffset.add(riv);
    }
  }
  flangeGeo.dispose();
  spokeGeo.dispose();
  rivetGeo.dispose();

  // Helical coiled garden hose layers (`1..3` via `hoseCoilLayers`)
  const usableW = Math.max(0.12 * S, L.drumW - L.rHose * 2.15);
  const turnsPerLayer = Math.max(4, Math.floor(usableW / (L.rHose * 2.02)));
  let outerCoilRadius = L.rDrum + L.rHose * 0.98;

  for (let layerIdx = 0; layerIdx < L.hoseCoilLayers; layerIdx++) {
    const rCoil = L.rDrum + L.rHose * (0.98 + layerIdx * 1.86);
    outerCoilRadius = rCoil;
    const sampleCount = turnsPerLayer * 12;
    const pts = [];
    const dir = layerIdx % 2 === 0 ? 1 : -1;
    for (let i = 0; i <= sampleCount; i++) {
      const u = i / sampleCount;
      const x = dir * (-usableW * 0.5 + u * usableW);
      const theta = u * turnsPerLayer * Math.PI * 2 + layerIdx * 0.85;
      pts.push([x, Math.cos(theta) * rCoil, Math.sin(theta) * rCoil]);
    }
    const coilGeo = makeTaperedTube(pts, L.rHose, lodSeg(turnsPerLayer * 12, 42), lodSeg(8, 6), { capEnds: true });
    const coilMesh = markNamedPart(makeMesh(`hose_coil_layer_${layerIdx + 1}`, coilGeo, matHose));
    reelOffset.add(coilMesh);
    coilGeo.dispose();
  }

  // Brass hose collar clamp on outer coil
  const clampBandGeo = new THREE.TorusGeometry(L.rHose * 1.14, 0.0045 * S, 6, 12);
  const clampBand = makeMesh('hose_outer_clamp', clampBandGeo, matBrass);
  clampBand.position.set(usableW * 0.25, -outerCoilRadius, 0);
  clampBand.rotation.y = Math.PI * 0.5;
  reelOffset.add(clampBand);
  clampBandGeo.dispose();

  // Right-side winding crank arm & free-spinning knob (`-X` side)
  const crankBaseX = -(L.frameHalfW + 0.022 * S);
  const crankArmPts = [
    [crankBaseX, 0, 0],
    [crankBaseX - 0.032 * S, 0, 0],
    [crankBaseX - 0.038 * S, L.crankRadius * 0.55, 0.010 * S],
    [crankBaseX - 0.034 * S, L.crankRadius, 0]
  ];
  const crankArmGeo = makeTaperedTube(crankArmPts, 0.0115 * S, lodSeg(14, 10), lodSeg(8, 6), { capEnds: true });
  const crankArm = markNamedPart(makeMesh('reel_crank_arm', crankArmGeo, matSteel));
  reelOffset.add(crankArm);
  crankArmGeo.dispose();

  const crankKnobGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.020 * S, 0.016 * S], [0.017 * S, 0.048 * S],
    [0.021 * S, 0.072 * S], [0.015 * S, 0.084 * S], [0, 0.084 * S]
  ], lodSeg(12, 10));
  const crankKnob = markNamedPart(makeMesh('reel_crank_knob', crankKnobGeo, matRubber));
  crankKnob.rotation.z = Math.PI * 0.5;
  crankKnob.position.set(crankBaseX - 0.030 * S, L.crankRadius, 0);
  reelOffset.add(crankKnob);
  crankKnobGeo.dispose();

  const crankCap = makeMesh('reel_crank_brass_cap', new THREE.SphereGeometry(0.013 * S, 10, 8), matBrass);
  crankCap.position.set(crankBaseX - 0.114 * S, L.crankRadius, 0);
  reelOffset.add(crankCap);

  // 4. Docked Pistol-Grip Spray Nozzle, Holster Clip & Swooping Leader Hose
  const holsterX = -(L.frameHalfW - 0.020 * S);
  const holsterY = L.frontBarY + 0.048 * S;
  const holsterZ = L.frontBarZ + 0.018 * S;

  if (L.hasSprayNozzle) {
    const clipPts = [
      [-0.026 * S, 0.016 * S], [-0.018 * S, 0.016 * S], [-0.016 * S, -0.014 * S],
      [0.016 * S, -0.014 * S], [0.018 * S, 0.016 * S], [0.026 * S, 0.016 * S],
      [0.026 * S, -0.024 * S], [-0.026 * S, -0.024 * S]
    ];
    const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clipPts, 0.028 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
    const holsterClip = markNamedPart(makeMesh('nozzle_holster_clip', clipGeo, matTrim));
    holsterClip.position.set(holsterX, L.frontBarY + 0.022 * S, L.frontBarZ + 0.008 * S);
    animGroup.add(holsterClip);
    clipGeo.dispose();

    // Leader hose sweeping from spool underside over front roller into nozzle quick-connect
    const leaderPts = [
      [-usableW * 0.34, L.axleY - outerCoilRadius + 0.006 * S, 0.020 * S],
      [-usableW * 0.36, L.frontBarY + 0.024 * S, L.frontBarZ * 0.62],
      [holsterX + 0.032 * S, L.frontBarY + 0.028 * S, L.frontBarZ + 0.010 * S],
      [holsterX, L.frontBarY - 0.008 * S, L.frontBarZ + 0.026 * S],
      [holsterX, holsterY - 0.018 * S, holsterZ + 0.012 * S]
    ];
    const leaderGeo = makeTaperedTube(leaderPts, L.rHose * 0.96, lodSeg(24, 16), lodSeg(8, 6), { capEnds: true });
    const leaderMesh = markNamedPart(makeMesh('hose_leader_sweep', leaderGeo, matHose));
    animGroup.add(leaderMesh);
    leaderGeo.dispose();

    // Brass quick-connect coupling at nozzle grip base
    const quickConnGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.023 * S, 0.014 * S], [0.023 * S, 0.030 * S],
      [0.018 * S, 0.038 * S], [0, 0.038 * S]
    ], lodSeg(12, 8));
    const quickConn = makeMesh('nozzle_quick_connect', quickConnGeo, matBrass);
    quickConn.position.set(holsterX, holsterY - 0.024 * S, holsterZ + 0.010 * S);
    animGroup.add(quickConn);
    quickConnGeo.dispose();

    // Ergonomic angled pistol grip
    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.105 * S, 0.044 * S, 0.011 * S, 2, 2.3));
    const nozzleGrip = markNamedPart(makeMesh('spray_nozzle_grip', gripGeo, matRubber));
    nozzleGrip.position.set(holsterX, holsterY + 0.056 * S, holsterZ + 0.002 * S);
    nozzleGrip.rotation.x = -0.22;
    animGroup.add(nozzleGrip);
    gripGeo.dispose();

    // Contoured spray barrel
    const barrelGeo = makeLatheProfile([
      [0, -0.042 * S], [0.020 * S, -0.042 * S], [0.024 * S, -0.018 * S],
      [0.022 * S, 0.036 * S], [L.rNozzle * 0.96, 0.058 * S], [L.rNozzle * 0.96, 0.072 * S], [0, 0.072 * S]
    ], lodSeg(14, 10));
    const nozzleBarrel = markNamedPart(makeMesh('spray_nozzle_barrel', barrelGeo, matTrim));
    nozzleBarrel.rotation.x = Math.PI * 0.5;
    nozzleBarrel.position.set(holsterX, holsterY + 0.112 * S, holsterZ + 0.014 * S);
    animGroup.add(nozzleBarrel);
    barrelGeo.dispose();

    // Multi-pattern scalloped dial head + glowing flow-ready ring
    const dialPts = makeCogPoints(8, L.rNozzle * 1.18, L.rNozzle * 0.98, 0.55);
    const dialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(dialPts, 0.026 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
    const dialHead = markNamedPart(makeMesh('spray_nozzle_dial', dialGeo, matBrass));
    dialHead.position.set(holsterX, holsterY + 0.112 * S, holsterZ + 0.088 * S);
    animGroup.add(dialHead);
    dialGeo.dispose();

    const nozzleLedRing = makeMesh('spray_nozzle_flow_ring', new THREE.TorusGeometry(L.rNozzle * 0.72, 0.0048 * S, 8, 16), matFlowLed, false);
    nozzleLedRing.position.set(holsterX, holsterY + 0.112 * S, holsterZ + 0.102 * S);
    animGroup.add(nozzleLedRing);

    // Squeeze trigger
    const trigPts = [
      [-0.008 * S, 0.036 * S], [0.008 * S, 0.036 * S],
      [0.010 * S, -0.032 * S], [0.002 * S, -0.042 * S], [-0.008 * S, -0.030 * S]
    ];
    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trigPts, 0.016 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }));
    const triggerMesh = markNamedPart(makeMesh('spray_nozzle_trigger', trigGeo, matTrigger));
    triggerMesh.position.set(holsterX, holsterY + 0.064 * S, holsterZ + 0.032 * S);
    triggerMesh.rotation.x = 0.24;
    animGroup.add(triggerMesh);
    trigGeo.dispose();
  }

  // 5. Standard Sockets & Colliders
  addSocket('top_stack', animGroup, [0, L.topHandleY + 0.036 * S, -0.038 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [holsterX, holsterY + 0.040 * S, holsterZ + 0.014 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('custom_water_inlet', animGroup, [manifoldX, L.axleY, -0.100 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  if (L.hasSprayNozzle) {
    addSocket('custom_nozzle_muzzle', animGroup, [holsterX, holsterY + 0.112 * S, holsterZ + 0.108 * S], [0, 0, 0], {
      accepts: ['vfx_muzzle']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_hose_reel_body',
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