// Asset: wooden_card_deck_box | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (tray_kit_boardgame) | Rig: handheld_showcase + articulated lid_pivot
// Proportions: stylized tabletop deck box with hollow cavity, velvet lining, cards, dice & brass hardware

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
  affordances: ['collectible_pickup', 'openable_container', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['boardgame', 'card_game', 'deck_box', 'wood', 'tabletop', 'collectible', 'tray', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab anchor for picking up or carrying the wooden card deck box',
    interior_socket: 'Inside velvet-lined cavity for custom card stacks, dice, or tabletop tokens',
    top_stack: 'Top center of the hinged lid for stacking dice cups, counters, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'cherry_rosewood', 'ebony_arcane']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.36,
      max: 0.52,
      step: 0.02
    },
    hasDividerAndDice: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.38,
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
      label: 'Walnut & Brass Deck Box',
      values: { colorway: 'walnut_brass', accentColor: '', boxWidth: 0.42, hasDividerAndDice: true, openAmount: 0.38, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Rosewood Case',
      values: { colorway: 'cherry_rosewood', accentColor: '', boxWidth: 0.36, hasDividerAndDice: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Tournament Chest',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', boxWidth: 0.52, hasDividerAndDice: true, openAmount: 0.72, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Ebony Vault',
      values: { colorway: 'ebony_arcane', accentColor: '#00E5FF', boxWidth: 0.46, hasDividerAndDice: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Single-Deck Box',
      values: { colorway: 'cherry_rosewood', accentColor: '#FF3B6B', boxWidth: 0.48, hasDividerAndDice: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'polyhedral_dice_set',
    'velvet_dice_rolling_tray',
    'wooden_card_display_stand',
    'brass_token_counter_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'cherry_rosewood', 'ebony_arcane'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.36, 0.52, 0.42);
  const hasDividerAndDice = options.hasDividerAndDice !== undefined ? Boolean(options.hasDividerAndDice) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.38);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasDividerAndDice, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: colorway === 'ebony_arcane' ? 'epic' : 'rare'
  });

  const PALETTES = {
    walnut_brass: {
      wood: '#8C5A34',
      woodTrim: '#5C381E',
      velvet: '#8F2434',
      brass: '#D4A24C',
      card: '#F6EEDB',
      cardBack: '#274C77',
      gem: '#FF9E2C'
    },
    cherry_rosewood: {
      wood: '#7A3B2E',
      woodTrim: '#4E221A',
      velvet: '#1F5E4B',
      brass: '#E2B45A',
      card: '#FFF6E5',
      cardBack: '#6E2B42',
      gem: '#FF3B6B'
    },
    ebony_arcane: {
      wood: '#3E3A42',
      woodTrim: '#26232B',
      velvet: '#32295E',
      brass: '#B8C4D0',
      card: '#EDE9F5',
      cardBack: '#1B3A5C',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const baseH = 0.22 * S;
  const boxD = 0.30 * S;
  const footH = 0.018 * S;
  const wallT = 0.026 * S;
  const cavityDepth = baseH * 0.78;
  const cavityFloorY = footH + baseH - cavityDepth;
  const innerW = boxW - wallT * 2;
  const innerD = boxD - wallT * 2;
  const lidH = 0.068 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -boxD * 0.5;
  const dividerX = innerW * 0.14;
  const rRivet = 0.0062 * S;
  const rHinge = 0.011 * S;
  const rDice = 0.024 * S;

  const L = strictLayout({
    S, boxW, baseH, boxD, footH, wallT, cavityDepth, cavityFloorY,
    innerW, innerD, lidH, lidHingeY, lidHingeZ, dividerX,
    rRivet, rHinge, rDice
  });

  const matWood = makeMat('mat_deckbox_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.70,
    metalness: 0.02,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodTrim = makeMat('mat_deckbox_wood_trim', 'secondary_trim', {
    color: pal.woodTrim,
    roughness: 0.64,
    metalness: 0.03,
    microKind: 'wood'
  });
  const matVelvet = makeMat('mat_deckbox_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_deckbox_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCard = makeMat('mat_deckbox_cardstock', 'primary_surface', {
    color: pal.card,
    roughness: 0.46,
    metalness: 0.02
  });
  const matCardBack = makeMat('mat_deckbox_cardback', 'secondary_trim', {
    color: pal.cardBack,
    roughness: 0.36,
    metalness: 0.08
  });
  const matGem = makeMat('mat_deckbox_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_deckbox_wood) matByName.mat_deckbox_wood.color.set(p.wood);
    if (matByName.mat_deckbox_wood_trim) matByName.mat_deckbox_wood_trim.color.set(p.woodTrim);
    if (matByName.mat_deckbox_velvet) matByName.mat_deckbox_velvet.color.set(p.velvet);
    if (matByName.mat_deckbox_brass) matByName.mat_deckbox_brass.color.set(p.brass);
    if (matByName.mat_deckbox_cardstock) matByName.mat_deckbox_cardstock.color.set(p.card);
    if (matByName.mat_deckbox_cardback) matByName.mat_deckbox_cardback.color.set(p.cardBack);
    if (matByName.mat_deckbox_gem) {
      matByName.mat_deckbox_gem.color.set(gHex);
      setDayEmissive(matByName.mat_deckbox_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_deckbox_gem, gHex, 1.40);
    }
  });

  // Primary hollow wooden box base
  const baseGeo = makeRecessedPanel(L.boxW, L.baseH, L.boxD, L.wallT, L.cavityDepth, 0.010 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('deckbox_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Stepped base plinth
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.016 * S, 0.022 * S, L.boxD + 0.016 * S, 0.006 * S, 2, 2.4));
  const plinthMesh = markNamedPart(makeMesh('deckbox_plinth', plinthGeo, matWoodTrim));
  plinthMesh.position.set(0, L.footH + 0.011 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Velvet interior floor pad
  const velvetFloorGeo = makeRoundedBox(L.innerW - 0.006 * S, 0.010 * S, L.innerD - 0.006 * S, 0.003 * S, 1, 2.3);
  const velvetFloor = markNamedPart(makeMesh('deckbox_velvet_liner', velvetFloorGeo, matVelvet));
  velvetFloor.position.set(0, L.cavityFloorY + 0.005 * S, 0);
  animGroup.add(velvetFloor);
  velvetFloorGeo.dispose();

  // Corner feet, brass corner guards, rivets & side pulls
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH + 0.006 * S, 0.056 * S, 0.007 * S, 2, 2.5));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.baseH - 0.014 * S, 0.032 * S, 0.006 * S, 2, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const sidePullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, 0.076 * S, 0.004 * S, 1, 2.5));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`deckbox_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.boxW * 0.5 - 0.024 * S), (L.footH + 0.006 * S) * 0.5, sz * (L.boxD * 0.5 - 0.024 * S));
      animGroup.add(foot);

      const corner = makeMesh(`deckbox_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.boxW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.5 + 0.004 * S, sz * (L.boxD * 0.5 - 0.008 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`deckbox_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.boxW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.78, sz * (L.boxD * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }

    const sidePull = makeMesh(`deckbox_side_pull_${sx > 0 ? 'l' : 'r'}`, sidePullGeo, matBrass);
    sidePull.position.set(sx * (L.boxW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(sidePull);
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();
  sidePullGeo.dispose();

  // Front brass escutcheon clasp & glowing centerpiece gem
  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.026 * S], [0.036 * S, 0.026 * S], [0.028 * S, -0.028 * S], [0, -0.044 * S], [-0.028 * S, -0.028 * S]],
    0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }
  ));
  const claspPlate = markNamedPart(makeMesh('deckbox_clasp_plate', claspPlateGeo, matBrass));
  claspPlate.position.set(0, L.lidHingeY - 0.028 * S, L.boxD * 0.5 + 0.005 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const claspGem = markNamedPart(makeMesh('deckbox_clasp_gem', claspGemGeo, matGem, false));
  claspGem.position.set(0, L.lidHingeY - 0.028 * S, L.boxD * 0.5 + 0.015 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  // Front inlaid nameplate decal
  const matFrontNameplate = makeCanvasDecal('mat_deckbox_front_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#332012';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6EEDB';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MASTER DECK', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 80, roughness: 0.34, metalness: 0.24 });
  mountSurfaceDecal('deckbox_front_nameplate', baseMesh, matFrontNameplate, [0.16 * S, 0.048 * S], {
    face: '+z',
    offsetUV: [0, -L.baseH * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back 3/4 twin brass barrel hinges + lower leaves
  const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.056 * S, 8);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.036 * S, 0.008 * S, 0.002 * S, 1, 2.5));
  for (const [hIdx, hx] of [[1, -L.boxW * 0.28], [2, L.boxW * 0.28]]) {
    const barrel = makeMesh(`deckbox_hinge_barrel_${hIdx}`, hingeBarrelGeo, matBrass);
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(barrel);

    const lowerLeaf = makeMesh(`deckbox_hinge_lower_${hIdx}`, hingeLeafGeo, matBrass);
    lowerLeaf.position.set(hx, L.lidHingeY - 0.022 * S, L.lidHingeZ - 0.005 * S);
    animGroup.add(lowerLeaf);
  }
  hingeBarrelGeo.dispose();

  // Illustrated hero card top decal
  const matHeroCardDecal = makeCanvasDecal('mat_deckbox_hero_card', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2D4A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#F6EEDB';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.68, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.78);
    ctx2d.lineTo(w * 0.32, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCANA', w * 0.5, h * 0.86, w - 64);
  }, { width: 256, height: 320, roughness: 0.30, metalness: 0.16 });

  const floorTopY = L.cavityFloorY + 0.010 * S;

  if (hasDividerAndDice) {
    // Interior wooden divider
    const divGeo = makeRoundedBox(0.014 * S, L.cavityDepth * 0.86, L.innerD - 0.008 * S, 0.003 * S, 1, 2.4);
    const divider = markNamedPart(makeMesh('deckbox_divider', divGeo, matWoodTrim));
    divider.position.set(L.dividerX, floorTopY + L.cavityDepth * 0.43, 0);
    animGroup.add(divider);
    divGeo.dispose();

    // Left bay card deck stack (strictly inside left compartment)
    const leftMinX = -L.innerW * 0.5 + 0.010 * S;
    const leftMaxX = L.dividerX - 0.014 * S;
    const deckW = Math.max(0.11 * S, (leftMaxX - leftMinX) * 0.90);
    const deckD = L.innerD * 0.84;
    const deckCX = (leftMinX + leftMaxX) * 0.5;
    const stackH1 = L.cavityDepth * 0.40;
    const stackH2 = L.cavityDepth * 0.34;

    const stack1Geo = makeRoundedBox(deckW, stackH1, deckD, 0.004 * S, 1, 2.4);
    const stack1 = markNamedPart(makeMesh('card_deck_lower', stack1Geo, matCard));
    stack1.position.set(deckCX, floorTopY + stackH1 * 0.5, 0);
    stack1.rotation.y = (rand() - 0.5) * 0.04;
    animGroup.add(stack1);
    stack1Geo.dispose();

    const stack2Geo = makeRoundedBox(deckW * 0.99, stackH2, deckD * 0.99, 0.004 * S, 1, 2.4);
    const stack2 = makeMesh('card_deck_upper', stack2Geo, matCard);
    stack2.position.set(deckCX + 0.002 * S, floorTopY + stackH1 + stackH2 * 0.5, -0.002 * S);
    stack2.rotation.y = (rand() - 0.5) * 0.05;
    animGroup.add(stack2);
    stack2Geo.dispose();

    const topCardH = 0.008 * S;
    const topCardGeo = makeRoundedBox(deckW * 0.98, topCardH, deckD * 0.98, 0.002 * S, 1, 2.4);
    const topCard = markNamedPart(makeMesh('card_hero_top', topCardGeo, matCardBack));
    topCard.position.set(deckCX, floorTopY + stackH1 + stackH2 + topCardH * 0.5, 0);
    topCard.rotation.y = 0.03;
    animGroup.add(topCard);
    topCardGeo.dispose();

    mountSurfaceDecal('card_hero_artwork', topCard, matHeroCardDecal, [deckW * 0.88, deckD * 0.88], {
      face: '+y',
      surfaceOffset: 0.0025 * S,
      parent: topCard
    });

    // Velvet ribbon lift tab tucked beside the deck
    const ribbonGeo = makeRoundedBox(0.022 * S, 0.005 * S, 0.036 * S, 0.0015 * S, 1, 2.2);
    const ribbon = makeMesh('deck_pull_ribbon', ribbonGeo, matBrass);
    ribbon.position.set(deckCX, floorTopY + stackH1 + stackH2 + topCardH + 0.002 * S, deckD * 0.42);
    animGroup.add(ribbon);
    ribbonGeo.dispose();

    // Right bay polyhedral dice (spaced by sum-of-radii strictly inside right bay)
    const rightMinX = L.dividerX + 0.014 * S;
    const rightMaxX = L.innerW * 0.5 - 0.010 * S;
    const rightCX = (rightMinX + rightMaxX) * 0.5;

    const d20Geo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rDice, 0)));
    const d20Mesh = markNamedPart(makeMesh('dice_d20_arcane', d20Geo, matGem, false));
    d20Mesh.position.set(rightCX, floorTopY + L.rDice * 0.92, -0.048 * S);
    d20Mesh.rotation.set(0.35, 0.62, 0.18);
    animGroup.add(d20Mesh);
    d20Geo.dispose();

    const d6Size = L.rDice * 1.65;
    const d6Geo = bakeConvexEdgeHighlight(makeRoundedBox(d6Size, d6Size, d6Size, 0.005 * S, 2, 2.3));
    const d6Mesh = markNamedPart(makeMesh('dice_d6_brass', d6Geo, matBrass));
    d6Mesh.position.set(rightCX, floorTopY + d6Size * 0.5, 0.044 * S);
    d6Mesh.rotation.y = 0.28;
    animGroup.add(d6Mesh);
    d6Geo.dispose();
  } else {
    // Single wide tournament card stack
    const wideW = L.innerW * 0.84;
    const wideD = L.innerD * 0.82;
    const stackH1 = L.cavityDepth * 0.42;
    const stackH2 = L.cavityDepth * 0.34;

    const stack1Geo = makeRoundedBox(wideW, stackH1, wideD, 0.004 * S, 1, 2.4);
    const stack1 = markNamedPart(makeMesh('card_deck_wide_lower', stack1Geo, matCard));
    stack1.position.set(0, floorTopY + stackH1 * 0.5, 0);
    animGroup.add(stack1);
    stack1Geo.dispose();

    const stack2Geo = makeRoundedBox(wideW * 0.99, stackH2, wideD * 0.99, 0.004 * S, 1, 2.4);
    const stack2 = makeMesh('card_deck_wide_upper', stack2Geo, matCard);
    stack2.position.set(0, floorTopY + stackH1 + stackH2 * 0.5, 0);
    stack2.rotation.y = -0.02;
    animGroup.add(stack2);
    stack2Geo.dispose();

    const topCardH = 0.008 * S;
    const topCardGeo = makeRoundedBox(wideW * 0.98, topCardH, wideD * 0.98, 0.002 * S, 1, 2.4);
    const topCard = markNamedPart(makeMesh('card_hero_wide', topCardGeo, matCardBack));
    topCard.position.set(0, floorTopY + stackH1 + stackH2 + topCardH * 0.5, 0);
    animGroup.add(topCard);
    topCardGeo.dispose();

    mountSurfaceDecal('card_hero_wide_art', topCard, matHeroCardDecal, [wideW * 0.72, wideD * 0.84], {
      face: '+y',
      surfaceOffset: 0.0025 * S,
      parent: topCard
    });

    const strapGeo = makeRoundedBox(0.032 * S, 0.006 * S, wideD + 0.012 * S, 0.002 * S, 1, 2.4);
    const strap = makeMesh('deck_retainer_strap', strapGeo, matBrass);
    strap.position.set(0, floorTopY + stackH1 + stackH2 + topCardH + 0.003 * S, 0);
    animGroup.add(strap);
    strapGeo.dispose();
  }

  // Articulated hinged lid (Zeroed Rest Pose: openAmount sunk into lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  // Hollow downward-opening lid shell so tall decks never clip lid underside
  const lidGeo = makeRecessedPanel(L.boxW + 0.008 * S, L.lidH, L.boxD + 0.008 * S, L.wallT * 0.88, L.lidH * 0.56, 0.010 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('deckbox_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top-down beveled crown inlay panel
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - 0.056 * S, 0.012 * S, L.boxD - 0.056 * S, 0.004 * S, 2, 2.4));
  const crownMesh = markNamedPart(makeMesh('deckbox_lid_crown', crownGeo, matWoodTrim));
  crownMesh.position.set(0, L.lidH + 0.005 * S, L.boxD * 0.5);
  lidOffset.add(crownMesh);
  crownGeo.dispose();

  // Top lid ornate gilded emblem decal
  const matLidEmblem = makeCanvasDecal('mat_deckbox_lid_emblem', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, 38, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#3A2312';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.25);
    ctx2d.lineTo(w * 0.56, h * 0.44);
    ctx2d.lineTo(w * 0.5, h * 0.63);
    ctx2d.lineTo(w * 0.44, h * 0.44);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F6EEDB';
    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCANA DECK', w * 0.5, h * 0.78, w - 90);
  }, { width: 512, height: 256, roughness: 0.30, metalness: 0.30 });
  mountSurfaceDecal('deckbox_lid_emblem', crownMesh, matLidEmblem, [(L.boxW - 0.072 * S) * 0.92, (L.boxD - 0.072 * S) * 0.90], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // Lid brass corner caps & twin decorative straps
  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.lidH + 0.008 * S, 0.036 * S, 0.006 * S, 1, 2.6));
  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.lidH + 0.012 * S, L.boxD + 0.016 * S, 0.004 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`deckbox_lid_strap_${sx > 0 ? 'l' : 'r'}`, lidStrapGeo, matBrass);
    strap.position.set(sx * (L.boxW * 0.32), L.lidH * 0.5 + 0.002 * S, L.boxD * 0.5);
    lidOffset.add(strap);

    for (const sz of [0, 1]) {
      const cap = makeMesh(`deckbox_lid_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCornerGeo, matBrass);
      cap.position.set(sx * (L.boxW * 0.5 - 0.008 * S), L.lidH * 0.5, sz * L.boxD + (sz > 0 ? -0.008 * S : 0.008 * S));
      lidOffset.add(cap);
    }
  }
  lidCornerGeo.dispose();
  lidStrapGeo.dispose();

  // Rear upper hinge leaves pivoting with lid
  for (const [hIdx, hx] of [[1, -L.boxW * 0.28], [2, L.boxW * 0.28]]) {
    const upperLeaf = makeMesh(`deckbox_hinge_upper_${hIdx}`, hingeLeafGeo, matBrass);
    upperLeaf.position.set(hx, 0.022 * S, -0.005 * S);
    lidOffset.add(upperLeaf);
  }
  hingeLeafGeo.dispose();

  // Front lid latch hasp
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const hasp = markNamedPart(makeMesh('deckbox_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, 0.004 * S, L.boxD + 0.008 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Standard sockets & analytical collider
  addSocket('pickup_center', animGroup, [0, L.footH + L.baseH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.012 * S, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_deckbox_main',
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