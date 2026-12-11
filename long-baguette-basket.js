// Asset: long_baguette_basket | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Style: vinyl_chibi
// Long woven willow boulangerie basket with scored golden baguettes, linen drape & brass tag.

export const meta = {
  id: 'long_baguette_basket',
  name: 'Long Baguette Basket',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_food', 'bakery_prop', 'customizable_colorway'],
  sceneTags: ['baguette', 'bread', 'basket', 'bakery', 'food', 'pickup', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for carrying or spawning the baguette basket pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'paris_boulangerie',
      options: ['paris_boulangerie', 'rustic_rye', 'brioche_patisserie']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basketLength: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.05
    },
    loafCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasLinenAndTag: {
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
      label: 'Paris Boulangerie Basket',
      values: { colorway: 'paris_boulangerie', accentColor: '', basketLength: 0.62, loafCount: 4, hasLinenAndTag: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Rustic Twin-Loaf',
      values: { colorway: 'rustic_rye', accentColor: '', basketLength: 0.48, loafCount: 2, hasLinenAndTag: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Patisserie Harvest',
      values: { colorway: 'brioche_patisserie', accentColor: '', basketLength: 0.78, loafCount: 6, hasLinenAndTag: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm Evening Bakery Display',
      values: { colorway: 'paris_boulangerie', accentColor: '#FF9E2C', basketLength: 0.66, loafCount: 5, hasLinenAndTag: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Sourdough Trio',
      values: { colorway: 'rustic_rye', accentColor: '#C93B4B', basketLength: 0.56, loafCount: 3, hasLinenAndTag: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'artisan_croissant_tray',
    'wooden_bread_cutting_board',
    'copper_espresso_kettle',
    'country_jam_jar_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['paris_boulangerie', 'rustic_rye', 'brioche_patisserie'], 'paris_boulangerie');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketLength = clamp(options.basketLength, 0.48, 0.78, 0.62);
  const loafCount = clampInt(options.loafCount, 2, 6, 4);
  const hasLinenAndTag = options.hasLinenAndTag !== undefined ? Boolean(options.hasLinenAndTag) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, basketLength, loafCount, hasLinenAndTag, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    paris_boulangerie: {
      wicker: '#B5834C',
      rattan: '#7E542B',
      leather: '#5A3A22',
      linen: '#FFF6E5',
      stripe: '#C93B4B',
      crust: '#C97B30',
      crumb: '#F6DFAA',
      glaze: '#E59A3C',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    rustic_rye: {
      wicker: '#8F643A',
      rattan: '#5F3F22',
      leather: '#432A18',
      linen: '#EFE4CE',
      stripe: '#3B6E4C',
      crust: '#9E5828',
      crumb: '#E8CFA0',
      glaze: '#C47732',
      brass: '#B8914A',
      glow: '#FFB347'
    },
    brioche_patisserie: {
      wicker: '#C99B62',
      rattan: '#936839',
      leather: '#6E4627',
      linen: '#FFF9F0',
      stripe: '#2F6FD6',
      crust: '#D98E34',
      crumb: '#FBE8B8',
      glaze: '#F2B249',
      brass: '#E2B452',
      glow: '#FFBE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.paris_boulangerie;
  const stripeHex = resolveHex(accentColor, pal.stripe);
  const glowHex = resolveHex(accentColor, pal.glow);

  const basketW = basketLength * S;
  const basketD = 0.28 * S;
  const basketH = 0.145 * S;
  const footH = 0.020 * S;
  const wallT = 0.022 * S;
  const innerW = basketW - wallT * 2;
  const innerD = basketD - wallT * 2;
  const floorY = footH + basketH * 0.26;
  const rimY = footH + basketH;
  const rRim = 0.014 * S;
  const rHandle = 0.011 * S;
  const rLoaf = 0.034 * S;
  const rStud = 0.007 * S;

  const L = strictLayout({
    S, basketW, basketD, basketH, footH, wallT, innerW, innerD,
    floorY, rimY, rRim, rHandle, rLoaf, rStud, loafCount, hasLinenAndTag
  });

  const matWicker = makeMat('mat_basket_wicker', 'wood_natural', {
    color: pal.wicker, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket',
    weathering: roleProfile.weatheringPreset
  });
  const matRattan = makeMat('mat_basket_rattan', 'wood_natural', {
    color: pal.rattan, roughness: 0.72, metalness: 0.03, microKind: 'wood'
  });
  const matLeather = makeMat('mat_basket_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matLinen = makeMat('mat_basket_linen', 'cloth_accent', {
    color: pal.linen, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matStripe = makeMat('mat_basket_stripe', 'cloth_accent', {
    color: stripeHex, roughness: 0.84, metalness: 0.0, microKind: 'cloth'
  });
  const matCrust = makeMat('mat_baguette_crust', 'organic_skin', {
    color: pal.crust, roughness: 0.70, metalness: 0.02, aoMode: 'warm', microKind: 'cork'
  });
  const matCrumb = makeMat('mat_baguette_crumb', 'organic_skin', {
    color: pal.crumb, roughness: 0.88, metalness: 0.0, aoMode: 'warm'
  });
  const matGlaze = makeMat('mat_baguette_glaze', 'primary_surface', {
    color: pal.glaze, roughness: 0.16, metalness: 0.06, aoMode: 'warm'
  });
  const matBrass = makeMat('mat_basket_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSealGlow = makeMat('mat_basket_seal_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.paris_boulangerie;
    const sHex = rHex(applied.accentColor, p.stripe);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_basket_wicker) matByName.mat_basket_wicker.color.set(p.wicker);
    if (matByName.mat_basket_rattan) matByName.mat_basket_rattan.color.set(p.rattan);
    if (matByName.mat_basket_leather) matByName.mat_basket_leather.color.set(p.leather);
    if (matByName.mat_basket_linen) matByName.mat_basket_linen.color.set(p.linen);
    if (matByName.mat_basket_stripe) matByName.mat_basket_stripe.color.set(sHex);
    if (matByName.mat_baguette_crust) matByName.mat_baguette_crust.color.set(p.crust);
    if (matByName.mat_baguette_crumb) matByName.mat_baguette_crumb.color.set(p.crumb);
    if (matByName.mat_baguette_glaze) matByName.mat_baguette_glaze.color.set(p.glaze);
    if (matByName.mat_basket_brass) matByName.mat_basket_brass.color.set(p.brass);
    if (matByName.mat_basket_seal_glow) {
      matByName.mat_basket_seal_glow.color.set(gHex);
      setDayEmissive(matByName.mat_basket_seal_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_basket_seal_glow, gHex, 1.25);
    }
  });

  // Helper to trace a rounded oblong perimeter loop around the basket at height y
  const makeOblongLoop = (halfW, halfD, yVal, cornerR, segPerCorner = 6) => {
    const pts = [];
    const cx = Math.max(0.01 * S, halfW - cornerR);
    const cz = Math.max(0.01 * S, halfD - cornerR);
    const corners = [
      [cx, cz, 0, Math.PI * 0.5],
      [-cx, cz, Math.PI * 0.5, Math.PI],
      [-cx, -cz, Math.PI, Math.PI * 1.5],
      [cx, -cz, Math.PI * 1.5, Math.PI * 2]
    ];
    for (const [ox, oz, a0, a1] of corners) {
      for (let i = 0; i <= segPerCorner; i++) {
        const a = a0 + (a1 - a0) * (i / segPerCorner);
        pts.push([ox + Math.cos(a) * cornerR, yVal, oz + Math.sin(a) * cornerR]);
      }
    }
    return pts;
  };

  // 1. Primary Woven Basket Shell & Grounded Base
  const footGeo = makeRoundedBox(L.basketW - 0.024 * S, L.footH, L.basketD - 0.024 * S, 0.010 * S, 2, 2.35);
  const footMesh = markNamedPart(makeMesh('basket_foot_base', footGeo, matRattan));
  footMesh.position.set(0, L.footH * 0.5, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  const bodyGeo = makeRecessedPanel(L.basketW, L.basketH, L.basketD, L.wallT, L.basketH * 0.74, 0.020 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('basket_body', bodyGeo, matWicker));
  bodyMesh.position.set(0, L.footH + L.basketH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Braided top rim + 2 horizontal woven wicker bands
  const rimPts = makeOblongLoop(L.basketW * 0.5 + 0.002 * S, L.basketD * 0.5 + 0.002 * S, L.rimY, 0.044 * S, 5);
  const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, L.rRim, 44, 8, { closed: true, profile: 'round' }));
  animGroup.add(markNamedPart(makeMesh('basket_rim_braid', rimGeo, matRattan)));
  rimGeo.dispose();

  for (const [hIdx, frac] of [[1, 0.34], [2, 0.68]]) {
    const bandY = L.footH + L.basketH * frac;
    const bandPts = makeOblongLoop(L.basketW * 0.5 + 0.006 * S, L.basketD * 0.5 + 0.006 * S, bandY, 0.046 * S, 5);
    const bandGeo = makeTaperedTube(bandPts, 0.0075 * S, 40, 6, { closed: true, profile: 'd_trim' });
    animGroup.add(makeMesh(`basket_woven_hoop_${hIdx}`, bandGeo, matRattan));
    bandGeo.dispose();
  }

  // Vertical woven structural ribs on front & back walls (details both front_34 and back_34)
  const stayGeo = makeRoundedBox(0.016 * S, L.basketH - 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.3);
  const stayOffsets = [-L.basketW * 0.34, -L.basketW * 0.12, L.basketW * 0.12, L.basketW * 0.34];
  let stayIdx = 1;
  for (const sz of [-1, 1]) {
    for (const sx of stayOffsets) {
      const stay = makeMesh(`basket_vertical_stay_${stayIdx++}`, stayGeo, matRattan);
      stay.position.set(sx, L.footH + L.basketH * 0.5, sz * (L.basketD * 0.5 + 0.004 * S));
      animGroup.add(stay);
    }
  }
  stayGeo.dispose();

  // Twin arched woven side handles + leather grips + chunky brass rivets
  const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
  const wrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, 0.068 * S, 0.009 * S, 1, 2.4));
  let rivetIdx = 1;
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const xBase = sx * (L.basketW * 0.5 - 0.012 * S);
    const xOut = sx * (L.basketW * 0.5 + 0.044 * S);
    const handlePts = [
      [xBase, L.rimY - 0.032 * S, -0.056 * S],
      [xOut, L.rimY + 0.008 * S, -0.042 * S],
      [xOut + sx * 0.006 * S, L.rimY + 0.028 * S, 0],
      [xOut, L.rimY + 0.008 * S, 0.042 * S],
      [xBase, L.rimY - 0.032 * S, 0.056 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, L.rHandle, 16, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh(`basket_handle_${sideTag}`, handleGeo, matRattan)));
    handleGeo.dispose();

    const wrap = makeMesh(`basket_handle_wrap_${sideTag}`, wrapGeo, matLeather);
    wrap.position.set(xOut + sx * 0.005 * S, L.rimY + 0.024 * S, 0);
    animGroup.add(wrap);

    for (const sz of [-1, 1]) {
      const riv = makeMesh(`basket_handle_rivet_${rivetIdx++}`, studGeo, matBrass);
      riv.position.set(sx * (L.basketW * 0.5 + 0.004 * S), L.rimY - 0.030 * S, sz * 0.056 * S);
      animGroup.add(riv);
    }
  }
  wrapGeo.dispose();

  // 2. Optional Draped Linen Bakery Liner, Front Boulangerie Plaque & Wheat Garnish
  if (L.hasLinenAndTag) {
    const linerGeo = makeRoundedBox(L.innerW - 0.010 * S, 0.014 * S, L.innerD - 0.010 * S, 0.006 * S, 1, 2.3);
    const liner = markNamedPart(makeMesh('basket_linen_liner', linerGeo, matLinen));
    liner.position.set(0, L.floorY + 0.005 * S, 0);
    animGroup.add(liner);
    linerGeo.dispose();

    // Folded linen cloth flaps draping over front (+Z) and back (-Z) rims
    const flapW = L.basketW * 0.36;
    const flapH = 0.082 * S;
    const flapGeo = makeSubdividedSheet(flapW, flapH, 0.007 * S, {
      segX: 10, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.90,
      curveZ: 0.012 * S, pleatAmp: 0.0045 * S, pleatCount: 4, centered: false
    });
    const stripeGeo = makeRoundedBox(flapW * 0.88, 0.012 * S, 0.009 * S, 0.003 * S, 1, 2.3);

    for (const [fTag, sz, xOff] of [['front', 1, -L.basketW * 0.14], ['back', -1, L.basketW * 0.10]]) {
      const flap = markNamedPart(makeMesh(`basket_linen_flap_${fTag}`, flapGeo, matLinen));
      flap.position.set(xOff, L.rimY + 0.008 * S, sz * (L.basketD * 0.5 + 0.016 * S));
      if (sz < 0) flap.rotation.y = Math.PI;
      animGroup.add(flap);

      const stripe = makeMesh(`basket_linen_stripe_${fTag}`, stripeGeo, matStripe);
      stripe.position.set(xOff, L.rimY - flapH * 0.62, sz * (L.basketD * 0.5 + 0.022 * S));
      animGroup.add(stripe);
    }
    flapGeo.dispose();
    stripeGeo.dispose();

    // Front wooden/brass bakery plaque + crisp decal + subtle night-mode seal gem
    const plaqueW = 0.145 * S;
    const plaqueH = 0.068 * S;
    const plaqueD = 0.014 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.006 * S, 1, 2.5));
    const plaqueMesh = markNamedPart(makeMesh('basket_front_plaque', plaqueGeo, matLeather));
    plaqueMesh.position.set(L.basketW * 0.17, L.footH + L.basketH * 0.52, L.basketD * 0.5 + 0.012 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_bakery_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B1F16';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BOULANGERIE', w * 0.5, h * 0.38, w - 32);
      ctx2d.fillStyle = '#F2B83B';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('FRESH BAGUETTE', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });

    mountSurfaceDecal('basket_plaque_decal', plaqueMesh, matTagDecal, [plaqueW * 0.88, plaqueH * 0.84], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    for (const sx of [-1, 1]) {
      const pStud = makeMesh(`basket_plaque_stud_${sx > 0 ? 'l' : 'r'}`, studGeo, matBrass);
      pStud.position.set(
        L.basketW * 0.17 + sx * (plaqueW * 0.42),
        L.footH + L.basketH * 0.52 + plaqueH * 0.34,
        L.basketD * 0.5 + 0.020 * S
      );
      animGroup.add(pStud);
    }

    // Localized night-mode brass emblem gem on plaque top center (<= 10% emissive rule)
    const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    const sealMesh = makeMesh('basket_plaque_seal', sealGeo, matSealGlow, false);
    sealMesh.position.set(L.basketW * 0.17, L.footH + L.basketH * 0.52 + plaqueH * 0.52, L.basketD * 0.5 + 0.018 * S);
    animGroup.add(sealMesh);
    sealGeo.dispose();

    // Artisan wheat stalk garnish tucked at right-front rim
    const stemPts = [
      [L.basketW * 0.34, L.floorY + 0.02 * S, L.innerD * 0.28],
      [L.basketW * 0.40, L.rimY + 0.01 * S, L.innerD * 0.40],
      [L.basketW * 0.46, L.rimY + 0.055 * S, L.innerD * 0.48]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.004 * S, 0.003 * S, 0.002 * S], 10, 6, { profile: 'round' });
    animGroup.add(makeMesh('basket_wheat_stem', stemGeo, matBrass));
    stemGeo.dispose();

    const earGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.06, freq: 3.0, scaleX: 1.5, scaleY: 0.7, scaleZ: 0.7, seed: 11 });
    for (const [wi, wx, wy, wz] of [
      [1, 0.43, 0.036, 0.44],
      [2, 0.455, 0.052, 0.47],
      [3, 0.478, 0.066, 0.50]
    ]) {
      const ear = makeMesh(`basket_wheat_ear_${wi}`, earGeo, matGlaze);
      ear.position.set(L.basketW * wx, L.rimY + wy * S, L.innerD * wz);
      ear.rotation.set(0.2, -0.4, 0.65);
      animGroup.add(ear);
    }
    earGeo.dispose();
  }
  studGeo.dispose();

  // 3. Hero Crusty Scored Baguettes (Analytical Pyramid Packing, Zero Wall Clipping)
  const buildLoafGeo = (len) => {
    const half = len * 0.5;
    const r = L.rLoaf;
    return makeLatheProfile([
      [0, -half],
      [r * 0.36, -half + 0.018 * S],
      [r * 0.82, -half + 0.065 * S],
      [r * 1.00, -half * 0.42],
      [r * 1.03, 0],
      [r * 1.00, half * 0.42],
      [r * 0.82, half - 0.065 * S],
      [r * 0.36, half - 0.018 * S],
      [0, half]
    ], 14, [1.02, 1.0, 0.86]);
  };

  const baseLoafLen = L.basketW * 0.90;
  const loafGeo = buildLoafGeo(baseLoafLen);
  const scoreGeo = makeRoundedBox(0.056 * S, 0.012 * S, 0.019 * S, 0.005 * S, 1, 2.3);
  const glazeGeo = makeRoundedBox(0.034 * S, 0.006 * S, 0.011 * S, 0.003 * S, 1, 2.3);

  const yRow0 = L.floorY + (L.hasLinenAndTag ? 0.014 * S : 0.004 * S) + L.rLoaf * 0.88;
  const yRow1 = yRow0 + L.rLoaf * 1.48;
  const yRow2 = yRow1 + L.rLoaf * 1.42;

  const LAYOUTS = {
    2: [
      { x: -0.012, y: yRow0, z: -0.044 * S, yaw: 0.03, pitch: 0.01, lenScale: 0.96 },
      { x: 0.018, y: yRow0, z: 0.044 * S, yaw: -0.04, pitch: -0.01, lenScale: 1.02 }
    ],
    3: [
      { x: -0.014, y: yRow0, z: -0.046 * S, yaw: 0.03, pitch: 0.01, lenScale: 0.96 },
      { x: 0.010, y: yRow0, z: 0.046 * S, yaw: -0.02, pitch: -0.01, lenScale: 0.98 },
      { x: 0.026, y: yRow1, z: 0.002 * S, yaw: 0.05, pitch: -0.04, lenScale: 1.04 }
    ],
    4: [
      { x: -0.016, y: yRow0, z: -0.048 * S, yaw: 0.02, pitch: 0.01, lenScale: 0.96 },
      { x: 0.012, y: yRow0, z: 0.048 * S, yaw: -0.03, pitch: -0.01, lenScale: 0.98 },
      { x: -0.022, y: yRow1, z: -0.038 * S, yaw: -0.05, pitch: 0.03, lenScale: 1.02 },
      { x: 0.030, y: yRow1, z: 0.038 * S, yaw: 0.06, pitch: -0.04, lenScale: 1.05 }
    ],
    5: [
      { x: -0.014, y: yRow0, z: -0.074 * S, yaw: 0.02, pitch: 0.0, lenScale: 0.94 },
      { x: 0.008, y: yRow0, z: 0.0, yaw: -0.02, pitch: 0.0, lenScale: 0.98 },
      { x: -0.010, y: yRow0, z: 0.074 * S, yaw: 0.02, pitch: 0.0, lenScale: 0.95 },
      { x: -0.024, y: yRow1, z: -0.038 * S, yaw: -0.05, pitch: 0.03, lenScale: 1.02 },
      { x: 0.028, y: yRow1, z: 0.038 * S, yaw: 0.05, pitch: -0.04, lenScale: 1.05 }
    ],
    6: [
      { x: -0.014, y: yRow0, z: -0.074 * S, yaw: 0.02, pitch: 0.0, lenScale: 0.94 },
      { x: 0.006, y: yRow0, z: 0.0, yaw: -0.01, pitch: 0.0, lenScale: 0.98 },
      { x: -0.010, y: yRow0, z: 0.074 * S, yaw: 0.02, pitch: 0.0, lenScale: 0.95 },
      { x: -0.022, y: yRow1, z: -0.038 * S, yaw: -0.04, pitch: 0.02, lenScale: 1.02 },
      { x: 0.022, y: yRow1, z: 0.038 * S, yaw: 0.04, pitch: -0.03, lenScale: 1.03 },
      { x: 0.032, y: yRow2, z: 0.002 * S, yaw: -0.06, pitch: -0.05, lenScale: 1.06 }
    ]
  };
  const slots = LAYOUTS[L.loafCount] || LAYOUTS[4];

  for (let i = 0; i < slots.length; i++) {
    const sl = slots[i];
    const jitterYaw = (rand() - 0.5) * 0.04;
    const loafGroup = new THREE.Group();
    loafGroup.name = `baguette_group_${i + 1}`;
    loafGroup.position.set(sl.x * S, sl.y, sl.z);
    loafGroup.rotation.set(0, sl.yaw + jitterYaw, sl.pitch);

    const loafMesh = markNamedPart(makeMesh(`baguette_loaf_${i + 1}`, loafGeo, matCrust));
    loafMesh.rotation.z = -Math.PI * 0.5;
    loafMesh.scale.set(1.0, sl.lenScale, 1.0);
    loafGroup.add(loafMesh);

    const effLen = baseLoafLen * sl.lenScale;
    const scoreXs = [-0.28, -0.09, 0.10, 0.29];
    for (let sIdx = 0; sIdx < scoreXs.length; sIdx++) {
      const sx = scoreXs[sIdx] * effLen;
      const score = makeMesh(`baguette_${i + 1}_score_${sIdx + 1}`, scoreGeo, matCrumb);
      score.position.set(sx, L.rLoaf * 0.80, 0);
      score.rotation.set(0, 0.48, 0);
      loafGroup.add(score);
    }

    for (const [gIdx, gx] of [[1, -0.18], [2, 0.20]]) {
      const glaze = makeMesh(`baguette_${i + 1}_glaze_${gIdx}`, glazeGeo, matGlaze);
      glaze.position.set(gx * effLen, L.rLoaf * 0.86, 0.006 * S);
      glaze.rotation.set(0, 0.45, 0);
      loafGroup.add(glaze);
    }

    animGroup.add(loafGroup);
  }
  loafGeo.dispose();
  scoreGeo.dispose();
  glazeGeo.dispose();

  // 4. Hardware Sockets & Physics Collider
  addSocket('pickup_center', animGroup, [0, L.footH + L.basketH * 0.55, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_baguette_basket',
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