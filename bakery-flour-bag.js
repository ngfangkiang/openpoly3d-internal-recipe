// Asset: bakery_flour_bag | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi artisan flour sack with rolled-cuff flour mound + beechwood scoop or cinched twine neck + hanging mill tag.
// Rig: handheld_showcase | Pivot: bottom-center | Align: auto-bottom

export const meta = {
  id: 'bakery_flour_bag',
  name: 'Bakery Flour Bag',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_ingredient', 'customizable_colorway'],
  sceneTags: ['bakery', 'flour', 'bag', 'sack', 'baking', 'food', 'ingredient', 'kitchen', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for carrying or placing the bakery flour sack',
    scoop_slot: 'Top sack opening anchor for resting a wooden scoop or measuring cup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_burlap',
      options: ['artisan_burlap', 'french_linen', 'wholegrain_kraft']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    isOpenTop: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasScoopAndTag: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Open Artisan Flour Sack',
      values: { colorway: 'artisan_burlap', accentColor: '', bagHeight: 0.44, isOpenTop: true, hasScoopAndTag: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Tied Pantry Pouch',
      values: { colorway: 'wholegrain_kraft', accentColor: '', bagHeight: 0.34, isOpenTop: false, hasScoopAndTag: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Patisserie Linen Sack',
      values: { colorway: 'french_linen', accentColor: '', bagHeight: 0.56, isOpenTop: true, hasScoopAndTag: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Warm Hearth Bakery Sack',
      values: { colorway: 'artisan_burlap', accentColor: '#FF9E2C', bagHeight: 0.46, isOpenTop: true, hasScoopAndTag: false, nightMode: true, scale: 1.04 }
    },
    alt_silhouette: {
      label: 'Sealed Mill Sack with Tag',
      values: { colorway: 'french_linen', accentColor: '#C93B4B', bagHeight: 0.48, isOpenTop: false, hasScoopAndTag: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'artisan_sourdough_loaf',
    'wooden_rolling_pin_board',
    'bakery_egg_basket',
    'butter_croissant_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLoftSurface, makeLatheProfile, makeTaperedTube,
    makeRoundedBox, makeSmoothBlob, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_burlap', 'french_linen', 'wholegrain_kraft'], 'artisan_burlap');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagHeight = clamp(options.bagHeight, 0.34, 0.56, 0.44);
  const isOpenTop = options.isOpenTop !== undefined ? Boolean(options.isOpenTop) : true;
  const hasScoopAndTag = options.hasScoopAndTag !== undefined ? Boolean(options.hasScoopAndTag) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, bagHeight, isOpenTop, hasScoopAndTag, nightMode, scale: S });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    artisan_burlap: {
      cloth: '#D8BE96',
      cuff: '#E7D4B5',
      trim: '#B85A3A',
      twine: '#9C7346',
      wood: '#C28A52',
      wax: '#C93B4B',
      brass: '#D4A24C',
      emblem: '#FF9E2C',
      labelInk: '#5A3420',
      labelAccent: '#C93B4B'
    },
    french_linen: {
      cloth: '#EDE5D5',
      cuff: '#F6F0E4',
      trim: '#2F5D8C',
      twine: '#A68053',
      wood: '#B87E48',
      wax: '#2F5D8C',
      brass: '#DFB25A',
      emblem: '#FFB84D',
      labelInk: '#263D59',
      labelAccent: '#2F5D8C'
    },
    wholegrain_kraft: {
      cloth: '#BC9364',
      cuff: '#D1AC80',
      trim: '#4A6B46',
      twine: '#7E5734',
      wood: '#A96F3C',
      wax: '#B0462E',
      brass: '#C99642',
      emblem: '#FFAE38',
      labelInk: '#472E1B',
      labelAccent: '#4A6B46'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_burlap;
  const waxHex = resolveHex(accentColor, pal.wax);
  const emblemHex = resolveHex(accentColor, pal.emblem);

  const bodyH = bagHeight * S;
  const bagW = 0.34 * S;
  const bagD = 0.25 * S;
  const rBellyX = bagW * 0.5;
  const rBellyZ = bagD * 0.5;
  const aspectZ = rBellyZ / rBellyX;
  const rMouthX = rBellyX * (isOpenTop ? 0.72 : 0.40);
  const rMouthZ = rBellyZ * (isOpenTop ? 0.74 : 0.44);
  const L = strictLayout({
    S, bodyH, bagW, bagD, rBellyX, rBellyZ, aspectZ, rMouthX, rMouthZ, isOpenTop, hasScoopAndTag
  });

  const matCloth = makeMat('mat_sack_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matCuff = makeMat('mat_sack_cuff', 'secondary_trim', {
    color: pal.cuff, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matTrim = makeMat('mat_sack_trim', 'cloth_accent', {
    color: pal.trim, roughness: 0.78, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matFlour = makeMat('mat_flour_powder', 'organic_skin', {
    color: '#FBF5E8', roughness: 0.90, metalness: 0.0, aoMode: 'warm', aoBottom: 0.88, aoTop: 1.0
  });
  const matTwine = makeMat('mat_twine_rope', 'wood_natural', {
    color: pal.twine, roughness: 0.80, metalness: 0.0, microKind: 'woven_basket'
  });
  const matScoopWood = makeMat('mat_scoop_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.44, metalness: 0.03, microKind: 'wood'
  });
  const matWax = makeMat('mat_wax_seal', 'primary_surface', {
    color: waxHex, roughness: 0.22, metalness: 0.06
  });
  const matBrass = makeMat('mat_brass_pin', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matEmblem = makeMat('mat_seal_emblem', 'emissive_core', {
    color: emblemHex, roughness: 0.16, metalness: 0.20,
    emissive: emblemHex, emissiveIntensity: nightMode ? 1.15 : 0.08,
    dayEmissive: emblemHex, dayEmissiveIntensity: 0.08,
    nightEmissive: emblemHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_burlap;
    const wHex = rHex(applied.accentColor, p.wax);
    const eHex = rHex(applied.accentColor, p.emblem);
    if (matByName.mat_sack_cloth) matByName.mat_sack_cloth.color.set(p.cloth);
    if (matByName.mat_sack_cuff) matByName.mat_sack_cuff.color.set(p.cuff);
    if (matByName.mat_sack_trim) matByName.mat_sack_trim.color.set(p.trim);
    if (matByName.mat_twine_rope) matByName.mat_twine_rope.color.set(p.twine);
    if (matByName.mat_scoop_wood) matByName.mat_scoop_wood.color.set(p.wood);
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(wHex);
    if (matByName.mat_brass_pin) matByName.mat_brass_pin.color.set(p.brass);
    if (matByName.mat_seal_emblem) {
      matByName.mat_seal_emblem.color.set(eHex);
      setDayEmissive(matByName.mat_seal_emblem, eHex, 0.08);
      setNightEmissive(matByName.mat_seal_emblem, eHex, 1.15);
    }
  });

  const makeSquirclePts = (n = 18, exp = 2.6) => {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const x = Math.sign(ca) * Math.pow(Math.abs(ca), 2 / exp);
      const y = Math.sign(sa) * Math.pow(Math.abs(sa), 2 / exp);
      pts.push([x, y]);
    }
    return pts;
  };
  const sUnit = makeSquirclePts(18, 2.55);

  const evalBagScale = (u) => {
    const c = Math.max(0, Math.min(1, u));
    if (L.isOpenTop) {
      const sx = c < 0.22
        ? 0.86 + (0.18 * Math.sin((c / 0.22) * Math.PI * 0.5))
        : 1.04 - 0.30 * Math.pow((c - 0.22) / 0.78, 1.35);
      const sz = c < 0.22
        ? 0.84 + (0.20 * Math.sin((c / 0.22) * Math.PI * 0.5))
        : 1.04 - 0.28 * Math.pow((c - 0.22) / 0.78, 1.30);
      return { rx: L.rBellyX * sx, rz: L.rBellyZ * sz };
    }
    const sx = c < 0.24
      ? 0.86 + (0.19 * Math.sin((c / 0.24) * Math.PI * 0.5))
      : 1.05 - 0.65 * Math.pow((c - 0.24) / 0.76, 1.55);
    const sz = c < 0.24
      ? 0.85 + (0.20 * Math.sin((c / 0.24) * Math.PI * 0.5))
      : 1.05 - 0.61 * Math.pow((c - 0.24) / 0.76, 1.50);
    return { rx: L.rBellyX * sx, rz: L.rBellyZ * sz };
  };

  const sackPath = [
    [0, 0, 0],
    [0, L.bodyH * 0.14, 0],
    [0, L.bodyH * 0.34, 0],
    [0, L.bodyH * 0.58, 0],
    [0, L.bodyH * 0.80, 0],
    [0, L.bodyH, 0]
  ];
  const sackStations = [0.0, 0.14, 0.34, 0.58, 0.80, 1.0].map((t) => {
    const dim = evalBagScale(t);
    return { t, profile: sUnit, scaleX: dim.rx, scaleY: dim.rz };
  });
  const bagGeo = makeLoftSurface(sackPath, sackStations, {
    tubularSeg: 18,
    radialSeg: 18,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const bagBody = markNamedPart(makeMesh('bag_body', bagGeo, matCloth));
  animGroup.add(bagBody);
  bagGeo.dispose();

  const earGeo = makeSmoothBlob(0.036 * S, {
    wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.6, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.95, seed: 11
  });
  for (const [idx, sx, sz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
    const ear = makeMesh(`bag_corner_ear_${idx}`, earGeo, matCloth);
    ear.position.set(sx * (L.rBellyX * 0.84), 0.028 * S, sz * (L.rBellyZ * 0.78));
    ear.rotation.set(sz * 0.14, sx * sz * 0.32 + (rand() - 0.5) * 0.08, -sx * 0.22);
    animGroup.add(ear);
  }
  earGeo.dispose();

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const seamPts = [];
    for (let k = 0; k <= 8; k++) {
      const u = 0.05 + (k / 8) * 0.88;
      const dim = evalBagScale(u);
      seamPts.push([sx * (dim.rx + 0.002 * S), u * L.bodyH, 0]);
    }
    const seamGeo = makeTaperedTube(seamPts, 0.0075 * S, 12, 6, { profile: 'd_trim', normalHint: [sx, 0, 0] });
    animGroup.add(makeMesh(`bag_side_seam_${sideTag}`, seamGeo, matCuff));
    seamGeo.dispose();

    const uTab = 0.72;
    const dimTab = evalBagScale(uTab);
    const tabGeo = makeRoundedBox(0.028 * S, 0.044 * S, 0.024 * S, 0.007 * S, 1, 2.6);
    const tab = makeMesh(`bag_carry_tab_${sideTag}`, tabGeo, matTrim);
    tab.position.set(sx * (dimTab.rx + 0.004 * S), uTab * L.bodyH, 0);
    tab.rotation.z = -sx * 0.28;
    animGroup.add(tab);
    tabGeo.dispose();
  }

  const makePerimeterLoop = (uHeight, rPad, tubeR, profile = 'strap') => {
    const dim = evalBagScale(uHeight);
    const y = uHeight * L.bodyH;
    const pts = sUnit.map(([ux, uz]) => [ux * (dim.rx + rPad), y, uz * (dim.rz + rPad)]);
    return makeTaperedTube(pts, tubeR, 24, 6, { closed: true, profile, aspect: 1.35, normalHint: [0, 1, 0] });
  };

  const baseHemGeo = makePerimeterLoop(0.05, 0.003 * S, 0.008 * S, 'round');
  animGroup.add(makeMesh('bag_base_hem', baseHemGeo, matCuff));
  baseHemGeo.dispose();

  const trimBandGeo = makePerimeterLoop(0.15, 0.0045 * S, 0.009 * S, 'strap');
  animGroup.add(makeMesh('bag_trim_band_lower', trimBandGeo, matTrim));
  trimBandGeo.dispose();

  const matFrontLabel = makeCanvasDecal('mat_bag_front_label', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(248, 239, 220, 0.92)';
    ctx2d.fillRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = pal.labelAccent;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(36, 36, w - 72, h - 72);

    ctx2d.fillStyle = pal.labelAccent;
    ctx2d.font = 'bold 52px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARTISAN', w * 0.5, 114, w - 104);

    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 64px Georgia, serif';
    ctx2d.fillText('FLOUR', w * 0.5, 182, w - 104);

    ctx2d.strokeStyle = pal.labelAccent;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 208);
    ctx2d.lineTo(w * 0.5, 342);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D49A3A';
    for (let i = 0; i < 4; i++) {
      const gy = 228 + i * 26;
      for (const sgn of [-1, 1]) {
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5 + sgn * 22, gy, 18, 9, sgn * 0.55, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }

    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('STONE GROUND · TYPE 55', w * 0.5, 396, w - 104);
    ctx2d.fillStyle = pal.labelAccent;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('NET WT 25 KG', w * 0.5, 444, w - 104);
  }, { width: 512, height: 512, roughness: 0.78, metalness: 0.0 });

  mountSurfaceDecal('bag_front_label', bagBody, matFrontLabel, [L.bagW * 0.56, L.bodyH * 0.50], {
    face: '+z',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackStamp = makeCanvasDecal('mat_bag_back_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(245, 234, 212, 0.85)';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.labelAccent;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('MILL NO. 03', w * 0.5, h * 0.43, w * 0.64);
    ctx2d.fillStyle = pal.labelAccent;
    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.fillText('FRESH LOT', w * 0.5, h * 0.58, w * 0.64);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('100% WHEAT', w * 0.5, h * 0.72, w * 0.60);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.80, metalness: 0.0 });

  const stampD = Math.min(L.bagW * 0.38, L.bodyH * 0.34);
  mountSurfaceDecal('bag_back_stamp', bagBody, matBackStamp, [stampD, stampD], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (L.isOpenTop) {
    const rCuffOuter = L.rMouthX * 1.18;
    const rCuffInner = L.rMouthX * 0.84;
    const cuffGeo = makeLatheProfile([
      [rCuffInner, L.bodyH - 0.032 * S],
      [rCuffOuter * 0.96, L.bodyH - 0.032 * S],
      [rCuffOuter, L.bodyH - 0.005 * S],
      [rCuffOuter * 0.98, L.bodyH + 0.034 * S],
      [(rCuffOuter + rCuffInner) * 0.5, L.bodyH + 0.048 * S],
      [rCuffInner, L.bodyH + 0.030 * S],
      [rCuffInner, L.bodyH - 0.032 * S]
    ], 22, [1.0, 1.0, L.aspectZ * 1.03]);
    animGroup.add(markNamedPart(makeMesh('bag_rolled_cuff', cuffGeo, matCuff)));
    cuffGeo.dispose();

    const collarTwineGeo = makePerimeterLoop(0.84, 0.006 * S, 0.0085 * S, 'round');
    animGroup.add(makeMesh('bag_collar_twine', collarTwineGeo, matTwine));
    collarTwineGeo.dispose();

    const dimSeal = evalBagScale(0.84);
    const waxSealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.025 * S, 0.011 * S], [0, 0.013 * S]
    ], 14));
    const waxSeal = markNamedPart(makeMesh('bag_wax_seal', waxSealGeo, matWax));
    waxSeal.rotation.x = Math.PI * 0.5;
    waxSeal.position.set(0, L.bodyH * 0.84, dimSeal.rz + 0.004 * S);
    animGroup.add(waxSeal);
    waxSealGeo.dispose();

    const emblemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.012 * S, 0.008 * S], [0, 0.010 * S]
    ], 12));
    const emblem = makeMesh('bag_seal_emblem', emblemGeo, matEmblem, false);
    emblem.rotation.x = Math.PI * 0.5;
    emblem.position.set(0, L.bodyH * 0.84, dimSeal.rz + 0.012 * S);
    animGroup.add(emblem);
    emblemGeo.dispose();

    const moundGeo = makeSmoothBlob(L.rMouthX * 0.88, {
      wSeg: 16, hSeg: 12, amp: 0.09, freq: 3.2, scaleX: 1.0, scaleY: 0.58, scaleZ: L.aspectZ * 1.02, seed: 3
    });
    const flourMound = markNamedPart(makeMesh('bag_flour_mound', moundGeo, matFlour));
    flourMound.position.set(0, L.bodyH + 0.014 * S, 0);
    animGroup.add(flourMound);
    moundGeo.dispose();

    const clodGeo = makeSmoothBlob(0.026 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.5, scaleX: 1.15, scaleY: 0.52, scaleZ: 0.95, seed: 9
    });
    for (const [ci, cx, cy, cz, cs] of [
      [1, -0.042, 0.046, 0.018, 1.0],
      [2, 0.036, 0.042, -0.022, 0.85],
      [3, -0.008, 0.052, -0.028, 0.78]
    ]) {
      const clod = makeMesh(`bag_flour_clod_${ci}`, clodGeo, matFlour);
      clod.position.set(cx * S, L.bodyH + cy * S, cz * S);
      clod.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI, (rand() - 0.5) * 0.2);
      clod.scale.setScalar(cs);
      animGroup.add(clod);
    }
    clodGeo.dispose();

    const dustGeo = makeSmoothBlob(0.022 * S, {
      wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.8, scaleX: 1.25, scaleY: 0.24, scaleZ: 0.85, seed: 17
    });
    for (const [di, dx, dz] of [[1, 0.055, 0.072], [2, -0.068, 0.062]]) {
      const dust = makeMesh(`bag_cuff_dust_${di}`, dustGeo, matFlour);
      dust.position.set(dx * S, L.bodyH + 0.042 * S, dz * S);
      dust.rotation.y = rand() * Math.PI;
      animGroup.add(dust);
    }
    dustGeo.dispose();

    if (L.hasScoopAndTag) {
      const scoopGroup = markNamedPart(new THREE.Group());
      scoopGroup.name = 'bakery_wooden_scoop';
      scoopGroup.position.set(0.024 * S, L.bodyH + 0.042 * S, 0.006 * S);
      scoopGroup.rotation.set(0.18, -0.45, -0.58);
      animGroup.add(scoopGroup);

      const handleGeo = makeLatheProfile([
        [0, 0],
        [0.012 * S, 0.004 * S],
        [0.010 * S, 0.038 * S],
        [0.015 * S, 0.088 * S],
        [0.018 * S, 0.112 * S],
        [0.012 * S, 0.126 * S],
        [0, 0.130 * S]
      ], 12);
      const handle = makeMesh('scoop_handle', handleGeo, matScoopWood);
      handle.position.set(0, 0.016 * S, 0);
      scoopGroup.add(handle);
      handleGeo.dispose();

      const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.0145 * S, 0], [0.0145 * S, 0.016 * S], [0, 0.016 * S]
      ], 12));
      const ferrule = makeMesh('scoop_brass_ferrule', ferruleGeo, matBrass);
      ferrule.position.set(0, 0.006 * S, 0);
      scoopGroup.add(ferrule);
      ferruleGeo.dispose();

      const troughGeo = makeCurvedPatch(0.072 * S, 0.086 * S, 0.009 * S, 18.0 / S, 2.2 / S, { segX: 12, segY: 8, oval: 0.25 });
      const trough = makeMesh('scoop_bowl', troughGeo, matScoopWood);
      trough.position.set(0, -0.032 * S, 0.012 * S);
      scoopGroup.add(trough);
      troughGeo.dispose();

      const capGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0.003 * S], [0.030 * S, 0.012 * S], [0, 0.014 * S]
      ], 12);
      const cap = makeMesh('scoop_back_cap', capGeo, matScoopWood);
      cap.position.set(0, 0.002 * S, -0.002 * S);
      scoopGroup.add(cap);
      capGeo.dispose();

      const scoopHeapGeo = makeSmoothBlob(0.025 * S, {
        wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: 1.05, scaleY: 0.72, scaleZ: 0.90, seed: 23
      });
      const scoopHeap = makeMesh('scoop_flour_heap', scoopHeapGeo, matFlour);
      scoopHeap.position.set(0, -0.024 * S, 0.004 * S);
      scoopGroup.add(scoopHeap);
      scoopHeapGeo.dispose();

      const pinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.034 * S, 0.012 * S, 0.004 * S, 1, 2.6));
      const pin = makeMesh('bag_cuff_brass_clip', pinGeo, matBrass);
      pin.position.set(-L.rMouthX * 0.94, L.bodyH + 0.014 * S, L.rMouthZ * 0.65);
      pin.rotation.y = -0.68;
      animGroup.add(pin);
      pinGeo.dispose();
    }
  } else {
    const neckGeo = makeLatheProfile([
      [0, L.bodyH - 0.025 * S],
      [L.rMouthX * 0.98, L.bodyH - 0.025 * S],
      [L.rMouthX * 0.86, L.bodyH + 0.008 * S],
      [L.rMouthX * 1.42, L.bodyH + 0.072 * S],
      [L.rMouthX * 1.28, L.bodyH + 0.092 * S],
      [L.rMouthX * 0.72, L.bodyH + 0.056 * S],
      [0, L.bodyH + 0.044 * S]
    ], 18, [1.0, 1.0, L.aspectZ * 1.06]);
    animGroup.add(markNamedPart(makeMesh('bag_cinched_neck', neckGeo, matCloth)));
    neckGeo.dispose();

    const pleatGeo = makeSmoothBlob(0.034 * S, {
      wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.8, scaleX: 0.72, scaleY: 1.45, scaleZ: 0.55, seed: 31
    });
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2 + 0.25;
      const rP = L.rMouthX * 1.05;
      const pleat = makeMesh(`bag_top_pleat_${i + 1}`, pleatGeo, i % 2 === 0 ? matCloth : matCuff);
      pleat.position.set(Math.cos(ang) * rP * 0.78, L.bodyH + 0.054 * S, Math.sin(ang) * rP * L.aspectZ * 0.78);
      pleat.rotation.set(Math.sin(ang) * 0.42, -ang, -Math.cos(ang) * 0.42);
      animGroup.add(pleat);
    }
    pleatGeo.dispose();

    for (let k = 0; k < 3; k++) {
      const yCoil = L.bodyH - 0.006 * S + k * 0.011 * S;
      const rCx = L.rMouthX * (0.94 + k * 0.04);
      const rCz = L.rMouthZ * (0.94 + k * 0.04);
      const coilPts = sUnit.map(([ux, uz]) => [ux * rCx, yCoil, uz * rCz]);
      const coilGeo = makeTaperedTube(coilPts, 0.0075 * S, 20, 6, { closed: true, profile: 'round' });
      animGroup.add(makeMesh(`bag_twine_coil_${k + 1}`, coilGeo, matTwine));
      coilGeo.dispose();
    }

    const knotGeo = makeSmoothBlob(0.018 * S, {
      wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: 1.15, scaleY: 0.9, scaleZ: 0.9, seed: 41
    });
    const knot = markNamedPart(makeMesh('bag_twine_knot', knotGeo, matTwine));
    knot.position.set(0, L.bodyH + 0.006 * S, L.rMouthZ * 1.05);
    animGroup.add(knot);
    knotGeo.dispose();

    const waxGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.023 * S, 0.011 * S], [0, 0.013 * S]
    ], 14));
    const wax = markNamedPart(makeMesh('bag_wax_seal', waxGeo, matWax));
    wax.rotation.x = Math.PI * 0.5;
    wax.position.set(0, L.bodyH + 0.005 * S, L.rMouthZ * 1.16);
    animGroup.add(wax);
    waxGeo.dispose();

    const embGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.013 * S, 0], [0.011 * S, 0.008 * S], [0, 0.010 * S]
    ], 12));
    const emb = makeMesh('bag_seal_emblem', embGeo, matEmblem, false);
    emb.rotation.x = Math.PI * 0.5;
    emb.position.set(0, L.bodyH + 0.005 * S, L.rMouthZ * 1.16 + 0.008 * S);
    animGroup.add(emb);
    embGeo.dispose();

    if (L.hasScoopAndTag) {
      const makeTailPts = (sx) => {
        const pts = [];
        for (let k = 0; k <= 5; k++) {
          const t = k / 5;
          const u = 0.98 - t * 0.30;
          const dim = evalBagScale(u);
          pts.push([
            sx * (0.016 * S + t * 0.068 * S),
            u * L.bodyH,
            dim.rz + 0.016 * S + Math.sin(t * Math.PI) * 0.012 * S
          ]);
        }
        return pts;
      };
      for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const tailGeo = makeTaperedTube(makeTailPts(sx), [0.006 * S, 0.0045 * S], 10, 6, { profile: 'round' });
        animGroup.add(makeMesh(`bag_twine_tail_${tag}`, tailGeo, matTwine));
        tailGeo.dispose();
      }

      const uTag = 0.66;
      const dimTag = evalBagScale(uTag);
      const tagPos = [0.088 * S, uTag * L.bodyH, dimTag.rz + 0.020 * S];
      const tagGeo = makeRoundedBox(0.056 * S, 0.082 * S, 0.008 * S, 0.003 * S, 1, 2.8);
      const hangTag = markNamedPart(makeMesh('bag_mill_tag', tagGeo, matCuff));
      hangTag.position.set(tagPos[0], tagPos[1], tagPos[2]);
      hangTag.rotation.set(0.14, 0.34, -0.18);
      animGroup.add(hangTag);
      tagGeo.dispose();

      const grommet = makeMesh('bag_tag_eyelet', new THREE.TorusGeometry(0.008 * S, 0.0028 * S, 6, 12), matBrass);
      grommet.position.set(tagPos[0] - 0.006 * S, tagPos[1] + 0.030 * S, tagPos[2] + 0.004 * S);
      grommet.rotation.set(0.14, 0.34, -0.18);
      animGroup.add(grommet);
    }
  }

  addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('scoop_slot', animGroup, [0, L.bodyH + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_flour_bag_main',
    type: 'box',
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