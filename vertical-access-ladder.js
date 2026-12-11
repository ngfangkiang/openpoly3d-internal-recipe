// Asset: vertical_access_ladder | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Industrial Caged Access Ladder + Hinged Security Gate
export const meta = {
  id: 'vertical_access_ladder',
  name: 'Vertical Access Ladder',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'climbable_access', 'openable_gate', 'customizable_colorway'],
  sceneTags: ['industrial', 'ladder', 'access', 'safety_cage', 'hazard', 'trigger', 'facility'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front climbing zone in front of lower security gate for warning cones or status markers',
    top_stack: 'Top landing rail zone for rooftop hatch or utility attachment',
    slot_1: 'Upper rail mount for secondary facility signage or sensor module'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'galvanized_steel', 'hazard_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ladderHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.4,
      max: 4.0,
      step: 0.2
    },
    hasSafetyCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSafetyBeacon: {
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
      label: 'OSHA Yellow Caged Ladder',
      values: { colorway: 'safety_yellow', accentColor: '', ladderHeight: 3.2, hasSafetyCage: true, hasSafetyBeacon: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Bare Service Ladder',
      values: { colorway: 'galvanized_steel', accentColor: '', ladderHeight: 2.4, hasSafetyCage: false, hasSafetyBeacon: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Open Roof Access',
      values: { colorway: 'safety_yellow', accentColor: '', ladderHeight: 4.0, hasSafetyCage: true, hasSafetyBeacon: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Emergency Access',
      values: { colorway: 'hazard_red', accentColor: '#FF9E2C', ladderHeight: 3.4, hasSafetyCage: true, hasSafetyBeacon: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Galvanized Beacon Ladder',
      values: { colorway: 'galvanized_steel', accentColor: '#00E5FF', ladderHeight: 3.0, hasSafetyCage: false, hasSafetyBeacon: true, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'rooftop_access_hatch',
    'industrial_safety_gate',
    'wall_emergency_switch',
    'hazard_caution_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'galvanized_steel', 'hazard_red'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ladderHeight = clamp(options.ladderHeight, 2.4, 4.0, 3.2);
  const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
  const hasSafetyBeacon = options.hasSafetyBeacon !== undefined ? Boolean(options.hasSafetyBeacon) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, ladderHeight, hasSafetyCage, hasSafetyBeacon, openAmount, nightMode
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
    safety_yellow:    { primary: '#E8A828', steel: '#3A414A', bolt: '#B8C4D0', grip: '#2B3038', handle: '#D94136', beacon: '#FF9E2C' },
    galvanized_steel: { primary: '#9AA6B4', steel: '#454E59', bolt: '#CFD8E3', grip: '#2E333B', handle: '#E8A828', beacon: '#00E5FF' },
    hazard_red:       { primary: '#C93B4B', steel: '#343A43', bolt: '#B8C4D0', grip: '#262B33', handle: '#F2B83B', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const railHalfX = 0.25;
  const railW = 0.048;
  const railD = 0.072;
  const footH = 0.038;
  const standoffD = 0.24;
  const rungCount = Math.max(7, Math.round((ladderHeight - 0.36) / 0.30));
  const rungStep = (ladderHeight - 0.34) / Math.max(1, rungCount - 1);
  const gateBotY = 0.34;
  const gateH = 1.18;
  const gateW = railHalfX * 2 + railW * 0.92;
  const gateD = 0.042;
  const gateZ = railD * 0.5 + 0.032;
  const gateHingeX = -railHalfX - railW * 0.36;
  const cageStartY = Math.max(gateBotY + gateH + 0.22, ladderHeight * 0.50);
  const cageTopY = ladderHeight + 0.62;
  const cageHoopCount = ladderHeight >= 3.4 ? 4 : 3;
  const cageDepthZ = 0.64;
  const cageHalfW = 0.37;
  const walkTopY = ladderHeight + 0.86;
  const smoothVal = roleProfile.smoothness || 2.5;

  const L = strictLayout({
    ladderH: ladderHeight,
    railHalfX,
    railW,
    railD,
    footH,
    standoffD,
    rungCount,
    rungStep,
    gateBotY,
    gateH,
    gateW,
    gateD,
    gateZ,
    gateHingeX,
    cageStartY,
    cageTopY,
    cageHoopCount,
    cageDepthZ,
    cageHalfW,
    walkTopY,
    rRung: 0.017,
    rWalkTube: 0.022,
    rBolt: 0.011,
    rHoop: 0.015,
    rConduit: 0.013,
    rBeacon: 0.046
  });

  const matPrimary = makeMat('mat_ladder_primary', 'primary_surface', {
    color: pal.primary,
    roughness: 0.44,
    metalness: 0.26,
    hdrMetalness: 0.64,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_ladder_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matBolt = makeMat('mat_ladder_bolt', 'metal_hardware', {
    color: pal.bolt,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_ladder_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matHandle = makeMat('mat_ladder_handle', 'secondary_trim', {
    color: pal.handle,
    roughness: 0.46,
    metalness: 0.08
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_ladder_primary) matByName.mat_ladder_primary.color.set(p.primary);
    if (matByName.mat_ladder_steel) matByName.mat_ladder_steel.color.set(p.steel);
    if (matByName.mat_ladder_bolt) matByName.mat_ladder_bolt.color.set(p.bolt);
    if (matByName.mat_ladder_grip) matByName.mat_ladder_grip.color.set(p.grip);
    if (matByName.mat_ladder_handle) matByName.mat_ladder_handle.color.set(p.handle);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.55);
    }
  });

  // 1. Floor Base Footplates & Heavy Anchor Bolts
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, L.footH, 0.165, 0.009, 2, smoothVal));
  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt, 0], [L.rBolt, 0.014], [L.rBolt * 0.72, 0.018], [0, 0.018]
  ], 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const fx = sgn * L.railHalfX;
    const foot = markNamedPart(makeMesh(`ladder_foot_${tag}`, footGeo, matSteel));
    foot.position.set(fx, L.footH * 0.5, 0);
    animGroup.add(foot);

    for (const bx of [-0.046, 0.046]) {
      for (const bz of [-0.052, 0.052]) {
        const bolt = makeMesh(`foot_bolt_${tag}_${bx > 0 ? 'i' : 'o'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matBolt);
        bolt.position.set(fx + bx, L.footH - 0.002, bz);
        animGroup.add(bolt);
      }
    }
  }
  footGeo.dispose();

  // 2. Main Side Stringer Rails + Top Curved Walkthrough Extensions
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.ladderH - L.footH * 0.5, L.railD, 0.010, 2, smoothVal));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.016, 0.052, L.railD + 0.016, 0.008, 1, 2.6));
  const returnPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.14, 0.022, 0.006, 1, 2.6));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rx = sgn * L.railHalfX;
    const rail = markNamedPart(makeMesh(`side_rail_${tag}`, railGeo, matPrimary));
    rail.position.set(rx, L.footH * 0.5 + (L.ladderH - L.footH * 0.5) * 0.5, 0);
    animGroup.add(rail);

    const topCollar = makeMesh(`rail_top_collar_${tag}`, collarGeo, matSteel);
    topCollar.position.set(rx, L.ladderH - 0.012, 0);
    animGroup.add(topCollar);

    const walkPts = [
      [rx, L.ladderH - 0.04, 0],
      [rx, L.ladderH + 0.42, 0.01],
      [rx, L.walkTopY - 0.08, -0.04],
      [rx, L.walkTopY, -0.15],
      [rx, L.walkTopY - 0.14, -L.standoffD - 0.06],
      [rx, L.ladderH + 0.12, -L.standoffD - 0.06],
      [rx, L.ladderH - 0.02, -L.standoffD]
    ];
    const walkGeo = makeTaperedTube(walkPts, L.rWalkTube, 20, 10, { capEnds: true });
    const walkMesh = markNamedPart(makeMesh(`walkthrough_rail_${tag}`, walkGeo, matPrimary));
    animGroup.add(walkMesh);
    walkGeo.dispose();

    const retPlate = makeMesh(`walkthrough_anchor_${tag}`, returnPlateGeo, matSteel);
    retPlate.position.set(rx, L.ladderH - 0.02, -L.standoffD - 0.01);
    animGroup.add(retPlate);
  }
  railGeo.dispose();
  collarGeo.dispose();
  returnPlateGeo.dispose();

  // 3. Anti-Slip Rungs & Outer Side Rivet Bosses
  const rungSpan = L.railHalfX * 2 + 0.018;
  const rungGeo = makeRoundedBox(rungSpan, L.rRung * 1.9, L.rRung * 2.1, 0.007, 1, 2.4);
  const gripGeo = makeRoundedBox(L.railHalfX * 1.56, L.rRung * 2.15, L.rRung * 2.35, 0.006, 1, 2.4);
  const rungBossGeo = makeLatheProfile([
    [0, 0], [0.021, 0], [0.021, 0.012], [0.016, 0.016], [0, 0.016]
  ], 8);

  for (let i = 0; i < L.rungCount; i++) {
    const ry = 0.24 + i * L.rungStep;
    const rung = makeMesh(`ladder_rung_${i + 1}`, rungGeo, matBolt);
    rung.position.set(0, ry, 0);
    animGroup.add(rung);

    const grip = makeMesh(`rung_grip_${i + 1}`, gripGeo, matGrip);
    grip.position.set(0, ry, 0);
    animGroup.add(grip);

    for (const sgn of [-1, 1]) {
      const boss = makeMesh(`rung_boss_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, rungBossGeo, matSteel);
      boss.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      boss.position.set(sgn * (L.railHalfX + L.railW * 0.5 - 0.004), ry, 0);
      animGroup.add(boss);
    }
  }
  rungGeo.dispose();
  gripGeo.dispose();
  rungBossGeo.dispose();

  // 4. Heavy Wall Standoff Brackets & Rear Anchor Plates (Back-3/4 Polish)
  const bracketCount = L.ladderH >= 3.4 ? 4 : 3;
  const wallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.16, 0.024, 0.007, 1, 2.6));
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.088, L.standoffD * 0.72, 0.005, 1, 2.6));

  for (let b = 0; b < bracketCount; b++) {
    const t = b / Math.max(1, bracketCount - 1);
    const by = 0.48 + t * (L.ladderH - 0.86);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const bx = sgn * L.railHalfX;

      makeStrutBetween(
        `wall_standoff_${b + 1}_${tag}`,
        [bx, by, -L.railD * 0.35],
        [bx, by, -L.standoffD],
        0.018,
        matSteel,
        { embed: 0.016, radialSeg: 8, parent: animGroup }
      );

      const gusset = makeMesh(`wall_gusset_${b + 1}_${tag}`, gussetGeo, matSteel);
      gusset.position.set(bx, by - 0.036, -L.standoffD * 0.58);
      animGroup.add(gusset);

      const plate = markNamedPart(makeMesh(`wall_plate_${b + 1}_${tag}`, wallPlateGeo, matSteel));
      plate.position.set(bx, by - 0.015, -L.standoffD - 0.008);
      animGroup.add(plate);

      for (const py of [-0.048, 0.048]) {
        const wBolt = makeMesh(`wall_bolt_${b + 1}_${tag}_${py > 0 ? 't' : 'b'}`, boltGeo, matBolt);
        wBolt.rotation.x = Math.PI * 0.5;
        wBolt.position.set(bx, by - 0.015 + py, -L.standoffD + 0.003);
        animGroup.add(wBolt);
      }
    }
  }
  wallPlateGeo.dispose();
  gussetGeo.dispose();
  boltGeo.dispose();

  // 5. Hinged Lower Security Access Gate (`door_l_pivot` -> `gate_open_offset`)
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.045], [0.019, -0.045], [0.019, 0.045], [0, 0.045]
  ], 10);
  for (const [hi, hy] of [[1, L.gateBotY + 0.16], [2, L.gateBotY + L.gateH - 0.16]]) {
    const barrel = makeMesh(`gate_hinge_barrel_${hi}`, hingeBarrelGeo, matBolt);
    barrel.position.set(L.gateHingeX, hy, L.gateZ);
    animGroup.add(barrel);

    makeStrutBetween(
      `gate_hinge_bridge_${hi}`,
      [-L.railHalfX, hy, L.railD * 0.32],
      [L.gateHingeX, hy, L.gateZ],
      0.014,
      matSteel,
      { embed: 0.014, radialSeg: 8, parent: animGroup }
    );
  }
  hingeBarrelGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.gateHingeX, L.gateBotY, L.gateZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const gateOffset = makeOffsetGroup(doorPivot, 'gate_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const gateCenterX = L.gateW * 0.5 + 0.014;
  const gateCenterY = L.gateH * 0.5;
  const gateShieldGeo = makeRecessedPanel(L.gateW, L.gateH, L.gateD, 0.052, 0.018, 0.008, { upAxis: '+z' });
  const gateShield = markNamedPart(makeMesh('security_gate_shield', gateShieldGeo, matPrimary));
  gateShield.position.set(gateCenterX, gateCenterY, 0);
  gateOffset.add(gateShield);
  gateShieldGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gateW - 0.12, 0.036, 0.016, 0.005, 1, 2.6));
  for (const [ri, ry] of [[1, 0.16], [2, L.gateH - 0.16]]) {
    const rib = makeMesh(`gate_stiffener_${ri}`, ribGeo, matSteel);
    rib.position.set(gateCenterX, ry, L.gateD * 0.5 + 0.004);
    gateOffset.add(rib);
  }
  ribGeo.dispose();

  // Gate Latch Housing, High-Contrast Handle, Padlock & Status LED
  const latchBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.145, 0.052, 0.009, 1, 2.6));
  const latchBox = markNamedPart(makeMesh('gate_latch_housing', latchBoxGeo, matSteel));
  latchBox.position.set(L.gateW - 0.022, gateCenterY, L.gateD * 0.5 + 0.016);
  gateOffset.add(latchBox);
  latchBoxGeo.dispose();

  const handlePts = [
    [L.gateW - 0.062, gateCenterY + 0.075, L.gateD * 0.5],
    [L.gateW - 0.062, gateCenterY + 0.075, L.gateD * 0.5 + 0.068],
    [L.gateW - 0.062, gateCenterY - 0.075, L.gateD * 0.5 + 0.068],
    [L.gateW - 0.062, gateCenterY - 0.075, L.gateD * 0.5]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.013, 14, 8, { capEnds: true });
  const gateHandle = markNamedPart(makeMesh('gate_pull_handle', handleGeo, matHandle));
  gateOffset.add(gateHandle);
  handleGeo.dispose();

  const lockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.058, 0.028, 0.007, 1, 2.6));
  const lockBody = makeMesh('gate_padlock_body', lockBodyGeo, matBolt);
  lockBody.position.set(L.gateW - 0.012, gateCenterY - 0.088, L.gateD * 0.5 + 0.036);
  gateOffset.add(lockBody);
  lockBodyGeo.dispose();

  const lockLed = makeMesh('gate_lock_led', makeFaceted(new THREE.OctahedronGeometry(0.013, 0)), matBeacon, false);
  lockLed.position.set(L.gateW - 0.022, gateCenterY + 0.044, L.gateD * 0.5 + 0.044);
  gateOffset.add(lockLed);

  // Hazard Signage Canvas Decal on Gate Shield
  const matSignDecal = makeCanvasDecal('mat_ladder_hazard_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);

    // Top & bottom yellow/black hazard stripes
    const stripeH = 38;
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, stripeH);
    ctx2d.fillRect(0, h - stripeH, w, stripeH);
    ctx2d.fillStyle = '#1B1F24';
    for (let sx = -40; sx < w + 40; sx += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 22, 0);
      ctx2d.lineTo(sx + 4, stripeH);
      ctx2d.lineTo(sx - 18, stripeH);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - stripeH);
      ctx2d.lineTo(sx + 22, h - stripeH);
      ctx2d.lineTo(sx + 4, h);
      ctx2d.lineTo(sx - 18, h);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, stripeH + 10, w - 28, h - stripeH * 2 - 20);

    // Warning triangle emblem
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.moveTo(86, 66);
    ctx2d.lineTo(132, 148);
    ctx2d.lineTo(40, 148);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1B1F24';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('!', 86, 138, 40);

    // Crisp typography with explicit maxWidth
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.textAlign = 'left';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('CAUTION', 156, 108, 326);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('AUTHORIZED ACCESS ONLY', 156, 148, 326);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('SEC-04 // VERTICAL ROOF', 156, 186, 326);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('gate_hazard_sign', gateShield, matSignDecal, [L.gateW * 0.78, 0.24], {
    face: '+z',
    offsetUV: [0, 0.14],
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: gateOffset
  });

  // 6. Optional Upper OSHA Safety Cage (Structure Knob: hasSafetyCage)
  if (hasSafetyCage) {
    const hoopYs = [];
    for (let h = 0; h < L.cageHoopCount; h++) {
      const t = h / Math.max(1, L.cageHoopCount - 1);
      const hy = L.cageStartY + t * (L.cageTopY - L.cageStartY);
      const flare = h === 0 ? 1.12 : 1.0;
      const hw = L.cageHalfW * flare;
      const hd = L.cageDepthZ * flare;
      hoopYs.push({ y: hy, hw, hd });

      const hoopPts = [
        [-L.railHalfX + 0.01, hy, 0.01],
        [-hw, hy, hd * 0.28],
        [-hw * 0.88, hy, hd * 0.78],
        [-hw * 0.42, hy, hd],
        [0, hy, hd * 1.04],
        [hw * 0.42, hy, hd],
        [hw * 0.88, hy, hd * 0.78],
        [hw, hy, hd * 0.28],
        [L.railHalfX - 0.01, hy, 0.01]
      ];
      const hoopGeo = makeTaperedTube(hoopPts, L.rHoop, 22, 8, { profile: 'strap', aspect: 1.85, capEnds: true });
      const hoopMesh = markNamedPart(makeMesh(`safety_cage_hoop_${h + 1}`, hoopGeo, matPrimary));
      animGroup.add(hoopMesh);
      hoopGeo.dispose();
    }

    // 3 Vertical Cage Ribs connecting all hoops with bolted gusset collars
    const ribSpecs = [
      { tag: 'l', uX: -0.84, uZ: 0.78 },
      { tag: 'c', uX: 0.0,   uZ: 1.04 },
      { tag: 'r', uX: 0.84,  uZ: 0.78 }
    ];
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.056, 0.034, 0.005, 1, 2.5));

    for (const rs of ribSpecs) {
      const ribPts = hoopYs.map((hp) => [rs.uX * hp.hw, hp.y, rs.uZ * hp.hd + 0.014]);
      const ribGeo = makeTaperedTube(ribPts, 0.013, 14, 6, { profile: 'strap', aspect: 1.4, capEnds: true });
      const ribMesh = markNamedPart(makeMesh(`safety_cage_rib_${rs.tag}`, ribGeo, matSteel));
      animGroup.add(ribMesh);
      ribGeo.dispose();

      for (let h = 0; h < hoopYs.length; h++) {
        const hp = hoopYs[h];
        const clampMesh = makeMesh(`cage_clamp_${rs.tag}_${h + 1}`, clampGeo, matBolt);
        clampMesh.position.set(rs.uX * hp.hw, hp.y, rs.uZ * hp.hd + 0.008);
        animGroup.add(clampMesh);
      }
    }
    clampGeo.dispose();
  }

  // 7. Asymmetric Side Conduit & Caged Safety Beacon Lamp (Structure Knob: hasSafetyBeacon)
  if (hasSafetyBeacon) {
    const beaconX = L.railHalfX + 0.16;
    const beaconY = L.ladderH - 0.18;
    const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.115, 0.072, 0.010, 2, smoothVal));
    const jBox = markNamedPart(makeMesh('beacon_junction_box', jBoxGeo, matSteel));
    jBox.position.set(L.railHalfX + 0.056, beaconY - 0.09, 0);
    animGroup.add(jBox);
    jBoxGeo.dispose();

    const conduitPts = [
      [L.railHalfX + 0.056, beaconY - 0.04, 0],
      [L.railHalfX + 0.056, beaconY + 0.03, 0],
      [beaconX, beaconY + 0.03, 0],
      [beaconX, beaconY + 0.075, 0]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, L.rConduit, 12, 8, { capEnds: true });
    const conduit = makeMesh('beacon_conduit_arm', conduitGeo, matSteel);
    animGroup.add(conduit);
    conduitGeo.dispose();

    const lampBaseGeo = makeLatheProfile([
      [0, 0], [0.052, 0], [0.056, 0.022], [0.048, 0.042], [0, 0.042]
    ], 12);
    const lampBase = makeMesh('beacon_lamp_base', lampBaseGeo, matSteel);
    lampBase.position.set(beaconX, beaconY + 0.068, 0);
    animGroup.add(lampBase);
    lampBaseGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.62, 0)));
    const coreMesh = markNamedPart(makeMesh('beacon_lamp_core', coreGeo, matBeacon, false));
    coreMesh.position.set(beaconX, beaconY + 0.145, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.058], [L.rBeacon * 0.78, 0.092], [L.rBeacon * 0.36, 0.112], [0, 0.116]
    ], 14);
    const domeMesh = makeMesh('beacon_lamp_dome', domeGeo, matGlass, false);
    domeMesh.position.set(beaconX, beaconY + 0.105, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const guardRingGeo = new THREE.TorusGeometry(L.rBeacon + 0.011, 0.0055, 6, 14);
    for (const [gi, gy] of [[1, beaconY + 0.132], [2, beaconY + 0.178]]) {
      const ring = makeMesh(`beacon_guard_ring_${gi}`, guardRingGeo, matBolt);
      ring.rotation.x = Math.PI * 0.5;
      ring.position.set(beaconX, gy, 0);
      animGroup.add(ring);
    }
    guardRingGeo.dispose();
  }

  // 8. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.gateBotY + 0.52, L.gateZ + 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.ladderH + 0.02, -L.standoffD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.ladderH - 0.16, L.railD * 0.5 + 0.06], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_ladder_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(gateOffset, {
    name: 'col_access_gate',
    type: 'box',
    parentNode: gateOffset,
    layer: 'mechanism'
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