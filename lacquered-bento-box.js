// Asset: lacquered_bento_box | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Japanese urushi lacquered bento box with partitioned gourmet meal, maki-e lid & chopsticks.
// Rig: handheld_showcase | Pivot: bottom-center | Align: auto-bottom

export const meta = {
  id: 'lacquered_bento_box',
  name: 'Lacquered Bento Box',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_food', 'customizable_colorway'],
  sceneTags: ['bento', 'japanese', 'lacquer', 'food', 'meal', 'culinary', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grasp anchor for carrying or serving the lacquered bento box'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'urushi_crimson',
      options: ['urushi_crimson', 'obsidian_gold', 'sakura_blush']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.52,
      step: 0.03
    },
    hasChopsticks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    lidMode: {
      type: 'select',
      group: 'structure',
      default: 'aside',
      options: ['aside', 'closed', 'none']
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
      label: 'Urushi Crimson Feast',
      values: { colorway: 'urushi_crimson', accentColor: '', boxWidth: 0.42, hasChopsticks: true, lidMode: 'aside', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Tray',
      values: { colorway: 'obsidian_gold', accentColor: '', boxWidth: 0.34, hasChopsticks: false, lidMode: 'none', nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Imperial Bento',
      values: { colorway: 'urushi_crimson', accentColor: '#F5C542', boxWidth: 0.52, hasChopsticks: true, lidMode: 'aside', nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Lantern Izakaya Set',
      values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', boxWidth: 0.44, hasChopsticks: true, lidMode: 'aside', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wrapped Sakura Box',
      values: { colorway: 'sakura_blush', accentColor: '#FFB3C6', boxWidth: 0.40, hasChopsticks: true, lidMode: 'closed', nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'matcha_tea_bowl',
    'bamboo_steamer_dimsum',
    'ramen_noodle_bowl',
    'onigiri_platter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['urushi_crimson', 'obsidian_gold', 'sakura_blush'], 'urushi_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.34, 0.52, 0.42);
  const hasChopsticks = options.hasChopsticks !== undefined ? Boolean(options.hasChopsticks) : true;
  const lidMode = pick(options.lidMode, ['aside', 'closed', 'none'], 'aside');
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, boxWidth, hasChopsticks, lidMode, nightMode, scale: S });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    hostRoleTrack: 'mage_chibi'
  });

  const PALETTES = {
    urushi_crimson: {
      lacquer: '#8C1D24', inner: '#C9382B', gold: '#DFB04C', strap: '#2A4066',
      wood: '#5E3920', ceramic: '#F2ECE1', charm: '#FF9E2C'
    },
    obsidian_gold: {
      lacquer: '#1F232B', inner: '#9E2424', gold: '#E8BC52', strap: '#7A222B',
      wood: '#3A281C', ceramic: '#2C313A', charm: '#FF9E2C'
    },
    sakura_blush: {
      lacquer: '#D97B92', inner: '#FFF3EB', gold: '#E6BD63', strap: '#5C7A52',
      wood: '#9C6B3F', ceramic: '#FFF6F0', charm: '#FF5C8A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.urushi_crimson;
  const goldHex = resolveHex(accentColor, pal.gold);
  const charmHex = resolveHex(accentColor, pal.charm);

  const boxW = boxWidth * S;
  const boxD = boxWidth * 0.72 * S;
  const boxH = 0.115 * S;
  const footH = 0.016 * S;
  const wallT = 0.018 * S;
  const recessDepth = boxH - 0.020 * S;
  const cavityFloorY = footH + boxH - recessDepth;
  const boxTopY = footH + boxH;
  const innerW = boxW - wallT * 2;
  const innerD = boxD - wallT * 2;
  const divT = 0.010 * S;
  const divX = -innerW * 0.04;
  const divZ = 0.0;
  const lidH = 0.036 * S;
  const lidW = boxW + 0.014 * S;
  const lidD = boxD + 0.014 * S;
  const rPlum = 0.022 * S;
  const rTomato = 0.024 * S;
  const rDish = 0.040 * S;

  const L = strictLayout({
    S, boxW, boxD, boxH, footH, wallT, recessDepth, cavityFloorY, boxTopY,
    innerW, innerD, divT, divX, divZ, lidH, lidW, lidD, rPlum, rTomato, rDish
  });

  const matLacquer = makeMat('mat_bento_lacquer', 'primary_surface', {
    color: pal.lacquer, roughness: 0.16, metalness: 0.08,
    clearcoat: 0.85, clearcoatRoughness: 0.12, hdrClearcoat: 0.92, hdrClearcoatRoughness: 0.10
  });
  const matInner = makeMat('mat_bento_inner', 'secondary_trim', {
    color: pal.inner, roughness: 0.24, metalness: 0.05, clearcoat: 0.55, clearcoatRoughness: 0.18
  });
  const matGold = makeMat('mat_bento_gold', 'metal_hardware', {
    color: goldHex, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRice = makeMat('mat_bento_rice', 'organic_skin', {
    color: '#FAF4E6', roughness: 0.74, metalness: 0.0, aoMode: 'warm'
  });
  const matTamago = makeMat('mat_bento_tamago', 'organic_skin', {
    color: '#F2B83B', roughness: 0.56, metalness: 0.0, aoMode: 'warm'
  });
  const matSalmon = makeMat('mat_bento_salmon', 'organic_skin', {
    color: '#E86F42', roughness: 0.18, metalness: 0.04, aoMode: 'warm', clearcoat: 0.45, clearcoatRoughness: 0.20
  });
  const matSear = makeMat('mat_bento_sear', 'wood_natural', {
    color: '#4E2614', roughness: 0.62, metalness: 0.02
  });
  const matNori = makeMat('mat_bento_nori', 'cloth_accent', {
    color: '#1E2B1E', roughness: 0.86, metalness: 0.0
  });
  const matGreens = makeMat('mat_bento_greens', 'organic_skin', {
    color: '#46913E', roughness: 0.66, metalness: 0.02, aoMode: 'warm'
  });
  const matRedFood = makeMat('mat_bento_red_food', 'organic_skin', {
    color: '#D62839', roughness: 0.16, metalness: 0.04, aoMode: 'warm', clearcoat: 0.60, clearcoatRoughness: 0.14
  });
  const matStrap = makeMat('mat_bento_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_bento_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.64, metalness: 0.02
  });
  const matCeramic = makeMat('mat_bento_ceramic', 'stone_mineral', {
    color: pal.ceramic, roughness: 0.28, metalness: 0.04
  });
  const matSoy = makeMat('mat_bento_soy', 'secondary_trim', {
    color: '#2A120A', roughness: 0.10, metalness: 0.08
  });
  const matCharm = makeMat('mat_bento_charm', 'emissive_core', {
    color: charmHex, roughness: 0.14, metalness: 0.12,
    emissive: charmHex, emissiveIntensity: nightMode ? 1.30 : 0.14,
    dayEmissive: charmHex, dayEmissiveIntensity: 0.14,
    nightEmissive: charmHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.urushi_crimson;
    const gHex = rHex(applied.accentColor, p.gold);
    const cHex = rHex(applied.accentColor, p.charm);
    if (matByName.mat_bento_lacquer) matByName.mat_bento_lacquer.color.set(p.lacquer);
    if (matByName.mat_bento_inner) matByName.mat_bento_inner.color.set(p.inner);
    if (matByName.mat_bento_gold) matByName.mat_bento_gold.color.set(gHex);
    if (matByName.mat_bento_strap) matByName.mat_bento_strap.color.set(p.strap);
    if (matByName.mat_bento_wood) matByName.mat_bento_wood.color.set(p.wood);
    if (matByName.mat_bento_ceramic) matByName.mat_bento_ceramic.color.set(p.ceramic);
    if (matByName.mat_bento_charm) {
      matByName.mat_bento_charm.color.set(cHex);
      setDayEmissive(matByName.mat_bento_charm, cHex, 0.14);
      setNightEmissive(matByName.mat_bento_charm, cHex, 1.30);
    }
  });

  // 1. Primary Lacquered Bento Box Base (hollow upward cavity)
  const baseGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.recessDepth, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('bento_box_base', baseGeo, matLacquer));
  baseMesh.position.set(0, L.footH + L.boxH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 4 Sculpted Lacquer Corner Feet
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH + 0.006 * S, 0.056 * S, 0.008 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`bento_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matLacquer);
      foot.position.set(sx * (L.boxW * 0.5 - 0.044 * S), (L.footH + 0.006 * S) * 0.5, sz * (L.boxD * 0.5 - 0.044 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Gold Maki-e Rim Trim around top lip (stepped proud by 0.005 * S to prevent coplanar Z-fighting)
  const rimBarXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.010 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  for (const sz of [-1, 1]) {
    const rimBar = makeMesh(`bento_rim_gold_${sz > 0 ? 'f' : 'b'}`, rimBarXGeo, matGold);
    rimBar.position.set(0, L.boxTopY - 0.010 * S, sz * (L.boxD * 0.5 + 0.004 * S));
    animGroup.add(rimBar);
  }
  rimBarXGeo.dispose();

  const rimBarZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.010 * S, L.boxD + 0.010 * S, 0.003 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const rimSide = makeMesh(`bento_rim_gold_${sx > 0 ? 'l' : 'r'}`, rimBarZGeo, matGold);
    rimSide.position.set(sx * (L.boxW * 0.5 + 0.004 * S), L.boxTopY - 0.010 * S, 0);
    animGroup.add(rimSide);
  }
  rimBarZGeo.dispose();

  // Front Gold Mon Crest Decal & Rear Maker's Seal Plaque
  const matFrontCrest = makeCanvasDecal('mat_bento_front_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = Math.min(w, h) * 0.40;
    ctx2d.strokeStyle = '#E8BC52';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5CE6B';
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.beginPath();
      ctx2d.ellipse(cx + Math.cos(a) * rOuter * 0.42, cy + Math.sin(a) * rOuter * 0.42, rOuter * 0.24, rOuter * 0.14, a, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#8C1D24';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.26, metalness: 0.40 });

  mountSurfaceDecal('bento_front_crest', baseMesh, matFrontCrest, [0.062 * S, 0.062 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.008 * S, 0.003 * S, 1, 2.5));
  const backPlaque = makeMesh('bento_back_seal', backPlaqueGeo, matGold);
  backPlaque.position.set(0, L.footH + L.boxH * 0.48, -(L.boxD * 0.5 + 0.003 * S));
  animGroup.add(backPlaque);
  backPlaqueGeo.dispose();

  // 2. Interior Lacquer Floor Liner & T-Dividers
  const linerGeo = makeRoundedBox(L.innerW - 0.004 * S, 0.008 * S, L.innerD - 0.004 * S, 0.003 * S, 1, 2.4);
  const linerMesh = makeMesh('bento_inner_liner', linerGeo, matInner);
  linerMesh.position.set(0, L.cavityFloorY + 0.002 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const divH = L.recessDepth - 0.012 * S;
  const mainDivGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.divT, divH, L.innerD - 0.006 * S, 0.003 * S, 1, 2.5));
  const mainDiv = markNamedPart(makeMesh('bento_divider_main', mainDivGeo, matInner));
  mainDiv.position.set(L.divX, L.cavityFloorY + divH * 0.5, 0);
  animGroup.add(mainDiv);
  mainDivGeo.dispose();

  const rightInnerW = L.innerW * 0.5 - (L.divX + L.divT * 0.5);
  const rightCenterX = L.divX + L.divT * 0.5 + rightInnerW * 0.5;
  const subDivGeo = bakeConvexEdgeHighlight(makeRoundedBox(rightInnerW - 0.006 * S, divH * 0.92, L.divT, 0.003 * S, 1, 2.5));
  const subDiv = markNamedPart(makeMesh('bento_divider_sub', subDivGeo, matInner));
  subDiv.position.set(rightCenterX, L.cavityFloorY + divH * 0.46, L.divZ);
  animGroup.add(subDiv);
  subDivGeo.dispose();

  // 3. Culinary Contents (strictly partitioned inside each compartment)
  const leftInnerW = (L.divX - L.divT * 0.5) - (-L.innerW * 0.5);
  const leftCenterX = -L.innerW * 0.5 + leftInnerW * 0.5;
  const riceH = L.recessDepth * 0.68;

  // 3A. Left Compartment: Steamed Rice Cushion + Umeboshi Plum + Nori Garnish
  const riceGeo = makeRoundedBox(leftInnerW - 0.014 * S, riceH, L.innerD - 0.016 * S, 0.022 * S, 2, 2.2);
  const riceMesh = markNamedPart(makeMesh('bento_rice_mound', riceGeo, matRice));
  riceMesh.position.set(leftCenterX, L.cavityFloorY + riceH * 0.5 + 0.002 * S, 0);
  animGroup.add(riceMesh);
  riceGeo.dispose();

  const riceTopY = L.cavityFloorY + riceH + 0.002 * S;
  const plumGeo = makeSmoothBlob(L.rPlum, { wSeg: 12, hSeg: 10, amp: 0.06, freq: 2.8, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05, seed: 11 });
  const plumMesh = markNamedPart(makeMesh('bento_umeboshi_plum', plumGeo, matRedFood));
  plumMesh.position.set(leftCenterX, riceTopY + L.rPlum * 0.36, -0.004 * S);
  animGroup.add(plumMesh);
  plumGeo.dispose();

  const noriStripGeo = makeRoundedBox(leftInnerW * 0.52, 0.006 * S, 0.022 * S, 0.002 * S, 1, 2.5);
  for (const [ni, nz, nRot] of [[1, L.innerD * 0.28, 0.05], [2, -L.innerD * 0.28, -0.04]]) {
    const strip = makeMesh(`bento_rice_nori_${ni}`, noriStripGeo, matNori);
    strip.position.set(leftCenterX, riceTopY + 0.002 * S, nz);
    strip.rotation.y = nRot;
    animGroup.add(strip);
  }
  noriStripGeo.dispose();

  // 3B. Rear-Right Compartment: Glazed Teriyaki Salmon + Baran Leaf + Broccoli Florets
  const rearD = (L.divZ - L.divT * 0.5) - (-L.innerD * 0.5);
  const rearCenterZ = -L.innerD * 0.5 + rearD * 0.5;

  const baranGeo = makeRoundedBox(rightInnerW * 0.76, 0.008 * S, rearD * 0.78, 0.004 * S, 1, 2.4);
  const baranMesh = makeMesh('bento_baran_leaf', baranGeo, matGreens);
  baranMesh.position.set(rightCenterX, L.cavityFloorY + 0.008 * S, rearCenterZ);
  animGroup.add(baranMesh);
  baranGeo.dispose();

  const salmonW = rightInnerW * 0.56;
  const salmonH = 0.044 * S;
  const salmonD = rearD * 0.62;
  const salmonGeo = makeRoundedBox(salmonW, salmonH, salmonD, 0.012 * S, 2, 2.25);
  const salmonMesh = markNamedPart(makeMesh('bento_teriyaki_salmon', salmonGeo, matSalmon));
  salmonMesh.position.set(rightCenterX - rightInnerW * 0.12, L.cavityFloorY + salmonH * 0.5 + 0.008 * S, rearCenterZ + 0.004 * S);
  salmonMesh.rotation.set(0.03, 0.12, -0.04);
  animGroup.add(salmonMesh);
  salmonGeo.dispose();

  const searGeo = makeRoundedBox(salmonW * 0.74, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  for (const [si, szOff] of [[1, -salmonD * 0.18], [2, salmonD * 0.18]]) {
    const sear = makeMesh(`bento_salmon_sear_${si}`, searGeo, matSear);
    sear.position.set(rightCenterX - rightInnerW * 0.12, L.cavityFloorY + salmonH + 0.008 * S, rearCenterZ + 0.004 * S + szOff);
    sear.rotation.set(0.03, 0.12, -0.04);
    animGroup.add(sear);
  }
  searGeo.dispose();

  const brocGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 4.0, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 23 });
  for (const [bi, bx, bz, bs] of [
    [1, rightCenterX + rightInnerW * 0.26, rearCenterZ - rearD * 0.16, 1.0],
    [2, rightCenterX + rightInnerW * 0.24, rearCenterZ + rearD * 0.18, 0.86]
  ]) {
    const broc = makeMesh(`bento_broccoli_${bi}`, brocGeo, matGreens);
    broc.position.set(bx, L.cavityFloorY + 0.026 * S, bz);
    broc.scale.setScalar(bs);
    broc.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
    animGroup.add(broc);
  }
  brocGeo.dispose();

  // 3C. Front-Right Compartment: Tamagoyaki Omelette Rolls + Cherry Tomato
  const frontD = L.innerD * 0.5 - (L.divZ + L.divT * 0.5);
  const frontCenterZ = L.divZ + L.divT * 0.5 + frontD * 0.5;
  const tamagoW = rightInnerW * 0.24;
  const tamagoH = 0.048 * S;
  const tamagoD = frontD * 0.68;

  const tamagoGeo = makeRoundedBox(tamagoW, tamagoH, tamagoD, 0.011 * S, 2, 2.2);
  const tamagoBeltGeo = makeRoundedBox(tamagoW + 0.006 * S, tamagoH + 0.005 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  for (const [ti, tx, tRot] of [
    [1, rightCenterX - rightInnerW * 0.26, 0.05],
    [2, rightCenterX + rightInnerW * 0.02, -0.04]
  ]) {
    const roll = markNamedPart(makeMesh(`bento_tamagoyaki_${ti}`, tamagoGeo, matTamago));
    roll.position.set(tx, L.cavityFloorY + tamagoH * 0.5 + 0.006 * S, frontCenterZ);
    roll.rotation.y = tRot;
    animGroup.add(roll);

    const belt = makeMesh(`bento_tamago_nori_${ti}`, tamagoBeltGeo, matNori);
    belt.position.set(tx, L.cavityFloorY + tamagoH * 0.5 + 0.006 * S, frontCenterZ);
    belt.rotation.y = tRot;
    animGroup.add(belt);
  }
  tamagoGeo.dispose();
  tamagoBeltGeo.dispose();

  const tomatoGeo = makeSmoothBlob(L.rTomato, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 1.0, scaleY: 0.94, scaleZ: 1.0, seed: 31 });
  const tomatoX = rightCenterX + rightInnerW * 0.28;
  const tomatoZ = frontCenterZ + 0.004 * S;
  const tomatoMesh = markNamedPart(makeMesh('bento_cherry_tomato', tomatoGeo, matRedFood));
  tomatoMesh.position.set(tomatoX, L.cavityFloorY + L.rTomato * 0.92 + 0.005 * S, tomatoZ);
  animGroup.add(tomatoMesh);
  tomatoGeo.dispose();

  const calyxGeo = makeRoundedBox(0.016 * S, 0.006 * S, 0.016 * S, 0.002 * S, 1, 2.2);
  const calyx = makeMesh('bento_tomato_calyx', calyxGeo, matGreens);
  calyx.position.set(tomatoX, L.cavityFloorY + L.rTomato * 1.84 + 0.004 * S, tomatoZ);
  calyx.rotation.y = Math.PI * 0.25;
  animGroup.add(calyx);
  calyxGeo.dispose();

  // 4. Maki-e Lacquered Lid (aside or closed)
  if (lidMode !== 'none') {
    const lidGeo = makeRecessedPanel(L.lidW, L.lidH, L.lidD, 0.016 * S, L.lidH * 0.52, 0.010 * S, { upAxis: '-y' });
    const lidMesh = markNamedPart(makeMesh('bento_lacquer_lid', lidGeo, matLacquer));
    const lidY = lidMode === 'closed' ? L.boxTopY + L.lidH * 0.30 : L.lidH * 0.5;
    const lidZ = lidMode === 'closed' ? 0 : -(L.boxD * 0.5 + L.lidD * 0.5 + 0.026 * S);
    const lidX = lidMode === 'closed' ? 0 : 0.015 * S;
    lidMesh.position.set(lidX, lidY, lidZ);
    if (lidMode === 'aside') lidMesh.rotation.y = 0.08;
    animGroup.add(lidMesh);
    lidGeo.dispose();

    const matMakieDecal = makeCanvasDecal('mat_bento_makie_lid', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6BD5A';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(28, 28, w - 56, h - 56);

      // Stylized gold seigaiha corner waves
      ctx2d.strokeStyle = 'rgba(230, 189, 90, 0.65)';
      ctx2d.lineWidth = 2.5;
      for (const [wx, wy] of [[44, h - 42], [w - 44, 42]]) {
        for (const r of [14, 24, 34]) {
          ctx2d.beginPath();
          ctx2d.arc(wx, wy, r, 0, Math.PI * 2);
          ctx2d.stroke();
        }
      }

      // Central golden sakura blossom cluster
      const drawBlossom = (bx, by, br) => {
        ctx2d.fillStyle = '#F2C966';
        for (let p = 0; p < 5; p++) {
          const ang = (p / 5) * Math.PI * 2 - Math.PI * 0.5;
          ctx2d.beginPath();
          ctx2d.ellipse(bx + Math.cos(ang) * br * 0.55, by + Math.sin(ang) * br * 0.55, br * 0.36, br * 0.22, ang, 0, Math.PI * 2);
          ctx2d.fill();
        }
        ctx2d.fillStyle = '#C9382B';
        ctx2d.beginPath();
        ctx2d.arc(bx, by, br * 0.18, 0, Math.PI * 2);
        ctx2d.fill();
      };
      drawBlossom(w * 0.5, h * 0.5, 34);
      drawBlossom(w * 0.28, h * 0.36, 18);
      drawBlossom(w * 0.72, h * 0.64, 18);
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.42 });

    mountSurfaceDecal('bento_lid_makie_art', lidMesh, matMakieDecal, [L.lidW * 0.84, L.lidD * 0.82], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    if (lidMode === 'closed') {
      const strapW = 0.044 * S;
      const strapH = L.boxH + L.lidH * 0.84 + 0.012 * S;
      const strapD = L.lidD + 0.014 * S;
      const strapGeo = makeRecessedPanel(strapW, strapH, strapD, 0.008 * S, strapH - 0.016 * S, 0.004 * S, { upAxis: '+x' });
      const strapMesh = markNamedPart(makeMesh('bento_obi_strap', strapGeo, matStrap));
      strapMesh.position.set(0, L.footH + strapH * 0.5 - 0.004 * S, 0);
      animGroup.add(strapMesh);
      strapGeo.dispose();

      const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.014 * S, 0.036 * S, 0.005 * S, 1, 2.6));
      const claspMesh = markNamedPart(makeMesh('bento_strap_clasp', claspGeo, matGold));
      claspMesh.position.set(0, L.boxTopY + L.lidH * 0.80 + 0.008 * S, 0);
      animGroup.add(claspMesh);
      claspGeo.dispose();

      const charmGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
      const charmMesh = makeMesh('bento_clasp_charm', charmGeo, matCharm, false);
      charmMesh.position.set(0, L.boxTopY + L.lidH * 0.80 + 0.016 * S, 0);
      animGroup.add(charmMesh);
      charmGeo.dispose();
    }
  }

  // 5. Chopsticks, Ceramic Hashioki Rest & Mini Soy Sauce Dish
  if (hasChopsticks) {
    const frontRowZ = L.boxD * 0.5 + 0.056 * S;

    // Ceramic Hashioki Rest (right-front)
    const restX = L.boxW * 0.24;
    const restH = 0.018 * S;
    const restGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, restH, 0.058 * S, 0.007 * S, 1, 2.3));
    const restMesh = markNamedPart(makeMesh('bento_hashioki_rest', restGeo, matCeramic));
    restMesh.position.set(restX, restH * 0.5, frontRowZ);
    animGroup.add(restMesh);
    restGeo.dispose();

    const restGem = makeMesh('bento_hashioki_charm', new THREE.SphereGeometry(0.007 * S, 8, 6), matCharm, false);
    restGem.position.set(restX, restH * 0.56, frontRowZ + 0.030 * S);
    animGroup.add(restGem);

    // Twin Tapered Lacquered Chopsticks resting across hashioki
    const stickLen = L.boxW * 0.78;
    const stickStartX = restX + stickLen * 0.26;
    const stickEndX = restX - stickLen * 0.74;
    const stickY = restH + 0.004 * S;

    for (const [ci, zOff, tiltY] of [[1, -0.010 * S, 0.012], [2, 0.010 * S, -0.016]]) {
      const stickGeo = makeTaperedTube(
        [[stickStartX, stickY, frontRowZ + zOff], [stickEndX, stickY - 0.003 * S, frontRowZ + zOff + tiltY * S]],
        [0.0055 * S, 0.0028 * S],
        10, 8, { capEnds: true }
      );
      animGroup.add(markNamedPart(makeMesh(`bento_chopstick_${ci}`, stickGeo, matWood)));
      stickGeo.dispose();

      const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.0064 * S, 0], [0.0064 * S, 0.016 * S], [0, 0.016 * S]
      ], 10));
      const ringMesh = makeMesh(`bento_chopstick_ring_${ci}`, ringGeo, matGold);
      ringMesh.rotation.z = Math.PI * 0.5;
      ringMesh.position.set(stickStartX - 0.022 * S, stickY, frontRowZ + zOff);
      animGroup.add(ringMesh);
      ringGeo.dispose();
    }

    // Mini Ceramic Soy Sauce Saucer (left-front, clear of chopstick tips)
    const dishX = -(L.boxW * 0.36);
    const dishZ = frontRowZ + 0.056 * S;
    const dishH = 0.022 * S;
    const dishGeo = makeLatheProfile([
      [0, 0], [L.rDish * 0.62, 0], [L.rDish, dishH], [L.rDish * 0.86, dishH],
      [L.rDish * 0.56, 0.008 * S], [0, 0.008 * S]
    ], 16);
    const dishMesh = markNamedPart(makeMesh('bento_soy_dish', dishGeo, matCeramic));
    dishMesh.position.set(dishX, 0, dishZ);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const soyGeo = makeLatheProfile([
      [0, 0.009 * S], [L.rDish * 0.72, 0.009 * S], [L.rDish * 0.76, 0.015 * S], [0, 0.015 * S]
    ], 14);
    const soyMesh = makeMesh('bento_soy_liquid', soyGeo, matSoy, false);
    soyMesh.position.set(dishX, 0, dishZ);
    animGroup.add(soyMesh);
    soyGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.footH + L.boxH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_bento_main',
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