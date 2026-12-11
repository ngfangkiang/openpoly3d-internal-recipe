// Asset: boss_cell_containment_tube | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Hero sci-fi bio-containment chamber with articulated twin blast-shield doors, override lever, and pulsing boss cell core.

export const meta = {
  id: 'boss_cell_containment_tube',
  name: 'Boss Cell Containment Tube',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'boss_trigger', 'customizable_colorway'],
  sceneTags: ['scifi', 'lab', 'boss', 'containment', 'tube', 'trigger', 'bio', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of bio-containment chamber for boss cell core or specimen pickup',
    top_stack: 'Top crown exhaust deck for warning beacons, cables, or status props',
    slot_1: 'Front override console keycard or power-cell trigger slot',
    pipe_port: 'Rear coolant intake flange for modular facility piping'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bio_hazard',
      options: ['bio_hazard', 'cryo_clinical', 'obsidian_omega']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tubeHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.85,
      max: 2.90,
      step: 0.05
    },
    hasSideConduits: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Bio-Hazard Containment',
      values: { colorway: 'bio_hazard', accentColor: '', tubeHeight: 2.35, hasSideConduits: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sealed Cryo Pod',
      values: { colorway: 'cryo_clinical', accentColor: '', tubeHeight: 1.85, hasSideConduits: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Omega Breach Chamber',
      values: { colorway: 'obsidian_omega', accentColor: '', tubeHeight: 2.85, hasSideConduits: true, openAmount: 0.90, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Lockdown Alert',
      values: { colorway: 'obsidian_omega', accentColor: '#FF3B6B', tubeHeight: 2.40, hasSideConduits: true, openAmount: 0.70, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streamlined Cryo Vat',
      values: { colorway: 'cryo_clinical', accentColor: '#00E5FF', tubeHeight: 2.60, hasSideConduits: false, openAmount: 0.55, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bio_lab_override_console',
    'containment_coolant_canister',
    'hazard_floor_warning_beacon',
    'mutant_specimen_jar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bio_hazard', 'cryo_clinical', 'obsidian_omega'], 'bio_hazard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tubeHeight = clamp(options.tubeHeight, 1.85, 2.90, 2.35);
  const hasSideConduits = options.hasSideConduits !== undefined ? Boolean(options.hasSideConduits) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tubeHeight, hasSideConduits, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    bio_hazard: {
      body: '#4A5666',
      trim: '#2D343E',
      hardware: '#D4A24C',
      rubber: '#242930',
      glass: '#8FD3F4',
      core: '#2EE68A',
      warn: '#FF9E2C'
    },
    cryo_clinical: {
      body: '#D8E2EC',
      trim: '#46586C',
      hardware: '#B8C4D0',
      rubber: '#2A323B',
      glass: '#A4E4FF',
      core: '#00E5FF',
      warn: '#3B82F6'
    },
    obsidian_omega: {
      body: '#323844',
      trim: '#1E232B',
      hardware: '#D4A24C',
      rubber: '#191C22',
      glass: '#BBA0F5',
      core: '#FF3B6B',
      warn: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.bio_hazard;
  const coreHex = resolveHex(accentColor, pal.core);
  const warnHex = resolveHex(accentColor, pal.warn);

  const S = scaleVal;
  const totalH = tubeHeight * S;
  const plinthH = 0.38 * S;
  const capH = 0.34 * S;
  const chamberH = Math.max(0.95 * S, totalH - plinthH - capH);
  const capBotY = plinthH + chamberH;
  const tubeMidY = plinthH + chamberH * 0.5;
  const rPlinth = 0.68 * S;
  const rBaseCollar = 0.54 * S;
  const rGlass = 0.43 * S;
  const rCap = 0.55 * S;
  const colX = 0.50 * S;
  const colZ = 0.04 * S;
  const hingeX = 0.475 * S;
  const hingeZ = 0.145 * S;
  const doorRadius = 0.468 * S;
  const rCore = 0.19 * S;
  const rPipe = 0.042 * S;
  const rGauge = 0.072 * S;
  const consoleW = 0.38 * S;
  const consoleH = 0.88 * S;
  const consoleD = 0.28 * S;
  const consoleZ = 0.60 * S;
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalH, plinthH, capH, chamberH, capBotY, tubeMidY,
    rPlinth, rBaseCollar, rGlass, rCap, colX, colZ,
    hingeX, hingeZ, doorRadius, rCore, rPipe, rGauge,
    consoleW, consoleH, consoleD, consoleZ, smoothK, hasSideConduits
  });

  const matBody = makeMat('mat_tube_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.34, hdrMetalness: 0.62,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_tube_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.78
  });
  const matHardware = makeMat('mat_tube_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_tube_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_tube_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false,
    side: THREE.FrontSide, renderOrder: 12
  });
  const matCellCore = makeMat('mat_boss_cell_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.08,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.48,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matCellShell = makeMat('mat_boss_cell_shell', 'organic_skin', {
    color: pal.trim, roughness: 0.36, metalness: 0.18,
    emissive: coreHex, emissiveIntensity: nightMode ? 0.42 : 0.10,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.10,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });
  const matIndicator = makeMat('mat_tube_indicator', 'emissive_core', {
    color: warnHex, roughness: 0.16, metalness: 0.12,
    emissive: warnHex, emissiveIntensity: nightMode ? 1.40 : 0.28,
    dayEmissive: warnHex, dayEmissiveIntensity: 0.28,
    nightEmissive: warnHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_console_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1720';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = coreHex;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('BOSS CELL // 01', 18, 34, w - 36);
    ctx2d.fillStyle = '#E6F4FF';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('STASIS: 98.4% LOCK', 18, 56, w - 36);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(18, 92);
    ctx2d.lineTo(64, 92);
    ctx2d.lineTo(82, 68);
    ctx2d.lineTo(100, 112);
    ctx2d.lineTo(118, 82);
    ctx2d.lineTo(138, 92);
    ctx2d.lineTo(w - 18, 92);
    ctx2d.stroke();
    ctx2d.fillStyle = warnHex;
    ctx2d.fillRect(18, 108, 92, 10);
    ctx2d.fillStyle = '#253545';
    ctx2d.fillRect(114, 108, w - 132, 10);
  }, {
    width: 256, height: 128, roughness: 0.22, metalness: 0.08,
    transparent: false,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.30,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_hazard_stripe_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let sx = -h; sx < w + h; sx += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h);
      ctx2d.lineTo(sx + 16, h);
      ctx2d.lineTo(sx + 16 + h * 0.65, 0);
      ctx2d.lineTo(sx + h * 0.65, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#181B20';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(3, 3, w - 6, h - 6);
  }, { width: 256, height: 64, roughness: 0.44, metalness: 0.10 });

  const matGaugeDecal = makeCanvasDecal('mat_pressure_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#161E26';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#DCE6F0';
    ctx2d.lineWidth = 3;
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (rad * 0.66), cy + Math.sin(a) * (rad * 0.66));
      ctx2d.lineTo(cx + Math.cos(a) * (rad * 0.86), cy + Math.sin(a) * (rad * 0.86));
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#FF4D5A';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.58, cy - rad * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.24, metalness: 0.14, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bio_hazard;
    const cHex = rHex(applied.accentColor, p.core);
    const wHex = rHex(applied.accentColor, p.warn);
    if (matByName.mat_tube_body) matByName.mat_tube_body.color.set(p.body);
    if (matByName.mat_tube_trim) matByName.mat_tube_trim.color.set(p.trim);
    if (matByName.mat_tube_hardware) matByName.mat_tube_hardware.color.set(p.hardware);
    if (matByName.mat_tube_rubber) matByName.mat_tube_rubber.color.set(p.rubber);
    if (matByName.mat_tube_glass) matByName.mat_tube_glass.color.set(p.glass);
    if (matByName.mat_boss_cell_core) {
      matByName.mat_boss_cell_core.color.set(cHex);
      setDayEmissive(matByName.mat_boss_cell_core, cHex, 0.48);
      setNightEmissive(matByName.mat_boss_cell_core, cHex, 1.55);
    }
    if (matByName.mat_boss_cell_shell) {
      matByName.mat_boss_cell_shell.color.set(p.trim);
      setDayEmissive(matByName.mat_boss_cell_shell, cHex, 0.10);
      setNightEmissive(matByName.mat_boss_cell_shell, cHex, 0.42);
    }
    if (matByName.mat_tube_indicator) {
      matByName.mat_tube_indicator.color.set(wHex);
      setDayEmissive(matByName.mat_tube_indicator, wHex, 0.28);
      setNightEmissive(matByName.mat_tube_indicator, wHex, 1.40);
    }
    if (matByName.mat_console_screen_decal) {
      setDayEmissive(matByName.mat_console_screen_decal, cHex, 0.30);
      setNightEmissive(matByName.mat_console_screen_decal, cHex, 0.95);
    }
  });

  // ---- 1. Heavy Stepped Containment Plinth & Stabilizer Feet ----
  const segRadial = lodSeg(24, 14);
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, 0.08 * S],
    [L.rPlinth * 0.94, 0.12 * S],
    [L.rPlinth * 0.92, 0.22 * S],
    [L.rBaseCollar + 0.04 * S, 0.27 * S],
    [L.rBaseCollar + 0.04 * S, L.plinthH - 0.04 * S],
    [L.rBaseCollar, L.plinthH],
    [0, L.plinthH]
  ], segRadial, null, 38);
  const plinthMesh = markNamedPart(makeMesh('containment_plinth', plinthGeo, matBody));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.055 * S],
    [L.rBaseCollar + 0.062 * S, L.plinthH - 0.055 * S],
    [L.rBaseCollar + 0.072 * S, L.plinthH - 0.028 * S],
    [L.rBaseCollar + 0.056 * S, L.plinthH + 0.014 * S],
    [L.rGlass + 0.026 * S, L.plinthH + 0.014 * S],
    [L.rGlass - 0.015 * S, L.plinthH - 0.010 * S],
    [0, L.plinthH - 0.010 * S]
  ], segRadial, null, 35));
  const lowerCollarMesh = markNamedPart(makeMesh('lower_lock_collar', lowerCollarGeo, matTrim));
  animGroup.add(lowerCollarMesh);
  lowerCollarGeo.dispose();

  const emitterRingGeo = new THREE.TorusGeometry(L.rGlass * 0.74, 0.022 * S, 8, lodSeg(20, 12));
  emitterRingGeo.rotateX(Math.PI / 2);
  const lowerEmitter = markNamedPart(makeMesh('lower_stasis_emitter', emitterRingGeo, matCellCore, false));
  lowerEmitter.position.set(0, L.plinthH + 0.008 * S, 0);
  animGroup.add(lowerEmitter);

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.14 * S, 0.26 * S, 0.022 * S, 2, L.smoothK, 0.84));
  const padGeo = makeRoundedBox(0.24 * S, 0.045 * S, 0.28 * S, 0.012 * S, 1, 2.8);
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const fx = Math.sin(ang) * (L.rPlinth - 0.04 * S);
    const fz = Math.cos(ang) * (L.rPlinth - 0.04 * S);
    const foot = makeMesh(`plinth_foot_${i + 1}`, footGeo, matTrim);
    foot.position.set(fx, 0.085 * S, fz);
    foot.rotation.y = ang;
    animGroup.add(foot);

    const pad = makeMesh(`plinth_pad_${i + 1}`, padGeo, matRubber);
    pad.position.set(fx, 0.0225 * S, fz);
    pad.rotation.y = ang;
    animGroup.add(pad);
  }
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const riv = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matHardware);
    riv.position.set(Math.sin(ang) * (L.rBaseCollar + 0.068 * S), L.plinthH - 0.024 * S, Math.cos(ang) * (L.rBaseCollar + 0.068 * S));
    animGroup.add(riv);
  }
  footGeo.dispose();
  padGeo.dispose();

  // ---- 2. Upper Containment Crown, Exhaust Deck & Stasis Beacon ----
  const crownGeo = makeLatheProfile([
    [0, L.capBotY - 0.012 * S],
    [L.rGlass + 0.028 * S, L.capBotY - 0.012 * S],
    [L.rCap + 0.032 * S, L.capBotY + 0.035 * S],
    [L.rCap + 0.042 * S, L.capBotY + 0.10 * S],
    [L.rCap, L.capBotY + 0.14 * S],
    [L.rCap * 0.88, L.capBotY + L.capH - 0.05 * S],
    [L.rCap * 0.78, L.totalH],
    [0, L.totalH]
  ], segRadial, null, 36);
  const crownMesh = markNamedPart(makeMesh('containment_crown', crownGeo, matBody));
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const upperCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.capBotY - 0.02 * S],
    [L.rCap + 0.054 * S, L.capBotY - 0.02 * S],
    [L.rCap + 0.062 * S, L.capBotY + 0.024 * S],
    [L.rCap + 0.048 * S, L.capBotY + 0.062 * S],
    [0, L.capBotY + 0.062 * S]
  ], segRadial, null, 35));
  const upperCollarMesh = markNamedPart(makeMesh('upper_lock_collar', upperCollarGeo, matTrim));
  animGroup.add(upperCollarMesh);
  upperCollarGeo.dispose();

  const upperEmitter = markNamedPart(makeMesh('upper_stasis_emitter', emitterRingGeo, matCellCore, false));
  upperEmitter.position.set(0, L.capBotY - 0.010 * S, 0);
  animGroup.add(upperEmitter);
  emitterRingGeo.dispose();

  const ventDeckGeo = makeRecessedPanel(0.46 * S, 0.065 * S, 0.46 * S, 0.06 * S, 0.035 * S, 0.012 * S, { upAxis: '+y' });
  const ventDeck = markNamedPart(makeMesh('crown_exhaust_deck', ventDeckGeo, matTrim));
  ventDeck.position.set(0, L.totalH + 0.022 * S, 0);
  animGroup.add(ventDeck);
  ventDeckGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.025 * S, 0], [0.16 * S, 0], [0.11 * S, 0.14 * S], [-0.025 * S, 0.11 * S]],
    0.042 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const fin = makeMesh(`crown_cooling_fin_${i + 1}`, finGeo, matHardware);
    fin.position.set(Math.sin(ang) * (L.rCap * 0.62), L.capBotY + L.capH * 0.48, Math.cos(ang) * (L.rCap * 0.62));
    fin.rotation.y = ang - Math.PI * 0.5;
    animGroup.add(fin);
  }
  finGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.105 * S, 0], [0.095 * S, 0.055 * S], [0.072 * S, 0.075 * S], [0, 0.075 * S]
  ], 14, null, 35);
  const beaconBase = makeMesh('crown_beacon_base', beaconBaseGeo, matHardware);
  beaconBase.position.set(0, L.totalH + 0.038 * S, 0);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.074 * S, 0.045 * S], [0.048 * S, 0.088 * S], [0, 0.102 * S]
  ], 14, null, 45);
  const beaconDome = markNamedPart(makeMesh('crown_status_beacon', beaconDomeGeo, matIndicator, false));
  beaconDome.position.set(0, L.totalH + 0.105 * S, 0);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  // ---- 3. Main Transparent Glass Containment Cylinder ----
  const glassGeo = makeLatheProfile([
    [L.rGlass - 0.012 * S, L.plinthH - 0.025 * S],
    [L.rGlass, L.plinthH + 0.035 * S],
    [L.rGlass + 0.008 * S, L.tubeMidY],
    [L.rGlass, L.capBotY - 0.035 * S],
    [L.rGlass - 0.012 * S, L.capBotY + 0.025 * S]
  ], segRadial, null, 60);
  const glassMesh = markNamedPart(makeMesh('containment_glass_tube', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const hoopGeo = new THREE.TorusGeometry(L.rGlass + 0.016 * S, 0.014 * S, 8, segRadial);
  hoopGeo.rotateX(Math.PI / 2);
  for (const [idx, hy] of [[1, L.plinthH + L.chamberH * 0.24], [2, L.plinthH + L.chamberH * 0.76]]) {
    const hoop = makeMesh(`stasis_stabilizer_hoop_${idx}`, hoopGeo, matHardware);
    hoop.position.set(0, hy, 0);
    animGroup.add(hoop);
  }
  hoopGeo.dispose();

  // ---- 4. Exoskeleton Structural Columns & Detailed Rear Spine ----
  const colProfile = [
    [-0.055 * S, -0.075 * S],
    [0.055 * S, -0.075 * S],
    [0.072 * S, 0.0],
    [0.055 * S, 0.075 * S],
    [-0.055 * S, 0.075 * S],
    [-0.072 * S, 0.0]
  ];
  const colGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(colProfile, L.chamberH + 0.10 * S, 0.010 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.11 * S, 0.19 * S, 0.016 * S, 1, 2.8));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const col = markNamedPart(makeMesh(`structural_column_${side}`, colGeo, matTrim));
    col.position.set(sx * L.colX, L.tubeMidY, L.colZ);
    animGroup.add(col);

    const botClamp = makeMesh(`column_clamp_bot_${side}`, clampGeo, matHardware);
    botClamp.position.set(sx * L.colX, L.plinthH + 0.02 * S, L.colZ);
    animGroup.add(botClamp);

    const topClamp = makeMesh(`column_clamp_top_${side}`, clampGeo, matHardware);
    topClamp.position.set(sx * L.colX, L.capBotY - 0.02 * S, L.colZ);
    animGroup.add(topClamp);
  }
  colGeo.dispose();
  clampGeo.dispose();

  // Rear Power Spine & Radiator Bay (Back-3/4 Polish)
  const spineW = 0.40 * S;
  const spineH = L.chamberH + 0.18 * S;
  const spineD = 0.22 * S;
  const spineGeo = makeRecessedPanel(spineW, spineH, spineD, 0.055 * S, 0.055 * S, 0.016 * S, { face: '-z' });
  const spineMesh = markNamedPart(makeMesh('rear_power_spine', spineGeo, matBody));
  spineMesh.position.set(0, L.tubeMidY, -(L.rGlass + 0.11 * S));
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(spineW - 0.12 * S, 0.036 * S, 0.048 * S, 0.008 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const ly = L.plinthH + L.chamberH * (0.24 + i * 0.175);
    const louver = makeMesh(`rear_radiator_fin_${i + 1}`, louverGeo, matTrim);
    louver.position.set(0, ly, -(L.rGlass + 0.195 * S));
    louver.rotation.x = 0.22;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  for (const sx of [-1, 1]) {
    const busPts = [
      [sx * 0.14 * S, L.plinthH - 0.02 * S, -(L.rGlass + 0.15 * S)],
      [sx * 0.16 * S, L.plinthH + L.chamberH * 0.35, -(L.rGlass + 0.22 * S)],
      [sx * 0.16 * S, L.plinthH + L.chamberH * 0.72, -(L.rGlass + 0.22 * S)],
      [sx * 0.14 * S, L.capBotY + 0.02 * S, -(L.rGlass + 0.15 * S)]
    ];
    const busGeo = makeTaperedTube(busPts, 0.024 * S, 12, 8);
    const bus = makeMesh(`rear_coolant_bus_${sx > 0 ? 'l' : 'r'}`, busGeo, matHardware);
    animGroup.add(bus);
    busGeo.dispose();
  }

  const pipePortGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.095 * S, 0.03 * S], [0.068 * S, 0.045 * S], [0.068 * S, 0.09 * S], [0, 0.09 * S]
  ], 14, null, 35);
  const pipePort = markNamedPart(makeMesh('rear_pipe_port_flange', pipePortGeo, matHardware));
  pipePort.rotation.x = -Math.PI / 2;
  pipePort.position.set(0, L.plinthH + 0.12 * S, -(L.rGlass + 0.20 * S));
  animGroup.add(pipePort);
  pipePortGeo.dispose();

  // ---- 5. Twin Articulated Curved Blast-Shield Doors (door_l_pivot / door_r_pivot) ----
  const doorH = L.chamberH - 0.08 * S;
  const bandH = doorH * 0.22;
  const makeCurvedDoorBandGeo = (sgn, bandHeight) => {
    const pts = [];
    const steps = 8;
    const startAng = sgn > 0 ? 0.11 : -0.11;
    const endAng = sgn > 0 ? 1.24 : -1.24;
    for (let i = 0; i <= steps; i++) {
      const a = startAng + (i / steps) * (endAng - startAng);
      pts.push([
        Math.sin(a) * L.doorRadius - sgn * L.hingeX,
        0,
        Math.cos(a) * L.doorRadius - L.hingeZ
      ]);
    }
    return makeTaperedTube(pts, bandHeight * 0.5, 10, 6, {
      profile: 'rect',
      aspect: 0.22,
      normalHint: [0, 1, 0],
      capEnds: true
    });
  };

  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [sgn * L.hingeX, L.tubeMidY, L.hingeZ], {
      role: 'blast_door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sgn > 0 ? { y: [0, 85] } : { y: [-85, 0] },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, {
      rot: [0, sgn * openAmount * 1.32, 0]
    });

    const topBandGeo = bakeConvexEdgeHighlight(makeCurvedDoorBandGeo(sgn, bandH));
    const topBand = markNamedPart(makeMesh(`blast_door_top_${side}`, topBandGeo, matBody));
    topBand.position.set(0, doorH * 0.36, 0);
    doorOffset.add(topBand);

    const botBand = makeMesh(`blast_door_bot_${side}`, topBandGeo, matBody);
    botBand.position.set(0, -doorH * 0.36, 0);
    doorOffset.add(botBand);
    topBandGeo.dispose();

    const stileX = Math.sin(sgn * 0.12) * L.doorRadius - sgn * L.hingeX;
    const stileZ = Math.cos(sgn * 0.12) * L.doorRadius - L.hingeZ;
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, doorH * 0.94, 0.044 * S, 0.008 * S, 1, 2.8));
    const stile = makeMesh(`blast_door_stile_${side}`, stileGeo, matTrim);
    stile.position.set(stileX, 0, stileZ);
    stile.rotation.y = sgn * 0.12;
    doorOffset.add(stile);
    stileGeo.dispose();

    const hingeBarX = Math.sin(sgn * 1.20) * L.doorRadius - sgn * L.hingeX;
    const hingeBarZ = Math.cos(sgn * 1.20) * L.doorRadius - L.hingeZ;
    const hingeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, doorH * 0.94, 0.052 * S, 0.008 * S, 1, 2.8));
    const hingeBar = makeMesh(`blast_door_hinge_bar_${side}`, hingeBarGeo, matTrim);
    hingeBar.position.set(hingeBarX, 0, hingeBarZ);
    hingeBar.rotation.y = sgn * 1.20;
    doorOffset.add(hingeBar);
    hingeBarGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.12 * S, 0.036 * S, 0.007 * S, 1, 2.8));
    const latch = makeMesh(`blast_door_latch_${side}`, latchGeo, matHardware);
    latch.position.set(stileX, 0, stileZ + 0.022 * S);
    latch.rotation.y = sgn * 0.12;
    doorOffset.add(latch);
    latchGeo.dispose();

    const knuckleGeo = new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.085 * S, 10);
    for (const [kIdx, ky] of [[1, doorH * 0.34], [2, -doorH * 0.34]]) {
      const knuckle = makeMesh(`door_hinge_knuckle_${side}_${kIdx}`, knuckleGeo, matHardware);
      knuckle.position.set(0, ky, 0);
      doorOffset.add(knuckle);
    }
    knuckleGeo.dispose();
  }

  // ---- 6. Front Control Console Pedestal & Override Lever (lever_pivot) ----
  const consoleGroup = makeGroup('front_console_group');
  consoleGroup.position.set(0, 0, L.consoleZ);
  animGroup.add(consoleGroup);

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.024 * S, 2, L.smoothK, 0.84));
  const pedMesh = markNamedPart(makeMesh('override_console_pedestal', pedGeo, matBody));
  pedMesh.position.set(0, L.consoleH * 0.5, 0);
  consoleGroup.add(pedMesh);
  pedGeo.dispose();

  const consoleBridge = makeStrutBetween(
    'console_plinth_conduit',
    [0, 0.18 * S, L.consoleZ - L.consoleD * 0.35],
    [0, 0.18 * S, L.rPlinth * 0.72],
    0.055 * S,
    matTrim,
    { embed: 0.03 * S, parent: animGroup }
  );
  markNamedPart(consoleBridge);

  const headHousingGeo = makeRecessedPanel(L.consoleW * 1.06, 0.24 * S, 0.22 * S, 0.028 * S, 0.028 * S, 0.012 * S, { face: '+z' });
  const headHousing = markNamedPart(makeMesh('console_terminal_head', headHousingGeo, matTrim));
  headHousing.position.set(0, L.consoleH + 0.055 * S, 0.02 * S);
  headHousing.rotation.x = -0.46;
  consoleGroup.add(headHousing);
  headHousingGeo.dispose();

  mountSurfaceDecal('console_telemetry_screen', headHousing, matScreenDecal, [L.consoleW * 0.84, 0.15 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.024 * S,
    surfaceOffset: 0.0045 * S,
    parent: consoleGroup
  });

  mountSurfaceDecal('console_hazard_banner', pedMesh, matHazardDecal, [L.consoleW * 0.76, 0.085 * S], {
    face: '+z',
    offsetUV: [0, -0.22 * S],
    surfaceOffset: 0.0045 * S,
    parent: consoleGroup
  });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', consoleGroup, [L.consoleW * 0.50, L.consoleH * 0.86, 0.02 * S], {
    role: 'override_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 55] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', {
    rot: [openAmount * 0.78, 0, 0]
  });

  const leverBossGeo = new THREE.CylinderGeometry(0.038 * S, 0.044 * S, 0.055 * S, 10);
  leverBossGeo.rotateZ(Math.PI / 2);
  const leverBoss = makeMesh('lever_hub_boss', leverBossGeo, matHardware);
  leverBoss.position.set(0.012 * S, 0, 0);
  leverOffset.add(leverBoss);
  leverBossGeo.dispose();

  const leverShaftGeo = makeTaperedTube([
    [0.026 * S, 0, 0],
    [0.052 * S, 0.13 * S, 0.04 * S],
    [0.052 * S, 0.22 * S, 0.07 * S]
  ], [0.016 * S, 0.014 * S, 0.013 * S], 8, 8);
  const leverShaft = makeMesh('lever_arm_shaft', leverShaftGeo, matHardware);
  leverOffset.add(leverShaft);
  leverShaftGeo.dispose();

  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.042 * S, 0.042 * S, 0.012 * S, 1, 2.5));
  const leverGrip = markNamedPart(makeMesh('lever_pull_grip', leverGripGeo, matIndicator, false));
  leverGrip.position.set(0.052 * S, 0.225 * S, 0.072 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // ---- 7. Suspended Boss Cell Core (core_pivot) ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.tubeMidY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.55 }
  }));

  const nucleusGeo = makeSmoothBlob(L.rCore, {
    wSeg: 14, hSeg: 10, amp: 0.14, freq: 2.8, scaleX: 0.92, scaleY: 1.32, scaleZ: 0.92, seed: 42
  });
  const nucleusMesh = markNamedPart(makeMesh('boss_cell_nucleus', nucleusGeo, matCellCore, false));
  nucleusMesh.userData.allowFloat = true;
  corePivot.add(nucleusMesh);
  nucleusGeo.dispose();

  const helixPtsA = [];
  const helixPtsB = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const ang = t * Math.PI * 2.2;
    const hy = (t - 0.5) * L.chamberH * 0.62;
    const hr = L.rCore * (1.12 + 0.18 * Math.sin(t * Math.PI));
    helixPtsA.push([Math.cos(ang) * hr, hy, Math.sin(ang) * hr]);
    helixPtsB.push([Math.cos(ang + Math.PI) * hr, hy, Math.sin(ang + Math.PI) * hr]);
  }
  const tendrilGeoA = makeTaperedTube(helixPtsA, [0.014 * S, 0.024 * S, 0.014 * S], 16, 7);
  const tendrilMeshA = makeMesh('boss_cell_tendril_a', tendrilGeoA, matCellShell, false);
  tendrilMeshA.userData.allowFloat = true;
  corePivot.add(tendrilMeshA);
  tendrilGeoA.dispose();

  const tendrilGeoB = makeTaperedTube(helixPtsB, [0.014 * S, 0.024 * S, 0.014 * S], 16, 7);
  const tendrilMeshB = makeMesh('boss_cell_tendril_b', tendrilGeoB, matCellShell, false);
  tendrilMeshB.userData.allowFloat = true;
  corePivot.add(tendrilMeshB);
  tendrilGeoB.dispose();

  const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4;
    const orb = makeMesh(`boss_cell_nodule_${i + 1}`, nodeGeo, matCellCore, false);
    orb.position.set(Math.cos(a) * L.rCore * 1.45, (i - 1) * 0.18 * S, Math.sin(a) * L.rCore * 1.45);
    orb.rotation.set(0.4 * i, 0.9 * i, 0.3 * i);
    orb.userData.allowFloat = true;
    corePivot.add(orb);
  }
  nodeGeo.dispose();

  // ---- 8. Optional External Side Coolant Conduits & Pressure Gauges ----
  if (L.hasSideConduits) {
    const flangeGeo = makeLatheProfile([
      [0, 0], [0.072 * S, 0], [0.072 * S, 0.032 * S], [0.054 * S, 0.055 * S], [0, 0.055 * S]
    ], 12, null, 35);
    const gaugeGeo = makeLatheProfile([
      [0, 0], [L.rGauge, 0], [L.rGauge * 1.04, 0.025 * S], [L.rGauge * 0.94, 0.056 * S], [0, 0.056 * S]
    ], 16, null, 35);
    const wheelGeo = new THREE.TorusGeometry(0.058 * S, 0.012 * S, 8, 14);

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const pipePts = [
        [sx * (L.rBaseCollar - 0.02 * S), L.plinthH * 0.68, -0.06 * S],
        [sx * (L.rBaseCollar + 0.16 * S), L.plinthH * 0.72, -0.06 * S],
        [sx * (L.rBaseCollar + 0.20 * S), L.plinthH + L.chamberH * 0.20, -0.06 * S],
        [sx * (L.rBaseCollar + 0.20 * S), L.plinthH + L.chamberH * 0.82, -0.06 * S],
        [sx * (L.rCap + 0.14 * S), L.capBotY + L.capH * 0.36, -0.06 * S],
        [sx * (L.rCap - 0.04 * S), L.capBotY + L.capH * 0.38, -0.06 * S]
      ];
      const pipeGeo = makeTaperedTube(pipePts, L.rPipe, 18, 10);
      const pipe = markNamedPart(makeMesh(`coolant_conduit_${side}`, pipeGeo, matTrim));
      animGroup.add(pipe);
      pipeGeo.dispose();

      const botFlange = makeMesh(`conduit_flange_bot_${side}`, flangeGeo, matHardware);
      botFlange.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
      botFlange.position.set(sx * (L.rBaseCollar + 0.01 * S), L.plinthH * 0.68, -0.06 * S);
      animGroup.add(botFlange);

      const topFlange = makeMesh(`conduit_flange_top_${side}`, flangeGeo, matHardware);
      topFlange.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
      topFlange.position.set(sx * (L.rCap - 0.01 * S), L.capBotY + L.capH * 0.38, -0.06 * S);
      animGroup.add(topFlange);

      const gauge = markNamedPart(makeMesh(`conduit_gauge_${side}`, gaugeGeo, matHardware));
      gauge.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
      gauge.position.set(sx * (L.rBaseCollar + 0.22 * S), L.tubeMidY + 0.16 * S, -0.06 * S);
      animGroup.add(gauge);

      mountSurfaceDecal(`conduit_gauge_dial_${side}`, gauge, matGaugeDecal, [L.rGauge * 1.65, L.rGauge * 1.65], {
        face: sx > 0 ? '+x' : '-x',
        shape: 'circle',
        surfaceOffset: 0.004 * S,
        parent: animGroup
      });

      const valveWheel = makeMesh(`conduit_valve_wheel_${side}`, wheelGeo, matIndicator, false);
      valveWheel.rotation.y = Math.PI / 2;
      valveWheel.position.set(sx * (L.rBaseCollar + 0.255 * S), L.tubeMidY - 0.18 * S, -0.06 * S);
      animGroup.add(valveWheel);

      makeStrutBetween(
        `conduit_valve_stem_${side}`,
        [sx * (L.rBaseCollar + 0.19 * S), L.tubeMidY - 0.18 * S, -0.06 * S],
        [sx * (L.rBaseCollar + 0.255 * S), L.tubeMidY - 0.18 * S, -0.06 * S],
        0.016 * S,
        matHardware,
        { embed: 0.012 * S, parent: animGroup }
      );
    }
    flangeGeo.dispose();
    gaugeGeo.dispose();
    wheelGeo.dispose();
  } else {
    const capPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.14 * S, 0.14 * S, 0.012 * S, 1, 2.8));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const portCap = makeMesh(`manifold_blank_plate_${side}`, capPlateGeo, matHardware);
      portCap.position.set(sx * (L.rBaseCollar + 0.03 * S), L.plinthH * 0.68, -0.06 * S);
      animGroup.add(portCap);
    }
    capPlateGeo.dispose();
  }
  rivetGeo.dispose();

  // ---- 9. Sockets & Analytical Colliders ----
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.totalH + 0.055 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', consoleGroup, [0, L.consoleH + 0.06 * S, 0.13 * S], [-0.46, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('pipe_port', animGroup, [0, L.plinthH + 0.12 * S, -(L.rGlass + 0.29 * S)], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([plinthMesh, crownMesh, glassMesh, spineMesh], {
    name: 'col_containment_tube',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(consoleGroup, {
    name: 'col_override_console',
    type: 'box',
    parentNode: consoleGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}