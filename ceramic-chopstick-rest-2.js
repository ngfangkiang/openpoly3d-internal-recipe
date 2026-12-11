// Asset: ceramic_chopstick_rest | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted ceramic hashioki chopstick rest with concave lofted saddle, kintsugi seam, relief blossom, optional lacquer chopsticks & bamboo mat.
// Rig: handheld_showcase | Pivot: bottom-center | Scale: 0.30-0.65m tabletop showcase.

export const meta = {
  id: 'ceramic_chopstick_rest',
  name: 'Ceramic Chopstick Rest',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tableware_prop', 'customizable_colorway'],
  sceneTags: ['chopstick_rest', 'hashioki', 'tableware', 'ceramic', 'japanese', 'dining', 'food', 'vinyl_chibi'],
  region: ['east_asia', 'japan'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for holding or placing the chopstick rest',
    rest_cradle: 'Concave top saddle cradle where chopsticks or utensils rest'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celadon_jade',
      options: ['celadon_jade', 'indigo_porcelain', 'sakura_kintsugi']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    restLength: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasChopsticks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBambooMat: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Celadon Hashioki Set',
      values: { colorway: 'celadon_jade', accentColor: '', restLength: 0.34, hasChopsticks: true, hasBambooMat: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Solo Indigo Ceramic Rest',
      values: { colorway: 'indigo_porcelain', accentColor: '', restLength: 0.26, hasChopsticks: false, hasBambooMat: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sakura Kintsugi Set',
      values: { colorway: 'sakura_kintsugi', accentColor: '', restLength: 0.44, hasChopsticks: true, hasBambooMat: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern Glow Indigo Set',
      values: { colorway: 'indigo_porcelain', accentColor: '#FF9E2C', restLength: 0.36, hasChopsticks: true, hasBambooMat: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sakura Rest on Bamboo Mat',
      values: { colorway: 'sakura_kintsugi', accentColor: '#FF3B6B', restLength: 0.38, hasChopsticks: false, hasBambooMat: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'lacquer_ramen_bowl',
    'porcelain_soy_dish',
    'ceramic_sake_carafe',
    'bamboo_tea_cup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celadon_jade', 'indigo_porcelain', 'sakura_kintsugi'], 'celadon_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const restLength = clamp(options.restLength, 0.26, 0.44, 0.34);
  const hasChopsticks = options.hasChopsticks !== undefined ? Boolean(options.hasChopsticks) : true;
  const hasBambooMat = options.hasBambooMat !== undefined ? Boolean(options.hasBambooMat) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, restLength, hasChopsticks, hasBambooMat, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    celadon_jade: {
      glaze: '#8CC4A8', clay: '#C8B8A2', gold: '#D8A94B', lacquer: '#3B2318',
      petal: '#FFF6E5', core: '#FF9E2C', bamboo: '#C69D63', cloth: '#2E5E4E'
    },
    indigo_porcelain: {
      glaze: '#2F5588', clay: '#D4CFC5', gold: '#E2B857', lacquer: '#241B19',
      petal: '#EEF5FB', core: '#00E5FF', bamboo: '#B88D54', cloth: '#1F3454'
    },
    sakura_kintsugi: {
      glaze: '#F2C6CF', clay: '#C4AF9A', gold: '#E6B94E', lacquer: '#5E232B',
      petal: '#FFF8F2', core: '#FF3B6B', bamboo: '#CFA76E', cloth: '#7A3544'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.celadon_jade;
  const coreHex = resolveHex(accentColor, pal.core);

  const matH = hasBambooMat ? 0.016 * S : 0;
  const bodyW = restLength * S;
  const bodyH = 0.088 * S;
  const bodyD = 0.118 * S;
  const footH = 0.018 * S;
  const baseY = matH + footH;
  const cradleCenterY = baseY + bodyH * 0.42;
  const cradleRx = bodyH * 0.34;
  const cradleTopY = cradleCenterY + cradleRx;
  const endCenterY = baseY + bodyH * 0.68;
  const endRx = bodyH * 0.46;
  const rShaftMid = 0.0082 * S;
  const rShaftRear = 0.0105 * S;
  const rShaftTip = 0.0042 * S;
  const stickRearLen = 0.28 * S;
  const stickFrontLen = 0.26 * S;
  const matW = Math.max(bodyW + 0.12 * S, 0.42 * S);
  const matD = 0.34 * S;

  const L = strictLayout({
    S, matH, bodyW, bodyH, bodyD, footH, baseY,
    cradleCenterY, cradleRx, cradleTopY, endCenterY, endRx,
    rShaftMid, rShaftRear, rShaftTip, stickRearLen, stickFrontLen,
    matW, matD
  });

  const matGlaze = makeMat('mat_ceramic_glaze', 'primary_surface', {
    color: pal.glaze, roughness: 0.18, metalness: 0.04,
    clearcoat: 0.65, clearcoatRoughness: 0.12, aoMode: 'warm'
  });
  const matClay = makeMat('mat_stoneware_foot', 'stone_mineral', {
    color: pal.clay, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matGold = makeMat('mat_kintsugi_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLacquer = makeMat('mat_lacquer_wood', 'secondary_trim', {
    color: pal.lacquer, roughness: 0.24, metalness: 0.05,
    clearcoat: 0.50, clearcoatRoughness: 0.14
  });
  const matPetal = makeMat('mat_blossom_petal', 'organic_skin', {
    color: pal.petal, roughness: 0.38, metalness: 0.02, aoMode: 'warm'
  });
  const matCore = makeMat('mat_blossom_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.15,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.16,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matBamboo = makeMat('mat_bamboo_mat', 'wood_natural', {
    color: pal.bamboo, roughness: 0.76, metalness: 0.02, microKind: 'woven_basket'
  });
  const matCloth = makeMat('mat_cloth_trim', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celadon_jade;
    const gHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_ceramic_glaze) matByName.mat_ceramic_glaze.color.set(p.glaze);
    if (matByName.mat_stoneware_foot) matByName.mat_stoneware_foot.color.set(p.clay);
    if (matByName.mat_kintsugi_gold) matByName.mat_kintsugi_gold.color.set(p.gold);
    if (matByName.mat_lacquer_wood) matByName.mat_lacquer_wood.color.set(p.lacquer);
    if (matByName.mat_blossom_petal) matByName.mat_blossom_petal.color.set(p.petal);
    if (matByName.mat_bamboo_mat) matByName.mat_bamboo_mat.color.set(p.bamboo);
    if (matByName.mat_cloth_trim) matByName.mat_cloth_trim.color.set(p.cloth);
    if (matByName.mat_blossom_core) {
      matByName.mat_blossom_core.color.set(gHex);
      setDayEmissive(matByName.mat_blossom_core, gHex, 0.16);
      setNightEmissive(matByName.mat_blossom_core, gHex, 1.35);
    }
  });

  // Shared superellipse cross-section for sculpted ceramic saddle loft
  const saddleProfile = [];
  const profPts = 14;
  for (let i = 0; i < profPts; i++) {
    const ang = (i / profPts) * Math.PI * 2;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const exp = 0.78;
    const px = Math.sign(ca) * Math.pow(Math.abs(ca), exp);
    const py = Math.sign(sa) * Math.pow(Math.abs(sa), exp);
    saddleProfile.push([px, py]);
  }

  // Optional woven bamboo mat coaster beneath rest
  if (hasBambooMat) {
    const matBaseGeo = makeRoundedBox(L.matW, L.matH * 0.72, L.matD, 0.005 * S, 1, 2.4);
    const matBase = markNamedPart(makeMesh('bamboo_mat_base', matBaseGeo, matBamboo));
    matBase.position.set(0, L.matH * 0.36, 0);
    animGroup.add(matBase);
    matBaseGeo.dispose();

    const slatCount = 6;
    const usableD = L.matD - 0.028 * S;
    const slatD = (usableD / slatCount) * 0.84;
    const slatGeo = makeRoundedBox(L.matW - 0.056 * S, L.matH * 0.38, slatD, 0.003 * S, 1, 2.3);
    for (let i = 0; i < slatCount; i++) {
      const zPos = -usableD * 0.5 + (i + 0.5) * (usableD / slatCount);
      const slat = makeMesh(`bamboo_mat_slat_${i + 1}`, slatGeo, matBamboo);
      slat.position.set(0, L.matH - L.matH * 0.19, zPos);
      animGroup.add(slat);
    }
    slatGeo.dispose();

    const trimGeo = makeRoundedBox(0.032 * S, L.matH + 0.003 * S, L.matD + 0.004 * S, 0.005 * S, 1, 2.5);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const trim = makeMesh(`bamboo_mat_trim_${side}`, trimGeo, matCloth);
      trim.position.set(sx * (L.matW * 0.5 - 0.014 * S), (L.matH + 0.003 * S) * 0.5, 0);
      animGroup.add(trim);
    }
    trimGeo.dispose();
  }

  // Unglazed stoneware kiln foot ring & 4 corner pads
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.78, L.footH + 0.006 * S, L.bodyD * 0.74, 0.008 * S, 2, 2.35, 0.94));
  const footMesh = markNamedPart(makeMesh('rest_foot_ring', footGeo, matClay));
  footMesh.position.set(0, L.matH + (L.footH + 0.006 * S) * 0.5, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  const padGeo = makeRoundedBox(0.032 * S, 0.006 * S, 0.028 * S, 0.0025 * S, 1, 2.4);
  let padIdx = 1;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`rest_foot_pad_${padIdx++}`, padGeo, matClay);
      pad.position.set(sx * L.bodyW * 0.30, L.matH + 0.003 * S, sz * L.bodyD * 0.27);
      animGroup.add(pad);
    }
  }
  padGeo.dispose();

  // Primary sculpted concave ceramic saddle body via multi-station loft
  const halfW = L.bodyW * 0.46;
  const midY = (L.cradleCenterY + L.endCenterY) * 0.52;
  const saddlePath = [
    [-halfW, L.endCenterY, 0],
    [-halfW * 0.72, midY + 0.004 * S, 0],
    [-halfW * 0.34, L.cradleCenterY + 0.003 * S, 0],
    [0, L.cradleCenterY, 0],
    [halfW * 0.34, L.cradleCenterY + 0.003 * S, 0],
    [halfW * 0.72, midY + 0.004 * S, 0],
    [halfW, L.endCenterY, 0]
  ];
  const halfD = L.bodyD * 0.48;
  const saddleStations = [
    { t: 0.00, profile: saddleProfile, scaleX: L.endRx, scaleY: halfD * 1.06 },
    { t: 0.16, profile: saddleProfile, scaleX: L.endRx * 0.92, scaleY: halfD * 1.00 },
    { t: 0.35, profile: saddleProfile, scaleX: L.cradleRx * 1.06, scaleY: halfD * 0.90 },
    { t: 0.50, profile: saddleProfile, scaleX: L.cradleRx, scaleY: halfD * 0.88 },
    { t: 0.65, profile: saddleProfile, scaleX: L.cradleRx * 1.06, scaleY: halfD * 0.90 },
    { t: 0.84, profile: saddleProfile, scaleX: L.endRx * 0.92, scaleY: halfD * 1.00 },
    { t: 1.00, profile: saddleProfile, scaleX: L.endRx, scaleY: halfD * 1.06 }
  ];
  const bodyGeo = makeLoftSurface(saddlePath, saddleStations, {
    tubularSeg: 24, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const bodyMesh = markNamedPart(makeMesh('rest_ceramic_body', bodyGeo, matGlaze));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Sculpted end bolster caps & gilded kintsugi collar bands
  const rBolster = L.endRx * 0.96;
  const bolsterGeo = makeLatheProfile([
    [0, 0], [rBolster * 0.95, 0], [rBolster * 1.04, 0.016 * S],
    [rBolster * 0.82, 0.032 * S], [rBolster * 0.42, 0.040 * S], [0, 0.042 * S]
  ], 16, [1.0, 1.0, (halfD * 1.04) / rBolster]);
  const collarRingPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    collarRingPts.push([0, Math.cos(a) * L.endRx * 0.98, Math.sin(a) * halfD * 1.05]);
  }
  const collarGeo = makeTaperedTube(collarRingPts, 0.0055 * S, 16, 6, { closed: true, profile: 'strap' });

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const cap = markNamedPart(makeMesh(`rest_bolster_${side}`, bolsterGeo, matGlaze));
    cap.position.set(sx * (halfW - 0.008 * S), L.endCenterY, 0);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(cap);

    const collar = makeMesh(`rest_gold_collar_${side}`, collarGeo, matGold);
    collar.position.set(sx * (halfW - 0.004 * S), L.endCenterY, 0);
    animGroup.add(collar);
  }
  bolsterGeo.dispose();
  collarGeo.dispose();

  // Top cradle alignment ribs (keep chopsticks nested cleanly)
  const ribZ = halfD * 0.78;
  const ribPts = [
    [0, L.cradleTopY - 0.003 * S, -ribZ],
    [0, L.cradleTopY + 0.002 * S, 0],
    [0, L.cradleTopY - 0.003 * S, ribZ]
  ];
  const ribGeo = makeTaperedTube(ribPts, [0.003 * S, 0.0048 * S, 0.003 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
  for (const [rIdx, rx] of [[1, -0.046 * S], [2, 0.046 * S]]) {
    const rib = makeMesh(`rest_cradle_ridge_${rIdx}`, ribGeo, matGlaze);
    rib.position.set(rx, 0, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Flowing asymmetric kintsugi gold lacquer repair veins (front_34 & back_34 visual continuity)
  const kintsugiPtsA = [
    [halfW * 0.56, L.endCenterY + L.endRx * 0.25, halfD * 0.94],
    [halfW * 0.28, L.cradleCenterY + L.cradleRx * 0.55, halfD * 0.88],
    [0.012 * S, L.cradleTopY + 0.001 * S, halfD * 0.22],
    [-halfW * 0.26, L.cradleCenterY + L.cradleRx * 0.45, -halfD * 0.86],
    [-halfW * 0.58, L.endCenterY - L.endRx * 0.15, -halfD * 0.96]
  ];
  const kintsugiGeoA = makeTaperedTube(kintsugiPtsA, [0.0032 * S, 0.0042 * S, 0.0038 * S, 0.0040 * S, 0.0028 * S], 18, 6, { profile: 'round' });
  animGroup.add(markNamedPart(makeMesh('rest_kintsugi_seam_1', kintsugiGeoA, matGold)));
  kintsugiGeoA.dispose();

  const kintsugiPtsB = [
    [halfW * 0.28, L.cradleCenterY + L.cradleRx * 0.55, halfD * 0.88],
    [halfW * 0.14, L.cradleCenterY - L.cradleRx * 0.18, halfD * 0.90],
    [halfW * 0.34, L.cradleCenterY - L.cradleRx * 0.58, halfD * 0.84]
  ];
  const kintsugiGeoB = makeTaperedTube(kintsugiPtsB, [0.0035 * S, 0.0028 * S, 0.0020 * S], 10, 6, { profile: 'round' });
  animGroup.add(makeMesh('rest_kintsugi_seam_2', kintsugiGeoB, matGold));
  kintsugiGeoB.dispose();

  // Relief sakura blossom focal accent on front-left raised shoulder
  const blossomOrigin = [-halfW * 0.68, midY + 0.006 * S, halfD * 0.94];
  const petalGeo = makeSmoothBlob(0.015 * S, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 0.88, scaleY: 1.25, scaleZ: 0.42, seed: 11
  });
  for (let p = 0; p < 5; p++) {
    const ang = (p / 5) * Math.PI * 2 + 0.18;
    const petal = makeMesh(`rest_blossom_petal_${p + 1}`, petalGeo, matPetal);
    petal.position.set(
      blossomOrigin[0] + Math.cos(ang) * 0.015 * S,
      blossomOrigin[1] + Math.sin(ang) * 0.015 * S,
      blossomOrigin[2] + 0.002 * S
    );
    petal.rotation.set(0.12 * Math.sin(ang), -0.18, ang - Math.PI * 0.5);
    animGroup.add(petal);
  }
  petalGeo.dispose();

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
  const blossomCore = markNamedPart(makeMesh('rest_blossom_core', coreGeo, matCore, false));
  blossomCore.position.set(blossomOrigin[0], blossomOrigin[1], blossomOrigin[2] + 0.008 * S);
  blossomCore.rotation.set(0.25, 0.4, 0.15);
  animGroup.add(blossomCore);
  coreGeo.dispose();

  // Back-3/4 artisan kiln seal plaque + canvas decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  const backPlaque = markNamedPart(makeMesh('rest_back_plaque', plaqueGeo, matClay));
  backPlaque.position.set(halfW * 0.44, midY - 0.004 * S, -halfD * 0.94);
  animGroup.add(backPlaque);
  plaqueGeo.dispose();

  const matKilnSeal = makeCanvasDecal('mat_kiln_seal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B8332A';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 48px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('陶', w * 0.5, h * 0.54, w - 48);
  }, { width: 128, height: 128, roughness: 0.48, metalness: 0.05 });
  mountSurfaceDecal('rest_kiln_seal', backPlaque, matKilnSeal, [0.036 * S, 0.028 * S], {
    face: '-z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Optional pair of tapered lacquerware chopsticks resting in the saddle
  if (hasChopsticks) {
    const yCradleCenter = L.cradleTopY + L.rShaftMid - 0.002 * S;
    const yRearCenter = L.matH + L.rShaftRear + 0.001 * S;
    const sinPitch = Math.max(0.04, Math.min(0.32, (yCradleCenter - yRearCenter) / L.stickRearLen));
    const pitchRad = Math.asin(sinPitch);

    const stickGeo = makeLatheProfile([
      [0, -L.stickRearLen],
      [L.rShaftRear * 0.92, -L.stickRearLen],
      [L.rShaftRear, -L.stickRearLen + 0.010 * S],
      [L.rShaftMid, 0],
      [L.rShaftTip * 1.15, L.stickFrontLen - 0.012 * S],
      [L.rShaftTip, L.stickFrontLen],
      [0, L.stickFrontLen + 0.002 * S]
    ], 12);
    const stickCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -L.stickRearLen * 0.64],
      [L.rShaftRear * 1.08, -L.stickRearLen * 0.64],
      [L.rShaftRear * 1.08, -L.stickRearLen * 0.54],
      [0, -L.stickRearLen * 0.54]
    ], 12));
    const stickCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -L.stickRearLen - 0.005 * S],
      [L.rShaftRear * 0.96, -L.stickRearLen - 0.005 * S],
      [L.rShaftRear * 1.04, -L.stickRearLen + 0.012 * S],
      [0, -L.stickRearLen + 0.012 * S]
    ], 12));

    const stickOffsets = [
      { idx: 1, x: -0.016 * S, yaw: -0.028 + (rand() - 0.5) * 0.012 },
      { idx: 2, x: 0.016 * S, yaw: 0.024 + (rand() - 0.5) * 0.012 }
    ];
    for (const st of stickOffsets) {
      const stick = markNamedPart(makeMesh(`lacquer_chopstick_${st.idx}`, stickGeo, matLacquer));
      stick.position.set(st.x, yCradleCenter, 0);
      stick.rotation.set(Math.PI * 0.5 - pitchRad, st.yaw, 0);
      animGroup.add(stick);

      const ferrule = makeMesh(`chopstick_gold_collar_${st.idx}`, stickCollarGeo, matGold);
      ferrule.position.copy(stick.position);
      ferrule.rotation.copy(stick.rotation);
      animGroup.add(ferrule);

      const endCap = makeMesh(`chopstick_end_cap_${st.idx}`, stickCapGeo, matGold);
      endCap.position.copy(stick.position);
      endCap.rotation.copy(stick.rotation);
      animGroup.add(endCap);
    }
    stickGeo.dispose();
    stickCollarGeo.dispose();
    stickCapGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.cradleCenterY, 0], [0, 0, 0], { provides: 'pickup' });
  addSocket('rest_cradle', animGroup, [0, L.cradleTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
  addAutoCollider(animGroup, {
    name: 'col_chopstick_rest_main',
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