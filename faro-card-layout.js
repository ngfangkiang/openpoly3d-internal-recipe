// Asset: faro_card_layout | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (tray_kit_boardgame) | Rig: handheld_showcase | License: MIT

export const meta = {
  id: 'faro_card_layout',
  name: 'Faro Card Layout',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'boardgame_kit', 'customizable_colorway'],
  sceneTags: ['faro', 'cards', 'boardgame', 'saloon', 'casino', 'tabletop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for boardgame kit handling',
    tabletop_center: 'Top felt center anchor for placing bonus tokens or dealer totems',
    slot_1: 'Active betting chip stack anchor on the layout felt',
    slot_2: 'Secondary high-card wager anchor on the layout felt'
  },
  parameters: {
    rarity: {
      type: 'select',
      group: 'style',
      default: 'epic',
      options: ['rare', 'epic', 'legendary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.46,
      max: 0.65,
      step: 0.03
    },
    chipStackCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 4,
      step: 1
    },
    hasDealingBoxAndAbacus: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Frontier Saloon Faro Layout',
      values: { rarity: 'epic', accentColor: '', boardWidth: 0.56, chipStackCount: 3, hasDealingBoxAndAbacus: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Traveler Faro Mat',
      values: { rarity: 'rare', accentColor: '', boardWidth: 0.46, chipStackCount: 1, hasDealingBoxAndAbacus: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'High-Roller Tiger Bank',
      values: { rarity: 'legendary', accentColor: '', boardWidth: 0.65, chipStackCount: 4, hasDealingBoxAndAbacus: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Gaslight Stakes',
      values: { rarity: 'epic', accentColor: '#00E5FF', boardWidth: 0.58, chipStackCount: 3, hasDealingBoxAndAbacus: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Compact Tournament Board',
      values: { rarity: 'legendary', accentColor: '#FF3B6B', boardWidth: 0.52, chipStackCount: 2, hasDealingBoxAndAbacus: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_casekeeper_abacus',
    'silver_faro_dealing_shoe',
    'ivory_poker_chip_rack',
    'saloon_tiger_wager_token'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.46, 0.65, 0.56);
  const chipStackCount = clampInt(options.chipStackCount, 1, 4, 3);
  const hasDealingBoxAndAbacus = options.hasDealingBoxAndAbacus !== undefined ? Boolean(options.hasDealingBoxAndAbacus) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    rarity, accentColor, boardWidth, chipStackCount, hasDealingBoxAndAbacus, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity
  });

  const PALETTES = {
    rare: {
      wood: '#7A4E2D',
      felt: '#2E6F40',
      brass: '#C8963E',
      silver: '#B8C4D0',
      ivory: '#FFF6E5',
      chipRed: '#C93B4B',
      chipBlue: '#2F6FD6',
      glow: '#FF9E2C'
    },
    epic: {
      wood: '#5A3620',
      felt: '#1F6E43',
      brass: '#D4A24C',
      silver: '#C8D4E0',
      ivory: '#FFF6E5',
      chipRed: '#D6384C',
      chipBlue: '#2F6FD6',
      glow: '#FF9E2C'
    },
    legendary: {
      wood: '#3E2418',
      felt: '#7A1F2E',
      brass: '#E8B94F',
      silver: '#DCE6F2',
      ivory: '#FFF8EB',
      chipRed: '#2F6FD6',
      chipBlue: '#1F7A4C',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[rarity] || PALETTES.epic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const trayW = boardWidth * S;
  const trayD = boardWidth * 0.72 * S;
  const trayH = 0.044 * S;
  const footH = 0.014 * S;
  const rimW = 0.032 * S;
  const recessDepth = 0.018 * S;
  const feltH = 0.008 * S;
  const innerW = trayW - rimW * 2;
  const innerD = trayD - rimW * 2;
  const feltTopY = footH + trayH - recessDepth + feltH;
  const cardW = innerW * 0.112;
  const cardD = innerD * 0.255;
  const cardH = 0.0055 * S;
  const rChip = 0.017 * S;
  const chipH = 0.0065 * S;
  const rCoin = 0.015 * S;

  const L = strictLayout({
    S,
    trayW,
    trayD,
    trayH,
    footH,
    rimW,
    recessDepth,
    feltH,
    innerW,
    innerD,
    feltTopY,
    cardW,
    cardD,
    cardH,
    rChip,
    chipH,
    rCoin,
    chipStackCount,
    hasDealingBoxAndAbacus,
    smoothness: roleProfile.edgeStyle === 'crisp_faceted' ? 2.45 : 2.30
  });

  const matWood = makeMat('mat_faro_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matFelt = makeMat('mat_faro_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_faro_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSilver = makeMat('mat_faro_silver', 'metal_hardware', {
    color: pal.silver,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matIvory = makeMat('mat_faro_ivory', 'primary_surface', {
    color: pal.ivory,
    roughness: 0.42,
    metalness: 0.04,
    microKind: 'horn_bone'
  });
  const matChipRed = makeMat('mat_faro_chip_red', 'secondary_trim', {
    color: pal.chipRed,
    roughness: 0.36,
    metalness: 0.08
  });
  const matChipBlue = makeMat('mat_faro_chip_blue', 'secondary_trim', {
    color: pal.chipBlue,
    roughness: 0.36,
    metalness: 0.08
  });
  const matEmissive = makeMat('mat_faro_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.rarity] || PALETTES.epic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_faro_wood) matByName.mat_faro_wood.color.set(p.wood);
    if (matByName.mat_faro_felt) matByName.mat_faro_felt.color.set(p.felt);
    if (matByName.mat_faro_brass) matByName.mat_faro_brass.color.set(p.brass);
    if (matByName.mat_faro_silver) matByName.mat_faro_silver.color.set(p.silver);
    if (matByName.mat_faro_ivory) matByName.mat_faro_ivory.color.set(p.ivory);
    if (matByName.mat_faro_chip_red) matByName.mat_faro_chip_red.color.set(p.chipRed);
    if (matByName.mat_faro_chip_blue) matByName.mat_faro_chip_blue.color.set(p.chipBlue);
    if (matByName.mat_faro_glow) {
      matByName.mat_faro_glow.color.set(gHex);
      setDayEmissive(matByName.mat_faro_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_faro_glow, gHex, 1.45);
    }
  });

  // 1. Primary Recessed Mahogany Board Frame & Baize Felt Bed
  const trayGeo = makeRecessedPanel(
    L.trayW,
    L.trayH,
    L.trayD,
    L.rimW,
    L.recessDepth,
    0.008 * S,
    { upAxis: '+y' }
  );
  const trayMesh = markNamedPart(makeMesh('faro_board_frame', trayGeo, matWood));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const feltPadGeo = makeRoundedBox(
    L.innerW - 0.008 * S,
    L.feltH,
    L.innerD - 0.008 * S,
    0.003 * S,
    1,
    L.smoothness
  );
  const feltMesh = markNamedPart(makeMesh('faro_baize_felt', feltPadGeo, matFelt));
  feltMesh.position.set(0, L.footH + L.trayH - L.recessDepth + L.feltH * 0.5, 0);
  animGroup.add(feltMesh);
  feltPadGeo.dispose();

  // 2. Corner Claw Feet, Brass CornerClasps & Rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.footH + 0.008 * S, 0.058 * S, 0.006 * S, 1, 2.5));
  const cornerClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.trayH + 0.008 * S, 0.046 * S, 0.006 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

  for (const [xi, sx] of [-1, 1].entries()) {
    for (const [zi, sz] of [-1, 1].entries()) {
      const tag = `${xi === 0 ? 'r' : 'l'}_${zi === 0 ? 'b' : 'f'}`;
      const foot = makeMesh(`faro_foot_${tag}`, footGeo, matBrass);
      foot.position.set(
        sx * (L.trayW * 0.5 - 0.036 * S),
        (L.footH + 0.008 * S) * 0.5,
        sz * (L.trayD * 0.5 - 0.036 * S)
      );
      animGroup.add(foot);

      const clasp = makeMesh(`faro_corner_clasp_${tag}`, cornerClaspGeo, matBrass);
      clasp.position.set(
        sx * (L.trayW * 0.5 - 0.016 * S),
        L.footH + L.trayH * 0.5,
        sz * (L.trayD * 0.5 - 0.016 * S)
      );
      animGroup.add(clasp);

      const rivet = makeMesh(`faro_corner_rivet_${tag}`, rivetGeo, matSilver);
      rivet.position.set(
        sx * (L.trayW * 0.5 - 0.016 * S),
        L.footH + L.trayH + 0.005 * S,
        sz * (L.trayD * 0.5 - 0.016 * S)
      );
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerClaspGeo.dispose();
  rivetGeo.dispose();

  // 3. Front Saloon Brass Nameplate & Back Felt Inscription Decal
  const frontPlaqueGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.trayW * 0.42, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.4)
  );
  const frontPlaque = markNamedPart(makeMesh('faro_front_plaque', frontPlaqueGeo, matBrass));
  frontPlaque.position.set(0, L.footH + L.trayH * 0.5, L.trayD * 0.5 + 0.003 * S);
  animGroup.add(frontPlaque);
  frontPlaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_faro_plaque_decal', (ctx, w, h) => {
    ctx.fillStyle = '#2B1B0E';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#E8B94F';
    ctx.lineWidth = 6;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = '#FFF6E5';
    ctx.font = 'bold 26px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('FARO BANK · 13', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('faro_plaque_label', frontPlaque, matPlaqueDecal, [L.trayW * 0.38, 0.016 * S], {
    face: '+z',
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Top Felt Faro Betting Grid & Spade Medallion Decal
  const matFeltGridDecal = makeCanvasDecal('mat_faro_felt_grid_decal', (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = '#E8B94F';
    ctx.lineWidth = 5;
    ctx.strokeRect(14, 14, w - 28, h - 28);

    ctx.strokeStyle = 'rgba(255, 246, 229, 0.55)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(40, h * 0.5);
    ctx.lineTo(w - 40, h * 0.5);
    ctx.stroke();

    // Central High-Card & Spade Pot Circle
    ctx.fillStyle = 'rgba(20, 48, 30, 0.82)';
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.5, 38, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#E8B94F';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = '#FFF6E5';
    ctx.font = 'bold 20px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('HIGH CARD', w * 0.5, h * 0.24, 140);
    ctx.fillText('♠ POT ♠', w * 0.5, h * 0.5, 64);
    ctx.fillText('BUCK THE TIGER', w * 0.5, h * 0.77, 170);
  }, {
    width: 512,
    height: 256,
    roughness: 0.78,
    metalness: 0.08,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.05,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });

  mountSurfaceDecal(
    'faro_felt_betting_lines',
    feltMesh,
    matFeltGridDecal,
    [L.innerW * 0.86, L.innerD * 0.84],
    {
      face: '+y',
      surfaceOffset: 0.0045,
      conformToSurface: 'auto',
      parent: animGroup
    }
  );

  // 5. The 13 Spade Suit Cards of the Traditional Faro Layout (2 Rows of 6 + Side 7-Card)
  const cardGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.0018 * S, 1, 2.2)
  );

  const topRanks = ['A', '2', '3', '4', '5', '6'];
  const botRanks = ['K', 'Q', 'J', '10', '9', '8'];
  const colSpanX = L.innerW * 0.66;
  const colStartX = -L.innerW * 0.06 - colSpanX * 0.5;
  const colStepX = colSpanX / 5;
  const rowZTop = -L.innerD * 0.27;
  const rowZBot = L.innerD * 0.27;

  for (let i = 0; i < 6; i++) {
    const cx = colStartX + i * colStepX;
    const cardTop = makeMesh(`faro_card_spade_${topRanks[i]}`, cardGeo, matIvory);
    cardTop.position.set(cx, L.feltTopY + L.cardH * 0.42, rowZTop);
    cardTop.rotation.y = ((i % 2 === 0 ? 1 : -1) * 0.018);
    animGroup.add(cardTop);

    const cardBot = makeMesh(`faro_card_spade_${botRanks[i]}`, cardGeo, matIvory);
    cardBot.position.set(cx, L.feltTopY + L.cardH * 0.42, rowZBot);
    cardBot.rotation.y = ((i % 2 === 0 ? -1 : 1) * 0.018);
    animGroup.add(cardBot);
  }

  // 13th Card (7 of Spades) at the right turn of the U-shaped Faro layout
  const cardSeven = markNamedPart(makeMesh('faro_card_spade_7', cardGeo, matIvory));
  cardSeven.position.set(colStartX + 5 * colStepX + L.cardW * 1.18, L.feltTopY + L.cardH * 0.42, 0);
  animGroup.add(cardSeven);

  // 6. Crisp Spade Face Decal on the Hero Ace, King & 7 of Spades
  const matCardSpadeDecal = makeCanvasDecal('mat_faro_card_spade_decal', (ctx, w, h) => {
    ctx.fillStyle = '#FFF8EB';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#C8963E';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#1E2229';
    ctx.font = 'bold 28px serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('♠', 14, 12, 36);
    ctx.font = 'bold 54px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('♠', w * 0.5, h * 0.54, 72);
  }, { width: 128, height: 192, roughness: 0.35, metalness: 0.05 });

  mountSurfaceDecal(
    'faro_card_7_face_decal',
    cardSeven,
    matCardSpadeDecal,
    [L.cardW * 0.82, L.cardD * 0.82],
    {
      face: '+y',
      surfaceOffset: 0.0035,
      conformToSurface: 'auto',
      parent: animGroup
    }
  );
  cardGeo.dispose();

  // 7. Wager Chip Stacks & Hexagonal "Copper" Stopper Marker (Structure Knob: chipStackCount)
  const chipGeo = bakeConvexEdgeHighlight(
    makeLatheProfile([
      [0, 0],
      [L.rChip, 0],
      [L.rChip, L.chipH],
      [L.rChip * 0.76, L.chipH],
      [0, L.chipH]
    ], 16)
  );

  const stackCoords = [
    { x: colStartX + colStepX * 0.5, z: -L.innerD * 0.04, count: 4, matA: matChipRed, matB: matIvory, hasCopper: true },
    { x: colStartX + colStepX * 2.5, z: L.innerD * 0.05, count: 3, matA: matChipBlue, matB: matChipRed, hasCopper: false },
    { x: colStartX + colStepX * 4.0, z: -L.innerD * 0.05, count: 5, matA: matBrass, matB: matChipBlue, hasCopper: true },
    { x: colStartX + colStepX * 1.5, z: L.innerD * 0.27, count: 3, matA: matChipRed, matB: matBrass, hasCopper: false }
  ];

  const copperGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(
      [
        [-0.011 * S, 0.006 * S],
        [0, 0.013 * S],
        [0.011 * S, 0.006 * S],
        [0.011 * S, -0.006 * S],
        [0, -0.013 * S],
        [-0.011 * S, -0.006 * S]
      ],
      0.0055 * S,
      0.0012 * S,
      { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 }
    )
  );

  for (let sIdx = 0; sIdx < L.chipStackCount; sIdx++) {
    const st = stackCoords[sIdx];
    const stackGroup = markNamedPart(
      mountPivotAtLocal(`faro_chip_stack_${sIdx + 1}`, animGroup, [st.x, L.feltTopY - 0.002 * S, st.z])
    );
    for (let c = 0; c < st.count; c++) {
      const chipMat = c % 2 === 0 ? st.matA : st.matB;
      const chip = makeMesh(`faro_chip_${sIdx + 1}_${c + 1}`, chipGeo, chipMat);
      chip.position.set(
        (c % 2 === 0 ? 1 : -1) * 0.0012 * S,
        c * (L.chipH - 0.0005 * S),
        (c % 3 === 0 ? 1 : -1) * 0.001 * S
      );
      stackGroup.add(chip);
    }
    if (st.hasCopper) {
      const copper = makeMesh(`faro_copper_token_${sIdx + 1}`, copperGeo, matEmissive);
      copper.position.set(0, st.count * (L.chipH - 0.0005 * S) + 0.002 * S, 0);
      stackGroup.add(copper);
    }
  }
  chipGeo.dispose();
  copperGeo.dispose();

  // 8. Center Glowing Tiger Bank Emblem (`core_pivot`)
  const corePivot = markNamedPart(
    mountPivotAtLocal('core_pivot', animGroup, [colStartX + colStepX * 2.5, L.feltTopY + 0.005 * S, -L.innerD * 0.02], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.003 * S, bobHz: 0.8 }
    })
  );

  const bezelGeo = bakeConvexEdgeHighlight(
    makeLatheProfile([
      [0, -0.006 * S],
      [L.rCoin * 1.22, -0.006 * S],
      [L.rCoin * 1.28, 0.003 * S],
      [L.rCoin * 0.92, 0.005 * S],
      [0, 0.005 * S]
    ], 16)
  );
  const coreBezel = makeMesh('faro_tiger_medallion_bezel', bezelGeo, matBrass);
  corePivot.add(coreBezel);
  bezelGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCoin * 0.72, 0)));
  const coreGem = markNamedPart(makeMesh('faro_tiger_luck_gem', gemGeo, matEmissive, false));
  coreGem.scale.set(1.0, 0.52, 1.0);
  coreGem.position.set(0, 0.007 * S, 0);
  corePivot.add(coreGem);
  gemGeo.dispose();

  // 9. Optional Silver Faro Dealing Box & Casekeeper Abacus (Structure Knob: hasDealingBoxAndAbacus)
  if (L.hasDealingBoxAndAbacus) {
    const shoeW = L.cardW * 1.24;
    const shoeH = 0.032 * S;
    const shoeD = L.cardD * 1.18;
    const shoeX = -L.innerW * 0.5 + shoeW * 0.66;
    const shoeZ = -L.innerD * 0.16;

    const shoeGeo = bakeConvexEdgeHighlight(
      makeRecessedPanel(shoeW, shoeH, shoeD, 0.006 * S, shoeH * 0.55, 0.003 * S, { upAxis: '+y' })
    );
    const shoeMesh = markNamedPart(makeMesh('faro_silver_dealing_box', shoeGeo, matSilver));
    shoeMesh.position.set(shoeX, L.feltTopY + shoeH * 0.45, shoeZ);
    shoeMesh.rotation.y = 0.12;
    animGroup.add(shoeMesh);
    shoeGeo.dispose();

    const deckInShoeGeo = makeRoundedBox(shoeW * 0.78, shoeH * 0.52, shoeD * 0.80, 0.002 * S, 1, 2.2);
    const deckInShoe = makeMesh('faro_shoe_top_card', deckInShoeGeo, matIvory);
    deckInShoe.position.set(shoeX, L.feltTopY + shoeH * 0.58, shoeZ);
    deckInShoe.rotation.y = 0.12;
    animGroup.add(deckInShoe);
    deckInShoeGeo.dispose();

    // Casekeeper Abacus Stand on Left Side
    const abacusW = 0.044 * S;
    const abacusH = 0.022 * S;
    const abacusD = L.innerD * 0.36;
    const abacusX = -L.innerW * 0.5 + abacusW * 0.75;
    const abacusZ = L.innerD * 0.22;

    const abacusFrameGeo = bakeConvexEdgeHighlight(
      makeRecessedPanel(abacusW, abacusH, abacusD, 0.006 * S, abacusH * 0.55, 0.0025 * S, { upAxis: '+y' })
    );
    const abacusFrame = markNamedPart(makeMesh('faro_casekeeper_abacus', abacusFrameGeo, matWood));
    abacusFrame.position.set(abacusX, L.feltTopY + abacusH * 0.44, abacusZ);
    animGroup.add(abacusFrame);
    abacusFrameGeo.dispose();

    const rodGeo = new THREE.CylinderGeometry(0.0022 * S, 0.0022 * S, abacusW * 0.82, 6);
    rodGeo.rotateZ(Math.PI * 0.5);
    const beadGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);

    for (let r = 0; r < 3; r++) {
      const rz = abacusZ + (r - 1) * (abacusD * 0.28);
      const rod = makeMesh(`faro_abacus_rod_${r + 1}`, rodGeo, matBrass);
      rod.position.set(abacusX, L.feltTopY + abacusH * 0.68, rz);
      animGroup.add(rod);

      const bead = makeMesh(`faro_abacus_bead_${r + 1}`, beadGeo, r === 1 ? matEmissive : matIvory);
      bead.position.set(abacusX + (r - 1) * 0.006 * S, L.feltTopY + abacusH * 0.68, rz);
      animGroup.add(bead);
    }
    rodGeo.dispose();
    beadGeo.dispose();
  }

  // 10. Standard Sockets & Physics Collider
  addSocket('pickup_center', animGroup, [0, L.feltTopY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('tabletop_center', animGroup, [0, L.feltTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [colStartX + colStepX * 1.5, L.feltTopY, -L.innerD * 0.27], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [colStartX + colStepX * 3.5, L.feltTopY, L.innerD * 0.27], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_faro_board',
    type: 'box',
    parentNode: animGroup,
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