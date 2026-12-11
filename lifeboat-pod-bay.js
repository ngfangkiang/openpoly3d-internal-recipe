// Asset: lifeboat_pod_bay | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Features: Recessed escape pod launch bay, rotary turntable cradle, blast doors, drive cog, hydraulic gantry

export const meta = {
  id: 'lifeboat_pod_bay',
  name: 'Lifeboat Pod Bay',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'escape_pod_launch', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['space', 'scifi', 'lifeboat', 'pod', 'bay', 'escape', 'launch', 'machinery', 'station'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left propellant feed flange for station piping',
    port_b: 'Right life-support conduit flange for station piping',
    pod_dock_socket: 'Center launch cradle dock inside the recessed bay',
    thruster_fx_1: 'Port-side escape pod thruster nozzle exhaust',
    thruster_fx_2: 'Starboard-side escape pod thruster nozzle exhaust'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'rescue_amber', 'deep_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bayWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 2.0,
      max: 3.0,
      step: 0.1
    },
    hasLifeboatPod: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hatchOpen: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital Rescue Bay',
      values: { colorway: 'orbital_white', accentColor: '', bayWidth: 2.4, hasLifeboatPod: true, hatchOpen: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Bay',
      values: { colorway: 'deep_navy', accentColor: '', bayWidth: 2.0, hasLifeboatPod: false, hatchOpen: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Launch Ready Bay',
      values: { colorway: 'rescue_amber', accentColor: '', bayWidth: 3.0, hasLifeboatPod: true, hatchOpen: 0.85, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Emergency Alert',
      values: { colorway: 'deep_navy', accentColor: '#00E5FF', bayWidth: 2.5, hasLifeboatPod: true, hatchOpen: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Maintenance Bay',
      values: { colorway: 'rescue_amber', accentColor: '#FF9E2C', bayWidth: 2.7, hasLifeboatPod: false, hatchOpen: 0.90, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'orbital_escape_pod',
    'station_airlock_bulkhead',
    'cryo_propellant_manifold',
    'docking_umbilical_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, buildTelescopingPiston,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'rescue_amber', 'deep_navy'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bayWidth = clamp(options.bayWidth, 2.0, 3.0, 2.4);
  const hasLifeboatPod = options.hasLifeboatPod !== undefined ? Boolean(options.hasLifeboatPod) : true;
  const hatchOpen = clamp(options.hatchOpen, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, bayWidth, hasLifeboatPod, hatchOpen, nightMode, scale: scaleVal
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
    orbital_white: { hull: '#DCE4EC', frame: '#3A414A', pod: '#E86A2C', deck: '#2A2F38', gear: '#B8C4D0', glow: '#00E5FF', warn: '#FF9E2C' },
    rescue_amber:  { hull: '#D98A2B', frame: '#343A44', pod: '#EEF5FB', deck: '#262B33', gear: '#C8A24C', glow: '#3FB950', warn: '#FF3B6B' },
    deep_navy:     { hull: '#2F486E', frame: '#28303D', pod: '#E69F2E', deck: '#1E232B', gear: '#9BA8B8', glow: '#00E5FF', warn: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);
  const warnHex = pal.warn;

  const S = scaleVal;
  const bayW = bayWidth * S;
  const bayH = 2.24 * S;
  const bayD = 1.66 * S;
  const wallT = 0.22 * S;
  const deckH = 0.20 * S;
  const deckW = bayW + 0.56 * S;
  const deckD = bayD + 0.58 * S;
  const recessD = bayD - 0.34 * S;
  const innerW = bayW - wallT * 2;
  const innerH = bayH - wallT * 2;
  const bayCenterY = deckH + bayH * 0.5 - 0.015 * S;
  const bayFloorY = deckH + wallT - 0.015 * S;
  const bayCenterZ = -0.06 * S;
  const bayFrontZ = bayCenterZ + bayD * 0.5;
  const bayRearZ = bayCenterZ - bayD * 0.5;
  const rTurntable = Math.min(innerW * 0.42, recessD * 0.40);
  const rGear = 0.24 * S;
  const rPod = Math.min(rTurntable * 0.72, 0.54 * S);
  const podH = 1.38 * S;
  const doorW = innerW * 0.5 - 0.014 * S;
  const doorH = innerH - 0.024 * S;
  const doorThick = 0.095 * S;
  const portY = deckH + bayH * 0.48;
  const consoleX = bayW * 0.5 + 0.16 * S;
  const consoleZ = bayFrontZ - 0.18 * S;
  const smooth = roleProfile.smoothness || 2.45;
  const bevSeg = roleProfile.bevelSegments || 2;

  const L = strictLayout({
    S, bayW, bayH, bayD, wallT, deckH, deckW, deckD, recessD, innerW, innerH,
    bayCenterY, bayFloorY, bayCenterZ, bayFrontZ, bayRearZ,
    rTurntable, rGear, rPod, podH, doorW, doorH, doorThick, portY,
    consoleX, consoleZ, smooth, bevSeg, hasLifeboatPod, hatchOpen
  });

  const matDeck = makeMat('mat_bay_deck', 'stone_mineral', {
    color: pal.deck, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matHull = makeMat('mat_bay_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.32, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_bay_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
  });
  const matPod = makeMat('mat_pod_shell', 'primary_surface', {
    color: pal.pod, roughness: 0.34, metalness: 0.18, hdrMetalness: 0.42
  });
  const matMetal = makeMat('mat_bay_metal', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGearY = makeMat('mat_bay_gear_y', 'metal_hardware', {
    color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matGearZ = makeMat('mat_bay_gear_z', 'metal_hardware', {
    color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
  });
  const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.54, depthWrite: false
  });
  const matGlow = makeMat('mat_bay_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matWarn = makeMat('mat_bay_warn', 'emissive_core', {
    color: warnHex, roughness: 0.14, metalness: 0.08,
    emissive: warnHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
    dayEmissive: warnHex, dayEmissiveIntensity: 0.24,
    nightEmissive: warnHex, nightEmissiveIntensity: 1.35
  });

  const matHeaderDecal = makeCanvasDecal('mat_bay_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B212A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E89A2C';
    for (let x = -h; x < w + h; x += 40) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x - 10, 22);
      ctx2d.lineTo(x - 28, 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 26, w - 16, h - 34);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ESCAPE BAY 04', w * 0.5, h * 0.64, w - 36);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.18 });

  const matScreenDecal = makeCanvasDecal('mat_bay_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1720';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('POD BAY 04', 24, 48, w - 48);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('SEAL: READY', 24, 86, w - 48);
    ctx2d.fillText('FUEL: 100%', 24, 118, w - 48);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(24, 144, w - 76, 22);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 144, w - 48, 22);
    ctx2d.fillStyle = warnHex;
    ctx2d.fillRect(24, 186, w - 48, 42);
    ctx2d.fillStyle = '#141820';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LAUNCH', w * 0.5, 215, w - 64);
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.18, metalness: 0.06,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_bay_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.85, Math.PI * 1.75);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.74, h * 0.32);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95
  });

  const matDoorDecal = makeCanvasDecal('mat_bay_door_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E89A2C';
    for (let x = -h; x < w + h; x += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 20, h);
      ctx2d.lineTo(x + 48, 0);
      ctx2d.lineTo(x + 28, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.15 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bay_hull) matByName.mat_bay_hull.color.set(p.hull);
    if (matByName.mat_bay_frame) matByName.mat_bay_frame.color.set(p.frame);
    if (matByName.mat_pod_shell) matByName.mat_pod_shell.color.set(p.pod);
    if (matByName.mat_bay_deck) matByName.mat_bay_deck.color.set(p.deck);
    if (matByName.mat_bay_gear_y) matByName.mat_bay_gear_y.color.set(p.gear);
    if (matByName.mat_bay_gear_z) matByName.mat_bay_gear_z.color.set(p.gear);
    if (matByName.mat_bay_glow) {
      matByName.mat_bay_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bay_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_bay_glow, gHex, 1.45);
    }
    if (matByName.mat_bay_warn) {
      matByName.mat_bay_warn.color.set(p.warn);
      setDayEmissive(matByName.mat_bay_warn, p.warn, 0.24);
      setNightEmissive(matByName.mat_bay_warn, p.warn, 1.35);
    }
    if (matByName.mat_bay_screen_decal) {
      setDayEmissive(matByName.mat_bay_screen_decal, gHex, 0.25);
      setNightEmissive(matByName.mat_bay_screen_decal, gHex, 1.15);
    }
    if (matByName.mat_bay_gauge_decal) {
      setDayEmissive(matByName.mat_bay_gauge_decal, gHex, 0.18);
      setNightEmissive(matByName.mat_bay_gauge_decal, gHex, 0.95);
    }
  });

  // 1. Deck Plinth & Front Approach Ramp
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.032 * S, L.bevSeg, L.smooth));
  const deckMesh = markNamedPart(makeMesh('bay_deck_plinth', deckGeo, matDeck));
  deckMesh.position.set(0, L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const rampPts = [[-L.bayW * 0.44, 0], [L.bayW * 0.44, 0], [L.bayW * 0.40, L.deckH * 0.84], [-L.bayW * 0.40, L.deckH * 0.84]];
  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampPts, 0.26 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
  const rampMesh = makeMesh('bay_approach_ramp', rampGeo, matFrame);
  rampMesh.position.set(0, 0.008 * S, L.deckD * 0.5 + 0.09 * S);
  animGroup.add(rampMesh);
  rampGeo.dispose();

  const boltGeo = makeRoundedBox(0.068 * S, 0.034 * S, 0.068 * S, 0.010 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`bay_deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.deckW * 0.45), L.deckH + 0.012 * S, sz * (L.deckD * 0.43));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Main Recessed Launch Bay Bulkhead Shell
  const bayShellGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, L.wallT, L.recessD, 0.038 * S, { upAxis: '+z' });
  const bayShell = markNamedPart(makeMesh('bay_main_shell', bayShellGeo, matHull));
  bayShell.position.set(0, L.bayCenterY, L.bayCenterZ);
  animGroup.add(bayShell);
  bayShellGeo.dispose();

  // Upper Sloped Armor Cowling & Dorsal Cooling Fins
  const cowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.14 * S, 0.24 * S, L.bayD - 0.14 * S, 0.036 * S, L.bevSeg, L.smooth, 0.88));
  const cowlMesh = markNamedPart(makeMesh('bay_upper_cowling', cowlGeo, matFrame));
  cowlMesh.position.set(0, L.deckH + L.bayH + 0.095 * S, L.bayCenterZ);
  animGroup.add(cowlMesh);
  cowlGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.12 * S, L.bayD * 0.62, 0.012 * S, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const fx = (-0.52 + i * 0.24) * S;
    const fin = makeMesh(`bay_dorsal_fin_${i + 1}`, finGeo, matMetal);
    fin.position.set(fx, L.deckH + L.bayH + 0.24 * S, L.bayCenterZ - 0.04 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Front Header Lintel Plaque & Ceiling Strip Light
  const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.78, 0.17 * S, 0.06 * S, 0.012 * S, 1, 2.5));
  const lintel = markNamedPart(makeMesh('bay_header_lintel', lintelGeo, matFrame));
  lintel.position.set(0, L.deckH + L.bayH - L.wallT * 0.52, L.bayFrontZ + 0.02 * S);
  animGroup.add(lintel);
  lintelGeo.dispose();

  mountSurfaceDecal('bay_header_sign', lintel, matHeaderDecal, [L.innerW * 0.68, 0.145 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const stripGeo = makeRoundedBox(L.innerW * 0.64, 0.032 * S, 0.065 * S, 0.008 * S, 1, 2.4);
  const ceilingStrip = makeMesh('bay_ceiling_light', stripGeo, matGlow, false);
  ceilingStrip.position.set(0, L.deckH + L.bayH - L.wallT - 0.018 * S, L.bayCenterZ + 0.24 * S);
  animGroup.add(ceilingStrip);
  stripGeo.dispose();

  // Rear Coolant Tanks & Structural Ribs (Back-3/4 Polish)
  const rTank = 0.20 * S;
  const tankGeo = makeLatheProfile([
    [0, 0], [rTank * 0.82, 0], [rTank, 0.08 * S], [rTank, 1.18 * S], [rTank * 0.82, 1.28 * S], [0, 1.28 * S]
  ], 14);
  const collarGeo = makeLatheProfile([
    [0, 0], [rTank + 0.025 * S, 0], [rTank + 0.025 * S, 0.055 * S], [0, 0.055 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const tx = sgn * (L.bayW * 0.24);
    const tank = markNamedPart(makeMesh(`bay_rear_tank_${sgn > 0 ? 'l' : 'r'}`, tankGeo, matFrame));
    tank.position.set(tx, L.deckH + 0.28 * S, L.bayRearZ - rTank - 0.02 * S);
    animGroup.add(tank);

    for (const cy of [0.22, 0.96]) {
      const collar = makeMesh(`bay_tank_collar_${sgn > 0 ? 'l' : 'r'}_${cy > 0.5 ? 'top' : 'bot'}`, collarGeo, matMetal);
      collar.position.set(tx, L.deckH + 0.28 * S + cy * S, L.bayRearZ - rTank - 0.02 * S);
      animGroup.add(collar);
    }
    makeStrutBetween(`bay_tank_brace_${sgn > 0 ? 'l' : 'r'}`, [tx, L.deckH + 0.92 * S, L.bayRearZ + 0.04 * S], [tx, L.deckH + 0.92 * S, L.bayRearZ - rTank], 0.042 * S, matMetal, { embed: 0.02 * S, parent: animGroup });
  }
  makeStrutBetween('bay_rear_crosspipe', [-L.bayW * 0.24, L.deckH + 1.46 * S, L.bayRearZ - rTank - 0.02 * S], [L.bayW * 0.24, L.deckH + 1.46 * S, L.bayRearZ - rTank - 0.02 * S], 0.048 * S, matMetal, { embed: 0.03 * S, parent: animGroup });
  tankGeo.dispose();
  collarGeo.dispose();

  // Side Pipe Flanges (port_a / port_b)
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.18 * S, 0], [0.18 * S, 0.045 * S], [0.135 * S, 0.045 * S], [0.135 * S, 0.18 * S], [0, 0.18 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = markNamedPart(makeMesh(`bay_pipe_port_${sgn > 0 ? 'r' : 'l'}`, flangeGeo, matMetal));
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.bayW * 0.5 - 0.02 * S), L.portY, L.bayCenterZ - 0.22 * S);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  // 3. Rotary Launch Turntable Cradle (rotor_pivot)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.bayFloorY + 0.04 * S, L.bayCenterZ + 0.10 * S], {
    role: 'turntable_cradle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const turnGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rTurntable, L.rTurntable * 0.89, 0.42), 0.075 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }));
  const turnGear = markNamedPart(makeMesh('bay_turntable_gear', turnGearGeo, matGearY));
  turnGear.position.set(0, 0, 0);
  rotorPivot.add(turnGear);
  turnGearGeo.dispose();

  const padGeo = makeLatheProfile([
    [0, -0.02 * S], [L.rTurntable * 0.84, -0.02 * S], [L.rTurntable * 0.84, 0.055 * S], [L.rTurntable * 0.74, 0.075 * S], [0, 0.075 * S]
  ], 18);
  const padMesh = markNamedPart(makeMesh('bay_cradle_pad', padGeo, matFrame));
  padMesh.position.set(0, 0, 0);
  rotorPivot.add(padMesh);
  padGeo.dispose();

  const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.14 * S, 0.014 * S, 1, 2.5));
  for (let c = 0; c < 4; c++) {
    const ang = (c * Math.PI * 0.5) + Math.PI * 0.25;
    const chock = makeMesh(`bay_cradle_chock_${c + 1}`, chockGeo, matMetal);
    chock.position.set(Math.cos(ang) * L.rTurntable * 0.70, 0.095 * S, Math.sin(ang) * L.rTurntable * 0.70);
    chock.rotation.y = -ang;
    rotorPivot.add(chock);
  }
  chockGeo.dispose();

  // 4. Docked Escape Lifeboat Pod (Conditional Structure Knob)
  if (L.hasLifeboatPod) {
    const podHullGeo = makeLatheProfile([
      [0, 0],
      [L.rPod * 0.72, 0.02 * S],
      [L.rPod * 0.96, 0.22 * S],
      [L.rPod, 0.56 * S],
      [L.rPod * 0.90, 0.96 * S],
      [L.rPod * 0.62, 1.24 * S],
      [L.rPod * 0.34, L.podH - 0.04 * S],
      [0, L.podH]
    ], 20);
    const podHull = markNamedPart(makeMesh('lifeboat_pod_hull', podHullGeo, matPod));
    podHull.position.set(0, 0.065 * S, 0);
    rotorPivot.add(podHull);
    podHullGeo.dispose();

    const shieldGeo = makeLatheProfile([
      [0, 0], [L.rPod * 0.78, 0], [L.rPod * 0.98, 0.14 * S], [L.rPod * 0.96, 0.20 * S], [0, 0.20 * S]
    ], 20);
    const shieldMesh = markNamedPart(makeMesh('lifeboat_pod_heatshield', shieldGeo, matFrame));
    shieldMesh.position.set(0, 0.055 * S, 0);
    rotorPivot.add(shieldMesh);
    shieldGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [L.rPod * 0.36, 0], [L.rPod * 0.32, 0.08 * S], [0, 0.10 * S]
    ], 14);
    const capMesh = makeMesh('lifeboat_pod_dock_ring', capGeo, matMetal);
    capMesh.position.set(0, 0.065 * S + L.podH - 0.05 * S, 0);
    rotorPivot.add(capMesh);
    capGeo.dispose();

    const vpFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPod * 0.82, 0.30 * S, 0.16 * S, 0.032 * S, 2, 2.3));
    const vpFrame = markNamedPart(makeMesh('lifeboat_pod_viewport_frame', vpFrameGeo, matFrame));
    vpFrame.position.set(0, 0.88 * S, L.rPod * 0.82);
    vpFrame.rotation.x = -0.22;
    rotorPivot.add(vpFrame);
    vpFrameGeo.dispose();

    const vpGlassGeo = makeRoundedBox(L.rPod * 0.66, 0.20 * S, 0.08 * S, 0.024 * S, 2, 2.2);
    const vpGlass = makeMesh('lifeboat_pod_viewport_glass', vpGlassGeo, matGlass, false);
    vpGlass.position.set(0, 0.885 * S, L.rPod * 0.88);
    vpGlass.rotation.x = -0.22;
    rotorPivot.add(vpGlass);
    vpGlassGeo.dispose();

    const podFinPts = [[0, 0], [0.22 * S, -0.06 * S], [0.16 * S, 0.34 * S], [0, 0.44 * S]];
    const podFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(podFinPts, 0.044 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
      const pFin = makeMesh(`lifeboat_pod_fin_${sgn > 0 ? 'l' : 'r'}`, podFinGeo, matFrame);
      pFin.position.set(sgn * (L.rPod * 0.86), 0.24 * S, -0.04 * S);
      if (sgn < 0) pFin.rotation.y = Math.PI;
      rotorPivot.add(pFin);
    }
    podFinGeo.dispose();

    const nozzleGeo = makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.072 * S, 0.14 * S], [0.055 * S, 0.18 * S], [0, 0.18 * S]
    ], 12);
    const coreGeo = new THREE.SphereGeometry(0.055 * S, 10, 8);
    for (const [idx, sgn] of [[1, -1], [2, 1]]) {
      const noz = makeMesh(`lifeboat_pod_thruster_${idx}`, nozzleGeo, matMetal);
      noz.position.set(sgn * (L.rPod * 0.46), 0.18 * S, -L.rPod * 0.56);
      noz.rotation.x = -0.35;
      rotorPivot.add(noz);

      const core = makeMesh(`lifeboat_pod_thruster_glow_${idx}`, coreGeo, matGlow, false);
      core.position.set(sgn * (L.rPod * 0.46), 0.15 * S, -L.rPod * 0.59);
      rotorPivot.add(core);
    }
    nozzleGeo.dispose();
    coreGeo.dispose();

    const matPodStripe = makeCanvasDecal('mat_pod_stripe_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E2530';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.font = 'bold 40px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('RESCUE-04', w * 0.5, h * 0.5, w - 24);
    }, { width: 256, height: 64, roughness: 0.34, metalness: 0.12 });
    mountSurfaceDecal('lifeboat_pod_serial', podHull, matPodStripe, [0.34 * S, 0.09 * S], {
      face: '+z', offsetUV: [0, -0.14 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: rotorPivot
    });
  }

  // 5. Twin Articulated Armored Blast Doors (door_l_pivot / door_r_pivot)
  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.022 * S, L.bevSeg, L.smooth));
  const ribGeo = makeRoundedBox(L.doorW * 0.74, 0.065 * S, 0.036 * S, 0.008 * S, 1, 2.5);
  const hingeGeo = makeLatheProfile([[0, -0.09 * S], [0.042 * S, -0.09 * S], [0.042 * S, 0.09 * S], [0, 0.09 * S]], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hingeX = sgn * (L.bayW * 0.5 - L.wallT * 0.72);
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, L.bayCenterY, L.bayFrontZ - 0.04 * S], {
      role: 'blast_door',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sgn > 0 ? { y: [-110, 0] } : { y: [0, 110] },
      defaultOpenRatio: L.hatchOpen
    }));
    const openAngle = sgn > 0 ? -L.hatchOpen * 1.65 : L.hatchOpen * 1.65;
    const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, openAngle, 0] });

    const leaf = markNamedPart(makeMesh(`bay_blast_door_${tag}`, doorGeo, matHull));
    leaf.position.set(-sgn * (L.doorW * 0.5 + 0.01 * S), 0, 0.03 * S);
    doorOffset.add(leaf);

    for (const ry of [-0.46, 0.46]) {
      const rib = makeMesh(`bay_door_rib_${tag}_${ry > 0 ? 'top' : 'bot'}`, ribGeo, matFrame);
      rib.position.set(-sgn * (L.doorW * 0.5 + 0.01 * S), ry * S, 0.072 * S);
      doorOffset.add(rib);

      const knuckle = makeMesh(`bay_door_hinge_${tag}_${ry > 0 ? 'top' : 'bot'}`, hingeGeo, matMetal);
      knuckle.position.set(0, ry * S, 0.02 * S);
      doorPivot.add(knuckle);
    }

    mountSurfaceDecal(`bay_door_hazard_${tag}`, leaf, matDoorDecal, [L.doorW * 0.72, 0.14 * S], {
      face: '+z', offsetUV: [0, -L.doorH * 0.34], surfaceOffset: 0.005 * S, parent: doorOffset
    });
  }
  doorGeo.dispose();
  ribGeo.dispose();
  hingeGeo.dispose();

  // 6. Front-Left Rotary Launch Drive Gearbox & Spinning Cog (gear_pivot)
  const driveBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.78 * S, 0.58 * S, 0.028 * S, L.bevSeg, L.smooth));
  const driveBox = markNamedPart(makeMesh('bay_drive_gearbox', driveBoxGeo, matFrame));
  driveBox.position.set(-L.bayW * 0.5 - 0.13 * S, L.deckH + 0.42 * S, L.bayCenterZ + 0.22 * S);
  animGroup.add(driveBox);
  driveBoxGeo.dispose();

  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-L.bayW * 0.5 - 0.13 * S, L.deckH + 0.38 * S, L.bayCenterZ + 0.56 * S], {
    role: 'drive_gear',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const driveCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.09 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
  gearPivot.add(markNamedPart(makeMesh('bay_drive_cog', driveCogGeo, matGearZ)));
  driveCogGeo.dispose();

  const driveHubGeo = makeLatheProfile([[0, -0.065 * S], [0.085 * S, -0.065 * S], [0.085 * S, 0.065 * S], [0, 0.065 * S]], 12);
  driveHubGeo.rotateX(Math.PI * 0.5);
  gearPivot.add(makeMesh('bay_drive_hub', driveHubGeo, matMetal));
  driveHubGeo.dispose();

  // Circular Pressure Gauge on Drive Gearbox Top Cap
  const dialCapGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.045 * S], [0, 0.045 * S]], 14);
  dialCapGeo.rotateX(Math.PI * 0.5);
  const dialCap = makeMesh('bay_pressure_dial_housing', dialCapGeo, matMetal);
  dialCap.position.set(-L.bayW * 0.5 - 0.13 * S, L.deckH + 0.69 * S, L.bayCenterZ + 0.51 * S);
  animGroup.add(dialCap);
  dialCapGeo.dispose();

  mountSurfaceDecal('bay_pressure_gauge', dialCap, matGaugeDecal, [0.19 * S, 0.19 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 7. Hero Asymmetry: Right-Side Launch Control Console & Overhead Hydraulic Gantry Arm
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.92 * S, 0.44 * S, 0.026 * S, L.bevSeg, L.smooth));
  const consolePed = markNamedPart(makeMesh('bay_control_console', pedGeo, matFrame));
  consolePed.position.set(L.consoleX, L.deckH + 0.45 * S, L.consoleZ);
  animGroup.add(consolePed);
  pedGeo.dispose();

  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.34 * S, 0.16 * S, 0.022 * S, 2, 2.4));
  const consoleHead = markNamedPart(makeMesh('bay_console_monitor', headGeo, matHull));
  consoleHead.position.set(L.consoleX, L.deckH + 1.02 * S, L.consoleZ - 0.04 * S);
  consoleHead.rotation.x = -0.32;
  animGroup.add(consoleHead);
  headGeo.dispose();

  mountSurfaceDecal('bay_console_screen', consoleHead, matScreenDecal, [0.27 * S, 0.27 * S], {
    face: '+z', surfaceOffset: 0.005 * S, parent: consoleHead
  });

  // Top-Right Asymmetric Hydraulic Umbilical Gantry Mast + Articulated Boom
  const mastX = L.bayW * 0.5 - 0.22 * S;
  const mastBaseY = L.deckH + L.bayH + 0.18 * S;
  const mastZ = L.bayCenterZ - 0.18 * S;
  const mastGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.56 * S, 0.24 * S, 0.022 * S, 2, 2.5));
  const mastMesh = markNamedPart(makeMesh('bay_gantry_mast', mastGeo, matFrame));
  mastMesh.position.set(mastX, mastBaseY + 0.26 * S, mastZ);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const gantryPivot = markNamedPart(mountPivotAtLocal('gantry_pivot', animGroup, [mastX, mastBaseY + 0.48 * S, mastZ + 0.08 * S], {
    role: 'umbilical_boom',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 18] },
    defaultOpenRatio: L.hatchOpen
  }));
  const gantryOffset = makeOffsetGroup(gantryPivot, 'gantry_boom_offset', { rot: [-L.hatchOpen * 0.38, 0, 0] });

  const boomGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.14 * S, 0.92 * S, 0.018 * S, 2, 2.5));
  const boomMesh = markNamedPart(makeMesh('bay_gantry_boom', boomGeo, matHull));
  boomMesh.position.set(0, 0, 0.42 * S);
  gantryOffset.add(boomMesh);
  boomGeo.dispose();

  const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, 0.18 * S, 0.02 * S, 1, 2.5));
  const hookMesh = makeMesh('bay_gantry_clamp_head', hookGeo, matMetal);
  hookMesh.position.set(0, -0.09 * S, 0.84 * S);
  gantryOffset.add(hookMesh);
  hookGeo.dispose();

  buildTelescopingPiston(
    'gantry_piston',
    animGroup,
    [mastX, mastBaseY + 0.14 * S, mastZ + 0.12 * S],
    gantryOffset,
    [0, -0.04 * S, 0.46 * S],
    [0.036 * S, 0.022 * S],
    { cylinder: matFrame, rod: matMetal },
    { embed: 0.02 * S, maxExtensionMeters: 0.85 * S }
  );

  // Top-Left Warning Strobe Beacon
  const strobeBaseGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.095 * S, 0.07 * S], [0, 0.07 * S]], 12);
  const strobeBase = makeMesh('bay_strobe_base', strobeBaseGeo, matFrame);
  strobeBase.position.set(-L.bayW * 0.34, L.deckH + L.bayH + 0.20 * S, L.bayCenterZ + 0.38 * S);
  animGroup.add(strobeBase);
  strobeBaseGeo.dispose();

  const strobeDome = makeMesh('bay_strobe_beacon', new THREE.SphereGeometry(0.082 * S, 12, 8), matWarn, false);
  strobeDome.position.set(-L.bayW * 0.34, L.deckH + L.bayH + 0.29 * S, L.bayCenterZ + 0.38 * S);
  animGroup.add(strobeDome);

  // 8. Standard Hardware Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-L.bayW * 0.5 - 0.16 * S, L.portY, L.bayCenterZ - 0.22 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.bayW * 0.5 + 0.16 * S, L.portY, L.bayCenterZ - 0.22 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('pod_dock_socket', rotorPivot, [0, 0.08 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_thruster']
  });
  if (L.hasLifeboatPod) {
    addSocket('thruster_fx_1', rotorPivot, [-L.rPod * 0.46, 0.12 * S, -L.rPod * 0.62], [0.35, Math.PI, 0], {
      accepts: ['vfx_thruster']
    });
    addSocket('thruster_fx_2', rotorPivot, [L.rPod * 0.46, 0.12 * S, -L.rPod * 0.62], [0.35, Math.PI, 0], {
      accepts: ['vfx_thruster']
    });
  }

  addAutoCollider([deckMesh, bayShell, cowlMesh], {
    name: 'col_bay_structure',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([consolePed, consoleHead], {
    name: 'col_bay_console',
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