// Asset: sake_bottle_and_cup | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Traditional Japanese ceramic tokkuri sake carafe, ochoko cups, mizuhiki cord, and hinoki tray.
export const meta = {
  id: 'sake_bottle_and_cup',
  name: 'Sake Bottle and Cup',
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
  affordances: ['collectible_pickup', 'consumable_drink', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['sake', 'tokkuri', 'ochoko', 'japanese', 'drink', 'food', 'ceramic', 'pickup', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grasp anchor for carrying or placing the sake set'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celadon_ceramic',
      options: ['celadon_ceramic', 'obsidian_lacquer', 'sakura_porcelain']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bottleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.26,
      max: 0.38,
      step: 0.02
    },
    cupCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    hasWoodenTray: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Celadon Izakaya Set',
      values: { colorway: 'celadon_ceramic', accentColor: '', bottleHeight: 0.32, cupCount: 2, hasWoodenTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Solo Sakura Flask',
      values: { colorway: 'sakura_porcelain', accentColor: '', bottleHeight: 0.26, cupCount: 1, hasWoodenTray: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Obsidian Banquet',
      values: { colorway: 'obsidian_lacquer', accentColor: '', bottleHeight: 0.38, cupCount: 2, hasWoodenTray: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern Warm Sake',
      values: { colorway: 'obsidian_lacquer', accentColor: '#FF9E2C', bottleHeight: 0.34, cupCount: 2, hasWoodenTray: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Single Cup Tray',
      values: { colorway: 'sakura_porcelain', accentColor: '#FF6B8B', bottleHeight: 0.30, cupCount: 1, hasWoodenTray: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ramen_noodle_bowl',
    'sushi_nigiri_platter',
    'matcha_tea_whisk_set',
    'bamboo_bento_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeTaperedTube, makeRoundedBox, makeRecessedPanel,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celadon_ceramic', 'obsidian_lacquer', 'sakura_porcelain'], 'celadon_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bottleHeight = clamp(options.bottleHeight, 0.26, 0.38, 0.32);
  const cupCount = clampInt(options.cupCount, 1, 2, 2);
  const hasWoodenTray = options.hasWoodenTray !== undefined ? Boolean(options.hasWoodenTray) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, bottleHeight, cupCount, hasWoodenTray, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    celadon_ceramic:  { ceramic: '#B8D4C8', glaze: '#2F6B64', clay: '#9E7B64', cord: '#C93B4B', wood: '#9C6B3F', bamboo: '#C9A86A', gold: '#D4A24C', sake: '#FFF3CC', petal: '#FF9EB5' },
    obsidian_lacquer: { ceramic: '#2C313A', glaze: '#8F2432', clay: '#5A4A42', cord: '#D4A24C', wood: '#4A2C22', bamboo: '#9E7B48', gold: '#E6B84C', sake: '#FFE8A8', petal: '#FF8A80' },
    sakura_porcelain: { ceramic: '#F7EDE4', glaze: '#E58FA5', clay: '#B58D72', cord: '#C93B4B', wood: '#B38050', bamboo: '#D9BC82', gold: '#D9A74A', sake: '#FFF6D6', petal: '#FF7597' }
  };
  const pal = PALETTES[colorway] || PALETTES.celadon_ceramic;
  const accentHex = resolveHex(accentColor, pal.cord);
  const sakeGlowHex = resolveHex(accentColor, '#FF9E2C');

  const bottleH = bottleHeight * S;
  const rBelly = 0.088 * S;
  const rBase = 0.054 * S;
  const rNeck = 0.024 * S;
  const rLip = 0.036 * S;
  const cupH = 0.064 * S;
  const rCupTop = 0.044 * S;
  const rCupBase = 0.027 * S;
  const rCoaster = 0.052 * S;
  const coasterH = 0.009 * S;
  const trayFootH = 0.016 * S;
  const trayH = 0.032 * S;
  const trayRimW = 0.022 * S;
  const trayRecessD = 0.016 * S;
  const trayMatH = 0.006 * S;
  const trayW = 0.416 * S;
  const trayD = 0.344 * S;
  const surfaceY = hasWoodenTray ? (trayFootH + trayH - trayRecessD + trayMatH - 0.002 * S) : 0;

  const bottleX = -0.072 * S;
  const bottleZ = -0.020 * S;
  const cup1X = 0.088 * S;
  const cup1Z = cupCount === 2 ? 0.044 * S : 0.018 * S;
  const cup2X = 0.078 * S;
  const cup2Z = -0.084 * S;

  const L = strictLayout({
    S, bottleH, rBelly, rBase, rNeck, rLip,
    cupH, rCupTop, rCupBase, rCoaster, coasterH,
    trayFootH, trayH, trayRimW, trayRecessD, trayMatH, trayW, trayD, surfaceY,
    bottleX, bottleZ, cup1X, cup1Z, cup2X, cup2Z
  });

  const matCeramic = makeMat('mat_sake_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.24, metalness: 0.04,
    clearcoat: 0.65, clearcoatRoughness: 0.14, weathering: roleProfile.weatheringPreset
  });
  const matGlaze = makeMat('mat_sake_glaze', 'secondary_trim', {
    color: pal.glaze, roughness: 0.20, metalness: 0.06,
    clearcoat: 0.72, clearcoatRoughness: 0.12
  });
  const matClay = makeMat('mat_sake_clay', 'stone_mineral', {
    color: pal.clay, roughness: 0.88, metalness: 0.0
  });
  const matCord = makeMat('mat_sake_cord', 'cloth_accent', {
    color: accentHex, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_sake_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matBamboo = makeMat('mat_sake_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.78, metalness: 0.0, microKind: 'woven_basket'
  });
  const matGold = makeMat('mat_sake_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPetal = makeMat('mat_sake_petal', 'organic_skin', {
    color: pal.petal, roughness: 0.44, metalness: 0.02
  });
  const matSake = makeMat('mat_sake_liquid', 'emissive_core', {
    color: pal.sake, roughness: 0.10, metalness: 0.04,
    emissive: sakeGlowHex, emissiveIntensity: nightMode ? 0.95 : 0.08,
    dayEmissive: sakeGlowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: sakeGlowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celadon_ceramic;
    const cHex = rHex(applied.accentColor, p.cord);
    const gHex = rHex(applied.accentColor, '#FF9E2C');
    if (matByName.mat_sake_ceramic) matByName.mat_sake_ceramic.color.set(p.ceramic);
    if (matByName.mat_sake_glaze) matByName.mat_sake_glaze.color.set(p.glaze);
    if (matByName.mat_sake_clay) matByName.mat_sake_clay.color.set(p.clay);
    if (matByName.mat_sake_cord) matByName.mat_sake_cord.color.set(cHex);
    if (matByName.mat_sake_wood) matByName.mat_sake_wood.color.set(p.wood);
    if (matByName.mat_sake_bamboo) matByName.mat_sake_bamboo.color.set(p.bamboo);
    if (matByName.mat_sake_gold) matByName.mat_sake_gold.color.set(p.gold);
    if (matByName.mat_sake_petal) matByName.mat_sake_petal.color.set(p.petal);
    if (matByName.mat_sake_liquid) {
      matByName.mat_sake_liquid.color.set(p.sake);
      setDayEmissive(matByName.mat_sake_liquid, gHex, 0.08);
      setNightEmissive(matByName.mat_sake_liquid, gHex, 0.95);
    }
  });

  // --- 1. Optional Handcrafted Wooden Serving Tray ---
  if (hasWoodenTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayRimW, L.trayRecessD, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('sake_tray_body', trayGeo, matWood));
    trayMesh.position.set(0, L.trayFootH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const matGeo = makeRoundedBox(
      L.trayW - L.trayRimW * 2 - 0.012 * S,
      L.trayMatH,
      L.trayD - L.trayRimW * 2 - 0.012 * S,
      0.002 * S, 1, 2.5
    );
    const matMesh = markNamedPart(makeMesh('sake_tray_bamboo_mat', matGeo, matBamboo));
    matMesh.position.set(0, L.trayFootH + L.trayH - L.trayRecessD + L.trayMatH * 0.5 - 0.001 * S, 0);
    animGroup.add(matMesh);
    matGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.trayFootH + 0.004 * S, 0.056 * S, 0.006 * S, 1, 2.6));
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.trayH + 0.004 * S, 0.032 * S, 0.005 * S, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

    let cornerIdx = 1;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`sake_tray_foot_${cornerIdx}`, footGeo, matWood);
        foot.position.set(sx * (L.trayW * 0.5 - 0.042 * S), L.trayFootH * 0.5 + 0.001 * S, sz * (L.trayD * 0.5 - 0.042 * S));
        animGroup.add(foot);

        const clasp = makeMesh(`sake_tray_clasp_${cornerIdx}`, claspGeo, matGold);
        clasp.position.set(sx * (L.trayW * 0.5 - 0.012 * S), L.trayFootH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.012 * S));
        animGroup.add(clasp);

        const rivet = makeMesh(`sake_tray_rivet_${cornerIdx}`, rivetGeo, matGold);
        rivet.position.set(sx * (L.trayW * 0.5 - 0.010 * S), L.trayFootH + L.trayH + 0.003 * S, sz * (L.trayD * 0.5 - 0.010 * S));
        animGroup.add(rivet);
        cornerIdx++;
      }
    }
    footGeo.dispose();
    claspGeo.dispose();
    rivetGeo.dispose();

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const hPts = [
        [sx * (L.trayW * 0.5 - 0.008 * S), L.trayFootH + L.trayH * 0.62, -0.056 * S],
        [sx * (L.trayW * 0.5 + 0.018 * S), L.trayFootH + L.trayH * 0.72, -0.036 * S],
        [sx * (L.trayW * 0.5 + 0.022 * S), L.trayFootH + L.trayH * 0.74, 0],
        [sx * (L.trayW * 0.5 + 0.018 * S), L.trayFootH + L.trayH * 0.72, 0.036 * S],
        [sx * (L.trayW * 0.5 - 0.008 * S), L.trayFootH + L.trayH * 0.62, 0.056 * S]
      ];
      const handleGeo = makeTaperedTube(hPts, 0.0075 * S, 12, 8, { profile: 'round' });
      animGroup.add(markNamedPart(makeMesh(`sake_tray_handle_${sideTag}`, handleGeo, matGold)));
      handleGeo.dispose();
    }
  }

  // --- 2. Tokkuri Sake Carafe ---
  const evalBottleR = (yLocal) => {
    const u = Math.max(0, Math.min(1, yLocal / L.bottleH));
    if (u < 0.04) return L.rBase;
    if (u < 0.42) {
      const t = (u - 0.04) / 0.38;
      return L.rBase + (L.rBelly - L.rBase) * Math.sin(t * Math.PI * 0.5);
    }
    if (u < 0.76) {
      const t = (u - 0.42) / 0.34;
      const s = t * t * (3 - 2 * t);
      return L.rBelly * (1 - s) + L.rNeck * s;
    }
    if (u < 0.88) {
      const t = (u - 0.76) / 0.12;
      return L.rNeck + 0.003 * S * t;
    }
    const t = (u - 0.88) / 0.12;
    return L.rNeck + 0.003 * S + (L.rLip - L.rNeck - 0.003 * S) * (t * t);
  };

  const bottleProfile = [[0, 0.010 * S], [L.rBase * 0.96, 0.010 * S]];
  for (let i = 1; i <= 18; i++) {
    const u = 0.04 + (i / 18) * 0.96;
    const y = u * L.bottleH;
    bottleProfile.push([evalBottleR(y), y]);
  }
  bottleProfile.push([L.rLip * 0.74, L.bottleH]);
  bottleProfile.push([L.rNeck * 0.66, L.bottleH * 0.86]);
  bottleProfile.push([0, L.bottleH * 0.85]);

  const tokkuriGeo = makeLatheProfile(bottleProfile, 22);
  const tokkuriMesh = markNamedPart(makeMesh('sake_tokkuri_body', tokkuriGeo, matCeramic));
  tokkuriMesh.position.set(L.bottleX, L.surfaceY, L.bottleZ);
  animGroup.add(tokkuriMesh);
  tokkuriGeo.dispose();

  const footRingGeo = makeLatheProfile([
    [0, 0], [L.rBase * 0.98, 0], [L.rBase * 1.01, 0.013 * S], [0, 0.013 * S]
  ], 18);
  const tokkuriFoot = makeMesh('sake_tokkuri_foot', footRingGeo, matClay);
  tokkuriFoot.position.set(L.bottleX, L.surfaceY, L.bottleZ);
  animGroup.add(tokkuriFoot);
  footRingGeo.dispose();

  const glazeBandPts = [];
  for (let i = 0; i <= 8; i++) {
    const u = 0.46 + (i / 8) * 0.24;
    const y = u * L.bottleH;
    glazeBandPts.push([evalBottleR(y) + 0.0025 * S, y]);
  }
  const glazeBandGeo = makeLatheProfile(glazeBandPts, 20);
  const glazeBand = markNamedPart(makeMesh('sake_tokkuri_glaze_band', glazeBandGeo, matGlaze));
  glazeBand.position.set(L.bottleX, L.surfaceY, L.bottleZ);
  animGroup.add(glazeBand);
  glazeBandGeo.dispose();

  const goldLipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rLip * 0.74, L.bottleH - 0.005 * S],
    [L.rLip + 0.003 * S, L.bottleH - 0.004 * S],
    [L.rLip + 0.003 * S, L.bottleH + 0.004 * S],
    [L.rLip * 0.74, L.bottleH + 0.004 * S]
  ], 20));
  const goldLip = makeMesh('sake_tokkuri_gold_rim', goldLipGeo, matGold);
  goldLip.position.set(L.bottleX, L.surfaceY, L.bottleZ);
  animGroup.add(goldLip);
  goldLipGeo.dispose();

  const meniscusGeo = makeLatheProfile([
    [0, L.bottleH * 0.87], [L.rNeck * 0.64, L.bottleH * 0.87],
    [L.rNeck * 0.64, L.bottleH * 0.90], [0, L.bottleH * 0.895]
  ], 14);
  const meniscus = makeMesh('sake_tokkuri_meniscus', meniscusGeo, matSake, false);
  meniscus.position.set(L.bottleX, L.surfaceY, L.bottleZ);
  animGroup.add(meniscus);
  meniscusGeo.dispose();

  // Mizuhiki braided neck cord + bow + trailing tassels + wooden brewery tag
  const neckY = L.bottleH * 0.79;
  const rCordRing = evalBottleR(neckY) + 0.005 * S;
  const cordRingPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    cordRingPts.push([L.bottleX + Math.cos(a) * rCordRing, L.surfaceY + neckY, L.bottleZ + Math.sin(a) * rCordRing]);
  }
  const neckCordGeo = makeTaperedTube(cordRingPts, 0.0058 * S, 18, 6, { closed: true, profile: 'round' });
  animGroup.add(markNamedPart(makeMesh('sake_neck_cord', neckCordGeo, matCord)));
  neckCordGeo.dispose();

  const knotCenter = makeMesh('sake_cord_knot_center', new THREE.SphereGeometry(0.011 * S, 10, 8), matCord);
  knotCenter.position.set(L.bottleX, L.surfaceY + neckY, L.bottleZ + rCordRing + 0.006 * S);
  animGroup.add(knotCenter);

  const knotLoopGeo = new THREE.TorusGeometry(0.012 * S, 0.0045 * S, 8, 12);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const loop = makeMesh(`sake_cord_knot_${sideTag}`, knotLoopGeo, matCord);
    loop.position.set(L.bottleX + sx * 0.015 * S, L.surfaceY + neckY + 0.004 * S, L.bottleZ + rCordRing + 0.008 * S);
    loop.rotation.set(0.25, sx * 0.35, sx * 0.45);
    animGroup.add(loop);

    const tailPts = [];
    for (let k = 0; k <= 5; k++) {
      const f = k / 5;
      const ty = neckY - f * 0.072 * S;
      const rOut = evalBottleR(ty) + 0.010 * S;
      const ang = Math.PI * 0.5 - sx * (0.14 + f * 0.24);
      tailPts.push([L.bottleX + Math.cos(ang) * rOut, L.surfaceY + ty, L.bottleZ + Math.sin(ang) * rOut]);
    }
    const tailGeo = makeTaperedTube(tailPts, [0.0048 * S, 0.0042 * S, 0.0036 * S], 10, 6, { profile: 'round' });
    animGroup.add(makeMesh(`sake_cord_tail_${sideTag}`, tailGeo, matCord));
    tailGeo.dispose();
  }
  knotLoopGeo.dispose();

  const tagY = L.surfaceY + L.bottleH * 0.50;
  const tagZ = L.bottleZ + L.rBelly + 0.016 * S;
  const tagW = 0.044 * S;
  const tagH = 0.068 * S;
  const tagD = 0.008 * S;

  makeStrutBetween(
    'sake_tag_string',
    [L.bottleX, L.surfaceY + neckY, L.bottleZ + rCordRing + 0.006 * S],
    [L.bottleX, tagY + tagH * 0.44, tagZ],
    0.0026 * S, matCord, { embed: 0.004 * S, parent: animGroup }
  );

  const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(tagW, tagH, tagD, 0.0025 * S, 1, 2.5));
  const tagMesh = markNamedPart(makeMesh('sake_neck_tag', tagGeo, matWood));
  tagMesh.position.set(L.bottleX, tagY, tagZ);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_sake_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6ECD8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8F2432';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.30, 26, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F6ECD8';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.30, 14, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2A231E';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SAKE', w * 0.5, h * 0.66, w - 36);
    ctx2d.fillStyle = '#8F2432';
    ctx2d.fillRect(w * 0.28, h * 0.80, w * 0.44, 10);
  }, { width: 160, height: 256, roughness: 0.62, metalness: 0.02 });

  mountSurfaceDecal('sake_tag_label', tagMesh, matTagDecal, [tagW * 0.86, tagH * 0.86], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // --- 3. Ochoko Cups & Bamboo Coasters ---
  const cupCoords = cupCount === 2
    ? [[1, L.cup1X, L.cup1Z, 0], [2, L.cup2X, L.cup2Z, (rand() - 0.5) * 0.4]]
    : [[1, L.cup1X, L.cup1Z, 0]];

  const coasterGeo = makeLatheProfile([
    [0, 0], [L.rCoaster * 0.94, 0], [L.rCoaster, L.coasterH * 0.5],
    [L.rCoaster * 0.96, L.coasterH], [0, L.coasterH]
  ], 18);
  const coasterRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCoaster * 0.88, L.coasterH - 0.002 * S],
    [L.rCoaster + 0.002 * S, L.coasterH - 0.001 * S],
    [L.rCoaster + 0.002 * S, L.coasterH + 0.002 * S],
    [L.rCoaster * 0.88, L.coasterH + 0.002 * S]
  ], 18));

  const cupFootGeo = makeLatheProfile([
    [0, 0], [L.rCupBase, 0], [L.rCupBase * 1.03, 0.011 * S], [0, 0.011 * S]
  ], 16);
  const cupBodyGeo = makeLatheProfile([
    [0, 0.009 * S], [L.rCupBase, 0.009 * S], [L.rCupTop * 0.82, L.cupH * 0.36],
    [L.rCupTop * 0.97, L.cupH * 0.74], [L.rCupTop, L.cupH],
    [L.rCupTop * 0.86, L.cupH], [L.rCupTop * 0.74, L.cupH * 0.52],
    [L.rCupBase * 0.72, 0.018 * S], [0, 0.016 * S]
  ], 20);
  const cupRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCupTop * 0.85, L.cupH - 0.004 * S],
    [L.rCupTop + 0.0025 * S, L.cupH - 0.003 * S],
    [L.rCupTop + 0.0025 * S, L.cupH + 0.003 * S],
    [L.rCupTop * 0.85, L.cupH + 0.003 * S]
  ], 20));
  const cupLiqY = L.cupH * 0.74;
  const cupLiqGeo = makeLatheProfile([
    [0, 0.018 * S], [L.rCupBase * 0.70, 0.018 * S],
    [L.rCupTop * 0.81, cupLiqY], [0, cupLiqY - 0.002 * S]
  ], 16);

  for (const [idx, cx, cz, yaw] of cupCoords) {
    const coaster = makeMesh(`sake_coaster_${idx}`, coasterGeo, matBamboo);
    coaster.position.set(cx, L.surfaceY, cz);
    animGroup.add(coaster);

    const cRing = makeMesh(`sake_coaster_ring_${idx}`, coasterRingGeo, matGold);
    cRing.position.set(cx, L.surfaceY, cz);
    animGroup.add(cRing);

    const cupBaseY = L.surfaceY + L.coasterH - 0.002 * S;
    const cFoot = makeMesh(`sake_ochoko_foot_${idx}`, cupFootGeo, matClay);
    cFoot.position.set(cx, cupBaseY, cz);
    animGroup.add(cFoot);

    const cBody = markNamedPart(makeMesh(`sake_ochoko_cup_${idx}`, cupBodyGeo, matCeramic));
    cBody.position.set(cx, cupBaseY, cz);
    cBody.rotation.y = yaw;
    animGroup.add(cBody);

    const cRim = makeMesh(`sake_ochoko_rim_${idx}`, cupRimGeo, matGold);
    cRim.position.set(cx, cupBaseY, cz);
    animGroup.add(cRim);

    const cLiq = makeMesh(`sake_ochoko_liquid_${idx}`, cupLiqGeo, matSake, false);
    cLiq.position.set(cx, cupBaseY, cz);
    animGroup.add(cLiq);

    if (idx === 1) {
      const petalGeo = makeRoundedBox(0.014 * S, 0.003 * S, 0.010 * S, 0.0014 * S, 1, 2.2);
      const petal = makeMesh('sake_sakura_petal_1', petalGeo, matPetal, false);
      petal.position.set(cx + 0.008 * S, cupBaseY + cupLiqY + 0.001 * S, cz + 0.005 * S);
      petal.rotation.set(0.06, 0.55, -0.05);
      animGroup.add(petal);
      petalGeo.dispose();
    }
  }

  coasterGeo.dispose();
  coasterRingGeo.dispose();
  cupFootGeo.dispose();
  cupBodyGeo.dispose();
  cupRimGeo.dispose();
  cupLiqGeo.dispose();

  addSocket('pickup_center', animGroup, [0, L.surfaceY + L.bottleH * 0.42, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_sake_set_main',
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