// Asset: holographic_dancer_billboard | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama + core_pivot (energy_core)
// Massing: Stepped plinth + twin A-frame pylons + deep recessed display + 3D holo-dancer projection

export const meta = {
  id: 'holographic_dancer_billboard',
  name: 'Holographic Dancer Billboard',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'luminaire_signage', 'emissive_toggle', 'customizable_colorway'],
  sceneTags: ['cyberpunk', 'billboard', 'hologram', 'dancer', 'signage', 'neon', 'scifi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top gantry mount for beacon antennas, drones, or rooftop signage extensions',
    slot_1: 'Front plinth power-cell or holo-projector calibration dock'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neon_cyber',
      options: ['neon_cyber', 'sunset_synth', 'emerald_matrix']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    billboardWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 1.8,
      max: 3.2,
      step: 0.2
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 0.85,
      max: 1.95,
      step: 0.1
    },
    hasSideFins: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Neon Cyber Hero',
      values: { colorway: 'neon_cyber', accentColor: '', billboardWidth: 2.4, poleHeight: 1.35, hasSideFins: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Street Totem',
      values: { colorway: 'emerald_matrix', accentColor: '', billboardWidth: 1.8, poleHeight: 0.85, hasSideFins: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Plaza Spectacle',
      values: { colorway: 'sunset_synth', accentColor: '', billboardWidth: 3.2, poleHeight: 1.95, hasSideFins: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Holo Club',
      values: { colorway: 'neon_cyber', accentColor: '#FF3B6B', billboardWidth: 2.6, poleHeight: 1.45, hasSideFins: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Monolith Display',
      values: { colorway: 'sunset_synth', accentColor: '#00E5FF', billboardWidth: 2.8, poleHeight: 1.15, hasSideFins: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'neon_street_kiosk',
    'cyberpunk_traffic_signal',
    'wall_mounted_holo_sign',
    'street_power_junction_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
    makeErodedVortexGeo, makeShockwaveRingGeo, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, makeVfxAlphaGradient, drawCivilizationMotif,
    registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neon_cyber', 'sunset_synth', 'emerald_matrix'], 'neon_cyber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const billboardWidth = clamp(options.billboardWidth, 1.8, 3.2, 2.4);
  const poleHeight = clamp(options.poleHeight, 0.85, 1.95, 1.35);
  const hasSideFins = options.hasSideFins !== undefined ? Boolean(options.hasSideFins) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, billboardWidth, poleHeight, hasSideFins, nightMode, scale: scaleVal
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
    neon_cyber:     { concrete: '#4C535E', hull: '#2B313C', trim: '#3D4758', steel: '#9AA8B8', brass: '#D4A24C', holo: '#00E5FF', neon: '#FF3B6B', screenBg: '#101828' },
    sunset_synth:   { concrete: '#544C57', hull: '#2F2638', trim: '#4A3956', steel: '#A8A2B8', brass: '#E2A84B', holo: '#FF6EC7', neon: '#FF9E2C', screenBg: '#1D1026' },
    emerald_matrix: { concrete: '#485450', hull: '#222F2C', trim: '#334842', steel: '#90ABA2', brass: '#C7A950', holo: '#34F5A8', neon: '#00E5FF', screenBg: '#0B1E1A' }
  };
  const pal = PALETTES[colorway] || PALETTES.neon_cyber;
  const holoHex = resolveHex(accentColor, pal.holo);
  const neonHex = pal.neon;

  const S = scaleVal;
  const plinthW = Math.max(1.38, billboardWidth * 0.62) * S;
  const plinthH = 0.24 * S;
  const plinthD = 0.86 * S;
  const deckH = 0.055 * S;
  const poleH = poleHeight * S;
  const pylonSpanX = Math.max(0.42, billboardWidth * 0.24) * S;
  const boardW = billboardWidth * S;
  const boardH = 1.52 * S;
  const boardD = 0.30 * S;
  const frameBorder = 0.11 * S;
  const recessDepth = 0.10 * S;
  const frameBotY = plinthH + deckH + poleH;
  const frameMidY = frameBotY + boardH * 0.5;
  const frameTopY = frameBotY + boardH;
  const catwalkY = frameBotY - 0.03 * S;
  const catwalkD = 0.42 * S;
  const holoZ = boardD * 0.5 + 0.26 * S;
  const holoBaseY = catwalkY + 0.14 * S;
  const dancerH = boardH * 0.72;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, deckH, poleH, pylonSpanX,
    boardW, boardH, boardD, frameBorder, recessDepth,
    frameBotY, frameMidY, frameTopY, catwalkY, catwalkD,
    holoZ, holoBaseY, dancerH, smooth, hasSideFins
  });

  const matConcrete = makeMat('mat_billboard_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matHull = makeMat('mat_billboard_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.55,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_billboard_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.30, hdrMetalness: 0.65
  });
  const matSteel = makeMat('mat_billboard_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_billboard_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_billboard_glass', 'glass_clear', {
    color: '#A9ECFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.20, depthWrite: false, side: THREE.FrontSide
  });
  const matHoloDancer = makeMat('mat_holo_dancer', 'emissive_core', {
    color: holoHex, roughness: 0.14, metalness: 0.12,
    transparent: true, opacity: 0.84, depthWrite: false,
    emissive: holoHex, emissiveIntensity: nightMode ? 1.45 : 0.45,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.45,
    nightEmissive: holoHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matNeonAccent = makeMat('mat_neon_accent', 'emissive_core', {
    color: neonHex, roughness: 0.16, metalness: 0.10,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.30,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  const matNeonSub = makeMat('mat_neon_sub', 'emissive_core', {
    color: holoHex, roughness: 0.18, metalness: 0.10,
    emissive: holoHex, emissiveIntensity: nightMode ? 1.25 : 0.24,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.24,
    nightEmissive: holoHex, nightEmissiveIntensity: 1.25
  });

  const beamAlphaTex = makeVfxAlphaGradient('vertical_fade', { size: 128, wrap: 'clamp', seed: 19 });
  const matHoloBeam = makeMat('mat_holo_beam', 'emissive_core', {
    color: holoHex, map: beamAlphaTex, roughness: 0.18, metalness: 0.04,
    transparent: true, opacity: nightMode ? 0.34 : 0.18, depthWrite: false,
    side: THREE.DoubleSide,
    emissive: holoHex, emissiveIntensity: nightMode ? 1.10 : 0.35,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.35,
    nightEmissive: holoHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });
  registerMaterialEffect(matHoloBeam, { scrollUV: [0, 0.35], pulseHz: 0.8, pulseAmpRange: [0.85, 1.15] });

  const matScreenDecal = makeCanvasDecal('mat_billboard_screen_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, pal.screenBg);
    grad.addColorStop(0.55, '#19223B');
    grad.addColorStop(1, '#261433');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
      bgColor: 'rgba(0,0,0,0)',
      primaryColor: holoHex,
      accentColor: neonHex,
      transparentBg: true
    });

    ctx2d.strokeStyle = holoHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.fillStyle = neonHex;
    for (let i = 0; i < 12; i++) {
      const barH = 20 + ((i * 29 + 17) % 58);
      ctx2d.fillRect(32 + i * 16, h - 28 - barH, 10, barH);
      ctx2d.fillRect(w - 42 - i * 16, h - 28 - barH, 10, barH);
    }

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NEON PULSE LIVE', w * 0.5, 68, w - 72);

    ctx2d.fillStyle = holoHex;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('HOLO-STAGE // DISTRICT 09', w * 0.5, 98, w - 84);

    ctx2d.fillStyle = 'rgba(255,255,255,0.06)';
    for (let y = 0; y < h; y += 6) {
      ctx2d.fillRect(0, y, w, 2);
    }
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.20, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.22,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
  });

  const matHazardDecal = makeCanvasDecal('mat_billboard_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242933';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 14, h);
      ctx2d.lineTo(x + 14 + h * 0.45, 0);
      ctx2d.lineTo(x + h * 0.45, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(26, 20, w - 52, h - 40);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(26, 20, w - 52, h - 40);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIGH VOLTAGE // 480V', w * 0.5, h * 0.5 + 8, w - 70);
  }, { width: 256, height: 96, transparent: false, roughness: 0.45, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neon_cyber;
    const hHex = rHex(applied.accentColor, p.holo);
    if (matByName.mat_billboard_concrete) matByName.mat_billboard_concrete.color.set(p.concrete);
    if (matByName.mat_billboard_hull) matByName.mat_billboard_hull.color.set(p.hull);
    if (matByName.mat_billboard_trim) matByName.mat_billboard_trim.color.set(p.trim);
    if (matByName.mat_billboard_steel) matByName.mat_billboard_steel.color.set(p.steel);
    if (matByName.mat_billboard_brass) matByName.mat_billboard_brass.color.set(p.brass);
    if (matByName.mat_holo_dancer) {
      matByName.mat_holo_dancer.color.set(hHex);
      setDayEmissive(matByName.mat_holo_dancer, hHex, 0.45);
      setNightEmissive(matByName.mat_holo_dancer, hHex, 1.45);
    }
    if (matByName.mat_holo_beam) {
      matByName.mat_holo_beam.color.set(hHex);
      matByName.mat_holo_beam.opacity = applied.nightMode ? 0.34 : 0.18;
      setDayEmissive(matByName.mat_holo_beam, hHex, 0.35);
      setNightEmissive(matByName.mat_holo_beam, hHex, 1.10);
    }
    if (matByName.mat_neon_accent) {
      matByName.mat_neon_accent.color.set(p.neon);
      setDayEmissive(matByName.mat_neon_accent, p.neon, 0.30);
      setNightEmissive(matByName.mat_neon_accent, p.neon, 1.50);
    }
    if (matByName.mat_neon_sub) {
      matByName.mat_neon_sub.color.set(hHex);
      setDayEmissive(matByName.mat_neon_sub, hHex, 0.24);
      setNightEmissive(matByName.mat_neon_sub, hHex, 1.25);
    }
    if (matByName.mat_billboard_screen_decal) {
      setDayEmissive(matByName.mat_billboard_screen_decal, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_billboard_screen_decal, '#FFFFFF', 0.85);
    }
  });

  // 1. Grounded Plinth & Asymmetric Power Transformer
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, { segments: 2, smoothness: L.smooth, taper: 0.92 });
  const plinthMesh = markNamedPart(makeMesh('billboard_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.86, L.deckH, L.plinthD * 0.82, 0.014 * S, 1, L.smooth));
  const deckMesh = markNamedPart(makeMesh('billboard_base_deck', deckGeo, matHull));
  deckMesh.position.set(0, L.plinthH + L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.036 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.plinthW * 0.37), L.plinthH + L.deckH + 0.008 * S, sz * (L.plinthD * 0.33));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const pwrBoxGeo = makeRecessedPanel(0.34 * S, 0.44 * S, 0.32 * S, 0.032 * S, 0.035 * S, 0.012 * S, { upAxis: '+z' });
  const pwrBox = markNamedPart(makeMesh('power_transformer_unit', pwrBoxGeo, matTrim));
  pwrBox.position.set(-L.plinthW * 0.34, L.plinthH + L.deckH + 0.21 * S, 0.04 * S);
  animGroup.add(pwrBox);
  pwrBoxGeo.dispose();

  const pwrLedGeo = makeRoundedBox(0.16 * S, 0.024 * S, 0.020 * S, 0.005 * S, 1, 2.4);
  const pwrLed = makeMesh('power_status_led', pwrLedGeo, matNeonSub, false);
  pwrLed.position.set(-L.plinthW * 0.34, L.plinthH + L.deckH + 0.33 * S, 0.185 * S);
  animGroup.add(pwrLed);
  pwrLedGeo.dispose();

  const conduitPts = [
    [-L.plinthW * 0.34 + 0.14 * S, L.plinthH + L.deckH + 0.32 * S, 0.02 * S],
    [-L.pylonSpanX - 0.04 * S, L.plinthH + L.deckH + 0.42 * S, -0.02 * S],
    [-L.pylonSpanX, L.plinthH + L.deckH + L.poleH * 0.65, -0.03 * S],
    [-L.pylonSpanX, L.frameBotY + 0.06 * S, -0.04 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, [0.022 * S, 0.022 * S, 0.020 * S, 0.020 * S], lodSeg(14, 8), 8);
  const conduitMesh = makeMesh('power_feed_conduit', conduitGeo, matBrass);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 2. Twin Structural Pylons, Cross-Trusses & Cantilevered Catwalk
  const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.poleH + 0.10 * S, 0.18 * S, 0.020 * S, { segments: 2, smoothness: L.smooth, taper: 0.90 }));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.08 * S, 0.24 * S, 0.014 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pylon = markNamedPart(makeMesh(`support_pylon_${tag}`, pylonGeo, matHull));
    pylon.position.set(sx * L.pylonSpanX, L.plinthH + L.deckH + L.poleH * 0.5, -0.02 * S);
    animGroup.add(pylon);

    const collar = makeMesh(`pylon_collar_${tag}`, collarGeo, matSteel);
    collar.position.set(sx * L.pylonSpanX, L.plinthH + L.deckH + 0.04 * S, -0.02 * S);
    animGroup.add(collar);

    const gusset = makeStrutBetween(`catwalk_gusset_${tag}`,
      [sx * L.pylonSpanX, L.frameBotY - 0.34 * S, 0.05 * S],
      [sx * L.pylonSpanX, L.catwalkY - 0.02 * S, L.boardD * 0.5 + L.catwalkD * 0.68],
      0.026 * S, matSteel, { embed: 0.02 * S, parent: animGroup }
    );
    gusset.name = `catwalk_gusset_${tag}`;
  }
  pylonGeo.dispose(); collarGeo.dispose();

  makeStrutBetween('pylon_cross_brace_1',
    [-L.pylonSpanX, L.plinthH + L.deckH + L.poleH * 0.22, -0.02 * S],
    [L.pylonSpanX, L.plinthH + L.deckH + L.poleH * 0.72, -0.02 * S],
    0.024 * S, matSteel, { embed: 0.02 * S, parent: animGroup }
  );
  makeStrutBetween('pylon_cross_brace_2',
    [L.pylonSpanX, L.plinthH + L.deckH + L.poleH * 0.22, -0.05 * S],
    [-L.pylonSpanX, L.plinthH + L.deckH + L.poleH * 0.72, -0.05 * S],
    0.024 * S, matSteel, { embed: 0.02 * S, parent: animGroup }
  );

  const catwalkGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.88, 0.055 * S, L.catwalkD, 0.012 * S, 1, L.smooth));
  const catwalk = markNamedPart(makeMesh('projector_catwalk_deck', catwalkGeo, matTrim));
  catwalk.position.set(0, L.catwalkY, L.boardD * 0.5 + L.catwalkD * 0.42);
  animGroup.add(catwalk);
  catwalkGeo.dispose();

  const catwalkEdgeGeo = makeRoundedBox(L.boardW * 0.82, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.2);
  const catwalkNeon = makeMesh('catwalk_edge_neon', catwalkEdgeGeo, matNeonAccent, false);
  catwalkNeon.position.set(0, L.catwalkY, L.boardD * 0.5 + L.catwalkD * 0.91);
  animGroup.add(catwalkNeon);
  catwalkEdgeGeo.dispose();

  // 3. Main Recessed Billboard Housing, Screen Decal, Glass & Rear Service Bay
  const boardGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.frameBorder, L.recessDepth, 0.022 * S, { upAxis: '+z' });
  const boardMesh = markNamedPart(makeMesh('billboard_main_frame', boardGeo, matHull));
  boardMesh.position.set(0, L.frameMidY, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const screenW = L.boardW - L.frameBorder * 2.12;
  const screenH = L.boardH - L.frameBorder * 2.12;
  const screenBackingGeo = makeRoundedBox(screenW, screenH, 0.024 * S, 0.006 * S, 1, 2.2);
  const screenBacking = markNamedPart(makeMesh('billboard_screen_panel', screenBackingGeo, matTrim));
  screenBacking.position.set(0, L.frameMidY, L.boardD * 0.5 - L.recessDepth + 0.014 * S);
  animGroup.add(screenBacking);
  screenBackingGeo.dispose();

  mountSurfaceDecal('billboard_screen_graphic', screenBacking, matScreenDecal, [screenW * 0.985, screenH * 0.985], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(screenW * 0.99, screenH * 0.99, 0.010 * S, 0.004 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('billboard_front_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.frameMidY, L.boardD * 0.5 - 0.022 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, L.boardD + 0.036 * S, 0.018 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bumper = makeMesh(`frame_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerGeo, matSteel);
      bumper.position.set(sx * (L.boardW * 0.5 - 0.05 * S), L.frameMidY + sy * (L.boardH * 0.5 - 0.05 * S), 0);
      animGroup.add(bumper);
    }
  }
  cornerGeo.dispose();

  // Rear Service Bay & Cooling Louvers (Back-3/4 Polish)
  const rearBayGeo = makeRecessedPanel(L.boardW * 0.62, L.boardH * 0.58, 0.09 * S, 0.05 * S, 0.04 * S, 0.014 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_service_bay', rearBayGeo, matTrim));
  rearBay.position.set(0, L.frameMidY - 0.06 * S, -L.boardD * 0.5 - 0.035 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.48, 0.032 * S, 0.042 * S, 0.006 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`rear_cooling_louver_${i + 1}`, louverGeo, matSteel);
    louver.position.set(0, L.frameMidY + (0.14 - i * 0.11) * S, -L.boardD * 0.5 - 0.058 * S);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  mountSurfaceDecal('rear_hazard_plate', boardMesh, matHazardDecal, [0.68 * S, 0.22 * S], {
    face: '-z',
    offsetUV: [0, L.boardH * 0.36],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(`rear_frame_brace_${tag}`,
      [sx * L.pylonSpanX, L.frameBotY - 0.42 * S, -0.05 * S],
      [sx * L.pylonSpanX, L.frameMidY + 0.24 * S, -L.boardD * 0.5 - 0.02 * S],
      0.028 * S, matSteel, { embed: 0.025 * S, parent: animGroup }
    );
  }

  // Top Crown Gantry, Vent Grate & Asymmetric Antenna Mast (Top-Down Polish)
  const gantryGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.86, 0.08 * S, 0.18 * S, 0.016 * S, 1, L.smooth));
  const gantryMesh = markNamedPart(makeMesh('top_crown_gantry', gantryGeo, matTrim));
  gantryMesh.position.set(0, L.frameTopY + 0.035 * S, 0.02 * S);
  animGroup.add(gantryMesh);
  gantryGeo.dispose();

  const lensGeo = new THREE.CylinderGeometry(0.036 * S, 0.044 * S, 0.05 * S, 8);
  for (const [idx, lx] of [-L.boardW * 0.26, 0, L.boardW * 0.26].entries()) {
    const pod = makeMesh(`top_emitter_pod_${idx + 1}`, lensGeo, matBrass);
    pod.position.set(lx, L.frameTopY + 0.075 * S, 0.04 * S);
    animGroup.add(pod);
  }
  lensGeo.dispose();

  const mastBaseGeo = makeRoundedBox(0.11 * S, 0.12 * S, 0.11 * S, 0.014 * S, 1, 2.4);
  const mastBase = makeMesh('antenna_mast_base', mastBaseGeo, matSteel);
  mastBase.position.set(L.boardW * 0.36, L.frameTopY + 0.10 * S, -0.03 * S);
  animGroup.add(mastBase);
  mastBaseGeo.dispose();

  const mastTip = makeStrutBetween('comm_antenna_mast',
    [L.boardW * 0.36, L.frameTopY + 0.12 * S, -0.03 * S],
    [L.boardW * 0.36, L.frameTopY + 0.62 * S, -0.03 * S],
    [0.022 * S, 0.008 * S], matSteel, { embed: 0.02 * S, parent: animGroup }
  );
  mastTip.name = 'comm_antenna_mast';

  const beaconGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, seed: 5 });
  const beaconMesh = makeMesh('antenna_beacon_bulb', beaconGeo, matNeonAccent, false);
  beaconMesh.position.set(L.boardW * 0.36, L.frameTopY + 0.63 * S, -0.03 * S);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  // 4. Physical Holo-Emitter Dish & 3D Holographic Dancer (core_pivot)
  const dishProfile = [
    [0, 0],
    [0.18 * S, 0],
    [0.24 * S, 0.045 * S],
    [0.22 * S, 0.095 * S],
    [0.15 * S, 0.11 * S],
    [0, 0.085 * S]
  ];
  const dishGeo = makeLatheProfile(dishProfile, lodSeg(20, 12));
  const dishMesh = markNamedPart(makeMesh('holo_emitter_dish', dishGeo, matBrass));
  dishMesh.position.set(0, L.catwalkY + 0.015 * S, L.holoZ);
  animGroup.add(dishMesh);
  dishGeo.dispose();

  const emitterLensGeo = new THREE.CylinderGeometry(0.13 * S, 0.14 * S, 0.026 * S, lodSeg(16, 10));
  const emitterLens = makeMesh('holo_emitter_lens', emitterLensGeo, matNeonSub, false);
  emitterLens.position.set(0, L.catwalkY + 0.105 * S, L.holoZ);
  animGroup.add(emitterLens);
  emitterLensGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.holoBaseY, L.holoZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.025, bobHz: 0.7 }
  }));

  const beamGeo = makeErodedVortexGeo(0.13 * S, 0.40 * S, L.dancerH * 1.06, {
    radialSeg: lodSeg(20, 12), heightSeg: 8, twistTurns: 0.35, waistPinch: 0.88, vfxFadeEnds: true
  });
  const beamMesh = makeMesh('holo_projection_cone', beamGeo, matHoloBeam, false);
  beamMesh.position.set(0, L.dancerH * 0.50, 0);
  beamMesh.userData.allowFloat = true;
  corePivot.add(beamMesh);
  beamGeo.dispose();

  // Sculpted 3D Holographic Dancer in Dynamic Arabesque / Pop-Idol Pirouette
  const hD = L.dancerH;
  const skirtProfile = [
    [0, 0.0],
    [0.24 * hD, 0.02 * hD],
    [0.20 * hD, 0.10 * hD],
    [0.10 * hD, 0.20 * hD],
    [0, 0.22 * hD]
  ];
  const skirtGeo = makeLatheProfile(skirtProfile, lodSeg(18, 12));
  const dancerSkirt = markNamedPart(makeMesh('holo_dancer_skirt', skirtGeo, matHoloDancer, false));
  dancerSkirt.position.set(0, 0.34 * hD, 0);
  dancerSkirt.userData.allowFloat = true;
  corePivot.add(dancerSkirt);
  skirtGeo.dispose();

  const torsoProfile = [
    [0, 0.0],
    [0.095 * hD, 0.02 * hD],
    [0.068 * hD, 0.10 * hD],
    [0.108 * hD, 0.22 * hD],
    [0.075 * hD, 0.27 * hD],
    [0.036 * hD, 0.30 * hD],
    [0, 0.31 * hD]
  ];
  const torsoGeo = makeLatheProfile(torsoProfile, lodSeg(16, 10));
  const dancerTorso = markNamedPart(makeMesh('holo_dancer_torso', torsoGeo, matHoloDancer, false));
  dancerTorso.position.set(0, 0.50 * hD, 0);
  dancerTorso.userData.allowFloat = true;
  corePivot.add(dancerTorso);
  torsoGeo.dispose();

  const headGeo = makeSmoothBlob(0.088 * hD, { wSeg: 12, hSeg: 10, amp: 0.03, freq: 2.0, scaleX: 0.92, scaleY: 1.06, scaleZ: 0.94, seed: 11 });
  const dancerHead = markNamedPart(makeMesh('holo_dancer_head', headGeo, matHoloDancer, false));
  dancerHead.position.set(0, 0.87 * hD, 0.015 * hD);
  dancerHead.userData.allowFloat = true;
  corePivot.add(dancerHead);
  headGeo.dispose();

  const hairPtsL = [
    [0.055 * hD, 0.90 * hD, -0.02 * hD],
    [0.14 * hD, 0.86 * hD, -0.09 * hD],
    [0.21 * hD, 0.72 * hD, -0.14 * hD],
    [0.18 * hD, 0.56 * hD, -0.18 * hD]
  ];
  const hairPtsR = [
    [-0.055 * hD, 0.90 * hD, -0.02 * hD],
    [-0.13 * hD, 0.88 * hD, -0.08 * hD],
    [-0.22 * hD, 0.76 * hD, -0.12 * hD],
    [-0.25 * hD, 0.62 * hD, -0.15 * hD]
  ];
  for (const [tag, pts] of [['l', hairPtsL], ['r', hairPtsR]]) {
    const hGeo = makeTaperedTube(pts, [0.038 * hD, 0.044 * hD, 0.030 * hD, 0.008 * hD], 12, 8, { profile: 'ribbon', aspect: 1.4 });
    const hMesh = makeMesh(`holo_dancer_hair_${tag}`, hGeo, matHoloDancer, false);
    hMesh.userData.allowFloat = true;
    corePivot.add(hMesh);
    hGeo.dispose();
  }

  const armPtsL = [
    [0.095 * hD, 0.73 * hD, 0.0],
    [0.19 * hD, 0.84 * hD, 0.05 * hD],
    [0.15 * hD, 0.99 * hD, 0.08 * hD],
    [0.05 * hD, 1.07 * hD, 0.06 * hD]
  ];
  const armPtsR = [
    [-0.095 * hD, 0.73 * hD, 0.0],
    [-0.21 * hD, 0.71 * hD, 0.06 * hD],
    [-0.31 * hD, 0.76 * hD, 0.12 * hD],
    [-0.36 * hD, 0.80 * hD, 0.15 * hD]
  ];
  for (const [tag, pts] of [['l', armPtsL], ['r', armPtsR]]) {
    const aGeo = makeTaperedTube(pts, [0.034 * hD, 0.028 * hD, 0.022 * hD, 0.015 * hD], 12, 8);
    const aMesh = makeMesh(`holo_dancer_arm_${tag}`, aGeo, matHoloDancer, false);
    aMesh.userData.allowFloat = true;
    corePivot.add(aMesh);
    aGeo.dispose();
  }

  const legStandPts = [
    [0.035 * hD, 0.44 * hD, 0.0],
    [0.030 * hD, 0.26 * hD, 0.02 * hD],
    [0.012 * hD, 0.08 * hD, 0.0]
  ];
  const legLiftPts = [
    [-0.045 * hD, 0.44 * hD, -0.01 * hD],
    [-0.14 * hD, 0.34 * hD, -0.14 * hD],
    [-0.19 * hD, 0.42 * hD, -0.28 * hD]
  ];
  for (const [tag, pts] of [['stand', legStandPts], ['lift', legLiftPts]]) {
    const lGeo = makeTaperedTube(pts, [0.046 * hD, 0.034 * hD, 0.018 * hD], 10, 8);
    const lMesh = makeMesh(`holo_dancer_leg_${tag}`, lGeo, matHoloDancer, false);
    lMesh.userData.allowFloat = true;
    corePivot.add(lMesh);
    lGeo.dispose();
  }

  const ringGeo1 = makeShockwaveRingGeo(0.24 * hD, 0.28 * hD, 0.025 * hD, { radialSeg: lodSeg(24, 14), ringSeg: 2 });
  const holoRing1 = makeMesh('holo_orbit_ring_lower', ringGeo1, matNeonAccent, false);
  holoRing1.position.set(0, 0.24 * hD, 0);
  holoRing1.rotation.set(0.22, 0, -0.16);
  holoRing1.userData.allowFloat = true;
  corePivot.add(holoRing1);
  ringGeo1.dispose();

  const ringGeo2 = makeShockwaveRingGeo(0.29 * hD, 0.32 * hD, 0.020 * hD, { radialSeg: lodSeg(24, 14), ringSeg: 2 });
  const holoRing2 = makeMesh('holo_orbit_ring_upper', ringGeo2, matHoloDancer, false);
  holoRing2.position.set(0, 0.64 * hD, 0);
  holoRing2.rotation.set(-0.26, 0.4, 0.18);
  holoRing2.userData.allowFloat = true;
  corePivot.add(holoRing2);
  ringGeo2.dispose();

  // 5. Optional Side Neon Wing Fins & Overhead Floodlights (Structure Knob)
  if (L.hasSideFins) {
    const finPts = [
      [0, -0.58 * S],
      [0.24 * S, -0.44 * S],
      [0.32 * S, 0.38 * S],
      [0.14 * S, 0.58 * S],
      [0, 0.52 * S]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.075 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 }));
    const finBarGeo = makeRoundedBox(0.026 * S, 0.86 * S, 0.030 * S, 0.006 * S, 1, 2.2);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const finX = sx * (L.boardW * 0.5 + 0.09 * S);
      const fin = markNamedPart(makeMesh(`cyber_side_fin_${tag}`, finGeo, matTrim));
      fin.position.set(finX, L.frameMidY, 0.02 * S);
      if (sx < 0) fin.rotation.y = Math.PI;
      animGroup.add(fin);

      const bar = makeMesh(`side_fin_neon_${tag}`, finBarGeo, matNeonAccent, false);
      bar.position.set(sx * (L.boardW * 0.5 + 0.28 * S), L.frameMidY, 0.065 * S);
      animGroup.add(bar);

      makeStrutBetween(`fin_mount_top_${tag}`,
        [sx * (L.boardW * 0.5 - 0.02 * S), L.frameMidY + 0.34 * S, 0.02 * S],
        [sx * (L.boardW * 0.5 + 0.14 * S), L.frameMidY + 0.34 * S, 0.02 * S],
        0.026 * S, matSteel, { embed: 0.02 * S, parent: animGroup }
      );
      makeStrutBetween(`fin_mount_bot_${tag}`,
        [sx * (L.boardW * 0.5 - 0.02 * S), L.frameMidY - 0.34 * S, 0.02 * S],
        [sx * (L.boardW * 0.5 + 0.14 * S), L.frameMidY - 0.34 * S, 0.02 * S],
        0.026 * S, matSteel, { embed: 0.02 * S, parent: animGroup }
      );
    }
    finGeo.dispose(); finBarGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.08 * S, 0.22 * S, 0.014 * S, 1, L.smooth));
    const lampLensGeo = makeRoundedBox(0.11 * S, 0.020 * S, 0.10 * S, 0.004 * S, 1, 2.0);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lx = sx * (L.boardW * 0.30);
      makeStrutBetween(`floodlight_arm_${tag}`,
        [lx, L.frameTopY + 0.04 * S, 0.04 * S],
        [lx, L.frameTopY + 0.15 * S, 0.34 * S],
        0.018 * S, matSteel, { embed: 0.02 * S, parent: animGroup }
      );
      const hood = makeMesh(`top_floodlight_${tag}`, hoodGeo, matHull);
      hood.position.set(lx, L.frameTopY + 0.15 * S, 0.36 * S);
      hood.rotation.x = 0.42;
      animGroup.add(hood);

      const lamp = makeMesh(`top_floodlight_lens_${tag}`, lampLensGeo, matNeonSub, false);
      lamp.position.set(lx, L.frameTopY + 0.118 * S, 0.375 * S);
      lamp.rotation.x = 0.42;
      animGroup.add(lamp);
    }
    hoodGeo.dispose(); lampLensGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.frameTopY + 0.08 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.26, L.plinthH + L.deckH, L.plinthD * 0.24], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, deckMesh, pwrBox], {
    name: 'col_billboard_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([boardMesh, catwalk, gantryMesh], {
    name: 'col_billboard_frame',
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