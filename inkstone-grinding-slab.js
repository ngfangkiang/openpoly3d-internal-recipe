// Asset: inkstone_grinding_slab | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Scholar's carved Duan/She inkstone grinding slab in a fitted hardwood tray with wet ink pool, pine-soot inkstick, water dropper & mountain brush rest.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'inkstone_grinding_slab',
  name: 'Inkstone Grinding Slab',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['calligraphy', 'inkstone', 'scholar', 'crafting', 'east_asian', 'stone', 'tabletop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the honed grinding deck for inksticks, seals, or small props',
    slot_1: 'Rear inkwell pool surface for spirit-ink VFX or floating pickup accents',
    slot_2: 'Right-hand brush rest perch for calligraphy brushes or slender tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'duan_slate',
      options: ['duan_slate', 'she_jade', 'imperial_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    slabLength: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.92,
      step: 0.04
    },
    hasCalligraphySet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    inkLevel: {
      type: 'number',
      group: 'state',
      default: 0.65,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Scholar Duan Inkstone',
      values: { colorway: 'duan_slate', accentColor: '', slabLength: 0.72, hasCalligraphySet: true, inkLevel: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Travel Slab',
      values: { colorway: 'she_jade', accentColor: '', slabLength: 0.56, hasCalligraphySet: false, inkLevel: 0.2, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Imperial Banquet Inkstone',
      values: { colorway: 'imperial_gold', accentColor: '', slabLength: 0.92, hasCalligraphySet: true, inkLevel: 1.0, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Spirit-Ink Night Study',
      values: { colorway: 'duan_slate', accentColor: '#00E5FF', slabLength: 0.76, hasCalligraphySet: true, inkLevel: 0.85, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimalist Carved Slab',
      values: { colorway: 'she_jade', accentColor: '#FF9E2C', slabLength: 0.80, hasCalligraphySet: false, inkLevel: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'calligraphy_brush_rack',
    'jade_seal_stamp_box',
    'bamboo_scroll_tube',
    'porcelain_water_dropper'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['duan_slate', 'she_jade', 'imperial_gold'], 'duan_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const slabLength = clamp(options.slabLength, 0.56, 0.92, 0.72);
  const hasCalligraphySet = options.hasCalligraphySet !== undefined ? Boolean(options.hasCalligraphySet) : true;
  const inkLevel = clamp(options.inkLevel, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, slabLength, hasCalligraphySet, inkLevel, nightMode, scale: scaleVal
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
    duan_slate: {
      stone: '#48434E',
      grind: '#3B3741',
      wood: '#7A4728',
      brass: '#D4A24C',
      porcelain: '#C9DFD4',
      inkstick: '#25272C',
      ink: '#121318',
      bristle: '#F2E7D3',
      seal: '#D94336'
    },
    she_jade: {
      stone: '#3D524A',
      grind: '#30423B',
      wood: '#4B3629',
      brass: '#C4A86B',
      porcelain: '#E6DFD2',
      inkstick: '#222624',
      ink: '#101514',
      bristle: '#F5EFE2',
      seal: '#3FB984'
    },
    imperial_gold: {
      stone: '#2E313A',
      grind: '#23262E',
      wood: '#8F2D24',
      brass: '#E8B84B',
      porcelain: '#F4E3C1',
      inkstick: '#1D1E24',
      ink: '#0F1016',
      bristle: '#F7EFE0',
      seal: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.duan_slate;
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = scaleVal;
  const slabL = slabLength * S;
  const slabW = slabL * 0.68;
  const slabH = 0.095 * S;
  const rimThick = 0.048 * S;
  const cavityDepth = 0.044 * S;

  const footH = 0.032 * S;
  const trayH = 0.068 * S;
  const trayBorder = 0.038 * S;
  const trayW = slabW + trayBorder * 2 + 0.024 * S;
  const trayL = slabL + trayBorder * 2 + 0.024 * S;
  const trayRecess = trayH * 0.56;
  const trayTopY = footH + trayH;

  const slabBaseY = trayTopY - trayRecess + 0.006 * S;
  const slabCenterY = slabBaseY + slabH * 0.5;
  const slabTopY = slabBaseY + slabH;
  const basinFloorY = slabTopY - cavityDepth;

  const innerW = slabW - rimThick * 2;
  const innerL = slabL - rimThick * 2;
  const wellCenterZ = -innerL * 0.28;
  const wellL = innerL * 0.34;
  const deckCenterZ = innerL * 0.17;
  const deckL = innerL * 0.52;
  const deckH = 0.022 * S;
  const deckTopY = basinFloorY + deckH;

  const rRivet = 0.0085 * S;
  const rDropper = 0.046 * S;
  const rBrushShaft = 0.0085 * S;

  const L = strictLayout({
    S, slabL, slabW, slabH, rimThick, cavityDepth,
    footH, trayH, trayBorder, trayW, trayL, trayRecess, trayTopY,
    slabBaseY, slabCenterY, slabTopY, basinFloorY,
    innerW, innerL, wellCenterZ, wellL, deckCenterZ, deckL, deckH, deckTopY,
    rRivet, rDropper, rBrushShaft
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);
  const wPreset = roleProfile.weatheringPreset || 'subtle';

  const matStone = makeMat('mat_slab_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: wPreset
  });
  const matGrind = makeMat('mat_slab_grind', 'stone_mineral', {
    color: pal.grind, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'stone'
  });
  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: wPreset
  });
  const matBrass = makeMat('mat_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPorcelain = makeMat('mat_porcelain', 'secondary_trim', {
    color: pal.porcelain, roughness: 0.24, metalness: 0.04,
    clearcoat: 0.65, clearcoatRoughness: 0.14
  });
  const matInkstick = makeMat('mat_inkstick', 'primary_surface', {
    color: pal.inkstick, roughness: 0.54, metalness: 0.04,
    microTexture: true, microKind: 'stone'
  });
  const matInkLiquid = makeMat('mat_ink_liquid', 'primary_surface', {
    color: pal.ink, roughness: 0.09, metalness: 0.12,
    clearcoat: 1.0, clearcoatRoughness: 0.06
  });
  const matBristle = makeMat('mat_brush_hair', 'cloth_accent', {
    color: pal.bristle, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matSeal = makeMat('mat_seal_emissive', 'emissive_core', {
    color: sealHex, roughness: 0.18, metalness: 0.12,
    emissive: sealHex, emissiveIntensity: nightMode ? 1.30 : 0.12,
    dayEmissive: sealHex, dayEmissiveIntensity: 0.12,
    nightEmissive: sealHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.duan_slate;
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_slab_stone) matByName.mat_slab_stone.color.set(p.stone);
    if (matByName.mat_slab_grind) matByName.mat_slab_grind.color.set(p.grind);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_brass) matByName.mat_brass.color.set(p.brass);
    if (matByName.mat_porcelain) matByName.mat_porcelain.color.set(p.porcelain);
    if (matByName.mat_inkstick) matByName.mat_inkstick.color.set(p.inkstick);
    if (matByName.mat_ink_liquid) matByName.mat_ink_liquid.color.set(p.ink);
    if (matByName.mat_brush_hair) matByName.mat_brush_hair.color.set(p.bristle);
    if (matByName.mat_seal_emissive) {
      matByName.mat_seal_emissive.color.set(sHex);
      setDayEmissive(matByName.mat_seal_emissive, sHex, 0.12);
      setNightEmissive(matByName.mat_seal_emissive, sHex, 1.30);
    }
  });

  // 1. Fitted Rosewood / Lacquer Presentation Tray & Hardware
  const trayGeo = makeRecessedPanel(
    L.trayW, L.trayH, L.trayL,
    L.trayBorder, L.trayRecess, 0.011 * S,
    { upAxis: '+y' }
  );
  const trayMesh = markNamedPart(makeMesh('tray_body', trayGeo, matWood));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.footH + 0.008 * S, 0.082 * S, 0.012 * S, 2, smoothVal, 0.88));
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.trayH + 0.008 * S, 0.044 * S, 0.008 * S, 2, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tray_foot_${tag}`, footGeo, matWood);
      foot.position.set(
        sx * (L.trayW * 0.5 - 0.058 * S),
        (L.footH + 0.008 * S) * 0.5,
        sz * (L.trayL * 0.5 - 0.058 * S)
      );
      animGroup.add(foot);

      const clasp = makeMesh(`tray_clasp_${tag}`, claspGeo, matBrass);
      clasp.position.set(
        sx * (L.trayW * 0.5 - 0.014 * S),
        L.footH + L.trayH * 0.5,
        sz * (L.trayL * 0.5 - 0.014 * S)
      );
      animGroup.add(clasp);

      const rivet = makeMesh(`tray_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(
        sx * (L.trayW * 0.5 + 0.005 * S),
        L.footH + L.trayH * 0.62,
        sz * (L.trayL * 0.5 - 0.014 * S)
      );
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  claspGeo.dispose();
  rivetGeo.dispose();

  const waistTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.66, 0.016 * S, 0.016 * S, 0.005 * S, 2, 2.6));
  for (const [zTag, sz] of [['front', 1], ['back', -1]]) {
    const trim = makeMesh(`tray_trim_${zTag}`, waistTrimGeo, matBrass);
    trim.position.set(0, L.footH + L.trayH * 0.34, sz * (L.trayL * 0.5 + 0.004 * S));
    animGroup.add(trim);
  }
  waistTrimGeo.dispose();

  const sideGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, L.trayL * 0.34, 0.006 * S, 2, 2.6));
  for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
    const grip = makeMesh(`tray_grip_${xTag}`, sideGripGeo, matBrass);
    grip.position.set(sx * (L.trayW * 0.5 + 0.004 * S), L.footH + L.trayH * 0.52, 0);
    animGroup.add(grip);
  }
  sideGripGeo.dispose();

  // 2. Carved Duan/She Inkstone Slab (Hollow Grinding Basin + Sloped Deck + Ink Pool)
  const slabGeo = makeRecessedPanel(
    L.slabW, L.slabH, L.slabL,
    L.rimThick, L.cavityDepth, 0.012 * S,
    { upAxis: '+y' }
  );
  const slabMesh = markNamedPart(makeMesh('inkstone_slab', slabGeo, matStone));
  slabMesh.position.set(0, L.slabCenterY, 0);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  const deckGeo = makeRoundedBox(
    L.innerW - 0.016 * S,
    L.deckH,
    L.deckL,
    0.006 * S,
    2,
    2.6
  );
  const deckMesh = markNamedPart(makeMesh('slab_grinding_deck', deckGeo, matGrind));
  deckMesh.position.set(0, L.basinFloorY + L.deckH * 0.44, L.deckCenterZ);
  deckMesh.rotation.x = 0.028;
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const dividerPts = [
    [-L.innerW * 0.46, L.basinFloorY + 0.014 * S, L.wellCenterZ + L.wellL * 0.56],
    [-L.innerW * 0.22, L.basinFloorY + 0.020 * S, L.wellCenterZ + L.wellL * 0.64],
    [0, L.basinFloorY + 0.022 * S, L.wellCenterZ + L.wellL * 0.67],
    [L.innerW * 0.22, L.basinFloorY + 0.020 * S, L.wellCenterZ + L.wellL * 0.64],
    [L.innerW * 0.46, L.basinFloorY + 0.014 * S, L.wellCenterZ + L.wellL * 0.56]
  ];
  const dividerGeo = makeTaperedTube(
    dividerPts,
    [0.008 * S, 0.012 * S, 0.013 * S, 0.012 * S, 0.008 * S],
    lodSeg(14, 8),
    lodSeg(8, 6),
    { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true }
  );
  const dividerMesh = markNamedPart(makeMesh('slab_divider_ridge', dividerGeo, matStone));
  animGroup.add(dividerMesh);
  dividerGeo.dispose();

  // Carved cloud-scroll reliefs along rear header & upper shoulders (Back-3/4 & Top-Down hero detail)
  const cloudBackGeo = makeSmoothBlob(0.036 * S, {
    wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.14, freq: 3.4,
    scaleX: 2.8, scaleY: 0.42, scaleZ: 0.68, seed: 19
  });
  const cloudBack = markNamedPart(makeMesh('slab_cloud_back', cloudBackGeo, matStone));
  cloudBack.position.set(0, L.slabTopY + 0.002 * S, -L.slabL * 0.5 + L.rimThick * 0.52);
  animGroup.add(cloudBack);
  cloudBackGeo.dispose();

  for (const [cTag, sx] of [['l', 1], ['r', -1]]) {
    const scrollPts = [
      [sx * (L.slabW * 0.5 - L.rimThick * 0.50), L.slabTopY + 0.001 * S, -L.slabL * 0.44],
      [sx * (L.slabW * 0.5 - L.rimThick * 0.44), L.slabTopY + 0.006 * S, -L.slabL * 0.30],
      [sx * (L.slabW * 0.5 - L.rimThick * 0.54), L.slabTopY + 0.004 * S, -L.slabL * 0.14],
      [sx * (L.slabW * 0.5 - L.rimThick * 0.48), L.slabTopY + 0.001 * S, -L.slabL * 0.02]
    ];
    const scrollGeo = makeTaperedTube(
      scrollPts,
      [0.007 * S, 0.011 * S, 0.009 * S, 0.005 * S],
      lodSeg(12, 8),
      lodSeg(8, 6),
      { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true }
    );
    const scrollMesh = makeMesh(`slab_cloud_${cTag}`, scrollGeo, matStone);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();
  }

  // Glossy Wet Ink Pool (scales cleanly with inkLevel, zero Z-fighting)
  const poolH = (0.008 + inkLevel * 0.018) * S;
  const inkPoolGeo = makeRoundedBox(
    L.innerW - 0.022 * S,
    poolH,
    L.wellL,
    0.005 * S,
    2,
    2.6
  );
  const inkPoolMesh = markNamedPart(makeMesh('slab_ink_pool', inkPoolGeo, matInkLiquid));
  inkPoolMesh.position.set(0, L.basinFloorY + poolH * 0.5 + 0.002 * S, L.wellCenterZ);
  animGroup.add(inkPoolMesh);
  inkPoolGeo.dispose();

  if (inkLevel > 0.15) {
    const sheenR = Math.min(L.innerW, L.deckL) * (0.28 + inkLevel * 0.14);
    const sheenGeo = new THREE.CylinderGeometry(sheenR, sheenR * 1.04, 0.005 * S, lodSeg(18, 12));
    const sheenMesh = makeMesh('slab_wet_sheen', sheenGeo, matInkLiquid, false);
    sheenMesh.position.set(-0.012 * S, L.deckTopY + 0.003 * S, L.deckCenterZ - 0.012 * S);
    sheenMesh.rotation.x = 0.028;
    animGroup.add(sheenMesh);
    sheenGeo.dispose();
  }

  // Carved Scholar's Chop-Seal Inlay on Rear Header Ledge (Localized emissive focal accent)
  const sealMedallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.024 * S, 0.024 * S], [0.024 * S, 0.024 * S],
      [0.024 * S, -0.024 * S], [-0.024 * S, -0.024 * S]
    ],
    0.012 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const sealMedallion = markNamedPart(makeMesh('slab_header_seal', sealMedallionGeo, matSeal, false));
  sealMedallion.position.set(0, L.slabTopY + 0.009 * S, -L.slabL * 0.5 + L.rimThick * 0.52);
  animGroup.add(sealMedallion);
  sealMedallionGeo.dispose();

  // Decals: Rear Maker's Plaque on Wooden Tray + Circular Seal Stamp on Header Medallion
  const matBackPlaqueDecal = makeCanvasDecal('mat_inkstone_back_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1B12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D078';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DUAN STUDIO', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.28 });
  mountSurfaceDecal('inkstone_back_plaque', trayMesh, matBackPlaqueDecal, [0.18 * S, 0.042 * S], {
    face: '-z',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matHeaderSealDecal = makeCanvasDecal('mat_inkstone_seal_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#8C1D18';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F4D58D';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('INK', w * 0.5, h * 0.52, w * 0.65);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.30, metalness: 0.15 });
  mountSurfaceDecal('inkstone_header_decal', sealMedallion, matHeaderSealDecal, [0.038 * S, 0.038 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  // 3. Optional Calligraphy Set (Pine-Soot Inkstick, Water Dropper, Mountain Brush Rest & Brush)
  if (hasCalligraphySet) {
    // 3A. Pine-Soot Inkstick resting diagonally on the grinding slope
    const stickL = 0.21 * S;
    const stickW = 0.046 * S;
    const stickH = 0.024 * S;
    const stickTiltY = -0.46 + (rand() - 0.5) * 0.08;
    const stickX = -L.innerW * 0.14;
    const stickZ = L.deckCenterZ + 0.015 * S;
    const stickY = L.deckTopY + stickH * 0.5 - 0.002 * S;

    const stickGeo = bakeConvexEdgeHighlight(makeRoundedBox(stickW, stickH, stickL, 0.005 * S, 2, 2.7));
    const stickMesh = markNamedPart(makeMesh('inkstick_body', stickGeo, matInkstick));
    stickMesh.position.set(stickX, stickY, stickZ);
    stickMesh.rotation.set(0.028, stickTiltY, 0);
    animGroup.add(stickMesh);
    stickGeo.dispose();

    const stickBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(stickW + 0.005 * S, stickH + 0.004 * S, 0.022 * S, 0.004 * S, 2, 2.8));
    const stickBand = makeMesh('inkstick_gold_band', stickBandGeo, matBrass);
    stickBand.position.set(
      stickX + Math.sin(stickTiltY) * (stickL * 0.26),
      stickY + 0.001 * S,
      stickZ + Math.cos(stickTiltY) * (stickL * 0.26)
    );
    stickBand.rotation.set(0.028, stickTiltY, 0);
    animGroup.add(stickBand);
    stickBandGeo.dispose();

    const stickSealGeo = makeRoundedBox(stickW * 0.54, 0.007 * S, 0.032 * S, 0.002 * S, 1, 2.6);
    const stickSeal = makeMesh('inkstick_seal_accent', stickSealGeo, matSeal, false);
    stickSeal.position.set(
      stickX - Math.sin(stickTiltY) * (stickL * 0.12),
      stickY + stickH * 0.5 + 0.002 * S,
      stickZ - Math.cos(stickTiltY) * (stickL * 0.12)
    );
    stickSeal.rotation.set(0.028, stickTiltY, 0);
    animGroup.add(stickSeal);
    stickSealGeo.dispose();

    // 3B. Glazed Porcelain / Brass Water Dropper (Shuicheng) perched cleanly on front-left rim corner
    const dropX = L.slabW * 0.5 - L.rimThick * 0.45 + 0.012 * S;
    const dropZ = L.slabL * 0.5 - L.rimThick * 0.45;
    const dropBaseY = L.slabTopY - 0.004 * S;

    const dropperPts = [
      [0, 0],
      [L.rDropper * 0.72, 0.002 * S],
      [L.rDropper * 1.0, 0.022 * S],
      [L.rDropper * 0.96, 0.044 * S],
      [L.rDropper * 0.56, 0.062 * S],
      [L.rDropper * 0.42, 0.070 * S],
      [0, 0.072 * S]
    ];
    const dropperBodyGeo = makeLatheProfile(dropperPts, lodSeg(18, 12));
    const dropperBody = markNamedPart(makeMesh('water_dropper_body', dropperBodyGeo, matPorcelain));
    dropperBody.position.set(dropX, dropBaseY, dropZ);
    animGroup.add(dropperBody);
    dropperBodyGeo.dispose();

    const lidPts = [
      [0, 0],
      [L.rDropper * 0.46, 0.002 * S],
      [L.rDropper * 0.34, 0.012 * S],
      [L.rDropper * 0.14, 0.016 * S],
      [L.rDropper * 0.22, 0.024 * S],
      [0, 0.030 * S]
    ];
    const dropperLidGeo = makeLatheProfile(lidPts, lodSeg(14, 10));
    const dropperLid = makeMesh('water_dropper_lid', dropperLidGeo, matBrass);
    dropperLid.position.set(dropX, dropBaseY + 0.068 * S, dropZ);
    animGroup.add(dropperLid);
    dropperLidGeo.dispose();

    const spoutPts = [
      [dropX - L.rDropper * 0.76, dropBaseY + 0.036 * S, dropZ - 0.006 * S],
      [dropX - L.rDropper * 1.24, dropBaseY + 0.052 * S, dropZ - 0.016 * S],
      [dropX - L.rDropper * 1.56, dropBaseY + 0.058 * S, dropZ - 0.024 * S]
    ];
    const spoutGeo = makeTaperedTube(
      spoutPts,
      [0.011 * S, 0.0075 * S, 0.0045 * S],
      lodSeg(10, 6),
      lodSeg(8, 6),
      { capEnds: true }
    );
    const spoutMesh = makeMesh('water_dropper_spout', spoutGeo, matPorcelain);
    animGroup.add(spoutMesh);
    spoutGeo.dispose();

    // 3C. Three-Peak Bronze Mountain Brush Rest & Resting Calligraphy Brush on right-side rim
    const restX = -L.slabW * 0.5 + L.rimThick * 0.48;
    const restZ = L.slabL * 0.24;
    const restBaseY = L.slabTopY - 0.004 * S;

    const mountain2D = [
      [-0.062 * S, 0],
      [-0.054 * S, 0.024 * S],
      [-0.036 * S, 0.038 * S],
      [-0.018 * S, 0.022 * S],
      [0, 0.052 * S],
      [0.018 * S, 0.022 * S],
      [0.036 * S, 0.038 * S],
      [0.054 * S, 0.024 * S],
      [0.062 * S, 0]
    ];
    const brushRestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      mountain2D, 0.022 * S, 0.004 * S,
      { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const brushRest = markNamedPart(makeMesh('mountain_brush_rest', brushRestGeo, matBrass));
    brushRest.position.set(restX, restBaseY, restZ);
    animGroup.add(brushRest);
    brushRestGeo.dispose();

    // Tapered Calligraphy Brush resting neatly in the front valley of the mountain rest
    const brushY = restBaseY + 0.030 * S;
    const brushZ = restZ + 0.018 * S;
    const brushLen = 0.28 * S;
    const shaftPts = [
      [0, 0],
      [L.rBrushShaft * 0.72, 0.006 * S],
      [L.rBrushShaft * 0.96, brushLen * 0.55],
      [L.rBrushShaft * 1.12, brushLen],
      [0, brushLen]
    ];
    const shaftGeo = makeLatheProfile(shaftPts, lodSeg(12, 8));
    const brushShaft = markNamedPart(makeMesh('calligraphy_brush_shaft', shaftGeo, matWood));
    brushShaft.position.set(restX + 0.095 * S, brushY, brushZ);
    brushShaft.rotation.set(0, -0.06, Math.PI * 0.5);
    animGroup.add(brushShaft);
    shaftGeo.dispose();

    const ferrulePts = [
      [0, 0],
      [L.rBrushShaft * 1.18, 0.002 * S],
      [L.rBrushShaft * 1.24, 0.028 * S],
      [0, 0.028 * S]
    ];
    const ferruleGeo = makeLatheProfile(ferrulePts, lodSeg(12, 8));
    const brushFerrule = makeMesh('calligraphy_brush_ferrule', ferruleGeo, matBrass);
    brushFerrule.position.set(restX + 0.095 * S - brushLen + 0.004 * S, brushY, brushZ + 0.017 * S);
    brushFerrule.rotation.set(0, -0.06, Math.PI * 0.5);
    animGroup.add(brushFerrule);
    ferruleGeo.dispose();

    const tipPts = [
      [0, 0],
      [L.rBrushShaft * 1.12, 0.004 * S],
      [L.rBrushShaft * 0.95, 0.020 * S],
      [L.rBrushShaft * 0.42, 0.044 * S],
      [0, 0.056 * S]
    ];
    const tipGeo = makeLatheProfile(tipPts, lodSeg(12, 8));
    const brushTip = makeMesh('calligraphy_brush_tip', tipGeo, matBristle);
    brushTip.position.set(restX + 0.095 * S - brushLen - 0.020 * S, brushY, brushZ + 0.019 * S);
    brushTip.rotation.set(0, -0.06, Math.PI * 0.5);
    animGroup.add(brushTip);
    tipGeo.dispose();
  }

  // 4. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.deckTopY + 0.006 * S, L.deckCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [0, L.basinFloorY + poolH + 0.004 * S, L.wellCenterZ], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.slabW * 0.5 + L.rimThick * 0.48, L.slabTopY + 0.026 * S, L.slabL * 0.24], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_inkstone_base',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}