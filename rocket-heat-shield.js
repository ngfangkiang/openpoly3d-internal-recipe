// Asset: rocket_heat_shield | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Parabolic ablative rocket reentry heat shield with staggered ceramic TPS tiles,
// ribbed titanium backshell, and rotary aerospace inspection cradle.

export const meta = {
  id: 'rocket_heat_shield',
  name: 'Rocket Heat Shield',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'aerospace_component', 'customizable_colorway'],
  sceneTags: ['rocket', 'heat_shield', 'space', 'aerospace', 'reentry', 'tps', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left cryogenic coolant and telemetry umbilical port on test stand',
    port_b: 'Right cryogenic coolant and telemetry umbilical port on test stand',
    custom_capsule_dock: 'Rear central spacecraft capsule docking interface on rotary shield'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ablative_ceramic',
      options: ['ablative_ceramic', 'orbital_titanium', 'reentry_charred']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shieldRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.54,
      max: 0.78,
      step: 0.04
    },
    tileSegments: {
      type: 'number',
      group: 'structure',
      default: 10,
      min: 6,
      max: 14,
      step: 2
    },
    hasThermalRig: {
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
      label: 'Ablative TPS Test Rig',
      values: { colorway: 'ablative_ceramic', accentColor: '', shieldRadius: 0.66, tileSegments: 10, hasThermalRig: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Orbital Shield',
      values: { colorway: 'orbital_titanium', accentColor: '', shieldRadius: 0.54, tileSegments: 6, hasThermalRig: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Reentry Shield Rig',
      values: { colorway: 'reentry_charred', accentColor: '', shieldRadius: 0.78, tileSegments: 14, hasThermalRig: true, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Thermal Calibration Active',
      values: { colorway: 'reentry_charred', accentColor: '#FF9E2C', shieldRadius: 0.66, tileSegments: 12, hasThermalRig: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Titanium Showcase',
      values: { colorway: 'orbital_titanium', accentColor: '#00E5FF', shieldRadius: 0.72, tileSegments: 8, hasThermalRig: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'orbital_capsule_module',
    'rocket_engine_nozzle',
    'aerospace_gantry_crane',
    'cryo_fuel_manifold'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeLatheProfile, makeRecessedPanel,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ablative_ceramic', 'orbital_titanium', 'reentry_charred'], 'ablative_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shieldRadius = clamp(options.shieldRadius, 0.54, 0.78, 0.66);
  const tileSegments = clampInt(options.tileSegments, 6, 14, 10);
  const hasThermalRig = options.hasThermalRig !== undefined ? Boolean(options.hasThermalRig) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, shieldRadius, tileSegments, hasThermalRig, nightMode, scale: S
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
    ablative_ceramic: {
      ceramic: '#424750',
      tileAlt: '#5C514A',
      rim: '#B8C4D0',
      frame: '#3A414A',
      brass: '#D4A24C',
      base: '#282D35',
      glow: '#FF9E2C'
    },
    orbital_titanium: {
      ceramic: '#56606E',
      tileAlt: '#DCE4EC',
      rim: '#C8D4E0',
      frame: '#35404E',
      brass: '#D4A24C',
      base: '#262C34',
      glow: '#00E5FF'
    },
    reentry_charred: {
      ceramic: '#2F3136',
      tileAlt: '#4A3933',
      rim: '#8E99A8',
      frame: '#2E333B',
      brass: '#C98A3C',
      base: '#22262C',
      glow: '#FF6B35'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ablative_ceramic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rShield = shieldRadius * S;
  const rDome = rShield * 0.93;
  const domeDepth = rShield * 0.36;
  const baseW = Math.max(1.24 * S, rShield * 2.05);
  const baseH = 0.16 * S;
  const baseD = 1.06 * S;
  const axleY = baseH + rShield + 0.14 * S;
  const hubZ = 0.14 * S;
  const pedestalZ = -0.34 * S;
  const pedestalW = 0.44 * S;
  const pedestalD = 0.24 * S;
  const pedestalH = axleY - baseH + 0.12 * S;
  const rCollar = rShield * 0.32;
  const rApex = rShield * 0.20;
  const L = strictLayout({
    S, rShield, rDome, domeDepth, baseW, baseH, baseD,
    axleY, hubZ, pedestalZ, pedestalW, pedestalD, pedestalH,
    rCollar, rApex, tileSegments, hasThermalRig
  });

  const matBase = makeMat('mat_hs_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_hs_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86, microKind: 'panel_lines'
  });
  const matBrass = makeMat('mat_hs_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCeramic = makeMat('mat_hs_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.72, metalness: 0.06, aoAxis: 'radial_z', microKind: 'panel_lines'
  });
  const matTileAlt = makeMat('mat_hs_tile_alt', 'secondary_trim', {
    color: pal.tileAlt, roughness: 0.66, metalness: 0.08, aoAxis: 'radial_z', microKind: 'carbon_weave'
  });
  const matRotorMetal = makeMat('mat_hs_rotor_metal', 'metal_hardware', {
    color: pal.rim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
  });
  const matGlow = makeMat('mat_hs_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ablative_ceramic;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hs_base) matByName.mat_hs_base.color.set(p.base);
    if (matByName.mat_hs_frame) matByName.mat_hs_frame.color.set(p.frame);
    if (matByName.mat_hs_brass) matByName.mat_hs_brass.color.set(p.brass);
    if (matByName.mat_hs_ceramic) matByName.mat_hs_ceramic.color.set(p.ceramic);
    if (matByName.mat_hs_tile_alt) matByName.mat_hs_tile_alt.color.set(p.tileAlt);
    if (matByName.mat_hs_rotor_metal) matByName.mat_hs_rotor_metal.color.set(p.rim);
    if (matByName.mat_hs_glow) {
      matByName.mat_hs_glow.color.set(g);
      setDayEmissive(matByName.mat_hs_glow, g, 0.28);
      setNightEmissive(matByName.mat_hs_glow, g, 1.50);
    }
  });

  // ---- Primary Base: Aerospace Test Deck & Leveling Outriggers ----
  const deckGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, 2.5);
  const testDeck = markNamedPart(makeMesh('shield_test_deck', deckGeo, matBase));
  testDeck.position.set(0, L.baseH * 0.5, -0.06 * S);
  animGroup.add(testDeck);
  deckGeo.dispose();

  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.055 * S, 0.18 * S, 0.012 * S, 1, 2.6));
  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.032 * S, 0.052 * S, 0.010 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pad = makeMesh(`shield_foot_pad_${tag}`, padGeo, matFrame);
      pad.position.set(sx * (L.baseW * 0.5 - 0.06 * S), 0.0275 * S, -0.06 * S + sz * (L.baseD * 0.5 - 0.06 * S));
      animGroup.add(pad);

      const bolt = makeMesh(`shield_deck_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.014 * S, -0.06 * S + sz * (L.baseD * 0.39));
      animGroup.add(bolt);
    }
  }
  padGeo.dispose();
  boltGeo.dispose();

  // ---- Rear Cantilever Pedestal & Drive Spindle ----
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.032 * S, 2, 2.55, 0.88));
  const pedestalCol = markNamedPart(makeMesh('shield_pedestal_column', pedGeo, matFrame));
  pedestalCol.position.set(0, L.baseH + L.pedestalH * 0.5 - 0.02 * S, L.pedestalZ);
  animGroup.add(pedestalCol);
  pedGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `shield_buttress_${tag}`,
      [sx * (L.baseW * 0.34), L.baseH - 0.01 * S, L.pedestalZ + 0.08 * S],
      [sx * (L.pedestalW * 0.36), L.axleY - 0.16 * S, L.pedestalZ],
      [0.048 * S, 0.038 * S],
      matFrame,
      { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
    );
  }

  const housingGeo = makeLatheProfile([
    [0, -0.14 * S],
    [0.18 * S, -0.14 * S],
    [0.20 * S, -0.08 * S],
    [0.20 * S, 0.08 * S],
    [0.16 * S, 0.12 * S],
    [0, 0.12 * S]
  ], 18);
  housingGeo.rotateX(Math.PI * 0.5);
  const driveHousing = markNamedPart(makeMesh('shield_drive_housing', housingGeo, matFrame));
  driveHousing.position.set(0, L.axleY, L.pedestalZ + 0.04 * S);
  animGroup.add(driveHousing);
  housingGeo.dispose();

  const shaftLen = (L.hubZ - 0.10 * S) - (L.pedestalZ + 0.10 * S);
  const shaftGeo = makeLatheProfile([
    [0, 0],
    [0.095 * S, 0],
    [0.095 * S, shaftLen + 0.08 * S],
    [0, shaftLen + 0.08 * S]
  ], 14);
  shaftGeo.rotateX(Math.PI * 0.5);
  const driveShaft = markNamedPart(makeMesh('shield_drive_shaft', shaftGeo, matBrass));
  driveShaft.position.set(0, L.axleY, L.pedestalZ + 0.08 * S);
  animGroup.add(driveShaft);
  shaftGeo.dispose();

  // ---- Side Coolant / Umbilical Pipe Flanges (port_a / port_b) ----
  const flangeGeo = makeLatheProfile([
    [0, 0],
    [0.145 * S, 0],
    [0.145 * S, 0.036 * S],
    [0.105 * S, 0.036 * S],
    [0.105 * S, 0.16 * S],
    [0.062 * S, 0.16 * S],
    [0.062 * S, 0.12 * S],
    [0, 0.12 * S]
  ], 16);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const manifoldBlock = makeMesh(
      `shield_port_manifold_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.22 * S, 0.24 * S, 0.018 * S, 1, 2.6)),
      matFrame
    );
    manifoldBlock.position.set(sgn * (L.baseW * 0.42), L.baseH + 0.10 * S, L.pedestalZ);
    animGroup.add(manifoldBlock);

    const portMesh = makeMesh(`shield_pipe_flange_${tag}`, flangeGeo, matBrass);
    portMesh.rotation.z = -sgn * Math.PI * 0.5;
    portMesh.position.set(sgn * (L.baseW * 0.48), L.baseH + 0.11 * S, L.pedestalZ);
    animGroup.add(portMesh);
  }
  flangeGeo.dispose();

  // ---- Asymmetric Telemetry Console, Gauge & Beacon (Back-Side Focal Accent) ----
  const consoleBox = markNamedPart(makeMesh(
    'shield_telemetry_box',
    makeRecessedPanel(0.30 * S, 0.36 * S, 0.20 * S, 0.03 * S, 0.03 * S, 0.012 * S, { upAxis: '+z' }),
    matFrame
  ));
  consoleBox.position.set(L.pedestalW * 0.5 + 0.14 * S, L.baseH + 0.38 * S, L.pedestalZ + 0.02 * S);
  animGroup.add(consoleBox);

  const gaugeBezelGeo = new THREE.TorusGeometry(0.095 * S, 0.014 * S, 8, 18);
  const gaugeBezel = makeMesh('shield_gauge_bezel', gaugeBezelGeo, matBrass);
  gaugeBezel.position.set(L.pedestalW * 0.5 + 0.14 * S, L.baseH + 0.42 * S, L.pedestalZ + 0.115 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_hs_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141920';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF6B35';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.18);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.76, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('1850K', w * 0.5, h * 0.78, w * 0.55);
  }, {
    width: 256, height: 256, clipCircle: true,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15
  });
  mountSurfaceDecal('shield_thermal_gauge', consoleBox, matGaugeDecal, [0.165 * S, 0.165 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.032 * S], [0.048 * S, 0.052 * S], [0, 0.052 * S]], 12);
  const beaconBase = makeMesh('shield_beacon_base', beaconBaseGeo, matBrass);
  beaconBase.position.set(L.pedestalW * 0.5 + 0.14 * S, L.baseH + 0.555 * S, L.pedestalZ + 0.02 * S);
  const beaconDome = makeMesh('shield_status_beacon', new THREE.SphereGeometry(0.052 * S, 12, 8), matGlow, false);
  beaconDome.position.set(L.pedestalW * 0.5 + 0.14 * S, L.baseH + 0.62 * S, L.pedestalZ + 0.02 * S);
  animGroup.add(beaconBase, beaconDome);
  beaconBaseGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_hs_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(24, 24, 28, h - 48);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('TPS-09 ABLATIVE', 72, 66, w - 96);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('REENTRY HEAT SHIELD', 72, 102, w - 96);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('shield_deck_stencil', testDeck, matSpecDecal, [0.46 * S, 0.115 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- Hero Rotary Rocket Heat Shield Assembly (rotor_pivot around Z) ----
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.hubZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const zFrontAt = (r) => L.domeDepth * (1 - 0.88 * Math.pow(r / L.rDome, 2));
  const domePairs = [[0, -0.055 * S], [L.rDome, -0.055 * S]];
  const domeSteps = 8;
  for (let i = domeSteps; i >= 0; i--) {
    const r = (L.rDome * i) / domeSteps;
    domePairs.push([r, zFrontAt(r)]);
  }
  const domeGeo = makeLatheProfile(domePairs, 28);
  domeGeo.rotateX(Math.PI * 0.5);
  const ablativeDome = markNamedPart(makeMesh('shield_ablative_dome', domeGeo, matCeramic));
  rotorPivot.add(ablativeDome);
  domeGeo.dispose();

  const rimInner = L.rDome * 0.96;
  const rimOuter = L.rShield;
  const rimPairs = [
    [rimInner, -0.075 * S],
    [rimOuter, -0.065 * S],
    [rimOuter, 0.055 * S],
    [rimOuter * 0.965, 0.072 * S],
    [rimInner, 0.055 * S],
    [rimInner, -0.075 * S]
  ];
  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile(rimPairs, 28));
  rimGeo.rotateX(Math.PI * 0.5);
  const outerRim = markNamedPart(makeMesh('shield_outer_rim', rimGeo, matRotorMetal));
  rotorPivot.add(outerRim);
  rimGeo.dispose();

  const apexGeo = makeLatheProfile([
    [0, L.domeDepth * 0.72],
    [L.rApex, L.domeDepth * 0.78],
    [L.rApex * 0.88, L.domeDepth + 0.022 * S],
    [L.rApex * 0.42, L.domeDepth + 0.036 * S],
    [0, L.domeDepth + 0.040 * S]
  ], 18);
  apexGeo.rotateX(Math.PI * 0.5);
  const apexCap = markNamedPart(makeMesh('shield_apex_cap', apexGeo, matTileAlt));
  rotorPivot.add(apexCap);
  apexGeo.dispose();

  const apexRingGeo = new THREE.TorusGeometry(L.rApex * 0.98, 0.011 * S, 8, 20);
  const apexRing = makeMesh('shield_apex_sensor_ring', apexRingGeo, matGlow, false);
  apexRing.position.set(0, 0, zFrontAt(L.rApex) + 0.008 * S);
  rotorPivot.add(apexRing);
  apexRingGeo.dispose();

  // Staggered Ceramic TPS Tiles (Outer & Inner Concentric Rings)
  const outerTileR = L.rDome * 0.76;
  const outerArcW = (2 * Math.PI * outerTileR / L.tileSegments) * 0.84;
  const outerRadLen = L.rDome * 0.25;
  const tileThick = 0.036 * S;
  const outerTilt = Math.atan((1.76 * L.domeDepth * outerTileR) / (L.rDome * L.rDome));
  const outerTileGeo = bakeConvexEdgeHighlight(makeRoundedBox(outerRadLen, outerArcW, tileThick, 0.009 * S, 1, 2.5));

  const innerTileR = L.rDome * 0.46;
  const innerArcW = (2 * Math.PI * innerTileR / L.tileSegments) * 0.82;
  const innerRadLen = L.rDome * 0.24;
  const innerTilt = Math.atan((1.76 * L.domeDepth * innerTileR) / (L.rDome * L.rDome));
  const innerTileGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerRadLen, innerArcW, tileThick, 0.009 * S, 1, 2.5));

  for (let i = 0; i < L.tileSegments; i++) {
    const angOut = (i / L.tileSegments) * Math.PI * 2;
    const tileOut = makeMesh(
      `shield_tps_outer_${i + 1}`,
      outerTileGeo,
      i % 2 === 0 ? matTileAlt : matCeramic
    );
    tileOut.position.set(
      Math.cos(angOut) * outerTileR,
      Math.sin(angOut) * outerTileR,
      zFrontAt(outerTileR) + tileThick * 0.18
    );
    tileOut.rotation.order = 'ZYX';
    tileOut.rotation.set(0, outerTilt, angOut);
    rotorPivot.add(tileOut);

    const angIn = ((i + 0.5) / L.tileSegments) * Math.PI * 2;
    const tileIn = makeMesh(
      `shield_tps_inner_${i + 1}`,
      innerTileGeo,
      i % 2 === 0 ? matCeramic : matTileAlt
    );
    tileIn.position.set(
      Math.cos(angIn) * innerTileR,
      Math.sin(angIn) * innerTileR,
      zFrontAt(innerTileR) + tileThick * 0.18
    );
    tileIn.rotation.order = 'ZYX';
    tileIn.rotation.set(0, innerTilt, angIn);
    rotorPivot.add(tileIn);
  }
  outerTileGeo.dispose();
  innerTileGeo.dispose();

  // Outer Perimeter Titanium Compression Clamps
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.135 * S, 0.010 * S, 1, 2.6));
  for (let c = 0; c < 8; c++) {
    const ang = (c / 8) * Math.PI * 2 + Math.PI / 8;
    const clampMesh = makeMesh(`shield_rim_clamp_${c + 1}`, clampGeo, matRotorMetal);
    clampMesh.position.set(Math.cos(ang) * (L.rShield - 0.01 * S), Math.sin(ang) * (L.rShield - 0.01 * S), -0.008 * S);
    clampMesh.rotation.z = ang;
    rotorPivot.add(clampMesh);
  }
  clampGeo.dispose();

  // Structural Backshell: Rear Docking Collar & Radial Stiffening Ribs (-Z Detail)
  const collarGeo = makeLatheProfile([
    [0, -0.175 * S],
    [L.rCollar * 0.86, -0.175 * S],
    [L.rCollar, -0.145 * S],
    [L.rCollar, -0.04 * S],
    [0, -0.04 * S]
  ], 20);
  collarGeo.rotateX(Math.PI * 0.5);
  const rearCollar = markNamedPart(makeMesh('shield_rear_collar', collarGeo, matRotorMetal));
  rotorPivot.add(rearCollar);
  collarGeo.dispose();

  const ribCount = Math.min(L.tileSegments, 8);
  const ribLen = L.rDome * 0.66;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribLen, 0.042 * S, 0.068 * S, 0.008 * S, 1, 2.6));
  for (let r = 0; r < ribCount; r++) {
    const ang = (r / ribCount) * Math.PI * 2;
    const midR = L.rCollar * 0.78 + ribLen * 0.44;
    const rib = makeMesh(`shield_rear_rib_${r + 1}`, ribGeo, matRotorMetal);
    rib.position.set(Math.cos(ang) * midR, Math.sin(ang) * midR, -0.072 * S);
    rib.rotation.z = ang;
    rotorPivot.add(rib);
  }
  ribGeo.dispose();

  // ---- Optional Overhead Thermal Calibration Gantry (Structure Knob) ----
  if (L.hasThermalRig) {
    const gantryTopY = L.axleY + L.rShield + 0.18 * S;
    const mastH = gantryTopY - (L.baseH + L.pedestalH - 0.06 * S);
    const mastGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, mastH + 0.08 * S, 0.16 * S, 0.020 * S, 1, 2.55));
    const gantryMast = markNamedPart(makeMesh('shield_gantry_mast', mastGeo, matFrame));
    gantryMast.position.set(0, gantryTopY - mastH * 0.5, L.pedestalZ);
    animGroup.add(gantryMast);
    mastGeo.dispose();

    const boomLen = (L.hubZ + L.domeDepth + 0.14 * S) - L.pedestalZ;
    const boomGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, boomLen, 0.018 * S, 1, 2.55));
    const gantryBoom = markNamedPart(makeMesh('shield_gantry_boom', boomGeo, matFrame));
    gantryBoom.position.set(0, gantryTopY, L.pedestalZ + boomLen * 0.5 - 0.04 * S);
    animGroup.add(gantryBoom);
    boomGeo.dispose();

    makeStrutBetween(
      'shield_gantry_strut',
      [0, gantryTopY - 0.34 * S, L.pedestalZ + 0.04 * S],
      [0, gantryTopY - 0.03 * S, L.pedestalZ + 0.36 * S],
      [0.032 * S, 0.032 * S],
      matBrass,
      { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    );

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.09 * S, 0.16 * S, 0.016 * S, 1, 2.6));
    const lensGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const podX = sx * 0.14 * S;
      const podZ = L.hubZ + L.domeDepth + 0.04 * S;
      const pod = makeMesh(`shield_pyrometer_${tag}`, podGeo, matFrame);
      pod.position.set(podX, gantryTopY - 0.06 * S, podZ);
      pod.rotation.x = 0.52;
      animGroup.add(pod);

      const lens = makeMesh(`shield_pyro_lens_${tag}`, lensGeo, matGlow, false);
      lens.position.set(podX, gantryTopY - 0.105 * S, podZ - 0.045 * S);
      animGroup.add(lens);
    }
    podGeo.dispose();
    lensGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('port_a', animGroup, [-L.baseW * 0.48 - 0.16 * S, L.baseH + 0.11 * S, L.pedestalZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.baseW * 0.48 + 0.16 * S, L.baseH + 0.11 * S, L.pedestalZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('custom_capsule_dock', rotorPivot, [0, 0, -0.175 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status'],
    provides: 'pipe_port'
  });

  addAutoCollider([testDeck, pedestalCol], {
    name: 'col_cradle_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_shield_rotor',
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