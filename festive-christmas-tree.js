// Asset: festive_christmas_tree | Pack: holiday | OpenPoly3D V1.0 Recipe
// Vinyl-chibi festive conifer with coopered planter, helical garland, glowing fairy lights, rotating star topper & gift cluster.

export const meta = {
  id: 'festive_christmas_tree',
  name: 'Festive Christmas Tree',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'holiday_luminaire', 'night_lights', 'customizable_colorway'],
  sceneTags: ['holiday', 'christmas', 'tree', 'winter', 'festive', 'lights', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex above star topper for floating halo or holiday VFX signifier',
    slot_1: 'Front-left tree skirt floor spot for extra gift box or plush pickup',
    slot_2: 'Front-right tree skirt floor spot for lantern or holiday prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_pine',
      options: ['classic_pine', 'frosted_nordic', 'royal_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    treeHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.5,
      min: 2.0,
      max: 3.2,
      step: 0.2
    },
    foliageTiers: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasGiftCluster: {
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
      label: 'Classic Pine Hearth',
      values: { colorway: 'classic_pine', accentColor: '', treeHeight: 2.5, foliageTiers: 4, hasGiftCluster: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Nordic Tabletop',
      values: { colorway: 'frosted_nordic', accentColor: '', treeHeight: 2.0, foliageTiers: 3, hasGiftCluster: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Royal Gala Tree',
      values: { colorway: 'royal_gold', accentColor: '', treeHeight: 3.2, foliageTiers: 5, hasGiftCluster: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Christmas Eve Glow',
      values: { colorway: 'classic_pine', accentColor: '#FF9E2C', treeHeight: 2.6, foliageTiers: 4, hasGiftCluster: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Frosted Spire',
      values: { colorway: 'frosted_nordic', accentColor: '#00E5FF', treeHeight: 2.8, foliageTiers: 5, hasGiftCluster: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'holiday_gift_stack',
    'festive_fireplace_stockings',
    'snowy_holiday_wreath',
    'gingerbread_lantern_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand, lodSeg,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeSmoothBlob, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_pine', 'frosted_nordic', 'royal_gold'], 'classic_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const treeHeight = clamp(options.treeHeight, 2.0, 3.2, 2.5);
  const foliageTiers = clampInt(options.foliageTiers, 3, 5, 4);
  const hasGiftCluster = options.hasGiftCluster !== undefined ? Boolean(options.hasGiftCluster) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, treeHeight, foliageTiers, hasGiftCluster, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    classic_pine: {
      foliage: '#2B6E43', frost: '#EEF5FB', skirt: '#B92E3E', skirtTrim: '#F6EBD8',
      pot: '#8B5A32', bark: '#5E3C22', brass: '#D4A24C',
      ornA: '#D13446', ornB: '#E6B84C', wrapA: '#C93B4B', wrapB: '#2F6FD6',
      glow: '#FFAE38', snowCap: '#EDF4FA'
    },
    frosted_nordic: {
      foliage: '#3D7A6E', frost: '#F4F9FD', skirt: '#395A7F', skirtTrim: '#EBF3FA',
      pot: '#967658', bark: '#684B34', brass: '#C7D2DE',
      ornA: '#4CA7E8', ornB: '#DCE6F2', wrapA: '#3B6FA8', wrapB: '#8E4B6E',
      glow: '#7CE4FF', snowCap: '#F5FAFF'
    },
    royal_gold: {
      foliage: '#23593A', frost: '#FFF6E5', skirt: '#7A2034', skirtTrim: '#E4B854',
      pot: '#6B3F24', bark: '#4E2F1A', brass: '#E2B44F',
      ornA: '#9E243B', ornB: '#F2C65A', wrapA: '#8B263C', wrapB: '#2C5C48',
      glow: '#FFC24A', snowCap: '#FFF8EB'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_pine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = treeHeight * S;
  const skirtH = 0.055 * S;
  const rSkirt = Math.min(1.06 * S, totalH * 0.38);
  const potH = 0.34 * S;
  const rPotBot = 0.24 * S;
  const rPotTop = 0.30 * S;
  const rTrunkBot = 0.115 * S;
  const rTrunkTop = 0.042 * S;
  const canopyBaseY = skirtH + potH + 0.10 * S;
  const starSize = 0.175 * S;
  const canopyTopY = totalH - starSize * 1.45;
  const canopyH = Math.max(1.2 * S, canopyTopY - canopyBaseY);
  const rCanopyBase = Math.min(rSkirt * 0.90, canopyH * 0.44);
  const starY = canopyTopY + starSize * 0.62;
  const topTipY = starY + starSize * 1.05;
  const giftRingR = rPotTop + 0.28 * S;

  const L = strictLayout({
    S, totalH, skirtH, rSkirt, potH, rPotBot, rPotTop,
    rTrunkBot, rTrunkTop, canopyBaseY, canopyTopY, canopyH,
    rCanopyBase, starSize, starY, topTipY, giftRingR,
    foliageTiers, hasGiftCluster
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matSkirt = makeMat('mat_tree_skirt', 'cloth_accent', {
    color: pal.skirt, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matSkirtTrim = makeMat('mat_tree_skirt_trim', 'secondary_trim', {
    color: pal.skirtTrim, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPot = makeMat('mat_tree_pot', 'wood_natural', {
    color: pal.pot, roughness: 0.74, metalness: 0.03, microKind: 'wood'
  });
  const matBark = makeMat('mat_tree_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark'
  });
  const matFoliage = makeMat('mat_tree_foliage', 'primary_surface', {
    color: pal.foliage, roughness: 0.56, metalness: 0.03, aoMode: 'cool', aoBottom: 0.58, aoTop: 1.04
  });
  const matSnow = makeMat('mat_tree_snow', 'secondary_trim', {
    color: pal.snowCap, roughness: 0.46, metalness: 0.04
  });
  const matBrass = makeMat('mat_tree_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matOrnA = makeMat('mat_ornament_primary', 'primary_surface', {
    color: pal.ornA, roughness: 0.14, metalness: 0.34, hdrMetalness: 0.72, clearcoat: 0.65, clearcoatRoughness: 0.12
  });
  const matOrnB = makeMat('mat_ornament_secondary', 'secondary_trim', {
    color: pal.ornB, roughness: 0.16, metalness: 0.44, hdrMetalness: 0.84, clearcoat: 0.55, clearcoatRoughness: 0.14
  });
  const matWrapA = makeMat('mat_gift_wrap_a', 'cloth_accent', {
    color: pal.wrapA, roughness: 0.48, metalness: 0.04
  });
  const matWrapB = makeMat('mat_gift_wrap_b', 'secondary_trim', {
    color: pal.wrapB, roughness: 0.46, metalness: 0.06
  });
  const matLights = makeMat('mat_tree_lights', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_pine;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tree_skirt) matByName.mat_tree_skirt.color.set(p.skirt);
    if (matByName.mat_tree_skirt_trim) matByName.mat_tree_skirt_trim.color.set(p.skirtTrim);
    if (matByName.mat_tree_pot) matByName.mat_tree_pot.color.set(p.pot);
    if (matByName.mat_tree_bark) matByName.mat_tree_bark.color.set(p.bark);
    if (matByName.mat_tree_foliage) matByName.mat_tree_foliage.color.set(p.foliage);
    if (matByName.mat_tree_snow) matByName.mat_tree_snow.color.set(p.snowCap);
    if (matByName.mat_tree_brass) matByName.mat_tree_brass.color.set(p.brass);
    if (matByName.mat_ornament_primary) matByName.mat_ornament_primary.color.set(p.ornA);
    if (matByName.mat_ornament_secondary) matByName.mat_ornament_secondary.color.set(p.ornB);
    if (matByName.mat_gift_wrap_a) matByName.mat_gift_wrap_a.color.set(p.wrapA);
    if (matByName.mat_gift_wrap_b) matByName.mat_gift_wrap_b.color.set(p.wrapB);
    if (matByName.mat_tree_lights) {
      matByName.mat_tree_lights.color.set(g);
      setDayEmissive(matByName.mat_tree_lights, g, 0.24);
      setNightEmissive(matByName.mat_tree_lights, g, 1.55);
    }
  });

  // 1. Quilted Tree Skirt & Trim Ring
  const skirtGeo = makeLatheProfile([
    [0, 0],
    [L.rSkirt * 0.98, 0],
    [L.rSkirt, L.skirtH * 0.35],
    [L.rSkirt * 0.94, L.skirtH * 0.85],
    [L.rSkirt * 0.42, L.skirtH],
    [0, L.skirtH]
  ], lodSeg(28, 16));
  const skirtMesh = markNamedPart(makeMesh('tree_skirt_base', skirtGeo, matSkirt));
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const skirtTrimGeo = makeLatheProfile([
    [L.rSkirt * 0.88, L.skirtH * 0.20],
    [L.rSkirt + 0.014 * S, L.skirtH * 0.20],
    [L.rSkirt + 0.022 * S, L.skirtH * 0.55],
    [L.rSkirt * 0.93, L.skirtH * 0.92],
    [L.rSkirt * 0.88, L.skirtH * 0.20]
  ], lodSeg(28, 16));
  const skirtTrim = makeMesh('tree_skirt_trim', skirtTrimGeo, matSkirtTrim);
  animGroup.add(skirtTrim);
  skirtTrimGeo.dispose();

  // 2. Coopered Wooden Planter Barrel + Brass Hoops + Holiday Plaque
  const potBaseY = L.skirtH - 0.015 * S;
  const potGeo = makeLatheProfile([
    [0, 0],
    [L.rPotBot, 0],
    [L.rPotBot * 1.07, L.potH * 0.35],
    [L.rPotTop * 1.02, L.potH * 0.78],
    [L.rPotTop, L.potH],
    [L.rPotTop * 0.84, L.potH],
    [L.rPotTop * 0.80, L.potH * 0.82],
    [0, L.potH * 0.82]
  ], lodSeg(22, 14));
  const potMesh = markNamedPart(makeMesh('tree_pot_body', potGeo, matPot));
  potMesh.position.set(0, potBaseY, 0);
  animGroup.add(potMesh);
  potGeo.dispose();

  for (const [hIdx, hFrac, rHoop] of [[1, 0.24, L.rPotBot * 1.08 + 0.012 * S], [2, 0.76, L.rPotTop * 1.03 + 0.012 * S]]) {
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rHoop - 0.014 * S, -0.020 * S],
      [rHoop, -0.018 * S],
      [rHoop + 0.004 * S, 0],
      [rHoop, 0.018 * S],
      [rHoop - 0.014 * S, 0.020 * S],
      [rHoop - 0.014 * S, -0.020 * S]
    ], lodSeg(22, 14)));
    const hoop = makeMesh(`tree_pot_hoop_${hIdx}`, hoopGeo, matBrass);
    hoop.position.set(0, potBaseY + L.potH * hFrac, 0);
    animGroup.add(hoop);
    hoopGeo.dispose();
  }

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.11 * S, 0.026 * S, 0.008 * S, 1, smoothVal));
  const plaqueMesh = markNamedPart(makeMesh('tree_pot_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, potBaseY + L.potH * 0.50, (L.rPotBot + L.rPotTop) * 0.5 + 0.012 * S);
  plaqueMesh.rotation.x = -0.14;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_tree_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF2CC';
    ctx2d.font = 'bold 54px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NOEL', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('tree_pot_crest_decal', plaqueMesh, matPlaqueDecal, [0.18 * S, 0.082 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. Flared Continuous Pine Trunk
  const trunkBotY = potBaseY + L.potH * 0.68;
  const trunkTopY = L.canopyTopY - 0.04 * S;
  const trunkLen = Math.max(0.6 * S, trunkTopY - trunkBotY);
  const trunkGeo = makeLatheProfile([
    [0, 0],
    [L.rTrunkBot * 1.45, 0],
    [L.rTrunkBot * 1.10, trunkLen * 0.14],
    [L.rTrunkBot * 0.82, trunkLen * 0.45],
    [L.rTrunkTop, trunkLen],
    [0, trunkLen]
  ], lodSeg(14, 10));
  const trunkMesh = markNamedPart(makeMesh('tree_trunk', trunkGeo, matBark));
  trunkMesh.position.set(0, trunkBotY, 0);
  animGroup.add(trunkMesh);
  trunkGeo.dispose();

  // Envelope evaluator for helical garland, ornaments & fairy bulbs
  const evalTreeRadiusAtY = (y) => {
    const u = clamp((y - L.canopyBaseY) / L.canopyH, 0, 1, 0);
    const baseCone = L.rCanopyBase * (1 - u * 0.86);
    const tierPhase = (u * L.foliageTiers) % 1;
    const scallop = 1 + (1 - tierPhase) * 0.14;
    return Math.max(0.08 * S, baseCone * scallop);
  };

  // 4. Layered Vinyl-Chibi Scalloped Evergreen Tiers + Bough Lobes + Snow Tips
  const tierStep = L.canopyH / L.foliageTiers;
  const lobeGeo = makeSmoothBlob(1.0, {
    wSeg: lodSeg(9, 6), hSeg: lodSeg(7, 5), amp: 0.08, freq: 2.6, scaleX: 1.08, scaleY: 0.72, scaleZ: 1.18, seed: 13
  });
  const snowTipGeo = makeSmoothBlob(1.0, {
    wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 4), amp: 0.06, freq: 2.2, scaleX: 1.10, scaleY: 0.46, scaleZ: 1.05, seed: 29
  });
  const baubleGeo = new THREE.SphereGeometry(1.0, lodSeg(10, 8), lodSeg(8, 6));
  const capGeo = new THREE.CylinderGeometry(0.32, 0.38, 0.36, 7);

  for (let t = 0; t < L.foliageTiers; t++) {
    const frac = t / L.foliageTiers;
    const isTop = t === L.foliageTiers - 1;
    const tBotY = L.canopyBaseY + t * tierStep * 0.86;
    const tHeight = isTop ? (L.canopyTopY - tBotY + 0.05 * S) : (tierStep * 1.24);
    const rTierBot = L.rCanopyBase * (1 - frac * 0.72);
    const rTierTop = isTop ? 0.025 * S : rTierBot * 0.34;

    const tierGeo = makeLatheProfile([
      [0, 0],
      [rTierBot * 0.82, 0.02 * S],
      [rTierBot, tHeight * 0.16],
      [rTierBot * 0.84, tHeight * 0.46],
      [rTierBot * 0.56, tHeight * 0.78],
      [rTierTop, tHeight * 0.96],
      [0, tHeight]
    ], lodSeg(18, 12));
    const tierMesh = markNamedPart(makeMesh(`tree_tier_${t + 1}`, tierGeo, matFoliage));
    tierMesh.position.set(0, tBotY, 0);
    animGroup.add(tierMesh);
    tierGeo.dispose();

    const lobeCount = Math.max(5, 8 - t);
    const azOffset = (t % 2) * (Math.PI / lobeCount);
    const lobeScale = rTierBot * 0.34;
    const lobeRingR = rTierBot * 0.68;

    for (let b = 0; b < lobeCount; b++) {
      const ang = azOffset + (b / lobeCount) * Math.PI * 2;
      const jitter = (rand() - 0.5) * 0.08;
      const lx = Math.sin(ang) * lobeRingR;
      const lz = Math.cos(ang) * lobeRingR;
      const ly = tBotY + tHeight * 0.18 + jitter * 0.04 * S;

      const lobe = makeMesh(`tree_bough_${t + 1}_${b + 1}`, lobeGeo, matFoliage);
      lobe.position.set(lx, ly, lz);
      lobe.scale.setScalar(lobeScale);
      lobe.rotation.set(0.24, ang, jitter * 0.5);
      animGroup.add(lobe);

      if (colorway === 'frosted_nordic' || b % 2 === 0) {
        const snow = makeMesh(`tree_snow_tip_${t + 1}_${b + 1}`, snowTipGeo, matSnow);
        snow.position.set(Math.sin(ang) * (lobeRingR + lobeScale * 0.28), ly + lobeScale * 0.42, Math.cos(ang) * (lobeRingR + lobeScale * 0.28));
        snow.scale.setScalar(lobeScale * 0.56);
        snow.rotation.set(0.18, ang, 0);
        animGroup.add(snow);
      }

      if (!isTop || b % 2 === 0) {
        const ornAng = ang + Math.PI / lobeCount;
        const rBauble = (0.056 - t * 0.004) * S;
        const ornY = tBotY + tHeight * 0.30;
        const ornR = rTierBot * 0.86 + rBauble * 0.45;
        const ornMat = (t + b) % 2 === 0 ? matOrnA : matOrnB;
        const ox = Math.sin(ornAng) * ornR;
        const oz = Math.cos(ornAng) * ornR;

        const bauble = makeMesh(`tree_ornament_${t + 1}_${b + 1}`, baubleGeo, ornMat);
        bauble.position.set(ox, ornY, oz);
        bauble.scale.setScalar(rBauble);
        animGroup.add(bauble);

        const cap = makeMesh(`tree_ornament_cap_${t + 1}_${b + 1}`, capGeo, matBrass);
        cap.position.set(ox, ornY + rBauble * 0.95, oz);
        cap.scale.setScalar(rBauble);
        animGroup.add(cap);
      }
    }
  }
  lobeGeo.dispose();
  snowTipGeo.dispose();
  baubleGeo.dispose();
  capGeo.dispose();

  // 5. Helical Garland & Warm Glowing Fairy Light Bulbs
  const garlandY0 = L.canopyBaseY + 0.14 * S;
  const garlandY1 = L.canopyTopY - 0.16 * S;
  const garlandTurns = L.foliageTiers - 0.35;
  const garlandGeo = wrapRibbonOnSurface(evalTreeRadiusAtY, garlandY0, garlandY1, {
    turns: garlandTurns,
    samples: lodSeg(64, 40),
    thickness: 0.026 * S,
    width: 0.036 * S,
    embed: 0.008 * S,
    startDeg: 25,
    profile: 'round'
  });
  const garlandMesh = markNamedPart(makeMesh('tree_garland_spiral', garlandGeo, matOrnB));
  animGroup.add(garlandMesh);
  garlandGeo.dispose();

  const bulbCount = 14 + L.foliageTiers * 3;
  const rBulb = 0.024 * S;
  const bulbGeo = new THREE.SphereGeometry(rBulb, 8, 6);
  for (let i = 0; i < bulbCount; i++) {
    const u = (i + 0.5) / bulbCount;
    const by = garlandY0 + u * (garlandY1 - garlandY0);
    const bAng = (25 * Math.PI) / 180 + u * garlandTurns * Math.PI * 2;
    const bR = evalTreeRadiusAtY(by) + 0.018 * S;
    const bulb = makeMesh(`tree_fairy_bulb_${i + 1}`, bulbGeo, matLights, false);
    bulb.position.set(Math.sin(bAng) * bR, by, Math.cos(bAng) * bR);
    animGroup.add(bulb);
  }
  bulbGeo.dispose();

  // 6. Zeroed Star Topper Pivot + 5-Pointed Beveled Star
  const starPivot = markNamedPart(mountPivotAtLocal('star_topper_pivot', animGroup, [0, L.starY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'y' }
  }));

  const collarGeo = makeLatheProfile([
    [0, -L.starSize * 0.92],
    [0.046 * S, -L.starSize * 0.92],
    [0.030 * S, -L.starSize * 0.52],
    [0.022 * S, -L.starSize * 0.25],
    [0, -L.starSize * 0.25]
  ], 12);
  const starCollar = makeMesh('tree_star_collar', collarGeo, matBrass);
  starPivot.add(starCollar);
  collarGeo.dispose();

  const rStarOuter = L.starSize;
  const rStarInner = L.starSize * 0.44;
  const starPts = [];
  for (let p = 0; p < 10; p++) {
    const a = (p / 10) * Math.PI * 2 + Math.PI * 0.5;
    const rad = p % 2 === 0 ? rStarOuter : rStarInner;
    starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.044 * S, 0.016 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const starMesh = markNamedPart(makeMesh('tree_star_topper', starGeo, matBrass));
  starPivot.add(starMesh);
  starGeo.dispose();

  const innerStarPts = starPts.map(([px, py]) => [px * 0.58, py * 0.58]);
  const starCoreGeo = makeBeveledExtrude(innerStarPts, 0.056 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
  });
  const starCore = makeMesh('tree_star_core', starCoreGeo, matLights, false);
  starPivot.add(starCore);
  starCoreGeo.dispose();

  // 7. Optional Asymmetric Gift Box Cluster (Sum-of-Radii Spaced Inside Tree Skirt)
  if (L.hasGiftCluster) {
    const gifts = [
      { id: 1, w: 0.28 * S, h: 0.22 * S, d: 0.24 * S, ang: 0.52, rOff: 0.0, rotY: 0.22, mat: matWrapA, rib: matOrnB },
      { id: 2, w: 0.24 * S, h: 0.18 * S, d: 0.22 * S, ang: -0.68, rOff: 0.02 * S, rotY: -0.35, mat: matWrapB, rib: matSkirtTrim },
      { id: 3, w: 0.22 * S, h: 0.26 * S, d: 0.20 * S, ang: 2.15, rOff: 0.01 * S, rotY: 0.48, mat: matWrapB, rib: matOrnB },
      { id: 4, w: 0.26 * S, h: 0.16 * S, d: 0.22 * S, ang: -2.25, rOff: 0.0, rotY: -0.18, mat: matWrapA, rib: matBrass }
    ];
    const bowLoopGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.45, scaleY: 0.72, scaleZ: 0.72, seed: 5 });

    for (const g of gifts) {
      const halfDiag = Math.hypot(g.w * 0.5, g.d * 0.5);
      const minR = L.rPotTop + halfDiag + 0.035 * S;
      const maxR = Math.max(minR, L.rSkirt - halfDiag - 0.03 * S);
      const placeR = clamp(L.giftRingR + g.rOff, minR, maxR, minR);
      const gx = Math.sin(g.ang) * placeR;
      const gz = Math.cos(g.ang) * placeR;
      const gy = L.skirtH - 0.010 * S + g.h * 0.5;

      const boxGeo = makeRoundedBox(g.w, g.h, g.d, 0.018 * S, 1, smoothVal);
      const boxMesh = markNamedPart(makeMesh(`gift_box_${g.id}`, boxGeo, g.mat));
      boxMesh.position.set(gx, gy, gz);
      boxMesh.rotation.y = g.rotY;
      animGroup.add(boxMesh);
      boxGeo.dispose();

      const ribW = 0.036 * S;
      const ribXGeo = makeRoundedBox(g.w + 0.012 * S, g.h + 0.010 * S, ribW, 0.005 * S, 1, 2.8);
      const ribX = makeMesh(`gift_ribbon_x_${g.id}`, ribXGeo, g.rib);
      ribX.position.set(gx, gy, gz);
      ribX.rotation.y = g.rotY;
      animGroup.add(ribX);
      ribXGeo.dispose();

      const ribZGeo = makeRoundedBox(ribW, g.h + 0.018 * S, g.d + 0.014 * S, 0.005 * S, 1, 2.8);
      const ribZ = makeMesh(`gift_ribbon_z_${g.id}`, ribZGeo, g.rib);
      ribZ.position.set(gx, gy + 0.002 * S, gz);
      ribZ.rotation.y = g.rotY;
      animGroup.add(ribZ);
      ribZGeo.dispose();

      for (const sgn of [-1, 1]) {
        const loop = makeMesh(`gift_bow_${g.id}_${sgn > 0 ? 'l' : 'r'}`, bowLoopGeo, g.rib);
        const bx = gx + Math.cos(g.rotY) * (sgn * 0.032 * S);
        const bz = gz - Math.sin(g.rotY) * (sgn * 0.032 * S);
        loop.position.set(bx, gy + g.h * 0.5 + 0.022 * S, bz);
        loop.rotation.set(0, g.rotY, sgn * -0.32);
        animGroup.add(loop);
      }
    }
    bowLoopGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topTipY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rSkirt * 0.58, L.skirtH, L.rSkirt * 0.56], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.rSkirt * 0.58, L.skirtH, L.rSkirt * 0.56], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addCollider({
    name: 'col_tree_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.skirtH + L.potH) * 0.5, 0],
    halfExtents: [L.rSkirt * 0.92, (L.skirtH + L.potH) * 0.5, L.rSkirt * 0.92],
    layer: 'prop'
  });
  addCollider({
    name: 'col_tree_canopy',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.canopyBaseY + L.canopyH * 0.48, 0],
    radius: L.rCanopyBase * 0.62,
    height: L.canopyH * 0.92,
    axis: 'y',
    layer: 'foliage'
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