// Asset: ablative_heat_shield | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'ablative_heat_shield',
  name: 'Ablative Heat Shield',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'aerospace_module', 'customizable_colorway'],
  sceneTags: ['space', 'heat_shield', 'ablative', 'reentry', 'aerospace', 'capsule', 'machinery', 'thermal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left cryogenic coolant and telemetry umbilical flange',
    port_b: 'Right cryogenic coolant and telemetry umbilical flange'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pica_char',
      options: ['pica_char', 'ceramic_white', 'titanium_proto']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shieldRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.96,
      step: 0.04
    },
    tileSectors: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasSensorArray: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'PICA-X Reentry Shield',
      values: { colorway: 'pica_char', accentColor: '', shieldRadius: 0.78, tileSectors: 8, hasSensorArray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Probe Shield',
      values: { colorway: 'ceramic_white', accentColor: '', shieldRadius: 0.62, tileSectors: 6, hasSensorArray: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Lander Heat Shield',
      values: { colorway: 'titanium_proto', accentColor: '', shieldRadius: 0.96, tileSectors: 12, hasSensorArray: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Thermal Test Active',
      values: { colorway: 'pica_char', accentColor: '#FF9E2C', shieldRadius: 0.82, tileSectors: 8, hasSensorArray: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Ceramic Flight Dish',
      values: { colorway: 'ceramic_white', accentColor: '#00E5FF', shieldRadius: 0.90, tileSectors: 10, hasSensorArray: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'reentry_crew_capsule',
    'orbital_docking_collar',
    'cryogenic_fuel_manifold',
    'spacecraft_rcs_thruster_pod'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pica_char', 'ceramic_white', 'titanium_proto'], 'pica_char');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shieldRadius = clamp(options.shieldRadius, 0.62, 0.96, 0.78);
  const tileSectors = clampInt(options.tileSectors, 6, 12, 8);
  const hasSensorArray = options.hasSensorArray !== undefined ? Boolean(options.hasSensorArray) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, shieldRadius, tileSectors, hasSensorArray, nightMode, scale: S
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    pica_char:      { ablative: '#4A3F3B', trim: '#2E2A2B', titanium: '#B8C4D0', rotorMetal: '#D4A24C', plinth: '#2A3038', glow: '#FF9E2C' },
    ceramic_white:  { ablative: '#DCE2E8', trim: '#525964', titanium: '#9EAAB8', rotorMetal: '#D4A24C', plinth: '#2E343D', glow: '#00E5FF' },
    titanium_proto: { ablative: '#6C5A4C', trim: '#3A414A', titanium: '#C8D2DC', rotorMetal: '#C97B3A', plinth: '#262B33', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.pica_char;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rShield = shieldRadius * S;
  const domeDepth = Math.max(0.20, shieldRadius * 0.34) * S;
  const baseH = 0.18 * S;
  const baseD = 1.04 * S;
  const mastX = rShield * 1.08 + 0.14 * S;
  const baseW = Math.max(1.56 * S, (mastX + 0.16 * S) * 2);
  const axleY = baseH + rShield + 0.18 * S;
  const hubZ = 0.10 * S;
  const cradleZ = -0.24 * S;
  const colW = 0.56 * S;
  const colD = 0.42 * S;
  const colH = (axleY - baseH) + 0.18 * S;
  const rGear = rShield * 0.74;
  const rHub = 0.17 * S;

  const L = strictLayout({
    S, rShield, domeDepth, baseW, baseH, baseD, mastX,
    axleY, hubZ, cradleZ, colW, colD, colH, rGear, rHub,
    tileSectors, hasSensorArray: hasSensorArray ? 1 : 0
  });

  const matAblative = makeMat('mat_shield_ablative', 'primary_surface', {
    color: pal.ablative,
    roughness: 0.86,
    metalness: 0.04,
    microKind: 'carbon_weave',
    aoAxis: 'radial_z',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_shield_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.74,
    metalness: 0.08,
    microKind: 'panel_lines',
    aoAxis: 'radial_z'
  });
  const matTitanium = makeMat('mat_shield_titanium', 'metal_hardware', {
    color: pal.titanium,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'panel_lines'
  });
  const matRotorMetal = makeMat('mat_shield_rotor_metal', 'metal_hardware', {
    color: pal.rotorMetal,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92,
    aoAxis: 'radial_z'
  });
  const matPlinth = makeMat('mat_shield_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.88,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_shield_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.20,
    transparent: true,
    opacity: 0.55,
    depthWrite: false
  });
  const matEmissive = makeMat('mat_shield_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matDiagScreen = makeCanvasDecal('mat_shield_diag_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B637D';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('TPS-ABLATIVE', 24, 52, w - 48);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('PEAK 1980 C', 24, 92, w - 48);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(28, h - 42);
    ctx2d.lineTo(w * 0.34, h - 84);
    ctx2d.lineTo(w * 0.62, h - 98);
    ctx2d.lineTo(w - 28, h - 54);
    ctx2d.stroke();
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('NOMINAL SEAL', 24, h - 18, w - 48);
  }, {
    width: 256,
    height: 192,
    roughness: 0.24,
    metalness: 0.08,
    transparent: false,
    dayEmissive: '#00E5FF',
    dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 1.10
  });

  const matGaugeDial = makeCanvasDecal('mat_shield_gauge_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E27';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.76, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('kPa', w * 0.5, h * 0.76, w * 0.5);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.22,
    metalness: 0.10,
    dayEmissive: '#FF9E2C',
    dayEmissiveIntensity: 0.18,
    nightEmissive: '#FF9E2C',
    nightEmissiveIntensity: 1.05
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pica_char;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shield_ablative) matByName.mat_shield_ablative.color.set(p.ablative);
    if (matByName.mat_shield_trim) matByName.mat_shield_trim.color.set(p.trim);
    if (matByName.mat_shield_titanium) matByName.mat_shield_titanium.color.set(p.titanium);
    if (matByName.mat_shield_rotor_metal) matByName.mat_shield_rotor_metal.color.set(p.rotorMetal);
    if (matByName.mat_shield_plinth) matByName.mat_shield_plinth.color.set(p.plinth);
    if (matByName.mat_shield_emissive) {
      matByName.mat_shield_emissive.color.set(g);
      setDayEmissive(matByName.mat_shield_emissive, g, 0.28);
      setNightEmissive(matByName.mat_shield_emissive, g, 1.55);
    }
    if (matByName.mat_shield_diag_screen) {
      setDayEmissive(matByName.mat_shield_diag_screen, '#00E5FF', 0.22);
      setNightEmissive(matByName.mat_shield_diag_screen, '#00E5FF', 1.10);
    }
    if (matByName.mat_shield_gauge_dial) {
      setDayEmissive(matByName.mat_shield_gauge_dial, g, 0.18);
      setNightEmissive(matByName.mat_shield_gauge_dial, g, 1.05);
    }
  });

  // --- Static Gantry Plinth & Bearing Pedestal ---
  const plinthGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.45);
  const plinthMesh = markNamedPart(makeMesh('shield_plinth_base', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.045 * S, 0.20 * S, 0.012 * S, 1, 2.6));
  const boltGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.036 * S], [0.022 * S, 0.048 * S], [0, 0.048 * S]], 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`shield_corner_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matTitanium);
      pad.position.set(sx * (L.baseW * 0.5 - 0.14 * S), L.baseH + 0.014 * S, sz * (L.baseD * 0.5 - 0.14 * S));
      animGroup.add(pad);

      const bolt = makeMesh(`shield_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matRotorMetal);
      bolt.position.set(sx * (L.baseW * 0.5 - 0.14 * S), L.baseH + 0.032 * S, sz * (L.baseD * 0.5 - 0.14 * S));
      animGroup.add(bolt);
    }
  }
  padGeo.dispose();
  boltGeo.dispose();

  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colD, 0.036 * S, 2, 2.5));
  const colMesh = markNamedPart(makeMesh('shield_pedestal_column', colGeo, matTitanium));
  colMesh.position.set(0, L.baseH + L.colH * 0.5 - 0.02 * S, L.cradleZ);
  animGroup.add(colMesh);
  colGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `shield_buttress_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.baseW * 0.34), L.baseH, L.cradleZ + 0.05 * S],
      [sx * (L.colW * 0.42), L.axleY - 0.10 * S, L.cradleZ + 0.02 * S],
      [0.055 * S, 0.042 * S],
      matTitanium,
      { embed: 0.03 * S, radialSeg: 10, parent: animGroup }
    );
  }

  const bearingLen = (L.hubZ - L.cradleZ) + 0.06 * S;
  const bearingGeo = makeLatheProfile([
    [0, 0],
    [L.rHub * 1.38, 0],
    [L.rHub * 1.38, 0.06 * S],
    [L.rHub * 1.18, 0.09 * S],
    [L.rHub * 1.18, bearingLen - 0.06 * S],
    [L.rHub * 1.30, bearingLen - 0.04 * S],
    [L.rHub * 1.30, bearingLen],
    [0, bearingLen]
  ], 18);
  bearingGeo.rotateX(Math.PI * 0.5);
  const bearingMesh = markNamedPart(makeMesh('shield_bearing_housing', bearingGeo, matTitanium));
  bearingMesh.position.set(0, L.axleY, L.cradleZ - 0.08 * S);
  animGroup.add(bearingMesh);
  bearingGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0], [0.145 * S, 0], [0.145 * S, 0.038 * S],
    [0.105 * S, 0.038 * S], [0.105 * S, 0.16 * S],
    [0.125 * S, 0.16 * S], [0.125 * S, 0.19 * S], [0, 0.19 * S]
  ], 14);
  const portY = L.baseH + 0.34 * S;
  for (const sx of [-1, 1]) {
    const port = markNamedPart(makeMesh(`shield_pipe_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matTitanium));
    port.rotation.z = -sx * Math.PI * 0.5;
    port.position.set(sx * (L.colW * 0.5 - 0.02 * S), portY, L.cradleZ);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  // Rear Telemetry Box & Diagnostic Screen (back_34 detail)
  const diagBoxGeo = makeRecessedPanel(0.42 * S, 0.32 * S, 0.12 * S, 0.032 * S, 0.028 * S, 0.012 * S, { upAxis: '-z' });
  const diagBox = markNamedPart(makeMesh('shield_diag_box', diagBoxGeo, matPlinth));
  diagBox.position.set(0, L.baseH + 0.44 * S, L.cradleZ - L.colD * 0.5 - 0.045 * S);
  animGroup.add(diagBox);
  diagBoxGeo.dispose();

  mountSurfaceDecal('shield_diag_screen', diagBox, matDiagScreen, [0.33 * S, 0.24 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.028 * S,
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Circular Pressure Gauge on -X Side of Pedestal
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [0.105 * S, 0], [0.105 * S, 0.042 * S], [0.095 * S, 0.050 * S], [0, 0.050 * S]
  ], 18);
  gaugeBezelGeo.rotateZ(Math.PI * 0.5);
  const gaugeBezel = markNamedPart(makeMesh('shield_pressure_gauge', gaugeBezelGeo, matRotorMetal));
  gaugeBezel.position.set(-L.colW * 0.5 + 0.01 * S, L.axleY - 0.24 * S, L.cradleZ);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  mountSurfaceDecal('shield_pressure_dial', gaugeBezel, matGaugeDial, [0.16 * S, 0.16 * S], {
    face: '-x',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Top Telemetry Status Beacon (strictly aft of shield plane)
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.085 * S, 0], [0.085 * S, 0.036 * S], [0.062 * S, 0.068 * S], [0, 0.068 * S]
  ], 12);
  const beaconBase = makeMesh('shield_beacon_base', beaconBaseGeo, matTitanium);
  beaconBase.position.set(0, L.baseH + L.colH - 0.03 * S, L.cradleZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconOrb = markNamedPart(makeMesh('shield_status_beacon', new THREE.SphereGeometry(0.064 * S, 12, 10), matEmissive, false));
  beaconOrb.position.set(0, L.baseH + L.colH + 0.062 * S, L.cradleZ);
  animGroup.add(beaconOrb);

  // Asymmetric Side Pyrometer Calibration Gantry (strictly outside 360° shield sweep cylinder)
  if (hasSensorArray) {
    const mastH = L.axleY - L.baseH + 0.14 * S;
    const mastGeo = makeLatheProfile([
      [0, 0], [0.075 * S, 0], [0.075 * S, 0.05 * S], [0.048 * S, 0.07 * S],
      [0.042 * S, mastH], [0, mastH]
    ], 12);
    const mastMesh = markNamedPart(makeMesh('shield_sensor_mast', mastGeo, matTitanium));
    mastMesh.position.set(L.mastX, L.baseH - 0.01 * S, L.hubZ + 0.14 * S);
    animGroup.add(mastMesh);
    mastGeo.dispose();

    const headPos = [L.mastX - 0.06 * S, L.axleY + 0.06 * S, L.hubZ + 0.24 * S];
    makeStrutBetween(
      'shield_sensor_arm',
      [L.mastX, L.axleY + 0.08 * S, L.hubZ + 0.14 * S],
      headPos,
      0.028 * S,
      matRotorMetal,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const sensorHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.16 * S, 0.018 * S, 1, 2.5));
    const sensorHead = markNamedPart(makeMesh('shield_pyrometer_head', sensorHeadGeo, matPlinth));
    sensorHead.position.set(headPos[0], headPos[1], headPos[2]);
    sensorHead.rotation.y = -0.58;
    animGroup.add(sensorHead);
    sensorHeadGeo.dispose();

    const lensGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.03 * S], [0, 0.03 * S]], 12);
    lensGeo.rotateX(Math.PI * 0.5);
    const lensMesh = makeMesh('shield_pyrometer_lens', lensGeo, matGlass, false);
    lensMesh.position.set(0, 0, -0.082 * S);
    sensorHead.add(lensMesh);
    lensGeo.dispose();

    const emitterMesh = makeMesh('shield_pyrometer_emitter', new THREE.SphereGeometry(0.024 * S, 8, 6), matEmissive, false);
    emitterMesh.position.set(0, 0.066 * S, 0);
    sensorHead.add(emitterMesh);
  }

  // --- Rotary Ablative Heat Shield Assembly (Centered at local [0, 0, 0]) ---
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.hubZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const evalDomeZ = (rFrac) => {
    const f = Math.min(1, Math.max(0, rFrac));
    return L.domeDepth * (1 - f * f * 0.84) + 0.03 * S;
  };

  // Primary Convex Parabolic Ablative Dome
  const domePts = [[0, -0.04 * S], [L.rShield * 0.96, -0.04 * S], [L.rShield, 0.015 * S], [L.rShield * 0.985, 0.062 * S]];
  const domeSteps = 8;
  for (let i = domeSteps; i >= 1; i--) {
    const frac = (i / domeSteps) * 0.95;
    domePts.push([L.rShield * frac, evalDomeZ(frac)]);
  }
  domePts.push([0, evalDomeZ(0)]);

  const domeGeo = makeLatheProfile(domePts, 24);
  domeGeo.rotateX(Math.PI * 0.5);
  const domeMesh = markNamedPart(makeMesh('shield_ablative_dome', domeGeo, matAblative));
  rotorPivot.add(domeMesh);
  domeGeo.dispose();

  // Outer Scorched Thermal Bevel Ring
  const rimGeo = makeLatheProfile([
    [L.rShield * 0.93, -0.052 * S],
    [L.rShield * 1.032, -0.036 * S],
    [L.rShield * 1.038, 0.032 * S],
    [L.rShield * 0.995, 0.072 * S],
    [L.rShield * 0.93, 0.055 * S],
    [L.rShield * 0.93, -0.052 * S]
  ], 24);
  rimGeo.rotateX(Math.PI * 0.5);
  const rimMesh = markNamedPart(makeMesh('shield_outer_bevel_ring', rimGeo, matTrim));
  rotorPivot.add(rimMesh);
  rimGeo.dispose();

  // Concentric Thermal Tile Compression Seal Rings
  for (const [idx, rFrac] of [[1, 0.42], [2, 0.72]]) {
    const ringGeo = new THREE.TorusGeometry(L.rShield * rFrac, 0.014 * S, 8, 24);
    const ringMesh = makeMesh(`shield_tile_ring_${idx}`, ringGeo, matTrim);
    ringMesh.position.set(0, 0, evalDomeZ(rFrac) + 0.002 * S);
    rotorPivot.add(ringMesh);
    ringGeo.dispose();
  }

  // Central Stagnation-Point Thermocouple Plug & Thermal Core
  const plugZ = evalDomeZ(0);
  const plugGeo = makeLatheProfile([
    [0, -0.03 * S],
    [0.14 * S, -0.03 * S],
    [0.14 * S, 0.015 * S],
    [0.105 * S, 0.034 * S],
    [0, 0.034 * S]
  ], 16);
  plugGeo.rotateX(Math.PI * 0.5);
  const plugMesh = markNamedPart(makeMesh('shield_stagnation_plug', plugGeo, matRotorMetal));
  plugMesh.position.set(0, 0, plugZ - 0.008 * S);
  rotorPivot.add(plugMesh);
  plugGeo.dispose();

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const coreMesh = markNamedPart(makeMesh('shield_stagnation_core', coreGeo, matEmissive, false));
  coreMesh.position.set(0, 0, plugZ + 0.022 * S);
  coreMesh.scale.set(1.0, 1.0, 0.55);
  rotorPivot.add(coreMesh);
  coreGeo.dispose();

  // Rear Indexing Gear & Central Structural Drive Hub (back_34 detail)
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(tileSectors * 2, L.rGear, L.rGear * 0.86, 0.46),
    0.068 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const gearMesh = markNamedPart(makeMesh('shield_backing_gear', gearGeo, matRotorMetal));
  gearMesh.position.set(0, 0, -0.072 * S);
  rotorPivot.add(gearMesh);
  gearGeo.dispose();

  const rearHubGeo = makeLatheProfile([
    [0, -0.15 * S],
    [L.rHub * 1.15, -0.15 * S],
    [L.rHub * 1.15, -0.09 * S],
    [L.rHub * 1.48, -0.07 * S],
    [L.rHub * 1.48, -0.02 * S],
    [0, -0.02 * S]
  ], 16);
  rearHubGeo.rotateX(Math.PI * 0.5);
  const rearHubMesh = markNamedPart(makeMesh('shield_rear_hub', rearHubGeo, matTitanium));
  rotorPivot.add(rearHubMesh);
  rearHubGeo.dispose();

  // Radial Front Tile Seam Ribs, Rear Structural Spars & Jettison Pyro-Bolt Lugs
  const ribPts = [];
  for (let k = 0; k <= 5; k++) {
    const frac = 0.20 + (k / 5) * 0.74;
    ribPts.push([L.rShield * frac, 0, evalDomeZ(frac) + 0.002 * S]);
  }
  const frontRibGeo = makeTaperedTube(ribPts, 0.013 * S, 8, 6, { profile: 'd_trim', normalHint: [0, 0, 1] });
  const rearSparGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShield * 0.72, 0.044 * S, 0.052 * S, 0.010 * S, 1, 2.5));
  const pyroLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.076 * S, 0.014 * S, 1, 2.5));

  for (let i = 0; i < tileSectors; i++) {
    const ang = (i / tileSectors) * Math.PI * 2;
    const c = Math.cos(ang);
    const s = Math.sin(ang);

    const frontRib = makeMesh(`shield_tile_rib_${i + 1}`, frontRibGeo, matTrim);
    frontRib.rotation.z = ang;
    rotorPivot.add(frontRib);

    const rearSpar = makeMesh(`shield_rear_spar_${i + 1}`, rearSparGeo, matTitanium);
    rearSpar.position.set(c * L.rShield * 0.50, s * L.rShield * 0.50, -0.054 * S);
    rearSpar.rotation.z = ang;
    rotorPivot.add(rearSpar);

    const pyroLug = makeMesh(`shield_pyro_lug_${i + 1}`, pyroLugGeo, matRotorMetal);
    pyroLug.position.set(c * L.rShield * 0.89, s * L.rShield * 0.89, -0.052 * S);
    pyroLug.rotation.z = ang;
    rotorPivot.add(pyroLug);
  }
  frontRibGeo.dispose();
  rearSparGeo.dispose();
  pyroLugGeo.dispose();

  // --- Sockets & Analytical Colliders ---
  addSocket('port_a', animGroup, [-(L.colW * 0.5 + 0.17 * S), portY, L.cradleZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.colW * 0.5 + 0.17 * S, portY, L.cradleZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_heat_shield_assembly',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}