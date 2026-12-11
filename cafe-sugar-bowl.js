// Asset: cafe_sugar_bowl | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Vinyl-Chibi Tabletop Prop
// Features: Hollow double-walled porcelain bowl, turned walnut saucer, brass rim/spoon, sugar mound & cubes, cafe decal

export const meta = {
  id: 'cafe_sugar_bowl',
  name: 'Cafe Sugar Bowl',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['cafe', 'sugar', 'bowl', 'tableware', 'ceramic', 'food', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for carrying or snapping onto cafe tables and trays'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'parisian_cream',
      options: ['parisian_cream', 'bistro_cobalt', 'matcha_ceramic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.21,
      max: 0.33,
      step: 0.02
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.40,
      max: 0.95,
      step: 0.08
    },
    hasServingSpoon: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Parisian Cream Sugar Bowl',
      values: { colorway: 'parisian_cream', accentColor: '', bowlWidth: 0.26, fillRatio: 0.78, hasServingSpoon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Petite Matcha Bowl',
      values: { colorway: 'matcha_ceramic', accentColor: '', bowlWidth: 0.21, fillRatio: 0.45, hasServingSpoon: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Bistro Sugar Jar',
      values: { colorway: 'bistro_cobalt', accentColor: '', bowlWidth: 0.33, fillRatio: 0.95, hasServingSpoon: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Cafe Glow',
      values: { colorway: 'bistro_cobalt', accentColor: '#FF9E2C', bowlWidth: 0.28, fillRatio: 0.82, hasServingSpoon: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Covered Minimalist Bowl',
      values: { colorway: 'parisian_cream', accentColor: '#D4A24C', bowlWidth: 0.30, fillRatio: 0.60, hasServingSpoon: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cafe_ceramic_espresso_cup',
    'cafe_milk_frothing_pitcher',
    'cafe_butter_croissant_plate',
    'cafe_brass_french_press'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
    makeRoundedBox, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['parisian_cream', 'bistro_cobalt', 'matcha_ceramic'], 'parisian_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlWidth = clamp(options.bowlWidth, 0.21, 0.33, 0.26);
  const fillRatio = clamp(options.fillRatio, 0.40, 0.95, 0.78);
  const hasServingSpoon = options.hasServingSpoon !== undefined ? Boolean(options.hasServingSpoon) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlWidth, fillRatio, hasServingSpoon, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    parisian_cream: { ceramic: '#F7EFE2', trim: '#C93B4B', wood: '#8B5A32', brass: '#D4A24C', sugar: '#FFF9F0', gem: '#FF9E2C' },
    bistro_cobalt:  { ceramic: '#2F5FA8', trim: '#F4E6C8', wood: '#6E4726', brass: '#E2B454', sugar: '#FFF8EE', gem: '#FF9E2C' },
    matcha_ceramic: { ceramic: '#6E9A68', trim: '#F2E7D3', wood: '#9C6B3F', brass: '#C99B49', sugar: '#FAF0DC', gem: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.parisian_cream;
  const gemHex = resolveHex(accentColor, pal.gem);

  const rBelly = bowlWidth * 0.5 * S;
  const rNeck = rBelly * 0.76;
  const rFoot = rBelly * 0.66;
  const rSaucer = rBelly * 1.48;
  const saucerH = 0.028 * S;
  const bowlBaseY = 0.018 * S;
  const bowlH = 0.22 * S;
  const lidH = 0.076 * S;
  const rLid = rNeck * 1.03;
  const finialH = 0.052 * S;
  const rCube = 0.015 * S;

  const L = strictLayout({
    S, rBelly, rNeck, rFoot, rSaucer, saucerH, bowlBaseY, bowlH, lidH, rLid, finialH, rCube,
    hasServingSpoon
  });

  const matCeramic = makeMat('mat_bowl_ceramic', 'primary_surface', {
    color: pal.ceramic,
    roughness: 0.24,
    metalness: 0.04,
    clearcoat: 0.42,
    clearcoatRoughness: 0.14,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_bowl_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.34,
    metalness: 0.05
  });
  const matWood = makeMat('mat_saucer_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matBrass = makeMat('mat_cafe_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSugar = makeMat('mat_sugar_crystals', 'organic_skin', {
    color: pal.sugar,
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'stone',
    aoMode: 'warm'
  });
  const matGem = makeMat('mat_cafe_emblem_glow', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.parisian_cream;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_bowl_ceramic) matByName.mat_bowl_ceramic.color.set(p.ceramic);
    if (matByName.mat_bowl_trim) matByName.mat_bowl_trim.color.set(p.trim);
    if (matByName.mat_saucer_wood) matByName.mat_saucer_wood.color.set(p.wood);
    if (matByName.mat_cafe_brass) matByName.mat_cafe_brass.color.set(p.brass);
    if (matByName.mat_sugar_crystals) matByName.mat_sugar_crystals.color.set(p.sugar);
    if (matByName.mat_cafe_emblem_glow) {
      matByName.mat_cafe_emblem_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cafe_emblem_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_cafe_emblem_glow, gHex, 1.35);
    }
  });

  const evalBowlOuterR = (localY) => {
    const u = Math.max(0, Math.min(1, localY / L.bowlH));
    if (u < 0.14) return L.rFoot * (0.94 + 0.06 * (1 - u / 0.14));
    const t = (u - 0.14) / 0.86;
    const bell = Math.sin(t * Math.PI * 0.88);
    return L.rFoot * 0.94 + (L.rBelly - L.rFoot * 0.94) * bell - (L.rBelly - L.rNeck) * Math.pow(t, 2.2) * 0.35;
  };

  const saucerGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rSaucer * 0.78, 0.004 * S],
    [L.rSaucer * 0.96, L.saucerH * 0.55],
    [L.rSaucer, L.saucerH],
    [L.rSaucer * 0.92, L.saucerH + 0.004 * S],
    [L.rSaucer * 0.86, L.saucerH * 0.78],
    [L.rFoot * 1.06, L.saucerH * 0.72],
    [L.rFoot * 1.02, L.bowlBaseY - 0.002 * S],
    [0, L.bowlBaseY - 0.002 * S]
  ], 24);
  const saucerMesh = markNamedPart(makeMesh('sugar_saucer_base', saucerGeo, matWood));
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  const saucerRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rSaucer * 0.96, L.saucerH * 0.62],
    [L.rSaucer + 0.005 * S, L.saucerH * 0.78],
    [L.rSaucer + 0.005 * S, L.saucerH + 0.005 * S],
    [L.rSaucer * 0.94, L.saucerH + 0.006 * S],
    [L.rSaucer * 0.96, L.saucerH * 0.62]
  ], 24));
  animGroup.add(makeMesh('sugar_saucer_brass_rim', saucerRimGeo, matBrass));
  saucerRimGeo.dispose();

  const footPadGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.008 * S, 8);
  for (let i = 0; i < 4; i++) {
    const a = (i * 0.5 + 0.25) * Math.PI;
    const pad = makeMesh(`sugar_saucer_foot_${i + 1}`, footPadGeo, matBrass);
    pad.position.set(Math.cos(a) * L.rSaucer * 0.68, 0.004 * S, Math.sin(a) * L.rSaucer * 0.68);
    animGroup.add(pad);
  }
  footPadGeo.dispose();

  const bowlGeo = makeLatheProfile([
    [0, L.bowlBaseY],
    [L.rFoot, L.bowlBaseY],
    [L.rFoot * 0.92, L.bowlBaseY + L.bowlH * 0.12],
    [L.rBelly * 0.96, L.bowlBaseY + L.bowlH * 0.34],
    [L.rBelly, L.bowlBaseY + L.bowlH * 0.52],
    [L.rBelly * 0.93, L.bowlBaseY + L.bowlH * 0.76],
    [L.rNeck * 0.98, L.bowlBaseY + L.bowlH * 0.92],
    [L.rNeck * 1.07, L.bowlBaseY + L.bowlH],
    [L.rNeck * 0.92, L.bowlBaseY + L.bowlH + 0.005 * S],
    [L.rNeck * 0.84, L.bowlBaseY + L.bowlH - 0.008 * S],
    [L.rBelly * 0.80, L.bowlBaseY + L.bowlH * 0.50],
    [L.rFoot * 0.72, L.bowlBaseY + 0.032 * S],
    [0, L.bowlBaseY + 0.028 * S]
  ], 26);
  const bowlMesh = markNamedPart(makeMesh('sugar_bowl_body', bowlGeo, matCeramic));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const stripeY0 = L.bowlH * 0.64;
  const stripeY1 = L.bowlH * 0.76;
  const stripeGeo = makeLatheProfile([
    [evalBowlOuterR(stripeY0) - 0.002 * S, L.bowlBaseY + stripeY0],
    [evalBowlOuterR(stripeY0) + 0.005 * S, L.bowlBaseY + stripeY0 + 0.004 * S],
    [evalBowlOuterR(stripeY1) + 0.005 * S, L.bowlBaseY + stripeY1 - 0.004 * S],
    [evalBowlOuterR(stripeY1) - 0.002 * S, L.bowlBaseY + stripeY1]
  ], 24);
  animGroup.add(makeMesh('sugar_bowl_stripe_band', stripeGeo, matTrim));
  stripeGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rNeck * 0.94, L.bowlBaseY + L.bowlH - 0.014 * S],
    [L.rNeck * 1.11, L.bowlBaseY + L.bowlH - 0.006 * S],
    [L.rNeck * 1.11, L.bowlBaseY + L.bowlH + 0.007 * S],
    [L.rNeck * 0.90, L.bowlBaseY + L.bowlH + 0.008 * S],
    [L.rNeck * 0.89, L.bowlBaseY + L.bowlH - 0.004 * S]
  ], 24));
  animGroup.add(markNamedPart(makeMesh('sugar_bowl_brass_collar', collarGeo, matBrass)));
  collarGeo.dispose();

  const handleCollarGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
    const yTop = L.bowlH * 0.78;
    const yBot = L.bowlH * 0.34;
    const rTopIn = evalBowlOuterR(yTop) - 0.014 * S;
    const rBotIn = evalBowlOuterR(yBot) - 0.014 * S;
    const rPeak = L.rBelly + 0.056 * S;
    const hPts = [
      [sgn * rTopIn, L.bowlBaseY + yTop, 0],
      [sgn * (rTopIn + 0.044 * S), L.bowlBaseY + yTop + 0.014 * S, 0],
      [sgn * rPeak, L.bowlBaseY + L.bowlH * 0.60, 0],
      [sgn * (rPeak - 0.010 * S), L.bowlBaseY + L.bowlH * 0.42, 0],
      [sgn * rBotIn, L.bowlBaseY + yBot, 0]
    ];
    const hGeo = makeTaperedTube(hPts, [0.013 * S, 0.015 * S, 0.014 * S, 0.012 * S, 0.012 * S], 14, 8, { profile: 'd_trim' });
    animGroup.add(markNamedPart(makeMesh(`sugar_handle_${tag}`, hGeo, matCeramic)));
    hGeo.dispose();

    const cTop = makeMesh(`sugar_handle_mount_${tag}_top`, handleCollarGeo, matBrass);
    cTop.position.set(sgn * (evalBowlOuterR(yTop) + 0.003 * S), L.bowlBaseY + yTop, 0);
    animGroup.add(cTop);

    const cBot = makeMesh(`sugar_handle_mount_${tag}_bot`, handleCollarGeo, matBrass);
    cBot.position.set(sgn * (evalBowlOuterR(yBot) + 0.003 * S), L.bowlBaseY + yBot, 0);
    animGroup.add(cBot);
  }
  handleCollarGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.068 * S, 0.018 * S, 0.007 * S, 2, 2.5));
  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));

  const frontPlaque = markNamedPart(makeMesh('sugar_front_plaque', plaqueGeo, matBrass));
  frontPlaque.position.set(0, L.bowlBaseY + L.bowlH * 0.50, L.rBelly + 0.003 * S);
  animGroup.add(frontPlaque);

  const backPlaque = makeMesh('sugar_back_plaque', plaqueGeo, matBrass);
  backPlaque.position.set(0, L.bowlBaseY + L.bowlH * 0.50, -(L.rBelly + 0.003 * S));
  animGroup.add(backPlaque);
  plaqueGeo.dispose();

  const frontJewel = makeMesh('sugar_front_jewel', jewelGeo, matGem, false);
  frontJewel.position.set(0, L.bowlBaseY + L.bowlH * 0.50 + 0.036 * S, L.rBelly + 0.010 * S);
  animGroup.add(frontJewel);

  const backJewel = makeMesh('sugar_back_jewel', jewelGeo, matGem, false);
  backJewel.position.set(0, L.bowlBaseY + L.bowlH * 0.50, -(L.rBelly + 0.014 * S));
  animGroup.add(backJewel);

  const matLabelDecal = makeCanvasDecal('mat_cafe_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF7EA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C6923A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#4A2E1B';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUCRE', w * 0.5, h * 0.44, w - 48);
    ctx2d.fillStyle = '#9C6B3F';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CAFÉ ARTISAN', w * 0.5, h * 0.74, w - 56);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.08 });
  mountSurfaceDecal('sugar_front_decal', frontPlaque, matLabelDecal, [0.098 * S, 0.052 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const moundTopY = L.bowlBaseY + 0.045 * S + (L.bowlH - 0.072 * S) * fillRatio;
  const rMound = L.rNeck * 0.76;
  const moundGeo = makeSmoothBlob(rMound, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.4, scaleX: 1.0, scaleY: 0.44, scaleZ: 1.0, seed: 19
  });
  const moundMesh = markNamedPart(makeMesh('sugar_mound_fill', moundGeo, matSugar));
  moundMesh.position.set(0, moundTopY - rMound * 0.24, 0);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const cubeGeo = makeRoundedBox(L.rCube * 2, L.rCube * 1.85, L.rCube * 2, 0.004 * S, 2, 2.35);
  const innerCubeOffsets = [
    [-0.024, 0.010, 0.018],
    [0.022, 0.012, -0.016],
    [0.002, 0.018, 0.004],
    [-0.016, 0.008, -0.022]
  ];
  for (let i = 0; i < innerCubeOffsets.length; i++) {
    const [cx, cy, cz] = innerCubeOffsets[i];
    const cube = makeMesh(`sugar_cube_inner_${i + 1}`, cubeGeo, matSugar);
    cube.position.set(cx * S, moundTopY + cy * S, cz * S);
    cube.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI, (rand() - 0.5) * 0.35);
    animGroup.add(cube);
  }

  const lidGroup = makeGroup('sugar_lid_assembly');
  if (L.hasServingSpoon) {
    lidGroup.position.set(-0.022 * S, L.bowlBaseY + L.bowlH + 0.012 * S, -0.018 * S);
    lidGroup.rotation.set(-0.16, 0, 0.20);
  } else {
    lidGroup.position.set(0, L.bowlBaseY + L.bowlH - 0.002 * S, 0);
  }
  animGroup.add(lidGroup);

  const lidGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rNeck * 0.80, -0.006 * S],
    [L.rNeck * 0.82, 0.006 * S],
    [L.rLid, 0.008 * S],
    [L.rLid * 0.96, L.lidH * 0.38],
    [L.rLid * 0.68, L.lidH * 0.78],
    [L.rLid * 0.28, L.lidH],
    [0, L.lidH + 0.004 * S]
  ], 24);
  lidGroup.add(markNamedPart(makeMesh('sugar_lid_dome', lidGeo, matCeramic)));
  lidGeo.dispose();

  const lidTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rLid * 0.96, 0.004 * S],
    [L.rLid + 0.006 * S, 0.008 * S],
    [L.rLid + 0.006 * S, 0.020 * S],
    [L.rLid * 0.93, 0.022 * S]
  ], 24));
  lidGroup.add(makeMesh('sugar_lid_rim_band', lidTrimGeo, matTrim));
  lidTrimGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lidH - 0.006 * S],
    [0.022 * S, L.lidH - 0.006 * S],
    [0.012 * S, L.lidH + L.finialH * 0.32],
    [0.024 * S, L.lidH + L.finialH * 0.68],
    [0.016 * S, L.lidH + L.finialH * 0.92],
    [0, L.lidH + L.finialH]
  ], 16));
  lidGroup.add(markNamedPart(makeMesh('sugar_lid_finial', finialGeo, matBrass)));
  finialGeo.dispose();

  const finialGem = makeMesh('sugar_lid_finial_gem', jewelGeo, matGem, false);
  finialGem.position.set(0, L.lidH + L.finialH + 0.006 * S, 0);
  finialGem.scale.setScalar(1.25);
  lidGroup.add(finialGem);
  jewelGeo.dispose();

  if (L.hasServingSpoon) {
    const spoonPts = [
      [0.024 * S, moundTopY - 0.012 * S, 0.022 * S],
      [0.056 * S, L.bowlBaseY + L.bowlH * 0.86, 0.048 * S],
      [0.092 * S, L.bowlBaseY + L.bowlH + 0.022 * S, 0.072 * S],
      [0.122 * S, L.bowlBaseY + L.bowlH + 0.088 * S, 0.096 * S]
    ];
    const spoonStemGeo = bakeConvexEdgeHighlight(makeTaperedTube(spoonPts, [0.006 * S, 0.0065 * S, 0.0075 * S, 0.009 * S], 14, 8, { profile: 'strap' }));
    animGroup.add(markNamedPart(makeMesh('sugar_spoon_stem', spoonStemGeo, matBrass)));
    spoonStemGeo.dispose();

    const scoopGeo = makeSmoothBlob(0.024 * S, {
      wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.2, scaleX: 0.88, scaleY: 0.36, scaleZ: 1.25, seed: 5
    });
    const scoopMesh = makeMesh('sugar_spoon_scoop', scoopGeo, matBrass);
    scoopMesh.position.set(0.018 * S, moundTopY - 0.014 * S, 0.016 * S);
    scoopMesh.rotation.set(0.45, 0.65, -0.35);
    animGroup.add(scoopMesh);
    scoopGeo.dispose();

    const spoonBeadGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
    const spoonBead = makeMesh('sugar_spoon_finial', spoonBeadGeo, matTrim);
    spoonBead.position.set(0.124 * S, L.bowlBaseY + L.bowlH + 0.092 * S, 0.098 * S);
    animGroup.add(spoonBead);
    spoonBeadGeo.dispose();

    const saucerDeckY = L.saucerH * 0.74;
    const rDeck = L.rBelly * 1.15;
    for (const [ci, angDeg, tiltY] of [[1, 34, 0.35], [2, 56, 1.15]]) {
      const a = (angDeg * Math.PI) / 180;
      const sc = makeMesh(`sugar_cube_saucer_${ci}`, cubeGeo, matSugar);
      sc.position.set(Math.cos(a) * rDeck, saucerDeckY + L.rCube * 0.92, Math.sin(a) * rDeck);
      sc.rotation.set(0, tiltY, 0);
      animGroup.add(sc);
    }

    const stirStickGeo = makeTaperedTube([
      [-0.085 * S, saucerDeckY + 0.008 * S, rDeck * 0.92],
      [-0.020 * S, saucerDeckY + 0.009 * S, rDeck * 1.02],
      [0.045 * S, saucerDeckY + 0.008 * S, rDeck * 0.96]
    ], 0.0075 * S, 10, 8, { profile: 'round' });
    animGroup.add(makeMesh('sugar_cinnamon_stirrer', stirStickGeo, matWood));
    stirStickGeo.dispose();
  }
  cubeGeo.dispose();

  addSocket('pickup_center', animGroup, [0, L.bowlBaseY + L.bowlH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_cafe_sugar_bowl',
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