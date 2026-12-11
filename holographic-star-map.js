// Asset: holographic_star_map | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Sci-fi bridge astrogation holo-table with counter-rotating holographic star map, orbiting worlds, jump-lanes, and telemetry console.

export const meta = {
  id: 'holographic_star_map',
  name: 'Holographic Star Map',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'hologram_projector', 'customizable_colorway'],
  sceneTags: ['scifi', 'space', 'hologram', 'star_map', 'orrery', 'console', 'bridge', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left armored power conduit flange for ship deck cabling',
    port_b: 'Right armored power conduit flange for ship deck cabling',
    vfx_origin: 'Center of the holographic star map projection field'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'deep_space_cyan',
      options: ['deep_space_cyan', 'imperial_amber', 'nebula_magenta']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    planetCount: {
      type: 'number',
      group: 'proportion',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    tableRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.82,
      min: 0.65,
      max: 1.05,
      step: 0.05
    },
    hasSideConsole: {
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
      label: 'Bridge Cyan Astrogator',
      values: { colorway: 'deep_space_cyan', accentColor: '', planetCount: 5, tableRadius: 0.82, hasSideConsole: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Scout Projector',
      values: { colorway: 'imperial_amber', accentColor: '', planetCount: 3, tableRadius: 0.65, hasSideConsole: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Flagship Grand Orrery',
      values: { colorway: 'nebula_magenta', accentColor: '', planetCount: 7, tableRadius: 1.05, hasSideConsole: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Dark Bridge Active Map',
      values: { colorway: 'deep_space_cyan', accentColor: '#00E5FF', planetCount: 6, tableRadius: 0.85, hasSideConsole: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Rim Tactical Table',
      values: { colorway: 'imperial_amber', accentColor: '#FF9E2C', planetCount: 4, tableRadius: 0.90, hasSideConsole: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'scifi_command_chair',
    'orbital_radar_array',
    'starship_cryo_pod',
    'plasma_reactor_core'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['deep_space_cyan', 'imperial_amber', 'nebula_magenta'], 'deep_space_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const planetCount = clampInt(options.planetCount, 3, 7, 5);
  const tableRadius = clamp(options.tableRadius, 0.65, 1.05, 0.82);
  const hasSideConsole = options.hasSideConsole !== undefined ? Boolean(options.hasSideConsole) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, planetCount, tableRadius, hasSideConsole, nightMode, scale: scaleVal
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
    deep_space_cyan: { hull: '#384252', frame: '#252B36', hardware: '#B8C4D0', plinth: '#1E232B', holo: '#00E5FF', star: '#FFF4C2', planetA: '#38B6FF', planetB: '#66F0FF' },
    imperial_amber:  { hull: '#463E3A', frame: '#2A2524', hardware: '#D4A24C', plinth: '#201D1C', holo: '#FF9E2C', star: '#FFF3D1', planetA: '#FFB84D', planetB: '#FF6F3C' },
    nebula_magenta:  { hull: '#3B354D', frame: '#242033', hardware: '#C8CEDB', plinth: '#1B1826', holo: '#FF3B8D', star: '#FFE8F5', planetA: '#B85CFF', planetB: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.deep_space_cyan;
  const holoHex = resolveHex(accentColor, pal.holo);

  const S = scaleVal;
  const rTable = tableRadius * S;
  const rPlinth = rTable * 0.78;
  const plinthH = 0.14 * S;
  const columnH = 0.56 * S;
  const rColumn = rTable * 0.44;
  const deckY = plinthH + columnH;
  const rimH = 0.18 * S;
  const deckTopY = deckY + rimH;
  const rCollar = rTable * 0.56;
  const rLens = rTable * 0.42;
  const holoCenterY = deckTopY + 0.58 * S;
  const rOuterHolo = rTable * 0.86;
  const rInnerHolo = rTable * 0.52;
  const rStar = 0.115 * S;
  const portY = plinthH + columnH * 0.48;
  const L = strictLayout({
    S, rTable, rPlinth, plinthH, columnH, rColumn, deckY, rimH, deckTopY,
    rCollar, rLens, holoCenterY, rOuterHolo, rInnerHolo, rStar, portY,
    smoothness: roleProfile.smoothness
  });

  const matPlinth = makeMat('mat_map_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.86, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matHull = makeMat('mat_map_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.32, hdrMetalness: 0.68, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_map_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
  });
  const matHardware = makeMat('mat_map_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_map_lens_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matHoloCore = makeMat('mat_map_holo_star', 'emissive_core', {
    color: pal.star, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_y',
    emissive: holoHex, emissiveIntensity: nightMode ? 1.55 : 0.72,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.72,
    nightEmissive: holoHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
  });
  const matHoloRing = makeMat('mat_map_holo_ring', 'emissive_core', {
    color: holoHex, roughness: 0.14, metalness: 0.12, aoAxis: 'radial_y',
    transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide,
    emissive: holoHex, emissiveIntensity: nightMode ? 1.45 : 0.65,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.65,
    nightEmissive: holoHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
  });
  const matHoloPlanetA = makeMat('mat_map_planet_a', 'emissive_core', {
    color: pal.planetA, roughness: 0.16, metalness: 0.12, aoAxis: 'radial_y',
    emissive: pal.planetA, emissiveIntensity: nightMode ? 1.25 : 0.52,
    dayEmissive: pal.planetA, dayEmissiveIntensity: 0.52,
    nightEmissive: pal.planetA, nightEmissiveIntensity: 1.25
  });
  const matHoloPlanetB = makeMat('mat_map_planet_b', 'emissive_core', {
    color: pal.planetB, roughness: 0.16, metalness: 0.12, aoAxis: 'radial_y',
    emissive: pal.planetB, emissiveIntensity: nightMode ? 1.20 : 0.48,
    dayEmissive: pal.planetB, dayEmissiveIntensity: 0.48,
    nightEmissive: pal.planetB, nightEmissiveIntensity: 1.20
  });
  const matHoloHalo = makeMat('mat_map_holo_halo', 'glass_clear', {
    color: holoHex, roughness: 0.10, metalness: 0.05, aoAxis: 'radial_y',
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide,
    emissive: holoHex, emissiveIntensity: nightMode ? 1.10 : 0.45,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.45,
    nightEmissive: holoHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
  });

  registerMaterialEffect(matHoloCore, { pulseHz: 0.7, pulseAmpRange: [0.85, 1.18] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.deep_space_cyan;
    const hHex = rHex(applied.accentColor, p.holo);
    if (matByName.mat_map_plinth) matByName.mat_map_plinth.color.set(p.plinth);
    if (matByName.mat_map_hull) matByName.mat_map_hull.color.set(p.hull);
    if (matByName.mat_map_frame) matByName.mat_map_frame.color.set(p.frame);
    if (matByName.mat_map_hardware) matByName.mat_map_hardware.color.set(p.hardware);
    if (matByName.mat_map_holo_star) {
      matByName.mat_map_holo_star.color.set(p.star);
      setDayEmissive(matByName.mat_map_holo_star, hHex, 0.72);
      setNightEmissive(matByName.mat_map_holo_star, hHex, 1.55);
    }
    if (matByName.mat_map_holo_ring) {
      matByName.mat_map_holo_ring.color.set(hHex);
      setDayEmissive(matByName.mat_map_holo_ring, hHex, 0.65);
      setNightEmissive(matByName.mat_map_holo_ring, hHex, 1.45);
    }
    if (matByName.mat_map_planet_a) {
      matByName.mat_map_planet_a.color.set(p.planetA);
      setDayEmissive(matByName.mat_map_planet_a, p.planetA, 0.52);
      setNightEmissive(matByName.mat_map_planet_a, p.planetA, 1.25);
    }
    if (matByName.mat_map_planet_b) {
      matByName.mat_map_planet_b.color.set(p.planetB);
      setDayEmissive(matByName.mat_map_planet_b, p.planetB, 0.48);
      setNightEmissive(matByName.mat_map_planet_b, p.planetB, 1.20);
    }
    if (matByName.mat_map_holo_halo) {
      matByName.mat_map_holo_halo.color.set(hHex);
      setDayEmissive(matByName.mat_map_holo_halo, hHex, 0.45);
      setNightEmissive(matByName.mat_map_holo_halo, hHex, 1.10);
    }
  });

  // 1. Primary Pedestal Base, Armored Column & Table Rim
  const plinthGeo = makeLatheProfile([
    [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.55],
    [L.rPlinth * 0.90, L.plinthH], [L.rPlinth * 0.78, L.plinthH], [0, L.plinthH]
  ], lodSeg(16, 12));
  const plinthMesh = markNamedPart(makeMesh('map_pedestal_plinth', plinthGeo, matPlinth));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const colGeo = makeLatheProfile([
    [0, L.plinthH - 0.02 * S], [L.rColumn * 1.15, L.plinthH - 0.02 * S],
    [L.rColumn, L.plinthH + L.columnH * 0.25], [L.rColumn * 0.92, L.plinthH + L.columnH * 0.75],
    [L.rColumn * 1.18, L.deckY + 0.02 * S], [0, L.deckY + 0.02 * S]
  ], lodSeg(16, 12));
  const colMesh = markNamedPart(makeMesh('map_pedestal_column', colGeo, matFrame));
  animGroup.add(colMesh);
  colGeo.dispose();

  const tableGeo = makeLatheProfile([
    [0, L.deckY - 0.02 * S], [L.rTable * 0.76, L.deckY - 0.02 * S],
    [L.rTable, L.deckY + L.rimH * 0.38], [L.rTable, L.deckTopY - 0.03 * S],
    [L.rTable * 0.94, L.deckTopY], [L.rCollar * 1.06, L.deckTopY],
    [L.rCollar * 1.02, L.deckTopY - 0.055 * S], [0, L.deckTopY - 0.055 * S]
  ], lodSeg(24, 16));
  const tableMesh = markNamedPart(makeMesh('map_console_table', tableGeo, matHull));
  animGroup.add(tableMesh);
  tableGeo.dispose();

  // 4 Splayed Stabilizer Legs + Anchor Bolts
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.44 * S, 0.22 * S, 0.022 * S, 2, L.smoothness, 0.78));
  const padGeo = makeRoundedBox(0.20 * S, 0.055 * S, 0.26 * S, 0.014 * S, 1, 2.5);
  const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.026 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const rLeg = L.rPlinth * 0.86;
    const leg = makeMesh(`map_stabilizer_leg_${i + 1}`, legGeo, matHull);
    leg.position.set(ca * rLeg * 0.82, L.plinthH + 0.16 * S, sa * rLeg * 0.82);
    leg.rotation.y = -ang + Math.PI * 0.5;
    leg.rotation.x = 0.28;
    animGroup.add(leg);

    const pad = makeMesh(`map_anchor_pad_${i + 1}`, padGeo, matPlinth);
    pad.position.set(ca * (L.rPlinth * 1.02), 0.028 * S, sa * (L.rPlinth * 1.02));
    pad.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(pad);

    const bolt = makeMesh(`map_anchor_bolt_${i + 1}`, boltGeo, matHardware);
    bolt.position.set(ca * (L.rPlinth * 1.06), 0.062 * S, sa * (L.rPlinth * 1.06));
    animGroup.add(bolt);
  }
  legGeo.dispose(); padGeo.dispose(); boltGeo.dispose();

  // 2. Front Command Panel (+Z), Rear Cooling Bay (-Z) & Side Pipe Flanges (+/-X)
  const frontBayGeo = makeRecessedPanel(0.46 * S, 0.20 * S, 0.14 * S, 0.032 * S, 0.036 * S, 0.012 * S, { upAxis: '+z' });
  const frontBay = markNamedPart(makeMesh('map_front_control_bay', frontBayGeo, matFrame));
  frontBay.position.set(0, L.deckY + L.rimH * 0.48, L.rTable - 0.015 * S);
  frontBay.rotation.x = -0.32;
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  const matMainUi = makeCanvasDecal('mat_map_front_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B131E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = holoHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = holoHex;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('ASTRO-NAV 07', 26, 52, w - 52);
    for (let b = 0; b < 5; b++) {
      ctx2d.fillStyle = b === 2 ? '#FF9E2C' : holoHex;
      ctx2d.fillRect(28 + b * 44, 72, 30, 36);
    }
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.20, metalness: 0.10,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.35, nightEmissive: holoHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });
  mountSurfaceDecal('map_front_ui_screen', frontBay, matMainUi, [0.36 * S, 0.12 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.034 * S, surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Back-3/4 Polish: Rear Radiator Housing + 4 Cooling Fins
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.38 * S, 0.18 * S, 0.022 * S, 2, L.smoothness));
  const rearBox = markNamedPart(makeMesh('map_rear_cooling_unit', rearBoxGeo, matHull));
  rearBox.position.set(0, L.plinthH + L.columnH * 0.56, -L.rColumn * 0.96);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const finGeo = makeRoundedBox(0.32 * S, 0.026 * S, 0.08 * S, 0.006 * S, 1, 2.5);
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`map_rear_fin_${f + 1}`, finGeo, matHardware);
    fin.position.set(0, L.plinthH + L.columnH * 0.34 + f * 0.072 * S, -L.rColumn * 0.96 - 0.095 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Flanged Pipe Conduit Ports (+/-X)
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.125 * S, 0], [0.125 * S, 0.036 * S],
    [0.092 * S, 0.036 * S], [0.092 * S, 0.22 * S], [0, 0.22 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = makeMesh(`map_conduit_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matHardware);
    port.rotation.z = sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.rColumn * 0.88 + 0.20 * S), L.portY, 0);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  // Central Emitter Well & Glass Projector Lens
  const emitterDishGeo = makeLatheProfile([
    [0, L.deckTopY - 0.065 * S], [L.rLens, L.deckTopY - 0.065 * S],
    [L.rLens * 1.06, L.deckTopY - 0.01 * S], [L.rLens * 0.92, L.deckTopY - 0.01 * S],
    [L.rLens * 0.80, L.deckTopY - 0.042 * S], [0, L.deckTopY - 0.042 * S]
  ], lodSeg(20, 14));
  const emitterDish = markNamedPart(makeMesh('map_emitter_dish', emitterDishGeo, matFrame));
  animGroup.add(emitterDish);
  emitterDishGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, 0], [L.rLens * 0.82, 0], [L.rLens * 0.72, 0.038 * S],
    [L.rLens * 0.42, 0.068 * S], [0, 0.078 * S]
  ], lodSeg(20, 14));
  const lensMesh = markNamedPart(makeMesh('map_projector_lens', lensGeo, matGlass, false));
  lensMesh.position.set(0, L.deckTopY - 0.042 * S, 0);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  const matLensDial = makeCanvasDecal('mat_map_lens_reticle', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = holoHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2); ctx2d.stroke();
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.24, h * 0.5 + Math.sin(a) * h * 0.24);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.42, h * 0.5 + Math.sin(a) * h * 0.42);
      ctx2d.stroke();
    }
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.10,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.45, nightEmissive: holoHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
  });
  mountSurfaceDecal('map_emitter_reticle', emitterDish, matLensDial, [L.rLens * 1.48, L.rLens * 1.48], {
    face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
  });

  // 3. Rotary Mechanical Emitter Collar (`rotor_pivot`)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.deckTopY + 0.012 * S, 0], {
    role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const collarRingGeo = new THREE.TorusGeometry(L.rCollar * 0.88, 0.032 * S, 8, lodSeg(24, 16));
  collarRingGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('map_emitter_collar', collarRingGeo, matHardware)));
  collarRingGeo.dispose();

  const emitterFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.095 * S, 0.10 * S, 0.012 * S, 1, 2.5));
  for (let e = 0; e < 4; e++) {
    const a = (e * Math.PI * 0.5);
    const fin = makeMesh(`map_projector_nodule_${e + 1}`, emitterFinGeo, matHardware);
    fin.position.set(Math.cos(a) * L.rCollar * 0.88, 0.025 * S, Math.sin(a) * L.rCollar * 0.88);
    fin.rotation.y = -a;
    rotorPivot.add(fin);
  }
  emitterFinGeo.dispose();

  // 4. Holographic Orrery: Central Star (`core_pivot`), Inner Ring (`ring_inner_pivot`), Outer Ring (`ring_outer_pivot`)
  const beamGeo = new THREE.ConeGeometry(L.rOuterHolo * 0.72, L.holoCenterY - L.deckTopY + 0.14 * S, lodSeg(18, 12), 1, true);
  beamGeo.rotateX(Math.PI);
  const beamMesh = makeMesh('map_projection_cone', beamGeo, matHoloHalo, false);
  beamMesh.position.set(0, (L.deckTopY + L.holoCenterY) * 0.5 - 0.04 * S, 0);
  beamMesh.userData.allowFloat = true;
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.holoCenterY, 0], {
    role: 'energy_core', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.8 }
  }));
  const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rStar, 1)));
  const starMesh = markNamedPart(makeMesh('map_central_star', starGeo, matHoloCore, false));
  starMesh.userData.allowFloat = true;
  corePivot.add(starMesh);
  starGeo.dispose();

  const coronaGeo = new THREE.IcosahedronGeometry(L.rStar * 1.42, 1);
  const coronaMesh = makeMesh('map_star_corona', coronaGeo, matHoloHalo, false);
  coronaMesh.userData.allowFloat = true;
  corePivot.add(coronaMesh);
  coronaGeo.dispose();

  // Inner Counter-Rotating Galactic Ring + Inner Worlds
  const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.holoCenterY, 0], {
    role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: -22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const innerTiltOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_tilt_offset', { rot: [0.16, 0, -0.10] });

  const innerRingGeo = new THREE.TorusGeometry(L.rInnerHolo, 0.012 * S, 8, lodSeg(28, 18));
  innerRingGeo.rotateX(Math.PI * 0.5);
  const innerRingMesh = markNamedPart(makeMesh('map_holo_inner_ring', innerRingGeo, matHoloRing, false));
  innerRingMesh.userData.allowFloat = true;
  innerTiltOffset.add(innerRingMesh);
  innerRingGeo.dispose();

  const innerCount = Math.max(2, Math.floor(planetCount * 0.5));
  const innerPlanetPts = [];
  for (let p = 0; p < innerCount; p++) {
    const a = (p / innerCount) * Math.PI * 2 + 0.35;
    const rOrb = L.rInnerHolo * (0.72 + (p % 2) * 0.28);
    const py = ((p % 2 === 0 ? 1 : -1) * 0.045) * S;
    const px = Math.cos(a) * rOrb;
    const pz = Math.sin(a) * rOrb;
    innerPlanetPts.push([px, py, pz]);

    const rPlanet = (0.042 + (p % 2) * 0.014) * S;
    const pGeo = new THREE.IcosahedronGeometry(rPlanet, 1);
    const pMesh = makeMesh(`map_inner_planet_${p + 1}`, pGeo, p % 2 === 0 ? matHoloPlanetA : matHoloPlanetB, false);
    pMesh.position.set(px, py, pz);
    pMesh.userData.allowFloat = true;
    innerTiltOffset.add(pMesh);
    pGeo.dispose();
  }
  for (let p = 0; p < innerPlanetPts.length; p++) {
    const ptA = innerPlanetPts[p];
    const ptB = innerPlanetPts[(p + 1) % innerPlanetPts.length];
    const lane = makeStrutBetween(`map_inner_jumplane_${p + 1}`, ptA, ptB, 0.005 * S, matHoloRing, {
      embed: 0.004 * S, radialSeg: 6, shadow: false, parent: innerTiltOffset
    });
    lane.userData.allowFloat = true;
  }

  // Outer Ecliptic Calibration Ring + Outer Planets + Ringed Gas Giant
  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.holoCenterY, 0], {
    role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const outerTiltOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_tilt_offset', { rot: [-0.11, 0, 0.08] });

  const outerRingGeo = new THREE.TorusGeometry(L.rOuterHolo, 0.015 * S, 8, lodSeg(32, 20));
  outerRingGeo.rotateX(Math.PI * 0.5);
  const outerRingMesh = markNamedPart(makeMesh('map_holo_outer_ring', outerRingGeo, matHoloRing, false));
  outerRingMesh.userData.allowFloat = true;
  outerTiltOffset.add(outerRingMesh);
  outerRingGeo.dispose();

  const tickGeo = makeRoundedBox(0.016 * S, 0.012 * S, 0.055 * S, 0.003 * S, 1, 2.2);
  for (let t = 0; t < 8; t++) {
    const a = (t * Math.PI) / 4;
    const tick = makeMesh(`map_ecliptic_tick_${t + 1}`, tickGeo, matHoloCore, false);
    tick.position.set(Math.cos(a) * (L.rOuterHolo + 0.032 * S), 0, Math.sin(a) * (L.rOuterHolo + 0.032 * S));
    tick.rotation.y = -a + Math.PI * 0.5;
    tick.userData.allowFloat = true;
    outerTiltOffset.add(tick);
  }
  tickGeo.dispose();

  const outerCount = Math.max(1, planetCount - innerCount);
  const outerPts = [];
  for (let q = 0; q < outerCount; q++) {
    const a = (q / outerCount) * Math.PI * 2 + 0.9;
    const rOrb = L.rOuterHolo * (0.86 + (q % 2) * 0.14);
    const py = ((q % 2 === 0 ? -1 : 1) * 0.065) * S;
    const px = Math.cos(a) * rOrb;
    const pz = Math.sin(a) * rOrb;
    outerPts.push([px, py, pz]);

    const rPlanet = (0.052 + (q === 0 ? 0.018 : 0)) * S;
    const pGeo = new THREE.IcosahedronGeometry(rPlanet, 1);
    const pMesh = makeMesh(`map_outer_planet_${q + 1}`, pGeo, q % 2 === 0 ? matHoloPlanetB : matHoloPlanetA, false);
    pMesh.position.set(px, py, pz);
    pMesh.userData.allowFloat = true;
    outerTiltOffset.add(pMesh);
    pGeo.dispose();

    if (q === 0) {
      const saturnRingGeo = new THREE.TorusGeometry(rPlanet * 1.72, 0.009 * S, 6, 18);
      saturnRingGeo.rotateX(Math.PI * 0.42);
      const saturnRing = makeMesh('map_gas_giant_ring', saturnRingGeo, matHoloRing, false);
      saturnRing.position.set(px, py, pz);
      saturnRing.userData.allowFloat = true;
      outerTiltOffset.add(saturnRing);
      saturnRingGeo.dispose();
    }
  }
  for (let q = 0; q < outerPts.length; q++) {
    if (outerPts.length < 2) break;
    const ptA = outerPts[q];
    const ptB = outerPts[(q + 1) % outerPts.length];
    const lane = makeStrutBetween(`map_outer_jumplane_${q + 1}`, ptA, ptB, 0.0045 * S, matHoloRing, {
      embed: 0.004 * S, radialSeg: 6, shadow: false, parent: outerTiltOffset
    });
    lane.userData.allowFloat = true;
  }

  // 5. Structural Knob (`hasSideConsole`): Asymmetric Side Telemetry Lectern + Rear Sensor Mast
  if (hasSideConsole) {
    const lecternX = L.rTable + 0.18 * S;
    const lecternZ = 0.14 * S;
    const armStrut = makeStrutBetween(
      'map_console_boom',
      [L.rTable * 0.85, L.deckY + 0.05 * S, lecternZ * 0.5],
      [lecternX, L.deckTopY + 0.04 * S, lecternZ],
      [0.048 * S, 0.036 * S],
      matFrame,
      { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(armStrut);

    const lecternGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.18 * S, -0.11 * S], [0.18 * S, -0.11 * S], [0.15 * S, 0.12 * S], [-0.15 * S, 0.12 * S]],
      0.045 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 1 }
    ));
    const lecternMesh = markNamedPart(makeMesh('map_side_lectern', lecternGeo, matHull));
    lecternMesh.position.set(lecternX, L.deckTopY + 0.09 * S, lecternZ);
    lecternMesh.rotation.set(-0.55, -0.45, 0);
    animGroup.add(lecternMesh);
    lecternGeo.dispose();

    const matSideUi = makeCanvasDecal('mat_map_side_ui', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#09111B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = holoHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = holoHex;
      ctx2d.font = 'bold 24px monospace';
      ctx2d.fillText('SECTOR 4-B', 24, 48, w - 48);
      ctx2d.strokeStyle = '#FF9E2C';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(28, 108); ctx2d.lineTo(86, 74); ctx2d.lineTo(152, 96); ctx2d.lineTo(222, 62);
      ctx2d.stroke();
    }, {
      width: 256, height: 160, transparent: false, roughness: 0.18, metalness: 0.10,
      dayEmissive: holoHex, dayEmissiveIntensity: 0.35, nightEmissive: holoHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('map_side_lectern_screen', lecternMesh, matSideUi, [0.28 * S, 0.16 * S], {
      face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Asymmetric Rear-Left Telemetry Antenna Mast (strictly outside rotor/holo sweep)
    const mastX = -(L.rTable * 0.72);
    const mastZ = -(L.rTable * 0.68);
    const mastBase = makeMesh('map_sensor_mast_base', makeRoundedBox(0.11 * S, 0.10 * S, 0.11 * S, 0.016 * S, 1, 2.5), matFrame);
    mastBase.position.set(mastX, L.deckTopY + 0.025 * S, mastZ);
    animGroup.add(mastBase);

    makeStrutBetween(
      'map_sensor_mast_pole',
      [mastX, L.deckTopY + 0.04 * S, mastZ],
      [mastX - 0.05 * S, L.deckTopY + 0.56 * S, mastZ - 0.05 * S],
      [0.022 * S, 0.012 * S],
      matHardware,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const beaconMesh = makeMesh('map_sensor_beacon', new THREE.OctahedronGeometry(0.038 * S, 0), matHoloCore, false);
    beaconMesh.position.set(mastX - 0.05 * S, L.deckTopY + 0.58 * S, mastZ - 0.05 * S);
    animGroup.add(beaconMesh);
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('port_a', animGroup, [-(L.rColumn * 0.88 + 0.22 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.rColumn * 0.88 + 0.22 * S, L.portY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('vfx_origin', animGroup, [0, L.holoCenterY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_star_map_console',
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