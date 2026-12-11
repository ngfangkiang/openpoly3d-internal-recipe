// Asset: ceremonial_tea_set | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Ceremonial Tea Set: recessed wooden tray, glazed teapot on candle warmer, saucers, cups, canister & wagashi dish.
export const meta = {
  id: 'ceremonial_tea_set',
  name: 'Ceremonial Tea Set',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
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
  affordances: ['collectible_pickup', 'culinary_tableware', 'customizable_colorway'],
  sceneTags: ['tea', 'teapot', 'teacup', 'tray', 'food', 'culinary', 'ceramic', 'porcelain', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab and placement anchor for the complete tea set tray',
    cup_slot: 'Secondary serving slot on the tray surface for small cups or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celadon_jade',
      options: ['celadon_jade', 'blue_porcelain', 'royal_rose']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.46,
      max: 0.66,
      step: 0.04
    },
    cupCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasPastryAndCanister: {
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
      label: 'Celadon Tea Service',
      values: { colorway: 'celadon_jade', accentColor: '', trayWidth: 0.56, cupCount: 2, hasPastryAndCanister: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Solo Porcelain Tray',
      values: { colorway: 'blue_porcelain', accentColor: '', trayWidth: 0.46, cupCount: 1, hasPastryAndCanister: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Royal Banquet Set',
      values: { colorway: 'royal_rose', accentColor: '', trayWidth: 0.66, cupCount: 3, hasPastryAndCanister: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Candlelit Evening Tea',
      values: { colorway: 'celadon_jade', accentColor: '#FF9E2C', trayWidth: 0.58, cupCount: 2, hasPastryAndCanister: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Three-Cup Tasting Tray',
      values: { colorway: 'blue_porcelain', accentColor: '#D4A24C', trayWidth: 0.60, cupCount: 3, hasPastryAndCanister: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'artisan_ceramic_mug',
    'matcha_pastry_plate',
    'wooden_cafe_table',
    'bamboo_tea_whisk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celadon_jade', 'blue_porcelain', 'royal_rose'], 'celadon_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.46, 0.66, 0.56);
  const cupCount = clampInt(options.cupCount, 1, 3, 2);
  const hasPastryAndCanister = options.hasPastryAndCanister !== undefined ? Boolean(options.hasPastryAndCanister) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, cupCount, hasPastryAndCanister, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    celadon_jade:   { wood: '#6E4726', linen: '#E8DEC8', ceramic: '#88B89A', trim: '#DCE8DF', brass: '#D4A24C', tea: '#6B8E23', pastry: '#F6E2C8', glow: '#FF9E2C' },
    blue_porcelain: { wood: '#5A3A22', linen: '#EFECE6', ceramic: '#F2F6FA', trim: '#2F6FD6', brass: '#C9A24B', tea: '#B56B24', pastry: '#F4C6A8', glow: '#FFAE42' },
    royal_rose:     { wood: '#4E2E22', linen: '#F5E4E8', ceramic: '#E89EB0', trim: '#FFF6E5', brass: '#E6B84C', tea: '#A33E2B', pastry: '#FFE6B8', glow: '#FF8A4C' }
  };
  const pal = PALETTES[colorway] || PALETTES.celadon_jade;
  const glowHex = resolveHex(accentColor, pal.glow);

  const trayW = trayWidth * S;
  const trayD = Math.max(0.36, trayWidth * 0.68) * S;
  const footH = 0.016 * S;
  const trayH = 0.032 * S;
  const trayBorder = 0.024 * S;
  const trayRecess = 0.016 * S;
  const innerW = trayW - trayBorder * 2;
  const innerD = trayD - trayBorder * 2;
  const trayFloorY = footH + trayH - trayRecess;
  const matThick = 0.004 * S;
  const surfaceY = trayFloorY + matThick;
  const warmerH = 0.022 * S;
  const rPotBelly = 0.076 * S;
  const potH = 0.128 * S;
  const rPotNeck = 0.038 * S;
  const rSaucer = 0.050 * S;
  const rCup = 0.032 * S;
  const cupH = 0.046 * S;
  const rCanister = 0.035 * S;
  const canisterH = 0.086 * S;
  const rDish = 0.040 * S;
  const potX = Math.max(-innerW * 0.25, -innerW * 0.5 + rPotBelly + 0.048 * S);
  const potZ = -innerD * 0.09;

  const L = strictLayout({
    S, trayW, trayD, footH, trayH, trayBorder, trayRecess, innerW, innerD,
    trayFloorY, matThick, surfaceY, warmerH, rPotBelly, potH, rPotNeck,
    rSaucer, rCup, cupH, rCanister, canisterH, rDish, potX, potZ,
    cupCount, hasPastryAndCanister
  });

  const matWood = makeMat('mat_tea_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matLinen = makeMat('mat_tea_linen', 'cloth_accent', {
    color: pal.linen, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCeramic = makeMat('mat_tea_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.18, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.12
  });
  const matTrim = makeMat('mat_tea_ceramic_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.24, metalness: 0.06, clearcoat: 0.50, clearcoatRoughness: 0.16
  });
  const matBrass = makeMat('mat_tea_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTea = makeMat('mat_tea_liquid', 'secondary_trim', {
    color: pal.tea, roughness: 0.10, metalness: 0.05, clearcoat: 0.85, clearcoatRoughness: 0.06
  });
  const matPastry = makeMat('mat_tea_pastry', 'organic_skin', {
    color: pal.pastry, roughness: 0.64, metalness: 0.0, aoMode: 'warm'
  });
  const matLeaf = makeMat('mat_tea_leaf', 'organic_skin', {
    color: '#4E9A46', roughness: 0.48, metalness: 0.02, aoMode: 'warm'
  });
  const matGlow = makeMat('mat_tea_warmer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celadon_jade;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tea_tray_wood) matByName.mat_tea_tray_wood.color.set(p.wood);
    if (matByName.mat_tea_linen) matByName.mat_tea_linen.color.set(p.linen);
    if (matByName.mat_tea_ceramic) matByName.mat_tea_ceramic.color.set(p.ceramic);
    if (matByName.mat_tea_ceramic_trim) matByName.mat_tea_ceramic_trim.color.set(p.trim);
    if (matByName.mat_tea_brass) matByName.mat_tea_brass.color.set(p.brass);
    if (matByName.mat_tea_liquid) matByName.mat_tea_liquid.color.set(p.tea);
    if (matByName.mat_tea_pastry) matByName.mat_tea_pastry.color.set(p.pastry);
    if (matByName.mat_tea_warmer_glow) {
      matByName.mat_tea_warmer_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tea_warmer_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_tea_warmer_glow, gHex, 1.45);
    }
  });

  // 1. Serving Tray, Feet, Brass Brackets, Handles & Woven Runner
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('tea_tray_base', trayGeo, matWood));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH + 0.006 * S, 0.056 * S, 0.008 * S, 1, 2.4));
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.008 * S, 0.034 * S, 0.003 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWood);
      foot.position.set(sx * (L.trayW * 0.5 - 0.044 * S), L.footH * 0.5 + 0.002 * S, sz * (L.trayD * 0.5 - 0.044 * S));
      animGroup.add(foot);

      const cap = makeMesh(`tray_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matBrass);
      cap.position.set(sx * (L.trayW * 0.5 - 0.014 * S), L.footH + L.trayH + 0.001 * S, sz * (L.trayD * 0.5 - 0.014 * S));
      animGroup.add(cap);
    }

    const handlePts = [
      [sx * (L.trayW * 0.5 - 0.010 * S), L.footH + L.trayH * 0.58, -0.052 * S],
      [sx * (L.trayW * 0.5 + 0.022 * S), L.footH + L.trayH * 0.72, -0.038 * S],
      [sx * (L.trayW * 0.5 + 0.026 * S), L.footH + L.trayH * 0.76, 0],
      [sx * (L.trayW * 0.5 + 0.022 * S), L.footH + L.trayH * 0.72, 0.038 * S],
      [sx * (L.trayW * 0.5 - 0.010 * S), L.footH + L.trayH * 0.58, 0.052 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0075 * S, 12, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh(`tray_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matBrass)));
    handleGeo.dispose();
  }
  footGeo.dispose();
  cornerCapGeo.dispose();

  const runnerGeo = makeRoundedBox(L.innerW * 0.90, L.matThick + 0.003 * S, L.innerD * 0.86, 0.003 * S, 1, 2.2);
  const runnerMesh = markNamedPart(makeMesh('tea_linen_runner', runnerGeo, matLinen));
  runnerMesh.position.set(0, L.trayFloorY + L.matThick * 0.5 - 0.001 * S, 0);
  animGroup.add(runnerMesh);
  runnerGeo.dispose();

  const matTrayDecal = makeCanvasDecal('mat_tea_tray_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E2718';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F6E2C8';
    ctx2d.font = 'bold 24px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TEA HOUSE', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('tray_front_plaque', trayMesh, matTrayDecal, [0.11 * S, 0.020 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 2. Teapot Candle Warmer & Hero Glazed Teapot
  const potBaseY = L.surfaceY + L.warmerH - 0.004 * S;
  const trivetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.surfaceY - 0.002 * S], [L.rPotBelly * 0.78, L.surfaceY - 0.002 * S],
    [L.rPotBelly * 0.82, L.surfaceY + L.warmerH * 0.45],
    [L.rPotBelly * 0.72, L.surfaceY + L.warmerH], [L.rPotBelly * 0.46, L.surfaceY + L.warmerH],
    [L.rPotBelly * 0.44, L.surfaceY + 0.006 * S], [0, L.surfaceY + 0.006 * S]
  ], 18));
  const trivetMesh = markNamedPart(makeMesh('teapot_warmer_trivet', trivetGeo, matBrass));
  trivetMesh.position.set(L.potX, 0, L.potZ);
  animGroup.add(trivetMesh);
  trivetGeo.dispose();

  const candleGeo = makeLatheProfile([
    [0, L.surfaceY + 0.004 * S], [0.018 * S, L.surfaceY + 0.004 * S],
    [0.016 * S, L.surfaceY + L.warmerH * 0.65], [0.008 * S, L.surfaceY + L.warmerH * 0.92],
    [0, L.surfaceY + L.warmerH * 0.98]
  ], 10);
  const candleMesh = markNamedPart(makeMesh('teapot_warmer_candle', candleGeo, matGlow, false));
  candleMesh.position.set(L.potX, 0, L.potZ);
  animGroup.add(candleMesh);
  candleGeo.dispose();

  const potBodyGeo = makeLatheProfile([
    [0, 0], [L.rPotBelly * 0.56, 0], [L.rPotBelly * 0.62, 0.012 * S],
    [L.rPotBelly * 0.96, L.potH * 0.34], [L.rPotBelly, L.potH * 0.54],
    [L.rPotBelly * 0.86, L.potH * 0.78], [L.rPotNeck * 1.12, L.potH * 0.92],
    [L.rPotNeck * 1.18, L.potH], [L.rPotNeck * 0.86, L.potH],
    [L.rPotNeck * 0.82, L.potH * 0.86], [0, L.potH * 0.84]
  ], 22);
  const potBody = markNamedPart(makeMesh('teapot_body', potBodyGeo, matCeramic));
  potBody.position.set(L.potX, potBaseY, L.potZ);
  animGroup.add(potBody);
  potBodyGeo.dispose();

  const potCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rPotNeck * 0.94, L.potH * 0.90], [L.rPotNeck * 1.24, L.potH * 0.93],
    [L.rPotNeck * 1.24, L.potH + 0.004 * S], [L.rPotNeck * 0.94, L.potH + 0.004 * S]
  ], 18));
  const potCollar = makeMesh('teapot_neck_collar', potCollarGeo, matBrass);
  potCollar.position.set(L.potX, potBaseY, L.potZ);
  animGroup.add(potCollar);
  potCollarGeo.dispose();

  const potBeltGeo = makeLatheProfile([
    [L.rPotBelly * 0.985, L.potH * 0.49], [L.rPotBelly * 1.022, L.potH * 0.51],
    [L.rPotBelly * 1.022, L.potH * 0.57], [L.rPotBelly * 0.985, L.potH * 0.59]
  ], 22);
  const potBelt = makeMesh('teapot_belly_band', potBeltGeo, matTrim);
  potBelt.position.set(L.potX, potBaseY, L.potZ);
  animGroup.add(potBelt);
  potBeltGeo.dispose();

  const lidGeo = makeLatheProfile([
    [0, L.potH * 0.92], [L.rPotNeck * 0.88, L.potH * 0.92],
    [L.rPotNeck * 1.08, L.potH + 0.006 * S], [L.rPotNeck * 0.86, L.potH + 0.022 * S],
    [L.rPotNeck * 0.34, L.potH + 0.030 * S], [0, L.potH + 0.032 * S]
  ], 18);
  const potLid = markNamedPart(makeMesh('teapot_lid', lidGeo, matCeramic));
  potLid.position.set(L.potX, potBaseY, L.potZ);
  animGroup.add(potLid);
  lidGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.potH + 0.026 * S], [0.008 * S, L.potH + 0.026 * S],
    [0.006 * S, L.potH + 0.036 * S], [0.015 * S, L.potH + 0.048 * S],
    [0.012 * S, L.potH + 0.056 * S], [0, L.potH + 0.059 * S]
  ], 14));
  const potKnob = makeMesh('teapot_lid_knob', knobGeo, matBrass);
  potKnob.position.set(L.potX, potBaseY, L.potZ);
  animGroup.add(potKnob);
  knobGeo.dispose();

  const spoutAng = 0.28;
  const spCos = Math.cos(spoutAng), spSin = Math.sin(spoutAng);
  const spoutPts = [
    [L.potX + spCos * (L.rPotBelly * 0.72), potBaseY + L.potH * 0.36, L.potZ + spSin * (L.rPotBelly * 0.72)],
    [L.potX + spCos * (L.rPotBelly + 0.022 * S), potBaseY + L.potH * 0.44, L.potZ + spSin * (L.rPotBelly + 0.022 * S)],
    [L.potX + spCos * (L.rPotBelly + 0.038 * S), potBaseY + L.potH * 0.72, L.potZ + spSin * (L.rPotBelly + 0.038 * S)],
    [L.potX + spCos * (L.rPotBelly + 0.048 * S), potBaseY + L.potH * 0.94, L.potZ + spSin * (L.rPotBelly + 0.048 * S)]
  ];
  const spoutGeo = makeTaperedTube(spoutPts, [0.018 * S, 0.014 * S, 0.011 * S, 0.0085 * S], 14, 10, { profile: 'round' });
  animGroup.add(markNamedPart(makeMesh('teapot_spout', spoutGeo, matCeramic)));
  spoutGeo.dispose();

  const spoutTipGeo = new THREE.TorusGeometry(0.0085 * S, 0.0026 * S, 8, 12);
  const spoutTip = makeMesh('teapot_spout_ring', spoutTipGeo, matBrass);
  spoutTip.position.set(spoutPts[3][0], spoutPts[3][1], spoutPts[3][2]);
  spoutTip.rotation.set(0.35, -spoutAng, -0.45);
  animGroup.add(spoutTip);
  spoutTipGeo.dispose();

  const hCos = Math.cos(spoutAng + Math.PI), hSin = Math.sin(spoutAng + Math.PI);
  const potHandlePts = [
    [L.potX + hCos * (L.rPotBelly * 0.72), potBaseY + L.potH * 0.78, L.potZ + hSin * (L.rPotBelly * 0.72)],
    [L.potX + hCos * (L.rPotBelly + 0.034 * S), potBaseY + L.potH * 0.84, L.potZ + hSin * (L.rPotBelly + 0.034 * S)],
    [L.potX + hCos * (L.rPotBelly + 0.040 * S), potBaseY + L.potH * 0.56, L.potZ + hSin * (L.rPotBelly + 0.040 * S)],
    [L.potX + hCos * (L.rPotBelly + 0.026 * S), potBaseY + L.potH * 0.30, L.potZ + hSin * (L.rPotBelly + 0.026 * S)],
    [L.potX + hCos * (L.rPotBelly * 0.76), potBaseY + L.potH * 0.28, L.potZ + hSin * (L.rPotBelly * 0.76)]
  ];
  const potHandleGeo = makeTaperedTube(potHandlePts, [0.0085 * S, 0.0095 * S, 0.009 * S, 0.008 * S, 0.008 * S], 14, 8, { profile: 'round' });
  animGroup.add(markNamedPart(makeMesh('teapot_handle', potHandleGeo, matCeramic)));
  potHandleGeo.dispose();

  const thumbGeo = makeSmoothBlob(0.0085 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.2, scaleY: 0.7, scaleZ: 1.0, seed: 3 });
  const thumbMesh = makeMesh('teapot_handle_thumb', thumbGeo, matBrass);
  thumbMesh.position.set(potHandlePts[1][0], potHandlePts[1][1] + 0.007 * S, potHandlePts[1][2]);
  animGroup.add(thumbMesh);
  thumbGeo.dispose();

  // 3. Teacups & Saucers (1..3, Sum-of-Radii Partitioned Inside Tray Cavity)
  const saucerGeo = makeLatheProfile([
    [0, 0], [L.rSaucer * 0.56, 0], [L.rSaucer * 0.94, 0.007 * S],
    [L.rSaucer, 0.011 * S], [L.rSaucer * 0.92, 0.012 * S],
    [L.rSaucer * 0.54, 0.006 * S], [0, 0.006 * S]
  ], 18);
  const cupGeo = makeLatheProfile([
    [0, 0], [L.rCup * 0.56, 0], [L.rCup * 0.60, 0.007 * S],
    [L.rCup * 0.94, L.cupH * 0.45], [L.rCup, L.cupH * 0.92],
    [L.rCup * 1.04, L.cupH], [L.rCup * 0.88, L.cupH],
    [L.rCup * 0.80, L.cupH * 0.45], [0, L.cupH * 0.25]
  ], 18);
  const cupRimGeo = makeLatheProfile([
    [L.rCup * 0.88, L.cupH - 0.003 * S], [L.rCup * 1.06, L.cupH - 0.002 * S],
    [L.rCup * 1.06, L.cupH + 0.002 * S], [L.rCup * 0.88, L.cupH + 0.002 * S]
  ], 18);
  const teaLiqGeo = makeLatheProfile([
    [0, L.cupH * 0.28], [L.rCup * 0.78, L.cupH * 0.28],
    [L.rCup * 0.87, L.cupH * 0.78], [0, L.cupH * 0.79]
  ], 14);
  const cupHandlePts = [
    [L.rCup * 0.86, L.cupH * 0.76, 0],
    [L.rCup + 0.016 * S, L.cupH * 0.74, 0],
    [L.rCup + 0.017 * S, L.cupH * 0.44, 0],
    [L.rCup * 0.80, L.cupH * 0.28, 0]
  ];
  const cupHandleGeo = makeTaperedTube(cupHandlePts, 0.0045 * S, 10, 6, { profile: 'round' });

  const cupLayouts = {
    1: [[L.innerW * 0.22, L.innerD * 0.10, -0.45]],
    2: [
      [L.innerW * 0.16, L.innerD * 0.18, -0.55],
      [L.innerW * 0.28, -L.innerD * 0.14, -1.15]
    ],
    3: [
      [L.innerW * 0.12, L.innerD * 0.21, -0.40],
      [L.innerW * 0.31, L.innerD * 0.05, -0.95],
      [L.innerW * 0.21, -L.innerD * 0.21, -1.55]
    ]
  };
  const activeCups = cupLayouts[L.cupCount] || cupLayouts[2];
  const maxCupX = L.innerW * 0.5 - L.rSaucer - 0.008 * S;
  const maxCupZ = L.innerD * 0.5 - L.rSaucer - 0.008 * S;

  for (let i = 0; i < activeCups.length; i++) {
    const cx = Math.max(-maxCupX, Math.min(maxCupX, activeCups[i][0]));
    const cz = Math.max(-maxCupZ, Math.min(maxCupZ, activeCups[i][1]));
    const cYaw = activeCups[i][2];
    const cupY = L.surfaceY + 0.005 * S;

    const saucer = markNamedPart(makeMesh(`tea_saucer_${i + 1}`, saucerGeo, matTrim));
    saucer.position.set(cx, L.surfaceY - 0.001 * S, cz);
    animGroup.add(saucer);

    const cup = markNamedPart(makeMesh(`teacup_body_${i + 1}`, cupGeo, matCeramic));
    cup.position.set(cx, cupY, cz);
    animGroup.add(cup);

    const rim = makeMesh(`teacup_rim_${i + 1}`, cupRimGeo, matBrass);
    rim.position.set(cx, cupY, cz);
    animGroup.add(rim);

    const liq = makeMesh(`teacup_liquid_${i + 1}`, teaLiqGeo, matTea, false);
    liq.position.set(cx, cupY, cz);
    animGroup.add(liq);

    const hdl = makeMesh(`teacup_handle_${i + 1}`, cupHandleGeo, matCeramic);
    hdl.position.set(cx, cupY, cz);
    hdl.rotation.y = cYaw;
    animGroup.add(hdl);
  }
  saucerGeo.dispose();
  cupGeo.dispose();
  cupRimGeo.dispose();
  teaLiqGeo.dispose();
  cupHandleGeo.dispose();

  // 4. Optional Lidded Tea Canister & Wagashi Sweet Dish
  if (L.hasPastryAndCanister) {
    const canX = Math.min(L.potX + L.rPotBelly + 0.062 * S, L.innerW * 0.04);
    const canZ = -L.innerD * 0.5 + L.rCanister + 0.016 * S;
    const canBodyGeo = makeLatheProfile([
      [0, 0], [L.rCanister * 0.78, 0], [L.rCanister, L.canisterH * 0.16],
      [L.rCanister, L.canisterH * 0.78], [L.rCanister * 0.76, L.canisterH * 0.92],
      [L.rCanister * 0.72, L.canisterH], [0, L.canisterH]
    ], 16);
    const canBody = markNamedPart(makeMesh('tea_canister_body', canBodyGeo, matCeramic));
    canBody.position.set(canX, L.surfaceY - 0.001 * S, canZ);
    animGroup.add(canBody);
    canBodyGeo.dispose();

    const canLidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.canisterH * 0.88], [L.rCanister * 0.82, L.canisterH * 0.88],
      [L.rCanister * 0.84, L.canisterH + 0.010 * S], [L.rCanister * 0.30, L.canisterH + 0.015 * S],
      [0.009 * S, L.canisterH + 0.024 * S], [0, L.canisterH + 0.026 * S]
    ], 16));
    const canLid = makeMesh('tea_canister_lid', canLidGeo, matBrass);
    canLid.position.set(canX, L.surfaceY - 0.001 * S, canZ);
    animGroup.add(canLid);
    canLidGeo.dispose();

    const canBandGeo = makeLatheProfile([
      [L.rCanister * 0.99, L.canisterH * 0.40], [L.rCanister * 1.03, L.canisterH * 0.42],
      [L.rCanister * 1.03, L.canisterH * 0.54], [L.rCanister * 0.99, L.canisterH * 0.56]
    ], 16);
    const canBand = makeMesh('tea_canister_band', canBandGeo, matTrim);
    canBand.position.set(canX, L.surfaceY - 0.001 * S, canZ);
    animGroup.add(canBand);
    canBandGeo.dispose();

    const dishX = L.potX + 0.014 * S;
    const dishZ = L.innerD * 0.5 - L.rDish - 0.014 * S;
    const dishGeo = makeLatheProfile([
      [0, 0], [L.rDish * 0.62, 0], [L.rDish * 0.96, 0.008 * S],
      [L.rDish, 0.013 * S], [L.rDish * 0.88, 0.014 * S],
      [L.rDish * 0.56, 0.007 * S], [0, 0.007 * S]
    ], 16);
    const dishMesh = markNamedPart(makeMesh('tea_pastry_dish', dishGeo, matTrim));
    dishMesh.position.set(dishX, L.surfaceY - 0.001 * S, dishZ);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const mochiGeo = makeSmoothBlob(0.015 * S, {
      wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.05, seed: 11
    });
    for (const [mi, mx, mz] of [[1, -0.014 * S, -0.005 * S], [2, 0.014 * S, 0.007 * S]]) {
      const mochi = makeMesh(`tea_wagashi_mochi_${mi}`, mochiGeo, matPastry);
      mochi.position.set(dishX + mx, L.surfaceY + 0.016 * S, dishZ + mz);
      mochi.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
      animGroup.add(mochi);
    }
    mochiGeo.dispose();

    const leafGeo = makeSmoothBlob(0.009 * S, {
      wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.5, scaleY: 0.25, scaleZ: 0.75, seed: 19
    });
    const leaf = makeMesh('tea_pastry_leaf', leafGeo, matLeaf);
    leaf.position.set(dishX + 0.002 * S, L.surfaceY + 0.025 * S, dishZ - 0.008 * S);
    leaf.rotation.set(0.22, 0.65, -0.15);
    animGroup.add(leaf);
    leafGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.surfaceY + 0.05 * S, 0], [0, 0, 0], { provides: 'pickup' });
  addSocket('cup_slot', animGroup, [L.innerW * 0.22, L.surfaceY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addAutoCollider(animGroup, { name: 'col_tea_set_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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