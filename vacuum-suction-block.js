// Asset: vacuum_suction_block | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// CNC pneumatic vacuum suction clamping block with recessed plenum, rotary venturi impeller, analog gauge & pipe ports.

export const meta = {
  id: 'vacuum_suction_block',
  name: 'Vacuum Suction Block',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'workpiece_clamp', 'customizable_colorway'],
  sceneTags: ['vacuum', 'suction', 'pneumatic', 'cnc', 'factory', 'machinery', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left pneumatic vacuum intake flange for standard factory piping',
    port_b: 'Right pneumatic exhaust/daisy-chain flange for manifold linking',
    top_stack: 'Top suction deck center for clamping workpieces or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cnc_slate',
      options: ['cnc_slate', 'hazard_amber', 'cleanroom_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.76,
      max: 1.18,
      step: 0.06
    },
    suctionPadCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 2,
      max: 4,
      step: 2
    },
    hasVacuumGauge: {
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
      label: 'CNC Slate Twin-Pod',
      values: { colorway: 'cnc_slate', accentColor: '', blockWidth: 0.94, suctionPadCount: 2, hasVacuumGauge: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cleanroom Block',
      values: { colorway: 'cleanroom_teal', accentColor: '', blockWidth: 0.76, suctionPadCount: 2, hasVacuumGauge: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Hazard Quad-Pod',
      values: { colorway: 'hazard_amber', accentColor: '', blockWidth: 1.18, suctionPadCount: 4, hasVacuumGauge: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Active Vacuum Unit',
      values: { colorway: 'cnc_slate', accentColor: '#00E5FF', blockWidth: 0.94, suctionPadCount: 4, hasVacuumGauge: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Quad Manifold',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', blockWidth: 1.06, suctionPadCount: 4, hasVacuumGauge: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pneumatic_air_compressor',
    'cnc_gantry_spindle',
    'industrial_vacuum_hose_reel',
    'modular_conveyor_roller_bed'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cnc_slate', 'hazard_amber', 'cleanroom_teal'], 'cnc_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockWidth = clamp(options.blockWidth, 0.76, 1.18, 0.94);
  const suctionPadCount = clampInt(options.suctionPadCount, 2, 4, 2) >= 4 ? 4 : 2;
  const hasVacuumGauge = options.hasVacuumGauge !== undefined ? Boolean(options.hasVacuumGauge) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockWidth, suctionPadCount, hasVacuumGauge, nightMode, scale: scaleVal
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
    cnc_slate:      { housing: '#4A5564', trim: '#2E343D', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#262A30', lever: '#C93B4B', glow: '#00E5FF' },
    hazard_amber:   { housing: '#D48C28', trim: '#2A2E35', steel: '#AEB9C4', brass: '#E2B44F', rubber: '#22252A', lever: '#C93B4B', glow: '#FF9E2C' },
    cleanroom_teal: { housing: '#3B7D82', trim: '#2C3842', steel: '#D0DCE6', brass: '#C9A85B', rubber: '#2B3138', lever: '#E05344', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.cnc_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = blockWidth * S;
  const bodyH = 0.34 * S;
  const bodyD = 0.56 * S;
  const baseW = bodyW + 0.16 * S;
  const baseH = 0.10 * S;
  const baseD = bodyD + 0.12 * S;
  const bodyCenterY = baseH + bodyH * 0.5 - 0.012 * S;
  const bodyTopY = baseH + bodyH - 0.012 * S;
  const deckW = bodyW - 0.04 * S;
  const deckH = 0.062 * S;
  const deckD = bodyD - 0.04 * S;
  const deckTopY = bodyTopY + deckH - 0.010 * S;
  const recessFloorY = deckTopY - 0.036 * S;
  const innerDeckW = deckW - 0.10 * S;
  const innerDeckD = deckD - 0.10 * S;
  const rCup = suctionPadCount === 4
    ? Math.min(innerDeckW * 0.20, innerDeckD * 0.21)
    : Math.min(innerDeckW * 0.21, innerDeckD * 0.40);
  const cupH = 0.082 * S;
  const rRotor = 0.095 * S;
  const rPort = 0.068 * S;
  const rGauge = 0.086 * S;
  const rValve = 0.084 * S;
  const portY = bodyCenterY - 0.02 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, baseW, baseH, baseD,
    bodyCenterY, bodyTopY, deckW, deckH, deckD, deckTopY, recessFloorY,
    innerDeckW, innerDeckD, rCup, cupH, rRotor, rPort, rGauge, rValve, portY,
    suctionPadCount, hasVacuumGauge, smoothness: roleProfile.smoothness || 2.5
  });

  const matBase = makeMat('mat_vac_base', 'stone_mineral', {
    color: pal.trim, roughness: 0.84, metalness: 0.08
  });
  const matHousing = makeMat('mat_vac_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.78, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_vac_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRotor = makeMat('mat_vac_rotor', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
  });
  const matBrass = makeMat('mat_vac_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matValve = makeMat('mat_vac_valve', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
  });
  const matRubber = makeMat('mat_vac_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matLever = makeMat('mat_vac_lever', 'cloth_accent', {
    color: pal.lever, roughness: 0.34, metalness: 0.14
  });
  const matBeacon = makeMat('mat_vac_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cnc_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vac_base) matByName.mat_vac_base.color.set(p.trim);
    if (matByName.mat_vac_housing) matByName.mat_vac_housing.color.set(p.housing);
    if (matByName.mat_vac_steel) matByName.mat_vac_steel.color.set(p.steel);
    if (matByName.mat_vac_rotor) matByName.mat_vac_rotor.color.set(p.steel);
    if (matByName.mat_vac_brass) matByName.mat_vac_brass.color.set(p.brass);
    if (matByName.mat_vac_valve) matByName.mat_vac_valve.color.set(p.brass);
    if (matByName.mat_vac_rubber) matByName.mat_vac_rubber.color.set(p.rubber);
    if (matByName.mat_vac_lever) matByName.mat_vac_lever.color.set(p.lever);
    if (matByName.mat_vac_beacon) {
      matByName.mat_vac_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_vac_beacon, gHex, 0.26);
      setNightEmissive(matByName.mat_vac_beacon, gHex, 1.50);
    }
  });

  // 1. Primary Base Plate, Mounting Ears & Main Manifold Block
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.020 * S, 2, L.smoothness));
  const baseMesh = markNamedPart(makeMesh('suction_base_plate', baseGeo, matBase));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.028 * S, 2, L.smoothness));
  const bodyMesh = markNamedPart(makeMesh('suction_manifold_body', bodyGeo, matHousing));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.056 * S, 0.010 * S, 1, 2.6));
  const washerGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.014 * S], [0, 0.014 * S]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bx = sx * (L.baseW * 0.5 - 0.058 * S);
      const bz = sz * (L.baseD * 0.5 - 0.058 * S);
      const washer = makeMesh(`suction_anchor_washer_${tag}`, washerGeo, matSteel);
      washer.position.set(bx, L.baseH - 0.004 * S, bz);
      const bolt = makeMesh(`suction_anchor_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(bx, L.baseH + 0.018 * S, bz);
      animGroup.add(washer, bolt);
    }
  }
  boltGeo.dispose();
  washerGeo.dispose();

  // 2. Top Recessed Vacuum Plenum Deck & Molded Silicone Suction Cups
  const deckGeo = makeRecessedPanel(L.deckW, L.deckH, L.deckD, 0.048 * S, 0.036 * S, 0.010 * S, { upAxis: '+y' });
  const deckMesh = markNamedPart(makeMesh('suction_top_deck', deckGeo, matRubber));
  deckMesh.position.set(0, L.bodyTopY + L.deckH * 0.5 - 0.010 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const cupGeo = makeLatheProfile([
    [0, 0],
    [L.rCup * 0.62, 0],
    [L.rCup * 0.68, L.cupH * 0.24],
    [L.rCup * 0.56, L.cupH * 0.44],
    [L.rCup * 0.76, L.cupH * 0.66],
    [L.rCup * 1.00, L.cupH * 0.94],
    [L.rCup * 0.96, L.cupH],
    [L.rCup * 0.82, L.cupH],
    [L.rCup * 0.58, L.cupH * 0.70],
    [0, L.cupH * 0.66]
  ], 18);
  const nozzleGeo = makeLatheProfile([
    [0, 0],
    [L.rCup * 0.22, 0],
    [L.rCup * 0.22, L.cupH * 0.72],
    [L.rCup * 0.14, L.cupH * 0.78],
    [0, L.cupH * 0.78]
  ], 12);

  const cupCoords = L.suctionPadCount === 4
    ? [
        [-L.innerDeckW * 0.25, -L.innerDeckD * 0.25],
        [L.innerDeckW * 0.25, -L.innerDeckD * 0.25],
        [-L.innerDeckW * 0.25, L.innerDeckD * 0.25],
        [L.innerDeckW * 0.25, L.innerDeckD * 0.25]
      ]
    : [
        [-L.innerDeckW * 0.25, 0],
        [L.innerDeckW * 0.25, 0]
      ];

  for (let i = 0; i < cupCoords.length; i++) {
    const [cx, cz] = cupCoords[i];
    const cup = markNamedPart(makeMesh(`suction_cup_${i + 1}`, cupGeo, matRubber));
    cup.position.set(cx, L.recessFloorY - 0.008 * S, cz);
    const nozzle = makeMesh(`suction_orifice_${i + 1}`, nozzleGeo, matBrass);
    nozzle.position.set(cx, L.recessFloorY - 0.006 * S, cz);
    animGroup.add(cup, nozzle);
  }
  cupGeo.dispose();
  nozzleGeo.dispose();

  // 3. Front Rotary Venturi Impeller Assembly (rotor_pivot)
  const shroudGeo = makeLatheProfile([
    [0, -0.020 * S],
    [L.rRotor + 0.036 * S, -0.020 * S],
    [L.rRotor + 0.036 * S, 0.028 * S],
    [L.rRotor + 0.018 * S, 0.038 * S],
    [L.rRotor + 0.004 * S, 0.038 * S],
    [L.rRotor + 0.004 * S, 0.004 * S],
    [0, 0.004 * S]
  ], 18);
  shroudGeo.rotateX(Math.PI * 0.5);
  const shroudMesh = markNamedPart(makeMesh('suction_impeller_shroud', shroudGeo, matBase));
  shroudMesh.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + 0.002 * S);
  animGroup.add(shroudMesh);
  shroudGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.bodyCenterY, L.bodyD * 0.5 + 0.024 * S], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const hubGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.034 * S, -0.022 * S],
    [0.034 * S, 0.014 * S],
    [0.022 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 12);
  hubGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('suction_rotor_hub', hubGeo, matRotor)));
  hubGeo.dispose();

  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRotor * 0.86, 0.026 * S, 0.012 * S, 0.004 * S, 1, 2.4));
  for (let b = 0; b < 6; b++) {
    const ang = (b / 6) * Math.PI * 2;
    const blade = makeMesh(`suction_rotor_blade_${b + 1}`, bladeGeo, matRotor);
    blade.position.set(Math.cos(ang) * L.rRotor * 0.48, Math.sin(ang) * L.rRotor * 0.48, 0);
    blade.rotation.set(0.32, 0, ang);
    rotorPivot.add(blade);
  }
  bladeGeo.dispose();

  // 4. Front-Right Vacuum Release Toggle Lever & Front-Left Status Beacon
  const leverX = L.bodyW * 0.34;
  const leverHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.11 * S, 0.052 * S, 0.012 * S, 1, 2.6));
  const leverHousing = makeMesh('suction_lever_housing', leverHousingGeo, matBase);
  leverHousing.position.set(leverX, L.bodyCenterY, L.bodyD * 0.5 + 0.010 * S);
  animGroup.add(leverHousing);
  leverHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, L.bodyCenterY, L.bodyD * 0.5 + 0.028 * S], {
    role: 'vacuum_release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [-0.35, 0, 0] });
  const leverStem = makeStrutBetween('suction_lever_stem', [0, 0, 0], [0, 0.095 * S, 0.036 * S], 0.014 * S, matSteel, { embed: 0.008 * S, parent: leverOffset });
  const leverKnob = makeMesh('suction_lever_knob', new THREE.SphereGeometry(0.032 * S, 12, 10), matLever);
  leverKnob.position.set(0, 0.102 * S, 0.040 * S);
  leverOffset.add(leverKnob);
  void leverStem;

  const beaconBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.042 * S, 0.072 * S, 0.009 * S, 1, 2.6));
  const beaconBracket = makeMesh('suction_beacon_bracket', beaconBracketGeo, matBase);
  beaconBracket.position.set(-L.bodyW * 0.34, L.bodyCenterY + 0.082 * S, L.bodyD * 0.5 + 0.018 * S);
  const beaconDome = markNamedPart(makeMesh('suction_status_beacon', new THREE.SphereGeometry(0.032 * S, 12, 10), matBeacon, false));
  beaconDome.position.set(-L.bodyW * 0.34, L.bodyCenterY + 0.112 * S, L.bodyD * 0.5 + 0.026 * S);
  animGroup.add(beaconBracket, beaconDome);
  beaconBracketGeo.dispose();

  // 5. Twin Pneumatic Pipe Ports (-X port_a, +X port_b)
  const flangeGeo = makeLatheProfile([
    [0, -0.020 * S],
    [L.rPort * 1.25, -0.020 * S],
    [L.rPort * 1.25, 0.026 * S],
    [L.rPort * 0.92, 0.026 * S],
    [L.rPort * 0.92, 0.084 * S],
    [L.rPort * 1.05, 0.084 * S],
    [L.rPort * 1.05, 0.106 * S],
    [0, 0.106 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = markNamedPart(makeMesh(`suction_pipe_port_${sgn < 0 ? 'a' : 'b'}`, flangeGeo, matBrass));
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * L.bodyW * 0.5, L.portY, -0.04 * S);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  // 6. Optional Analog Vacuum Gauge & Side Bleed Valve Assembly
  if (L.hasVacuumGauge) {
    const gaugeX = -L.bodyW * 0.5 - 0.105 * S;
    const gaugeY = L.bodyTopY + 0.020 * S;
    const gaugeZ = L.bodyD * 0.16;

    const elbowGeo = makeTaperedTube([
      [-L.bodyW * 0.5 + 0.020 * S, L.bodyCenterY + 0.04 * S, gaugeZ],
      [gaugeX, L.bodyCenterY + 0.04 * S, gaugeZ],
      [gaugeX, gaugeY - 0.020 * S, gaugeZ]
    ], 0.024 * S, 12, 10, { capEnds: true });
    animGroup.add(makeMesh('suction_gauge_conduit', elbowGeo, matBrass));
    elbowGeo.dispose();

    const gaugeBodyGeo = makeLatheProfile([
      [0, -0.036 * S],
      [L.rGauge, -0.036 * S],
      [L.rGauge, 0.032 * S],
      [L.rGauge * 0.90, 0.038 * S],
      [0, 0.038 * S]
    ], 18);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeMesh = markNamedPart(makeMesh('suction_vacuum_gauge', gaugeBodyGeo, matBase));
    gaugeMesh.position.set(gaugeX, gaugeY, gaugeZ);
    animGroup.add(gaugeMesh);
    gaugeBodyGeo.dispose();

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.92, 0.011 * S, 8, 18);
    const gaugeRim = makeMesh('suction_gauge_bezel', gaugeRimGeo, matBrass);
    gaugeRim.position.set(gaugeX, gaugeY, gaugeZ + 0.036 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_vac_gauge_dial', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141920';
      ctx2d.fillRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.42;
      ctx2d.strokeStyle = '#DCE4EC';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, Math.PI * 0.78, Math.PI * 2.22);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#FF3B6B';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.86, Math.PI * 1.82, Math.PI * 2.20);
      ctx2d.stroke();
      ctx2d.fillStyle = '#DCE4EC';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('-kPa', cx, cy + 56, w * 0.52);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + rad * 0.62, cy - rad * 0.48);
      ctx2d.stroke();
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx2d.fill();
    }, {
      width: 256, height: 256, clipCircle: true,
      roughness: 0.18, metalness: 0.08,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('suction_gauge_dial_decal', gaugeMesh, matDialDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const valveStemX = L.bodyW * 0.5 + 0.068 * S;
    const valveZ = L.bodyD * 0.20;
    const valveStem = makeStrutBetween(
      'suction_valve_stem',
      [L.bodyW * 0.5 - 0.015 * S, L.bodyCenterY + 0.04 * S, valveZ],
      [valveStemX, L.bodyCenterY + 0.04 * S, valveZ],
      0.020 * S, matSteel, { embed: 0.008 * S, parent: animGroup }
    );
    void valveStem;

    const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [valveStemX, L.bodyCenterY + 0.04 * S, valveZ], {
      role: 'bleed_valve_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.016 * S, 8, 16);
    vRimGeo.rotateY(Math.PI * 0.5);
    valvePivot.add(makeMesh('suction_valve_rim', vRimGeo, matValve));
    vRimGeo.dispose();
    const vSpokeGeo = makeRoundedBox(0.016 * S, L.rValve * 1.9, 0.018 * S, 0.005 * S, 1, 2.4);
    const vSp1 = makeMesh('suction_valve_spoke_1', vSpokeGeo, matSteel);
    const vSp2 = makeMesh('suction_valve_spoke_2', vSpokeGeo, matSteel);
    vSp2.rotation.x = Math.PI * 0.5;
    valvePivot.add(vSp1, vSp2);
    vSpokeGeo.dispose();
  }

  // 7. Rear Cooling Fins, Nameplate & Industrial Decals (-Z & +Z detail)
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.52, 0.022 * S, 0.044 * S, 0.006 * S, 1, 2.5));
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`suction_rear_fin_${f + 1}`, finGeo, matBase);
    fin.position.set(-L.bodyW * 0.16, L.baseH + 0.08 * S + f * 0.056 * S, -L.bodyD * 0.5 - 0.012 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.28, 0.18 * S, 0.028 * S, 0.006 * S, 1, 2.6));
  const rearPlate = markNamedPart(makeMesh('suction_rear_spec_plate', plateGeo, matSteel));
  rearPlate.position.set(L.bodyW * 0.28, L.bodyCenterY, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearPlate);
  plateGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_vac_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(0, 0, w, 26);
    ctx2d.fillStyle = '#1B2028';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VAC-BLOCK V1', w * 0.5, 20, w - 16);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('-92 kPa MAX', w * 0.5, 68, w - 20);
    ctx2d.fillStyle = '#8FA0B2';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('ISO-PNEU 400', w * 0.5, 102, w - 20);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('suction_rear_nameplate_decal', rearPlate, matSpecDecal, [L.bodyW * 0.24, 0.14 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Standard Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-L.bodyW * 0.5 - 0.106 * S, L.portY, -0.04 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.bodyW * 0.5 + 0.106 * S, L.portY, -0.04 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.recessFloorY + L.cupH - 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_vacuum_suction_block',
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