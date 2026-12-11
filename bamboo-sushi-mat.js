// Asset: bamboo_sushi_mat | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted Japanese makisu bamboo sushi rolling mat with parametric roll curl, woven cotton twine,
// artisan brand seal, and optional sushi preparation set (nori, rice, salmon, cucumber, tamago, soy dish & shamoji).

export const meta = {
  id: 'bamboo_sushi_mat',
  name: 'Bamboo Sushi Mat',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_prop', 'customizable_colorway'],
  sceneTags: ['food', 'sushi', 'bamboo', 'mat', 'makisu', 'japanese', 'kitchen', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center anchor for holding, carrying, or placing the bamboo sushi mat'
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
      default: 0.42,
      min: 0.32,
      max: 0.54,
      step: 0.02
    },
    rollAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    hasSushiSet: {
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
      label: 'Classic Makisu & Sushi Prep',
      values: { colorway: 'natural_bamboo', accentColor: '', matWidth: 0.42, rollAmount: 0.35, hasSushiSet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Flat Bare Bamboo Mat',
      values: { colorway: 'natural_bamboo', accentColor: '', matWidth: 0.32, rollAmount: 0.0, hasSushiSet: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Chef Smoked Station',
      values: { colorway: 'smoked_char', accentColor: '', matWidth: 0.54, rollAmount: 0.25, hasSushiSet: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Izakaya Evening Prep',
      values: { colorway: 'smoked_char', accentColor: '#FF9E2C', matWidth: 0.44, rollAmount: 0.45, hasSushiSet: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Rolled Matcha Makisu',
      values: { colorway: 'matcha_green', accentColor: '#C93B4B', matWidth: 0.38, rollAmount: 0.85, hasSushiSet: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_sushi_geta_plate',
    'lacquer_miso_soup_bowl',
    'ceramic_sake_tokkuri_set',
    'bamboo_chopsticks_rest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_bamboo', 'smoked_char', 'matcha_green'], 'natural_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const matWidth = clamp(options.matWidth, 0.32, 0.54, 0.42);
  const rollAmount = clamp(options.rollAmount, 0.0, 1.0, 0.35);
  const hasSushiSet = options.hasSushiSet !== undefined ? Boolean(options.hasSushiSet) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, matWidth, rollAmount, hasSushiSet, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: 'rare'
  });

  const PALETTES = {
    natural_bamboo: {
      bamboo: '#D8B46C',
      node: '#A88242',
      twine: '#EFE4CE',
      ceramic: '#2F3640',
      brass: '#D4A24C',
      charm: '#FF9E2C'
    },
    smoked_char: {
      bamboo: '#8C6239',
      node: '#5A3B22',
      twine: '#C93B4B',
      ceramic: '#EAE0D2',
      brass: '#E2B454',
      charm: '#FF9E2C'
    },
    matcha_green: {
      bamboo: '#7E9F58',
      node: '#557338',
      twine: '#F5EEDB',
      ceramic: '#38463B',
      brass: '#D9A74A',
      charm: '#FF6B4A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_bamboo;
  const twineHex = resolveHex(accentColor, pal.twine);
  const glowHex = resolveHex(accentColor, pal.charm);

  const S = scaleVal;
  const matW = matWidth * S;
  const matD = 0.36 * S;
  const slatCount = 16;
  const slatPitch = matD / slatCount;
  const slatD = slatPitch * 0.86;
  const slatH = 0.012 * S;
  const rRollBase = (0.048 + (1.0 - rollAmount) * 0.022) * S;
  const rDish = 0.048 * S;
  const dishH = 0.026 * S;
  const restW = 0.044 * S;
  const restH = 0.016 * S;
  const restD = 0.024 * S;
  const paddleThick = 0.008 * S;
  const L = strictLayout({
    S, matW, matD, slatCount, slatPitch, slatD, slatH, rRollBase,
    rDish, dishH, restW, restH, restD, paddleThick
  });

  const matBamboo = makeMat('mat_bamboo_slat', 'wood_natural', {
    color: pal.bamboo, roughness: 0.66, metalness: 0.02, microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matNode = makeMat('mat_bamboo_node', 'secondary_trim', {
    color: pal.node, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matTwine = makeMat('mat_cotton_twine', 'cloth_accent', {
    color: twineHex, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_brass_charm', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matCharmGlow = makeMat('mat_charm_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matNori = makeMat('mat_nori_sheet', 'organic_skin', {
    color: '#1F3324', roughness: 0.82, metalness: 0.02, microKind: 'cloth'
  });
  const matRice = makeMat('mat_sushi_rice', 'organic_skin', {
    color: '#FFF8EC', roughness: 0.36, metalness: 0.02, aoMode: 'warm'
  });
  const matSalmon = makeMat('mat_fresh_salmon', 'organic_skin', {
    color: '#F26B4E', roughness: 0.18, metalness: 0.04, clearcoat: 0.42, clearcoatRoughness: 0.16, aoMode: 'warm'
  });
  const matCucumber = makeMat('mat_crisp_cucumber', 'primary_surface', {
    color: '#4CA64C', roughness: 0.24, metalness: 0.02
  });
  const matTamago = makeMat('mat_golden_tamago', 'organic_skin', {
    color: '#F4C542', roughness: 0.46, metalness: 0.02, aoMode: 'warm'
  });
  const matCeramic = makeMat('mat_ceramic_dish', 'stone_mineral', {
    color: pal.ceramic, roughness: 0.16, metalness: 0.08
  });
  const matSoy = makeMat('mat_soy_sauce', 'secondary_trim', {
    color: '#2A120A', roughness: 0.10, metalness: 0.12
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_bamboo;
    const tHex = rHex(applied.accentColor, p.twine);
    const gHex = rHex(applied.accentColor, p.charm);
    if (matByName.mat_bamboo_slat) matByName.mat_bamboo_slat.color.set(p.bamboo);
    if (matByName.mat_bamboo_node) matByName.mat_bamboo_node.color.set(p.node);
    if (matByName.mat_cotton_twine) matByName.mat_cotton_twine.color.set(tHex);
    if (matByName.mat_ceramic_dish) matByName.mat_ceramic_dish.color.set(p.ceramic);
    if (matByName.mat_brass_charm) matByName.mat_brass_charm.color.set(p.brass);
    if (matByName.mat_charm_glow) {
      matByName.mat_charm_glow.color.set(gHex);
      setDayEmissive(matByName.mat_charm_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_charm_glow, gHex, 1.35);
    }
  });

  // Compute smooth non-self-intersecting curl curve for the 16 bamboo slats
  const flatCutoff = rollAmount <= 0.001 ? 1.0 : Math.max(0.18, 1.0 - (0.24 + 0.64 * rollAmount));
  const slatPoses = [];
  let curZ = L.matD * 0.5 - L.slatPitch * 0.5;
  let curY = L.slatH * 0.5;
  let curTheta = 0;

  for (let i = 0; i < L.slatCount; i++) {
    const u = i / Math.max(1, L.slatCount - 1);
    slatPoses.push({ y: curY, z: curZ, theta: curTheta, u });

    let dTheta = 0;
    if (rollAmount > 0.001 && u >= flatCutoff) {
      const tCurl = (u - flatCutoff) / Math.max(0.06, 1.0 - flatCutoff);
      const rLocal = Math.max(0.024 * S, L.rRollBase * (1.0 - 0.28 * tCurl));
      dTheta = (L.slatPitch / rLocal) * (0.55 + 0.60 * rollAmount);
    }
    const midTheta = curTheta + dTheta * 0.5;
    curY += Math.sin(midTheta) * L.slatPitch;
    curZ -= Math.cos(midTheta) * L.slatPitch;
    curTheta += dTheta;
  }

  const slatGeo = makeRoundedBox(L.matW, L.slatH, L.slatD, 0.0038 * S, 1, 2.35);
  const nodeBandGeo = makeRoundedBox(0.014 * S, L.slatH + 0.0018 * S, L.slatD + 0.0014 * S, 0.0025 * S, 1, 2.3);

  for (let i = 0; i < slatPoses.length; i++) {
    const p = slatPoses[i];
    const isHeroEdge = i === 0 || i === slatPoses.length - 1;
    const slatMesh = makeMesh(`bamboo_slat_${i + 1}`, slatGeo, matBamboo);
    if (isHeroEdge) markNamedPart(slatMesh);
    slatMesh.position.set(0, p.y, p.z);
    slatMesh.rotation.set(p.theta, 0, (rand() - 0.5) * 0.016);
    animGroup.add(slatMesh);

    if (i % 3 === 1) {
      const nodeX = ((i % 2 === 0 ? 1 : -1) * (0.16 + rand() * 0.20)) * L.matW;
      const nodeMesh = makeMesh(`bamboo_node_${i + 1}`, nodeBandGeo, matNode);
      nodeMesh.position.set(nodeX, p.y, p.z);
      nodeMesh.rotation.set(p.theta, 0, 0);
      animGroup.add(nodeMesh);
    }
  }
  slatGeo.dispose();
  nodeBandGeo.dispose();

  // Four woven cotton twine cords tracing the exact slat profile + knots & brass cord beads
  const cordFracs = [-0.39, -0.14, 0.14, 0.39];
  const knotGeo = new THREE.SphereGeometry(0.0058 * S, 8, 6);
  const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S], [0.005 * S, -0.006 * S], [0.0085 * S, 0], [0.005 * S, 0.006 * S], [0, 0.006 * S]
  ], 10));

  for (let c = 0; c < cordFracs.length; c++) {
    const cx = cordFracs[c] * L.matW;
    const topPts = [];
    for (let i = 0; i < slatPoses.length; i++) {
      const p = slatPoses[i];
      const weaveSign = (i + c) % 2 === 0 ? 1 : -1;
      const nOff = weaveSign * (L.slatH * 0.44);
      const ny = Math.cos(p.theta);
      const nz = Math.sin(p.theta);
      topPts.push([cx, p.y + ny * nOff, p.z + nz * nOff]);
    }
    const cordGeo = makeTaperedTube(topPts, 0.0028 * S, 20, 6, { profile: 'round' });
    const cordMesh = makeMesh(`twine_cord_${c + 1}`, cordGeo, matTwine);
    if (c === 0) markNamedPart(cordMesh);
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const pFront = slatPoses[0];
    const knot = makeMesh(`twine_knot_${c + 1}`, knotGeo, matTwine);
    knot.position.set(cx, pFront.y, pFront.z + L.slatD * 0.5 + 0.003 * S);
    animGroup.add(knot);

    if (c === 0 || c === cordFracs.length - 1) {
      const bead = makeMesh(`brass_cord_bead_${c === 0 ? 'l' : 'r'}`, beadGeo, matBrass);
      bead.rotation.x = Math.PI * 0.5;
      bead.position.set(cx, pFront.y, pFront.z + L.slatD * 0.5 + 0.011 * S);
      animGroup.add(bead);
    }
  }
  knotGeo.dispose();
  beadGeo.dispose();

  // Stamped wooden artisan brand plaque on the front-left slat + subtle lantern charm bead
  const tagW = 0.072 * S;
  const tagH = 0.005 * S;
  const tagD = 0.026 * S;
  const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(tagW, tagH, tagD, 0.0018 * S, 1, 2.5));
  const tagMesh = markNamedPart(makeMesh('mat_brand_tag', tagGeo, matNode));
  const pTag = slatPoses[0];
  tagMesh.position.set(-L.matW * 0.26, pTag.y + L.slatH * 0.5 + tagH * 0.35, pTag.z);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_makisu_seal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B311B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6C27A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF4DC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAKISU', w * 0.5, h * 0.53, w - 28);
  }, { width: 192, height: 72, roughness: 0.42, metalness: 0.10 });
  mountSurfaceDecal('mat_brand_decal', tagMesh, matTagDecal, [tagW * 0.86, tagD * 0.80], {
    face: '+y',
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  const glowBeadGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const glowBead = markNamedPart(makeMesh('charm_glow_bead', glowBeadGeo, matCharmGlow, false));
  glowBead.position.set(L.matW * 0.39, pTag.y + 0.002 * S, pTag.z + L.slatD * 0.5 + 0.022 * S);
  animGroup.add(glowBead);
  glowBeadGeo.dispose();

  // Optional Culinary Sushi Prep Set (nori sheet, rice bed, fillings, ceramic soy dish & shamoji)
  if (hasSushiSet) {
    const flatEndIdx = Math.max(4, Math.floor(flatCutoff * (L.slatCount - 1)));
    const zFrontFlat = slatPoses[0].z;
    const zRearFlat = slatPoses[Math.min(flatEndIdx, slatPoses.length - 1)].z;
    const flatSpanZ = Math.max(0.10 * S, zFrontFlat - zRearFlat);
    const flatMidZ = (zFrontFlat + zRearFlat) * 0.5;

    const noriW = L.matW * 0.74;
    const noriD = Math.min(flatSpanZ * 0.84, L.matD * 0.62);
    const noriH = 0.0035 * S;
    const noriGeo = makeRoundedBox(noriW, noriH, noriD, 0.0012 * S, 1, 2.4);
    const noriMesh = markNamedPart(makeMesh('nori_sheet', noriGeo, matNori));
    noriMesh.position.set(0, L.slatH + noriH * 0.45, flatMidZ);
    animGroup.add(noriMesh);
    noriGeo.dispose();

    const riceW = noriW * 0.90;
    const riceD = noriD * 0.78;
    const riceH = 0.014 * S;
    const riceY = L.slatH + noriH + riceH * 0.42;
    const riceGeo = makeRoundedBox(riceW, riceH, riceD, 0.0055 * S, 1, 2.25);
    const riceMesh = markNamedPart(makeMesh('sushi_rice_bed', riceGeo, matRice));
    riceMesh.position.set(0, riceY, flatMidZ + noriD * 0.04);
    animGroup.add(riceMesh);
    riceGeo.dispose();

    const puffGeo = makeSmoothBlob(0.012 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.2, scaleX: 1.45, scaleY: 0.65, scaleZ: 1.15, seed: 11
    });
    for (let k = 0; k < 5; k++) {
      const px = ((k - 2) / 2.2) * (riceW * 0.42);
      const pz = flatMidZ + noriD * 0.04 + ((k % 2 === 0 ? 1 : -1) * riceD * 0.18);
      const puff = makeMesh(`rice_puff_${k + 1}`, puffGeo, matRice);
      puff.position.set(px, riceY + riceH * 0.32, pz);
      puff.rotation.y = rand() * Math.PI;
      animGroup.add(puff);
    }
    puffGeo.dispose();

    const fillingLen = riceW * 0.92;
    const fillingY = riceY + riceH * 0.5 + 0.006 * S;
    const salmonGeo = makeRoundedBox(fillingLen, 0.015 * S, 0.022 * S, 0.005 * S, 1, 2.25);
    const salmonMesh = markNamedPart(makeMesh('filling_salmon', salmonGeo, matSalmon));
    salmonMesh.position.set(0, fillingY, flatMidZ + noriD * 0.03);
    salmonMesh.rotation.z = 0.018;
    animGroup.add(salmonMesh);
    salmonGeo.dispose();

    const cucGeo = makeRoundedBox(fillingLen * 0.96, 0.011 * S, 0.013 * S, 0.0035 * S, 1, 2.35);
    const cucMesh = markNamedPart(makeMesh('filling_cucumber', cucGeo, matCucumber));
    cucMesh.position.set(0, fillingY - 0.001 * S, flatMidZ + noriD * 0.03 + 0.020 * S);
    animGroup.add(cucMesh);
    cucGeo.dispose();

    const tamagoGeo = makeRoundedBox(fillingLen * 0.94, 0.012 * S, 0.015 * S, 0.0038 * S, 1, 2.3);
    const tamagoMesh = markNamedPart(makeMesh('filling_tamago', tamagoGeo, matTamago));
    tamagoMesh.position.set(0, fillingY - 0.001 * S, flatMidZ + noriD * 0.03 - 0.021 * S);
    animGroup.add(tamagoMesh);
    tamagoGeo.dispose();

    const sesameGeo = new THREE.SphereGeometry(0.0028 * S, 6, 5);
    for (let sIdx = 0; sIdx < 6; sIdx++) {
      const sx = ((sIdx - 2.5) / 2.8) * (riceW * 0.44);
      const sz = flatMidZ + noriD * 0.04 + ((sIdx % 2 === 0 ? 1 : -1) * 0.026 * S);
      const seedMesh = makeMesh(`sesame_seed_${sIdx + 1}`, sesameGeo, matNode);
      seedMesh.position.set(sx, riceY + riceH * 0.52, sz);
      seedMesh.scale.set(1.4, 0.6, 0.8);
      seedMesh.rotation.y = rand() * Math.PI;
      animGroup.add(seedMesh);
    }
    sesameGeo.dispose();

    // Side Ceramic Soy Dipping Dish (sum-of-radii spaced clear of the mat)
    const dishX = L.matW * 0.5 + L.rDish + 0.026 * S;
    const dishZ = zFrontFlat - L.rDish * 0.65;
    const dishGeo = makeLatheProfile([
      [0, 0],
      [L.rDish * 0.68, 0],
      [L.rDish, L.dishH * 0.85],
      [L.rDish * 0.96, L.dishH],
      [L.rDish * 0.82, L.dishH],
      [L.rDish * 0.66, 0.007 * S],
      [0, 0.007 * S]
    ], 16);
    const dishMesh = markNamedPart(makeMesh('soy_dish_bowl', dishGeo, matCeramic));
    dishMesh.position.set(dishX, 0, dishZ);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const soyGeo = makeLatheProfile([
      [0, 0.007 * S],
      [L.rDish * 0.72, 0.007 * S],
      [L.rDish * 0.78, 0.015 * S],
      [0, 0.015 * S]
    ], 14);
    const soyMesh = makeMesh('soy_sauce_pool', soyGeo, matSoy);
    soyMesh.position.set(dishX, 0, dishZ);
    animGroup.add(soyMesh);
    soyGeo.dispose();

    // Ceramic Rest & Mini Bamboo Rice Paddle (Shamoji) spaced cleanly behind the soy dish
    const restX = dishX;
    const restZ = dishZ - L.rDish - 0.075 * S;
    const restGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.restW, L.restH, L.restD, 0.004 * S, 1, 2.3));
    const restMesh = makeMesh('paddle_ceramic_rest', restGeo, matCeramic);
    restMesh.position.set(restX, L.restH * 0.5, restZ);
    animGroup.add(restMesh);
    restGeo.dispose();

    const shamojiPts = [
      [-0.010 * S, -0.075 * S],
      [0.010 * S, -0.075 * S],
      [0.012 * S, -0.015 * S],
      [0.030 * S, 0.020 * S],
      [0.028 * S, 0.062 * S],
      [0.0, 0.076 * S],
      [-0.028 * S, 0.062 * S],
      [-0.030 * S, 0.020 * S],
      [-0.012 * S, -0.015 * S]
    ];
    const shamojiGeo = makeBeveledExtrude(shamojiPts, L.paddleThick, 0.0024 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    });
    const shamojiMesh = markNamedPart(makeMesh('bamboo_shamoji_paddle', shamojiGeo, matBamboo));
    shamojiMesh.rotation.x = -Math.PI * 0.5;
    shamojiMesh.rotation.z = 0.08;
    shamojiMesh.position.set(restX, L.restH + L.paddleThick * 0.42, restZ + 0.006 * S);
    animGroup.add(shamojiMesh);
    shamojiGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.slatH * 2.2, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_bamboo_sushi_mat',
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