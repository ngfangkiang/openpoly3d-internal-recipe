// Asset: bamboo_rolling_mat | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'bamboo_rolling_mat',
  name: 'Bamboo Rolling Mat',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_tool', 'customizable_colorway'],
  sceneTags: ['bamboo', 'makisu', 'sushi', 'mat', 'kitchen', 'japanese', 'food', 'culinary', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for equipping or placing the bamboo rolling mat',
    top_stack: 'Top surface of the flat mat zone for placing nori sheets, sushi rolls, or small culinary props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_bamboo',
      options: ['natural_bamboo', 'smoked_char', 'matcha_green']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    matWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.04
    },
    slatCount: {
      type: 'number',
      group: 'structure',
      default: 16,
      min: 12,
      max: 22,
      step: 2
    },
    hasSushiSet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rollAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 0.85,
      step: 0.15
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
      label: 'Natural Makisu & Sushi Prep',
      values: { colorway: 'natural_bamboo', accentColor: '', matWidth: 0.48, slatCount: 16, hasSushiSet: true, rollAmount: 0.25, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Flat Bamboo Mat',
      values: { colorway: 'natural_bamboo', accentColor: '', matWidth: 0.38, slatCount: 12, hasSushiSet: false, rollAmount: 0.0, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Smoked Chef Mat',
      values: { colorway: 'smoked_char', accentColor: '', matWidth: 0.62, slatCount: 22, hasSushiSet: true, rollAmount: 0.35, scale: 1.2 }
    },
    night_or_state: {
      label: 'Curled Matcha Scroll',
      values: { colorway: 'matcha_green', accentColor: '#E04F5F', matWidth: 0.48, slatCount: 18, hasSushiSet: false, rollAmount: 0.80, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mid-Roll Smoked Sushi Mat',
      values: { colorway: 'smoked_char', accentColor: '#D4A24C', matWidth: 0.56, slatCount: 14, hasSushiSet: true, rollAmount: 0.55, scale: 1.05 }
    }
  },
  relatedAssets: [
    'salmon_nigiri_platter',
    'ceramic_soy_sauce_cruet',
    'wooden_sushi_oke_tub',
    'bamboo_chopstick_rest_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_bamboo', 'smoked_char', 'matcha_green'], 'natural_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const matWidth = clamp(options.matWidth, 0.38, 0.62, 0.48);
  const slatCount = clampInt(options.slatCount, 12, 22, 16);
  const hasSushiSet = options.hasSushiSet !== undefined ? Boolean(options.hasSushiSet) : true;
  const rollAmount = clamp(options.rollAmount, 0.0, 0.85, 0.25);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, matWidth, slatCount, hasSushiSet, rollAmount, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    natural_bamboo: { slat: '#D8B372', node: '#B6894A', cord: '#C93B4B', dish: '#2E3A4A', trim: '#D4A24C', paddle: '#C89B5B' },
    smoked_char:    { slat: '#8E623B', node: '#634022', cord: '#E8D5B5', dish: '#3B322C', trim: '#E6B84C', paddle: '#A67846' },
    matcha_green:   { slat: '#9EB268', node: '#778A47', cord: '#F5EFE0', dish: '#2D4739', trim: '#D4A24C', paddle: '#C4A564' }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_bamboo;
  const cordHex = resolveHex(accentColor, pal.cord);

  const S = scaleVal;
  const matW = matWidth * S;
  const slatD = 0.017 * S;
  const slatH = 0.011 * S;
  const slatPitch = 0.0205 * S;
  const matD = (slatCount - 1) * slatPitch + slatD;
  const zFront = matD * 0.44;
  const rSlat = 0.0038 * S;
  const rCord = 0.0024 * S;
  const rKnot = 0.0062 * S;
  const rDish = 0.056 * S;
  const dishH = 0.024 * S;
  const paddleW = 0.072 * S;
  const paddleL = 0.24 * S;
  const L = strictLayout({
    S, matW, slatCount, slatD, slatH, slatPitch, matD, zFront,
    rSlat, rCord, rKnot, rDish, dishH, paddleW, paddleL,
    hasSushiSet, rollAmount
  });

  const matBamboo = makeMat('mat_bamboo_slat', 'wood_natural', {
    color: pal.slat, roughness: 0.72, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
  });
  const matBambooNode = makeMat('mat_bamboo_node', 'wood_natural', {
    color: pal.node, roughness: 0.78, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
  });
  const matCord = makeMat('mat_cotton_cord', 'cloth_accent', {
    color: cordHex, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matPaddle = makeMat('mat_wooden_paddle', 'wood_natural', {
    color: pal.paddle, roughness: 0.68, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
  });
  const matCeramic = makeMat('mat_ceramic_dish', 'primary_surface', {
    color: pal.dish, roughness: 0.18, metalness: 0.08, clearcoat: 0.35
  });
  const matLacquerTrim = makeMat('mat_lacquer_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88
  });
  const matSoySauce = makeMat('mat_soy_sauce', 'secondary_trim', {
    color: '#2A120A', roughness: 0.08, metalness: 0.08, clearcoat: 0.7
  });
  const matNori = makeMat('mat_nori_sheet', 'secondary_trim', {
    color: '#1E2D24', roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matRice = makeMat('mat_sushi_rice', 'organic_skin', {
    color: '#FFF8EB', roughness: 0.44, metalness: 0.02, aoMode: 'warm'
  });
  const matSalmon = makeMat('mat_salmon_fill', 'organic_skin', {
    color: '#FF6B4A', roughness: 0.16, metalness: 0.04, clearcoat: 0.55, aoMode: 'warm'
  });
  const matAvocado = makeMat('mat_avocado_fill', 'organic_skin', {
    color: '#7CC44C', roughness: 0.34, metalness: 0.02, aoMode: 'warm'
  });
  const matTamago = makeMat('mat_tamago_fill', 'organic_skin', {
    color: '#F5C445', roughness: 0.42, metalness: 0.02, aoMode: 'warm'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_bamboo;
    const cHex = rHex(applied.accentColor, p.cord);
    if (matByName.mat_bamboo_slat) matByName.mat_bamboo_slat.color.set(p.slat);
    if (matByName.mat_bamboo_node) matByName.mat_bamboo_node.color.set(p.node);
    if (matByName.mat_cotton_cord) matByName.mat_cotton_cord.color.set(cHex);
    if (matByName.mat_ceramic_dish) matByName.mat_ceramic_dish.color.set(p.dish);
    if (matByName.mat_lacquer_trim) matByName.mat_lacquer_trim.color.set(p.trim);
    if (matByName.mat_wooden_paddle) matByName.mat_wooden_paddle.color.set(p.paddle);
  });

  const flatFrac = 1.0 - L.rollAmount * 0.68;
  const flatCount = L.rollAmount > 0.01 ? Math.max(4, Math.floor(L.slatCount * flatFrac)) : L.slatCount;
  const curledSlats = Math.max(0, L.slatCount - flatCount);
  const rCurlBase = Math.max(0.052 * S, (curledSlats * L.slatPitch) / (Math.PI * 1.45));

  const slatFrames = [];
  let curY = L.slatH * 0.5;
  let curZ = L.zFront;
  let theta = 0;

  for (let i = 0; i < L.slatCount; i++) {
    slatFrames.push({
      y: curY,
      z: curZ,
      theta,
      ny: Math.cos(theta),
      nz: Math.sin(theta)
    });
    if (i < L.slatCount - 1) {
      if (i >= flatCount - 1 && L.rollAmount > 0.01) {
        const curlIdx = i - (flatCount - 1);
        const rCurl = Math.max(0.038 * S, rCurlBase - curlIdx * 0.0014 * S);
        theta += L.slatPitch / rCurl;
      }
      curY += L.slatPitch * Math.sin(theta);
      curZ -= L.slatPitch * Math.cos(theta);
    }
  }

  const endSlatGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.matW + 0.008 * S, L.slatH * 1.18, L.slatD * 1.12, L.rSlat, { segments: 2, smoothness: 2.35 })
  );
  const midSlatGeo = makeRoundedBox(L.matW, L.slatH, L.slatD, L.rSlat, { segments: 2, smoothness: 2.25 });
  const nodeRingGeo = makeRoundedBox(0.012 * S, L.slatH * 1.08, L.slatD * 1.06, 0.0028 * S, { segments: 1, smoothness: 2.2 });

  let frontSlatMesh = null;
  let nodeIdx = 0;

  for (let i = 0; i < L.slatCount; i++) {
    const f = slatFrames[i];
    const isEnd = i === 0 || i === L.slatCount - 1;
    const slatMat = isEnd ? matBambooNode : matBamboo;
    const mesh = makeMesh(`bamboo_slat_${i + 1}`, isEnd ? endSlatGeo : midSlatGeo, slatMat);
    const jitterY = isEnd ? 0 : (rand() - 0.5) * 0.0006 * S;
    const jitterRoll = isEnd ? 0 : (rand() - 0.5) * 0.018;
    mesh.position.set(0, f.y + (isEnd ? L.slatH * 0.08 : jitterY), f.z);
    mesh.rotation.set(f.theta, 0, jitterRoll);
    if (i === 0) {
      frontSlatMesh = markNamedPart(mesh);
    } else if (i === L.slatCount - 1) {
      markNamedPart(mesh);
    }
    animGroup.add(mesh);

    if (!isEnd && i % 2 === 1) {
      nodeIdx += 1;
      const sideSign = nodeIdx % 2 === 0 ? 1 : -1;
      const nodeX = sideSign * (0.14 + rand() * 0.24) * L.matW;
      const nodeMesh = makeMesh(`bamboo_node_${nodeIdx}`, nodeRingGeo, matBambooNode);
      nodeMesh.position.set(nodeX, f.y, f.z);
      nodeMesh.rotation.set(f.theta, 0, 0);
      animGroup.add(nodeMesh);
    }
  }
  endSlatGeo.dispose();
  midSlatGeo.dispose();
  nodeRingGeo.dispose();

  const cordFracs = [-0.39, -0.13, 0.13, 0.39];
  const knotGeo = makeSmoothBlob(L.rKnot, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.2, seed: 11 });

  for (const [ci, frac] of cordFracs.entries()) {
    const cx = frac * L.matW;
    const topPts = [];
    const botPts = [];

    for (let i = 0; i < L.slatCount; i++) {
      const f = slatFrames[i];
      const offTop = L.slatH * 0.5 + L.rCord * 0.55;
      const offBot = -(L.slatH * 0.5 + L.rCord * 0.35);
      topPts.push([cx, f.y + f.ny * offTop, f.z + f.nz * offTop]);
      botPts.push([cx, Math.max(L.rCord * 0.5, f.y + f.ny * offBot), f.z + f.nz * offBot]);
    }

    const topGeo = makeTaperedTube(topPts, L.rCord, 18, 6, { profile: 'strap', aspect: 0.65 });
    const botGeo = makeTaperedTube(botPts, L.rCord * 0.92, 18, 6, { profile: 'strap', aspect: 0.65 });
    const topMesh = makeMesh(`cotton_cord_top_${ci + 1}`, topGeo, matCord);
    const botMesh = makeMesh(`cotton_cord_bot_${ci + 1}`, botGeo, matCord);
    if (ci === 0) markNamedPart(topMesh);
    animGroup.add(topMesh);
    animGroup.add(botMesh);
    topGeo.dispose();
    botGeo.dispose();

    const fStart = slatFrames[0];
    const knotF = makeMesh(`cord_knot_front_${ci + 1}`, knotGeo, matCord);
    knotF.position.set(cx, fStart.y + L.slatH * 0.12, fStart.z + L.slatD * 0.62);
    animGroup.add(knotF);

    const fEnd = slatFrames[L.slatCount - 1];
    const endTanY = Math.sin(fEnd.theta);
    const endTanZ = -Math.cos(fEnd.theta);
    const knotB = makeMesh(`cord_knot_back_${ci + 1}`, knotGeo, matCord);
    knotB.position.set(cx, fEnd.y + endTanY * (L.slatD * 0.62), fEnd.z + endTanZ * (L.slatD * 0.62));
    animGroup.add(knotB);
  }
  knotGeo.dispose();

  const matMakerDecal = makeCanvasDecal('mat_makisu_seal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B83227';
    ctx2d.fillRect(4, 4, w - 8, h - 8);
    ctx2d.strokeStyle = '#FFF5E1';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAKISU', w * 0.5, h * 0.52, w - 34);
  }, { width: 192, height: 64, roughness: 0.52, metalness: 0.04 });

  if (frontSlatMesh) {
    mountSurfaceDecal('makisu_maker_seal', frontSlatMesh, matMakerDecal, [0.072 * S, 0.015 * S], {
      face: '+y',
      offsetUV: [L.matW * 0.26, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const flatDepth = Math.max(L.slatPitch * 3, (flatCount - 1) * L.slatPitch);
  const flatMidZ = L.zFront - flatDepth * 0.48;

  if (L.hasSushiSet) {
    const noriW = L.matW * 0.72;
    const noriD = Math.min(0.18 * S, flatDepth * 0.80);
    const noriH = 0.0032 * S;
    const noriGeo = makeRoundedBox(noriW, noriH, noriD, 0.0012 * S, { segments: 1, smoothness: 2.0 });
    const noriMesh = markNamedPart(makeMesh('sushi_nori_sheet', noriGeo, matNori));
    noriMesh.position.set(-0.01 * S, L.slatH + noriH * 0.5 + 0.0012 * S, flatMidZ);
    animGroup.add(noriMesh);
    noriGeo.dispose();

    const riceW = noriW * 0.88;
    const riceD = noriD * 0.76;
    const riceH = 0.014 * S;
    const riceY = L.slatH + noriH + riceH * 0.5;
    const riceGeo = makeRoundedBox(riceW, riceH, riceD, 0.0055 * S, { segments: 2, smoothness: 2.3 });
    const riceMesh = markNamedPart(makeMesh('sushi_rice_bed', riceGeo, matRice));
    riceMesh.position.set(-0.01 * S, riceY, flatMidZ + noriD * 0.06);
    animGroup.add(riceMesh);
    riceGeo.dispose();

    const grainGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.6, scaleX: 1.45, scaleY: 0.45, scaleZ: 0.85, seed: 23 });
    for (const [gi, gx, gz] of [[1, -0.28, -0.18], [2, 0.06, 0.22], [3, 0.28, -0.12], [4, -0.12, 0.24]]) {
      const grain = makeMesh(`sushi_rice_mound_${gi}`, grainGeo, matRice);
      grain.position.set(-0.01 * S + gx * riceW, riceY + riceH * 0.36, flatMidZ + noriD * 0.06 + gz * riceD);
      grain.rotation.y = (rand() - 0.5) * 0.6;
      animGroup.add(grain);
    }
    grainGeo.dispose();

    const fillZBase = flatMidZ + noriD * 0.06;
    const fillY = riceY + riceH * 0.5 + 0.0055 * S;

    const salmonGeo = makeRoundedBox(riceW * 0.84, 0.014 * S, 0.019 * S, 0.005 * S, { segments: 2, smoothness: 2.3 });
    const salmonMesh = markNamedPart(makeMesh('sushi_salmon_strip', salmonGeo, matSalmon));
    salmonMesh.position.set(-0.01 * S, fillY + 0.001 * S, fillZBase + 0.014 * S);
    salmonMesh.rotation.y = 0.02;
    animGroup.add(salmonMesh);
    salmonGeo.dispose();

    const avoGeo = makeRoundedBox(riceW * 0.24, 0.010 * S, 0.015 * S, 0.004 * S, { segments: 1, smoothness: 2.2 });
    for (let ai = 0; ai < 3; ai++) {
      const avo = makeMesh(`sushi_avocado_slice_${ai + 1}`, avoGeo, matAvocado);
      avo.position.set(-0.01 * S + (ai - 1) * (riceW * 0.27), fillY - 0.001 * S, fillZBase - 0.008 * S);
      avo.rotation.set(0.05, (rand() - 0.5) * 0.14, 0.08);
      animGroup.add(avo);
    }
    avoGeo.dispose();

    const tamagoGeo = makeRoundedBox(riceW * 0.78, 0.012 * S, 0.013 * S, 0.0035 * S, { segments: 1, smoothness: 2.2 });
    const tamagoMesh = makeMesh('sushi_tamago_strip', tamagoGeo, matTamago);
    tamagoMesh.position.set(-0.01 * S, fillY, fillZBase - 0.025 * S);
    animGroup.add(tamagoMesh);
    tamagoGeo.dispose();

    const dishX = L.matW * 0.5 + L.rDish + 0.024 * S;
    const dishZ = L.zFront - L.rDish * 0.75;
    const dishGeo = makeLatheProfile([
      [0, 0],
      [L.rDish * 0.66, 0],
      [L.rDish * 0.74, 0.005 * S],
      [L.rDish, L.dishH],
      [L.rDish * 0.90, L.dishH],
      [L.rDish * 0.68, 0.007 * S],
      [0, 0.007 * S]
    ], 18);
    const dishMesh = markNamedPart(makeMesh('soy_sauce_dish', dishGeo, matCeramic));
    dishMesh.position.set(dishX, 0, dishZ);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const soyGeo = makeLatheProfile([
      [0, 0.008 * S],
      [L.rDish * 0.74, 0.008 * S],
      [L.rDish * 0.80, 0.0155 * S],
      [0, 0.0155 * S]
    ], 16);
    const soyMesh = makeMesh('soy_sauce_pool', soyGeo, matSoySauce, false);
    soyMesh.position.set(dishX, 0, dishZ);
    animGroup.add(soyMesh);
    soyGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rDish * 0.89, L.dishH - 0.002 * S],
      [L.rDish * 1.02, L.dishH - 0.001 * S],
      [L.rDish * 1.02, L.dishH + 0.002 * S],
      [L.rDish * 0.89, L.dishH + 0.002 * S]
    ], 18));
    const rimMesh = makeMesh('soy_dish_gold_rim', rimGeo, matLacquerTrim);
    rimMesh.position.set(dishX, 0, dishZ);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const paddleX = -(L.matW * 0.5 + L.paddleW * 0.5 + 0.026 * S);
    const paddleZ = L.zFront - L.paddleL * 0.42;
    const paddlePts = [
      [-L.paddleW * 0.44, -L.paddleL * 0.48],
      [L.paddleW * 0.44, -L.paddleL * 0.48],
      [L.paddleW * 0.50, -L.paddleL * 0.12],
      [L.paddleW * 0.22, L.paddleL * 0.14],
      [L.paddleW * 0.16, L.paddleL * 0.50],
      [-L.paddleW * 0.16, L.paddleL * 0.50],
      [-L.paddleW * 0.22, L.paddleL * 0.14],
      [-L.paddleW * 0.50, -L.paddleL * 0.12]
    ];
    const paddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(paddlePts, 0.009 * S, 0.003 * S, {
      axis: 'y', cornerRadius: 0.009 * S, bevelSegments: 2
    }));
    const paddleMesh = markNamedPart(makeMesh('bamboo_rice_paddle', paddleGeo, matPaddle));
    paddleMesh.position.set(paddleX, 0.006 * S, paddleZ);
    paddleMesh.rotation.y = 0.08;
    animGroup.add(paddleMesh);
    paddleGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.slatH * 0.5 + 0.015 * S, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.slatH + (L.hasSushiSet ? 0.032 * S : 0.002 * S), flatMidZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_bamboo_mat_main',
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