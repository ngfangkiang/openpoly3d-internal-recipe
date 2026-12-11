// Asset: amusement_park_lamp_post | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | Stylized Carnival Lamp Post
// Features: Octagonal stone curb, fluted cast-iron column, 1-3 blown glass lanterns with iron cages, festive banner & day/night glow

export const meta = {
  id: 'amusement_park_lamp_post',
  name: 'Amusement Park Lamp Post',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['amusement_park', 'carnival', 'fairground', 'lamp_post', 'street_lamp', 'lantern', 'lighting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown apex above the central finial or top lantern for festive toppers or status VFX',
    slot_1: 'Front column bracket point at mid-height for seasonal wreaths, speakers, or mini plaques'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carnival_gold',
      options: ['carnival_gold', 'pastel_boardwalk', 'midnight_circus']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.4,
      max: 4.0,
      step: 0.2
    },
    lanternCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasFestiveBanner: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Carnival Twin Lamp',
      values: { colorway: 'carnival_gold', accentColor: '', postHeight: 3.2, lanternCount: 2, hasFestiveBanner: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Boardwalk Single Lamp',
      values: { colorway: 'pastel_boardwalk', accentColor: '', postHeight: 2.4, lanternCount: 1, hasFestiveBanner: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Triple Promenade Lamp',
      values: { colorway: 'carnival_gold', accentColor: '', postHeight: 4.0, lanternCount: 3, hasFestiveBanner: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Midnight Circus Glow',
      values: { colorway: 'midnight_circus', accentColor: '#FF9E2C', postHeight: 3.4, lanternCount: 3, hasFestiveBanner: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pastel Twin Bannerless',
      values: { colorway: 'pastel_boardwalk', accentColor: '#00E5FF', postHeight: 3.0, lanternCount: 2, hasFestiveBanner: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'carnival_ticket_booth',
    'amusement_park_bench',
    'festive_string_light_pole',
    'fairground_trash_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeTaperedTube, makeRoundedBox, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carnival_gold', 'pastel_boardwalk', 'midnight_circus'], 'carnival_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.4, 4.0, 3.2);
  const lanternCount = clampInt(options.lanternCount, 1, 3, 2);
  const hasFestiveBanner = options.hasFestiveBanner !== undefined ? Boolean(options.hasFestiveBanner) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, lanternCount, hasFestiveBanner, nightMode, scale: scaleVal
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
    carnival_gold: {
      primary: '#C93B4B',
      iron: '#333A45',
      brass: '#D9A648',
      stone: '#8C9199',
      banner: '#FFF4DE',
      stripe: '#C93B4B',
      glass: '#D6F0FF',
      bulb: '#FFAA3B',
      marquee: '#FF5E7E'
    },
    pastel_boardwalk: {
      primary: '#3C9E9C',
      iron: '#3B4856',
      brass: '#E2B659',
      stone: '#A7A29A',
      banner: '#FFF7EB',
      stripe: '#F06A6A',
      glass: '#E2F7FF',
      bulb: '#FFD26A',
      marquee: '#4CE0D2'
    },
    midnight_circus: {
      primary: '#2A3F7A',
      iron: '#242936',
      brass: '#E0AC44',
      stone: '#6D7482',
      banner: '#F6E8CC',
      stripe: '#8A2B62',
      glass: '#B8E5FF',
      bulb: '#FF9E2C',
      marquee: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.carnival_gold;
  const bulbHex = resolveHex(accentColor, pal.bulb);
  const marqueeHex = resolveHex(accentColor, pal.marquee);

  const S = scaleVal;
  const totalH = postHeight * S;
  const plinthH = 0.16 * S;
  const rPlinthBot = 0.30 * S;
  const rPlinthTop = 0.26 * S;
  const pedH = 0.56 * S;
  const pedTopY = plinthH + pedH;
  const rPedBot = 0.21 * S;
  const rPedTop = 0.105 * S;
  const capitalH = 0.22 * S;
  const shaftTopY = totalH - (lanternCount === 1 ? 0.52 * S : lanternCount === 3 ? 0.68 * S : 0.44 * S);
  const shaftBotY = pedTopY - 0.02 * S;
  const rShaftBot = 0.088 * S;
  const rShaftMid = 0.072 * S;
  const rShaftTop = 0.062 * S;
  const rCapitalTop = 0.115 * S;
  const armSpan = 0.48 * S;
  const armDropY = shaftTopY - 0.10 * S;
  const armTipY = shaftTopY + 0.04 * S;
  const centerLanternY = shaftTopY + 0.24 * S;
  const lanternBodyH = 0.34 * S;
  const rGlobe = 0.125 * S;
  const rBulb = 0.048 * S;
  const bannerY = pedTopY + (shaftTopY - pedTopY) * 0.54;
  const bannerArmLen = 0.48 * S;
  const bannerW = 0.34 * S;
  const bannerH = 0.46 * S;
  const bannerThick = 0.024 * S;
  const topSocketY = lanternCount === 1
    ? shaftTopY + lanternBodyH * 1.32
    : lanternCount === 3
      ? centerLanternY + lanternBodyH * 1.24 + 0.14 * S
      : shaftTopY + 0.36 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinthBot, rPlinthTop, pedH, pedTopY, rPedBot, rPedTop,
    capitalH, shaftTopY, shaftBotY, rShaftBot, rShaftMid, rShaftTop, rCapitalTop,
    armSpan, armDropY, armTipY, centerLanternY, lanternBodyH, rGlobe, rBulb,
    bannerY, bannerArmLen, bannerW, bannerH, bannerThick, topSocketY,
    lanternCount, hasFestiveBanner
  });

  const matPrimary = makeMat('mat_lamp_primary', 'primary_surface', {
    color: pal.primary,
    roughness: 0.44,
    metalness: 0.18,
    hdrMetalness: 0.36,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_lamp_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matStone = makeMat('mat_lamp_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matBanner = makeMat('mat_lamp_banner', 'cloth_accent', {
    color: pal.banner,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: bulbHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: bulbHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: bulbHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matMarquee = makeMat('mat_lamp_marquee', 'emissive_core', {
    color: marqueeHex,
    roughness: 0.16,
    metalness: 0.08,
    emissive: marqueeHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: marqueeHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: marqueeHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matBannerDecal = makeCanvasDecal('mat_lamp_banner_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.banner;
    ctx2d.fillRect(0, 0, w, h);

    const stripeCount = 5;
    const stripeW = w / stripeCount;
    ctx2d.fillStyle = pal.stripe;
    for (let i = 0; i < stripeCount; i += 2) {
      ctx2d.fillRect(i * stripeW, 0, stripeW, h);
    }

    ctx2d.fillStyle = pal.banner;
    ctx2d.fillRect(18, 28, w - 36, h - 56);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 28, w - 36, h - 56);

    const cx = w * 0.5;
    const cy = h * 0.38;
    const rOut = 48;
    const rIn = 21;
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? rOut : rIn;
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.iron;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FUN', cx, h * 0.66, w - 64);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.fillText('FAIR', cx, h * 0.79, w - 64);
  }, { width: 256, height: 320, roughness: 0.62, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carnival_gold;
    const bHex = rHex(applied.accentColor, p.bulb);
    const mHex = rHex(applied.accentColor, p.marquee);
    if (matByName.mat_lamp_primary) matByName.mat_lamp_primary.color.set(p.primary);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_stone) matByName.mat_lamp_stone.color.set(p.stone);
    if (matByName.mat_lamp_banner) matByName.mat_lamp_banner.color.set(p.banner);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lamp_bulb) {
      matByName.mat_lamp_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_lamp_bulb, bHex, 0.22);
      setNightEmissive(matByName.mat_lamp_bulb, bHex, 1.65);
    }
    if (matByName.mat_lamp_marquee) {
      matByName.mat_lamp_marquee.color.set(mHex);
      setDayEmissive(matByName.mat_lamp_marquee, mHex, 0.16);
      setNightEmissive(matByName.mat_lamp_marquee, mHex, 1.35);
    }
  });

  const postGroup = makeGroup('lamp_post_structure');
  animGroup.add(postGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH * 0.58],
    [L.rPlinthBot * 0.94, L.plinthH * 0.72],
    [L.rPlinthTop, L.plinthH],
    [0, L.plinthH]
  ], 8, null, 25));
  const plinthMesh = markNamedPart(makeMesh('lamp_stone_plinth', plinthGeo, matStone));
  postGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedY0 = L.plinthH - 0.012 * S;
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, pedY0],
    [L.rPedBot, pedY0],
    [L.rPedBot * 1.04, pedY0 + L.pedH * 0.12],
    [L.rPedBot * 0.88, pedY0 + L.pedH * 0.24],
    [L.rPedBot * 0.82, pedY0 + L.pedH * 0.56],
    [L.rPedTop * 1.38, pedY0 + L.pedH * 0.76],
    [L.rPedTop * 1.24, pedY0 + L.pedH * 0.88],
    [L.rPedTop, L.pedTopY],
    [0, L.pedTopY]
  ], lodSeg(14, 10), null, 38));
  const pedMesh = markNamedPart(makeMesh('lamp_pedestal', pedGeo, matIron));
  postGroup.add(pedMesh);
  pedGeo.dispose();

  const pedBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.pedTopY - 0.06 * S],
    [L.rPedTop * 1.38, L.pedTopY - 0.06 * S],
    [L.rPedTop * 1.48, L.pedTopY - 0.03 * S],
    [L.rPedTop * 1.36, L.pedTopY + 0.015 * S],
    [0, L.pedTopY + 0.015 * S]
  ], lodSeg(14, 10), null, 35));
  const pedBand = makeMesh('lamp_pedestal_collar', pedBandGeo, matBrass);
  postGroup.add(pedBand);
  pedBandGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const stud = makeMesh(`lamp_ped_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(
      Math.cos(ang) * (L.rPedBot * 0.84),
      pedY0 + L.pedH * 0.42,
      Math.sin(ang) * (L.rPedBot * 0.84)
    );
    postGroup.add(stud);
  }
  studGeo.dispose();

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.20 * S, 0.028 * S, 0.008 * S, 2, 2.5));
  const hatchMesh = markNamedPart(makeMesh('lamp_service_hatch', hatchGeo, matPrimary));
  hatchMesh.position.set(0, pedY0 + L.pedH * 0.42, -(L.rPedBot * 0.80));
  postGroup.add(hatchMesh);
  hatchGeo.dispose();

  const latchGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const latchMesh = makeMesh('lamp_hatch_latch', latchGeo, matBrass);
  latchMesh.position.set(0.03 * S, pedY0 + L.pedH * 0.42, -(L.rPedBot * 0.80 + 0.015 * S));
  postGroup.add(latchMesh);
  latchGeo.dispose();

  const shaftMidY = L.shaftBotY + (L.shaftTopY - L.shaftBotY) * 0.48;
  const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.shaftBotY],
    [L.rShaftBot, L.shaftBotY],
    [L.rShaftBot * 0.94, L.shaftBotY + (L.shaftTopY - L.shaftBotY) * 0.22],
    [L.rShaftMid, shaftMidY],
    [L.rShaftTop * 1.06, L.shaftTopY - L.capitalH],
    [L.rShaftTop, L.shaftTopY],
    [0, L.shaftTopY]
  ], lodSeg(14, 10), null, 42));
  const shaftMesh = markNamedPart(makeMesh('lamp_column_shaft', shaftGeo, matPrimary));
  postGroup.add(shaftMesh);
  shaftGeo.dispose();

  const midRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, shaftMidY - 0.036 * S],
    [L.rShaftMid * 1.24, shaftMidY - 0.036 * S],
    [L.rShaftMid * 1.38, shaftMidY],
    [L.rShaftMid * 1.24, shaftMidY + 0.036 * S],
    [0, shaftMidY + 0.036 * S]
  ], lodSeg(14, 10), null, 32));
  const midRing = makeMesh('lamp_mid_brass_ring', midRingGeo, matBrass);
  postGroup.add(midRing);
  midRingGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5;
    const ribPts = [
      [Math.cos(ang) * (L.rShaftBot * 0.96), L.shaftBotY + 0.03 * S, Math.sin(ang) * (L.rShaftBot * 0.96)],
      [Math.cos(ang) * (L.rShaftBot * 0.92), L.shaftBotY + (shaftMidY - L.shaftBotY) * 0.5, Math.sin(ang) * (L.rShaftBot * 0.92)],
      [Math.cos(ang) * (L.rShaftMid * 0.98), shaftMidY - 0.025 * S, Math.sin(ang) * (L.rShaftMid * 0.98)]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.015 * S, 0.012 * S, 0.010 * S], 8, 6, { capEnds: true });
    const ribMesh = makeMesh(`lamp_column_rib_${i + 1}`, ribGeo, matBrass);
    postGroup.add(ribMesh);
    ribGeo.dispose();
  }

  const capBotY = L.shaftTopY - L.capitalH;
  const capitalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, capBotY],
    [L.rShaftTop * 1.18, capBotY],
    [L.rShaftTop * 1.42, capBotY + L.capitalH * 0.22],
    [L.rShaftTop * 1.16, capBotY + L.capitalH * 0.45],
    [L.rCapitalTop * 0.95, capBotY + L.capitalH * 0.80],
    [L.rCapitalTop, L.shaftTopY],
    [L.rCapitalTop * 0.86, L.shaftTopY + 0.03 * S],
    [0, L.shaftTopY + 0.03 * S]
  ], lodSeg(14, 10), null, 34));
  const capitalMesh = markNamedPart(makeMesh('lamp_column_capital', capitalGeo, matIron));
  postGroup.add(capitalMesh);
  capitalGeo.dispose();

  const buildStarFinial = (prefix, parent, basePos, starScale) => {
    const g = makeGroup(`${prefix}_group`);
    g.position.set(basePos[0], basePos[1], basePos[2]);
    parent.add(g);

    const stemH = 0.09 * S * starScale;
    const stemGeo = makeLatheProfile([
      [0, -0.015 * S],
      [0.028 * S * starScale, -0.015 * S],
      [0.016 * S * starScale, stemH * 0.55],
      [0.024 * S * starScale, stemH],
      [0, stemH]
    ], 10, null, 35);
    const stem = makeMesh(`${prefix}_stem`, stemGeo, matBrass);
    g.add(stem);
    stemGeo.dispose();

    const starPts = [];
    const rStarOut = 0.115 * S * starScale;
    const rStarIn = 0.048 * S * starScale;
    for (let i = 0; i < 10; i++) {
      const a = Math.PI * 0.5 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? rStarOut : rStarIn;
      starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.028 * S * starScale, 0.007 * S * starScale, {
      axis: 'z',
      bevelSegments: 2
    }));
    const starMesh = markNamedPart(makeMesh(`${prefix}_star`, starGeo, matBrass));
    starMesh.position.set(0, stemH + rStarOut * 0.72, 0);
    g.add(starMesh);
    starGeo.dispose();

    const gemGeo = new THREE.SphereGeometry(0.032 * S * starScale, 10, 8);
    const gemMesh = makeMesh(`${prefix}_gem`, gemGeo, matBulb, false);
    gemMesh.position.set(0, stemH + rStarOut * 0.72, 0);
    gemMesh.scale.set(1, 1, 0.72);
    g.add(gemMesh);
    gemGeo.dispose();
  };

  const buildLanternUnit = (prefix, parent, basePos, uScale) => {
    const g = makeGroup(`${prefix}_group`);
    g.position.set(basePos[0], basePos[1], basePos[2]);
    parent.add(g);

    const uR = L.rGlobe * uScale;
    const uH = L.lanternBodyH * uScale;

    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.02 * S * uScale],
      [uR * 0.42, -0.02 * S * uScale],
      [uR * 0.54, 0.02 * S * uScale],
      [uR * 0.72, uH * 0.16],
      [uR * 0.58, uH * 0.22],
      [0, uH * 0.22]
    ], lodSeg(12, 8), null, 34));
    const cupMesh = markNamedPart(makeMesh(`${prefix}_cup`, cupGeo, matBrass));
    g.add(cupMesh);
    cupGeo.dispose();

    const globeBotY = uH * 0.18;
    const globeTopY = uH * 0.86;
    const globeGeo = makeLatheProfile([
      [0, globeBotY],
      [uR * 0.56, globeBotY],
      [uR * 0.86, uH * 0.34],
      [uR * 1.00, uH * 0.56],
      [uR * 0.92, uH * 0.74],
      [uR * 0.68, globeTopY],
      [0, globeTopY]
    ], lodSeg(14, 10), null, 55);
    const globeMesh = markNamedPart(makeMesh(`${prefix}_glass`, globeGeo, matGlass, false));
    g.add(globeMesh);
    globeGeo.dispose();

    const bulbGeo = makeLatheProfile([
      [0, uH * 0.28],
      [L.rBulb * 0.55 * uScale, uH * 0.28],
      [L.rBulb * 0.96 * uScale, uH * 0.46],
      [L.rBulb * 1.04 * uScale, uH * 0.60],
      [L.rBulb * 0.72 * uScale, uH * 0.72],
      [0, uH * 0.76]
    ], 10, null, 55);
    const bulbMesh = makeMesh(`${prefix}_bulb`, bulbGeo, matBulb, false);
    g.add(bulbMesh);
    bulbGeo.dispose();

    const cageClear = 0.011 * S * uScale;
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const cx = Math.cos(ang);
      const cz = Math.sin(ang);
      const ribPts = [
        [cx * (uR * 0.62), uH * 0.14, cz * (uR * 0.62)],
        [cx * (uR * 0.94 + cageClear), uH * 0.34, cz * (uR * 0.94 + cageClear)],
        [cx * (uR * 1.06 + cageClear), uH * 0.56, cz * (uR * 1.06 + cageClear)],
        [cx * (uR * 0.96 + cageClear), uH * 0.76, cz * (uR * 0.96 + cageClear)],
        [cx * (uR * 0.72), uH * 0.89, cz * (uR * 0.72)]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.009 * S * uScale, 10, 6, { capEnds: true });
      const ribMesh = makeMesh(`${prefix}_cage_${i + 1}`, ribGeo, matIron);
      g.add(ribMesh);
      ribGeo.dispose();
    }

    const roofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, uH * 0.84],
      [uR * 1.18, uH * 0.84],
      [uR * 1.24, uH * 0.89],
      [uR * 0.90, uH * 0.98],
      [uR * 0.56, uH * 1.12],
      [uR * 0.22, uH * 1.20],
      [0, uH * 1.22]
    ], lodSeg(12, 8), null, 28));
    const roofMesh = markNamedPart(makeMesh(`${prefix}_roof`, roofGeo, matPrimary));
    g.add(roofMesh);
    roofGeo.dispose();

    const spireGeo = makeLatheProfile([
      [0, uH * 1.18],
      [uR * 0.20, uH * 1.18],
      [uR * 0.24, uH * 1.26],
      [uR * 0.10, uH * 1.36],
      [0, uH * 1.44]
    ], 10, null, 35);
    const spireMesh = makeMesh(`${prefix}_spire`, spireGeo, matBrass);
    g.add(spireMesh);
    spireGeo.dispose();

    return g;
  };

  const headGroup = makeGroup('lamp_head_assembly');
  animGroup.add(headGroup);

  if (L.lanternCount === 1) {
    buildLanternUnit('lantern_center', headGroup, [0, L.shaftTopY + 0.015 * S, 0], 1.18);
  } else {
    for (const side of [-1, 1]) {
      const sTag = side > 0 ? 'l' : 'r';
      const armPts = [
        [side * (L.rShaftTop * 0.65), L.armDropY, 0],
        [side * (L.armSpan * 0.36), L.armDropY - 0.07 * S, 0],
        [side * (L.armSpan * 0.78), L.armDropY - 0.01 * S, 0],
        [side * L.armSpan, L.armTipY + 0.01 * S, 0]
      ];
      const armGeo = makeTaperedTube(armPts, [0.028 * S, 0.024 * S, 0.022 * S, 0.026 * S], 14, 8, { capEnds: true });
      const armMesh = markNamedPart(makeMesh(`lamp_arm_${sTag}`, armGeo, matIron));
      headGroup.add(armMesh);
      armGeo.dispose();

      const scrollPts = [
        [side * (L.rShaftTop * 0.72), L.armDropY - 0.24 * S, 0],
        [side * (L.armSpan * 0.30), L.armDropY - 0.21 * S, 0],
        [side * (L.armSpan * 0.56), L.armDropY - 0.12 * S, 0],
        [side * (L.armSpan * 0.70), L.armDropY - 0.03 * S, 0]
      ];
      const scrollGeo = makeTaperedTube(scrollPts, 0.014 * S, 12, 6, { capEnds: true });
      const scrollMesh = makeMesh(`lamp_scroll_${sTag}`, scrollGeo, matBrass);
      headGroup.add(scrollMesh);
      scrollGeo.dispose();

      const cuffGeo = makeLatheProfile([
        [0, L.armTipY - 0.035 * S],
        [0.048 * S, L.armTipY - 0.035 * S],
        [0.056 * S, L.armTipY],
        [0.044 * S, L.armTipY + 0.02 * S],
        [0, L.armTipY + 0.02 * S]
      ], 10, null, 34);
      const cuffMesh = makeMesh(`lamp_arm_cuff_${sTag}`, cuffGeo, matBrass);
      cuffMesh.position.set(side * L.armSpan, 0, 0);
      headGroup.add(cuffMesh);
      cuffGeo.dispose();

      buildLanternUnit(`lantern_${sTag}`, headGroup, [side * L.armSpan, L.armTipY + 0.01 * S, 0], 0.96);
    }

    if (L.lanternCount === 2) {
      buildStarFinial('lamp_crown_finial', headGroup, [0, L.shaftTopY + 0.02 * S, 0], 1.05);
    } else {
      const riserGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftTopY],
        [0.064 * S, L.shaftTopY],
        [0.042 * S, L.shaftTopY + 0.10 * S],
        [0.054 * S, L.centerLanternY],
        [0, L.centerLanternY]
      ], 12, null, 36));
      const riserMesh = markNamedPart(makeMesh('lamp_center_riser', riserGeo, matBrass));
      headGroup.add(riserMesh);
      riserGeo.dispose();

      buildLanternUnit('lantern_center', headGroup, [0, L.centerLanternY, 0], 1.04);
      buildStarFinial('lamp_top_star', headGroup, [0, L.centerLanternY + L.lanternBodyH * 1.38, 0], 0.62);
    }
  }

  if (L.hasFestiveBanner) {
    const bannerGroup = makeGroup('lamp_banner_assembly');
    animGroup.add(bannerGroup);

    const clampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.bannerY - 0.032 * S],
      [L.rShaftMid * 1.28, L.bannerY - 0.032 * S],
      [L.rShaftMid * 1.36, L.bannerY],
      [L.rShaftMid * 1.28, L.bannerY + 0.032 * S],
      [0, L.bannerY + 0.032 * S]
    ], 12, null, 34));
    const clampMesh = makeMesh('lamp_banner_collar', clampGeo, matBrass);
    bannerGroup.add(clampMesh);
    clampGeo.dispose();

    const barXEnd = L.rShaftMid + L.bannerArmLen;
    const barMesh = markNamedPart(makeStrutBetween(
      'lamp_banner_bar',
      [L.rShaftMid * 0.65, L.bannerY, 0],
      [barXEnd, L.bannerY, 0],
      0.018 * S,
      matIron,
      { embed: 0.012 * S, radialSeg: 8, parent: bannerGroup }
    ));

    const knobGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
    const knobMesh = makeMesh('lamp_banner_knob', knobGeo, matBrass);
    knobMesh.position.set(barXEnd + 0.018 * S, L.bannerY, 0);
    bannerGroup.add(knobMesh);
    knobGeo.dispose();

    makeStrutBetween(
      'lamp_banner_brace',
      [L.rShaftMid * 0.72, L.bannerY - 0.20 * S, 0],
      [L.rShaftMid + L.bannerArmLen * 0.42, L.bannerY - 0.008 * S, 0],
      0.012 * S,
      matBrass,
      { embed: 0.012 * S, radialSeg: 8, parent: bannerGroup }
    );

    const marqueeBulbGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    for (let i = 0; i < 3; i++) {
      const mx = L.rShaftMid + L.bannerArmLen * (0.24 + i * 0.28);
      const mb = makeMesh(`lamp_marquee_bulb_${i + 1}`, marqueeBulbGeo, matMarquee, false);
      mb.position.set(mx, L.bannerY + 0.026 * S, 0);
      bannerGroup.add(mb);
    }
    marqueeBulbGeo.dispose();

    const bannerCenterX = L.rShaftMid + L.bannerArmLen * 0.56;
    const topDowelY = L.bannerY - 0.068 * S;
    const bannerTopY = topDowelY - 0.008 * S;
    const bannerMidY = bannerTopY - L.bannerH * 0.5;

    for (const sx of [-1, 1]) {
      const rx = bannerCenterX + sx * (L.bannerW * 0.34);
      makeStrutBetween(
        `lamp_banner_chain_${sx > 0 ? 'r' : 'l'}`,
        [rx, L.bannerY - 0.006 * S, 0],
        [rx, topDowelY + 0.004 * S, 0],
        0.008 * S,
        matBrass,
        { embed: 0.008 * S, radialSeg: 6, parent: bannerGroup }
      );
    }

    makeStrutBetween(
      'lamp_banner_top_dowel',
      [bannerCenterX - L.bannerW * 0.54, topDowelY, 0],
      [bannerCenterX + L.bannerW * 0.54, topDowelY, 0],
      0.014 * S,
      matBrass,
      { embed: 0.006 * S, radialSeg: 8, parent: bannerGroup }
    );

    const hw = L.bannerW * 0.5;
    const hh = L.bannerH * 0.5;
    const notchH = L.bannerH * 0.16;
    const bannerPts = [
      [-hw, hh],
      [hw, hh],
      [hw, -hh],
      [0, -hh + notchH],
      [-hw, -hh]
    ];
    const bannerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bannerPts, L.bannerThick, 0.005 * S, {
      axis: 'z',
      bevelSegments: 1
    }));
    const bannerMesh = markNamedPart(makeMesh('lamp_festive_banner', bannerGeo, matBanner));
    bannerMesh.position.set(bannerCenterX, bannerMidY, 0);
    bannerGroup.add(bannerMesh);
    bannerGeo.dispose();

    const decalW = L.bannerW * 0.84;
    const decalH = L.bannerH * 0.66;
    mountSurfaceDecal('lamp_banner_decal_front', bannerMesh, matBannerDecal, [decalW, decalH], {
      face: '+z',
      offsetUV: [0, 0.05 * S],
      surfaceOffset: 0.0045 * S,
      parent: bannerGroup
    });
    mountSurfaceDecal('lamp_banner_decal_back', bannerMesh, matBannerDecal, [decalW, decalH], {
      face: '-z',
      offsetUV: [0, 0.05 * S],
      surfaceOffset: 0.0045 * S,
      parent: bannerGroup
    });

    if (barMesh) {
      barMesh.userData.bannerAttached = true;
    }
  }

  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.bannerY, L.rShaftMid + 0.022 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(postGroup, {
    name: 'col_lamp_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(headGroup, {
    name: 'col_lamp_head',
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