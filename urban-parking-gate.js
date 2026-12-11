// Asset: urban_parking_gate | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'urban_parking_gate',
  name: 'Urban Parking Gate',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_barrier', 'hinged_arm', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['urban', 'parking', 'gate', 'barrier', 'traffic', 'city', 'checkpoint', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of pedestal weather hood for auxiliary beacons, cameras, or signage',
    slot_1: 'Front service ledge on pedestal for keycards, badges, or small handheld props',
    slot_2: 'Upper side mount on ticket kiosk or housing flank for intercoms or sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civic_yellow',
      options: ['civic_yellow', 'metro_orange', 'cyber_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armLength: {
      type: 'number',
      group: 'proportion',
      default: 2.6,
      min: 1.8,
      max: 3.4,
      step: 0.2
    },
    hasKioskAndRest: {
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
      label: 'Civic Entry Gate',
      values: { colorway: 'civic_yellow', accentColor: '', armLength: 2.6, hasKioskAndRest: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Barrier',
      values: { colorway: 'metro_orange', accentColor: '', armLength: 1.8, hasKioskAndRest: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Boulevard Toll Gate',
      values: { colorway: 'civic_yellow', accentColor: '', armLength: 3.4, hasKioskAndRest: true, openAmount: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Active Checkpoint',
      values: { colorway: 'cyber_navy', accentColor: '#00E5FF', armLength: 2.8, hasKioskAndRest: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standalone Open Barrier',
      values: { colorway: 'metro_orange', accentColor: '#FF9E2C', armLength: 2.4, hasKioskAndRest: false, openAmount: 0.9, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'urban_parking_meter',
    'street_traffic_bollard',
    'parking_lot_pay_station',
    'roadside_speed_bump'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civic_yellow', 'metro_orange', 'cyber_navy'], 'civic_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armLength = clamp(options.armLength, 1.8, 3.4, 2.6);
  const hasKioskAndRest = options.hasKioskAndRest !== undefined ? Boolean(options.hasKioskAndRest) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armLength, hasKioskAndRest, openAmount, nightMode, scale: scaleVal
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
    civic_yellow: {
      body: '#E8B52E',
      bodyDark: '#363D47',
      stripe: '#D63B3B',
      beam: '#F2F5F8',
      concrete: '#828A94',
      steel: '#B4C0CC',
      iron: '#39414B',
      rubber: '#2B3038',
      beacon: '#FF9E2C',
      signalGo: '#36D37C',
      signalStop: '#FF3B4E',
      screenGlow: '#38D9FF'
    },
    metro_orange: {
      body: '#E0682B',
      bodyDark: '#2F3640',
      stripe: '#F5F7FA',
      beam: '#D93B3B',
      concrete: '#7D848E',
      steel: '#BCC7D3',
      iron: '#333A44',
      rubber: '#262B32',
      beacon: '#FFAE34',
      signalGo: '#2ECC71',
      signalStop: '#FF384C',
      screenGlow: '#FFAA3B'
    },
    cyber_navy: {
      body: '#2C496E',
      bodyDark: '#1E2733',
      stripe: '#00C8E8',
      beam: '#E8F0F8',
      concrete: '#69727E',
      steel: '#9FB1C4',
      iron: '#28303B',
      rubber: '#20252C',
      beacon: '#00E5FF',
      signalGo: '#00E5FF',
      signalStop: '#FF3B6B',
      screenGlow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.civic_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const goHex = resolveHex(accentColor, pal.signalGo);
  const isGateOpen = openAmount >= 0.45;
  const activeSignalHex = isGateOpen ? goHex : pal.signalStop;
  const smoothness = roleProfile.smoothness || 2.35;

  const S = scaleVal;
  const plinthH = 0.085 * S;
  const plinthW = 0.56 * S;
  const plinthD = 0.52 * S;
  const plateH = 0.024 * S;
  const housingW = 0.42 * S;
  const housingH = 1.06 * S;
  const housingD = 0.38 * S;
  const hoodH = 0.068 * S;
  const hoodW = housingW + 0.044 * S;
  const hoodD = housingD + 0.036 * S;
  const bodyBaseY = plinthH + plateH;
  const hoodY = bodyBaseY + housingH + hoodH * 0.5;
  const roofTopY = bodyBaseY + housingH + hoodH;

  const hubY = bodyBaseY + housingH * 0.76;
  const hubProtrude = 0.056 * S;
  const hubZ = housingD * 0.5 + hubProtrude;
  const rHub = 0.082 * S;

  const armLen = armLength * S;
  const armH = 0.088 * S;
  const armD = 0.046 * S;
  const counterLen = 0.34 * S;

  const kioskW = 0.30 * S;
  const kioskH = 1.18 * S;
  const kioskD = 0.28 * S;
  const kioskX = housingW * 0.5 + kioskW * 0.5 + 0.20 * S;
  const restX = Math.max(armLen * 0.84, housingW * 0.5 + 0.55 * S);
  const rPost = 0.032 * S;
  const rBeacon = 0.056 * S;
  const rBolt = 0.014 * S;

  const L = strictLayout({
    S, plinthH, plinthW, plinthD, plateH,
    housingW, housingH, housingD, hoodH, hoodW, hoodD,
    bodyBaseY, hoodY, roofTopY,
    hubY, hubProtrude, hubZ, rHub,
    armLen, armH, armD, counterLen,
    kioskW, kioskH, kioskD, kioskX, restX,
    rPost, rBeacon, rBolt
  });

  const matConcrete = makeMat('mat_gate_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matBody = makeMat('mat_gate_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matDarkTrim = makeMat('mat_gate_dark_trim', 'secondary_trim', {
    color: pal.bodyDark, roughness: 0.52, metalness: 0.18, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_gate_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
  });
  const matBeam = makeMat('mat_gate_beam', 'primary_surface', {
    color: pal.beam, roughness: 0.38, metalness: 0.16
  });
  const matStripe = makeMat('mat_gate_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.34, metalness: 0.08
  });
  const matSteel = makeMat('mat_gate_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.40, depthWrite: false
  });
  const matBeaconCore = makeMat('mat_gate_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.18, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.25,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matSignalActive = makeMat('mat_gate_signal_active', 'emissive_core', {
    color: activeSignalHex, roughness: 0.16, metalness: 0.10,
    emissive: activeSignalHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: activeSignalHex, dayEmissiveIntensity: 0.32,
    nightEmissive: activeSignalHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: false
  });
  const matSignalIdle = makeMat('mat_gate_signal_idle', 'secondary_trim', {
    color: '#3A2328', roughness: 0.44, metalness: 0.10
  });
  const matTipLed = makeMat('mat_gate_tip_led', 'emissive_core', {
    color: pal.signalStop, roughness: 0.18, metalness: 0.10,
    emissive: pal.signalStop, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: pal.signalStop, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.signalStop, nightEmissiveIntensity: 1.40
  });
  const matNfcPad = makeMat('mat_gate_nfc_pad', 'emissive_core', {
    color: goHex, roughness: 0.20, metalness: 0.10,
    emissive: goHex, emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: goHex, dayEmissiveIntensity: 0.16,
    nightEmissive: goHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civic_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    const gHex = rHex(applied.accentColor, p.signalGo);
    const openNow = Number(applied.openAmount || 0) >= 0.45;
    const sigHex = openNow ? gHex : p.signalStop;
    if (matByName.mat_gate_concrete) matByName.mat_gate_concrete.color.set(p.concrete);
    if (matByName.mat_gate_body) matByName.mat_gate_body.color.set(p.body);
    if (matByName.mat_gate_dark_trim) matByName.mat_gate_dark_trim.color.set(p.bodyDark);
    if (matByName.mat_gate_beam) matByName.mat_gate_beam.color.set(p.beam);
    if (matByName.mat_gate_stripe) matByName.mat_gate_stripe.color.set(p.stripe);
    if (matByName.mat_gate_steel) matByName.mat_gate_steel.color.set(p.steel);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_beacon_core) {
      matByName.mat_gate_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_gate_beacon_core, bHex, 0.25);
      setNightEmissive(matByName.mat_gate_beacon_core, bHex, 1.55);
    }
    if (matByName.mat_gate_signal_active) {
      matByName.mat_gate_signal_active.color.set(sigHex);
      setDayEmissive(matByName.mat_gate_signal_active, sigHex, 0.32);
      setNightEmissive(matByName.mat_gate_signal_active, sigHex, 1.45);
    }
    if (matByName.mat_gate_tip_led) {
      matByName.mat_gate_tip_led.color.set(p.signalStop);
      setDayEmissive(matByName.mat_gate_tip_led, p.signalStop, 0.20);
      setNightEmissive(matByName.mat_gate_tip_led, p.signalStop, 1.40);
    }
    if (matByName.mat_gate_nfc_pad) {
      matByName.mat_gate_nfc_pad.color.set(gHex);
      setDayEmissive(matByName.mat_gate_nfc_pad, gHex, 0.16);
      setNightEmissive(matByName.mat_gate_nfc_pad, gHex, 1.15);
    }
  });

  // ---- 1. Grounded Pedestal Plinth & Housing ----
  const pedestalGroup = makeGroup('gate_pedestal_group');
  animGroup.add(pedestalGroup);

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, smoothness);
  const plinthMesh = markNamedPart(makeMesh('gate_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  pedestalGroup.add(plinthMesh);
  plinthGeo.dispose();

  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW + 0.065 * S, L.plateH, L.housingD + 0.065 * S, 0.008 * S, 1, 2.8));
  const basePlate = markNamedPart(makeMesh('gate_anchor_plate', basePlateGeo, matIron));
  basePlate.position.set(0, L.plinthH + L.plateH * 0.5, 0);
  pedestalGroup.add(basePlate);
  basePlateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`gate_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.housingW * 0.5 + 0.016 * S), L.plinthH + L.plateH + 0.009 * S, sz * (L.housingD * 0.5 + 0.016 * S));
      pedestalGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const housingGeo = makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.024 * S, 2, smoothness, 0.96);
  const housingMesh = markNamedPart(makeMesh('gate_main_housing', housingGeo, matBody));
  housingMesh.position.set(0, L.bodyBaseY + L.housingH * 0.5, 0);
  pedestalGroup.add(housingMesh);
  housingGeo.dispose();

  const bumperGeo = makeRoundedBox(L.housingW + 0.024 * S, 0.062 * S, L.housingD + 0.024 * S, 0.014 * S, 2, 2.3);
  const bumperMesh = markNamedPart(makeMesh('gate_lower_bumper', bumperGeo, matRubber));
  bumperMesh.position.set(0, L.bodyBaseY + 0.14 * S, 0);
  pedestalGroup.add(bumperMesh);
  bumperGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, L.hoodH, L.hoodD, 0.018 * S, 2, smoothness));
  const hoodMesh = markNamedPart(makeMesh('gate_weather_hood', hoodGeo, matDarkTrim));
  hoodMesh.position.set(0, L.hoodY, 0);
  pedestalGroup.add(hoodMesh);
  hoodGeo.dispose();

  // Front recessed service door & handle
  const frontDoorW = L.housingW * 0.68;
  const frontDoorH = L.housingH * 0.42;
  const frontDoorGeo = makeRecessedPanel(frontDoorW, frontDoorH, 0.026 * S, 0.022 * S, 0.014 * S, 0.006 * S, { face: '+z' });
  const frontDoor = markNamedPart(makeMesh('gate_front_service_door', frontDoorGeo, matDarkTrim));
  frontDoor.position.set(0, L.bodyBaseY + L.housingH * 0.40, L.housingD * 0.5 + 0.004 * S);
  pedestalGroup.add(frontDoor);
  frontDoorGeo.dispose();

  const doorLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.072 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const doorLatch = makeMesh('gate_service_latch', doorLatchGeo, matSteel);
  doorLatch.position.set(frontDoorW * 0.34, L.bodyBaseY + L.housingH * 0.40, L.housingD * 0.5 + 0.018 * S);
  pedestalGroup.add(doorLatch);
  doorLatchGeo.dispose();

  // Rear recessed vent bay & maintenance hatch (back_34 detail)
  const rearBayGeo = makeRecessedPanel(L.housingW * 0.72, L.housingH * 0.54, 0.026 * S, 0.024 * S, 0.014 * S, 0.006 * S, { face: '-z' });
  const rearBay = markNamedPart(makeMesh('gate_rear_service_bay', rearBayGeo, matDarkTrim));
  rearBay.position.set(0, L.bodyBaseY + L.housingH * 0.52, -L.housingD * 0.5 - 0.004 * S);
  pedestalGroup.add(rearBay);
  rearBayGeo.dispose();

  const louverGeo = makeRoundedBox(L.housingW * 0.52, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < 5; i++) {
    const louver = makeMesh(`gate_rear_louver_${i + 1}`, louverGeo, matIron);
    louver.position.set(0, L.bodyBaseY + L.housingH * 0.68 - i * 0.036 * S, -L.housingD * 0.5 - 0.008 * S);
    louver.rotation.x = 0.28;
    pedestalGroup.add(louver);
  }
  louverGeo.dispose();

  const rearHingeGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.052 * S, 8);
  for (const [hIdx, hy] of [[1, 0.36], [2, 0.66]]) {
    const hinge = makeMesh(`gate_rear_hinge_${hIdx}`, rearHingeGeo, matSteel);
    hinge.position.set(-L.housingW * 0.36, L.bodyBaseY + L.housingH * hy, -L.housingD * 0.5 - 0.014 * S);
    pedestalGroup.add(hinge);
  }
  rearHingeGeo.dispose();

  // Side reinforcement ribs
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.housingH * 0.64, 0.048 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`gate_side_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matDarkTrim);
    rib.position.set(sx * (L.housingW * 0.5 + 0.006 * S), L.bodyBaseY + L.housingH * 0.54, 0);
    pedestalGroup.add(rib);
  }
  sideRibGeo.dispose();

  // ---- 2. Status Signal Pod & Roof Beacon ----
  const signalPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.22 * S, 0.068 * S, 0.014 * S, 2, 2.4));
  const signalPod = markNamedPart(makeMesh('gate_signal_pod', signalPodGeo, matIron));
  signalPod.position.set(-L.housingW * 0.5 - 0.048 * S, L.bodyBaseY + L.housingH * 0.84, L.housingD * 0.16);
  pedestalGroup.add(signalPod);
  signalPodGeo.dispose();

  const lensGeo = new THREE.SphereGeometry(0.030 * S, 12, 8);
  const topLens = makeMesh('gate_signal_stop_lens', lensGeo, isGateOpen ? matSignalIdle : matSignalActive, false);
  topLens.scale.set(1, 1, 0.45);
  topLens.position.set(-L.housingW * 0.5 - 0.048 * S, L.bodyBaseY + L.housingH * 0.89, L.housingD * 0.16 + 0.032 * S);
  pedestalGroup.add(topLens);

  const botLens = makeMesh('gate_signal_go_lens', lensGeo, isGateOpen ? matSignalActive : matSignalIdle, false);
  botLens.scale.set(1, 1, 0.45);
  botLens.position.set(-L.housingW * 0.5 - 0.048 * S, L.bodyBaseY + L.housingH * 0.79, L.housingD * 0.16 + 0.032 * S);
  pedestalGroup.add(botLens);
  lensGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 1.24, 0],
    [L.rBeacon * 1.18, 0.028 * S],
    [L.rBeacon * 0.96, 0.038 * S],
    [0, 0.038 * S]
  ], 14);
  const beaconBase = markNamedPart(makeMesh('gate_beacon_base', beaconBaseGeo, matIron));
  beaconBase.position.set(0, L.roofTopY - 0.008 * S, -0.02 * S);
  pedestalGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 0.62, 0],
    [L.rBeacon * 0.66, 0.055 * S],
    [L.rBeacon * 0.48, 0.095 * S],
    [0, 0.105 * S]
  ], 12);
  const beaconCore = markNamedPart(makeMesh('gate_beacon_core', beaconCoreGeo, matBeaconCore, false));
  beaconCore.position.set(0, L.roofTopY + 0.022 * S, -0.02 * S);
  pedestalGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 0.94, 0],
    [L.rBeacon * 0.98, 0.068 * S],
    [L.rBeacon * 0.78, 0.118 * S],
    [L.rBeacon * 0.36, 0.138 * S],
    [0, 0.142 * S]
  ], 16);
  const beaconDome = makeMesh('gate_beacon_dome', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(0, L.roofTopY + 0.024 * S, -0.02 * S);
  pedestalGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  for (let cIdx = 0; cIdx < 4; cIdx++) {
    const ang = (cIdx * Math.PI) * 0.5 + Math.PI * 0.25;
    const bx = Math.cos(ang) * L.rBeacon * 1.12;
    const bz = -0.02 * S + Math.sin(ang) * L.rBeacon * 1.12;
    makeStrutBetween(
      `gate_beacon_cage_${cIdx + 1}`,
      [bx, L.roofTopY + 0.018 * S, bz],
      [bx * 0.35, L.roofTopY + 0.168 * S, -0.02 * S + Math.sin(ang) * L.rBeacon * 0.38],
      0.007 * S,
      matSteel,
      { embed: 0.008 * S, radialSeg: 6, parent: pedestalGroup }
    );
  }

  // ---- 3. Decals on Housing Front & Rear ----
  const matFrontBadge = makeCanvasDecal('mat_gate_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8B52E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8B52E';
    ctx2d.fillRect(16, 16, w - 32, 34);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PARKING GATE', w * 0.5, 34, w - 44);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('LANE 01', w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('gate_front_sign_decal', frontDoor, matFrontBadge, [frontDoorW * 0.78, frontDoorH * 0.42], {
    face: '+z',
    offsetUV: [0, 0.03 * S],
    surfaceOffset: 0.0045 * S,
    parent: pedestalGroup
  });

  const matRearWarn = makeCanvasDecal('mat_gate_rear_warn', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1F242B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1F242B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.36, w - 36);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('AUTO BARRIER', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.40, metalness: 0.06 });

  mountSurfaceDecal('gate_rear_warn_decal', rearBay, matRearWarn, [L.housingW * 0.54, 0.11 * S], {
    face: '-z',
    offsetUV: [0, -0.14 * S],
    surfaceOffset: 0.0045 * S,
    parent: pedestalGroup
  });

  // ---- 4. Trunnion Flange & Articulated Boom Arm (`lever_pivot`) ----
  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rHub * 1.32, 0],
    [L.rHub * 1.28, 0.022 * S],
    [L.rHub * 0.88, 0.032 * S],
    [L.rHub * 0.84, L.hubProtrude + 0.012 * S],
    [0, L.hubProtrude + 0.012 * S]
  ], 16);
  const flangeMesh = markNamedPart(makeMesh('gate_trunnion_flange', flangeGeo, matIron));
  flangeMesh.rotation.x = Math.PI * 0.5;
  flangeMesh.position.set(0, L.hubY, L.housingD * 0.5 - 0.010 * S);
  pedestalGroup.add(flangeMesh);
  flangeGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hubY, L.hubZ], {
    role: 'barrier_arm_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 86] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, openAmount * 1.46] });

  const hubDrumGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rHub * 1.06, -0.028 * S],
    [L.rHub * 1.06, 0.038 * S],
    [L.rHub * 0.72, 0.048 * S],
    [0, 0.048 * S]
  ], 16);
  const hubDrum = markNamedPart(makeMesh('gate_boom_hub_drum', hubDrumGeo, matSteel));
  hubDrum.rotation.x = Math.PI * 0.5;
  leverOffset.add(hubDrum);
  hubDrumGeo.dispose();

  const hubBoltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.016 * S, 6);
  for (let bi = 0; bi < 6; bi++) {
    const a = (bi / 6) * Math.PI * 2;
    const hb = makeMesh(`gate_hub_bolt_${bi + 1}`, hubBoltGeo, matIron);
    hb.rotation.x = Math.PI * 0.5;
    hb.position.set(Math.cos(a) * L.rHub * 0.78, Math.sin(a) * L.rHub * 0.78, 0.042 * S);
    leverOffset.add(hb);
  }
  hubBoltGeo.dispose();

  const clampCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.armH + 0.034 * S, L.armD + 0.028 * S, 0.010 * S, 1, 2.8));
  const clampCollar = markNamedPart(makeMesh('gate_boom_clamp', clampCollarGeo, matIron));
  clampCollar.position.set(0.08 * S, 0, 0.008 * S);
  leverOffset.add(clampCollar);
  clampCollarGeo.dispose();

  // Counterweight tail (-X side of pivot, proud in +Z so zero housing clip)
  const counterStemGeo = makeRoundedBox(L.counterLen, L.armH * 0.74, L.armD * 0.88, 0.008 * S, 1, 2.6);
  const counterStem = makeMesh('gate_counterweight_stem', counterStemGeo, matIron);
  counterStem.position.set(-L.counterLen * 0.5, 0, 0.008 * S);
  leverOffset.add(counterStem);
  counterStemGeo.dispose();

  const counterWeightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.072 * S, 0.014 * S, 2, 2.5));
  const counterWeight = markNamedPart(makeMesh('gate_counterweight_block', counterWeightGeo, matDarkTrim));
  counterWeight.position.set(-L.counterLen + 0.04 * S, 0, 0.008 * S);
  leverOffset.add(counterWeight);
  counterWeightGeo.dispose();

  // Main boom arm (+X)
  const boomBeamGeo = makeRoundedBox(L.armLen, L.armH, L.armD, 0.012 * S, 2, smoothness);
  const boomBeam = markNamedPart(makeMesh('gate_boom_beam', boomBeamGeo, matBeam));
  boomBeam.position.set(L.armLen * 0.5, 0, 0.008 * S);
  leverOffset.add(boomBeam);
  boomBeamGeo.dispose();

  const stripeCount = Math.max(4, Math.floor((L.armLen - 0.34 * S) / (0.36 * S)));
  const stripeW = 0.16 * S;
  const stripeStep = (L.armLen - 0.36 * S) / stripeCount;
  const stripeGeo = makeRoundedBox(stripeW, L.armH + 0.008 * S, L.armD + 0.008 * S, 0.006 * S, 1, 2.6);
  for (let si = 0; si < stripeCount; si++) {
    const sx = 0.28 * S + si * stripeStep + stripeStep * 0.38;
    const stripe = makeMesh(`gate_boom_stripe_${si + 1}`, stripeGeo, matStripe);
    stripe.position.set(sx, 0, 0.008 * S);
    leverOffset.add(stripe);
  }
  stripeGeo.dispose();

  const boomBumperGeo = makeRoundedBox(L.armLen - 0.16 * S, 0.022 * S, L.armD * 0.72, 0.006 * S, 1, 2.4);
  const boomBumper = makeMesh('gate_boom_rubber_strip', boomBumperGeo, matRubber);
  boomBumper.position.set(L.armLen * 0.5 + 0.05 * S, -L.armH * 0.5 - 0.009 * S, 0.008 * S);
  leverOffset.add(boomBumper);
  boomBumperGeo.dispose();

  const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.armH + 0.012 * S, L.armD + 0.012 * S, 0.010 * S, 1, 2.6));
  const tipCap = markNamedPart(makeMesh('gate_boom_tip_cap', tipCapGeo, matIron));
  tipCap.position.set(L.armLen + 0.018 * S, 0, 0.008 * S);
  leverOffset.add(tipCap);
  tipCapGeo.dispose();

  const tipLedGeo = makeRoundedBox(0.024 * S, L.armH * 0.68, L.armD * 0.68, 0.006 * S, 1, 2.4);
  const tipLed = makeMesh('gate_boom_tip_led', tipLedGeo, matTipLed, false);
  tipLed.position.set(L.armLen + 0.052 * S, 0, 0.008 * S);
  leverOffset.add(tipLed);
  tipLedGeo.dispose();

  // Mid-boom octagonal STOP sign medallion
  const rStop = 0.135 * S;
  const octPts = [];
  for (let oi = 0; oi < 8; oi++) {
    const a = (oi * Math.PI) / 4 + Math.PI / 8;
    octPts.push([Math.cos(a) * rStop, Math.sin(a) * rStop]);
  }
  const stopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const stopSign = markNamedPart(makeMesh('gate_boom_stop_sign', stopGeo, matStripe));
  stopSign.position.set(L.armLen * 0.52, -L.armH * 0.5 - rStop - 0.028 * S, 0.008 * S);
  leverOffset.add(stopSign);
  stopGeo.dispose();

  for (const [mIdx, dx] of [[1, -0.048 * S], [2, 0.048 * S]]) {
    makeStrutBetween(
      `gate_stop_strap_${mIdx}`,
      [L.armLen * 0.52 + dx, -L.armH * 0.35, 0.008 * S],
      [L.armLen * 0.52 + dx, -L.armH * 0.5 - 0.046 * S, 0.008 * S],
      0.008 * S,
      matSteel,
      { embed: 0.010 * S, radialSeg: 6, parent: leverOffset }
    );
  }

  const matStopDecal = makeCanvasDecal('mat_gate_stop_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#C92A2A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STOP', w * 0.5, h * 0.52, w * 0.72);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.05 });

  mountSurfaceDecal('gate_stop_sign_front', stopSign, matStopDecal, [rStop * 1.66, rStop * 1.66], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: leverOffset
  });

  // ---- 5. Optional Side Ticket / NFC Kiosk & Far-End Rest Stanchion ----
  let kioskGroup = null;
  let restGroup = null;

  if (hasKioskAndRest) {
    kioskGroup = makeGroup('gate_kiosk_group');
    animGroup.add(kioskGroup);

    const kPlinthGeo = makeRoundedBox(L.kioskW + 0.12 * S, L.plinthH, L.kioskD + 0.12 * S, 0.016 * S, 2, smoothness);
    const kPlinth = markNamedPart(makeMesh('gate_kiosk_plinth', kPlinthGeo, matConcrete));
    kPlinth.position.set(-L.kioskX, L.plinthH * 0.5, 0);
    kioskGroup.add(kPlinth);
    kPlinthGeo.dispose();

    const kBodyGeo = makeRoundedBox(L.kioskW, L.kioskH, L.kioskD, 0.022 * S, 2, smoothness, 0.94);
    const kBody = markNamedPart(makeMesh('gate_kiosk_body', kBodyGeo, matDarkTrim));
    kBody.position.set(-L.kioskX, L.plinthH + L.kioskH * 0.5, 0);
    kioskGroup.add(kBody);
    kBodyGeo.dispose();

    const kVisorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kioskW + 0.036 * S, 0.048 * S, L.kioskD + 0.095 * S, 0.012 * S, 2, 2.4));
    const kVisor = markNamedPart(makeMesh('gate_kiosk_visor', kVisorGeo, matBody));
    kVisor.position.set(-L.kioskX, L.plinthH + L.kioskH + 0.014 * S, 0.036 * S);
    kioskGroup.add(kVisor);
    kVisorGeo.dispose();

    const kScreenBayW = L.kioskW * 0.76;
    const kScreenBayH = 0.24 * S;
    const kScreenBayGeo = makeRecessedPanel(kScreenBayW, kScreenBayH, 0.026 * S, 0.018 * S, 0.014 * S, 0.005 * S, { face: '+z' });
    const kScreenBay = markNamedPart(makeMesh('gate_kiosk_screen_bay', kScreenBayGeo, matIron));
    kScreenBay.position.set(-L.kioskX, L.plinthH + L.kioskH * 0.78, L.kioskD * 0.5 + 0.004 * S);
    kioskGroup.add(kScreenBay);
    kScreenBayGeo.dispose();

    const matKioskScreen = makeCanvasDecal('mat_gate_kiosk_screen', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0F1B26';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#38D9FF';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#38D9FF';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('TAP CARD', w * 0.5, h * 0.36, w - 36);
      ctx2d.fillStyle = '#E8F4FA';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText('OR TAKE TICKET', w * 0.5, h * 0.68, w - 36);
    }, {
      width: 256,
      height: 192,
      transparent: false,
      roughness: 0.22,
      metalness: 0.05,
      emissive: pal.screenGlow,
      emissiveIntensity: nightMode ? 0.95 : 0.20,
      dayEmissive: pal.screenGlow,
      dayEmissiveIntensity: 0.20,
      nightEmissive: pal.screenGlow,
      nightEmissiveIntensity: 0.95
    });

    mountSurfaceDecal('gate_kiosk_screen_decal', kScreenBay, matKioskScreen, [kScreenBayW * 0.78, kScreenBayH * 0.74], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.012 * S,
      surfaceOffset: 0.0035 * S,
      parent: kioskGroup
    });

    const nfcPadGeo = makeRoundedBox(0.11 * S, 0.085 * S, 0.016 * S, 0.008 * S, 1, 2.5);
    const nfcPad = markNamedPart(makeMesh('gate_kiosk_nfc_pad', nfcPadGeo, matNfcPad, false));
    nfcPad.position.set(-L.kioskX - 0.042 * S, L.plinthH + L.kioskH * 0.56, L.kioskD * 0.5 + 0.006 * S);
    kioskGroup.add(nfcPad);
    nfcPadGeo.dispose();

    const ticketSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.6));
    const ticketSlot = makeMesh('gate_kiosk_ticket_slot', ticketSlotGeo, matSteel);
    ticketSlot.position.set(-L.kioskX + 0.052 * S, L.plinthH + L.kioskH * 0.56, L.kioskD * 0.5 + 0.008 * S);
    kioskGroup.add(ticketSlot);
    ticketSlotGeo.dispose();

    const conduitGeo = makeTaperedTube([
      [-L.kioskX + L.kioskW * 0.42, L.plinthH + 0.06 * S, -0.04 * S],
      [-L.kioskX * 0.5, L.plinthH + 0.032 * S, -0.04 * S],
      [-L.housingW * 0.42, L.plinthH + 0.06 * S, -0.04 * S]
    ], 0.022 * S, 10, 8);
    const conduit = makeMesh('gate_kiosk_conduit', conduitGeo, matRubber);
    kioskGroup.add(conduit);
    conduitGeo.dispose();

    // Far-end boom support stanchion (U-cradle rest)
    restGroup = makeGroup('gate_rest_stanchion_group');
    animGroup.add(restGroup);

    const restPadGeo = makeRoundedBox(0.24 * S, 0.045 * S, 0.24 * S, 0.012 * S, 2, 2.4);
    const restPad = markNamedPart(makeMesh('gate_rest_concrete_pad', restPadGeo, matConcrete));
    restPad.position.set(L.restX, 0.0225 * S, L.hubZ + 0.008 * S);
    restGroup.add(restPad);
    restPadGeo.dispose();

    const restPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.018 * S, 0.16 * S, 0.006 * S, 1, 2.8));
    const restPlate = makeMesh('gate_rest_base_plate', restPlateGeo, matIron);
    restPlate.position.set(L.restX, 0.045 * S + 0.009 * S, L.hubZ + 0.008 * S);
    restGroup.add(restPlate);
    restPlateGeo.dispose();

    const cradleFloorY = L.hubY - L.armH * 0.5 - 0.022 * S;
    const postH = Math.max(0.25 * S, cradleFloorY - 0.055 * S);
    const restPostGeo = makeLatheProfile([
      [0, 0],
      [L.rPost * 1.15, 0],
      [L.rPost, 0.04 * S],
      [L.rPost, postH],
      [0, postH]
    ], 12);
    const restPost = markNamedPart(makeMesh('gate_rest_post', restPostGeo, matBody));
    restPost.position.set(L.restX, 0.055 * S, L.hubZ + 0.008 * S);
    restGroup.add(restPost);
    restPostGeo.dispose();

    const uHalfW = L.armD * 0.5 + 0.032 * S;
    const uInnerW = L.armD * 0.5 + 0.010 * S;
    const uForkPts = [
      [-uHalfW, 0.095 * S],
      [-uInnerW, 0.095 * S],
      [-uInnerW, 0.018 * S],
      [uInnerW, 0.018 * S],
      [uInnerW, 0.095 * S],
      [uHalfW, 0.095 * S],
      [uHalfW, -0.014 * S],
      [-uHalfW, -0.014 * S]
    ];
    const uForkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(uForkPts, 0.075 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const uFork = markNamedPart(makeMesh('gate_rest_cradle_fork', uForkGeo, matRubber));
    uFork.position.set(L.restX, cradleFloorY - 0.016 * S, L.hubZ + 0.008 * S);
    restGroup.add(uFork);
    uForkGeo.dispose();
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.roofTopY + 0.168 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.bodyBaseY + 0.172 * S, L.housingD * 0.5 + 0.022 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [hasKioskAndRest ? -L.kioskX : -L.housingW * 0.5 - 0.02 * S, L.bodyBaseY + L.housingH * 0.72, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(pedestalGroup, {
    name: 'col_gate_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(leverOffset, {
    name: 'col_gate_boom_arm',
    type: 'box',
    parentNode: leverOffset,
    layer: 'mechanism'
  });
  if (kioskGroup) {
    addAutoCollider(kioskGroup, {
      name: 'col_gate_kiosk',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }
  if (restGroup) {
    addAutoCollider(restGroup, {
      name: 'col_gate_rest_post',
      type: 'box',
      parentNode: animGroup,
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