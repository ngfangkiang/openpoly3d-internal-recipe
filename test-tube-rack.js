// Asset: test_tube_rack | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'test_tube_rack',
  name: 'Laboratory Test Tube Rack',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'science_lab_prop', 'customizable_colorway'],
  sceneTags: ['science', 'lab', 'chemistry', 'test_tube', 'rack', 'education', 'clinical', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating overhead anchor for specimen label, pH status, or educational tooltip'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_lab',
      options: ['clinical_lab', 'artisan_wood', 'cyber_biotech']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tubeCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    hasStoppers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTelemetryPlaque: {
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
      label: 'Clinical 5-Tube Array',
      values: { colorway: 'clinical_lab', accentColor: '', tubeCount: 5, hasStoppers: true, hasTelemetryPlaque: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Artisan 3-Tube',
      values: { colorway: 'artisan_wood', accentColor: '', tubeCount: 3, hasStoppers: false, hasTelemetryPlaque: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Biotech 6-Tube',
      values: { colorway: 'cyber_biotech', accentColor: '', tubeCount: 6, hasStoppers: true, hasTelemetryPlaque: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Bioluminescent Night Lab',
      values: { colorway: 'cyber_biotech', accentColor: '#00E5FF', tubeCount: 5, hasStoppers: false, hasTelemetryPlaque: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Alchemical Oak 4-Tube',
      values: { colorway: 'artisan_wood', accentColor: '#FF9E2C', tubeCount: 4, hasStoppers: true, hasTelemetryPlaque: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'lab_microscope_showcase',
    'erlenmeyer_flask_set',
    'bunsen_burner_stand',
    'dna_double_helix_model'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_lab', 'artisan_wood', 'cyber_biotech'], 'clinical_lab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tubeCount = clampInt(options.tubeCount, 3, 6, 5);
  const hasStoppers = options.hasStoppers !== undefined ? Boolean(options.hasStoppers) : true;
  const hasTelemetryPlaque = options.hasTelemetryPlaque !== undefined ? Boolean(options.hasTelemetryPlaque) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tubeCount, hasStoppers, hasTelemetryPlaque, nightMode, scale: S
  });

  const PALETTES = {
    clinical_lab: {
      frame: '#ECEFF4',
      metal: '#B8C4D0',
      rubber: '#2B303A',
      stopper: '#4A5260',
      heroGlow: '#00E5FF',
      liqA: '#2F6FD6',
      liqB: '#3FB950',
      liqC: '#FF9E2C',
      frameRough: 0.42
    },
    artisan_wood: {
      frame: '#8C5E35',
      metal: '#D4A24C',
      rubber: '#3A322C',
      stopper: '#B5895A',
      heroGlow: '#FF9E2C',
      liqA: '#3B8C5A',
      liqB: '#C93B4B',
      liqC: '#2F6FD6',
      frameRough: 0.72
    },
    cyber_biotech: {
      frame: '#323A46',
      metal: '#C4D0DC',
      rubber: '#1F242D',
      stopper: '#3E4652',
      heroGlow: '#00E5FF',
      liqA: '#FF3B6B',
      liqB: '#3FB950',
      liqC: '#9B5DE5',
      frameRough: 0.36
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_lab;
  const heroHex = resolveHex(accentColor, pal.heroGlow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const tubePitch = 0.165 * S;
  const rackW = tubeCount * tubePitch + 0.24 * S;
  const rackD = 0.34 * S;
  const footH = 0.032 * S;
  const baseH = 0.088 * S;
  const deckH = 0.036 * S;
  const midDeckY = footH + baseH + 0.21 * S;
  const topDeckY = footH + baseH + 0.48 * S;
  const postW = 0.068 * S;
  const postH = topDeckY - (footH + baseH) + 0.075 * S;
  const postX = rackW * 0.5 - postW * 0.5 - 0.022 * S;
  const rTubeOuter = 0.048 * S;
  const rTubeInner = 0.040 * S;
  const tubeBotY = footH + baseH + 0.016 * S;
  const tubeH = 0.76 * S;
  const tubeTopY = tubeBotY + tubeH;
  const rStopperBot = 0.034 * S;
  const rStopperTop = 0.046 * S;
  const stopperH = 0.095 * S;
  const rCradle = 0.058 * S;
  const rBubble = 0.022 * S;

  const L = strictLayout({
    S, tubeCount, tubePitch, rackW, rackD, footH, baseH, deckH,
    midDeckY, topDeckY, postW, postH, postX,
    rTubeOuter, rTubeInner, tubeBotY, tubeH, tubeTopY,
    rStopperBot, rStopperTop, stopperH, rCradle, rBubble
  });

  const matFrame = makeMat('mat_rack_frame', colorway === 'artisan_wood' ? 'wood_natural' : 'primary_surface', {
    color: pal.frame, roughness: pal.frameRough, metalness: 0.06,
    hdrClearcoat: colorway === 'artisan_wood' ? 0.15 : 0.45
  });
  const matMetal = makeMat('mat_rack_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matStopper = makeMat('mat_rack_stopper', 'wood_natural', {
    color: pal.stopper, roughness: 0.80, metalness: 0.02, microKind: 'cork'
  });
  const matGlass = makeMat('mat_tube_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matReagentHero = makeMat('mat_reagent_hero', 'emissive_core', {
    color: heroHex, roughness: 0.12, metalness: 0.08,
    emissive: heroHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: heroHex, dayEmissiveIntensity: 0.24,
    nightEmissive: heroHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matReagentA = makeMat('mat_reagent_a', 'cloth_accent', {
    color: pal.liqA, roughness: 0.14, metalness: 0.06, hdrClearcoat: 0.70
  });
  const matReagentB = makeMat('mat_reagent_b', 'cloth_accent', {
    color: pal.liqB, roughness: 0.14, metalness: 0.06, hdrClearcoat: 0.70
  });
  const matReagentC = makeMat('mat_reagent_c', 'cloth_accent', {
    color: pal.liqC, roughness: 0.14, metalness: 0.06, hdrClearcoat: 0.70
  });
  const matLed = makeMat('mat_rack_led', 'emissive_core', {
    color: heroHex, roughness: 0.14, metalness: 0.10,
    emissive: heroHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: heroHex, dayEmissiveIntensity: 0.28,
    nightEmissive: heroHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_lab;
    const hHex = rHex(applied.accentColor, p.heroGlow);
    if (matByName.mat_rack_frame) {
      matByName.mat_rack_frame.color.set(p.frame);
      setBasePbr(matByName.mat_rack_frame, { roughness: p.frameRough });
    }
    if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_stopper) matByName.mat_rack_stopper.color.set(p.stopper);
    if (matByName.mat_reagent_a) matByName.mat_reagent_a.color.set(p.liqA);
    if (matByName.mat_reagent_b) matByName.mat_reagent_b.color.set(p.liqB);
    if (matByName.mat_reagent_c) matByName.mat_reagent_c.color.set(p.liqC);
    if (matByName.mat_reagent_hero) {
      matByName.mat_reagent_hero.color.set(hHex);
      setDayEmissive(matByName.mat_reagent_hero, hHex, 0.24);
      setNightEmissive(matByName.mat_reagent_hero, hHex, 1.45);
    }
    if (matByName.mat_rack_led) {
      matByName.mat_rack_led.color.set(hHex);
      setDayEmissive(matByName.mat_rack_led, hHex, 0.28);
      setNightEmissive(matByName.mat_rack_led, hHex, 1.50);
    }
  });

  const smooth = roleProfile.smoothness || 2.55;

  // 1. Base Plinth, Anti-Slip Feet & Recessed Drip Tray
  const baseDeckGeo = makeRoundedBox(L.rackW, L.baseH, L.rackD, 0.022 * S, 3, smooth);
  const baseDeck = markNamedPart(makeMesh('rack_base_deck', baseDeckGeo, matFrame));
  baseDeck.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseDeck);
  baseDeckGeo.dispose();

  const dripTrayGeo = makeRecessedPanel(
    L.rackW - L.postW * 2 - 0.08 * S, 0.024 * S, L.rackD - 0.11 * S,
    0.020 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }
  );
  const dripTray = markNamedPart(makeMesh('rack_drip_tray', dripTrayGeo, matRubber));
  dripTray.position.set(0, L.footH + L.baseH + 0.006 * S, 0);
  animGroup.add(dripTray);
  dripTrayGeo.dispose();

  const footGeo = makeRoundedBox(0.088 * S, L.footH + 0.010 * S, 0.088 * S, 0.014 * S, 2, smooth);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.rackW * 0.5 - 0.068 * S), L.footH * 0.5 + 0.004 * S, sz * (L.rackD * 0.5 - 0.058 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Sculpted Side Uprights, Carry Handles & Hardware Cap Nuts
  const postGeo = makeRoundedBox(L.postW, L.postH, L.rackD * 0.78, 0.018 * S, 3, smooth, 0.88);
  const nutGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.020 * S, 0.022 * S, 0.022 * S, 6)));
  const ledStripGeo = makeRoundedBox(0.014 * S, L.postH * 0.42, 0.018 * S, 0.004 * S, 1, 2.5);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`rack_side_post_${tag}`, postGeo, matFrame));
    post.position.set(sx * L.postX, L.footH + L.baseH + L.postH * 0.5 - 0.014 * S, 0);
    animGroup.add(post);

    for (const sz of [-1, 1]) {
      const nut = makeMesh(`rack_cap_nut_${tag}_${sz > 0 ? 'f' : 'b'}`, nutGeo, matMetal);
      nut.position.set(sx * L.postX, L.footH + L.baseH + L.postH - 0.008 * S, sz * (L.rackD * 0.22));
      animGroup.add(nut);
    }

    const handlePts = [
      [sx * (L.postX + L.postW * 0.35), L.midDeckY - 0.04 * S, 0],
      [sx * (L.postX + L.postW * 0.5 + 0.058 * S), L.midDeckY + 0.02 * S, 0],
      [sx * (L.postX + L.postW * 0.5 + 0.058 * S), L.topDeckY - 0.06 * S, 0],
      [sx * (L.postX + L.postW * 0.35), L.topDeckY - 0.01 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.014 * S, lodSeg(14, 8), lodSeg(8, 6), {
      profile: 'strap', aspect: 2.1, widthHint: [0, 0, 1]
    });
    const handle = markNamedPart(makeMesh(`rack_side_handle_${tag}`, handleGeo, matMetal));
    animGroup.add(handle);
    handleGeo.dispose();

    const ledStrip = makeMesh(`rack_status_led_${tag}`, ledStripGeo, matLed, false);
    ledStrip.position.set(sx * L.postX, L.midDeckY + 0.12 * S, L.rackD * 0.39 + 0.004 * S);
    animGroup.add(ledStrip);
  }
  postGeo.dispose();
  nutGeo.dispose();
  ledStripGeo.dispose();

  // 3. Upper Guide Deck, Mid Stabilizer Bar & Rear Architectural Bracing
  const deckSpanW = L.postX * 2 + 0.02 * S;
  const topDeckGeo = makeRoundedBox(deckSpanW, L.deckH, L.rackD * 0.72, 0.014 * S, 3, smooth);
  const topDeck = markNamedPart(makeMesh('rack_top_deck', topDeckGeo, matFrame));
  topDeck.position.set(0, L.topDeckY, 0);
  animGroup.add(topDeck);
  topDeckGeo.dispose();

  const midDeckGeo = makeRoundedBox(deckSpanW, L.deckH * 0.80, L.rackD * 0.58, 0.012 * S, 2, smooth);
  const midDeck = markNamedPart(makeMesh('rack_mid_deck', midDeckGeo, matMetal));
  midDeck.position.set(0, L.midDeckY, 0);
  animGroup.add(midDeck);
  midDeckGeo.dispose();

  const rearPlateGeo = makeRecessedPanel(
    L.rackW * 0.54, L.baseH * 0.64, 0.024 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }
  );
  const rearPlate = markNamedPart(makeMesh('rack_rear_plate', rearPlateGeo, matRubber));
  rearPlate.position.set(0, L.footH + L.baseH * 0.5, -L.rackD * 0.5 - 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rearZ = -L.rackD * 0.28;
  makeStrutBetween('rack_rear_brace_a', [-L.postX, L.footH + L.baseH, rearZ], [L.postX, L.topDeckY, rearZ], 0.011 * S, matMetal, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('rack_rear_brace_b', [L.postX, L.footH + L.baseH, rearZ], [-L.postX, L.topDeckY, rearZ], 0.011 * S, matMetal, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });

  // 4. Shared Watertight Lathe Geometries for Tubes, Cradles, Grommets & Stoppers
  const latheSeg = lodSeg(18, 12);
  const cradleGeo = makeLatheProfile([
    [0, 0],
    [L.rCradle, 0],
    [L.rCradle, 0.014 * S],
    [L.rTubeOuter + 0.008 * S, 0.032 * S],
    [L.rTubeOuter + 0.002 * S, 0.032 * S],
    [L.rTubeOuter * 0.80, 0.012 * S],
    [0, 0.008 * S]
  ], latheSeg);

  const wallT = L.rTubeOuter - L.rTubeInner;
  const rLip = L.rTubeOuter + 0.011 * S;
  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rTubeOuter * 0.50, 0.006 * S],
    [L.rTubeOuter * 0.86, 0.022 * S],
    [L.rTubeOuter, 0.048 * S],
    [L.rTubeOuter, L.tubeH - 0.022 * S],
    [rLip, L.tubeH - 0.006 * S],
    [rLip, L.tubeH],
    [L.rTubeInner, L.tubeH],
    [L.rTubeInner, 0.048 * S],
    [L.rTubeInner * 0.80, 0.024 * S],
    [0, wallT + 0.004 * S]
  ], latheSeg);

  const stopperGeo = makeLatheProfile([
    [0, 0],
    [L.rStopperBot, 0],
    [L.rStopperTop, L.stopperH - 0.012 * S],
    [L.rStopperTop * 0.88, L.stopperH],
    [0, L.stopperH]
  ], latheSeg);

  const grommetGeo = new THREE.TorusGeometry(L.rTubeOuter + 0.007 * S, 0.011 * S, 8, latheSeg);
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.8));

  const fillFractions = [0.46, 0.66, 0.74, 0.54, 0.68, 0.42];
  const liquidMats = [matReagentA, matReagentB, matReagentHero, matReagentC, matReagentA, matReagentB];
  const heroIdx = Math.floor((tubeCount - 1) * 0.5);

  for (let i = 0; i < tubeCount; i++) {
    const idx = i + 1;
    const tx = (i - (tubeCount - 1) * 0.5) * L.tubePitch;
    const isHero = i === heroIdx;
    const liqMat = isHero ? matReagentHero : liquidMats[i % liquidMats.length];
    const fillH = L.tubeH * fillFractions[i % fillFractions.length];
    const rLiq = L.rTubeInner * 0.86;

    const cradle = makeMesh(`tube_cradle_${idx}`, cradleGeo, matRubber);
    cradle.position.set(tx, L.footH + L.baseH + 0.006 * S, 0);
    animGroup.add(cradle);

    const gromTop = makeMesh(`tube_grommet_top_${idx}`, grommetGeo, matRubber);
    gromTop.rotation.x = Math.PI * 0.5;
    gromTop.position.set(tx, L.topDeckY + L.deckH * 0.5 + 0.002 * S, 0);
    animGroup.add(gromTop);

    const gromMid = makeMesh(`tube_grommet_mid_${idx}`, grommetGeo, matRubber);
    gromMid.rotation.x = Math.PI * 0.5;
    gromMid.position.set(tx, L.midDeckY + L.deckH * 0.40 + 0.002 * S, 0);
    animGroup.add(gromMid);

    const liqGeo = makeLatheProfile([
      [0, wallT + 0.008 * S],
      [rLiq * 0.52, wallT + 0.014 * S],
      [rLiq * 0.88, wallT + 0.028 * S],
      [rLiq, wallT + 0.050 * S],
      [rLiq, fillH],
      [rLiq * 0.65, fillH - 0.007 * S],
      [0, fillH - 0.010 * S]
    ], latheSeg);
    const liqMesh = markNamedPart(makeMesh(`test_tube_liquid_${idx}`, liqGeo, liqMat, !isHero));
    liqMesh.position.set(tx, L.tubeBotY, 0);
    animGroup.add(liqMesh);
    liqGeo.dispose();

    const glassMesh = markNamedPart(makeMesh(`test_tube_glass_${idx}`, glassGeo, matGlass, false));
    glassMesh.position.set(tx, L.tubeBotY, 0);
    animGroup.add(glassMesh);

    const clip = makeMesh(`tube_index_clip_${idx}`, clipGeo, matMetal);
    clip.position.set(tx, L.topDeckY, L.rackD * 0.36 + 0.006 * S);
    animGroup.add(clip);

    if (hasStoppers) {
      const stopper = makeMesh(`tube_stopper_${idx}`, stopperGeo, matStopper);
      stopper.position.set(tx, L.tubeTopY - 0.032 * S, 0);
      stopper.rotation.set((rand() - 0.5) * 0.05, 0, (rand() - 0.5) * 0.05);
      animGroup.add(stopper);

      if (isHero) {
        const ventSpoutPts = [
          [tx, L.tubeTopY + L.stopperH - 0.052 * S, 0],
          [tx, L.tubeTopY + L.stopperH + 0.032 * S, 0],
          [tx + 0.028 * S, L.tubeTopY + L.stopperH + 0.055 * S, 0]
        ];
        const spoutGeo = makeTaperedTube(ventSpoutPts, 0.009 * S, 10, 8);
        const spout = makeMesh('hero_tube_vent_spout', spoutGeo, matMetal);
        animGroup.add(spout);
        spoutGeo.dispose();
      }
    }
  }
  cradleGeo.dispose();
  glassGeo.dispose();
  stopperGeo.dispose();
  grommetGeo.dispose();
  clipGeo.dispose();

  // 5. Front Laboratory Telemetry Spec Plaque (Mounted via mountOnBounds + mountSurfaceDecal)
  if (hasTelemetryPlaque) {
    const plaqueW = Math.min(L.rackW * 0.44, 0.42 * S);
    const plaqueH = L.baseH * 0.78;
    const plaqueHousing = markNamedPart(makeMesh(
      'rack_plaque_bezel',
      makeRoundedBox(plaqueW, plaqueH, 0.028 * S, 0.008 * S, 2, smooth),
      matMetal
    ));
    mountOnBounds(plaqueHousing, baseDeck, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_rack_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#11161F';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = heroHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText(`SPECIMEN ARRAY x${tubeCount}`, 28, 56, w - 56);
      ctx2d.fillStyle = heroHex;
      ctx2d.font = 'bold 22px monospace';
      ctx2d.fillText('LAB-09 // BOROSILICATE 3.3', 28, 92, w - 56);
      const swatchColors = ['#2F6FD6', '#3FB950', heroHex, '#FF9E2C', '#FF3B6B', '#9B5DE5'];
      const swW = (w - 64) / 6 - 8;
      for (let s = 0; s < 6; s++) {
        ctx2d.fillStyle = swatchColors[s];
        ctx2d.fillRect(28 + s * (swW + 8), 114, swW, 22);
      }
    }, {
      width: 512, height: 160,
      dayEmissive: heroHex, dayEmissiveIntensity: 0.25,
      nightEmissive: heroHex, nightEmissiveIntensity: 1.20,
      nightUseAccent: true
    });
    mountSurfaceDecal('rack_plaque_face', plaqueHousing, matPlaque, [plaqueW * 0.88, plaqueH * 0.78], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 6. Floating Molecular Vapor Core Pivot (Zeroed Rest Pose + idleMotion)
  const heroX = (heroIdx - (tubeCount - 1) * 0.5) * L.tubePitch;
  const coreY = L.tubeTopY + (hasStoppers ? L.stopperH + 0.085 * S : 0.085 * S);
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [heroX, coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.85 }
  }));

  const bubbleSpecs = [
    [1, 0, 0, 0, 1.0],
    [2, 0.036 * S, 0.048 * S, 0.018 * S, 0.72],
    [3, -0.028 * S, 0.082 * S, -0.016 * S, 0.54]
  ];
  for (const [bIdx, bx, by, bz, bScale] of bubbleSpecs) {
    const bGeo = new THREE.SphereGeometry(L.rBubble * bScale, 12, 10);
    const bMesh = makeMesh(`vapor_bubble_${bIdx}`, bGeo, matReagentHero, false);
    bMesh.position.set(bx, by, bz);
    bMesh.userData.allowFloat = true;
    corePivot.add(bMesh);
    bGeo.dispose();
  }

  // 7. Standard Showcase Socket & Analytical Collider
  addSocket('label_anchor', animGroup, [0, coreY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_test_tube_rack',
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