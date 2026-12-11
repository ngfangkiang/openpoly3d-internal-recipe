// Asset: glass_prism_refractor | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Optical equilateral flint-glass prism refractor on a rotary vernier bench with collimator & dispersion spectrum fan.
export const meta = {
  id: 'glass_prism_refractor',
  name: 'Glass Prism Refractor',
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
  affordances: ['web3d_showcase', 'orbital_icon', 'scientific_apparatus', 'customizable_colorway'],
  sceneTags: ['science', 'optics', 'prism', 'refractor', 'spectrum', 'laboratory', 'edu'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above prism apex for floating wavelength or Snell law callout labels',
    vfx_origin: 'Optical center of the prism for dispersion shimmer or caustic VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_optics',
      options: ['clinical_optics', 'brass_observatory', 'cyber_photonics']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    prismHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.30,
      max: 0.56,
      step: 0.02
    },
    spectrumBands: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 2
    },
    hasCalibrationRing: {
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
      label: 'Clinical Optics Prism',
      values: { colorway: 'clinical_optics', accentColor: '', prismHeight: 0.42, spectrumBands: 5, hasCalibrationRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lab Demo',
      values: { colorway: 'clinical_optics', accentColor: '', prismHeight: 0.30, spectrumBands: 3, hasCalibrationRing: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Observatory Refractor',
      values: { colorway: 'brass_observatory', accentColor: '', prismHeight: 0.56, spectrumBands: 7, hasCalibrationRing: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Photonics Darkroom Beam',
      values: { colorway: 'cyber_photonics', accentColor: '#00E5FF', prismHeight: 0.44, spectrumBands: 7, hasCalibrationRing: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Brass Bench',
      values: { colorway: 'brass_observatory', accentColor: '#FF9E2C', prismHeight: 0.48, spectrumBands: 5, hasCalibrationRing: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_compound_microscope',
    'orbital_atom_model',
    'laboratory_laser_interferometer',
    'newton_cradle_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_optics', 'brass_observatory', 'cyber_photonics'], 'clinical_optics');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const prismHeight = clamp(options.prismHeight, 0.30, 0.56, 0.42);
  const rawBands = clampInt(options.spectrumBands, 3, 7, 5);
  const spectrumBands = rawBands <= 3 ? 3 : rawBands >= 7 ? 7 : 5;
  const hasCalibrationRing = options.hasCalibrationRing !== undefined ? Boolean(options.hasCalibrationRing) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, prismHeight, spectrumBands, hasCalibrationRing, nightMode, scale: S
  });

  const PALETTES = {
    clinical_optics:   { enamel: '#E4ECF2', metal: '#B8C4D0', dark: '#363E4A', plinth: '#262C35', glass: '#A8E2FF', beam: '#E8F9FF', glow: '#00E5FF' },
    brass_observatory: { enamel: '#EFE5D4', metal: '#D4A24C', dark: '#3B322C', plinth: '#2A231E', glass: '#B5E6F5', beam: '#FFF4D6', glow: '#FF9E2C' },
    cyber_photonics:   { enamel: '#344052', metal: '#8DA4C2', dark: '#222834', plinth: '#1B2029', glass: '#8FD3F4', beam: '#CCF8FF', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_optics;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.032 * S;
  const plinthW = 1.18 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.66 * S;
  const plinthTopY = footH + plinthH;
  const stageH = 0.082 * S;
  const rStage = 0.215 * S;
  const stageTopY = plinthTopY - 0.008 * S + stageH;
  const rPrism = 0.162 * S;
  const prismH = prismHeight * S;
  const prismCenterY = stageTopY + 0.034 * S + prismH * 0.5;
  const beamY = prismCenterY;
  const emitterX = -0.45 * S;
  const screenX = 0.45 * S;
  const rRing = 0.235 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthTopY,
    stageH, rStage, stageTopY, rPrism, prismH, prismCenterY,
    beamY, emitterX, screenX, rRing
  });

  const matPlinth = makeMat('mat_plinth_base', 'secondary_trim', {
    color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matEnamel = makeMat('mat_bench_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.38, metalness: 0.08, hdrClearcoat: 0.55
  });
  const matMetal = makeMat('mat_metal_optics', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_prism_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide,
    hdrClearcoat: 0.95, hdrClearcoatRoughness: 0.06
  });
  const matBeam = makeMat('mat_beam_incident', 'emissive_core', {
    color: pal.beam, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.32,
    dayEmissive: pal.beam, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matCore = makeMat('mat_prism_core', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const SPECTRUM_MAP = {
    3: ['#FF4D5E', '#3FB950', '#2F6FD6'],
    5: ['#FF4D5E', '#FF9E2C', '#3FB950', '#00E5FF', '#9B5CFF'],
    7: ['#FF4D5E', '#FF9E2C', '#FFD84D', '#3FB950', '#00E5FF', '#2F6FD6', '#9B5CFF']
  };
  const rayHexes = SPECTRUM_MAP[spectrumBands] || SPECTRUM_MAP[5];
  const rayMats = rayHexes.map((hex, idx) => makeMat(`mat_spectrum_ray_${idx + 1}`, 'emissive_core', {
    color: hex, roughness: 0.12, metalness: 0.08,
    emissive: hex, emissiveIntensity: nightMode ? 1.30 : 0.32,
    dayEmissive: hex, dayEmissiveIntensity: 0.32,
    nightEmissive: hex, nightEmissiveIntensity: 1.30
  }));

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_optics;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plinth_base) matByName.mat_plinth_base.color.set(p.plinth);
    if (matByName.mat_bench_enamel) matByName.mat_bench_enamel.color.set(p.enamel);
    if (matByName.mat_metal_optics) matByName.mat_metal_optics.color.set(p.metal);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.dark);
    if (matByName.mat_prism_glass) matByName.mat_prism_glass.color.set(p.glass);
    if (matByName.mat_beam_incident) {
      matByName.mat_beam_incident.color.set(p.beam);
      setDayEmissive(matByName.mat_beam_incident, p.beam, 0.32);
      setNightEmissive(matByName.mat_beam_incident, gHex, 1.40);
    }
    if (matByName.mat_prism_core) {
      matByName.mat_prism_core.color.set(gHex);
      setDayEmissive(matByName.mat_prism_core, gHex, 0.24);
      setNightEmissive(matByName.mat_prism_core, gHex, 1.25);
    }
    for (let i = 0; i < rayHexes.length; i++) {
      const rm = matByName[`mat_spectrum_ray_${i + 1}`];
      if (rm) {
        setDayEmissive(rm, rayHexes[i], 0.32);
        setNightEmissive(rm, rayHexes[i], 1.30);
      }
    }
  });

  // 1. Optical Bench Plinth, Leveling Feet, Rails & Front/Rear Panels
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness);
  const plinth = markNamedPart(makeMesh('refractor_plinth', plinthGeo, matPlinth));
  plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.012 * S], [0.044 * S, 0.022 * S],
    [0.038 * S, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
  ], 16);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`refractor_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.plinthW * 0.42), 0, sz * (L.plinthD * 0.38));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.84, 0.022 * S, 0.028 * S, 0.006 * S, 2, 2.5));
  for (const [rTag, rz] of [['f', 0.19 * S], ['b', -0.19 * S]]) {
    const rail = makeMesh(`refractor_rail_${rTag}`, railGeo, matMetal);
    rail.position.set(0, L.plinthTopY + 0.004 * S, rz);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const plaqueBezelGeo = makeRoundedBox(0.38 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6);
  const plaqueHousing = markNamedPart(makeMesh('refractor_plaque_bezel', plaqueBezelGeo, matMetal));
  mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
  plaqueBezelGeo.dispose();

  const matPlaque = makeCanvasDecal('mat_refractor_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6B7E96';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    const barColors = ['#FF4D5E', '#FF9E2C', '#FFD84D', '#3FB950', '#00E5FF', '#2F6FD6', '#9B5CFF'];
    const barW = (w - 64) / barColors.length;
    for (let i = 0; i < barColors.length; i++) {
      ctx2d.fillStyle = barColors[i];
      ctx2d.fillRect(32 + i * barW, 28, barW - 4, 24);
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OPTICAL PRISM · n = 1.62', w * 0.5, 98, w - 56);
    ctx2d.fillStyle = '#9BB2C9';
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('380 nm  ◀  DISPERSION  ▶  700 nm', w * 0.5, 134, w - 56);
  }, {
    width: 512, height: 160, roughness: 0.30, metalness: 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('refractor_plaque_face', plaqueHousing, matPlaque, [0.33 * S, 0.068 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearVentGeo = makeRecessedPanel(0.46 * S, 0.082 * S, 0.036 * S, 0.018 * S, 0.016 * S, 0.005 * S, { face: '-z' });
  const rearVent = markNamedPart(makeMesh('refractor_rear_vent', rearVentGeo, matDark));
  mountOnBounds(rearVent, plinth, '-z', 0.008 * S, [0, 0, 0], animGroup);
  rearVentGeo.dispose();

  // 2. Graduated Rotary Vernier Stage & Micrometer Knob
  const stageGeo = makeLatheProfile([
    [0, 0], [L.rStage * 1.04, 0], [L.rStage * 1.04, L.stageH * 0.32],
    [L.rStage * 0.96, L.stageH * 0.50], [L.rStage * 0.98, L.stageH * 0.78],
    [L.rStage * 0.92, L.stageH], [0, L.stageH]
  ], 28);
  const stageMesh = markNamedPart(makeMesh('refractor_vernier_stage', stageGeo, matEnamel));
  stageMesh.position.set(0, L.plinthTopY - 0.008 * S, 0);
  animGroup.add(stageMesh);
  stageGeo.dispose();

  const matVernier = makeCanvasDecal('mat_vernier_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = '#1E2530';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let deg = 0; deg < 360; deg += 15) {
      const a = (deg * Math.PI) / 180;
      const r0 = deg % 45 === 0 ? rOuter * 0.68 : rOuter * 0.78;
      ctx2d.strokeStyle = deg % 90 === 0 ? '#00E5FF' : '#DCE4EC';
      ctx2d.lineWidth = deg % 45 === 0 ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * rOuter * 0.90, cy + Math.sin(a) * rOuter * 0.90);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('0°', cx, cy - rOuter * 0.42, 48);
    ctx2d.fillText('180°', cx, cy + rOuter * 0.54, 60);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('refractor_vernier_dial', stageMesh, matVernier, [L.rStage * 1.58, L.rStage * 1.58], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const knobPos = [0.16 * S, L.plinthTopY + L.stageH * 0.45, 0.22 * S];
  makeStrutBetween('refractor_micrometer_shaft', [0.06 * S, L.plinthTopY + L.stageH * 0.45, 0.12 * S], knobPos, 0.014 * S, matMetal, { embed: 0.012 * S, parent: animGroup });
  const knobGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.032 * S, 0.018 * S], [0.032 * S, 0.044 * S], [0.022 * S, 0.052 * S], [0, 0.052 * S]
  ], 16);
  const knobMesh = markNamedPart(makeMesh('refractor_micrometer_knob', knobGeo, matMetal));
  knobMesh.position.set(knobPos[0], knobPos[1], knobPos[2]);
  knobMesh.rotation.set(Math.PI * 0.5, 0, -0.62);
  animGroup.add(knobMesh);
  knobGeo.dispose();

  // 3. Hero Equilateral Flint-Glass Prism & Retaining Assembly on core_pivot
  const pedH = L.prismCenterY - L.prismH * 0.5 - L.stageTopY + 0.016 * S;
  const pedGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.088 * S, pedH * 0.35], [0.068 * S, pedH * 0.65],
    [0.082 * S, pedH], [0, pedH]
  ], 20);
  const prismPedestal = makeMesh('refractor_prism_pedestal', pedGeo, matDark);
  prismPedestal.position.set(0, L.stageTopY - 0.008 * S, 0);
  animGroup.add(prismPedestal);
  pedGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.prismCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const triPts = (rad) => [
    [0, rad],
    [-rad * 0.866025, -rad * 0.5],
    [rad * 0.866025, -rad * 0.5]
  ];
  const prismGeo = makeBeveledExtrude(triPts(L.rPrism), L.prismH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.14
  });
  const prismGlass = markNamedPart(makeMesh('refractor_prism_glass', prismGeo, matGlass, false));
  prismGlass.renderOrder = 2;
  corePivot.add(prismGlass);
  prismGeo.dispose();

  const innerCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rPrism * 0.34, L.rPrism * 0.40, L.prismH * 0.72, 3)));
  const prismCore = markNamedPart(makeMesh('refractor_prism_core', innerCoreGeo, matCore, false));
  prismCore.rotation.y = Math.PI / 6;
  corePivot.add(prismCore);
  innerCoreGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(triPts(L.rPrism * 1.04), 0.026 * S, 0.006 * S, {
    axis: 'y', cornerRadius: 0.020 * S, cornerSegments: 2, bevelSegments: 2
  }));
  const capBot = makeMesh('refractor_prism_cap_bot', capGeo, matMetal);
  capBot.position.set(0, -L.prismH * 0.5 - 0.008 * S, 0);
  const capTop = makeMesh('refractor_prism_cap_top', capGeo, matMetal);
  capTop.position.set(0, L.prismH * 0.5 + 0.008 * S, 0);
  corePivot.add(capBot, capTop);
  capGeo.dispose();

  const clipGeo = makeRoundedBox(0.024 * S, L.prismH + 0.032 * S, 0.024 * S, 0.006 * S, 2, 2.4);
  for (const [idx, pt] of triPts(L.rPrism * 0.96).entries()) {
    const clip = makeMesh(`refractor_prism_clip_${idx + 1}`, clipGeo, matMetal);
    clip.position.set(pt[0], 0, -pt[1]);
    corePivot.add(clip);
  }
  clipGeo.dispose();

  // 4. Incident Light Collimator Assembly (Left, -X)
  const carriageGeo = makeRoundedBox(0.15 * S, 0.054 * S, 0.44 * S, 0.012 * S, 2, roleProfile.smoothness);
  const emitterBase = markNamedPart(makeMesh('refractor_emitter_base', carriageGeo, matDark));
  emitterBase.position.set(L.emitterX, L.plinthTopY + 0.022 * S, 0);
  animGroup.add(emitterBase);

  const postH = L.beamY - (L.plinthTopY + 0.036 * S);
  const postGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.034 * S, postH * 0.18], [0.024 * S, postH * 0.28],
    [0.024 * S, postH * 0.85], [0.036 * S, postH], [0, postH]
  ], 16);
  const emitterPost = makeMesh('refractor_emitter_post', postGeo, matMetal);
  emitterPost.position.set(L.emitterX, L.plinthTopY + 0.036 * S, 0);
  animGroup.add(emitterPost);

  const barrelLen = 0.23 * S;
  const barrelGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.056 * S, 0.018 * S], [0.056 * S, 0.055 * S],
    [0.064 * S, 0.068 * S], [0.064 * S, 0.095 * S], [0.050 * S, 0.115 * S],
    [0.050 * S, 0.185 * S], [0.042 * S, barrelLen], [0, barrelLen]
  ], 20);
  const emitterBarrel = markNamedPart(makeMesh('refractor_emitter_barrel', barrelGeo, matEnamel));
  emitterBarrel.rotation.z = -Math.PI * 0.5;
  emitterBarrel.position.set(L.emitterX - 0.10 * S, L.beamY, 0);
  animGroup.add(emitterBarrel);
  barrelGeo.dispose();

  const focusRingGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 20);
  const emitterRing = makeMesh('refractor_emitter_ring', focusRingGeo, matMetal);
  emitterRing.rotation.y = Math.PI * 0.5;
  emitterRing.position.set(L.emitterX + 0.065 * S, L.beamY, 0);
  animGroup.add(emitterRing);
  focusRingGeo.dispose();

  const lensGeo = new THREE.SphereGeometry(0.032 * S, 14, 10);
  const emitterLens = makeMesh('refractor_emitter_lens', lensGeo, matBeam, false);
  emitterLens.scale.set(0.45, 1.0, 1.0);
  emitterLens.position.set(L.emitterX + 0.128 * S, L.beamY, 0);
  animGroup.add(emitterLens);
  lensGeo.dispose();

  const incidentGeo = makeTaperedTube(
    [[L.emitterX + 0.12 * S, L.beamY, 0], [-0.04 * S, L.beamY, 0]],
    [0.017 * S, 0.014 * S], 10, 10
  );
  const incidentBeam = markNamedPart(makeMesh('refractor_incident_beam', incidentGeo, matBeam, false));
  animGroup.add(incidentBeam);
  incidentGeo.dispose();

  // 5. Spectrum Collector Screen & Refracted Dispersion Fan (Right, +X)
  const screenBase = markNamedPart(makeMesh('refractor_screen_base', carriageGeo, matDark));
  screenBase.position.set(L.screenX, L.plinthTopY + 0.022 * S, 0);
  animGroup.add(screenBase);
  carriageGeo.dispose();

  const screenPost = makeMesh('refractor_screen_post', postGeo, matMetal);
  screenPost.position.set(L.screenX, L.plinthTopY + 0.036 * S, 0);
  animGroup.add(screenPost);
  postGeo.dispose();

  const screenFrameGeo = makeRecessedPanel(0.056 * S, 0.34 * S, 0.28 * S, 0.022 * S, 0.018 * S, 0.006 * S, { face: '-x' });
  const screenFrame = markNamedPart(makeMesh('refractor_screen_frame', screenFrameGeo, matEnamel));
  screenFrame.position.set(L.screenX, L.beamY, 0);
  animGroup.add(screenFrame);
  screenFrameGeo.dispose();

  const matScreenScale = makeCanvasDecal('mat_spectrum_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E28';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B5B70';
    ctx2d.lineWidth = 3;
    for (let i = 1; i < 8; i++) {
      const y = (h / 8) * i;
      ctx2d.beginPath();
      ctx2d.moveTo(16, y);
      ctx2d.lineTo(w - 16, y);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#A8BCD2';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('700 nm', 20, 34, w - 40);
    ctx2d.fillText('550 nm', 20, h * 0.52, w - 40);
    ctx2d.fillText('380 nm', 20, h - 18, w - 40);
  }, { width: 256, height: 256, transparent: false, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('refractor_screen_scale', screenFrame, matScreenScale, [0.22 * S, 0.28 * S], {
    face: '-x', insideRecess: true, recessDepth: 0.018 * S, surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const pipGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < spectrumBands; i++) {
    const u = spectrumBands > 1 ? (i / (spectrumBands - 1)) * 2 - 1 : 0;
    const pStart = [0.03 * S, L.beamY, 0];
    const pExit = [0.105 * S, L.beamY + u * 0.026 * S, u * 0.016 * S];
    const pHit = [L.screenX - 0.012 * S, L.beamY + u * 0.112 * S, u * 0.072 * S];
    const rayGeo = makeTaperedTube([pStart, pExit, pHit], [0.009 * S, 0.010 * S, 0.011 * S], 12, 8);
    const rayMesh = makeMesh(`refractor_spectrum_ray_${i + 1}`, rayGeo, rayMats[i], false);
    animGroup.add(rayMesh);
    rayGeo.dispose();

    const pip = makeMesh(`refractor_spectrum_pip_${i + 1}`, pipGeo, rayMats[i], false);
    pip.position.set(pHit[0], pHit[1], pHit[2]);
    animGroup.add(pip);
  }
  pipGeo.dispose();

  // 6. Optional Orbital Calibration Gimbal Ring (ring_1_pivot)
  if (hasCalibrationRing) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.prismCenterY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.013 * S, 8, 28);
    const ringMesh = markNamedPart(makeMesh('refractor_gimbal_ring', ringGeo, matMetal));
    ringMesh.rotation.set(0.36, 0, -0.22);
    ringPivot.add(ringMesh);
    ringGeo.dispose();

    const markerGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.026 * S, 0.006 * S, 2, 2.4);
    for (let m = 0; m < 4; m++) {
      const ang = (m * Math.PI) / 2;
      const marker = makeMesh(`refractor_gimbal_marker_${m + 1}`, markerGeo, matDark);
      marker.position.set(Math.cos(ang) * L.rRing, Math.sin(ang) * L.rRing, 0);
      ringMesh.add(marker);
    }
    markerGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('label_anchor', animGroup, [0, L.prismCenterY + L.prismH * 0.5 + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_refractor_main',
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