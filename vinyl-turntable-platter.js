// Asset: vinyl_turntable_platter | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Direct-drive vinyl turntable platter with rotary platter, S-tonearm, pitch fader & hinged dust cover
export const meta = {
  id: 'vinyl_turntable_platter',
  name: 'Vinyl Turntable Platter',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'rotary_platter', 'audio_playback', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'turntable', 'vinyl', 'platter', 'audio', 'dj', 'music', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center platter spindle mount for vinyl records, slipmats, or stabilizer pucks',
    top_stack: 'Top center of closed dust cover or platter deck for stacking sleeves or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_silver',
      options: ['studio_silver', 'walnut_hi_fi', 'midnight_dj']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.48,
      max: 0.68,
      step: 0.02
    },
    hasDustCover: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasVinylRecord: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    coverOpenAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Silver Deck',
      values: { colorway: 'studio_silver', accentColor: '', plinthWidth: 0.56, hasDustCover: true, hasVinylRecord: true, coverOpenAmount: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Compact Bare Platter',
      values: { colorway: 'walnut_hi_fi', accentColor: '', plinthWidth: 0.48, hasDustCover: false, hasVinylRecord: false, coverOpenAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Club Master DJ Deck',
      values: { colorway: 'midnight_dj', accentColor: '', plinthWidth: 0.68, hasDustCover: true, hasVinylRecord: true, coverOpenAmount: 0.75, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Strobe Session',
      values: { colorway: 'midnight_dj', accentColor: '#00E5FF', plinthWidth: 0.60, hasDustCover: true, hasVinylRecord: true, coverOpenAmount: 0.45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Walnut Audiophile',
      values: { colorway: 'walnut_hi_fi', accentColor: '#FF9E2C', plinthWidth: 0.54, hasDustCover: false, hasVinylRecord: true, coverOpenAmount: 0.0, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_cassette_boombox',
    'vinyl_record_crate',
    'studio_monitor_speaker',
    'dj_mixer_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_silver', 'walnut_hi_fi', 'midnight_dj'], 'studio_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthWidth = clamp(options.plinthWidth, 0.48, 0.68, 0.56);
  const hasDustCover = options.hasDustCover !== undefined ? Boolean(options.hasDustCover) : true;
  const hasVinylRecord = options.hasVinylRecord !== undefined ? Boolean(options.hasVinylRecord) : true;
  const coverOpenAmount = clamp(options.coverOpenAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, plinthWidth, hasDustCover, hasVinylRecord, coverOpenAmount, nightMode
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
    studio_silver: {
      plinth: '#C4CCD4', plinthRough: 0.38, plinthMetal: 0.42,
      base: '#2D323A', platter: '#B8C2CC', chrome: '#DCE4EC',
      slipmat: '#23272F', vinyl: '#15171C', label: '#D94B3D',
      brass: '#D4A24C', glass: '#A8D8EE', glow: '#00E5FF'
    },
    walnut_hi_fi: {
      plinth: '#8A5A36', plinthRough: 0.72, plinthMetal: 0.04,
      base: '#36241B', platter: '#C9D0D8', chrome: '#D8DEE6',
      slipmat: '#E3D5BC', vinyl: '#17191E', label: '#2A8C82',
      brass: '#D9A74A', glass: '#C2DFEB', glow: '#FF9E2C'
    },
    midnight_dj: {
      plinth: '#2E343E', plinthRough: 0.42, plinthMetal: 0.38,
      base: '#1A1D23', platter: '#8F99A6', chrome: '#CFD8E2',
      slipmat: '#22262E', vinyl: '#13151A', label: '#C93B6B',
      brass: '#E2B34B', glass: '#89B8D4', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_silver;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = plinthWidth / 0.56;
  const plinthW = plinthWidth;
  const plinthD = plinthW * 0.78;
  const footH = 0.032 * S;
  const lowerH = 0.034 * S;
  const upperH = 0.064 * S;
  const deckTopY = footH + lowerH + upperH;
  const rPlatter = plinthD * 0.402;
  const platterH = 0.028 * S;
  const platterX = plinthW * 0.115;
  const platterZ = -plinthD * 0.015;
  const slipmatH = 0.006 * S;
  const rVinyl = rPlatter * 0.915;
  const vinylH = 0.005 * S;
  const rLabel = rVinyl * 0.34;
  const rSpindle = 0.0065 * S;
  const rPuck = 0.034 * S;
  const tonearmX = -plinthW * 0.342;
  const tonearmZ = -plinthD * 0.255;
  const gimbalY = deckTopY + 0.056 * S;
  const faderX = -plinthW * 0.388;
  const faderZ = plinthD * 0.145;
  const faderLen = 0.142 * S;
  const faderTravel = 0.098 * S;
  const coverH = 0.108 * S;
  const coverWall = 0.009 * S;
  const lidHingeY = deckTopY + 0.006 * S;
  const lidHingeZ = -plinthD * 0.5 + 0.014 * S;
  const platterTopLocalY = platterH + slipmatH;

  const L = strictLayout({
    S, plinthW, plinthD, footH, lowerH, upperH, deckTopY,
    rPlatter, platterH, platterX, platterZ, slipmatH,
    rVinyl, vinylH, rLabel, rSpindle, rPuck,
    tonearmX, tonearmZ, gimbalY,
    faderX, faderZ, faderLen, faderTravel,
    coverH, coverWall, lidHingeY, lidHingeZ, platterTopLocalY
  });

  const matPlinth = makeMat('mat_turntable_plinth', 'primary_surface', {
    color: pal.plinth,
    roughness: pal.plinthRough,
    metalness: pal.plinthMetal,
    hdrMetalness: colorway === 'walnut_hi_fi' ? 0.08 : 0.72,
    microTexture: true,
    microKind: colorway === 'walnut_hi_fi' ? 'wood' : 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBase = makeMat('mat_turntable_base', 'secondary_trim', {
    color: pal.base,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matPlatter = makeMat('mat_turntable_platter', 'metal_hardware', {
    color: pal.platter,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matChrome = makeMat('mat_turntable_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.18,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_turntable_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matSlipmat = makeMat('mat_turntable_slipmat', 'cloth_accent', {
    color: pal.slipmat,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matVinyl = makeMat('mat_turntable_vinyl', 'secondary_trim', {
    color: pal.vinyl,
    roughness: 0.16,
    metalness: 0.08,
    clearcoat: 0.55,
    clearcoatRoughness: 0.14
  });
  const matGlass = makeMat('mat_turntable_cover_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.09,
    metalness: 0.12,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_turntable_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matRcaRed = makeMat('mat_turntable_rca_red', 'secondary_trim', {
    color: '#C93B4B',
    roughness: 0.36,
    metalness: 0.08
  });
  const matRcaWhite = makeMat('mat_turntable_rca_white', 'secondary_trim', {
    color: '#EEF2F6',
    roughness: 0.36,
    metalness: 0.08
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_silver;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_turntable_plinth) {
      matByName.mat_turntable_plinth.color.set(p.plinth);
      setBasePbr(matByName.mat_turntable_plinth, {
        roughness: p.plinthRough,
        metalness: p.plinthMetal,
        hdrMetalness: applied.colorway === 'walnut_hi_fi' ? 0.08 : 0.72
      });
    }
    if (matByName.mat_turntable_base) matByName.mat_turntable_base.color.set(p.base);
    if (matByName.mat_turntable_platter) matByName.mat_turntable_platter.color.set(p.platter);
    if (matByName.mat_turntable_chrome) matByName.mat_turntable_chrome.color.set(p.chrome);
    if (matByName.mat_turntable_brass) matByName.mat_turntable_brass.color.set(p.brass);
    if (matByName.mat_turntable_slipmat) matByName.mat_turntable_slipmat.color.set(p.slipmat);
    if (matByName.mat_turntable_vinyl) matByName.mat_turntable_vinyl.color.set(p.vinyl);
    if (matByName.mat_turntable_cover_glass) matByName.mat_turntable_cover_glass.color.set(p.glass);
    if (matByName.mat_turntable_glow) {
      matByName.mat_turntable_glow.color.set(gHex);
      setDayEmissive(matByName.mat_turntable_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_turntable_glow, gHex, 1.45);
    }
  });

  // 1. Isolation Feet (4x)
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.032 * S, 0.006 * S],
    [0.032 * S, L.footH * 0.56],
    [0.028 * S, L.footH * 0.62],
    [0.030 * S, L.footH * 0.68],
    [0.030 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 18));
  const footRingGeo = makeLatheProfile([
    [0, 0],
    [0.033 * S, 0],
    [0.033 * S, 0.007 * S],
    [0, 0.007 * S]
  ], 18);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.plinthW * 0.5 - 0.064 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.058 * S);
      const foot = makeMesh(`turntable_foot_${tag}`, footGeo, matBase);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      const collar = makeMesh(`turntable_foot_collar_${tag}`, footRingGeo, matChrome);
      collar.position.set(fx, L.footH * 0.52, fz);
      animGroup.add(collar);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // 2. Two-Tier Plinth & Recessed Platter Well Collar
  const lowerGeo = makeRoundedBox(L.plinthW * 0.945, L.lowerH + 0.008 * S, L.plinthD * 0.935, 0.012 * S, {
    segments: 2, smoothness: 2.35, taper: 1.03, taperAnchor: 'bottom'
  });
  const lowerMesh = markNamedPart(makeMesh('turntable_lower_chassis', lowerGeo, matBase));
  lowerMesh.position.set(0, L.footH + L.lowerH * 0.5, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const upperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.upperH, L.plinthD, 0.015 * S, {
    segments: 2, smoothness: 2.35
  }));
  const upperMesh = markNamedPart(makeMesh('turntable_plinth_deck', upperGeo, matPlinth));
  upperMesh.position.set(0, L.footH + L.lowerH + L.upperH * 0.5, 0);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  const wellRingGeo = makeLatheProfile([
    [0, 0],
    [L.rPlatter + 0.016 * S, 0],
    [L.rPlatter + 0.016 * S, 0.006 * S],
    [L.rPlatter + 0.008 * S, 0.009 * S],
    [L.rPlatter - 0.006 * S, 0.006 * S],
    [0, 0.006 * S]
  ], 32);
  const wellRing = markNamedPart(makeMesh('turntable_platter_well_rim', wellRingGeo, matBase));
  wellRing.position.set(L.platterX, L.deckTopY - 0.003 * S, L.platterZ);
  animGroup.add(wellRing);
  wellRingGeo.dispose();

  // 3. Rotary Platter Assembly (Zeroed Rest Pose + Idle 33.3 RPM Spin)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.platterX, L.deckTopY + 0.004 * S, L.platterZ], {
    role: 'platter_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 33.3, spinAxis: 'y' }
  }));

  const platterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlatter, 0],
    [L.rPlatter, L.platterH * 0.34],
    [L.rPlatter * 0.942, L.platterH * 0.88],
    [L.rPlatter * 0.928, L.platterH],
    [0, L.platterH]
  ], 36));
  const platterMesh = markNamedPart(makeMesh('turntable_platter_disc', platterGeo, matPlatter));
  rotorPivot.add(platterMesh);
  platterGeo.dispose();

  // Machined Strobe Dot Markers around Beveled Platter Skirt
  const dotGeo = new THREE.SphereGeometry(0.0042 * S, 6, 5);
  const dotCount = 18;
  for (let i = 0; i < dotCount; i++) {
    const ang = (i / dotCount) * Math.PI * 2;
    const rDot = L.rPlatter * 0.972;
    const dot = makeMesh(`platter_strobe_dot_${i + 1}`, dotGeo, matChrome, false);
    dot.position.set(Math.cos(ang) * rDot, L.platterH * 0.58, Math.sin(ang) * rDot);
    rotorPivot.add(dot);
  }
  dotGeo.dispose();

  // Slipmat Seated Proud of Platter
  const slipmatGeo = makeLatheProfile([
    [0, 0],
    [L.rPlatter * 0.912, 0],
    [L.rPlatter * 0.906, L.slipmatH],
    [0, L.slipmatH]
  ], 32);
  const slipmatMesh = markNamedPart(makeMesh('turntable_slipmat', slipmatGeo, matSlipmat));
  slipmatMesh.position.set(0, L.platterH - 0.001 * S, 0);
  rotorPivot.add(slipmatMesh);
  slipmatGeo.dispose();

  // Center Spindle
  const spindleGeo = makeLatheProfile([
    [0, 0],
    [L.rSpindle * 1.45, 0],
    [L.rSpindle * 1.45, 0.006 * S],
    [L.rSpindle, 0.008 * S],
    [L.rSpindle, 0.028 * S],
    [L.rSpindle * 0.65, 0.034 * S],
    [0, 0.036 * S]
  ], 14);
  const spindleMesh = markNamedPart(makeMesh('turntable_spindle', spindleGeo, matChrome));
  spindleMesh.position.set(0, L.platterTopLocalY - 0.003 * S, 0);
  rotorPivot.add(spindleMesh);
  spindleGeo.dispose();

  // Optional 12-inch Vinyl LP Record + Printed Label Decal + Brass Stabilizer Puck
  if (hasVinylRecord) {
    const vinylGeo = makeLatheProfile([
      [0, 0],
      [L.rVinyl, 0],
      [L.rVinyl, L.vinylH * 0.85],
      [L.rVinyl * 0.972, L.vinylH],
      [L.rVinyl * 0.948, L.vinylH * 0.72],
      [L.rLabel * 1.15, L.vinylH * 0.72],
      [L.rLabel * 1.04, L.vinylH * 0.96],
      [0, L.vinylH * 0.96]
    ], 36);
    const vinylMesh = markNamedPart(makeMesh('turntable_vinyl_record', vinylGeo, matVinyl));
    vinylMesh.position.set(0, L.platterTopLocalY - 0.0005 * S, 0);
    rotorPivot.add(vinylMesh);
    vinylGeo.dispose();

    const matVinylLabel = makeCanvasDecal('mat_vinyl_center_label', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = pal.label;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
      ctx2d.stroke();

      ctx2d.fillStyle = '#1B1E24';
      ctx2d.fillRect(w * 0.12, h * 0.42, w * 0.76, h * 0.16);

      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('HI-FI STEREO', cx, h * 0.29, w * 0.64);
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.fillText('33 1/3 RPM', cx, h * 0.73, w * 0.56);

      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('SIDE A', cx, h * 0.50, w * 0.52);

      ctx2d.fillStyle = '#181A20';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
      ctx2d.fill();
    }, { size: 256, clipCircle: true, roughness: 0.58, metalness: 0.04 });

    mountSurfaceDecal('vinyl_record_label_decal', vinylMesh, matVinylLabel, [L.rLabel * 1.82, L.rLabel * 1.82], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: rotorPivot
    });

    const puckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rPuck, 0],
      [L.rPuck, 0.011 * S],
      [L.rPuck * 0.88, 0.014 * S],
      [L.rPuck * 0.88, 0.026 * S],
      [L.rPuck * 0.76, 0.030 * S],
      [0, 0.030 * S]
    ], 22));
    const puckMesh = markNamedPart(makeMesh('turntable_record_stabilizer', puckGeo, matBrass));
    puckMesh.position.set(0, L.platterTopLocalY + L.vinylH - 0.001 * S, 0);
    rotorPivot.add(puckMesh);
    puckGeo.dispose();
  }

  // 4. Tonearm Base, Anti-Skate Dial & Articulated S-Tonearm
  const armBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.056 * S, 0.010 * S],
    [0.046 * S, 0.014 * S],
    [0.044 * S, 0.026 * S],
    [0.028 * S, 0.032 * S],
    [0.024 * S, 0.046 * S],
    [0, 0.046 * S]
  ], 22));
  const armBase = markNamedPart(makeMesh('tonearm_base_collar', armBaseGeo, matBase));
  armBase.position.set(L.tonearmX, L.deckTopY - 0.003 * S, L.tonearmZ);
  animGroup.add(armBase);
  armBaseGeo.dispose();

  const antiSkateGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.014 * S, 0.014 * S],
    [0.011 * S, 0.017 * S],
    [0, 0.017 * S]
  ], 14);
  const antiSkate = makeMesh('tonearm_antiskate_dial', antiSkateGeo, matChrome);
  antiSkate.position.set(L.tonearmX - 0.036 * S, L.deckTopY + 0.008 * S, L.tonearmZ + 0.032 * S);
  animGroup.add(antiSkate);
  antiSkateGeo.dispose();

  // Tonearm Rest Post
  const restPost = makeStrutBetween(
    'tonearm_rest_post',
    [L.tonearmX + 0.016 * S, L.deckTopY - 0.004 * S, L.tonearmZ + 0.118 * S],
    [L.tonearmX + 0.016 * S, L.gimbalY - 0.008 * S, L.tonearmZ + 0.118 * S],
    0.0055 * S,
    matBase,
    { embed: 0.004 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(restPost);

  const restCradleGeo = makeRoundedBox(0.020 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const restCradle = makeMesh('tonearm_rest_cradle', restCradleGeo, matBase);
  restCradle.position.set(L.tonearmX + 0.016 * S, L.gimbalY - 0.007 * S, L.tonearmZ + 0.118 * S);
  animGroup.add(restCradle);
  restCradleGeo.dispose();

  const tonearmPivot = markNamedPart(mountPivotAtLocal('tonearm_pivot', animGroup, [L.tonearmX, L.gimbalY, L.tonearmZ], {
    role: 'tonearm_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-5, 32] }
  }));
  const armPlayYaw = hasVinylRecord && coverOpenAmount >= 0.2 ? 0.34 : 0.0;
  const tonearmOffset = makeOffsetGroup(tonearmPivot, 'tonearm_play_offset', { rot: [0, armPlayYaw, 0] });

  // Gimbal Yoke
  const yokeSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.032 * S, 0.022 * S, 0.003 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`tonearm_gimbal_cheek_${sx > 0 ? 'l' : 'r'}`, yokeSideGeo, matChrome);
    cheek.position.set(sx * 0.020 * S, 0, 0);
    tonearmOffset.add(cheek);
  }
  yokeSideGeo.dispose();
  const yokeBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.009 * S, 0.022 * S, 0.003 * S, 1, 2.5));
  const yokeBridge = makeMesh('tonearm_gimbal_bridge', yokeBridgeGeo, matChrome);
  yokeBridge.position.set(0, 0.014 * S, 0);
  tonearmOffset.add(yokeBridge);
  yokeBridgeGeo.dispose();

  // S-Shaped Tonearm Tube
  const armTubeGeo = makeTaperedTube([
    [0, 0, -0.058 * S],
    [0, 0, 0.0],
    [0.002 * S, 0, 0.088 * S],
    [0.012 * S, -0.002 * S, 0.145 * S],
    [0.034 * S, -0.006 * S, 0.198 * S],
    [0.054 * S, -0.009 * S, 0.236 * S]
  ], 0.0052 * S, 24, 10, { capEnds: true });
  const armTube = markNamedPart(makeMesh('tonearm_s_tube', armTubeGeo, matChrome));
  tonearmOffset.add(armTube);
  armTubeGeo.dispose();

  // Rear Counterweight
  const cwGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.017 * S, 0],
    [0.018 * S, 0.004 * S],
    [0.018 * S, 0.032 * S],
    [0.015 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 18));
  const cwMesh = markNamedPart(makeMesh('tonearm_counterweight', cwGeo, matBase));
  cwMesh.rotation.x = Math.PI * 0.5;
  cwMesh.position.set(0, 0, -0.060 * S);
  tonearmOffset.add(cwMesh);
  cwGeo.dispose();

  // Headshell, Cartridge & Finger Lift
  const headshellGroup = makeOffsetGroup(tonearmOffset, 'tonearm_headshell_mount', {
    rot: [0, 0.34, 0],
    pos: [0.054 * S, -0.009 * S, 0.236 * S]
  });
  const headshellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.012 * S, 0.044 * S, 0.003 * S, 1, 2.4));
  const headshellMesh = markNamedPart(makeMesh('tonearm_headshell', headshellGeo, matBase));
  headshellMesh.position.set(0, 0.002 * S, 0.020 * S);
  headshellGroup.add(headshellMesh);
  headshellGeo.dispose();

  const cartGeo = makeRoundedBox(0.016 * S, 0.014 * S, 0.026 * S, 0.002 * S, 1, 2.4);
  const cartMesh = makeMesh('tonearm_cartridge', cartGeo, matBrass);
  cartMesh.position.set(0, -0.007 * S, 0.024 * S);
  headshellGroup.add(cartMesh);
  cartGeo.dispose();

  const liftGeo = makeTaperedTube([
    [-0.009 * S, 0.004 * S, 0.018 * S],
    [-0.022 * S, 0.008 * S, 0.024 * S],
    [-0.028 * S, 0.014 * S, 0.032 * S]
  ], 0.0022 * S, 8, 6, { capEnds: true });
  const liftMesh = makeMesh('tonearm_finger_lift', liftGeo, matChrome);
  headshellGroup.add(liftMesh);
  liftGeo.dispose();

  // 5. Deck Controls: Start/Stop, Strobe Lamp, 33/45 RPM, 45 Adapter & Pitch Fader
  const startX = L.plinthW * 0.405;
  const startZ = L.plinthD * 0.365;
  const startBezelGeo = makeRoundedBox(0.068 * S, 0.012 * S, 0.048 * S, 0.005 * S, 1, 2.5);
  const startBezel = makeMesh('control_start_bezel', startBezelGeo, matBase);
  startBezel.position.set(startX, L.deckTopY + 0.003 * S, startZ);
  animGroup.add(startBezel);
  startBezelGeo.dispose();

  const startBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.4));
  const startBtn = markNamedPart(makeMesh('control_start_button', startBtnGeo, matChrome));
  startBtn.position.set(startX, L.deckTopY + 0.010 * S, startZ);
  animGroup.add(startBtn);
  startBtnGeo.dispose();

  // 33 / 45 RPM Speed Buttons + Indicator LEDs
  const rpmBtnGeo = makeRoundedBox(0.024 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  const ledGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  for (const [idx, dx] of [[33, -0.016 * S], [45, 0.016 * S]]) {
    const btn = makeMesh(`control_rpm_${idx}_btn`, rpmBtnGeo, matBase);
    btn.position.set(startX + dx, L.deckTopY + 0.005 * S, startZ - 0.046 * S);
    animGroup.add(btn);
    const led = makeMesh(`control_rpm_${idx}_led`, ledGeo, matGlow, false);
    led.position.set(startX + dx, L.deckTopY + 0.010 * S, startZ - 0.034 * S);
    animGroup.add(led);
  }
  rpmBtnGeo.dispose();

  // Strobe Illuminator Tower aimed at Platter Rim
  const strobeX = L.plinthW * 0.402;
  const strobeZ = L.plinthD * 0.215;
  const strobeBaseGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.012 * S],
    [0.017 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 16);
  const strobeTower = markNamedPart(makeMesh('control_strobe_tower', strobeBaseGeo, matBase));
  strobeTower.position.set(strobeX, L.deckTopY - 0.002 * S, strobeZ);
  animGroup.add(strobeTower);
  strobeBaseGeo.dispose();

  const strobeLensGeo = makeRoundedBox(0.016 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.2);
  const strobeLens = makeMesh('control_strobe_lens', strobeLensGeo, matGlow, false);
  strobeLens.position.set(strobeX - 0.010 * S, L.deckTopY + 0.016 * S, strobeZ - 0.008 * S);
  animGroup.add(strobeLens);
  strobeLensGeo.dispose();

  // 45 RPM Adapter Puck (Rear-Left Corner)
  const adapterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.024 * S, 0.014 * S],
    [0.010 * S, 0.014 * S],
    [0.009 * S, 0.005 * S],
    [0, 0.005 * S]
  ], 18));
  const adapterPuck = markNamedPart(makeMesh('deck_45rpm_adapter', adapterGeo, matChrome));
  adapterPuck.position.set(L.plinthW * 0.408, L.deckTopY - 0.002 * S, -L.plinthD * 0.375);
  animGroup.add(adapterPuck);
  adapterGeo.dispose();

  // Pitch Fader Recessed Track + Scale Decal + Prismatic Slider Knob
  const faderHousingGeo = makeRecessedPanel(0.044 * S, 0.014 * S, L.faderLen, 0.014 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' });
  const faderHousing = markNamedPart(makeMesh('control_pitch_fader_track', faderHousingGeo, matBase));
  faderHousing.position.set(L.faderX, L.deckTopY + 0.001 * S, L.faderZ);
  animGroup.add(faderHousing);
  faderHousingGeo.dispose();

  const matPitchScale = makeCanvasDecal('mat_pitch_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 3;
    for (let i = 0; i <= 8; i++) {
      const y = h * (0.12 + i * 0.095);
      const tickW = i === 4 ? w * 0.34 : w * 0.22;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.08, y);
      ctx2d.lineTo(w * 0.08 + tickW, y);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('-8', w * 0.92, h * 0.14, w * 0.42);
    ctx2d.fillText('0', w * 0.92, h * 0.50, w * 0.42);
    ctx2d.fillText('+8', w * 0.92, h * 0.86, w * 0.42);
  }, { width: 96, height: 256, roughness: 0.42, metalness: 0.15 });

  mountSurfaceDecal('pitch_fader_scale_decal', upperMesh, matPitchScale, [0.028 * S, L.faderLen * 0.88], {
    face: '+y',
    offsetUV: [L.faderX - 0.036 * S, -L.faderZ],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const pitchFaderPivot = markNamedPart(mountPivotAtLocal('pitch_fader_pivot', animGroup, [L.faderX, L.deckTopY + 0.011 * S, L.faderZ], {
    role: 'pitch_fader',
    kind: 'prismatic_slide',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [-L.faderTravel * 0.5, L.faderTravel * 0.5] }
  }));
  const faderKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.032 * S, 0.003 * S, 1, 2.5));
  const faderKnob = markNamedPart(makeMesh('control_pitch_fader_knob', faderKnobGeo, matChrome));
  pitchFaderPivot.add(faderKnob);
  faderKnobGeo.dispose();

  const pitchLed = makeMesh('control_pitch_zero_led', ledGeo, matGlow, false);
  pitchLed.position.set(L.faderX + 0.032 * S, L.deckTopY + 0.006 * S, L.faderZ);
  animGroup.add(pitchLed);
  ledGeo.dispose();

  // 6. Back-3/4 Polish: Recessed Rear RCA Phono & Power I/O Bay
  const ioPanelGeo = makeRecessedPanel(0.165 * S, 0.042 * S, 0.016 * S, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' });
  const ioPanel = markNamedPart(makeMesh('rear_audio_io_panel', ioPanelGeo, matBase));
  ioPanel.position.set(0.04 * S, L.footH + L.lowerH + L.upperH * 0.46, -L.plinthD * 0.5 - 0.002 * S);
  animGroup.add(ioPanel);
  ioPanelGeo.dispose();

  const rcaGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.014 * S, 10);
  rcaGeo.rotateX(Math.PI * 0.5);
  const rcaL = makeMesh('rear_rca_jack_l', rcaGeo, matRcaWhite);
  rcaL.position.set(0.012 * S, L.footH + L.lowerH + L.upperH * 0.46, -L.plinthD * 0.5 - 0.008 * S);
  animGroup.add(rcaL);
  const rcaR = makeMesh('rear_rca_jack_r', rcaGeo, matRcaRed);
  rcaR.position.set(0.034 * S, L.footH + L.lowerH + L.upperH * 0.46, -L.plinthD * 0.5 - 0.008 * S);
  animGroup.add(rcaR);
  const gndNut = makeMesh('rear_ground_terminal', rcaGeo, matBrass);
  gndNut.position.set(0.062 * S, L.footH + L.lowerH + L.upperH * 0.46, -L.plinthD * 0.5 - 0.007 * S);
  animGroup.add(gndNut);
  rcaGeo.dispose();

  const iecGeo = makeRoundedBox(0.030 * S, 0.020 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  const iecPort = makeMesh('rear_iec_power_port', iecGeo, matChrome);
  iecPort.position.set(-0.026 * S, L.footH + L.lowerH + L.upperH * 0.46, -L.plinthD * 0.5 - 0.005 * S);
  animGroup.add(iecPort);
  iecGeo.dispose();

  // Front Deck Brand Badge Decal
  const matFrontBadge = makeCanvasDecal('mat_turntable_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DIRECT DRIVE MK-II', w * 0.5, h * 0.52, w * 0.84);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.32 });

  mountSurfaceDecal('turntable_front_badge', upperMesh, matFrontBadge, [0.16 * S, 0.028 * S], {
    face: '+z',
    offsetUV: [-0.08 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Hinged Dust Cover Rig (`lid_pivot` at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 0] },
    defaultOpenRatio: hasDustCover ? coverOpenAmount : 0.0
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [hasDustCover ? -coverOpenAmount * 1.24 : 0, 0, 0]
  });

  if (hasDustCover) {
    const covW = L.plinthW * 0.968;
    const covD = L.plinthD * 0.962;
    const covMidZ = covD * 0.5 - 0.006 * S;

    // Rear Chrome Spring Hinges (2x)
    const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.022 * S, 0.004 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const hBase = makeMesh(`dust_cover_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matChrome);
      hBase.position.set(sx * (covW * 0.34), 0.006 * S, -0.004 * S);
      lidOffset.add(hBase);
    }
    hingeGeo.dispose();

    // 5-Wall Hollow Smoked Acrylic Dust Cover (Zero Coplanar Overlap)
    const topGeo = makeRoundedBox(covW, L.coverWall, covD, 0.004 * S, 1, 2.3);
    const topGlass = markNamedPart(makeMesh('dust_cover_top_glass', topGeo, matGlass, false));
    topGlass.userData.aoOccluder = false;
    topGlass.position.set(0, L.coverH - L.coverWall * 0.5, covMidZ);
    lidOffset.add(topGlass);
    topGeo.dispose();

    const wallH = L.coverH - L.coverWall - 0.004 * S;
    const wallY = wallH * 0.5 + 0.002 * S;
    const fbGeo = makeRoundedBox(covW - L.coverWall * 2.2, wallH, L.coverWall, 0.003 * S, 1, 2.3);
    const frontGlass = makeMesh('dust_cover_front_glass', fbGeo, matGlass, false);
    frontGlass.userData.aoOccluder = false;
    frontGlass.position.set(0, wallY, covMidZ + covD * 0.5 - L.coverWall * 0.5);
    lidOffset.add(frontGlass);

    const backGlass = makeMesh('dust_cover_back_glass', fbGeo, matGlass, false);
    backGlass.userData.aoOccluder = false;
    backGlass.position.set(0, wallY, covMidZ - covD * 0.5 + L.coverWall * 0.5);
    lidOffset.add(backGlass);
    fbGeo.dispose();

    const sideGeo = makeRoundedBox(L.coverWall, wallH, covD - 0.004 * S, 0.003 * S, 1, 2.3);
    for (const sx of [-1, 1]) {
      const sGlass = makeMesh(`dust_cover_side_${sx > 0 ? 'l' : 'r'}`, sideGeo, matGlass, false);
      sGlass.userData.aoOccluder = false;
      sGlass.position.set(sx * (covW * 0.5 - L.coverWall * 0.5), wallY, covMidZ);
      lidOffset.add(sGlass);
    }
    sideGeo.dispose();

    // Front Chrome Lift Lip
    const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.4));
    const liftLip = makeMesh('dust_cover_front_lip', lipGeo, matChrome);
    liftLip.position.set(0, 0.012 * S, covMidZ + covD * 0.5 + 0.004 * S);
    lidOffset.add(liftLip);
    lipGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', rotorPivot, [0, L.platterTopLocalY + (hasVinylRecord ? L.vinylH + 0.004 * S : 0.004 * S), 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket(
    'top_stack',
    hasDustCover ? lidOffset : animGroup,
    hasDustCover
      ? [0, L.coverH + 0.004 * S, L.plinthD * 0.48 - 0.006 * S]
      : [L.platterX, L.deckTopY + L.platterTopLocalY + 0.012 * S, L.platterZ],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addAutoCollider(animGroup, {
    name: 'col_turntable_body',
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