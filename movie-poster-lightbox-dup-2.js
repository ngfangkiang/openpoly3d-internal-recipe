// Asset: movie_poster_lightbox | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Illuminated cinema lobby poster lightbox with side-hinged glass door, backlit poster cavity,
// optional Art-Deco "NOW SHOWING" marquee crown, and full day/night emissive hot-reload.

export const meta = {
  id: 'movie_poster_lightbox',
  name: 'Movie Poster Lightbox',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['cinema', 'movie', 'poster', 'lightbox', 'signage', 'marquee', 'theater', 'display'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed backlit display bay behind the hinged glass door for poster swaps or status VFX',
    top_stack: 'Top center of the cabinet or marquee crown for accent signage or small props',
    slot_1: 'Front-right pedestal ledge for ticket flyers, mini cones, or stanchion accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_cinema',
      options: ['classic_cinema', 'neon_multiplex', 'vintage_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    posterWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.10,
      step: 0.06
    },
    hasMarqueeHeader: {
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
      label: 'Classic Cinema Lightbox',
      values: { colorway: 'classic_cinema', accentColor: '', posterWidth: 0.86, hasMarqueeHeader: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slim Display',
      values: { colorway: 'neon_multiplex', accentColor: '', posterWidth: 0.68, hasMarqueeHeader: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Premiere Showcase',
      values: { colorway: 'vintage_brass', accentColor: '', posterWidth: 1.10, hasMarqueeHeader: true, openAmount: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Premiere Night Glow',
      values: { colorway: 'classic_cinema', accentColor: '#FF9E2C', posterWidth: 0.92, hasMarqueeHeader: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Neon Multiplex',
      values: { colorway: 'neon_multiplex', accentColor: '#00E5FF', posterWidth: 1.04, hasMarqueeHeader: false, openAmount: 0.6, nightMode: true, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cinema_velvet_stanchion',
    'retro_ticket_booth',
    'popcorn_concession_cart',
    'wall_marquee_signboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_cinema', 'neon_multiplex', 'vintage_brass'], 'classic_cinema');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const posterWidth = clamp(options.posterWidth, 0.68, 1.10, 0.86);
  const hasMarqueeHeader = options.hasMarqueeHeader !== undefined ? Boolean(options.hasMarqueeHeader) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, posterWidth, hasMarqueeHeader, openAmount, nightMode, scale: scaleVal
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
    classic_cinema: {
      body: '#7A1F2B',
      trim: '#D4A24C',
      iron: '#2F3540',
      liner: '#22181E',
      led: '#FF9E2C',
      posterGlow: '#FFF2DC'
    },
    neon_multiplex: {
      body: '#2C3442',
      trim: '#B8C4D0',
      iron: '#1F242D',
      liner: '#18202B',
      led: '#00E5FF',
      posterGlow: '#E6F9FF'
    },
    vintage_brass: {
      body: '#2E4036',
      trim: '#E0B252',
      iron: '#362D27',
      liner: '#261F1B',
      led: '#FFB347',
      posterGlow: '#FFF4DF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_cinema;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const cabW = (posterWidth + 0.14) * S;
  const cabH = 1.38 * S;
  const cabD = 0.16 * S;
  const frameBorder = 0.065 * S;
  const recessDepth = 0.088 * S;
  const footH = 0.024 * S;
  const plinthH = 0.082 * S;
  const plinthW = cabW + 0.18 * S;
  const plinthD = 0.42 * S;
  const riserH = 0.34 * S;
  const plinthTopY = footH + plinthH;
  const cabBotY = plinthTopY + riserH;
  const cabCenterY = cabBotY + cabH * 0.5;
  const cabTopY = cabBotY + cabH;
  const zRecessBack = cabD * 0.5 - recessDepth;
  const doorThick = 0.032 * S;
  const doorBarW = 0.052 * S;
  const marqueeH = 0.25 * S;
  const marqueeW = cabW * 0.94;
  const marqueeD = cabD * 0.88;
  const marqueeTopY = cabTopY + marqueeH;
  const rBulb = 0.015 * S;
  const rRivet = 0.008 * S;
  const rHinge = 0.014 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, frameBorder, recessDepth,
    footH, plinthH, plinthW, plinthD, riserH, plinthTopY,
    cabBotY, cabCenterY, cabTopY, zRecessBack,
    doorThick, doorBarW, marqueeH, marqueeW, marqueeD, marqueeTopY,
    rBulb, rRivet, rHinge, hasMarqueeHeader
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matBody = makeMat('mat_cabinet_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.20,
    hdrMetalness: 0.38,
    microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_frame_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dark_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.78,
    metalness: 0.14,
    microKind: 'metal'
  });
  const matLiner = makeMat('mat_velvet_liner', 'cloth_accent', {
    color: pal.liner,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'cloth'
  });
  const matGlass = makeMat('mat_door_glass', 'glass_clear', {
    color: '#DDF4FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_led_accent', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPosterDecal = makeCanvasDecal('mat_poster_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#101935');
    grad.addColorStop(0.45, '#2B2D6E');
    grad.addColorStop(0.76, '#D95D39');
    grad.addColorStop(1, '#1A1324');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#FFE4A3';
    for (let i = 0; i < 28; i++) {
      const sx = ((i * 73) % (w - 40)) + 20;
      const sy = ((i * 41) % Math.floor(h * 0.42)) + 18;
      ctx2d.beginPath();
      ctx2d.arc(sx, sy, (i % 3 === 0) ? 2.4 : 1.4, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#FFBE55';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.54, w * 0.27, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FF7E47';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.54, w * 0.21, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#141122';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.72);
    ctx2d.lineTo(w * 0.22, h * 0.56);
    ctx2d.lineTo(w * 0.42, h * 0.67);
    ctx2d.lineTo(w * 0.66, h * 0.51);
    ctx2d.lineTo(w * 0.85, h * 0.64);
    ctx2d.lineTo(w, h * 0.58);
    ctx2d.lineTo(w, h);
    ctx2d.lineTo(0, h);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.strokeStyle = '#FFD166';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('STARLIGHT', w * 0.5, h * 0.18, w - 56);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 50px sans-serif';
    ctx2d.fillText('ODYSSEY', w * 0.5, h * 0.27, w - 56);

    ctx2d.fillStyle = '#E8ECF4';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('IN STEREOPHONIC 70MM', w * 0.5, h * 0.84, w - 64);
    ctx2d.fillStyle = '#FFBE55';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('NOW PLAYING IN THEATERS', w * 0.5, h * 0.91, w - 64);
  }, {
    width: 384,
    height: 512,
    transparent: false,
    roughness: 0.36,
    metalness: 0.04,
    emissive: pal.posterGlow,
    emissiveIntensity: nightMode ? 0.88 : 0.16,
    dayEmissive: pal.posterGlow,
    dayEmissiveIntensity: 0.16,
    nightEmissive: pal.posterGlow,
    nightEmissiveIntensity: 0.88
  });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8293D';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#B8293D';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.fillText('NOW SHOWING', w * 0.5, h * 0.52, w - 56);
  }, {
    width: 512,
    height: 128,
    transparent: false,
    roughness: 0.32,
    metalness: 0.05,
    emissive: '#FFF4DC',
    emissiveIntensity: nightMode ? 0.92 : 0.15,
    dayEmissive: '#FFF4DC',
    dayEmissiveIntensity: 0.15,
    nightEmissive: '#FFF4DC',
    nightEmissiveIntensity: 0.92
  });

  const matBackSpecDecal = makeCanvasDecal('mat_back_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#202630';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CINE-LUX MODEL 70', w * 0.5, 42, w - 28);
    ctx2d.fillStyle = '#FFB347';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('120V AC · LED BACKLIT', w * 0.5, 76, w - 28);
    ctx2d.fillStyle = '#9BA8B8';
    ctx2d.font = '14px sans-serif';
    ctx2d.fillText('OPEN DOOR TO SERVICE', w * 0.5, 104, w - 28);
  }, {
    width: 256,
    height: 128,
    transparent: false,
    roughness: 0.42,
    metalness: 0.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_cinema;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cabinet_body) matByName.mat_cabinet_body.color.set(p.body);
    if (matByName.mat_frame_trim) matByName.mat_frame_trim.color.set(p.trim);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_velvet_liner) matByName.mat_velvet_liner.color.set(p.liner);
    if (matByName.mat_led_accent) {
      matByName.mat_led_accent.color.set(lHex);
      setDayEmissive(matByName.mat_led_accent, lHex, 0.22);
      setNightEmissive(matByName.mat_led_accent, lHex, 1.45);
    }
    if (matByName.mat_poster_decal) {
      setDayEmissive(matByName.mat_poster_decal, p.posterGlow, 0.16);
      setNightEmissive(matByName.mat_poster_decal, p.posterGlow, 0.88);
    }
    if (matByName.mat_marquee_decal) {
      setDayEmissive(matByName.mat_marquee_decal, '#FFF4DC', 0.15);
      setNightEmissive(matByName.mat_marquee_decal, '#FFF4DC', 0.92);
    }
  });

  // 1. Weighted Cinema Pedestal Base
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.footH, 0.085 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matLiner);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.065 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.065 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, smooth, 0.95));
  const plinthMesh = markNamedPart(makeMesh('pedestal_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.06 * S, 0.022 * S, L.plinthD - 0.06 * S, 0.006 * S, 1, 2.6));
  const plinthBand = makeMesh('pedestal_trim_band', plinthBandGeo, matTrim);
  plinthBand.position.set(0, L.plinthTopY + 0.008 * S, 0);
  animGroup.add(plinthBand);
  plinthBandGeo.dispose();

  const riserW = L.cabW * 0.72;
  const riserD = L.cabD + 0.06 * S;
  const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(riserW, L.riserH + 0.02 * S, riserD, 0.014 * S, 2, smooth, 0.90));
  const riserMesh = markNamedPart(makeMesh('pedestal_riser', riserGeo, matBody));
  riserMesh.position.set(0, L.plinthTopY + L.riserH * 0.5, 0);
  animGroup.add(riserMesh);
  riserGeo.dispose();

  const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(riserW * 0.76, L.riserH * 0.62, 0.018 * S, 0.005 * S, 1, 2.6));
  const kickFront = makeMesh('pedestal_front_plate', kickGeo, matIron);
  kickFront.position.set(0, L.plinthTopY + L.riserH * 0.48, riserD * 0.5 + 0.004 * S);
  animGroup.add(kickFront);
  kickGeo.dispose();

  const buttressPts = [
    [-L.plinthD * 0.34, 0],
    [L.plinthD * 0.34, 0],
    [riserD * 0.48, L.riserH * 0.82],
    [-riserD * 0.48, L.riserH * 0.82]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.036 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const buttress = makeMesh(`pedestal_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matTrim);
    buttress.position.set(sx * (riserW * 0.5 + 0.012 * S), L.plinthTopY + 0.006 * S, 0);
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  // 2. Main Recessed Lightbox Cabinet
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.frameBorder, L.recessDepth, 0.014 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('lightbox_cabinet', cabGeo, matBody));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const posterW = L.cabW - L.frameBorder * 2 - 0.022 * S;
  const posterH = L.cabH - L.frameBorder * 2 - 0.022 * S;
  const boardThick = 0.014 * S;
  const boardGeo = makeRoundedBox(posterW, posterH, boardThick, 0.004 * S, 1, 2.5);
  const posterBoard = markNamedPart(makeMesh('poster_backplate', boardGeo, matLiner));
  posterBoard.position.set(0, L.cabCenterY, L.zRecessBack + boardThick * 0.5 + 0.002 * S);
  animGroup.add(posterBoard);
  boardGeo.dispose();

  mountSurfaceDecal('poster_art_decal', posterBoard, matPosterDecal, [posterW * 0.96, posterH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.032 * S, 0.012 * S, 0.003 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const clip = makeMesh(`poster_clip_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, clipGeo, matTrim);
      clip.position.set(sx * (posterW * 0.45), L.cabCenterY + sy * (posterH * 0.46), L.zRecessBack + boardThick + 0.008 * S);
      animGroup.add(clip);
    }
  }
  clipGeo.dispose();

  const ledBarGeo = makeRoundedBox(0.014 * S, posterH * 0.92, 0.014 * S, 0.004 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const ledBar = makeMesh(`interior_led_bar_${sx > 0 ? 'l' : 'r'}`, ledBarGeo, matLed, false);
    ledBar.position.set(sx * (L.cabW * 0.5 - L.frameBorder - 0.008 * S), L.cabCenterY, L.zRecessBack + L.recessDepth * 0.46);
    animGroup.add(ledBar);
  }
  ledBarGeo.dispose();

  // Side Fluting Rails & Key Lock Assembly
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.cabH * 0.88, L.cabD * 0.52, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`cabinet_side_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matTrim);
    rail.position.set(sx * (L.cabW * 0.5 + 0.006 * S), L.cabCenterY, -0.006 * S);
    animGroup.add(rail);
  }
  sideRailGeo.dispose();

  const lockBodyGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.020 * S], [0.012 * S, 0.026 * S], [0, 0.026 * S]
  ], 12);
  const lockCyl = markNamedPart(makeMesh('cabinet_side_lock', lockBodyGeo, matIron));
  lockCyl.rotation.z = -Math.PI * 0.5;
  lockCyl.position.set(L.cabW * 0.5 + 0.012 * S, L.cabCenterY, L.cabD * 0.24);
  animGroup.add(lockCyl);
  lockBodyGeo.dispose();

  // Back Service Panel, Louvers, Power Box & Conduit (Back-3/4 Detail)
  const backPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.82, L.cabH * 0.82, 0.018 * S, 0.006 * S, 1, 2.6));
  const backPanel = markNamedPart(makeMesh('cabinet_back_panel', backPanelGeo, matIron));
  backPanel.position.set(0, L.cabCenterY, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  mountSurfaceDecal('back_spec_plate', backPanel, matBackSpecDecal, [0.22 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, -0.18 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.58, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`back_vent_louver_${i + 1}`, louverGeo, matTrim);
    louver.position.set(0, L.cabCenterY + L.cabH * 0.28 - i * 0.044 * S, -L.cabD * 0.5 - 0.018 * S);
    louver.rotation.x = 0.32;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.048 * S, 0.008 * S, 1, 2.6));
  const jBox = markNamedPart(makeMesh('back_power_box', jBoxGeo, matIron));
  jBox.position.set(-L.cabW * 0.22, L.cabBotY + 0.14 * S, -L.cabD * 0.5 - 0.024 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  const conduitPts = [
    [-L.cabW * 0.22, L.cabBotY + 0.095 * S, -L.cabD * 0.5 - 0.024 * S],
    [-L.cabW * 0.22, L.cabBotY - 0.04 * S, -L.cabD * 0.5 - 0.042 * S],
    [-L.cabW * 0.16, L.plinthTopY + 0.14 * S, -riserD * 0.5 - 0.015 * S],
    [-L.cabW * 0.12, L.plinthTopY + 0.06 * S, -riserD * 0.36]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.012 * S, 14, 8, { capEnds: true });
  const conduitMesh = makeMesh('back_power_conduit', conduitGeo, matTrim);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // Top Flashing Cap (Top-Down Detail)
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.03 * S, 0.022 * S, L.cabD - 0.03 * S, 0.006 * S, 1, 2.6));
  const topCap = makeMesh('cabinet_top_cap', topCapGeo, matIron);
  topCap.position.set(0, L.cabTopY + 0.006 * S, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  // 3. Hinged Front Glass Door (Viewer-Left Hinge at -X, Opens Outward via -Y)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.cabW * 0.5, L.cabCenterY, L.cabD * 0.5 + 0.004 * S], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const horizRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.doorBarW, L.doorThick, 0.007 * S, 1, 2.8));
  const vertRailH = L.cabH - L.doorBarW * 2 - 0.004 * S;
  const vertRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorBarW, vertRailH, L.doorThick - 0.004 * S, 0.006 * S, 1, 2.8));

  const doorTopRail = markNamedPart(makeMesh('door_frame_top', horizRailGeo, matTrim));
  doorTopRail.position.set(L.cabW * 0.5, L.cabH * 0.5 - L.doorBarW * 0.5, L.doorThick * 0.5);
  doorLOffset.add(doorTopRail);

  const doorBotRail = makeMesh('door_frame_bottom', horizRailGeo, matTrim);
  doorBotRail.position.set(L.cabW * 0.5, -L.cabH * 0.5 + L.doorBarW * 0.5, L.doorThick * 0.5);
  doorLOffset.add(doorBotRail);

  const doorLeftRail = makeMesh('door_frame_left', vertRailGeo, matTrim);
  doorLeftRail.position.set(L.doorBarW * 0.5, 0, L.doorThick * 0.5);
  doorLOffset.add(doorLeftRail);

  const doorRightRail = makeMesh('door_frame_right', vertRailGeo, matTrim);
  doorRightRail.position.set(L.cabW - L.doorBarW * 0.5, 0, L.doorThick * 0.5);
  doorLOffset.add(doorRightRail);
  horizRailGeo.dispose();
  vertRailGeo.dispose();

  const glassW = L.cabW - L.doorBarW * 1.85;
  const glassH = L.cabH - L.doorBarW * 1.85;
  const glassGeo = makeRoundedBox(glassW, glassH, 0.008 * S, 0.002 * S, 1, 2.5);
  const doorGlass = markNamedPart(makeMesh('door_glass_pane', glassGeo, matGlass, false));
  doorGlass.position.set(L.cabW * 0.5, 0, L.doorThick * 0.42);
  doorLOffset.add(doorGlass);
  glassGeo.dispose();

  const cornerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [cx, cy, tag] of [
    [0.032 * S, L.cabH * 0.5 - 0.032 * S, 'tl'],
    [L.cabW - 0.032 * S, L.cabH * 0.5 - 0.032 * S, 'tr'],
    [0.032 * S, -L.cabH * 0.5 + 0.032 * S, 'bl'],
    [L.cabW - 0.032 * S, -L.cabH * 0.5 + 0.032 * S, 'br']
  ]) {
    const plate = makeMesh(`door_corner_${tag}`, cornerPlateGeo, matBody);
    plate.position.set(cx, cy, L.doorThick + 0.003 * S);
    doorLOffset.add(plate);

    const rivet = makeMesh(`door_rivet_${tag}`, rivetGeo, matTrim);
    rivet.position.set(cx, cy, L.doorThick + 0.010 * S);
    doorLOffset.add(rivet);
  }
  cornerPlateGeo.dispose();
  rivetGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.072 * S, 10);
  for (const [hIdx, hy] of [[1, L.cabH * 0.34], [2, 0], [3, -L.cabH * 0.34]]) {
    const knuckle = makeMesh(`door_hinge_${hIdx}`, hingeKnuckleGeo, matIron);
    knuckle.position.set(-0.002 * S, hy, 0);
    doorLOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.14 * S, 0.026 * S, 0.005 * S, 1, 2.6));
  const doorHandle = markNamedPart(makeMesh('door_pull_handle', handleBarGeo, matIron));
  doorHandle.position.set(L.cabW - L.doorBarW * 0.45, 0, L.doorThick + 0.014 * S);
  doorLOffset.add(doorHandle);
  handleBarGeo.dispose();

  // 4. Optional Illuminated Art-Deco Marquee Header
  if (L.hasMarqueeHeader) {
    const mqGeo = makeRecessedPanel(L.marqueeW, L.marqueeH, L.marqueeD, 0.034 * S, 0.036 * S, 0.010 * S, { upAxis: '+z' });
    const mqMesh = markNamedPart(makeMesh('marquee_crown_box', mqGeo, matBody));
    mqMesh.position.set(0, L.cabTopY + L.marqueeH * 0.5 - 0.008 * S, -0.008 * S);
    animGroup.add(mqMesh);
    mqGeo.dispose();

    const mqSignW = L.marqueeW - 0.078 * S;
    const mqSignH = L.marqueeH - 0.078 * S;
    const mqPlateGeo = makeRoundedBox(mqSignW, mqSignH, 0.012 * S, 0.003 * S, 1, 2.5);
    const mqPlate = makeMesh('marquee_sign_plate', mqPlateGeo, matLiner);
    mqPlate.position.set(0, L.cabTopY + L.marqueeH * 0.5 - 0.008 * S, -0.008 * S + L.marqueeD * 0.5 - 0.028 * S);
    animGroup.add(mqPlate);
    mqPlateGeo.dispose();

    mountSurfaceDecal('marquee_header_decal', mqPlate, matMarqueeDecal, [mqSignW * 0.96, mqSignH * 0.94], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const crestPts = [
      [-L.marqueeW * 0.34, 0],
      [L.marqueeW * 0.34, 0],
      [L.marqueeW * 0.24, 0.058 * S],
      [0, 0.082 * S],
      [-L.marqueeW * 0.24, 0.058 * S]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, L.marqueeD * 0.56, 0.006 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
    }));
    const crestMesh = markNamedPart(makeMesh('marquee_deco_crest', crestGeo, matTrim));
    crestMesh.position.set(0, L.marqueeTopY - 0.014 * S, -0.008 * S);
    animGroup.add(crestMesh);
    crestGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.marqueeH * 0.72, L.marqueeD * 0.76, 0.006 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const fin = makeMesh(`marquee_side_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matTrim);
      fin.position.set(sx * (L.marqueeW * 0.5 + 0.010 * S), L.cabTopY + L.marqueeH * 0.42, -0.008 * S);
      animGroup.add(fin);
    }
    finGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(L.rBulb, 8, 6);
    const bulbCount = 7;
    for (let i = 0; i < bulbCount; i++) {
      const u = (i / (bulbCount - 1)) - 0.5;
      const bulb = makeMesh(`marquee_bulb_${i + 1}`, bulbGeo, matLed, false);
      bulb.position.set(u * (L.marqueeW - 0.08 * S), L.marqueeTopY - 0.022 * S, -0.008 * S + L.marqueeD * 0.5 + 0.008 * S);
      animGroup.add(bulb);
    }
    bulbGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cabCenterY, L.zRecessBack + 0.024 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hasMarqueeHeader ? L.marqueeTopY + 0.068 * S : L.cabTopY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.36, L.plinthTopY, L.plinthD * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_lightbox_body',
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