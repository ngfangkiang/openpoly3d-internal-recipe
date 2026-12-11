// Asset: card_deck_box | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Collectible stylized card deck box with hinged hollow lid, brass clasp, and sleeved deck cavity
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
  sceneTags: ['boardgame', 'card', 'deck', 'box', 'tcg', 'tabletop', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup grip anchor for tabletop handling or inventory collection',
    interior_socket: 'Inside velvet-lined deck cavity for cards, tokens, or miniature dice',
    top_stack: 'Top center of flip-top lid for stacking counters or small tabletop tokens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_dragon',
      options: ['crimson_dragon', 'cobalt_arcane', 'emerald_guild', 'obsidian_foil']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    hasDeckCards: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Dragon Deck Box',
      values: { colorway: 'crimson_dragon', accentColor: '', boxWidth: 0.30, hasDeckCards: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Travel Case',
      values: { colorway: 'cobalt_arcane', accentColor: '', boxWidth: 0.24, hasDeckCards: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Commander Collector Box',
      values: { colorway: 'obsidian_foil', accentColor: '', boxWidth: 0.38, hasDeckCards: true, openAmount: 0.85, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Luminous Arcane Deck Case',
      values: { colorway: 'cobalt_arcane', accentColor: '#00E5FF', boxWidth: 0.32, hasDeckCards: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Guild Case',
      values: { colorway: 'emerald_guild', accentColor: '#FF9E2C', boxWidth: 0.34, hasDeckCards: false, openAmount: 0.40, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'polyhedral_dice_set',
    'wooden_dice_tray',
    'tabletop_card_stand',
    'enamel_mana_token_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_dragon', 'cobalt_arcane', 'emerald_guild', 'obsidian_foil'], 'crimson_dragon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.24, 0.38, 0.30);
  const hasDeckCards = options.hasDeckCards !== undefined ? Boolean(options.hasDeckCards) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasDeckCards, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: colorway === 'obsidian_foil' ? 'legendary' : 'epic'
  });

  const PALETTES = {
    crimson_dragon: { leather: '#9E2B39', velvet: '#4A1822', metal: '#D4A24C', dark: '#363C46', sleeve: '#2B3A67', divider: '#F2B83B', gem: '#FF3B6B' },
    cobalt_arcane:  { leather: '#28529E', velvet: '#1A2D54', metal: '#C2CCD6', dark: '#2E3542', sleeve: '#6B3FA0', divider: '#56CFE1', gem: '#00E5FF' },
    emerald_guild:  { leather: '#2D734C', velvet: '#1A3D2B', metal: '#D9A84E', dark: '#353C38', sleeve: '#8C3B4A', divider: '#E9C46A', gem: '#3FB950' },
    obsidian_foil:  { leather: '#323742', velvet: '#5C1F33', metal: '#E6B84C', dark: '#21252C', sleeve: '#1F6F8B', divider: '#FF9E2C', gem: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_dragon;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxD = 0.22 * S;
  const footH = 0.016 * S;
  const baseH = 0.265 * S;
  const wallT = 0.024 * S;
  const cavityD = baseH * 0.80;
  const cavityFloorY = footH + baseH - cavityD;
  const innerW = boxW - wallT * 2;
  const innerD = boxD - wallT * 2;
  const lidH = 0.092 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -boxD * 0.5;
  const rHinge = 0.012 * S;
  const rRivet = 0.0065 * S;
  const rGem = 0.017 * S;

  const L = strictLayout({
    S, boxW, boxD, footH, baseH, wallT, cavityD, cavityFloorY,
    innerW, innerD, lidH, lidHingeY, lidHingeZ, rHinge, rRivet, rGem
  });

  const matLeather = makeMat('mat_box_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microKind: 'leather', weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_box_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_box_hardware', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_box_dark_trim', 'secondary_trim', {
    color: pal.dark, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.78
  });
  const matCardEdge = makeMat('mat_card_paper', 'wood_natural', {
    color: '#FFF6E5', roughness: 0.76, metalness: 0.0
  });
  const matSleeve = makeMat('mat_card_sleeve', 'secondary_trim', {
    color: pal.sleeve, roughness: 0.30, metalness: 0.14
  });
  const matDivider = makeMat('mat_card_divider', 'cloth_accent', {
    color: pal.divider, roughness: 0.44, metalness: 0.08
  });
  const matGem = makeMat('mat_clasp_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_dragon;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_box_leather) matByName.mat_box_leather.color.set(p.leather);
    if (matByName.mat_box_velvet) matByName.mat_box_velvet.color.set(p.velvet);
    if (matByName.mat_box_hardware) matByName.mat_box_hardware.color.set(p.metal);
    if (matByName.mat_box_dark_trim) matByName.mat_box_dark_trim.color.set(p.dark);
    if (matByName.mat_card_sleeve) matByName.mat_card_sleeve.color.set(p.sleeve);
    if (matByName.mat_card_divider) matByName.mat_card_divider.color.set(p.divider);
    if (matByName.mat_clasp_gem) {
      matByName.mat_clasp_gem.color.set(gHex);
      setDayEmissive(matByName.mat_clasp_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_clasp_gem, gHex, 1.35);
    }
  });

  // Lower recessed cavity shell
  const baseGeo = makeRecessedPanel(L.boxW, L.baseH, L.boxD, L.wallT, L.cavityD, 0.013 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('deckbox_base', baseGeo, matLeather));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Interior velvet cushion floor
  const velvetGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.014 * S, L.innerD - 0.008 * S, 0.004 * S, 1, 2.4);
  const velvetFloor = markNamedPart(makeMesh('deckbox_velvet_floor', velvetGeo, matVelvet));
  velvetFloor.position.set(0, L.cavityFloorY + 0.006 * S, 0);
  animGroup.add(velvetFloor);
  velvetGeo.dispose();

  // Bottom plinth trim & 4 corner feet
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.footH, 0.052 * S, 0.007 * S, 1, 2.6));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.baseH * 0.90, 0.026 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`deckbox_foot_${tag}`, footGeo, matDark);
      foot.position.set(sx * (L.boxW * 0.5 - 0.032 * S), L.footH * 0.5, sz * (L.boxD * 0.5 - 0.032 * S));
      animGroup.add(foot);

      const corner = makeMesh(`deckbox_corner_${tag}`, cornerGeo, matMetal);
      corner.position.set(sx * (L.boxW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.48, sz * (L.boxD * 0.5 - 0.006 * S));
      animGroup.add(corner);

      const rivetTop = makeMesh(`deckbox_rivet_top_${tag}`, rivetGeo, matMetal);
      rivetTop.position.set(sx * (L.boxW * 0.5 - 0.005 * S), L.footH + L.baseH * 0.84, sz * (L.boxD * 0.5 + 0.006 * S));
      animGroup.add(rivetTop);

      const rivetBot = makeMesh(`deckbox_rivet_bot_${tag}`, rivetGeo, matMetal);
      rivetBot.position.set(sx * (L.boxW * 0.5 - 0.005 * S), L.footH + L.baseH * 0.14, sz * (L.boxD * 0.5 + 0.006 * S));
      animGroup.add(rivetBot);
    }

    // Side tactile grip bars
    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.baseH * 0.54, L.boxD * 0.52, 0.005 * S, 1, 2.5));
    const grip = makeMesh(`deckbox_side_grip_${sx > 0 ? 'l' : 'r'}`, gripGeo, matVelvet);
    grip.position.set(sx * (L.boxW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.50, 0);
    animGroup.add(grip);
    gripGeo.dispose();
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Front magnetic shield clasp & glowing rarity gem
  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.036 * S], [0.044 * S, 0.036 * S], [0.036 * S, -0.032 * S], [0, -0.056 * S], [-0.036 * S, -0.032 * S]],
    0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('deckbox_clasp_plate', claspPlateGeo, matMetal));
  claspPlate.position.set(0, L.lidHingeY - 0.034 * S, L.boxD * 0.5 + 0.007 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const claspGem = markNamedPart(makeMesh('deckbox_clasp_gem', claspGemGeo, matGem, false));
  claspGem.position.set(0, L.lidHingeY - 0.032 * S, L.boxD * 0.5 + 0.020 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  // Front lower nameplate decal
  const matFrontBadge = makeCanvasDecal('mat_deckbox_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241C16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('60 CARDS', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 100, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('deckbox_front_badge', baseMesh, matFrontBadge, [L.boxW * 0.46, 0.052 * S], {
    face: '+z',
    offsetUV: [0, -0.068 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Back-3/4 hardware: rear reinforcement plate & twin brass hinge knuckles
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.72, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const rearPlate = makeMesh('deckbox_rear_plate', rearPlateGeo, matMetal);
  rearPlate.position.set(0, L.lidHingeY - 0.026 * S, L.lidHingeZ - 0.005 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const hingeBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.026 * S], [L.rHinge, -0.026 * S], [L.rHinge, 0.026 * S], [0, 0.026 * S]
  ], 12));
  for (const [hTag, hx] of [['l', L.boxW * 0.24], ['r', -L.boxW * 0.24]]) {
    const barrel = makeMesh(`deckbox_hinge_${hTag}`, hingeBarrelGeo, matMetal);
    barrel.rotation.z = Math.PI / 2;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.005 * S);
    animGroup.add(barrel);
  }
  hingeBarrelGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -L.boxW * 0.30], [L.rHinge * 0.55, -L.boxW * 0.30], [L.rHinge * 0.55, L.boxW * 0.30], [0, L.boxW * 0.30]
  ], 10);
  const hingePin = makeMesh('deckbox_hinge_pin', hingePinGeo, matDark);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ - 0.005 * S);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // Interior sleeved card stack + foil hero card + tabbed divider
  if (hasDeckCards) {
    const cardW = L.innerW - 0.024 * S;
    const cardH = L.cavityD + L.lidH * 0.28;
    const stackBotY = L.cavityFloorY + 0.011 * S;
    const blockD = (L.innerD - 0.044 * S) / 3;

    const cardBlockGeo = makeRoundedBox(cardW, cardH, blockD * 0.86, 0.004 * S, 1, 2.5);
    const sleeveBandGeo = makeRoundedBox(cardW + 0.004 * S, cardH * 0.94, blockD * 0.62, 0.004 * S, 1, 2.5);

    for (let i = 0; i < 3; i++) {
      const zOff = (-1 + i) * (blockD + 0.006 * S);
      const xShift = (i === 1 ? 0.003 : -0.002) * S;
      const block = markNamedPart(makeMesh(`deckbox_card_block_${i + 1}`, cardBlockGeo, matCardEdge));
      block.position.set(xShift, stackBotY + cardH * 0.5, zOff);
      animGroup.add(block);

      const sleeve = makeMesh(`deckbox_card_sleeve_${i + 1}`, sleeveBandGeo, matSleeve);
      sleeve.position.set(xShift, stackBotY + cardH * 0.48, zOff);
      animGroup.add(sleeve);
    }
    cardBlockGeo.dispose();
    sleeveBandGeo.dispose();

    // Front hero foil card with procedural card-back crest decal
    const heroCardGeo = makeRoundedBox(cardW * 0.98, cardH + 0.006 * S, 0.008 * S, 0.003 * S, 1, 2.6);
    const heroCard = markNamedPart(makeMesh('deckbox_hero_card', heroCardGeo, matSleeve));
    heroCard.position.set(0, stackBotY + (cardH + 0.006 * S) * 0.5, L.innerD * 0.5 - 0.014 * S);
    animGroup.add(heroCard);
    heroCardGeo.dispose();

    const matCardArt = makeCanvasDecal('mat_card_back_art', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1C2541';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.strokeStyle = '#56CFE1';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(28, 28, w - 56, h - 56);
      ctx2d.fillStyle = '#E6B84C';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.24);
      ctx2d.lineTo(w * 0.72, h * 0.5);
      ctx2d.lineTo(w * 0.5, h * 0.76);
      ctx2d.lineTo(w * 0.28, h * 0.5);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 320, roughness: 0.24, metalness: 0.28 });
    mountSurfaceDecal('deckbox_hero_card_art', heroCard, matCardArt, [cardW * 0.88, cardH * 0.86], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    // Tabbed plastic deck divider rising slightly above cards (clears hollow lid ceiling)
    const divW = cardW * 0.50;
    const divH = cardH + 0.016 * S;
    const dividerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-divW, 0], [divW, 0], [divW, cardH - 0.004 * S],
      [divW * 0.35, cardH - 0.004 * S], [divW * 0.22, divH],
      [-divW * 0.42, divH], [-divW * 0.55, cardH - 0.004 * S], [-divW, cardH - 0.004 * S]
    ], 0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
    const divider = markNamedPart(makeMesh('deckbox_divider_tab', dividerGeo, matDivider));
    divider.position.set(0, stackBotY, -0.004 * S);
    animGroup.add(divider);
    dividerGeo.dispose();
  }

  // Hinged hollow flip-top lid (Zeroed Rest Pose pivot + offset group)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidGeo = makeRecessedPanel(L.boxW + 0.008 * S, L.lidH, L.boxD + 0.008 * S, L.wallT * 0.82, L.lidH * 0.72, 0.014 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('deckbox_lid', lidGeo, matLeather));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top-down hero polish: raised crown plaque + twin lid strap bands + emblem decal
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.72, 0.012 * S, L.boxD * 0.66, 0.005 * S, 1, 2.5));
  const lidCrown = markNamedPart(makeMesh('deckbox_lid_crown', crownGeo, matDark));
  lidCrown.position.set(0, L.lidH + 0.004 * S, L.boxD * 0.5);
  lidOffset.add(lidCrown);
  crownGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.lidH + 0.010 * S, L.boxD + 0.018 * S, 0.005 * S, 1, 2.6));
  for (const [bTag, bx] of [['l', L.boxW * 0.36], ['r', -L.boxW * 0.36]]) {
    const band = makeMesh(`deckbox_lid_band_${bTag}`, bandGeo, matMetal);
    band.position.set(bx, L.lidH * 0.5 + 0.002 * S, L.boxD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  const tongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const lidTongue = markNamedPart(makeMesh('deckbox_lid_tongue', tongueGeo, matMetal));
  lidTongue.position.set(0, 0.004 * S, L.boxD + 0.010 * S);
  lidOffset.add(lidTongue);
  tongueGeo.dispose();

  const matLidEmblem = makeCanvasDecal('mat_deckbox_lid_emblem', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#202632';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, 48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#202632';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.24);
    ctx2d.lineTo(w * 0.64, h * 0.44);
    ctx2d.lineTo(w * 0.5, h * 0.64);
    ctx2d.lineTo(w * 0.36, h * 0.44);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DECK BOX', w * 0.5, h * 0.80, w - 48);
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.26 });
  mountSurfaceDecal('deckbox_lid_emblem', lidCrown, matLidEmblem, [L.boxW * 0.62, L.boxD * 0.56], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Hardware sockets & analytical collider
  addSocket('pickup_center', animGroup, [0, L.footH + L.baseH * 0.55, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.012 * S, L.boxD * 0.5], [0, 0, 0], {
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}