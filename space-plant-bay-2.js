// Asset: space_plant_bay | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Orbital hydroponic plant bay with articulated bio-canopy, spinning aeration impeller, telemetry console, and nutrient tank.
export const meta = {
  id: 'space_plant_bay',
  name: 'Space Plant Bay',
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
  affordances: ['rotary_machinery', 'pipe_ports', 'openable_canopy', 'hydroponic_station'],
  sceneTags: ['space', 'scifi', 'hydroponics', 'plant', 'botanical', 'station', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Right-side flanged coolant and nutrient intake pipe port',
    port_b: 'Left-side flanged coolant and nutrient return pipe port',
    interior_socket: 'Center of hydroponic soil trough for extra specimens or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'deep_station', 'botanical_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasGrowGantry: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    canopyOpen: {
      type: 'number',
      group: 'state',
      default: 0.2,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Orbital White Bio-Bay',
      values: { colorway: 'orbital_white', accentColor: '', podCount: 4, hasGrowGantry: true, canopyOpen: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open-Top Unit',
      values: { colorway: 'deep_station', accentColor: '', podCount: 3, hasGrowGantry: false, canopyOpen: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Brass Conservatory',
      values: { colorway: 'botanical_brass', accentColor: '', podCount: 5, hasGrowGantry: true, canopyOpen: 0.6, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Night UV Cycle',
      values: { colorway: 'deep_station', accentColor: '#00E5FF', podCount: 5, hasGrowGantry: true, canopyOpen: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Harvest Bay',
      values: { colorway: 'botanical_brass', accentColor: '#FF9E2C', podCount: 3, hasGrowGantry: true, canopyOpen: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'orbital_nutrient_tank',
    'scifi_seed_incubator',
    'space_station_water_recycler',
    'botanical_harvest_drone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'deep_station', 'botanical_brass'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podCount = clampInt(options.podCount, 3, 5, 4);
  const hasGrowGantry = options.hasGrowGantry !== undefined ? Boolean(options.hasGrowGantry) : true;
  const canopyOpen = clamp(options.canopyOpen, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, podCount, hasGrowGantry, canopyOpen, nightMode, scale: S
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
    orbital_white:   { hull: '#DCE4EC', frame: '#3A4350', metal: '#B8C4D0', base: '#2B313B', leaf: '#42B368', pod: '#C9D3DC', glow: '#00E5FF', fluid: '#34E89E' },
    deep_station:    { hull: '#4A5566', frame: '#29303B', metal: '#98A8B8', base: '#1E232B', leaf: '#2FA87C', pod: '#586475', glow: '#FF3B6B', fluid: '#00D4FF' },
    botanical_brass: { hull: '#D8CFC0', frame: '#3D4842', metal: '#D4A24C', base: '#2D2A26', leaf: '#56A846', pod: '#B57B4C', glow: '#FF9E2C', fluid: '#76E05A' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = 1.48 * S;
  const baseH = 0.16 * S;
  const baseD = 1.02 * S;
  const troughW = 1.16 * S;
  const troughH = 0.42 * S;
  const troughD = 0.68 * S;
  const troughZ = 0.10 * S;
  const lidHingeY = baseH + troughH - 0.012 * S;
  const lidHingeZ = troughZ - troughD * 0.5 + 0.025 * S;
  const rearCoreW = 0.86 * S;
  const rearCoreH = 0.40 * S;
  const rearCoreD = 0.24 * S;
  const rearCoreZ = -0.37 * S;
  const rRotor = 0.115 * S;
  const rTank = 0.088 * S;
  const tankH = 0.42 * S;
  const portY = baseH + 0.18 * S;
  const portX = troughW * 0.5 + 0.18 * S;
  const gantryY = 1.24 * S;
  const gantryX = troughW * 0.5 + 0.075 * S;

  const L = strictLayout({
    S, podCount, hasGrowGantry,
    baseW, baseH, baseD,
    troughW, troughH, troughD, troughZ,
    lidHingeY, lidHingeZ,
    rearCoreW, rearCoreH, rearCoreD, rearCoreZ,
    rRotor, rTank, tankH,
    portY, portX, gantryY, gantryX
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matBase = makeMat('mat_bay_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
  const matSoil = makeMat('mat_bay_soil', 'stone_mineral', { color: '#3D2E24', roughness: 0.90, metalness: 0.02 });
  const matHull = makeMat('mat_bay_hull', 'primary_surface', { color: pal.hull, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines' });
  const matFrame = makeMat('mat_bay_frame', 'secondary_trim', { color: pal.frame, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82 });
  const matMetal = makeMat('mat_bay_metal', 'metal_hardware', { color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90 });
  const matRotor = makeMat('mat_bay_rotor', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y' });
  const matPod = makeMat('mat_bay_pod', 'secondary_trim', { color: pal.pod, roughness: 0.52, metalness: 0.06 });
  const matLeaf = makeMat('mat_bay_leaf', 'organic_skin', { color: pal.leaf, roughness: 0.48, metalness: 0.02 });
  const matGlass = makeMat('mat_bay_glass', 'glass_clear', {
    color: '#A8E4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false
  });
  const matFluid = makeMat('mat_bay_fluid', 'emissive_core', {
    color: pal.fluid, roughness: 0.14, metalness: 0.08,
    emissive: pal.fluid, emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: pal.fluid, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.fluid, nightEmissiveIntensity: 0.95
  });
  const matGlow = makeMat('mat_bay_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreen = makeCanvasDecal('mat_bay_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 46px monospace';
    ctx2d.fillText('BIO-BAY 04', 32, 78, w - 64);
    ctx2d.fillStyle = '#8CF5B8';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('O2: 98.4%', 32, 136, w - 64);
    ctx2d.fillText('H2O: OPTIMAL', 32, 184, w - 64);
    ctx2d.strokeStyle = '#34E89E';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(32, 265);
    ctx2d.lineTo(120, 240);
    ctx2d.lineTo(195, 275);
    ctx2d.lineTo(285, 220);
    ctx2d.lineTo(380, 248);
    ctx2d.lineTo(w - 36, 212);
    ctx2d.stroke();
  }, {
    width: 512, height: 320, transparent: false, roughness: 0.18, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matGauge = makeCanvasDecal('mat_bay_gauge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#151B24';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#34E89E';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.85, Math.PI * 1.95);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF5252';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.72, h * 0.28);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.45);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.12
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bay_base) matByName.mat_bay_base.color.set(p.base);
    if (matByName.mat_bay_hull) matByName.mat_bay_hull.color.set(p.hull);
    if (matByName.mat_bay_frame) matByName.mat_bay_frame.color.set(p.frame);
    if (matByName.mat_bay_metal) matByName.mat_bay_metal.color.set(p.metal);
    if (matByName.mat_bay_rotor) matByName.mat_bay_rotor.color.set(p.metal);
    if (matByName.mat_bay_pod) matByName.mat_bay_pod.color.set(p.pod);
    if (matByName.mat_bay_leaf) matByName.mat_bay_leaf.color.set(p.leaf);
    if (matByName.mat_bay_fluid) {
      matByName.mat_bay_fluid.color.set(p.fluid);
      setDayEmissive(matByName.mat_bay_fluid, p.fluid, 0.22);
      setNightEmissive(matByName.mat_bay_fluid, p.fluid, 0.95);
    }
    if (matByName.mat_bay_glow) {
      matByName.mat_bay_glow.color.set(g);
      setDayEmissive(matByName.mat_bay_glow, g, 0.28);
      setNightEmissive(matByName.mat_bay_glow, g, 1.55);
    }
    if (matByName.mat_bay_screen) {
      setDayEmissive(matByName.mat_bay_screen, g, 0.30);
      setNightEmissive(matByName.mat_bay_screen, g, 1.15);
    }
  });

  // Primary Massing: Floor plinth + hollow upward-opening hydroponic trough + soil bed
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, smooth));
  const plinth = markNamedPart(makeMesh('bay_base_plinth', plinthGeo, matBase));
  plinth.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const boltGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.056 * S, 0.010 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`bay_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.baseW * 0.44), L.baseH + 0.012 * S, sz * (L.baseD * 0.42));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const troughGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, 0.068 * S, L.troughH * 0.64, 0.020 * S, { upAxis: '+y' });
  const trough = markNamedPart(makeMesh('bay_hydro_trough', troughGeo, matHull));
  trough.position.set(0, L.baseH + L.troughH * 0.5 - 0.010 * S, L.troughZ);
  animGroup.add(trough);
  troughGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.troughW + 0.028 * S, 0.060 * S, L.troughD + 0.028 * S, 0.016 * S, 2, smooth));
  const trimBand = makeMesh('bay_trough_bumper', trimBandGeo, matFrame);
  trimBand.position.set(0, L.baseH + 0.095 * S, L.troughZ);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const soilGeo = makeRoundedBox(L.troughW - 0.16 * S, 0.095 * S, L.troughD - 0.16 * S, 0.016 * S, 1, 2.4);
  const soilBed = markNamedPart(makeMesh('bay_soil_bed', soilGeo, matSoil));
  soilBed.position.set(0, L.baseH + L.troughH * 0.45, L.troughZ);
  animGroup.add(soilBed);
  soilGeo.dispose();

  // Rear Circulation Core & Mandatory Spinning Impeller (rotor_pivot)
  const rearCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rearCoreW, L.rearCoreH, L.rearCoreD, 0.026 * S, 2, smooth));
  const rearCore = markNamedPart(makeMesh('bay_rear_core', rearCoreGeo, matFrame));
  rearCore.position.set(0, L.baseH + L.rearCoreH * 0.5 - 0.010 * S, L.rearCoreZ);
  animGroup.add(rearCore);
  rearCoreGeo.dispose();

  const finGeo = makeRoundedBox(0.58 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`bay_rear_fin_${i + 1}`, finGeo, matMetal);
    fin.position.set(0, L.baseH + 0.08 * S + i * 0.075 * S, L.rearCoreZ - L.rearCoreD * 0.5 - 0.015 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const shroudGeo = makeLatheProfile([
    [L.rRotor + 0.012 * S, 0],
    [L.rRotor + 0.036 * S, 0],
    [L.rRotor + 0.036 * S, 0.052 * S],
    [L.rRotor + 0.012 * S, 0.052 * S],
    [L.rRotor + 0.012 * S, 0]
  ], 18);
  const rotorShroud = makeMesh('bay_rotor_shroud', shroudGeo, matHull);
  rotorShroud.position.set(0, L.baseH + L.rearCoreH - 0.018 * S, L.rearCoreZ);
  animGroup.add(rotorShroud);
  shroudGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.baseH + L.rearCoreH + 0.012 * S, L.rearCoreZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const hubGeo = makeLatheProfile([
    [0, -0.022 * S], [0.038 * S, -0.022 * S], [0.042 * S, 0.014 * S], [0.024 * S, 0.032 * S], [0, 0.032 * S]
  ], 14);
  rotorPivot.add(markNamedPart(makeMesh('bay_rotor_hub', hubGeo, matRotor)));
  hubGeo.dispose();

  const bladeGeo = makeRoundedBox(L.rRotor * 0.78, 0.010 * S, 0.034 * S, 0.004 * S, 1, 2.4);
  for (let b = 0; b < 6; b++) {
    const ang = (b / 6) * Math.PI * 2;
    const blade = makeMesh(`bay_rotor_blade_${b + 1}`, bladeGeo, matRotor);
    blade.position.set(Math.cos(ang) * L.rRotor * 0.52, 0, Math.sin(ang) * L.rRotor * 0.52);
    blade.rotation.set(0.32, -ang, 0);
    rotorPivot.add(blade);
  }
  bladeGeo.dispose();

  // Status Beacon on Left-Rear Shoulder of Rear Core
  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.044 * S, 0.032 * S], [0.032 * S, 0.044 * S], [0, 0.044 * S]], 12);
  const beaconBase = makeMesh('bay_beacon_base', beaconBaseGeo, matMetal);
  beaconBase.position.set(L.rearCoreW * 0.36, L.baseH + L.rearCoreH - 0.016 * S, L.rearCoreZ);
  const beaconDome = makeMesh('bay_status_beacon', new THREE.SphereGeometry(0.034 * S, 10, 8), matGlow, false);
  beaconDome.position.set(L.rearCoreW * 0.36, L.baseH + L.rearCoreH + 0.032 * S, L.rearCoreZ);
  animGroup.add(beaconBase, beaconDome);
  beaconBaseGeo.dispose();

  // Standard Flanged Pipe Ports (port_a / port_b)
  const flangeGeo = makeLatheProfile([
    [0.052 * S, 0], [0.098 * S, 0], [0.098 * S, 0.030 * S],
    [0.072 * S, 0.030 * S], [0.072 * S, 0.16 * S], [0.052 * S, 0.16 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = makeMesh(`bay_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal);
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.troughW * 0.5 - 0.015 * S), L.portY, L.troughZ + 0.08 * S);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  // Hero Asymmetry Left (+X): Telemetry Console + Recessed Screen + Circular Pressure Gauge
  const consoleStandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.34 * S, 0.14 * S, 0.016 * S, 1, 2.5));
  const consoleStand = makeMesh('bay_console_stand', consoleStandGeo, matFrame);
  consoleStand.position.set(L.troughW * 0.5 + 0.06 * S, L.baseH + 0.16 * S, L.troughZ - 0.12 * S);
  animGroup.add(consoleStand);
  consoleStandGeo.dispose();

  const consoleHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.24 * S, 0.30 * S, 0.018 * S, 2, smooth));
  const consoleHead = markNamedPart(makeMesh('bay_telemetry_console', consoleHeadGeo, matHull));
  consoleHead.position.set(L.troughW * 0.5 + 0.09 * S, L.baseH + 0.42 * S, L.troughZ - 0.12 * S);
  consoleHead.rotation.set(0, 0.36, -0.22);
  animGroup.add(consoleHead);
  consoleHeadGeo.dispose();

  mountSurfaceDecal('bay_console_screen', consoleHead, matScreen, [0.22 * S, 0.14 * S], {
    face: '+x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const gaugeBezelGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0, 0.036 * S]], 16);
  const gaugeBezel = makeMesh('bay_pressure_gauge_bezel', gaugeBezelGeo, matMetal);
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(L.troughW * 0.32, L.baseH + 0.26 * S, L.troughZ + L.troughD * 0.5 - 0.008 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  mountSurfaceDecal('bay_pressure_gauge_dial', gaugeBezel, matGauge, [0.11 * S, 0.11 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Hero Asymmetry Right (-X): Pressurized Nutrient Tank + Glowing Fluid Core + Feed Conduit
  const tankX = -L.troughW * 0.5 - 0.095 * S;
  const tankZ = L.troughZ - 0.12 * S;
  const tankCapGeo = makeLatheProfile([[0, 0], [L.rTank + 0.014 * S, 0], [L.rTank + 0.014 * S, 0.044 * S], [L.rTank * 0.65, 0.062 * S], [0, 0.062 * S]], 16);
  const tankBot = makeMesh('bay_tank_cap_bot', tankCapGeo, matMetal);
  tankBot.position.set(tankX, L.baseH - 0.006 * S, tankZ);
  const tankTop = makeMesh('bay_tank_cap_top', tankCapGeo, matMetal);
  tankTop.position.set(tankX, L.baseH + L.tankH - 0.012 * S, tankZ);
  animGroup.add(tankBot, tankTop);
  tankCapGeo.dispose();

  const fluidGeo = makeLatheProfile([[0, 0], [L.rTank * 0.78, 0], [L.rTank * 0.78, L.tankH * 0.78], [0, L.tankH * 0.78]], 14);
  const tankFluid = markNamedPart(makeMesh('bay_tank_nutrient_fluid', fluidGeo, matFluid, false));
  tankFluid.position.set(tankX, L.baseH + 0.036 * S, tankZ);
  animGroup.add(tankFluid);
  fluidGeo.dispose();

  const tankGlassGeo = makeLatheProfile([[L.rTank * 0.94, 0], [L.rTank, 0], [L.rTank, L.tankH - 0.04 * S], [L.rTank * 0.94, L.tankH - 0.04 * S]], 16);
  const tankGlass = makeMesh('bay_tank_glass', tankGlassGeo, matGlass, false);
  tankGlass.position.set(tankX, L.baseH + 0.032 * S, tankZ);
  animGroup.add(tankGlass);
  tankGlassGeo.dispose();

  const feedPipeGeo = makeTaperedTube([
    [tankX, L.baseH + L.tankH + 0.040 * S, tankZ],
    [tankX, L.baseH + L.tankH + 0.095 * S, tankZ],
    [-L.troughW * 0.5 + 0.025 * S, L.baseH + L.tankH + 0.075 * S, tankZ],
    [-L.troughW * 0.5 + 0.025 * S, L.baseH + 0.34 * S, tankZ]
  ], 0.020 * S, 14, 8);
  animGroup.add(makeMesh('bay_nutrient_feed_pipe', feedPipeGeo, matMetal));
  feedPipeGeo.dispose();

  // Botanical Pods inside the Hydroponic Trough (Structure Knob: podCount 3..5)
  const podSpan = L.troughW - 0.34 * S;
  const potGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.074 * S, 0.092 * S], [0.064 * S, 0.102 * S], [0, 0.088 * S]
  ], 12);
  const leafGeo = makeCurvedPatch(0.068 * S, 0.14 * S, 0.012 * S, 0.16, 0.24, { segX: 4, segY: 5, oval: 0.85 });
  const budGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.8, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0, seed: 11 });

  for (let p = 0; p < podCount; p++) {
    const frac = podCount > 1 ? (p / (podCount - 1)) - 0.5 : 0;
    const px = frac * podSpan;
    const pz = L.troughZ + ((p % 2 === 0 ? 1 : -1) * 0.055 * S);
    const py = L.baseH + L.troughH * 0.49;

    const pot = makeMesh(`bay_plant_pot_${p + 1}`, potGeo, matPod);
    pot.position.set(px, py, pz);
    animGroup.add(pot);

    for (let l = 0; l < 4; l++) {
      const a = (l / 4) * Math.PI * 2 + p * 0.45 + (rand() - 0.5) * 0.18;
      const leaf = makeMesh(`bay_plant_${p + 1}_leaf_${l + 1}`, leafGeo, matLeaf);
      leaf.position.set(px + Math.cos(a) * 0.036 * S, py + 0.125 * S, pz + Math.sin(a) * 0.036 * S);
      leaf.rotation.set(0.46 + (rand() - 0.5) * 0.08, -a + Math.PI * 0.5, 0);
      animGroup.add(leaf);
    }

    const bud = makeMesh(`bay_plant_${p + 1}_bud`, budGeo, matGlow, false);
    bud.position.set(px, py + 0.165 * S, pz);
    animGroup.add(bud);
  }
  potGeo.dispose();
  leafGeo.dispose();
  budGeo.dispose();

  // Hinged Bio-Canopy (lid_pivot at rear trough rim, sweep-clear of rear core & gantry)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-54, 0] },
    defaultOpenRatio: canopyOpen
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-canopyOpen * 0.90, 0, 0] });

  const hingeKnuckleGeo = makeLatheProfile([[0, -0.045 * S], [0.026 * S, -0.045 * S], [0.026 * S, 0.045 * S], [0, 0.045 * S]], 10);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`bay_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(sx * (L.troughW * 0.34), 0, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const canopyW = L.troughW - 0.04 * S;
  const canopyD = L.troughD - 0.05 * S;
  const canopyH = 0.17 * S;
  const sideRailPts = [
    [0, 0],
    [canopyD, 0],
    [canopyD, canopyH * 0.42],
    [canopyD * 0.72, canopyH],
    [0, canopyH]
  ];
  const sideRailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideRailPts, 0.036 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`bay_canopy_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matFrame);
    rail.position.set(sx * (canopyW * 0.5 - 0.018 * S), 0, 0);
    lidOffset.add(rail);
  }
  sideRailGeo.dispose();

  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(canopyW, 0.036 * S, 0.038 * S, 0.010 * S, 1, 2.5));
  const frontLip = makeMesh('bay_canopy_front_lip', frontLipGeo, matFrame);
  frontLip.position.set(0, 0.018 * S, canopyD - 0.016 * S);
  lidOffset.add(frontLip);
  frontLipGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.026 * S, 0.044 * S, 0.008 * S, 1, 2.5));
  const handle = markNamedPart(makeMesh('bay_canopy_handle', handleGeo, matMetal));
  handle.position.set(0, 0.024 * S, canopyD + 0.020 * S);
  lidOffset.add(handle);
  handleGeo.dispose();

  const topGlassGeo = makeRoundedBox(canopyW - 0.068 * S, 0.016 * S, canopyD * 0.72, 0.006 * S, 1, 2.4);
  const topGlass = markNamedPart(makeMesh('bay_canopy_top_glass', topGlassGeo, matGlass, false));
  topGlass.position.set(0, canopyH - 0.012 * S, canopyD * 0.36);
  lidOffset.add(topGlass);
  topGlassGeo.dispose();

  const slopeDx = canopyD * 0.28;
  const slopeDy = canopyH * 0.58;
  const slopeLen = Math.hypot(slopeDx, slopeDy);
  const slopeAng = Math.atan2(slopeDy, slopeDx);
  const frontGlassGeo = makeRoundedBox(canopyW - 0.068 * S, 0.016 * S, slopeLen, 0.006 * S, 1, 2.4);
  const frontGlass = makeMesh('bay_canopy_front_glass', frontGlassGeo, matGlass, false);
  frontGlass.position.set(0, canopyH * 0.71, canopyD * 0.86);
  frontGlass.rotation.x = slopeAng;
  lidOffset.add(frontGlass);
  frontGlassGeo.dispose();

  // Optional Overhead UV Grow-Light Gantry (Structure Knob: hasGrowGantry)
  if (hasGrowGantry) {
    const pillarH = L.gantryY - L.baseH;
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, pillarH, 0.088 * S, 0.014 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const pillar = makeMesh(`bay_gantry_pillar_${sx > 0 ? 'l' : 'r'}`, pillarGeo, matFrame);
      pillar.position.set(sx * L.gantryX, L.baseH + pillarH * 0.5 - 0.012 * S, L.troughZ + 0.04 * S);
      animGroup.add(pillar);
    }
    pillarGeo.dispose();

    const hoodW = L.gantryX * 2 + 0.09 * S;
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(hoodW, 0.072 * S, 0.20 * S, 0.018 * S, 2, smooth));
    const hood = markNamedPart(makeMesh('bay_grow_light_hood', hoodGeo, matHull));
    hood.position.set(0, L.gantryY, L.troughZ + 0.04 * S);
    animGroup.add(hood);
    hoodGeo.dispose();

    const ledGeo = makeRoundedBox(L.troughW * 0.84, 0.022 * S, 0.082 * S, 0.006 * S, 1, 2.4);
    const ledBar = markNamedPart(makeMesh('bay_uv_led_bar', ledGeo, matGlow, false));
    ledBar.position.set(0, L.gantryY - 0.042 * S, L.troughZ + 0.04 * S);
    animGroup.add(ledBar);
    ledGeo.dispose();

    const nozzleGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.014 * S, -0.046 * S], [0, -0.046 * S]], 10);
    for (const sx of [-1, 1]) {
      const nozzle = makeMesh(`bay_mist_nozzle_${sx > 0 ? 'l' : 'r'}`, nozzleGeo, matMetal);
      nozzle.position.set(sx * (L.troughW * 0.34), L.gantryY - 0.032 * S, L.troughZ + 0.04 * S);
      animGroup.add(nozzle);
    }
    nozzleGeo.dispose();
  }

  // Standard Machinery Sockets & Analytical Collider
  addSocket('port_a', animGroup, [-L.portX, L.portY, L.troughZ + 0.08 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.portX, L.portY, L.troughZ + 0.08 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('interior_socket', animGroup, [0, L.baseH + L.troughH * 0.58, L.troughZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_space_plant_bay',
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