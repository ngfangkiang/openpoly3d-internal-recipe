// Asset: sonar_buoy_tethered | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Seabed sinker anchor, armored tether, hydrophone array, floating hull, lattice mast, spinning radar/beacon

export const meta = {
  id: 'sonar_buoy_tethered',
  name: 'Tethered Sonar Buoy',
  pack: 'military_tactics',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'sonar_sensor', 'night_beacon'],
  sceneTags: ['sonar', 'buoy', 'tethered', 'naval', 'maritime', 'radar', 'hydrophone', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Port-side waterproof umbilical and hydrophone cable connector',
    port_b: 'Starboard-side telemetry diagnostics and auxiliary tether port',
    beacon_fx: 'Top navigation strobe emitter anchor on rotating scanner crown'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coast_guard_orange',
      options: ['coast_guard_orange', 'naval_slate', 'arctic_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    buoyRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.42,
      max: 0.64,
      step: 0.02
    },
    hasSolarPanels: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHydrophoneArray: {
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
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Coast Guard Sonar Buoy',
      values: { colorway: 'coast_guard_orange', accentColor: '', buoyRadius: 0.52, hasSolarPanels: true, hasHydrophoneArray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Marker Buoy',
      values: { colorway: 'naval_slate', accentColor: '', buoyRadius: 0.42, hasSolarPanels: false, hasHydrophoneArray: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Deep-Sea Array',
      values: { colorway: 'arctic_yellow', accentColor: '', buoyRadius: 0.64, hasSolarPanels: true, hasHydrophoneArray: true, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Night Active Sonar Beacon',
      values: { colorway: 'naval_slate', accentColor: '#00E5FF', buoyRadius: 0.54, hasSolarPanels: true, hasHydrophoneArray: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare-Mast Hydrophone Buoy',
      values: { colorway: 'arctic_yellow', accentColor: '#FF9E2C', buoyRadius: 0.58, hasSolarPanels: false, hasHydrophoneArray: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'autonomous_underwater_drone',
    'harbor_radar_tower',
    'naval_anchor_winch',
    'coastal_weather_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coast_guard_orange', 'naval_slate', 'arctic_yellow'], 'coast_guard_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const buoyRadius = clamp(options.buoyRadius, 0.42, 0.64, 0.52);
  const hasSolarPanels = options.hasSolarPanels !== undefined ? Boolean(options.hasSolarPanels) : true;
  const hasHydrophoneArray = options.hasHydrophoneArray !== undefined ? Boolean(options.hasHydrophoneArray) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, buoyRadius, hasSolarPanels, hasHydrophoneArray, nightMode, scale: S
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
    coast_guard_orange: { hull: '#E05324', trim: '#2E3642', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#22262E', solar: '#1B3B6F', glow: '#FF9E2C', sonar: '#00E5FF' },
    naval_slate:        { hull: '#4B5B6E', trim: '#262D38', metal: '#9AA8B8', brass: '#C49A45', rubber: '#1D2128', solar: '#1A345C', glow: '#00E5FF', sonar: '#3FB950' },
    arctic_yellow:      { hull: '#E5B22C', trim: '#323A46', metal: '#C6D0DC', brass: '#D89B38', rubber: '#242830', solar: '#1C3F72', glow: '#FF3B6B', sonar: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.coast_guard_orange;
  const glowHex = resolveHex(accentColor, pal.glow);
  const sonarHex = resolveHex(accentColor, pal.sonar);

  const rAnchor = 0.28 * S;
  const anchorH = 0.16 * S;
  const tetherLen = 0.44 * S;
  const hydroBotY = anchorH + tetherLen;
  const hydroH = 0.26 * S;
  const rHydro = 0.16 * S;
  const hullBotY = hydroBotY + hydroH - 0.02 * S;
  const hullH = 0.56 * S;
  const deckY = hullBotY + hullH;
  const rHull = buoyRadius * S;
  const rDeck = rHull * 0.74;
  const rFender = rHull + 0.045 * S;
  const fenderY = hullBotY + hullH * 0.54;
  const mastH = 0.86 * S;
  const platformY = deckY + mastH;
  const rPlatform = rDeck * 0.56;
  const rotorY = platformY + 0.12 * S;
  const rRotor = rPlatform * 1.18;

  const L = strictLayout({
    S,
    rAnchor, anchorH, tetherLen,
    hydroBotY, hydroH, rHydro,
    hullBotY, hullH, deckY, rHull, rDeck, rFender, fenderY,
    mastH, platformY, rPlatform, rotorY, rRotor,
    hasSolarPanels, hasHydrophoneArray
  });

  const matHull = makeMat('mat_buoy_hull', 'primary_surface', {
    color: pal.hull,
    roughness: 0.44,
    metalness: 0.10,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_buoy_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.36,
    metalness: 0.50,
    hdrMetalness: 0.84,
    microKind: 'metal'
  });
  const matMetal = makeMat('mat_buoy_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matRotorMetal = makeMat('mat_buoy_rotor_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92,
    aoAxis: 'radial_y'
  });
  const matBrass = makeMat('mat_buoy_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    aoAxis: 'radial_y'
  });
  const matRubber = makeMat('mat_buoy_rubber', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matSolar = makeMat('mat_buoy_solar', 'glass_clear', {
    color: pal.solar,
    roughness: 0.16,
    metalness: 0.38,
    hdrMetalness: 0.65
  });
  const matGlass = makeMat('mat_buoy_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    aoAxis: 'radial_y'
  });
  const matBeacon = makeMat('mat_buoy_beacon', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true,
    aoAxis: 'radial_y'
  });
  const matSonarGlow = makeMat('mat_buoy_sonar_glow', 'emissive_core', {
    color: sonarHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: sonarHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: sonarHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: sonarHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true,
    aoAxis: 'radial_y'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coast_guard_orange;
    const gHex = rHex(applied.accentColor, p.glow);
    const sHex = rHex(applied.accentColor, p.sonar);
    if (matByName.mat_buoy_hull) matByName.mat_buoy_hull.color.set(p.hull);
    if (matByName.mat_buoy_trim) matByName.mat_buoy_trim.color.set(p.trim);
    if (matByName.mat_buoy_metal) matByName.mat_buoy_metal.color.set(p.metal);
    if (matByName.mat_buoy_rotor_metal) matByName.mat_buoy_rotor_metal.color.set(p.metal);
    if (matByName.mat_buoy_brass) matByName.mat_buoy_brass.color.set(p.brass);
    if (matByName.mat_buoy_rubber) matByName.mat_buoy_rubber.color.set(p.rubber);
    if (matByName.mat_buoy_solar) matByName.mat_buoy_solar.color.set(p.solar);
    if (matByName.mat_buoy_beacon) {
      matByName.mat_buoy_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_buoy_beacon, gHex, 0.35);
      setNightEmissive(matByName.mat_buoy_beacon, gHex, 1.65);
    }
    if (matByName.mat_buoy_sonar_glow) {
      matByName.mat_buoy_sonar_glow.color.set(sHex);
      setDayEmissive(matByName.mat_buoy_sonar_glow, sHex, 0.28);
      setNightEmissive(matByName.mat_buoy_sonar_glow, sHex, 1.45);
    }
  });

  // 1. Seabed Sinker Anchor Block & Fluke Feet (y = 0)
  const anchorGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rAnchor, 0],
    [L.rAnchor * 0.96, L.anchorH * 0.42],
    [L.rAnchor * 0.78, L.anchorH * 0.88],
    [L.rAnchor * 0.56, L.anchorH],
    [0, L.anchorH]
  ], 8));
  const anchorBlock = markNamedPart(makeMesh('buoy_anchor_block', anchorGeo, matRubber));
  animGroup.add(anchorBlock);
  anchorGeo.dispose();

  const flukeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.08 * S, 0.14 * S, 0.014 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const fluke = makeMesh(`buoy_anchor_fluke_${i + 1}`, flukeGeo, matTrim);
    fluke.position.set(Math.cos(ang) * L.rAnchor * 0.86, 0.042 * S, Math.sin(ang) * L.rAnchor * 0.86);
    fluke.rotation.y = -ang;
    animGroup.add(fluke);
  }
  flukeGeo.dispose();

  const padeyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.07 * S, 0.05 * S, 0.012 * S, 1, 2.6));
  const padeye = makeMesh('buoy_anchor_padeye', padeyeGeo, matMetal);
  padeye.position.set(0, L.anchorH + 0.02 * S, 0);
  animGroup.add(padeye);
  padeyeGeo.dispose();

  // 2. Tensioned Armored Tether Umbilical & Shackle Collars
  const tetherPts = [
    [0, L.anchorH + 0.01 * S, 0],
    [0.018 * S, L.anchorH + L.tetherLen * 0.32, 0.014 * S],
    [-0.016 * S, L.anchorH + L.tetherLen * 0.68, -0.012 * S],
    [0, L.hydroBotY + 0.03 * S, 0]
  ];
  const tetherGeo = makeTaperedTube(tetherPts, 0.024 * S, 16, 10, { profile: 'round', capEnds: true });
  const tetherMesh = markNamedPart(makeMesh('buoy_tether_cable', tetherGeo, matTrim));
  animGroup.add(tetherMesh);
  tetherGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.028 * S], [0.044 * S, -0.028 * S], [0.050 * S, 0], [0.044 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  for (const [ci, cy] of [[1, L.anchorH + 0.08 * S], [2, L.anchorH + L.tetherLen * 0.50], [3, L.hydroBotY - 0.04 * S]]) {
    const col = makeMesh(`buoy_tether_collar_${ci}`, collarGeo, matBrass);
    col.position.set(0, cy, 0);
    animGroup.add(col);
  }
  collarGeo.dispose();

  // 3. Submerged Hydrophone Transducer Pod & Rotating Sonar Ring
  const hydroGeo = makeLatheProfile([
    [0, 0],
    [L.rHydro * 0.52, 0.02 * S],
    [L.rHydro * 0.95, L.hydroH * 0.35],
    [L.rHydro, L.hydroH * 0.72],
    [L.rHydro * 0.84, L.hydroH],
    [0, L.hydroH]
  ], 16);
  const hydroPod = markNamedPart(makeMesh('buoy_hydrophone_pod', hydroGeo, matTrim));
  hydroPod.position.set(0, L.hydroBotY, 0);
  animGroup.add(hydroPod);
  hydroGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
    const pA = [Math.cos(ang) * L.rHydro * 0.72, L.hydroBotY + 0.03 * S, Math.sin(ang) * L.rHydro * 0.72];
    const pB = [Math.cos(ang) * L.rHull * 0.42, L.hullBotY + 0.05 * S, Math.sin(ang) * L.rHull * 0.42];
    makeStrutBetween(`buoy_keel_strut_${i + 1}`, pA, pB, 0.018 * S, matMetal, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
  }

  const sonarRingPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.hydroBotY + L.hydroH * 0.52, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const pingRingGeo = new THREE.TorusGeometry(L.rHydro + 0.012 * S, 0.016 * S, 8, 20);
  pingRingGeo.rotateX(Math.PI * 0.5);
  sonarRingPivot.add(markNamedPart(makeMesh('buoy_sonar_ping_ring', pingRingGeo, matSonarGlow, false)));
  pingRingGeo.dispose();

  if (L.hasHydrophoneArray) {
    const finPts = [
      [0, -0.055 * S], [0.13 * S, -0.04 * S], [0.15 * S, 0.01 * S], [0.10 * S, 0.055 * S], [0, 0.05 * S]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3;
      const fin = makeMesh(`buoy_hydrophone_fin_${i + 1}`, finGeo, matBrass);
      fin.position.set(Math.cos(ang) * (L.rHydro - 0.01 * S), 0, Math.sin(ang) * (L.rHydro - 0.01 * S));
      fin.rotation.y = -ang;
      sonarRingPivot.add(fin);
    }
    finGeo.dispose();

    const shroudGeo = new THREE.TorusGeometry(L.rHydro + 0.145 * S, 0.016 * S, 8, 24);
    shroudGeo.rotateX(Math.PI * 0.5);
    sonarRingPivot.add(makeMesh('buoy_hydrophone_shroud', shroudGeo, matRotorMetal));
    shroudGeo.dispose();
  }

  // 4. Primary Buoy Float Hull & Vulcanized Rubber Bumper Fender
  const hullGeo = makeLatheProfile([
    [0, 0],
    [L.rHull * 0.46, 0.02 * S],
    [L.rHull * 0.88, L.hullH * 0.24],
    [L.rHull, L.hullH * 0.50],
    [L.rHull * 0.96, L.hullH * 0.68],
    [L.rDeck, L.hullH * 0.92],
    [L.rDeck * 0.92, L.hullH],
    [0, L.hullH]
  ], 24);
  const hullMesh = markNamedPart(makeMesh('buoy_float_hull', hullGeo, matHull));
  hullMesh.position.set(0, L.hullBotY, 0);
  animGroup.add(hullMesh);
  hullGeo.dispose();

  const fenderGeo = new THREE.TorusGeometry(L.rFender - 0.024 * S, 0.054 * S, 10, 28);
  fenderGeo.rotateX(Math.PI * 0.5);
  const fenderMesh = markNamedPart(makeMesh('buoy_rubber_fender', fenderGeo, matRubber));
  fenderMesh.position.set(0, L.fenderY, 0);
  animGroup.add(fenderMesh);
  fenderGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.125 * S, 0.08 * S, 0.010 * S, 1, 2.6));
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI * 2) / 6 + Math.PI / 6;
    const clampMesh = makeMesh(`buoy_fender_clamp_${i + 1}`, clampGeo, matMetal);
    clampMesh.position.set(Math.cos(ang) * (L.rFender - 0.01 * S), L.fenderY, Math.sin(ang) * (L.rFender - 0.01 * S));
    clampMesh.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  // Port & Starboard Waterproof Umbilical Bulkhead Flanges
  const portFlangeGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.025 * S], [0.048 * S, 0.025 * S], [0.048 * S, 0.075 * S], [0, 0.075 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const flange = makeMesh(`buoy_umbilical_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matTrim);
    flange.rotation.z = -sgn * Math.PI * 0.5;
    flange.position.set(sgn * (L.rDeck * 0.94), L.deckY - 0.09 * S, 0);
    animGroup.add(flange);
  }
  portFlangeGeo.dispose();

  // 5. Front Recessed Telemetry Console, Decals & Rear Service Hatch (Front + Back 3/4 Polish)
  const consoleGeo = makeRecessedPanel(0.24 * S, 0.18 * S, 0.09 * S, 0.024 * S, 0.032 * S, 0.012 * S, { upAxis: '+z' });
  const consoleMesh = markNamedPart(makeMesh('buoy_telemetry_console', consoleGeo, matTrim));
  consoleMesh.position.set(0, L.deckY + 0.075 * S, L.rDeck * 0.62);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_buoy_sonar_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1926';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E5B78';
    ctx2d.lineWidth = 4;
    for (let r = 1; r <= 3; r++) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.36, h * 0.52, r * (h * 0.13), 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.36, h * 0.52);
    ctx2d.lineTo(w * 0.56, h * 0.24);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.48, h * 0.34, 9, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#E6F7FF';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('SB-04', w * 0.64, h * 0.36, w * 0.30);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('ACTIVE', w * 0.64, h * 0.58, w * 0.30);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillText('420m', w * 0.64, h * 0.78, w * 0.30);
  }, {
    width: 384, height: 256, transparent: false, roughness: 0.18, metalness: 0.08,
    dayEmissive: sonarHex, dayEmissiveIntensity: 0.32,
    nightEmissive: sonarHex, nightEmissiveIntensity: 1.15
  });
  mountSurfaceDecal('buoy_sonar_display', consoleMesh, matScreenDecal, [0.185 * S, 0.125 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.026 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  const matHullStencil = makeCanvasDecal('mat_buoy_hull_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(10, 12, w - 20, h - 24);
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(16, 18, w - 32, h - 36);
    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SONAR-04', w * 0.5, h * 0.52, w - 64);
  }, { width: 384, height: 128, roughness: 0.45, metalness: 0.06 });
  mountSurfaceDecal('buoy_front_stencil', hullMesh, matHullStencil, [0.28 * S, 0.095 * S], {
    face: '+z', offsetUV: [0, 0.13 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
  });

  const rearHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.15 * S, 0.075 * S, 0.014 * S, 1, 2.6));
  const rearHatch = markNamedPart(makeMesh('buoy_rear_battery_hatch', rearHatchGeo, matTrim));
  rearHatch.position.set(0, L.deckY + 0.065 * S, -L.rDeck * 0.62);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const dialHousingGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.032 * S], [0, 0.032 * S]], 16);
  dialHousingGeo.rotateX(Math.PI * 0.5);
  const dialHousing = makeMesh('buoy_depth_gauge_case', dialHousingGeo, matBrass);
  dialHousing.position.set(0, L.deckY + 0.068 * S, -L.rDeck * 0.62 - 0.042 * S);
  animGroup.add(dialHousing);
  dialHousingGeo.dispose();

  const matDepthDial = makeCanvasDecal('mat_buoy_depth_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#22262E';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#E05324';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.28); ctx2d.stroke();
    ctx2d.fillStyle = '#22262E';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.56);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });
  mountSurfaceDecal('buoy_depth_gauge_dial', dialHousing, matDepthDial, [0.098 * S, 0.098 * S], {
    face: '-z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 6. Hero Asymmetric Side Accents (Strictly Outside Top Rotor Sweep Cylinder)
  const sideBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.13 * S, 0.12 * S, 0.012 * S, 1, 2.5));
  const sideBox = markNamedPart(makeMesh('buoy_comms_junction_box', sideBoxGeo, matTrim));
  sideBox.position.set(L.rDeck * 0.72, L.deckY + 0.055 * S, -0.06 * S);
  animGroup.add(sideBox);
  sideBoxGeo.dispose();

  makeStrutBetween(
    'buoy_whip_antenna',
    [L.rDeck * 0.76, L.deckY + 0.10 * S, -0.06 * S],
    [L.rDeck * 0.96, L.platformY - 0.08 * S, -0.10 * S],
    [0.014 * S, 0.006 * S],
    matMetal,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );

  const canisterGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.03 * S], [0.048 * S, 0.16 * S], [0.034 * S, 0.19 * S], [0, 0.19 * S]], 12);
  const canister = makeMesh('buoy_ballast_canister', canisterGeo, matBrass);
  canister.position.set(-L.rDeck * 0.74, L.deckY - 0.01 * S, -0.05 * S);
  animGroup.add(canister);
  canisterGeo.dispose();

  // 7. Tapered 4-Legged Lattice Mast Tower & Optional Solar Panel Wings
  const rMastBase = L.rDeck * 0.56;
  const rMastTop = L.rPlatform * 0.76;
  const footPadGeo = makeRoundedBox(0.08 * S, 0.035 * S, 0.08 * S, 0.008 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const bx = Math.cos(ang) * rMastBase;
    const bz = Math.sin(ang) * rMastBase;
    const tx = Math.cos(ang) * rMastTop;
    const tz = Math.sin(ang) * rMastTop;
    const pad = makeMesh(`buoy_mast_foot_${i + 1}`, footPadGeo, matMetal);
    pad.position.set(bx, L.deckY + 0.01 * S, bz);
    animGroup.add(pad);

    makeStrutBetween(`buoy_mast_leg_${i + 1}`, [bx, L.deckY + 0.01 * S, bz], [tx, L.platformY, tz], 0.022 * S, matMetal, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });
  }
  footPadGeo.dispose();

  const midRingY1 = L.deckY + L.mastH * 0.38;
  const midRingY2 = L.deckY + L.mastH * 0.72;
  const rRing1 = rMastBase + (rMastTop - rMastBase) * 0.38;
  const rRing2 = rMastBase + (rMastTop - rMastBase) * 0.72;
  for (const [ri, ry, rr] of [[1, midRingY1, rRing1], [2, midRingY2, rRing2]]) {
    const ringGeo = new THREE.TorusGeometry(rr, 0.016 * S, 8, 16);
    ringGeo.rotateX(Math.PI * 0.5);
    const ringMesh = makeMesh(`buoy_mast_ring_${ri}`, ringGeo, matTrim);
    ringMesh.position.set(0, ry, 0);
    animGroup.add(ringMesh);
    ringGeo.dispose();
  }

  // Central Armored Conduit Column inside Lattice
  makeStrutBetween('buoy_central_conduit', [0, L.deckY - 0.02 * S, 0], [0, L.platformY + 0.02 * S, 0], 0.044 * S, matTrim, { embed: 0.02 * S, radialSeg: 10, parent: animGroup });

  if (L.hasSolarPanels) {
    const panelFrameGeo = makeRecessedPanel(0.24 * S, 0.32 * S, 0.032 * S, 0.018 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' });
    const panelCellGeo = makeRoundedBox(0.195 * S, 0.275 * S, 0.012 * S, 0.004 * S, 1, 2.5);
    const solarY = L.deckY + L.mastH * 0.52;
    const rSolarRing = rRing1 + 0.13 * S;
    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3 + Math.PI * 0.5;
      const sx = Math.cos(ang) * rSolarRing;
      const sz = Math.sin(ang) * rSolarRing;
      const panelGroup = new THREE.Group();
      panelGroup.name = `buoy_solar_wing_${i + 1}`;
      panelGroup.position.set(sx, solarY, sz);
      panelGroup.rotation.y = -ang + Math.PI * 0.5;
      panelGroup.rotation.x = -0.34;
      const frame = makeMesh(`buoy_solar_frame_${i + 1}`, panelFrameGeo, matMetal);
      const cell = makeMesh(`buoy_solar_cell_${i + 1}`, panelCellGeo, matSolar);
      cell.position.set(0, 0, 0.008 * S);
      panelGroup.add(frame, cell);
      animGroup.add(panelGroup);

      makeStrutBetween(
        `buoy_solar_arm_${i + 1}`,
        [Math.cos(ang) * 0.03 * S, solarY - 0.02 * S, Math.sin(ang) * 0.03 * S],
        [sx, solarY, sz],
        0.016 * S,
        matTrim,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }
    panelFrameGeo.dispose();
    panelCellGeo.dispose();
  }

  // 8. Upper Instrument Platform & Concentric Rotating Radar/Sonar Scanner + Strobe Beacon
  const platGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.04 * S],
    [L.rPlatform * 0.92, -0.04 * S],
    [L.rPlatform, 0],
    [L.rPlatform, 0.045 * S],
    [L.rPlatform * 0.86, 0.065 * S],
    [0, 0.065 * S]
  ], 12));
  const upperPlatform = markNamedPart(makeMesh('buoy_upper_platform', platGeo, matHull));
  upperPlatform.position.set(0, L.platformY, 0);
  animGroup.add(upperPlatform);
  platGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rotorHubGeo = makeLatheProfile([
    [0, -0.065 * S],
    [0.088 * S, -0.065 * S],
    [0.095 * S, 0.04 * S],
    [0.072 * S, 0.085 * S],
    [0, 0.085 * S]
  ], 14);
  rotorPivot.add(markNamedPart(makeMesh('buoy_rotor_hub', rotorHubGeo, matRotorMetal)));
  rotorHubGeo.dispose();

  const scannerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRotor * 2.0, 0.072 * S, 0.095 * S, 0.016 * S, 2, 2.4));
  const scannerBar = markNamedPart(makeMesh('buoy_radar_scanner_bar', scannerBarGeo, matRotorMetal));
  scannerBar.position.set(0, 0.01 * S, 0);
  rotorPivot.add(scannerBar);
  scannerBarGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.088 * S, 0.112 * S, 0.014 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const endCap = makeMesh(`buoy_scanner_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    endCap.position.set(sgn * (L.rRotor - 0.018 * S), 0.01 * S, 0);
    rotorPivot.add(endCap);
  }
  capGeo.dispose();

  // Concentric Navigation Strobe Beacon atop Rotor Hub
  const beaconPedestalGeo = makeLatheProfile([[0, 0.08 * S], [0.062 * S, 0.08 * S], [0.054 * S, 0.125 * S], [0, 0.125 * S]], 12);
  rotorPivot.add(makeMesh('buoy_beacon_pedestal', beaconPedestalGeo, matBrass));
  beaconPedestalGeo.dispose();

  const beaconCore = markNamedPart(makeMesh('buoy_beacon_core', new THREE.SphereGeometry(0.044 * S, 12, 10), matBeacon, false));
  beaconCore.position.set(0, 0.168 * S, 0);
  rotorPivot.add(beaconCore);

  const beaconLensGeo = makeLatheProfile([
    [0, 0.12 * S],
    [0.064 * S, 0.12 * S],
    [0.068 * S, 0.175 * S],
    [0.052 * S, 0.222 * S],
    [0, 0.236 * S]
  ], 14);
  const beaconLens = makeMesh('buoy_beacon_lens', beaconLensGeo, matGlass, false);
  rotorPivot.add(beaconLens);
  beaconLensGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-(L.rDeck * 0.94 + 0.075 * S), L.deckY - 0.09 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.rDeck * 0.94 + 0.075 * S, L.deckY - 0.09 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('beacon_fx', rotorPivot, [0, 0.24 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([anchorBlock, tetherMesh, hydroPod], {
    name: 'col_buoy_anchor_tether',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([hullMesh, fenderMesh, upperPlatform, rotorPivot], {
    name: 'col_buoy_hull_mast',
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