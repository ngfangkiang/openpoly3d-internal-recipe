// Asset: vinyl_record_deck | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Direct-drive vinyl turntable with spinning platter, S-tonearm, pitch slider & hinged dust cover
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'vinyl_record_deck',
  name: 'Vinyl Record Deck',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_audio', 'customizable_colorway'],
  sceneTags: ['retro', 'turntable', 'vinyl', 'record', 'dj', 'music', 'audio', 'hi_fi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the spinning platter for swapping vinyl records or tabletop props',
    top_stack: 'Top surface of the hinged dust cover for stacking sleeves or small accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_walnut',
      options: ['studio_walnut', 'club_obsidian', 'silver_hi_fi']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.46,
      max: 0.64,
      step: 0.02
    },
    hasDustCover: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Walnut Deck',
      values: { colorway: 'studio_walnut', accentColor: '', deckWidth: 0.54, hasDustCover: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Hi-Fi',
      values: { colorway: 'silver_hi_fi', accentColor: '', deckWidth: 0.46, hasDustCover: true, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Audiophile Console',
      values: { colorway: 'studio_walnut', accentColor: '#FF9E2C', deckWidth: 0.64, hasDustCover: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Club Night Booth Deck',
      values: { colorway: 'club_obsidian', accentColor: '#00E5FF', deckWidth: 0.56, hasDustCover: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open DJ Battle Deck',
      values: { colorway: 'club_obsidian', accentColor: '#FF3B6B', deckWidth: 0.58, hasDustCover: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_vinyl_crate',
    'retro_dj_mixer',
    'studio_monitor_speaker',
    'cassette_boombox'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_walnut', 'club_obsidian', 'silver_hi_fi'], 'studio_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.46, 0.64, 0.54);
  const hasDustCover = options.hasDustCover !== undefined ? Boolean(options.hasDustCover) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckWidth, hasDustCover, openAmount, nightMode, scale: scaleVal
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
    studio_walnut: {
      plinth: '#8A5630',
      deckPlate: '#C6CED8',
      subBase: '#2A2E35',
      trim: '#D4A24C',
      chrome: '#CBD4DF',
      vinyl: '#1D2026',
      label: '#E85D4A',
      glass: '#CBE6F5',
      glow: '#FF9E2C'
    },
    club_obsidian: {
      plinth: '#2A2F38',
      deckPlate: '#3A414D',
      subBase: '#1C2027',
      trim: '#9AA6B5',
      chrome: '#D2DAE4',
      vinyl: '#16181D',
      label: '#00B8D4',
      glass: '#B8D8EE',
      glow: '#00E5FF'
    },
    silver_hi_fi: {
      plinth: '#BFC8D2',
      deckPlate: '#DCE2E9',
      subBase: '#333942',
      trim: '#4A525E',
      chrome: '#E2E8F0',
      vinyl: '#1B1E24',
      label: '#D4A24C',
      glass: '#D6ECFA',
      glow: '#FF4E50'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = deckWidth * S;
  const plinthD = Math.max(0.39, deckWidth * 0.78) * S;
  const footH = 0.024 * S;
  const subBaseH = 0.024 * S;
  const plinthH = 0.062 * S;
  const plateH = 0.010 * S;
  const plinthBotY = footH + subBaseH - 0.004 * S;
  const deckTopY = plinthBotY + plinthH + plateH;

  const rPlatter = Math.min(plinthD * 0.41, plinthW * 0.345);
  const platterX = -plinthW * 0.105;
  const platterZ = 0.004 * S;
  const platterH = 0.022 * S;
  const rVinyl = rPlatter * 0.945;
  const rLabel = rVinyl * 0.35;
  const rSpindle = 0.006 * S;
  const rFoot = 0.026 * S;
  const rGimbal = 0.036 * S;
  const rAdapter = 0.022 * S;

  const armPivotX = plinthW * 0.315;
  const armPivotZ = -plinthD * 0.24;
  const pitchX = plinthW * 0.415;
  const pitchZ = plinthD * 0.14;
  const pitchLen = plinthD * 0.36;

  const lidHingeY = deckTopY + 0.004 * S;
  const lidHingeZ = -plinthD * 0.485;
  const coverW = plinthW - 0.016 * S;
  const coverD = plinthD - 0.020 * S;
  const coverH = 0.090 * S;
  const coverWall = 0.007 * S;

  const L = strictLayout({
    S, plinthW, plinthD, footH, subBaseH, plinthH, plateH, plinthBotY, deckTopY,
    rPlatter, platterX, platterZ, platterH, rVinyl, rLabel, rSpindle, rFoot, rGimbal, rAdapter,
    armPivotX, armPivotZ, pitchX, pitchZ, pitchLen,
    lidHingeY, lidHingeZ, coverW, coverD, coverH, coverWall
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);
  const plinthSlot = colorway === 'studio_walnut' ? 'wood_natural' : 'primary_surface';
  const matPlinth = makeMat('mat_deck_plinth', plinthSlot, {
    color: pal.plinth,
    roughness: colorway === 'studio_walnut' ? 0.72 : 0.46,
    metalness: colorway === 'studio_walnut' ? 0.03 : 0.24,
    microTexture: true,
    microKind: colorway === 'studio_walnut' ? 'wood' : 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matDeckPlate = makeMat('mat_deck_plate', 'secondary_trim', {
    color: pal.deckPlate,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matSubBase = makeMat('mat_deck_subbase', 'secondary_trim', {
    color: pal.subBase,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matTrim = makeMat('mat_deck_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_deck_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matVinyl = makeMat('mat_vinyl_disc', 'primary_surface', {
    color: pal.vinyl,
    roughness: 0.16,
    metalness: 0.12,
    clearcoat: 0.65,
    clearcoatRoughness: 0.14
  });
  const matGlass = makeMat('mat_dust_cover_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.28,
    depthWrite: false
  });
  const matGlow = makeMat('mat_deck_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matRcaRed = makeMat('mat_rca_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.42, metalness: 0.08 });
  const matRcaWhite = makeMat('mat_rca_white', 'cloth_accent', { color: '#EEF2F6', roughness: 0.42, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_deck_plinth) matByName.mat_deck_plinth.color.set(p.plinth);
    if (matByName.mat_deck_plate) matByName.mat_deck_plate.color.set(p.deckPlate);
    if (matByName.mat_deck_subbase) matByName.mat_deck_subbase.color.set(p.subBase);
    if (matByName.mat_deck_trim) matByName.mat_deck_trim.color.set(p.trim);
    if (matByName.mat_deck_chrome) matByName.mat_deck_chrome.color.set(p.chrome);
    if (matByName.mat_dust_cover_glass) matByName.mat_dust_cover_glass.color.set(p.glass);
    if (matByName.mat_deck_led) {
      matByName.mat_deck_led.color.set(gHex);
      setDayEmissive(matByName.mat_deck_led, gHex, 0.25);
      setNightEmissive(matByName.mat_deck_led, gHex, 1.55);
    }
  });

  // 1. Isolation Feet & Acoustic Sub-Base
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, L.footH * 0.25],
    [L.rFoot * 0.86, L.footH * 0.48],
    [L.rFoot * 0.98, L.footH * 0.72],
    [L.rFoot * 0.78, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 18);
  const footRingGeo = makeLatheProfile([
    [L.rFoot * 0.88, L.footH * 0.56],
    [L.rFoot * 1.03, L.footH * 0.56],
    [L.rFoot * 1.03, L.footH * 0.76],
    [L.rFoot * 0.88, L.footH * 0.76]
  ], 18);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.plinthW * 0.5 - 0.056 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.052 * S);
      const foot = makeMesh(`deck_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSubBase);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      const ring = makeMesh(`deck_foot_ring_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footRingGeo, matTrim);
      ring.position.set(fx, 0, fz);
      animGroup.add(ring);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  const subBaseGeo = makeRoundedBox(L.plinthW - 0.022 * S, L.subBaseH, L.plinthD - 0.022 * S, 0.010 * S, 2, smoothVal, 0.96);
  const subBaseMesh = markNamedPart(makeMesh('deck_sub_base', subBaseGeo, matSubBase));
  subBaseMesh.position.set(0, L.footH + L.subBaseH * 0.5 - 0.002 * S, 0);
  animGroup.add(subBaseMesh);
  subBaseGeo.dispose();

  // 2. Main Plinth Cabinet & Brushed Top Deck Plate
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, smoothVal));
  const plinthMesh = markNamedPart(makeMesh('deck_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthBotY + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.024 * S, L.plateH, L.plinthD - 0.024 * S, 0.005 * S, 2, 2.5));
  const plateMesh = markNamedPart(makeMesh('deck_top_plate', plateGeo, matDeckPlate));
  plateMesh.position.set(0, L.plinthBotY + L.plinthH + L.plateH * 0.5, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  // Front Model Badge & Stereo VU Strip Decal (+Z)
  const matFrontBadge = makeCanvasDecal('mat_deck_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP-1200 MKII', 22, h * 0.5, w * 0.52);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('DIRECT DRIVE', w - 20, h * 0.5, w * 0.36);
  }, { width: 512, height: 64, roughness: 0.28, metalness: 0.32 });
  mountSurfaceDecal('deck_front_badge', plinthMesh, matFrontBadge, [L.plinthW * 0.42, L.plinthH * 0.42], {
    face: '+z',
    offsetUV: [-L.plinthW * 0.14, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 Polish: Recessed Rear RCA / Power I/O Bay (-Z)
  const ioW = L.plinthW * 0.46;
  const ioH = L.plinthH * 0.64;
  const ioD = 0.018 * S;
  const ioGeo = makeRecessedPanel(ioW, ioH, ioD, 0.008 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const ioBay = markNamedPart(makeMesh('deck_rear_io_bay', ioGeo, matSubBase));
  ioBay.position.set(-L.plinthW * 0.12, L.plinthBotY + L.plinthH * 0.48, -L.plinthD * 0.5 - 0.004 * S);
  animGroup.add(ioBay);
  ioGeo.dispose();

  const rcaGeo = makeLatheProfile([
    [0, 0], [0.0075 * S, 0], [0.0075 * S, 0.012 * S], [0.0055 * S, 0.012 * S], [0.0055 * S, 0.018 * S], [0, 0.018 * S]
  ], 12);
  const rcaL = makeMesh('deck_rca_left', rcaGeo, matRcaWhite);
  rcaL.rotation.x = -Math.PI * 0.5;
  rcaL.position.set(-L.plinthW * 0.24, L.plinthBotY + L.plinthH * 0.48, -L.plinthD * 0.5 - 0.006 * S);
  animGroup.add(rcaL);

  const rcaR = makeMesh('deck_rca_right', rcaGeo, matRcaRed);
  rcaR.rotation.x = -Math.PI * 0.5;
  rcaR.position.set(-L.plinthW * 0.19, L.plinthBotY + L.plinthH * 0.48, -L.plinthD * 0.5 - 0.006 * S);
  animGroup.add(rcaR);
  rcaGeo.dispose();

  const gndGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.008 * S, 0.008 * S], [0.008 * S, 0.015 * S], [0, 0.015 * S]
  ], 10);
  const gndPost = makeMesh('deck_gnd_terminal', gndGeo, matTrim);
  gndPost.rotation.x = -Math.PI * 0.5;
  gndPost.position.set(-L.plinthW * 0.13, L.plinthBotY + L.plinthH * 0.48, -L.plinthD * 0.5 - 0.006 * S);
  animGroup.add(gndPost);
  gndGeo.dispose();

  const iecGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const iecPlug = makeMesh('deck_ac_socket', iecGeo, matChrome);
  iecPlug.position.set(-L.plinthW * 0.01, L.plinthBotY + L.plinthH * 0.48, -L.plinthD * 0.5 - 0.008 * S);
  animGroup.add(iecPlug);
  iecGeo.dispose();

  const matRearSpec = makeCanvasDecal('mat_deck_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B5';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('QUARTZ LOCK · 33/45 RPM', w * 0.5, h * 0.36, w - 24);
    ctx2d.fillStyle = '#9AA6B5';
    ctx2d.font = '15px sans-serif';
    ctx2d.fillText('PHONO OUT L/R · GND · AC 100-240V', w * 0.5, h * 0.68, w - 24);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('deck_rear_spec_plate', plinthMesh, matRearSpec, [L.plinthW * 0.32, L.plinthH * 0.52], {
    face: '-z',
    offsetUV: [-L.plinthW * 0.28, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Platter Rim Collar & Spinning Platter Pivot (33.3 RPM)
  const wellRimGeo = makeLatheProfile([
    [L.rPlatter * 0.96, 0],
    [L.rPlatter * 1.035, 0],
    [L.rPlatter * 1.035, 0.007 * S],
    [L.rPlatter * 0.99, 0.010 * S],
    [L.rPlatter * 0.96, 0.007 * S]
  ], 36);
  const wellRim = makeMesh('deck_platter_rim', wellRimGeo, matSubBase);
  wellRim.position.set(L.platterX, L.deckTopY - 0.002 * S, L.platterZ);
  animGroup.add(wellRim);
  wellRimGeo.dispose();

  const platterPivot = markNamedPart(mountPivotAtLocal('platter_pivot', animGroup, [L.platterX, L.deckTopY, L.platterZ], {
    role: 'turntable_platter',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 33.3, spinAxis: 'y' }
  }));

  const platterGeo = makeLatheProfile([
    [0, 0],
    [L.rPlatter, 0],
    [L.rPlatter, L.platterH * 0.32],
    [L.rPlatter * 0.975, L.platterH * 0.88],
    [L.rPlatter * 0.94, L.platterH],
    [0, L.platterH]
  ], 40);
  const platterMesh = markNamedPart(makeMesh('turntable_platter', platterGeo, matChrome));
  platterPivot.add(platterMesh);
  platterGeo.dispose();

  const strobeBandGeo = makeLatheProfile([
    [L.rPlatter * 0.986, L.platterH * 0.34],
    [L.rPlatter * 1.004, L.platterH * 0.38],
    [L.rPlatter * 1.004, L.platterH * 0.72],
    [L.rPlatter * 0.986, L.platterH * 0.76]
  ], 36);
  const strobeBand = makeMesh('platter_strobe_band', strobeBandGeo, matSubBase);
  platterPivot.add(strobeBand);
  strobeBandGeo.dispose();

  const slipmatGeo = makeLatheProfile([
    [0, L.platterH - 0.001 * S],
    [L.rVinyl * 0.99, L.platterH - 0.001 * S],
    [L.rVinyl * 0.99, L.platterH + 0.004 * S],
    [0, L.platterH + 0.004 * S]
  ], 36);
  const slipmat = makeMesh('platter_slipmat', slipmatGeo, matSubBase);
  platterPivot.add(slipmat);
  slipmatGeo.dispose();

  const vinylY0 = L.platterH + 0.003 * S;
  const vinylTopY = vinylY0 + 0.005 * S;
  const vinylGeo = makeLatheProfile([
    [0, vinylY0],
    [L.rVinyl, vinylY0],
    [L.rVinyl, vinylTopY + 0.0012 * S],
    [L.rVinyl * 0.95, vinylTopY],
    [L.rLabel * 1.04, vinylTopY],
    [L.rLabel, vinylTopY + 0.0014 * S],
    [0, vinylTopY + 0.0014 * S]
  ], 44);
  const vinylMesh = markNamedPart(makeMesh('vinyl_record_disc', vinylGeo, matVinyl));
  platterPivot.add(vinylMesh);
  vinylGeo.dispose();

  const matVinylLabel = makeCanvasDecal('mat_vinyl_record_label', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.49;
    ctx2d.fillStyle = pal.label;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.label;
    ctx2d.fillRect(0, cy - r * 0.24, w, r * 0.48);
    ctx2d.fillStyle = '#1D2026';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIDE A', cx, cy - r * 0.52, w * 0.65);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('OPENPOLY', cx, cy, w * 0.78);
    ctx2d.fillStyle = '#1D2026';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('33 1/3 RPM · STEREO', cx, cy + r * 0.52, w * 0.72);
    ctx2d.fillStyle = '#1D2026';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.52, metalness: 0.04 });

  mountSurfaceDecal('vinyl_center_label', vinylMesh, matVinylLabel, [L.rLabel * 1.82, L.rLabel * 1.82], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: platterPivot
  });

  const spindleGeo = makeLatheProfile([
    [0, vinylTopY],
    [L.rSpindle * 1.4, vinylTopY],
    [L.rSpindle, vinylTopY + 0.004 * S],
    [L.rSpindle * 0.92, vinylTopY + 0.018 * S],
    [L.rSpindle * 0.52, vinylTopY + 0.023 * S],
    [0, vinylTopY + 0.024 * S]
  ], 14);
  const spindleMesh = markNamedPart(makeMesh('platter_center_spindle', spindleGeo, matChrome));
  platterPivot.add(spindleMesh);
  spindleGeo.dispose();

  // 4. Front-Left Controls (Start/Stop, 33/45 RPM, Strobe Tower) & 45 RPM Brass Adapter
  const startBezelGeo = makeRoundedBox(0.052 * S, 0.010 * S, 0.040 * S, 0.004 * S, 1, 2.5);
  const startBezel = makeMesh('deck_start_bezel', startBezelGeo, matSubBase);
  startBezel.position.set(-L.plinthW * 0.39, L.deckTopY + 0.004 * S, L.plinthD * 0.36);
  animGroup.add(startBezel);
  startBezelGeo.dispose();

  const startBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.012 * S, 0.030 * S, 0.004 * S, 1, 2.6));
  const startBtn = markNamedPart(makeMesh('deck_start_button', startBtnGeo, matChrome));
  startBtn.position.set(-L.plinthW * 0.39, L.deckTopY + 0.009 * S, L.plinthD * 0.36);
  animGroup.add(startBtn);
  startBtnGeo.dispose();

  const speedBtnGeo = makeRoundedBox(0.022 * S, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const ledPipGeo = makeRoundedBox(0.012 * S, 0.005 * S, 0.005 * S, 0.002 * S, 1, 2.4);
  for (const [idx, sx] of [[33, -L.plinthW * 0.305], [45, -L.plinthW * 0.250]]) {
    const sb = makeMesh(`deck_rpm_${idx}_btn`, speedBtnGeo, matSubBase);
    sb.position.set(sx, L.deckTopY + 0.004 * S, L.plinthD * 0.395);
    animGroup.add(sb);
    const pip = makeMesh(`deck_rpm_${idx}_led`, ledPipGeo, idx === 33 ? matGlow : matTrim, false);
    pip.position.set(sx, L.deckTopY + 0.008 * S, L.plinthD * 0.395);
    animGroup.add(pip);
  }
  speedBtnGeo.dispose();
  ledPipGeo.dispose();

  // Strobe Power Tower & Target Lamp (Front-Left of Platter)
  const strobeTowerGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.015 * S, 0.024 * S], [0.012 * S, 0.030 * S], [0, 0.030 * S]
  ], 16);
  const strobeTower = markNamedPart(makeMesh('deck_strobe_tower', strobeTowerGeo, matSubBase));
  strobeTower.position.set(-L.plinthW * 0.40, L.deckTopY - 0.002 * S, L.plinthD * 0.21);
  animGroup.add(strobeTower);
  strobeTowerGeo.dispose();

  const strobeLensGeo = makeRoundedBox(0.010 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const strobeLens = makeMesh('deck_strobe_led', strobeLensGeo, matGlow, false);
  strobeLens.position.set(-L.plinthW * 0.376, L.deckTopY + 0.017 * S, L.plinthD * 0.195);
  strobeLens.rotation.y = 0.45;
  animGroup.add(strobeLens);
  strobeLensGeo.dispose();

  // Back-Left 45 RPM Brass Adapter Puck (Asymmetric Focal Accent)
  const adapterGeo = makeLatheProfile([
    [0, 0],
    [L.rAdapter, 0],
    [L.rAdapter, 0.010 * S],
    [L.rAdapter * 0.85, 0.013 * S],
    [L.rAdapter * 0.38, 0.013 * S],
    [L.rAdapter * 0.36, 0.004 * S],
    [0, 0.004 * S]
  ], 20);
  const adapterPuck = markNamedPart(makeMesh('deck_45rpm_adapter', adapterGeo, matTrim));
  adapterPuck.position.set(-L.plinthW * 0.39, L.deckTopY - 0.001 * S, -L.plinthD * 0.35);
  animGroup.add(adapterPuck);
  adapterGeo.dispose();

  // 5. Articulated S-Shaped Tonearm Assembly (`tonearm_pivot`)
  const gimbalBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rGimbal * 1.18, 0],
    [L.rGimbal * 1.14, 0.012 * S],
    [L.rGimbal * 0.92, 0.018 * S],
    [L.rGimbal * 0.86, 0.024 * S],
    [0, 0.024 * S]
  ], 24);
  const gimbalBase = markNamedPart(makeMesh('tonearm_gimbal_base', gimbalBaseGeo, matSubBase));
  gimbalBase.position.set(L.armPivotX, L.deckTopY - 0.002 * S, L.armPivotZ);
  animGroup.add(gimbalBase);
  gimbalBaseGeo.dispose();

  const antiSkateGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.012 * S], [0.009 * S, 0.014 * S], [0, 0.014 * S]
  ], 14);
  const antiSkate = makeMesh('tonearm_antiskate_dial', antiSkateGeo, matTrim);
  antiSkate.position.set(L.armPivotX + L.rGimbal * 0.86, L.deckTopY + 0.008 * S, L.armPivotZ + L.rGimbal * 0.56);
  animGroup.add(antiSkate);
  antiSkateGeo.dispose();

  const restPostGeo = makeLatheProfile([
    [0, 0], [0.007 * S, 0], [0.005 * S, 0.036 * S], [0.009 * S, 0.042 * S], [0, 0.042 * S]
  ], 12);
  const restPost = makeMesh('tonearm_rest_post', restPostGeo, matSubBase);
  restPost.position.set(L.armPivotX - 0.024 * S, L.deckTopY - 0.001 * S, L.armPivotZ + 0.115 * S);
  animGroup.add(restPost);
  restPostGeo.dispose();

  const tonearmPivot = markNamedPart(mountPivotAtLocal('tonearm_pivot', animGroup, [L.armPivotX, L.deckTopY + 0.038 * S, L.armPivotZ], {
    role: 'tonearm_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-12, 6], y: [-34, 4] }
  }));
  const tonearmOffset = makeOffsetGroup(tonearmPivot, 'tonearm_cue_offset', {
    rot: [0, -openAmount * 0.34, 0]
  });

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.026 * S, 0.024 * S, 0.005 * S, 1, 2.4));
  const yokeMesh = makeMesh('tonearm_gimbal_yoke', yokeGeo, matChrome);
  tonearmOffset.add(yokeMesh);
  yokeGeo.dispose();

  const cwGeo = makeLatheProfile([
    [0, -0.048 * S], [0.015 * S, -0.048 * S], [0.015 * S, -0.020 * S], [0.012 * S, -0.018 * S], [0, -0.018 * S]
  ], 18);
  const counterweight = markNamedPart(makeMesh('tonearm_counterweight', cwGeo, matSubBase));
  counterweight.rotation.x = Math.PI * 0.5;
  tonearmOffset.add(counterweight);
  cwGeo.dispose();

  const armLenZ = L.plinthD * 0.54;
  const sCurvePts = [
    [0, 0, -0.024 * S],
    [0, 0, armLenZ * 0.25],
    [0.014 * S, 0, armLenZ * 0.52],
    [0.004 * S, 0, armLenZ * 0.76],
    [-0.022 * S, -0.002 * S, armLenZ * 0.94],
    [-0.034 * S, -0.004 * S, armLenZ]
  ];
  const armTubeGeo = makeTaperedTube(sCurvePts, [0.0048 * S, 0.0044 * S, 0.0042 * S, 0.0040 * S, 0.0038 * S, 0.0042 * S], 26, 10);
  const armTube = markNamedPart(makeMesh('tonearm_s_tube', armTubeGeo, matChrome));
  tonearmOffset.add(armTube);
  armTubeGeo.dispose();

  const headshellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.010 * S, 0], [0.010 * S, 0], [0.012 * S, 0.036 * S], [0, 0.042 * S], [-0.012 * S, 0.036 * S]],
    0.009 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const headshell = markNamedPart(makeMesh('tonearm_headshell', headshellGeo, matSubBase));
  headshell.position.set(-0.034 * S, -0.004 * S, armLenZ);
  headshell.rotation.y = -0.38;
  tonearmOffset.add(headshell);
  headshellGeo.dispose();

  const stylusGeo = makeRoundedBox(0.012 * S, 0.010 * S, 0.018 * S, 0.002 * S, 1, 2.4);
  const stylusCart = makeMesh('tonearm_cartridge', stylusGeo, matTrim);
  stylusCart.position.set(-0.041 * S, -0.011 * S, armLenZ + 0.018 * S);
  stylusCart.rotation.y = -0.38;
  tonearmOffset.add(stylusCart);
  stylusGeo.dispose();

  // Pop-up Stylus Target Lamp near Front-Right of Platter
  const targetLampGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.008 * S, 0.022 * S], [0.010 * S, 0.026 * S], [0, 0.026 * S]
  ], 14);
  const targetLamp = makeMesh('deck_stylus_lamp', targetLampGeo, matChrome);
  targetLamp.position.set(L.plinthW * 0.25, L.deckTopY - 0.001 * S, L.plinthD * 0.34);
  animGroup.add(targetLamp);
  targetLampGeo.dispose();

  const targetGlowGeo = new THREE.SphereGeometry(0.0055 * S, 10, 8);
  const targetGlow = makeMesh('deck_stylus_lamp_led', targetGlowGeo, matGlow, false);
  targetGlow.position.set(L.plinthW * 0.244, L.deckTopY + 0.020 * S, L.plinthD * 0.335);
  animGroup.add(targetGlow);
  targetGlowGeo.dispose();

  // 6. Pitch Control Fader Track & Prismatic Slider (`pitch_slider_pivot`)
  const pitchTrackGeo = makeRecessedPanel(0.034 * S, 0.010 * S, L.pitchLen, 0.008 * S, 0.006 * S, 0.002 * S, { upAxis: '+y' });
  const pitchTrack = markNamedPart(makeMesh('deck_pitch_track', pitchTrackGeo, matSubBase));
  pitchTrack.position.set(L.pitchX, L.deckTopY + 0.003 * S, L.pitchZ);
  animGroup.add(pitchTrack);
  pitchTrackGeo.dispose();

  const pitchSliderPivot = markNamedPart(mountPivotAtLocal('pitch_slider_pivot', animGroup, [L.pitchX, L.deckTopY + 0.012 * S, L.pitchZ], {
    role: 'pitch_fader',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.pitchLen * 0.36, L.pitchLen * 0.36] },
    defaultOpenRatio: 0.5
  }));
  const faderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.012 * S, 0.026 * S, 0.003 * S, 1, 2.4));
  const faderCap = makeMesh('deck_pitch_fader_cap', faderCapGeo, matChrome);
  pitchSliderPivot.add(faderCap);
  faderCapGeo.dispose();

  const zeroLedGeo = new THREE.SphereGeometry(0.004 * S, 8, 6);
  const zeroLed = makeMesh('deck_pitch_zero_led', zeroLedGeo, matGlow, false);
  zeroLed.position.set(L.pitchX - 0.024 * S, L.deckTopY + 0.004 * S, L.pitchZ);
  animGroup.add(zeroLed);
  zeroLedGeo.dispose();

  // 7. Hinged Acrylic Dust Cover (`lid_pivot` -> `lid_open_offset`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 1.15, 0, 0]
  });

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.4));
  for (const [hTag, hx] of [['l', -L.plinthW * 0.34], ['r', L.plinthW * 0.34]]) {
    const hingeBase = makeMesh(`deck_hinge_base_${hTag}`, hingeGeo, matSubBase);
    hingeBase.position.set(hx, L.lidHingeY - 0.012 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(hingeBase);

    const hingeLeaf = makeMesh(`deck_hinge_leaf_${hTag}`, hingeGeo, matChrome);
    hingeLeaf.position.set(hx, 0.008 * S, 0.006 * S);
    lidOffset.add(hingeLeaf);
  }
  hingeGeo.dispose();

  if (hasDustCover) {
    const coverGeo = makeRecessedPanel(L.coverW, L.coverH, L.coverD, L.coverWall, L.coverH - L.coverWall, 0.008 * S, { upAxis: '-y' });
    const coverMesh = markNamedPart(makeMesh('dust_cover_hood', coverGeo, matGlass, false));
    coverMesh.position.set(0, L.coverH * 0.5, L.coverD * 0.5);
    lidOffset.add(coverMesh);
    coverGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4));
    const lipMesh = makeMesh('dust_cover_lift_lip', lipGeo, matChrome);
    lipMesh.position.set(0, 0.008 * S, L.coverD + 0.005 * S);
    lidOffset.add(lipMesh);
    lipGeo.dispose();

    const bumperGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.005 * S, 8);
    for (const [bTag, bx] of [['l', -L.coverW * 0.44], ['r', L.coverW * 0.44]]) {
      const bumper = makeMesh(`dust_cover_bumper_${bTag}`, bumperGeo, matSubBase);
      bumper.position.set(bx, 0.002 * S, L.coverD - 0.012 * S);
      lidOffset.add(bumper);
    }
    bumperGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', platterPivot, [0, vinylTopY + 0.002 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, hasDustCover ? L.coverH : 0.022 * S, hasDustCover ? L.coverD * 0.5 : 0.010 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_record_deck_body',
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