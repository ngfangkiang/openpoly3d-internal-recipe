// Asset: museum_amphora_stand | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Classical Attic terracotta amphora mounted in a forged brass cradle atop a wainscoted museum plinth with optional glass vitrine and gallery spotlights.

export const meta = {
  id: 'museum_amphora_stand',
  name: 'Museum Amphora Stand',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'museum_display', 'artifact_showcase', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'amphora', 'pedestal', 'plinth', 'vitrine', 'classical', 'artifact'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Plinth deck center supporting the velvet display riser and artifact cradle',
    top_stack: 'Top center of the vitrine cap or amphora rim for overhead gallery signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_mahogany',
      options: ['royal_mahogany', 'carrara_marble', 'obsidian_gallery']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.56,
      max: 0.84,
      step: 0.04
    },
    hasVitrineHood: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSpotlights: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Mahogany Gallery',
      values: { colorway: 'royal_mahogany', accentColor: '', plinthWidth: 0.68, hasVitrineHood: true, hasSpotlights: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Marble Plinth',
      values: { colorway: 'carrara_marble', accentColor: '', plinthWidth: 0.56, hasVitrineHood: false, hasSpotlights: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Obsidian Vitrine',
      values: { colorway: 'obsidian_gallery', accentColor: '', plinthWidth: 0.84, hasVitrineHood: true, hasSpotlights: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Spotlight',
      values: { colorway: 'obsidian_gallery', accentColor: '#FF9E2C', plinthWidth: 0.72, hasVitrineHood: true, hasSpotlights: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Pedestal Showcase',
      values: { colorway: 'carrara_marble', accentColor: '#D4A24C', plinthWidth: 0.76, hasVitrineHood: false, hasSpotlights: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'museum_glass_vitrine_case',
    'museum_info_lectern',
    'museum_gallery_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_mahogany', 'carrara_marble', 'obsidian_gallery'], 'royal_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthWidth = clamp(options.plinthWidth, 0.56, 0.84, 0.68);
  const hasVitrineHood = options.hasVitrineHood !== undefined ? Boolean(options.hasVitrineHood) : true;
  const hasSpotlights = options.hasSpotlights !== undefined ? Boolean(options.hasSpotlights) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthWidth, hasVitrineHood, hasSpotlights, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    royal_mahogany:   { plinth: '#6B3E26', velvet: '#8C2332', clay: '#C8673C', glaze: '#24201E', brass: '#D4A24C', iron: '#353A42', glow: '#FF9E2C' },
    carrara_marble:   { plinth: '#DEDAD2', velvet: '#27446E', clay: '#C25E36', glaze: '#221E1C', brass: '#CFA049', iron: '#4A505A', glow: '#FFE08A' },
    obsidian_gallery: { plinth: '#2E333C', velvet: '#245848', clay: '#CF6D3E', glaze: '#1C1917', brass: '#E0B254', iron: '#22262E', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = plinthWidth * S;
  const plinthD = plinthWidth * S;
  const toeH = 0.08 * S;
  const collarH = 0.04 * S;
  const bodyH = 0.60 * S;
  const corniceLowH = 0.035 * S;
  const topSlabH = 0.045 * S;
  const deckY = toeH + collarH + bodyH + corniceLowH + topSlabH;
  const rRiser = Math.min(plinthW * 0.30, 0.21 * S);
  const riserBaseH = 0.032 * S;
  const riserPadH = 0.044 * S;
  const amphoraBaseY = deckY + 0.145 * S;
  const amphoraH = 0.68 * S;
  const amphoraTopY = amphoraBaseY + amphoraH;
  const vitrineW = plinthW - 0.06 * S;
  const vitrineD = plinthD - 0.06 * S;
  const vitrineH = (amphoraTopY - deckY) + 0.14 * S;
  const vitrineTopY = deckY + vitrineH;
  const plaqueW = Math.min(plinthW * 0.56, 0.34 * S);
  const plaqueH = 0.145 * S;

  const L = strictLayout({
    S, plinthW, plinthD, toeH, collarH, bodyH, corniceLowH, topSlabH, deckY,
    rRiser, riserBaseH, riserPadH, amphoraBaseY, amphoraH, amphoraTopY,
    vitrineW, vitrineD, vitrineH, vitrineTopY, plaqueW, plaqueH,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matPlinth = makeMat('mat_plinth_body', colorway === 'carrara_marble' ? 'stone_mineral' : 'wood_natural', {
    color: pal.plinth,
    roughness: colorway === 'carrara_marble' ? 0.52 : 0.72,
    metalness: 0.03,
    microKind: colorway === 'carrara_marble' ? 'stone' : 'wood'
  });
  const matVelvet = makeMat('mat_velvet_riser', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matClay = makeMat('mat_amphora_clay', 'stone_mineral', {
    color: pal.clay, roughness: 0.74, metalness: 0.02, microKind: 'stone'
  });
  const matGlaze = makeMat('mat_amphora_glaze', 'secondary_trim', {
    color: pal.glaze, roughness: 0.36, metalness: 0.06
  });
  const matBrass = makeMat('mat_gallery_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_gallery_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
  });
  const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_gallery_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plinth_body) matByName.mat_plinth_body.color.set(p.plinth);
    if (matByName.mat_velvet_riser) matByName.mat_velvet_riser.color.set(p.velvet);
    if (matByName.mat_amphora_clay) matByName.mat_amphora_clay.color.set(p.clay);
    if (matByName.mat_amphora_glaze) matByName.mat_amphora_glaze.color.set(p.glaze);
    if (matByName.mat_gallery_brass) matByName.mat_gallery_brass.color.set(p.brass);
    if (matByName.mat_gallery_iron) matByName.mat_gallery_iron.color.set(p.iron);
    if (matByName.mat_gallery_glow) {
      matByName.mat_gallery_glow.color.set(g);
      setDayEmissive(matByName.mat_gallery_glow, g, 0.22);
      setNightEmissive(matByName.mat_gallery_glow, g, 1.45);
    }
  });

  // 1. Stepped Wainscoted Museum Plinth
  const toeKick = markNamedPart(makeMesh(
    'plinth_toe_kick',
    makeRoundedBox(L.plinthW + 0.06 * S, L.toeH, L.plinthD + 0.06 * S, 0.012 * S, 2, L.smoothness),
    matIron
  ));
  toeKick.position.set(0, L.toeH * 0.5, 0);
  animGroup.add(toeKick);

  const lowerCollar = makeMesh(
    'plinth_lower_collar',
    makeRoundedBox(L.plinthW + 0.032 * S, L.collarH, L.plinthD + 0.032 * S, 0.010 * S, 2, L.smoothness),
    matPlinth
  );
  lowerCollar.position.set(0, L.toeH + L.collarH * 0.5, 0);
  animGroup.add(lowerCollar);

  const bodyY = L.toeH + L.collarH + L.bodyH * 0.5;
  const plinthBody = markNamedPart(makeMesh(
    'plinth_body',
    makeRoundedBox(L.plinthW, L.bodyH, L.plinthD, 0.012 * S, 2, L.smoothness),
    matPlinth
  ));
  plinthBody.position.set(0, bodyY, 0);
  animGroup.add(plinthBody);

  const panelW = L.plinthW - 0.13 * S;
  const panelH = L.bodyH - 0.10 * S;
  const panelD = 0.026 * S;
  const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.038 * S, 0.014 * S, 0.006 * S);

  const frontPanel = markNamedPart(makeMesh('plinth_panel_front', panelGeo, matPlinth));
  frontPanel.position.set(0, bodyY, L.plinthD * 0.5 + 0.008 * S);
  const backPanel = markNamedPart(makeMesh('plinth_panel_back', panelGeo, matPlinth));
  backPanel.rotation.y = Math.PI;
  backPanel.position.set(0, bodyY, -(L.plinthD * 0.5 + 0.008 * S));
  const leftPanel = makeMesh('plinth_panel_left', panelGeo, matPlinth);
  leftPanel.rotation.y = Math.PI * 0.5;
  leftPanel.position.set(L.plinthW * 0.5 + 0.008 * S, bodyY, 0);
  const rightPanel = makeMesh('plinth_panel_right', panelGeo, matPlinth);
  rightPanel.rotation.y = -Math.PI * 0.5;
  rightPanel.position.set(-(L.plinthW * 0.5 + 0.008 * S), bodyY, 0);
  animGroup.add(frontPanel, backPanel, leftPanel, rightPanel);
  panelGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.bodyH + 0.008 * S, 0.042 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.plinthW * 0.5 - 0.008 * S);
      const pz = sz * (L.plinthD * 0.5 - 0.008 * S);
      const pilaster = makeMesh(`plinth_pilaster_${tag}`, pilasterGeo, matBrass);
      pilaster.position.set(px, bodyY, pz);
      animGroup.add(pilaster);

      const rivetTop = makeMesh(`plinth_rivet_top_${tag}`, rivetGeo, matBrass);
      rivetTop.position.set(px, bodyY + L.bodyH * 0.40, sz * (L.plinthD * 0.5 + 0.015 * S));
      const rivetBot = makeMesh(`plinth_rivet_bot_${tag}`, rivetGeo, matBrass);
      rivetBot.position.set(px, bodyY - L.bodyH * 0.40, sz * (L.plinthD * 0.5 + 0.015 * S));
      animGroup.add(rivetTop, rivetBot);
    }
  }
  pilasterGeo.dispose();
  rivetGeo.dispose();

  // Rear service louvers & power conduit box (BACK 3/4 detail)
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(panelW * 0.56, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  for (let i = 0; i < 3; i++) {
    const slat = makeMesh(`plinth_rear_louver_${i + 1}`, louverGeo, matIron);
    slat.position.set(0, bodyY + (0.04 - i * 0.038) * S, -(L.plinthD * 0.5 + 0.015 * S));
    slat.rotation.x = 0.22;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const rearConduit = makeMesh(
    'plinth_rear_conduit',
    bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.075 * S, 0.028 * S, 0.006 * S, 1, 2.6)),
    matIron
  );
  rearConduit.position.set(0, L.toeH + L.collarH + 0.08 * S, -(L.plinthD * 0.5 + 0.016 * S));
  animGroup.add(rearConduit);

  const corniceLow = makeMesh(
    'plinth_cornice_low',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.042 * S, L.corniceLowH, L.plinthD + 0.042 * S, 0.010 * S, 2, L.smoothness)),
    matBrass
  );
  corniceLow.position.set(0, L.toeH + L.collarH + L.bodyH + L.corniceLowH * 0.5, 0);

  const topSlab = markNamedPart(makeMesh(
    'plinth_top_slab',
    makeRoundedBox(L.plinthW + 0.074 * S, L.topSlabH, L.plinthD + 0.074 * S, 0.012 * S, 2, L.smoothness),
    matPlinth
  ));
  topSlab.position.set(0, L.deckY - L.topSlabH * 0.5, 0);
  animGroup.add(corniceLow, topSlab);

  // 2. Front Museum Plaque (mounted proud of front wainscoting via mountOnBounds)
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.018 * S, 0.006 * S, 2, 2.6));
  const plaqueFrame = markNamedPart(makeMesh('museum_plaque_frame', plaqueFrameGeo, matBrass));
  mountOnBounds(plaqueFrame, frontPanel, '+z', 0.002 * S, [0, 0.055 * S, 0], animGroup);
  plaqueFrameGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_museum_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#201A14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#F2CF7E';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.fillText('ATTIC AMPHORA', w * 0.5, h * 0.42, w - 72);
    ctx2d.fillStyle = '#E5D5B5';
    ctx2d.font = '24px Georgia, serif';
    ctx2d.fillText('c. 480 BCE · RED-FIGURE CLAY', w * 0.5, h * 0.65, w - 72);
    ctx2d.fillStyle = '#B89652';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('GALLERY CAT. MG-042', w * 0.5, h * 0.84, w - 72);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.22 });

  mountSurfaceDecal('museum_plaque_decal', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Stepped Velvet Display Riser & Warm Uplight Ring
  const riserBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rRiser, 0],
    [L.rRiser, L.riserBaseH * 0.65],
    [L.rRiser * 0.92, L.riserBaseH],
    [0, L.riserBaseH]
  ], 20);
  const riserBase = markNamedPart(makeMesh('riser_brass_base', riserBaseGeo, matBrass));
  riserBase.position.set(0, L.deckY - 0.004 * S, 0);
  animGroup.add(riserBase);
  riserBaseGeo.dispose();

  const riserPadGeo = makeLatheProfile([
    [0, 0],
    [L.rRiser * 0.87, 0],
    [L.rRiser * 0.89, L.riserPadH * 0.45],
    [L.rRiser * 0.82, L.riserPadH * 0.92],
    [L.rRiser * 0.72, L.riserPadH],
    [0, L.riserPadH]
  ], 20);
  const riserPad = markNamedPart(makeMesh('riser_velvet_pad', riserPadGeo, matVelvet));
  riserPad.position.set(0, L.deckY + L.riserBaseH - 0.008 * S, 0);
  animGroup.add(riserPad);
  riserPadGeo.dispose();

  const uplightRing = makeMesh('riser_uplight_ring', new THREE.TorusGeometry(L.rRiser * 0.93, 0.006 * S, 8, 24), matGlow, false);
  uplightRing.rotation.x = Math.PI * 0.5;
  uplightRing.position.set(0, L.deckY + L.riserBaseH * 0.78, 0);
  animGroup.add(uplightRing);

  // 4. Forged Brass Amphora Cradle (Toe Cup + Waist Ring + 3 Curved Arms + Pads)
  const cupTopY = L.amphoraBaseY + 0.055 * S;
  const cradleStemGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.052 * S, 0.025 * S],
    [0.024 * S, 0.055 * S],
    [0.024 * S, 0.092 * S],
    [0.062 * S, 0.128 * S],
    [0.054 * S, 0.138 * S],
    [0.036 * S, 0.112 * S],
    [0, 0.105 * S]
  ], 16);
  const cradleStem = markNamedPart(makeMesh('cradle_stem_cup', cradleStemGeo, matBrass));
  cradleStem.position.set(0, L.deckY + L.riserBaseH + L.riserPadH - 0.016 * S, 0);
  animGroup.add(cradleStem);
  cradleStemGeo.dispose();

  const waistRingY = L.amphoraBaseY + 0.175 * S;
  const rCradleRing = 0.126 * S;
  const cradleRing = markNamedPart(makeMesh('cradle_waist_ring', new THREE.TorusGeometry(rCradleRing, 0.011 * S, 8, 24), matBrass));
  cradleRing.rotation.x = Math.PI * 0.5;
  cradleRing.position.set(0, waistRingY, 0);
  animGroup.add(cradleRing);

  const padGeo = makeRoundedBox(0.034 * S, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI * 0.1667;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const rFoot = L.rRiser * 0.72;
    const armPts = [
      [ca * rFoot, L.deckY + L.riserBaseH + L.riserPadH - 0.014 * S, sa * rFoot],
      [ca * (rFoot * 0.96), L.deckY + 0.145 * S, sa * (rFoot * 0.96)],
      [ca * (rCradleRing + 0.018 * S), waistRingY - 0.045 * S, sa * (rCradleRing + 0.018 * S)],
      [ca * (rCradleRing - 0.004 * S), waistRingY, sa * (rCradleRing - 0.004 * S)]
    ];
    const armGeo = makeTaperedTube(armPts, [0.012 * S, 0.010 * S, 0.009 * S, 0.009 * S], 12, 8);
    const armMesh = makeMesh(`cradle_arm_${i + 1}`, armGeo, matBrass);
    animGroup.add(armMesh);
    armGeo.dispose();

    const clampPad = makeMesh(`cradle_pad_${i + 1}`, padGeo, matVelvet);
    clampPad.position.set(ca * (rCradleRing - 0.010 * S), waistRingY, sa * (rCradleRing - 0.010 * S));
    clampPad.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(clampPad);
  }
  padGeo.dispose();

  // 5. Hero Classical Terracotta Amphora (Watertight Lathe + Glaze Bands + Twin Handles + Frieze Decals)
  const amphoraProfile = [
    [0, 0],
    [0.028 * S, 0.010 * S],
    [0.044 * S, 0.042 * S],
    [0.072 * S, 0.105 * S],
    [0.114 * S, 0.175 * S],
    [0.154 * S, 0.265 * S],
    [0.168 * S, 0.345 * S],
    [0.158 * S, 0.415 * S],
    [0.128 * S, 0.468 * S],
    [0.076 * S, 0.508 * S],
    [0.068 * S, 0.560 * S],
    [0.072 * S, 0.625 * S],
    [0.098 * S, 0.658 * S],
    [0.100 * S, 0.678 * S],
    [0.078 * S, 0.680 * S],
    [0.062 * S, 0.662 * S],
    [0.054 * S, 0.585 * S],
    [0, 0.580 * S]
  ];
  const amphoraGeo = makeLatheProfile(amphoraProfile, 24);
  const amphoraBody = markNamedPart(makeMesh('amphora_body', amphoraGeo, matClay));
  amphoraBody.position.set(0, L.amphoraBaseY, 0);
  animGroup.add(amphoraBody);
  amphoraGeo.dispose();

  const glazeFoot = makeMesh('amphora_glaze_foot', new THREE.TorusGeometry(0.056 * S, 0.010 * S, 8, 20), matGlaze);
  glazeFoot.rotation.x = Math.PI * 0.5;
  glazeFoot.position.set(0, cupTopY + 0.014 * S, 0);

  const glazeShoulder = makeMesh('amphora_glaze_shoulder', new THREE.TorusGeometry(0.144 * S, 0.011 * S, 8, 24), matGlaze);
  glazeShoulder.rotation.x = Math.PI * 0.5;
  glazeShoulder.position.set(0, L.amphoraBaseY + 0.442 * S, 0);

  const glazeNeck = makeMesh('amphora_glaze_neck', new THREE.TorusGeometry(0.073 * S, 0.009 * S, 8, 20), matGlaze);
  glazeNeck.rotation.x = Math.PI * 0.5;
  glazeNeck.position.set(0, L.amphoraBaseY + 0.515 * S, 0);

  const glazeRim = makeMesh('amphora_glaze_rim', new THREE.TorusGeometry(0.096 * S, 0.011 * S, 8, 24), matGlaze);
  glazeRim.rotation.x = Math.PI * 0.5;
  glazeRim.position.set(0, L.amphoraBaseY + 0.668 * S, 0);
  animGroup.add(glazeFoot, glazeShoulder, glazeNeck, glazeRim);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const handlePts = [
      [sgn * 0.120 * S, L.amphoraBaseY + 0.425 * S, 0],
      [sgn * 0.186 * S, L.amphoraBaseY + 0.480 * S, 0],
      [sgn * 0.194 * S, L.amphoraBaseY + 0.562 * S, 0],
      [sgn * 0.142 * S, L.amphoraBaseY + 0.628 * S, 0],
      [sgn * 0.060 * S, L.amphoraBaseY + 0.622 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.016 * S, 0.015 * S, 0.014 * S, 0.014 * S, 0.013 * S], 14, 8, {
      profile: 'strap', aspect: 1.55, normalHint: [0, 0, 1]
    });
    const handleMesh = markNamedPart(makeMesh(`amphora_handle_${tag}`, handleGeo, matGlaze));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }

  const matFriezeDecal = makeCanvasDecal('mat_amphora_frieze_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#241E1A';
    ctx2d.fillRect(0, 18, w, 20);
    ctx2d.fillRect(0, h - 38, w, 20);
    ctx2d.strokeStyle = '#C8673C';
    ctx2d.lineWidth = 6;
    for (let x = 16; x < w - 16; x += 36) {
      ctx2d.strokeRect(x, 22, 22, 12);
      ctx2d.strokeRect(x, h - 34, 22, 12);
    }
    ctx2d.fillStyle = '#241E1A';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.24, h * 0.26, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E5A25D';
    ctx2d.lineWidth = 6;
    for (let a = -3; a <= 3; a++) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.62);
      ctx2d.quadraticCurveTo(w * 0.5 + a * 18, h * 0.42, w * 0.5 + a * 26, h * 0.30 + Math.abs(a) * 8);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.04 });

  mountSurfaceDecal('amphora_frieze_front', amphoraBody, matFriezeDecal, [0.16 * S, 0.16 * S], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.004 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('amphora_frieze_back', amphoraBody, matFriezeDecal, [0.16 * S, 0.16 * S], {
    face: '-z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.004 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Optional Protective Glass Vitrine Hood
  if (hasVitrineHood) {
    const railThick = 0.020 * S;
    const baseChannelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.vitrineW + 0.016 * S, 0.024 * S, L.vitrineD + 0.016 * S, 0.026 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }));
    const baseChannel = markNamedPart(makeMesh('vitrine_base_channel', baseChannelGeo, matBrass));
    baseChannel.position.set(0, L.deckY + 0.010 * S, 0);
    animGroup.add(baseChannel);
    baseChannelGeo.dispose();

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(railThick, L.vitrineH, railThick, 0.004 * S, 1, 2.8));
    const halfVW = L.vitrineW * 0.5;
    const halfVD = L.vitrineD * 0.5;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const post = makeMesh(`vitrine_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matBrass);
        post.position.set(sx * halfVW, L.deckY + L.vitrineH * 0.5, sz * halfVD);
        animGroup.add(post);
      }
    }
    postGeo.dispose();

    const topRailXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vitrineW + railThick, railThick, railThick, 0.004 * S, 1, 2.8));
    const topRailZGeo = bakeConvexEdgeHighlight(makeRoundedBox(railThick, railThick, L.vitrineD - railThick * 0.5, 0.004 * S, 1, 2.8));
    for (const sz of [-1, 1]) {
      const rX = makeMesh(`vitrine_top_rail_x_${sz > 0 ? 'f' : 'b'}`, topRailXGeo, matBrass);
      rX.position.set(0, L.vitrineTopY - railThick * 0.5, sz * halfVD);
      animGroup.add(rX);
    }
    for (const sx of [-1, 1]) {
      const rZ = makeMesh(`vitrine_top_rail_z_${sx > 0 ? 'l' : 'r'}`, topRailZGeo, matBrass);
      rZ.position.set(sx * halfVW, L.vitrineTopY - railThick * 0.5, 0);
      animGroup.add(rZ);
    }
    topRailXGeo.dispose();
    topRailZGeo.dispose();

    const glassGeo = makeRoundedBox(L.vitrineW - 0.012 * S, L.vitrineH - 0.024 * S, L.vitrineD - 0.012 * S, 0.006 * S, 1, 2.8);
    const glassHood = markNamedPart(makeMesh('vitrine_glass_hood', glassGeo, matGlass, false));
    glassHood.position.set(0, L.deckY + L.vitrineH * 0.5, 0);
    animGroup.add(glassHood);
    glassGeo.dispose();
  }

  // 7. Optional Twin Corner Museum Spotlights (seated outside vitrine perimeter)
  if (hasSpotlights) {
    const spotBaseGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.020 * S, 0.014 * S], [0.012 * S, 0.020 * S], [0, 0.020 * S]
    ], 12);
    const spotHeadGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0.004 * S], [0.024 * S, 0.056 * S], [0.020 * S, 0.062 * S], [0.015 * S, 0.048 * S], [0, 0.046 * S]
    ], 12);
    const spotLensGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);

    const spotCorners = [
      { tag: 'fl', sx: 1, sz: 1 },
      { tag: 'rb', sx: -1, sz: -1 }
    ];
    for (const sc of spotCorners) {
      const bx = sc.sx * (L.plinthW * 0.5 + 0.010 * S);
      const bz = sc.sz * (L.plinthD * 0.5 + 0.010 * S);
      const base = makeMesh(`spotlight_base_${sc.tag}`, spotBaseGeo, matBrass);
      base.position.set(bx, L.deckY - 0.002 * S, bz);
      animGroup.add(base);

      const topX = bx + sc.sx * 0.018 * S;
      const topZ = bz + sc.sz * 0.018 * S;
      const topY = L.deckY + 0.24 * S;
      makeStrutBetween(`spotlight_stem_${sc.tag}`, [bx, L.deckY + 0.014 * S, bz], [topX, topY, topZ], 0.007 * S, matBrass, { parent: animGroup, embed: 0.008 * S });

      const head = markNamedPart(makeMesh(`spotlight_head_${sc.tag}`, spotHeadGeo, matIron));
      head.position.set(topX, topY, topZ);
      head.lookAt(0, L.amphoraBaseY + 0.36 * S, 0);
      head.rotateX(Math.PI * 0.5);
      animGroup.add(head);

      const lens = makeMesh(`spotlight_lens_${sc.tag}`, spotLensGeo, matGlow, false);
      lens.position.set(topX - sc.sx * 0.022 * S, topY + 0.016 * S, topZ - sc.sz * 0.022 * S);
      animGroup.add(lens);
    }
    spotBaseGeo.dispose();
    spotHeadGeo.dispose();
    spotLensGeo.dispose();
  }

  addSocket('tabletop_center', animGroup, [0, L.deckY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, hasVitrineHood ? L.vitrineTopY : L.amphoraTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_amphora_stand',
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