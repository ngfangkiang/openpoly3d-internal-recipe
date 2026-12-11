// Asset: giant_ruler | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Stylized giant classroom/drafting ruler obstacle with brass ferrules, spirit level,
// hinged try-square stopper gate (lever_pivot), and sliding magnifier caliper (drawer_cursor_pivot).

export const meta = {
  id: 'giant_ruler',
  name: 'Giant Ruler',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'walkable_bridge', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['toy', 'ruler', 'school', 'desk', 'minigame', 'obstacle', 'drafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the ruler measuring deck for stacking toy blocks, coins, or small props',
    slot_1: 'Left measuring deck mount point for pickups or status markers',
    slot_2: 'Right measuring deck mount point for pickups or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_maple',
      options: ['classic_maple', 'neon_acrylic', 'architect_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rulerLength: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.50,
      max: 2.80,
      step: 0.10
    },
    hasCaliperCursor: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Classic Maple Ruler',
      values: { colorway: 'classic_maple', accentColor: '', rulerLength: 2.10, hasCaliperCursor: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pocket Ruler',
      values: { colorway: 'neon_acrylic', accentColor: '', rulerLength: 1.50, hasCaliperCursor: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Architect Span',
      values: { colorway: 'architect_brass', accentColor: '', rulerLength: 2.80, hasCaliperCursor: true, openAmount: 0.85, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Glow Laser Ruler',
      values: { colorway: 'neon_acrylic', accentColor: '#00E5FF', rulerLength: 2.20, hasCaliperCursor: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Long Maple Plank',
      values: { colorway: 'classic_maple', accentColor: '#FF3B6B', rulerLength: 2.40, hasCaliperCursor: false, openAmount: 0.70, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'giant_pencil_barrier',
    'jumbo_pink_eraser_pad',
    'oversized_brass_protractor',
    'desktop_book_ramp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_maple', 'neon_acrylic', 'architect_brass'], 'classic_maple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rulerLength = clamp(options.rulerLength, 1.50, 2.80, 2.10);
  const hasCaliperCursor = options.hasCaliperCursor !== undefined ? Boolean(options.hasCaliperCursor) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, rulerLength, hasCaliperCursor, openAmount, nightMode, scale: scaleVal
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
    classic_maple: {
      body: '#D6A15C',
      deck: '#F5E7CC',
      brass: '#D4A24C',
      iron: '#3E4652',
      rubber: '#343A42',
      glass: '#A8E4FF',
      glow: '#FF9E2C',
      ink: '#3A2512'
    },
    neon_acrylic: {
      body: '#2F6FD6',
      deck: '#EEF6FF',
      brass: '#C4D0DC',
      iron: '#2E3540',
      rubber: '#252B33',
      glass: '#9BE8FF',
      glow: '#00E5FF',
      ink: '#152A4A'
    },
    architect_brass: {
      body: '#48505C',
      deck: '#EFE5D1',
      brass: '#E0AD48',
      iron: '#2A3038',
      rubber: '#242830',
      glass: '#AEE4FA',
      glow: '#FF3B6B',
      ink: '#22262C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_maple;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const len = rulerLength * S;
  const halfLen = len * 0.5;
  const rulerD = 0.46 * S;
  const halfD = rulerD * 0.5;
  const footH = 0.026 * S;
  const bodyH = 0.112 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const bodyTopY = footH + bodyH;
  const capW = 0.18 * S;
  const capH = bodyH + 0.016 * S;
  const capD = rulerD + 0.018 * S;
  const scaleDeckLen = Math.max(0.60 * S, len - capW * 2 - 0.06 * S);
  const scaleDeckD = 0.18 * S;
  const scaleDeckZ = 0.055 * S;
  const scaleDeckH = 0.012 * S;
  const railZ = -0.145 * S;
  const railH = 0.022 * S;
  const railD = 0.085 * S;
  const cursorTravel = Math.max(0.18 * S, scaleDeckLen * 0.34);
  const hingeX = -halfLen + capW * 0.52;
  const hingeY = bodyTopY + 0.020 * S;
  const hingeZ = -halfD;
  const rRivet = 0.013 * S;
  const rEyelet = 0.058 * S;
  const rVial = 0.015 * S;
  const rLens = 0.072 * S;
  const rKnob = 0.032 * S;
  const rHinge = 0.020 * S;

  const L = strictLayout({
    S, len, halfLen, rulerD, halfD, footH, bodyH, bodyCenterY, bodyTopY,
    capW, capH, capD, scaleDeckLen, scaleDeckD, scaleDeckZ, scaleDeckH,
    railZ, railH, railD, cursorTravel, hingeX, hingeY, hingeZ,
    rRivet, rEyelet, rVial, rLens, rKnob, rHinge,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matBody = makeMat('mat_ruler_body', 'wood_natural', {
    color: pal.body,
    roughness: colorway === 'neon_acrylic' ? 0.38 : 0.72,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matDeck = makeMat('mat_ruler_deck', 'secondary_trim', {
    color: pal.deck,
    roughness: 0.66,
    metalness: 0.02
  });
  const matBrass = makeMat('mat_ruler_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_ruler_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matRubber = makeMat('mat_ruler_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_ruler_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });
  const matBubble = makeMat('mat_ruler_bubble', 'secondary_trim', {
    color: '#FFFDF5',
    roughness: 0.18,
    metalness: 0.02
  });
  const matGlow = makeMat('mat_ruler_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_maple;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ruler_body) {
      matByName.mat_ruler_body.color.set(p.body);
      setBasePbr(matByName.mat_ruler_body, { roughness: applied.colorway === 'neon_acrylic' ? 0.38 : 0.72 });
    }
    if (matByName.mat_ruler_deck) matByName.mat_ruler_deck.color.set(p.deck);
    if (matByName.mat_ruler_brass) matByName.mat_ruler_brass.color.set(p.brass);
    if (matByName.mat_ruler_iron) matByName.mat_ruler_iron.color.set(p.iron);
    if (matByName.mat_ruler_rubber) matByName.mat_ruler_rubber.color.set(p.rubber);
    if (matByName.mat_ruler_glass) matByName.mat_ruler_glass.color.set(p.glass);
    if (matByName.mat_ruler_glow) {
      matByName.mat_ruler_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ruler_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_ruler_glow, gHex, 1.45);
    }
  });

  // 1. Primary sculpted beveled drafting ruler body (axis: 'x' maps 2D u -> +Z, v -> +Y)
  const hh = L.bodyH * 0.5;
  const hd = L.halfD;
  const rulerProfile = [
    [-hd, -hh],
    [hd, -hh],
    [hd, -hh + L.bodyH * 0.28],
    [hd * 0.68, hh],
    [-hd * 0.88, hh],
    [-hd, hh * 0.52]
  ];
  const bodyGeo = makeBeveledExtrude(rulerProfile, L.len - L.capW * 0.24, 0.010 * S, {
    axis: 'x',
    cornerRadius: 0.010 * S,
    bevelSegments: 2
  });
  const bodyMesh = markNamedPart(makeMesh('ruler_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Stepped top graduation inlay deck & crisp 512px millimeter/centimeter scale decal
  const deckGeo = makeRoundedBox(L.scaleDeckLen, L.scaleDeckH, L.scaleDeckD, 0.005 * S, 1, L.smoothness);
  const deckMesh = markNamedPart(makeMesh('ruler_scale_deck', deckGeo, matDeck));
  deckMesh.position.set(0, L.bodyTopY + L.scaleDeckH * 0.42, L.scaleDeckZ);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const matScaleDecal = makeCanvasDecal('mat_ruler_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.deck;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    const padX = 28;
    const usableW = w - padX * 2;
    const totalCm = 30;
    const stepX = usableW / totalCm;

    ctx2d.fillStyle = pal.ink;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'top';
    ctx2d.font = 'bold 20px sans-serif';

    for (let i = 0; i <= totalCm * 2; i++) {
      const x = padX + (i * 0.5) * stepX;
      const isMajor = i % 10 === 0;
      const isCm = i % 2 === 0;
      const tickH = isMajor ? 46 : isCm ? 30 : 18;
      ctx2d.lineWidth = isMajor ? 4 : isCm ? 2.5 : 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 8);
      ctx2d.lineTo(x, h - 8 - tickH);
      ctx2d.stroke();

      if (isMajor) {
        const label = String(i / 2);
        ctx2d.fillText(label, x, 18, 36);
      }
    }

    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('METRIC 30 CM', padX + 4, 48, 150);
    ctx2d.textAlign = 'right';
    ctx2d.fillText('CLASS A', w - padX - 4, 48, 110);
  }, { width: 512, height: 128, roughness: 0.48, metalness: 0.05 });

  mountSurfaceDecal('ruler_top_scale_decal', deckMesh, matScaleDecal, [L.scaleDeckLen * 0.96, L.scaleDeckD * 0.90], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Front beveled brass measuring wear strip & rear recessed brass guide rail
  const frontStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.scaleDeckLen + 0.04 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const frontStrip = markNamedPart(makeMesh('ruler_front_edge_strip', frontStripGeo, matBrass));
  frontStrip.position.set(0, L.footH + L.bodyH * 0.20, L.halfD + 0.004 * S);
  animGroup.add(frontStrip);
  frontStripGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.scaleDeckLen + 0.04 * S, L.railH, L.railD, 0.016 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' }));
  const railMesh = markNamedPart(makeMesh('ruler_rear_guide_rail', railGeo, matBrass));
  railMesh.position.set(0, L.bodyTopY + L.railH * 0.42, L.railZ);
  animGroup.add(railMesh);
  railGeo.dispose();

  // 4. Back spine technical badge decal (for back_34 visual richness)
  const matBackDecal = makeCanvasDecal('mat_ruler_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5E7CC';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRECISION SCALE  •  1:1', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.20 });

  mountSurfaceDecal('ruler_back_badge_decal', bodyMesh, matBackDecal, [0.48 * S, 0.068 * S], {
    face: '-z',
    offsetUV: [0.16 * S, -0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Four molded rubber anti-slip feet (resting cleanly at y = 0)
  const footGeo = makeRoundedBox(0.14 * S, L.footH + 0.010 * S, 0.10 * S, 0.008 * S, 1, 2.5);
  let footIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      footIdx += 1;
      const foot = makeMesh(`ruler_foot_${footIdx}`, footGeo, matRubber);
      foot.position.set(sx * (L.halfLen - 0.14 * S), (L.footH + 0.010 * S) * 0.5, sz * (L.halfD - 0.095 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 6. Chunky brass end ferrules + domed rivets
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.014 * S, 1, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  let rivetIdx = 0;
  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const capX = sx * (L.halfLen - L.capW * 0.5);
    const cap = markNamedPart(makeMesh(`ruler_cap_${side}`, capGeo, matBrass));
    cap.position.set(capX, L.bodyCenterY + 0.002 * S, 0);
    animGroup.add(cap);

    for (const rz of [-0.14 * S, 0.14 * S]) {
      rivetIdx += 1;
      const rTop = makeMesh(`ruler_rivet_top_${rivetIdx}`, rivetGeo, matIron);
      rTop.position.set(capX, L.bodyCenterY + 0.002 * S + L.capH * 0.5 + 0.004 * S, rz);
      animGroup.add(rTop);

      rivetIdx += 1;
      const rBack = makeMesh(`ruler_rivet_back_${rivetIdx}`, rivetGeo, matIron);
      rBack.position.set(capX - sx * 0.03 * S, L.bodyCenterY + (rz > 0 ? 0.022 : -0.022) * S, -L.capD * 0.5 - 0.004 * S);
      animGroup.add(rBack);
    }
  }
  capGeo.dispose();
  rivetGeo.dispose();

  // 7. Right-end hanging eyelet ring & illuminated spirit-level bubble vial
  const eyeletGeo = new THREE.TorusGeometry(L.rEyelet, 0.015 * S, 8, 18);
  const eyelet = markNamedPart(makeMesh('ruler_hang_eyelet', eyeletGeo, matIron));
  eyelet.rotation.x = Math.PI * 0.5;
  eyelet.position.set(L.halfLen + L.rEyelet * 0.55, L.bodyCenterY, 0);
  animGroup.add(eyelet);
  eyeletGeo.dispose();

  const levelX = L.halfLen - L.capW * 0.5;
  const levelY = L.bodyCenterY + L.capH * 0.5 + 0.010 * S;
  const levelHousingGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.064 * S, 0.024 * S, 0.16 * S, 0.012 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' }));
  const levelHousing = markNamedPart(makeMesh('ruler_level_housing', levelHousingGeo, matIron));
  levelHousing.position.set(levelX, levelY, 0);
  animGroup.add(levelHousing);
  levelHousingGeo.dispose();

  const vialCoreGeo = new THREE.CylinderGeometry(L.rVial * 0.72, L.rVial * 0.72, 0.115 * S, 10);
  const vialCore = makeMesh('ruler_level_core', vialCoreGeo, matGlow, false);
  vialCore.rotation.x = Math.PI * 0.5;
  vialCore.position.set(levelX, levelY + 0.006 * S, 0);
  animGroup.add(vialCore);
  vialCoreGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(L.rVial * 0.62, 8, 6);
  const bubble = makeMesh('ruler_level_bubble', bubbleGeo, matBubble, false);
  bubble.scale.set(0.9, 0.85, 1.35);
  bubble.position.set(levelX, levelY + 0.010 * S, 0);
  animGroup.add(bubble);
  bubbleGeo.dispose();

  const vialGlassGeo = new THREE.CylinderGeometry(L.rVial, L.rVial, 0.125 * S, 12);
  const vialGlass = makeMesh('ruler_level_glass', vialGlassGeo, matGlass, false);
  vialGlass.rotation.x = Math.PI * 0.5;
  vialGlass.position.set(levelX, levelY + 0.006 * S, 0);
  animGroup.add(vialGlass);
  vialGlassGeo.dispose();

  // 8. Hinged brass try-square / folding stopper gate (lever_pivot on rear-left rim)
  const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.11 * S, 10);
  const hingeBarrel = markNamedPart(makeMesh('ruler_hinge_barrel', hingeBarrelGeo, matIron));
  hingeBarrel.rotation.z = Math.PI * 0.5;
  hingeBarrel.position.set(L.hingeX, L.hingeY, L.hingeZ);
  animGroup.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.hingeX, L.hingeY, L.hingeZ], {
    role: 'stopper_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const armLenZ = L.rulerD * 0.86;
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, armLenZ, 0.007 * S, 1, 2.5));
  const armMesh = markNamedPart(makeMesh('ruler_stopper_arm', armGeo, matBrass));
  armMesh.position.set(0, 0.014 * S, armLenZ * 0.5);
  leverOffset.add(armMesh);
  armGeo.dispose();

  const stopTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.036 * S, 0.056 * S, 0.008 * S, 1, 2.5));
  const stopTip = makeMesh('ruler_stopper_tip', stopTipGeo, matIron);
  stopTip.position.set(0, 0.018 * S, armLenZ - 0.018 * S);
  leverOffset.add(stopTip);
  stopTipGeo.dispose();

  makeStrutBetween('ruler_stopper_brace', [0, 0.024 * S, 0.04 * S], [0, 0.024 * S, armLenZ - 0.04 * S], 0.012 * S, matIron, {
    embed: 0.010 * S,
    radialSeg: 8,
    parent: leverOffset
  });

  const stopGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const stopGem = makeMesh('ruler_stopper_gem', stopGemGeo, matGlow, false);
  stopGem.position.set(0, 0.042 * S, armLenZ - 0.018 * S);
  leverOffset.add(stopGem);
  stopGemGeo.dispose();

  // 9. Structure knob: Sliding brass caliper & magnifier carriage (drawer_cursor_pivot)
  if (hasCaliperCursor) {
    const cursorPivot = markNamedPart(mountPivotAtLocal('drawer_cursor_pivot', animGroup, [0, L.bodyTopY + L.railH * 0.5, L.railZ], {
      role: 'caliper_slide',
      kind: 'prismatic_slide',
      axes: ['x'],
      slideAxis: [1, 0, 0],
      limitsMeters: { x: [-L.cursorTravel, L.cursorTravel] },
      defaultOpenRatio: openAmount
    }));
    const cursorSlideX = (openAmount - 0.5) * 2 * L.cursorTravel * 0.72;
    const cursorOffset = makeOffsetGroup(cursorPivot, 'cursor_slide_offset', { pos: [cursorSlideX, 0, 0] });

    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.058 * S, L.railD + 0.038 * S, 0.010 * S, 1, 2.5));
    const saddleMesh = markNamedPart(makeMesh('caliper_saddle', saddleGeo, matBrass));
    saddleMesh.position.set(0, 0.024 * S, 0);
    cursorOffset.add(saddleMesh);
    saddleGeo.dispose();

    const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.14 * S, 0.056 * S, 0.009 * S, 1, 2.4));
    const towerMesh = makeMesh('caliper_tower', towerGeo, matIron);
    towerMesh.position.set(0, 0.11 * S, -0.006 * S);
    cursorOffset.add(towerMesh);
    towerGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(`caliper_brace_${sx > 0 ? 'r' : 'l'}`, [sx * 0.055 * S, 0.045 * S, 0], [sx * 0.028 * S, 0.16 * S, -0.006 * S], 0.010 * S, matBrass, {
        embed: 0.010 * S,
        radialSeg: 8,
        parent: cursorOffset
      });
    }

    const lensRingGeo = new THREE.TorusGeometry(L.rLens, 0.014 * S, 10, 22);
    const lensRing = markNamedPart(makeMesh('caliper_magnifier_ring', lensRingGeo, matBrass));
    lensRing.position.set(0, 0.225 * S, -0.006 * S);
    cursorOffset.add(lensRing);
    lensRingGeo.dispose();

    const lensDiscGeo = new THREE.CylinderGeometry(L.rLens * 0.90, L.rLens * 0.90, 0.010 * S, 20);
    const lensDisc = makeMesh('caliper_magnifier_glass', lensDiscGeo, matGlass, false);
    lensDisc.rotation.x = Math.PI * 0.5;
    lensDisc.position.set(0, 0.225 * S, -0.006 * S);
    cursorOffset.add(lensDisc);
    lensDiscGeo.dispose();

    const knobGeo = makeLatheProfile([
      [0, 0],
      [L.rKnob * 0.45, 0],
      [L.rKnob * 0.45, 0.026 * S],
      [L.rKnob, 0.032 * S],
      [L.rKnob, 0.058 * S],
      [L.rKnob * 0.80, 0.066 * S],
      [0, 0.066 * S]
    ], 14);
    const thumbKnob = makeMesh('caliper_thumb_knob', knobGeo, matBrass);
    thumbKnob.rotation.x = -Math.PI * 0.5;
    thumbKnob.position.set(0, 0.028 * S, -(L.railD * 0.5 + 0.014 * S));
    cursorOffset.add(thumbKnob);
    knobGeo.dispose();

    const pointerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.024 * S, 0], [0.024 * S, 0], [0, 0.056 * S]],
      0.018 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const pointer = makeMesh('caliper_pointer_beak', pointerGeo, matIron);
    pointer.position.set(0, 0.020 * S, L.railD * 0.5 + 0.012 * S);
    cursorOffset.add(pointer);
    pointerGeo.dispose();

    const cursorGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    const cursorGem = makeMesh('caliper_status_gem', cursorGemGeo, matGlow, false);
    cursorGem.position.set(0, 0.058 * S, L.railD * 0.5 + 0.012 * S);
    cursorOffset.add(cursorGem);
    cursorGemGeo.dispose();
  }

  // 10. Standard interactive_prop sockets & analytical colliders
  addSocket('top_stack', animGroup, [0, L.bodyTopY + L.scaleDeckH + 0.004 * S, L.scaleDeckZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.scaleDeckLen * 0.30, L.bodyTopY + L.scaleDeckH + 0.004 * S, L.scaleDeckZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.scaleDeckLen * 0.30, L.bodyTopY + L.scaleDeckH + 0.004 * S, L.scaleDeckZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_ruler_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_stopper_arm',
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