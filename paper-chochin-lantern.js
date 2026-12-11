// Asset: paper_chochin_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Traditional Japanese cedar-post hanging paper chochin lantern with pleated washi ribs, lacquer collars, and day/night glow.

export const meta = {
  id: 'paper_chochin_lantern',
  name: 'Paper Chochin Lantern',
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
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['japan', 'lantern', 'chochin', 'lamp', 'festival', 'shrine', 'lighting', 'prop'],
  region: ['east_asia', 'japan'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of chochin lantern body for warm flame or ambient glow VFX',
    top_stack: 'Front flat stone plinth ledge for small offerings, pebbles, or tea candles',
    slot_1: 'Secondary plinth side corner for miniature incense or festival props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'festival_crimson',
      options: ['festival_crimson', 'shrine_ivory', 'indigo_izakaya']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.70,
      min: 2.20,
      max: 3.40,
      step: 0.10
    },
    lanternProfile: {
      type: 'select',
      group: 'structure',
      default: 'classic_oval',
      options: ['classic_oval', 'tall_cylinder', 'plump_gourd']
    },
    hasRainHood: {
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
      label: 'Festival Crimson Chochin',
      values: { colorway: 'festival_crimson', accentColor: '', postHeight: 2.70, lanternProfile: 'classic_oval', hasRainHood: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Izakaya Post',
      values: { colorway: 'indigo_izakaya', accentColor: '', postHeight: 2.20, lanternProfile: 'plump_gourd', hasRainHood: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Shrine Lantern',
      values: { colorway: 'shrine_ivory', accentColor: '', postHeight: 3.30, lanternProfile: 'tall_cylinder', hasRainHood: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Festival Glow',
      values: { colorway: 'festival_crimson', accentColor: '#FF9E2C', postHeight: 2.80, lanternProfile: 'classic_oval', hasRainHood: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Air Gourd Lantern',
      values: { colorway: 'shrine_ivory', accentColor: '#FF6B35', postHeight: 2.50, lanternProfile: 'plump_gourd', hasRainHood: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stone_toro_lantern',
    'festival_string_lanterns',
    'wooden_ema_plaque_stand',
    'hanging_noren_curtain_frame'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['festival_crimson', 'shrine_ivory', 'indigo_izakaya'], 'festival_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.20, 3.40, 2.70);
  const lanternProfile = pick(options.lanternProfile, ['classic_oval', 'tall_cylinder', 'plump_gourd'], 'classic_oval');
  const hasRainHood = options.hasRainHood !== undefined ? Boolean(options.hasRainHood) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, lanternProfile, hasRainHood, nightMode, scale: scaleVal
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
    festival_crimson: {
      paper: '#C93B4B', wood: '#8F5B34', woodDark: '#5C371E', lacquer: '#222026',
      iron: '#3A414A', brass: '#D4A24C', stone: '#7A828E', tassel: '#E2B04A',
      glow: '#FF9E2C', ink: '#1E1618', crestBg: '#F6E8CC'
    },
    shrine_ivory: {
      paper: '#F4E6CE', wood: '#B07D4F', woodDark: '#754C29', lacquer: '#B4322A',
      iron: '#3B3632', brass: '#DBA94C', stone: '#6E7873', tassel: '#C93B4B',
      glow: '#FFAE42', ink: '#2A1816', crestBg: '#FFF8EB'
    },
    indigo_izakaya: {
      paper: '#EFE3CC', wood: '#4D382B', woodDark: '#30221A', lacquer: '#1D222B',
      iron: '#333A45', brass: '#CFA048', stone: '#5C6470', tassel: '#D44234',
      glow: '#FF8C24', ink: '#1E3356', crestBg: '#F7EFE0'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.festival_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const PROFILE_CFG = {
    classic_oval: { h: 0.64, rBelly: 0.245, rCollar: 0.122, ribs: 7, pinch: 0.0 },
    tall_cylinder: { h: 0.80, rBelly: 0.195, rCollar: 0.132, ribs: 9, pinch: 0.0 },
    plump_gourd: { h: 0.56, rBelly: 0.275, rCollar: 0.114, ribs: 6, pinch: 0.22 }
  };
  const pCfg = PROFILE_CFG[lanternProfile] || PROFILE_CFG.classic_oval;

  const S = scaleVal;
  const plinthBotW = 0.64 * S;
  const plinthBotH = 0.14 * S;
  const plinthBotD = 0.86 * S;
  const plinthTopW = 0.50 * S;
  const plinthTopH = 0.10 * S;
  const plinthTopD = 0.68 * S;
  const plinthTopY = plinthBotH + plinthTopH - 0.015 * S;

  const postW = 0.14 * S;
  const postZ = -0.20 * S;
  const totalH = postHeight * S;
  const postH = totalH - plinthTopY + 0.025 * S;

  const armY = totalH - 0.22 * S;
  const armW = 0.112 * S;
  const armH = 0.108 * S;
  const lanternZ = 0.26 * S;
  const armBackZ = postZ - 0.18 * S;
  const armFrontZ = lanternZ + 0.17 * S;
  const armLen = armFrontZ - armBackZ;
  const armCenterZ = (armBackZ + armFrontZ) * 0.5;

  const hookY = armY - armH * 0.5 - 0.032 * S;
  const chainDrop = 0.135 * S;
  const lanternH = pCfg.h * S;
  const rBelly = pCfg.rBelly * S;
  const rCollar = pCfg.rCollar * S;
  const ribCount = pCfg.ribs;
  const gourdPinch = pCfg.pinch;
  const collarTopH = 0.064 * S;
  const collarBotH = 0.058 * S;
  const lanternTopY = -chainDrop - collarTopH;
  const lanternCenterY = lanternTopY - lanternH * 0.5;
  const lanternBotY = lanternTopY - lanternH;

  const roofW = 0.66 * S;
  const roofD = 0.60 * S;
  const roofPitchH = 0.19 * S;
  const roofBaseY = armY + armH * 0.5 + 0.045 * S;

  const L = strictLayout({
    S, plinthBotW, plinthBotH, plinthBotD, plinthTopW, plinthTopH, plinthTopD, plinthTopY,
    postW, postZ, totalH, postH, armY, armW, armH, lanternZ, armBackZ, armFrontZ, armLen, armCenterZ,
    hookY, chainDrop, lanternH, rBelly, rCollar, ribCount, gourdPinch,
    collarTopH, collarBotH, lanternTopY, lanternCenterY, lanternBotY,
    roofW, roofD, roofPitchH, roofBaseY, hasRainHood
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matWood = makeMat('mat_cedar_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_cedar_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.72, metalness: 0.03
  });
  const matLacquer = makeMat('mat_collar_lacquer', 'secondary_trim', {
    color: pal.lacquer, roughness: 0.36, metalness: 0.08, clearcoat: 0.35, clearcoatRoughness: 0.25
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTassel = makeMat('mat_silk_tassel', 'cloth_accent', {
    color: pal.tassel, roughness: 0.66, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_lantern_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.70, metalness: 0.0, microKind: 'cloth_fold',
    emissive: glowHex, emissiveIntensity: nightMode ? 0.82 : 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.82,
    nightUseAccent: true
  });
  const matCore = makeMat('mat_candle_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.festival_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_cedar_wood) matByName.mat_cedar_wood.color.set(p.wood);
    if (matByName.mat_cedar_dark) matByName.mat_cedar_dark.color.set(p.woodDark);
    if (matByName.mat_collar_lacquer) matByName.mat_collar_lacquer.color.set(p.lacquer);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_silk_tassel) matByName.mat_silk_tassel.color.set(p.tassel);
    if (matByName.mat_lantern_paper) {
      matByName.mat_lantern_paper.color.set(p.paper);
      setDayEmissive(matByName.mat_lantern_paper, gHex, 0.10);
      setNightEmissive(matByName.mat_lantern_paper, gHex, 0.82);
    }
    if (matByName.mat_candle_core) {
      matByName.mat_candle_core.color.set(gHex);
      setDayEmissive(matByName.mat_candle_core, gHex, 0.22);
      setNightEmissive(matByName.mat_candle_core, gHex, 1.55);
    }
  });

  // 1. Stepped Granite Plinth & Asymmetric Accent Stone
  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBotW, L.plinthBotH, L.plinthBotD, 0.022 * S, { segments: 2, smoothness: smoothVal, taper: 0.94 }));
  const plinthBot = markNamedPart(makeMesh('plinth_base', plinthBotGeo, matStone));
  plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.018 * S, { segments: 2, smoothness: smoothVal, taper: 0.95 }));
  const plinthTop = markNamedPart(makeMesh('plinth_tier', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.015 * S, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const riverStoneGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: 1.25, scaleY: 0.56, scaleZ: 0.95, seed: 19 });
  const riverStone = makeMesh('plinth_accent_stone', riverStoneGeo, matStone);
  riverStone.position.set(-0.14 * S, L.plinthTopY + 0.026 * S, 0.20 * S);
  riverStone.rotation.set(0.03, 0.42, -0.02);
  animGroup.add(riverStone);
  riverStoneGeo.dispose();

  // 2. Cedar Post, Iron Shoe Collar, Bands & Cantilevered Crossbeam
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.016 * S, { segments: 2, smoothness: smoothVal, taper: 0.92 }));
  const postMesh = markNamedPart(makeMesh('cedar_post', postGeo, matWood));
  postMesh.position.set(0, L.plinthTopY - 0.025 * S + L.postH * 0.5, L.postZ);
  animGroup.add(postMesh);
  postGeo.dispose();

  const shoeH = 0.16 * S;
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028 * S, shoeH, L.postW + 0.028 * S, 0.010 * S, { segments: 2, smoothness: 2.4 }));
  const shoeMesh = markNamedPart(makeMesh('post_iron_shoe', shoeGeo, matIron));
  shoeMesh.position.set(0, L.plinthTopY + shoeH * 0.5 - 0.012 * S, L.postZ);
  animGroup.add(shoeMesh);
  shoeGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const shoeRivetY = L.plinthTopY + shoeH * 0.58;
  for (const [ri, rx, rz] of [[1, 0, L.postW * 0.5 + 0.015 * S], [2, 0, -(L.postW * 0.5 + 0.015 * S)], [3, L.postW * 0.5 + 0.015 * S, 0], [4, -(L.postW * 0.5 + 0.015 * S), 0]]) {
    const rv = makeMesh(`shoe_rivet_${ri}`, rivetGeo, matBrass);
    rv.position.set(rx, shoeRivetY, L.postZ + rz);
    animGroup.add(rv);
  }

  for (const [bi, frac] of [[1, 0.36], [2, 0.72]]) {
    const bandY = L.plinthTopY + L.postH * frac;
    const wAtY = L.postW * (1 - 0.08 * frac);
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(wAtY + 0.022 * S, 0.048 * S, wAtY + 0.022 * S, 0.008 * S, { segments: 1, smoothness: 2.5 }));
    const band = makeMesh(`post_iron_band_${bi}`, bandGeo, matIron);
    band.position.set(0, bandY, L.postZ);
    animGroup.add(band);
    bandGeo.dispose();

    for (const sz of [-1, 1]) {
      const br = makeMesh(`band_rivet_${bi}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      br.position.set(0, bandY, L.postZ + sz * (wAtY * 0.5 + 0.013 * S));
      animGroup.add(br);
    }
  }

  // Post Top Lacquer Cap & Brass Finial
  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.044 * S, 0.052 * S, L.postW + 0.044 * S, 0.012 * S, { segments: 2, smoothness: 2.3, taper: 0.86 }));
  const postCap = markNamedPart(makeMesh('post_top_cap', postCapGeo, matLacquer));
  postCap.position.set(0, L.totalH + 0.012 * S, L.postZ);
  animGroup.add(postCap);
  postCapGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.046 * S, 0.018 * S], [0.028 * S, 0.042 * S],
    [0.036 * S, 0.068 * S], [0.016 * S, 0.098 * S], [0, 0.118 * S]
  ], lodSeg(16, 10));
  const postFinial = makeMesh('post_brass_finial', finialGeo, matBrass);
  postFinial.position.set(0, L.totalH + 0.032 * S, L.postZ);
  animGroup.add(postFinial);
  finialGeo.dispose();

  // Cantilevered Crossbeam & Knee Brace
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armH, L.armLen, 0.014 * S, { segments: 2, smoothness: smoothVal }));
  const armMesh = markNamedPart(makeMesh('cantilever_crossbeam', armGeo, matWoodDark));
  armMesh.position.set(0, L.armY, L.armCenterZ);
  animGroup.add(armMesh);
  armGeo.dispose();

  const capEndGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armW + 0.018 * S, L.armH + 0.018 * S, 0.044 * S, 0.008 * S, { segments: 1, smoothness: 2.4 }));
  const frontCap = makeMesh('crossbeam_cap_front', capEndGeo, matIron);
  frontCap.position.set(0, L.armY, L.armFrontZ - 0.016 * S);
  animGroup.add(frontCap);
  const backCap = makeMesh('crossbeam_cap_back', capEndGeo, matIron);
  backCap.position.set(0, L.armY, L.armBackZ + 0.016 * S);
  animGroup.add(backCap);
  capEndGeo.dispose();

  const braceMesh = markNamedPart(makeStrutBetween(
    'cantilever_knee_brace',
    [0, L.armY - 0.42 * S, L.postZ + L.postW * 0.36],
    [0, L.armY - L.armH * 0.32, L.lanternZ - 0.07 * S],
    [0.032 * S, 0.028 * S],
    matWoodDark,
    { embed: 0.028 * S, radialSeg: 8, parent: animGroup }
  ));

  const braceCollar = makeMesh('brace_iron_pin', rivetGeo, matBrass);
  braceCollar.position.set(0, L.armY - 0.42 * S, L.postZ + L.postW * 0.5 + 0.006 * S);
  animGroup.add(braceCollar);

  // 3. Optional Flared Cedar Rain Hood + Hanging Wooden Ema Plaque
  if (L.hasRainHood) {
    const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, 0.040 * S, 0.16, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('rain_hood_roof', roofGeo, matWoodDark));
    roofMesh.position.set(0, L.roofBaseY, L.lanternZ);
    animGroup.add(roofMesh);
    roofGeo.dispose();

    const apexY = L.roofBaseY + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, 0.16, 'x');
    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.055 * S, 0.056 * S, 0.074 * S, 0.012 * S, { segments: 2, smoothness: 2.3 }));
    const ridgeBeam = makeMesh('rain_hood_ridge', ridgeGeo, matLacquer);
    ridgeBeam.position.set(0, apexY + 0.024 * S, L.lanternZ);
    animGroup.add(ridgeBeam);
    ridgeGeo.dispose();

    const endTileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.088 * S, 0.086 * S, 0.008 * S, { segments: 1, smoothness: 2.4 }));
    for (const sx of [-1, 1]) {
      const et = makeMesh(`rain_hood_ornament_${sx > 0 ? 'l' : 'r'}`, endTileGeo, matBrass);
      et.position.set(sx * (L.roofW * 0.5 + 0.028 * S), apexY + 0.036 * S, L.lanternZ);
      animGroup.add(et);

      makeStrutBetween(
        `rain_hood_rafter_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.035 * S, L.armY + L.armH * 0.35, L.lanternZ],
        [sx * (L.roofW * 0.24), L.roofBaseY + L.roofPitchH * 0.42, L.lanternZ],
        0.022 * S,
        matWood,
        { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
      );
    }
    endTileGeo.dispose();

    // Side Ema Wooden Signboard Plaque hung from iron peg on right side of post
    const pegY = L.plinthTopY + L.postH * 0.58;
    makeStrutBetween(
      'plaque_iron_peg',
      [L.postW * 0.35, pegY, L.postZ],
      [L.postW * 0.5 + 0.16 * S, pegY, L.postZ],
      0.012 * S,
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
    const plaqueW = 0.15 * S;
    const plaqueH = 0.22 * S;
    const plaqueD = 0.028 * S;
    const plaqueY = pegY - 0.16 * S;
    const plaqueX = L.postW * 0.5 + 0.105 * S;
    const plaqueGeo = makeRecessedPanel(plaqueW, plaqueH, plaqueD, 0.016 * S, 0.008 * S, 0.005 * S, { upAxis: '+z' });
    const plaqueMesh = markNamedPart(makeMesh('side_wooden_plaque', plaqueGeo, matWood));
    plaqueMesh.position.set(plaqueX, plaqueY, L.postZ);
    plaqueMesh.rotation.z = (rand() - 0.5) * 0.05;
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    for (const sx of [-0.042 * S, 0.042 * S]) {
      makeStrutBetween(
        `plaque_cord_${sx > 0 ? 'l' : 'r'}`,
        [plaqueX + sx, pegY, L.postZ],
        [plaqueX + sx, plaqueY + plaqueH * 0.44, L.postZ],
        0.006 * S,
        matIron,
        { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 4. Forged Iron Hanging Eye-Bolt & Pendulum Sway Pivot
  const eyePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.022 * S, 0.082 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));
  const eyePlate = makeMesh('hook_mount_plate', eyePlateGeo, matIron);
  eyePlate.position.set(0, L.armY - L.armH * 0.5 - 0.004 * S, L.lanternZ);
  animGroup.add(eyePlate);
  eyePlateGeo.dispose();

  const topEyeRing = makeMesh('hook_fixed_ring', new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 14), matIron);
  topEyeRing.position.set(0, L.armY - L.armH * 0.5 - 0.022 * S, L.lanternZ);
  animGroup.add(topEyeRing);

  const lanternSwayPivot = markNamedPart(mountPivotAtLocal('lantern_sway_pivot', animGroup, [0, L.hookY, L.lanternZ], {
    role: 'lantern_pendulum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 3.5, swayHz: 0.42 }
  }));

  // Chain Links & Brass Bail Handle
  const linkGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 8, 14);
  const link1 = makeMesh('chain_link_1', linkGeo, matIron);
  link1.position.set(0, -0.020 * S, 0);
  link1.rotation.y = Math.PI * 0.5;
  lanternSwayPivot.add(link1);

  const link2 = makeMesh('chain_link_2', linkGeo, matIron);
  link2.position.set(0, -0.052 * S, 0);
  lanternSwayPivot.add(link2);
  linkGeo.dispose();

  const bailPts = [
    [-L.rCollar * 0.72, -L.chainDrop - 0.015 * S, 0],
    [-L.rCollar * 0.68, -L.chainDrop + 0.036 * S, 0],
    [-L.rCollar * 0.34, -0.068 * S, 0],
    [0, -0.062 * S, 0],
    [L.rCollar * 0.34, -0.068 * S, 0],
    [L.rCollar * 0.68, -L.chainDrop + 0.036 * S, 0],
    [L.rCollar * 0.72, -L.chainDrop - 0.015 * S, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0085 * S, lodSeg(18, 10), 8);
  const bailMesh = markNamedPart(makeMesh('lantern_brass_bail', bailGeo, matBrass));
  lanternSwayPivot.add(bailMesh);
  bailGeo.dispose();

  // 5. Hero Pleated Washi Paper Chochin Body & Bamboo Ribs
  const sampleChochinR = (t) => {
    const sineEnv = Math.sin(t * Math.PI);
    let envR;
    if (lanternProfile === 'tall_cylinder') {
      envR = L.rCollar + (L.rBelly - L.rCollar) * Math.pow(sineEnv, 0.42);
    } else if (lanternProfile === 'plump_gourd') {
      const gourdDip = 1.0 - L.gourdPinch * Math.exp(-Math.pow((t - 0.62) / 0.16, 2));
      envR = (L.rCollar + (L.rBelly - L.rCollar) * Math.pow(sineEnv, 0.62)) * gourdDip;
    } else {
      envR = L.rCollar + (L.rBelly - L.rCollar) * Math.pow(sineEnv, 0.68);
    }
    const pleatAmp = 0.0085 * S * Math.sin(t * Math.PI);
    const pleatWave = Math.abs(Math.sin(t * L.ribCount * Math.PI));
    return envR + pleatAmp * pleatWave;
  };

  const paperPairs = [[0, L.lanternBotY]];
  const profileSteps = L.ribCount * 6;
  for (let i = 0; i <= profileSteps; i++) {
    const t = i / profileSteps;
    const y = L.lanternBotY + t * L.lanternH;
    const r = sampleChochinR(t);
    paperPairs.push([r, y]);
  }
  paperPairs.push([0, L.lanternTopY]);

  const paperGeo = makeLatheProfile(paperPairs, lodSeg(28, 16), null, 45);
  const paperMesh = markNamedPart(makeMesh('chochin_paper_body', paperGeo, matPaper));
  lanternSwayPivot.add(paperMesh);
  paperGeo.dispose();

  // Horizontal Bamboo Rib Hoops seated cleanly in pleat valleys
  for (let i = 1; i < L.ribCount; i++) {
    const t = i / L.ribCount;
    const y = L.lanternBotY + t * L.lanternH;
    const rRib = sampleChochinR(t) + 0.003 * S;
    const ribGeo = new THREE.TorusGeometry(rRib, 0.0055 * S, 6, lodSeg(24, 14));
    const ribMesh = makeMesh(`chochin_bamboo_rib_${i}`, ribGeo, matWoodDark);
    ribMesh.rotation.x = Math.PI * 0.5;
    ribMesh.position.set(0, y, 0);
    lanternSwayPivot.add(ribMesh);
    ribGeo.dispose();
  }

  // Lacquered Top & Bottom Collars + Brass Trim Rings
  const topCollarGeo = makeLatheProfile([
    [0, L.lanternTopY - 0.012 * S],
    [L.rCollar * 1.10, L.lanternTopY - 0.012 * S],
    [L.rCollar * 1.14, L.lanternTopY + 0.014 * S],
    [L.rCollar * 1.04, L.lanternTopY + L.collarTopH * 0.72],
    [L.rCollar * 0.96, L.lanternTopY + L.collarTopH],
    [0, L.lanternTopY + L.collarTopH]
  ], lodSeg(24, 14));
  const topCollar = markNamedPart(makeMesh('chochin_collar_top', topCollarGeo, matLacquer));
  lanternSwayPivot.add(topCollar);
  topCollarGeo.dispose();

  const topBrassRimGeo = new THREE.TorusGeometry(L.rCollar * 1.09, 0.009 * S, 8, lodSeg(22, 12));
  const topBrassRim = makeMesh('chochin_brass_rim_top', topBrassRimGeo, matBrass);
  topBrassRim.rotation.x = Math.PI * 0.5;
  topBrassRim.position.set(0, L.lanternTopY + 0.016 * S, 0);
  lanternSwayPivot.add(topBrassRim);
  topBrassRimGeo.dispose();

  const botCollarGeo = makeLatheProfile([
    [0, L.lanternBotY - L.collarBotH],
    [L.rCollar * 0.92, L.lanternBotY - L.collarBotH],
    [L.rCollar * 1.04, L.lanternBotY - L.collarBotH * 0.35],
    [L.rCollar * 1.10, L.lanternBotY + 0.012 * S],
    [0, L.lanternBotY + 0.012 * S]
  ], lodSeg(24, 14));
  const botCollar = markNamedPart(makeMesh('chochin_collar_bottom', botCollarGeo, matLacquer));
  lanternSwayPivot.add(botCollar);
  botCollarGeo.dispose();

  const botBrassRimGeo = new THREE.TorusGeometry(L.rCollar * 1.05, 0.009 * S, 8, lodSeg(22, 12));
  const botBrassRim = makeMesh('chochin_brass_rim_bot', botBrassRimGeo, matBrass);
  botBrassRim.rotation.x = Math.PI * 0.5;
  botBrassRim.position.set(0, L.lanternBotY - 0.014 * S, 0);
  lanternSwayPivot.add(botBrassRim);
  botBrassRimGeo.dispose();

  // Energy Core Node (Candle Flame / Ember Beacon)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lanternSwayPivot, [0, L.lanternCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const coreEmberGeo = makeLatheProfile([
    [0, -0.022 * S], [0.036 * S, -0.012 * S], [0.044 * S, 0.008 * S], [0.020 * S, 0.042 * S], [0, 0.056 * S]
  ], 12);
  const coreEmber = markNamedPart(makeMesh('beacon_core', coreEmberGeo, matCore, false));
  coreEmber.position.set(0, L.lanternBotY - L.collarBotH - L.lanternCenterY - 0.010 * S, 0);
  corePivot.add(coreEmber);
  coreEmberGeo.dispose();

  // Front (+Z) & Back (-Z) Traditional Crest & Kanji Calligraphy Decals
  const matCrestDecal = makeCanvasDecal('mat_chochin_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.crestBg,
      primaryColor: pal.ink,
      accentColor: pal.brass,
      transparentBg: false
    });
    ctx2d.fillStyle = pal.crestBg;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = Math.max(4, w * 0.024);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.ink;
    ctx2d.font = `bold ${Math.round(h * 0.44)}px serif`;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const glyph = colorway === 'shrine_ivory' ? '神' : colorway === 'indigo_izakaya' ? '酒' : '祭';
    ctx2d.fillText(glyph, w * 0.5, h * 0.52, w * 0.52);
  }, {
    width: 256,
    height: 256,
    roughness: 0.62,
    metalness: 0.02,
    clipCircle: true,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const decalDiameter = Math.min(L.rBelly * 1.18, L.lanternH * 0.44);
  mountSurfaceDecal('chochin_crest_front', paperMesh, matCrestDecal, [decalDiameter, decalDiameter], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: lanternSwayPivot
  });
  mountSurfaceDecal('chochin_crest_back', paperMesh, matCrestDecal, [decalDiameter, decalDiameter], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: lanternSwayPivot
  });

  // 6. Sculpted Hanging Silk Tassel & Lacquer Bead
  const tasselBaseY = L.lanternBotY - L.collarBotH;
  const tasselRing = makeMesh('tassel_brass_ring', new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 8, 12), matBrass);
  tasselRing.position.set(0, tasselBaseY - 0.014 * S, 0);
  lanternSwayPivot.add(tasselRing);

  const tasselBeadGeo = makeLatheProfile([
    [0, -0.056 * S], [0.020 * S, -0.048 * S], [0.026 * S, -0.036 * S], [0.020 * S, -0.024 * S], [0, -0.018 * S]
  ], 14);
  const tasselBead = makeMesh('tassel_lacquer_bead', tasselBeadGeo, matLacquer);
  tasselBead.position.set(0, tasselBaseY, 0);
  lanternSwayPivot.add(tasselBead);
  tasselBeadGeo.dispose();

  const tasselSkirtGeo = makeLatheProfile([
    [0, -0.235 * S], [0.036 * S, -0.232 * S], [0.030 * S, -0.155 * S],
    [0.018 * S, -0.072 * S], [0.022 * S, -0.056 * S], [0, -0.052 * S]
  ], 16);
  const tasselSkirt = markNamedPart(makeMesh('chochin_silk_tassel', tasselSkirtGeo, matTassel));
  tasselSkirt.position.set(0, tasselBaseY, 0);
  lanternSwayPivot.add(tasselSkirt);
  tasselSkirtGeo.dispose();

  const tasselKnot = makeMesh('tassel_brass_knot', new THREE.TorusGeometry(0.020 * S, 0.005 * S, 6, 12), matBrass);
  tasselKnot.rotation.x = Math.PI * 0.5;
  tasselKnot.position.set(0, tasselBaseY - 0.068 * S, 0);
  lanternSwayPivot.add(tasselKnot);

  rivetGeo.dispose();

  // 7. Sockets & Analytical Colliders
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0.08 * S, L.plinthTopY, 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0.16 * S, L.plinthBotH, -0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthBot, plinthTop], {
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([postMesh, armMesh, braceMesh], {
    name: 'col_post_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([paperMesh, topCollar, botCollar], {
    name: 'col_chochin_lantern',
    type: 'capsule',
    parentNode: lanternSwayPivot,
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