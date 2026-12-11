// Asset: card_mantis_statue | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi praying mantis tabletop statue on a stepped altar plinth with optional tarot card backdrop.
// Hardware: handheld_showcase rig | core_pivot energy gem | pickup_center socket | auto-bottom alignment.

export const meta = {
  id: 'card_mantis_statue',
  name: 'Card Mantis Statue',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tabletop_figurine', 'customizable_colorway'],
  sceneTags: ['boardgame', 'card', 'mantis', 'statue', 'figurine', 'totem', 'tarot', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab and display anchor for boardgame placement or hand pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'jade_arcana',
      options: ['jade_arcana', 'ivory_gilded', 'obsidian_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    statueHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.60,
      step: 0.04
    },
    hasCardBackdrop: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Jade Arcana Mantis',
      values: { colorway: 'jade_arcana', accentColor: '', statueHeight: 0.48, hasCardBackdrop: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ivory Totem',
      values: { colorway: 'ivory_gilded', accentColor: '', statueHeight: 0.36, hasCardBackdrop: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Obsidian Idol',
      values: { colorway: 'obsidian_crimson', accentColor: '', statueHeight: 0.60, hasCardBackdrop: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Luminous Arcane Statue',
      values: { colorway: 'obsidian_crimson', accentColor: '#00E5FF', statueHeight: 0.52, hasCardBackdrop: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Freestanding Jade Mantis',
      values: { colorway: 'jade_arcana', accentColor: '#FF9E2C', statueHeight: 0.44, hasCardBackdrop: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'obsidian_dice_tower',
    'tarot_card_deck_box',
    'gilded_chess_knight_piece',
    'velvet_token_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['jade_arcana', 'ivory_gilded', 'obsidian_crimson'], 'jade_arcana');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const statueHeight = clamp(options.statueHeight, 0.36, 0.60, 0.48);
  const hasCardBackdrop = options.hasCardBackdrop !== undefined ? Boolean(options.hasCardBackdrop) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, statueHeight, hasCardBackdrop, nightMode, scale: scaleVal
  });

  const rarityMap = { jade_arcana: 'epic', ivory_gilded: 'rare', obsidian_crimson: 'legendary' };
  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'loot_pickup',
    sceneTags: meta.sceneTags,
    rarity: rarityMap[colorway] || 'epic'
  });

  const PALETTES = {
    jade_arcana: {
      mantis: '#3B8C5A',
      wing: '#2E6F40',
      stone: '#7A828E',
      wood: '#6E4726',
      brass: '#D4A24C',
      card: '#F2E8D5',
      eye: '#1D242B',
      gem: '#00E5FF',
      seal: '#C93B4B'
    },
    ivory_gilded: {
      mantis: '#EDE3D0',
      wing: '#D9CBB0',
      stone: '#6B727E',
      wood: '#8B5A32',
      brass: '#E2B44F',
      card: '#FAF4E8',
      eye: '#262C36',
      gem: '#FF9E2C',
      seal: '#2F6FD6'
    },
    obsidian_crimson: {
      mantis: '#353C47',
      wing: '#262B34',
      stone: '#525964',
      wood: '#4A3122',
      brass: '#D49B42',
      card: '#2A2F3A',
      eye: '#14171D',
      gem: '#FF3B6B',
      seal: '#D4A24C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.jade_arcana;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const unit = (statueHeight * S) / 0.48;
  const woodH = 0.036 * unit;
  const woodW = 0.240 * unit;
  const woodD = 0.200 * unit;
  const collarH = 0.018 * unit;
  const collarW = 0.214 * unit;
  const collarD = 0.176 * unit;
  const stoneH = 0.048 * unit;
  const stoneW = 0.190 * unit;
  const stoneD = 0.154 * unit;
  const plinthTopY = woodH + collarH + stoneH;
  const cardW = 0.216 * unit;
  const cardH = 0.352 * unit;
  const cardD = 0.020 * unit;
  const cardZ = -0.056 * unit;

  const L = strictLayout({
    S, unit, woodH, woodW, woodD, collarH, collarW, collarD,
    stoneH, stoneW, stoneD, plinthTopY, cardW, cardH, cardD, cardZ,
    hasCardBackdrop
  });

  const matMantis = makeMat('mat_mantis_body', 'primary_surface', {
    color: pal.mantis, roughness: 0.44, metalness: 0.06, weathering: 'subtle'
  });
  const matWing = makeMat('mat_mantis_wing', 'secondary_trim', {
    color: pal.wing, roughness: 0.52, metalness: 0.05, microKind: 'scales'
  });
  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: 'subtle'
  });
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02
  });
  const matBrass = makeMat('mat_statue_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCard = makeMat('mat_card_slab', 'cloth_accent', {
    color: pal.card, roughness: 0.70, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matEye = makeMat('mat_mantis_eye', 'glass_clear', {
    color: pal.eye, roughness: 0.10, metalness: 0.22, hdrClearcoat: 0.9, hdrClearcoatRoughness: 0.08
  });
  const matSeal = makeMat('mat_wax_seal', 'organic_skin', {
    color: pal.seal, roughness: 0.46, metalness: 0.04
  });
  const matGem = makeMat('mat_mantis_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.jade_arcana;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_mantis_body) matByName.mat_mantis_body.color.set(p.mantis);
    if (matByName.mat_mantis_wing) matByName.mat_mantis_wing.color.set(p.wing);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_statue_brass) matByName.mat_statue_brass.color.set(p.brass);
    if (matByName.mat_card_slab) matByName.mat_card_slab.color.set(p.card);
    if (matByName.mat_mantis_eye) matByName.mat_mantis_eye.color.set(p.eye);
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.seal);
    if (matByName.mat_mantis_gem) {
      matByName.mat_mantis_gem.color.set(gHex);
      setDayEmissive(matByName.mat_mantis_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_mantis_gem, gHex, 1.45);
    }
  });

  // 1. Stepped Altar Plinth
  const woodGeo = makeRoundedBox(L.woodW, L.woodH, L.woodD, 0.011 * L.unit, { segments: 2, smoothness: 2.4 });
  const woodMesh = markNamedPart(makeMesh('plinth_wood_base', woodGeo, matWood));
  woodMesh.position.set(0, L.woodH * 0.5, 0);
  animGroup.add(woodMesh);
  woodGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH + 0.004 * L.unit, L.collarD, 0.007 * L.unit, { segments: 2, smoothness: 2.5 }));
  const collarMesh = markNamedPart(makeMesh('plinth_brass_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.woodH + L.collarH * 0.5 - 0.002 * L.unit, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const stoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stoneW, L.stoneH + 0.004 * L.unit, L.stoneD, 0.010 * L.unit, { segments: 2, smoothness: 2.4, taper: 0.94 }));
  const stoneMesh = markNamedPart(makeMesh('plinth_stone_altar', stoneGeo, matStone));
  stoneMesh.position.set(0, L.woodH + L.collarH + L.stoneH * 0.5 - 0.002 * L.unit, 0);
  animGroup.add(stoneMesh);
  stoneGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.008 * L.unit, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stud = makeMesh(`plinth_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      stud.position.set(sx * (L.woodW * 0.5 - 0.020 * L.unit), L.woodH + 0.002 * L.unit, sz * (L.woodD * 0.5 - 0.020 * L.unit));
      animGroup.add(stud);
    }
  }
  rivetGeo.dispose();

  // Asymmetric wax card-seal token on front-left ledge
  const sealGeo = makeLatheProfile([
    [0, 0], [0.018 * L.unit, 0], [0.020 * L.unit, 0.006 * L.unit],
    [0.015 * L.unit, 0.011 * L.unit], [0, 0.010 * L.unit]
  ], 14);
  const sealMesh = markNamedPart(makeMesh('plinth_wax_seal', sealGeo, matSeal));
  sealMesh.position.set(-0.088 * L.unit, L.woodH - 0.002 * L.unit, 0.072 * L.unit);
  sealMesh.rotation.y = 0.25;
  animGroup.add(sealMesh);
  sealGeo.dispose();

  // 2. Pedestal Energy Core Pivot & Bezel
  const coreY = L.woodH + L.collarH + L.stoneH * 0.52;
  const coreZ = L.stoneD * 0.5 + 0.004 * L.unit;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, coreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.024 * L.unit], [0.020 * L.unit, 0], [0, -0.024 * L.unit], [-0.020 * L.unit, 0]],
    0.010 * L.unit, 0.003 * L.unit, { axis: 'z', cornerRadius: 0.004 * L.unit, bevelSegments: 1 }
  ));
  const bezelMesh = makeMesh('core_brass_bezel', bezelGeo, matBrass);
  bezelMesh.position.set(0, 0, -0.002 * L.unit);
  corePivot.add(bezelMesh);
  bezelGeo.dispose();

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * L.unit, 0)));
  const coreGemMesh = markNamedPart(makeMesh('core_suit_gem', coreGemGeo, matGem, false));
  coreGemMesh.scale.set(0.88, 1.25, 0.58);
  coreGemMesh.position.set(0, 0, 0.006 * L.unit);
  corePivot.add(coreGemMesh);
  coreGemGeo.dispose();

  // 3. Optional Standing Tarot Card Backdrop
  if (L.hasCardBackdrop) {
    const cardCenterY = L.plinthTopY - 0.018 * L.unit + L.cardH * 0.5;
    const cardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.009 * L.unit, { segments: 2, smoothness: 2.4 });
    const cardMesh = markNamedPart(makeMesh('tarot_card_slab', cardGeo, matCard));
    cardMesh.position.set(0, cardCenterY, L.cardZ);
    animGroup.add(cardMesh);
    cardGeo.dispose();

    const frameBarTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW + 0.012 * L.unit, 0.016 * L.unit, L.cardD + 0.008 * L.unit, 0.004 * L.unit, 1, 2.8));
    const frameBarTop = makeMesh('card_top_trim', frameBarTopGeo, matBrass);
    frameBarTop.position.set(0, L.plinthTopY - 0.018 * L.unit + L.cardH - 0.004 * L.unit, L.cardZ);
    animGroup.add(frameBarTop);
    frameBarTopGeo.dispose();

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * L.unit, 0.032 * L.unit, L.cardD + 0.010 * L.unit, 0.005 * L.unit, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const cap = makeMesh(`card_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerGeo, matBrass);
        cap.position.set(
          sx * (L.cardW * 0.5 - 0.010 * L.unit),
          cardCenterY + sy * (L.cardH * 0.5 - 0.012 * L.unit),
          L.cardZ
        );
        animGroup.add(cap);
      }
    }
    cornerGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.030 * L.unit], [0.022 * L.unit, 0.006 * L.unit], [0, -0.014 * L.unit], [-0.022 * L.unit, 0.006 * L.unit]],
      0.014 * L.unit, 0.003 * L.unit, { axis: 'z', cornerRadius: 0.003 * L.unit, bevelSegments: 1 }
    ));
    const finialMesh = markNamedPart(makeMesh('card_top_finial', finialGeo, matBrass));
    finialMesh.position.set(0, L.plinthTopY - 0.018 * L.unit + L.cardH + 0.014 * L.unit, L.cardZ);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * L.unit, 0)));
    const finialGem = makeMesh('card_finial_gem', finialGemGeo, matGem, false);
    finialGem.scale.set(0.85, 1.25, 0.65);
    finialGem.position.set(0, L.plinthTopY - 0.018 * L.unit + L.cardH + 0.018 * L.unit, L.cardZ + 0.008 * L.unit);
    animGroup.add(finialGem);
    finialGemGeo.dispose();

    const matCardFront = makeCanvasDecal('mat_card_front_decal', (ctx2d, w, h) => {
      const isDark = colorway === 'obsidian_crimson';
      ctx2d.fillStyle = isDark ? '#232833' : '#F4EBDA';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(32, 32, w - 64, h - 64);

      // Radiant arcana sunburst behind mantis
      ctx2d.save();
      ctx2d.translate(w * 0.5, h * 0.46);
      ctx2d.strokeStyle = isDark ? 'rgba(212,162,76,0.45)' : 'rgba(184,132,48,0.38)';
      ctx2d.lineWidth = 3;
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.moveTo(Math.cos(a) * 38, Math.sin(a) * 38);
        ctx2d.lineTo(Math.cos(a) * 140, Math.sin(a) * 140);
        ctx2d.stroke();
      }
      ctx2d.beginPath();
      ctx2d.arc(0, 0, 96, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.restore();

      // Corner diamond pips
      ctx2d.fillStyle = '#D4A24C';
      for (const [px, py] of [[58, 68], [w - 58, 68], [58, h - 68], [w - 58, h - 68]]) {
        ctx2d.beginPath();
        ctx2d.moveTo(px, py - 16);
        ctx2d.lineTo(px + 12, py);
        ctx2d.lineTo(px, py + 16);
        ctx2d.lineTo(px - 12, py);
        ctx2d.closePath();
        ctx2d.fill();
      }

      ctx2d.fillStyle = isDark ? '#F2D28B' : '#4A331C';
      ctx2d.font = 'bold 28px serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('IX · MANTIS', w * 0.5, 84, w - 160);
      ctx2d.font = 'bold 24px serif';
      ctx2d.fillText('ARCANA', w * 0.5, h - 56, w - 160);
    }, { width: 320, height: 512, roughness: 0.62, metalness: 0.14 });

    mountSurfaceDecal('card_front_artwork', cardMesh, matCardFront, [L.cardW * 0.86, L.cardH * 0.86], {
      face: '+z',
      surfaceOffset: 0.0045 * L.unit,
      parent: animGroup
    });

    const matCardBack = makeCanvasDecal('mat_card_back_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2A3342';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(36, 36, w - 72, h - 72);
      ctx2d.translate(w * 0.5, h * 0.5);
      ctx2d.beginPath();
      ctx2d.moveTo(0, -140);
      ctx2d.lineTo(90, 0);
      ctx2d.lineTo(0, 140);
      ctx2d.lineTo(-90, 0);
      ctx2d.closePath();
      ctx2d.stroke();
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.arc(0, 0, 22, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 320, height: 512, roughness: 0.58, metalness: 0.18 });

    mountSurfaceDecal('card_back_artwork', cardMesh, matCardBack, [L.cardW * 0.86, L.cardH * 0.86], {
      face: '-z',
      surfaceOffset: 0.0045 * L.unit,
      parent: animGroup
    });
  }

  // 4. Sculpted Praying Mantis Figurine (Abdomen, Wings, Prothorax, Head, Raptorial Scythes, 4 Walking Legs)
  const hubY = L.plinthTopY + 0.094 * L.unit;

  // Abdomen curving upward and slightly aft (clears card slab face at z = -0.046 * unit)
  const abdPts = [
    [0, hubY - 0.004 * L.unit, 0.002 * L.unit],
    [0, hubY + 0.012 * L.unit, -0.016 * L.unit],
    [0, hubY + 0.042 * L.unit, -0.028 * L.unit],
    [0, hubY + 0.072 * L.unit, -0.032 * L.unit]
  ];
  const abdGeo = makeTaperedTube(abdPts, [0.017 * L.unit, 0.030 * L.unit, 0.024 * L.unit, 0.007 * L.unit], 14, 12, {
    aspect: 0.78, normalHint: [0, 1, 0]
  });
  animGroup.add(markNamedPart(makeMesh('mantis_abdomen', abdGeo, matMantis)));
  abdGeo.dispose();

  // Carved brass accent rings on abdomen
  const abdBandGeo = makeLatheProfile([
    [0.022 * L.unit, -0.004 * L.unit], [0.027 * L.unit, -0.002 * L.unit],
    [0.027 * L.unit, 0.002 * L.unit], [0.022 * L.unit, 0.004 * L.unit]
  ], 14);
  for (const [bi, by, bz, bs, brx] of [
    [1, hubY + 0.018 * L.unit, -0.019 * L.unit, 1.05, 0.52],
    [2, hubY + 0.042 * L.unit, -0.028 * L.unit, 0.88, 0.25]
  ]) {
    const band = makeMesh(`mantis_abdomen_band_${bi}`, abdBandGeo, matBrass);
    band.position.set(0, by, bz);
    band.scale.set(bs, 1.0, bs * 0.82);
    band.rotation.x = brx;
    animGroup.add(band);
  }
  abdBandGeo.dispose();

  // Folded leaf-shaped wing elytra flanking the abdomen
  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0], [0.022 * L.unit, 0.022 * L.unit], [0.026 * L.unit, 0.068 * L.unit],
    [0.010 * L.unit, 0.106 * L.unit], [-0.004 * L.unit, 0.084 * L.unit], [-0.008 * L.unit, 0.030 * L.unit]
  ], 0.009 * L.unit, 0.003 * L.unit, { axis: 'z', cornerRadius: 0.005 * L.unit, bevelSegments: 1 }));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const wing = markNamedPart(makeMesh(`mantis_wing_${side}`, wingGeo, matWing));
    wing.position.set(sx * 0.018 * L.unit, hubY + 0.006 * L.unit, -0.008 * L.unit);
    wing.rotation.set(-0.46, sx * 0.34, -sx * 0.18);
    animGroup.add(wing);
  }
  wingGeo.dispose();

  // Upright sculpted prothorax (mantis torso/neck)
  const thoraxPts = [
    [0, hubY - 0.004 * L.unit, 0.002 * L.unit],
    [0, hubY + 0.048 * L.unit, 0.016 * L.unit],
    [0, hubY + 0.100 * L.unit, 0.028 * L.unit],
    [0, hubY + 0.142 * L.unit, 0.036 * L.unit]
  ];
  const thoraxGeo = makeTaperedTube(thoraxPts, [0.018 * L.unit, 0.015 * L.unit, 0.020 * L.unit, 0.013 * L.unit], 14, 12, {
    aspect: 1.12, normalHint: [0, 0, 1]
  });
  animGroup.add(markNamedPart(makeMesh('mantis_prothorax', thoraxGeo, matMantis)));
  thoraxGeo.dispose();

  // Ceremonial brass chest gorget collar
  const gorgetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.015 * L.unit, -0.008 * L.unit], [0.024 * L.unit, -0.005 * L.unit],
    [0.025 * L.unit, 0.005 * L.unit], [0.016 * L.unit, 0.008 * L.unit]
  ], 14));
  const gorget = makeMesh('mantis_chest_collar', gorgetGeo, matBrass);
  gorget.position.set(0, hubY + 0.094 * L.unit, 0.026 * L.unit);
  gorget.rotation.x = 0.24;
  animGroup.add(gorget);
  gorgetGeo.dispose();

  // Triangular stylized mantis head + glossy compound eyes + antennae
  const headGroup = new THREE.Group();
  headGroup.name = 'mantis_head_group';
  headGroup.position.set(0, hubY + 0.152 * L.unit, 0.042 * L.unit);
  headGroup.rotation.set(0.24, -0.06, 0);
  animGroup.add(headGroup);

  const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.034 * L.unit, 0.020 * L.unit],
    [0, 0.028 * L.unit],
    [0.034 * L.unit, 0.020 * L.unit],
    [0.024 * L.unit, -0.010 * L.unit],
    [0, -0.030 * L.unit],
    [-0.024 * L.unit, -0.010 * L.unit]
  ], 0.026 * L.unit, 0.008 * L.unit, { axis: 'z', cornerRadius: 0.007 * L.unit, bevelSegments: 2 }));
  headGroup.add(markNamedPart(makeMesh('mantis_head', headGeo, matMantis)));
  headGeo.dispose();

  const eyeGeo = new THREE.SphereGeometry(0.017 * L.unit, 12, 10);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const eye = markNamedPart(makeMesh(`mantis_eye_${side}`, eyeGeo, matEye));
    eye.position.set(sx * 0.032 * L.unit, 0.012 * L.unit, 0.004 * L.unit);
    eye.scale.set(0.95, 1.18, 1.05);
    headGroup.add(eye);
  }
  eyeGeo.dispose();

  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.022 * L.unit], [0.009 * L.unit, 0], [0, -0.008 * L.unit], [-0.009 * L.unit, 0]],
    0.008 * L.unit, 0.002 * L.unit, { axis: 'z', cornerRadius: 0.002 * L.unit, bevelSegments: 1 }
  ));
  const crestMesh = makeMesh('mantis_brow_crest', crestGeo, matBrass);
  crestMesh.position.set(0, 0.016 * L.unit, 0.014 * L.unit);
  headGroup.add(crestMesh);
  crestGeo.dispose();

  for (const [side, sx, sway] of [['l', 1, 0.004], ['r', -1, -0.002]]) {
    const antPts = [
      [sx * 0.010 * L.unit, 0.022 * L.unit, 0.006 * L.unit],
      [sx * 0.022 * L.unit, 0.056 * L.unit, 0.004 * L.unit],
      [sx * (0.044 + sway) * L.unit, 0.084 * L.unit, -0.016 * L.unit]
    ];
    const antGeo = makeTaperedTube(antPts, [0.0038 * L.unit, 0.0028 * L.unit, 0.0014 * L.unit], 10, 6);
    headGroup.add(makeMesh(`mantis_antenna_${side}`, antGeo, matBrass));
    antGeo.dispose();
  }

  // Raptorial Forelegs (Signature praying-mantis scythe arms with subtle hero asymmetry)
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0], [0.015 * L.unit, 0.014 * L.unit], [0.020 * L.unit, 0.056 * L.unit],
    [0.008 * L.unit, 0.088 * L.unit], [-0.006 * L.unit, 0.068 * L.unit],
    [-0.002 * L.unit, 0.044 * L.unit], [-0.008 * L.unit, 0.022 * L.unit]
  ], 0.010 * L.unit, 0.003 * L.unit, { axis: 'x', cornerRadius: 0.003 * L.unit, bevelSegments: 1 }));

  for (const [side, sx, liftY, fwdZ, tiltX] of [
    ['l', 1, 0.010, 0.000, -0.35],
    ['r', -1, 0.000, 0.006, -0.18]
  ]) {
    const armPts = [
      [sx * 0.016 * L.unit, hubY + 0.114 * L.unit, 0.028 * L.unit],
      [sx * 0.036 * L.unit, hubY + (0.078 + liftY) * L.unit, (0.050 + fwdZ) * L.unit],
      [sx * 0.042 * L.unit, hubY + (0.054 + liftY) * L.unit, (0.066 + fwdZ) * L.unit]
    ];
    const armGeo = makeTaperedTube(armPts, [0.011 * L.unit, 0.013 * L.unit, 0.011 * L.unit], 10, 8);
    animGroup.add(markNamedPart(makeMesh(`mantis_forearm_${side}`, armGeo, matMantis)));
    armGeo.dispose();

    const scythe = markNamedPart(makeMesh(`mantis_scythe_${side}`, bladeGeo, matBrass));
    scythe.position.set(sx * 0.042 * L.unit, hubY + (0.052 + liftY) * L.unit, (0.066 + fwdZ) * L.unit);
    scythe.rotation.set(tiltX, -sx * 0.24, sx * 0.14);
    animGroup.add(scythe);
  }
  bladeGeo.dispose();

  // Four Walking Legs anchored solidly from body hub down into stone plinth top
  const footGeo = makeRoundedBox(0.022 * L.unit, 0.010 * L.unit, 0.026 * L.unit, 0.004 * L.unit, 1, 2.5);
  const legDefs = [
    ['mid_l', 1, [0.014, hubY + 0.006 * L.unit, 0.008], [0.058, hubY + 0.030 * L.unit, 0.028], [0.068, L.plinthTopY - 0.004 * L.unit, 0.046]],
    ['mid_r', -1, [-0.014, hubY + 0.006 * L.unit, 0.008], [-0.058, hubY + 0.030 * L.unit, 0.028], [-0.068, L.plinthTopY - 0.004 * L.unit, 0.046]],
    ['hind_l', 1, [0.015, hubY + 0.002 * L.unit, -0.010], [0.066, hubY + 0.040 * L.unit, -0.016], [0.072, L.plinthTopY - 0.004 * L.unit, -0.024]],
    ['hind_r', -1, [-0.015, hubY + 0.002 * L.unit, -0.010], [-0.066, hubY + 0.040 * L.unit, -0.016], [-0.072, L.plinthTopY - 0.004 * L.unit, -0.024]]
  ];
  for (const [tag, sx, p0, p1, p2] of legDefs) {
    const legPts = [
      [p0[0] * L.unit, p0[1], p0[2] * L.unit],
      [p1[0] * L.unit, p1[1], p1[2] * L.unit],
      [p2[0] * L.unit, p2[1], p2[2] * L.unit]
    ];
    const legGeo = makeTaperedTube(legPts, [0.009 * L.unit, 0.0075 * L.unit, 0.006 * L.unit], 12, 8);
    animGroup.add(makeMesh(`mantis_leg_${tag}`, legGeo, matMantis));
    legGeo.dispose();

    const foot = makeMesh(`mantis_foot_${tag}`, footGeo, matWing);
    foot.position.set(p2[0] * L.unit, L.plinthTopY + 0.003 * L.unit, p2[2] * L.unit);
    foot.rotation.y = sx * 0.25;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 5. Sockets & Analytical Colliders
  addSocket('pickup_center', animGroup, [0, L.plinthTopY + 0.14 * L.unit, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider([woodMesh, collarMesh, stoneMesh], {
    name: 'col_statue_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_statue_bounds',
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