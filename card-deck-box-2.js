// Asset: card_deck_box | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Tabletop TCG leatherette card deck box with hinged magnetic flip-top lid, velvet cavity, and sleeved card deck.
// Archetype: loot_pickup (tray_kit_boardgame) | Rig: handheld_showcase + articulated lid_pivot

export const meta = {
  id: 'card_deck_box',
  name: 'Card Deck Box',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'openable_container', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['boardgame', 'card', 'deck', 'box', 'tabletop', 'tcg', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup grab center for tabletop or inventory collection',
    interior_socket: 'Inside velvet deck cavity for cards, tokens, or dice pickups',
    top_stack: 'Top center of the flip-top lid for stacking dice or counters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_leather',
      options: ['royal_leather', 'arcane_obsidian', 'gilded_tournament']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckCapacity: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.1
    },
    hasCardStackAndDiceTray: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Leather Deck Box',
      values: { colorway: 'royal_leather', accentColor: '', deckCapacity: 1.0, hasCardStackAndDiceTray: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Travel Case',
      values: { colorway: 'arcane_obsidian', accentColor: '', deckCapacity: 0.75, hasCardStackAndDiceTray: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Commander Vault',
      values: { colorway: 'gilded_tournament', accentColor: '', deckCapacity: 1.35, hasCardStackAndDiceTray: true, openAmount: 0.75, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Arcane Foil Night Box',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', deckCapacity: 1.05, hasCardStackAndDiceTray: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Tournament Box',
      values: { colorway: 'gilded_tournament', accentColor: '#FF3B6B', deckCapacity: 1.20, hasCardStackAndDiceTray: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'polyhedral_dice_set',
    'tabletop_playmat_roll',
    'wooden_card_holder_rack',
    'acrylic_token_counter_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_leather', 'arcane_obsidian', 'gilded_tournament'], 'royal_leather');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckCapacity = clamp(options.deckCapacity, 0.75, 1.35, 1.0);
  const hasCardStackAndDiceTray = options.hasCardStackAndDiceTray !== undefined ? Boolean(options.hasCardStackAndDiceTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckCapacity, hasCardStackAndDiceTray, openAmount, nightMode, scale: S
  });

  const rarityMap = { royal_leather: 'rare', arcane_obsidian: 'epic', gilded_tournament: 'legendary' };
  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: rarityMap[colorway] || 'rare'
  });

  const PALETTES = {
    royal_leather:     { leather: '#6E3B2B', trim: '#47251A', velvet: '#8C2334', brass: '#D4A24C', darkMetal: '#3A414A', sleeve: '#2F6FD6', divider: '#C93B4B', gem: '#FF9E2C' },
    arcane_obsidian:   { leather: '#2B303C', trim: '#1C2028', velvet: '#4A2B6E', brass: '#B8C4D0', darkMetal: '#262B34', sleeve: '#3B2F6E', divider: '#00B8D4', gem: '#00E5FF' },
    gilded_tournament: { leather: '#1F4B3E', trim: '#133027', velvet: '#7A1F2B', brass: '#E6B84C', darkMetal: '#343A42', sleeve: '#C93B4B', divider: '#E6B84C', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_leather;
  const gemHex = resolveHex(accentColor, pal.gem);

  const boxW = 0.27 * S;
  const boxH = 0.30 * S;
  const boxD = 0.22 * deckCapacity * S;
  const footH = 0.016 * S;
  const wallT = 0.022 * S;
  const recessD = boxH * 0.84;
  const yFloor = footH + (boxH - recessD);
  const velvetH = 0.008 * S;
  const yVelvetTop = yFloor + velvetH;
  const innerW = boxW - wallT * 2 - 0.010 * S;
  const innerD = boxD - wallT * 2 - 0.010 * S;
  const lidW = boxW + 0.006 * S;
  const lidH = 0.095 * S;
  const lidD = boxD + 0.006 * S;
  const lidWallT = 0.020 * S;
  const lidHingeY = footH + boxH;
  const lidHingeZ = -boxD * 0.5;
  const rRivet = 0.0065 * S;
  const rHinge = 0.010 * S;
  const rMagnet = 0.011 * S;
  const cardW = innerW - 0.012 * S;
  const cardH = 0.275 * S;
  const cardStackD = innerD * 0.64;
  const frontSlotD = innerD * 0.24;
  const rDie = Math.min(0.016 * S, frontSlotD * 0.36);

  const L = strictLayout({
    S, boxW, boxH, boxD, footH, wallT, recessD, yFloor, velvetH, yVelvetTop,
    innerW, innerD, lidW, lidH, lidD, lidWallT, lidHingeY, lidHingeZ,
    rRivet, rHinge, rMagnet, cardW, cardH, cardStackD, frontSlotD, rDie,
    hasCardStackAndDiceTray
  });

  const matLeather = makeMat('mat_deck_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_deck_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.60, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matVelvet = makeMat('mat_deck_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_deck_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_deck_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matSleeve = makeMat('mat_card_sleeve', 'primary_surface', {
    color: pal.sleeve, roughness: 0.30, metalness: 0.06
  });
  const matPaper = makeMat('mat_card_paper', 'wood_natural', {
    color: '#F6EEDF', roughness: 0.80, metalness: 0.0
  });
  const matDivider = makeMat('mat_card_divider', 'cloth_accent', {
    color: pal.divider, roughness: 0.34, metalness: 0.05
  });
  const matGem = makeMat('mat_clasp_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_leather;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_deck_leather) matByName.mat_deck_leather.color.set(p.leather);
    if (matByName.mat_deck_trim) matByName.mat_deck_trim.color.set(p.trim);
    if (matByName.mat_deck_velvet) matByName.mat_deck_velvet.color.set(p.velvet);
    if (matByName.mat_deck_brass) matByName.mat_deck_brass.color.set(p.brass);
    if (matByName.mat_deck_dark_metal) matByName.mat_deck_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_card_sleeve) matByName.mat_card_sleeve.color.set(p.sleeve);
    if (matByName.mat_card_divider) matByName.mat_card_divider.color.set(p.divider);
    if (matByName.mat_clasp_gem) {
      matByName.mat_clasp_gem.color.set(gHex);
      setDayEmissive(matByName.mat_clasp_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_clasp_gem, gHex, 1.35);
    }
  });

  // 1. Hollow Recessed Deck Box Base (+Y cavity)
  const baseGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.recessD, 0.010 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('deck_box_base', baseGeo, matLeather));
  baseMesh.position.set(0, L.footH + L.boxH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Interior Velvet Floor Pad
  const velvetGeo = makeRoundedBox(L.innerW, L.velvetH, L.innerD, 0.003 * S, 1, 2.4);
  const velvetPad = markNamedPart(makeMesh('deck_velvet_liner', velvetGeo, matVelvet));
  velvetPad.position.set(0, L.yFloor + L.velvetH * 0.5, 0);
  animGroup.add(velvetPad);
  velvetGeo.dispose();

  // 2. Corner Feet, Brass Bumpers & 1.5x Chunky Rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.footH + 0.004 * S, 0.044 * S, 0.006 * S, 1, 2.5));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.046 * S, 0.032 * S, 0.006 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`deck_foot_${tag}`, footGeo, matDarkMetal);
      foot.position.set(sx * (L.boxW * 0.5 - 0.034 * S), (L.footH + 0.004 * S) * 0.5, sz * (L.boxD * 0.5 - 0.034 * S));
      animGroup.add(foot);

      const botCorner = makeMesh(`deck_corner_bot_${tag}`, cornerGeo, matBrass);
      botCorner.position.set(sx * (L.boxW * 0.5 - 0.009 * S), L.footH + 0.024 * S, sz * (L.boxD * 0.5 - 0.009 * S));
      animGroup.add(botCorner);

      const rivet = makeMesh(`deck_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.boxW * 0.5 - 0.006 * S), L.footH + 0.028 * S, sz * (L.boxD * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }

    // Side stitched leather ribs
    const sideRibGeo = makeRoundedBox(0.012 * S, L.boxH * 0.72, 0.036 * S, 0.004 * S, 1, 2.4);
    const sideRib = makeMesh(`deck_side_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matTrim);
    sideRib.position.set(sx * (L.boxW * 0.5 + 0.003 * S), L.footH + L.boxH * 0.48, 0);
    animGroup.add(sideRib);
    sideRibGeo.dispose();
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Asymmetric Brass Side Nameplate (+X side)
  const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.056 * S, 0.115 * S, 0.003 * S, 1, 2.5));
  const sidePlate = markNamedPart(makeMesh('deck_side_nameplate', sidePlateGeo, matBrass));
  sidePlate.position.set(L.boxW * 0.5 + 0.008 * S, L.footH + L.boxH * 0.56, 0);
  animGroup.add(sidePlate);
  sidePlateGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_deck_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241B14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DECK I', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('deck_side_label_decal', sidePlate, matLabelDecal, [0.095 * S, 0.040 * S], {
    face: '+x',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // Back Spine Trim & Twin Brass Hinges (-Z back polish)
  const spineGeo = makeRoundedBox(0.058 * S, L.boxH * 0.84, 0.012 * S, 0.004 * S, 1, 2.4);
  const spineMesh = makeMesh('deck_back_spine', spineGeo, matTrim);
  spineMesh.position.set(0, L.footH + L.boxH * 0.48, -L.boxD * 0.5 - 0.003 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const hingeBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S], [L.rHinge, -0.022 * S], [L.rHinge * 1.12, -0.010 * S],
    [L.rHinge * 1.12, 0.010 * S], [L.rHinge, 0.022 * S], [0, 0.022 * S]
  ], 10));
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.028 * S, 0.009 * S, 0.003 * S, 1, 2.6));
  for (const [hi, hx] of [[1, -L.boxW * 0.28], [2, L.boxW * 0.28]]) {
    const barrel = makeMesh(`deck_hinge_barrel_${hi}`, hingeBarrelGeo, matBrass);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(barrel);

    const leaf = makeMesh(`deck_hinge_leaf_${hi}`, hingeLeafGeo, matDarkMetal);
    leaf.position.set(hx, L.lidHingeY - 0.018 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(leaf);
  }
  hingeBarrelGeo.dispose();
  hingeLeafGeo.dispose();

  // 3. Front Magnetic Clasp Escutcheon, Arcane Gem & Front Foil Crest Decal
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.032 * S], [0.042 * S, 0.032 * S], [0.034 * S, -0.028 * S], [0, -0.048 * S], [-0.034 * S, -0.028 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('deck_front_clasp', claspGeo, matBrass));
  claspPlate.position.set(0, L.lidHingeY - 0.042 * S, L.boxD * 0.5 + 0.007 * S);
  animGroup.add(claspPlate);
  claspGeo.dispose();

  const claspGem = markNamedPart(makeMesh('deck_clasp_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0))), matGem, false));
  claspGem.position.set(0, L.lidHingeY - 0.042 * S, L.boxD * 0.5 + 0.019 * S);
  animGroup.add(claspGem);

  const magGeo = new THREE.CylinderGeometry(L.rMagnet, L.rMagnet, 0.006 * S, 8);
  for (const sx of [-1, 1]) {
    const mag = makeMesh(`deck_front_magnet_${sx > 0 ? 'l' : 'r'}`, magGeo, matDarkMetal);
    mag.rotation.x = Math.PI * 0.5;
    mag.position.set(sx * (L.boxW * 0.27), L.lidHingeY - 0.026 * S, L.boxD * 0.5 + 0.003 * S);
    animGroup.add(mag);
  }
  magGeo.dispose();

  const matFrontCrest = makeCanvasDecal('mat_deck_front_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 40);
    ctx2d.lineTo(w * 0.68, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 40);
    ctx2d.lineTo(w * 0.32, h * 0.5);
    ctx2d.closePath();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('deck_front_emblem', baseMesh, matFrontCrest, [0.115 * S, 0.115 * S], {
    face: '+z',
    offsetUV: [0, -0.062 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Optional Interior Sleeved Card Deck Stack, Hero Foil Card, Divider & Counter Dice
  if (L.hasCardStackAndDiceTray) {
    const stackCenterZ = -L.innerD * 0.5 + L.cardStackD * 0.5 + 0.008 * S;
    const stackCoreGeo = makeRoundedBox(L.cardW, L.cardH, L.cardStackD, 0.006 * S, 1, 2.4);
    const stackCore = markNamedPart(makeMesh('deck_card_stack_core', stackCoreGeo, matPaper));
    stackCore.position.set(0, L.yVelvetTop + L.cardH * 0.5, stackCenterZ);
    animGroup.add(stackCore);
    stackCoreGeo.dispose();

    // Sleeved card back frame around stack
    const sleeveWrapGeo = makeRoundedBox(L.cardW + 0.004 * S, L.cardH - 0.006 * S, L.cardStackD * 0.92, 0.005 * S, 1, 2.4);
    const sleeveWrap = makeMesh('deck_card_sleeves', sleeveWrapGeo, matSleeve);
    sleeveWrap.position.set(0, L.yVelvetTop + L.cardH * 0.5, stackCenterZ - 0.002 * S);
    animGroup.add(sleeveWrap);
    sleeveWrapGeo.dispose();

    // 2 subtly fanned top-front cards + 1 Hero Foil Card with Decal
    const singleCardGeo = makeRoundedBox(L.cardW - 0.004 * S, L.cardH, 0.006 * S, 0.003 * S, 1, 2.4);
    const cardMid = makeMesh('deck_fanned_card_1', singleCardGeo, matSleeve);
    cardMid.position.set(-0.004 * S, L.yVelvetTop + L.cardH * 0.5 + 0.004 * S, stackCenterZ + L.cardStackD * 0.5 + 0.004 * S);
    cardMid.rotation.z = 0.028;
    animGroup.add(cardMid);

    const heroCard = markNamedPart(makeMesh('deck_hero_foil_card', singleCardGeo, matSleeve));
    heroCard.position.set(0.004 * S, L.yVelvetTop + L.cardH * 0.5 + 0.008 * S, stackCenterZ + L.cardStackD * 0.5 + 0.012 * S);
    heroCard.rotation.z = -0.022;
    animGroup.add(heroCard);
    singleCardGeo.dispose();

    const matCardArt = makeCanvasDecal('mat_hero_card_art', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1D2536';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#2F6FD6';
      ctx2d.fillRect(28, 56, w - 56, h * 0.44);
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, 56 + h * 0.22, 44, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('ARCANA', w * 0.5, 42, w - 48);
      ctx2d.fillStyle = '#E2C285';
      ctx2d.fillRect(28, h * 0.64, w - 56, h * 0.24);
    }, { width: 256, height: 356, roughness: 0.22, metalness: 0.30 });
    mountSurfaceDecal('deck_hero_card_decal', heroCard, matCardArt, [(L.cardW - 0.012 * S), L.cardH * 0.90], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    // Plastic Index Divider Tab tucked behind stack
    const divPts = [
      [-L.cardW * 0.48, 0], [L.cardW * 0.48, 0], [L.cardW * 0.48, L.cardH * 0.98],
      [L.cardW * 0.14, L.cardH * 0.98], [L.cardW * 0.08, L.cardH + 0.014 * S],
      [-L.cardW * 0.38, L.cardH + 0.014 * S], [-L.cardW * 0.44, L.cardH * 0.98], [-L.cardW * 0.48, L.cardH * 0.98]
    ];
    const divGeo = makeBeveledExtrude(divPts, 0.005 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
    const dividerMesh = markNamedPart(makeMesh('deck_divider_tab', divGeo, matDivider));
    dividerMesh.position.set(0, L.yVelvetTop, stackCenterZ - L.cardStackD * 0.5 - 0.006 * S);
    animGroup.add(dividerMesh);
    divGeo.dispose();

    // Front Velvet Partition + Pair of Faceted Tabletop Counter Dice
    const partZ = L.innerD * 0.5 - L.frontSlotD - 0.006 * S;
    const partGeo = makeRoundedBox(L.innerW - 0.006 * S, L.boxH * 0.42, 0.008 * S, 0.002 * S, 1, 2.4);
    const partMesh = makeMesh('deck_tray_partition', partGeo, matVelvet);
    partMesh.position.set(0, L.yVelvetTop + L.boxH * 0.21, partZ);
    animGroup.add(partMesh);
    partGeo.dispose();

    const d20Geo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rDie, 0)));
    const d20 = markNamedPart(makeMesh('deck_counter_d20', d20Geo, matGem, false));
    d20.position.set(-L.innerW * 0.22, L.yVelvetTop + L.rDie, L.innerD * 0.5 - L.frontSlotD * 0.5);
    d20.rotation.set(0.35, 0.55, 0.20);
    animGroup.add(d20);
    d20Geo.dispose();

    const d6Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.rDie * 1.65, L.rDie * 1.65, L.rDie * 1.65, 0.003 * S, 1, 2.5));
    const d6 = markNamedPart(makeMesh('deck_counter_d6', d6Geo, matBrass));
    d6.position.set(L.innerW * 0.22, L.yVelvetTop + L.rDie * 0.825, L.innerD * 0.5 - L.frontSlotD * 0.5);
    d6.rotation.y = 0.42;
    animGroup.add(d6);
    d6Geo.dispose();
  }

  // 5. Articulated Flip-Top Magnetic Lid (Zeroed lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-120, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.75, 0, 0] });

  // Hollow downward-opening lid shell so protruding cards never clip when closed
  const lidGeo = makeRecessedPanel(L.lidW, L.lidH, L.lidD, L.lidWallT, L.lidH * 0.68, 0.010 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('deck_box_lid', lidGeo, matLeather));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5 - 0.003 * S);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top-down raised leather crown inlay + 4 brass lid corners + ornate crest decal
  const lidCrownGeo = makeRoundedBox(L.lidW - 0.044 * S, 0.012 * S, L.lidD - 0.044 * S, 0.005 * S, 1, 2.4);
  const lidCrown = makeMesh('deck_lid_crown_inlay', lidCrownGeo, matTrim);
  lidCrown.position.set(0, L.lidH + 0.004 * S, L.lidD * 0.5 - 0.003 * S);
  lidOffset.add(lidCrown);
  lidCrownGeo.dispose();

  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.030 * S, 0.030 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lc = makeMesh(`deck_lid_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCornerGeo, matBrass);
      lc.position.set(sx * (L.lidW * 0.5 - 0.008 * S), L.lidH - 0.008 * S, L.lidD * 0.5 - 0.003 * S + sz * (L.lidD * 0.5 - 0.008 * S));
      lidOffset.add(lc);
    }
  }
  lidCornerGeo.dispose();

  const matTopCrest = makeCanvasDecal('mat_deck_top_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    for (let i = 0; i < 4; i++) {
      ctx2d.save();
      ctx2d.translate(w * 0.5, h * 0.5);
      ctx2d.rotate(i * Math.PI * 0.5);
      ctx2d.beginPath();
      ctx2d.moveTo(0, -w * 0.34);
      ctx2d.lineTo(18, -18);
      ctx2d.lineTo(0, 0);
      ctx2d.lineTo(-18, -18);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.restore();
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.38 });
  mountSurfaceDecal('deck_lid_top_emblem', lidCrown, matTopCrest, [Math.min(L.lidW, L.lidD) * 0.54, Math.min(L.lidW, L.lidD) * 0.54], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // Front Magnetic Fold-Over Tongue Flap attached to lid front
  const flapPts = [
    [-0.048 * S, 0.018 * S], [0.048 * S, 0.018 * S], [0.036 * S, -0.040 * S], [0, -0.056 * S], [-0.036 * S, -0.040 * S]
  ];
  const flapGeo = makeBeveledExtrude(flapPts, 0.012 * S, 0.0035 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 });
  const lidFlap = markNamedPart(makeMesh('deck_lid_magnetic_flap', flapGeo, matTrim));
  lidFlap.position.set(0, 0.006 * S, L.lidD + 0.003 * S);
  lidOffset.add(lidFlap);
  flapGeo.dispose();

  const flapStudGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.008 * S, 10));
  const flapStud = makeMesh('deck_lid_flap_stud', flapStudGeo, matBrass);
  flapStud.rotation.x = Math.PI * 0.5;
  flapStud.position.set(0, -0.022 * S, L.lidD + 0.011 * S);
  lidOffset.add(flapStud);
  flapStudGeo.dispose();

  // 6. Sockets & Analytical Physics Collider
  addSocket('pickup_center', animGroup, [0, L.footH + L.boxH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('interior_socket', animGroup, [0, L.yVelvetTop + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.010 * S, L.lidD * 0.5 - 0.003 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_deck_box_main',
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