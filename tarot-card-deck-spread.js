// Asset: tarot_card_deck_spread | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (tray_kit_boardgame) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'tarot_card_deck_spread',
  name: 'Tarot Card Deck Spread',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.38,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tabletop_boardgame', 'customizable_colorway'],
  sceneTags: ['tarot', 'cards', 'boardgame', 'tabletop', 'tray', 'mystic', 'divination', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center anchor for tabletop placement or character pickup attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celestial_velvet',
      options: ['celestial_velvet', 'crimson_parlor', 'emerald_botanical']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.48,
      max: 0.68,
      step: 0.04
    },
    cardCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 2
    },
    hasMysticAccents: {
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
      label: 'Celestial Five-Card Spread',
      values: { colorway: 'celestial_velvet', accentColor: '', trayWidth: 0.58, cardCount: 5, hasMysticAccents: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Travel Three-Card Reading',
      values: { colorway: 'emerald_botanical', accentColor: '', trayWidth: 0.48, cardCount: 3, hasMysticAccents: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Crimson Seven-Card Spread',
      values: { colorway: 'crimson_parlor', accentColor: '', trayWidth: 0.68, cardCount: 7, hasMysticAccents: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Scrying Session',
      values: { colorway: 'celestial_velvet', accentColor: '#00E5FF', trayWidth: 0.60, cardCount: 5, hasMysticAccents: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimalist Parlor Spread',
      values: { colorway: 'crimson_parlor', accentColor: '#FF9E2C', trayWidth: 0.64, cardCount: 7, hasMysticAccents: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'polyhedral_dice_tray',
    'brass_astrolabe_orrery',
    'velvet_rune_pouch',
    'candlelit_grimoire_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celestial_velvet', 'crimson_parlor', 'emerald_botanical'], 'celestial_velvet');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.48, 0.68, 0.58);
  const rawCardCount = clampInt(options.cardCount, 3, 7, 5);
  const cardCount = rawCardCount <= 3 ? 3 : rawCardCount >= 7 ? 7 : 5;
  const hasMysticAccents = options.hasMysticAccents !== undefined ? Boolean(options.hasMysticAccents) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, cardCount, hasMysticAccents, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    celestial_velvet: {
      wood: '#6E4726', velvet: '#232B5C', brass: '#D4A24C',
      card: '#F6ECD8', ink: '#252138', orb: '#00E5FF', wax: '#FFF6E5'
    },
    crimson_parlor: {
      wood: '#4D2C1D', velvet: '#6B1D2F', brass: '#E6B84C',
      card: '#FFF4E0', ink: '#331722', orb: '#FF3B6B', wax: '#F7E7CE'
    },
    emerald_botanical: {
      wood: '#8B5A32', velvet: '#1E4D3B', brass: '#C68E4E',
      card: '#F4E8D0', ink: '#1C2E26', orb: '#FF9E2C', wax: '#FFF6E5'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.celestial_velvet;
  const orbHex = resolveHex(accentColor, pal.orb);
  const flameHex = '#FF9E2C';

  const trayW = trayWidth * S;
  const trayD = 0.44 * S;
  const trayH = 0.044 * S;
  const footH = 0.014 * S;
  const borderW = 0.030 * S;
  const recessDepth = 0.022 * S;
  const innerW = trayW - borderW * 2;
  const innerD = trayD - borderW * 2;
  const cavityFloorY = footH + trayH - recessDepth;
  const velvetH = 0.008 * S;
  const matTopY = cavityFloorY + velvetH;
  const cardW = 0.066 * S;
  const cardD = 0.108 * S;
  const cardH = 0.0055 * S;
  const deckH = 0.036 * S;
  const rOrb = 0.032 * S;
  const rSaucer = 0.030 * S;
  const rCandle = 0.017 * S;
  const candleH = 0.056 * S;

  const L = strictLayout({
    S, trayW, trayD, trayH, footH, borderW, recessDepth,
    innerW, innerD, cavityFloorY, velvetH, matTopY,
    cardW, cardD, cardH, deckH, rOrb, rSaucer, rCandle, candleH,
    cardCount, hasMysticAccents
  });

  const matWood = makeMat('mat_tarot_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03
  });
  const matVelvet = makeMat('mat_tarot_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_tarot_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCard = makeMat('mat_tarot_card_stock', 'primary_surface', {
    color: pal.card, roughness: 0.58, metalness: 0.02
  });
  const matWax = makeMat('mat_tarot_wax', 'secondary_trim', {
    color: pal.wax, roughness: 0.46, metalness: 0.02
  });
  const matOrbCore = makeMat('mat_tarot_orb_core', 'emissive_core', {
    color: orbHex, roughness: 0.12, metalness: 0.14,
    emissive: orbHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: orbHex, dayEmissiveIntensity: 0.28,
    nightEmissive: orbHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_tarot_orb_glass', 'glass_clear', {
    color: '#DDF6FF', roughness: 0.08, metalness: 0.10,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matFlame = makeMat('mat_tarot_candle_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.0,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.65,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.65,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85
  });
  const matWick = makeMat('mat_tarot_wick', 'stone_mineral', {
    color: '#2B2624', roughness: 0.90, metalness: 0.0
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celestial_velvet;
    const gHex = rHex(applied.accentColor, p.orb);
    if (matByName.mat_tarot_wood) matByName.mat_tarot_wood.color.set(p.wood);
    if (matByName.mat_tarot_velvet) matByName.mat_tarot_velvet.color.set(p.velvet);
    if (matByName.mat_tarot_brass) matByName.mat_tarot_brass.color.set(p.brass);
    if (matByName.mat_tarot_card_stock) matByName.mat_tarot_card_stock.color.set(p.card);
    if (matByName.mat_tarot_wax) matByName.mat_tarot_wax.color.set(p.wax);
    if (matByName.mat_tarot_orb_core) {
      matByName.mat_tarot_orb_core.color.set(gHex);
      setDayEmissive(matByName.mat_tarot_orb_core, gHex, 0.28);
      setNightEmissive(matByName.mat_tarot_orb_core, gHex, 1.45);
    }
    if (matByName.mat_tarot_candle_flame) {
      setDayEmissive(matByName.mat_tarot_candle_flame, flameHex, 0.65);
      setNightEmissive(matByName.mat_tarot_candle_flame, flameHex, 1.85);
    }
  });

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.borderW, L.recessDepth, 0.011 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('tarot_reading_tray', trayGeo, matWood));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const velvetGeo = makeRoundedBox(L.innerW - 0.008 * S, L.velvetH, L.innerD - 0.008 * S, 0.003 * S, 1, 2.4);
  const velvetMesh = markNamedPart(makeMesh('tarot_velvet_mat', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.cavityFloorY + L.velvetH * 0.5, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH + 0.006 * S, 0.056 * S, 0.009 * S, 1, 2.5));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.trayH + 0.008 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tray_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.trayW * 0.5 - 0.042 * S), L.footH * 0.5 + 0.002 * S, sz * (L.trayD * 0.5 - 0.042 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`tray_corner_bracket_${tag}`, cornerGeo, matBrass);
      bracket.position.set(sx * (L.trayW * 0.5 - 0.014 * S), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.014 * S));
      animGroup.add(bracket);

      const rivetTop = makeMesh(`tray_rivet_top_${tag}`, rivetGeo, matBrass);
      rivetTop.position.set(sx * (L.trayW * 0.5 - 0.015 * S), L.footH + L.trayH + 0.004 * S, sz * (L.trayD * 0.5 - 0.015 * S));
      animGroup.add(rivetTop);

      const rivetSide = makeMesh(`tray_rivet_side_${tag}`, rivetGeo, matBrass);
      rivetSide.position.set(sx * (L.trayW * 0.5 - 0.016 * S), L.footH + L.trayH * 0.55, sz * (L.trayD * 0.5 + 0.007 * S));
      animGroup.add(rivetSide);
    }

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.022 * S, 0.088 * S, 0.003 * S, 1, 2.5));
    const plate = makeMesh(`tray_handle_plate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matBrass);
    plate.position.set(sx * (L.trayW * 0.5 + 0.002 * S), L.footH + L.trayH * 0.52, 0);
    animGroup.add(plate);
    plateGeo.dispose();

    const handleRing = makeMesh(`tray_handle_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 14, Math.PI), matBrass);
    handleRing.rotation.set(Math.PI * 0.5, 0, sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
    handleRing.position.set(sx * (L.trayW * 0.5 + 0.006 * S), L.footH + L.trayH * 0.52, 0);
    animGroup.add(handleRing);
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  const medallionPts = [
    [-0.048 * S, 0.011 * S], [0.048 * S, 0.011 * S], [0.036 * S, -0.011 * S],
    [0, -0.016 * S], [-0.036 * S, -0.011 * S]
  ];
  const medallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medallionPts, 0.010 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  for (const [mTag, mz] of [['front', L.trayD * 0.5 + 0.003 * S], ['back', -L.trayD * 0.5 - 0.003 * S]]) {
    const med = makeMesh(`tray_medallion_${mTag}`, medallionGeo, matBrass);
    med.position.set(0, L.footH + L.trayH * 0.52, mz);
    if (mTag === 'back') med.rotation.y = Math.PI;
    animGroup.add(med);
  }
  medallionGeo.dispose();

  const makeArcanaDecal = (decalName, title, numeral, motifType) => makeCanvasDecal(decalName, (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.card;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = pal.velvet;
    ctx2d.fillRect(24, 52, w - 48, h - 108);

    const cx = w * 0.5;
    const cy = h * 0.48;
    ctx2d.strokeStyle = pal.brass;
    ctx2d.fillStyle = pal.brass;
    ctx2d.lineWidth = 4;

    if (motifType === 'sun') {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 34, 0, Math.PI * 2);
      ctx2d.fill();
      for (let r = 0; r < 12; r++) {
        const a = (r / 12) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * 40, cy + Math.sin(a) * 40);
        ctx2d.lineTo(cx + Math.cos(a) * 62, cy + Math.sin(a) * 62);
        ctx2d.stroke();
      }
    } else if (motifType === 'moon') {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 42, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = pal.velvet;
      ctx2d.beginPath();
      ctx2d.arc(cx + 18, cy - 8, 36, 0, Math.PI * 2);
      ctx2d.fill();
    } else if (motifType === 'star') {
      ctx2d.beginPath();
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2 - Math.PI * 0.5;
        const rad = i % 2 === 0 ? 56 : 22;
        if (i === 0) ctx2d.moveTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
        else ctx2d.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
      }
      ctx2d.closePath();
      ctx2d.fill();
    } else if (motifType === 'wheel') {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 48, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx2d.stroke();
      for (let s = 0; s < 8; s++) {
        const a = (s / 8) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * 18, cy + Math.sin(a) * 18);
        ctx2d.lineTo(cx + Math.cos(a) * 48, cy + Math.sin(a) * 48);
        ctx2d.stroke();
      }
    } else {
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - 54);
      ctx2d.lineTo(cx + 42, cy);
      ctx2d.lineTo(cx, cy + 54);
      ctx2d.lineTo(cx - 42, cy);
      ctx2d.closePath();
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 20, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 22px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(numeral, cx, 35, w - 48);
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillText(title, cx, h - 34, w - 44);
  }, { width: 256, height: 384, roughness: 0.42, metalness: 0.12 });

  const matDeckBackDecal = makeCanvasDecal('mat_tarot_deck_back', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.velvet;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 9;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 52, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * 18, cy + Math.sin(a) * 18);
      ctx2d.lineTo(cx + Math.cos(a) * 76, cy + Math.sin(a) * 76);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 384, roughness: 0.36, metalness: 0.25 });

  const deckX = -L.innerW * 0.30;
  const deckZ = -L.innerD * 0.24;
  const layerH = L.deckH / 3;
  let topDeckMesh = null;
  for (let li = 0; li < 3; li++) {
    const stackGeo = makeRoundedBox(L.cardW * 1.03, layerH, L.cardD * 1.03, 0.0025 * S, 1, 2.3);
    const stackMesh = makeMesh(`tarot_deck_stack_${li + 1}`, stackGeo, li === 1 ? matBrass : matCard);
    stackMesh.position.set(deckX + (li - 1) * 0.0012 * S, L.matTopY + layerH * (li + 0.5) - 0.001 * S, deckZ);
    stackMesh.rotation.y = (li - 1) * 0.032 + (rand() - 0.5) * 0.02;
    animGroup.add(stackMesh);
    if (li === 2) topDeckMesh = markNamedPart(stackMesh);
    stackGeo.dispose();
  }

  const bandGeo = makeRoundedBox(L.cardW * 1.08, L.deckH + 0.004 * S, 0.018 * S, 0.003 * S, 1, 2.4);
  const deckBand = makeMesh('tarot_deck_ribbon_band', bandGeo, matVelvet);
  deckBand.position.set(deckX, L.matTopY + L.deckH * 0.5, deckZ);
  animGroup.add(deckBand);
  bandGeo.dispose();

  if (topDeckMesh) {
    mountSurfaceDecal('tarot_deck_top_decal', topDeckMesh, matDeckBackDecal, [L.cardW * 0.92, L.cardD * 0.92], {
      face: '+y',
      surfaceOffset: 0.0038 * S,
      parent: topDeckMesh
    });
  }

  const ARCANA_CATALOG = [
    { key: 'moon', title: 'THE MOON', num: 'XVIII', motif: 'moon' },
    { key: 'wheel', title: 'FORTUNE', num: 'X', motif: 'wheel' },
    { key: 'star', title: 'THE STAR', num: 'XVII', motif: 'star' },
    { key: 'sun', title: 'THE SUN', num: 'XIX', motif: 'sun' },
    { key: 'priestess', title: 'PRIESTESS', num: 'II', motif: 'crystal' },
    { key: 'hermit', title: 'HERMIT', num: 'IX', motif: 'star' },
    { key: 'world', title: 'THE WORLD', num: 'XXI', motif: 'wheel' }
  ];

  const halfIdx = (L.cardCount - 1) * 0.5;
  const maxFanSpanX = L.innerW * 0.5 - L.cardW * 0.68 - 0.016 * S;
  const cardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.0022 * S, 1, 2.4);
  const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW + 0.003 * S, L.cardH * 0.65, L.cardD + 0.003 * S, 0.002 * S, 1, 2.4));

  const easelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.72, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  const heroEasel = makeMesh('tarot_hero_card_easel', easelGeo, matBrass);
  heroEasel.position.set(0, L.matTopY + 0.006 * S, 0.044 * S);
  animGroup.add(heroEasel);
  easelGeo.dispose();

  for (let i = 0; i < L.cardCount; i++) {
    const t = halfIdx > 0 ? (i - halfIdx) / halfIdx : 0;
    const isHero = i === Math.floor(halfIdx);
    const arcItem = ARCANA_CATALOG[isHero ? 3 : (i % ARCANA_CATALOG.length)];
    const cardX = t * maxFanSpanX;
    const cardZ = 0.088 * S - Math.abs(t) * 0.022 * S;
    const stepY = L.matTopY + L.cardH * 0.5 + (isHero ? 0.014 * S : (i % 2) * 0.0065 * S + Math.abs(t) * 0.002 * S);

    const cardMesh = makeMesh(`tarot_spread_card_${i + 1}`, cardGeo, matCard);
    if (isHero) markNamedPart(cardMesh);
    cardMesh.position.set(cardX, stepY, cardZ);
    cardMesh.rotation.set(isHero ? -0.18 : 0, -t * 0.34, 0);
    animGroup.add(cardMesh);

    const trimMesh = makeMesh(`tarot_card_gilding_${i + 1}`, trimGeo, matBrass);
    trimMesh.position.set(0, -L.cardH * 0.14, 0);
    cardMesh.add(trimMesh);

    const matFace = makeArcanaDecal(`mat_tarot_face_${i + 1}_${arcItem.key}`, arcItem.title, arcItem.num, arcItem.motif);
    mountSurfaceDecal(`tarot_card_art_${i + 1}`, cardMesh, matFace, [L.cardW * 0.90, L.cardD * 0.90], {
      face: '+y',
      surfaceOffset: 0.0038 * S,
      parent: cardMesh
    });
  }
  cardGeo.dispose();
  trimGeo.dispose();

  if (L.hasMysticAccents) {
    const orbX = L.innerW * 0.30;
    const orbZ = -L.innerD * 0.22;
    const standH = 0.028 * S;
    const standGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.038 * S, 0.006 * S], [0.022 * S, 0.014 * S],
      [0.030 * S, standH], [0.022 * S, standH], [0, standH * 0.65]
    ], 14));
    const standMesh = markNamedPart(makeMesh('tarot_orb_pedestal', standGeo, matBrass));
    standMesh.position.set(orbX, L.matTopY - 0.001 * S, orbZ);
    animGroup.add(standMesh);
    standGeo.dispose();

    const orbCenterY = L.matTopY + standH + L.rOrb * 0.78;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [orbX, orbCenterY, orbZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.65 }
    }));

    const orbCoreGeo = new THREE.SphereGeometry(L.rOrb * 0.84, 16, 12);
    const orbCore = makeMesh('tarot_scrying_orb_core', orbCoreGeo, matOrbCore, false);
    corePivot.add(orbCore);
    orbCoreGeo.dispose();

    const orbGlassGeo = new THREE.SphereGeometry(L.rOrb, 16, 12);
    const orbGlass = makeMesh('tarot_scrying_orb_glass', orbGlassGeo, matGlass, false);
    corePivot.add(orbGlass);
    orbGlassGeo.dispose();

    const meridianGeo = new THREE.TorusGeometry(L.rOrb * 1.16, 0.0038 * S, 8, 20);
    const meridianRing = makeMesh('tarot_orb_meridian_ring', meridianGeo, matBrass);
    meridianRing.rotation.set(0.55, 0.35, 0);
    corePivot.add(meridianRing);
    meridianGeo.dispose();

    const candleX = L.innerW * 0.03;
    const candleZ = -L.innerD * 0.26;
    const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rSaucer * 0.75, 0], [L.rSaucer, 0.009 * S], [L.rSaucer * 0.88, 0.011 * S],
      [L.rSaucer * 0.55, 0.005 * S], [0, 0.005 * S]
    ], 14));
    const saucerMesh = makeMesh('tarot_candle_saucer', saucerGeo, matBrass);
    saucerMesh.position.set(candleX, L.matTopY - 0.001 * S, candleZ);
    animGroup.add(saucerMesh);
    saucerGeo.dispose();

    const candleGeo = makeLatheProfile([
      [0, 0], [L.rCandle, 0], [L.rCandle * 0.96, L.candleH * 0.65],
      [L.rCandle * 1.02, L.candleH * 0.92], [L.rCandle * 0.82, L.candleH], [0, L.candleH * 0.92]
    ], 12);
    const candleMesh = markNamedPart(makeMesh('tarot_beeswax_candle', candleGeo, matWax));
    candleMesh.position.set(candleX, L.matTopY + 0.004 * S, candleZ);
    animGroup.add(candleMesh);
    candleGeo.dispose();

    const wickGeo = new THREE.CylinderGeometry(0.0018 * S, 0.0022 * S, 0.012 * S, 6);
    const wickMesh = makeMesh('tarot_candle_wick', wickGeo, matWick);
    wickMesh.position.set(candleX, L.matTopY + 0.004 * S + L.candleH + 0.003 * S, candleZ);
    animGroup.add(wickMesh);
    wickGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0], [0.0075 * S, 0.007 * S], [0.0055 * S, 0.016 * S], [0, 0.025 * S]
    ], 10);
    const flameMesh = makeMesh('tarot_candle_flame', flameGeo, matFlame, false);
    flameMesh.position.set(candleX, L.matTopY + 0.004 * S + L.candleH + 0.007 * S, candleZ);
    animGroup.add(flameMesh);
    flameGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    for (const [si, sx, sz, sc, tilt] of [
      [1, L.innerW * 0.16, -L.innerD * 0.29, 1.0, 0.25],
      [2, L.innerW * 0.19, -L.innerD * 0.24, 0.72, -0.35]
    ]) {
      const shard = makeMesh(`tarot_amethyst_shard_${si}`, shardGeo, matOrbCore, false);
      shard.position.set(sx, L.matTopY + 0.009 * S * sc, sz);
      shard.scale.set(sc * 0.85, sc * 1.55, sc * 0.85);
      shard.rotation.set(tilt, si * 0.9, -tilt * 0.6);
      animGroup.add(shard);
    }
    shardGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.footH + L.trayH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_tarot_spread_tray',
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