// Asset: card_fan_prop | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Tabletop fanned playing cards in a carved velvet-lined wooden stand with optional chips, die, and glowing crest gem.
// Archetype: #6 loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)

export const meta = {
  id: 'card_fan_prop',
  name: 'Card Fan Prop',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['cards', 'card_fan', 'boardgame', 'poker', 'casino', 'tabletop', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup grab point for tabletop card hand prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'casino_royal',
      options: ['casino_royal', 'arcane_tarot', 'velvet_parlor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cardCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 2
    },
    fanSpread: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.65,
      max: 1.35,
      step: 0.05
    },
    hasChipsAndSeal: {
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
      label: 'Royal Flush Hand',
      values: { colorway: 'casino_royal', accentColor: '', cardCount: 5, fanSpread: 1.0, hasChipsAndSeal: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Three-Card Draw',
      values: { colorway: 'velvet_parlor', accentColor: '', cardCount: 3, fanSpread: 0.75, hasChipsAndSeal: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand High-Roller Fan',
      values: { colorway: 'casino_royal', accentColor: '', cardCount: 7, fanSpread: 1.25, hasChipsAndSeal: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Luminous Tarot Fan',
      values: { colorway: 'arcane_tarot', accentColor: '#00E5FF', cardCount: 5, fanSpread: 1.10, hasChipsAndSeal: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Seven-Card Parlor Display',
      values: { colorway: 'arcane_tarot', accentColor: '#FF9E2C', cardCount: 7, fanSpread: 0.85, hasChipsAndSeal: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'poker_chip_stack',
    'polyhedral_dice_set',
    'wooden_card_deck_box',
    'velvet_dice_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
    mountSurfaceDecal, registerStyleUpdater, markNamedPart, addSocket,
    addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['casino_royal', 'arcane_tarot', 'velvet_parlor'], 'casino_royal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rawCount = clampInt(options.cardCount, 3, 7, 5);
  const cardCount = rawCount % 2 === 0 ? Math.min(7, rawCount + 1) : rawCount;
  const fanSpread = clamp(options.fanSpread, 0.65, 1.35, 1.0);
  const hasChipsAndSeal = options.hasChipsAndSeal !== undefined ? Boolean(options.hasChipsAndSeal) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cardCount, fanSpread, hasChipsAndSeal, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    casino_royal: {
      wood: '#7A4A28',
      velvet: '#1F6E43',
      brass: '#D4A24C',
      cardStock: '#FFF6E5',
      cardBack: '#B8293D',
      cardBackTrim: '#E6B84C',
      chipMain: '#C93B4B',
      chipStripe: '#FFF6E5',
      gem: '#FF3B6B'
    },
    arcane_tarot: {
      wood: '#463854',
      velvet: '#2C2654',
      brass: '#E0B45A',
      cardStock: '#F7F0DE',
      cardBack: '#263B7A',
      cardBackTrim: '#6CE5FF',
      chipMain: '#2F6FD6',
      chipStripe: '#E0B45A',
      gem: '#00E5FF'
    },
    velvet_parlor: {
      wood: '#663B22',
      velvet: '#7D1E2E',
      brass: '#C99846',
      cardStock: '#FFF8EB',
      cardBack: '#234F3A',
      cardBackTrim: '#D4A24C',
      chipMain: '#2E6F40',
      chipStripe: '#FFF6E5',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.casino_royal;
  const gemHex = resolveHex(accentColor, pal.gem);

  const standW = 0.28 * S;
  const standH = 0.064 * S;
  const standD = 0.21 * S;
  const footH = 0.014 * S;
  const slotBorder = 0.026 * S;
  const slotDepth = standH * 0.56;
  const cardW = 0.124 * S;
  const cardH = 0.188 * S;
  const cardT = 0.0065 * S;
  const zStep = 0.0155 * S;
  const rFan = 0.026 * S;
  const fanPivotY = footH + 0.024 * S;
  const fanPivotZ = -0.006 * S;
  const maxHalfAngle = THREE.MathUtils.degToRad(28 * fanSpread);
  const rChip = 0.030 * S;
  const chipH = 0.009 * S;
  const dieSize = 0.036 * S;
  const rCoin = 0.024 * S;

  const L = strictLayout({
    S, standW, standH, standD, footH, slotBorder, slotDepth,
    cardW, cardH, cardT, zStep, rFan, fanPivotY, fanPivotZ,
    maxHalfAngle, rChip, chipH, dieSize, rCoin, cardCount
  });

  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCard = makeMat('mat_card_stock', 'primary_surface', {
    color: pal.cardStock, roughness: 0.44, metalness: 0.02
  });
  const matChip = makeMat('mat_chip_body', 'secondary_trim', {
    color: pal.chipMain, roughness: 0.38, metalness: 0.04
  });
  const matChipStripe = makeMat('mat_chip_stripe', 'primary_surface', {
    color: pal.chipStripe, roughness: 0.42, metalness: 0.02
  });
  const matDie = makeMat('mat_die_ivory', 'primary_surface', {
    color: '#FFF6E5', roughness: 0.34, metalness: 0.03
  });
  const matGem = makeMat('mat_crest_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.casino_royal;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_card_stock) matByName.mat_card_stock.color.set(p.cardStock);
    if (matByName.mat_chip_body) matByName.mat_chip_body.color.set(p.chipMain);
    if (matByName.mat_chip_stripe) matByName.mat_chip_stripe.color.set(p.chipStripe);
    if (matByName.mat_crest_gem) {
      matByName.mat_crest_gem.color.set(gHex);
      setDayEmissive(matByName.mat_crest_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_crest_gem, gHex, 1.45);
    }
  });

  // ---- Primary: Carved Wooden Card Stand & Velvet Cradle ----
  const standGeo = makeRecessedPanel(
    L.standW, L.standH, L.standD,
    L.slotBorder, L.slotDepth, 0.011 * S,
    { upAxis: '+y' }
  );
  const standMesh = markNamedPart(makeMesh('card_stand_base', standGeo, matWood));
  standMesh.position.set(0, L.footH + L.standH * 0.5, 0);
  animGroup.add(standMesh);
  standGeo.dispose();

  const velvetW = L.standW - L.slotBorder * 2 - 0.012 * S;
  const velvetD = L.standD - L.slotBorder * 2 - 0.012 * S;
  const velvetH = 0.016 * S;
  const velvetGeo = makeRoundedBox(velvetW, velvetH, velvetD, 0.006 * S, 2, 2.3);
  const velvetMesh = markNamedPart(makeMesh('card_stand_velvet', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.footH + (L.standH - L.slotDepth) + velvetH * 0.5 - 0.002 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  // ---- Secondary: Brass Feet, Corner Clasps, Rivets, Front Crest & Rear Plaque ----
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.footH + 0.008 * S, 0.044 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`stand_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.standW * 0.5 - 0.026 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.standD * 0.5 - 0.026 * S));
      animGroup.add(foot);

      const rivet = makeMesh(`stand_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.standW * 0.5 - 0.016 * S), L.footH + L.standH * 0.72, sz * (L.standD * 0.5 + 0.003 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  rivetGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.footH + L.standH * 0.52, L.standD * 0.5 + 0.005 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, 0.014 * S, 0.006 * S, 1, 2.8));
  const bezelMesh = makeMesh('stand_front_bezel', bezelGeo, matBrass);
  corePivot.add(bezelMesh);
  bezelGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const gemMesh = markNamedPart(makeMesh('stand_crest_gem', gemGeo, matGem, false));
  gemMesh.scale.set(1.15, 0.92, 0.65);
  gemMesh.position.set(0, 0, 0.007 * S);
  corePivot.add(gemMesh);
  gemGeo.dispose();

  const rearPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.028 * S, 0.010 * S, 0.004 * S, 1, 2.8));
  const rearPlaque = makeMesh('stand_rear_plaque', rearPlaqueGeo, matBrass);
  rearPlaque.position.set(0, L.footH + L.standH * 0.52, -(L.standD * 0.5 + 0.003 * S));
  animGroup.add(rearPlaque);
  rearPlaqueGeo.dispose();

  // ---- Primary Hero: Fanned Playing Cards with Front & Back Decals ----
  const CARD_SPECS = [
    { rank: '10', suit: 'spade', color: '#1F2430' },
    { rank: 'J', suit: 'club', color: '#1F2430' },
    { rank: 'Q', suit: 'diamond', color: '#C93B4B' },
    { rank: 'A', suit: 'spade', color: '#1F2430' },
    { rank: 'K', suit: 'heart', color: '#C93B4B' },
    { rank: '9', suit: 'heart', color: '#C93B4B' },
    { rank: '8', suit: 'diamond', color: '#C93B4B' }
  ];
  const activeSpecs = L.cardCount === 3
    ? [CARD_SPECS[2], CARD_SPECS[3], CARD_SPECS[4]]
    : L.cardCount === 5
      ? [CARD_SPECS[0], CARD_SPECS[2], CARD_SPECS[3], CARD_SPECS[4], CARD_SPECS[1]]
      : [CARD_SPECS[6], CARD_SPECS[0], CARD_SPECS[2], CARD_SPECS[3], CARD_SPECS[4], CARD_SPECS[1], CARD_SPECS[5]];

  const matCardBackDecal = makeCanvasDecal('mat_card_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.cardStock;
    ctx2d.fillRect(0, 0, w, h);
    const pad = 16;
    ctx2d.fillStyle = pal.cardBack;
    ctx2d.fillRect(pad, pad, w - pad * 2, h - pad * 2);
    ctx2d.strokeStyle = pal.cardBackTrim;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(pad + 10, pad + 10, w - (pad + 10) * 2, h - (pad + 10) * 2);

    ctx2d.strokeStyle = pal.cardBackTrim;
    ctx2d.lineWidth = 3;
    const step = 32;
    for (let y = pad + 26; y < h - pad - 20; y += step) {
      for (let x = pad + 26; x < w - pad - 20; x += step) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, y - 10);
        ctx2d.lineTo(x + 10, y);
        ctx2d.lineTo(x, y + 10);
        ctx2d.lineTo(x - 10, y);
        ctx2d.closePath();
        ctx2d.stroke();
      }
    }
    ctx2d.fillStyle = pal.cardBackTrim;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5 - 38);
    ctx2d.lineTo(w * 0.5 + 28, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.5 + 38);
    ctx2d.lineTo(w * 0.5 - 28, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 384, roughness: 0.42, metalness: 0.08 });

  const drawSuitIcon = (ctx2d, suit, cx, cy, sz, col) => {
    ctx2d.fillStyle = col;
    ctx2d.beginPath();
    if (suit === 'diamond') {
      ctx2d.moveTo(cx, cy - sz);
      ctx2d.lineTo(cx + sz * 0.78, cy);
      ctx2d.lineTo(cx, cy + sz);
      ctx2d.lineTo(cx - sz * 0.78, cy);
      ctx2d.closePath();
      ctx2d.fill();
    } else if (suit === 'heart') {
      ctx2d.moveTo(cx, cy + sz * 0.92);
      ctx2d.bezierCurveTo(cx - sz * 1.15, cy + sz * 0.12, cx - sz * 0.95, cy - sz * 0.95, cx, cy - sz * 0.28);
      ctx2d.bezierCurveTo(cx + sz * 0.95, cy - sz * 0.95, cx + sz * 1.15, cy + sz * 0.12, cx, cy + sz * 0.92);
      ctx2d.fill();
    } else if (suit === 'spade') {
      ctx2d.moveTo(cx, cy - sz * 0.95);
      ctx2d.bezierCurveTo(cx + sz * 1.05, cy - sz * 0.05, cx + sz * 0.95, cy + sz * 0.72, cx, cy + sz * 0.25);
      ctx2d.bezierCurveTo(cx - sz * 0.95, cy + sz * 0.72, cx - sz * 1.05, cy - sz * 0.05, cx, cy - sz * 0.95);
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy + sz * 0.12);
      ctx2d.lineTo(cx + sz * 0.34, cy + sz * 0.92);
      ctx2d.lineTo(cx - sz * 0.34, cy + sz * 0.92);
      ctx2d.closePath();
      ctx2d.fill();
    } else {
      ctx2d.arc(cx, cy - sz * 0.42, sz * 0.38, 0, Math.PI * 2);
      ctx2d.arc(cx - sz * 0.42, cy + sz * 0.12, sz * 0.38, 0, Math.PI * 2);
      ctx2d.arc(cx + sz * 0.42, cy + sz * 0.12, sz * 0.38, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy + sz * 0.05);
      ctx2d.lineTo(cx + sz * 0.30, cy + sz * 0.90);
      ctx2d.lineTo(cx - sz * 0.30, cy + sz * 0.90);
      ctx2d.closePath();
      ctx2d.fill();
    }
  };

  const fanGroup = markNamedPart(mountPivotAtLocal('card_fan_pivot', animGroup, [0, L.fanPivotY, L.fanPivotZ], {
    role: 'prop_fan',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-18, 18] }
  }));

  const cardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardT, 0.004 * S, 2, 2.4);
  for (let i = 0; i < L.cardCount; i++) {
    const spec = activeSpecs[i];
    const u = L.cardCount > 1 ? (i / (L.cardCount - 1)) * 2 - 1 : 0;
    const theta = -u * L.maxHalfAngle;
    const zOff = (i - (L.cardCount - 1) * 0.5) * L.zStep;
    const rCenter = L.rFan + L.cardH * 0.5;

    const cardMesh = markNamedPart(makeMesh(`playing_card_${i + 1}`, cardGeo, matCard));
    cardMesh.position.set(-Math.sin(theta) * rCenter, Math.cos(theta) * rCenter, zOff);
    cardMesh.rotation.z = theta;
    fanGroup.add(cardMesh);

    const isCenterCard = i === Math.floor(L.cardCount * 0.5);
    const matFaceDecal = makeCanvasDecal(`mat_card_face_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.cardStock;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = isCenterCard ? pal.brass : '#D8CEBA';
      ctx2d.lineWidth = isCenterCard ? 8 : 5;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);

      ctx2d.fillStyle = spec.color;
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(spec.rank, 46, 54, 60);
      drawSuitIcon(ctx2d, spec.suit, 46, 106, 20, spec.color);

      ctx2d.save();
      ctx2d.translate(w - 46, h - 54);
      ctx2d.rotate(Math.PI);
      ctx2d.fillText(spec.rank, 0, 0, 60);
      ctx2d.restore();
      drawSuitIcon(ctx2d, spec.suit, w - 46, h - 106, 20, spec.color);

      if (isCenterCard) {
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 62, 0, Math.PI * 2);
        ctx2d.stroke();
      }
      drawSuitIcon(ctx2d, spec.suit, w * 0.5, h * 0.5, isCenterCard ? 50 : 44, spec.color);
    }, { width: 256, height: 384, roughness: 0.40, metalness: 0.04 });

    mountSurfaceDecal(`card_front_decal_${i + 1}`, cardMesh, matFaceDecal, [L.cardW * 0.90, L.cardH * 0.92], {
      face: '+z',
      surfaceOffset: 0.0018 * S,
      clampToHost: true,
      parent: cardMesh
    });
    mountSurfaceDecal(`card_back_decal_${i + 1}`, cardMesh, matCardBackDecal, [L.cardW * 0.90, L.cardH * 0.92], {
      face: '-z',
      surfaceOffset: 0.0018 * S,
      clampToHost: true,
      parent: cardMesh
    });
  }
  cardGeo.dispose();

  // ---- Tertiary: Optional Casino Chip Stack, Die & Brass Dealer Coin ----
  if (hasChipsAndSeal) {
    const chipGeo = makeLatheProfile([
      [0, 0], [L.rChip * 0.92, 0], [L.rChip, L.chipH * 0.22],
      [L.rChip, L.chipH * 0.78], [L.rChip * 0.92, L.chipH],
      [L.rChip * 0.68, L.chipH], [L.rChip * 0.64, L.chipH * 0.86], [0, L.chipH * 0.86]
    ], 18);
    const chipBandGeo = makeLatheProfile([
      [L.rChip * 0.96, L.chipH * 0.28], [L.rChip * 1.03, L.chipH * 0.34],
      [L.rChip * 1.03, L.chipH * 0.66], [L.rChip * 0.96, L.chipH * 0.72]
    ], 18);

    const chipBaseX = -(L.standW * 0.5 - 0.020 * S);
    const chipBaseZ = L.standD * 0.5 + L.rChip + 0.022 * S;
    for (let c = 0; c < 4; c++) {
      const jitterX = (c % 2 === 0 ? 1 : -1) * 0.0025 * S * c;
      const jitterZ = (c === 2 ? -1 : 1) * 0.0020 * S * c;
      const chip = makeMesh(`poker_chip_${c + 1}`, chipGeo, c % 2 === 0 ? matChip : matChipStripe);
      chip.position.set(chipBaseX + jitterX, c * L.chipH, chipBaseZ + jitterZ);
      animGroup.add(chip);

      const band = makeMesh(`poker_chip_band_${c + 1}`, chipBandGeo, c % 2 === 0 ? matChipStripe : matBrass);
      band.position.set(chipBaseX + jitterX, c * L.chipH, chipBaseZ + jitterZ);
      animGroup.add(band);
    }
    chipGeo.dispose();
    chipBandGeo.dispose();

    const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rCoin * 0.92, 0], [L.rCoin, 0.003 * S],
      [L.rCoin, 0.007 * S], [L.rCoin * 0.92, 0.009 * S], [0, 0.009 * S]
    ], 16));
    const coinMesh = markNamedPart(makeMesh('dealer_brass_coin', coinGeo, matBrass));
    coinMesh.position.set(chipBaseX + L.rChip + L.rCoin + 0.016 * S, 0, chipBaseZ + 0.010 * S);
    animGroup.add(coinMesh);
    coinGeo.dispose();

    const dieGeo = makeRoundedBox(L.dieSize, L.dieSize, L.dieSize, 0.006 * S, 2, 2.4);
    const dieMesh = markNamedPart(makeMesh('tabletop_die', dieGeo, matDie));
    const dieX = L.standW * 0.5 - 0.022 * S;
    const dieZ = L.standD * 0.5 + L.dieSize * 0.72 + 0.018 * S;
    dieMesh.position.set(dieX, L.dieSize * 0.5, dieZ);
    dieMesh.rotation.y = 0.42;
    animGroup.add(dieMesh);
    dieGeo.dispose();

    const matDieTop = makeCanvasDecal('mat_die_pips_top', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#C93B4B';
      for (const [px, py] of [[0.28, 0.28], [0.72, 0.28], [0.5, 0.5], [0.28, 0.72], [0.72, 0.72]]) {
        ctx2d.beginPath();
        ctx2d.arc(w * px, h * py, w * 0.095, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }, { width: 128, height: 128, roughness: 0.30, metalness: 0.02 });
    mountSurfaceDecal('die_top_pips', dieMesh, matDieTop, [L.dieSize * 0.82, L.dieSize * 0.82], {
      face: '+y',
      surfaceOffset: 0.0018 * S,
      clampToHost: true,
      parent: dieMesh
    });

    const matDieFront = makeCanvasDecal('mat_die_pips_front', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#1F2430';
      for (const [px, py] of [[0.28, 0.28], [0.5, 0.5], [0.72, 0.72]]) {
        ctx2d.beginPath();
        ctx2d.arc(w * px, h * py, w * 0.095, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }, { width: 128, height: 128, roughness: 0.30, metalness: 0.02 });
    mountSurfaceDecal('die_front_pips', dieMesh, matDieFront, [L.dieSize * 0.82, L.dieSize * 0.82], {
      face: '+z',
      surfaceOffset: 0.0018 * S,
      clampToHost: true,
      parent: dieMesh
    });
  }

  addSocket('pickup_center', animGroup, [0, L.footH + L.standH + L.cardH * 0.42, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_card_fan_main',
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