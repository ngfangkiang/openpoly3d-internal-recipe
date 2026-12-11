// Asset: farm_scarecrow_post | Pack: farm | OpenPoly3D V1.0 Recipe
// Vinyl chibi harvest scarecrow post with straw hat, patchwork tunic, pumpkins, hanging lantern, and perched crow.
// Rig: static_diorama | Pivot: bottom-center | Front: +Z

export const meta = {
  id: 'farm_scarecrow_post',
  name: 'Farm Scarecrow Post',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'night_lantern', 'farm_landmark', 'customizable_colorway'],
  sceneTags: ['farm', 'scarecrow', 'harvest', 'autumn', 'prop', 'diorama', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front soil mound footing for placing harvest baskets or tools',
    roof_mount: 'Straw hat crown perch for small birds or seasonal ornaments',
    lantern_mount: 'Right crossbar hook anchor for hanging lanterns or harvest chimes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harvest_autumn',
      options: ['harvest_autumn', 'meadow_spring', 'twilight_pumpkin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.85,
      max: 2.45,
      step: 0.15
    },
    armSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.40,
      min: 1.15,
      max: 1.65,
      step: 0.10
    },
    hasLanternAndCrow: {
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
      label: 'Autumn Harvest Scarecrow',
      values: { colorway: 'harvest_autumn', accentColor: '', postHeight: 2.15, armSpan: 1.40, hasLanternAndCrow: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Post',
      values: { colorway: 'meadow_spring', accentColor: '', postHeight: 1.85, armSpan: 1.15, hasLanternAndCrow: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Orchard Guardian',
      values: { colorway: 'harvest_autumn', accentColor: '', postHeight: 2.45, armSpan: 1.65, hasLanternAndCrow: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Twilight Lantern Watch',
      values: { colorway: 'twilight_pumpkin', accentColor: '#FF9E2C', postHeight: 2.20, armSpan: 1.45, hasLanternAndCrow: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Meadow Sentinel',
      values: { colorway: 'meadow_spring', accentColor: '#3B8C5A', postHeight: 2.30, armSpan: 1.55, hasLanternAndCrow: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'farm_wooden_windmill',
    'farm_hay_bale_stack',
    'farm_pumpkin_patch_tile',
    'farm_timber_fence_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
    makeTaperedTube, makeBeveledExtrude, makeCurvedPatch, makeFaceted,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harvest_autumn', 'meadow_spring', 'twilight_pumpkin'], 'harvest_autumn');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 1.85, 2.45, 2.15);
  const armSpan = clamp(options.armSpan, 1.15, 1.65, 1.40);
  const hasLanternAndCrow = options.hasLanternAndCrow !== undefined ? Boolean(options.hasLanternAndCrow) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, armSpan, hasLanternAndCrow, nightMode, scale: S
  });

  inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    harvest_autumn: {
      coat: '#B84A39', patch: '#3B6E8C', bandana: '#D9822B', hatBand: '#9E2A2B',
      burlap: '#D9B98A', straw: '#E5BE67', wood: '#8B5E3C', soil: '#6B4E37',
      grass: '#6A994E', pumpkin: '#E07A22', glow: '#FF9E2C'
    },
    meadow_spring: {
      coat: '#3B7A57', patch: '#D4A24C', bandana: '#C93B4B', hatBand: '#2F6FD6',
      burlap: '#E2C89E', straw: '#EDD07A', wood: '#9C6B3F', soil: '#74563D',
      grass: '#56A846', pumpkin: '#E88B28', glow: '#FFBE42'
    },
    twilight_pumpkin: {
      coat: '#4A4E69', patch: '#8E323C', bandana: '#D96B27', hatBand: '#5E3A73',
      burlap: '#CBB089', straw: '#D9AE5B', wood: '#6E4726', soil: '#524035',
      grass: '#486B43', pumpkin: '#D9651E', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.harvest_autumn;
  const glowHex = resolveHex(accentColor, pal.glow);

  const moundH = 0.22 * S;
  const rMound = 0.56 * S;
  const postW = 0.13 * S;
  const postH = postHeight * S;
  const postBaseY = moundH * 0.35;
  const shoulderY = postBaseY + postH * 0.67;
  const armSpanS = armSpan * S;
  const armThick = 0.095 * S;
  const torsoW = 0.46 * S;
  const torsoH = 0.64 * S;
  const torsoD = 0.30 * S;
  const waistY = shoulderY - torsoH * 0.56;
  const neckY = shoulderY + 0.08 * S;
  const rHead = 0.20 * S;
  const headY = neckY + rHead * 0.96;
  const rHatBrim = rHead * 2.10;
  const hatY = headY + rHead * 0.58;
  const rLantern = 0.085 * S;
  const lanternX = -armSpanS * 0.43;
  const lanternTopY = shoulderY - 0.17 * S;
  const crowX = armSpanS * 0.39;
  const crowY = shoulderY + armThick * 0.5 + 0.072 * S;

  const L = strictLayout({
    S, moundH, rMound, postW, postH, postBaseY, shoulderY, armSpanS, armThick,
    torsoW, torsoH, torsoD, waistY, neckY, rHead, headY, rHatBrim, hatY,
    rLantern, lanternX, lanternTopY, crowX, crowY
  });

  const matSoil = makeMat('mat_scarecrow_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02 });
  const matStone = makeMat('mat_scarecrow_stone', 'stone_mineral', { color: '#7A828E', roughness: 0.88, metalness: 0.02 });
  const matWood = makeMat('mat_scarecrow_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
  const matBurlap = makeMat('mat_scarecrow_burlap', 'cloth_accent', { color: pal.burlap, roughness: 0.86, metalness: 0.01, microKind: 'woven_basket' });
  const matStraw = makeMat('mat_scarecrow_straw', 'secondary_trim', { color: pal.straw, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket' });
  const matCoat = makeMat('mat_scarecrow_coat', 'primary_surface', { color: pal.coat, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
  const matPatch = makeMat('mat_scarecrow_patch', 'cloth_accent', { color: pal.patch, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
  const matBandana = makeMat('mat_scarecrow_bandana', 'cloth_accent', { color: pal.bandana, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
  const matHatBand = makeMat('mat_scarecrow_hatband', 'cloth_accent', { color: pal.hatBand, roughness: 0.76, metalness: 0.02 });
  const matRope = makeMat('mat_scarecrow_rope', 'secondary_trim', { color: '#B58D56', roughness: 0.84, metalness: 0.01, microKind: 'woven_basket' });
  const matGrass = makeMat('mat_scarecrow_grass', 'primary_surface', { color: pal.grass, roughness: 0.84, metalness: 0.02 });
  const matPumpkin = makeMat('mat_scarecrow_pumpkin', 'organic_skin', { color: pal.pumpkin, roughness: 0.48, metalness: 0.04 });
  const matIron = makeMat('mat_scarecrow_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
  const matBrass = makeMat('mat_scarecrow_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matButton = makeMat('mat_scarecrow_button', 'secondary_trim', { color: '#262B33', roughness: 0.14, metalness: 0.12 });
  const matCrow = makeMat('mat_scarecrow_crow', 'organic_skin', { color: '#242938', roughness: 0.32, metalness: 0.10 });
  const matGlass = makeMat('mat_scarecrow_glass', 'glass_clear', {
    color: '#FFF2CC', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_scarecrow_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harvest_autumn;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scarecrow_coat) matByName.mat_scarecrow_coat.color.set(p.coat);
    if (matByName.mat_scarecrow_patch) matByName.mat_scarecrow_patch.color.set(p.patch);
    if (matByName.mat_scarecrow_bandana) matByName.mat_scarecrow_bandana.color.set(p.bandana);
    if (matByName.mat_scarecrow_hatband) matByName.mat_scarecrow_hatband.color.set(p.hatBand);
    if (matByName.mat_scarecrow_burlap) matByName.mat_scarecrow_burlap.color.set(p.burlap);
    if (matByName.mat_scarecrow_straw) matByName.mat_scarecrow_straw.color.set(p.straw);
    if (matByName.mat_scarecrow_wood) matByName.mat_scarecrow_wood.color.set(p.wood);
    if (matByName.mat_scarecrow_soil) matByName.mat_scarecrow_soil.color.set(p.soil);
    if (matByName.mat_scarecrow_grass) matByName.mat_scarecrow_grass.color.set(p.grass);
    if (matByName.mat_scarecrow_pumpkin) matByName.mat_scarecrow_pumpkin.color.set(p.pumpkin);
    if (matByName.mat_scarecrow_lantern_core) {
      matByName.mat_scarecrow_lantern_core.color.set(g);
      setDayEmissive(matByName.mat_scarecrow_lantern_core, g, 0.24);
      setNightEmissive(matByName.mat_scarecrow_lantern_core, g, 1.65);
    }
  });

  // 1. Soil Mound Base, Field Stones, Pumpkins & Grass Clumps
  const moundGeo = makeLatheProfile([
    [0, 0],
    [L.rMound, 0],
    [L.rMound * 0.96, L.moundH * 0.35],
    [L.rMound * 0.72, L.moundH * 0.78],
    [L.rMound * 0.36, L.moundH * 0.96],
    [0, L.moundH]
  ], 18, [1.06, 1.0, 0.96]);
  const moundMesh = markNamedPart(makeMesh('scarecrow_soil_mound', moundGeo, matSoil));
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05, seed: 3 })));
  for (const [si, sx, sy, sz, sc] of [
    [1, 0.36 * S, 0.055 * S, 0.22 * S, 1.0],
    [2, -0.38 * S, 0.048 * S, -0.18 * S, 0.85],
    [3, 0.14 * S, 0.072 * S, -0.34 * S, 0.75]
  ]) {
    const st = makeMesh(`mound_stone_${si}`, stoneGeo, matStone);
    st.position.set(sx, sy, sz);
    st.scale.setScalar(sc);
    st.rotation.y = si * 1.1;
    animGroup.add(st);
  }
  stoneGeo.dispose();

  const makePumpkinAt = (name, px, py, pz, rP) => {
    const pGeo = makeLatheProfile([
      [0, 0],
      [rP * 0.55, rP * 0.06],
      [rP * 0.98, rP * 0.38],
      [rP * 1.02, rP * 0.78],
      [rP * 0.72, rP * 1.18],
      [rP * 0.28, rP * 1.28],
      [0, rP * 1.20]
    ], 14);
    const pMesh = markNamedPart(makeMesh(name, pGeo, matPumpkin));
    pMesh.position.set(px, py, pz);
    pMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
    animGroup.add(pMesh);
    pGeo.dispose();

    const stemGeo = makeTaperedTube([
      [0, rP * 1.12, 0],
      [rP * 0.06, rP * 1.42, 0],
      [rP * 0.22, rP * 1.56, rP * 0.06]
    ], [rP * 0.14, rP * 0.10, rP * 0.06], 6, 6);
    const stem = makeMesh(`${name}_stem`, stemGeo, matGrass);
    pMesh.add(stem);
    stemGeo.dispose();
  };
  makePumpkinAt('harvest_pumpkin_front', -0.29 * S, L.moundH * 0.42, 0.25 * S, 0.135 * S);
  makePumpkinAt('harvest_pumpkin_rear', 0.26 * S, L.moundH * 0.45, -0.23 * S, 0.105 * S);

  const bladeGeo = makeBeveledExtrude([[0, 0], [0.032 * S, 0.02 * S], [0.012 * S, 0.18 * S], [-0.014 * S, 0.17 * S], [-0.032 * S, 0.02 * S]], 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
  for (const [gi, gx, gz] of [[1, 0.22 * S, 0.30 * S], [2, -0.14 * S, 0.34 * S], [3, -0.32 * S, -0.02 * S], [4, 0.34 * S, -0.05 * S]]) {
    for (let b = 0; b < 3; b++) {
      const bl = makeMesh(`grass_blade_${gi}_${b}`, bladeGeo, matGrass);
      bl.position.set(gx + (b - 1) * 0.025 * S, L.moundH * 0.38, gz);
      bl.rotation.set(0.18 + b * 0.08, gi * 0.9 + b * 2.1, (b - 1) * 0.22);
      animGroup.add(bl);
    }
  }
  bladeGeo.dispose();

  // 2. Wooden T-Post, Base Braces & Crossbar
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.020 * S, 2, 2.35, 0.88));
  const postMesh = markNamedPart(makeMesh('scarecrow_main_post', postGeo, matWood));
  postMesh.position.set(0, L.postBaseY + L.postH * 0.5, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.24, 0.065 * S, L.postW * 1.24, 0.014 * S, 2, 2.5));
  const baseCollar = makeMesh('post_iron_collar', collarGeo, matIron);
  baseCollar.position.set(0, L.moundH + 0.04 * S, 0);
  animGroup.add(baseCollar);
  collarGeo.dispose();

  makeStrutBetween('post_brace_l', [0.32 * S, 0.06 * S, 0.12 * S], [0.04 * S, L.moundH + 0.42 * S, 0.02 * S], [0.036 * S, 0.030 * S], matWood, { parent: animGroup, embed: 0.025 * S });
  makeStrutBetween('post_brace_r', [-0.30 * S, 0.06 * S, -0.14 * S], [-0.04 * S, L.moundH + 0.38 * S, -0.02 * S], [0.036 * S, 0.030 * S], matWood, { parent: animGroup, embed: 0.025 * S });

  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armSpanS, L.armThick, L.armThick, 0.018 * S, 2, 2.35));
  const crossbar = markNamedPart(makeMesh('scarecrow_crossbar', crossbarGeo, matWood));
  crossbar.position.set(0, L.shoulderY, 0);
  crossbar.rotation.z = 0.032;
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  const lashPts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    lashPts.push([Math.cos(a) * L.postW * 0.64, L.shoulderY + Math.sin(a) * L.armThick * 0.72, Math.sin(a) * L.postW * 0.64]);
  }
  const lashGeo = makeTaperedTube(lashPts, 0.018 * S, 16, 6, { closed: true });
  const lashA = makeMesh('crossbar_lashing_a', lashGeo, matRope);
  const lashB = makeMesh('crossbar_lashing_b', lashGeo, matRope);
  lashB.rotation.y = Math.PI * 0.5;
  animGroup.add(lashA, lashB);
  lashGeo.dispose();

  // 3. Patchwork Coat, Sleeves, Belt, Bandana & Straw Tufts
  const coatGeo = makeRoundedBox(L.torsoW, L.torsoH, L.torsoD, 0.058 * S, 2, 2.25, 0.84);
  const coatMesh = markNamedPart(makeMesh('scarecrow_coat_torso', coatGeo, matCoat));
  coatMesh.position.set(0, L.shoulderY - L.torsoH * 0.43, 0);
  animGroup.add(coatMesh);
  coatGeo.dispose();

  const patchFrontGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.018 * S, 0.008 * S, 1, 2.5);
  const patchFront = makeMesh('coat_patch_front', patchFrontGeo, matPatch);
  patchFront.position.set(0.10 * S, L.waistY + 0.12 * S, L.torsoD * 0.48 + 0.006 * S);
  patchFront.rotation.z = -0.10;
  animGroup.add(patchFront);

  const patchBack = makeMesh('coat_patch_back', patchFrontGeo, matPatch);
  patchBack.position.set(-0.09 * S, L.waistY + 0.16 * S, -(L.torsoD * 0.48 + 0.006 * S));
  patchBack.rotation.z = 0.14;
  animGroup.add(patchBack);
  patchFrontGeo.dispose();

  const coatDecalMat = makeCanvasDecal('mat_scarecrow_plaid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B6E8C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5BE67';
    ctx2d.lineWidth = 10;
    ctx2d.setLineDash([18, 12]);
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 42, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 18, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.78, metalness: 0.02 });
  mountSurfaceDecal('coat_front_emblem', patchFront, coatDecalMat, [0.125 * S, 0.125 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const studGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (const [bi, by] of [[1, L.waistY + 0.18 * S], [2, L.waistY + 0.05 * S]]) {
    const btn = makeMesh(`coat_brass_button_${bi}`, studGeo, matBrass);
    btn.position.set(-0.04 * S, by, L.torsoD * 0.49 + 0.008 * S);
    animGroup.add(btn);
  }
  studGeo.dispose();

  const beltPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    beltPts.push([Math.cos(a) * L.torsoW * 0.51, L.waistY, Math.sin(a) * L.torsoD * 0.52]);
  }
  const beltGeo = makeTaperedTube(beltPts, 0.024 * S, 20, 8, { closed: true });
  const ropeBelt = markNamedPart(makeMesh('scarecrow_rope_belt', beltGeo, matRope));
  animGroup.add(ropeBelt);
  beltGeo.dispose();

  const tailBeltGeo = makeTaperedTube([
    [-0.10 * S, L.waistY, L.torsoD * 0.52],
    [-0.13 * S, L.waistY - 0.11 * S, L.torsoD * 0.54],
    [-0.16 * S, L.waistY - 0.22 * S, L.torsoD * 0.50]
  ], [0.020 * S, 0.018 * S, 0.014 * S], 8, 6);
  animGroup.add(makeMesh('rope_belt_tail', tailBeltGeo, matRope));
  tailBeltGeo.dispose();

  const bandanaGeo = makeBeveledExtrude([
    [-0.14 * S, 0.04 * S], [0.14 * S, 0.04 * S], [0, -0.18 * S]
  ], 0.022 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 1 });
  const bandana = markNamedPart(makeMesh('scarecrow_bandana', bandanaGeo, matBandana));
  bandana.position.set(0, L.neckY - 0.03 * S, L.torsoD * 0.44 + 0.012 * S);
  bandana.rotation.x = -0.14;
  animGroup.add(bandana);
  bandanaGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sleeveGeo = makeTaperedTube([
      [sgn * L.torsoW * 0.36, L.shoulderY - 0.01 * S, 0],
      [sgn * L.armSpanS * 0.22, L.shoulderY + sgn * 0.008 * S, 0],
      [sgn * L.armSpanS * 0.35, L.shoulderY + sgn * 0.012 * S, 0]
    ], [0.105 * S, 0.095 * S, 0.088 * S], 10, 10);
    const sleeve = markNamedPart(makeMesh(`scarecrow_sleeve_${tag}`, sleeveGeo, matCoat));
    animGroup.add(sleeve);
    sleeveGeo.dispose();

    for (let k = 0; k < 5; k++) {
      const ang = (k / 5) * Math.PI * 2 + 0.3;
      const sx0 = sgn * L.armSpanS * 0.33;
      const sy0 = L.shoulderY + sgn * 0.012 * S;
      const strawGeo = makeTaperedTube([
        [sx0, sy0, 0],
        [sx0 + sgn * 0.09 * S, sy0 + Math.cos(ang) * 0.055 * S, Math.sin(ang) * 0.055 * S],
        [sx0 + sgn * 0.16 * S, sy0 + Math.cos(ang) * 0.085 * S - 0.02 * S, Math.sin(ang) * 0.085 * S]
      ], [0.016 * S, 0.012 * S, 0.005 * S], 6, 5);
      animGroup.add(makeMesh(`cuff_straw_${tag}_${k}`, strawGeo, matStraw));
      strawGeo.dispose();
    }
  }

  for (let h = 0; h < 6; h++) {
    const ang = (h / 6) * Math.PI * 2 + 0.25;
    const hemY = L.shoulderY - L.torsoH * 0.88;
    const hx = Math.cos(ang) * L.torsoW * 0.34;
    const hz = Math.sin(ang) * L.torsoD * 0.36;
    const hemStrawGeo = makeTaperedTube([
      [hx, hemY + 0.04 * S, hz],
      [hx * 1.18, hemY - 0.06 * S, hz * 1.18],
      [hx * 1.28, hemY - 0.13 * S, hz * 1.28]
    ], [0.016 * S, 0.012 * S, 0.005 * S], 6, 5);
    animGroup.add(makeMesh(`hem_straw_${h}`, hemStrawGeo, matStraw));
    hemStrawGeo.dispose();
  }

  // 4. Burlap Head, Stitched Face & Straw Sun Hat
  const headGeo = makeSmoothBlob(L.rHead, {
    wSeg: 16, hSeg: 12, amp: 0.045, freq: 2.8, scaleX: 1.06, scaleY: 1.02, scaleZ: 0.96, seed: 11
  });
  const headMesh = markNamedPart(makeMesh('scarecrow_burlap_head', headGeo, matBurlap));
  headMesh.position.set(0, L.headY, 0.01 * S);
  headMesh.rotation.set(0.03, 0.04, -0.06);
  animGroup.add(headMesh);
  headGeo.dispose();

  const neckTiePts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    neckTiePts.push([Math.cos(a) * L.rHead * 0.62, L.neckY + 0.02 * S, Math.sin(a) * L.rHead * 0.62]);
  }
  const neckTieGeo = makeTaperedTube(neckTiePts, 0.020 * S, 16, 6, { closed: true });
  animGroup.add(makeMesh('head_neck_rope', neckTieGeo, matRope));
  neckTieGeo.dispose();

  const eyeBtnGeo = makeLatheProfile([
    [0, -0.012 * S], [0.034 * S, -0.012 * S], [0.038 * S, 0], [0.032 * S, 0.014 * S], [0, 0.016 * S]
  ], 12);
  for (const [esgn, eScale] of [[1, 1.0], [-1, 0.86]]) {
    const tag = esgn > 0 ? 'l' : 'r';
    const eye = makeMesh(`scarecrow_eye_btn_${tag}`, eyeBtnGeo, matButton);
    eye.rotation.x = Math.PI * 0.5;
    eye.scale.setScalar(eScale);
    eye.position.set(esgn * L.rHead * 0.36, L.rHead * 0.10, L.rHead * 0.90);
    headMesh.add(eye);
  }
  eyeBtnGeo.dispose();

  const noseGeo = makeBeveledExtrude([
    [-0.028 * S, -0.022 * S], [0.028 * S, -0.022 * S], [0, 0.034 * S]
  ], 0.018 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 });
  const nose = makeMesh('scarecrow_nose_patch', noseGeo, matPatch);
  nose.position.set(0, -0.02 * S, L.rHead * 0.92);
  headMesh.add(nose);
  noseGeo.dispose();

  const smileGeo = makeTaperedTube([
    [-0.085 * S, -0.072 * S, L.rHead * 0.86],
    [-0.042 * S, -0.095 * S, L.rHead * 0.92],
    [0, -0.102 * S, L.rHead * 0.94],
    [0.042 * S, -0.095 * S, L.rHead * 0.92],
    [0.085 * S, -0.070 * S, L.rHead * 0.86]
  ], 0.008 * S, 10, 5);
  headMesh.add(makeMesh('scarecrow_stitched_smile', smileGeo, matButton));
  smileGeo.dispose();

  const hatGeo = makeLatheProfile([
    [0, 0],
    [L.rHatBrim * 0.45, -0.015 * S],
    [L.rHatBrim * 0.92, -0.045 * S],
    [L.rHatBrim, -0.032 * S],
    [L.rHatBrim * 0.96, 0.006 * S],
    [L.rHead * 1.05, 0.042 * S],
    [L.rHead * 0.96, 0.16 * S],
    [L.rHead * 0.72, 0.28 * S],
    [L.rHead * 0.35, 0.33 * S],
    [0, 0.31 * S]
  ], 20);
  const hatMesh = markNamedPart(makeMesh('scarecrow_straw_hat', hatGeo, matStraw));
  hatMesh.position.set(0.01 * S, L.hatY, 0.01 * S);
  hatMesh.rotation.set(-0.08, 0.06, 0.12);
  animGroup.add(hatMesh);
  hatGeo.dispose();

  const hatBandPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    hatBandPts.push([Math.cos(a) * L.rHead * 1.03, 0.062 * S, Math.sin(a) * L.rHead * 1.03]);
  }
  const hatBandGeo = makeTaperedTube(hatBandPts, 0.022 * S, 20, 6, { closed: true });
  hatMesh.add(makeMesh('straw_hat_band', hatBandGeo, matHatBand));
  hatBandGeo.dispose();

  // Asymmetric Sunflower Accent tucked into Hatband
  const flowerCenter = makeMesh('hat_sunflower_center', makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleZ: 0.45 }), matWood);
  flowerCenter.position.set(L.rHead * 0.96, 0.095 * S, L.rHead * 0.42);
  flowerCenter.rotation.y = 1.05;
  hatMesh.add(flowerCenter);

  const petalGeo = makeBeveledExtrude([[-0.012 * S, 0], [0.012 * S, 0], [0.007 * S, 0.048 * S], [-0.007 * S, 0.048 * S]], 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
  for (let p = 0; p < 8; p++) {
    const pet = makeMesh(`hat_sunflower_petal_${p}`, petalGeo, matBrass);
    const pa = (p / 8) * Math.PI * 2;
    pet.position.set(Math.cos(pa) * 0.022 * S, Math.sin(pa) * 0.022 * S, -0.004 * S);
    pet.rotation.z = pa - Math.PI * 0.5;
    flowerCenter.add(pet);
  }
  petalGeo.dispose();

  // 5. Optional Hanging Lantern & Perched Vinyl Crow
  if (hasLanternAndCrow) {
    const hookTopY = L.shoulderY - L.armThick * 0.45;
    makeStrutBetween('lantern_hook_chain', [L.lanternX, hookTopY, 0], [L.lanternX, L.lanternTopY + 0.02 * S, 0], 0.010 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    const capGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.88, 0.045 * S], [L.rLantern * 0.35, 0.072 * S], [0, 0.082 * S]
    ], 12);
    const lanternCap = markNamedPart(makeMesh('lantern_iron_cap', capGeo, matIron));
    lanternCap.position.set(L.lanternX, L.lanternTopY - 0.05 * S, 0);
    animGroup.add(lanternCap);
    capGeo.dispose();

    const lanternH = 0.16 * S;
    const lanternBotY = L.lanternTopY - 0.05 * S - lanternH;
    const baseLGeo = makeLatheProfile([
      [0, -0.032 * S], [L.rLantern * 0.72, -0.032 * S], [L.rLantern * 1.08, 0], [L.rLantern * 0.96, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const lanternBase = makeMesh('lantern_iron_base', baseLGeo, matIron);
    lanternBase.position.set(L.lanternX, lanternBotY, 0);
    animGroup.add(lanternBase);
    baseLGeo.dispose();

    for (let c = 0; c < 4; c++) {
      const ca = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = L.lanternX + Math.cos(ca) * L.rLantern * 0.90;
      const cz = Math.sin(ca) * L.rLantern * 0.90;
      makeStrutBetween(`lantern_cage_bar_${c}`, [cx, lanternBotY + 0.01 * S, cz], [cx, L.lanternTopY - 0.045 * S, cz], 0.008 * S, matIron, { parent: animGroup, embed: 0.010 * S });
    }

    const glassGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.74, 0], [L.rLantern * 0.78, lanternH * 0.5], [L.rLantern * 0.74, lanternH], [0, lanternH]
    ], 14);
    const lanternGlass = makeMesh('lantern_glass_globe', glassGeo, matGlass, false);
    lanternGlass.position.set(L.lanternX, lanternBotY + 0.01 * S, 0);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0.015 * S], [0.032 * S, 0.042 * S], [0.016 * S, 0.075 * S], [0, 0.095 * S]
    ], 10);
    const lanternFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matLanternCore, false));
    lanternFlame.position.set(L.lanternX, lanternBotY + 0.028 * S, 0);
    animGroup.add(lanternFlame);
    flameGeo.dispose();

    // Perched Stylized Vinyl Crow on Left Crossbar
    const crowBodyGeo = makeSmoothBlob(0.088 * S, { wSeg: 12, hSeg: 10, amp: 0.04, scaleX: 0.85, scaleY: 0.88, scaleZ: 1.32, seed: 19 });
    const crowBody = markNamedPart(makeMesh('perched_crow_body', crowBodyGeo, matCrow));
    crowBody.position.set(L.crowX, L.crowY, 0);
    crowBody.rotation.set(-0.22, -0.35, 0);
    animGroup.add(crowBody);
    crowBodyGeo.dispose();

    const crowHeadGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.95, scaleY: 0.95, scaleZ: 1.05, seed: 23 });
    const crowHead = makeMesh('perched_crow_head', crowHeadGeo, matCrow);
    crowHead.position.set(0, 0.075 * S, 0.078 * S);
    crowBody.add(crowHead);
    crowHeadGeo.dispose();

    const beakGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.014 * S, 0.035 * S], [0, 0.068 * S]], 8);
    const crowBeak = makeMesh('perched_crow_beak', beakGeo, matBrass);
    crowBeak.rotation.x = Math.PI * 0.52;
    crowBeak.position.set(0, -0.005 * S, 0.046 * S);
    crowHead.add(crowBeak);
    beakGeo.dispose();

    const wingGeo = makeCurvedPatch(0.095 * S, 0.135 * S, 0.018 * S, 1.2, 0.4, { segX: 6, segY: 6, oval: 0.65 });
    for (const ws of [-1, 1]) {
      const wing = makeMesh(`perched_crow_wing_${ws > 0 ? 'l' : 'r'}`, wingGeo, matCrow);
      wing.position.set(ws * 0.068 * S, 0.005 * S, -0.01 * S);
      wing.rotation.set(0.28, ws * Math.PI * 0.48, 0);
      crowBody.add(wing);
    }
    wingGeo.dispose();

    const tailGeo = makeBeveledExtrude([[-0.032 * S, 0], [0.032 * S, 0], [0.048 * S, -0.105 * S], [-0.048 * S, -0.105 * S]], 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
    const crowTail = makeMesh('perched_crow_tail', tailGeo, matCrow);
    crowTail.position.set(0, -0.01 * S, -0.095 * S);
    crowTail.rotation.x = 1.25;
    crowBody.add(crowTail);
    tailGeo.dispose();

    for (const fs of [-1, 1]) {
      makeStrutBetween(`crow_leg_${fs > 0 ? 'l' : 'r'}`, [L.crowX + fs * 0.032 * S, L.crowY - 0.055 * S, 0], [L.crowX + fs * 0.032 * S, L.shoulderY + L.armThick * 0.45, 0], 0.009 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
    }
  }

  addSocket('front_entry', animGroup, [0, L.moundH * 0.45, L.rMound * 0.85], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0.04 * S, L.hatY + 0.31 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('lantern_mount', animGroup, [L.lanternX, L.shoulderY - L.armThick * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_scarecrow_post',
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