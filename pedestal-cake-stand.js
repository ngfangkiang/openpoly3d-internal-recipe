// Asset: pedestal_cake_stand | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Vinyl Chibi Bakery Showcase

export const meta = {
  id: 'pedestal_cake_stand',
  name: 'Pedestal Cake Stand',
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
  affordances: ['collectible_pickup', 'culinary_display', 'customizable_colorway'],
  sceneTags: ['bakery', 'cake', 'stand', 'pedestal', 'dessert', 'cloche', 'food', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup anchor at pedestal waist',
    top_stack: 'Center of platter surface for cakes, pastries, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'porcelain_cream',
      options: ['porcelain_cream', 'pastel_berry', 'antique_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    platterRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.17,
      min: 0.13,
      max: 0.21,
      step: 0.01
    },
    hasGlassCloche: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLayeredCake: {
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
      label: 'Porcelain Bakery Hero',
      values: { colorway: 'porcelain_cream', accentColor: '', platterRadius: 0.17, hasGlassCloche: true, hasLayeredCake: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Petite Stand',
      values: { colorway: 'pastel_berry', accentColor: '', platterRadius: 0.13, hasGlassCloche: false, hasLayeredCake: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Brass Patisserie',
      values: { colorway: 'antique_brass', accentColor: '', platterRadius: 0.21, hasGlassCloche: true, hasLayeredCake: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Candlelit Celebration',
      values: { colorway: 'porcelain_cream', accentColor: '#FF9E2C', platterRadius: 0.18, hasGlassCloche: false, hasLayeredCake: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Empty Cloche Showcase',
      values: { colorway: 'antique_brass', accentColor: '#FF3B6B', platterRadius: 0.19, hasGlassCloche: true, hasLayeredCake: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'strawberry_shortcake_slice',
    'brass_cake_server_set',
    'ceramic_teapot_warmer',
    'macaron_tier_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['porcelain_cream', 'pastel_berry', 'antique_brass'], 'porcelain_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const platterRadius = clamp(options.platterRadius, 0.13, 0.21, 0.17);
  const hasGlassCloche = options.hasGlassCloche !== undefined ? Boolean(options.hasGlassCloche) : true;
  const hasLayeredCake = options.hasLayeredCake !== undefined ? Boolean(options.hasLayeredCake) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, platterRadius, hasGlassCloche, hasLayeredCake, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    porcelain_cream: { stand: '#FFF6E5', trim: '#D4A24C', pad: '#7A5438', sponge: '#E2B378', frosting: '#FFF8F0', berry: '#D9384A', candle: '#58A6FF', flame: '#FF9E2C' },
    pastel_berry:    { stand: '#F7D6E0', trim: '#E6B84C', pad: '#6E4726', sponge: '#DCA76E', frosting: '#FFEBF2', berry: '#C93B4B', candle: '#A371F7', flame: '#FF9E2C' },
    antique_brass:   { stand: '#C89B4B', trim: '#E8C56E', pad: '#5A3A22', sponge: '#C99052', frosting: '#FFF4E0', berry: '#B82E42', candle: '#3B8C5A', flame: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.porcelain_cream;
  const berryHex = resolveHex(accentColor, pal.berry);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const rPlatter = platterRadius * S;
  const rPlatterInner = rPlatter - 0.015 * S;
  const rFoot = rPlatter * 0.58;
  const rStem = 0.024 * S;
  const footH = 0.036 * S;
  const stemH = 0.098 * S;
  const platterThick = 0.022 * S;
  const platterBotY = footH + stemH;
  const platterTopY = platterBotY + platterThick;
  const rimLiftH = 0.014 * S;
  const rCake = rPlatterInner * 0.70;
  const cakeH = 0.092 * S;
  const candleH = 0.046 * S;
  const rCloche = rPlatterInner * 0.90;
  const clocheH = 0.215 * S;
  const rBead = 0.0085 * S;

  const L = strictLayout({
    S, rPlatter, rPlatterInner, rFoot, rStem, footH, stemH,
    platterThick, platterBotY, platterTopY, rimLiftH,
    rCake, cakeH, candleH, rCloche, clocheH, rBead
  });

  const isMetalStand = colorway === 'antique_brass';
  const matStand = makeMat('mat_stand_body', 'primary_surface', {
    color: pal.stand,
    roughness: isMetalStand ? 0.30 : 0.38,
    metalness: isMetalStand ? 0.54 : 0.04,
    hdrMetalness: isMetalStand ? 0.88 : 0.04,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_stand_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matPad = makeMat('mat_stand_pad', 'wood_natural', {
    color: pal.pad, roughness: 0.86, metalness: 0.0, microKind: 'cork'
  });
  const matSponge = makeMat('mat_cake_sponge', 'organic_skin', {
    color: pal.sponge, roughness: 0.78, metalness: 0.0, aoMode: 'warm'
  });
  const matFrosting = makeMat('mat_cake_frosting', 'secondary_trim', {
    color: pal.frosting, roughness: 0.42, metalness: 0.02, aoMode: 'warm'
  });
  const matBerry = makeMat('mat_cake_berry', 'cloth_accent', {
    color: berryHex, roughness: 0.14, metalness: 0.06
  });
  const matLeaf = makeMat('mat_cake_leaf', 'cloth_accent', {
    color: '#3B8C5A', roughness: 0.52, metalness: 0.02
  });
  const matCandle = makeMat('mat_cake_candle', 'secondary_trim', {
    color: pal.candle, roughness: 0.48, metalness: 0.02
  });
  const matFlame = makeMat('mat_cake_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.24,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_cloche_glass', 'glass_clear', {
    color: '#E4F6FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.porcelain_cream;
    const metalStand = applied.colorway === 'antique_brass';
    const bHex = rHex(applied.accentColor, p.berry);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_stand_body) {
      matByName.mat_stand_body.color.set(p.stand);
      setBasePbr(matByName.mat_stand_body, {
        roughness: metalStand ? 0.30 : 0.38,
        metalness: metalStand ? 0.54 : 0.04,
        hdrMetalness: metalStand ? 0.88 : 0.04
      });
    }
    if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
    if (matByName.mat_stand_pad) matByName.mat_stand_pad.color.set(p.pad);
    if (matByName.mat_cake_sponge) matByName.mat_cake_sponge.color.set(p.sponge);
    if (matByName.mat_cake_frosting) matByName.mat_cake_frosting.color.set(p.frosting);
    if (matByName.mat_cake_berry) matByName.mat_cake_berry.color.set(bHex);
    if (matByName.mat_cake_candle) matByName.mat_cake_candle.color.set(p.candle);
    if (matByName.mat_cake_flame) {
      matByName.mat_cake_flame.color.set(fHex);
      setDayEmissive(matByName.mat_cake_flame, fHex, 0.24);
      setNightEmissive(matByName.mat_cake_flame, fHex, 1.65);
    }
  });

  const segMain = lodSeg(20, 12);
  const segTrim = lodSeg(16, 10);

  const padGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.90, 0], [L.rFoot * 0.92, 0.007 * S], [0, 0.007 * S]
  ], segTrim);
  animGroup.add(markNamedPart(makeMesh('stand_foot_pad', padGeo, matPad)));
  padGeo.dispose();

  const pedestalGeo = makeLatheProfile([
    [0, 0.005 * S],
    [L.rFoot, 0.006 * S],
    [L.rFoot * 0.98, 0.018 * S],
    [L.rFoot * 0.78, L.footH * 0.82],
    [L.rStem * 1.48, L.footH + 0.008 * S],
    [L.rStem * 0.86, L.footH + L.stemH * 0.22],
    [L.rStem * 1.56, L.footH + L.stemH * 0.48],
    [L.rStem * 0.92, L.footH + L.stemH * 0.76],
    [L.rStem * 1.65, L.platterBotY - 0.006 * S],
    [L.rPlatter * 0.56, L.platterBotY + 0.004 * S],
    [0, L.platterBotY + 0.006 * S]
  ], segMain);
  animGroup.add(markNamedPart(makeMesh('stand_pedestal_column', pedestalGeo, matStand)));
  pedestalGeo.dispose();

  const platterGeo = makeLatheProfile([
    [0, L.platterBotY],
    [L.rPlatterInner * 0.84, L.platterBotY],
    [L.rPlatter, L.platterBotY + L.platterThick * 0.48],
    [L.rPlatterInner, L.platterTopY],
    [0, L.platterTopY]
  ], segMain);
  const platterMesh = markNamedPart(makeMesh('stand_platter_plate', platterGeo, matStand));
  animGroup.add(platterMesh);
  platterGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rPlatterInner - 0.002 * S, L.platterTopY - 0.004 * S],
    [L.rPlatter + 0.004 * S, L.platterBotY + L.platterThick * 0.52],
    [L.rPlatter + 0.005 * S, L.platterTopY + L.rimLiftH * 0.80],
    [L.rPlatterInner + 0.005 * S, L.platterTopY + L.rimLiftH],
    [L.rPlatterInner - 0.002 * S, L.platterTopY + L.rimLiftH * 0.30]
  ], segMain));
  animGroup.add(markNamedPart(makeMesh('stand_platter_rim_band', rimGeo, matTrim)));
  rimGeo.dispose();

  const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rFoot * 0.72, L.footH * 0.62],
    [L.rFoot * 0.84, L.footH * 0.74],
    [L.rFoot * 0.82, L.footH * 0.90],
    [L.rFoot * 0.68, L.footH * 0.94]
  ], segTrim));
  animGroup.add(makeMesh('stand_foot_trim_ring', footRingGeo, matTrim));
  footRingGeo.dispose();

  const collarBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rStem * 0.88, L.footH + L.stemH * 0.16],
    [L.rStem * 1.38, L.footH + L.stemH * 0.21],
    [L.rStem * 1.38, L.footH + L.stemH * 0.27],
    [L.rStem * 0.88, L.footH + L.stemH * 0.31]
  ], segTrim));
  animGroup.add(makeMesh('stand_stem_collar_bot', collarBotGeo, matTrim));
  collarBotGeo.dispose();

  const collarTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rStem * 0.94, L.footH + L.stemH * 0.72],
    [L.rStem * 1.44, L.footH + L.stemH * 0.77],
    [L.rStem * 1.44, L.footH + L.stemH * 0.83],
    [L.rStem * 0.94, L.footH + L.stemH * 0.87]
  ], segTrim));
  animGroup.add(makeMesh('stand_stem_collar_top', collarTopGeo, matTrim));
  collarTopGeo.dispose();

  const beadGeo = new THREE.SphereGeometry(L.rBead, 8, 6);
  const beadCount = 12;
  const rBeadRing = L.rPlatter - 0.008 * S;
  for (let i = 0; i < beadCount; i++) {
    const a = (i / beadCount) * Math.PI * 2;
    const bead = makeMesh(`stand_scallop_bead_${i + 1}`, beadGeo, matTrim);
    bead.position.set(Math.cos(a) * rBeadRing, L.platterBotY + L.platterThick * 0.26, Math.sin(a) * rBeadRing);
    animGroup.add(bead);
  }
  beadGeo.dispose();

  const medallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0.012 * S], [0.018 * S, 0.012 * S], [0.014 * S, -0.010 * S], [0, -0.016 * S], [-0.014 * S, -0.010 * S]],
    0.009 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const frontMedallion = markNamedPart(makeMesh('stand_front_medallion', medallionGeo, matTrim));
  frontMedallion.position.set(0, L.footH * 0.56, L.rFoot * 0.86);
  frontMedallion.rotation.x = -0.32;
  animGroup.add(frontMedallion);
  medallionGeo.dispose();

  const hallmarkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  const rearHallmark = makeMesh('stand_rear_hallmark', hallmarkGeo, matTrim);
  rearHallmark.position.set(0, L.footH * 0.54, -L.rFoot * 0.86);
  rearHallmark.rotation.x = 0.30;
  animGroup.add(rearHallmark);
  hallmarkGeo.dispose();

  const matDoilyDecal = makeCanvasDecal('mat_platter_doily_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.45;
    ctx2d.fillStyle = '#FFFDF8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6D5B8';
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * rOuter * 0.80, cy + Math.sin(a) * rOuter * 0.80, 7, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.52, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.72, metalness: 0.05 });

  const doilyDia = L.rPlatterInner * 1.72;
  mountSurfaceDecal('stand_platter_doily', platterMesh, matDoilyDecal, [doilyDia, doilyDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasLayeredCake) {
    const cakeBaseY = L.platterTopY + 0.003 * S;
    const cakeTopY = cakeBaseY + L.cakeH;

    const spongeGeo = makeLatheProfile([
      [0, cakeBaseY],
      [L.rCake * 0.96, cakeBaseY],
      [L.rCake, cakeBaseY + 0.012 * S],
      [L.rCake, cakeTopY - 0.016 * S],
      [L.rCake * 0.94, cakeTopY - 0.004 * S],
      [0, cakeTopY - 0.004 * S]
    ], segMain);
    animGroup.add(markNamedPart(makeMesh('cake_sponge_base', spongeGeo, matSponge)));
    spongeGeo.dispose();

    const midCreamGeo = makeLatheProfile([
      [L.rCake * 0.96, cakeBaseY + L.cakeH * 0.44],
      [L.rCake + 0.005 * S, cakeBaseY + L.cakeH * 0.48],
      [L.rCake + 0.005 * S, cakeBaseY + L.cakeH * 0.54],
      [L.rCake * 0.96, cakeBaseY + L.cakeH * 0.58]
    ], segMain);
    animGroup.add(makeMesh('cake_filling_band', midCreamGeo, matFrosting));
    midCreamGeo.dispose();

    const rFrost = L.rCake + 0.006 * S;
    const frostGeo = makeLatheProfile([
      [L.rCake * 0.96, cakeTopY - 0.022 * S],
      [rFrost, cakeTopY - 0.018 * S],
      [rFrost, cakeTopY - 0.003 * S],
      [rFrost * 0.90, cakeTopY + 0.008 * S],
      [0, cakeTopY + 0.010 * S]
    ], segMain);
    animGroup.add(markNamedPart(makeMesh('cake_frosting_cap', frostGeo, matFrosting)));
    frostGeo.dispose();

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.18;
      const dripLen = (0.022 + rand() * 0.030) * S;
      const rDrip = rFrost - 0.001 * S;
      const cx = Math.cos(a) * rDrip;
      const cz = Math.sin(a) * rDrip;
      const dripGeo = makeTaperedTube(
        [[cx, cakeTopY - 0.008 * S, cz], [cx, cakeTopY - 0.008 * S - dripLen * 0.55, cz], [cx, cakeTopY - 0.008 * S - dripLen, cz]],
        [0.0085 * S, 0.0065 * S, 0.0075 * S],
        6, 6
      );
      animGroup.add(makeMesh(`cake_frosting_drip_${i + 1}`, dripGeo, matFrosting));
      dripGeo.dispose();
    }

    const swirlGeo = makeSmoothBlob(0.017 * S, {
      wSeg: 10, hSeg: 7, amp: 0.10, freq: 3.4, scaleX: 1.0, scaleY: 0.78, scaleZ: 1.0, seed: 11
    });
    const berryGeo = makeLatheProfile([
      [0, 0], [0.009 * S, 0.003 * S], [0.0115 * S, 0.010 * S],
      [0.0085 * S, 0.020 * S], [0.003 * S, 0.025 * S], [0, 0.026 * S]
    ], 10);
    const leafGeo = makeRoundedBox(0.012 * S, 0.003 * S, 0.007 * S, 0.0012 * S, 1, 2.4);

    const rRing = L.rCake * 0.64;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const px = Math.cos(a) * rRing;
      const pz = Math.sin(a) * rRing;
      const swirl = makeMesh(`cake_cream_swirl_${i + 1}`, swirlGeo, matFrosting);
      swirl.position.set(px, cakeTopY + 0.014 * S, pz);
      swirl.rotation.set((rand() - 0.5) * 0.10, a, (rand() - 0.5) * 0.10);
      animGroup.add(swirl);

      const berry = makeMesh(`cake_berry_${i + 1}`, berryGeo, matBerry);
      berry.position.set(px, cakeTopY + 0.020 * S, pz);
      berry.rotation.set((rand() - 0.5) * 0.18, a, (rand() - 0.5) * 0.18);
      animGroup.add(berry);

      const leaf = makeMesh(`cake_berry_leaf_${i + 1}`, leafGeo, matLeaf);
      leaf.position.set(px + Math.cos(a + 0.4) * 0.008 * S, cakeTopY + 0.023 * S, pz + Math.sin(a + 0.4) * 0.008 * S);
      leaf.rotation.set(0.25, -a + 0.4, 0.15);
      animGroup.add(leaf);
    }
    swirlGeo.dispose();
    berryGeo.dispose();
    leafGeo.dispose();

    const candleBaseY = cakeTopY + 0.006 * S;
    const candleGeo = makeLatheProfile([
      [0, candleBaseY], [0.0075 * S, candleBaseY],
      [0.0072 * S, candleBaseY + L.candleH], [0, candleBaseY + L.candleH]
    ], 10);
    animGroup.add(markNamedPart(makeMesh('cake_center_candle', candleGeo, matCandle)));
    candleGeo.dispose();

    const flameBaseY = candleBaseY + L.candleH - 0.002 * S;
    const flameGeo = makeLatheProfile([
      [0, flameBaseY], [0.0068 * S, flameBaseY + 0.008 * S],
      [0.0052 * S, flameBaseY + 0.017 * S], [0, flameBaseY + 0.026 * S]
    ], 10);
    animGroup.add(markNamedPart(makeMesh('cake_candle_flame', flameGeo, matFlame, false)));
    flameGeo.dispose();
  }

  if (hasGlassCloche) {
    const gasketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rCloche - 0.006 * S, L.platterTopY - 0.002 * S],
      [L.rCloche + 0.006 * S, L.platterTopY - 0.002 * S],
      [L.rCloche + 0.006 * S, L.platterTopY + 0.011 * S],
      [L.rCloche - 0.005 * S, L.platterTopY + 0.011 * S]
    ], segMain));
    animGroup.add(markNamedPart(makeMesh('cloche_rim_gasket', gasketGeo, matTrim)));
    gasketGeo.dispose();

    const domePts = [];
    const domeBaseY = L.platterTopY + 0.006 * S;
    const cylH = L.clocheH * 0.44;
    const arcH = L.clocheH - cylH;
    domePts.push([L.rCloche, domeBaseY]);
    domePts.push([L.rCloche, domeBaseY + cylH]);
    for (let k = 1; k <= 8; k++) {
      const t = (k / 8) * (Math.PI * 0.5);
      domePts.push([Math.cos(t) * L.rCloche, domeBaseY + cylH + Math.sin(t) * arcH]);
    }
    const domeGeo = makeLatheProfile(domePts, segMain);
    animGroup.add(markNamedPart(makeMesh('cloche_glass_dome', domeGeo, matGlass, false)));
    domeGeo.dispose();

    const apexY = domeBaseY + L.clocheH;
    const finCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, apexY - 0.004 * S], [0.022 * S, apexY - 0.004 * S],
      [0.018 * S, apexY + 0.006 * S], [0.010 * S, apexY + 0.010 * S], [0, apexY + 0.010 * S]
    ], segTrim));
    animGroup.add(makeMesh('cloche_finial_collar', finCollarGeo, matTrim));
    finCollarGeo.dispose();

    const finKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, apexY + 0.008 * S], [0.009 * S, apexY + 0.014 * S],
      [0.019 * S, apexY + 0.026 * S], [0.016 * S, apexY + 0.038 * S],
      [0.006 * S, apexY + 0.044 * S], [0, apexY + 0.045 * S]
    ], segTrim));
    animGroup.add(markNamedPart(makeMesh('cloche_finial_knob', finKnobGeo, matTrim)));
    finKnobGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.footH + L.stemH * 0.55, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.platterTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_cake_stand_main',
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