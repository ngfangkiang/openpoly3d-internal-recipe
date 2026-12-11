// Asset: matcha_tea_whisk_set | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | RigClass: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'matcha_tea_whisk_set',
  name: 'Matcha Tea Whisk Set',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_food', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['matcha', 'tea', 'whisk', 'japanese', 'food', 'ceremony', 'culinary', 'vinyl_chibi'],
  region: ['japan'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for picking up or placing the matcha tea whisk set'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kyoto_hinoki',
      options: ['kyoto_hinoki', 'kuro_raku', 'sakura_celadon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.50,
      min: 0.44,
      max: 0.58,
      step: 0.02
    },
    teaFillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.40,
      max: 0.85,
      step: 0.05
    },
    hasFullCeremonySet: {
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
      label: 'Kyoto Hinoki Ceremony Set',
      values: {
        colorway: 'kyoto_hinoki',
        accentColor: '',
        trayWidth: 0.50,
        teaFillRatio: 0.72,
        hasFullCeremonySet: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Kuro Raku Whisk Kit',
      values: {
        colorway: 'kuro_raku',
        accentColor: '',
        trayWidth: 0.44,
        teaFillRatio: 0.45,
        hasFullCeremonySet: false,
        nightMode: false,
        scale: 0.82
      }
    },
    grand_max: {
      label: 'Grand Celadon Tea Platter',
      values: {
        colorway: 'sakura_celadon',
        accentColor: '',
        trayWidth: 0.58,
        teaFillRatio: 0.85,
        hasFullCeremonySet: true,
        nightMode: false,
        scale: 1.22
      }
    },
    night_or_state: {
      label: 'Evening Candlelit Tea Set',
      values: {
        colorway: 'kuro_raku',
        accentColor: '#FF9E2C',
        trayWidth: 0.52,
        teaFillRatio: 0.75,
        hasFullCeremonySet: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Minimalist Celadon Whisk Set',
      values: {
        colorway: 'sakura_celadon',
        accentColor: '#FF8A80',
        trayWidth: 0.48,
        teaFillRatio: 0.60,
        hasFullCeremonySet: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'cast_iron_tetsubin_teapot',
    'sakura_wagashi_sweet_box',
    'bamboo_tea_caddy_jar',
    'ceramic_yunomi_teacup_pair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kyoto_hinoki', 'kuro_raku', 'sakura_celadon'], 'kyoto_hinoki');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.44, 0.58, 0.50);
  const teaFillRatio = clamp(options.teaFillRatio, 0.40, 0.85, 0.72);
  const hasFullCeremonySet = options.hasFullCeremonySet !== undefined ? Boolean(options.hasFullCeremonySet) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, teaFillRatio, hasFullCeremonySet, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'loot_pickup',
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    kyoto_hinoki: {
      trayWood: '#B88454',
      cloth: '#E8DEC8',
      ceramic: '#3E4A45',
      glazeRim: '#D4A24C',
      bamboo: '#D8B979',
      matcha: '#5A9E3C',
      foam: '#9CD16A',
      lacquer: '#7A2426',
      wagashi: '#F4A6B4',
      flame: '#FF9E2C'
    },
    kuro_raku: {
      trayWood: '#6E4726',
      cloth: '#C9BFA8',
      ceramic: '#2D3035',
      glazeRim: '#E2B454',
      bamboo: '#CFA968',
      matcha: '#4E9434',
      foam: '#8EC75E',
      lacquer: '#24272D',
      wagashi: '#FFF1DC',
      flame: '#FFB03B'
    },
    sakura_celadon: {
      trayWood: '#A8764C',
      cloth: '#F2E7DC',
      ceramic: '#8FB5A3',
      glazeRim: '#D8AD5C',
      bamboo: '#DFC384',
      matcha: '#62A843',
      foam: '#A6DA74',
      lacquer: '#8F3A4A',
      wagashi: '#F79EB0',
      flame: '#FF9642'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.kyoto_hinoki;
  const flameHex = resolveHex(accentColor, pal.flame);

  const trayW = trayWidth * S;
  const trayD = 0.34 * S;
  const trayH = 0.032 * S;
  const trayBorder = 0.018 * S;
  const trayRecessDepth = 0.016 * S;
  const footH = 0.012 * S;
  const trayFloorY = footH + trayH - trayRecessDepth;
  const matThick = 0.004 * S;
  const matTopY = trayFloorY + matThick;
  const innerW = trayW - trayBorder * 2;
  const innerD = trayD - trayBorder * 2;

  const rBowl = 0.082 * S;
  const bowlH = 0.090 * S;
  const bowlX = -innerW * 0.24;
  const bowlZ = 0.004 * S;

  const rWhisk = 0.040 * S;
  const whiskStandH = 0.022 * S;
  const whiskH = 0.108 * S;
  const whiskX = innerW * 0.16;
  const whiskZ = -0.042 * S;

  const rCaddy = 0.036 * S;
  const caddyH = 0.072 * S;
  const caddyX = innerW * 0.36;
  const caddyZ = 0.044 * S;

  const rCandle = 0.024 * S;
  const candleH = 0.034 * S;
  const candleX = innerW * 0.38;
  const candleZ = -0.092 * S;
  const candleFlameY = matTopY + candleH + 0.012 * S;

  const rWagashi = 0.025 * S;
  const wagashiX = innerW * 0.04;
  const wagashiZ = 0.054 * S;

  const scoopX = 0.02 * S;
  const scoopZ = 0.116 * S;
  const scoopLen = 0.175 * S;

  const L = strictLayout({
    S, trayW, trayD, trayH, trayBorder, trayRecessDepth, footH, trayFloorY,
    matThick, matTopY, innerW, innerD,
    rBowl, bowlH, bowlX, bowlZ,
    rWhisk, whiskStandH, whiskH, whiskX, whiskZ,
    rCaddy, caddyH, caddyX, caddyZ,
    rCandle, candleH, candleX, candleZ, candleFlameY,
    rWagashi, wagashiX, wagashiZ,
    scoopX, scoopZ, scoopLen
  });

  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.trayWood, roughness: 0.74, metalness: 0.02, aoMode: 'warm'
  });
  const matCloth = makeMat('mat_tray_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCeramic = makeMat('mat_ceramic_glaze', 'primary_surface', {
    color: pal.ceramic, roughness: 0.28, metalness: 0.06, surfaceFinish: 'glossy', aoMode: 'warm'
  });
  const matGold = makeMat('mat_kintsugi_gold', 'metal_hardware', {
    color: pal.glazeRim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBamboo = makeMat('mat_bamboo_whisk', 'wood_natural', {
    color: pal.bamboo, roughness: 0.62, metalness: 0.02, aoMode: 'warm'
  });
  const matThread = makeMat('mat_whisk_thread', 'secondary_trim', {
    color: '#2B2B30', roughness: 0.82, metalness: 0.0
  });
  const matMatcha = makeMat('mat_matcha_liquid', 'organic_skin', {
    color: pal.matcha, roughness: 0.14, metalness: 0.04, surfaceFinish: 'glossy'
  });
  const matFoam = makeMat('mat_matcha_foam', 'organic_skin', {
    color: pal.foam, roughness: 0.46, metalness: 0.0, aoMode: 'warm'
  });
  const matLacquer = makeMat('mat_natsume_lacquer', 'secondary_trim', {
    color: pal.lacquer, roughness: 0.18, metalness: 0.08, surfaceFinish: 'glossy'
  });
  const matWagashi = makeMat('mat_wagashi_sweet', 'organic_skin', {
    color: pal.wagashi, roughness: 0.52, metalness: 0.0, aoMode: 'warm'
  });
  const matWax = makeMat('mat_candle_wax', 'organic_skin', {
    color: '#FFF6E5', roughness: 0.44, metalness: 0.0
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.50 : 0.26,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.26,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kyoto_hinoki;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.trayWood);
    if (matByName.mat_tray_cloth) matByName.mat_tray_cloth.color.set(p.cloth);
    if (matByName.mat_ceramic_glaze) matByName.mat_ceramic_glaze.color.set(p.ceramic);
    if (matByName.mat_kintsugi_gold) matByName.mat_kintsugi_gold.color.set(p.glazeRim);
    if (matByName.mat_bamboo_whisk) matByName.mat_bamboo_whisk.color.set(p.bamboo);
    if (matByName.mat_matcha_liquid) matByName.mat_matcha_liquid.color.set(p.matcha);
    if (matByName.mat_matcha_foam) matByName.mat_matcha_foam.color.set(p.foam);
    if (matByName.mat_natsume_lacquer) matByName.mat_natsume_lacquer.color.set(p.lacquer);
    if (matByName.mat_wagashi_sweet) matByName.mat_wagashi_sweet.color.set(p.wagashi);
    if (matByName.mat_candle_flame) {
      matByName.mat_candle_flame.color.set(fHex);
      setDayEmissive(matByName.mat_candle_flame, fHex, 0.26);
      setNightEmissive(matByName.mat_candle_flame, fHex, 1.50);
    }
  });

  // 1. Recessed Wooden Tea Tray + Feet + Brass Inlays + Linen Mat
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecessDepth, 0.006 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('tea_tray_base', trayGeo, matWood));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footGeo = makeRoundedBox(0.052 * S, L.footH + 0.004 * S, 0.042 * S, 0.005 * S, 1, 2.4);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.006 * S, 0.032 * S, 0.003 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tray_foot_${tag}`, footGeo, matWood);
      foot.position.set(sx * (L.trayW * 0.5 - 0.042 * S), L.footH * 0.5 + 0.002 * S, sz * (L.trayD * 0.5 - 0.036 * S));
      animGroup.add(foot);

      const corner = makeMesh(`tray_corner_${tag}`, cornerGeo, matGold);
      corner.position.set(sx * (L.trayW * 0.5 - 0.012 * S), L.footH + L.trayH + 0.002 * S, sz * (L.trayD * 0.5 - 0.012 * S));
      animGroup.add(corner);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();

  const clothGeo = makeRoundedBox(L.innerW - 0.010 * S, L.matThick, L.innerD - 0.010 * S, 0.002 * S, 1, 2.2);
  const clothMesh = markNamedPart(makeMesh('tray_cloth_mat', clothGeo, matCloth));
  clothMesh.position.set(0, L.trayFloorY + L.matThick * 0.5, 0);
  animGroup.add(clothMesh);
  clothGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_tray_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2D694';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MATCHA', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('tray_front_plaque', trayMesh, matBrandDecal, [0.095 * S, 0.020 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 2. Chawan Matcha Ceramic Bowl + Gold Rim + Matcha Tea & Foam
  const chawanGeo = makeLatheProfile([
    [0, 0],
    [L.rBowl * 0.52, 0],
    [L.rBowl * 0.56, 0.014 * S],
    [L.rBowl * 0.86, L.bowlH * 0.30],
    [L.rBowl * 1.00, L.bowlH * 0.68],
    [L.rBowl * 0.96, L.bowlH * 0.96],
    [L.rBowl * 0.90, L.bowlH],
    [L.rBowl * 0.84, L.bowlH * 0.96],
    [L.rBowl * 0.82, L.bowlH * 0.55],
    [L.rBowl * 0.54, 0.024 * S],
    [0, 0.022 * S]
  ], 20);
  const chawanMesh = markNamedPart(makeMesh('chawan_matcha_bowl', chawanGeo, matCeramic));
  chawanMesh.position.set(L.bowlX, L.matTopY - 0.002 * S, L.bowlZ);
  animGroup.add(chawanMesh);
  chawanGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBowl * 0.84, L.bowlH - 0.004 * S],
    [L.rBowl * 0.97, L.bowlH - 0.004 * S],
    [L.rBowl * 0.98, L.bowlH + 0.003 * S],
    [L.rBowl * 0.85, L.bowlH + 0.003 * S]
  ], 20));
  const rimBand = makeMesh('chawan_gold_rim', rimBandGeo, matGold);
  rimBand.position.set(L.bowlX, L.matTopY - 0.002 * S, L.bowlZ);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const teaY = 0.026 * S + (L.bowlH - 0.036 * S) * teaFillRatio;
  const rTea = L.rBowl * (0.64 + 0.18 * teaFillRatio);
  const teaGeo = makeLatheProfile([
    [0, 0.024 * S],
    [rTea * 0.96, teaY - 0.004 * S],
    [rTea, teaY],
    [0, teaY + 0.002 * S]
  ], 18);
  const teaMesh = markNamedPart(makeMesh('matcha_tea_liquid', teaGeo, matMatcha));
  teaMesh.position.set(L.bowlX, L.matTopY - 0.002 * S, L.bowlZ);
  animGroup.add(teaMesh);
  teaGeo.dispose();

  const foamGeo = makeSmoothBlob(rTea * 0.72, {
    wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.4, scaleX: 1.0, scaleY: 0.20, scaleZ: 0.96, seed: 19
  });
  const foamMesh = markNamedPart(makeMesh('matcha_foam_crown', foamGeo, matFoam));
  foamMesh.position.set(L.bowlX + 0.003 * S, L.matTopY + teaY + 0.002 * S, L.bowlZ - 0.002 * S);
  animGroup.add(foamMesh);
  foamGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const [bi, bx, bz, bs] of [
    [1, -0.024, 0.018, 1.0],
    [2, 0.026, -0.014, 0.85],
    [3, 0.012, 0.028, 0.75],
    [4, -0.018, -0.024, 0.90]
  ]) {
    const bub = makeMesh(`matcha_foam_bubble_${bi}`, bubbleGeo, matFoam);
    bub.position.set(L.bowlX + bx * S, L.matTopY + teaY + 0.004 * S, L.bowlZ + bz * S);
    bub.scale.set(bs, bs * 0.55, bs);
    animGroup.add(bub);
  }
  bubbleGeo.dispose();

  // 3. Kusenaoshi Ceramic Whisk Stand + Chasen Bamboo Whisk (Handle + Thread + 12 Curved Tines)
  const standGeo = makeLatheProfile([
    [0, 0],
    [L.rWhisk * 0.78, 0],
    [L.rWhisk * 0.82, 0.008 * S],
    [L.rWhisk * 0.58, L.whiskStandH],
    [L.rWhisk * 0.46, L.whiskStandH],
    [L.rWhisk * 0.42, 0.008 * S],
    [0, 0.008 * S]
  ], 16);
  const standMesh = markNamedPart(makeMesh('kusenaoshi_whisk_stand', standGeo, matCeramic));
  standMesh.position.set(L.whiskX, L.matTopY - 0.002 * S, L.whiskZ);
  animGroup.add(standMesh);
  standGeo.dispose();

  const whiskBaseY = L.matTopY + 0.006 * S;
  const rHandle = L.rWhisk * 0.36;
  const handleH = L.whiskH * 0.38;
  const handleGeo = makeLatheProfile([
    [0, 0],
    [rHandle * 0.92, 0],
    [rHandle, handleH * 0.42],
    [rHandle * 1.14, handleH * 0.48],
    [rHandle * 1.14, handleH * 0.54],
    [rHandle * 0.98, handleH * 0.60],
    [rHandle * 1.06, handleH],
    [0, handleH]
  ], 14);
  const handleMesh = markNamedPart(makeMesh('chasen_bamboo_handle', handleGeo, matBamboo));
  handleMesh.position.set(L.whiskX, whiskBaseY, L.whiskZ);
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const threadGeo = makeLatheProfile([
    [rHandle * 1.02, handleH - 0.004 * S],
    [rHandle * 1.24, handleH + 0.001 * S],
    [rHandle * 1.28, handleH + 0.008 * S],
    [rHandle * 1.08, handleH + 0.010 * S]
  ], 14);
  const threadMesh = makeMesh('chasen_silk_thread', threadGeo, matThread);
  threadMesh.position.set(L.whiskX, whiskBaseY, L.whiskZ);
  animGroup.add(threadMesh);
  threadGeo.dispose();

  const innerCoreGeo = makeLatheProfile([
    [0, handleH],
    [rHandle * 0.85, handleH + 0.008 * S],
    [L.rWhisk * 0.48, handleH + (L.whiskH - handleH) * 0.52],
    [L.rWhisk * 0.22, L.whiskH - 0.008 * S],
    [0, L.whiskH - 0.006 * S]
  ], 12);
  const innerCore = makeMesh('chasen_inner_tine_core', innerCoreGeo, matBamboo);
  innerCore.position.set(L.whiskX, whiskBaseY, L.whiskZ);
  animGroup.add(innerCore);
  innerCoreGeo.dispose();

  const tineCount = 12;
  const tineSpanH = L.whiskH - handleH;
  for (let i = 0; i < tineCount; i++) {
    const ang = (i / tineCount) * Math.PI * 2;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const pts = [
      [c * rHandle * 0.96, handleH - 0.003 * S, s * rHandle * 0.96],
      [c * L.rWhisk * 0.82, handleH + tineSpanH * 0.30, s * L.rWhisk * 0.82],
      [c * L.rWhisk * 1.00, handleH + tineSpanH * 0.68, s * L.rWhisk * 1.00],
      [c * L.rWhisk * 0.84, handleH + tineSpanH * 0.96, s * L.rWhisk * 0.84],
      [c * L.rWhisk * 0.56, L.whiskH, s * L.rWhisk * 0.56]
    ];
    const tineGeo = makeTaperedTube(pts, [0.0032 * S, 0.0026 * S, 0.0022 * S, 0.0018 * S, 0.0014 * S], 8, 5, {
      profile: 'strap',
      aspect: 1.5
    });
    const tine = makeMesh(`chasen_tine_${i + 1}`, tineGeo, matBamboo);
    tine.position.set(L.whiskX, whiskBaseY, L.whiskZ);
    animGroup.add(tine);
    tineGeo.dispose();
  }

  // 4. Chashaku Bamboo Tea Scoop + Ceramic Rest
  const restGeo = makeRoundedBox(0.022 * S, 0.012 * S, 0.032 * S, 0.004 * S, 1, 2.3);
  const restMesh = markNamedPart(makeMesh('chashaku_ceramic_rest', restGeo, matCeramic));
  restMesh.position.set(L.scoopX + 0.022 * S, L.matTopY + 0.005 * S, L.scoopZ);
  animGroup.add(restMesh);
  restGeo.dispose();

  const scoopHalf = L.scoopLen * 0.5;
  const scoopPts = [
    [-scoopHalf, 0.002 * S, 0],
    [-scoopHalf * 0.35, 0.008 * S, 0],
    [scoopHalf * 0.25, 0.013 * S, 0],
    [scoopHalf * 0.78, 0.015 * S, 0],
    [scoopHalf * 0.94, 0.010 * S, 0],
    [scoopHalf, 0.003 * S, 0]
  ];
  const scoopGeo = makeTaperedTube(scoopPts, [0.0038 * S, 0.0042 * S, 0.0046 * S, 0.0048 * S, 0.0058 * S, 0.0052 * S], 12, 6, {
    profile: 'strap',
    aspect: 0.42,
    normalHint: [0, 1, 0]
  });
  const scoopMesh = markNamedPart(makeMesh('chashaku_bamboo_scoop', scoopGeo, matBamboo));
  scoopMesh.position.set(L.scoopX, L.matTopY + 0.002 * S, L.scoopZ);
  scoopMesh.rotation.y = (rand() - 0.5) * 0.04;
  animGroup.add(scoopMesh);
  scoopGeo.dispose();

  const scoopNodeGeo = makeRoundedBox(0.008 * S, 0.005 * S, 0.011 * S, 0.002 * S, 1, 2.2);
  const scoopNode = makeMesh('chashaku_bamboo_node', scoopNodeGeo, matWood);
  scoopNode.position.set(L.scoopX - 0.006 * S, L.matTopY + 0.013 * S, L.scoopZ);
  animGroup.add(scoopNode);
  scoopNodeGeo.dispose();

  // 5. Miniature Tea-Candle Warmer Cup + Emissive Flame Core (core_pivot)
  const candleCupGeo = makeLatheProfile([
    [0, 0],
    [L.rCandle * 0.78, 0],
    [L.rCandle, L.candleH * 0.52],
    [L.rCandle * 0.94, L.candleH],
    [L.rCandle * 0.76, L.candleH],
    [L.rCandle * 0.72, L.candleH * 0.42],
    [0, L.candleH * 0.40]
  ], 14);
  const candleCup = markNamedPart(makeMesh('tea_candle_cup', candleCupGeo, matCeramic));
  candleCup.position.set(L.candleX, L.matTopY - 0.002 * S, L.candleZ);
  animGroup.add(candleCup);
  candleCupGeo.dispose();

  const waxGeo = makeLatheProfile([
    [0, L.candleH * 0.40],
    [L.rCandle * 0.72, L.candleH * 0.40],
    [L.rCandle * 0.74, L.candleH * 0.88],
    [0, L.candleH * 0.88]
  ], 12);
  const waxMesh = makeMesh('tea_candle_wax', waxGeo, matWax);
  waxMesh.position.set(L.candleX, L.matTopY - 0.002 * S, L.candleZ);
  animGroup.add(waxMesh);
  waxGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.candleX, L.candleFlameY, L.candleZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.003 * S, bobHz: 1.2 }
  }));
  const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
  const flameMesh = markNamedPart(makeMesh('tea_candle_flame', flameGeo, matFlame, false));
  flameMesh.scale.set(0.78, 1.45, 0.78);
  corePivot.add(flameMesh);
  flameGeo.dispose();

  // 6. Optional Full Ceremony Set: Natsume Lacquered Tea Caddy + Wagashi Sakura Sweet Dish
  if (hasFullCeremonySet) {
    const caddyBodyGeo = makeLatheProfile([
      [0, 0],
      [L.rCaddy * 0.66, 0],
      [L.rCaddy * 0.96, L.caddyH * 0.42],
      [L.rCaddy * 1.00, L.caddyH * 0.72],
      [L.rCaddy * 0.88, L.caddyH * 0.78],
      [0, L.caddyH * 0.78]
    ], 16);
    const caddyBody = markNamedPart(makeMesh('natsume_tea_caddy', caddyBodyGeo, matLacquer));
    caddyBody.position.set(L.caddyX, L.matTopY - 0.002 * S, L.caddyZ);
    animGroup.add(caddyBody);
    caddyBodyGeo.dispose();

    const caddyLidGeo = makeLatheProfile([
      [0, L.caddyH * 0.74],
      [L.rCaddy * 1.02, L.caddyH * 0.74],
      [L.rCaddy * 1.02, L.caddyH * 0.92],
      [L.rCaddy * 0.84, L.caddyH],
      [0, L.caddyH]
    ], 16);
    const caddyLid = markNamedPart(makeMesh('natsume_caddy_lid', caddyLidGeo, matLacquer));
    caddyLid.position.set(L.caddyX, L.matTopY - 0.002 * S, L.caddyZ);
    animGroup.add(caddyLid);
    caddyLidGeo.dispose();

    const caddyBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rCaddy * 0.98, L.caddyH * 0.71],
      [L.rCaddy * 1.05, L.caddyH * 0.72],
      [L.rCaddy * 1.05, L.caddyH * 0.76],
      [L.rCaddy * 0.98, L.caddyH * 0.77]
    ], 16));
    const caddyBand = makeMesh('natsume_gold_band', caddyBandGeo, matGold);
    caddyBand.position.set(L.caddyX, L.matTopY - 0.002 * S, L.caddyZ);
    animGroup.add(caddyBand);
    caddyBandGeo.dispose();

    const matCaddyCrest = makeCanvasDecal('mat_natsume_crest', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F2CA66';
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2 - Math.PI * 0.5;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5 + Math.cos(a) * w * 0.18, h * 0.5 + Math.sin(a) * h * 0.18, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }, { size: 128, clipCircle: true, roughness: 0.26, metalness: 0.45 });
    const crestDiam = L.rCaddy * 1.48;
    mountSurfaceDecal('natsume_lid_crest', caddyLid, matCaddyCrest, [crestDiam, crestDiam], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0025 * S,
      parent: animGroup
    });

    const dishGeo = makeLatheProfile([
      [0, 0],
      [L.rWagashi * 0.72, 0],
      [L.rWagashi * 1.05, 0.008 * S],
      [L.rWagashi * 0.94, 0.010 * S],
      [0, 0.005 * S]
    ], 14);
    const dishMesh = markNamedPart(makeMesh('wagashi_ceramic_dish', dishGeo, matCeramic));
    dishMesh.position.set(L.wagashiX, L.matTopY - 0.002 * S, L.wagashiZ);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const sweetGeo = makeSmoothBlob(L.rWagashi * 0.68, {
      wSeg: 12, hSeg: 8, amp: 0.06, freq: 2.8, scaleX: 1.04, scaleY: 0.68, scaleZ: 1.0, seed: 31
    });
    const sweetMesh = markNamedPart(makeMesh('sakura_wagashi_sweet', sweetGeo, matWagashi));
    sweetMesh.position.set(L.wagashiX, L.matTopY + 0.014 * S, L.wagashiZ);
    sweetMesh.rotation.y = (rand() - 0.5) * 0.25;
    animGroup.add(sweetMesh);
    sweetGeo.dispose();

    const petalGeo = makeRoundedBox(0.010 * S, 0.003 * S, 0.014 * S, 0.0015 * S, 1, 2.2);
    const petalMesh = makeMesh('wagashi_leaf_garnish', petalGeo, matMatcha);
    petalMesh.position.set(L.wagashiX + 0.003 * S, L.matTopY + 0.025 * S, L.wagashiZ);
    petalMesh.rotation.set(0.12, 0.45, -0.08);
    animGroup.add(petalMesh);
    petalGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.footH + L.trayH + 0.045 * S, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_matcha_set_main',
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