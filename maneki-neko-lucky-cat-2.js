// Asset: maneki_neko_lucky_cat | Pack: holiday | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Maneki-neko lucky cat with articulated beckoning paw, silk cushion/lacquer plinth, and golden koban coin.

export const meta = {
  id: 'maneki_neko_lucky_cat',
  name: 'Maneki-Neko Lucky Cat',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'festive_decor', 'customizable_colorway'],
  sceneTags: ['holiday', 'lucky_cat', 'maneki_neko', 'festive', 'fortune', 'prop', 'lunar_new_year', 'cute'],
  region: ['east_asia', 'southeast_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front cushion corner for mini incense burners, teacups, or lucky charm pickups',
    interior_socket: 'Center chest koban coin or bell anchor for fortune sparkle VFX',
    top_stack: 'Crown of the cat head for stacking mini festive hats or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_calico',
      options: ['classic_calico', 'imperial_gold', 'obsidian_jade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cushionStyle: {
      type: 'select',
      group: 'structure',
      default: 'silk_tassel',
      options: ['silk_tassel', 'lacquer_plinth', 'none']
    },
    hasKobanCoin: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    beckonAngle: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      min: 0.65,
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Calico Fortune Cat',
      values: { colorway: 'classic_calico', accentColor: '', cushionStyle: 'silk_tassel', hasKobanCoin: true, beckonAngle: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Pocket Lucky Cat',
      values: { colorway: 'classic_calico', accentColor: '', cushionStyle: 'none', hasKobanCoin: false, beckonAngle: 0.0, nightMode: false, scale: 0.70 }
    },
    grand_max: {
      label: 'Grand Imperial Gold Cat',
      values: { colorway: 'imperial_gold', accentColor: '', cushionStyle: 'silk_tassel', hasKobanCoin: true, beckonAngle: 0.85, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Lantern Glow Obsidian Cat',
      values: { colorway: 'obsidian_jade', accentColor: '#FF9E2C', cushionStyle: 'lacquer_plinth', hasKobanCoin: true, beckonAngle: 0.60, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Plinth Display Knot Cat',
      values: { colorway: 'imperial_gold', accentColor: '#FF3B6B', cushionStyle: 'lacquer_plinth', hasKobanCoin: false, beckonAngle: 0.15, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'festive_red_lantern',
    'lunar_gold_ingot_tray',
    'ceramic_tea_set',
    'lucky_bamboo_pot'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight, buildStylizedEye,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_calico', 'imperial_gold', 'obsidian_jade'], 'classic_calico');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cushionStyle = pick(options.cushionStyle, ['silk_tassel', 'lacquer_plinth', 'none'], 'silk_tassel');
  const hasKobanCoin = options.hasKobanCoin !== undefined ? Boolean(options.hasKobanCoin) : true;
  const beckonAngle = clamp(options.beckonAngle, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.65, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, cushionStyle, hasKobanCoin, beckonAngle, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_calico: {
      body: '#FFF6E8',
      patchA: '#E87A35',
      patchB: '#363942',
      collar: '#C93B4B',
      cushion: '#B8293A',
      plinth: '#4A2B1D',
      gold: '#E6B242',
      blush: '#FF8A80',
      eye: '#262124',
      glow: '#FF9E2C'
    },
    imperial_gold: {
      body: '#F2C14E',
      patchA: '#D48A28',
      patchB: '#C93B4B',
      collar: '#B82436',
      cushion: '#8E1D2C',
      plinth: '#3B2318',
      gold: '#FFD25A',
      blush: '#FF7B73',
      eye: '#2B1F1A',
      glow: '#FFAE38'
    },
    obsidian_jade: {
      body: '#2C313A',
      patchA: '#3B8C5A',
      patchB: '#D4A24C',
      collar: '#C93B4B',
      cushion: '#245940',
      plinth: '#23262E',
      gold: '#E5B44A',
      blush: '#FF7A85',
      eye: '#D4A24C',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_calico;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cushionW = 0.44 * S;
  const cushionH = cushionStyle === 'silk_tassel' ? 0.088 * S : (cushionStyle === 'lacquer_plinth' ? 0.072 * S : 0.0);
  const cushionD = 0.42 * S;
  const baseTopY = cushionH > 0 ? cushionH - 0.008 * S : 0.0;
  const bodyH = 0.30 * S;
  const rBody = 0.148 * S;
  const collarY = baseTopY + bodyH - 0.006 * S;
  const rHead = 0.138 * S;
  const headCenterY = collarY + rHead * 0.86;
  const rBell = 0.030 * S;
  const rEye = 0.023 * S;
  const shoulderX = rBody * 0.84;
  const shoulderY = baseTopY + bodyH * 0.72;
  const shoulderZ = 0.022 * S;
  const L = strictLayout({
    S, cushionW, cushionH, cushionD, baseTopY, bodyH, rBody,
    collarY, rHead, headCenterY, rBell, rEye, shoulderX, shoulderY, shoulderZ
  });

  const matBody = makeMat('mat_cat_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.38,
    metalness: 0.04,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18,
    aoMode: 'warm'
  });
  const matPatchA = makeMat('mat_cat_patch_a', 'secondary_trim', {
    color: pal.patchA,
    roughness: 0.42,
    metalness: 0.04,
    clearcoat: 0.35,
    clearcoatRoughness: 0.22
  });
  const matPatchB = makeMat('mat_cat_patch_b', 'secondary_trim', {
    color: pal.patchB,
    roughness: 0.44,
    metalness: 0.05
  });
  const matCollar = makeMat('mat_cat_collar', 'cloth_accent', {
    color: pal.collar,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matCushion = makeMat('mat_cat_cushion', 'cloth_accent', {
    color: pal.cushion,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matPlinth = makeMat('mat_cat_plinth', 'wood_natural', {
    color: pal.plinth,
    roughness: 0.68,
    metalness: 0.04,
    microTexture: true,
    microKind: 'wood'
  });
  const matGold = makeMat('mat_cat_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBlush = makeMat('mat_cat_blush', 'organic_skin', {
    color: pal.blush,
    roughness: 0.46,
    metalness: 0.02
  });
  const matInk = makeMat('mat_cat_ink', 'secondary_trim', {
    color: '#231F20',
    roughness: 0.28,
    metalness: 0.05
  });
  const matEmissive = makeMat('mat_cat_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_calico;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cat_body) matByName.mat_cat_body.color.set(p.body);
    if (matByName.mat_cat_patch_a) matByName.mat_cat_patch_a.color.set(p.patchA);
    if (matByName.mat_cat_patch_b) matByName.mat_cat_patch_b.color.set(p.patchB);
    if (matByName.mat_cat_collar) matByName.mat_cat_collar.color.set(p.collar);
    if (matByName.mat_cat_cushion) matByName.mat_cat_cushion.color.set(p.cushion);
    if (matByName.mat_cat_plinth) matByName.mat_cat_plinth.color.set(p.plinth);
    if (matByName.mat_cat_gold) matByName.mat_cat_gold.color.set(p.gold);
    if (matByName.mat_cat_blush) matByName.mat_cat_blush.color.set(p.blush);
    if (matByName.mat_cat_glow) {
      matByName.mat_cat_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cat_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_cat_glow, gHex, 1.45);
    }
  });

  // 1. Base Cushion or Lacquer Plinth
  if (cushionStyle === 'silk_tassel') {
    const cushionGeo = makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, 0.036 * S, {
      segments: 3,
      smoothness: Math.min(2.35, roleProfile.smoothness || 2.25)
    });
    const cushionMesh = markNamedPart(makeMesh('silk_cushion', cushionGeo, matCushion));
    cushionMesh.position.set(0, L.cushionH * 0.5, 0);
    animGroup.add(cushionMesh);
    cushionGeo.dispose();

    const pipeR = 0.0085 * S;
    const hw = L.cushionW * 0.485;
    const hd = L.cushionD * 0.485;
    const pipePts = [
      [-hw, L.cushionH * 0.52, hd],
      [0, L.cushionH * 0.52, hd + 0.006 * S],
      [hw, L.cushionH * 0.52, hd],
      [hw + 0.006 * S, L.cushionH * 0.52, 0],
      [hw, L.cushionH * 0.52, -hd],
      [0, L.cushionH * 0.52, -hd - 0.006 * S],
      [-hw, L.cushionH * 0.52, -hd],
      [-hw - 0.006 * S, L.cushionH * 0.52, 0]
    ];
    const pipeGeo = makeTaperedTube(pipePts, pipeR, 28, 8, { closed: true });
    animGroup.add(makeMesh('cushion_gold_piping', pipeGeo, matGold));
    pipeGeo.dispose();

    const tasselGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0.002 * S],
      [0.013 * S, 0.032 * S],
      [0.007 * S, 0.044 * S],
      [0, 0.048 * S]
    ], 12);
    const beadGeo = new THREE.SphereGeometry(0.011 * S, 8, 8);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const cx = sx * (L.cushionW * 0.47);
        const cz = sz * (L.cushionD * 0.47);
        const bead = makeMesh(`tassel_bead_${tag}`, beadGeo, matGold);
        bead.position.set(cx, L.cushionH * 0.52, cz);
        animGroup.add(bead);

        const tassel = makeMesh(`cushion_tassel_${tag}`, tasselGeo, matGold);
        tassel.position.set(cx + sx * 0.012 * S, 0.006 * S, cz + sz * 0.012 * S);
        tassel.rotation.set(sz * 0.22, 0, -sx * 0.22);
        animGroup.add(tassel);
      }
    }
    tasselGeo.dispose();
    beadGeo.dispose();
  } else if (cushionStyle === 'lacquer_plinth') {
    const footH = 0.022 * S;
    const deckH = L.cushionH - footH;
    const lowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cushionW, deckH * 0.55, L.cushionD, 0.012 * S, 2, 2.8));
    const lowerMesh = markNamedPart(makeMesh('lacquer_plinth_base', lowerGeo, matPlinth));
    lowerMesh.position.set(0, footH + deckH * 0.275, 0);
    animGroup.add(lowerMesh);
    lowerGeo.dispose();

    const upperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cushionW - 0.028 * S, deckH * 0.50, L.cushionD - 0.028 * S, 0.010 * S, 2, 2.8));
    const upperMesh = makeMesh('lacquer_plinth_top', upperGeo, matPlinth);
    upperMesh.position.set(0, footH + deckH * 0.75, 0);
    animGroup.add(upperMesh);
    upperGeo.dispose();

    const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cushionW - 0.012 * S, 0.009 * S, L.cushionD - 0.012 * S, 0.004 * S, 1, 2.8));
    const trimMesh = makeMesh('lacquer_gold_trim', trimGeo, matGold);
    trimMesh.position.set(0, footH + deckH * 0.53, 0);
    animGroup.add(trimMesh);
    trimGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, footH + 0.006 * S, 0.068 * S, 0.010 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matPlinth);
        foot.position.set(sx * (L.cushionW * 0.5 - 0.048 * S), footH * 0.5, sz * (L.cushionD * 0.5 - 0.048 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();
  }

  // 2. Plump Seated Cat Body & Hind Haunches
  const bodyGeo = makeLatheProfile([
    [0, 0],
    [L.rBody * 0.86, 0.004 * S],
    [L.rBody * 1.00, L.bodyH * 0.16],
    [L.rBody * 1.03, L.bodyH * 0.38],
    [L.rBody * 0.94, L.bodyH * 0.64],
    [L.rBody * 0.78, L.bodyH * 0.88],
    [L.rBody * 0.66, L.bodyH],
    [0, L.bodyH + 0.008 * S]
  ], 24, [1.04, 1.0, 0.96]);
  const bodyMesh = markNamedPart(makeMesh('cat_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.baseTopY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const haunchGeo = new THREE.SphereGeometry(0.088 * S, 16, 12);
  const footGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.092 * S, 0.020 * S, { segments: 2, smoothness: 2.2 });
  const padGeo = new THREE.SphereGeometry(0.015 * S, 8, 8);
  for (const [idx, sx] of [[-1, -1], [1, 1]]) {
    const tag = sx > 0 ? 'l' : 'r';
    const haunch = makeMesh(`cat_haunch_${tag}`, haunchGeo, idx > 0 ? matBody : matPatchA);
    haunch.scale.set(0.86, 0.95, 1.12);
    haunch.position.set(sx * L.rBody * 0.66, L.baseTopY + 0.086 * S, -0.016 * S);
    animGroup.add(haunch);

    const hindFoot = makeMesh(`cat_hind_paw_${tag}`, footGeo, matBody);
    hindFoot.position.set(sx * 0.082 * S, L.baseTopY + 0.024 * S, 0.118 * S);
    hindFoot.rotation.y = sx * 0.24;
    animGroup.add(hindFoot);

    const pad = makeMesh(`cat_hind_pad_${tag}`, padGeo, matBlush);
    pad.scale.set(1.0, 0.65, 0.55);
    pad.position.set(sx * 0.088 * S, L.baseTopY + 0.022 * S, 0.160 * S);
    animGroup.add(pad);
  }
  haunchGeo.dispose();
  footGeo.dispose();
  padGeo.dispose();

  // Back-3/4 Calico Patch & Curled Tail
  const backPatchGeo = new THREE.SphereGeometry(0.072 * S, 14, 10);
  const backPatch = makeMesh('cat_back_patch', backPatchGeo, matPatchB);
  backPatch.scale.set(1.15, 0.92, 0.45);
  backPatch.position.set(0.036 * S, L.baseTopY + L.bodyH * 0.48, -L.rBody * 0.80);
  animGroup.add(backPatch);
  backPatchGeo.dispose();

  const tailPts = [
    [0.015 * S, L.baseTopY + 0.052 * S, -L.rBody * 0.72],
    [-0.085 * S, L.baseTopY + 0.048 * S, -L.rBody * 1.04],
    [-0.148 * S, L.baseTopY + 0.078 * S, -L.rBody * 0.78],
    [-0.162 * S, L.baseTopY + 0.142 * S, -L.rBody * 0.42],
    [-0.138 * S, L.baseTopY + 0.184 * S, -L.rBody * 0.34]
  ];
  const tailGeo = makeTaperedTube(tailPts, [0.030 * S, 0.028 * S, 0.026 * S, 0.024 * S, 0.019 * S], 20, 10);
  const tailMesh = markNamedPart(makeMesh('cat_curled_tail', tailGeo, matPatchA));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  // 3. Festive Collar, Bib, Golden Bell & Rear Silk Bow
  const collarGeo = new THREE.TorusGeometry(L.rBody * 0.70, 0.022 * S, 12, 24);
  const collarMesh = markNamedPart(makeMesh('cat_collar', collarGeo, matCollar));
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, L.collarY, 0.004 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const bibPts = [
    [-0.076 * S, 0.028 * S],
    [0.076 * S, 0.028 * S],
    [0.064 * S, -0.044 * S],
    [0.032 * S, -0.068 * S],
    [0, -0.076 * S],
    [-0.032 * S, -0.068 * S],
    [-0.064 * S, -0.044 * S]
  ];
  const bibGeo = makeBeveledExtrude(bibPts, 0.014 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 });
  const bibMesh = markNamedPart(makeMesh('cat_collar_bib', bibGeo, matCollar));
  bibMesh.position.set(0, L.collarY - 0.042 * S, L.rBody * 0.78);
  bibMesh.rotation.x = -0.22;
  animGroup.add(bibMesh);
  bibGeo.dispose();

  const bibTrimGeo = makeBeveledExtrude(
    bibPts.map(([x, y]) => [x * 0.84, y * 0.84]),
    0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  );
  const bibTrim = makeMesh('cat_bib_gold_trim', bibTrimGeo, matGold);
  bibTrim.position.set(0, L.collarY - 0.044 * S, L.rBody * 0.83);
  bibTrim.rotation.x = -0.22;
  animGroup.add(bibTrim);
  bibTrimGeo.dispose();

  const bellY = L.collarY - 0.024 * S;
  const bellZ = L.rBody * 0.88;
  const bellGeo = new THREE.SphereGeometry(L.rBell, 16, 12);
  const bellMesh = markNamedPart(makeMesh('golden_bell', bellGeo, matGold));
  bellMesh.position.set(0, bellY, bellZ);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  const bellBandGeo = new THREE.TorusGeometry(L.rBell * 0.98, 0.005 * S, 8, 18);
  const bellBand = makeMesh('golden_bell_band', bellBandGeo, matGold);
  bellBand.rotation.x = Math.PI * 0.5;
  bellBand.position.set(0, bellY, bellZ);
  animGroup.add(bellBand);
  bellBandGeo.dispose();

  const bellGemGeo = new THREE.SphereGeometry(L.rBell * 0.34, 10, 8);
  const bellGem = makeMesh('golden_bell_core', bellGemGeo, matEmissive, false);
  bellGem.position.set(0, bellY - 0.006 * S, bellZ + L.rBell * 0.78);
  animGroup.add(bellGem);
  bellGemGeo.dispose();

  const bowKnotGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.024 * S, 0.009 * S, 2, 2.2);
  const bowKnot = makeMesh('collar_back_bow_knot', bowKnotGeo, matCollar);
  bowKnot.position.set(0, L.collarY - 0.004 * S, -L.rBody * 0.74);
  animGroup.add(bowKnot);
  bowKnotGeo.dispose();

  const bowLoopGeo = makeRoundedBox(0.056 * S, 0.034 * S, 0.020 * S, 0.011 * S, 2, 2.2);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const loop = makeMesh(`collar_back_bow_${tag}`, bowLoopGeo, matCollar);
    loop.position.set(sx * 0.040 * S, L.collarY - 0.002 * S, -L.rBody * 0.78);
    loop.rotation.set(0.12, -sx * 0.32, sx * 0.16);
    animGroup.add(loop);

    const ribbonPts = [
      [sx * 0.012 * S, L.collarY - 0.010 * S, -L.rBody * 0.76],
      [sx * 0.034 * S, L.collarY - 0.056 * S, -L.rBody * 0.88],
      [sx * 0.048 * S, L.collarY - 0.106 * S, -L.rBody * 0.94]
    ];
    const ribbonGeo = makeTaperedTube(ribbonPts, [0.012 * S, 0.015 * S, 0.017 * S], 10, 6, { profile: 'ribbon', aspect: 0.35 });
    animGroup.add(makeMesh(`collar_back_ribbon_${tag}`, ribbonGeo, matCollar));
    ribbonGeo.dispose();
  }
  bowLoopGeo.dispose();

  // 4. Chibi Cat Head, Ears, Face & Asymmetric Ear Blossom
  const headGeo = makeLatheProfile([
    [0, -L.rHead * 0.88],
    [L.rHead * 0.68, -L.rHead * 0.82],
    [L.rHead * 1.00, -L.rHead * 0.36],
    [L.rHead * 1.04, 0.0],
    [L.rHead * 0.94, L.rHead * 0.44],
    [L.rHead * 0.66, L.rHead * 0.80],
    [0, L.rHead * 0.94]
  ], 26, [1.14, 1.0, 0.96]);
  const headMesh = markNamedPart(makeMesh('cat_head', headGeo, matBody));
  headMesh.position.set(0, L.headCenterY, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  const earPts = [
    [-0.048 * S, 0.0],
    [0.048 * S, 0.0],
    [0.026 * S, 0.072 * S],
    [0.0, 0.098 * S],
    [-0.026 * S, 0.072 * S]
  ];
  const earGeo = makeBeveledExtrude(earPts, 0.036 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 });
  const innerEarGeo = makeBeveledExtrude(
    earPts.map(([x, y]) => [x * 0.62, y * 0.66 + 0.010 * S]),
    0.014 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  );
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ear = markNamedPart(makeMesh(`cat_ear_${tag}`, earGeo, sx > 0 ? matPatchA : matPatchB));
    ear.position.set(sx * L.rHead * 0.72, L.headCenterY + L.rHead * 0.62, -0.006 * S);
    ear.rotation.set(0.08, sx * 0.14, -sx * 0.32);
    animGroup.add(ear);

    const innerEar = makeMesh(`cat_ear_inner_${tag}`, innerEarGeo, matBlush);
    innerEar.position.set(sx * L.rHead * 0.72, L.headCenterY + L.rHead * 0.62, 0.010 * S);
    innerEar.rotation.set(0.08, sx * 0.14, -sx * 0.32);
    animGroup.add(innerEar);
  }
  earGeo.dispose();
  innerEarGeo.dispose();

  // Asymmetric Festive Blossom Charm on Left Ear (+X)
  const petalGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  const flowerCenterX = L.rHead * 0.56;
  const flowerCenterY = L.headCenterY + L.rHead * 0.74;
  const flowerCenterZ = 0.048 * S;
  for (let p = 0; p < 5; p++) {
    const ang = (p / 5) * Math.PI * 2;
    const petal = makeMesh(`ear_blossom_petal_${p + 1}`, petalGeo, matCollar);
    petal.scale.set(1.0, 1.0, 0.52);
    petal.position.set(
      flowerCenterX + Math.cos(ang) * 0.020 * S,
      flowerCenterY + Math.sin(ang) * 0.020 * S,
      flowerCenterZ
    );
    animGroup.add(petal);
  }
  petalGeo.dispose();
  const blossomCoreGeo = new THREE.SphereGeometry(0.011 * S, 8, 8);
  const blossomCore = makeMesh('ear_blossom_core', blossomCoreGeo, matEmissive, false);
  blossomCore.position.set(flowerCenterX, flowerCenterY, flowerCenterZ + 0.009 * S);
  animGroup.add(blossomCore);
  blossomCoreGeo.dispose();

  // Forehead Calico Spot & Stylized Eyes
  const browPatchGeo = new THREE.SphereGeometry(0.048 * S, 12, 10);
  const browPatch = makeMesh('cat_forehead_patch', browPatchGeo, matPatchA);
  browPatch.scale.set(1.20, 0.80, 0.42);
  browPatch.position.set(-0.028 * S, L.headCenterY + L.rHead * 0.56, L.rHead * 0.70);
  browPatch.rotation.set(-0.42, -0.18, 0.14);
  animGroup.add(browPatch);
  browPatchGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eyeRes = buildStylizedEye(`cat_eye_${tag}`, {
      radius: L.rEye,
      irisColor: pal.eye,
      scleraColor: '#FFFDF9',
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      showLash: true,
      showEyelid: false
    });
    eyeRes.group.position.set(sx * 0.056 * S, L.headCenterY + 0.012 * S, L.rHead * 0.87);
    eyeRes.group.rotation.y = sx * 0.24;
    animGroup.add(eyeRes.group);

    const browPts = [
      [sx * 0.036 * S, L.headCenterY + 0.052 * S, L.rHead * 0.86],
      [sx * 0.056 * S, L.headCenterY + 0.062 * S, L.rHead * 0.85],
      [sx * 0.076 * S, L.headCenterY + 0.050 * S, L.rHead * 0.80]
    ];
    const browGeo = makeTaperedTube(browPts, [0.0055 * S, 0.007 * S, 0.0045 * S], 10, 6);
    animGroup.add(makeMesh(`cat_brow_${tag}`, browGeo, matInk));
    browGeo.dispose();

    const blushGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    const blush = makeMesh(`cat_blush_${tag}`, blushGeo, matBlush);
    blush.scale.set(1.25, 0.72, 0.35);
    blush.position.set(sx * 0.088 * S, L.headCenterY - 0.022 * S, L.rHead * 0.82);
    blush.rotation.y = sx * 0.42;
    animGroup.add(blush);
    blushGeo.dispose();

    for (let wIdx = 0; wIdx < 3; wIdx++) {
      const wy = L.headCenterY - 0.014 * S - wIdx * 0.016 * S;
      const wPts = [
        [sx * 0.098 * S, wy, L.rHead * 0.74],
        [sx * 0.148 * S, wy + (1 - wIdx) * 0.008 * S, L.rHead * 0.68],
        [sx * 0.186 * S, wy + (1 - wIdx) * 0.014 * S, L.rHead * 0.60]
      ];
      const wGeo = makeTaperedTube(wPts, [0.004 * S, 0.0032 * S, 0.002 * S], 8, 6);
      animGroup.add(makeMesh(`cat_whisker_${tag}_${wIdx + 1}`, wGeo, matInk));
      wGeo.dispose();
    }
  }

  // Nose & Cat Omega Smile
  const noseGeo = makeRoundedBox(0.024 * S, 0.017 * S, 0.018 * S, 0.007 * S, 2, 2.2);
  const noseMesh = makeMesh('cat_nose', noseGeo, matBlush);
  noseMesh.position.set(0, L.headCenterY - 0.016 * S, L.rHead * 0.96);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  for (const sx of [-1, 1]) {
    const mouthPts = [
      [0, L.headCenterY - 0.028 * S, L.rHead * 0.95],
      [sx * 0.014 * S, L.headCenterY - 0.042 * S, L.rHead * 0.95],
      [sx * 0.030 * S, L.headCenterY - 0.034 * S, L.rHead * 0.92]
    ];
    const mouthGeo = makeTaperedTube(mouthPts, [0.0042 * S, 0.0046 * S, 0.0034 * S], 10, 6);
    animGroup.add(makeMesh(`cat_smile_${sx > 0 ? 'l' : 'r'}`, mouthGeo, matInk));
    mouthGeo.dispose();
  }

  // 5. Articulated Beckoning Left Paw (hinge_mechanism: lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.shoulderX, L.shoulderY, L.shoulderZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: beckonAngle,
    idleMotion: { swayAmpDeg: 22, swayHz: 1.15 }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_beckon_offset', {
    rot: [(beckonAngle - 0.5) * 0.68, 0, 0]
  });

  const shoulderCapGeo = new THREE.SphereGeometry(0.044 * S, 12, 10);
  const shoulderCap = makeMesh('beckon_shoulder_cap', shoulderCapGeo, matBody);
  shoulderCap.position.set(-0.010 * S, 0, 0);
  leverOffset.add(shoulderCap);
  shoulderCapGeo.dispose();

  const armLPts = [
    [-0.012 * S, 0, 0],
    [0.038 * S, 0.026 * S, 0.026 * S],
    [0.056 * S, 0.098 * S, 0.044 * S],
    [0.046 * S, 0.168 * S, 0.068 * S]
  ];
  const armLGeo = makeTaperedTube(armLPts, [0.042 * S, 0.040 * S, 0.038 * S, 0.042 * S], 18, 12);
  const armLMesh = markNamedPart(makeMesh('beckon_paw_arm', armLGeo, matBody));
  leverOffset.add(armLMesh);
  armLGeo.dispose();

  const pawTipGeo = new THREE.SphereGeometry(0.043 * S, 14, 12);
  const pawTip = makeMesh('beckon_paw_tip', pawTipGeo, matBody);
  pawTip.scale.set(1.04, 0.96, 0.92);
  pawTip.position.set(0.046 * S, 0.172 * S, 0.072 * S);
  leverOffset.add(pawTip);
  pawTipGeo.dispose();

  const palmPadGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  const palmPad = makeMesh('beckon_palm_pad', palmPadGeo, matBlush);
  palmPad.scale.set(1.1, 0.9, 0.45);
  palmPad.position.set(0.046 * S, 0.164 * S, 0.108 * S);
  leverOffset.add(palmPad);
  palmPadGeo.dispose();

  const beanGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const [bIdx, bx, by] of [[1, -0.018, 0.020], [2, 0.0, 0.026], [3, 0.018, 0.020]]) {
    const bean = makeMesh(`beckon_toe_bean_${bIdx}`, beanGeo, matBlush);
    bean.scale.set(1.0, 1.0, 0.55);
    bean.position.set(0.046 * S + bx * S, 0.168 * S + by * S, 0.106 * S);
    leverOffset.add(bean);
  }
  beanGeo.dispose();

  // 6. Right Paw (-X) & Golden Koban Coin (Structure Knob)
  const armRPts = [
    [-L.shoulderX + 0.010 * S, L.shoulderY, L.shoulderZ],
    [-L.shoulderX - 0.020 * S, L.shoulderY - 0.056 * S, 0.072 * S],
    [-0.076 * S, L.baseTopY + L.bodyH * 0.40, L.rBody * 0.94]
  ];
  const armRGeo = makeTaperedTube(armRPts, [0.040 * S, 0.036 * S, 0.038 * S], 14, 10);
  const armRMesh = markNamedPart(makeMesh('cat_right_paw', armRGeo, matBody));
  animGroup.add(armRMesh);
  armRGeo.dispose();

  if (hasKobanCoin) {
    const kobanPts = [];
    const kSegs = 20;
    for (let i = 0; i < kSegs; i++) {
      const a = (i / kSegs) * Math.PI * 2;
      kobanPts.push([Math.cos(a) * 0.058 * S, Math.sin(a) * 0.094 * S]);
    }
    const kobanGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(kobanPts, 0.018 * S, 0.006 * S, {
      axis: 'z',
      bevelSegments: 2
    }));
    const kobanMesh = markNamedPart(makeMesh('golden_koban_coin', kobanGeo, matGold));
    kobanMesh.position.set(-0.012 * S, L.baseTopY + L.bodyH * 0.40, L.rBody * 0.98);
    kobanMesh.rotation.set(-0.10, -0.06, 0.08);
    animGroup.add(kobanMesh);
    kobanGeo.dispose();

    const matKobanDecal = makeCanvasDecal('mat_koban_calligraphy', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E6B242';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#8F5B14';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.40, h * 0.43, 0, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#5C3408';
      ctx2d.font = 'bold 62px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('千', w * 0.5, h * 0.25, w * 0.62);
      ctx2d.fillText('万', w * 0.5, h * 0.50, w * 0.62);
      ctx2d.fillText('両', w * 0.5, h * 0.75, w * 0.62);
    }, { width: 256, height: 384, roughness: 0.24, metalness: 0.45 });

    mountSurfaceDecal('koban_front_decal', kobanMesh, matKobanDecal, [0.086 * S, 0.145 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    if (cushionStyle !== 'none') {
      const miniCoinGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.008 * S, 14);
      for (const [cIdx, cx, cy, cz] of [
        [1, 0.145, 0.004, 0.135],
        [2, 0.165, 0.004, 0.095],
        [3, 0.152, 0.012, 0.118]
      ]) {
        const coin = makeMesh(`cushion_gold_coin_${cIdx}`, miniCoinGeo, matGold);
        coin.position.set(cx * S, L.baseTopY + cy * S + 0.008 * S, cz * S);
        animGroup.add(coin);
      }
      miniCoinGeo.dispose();
    }
  } else {
    const knotGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 16);
    const knot = markNamedPart(makeMesh('lucky_chest_knot', knotGeo, matCollar));
    knot.position.set(-0.042 * S, L.baseTopY + L.bodyH * 0.36, L.rBody * 0.98);
    animGroup.add(knot);
    knotGeo.dispose();

    const knotGemGeo = new THREE.SphereGeometry(0.012 * S, 8, 8);
    const knotGem = makeMesh('lucky_knot_bead', knotGemGeo, matEmissive, false);
    knotGem.position.set(-0.042 * S, L.baseTopY + L.bodyH * 0.36, L.rBody * 1.00);
    animGroup.add(knotGem);
    knotGemGeo.dispose();
  }

  // 7. Sockets & Colliders
  addSocket('slot_1', animGroup, [-0.14 * S, L.baseTopY + 0.008 * S, 0.14 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.baseTopY + L.bodyH * 0.56, L.rBody * 1.02], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.headCenterY + L.rHead * 0.94, 0], [0, 0, 0], {
    accepts: ['hat', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_lucky_cat_body',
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