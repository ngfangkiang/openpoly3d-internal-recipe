// Asset: mossy_granite_headstone | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (biome_rock_scatter) | Rig: static_diorama
// Sculpted Gothic-arch granite headstone with layered vinyl moss, ivy, engraved plaque, and wrought-iron lantern.

export const meta = {
  id: 'mossy_granite_headstone',
  name: 'Mossy Granite Headstone',
  pack: 'victorian_gothic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'environmental_storytelling', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['graveyard', 'headstone', 'tombstone', 'granite', 'moss', 'victorian', 'gothic', 'scatter', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    front_offering: 'Front lower plinth ledge for placing flowers, candles, or small quest offerings',
    top_stack: 'Crown apex of the headstone arch for perched birds, crows, or floating status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'highland_granite',
      options: ['highland_granite', 'obsidian_crypt', 'weathered_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    headstoneHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    mossCoverage: {
      type: 'select',
      group: 'structure',
      default: 'lush',
      options: ['lush', 'light', 'barren']
    },
    hasLanternAndOfferings: {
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
      label: 'Lush Highland Headstone',
      values: {
        colorway: 'highland_granite',
        accentColor: '',
        headstoneHeight: 1.08,
        mossCoverage: 'lush',
        hasLanternAndOfferings: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Bare Sandstone Marker',
      values: {
        colorway: 'weathered_sandstone',
        accentColor: '',
        headstoneHeight: 0.80,
        mossCoverage: 'barren',
        hasLanternAndOfferings: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Crypt Monument',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '',
        headstoneHeight: 1.35,
        mossCoverage: 'lush',
        hasLanternAndOfferings: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Midnight Lantern Vigil',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '#00E5FF',
        headstoneHeight: 1.15,
        mossCoverage: 'light',
        hasLanternAndOfferings: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Moss-Trimmed Sandstone',
      values: {
        colorway: 'weathered_sandstone',
        accentColor: '#FF9E2C',
        headstoneHeight: 0.95,
        mossCoverage: 'light',
        hasLanternAndOfferings: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wrought_iron_cemetery_gate',
    'gothic_stone_mausoleum',
    'gnarled_graveyard_oak',
    'weathered_stone_angel_statue'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeGroup, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeSmoothBlob, makeTaperedTube,
    makeGroundFoliageClump, makeFoliageAlphaTexture,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['highland_granite', 'obsidian_crypt', 'weathered_sandstone'], 'highland_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const headstoneHeight = clamp(options.headstoneHeight, 0.80, 1.35, 1.08);
  const mossCoverage = pick(options.mossCoverage, ['lush', 'light', 'barren'], 'lush');
  const hasLanternAndOfferings = options.hasLanternAndOfferings !== undefined ? Boolean(options.hasLanternAndOfferings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    headstoneHeight,
    mossCoverage,
    hasLanternAndOfferings,
    nightMode,
    scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    highland_granite: {
      granite: '#7B838E',
      plinth: '#5B626E',
      trim: '#959DA8',
      soil: '#5A4634',
      moss: '#4F9642',
      ivy: '#2F6F3F',
      iron: '#363D47',
      brass: '#C99A49',
      glow: '#FF9E2C'
    },
    obsidian_crypt: {
      granite: '#4C5360',
      plinth: '#353B45',
      trim: '#6C7585',
      soil: '#423830',
      moss: '#3E7D4E',
      ivy: '#26593C',
      iron: '#282E38',
      brass: '#B88D48',
      glow: '#00E5FF'
    },
    weathered_sandstone: {
      granite: '#A8967A',
      plinth: '#85745C',
      trim: '#C4B397',
      soil: '#6E553B',
      moss: '#639C44',
      ivy: '#3E733B',
      iron: '#453F3A',
      brass: '#D4A24C',
      glow: '#FFAE38'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.highland_granite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const moundW = 1.18 * S;
  const moundH = 0.11 * S;
  const moundD = 0.86 * S;
  const plinthBotW = 0.84 * S;
  const plinthBotH = 0.13 * S;
  const plinthBotD = 0.48 * S;
  const plinthTopW = 0.68 * S;
  const plinthTopH = 0.10 * S;
  const plinthTopD = 0.34 * S;
  const slabW = 0.54 * S;
  const slabH = headstoneHeight * S;
  const slabD = 0.145 * S;
  const plinthBotY = moundH - 0.025 * S;
  const plinthTopY = plinthBotY + plinthBotH - 0.014 * S;
  const slabBaseY = plinthTopY + plinthTopH - 0.024 * S;

  const L = strictLayout({
    S,
    smoothness: roleProfile.smoothness || 2.4,
    moundW, moundH, moundD,
    plinthBotW, plinthBotH, plinthBotD, plinthBotY,
    plinthTopW, plinthTopH, plinthTopD, plinthTopY,
    slabW, slabH, slabD, slabBaseY
  });

  const matGranite = makeMat('mat_headstone_granite', 'stone_mineral', {
    color: pal.granite,
    roughness: 0.88,
    metalness: 0.03,
    weathering: 'subtle',
    aoBottom: 0.56
  });
  const matPlinth = makeMat('mat_headstone_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.84,
    metalness: 0.04,
    weathering: 'subtle',
    aoBottom: 0.52
  });
  const matTrimStone = makeMat('mat_headstone_trim', 'stone_mineral', {
    color: pal.trim,
    roughness: 0.80,
    metalness: 0.04,
    weathering: 'subtle'
  });
  const matSoil = makeMat('mat_headstone_soil', 'primary_surface', {
    color: pal.soil,
    roughness: 0.91,
    metalness: 0.01,
    aoBottom: 0.48
  });
  const matMoss = makeMat('mat_headstone_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.78,
    metalness: 0.02,
    aoBottom: 0.56
  });
  const matIvy = makeMat('mat_headstone_ivy', 'primary_surface', {
    color: pal.ivy,
    roughness: 0.66,
    metalness: 0.03
  });
  const matIron = makeMat('mat_headstone_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_headstone_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matWax = makeMat('mat_headstone_wax', 'organic_skin', {
    color: '#F5EAD6',
    roughness: 0.44,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_headstone_glass', 'glass_clear', {
    color: '#A9D6E5',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.40,
    depthWrite: false
  });
  const matGlow = makeMat('mat_headstone_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.06,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const grassTex = makeFoliageAlphaTexture('grass_tuft', {
    size: 128,
    seed: 19,
    baseColor: pal.ivy,
    tipColor: pal.moss
  });
  const matGrassCard = makeMat('mat_headstone_grass_card', 'primary_surface', {
    color: '#FFFFFF',
    map: grassTex,
    alphaTest: 0.35,
    roughness: 0.80,
    metalness: 0.02,
    side: THREE.DoubleSide,
    aoBottom: 0.48
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.highland_granite;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_headstone_granite) matByName.mat_headstone_granite.color.set(p.granite);
    if (matByName.mat_headstone_plinth) matByName.mat_headstone_plinth.color.set(p.plinth);
    if (matByName.mat_headstone_trim) matByName.mat_headstone_trim.color.set(p.trim);
    if (matByName.mat_headstone_soil) matByName.mat_headstone_soil.color.set(p.soil);
    if (matByName.mat_headstone_moss) matByName.mat_headstone_moss.color.set(p.moss);
    if (matByName.mat_headstone_ivy) matByName.mat_headstone_ivy.color.set(p.ivy);
    if (matByName.mat_headstone_iron) matByName.mat_headstone_iron.color.set(p.iron);
    if (matByName.mat_headstone_brass) matByName.mat_headstone_brass.color.set(p.brass);
    if (matByName.mat_headstone_glow) {
      matByName.mat_headstone_glow.color.set(gHex);
      setDayEmissive(matByName.mat_headstone_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_headstone_glow, gHex, 1.55);
    }
  });

  // 1. Grounded Diorama Earth Mound & Border Stones
  const moundGeo = makeRoundedBox(L.moundW, L.moundH, L.moundD, 0.045 * S, 2, 2.35, 0.88);
  const moundMesh = markNamedPart(makeMesh('grave_earth_mound', moundGeo, matSoil));
  moundMesh.position.set(0, L.moundH * 0.5, 0.03 * S);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const cobbleGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.068 * S, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.05, seed: 11
  }));
  const cobbleCoords = [
    [-0.42, 0.30, 0.18], [-0.14, 0.36, -0.08], [0.16, 0.35, 0.12],
    [0.44, 0.28, -0.22], [-0.46, -0.24, 0.30], [0.45, -0.26, -0.15]
  ];
  for (let i = 0; i < cobbleCoords.length; i++) {
    const [cx, cz, cyRot] = cobbleCoords[i];
    const cob = makeMesh(`grave_kerb_stone_${i + 1}`, cobbleGeo, i % 2 === 0 ? matPlinth : matGranite);
    cob.position.set(cx * S, L.moundH * 0.62, cz * S);
    cob.rotation.set((rand() - 0.5) * 0.06, cyRot, (rand() - 0.5) * 0.06);
    animGroup.add(cob);
  }
  cobbleGeo.dispose();

  // 2. Two-Tier Stepped Granite Plinth
  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBotW, L.plinthBotH, L.plinthBotD, 0.022 * S, 2, L.smoothness, 0.96));
  const plinthBot = markNamedPart(makeMesh('headstone_plinth_lower', plinthBotGeo, matPlinth));
  plinthBot.position.set(0, L.plinthBotY + L.plinthBotH * 0.5, -0.02 * S);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.018 * S, 2, L.smoothness, 0.94));
  const plinthTop = markNamedPart(makeMesh('headstone_plinth_upper', plinthTopGeo, matGranite));
  plinthTop.position.set(0, L.plinthTopY + L.plinthTopH * 0.5, -0.03 * S);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  // 3. Tilted Gothic-Arch Headstone Assembly
  const slabGroup = markNamedPart(makeGroup('headstone_slab_group'));
  slabGroup.position.set(0, L.slabBaseY, -0.03 * S);
  slabGroup.rotation.set(0.024, 0.018, -0.038);
  animGroup.add(slabGroup);

  const halfW = L.slabW * 0.5;
  const shoulderY = L.slabH * 0.66;
  const archTopY = L.slabH;
  const slabPts = [
    [-halfW, 0],
    [halfW, 0],
    [halfW * 0.97, shoulderY],
    [halfW * 0.84, shoulderY + L.slabH * 0.06],
    [halfW * 0.72, shoulderY + L.slabH * 0.14],
    [halfW * 0.48, shoulderY + L.slabH * 0.24],
    [halfW * 0.20, shoulderY + L.slabH * 0.31],
    [0, archTopY],
    [-halfW * 0.20, shoulderY + L.slabH * 0.31],
    [-halfW * 0.48, shoulderY + L.slabH * 0.24],
    [-halfW * 0.72, shoulderY + L.slabH * 0.14],
    [-halfW * 0.84, shoulderY + L.slabH * 0.06],
    [-halfW * 0.97, shoulderY]
  ];
  const slabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(slabPts, L.slabD, 0.018 * S, {
    axis: 'z',
    cornerRadius: 0.014 * S,
    bevelSegments: 2,
    bevelDepth: 0.016 * S
  }));
  const slabMesh = markNamedPart(makeMesh('headstone_main_slab', slabGeo, matGranite));
  slabGroup.add(slabMesh);
  slabGeo.dispose();

  // Flanking Carved Stone Bolsters
  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, L.slabH * 0.36, L.slabD + 0.028 * S, 0.016 * S, 2, 2.4, 0.78));
  for (const sgn of [-1, 1]) {
    const bolster = makeMesh(`headstone_bolster_${sgn > 0 ? 'l' : 'r'}`, bolsterGeo, matPlinth);
    bolster.position.set(sgn * (halfW + 0.018 * S), L.slabH * 0.17, 0);
    slabGroup.add(bolster);
  }
  bolsterGeo.dispose();

  // Gothic Apex Cross Finial
  const finialStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.15 * S, 0.042 * S, 0.008 * S, 1, 2.5));
  const finialStem = markNamedPart(makeMesh('headstone_finial_stem', finialStemGeo, matTrimStone));
  finialStem.position.set(0, archTopY + 0.045 * S, 0);
  slabGroup.add(finialStem);
  finialStemGeo.dispose();

  const finialBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.036 * S, 0.038 * S, 0.007 * S, 1, 2.5));
  const finialBar = makeMesh('headstone_finial_crossbar', finialBarGeo, matTrimStone);
  finialBar.position.set(0, archTopY + 0.068 * S, 0);
  slabGroup.add(finialBar);
  finialBarGeo.dispose();

  // Front Recessed Epitaph Panel & Engraved Decal
  const panelW = L.slabW * 0.70;
  const panelH = L.slabH * 0.48;
  const panelD = 0.036 * S;
  const epitaphPanelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.034 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
  const epitaphPanel = markNamedPart(makeMesh('headstone_epitaph_panel', epitaphPanelGeo, matTrimStone));
  epitaphPanel.position.set(0, L.slabH * 0.42, L.slabD * 0.5 + panelD * 0.5 - 0.006 * S);
  slabGroup.add(epitaphPanel);
  epitaphPanelGeo.dispose();

  const matEpitaphDecal = makeCanvasDecal('mat_headstone_epitaph_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B525C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA4B0';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#333840';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);

    ctx2d.strokeStyle = '#B8C0CA';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 110, 36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 84);
    ctx2d.lineTo(w * 0.5, 136);
    ctx2d.moveTo(w * 0.5 - 24, 110);
    ctx2d.lineTo(w * 0.5 + 24, 110);
    ctx2d.stroke();

    ctx2d.fillStyle = '#2B3038';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.fillText('IN MEMORIAM', w * 0.5, 212, w - 96);
    ctx2d.font = 'italic 30px Georgia, serif';
    ctx2d.fillText('A.D. MDCCCLXXXIV', w * 0.5, 266, w - 96);

    ctx2d.fillStyle = '#6E7782';
    for (const ly of [318, 354, 390]) {
      const lw = ly === 390 ? w * 0.42 : w * 0.62;
      ctx2d.fillRect((w - lw) * 0.5, ly, lw, 10);
    }
  }, { width: 512, height: 512, roughness: 0.86, metalness: 0.04, transparent: false });

  mountSurfaceDecal('headstone_epitaph_text', epitaphPanel, matEpitaphDecal, [panelW * 0.78, panelH * 0.78], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.018 * S,
    surfaceOffset: 0.004 * S,
    parent: slabGroup
  });

  // Back 3/4 Masonry Relief & Medallion Detail
  const backPanelGeo = makeRecessedPanel(L.slabW * 0.64, L.slabH * 0.42, 0.028 * S, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const backPanel = makeMesh('headstone_back_relief', backPanelGeo, matPlinth);
  backPanel.position.set(0, L.slabH * 0.42, -(L.slabD * 0.5 + 0.008 * S));
  slabGroup.add(backPanel);
  backPanelGeo.dispose();

  const backMedallionGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, -0.012 * S], [0.072 * S, -0.012 * S], [0.068 * S, 0.008 * S], [0.046 * S, 0.016 * S], [0, 0.018 * S]],
    14
  ));
  const backMedallion = makeMesh('headstone_back_medallion', backMedallionGeo, matTrimStone);
  backMedallion.rotation.x = -Math.PI * 0.5;
  backMedallion.position.set(0, L.slabH * 0.73, -(L.slabD * 0.5 + 0.006 * S));
  slabGroup.add(backMedallion);
  backMedallionGeo.dispose();

  // Front Brass Corner Rosettes
  const rosetteGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const ros = makeMesh(`headstone_rosette_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rosetteGeo, matBrass);
      ros.position.set(sx * (panelW * 0.44), L.slabH * 0.42 + sy * (panelH * 0.44), L.slabD * 0.5 + panelD - 0.008 * S);
      slabGroup.add(ros);
    }
  }
  rosetteGeo.dispose();

  // 4. Layered Vinyl Moss Cushions, Ivy & Grass Tufts
  if (mossCoverage !== 'barren') {
    const mossCapGeo = makeSmoothBlob(0.115 * S, {
      wSeg: 12, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.42, scaleY: 0.52, scaleZ: 1.15, seed: 3
    });
    const mossShoulder = markNamedPart(makeMesh('moss_arch_cushion', mossCapGeo, matMoss));
    mossShoulder.position.set(halfW * 0.42, shoulderY + L.slabH * 0.21, 0.012 * S);
    mossShoulder.rotation.set(0.08, 0.12, -0.46);
    slabGroup.add(mossShoulder);
    mossCapGeo.dispose();

    const mossBaseGeo = makeSmoothBlob(0.095 * S, {
      wSeg: 10, hSeg: 7, amp: 0.16, freq: 3.1, scaleX: 1.50, scaleY: 0.48, scaleZ: 1.05, seed: 8
    });
    const mossSpots = [
      ['moss_plinth_front_l', 0.22 * S, L.plinthTopY + L.plinthTopH + 0.012 * S, 0.10 * S, 0.15],
      ['moss_plinth_rear_r', -0.20 * S, L.plinthTopY + L.plinthTopH + 0.010 * S, -0.14 * S, -0.35],
      ['moss_mound_r', -0.36 * S, L.moundH + 0.010 * S, 0.16 * S, 0.45]
    ];
    for (const [mName, mx, my, mz, mry] of mossSpots) {
      const m = makeMesh(mName, mossBaseGeo, matMoss);
      m.position.set(mx, my, mz);
      m.rotation.y = mry;
      animGroup.add(m);
    }
    mossBaseGeo.dispose();

    const tuftCoords = [
      [0.44 * S, 0.12 * S, 0.14 * S],
      [-0.44 * S, -0.06 * S, 0.12 * S],
      [0.28 * S, -0.28 * S, 0.13 * S]
    ];
    for (let ti = 0; ti < tuftCoords.length; ti++) {
      const [tx, tz, th] = tuftCoords[ti];
      const tuft = makeGroundFoliageClump(`grave_grass_tuft_${ti + 1}`, matGrassCard, {
        blades: 5,
        width: 0.13 * S,
        height: th,
        tiltDeg: 22
      });
      tuft.position.set(tx, L.moundH * 0.72, tz);
      tuft.rotation.y = ti * 1.1;
      animGroup.add(tuft);
    }

    if (mossCoverage === 'lush') {
      const mossCrownGeo = makeSmoothBlob(0.088 * S, {
        wSeg: 10, hSeg: 7, amp: 0.15, freq: 3.0, scaleX: 1.25, scaleY: 0.56, scaleZ: 1.15, seed: 17
      });
      const mossBackTop = makeMesh('moss_back_shoulder', mossCrownGeo, matMoss);
      mossBackTop.position.set(-halfW * 0.44, shoulderY + L.slabH * 0.18, -0.025 * S);
      mossBackTop.rotation.set(-0.12, -0.18, 0.48);
      slabGroup.add(mossBackTop);
      mossCrownGeo.dispose();

      const vinePts = [
        [halfW * 0.92, 0.02 * S, L.slabD * 0.36],
        [halfW * 1.03, L.slabH * 0.24, L.slabD * 0.44],
        [halfW * 1.01, L.slabH * 0.48, L.slabD * 0.20],
        [halfW * 0.92, shoulderY + 0.02 * S, L.slabD * 0.32],
        [halfW * 0.58, shoulderY + L.slabH * 0.18, L.slabD * 0.42]
      ];
      const vineGeo = makeTaperedTube(vinePts, [0.014 * S, 0.012 * S, 0.010 * S, 0.008 * S, 0.005 * S], 16, 6);
      const vineMesh = markNamedPart(makeMesh('headstone_ivy_vine', vineGeo, matIvy));
      slabGroup.add(vineMesh);
      vineGeo.dispose();

      const leafGeo = makeSmoothBlob(0.036 * S, {
        wSeg: 7, hSeg: 5, amp: 0.10, scaleX: 1.25, scaleY: 0.42, scaleZ: 0.95, seed: 23
      });
      for (let li = 1; li < vinePts.length; li++) {
        const [lx, ly, lz] = vinePts[li];
        const leaf = makeMesh(`headstone_ivy_leaf_${li}`, leafGeo, li % 2 === 0 ? matMoss : matIvy);
        leaf.position.set(lx + (li % 2 === 0 ? 0.012 * S : -0.010 * S), ly, lz + 0.012 * S);
        leaf.rotation.set(0.35, li * 0.65, -0.30);
        slabGroup.add(leaf);
      }
      leafGeo.dispose();
    }
  }

  // 5. Hero Asymmetry: Wrought-Iron Crook, Hanging Lantern & Votive Candles
  if (hasLanternAndOfferings) {
    const crookX = -L.plinthBotW * 0.5 - 0.08 * S;
    const crookZ = 0.04 * S;
    const crookTopY = L.slabBaseY + L.slabH * 0.84;
    const hookTipX = crookX + 0.16 * S;
    const hookTipY = crookTopY - 0.04 * S;

    const crookPts = [
      [crookX, L.moundH * 0.45, crookZ],
      [crookX, crookTopY * 0.52, crookZ],
      [crookX, crookTopY - 0.06 * S, crookZ],
      [crookX + 0.04 * S, crookTopY + 0.04 * S, crookZ],
      [crookX + 0.13 * S, crookTopY + 0.04 * S, crookZ],
      [hookTipX, hookTipY, crookZ]
    ];
    const crookGeo = makeTaperedTube(crookPts, [0.022 * S, 0.018 * S, 0.015 * S, 0.014 * S, 0.013 * S, 0.011 * S], 18, 8);
    const crookMesh = markNamedPart(makeMesh('lantern_iron_crook', crookGeo, matIron));
    animGroup.add(crookMesh);
    crookGeo.dispose();

    const collarGeo = makeLatheProfile(
      [[0, 0], [0.052 * S, 0], [0.044 * S, 0.04 * S], [0.026 * S, 0.06 * S], [0, 0.06 * S]],
      12
    );
    const crookCollar = makeMesh('lantern_post_collar', collarGeo, matIron);
    crookCollar.position.set(crookX, L.moundH * 0.72, crookZ);
    animGroup.add(crookCollar);
    collarGeo.dispose();

    const lanternTopY = hookTipY - 0.095 * S;
    makeStrutBetween('lantern_hang_chain', [hookTipX, hookTipY + 0.01 * S, crookZ], [hookTipX, lanternTopY, crookZ], 0.008 * S, matIron, {
      parent: animGroup,
      embed: 0.012 * S
    });

    const capGeo = makeLatheProfile(
      [[0, 0], [0.082 * S, 0], [0.064 * S, 0.045 * S], [0.024 * S, 0.072 * S], [0, 0.082 * S]],
      10
    );
    const lanternCap = markNamedPart(makeMesh('lantern_brass_cap', capGeo, matBrass));
    lanternCap.position.set(hookTipX, lanternTopY - 0.072 * S, crookZ);
    animGroup.add(lanternCap);
    capGeo.dispose();

    const lanternBodyH = 0.13 * S;
    const lanternCenterY = lanternTopY - 0.072 * S - lanternBodyH * 0.5;
    const lanternBaseGeo = makeLatheProfile(
      [[0, -0.028 * S], [0.062 * S, -0.028 * S], [0.074 * S, 0], [0, 0]],
      10
    );
    const lanternBase = makeMesh('lantern_iron_base', lanternBaseGeo, matIron);
    lanternBase.position.set(hookTipX, lanternCenterY - lanternBodyH * 0.5, crookZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const glassGeo = new THREE.CylinderGeometry(0.056 * S, 0.048 * S, lanternBodyH, 8, 1, false);
    const lanternGlass = makeMesh('lantern_glass_housing', glassGeo, matGlass, false);
    lanternGlass.position.set(hookTipX, lanternCenterY, crookZ);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci * Math.PI * 0.5) + Math.PI * 0.25;
      const sx = Math.cos(ang) * 0.058 * S;
      const sz = Math.sin(ang) * 0.058 * S;
      makeStrutBetween(
        `lantern_cage_bar_${ci + 1}`,
        [hookTipX + sx, lanternCenterY + lanternBodyH * 0.5, crookZ + sz],
        [hookTipX + sx * 0.88, lanternCenterY - lanternBodyH * 0.5, crookZ + sz * 0.88],
        0.006 * S,
        matIron,
        { parent: animGroup, embed: 0.008 * S }
      );
    }

    const flameGeo = makeLatheProfile(
      [[0, 0], [0.024 * S, 0.016 * S], [0.018 * S, 0.044 * S], [0, 0.068 * S]],
      10
    );
    const lanternFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
    lanternFlame.position.set(hookTipX, lanternCenterY - 0.032 * S, crookZ);
    animGroup.add(lanternFlame);

    // Pair of Votive Candles on Front Lower Plinth Ledge
    const ledgeY = L.plinthBotY + L.plinthBotH - 0.006 * S;
    const candleSpecs = [
      [1, 0.28 * S, 0.15 * S, 0.11 * S, 0.026 * S],
      [2, 0.21 * S, 0.17 * S, 0.075 * S, 0.022 * S]
    ];
    for (const [ci, cx, cz, ch, rCandle] of candleSpecs) {
      const cGeo = makeLatheProfile(
        [[0, 0], [rCandle, 0], [rCandle * 0.96, ch * 0.72], [rCandle * 1.04, ch * 0.92], [rCandle * 0.85, ch], [0, ch]],
        10
      );
      const candle = makeMesh(`votive_candle_${ci}`, cGeo, matWax);
      candle.position.set(cx, ledgeY, cz);
      animGroup.add(candle);
      cGeo.dispose();

      const cFlame = makeMesh(`votive_flame_${ci}`, flameGeo, matGlow, false);
      cFlame.scale.set(0.55, 0.55, 0.55);
      cFlame.position.set(cx, ledgeY + ch - 0.004 * S, cz);
      animGroup.add(cFlame);
    }
    flameGeo.dispose();
  }

  addSocket('front_offering', animGroup, [0, L.plinthBotY + L.plinthBotH, L.plinthBotD * 0.36], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.slabBaseY + L.slabH + 0.12 * S, -0.03 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_headstone_body',
    type: 'box',
    parentNode: animGroup,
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