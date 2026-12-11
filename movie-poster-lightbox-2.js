// Asset: movie_poster_lightbox | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Cinema lobby movie poster lightbox with recessed backlit cavity, hinged glass door & optional Art Deco marquee crown.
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
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['cinema', 'movie', 'poster', 'lightbox', 'signage', 'marquee', 'lobby', 'theater'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the recessed display cavity for poster sheets, flyers, or status overlays',
    top_stack: 'Top center of the lightbox or marquee crown for small signage toppers or props',
    slot_1: 'Front pedestal ledge for brochure holders, ticket trays, or stanchion props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_crimson',
      options: ['classic_crimson', 'midnight_noir', 'retro_teal']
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
      min: 0.70,
      max: 1.10,
      step: 0.05
    },
    hasMarqueeCrown: {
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
      values: { colorway: 'classic_crimson', accentColor: '', posterWidth: 0.86, hasMarqueeCrown: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lobby Display',
      values: { colorway: 'midnight_noir', accentColor: '', posterWidth: 0.70, hasMarqueeCrown: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Premiere Marquee',
      values: { colorway: 'classic_crimson', accentColor: '#FFCA3A', posterWidth: 1.10, hasMarqueeCrown: true, openAmount: 0.2, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Premiere Night Glow',
      values: { colorway: 'retro_teal', accentColor: '#FF9E2C', posterWidth: 0.90, hasMarqueeCrown: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Modern Open Service Case',
      values: { colorway: 'midnight_noir', accentColor: '#00E5FF', posterWidth: 0.95, hasMarqueeCrown: false, openAmount: 0.55, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cinema_velvet_stanchion',
    'retro_ticket_booth',
    'wall_marquee_sign',
    'lobby_popcorn_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'midnight_noir', 'retro_teal'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const posterWidth = clamp(options.posterWidth, 0.70, 1.10, 0.86);
  const hasMarqueeCrown = options.hasMarqueeCrown !== undefined ? Boolean(options.hasMarqueeCrown) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, posterWidth, hasMarqueeCrown, openAmount, nightMode, scale: scaleVal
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
    classic_crimson: {
      cabinet: '#7A202B',
      pedestal: '#2D3138',
      trim: '#D4A24C',
      interior: '#F4EFE4',
      bulb: '#FF9E2C',
      posterBg: '#162038',
      posterAccent: '#E84A5F',
      posterGold: '#F4C152'
    },
    midnight_noir: {
      cabinet: '#2C323B',
      pedestal: '#1F232A',
      trim: '#B8C4D0',
      interior: '#EBF2F7',
      bulb: '#00E5FF',
      posterBg: '#121826',
      posterAccent: '#00C2D1',
      posterGold: '#E8EEF5'
    },
    retro_teal: {
      cabinet: '#246A73',
      pedestal: '#303940',
      trim: '#E2B45A',
      interior: '#FAF3E3',
      bulb: '#FFAE42',
      posterBg: '#183446',
      posterAccent: '#F26430',
      posterGold: '#F7D060'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const sm = roleProfile.smoothness || 2.35;
  const padH = 0.022 * S;
  const plinthH = 0.082 * S;
  const tierH = 0.052 * S;
  const colH = 0.64 * S;
  const cabW = posterWidth * S;
  const cabH = Math.max(1.12 * S, cabW * 1.42);
  const cabD = 0.16 * S;
  const frameBorder = 0.058 * S;
  const recessD = 0.072 * S;
  const plinthW = cabW + 0.14 * S;
  const plinthD = 0.44 * S;
  const cabBotY = padH + plinthH + tierH + colH;
  const cabCenterY = cabBotY + cabH * 0.5;
  const cabTopY = cabBotY + cabH;
  const cabFrontZ = cabD * 0.5;
  const cabBackZ = -cabD * 0.5;
  const doorThick = 0.028 * S;
  const doorFrameW = 0.046 * S;
  const doorW = cabW - 0.008 * S;
  const doorH = cabH - 0.008 * S;
  const crownH = 0.24 * S;
  const crownW = cabW + 0.05 * S;
  const crownD = cabD + 0.024 * S;
  const rBulb = 0.017 * S;
  const rHinge = 0.013 * S;
  const rPost = 0.036 * S;

  const L = strictLayout({
    S, sm, padH, plinthH, tierH, colH, cabW, cabH, cabD, frameBorder, recessD,
    plinthW, plinthD, cabBotY, cabCenterY, cabTopY, cabFrontZ, cabBackZ,
    doorThick, doorFrameW, doorW, doorH, crownH, crownW, crownD, rBulb, rHinge, rPost,
    hasMarqueeCrown
  });

  const matCabinet = makeMat('mat_lightbox_cabinet', 'primary_surface', {
    color: pal.cabinet,
    roughness: 0.42,
    metalness: 0.22,
    hdrMetalness: 0.42,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matPedestal = makeMat('mat_lightbox_pedestal', 'secondary_trim', {
    color: pal.pedestal,
    roughness: 0.76,
    metalness: 0.12,
    hdrMetalness: 0.28,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_lightbox_rubber', 'secondary_trim', {
    color: '#25282E',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matTrim = makeMat('mat_lightbox_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matInterior = makeMat('mat_lightbox_interior', 'primary_surface', {
    color: pal.interior,
    roughness: 0.56,
    metalness: 0.04,
    emissive: '#FFF5E0',
    emissiveIntensity: nightMode ? 0.42 : 0.08,
    dayEmissive: '#FFF5E0',
    dayEmissiveIntensity: 0.08,
    nightEmissive: '#FFF5E0',
    nightEmissiveIntensity: 0.42
  });
  const matGlass = makeMat('mat_lightbox_glass', 'glass_clear', {
    color: '#D8F0FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBulb = makeMat('mat_lightbox_bulb', 'emissive_core', {
    color: bulbHex,
    roughness: 0.16,
    metalness: 0.08,
    emissive: bulbHex,
    emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: bulbHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedBar = makeMat('mat_lightbox_led', 'emissive_core', {
    color: '#FFF8E7',
    roughness: 0.18,
    metalness: 0.05,
    emissive: '#FFF4D6',
    emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: '#FFF4D6',
    dayEmissiveIntensity: 0.20,
    nightEmissive: '#FFF4D6',
    nightEmissiveIntensity: 1.40
  });

  const matPosterDecal = makeCanvasDecal('mat_poster_art', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#0D1426');
    grad.addColorStop(0.52, pal.posterBg);
    grad.addColorStop(1, '#2B162C');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.44);
    for (let i = 0; i < 16; i++) {
      ctx2d.rotate((Math.PI * 2) / 16);
      ctx2d.fillStyle = i % 2 === 0 ? 'rgba(244, 193, 82, 0.13)' : 'rgba(232, 74, 95, 0.08)';
      ctx2d.beginPath();
      ctx2d.moveTo(0, 0);
      ctx2d.lineTo(-26, -h * 0.55);
      ctx2d.lineTo(26, -h * 0.55);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();

    ctx2d.fillStyle = pal.posterGold;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.41, w * 0.24, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#FFF3D1';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.42, w * 0.36, w * 0.085, -0.22, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.posterAccent;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.21);
    ctx2d.quadraticCurveTo(w * 0.59, h * 0.34, w * 0.55, h * 0.53);
    ctx2d.lineTo(w * 0.45, h * 0.53);
    ctx2d.quadraticCurveTo(w * 0.41, h * 0.34, w * 0.5, h * 0.21);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#0D1426';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.68);
    ctx2d.lineTo(w * 0.22, h * 0.56);
    ctx2d.lineTo(w * 0.42, h * 0.64);
    ctx2d.lineTo(w * 0.68, h * 0.54);
    ctx2d.lineTo(w, h * 0.66);
    ctx2d.lineTo(w, h);
    ctx2d.lineTo(0, h);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.strokeStyle = pal.posterGold;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('70MM CINEMASCOPE PREMIERE', w * 0.5, 76, w - 84);

    ctx2d.fillStyle = pal.posterGold;
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.fillText('STARLIGHT', w * 0.5, h * 0.77, w - 76);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('ODYSSEY', w * 0.5, h * 0.85, w - 76);

    ctx2d.fillStyle = 'rgba(255, 246, 229, 0.78)';
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('DIRECTED BY V. LUMIERE  *  SOUND BY GRAND HALL', w * 0.5, h * 0.915, w - 84);
    ctx2d.fillText('NOW PLAYING IN SCREEN ONE', w * 0.5, h * 0.948, w - 84);
  }, {
    width: 512,
    height: 768,
    roughness: 0.34,
    metalness: 0.04,
    transparent: false,
    emissive: '#FFF4DE',
    emissiveIntensity: nightMode ? 0.72 : 0.14,
    dayEmissive: '#FFF4DE',
    dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFF4DE',
    nightEmissiveIntensity: 0.72
  });

  const matHeaderDecal = makeCanvasDecal('mat_marquee_header_art', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7A202B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1E1A22';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 56px sans-serif';
    ctx2d.fillText('NOW SHOWING', w * 0.5, h * 0.52, w - 56);
  }, {
    width: 512,
    height: 128,
    roughness: 0.30,
    metalness: 0.04,
    transparent: false,
    emissive: '#FFE8B8',
    emissiveIntensity: nightMode ? 0.92 : 0.18,
    dayEmissive: '#FFE8B8',
    dayEmissiveIntensity: 0.18,
    nightEmissive: '#FFE8B8',
    nightEmissiveIntensity: 0.92
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_lightbox_cabinet) matByName.mat_lightbox_cabinet.color.set(p.cabinet);
    if (matByName.mat_lightbox_pedestal) matByName.mat_lightbox_pedestal.color.set(p.pedestal);
    if (matByName.mat_lightbox_trim) matByName.mat_lightbox_trim.color.set(p.trim);
    if (matByName.mat_lightbox_interior) {
      matByName.mat_lightbox_interior.color.set(p.interior);
      setDayEmissive(matByName.mat_lightbox_interior, '#FFF5E0', 0.08);
      setNightEmissive(matByName.mat_lightbox_interior, '#FFF5E0', 0.42);
    }
    if (matByName.mat_lightbox_bulb) {
      matByName.mat_lightbox_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_lightbox_bulb, bHex, 0.24);
      setNightEmissive(matByName.mat_lightbox_bulb, bHex, 1.55);
    }
    if (matByName.mat_lightbox_led) {
      setDayEmissive(matByName.mat_lightbox_led, '#FFF4D6', 0.20);
      setNightEmissive(matByName.mat_lightbox_led, '#FFF4D6', 1.40);
    }
    if (matByName.mat_poster_art) {
      setDayEmissive(matByName.mat_poster_art, '#FFF4DE', 0.14);
      setNightEmissive(matByName.mat_poster_art, '#FFF4DE', 0.72);
    }
    if (matByName.mat_marquee_header_art) {
      setDayEmissive(matByName.mat_marquee_header_art, '#FFE8B8', 0.18);
      setNightEmissive(matByName.mat_marquee_header_art, '#FFE8B8', 0.92);
    }
  });

  // --- Pedestal Base & Support Columns ---
  const padGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.038 * S, L.padH * 0.65], [0.030 * S, L.padH], [0, L.padH]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`pedestal_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
      pad.position.set(sx * (L.plinthW * 0.5 - 0.075 * S), 0, sz * (L.plinthD * 0.5 - 0.065 * S));
      animGroup.add(pad);
    }
  }
  padGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, L.sm));
  const plinthMesh = markNamedPart(makeMesh('pedestal_plinth', plinthGeo, matPedestal));
  plinthMesh.position.set(0, L.padH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.012 * S, 0.018 * S, L.plinthD + 0.012 * S, 0.006 * S, 1, 2.8));
  const plinthTrim = makeMesh('pedestal_plinth_trim', plinthTrimGeo, matTrim);
  plinthTrim.position.set(0, L.padH + L.plinthH * 0.55, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const tierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.07 * S, L.tierH, L.plinthD - 0.09 * S, 0.014 * S, 2, L.sm));
  const tierMesh = markNamedPart(makeMesh('pedestal_upper_tier', tierGeo, matCabinet));
  tierMesh.position.set(0, L.padH + L.plinthH + L.tierH * 0.5 - 0.004 * S, 0);
  animGroup.add(tierMesh);
  tierGeo.dispose();

  const colGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.42, 0], [L.rPost * 1.42, 0.04 * S],
    [L.rPost * 1.06, 0.07 * S], [L.rPost * 0.94, L.colH * 0.5],
    [L.rPost * 1.06, L.colH - 0.06 * S], [L.rPost * 1.38, L.colH - 0.02 * S],
    [L.rPost * 1.38, L.colH + 0.018 * S], [0, L.colH + 0.018 * S]
  ], 14);
  const colSpanX = L.cabW * 0.34;
  for (const sx of [-1, 1]) {
    const col = markNamedPart(makeMesh(`pedestal_column_${sx > 0 ? 'l' : 'r'}`, colGeo, matTrim));
    col.position.set(sx * colSpanX, L.padH + L.plinthH + L.tierH - 0.008 * S, 0);
    animGroup.add(col);
  }
  colGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.24, L.colH + 0.02 * S, 0.095 * S, 0.012 * S, 2, L.sm));
  const spineMesh = markNamedPart(makeMesh('pedestal_center_spine', spineGeo, matPedestal));
  spineMesh.position.set(0, L.padH + L.plinthH + L.tierH + L.colH * 0.5, -0.01 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, 0.048 * S, L.cabD + 0.036 * S, 0.010 * S, 2, L.sm));
  const cradleMesh = markNamedPart(makeMesh('cabinet_cradle_sill', cradleGeo, matTrim));
  cradleMesh.position.set(0, L.cabBotY + 0.008 * S, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  // --- Main Recessed Lightbox Cabinet ---
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.frameBorder, L.recessD, 0.014 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('lightbox_cabinet_body', cabGeo, matCabinet));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.cabH * 0.84, 0.034 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const sideRib = makeMesh(`cabinet_side_trim_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matTrim);
    sideRib.position.set(sx * (L.cabW * 0.5 + 0.005 * S), L.cabCenterY, 0.006 * S);
    animGroup.add(sideRib);
  }
  sideRibGeo.dispose();

  // --- Interior Backlit Diffuser, Movie Poster & LED Bars ---
  const innerW = L.cabW - L.frameBorder * 2 - 0.016 * S;
  const innerH = L.cabH - L.frameBorder * 2 - 0.016 * S;
  const backBoardThick = 0.016 * S;
  const backBoardZ = L.cabFrontZ - L.recessD + backBoardThick * 0.5 + 0.004 * S;

  const backBoardGeo = makeRoundedBox(innerW, innerH, backBoardThick, 0.004 * S, 1, 2.4);
  const backBoard = markNamedPart(makeMesh('poster_diffuser_board', backBoardGeo, matInterior));
  backBoard.position.set(0, L.cabCenterY, backBoardZ);
  animGroup.add(backBoard);
  backBoardGeo.dispose();

  mountSurfaceDecal('movie_poster_decal', backBoard, matPosterDecal, [innerW * 0.94, innerH * 0.95], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.034 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const clip = makeMesh(`poster_clip_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, clipGeo, matTrim);
      clip.position.set(sx * (innerW * 0.46), L.cabCenterY + sy * (innerH * 0.465), backBoardZ + backBoardThick * 0.5 + 0.006 * S);
      animGroup.add(clip);
    }
  }
  clipGeo.dispose();

  const ledGeo = makeRoundedBox(innerW * 0.90, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.2);
  for (const [idx, sy] of [[1, 1], [2, -1]]) {
    const ledBar = makeMesh(`interior_led_bar_${idx}`, ledGeo, matLedBar, false);
    ledBar.position.set(0, L.cabCenterY + sy * (innerH * 0.5 - 0.012 * S), L.cabFrontZ - 0.022 * S);
    animGroup.add(ledBar);
  }
  ledGeo.dispose();

  // --- Rear Service Panel, Vents & Power Conduit (Back-3/4 Polish) ---
  const rearPanelW = L.cabW * 0.72;
  const rearPanelH = L.cabH * 0.62;
  const rearPanelGeo = makeRecessedPanel(rearPanelW, rearPanelH, 0.024 * S, 0.032 * S, 0.010 * S, 0.006 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('rear_service_panel', rearPanelGeo, matPedestal));
  rearPanel.position.set(0, L.cabCenterY + 0.04 * S, L.cabBackZ - 0.006 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(rearPanelW * 0.76, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`rear_vent_louver_${i + 1}`, louverGeo, matTrim);
    louver.position.set(0, L.cabCenterY + rearPanelH * 0.28 - i * 0.042 * S, L.cabBackZ - 0.014 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.048 * S, 0.008 * S, 1, 2.8));
  const jBox = markNamedPart(makeMesh('rear_junction_box', jBoxGeo, matPedestal));
  jBox.position.set(L.cabW * 0.16, L.cabBotY + 0.15 * S, L.cabBackZ - 0.022 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  makeStrutBetween(
    'rear_power_conduit',
    [L.cabW * 0.16, L.cabBotY + 0.11 * S, L.cabBackZ - 0.024 * S],
    [0.03 * S, L.padH + L.plinthH + L.tierH + 0.14 * S, -0.052 * S],
    0.014 * S,
    matRubber,
    { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
  );

  // --- Hinged Front Glass Door (door_l_pivot at viewer-left -X edge) ---
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5, L.cabCenterY, L.cabFrontZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_offset', { rot: [0, -openAmount * 1.48, 0] });

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorFrameW, L.doorThick, 0.008 * S, 2, L.sm));
  const topRail = markNamedPart(makeMesh('door_frame_top', railGeo, matTrim));
  topRail.position.set(L.doorW * 0.5, L.doorH * 0.5 - L.doorFrameW * 0.5, L.doorThick * 0.5);
  doorOffset.add(topRail);

  const botRail = markNamedPart(makeMesh('door_frame_bottom', railGeo, matTrim));
  botRail.position.set(L.doorW * 0.5, -L.doorH * 0.5 + L.doorFrameW * 0.5, L.doorThick * 0.5);
  doorOffset.add(botRail);
  railGeo.dispose();

  const stileH = L.doorH - L.doorFrameW * 2 - 0.002 * S;
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorFrameW, stileH, L.doorThick - 0.004 * S, 0.007 * S, 2, L.sm));
  const leftStile = markNamedPart(makeMesh('door_frame_left', stileGeo, matTrim));
  leftStile.position.set(L.doorFrameW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(leftStile);

  const rightStile = markNamedPart(makeMesh('door_frame_right', stileGeo, matTrim));
  rightStile.position.set(L.doorW - L.doorFrameW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(rightStile);
  stileGeo.dispose();

  const glassW = L.doorW - L.doorFrameW * 2 + 0.012 * S;
  const glassH = L.doorH - L.doorFrameW * 2 + 0.012 * S;
  const glassGeo = makeRoundedBox(glassW, glassH, 0.007 * S, 0.002 * S, 1, 2.0);
  const glassMesh = markNamedPart(makeMesh('door_glass_pane', glassGeo, matGlass, false));
  glassMesh.position.set(L.doorW * 0.5, 0, L.doorThick * 0.48);
  doorOffset.add(glassMesh);
  glassGeo.dispose();

  const hingeGeo = makeLatheProfile([
    [0, -0.042 * S], [L.rHinge, -0.042 * S], [L.rHinge * 1.15, -0.032 * S],
    [L.rHinge, 0.032 * S], [L.rHinge * 1.15, 0.042 * S], [0, 0.042 * S]
  ], 10);
  for (const [hIdx, hy] of [[1, L.doorH * 0.34], [2, -L.doorH * 0.34]]) {
    const hinge = makeMesh(`door_barrel_hinge_${hIdx}`, hingeGeo, matPedestal);
    hinge.position.set(-0.002 * S, hy, 0.004 * S);
    doorOffset.add(hinge);
  }
  hingeGeo.dispose();

  const lockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.095 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const lockMesh = markNamedPart(makeMesh('door_key_lock', lockGeo, matPedestal));
  lockMesh.position.set(L.doorW - L.doorFrameW * 0.5, -0.02 * S, L.doorThick + 0.007 * S);
  doorOffset.add(lockMesh);
  lockGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.14 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const handleBar = markNamedPart(makeMesh('door_pull_handle', handleBarGeo, matTrim));
  handleBar.position.set(L.doorW - L.doorFrameW * 0.5, 0.12 * S, L.doorThick + 0.022 * S);
  doorOffset.add(handleBar);
  handleBarGeo.dispose();

  for (const [sIdx, sy] of [[1, 0.068 * S], [2, 0.172 * S]]) {
    makeStrutBetween(
      `door_handle_post_${sIdx}`,
      [L.doorW - L.doorFrameW * 0.5, sy, L.doorThick - 0.006 * S],
      [L.doorW - L.doorFrameW * 0.5, sy, L.doorThick + 0.020 * S],
      0.006 * S,
      matPedestal,
      { embed: 0.006 * S, radialSeg: 8, parent: doorOffset }
    );
  }

  // --- Optional Art Deco Marquee Crown (Structure Knob) ---
  let topStackY = L.cabTopY + 0.026 * S;
  if (hasMarqueeCrown) {
    const crownBaseGeo = makeRecessedPanel(L.crownW, L.crownH, L.crownD, 0.036 * S, 0.038 * S, 0.012 * S, { upAxis: '+z' });
    const crownBase = markNamedPart(makeMesh('marquee_crown_housing', crownBaseGeo, matCabinet));
    crownBase.position.set(0, L.cabTopY + L.crownH * 0.5 - 0.012 * S, 0);
    animGroup.add(crownBase);
    crownBaseGeo.dispose();

    const headerW = L.crownW - 0.084 * S;
    const headerH = L.crownH - 0.084 * S;
    const headerBoardGeo = makeRoundedBox(headerW, headerH, 0.014 * S, 0.004 * S, 1, 2.2);
    const headerBoard = markNamedPart(makeMesh('marquee_header_plate', headerBoardGeo, matInterior));
    headerBoard.position.set(0, L.cabTopY + L.crownH * 0.5 - 0.012 * S, L.crownD * 0.5 - 0.026 * S);
    animGroup.add(headerBoard);
    headerBoardGeo.dispose();

    mountSurfaceDecal('marquee_now_showing_decal', headerBoard, matHeaderDecal, [headerW * 0.96, headerH * 0.94], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW + 0.04 * S, 0.034 * S, L.crownD + 0.032 * S, 0.009 * S, 2, L.sm));
    const cornice = markNamedPart(makeMesh('marquee_crown_cornice', corniceGeo, matTrim));
    cornice.position.set(0, L.cabTopY + L.crownH - 0.004 * S, 0);
    animGroup.add(cornice);
    corniceGeo.dispose();

    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-L.crownW * 0.28, 0],
      [-L.crownW * 0.16, 0.072 * S],
      [0, 0.115 * S],
      [L.crownW * 0.16, 0.072 * S],
      [L.crownW * 0.28, 0]
    ], 0.044 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    const crest = markNamedPart(makeMesh('marquee_deco_crest', crestGeo, matTrim));
    crest.position.set(0, L.cabTopY + L.crownH + 0.008 * S, 0.012 * S);
    animGroup.add(crest);
    crestGeo.dispose();

    const bulbSocketGeo = makeLatheProfile([[0, 0], [L.rBulb * 0.85, 0], [L.rBulb * 0.72, 0.016 * S], [0, 0.016 * S]], 8);
    const bulbGeo = new THREE.SphereGeometry(L.rBulb, 10, 8);
    const bulbCount = 7;
    const bulbSpan = L.crownW * 0.78;
    for (let i = 0; i < bulbCount; i++) {
      const bx = -bulbSpan * 0.5 + (bulbSpan * i) / (bulbCount - 1);
      const bSock = makeMesh(`marquee_bulb_socket_${i + 1}`, bulbSocketGeo, matPedestal);
      bSock.rotation.x = Math.PI * 0.5;
      bSock.position.set(bx, L.cabTopY + L.crownH - 0.004 * S, L.crownD * 0.5 + 0.012 * S);
      animGroup.add(bSock);

      const bulb = makeMesh(`marquee_bulb_${i + 1}`, bulbGeo, matBulb, false);
      bulb.position.set(bx, L.cabTopY + L.crownH - 0.004 * S, L.crownD * 0.5 + 0.032 * S);
      animGroup.add(bulb);
    }
    bulbSocketGeo.dispose();
    bulbGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.022 * S, 0.028 * S],
      [0.014 * S, 0.056 * S], [0.020 * S, 0.072 * S], [0, 0.095 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      const finial = makeMesh(`marquee_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matTrim);
      finial.position.set(sx * (L.crownW * 0.5 - 0.018 * S), L.cabTopY + L.crownH + 0.008 * S, 0);
      animGroup.add(finial);
    }
    finialGeo.dispose();

    topStackY = L.cabTopY + L.crownH + 0.123 * S;
  } else {
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, 0.032 * S, L.cabD + 0.024 * S, 0.009 * S, 2, L.sm));
    const cap = markNamedPart(makeMesh('cabinet_top_cap', capGeo, matTrim));
    cap.position.set(0, L.cabTopY + 0.010 * S, 0);
    animGroup.add(cap);
    capGeo.dispose();
  }

  // --- Standard Sockets & Colliders ---
  addSocket('interior_socket', animGroup, [0, L.cabCenterY, backBoardZ + 0.018 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.padH + L.plinthH + L.tierH, L.plinthD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, cabMesh], {
    name: 'col_lightbox_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_lightbox_door',
    type: 'box',
    parentNode: doorOffset,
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