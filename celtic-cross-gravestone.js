// Asset: celtic_cross_gravestone | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Sculpted stylized Celtic High Cross monument with nimbus ring, stepped granite plinth,
// 512px carved interlace decals, asymmetric wrought-iron lantern, votive candles & moss.

export const meta = {
  id: 'celtic_cross_gravestone',
  name: 'Celtic Cross Gravestone',
  pack: 'victorian_gothic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_monument', 'night_glow_lantern', 'customizable_colorway'],
  sceneTags: ['graveyard', 'celtic', 'cross', 'gravestone', 'gothic', 'monument', 'stone', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front offering ledge at the foot of the gravestone for flowers, candles, or relics',
    top_stack: 'Crown finial of the Celtic cross for perched birds or status sigils',
    vfx_emitter: 'Central Celtic nimbus boss for spirit wisps or runic aura effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_granite',
      options: ['mossy_granite', 'weathered_slate', 'pale_limestone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crossHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.20,
      max: 1.95,
      step: 0.05
    },
    hasLanternAndFlora: {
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
      label: 'Mossy Granite High Cross',
      values: { colorway: 'mossy_granite', accentColor: '', crossHeight: 1.55, hasLanternAndFlora: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Headstone',
      values: { colorway: 'weathered_slate', accentColor: '', crossHeight: 1.20, hasLanternAndFlora: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Abbey Memorial',
      values: { colorway: 'pale_limestone', accentColor: '', crossHeight: 1.95, hasLanternAndFlora: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Vigil Cross',
      values: { colorway: 'weathered_slate', accentColor: '#00E5FF', crossHeight: 1.60, hasLanternAndFlora: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Weathered Monolith',
      values: { colorway: 'pale_limestone', accentColor: '#FF9E2C', crossHeight: 1.75, hasLanternAndFlora: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_wrought_iron_fence',
    'victorian_graveyard_lantern',
    'stone_gargoyle_pedestal',
    'weathered_crypt_mausoleum'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
    makeGroundFoliageClump, makeFoliageAlphaTexture,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_granite', 'weathered_slate', 'pale_limestone'], 'mossy_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crossHeight = clamp(options.crossHeight, 1.20, 1.95, 1.55);
  const hasLanternAndFlora = options.hasLanternAndFlora !== undefined ? Boolean(options.hasLanternAndFlora) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({ colorway, accentColor, crossHeight, hasLanternAndFlora, nightMode, scale: S });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    mossy_granite:   { stone: '#7C838C', stoneDark: '#58606A', moss: '#4C7F44', earth: '#564738', bronze: '#9E8354', iron: '#353B44', wax: '#EFE3C8', glow: '#FF9E2C' },
    weathered_slate: { stone: '#5F6976', stoneDark: '#414854', moss: '#3E6E52', earth: '#453D36', bronze: '#8C7A5B', iron: '#2A3038', wax: '#E6DEC8', glow: '#00E5FF' },
    pale_limestone:  { stone: '#B9B2A2', stoneDark: '#8C8577', moss: '#5C8A4B', earth: '#6A5844', bronze: '#B59254', iron: '#3D424B', wax: '#F7EFE0', glow: '#FFB84D' }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_granite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const curbW = 1.26 * S;
  const curbH = 0.13 * S;
  const curbD = 0.96 * S;
  const plinth1W = 0.92 * S;
  const plinth1H = 0.16 * S;
  const plinth1D = 0.64 * S;
  const plinth2W = 0.62 * S;
  const plinth2H = 0.15 * S;
  const plinth2D = 0.44 * S;
  const shaftW = 0.34 * S;
  const shaftH = crossHeight * S;
  const shaftD = 0.19 * S;
  const plinth1BotY = curbH - 0.015 * S;
  const plinth2BotY = plinth1BotY + plinth1H - 0.012 * S;
  const shaftBotY = plinth2BotY + plinth2H - 0.018 * S;
  const armCenterY = shaftBotY + shaftH * 0.72;
  const armSpanW = Math.min(0.96 * S, shaftH * 0.56);
  const armH = 0.24 * S;
  const armD = shaftD - 0.018 * S;
  const rNimbusOuter = Math.min(0.32 * S, shaftH * 0.205);
  const rNimbusInner = rNimbusOuter * 0.64;
  const nimbusD = shaftD - 0.036 * S;
  const crossTopY = shaftBotY + shaftH + 0.075 * S;

  const L = strictLayout({
    S,
    curbW, curbH, curbD,
    plinth1W, plinth1H, plinth1D,
    plinth2W, plinth2H, plinth2D,
    shaftW, shaftH, shaftD,
    plinth1BotY, plinth2BotY, shaftBotY,
    armCenterY, armSpanW, armH, armD,
    rNimbusOuter, rNimbusInner, nimbusD,
    crossTopY
  });

  const smoothVal = clamp(roleProfile?.smoothness, 2.25, 2.60, 2.45);
  const matStone = makeMat('mat_cross_stone', 'stone_mineral', { color: pal.stone, roughness: 0.89, metalness: 0.02, weathering: 'subtle' });
  const matStoneDark = makeMat('mat_cross_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.85, metalness: 0.03, weathering: 'subtle' });
  const matMoss = makeMat('mat_cross_moss', 'primary_surface', { color: pal.moss, roughness: 0.82, metalness: 0.02 });
  const matEarth = makeMat('mat_cross_earth', 'stone_mineral', { color: pal.earth, roughness: 0.92, metalness: 0.01 });
  const matBronze = makeMat('mat_cross_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
  const matIron = makeMat('mat_cross_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
  const matWax = makeMat('mat_cross_wax', 'secondary_trim', { color: pal.wax, roughness: 0.44, metalness: 0.02 });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.40, depthWrite: false
  });
  const matGlow = makeMat('mat_cross_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cross_stone) matByName.mat_cross_stone.color.set(p.stone);
    if (matByName.mat_cross_stone_dark) matByName.mat_cross_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_cross_moss) matByName.mat_cross_moss.color.set(p.moss);
    if (matByName.mat_cross_earth) matByName.mat_cross_earth.color.set(p.earth);
    if (matByName.mat_cross_bronze) matByName.mat_cross_bronze.color.set(p.bronze);
    if (matByName.mat_cross_iron) matByName.mat_cross_iron.color.set(p.iron);
    if (matByName.mat_cross_wax) matByName.mat_cross_wax.color.set(p.wax);
    if (matByName.mat_cross_glow) {
      matByName.mat_cross_glow.color.set(g);
      setDayEmissive(matByName.mat_cross_glow, g, 0.20);
      setNightEmissive(matByName.mat_cross_glow, g, 1.55);
    }
  });

  // ---- 1. Grounded Grave Curb, Earth Mound & Stepped Granite Plinth ----
  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, L.curbD, 0.032 * S, 2, smoothVal, 0.96));
  const curbMesh = markNamedPart(makeMesh('grave_stone_curb', curbGeo, matStoneDark));
  curbMesh.position.set(0, L.curbH * 0.5, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const moundGeo = makeSmoothBlob(0.46 * S, { wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.6, scaleX: 1.20, scaleY: 0.24, scaleZ: 0.88, seed: 19 });
  const moundMesh = makeMesh('grave_earth_mound', moundGeo, matEarth);
  moundMesh.position.set(0, L.curbH * 0.72, 0.03 * S);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.curbH + 0.036 * S, 0.14 * S, 0.024 * S, 2, smoothVal, 0.90));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const q = makeMesh(`curb_corner_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStone);
      q.position.set(sx * (L.curbW * 0.5 - 0.048 * S), (L.curbH + 0.036 * S) * 0.5, sz * (L.curbD * 0.5 - 0.048 * S));
      animGroup.add(q);
    }
  }
  quoinGeo.dispose();

  const plinth1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinth1W, L.plinth1H, L.plinth1D, 0.028 * S, 2, smoothVal, 0.92));
  const plinth1 = markNamedPart(makeMesh('plinth_tier_lower', plinth1Geo, matStone));
  plinth1.position.set(0, L.plinth1BotY + L.plinth1H * 0.5, -0.02 * S);
  animGroup.add(plinth1);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinth2W, L.plinth2H, L.plinth2D, 0.024 * S, 2, smoothVal, 0.88));
  const plinth2 = markNamedPart(makeMesh('plinth_tier_upper', plinth2Geo, matStoneDark));
  plinth2.position.set(0, L.plinth2BotY + L.plinth2H * 0.5, -0.02 * S);
  animGroup.add(plinth2);
  plinth2Geo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW + 0.09 * S, 0.055 * S, L.shaftD + 0.09 * S, 0.016 * S, 2, smoothVal, 0.90));
  const collarMesh = makeMesh('cross_socket_collar', collarGeo, matStone);
  collarMesh.position.set(0, L.shaftBotY + 0.026 * S, -0.02 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // ---- 2. Sculpted Celtic High Cross Shaft, Arms, Terminals & Nimbus Ring ----
  const crossZ = -0.02 * S;
  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.026 * S, 2, smoothVal, 0.84));
  const shaftMesh = markNamedPart(makeMesh('celtic_cross_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, crossZ);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armSpanW, L.armH, L.armD, 0.024 * S, 2, smoothVal));
  const armMesh = markNamedPart(makeMesh('celtic_cross_arms', armGeo, matStone));
  armMesh.position.set(0, L.armCenterY, crossZ);
  animGroup.add(armMesh);
  armGeo.dispose();

  const armCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.armH + 0.056 * S, L.armD + 0.028 * S, 0.020 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`cross_arm_cap_${sx > 0 ? 'l' : 'r'}`, armCapGeo, matStoneDark);
    cap.position.set(sx * (L.armSpanW * 0.5 + 0.022 * S), L.armCenterY, crossZ);
    animGroup.add(cap);
  }
  armCapGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-L.shaftW * 0.52, 0], [L.shaftW * 0.52, 0], [L.shaftW * 0.44, 0.058 * S], [0, 0.115 * S], [-L.shaftW * 0.44, 0.058 * S]],
    L.shaftD + 0.028 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const topCap = markNamedPart(makeMesh('cross_crown_cap', topCapGeo, matStoneDark));
  topCap.position.set(0, L.shaftBotY + L.shaftH - 0.016 * S, crossZ);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const ringSeg = 28;
  const outerRingPts = [];
  const innerRingPts = [];
  for (let i = 0; i < ringSeg; i++) {
    const a = (i / ringSeg) * Math.PI * 2;
    outerRingPts.push([Math.cos(a) * L.rNimbusOuter, Math.sin(a) * L.rNimbusOuter]);
    innerRingPts.push([Math.cos(-a) * L.rNimbusInner, Math.sin(-a) * L.rNimbusInner]);
  }
  const nimbusGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerRingPts, L.nimbusD, 0.014 * S, {
    axis: 'z', holes: [innerRingPts], bevelSegments: 2
  }));
  const nimbusMesh = markNamedPart(makeMesh('celtic_nimbus_ring', nimbusGeo, matStoneDark));
  nimbusMesh.position.set(0, L.armCenterY, crossZ);
  animGroup.add(nimbusMesh);
  nimbusGeo.dispose();

  const rMidRing = (L.rNimbusOuter + L.rNimbusInner) * 0.5;
  const quadBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.048 * S, L.nimbusD + 0.022 * S, 0.014 * S, 1, 2.5));
  for (let qi = 0; qi < 4; qi++) {
    const ang = (Math.PI * 0.25) + qi * (Math.PI * 0.5);
    const qb = makeMesh(`nimbus_quad_boss_${qi + 1}`, quadBossGeo, matBronze);
    qb.position.set(Math.cos(ang) * rMidRing, L.armCenterY + Math.sin(ang) * rMidRing, crossZ);
    qb.rotation.z = ang;
    animGroup.add(qb);
  }
  quadBossGeo.dispose();

  // ---- 3. Front & Back Rosette Bosses, Glowing Triquetra Core & 512px Interlace Decals ----
  const rBossRing = 0.088 * S;
  const bossFrameGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(rBossRing, 0.020 * S, 10, 20));
  for (const sz of [1, -1]) {
    const bf = makeMesh(`cross_center_rosette_${sz > 0 ? 'f' : 'b'}`, bossFrameGeo, matBronze);
    bf.position.set(0, L.armCenterY, crossZ + sz * (L.shaftD * 0.5 + 0.008 * S));
    animGroup.add(bf);
  }
  bossFrameGeo.dispose();

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const frontCore = markNamedPart(makeMesh('cross_rune_core_front', coreGeo, matGlow, false));
  frontCore.scale.set(1.0, 1.0, 0.48);
  frontCore.position.set(0, L.armCenterY, crossZ + L.shaftD * 0.5 + 0.012 * S);
  animGroup.add(frontCore);

  const backMedallion = makeMesh('cross_back_medallion', coreGeo, matStoneDark);
  backMedallion.scale.set(1.15, 1.15, 0.44);
  backMedallion.position.set(0, L.armCenterY, crossZ - (L.shaftD * 0.5 + 0.010 * S));
  animGroup.add(backMedallion);
  coreGeo.dispose();

  const matInterlaceFront = makeCanvasDecal('mat_celtic_interlace_front', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(42, 46, 54, 0.58)';
    ctx2d.fillRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#C9B99A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.strokeStyle = '#E0D4BE';
    ctx2d.lineWidth = 7;
    const cx = w * 0.5;
    for (let k = 0; k < 5; k++) {
      const cy = 96 + k * 78;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 56, cy - 26);
      ctx2d.quadraticCurveTo(cx, cy + 44, cx + 56, cy - 26);
      ctx2d.quadraticCurveTo(cx, cy - 52, cx - 56, cy + 26);
      ctx2d.quadraticCurveTo(cx, cy + 52, cx + 56, cy + 26);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#EFE6D5';
    ctx2d.font = 'bold 30px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ANNO MCCXL', cx, h - 48, w - 72);
  }, { width: 256, height: 512, roughness: 0.78, metalness: 0.06 });

  mountSurfaceDecal('cross_front_carving', shaftMesh, matInterlaceFront, [L.shaftW * 0.62, L.shaftH * 0.48], {
    face: '+z',
    offsetUV: [0, -L.shaftH * 0.14],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matInterlaceBack = makeCanvasDecal('mat_celtic_interlace_back', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8AEA0';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.strokeStyle = '#D5CCBC';
    ctx2d.lineWidth = 8;
    const cx = w * 0.5;
    for (let k = 0; k < 6; k++) {
      const cy = 84 + k * 66;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 34, 0, Math.PI * 2);
      ctx2d.stroke();
    }
  }, { width: 256, height: 512, roughness: 0.84, metalness: 0.04 });

  mountSurfaceDecal('cross_back_carving', shaftMesh, matInterlaceBack, [L.shaftW * 0.58, L.shaftH * 0.46], {
    face: '-z',
    offsetUV: [0, -L.shaftH * 0.14],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matPlinthPlaque = makeCanvasDecal('mat_plinth_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B3F46';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B59254';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8DEC8';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('REQUIESCAT', w * 0.5, h * 0.62, w - 56);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.30 });

  mountSurfaceDecal('plinth_front_epitaph', plinth1, matPlinthPlaque, [L.plinth1W * 0.54, L.plinth1H * 0.62], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // ---- 4. Hero Asymmetric Wrought-Iron Lantern, Votive Candles & Moss Flora ----
  if (hasLanternAndFlora) {
    const hookX = L.plinth1W * 0.37;
    const hookBaseY = L.plinth1BotY + L.plinth1H - 0.025 * S;
    const hookTopY = L.shaftBotY + L.shaftH * 0.52;
    const hookTipX = hookX + 0.16 * S;
    const hookTipZ = 0.14 * S;

    const hookPts = [
      [hookX, hookBaseY, 0.05 * S],
      [hookX, hookBaseY + (hookTopY - hookBaseY) * 0.45, 0.05 * S],
      [hookX + 0.02 * S, hookTopY - 0.04 * S, 0.07 * S],
      [hookX + 0.10 * S, hookTopY + 0.05 * S, 0.11 * S],
      [hookTipX, hookTopY - 0.02 * S, hookTipZ]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.022 * S, 0.018 * S, 0.016 * S, 0.015 * S, 0.012 * S], 18, 8);
    const hookMesh = markNamedPart(makeMesh('lantern_shepherd_hook', hookGeo, matIron));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const hookCollar = makeMesh('lantern_hook_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.042 * S, 0.08 * S, 0.012 * S, 1, 2.5)), matIron);
    hookCollar.position.set(hookX, hookBaseY + 0.016 * S, 0.05 * S);
    animGroup.add(hookCollar);

    const lanY = hookTopY - 0.19 * S;
    makeStrutBetween('lantern_hang_chain', [hookTipX, hookTopY - 0.02 * S, hookTipZ], [hookTipX, lanY + 0.095 * S, hookTipZ], 0.008 * S, matIron, { parent: animGroup, embed: 0.012 * S });

    const lanCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.072 * S, 0], [0.072 * S, 0], [0.036 * S, 0.052 * S], [-0.036 * S, 0.052 * S]],
      0.13 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }
    ));
    const lanCap = markNamedPart(makeMesh('gothic_lantern_cap', lanCapGeo, matIron));
    lanCap.position.set(hookTipX, lanY + 0.052 * S, hookTipZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBase = makeMesh('gothic_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.028 * S, 0.125 * S, 0.008 * S, 1, 2.6)), matIron);
    lanBase.position.set(hookTipX, lanY - 0.068 * S, hookTipZ);
    animGroup.add(lanBase);

    const lanGlass = makeMesh('gothic_lantern_glass', makeRoundedBox(0.096 * S, 0.115 * S, 0.096 * S, 0.010 * S, 1, 2.4), matGlass, false);
    lanGlass.position.set(hookTipX, lanY - 0.004 * S, hookTipZ);
    animGroup.add(lanGlass);

    const lanCore = makeMesh('gothic_lantern_flame', makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 3 }), matGlow, false);
    lanCore.position.set(hookTipX, lanY - 0.012 * S, hookTipZ);
    animGroup.add(lanCore);

    for (const cx of [-0.048 * S, 0.048 * S]) {
      for (const cz of [-0.048 * S, 0.048 * S]) {
        makeStrutBetween(
          `lantern_cage_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`,
          [hookTipX + cx, lanY - 0.064 * S, hookTipZ + cz],
          [hookTipX + cx, lanY + 0.056 * S, hookTipZ + cz],
          0.007 * S, matIron, { parent: animGroup, embed: 0.010 * S }
        );
      }
    }

    // Votive Candles on Right Plinth Step
    const plinth1TopY = L.plinth1BotY + L.plinth1H;
    const candleSpecs = [
      { id: 'votive_candle_tall', x: -L.plinth1W * 0.34, z: L.plinth1D * 0.22, rCandle: 0.032 * S, hCandle: 0.12 * S, tiltZ: 0.04 },
      { id: 'votive_candle_short', x: -L.plinth1W * 0.25, z: L.plinth1D * 0.30, rCandle: 0.026 * S, hCandle: 0.075 * S, tiltZ: -0.05 }
    ];
    for (const c of candleSpecs) {
      const cGeo = new THREE.CylinderGeometry(c.rCandle * 0.92, c.rCandle, c.hCandle, 10);
      const cMesh = makeMesh(c.id, cGeo, matWax);
      cMesh.position.set(c.x, plinth1TopY + c.hCandle * 0.5 - 0.008 * S, c.z);
      cMesh.rotation.z = c.tiltZ;
      animGroup.add(cMesh);
      cGeo.dispose();

      const fGeo = makeSmoothBlob(0.014 * S, { wSeg: 6, hSeg: 6, amp: 0.06, scaleX: 0.75, scaleY: 1.55, scaleZ: 0.75, seed: 5 });
      const fMesh = makeMesh(`${c.id}_flame`, fGeo, matGlow, false);
      fMesh.position.set(c.x - Math.sin(c.tiltZ) * c.hCandle * 0.5, plinth1TopY + c.hCandle + 0.008 * S, c.z);
      animGroup.add(fMesh);
      fGeo.dispose();
    }

    // Stylized Moss Cushions & Understory Ferns
    const mossSpecs = [
      { id: 'moss_arm_shoulder', pos: [-L.armSpanW * 0.28, L.armCenterY + L.armH * 0.44, crossZ + 0.02 * S], rMoss: 0.068 * S, sc: [1.35, 0.48, 0.92] },
      { id: 'moss_plinth_front', pos: [L.plinth2W * 0.36, L.plinth1BotY + L.plinth1H - 0.005 * S, L.plinth1D * 0.26], rMoss: 0.095 * S, sc: [1.30, 0.45, 1.05] },
      { id: 'moss_plinth_back', pos: [-L.plinth2W * 0.34, L.plinth1BotY + L.plinth1H - 0.005 * S, -L.plinth1D * 0.28], rMoss: 0.105 * S, sc: [1.35, 0.46, 0.95] },
      { id: 'moss_curb_rear', pos: [L.curbW * 0.30, L.curbH - 0.005 * S, -L.curbD * 0.34], rMoss: 0.115 * S, sc: [1.45, 0.42, 1.00] }
    ];
    for (let mi = 0; mi < mossSpecs.length; mi++) {
      const m = mossSpecs[mi];
      const mGeo = makeSmoothBlob(m.rMoss, { wSeg: 10, hSeg: 8, amp: 0.11, freq: 3.2, scaleX: m.sc[0], scaleY: m.sc[1], scaleZ: m.sc[2], seed: 31 + mi * 7 });
      const mMesh = makeMesh(m.id, mGeo, matMoss);
      mMesh.position.set(m.pos[0], m.pos[1], m.pos[2]);
      mMesh.rotation.y = (rand() - 0.5) * 0.8;
      animGroup.add(mMesh);
      mGeo.dispose();
    }

    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 128, baseColor: '#3B6E3A', tipColor: '#6EA854' });
    const matFern = makeMat('mat_grave_fern', 'primary_surface', {
      map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.80, metalness: 0.02, aoBottom: 0.48
    });
    for (const [fi, fx, fz, ry] of [
      [1, -L.curbW * 0.38, L.curbD * 0.30, 0.45],
      [2, L.curbW * 0.38, -L.curbD * 0.24, -1.15]
    ]) {
      const clump = makeGroundFoliageClump(`grave_fern_clump_${fi}`, matFern, { blades: 6, width: 0.11 * S, height: 0.20 * S, tiltDeg: 28 });
      clump.position.set(fx, L.curbH - 0.015 * S, fz);
      clump.rotation.y = ry;
      animGroup.add(clump);
    }

    // Weathered Flanking Cobblestones
    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.068 * S, 0)));
    for (const [pi, px, pz, sx, sy, sz] of [
      [1, -L.curbW * 0.26, L.curbD * 0.36, 1.3, 0.55, 1.0],
      [2, L.curbW * 0.18, L.curbD * 0.38, 1.0, 0.48, 0.9],
      [3, -L.curbW * 0.14, -L.curbD * 0.38, 1.2, 0.52, 1.1]
    ]) {
      const cobble = makeMesh(`grave_cobble_${pi}`, pebbleGeo, matStoneDark);
      cobble.scale.set(sx, sy, sz);
      cobble.position.set(px, L.curbH + 0.012 * S, pz);
      cobble.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI, (rand() - 0.5) * 0.18);
      animGroup.add(cobble);
    }
    pebbleGeo.dispose();
  }

  // ---- 5. Standard Sockets & Analytical Colliders ----
  addSocket('front_entry', animGroup, [0, L.curbH, L.curbD * 0.5 - 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.crossTopY, crossZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_emitter', animGroup, [0, L.armCenterY, crossZ + L.shaftD * 0.5 + 0.04 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addCollider({
    name: 'col_gravestone_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.curbH + L.plinth1H) * 0.5, 0],
    halfExtents: [L.curbW * 0.5, (L.curbH + L.plinth1H) * 0.5, L.curbD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_gravestone_cross',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.shaftBotY + L.shaftH * 0.5, crossZ],
    halfExtents: [L.armSpanW * 0.54, L.shaftH * 0.54, Math.max(L.shaftD, 0.24 * S) * 0.5],
    layer: 'architecture'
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