// Asset: ablative_heat_shield_disc | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'ablative_heat_shield_disc',
  name: 'Ablative Heat Shield Disc',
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
  affordances: ['rotary_machinery', 'pipe_ports', 'aerospace_hardware', 'customizable_colorway'],
  sceneTags: ['space', 'heat_shield', 'ablative', 'reentry', 'aerospace', 'capsule', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left umbilical coolant flange on the ground-handling stanchion',
    port_b: 'Right umbilical telemetry flange on the ground-handling stanchion',
    vfx_nose_plasma: 'Center apex of the convex ablative face for reentry plasma or thermal sensor VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pica_char',
      options: ['pica_char', 'orbital_ivory', 'mars_aeroshell']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tileSectors: {
      type: 'number',
      group: 'proportion',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasSeparationClamps: {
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
      values: { colorway: 'pica_char', accentColor: '', tileSectors: 8, hasSeparationClamps: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Test Coupon',
      values: { colorway: 'orbital_ivory', accentColor: '', tileSectors: 6, hasSeparationClamps: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Mars Aeroshell',
      values: { colorway: 'mars_aeroshell', accentColor: '', tileSectors: 12, hasSeparationClamps: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Thermal Reentry Telemetry',
      values: { colorway: 'pica_char', accentColor: '#FF9E2C', tileSectors: 10, hasSeparationClamps: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Orbital Dish',
      values: { colorway: 'orbital_ivory', accentColor: '#00E5FF', tileSectors: 10, hasSeparationClamps: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'orbital_docking_ring',
    'reentry_capsule_pod',
    'cryogenic_fuel_manifold',
    'spacecraft_thruster_nozzle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pica_char', 'orbital_ivory', 'mars_aeroshell'], 'pica_char');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tileSectors = clampInt(options.tileSectors, 6, 12, 8);
  const hasSeparationClamps = options.hasSeparationClamps !== undefined ? Boolean(options.hasSeparationClamps) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, tileSectors, hasSeparationClamps, nightMode, scale: S });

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
    pica_char:      { ablative: '#464341', trim: '#2A2726', titanium: '#B8C4D0', kapton: '#D4A24C', cradle: '#363E48', glow: '#FF9E2C' },
    orbital_ivory:  { ablative: '#D9D4CA', trim: '#7A7670', titanium: '#9EAAB8', kapton: '#E0AE48', cradle: '#2E3642', glow: '#00E5FF' },
    mars_aeroshell: { ablative: '#9C5B3C', trim: '#5E3422', titanium: '#C0C8D2', kapton: '#D9A441', cradle: '#3A3E46', glow: '#FF5A36' }
  };
  const pal = PALETTES[colorway] || PALETTES.pica_char;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    footH: 0.04 * S,
    baseW: 1.38 * S,
    baseH: 0.14 * S,
    baseD: 0.96 * S,
    baseTopY: 0.18 * S,
    spineZ: -0.30 * S,
    discY: 0.98 * S,
    discZ: 0.08 * S,
    rOuter: 0.68 * S,
    rMid: 0.47 * S,
    rInner: 0.25 * S,
    rHub: 0.21 * S,
    domeDepth: 0.22 * S,
    portY: 0.56 * S,
    smoothness: roleProfile.smoothness || 2.5
  });

  const matAblative = makeMat('mat_shield_ablative', 'stone_mineral', {
    color: pal.ablative, roughness: 0.88, metalness: 0.04,
    microKind: 'carbon_weave', aoAxis: 'radial_z', weathering: 'subtle'
  });
  const matTileTrim = makeMat('mat_shield_tile_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.74, metalness: 0.08,
    aoAxis: 'radial_z'
  });
  const matTitanium = makeMat('mat_shield_titanium', 'metal_hardware', {
    color: pal.titanium, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'panel_lines', aoAxis: 'radial_z'
  });
  const matKapton = makeMat('mat_shield_kapton', 'metal_hardware', {
    color: pal.kapton, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
    aoAxis: 'radial_z'
  });
  const matCradle = makeMat('mat_stand_cradle', 'primary_surface', {
    color: pal.cradle, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82,
    microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: '#23262C', roughness: 0.90, metalness: 0.02,
    microKind: 'rubber'
  });
  const matSensorGlow = makeMat('mat_sensor_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pica_char;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shield_ablative) matByName.mat_shield_ablative.color.set(p.ablative);
    if (matByName.mat_shield_tile_trim) matByName.mat_shield_tile_trim.color.set(p.trim);
    if (matByName.mat_shield_titanium) matByName.mat_shield_titanium.color.set(p.titanium);
    if (matByName.mat_shield_kapton) matByName.mat_shield_kapton.color.set(p.kapton);
    if (matByName.mat_stand_cradle) matByName.mat_stand_cradle.color.set(p.cradle);
    if (matByName.mat_sensor_glow) {
      matByName.mat_sensor_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sensor_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_sensor_glow, gHex, 1.55);
    }
  });

  // --- Static Aerospace Inspection Stand ---
  const footGeo = makeRoundedBox(0.18 * S, L.footH, 0.18 * S, 0.012 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.41), L.footH * 0.5, -0.04 * S + sz * (L.baseD * 0.39));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseSlab = markNamedPart(makeMesh(
    'stand_base_slab',
    bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.026 * S, 2, L.smoothness)),
    matCradle
  ));
  baseSlab.position.set(0, L.footH + L.baseH * 0.5, -0.04 * S);
  animGroup.add(baseSlab);

  const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TPS-PICA ABLATIVE SHIELD', w * 0.5, h * 0.38, w - 40);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('THERMAL RATING 2150 K  |  CLASS-A', w * 0.5, h * 0.72, w - 40);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.22, transparent: false });
  mountSurfaceDecal('stand_front_plaque', baseSlab, matPlaqueDecal, [0.54 * S, 0.105 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const spineCol = markNamedPart(makeMesh(
    'stand_spine_column',
    bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.92 * S, 0.26 * S, 0.028 * S, 2, L.smoothness)),
    matCradle
  ));
  spineCol.position.set(0, L.baseTopY + 0.44 * S, L.spineZ);
  animGroup.add(spineCol);

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `stand_gusset_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.46 * S, L.baseTopY - 0.01 * S, L.spineZ + 0.04 * S],
      [sx * 0.13 * S, L.discY - 0.06 * S, L.spineZ],
      [0.042 * S, 0.034 * S],
      matCradle,
      { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    );
  }

  const spindleGeo = makeLatheProfile([
    [0, -0.06 * S], [0.16 * S, -0.06 * S], [0.16 * S, 0.08 * S],
    [0.125 * S, 0.11 * S], [0.125 * S, 0.30 * S], [0.15 * S, 0.33 * S], [0, 0.33 * S]
  ], lodSeg(18, 12));
  spindleGeo.rotateX(Math.PI * 0.5);
  const spindleMesh = markNamedPart(makeMesh('stand_spindle_housing', spindleGeo, matCradle));
  spindleMesh.position.set(0, L.discY, L.spineZ);
  animGroup.add(spindleMesh);
  spindleGeo.dispose();

  const portFlangeGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.095 * S, 0.03 * S],
    [0.068 * S, 0.03 * S], [0.068 * S, 0.13 * S], [0, 0.13 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const port = makeMesh(`stand_umbilical_port_${sx > 0 ? 'l' : 'r'}`, portFlangeGeo, matTitanium);
    port.rotation.z = -sx * Math.PI * 0.5;
    port.position.set(sx * 0.15 * S, L.portY, L.spineZ);
    animGroup.add(port);
  }
  portFlangeGeo.dispose();

  // Asymmetric left-rear telemetry console + status beacon (outside 360-deg disc sweep)
  const consoleBox = markNamedPart(makeMesh(
    'stand_telemetry_console',
    bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.38 * S, 0.22 * S, 0.022 * S, 2, L.smoothness)),
    matCradle
  ));
  consoleBox.position.set(-0.50 * S, L.baseTopY + 0.18 * S, L.spineZ - 0.02 * S);
  animGroup.add(consoleBox);

  const matScreenDecal = makeCanvasDecal('mat_telemetry_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#11161E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4A5E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(24, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.42, h * 0.18, w - 24, h * 0.55);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE8F4';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FLUX: 184 W/cm2', 22, 42, w - 44);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillText('TPS NOMINAL', 22, h - 24, w - 44);
  }, {
    width: 256, height: 256, roughness: 0.16, metalness: 0.1, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.20
  });
  mountSurfaceDecal('stand_telemetry_screen', consoleBox, matScreenDecal, [0.21 * S, 0.22 * S], {
    face: '+z',
    offsetUV: [0, 0.03 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const beaconBase = makeMesh(
    'stand_beacon_base',
    makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.03 * S], [0.042 * S, 0.048 * S], [0, 0.048 * S]], 10),
    matCradle
  );
  beaconBase.position.set(-0.50 * S, L.baseTopY + 0.365 * S, L.spineZ - 0.02 * S);
  const beaconDome = makeMesh('stand_beacon_dome', new THREE.SphereGeometry(0.046 * S, 10, 8), matSensorGlow, false);
  beaconDome.position.set(-0.50 * S, L.baseTopY + 0.42 * S, L.spineZ - 0.02 * S);
  animGroup.add(beaconBase, beaconDome);

  const conduitGeo = makeTaperedTube([
    [0.44 * S, L.baseTopY - 0.01 * S, L.spineZ - 0.02 * S],
    [0.44 * S, L.baseTopY + 0.28 * S, L.spineZ - 0.06 * S],
    [0.28 * S, L.discY - 0.16 * S, L.spineZ - 0.04 * S],
    [0.14 * S, L.discY - 0.04 * S, L.spineZ - 0.02 * S]
  ], 0.022 * S, 14, 8);
  animGroup.add(makeMesh('stand_cable_conduit', conduitGeo, matRubber));
  conduitGeo.dispose();

  // --- Rotary Ablative Heat Shield Disc (Centered at local [0, 0, 0] on rotor_pivot) ---
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.discY, L.discZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  // Helper evaluating dome +Z surface height for radial distance r in [0, rOuter]
  const evalDomeZ = (r) => {
    const t = Math.min(1, r / L.rOuter);
    return L.domeDepth * (1 - 0.78 * t * t);
  };

  // Primary convex ablative dome (watertight lathe rotated +PI/2 around X so +Y -> +Z)
  const domeGeo = makeLatheProfile([
    [0, -0.072 * S],
    [0.57 * S, -0.072 * S],
    [0.64 * S, -0.052 * S],
    [L.rOuter, -0.008 * S],
    [L.rOuter * 0.98, 0.048 * S],
    [L.rOuter * 0.80, evalDomeZ(L.rOuter * 0.80)],
    [L.rOuter * 0.56, evalDomeZ(L.rOuter * 0.56)],
    [L.rOuter * 0.30, evalDomeZ(L.rOuter * 0.30)],
    [0, L.domeDepth]
  ], lodSeg(32, 20));
  domeGeo.rotateX(Math.PI * 0.5);
  const domeMesh = markNamedPart(makeMesh('shield_ablative_dome', domeGeo, matAblative));
  rotorPivot.add(domeMesh);
  domeGeo.dispose();

  // Outer titanium compression rim
  const rimGeo = new THREE.TorusGeometry(L.rOuter * 0.99, 0.036 * S, 10, lodSeg(32, 20));
  const rimMesh = markNamedPart(makeMesh('shield_ti_compression_rim', rimGeo, matTitanium));
  rimMesh.position.set(0, 0, -0.006 * S);
  rotorPivot.add(rimMesh);
  rimGeo.dispose();

  // Concentric ablative tile seam rings on convex +Z face
  for (const [idx, rRing, rTube] of [[1, L.rInner, 0.011 * S], [2, L.rMid, 0.012 * S]]) {
    const sRingGeo = new THREE.TorusGeometry(rRing, rTube, 8, lodSeg(28, 18));
    const sRing = makeMesh(`shield_tile_ring_${idx}`, sRingGeo, matTileTrim);
    sRing.position.set(0, 0, evalDomeZ(rRing) - 0.003 * S);
    rotorPivot.add(sRing);
    sRingGeo.dispose();
  }

  // Radial ablative tile seam ribs + rear structural titanium ribs
  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.41 * S, 0.046 * S, 0.052 * S, 0.008 * S, 1, 2.6));
  const rimBoltGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.028 * S, 8);
  rimBoltGeo.rotateX(Math.PI * 0.5);

  for (let i = 0; i < tileSectors; i++) {
    const ang = (i / tileSectors) * Math.PI * 2;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const seamPts = [];
    for (let k = 0; k <= 4; k++) {
      const rSample = L.rInner + (L.rOuter * 0.94 - L.rInner) * (k / 4);
      seamPts.push([ca * rSample, sa * rSample, evalDomeZ(rSample) + 0.002 * S]);
    }
    const seamGeo = makeTaperedTube(seamPts, 0.009 * S, 8, 6);
    rotorPivot.add(makeMesh(`shield_tile_seam_${i + 1}`, seamGeo, matTileTrim));
    seamGeo.dispose();

    const rearRib = makeMesh(`shield_rear_rib_${i + 1}`, rearRibGeo, matTitanium);
    rearRib.position.set(ca * 0.41 * S, sa * 0.41 * S, -0.088 * S);
    rearRib.rotation.z = ang;
    rotorPivot.add(rearRib);

    if (hasSeparationClamps) {
      const bolt = makeMesh(`shield_rim_bolt_${i + 1}`, rimBoltGeo, matKapton);
      bolt.position.set(ca * (L.rOuter * 0.99), sa * (L.rOuter * 0.99), 0.022 * S);
      rotorPivot.add(bolt);
    }
  }
  rearRibGeo.dispose();
  rimBoltGeo.dispose();

  // Central nose apex cap + glowing thermocouple core
  const noseCapGeo = makeLatheProfile([
    [0, 0], [0.115 * S, 0], [0.105 * S, 0.024 * S], [0.062 * S, 0.032 * S], [0, 0.032 * S]
  ], 16);
  noseCapGeo.rotateX(Math.PI * 0.5);
  const noseCap = markNamedPart(makeMesh('shield_nose_cap', noseCapGeo, matTitanium));
  noseCap.position.set(0, 0, L.domeDepth - 0.012 * S);
  rotorPivot.add(noseCap);
  noseCapGeo.dispose();

  const noseCore = markNamedPart(makeMesh('shield_nose_sensor_core', new THREE.SphereGeometry(0.044 * S, 12, 8), matSensorGlow, false));
  noseCore.scale.set(1, 1, 0.48);
  noseCore.position.set(0, 0, L.domeDepth + 0.018 * S);
  rotorPivot.add(noseCore);

  // 4 Quadrant embedded thermocouple sensor plugs on +Z ablative dome
  const sensorCollarGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.032 * S, 0.018 * S], [0.022 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  sensorCollarGeo.rotateX(Math.PI * 0.5);
  const sensorTipGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  const rSensor = 0.36 * S;
  const zSensor = evalDomeZ(rSensor) - 0.004 * S;

  for (let q = 0; q < 4; q++) {
    const qAng = (q * 0.5 + 0.25) * Math.PI;
    const qx = Math.cos(qAng) * rSensor;
    const qy = Math.sin(qAng) * rSensor;
    const collar = makeMesh(`shield_thermocouple_${q + 1}`, sensorCollarGeo, matKapton);
    collar.position.set(qx, qy, zSensor);
    rotorPivot.add(collar);
    const tip = makeMesh(`shield_thermocouple_led_${q + 1}`, sensorTipGeo, matSensorGlow, false);
    tip.position.set(qx, qy, zSensor + 0.020 * S);
    rotorPivot.add(tip);
  }
  sensorCollarGeo.dispose();
  sensorTipGeo.dispose();

  // Rear structural docking hub + gold Kapton MLI thermal ring (Back-3/4 hero detail)
  const rearHubGeo = makeLatheProfile([
    [0, 0], [L.rHub, 0], [L.rHub, 0.045 * S],
    [L.rHub * 0.78, 0.078 * S], [L.rHub * 0.78, 0.105 * S], [0, 0.105 * S]
  ], 18);
  rearHubGeo.rotateX(-Math.PI * 0.5);
  const rearHub = markNamedPart(makeMesh('shield_rear_docking_hub', rearHubGeo, matTitanium));
  rearHub.position.set(0, 0, -0.052 * S);
  rotorPivot.add(rearHub);
  rearHubGeo.dispose();

  const mliRingGeo = new THREE.TorusGeometry(0.42 * S, 0.022 * S, 8, lodSeg(24, 16));
  const mliRing = makeMesh('shield_rear_mli_ring', mliRingGeo, matKapton);
  mliRing.position.set(0, 0, -0.082 * S);
  rotorPivot.add(mliRing);
  mliRingGeo.dispose();

  // Optional 4 Perimeter Explosive Separation Clamp Assemblies (Structure knob)
  if (hasSeparationClamps) {
    const clampBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.135 * S, 0.115 * S, 0.014 * S, 1, 2.5));
    const clampCapGeo = makeRoundedBox(0.052 * S, 0.075 * S, 0.048 * S, 0.010 * S, 1, 2.5);
    const clampLedGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

    for (let c = 0; c < 4; c++) {
      const cAng = c * Math.PI * 0.5;
      const cc = Math.cos(cAng);
      const cs = Math.sin(cAng);
      const rClamp = L.rOuter + 0.018 * S;

      const cBody = markNamedPart(makeMesh(`shield_sep_clamp_${c + 1}`, clampBodyGeo, matTitanium));
      cBody.position.set(cc * rClamp, cs * rClamp, -0.008 * S);
      cBody.rotation.z = cAng;
      rotorPivot.add(cBody);

      const cCap = makeMesh(`shield_sep_cap_${c + 1}`, clampCapGeo, matKapton);
      cCap.position.set(cc * (rClamp + 0.036 * S), cs * (rClamp + 0.036 * S), -0.008 * S);
      cCap.rotation.z = cAng;
      rotorPivot.add(cCap);

      const cLed = makeMesh(`shield_sep_led_${c + 1}`, clampLedGeo, matSensorGlow, false);
      cLed.position.set(cc * (rClamp + 0.012 * S), cs * (rClamp + 0.012 * S), 0.048 * S);
      rotorPivot.add(cLed);
    }
    clampBodyGeo.dispose();
    clampCapGeo.dispose();
    clampLedGeo.dispose();
  }

  // Standard sockets & analytical colliders
  addSocket('port_a', animGroup, [-0.28 * S, L.portY, L.spineZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [0.28 * S, L.portY, L.spineZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('vfx_nose_plasma', rotorPivot, [0, 0, L.domeDepth + 0.025 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider([baseSlab, spineCol, consoleBox], {
    name: 'col_shield_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_heat_shield_disc',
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