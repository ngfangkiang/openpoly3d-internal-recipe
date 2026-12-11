// Asset: terracotta_pot_stack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'terracotta_pot_stack',
  name: 'Terracotta Pot Stack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_prop', 'gardening_supply', 'customizable_colorway'],
  sceneTags: ['terracotta', 'pot', 'garden', 'ceramic', 'clay', 'stack', 'craft', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top rim center of the stacked terracotta pots for seedlings or small props',
    slot_1: 'Side companion saucer staging spot for small garden tools or seed packets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tuscan_clay',
      options: ['tuscan_clay', 'sunbaked_ochre', 'sage_glazed']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 5,
      step: 1
    },
    hasGardenTools: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tuscan Garden Stack',
      values: { colorway: 'tuscan_clay', accentColor: '', stackCount: 3, hasGardenTools: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Twin Pots',
      values: { colorway: 'sunbaked_ochre', accentColor: '', stackCount: 2, hasGardenTools: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Tall Greenhouse Tower',
      values: { colorway: 'sage_glazed', accentColor: '', stackCount: 5, hasGardenTools: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Twilight Firefly Stack',
      values: { colorway: 'tuscan_clay', accentColor: '#FF9E2C', stackCount: 4, hasGardenTools: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Glazed Quad Stack',
      values: { colorway: 'sage_glazed', accentColor: '#56A846', stackCount: 4, hasGardenTools: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_potting_bench',
    'brass_watering_can',
    'bag_of_potting_soil',
    'herb_seedling_planter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
    makeTaperedTube, makeSmoothBlob, makeCurvedPatch, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tuscan_clay', 'sunbaked_ochre', 'sage_glazed'], 'tuscan_clay');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackCount = clampInt(options.stackCount, 2, 5, 3);
  const hasGardenTools = options.hasGardenTools !== undefined ? Boolean(options.hasGardenTools) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackCount, hasGardenTools, nightMode, scale: scaleVal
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
    tuscan_clay: {
      clay: '#C86D4A',
      clayAlt: '#B55B3B',
      glaze: '#3E7A6B',
      soil: '#4B3626',
      foliage: '#56A846',
      wood: '#9C6B3F',
      twine: '#C9B08A',
      steel: '#AEB9C4',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    sunbaked_ochre: {
      clay: '#D68B4C',
      clayAlt: '#BF7339',
      glaze: '#2F6FD6',
      soil: '#523B29',
      foliage: '#63B34C',
      wood: '#8C5E36',
      twine: '#D8C39E',
      steel: '#B8C4D0',
      brass: '#E0AE52',
      glow: '#FFB347'
    },
    sage_glazed: {
      clay: '#B86A50',
      clayAlt: '#A35A42',
      glaze: '#5E8C75',
      soil: '#423022',
      foliage: '#4FA35B',
      wood: '#7A5230',
      twine: '#C4AF8C',
      steel: '#A6B4C2',
      brass: '#CCA04E',
      glow: '#7CE8FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tuscan_clay;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.022 * S;
  const rSaucerBot = 0.172 * S;
  const rSaucerOut = 0.205 * S;
  const saucerH = 0.042 * S;
  const saucerFloorY = footH + 0.015 * S;

  const potH = 0.245 * S;
  const rPotBot = 0.118 * S;
  const rPotRim = 0.176 * S;
  const nestStep = potH * 0.34;
  const stackTopY = saucerFloorY + (stackCount - 1) * nestStep + potH;

  const rCompSaucer = 0.088 * S;
  const compPotH = 0.125 * S;
  const rCompBot = 0.054 * S;
  const rCompRim = 0.078 * S;
  const compDist = rSaucerOut + rCompSaucer + 0.022 * S;
  const compAngle = -0.58;
  const compX = Math.sin(compAngle) * compDist;
  const compZ = Math.cos(compAngle) * compDist;

  const rSideBot = 0.064 * S;
  const rSideRim = 0.096 * S;
  const sidePotH = 0.162 * S;
  const sideTiltAlpha = Math.atan2(rSideRim - rSideBot, sidePotH);
  const sideDist = rSaucerOut + sidePotH * 0.56 + 0.042 * S;
  const sideAngle = 1.05;
  const sideX = Math.sin(sideAngle) * sideDist;
  const sideZ = Math.cos(sideAngle) * sideDist;

  const rSpool = 0.062 * S;
  const spoolH = 0.124 * S;
  const spoolDist = rSaucerOut + rSpool + 0.028 * S;
  const spoolAngle = -2.25;
  const spoolX = Math.sin(spoolAngle) * spoolDist;
  const spoolZ = Math.cos(spoolAngle) * spoolDist;

  const rLantern = 0.056 * S;
  const lanternH = 0.135 * S;
  const lanternDist = rSaucerOut + rLantern + 0.032 * S;
  const lanternAngle = 0.36;
  const lanternX = Math.sin(lanternAngle) * lanternDist;
  const lanternZ = Math.cos(lanternAngle) * lanternDist;

  const L = strictLayout({
    S,
    stackCount,
    hasGardenTools: hasGardenTools ? 1 : 0,
    footH,
    rSaucerBot,
    rSaucerOut,
    saucerH,
    saucerFloorY,
    potH,
    rPotBot,
    rPotRim,
    nestStep,
    stackTopY,
    rCompSaucer,
    compPotH,
    rCompBot,
    rCompRim,
    compX,
    compZ,
    rSideBot,
    rSideRim,
    sidePotH,
    sideTiltAlpha,
    sideX,
    sideZ,
    rSpool,
    spoolH,
    spoolX,
    spoolZ,
    rLantern,
    lanternH,
    lanternX,
    lanternZ
  });

  const matClay = makeMat('mat_terracotta_clay', 'stone_mineral', {
    color: pal.clay,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matClayAlt = makeMat('mat_terracotta_alt', 'primary_surface', {
    color: pal.clayAlt,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matGlaze = makeMat('mat_ceramic_glaze', 'secondary_trim', {
    color: pal.glaze,
    roughness: 0.24,
    metalness: 0.06,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18
  });
  const matSoil = makeMat('mat_potting_soil', 'stone_mineral', {
    color: pal.soil,
    roughness: 0.92,
    metalness: 0.0,
    microTexture: true,
    microKind: 'bark',
    aoMode: 'warm'
  });
  const matFoliage = makeMat('mat_sprout_foliage', 'organic_skin', {
    color: pal.foliage,
    roughness: 0.46,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_tool_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    aoMode: 'warm'
  });
  const matTwine = makeMat('mat_jute_twine', 'cloth_accent', {
    color: pal.twine,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket',
    aoMode: 'warm'
  });
  const matSteel = makeMat('mat_trowel_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_garden_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF3FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_garden_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.4 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tuscan_clay;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_terracotta_clay) matByName.mat_terracotta_clay.color.set(p.clay);
    if (matByName.mat_terracotta_alt) matByName.mat_terracotta_alt.color.set(p.clayAlt);
    if (matByName.mat_ceramic_glaze) matByName.mat_ceramic_glaze.color.set(p.glaze);
    if (matByName.mat_potting_soil) matByName.mat_potting_soil.color.set(p.soil);
    if (matByName.mat_sprout_foliage) matByName.mat_sprout_foliage.color.set(p.foliage);
    if (matByName.mat_tool_wood) matByName.mat_tool_wood.color.set(p.wood);
    if (matByName.mat_jute_twine) matByName.mat_jute_twine.color.set(p.twine);
    if (matByName.mat_trowel_steel) matByName.mat_trowel_steel.color.set(p.steel);
    if (matByName.mat_garden_brass) matByName.mat_garden_brass.color.set(p.brass);
    if (matByName.mat_garden_glow) {
      matByName.mat_garden_glow.color.set(gHex);
      setDayEmissive(matByName.mat_garden_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_garden_glow, gHex, 1.4);
    }
  });

  const radialSeg = lodSeg(22, 12);

  // 1. Ceramic Pot-Feet & Grounded Terracotta Drainage Saucer
  const potFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH, 0.044 * S, 0.008 * S, 2, 2.35, 0.88));
  for (let fi = 0; fi < 3; fi++) {
    const ang = (fi / 3) * Math.PI * 2 + 0.35;
    const rFootOrbit = L.rSaucerBot * 0.78;
    const foot = makeMesh(`saucer_foot_${fi + 1}`, potFootGeo, matClayAlt);
    foot.position.set(Math.sin(ang) * rFootOrbit, L.footH * 0.5, Math.cos(ang) * rFootOrbit);
    foot.rotation.y = ang;
    animGroup.add(foot);
  }
  potFootGeo.dispose();

  const saucerPts = [
    [0, 0],
    [L.rSaucerBot * 0.96, 0],
    [L.rSaucerBot, 0.006 * S],
    [L.rSaucerOut, L.saucerH * 0.86],
    [L.rSaucerOut - 0.004 * S, L.saucerH],
    [L.rSaucerOut - 0.017 * S, L.saucerH],
    [L.rSaucerBot - 0.012 * S, 0.017 * S],
    [0, 0.017 * S]
  ];
  const saucerGeo = makeLatheProfile(saucerPts, radialSeg, null, 38);
  const saucerMesh = markNamedPart(makeMesh('pot_base_saucer', saucerGeo, matClayAlt));
  saucerMesh.position.set(0, L.footH - 0.003 * S, 0);
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  // 2. Main Nested Terracotta Pot Stack (2..5 pots)
  const makePotGeo = (rBot, rRim, h, segs) => {
    const collarH = h * 0.22;
    const rBodyTop = rRim * 0.915;
    const rWallIn = rRim * 0.84;
    const rFloorIn = rBot * 0.84;
    const pts = [
      [0, 0],
      [rBot * 0.94, 0],
      [rBot, 0.008 * S],
      [rBot + (rBodyTop - rBot) * 0.52, h * 0.44],
      [rBodyTop, h - collarH],
      [rRim * 0.99, h - collarH + 0.004 * S],
      [rRim, h - collarH * 0.45],
      [rRim * 0.992, h - 0.005 * S],
      [rRim * 0.945, h],
      [rWallIn, h],
      [rWallIn - 0.004 * S, h - collarH],
      [rFloorIn, h * 0.22],
      [0, h * 0.22]
    ];
    return makeLatheProfile(pts, segs, null, 34);
  };

  const mainPotGeo = makePotGeo(L.rPotBot, L.rPotRim, L.potH, radialSeg);
  let basePotMesh = null;
  let topPotPivotPos = [0, L.saucerFloorY, 0];
  let topPotTilt = [0, 0];

  for (let i = 0; i < L.stackCount; i++) {
    const potMat = i % 2 === 0 ? matClay : matClayAlt;
    const yPos = L.saucerFloorY - 0.003 * S + i * L.nestStep;
    const tiltX = i === 0 ? 0 : ((i % 2 === 1 ? 1 : -1) * 0.042 + (rand() - 0.5) * 0.022);
    const tiltZ = i === 0 ? 0 : ((i % 2 === 0 ? 1 : -1) * 0.036 + (rand() - 0.5) * 0.022);
    const offX = i === 0 ? 0 : Math.sin(i * 1.9) * 0.007 * S;
    const offZ = i === 0 ? 0 : Math.cos(i * 1.9) * 0.007 * S;

    const potGroup = makeGroup(`terracotta_pot_${i + 1}_grp`);
    potGroup.position.set(offX, yPos, offZ);
    potGroup.rotation.set(tiltX, i * 0.48, tiltZ);
    animGroup.add(potGroup);

    const potMesh = markNamedPart(makeMesh(`terracotta_pot_${i + 1}`, mainPotGeo, potMat));
    potGroup.add(potMesh);
    if (i === 0) basePotMesh = potMesh;

    // Sculpted glossy glazed collar band around each pot's upper shoulder
    const rBand = L.rPotRim + 0.0045 * S;
    const bandY = L.potH * 0.87;
    const bandPts = [];
    const bandSegs = lodSeg(18, 12);
    for (let bi = 0; bi < bandSegs; bi++) {
      const a = (bi / bandSegs) * Math.PI * 2;
      bandPts.push([Math.cos(a) * rBand, bandY, Math.sin(a) * rBand]);
    }
    const bandGeo = makeTaperedTube(bandPts, 0.0075 * S, bandSegs, 6, {
      closed: true,
      profile: 'strap',
      aspect: 1.55,
      normalHint: [0, 1, 0]
    });
    const bandMesh = makeMesh(`pot_glaze_band_${i + 1}`, bandGeo, i % 2 === 0 ? matGlaze : matBrass);
    potGroup.add(bandMesh);
    bandGeo.dispose();

    if (i === L.stackCount - 1) {
      topPotPivotPos = [offX, yPos, offZ];
      topPotTilt = [tiltX, tiltZ];
    }
  }
  mainPotGeo.dispose();

  // Potter's kiln stamp decals on front (+Z) and back (-Z) of the hero base pot
  const matStampDecal = makeCanvasDecal('mat_potter_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#5A2D1A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E8C59B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.37, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F3D8B6';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CLAY', w * 0.5, h * 0.46, w * 0.58);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('NO.4', w * 0.5, h * 0.68, w * 0.48);
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.04, clipCircle: true });

  if (basePotMesh) {
    mountSurfaceDecal('pot_front_stamp', basePotMesh, matStampDecal, [0.072 * S, 0.072 * S], {
      face: '+z',
      shape: 'circle',
      offsetUV: [0, -0.015 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
    mountSurfaceDecal('pot_back_stamp', basePotMesh, matStampDecal, [0.062 * S, 0.062 * S], {
      face: '-z',
      shape: 'circle',
      offsetUV: [0, -0.015 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 3. Top Pot Soil Mound & Stylized Seedling Sprout (Top-down hero detail)
  const topCrownGroup = makeGroup('top_pot_crown_grp');
  topCrownGroup.position.set(topPotPivotPos[0], topPotPivotPos[1], topPotPivotPos[2]);
  topCrownGroup.rotation.set(topPotTilt[0], 0, topPotTilt[1]);
  animGroup.add(topCrownGroup);

  const soilGeo = makeSmoothBlob(L.rPotRim * 0.78, {
    wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.4, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 11
  });
  const soilMesh = markNamedPart(makeMesh('top_pot_soil', soilGeo, matSoil));
  soilMesh.position.set(0, L.potH * 0.84, 0);
  topCrownGroup.add(soilMesh);
  soilGeo.dispose();

  const stemGeo = makeTaperedTube(
    [[0, L.potH * 0.83, 0], [0.006 * S, L.potH * 0.96, 0.004 * S], [-0.003 * S, L.potH * 1.12, 0.008 * S]],
    [0.010 * S, 0.008 * S, 0.005 * S],
    10, 6
  );
  const stemMesh = markNamedPart(makeMesh('sprout_stem', stemGeo, matFoliage));
  topCrownGroup.add(stemMesh);
  stemGeo.dispose();

  const leafGeo = makeSmoothBlob(0.038 * S, {
    wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 1.45, scaleY: 0.28, scaleZ: 0.72, seed: 19
  });
  const leafAngles = [0.25, 2.35, -1.85];
  for (let li = 0; li < 3; li++) {
    const la = leafAngles[li];
    const leaf = makeMesh(`sprout_leaf_${li + 1}`, leafGeo, matFoliage);
    const lScale = li === 2 ? 0.78 : 1.0;
    leaf.scale.set(lScale, lScale, lScale);
    leaf.position.set(
      Math.cos(la) * 0.036 * S,
      L.potH * (1.08 + li * 0.022),
      Math.sin(la) * 0.036 * S + 0.006 * S
    );
    leaf.rotation.set(0.24, -la, 0.32);
    topCrownGroup.add(leaf);
  }
  leafGeo.dispose();

  // 4. Companion Mini Pot & Glowing Ceramic Dew-Marker (Always present for rich composition & nightMode)
  const compGroup = makeGroup('companion_mini_grp');
  compGroup.position.set(L.compX, 0, L.compZ);
  animGroup.add(compGroup);

  const compSaucerPts = [
    [0, 0],
    [L.rCompSaucer * 0.82, 0],
    [L.rCompSaucer, 0.022 * S],
    [L.rCompSaucer - 0.010 * S, 0.024 * S],
    [L.rCompSaucer * 0.72, 0.010 * S],
    [0, 0.010 * S]
  ];
  const compSaucerGeo = makeLatheProfile(compSaucerPts, lodSeg(16, 10), null, 36);
  const compSaucer = markNamedPart(makeMesh('companion_mini_saucer', compSaucerGeo, matGlaze));
  compGroup.add(compSaucer);
  compSaucerGeo.dispose();

  const compPotGeo = makePotGeo(L.rCompBot, L.rCompRim, L.compPotH, lodSeg(18, 10));
  const compPot = markNamedPart(makeMesh('companion_mini_pot', compPotGeo, matClay));
  compPot.position.set(0, 0.008 * S, 0);
  compGroup.add(compPot);
  compPotGeo.dispose();

  const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.018 * S, 0)));
  for (const [pi, px, pz, ps] of [[1, 0.024, 0.016, 1.0], [2, -0.022, -0.012, 0.82]]) {
    const peb = makeMesh(`companion_pebble_${pi}`, pebbleGeo, matClayAlt);
    peb.scale.set(ps * 1.15, ps * 0.7, ps);
    peb.position.set(px * S, L.compPotH * 0.34, pz * S);
    peb.rotation.set(0.3 * pi, 1.1 * pi, 0.2 * pi);
    compGroup.add(peb);
  }
  pebbleGeo.dispose();

  // Miniature brass-ringed solar dew-stone resting on the saucer rim ledge (guarantees localized nightEmissive)
  const glowCollarGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 14);
  const glowCollar = markNamedPart(makeMesh('garden_glow_collar', glowCollarGeo, matBrass));
  glowCollar.rotation.x = Math.PI * 0.5;
  glowCollar.position.set(-L.rSaucerOut * 0.78, L.saucerFloorY + 0.016 * S, L.rSaucerOut * 0.55);
  animGroup.add(glowCollar);
  glowCollarGeo.dispose();

  const glowStoneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 1)));
  const glowStone = markNamedPart(makeMesh('garden_glow_stone', glowStoneGeo, matGlow, false));
  glowStone.scale.set(1.0, 0.78, 1.0);
  glowStone.position.set(-L.rSaucerOut * 0.78, L.saucerFloorY + 0.028 * S, L.rSaucerOut * 0.55);
  animGroup.add(glowStone);
  glowStoneGeo.dispose();

  // 5. Optional Garden Tools, Side Resting Pot, Twine Spool & Firefly Jar (hasGardenTools)
  const toolsGroup = makeGroup('garden_tools_cluster');
  if (hasGardenTools) {
    animGroup.add(toolsGroup);

    // 5a. Side-Resting Terracotta Pot (mathematically tangent to y = 0 along entire wall)
    const sidePotGroup = makeGroup('side_pot_grp');
    sidePotGroup.position.set(L.sideX, L.rSideBot * Math.cos(L.sideTiltAlpha), L.sideZ);
    sidePotGroup.rotation.set(0, -0.42, -(Math.PI * 0.5 - L.sideTiltAlpha));
    toolsGroup.add(sidePotGroup);

    const sidePotGeo = makePotGeo(L.rSideBot, L.rSideRim, L.sidePotH, lodSeg(18, 12));
    const sidePotMesh = markNamedPart(makeMesh('side_resting_pot', sidePotGeo, matClayAlt));
    sidePotGroup.add(sidePotMesh);
    sidePotGeo.dispose();

    const spillGeo = makeSmoothBlob(0.056 * S, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.1, scaleX: 1.25, scaleY: 0.36, scaleZ: 1.05, seed: 29
    });
    const spillMesh = makeMesh('spilled_soil_mound', spillGeo, matSoil);
    spillMesh.position.set(
      L.sideX + Math.cos(-0.42) * L.sidePotH * 0.96,
      0.018 * S,
      L.sideZ - Math.sin(-0.42) * L.sidePotH * 0.96
    );
    toolsGroup.add(spillMesh);
    spillGeo.dispose();

    // 5b. Hand Trowel leaning against main stack rim
    const trowelGroup = makeGroup('garden_trowel_grp');
    trowelGroup.position.set(L.rSaucerOut * 0.42, 0.014 * S, L.rSaucerOut * 0.98);
    trowelGroup.rotation.set(-0.34, 0.38, -0.18);
    toolsGroup.add(trowelGroup);

    const bladeGeo = makeCurvedPatch(0.068 * S, 0.145 * S, 0.007 * S, 0.36, 0.08, { segX: 8, segY: 8, oval: 0.72 });
    const bladeMesh = markNamedPart(makeMesh('trowel_blade', bladeGeo, matSteel));
    bladeMesh.position.set(0, 0.072 * S, 0);
    trowelGroup.add(bladeMesh);
    bladeGeo.dispose();

    const ferruleGeo = makeLatheProfile(
      [[0, 0], [0.012 * S, 0], [0.015 * S, 0.032 * S], [0.013 * S, 0.038 * S], [0, 0.038 * S]],
      12
    );
    const ferruleMesh = makeMesh('trowel_ferrule', ferruleGeo, matBrass);
    ferruleMesh.position.set(0, 0.136 * S, 0);
    trowelGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const handleGeo = makeLatheProfile(
      [[0, 0], [0.013 * S, 0], [0.018 * S, 0.045 * S], [0.020 * S, 0.095 * S], [0.015 * S, 0.118 * S], [0, 0.122 * S]],
      14
    );
    const handleMesh = markNamedPart(makeMesh('trowel_handle', handleGeo, matWood));
    handleMesh.position.set(0, 0.170 * S, 0);
    trowelGroup.add(handleMesh);
    handleGeo.dispose();

    const hangRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0035 * S, 6, 12);
    const hangRing = makeMesh('trowel_hang_ring', hangRingGeo, matBrass);
    hangRing.position.set(0, 0.296 * S, 0);
    trowelGroup.add(hangRing);
    hangRingGeo.dispose();

    // 5c. Jute Twine Spool (back-left detail for back_34 & top_down)
    const spoolGroup = makeGroup('twine_spool_grp');
    spoolGroup.position.set(L.spoolX, 0, L.spoolZ);
    toolsGroup.add(spoolGroup);

    const flangeGeo = makeLatheProfile(
      [[0, 0], [L.rSpool, 0], [L.rSpool, 0.014 * S], [L.rSpool * 0.92, 0.018 * S], [0, 0.018 * S]],
      lodSeg(16, 10)
    );
    const flangeBot = makeMesh('twine_spool_flange_bot', flangeGeo, matWood);
    spoolGroup.add(flangeBot);
    const flangeTop = makeMesh('twine_spool_flange_top', flangeGeo, matWood);
    flangeTop.position.set(0, L.spoolH - 0.018 * S, 0);
    spoolGroup.add(flangeTop);
    flangeGeo.dispose();

    const twineGeo = makeLatheProfile(
      [
        [0, 0.014 * S],
        [L.rSpool * 0.78, 0.014 * S],
        [L.rSpool * 0.86, L.spoolH * 0.35],
        [L.rSpool * 0.88, L.spoolH * 0.55],
        [L.rSpool * 0.82, L.spoolH - 0.014 * S],
        [0, L.spoolH - 0.014 * S]
      ],
      lodSeg(16, 10)
    );
    const twineMesh = markNamedPart(makeMesh('twine_spool_coil', twineGeo, matTwine));
    spoolGroup.add(twineMesh);
    twineGeo.dispose();

    // 5d. Miniature Brass & Glass Garden Firefly Jar (front-left)
    const lanternGroup = makeGroup('garden_lantern_grp');
    lanternGroup.position.set(L.lanternX, 0, L.lanternZ);
    toolsGroup.add(lanternGroup);

    const lBaseGeo = makeLatheProfile(
      [[0, 0], [L.rLantern * 0.94, 0], [L.rLantern, 0.014 * S], [L.rLantern * 0.88, 0.022 * S], [0, 0.022 * S]],
      14
    );
    const lBase = makeMesh('garden_lantern_base', lBaseGeo, matBrass);
    lanternGroup.add(lBase);
    lBaseGeo.dispose();

    const lCoreGeo = makeSmoothBlob(L.rLantern * 0.42, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0, seed: 41
    });
    const lCore = markNamedPart(makeMesh('garden_lantern_core', lCoreGeo, matGlow, false));
    lCore.position.set(0, L.lanternH * 0.48, 0);
    lanternGroup.add(lCore);
    lCoreGeo.dispose();

    const lGlassGeo = makeLatheProfile(
      [
        [0, 0.018 * S],
        [L.rLantern * 0.84, 0.018 * S],
        [L.rLantern * 0.92, L.lanternH * 0.48],
        [L.rLantern * 0.78, L.lanternH * 0.82],
        [0, L.lanternH * 0.82]
      ],
      16
    );
    const lGlass = markNamedPart(makeMesh('garden_lantern_glass', lGlassGeo, matGlass, false));
    lanternGroup.add(lGlass);
    lGlassGeo.dispose();

    const lCapGeo = makeLatheProfile(
      [
        [0, L.lanternH * 0.78],
        [L.rLantern * 0.86, L.lanternH * 0.78],
        [L.rLantern * 0.90, L.lanternH * 0.86],
        [L.rLantern * 0.52, L.lanternH * 0.96],
        [0, L.lanternH]
      ],
      14
    );
    const lCap = makeMesh('garden_lantern_cap', lCapGeo, matBrass);
    lanternGroup.add(lCap);
    lCapGeo.dispose();

    const bailGeo = new THREE.TorusGeometry(L.rLantern * 0.62, 0.0045 * S, 6, 14, Math.PI);
    const bailMesh = makeMesh('garden_lantern_bail', bailGeo, matBrass);
    bailMesh.position.set(0, L.lanternH * 0.88, 0);
    lanternGroup.add(bailMesh);
    bailGeo.dispose();
  }

  // 6. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [topPotPivotPos[0], L.stackTopY, topPotPivotPos[2]], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.compX, L.compPotH + 0.008 * S, L.compZ], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_terracotta_pot_stack',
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