// Asset: gothic_wall_sconce | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | Pivot: wall-back (+Z forward)
export const meta = {
  id: 'gothic_wall_sconce',
  name: 'Gothic Wall Sconce',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['gothic', 'sconce', 'wall_lamp', 'lantern', 'candle', 'medieval', 'dungeon', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall mounting anchor facing +Z outward from the wall plane',
    flame_fx: 'Primary flame tip emitter anchor for fire sparks, smoke, or arcane embers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'wrought_iron',
      options: ['wrought_iron', 'aged_bronze', 'cathedral_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armReach: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.44,
      step: 0.02
    },
    candleStyle: {
      type: 'select',
      group: 'structure',
      default: 'single_lantern',
      options: ['single_lantern', 'triple_candelabra', 'spired_caged']
    },
    hasBackplateCrest: {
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
      label: 'Wrought Iron Lantern',
      values: { colorway: 'wrought_iron', accentColor: '', armReach: 0.34, candleStyle: 'single_lantern', hasBackplateCrest: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Sconce',
      values: { colorway: 'wrought_iron', accentColor: '', armReach: 0.24, candleStyle: 'single_lantern', hasBackplateCrest: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Cathedral Candelabra',
      values: { colorway: 'cathedral_gilded', accentColor: '', armReach: 0.44, candleStyle: 'triple_candelabra', hasBackplateCrest: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Lit Spired Sanctuary',
      values: { colorway: 'aged_bronze', accentColor: '#FF9E2C', armReach: 0.36, candleStyle: 'spired_caged', hasBackplateCrest: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Arcane Triple Sconce',
      values: { colorway: 'cathedral_gilded', accentColor: '#00E5FF', armReach: 0.30, candleStyle: 'triple_candelabra', hasBackplateCrest: false, nightMode: true, scale: 0.95 }
    }
  },
  relatedAssets: [
    'gothic_iron_chandelier',
    'stone_gargoyle_bracket',
    'cathedral_stained_window',
    'dungeon_floor_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['wrought_iron', 'aged_bronze', 'cathedral_gilded'], 'wrought_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armReach = clamp(options.armReach, 0.24, 0.44, 0.34);
  const candleStyle = pick(options.candleStyle, ['single_lantern', 'triple_candelabra', 'spired_caged'], 'single_lantern');
  const hasBackplateCrest = options.hasBackplateCrest !== undefined ? Boolean(options.hasBackplateCrest) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armReach, candleStyle, hasBackplateCrest, nightMode, scale: scaleVal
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
    wrought_iron:     { iron: '#343A44', trim: '#8A94A3', stone: '#5B626E', wax: '#F2E7CF', glass: '#D8E8F4', flame: '#FF9E2C' },
    aged_bronze:      { iron: '#4B3C32', trim: '#B8894B', stone: '#68625C', wax: '#F4E5C6', glass: '#EBD9B8', flame: '#FF9224' },
    cathedral_gilded: { iron: '#2F333C', trim: '#D4A24C', stone: '#6F7580', wax: '#FFF5E1', glass: '#E2EFF8', flame: '#FFB338' }
  };
  const pal = PALETTES[colorway] || PALETTES.wrought_iron;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const bpW = 0.22 * S;
  const bpH = 0.62 * S;
  const bpD = 0.032 * S;
  const reachZ = armReach * S;
  const armExitY = -0.06 * S;
  const cupY = -0.02 * S;
  const rCup = 0.072 * S;
  const rCandle = 0.030 * S;
  const candleH = candleStyle === 'triple_candelabra' ? 0.19 * S : 0.15 * S;
  const flameY = cupY + 0.032 * S + candleH + 0.034 * S;
  const cageH = candleStyle === 'spired_caged' ? 0.30 * S : 0.25 * S;
  const rCage = candleStyle === 'spired_caged' ? 0.098 * S : 0.088 * S;
  const rGlass = rCage - 0.015 * S;
  const rMedallion = 0.048 * S;
  const rRivet = 0.011 * S;

  const L = strictLayout({
    S, bpW, bpH, bpD, reachZ, armExitY, cupY,
    rCup, rCandle, candleH, flameY, cageH, rCage, rGlass, rMedallion, rRivet
  });

  const matIron = makeMat('mat_sconce_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_sconce_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matStone = makeMat('mat_sconce_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matWax = makeMat('mat_sconce_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.56,
    metalness: 0.0,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 0.24 : 0.03,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.03,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 0.24,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_sconce_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.30,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 0.26 : 0.03,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.03,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 0.26,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_sconce_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.0,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.75 : 0.45,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.wrought_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_sconce_iron) matByName.mat_sconce_iron.color.set(p.iron);
    if (matByName.mat_sconce_trim) matByName.mat_sconce_trim.color.set(p.trim);
    if (matByName.mat_sconce_stone) matByName.mat_sconce_stone.color.set(p.stone);
    if (matByName.mat_sconce_wax) {
      matByName.mat_sconce_wax.color.set(p.wax);
      setDayEmissive(matByName.mat_sconce_wax, fHex, 0.03);
      setNightEmissive(matByName.mat_sconce_wax, fHex, 0.24);
    }
    if (matByName.mat_sconce_glass) {
      matByName.mat_sconce_glass.color.set(p.glass);
      setDayEmissive(matByName.mat_sconce_glass, fHex, 0.03);
      setNightEmissive(matByName.mat_sconce_glass, fHex, 0.26);
    }
    if (matByName.mat_sconce_flame) {
      matByName.mat_sconce_flame.color.set(fHex);
      setDayEmissive(matByName.mat_sconce_flame, fHex, 0.45);
      setNightEmissive(matByName.mat_sconce_flame, fHex, 1.75);
    }
  });

  // 1. Primary Gothic Pointed-Arch Backplate + Rear Mounting Gasket
  const hw = L.bpW * 0.5;
  const hh = L.bpH * 0.5;
  const bpPts = [
    [0, hh],
    [hw * 0.62, hh * 0.72],
    [hw, hh * 0.34],
    [hw * 0.86, 0],
    [hw, -hh * 0.34],
    [hw * 0.62, -hh * 0.72],
    [0, -hh],
    [-hw * 0.62, -hh * 0.72],
    [-hw, -hh * 0.34],
    [-hw * 0.86, 0],
    [-hw, hh * 0.34],
    [-hw * 0.62, hh * 0.72]
  ];
  const bpGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bpPts, L.bpD, 0.007 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    bevelSegments: 2
  }));
  const backplateMesh = markNamedPart(makeMesh('sconce_backplate', bpGeo, matIron));
  backplateMesh.position.set(0, 0, L.bpD * 0.5 + 0.008 * S);
  animGroup.add(backplateMesh);
  bpGeo.dispose();

  const gasketPts = bpPts.map(([x, y]) => [x * 0.88, y * 0.90]);
  const gasketGeo = makeBeveledExtrude(gasketPts, 0.012 * S, 0.003 * S, {
    axis: 'z',
    cornerRadius: 0.008 * S,
    bevelSegments: 1
  });
  const gasketMesh = markNamedPart(makeMesh('sconce_wall_gasket', gasketGeo, matStone));
  gasketMesh.position.set(0, 0, 0.006 * S);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const inlayPts = bpPts.map(([x, y]) => [x * 0.74, y * 0.78]);
  const inlayGeo = makeBeveledExtrude(inlayPts, 0.014 * S, 0.004 * S, {
    axis: 'z',
    cornerRadius: 0.008 * S,
    bevelSegments: 1
  });
  const inlayMesh = markNamedPart(makeMesh('sconce_backplate_inlay', inlayGeo, matStone));
  inlayMesh.position.set(0, 0, L.bpD + 0.012 * S);
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  // 4 Backplate Mounting Rivets
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [ri, rx, ry] of [
    [1, -hw * 0.68, hh * 0.36],
    [2, hw * 0.68, hh * 0.36],
    [3, -hw * 0.68, -hh * 0.36],
    [4, hw * 0.68, -hh * 0.36]
  ]) {
    const rivet = makeMesh(`sconce_rivet_${ri}`, rivetGeo, matTrim);
    rivet.position.set(rx, ry, L.bpD + 0.014 * S);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // Optional Gothic Heraldic Medallion Crest & Fleur-de-Lis Finials
  if (hasBackplateCrest) {
    const medallionGeo = makeLatheProfile([
      [0, -0.010 * S],
      [L.rMedallion, -0.010 * S],
      [L.rMedallion * 1.04, 0],
      [L.rMedallion * 0.94, 0.012 * S],
      [0, 0.012 * S]
    ], 18);
    medallionGeo.rotateX(Math.PI * 0.5);
    const medallionMesh = markNamedPart(makeMesh('sconce_crest_medallion', medallionGeo, matTrim));
    medallionMesh.position.set(0, hh * 0.34, L.bpD + 0.022 * S);
    animGroup.add(medallionMesh);
    medallionGeo.dispose();

    const matCrestDecal = makeCanvasDecal('mat_sconce_crest_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
        bgColor: '#2B2F38',
        primaryColor: '#D4A24C',
        accentColor: '#FFF5E1'
      });
    }, {
      width: 256,
      height: 256,
      roughness: 0.36,
      metalness: 0.35,
      clipCircle: true
    });
    mountSurfaceDecal('sconce_crest_emblem', medallionMesh, matCrestDecal, [L.rMedallion * 1.68, L.rMedallion * 1.68], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const finialPts = [
      [0, 0.085 * S],
      [0.026 * S, 0.032 * S],
      [0.014 * S, 0.012 * S],
      [0.032 * S, -0.008 * S],
      [0.016 * S, -0.038 * S],
      [0, -0.052 * S],
      [-0.016 * S, -0.038 * S],
      [-0.032 * S, -0.008 * S],
      [-0.014 * S, 0.012 * S],
      [-0.026 * S, 0.032 * S]
    ];
    const topFinialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finialPts, 0.018 * S, 0.004 * S, {
      axis: 'z',
      cornerRadius: 0.004 * S,
      bevelSegments: 1
    }));
    const topFinial = markNamedPart(makeMesh('sconce_top_finial', topFinialGeo, matTrim));
    topFinial.position.set(0, hh + 0.024 * S, L.bpD * 0.5 + 0.008 * S);
    animGroup.add(topFinial);

    const botFinial = makeMesh('sconce_bot_finial', topFinialGeo, matTrim);
    botFinial.rotation.z = Math.PI;
    botFinial.position.set(0, -hh - 0.022 * S, L.bpD * 0.5 + 0.008 * S);
    animGroup.add(botFinial);
    topFinialGeo.dispose();
  }

  // 2. Sculpted Forged S-Scroll Bracket Arm + Under-Brace + Mounting Collar
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.036 * S, 0.012 * S, 2, 2.4));
  const collarMesh = markNamedPart(makeMesh('sconce_arm_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.armExitY, L.bpD + 0.020 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const mainArmPts = [
    [0, L.armExitY, L.bpD * 0.45],
    [0, L.armExitY - 0.018 * S, L.bpD + L.reachZ * 0.24],
    [0, L.armExitY - 0.052 * S, L.bpD + L.reachZ * 0.56],
    [0, L.cupY - 0.038 * S, L.reachZ * 0.88],
    [0, L.cupY - 0.008 * S, L.reachZ]
  ];
  const mainArmGeo = makeTaperedTube(
    mainArmPts,
    [0.020 * S, 0.017 * S, 0.015 * S, 0.014 * S, 0.016 * S],
    16, 8,
    { profile: 'rect', aspect: 1.25, normalHint: [0, 1, 0], capEnds: true }
  );
  const mainArmMesh = markNamedPart(makeMesh('sconce_main_arm', mainArmGeo, matIron));
  animGroup.add(mainArmMesh);
  mainArmGeo.dispose();

  const lowerBracePts = [
    [0, -hh * 0.62, L.bpD * 0.55],
    [0, -hh * 0.54, L.bpD + L.reachZ * 0.22],
    [0, -hh * 0.36, L.bpD + L.reachZ * 0.44],
    [0, L.armExitY - 0.048 * S, L.bpD + L.reachZ * 0.56]
  ];
  const lowerBraceGeo = makeTaperedTube(
    lowerBracePts,
    [0.014 * S, 0.012 * S, 0.011 * S, 0.012 * S],
    14, 8,
    { profile: 'rect', aspect: 1.15, normalHint: [0, 1, 0], capEnds: true }
  );
  const lowerBraceMesh = markNamedPart(makeMesh('sconce_scroll_brace', lowerBraceGeo, matIron));
  animGroup.add(lowerBraceMesh);
  lowerBraceGeo.dispose();

  const voluteRing = makeMesh('sconce_scroll_volute', new THREE.TorusGeometry(0.030 * S, 0.007 * S, 8, 16), matTrim);
  voluteRing.rotation.y = Math.PI * 0.5;
  voluteRing.position.set(0, -hh * 0.44, L.bpD + L.reachZ * 0.28);
  animGroup.add(voluteRing);

  // 3. Helper to build a sculpted Bobeche Cup + Pillar Candle + Wick + Glowing Flame
  const buildCandleUnit = (prefix, xPos, yBase, zPos, cScale = 1.0, extraH = 0) => {
    const rC = L.rCup * cScale;
    const cupGeo = makeLatheProfile([
      [0, -0.022 * S * cScale],
      [rC * 0.36, -0.022 * S * cScale],
      [rC * 0.52, -0.006 * S * cScale],
      [rC * 0.92, 0.006 * S * cScale],
      [rC * 1.06, 0.024 * S * cScale],
      [rC * 0.90, 0.034 * S * cScale],
      [rC * 0.62, 0.018 * S * cScale],
      [0, 0.018 * S * cScale]
    ], 16);
    const cupMesh = markNamedPart(makeMesh(`${prefix}_cup`, cupGeo, matIron));
    cupMesh.position.set(xPos, yBase, zPos);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const bandRing = makeMesh(`${prefix}_cup_band`, new THREE.TorusGeometry(rC * 0.94, 0.0055 * S * cScale, 8, 16), matTrim);
    bandRing.rotation.x = Math.PI * 0.5;
    bandRing.position.set(xPos, yBase + 0.022 * S * cScale, zPos);
    animGroup.add(bandRing);

    const hCan = L.candleH * cScale + extraH;
    const rCan = L.rCandle * cScale;
    const candleGeo = makeLatheProfile([
      [0, 0],
      [rCan * 1.04, 0],
      [rCan * 1.02, hCan * 0.25],
      [rCan * 0.96, hCan * 0.68],
      [rCan * 1.05, hCan * 0.92],
      [rCan * 0.88, hCan],
      [rCan * 0.45, hCan * 0.95],
      [0, hCan * 0.94]
    ], 14);
    const candleMesh = markNamedPart(makeMesh(`${prefix}_candle`, candleGeo, matWax));
    candleMesh.position.set(xPos, yBase + 0.015 * S * cScale, zPos);
    animGroup.add(candleMesh);
    candleGeo.dispose();

    const wickGeo = new THREE.CylinderGeometry(0.0028 * S, 0.0032 * S, 0.018 * S, 6);
    const wickMesh = makeMesh(`${prefix}_wick`, wickGeo, matIron, false);
    wickMesh.position.set(xPos, yBase + 0.015 * S * cScale + hCan, zPos);
    animGroup.add(wickMesh);
    wickGeo.dispose();

    const fH = 0.058 * S * cScale;
    const rF = 0.017 * S * cScale;
    const flameGeo = makeLatheProfile([
      [0, 0],
      [rF * 0.72, fH * 0.14],
      [rF, fH * 0.34],
      [rF * 0.66, fH * 0.66],
      [rF * 0.22, fH * 0.88],
      [0, fH]
    ], 12);
    const flameMesh = markNamedPart(makeMesh(`${prefix}_flame`, flameGeo, matFlame, false));
    flameMesh.position.set(xPos, yBase + 0.015 * S * cScale + hCan + 0.006 * S, zPos);
    animGroup.add(flameMesh);
    flameGeo.dispose();
  };

  // Lower Drop Finial under main cup
  const dropFinialGeo = makeLatheProfile([
    [0, -0.095 * S],
    [0.012 * S, -0.068 * S],
    [0.026 * S, -0.042 * S],
    [0.016 * S, -0.016 * S],
    [0.024 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 12);
  const dropFinial = markNamedPart(makeMesh('sconce_cup_finial', dropFinialGeo, matTrim));
  dropFinial.position.set(0, L.cupY - 0.018 * S, L.reachZ);
  animGroup.add(dropFinial);
  dropFinialGeo.dispose();

  // 4. Structure Variants: Single Lantern / Spired Caged / Triple Candelabra
  if (candleStyle === 'triple_candelabra') {
    buildCandleUnit('sconce_center', 0, L.cupY + 0.025 * S, L.reachZ, 1.0, 0.03 * S);

    const centralRiserGeo = makeLatheProfile([
      [0, -0.012 * S],
      [0.026 * S, -0.012 * S],
      [0.018 * S, 0.012 * S],
      [0.028 * S, 0.032 * S],
      [0, 0.032 * S]
    ], 12);
    const centralRiser = makeMesh('sconce_center_riser', centralRiserGeo, matIron);
    centralRiser.position.set(0, L.cupY, L.reachZ);
    animGroup.add(centralRiser);
    centralRiserGeo.dispose();

    const spanX = 0.165 * S;
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const branchPts = [
        [0, L.cupY - 0.006 * S, L.reachZ],
        [sx * spanX * 0.42, L.cupY - 0.042 * S, L.reachZ - 0.012 * S],
        [sx * spanX * 0.82, L.cupY - 0.030 * S, L.reachZ - 0.020 * S],
        [sx * spanX, L.cupY - 0.004 * S, L.reachZ - 0.022 * S]
      ];
      const branchGeo = makeTaperedTube(branchPts, [0.013 * S, 0.011 * S, 0.010 * S, 0.011 * S], 14, 8, {
        profile: 'rect',
        aspect: 1.1,
        normalHint: [0, 1, 0],
        capEnds: true
      });
      const branchMesh = markNamedPart(makeMesh(`sconce_branch_${sideTag}`, branchGeo, matIron));
      animGroup.add(branchMesh);
      branchGeo.dispose();

      buildCandleUnit(`sconce_side_${sideTag}`, sx * spanX, L.cupY, L.reachZ - 0.022 * S, 0.78, 0);

      const branchScroll = makeMesh(`sconce_branch_ring_${sideTag}`, new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 12), matTrim);
      branchScroll.position.set(sx * spanX * 0.50, L.cupY - 0.016 * S, L.reachZ - 0.014 * S);
      animGroup.add(branchScroll);
    }

    makeStrutBetween(
      'sconce_upper_stay',
      [0, hh * 0.48, L.bpD * 0.75],
      [0, L.cupY + 0.018 * S, L.reachZ * 0.72],
      [0.008 * S, 0.008 * S],
      matIron,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
  } else {
    buildCandleUnit('sconce_main', 0, L.cupY, L.reachZ, 0.94, 0);

    const sides = candleStyle === 'spired_caged' ? 6 : 4;
    const cageBotY = L.cupY + 0.012 * S;
    const cageTopY = cageBotY + L.cageH;

    // Lantern Base Gallery & Crown Cornice
    const baseRingGeo = makeLatheProfile([
      [0, -0.010 * S],
      [L.rCage * 1.06, -0.010 * S],
      [L.rCage * 1.12, 0.008 * S],
      [L.rCage * 0.98, 0.022 * S],
      [L.rCage * 0.76, 0.022 * S],
      [L.rCage * 0.76, 0.006 * S],
      [0, 0.006 * S]
    ], sides * 2);
    const baseRing = markNamedPart(makeMesh('sconce_cage_base', baseRingGeo, matIron));
    baseRing.position.set(0, cageBotY, L.reachZ);
    animGroup.add(baseRing);
    baseRingGeo.dispose();

    const crownGeo = makeLatheProfile([
      [0, 0],
      [L.rCage * 0.86, 0],
      [L.rCage * 1.14, 0.016 * S],
      [L.rCage * 1.18, 0.036 * S],
      [L.rCage * 0.96, 0.052 * S],
      [0, 0.052 * S]
    ], sides * 2);
    const crownMesh = markNamedPart(makeMesh('sconce_cage_crown', crownGeo, matIron));
    crownMesh.position.set(0, cageTopY, L.reachZ);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const crownTrim = makeMesh('sconce_crown_trim', new THREE.TorusGeometry(L.rCage * 1.08, 0.006 * S, 8, sides * 3), matTrim);
    crownTrim.rotation.x = Math.PI * 0.5;
    crownTrim.position.set(0, cageTopY + 0.024 * S, L.reachZ);
    animGroup.add(crownTrim);

    // Corner Forged-Iron Mullions + Gothic Arch Ribs
    for (let i = 0; i < sides; i++) {
      const ang = (i / sides) * Math.PI * 2 + Math.PI / sides;
      const mx = Math.cos(ang) * L.rCage;
      const mz = L.reachZ + Math.sin(ang) * L.rCage;
      makeStrutBetween(
        `sconce_mullion_${i + 1}`,
        [mx * 0.96, cageBotY + 0.010 * S, L.reachZ + Math.sin(ang) * L.rCage * 0.96],
        [mx * 1.02, cageTopY + 0.012 * S, L.reachZ + Math.sin(ang) * L.rCage * 1.02],
        [0.0075 * S, 0.0075 * S],
        matIron,
        { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
      );

      if (candleStyle === 'spired_caged') {
        const pinGeo = makeLatheProfile([
          [0, 0],
          [0.012 * S, 0],
          [0.009 * S, 0.038 * S],
          [0.003 * S, 0.068 * S],
          [0, 0.082 * S]
        ], 6);
        const pin = makeMesh(`sconce_pinnacle_${i + 1}`, pinGeo, matTrim);
        pin.position.set(mx * 1.06, cageTopY + 0.034 * S, mz + Math.sin(ang) * L.rCage * 0.06);
        animGroup.add(pin);
        pinGeo.dispose();
      }
    }

    // Recessed Gothic Glass Lantern Core (inset cleanly inside mullions)
    const glassGeo = makeLatheProfile([
      [0, 0],
      [L.rGlass * 0.92, 0],
      [L.rGlass, 0.02 * S],
      [L.rGlass * 1.04, L.cageH - 0.02 * S],
      [L.rGlass * 0.94, L.cageH],
      [0, L.cageH]
    ], sides);
    const glassMesh = markNamedPart(makeMesh('sconce_lantern_glass', glassGeo, matGlass, false));
    glassMesh.position.set(0, cageBotY + 0.012 * S, L.reachZ);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    // Gothic Steeple Roof Hood + Spire Finial
    const hoodH = candleStyle === 'spired_caged' ? 0.19 * S : 0.13 * S;
    const hoodGeo = makeLatheProfile([
      [0, 0],
      [L.rCage * 1.04, 0],
      [L.rCage * 0.72, hoodH * 0.34],
      [L.rCage * 0.36, hoodH * 0.68],
      [0.016 * S, hoodH * 0.90],
      [0.022 * S, hoodH * 0.98],
      [0, hoodH * 1.08]
    ], sides * 2);
    const hoodMesh = markNamedPart(makeMesh('sconce_lantern_hood', hoodGeo, matIron));
    hoodMesh.position.set(0, cageTopY + 0.044 * S, L.reachZ);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const spireGeo = makeLatheProfile([
      [0, 0],
      [0.015 * S, 0],
      [0.022 * S, 0.022 * S],
      [0.010 * S, 0.055 * S],
      [0.004 * S, 0.095 * S],
      [0, 0.115 * S]
    ], 8);
    const spireMesh = markNamedPart(makeMesh('sconce_lantern_spire', spireGeo, matTrim));
    spireMesh.position.set(0, cageTopY + 0.044 * S + hoodH * 0.96, L.reachZ);
    animGroup.add(spireMesh);
    spireGeo.dispose();

    // Upper Tension Bracket connecting Backplate to Lantern Crown
    const upperBracePts = [
      [0, hh * 0.56, L.bpD * 0.65],
      [0, hh * 0.62, L.bpD + L.reachZ * 0.35],
      [0, cageTopY + 0.048 * S, L.reachZ * 0.78],
      [0, cageTopY + 0.032 * S, L.reachZ - L.rCage * 0.75]
    ];
    const upperBraceGeo = makeTaperedTube(
      upperBracePts,
      [0.012 * S, 0.010 * S, 0.010 * S, 0.011 * S],
      14, 8,
      { profile: 'rect', aspect: 1.15, normalHint: [0, 1, 0], capEnds: true }
    );
    const upperBrace = markNamedPart(makeMesh('sconce_upper_bracket', upperBraceGeo, matIron));
    animGroup.add(upperBrace);
    upperBraceGeo.dispose();
  }

  // 5. Sockets & Analytical Physics Collider
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small'
  });
  addSocket('flame_fx', animGroup, [0, L.flameY, L.reachZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_sconce_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}