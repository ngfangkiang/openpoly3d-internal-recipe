// Asset: industrial_valve_wheel | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'industrial_valve_wheel',
  name: 'Industrial Valve Wheel',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'interactive_valve', 'customizable_colorway'],
  sceneTags: ['valve', 'wheel', 'pipe', 'factory', 'machinery', 'industrial', 'steampunk'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left (-X) flanged pipe intake port for modular industrial pipe runs',
    port_b: 'Right (+X) flanged pipe exhaust port for modular industrial pipe runs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_red',
      options: ['hazard_red', 'steampunk_brass', 'naval_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.42,
      step: 0.02
    },
    spokeCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 4,
      max: 6,
      step: 1
    },
    hasPressureGauge: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Red Gate Valve',
      values: { colorway: 'hazard_red', accentColor: '', wheelRadius: 0.34, spokeCount: 5, hasPressureGauge: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Naval Shutoff',
      values: { colorway: 'naval_teal', accentColor: '', wheelRadius: 0.26, spokeCount: 4, hasPressureGauge: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Steampunk Manifold',
      values: { colorway: 'steampunk_brass', accentColor: '', wheelRadius: 0.42, spokeCount: 6, hasPressureGauge: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Active Steam Valve',
      values: { colorway: 'hazard_red', accentColor: '#00E5FF', wheelRadius: 0.36, spokeCount: 5, hasPressureGauge: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heavy 6-Spoke Brass Valve',
      values: { colorway: 'steampunk_brass', accentColor: '#FF9E2C', wheelRadius: 0.38, spokeCount: 6, hasPressureGauge: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'industrial_flanged_pipe',
    'steam_pressure_manifold',
    'factory_gear_drive',
    'pipe_elbow_junction'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_red', 'steampunk_brass', 'naval_teal'], 'hazard_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelRadius = clamp(options.wheelRadius, 0.26, 0.42, 0.34);
  const spokeCount = clampInt(options.spokeCount, 4, 6, 5);
  const hasPressureGauge = options.hasPressureGauge !== undefined ? Boolean(options.hasPressureGauge) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelRadius, spokeCount, hasPressureGauge, nightMode, scale: scaleVal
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
    hazard_red:      { body: '#3B424D', wheel: '#C93B4B', brass: '#D4A24C', steel: '#9AA6B4', base: '#282C34', glow: '#FF9E2C', stripe: '#F2B83B' },
    steampunk_brass: { body: '#4A392E', wheel: '#B87B3A', brass: '#E2B456', steel: '#8B949E', base: '#2B2623', glow: '#FF9E2C', stripe: '#D4A24C' },
    naval_teal:      { body: '#354854', wheel: '#2F7D8C', brass: '#D6AC5B', steel: '#B4C0CC', base: '#242B30', glow: '#00E5FF', stripe: '#E8C547' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheel = wheelRadius * S;
  const rRim = 0.034 * S;
  const baseW = 1.06 * S;
  const baseH = 0.14 * S;
  const baseD = 0.68 * S;
  const axleY = baseH + rWheel + rRim + 0.08 * S;
  const rPipe = 0.125 * S;
  const rFlange = 0.205 * S;
  const pipeHalfLen = 0.52 * S;
  const chamberW = 0.36 * S;
  const chamberH = 0.38 * S;
  const chamberD = 0.36 * S;
  const wheelZ = 0.44 * S;
  const rGauge = 0.115 * S;
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, rWheel, rRim, baseW, baseH, baseD, axleY, rPipe, rFlange,
    pipeHalfLen, chamberW, chamberH, chamberD, wheelZ, rGauge, smooth
  });

  const matBase = makeMat('mat_valve_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matBody = makeMat('mat_valve_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_valve_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_valve_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWheel = makeMat('mat_valve_wheel', 'secondary_trim', {
    color: pal.wheel, roughness: 0.32, metalness: 0.28, hdrMetalness: 0.46, aoAxis: 'radial_z'
  });
  const matBrassSpin = makeMat('mat_valve_brass_spin', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
  });
  const matGlass = makeMat('mat_valve_glass', 'glass_clear', {
    color: '#A8E0F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_valve_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_valve_base) matByName.mat_valve_base.color.set(p.base);
    if (matByName.mat_valve_body) matByName.mat_valve_body.color.set(p.body);
    if (matByName.mat_valve_steel) matByName.mat_valve_steel.color.set(p.steel);
    if (matByName.mat_valve_brass) matByName.mat_valve_brass.color.set(p.brass);
    if (matByName.mat_valve_wheel) matByName.mat_valve_wheel.color.set(p.wheel);
    if (matByName.mat_valve_brass_spin) matByName.mat_valve_brass_spin.color.set(p.brass);
    if (matByName.mat_valve_beacon) {
      matByName.mat_valve_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_valve_beacon, gHex, 0.24);
      setNightEmissive(matByName.mat_valve_beacon, gHex, 1.50);
    }
    if (matByName.mat_valve_gauge_dial) {
      setDayEmissive(matByName.mat_valve_gauge_dial, gHex, 0.15);
      setNightEmissive(matByName.mat_valve_gauge_dial, gHex, 0.95);
    }
  });

  // 1. Concrete Plinth Base & Anchor Bolts
  const plinthGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.026 * S, 2, L.smooth);
  const plinth = markNamedPart(makeMesh('valve_plinth_base', plinthGeo, matBase));
  plinth.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const hexPts = (r) => Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2;
    return [Math.cos(a) * r, Math.sin(a) * r];
  });

  const anchorBoltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts(0.032 * S), 0.030 * S, 0.005 * S, { axis: 'y', bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const ab = makeMesh(`valve_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrass);
      ab.position.set(sx * (L.baseW * 0.42), L.baseH + 0.006 * S, sz * (L.baseD * 0.36));
      animGroup.add(ab);
    }
  }
  anchorBoltGeo.dispose();

  // Front plinth caution stencil decal
  const matPlinthDecal = makeCanvasDecal('mat_valve_plinth_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 18, h);
      ctx2d.lineTo(x + 18 + h * 0.45, 0);
      ctx2d.lineTo(x + h * 0.45, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#14171C';
    ctx2d.fillRect(w * 0.24, h * 0.16, w * 0.52, h * 0.68);
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.24, h * 0.16, w * 0.52, h * 0.68);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VALVE-04', w * 0.5, h * 0.52, w * 0.46);
  }, { width: 256, height: 64, roughness: 0.48, metalness: 0.10 });
  mountSurfaceDecal('valve_plinth_stencil', plinth, matPlinthDecal, [0.46 * S, 0.088 * S], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Twin Pipe Saddle Pedestals & U-Clamps
  const saddleH = L.axleY - L.baseH + 0.02 * S;
  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, saddleH, 0.26 * S, 0.018 * S, 2, L.smooth, 0.82));
  const clampGeo = new THREE.TorusGeometry(L.rPipe + 0.016 * S, 0.018 * S, 8, 18);
  clampGeo.rotateY(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const saddle = makeMesh(`valve_pipe_saddle_${sx > 0 ? 'l' : 'r'}`, saddleGeo, matBody);
    saddle.position.set(sx * 0.31 * S, L.baseH + saddleH * 0.5 - 0.015 * S, 0);
    animGroup.add(saddle);

    const clampRing = makeMesh(`valve_pipe_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matSteel);
    clampRing.position.set(sx * 0.31 * S, L.axleY, 0);
    animGroup.add(clampRing);
  }
  saddleGeo.dispose();
  clampGeo.dispose();

  // 3. Horizontal Flanged Pipe Run (+X / -X) & Bolted End Flanges
  const pipeGeo = makeLatheProfile([
    [0, -L.pipeHalfLen],
    [L.rPipe, -L.pipeHalfLen],
    [L.rPipe, L.pipeHalfLen],
    [0, L.pipeHalfLen]
  ], 18);
  pipeGeo.rotateZ(-Math.PI * 0.5);
  const mainPipe = markNamedPart(makeMesh('valve_main_pipe', pipeGeo, matBody));
  mainPipe.position.set(0, L.axleY, 0);
  animGroup.add(mainPipe);
  pipeGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, 0.048 * S],
    [L.rPipe + 0.026 * S, 0.068 * S],
    [L.rPipe + 0.026 * S, 0.095 * S],
    [0, 0.095 * S]
  ], 18);
  const flangeBoltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts(0.020 * S), 0.072 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const fl = markNamedPart(makeMesh(`valve_pipe_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matSteel));
    fl.rotation.z = sx * Math.PI * 0.5;
    fl.position.set(sx * (L.pipeHalfLen + 0.02 * S), L.axleY, 0);
    animGroup.add(fl);

    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi / 4) * Math.PI * 2 + Math.PI * 0.25;
      const fb = makeMesh(`valve_flange_bolt_${sx > 0 ? 'l' : 'r'}_${bi + 1}`, flangeBoltGeo, matBrass);
      fb.position.set(
        sx * (L.pipeHalfLen - 0.006 * S),
        L.axleY + Math.sin(ang) * (L.rFlange - 0.036 * S),
        Math.cos(ang) * (L.rFlange - 0.036 * S)
      );
      animGroup.add(fb);
    }
  }
  flangeGeo.dispose();
  flangeBoltGeo.dispose();

  // 4. Central Cast-Iron Gate Chamber, Top Cap & Rear Inspection Plate
  const chamberGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chamberW, L.chamberH, L.chamberD, 0.052 * S, 2, L.smooth));
  const chamber = markNamedPart(makeMesh('valve_chamber_body', chamberGeo, matBody));
  chamber.position.set(0, L.axleY, 0);
  animGroup.add(chamber);
  chamberGeo.dispose();

  const topCapGeo = makeLatheProfile([
    [0, 0],
    [0.14 * S, 0],
    [0.14 * S, 0.036 * S],
    [0.11 * S, 0.056 * S],
    [0, 0.062 * S]
  ], 16);
  const topCap = makeMesh('valve_top_cap', topCapGeo, matSteel);
  topCap.position.set(0, L.axleY + L.chamberH * 0.5 - 0.012 * S, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const rearCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.042 * S, 0.014 * S, 2, L.smooth));
  const rearCover = markNamedPart(makeMesh('valve_rear_cover', rearCoverGeo, matSteel));
  rearCover.position.set(0, L.axleY, -(L.chamberD * 0.5 + 0.012 * S));
  animGroup.add(rearCover);
  rearCoverGeo.dispose();

  const rearBoltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts(0.018 * S), 0.024 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rb = makeMesh(`valve_rear_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rearBoltGeo, matBrass);
      rb.position.set(sx * 0.085 * S, L.axleY + sy * 0.085 * S, -(L.chamberD * 0.5 + 0.034 * S));
      animGroup.add(rb);
    }
  }
  rearBoltGeo.dispose();

  const matRearPlate = makeCanvasDecal('mat_valve_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MAX 16 BAR', w * 0.5, h * 0.42, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('PN16-DN250', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('valve_rear_nameplate', rearCover, matRearPlate, [0.14 * S, 0.072 * S], {
    face: '-z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 5. Forward Bonnet, Packing Gland Nut & Threaded Brass Stem (+Z)
  const bonnetGeo = makeLatheProfile([
    [0, 0],
    [0.165 * S, 0],
    [0.165 * S, 0.042 * S],
    [0.115 * S, 0.058 * S],
    [0.095 * S, 0.145 * S],
    [0.075 * S, 0.165 * S],
    [0, 0.165 * S]
  ], 18);
  bonnetGeo.rotateX(Math.PI * 0.5);
  const frontBonnet = markNamedPart(makeMesh('valve_front_bonnet', bonnetGeo, matBody));
  frontBonnet.position.set(0, L.axleY, L.chamberD * 0.5 - 0.015 * S);
  animGroup.add(frontBonnet);
  bonnetGeo.dispose();

  const bonnetBoltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts(0.017 * S), 0.026 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  for (let bi = 0; bi < 6; bi++) {
    const ang = (bi / 6) * Math.PI * 2;
    const bb = makeMesh(`valve_bonnet_bolt_${bi + 1}`, bonnetBoltGeo, matBrass);
    bb.position.set(Math.cos(ang) * 0.135 * S, L.axleY + Math.sin(ang) * 0.135 * S, L.chamberD * 0.5 + 0.032 * S);
    animGroup.add(bb);
  }
  bonnetBoltGeo.dispose();

  const glandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts(0.068 * S), 0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
  const packingNut = markNamedPart(makeMesh('valve_packing_nut', glandGeo, matBrass));
  packingNut.position.set(0, L.axleY, L.chamberD * 0.5 + 0.165 * S);
  animGroup.add(packingNut);
  glandGeo.dispose();

  const stemGeo = makeLatheProfile([
    [0, 0],
    [0.034 * S, 0],
    [0.034 * S, 0.03 * S],
    [0.030 * S, 0.04 * S],
    [0.034 * S, 0.055 * S],
    [0.030 * S, 0.065 * S],
    [0.034 * S, 0.08 * S],
    [0.030 * S, 0.09 * S],
    [0.034 * S, 0.13 * S],
    [0, 0.13 * S]
  ], 14);
  stemGeo.rotateX(Math.PI * 0.5);
  const threadedStem = markNamedPart(makeMesh('valve_threaded_stem', stemGeo, matBrass));
  threadedStem.position.set(0, L.axleY, L.chamberD * 0.5 + 0.17 * S);
  animGroup.add(threadedStem);
  stemGeo.dispose();

  // 6. Asymmetric Upper Instrumentation (Strictly Behind Wheel Plane Z = 0.44 * S)
  const beaconBaseGeo = makeLatheProfile([
    [0, 0],
    [0.052 * S, 0],
    [0.052 * S, 0.032 * S],
    [0.042 * S, 0.065 * S],
    [0, 0.065 * S]
  ], 12);
  const beaconBase = makeMesh('valve_beacon_base', beaconBaseGeo, matSteel);
  beaconBase.position.set(0.145 * S, L.axleY + L.chamberH * 0.5 - 0.01 * S, -0.02 * S);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDome = markNamedPart(makeMesh('valve_beacon_dome', new THREE.SphereGeometry(0.042 * S, 12, 10), matGlow, false));
  beaconDome.position.set(0.145 * S, L.axleY + L.chamberH * 0.5 + 0.072 * S, -0.02 * S);
  animGroup.add(beaconDome);

  const beaconCage = makeMesh('valve_beacon_cage', new THREE.TorusGeometry(0.046 * S, 0.008 * S, 6, 14), matBrass);
  beaconCage.rotation.x = Math.PI * 0.5;
  beaconCage.position.set(0.145 * S, L.axleY + L.chamberH * 0.5 + 0.070 * S, -0.02 * S);
  animGroup.add(beaconCage);

  if (hasPressureGauge) {
    const gaugeX = -0.155 * S;
    const gaugeY = L.axleY + L.chamberH * 0.5 + 0.21 * S;
    const gaugeZ = 0.0;

    const riserGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.036 * S, 0.028 * S],
      [0.022 * S, 0.036 * S],
      [0.022 * S, 0.13 * S],
      [0.032 * S, 0.14 * S],
      [0, 0.14 * S]
    ], 12);
    const gaugeRiser = makeMesh('valve_gauge_riser', riserGeo, matBrass);
    gaugeRiser.position.set(gaugeX, L.axleY + L.chamberH * 0.5 - 0.015 * S, gaugeZ);
    animGroup.add(gaugeRiser);
    riserGeo.dispose();

    const drumGeo = makeLatheProfile([
      [0, -0.042 * S],
      [L.rGauge, -0.042 * S],
      [L.rGauge, 0.042 * S],
      [0, 0.042 * S]
    ], 20);
    drumGeo.rotateX(Math.PI * 0.5);
    const gaugeDrum = markNamedPart(makeMesh('valve_gauge_drum', drumGeo, matBody));
    gaugeDrum.position.set(gaugeX, gaugeY, gaugeZ);
    animGroup.add(gaugeDrum);
    drumGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rGauge, 0.016 * S, 8, 22);
    const gaugeBezel = makeMesh('valve_gauge_bezel', bezelGeo, matBrass);
    gaugeBezel.position.set(gaugeX, gaugeY, gaugeZ + 0.040 * S);
    animGroup.add(gaugeBezel);
    bezelGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_valve_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.46;
      ctx2d.fillStyle = '#F4EFE4';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#262C34';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.78, -Math.PI * 0.25, Math.PI * 0.18);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#262C34';
      ctx2d.lineWidth = 5;
      for (let t = 0; t <= 8; t++) {
        const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
        ctx2d.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#262C34';
      ctx2d.font = 'bold 24px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('BAR', cx, cy + r * 0.52, r * 0.8);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + r * 0.56, cy - r * 0.36);
      ctx2d.stroke();
      ctx2d.fillStyle = '#262C34';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx2d.fill();
    }, {
      width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.08,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
      nightUseAccent: true
    });
    const dialDiam = L.rGauge * 2 * 0.86;
    mountSurfaceDecal('valve_gauge_face', gaugeDrum, matGaugeDial, [dialDiam, dialDiam], {
      face: '+z', shape: 'circle', offsetUV: [0, 0], surfaceOffset: 0.004 * S, parent: animGroup
    });

    const lensGeo = new THREE.SphereGeometry(L.rGauge * 0.90, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.32);
    lensGeo.rotateX(Math.PI * 0.5);
    const gaugeLens = makeMesh('valve_gauge_lens', lensGeo, matGlass, false);
    gaugeLens.position.set(gaugeX, gaugeY, gaugeZ + 0.006 * S);
    animGroup.add(gaugeLens);
    lensGeo.dispose();
  }

  // 7. Hero Rotary Valve Wheel (`rotor_pivot` Centered at [0, axleY, wheelZ], Z-Axis Spin)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.wheelZ], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rimGeo = new THREE.TorusGeometry(L.rWheel, L.rRim, 14, 32);
  const wheelRim = markNamedPart(makeMesh('valve_wheel_rim', rimGeo, matWheel));
  rotorPivot.add(wheelRim);
  rimGeo.dispose();

  const innerRingGeo = new THREE.TorusGeometry(L.rWheel - L.rRim * 0.85, L.rRim * 0.36, 8, 28);
  const innerRing = makeMesh('valve_wheel_inner_ring', innerRingGeo, matBrassSpin);
  rotorPivot.add(innerRing);
  innerRingGeo.dispose();

  const spokeLen = L.rWheel - 0.045 * S;
  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(spokeLen, 0.044 * S, 0.036 * S, 0.011 * S, 2, L.smooth));
  const gripPadGeo = new THREE.TorusGeometry(L.rRim + 0.006 * S, 0.011 * S, 8, 12);
  for (let si = 0; si < spokeCount; si++) {
    const ang = (si / spokeCount) * Math.PI * 2 + Math.PI * 0.5;
    const rMid = 0.048 * S + spokeLen * 0.5;
    const spoke = makeMesh(`valve_wheel_spoke_${si + 1}`, spokeGeo, matWheel);
    spoke.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, 0);
    spoke.rotation.z = ang;
    rotorPivot.add(spoke);

    const gripCollar = makeMesh(`valve_wheel_grip_${si + 1}`, gripPadGeo, matBrassSpin);
    gripCollar.position.set(Math.cos(ang) * L.rWheel, Math.sin(ang) * L.rWheel, 0);
    gripCollar.rotation.y = Math.PI * 0.5;
    gripCollar.rotation.x = ang;
    rotorPivot.add(gripCollar);
  }
  spokeGeo.dispose();
  gripPadGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -0.052 * S],
    [0.088 * S, -0.052 * S],
    [0.088 * S, 0.036 * S],
    [0.072 * S, 0.052 * S],
    [0, 0.052 * S]
  ], 18);
  hubGeo.rotateX(Math.PI * 0.5);
  const wheelHub = markNamedPart(makeMesh('valve_wheel_hub', hubGeo, matWheel));
  rotorPivot.add(wheelHub);
  hubGeo.dispose();

  const lockNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts(0.052 * S), 0.034 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }));
  const lockNut = makeMesh('valve_wheel_locknut', lockNutGeo, matBrassSpin);
  lockNut.position.set(0, 0, 0.058 * S);
  rotorPivot.add(lockNut);
  lockNutGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.024 * S, 0.018 * S],
    [0, 0.024 * S]
  ], 14);
  capGeo.rotateX(Math.PI * 0.5);
  const centerCap = makeMesh('valve_wheel_cap', capGeo, matBrassSpin);
  centerCap.position.set(0, 0, 0.072 * S);
  rotorPivot.add(centerCap);
  capGeo.dispose();

  // 8. Pipe Interface Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-(L.pipeHalfLen + 0.02 * S), L.axleY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.pipeHalfLen + 0.02 * S, L.axleY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_valve_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_valve_wheel',
    type: 'box',
    parentNode: rotorPivot,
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