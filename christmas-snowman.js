// Asset: christmas_snowman | Pack: holiday | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Festive Snowman with Articulated Twig Arms, Skinned Scarf Tail, 3 Hat Variants & Night-Glow Brass Lantern
export const meta = {
  id: 'christmas_snowman',
  name: 'Christmas Snowman',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'holiday_decoration', 'lantern_light', 'customizable_colorway'],
  sceneTags: ['holiday', 'christmas', 'snowman', 'winter', 'snow', 'festive', 'lantern', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    hand_r: 'Right twig arm tip for holding a holiday lantern, candy cane, or small prop',
    head_top: 'Top of the snowman headgear for stacking miniature ornaments or winter birds',
    base_gift_slot: 'Snow mound plinth beside the snowman for placing wrapped holiday gifts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_crimson',
      options: ['classic_crimson', 'nordic_pine', 'frost_royal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chubbiness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.25,
      step: 0.05
    },
    hatStyle: {
      type: 'select',
      group: 'structure',
      default: 'top_hat',
      options: ['top_hat', 'santa_beanie', 'earmuffs']
    },
    hasLanternAndGifts: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Crimson Snowman',
      values: { colorway: 'classic_crimson', accentColor: '', chubbiness: 1.0, hatStyle: 'top_hat', hasLanternAndGifts: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Nordic Snowman',
      values: { colorway: 'nordic_pine', accentColor: '', chubbiness: 0.88, hatStyle: 'earmuffs', hasLanternAndGifts: false, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Festive Snowman',
      values: { colorway: 'classic_crimson', accentColor: '#FF9E2C', chubbiness: 1.22, hatStyle: 'top_hat', hasLanternAndGifts: true, nightMode: false, scale: 1.28 }
    },
    night_or_state: {
      label: 'Starlit Lantern Snowman',
      values: { colorway: 'frost_royal', accentColor: '#FF9E2C', chubbiness: 1.05, hatStyle: 'santa_beanie', hasLanternAndGifts: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Cozy Beanie Snowman',
      values: { colorway: 'nordic_pine', accentColor: '#FF3B6B', chubbiness: 1.12, hatStyle: 'santa_beanie', hasLanternAndGifts: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'holiday_christmas_tree',
    'festive_gift_stack',
    'winter_street_lantern',
    'wooden_holiday_sled'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'nordic_pine', 'frost_royal'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chubbiness = clamp(options.chubbiness, 0.85, 1.25, 1.0);
  const hatStyle = pick(options.hatStyle, ['top_hat', 'santa_beanie', 'earmuffs'], 'top_hat');
  const hasLanternAndGifts = options.hasLanternAndGifts !== undefined ? Boolean(options.hasLanternAndGifts) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chubbiness, hatStyle, hasLanternAndGifts, nightMode, scale: scaleVal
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
    classic_crimson: {
      snow: '#EEF5FB',
      cloth: '#C93B4B',
      clothStripe: '#FFF6E5',
      hatFelt: '#2B303A',
      wood: '#6E4726',
      brass: '#D4A24C',
      giftA: '#2E6F40',
      giftB: '#C93B4B',
      holly: '#2E6F40',
      berry: '#D93848',
      glow: '#FF9E2C'
    },
    nordic_pine: {
      snow: '#EDF4FA',
      cloth: '#2E6F40',
      clothStripe: '#E2C285',
      hatFelt: '#3E2F26',
      wood: '#7A502C',
      brass: '#D9A74A',
      giftA: '#C93B4B',
      giftB: '#D4A24C',
      holly: '#3B8C5A',
      berry: '#E04454',
      glow: '#FFAE42'
    },
    frost_royal: {
      snow: '#EAF3FC',
      cloth: '#2F6FD6',
      clothStripe: '#FFF6E5',
      hatFelt: '#263248',
      wood: '#68462A',
      brass: '#C9D4E2',
      giftA: '#C93B4B',
      giftB: '#3B8C5A',
      holly: '#2E6F40',
      berry: '#FF3B6B',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthH = 0.11 * S;
  const rPlinth = (0.58 * chubbiness + (hasLanternAndGifts ? 0.14 : 0.0)) * S;
  const rBot = 0.42 * chubbiness * S;
  const yBot = plinthH * 0.65 + rBot * 0.74;
  const rMid = 0.315 * chubbiness * S;
  const yMid = yBot + rBot * 0.64 + rMid * 0.56;
  const rHead = 0.235 * S;
  const neckY = yMid + rMid * 0.78;
  const headCenterOffsetY = rHead * 0.76;
  const yHeadWorld = neckY + headCenterOffsetY;
  const rEye = 0.030 * S;
  const rNose = 0.034 * S;
  const noseLen = 0.165 * S;
  const rButton = 0.032 * S;
  const rLantern = 0.078 * S;
  const lanternH = 0.175 * S;

  const L = strictLayout({
    S, chubbiness, plinthH, rPlinth, rBot, yBot, rMid, yMid, rHead,
    neckY, headCenterOffsetY, yHeadWorld, rEye, rNose, noseLen,
    rButton, rLantern, lanternH
  });

  const matSnow = makeMat('mat_snowman_snow', 'primary_surface', {
    color: pal.snow, roughness: 0.86, metalness: 0.0, aoMode: 'cool', aoBottom: 0.74, aoTop: 1.04
  });
  const matCloth = makeMat('mat_snowman_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold', normalScale: 0.35
  });
  const matStripe = makeMat('mat_snowman_stripe', 'cloth_accent', {
    color: pal.clothStripe, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold', normalScale: 0.28
  });
  const matHatFelt = makeMat('mat_snowman_hat_felt', 'secondary_trim', {
    color: pal.hatFelt, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'cloth_fold', normalScale: 0.30
  });
  const matWood = makeMat('mat_snowman_twig', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'bark', normalScale: 0.45
  });
  const matBrass = makeMat('mat_snowman_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCoal = makeMat('mat_snowman_coal', 'stone_mineral', {
    color: '#1E222A', roughness: 0.14, metalness: 0.16
  });
  const matCatchlight = makeMat('mat_snowman_catchlight', 'glass_clear', {
    color: '#FFFFFF', roughness: 0.08, metalness: 0.05
  });
  const matCarrot = makeMat('mat_snowman_carrot', 'organic_skin', {
    color: '#F27D24', roughness: 0.48, metalness: 0.02
  });
  const matBlush = makeMat('mat_snowman_blush', 'organic_skin', {
    color: '#FF8A80', roughness: 0.46, metalness: 0.0
  });
  const matHolly = makeMat('mat_snowman_holly', 'secondary_trim', {
    color: pal.holly, roughness: 0.42, metalness: 0.04
  });
  const matBerry = makeMat('mat_snowman_berry', 'secondary_trim', {
    color: pal.berry, roughness: 0.16, metalness: 0.08
  });
  const matGiftA = makeMat('mat_snowman_gift_a', 'secondary_trim', {
    color: pal.giftA, roughness: 0.46, metalness: 0.04
  });
  const matGiftB = makeMat('mat_snowman_gift_b', 'secondary_trim', {
    color: pal.giftB, roughness: 0.46, metalness: 0.04
  });
  const matGlass = makeMat('mat_snowman_lantern_glass', 'glass_clear', {
    color: '#FFF4D6', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_snowman_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_snowman_snow) matByName.mat_snowman_snow.color.set(p.snow);
    if (matByName.mat_snowman_cloth) matByName.mat_snowman_cloth.color.set(p.cloth);
    if (matByName.mat_snowman_stripe) matByName.mat_snowman_stripe.color.set(p.clothStripe);
    if (matByName.mat_snowman_hat_felt) matByName.mat_snowman_hat_felt.color.set(p.hatFelt);
    if (matByName.mat_snowman_twig) matByName.mat_snowman_twig.color.set(p.wood);
    if (matByName.mat_snowman_brass) matByName.mat_snowman_brass.color.set(p.brass);
    if (matByName.mat_snowman_holly) matByName.mat_snowman_holly.color.set(p.holly);
    if (matByName.mat_snowman_berry) matByName.mat_snowman_berry.color.set(p.berry);
    if (matByName.mat_snowman_gift_a) matByName.mat_snowman_gift_a.color.set(p.giftA);
    if (matByName.mat_snowman_gift_b) matByName.mat_snowman_gift_b.color.set(p.giftB);
    if (matByName.mat_snowman_lantern_core) {
      matByName.mat_snowman_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_snowman_lantern_core, gHex, 0.24);
      setNightEmissive(matByName.mat_snowman_lantern_core, gHex, 1.85);
    }
  });

  // 1. Snow Mound Base Plinth & Ground Snow Clumps
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.96, 0],
    [L.rPlinth, L.plinthH * 0.34],
    [L.rPlinth * 0.92, L.plinthH * 0.78],
    [L.rPlinth * 0.68, L.plinthH],
    [0, L.plinthH * 1.04]
  ], lodSeg(24, 12));
  const plinthMesh = markNamedPart(makeMesh('snow_plinth', plinthGeo, matSnow));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const moundClumpGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.35, scaleY: 0.56, scaleZ: 1.1, seed: 31 });
  for (const [ci, angDeg, distFrac, sc] of [[1, 38, 0.78, 1.05], [2, 148, 0.80, 0.92], [3, -125, 0.76, 1.12]]) {
    const rad = angDeg * Math.PI / 180;
    const clump = makeMesh(`snow_mound_clump_${ci}`, moundClumpGeo, matSnow);
    clump.position.set(Math.sin(rad) * L.rPlinth * distFrac, L.plinthH * 0.44, Math.cos(rad) * L.rPlinth * distFrac);
    clump.rotation.y = rad + (rand() - 0.5) * 0.4;
    clump.scale.setScalar(sc);
    animGroup.add(clump);
  }
  moundClumpGeo.dispose();

  // 2. Snowman Lower & Middle Body Spheres
  const botGeo = makeSmoothBlob(L.rBot, {
    wSeg: lodSeg(20, 12), hSeg: lodSeg(14, 10), amp: 0.026, freq: 2.2,
    scaleX: 1.0, scaleY: 0.84, scaleZ: 0.98, seed: 11
  });
  const botMesh = markNamedPart(makeMesh('snowman_body_lower', botGeo, matSnow));
  botMesh.position.set(0, L.yBot, 0);
  animGroup.add(botMesh);
  botGeo.dispose();

  const midGeo = makeSmoothBlob(L.rMid, {
    wSeg: lodSeg(18, 12), hSeg: lodSeg(14, 10), amp: 0.024, freq: 2.4,
    scaleX: 1.0, scaleY: 0.88, scaleZ: 0.96, seed: 23
  });
  const midMesh = markNamedPart(makeMesh('snowman_body_torso', midGeo, matSnow));
  midMesh.position.set(0, L.yMid, 0);
  animGroup.add(midMesh);
  midGeo.dispose();

  // 3. Faceted Coal Buttons with Brass Rims (Front Torso)
  const btnGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(L.rButton, 0)));
  const btnRimGeo = new THREE.TorusGeometry(L.rButton * 0.96, 0.006 * S, 6, 12);
  for (const [bi, elevDeg] of [[1, 18], [2, -6], [3, -30]]) {
    const el = elevDeg * Math.PI / 180;
    const bz = Math.cos(el) * L.rMid * 0.94;
    const by = L.yMid + Math.sin(el) * L.rMid * 0.84;
    const btn = makeMesh(`snowman_button_${bi}`, btnGeo, matCoal);
    btn.position.set(0, by, bz);
    btn.rotation.set(0.2 * bi, 0.5 * bi, (rand() - 0.5) * 0.25);
    animGroup.add(btn);

    const rim = makeMesh(`snowman_button_rim_${bi}`, btnRimGeo, matBrass);
    rim.position.set(0, by, bz - 0.006 * S);
    rim.rotation.x = -el * 0.7;
    animGroup.add(rim);
  }
  btnGeo.dispose();
  btnRimGeo.dispose();

  // 4. Knitted Scarf Collar, Front Drape Flap & Back Skinned Flowing Tail
  const rScarf = L.rHead * 0.96;
  const collarPts = [];
  const collarSegs = 16;
  for (let i = 0; i < collarSegs; i++) {
    const a = (i / collarSegs) * Math.PI * 2;
    collarPts.push([Math.sin(a) * rScarf, L.neckY + Math.sin(a * 2) * 0.008 * S, Math.cos(a) * rScarf]);
  }
  const scarfCollarGeo = makeTaperedTube(collarPts, 0.048 * S, lodSeg(24, 14), lodSeg(10, 6), {
    closed: true, profile: 'strap', aspect: 0.78
  });
  const scarfCollar = markNamedPart(makeMesh('snowman_scarf_collar', scarfCollarGeo, matCloth));
  animGroup.add(scarfCollar);
  scarfCollarGeo.dispose();

  const stripePts = collarPts.map(([x, y, z]) => [x * 1.03, y + 0.014 * S, z * 1.03]);
  const scarfStripeGeo = makeTaperedTube(stripePts, 0.014 * S, lodSeg(24, 14), 6, { closed: true });
  const scarfStripe = makeMesh('snowman_scarf_stripe', scarfStripeGeo, matStripe);
  animGroup.add(scarfStripe);
  scarfStripeGeo.dispose();

  const scarfKnotGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.95, seed: 41 });
  const scarfKnot = makeMesh('snowman_scarf_knot', scarfKnotGeo, matCloth);
  scarfKnot.position.set(rScarf * 0.72, L.neckY - 0.015 * S, rScarf * 0.68);
  animGroup.add(scarfKnot);
  scarfKnotGeo.dispose();

  const frontDrapePts = [
    [rScarf * 0.70, L.neckY - 0.02 * S, rScarf * 0.70],
    [rScarf * 0.84, L.neckY - 0.14 * S, L.rMid * 0.86],
    [rScarf * 0.78, L.neckY - 0.28 * S, L.rMid * 0.98],
    [rScarf * 0.72, L.neckY - 0.39 * S, L.rMid * 0.94]
  ];
  const frontDrapeGeo = makeTaperedTube(frontDrapePts, [0.042 * S, 0.048 * S, 0.054 * S, 0.058 * S], 14, 8, {
    profile: 'ribbon', aspect: 0.34, normalHint: [0.3, 0, 1]
  });
  const frontDrape = markNamedPart(makeMesh('snowman_scarf_front_drape', frontDrapeGeo, matCloth));
  animGroup.add(frontDrape);
  frontDrapeGeo.dispose();

  const tasselGeo = makeRoundedBox(0.012 * S, 0.045 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (let ti = 0; ti < 4; ti++) {
    const t = makeMesh(`snowman_scarf_front_tassel_${ti + 1}`, tasselGeo, matStripe);
    t.position.set(rScarf * 0.72 + (ti - 1.5) * 0.024 * S, L.neckY - 0.415 * S, L.rMid * 0.94);
    t.rotation.z = (ti - 1.5) * 0.08;
    animGroup.add(t);
  }

  // Skinned back scarf tail (enriches back_34 & top_down silhouettes)
  const tailPts = [
    [-rScarf * 0.42, L.neckY - 0.01 * S, -rScarf * 0.84],
    [-rScarf * 0.68, L.neckY - 0.13 * S, -L.rMid * 1.06],
    [-rScarf * 0.92, L.neckY - 0.25 * S, -L.rMid * 1.24],
    [-rScarf * 1.12, L.neckY - 0.33 * S, -L.rMid * 1.32]
  ];
  const scarfTailRig = makeSkinnedTube('snowman_scarf_back_tail', tailPts, [0.040 * S, 0.046 * S, 0.052 * S, 0.056 * S], matCloth, {
    boneCount: 3,
    bonePrefix: 'scarf',
    parent: animGroup,
    pinRoot: true,
    tubularSeg: 14,
    radialSeg: 8,
    profile: 'ribbon',
    aspect: 0.34,
    normalHint: [0, 1, 0]
  });
  for (let ti = 0; ti < 3; ti++) {
    const bt = makeMesh(`snowman_scarf_back_tassel_${ti + 1}`, tasselGeo, matStripe);
    bt.position.set(scarfTailRig.tipLocalPos[0] + (ti - 1) * 0.022 * S, scarfTailRig.tipLocalPos[1] - 0.022 * S, scarfTailRig.tipLocalPos[2]);
    scarfTailRig.tipBone.add(bt);
  }
  tasselGeo.dispose();

  // Back collar holly accent for back_34 polish
  const leafShape = [[0, 0], [0.028 * S, 0.018 * S], [0.018 * S, 0.036 * S], [0.032 * S, 0.058 * S], [0, 0.082 * S], [-0.032 * S, 0.058 * S], [-0.018 * S, 0.036 * S], [-0.028 * S, 0.018 * S]];
  const hollyLeafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafShape, 0.009 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
  const berryGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (const [li, rotZ] of [[1, -0.55], [2, 0.55]]) {
    const bl = makeMesh(`snowman_back_holly_leaf_${li}`, hollyLeafGeo, matHolly);
    bl.position.set(0, L.neckY, -rScarf * 1.05);
    bl.rotation.set(0.25, Math.PI, rotZ);
    animGroup.add(bl);
  }
  for (const [bi, bx, by] of [[1, 0, 0.008], [2, -0.014, -0.008], [3, 0.014, -0.008]]) {
    const bb = makeMesh(`snowman_back_holly_berry_${bi}`, berryGeo, matBerry);
    bb.position.set(bx * S, L.neckY + by * S, -rScarf * 1.12);
    animGroup.add(bb);
  }

  // 5. Head Pivot, Vinyl-Chibi Face & Headgear
  const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', animGroup, [0, L.neckY, 0], {
    role: 'head_look',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-16, 16], y: [-35, 35], z: [-12, 12] }
  }));

  const headGeo = makeSmoothBlob(L.rHead, {
    wSeg: lodSeg(20, 12), hSeg: lodSeg(14, 10), amp: 0.020, freq: 2.2,
    scaleX: 1.02, scaleY: 0.94, scaleZ: 0.98, seed: 53
  });
  const headMesh = markNamedPart(makeMesh('snowman_head', headGeo, matSnow));
  headMesh.position.set(0, L.headCenterOffsetY, 0);
  headPivot.add(headMesh);
  headGeo.dispose();

  // Coal Eyes + Specular Catchlights + Rosy Cheeks
  const eyeGeo = new THREE.SphereGeometry(L.rEye, 10, 8);
  const catchGeo = new THREE.SphereGeometry(L.rEye * 0.32, 8, 6);
  const blushGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.42, seed: 61 });
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eye = makeMesh(`snowman_eye_${tag}`, eyeGeo, matCoal);
    eye.position.set(sx * L.rHead * 0.36, L.headCenterOffsetY + L.rHead * 0.16, L.rHead * 0.86);
    headPivot.add(eye);

    const catchL = makeMesh(`snowman_eye_sparkle_${tag}`, catchGeo, matCatchlight, false);
    catchL.position.set(sx * L.rHead * 0.36 + 0.010 * S, L.headCenterOffsetY + L.rHead * 0.16 + 0.011 * S, L.rHead * 0.86 + L.rEye * 0.84);
    headPivot.add(catchL);

    const blush = makeMesh(`snowman_blush_${tag}`, blushGeo, matBlush, false);
    blush.position.set(sx * L.rHead * 0.56, L.headCenterOffsetY - L.rHead * 0.04, L.rHead * 0.78);
    blush.rotation.y = sx * 0.52;
    headPivot.add(blush);
  }
  eyeGeo.dispose();
  catchGeo.dispose();
  blushGeo.dispose();

  // Sculpted Carrot Nose (Watertight Lathe Profile along +Z)
  const carrotGeo = makeLatheProfile([
    [0, 0],
    [L.rNose, 0.008 * S],
    [L.rNose * 0.92, L.noseLen * 0.22],
    [L.rNose * 0.78, L.noseLen * 0.46],
    [L.rNose * 0.62, L.noseLen * 0.68],
    [L.rNose * 0.36, L.noseLen * 0.88],
    [0.008 * S, L.noseLen * 0.98],
    [0, L.noseLen]
  ], lodSeg(14, 8));
  const carrotMesh = markNamedPart(makeMesh('snowman_carrot_nose', carrotGeo, matCarrot));
  carrotMesh.position.set(0, L.headCenterOffsetY + L.rHead * 0.02, L.rHead * 0.88);
  carrotMesh.rotation.set(Math.PI * 0.5 - 0.06, 0.04, 0);
  headPivot.add(carrotMesh);
  carrotGeo.dispose();

  // Coal Pebble Smile Arc
  const smileGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  for (let si = -2; si <= 2; si++) {
    const az = si * 0.21;
    const smileY = L.headCenterOffsetY - L.rHead * (0.28 - Math.abs(si) * 0.045);
    const sp = makeMesh(`snowman_smile_${si + 3}`, smileGeo, matCoal);
    sp.position.set(Math.sin(az) * L.rHead * 0.89, smileY, Math.cos(az) * L.rHead * 0.89);
    sp.rotation.set(0.3 * si, 0.4 * si, 0.2);
    headPivot.add(sp);
  }
  smileGeo.dispose();

  // Headgear Pivot (Zeroed Rest Pose + Asymmetric Tilt in hatOffset)
  const hatBaseY = L.headCenterOffsetY + L.rHead * 0.82;
  const hatPivot = markNamedPart(mountPivotAtLocal('hat_pivot', headPivot, [0, hatBaseY, 0], {
    role: 'hat_tip',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-28, 12], z: [-18, 18] }
  }));

  let hatTopY = 0.06 * S;
  if (hatStyle === 'top_hat') {
    const hatOffset = makeOffsetGroup(hatPivot, 'hat_tilt_offset', { rot: [-0.08, 0, -0.11], pos: [0, -0.012 * S, 0] });
    const brimR = L.rHead * 1.38;
    const crownRBot = L.rHead * 0.84;
    const crownRTop = L.rHead * 0.96;
    const crownH = 0.29 * S;
    hatTopY = crownH + 0.04 * S;

    const hatGeo = makeLatheProfile([
      [0, 0],
      [brimR * 0.92, 0],
      [brimR, 0.022 * S],
      [brimR * 0.94, 0.044 * S],
      [crownRBot, 0.042 * S],
      [crownRBot * 1.04, crownH * 0.55],
      [crownRTop, crownH],
      [crownRTop * 0.88, crownH + 0.016 * S],
      [0, crownH + 0.018 * S]
    ], lodSeg(24, 14));
    const hatMesh = markNamedPart(makeMesh('snowman_top_hat', hatGeo, matHatFelt));
    hatOffset.add(hatMesh);
    hatGeo.dispose();

    const bandGeo = makeLatheProfile([
      [0, 0.044 * S],
      [crownRBot * 1.03, 0.044 * S],
      [crownRBot * 1.05, 0.118 * S],
      [0, 0.118 * S]
    ], lodSeg(20, 12));
    const bandMesh = makeMesh('snowman_hat_ribbon', bandGeo, matCloth);
    hatOffset.add(bandMesh);
    bandGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, 2.8));
    const buckle = makeMesh('snowman_hat_buckle', buckleGeo, matBrass);
    buckle.position.set(0, 0.081 * S, crownRBot * 1.04);
    hatOffset.add(buckle);
    buckleGeo.dispose();

    // Snow cap on crown for top_down delight
    const crownSnowGeo = makeSmoothBlob(crownRTop * 0.82, {
      wSeg: 14, hSeg: 10, amp: 0.12, freq: 2.8, scaleX: 1.0, scaleY: 0.24, scaleZ: 0.96, seed: 73
    });
    const crownSnow = makeMesh('snowman_hat_snow_cap', crownSnowGeo, matSnow);
    crownSnow.position.set(0.015 * S, crownH + 0.022 * S, -0.01 * S);
    hatOffset.add(crownSnow);
    crownSnowGeo.dispose();

    // Holly sprig tucked into left side of hat band
    for (const [li, rotZ] of [[1, -0.45], [2, 0.45]]) {
      const hl = makeMesh(`snowman_hat_holly_leaf_${li}`, hollyLeafGeo, matHolly);
      hl.position.set(crownRBot * 0.92, 0.095 * S, crownRBot * 0.56);
      hl.rotation.set(0.18, 0.95, rotZ);
      hatOffset.add(hl);
    }
    for (const [bi, bx, by] of [[1, 0, 0.010], [2, -0.014, -0.006], [3, 0.014, -0.006]]) {
      const hb = makeMesh(`snowman_hat_holly_berry_${bi}`, berryGeo, matBerry);
      hb.position.set(crownRBot * 0.98 + bx * S, 0.092 * S + by * S, crownRBot * 0.62);
      hatOffset.add(hb);
    }
  } else if (hatStyle === 'santa_beanie') {
    const hatOffset = makeOffsetGroup(hatPivot, 'hat_tilt_offset', { rot: [-0.10, 0, 0.06], pos: [0, -0.025 * S, 0] });
    hatTopY = 0.28 * S;

    const cuffPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      cuffPts.push([Math.sin(a) * L.rHead * 0.92, 0.018 * S, Math.cos(a) * L.rHead * 0.92]);
    }
    const cuffGeo = makeTaperedTube(cuffPts, 0.048 * S, 20, 10, { closed: true });
    const cuffMesh = markNamedPart(makeMesh('snowman_beanie_cuff', cuffGeo, matStripe));
    hatOffset.add(cuffMesh);
    cuffGeo.dispose();

    const conePts = [
      [0, 0.02 * S, 0],
      [-0.02 * S, 0.14 * S, -0.02 * S],
      [-0.12 * S, 0.24 * S, -0.08 * S],
      [-0.24 * S, 0.21 * S, -0.14 * S],
      [-0.29 * S, 0.12 * S, -0.16 * S]
    ];
    const coneGeo = makeTaperedTube(conePts, [L.rHead * 0.86, L.rHead * 0.62, L.rHead * 0.36, L.rHead * 0.18, 0.026 * S], 18, 12);
    const coneMesh = markNamedPart(makeMesh('snowman_beanie_cap', coneGeo, matCloth));
    hatOffset.add(coneMesh);
    coneGeo.dispose();

    const pomGeo = makeSmoothBlob(0.058 * S, { wSeg: 12, hSeg: 10, amp: 0.12, freq: 3.4, seed: 89 });
    const pom = makeMesh('snowman_beanie_pom', pomGeo, matStripe);
    pom.position.set(-0.30 * S, 0.10 * S, -0.16 * S);
    hatOffset.add(pom);
    pomGeo.dispose();
  } else {
    const hatOffset = makeOffsetGroup(hatPivot, 'hat_tilt_offset', { rot: [0, 0, 0], pos: [0, -L.rHead * 0.78, 0] });
    hatTopY = 0.08 * S;

    const bandPts = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      const ang = -Math.PI * 0.48 + t * Math.PI * 0.96;
      bandPts.push([Math.sin(ang) * L.rHead * 1.08, Math.cos(ang) * L.rHead * 1.04, 0]);
    }
    const bandGeo = makeTaperedTube(bandPts, 0.022 * S, 18, 8, { profile: 'strap', aspect: 0.55, normalHint: [0, 0, 1] });
    const bandMesh = markNamedPart(makeMesh('snowman_earmuff_band', bandGeo, matCloth));
    hatOffset.add(bandMesh);
    bandGeo.dispose();

    const muffGeo = makeLatheProfile([
      [0, -0.032 * S],
      [0.068 * S, -0.028 * S],
      [0.084 * S, 0],
      [0.072 * S, 0.034 * S],
      [0.042 * S, 0.048 * S],
      [0, 0.052 * S]
    ], 16);
    for (const sx of [-1, 1]) {
      const muff = markNamedPart(makeMesh(`snowman_earmuff_${sx > 0 ? 'l' : 'r'}`, muffGeo, matCloth));
      muff.position.set(sx * L.rHead * 1.02, 0.02 * S, 0);
      muff.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      hatOffset.add(muff);
    }
    muffGeo.dispose();
  }
  hollyLeafGeo.dispose();
  berryGeo.dispose();

  // 6. Articulated Branching Twig Arms (arm_l_pivot & arm_r_pivot)
  const armShoulderX = L.rMid * 0.84;
  const armShoulderY = L.yMid + L.rMid * 0.16;

  // Left Twig Arm (cheerful wave upward)
  const armLPivot = markNamedPart(mountPivotAtLocal('arm_l_pivot', animGroup, [armShoulderX, armShoulderY, 0], {
    role: 'arm_wave',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-35, 35], z: [-25, 40] }
  }));
  const armLOffset = makeOffsetGroup(armLPivot, 'arm_l_pose_offset', { rot: [-0.14, 0.12, 0.34] });
  const twigLPts = [
    [-0.03 * S, 0, 0],
    [0.14 * S, 0.03 * S, 0.02 * S],
    [0.29 * S, 0.08 * S, 0.04 * S],
    [0.42 * S, 0.14 * S, 0.05 * S]
  ];
  const twigLGeo = makeTaperedTube(twigLPts, [0.026 * S, 0.022 * S, 0.017 * S, 0.011 * S], 12, 7);
  const twigLMesh = markNamedPart(makeMesh('snowman_arm_l_twig', twigLGeo, matWood));
  armLOffset.add(twigLMesh);
  twigLGeo.dispose();

  makeStrutBetween('snowman_arm_l_finger_1', [0.33 * S, 0.10 * S, 0.04 * S], [0.43 * S, 0.22 * S, 0.05 * S], [0.012 * S, 0.007 * S], matWood, { embed: 0.01 * S, parent: armLOffset });
  makeStrutBetween('snowman_arm_l_finger_2', [0.36 * S, 0.11 * S, 0.04 * S], [0.48 * S, 0.09 * S, 0.09 * S], [0.011 * S, 0.007 * S], matWood, { embed: 0.01 * S, parent: armLOffset });

  // Right Twig Arm (extended forward-outward to carry optional Brass Holiday Lantern)
  const armRPivot = markNamedPart(mountPivotAtLocal('arm_r_pivot', animGroup, [-armShoulderX, armShoulderY, 0], {
    role: 'arm_wave',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-35, 35], z: [-40, 25] }
  }));
  const armROffset = makeOffsetGroup(armRPivot, 'arm_r_pose_offset', { rot: [-0.16, -0.18, -0.14] });
  const twigRPts = [
    [0.03 * S, 0, 0],
    [-0.14 * S, 0.02 * S, 0.03 * S],
    [-0.30 * S, 0.05 * S, 0.07 * S],
    [-0.43 * S, 0.07 * S, 0.10 * S]
  ];
  const twigRGeo = makeTaperedTube(twigRPts, [0.026 * S, 0.022 * S, 0.017 * S, 0.011 * S], 12, 7);
  const twigRMesh = markNamedPart(makeMesh('snowman_arm_r_twig', twigRGeo, matWood));
  armROffset.add(twigRMesh);
  twigRGeo.dispose();

  makeStrutBetween('snowman_arm_r_finger_1', [-0.34 * S, 0.06 * S, 0.08 * S], [-0.43 * S, 0.15 * S, 0.11 * S], [0.012 * S, 0.007 * S], matWood, { embed: 0.01 * S, parent: armROffset });
  makeStrutBetween('snowman_arm_r_finger_2', [-0.37 * S, 0.06 * S, 0.09 * S], [-0.47 * S, 0.02 * S, 0.14 * S], [0.011 * S, 0.007 * S], matWood, { embed: 0.01 * S, parent: armROffset });

  // 7. Hanging Brass Holiday Lantern & Wrapped Gift Boxes (hasLanternAndGifts)
  if (hasLanternAndGifts) {
    const lanternAnchor = [-0.37 * S, 0.06 * S, 0.09 * S];
    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', armROffset, lanternAnchor, {
      role: 'lantern_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-25, 25], z: [-25, 25] },
      idleMotion: { swayAmpDeg: 4.5, swayHz: 0.55 }
    }));
    const lanternOffset = makeOffsetGroup(lanternPivot, 'lantern_plumb_offset', { rot: [0.16, 0.18, 0.14] });

    const chainLen = 0.09 * S;
    makeStrutBetween('lantern_chain_link', [0, 0.006 * S, 0], [0, -chainLen, 0], 0.007 * S, matBrass, { embed: 0.008 * S, parent: lanternOffset });

    const bailRing = makeMesh('lantern_bail_ring', new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12), matBrass);
    bailRing.position.set(0, -chainLen - 0.012 * S, 0);
    lanternOffset.add(bailRing);

    const lanTopY = -chainLen - 0.028 * S;
    const lanBotY = lanTopY - L.lanternH;

    const lanCapGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.12, 0],
      [L.rLantern * 1.04, 0.022 * S],
      [L.rLantern * 0.58, 0.056 * S],
      [L.rLantern * 0.24, 0.072 * S],
      [0, 0.078 * S]
    ], 12);
    const lanCap = markNamedPart(makeMesh('lantern_brass_cap', lanCapGeo, matBrass));
    lanCap.position.set(0, lanTopY - 0.052 * S, 0);
    lanternOffset.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.88, 0],
      [L.rLantern * 1.08, 0.026 * S],
      [L.rLantern * 0.96, 0.044 * S],
      [0, 0.044 * S]
    ], 12);
    const lanBase = markNamedPart(makeMesh('lantern_brass_base', lanBaseGeo, matBrass));
    lanBase.position.set(0, lanBotY, 0);
    lanternOffset.add(lanBase);
    lanBaseGeo.dispose();

    for (let mi = 0; mi < 4; mi++) {
      const ma = (mi * Math.PI * 0.5) + Math.PI * 0.25;
      const mx = Math.cos(ma) * L.rLantern * 0.92;
      const mz = Math.sin(ma) * L.rLantern * 0.92;
      makeStrutBetween(`lantern_mullion_${mi + 1}`, [mx, lanBotY + 0.036 * S, mz], [mx, lanTopY - 0.044 * S, mz], 0.006 * S, matBrass, { embed: 0.008 * S, parent: lanternOffset });
    }

    const glassGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.78, 0],
      [L.rLantern * 0.84, L.lanternH * 0.34],
      [L.rLantern * 0.78, L.lanternH * 0.64],
      [0, L.lanternH * 0.64]
    ], 12);
    const lanGlass = makeMesh('lantern_glass_globe', glassGeo, matGlass, false);
    lanGlass.position.set(0, lanBotY + 0.036 * S, 0);
    lanternOffset.add(lanGlass);
    glassGeo.dispose();

    const coreGeo = makeSmoothBlob(L.rLantern * 0.36, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 97 });
    const lanCore = markNamedPart(makeMesh('lantern_glow_core', coreGeo, matGlow, false));
    lanCore.position.set(0, lanBotY + L.lanternH * 0.42, 0);
    lanternOffset.add(lanCore);
    coreGeo.dispose();

    // Wrapped Gift Box 1 (Front-Left on Snow Plinth — sum-of-radii cleared)
    const gift1W = 0.23 * S;
    const gift1H = 0.20 * S;
    const gift1D = 0.21 * S;
    const gift1R = Math.hypot(gift1W, gift1D) * 0.5;
    const gift1Dist = L.rBot + gift1R + 0.025 * S;
    const gift1Ang = 0.62;
    const gift1Group = makeGroup('holiday_gift_box_1');
    gift1Group.position.set(Math.sin(gift1Ang) * gift1Dist, L.plinthH * 0.68, Math.cos(gift1Ang) * gift1Dist);
    gift1Group.rotation.y = 0.36;
    animGroup.add(gift1Group);

    const g1Geo = makeRoundedBox(gift1W, gift1H, gift1D, 0.016 * S, 2, 2.4);
    const g1Mesh = markNamedPart(makeMesh('gift_box_1_body', g1Geo, matGiftA));
    g1Mesh.position.set(0, gift1H * 0.5, 0);
    gift1Group.add(g1Mesh);
    g1Geo.dispose();

    const g1LidGeo = makeRoundedBox(gift1W + 0.018 * S, 0.044 * S, gift1D + 0.018 * S, 0.012 * S, 2, 2.5);
    const g1Lid = makeMesh('gift_box_1_lid', g1LidGeo, matGiftA);
    g1Lid.position.set(0, gift1H - 0.010 * S, 0);
    gift1Group.add(g1Lid);
    g1LidGeo.dispose();

    const rib1XGeo = makeRoundedBox(0.036 * S, gift1H + 0.028 * S, gift1D + 0.028 * S, 0.006 * S, 1, 2.6);
    const rib1X = makeMesh('gift_box_1_ribbon_x', rib1XGeo, matBrass);
    rib1X.position.set(0, gift1H * 0.5 + 0.006 * S, 0);
    gift1Group.add(rib1X);
    rib1XGeo.dispose();

    const rib1ZGeo = makeRoundedBox(gift1W + 0.028 * S, gift1H + 0.032 * S, 0.036 * S, 0.006 * S, 1, 2.6);
    const rib1Z = makeMesh('gift_box_1_ribbon_z', rib1ZGeo, matBrass);
    rib1Z.position.set(0, gift1H * 0.5 + 0.008 * S, 0);
    gift1Group.add(rib1Z);
    rib1ZGeo.dispose();

    for (const sx of [-1, 1]) {
      const bowPts = [
        [0, gift1H + 0.018 * S, 0],
        [sx * 0.052 * S, gift1H + 0.068 * S, 0.018 * S],
        [sx * 0.068 * S, gift1H + 0.038 * S, -0.014 * S],
        [0, gift1H + 0.018 * S, 0]
      ];
      const bowGeo = makeTaperedTube(bowPts, 0.012 * S, 12, 6, { profile: 'ribbon', aspect: 0.45 });
      const bow = makeMesh(`gift_box_1_bow_${sx > 0 ? 'l' : 'r'}`, bowGeo, matBrass);
      gift1Group.add(bow);
      bowGeo.dispose();
    }

    const matGiftTag = makeCanvasDecal('mat_gift_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#2E6F40';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('NOEL', w * 0.5, h * 0.52, w - 28);
    }, { width: 128, height: 64, roughness: 0.45, metalness: 0.04 });
    mountSurfaceDecal('gift_box_1_tag', g1Mesh, matGiftTag, [0.105 * S, 0.052 * S], {
      face: '+z',
      offsetUV: [0.045 * S, -0.025 * S],
      surfaceOffset: 0.0045 * S,
      parent: gift1Group
    });

    // Wrapped Gift Box 2 (Back-Right on Snow Plinth for back_34 richness)
    const gift2W = 0.18 * S;
    const gift2H = 0.15 * S;
    const gift2D = 0.18 * S;
    const gift2R = Math.hypot(gift2W, gift2D) * 0.5;
    const gift2Dist = L.rBot + gift2R + 0.028 * S;
    const gift2Ang = -2.35;
    const gift2Group = makeGroup('holiday_gift_box_2');
    gift2Group.position.set(Math.sin(gift2Ang) * gift2Dist, L.plinthH * 0.68, Math.cos(gift2Ang) * gift2Dist);
    gift2Group.rotation.y = -0.48;
    animGroup.add(gift2Group);

    const g2Geo = makeRoundedBox(gift2W, gift2H, gift2D, 0.014 * S, 2, 2.4);
    const g2Mesh = markNamedPart(makeMesh('gift_box_2_body', g2Geo, matGiftB));
    g2Mesh.position.set(0, gift2H * 0.5, 0);
    gift2Group.add(g2Mesh);
    g2Geo.dispose();

    const rib2Geo = makeRoundedBox(0.030 * S, gift2H + 0.016 * S, gift2D + 0.016 * S, 0.005 * S, 1, 2.6);
    const rib2 = makeMesh('gift_box_2_ribbon', rib2Geo, matStripe);
    rib2.position.set(0, gift2H * 0.5 + 0.002 * S, 0);
    gift2Group.add(rib2);
    rib2Geo.dispose();

    const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    const g2Star = makeMesh('gift_box_2_star', starGeo, matGlow, false);
    g2Star.position.set(0, gift2H + 0.024 * S, 0);
    gift2Group.add(g2Star);
    starGeo.dispose();
  }

  // 8. Standard Sockets & Colliders
  addSocket('hand_r', armROffset, [-0.40 * S, 0.06 * S, 0.10 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('head_top', hatPivot, [0, hatTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'hat', 'vfx_status']
  });
  addSocket('base_gift_slot', animGroup, [L.rBot * 0.95, L.plinthH, L.rBot * 0.85], [0, 0.35, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([botMesh, midMesh, headMesh], {
    name: 'col_snowman_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider(plinthMesh, {
    name: 'col_snowman_plinth',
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