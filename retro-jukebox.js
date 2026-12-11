// Asset: retro_jukebox | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'retro_jukebox',
  name: 'Retro Diner Jukebox',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'emissive_signifier', 'customizable_colorway'],
  sceneTags: ['retro', 'jukebox', 'music', 'diner', 'vinyl', 'neon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Turntable platter center inside the display bay for custom vinyl records or pickups',
    top_stack: 'Top crown crest of the jukebox arch for small trophies, figurines, or signage',
    slot_1: 'Front selector shelf coin tray for tokens, coins, or small diner props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_walnut',
      options: ['classic_walnut', 'cherry_diner', 'midnight_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.76,
      max: 1.06,
      step: 0.05
    },
    hasTopCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Walnut Jukebox',
      values: { colorway: 'classic_walnut', accentColor: '', cabinetWidth: 0.88, hasTopCrown: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Diner Mini',
      values: { colorway: 'cherry_diner', accentColor: '', cabinetWidth: 0.76, hasTopCrown: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Wurlitzer Deluxe',
      values: { colorway: 'cherry_diner', accentColor: '', cabinetWidth: 1.06, hasTopCrown: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Glow',
      values: { colorway: 'midnight_chrome', accentColor: '#00E5FF', cabinetWidth: 0.92, hasTopCrown: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Streamliner Edition',
      values: { colorway: 'midnight_chrome', accentColor: '#FF3B6B', cabinetWidth: 1.02, hasTopCrown: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_vinyl_crate',
    'diner_chrome_barstool',
    'neon_open_sign',
    'vintage_tabletop_radio'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_walnut', 'cherry_diner', 'midnight_chrome'], 'classic_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.76, 1.06, 0.88);
  const hasTopCrown = options.hasTopCrown !== undefined ? Boolean(options.hasTopCrown) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasTopCrown, openAmount, nightMode, scale: scaleVal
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
    classic_walnut:  { wood: '#8A522C', cloth: '#9E2B35', iron: '#353B45', chrome: '#CED7E2', neon: '#FF9E2C', neonAlt: '#FF3B6B', label: '#D93B3B' },
    cherry_diner:    { wood: '#B8323A', cloth: '#E8CFA2', iron: '#363942', chrome: '#D8E0EA', neon: '#00E5FF', neonAlt: '#FF9E2C', label: '#2F6FD6' },
    midnight_chrome: { wood: '#2B3A52', cloth: '#543864', iron: '#242933', chrome: '#DCE4EE', neon: '#FF3B6B', neonAlt: '#00E5FF', label: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_walnut;
  const neonHex = resolveHex(accentColor, pal.neon);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabD = 0.56 * S;
  const footH = 0.052 * S;
  const plinthH = 0.088 * S;
  const lowerH = 0.62 * S;
  const waistH = 0.125 * S;
  const bayH = 0.45 * S;
  const bayW = cabW - 0.024 * S;
  const bayD = cabD - 0.024 * S;
  const bayBorder = 0.062 * S;
  const bayRecess = bayD * 0.66;
  const archW = cabW - 0.012 * S;
  const archD = cabD - 0.012 * S;
  const rArch = archW * 0.5;
  const archH = rArch * 0.62;
  const yPlinthTop = footH + plinthH;
  const yLowerTop = yPlinthTop + lowerH;
  const yWaistTop = yLowerTop + waistH;
  const yBayTop = yWaistTop + bayH;
  const yCrownTop = yBayTop + archH;
  const rVinyl = Math.min(bayW - bayBorder * 2.4, bayRecess * 0.86) * 0.46;
  const rPlatter = rVinyl * 1.06;
  const rTube = 0.026 * S;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, cabW, cabD, footH, plinthH, lowerH, waistH, bayH, bayW, bayD,
    bayBorder, bayRecess, archW, archD, rArch, archH,
    yPlinthTop, yLowerTop, yWaistTop, yBayTop, yCrownTop,
    rVinyl, rPlatter, rTube, smoothVal
  });

  const matWood = makeMat('mat_juke_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matCloth = makeMat('mat_juke_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matChrome = makeMat('mat_juke_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_juke_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78
  });
  const matVinyl = makeMat('mat_juke_vinyl', 'primary_surface', {
    color: '#1E2128', roughness: 0.16, metalness: 0.08
  });
  const matGlass = makeMat('mat_juke_glass', 'glass_clear', {
    color: '#CFEFFF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matNeon = makeMat('mat_juke_neon', 'emissive_core', {
    color: neonHex, roughness: 0.18, metalness: 0.05,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.28,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matNeonAlt = makeMat('mat_juke_neon_alt', 'emissive_core', {
    color: pal.neonAlt, roughness: 0.20, metalness: 0.05,
    emissive: pal.neonAlt, emissiveIntensity: nightMode ? 1.20 : 0.22,
    dayEmissive: pal.neonAlt, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.neonAlt, nightEmissiveIntensity: 1.20
  });
  const matButtonCream = makeMat('mat_juke_btn_cream', 'secondary_trim', {
    color: '#FFF4E0', roughness: 0.36, metalness: 0.04
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_walnut;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_juke_wood) matByName.mat_juke_wood.color.set(p.wood);
    if (matByName.mat_juke_cloth) matByName.mat_juke_cloth.color.set(p.cloth);
    if (matByName.mat_juke_iron) matByName.mat_juke_iron.color.set(p.iron);
    if (matByName.mat_juke_chrome) matByName.mat_juke_chrome.color.set(p.chrome);
    if (matByName.mat_juke_neon) {
      matByName.mat_juke_neon.color.set(nHex);
      setDayEmissive(matByName.mat_juke_neon, nHex, 0.28);
      setNightEmissive(matByName.mat_juke_neon, nHex, 1.45);
    }
    if (matByName.mat_juke_neon_alt) {
      matByName.mat_juke_neon_alt.color.set(p.neonAlt);
      setDayEmissive(matByName.mat_juke_neon_alt, p.neonAlt, 0.22);
      setNightEmissive(matByName.mat_juke_neon_alt, p.neonAlt, 1.20);
    }
  });

  // 1. Feet & Stepped Base Plinth
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.044 * S, 0.018 * S],
    [0.038 * S, 0.042 * S],
    [0.048 * S, L.footH + 0.012 * S],
    [0, L.footH + 0.012 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`juke_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.cabW * 0.44), 0, sz * (L.cabD * 0.42));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.056 * S, L.plinthH, L.cabD + 0.046 * S, 0.018 * S, 2, L.smoothVal));
  const plinthMesh = markNamedPart(makeMesh('juke_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const kickTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.068 * S, 0.022 * S, L.cabD + 0.056 * S, 0.008 * S, 1, 2.8));
  const kickTrim = makeMesh('juke_kick_trim', kickTrimGeo, matChrome);
  kickTrim.position.set(0, L.yPlinthTop - 0.012 * S, 0);
  animGroup.add(kickTrim);
  kickTrimGeo.dispose();

  // 2. Lower Speaker Cabinet & Art Deco Grille
  const lowerGeo = makeRoundedBox(L.cabW, L.lowerH + 0.016 * S, L.cabD, 0.036 * S, 2, L.smoothVal, 0.97);
  const lowerMesh = markNamedPart(makeMesh('juke_lower_cabinet', lowerGeo, matWood));
  lowerMesh.position.set(0, L.yPlinthTop + L.lowerH * 0.5 - 0.004 * S, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const grilleW = L.cabW * 0.64;
  const grilleH = L.lowerH * 0.78;
  const grilleFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(grilleW, grilleH, 0.042 * S, 0.032 * S, 0.026 * S, 0.010 * S, { upAxis: '+z' }));
  const grilleFrame = markNamedPart(makeMesh('juke_speaker_frame', grilleFrameGeo, matChrome));
  grilleFrame.position.set(0, L.yPlinthTop + L.lowerH * 0.5, L.cabD * 0.5 - 0.006 * S);
  animGroup.add(grilleFrame);
  grilleFrameGeo.dispose();

  const clothGeo = makeRoundedBox(grilleW - 0.052 * S, grilleH - 0.052 * S, 0.018 * S, 0.006 * S, 1, 2.6);
  const clothMesh = makeMesh('juke_speaker_cloth', clothGeo, matCloth);
  clothMesh.position.set(0, L.yPlinthTop + L.lowerH * 0.5, L.cabD * 0.5 - 0.004 * S);
  animGroup.add(clothMesh);
  clothGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, grilleH - 0.044 * S, 0.024 * S, 0.007 * S, 1, 2.8));
  for (let i = -2; i <= 2; i++) {
    const rib = makeMesh(`juke_grille_rib_${i + 3}`, ribGeo, matChrome);
    rib.position.set(i * (grilleW * 0.16), L.yPlinthTop + L.lowerH * 0.5, L.cabD * 0.5 + 0.012 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.12 * S, 0.034 * S], [0.12 * S, 0.034 * S],
    [0.085 * S, -0.026 * S], [0, -0.052 * S], [-0.085 * S, -0.026 * S]
  ], 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const badgeMesh = makeMesh('juke_speaker_badge', badgeGeo, matChrome);
  badgeMesh.position.set(0, L.yPlinthTop + L.lowerH * 0.52, L.cabD * 0.5 + 0.024 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const badgeCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const badgeCore = makeMesh('juke_badge_core', badgeCoreGeo, matNeonAlt, false);
  badgeCore.position.set(0, L.yPlinthTop + L.lowerH * 0.52, L.cabD * 0.5 + 0.038 * S);
  animGroup.add(badgeCore);
  badgeCoreGeo.dispose();

  // 3. Waist Selector Console & Song Strip
  const waistGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, L.waistH, L.cabD + 0.058 * S, 0.020 * S, 2, L.smoothVal));
  const waistMesh = markNamedPart(makeMesh('juke_selector_console', waistGeo, matChrome));
  waistMesh.position.set(0, L.yLowerTop + L.waistH * 0.5, 0.018 * S);
  animGroup.add(waistMesh);
  waistGeo.dispose();

  const matTrackDecal = makeCanvasDecal('mat_juke_tracklist', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(10, 10, w - 20, 22);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TOP 45 RPM HITS · SELECT SONG', w * 0.5, 26, w - 28);
    ctx2d.fillStyle = '#242933';
    ctx2d.font = 'bold 13px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('A1  BLUE SUEDE', 18, 56, w * 0.44);
    ctx2d.fillText('A2  ROCK AROUND', 18, 80, w * 0.44);
    ctx2d.fillText('B1  JOHNNY B.', w * 0.52, 56, w * 0.44);
    ctx2d.fillText('B2  TUTTI FRUTTI', w * 0.52, 80, w * 0.44);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 38);
    ctx2d.lineTo(w * 0.5, h - 14);
    ctx2d.stroke();
  }, {
    width: 256, height: 100, roughness: 0.25, metalness: 0.05, transparent: false,
    dayEmissive: '#FFE8B8', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FFE0A0', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('juke_tracklist_decal', waistMesh, matTrackDecal, [L.cabW * 0.46, L.waistH * 0.58], {
    face: '+z',
    offsetUV: [-L.cabW * 0.14, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.8));
  for (let bi = 0; bi < 6; bi++) {
    const btn = makeMesh(`juke_selector_btn_${bi + 1}`, btnGeo, bi % 2 === 0 ? matButtonCream : matNeonAlt);
    btn.position.set(L.cabW * 0.11 + bi * 0.036 * S, L.yLowerTop + L.waistH * 0.52, L.cabD * 0.5 + 0.052 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const coinBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const coinBezel = makeMesh('juke_coin_slot', coinBezelGeo, matIron);
  coinBezel.position.set(L.cabW * 0.41, L.yLowerTop + L.waistH * 0.52, L.cabD * 0.5 + 0.048 * S);
  animGroup.add(coinBezel);
  coinBezelGeo.dispose();

  // 4. Upper Hollow Turntable Bay (Native Recessed Cavity)
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, L.bayBorder, L.bayRecess, 0.018 * S, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('juke_display_bay', bayGeo, matWood));
  const bayCenterY = L.yWaistTop + L.bayH * 0.5;
  bayMesh.position.set(0, bayCenterY, 0);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const deckY = L.yWaistTop + L.bayBorder + 0.004 * S;
  const bayCenterZ = L.bayD * 0.5 - L.bayRecess * 0.52;

  const matVuDecal = makeCanvasDecal('mat_juke_vu_meter', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C222D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    const barColors = ['#3FB950', '#3FB950', '#FFCA3A', '#FF9E2C', '#FF3B6B'];
    for (let col = 0; col < 10; col++) {
      const levels = 3 + ((col * 3 + 2) % 5);
      for (let row = 0; row < levels; row++) {
        ctx2d.fillStyle = barColors[Math.min(row, 4)];
        ctx2d.fillRect(24 + col * 21, h - 28 - row * 16, 15, 11);
      }
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HI-FI STEREO 45', w * 0.5, 30, w - 32);
  }, {
    width: 256, height: 128, roughness: 0.22, metalness: 0.1, transparent: false,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.05
  });
  mountSurfaceDecal('juke_vu_backplate', bayMesh, matVuDecal, [L.bayW - L.bayBorder * 2.5, L.bayH * 0.42], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.bayRecess - 0.005 * S,
    offsetUV: [0, 0.055 * S],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Platter & Spinning Vinyl LP (turntable_pivot)
  const platterGeo = makeLatheProfile([
    [0, 0],
    [L.rPlatter * 0.72, 0],
    [L.rPlatter, 0.012 * S],
    [L.rPlatter, 0.032 * S],
    [L.rPlatter * 0.94, 0.036 * S],
    [0, 0.036 * S]
  ], 24);
  const platterMesh = makeMesh('juke_platter_base', platterGeo, matChrome);
  platterMesh.position.set(-0.02 * S, deckY - 0.004 * S, bayCenterZ);
  animGroup.add(platterMesh);
  platterGeo.dispose();

  const turntablePivot = markNamedPart(mountPivotAtLocal('turntable_pivot', animGroup, [-0.02 * S, deckY + 0.032 * S, bayCenterZ], {
    role: 'vinyl_turntable',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 33, spinAxis: 'y' }
  }));

  const vinylGeo = makeLatheProfile([
    [0, 0],
    [L.rVinyl, 0],
    [L.rVinyl, 0.010 * S],
    [L.rVinyl * 0.36, 0.012 * S],
    [0, 0.012 * S]
  ], 24);
  const vinylMesh = markNamedPart(makeMesh('juke_vinyl_disc', vinylGeo, matVinyl));
  turntablePivot.add(vinylMesh);
  vinylGeo.dispose();

  const matVinylLabel = makeCanvasDecal('mat_juke_vinyl_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.label;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E2128';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.42, metalness: 0.05, clipCircle: true });
  mountSurfaceDecal('juke_vinyl_label_decal', vinylMesh, matVinylLabel, [L.rVinyl * 0.72, L.rVinyl * 0.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: turntablePivot
  });

  const spindleGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.006 * S, 0.036 * S], [0, 0.042 * S]
  ], 10);
  const spindleMesh = makeMesh('juke_spindle', spindleGeo, matChrome);
  turntablePivot.add(spindleMesh);
  spindleGeo.dispose();

  // Articulated Tonearm (lever_pivot)
  const toneBasePos = [L.bayW * 0.31, deckY + 0.025 * S, bayCenterZ - L.rVinyl * 0.58];
  const tonePostGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.024 * S, 0.058 * S], [0.018 * S, 0.068 * S], [0, 0.068 * S]
  ], 12);
  const tonePost = makeMesh('juke_tonearm_post', tonePostGeo, matChrome);
  tonePost.position.set(toneBasePos[0], deckY - 0.004 * S, toneBasePos[2]);
  animGroup.add(tonePost);
  tonePostGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [toneBasePos[0], deckY + 0.056 * S, toneBasePos[2]], {
    role: 'tonearm_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-24, 18] }
  }));
  const toneArmGeo = makeTaperedTube([
    [0, 0, 0],
    [-0.045 * S, 0.008 * S, 0.065 * S],
    [-0.125 * S, -0.002 * S, 0.135 * S],
    [-0.165 * S, -0.012 * S, 0.155 * S]
  ], [0.008 * S, 0.007 * S, 0.006 * S, 0.005 * S], 10, 8);
  const toneArm = makeMesh('juke_tonearm_wand', toneArmGeo, matChrome);
  leverPivot.add(toneArm);
  toneArmGeo.dispose();

  const headshellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.036 * S, 0.004 * S, 1, 2.8));
  const headshell = makeMesh('juke_tonearm_headshell', headshellGeo, matNeonAlt);
  headshell.position.set(-0.172 * S, -0.014 * S, 0.158 * S);
  headshell.rotation.y = 0.55;
  leverPivot.add(headshell);
  headshellGeo.dispose();

  // 5. Hinged Front Glass Service Door (door_l_pivot)
  const doorW = L.bayW - 0.024 * S;
  const doorH = L.bayH - 0.024 * S;
  const doorFrameT = 0.034 * S;
  const doorDepth = 0.026 * S;
  const doorHingeX = -doorW * 0.5;
  const doorHingeZ = L.bayD * 0.5 + 0.014 * S;

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, bayCenterY, doorHingeZ], {
    role: 'service_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const railVGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorFrameT, doorH, doorDepth, 0.007 * S, 1, 2.8));
  const railHGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW - doorFrameT * 1.6, doorFrameT, doorDepth, 0.007 * S, 1, 2.8));
  const doorLeftRail = makeMesh('juke_door_rail_l', railVGeo, matChrome);
  doorLeftRail.position.set(doorFrameT * 0.5, 0, 0);
  doorOffset.add(doorLeftRail);
  const doorRightRail = makeMesh('juke_door_rail_r', railVGeo, matChrome);
  doorRightRail.position.set(doorW - doorFrameT * 0.5, 0, 0);
  doorOffset.add(doorRightRail);
  const doorTopRail = makeMesh('juke_door_rail_t', railHGeo, matChrome);
  doorTopRail.position.set(doorW * 0.5, doorH * 0.5 - doorFrameT * 0.5, 0);
  doorOffset.add(doorTopRail);
  const doorBotRail = makeMesh('juke_door_rail_b', railHGeo, matChrome);
  doorBotRail.position.set(doorW * 0.5, -doorH * 0.5 + doorFrameT * 0.5, 0);
  doorOffset.add(doorBotRail);
  railVGeo.dispose();
  railHGeo.dispose();

  const glassGeo = makeRoundedBox(doorW - doorFrameT * 1.85, doorH - doorFrameT * 1.85, 0.008 * S, 0.003 * S, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('juke_door_glass', glassGeo, matGlass, false));
  glassMesh.position.set(doorW * 0.5, 0, 0);
  doorOffset.add(glassMesh);
  glassGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.11 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const doorHandle = makeMesh('juke_door_handle', handleGeo, matChrome);
  doorHandle.position.set(doorW - doorFrameT * 0.45, 0, doorDepth * 0.5 + 0.012 * S);
  doorOffset.add(doorHandle);
  handleGeo.dispose();

  // 6. Iconic Semicircular Top Arch & Continuous Neon Bubble-Tube Pilasters
  const archPts = [];
  const archSegs = 16;
  for (let i = 0; i <= archSegs; i++) {
    const a = (i / archSegs) * Math.PI;
    archPts.push([Math.cos(a) * L.rArch, Math.sin(a) * L.archH]);
  }
  const archGeo = makeBeveledExtrude(archPts, L.archD, 0.018 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  });
  const archMesh = markNamedPart(makeMesh('juke_top_arch', archGeo, matWood));
  archMesh.position.set(0, L.yBayTop - 0.006 * S, 0);
  animGroup.add(archMesh);
  archGeo.dispose();

  // Continuous glowing neon arch tube wrapping both sides and top
  const neonPts = [];
  const neonZ = L.cabD * 0.5 - 0.018 * S;
  const neonX = L.cabW * 0.5 + 0.006 * S;
  neonPts.push([-neonX, L.yPlinthTop + 0.03 * S, neonZ]);
  neonPts.push([-neonX, L.yLowerTop, neonZ]);
  neonPts.push([-neonX, L.yBayTop - 0.01 * S, neonZ]);
  for (let i = 1; i < 11; i++) {
    const a = Math.PI - (i / 11) * Math.PI;
    neonPts.push([
      Math.cos(a) * (L.rArch + 0.012 * S),
      L.yBayTop + Math.sin(a) * (L.archH + 0.012 * S),
      neonZ - 0.006 * S
    ]);
  }
  neonPts.push([neonX, L.yBayTop - 0.01 * S, neonZ]);
  neonPts.push([neonX, L.yLowerTop, neonZ]);
  neonPts.push([neonX, L.yPlinthTop + 0.03 * S, neonZ]);

  const neonArchGeo = makeTaperedTube(neonPts, L.rTube, 28, 10, { capEnds: true });
  const neonArchMesh = markNamedPart(makeMesh('juke_neon_arch_tube', neonArchGeo, matNeon, false));
  animGroup.add(neonArchMesh);
  neonArchGeo.dispose();

  // Chrome collar bands along the neon tube pilasters & arch
  const collarGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rTube * 1.28, -0.014 * S],
    [L.rTube * 1.34, 0],
    [L.rTube * 1.28, 0.014 * S],
    [0, 0.014 * S]
  ], 10);
  const collarYList = [L.yPlinthTop + 0.20 * S, L.yPlinthTop + 0.48 * S, L.yWaistTop + 0.22 * S];
  for (const [ci, cy] of collarYList.entries()) {
    for (const sx of [-1, 1]) {
      const col = makeMesh(`juke_tube_collar_${sx > 0 ? 'l' : 'r'}_${ci + 1}`, collarGeo, matChrome);
      col.position.set(sx * neonX, cy, neonZ);
      animGroup.add(col);
    }
  }
  for (const [ai, angDeg] of [45, 90, 135].entries()) {
    const rad = (angDeg * Math.PI) / 180;
    const col = makeMesh(`juke_arch_collar_${ai + 1}`, collarGeo, matChrome);
    col.position.set(
      Math.cos(rad) * (L.rArch + 0.012 * S),
      L.yBayTop + Math.sin(rad) * (L.archH + 0.012 * S),
      neonZ - 0.006 * S
    );
    col.rotation.z = rad;
    animGroup.add(col);
  }
  collarGeo.dispose();

  // 7. Structure Knob: Ornate Winged Chrome Crown & Side Fins
  if (hasTopCrown) {
    const crownFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.18 * S, 0], [0.18 * S, 0],
      [0.12 * S, 0.075 * S], [0, 0.125 * S], [-0.12 * S, 0.075 * S]
    ], 0.056 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
    const crownFin = markNamedPart(makeMesh('juke_top_crown', crownFinGeo, matChrome));
    crownFin.position.set(0, L.yCrownTop - 0.012 * S, 0);
    animGroup.add(crownFin);
    crownFinGeo.dispose();

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const crownGem = makeMesh('juke_crown_gem', crownGemGeo, matNeonAlt, false);
    crownGem.position.set(0, L.yCrownTop + 0.048 * S, 0.034 * S);
    animGroup.add(crownGem);
    crownGemGeo.dispose();

    const wingFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, -0.14 * S], [0.068 * S, -0.07 * S], [0.052 * S, 0.14 * S], [0, 0.11 * S]
    ], 0.058 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
      const fin = makeMesh(`juke_side_fin_${sx > 0 ? 'l' : 'r'}`, wingFinGeo, matChrome);
      fin.position.set(sx * (L.cabW * 0.5 - 0.008 * S), L.yWaistTop + L.bayH * 0.48, -0.02 * S);
      if (sx < 0) fin.rotation.y = Math.PI;
      animGroup.add(fin);
    }
    wingFinGeo.dispose();
  }

  // 8. Back 3/4 & Top-Down Polish (Service Hatch, Louvers, Serial Plate, Coiled Cord)
  const backHatchGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.cabW * 0.68, L.lowerH * 0.72, 0.028 * S, 0.028 * S, 0.016 * S, 0.007 * S, { upAxis: '-z' }));
  const backHatch = markNamedPart(makeMesh('juke_back_hatch', backHatchGeo, matIron));
  backHatch.position.set(0, L.yPlinthTop + L.lowerH * 0.52, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(backHatch);
  backHatchGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.48, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`juke_back_louver_${li + 1}`, louverGeo, matChrome);
    louver.position.set(0, L.yWaistTop + 0.12 * S + li * 0.056 * S, -L.bayD * 0.5 - 0.008 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const matSerialDecal = makeCanvasDecal('mat_juke_serial_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#353B45';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#242933';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL 1957-DLX', w * 0.5, 34, w - 24);
    ctx2d.font = 'bold 13px monospace';
    ctx2d.fillText('115V AC · HI-FI TUBE', w * 0.5, 56, w - 24);
  }, { width: 192, height: 72, roughness: 0.30, metalness: 0.45, transparent: false });
  mountSurfaceDecal('juke_serial_plate', lowerMesh, matSerialDecal, [0.24 * S, 0.09 * S], {
    face: '-z',
    offsetUV: [0, 0.18 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cordPts = [];
  for (let ci = 0; ci <= 14; ci++) {
    const t = (ci / 14) * Math.PI * 2;
    cordPts.push([
      L.cabW * 0.24 + Math.cos(t) * 0.055 * S,
      L.yPlinthTop + 0.14 * S + Math.sin(t) * 0.068 * S,
      -L.cabD * 0.5 - 0.024 * S - (ci % 2) * 0.004 * S
    ]);
  }
  const cordGeo = makeTaperedTube(cordPts, 0.009 * S, 18, 6, { closed: true });
  const cordMesh = makeMesh('juke_power_cord', cordGeo, matIron);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', turntablePivot, [0, 0.016 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.yCrownTop + (hasTopCrown ? 0.115 * S : 0.005 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.cabW * 0.36, L.yWaistTop, L.cabD * 0.5 + 0.025 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_jukebox_body',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}