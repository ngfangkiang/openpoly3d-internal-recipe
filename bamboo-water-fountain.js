// Asset: bamboo_water_fountain | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Zen Shishi-Odoshi & Tsukubai bamboo water fountain with articulated tipping rocker, stone basin, and optional Yukimi stone lantern.
export const meta = {
  id: 'bamboo_water_fountain',
  name: 'Zen Bamboo Water Fountain',
  pack: 'feudal_japan',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'water_feature', 'zen_garden', 'night_glow'],
  sceneTags: ['feudal_japan', 'bamboo', 'fountain', 'shishi_odoshi', 'tsukubai', 'zen', 'garden', 'water'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front garden approach point facing the stone basin',
    tile_center: 'Basin water surface center for ripples, steam, or floating blossom VFX',
    roof_mount: 'Top of the bamboo water riser for perched birds or small garden accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fresh_bamboo',
      options: ['fresh_bamboo', 'aged_amber', 'mossy_temple']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.30,
      step: 0.05
    },
    hasStoneLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rockerTilt: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Fresh Zen Shishi-Odoshi',
      values: { colorway: 'fresh_bamboo', accentColor: '', basinWidth: 1.05, hasStoneLantern: true, rockerTilt: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Courtyard Basin',
      values: { colorway: 'aged_amber', accentColor: '', basinWidth: 0.85, hasStoneLantern: false, rockerTilt: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Temple Sanctuary',
      values: { colorway: 'mossy_temple', accentColor: '', basinWidth: 1.30, hasStoneLantern: true, rockerTilt: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern Lit Night Garden',
      values: { colorway: 'fresh_bamboo', accentColor: '#FF9E2C', basinWidth: 1.10, hasStoneLantern: true, rockerTilt: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Tsukubai',
      values: { colorway: 'aged_amber', accentColor: '#52D9C6', basinWidth: 1.20, hasStoneLantern: false, rockerTilt: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stone_garden_lantern',
    'zen_koi_pond_bridge',
    'bamboo_privacy_fence',
    'maple_bonsai_planter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fresh_bamboo', 'aged_amber', 'mossy_temple'], 'fresh_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinWidth = clamp(options.basinWidth, 0.85, 1.30, 1.05);
  const hasStoneLantern = options.hasStoneLantern !== undefined ? Boolean(options.hasStoneLantern) : true;
  const rockerTilt = clamp(options.rockerTilt, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinWidth, hasStoneLantern, rockerTilt, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    fresh_bamboo: {
      bamboo: '#6B9B42', bambooNode: '#4D732E', stone: '#7C848B', plinth: '#5C646B',
      gravel: '#A6A298', moss: '#4C8C3A', twine: '#2C2824', water: '#5AC8D8',
      bronze: '#B88940', glow: '#FF9E2C'
    },
    aged_amber: {
      bamboo: '#B5894C', bambooNode: '#825E2E', stone: '#877F74', plinth: '#5E574F',
      gravel: '#B8AD9E', moss: '#5A7D38', twine: '#2B241E', water: '#56B8C8',
      bronze: '#C99642', glow: '#FFB13D'
    },
    mossy_temple: {
      bamboo: '#577E3D', bambooNode: '#3B5928', stone: '#68736D', plinth: '#4A5450',
      gravel: '#8F948D', moss: '#3E7A38', twine: '#262420', water: '#4ABAA8',
      bronze: '#9E7D44', glow: '#FF962E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.fresh_bamboo;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = (basinWidth + 0.56) * S;
  const plinthD = 1.42 * S;
  const plinthH = 0.14 * S;
  const gravelH = 0.042 * S;
  const deckY = plinthH + gravelH;

  const rBasinOuter = basinWidth * 0.34 * S;
  const rBasinInner = rBasinOuter * 0.78;
  const basinH = 0.34 * S;
  const basinInnerY = deckY + 0.08 * S;
  const waterY = deckY + basinH - 0.055 * S;
  const basinX = hasStoneLantern ? -0.14 * S : 0.0;
  const basinZ = 0.20 * S;

  const riserZ = basinZ - rBasinOuter - 0.22 * S;
  const riserH = 0.92 * S;
  const rRiser = 0.056 * S;

  const rockerZ = basinZ - rBasinOuter * 0.52;
  const rockerY = deckY + basinH + 0.18 * S;
  const rRocker = 0.044 * S;
  const rockerFrontLen = 0.30 * S;
  const rockerRearLen = 0.26 * S;
  const rockerPreviewRad = (-0.22 + rockerTilt * 0.68);

  const fulcrumSpanX = 0.155 * S;
  const lanternX = plinthW * 0.5 - 0.27 * S;
  const lanternZ = -plinthD * 0.5 + 0.32 * S;

  const L = strictLayout({
    S, plinthW, plinthD, plinthH, gravelH, deckY,
    rBasinOuter, rBasinInner, basinH, basinInnerY, waterY, basinX, basinZ,
    riserZ, riserH, rRiser,
    rockerZ, rockerY, rRocker, rockerFrontLen, rockerRearLen, rockerPreviewRad,
    fulcrumSpanX, lanternX, lanternZ,
    hasStoneLantern: hasStoneLantern ? 1 : 0
  });

  const matPlinth = makeMat('mat_fountain_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.89, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_fountain_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matGravel = makeMat('mat_fountain_gravel', 'stone_mineral', {
    color: pal.gravel, roughness: 0.91, metalness: 0.01
  });
  const matWetStone = makeMat('mat_fountain_wet_stone', 'stone_mineral', {
    color: '#3F474C', roughness: 0.30, metalness: 0.06
  });
  const matBamboo = makeMat('mat_fountain_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.54, metalness: 0.03, microKind: 'bark'
  });
  const matBambooNode = makeMat('mat_fountain_bamboo_node', 'wood_natural', {
    color: pal.bambooNode, roughness: 0.72, metalness: 0.02
  });
  const matTwine = makeMat('mat_fountain_twine', 'cloth_accent', {
    color: pal.twine, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
  });
  const matMoss = makeMat('mat_fountain_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.84, metalness: 0.02
  });
  const matBronze = makeMat('mat_fountain_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matWater = makeMat('mat_fountain_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.78, depthWrite: false
  });
  registerMaterialEffect(matWater, { scrollUV: [0, -0.35], pulseHz: 0.65, pulseAmpRange: [0.92, 1.0] });

  const matWaterFoam = makeMat('mat_fountain_water_foam', 'glass_clear', {
    color: '#D8F5FA', roughness: 0.18, metalness: 0.04,
    transparent: true, opacity: 0.72, depthWrite: false
  });
  const matLanternGlow = makeMat('mat_fountain_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.20, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fresh_bamboo;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fountain_plinth) matByName.mat_fountain_plinth.color.set(p.plinth);
    if (matByName.mat_fountain_stone) matByName.mat_fountain_stone.color.set(p.stone);
    if (matByName.mat_fountain_gravel) matByName.mat_fountain_gravel.color.set(p.gravel);
    if (matByName.mat_fountain_bamboo) matByName.mat_fountain_bamboo.color.set(p.bamboo);
    if (matByName.mat_fountain_bamboo_node) matByName.mat_fountain_bamboo_node.color.set(p.bambooNode);
    if (matByName.mat_fountain_twine) matByName.mat_fountain_twine.color.set(p.twine);
    if (matByName.mat_fountain_moss) matByName.mat_fountain_moss.color.set(p.moss);
    if (matByName.mat_fountain_bronze) matByName.mat_fountain_bronze.color.set(p.bronze);
    if (matByName.mat_fountain_water) matByName.mat_fountain_water.color.set(p.water);
    if (matByName.mat_fountain_lantern_glow) {
      matByName.mat_fountain_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_fountain_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_fountain_lantern_glow, gHex, 1.45);
    }
  });

  // Helper profile generator inside buildAsset for closed watertight nodal bamboo stalks
  const buildBambooStalkGeo = (radius, length, nodeCount) => {
    const pts = [[0, 0], [radius * 0.92, 0], [radius * 1.02, length * 0.03]];
    for (let i = 1; i <= nodeCount; i++) {
      const yNode = (i / (nodeCount + 1)) * length;
      pts.push([radius * 0.96, yNode - 0.016 * S]);
      pts.push([radius * 1.13, yNode]);
      pts.push([radius * 0.96, yNode + 0.016 * S]);
    }
    pts.push([radius * 0.98, length - 0.018 * S]);
    pts.push([radius * 0.86, length]);
    pts.push([0, length]);
    return makeLatheProfile(pts, 14);
  };

  // 1. Stepped Zen Garden Plinth & Gravel Drainage Bed
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.05 * S, 2, 2.35));
  const plinthMesh = markNamedPart(makeMesh('fountain_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const gravelGeo = makeRoundedBox(L.plinthW - 0.14 * S, L.gravelH + 0.015 * S, L.plinthD - 0.14 * S, 0.025 * S, 2, 2.4);
  const gravelMesh = markNamedPart(makeMesh('fountain_gravel_bed', gravelGeo, matGravel));
  gravelMesh.position.set(0, L.plinthH + L.gravelH * 0.5 - 0.005 * S, 0);
  animGroup.add(gravelMesh);
  gravelGeo.dispose();

  const crestMat = makeCanvasDecal('mat_fountain_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.plinth, primaryColor: pal.bronze, accentColor: pal.bamboo
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.44, metalness: 0.22 });
  mountSurfaceDecal('fountain_plinth_crest', plinthMesh, crestMat, [0.10 * S, 0.10 * S], {
    face: '+z', shape: 'circle', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Carved Stone Tsukubai Basin, Water Surface & Submerged Pebbles
  const basinPts = [
    [0, 0],
    [L.rBasinOuter * 0.84, 0],
    [L.rBasinOuter * 0.98, L.basinH * 0.28],
    [L.rBasinOuter * 1.03, L.basinH * 0.68],
    [L.rBasinOuter * 0.98, L.basinH * 0.94],
    [L.rBasinOuter * 0.90, L.basinH],
    [L.rBasinInner * 1.03, L.basinH],
    [L.rBasinInner, L.basinH * 0.88],
    [L.rBasinInner * 0.92, L.basinH * 0.28],
    [0, L.basinH * 0.24]
  ];
  const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile(basinPts, 20));
  const basinMesh = markNamedPart(makeMesh('tsukubai_basin', basinGeo, matStone));
  basinMesh.position.set(L.basinX, L.deckY - 0.015 * S, L.basinZ);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const rWater = L.rBasinInner - 0.008 * S;
  const waterDiscGeo = makeLatheProfile([
    [0, 0], [rWater, 0], [rWater, 0.014 * S], [0, 0.014 * S]
  ], 20);
  const waterDisc = markNamedPart(makeMesh('basin_water_surface', waterDiscGeo, matWater, false));
  waterDisc.position.set(L.basinX, L.waterY - 0.014 * S, L.basinZ);
  animGroup.add(waterDisc);
  waterDiscGeo.dispose();

  for (const [ri, rRing, rTube] of [[1, 0.055 * S, 0.005 * S], [2, 0.115 * S, 0.004 * S]]) {
    const ripGeo = new THREE.TorusGeometry(rRing, rTube, 6, 18);
    const ripple = makeMesh(`water_ripple_${ri}`, ripGeo, matWaterFoam, false);
    ripple.rotation.x = Math.PI * 0.5;
    ripple.scale.set(1, 1, 0.45);
    ripple.position.set(L.basinX, L.waterY + 0.004 * S, L.basinZ + 0.02 * S);
    animGroup.add(ripple);
    ripGeo.dispose();
  }

  const innerPebbleGeo = makeSmoothBlob(0.046 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.05, seed: 11 });
  for (const [pi, px, pz, pyRot] of [
    [1, -0.07, 0.05, 0.4], [2, 0.08, -0.04, 1.3], [3, -0.02, -0.08, 2.2], [4, 0.05, 0.09, 0.9]
  ]) {
    const peb = makeMesh(`basin_inner_pebble_${pi}`, innerPebbleGeo, matWetStone);
    peb.position.set(L.basinX + px * S, L.basinInnerY + 0.012 * S, L.basinZ + pz * S);
    peb.rotation.y = pyRot;
    animGroup.add(peb);
  }
  innerPebbleGeo.dispose();

  // 3. Traditional Bamboo Ladle (Hishaku) resting across front-right basin rim
  const ladleY = L.deckY + L.basinH - 0.01 * S;
  const ladleCupGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.042 * S, 0.078 * S], [0.035 * S, 0.078 * S], [0.030 * S, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const ladleCup = markNamedPart(makeMesh('bamboo_ladle_cup', ladleCupGeo, matBamboo));
  ladleCup.position.set(L.basinX + L.rBasinOuter * 0.62, ladleY + 0.008 * S, L.basinZ + L.rBasinOuter * 0.54);
  ladleCup.rotation.set(0.06, -0.45, -0.05);
  animGroup.add(ladleCup);
  ladleCupGeo.dispose();

  makeStrutBetween(
    'bamboo_ladle_handle',
    [L.basinX + L.rBasinOuter * 0.60, ladleY + 0.055 * S, L.basinZ + L.rBasinOuter * 0.52],
    [L.basinX - L.rBasinOuter * 0.62, ladleY + 0.020 * S, L.basinZ + L.rBasinOuter * 0.92],
    0.011 * S, matBambooNode, { parent: animGroup, embed: 0.01 * S }
  );

  // 4. Rear Bamboo Water Riser (Kakehi) & Spout Assembly
  const riserGeo = buildBambooStalkGeo(L.rRiser, L.riserH, 3);
  const riserMesh = markNamedPart(makeMesh('bamboo_water_riser', riserGeo, matBamboo));
  riserMesh.position.set(L.basinX, L.deckY - 0.02 * S, L.riserZ);
  animGroup.add(riserMesh);
  riserGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(L.rRiser * 1.08, 0.013 * S, 8, 16);
  const spoutCollar = makeMesh('spout_bronze_collar', collarGeo, matBronze);
  spoutCollar.rotation.x = Math.PI * 0.5;
  spoutCollar.position.set(L.basinX, L.deckY + L.riserH - 0.14 * S, L.riserZ);
  animGroup.add(spoutCollar);
  collarGeo.dispose();

  const spoutLen = 0.42 * S;
  const spoutGeo = buildBambooStalkGeo(0.036 * S, spoutLen, 2);
  const spoutMesh = markNamedPart(makeMesh('bamboo_water_spout', spoutGeo, matBamboo));
  spoutMesh.position.set(L.basinX, L.deckY + L.riserH - 0.14 * S, L.riserZ);
  spoutMesh.rotation.x = Math.PI * 0.5 + 0.20;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const twineCollarGeo = new THREE.TorusGeometry(0.044 * S, 0.011 * S, 6, 14);
  const spoutTwine = makeMesh('spout_twine_wrap', twineCollarGeo, matTwine);
  spoutTwine.position.set(L.basinX, L.deckY + L.riserH - 0.16 * S, L.riserZ + 0.07 * S);
  animGroup.add(spoutTwine);
  twineCollarGeo.dispose();

  const spoutTipY = L.deckY + L.riserH - 0.14 * S - Math.sin(0.20) * spoutLen;
  const spoutTipZ = L.riserZ + Math.cos(0.20) * spoutLen;
  const streamUpperPts = [
    [L.basinX, spoutTipY - 0.01 * S, spoutTipZ - 0.01 * S],
    [L.basinX, (spoutTipY + L.rockerY) * 0.5 + 0.04 * S, spoutTipZ + 0.04 * S],
    [L.basinX, L.rockerY + 0.02 * S, spoutTipZ + 0.06 * S]
  ];
  const streamUpperGeo = makeTaperedTube(streamUpperPts, [0.015 * S, 0.011 * S, 0.013 * S], 10, 8, { capEnds: true });
  const streamUpper = markNamedPart(makeMesh('water_stream_upper', streamUpperGeo, matWater, false));
  animGroup.add(streamUpper);
  streamUpperGeo.dispose();

  // 5. Fulcrum Support Posts, Axle Pin & Articulated Shishi-Odoshi Rocker Pivot
  const fulcrumH = L.rockerY - L.deckY + 0.11 * S;
  const fulcrumPostGeo = buildBambooStalkGeo(0.032 * S, fulcrumH, 2);
  const twineWrapGeo = new THREE.TorusGeometry(0.037 * S, 0.009 * S, 6, 12);
  for (const sgn of [-1, 1]) {
    const fx = L.basinX + sgn * L.fulcrumSpanX;
    const fPost = markNamedPart(makeMesh(`fulcrum_post_${sgn > 0 ? 'l' : 'r'}`, fulcrumPostGeo, matBamboo));
    fPost.position.set(fx, L.deckY - 0.02 * S, L.rockerZ);
    fPost.rotation.z = -sgn * 0.03;
    animGroup.add(fPost);

    const wrap = makeMesh(`fulcrum_twine_${sgn > 0 ? 'l' : 'r'}`, twineWrapGeo, matTwine);
    wrap.rotation.x = Math.PI * 0.5;
    wrap.position.set(fx, L.rockerY - 0.025 * S, L.rockerZ);
    animGroup.add(wrap);
  }
  fulcrumPostGeo.dispose();
  twineWrapGeo.dispose();

  makeStrutBetween(
    'rocker_axle_pin',
    [L.basinX - L.fulcrumSpanX - 0.025 * S, L.rockerY, L.rockerZ],
    [L.basinX + L.fulcrumSpanX + 0.025 * S, L.rockerY, L.rockerZ],
    0.012 * S, matBambooNode, { parent: animGroup, embed: 0.008 * S }
  );

  const rockerPivot = markNamedPart(mountPivotAtLocal('rocker_pivot', animGroup, [L.basinX, L.rockerY, L.rockerZ], {
    role: 'rocker_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-26, 34] },
    defaultOpenRatio: rockerTilt
  }));
  const rockerOffset = makeOffsetGroup(rockerPivot, 'rocker_tilt_offset', { rot: [L.rockerPreviewRad, 0, 0] });

  const rockerLen = L.rockerFrontLen + L.rockerRearLen;
  const rockerGeo = buildBambooStalkGeo(L.rRocker, rockerLen, 2);
  const rockerMesh = markNamedPart(makeMesh('shishi_odoshi_rocker', rockerGeo, matBamboo));
  rockerMesh.rotation.x = Math.PI * 0.5;
  rockerMesh.position.set(0, 0, -L.rockerRearLen);
  rockerOffset.add(rockerMesh);
  rockerGeo.dispose();

  const rockerBandGeo = new THREE.TorusGeometry(L.rRocker * 1.08, 0.010 * S, 6, 14);
  const rockerBand = makeMesh('rocker_twine_band', rockerBandGeo, matTwine);
  rockerBand.position.set(0, 0, 0);
  rockerOffset.add(rockerBand);
  rockerBandGeo.dispose();

  const rockerLipY = L.rockerY - Math.sin(L.rockerPreviewRad) * L.rockerFrontLen;
  const rockerLipZ = L.rockerZ + Math.cos(L.rockerPreviewRad) * L.rockerFrontLen;
  const streamLowerPts = [
    [L.basinX, rockerLipY - 0.015 * S, rockerLipZ],
    [L.basinX, (rockerLipY + L.waterY) * 0.5, rockerLipZ + 0.05 * S],
    [L.basinX, L.waterY - 0.01 * S, L.basinZ + 0.02 * S]
  ];
  const streamLowerGeo = makeTaperedTube(streamLowerPts, [0.016 * S, 0.012 * S, 0.018 * S], 10, 8, { capEnds: true });
  const streamLower = markNamedPart(makeMesh('water_stream_lower', streamLowerGeo, matWater, false));
  animGroup.add(streamLower);
  streamLowerGeo.dispose();

  // Wet clack strike stone directly under rear butt of rocker
  const strikeGeo = makeSmoothBlob(0.088 * S, { wSeg: 12, hSeg: 8, amp: 0.12, scaleX: 1.28, scaleY: 0.62, scaleZ: 1.15, seed: 23 });
  const strikeStone = markNamedPart(makeMesh('clack_strike_stone', strikeGeo, matWetStone));
  strikeStone.position.set(L.basinX, L.deckY + 0.036 * S, L.rockerZ - L.rockerRearLen * 0.78);
  animGroup.add(strikeStone);
  strikeGeo.dispose();

  // 6. Rear Bamboo Backdrop Fence (Back-3/4 & Top-Down Polish)
  const fenceZ = -L.plinthD * 0.36;
  const fenceCount = 5;
  const fenceSpan = L.plinthW * 0.66;
  const fenceStartX = -fenceSpan * 0.5;
  for (let i = 0; i < fenceCount; i++) {
    const fx = fenceStartX + (i / (fenceCount - 1)) * fenceSpan;
    const fH = (0.72 + (i % 2 === 0 ? 0.14 : 0.04) + (rand() - 0.5) * 0.05) * S;
    const culmGeo = buildBambooStalkGeo(0.030 * S, fH, 2);
    const culm = makeMesh(`bamboo_fence_culm_${i + 1}`, culmGeo, i % 2 === 0 ? matBamboo : matBambooNode);
    culm.position.set(fx, L.deckY - 0.02 * S, fenceZ);
    culm.rotation.z = (rand() - 0.5) * 0.04;
    animGroup.add(culm);
    culmGeo.dispose();
  }
  for (const [ri, railY] of [[1, L.deckY + 0.24 * S], [2, L.deckY + 0.54 * S]]) {
    makeStrutBetween(
      `bamboo_fence_rail_${ri}`,
      [fenceStartX - 0.04 * S, railY, fenceZ + 0.034 * S],
      [fenceStartX + fenceSpan + 0.04 * S, railY, fenceZ + 0.034 * S],
      0.018 * S, matBambooNode, { parent: animGroup, embed: 0.01 * S }
    );
  }

  // 7. Decorative Garden Boulders & Moss Cushions (Clamped Inside Plinth)
  const rockGeo = makeSmoothBlob(0.125 * S, { wSeg: 12, hSeg: 9, amp: 0.14, scaleX: 1.22, scaleY: 0.78, scaleZ: 1.05, seed: 31 });
  const mossGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.38, scaleY: 0.44, scaleZ: 1.18, seed: 47 });
  const leftRockX = Math.max(-L.plinthW * 0.5 + 0.20 * S, L.basinX - L.rBasinOuter - 0.10 * S);
  const boulder1 = markNamedPart(makeMesh('zen_garden_boulder_1', rockGeo, matStone));
  boulder1.position.set(leftRockX, L.deckY + 0.068 * S, L.basinZ + 0.14 * S);
  boulder1.rotation.y = 0.5;
  animGroup.add(boulder1);

  const moss1 = makeMesh('zen_moss_cushion_1', mossGeo, matMoss);
  moss1.position.set(leftRockX + 0.06 * S, L.deckY + 0.022 * S, L.basinZ - 0.12 * S);
  animGroup.add(moss1);

  const moss2 = makeMesh('zen_moss_cushion_2', mossGeo, matMoss);
  moss2.position.set(L.basinX + L.rBasinOuter * 0.85, L.deckY + 0.020 * S, L.basinZ + L.rBasinOuter * 0.62);
  moss2.scale.set(0.85, 0.9, 0.85);
  animGroup.add(moss2);
  rockGeo.dispose();
  mossGeo.dispose();

  // 8. Optional Hero Asymmetric Miniature Stone Lantern (Yukimi-doro)
  if (hasStoneLantern) {
    const lBaseGeo = makeLatheProfile([
      [0, 0], [0.145 * S, 0], [0.135 * S, 0.045 * S], [0.075 * S, 0.095 * S], [0, 0.095 * S]
    ], 12);
    const lBase = markNamedPart(makeMesh('stone_lantern_base', lBaseGeo, matStone));
    lBase.position.set(L.lanternX, L.deckY - 0.012 * S, L.lanternZ);
    animGroup.add(lBase);
    lBaseGeo.dispose();

    const shaftH = 0.24 * S;
    const lShaftGeo = makeRoundedBox(0.11 * S, shaftH, 0.11 * S, 0.018 * S, 2, 2.5, 0.88);
    const lShaft = makeMesh('stone_lantern_shaft', lShaftGeo, matStone);
    lShaft.position.set(L.lanternX, L.deckY + 0.075 * S + shaftH * 0.5, L.lanternZ);
    animGroup.add(lShaft);
    lShaftGeo.dispose();

    const deckLanternY = L.deckY + 0.075 * S + shaftH;
    const lPlatformGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.052 * S, 0.22 * S, 0.014 * S, 2, 2.4));
    const lPlatform = makeMesh('stone_lantern_platform', lPlatformGeo, matStone);
    lPlatform.position.set(L.lanternX, deckLanternY + 0.018 * S, L.lanternZ);
    animGroup.add(lPlatform);
    lPlatformGeo.dispose();

    const fireboxH = 0.145 * S;
    const fireboxY = deckLanternY + 0.042 * S + fireboxH * 0.5;
    const glowCoreGeo = makeRoundedBox(0.125 * S, fireboxH, 0.125 * S, 0.016 * S, 2, 2.5);
    const glowCore = markNamedPart(makeMesh('stone_lantern_glow_core', glowCoreGeo, matLanternGlow, false));
    glowCore.position.set(L.lanternX, fireboxY, L.lanternZ);
    animGroup.add(glowCore);
    glowCoreGeo.dispose();

    const mullionGeo = makeRoundedBox(0.026 * S, fireboxH + 0.016 * S, 0.026 * S, 0.006 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const m = makeMesh(`lantern_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, mullionGeo, matStone);
        m.position.set(L.lanternX + sx * 0.068 * S, fireboxY, L.lanternZ + sz * 0.068 * S);
        animGroup.add(m);
      }
    }
    mullionGeo.dispose();

    const roofY = deckLanternY + 0.042 * S + fireboxH;
    const lRoofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.215 * S, 0.012 * S],
      [0.225 * S, 0.036 * S],
      [0.145 * S, 0.085 * S],
      [0.055 * S, 0.145 * S],
      [0.036 * S, 0.175 * S],
      [0.042 * S, 0.205 * S],
      [0, 0.245 * S]
    ], 6));
    const lRoof = markNamedPart(makeMesh('stone_lantern_roof', lRoofGeo, matStone));
    lRoof.position.set(L.lanternX, roofY - 0.008 * S, L.lanternZ);
    animGroup.add(lRoof);
    lRoofGeo.dispose();

    const finialRingGeo = new THREE.TorusGeometry(0.038 * S, 0.008 * S, 6, 12);
    const finialRing = makeMesh('stone_lantern_finial_ring', finialRingGeo, matBronze);
    finialRing.rotation.x = Math.PI * 0.5;
    finialRing.position.set(L.lanternX, roofY + 0.165 * S, L.lanternZ);
    animGroup.add(finialRing);
    finialRingGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Collider
  addSocket('front_entry', animGroup, [0, L.deckY, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tile_center', animGroup, [L.basinX, L.waterY + 0.01 * S, L.basinZ], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('roof_mount', animGroup, [L.basinX, L.deckY + L.riserH, L.riserZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_bamboo_fountain_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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