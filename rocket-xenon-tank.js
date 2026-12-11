// Asset: rocket_xenon_tank | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Pressurized orbital xenon propellant tank with exo-frame cradle, glowing sight-glass core,
// radial-AO cryo-impeller rotor, flanged pipe ports, circular pressure gauge, and optional relief valve.

export const meta = {
  id: 'rocket_xenon_tank',
  name: 'Rocket Xenon Tank',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'pressurized_tank', 'customizable_colorway'],
  sceneTags: ['space', 'rocket', 'xenon', 'tank', 'propellant', 'ion', 'machinery', 'scifi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left flanged xenon feed manifold pipe port (-X)',
    port_b: 'Right flanged xenon feed manifold pipe port (+X)',
    top_stack: 'Upper regulator collar mount for auxiliary telemetry beacons or sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_titanium',
      options: ['orbital_titanium', 'aerospace_white', 'deep_space_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.95,
      max: 1.55,
      step: 0.10
    },
    bandCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasValveWheel: {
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
      label: 'Orbital Titanium Xenon Tank',
      values: { colorway: 'orbital_titanium', accentColor: '', tankHeight: 1.25, bandCount: 3, hasValveWheel: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact White Auxiliary Cell',
      values: { colorway: 'aerospace_white', accentColor: '', tankHeight: 0.95, bandCount: 2, hasValveWheel: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Deep-Space Gold Vessel',
      values: { colorway: 'deep_space_gold', accentColor: '', tankHeight: 1.55, bandCount: 4, hasValveWheel: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Active Ion Tank',
      values: { colorway: 'orbital_titanium', accentColor: '#00E5FF', tankHeight: 1.35, bandCount: 3, hasValveWheel: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Armored Four-Band White Tank',
      values: { colorway: 'aerospace_white', accentColor: '#FF9E2C', tankHeight: 1.15, bandCount: 4, hasValveWheel: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ion_thruster_nozzle',
    'orbital_fuel_manifold',
    'cryo_coolant_pump',
    'space_telemetry_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeCogPoints, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_titanium', 'aerospace_white', 'deep_space_gold'], 'orbital_titanium');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 0.95, 1.55, 1.25);
  const bandCount = clampInt(options.bandCount, 2, 4, 3);
  const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, bandCount, hasValveWheel, nightMode, scale: scaleVal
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
    orbital_titanium: { tank: '#9AA8B8', frame: '#323A46', hardware: '#D4A24C', base: '#252A32', trim: '#B8C4D0', glow: '#00E5FF', conduit: '#E69F2A' },
    aerospace_white:  { tank: '#E5ECF2', frame: '#3B4452', hardware: '#B8C4D0', base: '#282E36', trim: '#D9534F', glow: '#00E5FF', conduit: '#E69F2A' },
    deep_space_gold:  { tank: '#CFA24E', frame: '#2E3440', hardware: '#DCE4EC', base: '#22262E', trim: '#4F5B6B', glow: '#38F2FF', conduit: '#D96B27' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_titanium;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.055 * S;
  const baseH = 0.145 * S;
  const baseTopY = footH + baseH;
  const baseW = 1.12 * S;
  const baseD = 1.12 * S;
  const rTank = 0.36 * S;
  const tankH = tankHeight * S;
  const tankBotY = baseTopY + 0.05 * S;
  const tankTopY = tankBotY + tankH;
  const tankMidY = tankBotY + tankH * 0.5;
  const cageHalfW = rTank + 0.11 * S;
  const cageTopY = tankTopY + 0.05 * S;
  const regY = tankTopY - 0.02 * S;
  const rRotor = 0.18 * S;
  const rValve = 0.125 * S;
  const rGauge = 0.095 * S;
  const rFlange = 0.125 * S;
  const portY = baseTopY + 0.20 * S;
  const portX = cageHalfW + 0.16 * S;
  const sightH = tankH * 0.42;

  const L = strictLayout({
    S, footH, baseH, baseTopY, baseW, baseD,
    rTank, tankH, tankBotY, tankTopY, tankMidY,
    cageHalfW, cageTopY, regY, rRotor, rValve, rGauge, rFlange,
    portY, portX, sightH, bandCount, hasValveWheel
  });

  const smoothVal = roleProfile.smoothness || 2.5;
  const matBase = makeMat('mat_xenon_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
  });
  const matTank = makeMat('mat_xenon_tank', 'primary_surface', {
    color: pal.tank, roughness: 0.40, metalness: 0.24, hdrMetalness: 0.55, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_xenon_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.82
  });
  const matHardware = makeMat('mat_xenon_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matConduit = makeMat('mat_xenon_conduit', 'cloth_accent', {
    color: pal.conduit, roughness: 0.54, metalness: 0.12, microKind: 'rubber'
  });
  const matRotor = makeMat('mat_xenon_rotor', 'metal_hardware', {
    color: pal.trim, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matValve = makeMat('mat_xenon_valve', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
  });
  const matGlass = makeMat('mat_xenon_glass', 'glass_clear', {
    color: '#A8E6FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matXenonCore = makeMat('mat_xenon_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_titanium;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_xenon_base) matByName.mat_xenon_base.color.set(p.base);
    if (matByName.mat_xenon_tank) matByName.mat_xenon_tank.color.set(p.tank);
    if (matByName.mat_xenon_frame) matByName.mat_xenon_frame.color.set(p.frame);
    if (matByName.mat_xenon_hardware) matByName.mat_xenon_hardware.color.set(p.hardware);
    if (matByName.mat_xenon_conduit) matByName.mat_xenon_conduit.color.set(p.conduit);
    if (matByName.mat_xenon_rotor) matByName.mat_xenon_rotor.color.set(p.trim);
    if (matByName.mat_xenon_valve) matByName.mat_xenon_valve.color.set(p.hardware);
    if (matByName.mat_xenon_core) {
      matByName.mat_xenon_core.color.set(gHex);
      setDayEmissive(matByName.mat_xenon_core, gHex, 0.35);
      setNightEmissive(matByName.mat_xenon_core, gHex, 1.55);
    }
  });

  const baseDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, smoothVal));
  const baseDeck = markNamedPart(makeMesh('xenon_base_deck', baseDeckGeo, matFrame));
  baseDeck.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseDeck);
  baseDeckGeo.dispose();

  const footGeo = makeRoundedBox(0.24 * S, L.footH + 0.015 * S, 0.24 * S, 0.018 * S, 2, 2.4);
  const boltGeo = makeRoundedBox(0.048 * S, 0.032 * S, 0.048 * S, 0.010 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`xenon_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBase);
      foot.position.set(sx * (L.baseW * 0.38), L.footH * 0.5, sz * (L.baseD * 0.38));
      animGroup.add(foot);

      const bolt = makeMesh(`xenon_deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
      bolt.position.set(sx * (L.baseW * 0.42), L.baseTopY + 0.012 * S, sz * (L.baseD * 0.42));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  const saddleGeo = makeLatheProfile([
    [0, 0],
    [L.rTank * 1.08, 0],
    [L.rTank * 1.06, 0.06 * S],
    [L.rTank * 0.96, 0.14 * S],
    [L.rTank * 0.84, 0.16 * S],
    [0, 0.16 * S]
  ], 20);
  const saddleMesh = markNamedPart(makeMesh('xenon_tank_saddle', saddleGeo, matBase));
  saddleMesh.position.set(0, L.baseTopY - 0.012 * S, 0);
  animGroup.add(saddleMesh);
  saddleGeo.dispose();

  const tankProfile = [
    [0, 0],
    [L.rTank * 0.36, 0.015 * S],
    [L.rTank * 0.72, 0.075 * L.tankH],
    [L.rTank * 0.94, 0.155 * L.tankH],
    [L.rTank, 0.22 * L.tankH],
    [L.rTank, 0.48 * L.tankH],
    [L.rTank * 0.985, 0.50 * L.tankH],
    [L.rTank, 0.52 * L.tankH],
    [L.rTank, 0.78 * L.tankH],
    [L.rTank * 0.94, 0.845 * L.tankH],
    [L.rTank * 0.72, 0.925 * L.tankH],
    [L.rTank * 0.38, 0.985 * L.tankH],
    [0, L.tankH]
  ];
  const tankGeo = makeLatheProfile(tankProfile, 24);
  const tankMesh = markNamedPart(makeMesh('xenon_pressure_vessel', tankGeo, matTank));
  tankMesh.position.set(0, L.tankBotY, 0);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const bandGeo = new THREE.TorusGeometry(L.rTank + 0.010 * S, 0.022 * S, 8, 24);
  bandGeo.rotateX(Math.PI * 0.5);
  const clampLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.054 * S, 0.064 * S, 0.008 * S, 1, 2.6));
  for (let b = 0; b < L.bandCount; b++) {
    const t = L.bandCount === 1 ? 0.5 : b / (L.bandCount - 1);
    const by = L.tankBotY + (0.28 + t * 0.44) * L.tankH;
    const band = makeMesh(`xenon_clamp_band_${b + 1}`, bandGeo, matHardware);
    band.position.set(0, by, 0);
    animGroup.add(band);

    for (const sx of [-1, 1]) {
      const lug = makeMesh(`xenon_band_lug_${b + 1}_${sx > 0 ? 'l' : 'r'}`, clampLugGeo, matFrame);
      lug.position.set(sx * (L.rTank + 0.026 * S), by, 0);
      animGroup.add(lug);
    }
  }
  bandGeo.dispose();
  clampLugGeo.dispose();

  const cornerPosts = [
    [L.cageHalfW, L.cageHalfW],
    [-L.cageHalfW, L.cageHalfW],
    [-L.cageHalfW, -L.cageHalfW],
    [L.cageHalfW, -L.cageHalfW]
  ];
  for (let i = 0; i < cornerPosts.length; i++) {
    const [cx, cz] = cornerPosts[i];
    const [nx, nz] = cornerPosts[(i + 1) % cornerPosts.length];
    makeStrutBetween(
      `xenon_cage_post_${i + 1}`,
      [cx, L.baseTopY - 0.015 * S, cz],
      [cx, L.cageTopY, cz],
      0.032 * S,
      matFrame,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `xenon_cage_top_rail_${i + 1}`,
      [cx, L.cageTopY - 0.02 * S, cz],
      [nx, L.cageTopY - 0.02 * S, nz],
      0.026 * S,
      matFrame,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `xenon_cage_gusset_${i + 1}`,
      [cx, L.baseTopY + 0.02 * S, cz],
      [cx * 0.72, L.tankBotY + 0.14 * L.tankH, cz * 0.72],
      0.020 * S,
      matHardware,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const sightFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    0.18 * S, L.sightH + 0.09 * S, 0.10 * S, 0.028 * S, 0.060 * S, 0.010 * S, { face: '+z' }
  ));
  const sightFrame = markNamedPart(makeMesh('xenon_sight_housing', sightFrameGeo, matFrame));
  sightFrame.position.set(0, L.tankMidY, L.rTank + 0.024 * S);
  animGroup.add(sightFrame);
  sightFrameGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.tankMidY, L.rTank + 0.042 * S], {
    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
  }));
  const coreGeo = makeLatheProfile([
    [0, -L.sightH * 0.5],
    [0.036 * S, -L.sightH * 0.5],
    [0.040 * S, 0],
    [0.036 * S, L.sightH * 0.5],
    [0, L.sightH * 0.5]
  ], 14);
  corePivot.add(markNamedPart(makeMesh('xenon_plasma_core', coreGeo, matXenonCore, false)));
  coreGeo.dispose();

  const glassTubeGeo = new THREE.CylinderGeometry(0.052 * S, 0.052 * S, L.sightH, 14);
  const glassTube = makeMesh('xenon_sight_glass', glassTubeGeo, matGlass, false);
  glassTube.position.set(0, L.tankMidY, L.rTank + 0.042 * S);
  animGroup.add(glassTube);
  glassTubeGeo.dispose();

  const guardBarGeo = makeRoundedBox(0.14 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  for (let g = -1; g <= 1; g++) {
    const bar = makeMesh(`xenon_sight_bar_${g + 2}`, guardBarGeo, matHardware);
    bar.position.set(0, L.tankMidY + g * (L.sightH * 0.28), L.rTank + 0.088 * S);
    animGroup.add(bar);
  }
  guardBarGeo.dispose();

  const gaugeX = -0.23 * S;
  const gaugeY = L.tankMidY + 0.16 * S;
  const gaugeZ = L.rTank + 0.065 * S;
  makeStrutBetween(
    'xenon_gauge_stem',
    [gaugeX * 0.85, gaugeY, L.rTank - 0.05 * S],
    [gaugeX, gaugeY, gaugeZ - 0.02 * S],
    0.024 * S,
    matHardware,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  const gaugeBodyGeo = makeLatheProfile([
    [0, -0.032 * S],
    [L.rGauge, -0.032 * S],
    [L.rGauge, 0.020 * S],
    [L.rGauge * 0.90, 0.028 * S],
    [0, 0.028 * S]
  ], 18);
  const gaugeBody = markNamedPart(makeMesh('xenon_pressure_gauge', gaugeBodyGeo, matHardware));
  gaugeBody.rotation.x = Math.PI * 0.5;
  gaugeBody.position.set(gaugeX, gaugeY, gaugeZ);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_xenon_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#141922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, -0.65, 0.45);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 2.4, 5.4);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('Xe PSI', cx, h * 0.75, w * 0.60);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(w * 0.74, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true,
    roughness: 0.22, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('xenon_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.56, L.rGauge * 1.56], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const matFrontStencil = makeCanvasDecal('mat_xenon_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E69F2A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('XENON-54 // ION', w * 0.5, h * 0.5, w - 56);
  }, { width: 512, height: 128, roughness: 0.38, metalness: 0.15 });
  mountSurfaceDecal('xenon_front_plate', baseDeck, matFrontStencil, [0.54 * S, 0.105 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    0.34 * S, L.sightH + 0.06 * S, 0.10 * S, 0.030 * S, 0.055 * S, 0.010 * S, { face: '-z' }
  ));
  const rearBay = markNamedPart(makeMesh('xenon_rear_radiator_bay', rearBayGeo, matFrame));
  rearBay.position.set(0, L.tankMidY, -(L.rTank + 0.018 * S));
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const finGeo = makeRoundedBox(0.26 * S, 0.026 * S, 0.055 * S, 0.006 * S, 1, 2.5);
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`xenon_rear_fin_${f + 1}`, finGeo, matHardware);
    fin.position.set(0, L.tankMidY - L.sightH * 0.33 + f * (L.sightH * 0.22), -(L.rTank + 0.036 * S));
    animGroup.add(fin);
  }
  finGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [0.14 * S, L.regY + 0.02 * S, -0.08 * S],
    [0.24 * S, L.regY - 0.04 * S, -(L.rTank + 0.07 * S)],
    [0.28 * S, L.tankMidY, -(L.rTank + 0.09 * S)],
    [0.26 * S, L.baseTopY + 0.14 * S, -(L.rTank + 0.06 * S)],
    [0.24 * S, L.baseTopY - 0.01 * S, -(L.rTank - 0.02 * S)]
  ], 0.028 * S, 18, 10, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('xenon_cryo_conduit', conduitGeo, matConduit)));
  conduitGeo.dispose();

  const matRearHazard = makeCanvasDecal('mat_xenon_rear_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E69F2A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1B2028';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 22, h);
      ctx2d.lineTo(x + 22 + h, 0);
      ctx2d.lineTo(x + h, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(w * 0.16, h * 0.18, w * 0.68, h * 0.64);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CRYO Xe-54', w * 0.5, h * 0.5, w * 0.60);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.10 });
  mountSurfaceDecal('xenon_rear_hazard_plate', baseDeck, matRearHazard, [0.54 * S, 0.105 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, 0.036 * S],
    [0.088 * S, 0.036 * S],
    [0.088 * S, 0.14 * S],
    [0, 0.14 * S]
  ], 16);
  for (const sgn of [-1, 1]) {
    const pipeGeo = makeTaperedTube([
      [sgn * (L.rTank * 0.65), L.portY + 0.04 * S, 0],
      [sgn * (L.rTank + 0.08 * S), L.portY, 0],
      [sgn * (L.portX - 0.10 * S), L.portY, 0]
    ], 0.056 * S, 10, 10, { capEnds: true });
    animGroup.add(makeMesh(`xenon_feed_pipe_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matFrame));
    pipeGeo.dispose();

    const flange = markNamedPart(makeMesh(`xenon_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matHardware));
    flange.rotation.z = sgn * Math.PI * 0.5;
    flange.position.set(sgn * L.portX, L.portY, 0);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  const regCollarGeo = makeLatheProfile([
    [0, 0],
    [0.24 * S, 0],
    [0.24 * S, 0.06 * S],
    [0.20 * S, 0.08 * S],
    [0.20 * S, 0.15 * S],
    [0, 0.15 * S]
  ], 18);
  const regCollar = markNamedPart(makeMesh('xenon_regulator_collar', regCollarGeo, matFrame));
  regCollar.position.set(0, L.regY, 0);
  animGroup.add(regCollar);
  regCollarGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.regY + 0.165 * S, 0], {
    role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const rotorHubGeo = makeLatheProfile([
    [0, -0.035 * S],
    [0.072 * S, -0.035 * S],
    [0.072 * S, 0.045 * S],
    [0.048 * S, 0.068 * S],
    [0, 0.068 * S]
  ], 14);
  rotorPivot.add(markNamedPart(makeMesh('xenon_impeller_hub', rotorHubGeo, matRotor)));
  rotorHubGeo.dispose();

  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRotor * 0.72, 0.032 * S, 0.044 * S, 0.006 * S, 1, 2.4));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const blade = makeMesh(`xenon_impeller_blade_${i + 1}`, bladeGeo, matRotor);
    const dist = L.rRotor * 0.56;
    blade.position.set(Math.cos(ang) * dist, 0.008 * S, Math.sin(ang) * dist);
    blade.rotation.set(0.32, -ang, 0);
    rotorPivot.add(blade);
  }
  bladeGeo.dispose();

  const rotorRingGeo = new THREE.TorusGeometry(L.rRotor, 0.018 * S, 8, 22);
  rotorRingGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(makeMesh('xenon_impeller_shroud', rotorRingGeo, matRotor));
  rotorRingGeo.dispose();

  if (L.hasValveWheel) {
    const valveX = 0.21 * S;
    const valveY = L.regY + 0.055 * S;
    const valveZ = L.rTank + 0.095 * S;
    makeStrutBetween(
      'xenon_valve_stem',
      [valveX * 0.55, valveY, 0.08 * S],
      [valveX, valveY, valveZ - 0.015 * S],
      0.026 * S,
      matFrame,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [valveX, valveY, valveZ], {
      role: 'valve_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
      limitsDeg: { z: [-360, 360] }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeCogPoints(10, L.rValve, L.rValve * 0.84, 0.44),
      0.030 * S, 0.007 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('xenon_valve_wheel', cogGeo, matValve)));
    cogGeo.dispose();

    const valveCapGeo = makeLatheProfile([[0, -0.022 * S], [0.036 * S, -0.022 * S], [0.036 * S, 0.028 * S], [0, 0.028 * S]], 10);
    valveCapGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('xenon_valve_hub', valveCapGeo, matFrame));
    valveCapGeo.dispose();
  }

  const beaconMastX = L.cageHalfW;
  const beaconMastZ = -L.cageHalfW;
  const beaconBaseGeo = makeLatheProfile([
    [0, 0],
    [0.055 * S, 0],
    [0.048 * S, 0.065 * S],
    [0, 0.065 * S]
  ], 10);
  const beaconBase = makeMesh('xenon_beacon_base', beaconBaseGeo, matFrame);
  beaconBase.position.set(beaconMastX, L.cageTopY - 0.01 * S, beaconMastZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = new THREE.SphereGeometry(0.044 * S, 10, 8);
  const beaconDome = markNamedPart(makeMesh('xenon_status_beacon', beaconDomeGeo, matXenonCore, false));
  beaconDome.position.set(beaconMastX, L.cageTopY + 0.072 * S, beaconMastZ);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
  addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
  addSocket('top_stack', animGroup, [0, L.regY + 0.24 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  addAutoCollider(animGroup, {
    name: 'col_xenon_tank_main',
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