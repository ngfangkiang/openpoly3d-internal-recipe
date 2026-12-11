// Asset: rocket_battery_module | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Modular aerospace rocket battery module with recessed cell banks, rotary cryo-fan, umbilical ports & telemetry.

export const meta = {
  id: 'rocket_battery_module',
  name: 'Rocket Battery Module',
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
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'power_source', 'customizable_colorway'],
  sceneTags: ['rocket', 'battery', 'module', 'space', 'aerospace', 'power_cell', 'machinery', 'scifi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left high-voltage umbilical quick-disconnect conduit port',
    port_b: 'Right high-voltage umbilical quick-disconnect conduit port',
    top_stack: 'Top docking interface for stacking auxiliary aerospace modules'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'cryo_slate', 'hazard_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cellBanks: {
      type: 'number',
      group: 'proportion',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasCoolingArray: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital 3-Cell Pack',
      values: { colorway: 'orbital_white', accentColor: '', cellBanks: 3, hasCoolingArray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Cell Aux',
      values: { colorway: 'cryo_slate', accentColor: '', cellBanks: 2, hasCoolingArray: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy 4-Cell Flight Pack',
      values: { colorway: 'hazard_gold', accentColor: '', cellBanks: 4, hasCoolingArray: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Active Cryo-Cell',
      values: { colorway: 'cryo_slate', accentColor: '#00E5FF', cellBanks: 3, hasCoolingArray: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Stripped 4-Cell Core',
      values: { colorway: 'hazard_gold', accentColor: '#FF9E2C', cellBanks: 4, hasCoolingArray: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'orbital_cryo_fuel_tank',
    'rocket_thruster_nozzle',
    'space_umbilical_cable_reel',
    'launch_pad_telemetry_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'cryo_slate', 'hazard_gold'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cellBanks = clampInt(options.cellBanks, 2, 4, 3);
  const hasCoolingArray = options.hasCoolingArray !== undefined ? Boolean(options.hasCoolingArray) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, cellBanks, hasCoolingArray, nightMode, scale: S });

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
    orbital_white: { shell: '#DCE4EC', frame: '#343C48', foil: '#D4A24C', skid: '#232830', cell: '#4D5A6B', glow: '#00E5FF' },
    cryo_slate:    { shell: '#4A5568', frame: '#262C36', foil: '#B8C4D0', skid: '#1E222A', cell: '#2F6FD6', glow: '#3FB950' },
    hazard_gold:   { shell: '#D99B26', frame: '#2E333B', foil: '#E6B84C', skid: '#22262C', cell: '#3A414A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cellSpacing = 0.24 * S;
  const rCell = 0.088 * S;
  const cellH = 0.52 * S;
  const bodyW = (0.34 + cellBanks * 0.24) * S;
  const bodyH = 0.80 * S;
  const bodyD = 0.70 * S;
  const skidH = 0.10 * S;
  const topDeckY = skidH + bodyH;
  const portY = skidH + bodyH * 0.50;
  const rFan = 0.175 * S;
  const rBus = 0.020 * S;
  const rGauge = 0.095 * S;
  const bayRecessD = 0.22 * S;

  const L = strictLayout({
    S, cellBanks, hasCoolingArray, cellSpacing, rCell, cellH,
    bodyW, bodyH, bodyD, skidH, topDeckY, portY, rFan, rBus, rGauge, bayRecessD
  });

  const smooth = roleProfile ? roleProfile.smoothness : 2.45;
  const matSkid = makeMat('mat_batt_skid', 'stone_mineral', {
    color: pal.skid, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
  });
  const matShell = makeMat('mat_batt_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.30, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_batt_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, microKind: 'carbon_weave'
  });
  const matFoil = makeMat('mat_batt_foil', 'metal_hardware', {
    color: pal.foil, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCell = makeMat('mat_batt_cell', 'secondary_trim', {
    color: pal.cell, roughness: 0.32, metalness: 0.46, hdrMetalness: 0.78
  });
  const matRotor = makeMat('mat_batt_rotor', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_batt_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.28, depthWrite: false
  });
  const matGlow = makeMat('mat_batt_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_batt_shell) matByName.mat_batt_shell.color.set(p.shell);
    if (matByName.mat_batt_frame) matByName.mat_batt_frame.color.set(p.frame);
    if (matByName.mat_batt_foil) matByName.mat_batt_foil.color.set(p.foil);
    if (matByName.mat_batt_skid) matByName.mat_batt_skid.color.set(p.skid);
    if (matByName.mat_batt_cell) matByName.mat_batt_cell.color.set(p.cell);
    if (matByName.mat_batt_glow) {
      matByName.mat_batt_glow.color.set(g);
      setDayEmissive(matByName.mat_batt_glow, g, 0.28);
      setNightEmissive(matByName.mat_batt_glow, g, 1.50);
    }
  });

  // 1. Shock-Mount Base Skid & Tie-Down Hardware
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.12 * S, L.skidH, L.bodyD + 0.10 * S, 0.024 * S, 2, smooth));
  const skidMesh = markNamedPart(makeMesh('batt_shock_skid', skidGeo, matSkid));
  skidMesh.position.set(0, L.skidH * 0.5, 0);
  animGroup.add(skidMesh);
  skidGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.055 * S, 0.085 * S, 0.012 * S, 1, 2.6));
  const boltGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.026 * S], [0.014 * S, 0.034 * S], [0, 0.034 * S]], 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lx = sx * (L.bodyW * 0.5 + 0.012 * S);
      const lz = sz * (L.bodyD * 0.5 + 0.004 * S);
      const lug = makeMesh(`batt_tie_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matFrame);
      lug.position.set(lx, L.skidH + 0.014 * S, lz);
      animGroup.add(lug);

      const bolt = makeMesh(`batt_tie_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matFoil);
      bolt.position.set(lx, L.skidH + 0.036 * S, lz);
      animGroup.add(bolt);
    }
  }
  lugGeo.dispose();
  boltGeo.dispose();

  // 2. Primary Recessed Aerospace Hull & Armored Bumpers
  const chassisGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.095 * S, L.bayRecessD, 0.022 * S, { upAxis: '+z' });
  const chassisMesh = markNamedPart(makeMesh('batt_main_chassis', chassisGeo, matShell));
  chassisMesh.position.set(0, L.skidH + L.bodyH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.028 * S, 0.068 * S, L.bodyD + 0.024 * S, 0.018 * S, 2, smooth));
  const topCap = markNamedPart(makeMesh('batt_top_bumper', topCapGeo, matFrame));
  topCap.position.set(0, L.topDeckY - 0.012 * S, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const botTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.024 * S, 0.052 * S, L.bodyD + 0.020 * S, 0.014 * S, 1, 2.5));
  const botTrim = makeMesh('batt_bot_bumper', botTrimGeo, matFrame);
  botTrim.position.set(0, L.skidH + 0.018 * S, 0);
  animGroup.add(botTrim);
  botTrimGeo.dispose();

  // Side Vertical Protective Grab Rails
  for (const sx of [-1, 1]) {
    const railX = sx * (L.bodyW * 0.5 + 0.052 * S);
    const railZ = L.bodyD * 0.28;
    const yBot = L.skidH + 0.16 * S;
    const yTop = L.topDeckY - 0.16 * S;
    const sideTag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(`batt_grab_rail_${sideTag}`, [railX, yBot, railZ], [railX, yTop, railZ], 0.018 * S, matFoil, { embed: 0.010 * S, radialSeg: 10, parent: animGroup });
    makeStrutBetween(`batt_rail_standoff_top_${sideTag}`, [sx * (L.bodyW * 0.5 - 0.015 * S), yTop, railZ], [railX, yTop, railZ], 0.016 * S, matFrame, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween(`batt_rail_standoff_bot_${sideTag}`, [sx * (L.bodyW * 0.5 - 0.015 * S), yBot, railZ], [railX, yBot, railZ], 0.016 * S, matFrame, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
  }

  // 3. Energy Core Pivot & Cylindrical Rocket Battery Cell Banks
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.skidH + L.bodyH * 0.50, L.bodyD * 0.5 - L.bayRecessD * 0.52], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-5, 5] }
  }));

  const cellProfile = [
    [0, -L.cellH * 0.5],
    [L.rCell * 0.88, -L.cellH * 0.5],
    [L.rCell, -L.cellH * 0.44],
    [L.rCell, -L.cellH * 0.22],
    [L.rCell * 0.90, -L.cellH * 0.18],
    [L.rCell * 0.90, -L.cellH * 0.12],
    [L.rCell, -L.cellH * 0.08],
    [L.rCell, L.cellH * 0.08],
    [L.rCell * 0.90, L.cellH * 0.12],
    [L.rCell * 0.90, L.cellH * 0.18],
    [L.rCell, L.cellH * 0.22],
    [L.rCell, L.cellH * 0.44],
    [L.rCell * 0.86, L.cellH * 0.5],
    [0, L.cellH * 0.5]
  ];
  const cellGeo = makeLatheProfile(cellProfile, 16);
  const termGeo = makeLatheProfile([
    [0, 0], [L.rCell * 0.52, 0], [L.rCell * 0.52, 0.032 * S], [L.rCell * 0.34, 0.044 * S], [0, 0.044 * S]
  ], 12);
  const barGeo = makeRoundedBox(0.026 * S, L.cellH * 0.54, 0.016 * S, 0.005 * S, 1, 2.4);

  const totalSpan = (L.cellBanks - 1) * L.cellSpacing;
  for (let i = 0; i < L.cellBanks; i++) {
    const cx = -totalSpan * 0.5 + i * L.cellSpacing;
    const cell = markNamedPart(makeMesh(`batt_cell_${i + 1}`, cellGeo, matCell));
    cell.position.set(cx, 0, 0);
    corePivot.add(cell);

    const capTop = makeMesh(`batt_cell_term_top_${i + 1}`, termGeo, matFoil);
    capTop.position.set(cx, L.cellH * 0.5 - 0.006 * S, 0);
    corePivot.add(capTop);

    const capBot = makeMesh(`batt_cell_term_bot_${i + 1}`, termGeo, matFoil);
    capBot.rotation.x = Math.PI;
    capBot.position.set(cx, -L.cellH * 0.5 + 0.006 * S, 0);
    corePivot.add(capBot);

    const chargeBar = makeMesh(`batt_cell_charge_${i + 1}`, barGeo, matGlow, false);
    chargeBar.position.set(cx, 0, L.rCell + 0.004 * S);
    corePivot.add(chargeBar);
  }
  cellGeo.dispose();
  termGeo.dispose();
  barGeo.dispose();

  const busGeo = bakeConvexEdgeHighlight(makeRoundedBox(totalSpan + L.rCell * 1.4, L.rBus * 1.6, L.rBus * 1.8, 0.006 * S, 1, 2.6));
  const busTop = makeMesh('batt_busbar_top', busGeo, matFoil);
  busTop.position.set(0, L.cellH * 0.5 + 0.022 * S, 0);
  const busBot = makeMesh('batt_busbar_bot', busGeo, matFoil);
  busBot.position.set(0, -L.cellH * 0.5 - 0.022 * S, 0);
  corePivot.add(busTop, busBot);
  busGeo.dispose();

  const shieldGeo = makeRoundedBox(L.bodyW - 0.16 * S, L.bodyH - 0.18 * S, 0.016 * S, 0.005 * S, 1, 2.4);
  const shieldMesh = markNamedPart(makeMesh('batt_bay_shield', shieldGeo, matGlass, false));
  shieldMesh.position.set(0, L.skidH + L.bodyH * 0.50, L.bodyD * 0.5 - 0.018 * S);
  animGroup.add(shieldMesh);
  shieldGeo.dispose();

  // 4. Side High-Voltage Umbilical Ports (port_a / port_b) & Asymmetric Conduit
  const portFlangeGeo = makeLatheProfile([
    [0, 0], [0.135 * S, 0], [0.135 * S, 0.032 * S], [0.105 * S, 0.038 * S],
    [0.105 * S, 0.115 * S], [0.122 * S, 0.122 * S], [0.122 * S, 0.148 * S],
    [0.082 * S, 0.148 * S], [0, 0.148 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = markNamedPart(makeMesh(`batt_umbilical_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matFrame));
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.bodyW * 0.5 - 0.008 * S), L.portY, -0.04 * S);
    animGroup.add(port);

    const collar = makeMesh(`batt_port_ring_${sgn > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.106 * S, 0.014 * S, 8, 16), matFoil);
    collar.rotation.y = Math.PI * 0.5;
    collar.position.set(sgn * (L.bodyW * 0.5 + 0.072 * S), L.portY, -0.04 * S);
    animGroup.add(collar);
  }
  portFlangeGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [-(L.bodyW * 0.5 + 0.02 * S), L.portY - 0.18 * S, -0.08 * S],
    [-(L.bodyW * 0.5 + 0.10 * S), L.portY - 0.24 * S, -0.18 * S],
    [-(L.bodyW * 0.5 + 0.08 * S), L.portY - 0.22 * S, -L.bodyD * 0.5 - 0.03 * S],
    [-(L.bodyW * 0.30), L.portY - 0.18 * S, -L.bodyD * 0.5 + 0.02 * S]
  ], 0.026 * S, 16, 10, { capEnds: true });
  const conduitMesh = markNamedPart(makeMesh('batt_hv_conduit_r', conduitGeo, matSkid));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 5. High-Voltage Isolation Breaker Lever (Right Front Bezel)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-(L.bodyW * 0.5 - 0.048 * S), L.skidH + L.bodyH * 0.72, L.bodyD * 0.5 + 0.006 * S], {
    role: 'breaker_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] }
  }));
  const leverBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.082 * S, 0.026 * S, 0.008 * S, 1, 2.5));
  const leverBase = makeMesh('batt_breaker_box', leverBaseGeo, matFrame);
  leverBase.position.set(-(L.bodyW * 0.5 - 0.048 * S), L.skidH + L.bodyH * 0.72, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(leverBase);
  leverBaseGeo.dispose();

  makeStrutBetween('batt_breaker_arm', [0, 0, 0], [0, 0.042 * S, 0.058 * S], 0.009 * S, matFoil, { embed: 0.006 * S, radialSeg: 8, parent: leverPivot });
  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.4));
  const gripMesh = makeMesh('batt_breaker_grip', gripGeo, matGlow, false);
  gripMesh.position.set(0, 0.042 * S, 0.058 * S);
  leverPivot.add(gripMesh);
  gripGeo.dispose();

  // 6. Top Rotary Cryo-Cooling Impeller (rotor_pivot, radial_y AO)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.topDeckY + 0.056 * S, -0.04 * S], {
    role: 'cooling_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const hubGeo = makeLatheProfile([
    [0, -0.036 * S], [0.068 * S, -0.036 * S], [0.068 * S, 0.018 * S], [0.046 * S, 0.038 * S], [0, 0.038 * S]
  ], 14);
  rotorPivot.add(markNamedPart(makeMesh('batt_fan_hub', hubGeo, matRotor)));
  hubGeo.dispose();

  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rFan * 0.68, 0.014 * S, 0.054 * S, 0.004 * S, 1, 2.4));
  for (let b = 0; b < 6; b++) {
    const ang = (b / 6) * Math.PI * 2;
    const blade = makeMesh(`batt_fan_blade_${b + 1}`, bladeGeo, matRotor);
    const rMid = L.rFan * 0.56;
    blade.position.set(Math.cos(ang) * rMid, 0, Math.sin(ang) * rMid);
    blade.rotation.set(0.32, -ang, 0);
    rotorPivot.add(blade);
  }
  bladeGeo.dispose();

  // Asymmetric Top-Left Telemetry Status Beacon (outside fan sweep radius)
  const beaconX = L.bodyW * 0.5 - 0.10 * S;
  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.046 * S, 0.045 * S], [0.038 * S, 0.055 * S], [0, 0.055 * S]], 12);
  const beaconBase = makeMesh('batt_beacon_base', beaconBaseGeo, matFrame);
  beaconBase.position.set(beaconX, L.topDeckY + 0.018 * S, -0.16 * S);
  const beaconDome = markNamedPart(makeMesh('batt_status_beacon', new THREE.SphereGeometry(0.042 * S, 12, 8), matGlow, false));
  beaconDome.position.set(beaconX, L.topDeckY + 0.088 * S, -0.16 * S);
  animGroup.add(beaconBase, beaconDome);
  beaconBaseGeo.dispose();

  // 7. Rear Service Panel & Optional Cryo-Cooling Array (Structure Toggle)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, L.bodyH * 0.68, 0.036 * S, 0.012 * S, 1, 2.5));
  const rearPlate = markNamedPart(makeMesh('batt_rear_service_plate', rearPlateGeo, matFrame));
  rearPlate.position.set(0, L.skidH + L.bodyH * 0.50, -L.bodyD * 0.5 - 0.010 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  if (L.hasCoolingArray) {
    // Raised Intake Shroud Ring (clear of rotor tips by >= 0.028 * S)
    const shroudGeo = new THREE.TorusGeometry(L.rFan + 0.036 * S, 0.028 * S, 10, 24);
    shroudGeo.rotateX(Math.PI * 0.5);
    const shroud = markNamedPart(makeMesh('batt_fan_shroud', shroudGeo, matFrame));
    shroud.position.set(0, L.topDeckY + 0.064 * S, -0.04 * S);
    animGroup.add(shroud);
    shroudGeo.dispose();

    for (let s = 0; s < 4; s++) {
      const sa = (s / 4) * Math.PI * 2 + Math.PI * 0.25;
      const sx = Math.cos(sa) * (L.rFan + 0.036 * S);
      const sz = -0.04 * S + Math.sin(sa) * (L.rFan + 0.036 * S);
      makeStrutBetween(`batt_shroud_post_${s + 1}`, [sx, L.topDeckY + 0.01 * S, sz], [sx, L.topDeckY + 0.068 * S, sz], 0.016 * S, matFoil, { embed: 0.008 * S, radialSeg: 8, parent: animGroup });
    }

    // Rear Aerospace Radiator Fin Stack
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.62, 0.024 * S, 0.088 * S, 0.006 * S, 1, 2.5));
    for (let f = 0; f < 5; f++) {
      const fin = makeMesh(`batt_radiator_fin_${f + 1}`, finGeo, matFoil);
      fin.position.set(0, L.skidH + 0.22 * S + f * 0.105 * S, -L.bodyD * 0.5 - 0.056 * S);
      animGroup.add(fin);
    }
    finGeo.dispose();

    // Twin Coolant Return Tubes
    for (const sx of [-1, 1]) {
      const pipeGeo = makeTaperedTube([
        [sx * (L.bodyW * 0.24), L.topDeckY - 0.12 * S, -L.bodyD * 0.5 - 0.04 * S],
        [sx * (L.bodyW * 0.24), L.topDeckY + 0.06 * S, -L.bodyD * 0.5 - 0.02 * S],
        [sx * (L.rFan + 0.02 * S), L.topDeckY + 0.06 * S, -0.08 * S]
      ], 0.018 * S, 12, 8, { capEnds: true });
      animGroup.add(makeMesh(`batt_coolant_pipe_${sx > 0 ? 'l' : 'r'}`, pipeGeo, matFoil));
      pipeGeo.dispose();
    }

    // Left-Side Circular Cryo Pressure Gauge (Lathe Bezel + Circular Decal)
    const gaugeBodyGeo = makeLatheProfile([
      [0, 0], [L.rGauge, 0], [L.rGauge, 0.036 * S], [L.rGauge * 0.90, 0.044 * S], [0, 0.044 * S]
    ], 16);
    const gaugeBody = markNamedPart(makeMesh('batt_pressure_gauge', gaugeBodyGeo, matFoil));
    gaugeBody.rotation.z = -Math.PI * 0.5;
    gaugeBody.position.set(L.bodyW * 0.5 - 0.006 * S, L.skidH + L.bodyH * 0.76, -0.18 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matDial = makeCanvasDecal('mat_batt_dial_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#151B24';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#DCE4EC';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#3FB950';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.75, Math.PI * 1.85);
      ctx2d.stroke();
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.74, h * 0.30);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('kV', w * 0.5, h * 0.78, w * 0.5);
    }, {
      width: 256, height: 256, clipCircle: true,
      roughness: 0.20, metalness: 0.10,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    const dialDiam = L.rGauge * 2 * 0.86;
    mountSurfaceDecal('batt_pressure_dial', gaugeBody, matDial, [dialDiam, dialDiam], {
      face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 8. Front Aerospace Telemetry Fascia & Rear Hazard Stencil Decals
  const matFrontDecal = makeCanvasDecal('mat_batt_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E28';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('HV-BAT MK4', 28, 62, w * 0.58);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('400V DC // NOMINAL', 28, 102, w * 0.62);
    ctx2d.fillStyle = '#3FB950';
    for (let k = 0; k < 4; k++) {
      ctx2d.fillRect(w - 132 + k * 28, 34, 18, 60);
    }
  }, {
    width: 512, height: 128, roughness: 0.28, metalness: 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15
  });
  mountSurfaceDecal('batt_front_badge', chassisMesh, matFrontDecal, [Math.min(L.bodyW * 0.54, 0.52 * S), 0.072 * S], {
    face: '+z', offsetUV: [0, L.bodyH * 0.5 - 0.048 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_batt_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#202630';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let s = -4; s < 14; s++) {
      ctx2d.beginPath();
      ctx2d.moveTo(s * 44, 0);
      ctx2d.lineTo(s * 44 + 22, 0);
      ctx2d.lineTo(s * 44 - 12, 34);
      ctx2d.lineTo(s * 44 - 34, 34);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION: LITHIUM CELL', w * 0.5, 86, w - 32);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('batt_rear_stencil', rearPlate, matRearDecal, [L.bodyW * 0.52, 0.105 * S], {
    face: '-z', offsetUV: [0, -L.bodyH * 0.22], surfaceOffset: 0.005 * S, parent: animGroup
  });

  // 9. Sockets & Analytical Physics Collider
  addSocket('port_a', animGroup, [-(L.bodyW * 0.5 + 0.14 * S), L.portY, -0.04 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.bodyW * 0.5 + 0.14 * S, L.portY, -0.04 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.topDeckY + (L.hasCoolingArray ? 0.12 : 0.095) * S, -0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_rocket_battery_module',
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