// Asset: museum_stone_bust | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Classical sculpted stone bust on a wainscoted museum plinth with optional gilded laurel wreath, glass vitrine, and gallery uplights.

export const meta = {
  id: 'museum_stone_bust',
  name: 'Museum Stone Bust',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'museum_exhibit', 'customizable_colorway', 'night_spotlight'],
  sceneTags: ['museum', 'gallery', 'bust', 'sculpture', 'statue', 'plinth', 'marble', 'stone', 'classical', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top center of the plinth velvet riser beneath the stone bust',
    head_crown: 'Crown of the stone bust for laurel wreaths, hats, or gallery markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carrara_marble',
      options: ['carrara_marble', 'aged_travertine', 'obsidian_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.78,
      max: 1.32,
      step: 0.06
    },
    hasLaurelAndGlass: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGallerySpotlight: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Carrara Marble Gallery Bust',
      values: { colorway: 'carrara_marble', accentColor: '', plinthHeight: 1.05, hasLaurelAndGlass: true, hasGallerySpotlight: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travertine Plinth',
      values: { colorway: 'aged_travertine', accentColor: '', plinthHeight: 0.78, hasLaurelAndGlass: false, hasGallerySpotlight: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Obsidian Showcase',
      values: { colorway: 'obsidian_bronze', accentColor: '', plinthHeight: 1.32, hasLaurelAndGlass: true, hasGallerySpotlight: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'After-Hours Lit Exhibit',
      values: { colorway: 'carrara_marble', accentColor: '#FF9E2C', plinthHeight: 1.11, hasLaurelAndGlass: true, hasGallerySpotlight: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Classical Pedestal',
      values: { colorway: 'aged_travertine', accentColor: '#00E5FF', plinthHeight: 0.96, hasLaurelAndGlass: false, hasGallerySpotlight: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'gallery_display_vitrine',
    'museum_info_lectern',
    'classical_marble_column'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeVinylHead, makeHairCap,
    evalVinylHeadPoint, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carrara_marble', 'aged_travertine', 'obsidian_bronze'], 'carrara_marble');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.78, 1.32, 1.05);
  const hasLaurelAndGlass = options.hasLaurelAndGlass !== undefined ? Boolean(options.hasLaurelAndGlass) : true;
  const hasGallerySpotlight = options.hasGallerySpotlight !== undefined ? Boolean(options.hasGallerySpotlight) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, hasLaurelAndGlass, hasGallerySpotlight, nightMode, scale: scaleVal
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
    carrara_marble: {
      stone: '#E8E4DC',
      stoneShade: '#D6D0C6',
      plinth: '#5B3A29',
      plinthBase: '#3A261C',
      velvet: '#8B2635',
      brass: '#D4A24C',
      glass: '#CBEBFF',
      glow: '#FF9E2C'
    },
    aged_travertine: {
      stone: '#D6C4A4',
      stoneShade: '#BFA986',
      plinth: '#4C525C',
      plinthBase: '#323740',
      velvet: '#2A4E6E',
      brass: '#C99642',
      glass: '#D4EEF8',
      glow: '#FFD17A'
    },
    obsidian_bronze: {
      stone: '#424752',
      stoneShade: '#313640',
      plinth: '#2A2D34',
      plinthBase: '#1C1F24',
      velvet: '#6E2236',
      brass: '#E2B456',
      glass: '#B8E0F4',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.carrara_marble;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthH = plinthHeight * S;
  const plinthW = 0.56 * S;
  const plinthD = 0.56 * S;
  const baseStepH = 0.068 * S;
  const baseMoldH = 0.044 * S;
  const corniceH = 0.056 * S;
  const brassTrimH = 0.022 * S;
  const shaftH = plinthH - baseStepH - baseMoldH - corniceH - brassTrimH;
  const velvetH = 0.040 * S;
  const riserTopY = plinthH + velvetH;
  const socleH = 0.145 * S;
  const chestH = 0.285 * S;
  const neckH = 0.092 * S;
  const headH = 0.255 * S;
  const chestBaseY = riserTopY + socleH - 0.014 * S;
  const neckBaseY = chestBaseY + chestH - 0.016 * S;
  const headCenterY = neckBaseY + neckH + headH * 0.36;
  const vitrineW = plinthW - 0.03 * S;
  const vitrineD = plinthD - 0.03 * S;
  const vitrineH = socleH + chestH + neckH + headH + 0.13 * S;

  const L = strictLayout({
    S, plinthH, plinthW, plinthD, baseStepH, baseMoldH, corniceH, brassTrimH,
    shaftH, velvetH, riserTopY, socleH, chestH, neckH, headH,
    chestBaseY, neckBaseY, headCenterY, vitrineW, vitrineD, vitrineH,
    smooth: roleProfile.smoothness || 2.45
  });

  const matStone = makeMat('mat_bust_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'stone',
    weathering: 'subtle',
    aoMode: 'warm'
  });
  const matStoneShade = makeMat('mat_bust_stone_shade', 'stone_mineral', {
    color: pal.stoneShade,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: 'subtle',
    aoMode: 'warm'
  });
  const matPlinth = makeMat('mat_plinth_body', 'wood_natural', {
    color: pal.plinth,
    roughness: 0.68,
    metalness: 0.04,
    microKind: 'wood'
  });
  const matPlinthBase = makeMat('mat_plinth_base', 'secondary_trim', {
    color: pal.plinthBase,
    roughness: 0.76,
    metalness: 0.04,
    microKind: 'stone'
  });
  const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.01,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_museum_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_spotlight_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carrara_marble;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bust_stone) matByName.mat_bust_stone.color.set(p.stone);
    if (matByName.mat_bust_stone_shade) matByName.mat_bust_stone_shade.color.set(p.stoneShade);
    if (matByName.mat_plinth_body) matByName.mat_plinth_body.color.set(p.plinth);
    if (matByName.mat_plinth_base) matByName.mat_plinth_base.color.set(p.plinthBase);
    if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
    if (matByName.mat_museum_brass) matByName.mat_museum_brass.color.set(p.brass);
    if (matByName.mat_vitrine_glass) matByName.mat_vitrine_glass.color.set(p.glass);
    if (matByName.mat_spotlight_glow) {
      matByName.mat_spotlight_glow.color.set(gHex);
      setDayEmissive(matByName.mat_spotlight_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_spotlight_glow, gHex, 1.55);
    }
  });

  // ---- 1. Museum Plinth & Wainscoting ----
  const baseStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.14 * S, L.baseStepH, L.plinthD + 0.14 * S, 0.014 * S, 2, L.smooth));
  const baseStep = markNamedPart(makeMesh('plinth_base_step', baseStepGeo, matPlinthBase));
  baseStep.position.set(0, L.baseStepH * 0.5, 0);
  animGroup.add(baseStep);
  baseStepGeo.dispose();

  const baseMoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.06 * S, L.baseMoldH, L.plinthD + 0.06 * S, 0.010 * S, 2, L.smooth));
  const baseMold = markNamedPart(makeMesh('plinth_molding_bot', baseMoldGeo, matPlinth));
  baseMold.position.set(0, L.baseStepH + L.baseMoldH * 0.5, 0);
  animGroup.add(baseMold);
  baseMoldGeo.dispose();

  const shaftCenterY = L.baseStepH + L.baseMoldH + L.shaftH * 0.5;
  const shaftGeo = makeRoundedBox(L.plinthW, L.shaftH + 0.012 * S, L.plinthD, 0.014 * S, 2, L.smooth);
  const shaftMesh = markNamedPart(makeMesh('plinth_shaft', shaftGeo, matPlinth));
  shaftMesh.position.set(0, shaftCenterY, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const panelW = L.plinthW - 0.11 * S;
  const panelH = L.shaftH - 0.10 * S;
  const panelD = 0.024 * S;

  const panelFrontGeo = makeRecessedPanel(panelW, panelH, panelD, 0.036 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' });
  const panelFront = markNamedPart(makeMesh('plinth_panel_front', panelFrontGeo, matPlinth));
  panelFront.position.set(0, shaftCenterY, L.plinthD * 0.5 + panelD * 0.5 - 0.006 * S);
  animGroup.add(panelFront);
  panelFrontGeo.dispose();

  const panelBackGeo = makeRecessedPanel(panelW, panelH, panelD, 0.036 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const panelBack = markNamedPart(makeMesh('plinth_panel_back', panelBackGeo, matPlinth));
  panelBack.position.set(0, shaftCenterY, -(L.plinthD * 0.5 + panelD * 0.5 - 0.006 * S));
  animGroup.add(panelBack);
  panelBackGeo.dispose();

  const rearServiceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.14 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const rearService = markNamedPart(makeMesh('plinth_rear_service_plate', rearServiceGeo, matPlinthBase));
  rearService.position.set(0, L.baseStepH + L.baseMoldH + 0.15 * S, -(L.plinthD * 0.5 + 0.010 * S));
  animGroup.add(rearService);
  rearServiceGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`plinth_rear_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matBrass);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(sx * 0.088 * S, L.baseStepH + L.baseMoldH + 0.15 * S + sy * 0.048 * S, -(L.plinthD * 0.5 + 0.018 * S));
      animGroup.add(screw);
    }
  }
  screwGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sidePanelGeo = makeRecessedPanel(panelD, panelH, panelW, 0.036 * S, 0.014 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
    const sidePanel = makeMesh(`plinth_panel_${tag}`, sidePanelGeo, matPlinth);
    sidePanel.position.set(sgn * (L.plinthW * 0.5 + panelD * 0.5 - 0.006 * S), shaftCenterY, 0);
    animGroup.add(sidePanel);
    sidePanelGeo.dispose();
  }

  const brassTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.038 * S, L.brassTrimH, L.plinthD + 0.038 * S, 0.006 * S, 2, 2.6));
  const brassTrim = markNamedPart(makeMesh('plinth_brass_trim', brassTrimGeo, matBrass));
  brassTrim.position.set(0, L.plinthH - L.corniceH - L.brassTrimH * 0.5, 0);
  animGroup.add(brassTrim);
  brassTrimGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.085 * S, L.corniceH, L.plinthD + 0.085 * S, 0.012 * S, 2, L.smooth));
  const cornice = markNamedPart(makeMesh('plinth_cornice', corniceGeo, matPlinthBase));
  cornice.position.set(0, L.plinthH - L.corniceH * 0.5, 0);
  animGroup.add(cornice);
  corniceGeo.dispose();

  const velvetGeo = makeRoundedBox(L.plinthW - 0.08 * S, L.velvetH + 0.010 * S, L.plinthD - 0.08 * S, 0.012 * S, 2, 2.25);
  const velvetRiser = markNamedPart(makeMesh('plinth_velvet_riser', velvetGeo, matVelvet));
  velvetRiser.position.set(0, L.plinthH + L.velvetH * 0.5 - 0.004 * S, 0);
  animGroup.add(velvetRiser);
  velvetGeo.dispose();

  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.245 * S, 0.125 * S, 0.018 * S, 0.006 * S, 2, 2.6));
  const plaqueFrame = markNamedPart(makeMesh('plinth_plaque_frame', plaqueFrameGeo, matBrass));
  mountOnBounds(plaqueFrame, panelFront, '+z', 0.002 * S, [0, L.shaftH * 0.16, 0], animGroup);
  plaqueFrameGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_plinth_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2115';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B456';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5DCA0';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('IMPERIAL BUST', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '18px Georgia, serif';
    ctx2d.fillText('CA. 120 BC · MARBLE', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 128, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('plinth_plaque_decal', plaqueFrame, matPlaqueDecal, [0.215 * S, 0.098 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 2. Classical Socle & Sculpted Stone Bust ----
  const socleGeo = makeLatheProfile([
    [0, 0],
    [0.118 * S, 0],
    [0.120 * S, 0.022 * S],
    [0.098 * S, 0.038 * S],
    [0.060 * S, 0.068 * S],
    [0.054 * S, 0.096 * S],
    [0.080 * S, 0.124 * S],
    [0.090 * S, L.socleH],
    [0, L.socleH]
  ], 16);
  const socleMesh = markNamedPart(makeMesh('bust_socle', socleGeo, matStoneShade));
  socleMesh.position.set(0, L.riserTopY - 0.008 * S, 0);
  animGroup.add(socleMesh);
  socleGeo.dispose();

  const chestPath = [
    [0, 0, 0],
    [0, L.chestH * 0.30, 0.012 * S],
    [0, L.chestH * 0.74, 0.008 * S],
    [0, L.chestH, -0.004 * S]
  ];
  const chestStations = [
    { t: 0.0, profile: 'circle', scaleX: 0.072 * S, scaleY: 0.064 * S },
    { t: 0.34, profile: 'circle', scaleX: 0.148 * S, scaleY: 0.102 * S },
    { t: 0.78, profile: 'circle', scaleX: 0.212 * S, scaleY: 0.118 * S },
    { t: 1.0, profile: 'circle', scaleX: 0.096 * S, scaleY: 0.080 * S }
  ];
  const chestGeo = makeLoftSurface(chestPath, chestStations, {
    tubularSeg: 12,
    radialSeg: 16,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const chestMesh = markNamedPart(makeMesh('bust_chest_drape', chestGeo, matStone));
  chestMesh.position.set(0, L.chestBaseY, 0);
  animGroup.add(chestMesh);
  chestGeo.dispose();

  const sashPts = [
    [0.145 * S, L.chestBaseY + L.chestH * 0.88, -0.052 * S],
    [0.168 * S, L.chestBaseY + L.chestH * 0.82, 0.048 * S],
    [0.062 * S, L.chestBaseY + L.chestH * 0.56, 0.118 * S],
    [-0.078 * S, L.chestBaseY + L.chestH * 0.32, 0.102 * S],
    [-0.148 * S, L.chestBaseY + L.chestH * 0.24, -0.018 * S],
    [-0.072 * S, L.chestBaseY + L.chestH * 0.44, -0.098 * S],
    [0.068 * S, L.chestBaseY + L.chestH * 0.70, -0.104 * S]
  ];
  const sashGeo = makeTaperedTube(sashPts, [0.026 * S, 0.036 * S, 0.040 * S, 0.038 * S, 0.032 * S, 0.030 * S, 0.026 * S], 16, 8, {
    profile: 'ribbon',
    aspect: 0.44,
    closed: true
  });
  const sashMesh = markNamedPart(makeMesh('bust_toga_sash', sashGeo, matStoneShade));
  animGroup.add(sashMesh);
  sashGeo.dispose();

  const fibulaGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.032 * S, 0.010 * S], [0.022 * S, 0.018 * S], [0, 0.020 * S]
  ], 12));
  const fibula = markNamedPart(makeMesh('bust_toga_clasp', fibulaGeo, matBrass));
  fibula.position.set(0.142 * S, L.chestBaseY + L.chestH * 0.84, 0.068 * S);
  fibula.rotation.set(0.75, 0.45, -0.35);
  animGroup.add(fibula);
  fibulaGeo.dispose();

  const neckGeo = makeLatheProfile([
    [0, 0],
    [0.076 * S, 0],
    [0.064 * S, L.neckH * 0.35],
    [0.058 * S, L.neckH * 0.75],
    [0.066 * S, L.neckH],
    [0, L.neckH]
  ], 14);
  const neckMesh = markNamedPart(makeMesh('bust_neck', neckGeo, matStone));
  neckMesh.position.set(0, L.neckBaseY, 0);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const headGroup = makeGroup('bust_head_group');
  headGroup.position.set(0, L.headCenterY, 0.008 * S);
  animGroup.add(headGroup);

  const headGeo = makeVinylHead(L.headH, 18);
  const headMesh = markNamedPart(makeMesh('bust_head', headGeo, matStone));
  headGroup.add(headMesh);
  headGeo.dispose();

  const nosePt = evalVinylHeadPoint(L.headH, 0, -4, 0.006 * S);
  const noseGeo = makeRoundedBox(0.024 * S, 0.058 * S, 0.034 * S, 0.007 * S, 2, 2.4, 0.72);
  const noseMesh = markNamedPart(makeMesh('bust_nose', noseGeo, matStone));
  noseMesh.position.set(nosePt[0], nosePt[1], nosePt[2]);
  noseMesh.rotation.x = -0.18;
  headGroup.add(noseMesh);
  noseGeo.dispose();

  const browPts = [
    evalVinylHeadPoint(L.headH, -36, 13, 0.004 * S),
    evalVinylHeadPoint(L.headH, -16, 15, 0.007 * S),
    evalVinylHeadPoint(L.headH, 0, 12, 0.005 * S),
    evalVinylHeadPoint(L.headH, 16, 15, 0.007 * S),
    evalVinylHeadPoint(L.headH, 36, 13, 0.004 * S)
  ];
  const browGeo = makeTaperedTube(browPts, [0.008 * S, 0.013 * S, 0.011 * S, 0.013 * S, 0.008 * S], 12, 6, { profile: 'round' });
  const browMesh = makeMesh('bust_brow_ridge', browGeo, matStoneShade);
  headGroup.add(browMesh);
  browGeo.dispose();

  const eyeGeo = new THREE.SphereGeometry(0.017 * S, 10, 8);
  const earGeo = makeRoundedBox(0.022 * S, 0.048 * S, 0.028 * S, 0.009 * S, 2, 2.2);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ep = evalVinylHeadPoint(L.headH, sgn * 24, 1, -0.003 * S);
    const eye = makeMesh(`bust_eye_${tag}`, eyeGeo, matStoneShade);
    eye.position.set(ep[0], ep[1], ep[2]);
    eye.scale.set(1.0, 0.86, 0.72);
    headGroup.add(eye);

    const earPt = evalVinylHeadPoint(L.headH, sgn * 88, -4, -0.004 * S);
    const ear = makeMesh(`bust_ear_${tag}`, earGeo, matStone);
    ear.position.set(earPt[0], earPt[1], earPt[2]);
    ear.rotation.y = sgn * 0.25;
    headGroup.add(ear);
  }
  eyeGeo.dispose();
  earGeo.dispose();

  const lipPt = evalVinylHeadPoint(L.headH, 0, -24, 0.002 * S);
  const lipGeo = makeRoundedBox(0.046 * S, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.3);
  const lipMesh = makeMesh('bust_lips', lipGeo, matStoneShade);
  lipMesh.position.set(lipPt[0], lipPt[1], lipPt[2]);
  headGroup.add(lipMesh);
  lipGeo.dispose();

  const beardPt = evalVinylHeadPoint(L.headH, 0, -48, 0.004 * S);
  const beardGeo = makeSmoothBlob(0.068 * S, {
    wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.4, scaleX: 1.12, scaleY: 0.88, scaleZ: 0.78, seed: 19
  });
  const beardMesh = markNamedPart(makeMesh('bust_beard_main', beardGeo, matStoneShade));
  beardMesh.position.set(beardPt[0], beardPt[1] - 0.012 * S, beardPt[2] + 0.006 * S);
  headGroup.add(beardMesh);
  beardGeo.dispose();

  const hairCapGeo = makeHairCap(L.headH, {
    crownExpand: 0.018,
    sideExpand: 0.016,
    backExpand: 0.020,
    frontCutRatio: 0.34,
    backCutRatio: -0.32
  });
  const hairCap = markNamedPart(makeMesh('bust_hair_cap', hairCapGeo, matStoneShade));
  headGroup.add(hairCap);
  hairCapGeo.dispose();

  const curlCoords = [
    [-64, 34, 0.032], [-42, 46, 0.034], [-18, 52, 0.032], [18, 52, 0.032],
    [42, 46, 0.034], [64, 34, 0.032], [-105, 18, 0.034], [105, 18, 0.034],
    [-145, 22, 0.036], [145, 22, 0.036], [180, 14, 0.038], [180, -14, 0.036]
  ];
  const curlGeo = makeSmoothBlob(0.032 * S, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.6, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05, seed: 31
  });
  for (const [idx, [az, el, rMul]] of curlCoords.entries()) {
    const cp = evalVinylHeadPoint(L.headH, az, el, 0.008 * S);
    const curl = makeMesh(`bust_hair_curl_${idx + 1}`, curlGeo, matStoneShade);
    curl.position.set(cp[0], cp[1], cp[2]);
    const kScale = rMul / 0.032;
    curl.scale.set(kScale, kScale, kScale);
    curl.rotation.set(0.2 * idx, 0.5 * idx, 0.15 * idx);
    headGroup.add(curl);
  }
  curlGeo.dispose();

  // ---- 3. Optional Gilded Laurel Wreath & Museum Vitrine Hood ----
  if (hasLaurelAndGlass) {
    const wreathPts = [];
    for (let i = 0; i <= 14; i++) {
      const az = -170 + (340 * i) / 14;
      const el = 40 - 10 * Math.cos((az * Math.PI) / 180) * 0.4;
      wreathPts.push(evalVinylHeadPoint(L.headH, az, Math.max(38, el), 0.022 * S));
    }
    const wreathGeo = makeTaperedTube(wreathPts, 0.0065 * S, 18, 6, { profile: 'round' });
    const wreathBand = markNamedPart(makeMesh('bust_laurel_band', wreathGeo, matBrass));
    headGroup.add(wreathBand);
    wreathGeo.dispose();

    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, -0.018 * S], [0.011 * S, -0.004 * S], [0.008 * S, 0.014 * S], [0, 0.024 * S], [-0.008 * S, 0.014 * S], [-0.011 * S, -0.004 * S]],
      0.005 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }
    ));
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      for (const [li, az] of [28, 58, 92, 128].entries()) {
        const lp = evalVinylHeadPoint(L.headH, sgn * az, 42, 0.028 * S);
        const leaf = makeMesh(`bust_laurel_leaf_${tag}_${li + 1}`, leafGeo, matBrass);
        leaf.position.set(lp[0], lp[1], lp[2]);
        leaf.rotation.set(-0.35, sgn * ((az * Math.PI) / 180), sgn * -0.45);
        headGroup.add(leaf);
      }
    }
    leafGeo.dispose();

    const vBaseY = L.plinthH - 0.004 * S;
    const vTopY = L.plinthH + L.vitrineH;
    const postOffX = L.vitrineW * 0.5 - 0.012 * S;
    const postOffZ = L.vitrineD * 0.5 - 0.012 * S;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        makeStrutBetween(
          `vitrine_post_${pTag}`,
          [sx * postOffX, vBaseY, sz * postOffZ],
          [sx * postOffX, vTopY, sz * postOffZ],
          0.010 * S,
          matBrass,
          { parent: animGroup, embed: 0.008 * S, radialSeg: 8 }
        );
      }
    }

    const capRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vitrineW + 0.016 * S, 0.024 * S, L.vitrineD + 0.016 * S, 0.006 * S, 2, 2.6));
    const capRim = markNamedPart(makeMesh('vitrine_top_frame', capRimGeo, matBrass));
    capRim.position.set(0, vTopY + 0.006 * S, 0);
    animGroup.add(capRim);
    capRimGeo.dispose();

    const glassGeo = makeRoundedBox(L.vitrineW - 0.022 * S, L.vitrineH - 0.012 * S, L.vitrineD - 0.022 * S, 0.006 * S, 1, 2.8);
    const glassHood = markNamedPart(makeMesh('vitrine_glass_hood', glassGeo, matGlass, false));
    glassHood.position.set(0, L.plinthH + L.vitrineH * 0.5, 0);
    animGroup.add(glassHood);
    glassGeo.dispose();
  }

  // ---- 4. Optional Gallery Uplights & Brass Stanchion Rings ----
  if (hasGallerySpotlight) {
    const podGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.028 * S, 0.016 * S], [0.026 * S, 0.048 * S], [0.022 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);
    const lensGeo = new THREE.SphereGeometry(0.019 * S, 10, 6);
    const ringEscGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.068 * S, 0.068 * S, 0.004 * S, 1, 2.6));
    const ringGeo = new THREE.TorusGeometry(0.028 * S, 0.0065 * S, 8, 14);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const ux = sgn * (L.plinthW * 0.5 + 0.018 * S);
      const uz = L.plinthD * 0.5 + 0.018 * S;

      makeStrutBetween(
        `uplight_stem_${tag}`,
        [sgn * (L.plinthW * 0.5 - 0.006 * S), L.plinthH - 0.020 * S, L.plinthD * 0.5 - 0.006 * S],
        [ux, L.plinthH + 0.016 * S, uz],
        0.008 * S,
        matBrass,
        { parent: animGroup, embed: 0.008 * S }
      );

      const pod = markNamedPart(makeMesh(`gallery_uplight_${tag}`, podGeo, matBrass));
      pod.position.set(ux, L.plinthH + 0.012 * S, uz);
      pod.rotation.set(-0.46, sgn * 0.42, sgn * 0.36);
      animGroup.add(pod);

      const lens = makeMesh(`gallery_uplight_lens_${tag}`, lensGeo, matGlow, false);
      lens.position.set(ux - sgn * 0.014 * S, L.plinthH + 0.056 * S, uz - 0.016 * S);
      lens.scale.set(1, 0.55, 1);
      animGroup.add(lens);

      const esc = makeMesh(`stanchion_plate_${tag}`, ringEscGeo, matBrass);
      esc.position.set(sgn * (L.plinthW * 0.5 + 0.016 * S), shaftCenterY + L.shaftH * 0.14, 0);
      animGroup.add(esc);

      const ring = makeMesh(`stanchion_ring_${tag}`, ringGeo, matBrass);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(sgn * (L.plinthW * 0.5 + 0.034 * S), shaftCenterY + L.shaftH * 0.14 - 0.018 * S, 0);
      animGroup.add(ring);
    }

    podGeo.dispose();
    lensGeo.dispose();
    ringEscGeo.dispose();
    ringGeo.dispose();
  }

  // ---- 5. Sockets & Analytical Colliders ----
  addSocket('tabletop_center', animGroup, [0, L.riserTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('head_crown', animGroup, [0, L.headCenterY + L.headH * 0.52, 0.008 * S], [0, 0, 0], {
    accepts: ['hat', 'vfx_status']
  });

  addAutoCollider([baseStep, shaftMesh, cornice], {
    name: 'col_plinth_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([socleMesh, chestMesh, headGroup], {
    name: 'col_bust_sculpture',
    type: 'capsule',
    axis: 'y',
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