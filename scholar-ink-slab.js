// Asset: scholar_ink_slab | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Scholar's Carved Duan Ink Slab (Inkstone) with Recessed Grinding Deck, Ink Pool, Rosewood Tray & Calligraphy Set
// Archetype: interactive_prop | Rig: static_diorama | Shading: hybrid

export const meta = {
  id: 'scholar_ink_slab',
  name: "Scholar's Carved Ink Slab",
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'crafting_station', 'calligraphy_tool', 'customizable_colorway'],
  sceneTags: ['calligraphy', 'inkstone', 'ink_slab', 'scholar', 'east_asian', 'crafting', 'study', 'prop'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed inkwell pool for ink-grinding VFX or status glints',
    top_stack: 'Center of the flat grinding deck for resting an inkstick or small scholar prop',
    slot_1: 'Side tool ledge for docking a calligraphy brush or water dropper'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'duan_purple_slate',
      options: ['duan_purple_slate', 'she_obsidian', 'jade_imperial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    slabLength: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.34,
      max: 0.58,
      step: 0.02
    },
    hasCalligraphySet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWoodBase: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Duan Scholar Ink Slab',
      values: {
        colorway: 'duan_purple_slate',
        accentColor: '',
        slabLength: 0.46,
        hasCalligraphySet: true,
        hasWoodBase: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Travel Pocket Inkstone',
      values: {
        colorway: 'she_obsidian',
        accentColor: '',
        slabLength: 0.34,
        hasCalligraphySet: false,
        hasWoodBase: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Imperial Jade Studio Slab',
      values: {
        colorway: 'jade_imperial',
        accentColor: '',
        slabLength: 0.58,
        hasCalligraphySet: true,
        hasWoodBase: true,
        nightMode: false,
        scale: 1.3
      }
    },
    night_or_state: {
      label: 'Moonlit Cinnabar Study',
      values: {
        colorway: 'she_obsidian',
        accentColor: '#FF4B3E',
        slabLength: 0.48,
        hasCalligraphySet: true,
        hasWoodBase: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Carved Display Slab',
      values: {
        colorway: 'jade_imperial',
        accentColor: '#D4A24C',
        slabLength: 0.52,
        hasCalligraphySet: false,
        hasWoodBase: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'bamboo_brush_rack',
    'cinnabar_seal_box',
    'calligraphy_scroll_bundle',
    'scholar_writing_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['duan_purple_slate', 'she_obsidian', 'jade_imperial'], 'duan_purple_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const slabLength = clamp(options.slabLength, 0.34, 0.58, 0.46);
  const hasCalligraphySet = options.hasCalligraphySet !== undefined ? Boolean(options.hasCalligraphySet) : true;
  const hasWoodBase = options.hasWoodBase !== undefined ? Boolean(options.hasWoodBase) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    slabLength,
    hasCalligraphySet,
    hasWoodBase,
    nightMode,
    scale: scaleVal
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
    duan_purple_slate: {
      stone: '#4D4352',
      carved: '#625668',
      wood: '#6B3626',
      brass: '#D4A24C',
      jade: '#5BA382',
      ink: '#12141A',
      stick: '#25262E',
      seal: '#D93B3B',
      bamboo: '#A8824B',
      bristle: '#232024'
    },
    she_obsidian: {
      stone: '#333842',
      carved: '#4A515E',
      wood: '#4E2C1E',
      brass: '#C99A48',
      jade: '#789A8E',
      ink: '#0F1117',
      stick: '#1D1F26',
      seal: '#E84A3C',
      bamboo: '#8C6A3E',
      bristle: '#1C1B1F'
    },
    jade_imperial: {
      stone: '#486058',
      carved: '#5E7C71',
      wood: '#7A4628',
      brass: '#E0B456',
      jade: '#6FBF96',
      ink: '#13171C',
      stick: '#262930',
      seal: '#FF9E2C',
      bamboo: '#B89358',
      bristle: '#262428'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.duan_purple_slate;
  const sealHex = resolveHex(accentColor, pal.seal);
  const smoothVal = roleProfile.smoothness || 2.35;

  const S = scaleVal;
  const slabD = slabLength * S;
  const slabW = slabD * 0.68;
  const slabH = 0.064 * S;
  const rimThick = 0.036 * S;
  const recessDepth = 0.028 * S;
  const crestH = 0.018 * S;
  const crestD = slabD * 0.20;
  const footPadH = 0.012 * S;
  const trayFootH = 0.022 * S;
  const trayH = 0.034 * S;
  const trayW = slabW + 0.044 * S;
  const trayD = slabD + 0.044 * S;
  const slabBaseY = hasWoodBase ? (trayFootH + trayH - 0.010 * S) : footPadH;
  const slabTopY = slabBaseY + slabH;
  const cavityFloorY = slabTopY - recessDepth;
  const innerW = slabW - rimThick * 2;
  const innerD = slabD - rimThick * 2;

  const L = strictLayout({
    S,
    slabD,
    slabW,
    slabH,
    rimThick,
    recessDepth,
    crestH,
    crestD,
    footPadH,
    trayFootH,
    trayH,
    trayW,
    trayD,
    slabBaseY,
    slabTopY,
    cavityFloorY,
    innerW,
    innerD
  });

  const matStone = makeMat('mat_slab_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.84,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone'
  });
  const matStoneCarved = makeMat('mat_slab_carved', 'secondary_trim', {
    color: pal.carved,
    roughness: 0.68,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone'
  });
  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matJade = makeMat('mat_jade_accent', 'stone_mineral', {
    color: pal.jade,
    roughness: 0.34,
    metalness: 0.05
  });
  const matInkLiquid = makeMat('mat_ink_liquid', 'primary_surface', {
    color: pal.ink,
    roughness: 0.09,
    metalness: 0.14,
    clearcoat: 0.85,
    clearcoatRoughness: 0.08
  });
  const matInkstick = makeMat('mat_inkstick', 'stone_mineral', {
    color: pal.stick,
    roughness: 0.78,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone'
  });
  const matBamboo = makeMat('mat_brush_bamboo', 'wood_natural', {
    color: pal.bamboo,
    roughness: 0.62,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matBristle = makeMat('mat_brush_bristle', 'cloth_accent', {
    color: pal.bristle,
    roughness: 0.88,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth'
  });
  const matSealGlow = makeMat('mat_seal_glow', 'emissive_core', {
    color: sealHex,
    roughness: 0.22,
    metalness: 0.12,
    emissive: sealHex,
    emissiveIntensity: nightMode ? 1.25 : 0.14,
    dayEmissive: sealHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: sealHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.duan_purple_slate;
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_slab_stone) matByName.mat_slab_stone.color.set(p.stone);
    if (matByName.mat_slab_carved) matByName.mat_slab_carved.color.set(p.carved);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_jade_accent) matByName.mat_jade_accent.color.set(p.jade);
    if (matByName.mat_ink_liquid) matByName.mat_ink_liquid.color.set(p.ink);
    if (matByName.mat_inkstick) matByName.mat_inkstick.color.set(p.stick);
    if (matByName.mat_brush_bamboo) matByName.mat_brush_bamboo.color.set(p.bamboo);
    if (matByName.mat_brush_bristle) matByName.mat_brush_bristle.color.set(p.bristle);
    if (matByName.mat_seal_glow) {
      matByName.mat_seal_glow.color.set(sHex);
      setDayEmissive(matByName.mat_seal_glow, sHex, 0.14);
      setNightEmissive(matByName.mat_seal_glow, sHex, 1.25);
    }
  });

  // 1. Optional Carved Rosewood Presentation Tray
  if (hasWoodBase) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.024 * S, 0.014 * S, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('rosewood_base_tray', trayGeo, matWood));
    trayMesh.position.set(0, L.trayFootH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const trayFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.trayFootH + 0.006 * S, 0.052 * S, 0.009 * S, {
      segments: 2,
      smoothness: smoothVal,
      taper: 0.84,
      taperAnchor: 'bottom'
    }));
    const cornerInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH * 0.72, 0.036 * S, 0.006 * S, 2, 2.5));

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const foot = makeMesh(`tray_foot_${tag}`, trayFootGeo, matWood);
        foot.position.set(sx * (L.trayW * 0.5 - 0.038 * S), (L.trayFootH + 0.006 * S) * 0.5, sz * (L.trayD * 0.5 - 0.038 * S));
        animGroup.add(foot);

        const inlay = makeMesh(`tray_brass_corner_${tag}`, cornerInlayGeo, matBrass);
        inlay.position.set(sx * (L.trayW * 0.5 - 0.012 * S), L.trayFootH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.012 * S));
        animGroup.add(inlay);
      }
    }
    trayFootGeo.dispose();
    cornerInlayGeo.dispose();

    const apronPts = [
      [-0.048 * S, 0.010 * S],
      [0.048 * S, 0.010 * S],
      [0.038 * S, -0.010 * S],
      [-0.038 * S, -0.010 * S]
    ];
    const apronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(apronPts, 0.010 * S, 0.003 * S, {
      axis: 'z',
      cornerRadius: 0.004 * S,
      bevelSegments: 1
    }));
    for (const [mTag, sz] of [['front', 1], ['back', -1]]) {
      const med = makeMesh(`tray_medallion_${mTag}`, apronGeo, matBrass);
      med.position.set(0, L.trayFootH + L.trayH * 0.48, sz * (L.trayD * 0.5 + 0.003 * S));
      animGroup.add(med);
    }
    apronGeo.dispose();
  }

  // 2. Primary Carved Stone Ink Slab Body (Hollow Recessed Grinding Basin)
  const slabGeo = makeRecessedPanel(L.slabW, L.slabH, L.slabD, L.rimThick, L.recessDepth, 0.010 * S, { upAxis: '+y' });
  const slabMesh = markNamedPart(makeMesh('ink_slab_body', slabGeo, matStone));
  slabMesh.position.set(0, L.slabBaseY + L.slabH * 0.5, 0);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  // Four low carved stone foot pads under the slab (ground contact when tray is off, seated cushion when on)
  const stoneFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.footPadH + 0.006 * S, 0.046 * S, 0.007 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`slab_foot_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stoneFootGeo, matStoneCarved);
      pad.position.set(
        sx * (L.slabW * 0.5 - 0.036 * S),
        L.slabBaseY - L.footPadH * 0.5 + 0.003 * S,
        sz * (L.slabD * 0.5 - 0.036 * S)
      );
      animGroup.add(pad);
    }
  }
  stoneFootGeo.dispose();

  // Raised Rear Carved Cloud-Scroll Head Crest (-Z)
  const crestPts = [
    [-L.slabW * 0.46, -L.crestD * 0.45],
    [L.slabW * 0.46, -L.crestD * 0.45],
    [L.slabW * 0.44, L.crestD * 0.36],
    [L.slabW * 0.20, L.crestD * 0.50],
    [-L.slabW * 0.20, L.crestD * 0.50],
    [-L.slabW * 0.44, L.crestD * 0.36]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, L.crestH + 0.008 * S, 0.005 * S, {
    axis: 'y',
    cornerRadius: 0.012 * S,
    bevelSegments: 2
  }));
  const crestMesh = markNamedPart(makeMesh('slab_head_crest', crestGeo, matStoneCarved));
  crestMesh.position.set(0, L.slabTopY + L.crestH * 0.5 - 0.004 * S, -L.slabD * 0.5 + L.crestD * 0.5 + 0.006 * S);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  // Carved Top Rim Moldings & Corner Bosses (stepped proud >= 0.006*S to prevent Z-fighting)
  const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.012 * S, L.slabD - L.crestD - 0.048 * S, 0.004 * S, 2, 2.4));
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const trim = makeMesh(`slab_trim_${sTag}`, sideTrimGeo, matStoneCarved);
    trim.position.set(
      sx * (L.slabW * 0.5 - L.rimThick * 0.5),
      L.slabTopY + 0.003 * S,
      L.crestD * 0.5 - 0.004 * S
    );
    animGroup.add(trim);
  }
  sideTrimGeo.dispose();

  const frontTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slabW - 0.056 * S, 0.012 * S, 0.018 * S, 0.004 * S, 2, 2.4));
  const frontTrim = makeMesh('slab_trim_front', frontTrimGeo, matStoneCarved);
  frontTrim.position.set(0, L.slabTopY + 0.003 * S, L.slabD * 0.5 - L.rimThick * 0.5);
  animGroup.add(frontTrim);

  const backTrim = makeMesh('slab_trim_back', frontTrimGeo, matStoneCarved);
  backTrim.position.set(0, L.slabBaseY + L.slabH * 0.48, -L.slabD * 0.5 - 0.003 * S);
  animGroup.add(backTrim);
  frontTrimGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.016 * S, 0.026 * S, 0.005 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const boss = makeMesh(`slab_corner_boss_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bossGeo, matStoneCarved);
      boss.position.set(
        sx * (L.slabW * 0.5 - 0.018 * S),
        L.slabTopY + 0.004 * S,
        sz * (L.slabD * 0.5 - 0.018 * S)
      );
      animGroup.add(boss);
    }
  }
  bossGeo.dispose();

  // 3. Recessed Sloped Grinding Deck (Yantang), Deep Ink Pool (Yanchi) & Crescent Lip
  const deckW = L.innerW - 0.014 * S;
  const deckD = L.innerD * 0.58;
  const deckGeo = makeRoundedBox(deckW, 0.014 * S, deckD, 0.004 * S, 2, 2.3);
  const deckMesh = markNamedPart(makeMesh('ink_grinding_deck', deckGeo, matStone));
  deckMesh.position.set(0, L.cavityFloorY + 0.009 * S, L.innerD * 0.5 - deckD * 0.5 - 0.006 * S);
  deckMesh.rotation.x = 0.045;
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const poolW = L.innerW - 0.016 * S;
  const poolD = L.innerD * 0.34;
  const poolGeo = makeRoundedBox(poolW, 0.012 * S, poolD, 0.005 * S, 2, 2.2);
  const poolMesh = markNamedPart(makeMesh('ink_pool_surface', poolGeo, matInkLiquid));
  poolMesh.position.set(0, L.cavityFloorY + 0.007 * S, -L.innerD * 0.5 + poolD * 0.5 + 0.008 * S);
  animGroup.add(poolMesh);
  poolGeo.dispose();

  const lipZ = -L.innerD * 0.5 + poolD + 0.014 * S;
  const lipPts = [
    [-poolW * 0.47, 0, lipZ - 0.012 * S],
    [-poolW * 0.22, 0, lipZ + 0.008 * S],
    [0, 0, lipZ + 0.014 * S],
    [poolW * 0.22, 0, lipZ + 0.008 * S],
    [poolW * 0.47, 0, lipZ - 0.012 * S]
  ];
  const lipGeo = makeTaperedTube(lipPts, [0.0045 * S, 0.0065 * S, 0.0072 * S, 0.0065 * S, 0.0045 * S], 14, 8, {
    profile: 'd_trim',
    normalHint: [0, 1, 0]
  });
  const lipMesh = makeMesh('ink_pool_lip', lipGeo, matStoneCarved);
  lipMesh.position.set(0, L.cavityFloorY + 0.010 * S, 0);
  animGroup.add(lipMesh);
  lipGeo.dispose();

  // 4. Cinnabar Scholar Seal Chop (Localized Accent + Night Glow)
  const sealGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.010 * S, 0.030 * S, 0.003 * S, 2, 2.6));
  const sealMesh = markNamedPart(makeMesh('cinnabar_seal_chop', sealGeo, matSealGlow));
  sealMesh.position.set(
    L.slabW * 0.30,
    L.slabTopY + L.crestH + 0.002 * S,
    -L.slabD * 0.5 + L.crestD * 0.5 + 0.006 * S
  );
  animGroup.add(sealMesh);
  sealGeo.dispose();

  // 5. Canvas Decals: Top Carved Cloud Medallion & Rear Colophon Inscription (4-View Polish)
  const matCrestDecal = makeCanvasDecal('mat_slab_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: '#2B2430',
      primaryColor: '#D4A24C',
      accentColor: '#F2D28B',
      transparentBg: true
    });
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.28, clipCircle: true });
  mountSurfaceDecal('slab_crest_decal', crestMesh, matCrestDecal, [L.crestD * 0.72, L.crestD * 0.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_slab_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2730';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8D5A3';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DUAN INK SLAB', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#D93B3B';
    ctx2d.fillRect(w * 0.44, h * 0.64, w * 0.12, h * 0.20);
  }, { width: 256, height: 128, roughness: 0.55, metalness: 0.15 });
  mountSurfaceDecal('slab_back_decal', slabMesh, matBackDecal, [L.slabW * 0.54, L.slabH * 0.62], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Optional Calligraphy Tool Set (Inkstick, Brass Lotus Water Dropper, Jade Brush Rest & Brush)
  if (hasCalligraphySet) {
    // Pine-soot inkstick resting across the right rim onto the grinding ramp
    const stickW = 0.032 * S;
    const stickH = 0.018 * S;
    const stickD = 0.135 * S;
    const stickGeo = bakeConvexEdgeHighlight(makeRoundedBox(stickW, stickH, stickD, 0.004 * S, 2, 2.4));
    const stickMesh = markNamedPart(makeMesh('pine_soot_inkstick', stickGeo, matInkstick));
    stickMesh.position.set(L.slabW * 0.27, L.slabTopY + stickH * 0.5 - 0.002 * S, L.slabD * 0.14);
    stickMesh.rotation.set(0.05, -0.32 + (rand() - 0.5) * 0.04, 0.06);
    animGroup.add(stickMesh);
    stickGeo.dispose();

    const stickCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(stickW + 0.004 * S, stickH + 0.003 * S, 0.016 * S, 0.003 * S, 2, 2.5));
    const stickCap = makeMesh('inkstick_gold_cap', stickCapGeo, matBrass);
    stickCap.position.set(0, 0, stickD * 0.5 - 0.004 * S);
    stickMesh.add(stickCap);
    stickCapGeo.dispose();

    const matStickDecal = makeCanvasDecal('mat_inkstick_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1C1D24';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E0B456';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#F2C96B';
      ctx2d.font = 'bold 22px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PINE SOOT', w * 0.5, h * 0.5, w - 24);
    }, { width: 128, height: 256, roughness: 0.45, metalness: 0.32 });
    mountSurfaceDecal('inkstick_gold_motif', stickMesh, matStickDecal, [stickW * 0.78, stickD * 0.68], {
      face: '+y',
      surfaceOffset: 0.0025 * S,
      parent: stickMesh
    });

    // Brass Lotus Water Dropper (Shuicheng) on rear-left crest
    const rDropper = 0.032 * S;
    const dropperBaseY = L.slabTopY + L.crestH - 0.002 * S;
    const dropperX = -L.slabW * 0.28;
    const dropperZ = -L.slabD * 0.5 + L.crestD * 0.5 + 0.006 * S;
    const dropperGeo = makeLatheProfile([
      [0, 0],
      [rDropper * 0.68, 0],
      [rDropper * 0.98, 0.012 * S],
      [rDropper, 0.024 * S],
      [rDropper * 0.72, 0.038 * S],
      [rDropper * 0.36, 0.044 * S],
      [0, 0.044 * S]
    ], 16);
    const dropperMesh = markNamedPart(makeMesh('brass_water_dropper', dropperGeo, matBrass));
    dropperMesh.position.set(dropperX, dropperBaseY, dropperZ);
    animGroup.add(dropperMesh);
    dropperGeo.dispose();

    const dropperLidGeo = makeLatheProfile([
      [0, 0],
      [rDropper * 0.34, 0],
      [rDropper * 0.22, 0.009 * S],
      [rDropper * 0.14, 0.016 * S],
      [0, 0.020 * S]
    ], 12);
    const dropperLid = makeMesh('water_dropper_finial', dropperLidGeo, matJade);
    dropperLid.position.set(dropperX, dropperBaseY + 0.042 * S, dropperZ);
    animGroup.add(dropperLid);
    dropperLidGeo.dispose();

    const spoutPts = [
      [dropperX + rDropper * 0.65, dropperBaseY + 0.022 * S, dropperZ + 0.008 * S],
      [dropperX + rDropper * 1.12, dropperBaseY + 0.030 * S, dropperZ + 0.018 * S],
      [dropperX + rDropper * 1.42, dropperBaseY + 0.026 * S, dropperZ + 0.028 * S]
    ];
    const spoutGeo = makeTaperedTube(spoutPts, [0.0065 * S, 0.0048 * S, 0.0032 * S], 10, 8);
    const spoutMesh = makeMesh('water_dropper_spout', spoutGeo, matBrass);
    animGroup.add(spoutMesh);
    spoutGeo.dispose();

    // Three-Peak Jade Brush Rest (Bishan) along left rim
    const restX = -L.slabW * 0.5 + L.rimThick * 0.5;
    const restZ = L.slabD * 0.10;
    const restPts = [
      [-0.056 * S, 0],
      [0.056 * S, 0],
      [0.044 * S, 0.026 * S],
      [0.022 * S, 0.016 * S],
      [0, 0.038 * S],
      [-0.022 * S, 0.016 * S],
      [-0.044 * S, 0.026 * S]
    ];
    const restGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(restPts, 0.018 * S, 0.004 * S, {
      axis: 'x',
      cornerRadius: 0.005 * S,
      bevelSegments: 2
    }));
    const restMesh = markNamedPart(makeMesh('jade_brush_rest', restGeo, matJade));
    restMesh.position.set(restX, L.slabTopY + 0.002 * S, restZ);
    animGroup.add(restMesh);
    restGeo.dispose();

    // Calligraphy Brush resting neatly in the jade brush rest saddle
    const rBrush = 0.0072 * S;
    const brushY = L.slabTopY + 0.023 * S;
    const brushShaftGeo = makeLatheProfile([
      [0, -0.115 * S],
      [rBrush * 0.72, -0.115 * S],
      [rBrush * 0.84, -0.040 * S],
      [rBrush * 0.96, 0.055 * S],
      [rBrush, 0.088 * S],
      [0, 0.088 * S]
    ], 12);
    const brushShaft = markNamedPart(makeMesh('calligraphy_brush_shaft', brushShaftGeo, matBamboo));
    brushShaft.rotation.set(Math.PI * 0.5, 0.14, 0);
    brushShaft.position.set(restX + 0.008 * S, brushY, restZ + 0.012 * S);
    animGroup.add(brushShaft);
    brushShaftGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, 0.084 * S],
      [rBrush * 1.12, 0.084 * S],
      [rBrush * 1.14, 0.106 * S],
      [0, 0.106 * S]
    ], 12);
    const ferruleMesh = makeMesh('calligraphy_brush_ferrule', ferruleGeo, matBrass);
    brushShaft.add(ferruleMesh);
    ferruleGeo.dispose();

    const bristleGeo = makeLatheProfile([
      [0, 0.104 * S],
      [rBrush * 1.06, 0.104 * S],
      [rBrush * 1.15, 0.118 * S],
      [rBrush * 0.68, 0.138 * S],
      [rBrush * 0.18, 0.152 * S],
      [0, 0.156 * S]
    ], 12);
    const bristleMesh = makeMesh('calligraphy_brush_tip', bristleGeo, matBristle);
    brushShaft.add(bristleMesh);
    bristleGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.014 * S, -L.innerD * 0.30], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.cavityFloorY + 0.018 * S, L.innerD * 0.16], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [-L.slabW * 0.5 + L.rimThick * 0.5, L.slabTopY + 0.012 * S, L.slabD * 0.10], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_ink_slab_body',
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