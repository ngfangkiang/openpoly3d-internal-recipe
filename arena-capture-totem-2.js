// Asset: arena_capture_totem | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Stylized arena capture objective totem with stepped stone plinth, recessed rune pillar,
// orbiting gyro-ring, floating energy crystal core, and optional capture banners & corner pylons.

export const meta = {
  id: 'arena_capture_totem',
  name: 'Arena Capture Totem',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.98,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'capture_objective', 'team_colorway', 'night_beacon'],
  sceneTags: ['arena', 'totem', 'capture', 'objective', 'gameplay', 'trigger', 'beacon', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Center of the floating capture crystal for team capture beams or status VFX',
    top_stack: 'Apex above the totem crown for overhead waypoint markers or floating icons',
    front_entry: 'Front ground approach edge for capture pad markers or interactive pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_gold',
      options: ['obsidian_gold', 'sandstone_azure', 'runic_crimson', 'ivory_jade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    totemHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 1.8,
      max: 3.2,
      step: 0.1
    },
    hasCaptureBanners: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pylonCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 0,
      max: 4,
      step: 2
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Arena Totem',
      values: { colorway: 'obsidian_gold', accentColor: '', totemHeight: 2.4, hasCaptureBanners: true, pylonCount: 4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Marker',
      values: { colorway: 'sandstone_azure', accentColor: '', totemHeight: 1.8, hasCaptureBanners: false, pylonCount: 0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Citadel Beacon',
      values: { colorway: 'ivory_jade', accentColor: '', totemHeight: 3.1, hasCaptureBanners: true, pylonCount: 4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Overcharge Totem',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', totemHeight: 2.5, hasCaptureBanners: true, pylonCount: 2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crimson War Obelisk',
      values: { colorway: 'runic_crimson', accentColor: '#FF3B6B', totemHeight: 2.1, hasCaptureBanners: false, pylonCount: 2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arena_capture_pad',
    'team_spawn_brazier',
    'arena_energy_barrier',
    'victory_trophy_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_gold', 'sandstone_azure', 'runic_crimson', 'ivory_jade'], 'obsidian_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const totemHeight = clamp(options.totemHeight, 1.8, 3.2, 2.4);
  const hasCaptureBanners = options.hasCaptureBanners !== undefined ? Boolean(options.hasCaptureBanners) : true;
  const pylonCountRaw = clampInt(options.pylonCount, 0, 4, 4);
  const pylonCount = pylonCountRaw >= 3 ? 4 : pylonCountRaw >= 1 ? 2 : 0;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, totemHeight, hasCaptureBanners, pylonCount, nightMode, scale: scaleVal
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
    obsidian_gold:   { stone: '#4E5562', trim: '#6B7485', iron: '#343A44', brass: '#D4A24C', cloth: '#2F6FD6', core: '#00E5FF' },
    sandstone_azure: { stone: '#C4A67A', trim: '#9E7F56', iron: '#434A54', brass: '#E0B252', cloth: '#247BA0', core: '#38D9FF' },
    runic_crimson:   { stone: '#58525B', trim: '#7A6F7E', iron: '#2F323B', brass: '#C98F42', cloth: '#C93B4B', core: '#FF3B6B' },
    ivory_jade:      { stone: '#D7D3C8', trim: '#A9A497', iron: '#3F4A48', brass: '#D6A84E', cloth: '#3B8C5A', core: '#34E89E' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const totalH = totemHeight * S;
  const plinthH1 = 0.14 * S;
  const plinthH2 = 0.12 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const rPlinth = 0.66 * S;
  const rTier = 0.48 * S;
  const shaftW = 0.44 * S;
  const shaftH = Math.max(0.82 * S, totalH * 0.48);
  const shaftMidY = plinthTopY + shaftH * 0.5 - 0.015 * S;
  const shaftTopY = plinthTopY + shaftH - 0.015 * S;
  const crownBaseH = 0.16 * S;
  const crownTopY = shaftTopY + crownBaseH + 0.56 * S;
  const coreY = shaftTopY + crownBaseH + 0.30 * S;
  const rCore = 0.155 * S;
  const rGyro = 0.31 * S;
  const rPylonDist = rPlinth + 0.24 * S;
  const L = strictLayout({
    S, totalH, plinthH1, plinthH2, plinthTopY,
    rPlinth, rTier, shaftW, shaftH, shaftMidY, shaftTopY,
    crownBaseH, crownTopY, coreY, rCore, rGyro, rPylonDist,
    hasCaptureBanners, pylonCount
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);
  const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_totem_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_totem_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_totem_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBanner = makeMat('mat_totem_banner', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matCore = makeMat('mat_totem_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.18,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matRune = makeMat('mat_totem_rune', 'emissive_core', {
    color: coreHex, roughness: 0.16, metalness: 0.12,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.25 : 0.24,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
    if (matByName.mat_totem_trim) matByName.mat_totem_trim.color.set(p.trim);
    if (matByName.mat_totem_iron) matByName.mat_totem_iron.color.set(p.iron);
    if (matByName.mat_totem_brass) matByName.mat_totem_brass.color.set(p.brass);
    if (matByName.mat_totem_banner) matByName.mat_totem_banner.color.set(p.cloth);
    if (matByName.mat_totem_core) {
      matByName.mat_totem_core.color.set(cHex);
      setDayEmissive(matByName.mat_totem_core, cHex, 0.38);
      setNightEmissive(matByName.mat_totem_core, cHex, 1.45);
    }
    if (matByName.mat_totem_rune) {
      matByName.mat_totem_rune.color.set(cHex);
      setDayEmissive(matByName.mat_totem_rune, cHex, 0.24);
      setNightEmissive(matByName.mat_totem_rune, cHex, 1.25);
    }
  });

  // 1. Primary Stepped Octagonal Plinth & Ground Capture Pad Wedges
  const octPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };
  const plinth1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rPlinth), L.plinthH1, 0.018 * S, {
    axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2
  }));
  const plinthBase = markNamedPart(makeMesh('totem_plinth_base', plinth1Geo, matStone));
  plinthBase.position.set(0, L.plinthH1 * 0.5, 0);
  animGroup.add(plinthBase);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rTier), L.plinthH2 + 0.016 * S, 0.016 * S, {
    axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2
  }));
  const plinthTier = markNamedPart(makeMesh('totem_plinth_tier', plinth2Geo, matTrim));
  plinthTier.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthTier);
  plinth2Geo.dispose();

  const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.044 * S, 0.16 * S, 0.010 * S, 2, smoothVal, 0.86));
  const runeStripGeo = makeRoundedBox(0.14 * S, 0.014 * S, 0.042 * S, 0.004 * S, 1, 2.4);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.plinthH1 + 0.026 * S, 0.11 * S, 0.014 * S, 2, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = i * (Math.PI * 0.5);
    const dirX = Math.sin(ang);
    const dirZ = Math.cos(ang);
    const wDist = L.rPlinth - 0.02 * S;
    const wedge = makeMesh(`totem_capture_wedge_${i + 1}`, wedgeGeo, matIron);
    wedge.position.set(dirX * wDist, 0.022 * S, dirZ * wDist);
    wedge.rotation.y = ang;
    animGroup.add(wedge);

    const rStrip = makeMesh(`totem_wedge_rune_${i + 1}`, runeStripGeo, matRune, false);
    rStrip.position.set(dirX * (wDist + 0.015 * S), 0.048 * S, dirZ * (wDist + 0.015 * S));
    rStrip.rotation.y = ang;
    animGroup.add(rStrip);

    const cAng = ang + Math.PI * 0.25;
    const cx = Math.sin(cAng) * (L.rPlinth * 0.88);
    const cz = Math.cos(cAng) * (L.rPlinth * 0.88);
    const clampMesh = makeMesh(`totem_plinth_clamp_${i + 1}`, clampGeo, matBrass);
    clampMesh.position.set(cx, (L.plinthH1 + 0.026 * S) * 0.5, cz);
    clampMesh.rotation.y = cAng;
    animGroup.add(clampMesh);

    const rv = makeMesh(`totem_clamp_rivet_${i + 1}`, rivetGeo, matIron);
    rv.position.set(Math.sin(cAng) * (L.rPlinth * 0.94), L.plinthH1 * 0.72, Math.cos(cAng) * (L.rPlinth * 0.94));
    animGroup.add(rv);
  }
  wedgeGeo.dispose();
  runeStripGeo.dispose();
  clampGeo.dispose();

  // 2. Monolithic Tapered Totem Shaft, Collars, Buttresses & 4-Face Recessed Rune Panels
  const shaftGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.036 * S, 2, smoothVal, 0.82)
  ));
  const shaftMesh = markNamedPart(makeMesh('totem_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.shaftMidY, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const collarBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 1.16, 0.095 * S, L.shaftW * 1.16, 0.018 * S, 2, 2.6, 0.94));
  const collarBot = markNamedPart(makeMesh('totem_collar_lower', collarBotGeo, matIron));
  collarBot.position.set(0, L.plinthTopY + 0.045 * S, 0);
  animGroup.add(collarBot);
  collarBotGeo.dispose();

  const collarTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 1.02, 0.088 * S, L.shaftW * 1.02, 0.016 * S, 2, 2.6, 1.08));
  const collarTop = markNamedPart(makeMesh('totem_collar_upper', collarTopGeo, matBrass));
  collarTop.position.set(0, L.shaftTopY - 0.03 * S, 0);
  animGroup.add(collarTop);
  collarTopGeo.dispose();

  // 4 Structural Buttress Struts anchoring shaft to plinth tier
  for (let i = 0; i < 4; i++) {
    const cAng = (i + 0.5) * (Math.PI * 0.5);
    const sx = Math.sin(cAng);
    const sz = Math.cos(cAng);
    makeStrutBetween(
      `totem_buttress_${i + 1}`,
      [sx * (L.rTier * 0.80), L.plinthTopY - 0.01 * S, sz * (L.rTier * 0.80)],
      [sx * (L.shaftW * 0.52), L.plinthTopY + L.shaftH * 0.44, sz * (L.shaftW * 0.52)],
      [0.044 * S, 0.030 * S],
      matIron,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 4 Cardinal Recessed Rune Panels (proud of tapered shaft so recess floor stays clear)
  const panelW = L.shaftW * 0.46;
  const panelH = L.shaftH * 0.58;
  const panelD = 0.044 * S;
  const shaftHalfAtMid = L.shaftW * 0.455;
  const runeBarGeo = makeRoundedBox(0.036 * S, panelH * 0.72, 0.016 * S, 0.005 * S, 1, 2.4);

  const faceConfigs = [
    { id: 'f', upAxis: '+z', pos: [0, L.shaftMidY, shaftHalfAtMid + panelD * 0.34], dims: [panelW, panelH, panelD], rPos: [0, L.shaftMidY, shaftHalfAtMid + panelD * 0.56], rotY: 0 },
    { id: 'b', upAxis: '-z', pos: [0, L.shaftMidY, -(shaftHalfAtMid + panelD * 0.34)], dims: [panelW, panelH, panelD], rPos: [0, L.shaftMidY, -(shaftHalfAtMid + panelD * 0.56)], rotY: Math.PI },
    { id: 'l', upAxis: '+x', pos: [shaftHalfAtMid + panelD * 0.34, L.shaftMidY, 0], dims: [panelD, panelH, panelW], rPos: [shaftHalfAtMid + panelD * 0.56, L.shaftMidY, 0], rotY: Math.PI * 0.5 },
    { id: 'r', upAxis: '-x', pos: [-(shaftHalfAtMid + panelD * 0.34), L.shaftMidY, 0], dims: [panelD, panelH, panelW], rPos: [-(shaftHalfAtMid + panelD * 0.56), L.shaftMidY, 0], rotY: -Math.PI * 0.5 }
  ];
  for (const fc of faceConfigs) {
    const rPanelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      fc.dims[0], fc.dims[1], fc.dims[2], 0.026 * S, panelD * 0.42, 0.006 * S, { upAxis: fc.upAxis }
    ));
    const rPanel = makeMesh(`totem_rune_panel_${fc.id}`, rPanelGeo, matTrim);
    rPanel.position.set(fc.pos[0], fc.pos[1], fc.pos[2]);
    animGroup.add(rPanel);
    rPanelGeo.dispose();

    const rBar = makeMesh(`totem_rune_core_${fc.id}`, runeBarGeo, matRune, false);
    rBar.position.set(fc.rPos[0], fc.rPos[1], fc.rPos[2]);
    rBar.rotation.y = fc.rotY;
    animGroup.add(rBar);
  }
  runeBarGeo.dispose();

  // Front & Back Circular Emblem Shield Bosses + Canvas Decals
  const bossRadius = 0.095 * S;
  const bossGeo = makeLatheProfile([
    [0, 0], [bossRadius, 0], [bossRadius, 0.018 * S], [bossRadius * 0.86, 0.028 * S], [0, 0.028 * S]
  ], 16);
  bossGeo.rotateX(Math.PI * 0.5);

  const matEmblemDecal = makeCanvasDecal('mat_totem_emblem_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#252B36';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = coreHex;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.28);
    ctx2d.lineTo(cx + w * 0.20, cy);
    ctx2d.lineTo(cx, cy + w * 0.28);
    ctx2d.lineTo(cx - w * 0.20, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('A1', cx, cy + 2, w * 0.44);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.32 });

  const bossY = L.plinthTopY + L.shaftH * 0.86;
  for (const [tag, sgn, faceName] of [['f', 1, '+z'], ['b', -1, '-z']]) {
    const boss = makeMesh(`totem_emblem_boss_${tag}`, bossGeo, matBrass);
    boss.position.set(0, bossY, sgn * (L.shaftW * 0.42));
    if (sgn < 0) boss.rotation.y = Math.PI;
    animGroup.add(boss);

    mountSurfaceDecal(`totem_emblem_decal_${tag}`, boss, matEmblemDecal, [bossRadius * 1.66, bossRadius * 1.66], {
      face: faceName,
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  bossGeo.dispose();

  // 3. Crown Cradle & 4 Sculpted Prongs
  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.shaftW * 0.62), L.crownBaseH, 0.016 * S, {
    axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const crownMesh = markNamedPart(makeMesh('totem_crown_base', crownGeo, matStone));
  crownMesh.position.set(0, L.shaftTopY + L.crownBaseH * 0.5 - 0.01 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const prongPts = [
    [-0.042 * S, 0], [0.052 * S, 0], [0.078 * S, 0.16 * S],
    [0.036 * S, 0.42 * S], [-0.014 * S, 0.46 * S], [-0.046 * S, 0.24 * S]
  ];
  const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, 0.072 * S, 0.010 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const prongTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.064 * S, 0.052 * S, 0.010 * S, 1, 2.6, 0.62));

  for (let i = 0; i < 4; i++) {
    const cAng = (i + 0.5) * (Math.PI * 0.5);
    const prDist = L.shaftW * 0.48;
    const prong = makeMesh(`totem_crown_prong_${i + 1}`, prongGeo, matIron);
    prong.position.set(Math.sin(cAng) * prDist, L.shaftTopY + L.crownBaseH - 0.025 * S, Math.cos(cAng) * prDist);
    prong.rotation.y = cAng;
    animGroup.add(prong);

    const tip = makeMesh(`totem_prong_cap_${i + 1}`, prongTipGeo, matBrass);
    tip.position.set(Math.sin(cAng) * (prDist + 0.028 * S), L.shaftTopY + L.crownBaseH + 0.41 * S, Math.cos(cAng) * (prDist + 0.028 * S));
    tip.rotation.y = cAng;
    animGroup.add(tip);
  }
  prongGeo.dispose();
  prongTipGeo.dispose();

  // 4. Floating Energy Core Pivot & Orbiting Gyro Capture Ring Pivot (Zeroed Rest Pose)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.035 * S, bobHz: 0.8 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeLatheProfile([
      [0, -L.rCore * 1.65],
      [L.rCore * 0.72, -L.rCore * 0.45],
      [L.rCore, 0.02 * S],
      [L.rCore * 0.68, L.rCore * 0.65],
      [0, L.rCore * 1.75]
    ], 6)
  ));
  const coreCrystal = markNamedPart(makeMesh('totem_core_crystal', crystalGeo, matCore, false));
  coreCrystal.userData.allowFloat = true;
  corePivot.add(coreCrystal);
  crystalGeo.dispose();

  const coreBandGeo = new THREE.TorusGeometry(L.rCore * 1.04, 0.016 * S, 8, 18);
  coreBandGeo.rotateX(Math.PI * 0.5);
  const coreBand = makeMesh('totem_core_equator_band', coreBandGeo, matBrass);
  coreBand.userData.allowFloat = true;
  corePivot.add(coreBand);
  coreBandGeo.dispose();

  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: -24, spinAxis: 'y' }
  }));
  const ringTiltOffset = makeOffsetGroup(ringOuterPivot, 'ring_tilt_offset', { rot: [0.30, 0, 0.22] });

  const gyroRingGeo = new THREE.TorusGeometry(L.rGyro, 0.022 * S, 10, 28);
  gyroRingGeo.rotateX(Math.PI * 0.5);
  const gyroRing = markNamedPart(makeMesh('totem_capture_ring', gyroRingGeo, matBrass));
  gyroRing.userData.allowFloat = true;
  ringTiltOffset.add(gyroRing);
  gyroRingGeo.dispose();

  const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const a = i * (Math.PI * 0.5);
    const pip = makeMesh(`totem_ring_pip_${i + 1}`, pipGeo, matRune, false);
    pip.position.set(Math.cos(a) * L.rGyro, 0, Math.sin(a) * L.rGyro);
    pip.userData.allowFloat = true;
    ringTiltOffset.add(pip);
  }
  pipGeo.dispose();

  // 5. Optional Capture Banners (Structure Knob: Adds/Removes Meshes + Hero Asymmetry)
  if (hasCaptureBanners) {
    const armY = L.shaftTopY - 0.14 * S;
    const armOutX = L.shaftW * 0.5 + 0.34 * S;
    const bannerW = 0.24 * S;
    const bannerH = Math.min(0.68 * S, L.shaftH * 0.56);
    const bannerGeo = makeSubdividedSheet(bannerW, bannerH, 0.012 * S, {
      segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
      curveZ: 0.032 * S, pleatAmp: 0.010 * S, pleatCount: 2, centered: false
    });
    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      makeStrutBetween(
        `totem_banner_arm_${sideTag}`,
        [sx * (L.shaftW * 0.34), armY, 0],
        [sx * armOutX, armY + 0.04 * S, 0],
        [0.022 * S, 0.018 * S],
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `totem_banner_brace_${sideTag}`,
        [sx * (L.shaftW * 0.38), armY - 0.18 * S, 0],
        [sx * (armOutX - 0.09 * S), armY + 0.02 * S, 0],
        0.014 * S,
        matBrass,
        { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
      );

      const finial = makeMesh(`totem_banner_finial_${sideTag}`, finialGeo, matBrass);
      finial.position.set(sx * (armOutX + 0.022 * S), armY + 0.042 * S, 0);
      animGroup.add(finial);

      const banner = markNamedPart(makeMesh(`totem_banner_cloth_${sideTag}`, bannerGeo, matBanner));
      banner.position.set(sx * (armOutX - 0.14 * S), armY + 0.01 * S, 0);
      banner.rotation.z = sx * (0.04 + (rand() - 0.5) * 0.03);
      animGroup.add(banner);
    }
    bannerGeo.dispose();
    finialGeo.dispose();

    // Subtle asymmetric heraldic horn/crest bracket on left upper crown for memorable silhouette
    makeStrutBetween(
      'totem_herald_horn',
      [L.shaftW * 0.40, L.shaftTopY + 0.08 * S, -0.06 * S],
      [L.shaftW * 0.72, L.shaftTopY + 0.28 * S, -0.14 * S],
      [0.024 * S, 0.012 * S],
      matBrass,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 6. Optional Perimeter Capture Pylons (Structure Knob: 0, 2, or 4 Corner Bollards)
  if (pylonCount > 0) {
    const pylonH = 0.42 * S;
    const pylonGeo = bakeConvexEdgeHighlight(makeFaceted(
      makeRoundedBox(0.14 * S, pylonH, 0.14 * S, 0.018 * S, 1, 2.5, 0.76)
    ));
    const pylonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.055 * S, 0.13 * S, 0.012 * S, 1, 2.6, 0.85));
    const pylonOrbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));

    const pylonAngles = pylonCount === 2
      ? [Math.PI * 0.5, -Math.PI * 0.5]
      : [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];

    for (let i = 0; i < pylonAngles.length; i++) {
      const a = pylonAngles[i];
      const px = Math.sin(a) * L.rPylonDist;
      const pz = Math.cos(a) * L.rPylonDist;

      const pylon = makeMesh(`totem_pylon_${i + 1}`, pylonGeo, matStone);
      pylon.position.set(px, pylonH * 0.5, pz);
      pylon.rotation.y = a;
      animGroup.add(pylon);

      const cap = makeMesh(`totem_pylon_cap_${i + 1}`, pylonCapGeo, matBrass);
      cap.position.set(px, pylonH + 0.018 * S, pz);
      cap.rotation.y = a;
      animGroup.add(cap);

      const orb = makeMesh(`totem_pylon_orb_${i + 1}`, pylonOrbGeo, matRune, false);
      orb.position.set(px, pylonH + 0.088 * S, pz);
      animGroup.add(orb);

      makeStrutBetween(
        `totem_pylon_conduit_${i + 1}`,
        [Math.sin(a) * (L.rPlinth * 0.86), 0.048 * S, Math.cos(a) * (L.rPlinth * 0.86)],
        [px, 0.048 * S, pz],
        0.028 * S,
        matIron,
        { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
      );
    }
    pylonGeo.dispose();
    pylonCapGeo.dispose();
    pylonOrbGeo.dispose();
  }
  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.crownTopY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_totem_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthTopY * 0.5, 0],
    halfExtents: [L.rPlinth, L.plinthTopY * 0.5, L.rPlinth],
    layer: 'prop'
  });
  addCollider({
    name: 'col_totem_pillar',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthTopY + (L.crownTopY - L.plinthTopY) * 0.5, 0],
    halfExtents: [L.shaftW * 0.68, (L.crownTopY - L.plinthTopY) * 0.5, L.shaftW * 0.68],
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