// Asset: vintage_wine_glass | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'vintage_wine_glass',
  name: 'Vintage Wine Glass',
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
  affordances: ['collectible_pickup', 'consumable_drink', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['wine', 'glass', 'drink', 'goblet', 'food', 'dining', 'tavern', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Stem grip center for character hand pickup or tabletop placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bordeaux_ruby',
      options: ['bordeaux_ruby', 'champagne_gold', 'rose_blush']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.55,
      min: 0.25,
      max: 0.80,
      step: 0.05
    },
    stemHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.17,
      min: 0.12,
      max: 0.22,
      step: 0.02
    },
    hasCoasterAndCharm: {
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
      label: 'Bordeaux Ruby Glass',
      values: { colorway: 'bordeaux_ruby', accentColor: '', fillRatio: 0.55, stemHeight: 0.17, hasCoasterAndCharm: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Tasting Glass',
      values: { colorway: 'rose_blush', accentColor: '', fillRatio: 0.30, stemHeight: 0.12, hasCoasterAndCharm: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Sommelier Goblet',
      values: { colorway: 'champagne_gold', accentColor: '', fillRatio: 0.78, stemHeight: 0.22, hasCoasterAndCharm: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Candlelit Vintage Pour',
      values: { colorway: 'bordeaux_ruby', accentColor: '#FF3B6B', fillRatio: 0.62, stemHeight: 0.18, hasCoasterAndCharm: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Champagne Tulip',
      values: { colorway: 'champagne_gold', accentColor: '', fillRatio: 0.65, stemHeight: 0.20, hasCoasterAndCharm: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_wine_bottle',
    'artisan_cheese_board',
    'wooden_tavern_coaster',
    'crystal_wine_decanter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bordeaux_ruby', 'champagne_gold', 'rose_blush'], 'bordeaux_ruby');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillRatio = clamp(options.fillRatio, 0.25, 0.80, 0.55);
  const stemHeight = clamp(options.stemHeight, 0.12, 0.22, 0.17);
  const hasCoasterAndCharm = options.hasCoasterAndCharm !== undefined ? Boolean(options.hasCoasterAndCharm) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, fillRatio, stemHeight, hasCoasterAndCharm, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    bordeaux_ruby:  { wine: '#7A142B', meniscus: '#C93B5B', metal: '#D4A24C', ribbon: '#5A2230', cork: '#9C6B3F', gem: '#FF3B6B' },
    champagne_gold: { wine: '#E6C265', meniscus: '#FFF0B8', metal: '#E0B85A', ribbon: '#2F4F6F', cork: '#A6784B', gem: '#FF9E2C' },
    rose_blush:     { wine: '#D96B82', meniscus: '#FFA3B5', metal: '#C8B4A0', ribbon: '#7D3C52', cork: '#966844', gem: '#FF6B9A' }
  };
  const pal = PALETTES[colorway] || PALETTES.bordeaux_ruby;
  const wineHex = resolveHex(accentColor, pal.wine);
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const coasterH = hasCoasterAndCharm ? 0.022 * S : 0;
  const footY0 = hasCoasterAndCharm ? coasterH - 0.002 * S : 0;
  const footH = 0.024 * S;
  const stemBaseY = footY0 + footH;
  const stemH = stemHeight * S;
  const bowlBaseY = stemBaseY + stemH;
  const bowlH = 0.205 * S;
  const bowlTopY = bowlBaseY + bowlH;
  const rCoaster = 0.128 * S;
  const rCork = 0.112 * S;
  const rFoot = 0.095 * S;
  const rStem = 0.0155 * S;
  const rKnop = 0.025 * S;
  const rBowlMax = 0.112 * S;
  const rRim = 0.086 * S;
  const knopY = stemBaseY + stemH * 0.72;
  const ribbonY = stemBaseY + stemH * 0.36;
  const rCharm = 0.018 * S;
  const charmRingY = knopY - 0.018 * S;
  const charmCenterY = charmRingY - 0.024 * S;
  const charmZ = rStem + 0.024 * S;

  const L = strictLayout({
    S, coasterH, footY0, footH, stemBaseY, stemH, bowlBaseY, bowlH, bowlTopY,
    rCoaster, rCork, rFoot, rStem, rKnop, rBowlMax, rRim,
    knopY, ribbonY, rCharm, charmRingY, charmCenterY, charmZ
  });

  const matGlass = makeMat('mat_wine_glass', 'glass_clear', {
    color: '#E6F6FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });
  const matWine = makeMat('mat_wine_liquid', 'primary_surface', {
    color: wineHex, roughness: 0.12, metalness: 0.04,
    clearcoat: 0.85, clearcoatRoughness: 0.08
  });
  const matMeniscus = makeMat('mat_wine_meniscus', 'emissive_core', {
    color: pal.meniscus, roughness: 0.10, metalness: 0.06,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.15 : 0.14,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.14,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matMetal = makeMat('mat_wine_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRibbon = makeMat('mat_wine_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCork = makeMat('mat_wine_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.84, metalness: 0.02, microKind: 'cork'
  });
  const matGem = makeMat('mat_wine_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bordeaux_ruby;
    const wHex = rHex(applied.accentColor, p.wine);
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_wine_liquid) matByName.mat_wine_liquid.color.set(wHex);
    if (matByName.mat_wine_metal) matByName.mat_wine_metal.color.set(p.metal);
    if (matByName.mat_wine_ribbon) matByName.mat_wine_ribbon.color.set(p.ribbon);
    if (matByName.mat_wine_cork) matByName.mat_wine_cork.color.set(p.cork);
    if (matByName.mat_wine_meniscus) {
      matByName.mat_wine_meniscus.color.set(p.meniscus);
      setDayEmissive(matByName.mat_wine_meniscus, gHex, 0.14);
      setNightEmissive(matByName.mat_wine_meniscus, gHex, 1.15);
    }
    if (matByName.mat_wine_gem) {
      matByName.mat_wine_gem.color.set(gHex);
      setDayEmissive(matByName.mat_wine_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_wine_gem, gHex, 1.35);
    }
  });

  const BOWL_PROFILE = [
    [0.00, 0.018 * S],
    [0.06, 0.048 * S],
    [0.16, 0.084 * S],
    [0.32, L.rBowlMax],
    [0.50, L.rBowlMax * 0.99],
    [0.70, L.rBowlMax * 0.91],
    [0.88, L.rRim * 1.04],
    [1.00, L.rRim]
  ];
  const evalBowlOuterR = (y) => {
    const u = Math.max(0, Math.min(1, (y - L.bowlBaseY) / L.bowlH));
    for (let i = 1; i < BOWL_PROFILE.length; i++) {
      const [u0, r0] = BOWL_PROFILE[i - 1];
      const [u1, r1] = BOWL_PROFILE[i];
      if (u <= u1) {
        const t = (u - u0) / Math.max(1e-5, u1 - u0);
        return r0 + (r1 - r0) * t;
      }
    }
    return L.rRim;
  };

  // Foot & foot trim ring
  const footGeo = makeLatheProfile([
    [0, L.footY0],
    [L.rFoot * 0.96, L.footY0],
    [L.rFoot, L.footY0 + 0.006 * S],
    [L.rFoot * 0.92, L.footY0 + 0.012 * S],
    [L.rFoot * 0.42, L.footY0 + L.footH * 0.80],
    [L.rStem * 1.55, L.stemBaseY + 0.004 * S],
    [0, L.stemBaseY + 0.004 * S]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('wine_glass_foot', footGeo, matGlass, false)));
  footGeo.dispose();

  const footRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rFoot * 0.94, L.footY0 + 0.001 * S],
    [L.rFoot + 0.003 * S, L.footY0 + 0.004 * S],
    [L.rFoot + 0.002 * S, L.footY0 + 0.011 * S],
    [L.rFoot * 0.92, L.footY0 + 0.011 * S]
  ], 20));
  animGroup.add(makeMesh('wine_glass_foot_rim', footRimGeo, matMetal));
  footRimGeo.dispose();

  // Stem, baluster knop & collars
  const stemGeo = makeLatheProfile([
    [0, L.stemBaseY - 0.004 * S],
    [L.rStem * 1.38, L.stemBaseY - 0.004 * S],
    [L.rStem * 0.94, L.stemBaseY + L.stemH * 0.25],
    [L.rStem * 0.88, L.stemBaseY + L.stemH * 0.52],
    [L.rStem * 1.04, L.bowlBaseY - 0.014 * S],
    [L.rStem * 1.48, L.bowlBaseY + 0.008 * S],
    [0, L.bowlBaseY + 0.008 * S]
  ], 16);
  animGroup.add(markNamedPart(makeMesh('wine_glass_stem', stemGeo, matGlass, false)));
  stemGeo.dispose();

  const knopGeo = makeLatheProfile([
    [0, L.knopY - 0.016 * S],
    [L.rStem * 1.05, L.knopY - 0.014 * S],
    [L.rKnop, L.knopY],
    [L.rStem * 1.05, L.knopY + 0.014 * S],
    [0, L.knopY + 0.016 * S]
  ], 16);
  animGroup.add(markNamedPart(makeMesh('wine_glass_stem_knop', knopGeo, matGlass, false)));
  knopGeo.dispose();

  const knopCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rStem * 0.92, -0.004 * S],
    [L.rStem * 1.38, -0.003 * S],
    [L.rStem * 1.38, 0.003 * S],
    [L.rStem * 0.92, 0.004 * S]
  ], 14));
  const knopCollarBot = makeMesh('wine_glass_knop_collar_bot', knopCollarGeo, matMetal);
  knopCollarBot.position.set(0, L.knopY - 0.015 * S, 0);
  animGroup.add(knopCollarBot);
  const knopCollarTop = makeMesh('wine_glass_knop_collar_top', knopCollarGeo, matMetal);
  knopCollarTop.position.set(0, L.knopY + 0.015 * S, 0);
  animGroup.add(knopCollarTop);
  knopCollarGeo.dispose();

  // Calyx cradling bowl base
  const calyxGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bowlBaseY - 0.012 * S],
    [L.rStem * 1.32, L.bowlBaseY - 0.010 * S],
    [0.050 * S, L.bowlBaseY + 0.014 * S],
    [0.044 * S, L.bowlBaseY + 0.016 * S],
    [L.rStem * 0.95, L.bowlBaseY - 0.004 * S],
    [0, L.bowlBaseY - 0.004 * S]
  ], 18));
  animGroup.add(markNamedPart(makeMesh('wine_glass_calyx', calyxGeo, matMetal)));
  calyxGeo.dispose();

  // Outer crystal bowl + gilded lip rim
  const bowlPts = [[0, L.bowlBaseY]];
  for (const [u, r] of BOWL_PROFILE) {
    bowlPts.push([r, L.bowlBaseY + u * L.bowlH]);
  }
  bowlPts.push(
    [L.rRim - 0.003 * S, L.bowlTopY + 0.002 * S],
    [L.rRim - 0.006 * S, L.bowlTopY],
    [L.rRim - 0.006 * S, L.bowlTopY - 0.012 * S]
  );
  const bowlGeo = makeLatheProfile(bowlPts, 24);
  animGroup.add(markNamedPart(makeMesh('wine_glass_bowl_outer', bowlGeo, matGlass, false)));
  bowlGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rRim - 0.001 * S, L.bowlTopY - 0.008 * S],
    [L.rRim + 0.003 * S, L.bowlTopY - 0.006 * S],
    [L.rRim + 0.003 * S, L.bowlTopY + 0.001 * S],
    [L.rRim - 0.002 * S, L.bowlTopY + 0.001 * S]
  ], 24));
  animGroup.add(makeMesh('wine_glass_rim_band', rimBandGeo, matMetal));
  rimBandGeo.dispose();

  // Opaque glossy inner wine volume + luminous meniscus + surface bubbles
  const liqBotY = L.bowlBaseY + 0.014 * S;
  const liqTopY = liqBotY + (L.bowlH - 0.036 * S) * fillRatio;
  const liqPts = [[0, liqBotY]];
  const liqSteps = 7;
  for (let i = 0; i <= liqSteps; i++) {
    const y = liqBotY + (liqTopY - liqBotY) * (i / liqSteps);
    liqPts.push([evalBowlOuterR(y) * 0.88, y]);
  }
  liqPts.push([0, liqTopY]);
  const liqGeo = makeLatheProfile(liqPts, 20);
  animGroup.add(markNamedPart(makeMesh('wine_liquid_body', liqGeo, matWine, false)));
  liqGeo.dispose();

  const rMeniscus = evalBowlOuterR(liqTopY) * 0.87;
  const meniscusGeo = makeLatheProfile([
    [rMeniscus * 0.78, liqTopY - 0.002 * S],
    [rMeniscus, liqTopY - 0.003 * S],
    [rMeniscus + 0.002 * S, liqTopY + 0.005 * S],
    [rMeniscus * 0.90, liqTopY + 0.003 * S],
    [rMeniscus * 0.78, liqTopY + 0.001 * S]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('wine_liquid_meniscus', meniscusGeo, matMeniscus, false)));
  meniscusGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const [bi, angDeg, rFrac, sc] of [
    [1, 35, 0.72, 1.05],
    [2, 140, 0.64, 0.85],
    [3, 245, 0.76, 0.95],
    [4, 315, 0.58, 0.75]
  ]) {
    const rad = (angDeg * Math.PI) / 180;
    const bR = rMeniscus * rFrac;
    const bub = makeMesh(`wine_bubble_${bi}`, bubbleGeo, matMeniscus, false);
    bub.position.set(Math.cos(rad) * bR, liqTopY + 0.001 * S, Math.sin(rad) * bR);
    bub.scale.set(sc, sc * 0.65, sc);
    animGroup.add(bub);
  }
  bubbleGeo.dispose();

  // Sommelier cloth tasting ribbon & twin tails around stem
  const ribbonBandGeo = makeLatheProfile([
    [L.rStem * 0.86, L.ribbonY - 0.009 * S],
    [L.rStem * 1.30, L.ribbonY - 0.007 * S],
    [L.rStem * 1.32, L.ribbonY + 0.007 * S],
    [L.rStem * 0.86, L.ribbonY + 0.009 * S]
  ], 14);
  animGroup.add(markNamedPart(makeMesh('wine_stem_ribbon_knot', ribbonBandGeo, matRibbon)));
  ribbonBandGeo.dispose();

  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const tailPts = [
      [sgn * 0.006 * S, L.ribbonY, -L.rStem * 1.18],
      [sgn * 0.018 * S, L.ribbonY - 0.016 * S, -L.rStem * 1.55],
      [sgn * 0.026 * S, L.ribbonY - 0.036 * S, -L.rStem * 1.78]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.007 * S, 0.006 * S, 0.004 * S], 8, 6, {
      profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, -1]
    });
    animGroup.add(makeMesh(`wine_stem_ribbon_tail_${side}`, tailGeo, matRibbon));
    tailGeo.dispose();
  }

  // Optional coaster & hanging wine-charm medallion (structure toggle)
  if (hasCoasterAndCharm) {
    const coasterRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rCoaster * 0.96, 0],
      [L.rCoaster, 0.006 * S],
      [L.rCoaster, L.coasterH - 0.003 * S],
      [L.rCoaster * 0.94, L.coasterH],
      [L.rCork - 0.002 * S, L.coasterH],
      [L.rCork - 0.002 * S, L.coasterH - 0.008 * S],
      [0, L.coasterH - 0.008 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('wine_coaster_rim', coasterRimGeo, matMetal)));
    coasterRimGeo.dispose();

    const corkGeo = makeLatheProfile([
      [0, L.coasterH - 0.009 * S],
      [L.rCork, L.coasterH - 0.009 * S],
      [L.rCork, L.coasterH - 0.001 * S],
      [0, L.coasterH - 0.001 * S]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('wine_coaster_cork', corkGeo, matCork)));
    corkGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const a = (i * 0.5 + 0.25) * Math.PI;
      const stud = makeMesh(`wine_coaster_stud_${i + 1}`, studGeo, matMetal);
      stud.position.set(Math.cos(a) * (L.rCoaster - 0.008 * S), L.coasterH + 0.001 * S, Math.sin(a) * (L.rCoaster - 0.008 * S));
      animGroup.add(stud);
    }
    studGeo.dispose();

    const charmRingGeo = new THREE.TorusGeometry(L.rStem * 1.48, 0.0032 * S, 8, 18);
    const charmRing = makeMesh('wine_charm_ring', charmRingGeo, matMetal);
    charmRing.rotation.x = Math.PI * 0.5 + 0.22;
    charmRing.position.set(0, L.charmRingY, 0.004 * S);
    animGroup.add(charmRing);
    charmRingGeo.dispose();

    const charmPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      charmPts.push([Math.cos(a) * L.rCharm, Math.sin(a) * L.rCharm]);
    }
    const charmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(charmPts, 0.006 * S, 0.002 * S, {
      axis: 'z', bevelSegments: 1
    }));
    const charmMesh = markNamedPart(makeMesh('wine_charm_medallion', charmGeo, matMetal));
    charmMesh.position.set(0, L.charmCenterY, L.charmZ);
    animGroup.add(charmMesh);
    charmGeo.dispose();

    const matCrestDecal = makeCanvasDecal('mat_wine_charm_crest', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3E1C28';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6C265';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF0B8';
      ctx2d.font = 'bold 42px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('V', w * 0.5, h * 0.52, w * 0.64);
    }, { size: 128, roughness: 0.30, metalness: 0.25, clipCircle: true });
    mountSurfaceDecal('wine_charm_crest_decal', charmMesh, matCrestDecal, [L.rCharm * 1.62, L.rCharm * 1.62], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    const charmGem = markNamedPart(makeMesh('wine_charm_gem', gemGeo, matGem, false));
    charmGem.position.set(0, L.charmCenterY - L.rCharm - 0.005 * S, L.charmZ);
    charmGem.scale.set(0.85, 1.25, 0.72);
    animGroup.add(charmGem);
    gemGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.stemBaseY + L.stemH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_wine_glass',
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