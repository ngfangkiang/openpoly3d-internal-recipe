// Asset: breakaway_street_lamp | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'breakaway_street_lamp',
  name: 'Breakaway Street Lamp',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_prop', 'light_source', 'customizable_colorway'],
  sceneTags: ['street', 'lamp', 'breakaway', 'destructible', 'urban', 'lighting', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of the lamp mast for CCTV domes, antennas, or small rooftop props',
    interior_socket: 'Inside the rear electrical junction box for fuse pickups or status VFX',
    slot_1: 'Mid-mast clamp mount for street banners, traffic sensors, or warning beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'municipal_slate',
      options: ['municipal_slate', 'highway_hazard', 'cyber_midnight']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 2.8,
      max: 4.2,
      step: 0.2
    },
    hasDualArm: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    hasStreetSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    breakawayTilt: {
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
      label: 'Municipal Street Lamp',
      values: { colorway: 'municipal_slate', accentColor: '', poleHeight: 3.6, hasDualArm: false, hasStreetSign: true, breakawayTilt: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Alley Post',
      values: { colorway: 'highway_hazard', accentColor: '', poleHeight: 2.8, hasDualArm: false, hasStreetSign: false, breakawayTilt: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Dual Highway Lamp',
      values: { colorway: 'highway_hazard', accentColor: '', poleHeight: 4.2, hasDualArm: true, hasStreetSign: true, breakawayTilt: 0.0, nightMode: false }
    },
    night_or_state: {
      label: 'Sheared Night Lamp',
      values: { colorway: 'cyber_midnight', accentColor: '#00E5FF', poleHeight: 3.4, hasDualArm: false, hasStreetSign: true, breakawayTilt: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Dual Boulevard Lamp',
      values: { colorway: 'municipal_slate', accentColor: '#FF9E2C', poleHeight: 3.8, hasDualArm: true, hasStreetSign: false, breakawayTilt: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'breakaway_fire_hydrant',
    'traffic_signal_bollard',
    'concrete_jersey_barrier',
    'street_utility_junction_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['municipal_slate', 'highway_hazard', 'cyber_midnight'], 'municipal_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.8, 4.2, 3.6);
  const hasDualArm = options.hasDualArm !== undefined ? Boolean(options.hasDualArm) : false;
  const hasStreetSign = options.hasStreetSign !== undefined ? Boolean(options.hasStreetSign) : true;
  const breakawayTilt = clamp(options.breakawayTilt, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasDualArm, hasStreetSign, breakawayTilt, nightMode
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
    municipal_slate: { pole: '#6C7886', hazard: '#E8A828', concrete: '#8A9199', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#2F353D', led: '#FFF0C2', status: '#FF9E2C', signBg: '#23599A' },
    highway_hazard:  { pole: '#555E6B', hazard: '#F2B824', concrete: '#7D848D', metal: '#A6B2BF', brass: '#D9A03C', rubber: '#2B3038', led: '#FFE8A3', status: '#FF6B2C', signBg: '#C9442B' },
    cyber_midnight:  { pole: '#374151', hazard: '#2F6FD6', concrete: '#646C77', metal: '#94A3B8', brass: '#C79A4B', rubber: '#22272F', led: '#A8F4FF', status: '#00E5FF', signBg: '#1E293B' }
  };
  const pal = PALETTES[colorway] || PALETTES.municipal_slate;
  const ledHex = resolveHex(accentColor, pal.led);
  const statusHex = resolveHex(accentColor, pal.status);
  const smoothVal = roleProfile.smoothness || 2.45;

  const plinthH = 0.14;
  const pedH = 0.24;
  const flangeH = 0.036;
  const slipPlateY = plinthH + pedH + flangeH;
  const rPlinth = 0.26;
  const rPed = 0.155;
  const rFlange = 0.175;
  const rPoleBase = 0.088;
  const rPoleMid = 0.068;
  const rPoleTop = 0.052;
  const mastH = Math.max(2.15, poleHeight - slipPlateY - 0.24);
  const mastMidY = mastH * 0.48;
  const armReach = 0.86;
  const armLift = 0.28;
  const headW = 0.24;
  const headH = 0.11;
  const headD = 0.44;
  const boxW = 0.17;
  const boxH = 0.20;
  const boxD = 0.095;
  const boxY = plinthH + pedH * 0.56;
  const signY = mastH * 0.62;
  const signW = 0.46;
  const signH = 0.24;

  const L = strictLayout({
    plinthH, pedH, flangeH, slipPlateY, rPlinth, rPed, rFlange,
    rPoleBase, rPoleMid, rPoleTop, mastH, mastMidY,
    armReach, armLift, headW, headH, headD,
    boxW, boxH, boxD, boxY, signY, signW, signH
  });

  const matConcrete = makeMat('mat_lamp_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matRubber = makeMat('mat_lamp_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.78, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matPole = makeMat('mat_lamp_pole', 'primary_surface', {
    color: pal.pole, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microTexture: true, microKind: 'metal'
  });
  const matHazard = makeMat('mat_lamp_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.46, metalness: 0.08
  });
  const matHardware = makeMat('mat_lamp_hardware', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLens = makeMat('mat_lamp_lens', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_lamp_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.12,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.12,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_lamp_status', 'emissive_core', {
    color: statusHex, roughness: 0.18, metalness: 0.10,
    emissive: statusHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
    dayEmissive: statusHex, dayEmissiveIntensity: 0.15,
    nightEmissive: statusHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.municipal_slate;
    const lHex = rHex(applied.accentColor, p.led);
    const sHex = rHex(applied.accentColor, p.status);
    if (matByName.mat_lamp_concrete) matByName.mat_lamp_concrete.color.set(p.concrete);
    if (matByName.mat_lamp_rubber) matByName.mat_lamp_rubber.color.set(p.rubber);
    if (matByName.mat_lamp_pole) matByName.mat_lamp_pole.color.set(p.pole);
    if (matByName.mat_lamp_hazard) matByName.mat_lamp_hazard.color.set(p.hazard);
    if (matByName.mat_lamp_hardware) matByName.mat_lamp_hardware.color.set(p.metal);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_led) {
      matByName.mat_lamp_led.color.set(lHex);
      setDayEmissive(matByName.mat_lamp_led, lHex, 0.12);
      setNightEmissive(matByName.mat_lamp_led, lHex, 1.65);
    }
    if (matByName.mat_lamp_status) {
      matByName.mat_lamp_status.color.set(sHex);
      setDayEmissive(matByName.mat_lamp_status, sHex, 0.15);
      setNightEmissive(matByName.mat_lamp_status, sHex, 1.35);
    }
  });

  // 1. Fixed Concrete Footing & Lower Slip-Base Pedestal
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.72],
    [L.rPlinth * 0.88, L.plinthH],
    [0, L.plinthH]
  ], 12, null, 38));
  const plinthMesh = markNamedPart(makeMesh('lamp_concrete_plinth', plinthGeo, matConcrete));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedGeo = makeLatheProfile([
    [0, L.plinthH - 0.015],
    [L.rPed * 1.12, L.plinthH - 0.015],
    [L.rPed * 1.04, L.plinthH + 0.03],
    [L.rPed, L.plinthH + L.pedH],
    [0, L.plinthH + L.pedH]
  ], 12, null, 36);
  const pedMesh = markNamedPart(makeMesh('lamp_anchor_pedestal', pedGeo, matPole));
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const hazardCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPed * 2.12, 0.095, L.rPed * 2.12, 0.022, 2, smoothVal));
  const hazardCollar = markNamedPart(makeMesh('lamp_hazard_collar', hazardCollarGeo, matHazard));
  hazardCollar.position.set(0, L.plinthH + L.pedH * 0.46, 0);
  animGroup.add(hazardCollar);
  hazardCollarGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.068, 0.036, 0.010, 2, 2.3));
  for (const [idx, ang] of [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25].entries()) {
    const bumper = makeMesh(`lamp_base_bumper_${idx + 1}`, bumperGeo, matRubber);
    bumper.position.set(Math.sin(ang) * (L.rPlinth * 0.84), L.plinthH * 0.56, Math.cos(ang) * (L.rPlinth * 0.84));
    bumper.rotation.y = ang;
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const lowerFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH + L.pedH - 0.01],
    [L.rFlange, L.plinthH + L.pedH - 0.01],
    [L.rFlange, L.slipPlateY],
    [0, L.slipPlateY]
  ], 8, null, 32));
  const lowerFlange = markNamedPart(makeMesh('lamp_slip_flange_lower', lowerFlangeGeo, matHardware));
  animGroup.add(lowerFlange);
  lowerFlangeGeo.dispose();

  const anchorBoltGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.038, 6);
  const washerGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.010, 8);
  for (const [bIdx, bAng] of [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25].entries()) {
    const bx = Math.sin(bAng) * (L.rPlinth * 0.72);
    const bz = Math.cos(bAng) * (L.rPlinth * 0.72);
    const washer = makeMesh(`lamp_anchor_washer_${bIdx + 1}`, washerGeo, matHardware);
    washer.position.set(bx, L.plinthH + 0.004, bz);
    animGroup.add(washer);
    const bolt = makeMesh(`lamp_anchor_bolt_${bIdx + 1}`, anchorBoltGeo, matBrass);
    bolt.position.set(bx, L.plinthH + 0.022, bz);
    animGroup.add(bolt);
  }
  anchorBoltGeo.dispose();
  washerGeo.dispose();

  // Hazard Stencil Decal on Front of Pedestal Collar
  const matHazardDecal = makeCanvasDecal('mat_lamp_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E232B';
    for (let x = -h; x < w + h; x += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 22, h);
      ctx2d.lineTo(x + 22 + h * 0.6, 0);
      ctx2d.lineTo(x + h * 0.6, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#1E232B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(3, 3, w - 6, h - 6);
  }, { width: 256, height: 64, roughness: 0.44, metalness: 0.06 });
  mountSurfaceDecal('lamp_hazard_stripe_front', hazardCollar, matHazardDecal, [L.rPed * 1.72, 0.064], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 2. Rear Recessed Electrical Junction Box + Hinged Access Door (door_l_pivot)
  const jboxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.020, L.boxD * 0.66, 0.008, { upAxis: '-z' });
  const jboxMesh = markNamedPart(makeMesh('lamp_junction_box', jboxGeo, matPole));
  jboxMesh.position.set(0, L.boxY, -L.rPed - L.boxD * 0.42);
  animGroup.add(jboxMesh);
  jboxGeo.dispose();

  const breakerGeo = makeRoundedBox(0.072, 0.088, 0.024, 0.006, 1, 2.5);
  const breakerMesh = makeMesh('lamp_breaker_block', breakerGeo, matRubber);
  breakerMesh.position.set(0, L.boxY, -L.rPed - L.boxD * 0.34);
  animGroup.add(breakerMesh);
  breakerGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.012, 8, 6);
  const statusLed = makeMesh('lamp_breaker_led', statusLedGeo, matStatus, false);
  statusLed.position.set(0.022, L.boxY + 0.028, -L.rPed - L.boxD * 0.48);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const doorHingeX = L.boxW * 0.5 - 0.012;
  const doorHingeZ = -L.rPed - L.boxD * 0.90;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, L.boxY, doorHingeZ], {
    role: 'access_hatch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: 0
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, 0, 0] });
  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - 0.014, L.boxH - 0.016, 0.018, 0.006, 1, 2.6));
  const doorMesh = markNamedPart(makeMesh('lamp_junction_door', doorGeo, matHardware));
  doorMesh.position.set(-(L.boxW * 0.5 - 0.012), 0, -0.010);
  doorLOffset.add(doorMesh);
  doorGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.044, 0.018, 0.004, 1, 2.6));
  const latchMesh = makeMesh('lamp_junction_latch', latchGeo, matBrass);
  latchMesh.position.set(-(L.boxW - 0.042), 0, -0.022);
  doorLOffset.add(latchMesh);
  latchGeo.dispose();

  // Internal Breakaway Disconnect Wire Coil (bridges fixed base and upper pole)
  const wirePoints = [
    [0.02, L.slipPlateY - 0.04, 0],
    [0.04, L.slipPlateY + 0.01, 0.02],
    [-0.03, L.slipPlateY + 0.04, 0.03],
    [0.0, L.slipPlateY + 0.08, 0.01]
  ];
  const wireGeo = makeTaperedTube(wirePoints, 0.012, 12, 8);
  const wireMesh = makeMesh('lamp_disconnect_wire', wireGeo, matRubber);
  animGroup.add(wireMesh);
  wireGeo.dispose();

  // 3. Breakaway Slip-Base Pivot & Articulated Upper Pole Assembly
  const breakawayPivot = markNamedPart(mountPivotAtLocal('breakaway_pivot', animGroup, [0, L.slipPlateY, 0], {
    role: 'breakaway_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-85, 85], z: [-85, 85] },
    defaultOpenRatio: breakawayTilt
  }));
  const breakawayOffset = makeOffsetGroup(breakawayPivot, 'breakaway_offset', { rot: [breakawayTilt * 0.84, 0, 0] });

  const upperFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.008],
    [L.rFlange * 0.96, 0.008],
    [L.rFlange * 0.96, 0.044],
    [L.rPoleBase * 1.18, 0.062],
    [0, 0.062]
  ], 8, null, 32));
  const upperFlange = markNamedPart(makeMesh('lamp_slip_flange_upper', upperFlangeGeo, matHardware));
  breakawayOffset.add(upperFlange);
  upperFlangeGeo.dispose();

  // 4 Breakaway Shear Bolts + Gusset Ribs
  const shearBoltGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.044, 6);
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.062, 0], [0.010, 0.16], [0, 0.16]],
    0.018, 0.004, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
  ));
  for (const [sIdx, sAng] of [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5].entries()) {
    const sb = makeMesh(`lamp_shear_pin_${sIdx + 1}`, shearBoltGeo, matBrass);
    sb.position.set(Math.sin(sAng) * (L.rFlange * 0.78), 0.024, Math.cos(sAng) * (L.rFlange * 0.78));
    breakawayOffset.add(sb);

    const gusset = makeMesh(`lamp_base_gusset_${sIdx + 1}`, gussetGeo, matPole);
    gusset.position.set(Math.sin(sAng) * (L.rPoleBase * 0.86), 0.042, Math.cos(sAng) * (L.rPoleBase * 0.86));
    gusset.rotation.y = sAng - Math.PI * 0.5;
    breakawayOffset.add(gusset);
  }
  shearBoltGeo.dispose();
  gussetGeo.dispose();

  // Tapered Main Mast (Lathe Profile, watertight)
  const mastGeo = makeLatheProfile([
    [0, 0.04],
    [L.rPoleBase, 0.04],
    [L.rPoleBase * 0.94, L.mastH * 0.18],
    [L.rPoleMid, L.mastMidY],
    [L.rPoleTop * 1.08, L.mastH * 0.86],
    [L.rPoleTop, L.mastH],
    [0, L.mastH]
  ], 14, null, 36);
  const mastMesh = markNamedPart(makeMesh('lamp_main_mast', mastGeo, matPole));
  breakawayOffset.add(mastMesh);
  mastGeo.dispose();

  // Mid-Mast Structural Collar & Crown Finial Cap
  const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.mastMidY - 0.055],
    [L.rPoleMid * 1.24, L.mastMidY - 0.055],
    [L.rPoleMid * 1.28, L.mastMidY],
    [L.rPoleMid * 1.24, L.mastMidY + 0.055],
    [0, L.mastMidY + 0.055]
  ], 12, null, 32));
  const midCollar = markNamedPart(makeMesh('lamp_mid_collar', midCollarGeo, matHardware));
  breakawayOffset.add(midCollar);
  midCollarGeo.dispose();

  const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.mastH - 0.02],
    [L.rPoleTop * 1.32, L.mastH - 0.02],
    [L.rPoleTop * 1.36, L.mastH + 0.032],
    [L.rPoleTop * 0.92, L.mastH + 0.072],
    [0, L.mastH + 0.082]
  ], 12, null, 34));
  const crownCap = markNamedPart(makeMesh('lamp_crown_finial', crownCapGeo, matHardware));
  breakawayOffset.add(crownCap);
  crownCapGeo.dispose();

  // Pole ID & High-Voltage Plaque on Lower Mast
  const idPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.15, 0.016, 0.004, 1, 2.6));
  const idPlate = makeMesh('lamp_id_plate', idPlateGeo, matHardware);
  idPlate.position.set(0, L.mastH * 0.24, L.rPoleBase * 0.96);
  breakawayOffset.add(idPlate);
  idPlateGeo.dispose();

  const matIdDecal = makeCanvasDecal('mat_lamp_id_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(8, 8, w - 16, 44);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LP-402', w * 0.5, 30, w - 28);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.54, 68);
    ctx2d.lineTo(w * 0.36, 114);
    ctx2d.lineTo(w * 0.50, 114);
    ctx2d.lineTo(w * 0.44, 158);
    ctx2d.lineTo(w * 0.66, 104);
    ctx2d.lineTo(w * 0.52, 104);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('BREAKAWAY', w * 0.5, 184, w - 20);
  }, { width: 160, height: 210, roughness: 0.36, metalness: 0.10 });
  mountSurfaceDecal('lamp_id_plaque_decal', idPlate, matIdDecal, [0.092, 0.128], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: breakawayOffset
  });

  // 4. Cantilevered Cobra-Head Luminaire Assembly (Single or Dual Arm)
  const armDirs = hasDualArm ? [1, -1] : [1];
  const armBaseY = L.mastH - 0.22;

  const armClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPoleTop * 2.55, 0.14, L.rPoleTop * 2.65, 0.018, 2, smoothVal));
  const armClamp = markNamedPart(makeMesh('lamp_arm_clamp', armClampGeo, matHazard));
  armClamp.position.set(0, armBaseY, 0);
  breakawayOffset.add(armClamp);
  armClampGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014, 0.022, L.headD * 0.64, 0.004, 1, 2.5));
  const photocellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.028, 0], [0.028, 0.032], [0.022, 0.044], [0, 0.044]
  ], 10, null, 34));

  for (const dir of armDirs) {
    const tag = dir > 0 ? 'f' : 'b';
    const armPts = [
      [0, armBaseY, dir * (L.rPoleTop * 0.7)],
      [0, armBaseY + L.armLift * 0.52, dir * (L.armReach * 0.36)],
      [0, armBaseY + L.armLift * 0.94, dir * (L.armReach * 0.74)],
      [0, armBaseY + L.armLift, dir * (L.armReach)]
    ];
    const armGeo = makeTaperedTube(armPts, [0.034, 0.030, 0.026, 0.024], 16, 10);
    const armMesh = markNamedPart(makeMesh(`lamp_davit_arm_${tag}`, armGeo, matPole));
    breakawayOffset.add(armMesh);
    armGeo.dispose();

    const braceStrut = makeStrutBetween(
      `lamp_arm_brace_${tag}`,
      [0, armBaseY - 0.20, dir * (L.rPoleTop * 0.95)],
      [0, armBaseY + L.armLift * 0.72, dir * (L.armReach * 0.54)],
      0.016,
      matHardware,
      { embed: 0.018, radialSeg: 8, parent: breakawayOffset }
    );
    markNamedPart(braceStrut);

    const headCenterZ = dir * (L.armReach + L.headD * 0.32);
    const headCenterY = armBaseY + L.armLift;

    const headHoodGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.headW, L.headH, L.headD, 0.030, L.headH * 0.54, 0.014, { upAxis: '-y' }));
    const headHood = markNamedPart(makeMesh(`lamp_luminaire_hood_${tag}`, headHoodGeo, matPole));
    headHood.position.set(0, headCenterY, headCenterZ);
    breakawayOffset.add(headHood);
    headHoodGeo.dispose();

    const headCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.88, 0.032, L.headD * 0.86, 0.012, 2, smoothVal, 0.86));
    const headCrown = makeMesh(`lamp_luminaire_crown_${tag}`, headCrownGeo, matHazard);
    headCrown.position.set(0, headCenterY + L.headH * 0.52, headCenterZ);
    breakawayOffset.add(headCrown);
    headCrownGeo.dispose();

    for (const [fIdx, fx] of [-0.068, -0.023, 0.023, 0.068].entries()) {
      const fin = makeMesh(`lamp_heat_fin_${tag}_${fIdx + 1}`, finGeo, matHardware);
      fin.position.set(fx, headCenterY + L.headH * 0.68, headCenterZ - dir * 0.02);
      breakawayOffset.add(fin);
    }

    const photocell = makeMesh(`lamp_photocell_${tag}`, photocellGeo, matRubber);
    photocell.position.set(0, headCenterY + L.headH * 0.66, headCenterZ - dir * (L.headD * 0.28));
    breakawayOffset.add(photocell);

    const ledPlateGeo = makeRoundedBox(L.headW - 0.072, 0.016, L.headD - 0.080, 0.004, 1, 2.2);
    const ledPlate = markNamedPart(makeMesh(`lamp_led_core_${tag}`, ledPlateGeo, matLed, false));
    ledPlate.position.set(0, headCenterY - L.headH * 0.08, headCenterZ);
    breakawayOffset.add(ledPlate);
    ledPlateGeo.dispose();

    const lensGeo = makeRoundedBox(L.headW - 0.064, 0.018, L.headD - 0.070, 0.008, 2, 2.2);
    const lensMesh = markNamedPart(makeMesh(`lamp_diffuser_lens_${tag}`, lensGeo, matLens, false));
    lensMesh.position.set(0, headCenterY - L.headH * 0.44, headCenterZ);
    breakawayOffset.add(lensMesh);
    lensGeo.dispose();
  }
  finGeo.dispose();
  photocellGeo.dispose();

  // 5. Optional Side-Mounted Street Sign Bracket & Double-Sided Decal
  if (hasStreetSign) {
    const signClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPoleMid * 2.45, 0.09, L.rPoleMid * 2.45, 0.014, 2, smoothVal));
    const signClamp = makeMesh('lamp_sign_clamp', signClampGeo, matHardware);
    signClamp.position.set(0, L.signY, 0);
    breakawayOffset.add(signClamp);
    signClampGeo.dispose();

    const signCenterX = L.rPoleMid + 0.08 + L.signW * 0.5;
    for (const [rIdx, ry] of [L.signY + L.signH * 0.34, L.signY - L.signH * 0.34].entries()) {
      makeStrutBetween(
        `lamp_sign_arm_${rIdx + 1}`,
        [L.rPoleMid * 0.85, ry, 0],
        [signCenterX - L.signW * 0.42, ry, 0],
        0.011,
        matHardware,
        { embed: 0.014, radialSeg: 8, parent: breakawayOffset }
      );
    }

    const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, 0.024, 0.008, 2, 2.5));
    const signBoard = markNamedPart(makeMesh('lamp_street_sign_board', signBoardGeo, matHardware));
    signBoard.position.set(signCenterX, L.signY, 0);
    breakawayOffset.add(signBoard);
    signBoardGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_lamp_street_sign', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F8FAFC';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F8FAFC';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SECTOR 04', w * 0.5, h * 0.42, w - 44);
      ctx2d.fillStyle = '#F2B824';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('CIVIC BLVD', w * 0.5, h * 0.74, w - 44);
    }, { width: 320, height: 168, roughness: 0.34, metalness: 0.08 });

    mountSurfaceDecal('lamp_sign_face_front', signBoard, matSignDecal, [L.signW * 0.90, L.signH * 0.88], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: breakawayOffset
    });
    mountSurfaceDecal('lamp_sign_face_back', signBoard, matSignDecal, [L.signW * 0.90, L.signH * 0.88], {
      face: '-z',
      surfaceOffset: 0.0045,
      parent: breakawayOffset
    });
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', breakawayOffset, [0, L.mastH + 0.082, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.boxY, -L.rPed - L.boxD * 0.45], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', breakawayOffset, [L.rPoleMid + 0.015, L.signY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, pedMesh, hazardCollar, lowerFlange], {
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_lamp_mast',
    type: 'capsule',
    parentNode: breakawayOffset,
    center: [0, L.mastH * 0.5, 0],
    radius: L.rPoleBase * 1.15,
    height: L.mastH,
    axis: 'y',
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