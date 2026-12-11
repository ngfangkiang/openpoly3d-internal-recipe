// Asset: carved_inkstone | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Traditional Duan-style carved scholar's inkstone in a hinged rosewood presentation case with optional calligraphy set.
// Rig: hinge_mechanism (lid_pivot) | Align: bottom-only | PBR: vinyl_chibi tactile stone/wood/brass/glossy-ink ladder.

export const meta = {
  id: 'carved_inkstone',
  name: 'Carved Inkstone',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['calligraphy', 'inkstone', 'scholar', 'craft', 'carved', 'stone', 'ancient_china'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the inkstone grinding hall for placing an inkstick, seal, or calligraphy tool',
    slot_1: 'Front-right stone rim rest for a small brush, seal, or water dropper',
    top_stack: 'Top center of the carved rosewood lid for stacking scrolls or scholar seals'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'duan_purple_slate',
      options: ['duan_purple_slate', 'she_obsidian_jade', 'imperial_cinnabar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stoneLength: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.42,
      max: 0.72,
      step: 0.02
    },
    hasCalligraphySet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Duan Purple Slate Set',
      values: {
        colorway: 'duan_purple_slate',
        accentColor: '',
        stoneLength: 0.54,
        hasCalligraphySet: true,
        openAmount: 0.75,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Closed Travel Inkstone',
      values: {
        colorway: 'she_obsidian_jade',
        accentColor: '',
        stoneLength: 0.42,
        hasCalligraphySet: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Imperial Lacquer Set',
      values: {
        colorway: 'imperial_cinnabar',
        accentColor: '',
        stoneLength: 0.72,
        hasCalligraphySet: true,
        openAmount: 0.85,
        nightMode: false,
        scale: 1.3
      }
    },
    night_or_state: {
      label: 'Moonlit Scholar Study',
      values: {
        colorway: 'she_obsidian_jade',
        accentColor: '#00E5FF',
        stoneLength: 0.58,
        hasCalligraphySet: true,
        openAmount: 0.65,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Half-Open Cinnabar Case',
      values: {
        colorway: 'imperial_cinnabar',
        accentColor: '#FF9E2C',
        stoneLength: 0.64,
        hasCalligraphySet: false,
        openAmount: 0.45,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'calligraphy_brush_rack',
    'carved_jade_seal',
    'bamboo_scroll_tube',
    'scholar_writing_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['duan_purple_slate', 'she_obsidian_jade', 'imperial_cinnabar'],
    'duan_purple_slate'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stoneLength = clamp(options.stoneLength, 0.42, 0.72, 0.54);
  const hasCalligraphySet = options.hasCalligraphySet !== undefined ? Boolean(options.hasCalligraphySet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    stoneLength,
    hasCalligraphySet,
    openAmount,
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
      stone: '#4D4454',
      stoneDark: '#362F3C',
      wood: '#6E3E26',
      woodDark: '#4D2A18',
      trim: '#D4A24C',
      ink: '#12151C',
      jade: '#55A88C',
      inkstick: '#28262B',
      brushWood: '#9C6B3F',
      bristle: '#EFE6D5',
      gem: '#FF9E2C'
    },
    she_obsidian_jade: {
      stone: '#363C46',
      stoneDark: '#232830',
      wood: '#4E3829',
      woodDark: '#36261B',
      trim: '#B8C4D0',
      ink: '#0E131A',
      jade: '#3FB984',
      inkstick: '#22262E',
      brushWood: '#7A5438',
      bristle: '#F2EFE6',
      gem: '#00E5FF'
    },
    imperial_cinnabar: {
      stone: '#56474D',
      stoneDark: '#3D3136',
      wood: '#8F2D2B',
      woodDark: '#631D1C',
      trim: '#E6B84C',
      ink: '#16131A',
      jade: '#E2C891',
      inkstick: '#2B2326',
      brushWood: '#8A522C',
      bristle: '#FFF6E5',
      gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.duan_purple_slate;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const footH = 0.028 * S;
  const boxD = (stoneLength + 0.08) * S;
  const boxW = (stoneLength * 0.72 + 0.08) * S;
  const boxH = 0.095 * S;
  const lidH = 0.068 * S;
  const stoneW = boxW - 0.068 * S;
  const stoneD = boxD - 0.068 * S;
  const stoneH = 0.066 * S;
  const stoneBaseY = footH + boxH * 0.34;
  const stoneTopY = stoneBaseY + stoneH;
  const grindingY = stoneTopY - stoneH * 0.44;
  const lidHingeY = footH + boxH;
  const lidHingeZ = -boxD * 0.5;
  const deckW = 0.17 * S;
  const deckD = boxD * 0.84;
  const deckH = 0.044 * S;
  const deckCenterX = boxW * 0.5 + deckW * 0.5 - 0.012 * S;
  const deckTopY = footH + deckH;
  const rDropper = 0.036 * S;
  const rHinge = 0.011 * S;
  const rRivet = 0.0075 * S;
  const rBrush = 0.0072 * S;

  const L = strictLayout({
    S,
    smoothness,
    footH,
    boxW,
    boxD,
    boxH,
    lidH,
    stoneW,
    stoneD,
    stoneH,
    stoneBaseY,
    stoneTopY,
    grindingY,
    lidHingeY,
    lidHingeZ,
    deckW,
    deckD,
    deckH,
    deckCenterX,
    deckTopY,
    rDropper,
    rHinge,
    rRivet,
    rBrush
  });

  const matStone = makeMat('mat_inkstone_slate', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matStoneCarved = makeMat('mat_inkstone_relief', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.78,
    metalness: 0.05,
    microTexture: true,
    microKind: 'stone'
  });
  const matWood = makeMat('mat_case_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.70,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_case_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matTrim = makeMat('mat_case_brass', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matInk = makeMat('mat_wet_ink', 'primary_surface', {
    color: pal.ink,
    roughness: 0.10,
    metalness: 0.16,
    clearcoat: 0.88,
    clearcoatRoughness: 0.08,
    surfaceFinish: 'glossy'
  });
  const matJade = makeMat('mat_celadon_jade', 'secondary_trim', {
    color: pal.jade,
    roughness: 0.20,
    metalness: 0.08,
    clearcoat: 0.55,
    clearcoatRoughness: 0.18
  });
  const matInkstick = makeMat('mat_pine_inkstick', 'stone_mineral', {
    color: pal.inkstick,
    roughness: 0.52,
    metalness: 0.08
  });
  const matBrushWood = makeMat('mat_brush_shaft', 'wood_natural', {
    color: pal.brushWood,
    roughness: 0.62,
    metalness: 0.03
  });
  const matBristle = makeMat('mat_brush_bristle', 'cloth_accent', {
    color: pal.bristle,
    roughness: 0.86,
    metalness: 0.0
  });
  const matGem = makeMat('mat_inkstone_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.14,
    metalness: 0.14,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.duan_purple_slate;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_inkstone_slate) matByName.mat_inkstone_slate.color.set(p.stone);
    if (matByName.mat_inkstone_relief) matByName.mat_inkstone_relief.color.set(p.stoneDark);
    if (matByName.mat_case_wood) matByName.mat_case_wood.color.set(p.wood);
    if (matByName.mat_case_wood_dark) matByName.mat_case_wood_dark.color.set(p.woodDark);
    if (matByName.mat_case_brass) matByName.mat_case_brass.color.set(p.trim);
    if (matByName.mat_wet_ink) matByName.mat_wet_ink.color.set(p.ink);
    if (matByName.mat_celadon_jade) matByName.mat_celadon_jade.color.set(p.jade);
    if (matByName.mat_pine_inkstick) matByName.mat_pine_inkstick.color.set(p.inkstick);
    if (matByName.mat_brush_shaft) matByName.mat_brush_shaft.color.set(p.brushWood);
    if (matByName.mat_brush_bristle) matByName.mat_brush_bristle.color.set(p.bristle);
    if (matByName.mat_inkstone_gem) {
      matByName.mat_inkstone_gem.color.set(gHex);
      setDayEmissive(matByName.mat_inkstone_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_inkstone_gem, gHex, 1.35);
    }
  });

  // 1. Primary Rosewood Presentation Tray + Corner Feet + Brass Hardware
  const trayGeo = makeRecessedPanel(
    L.boxW,
    L.boxH,
    L.boxD,
    0.030 * S,
    L.boxH * 0.68,
    0.012 * S,
    { upAxis: '+y' }
  );
  const trayMesh = markNamedPart(makeMesh('inkstone_tray_base', trayGeo, matWood));
  trayMesh.position.set(0, L.footH + L.boxH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.068 * S, L.footH + 0.008 * S, 0.068 * S, 0.010 * S, 2, L.smoothness, 0.88)
  );
  const cornerBracketGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.032 * S, L.boxH * 0.86, 0.032 * S, 0.006 * S, 1, 2.6)
  );
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tray_foot_${tag}`, footGeo, matWoodDark);
      foot.position.set(sx * (L.boxW * 0.5 - 0.044 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.boxD * 0.5 - 0.044 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`tray_corner_${tag}`, cornerBracketGeo, matTrim);
      bracket.position.set(sx * (L.boxW * 0.5 - 0.009 * S), L.footH + L.boxH * 0.5, sz * (L.boxD * 0.5 - 0.009 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`tray_rivet_${tag}`, rivetGeo, matTrim);
      rivet.position.set(sx * (L.boxW * 0.5 - 0.006 * S), L.footH + L.boxH * 0.72, sz * (L.boxD * 0.5 + 0.007 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  // Rear Brass Barrel Hinges (Back-3/4 Polish)
  const hingeBarrelGeo = makeLatheProfile(
    [
      [0, -0.026 * S],
      [L.rHinge, -0.024 * S],
      [L.rHinge * 1.15, -0.010 * S],
      [L.rHinge * 1.15, 0.010 * S],
      [L.rHinge, 0.024 * S],
      [0, 0.026 * S]
    ],
    10
  );
  for (const [hi, hx] of [[1, -L.boxW * 0.28], [2, L.boxW * 0.28]]) {
    const hinge = makeMesh(`tray_hinge_${hi}`, hingeBarrelGeo, matTrim);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.005 * S);
    animGroup.add(hinge);
  }
  hingeBarrelGeo.dispose();

  // Front Ruyi-Cloud Brass Lock Escutcheon + Jade Seal Bead
  const claspPts = [
    [-0.044 * S, 0.026 * S],
    [0.044 * S, 0.026 * S],
    [0.052 * S, 0.004 * S],
    [0.032 * S, -0.026 * S],
    [0.0, -0.036 * S],
    [-0.032 * S, -0.026 * S],
    [-0.052 * S, 0.004 * S]
  ];
  const claspGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(claspPts, 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 })
  );
  const claspMesh = markNamedPart(makeMesh('tray_clasp_plate', claspGeo, matTrim));
  claspMesh.position.set(0, L.footH + L.boxH * 0.54, L.boxD * 0.5 + 0.005 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const claspGem = markNamedPart(makeMesh('tray_clasp_gem', claspGemGeo, matGem, false));
  claspGem.position.set(0, L.footH + L.boxH * 0.54, L.boxD * 0.5 + 0.016 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  // Front Scholar Plaque Decal on Tray
  const matFrontDecal = makeCanvasDecal('mat_tray_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B1F12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(w * 0.5 - 22, h * 0.5 - 22, 44, 44);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w * 0.5 - 16, h * 0.5 - 16, 32, 32);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DUAN', w * 0.5, h * 0.5 + 1, 30);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('tray_front_plaque', trayMesh, matFrontDecal, [0.11 * S, 0.042 * S], {
    face: '+z',
    offsetUV: [-L.boxW * 0.26, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Carved Duan Inkstone Body + Crescent Ink Pool + Auspicious Cloud Relief
  const stoneGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(
      L.stoneW,
      L.stoneH,
      L.stoneD,
      0.038 * S,
      L.stoneH * 0.44,
      0.012 * S,
      { upAxis: '+y' }
    )
  );
  const stoneMesh = markNamedPart(makeMesh('inkstone_slab_body', stoneGeo, matStone));
  stoneMesh.position.set(0, L.stoneBaseY + L.stoneH * 0.5, 0);
  animGroup.add(stoneMesh);
  stoneGeo.dispose();

  // Inner Carved Stone Step Rim separating Ink Pool (rear -Z) and Grinding Hall (front +Z)
  const poolCenterZ = -L.stoneD * 0.24;
  const poolW = L.stoneW * 0.62;
  const poolD = L.stoneD * 0.24;
  const dividerGeo = bakeConvexEdgeHighlight(
    makeTaperedTube(
      [
        [-poolW * 0.48, 0, poolCenterZ + poolD * 0.46],
        [-poolW * 0.24, 0, poolCenterZ + poolD * 0.62],
        [0, 0, poolCenterZ + poolD * 0.68],
        [poolW * 0.24, 0, poolCenterZ + poolD * 0.62],
        [poolW * 0.48, 0, poolCenterZ + poolD * 0.46]
      ],
      [0.011 * S, 0.013 * S, 0.014 * S, 0.013 * S, 0.011 * S],
      14,
      8,
      { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true }
    )
  );
  const dividerMesh = markNamedPart(makeMesh('ink_pool_divider', dividerGeo, matStoneCarved));
  dividerMesh.position.set(0, L.grindingY + 0.004 * S, 0);
  animGroup.add(dividerMesh);
  dividerGeo.dispose();

  // Glossy Liquid Black Ink Pool inside Rear Basin
  const inkPoolPts = [];
  const poolSeg = 18;
  for (let i = 0; i < poolSeg; i++) {
    const a = (i / poolSeg) * Math.PI * 2;
    const rx = poolW * 0.44;
    const rz = poolD * 0.46;
    const px = Math.cos(a) * rx;
    const pz = Math.sin(a) * rz + Math.cos(a * 2) * (0.006 * S);
    inkPoolPts.push([px, pz]);
  }
  const inkPoolGeo = makeBeveledExtrude(inkPoolPts, 0.010 * S, 0.003 * S, {
    axis: 'y',
    bevelSegments: 2
  });
  const inkPoolMesh = markNamedPart(makeMesh('ink_pool_liquid', inkPoolGeo, matInk));
  inkPoolMesh.position.set(0, L.grindingY + 0.005 * S, poolCenterZ);
  animGroup.add(inkPoolMesh);
  inkPoolGeo.dispose();

  // Relief-Carved Auspicious Cloud Scrolls along Upper Stone Head (硯額)
  const cloudConfigs = [
    { name: 'stone_cloud_center', x: 0, z: -L.stoneD * 0.43, r: 0.024 * S, sx: 1.85, sy: 0.55, sz: 0.82, seed: 11 },
    { name: 'stone_cloud_l', x: L.stoneW * 0.25, z: -L.stoneD * 0.41, r: 0.019 * S, sx: 1.55, sy: 0.52, sz: 0.85, seed: 23 },
    { name: 'stone_cloud_r', x: -L.stoneW * 0.25, z: -L.stoneD * 0.41, r: 0.019 * S, sx: 1.55, sy: 0.52, sz: 0.85, seed: 37 }
  ];
  for (const cfg of cloudConfigs) {
    const cGeo = bakeConvexEdgeHighlight(
      makeSmoothBlob(cfg.r, {
        wSeg: 12,
        hSeg: 8,
        amp: 0.10,
        freq: 3.2,
        scaleX: cfg.sx,
        scaleY: cfg.sy,
        scaleZ: cfg.sz,
        seed: cfg.seed
      })
    );
    const cloud = makeMesh(cfg.name, cGeo, matStoneCarved);
    cloud.position.set(cfg.x, L.stoneTopY - 0.002 * S, cfg.z);
    cloud.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(cloud);
    cGeo.dispose();
  }

  // Carved Corner Scroll Bosses on Front Stone Rim
  const scrollBossGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.056 * S, 0.012 * S, 0.026 * S, 0.005 * S, 2, 2.3)
  );
  for (const sx of [-1, 1]) {
    const boss = makeMesh(`stone_front_scroll_${sx > 0 ? 'l' : 'r'}`, scrollBossGeo, matStoneCarved);
    boss.position.set(sx * L.stoneW * 0.30, L.stoneTopY - 0.001 * S, L.stoneD * 0.43);
    animGroup.add(boss);
  }
  scrollBossGeo.dispose();

  // Subtle Jade Medallion Set into the Upper Stone Crown (Glows Softly in Night Mode)
  const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  const crownGem = makeMesh('stone_crown_gem', crownGemGeo, matGem, false);
  crownGem.scale.set(1.2, 0.55, 1.0);
  crownGem.position.set(0, L.stoneTopY + 0.006 * S, -L.stoneD * 0.43);
  animGroup.add(crownGem);
  crownGemGeo.dispose();

  // 3. Hinged Hollow Carved Rosewood Lid (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeRecessedPanel(
    L.boxW,
    L.lidH,
    L.boxD,
    0.028 * S,
    L.lidH * 0.64,
    0.013 * S,
    { upAxis: '-y' }
  );
  const lidMesh = markNamedPart(makeMesh('inkstone_lid_shell', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Raised Carved Plaque on Lid Top + Brass Corner Inlays
  const lidPlaqueGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.boxW * 0.78, 0.014 * S, L.boxD * 0.78, 0.008 * S, 2, L.smoothness)
  );
  const lidPlaque = markNamedPart(makeMesh('lid_top_plaque', lidPlaqueGeo, matWoodDark));
  lidPlaque.position.set(0, L.lidH + 0.003 * S, L.boxD * 0.5);
  lidOffset.add(lidPlaque);
  lidPlaqueGeo.dispose();

  const inlayGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.036 * S, 0.010 * S, 0.036 * S, 0.005 * S, 1, 2.5)
  );
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const inlay = makeMesh(`lid_inlay_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, inlayGeo, matTrim);
      inlay.position.set(
        sx * (L.boxW * 0.36),
        L.lidH + 0.004 * S,
        L.boxD * 0.5 + sz * (L.boxD * 0.36)
      );
      lidOffset.add(inlay);
    }
  }
  inlayGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.044 * S, 0.046 * S, 0.016 * S, 0.005 * S, 1, 2.6)
  );
  const haspMesh = makeMesh('lid_front_hasp', haspGeo, matTrim);
  haspMesh.position.set(0, 0.006 * S, L.boxD + 0.007 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // Traditional East Asian Wadang Medallion Decal on Lid Top
  const matLidMedallion = makeCanvasDecal('mat_lid_medallion_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: '#3E2216',
      primaryColor: '#D4A24C',
      accentColor: '#FFF6E5'
    });
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.28, clipCircle: true });
  const medallionDiam = Math.min(L.boxW, L.boxD) * 0.52;
  mountSurfaceDecal('lid_top_medallion', lidPlaque, matLidMedallion, [medallionDiam, medallionDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 4. Optional Scholar's Calligraphy Set (Structure Knob: adds/removes meshes)
  if (hasCalligraphySet) {
    // Low-Profile Gilded Pine-Soot Inkstick Resting in the Grinding Hall (Clears Closed Lid)
    const stickW = 0.042 * S;
    const stickH = 0.018 * S;
    const stickL = L.stoneD * 0.34;
    const stickGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(stickW, stickH, stickL, 0.005 * S, 2, 2.5)
    );
    const stickMesh = markNamedPart(makeMesh('inkstick_body', stickGeo, matInkstick));
    stickMesh.position.set(-L.stoneW * 0.14, L.grindingY + stickH * 0.5, L.stoneD * 0.12);
    stickMesh.rotation.y = 0.28;
    animGroup.add(stickMesh);
    stickGeo.dispose();

    const matStickDecal = makeCanvasDecal('mat_inkstick_gold_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#201E24';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F2C96B';
      ctx2d.font = 'bold 28px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('INK', w * 0.5, h * 0.5, w - 32);
    }, { width: 128, height: 256, roughness: 0.32, metalness: 0.35 });
    mountSurfaceDecal('inkstick_gold_inscription', stickMesh, matStickDecal, [stickW * 0.72, stickL * 0.76], {
      face: '+y',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    // Stepped Side Scholar Accessory Deck (+X Side, Outside Lid Sweep Envelope)
    const deckGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.010 * S, 2, L.smoothness)
    );
    const deckMesh = markNamedPart(makeMesh('scholar_side_deck', deckGeo, matWood));
    deckMesh.position.set(L.deckCenterX, L.footH + L.deckH * 0.5, 0);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    const deckFootGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.048 * S, L.footH + 0.006 * S, 0.048 * S, 0.008 * S, 1, 2.4)
    );
    for (const sz of [-1, 1]) {
      const dFoot = makeMesh(`deck_foot_${sz > 0 ? 'f' : 'b'}`, deckFootGeo, matWoodDark);
      dFoot.position.set(L.deckCenterX + L.deckW * 0.16, (L.footH + 0.006 * S) * 0.5, sz * (L.deckD * 0.36));
      animGroup.add(dFoot);
    }
    deckFootGeo.dispose();

    // 3-Peak Bronze Mountain Brush Rest (筆山) on Rear Side Deck
    const mtnPts = [
      [-0.056 * S, 0],
      [-0.046 * S, 0.032 * S],
      [-0.026 * S, 0.018 * S],
      [0, 0.054 * S],
      [0.026 * S, 0.018 * S],
      [0.046 * S, 0.032 * S],
      [0.056 * S, 0]
    ];
    const mtnGeo = bakeConvexEdgeHighlight(
      makeBeveledExtrude(mtnPts, 0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 })
    );
    const mtnMesh = markNamedPart(makeMesh('brush_rest_mountain', mtnGeo, matTrim));
    mtnMesh.position.set(L.deckCenterX + 0.008 * S, L.deckTopY - 0.002 * S, -L.deckD * 0.24);
    mtnMesh.rotation.y = Math.PI * 0.5;
    animGroup.add(mtnMesh);
    mtnGeo.dispose();

    // Scholar's Calligraphy Brush Resting Across the Mountain Peaks
    const brushShaftGeo = makeLatheProfile(
      [
        [0, -0.14 * S],
        [L.rBrush * 0.85, -0.138 * S],
        [L.rBrush * 0.96, -0.02 * S],
        [L.rBrush * 1.12, 0.065 * S],
        [0, 0.068 * S]
      ],
      12
    );
    const brushShaft = markNamedPart(makeMesh('calligraphy_brush_shaft', brushShaftGeo, matBrushWood));
    brushShaft.rotation.x = Math.PI * 0.5;
    brushShaft.rotation.z = -0.12;
    brushShaft.position.set(L.deckCenterX + 0.018 * S, L.deckTopY + 0.028 * S, -L.deckD * 0.14);
    animGroup.add(brushShaft);
    brushShaftGeo.dispose();

    const brushTipGeo = makeLatheProfile(
      [
        [0, 0],
        [L.rBrush * 1.08, 0.004 * S],
        [L.rBrush * 1.16, 0.018 * S],
        [L.rBrush * 0.58, 0.044 * S],
        [0, 0.056 * S]
      ],
      12
    );
    const brushTip = makeMesh('calligraphy_brush_tip', brushTipGeo, matBristle);
    brushTip.rotation.x = Math.PI * 0.5;
    brushTip.rotation.z = -0.12;
    brushTip.position.set(L.deckCenterX + 0.010 * S, L.deckTopY + 0.028 * S, -L.deckD * 0.14 + 0.064 * S);
    animGroup.add(brushTip);
    brushTipGeo.dispose();

    // Celadon Jade Water Dropper (水滴) on Front Side Deck (Sum-of-Radii Spaced from Brush Rest)
    const dropperZ = L.deckD * 0.25;
    const dropperGeo = makeLatheProfile(
      [
        [0, 0],
        [L.rDropper * 0.68, 0.002 * S],
        [L.rDropper * 1.02, 0.020 * S],
        [L.rDropper * 0.96, 0.036 * S],
        [L.rDropper * 0.52, 0.048 * S],
        [L.rDropper * 0.24, 0.052 * S],
        [0, 0.054 * S]
      ],
      16
    );
    const dropperMesh = markNamedPart(makeMesh('water_dropper_body', dropperGeo, matJade));
    dropperMesh.position.set(L.deckCenterX + 0.008 * S, L.deckTopY - 0.002 * S, dropperZ);
    animGroup.add(dropperMesh);
    dropperGeo.dispose();

    const spoutGeo = makeTaperedTube(
      [
        [0, 0.024 * S, 0],
        [-0.028 * S, 0.032 * S, 0.008 * S],
        [-0.046 * S, 0.040 * S, 0.012 * S]
      ],
      [0.011 * S, 0.0075 * S, 0.0045 * S],
      10,
      8,
      { capEnds: true }
    );
    const spoutMesh = makeMesh('water_dropper_spout', spoutGeo, matJade);
    spoutMesh.position.set(L.deckCenterX + 0.008 * S, L.deckTopY - 0.002 * S, dropperZ);
    animGroup.add(spoutMesh);
    spoutGeo.dispose();

    const dropperCapGeo = makeLatheProfile(
      [
        [0, 0],
        [0.011 * S, 0.002 * S],
        [0.013 * S, 0.009 * S],
        [0.007 * S, 0.015 * S],
        [0, 0.017 * S]
      ],
      10
    );
    const dropperCap = makeMesh('water_dropper_finial', dropperCapGeo, matTrim);
    dropperCap.position.set(L.deckCenterX + 0.008 * S, L.deckTopY + 0.049 * S, dropperZ);
    animGroup.add(dropperCap);
    dropperCapGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.grindingY, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.stoneW * 0.34, L.stoneTopY, L.stoneD * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.012 * S, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_inkstone_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_inkstone_lid',
    type: 'box',
    parentNode: lidOffset,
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