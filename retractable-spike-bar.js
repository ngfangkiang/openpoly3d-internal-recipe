// Asset: retractable_spike_bar | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (prismatic spike bar + arming lever)

export const meta = {
  id: 'retractable_spike_bar',
  name: 'Retractable Spike Bar',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'retractable_barrier', 'customizable_colorway'],
  sceneTags: ['trap', 'spike', 'barrier', 'security', 'trigger', 'hazard', 'obstacle'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of recessed spike trough for trigger sensors or status VFX',
    top_stack: 'Top deck of left actuator housing for mounting compact beacons or relays',
    slot_1: 'Moving crest of the retractable spike bar for impact or electric arc VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_industrial',
      options: ['hazard_industrial', 'tactical_slate', 'arcane_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barLength: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.20,
      max: 2.60,
      step: 0.20
    },
    spikeCount: {
      type: 'integer',
      group: 'structure',
      default: 7,
      min: 5,
      max: 11,
      step: 2
    },
    hasSideGuardRails: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    deployAmount: {
      type: 'number',
      group: 'state',
      default: 1.0,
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
      label: 'Industrial Hazard Deployed',
      values: { colorway: 'hazard_industrial', accentColor: '', barLength: 1.80, spikeCount: 7, hasSideGuardRails: true, deployAmount: 1.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Slate Strip',
      values: { colorway: 'tactical_slate', accentColor: '', barLength: 1.20, spikeCount: 5, hasSideGuardRails: false, deployAmount: 0.2, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Roadblock Bar',
      values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', barLength: 2.60, spikeCount: 11, hasSideGuardRails: true, deployAmount: 1.0, nightMode: false }
    },
    night_or_state: {
      label: 'Armed Night Lockdown',
      values: { colorway: 'arcane_iron', accentColor: '#FF3B6B', barLength: 2.00, spikeCount: 9, hasSideGuardRails: true, deployAmount: 1.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Retracted Safe Mode',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', barLength: 2.20, spikeCount: 7, hasSideGuardRails: false, deployAmount: 0.0, nightMode: false }
    }
  },
  relatedAssets: [
    'floor_pressure_plate',
    'wall_alarm_beacon',
    'security_lever_console',
    'retractable_road_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_industrial', 'tactical_slate', 'arcane_iron'], 'hazard_industrial');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barLength = clamp(options.barLength, 1.20, 2.60, 1.80);
  const spikeCount = clampInt(options.spikeCount, 5, 11, 7);
  const hasSideGuardRails = options.hasSideGuardRails !== undefined ? Boolean(options.hasSideGuardRails) : true;
  const deployAmount = clamp(options.deployAmount, 0.0, 1.0, 1.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barLength, spikeCount, hasSideGuardRails, deployAmount, nightMode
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
    hazard_industrial: {
      housing: '#3B424D',
      trim: '#E5A92E',
      spike: '#C6D1DC',
      iron: '#2B3038',
      rubber: '#23272E',
      glow: '#FF3B4E',
      glass: '#A8DCFA',
      decalBg: '#E5A92E',
      decalStripe: '#1F2329'
    },
    tactical_slate: {
      housing: '#4A5564',
      trim: '#7D8B9B',
      spike: '#D0D9E2',
      iron: '#2D343E',
      rubber: '#20242A',
      glow: '#00E5FF',
      glass: '#9ADCF8',
      decalBg: '#5D6A7B',
      decalStripe: '#1C2127'
    },
    arcane_iron: {
      housing: '#343642',
      trim: '#C99642',
      spike: '#B8C5D6',
      iron: '#24252E',
      rubber: '#1F1E26',
      glow: '#FF3B6B',
      glass: '#B8A8FA',
      decalBg: '#3D3548',
      decalStripe: '#C99642'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_industrial;
  const glowHex = resolveHex(accentColor, pal.glow);

  const barW = barLength;
  const housingH = 0.165;
  const housingD = 0.42;
  const footH = 0.022;
  const deckTopY = footH + housingH;
  const slotBorder = 0.068;
  const recessDepth = housingH * 0.72;
  const slotFloorY = deckTopY - recessDepth;
  const rampRunZ = 0.24;
  const rampPeakY = deckTopY - 0.024;
  const endBoxW = 0.26;
  const endBoxH = housingH + 0.055;
  const endBoxD = housingD + 0.08;
  const endBoxX = barW * 0.5 + endBoxW * 0.42;
  const carrierW = barW - slotBorder * 2.25;
  const carrierH = 0.052;
  const carrierD = 0.086;
  const spikeH = 0.235;
  const rSpikeBase = 0.036;
  const rCollar = 0.044;
  const rPiston = 0.020;
  const rBolt = 0.011;
  const rBeacon = 0.038;
  const spikeTravel = 0.205;
  const spikeRestBaseY = slotFloorY + carrierH * 0.45 - 0.082;
  const spikeTipLocalY = carrierH * 0.5 + spikeH;
  const smoothVal = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    barW, housingH, housingD, footH, deckTopY, slotBorder, recessDepth, slotFloorY,
    rampRunZ, rampPeakY, endBoxW, endBoxH, endBoxD, endBoxX,
    carrierW, carrierH, carrierD, spikeH, rSpikeBase, rCollar, rPiston, rBolt, rBeacon,
    spikeTravel, spikeRestBaseY, spikeTipLocalY, smoothVal, spikeCount
  });

  const matHousing = makeMat('mat_housing_steel', 'primary_surface', {
    color: pal.housing, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.80,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_hazard_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.45
  });
  const matSpike = makeMat('mat_spike_metal', 'metal_hardware', {
    color: pal.spike, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matRubber = makeMat('mat_rubber_pad', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_status_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_industrial;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_housing_steel) matByName.mat_housing_steel.color.set(p.housing);
    if (matByName.mat_hazard_trim) matByName.mat_hazard_trim.color.set(p.trim);
    if (matByName.mat_spike_metal) matByName.mat_spike_metal.color.set(p.spike);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_rubber_pad) matByName.mat_rubber_pad.color.set(p.rubber);
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(p.glass);
    if (matByName.mat_status_glow) {
      matByName.mat_status_glow.color.set(gHex);
      setDayEmissive(matByName.mat_status_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_status_glow, gHex, 1.45);
    }
  });

  // 1. Primary Recessed Floor Channel Housing
  const channelGeo = makeRecessedPanel(L.barW, L.housingH, L.housingD, L.slotBorder, L.recessDepth, 0.015, { upAxis: '+y' });
  const channelMesh = markNamedPart(makeMesh('spike_channel_base', channelGeo, matHousing));
  channelMesh.position.set(0, L.footH + L.housingH * 0.5, 0);
  animGroup.add(channelMesh);
  channelGeo.dispose();

  // Rubber Anchor Feet & Mounting Pads
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, L.footH, L.housingD + 0.04, 0.008, 1, 2.8));
  const footPositionsX = [-L.barW * 0.42, 0, L.barW * 0.42];
  for (const [fi, fx] of footPositionsX.entries()) {
    const foot = makeMesh(`anchor_foot_${fi + 1}`, footGeo, matRubber);
    foot.position.set(fx, L.footH * 0.5, 0);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Front (+Z) and Rear (-Z) Drive-Over Ramps with Anti-Slip Tread Ribs
  const rampPts = [
    [-0.02, 0.0],
    [L.rampRunZ, 0.0],
    [L.rampRunZ, 0.022],
    [0.015, L.rampPeakY],
    [-0.02, L.rampPeakY]
  ];
  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampPts, L.barW - 0.06, 0.010, {
    axis: 'x', cornerRadius: 0.008, bevelSegments: 2
  }));
  const rampFront = markNamedPart(makeMesh('ramp_apron_front', rampGeo, matIron));
  rampFront.position.set(0, 0, L.housingD * 0.5);
  animGroup.add(rampFront);

  const rampRear = markNamedPart(makeMesh('ramp_apron_rear', rampGeo, matIron));
  rampRear.rotation.y = Math.PI;
  rampRear.position.set(0, 0, -L.housingD * 0.5);
  animGroup.add(rampRear);
  rampGeo.dispose();

  // Anti-Slip Tread Ribs on Both Ramps
  const ribCount = Math.max(4, Math.round(L.barW * 3.5));
  const ribSpan = L.barW - 0.24;
  const ribSlopeAng = Math.atan2(L.rampPeakY - 0.022, L.rampRunZ - 0.015);
  const ribLen = Math.hypot(L.rampRunZ - 0.04, L.rampPeakY - 0.036);
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.014, ribLen, 0.004, 1, 2.6));
  for (let i = 0; i < ribCount; i++) {
    const t = ribCount > 1 ? i / (ribCount - 1) : 0.5;
    const rx = -ribSpan * 0.5 + t * ribSpan;
    for (const sz of [1, -1]) {
      const rib = makeMesh(`ramp_tread_${sz > 0 ? 'f' : 'b'}_${i + 1}`, ribGeo, matTrim);
      rib.position.set(rx, (L.rampPeakY + 0.022) * 0.5 + 0.005, sz * (L.housingD * 0.5 + L.rampRunZ * 0.52));
      rib.rotation.x = sz * ribSlopeAng;
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // 2. Deck Slot Trim Rails & Cross-Slot Aperture Bridges
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW - 0.04, 0.018, 0.052, 0.006, 1, 2.6));
  for (const sz of [1, -1]) {
    const rail = makeMesh(`deck_trim_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matTrim);
    rail.position.set(0, L.deckTopY + 0.007, sz * (L.housingD * 0.5 - 0.036));
    animGroup.add(rail);
  }
  railGeo.dispose();

  const spikeSpanX = L.carrierW - 0.16;
  const spikeStepX = L.spikeCount > 1 ? spikeSpanX / (L.spikeCount - 1) : 0;
  const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.016, L.housingD - 0.10, 0.004, 1, 2.6));
  for (let i = 0; i < L.spikeCount - 1; i++) {
    const bx = -spikeSpanX * 0.5 + (i + 0.5) * spikeStepX;
    const bridge = makeMesh(`slot_divider_${i + 1}`, bridgeGeo, matIron);
    bridge.position.set(bx, L.deckTopY - 0.002, 0);
    animGroup.add(bridge);
  }
  bridgeGeo.dispose();

  // 3. Left & Right End Actuator Housings + Rear Hydraulic Manifolds
  const endBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.endBoxW, L.endBoxH, L.endBoxD, 0.020, {
    segments: 2, smoothness: L.smoothVal, taper: 0.94
  }));
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.endBoxW * 0.72, 0.018, L.endBoxD * 0.72, 0.006, 1, 2.6));
  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt, 0], [L.rBolt, 0.012], [L.rBolt * 0.72, 0.017], [0, 0.017]
  ], 6);
  const statusStripGeo = makeRoundedBox(L.endBoxW * 0.62, 0.022, 0.018, 0.005, 1, 2.4);

  const endBoxMeshes = {};
  for (const sx of [1, -1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const box = markNamedPart(makeMesh(`actuator_housing_${tag}`, endBoxGeo, matHousing));
    box.position.set(sx * L.endBoxX, L.footH + L.endBoxH * 0.5, 0);
    animGroup.add(box);
    endBoxMeshes[tag] = box;

    const endFoot = makeMesh(`actuator_pad_${tag}`, makeRoundedBox(L.endBoxW + 0.03, L.footH, L.endBoxD + 0.03, 0.008, 1, 2.6), matRubber);
    endFoot.position.set(sx * L.endBoxX, L.footH * 0.5, 0);
    animGroup.add(endFoot);

    const hatch = makeMesh(`actuator_hatch_${tag}`, hatchGeo, matIron);
    hatch.position.set(sx * L.endBoxX, L.footH + L.endBoxH + 0.008, 0);
    animGroup.add(hatch);

    // Front & rear LED status bars on actuator housings
    for (const sz of [1, -1]) {
      const strip = makeMesh(`status_led_${tag}_${sz > 0 ? 'f' : 'b'}`, statusStripGeo, matGlow, false);
      strip.position.set(sx * L.endBoxX, L.footH + L.endBoxH * 0.72, sz * (L.endBoxD * 0.5 + 0.004));
      animGroup.add(strip);
    }

    // 4 Corner Hex Bolts on Top Hatch
    for (const bx of [-0.068, 0.068]) {
      for (const bz of [-0.125, 0.125]) {
        const bolt = makeMesh(`hatch_bolt_${tag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matSpike);
        bolt.position.set(sx * L.endBoxX + bx, L.footH + L.endBoxH + 0.015, bz);
        animGroup.add(bolt);
      }
    }

    // Rear Hydraulic Conduit Hose (Back-3/4 Mechanical Detail)
    const hosePts = [
      [sx * L.endBoxX, L.footH + L.endBoxH * 0.36, -L.endBoxD * 0.46],
      [sx * (L.endBoxX - 0.06), L.footH + L.endBoxH * 0.30, -L.endBoxD * 0.58],
      [sx * (L.barW * 0.44), L.footH + L.housingH * 0.42, -L.housingD * 0.52],
      [sx * (L.barW * 0.36), L.footH + L.housingH * 0.42, -L.housingD * 0.44]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.016, 12, 8);
    const hose = makeMesh(`hydraulic_conduit_${tag}`, hoseGeo, matRubber);
    animGroup.add(hose);
    hoseGeo.dispose();
  }
  endBoxGeo.dispose(); hatchGeo.dispose(); boltGeo.dispose(); statusStripGeo.dispose();

  // 4. Manual Arming Lever (hinge_mechanism canonical `lever_pivot`)
  const leverX = L.endBoxX + L.endBoxW * 0.5;
  const leverY = L.footH + L.endBoxH * 0.56;
  const gateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.11, 0.13, 0.008, 1, 2.6));
  const leverGate = makeMesh('arming_lever_gate', gateGeo, matIron);
  leverGate.position.set(leverX + 0.010, leverY, 0);
  animGroup.add(leverGate);
  gateGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX + 0.028, leverY, 0], {
    role: 'arming_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: deployAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', {
    rot: [(deployAmount * 2 - 1) * 0.58, 0, 0],
    pos: [0, 0, 0]
  });

  const bossGeo = makeLatheProfile([[0, 0], [0.028, 0], [0.028, 0.036], [0.020, 0.044], [0, 0.044]], 12);
  const leverBoss = makeMesh('arming_lever_boss', bossGeo, matTrim);
  leverBoss.rotation.z = -Math.PI * 0.5;
  leverBoss.position.set(-0.010, 0, 0);
  leverOffset.add(leverBoss);
  bossGeo.dispose();

  makeStrutBetween('arming_lever_shaft', [0.016, 0, 0], [0.016, 0.19, 0], [0.012, 0.010], matSpike, {
    embed: 0.014, radialSeg: 10, parent: leverOffset
  });

  const knobGeo = makeLatheProfile([
    [0, 0], [0.014, 0], [0.026, 0.016], [0.028, 0.048], [0.022, 0.068], [0, 0.072]
  ], 14);
  const leverKnob = markNamedPart(makeMesh('arming_lever_knob', knobGeo, matGlow));
  leverKnob.position.set(0.016, 0.185, 0);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // 5. Optional Side Guard Rails & Warning Beacons (Structure Toggle)
  if (hasSideGuardRails) {
    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [0.052, 0], [0.052, 0.022], [0.042, 0.038], [0, 0.038]
    ], 12);
    const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.72, 0)));
    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.055], [L.rBeacon * 0.82, 0.082], [L.rBeacon * 0.45, 0.096], [0, 0.100]
    ], 14);
    const beaconCapGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.85, 0], [L.rBeacon * 0.65, 0.014], [0, 0.016]
    ], 12);

    for (const sx of [1, -1]) {
      const tag = sx > 0 ? 'l' : 'r';
      // Protective Tubular Roll-Guard Arch Over End Actuator
      const archPts = [
        [sx * (L.endBoxX + 0.02), L.footH + L.endBoxH * 0.72, L.endBoxD * 0.42],
        [sx * (L.endBoxX + 0.04), L.footH + L.endBoxH + 0.12, L.endBoxD * 0.34],
        [sx * (L.endBoxX + 0.04), L.footH + L.endBoxH + 0.15, 0],
        [sx * (L.endBoxX + 0.04), L.footH + L.endBoxH + 0.12, -L.endBoxD * 0.34],
        [sx * (L.endBoxX + 0.02), L.footH + L.endBoxH * 0.72, -L.endBoxD * 0.42]
      ];
      const archGeo = makeTaperedTube(archPts, 0.018, 16, 10);
      const arch = markNamedPart(makeMesh(`guard_rail_arch_${tag}`, archGeo, matTrim));
      animGroup.add(arch);
      archGeo.dispose();

      // Warning Beacon Assembly on Rear Corner of Actuator Housing
      const bx = sx * (L.endBoxX - 0.02);
      const bz = -L.endBoxD * 0.22;
      const by = L.footH + L.endBoxH + 0.014;
      const bBase = makeMesh(`beacon_base_${tag}`, beaconBaseGeo, matIron);
      bBase.position.set(bx, by, bz);
      animGroup.add(bBase);

      const bCore = makeMesh(`beacon_core_${tag}`, beaconCoreGeo, matGlow, false);
      bCore.position.set(bx, by + 0.072, bz);
      animGroup.add(bCore);

      const bDome = makeMesh(`beacon_dome_${tag}`, beaconDomeGeo, matGlass, false);
      bDome.position.set(bx, by + 0.032, bz);
      animGroup.add(bDome);

      const bCap = makeMesh(`beacon_cap_${tag}`, beaconCapGeo, matIron);
      bCap.position.set(bx, by + 0.128, bz);
      animGroup.add(bCap);
    }
    beaconBaseGeo.dispose(); beaconCoreGeo.dispose(); beaconDomeGeo.dispose(); beaconCapGeo.dispose();
  }

  // 6. Retractable Spike Bar Assembly (Prismatic Linear Slide on +Y)
  const spikeBarPivot = markNamedPart(mountPivotAtLocal('spike_bar_pivot', animGroup, [0, L.spikeRestBaseY, 0], {
    role: 'spike_retract',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [0, L.spikeTravel] },
    defaultOpenRatio: deployAmount
  }));
  const spikeBarOffset = makeOffsetGroup(spikeBarPivot, 'spike_bar_offset', {
    rot: [0, 0, 0],
    pos: [0, deployAmount * L.spikeTravel, 0]
  });

  const carrierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.carrierW, L.carrierH, L.carrierD, 0.010, 1, 2.8));
  const carrierMesh = markNamedPart(makeMesh('spike_carrier_bar', carrierGeo, matIron));
  carrierMesh.position.set(0, 0, 0);
  spikeBarOffset.add(carrierMesh);
  carrierGeo.dispose();

  // Twin Hydraulic Guide Pistons Anchoring Carrier Into Trough
  const pistonGeo = makeLatheProfile([
    [0, -0.22], [L.rPiston, -0.22], [L.rPiston, 0.01], [0, 0.01]
  ], 10);
  for (const sx of [-1, 1]) {
    const piston = makeMesh(`guide_piston_${sx > 0 ? 'l' : 'r'}`, pistonGeo, matSpike);
    piston.position.set(sx * (L.carrierW * 0.36), 0, 0);
    spikeBarOffset.add(piston);
  }
  pistonGeo.dispose();

  // Sculpted Fluted Spikes + Flanged Collars + Warning Bands
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rCollar, 0], [L.rCollar, 0.018], [L.rCollar * 0.84, 0.028], [0, 0.028]
  ], 8);
  const bandGeo = makeLatheProfile([
    [0, 0], [L.rSpikeBase * 0.94, 0], [L.rSpikeBase * 0.84, 0.028], [0, 0.028]
  ], 6);
  const rawSpikeGeo = makeLatheProfile([
    [0, 0],
    [L.rSpikeBase, 0],
    [L.rSpikeBase * 0.76, L.spikeH * 0.28],
    [L.rSpikeBase * 0.42, L.spikeH * 0.68],
    [0.002, L.spikeH],
    [0, L.spikeH]
  ], 6);
  const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(rawSpikeGeo));

  for (let i = 0; i < L.spikeCount; i++) {
    const sx = -spikeSpanX * 0.5 + i * spikeStepX;
    const collar = makeMesh(`spike_collar_${i + 1}`, collarGeo, matIron);
    collar.position.set(sx, L.carrierH * 0.5 - 0.004, 0);
    spikeBarOffset.add(collar);

    const band = makeMesh(`spike_band_${i + 1}`, bandGeo, matTrim);
    band.position.set(sx, L.carrierH * 0.5 + 0.020, 0);
    spikeBarOffset.add(band);

    const spike = makeMesh(`spike_blade_${i + 1}`, spikeGeo, matSpike);
    spike.position.set(sx, L.carrierH * 0.5 + 0.012, 0);
    spike.rotation.y = Math.PI / 6;
    spikeBarOffset.add(spike);
  }
  collarGeo.dispose(); bandGeo.dispose(); spikeGeo.dispose();

  // 7. High-Contrast Hazard Chevron Decals on Actuator Front & Rear Faces
  const matHazardDecal = makeCanvasDecal('mat_hazard_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.decalStripe;
    const stripeW = 28;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + stripeW, 0);
      ctx2d.lineTo(x + stripeW - h, h);
      ctx2d.lineTo(x - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181B20';
    ctx2d.fillRect(36, 18, w - 72, h - 36);
    ctx2d.strokeStyle = pal.decalBg;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(36, 18, w - 72, h - 36);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION // SPIKES', w * 0.5, h * 0.5 + 1, w - 96);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.12 });

  for (const tag of ['l', 'r']) {
    const host = endBoxMeshes[tag];
    mountSurfaceDecal(`actuator_hazard_front_${tag}`, host, matHazardDecal, [L.endBoxW * 0.78, 0.056], {
      face: '+z',
      offsetUV: [0, -0.025],
      surfaceOffset: 0.0045,
      parent: animGroup
    });
    mountSurfaceDecal(`actuator_hazard_rear_${tag}`, host, matHazardDecal, [L.endBoxW * 0.78, 0.056], {
      face: '-z',
      offsetUV: [0, -0.025],
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.slotFloorY + 0.06, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [L.endBoxX, L.footH + L.endBoxH + 0.018, 0.08], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', spikeBarOffset, [0, L.spikeTipLocalY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider([channelMesh, rampFront, rampRear, endBoxMeshes.l, endBoxMeshes.r], {
    name: 'col_spike_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(spikeBarOffset, {
    name: 'col_spike_bar',
    type: 'box',
    parentNode: spikeBarOffset,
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