// Asset: museum_amphora_stand | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center
// Greco-Roman terracotta amphora on a wainscoted museum plinth with bronze cradle, optional glass vitrine & velvet stanchions.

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
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'museum_display', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'amphora', 'plinth', 'pedestal', 'artifact', 'greco_roman', 'display_case'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center top of the museum plinth deck beneath the velvet riser',
    top_stack: 'Top crown of the vitrine hood or amphora lip for overhead spotlights or signage',
    front_entry: 'Visitor viewing anchor in front of the curator plaque'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_mahogany',
      options: ['royal_mahogany', 'classical_marble', 'obsidian_gallery']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.82,
      min: 0.70,
      max: 1.04,
      step: 0.04
    },
    hasGlassVitrine: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStanchionGuard: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Royal Mahogany Vitrine',
      values: { colorway: 'royal_mahogany', accentColor: '', plinthHeight: 0.82, hasGlassVitrine: true, hasStanchionGuard: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Open Marble Pedestal',
      values: { colorway: 'classical_marble', accentColor: '', plinthHeight: 0.70, hasGlassVitrine: false, hasStanchionGuard: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Curated Exhibit',
      values: { colorway: 'royal_mahogany', accentColor: '', plinthHeight: 1.04, hasGlassVitrine: true, hasStanchionGuard: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Gallery Glow',
      values: { colorway: 'obsidian_gallery', accentColor: '#FF9E2C', plinthHeight: 0.86, hasGlassVitrine: true, hasStanchionGuard: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Roped Classical Plinth',
      values: { colorway: 'classical_marble', accentColor: '#00E5FF', plinthHeight: 0.94, hasGlassVitrine: false, hasStanchionGuard: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'museum_marble_bust_plinth',
    'museum_glass_display_case',
    'museum_curator_lectern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_mahogany', 'classical_marble', 'obsidian_gallery'], 'royal_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.70, 1.04, 0.82);
  const hasGlassVitrine = options.hasGlassVitrine !== undefined ? Boolean(options.hasGlassVitrine) : true;
  const hasStanchionGuard = options.hasStanchionGuard !== undefined ? Boolean(options.hasStanchionGuard) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, hasGlassVitrine, hasStanchionGuard, nightMode, scale: scaleVal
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
    royal_mahogany: {
      plinth: '#6E3B26', trim: '#D4A24C', velvet: '#8C1F2B',
      clay: '#C86D44', glaze: '#2B2420', darkMetal: '#343A42', glow: '#FF9E2C'
    },
    classical_marble: {
      plinth: '#DDD8CE', trim: '#C99E48', velvet: '#244A7C',
      clay: '#CF7548', glaze: '#2F2622', darkMetal: '#484E57', glow: '#FFD479'
    },
    obsidian_gallery: {
      plinth: '#2E323A', trim: '#D8AD54', velvet: '#5A2438',
      clay: '#C96A3E', glaze: '#1E1A18', darkMetal: '#22262C', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = 0.62 * S;
  const plinthD = 0.62 * S;
  const plinthH = plinthHeight * S;
  const padH = 0.018 * S;
  const baseTierH = 0.068 * S;
  const baseMoldH = 0.026 * S;
  const crownMoldH = 0.028 * S;
  const topCapH = 0.042 * S;
  const shaftBotY = padH + baseTierH + baseMoldH - 0.008 * S;
  const shaftTopY = plinthH - topCapH - crownMoldH + 0.008 * S;
  const shaftH = shaftTopY - shaftBotY;
  const riserH = 0.044 * S;
  const riserTopY = plinthH + riserH - 0.006 * S;
  const amphoraBotY = riserTopY + 0.022 * S;
  const amphoraH = 0.66 * S;
  const amphoraTopY = amphoraBotY + amphoraH;
  const vitrineW = plinthW - 0.028 * S;
  const vitrineD = plinthD - 0.028 * S;
  const vitrineH = amphoraH + riserH + 0.14 * S;
  const vitrineTopY = plinthH + vitrineH;

  const L = strictLayout({
    S, plinthW, plinthD, plinthH, padH, baseTierH, baseMoldH, crownMoldH, topCapH,
    shaftBotY, shaftTopY, shaftH, riserH, riserTopY, amphoraBotY, amphoraH, amphoraTopY,
    vitrineW, vitrineD, vitrineH, vitrineTopY
  });

  const smooth = clamp(roleProfile && roleProfile.smoothness, 2.2, 2.6, 2.4);
  const matPlinth = makeMat('mat_plinth_body', colorway === 'classical_marble' ? 'stone_mineral' : 'wood_natural', {
    color: pal.plinth,
    roughness: 0.72,
    metalness: 0.03,
    microKind: colorway === 'classical_marble' ? 'stone' : 'wood'
  });
  const matTrim = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matVelvet = makeMat('mat_velvet_riser', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matClay = makeMat('mat_amphora_clay', 'primary_surface', {
    color: pal.clay, roughness: 0.74, metalness: 0.02, microKind: 'stone'
  });
  const matGlaze = makeMat('mat_amphora_glaze', 'secondary_trim', {
    color: pal.glaze, roughness: 0.40, metalness: 0.06
  });
  const matDarkMetal = makeMat('mat_dark_hardware', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
    color: '#D6F0FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.22, side: THREE.FrontSide, depthWrite: false, renderOrder: 6
  });
  const matLight = makeMat('mat_gallery_light', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plinth_body) matByName.mat_plinth_body.color.set(p.plinth);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.trim);
    if (matByName.mat_velvet_riser) matByName.mat_velvet_riser.color.set(p.velvet);
    if (matByName.mat_amphora_clay) matByName.mat_amphora_clay.color.set(p.clay);
    if (matByName.mat_amphora_glaze) matByName.mat_amphora_glaze.color.set(p.glaze);
    if (matByName.mat_dark_hardware) matByName.mat_dark_hardware.color.set(p.darkMetal);
    if (matByName.mat_gallery_light) {
      matByName.mat_gallery_light.color.set(g);
      setDayEmissive(matByName.mat_gallery_light, g, 0.18);
      setNightEmissive(matByName.mat_gallery_light, g, 1.45);
    }
  });

  const plinthColliderNodes = [];
  const displayColliderNodes = [];

  const footPadGeo = makeRoundedBox(0.085 * S, L.padH, 0.085 * S, 0.008 * S, 1, smooth);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`plinth_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matDarkMetal);
      pad.position.set(sx * (L.plinthW * 0.5 - 0.02 * S), L.padH * 0.5, sz * (L.plinthD * 0.5 - 0.02 * S));
      animGroup.add(pad);
      plinthColliderNodes.push(pad);
    }
  }
  footPadGeo.dispose();

  const baseTier = markNamedPart(makeMesh(
    'plinth_base_tier',
    makeRoundedBox(L.plinthW + 0.084 * S, L.baseTierH, L.plinthD + 0.084 * S, 0.014 * S, 2, smooth),
    matPlinth
  ));
  baseTier.position.set(0, L.padH + L.baseTierH * 0.5 - 0.004 * S, 0);
  animGroup.add(baseTier);
  plinthColliderNodes.push(baseTier);

  const baseMold = markNamedPart(makeMesh(
    'plinth_base_molding',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.044 * S, L.baseMoldH, L.plinthD + 0.044 * S, 0.008 * S, 2, smooth)),
    matTrim
  ));
  baseMold.position.set(0, L.padH + L.baseTierH + L.baseMoldH * 0.5 - 0.008 * S, 0);
  animGroup.add(baseMold);

  const shaftMidY = L.shaftBotY + L.shaftH * 0.5;
  const shaftCore = markNamedPart(makeMesh(
    'plinth_shaft_core',
    makeRoundedBox(L.plinthW - 0.036 * S, L.shaftH, L.plinthD - 0.036 * S, 0.014 * S, 2, smooth),
    matPlinth
  ));
  shaftCore.position.set(0, shaftMidY, 0);
  animGroup.add(shaftCore);
  plinthColliderNodes.push(shaftCore);

  const panelW = L.plinthW - 0.11 * S;
  const panelH = L.shaftH - 0.06 * S;
  const panelD = 0.032 * S;
  const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.038 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' });

  const frontPanel = markNamedPart(makeMesh('plinth_panel_front', panelGeo, matPlinth));
  frontPanel.position.set(0, shaftMidY, L.plinthD * 0.5 - 0.018 * S);
  const backPanel = markNamedPart(makeMesh('plinth_panel_back', panelGeo, matPlinth));
  backPanel.rotation.y = Math.PI;
  backPanel.position.set(0, shaftMidY, -(L.plinthD * 0.5 - 0.018 * S));
  const leftPanel = makeMesh('plinth_panel_left', panelGeo, matPlinth);
  leftPanel.rotation.y = Math.PI * 0.5;
  leftPanel.position.set(L.plinthW * 0.5 - 0.018 * S, shaftMidY, 0);
  const rightPanel = makeMesh('plinth_panel_right', panelGeo, matPlinth);
  rightPanel.rotation.y = -Math.PI * 0.5;
  rightPanel.position.set(-(L.plinthW * 0.5 - 0.018 * S), shaftMidY, 0);
  animGroup.add(frontPanel, backPanel, leftPanel, rightPanel);
  panelGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.shaftH + 0.008 * S, 0.044 * S, 0.008 * S, 2, smooth));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.plinthW * 0.5 - 0.018 * S);
      const pz = sz * (L.plinthD * 0.5 - 0.018 * S);
      const pilaster = makeMesh(`plinth_pilaster_${tag}`, pilasterGeo, matTrim);
      pilaster.position.set(px, shaftMidY, pz);
      animGroup.add(pilaster);

      for (const [rIdx, ry] of [[1, L.shaftBotY + 0.042 * S], [2, L.shaftTopY - 0.042 * S]]) {
        const rivet = makeMesh(`plinth_rivet_${tag}_${rIdx}`, rivetGeo, matTrim);
        rivet.position.set(px, ry, pz + sz * 0.022 * S);
        animGroup.add(rivet);
      }
    }
  }
  pilasterGeo.dispose();
  rivetGeo.dispose();

  const louverFrame = markNamedPart(makeMesh(
    'plinth_rear_vent_frame',
    makeRecessedPanel(0.24 * S, 0.14 * S, 0.024 * S, 0.020 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }),
    matDarkMetal
  ));
  louverFrame.rotation.y = Math.PI;
  louverFrame.position.set(0, L.shaftBotY + L.shaftH * 0.34, -(L.plinthD * 0.5 + 0.004 * S));
  animGroup.add(louverFrame);

  const slatGeo = makeRoundedBox(0.185 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`plinth_rear_louver_${i + 1}`, slatGeo, matTrim);
    slat.position.set(0, L.shaftBotY + L.shaftH * 0.34 - 0.036 * S + i * 0.024 * S, -(L.plinthD * 0.5 + 0.010 * S));
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const plaqueFrame = markNamedPart(makeMesh(
    'curator_plaque_frame',
    bakeConvexEdgeHighlight(makeRoundedBox(0.27 * S, 0.145 * S, 0.022 * S, 0.007 * S, 2, smooth)),
    matTrim
  ));
  mountOnBounds(plaqueFrame, frontPanel, '+z', 0.002 * S, [0, L.shaftH * 0.16, 0], animGroup);

  const matPlaqueDecal = makeCanvasDecal('mat_curator_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E1A16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#8E6B2E';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = '#F5E6C8';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.fillText('ATTIC AMPHORA', w * 0.5, 102, w - 88);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.fillText('CIRCA 520 BCE · TERRACOTTA', w * 0.5, 154, w - 88);
    ctx2d.fillStyle = '#B8A88A';
    ctx2d.font = '22px sans-serif';
    ctx2d.fillText('GALLERY IV · ARCHIVE 014', w * 0.5, 202, w - 88);
  }, { width: 512, height: 256, roughness: 0.32, metalness: 0.22 });

  mountSurfaceDecal('curator_plaque_text', plaqueFrame, matPlaqueDecal, [0.236 * S, 0.118 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const crownMold = markNamedPart(makeMesh(
    'plinth_crown_molding',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.046 * S, L.crownMoldH, L.plinthD + 0.046 * S, 0.008 * S, 2, smooth)),
    matTrim
  ));
  crownMold.position.set(0, L.plinthH - L.topCapH - L.crownMoldH * 0.5 + 0.004 * S, 0);
  animGroup.add(crownMold);

  const topCap = markNamedPart(makeMesh(
    'plinth_top_cap',
    makeRoundedBox(L.plinthW + 0.074 * S, L.topCapH, L.plinthD + 0.074 * S, 0.012 * S, 2, smooth),
    matPlinth
  ));
  topCap.position.set(0, L.plinthH - L.topCapH * 0.5, 0);
  animGroup.add(topCap);
  plinthColliderNodes.push(topCap);

  const riserTrim = makeMesh(
    'riser_brass_skirt',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.76, 0.016 * S, L.plinthD * 0.76, 0.006 * S, 2, smooth)),
    matTrim
  );
  riserTrim.position.set(0, L.plinthH + 0.005 * S, 0);
  animGroup.add(riserTrim);

  const velvetRiser = markNamedPart(makeMesh(
    'velvet_display_riser',
    makeRoundedBox(L.plinthW * 0.71, L.riserH, L.plinthD * 0.71, 0.016 * S, 2, 2.3),
    matVelvet
  ));
  velvetRiser.position.set(0, L.plinthH + L.riserH * 0.5 - 0.006 * S, 0);
  animGroup.add(velvetRiser);
  displayColliderNodes.push(velvetRiser);

  const cradleBaseGeo = makeLatheProfile([
    [0, 0],
    [0.145 * S, 0],
    [0.145 * S, 0.016 * S],
    [0.122 * S, 0.032 * S],
    [0.088 * S, 0.038 * S],
    [0.046 * S, 0.034 * S],
    [0.038 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 20);
  const cradleBase = markNamedPart(makeMesh('bronze_cradle_base', cradleBaseGeo, matTrim));
  cradleBase.position.set(0, L.riserTopY - 0.008 * S, 0);
  animGroup.add(cradleBase);
  cradleBaseGeo.dispose();

  const collarY = L.amphoraBotY + 0.175 * S;
  const rCollar = 0.118 * S;
  const cradleCollar = markNamedPart(makeMesh(
    'bronze_cradle_collar',
    new THREE.TorusGeometry(rCollar, 0.013 * S, 10, 24),
    matTrim
  ));
  cradleCollar.rotation.x = Math.PI * 0.5;
  cradleCollar.position.set(0, collarY, 0);
  animGroup.add(cradleCollar);

  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014 * S, -0.018 * S], [0.014 * S, -0.018 * S], [0.010 * S, 0.028 * S], [0, 0.042 * S], [-0.010 * S, 0.028 * S]],
    0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));

  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const strutPts = [
      [ca * 0.128 * S, L.riserTopY + 0.008 * S, sa * 0.128 * S],
      [ca * 0.156 * S, L.riserTopY + 0.078 * S, sa * 0.156 * S],
      [ca * 0.142 * S, L.riserTopY + 0.145 * S, sa * 0.142 * S],
      [ca * rCollar, collarY, sa * rCollar]
    ];
    const strutGeo = makeTaperedTube(strutPts, [0.015 * S, 0.012 * S, 0.011 * S, 0.012 * S], 12, 8, { profile: 'round' });
    const strut = makeMesh(`bronze_cradle_strut_${i + 1}`, strutGeo, matTrim);
    animGroup.add(strut);
    strutGeo.dispose();

    const claw = makeMesh(`bronze_cradle_claw_${i + 1}`, clawGeo, matTrim);
    claw.position.set(ca * (rCollar + 0.004 * S), collarY + 0.016 * S, sa * (rCollar + 0.004 * S));
    claw.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(claw);
  }
  clawGeo.dispose();

  const amphoraProfile = [
    [0, 0],
    [0.032 * S, 0.008 * S],
    [0.046 * S, 0.042 * S],
    [0.072 * S, 0.105 * S],
    [0.108 * S, 0.185 * S],
    [0.148 * S, 0.285 * S],
    [0.162 * S, 0.365 * S],
    [0.148 * S, 0.430 * S],
    [0.095 * S, 0.478 * S],
    [0.056 * S, 0.515 * S],
    [0.054 * S, 0.585 * S],
    [0.068 * S, 0.625 * S],
    [0.092 * S, 0.646 * S],
    [0.088 * S, 0.660 * S],
    [0.056 * S, 0.654 * S],
    [0.044 * S, 0.618 * S],
    [0.040 * S, 0.520 * S],
    [0, 0.505 * S]
  ];
  const amphoraGeo = makeLatheProfile(amphoraProfile, 24);
  const amphoraBody = markNamedPart(makeMesh('amphora_vessel_body', amphoraGeo, matClay));
  amphoraBody.position.set(0, L.amphoraBotY, 0);
  animGroup.add(amphoraBody);
  displayColliderNodes.push(amphoraBody);
  amphoraGeo.dispose();

  const bandSpecs = [
    { name: 'amphora_foot_glaze', y: 0.048 * S, r: 0.054 * S, tube: 0.012 * S },
    { name: 'amphora_lower_frieze', y: 0.255 * S, r: 0.138 * S, tube: 0.011 * S },
    { name: 'amphora_belly_frieze', y: 0.365 * S, r: 0.164 * S, tube: 0.013 * S },
    { name: 'amphora_shoulder_frieze', y: 0.452 * S, r: 0.124 * S, tube: 0.010 * S },
    { name: 'amphora_neck_collar', y: 0.535 * S, r: 0.058 * S, tube: 0.009 * S },
    { name: 'amphora_lip_glaze', y: 0.650 * S, r: 0.088 * S, tube: 0.011 * S }
  ];
  for (const b of bandSpecs) {
    const band = makeMesh(b.name, new THREE.TorusGeometry(b.r, b.tube, 8, 24), matGlaze);
    band.rotation.x = Math.PI * 0.5;
    band.position.set(0, L.amphoraBotY + b.y, 0);
    animGroup.add(band);
  }

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const handlePts = [
      [sgn * 0.046 * S, L.amphoraBotY + 0.592 * S, 0],
      [sgn * 0.132 * S, L.amphoraBotY + 0.605 * S, 0],
      [sgn * 0.178 * S, L.amphoraBotY + 0.545 * S, 0],
      [sgn * 0.168 * S, L.amphoraBotY + 0.465 * S, 0],
      [sgn * 0.126 * S, L.amphoraBotY + 0.422 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.014 * S, 0.017 * S, 0.016 * S, 0.015 * S, 0.014 * S], 16, 8, {
      profile: 'strap', aspect: 1.55, normalHint: [0, 0, 1]
    });
    const handle = markNamedPart(makeMesh(`amphora_handle_${tag}`, handleGeo, matGlaze));
    animGroup.add(handle);
    handleGeo.dispose();
  }

  const lampHousingGeo = makeRoundedBox(0.046 * S, 0.036 * S, 0.056 * S, 0.008 * S, 1, 2.4);
  const lampLensGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const lx = sx * (L.plinthW * 0.5 - 0.052 * S);
      const lz = sz * (L.plinthD * 0.5 - 0.052 * S);
      const yaw = Math.atan2(-lx, -lz);
      const lamp = makeMesh(`gallery_uplight_${tag}`, lampHousingGeo, matTrim);
      lamp.position.set(lx, L.plinthH + 0.016 * S, lz);
      lamp.rotation.set(-0.55, yaw, 0, 'YXZ');
      animGroup.add(lamp);

      const lens = makeMesh(`gallery_uplight_lens_${tag}`, lampLensGeo, matLight, false);
      lens.position.set(lx - sx * 0.012 * S, L.plinthH + 0.024 * S, lz - sz * 0.012 * S);
      animGroup.add(lens);
    }
  }
  lampHousingGeo.dispose();
  lampLensGeo.dispose();

  if (hasGlassVitrine) {
    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.vitrineH, 0.022 * S, 0.005 * S, 1, 2.5));
    const finialGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    const halfVW = L.vitrineW * 0.5 - 0.011 * S;
    const halfVD = L.vitrineD * 0.5 - 0.011 * S;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const post = makeMesh(`vitrine_mullion_${tag}`, mullionGeo, matTrim);
        post.position.set(sx * halfVW, L.plinthH + L.vitrineH * 0.5 - 0.008 * S, sz * halfVD);
        animGroup.add(post);

        const finial = makeMesh(`vitrine_finial_${tag}`, finialGeo, matTrim);
        finial.position.set(sx * halfVW, L.vitrineTopY + 0.002 * S, sz * halfVD);
        animGroup.add(finial);
      }
    }
    mullionGeo.dispose();
    finialGeo.dispose();

    const railXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vitrineW, 0.020 * S, 0.020 * S, 0.004 * S, 1, 2.5));
    const railZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.020 * S, L.vitrineD - 0.024 * S, 0.004 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
      const rx = makeMesh(`vitrine_top_rail_${sz > 0 ? 'f' : 'b'}`, railXGeo, matTrim);
      rx.position.set(0, L.vitrineTopY - 0.010 * S, sz * halfVD);
      animGroup.add(rx);
    }
    for (const sx of [-1, 1]) {
      const rz = makeMesh(`vitrine_top_rail_${sx > 0 ? 'l' : 'r'}`, railZGeo, matTrim);
      rz.position.set(sx * halfVW, L.vitrineTopY - 0.010 * S, 0);
      animGroup.add(rz);
    }
    railXGeo.dispose();
    railZGeo.dispose();

    const glassHood = markNamedPart(makeMesh(
      'vitrine_glass_hood',
      makeRoundedBox(L.vitrineW - 0.026 * S, L.vitrineH - 0.022 * S, L.vitrineD - 0.026 * S, 0.008 * S, 1, 2.8),
      matGlass,
      false
    ));
    glassHood.position.set(0, L.plinthH + L.vitrineH * 0.5 - 0.008 * S, 0);
    animGroup.add(glassHood);
    displayColliderNodes.push(glassHood);
  }

  if (hasStanchionGuard) {
    const stanchionH = 0.78 * S;
    const postX = L.plinthW * 0.5 + 0.22 * S;
    const postZ = L.plinthD * 0.5 + 0.22 * S;
    const stanchionGeo = makeLatheProfile([
      [0, 0],
      [0.105 * S, 0],
      [0.102 * S, 0.024 * S],
      [0.068 * S, 0.054 * S],
      [0.026 * S, 0.072 * S],
      [0.018 * S, stanchionH - 0.08 * S],
      [0.032 * S, stanchionH - 0.065 * S],
      [0.020 * S, stanchionH - 0.045 * S],
      [0.034 * S, stanchionH - 0.018 * S],
      [0.022 * S, stanchionH],
      [0, stanchionH]
    ], 14);

    for (const sgn of [-1, 1]) {
      const post = markNamedPart(makeMesh(`stanchion_post_${sgn > 0 ? 'l' : 'r'}`, stanchionGeo, matTrim));
      post.position.set(sgn * postX, 0, postZ);
      animGroup.add(post);
    }
    stanchionGeo.dispose();

    const ropeY = stanchionH - 0.072 * S;
    const ropePts = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const rx = -postX + t * (postX * 2);
      const sag = Math.sin(t * Math.PI) * 0.14 * S;
      ropePts.push([rx, ropeY - sag, postZ]);
    }
    const ropeGeo = makeTaperedTube(ropePts, 0.017 * S, 18, 8, { profile: 'round' });
    const ropeMesh = markNamedPart(makeMesh('stanchion_velvet_rope', ropeGeo, matVelvet));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }

  addSocket('tabletop_center', animGroup, [0, L.plinthH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, hasGlassVitrine ? L.vitrineTopY + 0.008 * S : L.amphoraTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + (hasStanchionGuard ? 0.34 * S : 0.16 * S)], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(plinthColliderNodes, {
    name: 'col_amphora_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(displayColliderNodes, {
    name: 'col_amphora_display',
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