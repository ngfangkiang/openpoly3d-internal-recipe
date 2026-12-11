// Asset: terracotta_pot_stack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Cozy stacked terracotta pottery on a slatted wood garden tray with optional side cluster, herb sprout & night candle jar.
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
  affordances: ['placeable_floor', 'destructible_prop', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['terracotta', 'pottery', 'garden', 'courtyard', 'stack', 'craft', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top rim of the primary terracotta pot stack for small plants, candles, or props',
    slot_1: 'Front-left tray deck slot for a gardening tool or seed pouch',
    slot_2: 'Front-right tray area for a spare mini pot or collectible pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_terracotta',
      options: ['classic_terracotta', 'tuscan_ochre', 'glazed_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 5,
      step: 1
    },
    hasSideCluster: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHerbSprout: {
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
      label: 'Classic Courtyard Stack',
      values: {
        colorway: 'classic_terracotta',
        accentColor: '',
        stackCount: 4,
        hasSideCluster: true,
        hasHerbSprout: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Two-Pot Stack',
      values: {
        colorway: 'tuscan_ochre',
        accentColor: '',
        stackCount: 2,
        hasSideCluster: false,
        hasHerbSprout: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Nursery Tower',
      values: {
        colorway: 'classic_terracotta',
        accentColor: '#FF9E2C',
        stackCount: 5,
        hasSideCluster: true,
        hasHerbSprout: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Twilight Garden Glow',
      values: {
        colorway: 'glazed_sage',
        accentColor: '#FF9E2C',
        stackCount: 4,
        hasSideCluster: true,
        hasHerbSprout: false,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Glazed Herb Trio',
      values: {
        colorway: 'glazed_sage',
        accentColor: '#00E5FF',
        stackCount: 3,
        hasSideCluster: true,
        hasHerbSprout: true,
        nightMode: false,
        scale: 1.1
      }
    }
  },
  relatedAssets: [
    'garden_watering_can',
    'potting_soil_sack',
    'wooden_seed_crate',
    'hanging_herb_planter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeCurvedPatch, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_terracotta', 'tuscan_ochre', 'glazed_sage'], 'classic_terracotta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackCount = clampInt(options.stackCount, 2, 5, 4);
  const hasSideCluster = options.hasSideCluster !== undefined ? Boolean(options.hasSideCluster) : true;
  const hasHerbSprout = options.hasHerbSprout !== undefined ? Boolean(options.hasHerbSprout) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackCount, hasSideCluster, hasHerbSprout, nightMode, scale: scaleVal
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
    classic_terracotta: {
      clay: '#C86442',
      clayGlaze: '#E6B98A',
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      brass: '#D4A24C',
      twine: '#C9B182',
      soil: '#4B3627',
      leaf: '#4E9A44',
      glow: '#FF9E2C'
    },
    tuscan_ochre: {
      clay: '#D18445',
      clayGlaze: '#FFF0D4',
      wood: '#8A5D36',
      woodDark: '#5E3D22',
      brass: '#C9963E',
      twine: '#D6C39A',
      soil: '#523B2A',
      leaf: '#5FA649',
      glow: '#FFB347'
    },
    glazed_sage: {
      clay: '#B85D3E',
      clayGlaze: '#6FA38D',
      wood: '#8F6846',
      woodDark: '#5C4029',
      brass: '#D9AE59',
      twine: '#C7B693',
      soil: '#423125',
      leaf: '#3B8C5A',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_terracotta;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const trayW = 0.78 * S;
  const trayD = 0.54 * S;
  const runnerH = 0.026 * S;
  const slatH = 0.022 * S;
  const deckY = runnerH + slatH - 0.004 * S;
  const mainX = hasSideCluster ? -0.115 * S : 0;
  const mainZ = hasSideCluster ? -0.02 * S : 0;
  const rSaucer = 0.168 * S;
  const saucerH = 0.036 * S;
  const basePotH = 0.215 * S;
  const rPotBot = 0.108 * S;
  const rPotRim = 0.162 * S;
  const nestStep = 0.106 * S;
  const sideX = mainX + 0.305 * S;
  const sideZ = mainZ + 0.055 * S;
  const rSideSaucer = 0.104 * S;
  const jarX = hasSideCluster ? -trayW * 0.39 : -0.255 * S;
  const jarZ = hasSideCluster ? -trayD * 0.28 : -0.145 * S;
  const rJar = 0.034 * S;
  const jarH = 0.088 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const L = strictLayout({
    S, trayW, trayD, runnerH, slatH, deckY,
    mainX, mainZ, rSaucer, saucerH, basePotH, rPotBot, rPotRim, nestStep,
    sideX, sideZ, rSideSaucer, jarX, jarZ, rJar, jarH, smoothVal
  });

  const matClay = makeMat('mat_terracotta_clay', 'stone_mineral', {
    color: pal.clay,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle',
    aoMode: 'warm'
  });
  const matClayGlaze = makeMat('mat_terracotta_glaze', 'secondary_trim', {
    color: pal.clayGlaze,
    roughness: 0.42,
    metalness: 0.05,
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle',
    aoMode: 'warm'
  });
  const matWoodDark = makeMat('mat_tray_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    aoMode: 'warm'
  });
  const matBrass = makeMat('mat_pottery_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matTwine = makeMat('mat_hemp_twine', 'cloth_accent', {
    color: pal.twine,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matSoil = makeMat('mat_potting_soil', 'primary_surface', {
    color: pal.soil,
    roughness: 0.92,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone'
  });
  const matLeaf = makeMat('mat_herb_leaf', 'organic_skin', {
    color: pal.leaf,
    roughness: 0.46,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.18,
    metalness: 0.04,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_terracotta;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_terracotta_clay) matByName.mat_terracotta_clay.color.set(p.clay);
    if (matByName.mat_terracotta_glaze) matByName.mat_terracotta_glaze.color.set(p.clayGlaze);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_tray_wood_dark) matByName.mat_tray_wood_dark.color.set(p.woodDark);
    if (matByName.mat_pottery_brass) matByName.mat_pottery_brass.color.set(p.brass);
    if (matByName.mat_hemp_twine) matByName.mat_hemp_twine.color.set(p.twine);
    if (matByName.mat_potting_soil) matByName.mat_potting_soil.color.set(p.soil);
    if (matByName.mat_herb_leaf) matByName.mat_herb_leaf.color.set(p.leaf);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.16);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.45);
    }
  });

  const buildSaucerGeo = (rOuter, h) => {
    const rFloor = rOuter * 0.78;
    const rInnerRim = rOuter - 0.014 * S;
    const floorT = h * 0.42;
    return makeLatheProfile([
      [0, 0],
      [rFloor, 0],
      [rOuter * 0.96, h * 0.25],
      [rOuter, h * 0.85],
      [rOuter * 0.985, h],
      [rInnerRim, h],
      [rInnerRim * 0.96, h * 0.82],
      [rFloor * 0.92, floorT],
      [0, floorT]
    ], lodSeg(24, 14), null, 34);
  };

  const buildPotGeo = (rBot, rRim, h) => {
    const collarH = h * 0.23;
    const rShoulder = rRim * 0.90;
    const rInnerRim = rRim - 0.017 * S;
    const rInnerBot = rBot * 0.74;
    const baseT = h * 0.14;
    return makeLatheProfile([
      [0, 0],
      [rBot * 0.94, 0],
      [rBot, h * 0.05],
      [rShoulder, h - collarH],
      [rRim * 0.99, h - collarH + 0.008 * S],
      [rRim, h - collarH * 0.55],
      [rRim * 1.005, h * 0.96],
      [rRim * 0.965, h],
      [rInnerRim, h],
      [rInnerRim * 0.96, h - collarH * 0.85],
      [rInnerBot, baseT],
      [0, baseT]
    ], lodSeg(26, 16), null, 32);
  };

  const buildCollarBandGeo = (rRim, h) => {
    const collarY = h * 0.765;
    const bandH = h * 0.065;
    const rBand = rRim * 0.955;
    return makeLatheProfile([
      [rBand - 0.008 * S, collarY - bandH * 0.5],
      [rBand + 0.009 * S, collarY - bandH * 0.35],
      [rBand + 0.011 * S, collarY + bandH * 0.1],
      [rBand + 0.008 * S, collarY + bandH * 0.45],
      [rBand - 0.008 * S, collarY + bandH * 0.5]
    ], lodSeg(24, 14), null, 30);
  };

  const runnerGeo = makeRoundedBox(L.trayW - 0.04 * S, L.runnerH, 0.072 * S, 0.007 * S, 2, L.smoothVal);
  for (const [rIdx, sz] of [-1, 1].entries()) {
    const runner = makeMesh(`tray_runner_${rIdx === 0 ? 'b' : 'f'}`, runnerGeo, matWoodDark);
    runner.position.set(0, L.runnerH * 0.5, sz * (L.trayD * 0.5 - 0.072 * S));
    animGroup.add(runner);
  }
  runnerGeo.dispose();

  const slatCount = 5;
  const slatDepth = 0.086 * S;
  const slatSpan = L.trayD - 0.104 * S;
  const slatGeo = makeRoundedBox(L.trayW, L.slatH, slatDepth, 0.006 * S, 2, L.smoothVal);
  for (let i = 0; i < slatCount; i++) {
    const t = i / (slatCount - 1);
    const sz = -slatSpan * 0.5 + t * slatSpan;
    const slat = markNamedPart(makeMesh(`tray_slat_${i + 1}`, slatGeo, i % 2 === 0 ? matWood : matWoodDark));
    slat.position.set(0, L.runnerH + L.slatH * 0.5 - 0.004 * S, sz);
    slat.rotation.set((rand() - 0.5) * 0.016, (rand() - 0.5) * 0.012, (rand() - 0.5) * 0.012);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const frontRailGeo = makeRoundedBox(L.trayW * 0.54, 0.042 * S, 0.018 * S, 0.005 * S, 2, L.smoothVal);
  const frontRail = markNamedPart(makeMesh('tray_front_plaque_board', frontRailGeo, matWoodDark));
  frontRail.position.set(0, 0.025 * S, L.trayD * 0.5 + 0.005 * S);
  animGroup.add(frontRail);
  frontRailGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.056 * S, 0.007 * S, 2, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bracket = makeMesh(`tray_corner_bracket_${tag}`, bracketGeo, matBrass);
      bracket.position.set(sx * (L.trayW * 0.5 - 0.018 * S), L.deckY - 0.020 * S, sz * (L.trayD * 0.5 - 0.018 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`tray_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.trayW * 0.5 - 0.014 * S), L.deckY + 0.006 * S, sz * (L.trayD * 0.5 - 0.014 * S));
      animGroup.add(rivet);
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  const matTrayDecal = makeCanvasDecal('mat_pottery_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2514';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF3DC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KILN CLAY · 04', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.14 });
  mountSurfaceDecal('tray_front_label', frontRail, matTrayDecal, [0.24 * S, 0.032 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const mainSaucerGeo = buildSaucerGeo(L.rSaucer, L.saucerH);
  const mainSaucer = markNamedPart(makeMesh('main_saucer', mainSaucerGeo, matClay));
  mainSaucer.position.set(L.mainX, L.deckY - 0.004 * S, L.mainZ);
  animGroup.add(mainSaucer);
  mainSaucerGeo.dispose();

  const potBaseY = L.deckY - 0.004 * S + L.saucerH * 0.40;
  let topPotY = potBaseY;
  let topPotH = L.basePotH;
  let topPotRimR = L.rPotRim;
  let topPotTiltX = 0;
  let topPotTiltZ = 0;

  for (let i = 0; i < stackCount; i++) {
    const scaleF = Math.pow(0.955, i);
    const pH = L.basePotH * scaleF;
    const pBotR = L.rPotBot * scaleF;
    const pRimR = L.rPotRim * scaleF;
    const py = potBaseY + i * L.nestStep;
    const tiltX = i === 0 ? 0 : (rand() - 0.5) * 0.042;
    const tiltZ = i === 0 ? 0 : (rand() - 0.5) * 0.042;
    const yaw = i * 1.15 + (rand() - 0.5) * 0.25;

    const potGeo = buildPotGeo(pBotR, pRimR, pH);
    const potMesh = markNamedPart(makeMesh(`main_pot_${i + 1}`, potGeo, matClay));
    potMesh.position.set(L.mainX, py, L.mainZ);
    potMesh.rotation.set(tiltX, yaw, tiltZ);
    animGroup.add(potMesh);
    potGeo.dispose();

    const bandGeo = buildCollarBandGeo(pRimR, pH);
    const bandMesh = makeMesh(`main_pot_band_${i + 1}`, bandGeo, matClayGlaze);
    bandMesh.position.set(L.mainX, py, L.mainZ);
    bandMesh.rotation.set(tiltX, yaw, tiltZ);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    topPotY = py;
    topPotH = pH;
    topPotRimR = pRimR;
    topPotTiltX = tiltX;
    topPotTiltZ = tiltZ;
  }

  const twineGeo = wrapRibbonOnSurface(
    (y) => {
      const t = clamp((y - (potBaseY + 0.04 * S)) / (L.basePotH * 0.52), 0, 1, 0.5);
      return L.rPotBot + (L.rPotRim * 0.90 - L.rPotBot) * t + 0.005 * S;
    },
    potBaseY + 0.045 * S,
    potBaseY + L.basePotH * 0.56,
    { turns: 2.5, samples: 44, thickness: 0.007 * S, width: 0.012 * S, embed: 0.001 * S, profile: 'round' }
  );
  const twineMesh = markNamedPart(makeMesh('stack_twine_wrap', twineGeo, matTwine));
  twineMesh.position.set(L.mainX, 0, L.mainZ);
  animGroup.add(twineMesh);
  twineGeo.dispose();

  if (hasHerbSprout) {
    const soilY = topPotY + topPotH * 0.84;
    const soilGeo = makeSmoothBlob(topPotRimR * 0.72, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.4, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 19
    });
    const soilMesh = markNamedPart(makeMesh('top_soil_mound', soilGeo, matSoil));
    soilMesh.position.set(L.mainX, soilY, L.mainZ);
    soilMesh.rotation.set(topPotTiltX, 0, topPotTiltZ);
    animGroup.add(soilMesh);
    soilGeo.dispose();

    const pebbleGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.2, scaleY: 0.65, scaleZ: 0.9, seed: 31 });
    for (const [pIdx, px, pz] of [[1, 0.052, 0.036], [2, -0.048, 0.042], [3, 0.012, -0.054]]) {
      const pebble = makeMesh(`soil_pebble_${pIdx}`, pebbleGeo, matClayGlaze);
      pebble.position.set(L.mainX + px * S, soilY + 0.022 * S, L.mainZ + pz * S);
      pebble.rotation.set(0.2 * pIdx, 0.9 * pIdx, 0.15 * pIdx);
      animGroup.add(pebble);
    }
    pebbleGeo.dispose();

    const stemGeo = makeTaperedTube(
      [[0, 0, 0], [0.004 * S, 0.035 * S, 0.002 * S], [0, 0.072 * S, 0]],
      [0.011 * S, 0.008 * S, 0.005 * S],
      8, 8
    );
    const stemMesh = markNamedPart(makeMesh('herb_center_stem', stemGeo, matLeaf));
    stemMesh.position.set(L.mainX, soilY + 0.012 * S, L.mainZ);
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const leafOuterGeo = makeCurvedPatch(0.052 * S, 0.095 * S, 0.008 * S, 0.014 * S, 0.022 * S, { segX: 6, segY: 8, oval: 0.82 });
    const leafInnerGeo = makeCurvedPatch(0.038 * S, 0.068 * S, 0.007 * S, 0.011 * S, 0.018 * S, { segX: 6, segY: 6, oval: 0.85 });
    for (let li = 0; li < 6; li++) {
      const ang = (li / 6) * Math.PI * 2 + 0.25;
      const isOuter = li % 2 === 0;
      const leaf = makeMesh(`herb_leaf_${li + 1}`, isOuter ? leafOuterGeo : leafInnerGeo, matLeaf);
      const rOff = (isOuter ? 0.036 : 0.022) * S;
      const yOff = (isOuter ? 0.048 : 0.068) * S;
      leaf.position.set(L.mainX + Math.sin(ang) * rOff, soilY + yOff, L.mainZ + Math.cos(ang) * rOff);
      leaf.rotation.order = 'YXZ';
      leaf.rotation.set(isOuter ? 0.95 : 0.58, ang, 0);
      animGroup.add(leaf);
    }
    leafOuterGeo.dispose();
    leafInnerGeo.dispose();
  }

  if (hasSideCluster) {
    const sideSaucerGeo = buildSaucerGeo(L.rSideSaucer, 0.026 * S);
    const sideSaucer = markNamedPart(makeMesh('side_saucer', sideSaucerGeo, matClay));
    sideSaucer.position.set(L.sideX, L.deckY - 0.004 * S, L.sideZ);
    animGroup.add(sideSaucer);
    sideSaucerGeo.dispose();

    const sideBaseY = L.deckY - 0.004 * S + 0.011 * S;
    for (let si = 0; si < 2; si++) {
      const sf = Math.pow(0.94, si);
      const sH = 0.135 * S * sf;
      const sBotR = 0.066 * S * sf;
      const sRimR = 0.098 * S * sf;
      const sPotGeo = buildPotGeo(sBotR, sRimR, sH);
      const sPot = markNamedPart(makeMesh(`side_pot_${si + 1}`, sPotGeo, matClay));
      sPot.position.set(L.sideX, sideBaseY + si * 0.068 * S, L.sideZ);
      sPot.rotation.set(si === 0 ? 0 : 0.035, 0.6 + si * 1.4, si === 0 ? 0 : -0.028);
      animGroup.add(sPot);
      sPotGeo.dispose();

      const sBandGeo = buildCollarBandGeo(sRimR, sH);
      const sBand = makeMesh(`side_pot_band_${si + 1}`, sBandGeo, matClayGlaze);
      sBand.position.set(L.sideX, sideBaseY + si * 0.068 * S, L.sideZ);
      sBand.rotation.set(si === 0 ? 0 : 0.035, 0.6 + si * 1.4, si === 0 ? 0 : -0.028);
      animGroup.add(sBand);
      sBandGeo.dispose();
    }

    const rMiniRim = 0.056 * S;
    const miniPotH = 0.088 * S;
    const miniPotGeo = buildPotGeo(0.038 * S, rMiniRim, miniPotH);
    const miniPot = markNamedPart(makeMesh('side_tipped_pot', miniPotGeo, matClay));
    miniPot.position.set(L.sideX + 0.02 * S, L.deckY + rMiniRim * 0.88, L.sideZ - 0.185 * S);
    miniPot.rotation.set(0.18, -0.55, Math.PI * 0.48);
    animGroup.add(miniPot);
    miniPotGeo.dispose();

    const trowelX = -L.trayW * 0.34;
    const trowelZ = L.trayD * 0.27;
    const handleGeo = makeLatheProfile([
      [0, 0],
      [0.011 * S, 0.006 * S],
      [0.015 * S, 0.038 * S],
      [0.012 * S, 0.082 * S],
      [0.009 * S, 0.095 * S],
      [0, 0.095 * S]
    ], 12, null, 36);
    const trowelHandle = markNamedPart(makeMesh('garden_trowel_handle', handleGeo, matWood));
    trowelHandle.position.set(trowelX, L.deckY + 0.014 * S, trowelZ);
    trowelHandle.rotation.set(Math.PI * 0.5, 0, -0.42);
    animGroup.add(trowelHandle);
    handleGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.012 * S, 0], [0.012 * S, 0], [0.028 * S, 0.042 * S], [0.022 * S, 0.085 * S], [0, 0.112 * S], [-0.022 * S, 0.085 * S], [-0.028 * S, 0.042 * S]],
      0.006 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const trowelBlade = markNamedPart(makeMesh('garden_trowel_blade', bladeGeo, matBrass));
    trowelBlade.position.set(trowelX + 0.036 * S, L.deckY + 0.011 * S, trowelZ + 0.082 * S);
    trowelBlade.rotation.set(0.08, 0.42, 0);
    animGroup.add(trowelBlade);
    bladeGeo.dispose();
  }

  const jarBaseY = L.deckY - 0.003 * S;
  const jarBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rJar * 1.04, 0],
    [L.rJar * 1.06, 0.012 * S],
    [L.rJar * 0.94, 0.016 * S],
    [0, 0.016 * S]
  ], 16, null, 34);
  const jarBase = markNamedPart(makeMesh('night_lantern_base', jarBaseGeo, matBrass));
  jarBase.position.set(L.jarX, jarBaseY, L.jarZ);
  animGroup.add(jarBase);
  jarBaseGeo.dispose();

  const jarBodyGeo = makeLatheProfile([
    [0, 0.012 * S],
    [L.rJar * 0.96, 0.012 * S],
    [L.rJar, 0.026 * S],
    [L.rJar, L.jarH - 0.020 * S],
    [L.rJar * 0.78, L.jarH - 0.008 * S],
    [L.rJar * 0.80, L.jarH],
    [0, L.jarH]
  ], 18, null, 36);
  const jarBody = markNamedPart(makeMesh('night_lantern_glass', jarBodyGeo, matGlass, false));
  jarBody.position.set(L.jarX, jarBaseY, L.jarZ);
  animGroup.add(jarBody);
  jarBodyGeo.dispose();

  const jarCoreGeo = makeSmoothBlob(L.rJar * 0.44, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85, seed: 5 });
  const jarCore = markNamedPart(makeMesh('night_lantern_core', jarCoreGeo, matGlow, false));
  jarCore.position.set(L.jarX, jarBaseY + L.jarH * 0.48, L.jarZ);
  animGroup.add(jarCore);
  jarCoreGeo.dispose();

  const jarLidGeo = makeLatheProfile([
    [0, L.jarH - 0.004 * S],
    [L.rJar * 0.90, L.jarH - 0.004 * S],
    [L.rJar * 0.94, L.jarH + 0.012 * S],
    [L.rJar * 0.60, L.jarH + 0.020 * S],
    [0, L.jarH + 0.022 * S]
  ], 16, null, 34);
  const jarLid = makeMesh('night_lantern_lid', jarLidGeo, matBrass);
  jarLid.position.set(L.jarX, jarBaseY, L.jarZ);
  animGroup.add(jarLid);
  jarLidGeo.dispose();

  const jarBailGeo = makeTaperedTube(
    [
      [-L.rJar * 0.82, L.jarH + 0.006 * S, 0],
      [-L.rJar * 0.65, L.jarH + 0.044 * S, 0],
      [0, L.jarH + 0.056 * S, 0],
      [L.rJar * 0.65, L.jarH + 0.044 * S, 0],
      [L.rJar * 0.82, L.jarH + 0.006 * S, 0]
    ],
    0.0038 * S, 14, 6
  );
  const jarBail = makeMesh('night_lantern_handle', jarBailGeo, matBrass);
  jarBail.position.set(L.jarX, jarBaseY, L.jarZ);
  animGroup.add(jarBail);
  jarBailGeo.dispose();

  addSocket('top_stack', animGroup, [L.mainX, topPotY + topPotH, L.mainZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.trayW * 0.34, L.deckY, L.trayD * 0.27], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.sideX, L.deckY + (hasSideCluster ? 0.205 * S : 0), L.sideZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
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