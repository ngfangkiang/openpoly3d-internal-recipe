// Asset: museum_brochure_rack | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Royal curator museum brochure display rack with sloped acrylic tiers, pull-out reserve drawer, and gallery picture light.

export const meta = {
  id: 'museum_brochure_rack',
  name: 'Museum Brochure Rack',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_drawer', 'display_fixture', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'brochure', 'rack', 'display', 'furniture', 'information', 'lobby'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower reserve storage drawer for extra brochure bundles or gallery maps',
    slot_1: 'Top brochure display tier for featured exhibition guides',
    slot_2: 'Middle brochure display tier for gallery floor plans',
    top_stack: 'Pedestal ledge in front of lower tier for small audio-guide dock or tabletop card'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_mahogany',
      options: ['royal_mahogany', 'limestone_bronze', 'gallery_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.04,
      step: 0.06
    },
    pocketTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasHeaderSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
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
      label: 'Royal Mahogany Rack',
      values: { colorway: 'royal_mahogany', accentColor: '', widthSpan: 0.78, pocketTiers: 3, hasHeaderSign: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Two-Tier Stand',
      values: { colorway: 'limestone_bronze', accentColor: '', widthSpan: 0.58, pocketTiers: 2, hasHeaderSign: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Four-Tier Lobby Rack',
      values: { colorway: 'gallery_ebony', accentColor: '', widthSpan: 1.04, pocketTiers: 4, hasHeaderSign: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Evening Gallery Display',
      values: { colorway: 'royal_mahogany', accentColor: '#FF9E2C', widthSpan: 0.84, pocketTiers: 3, hasHeaderSign: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Low-Profile Stand',
      values: { colorway: 'limestone_bronze', accentColor: '#2F6FD6', widthSpan: 0.90, pocketTiers: 4, hasHeaderSign: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'museum_vitrine_case',
    'gallery_velvet_stanchion',
    'museum_audio_guide_dock',
    'gallery_curator_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_mahogany', 'limestone_bronze', 'gallery_ebony'], 'royal_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.58, 1.04, 0.78);
  const pocketTiers = clampInt(options.pocketTiers, 2, 4, 3);
  const hasHeaderSign = options.hasHeaderSign !== undefined ? Boolean(options.hasHeaderSign) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, widthSpan, pocketTiers, hasHeaderSign, openAmount, nightMode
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
    royal_mahogany:   { wood: '#6E3B26', trim: '#D4A24C', dark: '#3A322E', velvet: '#7D2432', glow: '#FF9E2C', paperA: '#FFF6E5', paperB: '#2F6FD6', paperC: '#C93B4B' },
    limestone_bronze: { wood: '#C9BDA8', trim: '#B3884D', dark: '#46413C', velvet: '#2E5A4C', glow: '#FFE29A', paperA: '#F5EFE2', paperB: '#3B8C5A', paperC: '#D47B3A' },
    gallery_ebony:    { wood: '#353A42', trim: '#D8B25C', dark: '#20242A', velvet: '#2D3E63', glow: '#FFD07B', paperA: '#EEF3F8', paperB: '#C93B4B', paperC: '#2F6FD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const rackW = widthSpan;
  const baseD = 0.44;
  const footH = 0.052;
  const plinthH = 0.044;
  const cabinetH = 0.42;
  const deckH = 0.034;
  const cabinetBaseY = footH + plinthH;
  const deckY = cabinetBaseY + cabinetH + deckH;
  const tierStepY = 0.22;
  const boardTiltRad = 0.20;
  const boardH = pocketTiers * tierStepY + 0.14;
  const boardTopY = deckY + boardH * Math.cos(boardTiltRad);
  const boardBotZ = 0.04;
  const boardTopZ = boardBotZ - boardH * Math.sin(boardTiltRad);
  const cheekThick = 0.036;
  const innerW = rackW - cheekThick * 2;
  const drawerW = rackW - 0.12;
  const drawerH = cabinetH - 0.12;
  const drawerD = baseD - 0.08;
  const drawerStroke = 0.26;
  const drawerCenterY = cabinetBaseY + cabinetH * 0.5;
  const colCount = widthSpan >= 0.94 ? 4 : (widthSpan >= 0.72 ? 3 : 2);
  const headerPostH = 0.10;
  const headerW = rackW * 0.88;
  const headerH = 0.20;
  const headerD = 0.042;
  const headerCenterY = boardTopY + headerPostH + headerH * 0.5 - 0.01;
  const headerZ = boardTopZ + 0.005;

  const L = strictLayout({
    sm, rackW, baseD, footH, plinthH, cabinetH, deckH, cabinetBaseY, deckY,
    tierStepY, boardTiltRad, boardH, boardTopY, boardBotZ, boardTopZ,
    cheekThick, innerW, drawerW, drawerH, drawerD, drawerStroke, drawerCenterY,
    colCount, headerPostH, headerW, headerH, headerD, headerCenterY, headerZ
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_rack_bronze', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
  });
  const matVelvet = makeMat('mat_rack_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPaperA = makeMat('mat_brochure_cream', 'primary_surface', {
    color: pal.paperA, roughness: 0.56, metalness: 0.0
  });
  const matPaperB = makeMat('mat_brochure_blue', 'secondary_trim', {
    color: pal.paperB, roughness: 0.54, metalness: 0.0
  });
  const matPaperC = makeMat('mat_brochure_crimson', 'cloth_accent', {
    color: pal.paperC, roughness: 0.54, metalness: 0.0
  });
  const matGlass = makeMat('mat_acrylic_guard', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_gallery_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matHeaderDecal = makeCanvasDecal('mat_museum_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E1B18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#8F6F36';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GALLERY GUIDES', w * 0.5, h * 0.42, w - 72);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '600 22px sans-serif';
    ctx2d.fillText('MAPS  •  EXHIBITIONS  •  AUDIO TOURS', w * 0.5, h * 0.72, w - 80);
  }, { width: 512, height: 192, roughness: 0.34, metalness: 0.14 });

  const matBrochureDecalA = makeCanvasDecal('mat_brochure_cover_a', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF3E3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#7D2432';
    ctx2d.fillRect(0, 0, w, h * 0.36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.56, w * 0.24, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FAF3E3';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MUSEUM', w * 0.5, h * 0.22, w - 28);
    ctx2d.fillStyle = '#2A2520';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('FLOOR MAP', w * 0.5, h * 0.88, w - 28);
  }, { width: 192, height: 256, roughness: 0.48, metalness: 0.04 });

  const matBrochureDecalB = makeCanvasDecal('mat_brochure_cover_b', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#204A87';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6C26B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.fillRect(28, h * 0.34, w - 56, h * 0.34);
    ctx2d.fillStyle = '#E6C26B';
    ctx2d.font = 'bold 22px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ANCIENT', w * 0.5, h * 0.22, w - 36);
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('COLLECTION', w * 0.5, h * 0.84, w - 36);
  }, { width: 192, height: 256, roughness: 0.48, metalness: 0.04 });

  const matBrochureDecalC = makeCanvasDecal('mat_brochure_cover_c', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2D5A48';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8B858';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.30);
    ctx2d.lineTo(w * 0.78, h * 0.68);
    ctx2d.lineTo(w * 0.22, h * 0.68);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AUDIO', w * 0.5, h * 0.20, w - 32);
    ctx2d.fillText('TOUR', w * 0.5, h * 0.85, w - 32);
  }, { width: 192, height: 256, roughness: 0.48, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.trim);
    if (matByName.mat_rack_bronze) matByName.mat_rack_bronze.color.set(p.dark);
    if (matByName.mat_rack_velvet) matByName.mat_rack_velvet.color.set(p.velvet);
    if (matByName.mat_brochure_cream) matByName.mat_brochure_cream.color.set(p.paperA);
    if (matByName.mat_brochure_blue) matByName.mat_brochure_blue.color.set(p.paperB);
    if (matByName.mat_brochure_crimson) matByName.mat_brochure_crimson.color.set(p.paperC);
    if (matByName.mat_gallery_lamp_glow) {
      matByName.mat_gallery_lamp_glow.color.set(g);
      setDayEmissive(matByName.mat_gallery_lamp_glow, g, 0.16);
      setNightEmissive(matByName.mat_gallery_lamp_glow, g, 1.45);
    }
  });

  // --- 1. Base Pedestal Cabinet, Turned Feet & Rear Service Panel ---
  const footGeo = makeLatheProfile([
    [0, 0], [0.024, 0], [0.028, 0.012], [0.020, 0.028], [0.032, L.footH + 0.012], [0, L.footH + 0.012]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.rackW * 0.5 - 0.055), 0, sz * (L.baseD * 0.5 - 0.055));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthMesh = markNamedPart(makeMesh('rack_plinth_base',
    bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.032, L.plinthH, L.baseD + 0.032, 0.012, 2, L.sm)), matDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const cabinetBody = markNamedPart(makeMesh('rack_cabinet_body',
    makeRecessedPanel(L.rackW, L.cabinetH, L.baseD, 0.054, L.baseD * 0.82, 0.012, { upAxis: '+z' }), matWood));
  cabinetBody.position.set(0, L.cabinetBaseY + L.cabinetH * 0.5, 0);
  animGroup.add(cabinetBody);

  const sidePanelGeo = makeRecessedPanel(0.018, L.cabinetH - 0.08, L.baseD - 0.08, 0.024, 0.008, 0.004, { upAxis: '+x' });
  const sidePanelL = makeMesh('rack_cabinet_wainscot_l', sidePanelGeo, matWood);
  sidePanelL.position.set(L.rackW * 0.5 + 0.003, L.cabinetBaseY + L.cabinetH * 0.5, 0);
  const sidePanelGeoR = makeRecessedPanel(0.018, L.cabinetH - 0.08, L.baseD - 0.08, 0.024, 0.008, 0.004, { upAxis: '-x' });
  const sidePanelR = makeMesh('rack_cabinet_wainscot_r', sidePanelGeoR, matWood);
  sidePanelR.position.set(-L.rackW * 0.5 - 0.003, L.cabinetBaseY + L.cabinetH * 0.5, 0);
  animGroup.add(sidePanelL, sidePanelR);
  sidePanelGeo.dispose(); sidePanelGeoR.dispose();

  const rearPanel = markNamedPart(makeMesh('rack_rear_service_panel',
    makeRecessedPanel(L.rackW - 0.08, L.cabinetH - 0.07, 0.020, 0.028, 0.010, 0.005, { upAxis: '+z' }), matWood));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.cabinetBaseY + L.cabinetH * 0.5, -L.baseD * 0.5 - 0.004);
  animGroup.add(rearPanel);

  const louverGeo = makeRoundedBox(L.rackW * 0.52, 0.016, 0.014, 0.004, 1, 2.6);
  for (let i = 0; i < 3; i++) {
    const louver = makeMesh(`rack_rear_louver_${i + 1}`, louverGeo, matDark);
    louver.position.set(0, L.cabinetBaseY + 0.13 + i * 0.048, -L.baseD * 0.5 - 0.010);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const rearPlate = makeMesh('rack_rear_inventory_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.044, 0.010, 0.003, 1, 2.8)), matTrim);
  rearPlate.position.set(0, L.cabinetBaseY + L.cabinetH - 0.085, -L.baseD * 0.5 - 0.012);
  animGroup.add(rearPlate);

  const deckCap = markNamedPart(makeMesh('rack_cabinet_deck',
    bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.036, L.deckH, L.baseD + 0.034, 0.011, 2, L.sm)), matWood));
  deckCap.position.set(0, L.cabinetBaseY + L.cabinetH + L.deckH * 0.5, 0);
  animGroup.add(deckCap);

  const deckTrimBand = makeMesh('rack_deck_brass_trim',
    bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.042, 0.012, L.baseD + 0.040, 0.004, 1, 2.8)), matTrim);
  deckTrimBand.position.set(0, L.cabinetBaseY + L.cabinetH + 0.004, 0);
  animGroup.add(deckTrimBand);

  // --- 2. Articulated Reserve Brochure Storage Drawer (`prismatic_slide`) ---
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_storage_pivot', animGroup, [0, L.drawerCenterY, L.baseD * 0.5 - 0.014], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh('rack_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020, L.drawerH * 0.78, 0.005, { upAxis: '+y' }), matWood));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerLiner = makeMesh('rack_drawer_velvet_liner',
    makeRoundedBox(L.drawerW - 0.048, 0.012, L.drawerD - 0.048, 0.003, 1, 2.5), matVelvet);
  drawerLiner.position.set(0, -L.drawerH * 0.34, -L.drawerD * 0.5);
  const drawerFront = markNamedPart(makeMesh('rack_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022, L.drawerH + 0.018, 0.024, 0.007, 2, L.sm)), matWood));
  drawerFront.position.set(0, 0, 0.010);
  const drawerBezel = makeMesh('rack_drawer_brass_frame',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW - 0.036, L.drawerH - 0.036, 0.012, 0.004, 1, 2.8)), matTrim);
  drawerBezel.position.set(0, 0, 0.019);
  const drawerPull = makeMesh('rack_drawer_cup_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.026, 0.026, 0.008, 2, 2.6)), matTrim);
  drawerPull.position.set(0, 0.008, 0.032);
  drawerOff.add(drawerBox, drawerLiner, drawerFront, drawerBezel, drawerPull);

  const rivetGeo = new THREE.SphereGeometry(0.008, 8, 6);
  for (const sx of [-1, 1]) {
    const dRiv = makeMesh(`rack_drawer_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matDark);
    dRiv.position.set(sx * 0.075, 0.008, 0.026);
    drawerOff.add(dRiv);
  }

  const reserveMats = [matPaperA, matPaperB, matPaperC];
  const bundleCount = L.colCount >= 3 ? 3 : 2;
  const bundleSpan = (L.drawerW - 0.09) / bundleCount;
  for (let b = 0; b < bundleCount; b++) {
    const bx = -((bundleCount - 1) * 0.5) * bundleSpan + b * bundleSpan;
    const bundleMesh = makeMesh(`rack_reserve_bundle_${b + 1}`,
      makeRoundedBox(Math.min(0.14, bundleSpan * 0.78), 0.068, L.drawerD * 0.56, 0.005, 1, 2.6), reserveMats[b % reserveMats.length]);
    bundleMesh.position.set(bx, -L.drawerH * 0.20, -L.drawerD * 0.50);
    bundleMesh.rotation.y = (rand() - 0.5) * 0.08;
    drawerOff.add(bundleMesh);
  }

  // --- 3. Sculpted Sloped Display Frame & Side Cheeks ---
  const cheekPts = [
    [-L.baseD * 0.42, 0],
    [L.baseD * 0.36, 0],
    [L.boardTopZ + 0.12, L.boardTopY - L.deckY + 0.02],
    [L.boardTopZ - 0.08, L.boardTopY - L.deckY + 0.02]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.008, {
    axis: 'x', cornerRadius: 0.014, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`rack_side_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood));
    cheek.position.set(sx * (L.rackW * 0.5 - L.cheekThick * 0.5), L.deckY - 0.010, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const boardMidY = (L.deckY + L.boardTopY) * 0.5;
  const boardMidZ = (L.boardBotZ + L.boardTopZ) * 0.5;
  const backboard = markNamedPart(makeMesh('rack_sloped_backboard',
    makeRoundedBox(L.innerW + 0.020, L.boardH + 0.02, 0.030, 0.007, 2, L.sm), matWood));
  backboard.position.set(0, boardMidY, boardMidZ);
  backboard.rotation.x = -L.boardTiltRad;
  animGroup.add(backboard);

  const topCrownRail = makeMesh('rack_top_crown_rail',
    bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.024, 0.032, 0.095, 0.009, 2, L.sm)), matTrim);
  topCrownRail.position.set(0, L.boardTopY + 0.012, L.boardTopZ + 0.005);
  animGroup.add(topCrownRail);

  for (const sx of [-1, 1]) {
    const ribX = sx * (L.innerW * 0.28);
    makeStrutBetween(`rack_rear_rib_${sx > 0 ? 'l' : 'r'}`,
      [ribX, L.deckY, L.boardBotZ - 0.032],
      [ribX, L.boardTopY - 0.02, L.boardTopZ - 0.032],
      0.014, matDark, { parent: animGroup, embed: 0.015 });
    makeStrutBetween(`rack_rear_brace_${sx > 0 ? 'l' : 'r'}`,
      [ribX, L.deckY + 0.01, -L.baseD * 0.36],
      [ribX, boardMidY + 0.04, boardMidZ - 0.030],
      0.012, matTrim, { parent: animGroup, embed: 0.015 });
  }
  makeStrutBetween('rack_rear_crossbar',
    [-L.innerW * 0.45, boardMidY, boardMidZ - 0.034],
    [L.innerW * 0.45, boardMidY, boardMidZ - 0.034],
    0.011, matTrim, { parent: animGroup, embed: 0.012 });

  // --- 4. Tiered Brochure Pockets, Acrylic Shields & Cover Decals ---
  const brochureDecals = [matBrochureDecalA, matBrochureDecalB, matBrochureDecalC];
  const pocketDepth = 0.072;
  const colSpan = (L.innerW - 0.04) / L.colCount;
  const broW = Math.min(0.145, colSpan * 0.78);
  const broH = 0.205;
  const broThick = 0.022;
  const rPin = 0.007;

  const pinGeo = new THREE.CylinderGeometry(rPin, rPin, 0.020, 8);
  pinGeo.rotateX(Math.PI / 2);

  let slot1Pos = [0, L.deckY + 0.25, L.boardBotZ + 0.04];
  let slot2Pos = [0, L.deckY + 0.12, L.boardBotZ + 0.04];

  for (let t = 0; t < pocketTiers; t++) {
    const fracAlong = (t + 0.32) / pocketTiers;
    const distFromBot = 0.055 + t * L.tierStepY;
    const shelfY = L.deckY + distFromBot * Math.cos(L.boardTiltRad);
    const shelfZ = L.boardBotZ - distFromBot * Math.sin(L.boardTiltRad) + 0.036;

    if (t === pocketTiers - 1) slot1Pos = [0, shelfY + 0.08, shelfZ + 0.015];
    if (t === Math.max(0, pocketTiers - 2)) slot2Pos = [0, shelfY + 0.08, shelfZ + 0.015];

    const shelfMesh = markNamedPart(makeMesh(`rack_pocket_shelf_${t + 1}`,
      makeRoundedBox(L.innerW + 0.010, 0.020, pocketDepth, 0.005, 1, 2.6), matWood));
    shelfMesh.position.set(0, shelfY, shelfZ);
    animGroup.add(shelfMesh);

    const railY = shelfY + 0.095;
    const railZ = shelfZ + pocketDepth * 0.5 - 0.012;
    makeStrutBetween(`rack_pocket_rail_${t + 1}`,
      [-L.innerW * 0.5 - 0.005, railY, railZ],
      [L.innerW * 0.5 + 0.005, railY, railZ],
      0.0075, matTrim, { parent: animGroup, embed: 0.012 });

    const acrylicGuard = makeMesh(`rack_acrylic_guard_${t + 1}`,
      makeRoundedBox(L.innerW - 0.012, 0.105, 0.008, 0.003, 1, 2.6), matGlass, false);
    acrylicGuard.position.set(0, shelfY + 0.056, shelfZ + pocketDepth * 0.5 - 0.005);
    acrylicGuard.rotation.x = -L.boardTiltRad * 0.55;
    animGroup.add(acrylicGuard);

    for (const sx of [-1, 1]) {
      const pin = makeMesh(`rack_guard_pin_${t + 1}_${sx > 0 ? 'l' : 'r'}`, pinGeo, matTrim);
      pin.position.set(sx * (L.innerW * 0.44), shelfY + 0.068, shelfZ + pocketDepth * 0.5 + 0.004);
      animGroup.add(pin);
    }

    for (let d = 1; d < L.colCount; d++) {
      const divX = -L.innerW * 0.5 + 0.02 + d * colSpan;
      const divider = makeMesh(`rack_pocket_divider_${t + 1}_${d}`,
        makeRoundedBox(0.008, 0.092, pocketDepth - 0.010, 0.002, 1, 2.6), matTrim);
      divider.position.set(divX, shelfY + 0.052, shelfZ);
      animGroup.add(divider);
    }

    for (let c = 0; c < L.colCount; c++) {
      const cx = -L.innerW * 0.5 + 0.02 + (c + 0.5) * colSpan;
      const matB = reserveMats[(t + c) % reserveMats.length];
      const broMesh = makeMesh(`rack_brochure_${t + 1}_${c + 1}`,
        makeRoundedBox(broW, broH, broThick, 0.004, 1, 2.6), matB);
      broMesh.position.set(cx, shelfY + broH * 0.50 + 0.004, shelfZ - 0.008 - fracAlong * 0.002);
      broMesh.rotation.set(-L.boardTiltRad, (rand() - 0.5) * 0.03, (rand() - 0.5) * 0.025);
      animGroup.add(broMesh);

      if ((t + c) % 2 === 0 || t === pocketTiers - 1) {
        const decalMat = brochureDecals[(t + c) % brochureDecals.length];
        mountSurfaceDecal(`rack_brochure_cover_${t + 1}_${c + 1}`, broMesh, decalMat, [broW * 0.86, broH * 0.84], {
          face: '+z',
          surfaceOffset: 0.004,
          parent: animGroup
        });
      }
    }
  }
  pinGeo.dispose();

  // --- 5. Optional Museum Header Signboard & Gallery Picture Light ---
  if (hasHeaderSign) {
    const postGeo = makeLatheProfile([
      [0, 0], [0.018, 0], [0.016, 0.018], [0.011, 0.032], [0.011, L.headerPostH + 0.02], [0.016, L.headerPostH + 0.026], [0, L.headerPostH + 0.026]
    ], 10);
    for (const sx of [-1, 1]) {
      const post = makeMesh(`rack_header_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matTrim);
      post.position.set(sx * (L.headerW * 0.34), L.boardTopY + 0.006, L.headerZ);
      animGroup.add(post);
    }
    postGeo.dispose();

    const headerFrame = markNamedPart(makeMesh('rack_header_sign_frame',
      makeRecessedPanel(L.headerW, L.headerH, L.headerD, 0.026, 0.014, 0.007, { upAxis: '+z' }), matWood));
    headerFrame.position.set(0, L.headerCenterY, L.headerZ);
    animGroup.add(headerFrame);

    mountSurfaceDecal('rack_header_sign_decal', headerFrame, matHeaderDecal, [L.headerW - 0.062, L.headerH - 0.062], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.014,
      surfaceOffset: 0.004,
      parent: animGroup
    });

    const headerTrimTop = makeMesh('rack_header_crown_trim',
      bakeConvexEdgeHighlight(makeRoundedBox(L.headerW + 0.026, 0.020, L.headerD + 0.016, 0.006, 1, 2.8)), matTrim);
    headerTrimTop.position.set(0, L.headerCenterY + L.headerH * 0.5 + 0.004, L.headerZ);
    animGroup.add(headerTrimTop);

    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const hRiv = makeMesh(`rack_header_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matTrim);
        hRiv.position.set(sx * (L.headerW * 0.5 - 0.014), L.headerCenterY + sy * (L.headerH * 0.5 - 0.014), L.headerZ + L.headerD * 0.5 + 0.003);
        animGroup.add(hRiv);
      }
    }

    const rearHeaderPlate = makeMesh('rack_header_rear_plate',
      bakeConvexEdgeHighlight(makeRoundedBox(L.headerW * 0.55, L.headerH * 0.50, 0.012, 0.004, 1, 2.6)), matDark);
    rearHeaderPlate.position.set(0, L.headerCenterY, L.headerZ - L.headerD * 0.5 - 0.003);
    animGroup.add(rearHeaderPlate);

    // Gallery picture light extending forward over the signboard
    const lampW = L.headerW * 0.56;
    const lampY = L.headerCenterY + L.headerH * 0.5 + 0.056;
    const lampZ = L.headerZ + 0.135;
    for (const sx of [-1, 1]) {
      const armX = sx * (lampW * 0.34);
      makeStrutBetween(`rack_lamp_arm_up_${sx > 0 ? 'l' : 'r'}`,
        [armX, L.headerCenterY + L.headerH * 0.5, L.headerZ],
        [armX, lampY + 0.018, L.headerZ + 0.030],
        0.007, matTrim, { parent: animGroup, embed: 0.012 });
      makeStrutBetween(`rack_lamp_arm_fwd_${sx > 0 ? 'l' : 'r'}`,
        [armX, lampY + 0.018, L.headerZ + 0.030],
        [armX, lampY, lampZ],
        0.0065, matTrim, { parent: animGroup, embed: 0.012 });
    }

    const rLamp = 0.018;
    const lampHoodGeo = makeLatheProfile([
      [0, -lampW * 0.5], [rLamp, -lampW * 0.5], [rLamp, lampW * 0.5], [0, lampW * 0.5]
    ], 12);
    lampHoodGeo.rotateZ(Math.PI / 2);
    const lampHood = markNamedPart(makeMesh('rack_gallery_lamp_hood', lampHoodGeo, matTrim));
    lampHood.position.set(0, lampY, lampZ);
    animGroup.add(lampHood);
    lampHoodGeo.dispose();

    const lampGlowBar = markNamedPart(makeMesh('rack_gallery_lamp_bulb',
      makeRoundedBox(lampW * 0.86, 0.010, 0.016, 0.004, 1, 2.4), matGlow, false));
    lampGlowBar.position.set(0, lampY - rLamp + 0.002, lampZ - 0.004);
    animGroup.add(lampGlowBar);
  }
  rivetGeo.dispose();

  // --- 6. Sockets & Analytical Colliders ---
  addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.15, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, slot1Pos, [-L.boardTiltRad, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, slot2Pos, [-L.boardTiltRad, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.deckY, L.baseD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, cabinetBody, deckCap], {
    name: 'col_rack_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([backboard, topCrownRail], {
    name: 'col_rack_display',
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