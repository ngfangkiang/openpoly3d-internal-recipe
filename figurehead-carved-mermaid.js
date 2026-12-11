// Asset: figurehead_carved_mermaid | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi carved wooden mermaid ship figurehead on a sweeping timber prow & maritime harbor plinth.
// Hero asymmetry: outstretched right arm bearing a glowing sea-pearl beacon, left arm cradling a spiral conch, optional chained harbor lantern.

export const meta = {
  id: 'figurehead_carved_mermaid',
  name: 'Figurehead Carved Mermaid',
  pack: 'pirate_cove',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'maritime_monument', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['pirate', 'maritime', 'mermaid', 'figurehead', 'ship', 'carved_wood', 'harbor', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front harbor viewing anchor at the base of the maritime plinth',
    roof_mount: 'Top crest mount above the carved prow stempost for flags or gulls',
    lantern_fx: 'Glowing sea-pearl beacon held in the figurehead outstretched hand'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_teak',
      options: ['weathered_teak', 'gilded_galleon', 'abyssal_jade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    prowSweep: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.25,
      step: 0.05
    },
    hasHarborLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCoralCrown: {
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
      label: 'Weathered Teak Siren',
      values: { colorway: 'weathered_teak', accentColor: '', prowSweep: 1.0, hasHarborLantern: true, hasCoralCrown: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Shipyard Carving',
      values: { colorway: 'weathered_teak', accentColor: '', prowSweep: 0.85, hasHarborLantern: false, hasCoralCrown: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gilded Galleon Prow',
      values: { colorway: 'gilded_galleon', accentColor: '', prowSweep: 1.20, hasHarborLantern: true, hasCoralCrown: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Abyssal Beacon Figurehead',
      values: { colorway: 'abyssal_jade', accentColor: '#00E5FF', prowSweep: 1.05, hasHarborLantern: true, hasCoralCrown: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crowned Clipper Figurehead',
      values: { colorway: 'gilded_galleon', accentColor: '#FF9E2C', prowSweep: 1.15, hasHarborLantern: false, hasCoralCrown: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pirate_harbor_pier_post',
    'brass_ship_wheel_helm',
    'weathered_anchor_monument',
    'barnacle_treasure_keg'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeGroup, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeVinylHead, makeHairCap, evalVinylHeadPoint, buildStylizedEye,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_teak', 'gilded_galleon', 'abyssal_jade'], 'weathered_teak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const prowSweep = clamp(options.prowSweep, 0.85, 1.25, 1.0);
  const hasHarborLantern = options.hasHarborLantern !== undefined ? Boolean(options.hasHarborLantern) : true;
  const hasCoralCrown = options.hasCoralCrown !== undefined ? Boolean(options.hasCoralCrown) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, prowSweep, hasHarborLantern, hasCoralCrown, nightMode, scale: scaleVal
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
    weathered_teak: {
      plinthStone: '#6E7782',
      prowTimber: '#6E4726',
      carvedWood: '#9C6B3F',
      skinPaint: '#E8BC96',
      tailScales: '#2F8A8C',
      hairWood: '#8E432C',
      brass: '#D4A24C',
      iron: '#3A414A',
      shellCream: '#F4E5CE',
      iris: '#1F7A8C',
      glow: '#FF9E2C',
      rope: '#C4A06A',
      coral: '#D96B52'
    },
    gilded_galleon: {
      plinthStone: '#757A82',
      prowTimber: '#5A341C',
      carvedWood: '#8B562E',
      skinPaint: '#F4C6A8',
      tailScales: '#246EB9',
      hairWood: '#C98A32',
      brass: '#E6B84C',
      iron: '#333942',
      shellCream: '#FFF5E1',
      iris: '#2F6FD6',
      glow: '#FFBE42',
      rope: '#CFAF78',
      coral: '#E05A5A'
    },
    abyssal_jade: {
      plinthStone: '#56646E',
      prowTimber: '#3E3834',
      carvedWood: '#5D6B65',
      skinPaint: '#D9D2C5',
      tailScales: '#2E6F5E',
      hairWood: '#2A4E59',
      brass: '#B89B5E',
      iron: '#2E363E',
      shellCream: '#DCE8E2',
      iris: '#00C2D1',
      glow: '#00E5FF',
      rope: '#8D8E7A',
      coral: '#48A999'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_teak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const sw = prowSweep;
  const plinthW = 1.18 * S;
  const plinthH = 0.24 * S;
  const plinthD = 1.48 * S;
  const deckW = 1.04 * S;
  const deckH = 0.08 * S;
  const deckD = 1.32 * S;
  const deckTopY = plinthH + deckH - 0.01 * S;
  const prowThick = 0.34 * S;
  const waistY = 1.24 * S;
  const waistZ = 0.36 * S * sw;
  const chestY = 1.54 * S;
  const chestZ = waistZ + 0.17 * S * sw;
  const shoulderY = 1.66 * S;
  const shoulderZ = waistZ + 0.19 * S * sw;
  const headH = 0.34 * S;
  const headCenterY = 1.94 * S;
  const headCenterZ = waistZ + 0.26 * S * sw;
  const rEye = 0.036 * S;
  const rPearl = 0.068 * S;
  const rArm = 0.044 * S;
  const rRope = 0.024 * S;

  const L = strictLayout({
    S, sw,
    plinthW, plinthH, plinthD,
    deckW, deckH, deckD, deckTopY,
    prowThick,
    waistY, waistZ,
    chestY, chestZ,
    shoulderY, shoulderZ,
    headH, headCenterY, headCenterZ,
    rEye, rPearl, rArm, rRope,
    hasHarborLantern, hasCoralCrown
  });

  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.plinthStone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matProwTimber = makeMat('mat_prow_timber', 'wood_natural', {
    color: pal.prowTimber, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matCarvedWood = makeMat('mat_carved_wood', 'wood_natural', {
    color: pal.carvedWood, roughness: 0.70, metalness: 0.03, weathering: 'subtle'
  });
  const matSkin = makeMat('mat_mermaid_skin', 'organic_skin', {
    color: pal.skinPaint, roughness: 0.46, metalness: 0.04, aoMode: 'warm'
  });
  const matScales = makeMat('mat_mermaid_scales', 'primary_surface', {
    color: pal.tailScales, roughness: 0.42, metalness: 0.08, microTexture: true, microKind: 'scales'
  });
  const matHair = makeMat('mat_mermaid_hair', 'secondary_trim', {
    color: pal.hairWood, roughness: 0.56, metalness: 0.04, microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matShell = makeMat('mat_shell_cream', 'cloth_accent', {
    color: pal.shellCream, roughness: 0.38, metalness: 0.06
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.01, microTexture: true, microKind: 'woven_basket'
  });
  const matCoral = makeMat('mat_sea_coral', 'secondary_trim', {
    color: pal.coral, roughness: 0.62, metalness: 0.03
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#A9E4F7', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_sea_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_teak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.plinthStone);
    if (matByName.mat_prow_timber) matByName.mat_prow_timber.color.set(p.prowTimber);
    if (matByName.mat_carved_wood) matByName.mat_carved_wood.color.set(p.carvedWood);
    if (matByName.mat_mermaid_skin) matByName.mat_mermaid_skin.color.set(p.skinPaint);
    if (matByName.mat_mermaid_scales) matByName.mat_mermaid_scales.color.set(p.tailScales);
    if (matByName.mat_mermaid_hair) matByName.mat_mermaid_hair.color.set(p.hairWood);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
    if (matByName.mat_shell_cream) matByName.mat_shell_cream.color.set(p.shellCream);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_sea_coral) matByName.mat_sea_coral.color.set(p.coral);
    if (matByName.mat_sea_glow) {
      matByName.mat_sea_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sea_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_sea_glow, gHex, 1.50);
    }
  });

  // --- 1. Maritime Harbor Plinth & Stepped Timber Deck ---
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.045 * S, 2, 2.4, 0.94);
  const plinthMesh = markNamedPart(makeMesh('figurehead_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckGeo = makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.024 * S, 2, 2.45, 0.96);
  const deckMesh = markNamedPart(makeMesh('figurehead_timber_deck', deckGeo, matProwTimber));
  deckMesh.position.set(0, L.plinthH + L.deckH * 0.5 - 0.01 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.plinthH * 0.78, 0.08 * S, 0.014 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cap = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matIron);
      cap.position.set(sx * (L.plinthW * 0.46), L.plinthH * 0.42, sz * (L.plinthD * 0.46));
      animGroup.add(cap);

      const riv = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.deckW * 0.44), L.deckTopY + 0.004 * S, sz * (L.deckD * 0.44));
      animGroup.add(riv);
    }
  }
  cornerGeo.dispose();

  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.13 * S, 0.04 * S, 0.010 * S, 1, 2.8));
  const plaqueFrame = markNamedPart(makeMesh('plinth_nameplate', plaqueFrameGeo, matBrass));
  plaqueFrame.position.set(0, L.plinthH * 0.50, L.plinthD * 0.5 + 0.008 * S);
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  const matNameDecal = makeCanvasDecal('mat_siren_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F7E1A8';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIREN PROW', w * 0.5, h * 0.52, w * 0.80);
  }, { width: 512, height: 144, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('plinth_nameplate_text', plaqueFrame, matNameDecal, [0.40 * S, 0.105 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // --- 2. Sweeping Ship Prow Stempost, Keel Trim & Trailboards ---
  const stemPts = [
    [-0.46 * S, L.deckTopY - 0.06 * S],
    [-0.36 * S, 0.72 * S],
    [-0.22 * S, 1.24 * S],
    [-0.08 * S, 1.56 * S],
    [0.24 * S * sw, 1.62 * S],
    [0.34 * S * sw, 1.30 * S],
    [0.24 * S * sw, 0.84 * S],
    [0.06 * S * sw, L.deckTopY - 0.06 * S]
  ];
  const stemGeo = makeBeveledExtrude(stemPts, L.prowThick, 0.024 * S, {
    axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2
  });
  const stemMesh = markNamedPart(makeMesh('prow_stempost', stemGeo, matProwTimber));
  stemMesh.position.set(0, 0, 0);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const keelTrimPts = [
    [0, L.deckTopY - 0.02 * S, 0.08 * S * sw],
    [0, 0.64 * S, 0.20 * S * sw],
    [0, 1.04 * S, 0.32 * S * sw],
    [0, 1.38 * S, 0.37 * S * sw],
    [0, 1.60 * S, 0.28 * S * sw]
  ];
  const keelTrimGeo = makeTaperedTube(keelTrimPts, [0.052 * S, 0.048 * S, 0.042 * S, 0.038 * S, 0.032 * S], 18, 8, {
    profile: 'd_trim', normalHint: [0, 0, 1]
  });
  const keelTrim = markNamedPart(makeMesh('prow_keel_trim', keelTrimGeo, matBrass));
  animGroup.add(keelTrim);
  keelTrimGeo.dispose();

  const aftBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.prowThick * 0.78, 0.78 * S, 0.24 * S, 0.022 * S, 2, 2.5, 0.86));
  const aftBrace = markNamedPart(makeMesh('prow_aft_knee', aftBraceGeo, matCarvedWood));
  aftBrace.position.set(0, L.deckTopY + 0.36 * S, -0.38 * S);
  aftBrace.rotation.x = 0.22;
  animGroup.add(aftBrace);
  aftBraceGeo.dispose();

  const ironBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.prowThick + 0.045 * S, 0.07 * S, 0.56 * S, 0.012 * S, 1, 2.8));
  for (const [bi, by, bz] of [[1, 0.54 * S, -0.14 * S], [2, 1.06 * S, -0.02 * S]]) {
    const band = makeMesh(`prow_iron_strap_${bi}`, ironBandGeo, matIron);
    band.position.set(0, by, bz);
    band.rotation.x = -0.18;
    animGroup.add(band);
  }
  ironBandGeo.dispose();

  const matCompassDecal = makeCanvasDecal('mat_prow_compass_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: pal.prowTimber, primaryColor: pal.brass, accentColor: glowHex
    });
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.24 });

  const trailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.44 * S, 0.52 * S, 0.016 * S, 2, 2.6));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const board = markNamedPart(makeMesh(`prow_trailboard_${tag}`, trailGeo, matCarvedWood));
    board.position.set(sgn * (L.prowThick * 0.5 + 0.012 * S), 0.96 * S, -0.04 * S);
    animGroup.add(board);

    mountSurfaceDecal(`prow_compass_${tag}`, board, matCompassDecal, [0.34 * S, 0.34 * S], {
      face: sgn > 0 ? '+x' : '-x',
      shape: 'circle',
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });

    const scrollPts = [
      [sgn * (L.prowThick * 0.5 + 0.036 * S), 1.38 * S, -0.18 * S],
      [sgn * (L.prowThick * 0.5 + 0.042 * S), 1.48 * S, 0.04 * S],
      [sgn * (L.prowThick * 0.5 + 0.038 * S), 1.42 * S, 0.22 * S * sw],
      [sgn * (L.prowThick * 0.5 + 0.034 * S), 1.28 * S, 0.16 * S * sw]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.026 * S, 0.022 * S, 0.018 * S, 0.014 * S], 14, 8);
    animGroup.add(makeMesh(`prow_scroll_${tag}`, scrollGeo, matBrass));
    scrollGeo.dispose();
  }
  trailGeo.dispose();

  // --- 3. Carved Mermaid Sweeping Tail & Bilobed Fluke ---
  const tailPath = [
    [0, 0.48 * S, 0.06 * S * sw],
    [0, 0.66 * S, 0.26 * S * sw],
    [0, 0.94 * S, 0.36 * S * sw],
    [0, L.waistY + 0.04 * S, L.waistZ]
  ];
  const tailStations = [
    { t: 0.0, profile: 'circle', scaleX: 0.065 * S, scaleY: 0.055 * S },
    { t: 0.28, profile: 'circle', scaleX: 0.105 * S, scaleY: 0.092 * S },
    { t: 0.66, profile: 'circle', scaleX: 0.155 * S, scaleY: 0.132 * S },
    { t: 1.0, profile: 'circle', scaleX: 0.116 * S, scaleY: 0.098 * S }
  ];
  const tailGeo = makeLoftSurface(tailPath, tailStations, {
    tubularSeg: 20, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const tailMesh = markNamedPart(makeMesh('mermaid_tail', tailGeo, matScales));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const flukePts = [
    [0, 0],
    [0.14 * S, 0.05 * S],
    [0.24 * S, -0.04 * S],
    [0.18 * S, -0.18 * S],
    [0.05 * S, -0.10 * S],
    [0, -0.05 * S]
  ];
  const flukeGeo = makeBeveledExtrude(flukePts, 0.042 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
  });
  for (const sgn of [-1, 1]) {
    const fluke = markNamedPart(makeMesh(`mermaid_fluke_${sgn > 0 ? 'l' : 'r'}`, flukeGeo, matScales));
    fluke.position.set(sgn * 0.02 * S, 0.48 * S, 0.06 * S * sw);
    fluke.scale.x = sgn;
    fluke.rotation.set(0.45, sgn * 0.35, -sgn * 0.18);
    animGroup.add(fluke);
  }
  flukeGeo.dispose();

  const dorsalFinPts = [
    [0, 0.56 * S, 0.14 * S * sw],
    [0, 0.78 * S, 0.24 * S * sw],
    [0, 1.02 * S, 0.28 * S * sw]
  ];
  const dorsalFinGeo = makeTaperedTube(dorsalFinPts, [0.022 * S, 0.030 * S, 0.018 * S], 12, 8, {
    profile: 'ribbon', aspect: 1.5, normalHint: [0, 0, -1]
  });
  animGroup.add(makeMesh('mermaid_dorsal_fin', dorsalFinGeo, matBrass));
  dorsalFinGeo.dispose();

  const beltLoop = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    beltLoop.push([
      Math.cos(a) * 0.128 * S,
      L.waistY + 0.01 * S + Math.sin(a) * 0.014 * S,
      L.waistZ + Math.sin(a) * 0.108 * S
    ]);
  }
  const beltGeo = makeTaperedTube(beltLoop, 0.024 * S, 18, 8, { closed: true });
  animGroup.add(markNamedPart(makeMesh('mermaid_waist_belt', beltGeo, matBrass)));
  beltGeo.dispose();

  const peplumGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.45, seed: 4 });
  for (let p = 0; p < 5; p++) {
    const ang = -Math.PI * 0.65 + (p / 4) * Math.PI * 1.3;
    const petal = makeMesh(`mermaid_hip_frill_${p + 1}`, peplumGeo, matScales);
    petal.position.set(
      Math.sin(ang) * 0.132 * S,
      L.waistY - 0.03 * S,
      L.waistZ + Math.cos(ang) * 0.106 * S
    );
    petal.rotation.set(0.32, ang, 0);
    animGroup.add(petal);
  }
  peplumGeo.dispose();

  // --- 4. Carved Mermaid Torso, Seashell Bodice & Neck ---
  const torsoPath = [
    [0, L.waistY - 0.02 * S, L.waistZ],
    [0, L.waistY + 0.16 * S, L.waistZ + 0.09 * S * sw],
    [0, L.chestY, L.chestZ],
    [0, L.shoulderY + 0.04 * S, L.shoulderZ + 0.02 * S * sw]
  ];
  const torsoStations = [
    { t: 0.0, profile: 'circle', scaleX: 0.112 * S, scaleY: 0.092 * S },
    { t: 0.40, profile: 'circle', scaleX: 0.126 * S, scaleY: 0.102 * S },
    { t: 0.76, profile: 'circle', scaleX: 0.156 * S, scaleY: 0.118 * S },
    { t: 1.0, profile: 'circle', scaleX: 0.102 * S, scaleY: 0.082 * S }
  ];
  const torsoGeo = makeLoftSurface(torsoPath, torsoStations, {
    tubularSeg: 16, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const torsoMesh = markNamedPart(makeMesh('mermaid_torso', torsoGeo, matSkin));
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  const shellCupGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0.008 * S], [0.072 * S, 0.028 * S], [0.056 * S, 0.052 * S], [0, 0.062 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const cup = makeMesh(`mermaid_shell_cup_${sgn > 0 ? 'l' : 'r'}`, shellCupGeo, matShell);
    cup.position.set(sgn * 0.074 * S, L.chestY - 0.015 * S, L.chestZ + 0.078 * S);
    cup.rotation.set(Math.PI * 0.5 + 0.25, 0, -sgn * 0.22);
    animGroup.add(cup);
  }
  shellCupGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const chestClasp = makeMesh('mermaid_chest_clasp', claspGeo, matBrass);
  chestClasp.position.set(0, L.chestY - 0.012 * S, L.chestZ + 0.128 * S);
  animGroup.add(chestClasp);
  claspGeo.dispose();

  const neckGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.056 * S, 0.08 * S], [0.058 * S, 0.15 * S], [0, 0.15 * S]
  ], 12);
  const neckMesh = makeMesh('mermaid_neck', neckGeo, matSkin);
  neckMesh.position.set(0, L.shoulderY, L.shoulderZ + 0.01 * S);
  neckMesh.rotation.x = 0.22;
  animGroup.add(neckMesh);
  neckGeo.dispose();

  // --- 5. Carved Vinyl-Chibi Head, Eyes, Flowing Hair & Optional Coral Crown ---
  const headGroup = markNamedPart(makeGroup('mermaid_head_group'));
  headGroup.position.set(0, L.headCenterY, L.headCenterZ);
  headGroup.rotation.x = -0.14;
  animGroup.add(headGroup);

  const headGeo = makeVinylHead(L.headH, 24);
  const headMesh = markNamedPart(makeMesh('mermaid_head', headGeo, matSkin));
  headGroup.add(headMesh);
  headGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const eyePos = evalVinylHeadPoint(L.headH, sgn * 28, 4, -0.004 * S);
    const eyeRes = buildStylizedEye(`mermaid_eye_${tag}`, {
      radius: L.rEye,
      irisColor: pal.iris,
      scleraColor: '#FFF7EC',
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      showLash: true,
      skinMat: matSkin
    });
    eyeRes.group.position.set(eyePos[0], eyePos[1], eyePos[2]);
    eyeRes.group.rotation.y = sgn * 0.28;
    headGroup.add(eyeRes.group);

    const earPos = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.004 * S);
    const ear = makeMesh(`mermaid_ear_${tag}`, makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.55, scaleY: 1.2, scaleZ: 0.85 }), matSkin);
    ear.position.set(earPos[0], earPos[1], earPos[2]);
    headGroup.add(ear);
  }

  const nosePos = evalVinylHeadPoint(L.headH, 0, -6, 0.005 * S);
  const noseMesh = makeMesh('mermaid_nose', makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.9, scaleY: 1.15, scaleZ: 1.1 }), matSkin);
  noseMesh.position.set(nosePos[0], nosePos[1], nosePos[2]);
  headGroup.add(noseMesh);

  const lipPos = evalVinylHeadPoint(L.headH, 0, -24, 0.002 * S);
  const lipPts = [
    [-0.030 * S, lipPos[1] + 0.005 * S, lipPos[2] - 0.006 * S],
    [0, lipPos[1], lipPos[2] + 0.004 * S],
    [0.030 * S, lipPos[1] + 0.005 * S, lipPos[2] - 0.006 * S]
  ];
  const lipGeo = makeTaperedTube(lipPts, [0.007 * S, 0.010 * S, 0.007 * S], 10, 6);
  headGroup.add(makeMesh('mermaid_lips', lipGeo, matCoral));
  lipGeo.dispose();

  const hairCapGeo = makeHairCap(L.headH, {
    crownExpand: 1.07, sideExpand: 1.09, backExpand: 1.15, frontCutRatio: 0.28, backCutRatio: -0.34, partXRatio: 0.24
  });
  headGroup.add(markNamedPart(makeMesh('mermaid_hair_cap', hairCapGeo, matHair)));
  hairCapGeo.dispose();

  // Flowing wind-swept carved hair locks streaming aft (-Z)
  const hairLocks = [
    { name: 'hair_wave_center', pts: [[0, 0.14 * S, -0.06 * S], [0.02 * S, 0.06 * S, -0.24 * S], [-0.02 * S, -0.14 * S, -0.40 * S], [0, -0.34 * S, -0.46 * S]], rads: [0.072 * S, 0.068 * S, 0.052 * S, 0.020 * S] },
    { name: 'hair_wave_l1', pts: [[0.11 * S, 0.10 * S, -0.02 * S], [0.18 * S, -0.02 * S, -0.18 * S], [0.16 * S, -0.22 * S, -0.34 * S], [0.10 * S, -0.38 * S, -0.42 * S]], rads: [0.058 * S, 0.054 * S, 0.042 * S, 0.016 * S] },
    { name: 'hair_wave_r1', pts: [[-0.11 * S, 0.10 * S, -0.02 * S], [-0.18 * S, -0.02 * S, -0.18 * S], [-0.16 * S, -0.22 * S, -0.34 * S], [-0.10 * S, -0.38 * S, -0.42 * S]], rads: [0.058 * S, 0.054 * S, 0.042 * S, 0.016 * S] },
    { name: 'hair_wave_l2', pts: [[0.14 * S, 0.02 * S, 0.04 * S], [0.22 * S, -0.12 * S, -0.10 * S], [0.18 * S, -0.30 * S, -0.22 * S]], rads: [0.044 * S, 0.038 * S, 0.016 * S] },
    { name: 'hair_wave_r2', pts: [[-0.14 * S, 0.02 * S, 0.04 * S], [-0.22 * S, -0.12 * S, -0.10 * S], [-0.18 * S, -0.30 * S, -0.22 * S]], rads: [0.044 * S, 0.038 * S, 0.016 * S] },
    { name: 'hair_bang_sweep', pts: [[0.06 * S, 0.14 * S, 0.11 * S], [-0.04 * S, 0.12 * S, 0.15 * S], [-0.14 * S, 0.06 * S, 0.11 * S]], rads: [0.032 * S, 0.030 * S, 0.016 * S] }
  ];
  for (const lk of hairLocks) {
    const lkGeo = makeTaperedTube(lk.pts, lk.rads, 14, 8, { profile: 'ribbon', aspect: 1.25, normalHint: [0, 1, 0] });
    headGroup.add(makeMesh(lk.name, lkGeo, matHair));
    lkGeo.dispose();
  }

  if (L.hasCoralCrown) {
    const crownBandPts = [];
    for (let i = 0; i <= 8; i++) {
      const az = -72 + (i / 8) * 144;
      crownBandPts.push(evalVinylHeadPoint(L.headH, az, 46, 0.016 * S));
    }
    const crownBandGeo = makeTaperedTube(crownBandPts, 0.016 * S, 16, 8);
    headGroup.add(markNamedPart(makeMesh('mermaid_coral_crown', crownBandGeo, matBrass)));
    crownBandGeo.dispose();

    for (const [ci, az, hLen] of [[1, 0, 0.11 * S], [2, 26, 0.085 * S], [3, -26, 0.085 * S], [4, 52, 0.065 * S], [5, -52, 0.065 * S]]) {
      const baseP = evalVinylHeadPoint(L.headH, az, 48, 0.014 * S);
      const midP = [baseP[0] * 1.12, baseP[1] + hLen * 0.55, baseP[2] + 0.012 * S];
      const tipP = [baseP[0] * 1.20, baseP[1] + hLen, baseP[2] - 0.008 * S];
      const prongGeo = makeTaperedTube([baseP, midP, tipP], [0.014 * S, 0.011 * S, 0.004 * S], 8, 6);
      headGroup.add(makeMesh(`crown_prong_${ci}`, prongGeo, matBrass));
      prongGeo.dispose();
    }

    const crownGemPos = evalVinylHeadPoint(L.headH, 0, 50, 0.028 * S);
    const crownGem = makeMesh('crown_center_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matGlow, false);
    crownGem.position.set(crownGemPos[0], crownGemPos[1], crownGemPos[2]);
    headGroup.add(crownGem);

    const pearlBeadGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (let b = 0; b < 7; b++) {
      const ang = -1.05 + (b / 6) * 2.10;
      const bead = makeMesh(`necklace_pearl_${b + 1}`, pearlBeadGeo, matShell);
      bead.position.set(
        Math.sin(ang) * 0.095 * S,
        L.shoulderY + 0.01 * S - Math.cos(ang) * 0.024 * S,
        L.shoulderZ + 0.01 * S + Math.cos(ang) * 0.088 * S
      );
      animGroup.add(bead);
    }
    pearlBeadGeo.dispose();
  }

  // --- 6. Carved Asymmetric Arms, Sea-Pearl Beacon & Spiral Conch ---
  const rightHandPos = [-0.14 * S, 1.74 * S, L.waistZ + 0.54 * S * sw];
  const rightArmPts = [
    [-0.14 * S, L.shoulderY - 0.02 * S, L.shoulderZ],
    [-0.22 * S, 1.60 * S, L.shoulderZ + 0.14 * S * sw],
    [-0.18 * S, 1.68 * S, L.shoulderZ + 0.28 * S * sw],
    rightHandPos
  ];
  const rightArmGeo = makeTaperedTube(rightArmPts, [L.rArm * 1.12, L.rArm * 0.96, L.rArm * 0.84, L.rArm * 0.72], 16, 10);
  animGroup.add(markNamedPart(makeMesh('mermaid_arm_r', rightArmGeo, matSkin)));
  rightArmGeo.dispose();

  const rCuff = makeMesh('mermaid_cuff_r', new THREE.TorusGeometry(L.rArm * 0.86, 0.012 * S, 8, 12), matBrass);
  rCuff.position.set(-0.17 * S, 1.69 * S, L.shoulderZ + 0.30 * S * sw);
  rCuff.rotation.x = Math.PI * 0.12;
  animGroup.add(rCuff);

  const cradleGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0.008 * S], [0.072 * S, 0.036 * S], [0.062 * S, 0.044 * S], [0, 0.022 * S]
  ], 10);
  const beaconCradle = makeMesh('sea_beacon_cradle', cradleGeo, matBrass);
  beaconCradle.position.set(rightHandPos[0], rightHandPos[1] - 0.01 * S, rightHandPos[2] + 0.03 * S);
  animGroup.add(beaconCradle);
  cradleGeo.dispose();

  const beaconOrbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rPearl, 1)));
  const beaconOrb = markNamedPart(makeMesh('sea_pearl_beacon', beaconOrbGeo, matGlow, false));
  beaconOrb.position.set(rightHandPos[0], rightHandPos[1] + L.rPearl + 0.01 * S, rightHandPos[2] + 0.03 * S);
  animGroup.add(beaconOrb);
  beaconOrbGeo.dispose();

  const beaconHalo = makeMesh('sea_beacon_ring', new THREE.TorusGeometry(L.rPearl * 1.24, 0.011 * S, 8, 16), matBrass);
  beaconHalo.position.copy(beaconOrb.position);
  beaconHalo.rotation.set(0.45, 0.35, 0);
  animGroup.add(beaconHalo);

  const leftHandPos = [0.14 * S, 1.38 * S, L.waistZ + 0.25 * S * sw];
  const leftArmPts = [
    [0.14 * S, L.shoulderY - 0.02 * S, L.shoulderZ],
    [0.24 * S, 1.52 * S, L.shoulderZ + 0.06 * S * sw],
    [0.22 * S, 1.40 * S, L.waistZ + 0.16 * S * sw],
    leftHandPos
  ];
  const leftArmGeo = makeTaperedTube(leftArmPts, [L.rArm * 1.12, L.rArm * 0.96, L.rArm * 0.84, L.rArm * 0.72], 16, 10);
  animGroup.add(markNamedPart(makeMesh('mermaid_arm_l', leftArmGeo, matSkin)));
  leftArmGeo.dispose();

  const lCuff = makeMesh('mermaid_cuff_l', new THREE.TorusGeometry(L.rArm * 0.86, 0.012 * S, 8, 12), matBrass);
  lCuff.position.set(0.19 * S, 1.39 * S, L.waistZ + 0.20 * S * sw);
  lCuff.rotation.y = Math.PI * 0.35;
  animGroup.add(lCuff);

  if (L.hasCoralCrown) {
    const conchGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0.015 * S], [0.066 * S, 0.055 * S], [0.052 * S, 0.105 * S], [0.028 * S, 0.150 * S], [0, 0.185 * S]
    ], 12);
    const conchMesh = markNamedPart(makeMesh('mermaid_conch_shell', conchGeo, matCoral));
    conchMesh.position.set(leftHandPos[0] + 0.01 * S, leftHandPos[1] - 0.02 * S, leftHandPos[2] + 0.02 * S);
    conchMesh.rotation.set(0.65, 0.45, -0.55);
    animGroup.add(conchMesh);
    conchGeo.dispose();
  }

  // --- 7. Optional Chained Harbor Bow Lantern, Coiled Anchor Rope & Sea Barnacles ---
  if (L.hasHarborLantern) {
    const brkStart = [0, 0.86 * S, 0.24 * S * sw];
    const brkMid = [0, 0.94 * S, 0.42 * S * sw];
    const brkTip = [0, 0.90 * S, 0.56 * S * sw];
    const bracketGeo = makeTaperedTube([brkStart, brkMid, brkTip], [0.024 * S, 0.020 * S, 0.016 * S], 12, 8);
    animGroup.add(markNamedPart(makeMesh('bow_lantern_bracket', bracketGeo, matIron)));
    bracketGeo.dispose();

    makeStrutBetween('bow_lantern_brace', [0, 0.72 * S, 0.20 * S * sw], [0, 0.92 * S, 0.44 * S * sw], 0.014 * S, matIron, {
      parent: animGroup, embed: 0.02 * S
    });

    const lantY = 0.66 * S;
    const lantZ = 0.56 * S * sw;
    for (const dx of [-0.024 * S, 0.024 * S]) {
      makeStrutBetween(`bow_lantern_chain_${dx > 0 ? 'l' : 'r'}`, [dx, 0.90 * S, lantZ], [dx, lantY + 0.12 * S, lantZ], 0.008 * S, matIron, {
        parent: animGroup, embed: 0.015 * S
      });
    }

    const lantCapGeo = makeLatheProfile([
      [0, 0], [0.098 * S, 0], [0.088 * S, 0.032 * S], [0.046 * S, 0.072 * S], [0, 0.092 * S]
    ], 8);
    const lantCap = markNamedPart(makeMesh('bow_lantern_cap', lantCapGeo, matBrass));
    lantCap.position.set(0, lantY + 0.06 * S, lantZ);
    animGroup.add(lantCap);
    lantCapGeo.dispose();

    const lantBaseGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0.024 * S], [0.084 * S, 0.056 * S], [0.088 * S, 0.078 * S], [0, 0.078 * S]
    ], 8);
    const lantBase = makeMesh('bow_lantern_base', lantBaseGeo, matBrass);
    lantBase.position.set(0, lantY - 0.14 * S, lantZ);
    animGroup.add(lantBase);
    lantBaseGeo.dispose();

    const lantCore = makeMesh('bow_lantern_core', makeLatheProfile([
      [0, 0], [0.044 * S, 0.012 * S], [0.048 * S, 0.065 * S], [0.032 * S, 0.105 * S], [0, 0.115 * S]
    ], 10), matGlow, false);
    lantCore.position.set(0, lantY - 0.06 * S, lantZ);
    animGroup.add(lantCore);

    const lantGlass = makeMesh('bow_lantern_glass', makeLatheProfile([
      [0, 0], [0.072 * S, 0.006 * S], [0.078 * S, 0.065 * S], [0.072 * S, 0.122 * S], [0, 0.126 * S]
    ], 8), matGlass, false);
    lantGlass.position.set(0, lantY - 0.064 * S, lantZ);
    animGroup.add(lantGlass);

    for (let r = 0; r < 4; r++) {
      const ang = Math.PI * 0.25 + r * Math.PI * 0.5;
      const rx = Math.cos(ang) * 0.078 * S;
      const rz = lantZ + Math.sin(ang) * 0.078 * S;
      makeStrutBetween(`bow_lantern_rib_${r + 1}`, [rx, lantY - 0.068 * S, rz], [rx, lantY + 0.066 * S, rz], 0.009 * S, matIron, {
        parent: animGroup, embed: 0.012 * S
      });
    }

    // Coiled hemp anchor rope on plinth front-right deck (clamped inside plinth footprint)
    const ropePts = [];
    for (let t = 0; t <= 28; t++) {
      const u = t / 28;
      const turns = u * Math.PI * 4.5;
      const rad = (0.065 + u * 0.095) * S;
      ropePts.push([
        -0.31 * S + Math.cos(turns) * rad,
        L.deckTopY + L.rRope * 0.72 + (1 - u) * 0.034 * S,
        0.40 * S + Math.sin(turns) * rad
      ]);
    }
    const ropeGeo = makeTaperedTube(ropePts, L.rRope, 28, 8);
    animGroup.add(markNamedPart(makeMesh('plinth_rope_coil', ropeGeo, matRope)));
    ropeGeo.dispose();

    // Clustered sea barnacles & coral tufts tucked against the prow base
    const barnacleGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.1, seed: 11 });
    for (const [bi, bx, by, bz, sc] of [
      [1, 0.24 * S, L.deckTopY + 0.025 * S, 0.22 * S, 1.15],
      [2, 0.30 * S, L.deckTopY + 0.018 * S, 0.30 * S, 0.85],
      [3, -0.22 * S, L.deckTopY + 0.024 * S, -0.24 * S, 1.05]
    ]) {
      const bMesh = makeMesh(`prow_barnacle_${bi}`, barnacleGeo, bi === 2 ? matCoral : matShell);
      bMesh.position.set(bx, by, bz);
      bMesh.scale.setScalar(sc);
      bMesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
      animGroup.add(bMesh);
    }
    barnacleGeo.dispose();
  }
  rivetGeo.dispose();

  // --- 8. Standard Sockets & Colliders ---
  addSocket('front_entry', animGroup, [0, L.deckTopY, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, 1.62 * S, 0.18 * S * sw], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('lantern_fx', animGroup, [rightHandPos[0], rightHandPos[1] + L.rPearl + 0.01 * S, rightHandPos[2] + 0.03 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, deckMesh, stemMesh], {
    name: 'col_figurehead_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([tailMesh, torsoMesh, headGroup], {
    name: 'col_mermaid_sculpture',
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