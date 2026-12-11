// Asset: three_ball_snow_figure | Pack: holiday | OpenPoly3D V1.0 Recipe
// Three-ball vinyl-chibi snow figure with knitted scarf, twig arms, selectable headwear, and optional broom & glowing brass lantern.
export const meta = {
  id: 'three_ball_snow_figure',
  name: 'Three-Ball Snow Figure',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'holiday_decor', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['holiday', 'winter', 'snow', 'snowman', 'figure', 'decor', 'prop', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    head_top: 'Crown of the snow figure for optional hats, birds, or festive ornaments',
    hand_r: 'Right twig arm mount for hanging lanterns or small winter props',
    hand_l: 'Left twig arm mount for bracing brooms, signs, or holiday props'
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
    bodyPlumpness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.20,
      step: 0.05
    },
    headwearStyle: {
      type: 'select',
      group: 'structure',
      default: 'top_hat',
      options: ['top_hat', 'knit_beanie', 'none']
    },
    hasLanternAndBroom: {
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
      label: 'Classic Top-Hat Snowman',
      values: {
        colorway: 'classic_crimson',
        accentColor: '',
        bodyPlumpness: 1.0,
        headwearStyle: 'top_hat',
        hasLanternAndBroom: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Bare Snow Figure',
      values: {
        colorway: 'frost_royal',
        accentColor: '',
        bodyPlumpness: 0.85,
        headwearStyle: 'none',
        hasLanternAndBroom: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Nordic Snowman',
      values: {
        colorway: 'nordic_pine',
        accentColor: '',
        bodyPlumpness: 1.20,
        headwearStyle: 'top_hat',
        hasLanternAndBroom: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Lantern-Lit Winter Night',
      values: {
        colorway: 'classic_crimson',
        accentColor: '#FF9E2C',
        bodyPlumpness: 1.05,
        headwearStyle: 'knit_beanie',
        hasLanternAndBroom: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Frost Beanie Snowman',
      values: {
        colorway: 'frost_royal',
        accentColor: '#00E5FF',
        bodyPlumpness: 1.10,
        headwearStyle: 'knit_beanie',
        hasLanternAndBroom: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'winter_gift_box_stack',
    'festive_candy_cane_arch',
    'holiday_wreath_lantern',
    'wooden_winter_sled'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'nordic_pine', 'frost_royal'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyPlumpness = clamp(options.bodyPlumpness, 0.85, 1.20, 1.0);
  const headwearStyle = pick(options.headwearStyle, ['top_hat', 'knit_beanie', 'none'], 'top_hat');
  const hasLanternAndBroom = options.hasLanternAndBroom !== undefined ? Boolean(options.hasLanternAndBroom) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyPlumpness, headwearStyle, hasLanternAndBroom, nightMode, scale: scaleVal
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
    classic_crimson: {
      snow: '#EEF5FB',
      scarf: '#C93B4B',
      stripe: '#FFF6E5',
      hat: '#2C313A',
      wood: '#6E4726',
      straw: '#D8B268',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    nordic_pine: {
      snow: '#EFF6F8',
      scarf: '#2E6F40',
      stripe: '#F2D06B',
      hat: '#3B2C24',
      wood: '#7A4F2B',
      straw: '#DFBA70',
      brass: '#D8A852',
      glow: '#FFB347'
    },
    frost_royal: {
      snow: '#EAF3FC',
      scarf: '#2F6FD6',
      stripe: '#DCEEFF',
      hat: '#233248',
      wood: '#62432A',
      straw: '#CEB482',
      brass: '#B8C4D0',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const moundH = 0.085 * S;
  const rMound = 0.56 * bodyPlumpness * S;
  const rBot = 0.41 * bodyPlumpness * S;
  const rMid = 0.305 * bodyPlumpness * S;
  const rHead = 0.22 * (0.90 + 0.10 * bodyPlumpness) * S;
  const yBot = moundH * 0.55 + rBot * 0.80;
  const yMid = yBot + rBot * 0.72 + rMid * 0.64;
  const yNeck = yMid + rMid * 0.76;
  const yHead = yNeck + rHead * 0.66;
  const yCrown = yHead + rHead * 0.90;
  const L = strictLayout({
    S, moundH, rMound, rBot, rMid, rHead, yBot, yMid, yNeck, yHead, yCrown,
    bodyPlumpness, hasLanternAndBroom
  });

  const matSnow = makeMat('mat_snow_body', 'primary_surface', {
    color: pal.snow, roughness: 0.84, metalness: 0.02, aoMode: 'cool', weathering: roleProfile.weatheringPreset
  });
  const matScarf = makeMat('mat_cloth_scarf', 'cloth_accent', {
    color: pal.scarf, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matStripe = makeMat('mat_cloth_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matHat = makeMat('mat_hat_felt', 'secondary_trim', {
    color: pal.hat, roughness: 0.86, metalness: 0.02, microKind: 'cloth'
  });
  const matWood = makeMat('mat_twig_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'bark'
  });
  const matStraw = makeMat('mat_broom_straw', 'cloth_accent', {
    color: pal.straw, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
  });
  const matCarrot = makeMat('mat_carrot_nose', 'organic_skin', {
    color: '#F06E28', roughness: 0.44, metalness: 0.04
  });
  const matBlush = makeMat('mat_cheek_blush', 'organic_skin', {
    color: '#FF8A80', roughness: 0.48, metalness: 0.02
  });
  const matCoal = makeMat('mat_coal_gloss', 'stone_mineral', {
    color: '#232832', roughness: 0.16, metalness: 0.14
  });
  const matEyeSpark = makeMat('mat_eye_spark', 'glass_clear', {
    color: '#FFFFFF', roughness: 0.10, metalness: 0.05
  });
  const matHollyLeaf = makeMat('mat_holly_leaf', 'cloth_accent', {
    color: '#2B7A43', roughness: 0.46, metalness: 0.04
  });
  const matBerry = makeMat('mat_holly_berry', 'secondary_trim', {
    color: '#D92B3A', roughness: 0.22, metalness: 0.08
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DFF2FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.40, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_snow_body) matByName.mat_snow_body.color.set(p.snow);
    if (matByName.mat_cloth_scarf) matByName.mat_cloth_scarf.color.set(p.scarf);
    if (matByName.mat_cloth_stripe) matByName.mat_cloth_stripe.color.set(p.stripe);
    if (matByName.mat_hat_felt) matByName.mat_hat_felt.color.set(p.hat);
    if (matByName.mat_twig_wood) matByName.mat_twig_wood.color.set(p.wood);
    if (matByName.mat_broom_straw) matByName.mat_broom_straw.color.set(p.straw);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.65);
    }
  });

  // 1. Snow drift plinth & packed snow pebbles
  const moundGeo = makeLatheProfile([
    [0, 0],
    [L.rMound, 0],
    [L.rMound * 0.96, L.moundH * 0.35],
    [L.rMound * 0.80, L.moundH * 0.78],
    [L.rMound * 0.56, L.moundH],
    [0, L.moundH]
  ], 24);
  const moundMesh = markNamedPart(makeMesh('snow_mound_base', moundGeo, matSnow));
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const pebbleGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.6, scaleY: 0.78, seed: 5 });
  const pebbleSpecs = [
    [-0.36, 0.28, 1.10],
    [0.40, 0.16, 0.92],
    [-0.28, -0.34, 1.05],
    [0.24, -0.38, 0.85]
  ];
  for (const [idx, [px, pz, ps]] of pebbleSpecs.entries()) {
    const peb = makeMesh(`snow_drift_pebble_${idx + 1}`, pebbleGeo, matSnow);
    peb.scale.setScalar(ps);
    peb.position.set(px * L.bodyPlumpness * S, L.moundH * 0.55, pz * L.bodyPlumpness * S);
    peb.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
    animGroup.add(peb);
  }
  pebbleGeo.dispose();

  // 2. Three stacked snowballs (Primary massing)
  const botGeo = makeSmoothBlob(L.rBot, {
    wSeg: 20, hSeg: 16, amp: 0.028, freq: 2.1, scaleX: 1.02, scaleY: 0.86, scaleZ: 1.02, seed: 11
  });
  const botBall = markNamedPart(makeMesh('snow_ball_bottom', botGeo, matSnow));
  botBall.position.set(0, L.yBot, 0);
  animGroup.add(botBall);
  botGeo.dispose();

  const midGeo = makeSmoothBlob(L.rMid, {
    wSeg: 18, hSeg: 14, amp: 0.026, freq: 2.3, scaleX: 1.01, scaleY: 0.90, scaleZ: 1.01, seed: 23
  });
  const midBall = markNamedPart(makeMesh('snow_ball_middle', midGeo, matSnow));
  midBall.position.set(0, L.yMid, 0);
  animGroup.add(midBall);
  midGeo.dispose();

  const headGeo = makeSmoothBlob(L.rHead, {
    wSeg: 18, hSeg: 14, amp: 0.020, freq: 2.4, scaleX: 1.0, scaleY: 0.94, scaleZ: 1.0, seed: 37
  });
  const headBall = markNamedPart(makeMesh('snow_ball_head', headGeo, matSnow));
  headBall.position.set(0, L.yHead, 0);
  animGroup.add(headBall);
  headGeo.dispose();

  // 3. Facial features (coal eyes + highlights, rosy cheeks, sculpted carrot nose, coal smile)
  const rEye = 0.027 * S;
  const eyeGeo = makeFaceted(makeSmoothBlob(rEye, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.1, scaleZ: 0.72, seed: 41 }));
  const sparkGeo = new THREE.SphereGeometry(rEye * 0.30, 8, 6);
  const blushGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.25, scaleY: 0.75, scaleZ: 0.45, seed: 43 });

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const eye = makeMesh(`snow_eye_${tag}`, eyeGeo, matCoal);
    eye.position.set(sx * L.rHead * 0.34, L.yHead + L.rHead * 0.16, L.rHead * 0.88);
    eye.rotation.set(0, sx * 0.28, (sideIdx === 0 ? -0.1 : 0.1));
    animGroup.add(eye);

    const spark = makeMesh(`snow_eye_spark_${tag}`, sparkGeo, matEyeSpark, false);
    spark.position.set(sx * L.rHead * 0.34 + 0.008 * S, L.yHead + L.rHead * 0.16 + 0.009 * S, L.rHead * 0.88 + rEye * 0.62);
    animGroup.add(spark);

    const blush = makeMesh(`snow_cheek_blush_${tag}`, blushGeo, matBlush, false);
    blush.position.set(sx * L.rHead * 0.50, L.yHead - L.rHead * 0.04, L.rHead * 0.80);
    blush.rotation.set(0, sx * 0.46, 0);
    animGroup.add(blush);
  }
  eyeGeo.dispose(); sparkGeo.dispose(); blushGeo.dispose();

  const noseLen = 0.165 * S;
  const carrotGeo = makeLatheProfile([
    [0, 0],
    [0.034 * S, 0],
    [0.031 * S, noseLen * 0.25],
    [0.024 * S, noseLen * 0.55],
    [0.015 * S, noseLen * 0.82],
    [0.005 * S, noseLen * 0.96],
    [0, noseLen]
  ], 14);
  const carrotNose = markNamedPart(makeMesh('snow_carrot_nose', carrotGeo, matCarrot));
  carrotNose.rotation.set(Math.PI * 0.5 - 0.09, 0.04, 0);
  carrotNose.position.set(0, L.yHead + L.rHead * 0.01, L.rHead * 0.86);
  animGroup.add(carrotNose);
  carrotGeo.dispose();

  const smileCoalGeo = makeFaceted(makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 3.2, scaleZ: 0.72, seed: 53 }));
  const smileAngles = [-0.46, -0.23, 0, 0.23, 0.46];
  for (const [si, ang] of smileAngles.entries()) {
    const pebble = makeMesh(`snow_smile_coal_${si + 1}`, smileCoalGeo, matCoal);
    const sx = Math.sin(ang) * L.rHead * 0.78;
    const sz = Math.cos(ang) * L.rHead * 0.92;
    const sy = L.yHead - L.rHead * 0.30 + (1 - Math.cos(ang)) * L.rHead * 0.48;
    pebble.position.set(sx, sy, sz);
    animGroup.add(pebble);
  }
  smileCoalGeo.dispose();

  // 4. Coal buttons on torso & festive ice-gem plinth lantern stone
  const rButton = 0.032 * S;
  const btnGeo = makeFaceted(makeSmoothBlob(rButton, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.8, scaleZ: 0.58, seed: 61 }));
  const buttonOffsets = [
    [0.34, 0.93],
    [0.0, 0.98],
    [-0.36, 0.91]
  ];
  for (const [bi, [byFrac, bzFrac]] of buttonOffsets.entries()) {
    const btn = makeMesh(`snow_torso_button_${bi + 1}`, btnGeo, matCoal);
    btn.position.set(0, L.yMid + L.rMid * byFrac, L.rMid * bzFrac);
    btn.rotation.set(-byFrac * 0.4, (rand() - 0.5) * 0.2, (rand() - 0.5) * 0.2);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // 5. Knitted scarf collar, front drape, back tail, knot & holly brooch
  const rNeck = L.rHead * 0.86;
  const scarfCollarGeo = new THREE.TorusGeometry(rNeck, 0.056 * S, 12, 24);
  const scarfCollar = markNamedPart(makeMesh('snow_scarf_collar', scarfCollarGeo, matScarf));
  scarfCollar.rotation.set(Math.PI * 0.5 + 0.06, 0, 0.04);
  scarfCollar.position.set(0, L.yNeck + 0.015 * S, 0.005 * S);
  animGroup.add(scarfCollar);
  scarfCollarGeo.dispose();

  const scarfStripeGeo = new THREE.TorusGeometry(rNeck + 0.005 * S, 0.057 * S, 10, 24, Math.PI * 0.22);
  for (const [stIdx, ang] of [0.35, 2.25, 4.35].entries()) {
    const stripe = makeMesh(`snow_scarf_collar_stripe_${stIdx + 1}`, scarfStripeGeo, matStripe);
    stripe.rotation.set(Math.PI * 0.5 + 0.06, 0, ang);
    stripe.position.set(0, L.yNeck + 0.015 * S, 0.005 * S);
    animGroup.add(stripe);
  }
  scarfStripeGeo.dispose();

  const frontTailPts = [
    [rNeck * 0.58, L.yNeck + 0.01 * S, rNeck * 0.78],
    [rNeck * 0.72, L.yNeck - 0.14 * S, L.rMid * 0.96],
    [rNeck * 0.68, L.yNeck - 0.30 * S, L.rMid * 1.04],
    [rNeck * 0.78, L.yNeck - 0.44 * S, L.rMid * 0.96]
  ];
  const frontTailGeo = makeTaperedTube(frontTailPts, [0.048 * S, 0.058 * S, 0.062 * S, 0.066 * S], 14, 10, {
    profile: 'ribbon', aspect: 0.26, normalHint: [0, 0, 1]
  });
  const frontTail = markNamedPart(makeMesh('snow_scarf_front_tail', frontTailGeo, matScarf));
  animGroup.add(frontTail);
  frontTailGeo.dispose();

  const backTailPts = [
    [-rNeck * 0.52, L.yNeck + 0.01 * S, -rNeck * 0.78],
    [-rNeck * 0.64, L.yNeck - 0.12 * S, -L.rMid * 0.96],
    [-rNeck * 0.58, L.yNeck - 0.26 * S, -L.rMid * 1.00]
  ];
  const backTailGeo = makeTaperedTube(backTailPts, [0.044 * S, 0.052 * S, 0.058 * S], 12, 10, {
    profile: 'ribbon', aspect: 0.26, normalHint: [0, 0, -1]
  });
  const backTail = markNamedPart(makeMesh('snow_scarf_back_tail', backTailGeo, matScarf));
  animGroup.add(backTail);
  backTailGeo.dispose();

  const tasselGeo = makeLatheProfile([[0, 0], [0.010 * S, 0.008 * S], [0.008 * S, 0.055 * S], [0, 0.060 * S]], 8);
  const fEnd = frontTailPts[frontTailPts.length - 1];
  for (const [ti, dx] of [-0.036, 0, 0.036].entries()) {
    const tas = makeMesh(`snow_scarf_fringe_f_${ti + 1}`, tasselGeo, matStripe);
    tas.position.set(fEnd[0] + dx * S, fEnd[1] - 0.048 * S, fEnd[2]);
    tas.rotation.z = dx * 1.8;
    animGroup.add(tas);
  }
  const bEnd = backTailPts[backTailPts.length - 1];
  for (const [ti, dx] of [-0.030, 0, 0.030].entries()) {
    const tas = makeMesh(`snow_scarf_fringe_b_${ti + 1}`, tasselGeo, matStripe);
    tas.position.set(bEnd[0] + dx * S, bEnd[1] - 0.046 * S, bEnd[2]);
    animGroup.add(tas);
  }
  tasselGeo.dispose();

  const knotGeo = makeSmoothBlob(0.058 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.4, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.85, seed: 67 });
  const scarfKnot = makeMesh('snow_scarf_knot', knotGeo, matScarf);
  scarfKnot.position.set(rNeck * 0.56, L.yNeck + 0.005 * S, rNeck * 0.86);
  animGroup.add(scarfKnot);
  knotGeo.dispose();

  // Asymmetric holly brooch on scarf knot
  const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0], [0.022 * S, 0.018 * S], [0.014 * S, 0.042 * S],
    [0, 0.064 * S], [-0.014 * S, 0.042 * S], [-0.022 * S, 0.018 * S]
  ], 0.008 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
  const berryGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const [li, rotZ] of [-0.65, 0.55].entries()) {
    const leaf = makeMesh(`snow_scarf_holly_leaf_${li + 1}`, leafGeo, matHollyLeaf);
    leaf.position.set(rNeck * 0.58, L.yNeck + 0.012 * S, rNeck * 0.95);
    leaf.rotation.set(0.15, 0.52, rotZ);
    animGroup.add(leaf);
  }
  for (const [bi, [bx, by, bz]] of [[0, 0.010, 0.012], [-0.013, -0.005, 0.010], [0.013, -0.005, 0.010]].entries()) {
    const berry = makeMesh(`snow_scarf_holly_berry_${bi + 1}`, berryGeo, matBerry);
    berry.position.set(rNeck * 0.58 + bx * S, L.yNeck + 0.012 * S + by * S, rNeck * 0.95 + bz * S);
    animGroup.add(berry);
  }
  leafGeo.dispose(); berryGeo.dispose();

  // 6. Sculpted branching twig arms (Left +X, Right -X)
  const armLY = L.yMid + L.rMid * 0.24;
  const armRY = L.yMid + L.rMid * 0.26;
  const armLPts = [
    [L.rMid * 0.78, armLY, 0.01 * S],
    [L.rMid + 0.16 * S, armLY + 0.05 * S, 0.07 * S],
    [L.rMid + 0.30 * S, armLY + 0.09 * S, 0.15 * S]
  ];
  const armLGeo = makeTaperedTube(armLPts, [0.028 * S, 0.021 * S, 0.016 * S], 12, 8);
  const armL = markNamedPart(makeMesh('snow_twig_arm_l', armLGeo, matWood));
  animGroup.add(armL);
  armLGeo.dispose();

  const armLTip = armLPts[2];
  const twigFingerLSpecs = [
    [[armLTip[0] - 0.01 * S, armLTip[1], armLTip[2]], [armLTip[0] + 0.09 * S, armLTip[1] + 0.05 * S, armLTip[2] + 0.04 * S]],
    [[armLTip[0] - 0.01 * S, armLTip[1], armLTip[2]], [armLTip[0] + 0.08 * S, armLTip[1] - 0.02 * S, armLTip[2] + 0.07 * S]],
    [[armLTip[0] - 0.03 * S, armLTip[1] + 0.01 * S, armLTip[2] - 0.01 * S], [armLTip[0] + 0.04 * S, armLTip[1] + 0.09 * S, armLTip[2] - 0.02 * S]]
  ];
  for (const [fi, [pA, pB]] of twigFingerLSpecs.entries()) {
    makeStrutBetween(`snow_twig_finger_l_${fi + 1}`, pA, pB, [0.012 * S, 0.006 * S], matWood, { embed: 0.008 * S, radialSeg: 7, parent: animGroup });
  }

  const armRPts = [
    [-L.rMid * 0.78, armRY, 0.01 * S],
    [-(L.rMid + 0.16 * S), armRY + 0.06 * S, 0.09 * S],
    [-(L.rMid + 0.31 * S), armRY + 0.12 * S, 0.19 * S]
  ];
  const armRGeo = makeTaperedTube(armRPts, [0.028 * S, 0.021 * S, 0.016 * S], 12, 8);
  const armR = markNamedPart(makeMesh('snow_twig_arm_r', armRGeo, matWood));
  animGroup.add(armR);
  armRGeo.dispose();

  const armRTip = armRPts[2];
  const twigFingerRSpecs = [
    [[armRTip[0] + 0.01 * S, armRTip[1], armRTip[2]], [armRTip[0] - 0.09 * S, armRTip[1] + 0.06 * S, armRTip[2] + 0.04 * S]],
    [[armRTip[0] + 0.01 * S, armRTip[1], armRTip[2]], [armRTip[0] - 0.08 * S, armRTip[1] - 0.01 * S, armRTip[2] + 0.07 * S]],
    [[armRTip[0] + 0.03 * S, armRTip[1] + 0.01 * S, armRTip[2] - 0.01 * S], [armRTip[0] - 0.04 * S, armRTip[1] + 0.09 * S, armRTip[2] - 0.02 * S]]
  ];
  for (const [fi, [pA, pB]] of twigFingerRSpecs.entries()) {
    makeStrutBetween(`snow_twig_finger_r_${fi + 1}`, pA, pB, [0.012 * S, 0.006 * S], matWood, { embed: 0.008 * S, radialSeg: 7, parent: animGroup });
  }

  // 7. Selectable headwear structure knob ('top_hat' | 'knit_beanie' | 'none')
  const headwearGroup = makeGroup('snow_headwear_group');
  headwearGroup.position.set(0, L.yCrown - 0.024 * S, 0);
  headwearGroup.rotation.set(-0.08, 0.12, -0.11);
  animGroup.add(headwearGroup);

  if (headwearStyle === 'top_hat') {
    const rBrim = L.rHead * 1.24;
    const rCrownBot = L.rHead * 0.72;
    const rCrownTop = L.rHead * 0.86;
    const hatH = 0.28 * S;
    const hatGeo = makeLatheProfile([
      [0, 0],
      [rBrim * 0.94, 0],
      [rBrim, 0.016 * S],
      [rBrim * 0.95, 0.032 * S],
      [rCrownBot, 0.034 * S],
      [rCrownBot * 0.98, hatH * 0.35],
      [rCrownTop, hatH * 0.94],
      [rCrownTop * 0.92, hatH],
      [0, hatH]
    ], 24);
    const topHat = markNamedPart(makeMesh('snow_top_hat', hatGeo, matHat));
    headwearGroup.add(topHat);
    hatGeo.dispose();

    const bandGeo = makeLatheProfile([
      [rCrownBot * 0.99, 0.032 * S],
      [rCrownBot * 1.045, 0.036 * S],
      [rCrownBot * 1.055, 0.095 * S],
      [rCrownBot * 1.01, 0.098 * S]
    ], 24);
    const hatBand = markNamedPart(makeMesh('snow_top_hat_band', bandGeo, matScarf));
    headwearGroup.add(hatBand);
    bandGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.016 * S, 0.006 * S, 1, 3.0));
    const buckle = makeMesh('snow_top_hat_buckle', buckleGeo, matBrass);
    buckle.position.set(0, 0.066 * S, rCrownBot * 1.04);
    headwearGroup.add(buckle);
    buckleGeo.dispose();

    const snowCapGeo = makeSmoothBlob(rCrownTop * 0.78, {
      wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.5, scaleX: 1.05, scaleY: 0.24, scaleZ: 1.02, seed: 73
    });
    const hatSnowCap = makeMesh('snow_top_hat_frost_cap', snowCapGeo, matSnow);
    hatSnowCap.position.set(0.01 * S, hatH + 0.008 * S, 0);
    headwearGroup.add(hatSnowCap);
    snowCapGeo.dispose();
  } else if (headwearStyle === 'knit_beanie') {
    const rCuff = L.rHead * 0.92;
    const cuffGeo = makeLatheProfile([
      [0, 0],
      [rCuff, 0],
      [rCuff * 1.05, 0.035 * S],
      [rCuff * 1.03, 0.075 * S],
      [rCuff * 0.90, 0.082 * S],
      [0, 0.082 * S]
    ], 22);
    const beanieCuff = markNamedPart(makeMesh('snow_beanie_cuff', cuffGeo, matStripe));
    headwearGroup.add(beanieCuff);
    cuffGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0.065 * S],
      [rCuff * 0.94, 0.065 * S],
      [rCuff * 0.88, 0.145 * S],
      [rCuff * 0.62, 0.215 * S],
      [rCuff * 0.26, 0.250 * S],
      [0, 0.258 * S]
    ], 22);
    const beanieDome = markNamedPart(makeMesh('snow_beanie_dome', domeGeo, matScarf));
    headwearGroup.add(beanieDome);
    domeGeo.dispose();

    const pomGeo = makeSmoothBlob(0.064 * S, { wSeg: 12, hSeg: 10, amp: 0.10, freq: 3.4, seed: 79 });
    const pom = markNamedPart(makeMesh('snow_beanie_pom', pomGeo, matStripe));
    pom.position.set(-0.02 * S, 0.285 * S, -0.01 * S);
    headwearGroup.add(pom);
    pomGeo.dispose();
  } else {
    const tuftGeo = makeSmoothBlob(0.062 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleY: 0.62, seed: 83 });
    const tuft = markNamedPart(makeMesh('snow_crown_tuft', tuftGeo, matSnow));
    tuft.position.set(0, 0.018 * S, 0);
    headwearGroup.add(tuft);
    tuftGeo.dispose();
  }

  // 8. Optional broom (left arm) & glowing brass lantern (right arm)
  if (hasLanternAndBroom) {
    // Rustic wooden broom braced by left twig arm and grounded cleanly at y = 0
    const broomBotX = armLTip[0] + 0.06 * S;
    const broomBotZ = armLTip[2] - 0.02 * S;
    const broomTopX = armLTip[0] - 0.06 * S;
    const broomTopY = L.yCrown + 0.10 * S;
    const broomTopZ = armLTip[2] + 0.04 * S;

    const broomHeadH = 0.24 * S;
    const broomHeadGeo = makeLatheProfile([
      [0, 0],
      [0.105 * S, 0],
      [0.096 * S, broomHeadH * 0.42],
      [0.056 * S, broomHeadH * 0.85],
      [0.026 * S, broomHeadH],
      [0, broomHeadH]
    ], 16);
    const broomHead = markNamedPart(makeMesh('snow_broom_bristles', broomHeadGeo, matStraw));
    broomHead.position.set(broomBotX, 0, broomBotZ);
    animGroup.add(broomHead);
    broomHeadGeo.dispose();

    const wireGeo = new THREE.TorusGeometry(0.062 * S, 0.008 * S, 8, 16);
    for (const [wi, wy] of [0.165, 0.205].entries()) {
      const wire = makeMesh(`snow_broom_band_${wi + 1}`, wireGeo, matBrass);
      wire.rotation.x = Math.PI * 0.5;
      wire.position.set(broomBotX, wy * S, broomBotZ);
      animGroup.add(wire);
    }
    wireGeo.dispose();

    const handlePts = [
      [broomBotX, broomHeadH * 0.78, broomBotZ],
      [(broomBotX + broomTopX) * 0.5 + 0.015 * S, broomTopY * 0.55, (broomBotZ + broomTopZ) * 0.5],
      [broomTopX, broomTopY, broomTopZ]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.020 * S, 0.018 * S, 0.016 * S], 12, 8);
    const broomHandle = markNamedPart(makeMesh('snow_broom_handle', handleGeo, matWood));
    animGroup.add(broomHandle);
    handleGeo.dispose();

    // Glowing brass holiday lantern hanging from right twig arm
    const lanternGroup = makeGroup('snow_brass_lantern_group');
    const hookX = armRTip[0] - 0.02 * S;
    const hookY = armRTip[1];
    const hookZ = armRTip[2] + 0.02 * S;
    lanternGroup.position.set(hookX, hookY, hookZ);
    animGroup.add(lanternGroup);

    const hookRing = makeMesh('snow_lantern_ring', new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 14), matBrass);
    hookRing.position.set(0, -0.012 * S, 0);
    lanternGroup.add(hookRing);

    const lanTopY = -0.055 * S;
    const lanBotY = -0.255 * S;
    const capGeo = makeLatheProfile([
      [0, 0],
      [0.088 * S, 0],
      [0.072 * S, 0.032 * S],
      [0.032 * S, 0.062 * S],
      [0, 0.068 * S]
    ], 12);
    const lanCap = markNamedPart(makeMesh('snow_lantern_cap', capGeo, matBrass));
    lanCap.position.set(0, lanTopY - 0.042 * S, 0);
    lanternGroup.add(lanCap);
    capGeo.dispose();

    const baseGeo = makeLatheProfile([
      [0, 0],
      [0.072 * S, 0],
      [0.086 * S, 0.028 * S],
      [0.068 * S, 0.040 * S],
      [0, 0.040 * S]
    ], 12);
    const lanBase = markNamedPart(makeMesh('snow_lantern_base', baseGeo, matBrass));
    lanBase.position.set(0, lanBotY, 0);
    lanternGroup.add(lanBase);
    baseGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0.056 * S, lanBotY + 0.034 * S],
      [0.064 * S, (lanBotY + lanTopY) * 0.5],
      [0.056 * S, lanTopY - 0.038 * S]
    ], 12);
    const lanGlass = markNamedPart(makeMesh('snow_lantern_glass', glassGeo, matGlass, false));
    lanternGroup.add(lanGlass);
    glassGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0.016 * S],
      [0.028 * S, 0.046 * S],
      [0.014 * S, 0.086 * S],
      [0, 0.105 * S]
    ], 10);
    const lanCore = markNamedPart(makeMesh('snow_lantern_core', flameGeo, matGlow, false));
    lanCore.position.set(0, lanBotY + 0.044 * S, 0);
    lanternGroup.add(lanCore);
    flameGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci * Math.PI * 0.5) + Math.PI * 0.25;
      const cx = Math.cos(ang) * 0.068 * S;
      const cz = Math.sin(ang) * 0.068 * S;
      makeStrutBetween(
        `snow_lantern_cage_${ci + 1}`,
        [cx, lanBotY + 0.032 * S, cz],
        [cx, lanTopY - 0.036 * S, cz],
        0.0055 * S,
        matBrass,
        { embed: 0.008 * S, radialSeg: 6, parent: lanternGroup }
      );
    }
  }

  // 9. Festive snow-drift nameplate plaque & localized glowing winter crystal on plinth
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.032 * S, 0.009 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('snow_plinth_plaque', plaqueGeo, matWood));
  plaqueMesh.position.set(-0.22 * L.bodyPlumpness * S, L.moundH * 0.92, L.rMound * 0.72);
  plaqueMesh.rotation.set(-0.34, -0.32, 0.04);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_winter_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B2F18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WINTER', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('snow_plinth_plaque_decal', plaqueMesh, matPlaqueDecal, [0.20 * S, 0.082 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
  const crystal = markNamedPart(makeMesh('snow_plinth_crystal', crystalGeo, matGlow, false));
  crystal.scale.set(0.85, 1.35, 0.85);
  crystal.position.set(0.28 * L.bodyPlumpness * S, L.moundH * 0.95, L.rMound * 0.62);
  crystal.rotation.set(0.18, 0.45, -0.14);
  animGroup.add(crystal);
  crystalGeo.dispose();

  // 10. Standard sockets & analytical colliders
  addSocket('head_top', animGroup, [0, L.yCrown, 0], [0, 0, 0], {
    accepts: ['hat', 'prop_small', 'vfx_status']
  });
  addSocket('hand_r', animGroup, [armRTip[0], armRTip[1], armRTip[2]], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });
  addSocket('hand_l', animGroup, [armLTip[0], armLTip[1], armLTip[2]], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });

  addAutoCollider([botBall, midBall, headBall], {
    name: 'col_snow_figure_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider(moundMesh, {
    name: 'col_snow_mound_base',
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