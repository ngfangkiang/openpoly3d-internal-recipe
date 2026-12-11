// Asset: backyard_clothesline_laundry | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Twin timber T-post clothesline with double catenary ropes, breeze-articulated laundry, wicker basket, and brass camp lantern.
// Zeroed garment sway pivots, artisan wood/cloth PBR ladder, day/night lantern emissive roundtrip.

export const meta = {
  id: 'backyard_clothesline_laundry',
  name: 'Backyard Clothesline with Laundry',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'outdoor_prop', 'wind_reactive', 'night_light', 'customizable_colorway'],
  sceneTags: ['clothesline', 'laundry', 'camp', 'backyard', 'cozy', 'outdoor', 'cloth', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Ground space beneath the clothesline for extra baskets, stools, or camp props',
    top_stack: 'Top of the wicker laundry basket or left post footing for small props or soap tins',
    slot_2: 'Lantern hook under the right T-post crossbar for hanging accessories or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunny_cottage',
      options: ['sunny_cottage', 'coastal_linen', 'autumn_camp']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lineSpan: {
      type: 'number',
      group: 'proportion',
      default: 2.5,
      min: 1.9,
      max: 3.1,
      step: 0.15
    },
    hasLaundryBasket: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    breezeAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.25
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
      label: 'Sunny Cottage Line',
      values: { colorway: 'sunny_cottage', accentColor: '', lineSpan: 2.5, hasLaundryBasket: true, breezeAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Camp Line',
      values: { colorway: 'coastal_linen', accentColor: '', lineSpan: 1.9, hasLaundryBasket: false, breezeAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Autumn Yard Line',
      values: { colorway: 'autumn_camp', accentColor: '', lineSpan: 3.1, hasLaundryBasket: true, breezeAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Lantern Breeze',
      values: { colorway: 'autumn_camp', accentColor: '#FF9E2C', lineSpan: 2.5, hasLaundryBasket: true, breezeAmount: 0.75, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Windy Coastal Linen',
      values: { colorway: 'coastal_linen', accentColor: '#2F6FD6', lineSpan: 2.8, hasLaundryBasket: false, breezeAmount: 1.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_wicker_laundry_basket',
    'camp_wash_basin_stand',
    'brass_camp_lantern',
    'timber_garden_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunny_cottage', 'coastal_linen', 'autumn_camp'], 'sunny_cottage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lineSpan = clamp(options.lineSpan, 1.9, 3.1, 2.5);
  const hasLaundryBasket = options.hasLaundryBasket !== undefined ? Boolean(options.hasLaundryBasket) : true;
  const breezeAmount = clamp(options.breezeAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lineSpan, hasLaundryBasket, breezeAmount, nightMode, scale: scaleVal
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
    sunny_cottage: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      stone: '#7E8590',
      iron: '#3A414A',
      brass: '#D4A24C',
      rope: '#D9C39E',
      clothHero: '#C93B4B',
      clothSheet: '#FFF6E5',
      clothDenim: '#2F5E9E',
      clothTowel: '#4F9A65',
      clothDress: '#E8A849',
      wicker: '#B6854E',
      glow: '#FF9E2C'
    },
    coastal_linen: {
      wood: '#8D745C',
      darkWood: '#5F4E3E',
      stone: '#8B929B',
      iron: '#3E4652',
      brass: '#C9A45C',
      rope: '#E2D4B7',
      clothHero: '#2F6FD6',
      clothSheet: '#F7FAFC',
      clothDenim: '#3B4F73',
      clothTowel: '#46A5A0',
      clothDress: '#E4836F',
      wicker: '#C49A6C',
      glow: '#FFB347'
    },
    autumn_camp: {
      wood: '#7E4F2C',
      darkWood: '#53321B',
      stone: '#6F757D',
      iron: '#333840',
      brass: '#D89E3C',
      rope: '#CBB188',
      clothHero: '#B84A32',
      clothSheet: '#F5E8D0',
      clothDenim: '#35495E',
      clothTowel: '#3B7A57',
      clothDress: '#D9822B',
      wicker: '#9E6B3B',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunny_cottage;
  const heroClothHex = resolveHex(accentColor, pal.clothHero);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const halfSpan = lineSpan * 0.5 * S;
  const postH = 1.98 * S;
  const postW = 0.092 * S;
  const footingH = 0.14 * S;
  const rFooting = 0.115 * S;
  const crossbarY = postH - 0.13 * S;
  const crossbarD = 0.62 * S;
  const crossbarH = 0.072 * S;
  const crossbarW = 0.076 * S;
  const lineZ = 0.22 * S;
  const lineAnchorY = crossbarY + crossbarH * 0.12;
  const lineSag = (0.11 + (lineSpan - 1.9) * 0.035) * S;
  const rRope = 0.0085 * S;
  const basketX = -halfSpan + 0.42 * S;
  const basketZ = 0.18 * S;
  const rBasketTop = 0.24 * S;
  const rBasketBot = 0.17 * S;
  const basketH = 0.29 * S;
  const lanternHookX = halfSpan - 0.16 * S;
  const lanternHookY = crossbarY - 0.24 * S;
  const lanternHookZ = 0.10 * S;
  const sm = clamp(roleProfile.smoothness, 2.15, 2.55, 2.32);

  const L = strictLayout({
    S, halfSpan, postH, postW, footingH, rFooting,
    crossbarY, crossbarD, crossbarH, crossbarW,
    lineZ, lineAnchorY, lineSag, rRope,
    basketX, basketZ, rBasketTop, rBasketBot, basketH,
    lanternHookX, lanternHookY, lanternHookZ, sm, hasLaundryBasket
  });

  const evalLineY = (x) => {
    const u = clamp(x / L.halfSpan, -1, 1, 0);
    return L.lineAnchorY - L.lineSag * (1 - u * u);
  };

  const matWood = makeMat('mat_post_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_post_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matStone = makeMat('mat_post_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matClothHero = makeMat('mat_cloth_hero', 'primary_surface', {
    color: heroClothHex, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matClothSheet = makeMat('mat_cloth_sheet', 'cloth_accent', {
    color: pal.clothSheet, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matClothDenim = makeMat('mat_cloth_denim', 'secondary_trim', {
    color: pal.clothDenim, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matClothTowel = makeMat('mat_cloth_towel', 'cloth_accent', {
    color: pal.clothTowel, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matClothDress = makeMat('mat_cloth_dress', 'cloth_accent', {
    color: pal.clothDress, roughness: 0.83, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matWicker = makeMat('mat_wicker_basket', 'wood_natural', {
    color: pal.wicker, roughness: 0.80, metalness: 0.02, microKind: 'woven_basket'
  });
  const matLanternGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF3FF', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunny_cottage;
    const hHex = rHex(applied.accentColor, p.clothHero);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_post_wood) matByName.mat_post_wood.color.set(p.wood);
    if (matByName.mat_post_dark_wood) matByName.mat_post_dark_wood.color.set(p.darkWood);
    if (matByName.mat_post_stone) matByName.mat_post_stone.color.set(p.stone);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_cloth_hero) matByName.mat_cloth_hero.color.set(hHex);
    if (matByName.mat_cloth_sheet) matByName.mat_cloth_sheet.color.set(p.clothSheet);
    if (matByName.mat_cloth_denim) matByName.mat_cloth_denim.color.set(p.clothDenim);
    if (matByName.mat_cloth_towel) matByName.mat_cloth_towel.color.set(p.clothTowel);
    if (matByName.mat_cloth_dress) matByName.mat_cloth_dress.color.set(p.clothDress);
    if (matByName.mat_wicker_basket) matByName.mat_wicker_basket.color.set(p.wicker);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.85);
    }
  });

  // ---- 1. Twin Timber T-Posts, Stone Footings, Crossbars & Iron Hardware ----
  const footingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFooting, 0],
    [L.rFooting * 0.96, L.footingH * 0.45],
    [L.rFooting * 0.80, L.footingH * 0.88],
    [L.rFooting * 0.68, L.footingH],
    [0, L.footingH]
  ], 12));
  const postShaftGeo = makeRoundedBox(L.postW, L.postH - L.footingH * 0.5, L.postW, 0.016 * S, 2, L.sm, 0.94);
  const crossbarGeo = makeRoundedBox(L.crossbarW, L.crossbarH, L.crossbarD, 0.014 * S, 2, L.sm);
  const finialGeo = makeLatheProfile([
    [0, 0],
    [L.postW * 0.60, 0],
    [L.postW * 0.64, 0.022 * S],
    [L.postW * 0.44, 0.045 * S],
    [L.postW * 0.34, 0.072 * S],
    [0, 0.088 * S]
  ], 12);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018 * S, 0.044 * S, L.postW + 0.018 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const eyeBoltRingGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 8, 12);

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx < 0 ? 'l' : 'r';
    const px = sx * L.halfSpan;

    const footing = markNamedPart(makeMesh(`post_footing_${tag}`, footingGeo, matStone));
    footing.position.set(px, 0, 0);
    animGroup.add(footing);

    const post = markNamedPart(makeMesh(`timber_post_${tag}`, postShaftGeo, matWood));
    post.position.set(px, L.footingH * 0.5 + (L.postH - L.footingH * 0.5) * 0.5, 0);
    post.rotation.z = (rand() - 0.5) * 0.014;
    animGroup.add(post);

    const baseCollar = makeMesh(`post_base_collar_${tag}`, strapGeo, matIron);
    baseCollar.position.set(px, L.footingH + 0.018 * S, 0);
    animGroup.add(baseCollar);

    const topCollar = makeMesh(`post_top_collar_${tag}`, strapGeo, matIron);
    topCollar.position.set(px, L.crossbarY - L.crossbarH * 0.5 - 0.020 * S, 0);
    animGroup.add(topCollar);

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`post_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(px, L.crossbarY - L.crossbarH * 0.5 - 0.020 * S, sz * (L.postW * 0.5 + 0.010 * S));
      animGroup.add(rv);
    }

    const crossbar = markNamedPart(makeMesh(`timber_crossbar_${tag}`, crossbarGeo, matDarkWood));
    crossbar.position.set(px, L.crossbarY, 0);
    animGroup.add(crossbar);

    const finial = makeMesh(`post_finial_${tag}`, finialGeo, matDarkWood);
    finial.position.set(px, L.postH - 0.008 * S, 0);
    animGroup.add(finial);

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `knee_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [px, L.crossbarY - 0.25 * S, sz * (L.postW * 0.35)],
        [px, L.crossbarY - L.crossbarH * 0.30, sz * (L.crossbarD * 0.38)],
        0.022 * S,
        matDarkWood,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );

      const eyeBolt = makeMesh(`line_eyebolt_${tag}_${sz > 0 ? 'f' : 'b'}`, eyeBoltRingGeo, matBrass);
      eyeBolt.position.set(px - sx * (L.crossbarW * 0.5 + 0.008 * S), L.lineAnchorY, sz * L.lineZ);
      eyeBolt.rotation.y = Math.PI * 0.5;
      animGroup.add(eyeBolt);
    }

    if (sideIdx === 0) {
      const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.13 * S, 0.030 * S, 0.006 * S, 1, 2.8));
      const cleat = makeMesh('rope_cleat_l', cleatGeo, matIron);
      cleat.position.set(px + L.postW * 0.5 + 0.008 * S, 1.05 * S, 0);
      animGroup.add(cleat);
      cleatGeo.dispose();

      const coilGeo = new THREE.TorusGeometry(0.042 * S, 0.009 * S, 8, 16);
      const coil = makeMesh('spare_rope_coil_l', coilGeo, matRope);
      coil.position.set(px + L.postW * 0.5 + 0.020 * S, 0.99 * S, 0);
      coil.rotation.y = Math.PI * 0.5;
      animGroup.add(coil);
      coilGeo.dispose();
    }
  }
  footingGeo.dispose(); postShaftGeo.dispose(); crossbarGeo.dispose();
  finialGeo.dispose(); strapGeo.dispose(); rivetGeo.dispose(); eyeBoltRingGeo.dispose();

  // ---- 2. Double Catenary Clothesline Ropes ----
  for (const [rIdx, sz] of [[1, 1], [2, -1]]) {
    const pts = [];
    const steps = 16;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = -L.halfSpan + t * (2 * L.halfSpan);
      pts.push([x, evalLineY(x), sz * L.lineZ]);
    }
    const ropeGeo = makeTaperedTube(pts, L.rRope, 22, 8, { capEnds: true });
    const ropeMesh = markNamedPart(makeMesh(`clothesline_rope_${rIdx}`, ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }

  // ---- 3. Clothespin Builder Helper (Scoped inside buildAsset) ----
  const pinProngGeo = makeRoundedBox(0.015 * S, 0.072 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const pinSpringGeo = new THREE.TorusGeometry(0.009 * S, 0.0025 * S, 6, 10);

  const addClothespin = (parentNode, name, xLocal, yLocal, zLocal) => {
    const pinGrp = makeGroup(name);
    pinGrp.position.set(xLocal, yLocal, zLocal);
    pinGrp.rotation.z = (rand() - 0.5) * 0.10;
    const pFront = makeMesh(`${name}_f`, pinProngGeo, matWood);
    pFront.position.set(0, 0.010 * S, 0.008 * S);
    pFront.rotation.x = -0.08;
    pinGrp.add(pFront);
    const pBack = makeMesh(`${name}_b`, pinProngGeo, matWood);
    pBack.position.set(0, 0.010 * S, -0.008 * S);
    pBack.rotation.x = 0.08;
    pinGrp.add(pBack);
    const spring = makeMesh(`${name}_sp`, pinSpringGeo, matBrass, false);
    spring.position.set(0, 0.014 * S, 0);
    spring.rotation.y = Math.PI * 0.5;
    pinGrp.add(spring);
    parentNode.add(pinGrp);
  };

  // ---- 4. Front Line Hero Garments (Zeroed Sway Pivots + Breeze Offset) ----
  const breezeRad = -breezeAmount * 0.42;

  // 4A. Front-Left: Striped Camp T-Shirt
  const shirtX = -L.halfSpan * 0.54;
  const shirtY = evalLineY(shirtX);
  const shirtPivot = markNamedPart(mountPivotAtLocal('garment_shirt_pivot', animGroup, [shirtX, shirtY, L.lineZ], {
    role: 'cloth_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-30, 30] },
    idleMotion: { swayAmpDeg: 7.5, swayHz: 0.52 }
  }));
  const shirtOffset = makeOffsetGroup(shirtPivot, 'garment_shirt_offset', { rot: [breezeRad * 0.95, 0, 0] });

  const shirtW = 0.34 * S;
  const shirtH = 0.44 * S;
  const shirtGeo = makeSubdividedSheet(shirtW, shirtH, 0.020 * S, {
    segX: 8, segY: 8, topWidthRatio: 0.96, bottomWidthRatio: 1.06,
    curveZ: 0.025 * S, pleatAmp: 0.012 * S, pleatCount: 2, centered: false
  });
  const shirtBody = markNamedPart(makeMesh('laundry_tshirt_body', shirtGeo, matClothHero));
  shirtBody.position.set(0, 0.006 * S, 0);
  shirtOffset.add(shirtBody);
  shirtGeo.dispose();

  const sleeveGeo = makeRoundedBox(0.14 * S, 0.12 * S, 0.032 * S, 0.010 * S, 1, 2.5, 0.88);
  for (const sx of [-1, 1]) {
    const sleeve = makeMesh(`laundry_tshirt_sleeve_${sx < 0 ? 'l' : 'r'}`, sleeveGeo, matClothHero);
    sleeve.position.set(sx * (shirtW * 0.5 + 0.036 * S), -0.072 * S, 0);
    sleeve.rotation.z = sx * 0.34;
    shirtOffset.add(sleeve);
  }
  sleeveGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 14);
  const collar = makeMesh('laundry_tshirt_collar', collarGeo, matClothSheet);
  collar.position.set(0, -0.014 * S, 0.004 * S);
  collar.scale.set(1.0, 0.55, 0.65);
  shirtOffset.add(collar);
  collarGeo.dispose();

  const matShirtDecal = makeCanvasDecal('mat_shirt_emblem_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(16, 26, w - 32, 18);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.52, 34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#3B4F73';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.25, h * 0.72);
    ctx2d.lineTo(w * 0.5, h * 0.38);
    ctx2d.lineTo(w * 0.75, h * 0.72);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAMP', w * 0.5, h * 0.90, w - 36);
  }, { width: 256, height: 256, roughness: 0.84, metalness: 0.0 });
  mountSurfaceDecal('shirt_front_emblem', shirtBody, matShirtDecal, [0.22 * S, 0.22 * S], {
    face: '+z', offsetUV: [0, -0.02 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: shirtOffset
  });

  addClothespin(shirtOffset, 'pin_shirt_l', -shirtW * 0.34, 0.008 * S, 0);
  addClothespin(shirtOffset, 'pin_shirt_r', shirtW * 0.34, 0.008 * S, 0);

  // 4B. Front-Center: Cozy Patchwork Bedsheet / Quilt
  const sheetX = 0.01 * S;
  const sheetY = evalLineY(sheetX);
  const sheetPivot = markNamedPart(mountPivotAtLocal('garment_sheet_pivot', animGroup, [sheetX, sheetY, L.lineZ], {
    role: 'cloth_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-34, 34] },
    idleMotion: { swayAmpDeg: 9.0, swayHz: 0.44 }
  }));
  const sheetOffset = makeOffsetGroup(sheetPivot, 'garment_sheet_offset', { rot: [breezeRad * 1.12, 0, 0] });

  const sheetW = 0.58 * S;
  const sheetH = 0.78 * S;
  const sheetGeo = makeSubdividedSheet(sheetW, sheetH, 0.018 * S, {
    segX: 10, segY: 12, topWidthRatio: 0.98, bottomWidthRatio: 1.08,
    curveZ: 0.045 * S, pleatAmp: 0.018 * S, pleatCount: 4, centered: false
  });
  const sheetMesh = markNamedPart(makeMesh('laundry_bedsheet', sheetGeo, matClothSheet));
  sheetMesh.position.set(0, 0.006 * S, 0);
  sheetOffset.add(sheetMesh);
  sheetGeo.dispose();

  const matQuiltDecal = makeCanvasDecal('mat_quilt_pattern_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(201, 59, 75, 0.55)';
    ctx2d.lineWidth = 10;
    for (let x = 32; x < w; x += 64) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 12);
      ctx2d.lineTo(x, h - 12);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = 'rgba(47, 111, 214, 0.45)';
    ctx2d.lineWidth = 8;
    for (let y = 40; y < h; y += 64) {
      ctx2d.beginPath();
      ctx2d.moveTo(12, y);
      ctx2d.lineTo(w - 12, y);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
  }, { width: 256, height: 256, roughness: 0.86, metalness: 0.0 });
  mountSurfaceDecal('sheet_plaid_front', sheetMesh, matQuiltDecal, [sheetW * 0.84, sheetH * 0.82], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: sheetOffset
  });
  mountSurfaceDecal('sheet_plaid_back', sheetMesh, matQuiltDecal, [sheetW * 0.84, sheetH * 0.82], {
    face: '-z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: sheetOffset
  });

  addClothespin(sheetOffset, 'pin_sheet_l', -sheetW * 0.38, 0.008 * S, 0);
  addClothespin(sheetOffset, 'pin_sheet_r', sheetW * 0.38, 0.008 * S, 0);

  // 4C. Front-Right: Denim Shorts
  const shortsX = L.halfSpan * 0.55;
  const shortsY = evalLineY(shortsX);
  const shortsPivot = markNamedPart(mountPivotAtLocal('garment_shorts_pivot', animGroup, [shortsX, shortsY, L.lineZ], {
    role: 'cloth_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 24] },
    idleMotion: { swayAmpDeg: 5.5, swayHz: 0.58 }
  }));
  const shortsOffset = makeOffsetGroup(shortsPivot, 'garment_shorts_offset', { rot: [breezeRad * 0.72, 0, 0] });

  const waistW = 0.32 * S;
  const waistGeo = makeRoundedBox(waistW, 0.13 * S, 0.040 * S, 0.012 * S, 2, 2.4);
  const waistMesh = markNamedPart(makeMesh('laundry_shorts_waist', waistGeo, matClothDenim));
  waistMesh.position.set(0, -0.062 * S, 0);
  shortsOffset.add(waistMesh);
  waistGeo.dispose();

  const legGeo = makeRoundedBox(0.145 * S, 0.24 * S, 0.038 * S, 0.010 * S, 2, 2.4, 0.96);
  const pocketGeo = makeRoundedBox(0.082 * S, 0.088 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const leg = makeMesh(`laundry_shorts_leg_${sx < 0 ? 'l' : 'r'}`, legGeo, matClothDenim);
    leg.position.set(sx * 0.084 * S, -0.22 * S, 0);
    leg.rotation.z = sx * 0.05;
    shortsOffset.add(leg);

    const pocketBack = makeMesh(`laundry_shorts_pocket_${sx < 0 ? 'l' : 'r'}`, pocketGeo, matClothDenim);
    pocketBack.position.set(sx * 0.082 * S, -0.15 * S, -0.022 * S);
    shortsOffset.add(pocketBack);
  }
  legGeo.dispose(); pocketGeo.dispose();

  const buttonGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 8);
  const btn = makeMesh('laundry_shorts_button', buttonGeo, matBrass);
  btn.rotation.x = Math.PI * 0.5;
  btn.position.set(0, -0.032 * S, 0.022 * S);
  shortsOffset.add(btn);
  buttonGeo.dispose();

  addClothespin(shortsOffset, 'pin_shorts_l', -waistW * 0.35, 0.008 * S, 0);
  addClothespin(shortsOffset, 'pin_shorts_r', waistW * 0.35, 0.008 * S, 0);

  // ---- 5. Rear Line Garments (Depth Layering & Back-3/4 Polish) ----

  // 5A. Rear-Left: Plush Bath Towel
  const towelX = -L.halfSpan * 0.46;
  const towelY = evalLineY(towelX);
  const towelPivot = markNamedPart(mountPivotAtLocal('garment_towel_pivot', animGroup, [towelX, towelY, -L.lineZ], {
    role: 'cloth_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] },
    idleMotion: { swayAmpDeg: 6.5, swayHz: 0.48 }
  }));
  const towelOffset = makeOffsetGroup(towelPivot, 'garment_towel_offset', { rot: [breezeRad * 0.88, 0, 0] });

  const towelW = 0.36 * S;
  const towelH = 0.56 * S;
  const towelGeo = makeSubdividedSheet(towelW, towelH, 0.024 * S, {
    segX: 8, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 1.02,
    curveZ: 0.024 * S, pleatAmp: 0.012 * S, pleatCount: 3, centered: false
  });
  const towelMesh = markNamedPart(makeMesh('laundry_bath_towel', towelGeo, matClothTowel));
  towelMesh.position.set(0, 0.006 * S, 0);
  towelOffset.add(towelMesh);
  towelGeo.dispose();

  const stripeGeo = makeRoundedBox(towelW + 0.006 * S, 0.036 * S, 0.032 * S, 0.005 * S, 1, 2.6);
  const towelStripe = makeMesh('laundry_towel_stripe', stripeGeo, matClothSheet);
  towelStripe.position.set(0, -towelH * 0.78, 0.012 * S);
  towelOffset.add(towelStripe);
  stripeGeo.dispose();

  addClothespin(towelOffset, 'pin_towel_l', -towelW * 0.36, 0.008 * S, 0);
  addClothespin(towelOffset, 'pin_towel_r', towelW * 0.36, 0.008 * S, 0);

  // 5B. Rear-Center: Flared Camp Tunic / Dress
  const dressX = L.halfSpan * 0.08;
  const dressY = evalLineY(dressX);
  const dressPivot = markNamedPart(mountPivotAtLocal('garment_dress_pivot', animGroup, [dressX, dressY, -L.lineZ], {
    role: 'cloth_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-32, 32] },
    idleMotion: { swayAmpDeg: 8.2, swayHz: 0.50 }
  }));
  const dressOffset = makeOffsetGroup(dressPivot, 'garment_dress_offset', { rot: [breezeRad * 1.02, 0, 0] });

  const dressW = 0.34 * S;
  const dressH = 0.62 * S;
  const dressGeo = makeSubdividedSheet(dressW, dressH, 0.018 * S, {
    segX: 8, segY: 10, topWidthRatio: 0.88, bottomWidthRatio: 1.32,
    curveZ: 0.032 * S, pleatAmp: 0.015 * S, pleatCount: 3, centered: false
  });
  const dressMesh = markNamedPart(makeMesh('laundry_camp_dress', dressGeo, matClothDress));
  dressMesh.position.set(0, 0.006 * S, 0);
  dressOffset.add(dressMesh);
  dressGeo.dispose();

  const dressBtnGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [bIdx, by] of [[1, -0.10], [2, -0.19], [3, -0.28]]) {
    const db = makeMesh(`laundry_dress_btn_${bIdx}`, dressBtnGeo, matWood);
    db.position.set(0, by * S, -0.014 * S);
    dressOffset.add(db);
  }
  dressBtnGeo.dispose();

  addClothespin(dressOffset, 'pin_dress_l', -dressW * 0.30, 0.008 * S, 0);
  addClothespin(dressOffset, 'pin_dress_r', dressW * 0.30, 0.008 * S, 0);

  // 5C. Rear-Right: Pair of Cozy Striped Socks
  const socksX = L.halfSpan * 0.56;
  const socksY = evalLineY(socksX);
  const socksPivot = markNamedPart(mountPivotAtLocal('garment_socks_pivot', animGroup, [socksX, socksY, -L.lineZ], {
    role: 'cloth_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-34, 34] },
    idleMotion: { swayAmpDeg: 9.5, swayHz: 0.64 }
  }));
  const socksOffset = makeOffsetGroup(socksPivot, 'garment_socks_offset', { rot: [breezeRad * 1.15, 0, 0] });

  const sockGeo = makeTaperedTube(
    [[0, 0, 0], [0, -0.14 * S, 0], [0.01 * S, -0.21 * S, 0.01 * S], [0.095 * S, -0.24 * S, 0.01 * S]],
    [0.032 * S, 0.030 * S, 0.032 * S, 0.026 * S],
    14, 10, { capEnds: true }
  );
  const cuffGeo = new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.036 * S, 10);
  for (const [sIdx, ox] of [[1, -0.085 * S], [2, 0.085 * S]]) {
    const sock = makeMesh(`laundry_sock_${sIdx}`, sockGeo, sIdx === 1 ? matClothSheet : matClothHero);
    sock.position.set(ox, -0.008 * S, 0);
    sock.rotation.y = sIdx === 1 ? 0.12 : -0.12;
    socksOffset.add(sock);

    const cuff = makeMesh(`laundry_sock_cuff_${sIdx}`, cuffGeo, sIdx === 1 ? matClothHero : matClothSheet);
    cuff.position.set(ox, -0.024 * S, 0);
    socksOffset.add(cuff);

    addClothespin(socksOffset, `pin_sock_${sIdx}`, ox, 0.008 * S, 0);
  }
  sockGeo.dispose(); cuffGeo.dispose();

  pinProngGeo.dispose(); pinSpringGeo.dispose();

  // ---- 6. Right Post: Hanging Brass Camp Lantern (Night-Mode Hero Focal Accent) ----
  const bracketPts = [
    [L.halfSpan, L.crossbarY - 0.16 * S, 0],
    [L.halfSpan - 0.08 * S, L.crossbarY - 0.14 * S, 0.04 * S],
    [L.lanternHookX, L.lanternHookY + 0.04 * S, L.lanternHookZ],
    [L.lanternHookX, L.lanternHookY, L.lanternHookZ]
  ];
  const bracketGeo = makeTaperedTube(bracketPts, 0.011 * S, 12, 8, { capEnds: true });
  const lanternBracket = markNamedPart(makeMesh('lantern_hook_bracket', bracketGeo, matIron));
  animGroup.add(lanternBracket);
  bracketGeo.dispose();

  const lanternGrp = markNamedPart(makeGroup('brass_camp_lantern'));
  lanternGrp.position.set(L.lanternHookX, L.lanternHookY, L.lanternHookZ);
  animGroup.add(lanternGrp);

  const lBailGeo = new THREE.TorusGeometry(0.024 * S, 0.005 * S, 6, 12);
  const lBail = makeMesh('lantern_bail', lBailGeo, matBrass);
  lBail.position.set(0, -0.018 * S, 0);
  lanternGrp.add(lBail);
  lBailGeo.dispose();

  const lCapGeo = makeLatheProfile([
    [0, 0],
    [0.082 * S, 0],
    [0.068 * S, 0.032 * S],
    [0.032 * S, 0.064 * S],
    [0.018 * S, 0.080 * S],
    [0, 0.084 * S]
  ], 14);
  const lCap = makeMesh('lantern_cap', lCapGeo, matBrass);
  lCap.position.set(0, -0.118 * S, 0);
  lanternGrp.add(lCap);
  lCapGeo.dispose();

  const lBaseGeo = makeLatheProfile([
    [0, 0],
    [0.072 * S, 0],
    [0.078 * S, 0.024 * S],
    [0.064 * S, 0.056 * S],
    [0, 0.056 * S]
  ], 14);
  const lBase = makeMesh('lantern_base', lBaseGeo, matBrass);
  lBase.position.set(0, -0.295 * S, 0);
  lanternGrp.add(lBase);
  lBaseGeo.dispose();

  const lGlassGeo = new THREE.CylinderGeometry(0.052 * S, 0.048 * S, 0.125 * S, 14);
  const lGlass = makeMesh('lantern_glass', lGlassGeo, matLanternGlass, false);
  lGlass.position.set(0, -0.178 * S, 0);
  lanternGrp.add(lGlass);
  lGlassGeo.dispose();

  const lCoreGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0.010 * S],
    [0.024 * S, 0.034 * S],
    [0.012 * S, 0.064 * S],
    [0, 0.082 * S]
  ], 10);
  const lCore = markNamedPart(makeMesh('lantern_flame_core', lCoreGeo, matLanternCore, false));
  lCore.position.set(0, -0.232 * S, 0);
  lanternGrp.add(lCore);
  lCoreGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const gx = Math.cos(ang) * 0.060 * S;
    const gz = Math.sin(ang) * 0.060 * S;
    makeStrutBetween(
      `lantern_guard_${i + 1}`,
      [gx, -0.242 * S, gz],
      [gx, -0.114 * S, gz],
      0.0055 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 6, parent: lanternGrp }
    );
  }

  // ---- 7. Optional Ground Woven Wicker Laundry Basket + Folded Linens ----
  if (L.hasLaundryBasket) {
    const basketGrp = markNamedPart(makeGroup('wicker_laundry_basket'));
    basketGrp.position.set(L.basketX, 0, L.basketZ);
    basketGrp.rotation.y = 0.28;
    animGroup.add(basketGrp);

    const wallT = 0.026 * S;
    const basketGeo = makeLatheProfile([
      [0, 0],
      [L.rBasketBot, 0],
      [L.rBasketBot + 0.035 * S, L.basketH * 0.35],
      [L.rBasketTop, L.basketH * 0.90],
      [L.rBasketTop + 0.012 * S, L.basketH],
      [L.rBasketTop - wallT, L.basketH],
      [L.rBasketBot - wallT * 0.8, 0.034 * S],
      [0, 0.034 * S]
    ], 18);
    const basketMesh = markNamedPart(makeMesh('laundry_basket_shell', basketGeo, matWicker));
    basketGrp.add(basketMesh);
    basketGeo.dispose();

    const handleGeo = new THREE.TorusGeometry(0.048 * S, 0.012 * S, 8, 12, Math.PI);
    for (const sx of [-1, 1]) {
      const h = makeMesh(`basket_handle_${sx < 0 ? 'l' : 'r'}`, handleGeo, matDarkWood);
      h.position.set(sx * (L.rBasketTop - 0.008 * S), L.basketH - 0.006 * S, 0);
      h.rotation.y = Math.PI * 0.5;
      basketGrp.add(h);
    }
    handleGeo.dispose();

    const foldedSpecs = [
      { id: '1', w: 0.28 * S, h: 0.072 * S, d: 0.22 * S, y: 0.14 * S, rotY: 0.08, mat: matClothSheet },
      { id: '2', w: 0.25 * S, h: 0.068 * S, d: 0.20 * S, y: 0.214 * S, rotY: -0.18, mat: matClothTowel },
      { id: '3', w: 0.21 * S, h: 0.062 * S, d: 0.17 * S, y: 0.282 * S, rotY: 0.22, mat: matClothHero }
    ];
    for (const f of foldedSpecs) {
      const fGeo = makeRoundedBox(f.w, f.h, f.d, 0.022 * S, 2, 2.55);
      const fMesh = makeMesh(`basket_folded_linen_${f.id}`, fGeo, f.mat);
      fMesh.position.set(0, f.y, 0);
      fMesh.rotation.y = f.rotY;
      basketGrp.add(fMesh);
      fGeo.dispose();
    }
  }

  // ---- 8. Sockets & Analytical Colliders ----
  addSocket('slot_1', animGroup, [0, 0, 0.36 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket(
    'top_stack',
    animGroup,
    L.hasLaundryBasket ? [L.basketX, L.basketH + 0.03 * S, L.basketZ] : [-L.halfSpan, L.footingH, 0],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addSocket('slot_2', animGroup, [L.lanternHookX, L.lanternHookY - 0.30 * S, L.lanternHookZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_post_l',
    type: 'box',
    parentNode: animGroup,
    center: [-L.halfSpan, L.postH * 0.5, 0],
    halfExtents: [L.rFooting, L.postH * 0.5, L.crossbarD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_post_r',
    type: 'box',
    parentNode: animGroup,
    center: [L.halfSpan, L.postH * 0.5, 0],
    halfExtents: [L.rFooting, L.postH * 0.5, L.crossbarD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_laundry_span',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.lineAnchorY - 0.42 * S, 0],
    halfExtents: [L.halfSpan - L.rFooting * 0.5, 0.44 * S, L.lineZ + 0.12 * S],
    layer: 'prop'
  });
  if (L.hasLaundryBasket) {
    addAutoCollider(animGroup.getObjectByName('wicker_laundry_basket'), {
      name: 'col_laundry_basket',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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