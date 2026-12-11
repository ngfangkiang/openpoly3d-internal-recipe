// Asset: card_candle_holder | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Royal Playing-Card Candle Holder — stylized parlor luminaire with fanned card reflectors,
// turned brass drip saucers, wax-dripped candles, chamberstick handle, and optional brass snuffer.

export const meta = {
  id: 'card_candle_holder',
  name: 'Royal Card Candle Holder',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'placeable_floor', 'light_source', 'customizable_colorway'],
  sceneTags: ['candle', 'candle_holder', 'playing_card', 'lamp', 'lighting', 'parlor', 'fantasy', 'tabletop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    flame_fx: 'Center wick flame anchor for particle flicker, smoke wisps, or arcane fire VFX',
    slot_1: 'Front plinth tray spot for resting small tokens, rings, or wax seals',
    top_stack: 'Upper crown finial anchor for hanging charms or floating status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_hearts',
      options: ['royal_hearts', 'obsidian_spades', 'gilded_diamonds']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cardHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    candelabraTier: {
      type: 'select',
      group: 'structure',
      default: 'royal_trio',
      options: ['single', 'twin', 'royal_trio']
    },
    hasSnuffer: {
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Trio Hearts',
      values: {
        colorway: 'royal_hearts',
        accentColor: '',
        cardHeight: 0.36,
        candelabraTier: 'royal_trio',
        hasSnuffer: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Ace Chamberstick',
      values: {
        colorway: 'obsidian_spades',
        accentColor: '',
        cardHeight: 0.28,
        candelabraTier: 'single',
        hasSnuffer: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Gilded Candelabra',
      values: {
        colorway: 'gilded_diamonds',
        accentColor: '',
        cardHeight: 0.48,
        candelabraTier: 'royal_trio',
        hasSnuffer: true,
        nightMode: false,
        scale: 1.35
      }
    },
    night_or_state: {
      label: 'Midnight Spades Glow',
      values: {
        colorway: 'obsidian_spades',
        accentColor: '#FF9E2C',
        cardHeight: 0.38,
        candelabraTier: 'twin',
        hasSnuffer: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Twin Arcane Diamonds',
      values: {
        colorway: 'gilded_diamonds',
        accentColor: '#00E5FF',
        cardHeight: 0.42,
        candelabraTier: 'twin',
        hasSnuffer: false,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'royal_playing_card_deck',
    'brass_table_candelabra',
    'vintage_wax_seal_kit',
    'parlor_velvet_side_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_hearts', 'obsidian_spades', 'gilded_diamonds'], 'royal_hearts');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cardHeight = clamp(options.cardHeight, 0.28, 0.48, 0.36);
  const candelabraTier = pick(options.candelabraTier, ['single', 'twin', 'royal_trio'], 'royal_trio');
  const hasSnuffer = options.hasSnuffer !== undefined ? Boolean(options.hasSnuffer) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, cardHeight, candelabraTier, hasSnuffer, nightMode, scale: scaleVal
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
    royal_hearts: {
      wood: '#7A4329',
      card: '#FAF2E1',
      wax: '#FFF5E0',
      brass: '#D8A84E',
      iron: '#3B3538',
      enamel: '#C93245',
      flame: '#FF9E2C',
      suit: 'heart',
      backBg: '#7E1F2E'
    },
    obsidian_spades: {
      wood: '#3A353E',
      card: '#EFECE6',
      wax: '#EDE6DA',
      brass: '#BFC7D4',
      iron: '#282C34',
      enamel: '#2A3346',
      flame: '#FFAE42',
      suit: 'spade',
      backBg: '#232B3A'
    },
    gilded_diamonds: {
      wood: '#5E3B26',
      card: '#FFF8E8',
      wax: '#FBF0D9',
      brass: '#E2B44F',
      iron: '#42382E',
      enamel: '#26695C',
      flame: '#FFB03B',
      suit: 'diamond',
      backBg: '#1D4D45'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_hearts;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.55, 2.35);
  const rPlinth = 0.145 * S;
  const footH = 0.022 * S;
  const plinthH = 0.048 * S;
  const plinthTopY = footH + plinthH - 0.006 * S;
  const stemH = 0.095 * S;
  const saucerY = plinthTopY + stemH;
  const rSaucer = 0.072 * S;
  const saucerH = 0.028 * S;
  const candleBaseY = saucerY + saucerH * 0.55;
  const rCandle = 0.036 * S;
  const candleH = cardHeight * 0.46 * S;
  const candleZ = 0.042 * S;
  const cardH = cardHeight * S;
  const cardW = cardH * 0.68;
  const cardD = 0.016 * S;
  const cardZ = -0.048 * S;
  const cardBaseY = plinthTopY + 0.028 * S;
  const sideSpanX = candelabraTier === 'royal_trio' ? 0.165 * S : 0.135 * S;
  const sideSaucerY = saucerY - 0.018 * S;
  const rSideSaucer = 0.052 * S;
  const rSideCandle = 0.024 * S;
  const sideCandleH = candleH * 0.72;
  const rFlame = 0.014 * S;
  const flameH = 0.048 * S;
  const hasSideUnits = candelabraTier === 'twin' || candelabraTier === 'royal_trio';
  const hasCenterCandle = candelabraTier === 'single' || candelabraTier === 'royal_trio';

  const L = strictLayout({
    S, smooth, rPlinth, footH, plinthH, plinthTopY, stemH, saucerY, rSaucer, saucerH,
    candleBaseY, rCandle, candleH, candleZ, cardH, cardW, cardD, cardZ, cardBaseY,
    sideSpanX, sideSaucerY, rSideSaucer, rSideCandle, sideCandleH, rFlame, flameH,
    hasSideUnits, hasCenterCandle
  });

  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matCard = makeMat('mat_card_stock', 'primary_surface', {
    color: pal.card,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_candle_wax', 'secondary_trim', {
    color: pal.wax,
    roughness: 0.46,
    metalness: 0.02
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.85
  });
  const matEnamel = makeMat('mat_suit_enamel', 'cloth_accent', {
    color: pal.enamel,
    roughness: 0.16,
    metalness: 0.12
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: '#FFF4CC',
    roughness: 0.14,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.52,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.52,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'glass_clear', {
    color: flameHex,
    roughness: 0.12,
    metalness: 0.0,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.15 : 0.25,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_hearts;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_card_stock) matByName.mat_card_stock.color.set(p.card);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_suit_enamel) matByName.mat_suit_enamel.color.set(p.enamel);
    if (matByName.mat_flame_core) {
      setDayEmissive(matByName.mat_flame_core, fHex, 0.52);
      setNightEmissive(matByName.mat_flame_core, fHex, 1.85);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(fHex);
      setDayEmissive(matByName.mat_flame_halo, fHex, 0.25);
      setNightEmissive(matByName.mat_flame_halo, fHex, 1.15);
    }
  });

  const drawSuitSymbol = (ctx, suit, cx, cy, sz, fillHex) => {
    ctx.save();
    ctx.fillStyle = fillHex;
    ctx.beginPath();
    if (suit === 'heart') {
      ctx.moveTo(cx, cy + sz * 0.55);
      ctx.bezierCurveTo(cx - sz * 0.95, cy + sz * 0.05, cx - sz * 0.85, cy - sz * 0.68, cx, cy - sz * 0.22);
      ctx.bezierCurveTo(cx + sz * 0.85, cy - sz * 0.68, cx + sz * 0.95, cy + sz * 0.05, cx, cy + sz * 0.55);
    } else if (suit === 'spade') {
      ctx.moveTo(cx, cy - sz * 0.62);
      ctx.bezierCurveTo(cx + sz * 0.92, cy + sz * 0.08, cx + sz * 0.72, cy + sz * 0.52, cx, cy + sz * 0.22);
      ctx.bezierCurveTo(cx - sz * 0.72, cy + sz * 0.52, cx - sz * 0.92, cy + sz * 0.08, cx, cy - sz * 0.62);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx - sz * 0.24, cy + sz * 0.56);
      ctx.lineTo(cx, cy + sz * 0.14);
      ctx.lineTo(cx + sz * 0.24, cy + sz * 0.56);
    } else {
      ctx.moveTo(cx, cy - sz * 0.64);
      ctx.lineTo(cx + sz * 0.52, cy);
      ctx.lineTo(cx, cy + sz * 0.64);
      ctx.lineTo(cx - sz * 0.52, cy);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  const makeCardFrontMat = (name, rankLabel, suitKind) => makeCanvasDecal(name, (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.card;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = pal.enamel;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = pal.enamel;
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(rankLabel, 54, 62, 52);
    drawSuitSymbol(ctx2d, suitKind, 54, 106, 20, pal.enamel);

    ctx2d.save();
    ctx2d.translate(w - 54, h - 62);
    ctx2d.rotate(Math.PI);
    ctx2d.fillText(rankLabel, 0, 0, 52);
    drawSuitSymbol(ctx2d, suitKind, 0, 44, 20, pal.enamel);
    ctx2d.restore();

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 62, 0, Math.PI * 2);
    ctx2d.stroke();
    drawSuitSymbol(ctx2d, suitKind, w * 0.5, h * 0.5, 58, pal.enamel);
  }, { width: 256, height: 384, roughness: 0.72, metalness: 0.06, transparent: false });

  const matCardBackDecal = makeCanvasDecal('mat_card_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.backBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.globalAlpha = 0.65;
    for (let y = 44; y < h - 44; y += 34) {
      for (let x = 44; x < w - 44; x += 34) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, y - 12);
        ctx2d.lineTo(x + 12, y);
        ctx2d.lineTo(x, y + 12);
        ctx2d.lineTo(x - 12, y);
        ctx2d.closePath();
        ctx2d.stroke();
      }
    }
    ctx2d.globalAlpha = 1.0;
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 36, 0, Math.PI * 2);
    ctx2d.fill();
    drawSuitSymbol(ctx2d, pal.suit, w * 0.5, h * 0.5, 32, pal.backBg);
  }, { width: 256, height: 384, roughness: 0.64, metalness: 0.14, transparent: false });

  // 1. Stepped Plinth Base & 4 Brass Bun Feet
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.94, 0],
    [L.rPlinth, L.plinthH * 0.22],
    [L.rPlinth * 0.96, L.plinthH * 0.45],
    [L.rPlinth * 0.86, L.plinthH * 0.62],
    [L.rPlinth * 0.88, L.plinthH * 0.88],
    [L.rPlinth * 0.78, L.plinthH],
    [0, L.plinthH]
  ], 24);
  const plinthMesh = markNamedPart(makeMesh('plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH - 0.006 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthRimGeo = new THREE.TorusGeometry(L.rPlinth * 0.89, 0.0085 * S, 10, 28);
  const plinthRim = makeMesh('plinth_brass_rim', plinthRimGeo, matBrass);
  plinthRim.rotation.x = Math.PI * 0.5;
  plinthRim.position.set(0, L.plinthTopY - 0.004 * S, 0);
  animGroup.add(plinthRim);
  plinthRimGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.024 * S, L.footH * 0.42],
    [0.022 * S, L.footH * 0.82],
    [0.014 * S, L.footH],
    [0, L.footH]
  ], 12);
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const foot = makeMesh(`plinth_foot_${i + 1}`, footGeo, matBrass);
    foot.position.set(Math.cos(ang) * L.rPlinth * 0.76, 0, Math.sin(ang) * L.rPlinth * 0.76);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 2. Asymmetric Chamberstick Carry Handle (Rear-Right)
  const handlePts = [
    [L.rPlinth * 0.78, L.plinthTopY - 0.012 * S, -0.018 * S],
    [L.rPlinth + 0.048 * S, L.plinthTopY + 0.008 * S, -0.022 * S],
    [L.rPlinth + 0.068 * S, L.plinthTopY + 0.056 * S, -0.020 * S],
    [L.rPlinth + 0.036 * S, L.plinthTopY + 0.088 * S, -0.016 * S],
    [L.rPlinth * 0.84, L.plinthTopY + 0.048 * S, -0.016 * S],
    [L.rPlinth * 0.72, L.plinthTopY - 0.004 * S, -0.016 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.009 * S, 0.010 * S, 0.009 * S, 0.011 * S, 0.009 * S, 0.008 * S], 18, 10);
  const handleMesh = markNamedPart(makeMesh('chamberstick_handle', handleGeo, matBrass));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const thumbRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.012 * S, 0.024 * S, 0.004 * S, 2, L.smooth));
  const thumbRest = makeMesh('handle_thumb_rest', thumbRestGeo, matBrass);
  thumbRest.position.set(L.rPlinth + 0.044 * S, L.plinthTopY + 0.088 * S, -0.018 * S);
  thumbRest.rotation.z = -0.35;
  animGroup.add(thumbRest);
  thumbRestGeo.dispose();

  // 3. Turned Brass Pedestal Stem
  const stemGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.046 * S, -0.012 * S],
    [0.042 * S, L.stemH * 0.14],
    [0.024 * S, L.stemH * 0.34],
    [0.034 * S, L.stemH * 0.52],
    [0.020 * S, L.stemH * 0.72],
    [0.032 * S, L.stemH * 0.92],
    [0.028 * S, L.stemH + 0.012 * S],
    [0, L.stemH + 0.012 * S]
  ], 18);
  const stemMesh = markNamedPart(makeMesh('pedestal_stem', stemGeo, matBrass));
  stemMesh.position.set(0, L.plinthTopY, L.candleZ);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  // Helper: Build a Playing-Card Reflector Unit with Beveled Gilt Frame, Corner Rivets, Crown Finial, Front & Back Decals
  const buildCardReflector = (tag, w, h, d, rankLabel, suitKind, pos, rotY, rotZ) => {
    const cardGroup = new THREE.Group();
    cardGroup.name = `card_unit_${tag}`;
    cardGroup.position.set(pos[0], pos[1], pos[2]);
    cardGroup.rotation.set(0, rotY, rotZ);
    animGroup.add(cardGroup);

    const cardBodyGeo = makeRoundedBox(w, h, d, 0.012 * S, 2, L.smooth);
    const cardBody = markNamedPart(makeMesh(`card_body_${tag}`, cardBodyGeo, matCard));
    cardBody.position.set(0, h * 0.5, 0);
    cardGroup.add(cardBody);
    cardBodyGeo.dispose();

    const frameRim = 0.014 * S;
    const hw = w * 0.5 + 0.005 * S;
    const hh = h * 0.5 + 0.005 * S;
    const ihw = w * 0.5 - frameRim;
    const ihh = h * 0.5 - frameRim;
    const outerPts = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]];
    const innerHole = [[-ihw, -ihh], [-ihw, ihh], [ihw, ihh], [ihw, -ihh]];
    const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, d + 0.014 * S, 0.004 * S, {
      axis: 'z',
      cornerRadius: 0.014 * S,
      bevelSegments: 2,
      holes: [innerHole]
    }));
    const frameMesh = makeMesh(`card_frame_${tag}`, frameGeo, matBrass);
    frameMesh.position.set(0, h * 0.5, 0);
    cardGroup.add(frameMesh);
    frameGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const [rxIdx, rx] of [-1, 1].entries()) {
      for (const [ryIdx, ry] of [-1, 1].entries()) {
        const rv = makeMesh(`card_rivet_${tag}_${rxIdx}_${ryIdx}`, rivetGeo, matBrass);
        rv.position.set(rx * (hw - 0.008 * S), h * 0.5 + ry * (hh - 0.008 * S), d * 0.5 + 0.007 * S);
        cardGroup.add(rv);
      }
    }
    rivetGeo.dispose();

    const crownPts = [
      [-0.032 * S, 0],
      [0.032 * S, 0],
      [0.042 * S, 0.034 * S],
      [0.016 * S, 0.018 * S],
      [0, 0.046 * S],
      [-0.016 * S, 0.018 * S],
      [-0.042 * S, 0.034 * S]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.014 * S, 0.003 * S, {
      axis: 'z',
      cornerRadius: 0.003 * S,
      bevelSegments: 1
    }));
    const crownMesh = makeMesh(`card_crown_${tag}`, crownGeo, matEnamel);
    crownMesh.position.set(0, h - 0.006 * S, 0);
    cardGroup.add(crownMesh);
    crownGeo.dispose();

    const decalW = Math.max(0.04 * S, ihw * 1.92);
    const decalH = Math.max(0.06 * S, ihh * 1.92);
    const matFront = makeCardFrontMat(`mat_card_front_${tag}`, rankLabel, suitKind);
    mountSurfaceDecal(`card_front_decal_${tag}`, cardBody, matFront, [decalW, decalH], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: cardGroup
    });
    mountSurfaceDecal(`card_back_decal_${tag}`, cardBody, matCardBackDecal, [decalW, decalH], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: cardGroup
    });

    const bracketPts = [
      [0, -0.022 * S, 0.018 * S],
      [0, 0.014 * S, -0.012 * S],
      [0, 0.064 * S, -0.006 * S]
    ];
    const bracketGeo = makeTaperedTube(bracketPts, [0.012 * S, 0.009 * S, 0.008 * S], 10, 8);
    const bracketMesh = makeMesh(`card_bracket_${tag}`, bracketGeo, matIron);
    cardGroup.add(bracketMesh);
    bracketGeo.dispose();

    return cardGroup;
  };

  // Helper: Build a Turned Brass Drip Saucer + Wax Candle + Melted Drips + Wick + Flame
  const buildCandleAssembly = (tag, parentNode, pos, rCup, cupH, rWax, waxH, isHeroFlame) => {
    const cupGeo = makeLatheProfile([
      [0, -0.008 * S],
      [rCup * 0.34, -0.008 * S],
      [rCup * 0.78, cupH * 0.25],
      [rCup, cupH * 0.78],
      [rCup * 0.94, cupH],
      [rCup * 0.76, cupH * 0.56],
      [rWax * 1.05, cupH * 0.42],
      [0, cupH * 0.42]
    ], 20);
    const cupMesh = markNamedPart(makeMesh(`drip_saucer_${tag}`, cupGeo, matBrass));
    cupMesh.position.set(pos[0], pos[1], pos[2]);
    parentNode.add(cupMesh);
    cupGeo.dispose();

    const waxGeo = makeLatheProfile([
      [0, 0],
      [rWax, 0],
      [rWax * 1.02, waxH * 0.35],
      [rWax * 0.98, waxH * 0.78],
      [rWax * 0.94, waxH * 0.98],
      [rWax * 0.65, waxH * 0.92],
      [rWax * 0.25, waxH * 0.88],
      [0, waxH * 0.88]
    ], 18);
    const waxBaseY = pos[1] + cupH * 0.36;
    const waxMesh = markNamedPart(makeMesh(`candle_wax_${tag}`, waxGeo, matWax));
    waxMesh.position.set(pos[0], waxBaseY, pos[2]);
    parentNode.add(waxMesh);
    waxGeo.dispose();

    const dripCount = isHeroFlame ? 3 : 2;
    for (let dIdx = 0; dIdx < dripCount; dIdx++) {
      const ang = dIdx * (Math.PI * 2 / dripCount) + 0.45 + (rand() - 0.5) * 0.3;
      const dropLen = waxH * (0.28 + rand() * 0.26);
      const dx = Math.cos(ang) * (rWax * 0.96);
      const dz = Math.sin(ang) * (rWax * 0.96);
      const dripPts = [
        [pos[0] + dx * 0.88, waxBaseY + waxH * 0.94, pos[2] + dz * 0.88],
        [pos[0] + dx * 1.04, waxBaseY + waxH * 0.94 - dropLen * 0.45, pos[2] + dz * 1.04],
        [pos[0] + dx * 1.02, waxBaseY + waxH * 0.94 - dropLen, pos[2] + dz * 1.02]
      ];
      const dripGeo = makeTaperedTube(dripPts, [0.0045 * S, 0.0052 * S, 0.0068 * S], 8, 7);
      const dripMesh = makeMesh(`candle_drip_${tag}_${dIdx + 1}`, dripGeo, matWax);
      parentNode.add(dripMesh);
      dripGeo.dispose();
    }

    const wickBaseY = waxBaseY + waxH * 0.86;
    const wickH = 0.018 * S;
    const wickGeo = makeTaperedTube([
      [pos[0], wickBaseY, pos[2]],
      [pos[0] + 0.002 * S, wickBaseY + wickH * 0.6, pos[2]],
      [pos[0] + 0.004 * S, wickBaseY + wickH, pos[2] + 0.001 * S]
    ], [0.0026 * S, 0.0022 * S, 0.0018 * S], 6, 6);
    const wickMesh = makeMesh(`candle_wick_${tag}`, wickGeo, matIron);
    parentNode.add(wickMesh);
    wickGeo.dispose();

    const fScale = isHeroFlame ? 1.0 : 0.78;
    const flameParent = isHeroFlame
      ? markNamedPart(mountPivotAtLocal('core_pivot', parentNode, [pos[0] + 0.003 * S, wickBaseY + wickH - 0.002 * S, pos[2]], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 1.8 }
      }))
      : parentNode;

    const flameBaseLocal = isHeroFlame ? [0, 0, 0] : [pos[0] + 0.003 * S, wickBaseY + wickH - 0.002 * S, pos[2]];
    const rf = L.rFlame * fScale;
    const fh = L.flameH * fScale;
    const coreGeo = makeLatheProfile([
      [0, 0],
      [rf * 0.65, fh * 0.16],
      [rf, fh * 0.38],
      [rf * 0.62, fh * 0.72],
      [0, fh]
    ], 14);
    const coreMesh = markNamedPart(makeMesh(`flame_core_${tag}`, coreGeo, matFlameCore, false));
    coreMesh.position.set(flameBaseLocal[0], flameBaseLocal[1], flameBaseLocal[2]);
    flameParent.add(coreMesh);
    coreGeo.dispose();

    const haloGeo = makeLatheProfile([
      [0, -0.004 * S],
      [rf * 1.15, fh * 0.18],
      [rf * 1.55, fh * 0.44],
      [rf * 1.02, fh * 0.82],
      [0, fh * 1.24]
    ], 14);
    const haloMesh = makeMesh(`flame_halo_${tag}`, haloGeo, matFlameHalo, false);
    haloMesh.position.set(flameBaseLocal[0], flameBaseLocal[1], flameBaseLocal[2]);
    flameParent.add(haloMesh);
    haloGeo.dispose();

    return { flameParent, topY: wickBaseY + wickH + fh };
  };

  // 4. Center Hero Playing Card (Always Present)
  const centerRank = pal.suit === 'heart' ? 'A' : pal.suit === 'spade' ? 'K' : 'Q';
  buildCardReflector('center', L.cardW, L.cardH, L.cardD, centerRank, pal.suit, [0, L.cardBaseY, L.cardZ], 0, 0);

  let heroFlamePivot = null;
  if (L.hasCenterCandle) {
    const res = buildCandleAssembly('center', animGroup, [0, L.saucerY, L.candleZ], L.rSaucer, L.saucerH, L.rCandle, L.candleH, true);
    heroFlamePivot = res.flameParent;
  } else {
    // Twin tier: ornamental brass finial orb at center stem crown
    const orbGeo = new THREE.SphereGeometry(0.026 * S, 14, 10);
    const orbMesh = markNamedPart(makeMesh('stem_crown_orb', orbGeo, matEnamel));
    orbMesh.position.set(0, L.saucerY + 0.018 * S, L.candleZ);
    animGroup.add(orbMesh);
    orbGeo.dispose();
  }

  // 5. Flanking Cards & Curved Brass Scroll Arms (Twin & Royal Trio Tiers)
  if (L.hasSideUnits) {
    const sideSuits = pal.suit === 'heart' ? ['diamond', 'spade'] : pal.suit === 'spade' ? ['heart', 'diamond'] : ['heart', 'spade'];
    const sideRanks = ['Q', 'K'];
    for (const [idx, sgn] of [-1, 1].entries()) {
      const sideTag = sgn > 0 ? 'l' : 'r';
      const armPts = [
        [0, L.plinthTopY + L.stemH * 0.56, L.candleZ],
        [sgn * L.sideSpanX * 0.45, L.plinthTopY + L.stemH * 0.28, L.candleZ + 0.012 * S],
        [sgn * L.sideSpanX * 0.85, L.sideSaucerY - 0.032 * S, L.candleZ + 0.016 * S],
        [sgn * L.sideSpanX, L.sideSaucerY + 0.004 * S, L.candleZ + 0.010 * S]
      ];
      const armGeo = makeTaperedTube(armPts, [0.012 * S, 0.0095 * S, 0.0085 * S, 0.009 * S], 14, 8);
      const armMesh = markNamedPart(makeMesh(`scroll_arm_${sideTag}`, armGeo, matBrass));
      animGroup.add(armMesh);
      armGeo.dispose();

      const sideRes = buildCandleAssembly(
        sideTag,
        animGroup,
        [sgn * L.sideSpanX, L.sideSaucerY, L.candleZ + 0.010 * S],
        L.rSideSaucer,
        L.saucerH * 0.85,
        L.rSideCandle,
        L.sideCandleH,
        !L.hasCenterCandle && idx === 0
      );
      if (!heroFlamePivot && idx === 0) heroFlamePivot = sideRes.flameParent;

      buildCardReflector(
        sideTag,
        L.cardW * 0.82,
        L.cardH * 0.84,
        L.cardD * 0.92,
        sideRanks[idx],
        sideSuits[idx],
        [sgn * (L.cardW * 0.42), L.cardBaseY + 0.006 * S, L.cardZ - 0.024 * S],
        -sgn * 0.22,
        -sgn * 0.26
      );
    }
  }

  // 6. Optional Brass Snuffer & Front Wax Seal (Structure Knob)
  if (hasSnuffer) {
    const postX = -L.rPlinth * 0.78;
    const postZ = 0.028 * S;
    const cradlePts = [
      [postX, L.plinthTopY - 0.010 * S, postZ],
      [postX - 0.016 * S, L.plinthTopY + 0.068 * S, postZ],
      [postX - 0.004 * S, L.plinthTopY + 0.095 * S, postZ + 0.012 * S]
    ];
    const cradleGeo = makeTaperedTube(cradlePts, [0.007 * S, 0.0055 * S, 0.005 * S], 10, 8);
    const cradleMesh = markNamedPart(makeMesh('snuffer_cradle_post', cradleGeo, matIron));
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const snufferHandlePts = [
      [postX - 0.008 * S, L.plinthTopY + 0.086 * S, postZ + 0.010 * S],
      [postX - 0.028 * S, L.plinthTopY + 0.048 * S, postZ + 0.048 * S],
      [postX - 0.036 * S, L.plinthTopY + 0.016 * S, postZ + 0.072 * S]
    ];
    const snufferHandleGeo = makeTaperedTube(snufferHandlePts, [0.0048 * S, 0.0042 * S, 0.0052 * S], 10, 8);
    const snufferHandle = makeMesh('snuffer_handle', snufferHandleGeo, matBrass);
    animGroup.add(snufferHandle);
    snufferHandleGeo.dispose();

    const bellGeo = makeLatheProfile([
      [0, 0],
      [0.019 * S, 0],
      [0.015 * S, 0.016 * S],
      [0.007 * S, 0.034 * S],
      [0, 0.038 * S]
    ], 14);
    const bellMesh = markNamedPart(makeMesh('snuffer_bell', bellGeo, matBrass));
    bellMesh.position.set(postX - 0.006 * S, L.plinthTopY + 0.062 * S, postZ + 0.012 * S);
    bellMesh.rotation.set(0.32, 0, 0.24);
    animGroup.add(bellMesh);
    bellGeo.dispose();

    const sealGeo = makeSmoothBlob(0.022 * S, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.5, scaleX: 1.05, scaleY: 0.26, scaleZ: 1.05, seed: 19
    });
    const sealMesh = makeMesh('plinth_wax_seal', sealGeo, matEnamel);
    sealMesh.position.set(0, L.plinthTopY + 0.002 * S, L.rPlinth * 0.68);
    animGroup.add(sealMesh);
    sealGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  if (heroFlamePivot) {
    addSocket('flame_fx', heroFlamePivot, [0, L.flameH * 0.55, 0], [0, 0, 0], {
      accepts: ['vfx_status', 'vfx_trail']
    });
  }
  addSocket('slot_1', animGroup, [0, L.plinthTopY + 0.006 * S, L.rPlinth * 0.65], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.cardBaseY + L.cardH + 0.045 * S, L.cardZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_card_candle_holder',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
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