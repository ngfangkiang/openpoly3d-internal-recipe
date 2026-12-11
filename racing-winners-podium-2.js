// Asset: racing_winners_podium | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Three-tier Grand Prix winners' podium with optional overhead gantry arch, skinned checkered flags, and trophy display.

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
  affordances: ['placeable_floor', 'victory_stage', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['racing', 'podium', 'motorsport', 'trophy', 'victory', 'stage', 'grand_prix'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Top center of 1st-place gold winner tier',
    slot_2: 'Top center of 2nd-place silver runner-up tier',
    slot_3: 'Top center of 3rd-place bronze tier',
    front_entry: 'Front center floor approach facing the podium'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'grand_prix_red',
      options: ['grand_prix_red', 'apex_carbon', 'champagne_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podiumWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.4,
      max: 3.8,
      step: 0.1
    },
    hasGantryArch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTrophyDisplay: {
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
      label: 'Grand Prix Hero Podium',
      values: { colorway: 'grand_prix_red', accentColor: '', podiumWidth: 3.0, hasGantryArch: true, hasTrophyDisplay: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trackside Stand',
      values: { colorway: 'apex_carbon', accentColor: '', podiumWidth: 2.4, hasGantryArch: false, hasTrophyDisplay: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Championship Arena Stage',
      values: { colorway: 'champagne_gold', accentColor: '', podiumWidth: 3.8, hasGantryArch: true, hasTrophyDisplay: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Circuit Ceremony',
      values: { colorway: 'apex_carbon', accentColor: '#00E5FF', podiumWidth: 3.1, hasGantryArch: true, hasTrophyDisplay: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Gantry Stage',
      values: { colorway: 'champagne_gold', accentColor: '#FF9E2C', podiumWidth: 3.2, hasGantryArch: true, hasTrophyDisplay: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'checkered_start_gantry',
    'racing_tire_barrier',
    'grand_prix_trophy_cup',
    'pit_lane_timing_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['grand_prix_red', 'apex_carbon', 'champagne_gold'], 'grand_prix_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podiumWidth = clamp(options.podiumWidth, 2.4, 3.8, 3.0);
  const hasGantryArch = options.hasGantryArch !== undefined ? Boolean(options.hasGantryArch) : true;
  const hasTrophyDisplay = options.hasTrophyDisplay !== undefined ? Boolean(options.hasTrophyDisplay) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, podiumWidth, hasGantryArch, hasTrophyDisplay, nightMode, scale: scaleVal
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
    grand_prix_red: {
      body: '#C93B4B',
      carbon: '#2B303A',
      carpet: '#8E2433',
      stage: '#383E4A',
      metal: '#B8C4D0',
      glow: '#FF9E2C'
    },
    apex_carbon: {
      body: '#353C4A',
      carbon: '#1F242D',
      carpet: '#263852',
      stage: '#2A2F38',
      metal: '#C4D0DC',
      glow: '#00E5FF'
    },
    champagne_gold: {
      body: '#F2ECE1',
      carbon: '#2F3440',
      carpet: '#2E5A88',
      stage: '#3C424E',
      metal: '#D4A24C',
      glow: '#FFCA3A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.grand_prix_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const stageW = (podiumWidth + 0.56) * S;
  const stageD = 1.56 * S;
  const stageH = 0.14 * S;
  const w1 = podiumWidth * 0.35 * S;
  const w2 = podiumWidth * 0.305 * S;
  const w3 = podiumWidth * 0.305 * S;
  const h1 = 0.76 * S;
  const h2 = 0.54 * S;
  const h3 = 0.36 * S;
  const d1 = 0.88 * S;
  const d2 = 0.82 * S;
  const d3 = 0.82 * S;
  const tierGap = 0.016 * S;
  const tierZ = 0.08 * S;
  const x2 = -(w1 * 0.5 + w2 * 0.5 + tierGap);
  const x3 = w1 * 0.5 + w3 * 0.5 + tierGap;
  const backWallZ = -0.52 * S;
  const backWallW = podiumWidth * 0.96 * S;
  const backWallH = 1.62 * S;
  const gantryH = 2.62 * S;
  const pillarX = stageW * 0.5 - 0.14 * S;

  const L = strictLayout({
    S, smooth, stageW, stageD, stageH,
    w1, w2, w3, h1, h2, h3, d1, d2, d3,
    tierGap, tierZ, x2, x3,
    backWallZ, backWallW, backWallH, gantryH, pillarX
  });

  const matStage = makeMat('mat_podium_stage', 'stone_mineral', {
    color: pal.stage, roughness: 0.88, metalness: 0.03, microKind: 'rubber'
  });
  const matCarpet = makeMat('mat_podium_carpet', 'cloth_accent', {
    color: pal.carpet, roughness: 0.84, metalness: 0.02, microKind: 'cloth'
  });
  const matBody = makeMat('mat_podium_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines'
  });
  const matCarbon = makeMat('mat_podium_carbon', 'secondary_trim', {
    color: pal.carbon, roughness: 0.50, metalness: 0.12, microKind: 'carbon_weave'
  });
  const matMetal = makeMat('mat_podium_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGold = makeMat('mat_podium_gold', 'metal_hardware', {
    color: '#E6B84C', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSilver = makeMat('mat_podium_silver', 'metal_hardware', {
    color: '#D2DCE6', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBronze = makeMat('mat_podium_bronze', 'metal_hardware', {
    color: '#C27A48', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBottle = makeMat('mat_podium_bottle', 'glass_clear', {
    color: '#1E5B3A', roughness: 0.12, metalness: 0.14
  });
  const matGlow = makeMat('mat_podium_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.grand_prix_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_podium_stage) matByName.mat_podium_stage.color.set(p.stage);
    if (matByName.mat_podium_carpet) matByName.mat_podium_carpet.color.set(p.carpet);
    if (matByName.mat_podium_body) matByName.mat_podium_body.color.set(p.body);
    if (matByName.mat_podium_carbon) matByName.mat_podium_carbon.color.set(p.carbon);
    if (matByName.mat_podium_metal) matByName.mat_podium_metal.color.set(p.metal);
    if (matByName.mat_podium_glow) {
      matByName.mat_podium_glow.color.set(gHex);
      setDayEmissive(matByName.mat_podium_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_podium_glow, gHex, 1.55);
    }
  });

  // Base stage plinth + inset carpet runner + front approach step
  const stageGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stageW, L.stageH, L.stageD, 0.032 * S, 2, L.smooth));
  const stageBase = markNamedPart(makeMesh('podium_stage_base', stageGeo, matStage));
  stageBase.position.set(0, L.stageH * 0.5, 0);
  animGroup.add(stageBase);
  stageGeo.dispose();

  const carpetGeo = makeRoundedBox(L.stageW - 0.14 * S, 0.018 * S, L.stageD - 0.14 * S, 0.008 * S, 1, 2.4);
  const stageCarpet = markNamedPart(makeMesh('podium_stage_carpet', carpetGeo, matCarpet));
  stageCarpet.position.set(0, L.stageH + 0.004 * S, 0);
  animGroup.add(stageCarpet);
  carpetGeo.dispose();

  const frontStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w1 * 1.18, L.stageH * 0.56, 0.24 * S, 0.016 * S, 1, 2.5));
  const frontStep = makeMesh('podium_front_step', frontStepGeo, matCarbon);
  frontStep.position.set(0, L.stageH * 0.28, L.stageD * 0.5 + 0.09 * S);
  animGroup.add(frontStep);
  frontStepGeo.dispose();

  const frontLedGeo = makeRoundedBox(L.stageW - 0.28 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const frontLed = makeMesh('podium_stage_front_led', frontLedGeo, matGlow, false);
  frontLed.position.set(0, L.stageH * 0.52, L.stageD * 0.5 + 0.006 * S);
  animGroup.add(frontLed);
  frontLedGeo.dispose();

  // Helper to build rank badge decals
  const makeRankDecal = (rankStr, ringHex, bgHex) => makeCanvasDecal(`mat_podium_rank_${rankStr}`, (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = bgHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = ringHex;
    ctx2d.lineWidth = 18;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = ringHex;
    ctx2d.font = 'bold 124px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(rankStr, w * 0.5, h * 0.53, w * 0.58);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.25 });

  // Three stepped winner tiers (1st center, 2nd viewer-left -X, 3rd viewer-right +X)
  const tierConfigs = [
    { rank: '1', x: 0, w: L.w1, h: L.h1, d: L.d1, trimMat: matGold, ringHex: '#F2C14E', bgHex: '#232832' },
    { rank: '2', x: L.x2, w: L.w2, h: L.h2, d: L.d2, trimMat: matSilver, ringHex: '#D8E2EC', bgHex: '#232832' },
    { rank: '3', x: L.x3, w: L.w3, h: L.h3, d: L.d3, trimMat: matBronze, ringHex: '#D68954', bgHex: '#232832' }
  ];

  const tierMeshes = {};
  for (const cfg of tierConfigs) {
    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(cfg.w, cfg.h, cfg.d, 0.028 * S, 2, L.smooth, 0.97));
    const tierBody = markNamedPart(makeMesh(`podium_tier_${cfg.rank}`, bodyGeo, matBody));
    tierBody.position.set(cfg.x, L.stageH + cfg.h * 0.5 - 0.012 * S, L.tierZ);
    animGroup.add(tierBody);
    tierMeshes[cfg.rank] = tierBody;
    bodyGeo.dispose();

    const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(cfg.w + 0.024 * S, 0.044 * S, cfg.d + 0.024 * S, 0.012 * S, 1, 2.5));
    const tierTrim = makeMesh(`podium_trim_${cfg.rank}`, trimGeo, cfg.trimMat);
    tierTrim.position.set(cfg.x, L.stageH + cfg.h - 0.022 * S, L.tierZ);
    animGroup.add(tierTrim);
    trimGeo.dispose();

    const deckGeo = makeRoundedBox(cfg.w - 0.06 * S, 0.016 * S, cfg.d - 0.06 * S, 0.006 * S, 1, 2.4);
    const tierDeck = makeMesh(`podium_deck_${cfg.rank}`, deckGeo, matCarbon);
    tierDeck.position.set(cfg.x, L.stageH + cfg.h + 0.004 * S, L.tierZ);
    animGroup.add(tierDeck);
    deckGeo.dispose();

    const ledGeo = makeRoundedBox(cfg.w - 0.12 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.4);
    const tierLed = makeMesh(`podium_led_${cfg.rank}`, ledGeo, matGlow, false);
    tierLed.position.set(cfg.x, L.stageH + cfg.h - 0.058 * S, L.tierZ + cfg.d * 0.5 + 0.006 * S);
    animGroup.add(tierLed);
    ledGeo.dispose();

    const badgeSize = Math.min(cfg.w * 0.54, cfg.h * 0.68);
    const matRank = makeRankDecal(cfg.rank, cfg.ringHex, cfg.bgHex);
    mountSurfaceDecal(`podium_badge_${cfg.rank}`, tierBody, matRank, [badgeSize, badgeSize], {
      face: '+z',
      shape: 'circle',
      offsetUV: [0, -0.02 * S],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
  }

  // Rear access steps on back_34 so racers can climb up cleanly
  const rearStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.19 * S, 0.28 * S, 0.014 * S, 1, 2.5));
  for (const [sideTag, sx] of [['l', L.x2], ['r', L.x3]]) {
    const rStep = makeMesh(`podium_rear_step_${sideTag}`, rearStepGeo, matCarbon);
    rStep.position.set(sx, L.stageH + 0.095 * S - 0.01 * S, L.tierZ - L.d2 * 0.5 - 0.12 * S);
    animGroup.add(rStep);
  }
  rearStepGeo.dispose();

  // Four corner safety bollards on stage perimeter
  const bollardGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.058 * S, 0.03 * S],
    [0.036 * S, 0.045 * S], [0.032 * S, 0.24 * S], [0.042 * S, 0.26 * S], [0, 0.275 * S]
  ], 10);
  const bollardCoords = [
    ['fl', -L.stageW * 0.45, L.stageD * 0.42],
    ['fr', L.stageW * 0.45, L.stageD * 0.42],
    ['bl', -L.stageW * 0.45, -L.stageD * 0.42],
    ['br', L.stageW * 0.45, -L.stageD * 0.42]
  ];
  for (const [tag, bx, bz] of bollardCoords) {
    const bol = makeMesh(`podium_bollard_${tag}`, bollardGeo, matMetal);
    bol.position.set(bx, L.stageH - 0.01 * S, bz);
    animGroup.add(bol);
  }
  bollardGeo.dispose();

  // Rear sponsor backdrop wall + recessed board + rear structural braces & power box
  const wallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.backWallW, L.backWallH, 0.14 * S, 0.026 * S, 2, L.smooth));
  const backdropWall = markNamedPart(makeMesh('podium_backdrop_wall', wallGeo, matCarbon));
  backdropWall.position.set(0, L.stageH + L.backWallH * 0.5 - 0.015 * S, L.backWallZ);
  animGroup.add(backdropWall);
  wallGeo.dispose();

  const boardGeo = makeRecessedPanel(L.backWallW - 0.16 * S, L.backWallH * 0.52, 0.08 * S, 0.055 * S, 0.042 * S, 0.012 * S, { upAxis: '+z' });
  const sponsorBoard = markNamedPart(makeMesh('podium_sponsor_board', boardGeo, matMetal));
  sponsorBoard.position.set(0, L.stageH + L.backWallH * 0.68, L.backWallZ + 0.085 * S);
  animGroup.add(sponsorBoard);
  boardGeo.dispose();

  const matSponsorDecal = makeCanvasDecal('mat_podium_sponsor_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232C';
    ctx2d.fillRect(0, 0, w, h);
    const sq = 24;
    for (let gx = 0; gx < w; gx += sq) {
      for (let gy = 0; gy < 48; gy += sq) {
        ctx2d.fillStyle = ((gx / sq + gy / sq) % 2 === 0) ? '#F4F7FA' : '#232832';
        ctx2d.fillRect(gx, gy, sq, sq);
        ctx2d.fillRect(gx, h - 48 + gy, sq, sq);
      }
    }
    ctx2d.fillStyle = pal.body;
    ctx2d.fillRect(24, 56, w - 48, h - 112);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(32, 64, w - 64, h - 128);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GRAND PRIX', w * 0.5, h * 0.5, w - 96);
  }, { width: 512, height: 256, transparent: false, roughness: 0.36, metalness: 0.10 });
  mountSurfaceDecal('podium_sponsor_banner', sponsorBoard, matSponsorDecal, [L.backWallW - 0.32 * S, L.backWallH * 0.42], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.032 * S,
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Back-view engineering detail: diagonal support struts + rear power distribution box
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `podium_rear_brace_${sx > 0 ? 'r' : 'l'}`,
      [sx * L.backWallW * 0.36, L.stageH + L.backWallH * 0.72, L.backWallZ - 0.05 * S],
      [sx * L.backWallW * 0.40, L.stageH + 0.02 * S, -L.stageD * 0.44],
      0.032 * S, matMetal, { embed: 0.025 * S, parent: animGroup }
    );
  }

  const powerBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.34 * S, 0.14 * S, 0.016 * S, 1, 2.5));
  const powerBox = makeMesh('podium_rear_power_box', powerBoxGeo, matStage);
  powerBox.position.set(0.28 * S, L.stageH + 0.34 * S, L.backWallZ - 0.11 * S);
  animGroup.add(powerBox);
  powerBoxGeo.dispose();

  const powerStatus = makeMesh('podium_power_status_led', new THREE.SphereGeometry(0.018 * S, 8, 6), matGlow, false);
  powerStatus.position.set(0.38 * S, L.stageH + 0.42 * S, L.backWallZ - 0.185 * S);
  animGroup.add(powerStatus);

  // Optional Overhead Gantry Arch, Spotlights, Digital Header & Skinned Checkered Flags
  const gantryGroup = new THREE.Group();
  gantryGroup.name = 'podium_gantry_group';
  animGroup.add(gantryGroup);

  if (hasGantryArch) {
    const colH = L.gantryH - L.stageH;
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, colH, 0.18 * S, 0.022 * S, 2, 2.5));
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.14 * S, 0.28 * S, 0.02 * S, 1, 2.5));
    for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
      const cx = sx * L.pillarX;
      const col = markNamedPart(makeMesh(`podium_gantry_pillar_${sideTag}`, colGeo, matMetal));
      col.position.set(cx, L.stageH + colH * 0.5 - 0.02 * S, L.backWallZ);
      gantryGroup.add(col);

      const foot = makeMesh(`podium_gantry_foot_${sideTag}`, footGeo, matCarbon);
      foot.position.set(cx, L.stageH + 0.055 * S, L.backWallZ);
      gantryGroup.add(foot);

      makeStrutBetween(
        `podium_gantry_gusset_${sideTag}`,
        [cx, L.gantryH - 0.55 * S, L.backWallZ],
        [cx - sx * 0.48 * S, L.gantryH - 0.12 * S, L.backWallZ],
        0.028 * S, matCarbon, { embed: 0.03 * S, parent: gantryGroup }
      );
    }
    colGeo.dispose();
    footGeo.dispose();

    const headerW = L.pillarX * 2 + 0.34 * S;
    const headerH = 0.34 * S;
    const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(headerW, headerH, 0.26 * S, 0.032 * S, 2, L.smooth));
    const gantryHeader = markNamedPart(makeMesh('podium_gantry_header', headerGeo, matCarbon));
    gantryHeader.position.set(0, L.gantryH, L.backWallZ + 0.04 * S);
    gantryGroup.add(gantryHeader);
    headerGeo.dispose();

    const headerStripGeo = makeRoundedBox(headerW - 0.18 * S, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.4);
    const headerStrip = makeMesh('podium_gantry_top_led', headerStripGeo, matGlow, false);
    headerStrip.position.set(0, L.gantryH + headerH * 0.5 + 0.006 * S, L.backWallZ + 0.12 * S);
    gantryGroup.add(headerStrip);
    headerStripGeo.dispose();

    const matHeaderSign = makeCanvasDecal('mat_podium_header_sign', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141820';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CHAMPIONS PODIUM', w * 0.5, h * 0.52, w - 48);
    }, {
      width: 512, height: 128, transparent: false, roughness: 0.22, metalness: 0.1,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('podium_gantry_sign_decal', gantryHeader, matHeaderSign, [headerW * 0.72, headerH * 0.68], {
      face: '+z',
      surfaceOffset: 0.006 * S,
      parent: gantryGroup
    });

    // Three overhead spotlight cans aimed down at the winner tiers
    const canGeo = makeLatheProfile([
      [0, 0], [0.055 * S, 0], [0.068 * S, 0.11 * S], [0.048 * S, 0.14 * S], [0, 0.14 * S]
    ], 10);
    const lensGeo = new THREE.SphereGeometry(0.048 * S, 10, 8);
    for (const [si, sx] of [[1, -L.w1 * 0.95], [2, 0], [3, L.w1 * 0.95]]) {
      const spotPivot = new THREE.Group();
      spotPivot.position.set(sx, L.gantryH - headerH * 0.5 - 0.02 * S, L.backWallZ + 0.15 * S);
      spotPivot.rotation.x = 0.55;
      const can = makeMesh(`podium_spotlight_can_${si}`, canGeo, matMetal);
      can.position.set(0, -0.06 * S, 0);
      const lens = makeMesh(`podium_spotlight_lens_${si}`, lensGeo, matGlow, false);
      lens.position.set(0, -0.065 * S, 0);
      lens.scale.set(1, 0.38, 1);
      spotPivot.add(can, lens);
      gantryGroup.add(spotPivot);
    }
    canGeo.dispose();
    lensGeo.dispose();

    // Twin skinned checkered victory flags mounted at top of gantry pillars
    const matFlag = makeCanvasDecal('mat_podium_checkered_flag', (ctx2d, w, h) => {
      const cols = 8;
      const rows = 5;
      const cw = w / cols;
      const ch = h / rows;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          ctx2d.fillStyle = ((r + c) % 2 === 0) ? '#F6F8FB' : '#1D222B';
          ctx2d.fillRect(c * cw, r * ch, cw, ch);
        }
      }
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(5, 5, w - 10, h - 10);
    }, { width: 256, height: 160, doubleSide: true, roughness: 0.72, metalness: 0.02 });

    const poleH = 0.88 * S;
    const poleGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.022 * S, poleH], [0.042 * S, poleH + 0.04 * S], [0, poleH + 0.08 * S]
    ], 10);

    for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
      const px = sx * (L.pillarX + 0.02 * S);
      const py = L.gantryH + headerH * 0.5 - 0.03 * S;
      const pole = makeMesh(`podium_flagpole_${sideTag}`, poleGeo, matGold);
      pole.position.set(px, py, L.backWallZ + 0.02 * S);
      gantryGroup.add(pole);

      const flagW = 0.56 * S;
      const flagH = 0.36 * S;
      const flagGeo = makeSubdividedSheet(flagW, flagH, 0.008 * S, {
        segX: 8, segY: 4, pleatAmp: 0.028 * S, pleatCount: 2, centered: true
      });
      flagGeo.translate(sx * (flagW * 0.5 + 0.015 * S), 0, 0);
      const flagRig = bindAutoSkinByAxis(`podium_flag_${sideTag}`, flagGeo, matFlag, {
        boneCount: 3,
        bonePrefix: `flag_${sideTag}`,
        axis: 'x',
        invert: sx < 0,
        pinRoot: true,
        parent: animGroup
      });
      flagRig.group.position.set(px, py + poleH - flagH * 0.55, L.backWallZ + 0.02 * S);
      flagRig.mesh.receiveShadow = false;
      flagGeo.dispose();
    }
    poleGeo.dispose();
  }

  // Optional Championship Trophy Cup & Champagne Bottles
  if (hasTrophyDisplay) {
    const trophyPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.012 * S, 1, 2.5));
    const trophyPlinth = markNamedPart(makeMesh('podium_trophy_plinth', trophyPlinthGeo, matCarbon));
    const trophyX = 0;
    const trophyZ = L.tierZ + L.d1 * 0.30;
    const trophyBaseY = L.stageH + L.h1 + 0.010 * S;
    trophyPlinth.position.set(trophyX, trophyBaseY + 0.035 * S, trophyZ);
    animGroup.add(trophyPlinth);
    trophyPlinthGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.09 * S, 0.03 * S], [0.032 * S, 0.075 * S],
      [0.026 * S, 0.14 * S], [0.055 * S, 0.18 * S], [0.115 * S, 0.28 * S],
      [0.132 * S, 0.37 * S], [0.118 * S, 0.385 * S], [0.098 * S, 0.36 * S],
      [0.072 * S, 0.24 * S], [0, 0.22 * S]
    ], 16);
    const trophyCup = markNamedPart(makeMesh('podium_champion_trophy', cupGeo, matGold));
    trophyCup.position.set(trophyX, trophyBaseY + 0.068 * S, trophyZ);
    animGroup.add(trophyCup);
    cupGeo.dispose();

    for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
      const handleGeo = makeTaperedTube([
        [sx * 0.082 * S, 0.21 * S, 0],
        [sx * 0.175 * S, 0.26 * S, 0],
        [sx * 0.182 * S, 0.33 * S, 0],
        [sx * 0.112 * S, 0.355 * S, 0]
      ], 0.014 * S, 10, 8, { capEnds: true });
      const handle = makeMesh(`podium_trophy_handle_${sideTag}`, handleGeo, matGold);
      handle.position.set(trophyX, trophyBaseY + 0.068 * S, trophyZ);
      animGroup.add(handle);
      handleGeo.dispose();
    }

    // Celebratory champagne bottles resting on 2nd & 3rd tier front corners
    const bottleGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.046 * S, 0.15 * S], [0.036 * S, 0.21 * S],
      [0.018 * S, 0.27 * S], [0.020 * S, 0.315 * S], [0, 0.32 * S]
    ], 12);
    const foilGeo = makeLatheProfile([
      [0, 0.255 * S], [0.022 * S, 0.255 * S], [0.022 * S, 0.322 * S], [0, 0.326 * S]
    ], 10);

    const bottleSpots = [
      ['l', L.x2 - L.w2 * 0.28, L.stageH + L.h2 + 0.008 * S, L.tierZ + L.d2 * 0.28],
      ['r', L.x3 + L.w3 * 0.28, L.stageH + L.h3 + 0.008 * S, L.tierZ + L.d3 * 0.28]
    ];
    for (const [bTag, bx, by, bz] of bottleSpots) {
      const bottle = makeMesh(`podium_champagne_bottle_${bTag}`, bottleGeo, matBottle);
      bottle.position.set(bx, by, bz);
      const foil = makeMesh(`podium_champagne_foil_${bTag}`, foilGeo, matGold);
      foil.position.set(bx, by, bz);
      animGroup.add(bottle, foil);
    }
    bottleGeo.dispose();
    foilGeo.dispose();
  }

  // Standard Sockets
  addSocket('slot_1', animGroup, [0, L.stageH + L.h1 + 0.012 * S, L.tierZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.x2, L.stageH + L.h2 + 0.012 * S, L.tierZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('slot_3', animGroup, [L.x3, L.stageH + L.h3 + 0.012 * S, L.tierZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.stageD * 0.5 + 0.35 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  // Analytical Colliders
  addAutoCollider([stageBase, tierMeshes['1'], tierMeshes['2'], tierMeshes['3']], {
    name: 'col_podium_tiers',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(hasGantryArch ? [backdropWall, gantryGroup] : [backdropWall], {
    name: 'col_podium_backdrop',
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