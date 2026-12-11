// Asset: vintage_wine_bottle | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi

export const meta = {
  id: 'vintage_wine_bottle',
  name: 'Vintage Wine Bottle',
  pack: 'food_pack',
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
  affordances: ['collectible_pickup', 'consumable_beverage', 'customizable_colorway'],
  sceneTags: ['wine', 'bottle', 'drink', 'beverage', 'food', 'tavern', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of wine bottle body for pickup or hand-held attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bordeaux_red',
      options: ['bordeaux_red', 'chardonnay_gold', 'rose_blush']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.35,
      max: 0.90,
      step: 0.05
    },
    bottleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.42,
      max: 0.62,
      step: 0.02
    },
    hasWaxSealAndFoil: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Château Bordeaux Reserve',
      values: {
        colorway: 'bordeaux_red', accentColor: '', fillRatio: 0.78,
        bottleHeight: 0.52, hasWaxSealAndFoil: true, nightMode: false, scale: 1.0
      }
    },
    compact_min: {
      label: 'Half-Poured Rosé Table Bottle',
      values: {
        colorway: 'rose_blush', accentColor: '', fillRatio: 0.45,
        bottleHeight: 0.42, hasWaxSealAndFoil: false, nightMode: false, scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Magnum Chardonnay',
      values: {
        colorway: 'chardonnay_gold', accentColor: '', fillRatio: 0.88,
        bottleHeight: 0.62, hasWaxSealAndFoil: true, nightMode: false, scale: 1.20
      }
    },
    night_or_state: {
      label: 'Candlelit Cellar Vintage',
      values: {
        colorway: 'bordeaux_red', accentColor: '#FF9E2C', fillRatio: 0.80,
        bottleHeight: 0.54, hasWaxSealAndFoil: true, nightMode: true, scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Uncapped Estate White',
      values: {
        colorway: 'chardonnay_gold', accentColor: '#C93B4B', fillRatio: 0.60,
        bottleHeight: 0.48, hasWaxSealAndFoil: false, nightMode: false, scale: 1.05
      }
    }
  },
  relatedAssets: [
    'crystal_wine_goblet',
    'oak_cheese_platter',
    'rustic_bread_loaf',
    'wooden_wine_barrel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeSmoothBlob, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bordeaux_red', 'chardonnay_gold', 'rose_blush'], 'bordeaux_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillRatio = clamp(options.fillRatio, 0.35, 0.90, 0.78);
  const bottleHeight = clamp(options.bottleHeight, 0.42, 0.62, 0.52);
  const hasWaxSealAndFoil = options.hasWaxSealAndFoil !== undefined ? Boolean(options.hasWaxSealAndFoil) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, fillRatio, bottleHeight, hasWaxSealAndFoil, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    bordeaux_red: {
      glass: '#2D4F36', liquid: '#6E1423', meniscus: '#A41E34',
      foil: '#8C1D2C', wax: '#B02337', brass: '#D4A24C', cork: '#9C6B3F',
      labelBg: '#FFF5E1', labelInk: '#3A1F18', labelAccent: '#8C1D2C', glow: '#FF9E2C'
    },
    chardonnay_gold: {
      glass: '#5B7D4C', liquid: '#D9A73E', meniscus: '#F4CE6A',
      foil: '#C89B3C', wax: '#C48A2B', brass: '#DFB357', cork: '#A6784B',
      labelBg: '#FCF7E8', labelInk: '#2F3326', labelAccent: '#B58428', glow: '#FFD166'
    },
    rose_blush: {
      glass: '#E2F0E8', liquid: '#E27D84', meniscus: '#F7A4AA',
      foil: '#D88C9A', wax: '#C95A6E', brass: '#D4A24C', cork: '#A8794E',
      labelBg: '#FFF8F4', labelInk: '#4A262D', labelAccent: '#C95A6E', glow: '#FF8A80'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.bordeaux_red;
  const waxHex = resolveHex(accentColor, pal.wax);
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalH = bottleHeight * S;
  const rBody = totalH * 0.195;
  const rNeck = rBody * 0.34;
  const rLip = rNeck * 1.24;
  const bodyCylH = totalH * 0.50;
  const shoulderTopY = totalH * 0.72;
  const lipY = totalH * 0.93;
  const corkTopY = totalH;
  const labelW = rBody * 1.32;
  const labelH = bodyCylH * 0.62;
  const labelCenterY = bodyCylH * 0.52;
  const labelOffsetY = labelCenterY - lipY * 0.5;

  const L = strictLayout({
    S, totalH, rBody, rNeck, rLip, bodyCylH, shoulderTopY, lipY, corkTopY,
    labelW, labelH, labelCenterY, labelOffsetY
  });

  const evalOuterR = (y) => {
    if (y <= 0.014 * S) return L.rBody * 0.90;
    if (y <= L.bodyCylH) {
      const u = (y - 0.014 * S) / Math.max(0.001, L.bodyCylH - 0.014 * S);
      return L.rBody * (0.96 + 0.04 * Math.sin(u * Math.PI));
    }
    if (y <= L.shoulderTopY) {
      const u = (y - L.bodyCylH) / Math.max(0.001, L.shoulderTopY - L.bodyCylH);
      const s = u * u * (3 - 2 * u);
      return L.rBody * 0.96 * (1 - s) + L.rNeck * s;
    }
    return L.rNeck;
  };

  const matGlass = makeMat('mat_wine_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
  });
  const matHeel = makeMat('mat_wine_heel', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.14
  });
  const matLiquid = makeMat('mat_wine_liquid', 'primary_surface', {
    color: pal.liquid, roughness: 0.14, metalness: 0.06
  });
  const matMeniscus = makeMat('mat_wine_meniscus', 'primary_surface', {
    color: pal.meniscus, roughness: 0.10, metalness: 0.08
  });
  const matCork = makeMat('mat_wine_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork'
  });
  const matFoil = makeMat('mat_wine_foil', 'metal_hardware', {
    color: pal.foil, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_wine_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWax = makeMat('mat_wine_wax', 'secondary_trim', {
    color: waxHex, roughness: 0.42, metalness: 0.04
  });
  const matTwine = makeMat('mat_wine_twine', 'cloth_accent', {
    color: '#B59467', roughness: 0.84, metalness: 0.0, microKind: 'woven_basket'
  });
  const matPaper = makeMat('mat_wine_tag_paper', 'cloth_accent', {
    color: '#F5E8CE', roughness: 0.78, metalness: 0.0
  });
  const matSealCrest = makeMat('mat_wine_seal_crest', 'emissive_core', {
    color: glowHex, roughness: 0.22, metalness: 0.30,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.06,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bordeaux_red;
    const wHex = rHex(applied.accentColor, p.wax);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_wine_glass) matByName.mat_wine_glass.color.set(p.glass);
    if (matByName.mat_wine_heel) matByName.mat_wine_heel.color.set(p.glass);
    if (matByName.mat_wine_liquid) matByName.mat_wine_liquid.color.set(p.liquid);
    if (matByName.mat_wine_meniscus) matByName.mat_wine_meniscus.color.set(p.meniscus);
    if (matByName.mat_wine_foil) matByName.mat_wine_foil.color.set(p.foil);
    if (matByName.mat_wine_brass) matByName.mat_wine_brass.color.set(p.brass);
    if (matByName.mat_wine_cork) matByName.mat_wine_cork.color.set(p.cork);
    if (matByName.mat_wine_wax) matByName.mat_wine_wax.color.set(wHex);
    if (matByName.mat_wine_seal_crest) {
      matByName.mat_wine_seal_crest.color.set(gHex);
      setDayEmissive(matByName.mat_wine_seal_crest, gHex, 0.06);
      setNightEmissive(matByName.mat_wine_seal_crest, gHex, 1.15);
    }
  });

  const glassPairs = [
    [0, 0.012 * S],
    [L.rBody * 0.52, 0.006 * S],
    [L.rBody * 0.86, 0],
    [L.rBody * 0.96, 0.014 * S],
    [L.rBody * 0.99, L.bodyCylH * 0.35],
    [L.rBody, L.bodyCylH * 0.65],
    [L.rBody * 0.96, L.bodyCylH],
    [L.rBody * 0.84, L.bodyCylH + (L.shoulderTopY - L.bodyCylH) * 0.35],
    [L.rBody * 0.56, L.bodyCylH + (L.shoulderTopY - L.bodyCylH) * 0.72],
    [L.rNeck, L.shoulderTopY],
    [L.rNeck, L.lipY - 0.022 * S],
    [L.rLip, L.lipY - 0.014 * S],
    [L.rLip, L.lipY],
    [L.rNeck * 0.78, L.lipY],
    [L.rNeck * 0.78, L.shoulderTopY],
    [0, L.shoulderTopY]
  ];
  const glassGeo = makeLatheProfile(glassPairs, 22);
  const glassMesh = markNamedPart(makeMesh('wine_outer_glass', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const heelGeo = makeLatheProfile([
    [0, 0.010 * S],
    [L.rBody * 0.55, 0.004 * S],
    [L.rBody * 0.86, 0],
    [L.rBody * 0.93, 0.016 * S],
    [L.rBody * 0.84, 0.020 * S],
    [0, 0.018 * S]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('wine_base_punt', heelGeo, matHeel)));
  heelGeo.dispose();

  const pipGeo = new THREE.SphereGeometry(0.006 * S, 6, 6);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI * 0.5 + Math.PI * 0.25;
    const pip = makeMesh(`wine_heel_pip_${i + 1}`, pipGeo, matHeel);
    pip.position.set(Math.cos(a) * L.rBody * 0.93, 0.012 * S, Math.sin(a) * L.rBody * 0.93);
    animGroup.add(pip);
  }
  pipGeo.dispose();

  const liqBotY = 0.024 * S;
  const liqTopY = liqBotY + (L.shoulderTopY - liqBotY - 0.014 * S) * fillRatio;
  const liqPairs = [[0, liqBotY]];
  const liqSteps = 7;
  for (let i = 0; i <= liqSteps; i++) {
    const y = liqBotY + (i / liqSteps) * (liqTopY - liqBotY);
    const r = Math.max(0.012 * S, evalOuterR(y) - 0.011 * S);
    liqPairs.push([r, y]);
  }
  liqPairs.push([0, liqTopY - 0.004 * S]);
  const liqGeo = makeLatheProfile(liqPairs, 20);
  animGroup.add(markNamedPart(makeMesh('wine_inner_liquid', liqGeo, matLiquid, false)));
  liqGeo.dispose();

  const rMeniscus = Math.max(0.014 * S, evalOuterR(liqTopY) - 0.012 * S);
  const meniscusGeo = makeLatheProfile([
    [rMeniscus * 0.72, liqTopY - 0.002 * S],
    [rMeniscus, liqTopY + 0.003 * S],
    [rMeniscus, liqTopY - 0.004 * S],
    [rMeniscus * 0.72, liqTopY - 0.005 * S]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('wine_meniscus_ring', meniscusGeo, matMeniscus, false)));
  meniscusGeo.dispose();

  const corkGeo = makeLatheProfile([
    [0, L.lipY - 0.048 * S],
    [L.rNeck * 0.72, L.lipY - 0.048 * S],
    [L.rNeck * 0.76, L.lipY],
    [L.rNeck * 0.86, L.corkTopY - 0.010 * S],
    [L.rNeck * 0.78, L.corkTopY],
    [0, L.corkTopY]
  ], 14);
  animGroup.add(markNamedPart(makeMesh('wine_cork_stopper', corkGeo, matCork)));
  corkGeo.dispose();

  const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.corkTopY - 0.003 * S],
    [L.rNeck * 0.88, L.corkTopY - 0.003 * S],
    [L.rNeck * 0.84, L.corkTopY + 0.010 * S],
    [0, L.corkTopY + 0.012 * S]
  ], 14));
  animGroup.add(markNamedPart(makeMesh('wine_cork_cap', corkCapGeo, matBrass)));
  corkCapGeo.dispose();

  const lipRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rNeck * 0.96, L.lipY - 0.022 * S],
    [L.rLip * 1.05, L.lipY - 0.018 * S],
    [L.rLip * 1.05, L.lipY - 0.002 * S],
    [L.rNeck * 0.96, L.lipY]
  ], 18));
  animGroup.add(markNamedPart(makeMesh('wine_lip_ring', lipRingGeo, matBrass)));
  lipRingGeo.dispose();

  const shoulderBeadY = L.shoulderTopY - 0.006 * S;
  const shoulderBeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rNeck * 0.98, shoulderBeadY - 0.008 * S],
    [L.rNeck * 1.18, shoulderBeadY],
    [L.rNeck * 0.98, shoulderBeadY + 0.008 * S]
  ], 18));
  animGroup.add(markNamedPart(makeMesh('wine_shoulder_bead', shoulderBeadGeo, matBrass)));
  shoulderBeadGeo.dispose();

  const crestY = L.bodyCylH + (L.shoulderTopY - L.bodyCylH) * 0.42;
  const crestZ = evalOuterR(crestY) + 0.004 * S;
  const rCrest = 0.022 * S;
  const crestRimGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(rCrest, 0.0042 * S, 8, 16));
  const crestRim = markNamedPart(makeMesh('wine_shoulder_medallion_rim', crestRimGeo, matBrass));
  crestRim.position.set(0, crestY, crestZ);
  crestRim.rotation.x = -0.46;
  animGroup.add(crestRim);
  crestRimGeo.dispose();

  const crestBossGeo = makeLatheProfile([
    [0, -0.004 * S], [rCrest * 0.88, -0.004 * S], [rCrest * 0.78, 0.006 * S], [0, 0.008 * S]
  ], 14);
  const crestBoss = markNamedPart(makeMesh('wine_shoulder_medallion', crestBossGeo, matSealCrest));
  crestBoss.position.set(0, crestY, crestZ);
  crestBoss.rotation.x = Math.PI * 0.5 - 0.46;
  animGroup.add(crestBoss);
  crestBossGeo.dispose();

  const matFrontLabel = makeCanvasDecal('mat_wine_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = pal.labelAccent;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.fillStyle = pal.labelAccent;
    const gx = w * 0.5;
    const gy = h * 0.30;
    for (const [dx, dy] of [[-18, 0], [0, 0], [18, 0], [-10, 16], [10, 16], [0, 32]]) {
      ctx2d.beginPath();
      ctx2d.arc(gx + dx, gy + dy, 9, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#3B7A4A';
    ctx2d.beginPath();
    ctx2d.ellipse(gx - 12, gy - 16, 14, 7, -0.4, 0, Math.PI * 2);
    ctx2d.ellipse(gx + 12, gy - 16, 14, 7, 0.4, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.labelInk;
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.fillText('CHATEAU', w * 0.5, h * 0.60, w - 72);
    ctx2d.fillStyle = pal.labelAccent;
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.fillText('1986', w * 0.5, h * 0.77, w - 72);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.fillText('GRAND RESERVE', w * 0.5, h * 0.89, w - 72);
  }, { width: 384, height: 384, roughness: 0.68, metalness: 0.04 });

  mountSurfaceDecal('wine_front_label', glassMesh, matFrontLabel, [L.labelW, L.labelH], {
    face: '+z',
    offsetUV: [0, L.labelOffsetY],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackLabel = makeCanvasDecal('mat_wine_back_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.fillText('ESTATE BOTTLED', w * 0.5, h * 0.28, w - 48);
    ctx2d.font = '22px Georgia, serif';
    ctx2d.fillText('750 ML  13.5% VOL', w * 0.5, h * 0.50, w - 48);
    ctx2d.fillStyle = pal.labelAccent;
    ctx2d.fillRect(w * 0.22, h * 0.64, w * 0.56, 6);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('NO. 0418 / 1200', w * 0.5, h * 0.82, w - 48);
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.02 });

  mountSurfaceDecal('wine_back_label', glassMesh, matBackLabel, [L.labelW * 0.78, L.labelH * 0.76], {
    face: '-z',
    offsetUV: [0, L.labelOffsetY],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (hasWaxSealAndFoil) {
    const foilBotY = L.shoulderTopY + (L.lipY - L.shoulderTopY) * 0.24;
    const foilGeo = makeLatheProfile([
      [L.rNeck * 1.03, foilBotY],
      [L.rNeck * 1.08, foilBotY + 0.008 * S],
      [L.rNeck * 1.08, L.lipY - 0.020 * S],
      [L.rLip * 1.08, L.lipY - 0.012 * S],
      [L.rLip * 1.08, L.lipY + 0.004 * S],
      [L.rNeck * 0.86, L.lipY + 0.004 * S],
      [L.rNeck * 0.86, foilBotY]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('wine_foil_capsule', foilGeo, matFoil)));
    foilGeo.dispose();

    const foilTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rNeck * 1.05, foilBotY - 0.004 * S],
      [L.rNeck * 1.15, foilBotY],
      [L.rNeck * 1.15, foilBotY + 0.010 * S],
      [L.rNeck * 1.05, foilBotY + 0.012 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('wine_foil_trim_ring', foilTrimGeo, matBrass)));
    foilTrimGeo.dispose();

    const waxCollarGeo = makeLatheProfile([
      [L.rNeck * 0.84, L.lipY - 0.008 * S],
      [L.rLip * 1.14, L.lipY - 0.004 * S],
      [L.rLip * 1.16, L.lipY + 0.012 * S],
      [L.rNeck * 0.96, L.corkTopY - 0.014 * S],
      [L.rNeck * 0.84, L.corkTopY - 0.014 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('wine_wax_collar', waxCollarGeo, matWax)));
    waxCollarGeo.dispose();

    const dripGeo = makeSmoothBlob(0.010 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.0, scaleX: 0.72, scaleY: 1.75, scaleZ: 0.72, seed: 11
    });
    for (const [di, dAng, dDrop] of [[1, 0.35, 0.014], [2, 2.25, 0.020], [3, -1.65, 0.012]]) {
      const drip = makeMesh(`wine_wax_drip_${di}`, dripGeo, matWax);
      drip.position.set(
        Math.cos(dAng) * L.rLip * 1.08,
        L.lipY - dDrop * S,
        Math.sin(dAng) * L.rLip * 1.08
      );
      animGroup.add(drip);
    }
    dripGeo.dispose();

    const twineGeo = wrapRibbonOnSurface(
      () => L.rNeck * 1.12,
      foilBotY - 0.024 * S,
      foilBotY - 0.002 * S,
      { turns: 3, samples: 40, thickness: 0.005 * S, width: 0.006 * S, embed: 0.001 * S, profile: 'round' }
    );
    animGroup.add(markNamedPart(makeMesh('wine_twine_wrap', twineGeo, matTwine)));
    twineGeo.dispose();

    const tagAz = 0.58;
    const cT = Math.cos(tagAz);
    const sT = Math.sin(tagAz);
    const tagH = 0.068 * S;
    const tagW = 0.044 * S;
    const tagCenterY = L.shoulderTopY - 0.032 * S;
    const maxRInTagSpan = Math.max(
      evalOuterR(tagCenterY + tagH * 0.5),
      evalOuterR(tagCenterY),
      evalOuterR(tagCenterY - tagH * 0.5)
    );
    const rTagClear = maxRInTagSpan + 0.012 * S;
    const knotY = foilBotY - 0.012 * S;

    const stringGeo = makeTaperedTube([
      [sT * L.rNeck * 1.12, knotY, cT * L.rNeck * 1.12],
      [sT * (rTagClear * 0.85), (knotY + tagCenterY + tagH * 0.45) * 0.5, cT * (rTagClear * 0.85)],
      [sT * rTagClear, tagCenterY + tagH * 0.42, cT * rTagClear]
    ], 0.0032 * S, 8, 6, { profile: 'round' });
    animGroup.add(makeMesh('wine_tag_string', stringGeo, matTwine));
    stringGeo.dispose();

    const tagGeo = makeRoundedBox(tagW, tagH, 0.006 * S, 0.003 * S, 1, 2.4);
    const tagMesh = markNamedPart(makeMesh('wine_neck_tag', tagGeo, matPaper));
    tagMesh.position.set(sT * rTagClear, tagCenterY, cT * rTagClear);
    tagMesh.rotation.set(-0.22, tagAz, 0.06);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const eyeletGeo = new THREE.TorusGeometry(0.0055 * S, 0.0018 * S, 6, 10);
    const eyelet = makeMesh('wine_tag_eyelet', eyeletGeo, matBrass);
    eyelet.position.set(sT * (rTagClear + 0.003 * S), tagCenterY + tagH * 0.36, cT * (rTagClear + 0.003 * S));
    eyelet.rotation.y = tagAz;
    animGroup.add(eyelet);
    eyeletGeo.dispose();

    const sealStampGeo = makeLatheProfile([
      [0, -0.003 * S], [0.012 * S, -0.003 * S], [0.014 * S, 0.003 * S], [0.010 * S, 0.006 * S], [0, 0.005 * S]
    ], 12);
    const sealStamp = markNamedPart(makeMesh('wine_wax_seal_stamp', sealStampGeo, matWax));
    sealStamp.position.set(sT * (rTagClear + 0.004 * S), tagCenterY - 0.010 * S, cT * (rTagClear + 0.004 * S));
    sealStamp.rotation.set(Math.PI * 0.5 - 0.22, 0, -tagAz);
    animGroup.add(sealStamp);
    sealStampGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.bodyCylH * 0.55, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_wine_bottle',
    type: 'capsule',
    axis: 'y',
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