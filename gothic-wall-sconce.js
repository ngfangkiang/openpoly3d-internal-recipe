// Asset: gothic_wall_sconce | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Wall-mounted stylized gothic wrought-iron sconce with optional hexagonal lantern cage & triple candelabra branches.
// Pivot: wall-back (+Z forward, rear mounting plane at z = 0) | Rig: static_diorama + core_pivot energy core.

export const meta = {
  id: 'gothic_wall_sconce',
  name: 'Gothic Wall Sconce',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['gothic', 'sconce', 'lantern', 'wall_lamp', 'dungeon', 'medieval', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    flame_fx: 'Flame tip anchor inside core_pivot for ember, smoke, or arcane flame VFX',
    slot_1: 'Primary candle cradle seat for swapping candles, skulls, or glowing orbs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cathedral_iron',
      options: ['cathedral_iron', 'gilded_abbey', 'arcane_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sconceHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.98,
      step: 0.04
    },
    armReach: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.48,
      step: 0.02
    },
    hasLanternCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    candleCount: {
      type: 'select',
      group: 'structure',
      default: 'single',
      options: ['single', 'triple']
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Cathedral Lantern Sconce',
      values: { colorway: 'cathedral_iron', accentColor: '', sconceHeight: 0.78, armReach: 0.36, hasLanternCage: true, candleCount: 'single', nightMode: false }
    },
    compact_min: {
      label: 'Compact Crypt Bracket',
      values: { colorway: 'cathedral_iron', accentColor: '', sconceHeight: 0.62, armReach: 0.26, hasLanternCage: false, candleCount: 'single', nightMode: false }
    },
    grand_max: {
      label: 'Grand Abbey Triple Sconce',
      values: { colorway: 'gilded_abbey', accentColor: '', sconceHeight: 0.98, armReach: 0.48, hasLanternCage: true, candleCount: 'triple', nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Soulfire Sconce',
      values: { colorway: 'arcane_crypt', accentColor: '#00E5FF', sconceHeight: 0.82, armReach: 0.38, hasLanternCage: true, candleCount: 'single', nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Gilded Candelabra',
      values: { colorway: 'gilded_abbey', accentColor: '#FF6B35', sconceHeight: 0.86, armReach: 0.42, hasLanternCage: false, candleCount: 'triple', nightMode: false }
    }
  },
  relatedAssets: [
    'gothic_hanging_chandelier',
    'cathedral_iron_brazier',
    'wrought_iron_wall_torch',
    'stained_glass_table_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg, rand,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cathedral_iron', 'gilded_abbey', 'arcane_crypt'], 'cathedral_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sconceHeight = clamp(options.sconceHeight, 0.62, 0.98, 0.78);
  const armReach = clamp(options.armReach, 0.26, 0.48, 0.36);
  const hasLanternCage = options.hasLanternCage !== undefined ? Boolean(options.hasLanternCage) : true;
  const candleCount = pick(options.candleCount, ['single', 'triple'], 'single');
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, sconceHeight, armReach, hasLanternCage, candleCount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    cathedral_iron: { iron: '#363C45', brass: '#C89B4B', stone: '#5C6370', wax: '#F3E7D2', glass: '#C8E6F5', flame: '#FF9E2C', halo: '#FF6B1A' },
    gilded_abbey:   { iron: '#433834', brass: '#DFB152', stone: '#6D655E', wax: '#FFF6E5', glass: '#F4DFB0', flame: '#FFB338', halo: '#FF7B24' },
    arcane_crypt:   { iron: '#2A303D', brass: '#8D99AE', stone: '#495264', wax: '#DCE4F0', glass: '#9CEBFF', flame: '#00E5FF', halo: '#3B82F6' }
  };
  const pal = PALETTES[colorway] || PALETTES.cathedral_iron;
  const flameHex = resolveHex(accentColor, pal.flame);
  const haloHex = resolveHex(accentColor, pal.halo);

  const S = sconceHeight / 0.78;
  const plateW = 0.23 * S;
  const plateH = sconceHeight * 0.76;
  const plateD = 0.034 * S;
  const bossY = -plateH * 0.14;
  const cupY = -plateH * 0.04;
  const rCup = 0.064 * S;
  const cupTopY = cupY + 0.042 * S;
  const candleH = (hasLanternCage ? 0.125 : 0.175) * S;
  const rCandle = 0.028 * S;
  const wickTopY = cupTopY + candleH + 0.018 * S;
  const rCage = 0.092 * S;
  const cageH = 0.24 * S;
  const branchX = Math.max(rCage + 0.095 * S, plateW * 0.76);
  const branchZ = armReach * 0.86;
  const rSideCup = 0.046 * S;
  const sideCandleH = 0.115 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, sconceHeight, armReach, plateW, plateH, plateD,
    bossY, cupY, rCup, cupTopY, candleH, rCandle, wickTopY,
    rCage, cageH, branchX, branchZ, rSideCup, sideCandleH, smooth
  });

  const matIron = makeMat('mat_sconce_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_sconce_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.91,
    microTexture: true, microKind: 'metal'
  });
  const matStone = makeMat('mat_sconce_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matWax = makeMat('mat_sconce_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.56, metalness: 0.0, aoMode: 'warm'
  });
  const matWick = makeMat('mat_sconce_wick', 'secondary_trim', {
    color: '#262220', roughness: 0.90, metalness: 0.0
  });
  const matGlass = makeMat('mat_sconce_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_sconce_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.45,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matHalo = makeMat('mat_sconce_halo', 'emissive_core', {
    color: haloHex, roughness: 0.16, metalness: 0.0,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide,
    emissive: haloHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
    dayEmissive: haloHex, dayEmissiveIntensity: 0.28,
    nightEmissive: haloHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cathedral_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    const hHex = rHex(applied.accentColor, p.halo);
    if (matByName.mat_sconce_iron) matByName.mat_sconce_iron.color.set(p.iron);
    if (matByName.mat_sconce_brass) matByName.mat_sconce_brass.color.set(p.brass);
    if (matByName.mat_sconce_stone) matByName.mat_sconce_stone.color.set(p.stone);
    if (matByName.mat_sconce_wax) matByName.mat_sconce_wax.color.set(p.wax);
    if (matByName.mat_sconce_glass) matByName.mat_sconce_glass.color.set(p.glass);
    if (matByName.mat_sconce_flame) {
      matByName.mat_sconce_flame.color.set(fHex);
      setDayEmissive(matByName.mat_sconce_flame, fHex, 0.45);
      setNightEmissive(matByName.mat_sconce_flame, fHex, 1.85);
    }
    if (matByName.mat_sconce_halo) {
      matByName.mat_sconce_halo.color.set(hHex);
      setDayEmissive(matByName.mat_sconce_halo, hHex, 0.28);
      setNightEmissive(matByName.mat_sconce_halo, hHex, 1.35);
    }
  });

  const hw = L.plateW * 0.5;
  const hh = L.plateH * 0.5;
  const outerArchPts = [
    [0, hh],
    [hw * 0.62, hh * 0.72],
    [hw, hh * 0.28],
    [hw * 0.84, -hh * 0.08],
    [hw * 0.94, -hh * 0.48],
    [hw * 0.52, -hh * 0.80],
    [0, -hh],
    [-hw * 0.52, -hh * 0.80],
    [-hw * 0.94, -hh * 0.48],
    [-hw * 0.84, -hh * 0.08],
    [-hw, hh * 0.28],
    [-hw * 0.62, hh * 0.72]
  ];
  const backplateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerArchPts, L.plateD, 0.008 * L.S, {
    axis: 'z', cornerRadius: 0.010 * L.S, bevelSegments: 2
  }));
  const backplateMesh = markNamedPart(makeMesh('sconce_backplate', backplateGeo, matIron));
  backplateMesh.position.set(0, 0, L.plateD * 0.5);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  const innerArchPts = outerArchPts.map(([x, y]) => [x * 0.74, y * 0.80]);
  const inlayGeo = makeBeveledExtrude(innerArchPts, 0.014 * L.S, 0.004 * L.S, {
    axis: 'z', cornerRadius: 0.007 * L.S, bevelSegments: 1
  });
  const inlayMesh = markNamedPart(makeMesh('sconce_inlay_panel', inlayGeo, matStone));
  inlayMesh.position.set(0, 0, L.plateD + 0.004 * L.S);
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  const archFramePts = [
    [0, hh * 0.84],
    [hw * 0.50, hh * 0.58],
    [hw * 0.78, hh * 0.22],
    [hw * 0.74, -hh * 0.44],
    [0, -hh * 0.84],
    [-hw * 0.74, -hh * 0.44],
    [-hw * 0.78, hh * 0.22],
    [-hw * 0.50, hh * 0.58]
  ];
  const archHolePts = archFramePts.map(([x, y]) => [x * 0.78, y * 0.82]);
  const archFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archFramePts, 0.012 * L.S, 0.003 * L.S, {
    axis: 'z', cornerRadius: 0.006 * L.S, bevelSegments: 1, holes: [archHolePts]
  }));
  const archFrame = markNamedPart(makeMesh('sconce_arch_frame', archFrameGeo, matBrass));
  archFrame.position.set(0, 0, L.plateD + 0.014 * L.S);
  animGroup.add(archFrame);
  archFrameGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_sconce_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB152';
    ctx2d.fillStyle = '#C89B4B';
    ctx2d.lineWidth = 8;
    const cx = w * 0.5;
    const cy = h * 0.52;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * w * 0.16, cy + Math.sin(a) * w * 0.16, w * 0.11, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - h * 0.26);
    ctx2d.lineTo(cx + w * 0.10, cy);
    ctx2d.lineTo(cx, cy + h * 0.26);
    ctx2d.lineTo(cx - w * 0.10, cy);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.45, clipCircle: true });
  mountSurfaceDecal('sconce_front_crest', inlayMesh, matCrestDecal, [0.105 * L.S, 0.105 * L.S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, hh * 0.36],
    surfaceOffset: 0.0045 * L.S,
    parent: animGroup
  });

  const topFinialGeo = makeLatheProfile([
    [0, 0],
    [0.022 * L.S, 0],
    [0.026 * L.S, 0.018 * L.S],
    [0.014 * L.S, 0.036 * L.S],
    [0.024 * L.S, 0.056 * L.S],
    [0.008 * L.S, 0.095 * L.S],
    [0, 0.115 * L.S]
  ], lodSeg(12, 8));
  const topFinial = markNamedPart(makeMesh('sconce_top_finial', topFinialGeo, matBrass));
  topFinial.position.set(0, hh - 0.016 * L.S, L.plateD * 0.55);
  animGroup.add(topFinial);
  topFinialGeo.dispose();

  const botFinialGeo = makeLatheProfile([
    [0, 0],
    [0.010 * L.S, 0.022 * L.S],
    [0.024 * L.S, 0.055 * L.S],
    [0.014 * L.S, 0.082 * L.S],
    [0.022 * L.S, 0.096 * L.S],
    [0, 0.098 * L.S]
  ], lodSeg(12, 8));
  const botFinial = markNamedPart(makeMesh('sconce_bot_finial', botFinialGeo, matBrass));
  botFinial.position.set(0, -hh - 0.080 * L.S, L.plateD * 0.55);
  animGroup.add(botFinial);
  botFinialGeo.dispose();

  const rearTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * L.S, 0.052 * L.S, 0.016 * L.S, 0.006 * L.S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const tab = makeMesh(`sconce_rear_tab_${sx > 0 ? 'l' : 'r'}`, rearTabGeo, matIron);
    tab.position.set(sx * (hw * 0.94), hh * 0.18, 0.010 * L.S);
    animGroup.add(tab);
  }
  rearTabGeo.dispose();

  const rRivet = 0.0105 * L.S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const rivetPositions = [
    [-hw * 0.72, hh * 0.24],
    [hw * 0.72, hh * 0.24],
    [-hw * 0.66, -hh * 0.44],
    [hw * 0.66, -hh * 0.44]
  ];
  for (const [idx, [rx, ry]] of rivetPositions.entries()) {
    const rivet = makeMesh(`sconce_rivet_${idx + 1}`, rivetGeo, matBrass);
    rivet.position.set(rx, ry, L.plateD + 0.012 * L.S);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * L.S, 0.092 * L.S, 0.052 * L.S, 0.014 * L.S, 2, L.smooth));
  const wallBoss = markNamedPart(makeMesh('sconce_wall_boss', bossGeo, matIron));
  wallBoss.position.set(0, L.bossY, L.plateD + 0.018 * L.S);
  animGroup.add(wallBoss);
  bossGeo.dispose();

  const armPts = [
    [0, L.bossY, L.plateD * 0.5],
    [0, L.bossY - 0.015 * L.S, L.plateD + L.armReach * 0.26],
    [0, L.bossY - 0.048 * L.S, L.armReach * 0.56],
    [0, L.cupY - 0.042 * L.S, L.armReach * 0.84],
    [0, L.cupY, L.armReach]
  ];
  const armGeo = makeTaperedTube(armPts, [0.017 * L.S, 0.015 * L.S, 0.013 * L.S, 0.012 * L.S, 0.014 * L.S], lodSeg(18, 10), 6, {
    profile: 'rect', normalHint: [0, 1, 0], capEnds: true
  });
  const mainArm = markNamedPart(makeMesh('sconce_main_arm', armGeo, matIron));
  animGroup.add(mainArm);
  armGeo.dispose();

  const scrollPts = [
    [0, -hh * 0.58, L.plateD * 0.6],
    [0, -hh * 0.52, L.plateD + L.armReach * 0.28],
    [0, -hh * 0.30, L.armReach * 0.58],
    [0, L.bossY - 0.040 * L.S, L.armReach * 0.62],
    [0, L.bossY - 0.018 * L.S, L.armReach * 0.44]
  ];
  const scrollGeo = makeTaperedTube(scrollPts, [0.013 * L.S, 0.011 * L.S, 0.010 * L.S, 0.009 * L.S, 0.008 * L.S], lodSeg(18, 10), 6, {
    profile: 'rect', normalHint: [0, 1, 0], capEnds: true
  });
  const lowerScroll = markNamedPart(makeMesh('sconce_lower_scroll', scrollGeo, matIron));
  animGroup.add(lowerScroll);
  scrollGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * L.S, 0.036 * L.S, 0.026 * L.S, 0.006 * L.S, 1, L.smooth));
  const collar1 = makeMesh('sconce_arm_collar_1', collarGeo, matBrass);
  collar1.position.set(0, L.bossY - 0.044 * L.S, L.armReach * 0.56);
  animGroup.add(collar1);
  const collar2 = makeMesh('sconce_arm_collar_2', collarGeo, matBrass);
  collar2.position.set(0, L.cupY - 0.012 * L.S, L.armReach);
  animGroup.add(collar2);
  collarGeo.dispose();

  const buildCandleUnit = (prefix, cx, cy, cz, cupRad, cHeight, isHero) => {
    const cupGeo = makeLatheProfile([
      [0, 0],
      [cupRad * 0.36, 0.004 * L.S],
      [cupRad * 0.52, 0.016 * L.S],
      [cupRad * 0.96, 0.030 * L.S],
      [cupRad, 0.042 * L.S],
      [cupRad * 0.84, 0.044 * L.S],
      [cupRad * 0.72, 0.034 * L.S],
      [0, 0.032 * L.S]
    ], lodSeg(14, 10));
    const cupMesh = markNamedPart(makeMesh(`${prefix}_bobeche_cup`, cupGeo, matIron));
    cupMesh.position.set(cx, cy, cz);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const rimGeo = makeLatheProfile([
      [0, 0],
      [cupRad * 0.94, 0],
      [cupRad * 1.04, 0.008 * L.S],
      [cupRad * 0.92, 0.014 * L.S],
      [0, 0.014 * L.S]
    ], lodSeg(14, 10));
    const rimMesh = makeMesh(`${prefix}_drip_collar`, rimGeo, matBrass);
    rimMesh.position.set(cx, cy + 0.034 * L.S, cz);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const pendGeo = makeLatheProfile([
      [0, -0.056 * L.S],
      [0.012 * L.S, -0.034 * L.S],
      [0.016 * L.S, -0.016 * L.S],
      [0.010 * L.S, 0.004 * L.S],
      [0, 0.006 * L.S]
    ], lodSeg(10, 8));
    const pendMesh = makeMesh(`${prefix}_cup_pendant`, pendGeo, matBrass);
    pendMesh.position.set(cx, cy, cz);
    animGroup.add(pendMesh);
    pendGeo.dispose();

    const rWax = isHero ? L.rCandle : L.rCandle * 0.82;
    const waxBaseY = cy + 0.034 * L.S;
    const candleGeo = makeLatheProfile([
      [0, 0],
      [rWax * 1.06, 0],
      [rWax * 1.02, cHeight * 0.25],
      [rWax * 0.98, cHeight * 0.72],
      [rWax * 1.05, cHeight * 0.94],
      [rWax * 0.88, cHeight],
      [rWax * 0.55, cHeight * 0.96],
      [0, cHeight * 0.94]
    ], lodSeg(14, 10));
    const candleMesh = markNamedPart(makeMesh(`${prefix}_candle_wax`, candleGeo, matWax));
    candleMesh.position.set(cx, waxBaseY, cz);
    candleMesh.rotation.z = (rand() - 0.5) * 0.04;
    animGroup.add(candleMesh);
    candleGeo.dispose();

    const dripGeo = makeSmoothBlob(0.0085 * L.S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 0.72, scaleY: 2.3, scaleZ: 0.72, seed: isHero ? 11 : 23 });
    for (const [dIdx, ang] of [0.5, 2.6].entries()) {
      const drip = makeMesh(`${prefix}_wax_drip_${dIdx + 1}`, dripGeo, matWax);
      drip.position.set(cx + Math.cos(ang) * (rWax * 0.92), waxBaseY + cHeight * (0.76 - dIdx * 0.12), cz + Math.sin(ang) * (rWax * 0.92));
      animGroup.add(drip);
    }
    dripGeo.dispose();

    const wickGeo = makeLatheProfile([
      [0, 0],
      [0.0028 * L.S, 0],
      [0.0022 * L.S, 0.018 * L.S],
      [0, 0.020 * L.S]
    ], 6);
    const wickMesh = makeMesh(`${prefix}_candle_wick`, wickGeo, matWick);
    wickMesh.position.set(cx, waxBaseY + cHeight * 0.94, cz);
    animGroup.add(wickMesh);
    wickGeo.dispose();

    const flameBaseY = waxBaseY + cHeight + 0.012 * L.S;
    const flameHost = isHero
      ? markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [cx, flameBaseY, cz], {
          role: 'energy_core',
          kind: 'rigid_pivot',
          order: 'XYZ',
          axes: ['y'],
          idleMotion: { bobAmpMeters: 0.004, bobHz: 1.8 }
        }))
      : animGroup;

    const rFlame = (isHero ? 0.018 : 0.014) * L.S;
    const hFlame = (isHero ? 0.064 : 0.050) * L.S;
    const flameGeo = makeLatheProfile([
      [0, 0],
      [rFlame * 0.86, hFlame * 0.22],
      [rFlame, hFlame * 0.42],
      [rFlame * 0.62, hFlame * 0.72],
      [rFlame * 0.18, hFlame * 0.92],
      [0, hFlame]
    ], lodSeg(12, 8));
    const flameMesh = markNamedPart(makeMesh(`${prefix}_flame_core`, flameGeo, matFlame, false));
    if (!isHero) flameMesh.position.set(cx, flameBaseY, cz);
    flameHost.add(flameMesh);
    flameGeo.dispose();

    const haloGeo = makeLatheProfile([
      [0, -0.004 * L.S],
      [rFlame * 1.38, hFlame * 0.24],
      [rFlame * 1.48, hFlame * 0.46],
      [rFlame * 0.88, hFlame * 0.78],
      [0, hFlame * 1.18]
    ], lodSeg(12, 8));
    const haloMesh = makeMesh(`${prefix}_flame_halo`, haloGeo, matHalo, false);
    if (!isHero) haloMesh.position.set(cx, flameBaseY, cz);
    flameHost.add(haloMesh);
    haloGeo.dispose();

    return flameHost;
  };

  const corePivot = buildCandleUnit('sconce', 0, L.cupY, L.armReach, L.rCup, L.candleH, true);

  if (hasLanternCage) {
    const cageBaseY = L.cupY + 0.036 * L.S;
    const cageTopY = cageBaseY + L.cageH;

    const ringGeo = new THREE.TorusGeometry(L.rCage, 0.0085 * L.S, 8, 6);
    const baseRing = markNamedPart(makeMesh('sconce_cage_base_ring', ringGeo, matIron));
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.set(0, cageBaseY, L.armReach);
    animGroup.add(baseRing);

    const topRing = markNamedPart(makeMesh('sconce_cage_top_ring', ringGeo, matIron));
    topRing.rotation.x = Math.PI / 2;
    topRing.position.set(0, cageTopY, L.armReach);
    animGroup.add(topRing);
    ringGeo.dispose();

    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.013 * L.S, L.cageH + 0.014 * L.S, 0.013 * L.S, 0.003 * L.S, 1, L.smooth));
    const paneW = L.rCage * 0.84;
    const paneGeo = makeRoundedBox(paneW, L.cageH - 0.018 * L.S, 0.006 * L.S, 0.002 * L.S, 1, 2.4);

    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI) / 3;
      const mx = Math.cos(ang) * L.rCage;
      const mz = L.armReach + Math.sin(ang) * L.rCage;
      const mullion = makeMesh(`sconce_cage_mullion_${i + 1}`, mullionGeo, matIron);
      mullion.position.set(mx, cageBaseY + L.cageH * 0.5, mz);
      mullion.rotation.y = -ang;
      animGroup.add(mullion);

      const paneAng = ang + Math.PI / 6;
      const rPane = L.rCage * 0.845;
      const pane = makeMesh(`sconce_cage_glass_${i + 1}`, paneGeo, matGlass, false);
      pane.position.set(Math.cos(paneAng) * rPane, cageBaseY + L.cageH * 0.5, L.armReach + Math.sin(paneAng) * rPane);
      pane.rotation.y = Math.PI / 2 - paneAng;
      animGroup.add(pane);
    }
    mullionGeo.dispose();
    paneGeo.dispose();

    const hoodGeo = makeLatheProfile([
      [0, 0],
      [L.rCage * 1.18, 0],
      [L.rCage * 1.12, 0.022 * L.S],
      [L.rCage * 0.72, 0.072 * L.S],
      [L.rCage * 0.42, 0.118 * L.S],
      [L.rCage * 0.48, 0.134 * L.S],
      [L.rCage * 0.24, 0.162 * L.S],
      [0, 0.175 * L.S]
    ], 6);
    const hoodMesh = markNamedPart(makeMesh('sconce_lantern_hood', hoodGeo, matIron));
    hoodMesh.position.set(0, cageTopY - 0.006 * L.S, L.armReach);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const hoodFinialGeo = makeLatheProfile([
      [0, 0],
      [0.018 * L.S, 0],
      [0.022 * L.S, 0.016 * L.S],
      [0.010 * L.S, 0.044 * L.S],
      [0, 0.068 * L.S]
    ], lodSeg(10, 8));
    const hoodFinial = makeMesh('sconce_hood_finial', hoodFinialGeo, matBrass);
    hoodFinial.position.set(0, cageTopY + 0.164 * L.S, L.armReach);
    animGroup.add(hoodFinial);
    hoodFinialGeo.dispose();

    const hangRing = makeMesh('sconce_hood_ring', new THREE.TorusGeometry(0.022 * L.S, 0.005 * L.S, 6, 12), matBrass);
    hangRing.position.set(0, cageTopY + 0.236 * L.S, L.armReach);
    animGroup.add(hangRing);
  }

  if (candleCount === 'triple') {
    const sideCupY = L.cupY + 0.026 * L.S;
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const branchPts = [
        [0, L.bossY - 0.036 * L.S, L.armReach * 0.56],
        [sx * (L.branchX * 0.48), L.bossY - 0.056 * L.S, L.armReach * 0.64],
        [sx * (L.branchX * 0.88), sideCupY - 0.052 * L.S, L.branchZ * 0.92],
        [sx * L.branchX, sideCupY, L.branchZ]
      ];
      const branchGeo = makeTaperedTube(branchPts, [0.012 * L.S, 0.011 * L.S, 0.010 * L.S, 0.011 * L.S], lodSeg(14, 8), 6, {
        profile: 'rect', normalHint: [0, 1, 0], capEnds: true
      });
      const branchMesh = markNamedPart(makeMesh(`sconce_branch_arm_${sideTag}`, branchGeo, matIron));
      animGroup.add(branchMesh);
      branchGeo.dispose();

      buildCandleUnit(`sconce_side_${sideTag}`, sx * L.branchX, sideCupY, L.branchZ, L.rSideCup, L.sideCandleH, false);
    }
  }

  addSocket('flame_fx', corePivot, [0, 0.034 * L.S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('slot_1', animGroup, [0, L.cupTopY, L.armReach], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_sconce_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}