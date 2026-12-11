// Asset: wooden_tavern_card_deck | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (tray_kit_boardgame) | Rig: handheld_showcase
// Stylized carved wooden tavern card deck tray with stacked parchment deck, fanned hand & wager chips

export const meta = {
  id: 'wooden_tavern_card_deck',
  name: 'Wooden Tavern Card Deck',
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
  affordances: ['collectible_pickup', 'tabletop_game_prop', 'customizable_colorway'],
  sceneTags: ['tavern', 'card_deck', 'boardgame', 'wooden_tray', 'tabletop', 'medieval', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for picking up or placing the wooden tavern card deck tray',
    top_stack: 'Top center of the stacked card deck for small tokens, dice, or coins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oak_alehouse',
      options: ['oak_alehouse', 'walnut_gambler', 'gilded_royal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.095,
      min: 0.055,
      max: 0.145,
      step: 0.015
    },
    hasFannedHand: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Oak Alehouse Deck',
      values: { colorway: 'oak_alehouse', accentColor: '', deckHeight: 0.095, hasFannedHand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Deck',
      values: { colorway: 'walnut_gambler', accentColor: '', deckHeight: 0.055, hasFannedHand: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Royal High-Stakes Deck',
      values: { colorway: 'gilded_royal', accentColor: '', deckHeight: 0.145, hasFannedHand: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Candlelit Arcane Hand',
      values: { colorway: 'walnut_gambler', accentColor: '#FF9E2C', deckHeight: 0.110, hasFannedHand: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Centered Full Stack',
      values: { colorway: 'gilded_royal', accentColor: '#00E5FF', deckHeight: 0.125, hasFannedHand: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tavern_oak_ale_tankard',
    'carved_tavern_dice_cup',
    'brass_coin_wager_stack',
    'wooden_tavern_score_slate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oak_alehouse', 'walnut_gambler', 'gilded_royal'], 'oak_alehouse');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckHeight = clamp(options.deckHeight, 0.055, 0.145, 0.095);
  const hasFannedHand = options.hasFannedHand !== undefined ? Boolean(options.hasFannedHand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckHeight, hasFannedHand, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    oak_alehouse: {
      wood: '#9C6B3F', darkWood: '#6E4726', felt: '#3B6E4C', brass: '#D4A24C',
      iron: '#3A414A', parchment: '#F3E5C8', leather: '#5A3A22', chip: '#B5483A',
      die: '#EFE3C8', gem: '#FF9E2C'
    },
    walnut_gambler: {
      wood: '#6B4226', darkWood: '#462916', felt: '#7A2532', brass: '#C79B4B',
      iron: '#2F3540', parchment: '#EFE1C2', leather: '#3F2718', chip: '#2F6FD6',
      die: '#E8D8B8', gem: '#FF3B6B'
    },
    gilded_royal: {
      wood: '#7D4B2A', darkWood: '#52301A', felt: '#234A7C', brass: '#E6B84C',
      iron: '#3E4652', parchment: '#FFF6E5', leather: '#4D2C1B', chip: '#D4A24C',
      die: '#F7EFE0', gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.oak_alehouse;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const trayW = (hasFannedHand ? 0.44 : 0.30) * S;
  const trayH = 0.068 * S;
  const trayD = 0.30 * S;
  const footH = 0.018 * S;
  const wallBorder = 0.026 * S;
  const recessDepth = 0.044 * S;
  const innerW = trayW - wallBorder * 2;
  const innerD = trayD - wallBorder * 2;
  const cavityFloorY = footH + trayH - recessDepth;
  const feltH = 0.010 * S;
  const feltTopY = cavityFloorY + feltH;
  const deckH = deckHeight * S;
  const cardW = 0.135 * S;
  const cardD = 0.195 * S;
  const dividerX = 0.016 * S;
  const deckCenterX = hasFannedHand ? -0.088 * S : 0;
  const rChip = 0.026 * S;
  const rRivet = 0.0072 * S;
  const rHandle = 0.022 * S;
  const smooth = roleProfile.edgeStyle === 'crisp_faceted' ? 2.55 : 2.35;

  const L = strictLayout({
    S, trayW, trayH, trayD, footH, wallBorder, recessDepth,
    innerW, innerD, cavityFloorY, feltH, feltTopY,
    deckH, cardW, cardD, dividerX, deckCenterX,
    rChip, rRivet, rHandle, smooth, hasFannedHand
  });

  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_tray_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matFelt = makeMat('mat_tray_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_tray_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_tray_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matParchment = makeMat('mat_card_parchment', 'primary_surface', {
    color: pal.parchment, roughness: 0.68, metalness: 0.02, microKind: 'cloth'
  });
  const matLeather = makeMat('mat_deck_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.62, metalness: 0.04, microKind: 'leather'
  });
  const matChip = makeMat('mat_wager_chip', 'wood_natural', {
    color: pal.chip, roughness: 0.66, metalness: 0.04
  });
  const matDie = makeMat('mat_tavern_die', 'organic_skin', {
    color: pal.die, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone'
  });
  const matGem = makeMat('mat_tavern_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oak_alehouse;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_tray_dark_wood) matByName.mat_tray_dark_wood.color.set(p.darkWood);
    if (matByName.mat_tray_felt) matByName.mat_tray_felt.color.set(p.felt);
    if (matByName.mat_tray_brass) matByName.mat_tray_brass.color.set(p.brass);
    if (matByName.mat_tray_iron) matByName.mat_tray_iron.color.set(p.iron);
    if (matByName.mat_card_parchment) matByName.mat_card_parchment.color.set(p.parchment);
    if (matByName.mat_deck_leather) matByName.mat_deck_leather.color.set(p.leather);
    if (matByName.mat_wager_chip) matByName.mat_wager_chip.color.set(p.chip);
    if (matByName.mat_tavern_die) matByName.mat_tavern_die.color.set(p.die);
    if (matByName.mat_tavern_gem) {
      matByName.mat_tavern_gem.color.set(gHex);
      setDayEmissive(matByName.mat_tavern_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_tavern_gem, gHex, 1.35);
    }
  });

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallBorder, L.recessDepth, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('tavern_deck_tray', trayGeo, matWood));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const feltGeo = makeRoundedBox(L.innerW - 0.008 * S, L.feltH, L.innerD - 0.008 * S, 0.003 * S, 1, L.smooth);
  const feltMesh = markNamedPart(makeMesh('tray_velvet_liner', feltGeo, matFelt));
  feltMesh.position.set(0, L.cavityFloorY + L.feltH * 0.5, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH + 0.006 * S, 0.056 * S, 0.006 * S, 1, 2.8));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH + 0.008 * S, 0.036 * S, 0.006 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tray_foot_${sideTag}`, footGeo, matDarkWood);
      foot.position.set(sx * (L.trayW * 0.5 - 0.036 * S), L.footH * 0.5, sz * (L.trayD * 0.5 - 0.036 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`tray_corner_bracket_${sideTag}`, cornerGeo, matBrass);
      bracket.position.set(sx * (L.trayW * 0.5 - 0.010 * S), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.010 * S));
      animGroup.add(bracket);

      const rivetFrontBack = makeMesh(`tray_rivet_fb_${sideTag}`, rivetGeo, matBrass);
      rivetFrontBack.position.set(sx * (L.trayW * 0.5 - 0.012 * S), L.footH + L.trayH * 0.72, sz * (L.trayD * 0.5 + 0.008 * S));
      animGroup.add(rivetFrontBack);

      const rivetSide = makeMesh(`tray_rivet_side_${sideTag}`, rivetGeo, matBrass);
      rivetSide.position.set(sx * (L.trayW * 0.5 + 0.008 * S), L.footH + L.trayH * 0.72, sz * (L.trayD * 0.5 - 0.012 * S));
      animGroup.add(rivetSide);
    }

    const handleGeo = new THREE.TorusGeometry(L.rHandle, 0.0055 * S, 8, 14);
    const handle = makeMesh(`tray_side_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matIron);
    handle.rotation.y = Math.PI * 0.5;
    handle.position.set(sx * (L.trayW * 0.5 + 0.008 * S), L.footH + L.trayH * 0.50, 0);
    animGroup.add(handle);
    handleGeo.dispose();
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.022 * S], [0.044 * S, 0.022 * S], [0.034 * S, -0.020 * S], [0, -0.030 * S], [-0.034 * S, -0.020 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const claspMesh = markNamedPart(makeMesh('tray_front_clasp', claspGeo, matBrass));
  claspMesh.position.set(0, L.footH + L.trayH * 0.56, L.trayD * 0.5 + 0.004 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.footH + L.trayH * 0.56, L.trayD * 0.5 + 0.016 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
  const sealGem = makeMesh('tavern_seal_gem', sealGemGeo, matGem, false);
  corePivot.add(sealGem);
  sealGemGeo.dispose();

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  for (const [hIdx, hx] of [[1, -L.trayW * 0.26], [2, L.trayW * 0.26]]) {
    const hinge = makeMesh(`tray_rear_hinge_${hIdx}`, hingeGeo, matBrass);
    hinge.position.set(hx, L.footH + L.trayH * 0.72, -L.trayD * 0.5 - 0.004 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  const packetCount = 3;
  const packetGap = 0.0012 * S;
  const packetH = (L.deckH - packetGap * (packetCount - 1)) / packetCount;
  for (let i = 0; i < packetCount; i++) {
    const jitterW = (i === 1 ? -0.002 : 0) * S;
    const pGeo = makeRoundedBox(L.cardW + jitterW, packetH, L.cardD + jitterW, 0.004 * S, 1, L.smooth);
    const packet = markNamedPart(makeMesh(`card_deck_packet_${i + 1}`, pGeo, matParchment));
    const yMid = L.feltTopY + i * (packetH + packetGap) + packetH * 0.5;
    const microYaw = (rand() - 0.5) * 0.045;
    const microShiftX = (rand() - 0.5) * 0.003 * S;
    const microShiftZ = (rand() - 0.5) * 0.003 * S;
    packet.position.set(L.deckCenterX + microShiftX, yMid, microShiftZ);
    packet.rotation.y = microYaw;
    animGroup.add(packet);
    pGeo.dispose();
  }

  const topCardH = 0.006 * S;
  const topCardGeo = makeRoundedBox(L.cardW, topCardH, L.cardD, 0.0025 * S, 1, L.smooth);
  const topCardMesh = markNamedPart(makeMesh('tavern_top_card', topCardGeo, matParchment));
  topCardMesh.position.set(L.deckCenterX, L.feltTopY + L.deckH + topCardH * 0.5 + 0.0008 * S, 0);
  animGroup.add(topCardMesh);
  topCardGeo.dispose();

  const strapY = L.feltTopY + L.deckH * 0.52;
  const strapHalfW = L.cardW * 0.5 + 0.0045 * S;
  const strapHalfD = L.cardD * 0.5 + 0.0045 * S;
  const strapPts = [
    [L.deckCenterX - strapHalfW, strapY, -strapHalfD],
    [L.deckCenterX + strapHalfW, strapY, -strapHalfD],
    [L.deckCenterX + strapHalfW, strapY, strapHalfD],
    [L.deckCenterX - strapHalfW, strapY, strapHalfD]
  ];
  const strapGeo = makeTaperedTube(strapPts, 0.0055 * S, 24, 6, {
    profile: 'strap', aspect: 2.2, closed: true, normalHint: [0, 1, 0]
  });
  animGroup.add(markNamedPart(makeMesh('deck_leather_strap', strapGeo, matLeather)));
  strapGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  const buckle = makeMesh('deck_strap_buckle', buckleGeo, matBrass);
  buckle.position.set(L.deckCenterX, strapY, strapHalfD + 0.003 * S);
  animGroup.add(buckle);
  buckleGeo.dispose();

  const matCardBackDecal = makeCanvasDecal('mat_card_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3E5C8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#7A2532';
    ctx2d.fillRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.strokeStyle = '#F3E5C8';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 58);
    ctx2d.lineTo(w - 50, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 58);
    ctx2d.lineTo(50, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#462916';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 34, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#F3E5C8';
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TAVERN', w * 0.5, 44, w - 88);
    ctx2d.fillText('DECK', w * 0.5, h - 44, w - 88);
  }, {
    width: 256, height: 384, roughness: 0.52, metalness: 0.12,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.22, nightUseAccent: true
  });
  mountSurfaceDecal('tavern_card_back_decal', topCardMesh, matCardBackDecal, [L.cardW * 0.90, L.cardD * 0.90], {
    face: '+y',
    surfaceOffset: 0.0032 * S,
    parent: animGroup
  });

  if (L.hasFannedHand) {
    const divGeo = makeRoundedBox(0.014 * S, L.recessDepth * 0.62, L.innerD - 0.012 * S, 0.004 * S, 1, 2.6);
    const divider = markNamedPart(makeMesh('tray_center_divider', divGeo, matDarkWood));
    divider.position.set(L.dividerX, L.feltTopY + L.recessDepth * 0.28, 0);
    animGroup.add(divider);
    divGeo.dispose();

    const fanCardW = 0.068 * S;
    const fanCardD = 0.096 * S;
    const fanCardH = 0.0045 * S;
    const fanGeo = makeRoundedBox(fanCardW, fanCardH, fanCardD, 0.002 * S, 1, L.smooth);
    const fanSpecs = [
      { idx: 1, x: 0.088 * S, y: L.feltTopY + fanCardH * 0.5 + 0.0005 * S, z: 0.044 * S, yaw: 0.24 },
      { idx: 2, x: 0.114 * S, y: L.feltTopY + fanCardH * 1.5 + 0.0015 * S, z: 0.048 * S, yaw: -0.20 }
    ];
    for (const fc of fanSpecs) {
      const cMesh = makeMesh(`tavern_fanned_card_${fc.idx}`, fanGeo, matParchment);
      cMesh.position.set(fc.x, fc.y, fc.z);
      cMesh.rotation.y = fc.yaw;
      animGroup.add(cMesh);
    }

    const trumpCard = markNamedPart(makeMesh('tavern_drawn_trump_card', fanGeo, matParchment));
    trumpCard.position.set(0.102 * S, L.feltTopY + fanCardH * 2.5 + 0.0025 * S, 0.052 * S);
    animGroup.add(trumpCard);
    fanGeo.dispose();

    const matTrumpFaceDecal = makeCanvasDecal('mat_trump_face_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4726';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.font = 'bold 42px Georgia, serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'top';
      ctx2d.fillText('A', 26, 22, 60);
      ctx2d.textAlign = 'right';
      ctx2d.textBaseline = 'bottom';
      ctx2d.fillText('A', w - 26, h - 22, 60);

      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.26);
      ctx2d.lineTo(w * 0.76, h * 0.56);
      ctx2d.lineTo(w * 0.64, h * 0.72);
      ctx2d.lineTo(w * 0.36, h * 0.72);
      ctx2d.lineTo(w * 0.24, h * 0.56);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.52, 22, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 384, roughness: 0.48, metalness: 0.08 });
    mountSurfaceDecal('tavern_trump_face_decal', trumpCard, matTrumpFaceDecal, [fanCardW * 0.90, fanCardD * 0.90], {
      face: '+y',
      surfaceOffset: 0.0028 * S,
      parent: animGroup
    });

    const chipH = 0.0085 * S;
    const chipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rChip * 0.92, 0], [L.rChip, chipH * 0.25], [L.rChip, chipH * 0.75],
      [L.rChip * 0.92, chipH], [0, chipH]
    ], 16));
    const chipOffsets = [
      [0.068 * S, 0, -0.068 * S, matChip],
      [0.070 * S, chipH + 0.0005 * S, -0.066 * S, matBrass],
      [0.066 * S, (chipH + 0.0005 * S) * 2, -0.069 * S, matChip]
    ];
    for (let i = 0; i < chipOffsets.length; i++) {
      const [cx, cy, cz, cMat] = chipOffsets[i];
      const chip = makeMesh(`tavern_wager_chip_${i + 1}`, chipGeo, cMat);
      chip.position.set(cx, L.feltTopY + cy, cz);
      animGroup.add(chip);
    }
    chipGeo.dispose();

    const dieSize = 0.036 * S;
    const dieGeo = makeRoundedBox(dieSize, dieSize, dieSize, 0.007 * S, 2, 2.5);
    const dieMesh = markNamedPart(makeMesh('tavern_bone_die', dieGeo, matDie));
    dieMesh.position.set(0.142 * S, L.feltTopY + dieSize * 0.5, -0.066 * S);
    dieMesh.rotation.y = 0.34;
    animGroup.add(dieMesh);
    dieGeo.dispose();

    const pipGeo = new THREE.SphereGeometry(0.0034 * S, 6, 5);
    for (const [pi, px, pz] of [[1, -0.008, -0.008], [2, 0.008, -0.008], [3, -0.008, 0.008], [4, 0.008, 0.008]]) {
      const pip = makeMesh(`tavern_die_pip_${pi}`, pipGeo, matDarkWood, false);
      pip.position.set(px * S, dieSize * 0.5 + 0.0004 * S, pz * S);
      dieMesh.add(pip);
    }
    pipGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.footH + L.trayH * 0.65, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [L.deckCenterX, L.feltTopY + L.deckH + topCardH + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_tavern_deck_tray',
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