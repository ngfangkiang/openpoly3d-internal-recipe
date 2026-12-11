// Asset: level_crossing_gate | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Counterweighted railway level crossing barrier with hinged boom arm, crossbuck & flashing signals

export const meta = {
  id: 'level_crossing_gate',
  name: 'Railway Level Crossing Gate',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'articulated_barrier', 'warning_signal', 'customizable_colorway'],
  sceneTags: ['railway', 'crossing', 'gate', 'barrier', 'signal', 'traffic', 'signage', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial of signal bell or compact beacon cap for auxiliary warning strobes',
    slot_1: 'Side electrical conduit box mount on the cabinet for padlocks or junction sensors',
    interior_socket: 'Front-left concrete plinth deck for placing safety cones or hazard markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red_white',
      options: ['classic_red_white', 'hazard_yellow_black', 'metro_blue_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boomLength: {
      type: 'number',
      group: 'proportion',
      default: 2.60,
      min: 1.80,
      max: 3.60,
      step: 0.20
    },
    hasSignalMast: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSkirtCurtain: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Classic Crossing Gate',
      values: { colorway: 'classic_red_white', accentColor: '', boomLength: 2.60, hasSignalMast: true, hasSkirtCurtain: false, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Yard Barrier',
      values: { colorway: 'hazard_yellow_black', accentColor: '', boomLength: 1.80, hasSignalMast: false, hasSkirtCurtain: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Full-Skirt Gate',
      values: { colorway: 'classic_red_white', accentColor: '', boomLength: 3.60, hasSignalMast: true, hasSkirtCurtain: true, openAmount: 0.15, nightMode: false }
    },
    night_or_state: {
      label: 'Night Warning Active',
      values: { colorway: 'metro_blue_amber', accentColor: '#FF2A42', boomLength: 2.80, hasSignalMast: true, hasSkirtCurtain: false, openAmount: 0.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Raised Open Crossing',
      values: { colorway: 'hazard_yellow_black', accentColor: '#FF9E2C', boomLength: 2.20, hasSignalMast: true, hasSkirtCurtain: true, openAmount: 0.85, nightMode: false }
    }
  },
  relatedAssets: [
    'railway_crossbuck_sign',
    'railroad_signal_post',
    'striped_traffic_bollard',
    'trackside_relay_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red_white', 'hazard_yellow_black', 'metro_blue_amber'], 'classic_red_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boomLength = clamp(options.boomLength, 1.80, 3.60, 2.60);
  const hasSignalMast = options.hasSignalMast !== undefined ? Boolean(options.hasSignalMast) : true;
  const hasSkirtCurtain = options.hasSkirtCurtain !== undefined ? Boolean(options.hasSkirtCurtain) : false;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boomLength, hasSignalMast, hasSkirtCurtain, openAmount, nightMode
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
    classic_red_white:   { cabinet: '#5D6672', stripeA: '#D63838', stripeB: '#F4F2EC', iron: '#343B44', lamp: '#FF2A3C', mastA: '#E8EDF2', mastB: '#343B44' },
    hazard_yellow_black: { cabinet: '#4F5762', stripeA: '#F2B824', stripeB: '#2A2F36', iron: '#2B3038', lamp: '#FF3B2F', mastA: '#F2B824', mastB: '#2A2F36' },
    metro_blue_amber:    { cabinet: '#3B5478', stripeA: '#2F6FD6', stripeB: '#F2F5FA', iron: '#2E3642', lamp: '#FF9E2C', mastA: '#DCE4EE', mastB: '#2F6FD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red_white;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const plinthW = 0.88;
  const plinthH = 0.18;
  const plinthD = 0.74;
  const cabW = 0.56;
  const cabH = 0.96;
  const cabD = 0.44;
  const cabTopY = plinthH + cabH;
  const capH = 0.075;
  const axleX = 0.08;
  const axleY = plinthH + cabH * 0.78;
  const axleZ = cabD * 0.5 + 0.095;
  const rAxle = 0.068;
  const boomLen = boomLength;
  const boomH = 0.115;
  const boomD = 0.056;
  const counterLen = 0.54;
  const rCounter = 0.125;
  const mastX = -0.08;
  const mastZ = -0.05;
  const rMast = 0.058;
  const mastH = 2.02;
  const signalY = cabTopY + capH + 0.96;
  const crossY = cabTopY + capH + 1.54;
  const bellY = cabTopY + capH + mastH;
  const rLamp = 0.115;
  const rBell = 0.125;
  const bladeLen = 0.88;
  const bladeW = 0.145;
  const bladeD = 0.024;
  const crossZ = mastZ + rMast + 0.032;

  const L = strictLayout({
    plinthW, plinthH, plinthD,
    cabW, cabH, cabD, cabTopY, capH,
    axleX, axleY, axleZ, rAxle,
    boomLen, boomH, boomD, counterLen, rCounter,
    mastX, mastZ, rMast, mastH,
    signalY, crossY, bellY, rLamp, rBell,
    bladeLen, bladeW, bladeD, crossZ
  });

  const matConcrete = makeMat('mat_gate_concrete', 'stone_mineral', {
    color: '#88909A', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matCabinet = makeMat('mat_gate_cabinet', 'primary_surface', {
    color: pal.cabinet, roughness: 0.46, metalness: 0.18, hdrMetalness: 0.36, microTexture: true, microKind: 'panel_lines'
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_gate_steel', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStripeA = makeMat('mat_gate_stripe_a', 'secondary_trim', {
    color: pal.stripeA, roughness: 0.40, metalness: 0.06
  });
  const matStripeB = makeMat('mat_gate_stripe_b', 'cloth_accent', {
    color: pal.stripeB, roughness: 0.42, metalness: 0.04
  });
  const matMastA = makeMat('mat_gate_mast_a', 'secondary_trim', {
    color: pal.mastA, roughness: 0.42, metalness: 0.12
  });
  const matMastB = makeMat('mat_gate_mast_b', 'primary_surface', {
    color: pal.mastB, roughness: 0.44, metalness: 0.14
  });
  const matLampPrimary = makeMat('mat_gate_lamp_primary', 'emissive_core', {
    color: lampHex, roughness: 0.10, metalness: 0.15,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.22,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matLampSecondary = makeMat('mat_gate_lamp_secondary', 'emissive_core', {
    color: lampHex, roughness: 0.12, metalness: 0.15,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.15 : 0.12,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.12,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: '#D9EEFA', roughness: 0.08, metalness: 0.10, transparent: true, opacity: 0.34, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red_white;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_gate_cabinet) matByName.mat_gate_cabinet.color.set(p.cabinet);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_stripe_a) matByName.mat_gate_stripe_a.color.set(p.stripeA);
    if (matByName.mat_gate_stripe_b) matByName.mat_gate_stripe_b.color.set(p.stripeB);
    if (matByName.mat_gate_mast_a) matByName.mat_gate_mast_a.color.set(p.mastA);
    if (matByName.mat_gate_mast_b) matByName.mat_gate_mast_b.color.set(p.mastB);
    if (matByName.mat_gate_lamp_primary) {
      matByName.mat_gate_lamp_primary.color.set(lHex);
      setDayEmissive(matByName.mat_gate_lamp_primary, lHex, 0.22);
      setNightEmissive(matByName.mat_gate_lamp_primary, lHex, 1.65);
    }
    if (matByName.mat_gate_lamp_secondary) {
      matByName.mat_gate_lamp_secondary.color.set(lHex);
      setDayEmissive(matByName.mat_gate_lamp_secondary, lHex, 0.12);
      setNightEmissive(matByName.mat_gate_lamp_secondary, lHex, 1.15);
    }
  });

  const smooth = roleProfile.smoothness || 2.45;

  // ---- 1. Concrete Foundation Plinth & Anchor Hardware ----
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026, { segments: 2, smoothness: smooth, taper: 0.93 }));
  const plinthMesh = markNamedPart(makeMesh('gate_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.86, 0.044, 0.056, 0.010, 1, 2.4));
  const frontCurb = makeMesh('gate_plinth_bumper', curbGeo, matStripeA);
  frontCurb.position.set(0, L.plinthH * 0.45, L.plinthD * 0.5 - 0.010);
  animGroup.add(frontCurb);
  curbGeo.dispose();

  const boltPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.022, 0.088, 0.008, 1, 2.6));
  const hexBoltGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.032, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const plate = makeMesh(`plinth_anchor_plate_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltPlateGeo, matIron);
      plate.position.set(sx * (L.cabW * 0.5 + 0.045), L.plinthH + 0.006, sz * (L.cabD * 0.5 + 0.035));
      animGroup.add(plate);

      const bolt = makeMesh(`plinth_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hexBoltGeo, matSteel);
      bolt.position.set(sx * (L.cabW * 0.5 + 0.045), L.plinthH + 0.026, sz * (L.cabD * 0.5 + 0.035));
      animGroup.add(bolt);
    }
  }
  boltPlateGeo.dispose();
  hexBoltGeo.dispose();

  // ---- 2. Cast-Iron Motor Cabinet, Rear Service Door & Side Conduit ----
  const cabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.028, { segments: 2, smoothness: smooth, taper: 0.96 }));
  const cabMesh = markNamedPart(makeMesh('gate_motor_cabinet', cabGeo, matCabinet));
  cabMesh.position.set(0, L.plinthH + L.cabH * 0.5 - 0.010, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.068, L.capH, L.cabD + 0.068, 0.020, { segments: 2, smoothness: 2.35, taper: 0.92 }));
  const capMesh = markNamedPart(makeMesh('gate_cabinet_cap', capGeo, matIron));
  capMesh.position.set(0, L.cabTopY + L.capH * 0.5 - 0.014, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.cabH * 0.86, 0.036, 0.008, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`cabinet_corner_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matIron);
      rib.position.set(sx * (L.cabW * 0.48), L.plinthH + L.cabH * 0.49, sz * (L.cabD * 0.48));
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // Back-3/4 recessed service access door & T-latch
  const rearDoorGeo = makeRecessedPanel(L.cabW * 0.72, L.cabH * 0.68, 0.038, 0.032, 0.016, 0.008, { face: '-z' });
  const rearDoor = markNamedPart(makeMesh('cabinet_rear_door', rearDoorGeo, matIron));
  rearDoor.position.set(0, L.plinthH + L.cabH * 0.48, -L.cabD * 0.5 - 0.010);
  animGroup.add(rearDoor);
  rearDoorGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.078, 0.028, 0.006, 1, 2.4));
  const rearLatch = makeMesh('cabinet_rear_latch', latchGeo, matSteel);
  rearLatch.position.set(L.cabW * 0.24, L.plinthH + L.cabH * 0.50, -L.cabD * 0.5 - 0.032);
  animGroup.add(rearLatch);
  latchGeo.dispose();

  // Side electrical junction box & curved conduit pipe (-X side)
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.18, 0.014, 1, 2.5));
  const jboxMesh = markNamedPart(makeMesh('cabinet_junction_box', jboxGeo, matIron));
  jboxMesh.position.set(-L.cabW * 0.5 - 0.044, L.plinthH + L.cabH * 0.54, 0.0);
  animGroup.add(jboxMesh);
  jboxGeo.dispose();

  const conduitGeo = makeTaperedTube(
    [
      [-L.cabW * 0.5 - 0.06, L.plinthH - 0.012, -0.02],
      [-L.cabW * 0.5 - 0.06, L.plinthH + 0.18, -0.02],
      [-L.cabW * 0.5 - 0.05, L.plinthH + 0.36, -0.01],
      [-L.cabW * 0.5 - 0.04, L.plinthH + 0.46, 0.0]
    ],
    [0.022, 0.020, 0.020, 0.022], 10, 8
  );
  const conduitMesh = makeMesh('cabinet_conduit_pipe', conduitGeo, matSteel);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // Front hazard warning decal plate
  const matWarnDecal = makeCanvasDecal('mat_gate_warn_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#22262C';
    for (let i = -h; i < w + h; i += 34) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 16, 0);
      ctx2d.lineTo(i - 8, 28);
      ctx2d.lineTo(i - 24, 28);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(i, h - 28);
      ctx2d.lineTo(i + 16, h - 28);
      ctx2d.lineTo(i - 8, h);
      ctx2d.lineTo(i - 24, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#22262C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1C2026';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.44, w - 40);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('RAIL CROSSING', w * 0.5, h * 0.67, w - 40);
  }, { width: 256, height: 160, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('cabinet_warning_plate', cabMesh, matWarnDecal, [0.34, 0.21], {
    face: '+z',
    offsetUV: [0, -0.18],
    surfaceOffset: 0.005,
    parent: animGroup
  });

  // ---- 3. Trunnion Bearing Housing & Hinged Boom Arm (lever_pivot) ----
  const trunnionGeo = makeLatheProfile([
    [0, 0], [0.125, 0], [0.125, 0.032], [0.092, 0.048], [0.088, 0.105], [0.068, 0.118], [0, 0.118]
  ], 16);
  const trunnionMesh = markNamedPart(makeMesh('gate_trunnion_housing', trunnionGeo, matIron));
  trunnionMesh.rotation.x = Math.PI * 0.5;
  trunnionMesh.position.set(L.axleX, L.axleY, L.cabD * 0.5 - 0.015);
  animGroup.add(trunnionMesh);
  trunnionGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.axleX, L.axleY, L.axleZ], {
    role: 'gate_boom_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 82] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, openAmount * 1.36] });

  // Hub drum & twin clamping yoke plates
  const hubGeo = makeLatheProfile([
    [0, -0.042], [L.rAxle * 1.18, -0.042], [L.rAxle * 1.24, -0.028],
    [L.rAxle * 1.24, 0.028], [L.rAxle * 1.05, 0.044], [0, 0.044]
  ], 16);
  const hubMesh = markNamedPart(makeMesh('boom_hub_drum', hubGeo, matSteel));
  hubMesh.rotation.x = Math.PI * 0.5;
  leverOffset.add(hubMesh);
  hubGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.145, 0.020, 0.008, 1, 2.4));
  for (const [yi, yz] of [[1, -0.038], [2, 0.038]]) {
    const yoke = makeMesh(`boom_yoke_plate_${yi}`, yokeGeo, matIron);
    yoke.position.set(0.06, 0, yz);
    leverOffset.add(yoke);
  }
  yokeGeo.dispose();

  // Counterweight arm & 3 stepped cast-iron counterweight discs (-X side)
  const cwArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.counterLen, 0.072, 0.042, 0.010, 1, 2.4));
  const cwArm = makeMesh('boom_counterweight_arm', cwArmGeo, matIron);
  cwArm.position.set(-L.counterLen * 0.5, 0, 0);
  leverOffset.add(cwArm);
  cwArmGeo.dispose();

  const discGeo = makeLatheProfile([
    [0, -0.016], [L.rCounter * 0.94, -0.016], [L.rCounter, -0.010],
    [L.rCounter, 0.010], [L.rCounter * 0.94, 0.016], [0, 0.016]
  ], 18);
  for (const [di, dz] of [[1, -0.042], [2, 0.0], [3, 0.042]]) {
    const disc = makeMesh(`boom_counterweight_disc_${di}`, discGeo, di === 2 ? matStripeA : matIron);
    disc.rotation.x = Math.PI * 0.5;
    disc.position.set(-L.counterLen + 0.04, 0, dz);
    leverOffset.add(disc);
  }
  discGeo.dispose();

  // Striped Boom Arm (+X side) — disjoint rounded segments for zero Z-fighting
  const segCount = Math.max(6, Math.round(L.boomLen / 0.34));
  const segStart = 0.22;
  const segSpan = (L.boomLen - segStart) / segCount;
  for (let i = 0; i < segCount; i++) {
    const u = i / Math.max(1, segCount - 1);
    const hCur = L.boomH * (1.0 - 0.30 * u);
    const dCur = L.boomD * (1.0 - 0.16 * u);
    const segGeo = bakeConvexEdgeHighlight(makeRoundedBox(segSpan - 0.002, hCur, dCur, 0.010, 1, 2.3));
    const segMesh = makeMesh(`boom_stripe_seg_${i + 1}`, segGeo, i % 2 === 0 ? matStripeA : matStripeB);
    segMesh.position.set(segStart + (i + 0.5) * segSpan, 0, 0);
    leverOffset.add(segMesh);
    segGeo.dispose();
  }

  const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.boomH * 0.74, L.boomD * 0.92, 0.014, 1, 2.2));
  const tipCap = markNamedPart(makeMesh('boom_tip_cap', tipCapGeo, matIron));
  tipCap.position.set(L.boomLen + 0.024, 0, 0);
  leverOffset.add(tipCap);
  tipCapGeo.dispose();

  // 3 Top-mounted Boom LED Warning Beacons
  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.026, 0], [0.024, 0.024], [0, 0.024]], 10);
  const beaconLensGeo = makeLatheProfile([[0, 0], [0.022, 0], [0.020, 0.024], [0.012, 0.038], [0, 0.042]], 12);
  for (const [bi, frac] of [[1, 0.32], [2, 0.60], [3, 0.86]]) {
    const bx = segStart + (L.boomLen - segStart) * frac;
    const hAtX = L.boomH * (1.0 - 0.30 * frac);
    const bBase = makeMesh(`boom_beacon_base_${bi}`, beaconBaseGeo, matIron);
    bBase.position.set(bx, hAtX * 0.5 - 0.004, 0);
    leverOffset.add(bBase);

    const bLens = makeMesh(`boom_beacon_lens_${bi}`, beaconLensGeo, bi === 2 ? matLampSecondary : matLampPrimary, false);
    bLens.position.set(bx, hAtX * 0.5 + 0.018, 0);
    leverOffset.add(bLens);
  }
  beaconBaseGeo.dispose();
  beaconLensGeo.dispose();

  // Optional Hanging Anti-Ducking Safety Skirt Curtain
  if (hasSkirtCurtain) {
    const skirtStart = 0.42;
    const skirtEnd = L.boomLen - 0.16;
    const skirtLen = skirtEnd - skirtStart;
    const skirtDrop = 0.54;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(skirtLen, 0.028, 0.024, 0.006, 1, 2.4));
    const lowerRail = markNamedPart(makeMesh('boom_skirt_lower_rail', railGeo, matSteel));
    lowerRail.position.set((skirtStart + skirtEnd) * 0.5, -skirtDrop, 0);
    leverOffset.add(lowerRail);
    railGeo.dispose();

    const slatCount = Math.max(5, Math.round(skirtLen / 0.28));
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, skirtDrop + 0.02, 0.018, 0.005, 1, 2.4));
    for (let s = 0; s < slatCount; s++) {
      const sx = skirtStart + (s + 0.5) * (skirtLen / slatCount);
      const slat = makeMesh(`boom_skirt_slat_${s + 1}`, slatGeo, s % 2 === 0 ? matStripeB : matSteel);
      slat.position.set(sx, -skirtDrop * 0.5, 0);
      leverOffset.add(slat);
    }
    slatGeo.dispose();
  }

  // ---- 4. Signal Mast, Dual Flashing Red Lights, Crossbuck & Alarm Bell ----
  let topSocketY = L.cabTopY + L.capH + 0.18;
  let topSocketX = 0;
  let topSocketZ = 0;

  if (hasSignalMast) {
    const flangeGeo = makeLatheProfile([
      [0, 0], [0.135, 0], [0.135, 0.028], [0.098, 0.048], [0.076, 0.12], [0, 0.12]
    ], 14);
    const mastFlange = markNamedPart(makeMesh('signal_mast_flange', flangeGeo, matIron));
    mastFlange.position.set(L.mastX, L.cabTopY + L.capH - 0.018, L.mastZ);
    animGroup.add(mastFlange);
    flangeGeo.dispose();

    // Striped vertical signal pole segments
    const mastSegs = 6;
    const mastSegH = L.mastH / mastSegs;
    for (let m = 0; m < mastSegs; m++) {
      const segY0 = L.cabTopY + L.capH + m * mastSegH;
      const mGeo = makeLatheProfile([
        [0, 0], [L.rMast, 0], [L.rMast, mastSegH - 0.002], [0, mastSegH - 0.002]
      ], 14);
      const mMesh = makeMesh(`signal_mast_seg_${m + 1}`, mGeo, m % 2 === 0 ? matMastA : matMastB);
      mMesh.position.set(L.mastX, segY0, L.mastZ);
      animGroup.add(mMesh);
      mGeo.dispose();
    }

    // Horizontal crossarm & brace struts for dual flashing lamps
    const armW = 0.86;
    const crossArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(armW, 0.068, 0.068, 0.014, 1, 2.4));
    const crossArm = markNamedPart(makeMesh('signal_lamp_crossarm', crossArmGeo, matIron));
    crossArm.position.set(L.mastX, L.signalY, L.mastZ + 0.048);
    animGroup.add(crossArm);
    crossArmGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.12, 0.15, 0.014, 1, 2.4));
    const armClamp = makeMesh('signal_arm_clamp', clampGeo, matIron);
    armClamp.position.set(L.mastX, L.signalY, L.mastZ);
    animGroup.add(armClamp);
    clampGeo.dispose();

    for (const sx of [-1, 1]) {
      const lx = L.mastX + sx * (armW * 0.44);
      makeStrutBetween(
        `signal_arm_brace_${sx > 0 ? 'l' : 'r'}`,
        [L.mastX + sx * 0.03, L.signalY - 0.24, L.mastZ + 0.02],
        [lx - sx * 0.08, L.signalY - 0.01, L.mastZ + 0.048],
        0.015, matIron, { embed: 0.016, parent: animGroup }
      );

      // Circular matte-black signal target backplate
      const backplateGeo = makeLatheProfile([
        [0, -0.014], [L.rLamp * 1.48, -0.014], [L.rLamp * 1.52, 0], [L.rLamp * 1.48, 0.014], [0, 0.014]
      ], 20);
      const backplate = makeMesh(`signal_backplate_${sx > 0 ? 'l' : 'r'}`, backplateGeo, matIron);
      backplate.rotation.x = Math.PI * 0.5;
      backplate.position.set(lx, L.signalY, L.mastZ + 0.095);
      animGroup.add(backplate);
      backplateGeo.dispose();

      // Rear cylindrical lamp can
      const canGeo = makeLatheProfile([
        [0, -0.095], [L.rLamp * 0.72, -0.095], [L.rLamp * 1.04, -0.04], [L.rLamp * 1.04, 0.022], [0, 0.022]
      ], 16);
      const canMesh = makeMesh(`signal_lamp_can_${sx > 0 ? 'l' : 'r'}`, canGeo, matIron);
      canMesh.rotation.x = Math.PI * 0.5;
      canMesh.position.set(lx, L.signalY, L.mastZ + 0.088);
      animGroup.add(canMesh);
      canGeo.dispose();

      // Emissive warning lens
      const lensGeo = makeLatheProfile([
        [0, 0], [L.rLamp * 0.90, 0], [L.rLamp * 0.86, 0.016], [L.rLamp * 0.52, 0.028], [0, 0.032]
      ], 16);
      const lensMesh = markNamedPart(makeMesh(`signal_lamp_lens_${sx > 0 ? 'l' : 'r'}`, lensGeo, sx < 0 ? matLampPrimary : matLampSecondary, false));
      lensMesh.rotation.x = Math.PI * 0.5;
      lensMesh.position.set(lx, L.signalY, L.mastZ + 0.112);
      animGroup.add(lensMesh);
      lensGeo.dispose();

      // Protective glass dome cover
      const glassGeo = makeLatheProfile([
        [0, 0], [L.rLamp * 0.94, 0], [L.rLamp * 0.90, 0.022], [L.rLamp * 0.50, 0.038], [0, 0.042]
      ], 16);
      const glassMesh = makeMesh(`signal_lamp_glass_${sx > 0 ? 'l' : 'r'}`, glassGeo, matGlass, false);
      glassMesh.rotation.x = Math.PI * 0.5;
      glassMesh.position.set(lx, L.signalY, L.mastZ + 0.116);
      animGroup.add(glassMesh);
      glassGeo.dispose();

      // Sun visor hood above each lens (kept strictly behind boom sweep plane z < 0.23)
      const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rLamp * 1.95, 0.024, 0.095, 0.008, 1, 2.2));
      const visor = makeMesh(`signal_lamp_visor_${sx > 0 ? 'l' : 'r'}`, visorGeo, matIron);
      visor.position.set(lx, L.signalY + L.rLamp * 0.96, L.mastZ + 0.145);
      visor.rotation.x = 0.18;
      animGroup.add(visor);
      visorGeo.dispose();
    }

    // St. Andrew's Crossbuck X-Sign (stepped in Z so zero coplanar Z-fighting)
    const crossBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.14, 0.14, 0.014, 1, 2.4));
    const crossBracket = makeMesh('crossbuck_bracket', crossBracketGeo, matIron);
    crossBracket.position.set(L.mastX, L.crossY, L.mastZ);
    animGroup.add(crossBracket);
    crossBracketGeo.dispose();

    const makeCrossDecal = (label, decalName) => makeCanvasDecal(decalName, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F5EE';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E2228';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#1C2026';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(label, w * 0.5, h * 0.52, w - 44);
    }, { width: 320, height: 80, roughness: 0.38, metalness: 0.06 });

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeLen, L.bladeW, L.bladeD, 0.008, 1, 2.3));

    const blade1 = markNamedPart(makeMesh('crossbuck_blade_back', bladeGeo, matStripeB));
    blade1.position.set(L.mastX, L.crossY, L.crossZ);
    blade1.rotation.z = Math.PI * 0.25;
    animGroup.add(blade1);

    const blade2 = markNamedPart(makeMesh('crossbuck_blade_front', bladeGeo, matStripeB));
    blade2.position.set(L.mastX, L.crossY, L.crossZ + L.bladeD + 0.008);
    blade2.rotation.z = -Math.PI * 0.25;
    animGroup.add(blade2);
    bladeGeo.dispose();

    const matRailDecal = makeCrossDecal('RAILROAD', 'mat_crossbuck_railroad');
    const matCrossDecal = makeCrossDecal('CROSSING', 'mat_crossbuck_crossing');
    mountSurfaceDecal('crossbuck_text_railroad', blade1, matRailDecal, [L.bladeLen * 0.86, L.bladeW * 0.78], {
      face: '+z', surfaceOffset: 0.004, parent: blade1
    });
    mountSurfaceDecal('crossbuck_text_crossing', blade2, matCrossDecal, [L.bladeLen * 0.86, L.bladeW * 0.78], {
      face: '+z', surfaceOffset: 0.004, parent: blade2
    });

    // Top Mechanical Brass Alarm Bell & Striker Housing
    const bellGeo = makeLatheProfile([
      [0, 0], [L.rBell * 0.55, 0], [L.rBell * 0.62, 0.025],
      [L.rBell, 0.032], [L.rBell * 0.96, 0.075], [L.rBell * 0.68, 0.135],
      [0.026, 0.165], [0.020, 0.195], [0, 0.205]
    ], 18);
    const bellMesh = markNamedPart(makeMesh('signal_alarm_bell', bellGeo, matBrass));
    bellMesh.position.set(L.mastX, L.bellY - 0.012, L.mastZ);
    animGroup.add(bellMesh);
    bellGeo.dispose();

    const strikerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.088, 0.068, 0.012, 1, 2.4));
    const strikerMesh = makeMesh('signal_bell_striker', strikerGeo, matIron);
    strikerMesh.position.set(L.mastX + L.rBell * 0.72, L.bellY + 0.018, L.mastZ);
    animGroup.add(strikerMesh);
    strikerGeo.dispose();

    topSocketX = L.mastX;
    topSocketY = L.bellY + 0.195;
    topSocketZ = L.mastZ;
  } else {
    // Compact Yard Barrier roof strobe cap
    const strobeBaseGeo = makeLatheProfile([[0, 0], [0.105, 0], [0.092, 0.055], [0, 0.055]], 14);
    const strobeBase = markNamedPart(makeMesh('compact_strobe_base', strobeBaseGeo, matIron));
    strobeBase.position.set(0, L.cabTopY + L.capH - 0.016, 0);
    animGroup.add(strobeBase);
    strobeBaseGeo.dispose();

    const strobeDomeGeo = makeLatheProfile([[0, 0], [0.078, 0], [0.074, 0.072], [0.048, 0.115], [0, 0.128]], 16);
    const strobeDome = markNamedPart(makeMesh('compact_strobe_lens', strobeDomeGeo, matLampPrimary, false));
    strobeDome.position.set(0, L.cabTopY + L.capH + 0.036, 0);
    animGroup.add(strobeDome);
    strobeDomeGeo.dispose();

    topSocketX = 0;
    topSocketY = L.cabTopY + L.capH + 0.165;
    topSocketZ = 0;
  }

  // ---- 5. Standard Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [topSocketX, topSocketY, topSocketZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.cabW * 0.5 - 0.105, L.plinthH + L.cabH * 0.54, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [-L.plinthW * 0.34, L.plinthH, L.plinthD * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthMesh, cabMesh, capMesh], {
    name: 'col_gate_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_boom_arm',
    type: 'box',
    parentNode: leverOffset,
    center: [L.boomLen * 0.45, 0, 0],
    halfExtents: [L.boomLen * 0.54, L.boomH * 0.68, L.boomD * 0.72],
    layer: 'mechanism'
  });
  if (hasSignalMast) {
    addCollider({
      name: 'col_signal_mast',
      type: 'capsule',
      parentNode: animGroup,
      center: [L.mastX, L.cabTopY + L.capH + L.mastH * 0.5, L.mastZ],
      radius: 0.14,
      height: L.mastH + 0.18,
      axis: 'y',
      layer: 'prop'
    });
  }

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