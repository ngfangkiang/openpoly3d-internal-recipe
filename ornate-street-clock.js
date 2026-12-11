// Asset: ornate_street_clock | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Victorian double-faced cast-iron street clock with illuminated dials, articulated hands, and optional carriage lanterns.
export const meta = {
  id: 'ornate_street_clock',
  name: 'Ornate Street Clock',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_fixture', 'street_landmark', 'customizable_colorway'],
  sceneTags: ['street', 'clock', 'victorian', 'lamp', 'ornate', 'civic', 'city', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Finial spire mount for decorative toppers, birds, or festive ribbons',
    slot_1: 'Left scrolled bracket arm for hanging flower baskets or street banners',
    slot_2: 'Right scrolled bracket arm for hanging flower baskets or street banners'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'victorian_bronze',
      options: ['victorian_bronze', 'emerald_patina', 'royal_black_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.25,
      min: 2.60,
      max: 3.90,
      step: 0.10
    },
    hasSideLanterns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPlaqueBanner: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Victorian Promenade Clock',
      values: {
        colorway: 'victorian_bronze',
        accentColor: '',
        postHeight: 3.25,
        hasSideLanterns: true,
        hasPlaqueBanner: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Park Path Pedestal Clock',
      values: {
        colorway: 'emerald_patina',
        accentColor: '',
        postHeight: 2.60,
        hasSideLanterns: false,
        hasPlaqueBanner: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Boulevard Clock',
      values: {
        colorway: 'royal_black_gold',
        accentColor: '',
        postHeight: 3.90,
        hasSideLanterns: true,
        hasPlaqueBanner: true,
        nightMode: false,
        scale: 1.2
      }
    },
    night_or_state: {
      label: 'Gaslight Evening Clock',
      values: {
        colorway: 'royal_black_gold',
        accentColor: '#FF9E2C',
        postHeight: 3.35,
        hasSideLanterns: true,
        hasPlaqueBanner: false,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Boulevard Crest Clock',
      values: {
        colorway: 'emerald_patina',
        accentColor: '#00E5FF',
        postHeight: 3.00,
        hasSideLanterns: false,
        hasPlaqueBanner: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'victorian_gas_streetlamp',
    'ornate_cast_iron_bollard',
    'wrought_iron_park_bench',
    'hanging_carriage_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['victorian_bronze', 'emerald_patina', 'royal_black_gold'], 'victorian_bronze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.60, 3.90, 3.25);
  const hasSideLanterns = options.hasSideLanterns !== undefined ? Boolean(options.hasSideLanterns) : true;
  const hasPlaqueBanner = options.hasPlaqueBanner !== undefined ? Boolean(options.hasPlaqueBanner) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasSideLanterns, hasPlaqueBanner, nightMode, scale: scaleVal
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
    victorian_bronze: {
      iron: '#36322E',
      trim: '#4D443B',
      brass: '#D4A24C',
      stone: '#7C828B',
      dialBg: '#FFF6E5',
      glow: '#FF9E2C'
    },
    emerald_patina: {
      iron: '#2E4C46',
      trim: '#3F655D',
      brass: '#C9A255',
      stone: '#838A8F',
      dialBg: '#FAF3E3',
      glow: '#FFE09E'
    },
    royal_black_gold: {
      iron: '#242933',
      trim: '#353C4A',
      brass: '#E5B94C',
      stone: '#6B727D',
      dialBg: '#FFF8EB',
      glow: '#FFAE38'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.victorian_bronze;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = postHeight * S;
  const stoneH = 0.14 * S;
  const pedestalH = 0.72 * S;
  const plinthTopY = stoneH + pedestalH;
  const rStone = 0.36 * S;
  const rPedBase = 0.27 * S;
  const rPedTop = 0.135 * S;
  const rShaftBot = 0.105 * S;
  const rShaftTop = 0.072 * S;

  const rDrum = 0.34 * S;
  const drumD = 0.24 * S;
  const drumHalfD = drumD * 0.5;
  const rDial = rDrum * 0.80;
  const dialPlateD = drumD - 0.022 * S;
  const finialH = 0.34 * S;

  const headCenterY = totalH - finialH - rDrum;
  const capitalTopY = headCenterY - rDrum - 0.08 * S;
  const shaftBotY = plinthTopY - 0.02 * S;
  const shaftH = Math.max(0.65 * S, capitalTopY - shaftBotY);
  const plaqueY = shaftBotY + shaftH * 0.42;
  const lanternArmY = shaftBotY + shaftH * 0.76;
  const armSpanX = 0.52 * S;
  const finialTopY = headCenterY + rDrum + finialH;

  const L = strictLayout({
    S,
    totalH,
    stoneH,
    pedestalH,
    plinthTopY,
    rStone,
    rPedBase,
    rPedTop,
    rShaftBot,
    rShaftTop,
    rDrum,
    drumD,
    drumHalfD,
    rDial,
    dialPlateD,
    finialH,
    headCenterY,
    capitalTopY,
    shaftBotY,
    shaftH,
    plaqueY,
    lanternArmY,
    armSpanX,
    finialTopY
  });

  const matStone = makeMat('mat_clock_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_clock_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_clock_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.42,
    metalness: 0.48,
    hdrMetalness: 0.82
  });
  const matBrass = makeMat('mat_clock_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#D8EEF8',
    roughness: 0.10,
    metalness: 0.15,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matDialGlow = makeMat('mat_clock_dial_glow', 'emissive_core', {
    color: pal.dialBg,
    roughness: 0.26,
    metalness: 0.04,
    emissive: nightMode ? glowHex : pal.dialBg,
    emissiveIntensity: nightMode ? 1.15 : 0.08,
    dayEmissive: pal.dialBg,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matLanternGlow = makeMat('mat_clock_lantern_glow', 'emissive_core', {
    color: '#FFF4DC',
    roughness: 0.18,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_clock_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.48;
    const grad = ctx2d.createRadialGradient(cx, cy, rOuter * 0.1, cx, cy, rOuter);
    grad.addColorStop(0, '#FFFBF0');
    grad.addColorStop(0.82, '#F7ECD5');
    grad.addColorStop(1, '#DFCFAF');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#2B2622';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.87, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isHour = i % 5 === 0;
      const r0 = rOuter * (isHour ? 0.84 : 0.88);
      const r1 = rOuter * 0.94;
      ctx2d.strokeStyle = '#2B2622';
      ctx2d.lineWidth = isHour ? 5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx2d.fillStyle = '#1E1A17';
    ctx2d.font = 'bold 40px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const nx = cx + Math.cos(a) * (rOuter * 0.69);
      const ny = cy + Math.sin(a) * (rOuter * 0.69);
      ctx2d.fillText(numerals[i], nx, ny, 64);
    }

    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.48, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#4A3B28';
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.fillText('GRAND SQUARE', cx, cy - rOuter * 0.22, 160);
    ctx2d.font = 'bold 16px Georgia, serif';
    ctx2d.fillText('EST. 1892', cx, cy + rOuter * 0.26, 120);
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.04,
    emissive: nightMode ? glowHex : pal.dialBg,
    emissiveIntensity: nightMode ? 0.95 : 0.06,
    dayEmissive: pal.dialBg,
    dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.victorian_bronze;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_clock_stone) matByName.mat_clock_stone.color.set(p.stone);
    if (matByName.mat_clock_iron) matByName.mat_clock_iron.color.set(p.iron);
    if (matByName.mat_clock_trim) matByName.mat_clock_trim.color.set(p.trim);
    if (matByName.mat_clock_brass) matByName.mat_clock_brass.color.set(p.brass);
    if (matByName.mat_clock_dial_glow) {
      matByName.mat_clock_dial_glow.color.set(p.dialBg);
      setDayEmissive(matByName.mat_clock_dial_glow, p.dialBg, 0.08);
      setNightEmissive(matByName.mat_clock_dial_glow, gHex, 1.15);
    }
    if (matByName.mat_clock_lantern_glow) {
      setDayEmissive(matByName.mat_clock_lantern_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_clock_lantern_glow, gHex, 1.65);
    }
    if (matByName.mat_clock_dial_decal) {
      setDayEmissive(matByName.mat_clock_dial_decal, p.dialBg, 0.06);
      setNightEmissive(matByName.mat_clock_dial_decal, gHex, 0.95);
    }
  });

  const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rStone, 0],
    [L.rStone, L.stoneH * 0.58],
    [L.rStone * 0.92, L.stoneH * 0.72],
    [L.rStone * 0.88, L.stoneH],
    [0, L.stoneH]
  ], 8)));
  const stonePlinth = markNamedPart(makeMesh('clock_stone_plinth', stoneGeo, matStone));
  animGroup.add(stonePlinth);
  stoneGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.stoneH - 0.015 * S],
    [L.rPedBase, L.stoneH - 0.015 * S],
    [L.rPedBase, L.stoneH + 0.06 * S],
    [L.rPedBase * 0.84, L.stoneH + 0.12 * S],
    [L.rPedBase * 0.78, L.stoneH + L.pedestalH * 0.44],
    [L.rPedBase * 0.86, L.stoneH + L.pedestalH * 0.52],
    [L.rPedBase * 0.72, L.stoneH + L.pedestalH * 0.60],
    [L.rPedTop * 1.18, L.stoneH + L.pedestalH * 0.86],
    [L.rPedTop * 1.28, L.stoneH + L.pedestalH * 0.94],
    [L.rPedTop, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8)));
  const pedestal = markNamedPart(makeMesh('clock_cast_pedestal', pedGeo, matIron));
  animGroup.add(pedestal);
  pedGeo.dispose();

  const pedCollarGeo = makeLatheProfile([
    [0, L.plinthTopY - 0.055 * S],
    [L.rPedTop * 1.34, L.plinthTopY - 0.055 * S],
    [L.rPedTop * 1.40, L.plinthTopY - 0.025 * S],
    [L.rPedTop * 1.12, L.plinthTopY + 0.015 * S],
    [0, L.plinthTopY + 0.015 * S]
  ], lodSeg(16, 12));
  const pedCollar = makeMesh('clock_pedestal_collar', pedCollarGeo, matBrass);
  animGroup.add(pedCollar);
  pedCollarGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.095 * S, 0],
    [0.088 * S, 0.06 * S],
    [0.048 * S, 0.19 * S],
    [0.022 * S, 0.34 * S],
    [0, 0.36 * S]
  ], 0.036 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const boltGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const bGroup = makeOffsetGroup(animGroup, `clock_buttress_grp_${i + 1}`, { rot: [0, ang, 0] });
    const buttress = makeMesh(`clock_pedestal_buttress_${i + 1}`, buttressGeo, matTrim);
    buttress.position.set(L.rPedBase * 0.72, L.stoneH - 0.008 * S, 0);
    bGroup.add(buttress);

    const bolt = makeMesh(`clock_base_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(L.rStone * 0.76, L.stoneH + 0.004 * S, 0);
    bGroup.add(bolt);
  }
  buttressGeo.dispose();
  boltGeo.dispose();

  const shaftGeo = makeLatheProfile([
    [0, L.shaftBotY],
    [L.rShaftBot * 1.15, L.shaftBotY],
    [L.rShaftBot * 1.24, L.shaftBotY + L.shaftH * 0.06],
    [L.rShaftBot, L.shaftBotY + L.shaftH * 0.14],
    [L.rShaftBot * 0.90, L.shaftBotY + L.shaftH * 0.48],
    [L.rShaftBot * 1.06, L.shaftBotY + L.shaftH * 0.52],
    [L.rShaftBot * 0.84, L.shaftBotY + L.shaftH * 0.56],
    [L.rShaftTop, L.shaftBotY + L.shaftH * 0.92],
    [L.rShaftTop * 1.38, L.capitalTopY - 0.03 * S],
    [L.rShaftTop * 1.56, L.capitalTopY + 0.02 * S],
    [0, L.capitalTopY + 0.02 * S]
  ], lodSeg(16, 12));
  const shaftMesh = markNamedPart(makeMesh('clock_fluted_column', shaftGeo, matIron));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const fluteGeo = makeRoundedBox(0.018 * S, L.shaftH * 0.76, 0.022 * S, 0.005 * S, 1, 2.4, 0.84);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const flute = makeMesh(`clock_column_flute_${i + 1}`, fluteGeo, matTrim);
    const rMid = (L.rShaftBot + L.rShaftTop) * 0.46;
    flute.position.set(Math.cos(a) * rMid, L.shaftBotY + L.shaftH * 0.50, Math.sin(a) * rMid);
    flute.rotation.y = -a;
    animGroup.add(flute);
  }
  fluteGeo.dispose();

  const midRingGeo = new THREE.TorusGeometry(L.rShaftBot * 1.04, 0.016 * S, 8, lodSeg(18, 12));
  const midRing = makeMesh('clock_mid_brass_ring', midRingGeo, matBrass);
  midRing.rotation.x = Math.PI * 0.5;
  midRing.position.set(0, L.shaftBotY + L.shaftH * 0.52, 0);
  animGroup.add(midRing);
  midRingGeo.dispose();

  const capRingGeo = new THREE.TorusGeometry(L.rShaftTop * 1.48, 0.018 * S, 8, lodSeg(18, 12));
  const capRing = makeMesh('clock_capital_brass_ring', capRingGeo, matBrass);
  capRing.rotation.x = Math.PI * 0.5;
  capRing.position.set(0, L.capitalTopY - 0.005 * S, 0);
  animGroup.add(capRing);
  capRingGeo.dispose();

  if (hasPlaqueBanner) {
    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.17 * S, 0.065 * S],
      [0.17 * S, 0.065 * S],
      [0.20 * S, 0],
      [0.17 * S, -0.065 * S],
      [-0.17 * S, -0.065 * S],
      [-0.20 * S, 0]
    ], 0.036 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }));
    const plaqueCollarGeo = new THREE.TorusGeometry(L.rShaftBot * 1.08, 0.014 * S, 8, lodSeg(16, 12));
    const plaqueCollar = makeMesh('clock_plaque_collar', plaqueCollarGeo, matBrass);
    plaqueCollar.rotation.x = Math.PI * 0.5;
    plaqueCollar.position.set(0, L.plaqueY, 0);
    animGroup.add(plaqueCollar);
    plaqueCollarGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_clock_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#241F1B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F2CF7E';
      ctx2d.font = 'bold 30px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CLOCK SQUARE', w * 0.5, h * 0.42, w - 44);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 18px Georgia, serif';
      ctx2d.fillText('HERITAGE WALK', w * 0.5, h * 0.72, w - 48);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.20 });

    const plaqueFrame = markNamedPart(makeMesh('clock_civic_plaque', plaqueFrameGeo, matTrim));
    plaqueFrame.position.set(0, L.plaqueY, 0);
    animGroup.add(plaqueFrame);
    plaqueFrameGeo.dispose();

    mountSurfaceDecal('clock_plaque_front_decal', plaqueFrame, matPlaqueDecal, [0.30 * S, 0.105 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('clock_plaque_back_decal', plaqueFrame, matPlaqueDecal, [0.30 * S, 0.105 * S], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    for (const sx of [-1, 1]) {
      const scrollGeo = makeTaperedTube([
        [sx * (L.rShaftBot * 0.85), L.plaqueY + 0.11 * S, 0],
        [sx * 0.15 * S, L.plaqueY + 0.095 * S, 0],
        [sx * 0.17 * S, L.plaqueY + 0.055 * S, 0]
      ], [0.013 * S, 0.011 * S, 0.009 * S], 10, 6, { profile: 'd_trim' });
      animGroup.add(makeMesh(`clock_plaque_scroll_top_${sx > 0 ? 'l' : 'r'}`, scrollGeo, matBrass));
      scrollGeo.dispose();

      const scrollBotGeo = makeTaperedTube([
        [sx * (L.rShaftBot * 0.85), L.plaqueY - 0.11 * S, 0],
        [sx * 0.15 * S, L.plaqueY - 0.095 * S, 0],
        [sx * 0.17 * S, L.plaqueY - 0.055 * S, 0]
      ], [0.013 * S, 0.011 * S, 0.009 * S], 10, 6, { profile: 'd_trim' });
      animGroup.add(makeMesh(`clock_plaque_scroll_bot_${sx > 0 ? 'l' : 'r'}`, scrollBotGeo, matBrass));
      scrollBotGeo.dispose();
    }
  }

  const cradleNeckGeo = makeLatheProfile([
    [0, L.capitalTopY - 0.02 * S],
    [L.rShaftTop * 1.45, L.capitalTopY - 0.02 * S],
    [L.rShaftTop * 1.20, L.capitalTopY + 0.06 * S],
    [L.rShaftTop * 1.65, L.headCenterY - L.rDrum + 0.04 * S],
    [0, L.headCenterY - L.rDrum + 0.04 * S]
  ], lodSeg(16, 12));
  animGroup.add(markNamedPart(makeMesh('clock_head_cradle_neck', cradleNeckGeo, matIron)));
  cradleNeckGeo.dispose();

  for (const sx of [-1, 1]) {
    const consoleGeo = makeTaperedTube([
      [sx * (L.rShaftTop * 0.9), L.capitalTopY - 0.05 * S, 0],
      [sx * (L.rDrum * 0.56), L.capitalTopY + 0.02 * S, 0],
      [sx * (L.rDrum * 0.84), L.headCenterY - L.rDrum * 0.58, 0],
      [sx * (L.rDrum * 0.94), L.headCenterY - L.rDrum * 0.18, 0]
    ], [0.022 * S, 0.020 * S, 0.018 * S, 0.014 * S], 14, 8, { profile: 'd_trim' });
    animGroup.add(makeMesh(`clock_head_console_${sx > 0 ? 'l' : 'r'}`, consoleGeo, matBrass));
    consoleGeo.dispose();
  }

  const drumGeo = makeLatheProfile([
    [0, -L.drumHalfD],
    [L.rDrum * 0.88, -L.drumHalfD],
    [L.rDrum * 0.96, -L.drumHalfD + 0.022 * S],
    [L.rDrum, -L.drumHalfD + 0.045 * S],
    [L.rDrum * 1.03, 0],
    [L.rDrum, L.drumHalfD - 0.045 * S],
    [L.rDrum * 0.96, L.drumHalfD - 0.022 * S],
    [L.rDrum * 0.88, L.drumHalfD],
    [0, L.drumHalfD]
  ], lodSeg(24, 16));
  const drumMesh = markNamedPart(makeMesh('clock_drum_housing', drumGeo, matIron));
  drumMesh.rotation.x = Math.PI * 0.5;
  drumMesh.position.set(0, L.headCenterY, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const dialPts = [];
  const dialSegs = lodSeg(24, 16);
  for (let i = 0; i < dialSegs; i++) {
    const a = (i / dialSegs) * Math.PI * 2;
    dialPts.push([Math.cos(a) * L.rDial, Math.sin(a) * L.rDial]);
  }
  const dialPlateGeo = makeBeveledExtrude(dialPts, L.dialPlateD, 0.004 * S, {
    axis: 'z',
    bevelSegments: 1
  });
  const dialPlateMesh = markNamedPart(makeMesh('clock_dial_plate', dialPlateGeo, matDialGlow));
  dialPlateMesh.position.set(0, L.headCenterY, 0);
  animGroup.add(dialPlateMesh);
  dialPlateGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(L.rDial + 0.018 * S, 0.024 * S, 10, lodSeg(24, 16));
  const glassGeo = makeLatheProfile([
    [0, 0.018 * S],
    [L.rDial * 0.45, 0.015 * S],
    [L.rDial * 0.82, 0.008 * S],
    [L.rDial * 0.98, 0],
    [0, 0]
  ], lodSeg(20, 14));
  const hourHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.012 * S, -0.028 * S],
    [0.012 * S, -0.028 * S],
    [0.010 * S, L.rDial * 0.46],
    [0.022 * S, L.rDial * 0.50],
    [0, L.rDial * 0.62],
    [-0.022 * S, L.rDial * 0.50],
    [-0.010 * S, L.rDial * 0.46]
  ], 0.007 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
  const minHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.009 * S, -0.032 * S],
    [0.009 * S, -0.032 * S],
    [0.007 * S, L.rDial * 0.68],
    [0.016 * S, L.rDial * 0.72],
    [0, L.rDial * 0.85],
    [-0.016 * S, L.rDial * 0.72],
    [-0.007 * S, L.rDial * 0.68]
  ], 0.006 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
  const hubCapGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);

  const decalDiameter = L.rDial * 1.84;
  for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
    const faceDir = sz > 0 ? '+z' : '-z';
    mountSurfaceDecal(`clock_dial_face_${sideTag}`, dialPlateMesh, matDialDecal, [decalDiameter, decalDiameter], {
      face: faceDir,
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const bezel = markNamedPart(makeMesh(`clock_bezel_${sideTag}`, bezelGeo, matBrass));
    bezel.position.set(0, L.headCenterY, sz * (L.drumHalfD + 0.002 * S));
    animGroup.add(bezel);

    const hourZ = sz * (L.dialPlateD * 0.5 + 0.012 * S);
    const minZ = sz * (L.dialPlateD * 0.5 + 0.022 * S);

    const hourPivot = markNamedPart(mountPivotAtLocal(`hour_hand_${sideTag}_pivot`, animGroup, [0, L.headCenterY, hourZ], {
      role: 'clock_hand_hour',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 0.0014, spinAxis: 'z' }
    }));
    const hourOffset = makeOffsetGroup(hourPivot, `hour_hand_${sideTag}_offset`, { rot: [0, 0, sz * 0.92] });
    hourOffset.add(makeMesh(`clock_hour_hand_${sideTag}`, hourHandGeo, matIron, false));

    const minPivot = markNamedPart(mountPivotAtLocal(`minute_hand_${sideTag}_pivot`, animGroup, [0, L.headCenterY, minZ], {
      role: 'clock_hand_minute',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 0.0167, spinAxis: 'z' }
    }));
    const minOffset = makeOffsetGroup(minPivot, `minute_hand_${sideTag}_offset`, { rot: [0, 0, -sz * 1.05] });
    minOffset.add(makeMesh(`clock_minute_hand_${sideTag}`, minHandGeo, matIron, false));

    const hubCap = makeMesh(`clock_hand_hub_${sideTag}`, hubCapGeo, matBrass, false);
    hubCap.position.set(0, L.headCenterY, sz * (L.dialPlateD * 0.5 + 0.025 * S));
    animGroup.add(hubCap);

    const glass = makeMesh(`clock_crystal_${sideTag}`, glassGeo, matGlass, false);
    glass.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    glass.position.set(0, L.headCenterY, sz * (L.dialPlateD * 0.5 + 0.032 * S));
    animGroup.add(glass);
  }
  bezelGeo.dispose();
  glassGeo.dispose();
  hourHandGeo.dispose();
  minHandGeo.dispose();
  hubCapGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.014 * S, 6, 5);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const stud = makeMesh(`clock_drum_stud_${i + 1}`, studGeo, matBrass, false);
    stud.position.set(Math.cos(a) * (L.rDrum * 1.02), L.headCenterY + Math.sin(a) * (L.rDrum * 1.02), 0);
    animGroup.add(stud);
  }
  studGeo.dispose();

  const crownBaseY = L.headCenterY + L.rDrum - 0.025 * S;
  const pedimentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.19 * S, 0],
    [0.19 * S, 0],
    [0.14 * S, 0.095 * S],
    [0.06 * S, 0.14 * S],
    [0, 0.165 * S],
    [-0.06 * S, 0.14 * S],
    [-0.14 * S, 0.095 * S]
  ], 0.068 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  const pediment = markNamedPart(makeMesh('clock_crown_pediment', pedimentGeo, matTrim));
  pediment.position.set(0, crownBaseY, 0);
  animGroup.add(pediment);
  pedimentGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, crownBaseY + 0.11 * S],
    [0.048 * S, crownBaseY + 0.11 * S],
    [0.032 * S, crownBaseY + 0.16 * S],
    [0.052 * S, crownBaseY + 0.21 * S],
    [0.022 * S, crownBaseY + 0.26 * S],
    [0.010 * S, L.finialTopY - 0.02 * S],
    [0, L.finialTopY]
  ], lodSeg(14, 10));
  const finial = markNamedPart(makeMesh('clock_spire_finial', finialGeo, matBrass));
  animGroup.add(finial);
  finialGeo.dispose();

  const miniUrnGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.018 * S, 0.025 * S],
    [0.032 * S, 0.055 * S],
    [0.014 * S, 0.085 * S],
    [0, 0.105 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const urn = makeMesh(`clock_crown_urn_${sx > 0 ? 'l' : 'r'}`, miniUrnGeo, matBrass);
    urn.position.set(sx * 0.145 * S, crownBaseY + 0.068 * S, 0);
    animGroup.add(urn);
  }
  miniUrnGeo.dispose();

  if (hasSideLanterns) {
    const armCollarGeo = new THREE.TorusGeometry(L.rShaftTop * 1.18, 0.018 * S, 8, lodSeg(16, 12));
    const armCollar = makeMesh('clock_lantern_arm_collar', armCollarGeo, matBrass);
    armCollar.rotation.x = Math.PI * 0.5;
    armCollar.position.set(0, L.lanternArmY, 0);
    animGroup.add(armCollar);
    armCollarGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [0.115 * S, 0],
      [0.105 * S, 0.028 * S],
      [0.068 * S, 0.085 * S],
      [0.028 * S, 0.125 * S],
      [0.034 * S, 0.145 * S],
      [0, 0.165 * S]
    ], 6)));
    const bowlGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.075 * S],
      [0.016 * S, -0.055 * S],
      [0.058 * S, -0.022 * S],
      [0.082 * S, 0],
      [0, 0]
    ], 6)));
    const lanternGlassGeo = makeLatheProfile([
      [0, 0],
      [0.076 * S, 0],
      [0.102 * S, 0.175 * S],
      [0, 0.175 * S]
    ], 6);
    const bulbGeo = makeLatheProfile([
      [0, 0.035 * S],
      [0.034 * S, 0.052 * S],
      [0.042 * S, 0.095 * S],
      [0.028 * S, 0.135 * S],
      [0, 0.148 * S]
    ], 10);
    const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, 12);

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const armCurveGeo = makeTaperedTube([
        [sx * (L.rShaftTop * 0.85), L.lanternArmY, 0],
        [sx * (L.armSpanX * 0.42), L.lanternArmY + 0.11 * S, 0],
        [sx * (L.armSpanX * 0.78), L.lanternArmY + 0.075 * S, 0],
        [sx * L.armSpanX, L.lanternArmY + 0.02 * S, 0]
      ], [0.019 * S, 0.017 * S, 0.015 * S, 0.014 * S], 14, 8, { profile: 'd_trim' });
      animGroup.add(markNamedPart(makeMesh(`clock_lantern_arm_${sideTag}`, armCurveGeo, matIron)));
      armCurveGeo.dispose();

      const braceGeo = makeTaperedTube([
        [sx * (L.rShaftTop * 0.88), L.lanternArmY - 0.24 * S, 0],
        [sx * (L.armSpanX * 0.36), L.lanternArmY - 0.10 * S, 0],
        [sx * (L.armSpanX * 0.66), L.lanternArmY + 0.075 * S, 0]
      ], [0.015 * S, 0.013 * S, 0.011 * S], 12, 6, { profile: 'd_trim' });
      animGroup.add(makeMesh(`clock_lantern_brace_${sideTag}`, braceGeo, matBrass));
      braceGeo.dispose();

      const scrollRing = makeMesh(`clock_arm_scroll_ring_${sideTag}`, ringGeo, matBrass);
      scrollRing.position.set(sx * (L.armSpanX * 0.46), L.lanternArmY + 0.022 * S, 0);
      animGroup.add(scrollRing);

      const lx = sx * L.armSpanX;
      const hoodY = L.lanternArmY - 0.19 * S;
      const lanternBaseY = hoodY - 0.175 * S;

      makeStrutBetween(
        `clock_lantern_stem_${sideTag}`,
        [lx, L.lanternArmY + 0.022 * S, 0],
        [lx, hoodY + 0.145 * S, 0],
        0.011 * S,
        matBrass,
        { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
      );

      const hood = markNamedPart(makeMesh(`clock_lantern_hood_${sideTag}`, hoodGeo, matIron));
      hood.position.set(lx, hoodY, 0);
      animGroup.add(hood);

      const bowl = makeMesh(`clock_lantern_bowl_${sideTag}`, bowlGeo, matIron);
      bowl.position.set(lx, lanternBaseY, 0);
      animGroup.add(bowl);

      const bulb = makeMesh(`clock_lantern_bulb_${sideTag}`, bulbGeo, matLanternGlow, false);
      bulb.position.set(lx, lanternBaseY, 0);
      animGroup.add(bulb);

      const lGlass = makeMesh(`clock_lantern_glass_${sideTag}`, lanternGlassGeo, matGlass, false);
      lGlass.position.set(lx, lanternBaseY, 0);
      animGroup.add(lGlass);

      for (let m = 0; m < 6; m++) {
        const ma = (m / 6) * Math.PI * 2;
        makeStrutBetween(
          `clock_lantern_mullion_${sideTag}_${m + 1}`,
          [lx + Math.cos(ma) * 0.078 * S, lanternBaseY - 0.005 * S, Math.sin(ma) * 0.078 * S],
          [lx + Math.cos(ma) * 0.106 * S, hoodY + 0.006 * S, Math.sin(ma) * 0.106 * S],
          0.007 * S,
          matTrim,
          { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }
    hoodGeo.dispose();
    bowlGeo.dispose();
    lanternGlassGeo.dispose();
    bulbGeo.dispose();
    ringGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.armSpanX, L.lanternArmY - 0.08 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.armSpanX, L.lanternArmY - 0.08 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([stonePlinth, pedestal, shaftMesh], {
    name: 'col_clock_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([drumMesh, pediment, finial], {
    name: 'col_clock_head',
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