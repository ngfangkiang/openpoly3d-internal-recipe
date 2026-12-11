// Asset: card_game_manual | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Collectible tabletop card game rulebook with embossed cover, brass clasp, chapter tabs, skinned silk bookmark, and optional tucked foil cards & life-counter die.
export const meta = {
  id: 'card_game_manual',
  name: 'Card Game Manual',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'boardgame_manual', 'customizable_colorway'],
  sceneTags: ['boardgame', 'card_game', 'manual', 'rulebook', 'tabletop', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab point for picking up or placing the card game manual'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_guild',
      options: ['arcane_guild', 'crimson_duel', 'emerald_tavern']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pageThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.068,
      min: 0.045,
      max: 0.105,
      step: 0.01
    },
    hasReferenceKit: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arcane Guild Rulebook',
      values: { colorway: 'arcane_guild', accentColor: '', pageThickness: 0.068, hasReferenceKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Starter Manual',
      values: { colorway: 'emerald_tavern', accentColor: '', pageThickness: 0.045, hasReferenceKit: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Tournament Compendium',
      values: { colorway: 'crimson_duel', accentColor: '', pageThickness: 0.105, hasReferenceKit: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Foil Edition',
      values: { colorway: 'arcane_guild', accentColor: '#00E5FF', pageThickness: 0.075, hasReferenceKit: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Collector Tome',
      values: { colorway: 'crimson_duel', accentColor: '#FF9E2C', pageThickness: 0.095, hasReferenceKit: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'deck_of_spell_cards',
    'polyhedral_dice_tray',
    'wooden_turn_marker',
    'card_booster_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
    registerJoint, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_guild', 'crimson_duel', 'emerald_tavern'], 'arcane_guild');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pageThickness = clamp(options.pageThickness, 0.045, 0.105, 0.068);
  const hasReferenceKit = options.hasReferenceKit !== undefined ? Boolean(options.hasReferenceKit) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, pageThickness, hasReferenceKit, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    arcane_guild:   { leather: '#284B8C', cloth: '#C93B4B', brass: '#D4A24C', page: '#F4E9D2', gem: '#00E5FF', cardBg: '#1D3566' },
    crimson_duel:   { leather: '#7C2634', cloth: '#2F6FD6', brass: '#E2B44F', page: '#F6ECD8', gem: '#FF9E2C', cardBg: '#4A1822' },
    emerald_tavern: { leather: '#2B6147', cloth: '#D4A24C', brass: '#C99848', page: '#F3E7CE', gem: '#56E39F', cardBg: '#1B3D2D' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_guild;
  const gemHex = resolveHex(accentColor, pal.gem);

  const coverW = 0.34 * S;
  const coverD = 0.44 * S;
  const boardH = 0.018 * S;
  const pageH = pageThickness * S;
  const pageW = coverW - 0.028 * S;
  const pageD = coverD - 0.026 * S;
  const pageCenterX = -0.004 * S;
  const backCoverY = boardH * 0.5;
  const pageCenterY = boardH + pageH * 0.5;
  const frontCoverY = boardH + pageH + boardH * 0.5;
  const totalH = boardH * 2 + pageH;
  const rSpine = totalH * 0.52;
  const rRivet = 0.0055 * S;
  const rGem = 0.015 * S;
  const rDie = 0.021 * S;
  const rToken = 0.018 * S;

  const L = strictLayout({
    S, coverW, coverD, boardH, pageH, pageW, pageD, pageCenterX,
    backCoverY, pageCenterY, frontCoverY, totalH, rSpine, rRivet, rGem, rDie, rToken
  });

  const matLeather = makeMat('mat_manual_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
  });
  const matPage = makeMat('mat_manual_page', 'secondary_trim', {
    color: pal.page, roughness: 0.88, metalness: 0.0
  });
  const matCloth = makeMat('mat_manual_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.66, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matTabBlue = makeMat('mat_manual_tab_blue', 'cloth_accent', {
    color: '#2F6FD6', roughness: 0.64, metalness: 0.02
  });
  const matTabGold = makeMat('mat_manual_tab_gold', 'cloth_accent', {
    color: '#D4A24C', roughness: 0.58, metalness: 0.08
  });
  const matBrass = makeMat('mat_manual_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCardStock = makeMat('mat_manual_card_stock', 'secondary_trim', {
    color: '#FAF3E3', roughness: 0.44, metalness: 0.04
  });
  const matGem = makeMat('mat_manual_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_guild;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_manual_leather) matByName.mat_manual_leather.color.set(p.leather);
    if (matByName.mat_manual_cloth) matByName.mat_manual_cloth.color.set(p.cloth);
    if (matByName.mat_manual_brass) matByName.mat_manual_brass.color.set(p.brass);
    if (matByName.mat_manual_page) matByName.mat_manual_page.color.set(p.page);
    if (matByName.mat_manual_gem) {
      matByName.mat_manual_gem.color.set(gHex);
      setDayEmissive(matByName.mat_manual_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_manual_gem, gHex, 1.35);
    }
  });

  // 1. Back & Front Leather Hardcover Boards + Thick Cream Page Block
  const coverGeo = makeRoundedBox(L.coverW, L.boardH, L.coverD, 0.0055 * S, 2, 2.35);
  const backCover = markNamedPart(makeMesh('manual_back_cover', coverGeo, matLeather));
  backCover.position.set(0, L.backCoverY, 0);
  animGroup.add(backCover);

  const frontCover = markNamedPart(makeMesh('manual_front_cover', coverGeo, matLeather));
  frontCover.position.set(0, L.frontCoverY, 0);
  animGroup.add(frontCover);
  coverGeo.dispose();

  const pageGeo = makeRoundedBox(L.pageW, L.pageH + 0.004 * S, L.pageD, 0.003 * S, 1, 2.8);
  const pageBlock = markNamedPart(makeMesh('manual_page_block', pageGeo, matPage));
  pageBlock.position.set(L.pageCenterX, L.pageCenterY, 0);
  animGroup.add(pageBlock);
  pageGeo.dispose();

  // 2. Sculpted Curved Leather Spine + 4 Raised Brass Spine Hubs + End Ferrules
  const spineGeo = makeTaperedTube(
    [
      [-L.coverW * 0.5 + 0.006 * S, L.totalH * 0.5, -L.coverD * 0.485],
      [-L.coverW * 0.5 + 0.006 * S, L.totalH * 0.5, 0],
      [-L.coverW * 0.5 + 0.006 * S, L.totalH * 0.5, L.coverD * 0.485]
    ],
    L.rSpine, 10, 12, { profile: 'round', capEnds: true }
  );
  const spineMesh = markNamedPart(makeMesh('manual_spine', spineGeo, matLeather));
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const spineBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rSpine * 0.82, -0.008 * S], [L.rSpine + 0.006 * S, -0.006 * S],
    [L.rSpine + 0.006 * S, 0.006 * S], [L.rSpine * 0.82, 0.008 * S]
  ], 14));
  const bandZs = [-0.155 * S, -0.055 * S, 0.055 * S, 0.155 * S];
  for (let i = 0; i < bandZs.length; i++) {
    const band = makeMesh(`manual_spine_band_${i + 1}`, spineBandGeo, matBrass);
    band.rotation.x = Math.PI * 0.5;
    band.position.set(-L.coverW * 0.5 + 0.006 * S, L.totalH * 0.5, bandZs[i]);
    animGroup.add(band);
  }
  spineBandGeo.dispose();

  // 3. Brass Fore-Edge Corner Protectors + Oversized Domed Rivets (Top & Bottom Covers)
  const cornerPts = [
    [0, 0], [-0.048 * S, 0], [-0.048 * S, 0.016 * S],
    [-0.016 * S, 0.016 * S], [-0.016 * S, 0.048 * S], [0, 0.048 * S]
  ];
  const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cornerPts, 0.007 * S, 0.002 * S, {
    axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 2
  }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  const cornerConfigs = [
    ['top_f',  L.totalH + 0.0025 * S,  1,  1],
    ['top_b',  L.totalH + 0.0025 * S, -1,  1],
    ['bot_f', -0.0015 * S,             1, -1],
    ['bot_b', -0.0015 * S,            -1, -1]
  ];
  for (const [tag, cy, sz, sy] of cornerConfigs) {
    const corner = makeMesh(`manual_corner_${tag}`, cornerGeo, matBrass);
    corner.position.set(L.coverW * 0.5 + 0.002 * S, cy, sz * (L.coverD * 0.5 + 0.002 * S));
    if (sz > 0) corner.rotation.y = Math.PI * 0.5;
    animGroup.add(corner);

    if (sy > 0) {
      const riv = makeMesh(`manual_rivet_${tag}`, rivetGeo, matBrass);
      riv.position.set(L.coverW * 0.5 - 0.012 * S, L.totalH + 0.0085 * S, sz * (L.coverD * 0.5 - 0.012 * S));
      animGroup.add(riv);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // 4. Fore-Edge Brass Clasp Strap, Buckle & Glowing Mana Gem (High-Contrast Affordance)
  const claspPts = [
    [L.coverW * 0.5 - 0.036 * S, L.backCoverY, 0],
    [L.coverW * 0.5 + 0.009 * S, L.backCoverY, 0],
    [L.coverW * 0.5 + 0.010 * S, L.totalH * 0.5, 0],
    [L.coverW * 0.5 + 0.009 * S, L.totalH + 0.006 * S, 0],
    [L.coverW * 0.5 - 0.044 * S, L.totalH + 0.007 * S, 0]
  ];
  const claspStrapGeo = makeTaperedTube(claspPts, 0.016 * S, 12, 8, { profile: 'strap', aspect: 0.30 });
  const claspStrap = markNamedPart(makeMesh('manual_clasp_strap', claspStrapGeo, matBrass));
  animGroup.add(claspStrap);
  claspStrapGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.012 * S, 0.050 * S, 0.004 * S, 1, 2.8));
  const claspBuckle = markNamedPart(makeMesh('manual_clasp_buckle', buckleGeo, matBrass));
  claspBuckle.position.set(L.coverW * 0.5 - 0.042 * S, L.totalH + 0.010 * S, 0);
  animGroup.add(claspBuckle);
  buckleGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const coverGem = markNamedPart(makeMesh('manual_cover_gem', gemGeo, matGem, false));
  coverGem.position.set(L.coverW * 0.5 - 0.042 * S, L.totalH + 0.017 * S, 0);
  coverGem.scale.set(1.0, 0.65, 1.15);
  animGroup.add(coverGem);
  gemGeo.dispose();

  // 5. Three Staggered Chapter Index Tabs Along +X Page Block
  const tabGeo = makeRoundedBox(0.028 * S, 0.0065 * S, 0.044 * S, 0.002 * S, 1, 2.5);
  const tabDefs = [
    [1, -0.132 * S,  0.011 * S, matCloth],
    [2, -0.068 * S,  0.000 * S, matTabBlue],
    [3,  0.112 * S, -0.011 * S, matTabGold]
  ];
  for (const [ti, tz, tyOff, tMat] of tabDefs) {
    const tab = makeMesh(`manual_tab_${ti}`, tabGeo, tMat);
    tab.position.set(L.pageCenterX + L.pageW * 0.5 + 0.006 * S, L.pageCenterY + tyOff, tz);
    animGroup.add(tab);
  }
  tabGeo.dispose();

  // 6. Illustrated 512px Rulebook Cover Decal (Unobstructed Center-Left Cover)
  const matCoverDecal = makeCanvasDecal('mat_manual_cover_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.cardBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.fillStyle = '#F6ECD8';
    ctx2d.font = 'bold 40px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARCANA DUEL', w * 0.5, 92, w - 76);

    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('CARD GAME MANUAL', w * 0.5, 128, w - 80);

    // Central stylized card fan emblem
    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.52);
    for (const [ang, col] of [[-0.24, '#C93B4B'], [0, '#2F6FD6'], [0.24, '#3B8C5A']]) {
      ctx2d.save();
      ctx2d.rotate(ang);
      ctx2d.fillStyle = '#FAF3E3';
      ctx2d.fillRect(-42, -62, 84, 124);
      ctx2d.fillStyle = col;
      ctx2d.fillRect(-34, -54, 68, 108);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(-34, -54, 68, 108);
      ctx2d.restore();
    }
    ctx2d.fillStyle = '#FFE066';
    ctx2d.beginPath();
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      const r = k % 2 === 0 ? 28 : 11;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (k === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.restore();

    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CORE RULES • DECK GUIDE', w * 0.5, h - 54, w - 80);
  }, { width: 384, height: 512, roughness: 0.42, metalness: 0.14 });

  mountSurfaceDecal('manual_cover_decal', frontCover, matCoverDecal, [0.20 * S, 0.30 * S], {
    face: '+y',
    offsetUV: [-0.018 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Skinned Silk Bookmark Ribbon + Brass Charm Tip (Emerging From +Z Page Block)
  const ribbonPts = [
    [-0.035 * S, L.pageCenterY, L.coverD * 0.42],
    [-0.032 * S, L.pageCenterY * 0.65, L.coverD * 0.51],
    [-0.018 * S, 0.014 * S, L.coverD * 0.58],
    [ 0.016 * S, 0.009 * S, L.coverD * 0.66]
  ];
  const tasselRig = makeSkinnedTube('manual_bookmark_ribbon', ribbonPts, 0.014 * S, matCloth, {
    boneCount: 3, bonePrefix: 'tassel', parent: animGroup,
    tubularSeg: 14, radialSeg: 6, profile: 'ribbon', aspect: 0.25, normalHint: [0, 1, 0]
  });
  if (tasselRig && tasselRig.bones && tasselRig.bones.length > 0) {
    registerJoint(tasselRig.bones[0], {
      role: 'cloth_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['x', 'y', 'z'],
      limitsDeg: { x: [-15, 25], y: [-30, 30], z: [-15, 15] }
    });
    const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    const charm = markNamedPart(makeMesh('manual_bookmark_charm', charmGeo, matBrass));
    charm.position.set(...tasselRig.tipLocalPos);
    charm.scale.set(0.85, 0.55, 1.25);
    tasselRig.tipBone.add(charm);
    charmGeo.dispose();
  }

  // 8. Optional Reference Kit (Tucked Foil Cards + Corner D20 Die Cradle + Mana Tokens)
  if (hasReferenceKit) {
    const cardGeo = makeRoundedBox(0.088 * S, 0.0042 * S, 0.126 * S, 0.0018 * S, 1, 2.4);

    const matCardFrontDecal = makeCanvasDecal('mat_manual_card_front_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E325C';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.42, 34, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FAF3E3';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('STAR MAGE', w * 0.5, h - 42, w - 36);
    }, { width: 192, height: 256, roughness: 0.28, metalness: 0.22 });

    const cardFront = markNamedPart(makeMesh('manual_tucked_card_front', cardGeo, matCardStock));
    cardFront.position.set(0.068 * S, L.pageCenterY + 0.005 * S, L.coverD * 0.5 + 0.012 * S);
    cardFront.rotation.y = 0.22;
    animGroup.add(cardFront);
    mountSurfaceDecal('manual_card_front_art', cardFront, matCardFrontDecal, [0.076 * S, 0.112 * S], {
      face: '+y', surfaceOffset: 0.0028 * S, parent: animGroup
    });

    const matCardRearDecal = makeCanvasDecal('mat_manual_card_rear_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#5E1E2B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, 44);
      ctx2d.lineTo(w * 0.72, h * 0.48);
      ctx2d.lineTo(w * 0.5, h * 0.66);
      ctx2d.lineTo(w * 0.28, h * 0.48);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#FAF3E3';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('TURN PHASES', w * 0.5, h - 42, w - 36);
    }, { width: 192, height: 256, roughness: 0.30, metalness: 0.18 });

    const cardRear = markNamedPart(makeMesh('manual_tucked_card_rear', cardGeo, matCardStock));
    cardRear.position.set(0.048 * S, L.pageCenterY - 0.005 * S, -L.coverD * 0.5 - 0.012 * S);
    cardRear.rotation.y = -0.18;
    animGroup.add(cardRear);
    mountSurfaceDecal('manual_card_rear_art', cardRear, matCardRearDecal, [0.076 * S, 0.112 * S], {
      face: '+y', surfaceOffset: 0.0028 * S, parent: animGroup
    });
    cardGeo.dispose();

    // Corner Brass Cradle + Faceted D20 Life-Counter Die (Outside Central Cover Decal)
    const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rDie * 1.05, 0], [L.rDie * 1.12, 0.009 * S],
      [L.rDie * 0.84, 0.009 * S], [L.rDie * 0.78, 0.003 * S], [0, 0.003 * S]
    ], 14));
    const dieCradle = makeMesh('manual_die_cradle', cradleGeo, matBrass);
    dieCradle.position.set(L.coverW * 0.5 - 0.048 * S, L.totalH - 0.002 * S, L.coverD * 0.5 - 0.052 * S);
    animGroup.add(dieCradle);
    cradleGeo.dispose();

    const dieGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rDie, 0)));
    const counterDie = markNamedPart(makeMesh('manual_counter_die', dieGeo, matGem, false));
    counterDie.position.set(L.coverW * 0.5 - 0.048 * S, L.totalH + L.rDie * 0.72, L.coverD * 0.5 - 0.052 * S);
    counterDie.rotation.set(0.35, 0.55, 0.15);
    animGroup.add(counterDie);
    dieGeo.dispose();

    // Two Stacked Brass Mana Tokens on Top-Right Cover Corner (Outside Central Decal)
    const tokenGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rToken, 0], [L.rToken, 0.0055 * S], [L.rToken * 0.82, 0.007 * S], [0, 0.007 * S]
    ], 16));
    const tok1 = makeMesh('manual_mana_token_1', tokenGeo, matBrass);
    tok1.position.set(L.coverW * 0.5 - 0.048 * S, L.totalH - 0.001 * S, -L.coverD * 0.5 + 0.054 * S);
    animGroup.add(tok1);

    const tok2 = makeMesh('manual_mana_token_2', tokenGeo, matBrass);
    tok2.position.set(L.coverW * 0.5 - 0.044 * S, L.totalH + 0.006 * S, -L.coverD * 0.5 + 0.058 * S);
    animGroup.add(tok2);
    tokenGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_manual_body',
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