// Asset: vault_laser_tripgrid | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Armored twin-pylon vault laser tripgrid gate with optional overhead sensor bridge,
// crisscrossing emissive laser matrix, hinged service bay doors, and arming breaker lever.

export const meta = {
  id: 'vault_laser_tripgrid',
  name: 'Vault Laser Tripgrid',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'security_trap', 'trigger_mechanism', 'customizable_colorway'],
  sceneTags: ['vault', 'laser', 'tripgrid', 'security', 'trap', 'heist', 'trigger', 'scifi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center floor threshold zone inside the laser tripgrid corridor',
    slot_1: 'Left pylon recessed service bay for security keycards or power cells',
    top_stack: 'Top center of overhead sensor bridge or left pylon cap for surveillance props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vault_crimson',
      options: ['vault_crimson', 'cyber_cyan', 'amber_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    portalWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.15,
      max: 1.95,
      step: 0.05
    },
    beamCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasOverheadBridge: {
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
      label: 'Vault Crimson Gate',
      values: { colorway: 'vault_crimson', accentColor: '', portalWidth: 1.50, beamCount: 5, hasOverheadBridge: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Bollard Pair',
      values: { colorway: 'amber_hazard', accentColor: '', portalWidth: 1.15, beamCount: 3, hasOverheadBridge: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Maximum Security',
      values: { colorway: 'vault_crimson', accentColor: '', portalWidth: 1.95, beamCount: 7, hasOverheadBridge: true, openAmount: 0.4, nightMode: false }
    },
    night_or_state: {
      label: 'Nighttime Cyber Grid',
      values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', portalWidth: 1.55, beamCount: 6, hasOverheadBridge: true, openAmount: 0.2, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Maintenance Bollards',
      values: { colorway: 'amber_hazard', accentColor: '#FF9E2C', portalWidth: 1.70, beamCount: 4, hasOverheadBridge: false, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'vault_biometric_keypad',
    'armored_bank_vault_door',
    'ceiling_security_turret',
    'floor_pressure_plate_trap'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vault_crimson', 'cyber_cyan', 'amber_hazard'], 'vault_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const portalWidth = clamp(options.portalWidth, 1.15, 1.95, 1.50);
  const beamCount = clampInt(options.beamCount, 3, 7, 5);
  const hasOverheadBridge = options.hasOverheadBridge !== undefined ? Boolean(options.hasOverheadBridge) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, portalWidth, beamCount, hasOverheadBridge, openAmount, nightMode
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
    vault_crimson: { armor: '#4A525E', trim: '#282D35', metal: '#B8C4D0', hazard: '#D4A24C', beam: '#FF2A4B', led: '#FF3B6B' },
    cyber_cyan:    { armor: '#384659', trim: '#222834', metal: '#A9BACB', hazard: '#2F6FD6', beam: '#00E5FF', led: '#00E5FF' },
    amber_hazard:  { armor: '#535861', trim: '#2B2E33', metal: '#C4B79C', hazard: '#E5A93B', beam: '#FF9E2C', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.vault_crimson;
  const beamHex = resolveHex(accentColor, pal.beam);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = 1.0;
  const portalW = portalWidth * S;
  const pylonW = 0.30 * S;
  const pylonD = 0.38 * S;
  const pylonH = 1.96 * S;
  const plinthH = 0.085 * S;
  const plinthD = 0.48 * S;
  const pylonCenterX = portalW * 0.5 + pylonW * 0.5;
  const plinthW = portalW + pylonW * 2 + 0.16 * S;
  const bridgeH = 0.22 * S;
  const bridgeW = portalW + pylonW * 2 + 0.06 * S;
  const bridgeD = 0.34 * S;
  const bridgeY = plinthH + pylonH + bridgeH * 0.5 - 0.02 * S;
  const bridgeTopY = bridgeY + bridgeH * 0.5;
  const serviceY = plinthH + 0.72 * S;
  const serviceW = pylonW * 0.68;
  const serviceH = 0.42 * S;
  const doorW = serviceW + 0.02 * S;
  const doorH = serviceH + 0.02 * S;
  const consoleY = plinthH + 1.24 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.35, 2.65, 2.52);

  const L = strictLayout({
    S, portalW, pylonW, pylonD, pylonH, plinthH, plinthD, pylonCenterX, plinthW,
    bridgeH, bridgeW, bridgeD, bridgeY, bridgeTopY,
    serviceY, serviceW, serviceH, doorW, doorH, consoleY,
    beamCount, hasOverheadBridge, smoothVal
  });

  const matArmor = makeMat('mat_vault_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.54, metalness: 0.34, hdrMetalness: 0.64,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_vault_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_vault_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHazard = makeMat('mat_vault_hazard', 'cloth_accent', {
    color: pal.hazard, roughness: 0.44, metalness: 0.16
  });
  const matGlass = makeMat('mat_vault_glass', 'glass_clear', {
    color: '#B8E8FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matLaserCore = makeMat('mat_laser_core', 'emissive_core', {
    color: beamHex, roughness: 0.12, metalness: 0.10,
    emissive: beamHex, emissiveIntensity: nightMode ? 1.85 : 0.90,
    dayEmissive: beamHex, dayEmissiveIntensity: 0.90,
    nightEmissive: beamHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matLaserHalo = makeMat('mat_laser_halo', 'emissive_core', {
    color: beamHex, roughness: 0.16, metalness: 0.0,
    transparent: true, opacity: 0.22, depthWrite: false, renderOrder: 2,
    emissive: beamHex, emissiveIntensity: nightMode ? 1.15 : 0.48,
    dayEmissive: beamHex, dayEmissiveIntensity: 0.48,
    nightEmissive: beamHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vault_crimson;
    const bHex = rHex(applied.accentColor, p.beam);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_vault_armor) matByName.mat_vault_armor.color.set(p.armor);
    if (matByName.mat_vault_trim) matByName.mat_vault_trim.color.set(p.trim);
    if (matByName.mat_vault_metal) matByName.mat_vault_metal.color.set(p.metal);
    if (matByName.mat_vault_hazard) matByName.mat_vault_hazard.color.set(p.hazard);
    if (matByName.mat_laser_core) {
      matByName.mat_laser_core.color.set(bHex);
      setDayEmissive(matByName.mat_laser_core, bHex, 0.90);
      setNightEmissive(matByName.mat_laser_core, bHex, 1.85);
    }
    if (matByName.mat_laser_halo) {
      matByName.mat_laser_halo.color.set(bHex);
      setDayEmissive(matByName.mat_laser_halo, bHex, 0.48);
      setNightEmissive(matByName.mat_laser_halo, bHex, 1.15);
    }
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_status_led, lHex, 0.35);
      setNightEmissive(matByName.mat_status_led, lHex, 1.45);
    }
  });

  // 1. Floor Threshold Plinth & Central Core Channel
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, L.smoothVal, 0.97));
  const plinthMesh = markNamedPart(makeMesh('tripgrid_floor_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const channelW = L.portalW * 0.78;
  const channelGeo = makeRecessedPanel(channelW, 0.036 * S, 0.24 * S, 0.024 * S, 0.024 * S, 0.006 * S, { upAxis: '+y' });
  const channelMesh = markNamedPart(makeMesh('plinth_conduit_channel', channelGeo, matArmor));
  channelMesh.position.set(0, L.plinthH + 0.004 * S, 0);
  animGroup.add(channelMesh);
  channelGeo.dispose();

  const rampPts = [
    [-0.08 * S, 0],
    [0.08 * S, 0],
    [0.08 * S, L.plinthH * 0.72],
    [-0.02 * S, L.plinthH * 0.72]
  ];
  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampPts, L.portalW * 0.86, 0.006 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  for (const sz of [-1, 1]) {
    const ramp = makeMesh(`plinth_ramp_${sz > 0 ? 'f' : 'b'}`, rampGeo, matArmor);
    ramp.position.set(0, 0.002 * S, sz * (L.plinthD * 0.5 + 0.036 * S));
    if (sz > 0) ramp.rotation.y = Math.PI;
    animGroup.add(ramp);
  }
  rampGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_hazard_strip_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#23262B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A93B';
    const stripeW = 36;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h, 0);
      ctx2d.lineTo(x + h, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#181A1E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, { width: 512, height: 64, roughness: 0.52, metalness: 0.08 });

  mountSurfaceDecal('plinth_hazard_front', plinthMesh, matHazardDecal, [L.portalW * 0.84, 0.078 * S], {
    face: '+y',
    offsetUV: [0, -0.175 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });
  mountSurfaceDecal('plinth_hazard_rear', plinthMesh, matHazardDecal, [L.portalW * 0.84, 0.078 * S], {
    face: '+y',
    offsetUV: [0, 0.175 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Central Threshold Energy Core (core_pivot contract)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.plinthH + 0.018 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.006, bobHz: 1.2 }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
  const coreCrystal = makeMesh('threshold_energy_core', coreCrystalGeo, matStatusLed, false);
  coreCrystal.scale.set(1.35, 0.62, 0.85);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const grateBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.012 * S, 0.21 * S, 0.003 * S, 1, 2.8));
  for (const gx of [-0.26, -0.13, 0.13, 0.26]) {
    const bar = makeMesh(`plinth_grate_${gx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(gx) * 100)}`, grateBarGeo, matMetal);
    bar.position.set(gx * L.portalW * 0.8, L.plinthH + 0.016 * S, 0);
    animGroup.add(bar);
  }
  grateBarGeo.dispose();

  // 2. Twin Armored Emitter Pylons
  const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.024 * S, 2, L.smoothVal, 0.94));
  const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.056 * S, 0.18 * S, L.pylonD + 0.056 * S, 0.018 * S, 2, L.smoothVal, 0.92));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.036 * S, 0.095 * S, L.pylonD + 0.036 * S, 0.016 * S, 2, L.smoothVal, 0.95));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.022 * S, 0.055 * S, L.pylonD + 0.022 * S, 0.010 * S, 1, 2.8));
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.028 * S, L.pylonD * 0.62, 0.006 * S, 1, 2.8));
  const rearFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 0.66, 0.028 * S, 0.042 * S, 0.006 * S, 1, 2.8));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  const cellGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.014 * S], [0.022 * S, 0.022 * S],
    [0.022 * S, 0.24 * S], [0.026 * S, 0.248 * S], [0.024 * S, 0.262 * S], [0, 0.262 * S]
  ], 10);

  const pylonMeshes = {};
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const px = sx * L.pylonCenterX;

    const pylon = markNamedPart(makeMesh(`pylon_${side}_body`, pylonGeo, matArmor));
    pylon.position.set(px, L.plinthH + L.pylonH * 0.5 - 0.015 * S, 0);
    animGroup.add(pylon);
    pylonMeshes[side] = pylon;

    const boot = makeMesh(`pylon_${side}_boot`, bootGeo, matTrim);
    boot.position.set(px, L.plinthH + 0.075 * S, 0);
    animGroup.add(boot);

    const cap = makeMesh(`pylon_${side}_cap`, capGeo, matTrim);
    cap.position.set(px, L.plinthH + L.pylonH - 0.025 * S, 0);
    animGroup.add(cap);

    const collar = makeMesh(`pylon_${side}_collar`, collarGeo, matHazard);
    collar.position.set(px, L.plinthH + L.pylonH - 0.14 * S, 0);
    animGroup.add(collar);

    // Recessed inner laser emitter channel (native ±X upAxis)
    const emitterBayGeo = makeRecessedPanel(
      0.064 * S, L.pylonH * 0.76, L.pylonD * 0.56, 0.028 * S, 0.042 * S, 0.008 * S,
      { upAxis: sx > 0 ? '-x' : '+x' }
    );
    const emitterBay = markNamedPart(makeMesh(`pylon_${side}_emitter_channel`, emitterBayGeo, matTrim));
    emitterBay.position.set(px - sx * (L.pylonW * 0.5 - 0.020 * S), L.plinthH + L.pylonH * 0.50, 0);
    animGroup.add(emitterBay);
    emitterBayGeo.dispose();

    // Outer flank cooling fins
    for (let fi = 0; fi < 5; fi++) {
      const fin = makeMesh(`pylon_${side}_flank_fin_${fi + 1}`, finGeo, matMetal);
      fin.position.set(px + sx * (L.pylonW * 0.5 + 0.008 * S), L.plinthH + 1.18 * S + fi * 0.095 * S, 0);
      animGroup.add(fin);
    }

    // Rear cooling fins & armored conduit cable (back_34 detail)
    for (let ri = 0; ri < 4; ri++) {
      const rFin = makeMesh(`pylon_${side}_rear_fin_${ri + 1}`, rearFinGeo, matMetal);
      rFin.position.set(px, L.plinthH + 1.24 * S + ri * 0.11 * S, -L.pylonD * 0.5 - 0.010 * S);
      animGroup.add(rFin);
    }

    const rCable = 0.022 * S;
    const cablePts = [
      [px, L.plinthH + 0.92 * S, -L.pylonD * 0.5 + 0.015 * S],
      [px, L.plinthH + 0.78 * S, -L.pylonD * 0.5 - 0.075 * S],
      [px, L.plinthH + 0.36 * S, -L.pylonD * 0.5 - 0.088 * S],
      [px - sx * 0.05 * S, L.plinthH * 0.55, -L.plinthD * 0.5 + 0.025 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, [rCable, rCable, rCable, rCable * 1.15], 16, 8);
    const cableMesh = makeMesh(`pylon_${side}_rear_cable`, cableGeo, matTrim);
    animGroup.add(cableMesh);
    cableGeo.dispose();

    // Anchor bolts around base boot
    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`pylon_${side}_bolt_${bx > 0 ? 'p' : 'n'}_${bz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
        bolt.position.set(
          px + bx * (L.pylonW * 0.5 + 0.006 * S),
          L.plinthH + 0.165 * S,
          bz * (L.pylonD * 0.5 + 0.006 * S)
        );
        animGroup.add(bolt);
      }
    }

    // Recessed front service bay + power capacitor cells + hinged armored door
    const bayGeo = makeRecessedPanel(L.serviceW, L.serviceH, 0.074 * S, 0.024 * S, 0.050 * S, 0.008 * S, { upAxis: '+z' });
    const bayMesh = markNamedPart(makeMesh(`pylon_${side}_service_bay`, bayGeo, matTrim));
    bayMesh.position.set(px, L.serviceY, L.pylonD * 0.5 - 0.024 * S);
    animGroup.add(bayMesh);
    bayGeo.dispose();

    for (const [ci, cxOff] of [-0.048, 0, 0.048].entries()) {
      const cell = makeMesh(`pylon_${side}_cell_${ci + 1}`, cellGeo, ci === 1 ? matStatusLed : matMetal, false);
      cell.position.set(px + cxOff * S, L.serviceY - 0.13 * S, L.pylonD * 0.5 - 0.024 * S);
      animGroup.add(cell);
    }

    // Hinged door on outer front vertical edge so open swing clears portal walkway
    const hingeX = px + sx * (L.doorW * 0.5);
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, L.serviceY, L.pylonD * 0.5 + 0.018 * S], {
      role: 'service_door',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: sx > 0 ? [0, 95] : [-95, 0] },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, sx * openAmount * 1.48, 0] });

    const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, 0.024 * S, 0.008 * S, 1, 2.8));
    const doorPanel = makeMesh(`pylon_${side}_service_door`, doorGeo, matArmor);
    doorPanel.position.set(-sx * L.doorW * 0.5, 0, 0.008 * S);
    doorOffset.add(doorPanel);
    doorGeo.dispose();

    const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.095 * S, 0.022 * S, 0.005 * S, 1, 2.6));
    const handle = makeMesh(`pylon_${side}_door_handle`, handleGeo, matMetal);
    handle.position.set(-sx * (L.doorW - 0.028 * S), 0, 0.024 * S);
    doorOffset.add(handle);
    handleGeo.dispose();
  }
  pylonGeo.dispose(); bootGeo.dispose(); capGeo.dispose(); collarGeo.dispose();
  finGeo.dispose(); rearFinGeo.dispose(); rivetGeo.dispose(); cellGeo.dispose();

  // 3. Security Status Screen (Left Pylon) & Arming Breaker Lever (Right Pylon)
  const consoleFrameGeo = makeRecessedPanel(0.22 * S, 0.16 * S, 0.048 * S, 0.020 * S, 0.022 * S, 0.006 * S, { upAxis: '+z' });
  const screenFrame = markNamedPart(makeMesh('pylon_l_status_console', consoleFrameGeo, matTrim));
  screenFrame.position.set(L.pylonCenterX, L.consoleY, L.pylonD * 0.5 + 0.012 * S);
  animGroup.add(screenFrame);
  consoleFrameGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_vault_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D151E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = beamHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = beamHex;
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VAULT GRID', w * 0.5, 48, w - 32);
    ctx2d.fillStyle = '#E8F4FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText(`BEAMS: 0${L.beamCount} // ACTIVE`, w * 0.5, 84, w - 32);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 4 ? beamHex : '#324254';
      ctx2d.fillRect(28 + i * 34, 98, 24, 14);
    }
  }, {
    width: 256, height: 128, roughness: 0.18, metalness: 0.10, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.32,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  mountSurfaceDecal('pylon_l_screen_display', screenFrame, matScreenDecal, [0.17 * S, 0.11 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.016 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const breakerHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.056 * S, 0.010 * S, 1, 2.8));
  const breakerHousing = markNamedPart(makeMesh('pylon_r_breaker_housing', breakerHousingGeo, matTrim));
  breakerHousing.position.set(-L.pylonCenterX, L.consoleY, L.pylonD * 0.5 + 0.016 * S);
  animGroup.add(breakerHousing);
  breakerHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.pylonCenterX, L.consoleY, L.pylonD * 0.5 + 0.036 * S], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_arm_offset', { rot: [(-0.55 + openAmount * 1.10), 0, 0] });

  const leverShaft = makeStrutBetween('breaker_lever_shaft', [0, 0, -0.01 * S], [0, 0.11 * S, 0.075 * S], [0.012 * S, 0.010 * S], matMetal, {
    parent: leverOffset, embed: 0.008 * S, radialSeg: 8
  });
  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.034 * S, 0.034 * S, 0.010 * S, 1, 2.8));
  const leverGrip = makeMesh('breaker_lever_grip', leverGripGeo, matHazard);
  leverGrip.position.set(0, 0.11 * S, 0.078 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // Rear stencil decal on both pylons
  const matRearStencil = makeCanvasDecal('mat_rear_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5A93B';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HV-LASER', w * 0.5, 52, w - 28);
    ctx2d.fillStyle = '#CFD8E3';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('CLASS 4 SEC', w * 0.5, 92, w - 28);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.15 });

  mountSurfaceDecal('pylon_l_rear_stencil', pylonMeshes.l, matRearStencil, [0.20 * S, 0.10 * S], {
    face: '-z',
    offsetUV: [0, 0.10 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('pylon_r_rear_stencil', pylonMeshes.r, matRearStencil, [0.20 * S, 0.10 * S], {
    face: '-z',
    offsetUV: [0, 0.10 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Optional Overhead Sensor Bridge & Dual Beacons
  if (L.hasOverheadBridge) {
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeD, 0.020 * S, 2, L.smoothVal, 0.96));
    const bridgeMesh = markNamedPart(makeMesh('overhead_bridge', bridgeGeo, matArmor));
    bridgeMesh.position.set(0, L.bridgeY, 0);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    const bridgeTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.portalW * 0.88, 0.042 * S, L.bridgeD + 0.022 * S, 0.008 * S, 1, 2.8));
    const bridgeTrim = makeMesh('overhead_bridge_trim', bridgeTrimGeo, matHazard);
    bridgeTrim.position.set(0, L.bridgeY - L.bridgeH * 0.34, 0);
    animGroup.add(bridgeTrim);
    bridgeTrimGeo.dispose();

    // Gusset brackets anchoring bridge to pylons
    const gussetPts = [[0, 0], [0.16 * S, 0], [0, -0.18 * S]];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.16 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
    }));
    for (const sx of [-1, 1]) {
      const gusset = makeMesh(`bridge_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matTrim);
      gusset.position.set(sx * (L.portalW * 0.5 - 0.01 * S), L.bridgeY - L.bridgeH * 0.5 + 0.015 * S, 0);
      if (sx > 0) gusset.rotation.y = Math.PI;
      animGroup.add(gusset);
    }
    gussetGeo.dispose();

    // Top-down cooling louver ribs
    const topRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.portalW * 0.56, 0.028 * S, 0.036 * S, 0.006 * S, 1, 2.8));
    for (const rz of [-0.07, 0, 0.07]) {
      const rib = makeMesh(`bridge_top_rib_${Math.round((rz + 0.1) * 100)}`, topRibGeo, matMetal);
      rib.position.set(0, L.bridgeTopY + 0.008 * S, rz * S);
      animGroup.add(rib);
    }
    topRibGeo.dispose();

    // Dual top security strobe beacons
    const rBeacon = 0.044 * S;
    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [rBeacon * 1.25, 0], [rBeacon * 1.15, 0.032 * S], [rBeacon * 0.92, 0.038 * S], [0, 0.038 * S]
    ], 12);
    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [rBeacon * 0.88, 0], [rBeacon * 0.88, 0.042 * S], [rBeacon * 0.62, 0.072 * S], [0, 0.082 * S]
    ], 12);
    const beaconCoreGeo = new THREE.OctahedronGeometry(rBeacon * 0.45, 0);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const bx = sx * L.pylonCenterX;
      const bBase = makeMesh(`beacon_${side}_base`, beaconBaseGeo, matTrim);
      bBase.position.set(bx, L.bridgeTopY - 0.006 * S, 0);
      animGroup.add(bBase);

      const bCore = makeMesh(`beacon_${side}_core`, beaconCoreGeo, matStatusLed, false);
      bCore.position.set(bx, L.bridgeTopY + 0.056 * S, 0);
      animGroup.add(bCore);

      const bDome = makeMesh(`beacon_${side}_dome`, beaconDomeGeo, matGlass, false);
      bDome.position.set(bx, L.bridgeTopY + 0.028 * S, 0);
      animGroup.add(bDome);
    }
    beaconBaseGeo.dispose(); beaconDomeGeo.dispose(); beaconCoreGeo.dispose();

    // Overhead security ID badge decal
    const matBridgeBadge = makeCanvasDecal('mat_bridge_badge_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1D222A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#F2F6FA';
      ctx2d.font = 'bold 34px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('VAULT SECTOR 09', w * 0.5, 44, w - 24);
    }, { width: 384, height: 64, roughness: 0.36, metalness: 0.22 });

    mountSurfaceDecal('bridge_front_badge', bridgeMesh, matBridgeBadge, [0.56 * S, 0.092 * S], {
      face: '+z',
      offsetUV: [0, 0.024 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 5. Emitter Nozzles & Crisscrossing Laser Tripgrid Matrix
  const nozzleGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.022 * S], [0.024 * S, 0.036 * S],
    [0.026 * S, 0.052 * S], [0.018 * S, 0.058 * S], [0, 0.058 * S]
  ], 10);
  const rLens = 0.015 * S;
  const lensGeo = new THREE.SphereGeometry(rLens, 8, 6);

  const yMin = L.plinthH + 0.28 * S;
  const yMax = L.plinthH + L.pylonH - 0.26 * S;
  const emitterYs = [];
  const nozzleTipX = L.portalW * 0.5 - 0.034 * S;
  const rBeam = 0.0075 * S;
  const rHalo = 0.018 * S;

  for (let i = 0; i < L.beamCount; i++) {
    const t = L.beamCount > 1 ? i / (L.beamCount - 1) : 0.5;
    const ey = yMin + (yMax - yMin) * t;
    const zStagger = (i % 2 === 0 ? 1 : -1) * 0.032 * S;
    emitterYs.push({ y: ey, z: zStagger });

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const nozzle = makeMesh(`emitter_${side}_${i + 1}`, nozzleGeo, matMetal);
      nozzle.position.set(sx * (L.portalW * 0.5 + 0.012 * S), ey, zStagger);
      nozzle.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      animGroup.add(nozzle);

      const lens = makeMesh(`emitter_lens_${side}_${i + 1}`, lensGeo, matLaserCore, false);
      lens.position.set(sx * nozzleTipX, ey, zStagger);
      animGroup.add(lens);
    }

    // Horizontal laser beam + volumetric outer halo
    const pL = [nozzleTipX, ey, zStagger];
    const pR = [-nozzleTipX, ey, zStagger];
    makeStrutBetween(`laser_beam_h_${i + 1}`, pL, pR, rBeam, matLaserCore, {
      parent: animGroup, embed: 0.006 * S, radialSeg: 8, shadow: false
    });
    makeStrutBetween(`laser_halo_h_${i + 1}`, pL, pR, rHalo, matLaserHalo, {
      parent: animGroup, embed: 0.002 * S, radialSeg: 8, shadow: false
    });
  }

  // Diagonal criss-cross tripgrid beams for unmistakable heist laser web silhouette
  for (let i = 0; i < L.beamCount - 1; i += 2) {
    const a = emitterYs[i];
    const b = emitterYs[i + 1];
    const pAL = [nozzleTipX, a.y, a.z];
    const pBR = [-nozzleTipX, b.y, b.z];
    makeStrutBetween(`laser_beam_diag_a_${i + 1}`, pAL, pBR, rBeam * 0.85, matLaserCore, {
      parent: animGroup, embed: 0.006 * S, radialSeg: 8, shadow: false
    });
    makeStrutBetween(`laser_halo_diag_a_${i + 1}`, pAL, pBR, rHalo * 0.85, matLaserHalo, {
      parent: animGroup, embed: 0.002 * S, radialSeg: 8, shadow: false
    });

    const pAR = [-nozzleTipX, a.y, a.z];
    const pBL = [nozzleTipX, b.y, b.z];
    makeStrutBetween(`laser_beam_diag_b_${i + 1}`, pAR, pBL, rBeam * 0.85, matLaserCore, {
      parent: animGroup, embed: 0.006 * S, radialSeg: 8, shadow: false
    });
    makeStrutBetween(`laser_halo_diag_b_${i + 1}`, pAR, pBL, rHalo * 0.85, matLaserHalo, {
      parent: animGroup, embed: 0.002 * S, radialSeg: 8, shadow: false
    });
  }
  nozzleGeo.dispose(); lensGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.plinthH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.pylonCenterX, L.serviceY, L.pylonD * 0.5 - 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [
    L.hasOverheadBridge ? 0 : L.pylonCenterX,
    L.hasOverheadBridge ? L.bridgeTopY + 0.02 * S : L.plinthH + L.pylonH + 0.02 * S,
    0
  ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthH * 0.5, 0],
    halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5],
    layer: 'mechanism'
  });
  addCollider({
    name: 'col_pylon_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.pylonCenterX, L.plinthH + L.pylonH * 0.5, 0],
    halfExtents: [L.pylonW * 0.52, L.pylonH * 0.5, L.pylonD * 0.52],
    layer: 'mechanism'
  });
  addCollider({
    name: 'col_pylon_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.pylonCenterX, L.plinthH + L.pylonH * 0.5, 0],
    halfExtents: [L.pylonW * 0.52, L.pylonH * 0.5, L.pylonD * 0.52],
    layer: 'mechanism'
  });
  if (L.hasOverheadBridge) {
    addCollider({
      name: 'col_overhead_bridge',
      type: 'box',
      parentNode: animGroup,
      center: [0, L.bridgeY, 0],
      halfExtents: [L.bridgeW * 0.5, L.bridgeH * 0.5, L.bridgeD * 0.5],
      layer: 'mechanism'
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