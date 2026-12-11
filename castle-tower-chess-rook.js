// Asset: castle_tower_chess_rook | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Style: vinyl_chibi artisan chess piece

export const meta = {
  id: 'castle_tower_chess_rook',
  name: 'Castle Tower Chess Rook',
  pack: 'boardgame_pack',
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
  affordances: ['collectible_pickup', 'boardgame_piece', 'customizable_colorway'],
  sceneTags: ['chess', 'rook', 'castle', 'tower', 'boardgame', 'tabletop', 'pickup', 'medieval', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of chess rook shaft for hand grip or tabletop board placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_marble',
      options: ['ivory_marble', 'obsidian_onyx', 'royal_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towerHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.58,
      step: 0.02
    },
    crenelCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasGildedCollar: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ivory Marble Rook',
      values: { colorway: 'ivory_marble', accentColor: '', towerHeight: 0.46, crenelCount: 6, hasGildedCollar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Onyx Rook',
      values: { colorway: 'obsidian_onyx', accentColor: '', towerHeight: 0.36, crenelCount: 4, hasGildedCollar: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Royal Walnut Rook',
      values: { colorway: 'royal_walnut', accentColor: '', towerHeight: 0.58, crenelCount: 8, hasGildedCollar: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Runic Rook',
      values: { colorway: 'obsidian_onyx', accentColor: '#00E5FF', towerHeight: 0.48, crenelCount: 6, hasGildedCollar: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Stout Battlement Rook',
      values: { colorway: 'royal_walnut', accentColor: '#FF9E2C', towerHeight: 0.42, crenelCount: 8, hasGildedCollar: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'royal_crown_chess_king',
    'warhorse_chess_knight',
    'mitre_chess_bishop',
    'checkered_wooden_chessboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
    makeBeveledExtrude, makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_marble', 'obsidian_onyx', 'royal_walnut'], 'ivory_marble');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towerHeight = clamp(options.towerHeight, 0.36, 0.58, 0.46);
  const rawCrenel = clampInt(options.crenelCount, 4, 8, 6);
  const crenelCount = rawCrenel % 2 === 0 ? rawCrenel : rawCrenel + 1;
  const hasGildedCollar = options.hasGildedCollar !== undefined ? Boolean(options.hasGildedCollar) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, towerHeight, crenelCount, hasGildedCollar, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    ivory_marble: {
      body: '#EFE8DA', trim: '#5A6270', hardware: '#D4A24C', iron: '#3A414A',
      felt: '#8C2332', gem: '#FF9E2C', decalBg: '#2C384E', bodySlot: 'stone_mineral', bodyRough: 0.42
    },
    obsidian_onyx: {
      body: '#2D323D', trim: '#525964', hardware: '#B8C4D0', iron: '#1E232B',
      felt: '#254A8A', gem: '#00E5FF', decalBg: '#192338', bodySlot: 'stone_mineral', bodyRough: 0.40
    },
    royal_walnut: {
      body: '#7E4D2A', trim: '#462C1B', hardware: '#E0AE4E', iron: '#322A25',
      felt: '#2E6F40', gem: '#FF3B6B', decalBg: '#3D2214', bodySlot: 'wood_natural', bodyRough: 0.68
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_marble;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const totalH = towerHeight * S;
  const feltH = 0.012 * S;
  const baseH = totalH * 0.22;
  const shaftBotY = feltH + baseH;
  const crownBotY = totalH * 0.74;
  const crownTopY = totalH * 0.86;
  const parFloorY = crownTopY - 0.026 * S;
  const merlonH = totalH - crownTopY;

  const rBase = 0.128 * S;
  const rFelt = rBase * 0.94;
  const rShaftBot = 0.086 * S;
  const rShaftMid = 0.074 * S;
  const rShaftTop = 0.080 * S;
  const rCrown = 0.106 * S;
  const rParapetInner = 0.068 * S;
  const rMerlonRing = 0.088 * S;

  const L = strictLayout({
    S, totalH, feltH, baseH, shaftBotY, crownBotY, crownTopY, parFloorY, merlonH,
    rBase, rFelt, rShaftBot, rShaftMid, rShaftTop, rCrown, rParapetInner, rMerlonRing,
    crenelCount, hasGildedCollar
  });

  const evalShaftR = (y) => {
    const u = Math.max(0, Math.min(1, (y - L.shaftBotY) / Math.max(0.001, L.crownBotY - L.shaftBotY)));
    const a = L.rShaftBot * (1 - u) * (1 - u);
    const b = 2 * L.rShaftMid * (1 - u) * u;
    const c = L.rShaftTop * u * u;
    return a + b + c;
  };

  const matBody = makeMat('mat_rook_body', pal.bodySlot, {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: 0.04,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_rook_trim', 'stone_mineral', {
    color: pal.trim,
    roughness: 0.86,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matHardware = makeMat('mat_rook_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_rook_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.84
  });
  const matFelt = makeMat('mat_rook_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_rook_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_marble;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_rook_body) {
      matByName.mat_rook_body.color.set(p.body);
      matByName.mat_rook_body.roughness = p.bodyRough;
    }
    if (matByName.mat_rook_trim) matByName.mat_rook_trim.color.set(p.trim);
    if (matByName.mat_rook_hardware) matByName.mat_rook_hardware.color.set(p.hardware);
    if (matByName.mat_rook_iron) matByName.mat_rook_iron.color.set(p.iron);
    if (matByName.mat_rook_felt) matByName.mat_rook_felt.color.set(p.felt);
    if (matByName.mat_rook_gem) {
      matByName.mat_rook_gem.color.set(gHex);
      setDayEmissive(matByName.mat_rook_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_rook_gem, gHex, 1.45);
    }
  });

  const feltGeo = makeLatheProfile([
    [0, 0],
    [L.rFelt * 0.94, 0],
    [L.rFelt, L.feltH * 0.45],
    [L.rFelt * 0.96, L.feltH + 0.004 * S],
    [0, L.feltH + 0.004 * S]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('rook_felt_pad', feltGeo, matFelt)));
  feltGeo.dispose();

  const bodyGeo = makeLatheProfile([
    [0, L.feltH],
    [L.rBase * 0.95, L.feltH],
    [L.rBase, L.feltH + L.baseH * 0.22],
    [L.rBase * 0.96, L.feltH + L.baseH * 0.44],
    [L.rBase * 0.84, L.feltH + L.baseH * 0.62],
    [L.rBase * 0.86, L.feltH + L.baseH * 0.78],
    [L.rShaftBot * 1.08, L.shaftBotY],
    [L.rShaftBot, L.shaftBotY + (L.crownBotY - L.shaftBotY) * 0.14],
    [L.rShaftMid, L.shaftBotY + (L.crownBotY - L.shaftBotY) * 0.52],
    [L.rShaftTop, L.crownBotY - 0.012 * S],
    [L.rCrown * 0.94, L.crownBotY + 0.014 * S],
    [L.rCrown, L.crownBotY + (L.crownTopY - L.crownBotY) * 0.55],
    [L.rCrown * 0.98, L.crownTopY],
    [L.rParapetInner + 0.006 * S, L.crownTopY],
    [L.rParapetInner, L.parFloorY],
    [0, L.parFloorY]
  ], 24);
  const bodyMesh = markNamedPart(makeMesh('rook_tower_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const plinthRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBase * 0.80, L.feltH + L.baseH * 0.56],
    [L.rBase * 0.90, L.feltH + L.baseH * 0.62],
    [L.rBase * 0.90, L.feltH + L.baseH * 0.74],
    [L.rBase * 0.80, L.feltH + L.baseH * 0.80]
  ], 20));
  animGroup.add(makeMesh('rook_plinth_rim', plinthRimGeo, matTrim));
  plinthRimGeo.dispose();

  const merlonArcW = Math.min(0.056 * S, (2 * Math.PI * L.rMerlonRing / L.crenelCount) * 0.56);
  const merlonThick = 0.030 * S;
  const merlonEmbed = 0.014 * S;
  const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    merlonArcW, L.merlonH + merlonEmbed, merlonThick, 0.005 * S, { segments: 2, smoothness: 2.35, taper: 0.94 }
  ));
  const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    merlonArcW + 0.010 * S, 0.014 * S, merlonThick + 0.010 * S, 0.004 * S, { segments: 1, smoothness: 2.4 }
  ));
  const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.022 * S, 0.036 * S, 0.032 * S, 0.004 * S, { segments: 1, smoothness: 2.4, taper: 1.32 }
  ));

  for (let i = 0; i < L.crenelCount; i++) {
    const ang = (i / L.crenelCount) * Math.PI * 2 + Math.PI / L.crenelCount;
    const s = Math.sin(ang);
    const c = Math.cos(ang);

    const merlon = makeMesh(`rook_merlon_${i + 1}`, merlonGeo, matBody);
    merlon.position.set(s * L.rMerlonRing, L.crownTopY + (L.merlonH - merlonEmbed) * 0.5, c * L.rMerlonRing);
    merlon.rotation.y = ang;
    animGroup.add(merlon);

    const cap = makeMesh(`rook_merlon_cap_${i + 1}`, merlonCapGeo, matTrim);
    cap.position.set(s * L.rMerlonRing, L.totalH + 0.003 * S, c * L.rMerlonRing);
    cap.rotation.y = ang;
    animGroup.add(cap);

    const rCorbel = L.rShaftTop + 0.010 * S;
    const corbel = makeMesh(`rook_corbel_${i + 1}`, corbelGeo, matTrim);
    corbel.position.set(s * rCorbel, L.crownBotY - 0.010 * S, c * rCorbel);
    corbel.rotation.y = ang;
    animGroup.add(corbel);
  }
  merlonGeo.dispose();
  merlonCapGeo.dispose();
  corbelGeo.dispose();

  const buttressH = (L.crownBotY - L.shaftBotY) * 0.86;
  const buttressY = L.shaftBotY + buttressH * 0.5 - 0.006 * S;
  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.022 * S, buttressH, 0.026 * S, 0.005 * S, { segments: 1, smoothness: 2.4, taper: 0.78 }
  ));
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const rMid = evalShaftR(buttressY) + 0.003 * S;
    const rib = makeMesh(`rook_buttress_${i + 1}`, buttressGeo, matTrim);
    rib.position.set(Math.sin(ang) * rMid, buttressY, Math.cos(ang) * rMid);
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  buttressGeo.dispose();

  const slitY = L.shaftBotY + (L.crownBotY - L.shaftBotY) * 0.56;
  const rAtSlit = evalShaftR(slitY);
  const slitW = 0.030 * S;
  const slitH = 0.068 * S;
  const slitD = 0.022 * S;
  const slitBorder = 0.007 * S;
  const slitRecess = 0.008 * S;
  const slitOffset = rAtSlit + slitD * 0.5 - 0.008 * S;

  const slitBackGeo = bakeConvexEdgeHighlight(makeRecessedPanel(slitW, slitH, slitD, slitBorder, slitRecess, 0.003 * S, { face: '-z' }));
  const slitBack = makeMesh('rook_slit_back', slitBackGeo, matTrim);
  slitBack.position.set(0, slitY, -slitOffset);
  animGroup.add(slitBack);
  slitBackGeo.dispose();

  const slitLeftGeo = bakeConvexEdgeHighlight(makeRecessedPanel(slitD, slitH, slitW, slitBorder, slitRecess, 0.003 * S, { face: '+x' }));
  const slitLeft = makeMesh('rook_slit_left', slitLeftGeo, matTrim);
  slitLeft.position.set(slitOffset, slitY, 0);
  animGroup.add(slitLeft);
  slitLeftGeo.dispose();

  const slitRightGeo = bakeConvexEdgeHighlight(makeRecessedPanel(slitD, slitH, slitW, slitBorder, slitRecess, 0.003 * S, { face: '-x' }));
  const slitRight = makeMesh('rook_slit_right', slitRightGeo, matTrim);
  slitRight.position.set(-slitOffset, slitY, 0);
  animGroup.add(slitRight);
  slitRightGeo.dispose();

  const gateY = L.shaftBotY + 0.036 * S;
  const rAtGate = evalShaftR(gateY);
  const gateArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.034 * S, -0.038 * S],
    [0.034 * S, -0.038 * S],
    [0.034 * S, 0.016 * S],
    [0.020 * S, 0.038 * S],
    [0, 0.046 * S],
    [-0.020 * S, 0.038 * S],
    [-0.034 * S, 0.016 * S]
  ], 0.024 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const gateArch = markNamedPart(makeMesh('rook_portcullis_arch', gateArchGeo, matTrim));
  gateArch.position.set(0, gateY, rAtGate + 0.002 * S);
  animGroup.add(gateArch);
  gateArchGeo.dispose();

  const gateDoorGeo = makeRoundedBox(0.044 * S, 0.062 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  const gateDoor = makeMesh('rook_portcullis_recess', gateDoorGeo, matIron);
  gateDoor.position.set(0, gateY - 0.004 * S, rAtGate + 0.014 * S);
  animGroup.add(gateDoor);
  gateDoorGeo.dispose();

  const barVGeo = makeRoundedBox(0.005 * S, 0.056 * S, 0.006 * S, 0.0015 * S, 1, 2.4);
  for (const [bi, bx] of [[1, -0.012], [2, 0], [3, 0.012]]) {
    const bar = makeMesh(`rook_gate_bar_v_${bi}`, barVGeo, matHardware);
    bar.position.set(bx * S, gateY - 0.004 * S, rAtGate + 0.021 * S);
    animGroup.add(bar);
  }
  barVGeo.dispose();

  const barHGeo = makeRoundedBox(0.038 * S, 0.005 * S, 0.006 * S, 0.0015 * S, 1, 2.4);
  for (const [bi, by] of [[1, -0.016], [2, 0.006]]) {
    const bar = makeMesh(`rook_gate_bar_h_${bi}`, barHGeo, matHardware);
    bar.position.set(0, gateY + by * S, rAtGate + 0.027 * S);
    animGroup.add(bar);
  }
  barHGeo.dispose();

  if (L.hasGildedCollar) {
    const collarY = L.shaftBotY + (L.crownBotY - L.shaftBotY) * 0.48;
    const rCollar = evalShaftR(collarY);
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rCollar - 0.004 * S, collarY - 0.016 * S],
      [rCollar + 0.011 * S, collarY - 0.010 * S],
      [rCollar + 0.013 * S, collarY],
      [rCollar + 0.011 * S, collarY + 0.010 * S],
      [rCollar - 0.004 * S, collarY + 0.016 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('rook_brass_collar', collarGeo, matHardware)));
    collarGeo.dispose();

    const neckRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rCrown * 0.90, L.crownBotY + 0.002 * S],
      [L.rCrown * 1.03, L.crownBotY + 0.008 * S],
      [L.rCrown * 1.03, L.crownBotY + 0.022 * S],
      [L.rCrown * 0.90, L.crownBotY + 0.028 * S]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('rook_crown_band', neckRingGeo, matHardware)));
    neckRingGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const rv = makeMesh(`rook_collar_rivet_${i + 1}`, rivetGeo, matHardware);
      rv.position.set(Math.sin(a) * (rCollar + 0.012 * S), collarY, Math.cos(a) * (rCollar + 0.012 * S));
      animGroup.add(rv);
    }
    rivetGeo.dispose();

    const crestY = L.shaftBotY + (L.crownBotY - L.shaftBotY) * 0.64;
    const rCrest = evalShaftR(crestY);
    const rBoss = 0.026 * S;
    const bossPts = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      bossPts.push([Math.cos(a) * rBoss, Math.sin(a) * rBoss]);
    }
    const bossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bossPts, 0.014 * S, 0.003 * S, {
      axis: 'z', bevelSegments: 1
    }));
    const bossMesh = markNamedPart(makeMesh('rook_heraldic_boss', bossGeo, matHardware));
    bossMesh.position.set(0, crestY, rCrest + 0.005 * S);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const matCrestDecal = makeCanvasDecal('mat_rook_crest_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.decalBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 12;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F2C14E';
      ctx2d.fillRect(w * 0.34, h * 0.40, w * 0.32, h * 0.32);
      ctx2d.fillRect(w * 0.30, h * 0.28, w * 0.10, h * 0.14);
      ctx2d.fillRect(w * 0.45, h * 0.28, w * 0.10, h * 0.14);
      ctx2d.fillRect(w * 0.60, h * 0.28, w * 0.10, h * 0.14);
      ctx2d.fillRect(w * 0.28, h * 0.70, w * 0.44, h * 0.08);
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.22, clipCircle: true });

    mountSurfaceDecal('rook_heraldic_decal', bossMesh, matCrestDecal, [rBoss * 1.72, rBoss * 1.72], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  const beaconPedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.parFloorY - 0.008 * S],
    [0.036 * S, L.parFloorY - 0.008 * S],
    [0.030 * S, L.parFloorY + 0.016 * S],
    [0.020 * S, L.parFloorY + 0.024 * S],
    [0, L.parFloorY + 0.024 * S]
  ], 14));
  animGroup.add(markNamedPart(makeMesh('rook_beacon_pedestal', beaconPedGeo, matHardware)));
  beaconPedGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.parFloorY + 0.036 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.8 }
  }));

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const gemMesh = markNamedPart(makeMesh('rook_beacon_gem', gemGeo, matGem, false));
  gemMesh.scale.set(1.0, 1.32, 1.0);
  corePivot.add(gemMesh);
  gemGeo.dispose();

  addSocket('pickup_center', animGroup, [0, L.totalH * 0.45, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_rook_body',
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