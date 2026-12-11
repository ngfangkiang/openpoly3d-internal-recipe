// Asset: racing_winners_podium | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Stepped 1st/2nd/3rd motorsport winners podium with sponsor gantry arch, floodlights, checkered flags & trophy set
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'racing_winners_podium',
  name: 'Racing Winners Podium',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.1,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ceremony_stage', 'character_stand', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['racing', 'motorsport', 'podium', 'winners', 'trophy', 'stage', 'minigame', 'celebration'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: '1st place center podium top for champion character or hero trophy',
    slot_2: '2nd place left podium top for runner-up character',
    slot_3: '3rd place right podium top for third-place character',
    top_stack: 'Top center of backdrop arch or 1st-place deck for banners, lights, or VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'grand_prix_crimson',
      options: ['grand_prix_crimson', 'apex_cobalt', 'midnight_carbon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podiumWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.3,
      min: 2.7,
      max: 4.0,
      step: 0.1
    },
    hasBackdropArch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTrophySet: {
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
      label: 'Grand Prix Crimson Podium',
      values: { colorway: 'grand_prix_crimson', accentColor: '', podiumWidth: 3.3, hasBackdropArch: true, hasTrophySet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Club Podium',
      values: { colorway: 'apex_cobalt', accentColor: '', podiumWidth: 2.7, hasBackdropArch: false, hasTrophySet: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Championship Grand Stage',
      values: { colorway: 'grand_prix_crimson', accentColor: '#FFD166', podiumWidth: 4.0, hasBackdropArch: true, hasTrophySet: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Circuit Podium',
      values: { colorway: 'midnight_carbon', accentColor: '#00E5FF', podiumWidth: 3.4, hasBackdropArch: true, hasTrophySet: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Air Trophy Stand',
      values: { colorway: 'apex_cobalt', accentColor: '#FF9E2C', podiumWidth: 3.1, hasBackdropArch: false, hasTrophySet: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'racing_checkered_arch',
    'motorsport_tire_barrier',
    'racing_pit_stop_rig',
    'grand_prix_trophy_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['grand_prix_crimson', 'apex_cobalt', 'midnight_carbon'], 'grand_prix_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podiumWidth = clamp(options.podiumWidth, 2.7, 4.0, 3.3);
  const hasBackdropArch = options.hasBackdropArch !== undefined ? Boolean(options.hasBackdropArch) : true;
  const hasTrophySet = options.hasTrophySet !== undefined ? Boolean(options.hasTrophySet) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, podiumWidth, hasBackdropArch, hasTrophySet, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    grand_prix_crimson: {
      body: '#F4F1EA',
      accent: '#C93B4B',
      deck: '#2E333B',
      metal: '#B8C4D0',
      darkMetal: '#3A414A',
      glow: '#FF9E2C'
    },
    apex_cobalt: {
      body: '#EEF3F8',
      accent: '#2F6FD6',
      deck: '#2A303A',
      metal: '#C2CDD8',
      darkMetal: '#37404E',
      glow: '#00E5FF'
    },
    midnight_carbon: {
      body: '#353C48',
      accent: '#E03E52',
      deck: '#22262E',
      metal: '#9AA6B5',
      darkMetal: '#2B313B',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.grand_prix_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const stageW = podiumWidth * S;
  const stageD = 1.48 * S;
  const stageH = 0.14 * S;
  const tierW = stageW * 0.292;
  const tierGap = 0.028 * S;
  const tierSpacing = tierW + tierGap;
  const tier1H = 0.72 * S;
  const tier2H = 0.50 * S;
  const tier3H = 0.34 * S;
  const tier1D = 0.90 * S;
  const tierSideD = 0.82 * S;
  const tier1Z = 0.10 * S;
  const tierSideZ = 0.06 * S;
  const matPadH = 0.024 * S;
  const top1Y = stageH + tier1H + matPadH;
  const top2Y = stageH + tier2H + matPadH;
  const top3Y = stageH + tier3H + matPadH;
  const archX = stageW * 0.445;
  const archZ = -stageD * 0.34;
  const archH = 2.52 * S;
  const archBeamH = 0.32 * S;
  const archTopY = archH + archBeamH * 0.5;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, stageW, stageD, stageH, tierW, tierGap, tierSpacing,
    tier1H, tier2H, tier3H, tier1D, tierSideD, tier1Z, tierSideZ,
    matPadH, top1Y, top2Y, top3Y, archX, archZ, archH, archBeamH, archTopY,
    smoothVal, hasBackdropArch, hasTrophySet
  });

  const matBody = makeMat('mat_podium_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06, clearcoat: 0.28, clearcoatRoughness: 0.28,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matAccent = makeMat('mat_podium_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.54, metalness: 0.04,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matDeck = makeMat('mat_podium_deck', 'primary_surface', {
    color: pal.deck, roughness: 0.84, metalness: 0.03,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_podium_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_podium_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGold = makeMat('mat_podium_gold', 'metal_hardware', {
    color: '#E5B44A', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matSilver = makeMat('mat_podium_silver', 'metal_hardware', {
    color: '#D2DBE4', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBronze = makeMat('mat_podium_bronze', 'metal_hardware', {
    color: '#C27E4A', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBottle = makeMat('mat_champagne_bottle', 'glass_clear', {
    color: '#1E5B3A', roughness: 0.12, metalness: 0.14, clearcoat: 0.65, clearcoatRoughness: 0.10
  });
  const matGlow = makeMat('mat_podium_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.grand_prix_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_podium_body) matByName.mat_podium_body.color.set(p.body);
    if (matByName.mat_podium_accent) matByName.mat_podium_accent.color.set(p.accent);
    if (matByName.mat_podium_deck) matByName.mat_podium_deck.color.set(p.deck);
    if (matByName.mat_podium_metal) matByName.mat_podium_metal.color.set(p.metal);
    if (matByName.mat_podium_dark_metal) matByName.mat_podium_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_podium_led) {
      matByName.mat_podium_led.color.set(gHex);
      setDayEmissive(matByName.mat_podium_led, gHex, 0.22);
      setNightEmissive(matByName.mat_podium_led, gHex, 1.55);
    }
  });

  const stageGroup = makeGroup('podium_stage_group');
  animGroup.add(stageGroup);

  // Base stage plinth & front/rear access steps
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stageW, L.stageH, L.stageD, 0.028 * S, 2, L.smoothVal));
  const plinthMesh = markNamedPart(makeMesh('stage_base_plinth', plinthGeo, matDeck));
  plinthMesh.position.set(0, L.stageH * 0.5, 0);
  stageGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = makeRoundedBox(L.stageW + 0.036 * S, 0.038 * S, L.stageD + 0.036 * S, 0.012 * S, 1, 2.5);
  const plinthTrim = makeMesh('stage_base_trim', plinthTrimGeo, matAccent);
  plinthTrim.position.set(0, 0.036 * S, 0);
  stageGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const frontApronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stageW * 0.64, 0.064 * S, 0.18 * S, 0.014 * S, 1, 2.5));
  const frontApron = markNamedPart(makeMesh('stage_front_apron', frontApronGeo, matDarkMetal));
  frontApron.position.set(0, 0.032 * S, L.stageD * 0.5 + 0.075 * S);
  stageGroup.add(frontApron);
  frontApronGeo.dispose();

  const rearStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stageW * 0.42, 0.076 * S, 0.22 * S, 0.014 * S, 1, 2.5));
  const rearStep = markNamedPart(makeMesh('stage_rear_step', rearStepGeo, matDarkMetal));
  rearStep.position.set(0, 0.038 * S, -L.stageD * 0.5 - 0.095 * S);
  stageGroup.add(rearStep);
  rearStepGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.stageH * 0.76, 0.22 * S, 0.014 * S, 1, 2.5));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`plinth_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matMetal);
      bumper.position.set(sx * (L.stageW * 0.5 + 0.018 * S), L.stageH * 0.52, sz * (L.stageD * 0.5 - 0.16 * S));
      stageGroup.add(bumper);

      const rivet = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matDarkMetal);
      rivet.position.set(sx * (L.stageW * 0.5 + 0.050 * S), L.stageH * 0.52, sz * (L.stageD * 0.5 - 0.16 * S));
      stageGroup.add(rivet);
    }
  }
  bumperGeo.dispose();
  rivetGeo.dispose();

  // Helper to paint crisp racing rank decals
  function createRankDecal(rankStr, subStr, medalHex) {
    return makeCanvasDecal(`mat_rank_decal_${rankStr}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1D222B';
      ctx2d.fillRect(0, 0, w, h);

      // Checkered top/bottom racing bars
      const sq = 16;
      for (let i = 0; i < Math.ceil(w / sq); i++) {
        ctx2d.fillStyle = i % 2 === 0 ? '#F4F1EA' : '#1D222B';
        ctx2d.fillRect(i * sq, 0, sq, sq);
        ctx2d.fillStyle = i % 2 === 1 ? '#F4F1EA' : '#1D222B';
        ctx2d.fillRect(i * sq, h - sq, sq, sq);
      }

      ctx2d.strokeStyle = medalHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 22, w - 20, h - 44);

      ctx2d.fillStyle = medalHex;
      ctx2d.font = 'bold 124px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(rankStr, w * 0.5, h * 0.45, w - 48);

      ctx2d.fillStyle = '#F4F1EA';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText(subStr, w * 0.5, h * 0.77, w - 56);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.18, transparent: false });
  }

  // 3 Stepped Podium Tiers: 1st (center), 2nd (viewer-left / -X), 3rd (viewer-right / +X)
  const tierDefs = [
    { key: '1', sub: '1ST', x: 0, h: L.tier1H, d: L.tier1D, z: L.tier1Z, trimMat: matGold, medalHex: '#F2C14E', decalScale: 0.44 },
    { key: '2', sub: '2ND', x: -L.tierSpacing, h: L.tier2H, d: L.tierSideD, z: L.tierSideZ, trimMat: matSilver, medalHex: '#D8E2EC', decalScale: 0.34 },
    { key: '3', sub: '3RD', x: L.tierSpacing, h: L.tier3H, d: L.tierSideD, z: L.tierSideZ, trimMat: matBronze, medalHex: '#D98E54', decalScale: 0.25 }
  ];

  for (const td of tierDefs) {
    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tierW, td.h, td.d, 0.022 * S, 2, L.smoothVal, 0.96));
    const bodyMesh = markNamedPart(makeMesh(`podium_tier_${td.key}`, bodyGeo, matBody));
    bodyMesh.position.set(td.x, L.stageH + td.h * 0.5 - 0.008 * S, td.z);
    stageGroup.add(bodyMesh);
    bodyGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tierW + 0.028 * S, 0.036 * S, td.d + 0.028 * S, 0.010 * S, 1, 2.5));
    const collar = makeMesh(`podium_tier_${td.key}_collar`, collarGeo, td.trimMat);
    collar.position.set(td.x, L.stageH + td.h - 0.012 * S, td.z);
    stageGroup.add(collar);
    collarGeo.dispose();

    const matGeo = makeRoundedBox(L.tierW - 0.044 * S, L.matPadH, td.d - 0.044 * S, 0.008 * S, 1, 2.4);
    const topMat = makeMesh(`podium_tier_${td.key}_mat`, matGeo, matDeck);
    topMat.position.set(td.x, L.stageH + td.h + L.matPadH * 0.5 - 0.004 * S, td.z);
    stageGroup.add(topMat);
    matGeo.dispose();

    const ledStripGeo = makeRoundedBox(L.tierW - 0.06 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.4);
    const ledStrip = makeMesh(`podium_tier_${td.key}_led`, ledStripGeo, matGlow, false);
    ledStrip.position.set(td.x, L.stageH + td.h - 0.038 * S, td.z + td.d * 0.5 + 0.006 * S);
    stageGroup.add(ledStrip);
    ledStripGeo.dispose();

    const stripeGeo = makeRoundedBox(L.tierW + 0.014 * S, 0.034 * S, td.d + 0.014 * S, 0.008 * S, 1, 2.4);
    const baseStripe = makeMesh(`podium_tier_${td.key}_stripe`, stripeGeo, matAccent);
    baseStripe.position.set(td.x, L.stageH + 0.026 * S, td.z);
    stageGroup.add(baseStripe);
    stripeGeo.dispose();

    const rankDecalMat = createRankDecal(td.key, td.sub, td.medalHex);
    const decalW = Math.min(L.tierW * 0.68, td.decalScale * S * 1.15);
    const decalH = Math.min(td.h * 0.66, td.decalScale * S);
    mountSurfaceDecal(`podium_rank_decal_${td.key}`, bodyMesh, rankDecalMat, [decalW, decalH], {
      face: '+z',
      offsetUV: [0, -0.012 * S],
      surfaceOffset: 0.006 * S,
      parent: stageGroup
    });
  }

  // Rear safety guardrail & recessed AV power panel for back-3/4 detail
  const rPost = 0.022 * S;
  const railH = 0.62 * S;
  const railZ = -L.stageD * 0.5 + 0.09 * S;
  const railXs = [-L.stageW * 0.44, -L.stageW * 0.24, L.stageW * 0.24, L.stageW * 0.44];
  for (let i = 0; i < railXs.length; i++) {
    const rx = railXs[i];
    stageGroup.add(makeStrutBetween(`rear_rail_post_${i + 1}`, [rx, L.stageH - 0.015 * S, railZ], [rx, L.stageH + railH, railZ], rPost, matMetal, { embed: 0.012 * S }));
  }
  for (const [si, xA, xB] of [[1, railXs[0], railXs[1]], [2, railXs[2], railXs[3]]]) {
    stageGroup.add(makeStrutBetween(`rear_rail_top_${si}`, [xA, L.stageH + railH - 0.02 * S, railZ], [xB, L.stageH + railH - 0.02 * S, railZ], 0.018 * S, matMetal, { embed: 0.015 * S }));
    stageGroup.add(makeStrutBetween(`rear_rail_mid_${si}`, [xA, L.stageH + railH * 0.52, railZ], [xB, L.stageH + railH * 0.52, railZ], 0.014 * S, matDarkMetal, { embed: 0.015 * S }));
  }

  const powerBoxGeo = makeRecessedPanel(0.46 * S, 0.26 * S, 0.12 * S, 0.036 * S, 0.048 * S, 0.010 * S, { face: '-z' });
  const powerBox = markNamedPart(makeMesh('stage_rear_power_box', powerBoxGeo, matDarkMetal));
  powerBox.position.set(0, L.stageH + 0.22 * S, L.tier1Z - L.tier1D * 0.5 - 0.045 * S);
  stageGroup.add(powerBox);
  powerBoxGeo.dispose();

  const powerLed = makeMesh('stage_rear_power_led', new THREE.SphereGeometry(0.018 * S, 8, 6), matGlow, false);
  powerLed.position.set(0.14 * S, L.stageH + 0.26 * S, L.tier1Z - L.tier1D * 0.5 - 0.068 * S);
  stageGroup.add(powerLed);

  // Structure Knob 1: Sponsor Backdrop Wall, Truss Gantry Arch, Floodlights & Checkered Flags
  let archGroup = null;
  if (hasBackdropArch) {
    archGroup = makeGroup('podium_arch_group');
    animGroup.add(archGroup);

    const colW = 0.14 * S;
    const colD = 0.16 * S;
    const colH = L.archH - L.stageH;
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(colW, colH, colD, 0.018 * S, 1, 2.5));
    const footPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.048 * S, 0.26 * S, 0.010 * S, 1, 2.5));

    for (const sx of [-1, 1]) {
      const px = sx * L.archX;
      const sideTag = sx > 0 ? 'l' : 'r';
      const pillar = markNamedPart(makeMesh(`arch_pillar_${sideTag}`, colGeo, matMetal));
      pillar.position.set(px, L.stageH + colH * 0.5 - 0.01 * S, L.archZ);
      archGroup.add(pillar);

      const footPlate = makeMesh(`arch_foot_plate_${sideTag}`, footPlateGeo, matDarkMetal);
      footPlate.position.set(px, L.stageH + 0.018 * S, L.archZ);
      archGroup.add(footPlate);

      // Rear angled stabilizer struts into plinth
      archGroup.add(makeStrutBetween(
        `arch_brace_${sideTag}`,
        [px, L.stageH + 0.02 * S, -L.stageD * 0.5 + 0.08 * S],
        [px, L.stageH + 0.85 * S, L.archZ - 0.04 * S],
        0.022 * S, matDarkMetal, { embed: 0.02 * S }
      ));
    }
    colGeo.dispose();
    footPlateGeo.dispose();

    // Overhead gantry header beam
    const headerW = L.archX * 2 + 0.34 * S;
    const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(headerW, L.archBeamH, 0.24 * S, 0.026 * S, 2, L.smoothVal));
    const headerMesh = markNamedPart(makeMesh('arch_header_beam', headerGeo, matDarkMetal));
    headerMesh.position.set(0, L.archH, L.archZ);
    archGroup.add(headerMesh);
    headerGeo.dispose();

    const headerCapGeo = makeRoundedBox(headerW + 0.06 * S, 0.048 * S, 0.28 * S, 0.012 * S, 1, 2.5);
    const headerCap = makeMesh('arch_header_cap', headerCapGeo, matAccent);
    headerCap.position.set(0, L.archH + L.archBeamH * 0.5 + 0.014 * S, L.archZ);
    archGroup.add(headerCap);
    headerCapGeo.dispose();

    const matBannerDecal = makeCanvasDecal('mat_arch_banner_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181C24';
      ctx2d.fillRect(0, 0, w, h);
      const sq = 20;
      for (let r = 0; r < Math.ceil(h / sq); r++) {
        for (let c = 0; c < 3; c++) {
          ctx2d.fillStyle = (r + c) % 2 === 0 ? '#F4F1EA' : '#181C24';
          ctx2d.fillRect(c * sq, r * sq, sq, sq);
          ctx2d.fillRect(w - (c + 1) * sq, r * sq, sq, sq);
        }
      }
      ctx2d.fillStyle = pal.accent;
      ctx2d.fillRect(66, 12, w - 132, 10);
      ctx2d.fillRect(66, h - 22, w - 132, 10);

      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('GRAND PRIX', w * 0.5, h * 0.42, w - 160);

      ctx2d.fillStyle = '#F2C14E';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.fillText('CHAMPIONS PODIUM', w * 0.5, h * 0.74, w - 160);
    }, { width: 512, height: 160, roughness: 0.30, metalness: 0.14, transparent: false });

    mountSurfaceDecal('arch_banner_front', headerMesh, matBannerDecal, [headerW * 0.84, L.archBeamH * 0.74], {
      face: '+z',
      surfaceOffset: 0.006 * S,
      parent: archGroup
    });

    // Sponsor backdrop wall between pillars
    const wallW = L.archX * 2 - 0.16 * S;
    const wallH = L.archH - L.stageH - 0.62 * S;
    const wallY = L.stageH + 0.44 * S + wallH * 0.5;
    const wallGeo = bakeConvexEdgeHighlight(makeRoundedBox(wallW, wallH, 0.075 * S, 0.016 * S, 1, 2.5));
    const wallMesh = markNamedPart(makeMesh('arch_backdrop_wall', wallGeo, matBody));
    wallMesh.position.set(0, wallY, L.archZ - 0.01 * S);
    archGroup.add(wallMesh);
    wallGeo.dispose();

    const matSponsorDecal = makeCanvasDecal('mat_sponsor_backdrop', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#202632';
      ctx2d.fillRect(0, 0, w, h);
      const cols = 4;
      const rows = 3;
      const cw = w / cols;
      const ch = h / rows;
      const labels = ['APEX', 'TURBO', 'VELOCITY', 'NITRO'];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const isAlt = (r + c) % 2 === 0;
          ctx2d.fillStyle = isAlt ? '#293140' : '#1A202B';
          ctx2d.fillRect(c * cw + 4, r * ch + 4, cw - 8, ch - 8);
          ctx2d.fillStyle = isAlt ? '#F4F1EA' : pal.accent;
          ctx2d.font = 'bold 24px sans-serif';
          ctx2d.textAlign = 'center';
          ctx2d.textBaseline = 'middle';
          ctx2d.fillText(labels[(c + r) % labels.length], (c + 0.5) * cw, (r + 0.5) * ch, cw - 18);
        }
      }
      ctx2d.strokeStyle = pal.accent;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08, transparent: false });

    mountSurfaceDecal('arch_sponsor_decal', wallMesh, matSponsorDecal, [wallW * 0.90, wallH * 0.86], {
      face: '+z',
      surfaceOffset: 0.005 * S,
      parent: archGroup
    });

    // Rear structural truss ribs on backdrop wall (-Z)
    for (let ri = -1; ri <= 1; ri++) {
      const rx = ri * (wallW * 0.28);
      archGroup.add(makeStrutBetween(
        `arch_wall_rib_${ri + 2}`,
        [rx, wallY - wallH * 0.46, L.archZ - 0.055 * S],
        [rx, wallY + wallH * 0.46, L.archZ - 0.055 * S],
        0.020 * S, matDarkMetal, { embed: 0.015 * S }
      ));
    }

    // 3 Overhead Floodlights along gantry front
    const floodBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.11 * S, 0.14 * S, 0.016 * S, 1, 2.5));
    const floodLensGeo = makeRoundedBox(0.17 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 2.4);
    for (const [fi, fx] of [[1, -L.archX * 0.62], [2, 0], [3, L.archX * 0.62]]) {
      const armEnd = [fx, L.archH + L.archBeamH * 0.45, L.archZ + 0.20 * S];
      archGroup.add(makeStrutBetween(`arch_flood_arm_${fi}`, [fx, L.archH + L.archBeamH * 0.45, L.archZ], armEnd, 0.016 * S, matMetal, { embed: 0.015 * S }));

      const lamp = makeMesh(`arch_flood_housing_${fi}`, floodBoxGeo, matDarkMetal);
      lamp.position.set(armEnd[0], armEnd[1] - 0.02 * S, armEnd[2] + 0.04 * S);
      lamp.rotation.x = 0.42;
      archGroup.add(lamp);

      const lens = makeMesh(`arch_flood_lens_${fi}`, floodLensGeo, matGlow, false);
      lens.position.set(armEnd[0], armEnd[1] - 0.052 * S, armEnd[2] + 0.088 * S);
      lens.rotation.x = 0.42;
      archGroup.add(lens);
    }
    floodBoxGeo.dispose();
    floodLensGeo.dispose();

    // Checkered flags mounted on outer upper gantry corners
    const matFlagCheck = makeCanvasDecal('mat_checkered_flag', (ctx2d, w, h) => {
      const cols = 6;
      const rows = 4;
      const cw = w / cols;
      const ch = h / rows;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          ctx2d.fillStyle = (r + c) % 2 === 0 ? '#F7F5EE' : '#181C22';
          ctx2d.fillRect(c * cw, r * ch, cw + 1, ch + 1);
        }
      }
    }, { width: 256, height: 170, roughness: 0.56, metalness: 0.02, transparent: false, doubleSide: true });

    const flagGeo = makeSubdividedSheet(0.56 * S, 0.36 * S, 0.012 * S, {
      segX: 8, segY: 4, curveZ: 0.045 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: true
    });
    const finialGeo = new THREE.SphereGeometry(0.028 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const basePt = [sx * (L.archX + 0.08 * S), L.archH + 0.04 * S, L.archZ];
      const tipPt = [sx * (L.archX + 0.36 * S), L.archH + 0.86 * S, L.archZ + 0.04 * S];
      archGroup.add(makeStrutBetween(`arch_flag_pole_${sideTag}`, basePt, tipPt, 0.016 * S, matMetal, { embed: 0.02 * S }));

      const finial = makeMesh(`arch_flag_finial_${sideTag}`, finialGeo, matGold);
      finial.position.set(tipPt[0], tipPt[1], tipPt[2]);
      archGroup.add(finial);

      const flagMesh = markNamedPart(makeMesh(`arch_flag_cloth_${sideTag}`, flagGeo, matFlagCheck));
      flagMesh.position.set(tipPt[0] + sx * 0.24 * S, tipPt[1] - 0.20 * S, tipPt[2] + 0.02 * S);
      flagMesh.rotation.set(0.06, -sx * 0.18, -sx * (0.28 + (rand() - 0.5) * 0.05));
      archGroup.add(flagMesh);
    }
    flagGeo.dispose();
    finialGeo.dispose();
  }

  // Structure Knob 2: Champion Gold Trophy Cup & 2nd/3rd Champagne Bottles
  if (hasTrophySet) {
    const trophyGroup = makeGroup('podium_trophy_group');
    animGroup.add(trophyGroup);

    const tx = 0.26 * S;
    const tz = L.tier1Z + 0.22 * S;
    const ty = L.top1Y - 0.004 * S;

    const trophyPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.085 * S, 0.18 * S, 0.014 * S, 1, 2.5, 0.86));
    const trophyPlinth = markNamedPart(makeMesh('trophy_base_plinth', trophyPlinthGeo, matDarkMetal));
    trophyPlinth.position.set(tx, ty + 0.042 * S, tz);
    trophyGroup.add(trophyPlinth);
    trophyPlinthGeo.dispose();

    const cupProfile = [
      [0, 0],
      [0.068 * S, 0],
      [0.058 * S, 0.026 * S],
      [0.026 * S, 0.065 * S],
      [0.036 * S, 0.105 * S],
      [0.022 * S, 0.135 * S],
      [0.082 * S, 0.195 * S],
      [0.118 * S, 0.295 * S],
      [0.128 * S, 0.365 * S],
      [0.112 * S, 0.372 * S],
      [0.095 * S, 0.335 * S],
      [0.062 * S, 0.220 * S],
      [0, 0.190 * S]
    ];
    const cupGeo = makeLatheProfile(cupProfile, 18);
    const cupMesh = markNamedPart(makeMesh('trophy_champion_cup', cupGeo, matGold));
    cupMesh.position.set(tx, ty + 0.080 * S, tz);
    trophyGroup.add(cupMesh);
    cupGeo.dispose();

    for (const sx of [-1, 1]) {
      const hPts = [
        [tx + sx * 0.095 * S, ty + 0.415 * S, tz],
        [tx + sx * 0.168 * S, ty + 0.395 * S, tz],
        [tx + sx * 0.162 * S, ty + 0.305 * S, tz],
        [tx + sx * 0.072 * S, ty + 0.255 * S, tz]
      ];
      const handleGeo = makeTaperedTube(hPts, [0.014 * S, 0.016 * S, 0.014 * S, 0.012 * S], 12, 8);
      trophyGroup.add(makeMesh(`trophy_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matGold));
      handleGeo.dispose();
    }

    // Champagne bottles on 2nd and 3rd place outer front corners
    const bottleProfile = [
      [0, 0],
      [0.046 * S, 0],
      [0.048 * S, 0.145 * S],
      [0.044 * S, 0.195 * S],
      [0.022 * S, 0.255 * S],
      [0.018 * S, 0.335 * S],
      [0.022 * S, 0.345 * S],
      [0, 0.348 * S]
    ];
    const foilProfile = [
      [0, 0.245 * S],
      [0.024 * S, 0.245 * S],
      [0.020 * S, 0.342 * S],
      [0.024 * S, 0.352 * S],
      [0, 0.355 * S]
    ];
    const bottleGeo = makeLatheProfile(bottleProfile, 14);
    const foilGeo = makeLatheProfile(foilProfile, 12);

    const bottleSpots = [
      { id: '2', x: -L.tierSpacing - 0.24 * S, y: L.top2Y - 0.004 * S, z: L.tierSideZ + 0.20 * S },
      { id: '3', x: L.tierSpacing + 0.24 * S, y: L.top3Y - 0.004 * S, z: L.tierSideZ + 0.20 * S }
    ];
    for (const bs of bottleSpots) {
      const bottle = markNamedPart(makeMesh(`champagne_bottle_${bs.id}`, bottleGeo, matBottle));
      bottle.position.set(bs.x, bs.y, bs.z);
      trophyGroup.add(bottle);

      const foil = makeMesh(`champagne_foil_${bs.id}`, foilGeo, matGold);
      foil.position.set(bs.x, bs.y, bs.z);
      trophyGroup.add(foil);
    }
    bottleGeo.dispose();
    foilGeo.dispose();
  }

  // Standard sockets for character placement & top stacking
  addSocket('slot_1', animGroup, [0, L.top1Y, L.tier1Z], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.tierSpacing, L.top2Y, L.tierSideZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('slot_3', animGroup, [L.tierSpacing, L.top3Y, L.tierSideZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, hasBackdropArch ? L.archTopY + 0.04 * S : L.top1Y, hasBackdropArch ? L.archZ : L.tier1Z], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  // Analytical physics colliders
  addAutoCollider(stageGroup, {
    name: 'col_podium_stage',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (archGroup) {
    addAutoCollider(archGroup, {
      name: 'col_podium_arch',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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