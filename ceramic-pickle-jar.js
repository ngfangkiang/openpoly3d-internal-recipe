// Asset: ceramic_pickle_jar | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Traditional glazed stoneware fermentation crock with water-seal lid, ear handles, linen collar & wooden tongs.
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'ceramic_pickle_jar',
  name: 'Ceramic Pickle Jar',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_food', 'customizable_colorway'],
  sceneTags: ['pickle', 'jar', 'ceramic', 'crock', 'food', 'kitchen', 'fermentation', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for carrying or inspecting the ceramic pickle jar',
    top_stack: 'Top center of the ceramic lid knob for stacking small kitchen props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_stoneware',
      options: ['cobalt_stoneware', 'ochre_terracotta', 'celadon_glaze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasClothAndTongs: {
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
      label: 'Cobalt Stoneware Crock',
      values: { colorway: 'cobalt_stoneware', accentColor: '', bodyHeight: 0.36, hasClothAndTongs: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Terracotta Jar',
      values: { colorway: 'ochre_terracotta', accentColor: '', bodyHeight: 0.28, hasClothAndTongs: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Celadon Crock',
      values: { colorway: 'celadon_glaze', accentColor: '', bodyHeight: 0.48, hasClothAndTongs: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cellar Candlelight Crock',
      values: { colorway: 'cobalt_stoneware', accentColor: '#FF9E2C', bodyHeight: 0.38, hasClothAndTongs: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Glazed Stoneware',
      values: { colorway: 'celadon_glaze', accentColor: '#C93B4B', bodyHeight: 0.34, hasClothAndTongs: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_cutting_board',
    'artisan_sourdough_loaf',
    'ceramic_spice_mortar',
    'rustic_pantry_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_stoneware', 'ochre_terracotta', 'celadon_glaze'], 'cobalt_stoneware');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.28, 0.48, 0.36);
  const hasClothAndTongs = options.hasClothAndTongs !== undefined ? Boolean(options.hasClothAndTongs) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, hasClothAndTongs, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    cobalt_stoneware: {
      glaze: '#F3ECE0',
      clay: '#B79C82',
      stripe: '#2D589B',
      cloth: '#C9444B',
      wood: '#A97848',
      twine: '#C8A97E',
      brass: '#D4A24C',
      wax: '#C93B4B'
    },
    ochre_terracotta: {
      glaze: '#C96D3B',
      clay: '#945334',
      stripe: '#4E3122',
      cloth: '#E8D5B5',
      wood: '#8E5F36',
      twine: '#BDA078',
      brass: '#C99642',
      wax: '#D97B29'
    },
    celadon_glaze: {
      glaze: '#A8C7B4',
      clay: '#A89B8C',
      stripe: '#3A6B5C',
      cloth: '#F2E5C6',
      wood: '#9E7348',
      twine: '#C7B08A',
      brass: '#D6AA56',
      wax: '#2F8A68'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_stoneware;
  const accentHex = resolveHex(accentColor, pal.wax);

  const hBody = bodyHeight * S;
  const rBelly = 0.148 * S;
  const rBase = rBelly * 0.72;
  const rNeck = rBelly * 0.60;
  const rRim = rBelly * 0.70;
  const footH = 0.028 * S;
  const neckH = 0.048 * S;
  const lidBaseY = hBody + neckH * 0.78;
  const lidDomeH = 0.056 * S;
  const knobH = 0.042 * S;
  const totalH = lidBaseY + lidDomeH + knobH;

  const L = strictLayout({
    S,
    hBody,
    rBelly,
    rBase,
    rNeck,
    rRim,
    footH,
    neckH,
    lidBaseY,
    lidDomeH,
    knobH,
    totalH
  });

  const matGlaze = makeMat('mat_jar_glaze', 'primary_surface', {
    color: pal.glaze,
    roughness: 0.20,
    metalness: 0.04,
    clearcoat: 0.55,
    clearcoatRoughness: 0.14,
    weathering: roleProfile.weatheringPreset
  });
  const matClay = makeMat('mat_jar_clay', 'stone_mineral', {
    color: pal.clay,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'stone'
  });
  const matStripe = makeMat('mat_jar_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.24,
    metalness: 0.04,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18
  });
  const matCloth = makeMat('mat_jar_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_jar_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matTwine = makeMat('mat_jar_twine', 'wood_natural', {
    color: pal.twine,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_jar_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matWax = makeMat('mat_jar_wax_seal', 'emissive_core', {
    color: accentHex,
    roughness: 0.30,
    metalness: 0.05,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.15 : 0.06,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.06,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_stoneware;
    const wHex = rHex(applied.accentColor, p.wax);
    if (matByName.mat_jar_glaze) matByName.mat_jar_glaze.color.set(p.glaze);
    if (matByName.mat_jar_clay) matByName.mat_jar_clay.color.set(p.clay);
    if (matByName.mat_jar_stripe) matByName.mat_jar_stripe.color.set(p.stripe);
    if (matByName.mat_jar_cloth) matByName.mat_jar_cloth.color.set(p.cloth);
    if (matByName.mat_jar_wood) matByName.mat_jar_wood.color.set(p.wood);
    if (matByName.mat_jar_twine) matByName.mat_jar_twine.color.set(p.twine);
    if (matByName.mat_jar_brass) matByName.mat_jar_brass.color.set(p.brass);
    if (matByName.mat_jar_wax_seal) {
      matByName.mat_jar_wax_seal.color.set(wHex);
      setDayEmissive(matByName.mat_jar_wax_seal, wHex, 0.06);
      setNightEmissive(matByName.mat_jar_wax_seal, wHex, 1.15);
    }
  });

  const bodyPts = [
    [L.rBase * 0.96, L.footH * 0.80],
    [L.rBase * 1.04, L.hBody * 0.14],
    [L.rBelly * 0.96, L.hBody * 0.34],
    [L.rBelly, L.hBody * 0.54],
    [L.rBelly * 0.95, L.hBody * 0.74],
    [L.rBelly * 0.79, L.hBody * 0.89],
    [L.rNeck, L.hBody],
    [L.rNeck * 0.98, L.hBody + L.neckH * 0.42],
    [L.rRim, L.hBody + L.neckH * 0.74],
    [L.rRim, L.hBody + L.neckH],
    [L.rRim * 0.84, L.hBody + L.neckH],
    [L.rNeck * 0.84, L.hBody + L.neckH * 0.65]
  ];

  const evalOuterR = (y) => {
    if (y <= bodyPts[0][1]) return bodyPts[0][0];
    for (let i = 0; i < 9; i++) {
      const [r0, y0] = bodyPts[i];
      const [r1, y1] = bodyPts[i + 1];
      if (y <= y1) {
        const t = (y - y0) / Math.max(1e-5, y1 - y0);
        return r0 + (r1 - r0) * t;
      }
    }
    return L.rRim;
  };

  const latheSegs = lodSeg(20, 14);
  const bodyGeo = makeLatheProfile([
    [0, L.footH * 0.80],
    ...bodyPts,
    [0, L.hBody + L.neckH * 0.65]
  ], latheSegs);
  const bodyMesh = markNamedPart(makeMesh('jar_ceramic_body', bodyGeo, matGlaze));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase * 1.03, L.footH * 0.38],
    [L.rBase * 1.00, L.footH],
    [0, L.footH]
  ], latheSegs);
  animGroup.add(markNamedPart(makeMesh('jar_unglazed_foot', footGeo, matClay)));
  footGeo.dispose();

  const makeBellyBand = (name, yBot, yTop, radialPad) => {
    const r0 = evalOuterR(yBot) + radialPad;
    const rMid = evalOuterR((yBot + yTop) * 0.5) + radialPad + 0.002 * S;
    const r1 = evalOuterR(yTop) + radialPad;
    const geo = makeLatheProfile([
      [evalOuterR(yBot) - 0.002 * S, yBot],
      [r0, yBot + 0.002 * S],
      [rMid, (yBot + yTop) * 0.5],
      [r1, yTop - 0.002 * S],
      [evalOuterR(yTop) - 0.002 * S, yTop]
    ], latheSegs);
    animGroup.add(makeMesh(name, geo, matStripe));
    geo.dispose();
  };
  makeBellyBand('jar_band_lower', L.hBody * 0.16, L.hBody * 0.22, 0.004 * S);
  makeBellyBand('jar_band_upper', L.hBody * 0.76, L.hBody * 0.82, 0.004 * S);

  const moatRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rRim * 0.82, L.hBody + L.neckH * 0.92],
    [L.rRim * 1.04, L.hBody + L.neckH * 0.92],
    [L.rRim * 1.04, L.hBody + L.neckH * 1.06],
    [L.rRim * 0.82, L.hBody + L.neckH * 1.06]
  ], latheSegs));
  animGroup.add(makeMesh('jar_neck_moat_ring', moatRingGeo, matClay));
  moatRingGeo.dispose();

  const bossGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.036 * S, 0.010 * S, 2, 2.3);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const yTopH = L.hBody * 0.82;
    const yMidH = L.hBody * 0.70;
    const yBotH = L.hBody * 0.58;
    const rTopH = evalOuterR(yTopH);
    const rMidH = evalOuterR(yMidH);
    const rBotH = evalOuterR(yBotH);
    const handlePts = [
      [sx * (rTopH - 0.016 * S), yTopH, 0],
      [sx * (rTopH + 0.032 * S), yTopH + 0.004 * S, 0],
      [sx * (rMidH + 0.042 * S), yMidH, 0],
      [sx * (rBotH + 0.026 * S), yBotH - 0.004 * S, 0],
      [sx * (rBotH - 0.016 * S), yBotH, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.014 * S, 0.015 * S, 0.016 * S, 0.015 * S, 0.014 * S], 12, 8, {
      profile: 'd_trim',
      normalHint: [0, 0, 1]
    });
    animGroup.add(markNamedPart(makeMesh(`jar_ear_handle_${sideTag}`, handleGeo, matGlaze)));
    handleGeo.dispose();

    const bossTop = makeMesh(`jar_handle_boss_${sideTag}_top`, bossGeo, matStripe);
    bossTop.position.set(sx * (rTopH - 0.003 * S), yTopH, 0);
    animGroup.add(bossTop);

    const bossBot = makeMesh(`jar_handle_boss_${sideTag}_bot`, bossGeo, matStripe);
    bossBot.position.set(sx * (rBotH - 0.003 * S), yBotH, 0);
    animGroup.add(bossBot);
  }
  bossGeo.dispose();

  const lidGeo = makeLatheProfile([
    [0, L.lidBaseY],
    [L.rRim * 0.76, L.lidBaseY],
    [L.rRim * 0.82, L.lidBaseY + L.lidDomeH * 0.36],
    [L.rRim * 0.66, L.lidBaseY + L.lidDomeH * 0.82],
    [L.rRim * 0.34, L.lidBaseY + L.lidDomeH],
    [0, L.lidBaseY + L.lidDomeH]
  ], latheSegs);
  animGroup.add(markNamedPart(makeMesh('jar_ceramic_lid', lidGeo, matGlaze)));
  lidGeo.dispose();

  const lidRimGeo = makeLatheProfile([
    [L.rRim * 0.74, L.lidBaseY + L.lidDomeH * 0.24],
    [L.rRim * 0.86, L.lidBaseY + L.lidDomeH * 0.32],
    [L.rRim * 0.86, L.lidBaseY + L.lidDomeH * 0.46],
    [L.rRim * 0.74, L.lidBaseY + L.lidDomeH * 0.50]
  ], latheSegs);
  animGroup.add(makeMesh('jar_lid_rim_ring', lidRimGeo, matStripe));
  lidRimGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, L.lidBaseY + L.lidDomeH - 0.006 * S],
    [0.022 * S, L.lidBaseY + L.lidDomeH - 0.006 * S],
    [0.018 * S, L.lidBaseY + L.lidDomeH + L.knobH * 0.34],
    [0.036 * S, L.lidBaseY + L.lidDomeH + L.knobH * 0.70],
    [0.030 * S, L.lidBaseY + L.lidDomeH + L.knobH * 0.96],
    [0, L.totalH]
  ], lodSeg(14, 10));
  animGroup.add(markNamedPart(makeMesh('jar_lid_knob', knobGeo, matGlaze)));
  knobGeo.dispose();

  const knobCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.totalH - 0.004 * S],
    [0.018 * S, L.totalH - 0.003 * S],
    [0.014 * S, L.totalH + 0.005 * S],
    [0, L.totalH + 0.007 * S]
  ], lodSeg(12, 8)));
  animGroup.add(makeMesh('jar_lid_knob_cap', knobCapGeo, matBrass));
  knobCapGeo.dispose();

  const matFrontLabel = makeCanvasDecal('mat_jar_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF2DE';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#2D589B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.34);
    ctx2d.rotate(-0.18);
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.ellipse(0, 0, 56, 20, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#225937';
    ctx2d.lineWidth = 4;
    ctx2d.stroke();
    ctx2d.fillStyle = '#6CC27E';
    for (const [bx, by] of [[-26, -5], [-6, 6], [16, -4], [32, 5]]) {
      ctx2d.beginPath();
      ctx2d.arc(bx, by, 3.5, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.restore();

    ctx2d.fillStyle = '#263859';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PICKLES', w * 0.5, h * 0.67, w - 72);

    ctx2d.fillStyle = '#7A5432';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('BRINE CROCK · EST. 1928', w * 0.5, h * 0.84, w - 80);
  }, { width: 512, height: 256, roughness: 0.76, metalness: 0.0 });

  mountSurfaceDecal('jar_front_label_decal', bodyMesh, matFrontLabel, [0.155 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackStamp = makeCanvasDecal('mat_jar_back_stamp', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#EFE3CB';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2D589B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2D589B';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KILN', cx, cy - 18, w * 0.62);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('NO. 04', cx, cy + 22, w * 0.62);
  }, { width: 256, height: 256, roughness: 0.62, metalness: 0.0, clipCircle: true });

  mountSurfaceDecal('jar_back_kiln_stamp', bodyMesh, matBackStamp, [0.072 * S, 0.072 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, -0.010 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (hasClothAndTongs) {
    const clothGeo = makeLatheProfile([
      [L.rNeck + 0.022 * S, L.hBody - 0.024 * S],
      [L.rNeck + 0.010 * S, L.hBody + L.neckH * 0.14],
      [L.rNeck + 0.007 * S, L.hBody + L.neckH * 0.48],
      [L.rRim + 0.008 * S, L.hBody + L.neckH * 0.84],
      [L.rRim + 0.007 * S, L.hBody + L.neckH * 1.06],
      [L.rRim * 0.80, L.lidBaseY + L.lidDomeH * 0.46],
      [L.rRim * 0.56, L.lidBaseY + L.lidDomeH * 0.88]
    ], latheSegs);
    animGroup.add(markNamedPart(makeMesh('jar_linen_bonnet', clothGeo, matCloth)));
    clothGeo.dispose();

    const twineY1 = L.hBody + L.neckH * 0.24;
    const twineY2 = L.hBody + L.neckH * 0.40;
    for (const [ti, ty] of [[1, twineY1], [2, twineY2]]) {
      const rTw = evalOuterR(ty) + 0.012 * S;
      const ringGeo = new THREE.TorusGeometry(rTw, 0.0055 * S, 8, lodSeg(22, 14));
      const ring = makeMesh(`jar_twine_wrap_${ti}`, ringGeo, matTwine);
      ring.rotation.x = Math.PI * 0.5;
      ring.position.set(0, ty, 0);
      animGroup.add(ring);
      ringGeo.dispose();
    }

    const bowAng = 0.48;
    const rBow = evalOuterR(twineY1) + 0.014 * S;
    const bowX = Math.sin(bowAng) * rBow;
    const bowZ = Math.cos(bowAng) * rBow;
    const bowGroup = K.makeGroup('jar_twine_bow_group');
    bowGroup.position.set(bowX, twineY1, bowZ);
    bowGroup.rotation.y = bowAng;
    animGroup.add(bowGroup);

    for (const [bt, bs] of [['l', 1], ['r', -1]]) {
      const loopGeo = makeTaperedTube([
        [0, 0, 0],
        [bs * 0.022 * S, 0.012 * S, 0.010 * S],
        [bs * 0.030 * S, -0.004 * S, 0.012 * S],
        [bs * 0.014 * S, -0.012 * S, 0.008 * S],
        [0, 0, 0]
      ], 0.0045 * S, 10, 6, { profile: 'round' });
      bowGroup.add(makeMesh(`jar_twine_bow_${bt}`, loopGeo, matTwine));
      loopGeo.dispose();

      const tailGeo = makeTaperedTube([
        [0, 0, 0],
        [bs * 0.012 * S, -0.022 * S, 0.014 * S],
        [bs * 0.020 * S, -0.048 * S, 0.022 * S]
      ], [0.0045 * S, 0.004 * S, 0.003 * S], 8, 6);
      bowGroup.add(makeMesh(`jar_twine_tail_${bt}`, tailGeo, matTwine));
      tailGeo.dispose();
    }

    const tagAng = -0.58;
    const tagYTop = L.hBody * 0.86;
    const tagH = 0.068 * S;
    const tagYCenter = tagYTop - tagH * 0.5;
    let maxTagSpanR = 0;
    for (let k = 0; k <= 4; k++) {
      const ySample = tagYCenter - tagH * 0.5 + (k / 4) * tagH;
      maxTagSpanR = Math.max(maxTagSpanR, evalOuterR(ySample));
    }
    const rTag = maxTagSpanR + 0.011 * S;
    const tagX = Math.sin(tagAng) * rTag;
    const tagZ = Math.cos(tagAng) * rTag;

    const cordPts = [
      [Math.sin(tagAng) * (evalOuterR(twineY1) + 0.012 * S), twineY1, Math.cos(tagAng) * (evalOuterR(twineY1) + 0.012 * S)],
      [Math.sin(tagAng) * (rTag + 0.002 * S), (twineY1 + tagYTop) * 0.5, Math.cos(tagAng) * (rTag + 0.002 * S)],
      [tagX, tagYTop - 0.006 * S, tagZ]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0032 * S, 8, 6);
    animGroup.add(makeMesh('jar_tag_cord', cordGeo, matTwine));
    cordGeo.dispose();

    const tagGeo = makeRoundedBox(0.046 * S, tagH, 0.008 * S, 0.003 * S, 1, 2.4);
    const tagMesh = markNamedPart(makeMesh('jar_batch_tag', tagGeo, matClay));
    tagMesh.position.set(tagX, tagYCenter, tagZ);
    tagMesh.rotation.set(-0.08, tagAng, (rand() - 0.5) * 0.08);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const grommetGeo = new THREE.TorusGeometry(0.006 * S, 0.0022 * S, 6, 12);
    const grommet = makeMesh('jar_tag_grommet', grommetGeo, matBrass);
    grommet.position.set(0, tagH * 0.36, 0.004 * S);
    tagMesh.add(grommet);
    grommetGeo.dispose();

    const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.013 * S, 0],
      [0.014 * S, 0.004 * S],
      [0.010 * S, 0.007 * S],
      [0, 0.007 * S]
    ], 12));
    const waxSeal = markNamedPart(makeMesh('jar_wax_seal', sealGeo, matWax, false));
    waxSeal.rotation.x = Math.PI * 0.5;
    waxSeal.position.set(0, -tagH * 0.16, 0.003 * S);
    tagMesh.add(waxSeal);
    sealGeo.dispose();

    const tongsX = -(L.rBelly + 0.036 * S);
    const tongsY = L.hBody * 0.54;
    const tongsGroup = K.makeGroup('jar_pickle_tongs');
    tongsGroup.position.set(tongsX, tongsY, 0.020 * S);
    tongsGroup.rotation.set(0.14, 0.18, -0.09);
    animGroup.add(tongsGroup);

    const tongsLen = Math.min(L.hBody * 0.62, 0.24 * S);
    const armGeo = makeRoundedBox(0.010 * S, tongsLen, 0.016 * S, 0.003 * S, 1, 2.6);
    const arm1 = makeMesh('jar_tongs_arm_1', armGeo, matWood);
    arm1.position.set(-0.011 * S, 0, 0);
    arm1.rotation.z = -0.055;
    tongsGroup.add(arm1);

    const arm2 = makeMesh('jar_tongs_arm_2', armGeo, matWood);
    arm2.position.set(0.011 * S, 0, 0);
    arm2.rotation.z = 0.055;
    tongsGroup.add(arm2);
    armGeo.dispose();

    const bridgeGeo = makeRoundedBox(0.024 * S, 0.020 * S, 0.018 * S, 0.005 * S, 1, 2.4);
    const bridge = makeMesh('jar_tongs_bridge', bridgeGeo, matWood);
    bridge.position.set(0, tongsLen * 0.48, 0);
    tongsGroup.add(bridge);
    bridgeGeo.dispose();

    const loopStrapGeo = makeTaperedTube([
      [0.024 * S, L.hBody * 0.16, -0.020 * S],
      [0.014 * S, 0.026 * S, 0.008 * S],
      [-0.018 * S, 0.022 * S, 0.010 * S],
      [-0.018 * S, 0.022 * S, -0.010 * S],
      [0.024 * S, L.hBody * 0.16, -0.020 * S]
    ], 0.0042 * S, 10, 6);
    tongsGroup.add(makeMesh('jar_tongs_loop', loopStrapGeo, matTwine));
    loopStrapGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.hBody * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_jar_main',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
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