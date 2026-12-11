// Asset: glass_coffee_carafe | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (food_pack) | Rig: handheld_showcase + hinged lid_pivot
// Sculpted borosilicate glass decanter with opaque espresso liquid, crema meniscus, ergonomic D-handle, and optional walnut collar.

export const meta = {
  id: 'glass_coffee_carafe',
  name: 'Glass Coffee Carafe',
  pack: 'food_pack',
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
  affordances: ['collectible_pickup', 'beverage_vessel', 'customizable_colorway'],
  sceneTags: ['coffee', 'carafe', 'glass', 'cafe', 'kitchen', 'beverage', 'food', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab/pickup anchor for tabletop placement or character carry',
    pour_spout_fx: 'Pouring lip tip for hot steam wisps or coffee stream VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_diner',
      options: ['classic_diner', 'copper_artisan', 'matte_barista']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.30,
      max: 0.88,
      step: 0.08
    },
    hasCollarSleeve: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Diner Carafe',
      values: { colorway: 'classic_diner', accentColor: '', fillRatio: 0.72, hasCollarSleeve: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Half-Pot',
      values: { colorway: 'matte_barista', accentColor: '', fillRatio: 0.38, hasCollarSleeve: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Artisan Carafe',
      values: { colorway: 'copper_artisan', accentColor: '', fillRatio: 0.88, hasCollarSleeve: true, openAmount: 0.3, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Warmer Brew',
      values: { colorway: 'matte_barista', accentColor: '#FF9E2C', fillRatio: 0.64, hasCollarSleeve: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open-Lid Copper Decanter',
      values: { colorway: 'copper_artisan', accentColor: '#00E5FF', fillRatio: 0.54, hasCollarSleeve: false, openAmount: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'ceramic_espresso_mug',
    'pour_over_coffee_dripper',
    'roasted_coffee_bean_bag',
    'wooden_cafe_serving_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_diner', 'copper_artisan', 'matte_barista'], 'classic_diner');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillRatio = clamp(options.fillRatio, 0.30, 0.88, 0.72);
  const hasCollarSleeve = options.hasCollarSleeve !== undefined ? Boolean(options.hasCollarSleeve) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, fillRatio, hasCollarSleeve, openAmount, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_diner: {
      trim: '#2A2F36', metal: '#C2CDD8', wood: '#9C6B3F', coffee: '#2A140B', crema: '#BA7C46', glow: '#FF9E2C'
    },
    copper_artisan: {
      trim: '#3D2B22', metal: '#D48A52', wood: '#6E4726', coffee: '#241108', crema: '#C88B52', glow: '#FF9E2C'
    },
    matte_barista: {
      trim: '#1F2329', metal: '#58606B', wood: '#875D3A', coffee: '#2E180D', crema: '#AD7240', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_diner;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseRingH = 0.024 * S;
  const rBase = 0.112 * S;
  const rBelly = 0.146 * S;
  const rNeck = 0.072 * S;
  const rRim = 0.084 * S;
  const bodyH = 0.255 * S;
  const neckH = 0.088 * S;
  const rimY = baseRingH + bodyH + neckH;
  const neckBandY = baseRingH + bodyH + neckH * 0.42;
  const lowerBandY = baseRingH + bodyH * 0.76;
  const lidHingeY = rimY + 0.008 * S;
  const lidHingeZ = -(rRim + 0.012 * S);

  const L = strictLayout({
    S, baseRingH, rBase, rBelly, rNeck, rRim, bodyH, neckH,
    rimY, neckBandY, lowerBandY, lidHingeY, lidHingeZ
  });

  const matGlass = makeMat('mat_carafe_glass', 'glass_clear', {
    color: '#E4F6FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });
  const matCoffee = makeMat('mat_coffee_liquid', 'primary_surface', {
    color: pal.coffee, roughness: 0.12, metalness: 0.04
  });
  const matCrema = makeMat('mat_coffee_crema', 'organic_skin', {
    color: pal.crema, roughness: 0.54, metalness: 0.02
  });
  const matTrim = makeMat('mat_carafe_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.06, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_carafe_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_carafe_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02
  });
  const matGlow = makeMat('mat_carafe_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_diner;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_carafe_trim) matByName.mat_carafe_trim.color.set(p.trim);
    if (matByName.mat_carafe_metal) matByName.mat_carafe_metal.color.set(p.metal);
    if (matByName.mat_carafe_wood) matByName.mat_carafe_wood.color.set(p.wood);
    if (matByName.mat_coffee_liquid) matByName.mat_coffee_liquid.color.set(p.coffee);
    if (matByName.mat_coffee_crema) matByName.mat_coffee_crema.color.set(p.crema);
    if (matByName.mat_carafe_glow) {
      matByName.mat_carafe_glow.color.set(gHex);
      setDayEmissive(matByName.mat_carafe_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_carafe_glow, gHex, 1.35);
    }
  });

  const evalOuterR = (y) => {
    const yRel = Math.max(0, y - L.baseRingH);
    if (yRel <= L.bodyH) {
      const u = yRel / L.bodyH;
      if (u < 0.36) {
        const t = u / 0.36;
        return L.rBase + (L.rBelly - L.rBase) * Math.sin(t * Math.PI * 0.5);
      }
      const t = (u - 0.36) / 0.64;
      const smooth = t * t * (3 - 2 * t);
      return L.rBelly + (L.rNeck - L.rBelly) * smooth;
    }
    const v = Math.min(1, (yRel - L.bodyH) / L.neckH);
    return L.rNeck + (L.rRim - L.rNeck) * (v * v);
  };

  const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase * 1.04, L.baseRingH * 0.35],
    [L.rBase * 1.02, L.baseRingH],
    [L.rBase * 0.88, L.baseRingH + 0.006 * S],
    [0, L.baseRingH + 0.006 * S]
  ], 20));
  const baseRingMesh = markNamedPart(makeMesh('carafe_base_ring', baseRingGeo, matMetal));
  animGroup.add(baseRingMesh);
  baseRingGeo.dispose();

  const rubberPadGeo = makeLatheProfile([
    [0, 0], [L.rBase * 0.86, 0], [L.rBase * 0.88, 0.006 * S], [0, 0.006 * S]
  ], 16);
  animGroup.add(makeMesh('carafe_base_pad', rubberPadGeo, matTrim));
  rubberPadGeo.dispose();

  const glassPairs = [[0, L.baseRingH * 0.85], [L.rBase * 0.94, L.baseRingH * 0.85]];
  for (let i = 0; i <= 14; i++) {
    const y = L.baseRingH + (i / 14) * (L.bodyH + L.neckH);
    glassPairs.push([evalOuterR(y), y]);
  }
  glassPairs.push([L.rRim * 1.05, L.rimY + 0.005 * S]);
  glassPairs.push([L.rRim * 0.90, L.rimY + 0.005 * S]);
  glassPairs.push([L.rNeck * 0.88, L.baseRingH + L.bodyH]);
  const glassGeo = makeLatheProfile(glassPairs, 22);
  const glassMesh = markNamedPart(makeMesh('carafe_outer_glass', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const liqBotY = L.baseRingH + 0.014 * S;
  const liqTopY = liqBotY + (L.bodyH - 0.032 * S) * fillRatio;
  const liqPairs = [[0, liqBotY]];
  for (let i = 0; i <= 8; i++) {
    const y = liqBotY + (i / 8) * (liqTopY - liqBotY);
    liqPairs.push([evalOuterR(y) * 0.88, y]);
  }
  liqPairs.push([0, liqTopY]);
  const liqGeo = makeLatheProfile(liqPairs, 18);
  animGroup.add(markNamedPart(makeMesh('carafe_inner_coffee', liqGeo, matCoffee, false)));
  liqGeo.dispose();

  const rCremaOuter = evalOuterR(liqTopY) * 0.875;
  const cremaGeo = makeLatheProfile([
    [rCremaOuter * 0.55, liqTopY + 0.001 * S],
    [rCremaOuter, liqTopY + 0.001 * S],
    [rCremaOuter * 0.96, liqTopY + 0.008 * S],
    [rCremaOuter * 0.62, liqTopY + 0.006 * S]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('carafe_coffee_crema', cremaGeo, matCrema, false)));
  cremaGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const [bi, bx, bz, bs] of [[1, 0.34, 0.22, 1.0], [2, -0.42, 0.16, 0.82], [3, 0.12, -0.44, 0.72]]) {
    const bub = makeMesh(`carafe_crema_bubble_${bi}`, bubbleGeo, matCrema, false);
    bub.position.set(rCremaOuter * bx, liqTopY + 0.004 * S, rCremaOuter * bz);
    bub.scale.set(bs, 0.45 * bs, bs);
    animGroup.add(bub);
  }
  bubbleGeo.dispose();

  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.028 * S, 0], [0.028 * S, 0], [0.011 * S, 0.044 * S], [-0.011 * S, 0.044 * S]
  ], 0.022 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const spoutMesh = markNamedPart(makeMesh('carafe_pour_spout', spoutGeo, matMetal));
  spoutMesh.position.set(0, L.rimY - 0.010 * S, L.rRim * 0.86);
  spoutMesh.rotation.x = -0.18;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const rNeckBand = evalOuterR(L.neckBandY);
  const neckBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rNeckBand + 0.001 * S, L.neckBandY - 0.013 * S],
    [rNeckBand + 0.011 * S, L.neckBandY - 0.011 * S],
    [rNeckBand + 0.011 * S, L.neckBandY + 0.011 * S],
    [rNeckBand + 0.001 * S, L.neckBandY + 0.013 * S]
  ], 20));
  animGroup.add(markNamedPart(makeMesh('carafe_neck_band', neckBandGeo, matMetal)));
  neckBandGeo.dispose();

  const rLowerBand = evalOuterR(L.lowerBandY);
  const lowerBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rLowerBand + 0.001 * S, L.lowerBandY - 0.009 * S],
    [rLowerBand + 0.009 * S, L.lowerBandY - 0.007 * S],
    [rLowerBand + 0.009 * S, L.lowerBandY + 0.007 * S],
    [rLowerBand + 0.001 * S, L.lowerBandY + 0.009 * S]
  ], 20));
  animGroup.add(markNamedPart(makeMesh('carafe_lower_band', lowerBandGeo, matMetal)));
  lowerBandGeo.dispose();

  const handlePts = [
    [0, L.neckBandY, -(rNeckBand + 0.004 * S)],
    [0, L.neckBandY + 0.004 * S, -(rNeckBand + 0.072 * S)],
    [0, L.lowerBandY + 0.048 * S, -(L.rBelly + 0.068 * S)],
    [0, L.lowerBandY - 0.022 * S, -(L.rBelly + 0.056 * S)],
    [0, L.lowerBandY, -(rLowerBand + 0.004 * S)]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.014 * S, 0.016 * S, 0.018 * S, 0.016 * S, 0.013 * S], 18, 10, {
    profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, -1]
  });
  animGroup.add(markNamedPart(makeMesh('carafe_handle', handleGeo, matTrim)));
  handleGeo.dispose();

  const gripSpinePts = [
    [0, L.neckBandY - 0.006 * S, -(rNeckBand + 0.080 * S)],
    [0, L.lowerBandY + 0.048 * S, -(L.rBelly + 0.077 * S)],
    [0, L.lowerBandY - 0.018 * S, -(L.rBelly + 0.064 * S)]
  ];
  const gripSpineGeo = makeTaperedTube(gripSpinePts, 0.008 * S, 12, 8, { profile: 'strap', normalHint: [0, 0, -1] });
  animGroup.add(makeMesh('carafe_handle_spine', gripSpineGeo, matMetal));
  gripSpineGeo.dispose();

  const topLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.034 * S, 0.007 * S, 1, 2.8));
  const topLug = makeMesh('carafe_handle_lug_top', topLugGeo, matMetal);
  topLug.position.set(0, L.neckBandY, -(rNeckBand + 0.016 * S));
  animGroup.add(topLug);
  topLugGeo.dispose();

  const botLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.024 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  const botLug = makeMesh('carafe_handle_lug_bot', botLugGeo, matMetal);
  botLug.position.set(0, L.lowerBandY, -(rLowerBand + 0.016 * S));
  animGroup.add(botLug);
  botLugGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rTop = makeMesh(`carafe_lug_rivet_top_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
    rTop.position.set(sx * 0.017 * S, L.neckBandY, -(rNeckBand + 0.018 * S));
    animGroup.add(rTop);

    const rBot = makeMesh(`carafe_lug_rivet_bot_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
    rBot.position.set(sx * 0.016 * S, L.lowerBandY, -(rLowerBand + 0.018 * S));
    animGroup.add(rBot);
  }

  const indicatorBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.018 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const indicatorBezel = makeMesh('carafe_thermal_bezel', indicatorBezelGeo, matTrim);
  indicatorBezel.position.set(0, L.baseRingH * 0.56, L.rBase * 1.01);
  animGroup.add(indicatorBezel);
  indicatorBezelGeo.dispose();

  const indicatorGemGeo = makeRoundedBox(0.018 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const indicatorGem = markNamedPart(makeMesh('carafe_thermal_indicator', indicatorGemGeo, matGlow, false));
  indicatorGem.position.set(0, L.baseRingH * 0.56, L.rBase * 1.01 + 0.006 * S);
  animGroup.add(indicatorGem);
  indicatorGemGeo.dispose();

  const rearBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.010 * S, 0.004 * S, 1, 2.6));
  const rearBadge = makeMesh('carafe_rear_badge', rearBadgeGeo, matTrim);
  rearBadge.position.set(0, L.baseRingH * 0.56, -(L.rBase * 1.01));
  animGroup.add(rearBadge);
  rearBadgeGeo.dispose();

  const matMeasureDecal = makeCanvasDecal('mat_carafe_measure_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 248, 232, 0.92)';
    ctx2d.fillStyle = 'rgba(255, 248, 232, 0.95)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30, h * 0.12);
    ctx2d.lineTo(w * 0.30, h * 0.88);
    ctx2d.stroke();
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    const marks = [['10', 0.18], ['8', 0.34], ['6', 0.50], ['4', 0.66], ['2', 0.82]];
    for (const [label, frac] of marks) {
      const yy = h * frac;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.16, yy);
      ctx2d.lineTo(w * 0.44, yy);
      ctx2d.stroke();
      ctx2d.fillText(label, w * 0.50, yy, w * 0.42);
    }
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CUPS', w * 0.50, h * 0.94, w * 0.84);
  }, { width: 256, height: 256, roughness: 0.25, metalness: 0.05 });

  mountSurfaceDecal('carafe_measure_scale', glassMesh, matMeasureDecal, [0.088 * S, 0.145 * S], {
    face: '+x',
    offsetUV: [0, -0.042 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (hasCollarSleeve) {
    const collarY0 = L.lowerBandY + 0.012 * S;
    const collarY1 = L.neckBandY - 0.014 * S;
    const collarPairs = [];
    for (let i = 0; i <= 6; i++) {
      const y = collarY0 + (i / 6) * (collarY1 - collarY0);
      collarPairs.push([evalOuterR(y) + 0.011 * S, y]);
    }
    for (let i = 6; i >= 0; i--) {
      const y = collarY0 + (i / 6) * (collarY1 - collarY0);
      collarPairs.push([evalOuterR(y) + 0.003 * S, y]);
    }
    const collarGeo = makeLatheProfile(collarPairs, 20);
    animGroup.add(markNamedPart(makeMesh('carafe_wood_collar', collarGeo, matWood)));
    collarGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.6));
    for (let ci = 0; ci < 3; ci++) {
      const cy = collarY0 + (0.22 + ci * 0.28) * (collarY1 - collarY0);
      const rCol = evalOuterR(cy) + 0.012 * S;
      const clasp = makeMesh(`carafe_collar_clasp_${ci + 1}`, claspGeo, matMetal);
      clasp.position.set(0, cy, rCol);
      animGroup.add(clasp);
    }
    claspGeo.dispose();

    const coasterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rBase * 1.03, 0],
      [L.rBase * 1.24, 0],
      [L.rBase * 1.26, 0.016 * S],
      [L.rBase * 1.18, 0.022 * S],
      [L.rBase * 1.03, 0.020 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('carafe_wood_coaster', coasterGeo, matWood)));
    coasterGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const knuckleGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.044 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  const knuckleMesh = makeMesh('carafe_hinge_knuckle', knuckleGeo, matMetal);
  lidOffset.add(knuckleMesh);
  knuckleGeo.dispose();

  for (const sx of [-1, 1]) {
    const pin = makeMesh(`carafe_hinge_pin_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
    pin.position.set(sx * 0.024 * S, 0, 0);
    lidOffset.add(pin);
  }
  rivetGeo.dispose();

  const lidCenterZ = -L.lidHingeZ;
  const lidRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rRim * 0.84, -0.006 * S],
    [L.rRim * 1.08, -0.006 * S],
    [L.rRim * 1.10, 0.008 * S],
    [L.rRim * 0.94, 0.014 * S],
    [L.rRim * 0.82, 0.008 * S]
  ], 20));
  const lidRimMesh = markNamedPart(makeMesh('carafe_lid_rim', lidRimGeo, matMetal));
  lidRimMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidRimMesh);
  lidRimGeo.dispose();

  const lidDomeGeo = makeLatheProfile([
    [0, 0.002 * S],
    [L.rRim * 0.92, 0.006 * S],
    [L.rRim * 0.72, 0.028 * S],
    [L.rRim * 0.34, 0.040 * S],
    [0, 0.042 * S]
  ], 18);
  const lidDomeMesh = markNamedPart(makeMesh('carafe_lid_dome', lidDomeGeo, matTrim));
  lidDomeMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDomeMesh);
  lidDomeGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.038 * S],
    [0.014 * S, 0.038 * S],
    [0.011 * S, 0.048 * S],
    [0.022 * S, 0.056 * S],
    [0.018 * S, 0.068 * S],
    [0, 0.070 * S]
  ], 14));
  const finialMesh = makeMesh('carafe_lid_finial', finialGeo, matMetal);
  finialMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(finialMesh);
  finialGeo.dispose();

  const thumbLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.011 * S, 0.038 * S, 0.004 * S, 1, 2.6));
  const thumbLever = markNamedPart(makeMesh('carafe_thumb_lever', thumbLeverGeo, matTrim));
  thumbLever.position.set(0, 0.010 * S, -0.022 * S);
  thumbLever.rotation.x = 0.24;
  lidOffset.add(thumbLever);
  thumbLeverGeo.dispose();

  addSocket('pickup_center', animGroup, [0, L.baseRingH + L.bodyH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('pour_spout_fx', animGroup, [0, L.rimY + 0.004 * S, L.rRim + 0.038 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_carafe_main',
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