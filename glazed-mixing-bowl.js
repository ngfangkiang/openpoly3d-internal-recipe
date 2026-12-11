// Asset: glazed_mixing_bowl | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Artisan two-tone glazed ceramic mixing bowl with stoneware foot, pouring spout, loop handle, batter swirl & utensils.
export const meta = {
  id: 'glazed_mixing_bowl',
  name: 'Glazed Mixing Bowl',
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
  affordances: ['collectible_pickup', 'culinary_prop', 'customizable_colorway'],
  sceneTags: ['kitchen', 'bowl', 'ceramic', 'glaze', 'baking', 'culinary', 'food', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary center pickup anchor for carrying or shelving the mixing bowl',
    interior_socket: 'Inside ceramic basin for placing ingredients, dough, or kitchen utensils'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_cream',
      options: ['cobalt_cream', 'sage_celadon', 'terracotta_ochre']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlDepth: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.78,
      max: 1.28,
      step: 0.05
    },
    batterFill: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.0,
      max: 0.80,
      step: 0.10
    },
    hasUtensilSet: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cobalt Artisan Bowl',
      values: { colorway: 'cobalt_cream', accentColor: '', bowlDepth: 1.0, batterFill: 0.58, hasUtensilSet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Celadon Prep Bowl',
      values: { colorway: 'sage_celadon', accentColor: '', bowlDepth: 0.80, batterFill: 0.0, hasUtensilSet: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Ochre Baking Bowl',
      values: { colorway: 'terracotta_ochre', accentColor: '', bowlDepth: 1.25, batterFill: 0.78, hasUtensilSet: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Hearth Baking',
      values: { colorway: 'cobalt_cream', accentColor: '#FF9E2C', bowlDepth: 1.05, batterFill: 0.65, hasUtensilSet: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Low Serving Bowl',
      values: { colorway: 'terracotta_ochre', accentColor: '#56A846', bowlDepth: 0.88, batterFill: 0.35, hasUtensilSet: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_rolling_pin',
    'ceramic_measuring_pitcher',
    'artisan_bread_loaf',
    'cast_iron_skillet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
    makeRoundedBox, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_cream', 'sage_celadon', 'terracotta_ochre'], 'cobalt_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlDepth = clamp(options.bowlDepth, 0.78, 1.28, 1.0);
  const batterFill = clamp(options.batterFill, 0.0, 0.80, 0.58);
  const hasUtensilSet = options.hasUtensilSet !== undefined ? Boolean(options.hasUtensilSet) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlDepth, batterFill, hasUtensilSet, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    cobalt_cream: {
      glazeOuter: '#2F5FA8',
      glazeRim: '#E9DFCE',
      glazeInner: '#FAF3E6',
      stoneware: '#B57B58',
      batter: '#F5DFB0',
      topping: '#D94854',
      wood: '#BA7E48',
      metal: '#D4A24C',
      charm: '#FF9E2C'
    },
    sage_celadon: {
      glazeOuter: '#4D8A6F',
      glazeRim: '#ECE8D9',
      glazeInner: '#F6F4E8',
      stoneware: '#A67A5C',
      batter: '#CFE09A',
      topping: '#C95A3B',
      wood: '#855330',
      metal: '#C97E4B',
      charm: '#FFAE42'
    },
    terracotta_ochre: {
      glazeOuter: '#C66239',
      glazeRim: '#F5E7CE',
      glazeInner: '#FBF1DF',
      stoneware: '#825B45',
      batter: '#F2C6B8',
      topping: '#5C3A28',
      wood: '#9F6A3B',
      metal: '#B8C4D0',
      charm: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_cream;
  const charmHex = resolveHex(accentColor, pal.charm);

  const S = scaleVal;
  const rFoot = 0.114 * S;
  const rRim = 0.218 * S;
  const bowlH = 0.205 * bowlDepth * S;
  const footH = 0.022 * S;
  const outerWallThick = 0.011 * S;
  const innerGap = 0.008 * S;
  const innerWallThick = 0.006 * S;
  const totalWall = outerWallThick + innerGap + innerWallThick;
  const floorY = footH + 0.018 * S;
  const rInnerRim = rRim - totalWall;
  const L = strictLayout({
    S, rFoot, rRim, bowlH, footH, outerWallThick, innerGap, innerWallThick, totalWall, floorY, rInnerRim
  });

  const evalOuterR = (y) => {
    const u = Math.max(0, Math.min(1, (y - L.footH) / Math.max(0.01, L.bowlH - L.footH)));
    return L.rFoot * 1.04 + (L.rRim - L.rFoot * 1.04) * Math.pow(u, 0.60) + 0.018 * S * Math.sin(u * Math.PI);
  };
  const evalInnerR = (y) => Math.max(0.03 * S, evalOuterR(y) - L.totalWall);

  const matGlazeOuter = makeMat('mat_bowl_glaze_outer', 'primary_surface', {
    color: pal.glazeOuter,
    roughness: 0.14,
    metalness: 0.04,
    clearcoat: 0.65,
    clearcoatRoughness: 0.12,
    hdrClearcoat: 0.85,
    weathering: roleProfile.weatheringPreset
  });
  const matGlazeRim = makeMat('mat_bowl_glaze_rim', 'secondary_trim', {
    color: pal.glazeRim,
    roughness: 0.16,
    metalness: 0.03,
    clearcoat: 0.55,
    clearcoatRoughness: 0.14
  });
  const matGlazeInner = makeMat('mat_bowl_glaze_inner', 'secondary_trim', {
    color: pal.glazeInner,
    roughness: 0.15,
    metalness: 0.02,
    clearcoat: 0.50,
    clearcoatRoughness: 0.15
  });
  const matStoneware = makeMat('mat_bowl_stoneware', 'stone_mineral', {
    color: pal.stoneware,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'stone'
  });
  const matBatter = makeMat('mat_bowl_batter', 'organic_skin', {
    color: pal.batter,
    roughness: 0.18,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matTopping = makeMat('mat_bowl_topping', 'organic_skin', {
    color: pal.topping,
    roughness: 0.22,
    metalness: 0.03,
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_utensil_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matMetal = makeMat('mat_utensil_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCharm = makeMat('mat_bowl_charm_gem', 'emissive_core', {
    color: charmHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: charmHex,
    emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: charmHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: charmHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_cream;
    const cHex = rHex(applied.accentColor, p.charm);
    if (matByName.mat_bowl_glaze_outer) matByName.mat_bowl_glaze_outer.color.set(p.glazeOuter);
    if (matByName.mat_bowl_glaze_rim) matByName.mat_bowl_glaze_rim.color.set(p.glazeRim);
    if (matByName.mat_bowl_glaze_inner) matByName.mat_bowl_glaze_inner.color.set(p.glazeInner);
    if (matByName.mat_bowl_stoneware) matByName.mat_bowl_stoneware.color.set(p.stoneware);
    if (matByName.mat_bowl_batter) matByName.mat_bowl_batter.color.set(p.batter);
    if (matByName.mat_bowl_topping) matByName.mat_bowl_topping.color.set(p.topping);
    if (matByName.mat_utensil_wood) matByName.mat_utensil_wood.color.set(p.wood);
    if (matByName.mat_utensil_metal) matByName.mat_utensil_metal.color.set(p.metal);
    if (matByName.mat_bowl_charm_gem) {
      matByName.mat_bowl_charm_gem.color.set(cHex);
      setDayEmissive(matByName.mat_bowl_charm_gem, cHex, 0.12);
      setNightEmissive(matByName.mat_bowl_charm_gem, cHex, 1.35);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rFoot * 0.78, 0.004 * S],
    [L.rFoot * 0.84, 0],
    [L.rFoot, 0],
    [L.rFoot * 1.06, L.footH * 0.65],
    [evalOuterR(L.footH + 0.012 * S) + 0.002 * S, L.footH + 0.012 * S],
    [0, L.footH + 0.012 * S]
  ], 22);
  animGroup.add(markNamedPart(makeMesh('bowl_stoneware_foot', footGeo, matStoneware)));
  footGeo.dispose();

  const outerPts = [[0, L.footH + 0.006 * S]];
  const bodySteps = 10;
  const bodyTopY = L.bowlH - 0.010 * S;
  for (let i = 0; i <= bodySteps; i++) {
    const y = L.footH + 0.006 * S + (i / bodySteps) * (bodyTopY - L.footH - 0.006 * S);
    outerPts.push([evalOuterR(y), y]);
  }
  for (let i = bodySteps; i >= 0; i--) {
    const y = L.footH + 0.010 * S + (i / bodySteps) * (bodyTopY - L.footH - 0.010 * S);
    outerPts.push([Math.max(0.02 * S, evalOuterR(y) - L.outerWallThick), y]);
  }
  outerPts.push([0, L.footH + 0.010 * S]);
  const outerGeo = makeLatheProfile(outerPts, 24);
  const outerMesh = markNamedPart(makeMesh('bowl_exterior_body', outerGeo, matGlazeOuter));
  animGroup.add(outerMesh);
  outerGeo.dispose();

  const innerPts = [[0, L.floorY - 0.006 * S]];
  const innerTopY = L.bowlH - 0.012 * S;
  for (let i = 0; i <= bodySteps; i++) {
    const y = L.floorY - 0.006 * S + (i / bodySteps) * (innerTopY - L.floorY + 0.006 * S);
    innerPts.push([evalInnerR(y) + L.innerWallThick, y]);
  }
  for (let i = bodySteps; i >= 0; i--) {
    const y = L.floorY + (i / bodySteps) * (innerTopY - L.floorY);
    innerPts.push([evalInnerR(y), y]);
  }
  innerPts.push([0, L.floorY]);
  const innerGeo = makeLatheProfile(innerPts, 24);
  animGroup.add(markNamedPart(makeMesh('bowl_interior_glaze', innerGeo, matGlazeInner)));
  innerGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rInnerRim - 0.003 * S, L.bowlH - 0.018 * S],
    [L.rRim + 0.009 * S, L.bowlH - 0.014 * S],
    [L.rRim + 0.014 * S, L.bowlH - 0.002 * S],
    [L.rRim + 0.006 * S, L.bowlH + 0.012 * S],
    [L.rInnerRim + 0.006 * S, L.bowlH + 0.012 * S],
    [L.rInnerRim - 0.003 * S, L.bowlH - 0.002 * S],
    [L.rInnerRim - 0.003 * S, L.bowlH - 0.018 * S]
  ], 24));
  animGroup.add(markNamedPart(makeMesh('bowl_rolled_rim', rimGeo, matGlazeRim)));
  rimGeo.dispose();

  for (const [tag, yFrac] of [['upper', 0.74], ['lower', 0.34]]) {
    const yBand = L.footH + (L.bowlH - L.footH) * yFrac;
    const rBand = evalOuterR(yBand);
    const bandGeo = makeLatheProfile([
      [rBand - 0.004 * S, yBand - 0.009 * S],
      [rBand + 0.007 * S, yBand - 0.006 * S],
      [rBand + 0.009 * S, yBand],
      [rBand + 0.007 * S, yBand + 0.006 * S],
      [rBand - 0.004 * S, yBand + 0.009 * S]
    ], 24);
    animGroup.add(makeMesh(`bowl_glaze_band_${tag}`, bandGeo, matGlazeRim));
    bandGeo.dispose();
  }

  const spoutPts = [
    [-(L.rRim - 0.018 * S), L.bowlH - 0.014 * S, 0],
    [-(L.rRim + 0.014 * S), L.bowlH - 0.008 * S, 0],
    [-(L.rRim + 0.036 * S), L.bowlH + 0.004 * S, 0]
  ];
  const spoutGeo = makeTaperedTube(spoutPts, [0.026 * S, 0.022 * S, 0.014 * S], 10, 10, {
    profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true
  });
  animGroup.add(markNamedPart(makeMesh('bowl_pouring_spout', spoutGeo, matGlazeRim)));
  spoutGeo.dispose();

  const hTopY = L.footH + (L.bowlH - L.footH) * 0.76;
  const hBotY = L.footH + (L.bowlH - L.footH) * 0.28;
  const rHTop = evalOuterR(hTopY);
  const rHBot = evalOuterR(hBotY);
  const handlePts = [
    [rHTop - 0.018 * S, hTopY, 0],
    [rHTop + 0.028 * S, hTopY + 0.010 * S, 0],
    [rHTop + 0.058 * S, (hTopY + hBotY) * 0.56, 0],
    [rHBot + 0.052 * S, (hTopY + hBotY) * 0.40, 0],
    [rHBot + 0.024 * S, hBotY - 0.004 * S, 0],
    [rHBot - 0.018 * S, hBotY, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.018 * S, 0.016 * S, 0.015 * S, 0.015 * S, 0.016 * S, 0.018 * S], 14, 10, {
    profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, 1], capEnds: true
  });
  animGroup.add(markNamedPart(makeMesh('bowl_loop_handle', handleGeo, matGlazeOuter)));
  handleGeo.dispose();

  const bolsterGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.75, scaleY: 1.15, scaleZ: 1.25, seed: 3 });
  const bolsterTop = makeMesh('handle_bolster_top', bolsterGeo, matGlazeRim);
  bolsterTop.position.set(rHTop + 0.002 * S, hTopY, 0);
  animGroup.add(bolsterTop);
  const bolsterBot = makeMesh('handle_bolster_bot', bolsterGeo, matGlazeRim);
  bolsterBot.position.set(rHBot + 0.002 * S, hBotY, 0);
  animGroup.add(bolsterBot);
  bolsterGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.028 * S, 0.028 * S, 0.005 * S, 1, 2.6));
  const charmBezel = makeMesh('bowl_hearth_charm_bezel', bezelGeo, matMetal);
  charmBezel.position.set(rHTop + 0.036 * S, hTopY + 0.018 * S, 0);
  animGroup.add(charmBezel);
  bezelGeo.dispose();

  const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  const charmGem = markNamedPart(makeMesh('bowl_hearth_charm_gem', charmGeo, matCharm, false));
  charmGem.position.set(rHTop + 0.042 * S, hTopY + 0.024 * S, 0);
  animGroup.add(charmGem);
  charmGeo.dispose();

  const fluteY = L.footH + (L.bowlH - L.footH) * 0.54;
  const rFlute = evalOuterR(fluteY);
  const fluteGeo = makeRoundedBox(0.016 * S, (L.bowlH - L.footH) * 0.28, 0.020 * S, 0.007 * S, 2, 2.4);
  const fluteAngles = [38, 128, 165, 205, 242, 322];
  for (let i = 0; i < fluteAngles.length; i++) {
    const a = (fluteAngles[i] * Math.PI) / 180;
    const flute = makeMesh(`bowl_belly_flute_${i + 1}`, fluteGeo, matGlazeRim);
    flute.position.set(Math.cos(a) * (rFlute - 0.002 * S), fluteY, Math.sin(a) * (rFlute - 0.002 * S));
    flute.rotation.y = -a;
    animGroup.add(flute);
  }
  fluteGeo.dispose();

  const dripY = L.footH + 0.018 * S;
  const rDrip = evalOuterR(dripY);
  const dripGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.72, scaleY: 1.45, scaleZ: 0.85, seed: 11 });
  for (const [di, deg, dy] of [[1, 62, 0.0], [2, 145, -0.004], [3, 228, 0.003], [4, 304, -0.002]]) {
    const a = (deg * Math.PI) / 180;
    const drip = makeMesh(`bowl_glaze_drip_${di}`, dripGeo, matGlazeOuter);
    drip.position.set(Math.cos(a) * (rDrip + 0.001 * S), dripY + dy * S, Math.sin(a) * (rDrip + 0.001 * S));
    drip.rotation.y = -a;
    animGroup.add(drip);
  }
  dripGeo.dispose();

  const medGeo = makeLatheProfile([
    [0, L.floorY + 0.006 * S],
    [L.rFoot * 0.42, L.floorY + 0.006 * S],
    [L.rFoot * 0.46, L.floorY + 0.001 * S],
    [0, L.floorY + 0.001 * S]
  ], 16);
  animGroup.add(makeMesh('bowl_inner_medallion', medGeo, matGlazeRim));
  medGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_bowl_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FAF3E6';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3B4859';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO.4', w * 0.5, h * 0.44, w * 0.56);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = '#8C5B32';
    ctx2d.fillText('KILN', w * 0.5, h * 0.65, w * 0.52);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.08 });
  mountSurfaceDecal('bowl_front_crest', outerMesh, matCrestDecal, [0.072 * S, 0.072 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (batterFill > 0.05) {
    const batterY = L.floorY + (L.bowlH - L.floorY - 0.028 * S) * batterFill;
    const batterPts = [[0, L.floorY + 0.006 * S]];
    const bSteps = 5;
    for (let i = 0; i <= bSteps; i++) {
      const y = L.floorY + 0.006 * S + (i / bSteps) * (batterY - L.floorY - 0.006 * S);
      batterPts.push([evalInnerR(y) - 0.003 * S, y]);
    }
    batterPts.push([evalInnerR(batterY) * 0.52, batterY + 0.008 * S]);
    batterPts.push([0, batterY + 0.012 * S]);
    const batterGeo = makeLatheProfile(batterPts, 20);
    animGroup.add(markNamedPart(makeMesh('bowl_batter_body', batterGeo, matBatter)));
    batterGeo.dispose();

    const rSurf = evalInnerR(batterY) * 0.72;
    const swirlPts = [];
    for (let k = 0; k <= 12; k++) {
      const t = k / 12;
      const ang = t * Math.PI * 2.4;
      const rr = rSurf * (1 - t * 0.78);
      swirlPts.push([Math.cos(ang) * rr, batterY + 0.006 * S + t * 0.014 * S, Math.sin(ang) * rr]);
    }
    const swirlGeo = makeTaperedTube(swirlPts, [0.012 * S, 0.015 * S, 0.008 * S], 16, 8, { profile: 'round', capEnds: true });
    animGroup.add(makeMesh('bowl_batter_swirl', swirlGeo, matBatter));
    swirlGeo.dispose();

    const patGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.034 * S, 0.006 * S, 2, 2.3);
    const butterPat = makeMesh('bowl_butter_pat', patGeo, matGlazeRim);
    butterPat.position.set(-0.022 * S, batterY + 0.012 * S, 0.032 * S);
    butterPat.rotation.set((rand() - 0.5) * 0.10, 0.42, (rand() - 0.5) * 0.10);
    animGroup.add(butterPat);
    patGeo.dispose();

    const berryGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 0.88, seed: 19 });
    for (const [ti, tx, tz] of [[1, 0.044, 0.038], [2, -0.052, -0.024], [3, 0.018, -0.046]]) {
      const berry = makeMesh(`bowl_batter_berry_${ti}`, berryGeo, matTopping);
      berry.position.set(tx * S, batterY + 0.008 * S, tz * S);
      berry.rotation.set((rand() - 0.5) * 0.12, ti * 1.1, (rand() - 0.5) * 0.12);
      animGroup.add(berry);
    }
    berryGeo.dispose();
  }

  if (hasUtensilSet) {
    const spoonGroup = makeGroup('utensil_wooden_spoon');
    const pBot = new THREE.Vector3(-0.028 * S, L.floorY + 0.028 * S, 0.016 * S);
    const pRim = new THREE.Vector3(L.rInnerRim * 0.66, L.bowlH - 0.008 * S, -L.rInnerRim * 0.58);
    const sDir = new THREE.Vector3().subVectors(pRim, pBot).normalize();
    const pTip = new THREE.Vector3().copy(pRim).addScaledVector(sDir, 0.135 * S);
    const pMid = new THREE.Vector3().lerpVectors(pBot, pTip, 0.48);

    const shaftGeo = makeTaperedTube(
      [[pBot.x, pBot.y, pBot.z], [pMid.x, pMid.y, pMid.z], [pTip.x, pTip.y, pTip.z]],
      [0.010 * S, 0.011 * S, 0.013 * S],
      10, 8, { profile: 'd_trim', aspect: 0.85, capEnds: true }
    );
    spoonGroup.add(markNamedPart(makeMesh('spoon_wood_handle', shaftGeo, matWood)));
    shaftGeo.dispose();

    const scoopGeo = makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.82, scaleY: 0.42, scaleZ: 1.25, seed: 5 });
    const scoop = makeMesh('spoon_wood_head', scoopGeo, matWood);
    scoop.position.copy(pBot);
    scoop.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, -1), sDir);
    spoonGroup.add(scoop);
    scoopGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.013 * S, 0.0035 * S, 6, 12);
    const spoonRing = makeMesh('spoon_hang_ring', ringGeo, matMetal);
    spoonRing.position.copy(pTip).addScaledVector(sDir, 0.006 * S);
    spoonRing.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), sDir);
    spoonGroup.add(spoonRing);
    ringGeo.dispose();
    animGroup.add(spoonGroup);

    const whiskGroup = makeGroup('utensil_wire_whisk');
    const wBot = new THREE.Vector3(0.036 * S, L.floorY + 0.048 * S, 0.022 * S);
    const wRim = new THREE.Vector3(-L.rInnerRim * 0.56, L.bowlH - 0.006 * S, -L.rInnerRim * 0.68);
    const wDir = new THREE.Vector3().subVectors(wRim, wBot).normalize();
    const wBase = new THREE.Vector3().copy(wBot).addScaledVector(wDir, 0.095 * S);
    const wTip = new THREE.Vector3().copy(wRim).addScaledVector(wDir, 0.118 * S);

    const wHandleGeo = makeTaperedTube(
      [[wBase.x, wBase.y, wBase.z], [wRim.x, wRim.y, wRim.z], [wTip.x, wTip.y, wTip.z]],
      [0.011 * S, 0.015 * S, 0.013 * S],
      10, 10, { profile: 'round', capEnds: true }
    );
    whiskGroup.add(markNamedPart(makeMesh('whisk_handle', wHandleGeo, matWood)));
    wHandleGeo.dispose();

    const wFerruleEnd = new THREE.Vector3().copy(wBase).addScaledVector(wDir, 0.026 * S);
    const wFerruleGeo = makeTaperedTube(
      [[wBase.x, wBase.y, wBase.z], [wFerruleEnd.x, wFerruleEnd.y, wFerruleEnd.z]],
      [0.013 * S, 0.014 * S],
      6, 10, { profile: 'round', capEnds: true }
    );
    whiskGroup.add(makeMesh('whisk_ferrule', wFerruleGeo, matMetal));
    wFerruleGeo.dispose();

    const wUp = Math.abs(wDir.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const wRight = new THREE.Vector3().crossVectors(wDir, wUp).normalize();
    const wFwd = new THREE.Vector3().crossVectors(wRight, wDir).normalize();
    const loopLen = 0.095 * S;
    const rLoopMax = 0.036 * S;

    for (let wi = 0; wi < 4; wi++) {
      const a = (wi * Math.PI) / 4;
      const sideVec = new THREE.Vector3().addScaledVector(wRight, Math.cos(a)).addScaledVector(wFwd, Math.sin(a));
      const wirePts = [];
      for (let k = 0; k <= 8; k++) {
        const t = k / 8;
        const theta = t * Math.PI;
        const along = -Math.sin(theta) * loopLen;
        const radial = Math.sin(theta * 2) * rLoopMax * (t < 0.5 ? 1 : -1) * 0.5 + Math.cos(theta) * (t === 0 || t === 1 ? 0 : 0);
        const sSign = k <= 4 ? 1 : -1;
        const uLoop = k <= 4 ? k / 4 : (8 - k) / 4;
        const radOut = Math.sin(uLoop * Math.PI * 0.82) * rLoopMax * sSign;
        const axial = -uLoop * loopLen;
        const pt = new THREE.Vector3().copy(wBase).addScaledVector(wDir, axial).addScaledVector(sideVec, radOut + radial * 0);
        wirePts.push([pt.x, pt.y, pt.z]);
      }
      const wireGeo = makeTaperedTube(wirePts, 0.0028 * S, 12, 6, { profile: 'round', capEnds: true });
      whiskGroup.add(makeMesh(`whisk_wire_${wi + 1}`, wireGeo, matMetal));
      wireGeo.dispose();
    }
    animGroup.add(whiskGroup);
  }

  addSocket('pickup_center', animGroup, [0, L.bowlH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('interior_socket', animGroup, [0, L.floorY + (L.bowlH - L.floorY) * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_mixing_bowl_main',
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