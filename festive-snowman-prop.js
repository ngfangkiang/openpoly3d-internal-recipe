// Asset: festive_snowman_prop | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'festive_snowman_prop',
  name: 'Festive Snowman Prop',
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
  affordances: ['placeable_floor', 'holiday_decor', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['holiday', 'winter', 'snowman', 'festive', 'lantern', 'prop', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of the snowman hat for small birds, snowflakes, or holiday toppers',
    front_entry: 'Front snowdrift clearance point for placing additional gifts or lanterns',
    slot_1: 'Left twig branch hand anchor for holding a broom, candy cane, or sign'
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
    snowmanHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.15,
      max: 2.05,
      step: 0.05
    },
    hatStyle: {
      type: 'select',
      group: 'structure',
      default: 'top_hat',
      options: ['top_hat', 'knit_beanie', 'bucket_hat']
    },
    hasLanternAndGift: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Winter Snowman',
      values: { colorway: 'classic_crimson', accentColor: '', snowmanHeight: 1.55, hatStyle: 'top_hat', hasLanternAndGift: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Cozy Mini Beanie Snowman',
      values: { colorway: 'frost_royal', accentColor: '', snowmanHeight: 1.15, hatStyle: 'knit_beanie', hasLanternAndGift: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Nordic Snowman',
      values: { colorway: 'nordic_pine', accentColor: '', snowmanHeight: 2.05, hatStyle: 'top_hat', hasLanternAndGift: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Lantern Glow Snowman',
      values: { colorway: 'classic_crimson', accentColor: '#FF9E2C', snowmanHeight: 1.60, hatStyle: 'top_hat', hasLanternAndGift: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bucket Hat Frost Snowman',
      values: { colorway: 'nordic_pine', accentColor: '#00E5FF', snowmanHeight: 1.45, hatStyle: 'bucket_hat', hasLanternAndGift: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'holiday_gift_stack',
    'festive_wooden_sled',
    'winter_pine_lamp_post',
    'gingerbread_welcome_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'nordic_pine', 'frost_royal'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const snowmanHeight = clamp(options.snowmanHeight, 1.15, 2.05, 1.55);
  const hatStyle = pick(options.hatStyle, ['top_hat', 'knit_beanie', 'bucket_hat'], 'top_hat');
  const hasLanternAndGift = options.hasLanternAndGift !== undefined ? Boolean(options.hasLanternAndGift) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, snowmanHeight, hatStyle, hasLanternAndGift, nightMode, scale: scaleVal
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
      scarf: '#C93B4B',
      scarfStripe: '#FFF6E5',
      hat: '#2E333B',
      hatBand: '#C93B4B',
      gift: '#2E6F40',
      glow: '#FF9E2C'
    },
    nordic_pine: {
      scarf: '#2E6F40',
      scarfStripe: '#E8D5B7',
      hat: '#4A3728',
      hatBand: '#D4A24C',
      gift: '#C93B4B',
      glow: '#FFAE42'
    },
    frost_royal: {
      scarf: '#2F6FD6',
      scarfStripe: '#EAF4FC',
      hat: '#2B3A52',
      hatBand: '#64B5F6',
      gift: '#7C4DFF',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const hFactor = snowmanHeight / 1.55;
  const H = S * hFactor;

  const rBaseDrift = 0.54 * S;
  const baseDriftH = 0.11 * S;
  const rBot = 0.34 * H;
  const rMid = 0.255 * H;
  const rHead = 0.205 * H;

  const yBotCenter = baseDriftH * 0.42 + rBot * 0.84;
  const yMidCenter = yBotCenter + rBot * 0.86 + rMid * 0.64;
  const yHeadCenter = yMidCenter + rMid * 0.86 + rHead * 0.68;
  const yNeck = yMidCenter + rMid * 0.84;
  const yHatBase = yHeadCenter + rHead * 0.78;
  const hatTopOffset = hatStyle === 'top_hat' ? 0.31 * H : (hatStyle === 'knit_beanie' ? 0.22 * H : 0.24 * H);

  const L = strictLayout({
    S,
    H,
    rBaseDrift,
    baseDriftH,
    rBot,
    rMid,
    rHead,
    yBotCenter,
    yMidCenter,
    yHeadCenter,
    yNeck,
    yHatBase,
    hatTopOffset,
    hatStyle,
    hasLanternAndGift
  });

  const matSnow = makeMat('mat_snow_body', 'primary_surface', {
    color: '#EEF5FB',
    roughness: 0.86,
    metalness: 0.02,
    aoMode: 'cool',
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matSnowDrift = makeMat('mat_snow_drift', 'stone_mineral', {
    color: '#DCEAF7',
    roughness: 0.88,
    metalness: 0.02,
    aoMode: 'cool',
    microKind: 'stone'
  });
  const matScarf = makeMat('mat_scarf_primary', 'cloth_accent', {
    color: pal.scarf,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matScarfStripe = makeMat('mat_scarf_stripe', 'secondary_trim', {
    color: pal.scarfStripe,
    roughness: 0.80,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matHat = makeMat('mat_hat_felt', 'secondary_trim', {
    color: pal.hat,
    roughness: 0.76,
    metalness: 0.04,
    microKind: 'cloth_fold'
  });
  const matHatBand = makeMat('mat_hat_band', 'cloth_accent', {
    color: pal.hatBand,
    roughness: 0.72,
    metalness: 0.03,
    microKind: 'cloth_fold'
  });
  const matTwig = makeMat('mat_twig_wood', 'wood_natural', {
    color: '#6E4726',
    roughness: 0.74,
    metalness: 0.03,
    microKind: 'bark'
  });
  const matSignWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: '#9C6B3F',
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matCarrot = makeMat('mat_carrot_nose', 'organic_skin', {
    color: '#F07828',
    roughness: 0.46,
    metalness: 0.02
  });
  const matBlush = makeMat('mat_cheek_blush', 'organic_skin', {
    color: '#FF8A80',
    roughness: 0.48,
    metalness: 0.02
  });
  const matCoal = makeMat('mat_coal_glossy', 'stone_mineral', {
    color: '#252A32',
    roughness: 0.16,
    metalness: 0.14
  });
  const matEyeShine = makeMat('mat_eye_shine', 'glass_clear', {
    color: '#FFFFFF',
    roughness: 0.08,
    metalness: 0.05
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: '#D4A24C',
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBucketSteel = makeMat('mat_bucket_steel', 'metal_hardware', {
    color: '#9BA8B6',
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matHollyLeaf = makeMat('mat_holly_leaf', 'cloth_accent', {
    color: '#2E6F40',
    roughness: 0.52,
    metalness: 0.02
  });
  const matHollyBerry = makeMat('mat_holly_berry', 'organic_skin', {
    color: '#D93240',
    roughness: 0.18,
    metalness: 0.08
  });
  const matGiftWrap = makeMat('mat_gift_wrap', 'cloth_accent', {
    color: pal.gift,
    roughness: 0.56,
    metalness: 0.04,
    microKind: 'cloth'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scarf_primary) matByName.mat_scarf_primary.color.set(p.scarf);
    if (matByName.mat_scarf_stripe) matByName.mat_scarf_stripe.color.set(p.scarfStripe);
    if (matByName.mat_hat_felt) matByName.mat_hat_felt.color.set(p.hat);
    if (matByName.mat_hat_band) matByName.mat_hat_band.color.set(p.hatBand);
    if (matByName.mat_gift_wrap) matByName.mat_gift_wrap.color.set(p.gift);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
  });

  // 1. Ground Snowdrift Plinth
  const driftGeo = makeSmoothBlob(L.rBaseDrift, {
    wSeg: 18, hSeg: 12, amp: 0.045, freq: 2.6, scaleX: 1.08, scaleY: 0.21, scaleZ: 1.02, seed: 11
  });
  const driftMesh = markNamedPart(makeMesh('snowman_base_drift', driftGeo, matSnowDrift));
  driftMesh.position.set(0, L.baseDriftH * 0.5, 0);
  animGroup.add(driftMesh);
  driftGeo.dispose();

  const moundGeo = makeSmoothBlob(0.18 * S, {
    wSeg: 12, hSeg: 8, amp: 0.06, freq: 3.0, scaleX: 1.25, scaleY: 0.42, scaleZ: 0.95, seed: 23
  });
  const moundL = makeMesh('snow_mound_l', moundGeo, matSnowDrift);
  moundL.position.set(0.32 * S, 0.055 * S, -0.18 * S);
  moundL.rotation.y = 0.45;
  animGroup.add(moundL);
  const moundR = makeMesh('snow_mound_r', moundGeo, matSnowDrift);
  moundR.position.set(-0.34 * S, 0.052 * S, -0.14 * S);
  moundR.rotation.y = -0.6;
  animGroup.add(moundR);
  moundGeo.dispose();

  // 2. Three-Tier Vinyl Snowman Body
  const bodyGroup = makeGroup('snowman_body_group');
  animGroup.add(bodyGroup);

  const botGeo = makeSmoothBlob(L.rBot, {
    wSeg: 20, hSeg: 14, amp: 0.028, freq: 2.4, scaleX: 1.04, scaleY: 0.88, scaleZ: 1.02, seed: 3
  });
  const botMesh = markNamedPart(makeMesh('snowman_lower_body', botGeo, matSnow));
  botMesh.position.set(0, L.yBotCenter, 0);
  bodyGroup.add(botMesh);
  botGeo.dispose();

  const midGeo = makeSmoothBlob(L.rMid, {
    wSeg: 18, hSeg: 14, amp: 0.026, freq: 2.6, scaleX: 1.02, scaleY: 0.90, scaleZ: 1.0, seed: 7
  });
  const midMesh = markNamedPart(makeMesh('snowman_mid_torso', midGeo, matSnow));
  midMesh.position.set(0, L.yMidCenter, 0.008 * H);
  bodyGroup.add(midMesh);
  midGeo.dispose();

  const headGeo = makeSmoothBlob(L.rHead, {
    wSeg: 18, hSeg: 14, amp: 0.02, freq: 2.2, scaleX: 1.02, scaleY: 0.94, scaleZ: 1.0, seed: 13
  });
  const headMesh = markNamedPart(makeMesh('snowman_head', headGeo, matSnow));
  headMesh.position.set(0, L.yHeadCenter, 0.012 * H);
  bodyGroup.add(headMesh);
  headGeo.dispose();

  // 3. Facial Features (Carrot Nose, Glossy Coal Eyes, Blush Cheeks, Coal Smile)
  const carrotLen = 0.145 * H;
  const rCarrotBase = 0.032 * H;
  const carrotGeo = makeLatheProfile([
    [0, 0],
    [rCarrotBase, 0.005 * H],
    [rCarrotBase * 0.92, carrotLen * 0.25],
    [rCarrotBase * 0.70, carrotLen * 0.52],
    [rCarrotBase * 0.44, carrotLen * 0.78],
    [rCarrotBase * 0.16, carrotLen * 0.96],
    [0, carrotLen]
  ], 14);
  const carrotMesh = markNamedPart(makeMesh('snowman_carrot_nose', carrotGeo, matCarrot));
  carrotMesh.position.set(0, L.yHeadCenter - 0.006 * H, 0.012 * H + L.rHead * 0.88);
  carrotMesh.rotation.set(Math.PI * 0.46, 0.04, 0);
  bodyGroup.add(carrotMesh);
  carrotGeo.dispose();

  const rEye = 0.024 * H;
  const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
  const shineGeo = new THREE.SphereGeometry(rEye * 0.34, 8, 6);
  const cheekGeo = new THREE.SphereGeometry(0.028 * H, 10, 8);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const eye = markNamedPart(makeMesh(`snowman_eye_${side}`, eyeGeo, matCoal));
    eye.position.set(sx * 0.072 * H, L.yHeadCenter + 0.044 * H, 0.012 * H + L.rHead * 0.89);
    eye.scale.set(1.0, 1.08, 0.72);
    bodyGroup.add(eye);

    const shine = makeMesh(`snowman_eye_shine_${side}`, shineGeo, matEyeShine, false);
    shine.position.set(sx * 0.072 * H + 0.008 * H, L.yHeadCenter + 0.052 * H, 0.012 * H + L.rHead * 0.965);
    bodyGroup.add(shine);

    const cheek = makeMesh(`snowman_cheek_${side}`, cheekGeo, matBlush, false);
    cheek.position.set(sx * 0.105 * H, L.yHeadCenter - 0.015 * H, 0.012 * H + L.rHead * 0.81);
    cheek.scale.set(1.2, 0.78, 0.45);
    bodyGroup.add(cheek);
  }
  eyeGeo.dispose();
  shineGeo.dispose();
  cheekGeo.dispose();

  const smilePebbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.0135 * H, 0)));
  for (let i = -2; i <= 2; i++) {
    const ang = i * 0.24;
    const px = Math.sin(ang) * 0.095 * H;
    const py = L.yHeadCenter - 0.072 * H + (i * i) * 0.0065 * H;
    const pz = 0.012 * H + Math.sqrt(Math.max(0.001, (L.rHead * 0.93) ** 2 - px * px - (py - L.yHeadCenter) ** 2));
    const pebble = makeMesh(`snowman_smile_${i + 3}`, smilePebbleGeo, matCoal);
    pebble.position.set(px, py, pz);
    pebble.rotation.set(rand() * 0.6, rand() * 0.6, rand() * 0.6);
    bodyGroup.add(pebble);
  }
  smilePebbleGeo.dispose();

  // 4. Coal Coat Buttons (Front & Back Snow Patch Pebbles for 360-degree charm)
  const rButton = 0.026 * H;
  const btnGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(rButton, 0)));
  const btnLevels = [
    { y: L.yMidCenter + 0.075 * H, rBody: L.rMid, yCenter: L.yMidCenter, zShift: 0.008 * H },
    { y: L.yMidCenter - 0.035 * H, rBody: L.rMid, yCenter: L.yMidCenter, zShift: 0.008 * H },
    { y: L.yBotCenter + 0.125 * H, rBody: L.rBot, yCenter: L.yBotCenter, zShift: 0 }
  ];
  btnLevels.forEach((b, idx) => {
    const dy = (b.y - b.yCenter) / 0.90;
    const surfZ = b.zShift + Math.sqrt(Math.max(0.001, b.rBody * b.rBody - dy * dy)) - 0.006 * H;
    const btn = markNamedPart(makeMesh(`snowman_button_${idx + 1}`, btnGeo, matCoal));
    btn.position.set(0, b.y, surfZ);
    btn.scale.set(1.0, 1.0, 0.58);
    btn.rotation.set(0.15 * idx, 0.4 * idx, 0.25 * idx);
    bodyGroup.add(btn);
  });
  btnGeo.dispose();

  // 5. Cozy Knitted Scarf (Neck Ring + Front-Left Tail + Back-Right Tail + Stripes)
  const scarfRingPts = [];
  const rScarfRing = L.rHead * 0.92;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    scarfRingPts.push([
      Math.cos(a) * rScarfRing,
      L.yNeck + Math.sin(a * 2) * 0.012 * H,
      0.01 * H + Math.sin(a) * rScarfRing
    ]);
  }
  const scarfCollarGeo = makeTaperedTube(scarfRingPts, 0.044 * H, 28, 10, {
    closed: true, profile: 'round'
  });
  const scarfCollar = markNamedPart(makeMesh('snowman_scarf_collar', scarfCollarGeo, matScarf));
  bodyGroup.add(scarfCollar);
  scarfCollarGeo.dispose();

  const frontTailPts = [
    [0.10 * H, L.yNeck - 0.01 * H, rScarfRing * 0.85],
    [0.145 * H, L.yNeck - 0.11 * H, L.rMid * 0.96],
    [0.175 * H, L.yNeck - 0.24 * H, L.rMid * 0.99],
    [0.195 * H, L.yNeck - 0.36 * H, L.rMid * 0.88]
  ];
  const frontTailGeo = makeTaperedTube(frontTailPts, [0.044 * H, 0.048 * H, 0.052 * H, 0.055 * H], 14, 8, {
    profile: 'ribbon', aspect: 0.36, normalHint: [0, 0, 1]
  });
  const frontTail = markNamedPart(makeMesh('snowman_scarf_tail_front', frontTailGeo, matScarf));
  bodyGroup.add(frontTail);
  frontTailGeo.dispose();

  const backTailPts = [
    [-0.08 * H, L.yNeck - 0.01 * H, -rScarfRing * 0.88],
    [-0.125 * H, L.yNeck - 0.10 * H, -L.rMid * 0.98],
    [-0.16 * H, L.yNeck - 0.22 * H, -L.rMid * 1.04],
    [-0.19 * H, L.yNeck - 0.30 * H, -L.rMid * 0.96]
  ];
  const backTailGeo = makeTaperedTube(backTailPts, [0.042 * H, 0.046 * H, 0.050 * H, 0.052 * H], 12, 8, {
    profile: 'ribbon', aspect: 0.36, normalHint: [0, 0, -1]
  });
  const backTail = markNamedPart(makeMesh('snowman_scarf_tail_back', backTailGeo, matScarf));
  bodyGroup.add(backTail);
  backTailGeo.dispose();

  const stripeGeo = makeRoundedBox(0.115 * H, 0.022 * H, 0.036 * H, 0.006 * H, 1, 2.4);
  const fStripe = makeMesh('scarf_stripe_front', stripeGeo, matScarfStripe);
  fStripe.position.set(0.184 * H, L.yNeck - 0.295 * H, L.rMid * 0.945);
  fStripe.rotation.set(0.18, 0.22, -0.14);
  bodyGroup.add(fStripe);
  const bStripe = makeMesh('scarf_stripe_back', stripeGeo, matScarfStripe);
  bStripe.position.set(-0.172 * H, L.yNeck - 0.245 * H, -L.rMid * 1.01);
  bStripe.rotation.set(-0.22, -0.25, 0.18);
  bodyGroup.add(bStripe);
  stripeGeo.dispose();

  const tasselGeo = makeRoundedBox(0.016 * H, 0.048 * H, 0.016 * H, 0.005 * H, 1, 2.2);
  for (let t = -1; t <= 1; t++) {
    const ft = makeMesh(`scarf_tassel_f_${t + 2}`, tasselGeo, matScarfStripe);
    ft.position.set(0.195 * H + t * 0.032 * H, L.yNeck - 0.382 * H, L.rMid * 0.87);
    ft.rotation.z = -0.12 + t * 0.08;
    bodyGroup.add(ft);

    const bt = makeMesh(`scarf_tassel_b_${t + 2}`, tasselGeo, matScarfStripe);
    bt.position.set(-0.19 * H + t * 0.03 * H, L.yNeck - 0.322 * H, -L.rMid * 0.95);
    bt.rotation.z = 0.14 + t * 0.08;
    bodyGroup.add(bt);
  }
  tasselGeo.dispose();

  // 6. Branching Twig Arms (+X Left waving up, -X Right holding lantern)
  const leftArmPts = [
    [L.rMid * 0.78, L.yMidCenter + 0.04 * H, 0.02 * H],
    [L.rMid * 1.32, L.yMidCenter + 0.14 * H, 0.06 * H],
    [L.rMid * 1.78, L.yMidCenter + 0.28 * H, 0.10 * H]
  ];
  const leftArmGeo = makeTaperedTube(leftArmPts, [0.026 * H, 0.020 * H, 0.014 * H], 10, 8, { profile: 'round' });
  const leftArm = markNamedPart(makeMesh('snowman_arm_l', leftArmGeo, matTwig));
  bodyGroup.add(leftArm);
  leftArmGeo.dispose();

  const leftTip = leftArmPts[2];
  bodyGroup.add(makeStrutBetween('twig_fork_l_1', leftTip, [leftTip[0] + 0.065 * H, leftTip[1] + 0.075 * H, leftTip[2] + 0.03 * H], [0.012 * H, 0.007 * H], matTwig, { embed: 0.01 * H }));
  bodyGroup.add(makeStrutBetween('twig_fork_l_2', [leftTip[0] - 0.03 * H, leftTip[1] - 0.02 * H, leftTip[2]], [leftTip[0] + 0.045 * H, leftTip[1] - 0.015 * H, leftTip[2] + 0.06 * H], [0.011 * H, 0.006 * H], matTwig, { embed: 0.01 * H }));

  const rightArmPts = [
    [-L.rMid * 0.78, L.yMidCenter + 0.04 * H, 0.02 * H],
    [-L.rMid * 1.38, L.yMidCenter + 0.09 * H, 0.09 * H],
    [-L.rMid * 1.88, L.yMidCenter + 0.16 * H, 0.15 * H]
  ];
  const rightArmGeo = makeTaperedTube(rightArmPts, [0.026 * H, 0.021 * H, 0.015 * H], 10, 8, { profile: 'round' });
  const rightArm = markNamedPart(makeMesh('snowman_arm_r', rightArmGeo, matTwig));
  bodyGroup.add(rightArm);
  rightArmGeo.dispose();

  const rightTip = rightArmPts[2];
  bodyGroup.add(makeStrutBetween('twig_fork_r_1', rightTip, [rightTip[0] - 0.06 * H, rightTip[1] + 0.055 * H, rightTip[2] + 0.035 * H], [0.011 * H, 0.006 * H], matTwig, { embed: 0.01 * H }));
  bodyGroup.add(makeStrutBetween('twig_fork_r_2', [rightTip[0] + 0.02 * H, rightTip[1] - 0.01 * H, rightTip[2]], [rightTip[0] - 0.04 * H, rightTip[1] + 0.01 * H, rightTip[2] + 0.065 * H], [0.010 * H, 0.006 * H], matTwig, { embed: 0.01 * H }));

  // 7. Structure Knob: Headgear Variants (top_hat | knit_beanie | bucket_hat)
  const hatGroup = makeGroup('snowman_hat_group');
  hatGroup.position.set(0.015 * H, L.yHatBase, 0.005 * H);
  hatGroup.rotation.set(-0.07, 0.05, -0.14);
  bodyGroup.add(hatGroup);

  if (hatStyle === 'top_hat') {
    const rBrim = L.rHead * 1.24;
    const rCrownBot = L.rHead * 0.78;
    const rCrownTop = L.rHead * 0.90;
    const hatH = 0.28 * H;
    const topHatGeo = makeLatheProfile([
      [0, -0.015 * H],
      [rBrim * 0.92, -0.015 * H],
      [rBrim, 0.005 * H],
      [rBrim * 0.98, 0.024 * H],
      [rCrownBot, 0.028 * H],
      [rCrownBot * 1.03, hatH * 0.55],
      [rCrownTop, hatH - 0.018 * H],
      [rCrownTop * 0.92, hatH],
      [0, hatH]
    ], 20);
    hatGroup.add(markNamedPart(makeMesh('snowman_top_hat', topHatGeo, matHat)));
    topHatGeo.dispose();

    const bandGeo = makeLatheProfile([
      [0, 0.026 * H],
      [rCrownBot + 0.009 * H, 0.026 * H],
      [rCrownBot + 0.011 * H, 0.088 * H],
      [0, 0.088 * H]
    ], 20);
    hatGroup.add(makeMesh('hat_ribbon_band', bandGeo, matHatBand));
    bandGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * H, 0.056 * H, 0.018 * H, 0.006 * H, 1, 2.8));
    const buckle = makeMesh('hat_brass_buckle', buckleGeo, matBrass);
    buckle.position.set(0, 0.058 * H, rCrownBot + 0.012 * H);
    hatGroup.add(buckle);
    buckleGeo.dispose();
  } else if (hatStyle === 'knit_beanie') {
    const rCuff = L.rHead * 0.96;
    const beanieGeo = makeLatheProfile([
      [0, -0.025 * H],
      [rCuff, -0.025 * H],
      [rCuff * 1.04, 0.015 * H],
      [rCuff * 1.01, 0.058 * H],
      [rCuff * 0.92, 0.062 * H],
      [rCuff * 0.86, 0.125 * H],
      [rCuff * 0.54, 0.178 * H],
      [0, 0.195 * H]
    ], 20);
    hatGroup.add(markNamedPart(makeMesh('snowman_knit_beanie', beanieGeo, matScarf)));
    beanieGeo.dispose();

    const cuffStripeGeo = makeLatheProfile([
      [0, -0.005 * H],
      [rCuff * 1.055, -0.005 * H],
      [rCuff * 1.05, 0.036 * H],
      [0, 0.036 * H]
    ], 20);
    hatGroup.add(makeMesh('beanie_cuff_stripe', cuffStripeGeo, matScarfStripe));
    cuffStripeGeo.dispose();

    const pomGeo = makeSmoothBlob(0.062 * H, { wSeg: 12, hSeg: 10, amp: 0.11, freq: 4.5, seed: 31 });
    const pom = markNamedPart(makeMesh('beanie_pom_pom', pomGeo, matScarfStripe));
    pom.position.set(0, 0.21 * H, -0.015 * H);
    hatGroup.add(pom);
    pomGeo.dispose();
  } else {
    const rBucketBot = L.rHead * 0.88;
    const rBucketTop = L.rHead * 0.68;
    const bucketH = 0.22 * H;
    const bucketGeo = makeLatheProfile([
      [0, -0.02 * H],
      [rBucketBot * 1.08, -0.02 * H],
      [rBucketBot * 1.08, 0.008 * H],
      [rBucketBot, 0.012 * H],
      [rBucketTop, bucketH - 0.012 * H],
      [rBucketTop * 0.94, bucketH],
      [0, bucketH]
    ], 18);
    hatGroup.add(markNamedPart(makeMesh('snowman_bucket_hat', bucketGeo, matBucketSteel)));
    bucketGeo.dispose();

    const bailPts = [];
    for (let i = 0; i <= 10; i++) {
      const a = (i / 10) * Math.PI;
      bailPts.push([
        Math.cos(a) * (rBucketBot * 1.02),
        0.04 * H + Math.sin(a) * 0.12 * H,
        -0.02 * H - Math.sin(a) * 0.06 * H
      ]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.008 * H, 12, 6, { profile: 'round' });
    hatGroup.add(makeMesh('bucket_wire_handle', bailGeo, matBrass));
    bailGeo.dispose();

    const snowCapGeo = makeSmoothBlob(rBucketTop * 0.86, { wSeg: 12, hSeg: 8, amp: 0.08, freq: 3.2, scaleY: 0.35, seed: 41 });
    const snowCap = makeMesh('bucket_snow_cap', snowCapGeo, matSnow);
    snowCap.position.set(0, bucketH + 0.012 * H, 0);
    hatGroup.add(snowCap);
    snowCapGeo.dispose();
  }

  // Asymmetric Holly Sprig & Glossy Berries on Hat
  const leafGeo = makeRoundedBox(0.058 * H, 0.012 * H, 0.028 * H, 0.005 * H, 1, 2.4);
  const hollyBaseX = L.rHead * 0.74;
  const hollyBaseZ = L.rHead * 0.44;
  for (const [idx, yaw, roll] of [[1, 0.45, 0.35], [2, -0.35, -0.25]]) {
    const leaf = makeMesh(`hat_holly_leaf_${idx}`, leafGeo, matHollyLeaf);
    leaf.position.set(hollyBaseX + 0.015 * H * idx, 0.055 * H, hollyBaseZ);
    leaf.rotation.set(0.25, yaw, roll);
    hatGroup.add(leaf);
  }
  leafGeo.dispose();

  const berryGeo = new THREE.SphereGeometry(0.015 * H, 8, 6);
  for (const [bi, bx, by, bz] of [[1, 0, 0.01, 0.01], [2, 0.02, -0.005, 0.005], [3, -0.015, -0.008, 0.015]]) {
    const berry = makeMesh(`hat_holly_berry_${bi}`, berryGeo, matHollyBerry);
    berry.position.set(hollyBaseX + bx * H, 0.058 * H + by * H, hollyBaseZ + bz * H);
    hatGroup.add(berry);
  }
  berryGeo.dispose();

  // 8. Festive Wooden Welcome Plaque (Ground-Embedded Right-Front Stake + Canvas Decal)
  const signStakeX = -L.rBot - 0.14 * S;
  const signStakeZ = 0.24 * S;
  const stakeH = 0.34 * S;
  const stakeGeo = makeRoundedBox(0.048 * S, stakeH, 0.048 * S, 0.008 * S, 1, 2.4);
  const stakeMesh = makeMesh('sign_wood_stake', stakeGeo, matTwig);
  stakeMesh.position.set(signStakeX, stakeH * 0.5, signStakeZ);
  stakeMesh.rotation.set(0.04, 0.28, 0.05);
  animGroup.add(stakeMesh);
  stakeGeo.dispose();

  const boardW = 0.30 * S;
  const boardH = 0.14 * S;
  const boardD = 0.032 * S;
  const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(boardW, boardH, boardD, 0.009 * S, 1, 2.5));
  const boardMesh = markNamedPart(makeMesh('snowman_sign_board', boardGeo, matSignWood));
  boardMesh.position.set(signStakeX, stakeH - 0.03 * S, signStakeZ + 0.016 * S);
  boardMesh.rotation.set(0.02, 0.28, -0.04);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_winter_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5B3A1E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8D5B7';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WINTER', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.04 });
  mountSurfaceDecal('sign_winter_decal', boardMesh, matSignDecal, [boardW * 0.88, boardH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Structure Knob: Hanging Brass Winter Lantern + Wrapped Holiday Gift Box
  if (hasLanternAndGift) {
    const hookX = rightTip[0] + 0.03 * H;
    const hookY = rightTip[1] - 0.01 * H;
    const hookZ = rightTip[2];

    const hookRing = makeMesh('lantern_hook_ring', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 12), matBrass);
    hookRing.position.set(hookX, hookY - 0.018 * S, hookZ);
    animGroup.add(hookRing);

    const lanternTopY = hookY - 0.085 * S;
    animGroup.add(makeStrutBetween('lantern_chain_link', [hookX, hookY - 0.028 * S, hookZ], [hookX, lanternTopY + 0.015 * S, hookZ], 0.0065 * S, matBrass, { embed: 0.008 * S }));

    const lanternGroup = makeGroup('winter_lantern_group');
    lanternGroup.position.set(hookX, lanternTopY, hookZ);
    animGroup.add(lanternGroup);

    const rLantern = 0.068 * S;
    const lanternH = 0.145 * S;
    const roofGeo = makeLatheProfile([
      [0, 0.045 * S],
      [0.018 * S, 0.035 * S],
      [rLantern * 0.52, 0.022 * S],
      [rLantern * 1.18, 0.0],
      [rLantern * 1.12, -0.014 * S],
      [0, -0.014 * S]
    ], 12);
    lanternGroup.add(markNamedPart(makeMesh('lantern_brass_roof', roofGeo, matBrass)));
    roofGeo.dispose();

    const baseGeo = makeLatheProfile([
      [0, -lanternH],
      [rLantern * 0.96, -lanternH],
      [rLantern * 1.06, -lanternH - 0.016 * S],
      [rLantern * 0.72, -lanternH - 0.032 * S],
      [0, -lanternH - 0.032 * S]
    ], 12);
    lanternGroup.add(makeMesh('lantern_brass_base', baseGeo, matBrass));
    baseGeo.dispose();

    const glassGeo = new THREE.CylinderGeometry(rLantern * 0.86, rLantern * 0.78, lanternH - 0.012 * S, 12, 1, false);
    const glassMesh = markNamedPart(makeMesh('lantern_glass_body', glassGeo, matGlass, false));
    glassMesh.position.set(0, -lanternH * 0.5 - 0.005 * S, 0);
    lanternGroup.add(glassMesh);
    glassGeo.dispose();

    for (let m = 0; m < 4; m++) {
      const a = (m / 4) * Math.PI * 2 + Math.PI * 0.25;
      const mx = Math.cos(a) * rLantern * 0.94;
      const mz = Math.sin(a) * rLantern * 0.94;
      lanternGroup.add(makeStrutBetween(`lantern_mullion_${m + 1}`, [mx, -0.006 * S, mz], [mx * 0.92, -lanternH - 0.004 * S, mz * 0.92], 0.006 * S, matBrass, { embed: 0.008 * S }));
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lanternGroup, [0, -lanternH * 0.54, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.8 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const coreMesh = markNamedPart(makeMesh('beacon_core', coreGeo, matLanternCore, false));
    coreMesh.scale.set(0.85, 1.35, 0.85);
    corePivot.add(coreMesh);
    coreGeo.dispose();

    // Wrapped Holiday Gift Box (Sum-of-Radii spaced cleanly outside lower snowball)
    const giftW = 0.22 * S;
    const giftH = 0.19 * S;
    const giftD = 0.22 * S;
    const giftHalfDiag = Math.hypot(giftW, giftD) * 0.5;
    const giftDist = L.rBot + giftHalfDiag + 0.025 * S;
    const giftAng = 0.68;
    const gx = Math.sin(giftAng) * giftDist;
    const gz = Math.cos(giftAng) * giftDist;

    const giftGroup = makeGroup('holiday_gift_box_group');
    giftGroup.position.set(gx, 0.022 * S, gz);
    giftGroup.rotation.y = -0.34;
    animGroup.add(giftGroup);

    const giftBoxGeo = makeRoundedBox(giftW, giftH, giftD, 0.014 * S, 1, 2.5);
    const giftBox = markNamedPart(makeMesh('holiday_gift_box', giftBoxGeo, matGiftWrap));
    giftBox.position.set(0, giftH * 0.5, 0);
    giftGroup.add(giftBox);
    giftBoxGeo.dispose();

    const giftLidGeo = makeRoundedBox(giftW + 0.022 * S, 0.044 * S, giftD + 0.022 * S, 0.010 * S, 1, 2.6);
    const giftLid = makeMesh('holiday_gift_lid', giftLidGeo, matGiftWrap);
    giftLid.position.set(0, giftH + 0.014 * S, 0);
    giftGroup.add(giftLid);
    giftLidGeo.dispose();

    const ribXGeo = makeRoundedBox(giftW + 0.036 * S, giftH + 0.046 * S, 0.034 * S, 0.005 * S, 1, 2.4);
    const ribX = makeMesh('gift_ribbon_x', ribXGeo, matBrass);
    ribX.position.set(0, giftH * 0.5 + 0.018 * S, 0);
    giftGroup.add(ribX);
    ribXGeo.dispose();

    const ribZGeo = makeRoundedBox(0.034 * S, giftH + 0.052 * S, giftD + 0.040 * S, 0.005 * S, 1, 2.4);
    const ribZ = makeMesh('gift_ribbon_z', ribZGeo, matBrass);
    ribZ.position.set(0, giftH * 0.5 + 0.020 * S, 0);
    giftGroup.add(ribZ);
    ribZGeo.dispose();

    for (const [bSide, sgn] of [['l', 1], ['r', -1]]) {
      const bowPts = [
        [0, giftH + 0.04 * S, 0],
        [sgn * 0.052 * S, giftH + 0.088 * S, 0.018 * S],
        [sgn * 0.072 * S, giftH + 0.058 * S, 0],
        [0, giftH + 0.04 * S, 0]
      ];
      const bowGeo = makeTaperedTube(bowPts, 0.014 * S, 10, 6, { profile: 'ribbon', aspect: 0.45 });
      giftGroup.add(makeMesh(`gift_bow_${bSide}`, bowGeo, matBrass));
      bowGeo.dispose();
    }
  }

  // 10. Standard Sockets & Colliders
  addSocket('top_stack', hatGroup, [0, L.hatTopOffset, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rBot + 0.36 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [leftTip[0], leftTip[1], leftTip[2]], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(bodyGroup, {
    name: 'col_snowman_body',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(driftMesh, {
    name: 'col_snowman_base',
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