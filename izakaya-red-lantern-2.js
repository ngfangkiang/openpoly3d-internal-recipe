// Asset: izakaya_red_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Traditional Japanese wall-mounted izakaya akachochin lantern with cedar cantilever bracket,
// optional flared tile rain eave, calligraphy decals, warm day/night glow, and silk tassel.

export const meta = {
  id: 'izakaya_red_lantern',
  name: 'Izakaya Red Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['izakaya', 'lantern', 'chochin', 'japanese', 'lamp', 'street', 'lighting', 'cozy'],
  region: ['jp'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear center mounting anchor flush against exterior timber or plaster walls',
    interior_socket: 'Center of the lantern core for warm firefly, moth, or ambient glow VFX',
    top_stack: 'Upper ridge of the rain eave or bracket for small perched props or snow accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_izakaya',
      options: ['crimson_izakaya', 'imperial_gold', 'midnight_indigo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.48,
      max: 0.96,
      step: 0.06
    },
    hasRainEave: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTasselAndTag: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Izakaya Akachochin',
      values: { colorway: 'crimson_izakaya', accentColor: '', lanternHeight: 0.72, hasRainEave: true, hasTasselAndTag: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Lantern',
      values: { colorway: 'crimson_izakaya', accentColor: '', lanternHeight: 0.48, hasRainEave: false, hasTasselAndTag: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Festival Chochin',
      values: { colorway: 'imperial_gold', accentColor: '', lanternHeight: 0.96, hasRainEave: true, hasTasselAndTag: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Izakaya Glow',
      values: { colorway: 'crimson_izakaya', accentColor: '#FF9E2C', lanternHeight: 0.78, hasRainEave: true, hasTasselAndTag: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Indigo Sake Bar Lantern',
      values: { colorway: 'midnight_indigo', accentColor: '#FF8A50', lanternHeight: 0.66, hasRainEave: false, hasTasselAndTag: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'izakaya_noren_curtain',
    'japanese_stone_lantern',
    'wooden_sake_barrel',
    'izakaya_menu_signboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFlaredRoof, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_izakaya', 'imperial_gold', 'midnight_indigo'], 'crimson_izakaya');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.48, 0.96, 0.72);
  const hasRainEave = options.hasRainEave !== undefined ? Boolean(options.hasRainEave) : true;
  const hasTasselAndTag = options.hasTasselAndTag !== undefined ? Boolean(options.hasTasselAndTag) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, hasRainEave, hasTasselAndTag, nightMode, scale: scaleVal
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
    crimson_izakaya: {
      paper: '#C9322B',
      wood: '#8A5A36',
      lacquer: '#232126',
      tile: '#3B424D',
      iron: '#333942',
      brass: '#D4A24C',
      tassel: '#B82832',
      glow: '#FF9E2C'
    },
    imperial_gold: {
      paper: '#D98C2B',
      wood: '#6E4427',
      lacquer: '#1F1D22',
      tile: '#353C46',
      iron: '#2F343D',
      brass: '#E2B452',
      tassel: '#C93B4B',
      glow: '#FFB84D'
    },
    midnight_indigo: {
      paper: '#2C4D7E',
      wood: '#5E4230',
      lacquer: '#1D1E24',
      tile: '#323944',
      iron: '#2D333C',
      brass: '#C99B48',
      tassel: '#D46238',
      glow: '#FF9442'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_izakaya;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const lanternH = lanternHeight * S;
  const rLantern = (0.165 + (lanternHeight - 0.48) * 0.09) * S;
  const rCapTop = rLantern * 0.56;
  const rCapBot = rLantern * 0.52;
  const capTopH = 0.058 * S;
  const capBotH = 0.052 * S;
  const chainDrop = 0.145 * S;
  const plateW = 0.145 * S;
  const plateH = 0.56 * S;
  const plateD = 0.044 * S;
  const beamW = 0.068 * S;
  const beamH = 0.072 * S;
  const armHangZ = plateD + rLantern + 0.145 * S;
  const beamLen = armHangZ + 0.095 * S;
  const beamY = 1.08 * S;
  const plateCenterY = beamY - 0.16 * S;
  const braceBotY = plateCenterY - plateH * 0.34;
  const hookPivotY = beamY - beamH * 0.5 - 0.018 * S;
  const eaveW = Math.max(rLantern * 2.55, 0.50 * S);
  const eaveD = beamLen + 0.12 * S;
  const eavePitchH = 0.14 * S;
  const eaveBaseY = beamY + beamH * 0.5 + 0.032 * S;
  const eaveCenterZ = eaveD * 0.5 + 0.008 * S;
  const topCapTopY = -chainDrop;
  const bodyTopY = topCapTopY - capTopH + 0.010 * S;
  const bodyBotY = bodyTopY - lanternH;
  const bodyCenterY = (bodyTopY + bodyBotY) * 0.5;
  const botCapBotY = bodyBotY - capBotH + 0.010 * S;
  const topSocketY = hasRainEave ? (eaveBaseY + eavePitchH + 0.032 * S) : (beamY + beamH * 0.5);

  const L = strictLayout({
    S, lanternH, rLantern, rCapTop, rCapBot, capTopH, capBotH, chainDrop,
    plateW, plateH, plateD, beamW, beamH, armHangZ, beamLen, beamY,
    plateCenterY, braceBotY, hookPivotY, eaveW, eaveD, eavePitchH,
    eaveBaseY, eaveCenterZ, topCapTopY, bodyTopY, bodyBotY, bodyCenterY,
    botCapBotY, topSocketY, hasRainEave, hasTasselAndTag
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matPaper = makeMat('mat_lantern_paper', 'primary_surface', {
    color: pal.paper,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.25,
    aoMode: 'warm',
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.36 : 0.04,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.36,
    nightUseAccent: true
  });

  const matWood = makeMat('mat_cedar_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });

  const matLacquer = makeMat('mat_lacquer_trim', 'secondary_trim', {
    color: pal.lacquer,
    roughness: 0.30,
    metalness: 0.08,
    clearcoat: 0.45,
    clearcoatRoughness: 0.22
  });

  const matTile = makeMat('mat_roof_tile', 'stone_mineral', {
    color: pal.tile,
    roughness: 0.86,
    metalness: 0.04,
    microTexture: true,
    microKind: 'roof_tiles'
  });

  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });

  const matBrass = makeMat('mat_aged_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });

  const matTassel = makeMat('mat_silk_tassel', 'cloth_accent', {
    color: pal.tassel,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });

  const matCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_izakaya;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lantern_paper) {
      matByName.mat_lantern_paper.color.set(p.paper);
      setDayEmissive(matByName.mat_lantern_paper, gHex, 0.04);
      setNightEmissive(matByName.mat_lantern_paper, gHex, 0.36);
    }
    if (matByName.mat_cedar_wood) matByName.mat_cedar_wood.color.set(p.wood);
    if (matByName.mat_lacquer_trim) matByName.mat_lacquer_trim.color.set(p.lacquer);
    if (matByName.mat_roof_tile) matByName.mat_roof_tile.color.set(p.tile);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_aged_brass) matByName.mat_aged_brass.color.set(p.brass);
    if (matByName.mat_silk_tassel) matByName.mat_silk_tassel.color.set(p.tassel);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.85);
    }
  });

  // ---- Wall-Mount Cedar Backplate & Bracket Assembly ----
  const bracketGroup = animGroup;
  const plateGeo = makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.010 * S, { segments: 2, smoothness: smoothVal });
  const plateMesh = markNamedPart(makeMesh('wall_backplate', plateGeo, matWood));
  plateMesh.position.set(0, L.plateCenterY, L.plateD * 0.5);
  bracketGroup.add(plateMesh);
  plateGeo.dispose();

  const plateCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW + 0.028 * S, 0.036 * S, L.plateD + 0.014 * S, 0.008 * S, { segments: 2, smoothness: 2.5 }));
  const plateCapTop = makeMesh('backplate_cap_top', plateCapGeo, matLacquer);
  plateCapTop.position.set(0, L.plateCenterY + L.plateH * 0.5 - 0.008 * S, (L.plateD + 0.014 * S) * 0.5);
  bracketGroup.add(plateCapTop);
  const plateCapBot = makeMesh('backplate_cap_bot', plateCapGeo, matLacquer);
  plateCapBot.position.set(0, L.plateCenterY - L.plateH * 0.5 + 0.008 * S, (L.plateD + 0.014 * S) * 0.5);
  bracketGroup.add(plateCapBot);
  plateCapGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW + 0.016 * S, 0.034 * S, L.plateD + 0.012 * S, 0.006 * S, { segments: 1, smoothness: 2.6 }));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [sIdx, sy] of [[1, L.plateCenterY + L.plateH * 0.30], [2, L.plateCenterY - L.plateH * 0.30]]) {
    const strap = makeMesh(`wall_iron_strap_${sIdx}`, strapGeo, matIron);
    strap.position.set(0, sy, (L.plateD + 0.012 * S) * 0.5);
    bracketGroup.add(strap);
    for (const sx of [-1, 1]) {
      const riv = makeMesh(`wall_rivet_${sIdx}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.plateW * 0.32), sy, L.plateD + 0.014 * S);
      bracketGroup.add(riv);
    }
  }
  strapGeo.dispose();

  const beamGeo = makeRoundedBox(L.beamW, L.beamH, L.beamLen, 0.010 * S, { segments: 2, smoothness: smoothVal });
  const beamMesh = markNamedPart(makeMesh('cantilever_beam', beamGeo, matWood));
  beamMesh.position.set(0, L.beamY, L.plateD * 0.35 + L.beamLen * 0.5);
  bracketGroup.add(beamMesh);
  beamGeo.dispose();

  const beamTipZ = L.plateD * 0.35 + L.beamLen;
  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.014 * S, L.beamH + 0.014 * S, 0.032 * S, 0.007 * S, { segments: 1, smoothness: 2.6 }));
  const endCap = makeMesh('beam_end_cap', endCapGeo, matIron);
  endCap.position.set(0, L.beamY, beamTipZ - 0.006 * S);
  bracketGroup.add(endCap);
  endCapGeo.dispose();

  const endBoss = makeMesh('beam_end_boss', new THREE.SphereGeometry(0.018 * S, 10, 8), matBrass);
  endBoss.scale.set(1, 1, 0.65);
  endBoss.position.set(0, L.beamY, beamTipZ + 0.012 * S);
  bracketGroup.add(endBoss);

  const braceStart = [0, L.braceBotY, L.plateD * 0.65];
  const braceEnd = [0, L.beamY - L.beamH * 0.25, L.armHangZ * 0.62];
  makeStrutBetween('knee_brace', braceStart, braceEnd, [0.025 * S, 0.025 * S], matWood, {
    embed: 0.024 * S, radialSeg: 8, parent: bracketGroup
  });

  const braceCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.016 * S, 0.032 * S, 0.056 * S, 0.006 * S, { segments: 1, smoothness: 2.6 }));
  const braceCollarTop = makeMesh('brace_collar_top', braceCollarGeo, matIron);
  braceCollarTop.position.set(0, L.beamY, L.armHangZ * 0.62);
  bracketGroup.add(braceCollarTop);
  const braceCollarBot = makeMesh('brace_collar_bot', braceCollarGeo, matIron);
  braceCollarBot.position.set(0, L.braceBotY, L.plateD * 0.65);
  bracketGroup.add(braceCollarBot);
  braceCollarGeo.dispose();

  // ---- Optional Mini Japanese Flared Rain Eave (Hisashi) ----
  if (hasRainEave) {
    const rafterGeo = makeRoundedBox(0.036 * S, 0.036 * S, L.eaveD * 0.86, 0.006 * S, { segments: 1, smoothness: 2.5 });
    for (const sx of [-1, 1]) {
      const rafter = makeMesh(`eave_rafter_${sx > 0 ? 'l' : 'r'}`, rafterGeo, matWood);
      rafter.position.set(sx * (L.eaveW * 0.30), L.beamY + L.beamH * 0.5 + 0.016 * S, L.eaveCenterZ);
      bracketGroup.add(rafter);
    }
    rafterGeo.dispose();

    const crossTieGeo = makeRoundedBox(L.eaveW * 0.72, 0.032 * S, 0.044 * S, 0.006 * S, { segments: 1, smoothness: 2.5 });
    const crossTie = makeMesh('eave_cross_tie', crossTieGeo, matWood);
    crossTie.position.set(0, L.beamY + L.beamH * 0.5 + 0.014 * S, L.armHangZ * 0.68);
    bracketGroup.add(crossTie);
    crossTieGeo.dispose();

    const roofGeo = makeFlaredRoof(L.eaveW, L.eavePitchH, L.eaveD, 0.026 * S, 0.055 * S, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('rain_eave_roof', roofGeo, matTile));
    roofMesh.position.set(0, L.eaveBaseY, L.eaveCenterZ);
    bracketGroup.add(roofMesh);
    roofGeo.dispose();

    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eaveW + 0.028 * S, 0.032 * S, 0.042 * S, 0.008 * S, { segments: 2, smoothness: 2.4 }));
    const ridgeCap = makeMesh('eave_ridge_cap', ridgeGeo, matBrass);
    ridgeCap.position.set(0, L.eaveBaseY + L.eavePitchH + 0.012 * S, L.eaveCenterZ);
    bracketGroup.add(ridgeCap);
    ridgeGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.046 * S, 0.007 * S, { segments: 1, smoothness: 2.4, taper: 1.25 }));
    for (const sx of [-1, 1]) {
      const fin = makeMesh(`eave_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
      fin.position.set(sx * (L.eaveW * 0.5 + 0.010 * S), L.eaveBaseY + L.eavePitchH + 0.026 * S, L.eaveCenterZ);
      bracketGroup.add(fin);
    }
    finialGeo.dispose();
  }

  // ---- Forged Iron Hanging Collar & Swing Pivot ----
  const hookCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.016 * S, L.beamH + 0.014 * S, 0.042 * S, 0.006 * S, { segments: 1, smoothness: 2.6 }));
  const hookCollar = makeMesh('iron_hook_collar', hookCollarGeo, matIron);
  hookCollar.position.set(0, L.beamY, L.armHangZ);
  bracketGroup.add(hookCollar);
  hookCollarGeo.dispose();

  const eyeGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 8, 14);
  const hookEye = makeMesh('iron_hook_eye', eyeGeo, matIron);
  hookEye.position.set(0, L.hookPivotY + 0.008 * S, L.armHangZ);
  bracketGroup.add(hookEye);

  const lanternSwingPivot = markNamedPart(mountPivotAtLocal('lantern_swing_pivot', animGroup, [0, L.hookPivotY, L.armHangZ], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 3.5, swayHz: 0.55 }
  }));

  const link1 = makeMesh('chain_link_1', eyeGeo, matIron);
  link1.rotation.y = Math.PI * 0.5;
  link1.position.set(0, -0.022 * S, 0);
  lanternSwingPivot.add(link1);

  const link2 = makeMesh('chain_link_2', eyeGeo, matIron);
  link2.position.set(0, -0.052 * S, 0);
  lanternSwingPivot.add(link2);
  eyeGeo.dispose();

  const bailPts = [
    [-L.rCapTop * 0.72, L.topCapTopY - 0.018 * S, 0],
    [-L.rCapTop * 0.64, L.topCapTopY + 0.042 * S, 0],
    [0, -0.068 * S, 0],
    [L.rCapTop * 0.64, L.topCapTopY + 0.042 * S, 0],
    [L.rCapTop * 0.72, L.topCapTopY - 0.018 * S, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0075 * S, 14, 8, { profile: 'round' });
  const bailMesh = makeMesh('top_bail_arch', bailGeo, matIron);
  lanternSwingPivot.add(bailMesh);
  bailGeo.dispose();

  // ---- Sculpted Chochin Lantern Top & Bottom Lacquered Caps ----
  const radialSeg = lodSeg(22, 14);
  const topCapPairs = [
    [0, L.topCapTopY - L.capTopH],
    [L.rCapTop * 1.06, L.topCapTopY - L.capTopH],
    [L.rCapTop * 1.08, L.topCapTopY - L.capTopH * 0.62],
    [L.rCapTop * 0.94, L.topCapTopY - L.capTopH * 0.28],
    [L.rCapTop * 0.84, L.topCapTopY],
    [0, L.topCapTopY]
  ];
  const topCapGeo = makeLatheProfile(topCapPairs, radialSeg);
  const topCapMesh = markNamedPart(makeMesh('lantern_cap_top', topCapGeo, matLacquer));
  lanternSwingPivot.add(topCapMesh);
  topCapGeo.dispose();

  const topTrimRingGeo = new THREE.TorusGeometry(L.rCapTop * 0.98, 0.008 * S, 8, radialSeg);
  const topTrimRing = makeMesh('lantern_cap_top_trim', topTrimRingGeo, matBrass);
  topTrimRing.rotation.x = Math.PI * 0.5;
  topTrimRing.position.set(0, L.topCapTopY - L.capTopH * 0.34, 0);
  lanternSwingPivot.add(topTrimRing);
  topTrimRingGeo.dispose();

  // ---- Ribbed Washi-Paper Chochin Body ----
  const ribCount = Math.max(8, Math.round(lanternHeight * 14));
  const bodySteps = 32;
  const bodyPairs = [[0, L.bodyBotY - 0.008 * S]];
  for (let i = 0; i <= bodySteps; i++) {
    const t = i / bodySteps;
    const y = L.bodyBotY + t * L.lanternH;
    const belly = 0.54 + 0.46 * Math.pow(Math.sin(t * Math.PI), 0.72);
    const ribWave = 0.0065 * S * Math.abs(Math.sin(t * ribCount * Math.PI));
    const r = Math.max(L.rCapBot * 0.92, L.rLantern * belly + ribWave);
    bodyPairs.push([r, y]);
  }
  bodyPairs.push([0, L.bodyTopY + 0.008 * S]);
  const bodyGeo = makeLatheProfile(bodyPairs, radialSeg);
  const bodyMesh = markNamedPart(makeMesh('lantern_paper_body', bodyGeo, matPaper));
  lanternSwingPivot.add(bodyMesh);
  bodyGeo.dispose();

  for (const [bIdx, frac] of [[1, 0.12], [2, 0.88]]) {
    const bandY = L.bodyBotY + frac * L.lanternH;
    const belly = 0.54 + 0.46 * Math.pow(Math.sin(frac * Math.PI), 0.72);
    const rBand = L.rLantern * belly + 0.008 * S;
    const bandGeo = new THREE.TorusGeometry(rBand, 0.007 * S, 8, radialSeg);
    const bandMesh = makeMesh(`lantern_accent_band_${bIdx}`, bandGeo, matLacquer);
    bandMesh.rotation.x = Math.PI * 0.5;
    bandMesh.position.set(0, bandY, 0);
    lanternSwingPivot.add(bandMesh);
    bandGeo.dispose();
  }

  // ---- Calligraphy Decals (Front +Z and Back -Z for 4-View Polish) ----
  const matCalligraphy = makeCanvasDecal('mat_izakaya_calligraphy', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(28, 20, 18, 0.85)';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = '#181416';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = '900 108px serif';
    ctx2d.fillText('居', w * 0.5, h * 0.24, w * 0.76);
    ctx2d.fillText('酒', w * 0.5, h * 0.52, w * 0.76);
    ctx2d.fillText('屋', w * 0.5, h * 0.80, w * 0.76);

    ctx2d.fillStyle = '#E6B84C';
    ctx2d.fillRect(w * 0.72, h * 0.78, 36, 56);
    ctx2d.strokeStyle = '#181416';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w * 0.72, h * 0.78, 36, 56);
  }, {
    width: 256,
    height: 512,
    roughness: 0.74,
    metalness: 0.02,
    alphaTest: 0.15,
    transparent: true
  });

  const decalW = L.rLantern * 0.92;
  const decalH = L.lanternH * 0.64;
  mountSurfaceDecal('lantern_calligraphy_front', bodyMesh, matCalligraphy, [decalW, decalH], {
    face: '+z',
    surfaceOffset: 0.006 * S,
    conformToSurface: 'auto',
    parent: lanternSwingPivot
  });
  mountSurfaceDecal('lantern_calligraphy_back', bodyMesh, matCalligraphy, [decalW, decalH], {
    face: '-z',
    surfaceOffset: 0.006 * S,
    conformToSurface: 'auto',
    parent: lanternSwingPivot
  });

  // ---- Bottom Lacquered Cap & Cardinal Brass Studs ----
  const botCapPairs = [
    [0, L.botCapBotY],
    [L.rCapBot * 0.82, L.botCapBotY],
    [L.rCapBot * 0.96, L.botCapBotY + L.capBotH * 0.36],
    [L.rCapBot * 1.06, L.botCapBotY + L.capBotH * 0.78],
    [L.rCapBot * 1.04, L.botCapBotY + L.capBotH],
    [0, L.botCapBotY + L.capBotH]
  ];
  const botCapGeo = makeLatheProfile(botCapPairs, radialSeg);
  const botCapMesh = markNamedPart(makeMesh('lantern_cap_bot', botCapGeo, matLacquer));
  lanternSwingPivot.add(botCapMesh);
  botCapGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5;
    const stud = makeMesh(`bot_cap_stud_${i + 1}`, rivetGeo, matBrass);
    stud.position.set(Math.sin(ang) * L.rCapBot * 0.98, L.botCapBotY + L.capBotH * 0.45, Math.cos(ang) * L.rCapBot * 0.98);
    lanternSwingPivot.add(stud);
  }
  rivetGeo.dispose();

  // ---- Localized Energy Core Pivot (Day/Night Emissive Focal Anchor) ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lanternSwingPivot, [0, L.bodyCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const coreBulbGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85, seed: 3 });
  const coreBulb = makeMesh('lantern_flame_core', coreBulbGeo, matCore, false);
  corePivot.add(coreBulb);
  coreBulbGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rCapBot * 0.46, 0.008 * S, 8, 16);
  const glowRing = makeMesh('lantern_bottom_glow_ring', glowRingGeo, matCore, false);
  glowRing.rotation.x = Math.PI * 0.5;
  glowRing.position.set(0, L.botCapBotY - L.bodyCenterY - 0.003 * S, 0);
  corePivot.add(glowRing);
  glowRingGeo.dispose();

  // ---- Optional Silk Tassel & Asymmetric Wooden Sake Tag (Fuda) ----
  if (hasTasselAndTag) {
    const tasselRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 14);
    const tasselRing = makeMesh('tassel_mount_ring', tasselRingGeo, matBrass);
    tasselRing.position.set(0, L.botCapBotY - 0.012 * S, 0);
    lanternSwingPivot.add(tasselRing);
    tasselRingGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
    const tasselBead = makeMesh('tassel_lacquer_bead', beadGeo, matBrass);
    tasselBead.position.set(0, L.botCapBotY - 0.036 * S, 0);
    lanternSwingPivot.add(tasselBead);
    beadGeo.dispose();

    const skirtTopY = L.botCapBotY - 0.048 * S;
    const skirtBotY = skirtTopY - 0.145 * S;
    const tasselPairs = [
      [0, skirtBotY],
      [0.028 * S, skirtBotY + 0.006 * S],
      [0.024 * S, skirtBotY + 0.052 * S],
      [0.015 * S, skirtTopY - 0.018 * S],
      [0.011 * S, skirtTopY],
      [0, skirtTopY]
    ];
    const tasselGeo = makeLatheProfile(tasselPairs, 12);
    const tasselMesh = markNamedPart(makeMesh('lantern_silk_tassel', tasselGeo, matTassel));
    lanternSwingPivot.add(tasselMesh);
    tasselGeo.dispose();

    // Asymmetric wooden menu tag hanging off +X rim of bottom cap
    const tagAnchor = [L.rCapBot * 0.74, L.botCapBotY + 0.008 * S, 0];
    const tagTopPos = [L.rCapBot * 0.86, L.botCapBotY - 0.062 * S, 0.008 * S];
    makeStrutBetween('menu_tag_cord', tagAnchor, tagTopPos, [0.004 * S, 0.004 * S], matTassel, {
      embed: 0.010 * S, radialSeg: 6, parent: lanternSwingPivot
    });

    const tagW = 0.056 * S;
    const tagH = 0.145 * S;
    const tagD = 0.012 * S;
    const tagGeo = makeRoundedBox(tagW, tagH, tagD, 0.004 * S, { segments: 1, smoothness: 2.5 });
    const tagMesh = markNamedPart(makeMesh('menu_fuda_tag', tagGeo, matWood));
    tagMesh.position.set(tagTopPos[0], tagTopPos[1] - tagH * 0.5 + 0.006 * S, tagTopPos[2]);
    tagMesh.rotation.set(0.04, 0.18, -0.06);
    lanternSwingPivot.add(tagMesh);
    tagGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_fuda_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E6CFA8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3A2616';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#1C1614';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.font = 'bold 58px serif';
      ctx2d.fillText('酒', w * 0.5, h * 0.30, w * 0.76);
      ctx2d.fillText('処', w * 0.5, h * 0.70, w * 0.76);
    }, { width: 128, height: 256, roughness: 0.72, metalness: 0.02 });

    mountSurfaceDecal('menu_tag_decal_front', tagMesh, matTagDecal, [tagW * 0.84, tagH * 0.84], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: lanternSwingPivot
    });
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('wall_mount', animGroup, [0, L.plateCenterY, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topSocketY, L.eaveCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plateMesh, beamMesh], {
    name: 'col_lantern_bracket',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lanternSwingPivot, {
    name: 'col_lantern_body',
    type: 'capsule',
    parentNode: lanternSwingPivot,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}