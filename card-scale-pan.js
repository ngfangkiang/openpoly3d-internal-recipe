// Asset: card_scale_pan | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Tabletop balance scale with tilting cross-beam, counter-leveled brass scale pans,
// graduated front dial, faceted balance crystal, and optional game cards & counterweights.

export const meta = {
  id: 'card_scale_pan',
  name: 'Card Scale Pan',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tabletop_piece', 'interactive_balance', 'customizable_colorway'],
  sceneTags: ['boardgame', 'card_game', 'scale', 'balance', 'pan', 'tabletop', 'brass', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary tabletop pickup and inspection grip center',
    slot_1: 'Left hanging brass scale pan bed for cards, tokens, or small weights',
    slot_2: 'Right hanging brass scale pan bed for cards, tokens, or small weights'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_brass',
      options: ['mahogany_brass', 'obsidian_arcane', 'ivory_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.56,
      step: 0.04
    },
    hasCardsAndWeights: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltBalance: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: -1.0,
      max: 1.0,
      step: 0.25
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mahogany Duel Scale',
      values: { colorway: 'mahogany_brass', accentColor: '', beamSpan: 0.46, hasCardsAndWeights: true, tiltBalance: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Scale',
      values: { colorway: 'ivory_gilded', accentColor: '', beamSpan: 0.36, hasCardsAndWeights: false, tiltBalance: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Merchant Balance',
      values: { colorway: 'mahogany_brass', accentColor: '', beamSpan: 0.56, hasCardsAndWeights: true, tiltBalance: -0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Midnight Scale',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', beamSpan: 0.48, hasCardsAndWeights: true, tiltBalance: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Obsidian Frame',
      values: { colorway: 'obsidian_arcane', accentColor: '#FF9E2C', beamSpan: 0.52, hasCardsAndWeights: false, tiltBalance: -0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tabletop_card_deck_box',
    'brass_damage_weight_set',
    'velvet_dice_rolling_tray',
    'wooden_turn_bell_prop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_brass', 'obsidian_arcane', 'ivory_gilded'], 'mahogany_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamSpan = clamp(options.beamSpan, 0.36, 0.56, 0.46);
  const hasCardsAndWeights = options.hasCardsAndWeights !== undefined ? Boolean(options.hasCardsAndWeights) : true;
  const tiltBalance = clamp(options.tiltBalance, -1.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamSpan, hasCardsAndWeights, tiltBalance, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: colorway === 'obsidian_arcane' ? 'epic' : 'rare'
  });

  const PALETTES = {
    mahogany_brass:  { wood: '#6E3A24', velvet: '#8C2332', brass: '#D4A24C', iron: '#3A414A', card: '#FFF6E5', gem: '#FF9E2C' },
    obsidian_arcane: { wood: '#2D313B', velvet: '#3B2659', brass: '#A9B6C4', iron: '#232830', card: '#EDE6F5', gem: '#00E5FF' },
    ivory_gilded:    { wood: '#D8C7AE', velvet: '#275D4B', brass: '#E2B650', iron: '#4B463F', card: '#FFFDF7', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const halfSpan = beamSpan * 0.5 * S;
  const footH = 0.018 * S;
  const baseW = Math.min(beamSpan * 0.62, 0.30) * S;
  const baseD = 0.18 * S;
  const baseH = 0.052 * S;
  const plinthTopY = footH + baseH;
  const pillarH = 0.31 * S;
  const fulcrumY = plinthTopY + pillarH;
  const chainDrop = 0.145 * S;
  const rPan = Math.min(halfSpan * 0.44, 0.105 * S);
  const panH = 0.024 * S;
  const panDepth = 0.015 * S;
  const tiltRad = tiltBalance * 0.28;

  const L = strictLayout({
    S, halfSpan, footH, baseW, baseD, baseH, plinthTopY,
    pillarH, fulcrumY, chainDrop, rPan, panH, panDepth, tiltRad
  });

  const matWood = makeMat('mat_scale_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03
  });
  const matVelvet = makeMat('mat_scale_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_scale_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_scale_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matCard = makeMat('mat_scale_card', 'primary_surface', {
    color: pal.card, roughness: 0.54, metalness: 0.02
  });
  const matGem = makeMat('mat_scale_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_scale_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    const cx = w * 0.5;
    const cy = h * 0.88;
    const rArc = h * 0.56;
    ctx2d.strokeStyle = '#F5DFB0';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rArc, Math.PI * 1.18, Math.PI * 1.82);
    ctx2d.stroke();
    for (let i = -4; i <= 4; i++) {
      const a = Math.PI * 1.5 + i * 0.15;
      const inner = i === 0 ? rArc - 16 : rArc - 10;
      ctx2d.strokeStyle = i === 0 ? '#FF9E2C' : '#F5DFB0';
      ctx2d.lineWidth = i === 0 ? 4 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
      ctx2d.lineTo(cx + Math.cos(a) * (rArc + 4), cy + Math.sin(a) * (rArc + 4));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BALANCE', cx, h * 0.84, w - 36);
  }, {
    width: 256, height: 128, roughness: 0.34, metalness: 0.18,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_scale_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A361E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B650';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6DFAA';
    ctx2d.font = 'bold 22px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('GUILD SCALE', w * 0.5, h * 0.60, w - 32);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_scale_wood) matByName.mat_scale_wood.color.set(p.wood);
    if (matByName.mat_scale_velvet) matByName.mat_scale_velvet.color.set(p.velvet);
    if (matByName.mat_scale_brass) matByName.mat_scale_brass.color.set(p.brass);
    if (matByName.mat_scale_iron) matByName.mat_scale_iron.color.set(p.iron);
    if (matByName.mat_scale_card) matByName.mat_scale_card.color.set(p.card);
    if (matByName.mat_scale_gem) {
      matByName.mat_scale_gem.color.set(gHex);
      setDayEmissive(matByName.mat_scale_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_scale_gem, gHex, 1.40);
    }
    if (matByName.mat_scale_dial_decal) {
      setDayEmissive(matByName.mat_scale_dial_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_scale_dial_decal, gHex, 0.55);
    }
  });

  // ---- 1. Sculpted Wooden Plinth, Bun Feet & Velvet Inlay ----
  const plinthGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.012 * S, {
    segments: 2, smoothness: 2.35, taper: 0.90, taperAnchor: 'bottom'
  });
  const plinthMesh = markNamedPart(makeMesh('scale_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const inlayGeo = makeRoundedBox(L.baseW * 0.78, 0.008 * S, L.baseD * 0.74, 0.004 * S, 1, 2.4);
  const inlayMesh = makeMesh('scale_plinth_velvet', inlayGeo, matVelvet);
  inlayMesh.position.set(0, L.plinthTopY + 0.001 * S, 0);
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.025 * S, L.footH * 0.52],
    [0.016 * S, L.footH], [0.020 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 12));
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.baseW * 0.5 - 0.032 * S);
      const fz = sz * (L.baseD * 0.5 - 0.030 * S);
      const foot = makeMesh(`scale_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const rivet = makeMesh(`scale_plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.42), L.plinthTopY + 0.002 * S, sz * (L.baseD * 0.39));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  rivetGeo.dispose();

  mountSurfaceDecal('scale_rear_plaque', plinthMesh, matPlaqueDecal, [L.baseW * 0.48, L.baseH * 0.54], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // ---- 2. Turned Central Brass Pillar, Dial & Fulcrum Yoke ----
  const pillarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.048 * S, 0],
    [0.044 * S, 0.018 * S],
    [0.032 * S, 0.038 * S],
    [0.020 * S, 0.075 * S],
    [0.026 * S, 0.110 * S],
    [0.016 * S, 0.145 * S],
    [0.015 * S, L.pillarH * 0.78],
    [0.024 * S, L.pillarH * 0.88],
    [0.017 * S, L.pillarH],
    [0, L.pillarH]
  ], 16));
  const pillarMesh = markNamedPart(makeMesh('scale_center_pillar', pillarGeo, matBrass));
  pillarMesh.position.set(0, L.plinthTopY - 0.006 * S, 0);
  animGroup.add(pillarMesh);
  pillarGeo.dispose();

  const dialPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.056 * S, -0.026 * S], [0.056 * S, -0.026 * S],
      [0.048 * S, 0.034 * S], [0, 0.048 * S], [-0.048 * S, 0.034 * S]
    ],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const dialPlate = markNamedPart(makeMesh('scale_dial_plate', dialPlateGeo, matBrass));
  dialPlate.position.set(0, L.fulcrumY - 0.095 * S, 0.014 * S);
  animGroup.add(dialPlate);
  dialPlateGeo.dispose();

  mountSurfaceDecal('scale_dial_face', dialPlate, matDialDecal, [0.088 * S, 0.046 * S], {
    face: '+z',
    offsetUV: [0, -0.002 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearBrace = makeStrutBetween(
    'scale_rear_brace',
    [0, L.plinthTopY + 0.010 * S, -L.baseD * 0.28],
    [0, L.plinthTopY + L.pillarH * 0.56, -0.010 * S],
    [0.010 * S, 0.008 * S],
    matIron,
    { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(rearBrace);

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.032 * S, 0.007 * S, 1, 2.5));
  const yokeMesh = makeMesh('scale_fulcrum_yoke', yokeGeo, matIron);
  yokeMesh.position.set(0, L.fulcrumY + 0.004 * S, 0);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.024 * S, 0.014 * S], [0.014 * S, 0.024 * S], [0, 0.020 * S]
  ], 12));
  const crownMesh = makeMesh('scale_finial_crown', crownGeo, matBrass);
  crownMesh.position.set(0, L.fulcrumY + 0.018 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.fulcrumY + 0.056 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
  }));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const gemMesh = markNamedPart(makeMesh('scale_balance_crystal', gemGeo, matGem, false));
  gemMesh.scale.set(0.86, 1.25, 0.86);
  corePivot.add(gemMesh);
  gemGeo.dispose();

  // ---- 3. Articulated Tilting Cross-Beam & Pointer Needle ----
  const beamPivot = markNamedPart(mountPivotAtLocal('beam_pivot', animGroup, [0, L.fulcrumY, 0], {
    role: 'balance_beam_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-18, 18] },
    defaultOpenRatio: (tiltBalance + 1) * 0.5
  }));
  const beamOffset = makeOffsetGroup(beamPivot, 'beam_tilt_offset', { rot: [0, 0, L.tiltRad] });

  const beamPts = [
    [-L.halfSpan - 0.016 * S, 0.002 * S],
    [-L.halfSpan * 0.65, 0.016 * S],
    [-0.036 * S, 0.024 * S],
    [0, 0.030 * S],
    [0.036 * S, 0.024 * S],
    [L.halfSpan * 0.65, 0.016 * S],
    [L.halfSpan + 0.016 * S, 0.002 * S],
    [L.halfSpan + 0.010 * S, -0.012 * S],
    [0.032 * S, -0.008 * S],
    [0, -0.014 * S],
    [-0.032 * S, -0.008 * S],
    [-L.halfSpan - 0.010 * S, -0.012 * S]
  ];
  const beamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beamPts, 0.016 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const beamMesh = markNamedPart(makeMesh('scale_cross_beam', beamGeo, matBrass));
  beamOffset.add(beamMesh);
  beamGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.038 * S, 10);
  const pinMesh = makeMesh('scale_fulcrum_pin', pinGeo, matIron);
  pinMesh.rotation.x = Math.PI * 0.5;
  beamOffset.add(pinMesh);
  pinGeo.dispose();

  const pointerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.007 * S, 0], [0.007 * S, 0], [0.002 * S, -0.088 * S], [-0.002 * S, -0.088 * S]],
    0.006 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const pointerMesh = markNamedPart(makeMesh('scale_balance_pointer', pointerGeo, matIron));
  pointerMesh.position.set(0, -0.008 * S, 0.026 * S);
  beamOffset.add(pointerMesh);
  pointerGeo.dispose();

  const endCapGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`scale_beam_finial_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
    cap.position.set(sx * (L.halfSpan + 0.014 * S), -0.003 * S, 0);
    beamOffset.add(cap);
  }
  endCapGeo.dispose();

  // ---- 4. Dual Counter-Leveled Hanging Brass Scale Pans ----
  const panGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.panH - 0.008 * S],
    [L.rPan * 0.14, -L.panH - 0.004 * S],
    [L.rPan * 0.52, -L.panH],
    [L.rPan * 0.90, -L.panH * 0.45],
    [L.rPan * 1.04, 0.002 * S],
    [L.rPan * 0.98, 0.006 * S],
    [L.rPan * 0.88, -L.panDepth * 0.35],
    [L.rPan * 0.68, -L.panDepth],
    [0, -L.panDepth]
  ], 20));
  const panPadGeo = makeLatheProfile([
    [0, 0], [L.rPan * 0.62, 0], [L.rPan * 0.60, 0.004 * S], [0, 0.004 * S]
  ], 16);
  const ringGeo = new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 8, 14);
  const eyeletGeo = new THREE.TorusGeometry(0.006 * S, 0.0022 * S, 6, 10);

  const panHosts = {};
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const panPivot = markNamedPart(mountPivotAtLocal(`pan_${side}_pivot`, beamOffset, [sx * L.halfSpan, -0.010 * S, 0], {
      role: 'pan_pendulum_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z', 'x'],
      limitsDeg: { z: [-22, 22], x: [-15, 15] }
    }));
    const panLevel = makeOffsetGroup(panPivot, `pan_${side}_level_offset`, { rot: [0, 0, -L.tiltRad] });
    panHosts[side] = panLevel;

    const topRing = makeMesh(`pan_${side}_hanger_ring`, ringGeo, matIron);
    topRing.position.set(0, -0.004 * S, 0);
    panLevel.add(topRing);

    const dish = markNamedPart(makeMesh(`scale_pan_dish_${side}`, panGeo, matBrass));
    dish.position.set(0, -L.chainDrop, 0);
    panLevel.add(dish);

    const pad = makeMesh(`scale_pan_velvet_${side}`, panPadGeo, matVelvet);
    pad.position.set(0, -L.chainDrop - L.panDepth + 0.001 * S, 0);
    panLevel.add(pad);

    const rEye = L.rPan * 0.96;
    for (let c = 0; c < 3; c++) {
      const ang = (c * Math.PI * 2) / 3 + Math.PI / 6;
      const ex = Math.cos(ang) * rEye;
      const ez = Math.sin(ang) * rEye;
      makeStrutBetween(
        `pan_${side}_chain_${c + 1}`,
        [0, -0.010 * S, 0],
        [ex, -L.chainDrop + 0.002 * S, ez],
        0.0032 * S,
        matIron,
        { embed: 0.006 * S, radialSeg: 6, parent: panLevel }
      );
      const eye = makeMesh(`pan_${side}_eyelet_${c + 1}`, eyeletGeo, matBrass);
      eye.position.set(ex, -L.chainDrop + 0.005 * S, ez);
      eye.rotation.y = -ang;
      panLevel.add(eye);
    }
  }
  panGeo.dispose();
  panPadGeo.dispose();
  ringGeo.dispose();
  eyeletGeo.dispose();

  // ---- 5. Optional Stylized Game Cards & Brass Counterweights ----
  if (hasCardsAndWeights) {
    const cardW = L.rPan * 0.78;
    const cardD = L.rPan * 1.04;
    const cardT = 0.0055 * S;
    const bedTopY = -L.chainDrop - L.panDepth + 0.005 * S;

    const cardGeo = makeRoundedBox(cardW, cardT, cardD, 0.002 * S, 1, 2.2);

    const makeCardFaceMat = (matName, crestHex, pipLabel) => makeCanvasDecal(matName, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = crestHex;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = crestHex;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.24);
      ctx2d.lineTo(w * 0.72, h * 0.5);
      ctx2d.lineTo(w * 0.5, h * 0.76);
      ctx2d.lineTo(w * 0.28, h * 0.5);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 46px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(pipLabel, w * 0.5, h * 0.56, w - 50);
    }, { width: 192, height: 256, roughness: 0.46, metalness: 0.04 });

    const matCardFaceL = makeCardFaceMat('mat_card_face_l', '#C93B4B', 'V');
    const matCardFaceR = makeCardFaceMat('mat_card_face_r', '#2F6FD6', 'III');

    const cardL1 = markNamedPart(makeMesh('pan_l_card_bottom', cardGeo, matCard));
    cardL1.position.set(-0.004 * S, bedTopY + cardT * 0.5, 0.002 * S);
    cardL1.rotation.y = -0.14 + (rand() - 0.5) * 0.08;
    panHosts.l.add(cardL1);

    const cardL2 = markNamedPart(makeMesh('pan_l_card_top', cardGeo, matCard));
    cardL2.position.set(0.004 * S, bedTopY + cardT * 1.55, -0.002 * S);
    cardL2.rotation.y = 0.16 + (rand() - 0.5) * 0.08;
    panHosts.l.add(cardL2);

    mountSurfaceDecal('pan_l_card_art', cardL2, matCardFaceL, [cardW * 0.88, cardD * 0.88], {
      face: '+y',
      surfaceOffset: 0.0025 * S,
      parent: panHosts.l
    });

    const cardR1 = markNamedPart(makeMesh('pan_r_card_top', cardGeo, matCard));
    cardR1.position.set(-0.012 * S, bedTopY + cardT * 0.5, 0.004 * S);
    cardR1.rotation.y = -0.22 + (rand() - 0.5) * 0.08;
    panHosts.r.add(cardR1);

    mountSurfaceDecal('pan_r_card_art', cardR1, matCardFaceR, [cardW * 0.88, cardD * 0.88], {
      face: '+y',
      surfaceOffset: 0.0025 * S,
      parent: panHosts.r
    });
    cardGeo.dispose();

    const rWeight = L.rPan * 0.19;
    const weightH = 0.026 * S;
    const weightGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rWeight, 0], [rWeight * 0.96, weightH * 0.72],
      [rWeight * 0.44, weightH * 0.82], [rWeight * 0.58, weightH],
      [0, weightH]
    ], 14));
    const w1 = markNamedPart(makeMesh('pan_r_weight_1', weightGeo, matBrass));
    w1.position.set(L.rPan * 0.34, bedTopY + cardT + 0.001 * S, -L.rPan * 0.14);
    panHosts.r.add(w1);

    const w2 = makeMesh('pan_r_weight_2', weightGeo, matBrass);
    w2.position.set(L.rPan * 0.24, bedTopY + cardT + 0.001 * S, L.rPan * 0.26);
    w2.scale.setScalar(0.82);
    panHosts.r.add(w2);
    weightGeo.dispose();
  }

  // ---- 6. Standard Sockets & Analytical Colliders ----
  addSocket('pickup_center', animGroup, [0, L.plinthTopY + L.pillarH * 0.45, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('slot_1', panHosts.l, [0, -L.chainDrop - L.panDepth + 0.005 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', panHosts.r, [0, -L.chainDrop - L.panDepth + 0.005 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_scale_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });
  addAutoCollider(panHosts.l, {
    name: 'col_scale_pan_l',
    type: 'box',
    parentNode: panHosts.l,
    layer: 'pickup'
  });
  addAutoCollider(panHosts.r, {
    name: 'col_scale_pan_r',
    type: 'box',
    parentNode: panHosts.r,
    layer: 'pickup'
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