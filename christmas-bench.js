// Asset: christmas_bench | Pack: holiday | OpenPoly3D V1.0 Recipe
// Cozy vinyl-chibi winter park bench with scrolled cast-iron side frames, contoured cedar slats,
// optional evergreen pine garland with fairy lights & snow caps, plus corner lantern and gift box.

export const meta = {
  id: 'christmas_bench',
  name: 'Christmas Park Bench',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'seating_prop', 'holiday_decor', 'night_luminaire'],
  sceneTags: ['holiday', 'christmas', 'bench', 'winter', 'park', 'lantern', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point_1: 'Left seating anchor on the bench slats for characters or plush props',
    seat_point_2: 'Right seating anchor on the bench slats for characters or small parcels',
    top_stack: 'Center seat surface anchor for gifts, cocoa trays, or holiday pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_yuletide',
      options: ['classic_yuletide', 'nordic_frost', 'gingerbread_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    benchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.20,
      max: 1.90,
      step: 0.10
    },
    hasFestiveGarland: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCornerLanternAndGift: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Yuletide Bench',
      values: { colorway: 'classic_yuletide', accentColor: '', benchWidth: 1.56, hasFestiveGarland: true, hasCornerLanternAndGift: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Nordic Park Bench',
      values: { colorway: 'nordic_frost', accentColor: '', benchWidth: 1.20, hasFestiveGarland: false, hasCornerLanternAndGift: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Gingerbread Bench',
      values: { colorway: 'gingerbread_gold', accentColor: '', benchWidth: 1.90, hasFestiveGarland: true, hasCornerLanternAndGift: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Christmas Eve Lantern Glow',
      values: { colorway: 'classic_yuletide', accentColor: '#FF9E2C', benchWidth: 1.60, hasFestiveGarland: true, hasCornerLanternAndGift: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Garland-Only Frost Bench',
      values: { colorway: 'nordic_frost', accentColor: '#00E5FF', benchWidth: 1.50, hasFestiveGarland: true, hasCornerLanternAndGift: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'christmas_street_lamp',
    'holiday_gift_stack',
    'festive_wreath_post',
    'snowy_holiday_mailbox'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_yuletide', 'nordic_frost', 'gingerbread_gold'], 'classic_yuletide');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const benchWidth = clamp(options.benchWidth, 1.20, 1.90, 1.56);
  const hasFestiveGarland = options.hasFestiveGarland !== undefined ? Boolean(options.hasFestiveGarland) : true;
  const hasCornerLanternAndGift = options.hasCornerLanternAndGift !== undefined ? Boolean(options.hasCornerLanternAndGift) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, benchWidth, hasFestiveGarland, hasCornerLanternAndGift, nightMode, scale: S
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
    classic_yuletide: {
      wood: '#8F462D',
      iron: '#363E47',
      brass: '#D4A24C',
      pine: '#2E6F40',
      ribbon: '#C93B4B',
      giftWrap: '#2F6FD6',
      snow: '#EEF5FB',
      glow: '#FF9E2C'
    },
    nordic_frost: {
      wood: '#C7A67E',
      iron: '#2E3F54',
      brass: '#C4D0DC',
      pine: '#3B8C5A',
      ribbon: '#2F6FD6',
      giftWrap: '#C93B4B',
      snow: '#EEF5FB',
      glow: '#FFE08A'
    },
    gingerbread_gold: {
      wood: '#6E4726',
      iron: '#423228',
      brass: '#E6B84C',
      pine: '#265E37',
      ribbon: '#C93B4B',
      giftWrap: '#3B8C5A',
      snow: '#FFF6E5',
      glow: '#FFCA3A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_yuletide;
  const glowHex = resolveHex(accentColor, pal.glow);

  const benchW = benchWidth * S;
  const seatH = 0.45 * S;
  const seatD = 0.48 * S;
  const backH = 0.46 * S;
  const backTilt = 0.14;
  const armH = 0.65 * S;
  const slatThick = 0.036 * S;
  const legInsetX = benchW * 0.5 - 0.14 * S;
  const frontLegZ = seatD * 0.5 - 0.055 * S;
  const rearLegZ = -seatD * 0.5 + 0.055 * S;
  const backBaseY = seatH + 0.02 * S;
  const backTopY = backBaseY + Math.cos(backTilt) * backH;
  const backTopZ = rearLegZ - Math.sin(backTilt) * backH;
  const rLeg = 0.026 * S;
  const rBolt = 0.011 * S;
  const rBulb = 0.020 * S;
  const rBerry = 0.014 * S;
  const rLantern = 0.088 * S;

  const L = strictLayout({
    S, benchW, seatH, seatD, backH, backTilt, armH, slatThick,
    legInsetX, frontLegZ, rearLegZ, backBaseY, backTopY, backTopZ,
    rLeg, rBolt, rBulb, rBerry, rLantern,
    smooth: Math.max(2.2, Math.min(2.6, roleProfile.smoothness || 2.35))
  });

  const matWood = makeMat('mat_bench_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPine = makeMat('mat_bench_pine', 'primary_surface', {
    color: pal.pine, roughness: 0.84, metalness: 0.02, microKind: 'bark'
  });
  const matRibbon = makeMat('mat_bench_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGiftWrap = makeMat('mat_bench_gift', 'secondary_trim', {
    color: pal.giftWrap, roughness: 0.46, metalness: 0.06
  });
  const matSnow = makeMat('mat_bench_snow', 'stone_mineral', {
    color: pal.snow, roughness: 0.88, metalness: 0.02, aoMode: 'cool'
  });
  const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_yuletide;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
    if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
    if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
    if (matByName.mat_bench_pine) matByName.mat_bench_pine.color.set(p.pine);
    if (matByName.mat_bench_ribbon) matByName.mat_bench_ribbon.color.set(p.ribbon);
    if (matByName.mat_bench_gift) matByName.mat_bench_gift.color.set(p.giftWrap);
    if (matByName.mat_bench_snow) matByName.mat_bench_snow.color.set(p.snow);
    if (matByName.mat_bench_glow) {
      matByName.mat_bench_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bench_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_bench_glow, gHex, 1.55);
    }
  });

  const footPadGeo = makeLatheProfile([
    [0, 0],
    [0.052 * S, 0],
    [0.050 * S, 0.022 * S],
    [0.036 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 12);
  const rosetteGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.032 * S, -0.012 * S],
    [0.036 * S, 0],
    [0.022 * S, 0.014 * S],
    [0, 0.016 * S]
  ], 10);
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);

  const sideFramesGroup = makeGroup('bench_side_frames');
  animGroup.add(sideFramesGroup);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const fx = sgn * L.legInsetX;

    const footFront = makeMesh(`bench_foot_front_${tag}`, footPadGeo, matIron);
    footFront.position.set(fx, 0, L.frontLegZ + 0.02 * S);
    const footRear = makeMesh(`bench_foot_rear_${tag}`, footPadGeo, matIron);
    footRear.position.set(fx, 0, L.rearLegZ - 0.02 * S);
    sideFramesGroup.add(footFront, footRear);

    const frontLegGeo = makeTaperedTube([
      [fx, 0.02 * S, L.frontLegZ + 0.02 * S],
      [fx, L.seatH * 0.55, L.frontLegZ - 0.008 * S],
      [fx, L.seatH - 0.01 * S, L.frontLegZ - 0.012 * S],
      [fx, L.armH - 0.025 * S, L.frontLegZ - 0.018 * S]
    ], [L.rLeg * 1.12, L.rLeg, L.rLeg * 0.96, L.rLeg * 0.90], 14, 10, { profile: 'rect', squareness: 0.72 });
    const frontLeg = markNamedPart(makeMesh(`bench_leg_front_${tag}`, frontLegGeo, matIron));
    sideFramesGroup.add(frontLeg);
    frontLegGeo.dispose();

    const rearLegGeo = makeTaperedTube([
      [fx, 0.02 * S, L.rearLegZ - 0.02 * S],
      [fx, L.seatH * 0.55, L.rearLegZ + 0.006 * S],
      [fx, L.backBaseY, L.rearLegZ],
      [fx, L.backTopY - 0.01 * S, L.backTopZ]
    ], [L.rLeg * 1.15, L.rLeg, L.rLeg * 0.98, L.rLeg * 0.86], 16, 10, { profile: 'rect', squareness: 0.72 });
    const rearLeg = markNamedPart(makeMesh(`bench_leg_rear_${tag}`, rearLegGeo, matIron));
    sideFramesGroup.add(rearLeg);
    rearLegGeo.dispose();

    const seatRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.046 * S, L.seatD - 0.05 * S, 0.010 * S, 2, L.smooth));
    const seatRail = makeMesh(`bench_seat_rail_${tag}`, seatRailGeo, matIron);
    seatRail.position.set(fx, L.seatH - L.slatThick - 0.016 * S, 0);
    sideFramesGroup.add(seatRail);
    seatRailGeo.dispose();

    const armCurveGeo = makeTaperedTube([
      [fx, L.armH - 0.04 * S, L.rearLegZ - 0.025 * S],
      [fx, L.armH + 0.005 * S, L.rearLegZ + 0.09 * S],
      [fx, L.armH + 0.008 * S, L.frontLegZ - 0.04 * S],
      [fx, L.armH - 0.004 * S, L.frontLegZ + 0.045 * S],
      [fx, L.armH - 0.052 * S, L.frontLegZ + 0.042 * S],
      [fx, L.armH - 0.046 * S, L.frontLegZ - 0.008 * S]
    ], [0.024 * S, 0.026 * S, 0.026 * S, 0.024 * S, 0.020 * S, 0.018 * S], 18, 10, { profile: 'rect', squareness: 0.65 });
    const armCurve = markNamedPart(makeMesh(`bench_armrest_${tag}`, armCurveGeo, matIron));
    sideFramesGroup.add(armCurve);
    armCurveGeo.dispose();

    const armCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, L.seatD * 0.76, 0.010 * S, 2, L.smooth));
    const armCap = makeMesh(`bench_arm_cap_${tag}`, armCapGeo, matWood);
    armCap.position.set(fx, L.armH + 0.024 * S, -0.01 * S);
    sideFramesGroup.add(armCap);
    armCapGeo.dispose();

    const scrollGeo = makeTaperedTube([
      [fx, L.seatH - 0.055 * S, L.rearLegZ + 0.03 * S],
      [fx, L.seatH - 0.145 * S, L.rearLegZ + 0.12 * S],
      [fx, L.seatH - 0.105 * S, 0],
      [fx, L.seatH - 0.145 * S, L.frontLegZ - 0.12 * S],
      [fx, L.seatH - 0.055 * S, L.frontLegZ - 0.03 * S]
    ], 0.013 * S, 16, 8);
    const scrollMesh = makeMesh(`bench_side_scroll_${tag}`, scrollGeo, matIron);
    sideFramesGroup.add(scrollMesh);
    scrollGeo.dispose();

    const rosette = makeMesh(`bench_rosette_${tag}`, rosetteGeo, matBrass);
    rosette.rotation.z = -sgn * Math.PI * 0.5;
    rosette.position.set(fx + sgn * 0.020 * S, L.seatH - 0.105 * S, 0);
    sideFramesGroup.add(rosette);
  }

  makeStrutBetween('bench_lower_stretcher_rear', [-L.legInsetX, 0.19 * S, L.rearLegZ - 0.01 * S], [L.legInsetX, 0.19 * S, L.rearLegZ - 0.01 * S], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
  makeStrutBetween('bench_under_seat_beam', [-L.legInsetX, L.seatH - L.slatThick - 0.02 * S, 0], [L.legInsetX, L.seatH - L.slatThick - 0.02 * S, 0], 0.020 * S, matIron, { parent: animGroup, embed: 0.02 * S });

  const centerBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.042 * S, L.seatD - 0.08 * S, 0.008 * S, 1, L.smooth));
  const centerBrace = makeMesh('bench_center_seat_rib', centerBraceGeo, matIron);
  centerBrace.position.set(0, L.seatH - L.slatThick - 0.018 * S, 0);
  animGroup.add(centerBrace);
  centerBraceGeo.dispose();

  makeStrutBetween('bench_rear_xbrace_a', [-L.legInsetX * 0.88, 0.20 * S, L.rearLegZ - 0.01 * S], [0, L.seatH - 0.05 * S, L.rearLegZ + 0.01 * S], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });
  makeStrutBetween('bench_rear_xbrace_b', [L.legInsetX * 0.88, 0.20 * S, L.rearLegZ - 0.01 * S], [0, L.seatH - 0.05 * S, L.rearLegZ + 0.01 * S], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });

  const seatGroup = makeGroup('bench_seat_slats');
  animGroup.add(seatGroup);
  const seatSlatConfigs = [
    { z: 0.175 * S, y: L.seatH - 0.014 * S, d: 0.095 * S, rx: 0.16 },
    { z: 0.062 * S, y: L.seatH, d: 0.096 * S, rx: 0.02 },
    { z: -0.052 * S, y: L.seatH - 0.004 * S, d: 0.096 * S, rx: -0.03 },
    { z: -0.164 * S, y: L.seatH - 0.012 * S, d: 0.092 * S, rx: -0.06 }
  ];

  for (const [idx, sc] of seatSlatConfigs.entries()) {
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slatThick, sc.d, 0.012 * S, 2, L.smooth));
    const slat = markNamedPart(makeMesh(`bench_seat_slat_${idx + 1}`, slatGeo, matWood));
    slat.position.set(0, sc.y - L.slatThick * 0.5, sc.z);
    slat.rotation.x = sc.rx;
    seatGroup.add(slat);
    slatGeo.dispose();

    for (const bx of [-L.legInsetX, 0, L.legInsetX]) {
      const bolt = makeMesh(`bench_seat_bolt_${idx + 1}_${bx < 0 ? 'r' : bx > 0 ? 'l' : 'c'}`, boltGeo, matBrass);
      bolt.position.set(bx, sc.y + 0.003 * S, sc.z);
      seatGroup.add(bolt);
    }
  }

  const backrestGroup = makeGroup('bench_backrest');
  backrestGroup.position.set(0, L.backBaseY, L.rearLegZ);
  backrestGroup.rotation.x = -L.backTilt;
  animGroup.add(backrestGroup);

  const backSlatHeights = [0.11 * S, 0.24 * S, 0.37 * S];
  for (const [idx, by] of backSlatHeights.entries()) {
    const isTop = idx === backSlatHeights.length - 1;
    const hSlat = isTop ? 0.115 * S : 0.098 * S;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, hSlat, L.slatThick, 0.012 * S, 2, L.smooth));
    const slat = markNamedPart(makeMesh(`bench_back_slat_${idx + 1}`, slatGeo, matWood));
    slat.position.set(0, by, 0.022 * S);
    backrestGroup.add(slat);
    slatGeo.dispose();

    for (const bx of [-L.legInsetX, L.legInsetX]) {
      const boltF = makeMesh(`bench_back_bolt_f_${idx + 1}_${bx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
      boltF.position.set(bx, by, 0.022 * S + L.slatThick * 0.5 + 0.003 * S);
      const boltB = makeMesh(`bench_back_bolt_b_${idx + 1}_${bx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
      boltB.position.set(bx, by, -0.020 * S);
      backrestGroup.add(boltF, boltB);
    }
  }

  const centerStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.backH - 0.04 * S, 0.026 * S, 0.008 * S, 1, L.smooth));
  const centerStile = makeMesh('bench_back_rear_stile', centerStileGeo, matIron);
  centerStile.position.set(0, L.backH * 0.50, -0.008 * S);
  backrestGroup.add(centerStile);
  centerStileGeo.dispose();

  makeStrutBetween('bench_back_rear_diag_l', [0, 0.06 * S, -0.012 * S], [L.legInsetX * 0.92, L.backH - 0.06 * S, -0.012 * S], 0.012 * S, matIron, { parent: backrestGroup, embed: 0.018 * S });
  makeStrutBetween('bench_back_rear_diag_r', [0, 0.06 * S, -0.012 * S], [-L.legInsetX * 0.92, L.backH - 0.06 * S, -0.012 * S], 0.012 * S, matIron, { parent: backrestGroup, embed: 0.018 * S });

  const plaqueW = 0.34 * S;
  const plaqueH = 0.088 * S;
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(plaqueW, plaqueH, 0.020 * S, 0.014 * S, 0.008 * S, 0.004 * S));
  const plaqueFrame = markNamedPart(makeMesh('bench_holiday_plaque', plaqueFrameGeo, matBrass));
  const midBackSlat = backrestGroup.getObjectByName('bench_back_slat_2');
  if (midBackSlat) {
    mountOnBounds(plaqueFrame, midBackSlat, '+z', 0.004 * S, [0, 0, 0], backrestGroup);
  } else {
    plaqueFrame.position.set(0, 0.24 * S, 0.046 * S);
    backrestGroup.add(plaqueFrame);
  }
  plaqueFrameGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_bench_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NOEL PARK', w * 0.5, h * 0.52, w - 72);
    for (const sx of [44, w - 44]) {
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 4;
      for (let k = 0; k < 3; k += 1) {
        const a = (k * Math.PI) / 3;
        ctx2d.beginPath();
        ctx2d.moveTo(sx - Math.cos(a) * 14, h * 0.5 - Math.sin(a) * 14);
        ctx2d.lineTo(sx + Math.cos(a) * 14, h * 0.5 + Math.sin(a) * 14);
        ctx2d.stroke();
      }
    }
  }, { width: 384, height: 128, roughness: 0.30, metalness: 0.32, transparent: false });

  mountSurfaceDecal('bench_plaque_face', plaqueFrame, matPlaqueDecal, [plaqueW - 0.036 * S, plaqueH - 0.032 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: backrestGroup
  });

  if (hasFestiveGarland) {
    const garlandGroup = makeGroup('bench_festive_garland');
    backrestGroup.add(garlandGroup);

    const gHalfW = L.benchW * 0.46;
    const gTopY = 0.435 * S;
    const gPts = [];
    const gSegs = 10;
    for (let i = 0; i <= gSegs; i += 1) {
      const u = i / gSegs;
      const gx = -gHalfW + u * gHalfW * 2;
      const swag = Math.abs(Math.sin(u * Math.PI * 2)) * 0.042 * S;
      gPts.push([gx, gTopY - swag, 0.046 * S]);
    }
    const garlandCoreGeo = makeTaperedTube(gPts, 0.034 * S, 20, 8);
    const garlandCore = markNamedPart(makeMesh('bench_garland_core', garlandCoreGeo, matPine));
    garlandGroup.add(garlandCore);
    garlandCoreGeo.dispose();

    const tuftGeo = makeSmoothBlob(0.048 * S, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.4, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.92, seed: 19
    });
    const bulbGeo = new THREE.SphereGeometry(L.rBulb, 8, 6);
    const bulbCapGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.010 * S, 0.016 * S], [0, 0.016 * S]], 8);

    const tuftCount = 9;
    for (let i = 0; i < tuftCount; i += 1) {
      const u = i / (tuftCount - 1);
      const tx = -gHalfW * 0.95 + u * gHalfW * 1.90;
      const swag = Math.abs(Math.sin(u * Math.PI * 2)) * 0.042 * S;
      const ty = gTopY - swag;

      const tuft = makeMesh(`bench_garland_tuft_${i + 1}`, tuftGeo, matPine);
      tuft.position.set(tx, ty, 0.044 * S);
      tuft.rotation.set((rand() - 0.5) * 0.12, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.12);
      garlandGroup.add(tuft);

      if (i > 0 && i < tuftCount - 1) {
        const bulbY = ty - 0.032 * S;
        const cap = makeMesh(`bench_fairy_cap_${i}`, bulbCapGeo, matBrass);
        cap.position.set(tx, bulbY + 0.012 * S, 0.068 * S);
        const bulb = makeMesh(`bench_fairy_bulb_${i}`, bulbGeo, matGlow, false);
        bulb.position.set(tx, bulbY - 0.004 * S, 0.068 * S);
        garlandGroup.add(cap, bulb);
      }
    }
    tuftGeo.dispose();
    bulbGeo.dispose();
    bulbCapGeo.dispose();

    const bowKnotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.040 * S, 0.014 * S, 2, L.smooth));
    const bowKnot = markNamedPart(makeMesh('bench_bow_knot', bowKnotGeo, matRibbon));
    bowKnot.position.set(0, gTopY + 0.005 * S, 0.074 * S);
    garlandGroup.add(bowKnot);
    bowKnotGeo.dispose();

    for (const sgn of [-1, 1]) {
      const bTag = sgn > 0 ? 'l' : 'r';
      const loopGeo = makeTaperedTube([
        [sgn * 0.016 * S, gTopY + 0.008 * S, 0.072 * S],
        [sgn * 0.092 * S, gTopY + 0.046 * S, 0.086 * S],
        [sgn * 0.105 * S, gTopY - 0.012 * S, 0.080 * S],
        [sgn * 0.018 * S, gTopY - 0.004 * S, 0.070 * S]
      ], 0.018 * S, 12, 8, { profile: 'ribbon', aspect: 1.5, normalHint: [0, 1, 0] });
      const loopMesh = makeMesh(`bench_bow_loop_${bTag}`, loopGeo, matRibbon);
      garlandGroup.add(loopMesh);
      loopGeo.dispose();

      const tailGeo = makeTaperedTube([
        [sgn * 0.014 * S, gTopY - 0.008 * S, 0.070 * S],
        [sgn * 0.044 * S, gTopY - 0.080 * S, 0.076 * S],
        [sgn * 0.062 * S, gTopY - 0.145 * S, 0.068 * S]
      ], [0.018 * S, 0.020 * S, 0.016 * S], 10, 8, { profile: 'ribbon', aspect: 1.5, normalHint: [0, 0, 1] });
      const tailMesh = makeMesh(`bench_bow_tail_${bTag}`, tailGeo, matRibbon);
      garlandGroup.add(tailMesh);
      tailGeo.dispose();
    }

    const berryGeo = new THREE.SphereGeometry(L.rBerry, 8, 6);
    for (const [bi, bx, by] of [[1, -0.014, 0.012], [2, 0.015, 0.010], [3, 0.0, -0.012]]) {
      const berry = makeMesh(`bench_holly_berry_${bi}`, berryGeo, matRibbon);
      berry.position.set(bx * S, gTopY + 0.008 * S + by * S, 0.095 * S);
      garlandGroup.add(berry);
    }
    berryGeo.dispose();

    const snowCapGeo = makeSmoothBlob(0.085 * S, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: 1.85, scaleY: 0.42, scaleZ: 0.72, seed: 31
    });
    for (const [si, sx] of [[1, -L.benchW * 0.34], [2, L.benchW * 0.32]]) {
      const snowCap = markNamedPart(makeMesh(`bench_snow_crest_${si}`, snowCapGeo, matSnow));
      snowCap.position.set(sx, 0.448 * S, 0.024 * S);
      garlandGroup.add(snowCap);
    }
    snowCapGeo.dispose();

    const armSnowGeo = makeSmoothBlob(0.056 * S, {
      wSeg: 8, hSeg: 6, amp: 0.09, freq: 2.5, scaleX: 0.72, scaleY: 0.36, scaleZ: 1.55, seed: 43
    });
    const armSnowR = makeMesh('bench_snow_arm_r', armSnowGeo, matSnow);
    armSnowR.position.set(-L.legInsetX, L.armH + 0.044 * S, 0.04 * S);
    animGroup.add(armSnowR);
    armSnowGeo.dispose();
  }

  if (hasCornerLanternAndGift) {
    const lanternGroup = makeGroup('bench_corner_lantern');
    animGroup.add(lanternGroup);

    const postX = L.legInsetX;
    const postBaseY = L.backTopY - 0.04 * S;
    const postBaseZ = L.backTopZ;
    const postTopY = L.backTopY + 0.46 * S;
    const hookTipX = postX + 0.22 * S;
    const hookTipY = postTopY - 0.04 * S;

    const hookGeo = makeTaperedTube([
      [postX, postBaseY, postBaseZ],
      [postX, postTopY - 0.06 * S, postBaseZ],
      [postX + 0.04 * S, postTopY + 0.04 * S, postBaseZ],
      [postX + 0.16 * S, postTopY + 0.05 * S, postBaseZ],
      [hookTipX, hookTipY, postBaseZ]
    ], [0.022 * S, 0.019 * S, 0.017 * S, 0.015 * S, 0.013 * S], 18, 8);
    const hookMesh = markNamedPart(makeMesh('bench_lantern_bracket', hookGeo, matIron));
    lanternGroup.add(hookMesh);
    hookGeo.dispose();

    makeStrutBetween('bench_lantern_brace', [postX, postBaseY + 0.14 * S, postBaseZ], [postX + 0.11 * S, postTopY + 0.02 * S, postBaseZ], 0.011 * S, matIron, { parent: lanternGroup, embed: 0.014 * S });

    const lanternHangY = hookTipY - 0.02 * S;
    const bailRing = makeMesh('bench_lantern_ring', new THREE.TorusGeometry(0.020 * S, 0.006 * S, 8, 12), matBrass);
    bailRing.position.set(hookTipX, lanternHangY, postBaseZ);
    lanternGroup.add(bailRing);

    const lanTopY = lanternHangY - 0.022 * S;
    const lanH = 0.21 * S;
    const lanCapGeo = makeLatheProfile([
      [0, lanH * 0.5 + 0.058 * S],
      [0.024 * S, lanH * 0.5 + 0.044 * S],
      [L.rLantern * 1.18, lanH * 0.5],
      [L.rLantern * 1.05, lanH * 0.5 - 0.018 * S],
      [0, lanH * 0.5 - 0.018 * S]
    ], 6);
    const lanBaseGeo = makeLatheProfile([
      [0, -lanH * 0.5 - 0.024 * S],
      [L.rLantern * 0.88, -lanH * 0.5 - 0.020 * S],
      [L.rLantern * 1.02, -lanH * 0.5 + 0.016 * S],
      [0, -lanH * 0.5 + 0.016 * S]
    ], 6);

    const lanCenterY = lanTopY - lanH * 0.5 - 0.042 * S;
    const lanCap = markNamedPart(makeMesh('bench_lantern_cap', lanCapGeo, matIron));
    lanCap.position.set(hookTipX, lanCenterY, postBaseZ);
    const lanBase = makeMesh('bench_lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(hookTipX, lanCenterY, postBaseZ);
    lanternGroup.add(lanCap, lanBase);
    lanCapGeo.dispose();
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, -lanH * 0.5 + 0.012 * S],
      [L.rLantern * 0.82, -lanH * 0.5 + 0.012 * S],
      [L.rLantern * 0.92, lanH * 0.5 - 0.012 * S],
      [0, lanH * 0.5 - 0.012 * S]
    ], 6);
    const lanGlass = makeMesh('bench_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(hookTipX, lanCenterY, postBaseZ);
    lanternGroup.add(lanGlass);
    lanGlassGeo.dispose();

    for (let m = 0; m < 4; m += 1) {
      const ang = (m * Math.PI) / 2 + Math.PI / 4;
      const mx = hookTipX + Math.cos(ang) * L.rLantern * 0.88;
      const mz = postBaseZ + Math.sin(ang) * L.rLantern * 0.88;
      makeStrutBetween(
        `bench_lantern_mullion_${m + 1}`,
        [mx, lanCenterY - lanH * 0.5 + 0.008 * S, mz],
        [mx, lanCenterY + lanH * 0.5 - 0.008 * S, mz],
        0.008 * S, matBrass, { parent: lanternGroup, embed: 0.010 * S }
      );
    }

    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0.012 * S],
      [0.032 * S, 0.044 * S],
      [0.018 * S, 0.088 * S],
      [0, 0.112 * S]
    ], 10);
    const flameCore = markNamedPart(makeMesh('bench_lantern_core', flameGeo, matGlow, false));
    flameCore.position.set(hookTipX, lanCenterY - lanH * 0.28, postBaseZ);
    lanternGroup.add(flameCore);
    flameGeo.dispose();

    const giftGroup = makeGroup('bench_seat_gift');
    const giftW = 0.22 * S;
    const giftH = 0.17 * S;
    const giftD = 0.20 * S;
    giftGroup.position.set(-L.benchW * 0.27, L.seatH - 0.004 * S, 0.01 * S);
    giftGroup.rotation.y = 0.24;
    animGroup.add(giftGroup);

    const giftBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(giftW, giftH, giftD, 0.012 * S, 2, L.smooth));
    const giftBox = markNamedPart(makeMesh('bench_gift_box', giftBoxGeo, matGiftWrap));
    giftBox.position.set(0, giftH * 0.5, 0);
    const giftLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(giftW + 0.020 * S, 0.042 * S, giftD + 0.020 * S, 0.010 * S, 2, L.smooth));
    const giftLid = makeMesh('bench_gift_lid', giftLidGeo, matGiftWrap);
    giftLid.position.set(0, giftH - 0.010 * S, 0);
    giftGroup.add(giftBox, giftLid);
    giftBoxGeo.dispose();
    giftLidGeo.dispose();

    const ribXGeo = makeRoundedBox(giftW + 0.030 * S, giftH + 0.014 * S, 0.036 * S, 0.006 * S, 1, L.smooth);
    const ribZGeo = makeRoundedBox(0.036 * S, giftH + 0.018 * S, giftD + 0.030 * S, 0.006 * S, 1, L.smooth);
    const ribX = makeMesh('bench_gift_ribbon_x', ribXGeo, matRibbon);
    ribX.position.set(0, giftH * 0.5 + 0.004 * S, 0);
    const ribZ = makeMesh('bench_gift_ribbon_z', ribZGeo, matRibbon);
    ribZ.position.set(0, giftH * 0.5 + 0.006 * S, 0);
    giftGroup.add(ribX, ribZ);
    ribXGeo.dispose();
    ribZGeo.dispose();

    for (const sgn of [-1, 1]) {
      const gLoopGeo = makeTaperedTube([
        [0, giftH + 0.016 * S, 0],
        [sgn * 0.056 * S, giftH + 0.068 * S, 0.012 * S],
        [sgn * 0.062 * S, giftH + 0.024 * S, -0.010 * S],
        [0, giftH + 0.014 * S, 0]
      ], 0.012 * S, 10, 8, { profile: 'ribbon', aspect: 1.4, normalHint: [0, 1, 0] });
      const gLoop = makeMesh(`bench_gift_bow_${sgn > 0 ? 'l' : 'r'}`, gLoopGeo, matBrass);
      giftGroup.add(gLoop);
      gLoopGeo.dispose();
    }
  }

  footPadGeo.dispose();
  rosetteGeo.dispose();
  boltGeo.dispose();

  addSocket('seat_point_1', animGroup, [L.benchW * 0.22, L.seatH, 0.02 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('seat_point_2', animGroup, [-L.benchW * 0.22, L.seatH, 0.02 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.seatH, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([seatGroup, sideFramesGroup], {
    name: 'col_bench_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(backrestGroup, {
    name: 'col_bench_backrest',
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