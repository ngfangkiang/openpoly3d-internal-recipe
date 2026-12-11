// Asset: laser_spectrometer | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Benchtop optical laser spectrometer with rotary dispersion prism, modular lens stages & OLED telemetry console.
export const meta = {
  id: 'laser_spectrometer',
  name: 'Laser Spectrometer',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'scientific_instrument', 'telemetry_display', 'customizable_colorway'],
  sceneTags: ['science', 'lab', 'laser', 'spectrometer', 'optics', 'telemetry', 'clinical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the spectrometer assembly for floating wavelength readout labels',
    interior_socket: 'Central optical sample stage for specimen cuvettes or test crystals'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'obsidian_lab', 'titanium_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    benchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.06,
      min: 0.86,
      max: 1.26,
      step: 0.05
    },
    opticStageCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 1,
      max: 3,
      step: 1
    },
    hasSafetyHood: {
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
      label: 'Clinical Lab Spectrometer',
      values: { colorway: 'clinical_white', accentColor: '', benchWidth: 1.06, opticStageCount: 3, hasSafetyHood: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Bench Unit',
      values: { colorway: 'titanium_navy', accentColor: '', benchWidth: 0.86, opticStageCount: 1, hasSafetyHood: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Research Array',
      values: { colorway: 'obsidian_lab', accentColor: '', benchWidth: 1.26, opticStageCount: 3, hasSafetyHood: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Darkroom Active Scan',
      values: { colorway: 'obsidian_lab', accentColor: '#00E5FF', benchWidth: 1.06, opticStageCount: 2, hasSafetyHood: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ruby Open-Rail Analyzer',
      values: { colorway: 'clinical_white', accentColor: '#FF3B6B', benchWidth: 1.16, opticStageCount: 2, hasSafetyHood: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'optical_microscope',
    'atomic_orbital_model',
    'lab_centrifuge',
    'dna_helix_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'obsidian_lab', 'titanium_navy'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const benchWidth = clamp(options.benchWidth, 0.86, 1.26, 1.06);
  const opticStageCount = clampInt(options.opticStageCount, 1, 3, 3);
  const hasSafetyHood = options.hasSafetyHood !== undefined ? Boolean(options.hasSafetyHood) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, benchWidth, opticStageCount, hasSafetyHood, nightMode, scale: S
  });

  const PALETTES = {
    clinical_white: { body: '#E8EEF4', plinth: '#2A303B', dark: '#3D4654', metal: '#B8C4D0', brass: '#D4A24C', glass: '#8FD3F4', laser: '#00E5FF' },
    obsidian_lab:   { body: '#363D4A', plinth: '#1E232B', dark: '#29303A', metal: '#9AA8B8', brass: '#D8A852', glass: '#7CC6EE', laser: '#3FB950' },
    titanium_navy:  { body: '#455A74', plinth: '#222833', dark: '#313C4C', metal: '#C2CDD8', brass: '#D4A24C', glass: '#8FD3F4', laser: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const laserHex = resolveHex(accentColor, pal.laser);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.042 * S;
  const plinthW = benchWidth * S;
  const plinthH = 0.145 * S;
  const plinthD = 0.54 * S;
  const deckW = plinthW - 0.056 * S;
  const deckH = 0.052 * S;
  const deckD = plinthD - 0.056 * S;
  const deckTopY = footH + plinthH + deckH;
  const beamY = deckTopY + 0.195 * S;
  const beamZ = -0.025 * S;
  const emitterW = 0.21 * S;
  const emitterH = 0.28 * S;
  const emitterD = 0.26 * S;
  const emitterX = -deckW * 0.5 + emitterW * 0.5 + 0.025 * S;
  const detectorW = 0.24 * S;
  const detectorH = 0.37 * S;
  const detectorD = 0.30 * S;
  const detectorX = deckW * 0.5 - detectorW * 0.5 - 0.025 * S;
  const railSpanX = (detectorX - detectorW * 0.5) - (emitterX + emitterW * 0.5) + 0.06 * S;
  const railCenterX = (emitterX + emitterW * 0.5 + detectorX - detectorW * 0.5) * 0.5;
  const hoodH = 0.34 * S;
  const hoodW = railSpanX + 0.02 * S;
  const hoodD = 0.28 * S;
  const screenW = Math.min(0.40 * S, plinthW * 0.42);
  const screenH = 0.105 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, deckW, deckH, deckD, deckTopY,
    beamY, beamZ, emitterW, emitterH, emitterD, emitterX,
    detectorW, detectorH, detectorD, detectorX, railSpanX, railCenterX,
    hoodH, hoodW, hoodD, screenW, screenH, opticStageCount, hasSafetyHood
  });

  const matBody = makeMat('mat_spec_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.08, hdrClearcoat: 0.45, microKind: 'panel_lines'
  });
  const matPlinth = makeMat('mat_spec_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matDark = makeMat('mat_spec_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.62, metalness: 0.16, microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_spec_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_spec_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_spec_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matLaser = makeMat('mat_spec_laser', 'emissive_core', {
    color: laserHex, roughness: 0.10, metalness: 0.10,
    emissive: laserHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: laserHex, dayEmissiveIntensity: 0.45,
    nightEmissive: laserHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_spec_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B121C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3148';
    ctx2d.lineWidth = 2;
    for (let gx = 48; gx < w - 24; gx += 64) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 28); ctx2d.lineTo(gx, h - 38); ctx2d.stroke();
    }
    for (let gy = 40; gy < h - 38; gy += 36) {
      ctx2d.beginPath(); ctx2d.moveTo(28, gy); ctx2d.lineTo(w - 24, gy); ctx2d.stroke();
    }
    ctx2d.strokeStyle = laserHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    const baseY = h - 44;
    for (let x = 30; x <= w - 28; x += 4) {
      const u = (x - 30) / (w - 58);
      const p1 = Math.exp(-Math.pow((u - 0.24) / 0.045, 2)) * 0.58;
      const p2 = Math.exp(-Math.pow((u - 0.52) / 0.032, 2)) * 0.94;
      const p3 = Math.exp(-Math.pow((u - 0.76) / 0.055, 2)) * 0.44;
      const y = baseY - (0.06 + p1 + p2 + p3) * (h - 84);
      if (x === 30) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCEAF6';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SPECTRUM 532nm  PEAK 0.94', 28, 24, w - 56);
    ctx2d.fillStyle = '#8FAAC4';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('400nm        550nm        700nm', 32, h - 14, w - 64);
  }, {
    width: 512, height: 224, transparent: false, roughness: 0.16, metalness: 0.08,
    dayEmissive: laserHex, dayEmissiveIntensity: 0.28,
    nightEmissive: laserHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });

  const matLaserBadge = makeCanvasDecal('mat_spec_laser_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5C531';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#181C22';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#181C22';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.20);
    ctx2d.lineTo(w * 0.78, h * 0.72);
    ctx2d.lineTo(w * 0.22, h * 0.72);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.54, w * 0.075, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillRect(w * 0.5, h * 0.52, w * 0.22, h * 0.04);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const lHex = rHex(applied.accentColor, p.laser);
    if (matByName.mat_spec_body) matByName.mat_spec_body.color.set(p.body);
    if (matByName.mat_spec_plinth) matByName.mat_spec_plinth.color.set(p.plinth);
    if (matByName.mat_spec_dark) matByName.mat_spec_dark.color.set(p.dark);
    if (matByName.mat_spec_metal) matByName.mat_spec_metal.color.set(p.metal);
    if (matByName.mat_spec_brass) matByName.mat_spec_brass.color.set(p.brass);
    if (matByName.mat_spec_laser) {
      matByName.mat_spec_laser.color.set(lHex);
      setDayEmissive(matByName.mat_spec_laser, lHex, 0.45);
      setNightEmissive(matByName.mat_spec_laser, lHex, 1.55);
    }
    if (matByName.mat_spec_screen_decal) {
      setDayEmissive(matByName.mat_spec_screen_decal, lHex, 0.28);
      setNightEmissive(matByName.mat_spec_screen_decal, lHex, 1.25);
    }
  });

  // Primary Base: Vibration-damping feet + optical breadboard plinth + upper enamel deck
  const footGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.056 * S, 0.012 * S], [0.046 * S, 0.022 * S],
    [0.038 * S, L.footH], [0.044 * S, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`spec_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.plinthW * 0.41), 0, sz * (L.plinthD * 0.37));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.030 * S, 3, roleProfile.smoothness);
  const plinthMesh = markNamedPart(makeMesh('spec_base_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckGeo = makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.018 * S, 2, roleProfile.smoothness);
  const deckMesh = markNamedPart(makeMesh('spec_upper_deck', deckGeo, matBody));
  deckMesh.position.set(0, L.footH + L.plinthH + L.deckH * 0.5 - 0.008 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Front Telemetry Console mounted cleanly on plinth +Z face
  const consoleW = L.screenW + 0.16 * S;
  const consoleH = L.screenH + 0.044 * S;
  const consoleD = 0.068 * S;
  const consoleGeo = makeRoundedBox(consoleW, consoleH, consoleD, 0.016 * S, 2, roleProfile.smoothness);
  const consoleHousing = markNamedPart(makeMesh('spec_console_housing', consoleGeo, matBody));
  mountOnBounds(consoleHousing, plinthMesh, '+z', 0.012 * S, [0, 0.012 * S, 0], animGroup);
  consoleGeo.dispose();

  mountSurfaceDecal('spec_spectrum_screen', consoleHousing, matScreenDecal, [L.screenW, L.screenH], {
    face: '+z', offsetUV: [-0.036 * S, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const knobGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.018 * S], [0.019 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  for (const [kIdx, ky] of [[1, 0.028 * S], [2, -0.028 * S]]) {
    const dial = makeMesh(`spec_console_dial_${kIdx}`, knobGeo, matBrass);
    dial.rotation.x = Math.PI * 0.5;
    dial.position.set(
      consoleHousing.position.x + consoleW * 0.5 - 0.044 * S,
      consoleHousing.position.y + ky,
      consoleHousing.position.z + consoleD * 0.5 - 0.004 * S
    );
    animGroup.add(dial);
  }
  knobGeo.dispose();

  const ledGeo = makeRoundedBox(0.022 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const led = makeMesh(`spec_status_led_${i + 1}`, ledGeo, i === 0 ? matLaser : matDark, false);
    led.position.set(
      consoleHousing.position.x - consoleW * 0.5 + 0.036 * S,
      consoleHousing.position.y + (0.032 - i * 0.032) * S,
      consoleHousing.position.z + consoleD * 0.5 - 0.002 * S
    );
    animGroup.add(led);
  }
  ledGeo.dispose();

  // Left (-X) Laser Emitter Housing + Collimating Barrel
  const emitterGeo = makeRoundedBox(L.emitterW, L.emitterH, L.emitterD, 0.024 * S, 2, roleProfile.smoothness);
  const emitterMesh = markNamedPart(makeMesh('spec_emitter_housing', emitterGeo, matBody));
  emitterMesh.position.set(L.emitterX, L.deckTopY + L.emitterH * 0.5 - 0.012 * S, L.beamZ);
  animGroup.add(emitterMesh);
  emitterGeo.dispose();

  const finGeo = makeRoundedBox(0.016 * S, L.emitterH * 0.62, L.emitterD + 0.018 * S, 0.004 * S, 1, 2.4);
  for (let f = 0; f < 3; f++) {
    const fin = makeMesh(`spec_emitter_fin_${f + 1}`, finGeo, matDark);
    fin.position.set(L.emitterX - 0.048 * S + f * 0.034 * S, L.deckTopY + L.emitterH * 0.52, L.beamZ);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const barrelGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.048 * S, 0.025 * S], [0.036 * S, 0.032 * S],
    [0.036 * S, 0.085 * S], [0.042 * S, 0.092 * S], [0.042 * S, 0.115 * S],
    [0.026 * S, 0.122 * S], [0, 0.122 * S]
  ], 16);
  const emitterBarrel = markNamedPart(makeMesh('spec_emitter_barrel', barrelGeo, matMetal));
  emitterBarrel.rotation.z = -Math.PI * 0.5;
  emitterBarrel.position.set(L.emitterX + L.emitterW * 0.5 - 0.015 * S, L.beamY, L.beamZ);
  animGroup.add(emitterBarrel);
  barrelGeo.dispose();

  const emitterTipRing = makeMesh('spec_emitter_aperture', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 16), matBrass);
  emitterTipRing.rotation.y = Math.PI * 0.5;
  emitterTipRing.position.set(L.emitterX + L.emitterW * 0.5 + 0.105 * S, L.beamY, L.beamZ);
  animGroup.add(emitterTipRing);

  // Right (+X) Asymmetric Monochromator & Photodetector Tower
  const detectorGeo = makeRoundedBox(L.detectorW, L.detectorH, L.detectorD, 0.026 * S, 3, roleProfile.smoothness);
  const detectorMesh = markNamedPart(makeMesh('spec_detector_tower', detectorGeo, matBody));
  detectorMesh.position.set(L.detectorX, L.deckTopY + L.detectorH * 0.5 - 0.012 * S, L.beamZ);
  animGroup.add(detectorMesh);
  detectorGeo.dispose();

  const detectorCapGeo = makeRoundedBox(L.detectorW - 0.036 * S, 0.034 * S, L.detectorD - 0.036 * S, 0.012 * S, 2, roleProfile.smoothness);
  const detectorCap = makeMesh('spec_detector_cap', detectorCapGeo, matDark);
  detectorCap.position.set(L.detectorX, L.deckTopY + L.detectorH + 0.002 * S, L.beamZ);
  animGroup.add(detectorCap);
  detectorCapGeo.dispose();

  const sensorRecessGeo = makeRecessedPanel(0.044 * S, 0.15 * S, 0.15 * S, 0.024 * S, 0.028 * S, 0.006 * S, { upAxis: '-x' });
  const sensorRecess = markNamedPart(makeMesh('spec_detector_aperture_bay', sensorRecessGeo, matDark));
  sensorRecess.position.set(L.detectorX - L.detectorW * 0.5 + 0.006 * S, L.beamY, L.beamZ);
  animGroup.add(sensorRecess);
  sensorRecessGeo.dispose();

  const sensorLensGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.038 * S, 0.012 * S], [0.028 * S, 0.022 * S], [0, 0.024 * S]
  ], 16);
  const sensorLens = makeMesh('spec_detector_lens', sensorLensGeo, matGlass);
  sensorLens.rotation.z = Math.PI * 0.5;
  sensorLens.position.set(L.detectorX - L.detectorW * 0.5 - 0.002 * S, L.beamY, L.beamZ);
  animGroup.add(sensorLens);
  sensorLensGeo.dispose();

  const beaconGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.018 * S], [0.020 * S, 0.048 * S], [0, 0.056 * S]
  ], 12);
  const beaconMesh = makeMesh('spec_status_beacon', beaconGeo, matLaser, false);
  beaconMesh.position.set(L.detectorX + 0.048 * S, L.deckTopY + L.detectorH + 0.014 * S, L.beamZ - 0.055 * S);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  const topDialGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.044 * S, 0.026 * S], [0.036 * S, 0.034 * S], [0, 0.034 * S]
  ], 16);
  const topDial = makeMesh('spec_wavelength_dial', topDialGeo, matBrass);
  topDial.position.set(L.detectorX - 0.036 * S, L.deckTopY + L.detectorH + 0.014 * S, L.beamZ + 0.042 * S);
  animGroup.add(topDial);
  topDialGeo.dispose();

  // Optical Dovetail Rail + Modular Collimating Lens Stages
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railSpanX, 0.034 * S, 0.095 * S, 0.008 * S, 2, 2.5));
  const railMesh = markNamedPart(makeMesh('spec_optical_rail', railGeo, matMetal));
  railMesh.position.set(L.railCenterX, L.deckTopY + 0.012 * S, L.beamZ);
  animGroup.add(railMesh);
  railGeo.dispose();

  const stageFracs = opticStageCount === 1 ? [-0.30] : (opticStageCount === 2 ? [-0.32, 0.32] : [-0.34, 0.24, 0.38]);
  const carriageGeo = makeRoundedBox(0.054 * S, 0.032 * S, 0.118 * S, 0.006 * S, 2, 2.5);
  const postGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.112 * S], [0.018 * S, 0.118 * S], [0, 0.118 * S]
  ], 10);
  const ringHolderGeo = new THREE.TorusGeometry(0.050 * S, 0.010 * S, 8, 18);
  const lensDiscGeo = makeLatheProfile([
    [0, -0.007 * S], [0.036 * S, -0.004 * S], [0.042 * S, 0], [0.036 * S, 0.004 * S], [0, 0.007 * S]
  ], 14);

  for (let i = 0; i < stageFracs.length; i++) {
    const sx = L.railCenterX + stageFracs[i] * L.railSpanX;
    const car = makeMesh(`spec_stage_carriage_${i + 1}`, carriageGeo, matDark);
    car.position.set(sx, L.deckTopY + 0.032 * S, L.beamZ);
    animGroup.add(car);

    const post = makeMesh(`spec_stage_post_${i + 1}`, postGeo, matMetal);
    post.position.set(sx, L.deckTopY + 0.038 * S, L.beamZ);
    animGroup.add(post);

    const holder = makeMesh(`spec_stage_ring_${i + 1}`, ringHolderGeo, matBrass);
    holder.rotation.y = Math.PI * 0.5;
    holder.position.set(sx, L.beamY, L.beamZ);
    animGroup.add(holder);

    const lens = makeMesh(`spec_stage_lens_${i + 1}`, lensDiscGeo, matGlass, false);
    lens.rotation.z = Math.PI * 0.5;
    lens.position.set(sx, L.beamY, L.beamZ);
    animGroup.add(lens);
  }
  carriageGeo.dispose(); postGeo.dispose(); ringHolderGeo.dispose(); lensDiscGeo.dispose();

  // Central Sample Pedestal + Rotary Energy Core Prism + Vernier Calibration Ring
  const sampleBaseGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.066 * S, 0.024 * S], [0.052 * S, 0.036 * S],
    [0.042 * S, 0.115 * S], [0.056 * S, 0.125 * S], [0.056 * S, 0.138 * S], [0, 0.138 * S]
  ], 16);
  const sampleBase = markNamedPart(makeMesh('spec_sample_pedestal', sampleBaseGeo, matDark));
  sampleBase.position.set(L.railCenterX, L.deckTopY + 0.012 * S, L.beamZ);
  animGroup.add(sampleBase);
  sampleBaseGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.railCenterX, L.beamY, L.beamZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const prismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.054 * S, 0)));
  const prismMesh = makeMesh('spec_dispersion_prism', prismGeo, matLaser, false);
  prismMesh.scale.set(0.88, 1.22, 0.88);
  corePivot.add(prismMesh);
  prismGeo.dispose();

  const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [L.railCenterX, L.beamY, L.beamZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const vernierRing = makeMesh('spec_vernier_ring', new THREE.TorusGeometry(0.095 * S, 0.008 * S, 8, 24), matMetal);
  vernierRing.rotation.x = Math.PI * 0.5;
  ringPivot.add(vernierRing);

  const pipGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let p = 0; p < 4; p++) {
    const ang = (p * Math.PI) * 0.5;
    const pip = makeMesh(`spec_vernier_pip_${p + 1}`, pipGeo, matBrass);
    pip.position.set(Math.cos(ang) * 0.095 * S, 0, Math.sin(ang) * 0.095 * S);
    ringPivot.add(pip);
  }
  pipGeo.dispose();

  // Coherent Laser Beam Segment spanning Emitter -> Prism -> Detector
  const beamStartX = L.emitterX + L.emitterW * 0.5 + 0.095 * S;
  const beamEndX = L.detectorX - L.detectorW * 0.5 + 0.012 * S;
  const beamLen = Math.max(0.10 * S, beamEndX - beamStartX);
  const beamGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, beamLen, 8);
  const laserBeam = markNamedPart(makeMesh('spec_laser_beam', beamGeo, matLaser, false));
  laserBeam.rotation.z = Math.PI * 0.5;
  laserBeam.position.set((beamStartX + beamEndX) * 0.5, L.beamY, L.beamZ);
  animGroup.add(laserBeam);
  beamGeo.dispose();

  // Optional Optical Safety Hood Enclosure (adds/removes structural silhouette)
  if (hasSafetyHood) {
    const hoodTopY = L.deckTopY + L.hoodH;
    const postW = 0.022 * S;
    const hoodPostGeo = makeRoundedBox(postW, L.hoodH, postW, 0.005 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const hp = makeMesh(`spec_hood_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hoodPostGeo, matMetal);
        hp.position.set(
          L.railCenterX + sx * (L.hoodW * 0.5 - postW * 0.5),
          L.deckTopY + L.hoodH * 0.5 - 0.010 * S,
          L.beamZ + sz * (L.hoodD * 0.5 - postW * 0.5)
        );
        animGroup.add(hp);
      }
    }
    hoodPostGeo.dispose();

    const hoodFrameTopGeo = makeRecessedPanel(L.hoodW + 0.014 * S, 0.026 * S, L.hoodD + 0.014 * S, 0.028 * S, 0.018 * S, 0.005 * S, { upAxis: '+y' });
    const hoodFrameTop = markNamedPart(makeMesh('spec_hood_top_frame', hoodFrameTopGeo, matMetal));
    hoodFrameTop.position.set(L.railCenterX, hoodTopY - 0.006 * S, L.beamZ);
    animGroup.add(hoodFrameTop);
    hoodFrameTopGeo.dispose();

    const frontShieldGeo = makeRoundedBox(L.hoodW - postW * 2.2, L.hoodH - 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.2);
    const frontShield = makeMesh('spec_hood_glass_front', frontShieldGeo, matGlass, false);
    frontShield.position.set(L.railCenterX, L.deckTopY + L.hoodH * 0.5 - 0.010 * S, L.beamZ + L.hoodD * 0.5 - postW * 0.5);
    animGroup.add(frontShield);
    frontShieldGeo.dispose();

    const topShieldGeo = makeRoundedBox(L.hoodW - postW * 2.4, 0.010 * S, L.hoodD - postW * 2.4, 0.003 * S, 1, 2.2);
    const topShield = makeMesh('spec_hood_glass_top', topShieldGeo, matGlass, false);
    topShield.position.set(L.railCenterX, hoodTopY - 0.012 * S, L.beamZ);
    animGroup.add(topShield);
    topShieldGeo.dispose();
  }

  // Back-3/4 Polish: Rear Power/Fiber I/O Bay, Heatsink Fins, Braided Cable & Laser Warning Emblem
  const rearBayGeo = makeRecessedPanel(L.plinthW * 0.44, L.plinthH * 0.64, 0.044 * S, 0.022 * S, 0.026 * S, 0.006 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('spec_rear_io_bay', rearBayGeo, matDark));
  rearBay.position.set(-0.08 * S, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 + 0.006 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const cableGeo = makeTaperedTube([
    [-0.14 * S, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 + 0.015 * S],
    [-0.14 * S, L.footH + L.plinthH * 0.48, -L.plinthD * 0.5 - 0.055 * S],
    [-0.02 * S, L.footH + L.plinthH * 0.34, -L.plinthD * 0.5 - 0.068 * S],
    [0.08 * S, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 + 0.015 * S]
  ], 0.013 * S, 14, 8, { profile: 'round' });
  const fiberCable = makeMesh('spec_rear_fiber_loop', cableGeo, matBrass);
  animGroup.add(fiberCable);
  cableGeo.dispose();

  mountSurfaceDecal('spec_rear_laser_badge', detectorMesh, matLaserBadge, [0.11 * S, 0.11 * S], {
    face: '-z', shape: 'circle', offsetUV: [0, 0.04 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Chunky Corner Bolts on Upper Deck (Tertiary Detail)
  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.014 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`spec_deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.deckW * 0.46), L.deckTopY - 0.003 * S, sz * (L.deckD * 0.44));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('label_anchor', animGroup, [0, L.deckTopY + L.detectorH + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('interior_socket', animGroup, [L.railCenterX, L.beamY, L.beamZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_spectrometer_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}