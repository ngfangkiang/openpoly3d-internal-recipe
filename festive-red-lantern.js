// Asset: festive_red_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Carved stone & lacquered timber courtyard lantern post with ribbed crimson silk lantern, gilded brass crowns, auspicious medallion decals, inner flame core, and toggleable jade-knot silk tassel.

export const meta = {
  id: 'festive_red_lantern',
  name: 'Festive Red Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['lantern', 'lamp', 'holiday', 'festival', 'lighting', 'prop', 'courtyard'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Front stepped stone plinth ledge for placing small offerings, incense burners, or scrolls',
    slot_1: 'Bottom brass ferrule beneath lantern for hanging charms or talismans',
    lantern_fx: 'Interior flame core anchor for warm ember or firefly VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_crimson',
      options: ['imperial_crimson', 'jade_courtyard', 'midnight_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternShape: {
      type: 'select',
      group: 'proportion',
      default: 'classic_round',
      options: ['classic_round', 'palace_tall', 'squat_teahouse']
    },
    ribCount: {
      type: 'integer',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasTassel: {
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
      label: 'Imperial Courtyard Lantern',
      values: { colorway: 'imperial_crimson', accentColor: '', lanternShape: 'classic_round', ribCount: 8, hasTassel: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Teahouse Lantern',
      values: { colorway: 'jade_courtyard', accentColor: '', lanternShape: 'squat_teahouse', ribCount: 6, hasTassel: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Palace Lantern',
      values: { colorway: 'imperial_crimson', accentColor: '#FFCA3A', lanternShape: 'palace_tall', ribCount: 12, hasTassel: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Festival Glow',
      values: { colorway: 'midnight_gold', accentColor: '#FF9E2C', lanternShape: 'classic_round', ribCount: 10, hasTassel: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Jade Pavilion Lantern',
      values: { colorway: 'jade_courtyard', accentColor: '#FF3B6B', lanternShape: 'palace_tall', ribCount: 8, hasTassel: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'stone_courtyard_pagoda_lamp',
    'festive_string_lanterns',
    'wooden_festival_archway',
    'brass_incense_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFlaredRoof,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_crimson', 'jade_courtyard', 'midnight_gold'], 'imperial_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternShape = pick(options.lanternShape, ['classic_round', 'palace_tall', 'squat_teahouse'], 'classic_round');
  const ribCount = clampInt(options.ribCount, 6, 12, 8);
  const hasTassel = options.hasTassel !== undefined ? Boolean(options.hasTassel) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternShape, ribCount, hasTassel, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    imperial_crimson: {
      silk: '#C92836', tassel: '#B81E2B', wood: '#5A2A22', stone: '#7C828C',
      brass: '#D9A748', iron: '#353B45', jade: '#2E9E72', glow: '#FF9E2C'
    },
    jade_courtyard: {
      silk: '#D6383E', tassel: '#C93B4B', wood: '#4E3B2B', stone: '#868E92',
      brass: '#D4AF5A', iron: '#384245', jade: '#36B37E', glow: '#FFB84D'
    },
    midnight_gold: {
      silk: '#A81C2E', tassel: '#D4A24C', wood: '#2B242A', stone: '#5A606B',
      brass: '#E8BC54', iron: '#2A2F38', jade: '#00B8A9', glow: '#FF8C24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const SHAPE_SPECS = {
    classic_round:  { rLantern: 0.30, lanternH: 0.56, postH: 2.38 },
    palace_tall:    { rLantern: 0.25, lanternH: 0.76, postH: 2.62 },
    squat_teahouse: { rLantern: 0.34, lanternH: 0.44, postH: 2.18 }
  };
  const shp = SHAPE_SPECS[lanternShape] || SHAPE_SPECS.classic_round;

  const S = scaleVal;
  const plinthW = 0.72 * S;
  const plinthD = 0.80 * S;
  const plinthH = 0.16 * S;
  const plinthTopW = 0.56 * S;
  const plinthTopD = 0.64 * S;
  const plinthTopH = 0.08 * S;
  const postW = 0.11 * S;
  const postBackZ = 0.23 * S;
  const postH = shp.postH * S;
  const postTopY = plinthH + plinthTopH + postH;
  const armY = postTopY - 0.18 * S;
  const lanternZ = 0.23 * S;
  const hookY = armY - 0.04 * S;
  const chainLen = 0.16 * S;
  const rLantern = shp.rLantern * S;
  const lanternH = shp.lanternH * S;
  const rCapTop = rLantern * 0.52;
  const rCapBot = rLantern * 0.48;
  const capTopH = 0.085 * S;
  const capBotH = 0.075 * S;
  const lanternCenterY = hookY - chainLen - capTopH - lanternH * 0.5;
  const rRivet = 0.011 * S;
  const rCore = Math.min(rLantern * 0.26, lanternH * 0.22);
  const rBead = 0.032 * S;
  const rTassel = 0.056 * S;
  const tasselLen = 0.38 * S;
  const sm = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, plinthW, plinthD, plinthH, plinthTopW, plinthTopD, plinthTopH,
    postW, postBackZ, postH, postTopY, armY, lanternZ, hookY, chainLen,
    rLantern, lanternH, rCapTop, rCapBot, capTopH, capBotH, lanternCenterY,
    rRivet, rCore, rBead, rTassel, tasselLen, sm, ribCount, hasTassel
  });

  const matStone = makeMat('mat_lantern_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_lantern_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matSilk = makeMat('mat_lantern_silk', 'cloth_accent', {
    color: pal.silk, roughness: 0.56, metalness: 0.02, microKind: 'cloth_fold',
    aoMode: 'warm',
    emissive: glowHex, emissiveIntensity: nightMode ? 0.38 : 0.05,
    dayEmissive: pal.silk, dayEmissiveIntensity: 0.05,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.38,
    nightUseAccent: true
  });
  const matTassel = makeMat('mat_lantern_tassel', 'cloth_accent', {
    color: pal.tassel, roughness: 0.64, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_lantern_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matJade = makeMat('mat_lantern_jade', 'secondary_trim', {
    color: pal.jade, roughness: 0.12, metalness: 0.14
  });
  const matCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lantern_stone) matByName.mat_lantern_stone.color.set(p.stone);
    if (matByName.mat_lantern_wood) matByName.mat_lantern_wood.color.set(p.wood);
    if (matByName.mat_lantern_tassel) matByName.mat_lantern_tassel.color.set(p.tassel);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.iron);
    if (matByName.mat_lantern_jade) matByName.mat_lantern_jade.color.set(p.jade);
    if (matByName.mat_lantern_silk) {
      matByName.mat_lantern_silk.color.set(p.silk);
      setDayEmissive(matByName.mat_lantern_silk, p.silk, 0.05);
      setNightEmissive(matByName.mat_lantern_silk, gHex, 0.38);
    }
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.28);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.65);
    }
  });

  // 1. Stone Plinth & Base Hardware
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, L.sm, 0.94));
  const plinthMesh = markNamedPart(makeMesh('lantern_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.016 * S, 2, L.sm, 0.95));
  const plinthTopMesh = markNamedPart(makeMesh('lantern_plinth_step', plinthTopGeo, matStone));
  plinthTopMesh.position.set(0, L.plinthH + L.plinthTopH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthTopMesh);
  plinthTopGeo.dispose();

  const tabletD = 0.028 * S;
  const tabletGeoF = makeRecessedPanel(L.plinthW * 0.56, L.plinthH * 0.58, tabletD, 0.018 * S, tabletD * 0.42, 0.006 * S, { upAxis: '+z' });
  const tabletF = makeMesh('plinth_relief_front', tabletGeoF, matBrass);
  tabletF.position.set(0, L.plinthH * 0.52, L.plinthD * 0.5 + tabletD * 0.38);
  animGroup.add(tabletF);
  tabletGeoF.dispose();

  const tabletGeoB = makeRecessedPanel(L.plinthW * 0.56, L.plinthH * 0.58, tabletD, 0.018 * S, tabletD * 0.42, 0.006 * S, { upAxis: '-z' });
  const tabletB = makeMesh('plinth_relief_back', tabletGeoB, matBrass);
  tabletB.position.set(0, L.plinthH * 0.52, -(L.plinthD * 0.5 + tabletD * 0.38));
  animGroup.add(tabletB);
  tabletGeoB.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, L.plinthH * 0.72, 0.09 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cb = makeMesh(`plinth_corner_${tag}`, cornerBracketGeo, matIron);
      cb.position.set(sx * (L.plinthW * 0.5 - 0.032 * S), L.plinthH * 0.36, sz * (L.plinthD * 0.5 - 0.032 * S));
      animGroup.add(cb);

      const rv = makeMesh(`plinth_rivet_${tag}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.plinthW * 0.5 - 0.012 * S), L.plinthH * 0.58, sz * (L.plinthD * 0.5 + 0.006 * S));
      animGroup.add(rv);
    }
  }
  cornerBracketGeo.dispose();

  // 2. Lacquered Timber Post, Corbels, Collars & Mini Eave Roof
  const postBaseY = L.plinthH + L.plinthTopH - 0.02 * S;
  const postGeo = makeRoundedBox(L.postW, L.postH + 0.02 * S, L.postW, 0.018 * S, 2, L.sm, 0.86);
  const postMesh = markNamedPart(makeMesh('lantern_timber_post', postGeo, matWood));
  postMesh.position.set(0, postBaseY + (L.postH + 0.02 * S) * 0.5, -L.postBackZ);
  animGroup.add(postMesh);
  postGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.24, 0.055 * S, L.postW * 1.24, 0.010 * S, 1, 2.8));
  for (const [ci, cyFrac] of [[1, 0.08], [2, 0.52], [3, 0.90]]) {
    const colY = postBaseY + L.postH * cyFrac;
    const collar = makeMesh(`post_brass_collar_${ci}`, collarGeo, matBrass);
    collar.position.set(0, colY, -L.postBackZ);
    animGroup.add(collar);

    const colRivet = makeMesh(`post_collar_rivet_${ci}`, rivetGeo, matIron);
    colRivet.position.set(0, colY, -L.postBackZ + L.postW * 0.64);
    animGroup.add(colRivet);
  }
  collarGeo.dispose();

  const corbelPts = [
    [-0.02 * S, 0],
    [0.19 * S, 0],
    [0.17 * S, 0.06 * S],
    [0.08 * S, 0.14 * S],
    [0.04 * S, 0.34 * S],
    [-0.02 * S, 0.36 * S]
  ];
  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.052 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1
  }));
  const corbelFront = makeMesh('post_base_corbel_f', corbelGeo, matWood);
  corbelFront.position.set(0, L.plinthH + L.plinthTopH - 0.012 * S, -L.postBackZ + L.postW * 0.42);
  animGroup.add(corbelFront);
  corbelGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `post_side_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.plinthTopW * 0.36), L.plinthH + L.plinthTopH - 0.01 * S, -L.postBackZ],
      [sx * (L.postW * 0.42), postBaseY + 0.32 * S, -L.postBackZ],
      [0.022 * S, 0.018 * S], matIron, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // Mini Upturned Eave Roof Cap atop Post
  const roofW = 0.34 * S;
  const roofD = 0.34 * S;
  const roofPitch = 0.11 * S;
  const roofGeo = makeFlaredRoof(roofW, roofPitch, roofD, 0.026 * S, 0.24, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('post_eave_roof', roofGeo, matWood));
  roofMesh.position.set(0, L.postTopY - 0.015 * S, -L.postBackZ);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.054 * S, 0.025 * S], [0.026 * S, 0.055 * S],
    [0.036 * S, 0.095 * S], [0.016 * S, 0.14 * S], [0, 0.165 * S]
  ], lodSeg(14, 10));
  const finialMesh = makeMesh('post_roof_finial', finialGeo, matBrass);
  finialMesh.position.set(0, L.postTopY + roofPitch - 0.02 * S, -L.postBackZ);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 3. Curved Cantilever Arm, Scroll Finials & Suspension Chain
  const armPts = [
    [0, L.armY + 0.03 * S, -L.postBackZ - 0.16 * S],
    [0, L.armY + 0.01 * S, -L.postBackZ],
    [0, L.armY + 0.04 * S, 0.02 * S],
    [0, L.armY + 0.02 * S, L.lanternZ],
    [0, L.armY + 0.07 * S, L.lanternZ + 0.13 * S]
  ];
  const armGeo = makeTaperedTube(armPts, [0.036 * S, 0.044 * S, 0.038 * S, 0.034 * S, 0.024 * S], 20, 10, {
    profile: 'rect', aspect: 1.15, normalHint: [0, 1, 0]
  });
  const armMesh = markNamedPart(makeMesh('lantern_cantilever_arm', armGeo, matWood));
  animGroup.add(armMesh);
  armGeo.dispose();

  const scrollPts = [
    [-0.04 * S, -0.02 * S], [0.05 * S, -0.03 * S], [0.09 * S, 0.02 * S],
    [0.06 * S, 0.075 * S], [-0.01 * S, 0.07 * S], [-0.04 * S, 0.03 * S]
  ];
  const scrollGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scrollPts, 0.046 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const frontScroll = makeMesh('arm_front_scroll', scrollGeo, matBrass);
  frontScroll.position.set(0, L.armY + 0.065 * S, L.lanternZ + 0.12 * S);
  animGroup.add(frontScroll);

  const rearScroll = makeMesh('arm_rear_scroll', scrollGeo, matBrass);
  rearScroll.rotation.y = Math.PI;
  rearScroll.position.set(0, L.armY + 0.025 * S, -L.postBackZ - 0.16 * S);
  animGroup.add(rearScroll);
  scrollGeo.dispose();

  makeStrutBetween(
    'arm_diagonal_brace',
    [0, L.armY - 0.34 * S, -L.postBackZ + L.postW * 0.35],
    [0, L.armY + 0.01 * S, 0.08 * S],
    [0.024 * S, 0.020 * S], matWood, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );

  const hookCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.074 * S, 0.078 * S, 0.012 * S, 1, 2.8));
  const hookCollar = makeMesh('arm_hook_collar', hookCollarGeo, matBrass);
  hookCollar.position.set(0, L.armY + 0.015 * S, L.lanternZ);
  animGroup.add(hookCollar);
  hookCollarGeo.dispose();

  const hookRingGeo = new THREE.TorusGeometry(0.034 * S, 0.009 * S, 8, 16);
  const hookRing = makeMesh('arm_hook_ring', hookRingGeo, matBrass);
  hookRing.position.set(0, L.hookY, L.lanternZ);
  animGroup.add(hookRing);
  hookRingGeo.dispose();

  // 4. Articulated Lantern Pendulum Pivot (Zeroed Rest Pose)
  const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [0, L.hookY, L.lanternZ], {
    role: 'lantern_pendulum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 3.5, swayHz: 0.45 }
  }));
  const lanternOffset = makeOffsetGroup(lanternPivot, 'lantern_sway_offset', { rot: [0, 0, 0] });

  // Chain Links Bridging Hook Ring to Upper Crown Bail
  const linkGeo = new THREE.TorusGeometry(0.026 * S, 0.0075 * S, 8, 14);
  const link1 = makeMesh('lantern_chain_link_1', linkGeo, matBrass);
  link1.rotation.y = Math.PI * 0.5;
  link1.position.set(0, -0.042 * S, 0);
  lanternOffset.add(link1);

  const link2 = makeMesh('lantern_chain_link_2', linkGeo, matBrass);
  link2.position.set(0, -0.086 * S, 0);
  lanternOffset.add(link2);

  const bailRing = makeMesh('lantern_crown_bail', linkGeo, matBrass);
  bailRing.rotation.y = Math.PI * 0.5;
  bailRing.position.set(0, -L.chainLen + 0.018 * S, 0);
  lanternOffset.add(bailRing);
  linkGeo.dispose();

  // Local Y reference inside lanternOffset (0 = hookY)
  const capTopTopY = -L.chainLen;
  const bodyCenterLocalY = capTopTopY - L.capTopH - L.lanternH * 0.5;
  const bodyTopLocalY = bodyCenterLocalY + L.lanternH * 0.5;
  const bodyBotLocalY = bodyCenterLocalY - L.lanternH * 0.5;

  // Upper Gilded Brass Crown Cap (Watertight)
  const capTopGeo = makeLatheProfile([
    [0, 0],
    [L.rCapTop * 1.08, 0],
    [L.rCapTop * 1.12, L.capTopH * 0.25],
    [L.rCapTop * 0.96, L.capTopH * 0.50],
    [L.rCapTop * 0.88, L.capTopH * 0.78],
    [L.rCapTop * 0.48, L.capTopH * 0.96],
    [0, L.capTopH]
  ], lodSeg(20, 14));
  const capTopMesh = markNamedPart(makeMesh('lantern_cap_top', capTopGeo, matBrass));
  capTopMesh.position.set(0, bodyTopLocalY - 0.012 * S, 0);
  lanternOffset.add(capTopMesh);
  capTopGeo.dispose();

  // 4 Decorative Cloud-Petal Corner Eaves on Upper Crown
  const petalPts = [
    [0, 0], [0.068 * S, 0.008 * S], [0.088 * S, 0.044 * S],
    [0.048 * S, 0.056 * S], [0.01 * S, 0.032 * S]
  ];
  const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(petalPts, 0.016 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  for (let pi = 0; pi < 4; pi++) {
    const pAng = (pi * Math.PI * 0.5) + Math.PI * 0.25;
    const petal = makeMesh(`lantern_crown_petal_${pi + 1}`, petalGeo, matBrass);
    petal.position.set(
      Math.cos(pAng) * (L.rCapTop * 0.88),
      bodyTopLocalY + L.capTopH * 0.14,
      Math.sin(pAng) * (L.rCapTop * 0.88)
    );
    petal.rotation.y = -pAng;
    lanternOffset.add(petal);
  }
  petalGeo.dispose();

  // Plump Crimson Silk Lantern Body (Watertight Lathe)
  const halfH = L.lanternH * 0.5;
  const bodyProfile = [[0, -halfH]];
  const latSteps = 12;
  for (let i = 0; i <= latSteps; i++) {
    const t = i / latSteps;
    const phi = -Math.PI * 0.44 + t * Math.PI * 0.88;
    const y = Math.sin(phi) * halfH * 1.02;
    const belly = Math.pow(Math.max(0.0, Math.cos(phi)), 0.72);
    const r = Math.max(L.rCapBot * 0.88, L.rLantern * belly);
    bodyProfile.push([r, y]);
  }
  bodyProfile.push([0, halfH]);

  const silkBodyGeo = makeLatheProfile(bodyProfile, lodSeg(24, 16));
  const silkBodyMesh = markNamedPart(makeMesh('lantern_silk_body', silkBodyGeo, matSilk));
  silkBodyMesh.position.set(0, bodyCenterLocalY, 0);
  lanternOffset.add(silkBodyMesh);
  silkBodyGeo.dispose();

  // Meridian Sculpted Gold Ribs (Driven by ribCount knob)
  const ribArcSamples = 11;
  for (let ri = 0; ri < L.ribCount; ri++) {
    const theta = (ri / L.ribCount) * Math.PI * 2;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);
    const ribPts = [];
    for (let s = 0; s <= ribArcSamples; s++) {
      const t = s / ribArcSamples;
      const phi = -Math.PI * 0.46 + t * Math.PI * 0.92;
      const y = bodyCenterLocalY + Math.sin(phi) * halfH * 1.03;
      const belly = Math.pow(Math.max(0.0, Math.cos(phi)), 0.72);
      const r = Math.max(L.rCapBot * 0.90, L.rLantern * belly) + 0.007 * S;
      ribPts.push([cosT * r, y, sinT * r]);
    }
    const ribGeo = makeTaperedTube(ribPts, 0.0085 * S, 12, 6, {
      profile: 'round', capEnds: true
    });
    const ribMesh = makeMesh(`lantern_rib_${ri + 1}`, ribGeo, matBrass);
    lanternOffset.add(ribMesh);
    ribGeo.dispose();
  }

  // Lower Gilded Brass Rim Cap (Watertight)
  const capBotGeo = makeLatheProfile([
    [0, -L.capBotH],
    [L.rCapBot * 0.56, -L.capBotH],
    [L.rCapBot * 0.90, -L.capBotH * 0.72],
    [L.rCapBot * 1.08, -L.capBotH * 0.24],
    [L.rCapBot * 1.02, 0],
    [0, 0]
  ], lodSeg(20, 14));
  const capBotMesh = markNamedPart(makeMesh('lantern_cap_bottom', capBotGeo, matBrass));
  capBotMesh.position.set(0, bodyBotLocalY + 0.012 * S, 0);
  lanternOffset.add(capBotMesh);
  capBotGeo.dispose();

  for (let bi = 0; bi < 4; bi++) {
    const bAng = bi * Math.PI * 0.5;
    const brv = makeMesh(`lantern_cap_rivet_${bi + 1}`, rivetGeo, matIron);
    brv.position.set(
      Math.cos(bAng) * (L.rCapBot * 1.02),
      bodyBotLocalY - L.capBotH * 0.28,
      Math.sin(bAng) * (L.rCapBot * 1.02)
    );
    lanternOffset.add(brv);
  }
  rivetGeo.dispose();

  // Inner Energy / Flame Core Pivot
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lanternOffset, [0, bodyCenterLocalY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.9 }
  }));
  const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const flameMesh = makeMesh('lantern_flame_core', flameGeo, matCore, false);
  flameMesh.scale.set(0.85, 1.35, 0.85);
  corePivot.add(flameMesh);
  flameGeo.dispose();

  const ventGlowGeo = new THREE.TorusGeometry(L.rCapTop * 0.74, 0.012 * S, 8, 18);
  const ventGlow = makeMesh('lantern_vent_glow_ring', ventGlowGeo, matCore, false);
  ventGlow.rotation.x = Math.PI * 0.5;
  ventGlow.position.set(0, bodyTopLocalY + L.capTopH * 0.42, 0);
  lanternOffset.add(ventGlow);
  ventGlowGeo.dispose();

  // Front (+Z) & Back (-Z) Auspicious Gold Medallion Decals
  const matMedallion = makeCanvasDecal('mat_lantern_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = '#8F1622';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = w * 0.055;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = w * 0.022;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.76, 0, Math.PI * 2);
    ctx2d.stroke();

    // Stylized geometric auspicious diamond & emblem
    ctx2d.strokeStyle = '#FFE08A';
    ctx2d.lineWidth = w * 0.03;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rOuter * 0.55);
    ctx2d.lineTo(cx + rOuter * 0.55, cy);
    ctx2d.lineTo(cx, cy + rOuter * 0.55);
    ctx2d.lineTo(cx - rOuter * 0.55, cy);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFE8A3';
    ctx2d.font = `bold ${Math.round(w * 0.34)}px serif`;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('福', cx, cy + w * 0.02, w * 0.56);
  }, {
    width: 256, height: 256, clipCircle: true,
    roughness: 0.32, metalness: 0.35,
    dayEmissive: '#D4A24C', dayEmissiveIntensity: 0.08,
    nightEmissive: '#FFBE4F', nightEmissiveIntensity: 0.45
  });

  const medallionSize = Math.min(L.rLantern * 0.88, L.lanternH * 0.52);
  mountSurfaceDecal('lantern_medallion_front', silkBodyMesh, matMedallion, [medallionSize, medallionSize], {
    face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: lanternOffset
  });
  mountSurfaceDecal('lantern_medallion_back', silkBodyMesh, matMedallion, [medallionSize, medallionSize], {
    face: '-z', shape: 'circle', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: lanternOffset
  });

  // 5. Conditional Jade-Knot & Silk Tassel (hasTassel structure knob)
  const botAnchorY = bodyBotLocalY - L.capBotH + 0.012 * S;
  if (L.hasTassel) {
    const cordGeo = makeTaperedTube(
      [[0, botAnchorY + 0.01 * S, 0], [0, botAnchorY - 0.14 * S, 0]],
      0.009 * S, 6, 8, { profile: 'round', capEnds: true }
    );
    const cordMesh = makeMesh('lantern_tassel_cord', cordGeo, matTassel);
    lanternOffset.add(cordMesh);
    cordGeo.dispose();

    const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.026 * S, 0.010 * S, 1, 2.4));
    const knotMesh = markNamedPart(makeMesh('lantern_mystic_knot', knotGeo, matTassel));
    knotMesh.rotation.z = Math.PI * 0.25;
    knotMesh.position.set(0, botAnchorY - 0.052 * S, 0);
    lanternOffset.add(knotMesh);
    knotGeo.dispose();

    const jadeBeadGeo = new THREE.SphereGeometry(L.rBead, 14, 10);
    const jadeBead = markNamedPart(makeMesh('lantern_jade_bead', jadeBeadGeo, matJade));
    jadeBead.position.set(0, botAnchorY - 0.115 * S, 0);
    lanternOffset.add(jadeBead);
    jadeBeadGeo.dispose();

    const bellGeo = makeLatheProfile([
      [0, -0.055 * S], [L.rTassel * 0.74, -0.055 * S],
      [L.rTassel * 0.62, -0.02 * S], [L.rTassel * 0.34, 0], [0, 0]
    ], lodSeg(14, 10));
    const bellMesh = makeMesh('lantern_tassel_ferrule', bellGeo, matBrass);
    bellMesh.position.set(0, botAnchorY - 0.135 * S, 0);
    lanternOffset.add(bellMesh);
    bellGeo.dispose();

    const tasselGeo = makeLatheProfile([
      [0, -L.tasselLen],
      [L.rTassel * 1.12, -L.tasselLen],
      [L.rTassel * 0.96, -L.tasselLen * 0.55],
      [L.rTassel * 0.68, -L.tasselLen * 0.12],
      [L.rTassel * 0.52, 0],
      [0, 0]
    ], lodSeg(16, 12));
    const tasselMesh = markNamedPart(makeMesh('lantern_silk_tassel', tasselGeo, matTassel));
    tasselMesh.position.set(0, botAnchorY - 0.18 * S, 0);
    lanternOffset.add(tasselMesh);
    tasselGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.plinthH + L.plinthTopH - 0.008 * S, L.plinthTopD * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lanternOffset, [0, botAnchorY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('lantern_fx', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, plinthTopMesh, postMesh, armMesh], {
    name: 'col_lantern_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([silkBodyMesh, capTopMesh, capBotMesh], {
    name: 'col_lantern_body',
    type: 'sphere',
    parentNode: lanternOffset,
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