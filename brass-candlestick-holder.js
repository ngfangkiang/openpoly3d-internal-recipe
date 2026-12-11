// Asset: brass_candlestick_holder | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'brass_candlestick_holder',
  name: 'Brass Candlestick Holder',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'placeable_floor', 'light_source', 'customizable_colorway'],
  sceneTags: ['lighting', 'candlestick', 'brass', 'candle', 'lamp', 'decor', 'victorian', 'manor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    candle_slot: 'Center bobeche cup for mounting alternate candles or small glowing orbs',
    vfx_flame_main: 'Primary candle wick tip for attaching dynamic fire or smoke particle emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'gilded_gold', 'aged_pewter']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stemHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.18,
      max: 0.40,
      step: 0.02
    },
    branchCount: {
      type: 'select',
      group: 'structure',
      default: 'single',
      options: ['single', 'triple_candelabra']
    },
    hasHandleAndSnuffer: {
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Antique Brass Chamberstick',
      values: {
        colorway: 'antique_brass',
        accentColor: '',
        stemHeight: 0.26,
        branchCount: 'single',
        hasHandleAndSnuffer: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Pewter Taper Holder',
      values: {
        colorway: 'aged_pewter',
        accentColor: '',
        stemHeight: 0.18,
        branchCount: 'single',
        hasHandleAndSnuffer: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Gilded Candelabra',
      values: {
        colorway: 'gilded_gold',
        accentColor: '',
        stemHeight: 0.38,
        branchCount: 'triple_candelabra',
        hasHandleAndSnuffer: true,
        nightMode: false,
        scale: 1.35
      }
    },
    night_or_state: {
      label: 'Candlelit Manor Candelabra',
      values: {
        colorway: 'antique_brass',
        accentColor: '#FF9E2C',
        stemHeight: 0.30,
        branchCount: 'triple_candelabra',
        hasHandleAndSnuffer: false,
        nightMode: true,
        scale: 1.10
      }
    },
    alt_silhouette: {
      label: 'Arcane Pewter Candelabra',
      values: {
        colorway: 'aged_pewter',
        accentColor: '#00E5FF',
        stemHeight: 0.22,
        branchCount: 'triple_candelabra',
        hasHandleAndSnuffer: true,
        nightMode: true,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'brass_candle_snuffer',
    'stained_glass_table_lamp',
    'wrought_iron_wall_sconce',
    'antique_desk_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'gilded_gold', 'aged_pewter'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stemHeight = clamp(options.stemHeight, 0.18, 0.40, 0.26);
  const branchCount = pick(options.branchCount, ['single', 'triple_candelabra'], 'single');
  const hasHandleAndSnuffer = options.hasHandleAndSnuffer !== undefined ? Boolean(options.hasHandleAndSnuffer) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, stemHeight, branchCount, hasHandleAndSnuffer, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    antique_brass: { brass: '#D4A24C', trim: '#A8772D', felt: '#4A1E28', wax: '#F6ECD8', flame: '#FF9E2C', heart: '#FFF3C4' },
    gilded_gold:   { brass: '#E8BD5A', trim: '#C28F32', felt: '#1E3A2F', wax: '#FFF7E8', flame: '#FFAE34', heart: '#FFFBE0' },
    aged_pewter:   { brass: '#96A0AD', trim: '#636D7A', felt: '#262D3B', wax: '#EAE4D8', flame: '#FFB347', heart: '#FFF6D6' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const feltH = 0.008 * S;
  const rBase = 0.088 * S;
  const baseBotY = 0.005 * S;
  const baseTopY = 0.068 * S;
  const stemH = stemHeight * S;
  const stemTopY = baseTopY + stemH;
  const rStemWaist = 0.017 * S;
  const rStemKnop = 0.033 * S;
  const rSaucer = 0.064 * S;
  const saucerTopY = stemTopY + 0.022 * S;
  const rCup = 0.026 * S;
  const cupTopY = stemTopY + 0.056 * S;
  const rCandle = 0.018 * S;
  const candleBotY = stemTopY + 0.018 * S;
  const candleH = 0.148 * S;
  const candleTopY = candleBotY + candleH;
  const wickTopY = candleTopY + 0.018 * S;
  const flameH = 0.044 * S;
  const armHubY = stemTopY - Math.min(0.056 * S, stemH * 0.28);
  const armSpanX = 0.136 * S;
  const sideSaucerY = stemTopY - 0.026 * S;
  const rSideSaucer = 0.046 * S;
  const sideCandleH = 0.118 * S;

  const L = strictLayout({
    S, feltH, rBase, baseBotY, baseTopY, stemH, stemTopY,
    rStemWaist, rStemKnop, rSaucer, saucerTopY, rCup, cupTopY,
    rCandle, candleBotY, candleH, candleTopY, wickTopY, flameH,
    armHubY, armSpanX, sideSaucerY, rSideSaucer, sideCandleH,
    isTriple: branchCount === 'triple_candelabra' ? 1 : 0,
    hasHandle: hasHandleAndSnuffer ? 1 : 0
  });

  const matBrass = makeMat('mat_brass_main', 'primary_surface', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matFelt = makeMat('mat_felt_base', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matWax = makeMat('mat_candle_wax', 'secondary_trim', {
    color: pal.wax,
    roughness: 0.54,
    metalness: 0.02,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 0.16 : 0.02,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.02,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 0.16,
    nightUseAccent: true
  });
  const matWick = makeMat('mat_wick_char', 'stone_mineral', {
    color: '#221E1B',
    roughness: 0.90,
    metalness: 0.0
  });
  const matFlame = makeMat('mat_flame_core', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.75 : 0.45,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });
  const matFlameHeart = makeMat('mat_flame_heart', 'emissive_core', {
    color: pal.heart,
    roughness: 0.10,
    metalness: 0.02,
    emissive: pal.heart,
    emissiveIntensity: nightMode ? 1.95 : 0.55,
    dayEmissive: pal.heart,
    dayEmissiveIntensity: 0.55,
    nightEmissive: pal.heart,
    nightEmissiveIntensity: 1.95
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_brass_main) matByName.mat_brass_main.color.set(p.brass);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.trim);
    if (matByName.mat_felt_base) matByName.mat_felt_base.color.set(p.felt);
    if (matByName.mat_candle_wax) {
      matByName.mat_candle_wax.color.set(p.wax);
      setDayEmissive(matByName.mat_candle_wax, fHex, 0.02);
      setNightEmissive(matByName.mat_candle_wax, fHex, 0.16);
    }
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(fHex);
      setDayEmissive(matByName.mat_flame_core, fHex, 0.45);
      setNightEmissive(matByName.mat_flame_core, fHex, 1.75);
    }
    if (matByName.mat_flame_heart) {
      matByName.mat_flame_heart.color.set(p.heart);
      setDayEmissive(matByName.mat_flame_heart, p.heart, 0.55);
      setNightEmissive(matByName.mat_flame_heart, p.heart, 1.95);
    }
  });

  const latheSeg = lodSeg(24, 14);
  const ringSeg = lodSeg(20, 12);

  // 1. Felt underpad + multi-stepped bell base
  const feltGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.94, 0],
    [L.rBase * 0.95, L.feltH * 0.65],
    [L.rBase * 0.91, L.feltH],
    [0, L.feltH]
  ], latheSeg);
  const feltMesh = markNamedPart(makeMesh('felt_underpad', feltGeo, matFelt));
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const baseGeo = makeLatheProfile([
    [0, L.baseBotY],
    [L.rBase * 0.96, L.baseBotY],
    [L.rBase, L.baseBotY + 0.008 * S],
    [L.rBase * 0.98, L.baseBotY + 0.016 * S],
    [L.rBase * 0.86, L.baseBotY + 0.020 * S],
    [L.rBase * 0.80, L.baseBotY + 0.029 * S],
    [L.rBase * 0.66, L.baseBotY + 0.041 * S],
    [L.rBase * 0.44, L.baseBotY + 0.052 * S],
    [L.rBase * 0.34, L.baseTopY],
    [0, L.baseTopY]
  ], latheSeg);
  const baseMesh = markNamedPart(makeMesh('candlestick_base', baseGeo, matBrass));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Closed gadrooned bead ring around base shoulder
  const baseRingPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    baseRingPts.push([Math.cos(a) * L.rBase * 0.83, L.baseBotY + 0.021 * S, Math.sin(a) * L.rBase * 0.83]);
  }
  const baseRingGeo = makeTaperedTube(baseRingPts, 0.0055 * S, { tubularSeg: ringSeg, radialSeg: 8, closed: true, profile: 'd_trim' });
  const baseRing = markNamedPart(makeMesh('base_molding_ring', baseRingGeo, matTrim));
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  // Front crest medallion + engraved monogram decal + back hallmark boss
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.032 * S, 0.016 * S, 0.007 * S, 2, 2.3));
  const frontPlaque = markNamedPart(makeMesh('base_crest_plaque', plaqueGeo, matTrim));
  frontPlaque.position.set(0, L.baseBotY + 0.033 * S, L.rBase * 0.69);
  animGroup.add(frontPlaque);

  const backBoss = markNamedPart(makeMesh('base_back_hallmark', plaqueGeo, matTrim));
  backBoss.scale.set(0.75, 0.68, 0.80);
  backBoss.position.set(0, L.baseBotY + 0.032 * S, -L.rBase * 0.70);
  animGroup.add(backBoss);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_candlestick_crest', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#6B491A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.33, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF0B8';
    ctx2d.font = 'bold 78px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('M', cx, cy + 4, w * 0.55);
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.45 });
  mountSurfaceDecal('base_crest_decal', frontPlaque, matCrestDecal, [0.024 * S, 0.024 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Sculpted turned baluster stem + twin collars + 4 relief flutes
  const stemBotY = L.baseTopY - 0.010 * S;
  const stemGeo = makeLatheProfile([
    [0, stemBotY],
    [L.rStemKnop * 0.92, stemBotY],
    [L.rStemKnop * 0.78, L.baseTopY + L.stemH * 0.06],
    [L.rStemWaist * 1.05, L.baseTopY + L.stemH * 0.16],
    [L.rStemKnop * 1.02, L.baseTopY + L.stemH * 0.30],
    [L.rStemKnop * 0.95, L.baseTopY + L.stemH * 0.40],
    [L.rStemWaist * 0.90, L.baseTopY + L.stemH * 0.54],
    [L.rStemWaist * 1.18, L.baseTopY + L.stemH * 0.74],
    [L.rStemKnop * 0.82, L.baseTopY + L.stemH * 0.86],
    [L.rStemWaist * 0.96, L.baseTopY + L.stemH * 0.94],
    [L.rStemKnop * 0.86, L.stemTopY + 0.006 * S],
    [0, L.stemTopY + 0.006 * S]
  ], latheSeg);
  const stemMesh = markNamedPart(makeMesh('baluster_stem', stemGeo, matBrass));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  for (const [cIdx, cy, cr] of [
    [1, L.baseTopY + L.stemH * 0.34, L.rStemKnop * 1.03],
    [2, L.baseTopY + L.stemH * 0.86, L.rStemKnop * 0.84]
  ]) {
    const cPts = [];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      cPts.push([Math.cos(a) * cr, cy, Math.sin(a) * cr]);
    }
    const cGeo = makeTaperedTube(cPts, 0.0048 * S, { tubularSeg: ringSeg, radialSeg: 8, closed: true, profile: 'd_trim' });
    animGroup.add(makeMesh(`stem_knop_collar_${cIdx}`, cGeo, matTrim));
    cGeo.dispose();
  }

  for (let fi = 0; fi < 4; fi++) {
    const ang = (fi * Math.PI) * 0.5 + Math.PI * 0.25;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const ribPts = [
      [ca * L.rStemWaist * 0.98, L.baseTopY + L.stemH * 0.17, sa * L.rStemWaist * 0.98],
      [ca * L.rStemKnop * 0.98, L.baseTopY + L.stemH * 0.32, sa * L.rStemKnop * 0.98],
      [ca * L.rStemWaist * 0.88, L.baseTopY + L.stemH * 0.52, sa * L.rStemWaist * 0.88]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.0032 * S, 0.0052 * S, 0.0030 * S], { tubularSeg: 10, radialSeg: 6 });
    animGroup.add(makeMesh(`stem_flute_rib_${fi + 1}`, ribGeo, matTrim));
    ribGeo.dispose();
  }

  // 3. Center bobeche drip saucer + cardinal rim lugs + candle cup
  const saucerGeo = makeLatheProfile([
    [0, L.stemTopY - 0.006 * S],
    [L.rStemKnop * 0.82, L.stemTopY - 0.004 * S],
    [L.rSaucer * 0.72, L.stemTopY + 0.004 * S],
    [L.rSaucer, L.saucerTopY - 0.003 * S],
    [L.rSaucer * 0.98, L.saucerTopY + 0.002 * S],
    [L.rSaucer * 0.86, L.saucerTopY - 0.001 * S],
    [L.rSaucer * 0.58, L.stemTopY + 0.008 * S],
    [0, L.stemTopY + 0.008 * S]
  ], latheSeg);
  const saucerMesh = markNamedPart(makeMesh('drip_saucer_main', saucerGeo, matBrass));
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.009 * S, 0.016 * S, 0.003 * S, 1, 2.4));
  for (let li = 0; li < 4; li++) {
    const a = (li * Math.PI) * 0.5;
    const lug = makeMesh(`saucer_rim_lug_${li + 1}`, lugGeo, matTrim);
    lug.position.set(Math.cos(a) * (L.rSaucer - 0.004 * S), L.saucerTopY - 0.002 * S, Math.sin(a) * (L.rSaucer - 0.004 * S));
    lug.rotation.y = -a;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const cupGeo = makeLatheProfile([
    [0, L.stemTopY + 0.005 * S],
    [L.rCup * 0.92, L.stemTopY + 0.006 * S],
    [L.rCup * 0.84, L.stemTopY + 0.024 * S],
    [L.rCup * 0.96, L.cupTopY - 0.006 * S],
    [L.rCup * 1.12, L.cupTopY],
    [L.rCup * 0.90, L.cupTopY + 0.002 * S],
    [L.rCandle * 1.05, L.cupTopY - 0.006 * S],
    [0, L.cupTopY - 0.006 * S]
  ], latheSeg);
  const cupMesh = markNamedPart(makeMesh('candle_cup_main', cupGeo, matTrim));
  animGroup.add(cupMesh);
  cupGeo.dispose();

  // 4. Center wax candle + melted pool + organic drips + curved wick + 2-tone flame
  const mainCandleGeo = makeLatheProfile([
    [0, L.candleBotY],
    [L.rCandle * 1.02, L.candleBotY],
    [L.rCandle * 0.98, L.candleBotY + L.candleH * 0.55],
    [L.rCandle * 0.92, L.candleTopY - 0.006 * S],
    [L.rCandle * 0.80, L.candleTopY],
    [L.rCandle * 0.42, L.candleTopY - 0.005 * S],
    [0, L.candleTopY - 0.006 * S]
  ], lodSeg(18, 12));
  const mainCandle = markNamedPart(makeMesh('candle_pillar_main', mainCandleGeo, matWax));
  animGroup.add(mainCandle);
  mainCandleGeo.dispose();

  const waxPoolGeo = makeSmoothBlob(L.rSaucer * 0.46, {
    wSeg: 12, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.05, scaleY: 0.18, scaleZ: 0.92, seed: 11
  });
  const waxPool = markNamedPart(makeMesh('wax_pool_puddle', waxPoolGeo, matWax));
  waxPool.position.set(0.008 * S, L.stemTopY + 0.011 * S, 0.006 * S);
  animGroup.add(waxPool);
  waxPoolGeo.dispose();

  for (const [dIdx, dAng, dLen] of [[1, 0.45, 0.048], [2, 2.35, 0.036], [3, -1.65, 0.062]]) {
    const ca = Math.cos(dAng);
    const sa = Math.sin(dAng);
    const rDrip = L.rCandle * 0.94;
    const dripPts = [
      [ca * rDrip * 0.88, L.candleTopY - 0.002 * S, sa * rDrip * 0.88],
      [ca * rDrip * 1.04, L.candleTopY - dLen * 0.45 * S, sa * rDrip * 1.04],
      [ca * rDrip * 1.01, L.candleTopY - dLen * S, sa * rDrip * 1.01]
    ];
    const dripGeo = makeTaperedTube(dripPts, [0.0038 * S, 0.0046 * S, 0.0052 * S], { tubularSeg: 8, radialSeg: 6 });
    animGroup.add(makeMesh(`wax_drip_main_${dIdx}`, dripGeo, matWax));
    dripGeo.dispose();
  }

  const wickGeo = makeTaperedTube([
    [0, L.candleTopY - 0.008 * S, 0],
    [0.002 * S, L.candleTopY + 0.007 * S, 0.001 * S],
    [0.004 * S, L.wickTopY, 0.002 * S]
  ], [0.0026 * S, 0.0022 * S, 0.0018 * S], { tubularSeg: 6, radialSeg: 6 });
  const wickMesh = markNamedPart(makeMesh('candle_wick_main', wickGeo, matWick));
  animGroup.add(wickMesh);
  wickGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0],
    [0.0095 * S, L.flameH * 0.22],
    [0.0115 * S, L.flameH * 0.42],
    [0.0072 * S, L.flameH * 0.72],
    [0.0022 * S, L.flameH * 0.92],
    [0, L.flameH]
  ], lodSeg(14, 10));
  const mainFlame = markNamedPart(makeMesh('candle_flame_main', flameGeo, matFlame, false));
  mainFlame.position.set(0.003 * S, L.wickTopY - 0.005 * S, 0.001 * S);
  mainFlame.rotation.set(0.04, 0, -0.06);
  animGroup.add(mainFlame);

  const heartGeo = makeSmoothBlob(0.0075 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0, scaleX: 0.9, scaleY: 1.45, scaleZ: 0.9, seed: 3 });
  const mainHeart = markNamedPart(makeMesh('candle_flame_heart_main', heartGeo, matFlameHeart, false));
  mainHeart.position.set(0.003 * S, L.wickTopY + L.flameH * 0.24, 0.002 * S);
  animGroup.add(mainHeart);

  // 5. Optional Structure Knob A: Triple Candelabra S-Scroll Branches
  if (branchCount === 'triple_candelabra') {
    const hubGeo = makeLatheProfile([
      [0, L.armHubY - 0.014 * S],
      [L.rStemKnop * 1.02, L.armHubY - 0.010 * S],
      [L.rStemKnop * 1.12, L.armHubY],
      [L.rStemKnop * 1.00, L.armHubY + 0.012 * S],
      [0, L.armHubY + 0.014 * S]
    ], lodSeg(18, 12));
    const hubMesh = markNamedPart(makeMesh('candelabra_branch_hub', hubGeo, matTrim));
    animGroup.add(hubMesh);
    hubGeo.dispose();

    const sideSaucerGeo = makeLatheProfile([
      [0, -0.005 * S],
      [L.rSideSaucer * 0.52, -0.002 * S],
      [L.rSideSaucer, 0.014 * S],
      [L.rSideSaucer * 0.88, 0.016 * S],
      [L.rSideSaucer * 0.50, 0.006 * S],
      [0, 0.006 * S]
    ], lodSeg(18, 12));

    const sideCupGeo = makeLatheProfile([
      [0, 0.004 * S],
      [L.rCup * 0.82, 0.005 * S],
      [L.rCup * 0.78, 0.022 * S],
      [L.rCup * 0.96, 0.042 * S],
      [L.rCup * 0.76, 0.043 * S],
      [0, 0.036 * S]
    ], lodSeg(16, 10));

    const sideCandleGeo = makeLatheProfile([
      [0, 0],
      [L.rCandle * 0.90, 0],
      [L.rCandle * 0.85, L.sideCandleH * 0.6],
      [L.rCandle * 0.78, L.sideCandleH - 0.005 * S],
      [L.rCandle * 0.40, L.sideCandleH - 0.006 * S],
      [0, L.sideCandleH - 0.007 * S]
    ], lodSeg(16, 10));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const armPts = [
        [sx * L.rStemWaist * 0.55, L.armHubY, 0],
        [sx * 0.058 * S, L.armHubY - 0.022 * S, 0],
        [sx * 0.112 * S, L.armHubY - 0.006 * S, 0],
        [sx * L.armSpanX, L.sideSaucerY + 0.003 * S, 0]
      ];
      const armGeo = makeTaperedTube(armPts, [0.0095 * S, 0.0080 * S, 0.0072 * S, 0.0085 * S], { tubularSeg: 18, radialSeg: 8, profile: 'd_trim' });
      const armMesh = markNamedPart(makeMesh(`candelabra_arm_${tag}`, armGeo, matBrass));
      animGroup.add(armMesh);
      armGeo.dispose();

      // Decorative scroll volute curled beneath arm crook
      const scrollPts = [
        [sx * 0.068 * S, L.armHubY - 0.020 * S, 0],
        [sx * 0.088 * S, L.armHubY - 0.036 * S, 0],
        [sx * 0.066 * S, L.armHubY - 0.048 * S, 0],
        [sx * 0.054 * S, L.armHubY - 0.036 * S, 0]
      ];
      const scrollGeo = makeTaperedTube(scrollPts, [0.0052 * S, 0.0046 * S, 0.0040 * S, 0.0032 * S], { tubularSeg: 12, radialSeg: 6 });
      animGroup.add(makeMesh(`candelabra_scroll_${tag}`, scrollGeo, matTrim));
      scrollGeo.dispose();

      const sSaucer = markNamedPart(makeMesh(`drip_saucer_${tag}`, sideSaucerGeo, matBrass));
      sSaucer.position.set(sx * L.armSpanX, L.sideSaucerY, 0);
      animGroup.add(sSaucer);

      const sCup = markNamedPart(makeMesh(`candle_cup_${tag}`, sideCupGeo, matTrim));
      sCup.position.set(sx * L.armSpanX, L.sideSaucerY, 0);
      animGroup.add(sCup);

      const sCandleY = L.sideSaucerY + 0.015 * S;
      const sCandle = markNamedPart(makeMesh(`candle_pillar_${tag}`, sideCandleGeo, matWax));
      sCandle.position.set(sx * L.armSpanX, sCandleY, 0);
      animGroup.add(sCandle);

      const sDripGeo = makeTaperedTube([
        [sx * (L.armSpanX + L.rCandle * 0.78), sCandleY + L.sideCandleH - 0.004 * S, 0.005 * S],
        [sx * (L.armSpanX + L.rCandle * 0.90), sCandleY + L.sideCandleH - 0.036 * S, 0.006 * S]
      ], [0.0034 * S, 0.0044 * S], { tubularSeg: 6, radialSeg: 6 });
      animGroup.add(makeMesh(`wax_drip_${tag}`, sDripGeo, matWax));
      sDripGeo.dispose();

      const sWickTopY = sCandleY + L.sideCandleH + 0.015 * S;
      const sWickGeo = makeTaperedTube([
        [sx * L.armSpanX, sCandleY + L.sideCandleH - 0.008 * S, 0],
        [sx * (L.armSpanX + 0.002 * S), sWickTopY, 0]
      ], [0.0022 * S, 0.0016 * S], { tubularSeg: 5, radialSeg: 6 });
      animGroup.add(makeMesh(`candle_wick_${tag}`, sWickGeo, matWick));
      sWickGeo.dispose();

      const sFlame = markNamedPart(makeMesh(`candle_flame_${tag}`, flameGeo, matFlame, false));
      sFlame.scale.setScalar(0.86);
      sFlame.position.set(sx * L.armSpanX, sWickTopY - 0.004 * S, 0);
      sFlame.rotation.set(0.03, 0, sx * 0.05);
      animGroup.add(sFlame);

      const sHeart = makeMesh(`candle_flame_heart_${tag}`, heartGeo, matFlameHeart, false);
      sHeart.scale.setScalar(0.84);
      sHeart.position.set(sx * L.armSpanX, sWickTopY + L.flameH * 0.20, 0);
      animGroup.add(sHeart);

      addSocket(`vfx_flame_${tag}`, animGroup, [sx * L.armSpanX, sWickTopY + L.flameH * 0.35, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_trail']
      });
    }
    sideSaucerGeo.dispose();
    sideCupGeo.dispose();
    sideCandleGeo.dispose();
  }
  flameGeo.dispose();
  heartGeo.dispose();

  // 6. Optional Structure Knob B: Finger-Ring Chamberstick Handle + Side Bell Snuffer
  if (hasHandleAndSnuffer) {
    const handlePts = [
      [-L.rBase * 0.68, L.baseBotY + 0.016 * S, 0],
      [-L.rBase * 1.38, L.baseBotY + 0.034 * S, 0],
      [-L.rBase * 1.46, L.baseBotY + 0.072 * S, 0],
      [-L.rBase * 1.12, L.baseTopY + 0.032 * S, 0],
      [-L.rBase * 0.44, L.baseTopY - 0.006 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.0085 * S, 0.0075 * S, 0.0072 * S, 0.0075 * S, 0.0082 * S], {
      tubularSeg: 18, radialSeg: 8, profile: 'd_trim'
    });
    const handleMesh = markNamedPart(makeMesh('chamberstick_handle_ring', handleGeo, matBrass));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const thumbRestGeo = makeTaperedTube([
      [-L.rBase * 1.18, L.baseTopY + 0.028 * S, 0],
      [-L.rBase * 1.32, L.baseTopY + 0.048 * S, 0],
      [-L.rBase * 1.14, L.baseTopY + 0.056 * S, 0]
    ], [0.0075 * S, 0.0060 * S, 0.0040 * S], { tubularSeg: 10, radialSeg: 6, profile: 'strap' });
    const thumbRest = markNamedPart(makeMesh('handle_thumb_scroll', thumbRestGeo, matTrim));
    animGroup.add(thumbRest);
    thumbRestGeo.dispose();

    // Snuffer hook + resting miniature brass bell snuffer on +X side
    const hookY = L.baseTopY + L.stemH * 0.34;
    const hookX = L.rBase * 0.72;
    const hookGeo = makeTaperedTube([
      [L.rStemKnop * 0.62, hookY, 0],
      [hookX * 0.85, hookY - 0.004 * S, 0],
      [hookX, hookY + 0.010 * S, 0]
    ], [0.0052 * S, 0.0042 * S, 0.0036 * S], { tubularSeg: 10, radialSeg: 6 });
    const hookMesh = markNamedPart(makeMesh('snuffer_rest_hook', hookGeo, matTrim));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const snufferBellGeo = makeLatheProfile([
      [0, -0.036 * S],
      [0.018 * S, -0.036 * S],
      [0.014 * S, -0.018 * S],
      [0.007 * S, -0.002 * S],
      [0.005 * S, 0.006 * S],
      [0, 0.006 * S]
    ], lodSeg(14, 10));
    const snufferBell = markNamedPart(makeMesh('brass_snuffer_bell', snufferBellGeo, matBrass));
    const tiltJitter = (rand() - 0.5) * 0.05;
    snufferBell.position.set(hookX, hookY + 0.006 * S, 0);
    snufferBell.rotation.set(tiltJitter, 0, -0.14);
    animGroup.add(snufferBell);
    snufferBellGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('candle_slot', animGroup, [0, L.cupTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_flame_main', animGroup, [0.003 * S, L.wickTopY + L.flameH * 0.38, 0.001 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_candlestick_body',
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