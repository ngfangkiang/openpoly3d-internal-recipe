// Asset: tactical_gate_arm | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Tactical checkpoint barrier gate with armored pedestal, hydraulic piston, counterweight & pivoting boom arm.

export const meta = {
  id: 'tactical_gate_arm',
  name: 'Tactical Gate Arm',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'kinetic_barrier', 'toggleable_gate', 'customizable_colorway'],
  sceneTags: ['tactical', 'military', 'checkpoint', 'gate', 'barrier', 'security', 'trigger', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top deck of armored pedestal for auxiliary cameras, sirens, or status beacons',
    slot_1: 'Mid-span mounting point along the pivoting barrier boom for signage or warning strobes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_checkpoint',
      options: ['olive_checkpoint', 'desert_outpost', 'cyber_garrison']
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
    hasStopSignAndSkirt: {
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
      label: 'Olive Checkpoint Gate',
      values: { colorway: 'olive_checkpoint', accentColor: '', armLength: 2.6, hasStopSignAndSkirt: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Outpost Arm',
      values: { colorway: 'desert_outpost', accentColor: '', armLength: 1.8, hasStopSignAndSkirt: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Convoy Barrier',
      values: { colorway: 'olive_checkpoint', accentColor: '#FF9E2C', armLength: 3.4, hasStopSignAndSkirt: true, openAmount: 0.3, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Garrison Raised',
      values: { colorway: 'cyber_garrison', accentColor: '#00E5FF', armLength: 2.8, hasStopSignAndSkirt: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Desert Checkpoint',
      values: { colorway: 'desert_outpost', accentColor: '#FF3B4E', armLength: 2.4, hasStopSignAndSkirt: false, openAmount: 0.9, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'checkpoint_guard_booth',
    'concrete_jersey_barrier',
    'tactical_spike_strip',
    'checkpoint_floodlight_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, buildTelescopingPiston,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_checkpoint', 'desert_outpost', 'cyber_garrison'], 'olive_checkpoint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armLength = clamp(options.armLength, 1.8, 3.4, 2.6);
  const hasStopSignAndSkirt = options.hasStopSignAndSkirt !== undefined ? Boolean(options.hasStopSignAndSkirt) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armLength, hasStopSignAndSkirt, openAmount, nightMode, scale: scaleVal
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
    olive_checkpoint: {
      armor: '#4E5D46',
      darkSteel: '#323942',
      brightSteel: '#B2BECB',
      hazard: '#E5A923',
      concrete: '#7A828E',
      beamBase: '#DDE2E8',
      accent: '#FF3B4E',
      stripeDark: '#23272D',
      stripeLight: '#F2B82E'
    },
    desert_outpost: {
      armor: '#B89E74',
      darkSteel: '#3D3630',
      brightSteel: '#C2B7A6',
      hazard: '#E86A28',
      concrete: '#92887B',
      beamBase: '#E6DFD3',
      accent: '#FF9E2C',
      stripeDark: '#2E2620',
      stripeLight: '#E86A28'
    },
    cyber_garrison: {
      armor: '#39475C',
      darkSteel: '#252B35',
      brightSteel: '#B8C4D0',
      hazard: '#D4A24C',
      concrete: '#4E5663',
      beamBase: '#CFD8E3',
      accent: '#00E5FF',
      stripeDark: '#1E242E',
      stripeLight: '#E5B23C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_checkpoint;
  const beaconHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const armLen = armLength * S;
  const pedW = 0.54 * S;
  const pedH = 1.16 * S;
  const pedD = 0.50 * S;
  const plinthH = 0.14 * S;
  const flangeH = 0.045 * S;
  const roofH = 0.095 * S;
  const pedX = -armLen * 0.34;
  const pedBaseY = plinthH + flangeH;
  const pedTopY = pedBaseY + pedH;
  const roofTopY = pedTopY + roofH;
  const hingeX = pedX + 0.04 * S;
  const hingeY = pedBaseY + pedH * 0.68;
  const hingeZ = pedD * 0.5 + 0.095 * S;
  const beamH = 0.115 * S;
  const beamD = 0.068 * S;
  const cwLen = 0.42 * S;
  const openRad = openAmount * (80 * Math.PI / 180);

  const L = strictLayout({
    S, armLen, pedW, pedH, pedD, plinthH, flangeH, roofH,
    pedX, pedBaseY, pedTopY, roofTopY,
    hingeX, hingeY, hingeZ, beamH, beamD, cwLen, openRad
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const matConcrete = makeMat('mat_gate_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matArmor = makeMat('mat_gate_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.56, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matDarkSteel = makeMat('mat_gate_dark_steel', 'secondary_trim', {
    color: pal.darkSteel, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal'
  });
  const matBrightSteel = makeMat('mat_gate_bright_steel', 'metal_hardware', {
    color: pal.brightSteel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matHazard = makeMat('mat_gate_hazard', 'cloth_accent', {
    color: pal.hazard, roughness: 0.48, metalness: 0.12
  });
  const matBeam = makeMat('mat_gate_beam', 'primary_surface', {
    color: pal.beamBase, roughness: 0.44, metalness: 0.22
  });
  const matGlass = makeMat('mat_gate_beacon_glass', 'glass_clear', {
    color: beaconHex, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matEmissive = makeMat('mat_gate_emissive', 'emissive_core', {
    color: beaconHex, roughness: 0.16, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matOkLed = makeMat('mat_gate_ok_led', 'emissive_core', {
    color: '#3FB950', roughness: 0.18, metalness: 0.10,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.22,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_checkpoint;
    const bHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_gate_concrete) matByName.mat_gate_concrete.color.set(p.concrete);
    if (matByName.mat_gate_armor) matByName.mat_gate_armor.color.set(p.armor);
    if (matByName.mat_gate_dark_steel) matByName.mat_gate_dark_steel.color.set(p.darkSteel);
    if (matByName.mat_gate_bright_steel) matByName.mat_gate_bright_steel.color.set(p.brightSteel);
    if (matByName.mat_gate_hazard) matByName.mat_gate_hazard.color.set(p.hazard);
    if (matByName.mat_gate_beam) matByName.mat_gate_beam.color.set(p.beamBase);
    if (matByName.mat_gate_beacon_glass) matByName.mat_gate_beacon_glass.color.set(bHex);
    if (matByName.mat_gate_emissive) {
      matByName.mat_gate_emissive.color.set(bHex);
      setDayEmissive(matByName.mat_gate_emissive, bHex, 0.28);
      setNightEmissive(matByName.mat_gate_emissive, bHex, 1.65);
    }
    if (matByName.mat_gate_ok_led) {
      setDayEmissive(matByName.mat_gate_ok_led, '#3FB950', 0.22);
      setNightEmissive(matByName.mat_gate_ok_led, '#3FB950', 1.25);
    }
  });

  // 1. Concrete Foundation Plinth, Corner Bollards & Steel Flange
  const plinthW = L.pedW + 0.28 * S;
  const plinthD = L.pedD + 0.28 * S;
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(plinthW, L.plinthH, plinthD, 0.022 * S, 2, smoothVal, 0.93));
  const plinthMesh = markNamedPart(makeMesh('gate_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(L.pedX, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.10 * S, L.flangeH, L.pedD + 0.10 * S, 0.012 * S, 1, 2.8));
  const flangeMesh = markNamedPart(makeMesh('gate_base_flange', flangeGeo, matDarkSteel));
  flangeMesh.position.set(L.pedX, L.plinthH + L.flangeH * 0.5, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const rBollard = 0.036 * S;
  const bollardGeo = makeLatheProfile([
    [0, 0], [rBollard * 1.15, 0], [rBollard * 1.15, 0.03 * S],
    [rBollard, 0.04 * S], [rBollard * 0.92, 0.22 * S],
    [rBollard * 0.62, 0.255 * S], [0, 0.26 * S]
  ], 10);
  const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.024 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bollard = makeMesh(`gate_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matHazard);
      bollard.position.set(L.pedX + sx * (plinthW * 0.5 - 0.075 * S), L.plinthH - 0.012 * S, sz * (plinthD * 0.5 - 0.075 * S));
      animGroup.add(bollard);

      const bolt = makeMesh(`gate_flange_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrightSteel);
      bolt.position.set(L.pedX + sx * (L.pedW * 0.5 + 0.016 * S), L.plinthH + L.flangeH + 0.008 * S, sz * (L.pedD * 0.5 + 0.016 * S));
      animGroup.add(bolt);
    }
  }
  bollardGeo.dispose();
  boltGeo.dispose();

  // 2. Armored Pedestal Housing, Sloped Roof & Front/Back Panels
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.028 * S, 2, smoothVal, 0.95));
  const pedMesh = markNamedPart(makeMesh('gate_pedestal', pedGeo, matArmor));
  pedMesh.position.set(L.pedX, L.pedBaseY + L.pedH * 0.5, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.04 * S, 0.068 * S, L.pedD + 0.04 * S, 0.014 * S, 1, 2.8));
  const bumperMesh = makeMesh('gate_pedestal_bumper', bumperGeo, matDarkSteel);
  bumperMesh.position.set(L.pedX, L.pedBaseY + 0.14 * S, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const roofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.08 * S, L.roofH, L.pedD + 0.08 * S, 0.022 * S, 2, smoothVal, 0.88));
  const roofMesh = markNamedPart(makeMesh('gate_pedestal_roof', roofGeo, matDarkSteel));
  roofMesh.position.set(L.pedX, L.pedTopY + L.roofH * 0.5 - 0.006 * S, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  // Top cooling ribs for top-down detail
  const topRibGeo = makeRoundedBox(L.pedW * 0.42, 0.018 * S, 0.026 * S, 0.005 * S, 1, 2.8);
  for (let i = 0; i < 3; i++) {
    const rib = makeMesh(`gate_roof_rib_${i + 1}`, topRibGeo, matBrightSteel);
    rib.position.set(L.pedX - 0.08 * S, L.roofTopY + 0.002 * S, -0.10 * S + i * 0.085 * S);
    animGroup.add(rib);
  }
  topRibGeo.dispose();

  // Front recessed telemetry bay + 256x128 status display
  const frontPanelGeo = makeRecessedPanel(L.pedW * 0.62, 0.24 * S, 0.042 * S, 0.028 * S, 0.022 * S, 0.008 * S, { face: '+z' });
  const frontPanel = markNamedPart(makeMesh('gate_front_console', frontPanelGeo, matDarkSteel));
  frontPanel.position.set(L.pedX, L.pedBaseY + 0.40 * S, L.pedD * 0.5 + 0.006 * S);
  animGroup.add(frontPanel);
  frontPanelGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_gate_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SEC-GATE 04', w * 0.5, 48, w - 28);
    ctx2d.fillStyle = '#F2B82E';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CHECKPOINT ACTIVE', w * 0.5, 86, w - 28);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(22, 100, w - 44, 10);
  }, {
    width: 256, height: 128, roughness: 0.20, metalness: 0.05, transparent: false,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.22,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('gate_console_screen', frontPanel, matScreenDecal, [L.pedW * 0.48, 0.16 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.018 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Back service hatch, louvered vents & armored cable conduits for back_34 richness
  const backHatchGeo = makeRecessedPanel(L.pedW * 0.70, L.pedH * 0.56, 0.040 * S, 0.032 * S, 0.020 * S, 0.008 * S, { face: '-z' });
  const backHatch = markNamedPart(makeMesh('gate_back_service_hatch', backHatchGeo, matDarkSteel));
  backHatch.position.set(L.pedX, L.pedBaseY + L.pedH * 0.54, -L.pedD * 0.5 - 0.006 * S);
  animGroup.add(backHatch);
  backHatchGeo.dispose();

  const louverGeo = makeRoundedBox(L.pedW * 0.50, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`gate_back_louver_${i + 1}`, louverGeo, matBrightSteel);
    louver.position.set(L.pedX, L.pedBaseY + L.pedH * 0.38 + i * 0.068 * S, -L.pedD * 0.5 - 0.016 * S);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const conduitPts = [
    [L.pedX + 0.14 * S, L.pedBaseY + 0.26 * S, -L.pedD * 0.5 + 0.02 * S],
    [L.pedX + 0.14 * S, L.pedBaseY + 0.22 * S, -L.pedD * 0.5 - 0.065 * S],
    [L.pedX + 0.14 * S, L.plinthH + 0.04 * S, -L.pedD * 0.5 - 0.065 * S],
    [L.pedX + 0.14 * S, L.plinthH - 0.02 * S, -L.pedD * 0.5 - 0.03 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.018 * S, 12, 8);
  const conduitMesh = makeMesh('gate_back_conduit', conduitGeo, matDarkSteel);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 3. Asymmetric Left-Side (-X) RFID Keypad Console & Manual Override Lever
  const scannerX = L.pedX - L.pedW * 0.5 - 0.062 * S;
  const scannerY = L.pedBaseY + L.pedH * 0.58;
  const scannerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.28 * S, 0.20 * S, 0.014 * S, 1, 2.8));
  const scannerMesh = markNamedPart(makeMesh('gate_rfid_scanner', scannerGeo, matDarkSteel));
  scannerMesh.position.set(scannerX, scannerY, 0.04 * S);
  animGroup.add(scannerMesh);
  scannerGeo.dispose();

  const visorGeo = makeRoundedBox(0.17 * S, 0.022 * S, 0.22 * S, 0.006 * S, 1, 2.6);
  const visorMesh = makeMesh('gate_scanner_hood', visorGeo, matHazard);
  visorMesh.position.set(scannerX - 0.01 * S, scannerY + 0.145 * S, 0.04 * S);
  visorMesh.rotation.z = 0.18;
  animGroup.add(visorMesh);
  visorGeo.dispose();

  const scannerLedGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  const scannerLed = makeMesh('gate_scanner_led', scannerLedGeo, matOkLed, false);
  scannerLed.position.set(scannerX - 0.068 * S, scannerY + 0.08 * S, 0.08 * S);
  animGroup.add(scannerLed);
  scannerLedGeo.dispose();

  // Manual override lever_pivot on -X side of pedestal
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    L.pedX - L.pedW * 0.5 - 0.02 * S, L.pedBaseY + L.pedH * 0.34, -0.08 * S
  ], {
    role: 'override_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [(openAmount - 0.5) * 0.65, 0, 0] });
  const leverBossGeo = new THREE.CylinderGeometry(0.036 * S, 0.042 * S, 0.048 * S, 10);
  const leverBoss = makeMesh('gate_lever_boss', leverBossGeo, matBrightSteel);
  leverBoss.rotation.z = Math.PI / 2;
  leverBoss.position.set(-0.015 * S, 0, 0);
  leverOffset.add(leverBoss);
  leverBossGeo.dispose();

  makeStrutBetween('gate_lever_shaft', [-0.03 * S, 0, 0], [-0.075 * S, 0.14 * S, 0], 0.011 * S, matBrightSteel, { parent: leverOffset, embed: 0.01 * S });
  const leverKnobGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
  const leverKnob = makeMesh('gate_lever_knob', leverKnobGeo, matHazard);
  leverKnob.position.set(-0.075 * S, 0.15 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 4. Roof Strobe Warning Beacon & Tactical Whip Antenna
  const beaconX = L.pedX + 0.10 * S;
  const beaconBaseY = L.roofTopY - 0.01 * S;
  const rDome = 0.072 * S;
  const beaconCollarGeo = makeLatheProfile([
    [0, 0], [rDome * 1.24, 0], [rDome * 1.24, 0.032 * S],
    [rDome * 1.05, 0.052 * S], [0, 0.052 * S]
  ], 14);
  const beaconCollar = markNamedPart(makeMesh('gate_beacon_collar', beaconCollarGeo, matDarkSteel));
  beaconCollar.position.set(beaconX, beaconBaseY, 0);
  animGroup.add(beaconCollar);
  beaconCollarGeo.dispose();

  const rCore = 0.042 * S;
  const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCore, 1)));
  const beaconCore = markNamedPart(makeMesh('gate_beacon_core', beaconCoreGeo, matEmissive, false));
  beaconCore.position.set(beaconX, beaconBaseY + 0.095 * S, 0);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [rDome * 0.96, 0], [rDome, 0.02 * S], [rDome * 0.98, 0.09 * S],
    [rDome * 0.78, 0.145 * S], [rDome * 0.36, 0.172 * S], [0, 0.178 * S]
  ], 16);
  const beaconDome = makeMesh('gate_beacon_dome', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(beaconX, beaconBaseY + 0.044 * S, 0);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  // Protective wire cage around beacon
  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + 0.3;
    const cx = beaconX + Math.cos(ang) * (rDome * 1.14);
    const cz = Math.sin(ang) * (rDome * 1.14);
    makeStrutBetween(`gate_beacon_cage_${i + 1}`, [cx, beaconBaseY + 0.035 * S, cz], [beaconX + Math.cos(ang) * (rDome * 0.32), beaconBaseY + 0.235 * S, Math.sin(ang) * (rDome * 0.32)], 0.007 * S, matDarkSteel, { parent: animGroup, embed: 0.008 * S });
  }
  const cageCapGeo = new THREE.CylinderGeometry(rDome * 0.42, rDome * 0.48, 0.016 * S, 10);
  const cageCap = makeMesh('gate_beacon_cage_cap', cageCapGeo, matDarkSteel);
  cageCap.position.set(beaconX, beaconBaseY + 0.235 * S, 0);
  animGroup.add(cageCap);
  cageCapGeo.dispose();

  // Whip antenna on rear-left corner of roof
  const antX = L.pedX - L.pedW * 0.36;
  const antZ = -L.pedD * 0.32;
  const antPts = [
    [antX, L.roofTopY - 0.01 * S, antZ],
    [antX - 0.02 * S, L.roofTopY + 0.24 * S, antZ - 0.015 * S],
    [antX - 0.055 * S, L.roofTopY + 0.50 * S, antZ - 0.03 * S]
  ];
  const antGeo = makeTaperedTube(antPts, [0.016 * S, 0.009 * S, 0.005 * S], 10, 6);
  const antMesh = makeMesh('gate_comms_antenna', antGeo, matDarkSteel);
  animGroup.add(antMesh);
  antGeo.dispose();

  // 5. Front Trunnion Housing & Stationary Piston Clevis Bracket
  const rFlange = 0.125 * S;
  const trunnionGeo = makeLatheProfile([
    [0, 0], [rFlange, 0], [rFlange, 0.032 * S],
    [rFlange * 0.68, 0.042 * S], [rFlange * 0.62, 0.105 * S], [0, 0.105 * S]
  ], 16);
  const trunnionMesh = markNamedPart(makeMesh('gate_trunnion_flange', trunnionGeo, matDarkSteel));
  trunnionMesh.rotation.x = Math.PI / 2;
  trunnionMesh.position.set(L.hingeX, L.hingeY, L.pedD * 0.5 - 0.012 * S);
  animGroup.add(trunnionMesh);
  trunnionGeo.dispose();

  const pistonAnchorA = [L.pedX + L.pedW * 0.34, L.pedBaseY + 0.22 * S, L.hingeZ];
  const clevisAGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.13 * S, 0.012 * S, 1, 2.8));
  const clevisAMesh = makeMesh('gate_piston_clevis_base', clevisAGeo, matDarkSteel);
  clevisAMesh.position.set(pistonAnchorA[0], pistonAnchorA[1], L.pedD * 0.5 + 0.045 * S);
  animGroup.add(clevisAMesh);
  clevisAGeo.dispose();

  // 6. Pivoting Tactical Boom Arm Assembly (boom_pivot -> boom_open_offset)
  const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', animGroup, [L.hingeX, L.hingeY, L.hingeZ], {
    role: 'gate_boom_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 82] },
    defaultOpenRatio: openAmount
  }));
  const boomOffset = makeOffsetGroup(boomPivot, 'boom_open_offset', { rot: [0, 0, L.openRad] });

  // Central clamp yoke
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.beamH + 0.075 * S, L.beamD + 0.052 * S, 0.016 * S, 1, 2.6));
  const yokeMesh = markNamedPart(makeMesh('gate_boom_yoke', yokeGeo, matDarkSteel));
  yokeMesh.position.set(0.03 * S, 0, 0);
  boomOffset.add(yokeMesh);
  yokeGeo.dispose();

  const hubCapGeo = new THREE.CylinderGeometry(0.048 * S, 0.052 * S, 0.032 * S, 12);
  const hubCap = makeMesh('gate_boom_hub_cap', hubCapGeo, matBrightSteel);
  hubCap.rotation.x = Math.PI / 2;
  hubCap.position.set(0, 0, (L.beamD + 0.052 * S) * 0.5 + 0.012 * S);
  boomOffset.add(hubCap);
  hubCapGeo.dispose();

  // Counterweight assembly (-X side of boom pivot)
  makeStrutBetween('gate_cw_bar_top', [-0.06 * S, 0.032 * S, 0], [-L.cwLen + 0.04 * S, 0.032 * S, 0], 0.015 * S, matBrightSteel, { parent: boomOffset, embed: 0.015 * S });
  makeStrutBetween('gate_cw_bar_bot', [-0.06 * S, -0.032 * S, 0], [-L.cwLen + 0.04 * S, -0.032 * S, 0], 0.015 * S, matBrightSteel, { parent: boomOffset, embed: 0.015 * S });

  const cwGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.21 * S, L.beamD + 0.065 * S, 0.018 * S, 2, smoothVal));
  const cwMesh = markNamedPart(makeMesh('gate_counterweight', cwGeo, matDarkSteel));
  cwMesh.position.set(-L.cwLen, 0, 0);
  boomOffset.add(cwMesh);
  cwGeo.dispose();

  // Main boom beam (+X side)
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armLen, L.beamH, L.beamD, 0.014 * S, 2, 2.6));
  const beamMesh = markNamedPart(makeMesh('gate_boom_beam', beamGeo, matBeam));
  beamMesh.position.set(L.armLen * 0.5, 0, 0);
  boomOffset.add(beamMesh);
  beamGeo.dispose();

  // Upper tactical truss rail on inner half of boom
  const trussLen = L.armLen * 0.44;
  const trussGeo = makeRoundedBox(trussLen, 0.028 * S, L.beamD * 0.55, 0.006 * S, 1, 2.8);
  const trussRail = makeMesh('gate_boom_truss_rail', trussGeo, matDarkSteel);
  trussRail.position.set(trussLen * 0.5 + 0.08 * S, L.beamH * 0.5 + 0.048 * S, 0);
  boomOffset.add(trussRail);
  trussGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const tx = 0.14 * S + i * (trussLen * 0.44);
    makeStrutBetween(`gate_truss_post_${i + 1}`, [tx, L.beamH * 0.42, 0], [tx + 0.04 * S, L.beamH * 0.5 + 0.048 * S, 0], 0.010 * S, matBrightSteel, { parent: boomOffset, embed: 0.010 * S });
  }

  // Boom end-cap bumper
  const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.beamH + 0.018 * S, L.beamD + 0.016 * S, 0.014 * S, 1, 2.6));
  const tipCap = makeMesh('gate_boom_tip_cap', tipCapGeo, matHazard);
  tipCap.position.set(L.armLen + 0.022 * S, 0, 0);
  boomOffset.add(tipCap);
  tipCapGeo.dispose();

  // High-contrast diagonal hazard stripe decal on BOTH +Z and -Z faces of boom
  const matStripeDecal = makeCanvasDecal('mat_gate_hazard_stripes', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stripeLight;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripeDark;
    const stripeW = 48;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.85, 0);
      ctx2d.lineTo(x + h * 0.85, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#14181E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(3, 3, w - 6, h - 6);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.08, transparent: false });

  mountSurfaceDecal('gate_boom_stripes_front', beamMesh, matStripeDecal, [L.armLen * 0.86, L.beamH * 0.72], {
    face: '+z',
    offsetUV: [0.08 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: boomOffset
  });
  mountSurfaceDecal('gate_boom_stripes_back', beamMesh, matStripeDecal, [L.armLen * 0.86, L.beamH * 0.72], {
    face: '-z',
    offsetUV: [-0.08 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: boomOffset
  });

  // Localized LED warning pods along the boom (+Z face)
  const rLed = 0.020 * S;
  const ledPodGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.8);
  const ledLensGeo = new THREE.SphereGeometry(rLed * 0.78, 8, 6);
  for (let i = 0; i < 3; i++) {
    const lx = L.armLen * (0.28 + i * 0.30);
    const pod = makeMesh(`gate_boom_led_pod_${i + 1}`, ledPodGeo, matDarkSteel);
    pod.position.set(lx, -L.beamH * 0.5 - 0.010 * S, 0);
    boomOffset.add(pod);

    const lens = makeMesh(`gate_boom_led_lens_${i + 1}`, ledLensGeo, matEmissive, false);
    lens.position.set(lx, -L.beamH * 0.5 - 0.012 * S, L.beamD * 0.25);
    boomOffset.add(lens);
  }
  ledPodGeo.dispose();
  ledLensGeo.dispose();

  // Piston clevis lug on boom underside + coupled telescoping hydraulic actuator
  const pistonAnchorB = [0.46 * S, -L.beamH * 0.5 - 0.032 * S, 0];
  const clevisBGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.068 * S, 0.065 * S, 0.010 * S, 1, 2.8));
  const clevisB = makeMesh('gate_piston_clevis_boom', clevisBGeo, matDarkSteel);
  clevisB.position.set(pistonAnchorB[0], -L.beamH * 0.5 - 0.016 * S, 0);
  boomOffset.add(clevisB);
  clevisBGeo.dispose();

  buildTelescopingPiston(
    'gate_piston',
    animGroup,
    pistonAnchorA,
    boomOffset,
    pistonAnchorB,
    [0.034 * S, 0.020 * S],
    { cylinder: matDarkSteel, rod: matBrightSteel },
    { maxStrokeRatio: 2.0, embed: 0.018 * S }
  );

  // 7. Conditional Tactical STOP Sign & Under-Boom Security Skirt
  if (hasStopSignAndSkirt) {
    const signX = L.armLen * 0.56;
    const signR = 0.21 * S;
    const octPts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      octPts.push([Math.cos(a) * signR, Math.sin(a) * signR]);
    }
    const signGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.022 * S, 0.006 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const signMesh = markNamedPart(makeMesh('gate_stop_sign', signGeo, matDarkSteel));
    signMesh.position.set(signX, 0, L.beamD * 0.5 + 0.028 * S);
    boomOffset.add(signMesh);
    signGeo.dispose();

    const clampGeo = makeRoundedBox(0.042 * S, L.beamH + 0.036 * S, 0.056 * S, 0.008 * S, 1, 2.6);
    for (const dx of [-0.075 * S, 0.075 * S]) {
      const cl = makeMesh(`gate_sign_clamp_${dx > 0 ? 'l' : 'r'}`, clampGeo, matBrightSteel);
      cl.position.set(signX + dx, 0, L.beamD * 0.25);
      boomOffset.add(cl);
    }
    clampGeo.dispose();

    const matStopDecal = makeCanvasDecal('mat_gate_stop_sign_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.46;
      ctx2d.fillStyle = '#C92A37';
      ctx2d.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const px = cx + Math.cos(a) * rad;
        const py = cy + Math.sin(a) * rad;
        if (i === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.lineWidth = 10;
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 64px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('STOP', cx, cy - 10, w * 0.72);
      ctx2d.font = 'bold 22px monospace';
      ctx2d.fillText('CHECKPOINT', cx, cy + 44, w * 0.66);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.05 });

    mountSurfaceDecal('gate_stop_sign_face', signMesh, matStopDecal, [signR * 1.88, signR * 1.88], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: boomOffset
    });

    // Under-boom anti-crawl security skirt bars
    const skirtStart = 0.72 * S;
    const skirtEnd = L.armLen - 0.14 * S;
    const skirtSpan = Math.max(0.4 * S, skirtEnd - skirtStart);
    const skirtDrop = 0.34 * S;
    const barCount = Math.max(4, Math.round(skirtSpan / (0.34 * S)));

    const skirtRailGeo = makeRoundedBox(skirtSpan + 0.04 * S, 0.026 * S, 0.028 * S, 0.006 * S, 1, 2.8);
    const skirtRail = markNamedPart(makeMesh('gate_skirt_rail', skirtRailGeo, matDarkSteel));
    skirtRail.position.set(skirtStart + skirtSpan * 0.5, -L.beamH * 0.5 - skirtDrop, 0);
    boomOffset.add(skirtRail);
    skirtRailGeo.dispose();

    const picketGeo = makeRoundedBox(0.026 * S, skirtDrop + 0.02 * S, 0.022 * S, 0.005 * S, 1, 2.8);
    for (let i = 0; i <= barCount; i++) {
      const bx = skirtStart + (i / barCount) * skirtSpan;
      const picket = makeMesh(`gate_skirt_bar_${i + 1}`, picketGeo, i % 2 === 0 ? matBrightSteel : matHazard);
      picket.position.set(bx, -L.beamH * 0.5 - skirtDrop * 0.5, 0);
      boomOffset.add(picket);
    }
    picketGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [L.pedX - 0.10 * S, L.roofTopY + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', boomOffset, [L.armLen * 0.52, L.beamH * 0.5 + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, pedMesh, roofMesh], {
    name: 'col_gate_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(boomOffset, {
    name: 'col_gate_boom',
    type: 'box',
    parentNode: boomOffset,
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