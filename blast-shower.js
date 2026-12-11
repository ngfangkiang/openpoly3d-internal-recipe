// Asset: blast_shower | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Industrial Emergency Decontamination Blast Shower (16C_precision_machinery · rotary_mechanism)
// Overhead rotary deluge bell, rear accumulator tank, pull-rod lever, manual shutoff valve & optional eyewash station.

export const meta = {
  id: 'blast_shower',
  name: 'Industrial Blast Shower',
  pack: 'factory_pack',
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
  affordances: ['rotary_machinery', 'pipe_ports', 'interactive_lever', 'safety_station'],
  sceneTags: ['factory', 'industrial', 'safety', 'decontamination', 'shower', 'machinery', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left flanged pressurized intake port on lower manifold',
    port_b: 'Right flanged pressurized intake port on lower manifold',
    custom_nozzle_fx: 'Underside center of rotary blast diffuser for water or air-jet VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'safety_green', 'cleanroom_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    nozzleCount: {
      type: 'number',
      group: 'proportion',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasEyewashStation: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideGuards: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Yellow Station',
      values: { colorway: 'hazard_yellow', accentColor: '', nozzleCount: 8, hasEyewashStation: true, hasSideGuards: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Core Unit',
      values: { colorway: 'cleanroom_white', accentColor: '', nozzleCount: 6, hasEyewashStation: false, hasSideGuards: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Decontamination Rig',
      values: { colorway: 'safety_green', accentColor: '', nozzleCount: 12, hasEyewashStation: true, hasSideGuards: true, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Emergency Night Alert',
      values: { colorway: 'hazard_yellow', accentColor: '#FF3B6B', nozzleCount: 10, hasEyewashStation: true, hasSideGuards: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Frame Lab Shower',
      values: { colorway: 'cleanroom_white', accentColor: '#00E5FF', nozzleCount: 8, hasEyewashStation: true, hasSideGuards: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'industrial_hazmat_locker',
    'pressurized_air_compressor',
    'factory_warning_stanchion',
    'chemical_spill_containment_pallet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'safety_green', 'cleanroom_white'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const nozzleCount = clampInt(options.nozzleCount, 6, 12, 8);
  const hasEyewashStation = options.hasEyewashStation !== undefined ? Boolean(options.hasEyewashStation) : true;
  const hasSideGuards = options.hasSideGuards !== undefined ? Boolean(options.hasSideGuards) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, nozzleCount, hasEyewashStation, hasSideGuards, nightMode, scale: S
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
    hazard_yellow:   { frame: '#E8A825', pipe: '#B8C4D0', dark: '#343B46', brass: '#D4A24C', valve: '#D6453D', base: '#2B3038', glow: '#FF9E2C' },
    safety_green:    { frame: '#2E8B57', pipe: '#C4CFD9', dark: '#2E363E', brass: '#CFA049', valve: '#E8A825', base: '#262C32', glow: '#3FB950' },
    cleanroom_white: { frame: '#DCE4EC', pipe: '#9FB0C2', dark: '#3A4452', brass: '#B8C4D0', valve: '#2F6FD6', base: '#303640', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    smooth: roleProfile.smoothness || 2.5,
    baseW: 1.22 * S,
    baseH: 0.14 * S,
    baseD: 1.16 * S,
    colZ: -0.34 * S,
    rCol: 0.078 * S,
    tankZ: -0.53 * S,
    rTank: 0.155 * S,
    showerY: 2.16 * S,
    showerZ: 0.06 * S,
    rBell: 0.30 * S,
    portY: 0.56 * S,
    valveY: 1.18 * S,
    gaugeY: 1.44 * S,
    signY: 1.74 * S,
    eyewashY: 1.04 * S,
    railY: 1.12 * S,
    rWheel: 0.135 * S,
    rGauge: 0.088 * S
  });

  const matFrame = makeMat('mat_shower_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.34, microKind: 'panel_lines'
  });
  const matPipe = makeMat('mat_shower_pipe', 'metal_hardware', {
    color: pal.pipe, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_shower_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.48, metalness: 0.44, hdrMetalness: 0.78
  });
  const matBase = makeMat('mat_shower_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04
  });
  const matRotor = makeMat('mat_shower_rotor', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matValve = makeMat('mat_shower_valve', 'metal_hardware', {
    color: pal.valve, roughness: 0.30, metalness: 0.46, hdrMetalness: 0.80, aoAxis: 'radial_x'
  });
  const matBeacon = makeMat('mat_shower_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_shower_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shower_frame) matByName.mat_shower_frame.color.set(p.frame);
    if (matByName.mat_shower_pipe) matByName.mat_shower_pipe.color.set(p.pipe);
    if (matByName.mat_shower_dark) matByName.mat_shower_dark.color.set(p.dark);
    if (matByName.mat_shower_base) matByName.mat_shower_base.color.set(p.base);
    if (matByName.mat_shower_rotor) matByName.mat_shower_rotor.color.set(p.brass);
    if (matByName.mat_shower_valve) matByName.mat_shower_valve.color.set(p.valve);
    if (matByName.mat_shower_beacon) {
      matByName.mat_shower_beacon.color.set(g);
      setDayEmissive(matByName.mat_shower_beacon, g, 0.28);
      setNightEmissive(matByName.mat_shower_beacon, g, 1.55);
    }
  });

  // 1. Base Drain Platform & Anti-Slip Grate
  const baseCurbGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.10 * S, 0.068 * S, 0.018 * S, { upAxis: '+y' });
  const baseCurb = markNamedPart(makeMesh('shower_base_curb', baseCurbGeo, matBase));
  baseCurb.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseCurb);
  baseCurbGeo.dispose();

  const sumpGeo = makeRoundedBox(L.baseW - 0.24 * S, 0.022 * S, L.baseD - 0.24 * S, 0.006 * S, 1, 2.5);
  const sumpFloor = makeMesh('shower_sump_floor', sumpGeo, matDark);
  sumpFloor.position.set(0, L.baseH - 0.062 * S, 0);
  animGroup.add(sumpFloor);
  sumpGeo.dispose();

  const grateBarZGeo = makeRoundedBox(0.036 * S, 0.022 * S, L.baseD - 0.24 * S, 0.006 * S, 1, 2.5);
  for (let i = 0; i < 5; i++) {
    const gx = (-0.36 + i * 0.18) * S;
    const bar = makeMesh(`shower_grate_bar_${i + 1}`, grateBarZGeo, matPipe);
    bar.position.set(gx, L.baseH - 0.018 * S, 0);
    animGroup.add(bar);
  }
  grateBarZGeo.dispose();

  const grateCrossGeo = makeRoundedBox(L.baseW - 0.24 * S, 0.018 * S, 0.032 * S, 0.005 * S, 1, 2.5);
  for (let j = 0; j < 3; j++) {
    const gz = (-0.30 + j * 0.30) * S;
    const cross = makeMesh(`shower_grate_cross_${j + 1}`, grateCrossGeo, matDark);
    cross.position.set(0, L.baseH - 0.038 * S, gz);
    animGroup.add(cross);
  }
  grateCrossGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.034 * S, 0.064 * S, 0.010 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`shower_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matFrame);
      bolt.position.set(sx * (L.baseW * 0.5 - 0.055 * S), L.baseH + 0.014 * S, sz * (L.baseD * 0.5 - 0.055 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_shower_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8A825';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 24, h);
      ctx2d.lineTo(x + 24 + h, 0);
      ctx2d.lineTo(x + h, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 512, height: 64, roughness: 0.48, metalness: 0.05 });
  mountSurfaceDecal('shower_curb_hazard_stripe', baseCurb, matHazardDecal, [L.baseW * 0.86, L.baseH * 0.58], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Main Pressurized Riser Column & Rear Accumulator Tank
  const colBotY = L.baseH - 0.02 * S;
  const colTopY = L.showerY - 0.06 * S;
  const riserGeo = makeLatheProfile([
    [0, colBotY],
    [L.rCol * 1.65, colBotY],
    [L.rCol * 1.65, colBotY + 0.05 * S],
    [L.rCol * 1.15, colBotY + 0.07 * S],
    [L.rCol, colBotY + 0.12 * S],
    [L.rCol, colTopY],
    [L.rCol * 1.35, colTopY],
    [L.rCol * 1.35, colTopY + 0.045 * S],
    [0, colTopY + 0.045 * S]
  ], 16);
  const riserCol = markNamedPart(makeMesh('shower_riser_column', riserGeo, matFrame));
  riserCol.position.set(0, 0, L.colZ);
  animGroup.add(riserCol);
  riserGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rCol * 1.48, -0.028 * S],
    [L.rCol * 1.52, -0.012 * S],
    [L.rCol * 1.52, 0.012 * S],
    [L.rCol * 1.48, 0.028 * S],
    [0, 0.028 * S]
  ], 16);
  for (const [fIdx, fy] of [[1, 0.56 * S], [2, 1.18 * S], [3, 1.62 * S]]) {
    const collar = makeMesh(`shower_riser_flange_${fIdx}`, flangeGeo, matDark);
    collar.position.set(0, fy, L.colZ);
    animGroup.add(collar);
  }
  flangeGeo.dispose();

  const tankBotY = L.baseH + 0.12 * S;
  const tankTopY = 1.56 * S;
  const tankGeo = makeLatheProfile([
    [0, tankBotY],
    [L.rTank * 0.62, tankBotY + 0.025 * S],
    [L.rTank * 0.94, tankBotY + 0.08 * S],
    [L.rTank, tankBotY + 0.15 * S],
    [L.rTank, tankTopY - 0.14 * S],
    [L.rTank * 0.92, tankTopY - 0.06 * S],
    [L.rTank * 0.58, tankTopY - 0.018 * S],
    [0, tankTopY]
  ], 18);
  const tankMesh = markNamedPart(makeMesh('shower_pressure_tank', tankGeo, matPipe));
  tankMesh.position.set(0, 0, L.tankZ);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const tankBandGeo = makeLatheProfile([
    [L.rTank * 0.98, -0.024 * S],
    [L.rTank * 1.08, -0.024 * S],
    [L.rTank * 1.08, 0.024 * S],
    [L.rTank * 0.98, 0.024 * S]
  ], 18);
  for (const [bIdx, by] of [[1, 0.56 * S], [2, 1.18 * S]]) {
    const band = makeMesh(`shower_tank_band_${bIdx}`, tankBandGeo, matDark);
    band.position.set(0, by, L.tankZ);
    animGroup.add(band);
    makeStrutBetween(`shower_tank_bridge_${bIdx}`, [0, by, L.colZ], [0, by, L.tankZ], 0.042 * S, matDark, { embed: 0.03 * S, parent: animGroup });
  }
  tankBandGeo.dispose();

  const tankFootGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.072 * S, 0.15 * S], [0, 0.15 * S]], 12);
  const tankFoot = makeMesh('shower_tank_pedestal', tankFootGeo, matDark);
  tankFoot.position.set(0, L.baseH - 0.01 * S, L.tankZ);
  animGroup.add(tankFoot);
  tankFootGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.028 * S, 0.006 * S, 1, 2.5));
  const rearPlate = makeMesh('shower_rear_placard', rearPlateGeo, matDark);
  rearPlate.position.set(0, 0.88 * S, L.tankZ - L.rTank - 0.008 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_shower_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8A825';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8A825';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRESSURE 8.5 BAR', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('DELUGE TANK · ISO-7010', w * 0.5, h * 0.76, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('shower_rear_spec_decal', rearPlate, matRearDecal, [0.21 * S, 0.11 * S], {
    face: '-z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. Overhead Curved Gooseneck Supply & Flared Blast Bell
  const neckPts = [
    [0, colTopY, L.colZ],
    [0, L.showerY + 0.18 * S, L.colZ],
    [0, L.showerY + 0.26 * S, (L.colZ + L.showerZ) * 0.5],
    [0, L.showerY + 0.20 * S, L.showerZ],
    [0, L.showerY + 0.02 * S, L.showerZ]
  ];
  const neckGeo = makeTaperedTube(neckPts, [0.062 * S, 0.060 * S, 0.058 * S, 0.058 * S, 0.068 * S], 18, 12);
  const neckMesh = markNamedPart(makeMesh('shower_gooseneck_pipe', neckGeo, matPipe));
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const bellGeo = makeLatheProfile([
    [0, 0.16 * S],
    [0.10 * S, 0.16 * S],
    [0.13 * S, 0.10 * S],
    [0.24 * S, 0.02 * S],
    [L.rBell, -0.06 * S],
    [L.rBell, -0.10 * S],
    [L.rBell - 0.03 * S, -0.10 * S],
    [0.18 * S, -0.02 * S],
    [0, -0.02 * S]
  ], 20);
  const blastBell = markNamedPart(makeMesh('shower_blast_bell', bellGeo, matFrame));
  blastBell.position.set(0, L.showerY, L.showerZ);
  animGroup.add(blastBell);
  bellGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0.07 * S, 0.15 * S], [0.23 * S, 0.01 * S], [0.23 * S, -0.03 * S], [0.07 * S, -0.01 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`shower_bell_fin_${f + 1}`, finGeo, matDark);
    fin.position.set(0, L.showerY, L.showerZ);
    fin.rotation.y = f * Math.PI * 0.5 + Math.PI * 0.25;
    animGroup.add(fin);
  }
  finGeo.dispose();

  // 4. Overhead Rotary Blast Diffuser Turbine (rotor_pivot)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.showerY - 0.065 * S, L.showerZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rotorHubGeo = makeLatheProfile([
    [0, 0.065 * S],
    [0.085 * S, 0.065 * S],
    [0.165 * S, 0.015 * S],
    [0.185 * S, -0.022 * S],
    [0.12 * S, -0.048 * S],
    [0, -0.055 * S]
  ], 16);
  rotorPivot.add(markNamedPart(makeMesh('shower_rotor_hub', rotorHubGeo, matRotor)));
  rotorHubGeo.dispose();

  const jetGeo = makeLatheProfile([
    [0, 0.022 * S],
    [0.022 * S, 0.022 * S],
    [0.018 * S, -0.032 * S],
    [0.026 * S, -0.042 * S],
    [0, -0.042 * S]
  ], 10);
  const rNozzleRing = 0.145 * S;
  for (let n = 0; n < nozzleCount; n++) {
    const ang = (n / nozzleCount) * Math.PI * 2;
    const jet = makeMesh(`shower_rotor_nozzle_${n + 1}`, jetGeo, matRotor);
    jet.position.set(Math.cos(ang) * rNozzleRing, -0.018 * S, Math.sin(ang) * rNozzleRing);
    jet.rotation.z = -Math.cos(ang) * 0.24;
    jet.rotation.x = Math.sin(ang) * 0.24;
    rotorPivot.add(jet);
  }
  jetGeo.dispose();

  const vaneGeo = makeRoundedBox(0.22 * S, 0.018 * S, 0.036 * S, 0.005 * S, 1, 2.4);
  for (let v = 0; v < 4; v++) {
    const vane = makeMesh(`shower_rotor_vane_${v + 1}`, vaneGeo, matRotor);
    vane.rotation.y = v * Math.PI * 0.5;
    vane.rotation.x = 0.35;
    vane.position.set(0, -0.010 * S, 0);
    rotorPivot.add(vane);
  }
  vaneGeo.dispose();

  // 5. Emergency Pull-Rod Activation Lever (lever_pivot)
  const valveBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.12 * S, 0.14 * S, 0.014 * S, 1, 2.5));
  const valveBlock = markNamedPart(makeMesh('shower_valve_block', valveBlockGeo, matDark));
  valveBlock.position.set(0.14 * S, L.showerY - 0.18 * S, L.colZ);
  animGroup.add(valveBlock);
  valveBlockGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0.22 * S, L.showerY - 0.18 * S, L.colZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 42] },
    defaultOpenRatio: 0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [0, 0, 0] });

  const leverArmGeo = makeRoundedBox(0.034 * S, 0.034 * S, 0.26 * S, 0.008 * S, 1, 2.5);
  const leverArm = makeMesh('shower_lever_arm', leverArmGeo, matPipe);
  leverArm.position.set(0.04 * S, 0, 0.11 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const pullRodGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, -0.44 * S], [0, -0.44 * S]], 8);
  const pullRod = makeMesh('shower_pull_rod', pullRodGeo, matPipe);
  pullRod.position.set(0.04 * S, -0.01 * S, 0.22 * S);
  leverOffset.add(pullRod);
  pullRodGeo.dispose();

  const triPts = [
    [0.04 * S, -0.44 * S, 0.22 * S],
    [0.04 * S, -0.58 * S, 0.30 * S],
    [0.04 * S, -0.58 * S, 0.14 * S]
  ];
  const triGeo = makeTaperedTube(triPts, 0.014 * S, 18, 8, { closed: true });
  const pullHandle = markNamedPart(makeMesh('shower_pull_triangle', triGeo, matValve));
  leverOffset.add(pullHandle);
  triGeo.dispose();

  // 6. Side Intake Manifold Ports, Manual Shutoff Valve Wheel (gear_pivot) & Circular Pressure Gauge
  const portFlangeGeo = makeLatheProfile([
    [0.055 * S, 0], [0.125 * S, 0], [0.125 * S, 0.036 * S],
    [0.088 * S, 0.036 * S], [0.088 * S, 0.20 * S], [0.055 * S, 0.20 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = makeMesh(`shower_port_flange_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matDark);
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * 0.07 * S, L.portY, L.colZ);
    animGroup.add(port);
  }
  portFlangeGeo.dispose();

  makeStrutBetween('shower_valve_stem', [0.06 * S, L.valveY, L.colZ], [0.22 * S, L.valveY, L.colZ], 0.026 * S, matPipe, { embed: 0.02 * S, parent: animGroup });

  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0.23 * S, L.valveY, L.colZ], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.020 * S, 8, 18);
  wheelRimGeo.rotateY(Math.PI * 0.5);
  gearPivot.add(markNamedPart(makeMesh('shower_valve_rim', wheelRimGeo, matValve)));
  wheelRimGeo.dispose();

  const spokeGeo = makeRoundedBox(0.022 * S, L.rWheel * 1.92, 0.024 * S, 0.005 * S, 1, 2.5);
  const spoke1 = makeMesh('shower_valve_spoke_1', spokeGeo, matValve);
  const spoke2 = makeMesh('shower_valve_spoke_2', spokeGeo, matValve);
  spoke2.rotation.x = Math.PI * 0.5;
  gearPivot.add(spoke1, spoke2);
  spokeGeo.dispose();

  const valveCapGeo = makeLatheProfile([[0, -0.024 * S], [0.036 * S, -0.024 * S], [0.036 * S, 0.026 * S], [0, 0.026 * S]], 10);
  valveCapGeo.rotateZ(-Math.PI * 0.5);
  gearPivot.add(makeMesh('shower_valve_nut', valveCapGeo, matPipe));
  valveCapGeo.dispose();

  // Pressure Gauge (Circular Decal on Flat Lathe Cap)
  makeStrutBetween('shower_gauge_stem', [-0.04 * S, L.gaugeY, L.colZ], [-0.14 * S, L.gaugeY, L.colZ + 0.09 * S], 0.020 * S, matPipe, { embed: 0.02 * S, parent: animGroup });

  const gaugeBodyGeo = makeLatheProfile([
    [0, -0.032 * S],
    [L.rGauge, -0.032 * S],
    [L.rGauge, 0.032 * S],
    [0, 0.032 * S]
  ], 18);
  gaugeBodyGeo.rotateX(Math.PI * 0.5);
  const gaugeBody = markNamedPart(makeMesh('shower_gauge_body', gaugeBodyGeo, matDark));
  gaugeBody.position.set(-0.14 * S, L.gaugeY, L.colZ + 0.11 * S);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.011 * S, 8, 18);
  const gaugeRim = makeMesh('shower_gauge_bezel', gaugeRimGeo, matPipe);
  gaugeRim.position.set(-0.14 * S, L.gaugeY, L.colZ + 0.142 * S);
  animGroup.add(gaugeRim);
  gaugeRimGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_shower_gauge_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.80, Math.PI * 1.65); ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.65, Math.PI * 2.15); ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 9;
    ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.55);
  }, {
    width: 256, height: 256, clipCircle: true,
    dayEmissive: '#DCE4EC', dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('shower_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.68, L.rGauge * 1.68], {
    face: '+z', shape: 'circle', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 7. Safety Signboard & Top Emergency Strobe Beacon
  const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.24 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const signBoard = markNamedPart(makeMesh('shower_sign_board', signBoardGeo, matDark));
  signBoard.position.set(0, L.signY, L.colZ + L.rCol + 0.022 * S);
  animGroup.add(signBoard);
  signBoardGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_shower_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E7A46';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BLAST SHOWER', w * 0.5, h * 0.48, w - 56);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('PULL LEVER TO ACTIVATE', w * 0.5, h * 0.80, w - 56);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.06 });
  mountSurfaceDecal('shower_sign_placard', signBoard, matSignDecal, [0.42 * S, 0.21 * S], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const beaconY = L.showerY + 0.28 * S;
  makeStrutBetween('shower_beacon_mast', [0, colTopY, L.colZ], [0, beaconY, L.colZ], 0.028 * S, matDark, { embed: 0.02 * S, parent: animGroup });

  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.082 * S, 0.048 * S], [0, 0.048 * S]], 14);
  const beaconBase = makeMesh('shower_beacon_base', beaconBaseGeo, matDark);
  beaconBase.position.set(0, beaconY, L.colZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCore = markNamedPart(makeMesh('shower_beacon_core', new THREE.SphereGeometry(0.056 * S, 12, 10), matBeacon, false));
  beaconCore.position.set(0, beaconY + 0.086 * S, L.colZ);
  animGroup.add(beaconCore);

  const beaconGlass = makeMesh('shower_beacon_lens', new THREE.SphereGeometry(0.072 * S, 14, 10), matGlass, false);
  beaconGlass.position.set(0, beaconY + 0.088 * S, L.colZ);
  animGroup.add(beaconGlass);

  const cageBarGeo = makeRoundedBox(0.012 * S, 0.13 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (let c = 0; c < 4; c++) {
    const cAng = c * Math.PI * 0.5 + Math.PI * 0.25;
    const cBar = makeMesh(`shower_beacon_cage_${c + 1}`, cageBarGeo, matDark);
    cBar.position.set(Math.cos(cAng) * 0.076 * S, beaconY + 0.092 * S, L.colZ + Math.sin(cAng) * 0.076 * S);
    animGroup.add(cBar);
  }
  cageBarGeo.dispose();

  // 8. Optional Side Eyewash Station (hasEyewashStation structure knob)
  if (hasEyewashStation) {
    const ewX = -0.34 * S;
    const ewZ = L.colZ + 0.18 * S;
    makeStrutBetween('shower_eyewash_arm', [-0.04 * S, L.eyewashY - 0.06 * S, L.colZ], [ewX, L.eyewashY - 0.06 * S, ewZ], 0.028 * S, matPipe, { embed: 0.025 * S, parent: animGroup });

    const bowlGeo = makeLatheProfile([
      [0, -0.095 * S],
      [0.065 * S, -0.095 * S],
      [0.145 * S, -0.055 * S],
      [0.175 * S, 0.015 * S],
      [0.175 * S, 0.032 * S],
      [0.148 * S, 0.032 * S],
      [0.125 * S, -0.035 * S],
      [0.045 * S, -0.062 * S],
      [0, -0.062 * S]
    ], 18);
    const ewBowl = markNamedPart(makeMesh('shower_eyewash_bowl', bowlGeo, matFrame));
    ewBowl.position.set(ewX, L.eyewashY, ewZ);
    animGroup.add(ewBowl);
    bowlGeo.dispose();

    const ewNozGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.016 * S, 0.055 * S], [0.024 * S, 0.065 * S], [0, 0.065 * S]], 10);
    for (const sgn of [-1, 1]) {
      const noz = makeMesh(`shower_eyewash_nozzle_${sgn > 0 ? 'l' : 'r'}`, ewNozGeo, matPipe);
      noz.position.set(ewX + sgn * 0.065 * S, L.eyewashY - 0.048 * S, ewZ + 0.02 * S);
      noz.rotation.z = sgn * 0.22;
      animGroup.add(noz);
    }
    ewNozGeo.dispose();

    const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.13 * S, 0.11 * S, 0.008 * S, 1, 2.5));
    const paddle = makeMesh('shower_eyewash_paddle', paddleGeo, matValve);
    paddle.position.set(ewX - 0.185 * S, L.eyewashY + 0.035 * S, ewZ);
    animGroup.add(paddle);
    paddleGeo.dispose();

    const drainPts = [
      [ewX, L.eyewashY - 0.08 * S, ewZ],
      [ewX, L.baseH + 0.16 * S, ewZ],
      [ewX + 0.08 * S, L.baseH + 0.02 * S, ewZ]
    ];
    const drainGeo = makeTaperedTube(drainPts, 0.024 * S, 12, 8);
    animGroup.add(makeMesh('shower_eyewash_drain', drainGeo, matPipe));
    drainGeo.dispose();
  }

  // 9. Optional Side Safety Guard Rails (hasSideGuards structure knob)
  if (hasSideGuards) {
    for (const sgn of [-1, 1]) {
      const gx = sgn * (L.baseW * 0.5 - 0.09 * S);
      const railPts = [
        [gx, L.baseH - 0.01 * S, L.baseD * 0.32],
        [gx, L.railY, L.baseD * 0.32],
        [gx, L.railY, L.colZ],
        [sgn * 0.06 * S, L.railY, L.colZ]
      ];
      const railGeo = makeTaperedTube(railPts, 0.026 * S, 18, 10);
      animGroup.add(makeMesh(`shower_guard_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matFrame));
      railGeo.dispose();

      makeStrutBetween(
        `shower_guard_brace_${sgn > 0 ? 'l' : 'r'}`,
        [gx, L.baseH + 0.32 * S, L.baseD * 0.32],
        [gx, L.baseH - 0.01 * S, L.colZ],
        0.020 * S, matDark, { embed: 0.02 * S, parent: animGroup }
      );
    }
  }

  // 10. Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-0.27 * S, L.portY, L.colZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [0.27 * S, L.portY, L.colZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('custom_nozzle_fx', rotorPivot, [0, -0.06 * S, 0], [Math.PI * 0.5, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider(baseCurb, { name: 'col_drain_platform', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider([riserCol, tankMesh, signBoard], { name: 'col_riser_assembly', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(blastBell, { name: 'col_canopy_bell', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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