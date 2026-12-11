// Asset: xenon_pressure_tank | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'xenon_pressure_tank',
  name: 'Xenon Pressure Tank',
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
  affordances: ['rotary_machinery', 'pipe_ports', 'pressurized_vessel', 'customizable_colorway'],
  sceneTags: ['space', 'xenon', 'pressure_tank', 'propellant', 'cryogenic', 'machinery', 'scifi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left high-pressure xenon feed flange for modular propellant pipe networks',
    port_b: 'Right high-pressure xenon outlet flange for thruster manifold hookup',
    top_vent: 'Upper relief manifold port for vertical exhaust stack or status beacon'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'cryo_cobalt', 'hazard_titanium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.05,
      max: 1.75,
      step: 0.05
    },
    ringCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasGuardCage: {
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
      label: 'Orbital Xenon Vessel',
      values: { colorway: 'orbital_white', accentColor: '', tankHeight: 1.38, ringCount: 3, hasGuardCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Reserve Cell',
      values: { colorway: 'cryo_cobalt', accentColor: '', tankHeight: 1.05, ringCount: 2, hasGuardCage: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Deep-Space Tank',
      values: { colorway: 'hazard_titanium', accentColor: '', tankHeight: 1.75, ringCount: 4, hasGuardCage: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Ionized Active Vessel',
      values: { colorway: 'cryo_cobalt', accentColor: '#00E5FF', tankHeight: 1.45, ringCount: 3, hasGuardCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Uncaged Titanium Tank',
      values: { colorway: 'hazard_titanium', accentColor: '#FF9E2C', tankHeight: 1.25, ringCount: 4, hasGuardCage: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ion_thruster_nozzle',
    'cryo_fuel_manifold',
    'orbital_docking_collar',
    'station_solar_array'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeCogPoints, makeBeveledExtrude, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'cryo_cobalt', 'hazard_titanium'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 1.05, 1.75, 1.38);
  const ringCount = clampInt(options.ringCount, 2, 4, 3);
  const hasGuardCage = options.hasGuardCage !== undefined ? Boolean(options.hasGuardCage) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, ringCount, hasGuardCage, nightMode, scale: S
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
    orbital_white:   { tank: '#E6ECF2', frame: '#3A424E', metal: '#C6D0DC', brass: '#D4A24C', base: '#252A32', glow: '#00E5FF' },
    cryo_cobalt:     { tank: '#2F6FD6', frame: '#28313E', metal: '#B8C6D6', brass: '#E0AE52', base: '#1E242C', glow: '#38F2FF' },
    hazard_titanium: { tank: '#5A6370', frame: '#2F353F', metal: '#C8A042', brass: '#D99B38', base: '#22262D', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = 1.02 * S;
  const baseH = 0.14 * S;
  const baseD = 0.94 * S;
  const footH = 0.036 * S;
  const rTank = 0.34 * S;
  const domeH = 0.24 * S;
  const tankH = tankHeight * S;
  const tankBotY = footH + baseH + 0.06 * S;
  const tankTopY = tankBotY + tankH;
  const tankCenterY = tankBotY + tankH * 0.5;
  const cylBotY = tankBotY + domeH;
  const cylTopY = tankTopY - domeH;
  const sightH = Math.max(0.32 * S, (cylTopY - cylBotY) * 0.72);
  const portY = tankBotY + domeH + (cylTopY - cylBotY) * 0.42;
  const portOutX = rTank + 0.25 * S;
  const valveY = tankTopY + 0.22 * S;
  const rValve = 0.165 * S;
  const rGear = 0.088 * S;
  const rGauge = 0.086 * S;
  const haloY = tankTopY + 0.10 * S;
  const rHalo = 0.38 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, rTank, domeH, tankH,
    tankBotY, tankTopY, tankCenterY, cylBotY, cylTopY, sightH,
    portY, portOutX, valveY, rValve, rGear, rGauge, haloY, rHalo,
    ringCount, hasGuardCage: hasGuardCage ? 1 : 0
  });

  const matBase = makeMat('mat_xenon_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
  });
  const matTank = makeMat('mat_xenon_hull', 'primary_surface', {
    color: pal.tank, roughness: 0.36, metalness: 0.18, hdrMetalness: 0.32,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_xenon_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_xenon_hardware', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_xenon_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matValveY = makeMat('mat_xenon_valve_y', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matRotorZ = makeMat('mat_xenon_rotor_z', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
  });
  const matGlass = makeMat('mat_xenon_glass', 'glass_clear', {
    color: '#AEE8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_xenon_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_xenon_base) matByName.mat_xenon_base.color.set(p.base);
    if (matByName.mat_xenon_hull) matByName.mat_xenon_hull.color.set(p.tank);
    if (matByName.mat_xenon_frame) matByName.mat_xenon_frame.color.set(p.frame);
    if (matByName.mat_xenon_hardware) matByName.mat_xenon_hardware.color.set(p.metal);
    if (matByName.mat_xenon_brass) matByName.mat_xenon_brass.color.set(p.brass);
    if (matByName.mat_xenon_valve_y) matByName.mat_xenon_valve_y.color.set(p.brass);
    if (matByName.mat_xenon_rotor_z) matByName.mat_xenon_rotor_z.color.set(p.metal);
    if (matByName.mat_xenon_core) {
      matByName.mat_xenon_core.color.set(g);
      setDayEmissive(matByName.mat_xenon_core, g, 0.38);
      setNightEmissive(matByName.mat_xenon_core, g, 1.65);
    }
  });

  // 1. Skid Base Plinth, Rubber Pads, Anchor Bolts & Vessel Cradle
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, 2.5));
  const baseMesh = markNamedPart(makeMesh('xenon_skid_base', baseGeo, matBase));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeRoundedBox(0.18 * S, L.footH + 0.012 * S, 0.18 * S, 0.012 * S, 1, 2.5);
  const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.028 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`xenon_foot_${tag}`, footGeo, matFrame);
      foot.position.set(sx * (L.baseW * 0.38), L.footH * 0.5, sz * (L.baseD * 0.36));
      animGroup.add(foot);

      const bolt = makeMesh(`xenon_anchor_bolt_${tag}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.baseW * 0.41), L.footH + L.baseH - 0.004 * S, sz * (L.baseD * 0.39));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.22 * S, 0.44 * S, 0.018 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const cradle = makeMesh(`xenon_cradle_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matFrame);
    cradle.position.set(sx * 0.24 * S, L.footH + L.baseH + 0.095 * S, 0);
    animGroup.add(cradle);
  }
  cradleGeo.dispose();

  const sumpGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.18 * S, 0.04 * S], [0.14 * S, 0.11 * S], [0, 0.11 * S]], 14);
  const sump = makeMesh('xenon_bottom_sump', sumpGeo, matFrame);
  sump.position.set(0, L.footH + L.baseH - 0.01 * S, 0);
  animGroup.add(sump);
  sumpGeo.dispose();

  // 2. Primary Xenon Pressure Vessel (Watertight Lathe COPV)
  const hullGeo = makeLatheProfile([
    [0, 0],
    [L.rTank * 0.44, L.domeH * 0.09],
    [L.rTank * 0.78, L.domeH * 0.32],
    [L.rTank * 0.96, L.domeH * 0.66],
    [L.rTank, L.domeH],
    [L.rTank, L.tankH - L.domeH],
    [L.rTank * 0.96, L.tankH - L.domeH * 0.66],
    [L.rTank * 0.78, L.tankH - L.domeH * 0.32],
    [L.rTank * 0.44, L.tankH - L.domeH * 0.09],
    [0, L.tankH]
  ], 20);
  const hullMesh = markNamedPart(makeMesh('xenon_tank_hull', hullGeo, matTank));
  hullMesh.position.set(0, L.tankBotY, 0);
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // 3. Structural Reinforcement Clamp Rings (ringCount knob)
  const ringIn = L.rTank - 0.010 * S;
  const ringOut = L.rTank + 0.024 * S;
  const ringH = 0.046 * S;
  const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [ringIn, -ringH * 0.5],
    [ringOut - 0.006 * S, -ringH * 0.5],
    [ringOut, -ringH * 0.34],
    [ringOut, ringH * 0.34],
    [ringOut - 0.006 * S, ringH * 0.5],
    [ringIn, ringH * 0.5],
    [ringIn, -ringH * 0.5]
  ], 20));
  const lugGeo = makeRoundedBox(0.048 * S, 0.060 * S, 0.068 * S, 0.008 * S, 1, 2.5);

  const ringStartY = L.cylBotY + 0.05 * S;
  const ringSpanY = Math.max(0.18 * S, (L.cylTopY - L.cylBotY) - 0.10 * S);
  for (let i = 0; i < ringCount; i++) {
    const t = ringCount > 1 ? i / (ringCount - 1) : 0.5;
    const ry = ringStartY + t * ringSpanY;
    const ring = makeMesh(`xenon_clamp_ring_${i + 1}`, ringGeo, matFrame);
    ring.position.set(0, ry, 0);
    animGroup.add(ring);

    for (const sx of [-1, 1]) {
      const lug = makeMesh(`xenon_ring_lug_${i + 1}_${sx > 0 ? 'l' : 'r'}`, lugGeo, matMetal);
      lug.position.set(sx * (ringOut + 0.012 * S), ry, 0);
      animGroup.add(lug);
    }
  }
  ringGeo.dispose();
  lugGeo.dispose();

  // 4. Front Sight-Glass Level Column & Localized Xenon Core (core_pivot)
  const sightFrameGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(0.16 * S, L.sightH, 0.10 * S, 0.028 * S, 0.058 * S, 0.010 * S, { upAxis: '+z' })
  );
  const sightFrame = markNamedPart(makeMesh('xenon_sight_housing', sightFrameGeo, matFrame));
  sightFrame.position.set(0, L.tankCenterY, L.rTank + 0.024 * S);
  animGroup.add(sightFrame);
  sightFrameGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.tankCenterY, L.rTank + 0.036 * S], {
    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
  }));
  const coreH = L.sightH - 0.068 * S;
  const coreGeo = makeLatheProfile([
    [0, -coreH * 0.5],
    [0.026 * S, -coreH * 0.45],
    [0.032 * S, -coreH * 0.35],
    [0.032 * S, coreH * 0.35],
    [0.026 * S, coreH * 0.45],
    [0, coreH * 0.5]
  ], 12);
  corePivot.add(markNamedPart(makeMesh('xenon_plasma_core', coreGeo, matGlow, false)));
  coreGeo.dispose();

  const glassGeo = makeRoundedBox(0.108 * S, L.sightH - 0.048 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const glassMesh = makeMesh('xenon_sight_glass', glassGeo, matGlass, false);
  glassMesh.position.set(0, L.tankCenterY, L.rTank + 0.072 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 5. Lower Front Identification Chest Plate & Stencil Decal
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.16 * S, 0.12 * S, 0.014 * S, 2, 2.5));
  const frontPlate = markNamedPart(makeMesh('xenon_front_plate', plateGeo, matFrame));
  frontPlate.position.set(0, L.footH + L.baseH + 0.13 * S, L.rTank + 0.012 * S);
  animGroup.add(frontPlate);
  plateGeo.dispose();

  const matStencil = makeCanvasDecal('mat_xenon_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B212A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, 18);
    ctx2d.fillRect(0, h - 18, w, 18);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 24, w - 20, h - 48);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('Xe-54', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('HIGH PRESSURE', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('xenon_front_stencil', frontPlate, matStencil, [0.27 * S, 0.125 * S], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 6. Upper Shoulder Analog Pressure Gauge (-X, +Z) & Rotary Regulator Wheel (+X, +Z)
  const shoulderY = L.tankTopY - L.domeH * 0.52;
  const gaugeDrumGeo = makeLatheProfile([
    [0, -0.055 * S], [L.rGauge, -0.055 * S], [L.rGauge, 0.045 * S], [0, 0.045 * S]
  ], 16);
  gaugeDrumGeo.rotateX(Math.PI * 0.5);
  const gaugeDrum = markNamedPart(makeMesh('xenon_gauge_housing', gaugeDrumGeo, matFrame));
  gaugeDrum.position.set(-0.23 * S, shoulderY, 0.24 * S);
  animGroup.add(gaugeDrum);
  gaugeDrumGeo.dispose();

  const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.012 * S, 8, 16);
  const gaugeRim = makeMesh('xenon_gauge_bezel', gaugeRimGeo, matBrass);
  gaugeRim.position.set(-0.23 * S, shoulderY, 0.288 * S);
  animGroup.add(gaugeRim);
  gaugeRimGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_xenon_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#141922';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.86, Math.PI * 0.75, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.86, Math.PI * 1.85, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + rad * 0.52, rad * 1.1);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.58, cy - rad * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });
  mountSurfaceDecal('xenon_gauge_dial', gaugeDrum, matGaugeDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const regBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.14 * S, 0.016 * S, 2, 2.5));
  const regBox = makeMesh('xenon_regulator_block', regBoxGeo, matFrame);
  regBox.position.set(0.23 * S, shoulderY, 0.22 * S);
  animGroup.add(regBox);
  regBoxGeo.dispose();

  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0.23 * S, shoulderY, 0.315 * S], {
    role: 'regulator_flywheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const cogGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(makeCogPoints(10, L.rGear, L.rGear * 0.78, 0.46), 0.036 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 })
  );
  gearPivot.add(markNamedPart(makeMesh('xenon_regulator_gear', cogGeo, matRotorZ)));
  cogGeo.dispose();
  const gearHubGeo = makeLatheProfile([[0, -0.028 * S], [0.034 * S, -0.028 * S], [0.034 * S, 0.028 * S], [0, 0.028 * S]], 10);
  gearHubGeo.rotateX(Math.PI * 0.5);
  gearPivot.add(makeMesh('xenon_regulator_hub', gearHubGeo, matBrass));
  gearHubGeo.dispose();

  // 7. Side High-Pressure Pipe Ports (port_a / port_b)
  const flangeGeo = makeLatheProfile([
    [0.068 * S, 0], [0.135 * S, 0], [0.135 * S, 0.036 * S],
    [0.102 * S, 0.036 * S], [0.102 * S, 0.16 * S], [0.138 * S, 0.16 * S],
    [0.138 * S, 0.205 * S], [0.068 * S, 0.205 * S], [0.068 * S, 0]
  ], 14);
  const collarGeo = makeRoundedBox(0.09 * S, 0.18 * S, 0.18 * S, 0.016 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const boss = makeMesh(`xenon_port_boss_${tag}`, collarGeo, matFrame);
    boss.position.set(sgn * (L.rTank + 0.015 * S), L.portY, 0);
    animGroup.add(boss);

    const flange = markNamedPart(makeMesh(`xenon_pipe_flange_${tag}`, flangeGeo, matMetal));
    flange.rotation.z = -sgn * Math.PI * 0.5;
    flange.position.set(sgn * (L.rTank + 0.045 * S), L.portY, 0);
    animGroup.add(flange);
  }
  flangeGeo.dispose();
  collarGeo.dispose();

  // 8. Top Manifold Cap, Relief Valves, Status Beacon & Rotary Main Valve Wheel (rotor_pivot)
  const capGeo = makeLatheProfile([
    [0, -0.04 * S], [0.175 * S, -0.04 * S], [0.175 * S, 0.045 * S],
    [0.145 * S, 0.095 * S], [0.062 * S, 0.115 * S], [0.062 * S, 0.21 * S],
    [0, 0.21 * S]
  ], 16);
  const topCap = markNamedPart(makeMesh('xenon_top_manifold', capGeo, matFrame));
  topCap.position.set(0, L.tankTopY, 0);
  animGroup.add(topCap);
  capGeo.dispose();

  const poppetGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.055 * S], [0.022 * S, 0.085 * S], [0, 0.085 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const poppet = makeMesh(`xenon_relief_valve_${sx > 0 ? 'l' : 'r'}`, poppetGeo, matBrass);
    poppet.position.set(sx * 0.11 * S, L.tankTopY + 0.055 * S, -0.055 * S);
    animGroup.add(poppet);
  }
  poppetGeo.dispose();

  const beaconMast = makeStrutBetween(
    'xenon_beacon_mast',
    [0.14 * S, L.tankTopY - 0.02 * S, -0.09 * S],
    [0.23 * S, L.tankTopY + 0.05 * S, -0.14 * S],
    [0.026 * S, 0.022 * S],
    matFrame,
    { embed: 0.015 * S, radialSeg: 8 }
  );
  animGroup.add(beaconMast);

  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.03 * S], [0.036 * S, 0.042 * S], [0, 0.042 * S]], 10);
  const beaconBase = makeMesh('xenon_beacon_base', beaconBaseGeo, matFrame);
  beaconBase.position.set(0.23 * S, L.tankTopY + 0.042 * S, -0.14 * S);
  const beaconDome = makeMesh('xenon_status_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
  beaconDome.position.set(0.23 * S, L.tankTopY + 0.092 * S, -0.14 * S);
  animGroup.add(beaconBase, beaconDome);
  beaconBaseGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.valveY, 0], {
    role: 'main_valve_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const wheelRimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 18);
  wheelRimGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('xenon_valve_rim', wheelRimGeo, matValveY)));
  wheelRimGeo.dispose();

  const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.5);
  const sp1 = makeMesh('xenon_valve_spoke_1', spokeGeo, matValveY);
  const sp2 = makeMesh('xenon_valve_spoke_2', spokeGeo, matValveY);
  sp2.rotation.y = Math.PI * 0.5;
  rotorPivot.add(sp1, sp2);
  spokeGeo.dispose();

  const nutGeo = makeLatheProfile([[0, -0.026 * S], [0.044 * S, -0.026 * S], [0.044 * S, 0.026 * S], [0.028 * S, 0.042 * S], [0, 0.042 * S]], 6);
  rotorPivot.add(makeMesh('xenon_valve_hub', nutGeo, matMetal));
  nutGeo.dispose();

  // 9. Rear Cryogenic Radiator Fins & Braided Transfer Conduits (-Z Back-3/4 Polish)
  const radSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.sightH * 0.85, 0.08 * S, 0.014 * S, 1, 2.5));
  const radSpine = makeMesh('xenon_rear_radiator_spine', radSpineGeo, matFrame);
  radSpine.position.set(0, L.tankCenterY, -(L.rTank + 0.025 * S));
  animGroup.add(radSpine);
  radSpineGeo.dispose();

  const finGeo = makeRoundedBox(0.36 * S, 0.022 * S, 0.095 * S, 0.006 * S, 1, 2.5);
  for (let f = 0; f < 4; f++) {
    const fy = L.tankCenterY - L.sightH * 0.30 + f * (L.sightH * 0.20);
    const fin = makeMesh(`xenon_rear_fin_${f + 1}`, finGeo, matMetal);
    fin.position.set(0, fy, -(L.rTank + 0.068 * S));
    animGroup.add(fin);
  }
  finGeo.dispose();

  for (const sx of [-1, 1]) {
    const tubeGeo = makeTaperedTube([
      [sx * 0.14 * S, L.tankTopY + 0.02 * S, -0.14 * S],
      [sx * 0.22 * S, L.cylTopY + 0.04 * S, -(L.rTank + 0.055 * S)],
      [sx * 0.22 * S, L.cylBotY - 0.02 * S, -(L.rTank + 0.055 * S)],
      [sx * 0.16 * S, L.footH + L.baseH + 0.04 * S, -0.22 * S]
    ], 0.020 * S, 14, 8);
    const conduit = makeMesh(`xenon_rear_conduit_${sx > 0 ? 'l' : 'r'}`, tubeGeo, matBrass);
    animGroup.add(conduit);
    tubeGeo.dispose();
  }

  // 10. Optional Protective Exoskeleton Roll-Cage (hasGuardCage structure knob)
  if (hasGuardCage) {
    const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.024 * S, 8, 20);
    haloGeo.rotateX(Math.PI * 0.5);
    const halo = markNamedPart(makeMesh('xenon_cage_halo', haloGeo, matFrame));
    halo.position.set(0, L.haloY, 0);
    animGroup.add(halo);
    haloGeo.dispose();

    const haloCorner = L.rHalo * Math.SQRT1_2;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const strut = makeStrutBetween(
          `xenon_cage_strut_${tag}`,
          [sx * (L.baseW * 0.42), L.footH + L.baseH - 0.005 * S, sz * (L.baseD * 0.39)],
          [sx * haloCorner, L.haloY, sz * haloCorner],
          [0.026 * S, 0.022 * S],
          matFrame,
          { embed: 0.018 * S, radialSeg: 8 }
        );
        animGroup.add(strut);
      }
    }
  }

  // 11. Sockets & Analytical Physics Collider
  addSocket('port_a', animGroup, [-L.portOutX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
  addSocket('port_b', animGroup, [L.portOutX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
  addSocket('top_vent', animGroup, [0, L.valveY + 0.06 * S, 0], [0, 0, 0], { accepts: ['pipe_port', 'vfx_status'] });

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