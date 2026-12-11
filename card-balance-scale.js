// Asset: card_balance_scale | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi tabletop card balance scale with zeroed lever_pivot & counter-leveled card trays.
// Materials: Walnut/obsidian/ivory plinth, brushed brass beam & chains, velvet tray felt, crisp card decals, glowing balance gem.

export const meta = {
  id: 'card_balance_scale',
  name: 'Card Balance Scale',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'card_tray_slots', 'customizable_colorway'],
  sceneTags: ['card', 'balance', 'scale', 'tabletop', 'boardgame', 'brass', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left velvet card weighing tray center for playing cards, tokens, or small pickups',
    slot_2: 'Right velvet card weighing tray center for playing cards, tokens, or small pickups',
    top_stack: 'Top spire finial apex for floating status VFX or turn indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'obsidian_casino', 'ivory_arcane']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.58,
      max: 0.96,
      step: 0.04
    },
    hasLoadedCards: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltBalance: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.1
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Brass Scale',
      values: { colorway: 'royal_brass', accentColor: '', beamSpan: 0.76, hasLoadedCards: true, tiltBalance: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Scale',
      values: { colorway: 'obsidian_casino', accentColor: '', beamSpan: 0.58, hasLoadedCards: false, tiltBalance: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand High-Stakes Scale',
      values: { colorway: 'royal_brass', accentColor: '', beamSpan: 0.96, hasLoadedCards: true, tiltBalance: -0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Midnight Wager',
      values: { colorway: 'ivory_arcane', accentColor: '#00E5FF', beamSpan: 0.80, hasLoadedCards: true, tiltBalance: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Casino Scale',
      values: { colorway: 'obsidian_casino', accentColor: '#FF3B6B', beamSpan: 0.92, hasLoadedCards: false, tiltBalance: -0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tarot_card_deck',
    'brass_wager_tokens',
    'velvet_dice_tray',
    'dealer_hourglass'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'obsidian_casino', 'ivory_arcane'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamSpan = clamp(options.beamSpan, 0.58, 0.96, 0.76);
  const hasLoadedCards = options.hasLoadedCards !== undefined ? Boolean(options.hasLoadedCards) : true;
  const tiltBalance = clamp(options.tiltBalance, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamSpan, hasLoadedCards, tiltBalance, nightMode, scale: scaleVal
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
    royal_brass:     { base: '#6E4726', felt: '#8C2332', brass: '#D4A24C', iron: '#3A414A', card: '#FFF6E5', gem: '#FF9E2C' },
    obsidian_casino: { base: '#2E333B', felt: '#1E6B4B', brass: '#E0B256', iron: '#4B5360', card: '#F7F3EA', gem: '#FF3B6B' },
    ivory_arcane:    { base: '#E2D8C8', felt: '#2F4D8F', brass: '#C99B48', iron: '#474D5C', card: '#FFF9EE', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const beamW = beamSpan * S;
  const baseW = Math.max(0.36 * S, beamW * 0.56);
  const baseD = 0.28 * S;
  const footH = 0.032 * S;
  const baseH = 0.052 * S;
  const tierW = baseW - 0.056 * S;
  const tierD = baseD - 0.056 * S;
  const tierH = 0.034 * S;
  const plinthTopY = footH + baseH + tierH - 0.004 * S;
  const fulcrumY = 0.68 * S;
  const finialTopY = fulcrumY + 0.195 * S;
  const hookX = beamW * 0.48;
  const hookY = -0.008 * S;
  const chainDrop = 0.31 * S;
  const trayW = 0.21 * S;
  const trayD = 0.16 * S;
  const trayH = 0.026 * S;
  const maxTiltRad = 18 * Math.PI / 180;
  const tiltRad = -tiltBalance * maxTiltRad;
  const rDial = 0.058 * S;
  const rAxle = 0.014 * S;

  const L = strictLayout({
    S, beamW, baseW, baseD, footH, baseH, tierW, tierD, tierH,
    plinthTopY, fulcrumY, finialTopY, hookX, hookY, chainDrop,
    trayW, trayD, trayH, maxTiltRad, tiltRad, rDial, rAxle,
    hasLoadedCards: hasLoadedCards ? 1 : 0
  });

  const smoothVal = roleProfile ? Math.min(2.6, Math.max(2.2, roleProfile.smoothness)) : 2.35;

  const matBase = makeMat('mat_scale_base', 'wood_natural', {
    color: pal.base, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matFelt = makeMat('mat_scale_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_scale_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_scale_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
  });
  const matCard = makeMat('mat_scale_card', 'primary_surface', {
    color: pal.card, roughness: 0.46, metalness: 0.02
  });
  const matGem = makeMat('mat_scale_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_scale_base) matByName.mat_scale_base.color.set(p.base);
    if (matByName.mat_scale_felt) matByName.mat_scale_felt.color.set(p.felt);
    if (matByName.mat_scale_brass) matByName.mat_scale_brass.color.set(p.brass);
    if (matByName.mat_scale_iron) matByName.mat_scale_iron.color.set(p.iron);
    if (matByName.mat_scale_card) matByName.mat_scale_card.color.set(p.card);
    if (matByName.mat_scale_gem) {
      matByName.mat_scale_gem.color.set(gHex);
      setDayEmissive(matByName.mat_scale_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_scale_gem, gHex, 1.40);
    }
  });

  const matPlaqueDecal = makeCanvasDecal('mat_scale_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7E1A0';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EQUILIBRIUM', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.38 });

  const matDialDecal = makeCanvasDecal('mat_scale_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#B88934';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3A414A';
    for (let i = -4; i <= 4; i++) {
      const ang = -Math.PI * 0.5 + i * 0.22;
      const inner = i === 0 ? r * 0.54 : r * 0.68;
      ctx2d.lineWidth = i === 0 ? 7 : 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * inner, cy + Math.sin(ang) * inner);
      ctx2d.lineTo(cx + Math.cos(ang) * (r * 0.88), cy + Math.sin(ang) * (r * 0.88));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - r * 0.78, 7, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.12 });

  const makeCardDecalMat = (name, suit, accentHex, titleText) => makeCanvasDecal(name, (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF8EB';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99B48';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = accentHex;
    ctx2d.font = 'bold 40px Georgia, serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'top';
    ctx2d.fillText(suit, 36, 36, w - 72);
    ctx2d.font = 'bold 88px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(suit, w * 0.5, h * 0.48, w - 64);
    ctx2d.fillStyle = '#3A414A';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.fillText(titleText, w * 0.5, h * 0.80, w - 64);
  }, { width: 256, height: 352, roughness: 0.42, metalness: 0.04 });

  const matCardSpade = makeCardDecalMat('mat_card_spade_decal', 'A', '#2B313C', 'ACE OF FATE');
  const matCardHeart = makeCardDecalMat('mat_card_heart_decal', 'K', '#C93B4B', 'CROWN WAGER');
  const matCardStar  = makeCardDecalMat('mat_card_star_decal', 'IX', '#2F6FD6', 'ARCANA IX');

  // --- 1. Stepped Pedestal Base & Rear Calibration Weight Rack ---
  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.032 * S, 0.012 * S], [0.026 * S, L.footH], [0.016 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`scale_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), 0, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.014 * S, { segments: 2, smoothness: smoothVal, taper: 0.94 }));
  const plinthLow = markNamedPart(makeMesh('scale_plinth_lower', plinthLowGeo, matBase));
  plinthLow.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(plinthLow);
  plinthLowGeo.dispose();

  const plinthHighGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tierW, L.tierH, L.tierD, 0.010 * S, { segments: 2, smoothness: smoothVal, taper: 0.95 }));
  const plinthHigh = markNamedPart(makeMesh('scale_plinth_upper', plinthHighGeo, matBase));
  plinthHigh.position.set(0, L.footH + L.baseH + L.tierH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthHigh);
  plinthHighGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.012 * S, 0.012 * S, L.baseD + 0.012 * S, 0.004 * S, 1, 2.8));
  const trimBand = makeMesh('scale_plinth_trim_band', trimBandGeo, matBrass);
  trimBand.position.set(0, L.footH + 0.014 * S, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const plaqueFront = markNamedPart(makeMesh('scale_front_plaque', plaqueGeo, matBrass));
  plaqueFront.position.set(0, L.footH + L.baseH * 0.52, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(plaqueFront);
  plaqueGeo.dispose();

  mountSurfaceDecal('scale_front_plaque_decal', plaqueFront, matPlaqueDecal, [0.122 * S, 0.028 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // Back-3/4 detail: brass calibration weight rack & 3 graduated weights
  const rackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.6));
  const weightRack = markNamedPart(makeMesh('scale_calibration_rack', rackGeo, matIron));
  weightRack.position.set(0, L.plinthTopY + 0.005 * S, -L.tierD * 0.34);
  animGroup.add(weightRack);
  rackGeo.dispose();

  for (const [wi, wx, wScale] of [[1, -0.046, 0.85], [2, 0, 1.0], [3, 0.046, 0.72]]) {
    const rW = 0.015 * wScale * S;
    const hW = 0.034 * wScale * S;
    const wtGeo = makeLatheProfile([
      [0, 0], [rW, 0], [rW * 0.92, hW * 0.72], [rW * 0.45, hW * 0.82],
      [rW * 0.62, hW], [0, hW]
    ], 12);
    const wtMesh = makeMesh(`scale_cal_weight_${wi}`, wtGeo, matBrass);
    wtMesh.position.set(wx * S, L.plinthTopY + 0.010 * S, -L.tierD * 0.34);
    wtMesh.rotation.y = (rand() - 0.5) * 0.25;
    animGroup.add(wtMesh);
    wtGeo.dispose();
  }

  // --- 2. Central Turned Column, Fulcrum Yoke, Dial & Crystal Finial ---
  const pillarBottomY = L.plinthTopY - 0.014 * S;
  const pillarTopY = L.fulcrumY - 0.024 * S;
  const pillarSpan = pillarTopY - pillarBottomY;
  const pillarGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.064 * S, pillarSpan * 0.06],
    [0.046 * S, pillarSpan * 0.14],
    [0.054 * S, pillarSpan * 0.22],
    [0.034 * S, pillarSpan * 0.36],
    [0.026 * S, pillarSpan * 0.62],
    [0.040 * S, pillarSpan * 0.74],
    [0.024 * S, pillarSpan * 0.86],
    [0.038 * S, pillarSpan * 0.95],
    [0.032 * S, pillarSpan],
    [0, pillarSpan]
  ], 18);
  const pillarMesh = markNamedPart(makeMesh('scale_center_pillar', pillarGeo, matBrass));
  pillarMesh.position.set(0, pillarBottomY, 0);
  animGroup.add(pillarMesh);
  pillarGeo.dispose();

  const yokeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, 0.068 * S, 0.008 * S, 1, 2.6));
  const yokeBase = makeMesh('scale_fulcrum_yoke_base', yokeBaseGeo, matIron);
  yokeBase.position.set(0, L.fulcrumY - 0.032 * S, 0);
  animGroup.add(yokeBase);
  yokeBaseGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.036 * S, -0.032 * S], [0.036 * S, -0.032 * S],
    [0.026 * S, 0.064 * S], [0, 0.078 * S], [-0.026 * S, 0.064 * S]
  ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const cheek = makeMesh(`scale_fulcrum_cheek_${tag}`, cheekGeo, matBrass);
    cheek.position.set(0, L.fulcrumY, sz * 0.024 * S);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const yokeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.020 * S, 0.064 * S, 0.006 * S, 1, 2.6));
  const yokeCap = makeMesh('scale_fulcrum_cap', yokeCapGeo, matIron);
  yokeCap.position.set(0, L.fulcrumY + 0.068 * S, 0);
  animGroup.add(yokeCap);
  yokeCapGeo.dispose();

  // Front calibration indicator dial
  const dialDiskGeo = makeLatheProfile([
    [0, -0.006 * S], [L.rDial, -0.006 * S], [L.rDial * 1.04, 0], [L.rDial, 0.006 * S], [0, 0.006 * S]
  ], 20);
  dialDiskGeo.rotateX(Math.PI * 0.5);
  const dialMesh = markNamedPart(makeMesh('scale_indicator_dial', dialDiskGeo, matBrass));
  dialMesh.position.set(0, L.fulcrumY + 0.070 * S, 0.035 * S);
  animGroup.add(dialMesh);
  dialDiskGeo.dispose();

  mountSurfaceDecal('scale_indicator_dial_decal', dialMesh, matDialDecal, [L.rDial * 1.72, L.rDial * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0038 * S,
    parent: animGroup
  });

  // Top decorative spire & glowing balance crystal
  const finialBaseGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.016 * S, 0.022 * S], [0.028 * S, 0.038 * S], [0.018 * S, 0.052 * S], [0, 0.052 * S]
  ], 14);
  const finialBase = makeMesh('scale_finial_pedestal', finialBaseGeo, matBrass);
  finialBase.position.set(0, L.fulcrumY + 0.074 * S, 0);
  animGroup.add(finialBase);
  finialBaseGeo.dispose();

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  crystalGeo.scale(0.76, 1.35, 0.76);
  const finialCrystal = markNamedPart(makeMesh('scale_balance_crystal', crystalGeo, matGem, false));
  finialCrystal.position.set(0, L.fulcrumY + 0.152 * S, 0);
  animGroup.add(finialCrystal);
  crystalGeo.dispose();

  // --- 3. Articulated Balance Beam (Zeroed Rest Pose: lever_pivot -> lever_tilt_offset) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.fulcrumY, 0], {
    role: 'balance_beam',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-22, 22] },
    defaultOpenRatio: tiltBalance
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_tilt_offset', { rot: [0, 0, L.tiltRad] });

  const halfW = L.beamW * 0.5;
  const beamPts = [
    [-halfW, 0.012 * S],
    [-halfW * 0.72, 0.026 * S],
    [-halfW * 0.24, 0.030 * S],
    [0, 0.044 * S],
    [halfW * 0.24, 0.030 * S],
    [halfW * 0.72, 0.026 * S],
    [halfW, 0.012 * S],
    [halfW, -0.014 * S],
    [halfW * 0.70, -0.004 * S],
    [halfW * 0.22, -0.016 * S],
    [0, -0.026 * S],
    [-halfW * 0.22, -0.016 * S],
    [-halfW * 0.70, -0.004 * S],
    [-halfW, -0.014 * S]
  ];
  const beamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beamPts, 0.022 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const beamMesh = markNamedPart(makeMesh('scale_balance_beam', beamGeo, matBrass));
  leverOffset.add(beamMesh);
  beamGeo.dispose();

  const axleGeo = makeLatheProfile([
    [0, -0.036 * S], [L.rAxle * 1.15, -0.036 * S], [L.rAxle * 1.15, -0.030 * S],
    [L.rAxle, -0.028 * S], [L.rAxle, 0.028 * S], [L.rAxle * 1.15, 0.030 * S],
    [L.rAxle * 1.15, 0.042 * S], [0, 0.046 * S]
  ], 14);
  axleGeo.rotateX(Math.PI * 0.5);
  const axleMesh = makeMesh('scale_fulcrum_axle', axleGeo, matIron);
  leverOffset.add(axleMesh);
  axleGeo.dispose();

  const needleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.006 * S, 0], [0.006 * S, 0], [0.002 * S, 0.092 * S], [0, 0.108 * S], [-0.002 * S, 0.092 * S]
  ], 0.006 * S, 0.0018 * S, { axis: 'z', cornerRadius: 0.0015 * S, bevelSegments: 1 }));
  const needleMesh = markNamedPart(makeMesh('scale_balance_needle', needleGeo, matIron));
  needleMesh.position.set(0, 0.004 * S, 0.046 * S);
  leverOffset.add(needleMesh);
  needleGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const armRivet = makeMesh(`scale_beam_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
    armRivet.position.set(sx * halfW * 0.52, 0.010 * S, 0.014 * S);
    leverOffset.add(armRivet);

    const armRivetBack = makeMesh(`scale_beam_rivet_back_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
    armRivetBack.position.set(sx * halfW * 0.52, 0.010 * S, -0.014 * S);
    leverOffset.add(armRivetBack);

    const endCapGeo = makeLatheProfile([
      [0, -0.018 * S], [0.016 * S, -0.018 * S], [0.020 * S, 0], [0.014 * S, 0.022 * S], [0, 0.028 * S]
    ], 12);
    const endCap = makeMesh(`scale_beam_end_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
    endCap.position.set(sx * L.hookX, L.hookY + 0.006 * S, 0);
    leverOffset.add(endCap);
    endCapGeo.dispose();
  }
  rivetGeo.dispose();

  // --- 4. Counter-Leveled Hanging Card Trays & Optional Loaded Cards ---
  const trayFrameGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.014 * S, L.trayH * 0.62, 0.005 * S, { upAxis: '+y' });
  const trayFeltGeo = makeRoundedBox(L.trayW - 0.032 * S, 0.006 * S, L.trayD - 0.032 * S, 0.002 * S, 1, 2.4);
  const trayBossGeo = makeLatheProfile([
    [0, -0.022 * S], [0.012 * S, -0.018 * S], [0.034 * S, 0], [0, 0]
  ], 14);
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.trayH + 0.006 * S, 0.024 * S, 0.004 * S, 1, 2.8));
  const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 14);
  const eyeletGeo = new THREE.TorusGeometry(0.009 * S, 0.003 * S, 6, 12);
  const cardGeo = makeRoundedBox(0.072 * S, 0.005 * S, 0.104 * S, 0.0015 * S, 1, 2.2);
  const coinGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.019 * S, 0.003 * S], [0.018 * S, 0.006 * S], [0, 0.006 * S]
  ], 14);

  const trayHosts = {};

  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const panPivot = markNamedPart(mountPivotAtLocal(`pan_${sideTag}_pivot`, leverOffset, [sgn * L.hookX, L.hookY, 0], {
      role: 'pan_pendulum',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-25, 25] }
    }));
    const panOffset = makeOffsetGroup(panPivot, `pan_${sideTag}_level_offset`, { rot: [0, 0, -L.tiltRad] });
    trayHosts[sideTag] = panOffset;

    const topRing = makeMesh(`scale_top_ring_${sideTag}`, ringGeo, matBrass);
    topRing.position.set(0, -0.014 * S, 0);
    panOffset.add(topRing);

    const trayY = -L.chainDrop;
    const trayMesh = markNamedPart(makeMesh(`scale_card_tray_${sideTag}`, trayFrameGeo, matBrass));
    trayMesh.position.set(0, trayY, 0);
    panOffset.add(trayMesh);

    const feltMesh = makeMesh(`scale_tray_felt_${sideTag}`, trayFeltGeo, matFelt);
    feltMesh.position.set(0, trayY - L.trayH * 0.16, 0);
    panOffset.add(feltMesh);

    const bossMesh = makeMesh(`scale_tray_boss_${sideTag}`, trayBossGeo, matIron);
    bossMesh.position.set(0, trayY - L.trayH * 0.46, 0);
    panOffset.add(bossMesh);

    for (const cx of [-1, 1]) {
      for (const cz of [-1, 1]) {
        const guard = makeMesh(`scale_tray_corner_${sideTag}_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matIron);
        guard.position.set(cx * (L.trayW * 0.5 - 0.008 * S), trayY, cz * (L.trayD * 0.5 - 0.008 * S));
        panOffset.add(guard);
      }
    }

    const anchors = [
      [0, trayY + L.trayH * 0.46, -L.trayD * 0.45],
      [-L.trayW * 0.43, trayY + L.trayH * 0.46, L.trayD * 0.42],
      [L.trayW * 0.43, trayY + L.trayH * 0.46, L.trayD * 0.42]
    ];
    for (const [ai, pt] of anchors.entries()) {
      const eye = makeMesh(`scale_tray_eyelet_${sideTag}_${ai + 1}`, eyeletGeo, matBrass);
      eye.position.set(pt[0], pt[1], pt[2]);
      eye.rotation.y = ai === 0 ? 0 : Math.PI * 0.25;
      panOffset.add(eye);

      makeStrutBetween(
        `scale_chain_${sideTag}_${ai + 1}`,
        [0, -0.022 * S, 0],
        pt,
        0.0038 * S,
        matBrass,
        { embed: 0.009 * S, radialSeg: 8, parent: panOffset }
      );
    }

    if (hasLoadedCards) {
      const floorY = trayY - L.trayH * 0.12;
      if (sideTag === 'l') {
        const leftCards = [
          { x: -0.030 * S, y: floorY + 0.006 * S, z: 0.006 * S, yaw: 0.14, mat: matCardSpade },
          { x: 0.008 * S,  y: floorY + 0.013 * S, z: -0.004 * S, yaw: -0.08, mat: matCardStar },
          { x: 0.036 * S,  y: floorY + 0.020 * S, z: 0.008 * S, yaw: 0.22, mat: matCardHeart }
        ];
        for (const [ci, c] of leftCards.entries()) {
          const cardMesh = makeMesh(`scale_card_l_${ci + 1}`, cardGeo, matCard);
          cardMesh.position.set(c.x, c.y, c.z);
          cardMesh.rotation.y = c.yaw;
          panOffset.add(cardMesh);
          mountSurfaceDecal(`scale_card_l_decal_${ci + 1}`, cardMesh, c.mat, [0.066 * S, 0.096 * S], {
            face: '+y',
            surfaceOffset: 0.0022 * S,
            parent: cardMesh
          });
        }
        for (let k = 0; k < 2; k++) {
          const chip = makeMesh(`scale_chip_l_${k + 1}`, coinGeo, matBrass);
          chip.position.set(-0.064 * S, floorY + 0.003 * S + k * 0.007 * S, -0.034 * S);
          panOffset.add(chip);
        }
      } else {
        const rightCards = [
          { x: -0.026 * S, y: floorY + 0.006 * S, z: -0.006 * S, yaw: -0.16, mat: matCardHeart },
          { x: 0.018 * S,  y: floorY + 0.013 * S, z: 0.006 * S, yaw: 0.10, mat: matCardSpade }
        ];
        for (const [ci, c] of rightCards.entries()) {
          const cardMesh = makeMesh(`scale_card_r_${ci + 1}`, cardGeo, matCard);
          cardMesh.position.set(c.x, c.y, c.z);
          cardMesh.rotation.y = c.yaw;
          panOffset.add(cardMesh);
          mountSurfaceDecal(`scale_card_r_decal_${ci + 1}`, cardMesh, c.mat, [0.066 * S, 0.096 * S], {
            face: '+y',
            surfaceOffset: 0.0022 * S,
            parent: cardMesh
          });
        }
        for (let k = 0; k < 3; k++) {
          const chip = makeMesh(`scale_chip_r_${k + 1}`, coinGeo, matBrass);
          chip.position.set(0.062 * S, floorY + 0.003 * S + k * 0.007 * S, -0.028 * S);
          panOffset.add(chip);
        }
        const wagerGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
        const wagerGem = makeMesh('scale_wager_gem_r', wagerGemGeo, matGem, false);
        wagerGem.position.set(-0.058 * S, floorY + 0.020 * S, 0.032 * S);
        wagerGem.rotation.set(0.25, 0.6, 0.15);
        panOffset.add(wagerGem);
        wagerGemGeo.dispose();
      }
    }
  }

  trayFrameGeo.dispose();
  trayFeltGeo.dispose();
  trayBossGeo.dispose();
  cornerGuardGeo.dispose();
  ringGeo.dispose();
  eyeletGeo.dispose();
  cardGeo.dispose();
  coinGeo.dispose();

  // --- 5. Sockets & Analytical Colliders ---
  addSocket('slot_1', trayHosts.l, [0, -L.chainDrop + L.trayH * 0.25, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', trayHosts.r, [0, -L.chainDrop + L.trayH * 0.25, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthLow, plinthHigh, pillarMesh, yokeCap], {
    name: 'col_scale_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_scale_beam_and_trays',
    type: 'box',
    parentNode: leverOffset,
    layer: 'mechanism'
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