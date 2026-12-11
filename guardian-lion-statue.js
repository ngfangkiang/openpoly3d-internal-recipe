// Asset: guardian_lion_statue | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Classical seated guardian lion statue on a stepped architectural plinth with optional imperial orb & corner braziers.
// Archetype: nature_structure (#15) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'guardian_lion_statue',
  name: 'Guardian Lion Statue',
  pack: 'greco_roman',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_monument', 'night_braziers', 'customizable_colorway'],
  sceneTags: ['statue', 'lion', 'guardian', 'monument', 'classical', 'stone', 'plinth', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ceremonial floor space before the plinth for offerings or small props',
    roof_mount: 'Crown anchor above the lion head for halos, laurel wreaths, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carrara_marble',
      options: ['carrara_marble', 'weathered_granite', 'imperial_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.75,
      min: 0.45,
      max: 1.15,
      step: 0.05
    },
    hasOrbAndBraziers: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Carrara Guardian Lion',
      values: { colorway: 'carrara_marble', accentColor: '', plinthHeight: 0.75, hasOrbAndBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Granite Sentinel',
      values: { colorway: 'weathered_granite', accentColor: '', plinthHeight: 0.45, hasOrbAndBraziers: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Imperial Bronze',
      values: { colorway: 'imperial_bronze', accentColor: '', plinthHeight: 1.15, hasOrbAndBraziers: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Torchlit Sanctuary Lion',
      values: { colorway: 'imperial_bronze', accentColor: '#FF9E2C', plinthHeight: 0.85, hasOrbAndBraziers: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Marble Pedestal',
      values: { colorway: 'carrara_marble', accentColor: '#00E5FF', plinthHeight: 1.00, hasOrbAndBraziers: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'classical_marble_column',
    'temple_stone_brazier',
    'laurel_archway_gate',
    'courtyard_marble_fountain'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
    makeCreatureHeadLoft, makeSculptedPawOrHoof, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carrara_marble', 'weathered_granite', 'imperial_bronze'], 'carrara_marble');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.45, 1.15, 0.75);
  const hasOrbAndBraziers = options.hasOrbAndBraziers !== undefined ? Boolean(options.hasOrbAndBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, hasOrbAndBraziers, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    carrara_marble:    { body: '#EAE4DA', plinth: '#CFC7BA', trim: '#D4A24C', dark: '#545B66', glow: '#FF9E2C', bodyRough: 0.72, bodyMetal: 0.04, bodyHdrMetal: 0.08 },
    weathered_granite: { body: '#7E8690', plinth: '#5C636E', trim: '#B89048', dark: '#3A404A', glow: '#FF9E2C', bodyRough: 0.88, bodyMetal: 0.02, bodyHdrMetal: 0.05 },
    imperial_bronze:   { body: '#8C6B3F', plinth: '#565C66', trim: '#E0B254', dark: '#343A42', glow: '#FF9E2C', bodyRough: 0.32, bodyMetal: 0.56, bodyHdrMetal: 0.88 }
  };
  const pal = PALETTES[colorway] || PALETTES.carrara_marble;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthW = 1.44 * S;
  const plinthD = 1.76 * S;
  const tier1H = 0.14 * S;
  const tier2H = 0.09 * S;
  const corniceH = 0.11 * S;
  const padH = 0.08 * S;
  const dadoH = Math.max(0.18 * S, plinthHeight * S - tier1H - tier2H - corniceH);
  const dadoBotY = tier1H + tier2H - 0.01 * S;
  const corniceBotY = dadoBotY + dadoH - 0.01 * S;
  const padBotY = corniceBotY + corniceH - 0.01 * S;
  const lionBaseY = padBotY + padH - 0.008 * S;
  const padW = 1.02 * S;
  const padD = 1.38 * S;
  const headY = lionBaseY + 1.02 * S;
  const headZ = 0.34 * S;
  const rOrb = 0.135 * S;
  const rBrazier = 0.115 * S;
  const rEye = 0.032 * S;

  const L = strictLayout({
    S, plinthW, plinthD, tier1H, tier2H, dadoH, corniceH, padH,
    dadoBotY, corniceBotY, padBotY, lionBaseY, padW, padD,
    headY, headZ, rOrb, rBrazier, rEye,
    hasOrbAndBraziers
  });

  const matBody = makeMat('mat_lion_body', 'stone_mineral', {
    color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal,
    hdrMetalness: pal.bodyHdrMetal, weathering: roleProfile.weatheringPreset || 'subtle',
    aoMode: 'warm', aoBottom: 0.56, aoTop: 1.0
  });
  const matPlinth = makeMat('mat_lion_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02,
    weathering: 'subtle', aoMode: 'warm', aoBottom: 0.52, aoTop: 1.0
  });
  const matTrim = makeMat('mat_lion_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_lion_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78
  });
  const matEmber = makeMat('mat_lion_ember', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carrara_marble;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lion_body) {
      matByName.mat_lion_body.color.set(p.body);
      setBasePbr(matByName.mat_lion_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal });
    }
    if (matByName.mat_lion_plinth) matByName.mat_lion_plinth.color.set(p.plinth);
    if (matByName.mat_lion_trim) matByName.mat_lion_trim.color.set(p.trim);
    if (matByName.mat_lion_dark) matByName.mat_lion_dark.color.set(p.dark);
    if (matByName.mat_lion_ember) {
      matByName.mat_lion_ember.color.set(g);
      setDayEmissive(matByName.mat_lion_ember, g, 0.18);
      setNightEmissive(matByName.mat_lion_ember, g, 1.45);
    }
  });

  // ---- 1. Stepped Classical Plinth ----
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.tier1H, L.plinthD, 0.032 * S, 2, 2.45));
  const plinthBase = markNamedPart(makeMesh('plinth_base', baseGeo, matPlinth));
  plinthBase.position.set(0, L.tier1H * 0.5, 0);
  animGroup.add(plinthBase);
  baseGeo.dispose();

  const step2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.14 * S, L.tier2H, L.plinthD - 0.14 * S, 0.024 * S, 2, 2.45, 0.94));
  const plinthStep2 = markNamedPart(makeMesh('plinth_molding_bot', step2Geo, matPlinth));
  plinthStep2.position.set(0, L.tier1H + L.tier2H * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthStep2);
  step2Geo.dispose();

  const dadoW = L.plinthW - 0.28 * S;
  const dadoD = L.plinthD - 0.28 * S;
  const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(dadoW, L.dadoH, dadoD, 0.026 * S, 2, 2.5, 0.95));
  const plinthDado = markNamedPart(makeMesh('plinth_dado', dadoGeo, matPlinth));
  plinthDado.position.set(0, L.dadoBotY + L.dadoH * 0.5, 0);
  animGroup.add(plinthDado);
  dadoGeo.dispose();

  // Corner fluted pilasters on dado
  const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.dadoH + 0.02 * S, 0.11 * S, 0.018 * S, 2, 2.5));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.042 * S, 0.145 * S, 0.012 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (dadoW * 0.5 - 0.04 * S);
      const pz = sz * (dadoD * 0.5 - 0.04 * S);
      const pil = makeMesh(`plinth_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matBody);
      pil.position.set(px, L.dadoBotY + L.dadoH * 0.5, pz);
      const cap = makeMesh(`plinth_pilaster_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capGeo, matTrim);
      cap.position.set(px, L.dadoBotY + L.dadoH - 0.015 * S, pz);
      animGroup.add(pil, cap);
    }
  }
  pilGeo.dispose(); capGeo.dispose();

  // Recessed panels on all 4 sides of dado (front, back, left, right)
  const panelH = Math.max(0.12 * S, L.dadoH * 0.68);
  const panelY = L.dadoBotY + L.dadoH * 0.5;
  const fbPanelGeo = makeRecessedPanel(dadoW * 0.66, panelH, 0.055 * S, 0.036 * S, 0.028 * S, 0.010 * S);
  const frontPanel = markNamedPart(makeMesh('plinth_panel_front', fbPanelGeo, matBody));
  frontPanel.position.set(0, panelY, dadoD * 0.5 + 0.008 * S);
  const backPanel = makeMesh('plinth_panel_back', fbPanelGeo, matBody);
  backPanel.position.set(0, panelY, -(dadoD * 0.5 + 0.008 * S));
  backPanel.rotation.y = Math.PI;
  animGroup.add(frontPanel, backPanel);
  fbPanelGeo.dispose();

  const sidePanelGeo = makeRecessedPanel(dadoD * 0.68, panelH, 0.055 * S, 0.036 * S, 0.028 * S, 0.010 * S);
  for (const sgn of [-1, 1]) {
    const sp = makeMesh(`plinth_panel_${sgn > 0 ? 'l' : 'r'}`, sidePanelGeo, matBody);
    sp.position.set(sgn * (dadoW * 0.5 + 0.008 * S), panelY, 0);
    sp.rotation.y = sgn * Math.PI * 0.5;
    animGroup.add(sp);
  }
  sidePanelGeo.dispose();

  // Cornice & statue pad
  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.10 * S, L.corniceH, L.plinthD - 0.10 * S, 0.026 * S, 2, 2.45, 1.05));
  const plinthCornice = markNamedPart(makeMesh('plinth_cornice', corniceGeo, matPlinth));
  plinthCornice.position.set(0, L.corniceBotY + L.corniceH * 0.5, 0);
  animGroup.add(plinthCornice);
  corniceGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.12 * S, 0.028 * S, L.plinthD - 0.12 * S, 0.008 * S, 1, 2.6));
  const trimBand = makeMesh('plinth_cornice_trim', trimBandGeo, matTrim);
  trimBand.position.set(0, L.corniceBotY + L.corniceH * 0.18, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padH, L.padD, 0.024 * S, 2, 2.45));
  const statuePad = markNamedPart(makeMesh('plinth_statue_pad', padGeo, matBody));
  statuePad.position.set(0, L.padBotY + L.padH * 0.5, 0);
  animGroup.add(statuePad);
  padGeo.dispose();

  // Front crest / inscription decal
  const matPlaqueDecal = makeCanvasDecal('mat_lion_plaque_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#3A3226', primaryColor: '#E6B84C', accentColor: '#8E323C'
    });
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#F5E6C4';
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CUSTOS LEO', w * 0.5, h * 0.84, w - 80);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('plinth_front_crest', frontPanel, matPlaqueDecal, [dadoW * 0.52, panelH * 0.68], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.028 * S,
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // ---- 2. Seated Heroic Lion Torso ----
  const torsoPath = [
    [0, L.lionBaseY + 0.13 * S, -0.40 * S],
    [0, L.lionBaseY + 0.24 * S, -0.22 * S],
    [0, L.lionBaseY + 0.44 * S, -0.02 * S],
    [0, L.lionBaseY + 0.65 * S, 0.16 * S],
    [0, L.lionBaseY + 0.80 * S, 0.25 * S]
  ];
  const torsoStations = [
    { t: 0.00, profile: 'circle', scaleX: 0.19 * S, scaleY: 0.16 * S },
    { t: 0.25, profile: 'circle', scaleX: 0.24 * S, scaleY: 0.22 * S },
    { t: 0.55, profile: 'circle', scaleX: 0.21 * S, scaleY: 0.20 * S },
    { t: 0.82, profile: 'circle', scaleX: 0.28 * S, scaleY: 0.27 * S },
    { t: 1.00, profile: 'circle', scaleX: 0.21 * S, scaleY: 0.20 * S }
  ];
  const torsoGeo = makeLoftSurface(torsoPath, torsoStations, {
    tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const lionTorso = markNamedPart(makeMesh('lion_torso', torsoGeo, matBody));
  animGroup.add(lionTorso);
  torsoGeo.dispose();

  // Broad sculptural chest breastbone
  const chestGeo = makeSmoothBlob(0.24 * S, {
    wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.4, scaleX: 1.06, scaleY: 1.15, scaleZ: 0.92, seed: 11
  });
  const lionChest = makeMesh('lion_chest_muscle', chestGeo, matBody);
  lionChest.position.set(0, L.lionBaseY + 0.62 * S, 0.22 * S);
  animGroup.add(lionChest);
  chestGeo.dispose();

  // ---- 3. Seated Haunches & Hind Paws ----
  const haunchGeo = makeSmoothBlob(0.20 * S, {
    wSeg: 12, hSeg: 10, amp: 0.05, freq: 2.2, scaleX: 0.78, scaleY: 1.12, scaleZ: 1.18, seed: 23
  });
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const haunch = markNamedPart(makeMesh(`lion_haunch_${tag}`, haunchGeo, matBody));
    haunch.position.set(sgn * 0.23 * S, L.lionBaseY + 0.22 * S, -0.24 * S);
    haunch.rotation.set(0.22, sgn * 0.14, -sgn * 0.12);
    animGroup.add(haunch);

    const hindShinGeo = makeTaperedTube([
      [sgn * 0.25 * S, L.lionBaseY + 0.14 * S, -0.34 * S],
      [sgn * 0.26 * S, L.lionBaseY + 0.08 * S, -0.18 * S],
      [sgn * 0.25 * S, L.lionBaseY + 0.045 * S, -0.02 * S]
    ], [0.082 * S, 0.068 * S, 0.060 * S], 10, 10);
    const hindShin = makeMesh(`lion_hind_shin_${tag}`, hindShinGeo, matBody);
    animGroup.add(hindShin);
    hindShinGeo.dispose();

    const hindPaw = makeSculptedPawOrHoof(`lion_hind_paw_${tag}`, 'feline_paw', {
      primary: matBody, claw: matTrim, pad: matDark
    }, { scale: 0.92 * S });
    hindPaw.position.set(sgn * 0.25 * S, L.lionBaseY, 0.03 * S);
    hindPaw.rotation.y = sgn * 0.16;
    animGroup.add(hindPaw);
  }
  haunchGeo.dispose();

  // ---- 4. Powerful Forelegs & Hero Asymmetry (Raised Paw on Orb) ----
  const shoulderGeo = makeSmoothBlob(0.155 * S, {
    wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.5, scaleX: 0.85, scaleY: 1.15, scaleZ: 1.05, seed: 31
  });
  // Left foreleg (+X): planted proud and straight
  const shoulderL = makeMesh('lion_shoulder_l', shoulderGeo, matBody);
  shoulderL.position.set(0.22 * S, L.lionBaseY + 0.62 * S, 0.24 * S);
  animGroup.add(shoulderL);

  const forelegLGeo = makeTaperedTube([
    [0.22 * S, L.lionBaseY + 0.62 * S, 0.24 * S],
    [0.22 * S, L.lionBaseY + 0.34 * S, 0.30 * S],
    [0.20 * S, L.lionBaseY + 0.05 * S, 0.36 * S]
  ], [0.112 * S, 0.082 * S, 0.072 * S], 12, 12);
  const forelegL = markNamedPart(makeMesh('lion_foreleg_l', forelegLGeo, matBody));
  animGroup.add(forelegL);
  forelegLGeo.dispose();

  const forepawL = makeSculptedPawOrHoof('lion_forepaw_l', 'feline_paw', {
    primary: matBody, claw: matTrim, pad: matDark
  }, { scale: 1.05 * S });
  forepawL.position.set(0.20 * S, L.lionBaseY, 0.41 * S);
  animGroup.add(forepawL);

  // Right foreleg (-X): elevated on imperial orb when enabled, or noble forward step
  const shoulderR = makeMesh('lion_shoulder_r', shoulderGeo, matBody);
  shoulderR.position.set(-0.22 * S, L.lionBaseY + 0.62 * S, 0.24 * S);
  animGroup.add(shoulderR);
  shoulderGeo.dispose();

  if (L.hasOrbAndBraziers) {
    const orbX = -0.21 * S;
    const orbZ = 0.43 * S;
    const orbY = L.lionBaseY + L.rOrb - 0.012 * S;
    const orbGeo = new THREE.SphereGeometry(L.rOrb, 18, 14);
    const orbMesh = markNamedPart(makeMesh('lion_imperial_orb', orbGeo, matTrim));
    orbMesh.position.set(orbX, orbY, orbZ);
    animGroup.add(orbMesh);
    orbGeo.dispose();

    const orbBandGeo = new THREE.TorusGeometry(L.rOrb + 0.008 * S, 0.014 * S, 8, 20);
    const orbBand1 = makeMesh('lion_orb_band_eq', orbBandGeo, matDark);
    orbBand1.position.set(orbX, orbY, orbZ);
    orbBand1.rotation.x = Math.PI * 0.5;
    const orbBand2 = makeMesh('lion_orb_band_mer', orbBandGeo, matDark);
    orbBand2.position.set(orbX, orbY, orbZ);
    orbBand2.rotation.y = Math.PI * 0.25;
    animGroup.add(orbBand1, orbBand2);
    orbBandGeo.dispose();

    const forelegRGeo = makeTaperedTube([
      [-0.22 * S, L.lionBaseY + 0.62 * S, 0.24 * S],
      [-0.23 * S, L.lionBaseY + 0.44 * S, 0.34 * S],
      [orbX, orbY + L.rOrb * 0.96, orbZ - 0.03 * S]
    ], [0.112 * S, 0.084 * S, 0.072 * S], 12, 12);
    const forelegR = markNamedPart(makeMesh('lion_foreleg_r', forelegRGeo, matBody));
    animGroup.add(forelegR);
    forelegRGeo.dispose();

    const forepawR = makeSculptedPawOrHoof('lion_forepaw_r', 'feline_paw', {
      primary: matBody, claw: matTrim, pad: matDark
    }, { scale: 1.05 * S });
    forepawR.position.set(orbX, orbY + L.rOrb * 0.88, orbZ + 0.02 * S);
    forepawR.rotation.x = 0.28;
    animGroup.add(forepawR);
  } else {
    const forelegRGeo = makeTaperedTube([
      [-0.22 * S, L.lionBaseY + 0.62 * S, 0.24 * S],
      [-0.22 * S, L.lionBaseY + 0.34 * S, 0.32 * S],
      [-0.20 * S, L.lionBaseY + 0.05 * S, 0.40 * S]
    ], [0.112 * S, 0.082 * S, 0.072 * S], 12, 12);
    const forelegR = markNamedPart(makeMesh('lion_foreleg_r', forelegRGeo, matBody));
    animGroup.add(forelegR);
    forelegRGeo.dispose();

    const forepawR = makeSculptedPawOrHoof('lion_forepaw_r', 'feline_paw', {
      primary: matBody, claw: matTrim, pad: matDark
    }, { scale: 1.05 * S });
    forepawR.position.set(-0.20 * S, L.lionBaseY, 0.45 * S);
    animGroup.add(forepawR);
  }

  // ---- 5. Sculpted Layered Royal Mane ----
  const maneCollarGeo = makeSmoothBlob(0.32 * S, {
    wSeg: 16, hSeg: 12, amp: 0.07, freq: 3.2, scaleX: 1.08, scaleY: 1.12, scaleZ: 0.96, seed: 47
  });
  const maneCollar = markNamedPart(makeMesh('lion_mane_collar', maneCollarGeo, matBody));
  maneCollar.position.set(0, L.lionBaseY + 0.92 * S, 0.22 * S);
  animGroup.add(maneCollar);
  maneCollarGeo.dispose();

  // Radial sunburst mane locks framing the face
  const lockCount = 12;
  for (let i = 0; i < lockCount; i++) {
    const ang = (i / lockCount) * Math.PI * 2;
    const rRing = 0.23 * S;
    const lx = Math.sin(ang) * rRing;
    const ly = Math.cos(ang) * rRing * 1.06;
    const outX = Math.sin(ang) * 0.36 * S;
    const outY = Math.cos(ang) * 0.37 * S;
    const tiltNoise = (rand() - 0.5) * 0.03 * S;
    const lockGeo = makeTaperedTube([
      [lx * 0.72, L.headY + ly * 0.72 - 0.03 * S, L.headZ - 0.05 * S],
      [lx * 1.18 + tiltNoise, L.headY + ly * 1.18 - 0.04 * S, L.headZ - 0.12 * S],
      [outX, L.headY + outY - 0.09 * S, L.headZ - 0.24 * S]
    ], [0.068 * S, 0.056 * S, 0.022 * S], 8, 8);
    const lock = makeMesh(`lion_mane_lock_${i + 1}`, lockGeo, matBody);
    animGroup.add(lock);
    lockGeo.dispose();
  }

  // Back mane cascade locks for rich back_34 & top_down silhouette
  for (let bi = 0; bi < 5; bi++) {
    const bx = (bi - 2) * 0.095 * S;
    const bDrop = (1 - Math.abs(bi - 2) * 0.18) * 0.38 * S;
    const backLockGeo = makeTaperedTube([
      [bx, L.headY + 0.16 * S, L.headZ - 0.16 * S],
      [bx * 1.15, L.headY - bDrop * 0.45, L.headZ - 0.32 * S],
      [bx * 0.92, L.headY - bDrop, L.headZ - 0.40 * S]
    ], [0.066 * S, 0.054 * S, 0.022 * S], 8, 8);
    const backLock = makeMesh(`lion_mane_back_${bi + 1}`, backLockGeo, matBody);
    animGroup.add(backLock);
    backLockGeo.dispose();
  }

  // ---- 6. Sculpted Feline Head, Brow, Jaw, Ears & Guardian Eyes ----
  const headSpec = {
    headProfile: 'feline',
    headLen: 0.36 * S,
    craniumW: 0.26 * S,
    craniumH: 0.24 * S,
    snoutW: 0.15 * S,
    snoutH: 0.13 * S,
    snoutDrop: 0.03 * S,
    browRidge: 0.035 * S,
    cheekboneFlare: 0.032 * S,
    tubularSeg: 14,
    radialSeg: 14
  };
  const headGeo = makeCreatureHeadLoft(headSpec);
  const lionHead = markNamedPart(makeMesh('lion_head', headGeo, matBody));
  lionHead.position.set(0, L.headY, L.headZ - 0.04 * S);
  lionHead.rotation.x = 0.08;
  animGroup.add(lionHead);
  headGeo.dispose();

  // Whisker muzzle pads & nose
  const padMuzzleGeo = makeSmoothBlob(0.062 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.05, scaleY: 0.85, scaleZ: 1.12, seed: 53 });
  for (const sgn of [-1, 1]) {
    const mp = makeMesh(`lion_muzzle_pad_${sgn > 0 ? 'l' : 'r'}`, padMuzzleGeo, matBody);
    mp.position.set(sgn * 0.052 * S, L.headY - 0.042 * S, L.headZ + 0.21 * S);
    animGroup.add(mp);
  }
  padMuzzleGeo.dispose();

  const noseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.022 * S], [0.042 * S, 0.022 * S], [0.028 * S, -0.022 * S], [0, -0.034 * S], [-0.028 * S, -0.022 * S]],
    0.026 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lionNose = makeMesh('lion_nose', noseGeo, matDark);
  lionNose.position.set(0, L.headY - 0.012 * S, L.headZ + 0.265 * S);
  animGroup.add(lionNose);
  noseGeo.dispose();

  // Sculpted lower jaw & chin beard tuft
  const jawGeo = makeRoundedBox(0.115 * S, 0.062 * S, 0.16 * S, 0.022 * S, 2, 2.4);
  const lionJaw = makeMesh('lion_jaw', jawGeo, matBody);
  lionJaw.position.set(0, L.headY - 0.095 * S, L.headZ + 0.145 * S);
  lionJaw.rotation.x = 0.22;
  animGroup.add(lionJaw);
  jawGeo.dispose();

  // Furrowed guardian brow & eyes
  const eyeGeo = new THREE.SphereGeometry(L.rEye, 12, 10);
  const earGeo = makeBeveledExtrude(
    [[-0.045 * S, 0], [-0.038 * S, 0.068 * S], [0, 0.088 * S], [0.038 * S, 0.068 * S], [0.045 * S, 0]],
    0.032 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 }
  );
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const eye = makeMesh(`lion_eye_${tag}`, eyeGeo, matEmber, false);
    eye.position.set(sgn * 0.072 * S, L.headY + 0.038 * S, L.headZ + 0.175 * S);
    animGroup.add(eye);

    const browGeo = makeTaperedTube([
      [sgn * 0.024 * S, L.headY + 0.066 * S, L.headZ + 0.195 * S],
      [sgn * 0.078 * S, L.headY + 0.082 * S, L.headZ + 0.182 * S],
      [sgn * 0.125 * S, L.headY + 0.064 * S, L.headZ + 0.140 * S]
    ], [0.022 * S, 0.024 * S, 0.016 * S], 8, 8);
    const brow = makeMesh(`lion_brow_${tag}`, browGeo, matBody);
    animGroup.add(brow);
    browGeo.dispose();

    const ear = makeMesh(`lion_ear_${tag}`, earGeo, matBody);
    ear.position.set(sgn * 0.125 * S, L.headY + 0.115 * S, L.headZ + 0.01 * S);
    ear.rotation.set(-0.18, sgn * 0.35, -sgn * 0.32);
    animGroup.add(ear);
  }
  eyeGeo.dispose(); earGeo.dispose();

  // ---- 7. Curled S-Curve Tail & Flame Tuft ----
  const tailPts = [
    [0, L.lionBaseY + 0.14 * S, -0.44 * S],
    [0.16 * S, L.lionBaseY + 0.10 * S, -0.52 * S],
    [0.34 * S, L.lionBaseY + 0.14 * S, -0.42 * S],
    [0.39 * S, L.lionBaseY + 0.32 * S, -0.26 * S],
    [0.33 * S, L.lionBaseY + 0.48 * S, -0.18 * S]
  ];
  const tailGeo = makeTaperedTube(tailPts, [0.048 * S, 0.040 * S, 0.036 * S, 0.032 * S, 0.028 * S], 18, 10);
  const lionTail = markNamedPart(makeMesh('lion_tail', tailGeo, matBody));
  animGroup.add(lionTail);
  tailGeo.dispose();

  const tuftGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0.028 * S],
    [0.056 * S, 0.072 * S],
    [0.034 * S, 0.135 * S],
    [0, 0.18 * S]
  ], 12);
  const tailTuft = makeMesh('lion_tail_tuft', tuftGeo, matBody);
  tailTuft.position.set(0.33 * S, L.lionBaseY + 0.46 * S, -0.18 * S);
  tailTuft.rotation.set(0.32, 0, 0.38);
  animGroup.add(tailTuft);
  tuftGeo.dispose();

  // ---- 8. Optional Twin Corner Flame Braziers (Strictly Clamped Inside Plinth Footprint) ----
  if (L.hasOrbAndBraziers) {
    const brazierX = L.plinthW * 0.5 - L.rBrazier - 0.05 * S;
    const brazierZ = L.plinthD * 0.5 - L.rBrazier - 0.05 * S;
    const brazierBaseY = L.tier1H - 0.008 * S;
    const basinGeo = makeLatheProfile([
      [0, 0],
      [0.085 * S, 0],
      [0.072 * S, 0.04 * S],
      [0.045 * S, 0.12 * S],
      [0.052 * S, 0.22 * S],
      [0.105 * S, 0.28 * S],
      [L.rBrazier, 0.33 * S],
      [0.095 * S, 0.34 * S],
      [0.075 * S, 0.29 * S],
      [0, 0.29 * S]
    ], 16);
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.068 * S, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.5, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 71
    })));
    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.046 * S, 0.035 * S],
      [0.038 * S, 0.095 * S],
      [0.018 * S, 0.155 * S],
      [0, 0.19 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const bx = sgn * brazierX;
      const basin = markNamedPart(makeMesh(`brazier_basin_${tag}`, basinGeo, matTrim));
      basin.position.set(bx, brazierBaseY, brazierZ);
      const embers = makeMesh(`brazier_embers_${tag}`, emberGeo, matEmber, false);
      embers.position.set(bx, brazierBaseY + 0.31 * S, brazierZ);
      const flame = makeMesh(`brazier_flame_${tag}`, flameGeo, matEmber, false);
      flame.position.set(bx, brazierBaseY + 0.33 * S, brazierZ);
      flame.rotation.z = sgn * 0.06;
      animGroup.add(basin, embers, flame);
    }
    basinGeo.dispose(); emberGeo.dispose(); flameGeo.dispose();
  }

  // ---- 9. Sockets & Analytical Colliders ----
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.headY + 0.24 * S, L.headZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addCollider({
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.lionBaseY * 0.5, 0],
    halfExtents: [L.plinthW * 0.5, L.lionBaseY * 0.5, L.plinthD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_lion_sculpture',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.lionBaseY + 0.62 * S, 0.02 * S],
    halfExtents: [0.44 * S, 0.62 * S, 0.58 * S],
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