// Asset: wooden_card_deck_box | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (tray_kit_boardgame) | Rig: handheld_showcase + hinged lid_pivot
// Spec: Hollow walnut/cherry/ebony deck box with velvet liner, card stack, dice bay & brass clasp

export const meta = {
  id: 'wooden_card_deck_box',
  name: 'Wooden Card Deck Box',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'openable_container', 'customizable_colorway'],
  sceneTags: ['boardgame', 'cards', 'deck_box', 'tabletop', 'wood', 'collectible', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for grabbing or placing the wooden card deck box',
    interior_socket: 'Inside the velvet-lined card bay for mounting custom tokens or hero cards',
    top_stack: 'Top center of the hinged lid for stacking dice, counters, or miniature tokens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'cherry_crimson', 'ebony_arcane']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    hasCardDeck: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Collector Deck Box',
      values: { colorway: 'walnut_brass', accentColor: '', deckHeight: 0.24, hasCardDeck: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Travel Case',
      values: { colorway: 'cherry_crimson', accentColor: '', deckHeight: 0.18, hasCardDeck: false, openAmount: 0.0, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Commander Vault',
      values: { colorway: 'walnut_brass', accentColor: '', deckHeight: 0.32, hasCardDeck: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Ebony Night Deck',
      values: { colorway: 'ebony_arcane', accentColor: '#00E5FF', deckHeight: 0.26, hasCardDeck: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Empty Cherry Box',
      values: { colorway: 'cherry_crimson', accentColor: '#FF9E2C', deckHeight: 0.28, hasCardDeck: false, openAmount: 0.25, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'polyhedral_dice_set',
    'tabletop_wooden_dice_tray',
    'fantasy_playing_card_stack',
    'brass_score_counter_dial'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'cherry_crimson', 'ebony_arcane'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckHeight = clamp(options.deckHeight, 0.18, 0.32, 0.24);
  const hasCardDeck = options.hasCardDeck !== undefined ? Boolean(options.hasCardDeck) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckHeight, hasCardDeck, openAmount, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    walnut_brass:   { wood: '#845430', woodDark: '#56341C', velvet: '#7A2030', brass: '#D4A24C', sleeve: '#2B4C7E', gem: '#FF9E2C', dieA: '#C93B4B', dieB: '#2F6FD6' },
    cherry_crimson: { wood: '#8E412D', woodDark: '#5C2518', velvet: '#1F4E3D', brass: '#E2B65A', sleeve: '#9B2938', gem: '#FF3B6B', dieA: '#E6B84C', dieB: '#3B8C5A' },
    ebony_arcane:   { wood: '#3E363E', woodDark: '#26212A', velvet: '#312668', brass: '#A4B2C2', sleeve: '#4A2C74', gem: '#00E5FF', dieA: '#00B8D4', dieB: '#A371F7' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const boxW = 0.42 * S;
  const boxD = 0.30 * S;
  const boxH = deckHeight * S;
  const footH = 0.018 * S;
  const wallThick = 0.026 * S;
  const lidH = 0.068 * S;
  const innerW = boxW - wallThick * 2;
  const innerD = boxD - wallThick * 2;
  const cavityFloorY = footH + boxH * 0.20;
  const lidHingeY = footH + boxH;
  const lidHingeZ = -boxD * 0.5;
  const dividerX = 0.062 * S;
  const dividerThick = 0.014 * S;
  const mainBayCenterX = (-innerW * 0.5 + (dividerX - dividerThick * 0.5)) * 0.5;
  const sideBayCenterX = ((dividerX + dividerThick * 0.5) + innerW * 0.5) * 0.5;
  const rFoot = 0.022 * S;
  const rHinge = 0.012 * S;
  const rD20 = 0.025 * S;
  const rCoin = 0.023 * S;

  const L = strictLayout({
    S, boxW, boxD, boxH, footH, wallThick, lidH, innerW, innerD,
    cavityFloorY, lidHingeY, lidHingeZ, dividerX, dividerThick,
    mainBayCenterX, sideBayCenterX, rFoot, rHinge, rD20, rCoin
  });

  const matWood = makeMat('mat_box_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
  const matWoodDark = makeMat('mat_box_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02 });
  const matVelvet = makeMat('mat_velvet_liner', 'cloth_accent', { color: pal.velvet, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold' });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matCardStock = makeMat('mat_card_stock', 'primary_surface', { color: '#F5EEDB', roughness: 0.54, metalness: 0.0 });
  const matSleeve = makeMat('mat_card_sleeve', 'secondary_trim', { color: pal.sleeve, roughness: 0.38, metalness: 0.06 });
  const matDieA = makeMat('mat_die_primary', 'secondary_trim', { color: pal.dieA, roughness: 0.22, metalness: 0.08 });
  const matDieB = makeMat('mat_die_secondary', 'secondary_trim', { color: pal.dieB, roughness: 0.22, metalness: 0.08 });
  const matGem = makeMat('mat_clasp_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_box_wood) matByName.mat_box_wood.color.set(p.wood);
    if (matByName.mat_box_wood_dark) matByName.mat_box_wood_dark.color.set(p.woodDark);
    if (matByName.mat_velvet_liner) matByName.mat_velvet_liner.color.set(p.velvet);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_card_sleeve) matByName.mat_card_sleeve.color.set(p.sleeve);
    if (matByName.mat_die_primary) matByName.mat_die_primary.color.set(p.dieA);
    if (matByName.mat_die_secondary) matByName.mat_die_secondary.color.set(p.dieB);
    if (matByName.mat_clasp_gem) {
      matByName.mat_clasp_gem.color.set(gHex);
      setDayEmissive(matByName.mat_clasp_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_clasp_gem, gHex, 1.35);
    }
  });

  // Primary hollow base cavity
  const baseGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallThick, L.boxH * 0.80, 0.011 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('deck_box_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.boxH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Base plinth skirt band (protrudes cleanly to break boxy vertical profile)
  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.014 * S, 0.024 * S, L.boxD + 0.014 * S, 0.006 * S, 2, 2.5));
  const skirtMesh = markNamedPart(makeMesh('deck_base_skirt', skirtGeo, matWoodDark));
  skirtMesh.position.set(0, L.footH + 0.014 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  // Interior velvet floor & asymmetric wooden partition
  const velvetFloorGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.008 * S, L.innerD - 0.008 * S, 0.002 * S, 1, 2.2);
  const velvetFloor = markNamedPart(makeMesh('deck_velvet_floor', velvetFloorGeo, matVelvet));
  velvetFloor.position.set(0, L.cavityFloorY + 0.004 * S, 0);
  animGroup.add(velvetFloor);
  velvetFloorGeo.dispose();

  const dividerH = L.boxH * 0.66;
  const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dividerThick, dividerH, L.innerD - 0.008 * S, 0.003 * S, 1, 2.6));
  const dividerMesh = markNamedPart(makeMesh('deck_inner_divider', dividerGeo, matWoodDark));
  dividerMesh.position.set(L.dividerX, L.cavityFloorY + dividerH * 0.5, 0);
  animGroup.add(dividerMesh);
  dividerGeo.dispose();

  // Turned brass bun feet, corner protectors, rivets & side finger grips
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rFoot * 0.72, 0], [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.86, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12));
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.036 * S, 0.034 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`deck_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.boxW * 0.5 - 0.034 * S), 0, sz * (L.boxD * 0.5 - 0.034 * S));
      animGroup.add(foot);

      const botCap = makeMesh(`deck_corner_bot_${tag}`, cornerCapGeo, matBrass);
      botCap.position.set(sx * (L.boxW * 0.5 - 0.004 * S), L.footH + 0.022 * S, sz * (L.boxD * 0.5 - 0.004 * S));
      animGroup.add(botCap);

      const topCap = makeMesh(`deck_corner_top_${tag}`, cornerCapGeo, matBrass);
      topCap.position.set(sx * (L.boxW * 0.5 - 0.006 * S), L.lidHingeY - 0.022 * S, sz * (L.boxD * 0.5 - 0.006 * S));
      animGroup.add(topCap);

      const rivet = makeMesh(`deck_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.boxW * 0.5 - 0.016 * S), L.lidHingeY - 0.022 * S, sz * (L.boxD * 0.5 + 0.011 * S));
      animGroup.add(rivet);
    }

    const sideGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.034 * S, 0.11 * S, 0.004 * S, 1, 2.6));
    const sideGrip = makeMesh(`deck_side_grip_${sx > 0 ? 'l' : 'r'}`, sideGripGeo, matBrass);
    sideGrip.position.set(sx * (L.boxW * 0.5 + 0.004 * S), L.footH + L.boxH * 0.54, 0);
    animGroup.add(sideGrip);
    sideGripGeo.dispose();
  }
  footGeo.dispose(); cornerCapGeo.dispose(); rivetGeo.dispose();

  // Front decorative brass lock escutcheon + glowing gem affordance
  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.038 * S, 0.032 * S], [0.038 * S, 0.032 * S], [0.030 * S, -0.034 * S], [0, -0.052 * S], [-0.030 * S, -0.034 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('deck_clasp_plate', claspPlateGeo, matBrass));
  claspPlate.position.set(0, L.lidHingeY - 0.030 * S, L.boxD * 0.5 + 0.006 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const claspGem = markNamedPart(makeMesh('deck_clasp_gem', claspGemGeo, matGem, false));
  claspGem.position.set(0, L.lidHingeY - 0.028 * S, L.boxD * 0.5 + 0.018 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  // Back_34 craftsmanship: twin brass barrel hinges + base leaf plates
  const hingeBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.026 * S], [L.rHinge, -0.026 * S], [L.rHinge, 0.026 * S], [0, 0.026 * S]
  ], 10));
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const barrel = makeMesh(`deck_hinge_barrel_${tag}`, hingeBarrelGeo, matBrass);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(sx * L.boxW * 0.28, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(barrel);

    const leaf = makeMesh(`deck_hinge_leaf_base_${tag}`, hingeLeafGeo, matBrass);
    leaf.position.set(sx * L.boxW * 0.28, L.lidHingeY - 0.022 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(leaf);
  }
  hingeBarrelGeo.dispose(); hingeLeafGeo.dispose();

  // Interior contents: card deck, hero card decal, divider tab & side dice/token bay
  if (hasCardDeck) {
    const cardW = 0.188 * S;
    const cardD = 0.196 * S;
    const stackH = L.boxH * 0.56;
    const lowerH = stackH * 0.52;
    const upperH = stackH * 0.44;
    const deckBaseY = L.cavityFloorY + 0.008 * S;

    const stackLowerGeo = makeRoundedBox(cardW, lowerH, cardD, 0.004 * S, 1, 2.4);
    const stackLower = markNamedPart(makeMesh('deck_card_stack_lower', stackLowerGeo, matCardStock));
    stackLower.position.set(L.mainBayCenterX, deckBaseY + lowerH * 0.5, 0.004 * S);
    stackLower.rotation.y = (rand() - 0.5) * 0.035;
    animGroup.add(stackLower);
    stackLowerGeo.dispose();

    const stackUpperGeo = makeRoundedBox(cardW - 0.003 * S, upperH, cardD - 0.003 * S, 0.004 * S, 1, 2.4);
    const stackUpper = markNamedPart(makeMesh('deck_card_stack_upper', stackUpperGeo, matCardStock));
    stackUpper.position.set(L.mainBayCenterX + 0.002 * S, deckBaseY + lowerH + upperH * 0.5, 0.002 * S);
    stackUpper.rotation.y = (rand() - 0.5) * 0.05;
    animGroup.add(stackUpper);
    stackUpperGeo.dispose();

    const heroCardThick = 0.006 * S;
    const heroCardGeo = makeRoundedBox(cardW - 0.004 * S, heroCardThick, cardD - 0.004 * S, 0.002 * S, 1, 2.2);
    const heroCard = markNamedPart(makeMesh('deck_hero_card', heroCardGeo, matSleeve));
    heroCard.position.set(L.mainBayCenterX - 0.002 * S, deckBaseY + lowerH + upperH + heroCardThick * 0.5, 0.006 * S);
    heroCard.rotation.y = 0.04;
    animGroup.add(heroCard);
    heroCardGeo.dispose();

    const matHeroCardDecal = makeCanvasDecal('mat_hero_card_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E2A44';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.strokeStyle = '#F5EEDB';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(26, 26, w - 52, h - 52);
      ctx2d.fillStyle = '#E6B84C';
      ctx2d.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        const r = i % 2 === 0 ? 54 : 22;
        const px = w * 0.5 + Math.cos(a) * r;
        const py = h * 0.44 + Math.sin(a) * r;
        if (i === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#F5EEDB';
      ctx2d.font = 'bold 26px serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('ARCANA', w * 0.5, h * 0.80, w - 68);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('deck_hero_card_art', heroCard, matHeroCardDecal, [cardW * 0.88, cardD * 0.88], {
      face: '+y',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    // Raised card divider tab tucked behind the stack (fits inside hollow lid when closed)
    const tabH = L.boxH * 0.78 + L.lidH * 0.22;
    const tabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-cardW * 0.48, 0], [cardW * 0.48, 0], [cardW * 0.48, tabH * 0.86], [cardW * 0.16, tabH * 0.86], [cardW * 0.10, tabH], [-cardW * 0.24, tabH], [-cardW * 0.30, tabH * 0.86], [-cardW * 0.48, tabH * 0.86]],
      0.006 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const tabMesh = markNamedPart(makeMesh('deck_divider_tab', tabGeo, matBrass));
    tabMesh.position.set(L.mainBayCenterX, deckBaseY, -cardD * 0.5 - 0.010 * S);
    animGroup.add(tabMesh);
    tabGeo.dispose();

    // Side bay: faceted D20 die, chunky D6 die, and stacked brass counter tokens (non-overlapping)
    const d20Geo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rD20, 0)));
    const d20 = markNamedPart(makeMesh('deck_d20_die', d20Geo, matDieA));
    d20.position.set(L.sideBayCenterX, deckBaseY + L.rD20 * 0.88, 0.056 * S);
    d20.rotation.set(0.32, 0.55, 0.18);
    animGroup.add(d20);
    d20Geo.dispose();

    const d6Size = 0.036 * S;
    const d6Geo = bakeConvexEdgeHighlight(makeRoundedBox(d6Size, d6Size, d6Size, 0.006 * S, 2, 2.5));
    const d6 = markNamedPart(makeMesh('deck_d6_die', d6Geo, matDieB));
    d6.position.set(L.sideBayCenterX, deckBaseY + d6Size * 0.5, -0.004 * S);
    d6.rotation.y = 0.38;
    animGroup.add(d6);
    d6Geo.dispose();

    const coinH = 0.008 * S;
    const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rCoin, 0], [L.rCoin, coinH], [0, coinH]
    ], 14));
    for (let ci = 0; ci < 3; ci++) {
      const coin = makeMesh(`deck_counter_coin_${ci + 1}`, coinGeo, matBrass);
      coin.position.set(
        L.sideBayCenterX + (ci - 1) * 0.0025 * S,
        deckBaseY + ci * coinH,
        -0.068 * S + (ci % 2 === 0 ? 0.002 : -0.002) * S
      );
      animGroup.add(coin);
    }
    coinGeo.dispose();
  }

  // Zeroed hinged lid pivot + preview open offset
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  // Hollow downward-opening lid shell so tall cards/tabs never clip a solid lid bottom
  const lidGeo = makeRecessedPanel(L.boxW + 0.008 * S, L.lidH, L.boxD + 0.008 * S, L.wallThick * 0.92, L.lidH * 0.58, 0.011 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('deck_box_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Inner lid velvet cushion pad
  const lidVelvetGeo = makeRoundedBox(L.innerW - 0.010 * S, 0.007 * S, L.innerD - 0.010 * S, 0.002 * S, 1, 2.2);
  const lidVelvet = makeMesh('deck_lid_velvet', lidVelvetGeo, matVelvet);
  lidVelvet.position.set(0, L.lidH * 0.58 - 0.003 * S, L.boxD * 0.5);
  lidOffset.add(lidVelvet);
  lidVelvetGeo.dispose();

  // Top_down detail: stepped dark-wood crown panel + inlaid crest decal + 4 brass lid corners
  const crownW = L.boxW - 0.056 * S;
  const crownD = L.boxD - 0.056 * S;
  const crownH = 0.014 * S;
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(crownW, crownH, crownD, 0.005 * S, 2, 2.5));
  const crownMesh = markNamedPart(makeMesh('deck_lid_crown', crownGeo, matWoodDark));
  crownMesh.position.set(0, L.lidH + crownH * 0.5 - 0.002 * S, L.boxD * 0.5);
  lidOffset.add(crownMesh);
  crownGeo.dispose();

  const matLidEmblem = makeCanvasDecal('mat_lid_emblem_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.24);
    ctx2d.lineTo(w * 0.62, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.76);
    ctx2d.lineTo(w * 0.38, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 22px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DECK VAULT', w * 0.5, h * 0.87, w - 72);
  }, { width: 256, height: 192, roughness: 0.30, metalness: 0.32 });
  mountSurfaceDecal('deck_lid_emblem', crownMesh, matLidEmblem, [crownW * 0.88, crownD * 0.84], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.024 * S, 0.030 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lCap = makeMesh(`deck_lid_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCornerGeo, matBrass);
      lCap.position.set(sx * (L.boxW * 0.5 - 0.002 * S), L.lidH - 0.010 * S, L.boxD * 0.5 + sz * (L.boxD * 0.5 - 0.002 * S));
      lidOffset.add(lCap);
    }
  }
  lidCornerGeo.dispose();

  // Rear upper hinge leaves on lid (pairs cleanly with base barrel hinges)
  const lidLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.026 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const uLeaf = makeMesh(`deck_hinge_leaf_lid_${sx > 0 ? 'l' : 'r'}`, lidLeafGeo, matBrass);
    uLeaf.position.set(sx * L.boxW * 0.28, 0.016 * S, -0.006 * S);
    lidOffset.add(uLeaf);
  }
  lidLeafGeo.dispose();

  // Front brass lid hasp tongue
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('deck_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, 0.004 * S, L.boxD + 0.014 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Standard sockets & analytical collider
  addSocket('pickup_center', animGroup, [0, L.footH + L.boxH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('interior_socket', animGroup, [L.mainBayCenterX, L.cavityFloorY + L.boxH * 0.42, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + crownH, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_deck_box_body',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}