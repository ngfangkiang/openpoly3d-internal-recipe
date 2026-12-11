// Asset: belt_drive_turntable | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (lid_pivot + platter_pivot + motor_pulley_pivot + tonearm)
// Hero Belt-Drive Vinyl Turntable with Exposed Tangent Belt, S-Tonearm, Strobe Lamp & Hinged Acrylic Cover

export const meta = {
  id: 'belt_drive_turntable',
  name: 'Belt Drive Turntable',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'rotary_mechanism', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'turntable', 'vinyl', 'audio', 'hi-fi', 'music', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of spinning platter for vinyl discs, record weights, or audio visualizer VFX',
    top_stack: 'Top center of hinged acrylic dust cover for stacking record sleeves or small decor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_studio',
      options: ['walnut_studio', 'obsidian_dj', 'ivory_minimal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.66,
      max: 0.92,
      step: 0.02
    },
    hasVinylRecord: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Audiophile Deck',
      values: { colorway: 'walnut_studio', accentColor: '', plinthWidth: 0.78, hasVinylRecord: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ivory Deck (Closed)',
      values: { colorway: 'ivory_minimal', accentColor: '', plinthWidth: 0.66, hasVinylRecord: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Studio Reference Deck',
      values: { colorway: 'walnut_studio', accentColor: '#FF9E2C', plinthWidth: 0.92, hasVinylRecord: true, openAmount: 0.70, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Obsidian Midnight Session',
      values: { colorway: 'obsidian_dj', accentColor: '#00E5FF', plinthWidth: 0.80, hasVinylRecord: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide DJ Booth Deck (No LP)',
      values: { colorway: 'obsidian_dj', accentColor: '#FF3B6B', plinthWidth: 0.86, hasVinylRecord: false, openAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_vinyl_crate',
    'tube_stereo_amplifier',
    'bookshelf_studio_monitor',
    'retro_cassette_deck'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_studio', 'obsidian_dj', 'ivory_minimal'], 'walnut_studio');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthWidth = clamp(options.plinthWidth, 0.66, 0.92, 0.78);
  const hasVinylRecord = options.hasVinylRecord !== undefined ? Boolean(options.hasVinylRecord) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthWidth, hasVinylRecord, openAmount, nightMode, scale: scaleVal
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
    walnut_studio: {
      plinth: '#7C4D2B', deck: '#B8C2CC', chrome: '#D4DCE6', brass: '#D4A24C',
      rubber: '#252930', label: '#D95338', accent: '#FF9E2C'
    },
    obsidian_dj: {
      plinth: '#2A2F38', deck: '#3E4552', chrome: '#C5CFD9', brass: '#CFA049',
      rubber: '#1E2228', label: '#2F6FD6', accent: '#00E5FF'
    },
    ivory_minimal: {
      plinth: '#E8E0D2', deck: '#CFC7B8', chrome: '#D8E0E8', brass: '#C99A45',
      rubber: '#343942', label: '#3B8C5A', accent: '#FF8A50'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_studio;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const plinthW = plinthWidth * S;
  const plinthD = 0.60 * S;
  const plinthH = 0.094 * S;
  const footH = 0.036 * S;
  const plinthTopY = footH + plinthH;
  const deckProud = 0.012 * S;
  const deckTopY = plinthTopY + deckProud;
  const platterX = -plinthW * 0.135;
  const platterZ = 0.016 * S;
  const rPlatter = Math.min(plinthD * 0.40, plinthW * 0.31);
  const platterH = 0.036 * S;
  const slipmatH = 0.006 * S;
  const vinylH = 0.006 * S;
  const platterTopLocalY = platterH + slipmatH + (hasVinylRecord ? vinylH : 0);
  const pulleyX = -plinthW * 0.405;
  const pulleyZ = -plinthD * 0.345;
  const rPulley = 0.022 * S;
  const beltY = deckTopY + 0.019 * S;
  const armX = plinthW * 0.34;
  const armZ = -plinthD * 0.22;
  const rArmBase = 0.044 * S;
  const armLen = plinthD * 0.44;
  const coverH = 0.132 * S;
  const coverWall = 0.011 * S;
  const hingeY = plinthTopY;
  const hingeZ = -plinthD * 0.5;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, plinthW, plinthD, plinthH, footH, plinthTopY, deckProud, deckTopY,
    platterX, platterZ, rPlatter, platterH, slipmatH, vinylH, platterTopLocalY,
    pulleyX, pulleyZ, rPulley, beltY, armX, armZ, rArmBase, armLen,
    coverH, coverWall, hingeY, hingeZ, smoothness
  });

  const matPlinth = makeMat('mat_turntable_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matDeck = makeMat('mat_turntable_deck', 'metal_hardware', {
    color: pal.deck, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matChrome = makeMat('mat_turntable_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_turntable_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_turntable_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matVinyl = makeMat('mat_turntable_vinyl', 'primary_surface', {
    color: '#191C21', roughness: 0.14, metalness: 0.08, clearcoat: 0.85, clearcoatRoughness: 0.10
  });
  const matAcrylic = makeMat('mat_turntable_acrylic', 'glass_clear', {
    color: '#DCEEF8', roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matRcaRed = makeMat('mat_turntable_rca_red', 'secondary_trim', {
    color: '#C93B4B', roughness: 0.44, metalness: 0.04
  });
  const matRcaWhite = makeMat('mat_turntable_rca_white', 'secondary_trim', {
    color: '#E8ECF2', roughness: 0.44, metalness: 0.04
  });
  const matGlow = makeMat('mat_turntable_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_studio;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_turntable_plinth) matByName.mat_turntable_plinth.color.set(p.plinth);
    if (matByName.mat_turntable_deck) matByName.mat_turntable_deck.color.set(p.deck);
    if (matByName.mat_turntable_chrome) matByName.mat_turntable_chrome.color.set(p.chrome);
    if (matByName.mat_turntable_brass) matByName.mat_turntable_brass.color.set(p.brass);
    if (matByName.mat_turntable_rubber) matByName.mat_turntable_rubber.color.set(p.rubber);
    if (matByName.mat_turntable_glow) {
      matByName.mat_turntable_glow.color.set(gHex);
      setDayEmissive(matByName.mat_turntable_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_turntable_glow, gHex, 1.45);
    }
  });

  // 1. Primary Plinth, Upper Deck Plate & 4 Isolation Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW, L.plinthH, L.plinthD, 0.018 * S,
    { segments: 2, smoothness: L.smoothness, taper: 0.988 }
  ));
  const plinthMesh = markNamedPart(makeMesh('turntable_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW - 0.044 * S, L.deckProud + 0.008 * S, L.plinthD - 0.044 * S, 0.010 * S,
    { segments: 2, smoothness: 2.4 }
  ));
  const deckMesh = markNamedPart(makeMesh('turntable_deck_plate', deckGeo, matDeck));
  deckMesh.position.set(0, L.plinthTopY + L.deckProud * 0.5 - 0.004 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.040 * S, 0.008 * S],
    [0.034 * S, 0.018 * S],
    [0.042 * S, 0.024 * S],
    [0.042 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], lodSeg(16, 10));
  const footRingGeo = makeLatheProfile([
    [0.036 * S, 0.012 * S],
    [0.044 * S, 0.014 * S],
    [0.044 * S, 0.022 * S],
    [0.036 * S, 0.024 * S]
  ], lodSeg(16, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.plinthW * 0.5 - 0.072 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.072 * S);
      const foot = makeMesh(`isolation_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const footRing = makeMesh(`isolation_ring_${tag}`, footRingGeo, matBrass);
      footRing.position.set(fx, 0, fz);
      animGroup.add(footRing);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // Front brand badge decal & power LED
  const matBrandDecal = makeCanvasDecal('mat_turntable_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8ECF2';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AURALIS BD-100', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('turntable_brand_badge', plinthMesh, matBrandDecal, [0.18 * S, 0.042 * S], {
    face: '+z',
    offsetUV: [-L.plinthW * 0.24, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledBezelGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.010 * S], [0.008 * S, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const ledBezel = makeMesh('power_led_bezel', ledBezelGeo, matChrome);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(L.plinthW * 0.34, L.footH + L.plinthH * 0.5, L.plinthD * 0.5 - 0.002 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledJewel = makeMesh('power_led_jewel', new THREE.SphereGeometry(0.0075 * S, 10, 8), matGlow, false);
  ledJewel.position.set(L.plinthW * 0.34, L.footH + L.plinthH * 0.5, L.plinthD * 0.5 + 0.010 * S);
  animGroup.add(ledJewel);

  // 2. Platter Bearing Well & Spinning Platter Assembly (platter_pivot)
  const wellGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rPlatter * 0.36, -0.006 * S],
    [L.rPlatter * 0.36, 0.008 * S],
    [L.rPlatter * 0.30, 0.010 * S],
    [0, 0.010 * S]
  ], lodSeg(24, 14));
  const bearingWell = makeMesh('platter_bearing_well', wellGeo, matBrass);
  bearingWell.position.set(L.platterX, L.deckTopY, L.platterZ);
  animGroup.add(bearingWell);
  wellGeo.dispose();

  const platterPivot = markNamedPart(mountPivotAtLocal('platter_pivot', animGroup, [L.platterX, L.deckTopY, L.platterZ], {
    role: 'turntable_platter',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 33.3, spinAxis: 'y' }
  }));

  const platterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.006 * S],
    [L.rPlatter * 0.88, 0.006 * S],
    [L.rPlatter * 0.94, 0.012 * S],
    [L.rPlatter * 0.94, 0.025 * S],
    [L.rPlatter, 0.028 * S],
    [L.rPlatter, L.platterH - 0.004 * S],
    [L.rPlatter - 0.005 * S, L.platterH],
    [0, L.platterH]
  ], lodSeg(36, 22)));
  const platterMesh = markNamedPart(makeMesh('turntable_platter', platterGeo, matChrome));
  platterPivot.add(platterMesh);
  platterGeo.dispose();

  const strobeBandGeo = makeLatheProfile([
    [L.rPlatter * 0.985, 0.028 * S],
    [L.rPlatter + 0.0025 * S, 0.029 * S],
    [L.rPlatter + 0.0025 * S, L.platterH - 0.005 * S],
    [L.rPlatter * 0.985, L.platterH - 0.004 * S]
  ], lodSeg(36, 22));
  const strobeBand = makeMesh('platter_strobe_band', strobeBandGeo, matRubber);
  platterPivot.add(strobeBand);
  strobeBandGeo.dispose();

  const slipmatGeo = makeLatheProfile([
    [0, L.platterH - 0.002 * S],
    [L.rPlatter * 0.95, L.platterH - 0.002 * S],
    [L.rPlatter * 0.95, L.platterH + L.slipmatH],
    [0, L.platterH + L.slipmatH]
  ], lodSeg(32, 20));
  const slipmatMesh = markNamedPart(makeMesh('platter_slipmat', slipmatGeo, matRubber));
  platterPivot.add(slipmatMesh);
  slipmatGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.0075 * S, L.platterH + L.slipmatH + 0.024 * S],
    [0.005 * S, L.platterH + L.slipmatH + 0.032 * S],
    [0, L.platterH + L.slipmatH + 0.035 * S]
  ], 12);
  const spindleMesh = makeMesh('center_spindle', spindleGeo, matChrome);
  platterPivot.add(spindleMesh);
  spindleGeo.dispose();

  if (hasVinylRecord) {
    const rVinyl = L.rPlatter * 0.965;
    const vY0 = L.platterH + L.slipmatH - 0.001 * S;
    const vY1 = vY0 + L.vinylH;
    const vinylGeo = makeLatheProfile([
      [0, vY0],
      [rVinyl, vY0],
      [rVinyl, vY1 - 0.001 * S],
      [rVinyl * 0.96, vY1],
      [rVinyl * 0.72, vY1 - 0.0008 * S],
      [rVinyl * 0.54, vY1],
      [rVinyl * 0.36, vY1 - 0.0008 * S],
      [rVinyl * 0.34, vY1 + 0.001 * S],
      [0, vY1 + 0.001 * S]
    ], lodSeg(36, 22));
    const vinylMesh = markNamedPart(makeMesh('vinyl_lp_record', vinylGeo, matVinyl));
    platterPivot.add(vinylMesh);
    vinylGeo.dispose();

    const matLabelDecal = makeCanvasDecal('mat_vinyl_label_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = pal.label;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#1E2228';
      ctx2d.fillRect(0, cy - 16, w, 32);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SIDE A  33 RPM', cx, cy, w * 0.76);
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('HI-FI STEREO', cx, cy - 52, w * 0.60);
      ctx2d.fillText('ANALOG MASTER', cx, cy + 54, w * 0.64);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.55, metalness: 0.04 });
    const labelDiam = rVinyl * 0.62;
    mountSurfaceDecal('vinyl_center_label', vinylMesh, matLabelDecal, [labelDiam, labelDiam], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0025 * S,
      parent: platterPivot
    });

    const weightGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, vY1],
      [0.036 * S, vY1],
      [0.038 * S, vY1 + 0.012 * S],
      [0.032 * S, vY1 + 0.022 * S],
      [0.034 * S, vY1 + 0.030 * S],
      [0.028 * S, vY1 + 0.036 * S],
      [0, vY1 + 0.036 * S]
    ], lodSeg(20, 12)));
    const recordWeight = markNamedPart(makeMesh('brass_record_weight', weightGeo, matBrass));
    platterPivot.add(recordWeight);
    weightGeo.dispose();
  }

  // 3. Exposed Belt-Drive Motor Pulley & Exact Tangent Rubber Drive Belt
  const motorBaseGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rPulley * 1.45, -0.006 * S],
    [L.rPulley * 1.45, 0.008 * S],
    [L.rPulley * 1.20, 0.012 * S],
    [0, 0.012 * S]
  ], 16);
  const motorBase = makeMesh('drive_motor_flange', motorBaseGeo, matDeck);
  motorBase.position.set(L.pulleyX, L.deckTopY, L.pulleyZ);
  animGroup.add(motorBase);
  motorBaseGeo.dispose();

  const pulleyPivot = markNamedPart(mountPivotAtLocal('motor_pulley_pivot', animGroup, [L.pulleyX, L.deckTopY, L.pulleyZ], {
    role: 'drive_pulley',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 166.5, spinAxis: 'y' }
  }));

  const pulleyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.008 * S],
    [L.rPulley * 1.08, 0.008 * S],
    [L.rPulley * 1.08, 0.014 * S],
    [L.rPulley * 0.92, 0.015 * S],
    [L.rPulley * 0.92, 0.024 * S],
    [L.rPulley * 1.08, 0.025 * S],
    [L.rPulley * 1.08, 0.031 * S],
    [L.rPulley * 0.72, 0.036 * S],
    [0, 0.036 * S]
  ], 18));
  const pulleyMesh = markNamedPart(makeMesh('brass_motor_pulley', pulleyGeo, matBrass));
  pulleyPivot.add(pulleyMesh);
  pulleyGeo.dispose();

  // Compute exact outer-tangent belt path around platter groove and pulley groove
  const rBeltPlatter = L.rPlatter * 0.946;
  const rBeltPulley = L.rPulley * 0.96;
  const bDx = L.pulleyX - L.platterX;
  const bDz = L.pulleyZ - L.platterZ;
  const bDist = Math.hypot(bDx, bDz);
  const bBaseAng = Math.atan2(bDz, bDx);
  const bAlpha = Math.acos(clamp((rBeltPlatter - rBeltPulley) / bDist, -0.98, 0.98, 0));
  const beltPts = [];
  const platterArcSegs = 24;
  const a1Start = bBaseAng + bAlpha;
  const a1End = bBaseAng + Math.PI * 2 - bAlpha;
  for (let i = 0; i <= platterArcSegs; i++) {
    const a = a1Start + (a1End - a1Start) * (i / platterArcSegs);
    beltPts.push([L.platterX + Math.cos(a) * rBeltPlatter, L.beltY, L.platterZ + Math.sin(a) * rBeltPlatter]);
  }
  const pulleyArcSegs = 10;
  const a2Start = bBaseAng - bAlpha;
  const a2End = bBaseAng + bAlpha;
  for (let i = 0; i <= pulleyArcSegs; i++) {
    const a = a2Start + (a2End - a2Start) * (i / pulleyArcSegs);
    beltPts.push([L.pulleyX + Math.cos(a) * rBeltPulley, L.beltY, L.pulleyZ + Math.sin(a) * rBeltPulley]);
  }
  const beltGeo = makeTaperedTube(beltPts, 0.0038 * S, lodSeg(48, 28), 8, {
    closed: true, profile: 'strap', aspect: 2.3, normalHint: [0, 1, 0]
  });
  const driveBelt = markNamedPart(makeMesh('rubber_drive_belt', beltGeo, matRubber));
  animGroup.add(driveBelt);
  beltGeo.dispose();

  // 4. Precision Tonearm Pedestal & Articulated S-Tonearm (tonearm_yaw_pivot -> tonearm_pitch_pivot)
  const armBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S],
    [L.rArmBase, -0.006 * S],
    [L.rArmBase, 0.016 * S],
    [L.rArmBase * 0.84, 0.022 * S],
    [L.rArmBase * 0.84, 0.040 * S],
    [L.rArmBase * 0.62, 0.048 * S],
    [L.rArmBase * 0.45, 0.062 * S],
    [0, 0.062 * S]
  ], lodSeg(22, 14)));
  const armBaseMesh = markNamedPart(makeMesh('tonearm_pedestal', armBaseGeo, matDeck));
  armBaseMesh.position.set(L.armX, L.deckTopY, L.armZ);
  animGroup.add(armBaseMesh);
  armBaseGeo.dispose();

  const antiSkateGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.018 * S], [0.011 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const antiSkateKnob = makeMesh('anti_skate_dial', antiSkateGeo, matBrass);
  antiSkateKnob.position.set(L.armX + L.rArmBase * 0.92, L.deckTopY + 0.010 * S, L.armZ + 0.022 * S);
  animGroup.add(antiSkateKnob);
  antiSkateGeo.dispose();

  // Tonearm rest post & cradle
  const restX = L.armX + 0.008 * S;
  const restZ = L.armZ + L.armLen * 0.56;
  const restPost = makeStrutBetween(
    'tonearm_rest_post',
    [restX, L.deckTopY - 0.006 * S, restZ],
    [restX, L.deckTopY + 0.056 * S, restZ],
    0.007 * S, matChrome, { parent: animGroup }
  );
  const restCradleGeo = makeRoundedBox(0.026 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  const restCradle = makeMesh('tonearm_rest_cradle', restCradleGeo, matRubber);
  restCradle.position.set(restX, L.deckTopY + 0.058 * S, restZ);
  animGroup.add(restCradle);
  restCradleGeo.dispose();

  // Tonearm Yaw & Pitch Pivots
  const tonearmYawPivot = markNamedPart(mountPivotAtLocal('tonearm_yaw_pivot', animGroup, [L.armX, L.deckTopY + 0.062 * S, L.armZ], {
    role: 'tonearm_sweep',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-52, 8] }
  }));
  const yawPreviewRad = hasVinylRecord ? -0.62 : 0.0;
  const tonearmYawOffset = makeOffsetGroup(tonearmYawPivot, 'tonearm_yaw_offset', { rot: [0, yawPreviewRad, 0] });

  const gimbalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.044 * S, 0.008 * S, 1, 2.4));
  const gimbalMesh = makeMesh('tonearm_gimbal', gimbalGeo, matChrome);
  gimbalMesh.position.set(0, 0.012 * S, 0);
  tonearmYawOffset.add(gimbalMesh);
  gimbalGeo.dispose();

  const tonearmPitchPivot = markNamedPart(mountPivotAtLocal('tonearm_pitch_pivot', tonearmYawOffset, [0, 0.014 * S, 0], {
    role: 'tonearm_lift',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-14, 6] }
  }));
  const pitchPreviewRad = hasVinylRecord ? 0.055 : -0.02;
  const tonearmPitchOffset = makeOffsetGroup(tonearmPitchPivot, 'tonearm_pitch_offset', { rot: [pitchPreviewRad, 0, 0] });

  // S-Shaped Tonearm Wand
  const armPts = [
    [0, 0, -0.072 * S],
    [0, 0, 0],
    [0.010 * S, 0, L.armLen * 0.34],
    [0.014 * S, 0, L.armLen * 0.62],
    [-0.016 * S, 0, L.armLen * 0.86],
    [-0.034 * S, -0.002 * S, L.armLen]
  ];
  const armTubeGeo = makeTaperedTube(armPts, [0.0055 * S, 0.006 * S, 0.0055 * S, 0.005 * S, 0.0046 * S, 0.0045 * S], 24, 10);
  const armTube = markNamedPart(makeMesh('tonearm_s_tube', armTubeGeo, matChrome));
  tonearmPitchOffset.add(armTube);
  armTubeGeo.dispose();

  // Rear Brass Counterweight
  const cwGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S], [0.021 * S, -0.022 * S], [0.023 * S, -0.016 * S],
    [0.023 * S, 0.016 * S], [0.021 * S, 0.022 * S], [0, 0.022 * S]
  ], 18));
  const counterweight = markNamedPart(makeMesh('tonearm_counterweight', cwGeo, matBrass));
  counterweight.rotation.x = Math.PI * 0.5;
  counterweight.position.set(0, 0, -0.058 * S);
  tonearmPitchOffset.add(counterweight);
  cwGeo.dispose();

  // Headshell, Finger Lift & Phono Cartridge
  const headGroup = makeOffsetGroup(tonearmPitchOffset, 'tonearm_headshell_mount', {
    pos: [-0.034 * S, -0.002 * S, L.armLen],
    rot: [0, -0.34, 0]
  });
  const headshellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.012 * S, 0.056 * S, 0.004 * S, 1, 2.4));
  const headshell = markNamedPart(makeMesh('tonearm_headshell', headshellGeo, matRubber));
  headshell.position.set(0, 0, 0.024 * S);
  headGroup.add(headshell);
  headshellGeo.dispose();

  const cartGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.018 * S, 0.034 * S, 0.003 * S, 1, 2.4));
  const cartridge = makeMesh('phono_cartridge', cartGeo, matBrass);
  cartridge.position.set(0, -0.013 * S, 0.028 * S);
  headGroup.add(cartridge);
  cartGeo.dispose();

  const liftArm = makeStrutBetween(
    'headshell_finger_lift',
    [0.012 * S, 0.002 * S, 0.034 * S],
    [0.034 * S, 0.009 * S, 0.044 * S],
    0.0026 * S, matChrome, { parent: headGroup }
  );

  // 5. Front-Right Control Deck: Start/Stop, Speed Dial, Pitch Fader & Strobe Lamp
  const ctrlZ = L.plinthD * 0.34;
  const startBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, 0.056 * S, 0.007 * S, 1, 2.4));
  const startBtn = markNamedPart(makeMesh('start_stop_button', startBaseGeo, matChrome));
  startBtn.position.set(-L.plinthW * 0.39, L.deckTopY + 0.006 * S, ctrlZ);
  animGroup.add(startBtn);
  startBaseGeo.dispose();

  const startRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0035 * S, 8, 18);
  const startRing = makeMesh('start_stop_glow_ring', startRingGeo, matGlow, false);
  startRing.rotation.x = Math.PI * 0.5;
  startRing.position.set(-L.plinthW * 0.39, L.deckTopY + 0.014 * S, ctrlZ);
  animGroup.add(startRing);
  startRingGeo.dispose();

  // Strobe Illuminator Tower (near front-left platter edge)
  const strobeX = -L.plinthW * 0.39;
  const strobeZ = L.plinthD * 0.16;
  const strobeTowerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.004 * S], [0.018 * S, -0.004 * S], [0.016 * S, 0.036 * S], [0.010 * S, 0.042 * S], [0, 0.042 * S]
  ], 14));
  const strobeTower = markNamedPart(makeMesh('strobe_lamp_tower', strobeTowerGeo, matDeck));
  strobeTower.position.set(strobeX, L.deckTopY, strobeZ);
  animGroup.add(strobeTower);
  strobeTowerGeo.dispose();

  const strobeLens = makeMesh('strobe_lamp_lens', new THREE.SphereGeometry(0.0085 * S, 10, 8), matGlow, false);
  strobeLens.position.set(strobeX + 0.012 * S, L.deckTopY + 0.028 * S, strobeZ - 0.006 * S);
  animGroup.add(strobeLens);

  // Speed Selector Rotary Knob (33/45 RPM)
  const speedKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.004 * S], [0.024 * S, -0.004 * S], [0.024 * S, 0.020 * S], [0.020 * S, 0.024 * S], [0, 0.024 * S]
  ], 18));
  const speedKnob = markNamedPart(makeMesh('speed_selector_knob', speedKnobGeo, matChrome));
  speedKnob.position.set(L.armX - 0.048 * S, L.deckTopY, ctrlZ);
  animGroup.add(speedKnob);
  speedKnobGeo.dispose();

  // Pitch Control Recessed Fader Bay + Slider Cap
  const pitchBayGeo = makeRecessedPanel(0.048 * S, 0.014 * S, 0.132 * S, 0.012 * S, 0.009 * S, 0.003 * S, { upAxis: '+y' });
  const pitchBay = markNamedPart(makeMesh('pitch_fader_bay', pitchBayGeo, matRubber));
  pitchBay.position.set(L.armX + 0.042 * S, L.deckTopY + 0.003 * S, L.plinthD * 0.24);
  animGroup.add(pitchBay);
  pitchBayGeo.dispose();

  const faderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.4));
  const faderCap = makeMesh('pitch_fader_cap', faderCapGeo, matBrass);
  faderCap.position.set(L.armX + 0.042 * S, L.deckTopY + 0.013 * S, L.plinthD * 0.24);
  animGroup.add(faderCap);
  faderCapGeo.dispose();

  // 45-RPM Aluminum Puck Adapter docked on rear-right corner
  const puckGeo = makeLatheProfile([
    [0.008 * S, -0.004 * S], [0.022 * S, -0.004 * S], [0.022 * S, 0.012 * S], [0.008 * S, 0.012 * S]
  ], 16);
  const puckAdapter = makeMesh('rpm_45_adapter_puck', puckGeo, matBrass);
  puckAdapter.position.set(L.plinthW * 0.38, L.deckTopY, -L.plinthD * 0.36);
  animGroup.add(puckAdapter);
  puckGeo.dispose();

  // 6. Back-3/4 Polish: Rear RCA Terminal Plate, Ground Post, Power Inlet & Hinges
  const rearBayGeo = makeRecessedPanel(0.24 * S, 0.052 * S, 0.022 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_io_terminal_plate', rearBayGeo, matRubber));
  rearBay.position.set(L.plinthW * 0.14, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.003 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rcaGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.016 * S], [0.007 * S, 0.018 * S], [0, 0.018 * S]
  ], 12);
  const rcaL = makeMesh('rear_rca_left', rcaGeo, matRcaWhite);
  rcaL.rotation.x = -Math.PI * 0.5;
  rcaL.position.set(L.plinthW * 0.14 - 0.068 * S, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.008 * S);
  animGroup.add(rcaL);

  const rcaR = makeMesh('rear_rca_right', rcaGeo, matRcaRed);
  rcaR.rotation.x = -Math.PI * 0.5;
  rcaR.position.set(L.plinthW * 0.14 - 0.036 * S, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.008 * S);
  animGroup.add(rcaR);

  const gndPost = makeMesh('rear_gnd_thumbscrew', rcaGeo, matBrass);
  gndPost.rotation.x = -Math.PI * 0.5;
  gndPost.position.set(L.plinthW * 0.14 + 0.006 * S, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.008 * S);
  animGroup.add(gndPost);
  rcaGeo.dispose();

  const powerInletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const powerInlet = makeMesh('rear_ac_inlet', powerInletGeo, matDeck);
  powerInlet.position.set(L.plinthW * 0.14 + 0.068 * S, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.009 * S);
  animGroup.add(powerInlet);
  powerInletGeo.dispose();

  // Rear Plinth Hinge Bases
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.050 * S, 0.022 * S, 0.005 * S, 1, 2.4));
  for (const [hIdx, hx] of [[1, -L.plinthW * 0.30], [2, L.plinthW * 0.30]]) {
    const hb = makeMesh(`rear_hinge_base_${hIdx}`, hingeBaseGeo, matChrome);
    hb.position.set(hx, L.plinthTopY - 0.016 * S, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(hb);
  }
  hingeBaseGeo.dispose();

  // 7. Hinged Clear Acrylic Dust Cover (lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.28, 0, 0] });

  const cw = L.plinthW - 0.012 * S;
  const cd = L.plinthD - 0.012 * S;
  const wt = L.coverWall;
  const ch = L.coverH;

  const topSlabGeo = makeRoundedBox(cw, wt, cd, 0.005 * S, 1, 2.4);
  const lidTop = markNamedPart(makeMesh('dust_cover_top', topSlabGeo, matAcrylic, false));
  lidTop.position.set(0, ch - wt * 0.5, L.plinthD * 0.5);
  lidTop.userData.aoOccluder = false;
  lidOffset.add(lidTop);
  topSlabGeo.dispose();

  const fbWallGeo = makeRoundedBox(cw - wt * 2, ch - wt, wt, 0.003 * S, 1, 2.4);
  const lidFront = makeMesh('dust_cover_front', fbWallGeo, matAcrylic, false);
  lidFront.position.set(0, (ch - wt) * 0.5, L.plinthD - wt * 0.5 - 0.006 * S);
  lidFront.userData.aoOccluder = false;
  lidOffset.add(lidFront);

  const lidBack = makeMesh('dust_cover_back', fbWallGeo, matAcrylic, false);
  lidBack.position.set(0, (ch - wt) * 0.5, wt * 0.5 + 0.006 * S);
  lidBack.userData.aoOccluder = false;
  lidOffset.add(lidBack);
  fbWallGeo.dispose();

  const lrWallGeo = makeRoundedBox(wt, ch - wt, cd, 0.003 * S, 1, 2.4);
  for (const [sTag, sx] of [['l', -1], ['r', 1]]) {
    const sideWall = makeMesh(`dust_cover_side_${sTag}`, lrWallGeo, matAcrylic, false);
    sideWall.position.set(sx * (cw * 0.5 - wt * 0.5), (ch - wt) * 0.5, L.plinthD * 0.5);
    sideWall.userData.aoOccluder = false;
    lidOffset.add(sideWall);
  }
  lrWallGeo.dispose();

  // Chrome Dust Cover Hinge Brackets & Front Finger Lift Lip
  const lidBracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0], [0.018 * S, 0], [0.018 * S, 0.036 * S], [-0.018 * S, 0.036 * S]],
    0.018 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  for (const [hIdx, hx] of [[1, -L.plinthW * 0.30], [2, L.plinthW * 0.30]]) {
    const lb = makeMesh(`lid_hinge_bracket_${hIdx}`, lidBracketGeo, matChrome);
    lb.position.set(hx, 0.006 * S, 0.004 * S);
    lidOffset.add(lb);
  }
  lidBracketGeo.dispose();

  const liftLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.4));
  const liftLip = makeMesh('dust_cover_lift_lip', liftLipGeo, matChrome);
  liftLip.position.set(0, 0.008 * S, L.plinthD - 0.002 * S);
  lidOffset.add(liftLip);
  liftLipGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', platterPivot, [0, L.platterTopLocalY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.coverH, L.plinthD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, deckMesh, platterMesh], {
    name: 'col_turntable_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([lidTop, lidFront, lidBack], {
    name: 'col_dust_cover',
    type: 'box',
    parentNode: lidOffset,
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