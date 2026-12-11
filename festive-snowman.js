// Asset: festive_snowman | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'festive_snowman',
  name: 'Festive Holiday Snowman',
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
  affordances: ['placeable_floor', 'holiday_decor', 'night_light_source', 'customizable_colorway'],
  sceneTags: ['holiday', 'winter', 'snowman', 'festive', 'snow', 'lantern', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of head or hat for mounting toppers, birds, or winter VFX',
    front_entry: 'Front snow drift apron for placing gift boxes or holiday props',
    slot_1: 'Left branch hook point for hanging lanterns or seasonal ornaments'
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
      min: 1.20,
      max: 1.95,
      step: 0.05
    },
    hatStyle: {
      type: 'select',
      group: 'structure',
      default: 'top_hat',
      options: ['top_hat', 'knit_beanie', 'none']
    },
    hasLantern: {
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
      values: { colorway: 'classic_crimson', accentColor: '', snowmanHeight: 1.55, hatStyle: 'top_hat', hasLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Cozy Beanie Snowman',
      values: { colorway: 'nordic_pine', accentColor: '', snowmanHeight: 1.20, hatStyle: 'knit_beanie', hasLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Royal Snowman',
      values: { colorway: 'frost_royal', accentColor: '', snowmanHeight: 1.90, hatStyle: 'top_hat', hasLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern Glow Evening',
      values: { colorway: 'classic_crimson', accentColor: '#FF9E2C', snowmanHeight: 1.60, hatStyle: 'top_hat', hasLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Crown Lantern Keeper',
      values: { colorway: 'nordic_pine', accentColor: '#00E5FF', snowmanHeight: 1.45, hatStyle: 'none', hasLantern: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'holiday_gift_stack',
    'festive_pine_tree',
    'wooden_winter_sled',
    'brass_snow_lantern_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'nordic_pine', 'frost_royal'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const snowmanHeight = clamp(options.snowmanHeight, 1.20, 1.95, 1.55);
  const hatStyle = pick(options.hatStyle, ['top_hat', 'knit_beanie', 'none'], 'top_hat');
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, snowmanHeight, hatStyle, hasLantern, nightMode, scale: scaleVal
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
    classic_crimson: { cloth: '#C93B4B', stripe: '#FFF6E5', hat: '#2A3038', brass: '#D4A24C', flame: '#FF9E2C' },
    nordic_pine:     { cloth: '#2E6F40', stripe: '#F5E6CA', hat: '#3C332B', brass: '#C99646', flame: '#FFB347' },
    frost_royal:     { cloth: '#2F6FD6', stripe: '#EAF4FF', hat: '#253142', brass: '#D8B15C', flame: '#5CE1FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal * (snowmanHeight / 1.55);
  const driftH = 0.085 * S;
  const rBot = 0.38 * S;
  const rMid = 0.285 * S;
  const rHead = 0.215 * S;
  const rDrift = rBot * 1.46;
  const yBot = driftH * 0.62 + rBot * 0.84;
  const yMid = yBot + rBot * 0.78 + rMid * 0.72;
  const yNeck = yMid + rMid * 0.76;
  const yHead = yNeck + rHead * 0.78;
  const rEye = 0.025 * S;
  const rBtn = 0.032 * S;
  const rBrim = rHead * 1.44;
  const rCrown = rHead * 0.88;
  const hatH = 0.28 * S;
  const rLantern = 0.072 * S;
  const lanternH = 0.175 * S;

  const L = strictLayout({
    S, driftH, rBot, rMid, rHead, rDrift,
    yBot, yMid, yNeck, yHead,
    rEye, rBtn, rBrim, rCrown, hatH,
    rLantern, lanternH
  });

  const matSnow = makeMat('mat_snow_body', 'primary_surface', {
    color: '#EEF5FB', roughness: 0.86, metalness: 0.0,
    aoMode: 'cool', microTexture: true, microKind: 'stone', normalScale: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matDrift = makeMat('mat_snow_drift', 'stone_mineral', {
    color: '#DFECF7', roughness: 0.90, metalness: 0.0,
    aoMode: 'cool', microTexture: true, microKind: 'stone', normalScale: 0.26
  });
  const matCloth = makeMat('mat_scarf_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.45
  });
  const matStripe = makeMat('mat_scarf_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.35
  });
  const matHat = makeMat('mat_hat_felt', 'secondary_trim', {
    color: pal.hat, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth', normalScale: 0.35
  });
  const matWood = makeMat('mat_twig_wood', 'wood_natural', {
    color: '#6E4726', roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'bark', normalScale: 0.55
  });
  const matSignWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: '#9C6B3F', roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.40
  });
  const matCarrot = makeMat('mat_carrot_nose', 'organic_skin', {
    color: '#EB6E24', roughness: 0.46, metalness: 0.02,
    microTexture: true, microKind: 'bark', normalScale: 0.20
  });
  const matBlush = makeMat('mat_cheek_blush', 'organic_skin', {
    color: '#FF9A92', roughness: 0.52, metalness: 0.0
  });
  const matCoal = makeMat('mat_coal_gloss', 'metal_hardware', {
    color: '#23272E', roughness: 0.16, metalness: 0.12, hdrMetalness: 0.22
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHollyLeaf = makeMat('mat_holly_leaf', 'cloth_accent', {
    color: '#2E6F40', roughness: 0.48, metalness: 0.02
  });
  const matBerry = makeMat('mat_holly_berry', 'secondary_trim', {
    color: '#D63344', roughness: 0.18, metalness: 0.06
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF2CC', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_scarf_cloth) matByName.mat_scarf_cloth.color.set(p.cloth);
    if (matByName.mat_scarf_stripe) matByName.mat_scarf_stripe.color.set(p.stripe);
    if (matByName.mat_hat_felt) matByName.mat_hat_felt.color.set(p.hat);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.65);
    }
  });

  // 1. Snow Drift Plinth & Ground Snowballs
  const driftGeo = makeLatheProfile([
    [0, 0],
    [L.rDrift, 0],
    [L.rDrift * 0.96, L.driftH * 0.38],
    [L.rDrift * 0.78, L.driftH * 0.82],
    [L.rDrift * 0.42, L.driftH],
    [0, L.driftH * 0.98]
  ], 24, [1.04, 1.0, 0.96]);
  const driftMesh = markNamedPart(makeMesh('snow_drift_base', driftGeo, matDrift));
  animGroup.add(driftMesh);
  driftGeo.dispose();

  const moundSpecs = [
    ['snow_mound_fl',  0.34 * S, 0.036 * S,  0.29 * S, 0.075 * S, 1.15, 0.72, 1.05],
    ['snow_mound_br', -0.35 * S, 0.042 * S, -0.26 * S, 0.088 * S, 1.20, 0.75, 0.95],
    ['snow_mound_bl',  0.26 * S, 0.030 * S, -0.34 * S, 0.064 * S, 1.05, 0.70, 1.12]
  ];
  for (const [mIdx, [mName, mx, my, mz, mr, sx, sy, sz]] of moundSpecs.entries()) {
    const mGeo = makeSmoothBlob(mr, { wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 11 + mIdx });
    const mMesh = makeMesh(mName, mGeo, matSnow);
    mMesh.position.set(mx, my, mz);
    animGroup.add(mMesh);
    mGeo.dispose();
  }

  // 2. Three-Tier Sculpted Snowball Body
  const botGeo = makeSmoothBlob(L.rBot, { wSeg: 18, hSeg: 14, amp: 0.032, freq: 2.2, scaleX: 1.04, scaleY: 0.88, scaleZ: 1.02, seed: 3 });
  const botMesh = markNamedPart(makeMesh('snowman_tier_bottom', botGeo, matSnow));
  botMesh.position.set(0, L.yBot, 0);
  animGroup.add(botMesh);
  botGeo.dispose();

  const midGeo = makeSmoothBlob(L.rMid, { wSeg: 16, hSeg: 12, amp: 0.030, freq: 2.4, scaleX: 1.03, scaleY: 0.90, scaleZ: 1.00, seed: 7 });
  const midMesh = markNamedPart(makeMesh('snowman_tier_mid', midGeo, matSnow));
  midMesh.position.set(0, L.yMid, 0);
  animGroup.add(midMesh);
  midGeo.dispose();

  const headGeo = makeSmoothBlob(L.rHead, { wSeg: 16, hSeg: 12, amp: 0.022, freq: 2.5, scaleX: 1.02, scaleY: 0.94, scaleZ: 1.00, seed: 13 });
  const headMesh = markNamedPart(makeMesh('snowman_head', headGeo, matSnow));
  headMesh.position.set(0, L.yHead, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  // 3. Facial Features: Carrot Nose, Glossy Coal Eyes, Blush Cheeks, Coal Smile
  const carrotGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0.008 * S],
    [0.029 * S, 0.045 * S],
    [0.021 * S, 0.105 * S],
    [0.011 * S, 0.165 * S],
    [0, 0.195 * S]
  ], 12);
  const carrotMesh = markNamedPart(makeMesh('snowman_carrot_nose', carrotGeo, matCarrot));
  carrotMesh.position.set(0, L.yHead - 0.010 * S, L.rHead * 0.82);
  carrotMesh.rotation.set(Math.PI * 0.47, 0.04, 0);
  animGroup.add(carrotMesh);
  carrotGeo.dispose();

  const eyeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rEye, 1)));
  const glintGeo = new THREE.SphereGeometry(L.rEye * 0.28, 6, 6);
  const blushGeo = makeSmoothBlob(0.030 * S, { wSeg: 8, hSeg: 6, amp: 0.02, freq: 2.0, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.45, seed: 21 });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eye = markNamedPart(makeMesh(`snowman_eye_${tag}`, eyeGeo, matCoal));
    eye.position.set(sx * 0.072 * S, L.yHead + 0.045 * S, L.rHead * 0.89);
    eye.rotation.set(0.2 * sx, 0.3, 0.15);
    animGroup.add(eye);

    const glint = makeMesh(`snowman_eye_glint_${tag}`, glintGeo, matSnow, false);
    glint.position.set(sx * 0.072 * S + 0.008 * S, L.yHead + 0.053 * S, L.rHead * 0.89 + L.rEye * 0.78);
    animGroup.add(glint);

    const blush = makeMesh(`snowman_cheek_${tag}`, blushGeo, matBlush, false);
    blush.position.set(sx * 0.115 * S, L.yHead - 0.015 * S, L.rHead * 0.83);
    blush.rotation.y = sx * 0.48;
    animGroup.add(blush);
  }
  eyeGeo.dispose();
  glintGeo.dispose();
  blushGeo.dispose();

  const smileGeo = makeFaceted(new THREE.IcosahedronGeometry(0.014 * S, 0));
  for (let i = 0; i < 5; i++) {
    const u = (i - 2) / 2;
    const ang = u * 0.42;
    const sx = Math.sin(ang) * L.rHead * 0.90;
    const sy = L.yHead - 0.088 * S + u * u * 0.028 * S;
    const sz = Math.cos(ang) * L.rHead * 0.90;
    const pebble = makeMesh(`snowman_smile_${i + 1}`, smileGeo, matCoal);
    pebble.position.set(sx, sy, sz);
    pebble.rotation.set(rand() * 0.5, rand() * 0.5, rand() * 0.5);
    animGroup.add(pebble);
  }
  smileGeo.dispose();

  // 4. Torso Coal Buttons
  const btnGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rBtn, 1)));
  const btnHeights = [
    [1, L.yMid + 0.075 * S, L.rMid * 0.94],
    [2, L.yMid - 0.045 * S, L.rMid * 0.97],
    [3, L.yBot + 0.145 * S, L.rBot * 0.90]
  ];
  for (const [bIdx, by, bz] of btnHeights) {
    const btn = markNamedPart(makeMesh(`snowman_button_${bIdx}`, btnGeo, matCoal));
    btn.position.set((rand() - 0.5) * 0.012 * S, by, bz);
    btn.scale.set(1.0, 1.0, 0.65);
    btn.rotation.set((rand() - 0.5) * 0.2, (rand() - 0.5) * 0.25, (rand() - 0.5) * 0.2);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // 5. Knitted Scarf Collar + Front Asymmetric Drape + Back-3/4 Trailing Tail
  const scarfRingPts = [];
  const rScarf = L.rHead * 0.98;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    scarfRingPts.push([Math.cos(a) * rScarf, L.yNeck + Math.sin(a * 2) * 0.008 * S, Math.sin(a) * rScarf]);
  }
  const scarfCollarGeo = makeTaperedTube(scarfRingPts, 0.048 * S, 24, 10, { closed: true, profile: 'round' });
  const scarfCollar = markNamedPart(makeMesh('scarf_collar', scarfCollarGeo, matCloth));
  animGroup.add(scarfCollar);
  scarfCollarGeo.dispose();

  const scarfStripeRingPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    scarfStripeRingPts.push([Math.cos(a) * (rScarf + 0.010 * S), L.yNeck + 0.022 * S, Math.sin(a) * (rScarf + 0.010 * S)]);
  }
  const scarfStripeGeo = makeTaperedTube(scarfStripeRingPts, 0.014 * S, 24, 8, { closed: true });
  animGroup.add(makeMesh('scarf_collar_stripe', scarfStripeGeo, matStripe));
  scarfStripeGeo.dispose();

  const frontTailPts = [
    [0.105 * S, L.yNeck - 0.005 * S, L.rHead * 0.92],
    [0.145 * S, L.yMid + 0.115 * S, L.rMid * 0.94],
    [0.165 * S, L.yMid - 0.025 * S, L.rMid * 1.04],
    [0.185 * S, L.yMid - 0.155 * S, L.rMid * 1.00]
  ];
  const frontTailGeo = makeTaperedTube(frontTailPts, [0.042 * S, 0.046 * S, 0.050 * S, 0.052 * S], 14, 8, {
    profile: 'strap', aspect: 0.34, normalHint: [0, 0, 1]
  });
  const frontTail = markNamedPart(makeMesh('scarf_front_tail', frontTailGeo, matCloth));
  animGroup.add(frontTail);
  frontTailGeo.dispose();

  const frontBandGeo = makeRoundedBox(0.098 * S, 0.026 * S, 0.036 * S, 0.008 * S, 1, 2.6);
  const frontBand = makeMesh('scarf_front_stripe', frontBandGeo, matStripe);
  frontBand.position.set(0.178 * S, L.yMid - 0.112 * S, L.rMid * 1.02);
  frontBand.rotation.set(0.14, 0.18, 0.12);
  animGroup.add(frontBand);
  frontBandGeo.dispose();

  const backTailPts = [
    [-0.085 * S, L.yNeck - 0.010 * S, -L.rHead * 0.92],
    [-0.125 * S, L.yMid + 0.085 * S, -L.rMid * 0.96],
    [-0.145 * S, L.yMid - 0.065 * S, -L.rMid * 1.04]
  ];
  const backTailGeo = makeTaperedTube(backTailPts, [0.038 * S, 0.044 * S, 0.048 * S], 12, 8, {
    profile: 'strap', aspect: 0.34, normalHint: [0, 0, -1]
  });
  const backTail = markNamedPart(makeMesh('scarf_back_tail', backTailGeo, matCloth));
  animGroup.add(backTail);
  backTailGeo.dispose();

  const tasselGeo = makeLatheProfile([[0, 0], [0.010 * S, 0.012 * S], [0.007 * S, 0.052 * S], [0, 0.058 * S]], 6);
  for (let i = 0; i < 3; i++) {
    const tx = 0.155 * S + i * 0.030 * S;
    const tMesh = makeMesh(`scarf_fringe_f_${i + 1}`, tasselGeo, matStripe);
    tMesh.position.set(tx, L.yMid - 0.212 * S, L.rMid * 0.99);
    tMesh.rotation.z = (i - 1) * 0.12;
    animGroup.add(tMesh);
  }
  for (let i = 0; i < 2; i++) {
    const tx = -0.160 * S + i * 0.032 * S;
    const tMesh = makeMesh(`scarf_fringe_b_${i + 1}`, tasselGeo, matStripe);
    tMesh.position.set(tx, L.yMid - 0.120 * S, -L.rMid * 1.03);
    tMesh.rotation.z = (i - 0.5) * 0.14;
    animGroup.add(tMesh);
  }
  tasselGeo.dispose();

  // 6. Branching Twig Arms (Left holds Lantern/Hook, Right waves)
  const armLPts = [
    [L.rMid * 0.72, L.yMid + 0.065 * S, 0.01 * S],
    [L.rMid + 0.14 * S, L.yMid + 0.105 * S, 0.05 * S],
    [L.rMid + 0.31 * S, L.yMid + 0.095 * S, 0.09 * S],
    [L.rMid + 0.42 * S, L.yMid + 0.125 * S, 0.11 * S]
  ];
  const armLGeo = makeTaperedTube(armLPts, [0.028 * S, 0.022 * S, 0.017 * S, 0.012 * S], 12, 8);
  const armLMesh = markNamedPart(makeMesh('twig_arm_l', armLGeo, matWood));
  animGroup.add(armLMesh);
  armLGeo.dispose();

  const twigL1Geo = makeTaperedTube([
    [L.rMid + 0.29 * S, L.yMid + 0.096 * S, 0.088 * S],
    [L.rMid + 0.36 * S, L.yMid + 0.175 * S, 0.105 * S]
  ], [0.012 * S, 0.006 * S], 6, 6);
  animGroup.add(makeMesh('twig_finger_l1', twigL1Geo, matWood));
  twigL1Geo.dispose();

  const twigL2Geo = makeTaperedTube([
    [L.rMid + 0.34 * S, L.yMid + 0.104 * S, 0.096 * S],
    [L.rMid + 0.43 * S, L.yMid + 0.062 * S, 0.135 * S]
  ], [0.010 * S, 0.005 * S], 6, 6);
  animGroup.add(makeMesh('twig_finger_l2', twigL2Geo, matWood));
  twigL2Geo.dispose();

  const armRPts = [
    [-L.rMid * 0.72, L.yMid + 0.065 * S, 0.01 * S],
    [-(L.rMid + 0.14 * S), L.yMid + 0.135 * S, 0.03 * S],
    [-(L.rMid + 0.28 * S), L.yMid + 0.255 * S, 0.06 * S],
    [-(L.rMid + 0.36 * S), L.yMid + 0.345 * S, 0.08 * S]
  ];
  const armRGeo = makeTaperedTube(armRPts, [0.028 * S, 0.021 * S, 0.016 * S, 0.011 * S], 12, 8);
  const armRMesh = markNamedPart(makeMesh('twig_arm_r', armRGeo, matWood));
  animGroup.add(armRMesh);
  armRGeo.dispose();

  const twigR1Geo = makeTaperedTube([
    [-(L.rMid + 0.26 * S), L.yMid + 0.240 * S, 0.055 * S],
    [-(L.rMid + 0.23 * S), L.yMid + 0.345 * S, 0.075 * S]
  ], [0.011 * S, 0.005 * S], 6, 6);
  animGroup.add(makeMesh('twig_finger_r1', twigR1Geo, matWood));
  twigR1Geo.dispose();

  const twigR2Geo = makeTaperedTube([
    [-(L.rMid + 0.30 * S), L.yMid + 0.275 * S, 0.065 * S],
    [-(L.rMid + 0.41 * S), L.yMid + 0.295 * S, 0.095 * S]
  ], [0.010 * S, 0.005 * S], 6, 6);
  animGroup.add(makeMesh('twig_finger_r2', twigR2Geo, matWood));
  twigR2Geo.dispose();

  // 7. Optional Hanging Brass Lantern on Left Twig Arm
  const hookPos = [L.rMid + 0.35 * S, L.yMid + 0.098 * S, 0.098 * S];
  if (hasLantern) {
    const lanternGroup = makeGroup('festive_lantern');
    lanternGroup.position.set(hookPos[0], hookPos[1] - 0.024 * S, hookPos[2]);
    animGroup.add(lanternGroup);

    const bailRing = makeMesh('lantern_bail_ring', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 14), matBrass);
    bailRing.position.set(0, 0.012 * S, 0);
    lanternGroup.add(bailRing);

    const capTopY = -0.008 * S;
    const capGeo = makeLatheProfile([
      [0, capTopY - 0.048 * S],
      [L.rLantern * 1.15, capTopY - 0.048 * S],
      [L.rLantern * 1.05, capTopY - 0.024 * S],
      [L.rLantern * 0.45, capTopY],
      [0, capTopY + 0.008 * S]
    ], 12);
    lanternGroup.add(markNamedPart(makeMesh('lantern_cap', capGeo, matBrass)));
    capGeo.dispose();

    const baseBotY = capTopY - 0.048 * S - L.lanternH;
    const baseGeo = makeLatheProfile([
      [0, baseBotY - 0.022 * S],
      [L.rLantern * 0.86, baseBotY - 0.022 * S],
      [L.rLantern * 1.08, baseBotY],
      [L.rLantern * 0.96, baseBotY + 0.018 * S],
      [0, baseBotY + 0.018 * S]
    ], 12);
    lanternGroup.add(markNamedPart(makeMesh('lantern_base', baseGeo, matBrass)));
    baseGeo.dispose();

    const glassGeo = new THREE.CylinderGeometry(L.rLantern * 0.80, L.rLantern * 0.74, L.lanternH, 12, 1, false);
    const glassMesh = markNamedPart(makeMesh('lantern_glass', glassGeo, matGlass, false));
    glassMesh.position.set(0, baseBotY + L.lanternH * 0.5, 0);
    lanternGroup.add(glassMesh);
    glassGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const sx = Math.cos(a) * L.rLantern * 0.92;
      const sz = Math.sin(a) * L.rLantern * 0.92;
      makeStrutBetween(
        `lantern_cage_post_${i + 1}`,
        [sx, baseBotY + 0.004 * S, sz],
        [sx, capTopY - 0.042 * S, sz],
        0.007 * S,
        matBrass,
        { embed: 0.010 * S, radialSeg: 6, parent: lanternGroup }
      );
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lanternGroup, [0, baseBotY + L.lanternH * 0.48, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.2 }
    }));
    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
    flameMesh.scale.set(0.75, 1.35, 0.75);
    corePivot.add(flameMesh);
    flameGeo.dispose();
  }

  // 8. Headwear (`top_hat` | `knit_beanie` | `none`)
  let crownTopY = L.yHead + L.rHead * 0.94;
  const hollyLeafPts = [
    [0, 0], [0.022 * S, 0.018 * S], [0.015 * S, 0.036 * S],
    [0.028 * S, 0.056 * S], [0, 0.078 * S],
    [-0.028 * S, 0.056 * S], [-0.015 * S, 0.036 * S], [-0.022 * S, 0.018 * S]
  ];
  const hollyLeafGeo = makeBeveledExtrude(hollyLeafPts, 0.008 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
  const berryGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);

  if (hatStyle === 'top_hat') {
    const hatGroup = makeGroup('snowman_top_hat');
    hatGroup.position.set(-0.015 * S, L.yHead + L.rHead * 0.74, -0.008 * S);
    hatGroup.rotation.set(-0.08, 0, 0.13);
    animGroup.add(hatGroup);

    const brimGeo = makeLatheProfile([
      [0, 0],
      [L.rBrim, 0],
      [L.rBrim * 1.02, 0.014 * S],
      [L.rBrim * 0.96, 0.028 * S],
      [L.rCrown * 0.95, 0.030 * S],
      [0, 0.026 * S]
    ], 22);
    hatGroup.add(markNamedPart(makeMesh('hat_brim', brimGeo, matHat)));
    brimGeo.dispose();

    const crownGeo = makeLatheProfile([
      [0, 0.020 * S],
      [L.rCrown * 0.94, 0.020 * S],
      [L.rCrown * 0.98, L.hatH * 0.45],
      [L.rCrown * 1.12, L.hatH],
      [L.rCrown * 1.06, L.hatH + 0.014 * S],
      [0, L.hatH + 0.016 * S]
    ], 22);
    hatGroup.add(markNamedPart(makeMesh('hat_crown', crownGeo, matHat)));
    crownGeo.dispose();

    const ribbonGeo = makeLatheProfile([
      [L.rCrown * 0.97, 0.028 * S],
      [L.rCrown * 1.01, 0.032 * S],
      [L.rCrown * 1.02, 0.082 * S],
      [L.rCrown * 0.98, 0.086 * S]
    ], 22);
    hatGroup.add(markNamedPart(makeMesh('hat_ribbon_band', ribbonGeo, matCloth)));
    ribbonGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.056 * S, 0.020 * S, 0.008 * S, 1, 2.8));
    const buckle = makeMesh('hat_ribbon_buckle', buckleGeo, matBrass);
    buckle.position.set(0, 0.056 * S, L.rCrown * 0.99);
    hatGroup.add(buckle);
    buckleGeo.dispose();

    const snowCapGeo = makeSmoothBlob(L.rCrown * 0.88, { wSeg: 12, hSeg: 8, amp: 0.05, freq: 2.5, scaleX: 1.08, scaleY: 0.22, scaleZ: 1.04, seed: 31 });
    const snowCap = makeMesh('hat_snow_dusting', snowCapGeo, matSnow);
    snowCap.position.set(0.01 * S, L.hatH + 0.014 * S, 0);
    hatGroup.add(snowCap);
    snowCapGeo.dispose();

    for (const [lIdx, rz, ry] of [[1, -0.45, 0.35], [2, 0.35, -0.25]]) {
      const leaf = makeMesh(`hat_holly_leaf_${lIdx}`, hollyLeafGeo, matHollyLeaf);
      leaf.position.set(L.rCrown * 0.86, 0.055 * S, L.rCrown * 0.56);
      leaf.rotation.set(0.25, ry + 0.65, rz);
      hatGroup.add(leaf);
    }
    for (const [bIdx, ox, oy, oz] of [[1, 0, 0, 0], [2, 0.018 * S, 0.012 * S, -0.006 * S], [3, -0.014 * S, 0.016 * S, 0.008 * S]]) {
      const berry = makeMesh(`hat_holly_berry_${bIdx}`, berryGeo, matBerry);
      berry.position.set(L.rCrown * 0.88 + ox, 0.062 * S + oy, L.rCrown * 0.62 + oz);
      hatGroup.add(berry);
    }
    crownTopY = L.yHead + L.rHead * 0.74 + L.hatH + 0.032 * S;
  } else if (hatStyle === 'knit_beanie') {
    const beanieGroup = makeGroup('snowman_knit_beanie');
    beanieGroup.position.set(0, L.yHead + L.rHead * 0.58, -0.018 * S);
    beanieGroup.rotation.set(-0.22, 0, -0.08);
    animGroup.add(beanieGroup);

    const cuffGeo = makeLatheProfile([
      [0, 0],
      [L.rHead * 1.04, 0],
      [L.rHead * 1.08, 0.038 * S],
      [L.rHead * 1.02, 0.072 * S],
      [0, 0.070 * S]
    ], 22);
    beanieGroup.add(markNamedPart(makeMesh('beanie_cuff', cuffGeo, matStripe)));
    cuffGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0.060 * S],
      [L.rHead * 0.99, 0.060 * S],
      [L.rHead * 0.94, 0.145 * S],
      [L.rHead * 0.68, 0.215 * S],
      [0, 0.245 * S]
    ], 22);
    beanieGroup.add(markNamedPart(makeMesh('beanie_dome', domeGeo, matCloth)));
    domeGeo.dispose();

    const pomGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 4.0, scaleX: 1.0, scaleY: 0.96, scaleZ: 1.0, seed: 41 });
    const pom = markNamedPart(makeMesh('beanie_pompom', pomGeo, matStripe));
    pom.position.set(0, 0.268 * S, 0);
    beanieGroup.add(pom);
    pomGeo.dispose();
    crownTopY = L.yHead + L.rHead * 0.58 + 0.32 * S;
  } else {
    for (const [lIdx, rz, ry] of [[1, -0.55, 0.30], [2, 0.25, -0.20]]) {
      const leaf = makeMesh(`crown_holly_leaf_${lIdx}`, hollyLeafGeo, matHollyLeaf);
      leaf.position.set(L.rHead * 0.66, L.yHead + L.rHead * 0.68, L.rHead * 0.36);
      leaf.rotation.set(0.35, ry + 0.5, rz);
      animGroup.add(leaf);
    }
    for (const [bIdx, ox, oy, oz] of [[1, 0, 0, 0], [2, 0.016 * S, 0.012 * S, -0.005 * S]]) {
      const berry = makeMesh(`crown_holly_berry_${bIdx}`, berryGeo, matBerry);
      berry.position.set(L.rHead * 0.70 + ox, L.yHead + L.rHead * 0.70 + oy, L.rHead * 0.42 + oz);
      animGroup.add(berry);
    }
  }
  hollyLeafGeo.dispose();
  berryGeo.dispose();

  // 9. Cozy Wooden Holiday Signpost planted in Front-Right Snow Drift
  const signGroup = makeGroup('holiday_signpost');
  signGroup.position.set(-0.39 * S, 0, 0.31 * S);
  signGroup.rotation.y = 0.38;
  animGroup.add(signGroup);

  const postGeo = makeRoundedBox(0.044 * S, 0.42 * S, 0.044 * S, 0.010 * S, 1, 2.6);
  const postMesh = makeMesh('signpost_pole', postGeo, matWood);
  postMesh.position.set(0, 0.21 * S, 0);
  signGroup.add(postMesh);
  postGeo.dispose();

  const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.14 * S, 0.028 * S, 0.010 * S, 1, 2.8));
  const boardMesh = markNamedPart(makeMesh('signpost_board', boardGeo, matSignWood));
  boardMesh.position.set(0, 0.34 * S, 0.022 * S);
  boardMesh.rotation.z = -0.05;
  signGroup.add(boardMesh);
  boardGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_snowman_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5C3A21';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F5E6CA';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WINTER', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.65, metalness: 0.02 });
  mountSurfaceDecal('signpost_front_label', boardMesh, matSignDecal, [0.24 * S, 0.11 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: signGroup
  });

  // 10. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, crownTopY, 0], [0, 0, 0], {
    accepts: ['hat', 'prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.driftH * 0.85, L.rDrift * 0.82], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, hookPos, [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_snowman_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  addCollider({
    name: 'col_snow_drift',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.driftH * 0.5, 0],
    halfExtents: [L.rDrift, L.driftH * 0.5, L.rDrift],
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