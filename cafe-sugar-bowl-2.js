// Asset: cafe_sugar_bowl | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Vinyl-Chibi Cafe Tableware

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
    clearanceRadius: 0.26,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_prop', 'customizable_colorway'],
  sceneTags: ['cafe', 'sugar', 'bowl', 'ceramic', 'tableware', 'food', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center anchor for picking up or placing the cafe sugar bowl on a table or tray'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_porcelain',
      options: ['cream_porcelain', 'mint_bistro', 'terracotta_roast']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.21,
      min: 0.16,
      max: 0.27,
      step: 0.01
    },
    hasLid: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSpoonAndCubes: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cream Porcelain Hero',
      values: { colorway: 'cream_porcelain', accentColor: '', bowlHeight: 0.21, hasLid: true, hasSpoonAndCubes: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Solo',
      values: { colorway: 'mint_bistro', accentColor: '', bowlHeight: 0.16, hasLid: true, hasSpoonAndCubes: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Terracotta Service',
      values: { colorway: 'terracotta_roast', accentColor: '', bowlHeight: 0.27, hasLid: true, hasSpoonAndCubes: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Warm Bistro Evening',
      values: { colorway: 'cream_porcelain', accentColor: '#FF9E2C', bowlHeight: 0.22, hasLid: true, hasSpoonAndCubes: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Serving Bowl',
      values: { colorway: 'mint_bistro', accentColor: '#D4A24C', bowlHeight: 0.20, hasLid: false, hasSpoonAndCubes: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cafe_espresso_cup',
    'cafe_milk_pitcher',
    'cafe_croissant_plate',
    'cafe_wooden_serving_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_porcelain', 'mint_bistro', 'terracotta_roast'], 'cream_porcelain');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlHeight = clamp(options.bowlHeight, 0.16, 0.27, 0.21);
  const hasLid = options.hasLid !== undefined ? Boolean(options.hasLid) : true;
  const hasSpoonAndCubes = options.hasSpoonAndCubes !== undefined ? Boolean(options.hasSpoonAndCubes) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlHeight, hasLid, hasSpoonAndCubes, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    cream_porcelain: { ceramic: '#FFF6E5', saucer: '#8B5A32', trim: '#D4A24C', silver: '#C8D2DC', sugar: '#F7F4EC', charm: '#FF9E2C' },
    mint_bistro:     { ceramic: '#BFE3D5', saucer: '#6E4726', trim: '#E2B456', silver: '#CFD9E2', sugar: '#FAF7F0', charm: '#FF8A80' },
    terracotta_roast:{ ceramic: '#C86D4E', saucer: '#5A3A22', trim: '#D4A24C', silver: '#B8C4D0', sugar: '#F5EFE2', charm: '#FFCA3A' }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_porcelain;
  const charmHex = resolveHex(accentColor, pal.charm);

  const S = scaleVal;
  const rSaucer = 0.228 * S;
  const saucerH = 0.030 * S;
  const saucerWellY = 0.014 * S;
  const rFoot = 0.088 * S;
  const rBelly = 0.142 * S;
  const rRim = 0.118 * S;
  const bowlH = bowlHeight * S;
  const bowlBaseY = saucerWellY - 0.002 * S;
  const bowlRimY = bowlBaseY + bowlH;
  const lidDomeH = 0.072 * S;
  const totalH = bowlRimY + (hasLid ? lidDomeH + 0.056 * S : 0.045 * S);

  const L = strictLayout({
    S, rSaucer, saucerH, saucerWellY, rFoot, rBelly, rRim,
    bowlH, bowlBaseY, bowlRimY, lidDomeH, totalH
  });

  const matCeramic = makeMat('mat_sugar_ceramic', 'primary_surface', {
    color: pal.ceramic,
    roughness: 0.24,
    metalness: 0.04,
    clearcoat: 0.65,
    clearcoatRoughness: 0.14,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
  });
  const matSaucer = makeMat('mat_sugar_saucer', 'wood_natural', {
    color: pal.saucer,
    roughness: 0.74,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matBrass = makeMat('mat_sugar_brass', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSilver = makeMat('mat_sugar_silver', 'metal_hardware', {
    color: pal.silver,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matSugar = makeMat('mat_sugar_crystals', 'stone_mineral', {
    color: pal.sugar,
    roughness: 0.88,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matCharm = makeMat('mat_sugar_charm', 'emissive_core', {
    color: charmHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: charmHex,
    emissiveIntensity: nightMode ? 1.25 : 0.14,
    dayEmissive: charmHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: charmHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_porcelain;
    const cHex = rHex(applied.accentColor, p.charm);
    if (matByName.mat_sugar_ceramic) matByName.mat_sugar_ceramic.color.set(p.ceramic);
    if (matByName.mat_sugar_saucer) matByName.mat_sugar_saucer.color.set(p.saucer);
    if (matByName.mat_sugar_brass) matByName.mat_sugar_brass.color.set(p.trim);
    if (matByName.mat_sugar_silver) matByName.mat_sugar_silver.color.set(p.silver);
    if (matByName.mat_sugar_crystals) matByName.mat_sugar_crystals.color.set(p.sugar);
    if (matByName.mat_sugar_charm) {
      matByName.mat_sugar_charm.color.set(cHex);
      setDayEmissive(matByName.mat_sugar_charm, cHex, 0.14);
      setNightEmissive(matByName.mat_sugar_charm, cHex, 1.25);
    }
  });

  const saucerGeo = makeLatheProfile([
    [0, 0],
    [L.rSaucer * 0.72, 0],
    [L.rSaucer * 0.94, L.saucerH * 0.36],
    [L.rSaucer, L.saucerH * 0.85],
    [L.rSaucer * 0.96, L.saucerH],
    [L.rSaucer * 0.86, L.saucerH * 0.78],
    [L.rFoot * 1.12, L.saucerWellY + 0.005 * S],
    [L.rFoot * 1.04, L.saucerWellY],
    [0, L.saucerWellY]
  ], 22);
  const saucerMesh = markNamedPart(makeMesh('sugar_bowl_saucer', saucerGeo, matSaucer));
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  const saucerRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rSaucer * 0.945, L.saucerH * 0.82],
    [L.rSaucer * 1.012, L.saucerH * 0.86],
    [L.rSaucer * 1.005, L.saucerH * 1.04],
    [L.rSaucer * 0.945, L.saucerH * 1.02]
  ], 22));
  animGroup.add(makeMesh('sugar_saucer_rim_trim', saucerRimGeo, matBrass));
  saucerRimGeo.dispose();

  const rearTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.5));
  const rearTag = makeMesh('sugar_saucer_rear_tag', rearTagGeo, matBrass);
  rearTag.position.set(0, L.saucerH * 0.95, -L.rSaucer * 0.92);
  animGroup.add(rearTag);
  rearTagGeo.dispose();

  const bowlGeo = makeLatheProfile([
    [0, L.bowlBaseY],
    [L.rFoot * 0.92, L.bowlBaseY],
    [L.rFoot * 1.02, L.bowlBaseY + L.bowlH * 0.08],
    [L.rFoot * 0.94, L.bowlBaseY + L.bowlH * 0.14],
    [L.rBelly * 0.86, L.bowlBaseY + L.bowlH * 0.26],
    [L.rBelly, L.bowlBaseY + L.bowlH * 0.48],
    [L.rBelly * 0.96, L.bowlBaseY + L.bowlH * 0.68],
    [L.rRim * 0.96, L.bowlBaseY + L.bowlH * 0.86],
    [L.rRim * 1.08, L.bowlRimY - 0.006 * S],
    [L.rRim * 1.06, L.bowlRimY],
    [L.rRim * 0.86, L.bowlRimY],
    [L.rRim * 0.82, L.bowlBaseY + L.bowlH * 0.84],
    [L.rBelly * 0.84, L.bowlBaseY + L.bowlH * 0.48],
    [L.rFoot * 0.72, L.bowlBaseY + L.bowlH * 0.16],
    [0, L.bowlBaseY + L.bowlH * 0.14]
  ], 22);
  const bowlMesh = markNamedPart(makeMesh('sugar_bowl_body', bowlGeo, matCeramic));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rRim * 1.02, L.bowlRimY - 0.012 * S],
    [L.rRim * 1.105, L.bowlRimY - 0.008 * S],
    [L.rRim * 1.095, L.bowlRimY + 0.003 * S],
    [L.rRim * 1.02, L.bowlRimY + 0.003 * S]
  ], 22));
  animGroup.add(makeMesh('sugar_bowl_rim_trim', rimTrimGeo, matBrass));
  rimTrimGeo.dispose();

  const bellyBandY = L.bowlBaseY + L.bowlH * 0.25;
  const bellyBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBelly * 0.84, bellyBandY - 0.008 * S],
    [L.rBelly * 0.895, bellyBandY - 0.006 * S],
    [L.rBelly * 0.918, bellyBandY + 0.008 * S],
    [L.rBelly * 0.86, bellyBandY + 0.010 * S]
  ], 22));
  animGroup.add(makeMesh('sugar_bowl_belly_band', bellyBandGeo, matBrass));
  bellyBandGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const stud = makeMesh(`sugar_bowl_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.cos(ang) * L.rBelly * 0.905, bellyBandY + 0.001 * S, Math.sin(ang) * L.rBelly * 0.905);
    animGroup.add(stud);
  }
  studGeo.dispose();

  const collarGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hPts = [
      [sgn * (L.rBelly * 0.86), L.bowlBaseY + L.bowlH * 0.74, 0],
      [sgn * (L.rBelly * 1.24), L.bowlBaseY + L.bowlH * 0.78, 0],
      [sgn * (L.rBelly * 1.32), L.bowlBaseY + L.bowlH * 0.56, 0],
      [sgn * (L.rBelly * 1.18), L.bowlBaseY + L.bowlH * 0.36, 0],
      [sgn * (L.rBelly * 0.86), L.bowlBaseY + L.bowlH * 0.34, 0]
    ];
    const hGeo = makeTaperedTube(hPts, [0.012 * S, 0.015 * S, 0.016 * S, 0.014 * S, 0.012 * S], 14, 8, {
      profile: 'round',
      normalHint: [0, 0, 1]
    });
    animGroup.add(markNamedPart(makeMesh(`sugar_bowl_handle_${tag}`, hGeo, matCeramic)));
    hGeo.dispose();

    const colTop = makeMesh(`sugar_handle_collar_top_${tag}`, collarGeo, matBrass);
    colTop.position.set(sgn * (L.rBelly * 0.94), L.bowlBaseY + L.bowlH * 0.74, 0);
    colTop.scale.set(0.65, 1.0, 1.0);
    animGroup.add(colTop);

    const colBot = makeMesh(`sugar_handle_collar_bot_${tag}`, collarGeo, matBrass);
    colBot.position.set(sgn * (L.rBelly * 0.94), L.bowlBaseY + L.bowlH * 0.35, 0);
    colBot.scale.set(0.65, 1.0, 1.0);
    animGroup.add(colBot);
  }
  collarGeo.dispose();

  const moundGeo = makeSmoothBlob(L.rRim * 0.78, {
    wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.4, scaleX: 1.0, scaleY: 0.44, scaleZ: 1.0, seed: 11
  });
  const moundMesh = markNamedPart(makeMesh('sugar_granule_mound', moundGeo, matSugar));
  moundMesh.position.set(0, L.bowlRimY - 0.036 * S, 0);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_sugar_emblem_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.40, w * 0.12, h * 0.08, -0.35, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3B2818';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.42, h * 0.35);
    ctx2d.quadraticCurveTo(w * 0.50, h * 0.40, w * 0.58, h * 0.45);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 40px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUGAR', w * 0.5, h * 0.65, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.18 });
  mountSurfaceDecal('sugar_bowl_front_emblem', bowlMesh, matEmblemDecal, [0.072 * S, 0.072 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (hasLid) {
    const lidBaseY = L.bowlRimY - 0.008 * S;
    const lidGeo = makeLatheProfile([
      [0, lidBaseY - 0.012 * S],
      [L.rRim * 0.80, lidBaseY - 0.012 * S],
      [L.rRim * 0.82, lidBaseY],
      [L.rRim * 1.04, lidBaseY + 0.006 * S],
      [L.rRim * 1.02, lidBaseY + 0.020 * S],
      [L.rRim * 0.84, lidBaseY + L.lidDomeH * 0.56],
      [L.rRim * 0.46, lidBaseY + L.lidDomeH * 0.90],
      [L.rRim * 0.18, lidBaseY + L.lidDomeH],
      [0, lidBaseY + L.lidDomeH]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('sugar_bowl_lid', lidGeo, matCeramic)));
    lidGeo.dispose();

    const lidCollarY = lidBaseY + L.lidDomeH - 0.004 * S;
    const lidCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, lidCollarY],
      [0.032 * S, lidCollarY],
      [0.028 * S, lidCollarY + 0.014 * S],
      [0.016 * S, lidCollarY + 0.020 * S],
      [0, lidCollarY + 0.020 * S]
    ], 14));
    animGroup.add(makeMesh('sugar_lid_finial_collar', lidCollarGeo, matBrass));
    lidCollarGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, lidCollarY + 0.014 * S],
      [0.014 * S, lidCollarY + 0.016 * S],
      [0.028 * S, lidCollarY + 0.036 * S],
      [0.022 * S, lidCollarY + 0.052 * S],
      [0, lidCollarY + 0.056 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('sugar_lid_finial', finialGeo, matCeramic)));
    finialGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    const finialGem = makeMesh('sugar_lid_charm_gem', gemGeo, matCharm, false);
    finialGem.position.set(0, lidCollarY + 0.056 * S, 0);
    animGroup.add(finialGem);
    gemGeo.dispose();
  }

  if (hasSpoonAndCubes) {
    const cubeSize = 0.030 * S;
    const cubeGeo = makeRoundedBox(cubeSize, cubeSize, cubeSize, 0.005 * S, 2, 2.35);
    const cubeShelfY = L.saucerWellY + 0.008 * S + cubeSize * 0.5;
    const cubeCoords = [
      [-0.128 * S, cubeShelfY, 0.118 * S, 0.28],
      [-0.092 * S, cubeShelfY, 0.146 * S, -0.42],
      [-0.110 * S, cubeShelfY + cubeSize - 0.003 * S, 0.132 * S, 0.65]
    ];
    for (let ci = 0; ci < cubeCoords.length; ci++) {
      const [cx, cy, cz, cyaw] = cubeCoords[ci];
      const cube = makeMesh(`sugar_cube_${ci + 1}`, cubeGeo, matSugar);
      cube.position.set(cx, cy, cz);
      cube.rotation.set((rand() - 0.5) * 0.06, cyaw, (rand() - 0.5) * 0.06);
      animGroup.add(cube);
    }
    cubeGeo.dispose();

    if (hasLid) {
      const spoonY = L.saucerH + 0.004 * S;
      const spoonPts = [
        [0.105 * S, spoonY - 0.004 * S, 0.150 * S],
        [0.142 * S, spoonY + 0.004 * S, 0.105 * S],
        [0.172 * S, spoonY + 0.010 * S, 0.048 * S],
        [0.188 * S, spoonY + 0.014 * S, -0.015 * S]
      ];
      const spoonHandleGeo = makeTaperedTube(spoonPts, [0.0055 * S, 0.005 * S, 0.006 * S, 0.0085 * S], 12, 8, {
        profile: 'strap',
        aspect: 0.45,
        normalHint: [0, 1, 0]
      });
      animGroup.add(markNamedPart(makeMesh('sugar_spoon_handle', spoonHandleGeo, matSilver)));
      spoonHandleGeo.dispose();

      const scoopGeo = makeSmoothBlob(0.022 * S, {
        wSeg: 12, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 0.85, scaleY: 0.34, scaleZ: 1.35, seed: 3
      });
      const scoop = makeMesh('sugar_spoon_scoop', scoopGeo, matSilver);
      scoop.position.set(0.088 * S, spoonY - 0.004 * S, 0.168 * S);
      scoop.rotation.set(0.08, -0.68, 0.04);
      animGroup.add(scoop);
      scoopGeo.dispose();

      const tipBeadGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
      const tipBead = makeMesh('sugar_spoon_finial', tipBeadGeo, matBrass);
      tipBead.position.set(0.189 * S, spoonY + 0.015 * S, -0.020 * S);
      animGroup.add(tipBead);
      tipBeadGeo.dispose();
    } else {
      const spoonPts = [
        [0.015 * S, L.bowlRimY - 0.032 * S, 0.012 * S],
        [0.055 * S, L.bowlRimY - 0.004 * S, 0.035 * S],
        [0.105 * S, L.bowlRimY + 0.036 * S, 0.062 * S],
        [0.148 * S, L.bowlRimY + 0.072 * S, 0.086 * S]
      ];
      const spoonHandleGeo = makeTaperedTube(spoonPts, [0.0055 * S, 0.005 * S, 0.0065 * S, 0.009 * S], 12, 8, {
        profile: 'strap',
        aspect: 0.45,
        normalHint: [0, 1, 0]
      });
      animGroup.add(markNamedPart(makeMesh('sugar_spoon_handle', spoonHandleGeo, matSilver)));
      spoonHandleGeo.dispose();

      const scoopGeo = makeSmoothBlob(0.022 * S, {
        wSeg: 12, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 0.85, scaleY: 0.34, scaleZ: 1.35, seed: 3
      });
      const scoop = makeMesh('sugar_spoon_scoop', scoopGeo, matSilver);
      scoop.position.set(0.004 * S, L.bowlRimY - 0.038 * S, 0.006 * S);
      scoop.rotation.set(-0.52, -0.50, 0.25);
      animGroup.add(scoop);
      scoopGeo.dispose();

      const tipBeadGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
      const tipBead = makeMesh('sugar_spoon_finial', tipBeadGeo, matBrass);
      tipBead.position.set(0.152 * S, L.bowlRimY + 0.075 * S, 0.088 * S);
      animGroup.add(tipBead);
      tipBeadGeo.dispose();
    }
  }

  addSocket('pickup_center', animGroup, [0, L.totalH * 0.46, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_sugar_bowl_main',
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