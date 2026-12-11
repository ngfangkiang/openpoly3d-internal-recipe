// Asset: saloon_swinging_doors | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m modular Wild West saloon doorway with double-action louvered batwing swinging doors,
// brass spring hinges, transom signboard, and optional oil lanterns.

export const meta = {
  id: 'saloon_swinging_doors',
  name: 'Saloon Swinging Doors',
  pack: 'modular_building_kit',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'double_swing_doors'],
  sceneTags: ['wild_west', 'saloon', 'doors', 'modular', 'tavern', 'wooden', 'western'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular wall mating face at X = -1.0m',
    snap_right: 'Right 2m modular wall mating face at X = +1.0m',
    wall_mount: 'Front header mount above saloon lintel for signage or hanging props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'frontier_oak',
      options: ['frontier_oak', 'redwood_tavern', 'sunbleached_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.6,
      max: 3.4,
      step: 0.2
    },
    louverCount: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 1
    },
    hasTransomLanterns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Frontier Oak Saloon',
      values: { colorway: 'frontier_oak', accentColor: '', wallHeight: 3.0, louverCount: 6, hasTransomLanterns: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Bare Timber Doorway',
      values: { colorway: 'sunbleached_pine', accentColor: '', wallHeight: 2.6, louverCount: 4, hasTransomLanterns: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Redwood Tavern Entry',
      values: { colorway: 'redwood_tavern', accentColor: '', wallHeight: 3.4, louverCount: 8, hasTransomLanterns: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Saloon',
      values: { colorway: 'frontier_oak', accentColor: '#FF9E2C', wallHeight: 3.0, louverCount: 7, hasTransomLanterns: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Inward-Swung Bare Saloon',
      values: { colorway: 'redwood_tavern', accentColor: '#FF6B35', wallHeight: 3.2, louverCount: 5, hasTransomLanterns: false, openAmount: -0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'saloon_bar_counter',
    'western_hitching_post',
    'frontier_porch_lantern',
    'saloon_piano_upright'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['frontier_oak', 'redwood_tavern', 'sunbleached_pine'], 'frontier_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
  const louverCount = clampInt(options.louverCount, 4, 8, 6);
  const hasTransomLanterns = options.hasTransomLanterns !== undefined ? Boolean(options.hasTransomLanterns) : true;
  const openAmount = clamp(options.openAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wallHeight, louverCount, hasTransomLanterns, openAmount, nightMode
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
    frontier_oak:     { wood: '#8F5E36', trim: '#5E3B20', door: '#A86E3E', brass: '#D4A24C', iron: '#3A404A', flame: '#FF9E2C', glass: '#FFE3B0' },
    redwood_tavern:   { wood: '#7A3E2A', trim: '#4D2418', door: '#944B32', brass: '#E2B14E', iron: '#323740', flame: '#FF8A2B', glass: '#FFD8A8' },
    sunbleached_pine: { wood: '#B39068', trim: '#785E42', door: '#C4A074', brass: '#C79B4B', iron: '#434952', flame: '#FFB347', glass: '#FFF0C8' }
  };
  const pal = PALETTES[colorway] || PALETTES.frontier_oak;
  const flameHex = resolveHex(accentColor, pal.flame);

  const wallW = 2.0;
  const wallD = 0.30;
  const corniceH = 0.22;
  const doorOpenW = 1.24;
  const doorOpenH = 2.08;
  const sidePierW = (wallW - doorOpenW) * 0.5;
  const pilasterW = 0.13;
  const headerH = wallHeight - corniceH - doorOpenH;
  const leafBotY = 0.42;
  const leafTopY = 1.78;
  const leafH = leafTopY - leafBotY;
  const leafThick = 0.056;
  const hingeInsetX = 0.032;
  const centerGap = 0.024;
  const leafW = doorOpenW * 0.5 - hingeInsetX - centerGap * 0.5;
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    wallW,
    wallH: wallHeight,
    wallD,
    dadoH: 0.56,
    corniceH,
    doorOpenW,
    doorOpenH,
    sidePierW,
    pilasterW,
    headerH,
    leafBotY,
    leafTopY,
    leafH,
    leafThick,
    hingeInsetX,
    centerGap,
    leafW,
    louverCount,
    hasTransomLanterns,
    smooth
  });

  const matWood = makeMat('mat_saloon_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, aoYRange: [0, L.wallH], microKind: 'wood'
  });
  const matTrim = makeMat('mat_saloon_trim', 'wood_natural', {
    color: pal.trim, roughness: 0.72, metalness: 0.03, aoYRange: [0, L.wallH], microKind: 'wood'
  });
  const matDoor = makeMat('mat_saloon_door', 'wood_natural', {
    color: pal.door, roughness: 0.66, metalness: 0.03, microKind: 'wood'
  });
  const matBrass = makeMat('mat_saloon_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matIron = makeMat('mat_saloon_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matGlass = makeMat('mat_saloon_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matFlame = makeMat('mat_saloon_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.28,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.frontier_oak;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_saloon_wood) matByName.mat_saloon_wood.color.set(p.wood);
    if (matByName.mat_saloon_trim) matByName.mat_saloon_trim.color.set(p.trim);
    if (matByName.mat_saloon_door) matByName.mat_saloon_door.color.set(p.door);
    if (matByName.mat_saloon_brass) matByName.mat_saloon_brass.color.set(p.brass);
    if (matByName.mat_saloon_iron) matByName.mat_saloon_iron.color.set(p.iron);
    if (matByName.mat_saloon_glass) matByName.mat_saloon_glass.color.set(p.glass);
    if (matByName.mat_saloon_flame) {
      matByName.mat_saloon_flame.color.set(fHex);
      setDayEmissive(matByName.mat_saloon_flame, fHex, 0.28);
      setNightEmissive(matByName.mat_saloon_flame, fHex, 1.55);
    }
  });

  // 1. Modular 2.000m Timber Wall Piers, Dados, Pilasters & Plank Siding
  const pierH = L.wallH - L.corniceH;
  const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
  const dadoOuterW = L.sidePierW - L.pilasterW - 0.008;
  const dadoGeo = makeRoundedBox(dadoOuterW, L.dadoH, L.wallD + 0.036, 0.010, 1, L.smooth);
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.doorOpenH, L.wallD + 0.052, 0.014, 1, L.smooth));
  const plankW = dadoOuterW - 0.018;
  const plankGeo = makeRoundedBox(plankW, 0.14, 0.018, 0.006, 1, L.smooth);
  const boltGeo = new THREE.SphereGeometry(0.012, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
    const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWood));
    pier.position.set(pierX, pierH * 0.5, 0);
    animGroup.add(pier);

    const dadoX = sgn * (L.doorOpenW * 0.5 + L.pilasterW + 0.002 + dadoOuterW * 0.5);
    const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
    dado.position.set(dadoX, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const pilasterX = sgn * (L.doorOpenW * 0.5 + L.pilasterW * 0.5);
    const pilaster = markNamedPart(makeMesh(`door_pilaster_${tag}`, pilasterGeo, matTrim));
    pilaster.position.set(pilasterX, L.doorOpenH * 0.5, 0);
    animGroup.add(pilaster);

    const railTrim = makeMesh(`wall_dado_cap_${tag}`, makeRoundedBox(dadoOuterW + 0.004, 0.048, L.wallD + 0.052, 0.008, 1, L.smooth), matTrim);
    railTrim.position.set(dadoX, L.dadoH + 0.024, 0);
    animGroup.add(railTrim);

    const plankRows = [0.86, 1.24, 1.62, 2.00];
    for (let pi = 0; pi < plankRows.length; pi++) {
      if (plankRows[pi] > pierH - 0.16) continue;
      for (const fz of [-1, 1]) {
        const plank = makeMesh(`wall_plank_${tag}_${fz > 0 ? 'f' : 'b'}_${pi + 1}`, plankGeo, matWood);
        plank.position.set(dadoX, plankRows[pi], fz * (L.wallD * 0.5 + 0.011));
        plank.rotation.z = (rand() - 0.5) * 0.018;
        animGroup.add(plank);
      }
    }

    for (const fz of [-1, 1]) {
      const boltTop = makeMesh(`pilaster_bolt_${tag}_${fz > 0 ? 'f' : 'b'}_t`, boltGeo, matIron);
      boltTop.position.set(pilasterX, L.doorOpenH - 0.12, fz * (L.wallD * 0.5 + 0.028));
      const boltBot = makeMesh(`pilaster_bolt_${tag}_${fz > 0 ? 'f' : 'b'}_b`, boltGeo, matIron);
      boltBot.position.set(pilasterX, 0.18, fz * (L.wallD * 0.5 + 0.028));
      animGroup.add(boltTop, boltBot);
    }
  }
  pierGeo.dispose();
  dadoGeo.dispose();
  pilasterGeo.dispose();
  plankGeo.dispose();

  // 2. Overhead Header, Lintel, Corner Corbels, Cornice & Transom Signage
  const headerGeo = makeRoundedBox(L.doorOpenW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
  const headerMesh = markNamedPart(makeMesh('wall_header', headerGeo, matWood));
  headerMesh.position.set(0, L.doorOpenH + L.headerH * 0.5, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const lintelW = L.doorOpenW + L.pilasterW * 2 + 0.04;
  const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(lintelW, 0.12, L.wallD + 0.068, 0.014, 1, L.smooth));
  const lintelMesh = markNamedPart(makeMesh('door_lintel', lintelGeo, matTrim));
  lintelMesh.position.set(0, L.doorOpenH + 0.06, 0);
  animGroup.add(lintelMesh);
  lintelGeo.dispose();

  const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.092, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
  const corniceMesh = markNamedPart(makeMesh('wall_cornice', corniceGeo, matTrim));
  corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const crownStripGeo = makeRoundedBox(L.wallW - 0.012, 0.044, L.wallD + 0.12, 0.008, 1, L.smooth);
  const crownStrip = makeMesh('wall_cornice_cap', crownStripGeo, matWood);
  crownStrip.position.set(0, L.wallH - 0.032, 0);
  animGroup.add(crownStrip);
  crownStripGeo.dispose();

  const corbelPts = [[0, 0], [0.16, 0], [0.16, -0.05], [0.06, -0.14], [0, -0.20]];
  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.088, 0.008, { axis: 'z', cornerRadius: 0.010, bevelSegments: 1 }));
  for (const sgn of [-1, 1]) {
    const corbel = makeMesh(`door_corbel_${sgn < 0 ? 'l' : 'r'}`, corbelGeo, matTrim);
    corbel.position.set(sgn * (L.doorOpenW * 0.5 - 0.004), L.doorOpenH - 0.004, 0);
    if (sgn > 0) corbel.rotation.y = Math.PI;
    animGroup.add(corbel);
  }
  corbelGeo.dispose();

  // Recessed transom window bay when header height allows
  if (L.headerH >= 0.54) {
    const transW = L.doorOpenW - 0.16;
    const transH = Math.min(0.32, L.headerH - 0.24);
    const transY = L.doorOpenH + 0.14 + transH * 0.5;
    const transFrameGeo = makeRecessedPanel(transW, transH, 0.064, 0.036, 0.044, 0.008, { upAxis: '+z' });
    const transFrame = markNamedPart(makeMesh('transom_frame_front', transFrameGeo, matTrim));
    transFrame.position.set(0, transY, L.wallD * 0.5 + 0.026);
    animGroup.add(transFrame);
    transFrameGeo.dispose();

    const transGlassGeo = makeRoundedBox(transW - 0.08, transH - 0.08, 0.016, 0.004, 1, 2.2);
    const transGlass = makeMesh('transom_glass_front', transGlassGeo, matGlass, false);
    transGlass.position.set(0, transY, L.wallD * 0.5 + 0.022);
    animGroup.add(transGlass);
    transGlassGeo.dispose();

    const mullionGeo = makeRoundedBox(0.024, transH - 0.07, 0.028, 0.004, 1, 2.4);
    for (const mx of [-transW * 0.22, 0, transW * 0.22]) {
      const mullion = makeMesh(`transom_mullion_${mx < 0 ? 'l' : mx > 0 ? 'r' : 'c'}`, mullionGeo, matTrim);
      mullion.position.set(mx, transY, L.wallD * 0.5 + 0.036);
      animGroup.add(mullion);
    }
    mullionGeo.dispose();
  }

  // Front SALOON signboard + 512px Western canvas decal
  const signW = 1.06;
  const signH = 0.24;
  const signY = L.headerH >= 0.54 ? L.wallH - L.corniceH - signH * 0.5 - 0.04 : L.doorOpenH + L.headerH * 0.5 + 0.03;
  const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.044, 0.010, 1, L.smooth));
  const signBoard = markNamedPart(makeMesh('saloon_signboard', signBoardGeo, matTrim));
  signBoard.position.set(0, signY, L.wallD * 0.5 + 0.042);
  animGroup.add(signBoard);
  signBoardGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_saloon_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2212';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#8C6226';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F7DF9E';
    ctx2d.font = 'bold 72px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SALOON', w * 0.5, h * 0.53, w - 72);
  }, { width: 512, height: 160, roughness: 0.48, metalness: 0.12 });
  mountSurfaceDecal('saloon_sign_text', signBoard, matSignDecal, [signW * 0.90, signH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Back-3/4 interior timber plaque + Western horseshoe emblem decal
  const backPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.18, 0.036, 0.008, 1, L.smooth));
  const backPlaque = makeMesh('saloon_back_plaque', backPlaqueGeo, matTrim);
  backPlaque.position.set(0, L.doorOpenH + Math.min(0.24, L.headerH * 0.52), -(L.wallD * 0.5 + 0.036));
  animGroup.add(backPlaque);
  backPlaqueGeo.dispose();

  const matBackDecal = makeCanvasDecal('mat_saloon_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#362012';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.54, h * 0.28, Math.PI * 0.85, Math.PI * 0.15, true);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F7DF9E';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EST. 1882', w * 0.5, h * 0.54, w - 60);
  }, { width: 256, height: 128, roughness: 0.50, metalness: 0.12 });
  mountSurfaceDecal('saloon_back_emblem', backPlaque, matBackDecal, [0.48, 0.14], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 3. Double-Action Batwing Swinging Doors (Zeroed Pivots + Offset Groups)
  const stileW = 0.088;
  const innerSpanW = L.leafW - stileW * 2;
  const midRailY = 0.56;
  const botRailH = 0.10;
  const midRailH = 0.092;
  const topCrownRise = 0.12;

  const outerStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.leafH, L.leafThick, 0.010, 2, L.smooth));
  const innerStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.leafH + topCrownRise * 0.72, L.leafThick, 0.010, 2, L.smooth));
  const botRailGeo = makeRoundedBox(innerSpanW + 0.016, botRailH, L.leafThick - 0.004, 0.008, 1, L.smooth);
  const midRailGeo = makeRoundedBox(innerSpanW + 0.016, midRailH, L.leafThick - 0.004, 0.008, 1, L.smooth);

  const lowerPanelH = midRailY - botRailH - midRailH * 0.5;
  const lowerCoreGeo = makeRoundedBox(innerSpanW + 0.012, lowerPanelH + 0.012, 0.028, 0.004, 1, L.smooth);
  const lowerRaisedGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW - 0.048, lowerPanelH - 0.056, 0.012, 0.005, 1, L.smooth));

  const louverSpanH = L.leafH - (midRailY + midRailH * 0.5) - 0.11;
  const louverGeo = makeRoundedBox(innerSpanW + 0.008, 0.014, 0.040, 0.004, 1, 2.4);

  const rBarrel = 0.019;
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.075], [rBarrel * 0.72, -0.075], [rBarrel, -0.058],
    [rBarrel, 0.058], [rBarrel * 0.72, 0.075], [0, 0.075]
  ], 12);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.046, 0.010, 0.004, 1, 2.8));
  const pushPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.076, 0.010, 0.005, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.008, 6, 5);

  const crownPts = [
    [0, 0],
    [innerSpanW * 0.35, -0.028],
    [innerSpanW * 0.72, 0.042],
    [innerSpanW, topCrownRise * 0.72],
    [innerSpanW, topCrownRise * 0.72 - 0.095],
    [innerSpanW * 0.68, -0.045],
    [innerSpanW * 0.32, -0.112],
    [0, -0.092]
  ];
  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, L.leafThick - 0.006, 0.008, {
    axis: 'z', cornerRadius: 0.012, bevelSegments: 1
  }));

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const dirX = -sgn;
    const hingeX = sgn * (L.doorOpenW * 0.5 - L.hingeInsetX);
    const openAngleY = sgn * openAmount * 1.35;

    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, L.leafBotY, 0], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-110, 110] },
      defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openAngleY, 0] });

    const outerStile = markNamedPart(makeMesh(`door_${tag}_outer_stile`, outerStileGeo, matDoor));
    outerStile.position.set(dirX * (stileW * 0.5), L.leafH * 0.5, 0);
    doorOff.add(outerStile);

    const innerStile = markNamedPart(makeMesh(`door_${tag}_inner_stile`, innerStileGeo, matDoor));
    innerStile.position.set(dirX * (L.leafW - stileW * 0.5), (L.leafH + topCrownRise * 0.72) * 0.5, 0);
    doorOff.add(innerStile);

    const midX = dirX * (L.leafW * 0.5);
    const botRail = makeMesh(`door_${tag}_bot_rail`, botRailGeo, matDoor);
    botRail.position.set(midX, botRailH * 0.5, 0);
    doorOff.add(botRail);

    const midRail = makeMesh(`door_${tag}_mid_rail`, midRailGeo, matDoor);
    midRail.position.set(midX, midRailY, 0);
    doorOff.add(midRail);

    const crownRail = markNamedPart(makeMesh(`door_${tag}_batwing_crown`, crownGeo, matDoor));
    crownRail.position.set(dirX * stileW, L.leafH, 0);
    if (dirX < 0) crownRail.rotation.y = Math.PI;
    doorOff.add(crownRail);

    const lowerPanelY = botRailH + lowerPanelH * 0.5;
    const lowerCore = makeMesh(`door_${tag}_lower_panel`, lowerCoreGeo, matTrim);
    lowerCore.position.set(midX, lowerPanelY, 0);
    doorOff.add(lowerCore);

    for (const fz of [-1, 1]) {
      const raised = makeMesh(`door_${tag}_raised_${fz > 0 ? 'f' : 'b'}`, lowerRaisedGeo, matDoor);
      raised.position.set(midX, lowerPanelY, fz * 0.017);
      doorOff.add(raised);
    }

    const louverStartY = midRailY + midRailH * 0.5 + 0.048;
    const louverStep = (louverSpanH - 0.06) / Math.max(1, L.louverCount - 1);
    for (let li = 0; li < L.louverCount; li++) {
      const slat = makeMesh(`door_${tag}_louver_${li + 1}`, louverGeo, matDoor);
      slat.position.set(midX, louverStartY + li * louverStep, 0);
      slat.rotation.x = 0.42;
      doorOff.add(slat);
    }

    // Brass double-action spring hinges + straps + rivets
    for (const [hi, hy] of [[1, 0.24], [2, L.leafH - 0.22]]) {
      const barrel = makeMesh(`door_${tag}_hinge_barrel_${hi}`, hingeBarrelGeo, matBrass);
      barrel.position.set(0, hy, 0);
      doorOff.add(barrel);

      for (const fz of [-1, 1]) {
        const strap = makeMesh(`door_${tag}_hinge_strap_${hi}_${fz > 0 ? 'f' : 'b'}`, hingeStrapGeo, matBrass);
        strap.position.set(dirX * 0.072, hy, fz * (L.leafThick * 0.5 + 0.007));
        doorOff.add(strap);

        const riv = makeMesh(`door_${tag}_hinge_rivet_${hi}_${fz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
        riv.position.set(dirX * 0.118, hy, fz * (L.leafThick * 0.5 + 0.012));
        doorOff.add(riv);
      }
    }

    // Brass push-plates on front & back of inner mid-rail
    for (const fz of [-1, 1]) {
      const plate = makeMesh(`door_${tag}_push_plate_${fz > 0 ? 'f' : 'b'}`, pushPlateGeo, matBrass);
      plate.position.set(dirX * (L.leafW - stileW * 0.95), midRailY, fz * (L.leafThick * 0.5 + 0.007));
      doorOff.add(plate);
    }
  }

  outerStileGeo.dispose();
  innerStileGeo.dispose();
  botRailGeo.dispose();
  midRailGeo.dispose();
  lowerCoreGeo.dispose();
  lowerRaisedGeo.dispose();
  louverGeo.dispose();
  hingeBarrelGeo.dispose();
  hingeStrapGeo.dispose();
  pushPlateGeo.dispose();
  crownGeo.dispose();
  rivetGeo.dispose();
  boltGeo.dispose();

  // 4. Optional Twin Brass Oil Lanterns & Western Star Finial
  if (L.hasTransomLanterns) {
    const lanternCapGeo = makeLatheProfile([
      [0, 0], [0.068, 0.004], [0.056, 0.036], [0.024, 0.064], [0.016, 0.082], [0, 0.088]
    ], 12);
    const lanternBaseGeo = makeLatheProfile([
      [0, -0.044], [0.036, -0.044], [0.058, -0.018], [0.052, 0.012], [0, 0.012]
    ], 12);
    const glassGeo = makeLatheProfile([
      [0, 0], [0.038, 0.004], [0.048, 0.048], [0.044, 0.105], [0.034, 0.128], [0, 0.130]
    ], 12);
    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.026, 0));
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.15, 0.024, 0.008, 1, 2.6));

    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      const lx = sgn * (L.doorOpenW * 0.5 + L.pilasterW * 0.5);
      const wallFrontZ = L.wallD * 0.5 + 0.026;
      const mountY = 1.76;
      const lanZ = wallFrontZ + 0.14;

      const backPlate = makeMesh(`lantern_plate_${tag}`, plateGeo, matIron);
      backPlate.position.set(lx, mountY, wallFrontZ + 0.010);
      animGroup.add(backPlate);

      makeStrutBetween(`lantern_arm_${tag}`, [lx, mountY + 0.05, wallFrontZ + 0.01], [lx, mountY + 0.08, lanZ], 0.011, matIron, {
        embed: 0.012, parent: animGroup
      });
      makeStrutBetween(`lantern_brace_${tag}`, [lx, mountY - 0.05, wallFrontZ + 0.01], [lx, mountY + 0.065, lanZ - 0.03], 0.009, matIron, {
        embed: 0.012, parent: animGroup
      });

      const lanBaseY = mountY - 0.11;
      const baseM = markNamedPart(makeMesh(`lantern_base_${tag}`, lanternBaseGeo, matBrass));
      baseM.position.set(lx, lanBaseY, lanZ);
      const glassM = makeMesh(`lantern_glass_${tag}`, glassGeo, matGlass, false);
      glassM.position.set(lx, lanBaseY + 0.008, lanZ);
      const capM = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matBrass);
      capM.position.set(lx, lanBaseY + 0.132, lanZ);
      const flameM = makeMesh(`lantern_flame_${tag}`, flameGeo, matFlame, false);
      flameM.position.set(lx, lanBaseY + 0.064, lanZ);
      flameM.scale.set(0.75, 1.35, 0.75);
      animGroup.add(baseM, glassM, capM, flameM);
    }

    lanternCapGeo.dispose();
    lanternBaseGeo.dispose();
    glassGeo.dispose();
    flameGeo.dispose();
    plateGeo.dispose();

    // Brass 5-point Western star medallion centered above the signboard
    const starPts = [];
    for (let si = 0; si < 10; si++) {
      const ang = (si * Math.PI) / 5 + Math.PI * 0.5;
      const rad = si % 2 === 0 ? 0.068 : 0.028;
      starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.022, 0.005, { axis: 'z', bevelSegments: 1 }));
    const starMesh = markNamedPart(makeMesh('saloon_brass_star', starGeo, matBrass));
    starMesh.position.set(0, L.wallH - L.corniceH * 0.5, L.wallD * 0.5 + 0.058);
    animGroup.add(starMesh);
    starGeo.dispose();
  }

  // 5. Modular 2m Snap Sockets & Pass-Through Architecture Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('wall_mount', animGroup, [0, L.doorOpenH + 0.12, L.wallD * 0.5 + 0.05], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_saloon_pier_l',
    type: 'box',
    parentNode: animGroup,
    center: [-(L.wallW * 0.5 - L.sidePierW * 0.5), L.wallH * 0.5, 0],
    halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.03],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_saloon_pier_r',
    type: 'box',
    parentNode: animGroup,
    center: [L.wallW * 0.5 - L.sidePierW * 0.5, L.wallH * 0.5, 0],
    halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.03],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_saloon_header',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.doorOpenH + (L.wallH - L.doorOpenH) * 0.5, 0],
    halfExtents: [L.doorOpenW * 0.5, (L.wallH - L.doorOpenH) * 0.5, L.wallD * 0.5 + 0.04],
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}