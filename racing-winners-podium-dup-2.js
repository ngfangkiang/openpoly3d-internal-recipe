// Asset: racing_winners_podium | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Stepped 1st/2nd/3rd motorsport ceremony stage with truss backdrop, trophy, flags & night LEDs.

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
    clearanceRadius: 2.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ceremony_stage', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['racing', 'podium', 'winners', 'trophy', 'motorsport', 'stage', 'checkered'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: '1st place center podium top for winning racer or champion trophy',
    slot_2: '2nd place viewer-left podium top for runner-up racer',
    slot_3: '3rd place viewer-right podium top for third-place racer',
    top_stack: 'Top center of backdrop gantry for additional banner or spotlight rig'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'grand_prix_red',
      options: ['grand_prix_red', 'circuit_blue', 'championship_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podiumWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 2.8,
      max: 4.4,
      step: 0.2
    },
    hasBackdropArch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTrophyAndFlags: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Grand Prix Ceremony Stage',
      values: { colorway: 'grand_prix_red', accentColor: '', podiumWidth: 3.6, hasBackdropArch: true, hasTrophyAndFlags: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trackside Steps',
      values: { colorway: 'circuit_blue', accentColor: '', podiumWidth: 2.8, hasBackdropArch: false, hasTrophyAndFlags: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Championship Grand Podium',
      values: { colorway: 'championship_gold', accentColor: '', podiumWidth: 4.4, hasBackdropArch: true, hasTrophyAndFlags: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Race Illuminated Stage',
      values: { colorway: 'circuit_blue', accentColor: '#00E5FF', podiumWidth: 3.8, hasBackdropArch: true, hasTrophyAndFlags: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Air Trophy Podium',
      values: { colorway: 'grand_prix_red', accentColor: '#FF9E2C', podiumWidth: 3.4, hasBackdropArch: false, hasTrophyAndFlags: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'checkered_finish_gantry',
    'racing_champion_trophy',
    'pit_lane_tire_barrier',
    'motorsport_flag_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSubdividedSheet,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['grand_prix_red', 'circuit_blue', 'championship_gold'], 'grand_prix_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podiumWidth = clamp(options.podiumWidth, 2.8, 4.4, 3.6);
  const hasBackdropArch = options.hasBackdropArch !== undefined ? Boolean(options.hasBackdropArch) : true;
  const hasTrophyAndFlags = options.hasTrophyAndFlags !== undefined ? Boolean(options.hasTrophyAndFlags) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, podiumWidth, hasBackdropArch, hasTrophyAndFlags, nightMode, scale: scaleVal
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
    grand_prix_red:    { primary: '#C93B4B', trim: '#FFF6E5', stage: '#2E333B', steel: '#B8C4D0', darkSteel: '#3A414A', gold: '#E6B44C', glow: '#FF9E2C' },
    circuit_blue:      { primary: '#2F6FD6', trim: '#EEF5FB', stage: '#29303B', steel: '#C2CDD8', darkSteel: '#343D4A', gold: '#DFB14B', glow: '#00E5FF' },
    championship_gold: { primary: '#2B313B', trim: '#F6E7C8', stage: '#22262E', steel: '#C8CFD8', darkSteel: '#353A44', gold: '#F0BC42', glow: '#FFD15C' }
  };
  const pal = PALETTES[colorway] || PALETTES.grand_prix_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const stageW = podiumWidth * S;
  const stageH = 0.16 * S;
  const stageD = 1.68 * S;
  const tierGapX = 0.028 * S;
  const tierUsableW = stageW - 0.68 * S;
  const tier1W = tierUsableW * 0.36;
  const tierSideW = (tierUsableW - tier1W - tierGapX * 2) * 0.5;
  const tierD = 0.88 * S;
  const tier1Z = 0.14 * S;
  const tierSideZ = 0.07 * S;
  const tier1H = 0.82 * S;
  const tier2H = 0.58 * S;
  const tier3H = 0.40 * S;
  const tier2X = -(tier1W * 0.5 + tierGapX + tierSideW * 0.5);
  const tier3X = +(tier1W * 0.5 + tierGapX + tierSideW * 0.5);
  const archZ = -stageD * 0.5 + 0.18 * S;
  const archColX = stageW * 0.5 - 0.22 * S;
  const archH = 2.68 * S;
  const headerH = 0.46 * S;
  const L = strictLayout({
    S, stageW, stageH, stageD, tierGapX, tier1W, tierSideW, tierD,
    tier1Z, tierSideZ, tier1H, tier2H, tier3H, tier2X, tier3X,
    archZ, archColX, archH, headerH,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4)
  });

  const matPrimary = makeMat('mat_podium_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.42, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_podium_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.50, metalness: 0.04
  });
  const matStage = makeMat('mat_podium_stage', 'stone_mineral', {
    color: pal.stage, roughness: 0.86, metalness: 0.02
  });
  const matRubber = makeMat('mat_podium_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_podium_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkSteel = makeMat('mat_podium_dark_steel', 'metal_hardware', {
    color: pal.darkSteel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGold = makeMat('mat_podium_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBottle = makeMat('mat_podium_bottle', 'glass_clear', {
    color: '#1F5C3A', roughness: 0.14, metalness: 0.12
  });
  const matGlow = makeMat('mat_podium_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.5,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.grand_prix_red;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_podium_primary) matByName.mat_podium_primary.color.set(p.primary);
    if (matByName.mat_podium_trim) matByName.mat_podium_trim.color.set(p.trim);
    if (matByName.mat_podium_stage) matByName.mat_podium_stage.color.set(p.stage);
    if (matByName.mat_podium_steel) matByName.mat_podium_steel.color.set(p.steel);
    if (matByName.mat_podium_dark_steel) matByName.mat_podium_dark_steel.color.set(p.darkSteel);
    if (matByName.mat_podium_gold) matByName.mat_podium_gold.color.set(p.gold);
    if (matByName.mat_podium_glow) {
      matByName.mat_podium_glow.color.set(g);
      setDayEmissive(matByName.mat_podium_glow, g, 0.22);
      setNightEmissive(matByName.mat_podium_glow, g, 1.5);
    }
    if (matByName.mat_podium_header_decal) {
      setDayEmissive(matByName.mat_podium_header_decal, g, 0.12);
      setNightEmissive(matByName.mat_podium_header_decal, g, 0.85);
    }
  });

  // 1. Primary Stage Plinth, Front & Rear Approach Steps, and Perimeter Trim
  const stageGeo = makeRoundedBox(L.stageW, L.stageH, L.stageD, 0.032 * S, 2, L.smoothness);
  const stageMesh = markNamedPart(makeMesh('podium_stage_base', stageGeo, matStage));
  stageMesh.position.set(0, L.stageH * 0.5, 0);
  animGroup.add(stageMesh);
  stageGeo.dispose();

  const stageCarpetGeo = makeRoundedBox(L.stageW - 0.12 * S, 0.022 * S, L.stageD - 0.12 * S, 0.012 * S, 1, L.smoothness);
  const stageCarpet = makeMesh('podium_stage_carpet', stageCarpetGeo, matPrimary);
  stageCarpet.position.set(0, L.stageH + 0.005 * S, 0);
  animGroup.add(stageCarpet);
  stageCarpetGeo.dispose();

  const frontTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stageW + 0.024 * S, 0.044 * S, 0.032 * S, 0.008 * S, 1, 2.5));
  for (const sz of [-1, 1]) {
    const edgeBar = makeMesh(`podium_stage_trim_${sz > 0 ? 'f' : 'b'}`, frontTrimGeo, matSteel);
    edgeBar.position.set(0, L.stageH - 0.028 * S, sz * (L.stageD * 0.5 + 0.006 * S));
    animGroup.add(edgeBar);
  }
  frontTrimGeo.dispose();

  const frontStepGeo = makeRoundedBox(L.tier1W + 0.34 * S, L.stageH * 0.54, 0.24 * S, 0.018 * S, 1, L.smoothness);
  const frontStep = markNamedPart(makeMesh('podium_front_step', frontStepGeo, matDarkSteel));
  frontStep.position.set(0, L.stageH * 0.27, L.stageD * 0.5 + 0.10 * S);
  animGroup.add(frontStep);
  frontStepGeo.dispose();

  const rearStepGeo = makeRoundedBox(L.tier1W + 0.24 * S, L.stageH * 0.54, 0.22 * S, 0.016 * S, 1, L.smoothness);
  const rearStep = makeMesh('podium_rear_step', rearStepGeo, matDarkSteel);
  rearStep.position.set(0, L.stageH * 0.27, -L.stageD * 0.5 - 0.09 * S);
  animGroup.add(rearStep);
  rearStepGeo.dispose();

  // 2. Stepped 1st / 2nd / 3rd Place Winner Tiers
  const tierDefs = [
    { rank: '1', label: '1ST', x: 0, z: L.tier1Z, w: L.tier1W, h: L.tier1H, stripe: pal.gold },
    { rank: '2', label: '2ND', x: L.tier2X, z: L.tierSideZ, w: L.tierSideW, h: L.tier2H, stripe: '#C8D2DC' },
    { rank: '3', label: '3RD', x: L.tier3X, z: L.tierSideZ, w: L.tierSideW, h: L.tier3H, stripe: '#CD8C52' }
  ];

  for (const td of tierDefs) {
    const bodyGeo = makeRoundedBox(td.w, td.h + 0.014 * S, L.tierD, 0.026 * S, 2, L.smoothness);
    const bodyMesh = markNamedPart(makeMesh(`podium_tier_${td.rank}`, bodyGeo, matTrim));
    bodyMesh.position.set(td.x, L.stageH + td.h * 0.5 - 0.007 * S, td.z);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(td.w + 0.036 * S, 0.044 * S, L.tierD + 0.036 * S, 0.012 * S, 1, 2.5));
    const cornice = makeMesh(`podium_tier_cap_${td.rank}`, corniceGeo, td.rank === '1' ? matGold : matSteel);
    cornice.position.set(td.x, L.stageH + td.h + 0.012 * S, td.z);
    animGroup.add(cornice);
    corniceGeo.dispose();

    const matGeo = makeRoundedBox(td.w - 0.08 * S, 0.024 * S, L.tierD - 0.08 * S, 0.010 * S, 1, 2.5);
    const topMat = makeMesh(`podium_tier_mat_${td.rank}`, matGeo, matRubber);
    topMat.position.set(td.x, L.stageH + td.h + 0.038 * S, td.z);
    animGroup.add(topMat);
    matGeo.dispose();

    const skirtGeo = makeRoundedBox(td.w + 0.026 * S, 0.048 * S, L.tierD + 0.026 * S, 0.010 * S, 1, 2.5);
    const skirt = makeMesh(`podium_tier_skirt_${td.rank}`, skirtGeo, matPrimary);
    skirt.position.set(td.x, L.stageH + 0.024 * S, td.z);
    animGroup.add(skirt);
    skirtGeo.dispose();

    const ledGeo = makeRoundedBox(td.w - 0.14 * S, 0.020 * S, 0.018 * S, 0.005 * S, 1, 2.4);
    const ledStrip = makeMesh(`podium_tier_led_${td.rank}`, ledGeo, matGlow, false);
    ledStrip.position.set(td.x, L.stageH + 0.058 * S, td.z + L.tierD * 0.5 + 0.006 * S);
    animGroup.add(ledStrip);
    ledGeo.dispose();

    const decalMat = makeCanvasDecal(`mat_podium_rank_${td.rank}_decal`, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E232B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = td.stripe;
      ctx2d.lineWidth = 12;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      const sq = 16;
      for (let i = 0; i < Math.floor((w - 32) / sq); i++) {
        ctx2d.fillStyle = i % 2 === 0 ? '#FFFFFF' : '#1E232B';
        ctx2d.fillRect(16 + i * sq, 16, sq, 14);
        ctx2d.fillStyle = i % 2 === 1 ? '#FFFFFF' : '#1E232B';
        ctx2d.fillRect(16 + i * sq, h - 30, sq, 14);
      }
      ctx2d.fillStyle = td.stripe;
      ctx2d.font = 'bold 138px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(td.rank, w * 0.5, h * 0.50, w - 48);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.fillText(td.label, w * 0.5, h * 0.80, w - 48);
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.14 });

    const badgeH = Math.min(td.h * 0.68, td.w * 0.62);
    mountSurfaceDecal(`podium_rank_badge_${td.rank}`, bodyMesh, decalMat, [badgeH, badgeH], {
      face: '+z',
      offsetUV: [0, 0.025 * S],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
  }

  // Rear Service Panel on 1st-Place Tier (back_34 detail)
  const rearPanelGeo = makeRecessedPanel(L.tier1W * 0.62, L.tier1H * 0.52, 0.045 * S, 0.036 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' });
  const rearPanel = makeMesh('podium_rear_service_panel', rearPanelGeo, matDarkSteel);
  rearPanel.position.set(0, L.stageH + L.tier1H * 0.48, L.tier1Z - L.tierD * 0.5 - 0.010 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  // 3. Side Motorsport Guardrails (Left & Right Stage Edges)
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.008 * S, 1, 2.5));
  const railZFront = L.stageD * 0.5 - 0.16 * S;
  const railZRear = -L.stageD * 0.5 + 0.34 * S;
  const railTopY = L.stageH + 0.68 * S;
  const railMidY = L.stageH + 0.38 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rx = sx * (L.stageW * 0.5 - 0.12 * S);
    for (const [pi, pz] of [[1, railZFront], [2, railZRear]]) {
      const flange = makeMesh(`podium_rail_flange_${tag}_${pi}`, flangeGeo, matDarkSteel);
      flange.position.set(rx, L.stageH + 0.012 * S, pz);
      animGroup.add(flange);
      makeStrutBetween(`podium_rail_post_${tag}_${pi}`, [rx, L.stageH, pz], [rx, railTopY, pz], 0.020 * S, matSteel, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });
    }
    makeStrutBetween(`podium_rail_top_${tag}`, [rx, railTopY, railZRear], [rx, railTopY, railZFront], 0.022 * S, matSteel, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween(`podium_rail_mid_${tag}`, [rx, railMidY, railZRear], [rx, railMidY, railZFront], 0.015 * S, matPrimary, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
  }
  flangeGeo.dispose();

  // 4. Optional Champion Trophy Cup, Champagne Bottles & Checkered Flags
  if (hasTrophyAndFlags) {
    const trophyBaseY = L.stageH + L.tier1H + 0.044 * S;
    const trophyZ = L.tier1Z + L.tierD * 0.24;
    const trophyPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.095 * S, 0.24 * S, 0.014 * S, 1, 2.5, 0.88));
    const trophyPlinth = markNamedPart(makeMesh('podium_trophy_base', trophyPlinthGeo, matDarkSteel));
    trophyPlinth.position.set(0, trophyBaseY + 0.044 * S, trophyZ);
    animGroup.add(trophyPlinth);
    trophyPlinthGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, 0],
      [0.082 * S, 0],
      [0.072 * S, 0.028 * S],
      [0.030 * S, 0.055 * S],
      [0.022 * S, 0.135 * S],
      [0.044 * S, 0.165 * S],
      [0.105 * S, 0.240 * S],
      [0.125 * S, 0.355 * S],
      [0.134 * S, 0.375 * S],
      [0.112 * S, 0.375 * S],
      [0.092 * S, 0.265 * S],
      [0, 0.220 * S]
    ], 14, null, 28);
    const cupMesh = markNamedPart(makeMesh('podium_champion_trophy', cupGeo, matGold));
    cupMesh.position.set(0, trophyBaseY + 0.088 * S, trophyZ);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const handleGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 12, Math.PI * 1.15);
    for (const sx of [-1, 1]) {
      const th = makeMesh(`podium_trophy_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matGold);
      th.position.set(sx * 0.115 * S, trophyBaseY + 0.365 * S, trophyZ);
      th.rotation.z = sx > 0 ? -Math.PI * 0.55 : Math.PI * 0.40;
      animGroup.add(th);
    }
    handleGeo.dispose();

    const bottleGeo = makeLatheProfile([
      [0, 0],
      [0.042 * S, 0],
      [0.044 * S, 0.165 * S],
      [0.036 * S, 0.215 * S],
      [0.016 * S, 0.265 * S],
      [0.017 * S, 0.325 * S],
      [0.020 * S, 0.335 * S],
      [0, 0.338 * S]
    ], 10, null, 30);
    const foilGeo = makeLatheProfile([
      [0, 0.255 * S],
      [0.018 * S, 0.255 * S],
      [0.019 * S, 0.328 * S],
      [0.021 * S, 0.339 * S],
      [0, 0.342 * S]
    ], 10, null, 30);
    const bottlePlacements = [
      { id: '2nd', x: L.tier2X - L.tierSideW * 0.30, y: L.stageH + L.tier2H + 0.044 * S, z: L.tierSideZ + L.tierD * 0.26 },
      { id: '3rd', x: L.tier3X + L.tierSideW * 0.30, y: L.stageH + L.tier3H + 0.044 * S, z: L.tierSideZ + L.tierD * 0.24 }
    ];
    for (const bp of bottlePlacements) {
      const bMesh = makeMesh(`podium_champagne_${bp.id}`, bottleGeo, matBottle);
      bMesh.position.set(bp.x, bp.y, bp.z);
      bMesh.rotation.y = (rand() - 0.5) * 0.5;
      animGroup.add(bMesh);
      const fMesh = makeMesh(`podium_champagne_foil_${bp.id}`, foilGeo, matGold);
      fMesh.position.copy(bMesh.position);
      fMesh.rotation.copy(bMesh.rotation);
      animGroup.add(fMesh);
    }
    bottleGeo.dispose();
    foilGeo.dispose();

    const matCheckerFlag = makeCanvasDecal('mat_podium_checker_flag', (ctx2d, w, h) => {
      const cols = 8;
      const rows = 5;
      const cw = w / cols;
      const ch = h / rows;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          ctx2d.fillStyle = (r + c) % 2 === 0 ? '#F8F9FA' : '#1B1F26';
          ctx2d.fillRect(c * cw, r * ch, cw + 1, ch + 1);
        }
      }
      ctx2d.strokeStyle = pal.gold;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 256, height: 160, roughness: 0.72, metalness: 0.02, doubleSide: true, transparent: false });

    const flagSocketGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.016 * S, 1, 2.5);
    const finialGeo = new THREE.SphereGeometry(0.032 * S, 8, 6);
    const flagW = 0.68 * S;
    const flagH = 0.42 * S;
    const flagGeo = makeSubdividedSheet(flagW, flagH, 0.010 * S, {
      segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.96, curveZ: 0.06 * S, pleatAmp: 0.024 * S, pleatCount: 2, centered: true
    });
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const fx = sx * (L.stageW * 0.5 - 0.16 * S);
      const fz = -L.stageD * 0.5 + 0.18 * S;
      const holder = makeMesh(`podium_flag_holder_${tag}`, flagSocketGeo, matDarkSteel);
      holder.position.set(fx, L.stageH + 0.06 * S, fz);
      animGroup.add(holder);

      const poleTopX = fx + sx * 0.34 * S;
      const poleTopY = L.stageH + 2.02 * S;
      const poleTopZ = fz - 0.06 * S;
      makeStrutBetween(`podium_flag_pole_${tag}`, [fx, L.stageH + 0.04 * S, fz], [poleTopX, poleTopY, poleTopZ], 0.018 * S, matSteel, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });

      const finial = makeMesh(`podium_flag_finial_${tag}`, finialGeo, matGold);
      finial.position.set(poleTopX, poleTopY + 0.020 * S, poleTopZ);
      animGroup.add(finial);

      const cloth = markNamedPart(makeMesh(`podium_checkered_flag_${tag}`, flagGeo, matCheckerFlag));
      cloth.position.set(poleTopX + sx * (flagW * 0.46), poleTopY - flagH * 0.52, poleTopZ + 0.02 * S);
      cloth.rotation.set(0, sx > 0 ? -0.18 : 0.18, sx > 0 ? -0.16 : 0.16);
      animGroup.add(cloth);
    }
    flagSocketGeo.dispose();
    finialGeo.dispose();
    flagGeo.dispose();
  }

  // 5. Optional Rear Sponsor Backdrop Wall, Truss Arch & Overhead Floodlight Bar
  let archBackdropMesh = null;
  if (hasBackdropArch) {
    const colBaseY = L.stageH;
    const colTopY = L.stageH + L.archH;
    const colSpreadZ = 0.09 * S;
    const colBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.30 * S, 0.016 * S, 1, 2.5));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const cx = sx * L.archColX;
      const cBase = makeMesh(`podium_arch_base_${tag}`, colBaseGeo, matDarkSteel);
      cBase.position.set(cx, colBaseY + 0.05 * S, L.archZ);
      animGroup.add(cBase);

      for (const sz of [-1, 1]) {
        const zLeg = L.archZ + sz * colSpreadZ;
        makeStrutBetween(`podium_truss_leg_${tag}_${sz > 0 ? 'f' : 'b'}`, [cx, colBaseY + 0.04 * S, zLeg], [cx, colTopY, zLeg], 0.028 * S, matSteel, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
      }
      for (let bi = 0; bi < 4; bi++) {
        const y0 = colBaseY + 0.20 * S + bi * ((L.archH - 0.55 * S) / 4);
        const y1 = y0 + (L.archH - 0.55 * S) / 4;
        makeStrutBetween(`podium_truss_brace_${tag}_${bi + 1}`, [cx, y0, L.archZ - colSpreadZ], [cx, y1, L.archZ + colSpreadZ], 0.015 * S, matDarkSteel, { embed: 0.014 * S, radialSeg: 6, parent: animGroup });
      }
    }
    colBaseGeo.dispose();

    // Sponsor Backdrop Wall Panel (Recessed front + structural X-bracing on back_34)
    const wallW = L.archColX * 2 - 0.14 * S;
    const wallH = L.archH - L.headerH - 0.18 * S;
    const wallCenterY = colBaseY + wallH * 0.5 + 0.08 * S;
    const wallGeo = makeRecessedPanel(wallW, wallH, 0.12 * S, 0.08 * S, 0.045 * S, 0.016 * S, { upAxis: '+z' });
    archBackdropMesh = markNamedPart(makeMesh('podium_sponsor_wall', wallGeo, matDarkSteel));
    archBackdropMesh.position.set(0, wallCenterY, L.archZ);
    animGroup.add(archBackdropMesh);
    wallGeo.dispose();

    const matSponsorDecal = makeCanvasDecal('mat_podium_sponsor_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1C222B';
      ctx2d.fillRect(0, 0, w, h);
      const grad = ctx2d.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, pal.primary);
      grad.addColorStop(0.5, '#1E2530');
      grad.addColorStop(1, pal.primary);
      ctx2d.fillStyle = grad;
      ctx2d.globalAlpha = 0.32;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.globalAlpha = 1.0;
      const sq = 22;
      for (let i = 0; i < Math.ceil(w / sq); i++) {
        ctx2d.fillStyle = i % 2 === 0 ? '#FFFFFF' : '#1A1E26';
        ctx2d.fillRect(i * sq, 12, sq, 16);
        ctx2d.fillStyle = i % 2 === 1 ? '#FFFFFF' : '#1A1E26';
        ctx2d.fillRect(i * sq, h - 28, sq, 16);
      }
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CHAMPIONS', w * 0.5, h * 0.34, w - 64);
      ctx2d.fillStyle = pal.gold;
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.fillText('MOTORSPORT CIRCUIT', w * 0.5, h * 0.56, w - 80);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.08, transparent: false });

    mountSurfaceDecal('podium_sponsor_graphics', archBackdropMesh, matSponsorDecal, [wallW - 0.22 * S, wallH - 0.22 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.045 * S,
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });

    // Rear X-brace struts behind sponsor wall so back_34 has rich industrial detail
    const rearBraceZ = L.archZ - 0.072 * S;
    makeStrutBetween('podium_wall_rear_x1', [-wallW * 0.46, colBaseY + 0.16 * S, rearBraceZ], [wallW * 0.46, colBaseY + wallH, rearBraceZ], 0.018 * S, matSteel, { embed: 0.015 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween('podium_wall_rear_x2', [wallW * 0.46, colBaseY + 0.16 * S, rearBraceZ], [-wallW * 0.46, colBaseY + wallH, rearBraceZ], 0.018 * S, matSteel, { embed: 0.015 * S, radialSeg: 6, parent: animGroup });

    // Overhead Header Beam & Illuminated "GRAND PRIX" Signboard
    const headerW = L.stageW + 0.16 * S;
    const headerY = colTopY - L.headerH * 0.32;
    const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(headerW, L.headerH, 0.34 * S, 0.036 * S, 2, L.smoothness));
    const headerMesh = markNamedPart(makeMesh('podium_arch_header', headerGeo, matPrimary));
    headerMesh.position.set(0, headerY, L.archZ + 0.02 * S);
    animGroup.add(headerMesh);
    headerGeo.dispose();

    const matHeaderDecal = makeCanvasDecal('mat_podium_header_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181C24';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.gold;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 58px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('GRAND PRIX WINNERS', w * 0.5, h * 0.52, w - 44);
    }, {
      width: 512, height: 128, roughness: 0.28, metalness: 0.10, transparent: false,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
      nightUseAccent: true
    });
    mountSurfaceDecal('podium_header_sign', headerMesh, matHeaderDecal, [headerW - 0.30 * S, L.headerH - 0.10 * S], {
      face: '+z',
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });

    // Top Crest Finial above Header
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.36 * S, 0], [0.36 * S, 0], [0.24 * S, 0.22 * S], [0, 0.30 * S], [-0.24 * S, 0.22 * S]],
      0.06 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 1 }
    ));
    const crest = makeMesh('podium_arch_crest', crestGeo, matGold);
    crest.position.set(0, headerY + L.headerH * 0.5 - 0.015 * S, L.archZ + 0.02 * S);
    animGroup.add(crest);
    crestGeo.dispose();

    // 3 Overhead Ceremony Spotlights mounted on a forward light bar
    const lampBarY = headerY + L.headerH * 0.5 + 0.06 * S;
    const lampBarZ = L.archZ + 0.30 * S;
    makeStrutBetween('podium_light_bar', [-L.archColX * 0.78, lampBarY, lampBarZ], [L.archColX * 0.78, lampBarY, lampBarZ], 0.022 * S, matSteel, { embed: 0.01 * S, radialSeg: 8, parent: animGroup });
    for (const sx of [-1, 1]) {
      makeStrutBetween(`podium_light_arm_${sx > 0 ? 'l' : 'r'}`, [sx * L.archColX * 0.62, headerY + L.headerH * 0.42, L.archZ + 0.06 * S], [sx * L.archColX * 0.62, lampBarY, lampBarZ], 0.018 * S, matDarkSteel, { embed: 0.018 * S, radialSeg: 6, parent: animGroup });
    }

    const lampBodyGeo = makeRoundedBox(0.22 * S, 0.14 * S, 0.18 * S, 0.022 * S, 1, 2.5);
    const lampLensGeo = makeRoundedBox(0.17 * S, 0.095 * S, 0.024 * S, 0.008 * S, 1, 2.4);
    for (const [li, lx] of [[1, -L.archColX * 0.56], [2, 0], [3, L.archColX * 0.56]]) {
      const lBody = makeMesh(`podium_spotlight_${li}`, lampBodyGeo, matDarkSteel);
      lBody.position.set(lx, lampBarY - 0.05 * S, lampBarZ + 0.05 * S);
      lBody.rotation.x = 0.42;
      animGroup.add(lBody);
      const lLens = makeMesh(`podium_spotlight_lens_${li}`, lampLensGeo, matGlow, false);
      lLens.position.set(lx, lampBarY - 0.088 * S, lampBarZ + 0.132 * S);
      lLens.rotation.x = 0.42;
      animGroup.add(lLens);
    }
    lampBodyGeo.dispose();
    lampLensGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0, L.stageH + L.tier1H + 0.050 * S, L.tier1Z - 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.tier2X, L.stageH + L.tier2H + 0.050 * S, L.tierSideZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_3', animGroup, [L.tier3X, L.stageH + L.tier3H + 0.050 * S, L.tierSideZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, hasBackdropArch ? (L.stageH + L.archH + 0.24 * S) : (L.stageH + L.tier1H + 0.050 * S), hasBackdropArch ? (L.archZ + 0.02 * S) : L.tier1Z], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([stageMesh, frontStep], {
    name: 'col_podium_stage',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (archBackdropMesh) {
    addAutoCollider(archBackdropMesh, {
      name: 'col_podium_backdrop',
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