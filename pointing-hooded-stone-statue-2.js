// Asset: pointing_hooded_stone_statue | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted dungeon wayfinder statue on carved rune plinth with pointing arm, deep cowl, and toggleable lantern/moss.
// Archetype: interactive_prop | Rig: static_diorama | Align: bottom-only

export const meta = {
  id: 'pointing_hooded_stone_statue',
  name: 'Pointing Hooded Stone Statue',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_wayfinder', 'emissive_night_rune', 'customizable_colorway'],
  sceneTags: ['dungeon', 'statue', 'hooded', 'stone', 'wayfinder', 'ruin', 'fantasy', 'monument'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.73 },
  socketDescriptions: {
    front_entry: 'Floor waypoint in front of the statue plinth along the pointing axis',
    top_stack: 'Crown apex above the stone hood for status sigils or floating halos',
    slot_1: 'Pointing fingertip anchor for directional guidance beams or arcane sparks',
    slot_2: 'Left-hand relic anchor for hanging lanterns or small dungeon offerings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_granite',
      options: ['weathered_granite', 'obsidian_crypt', 'sandstone_ruin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    statueHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.25,
      min: 1.70,
      max: 2.80,
      step: 0.05
    },
    hasHangingLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMossAndOfferings: {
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
      label: 'Weathered Wayfinder',
      values: { colorway: 'weathered_granite', accentColor: '', statueHeight: 2.25, hasHangingLantern: true, hasMossAndOfferings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Marker',
      values: { colorway: 'sandstone_ruin', accentColor: '', statueHeight: 1.75, hasHangingLantern: false, hasMossAndOfferings: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sanctum Sentinel',
      values: { colorway: 'weathered_granite', accentColor: '#FF9E2C', statueHeight: 2.75, hasHangingLantern: true, hasMossAndOfferings: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Obsidian Night Oracle',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', statueHeight: 2.30, hasHangingLantern: true, hasMossAndOfferings: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Desert Scroll Keeper',
      values: { colorway: 'sandstone_ruin', accentColor: '#FF3B6B', statueHeight: 2.10, hasHangingLantern: false, hasMossAndOfferings: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_stone_brazier',
    'carved_wayfinder_obelisk',
    'iron_crypt_gate_arch',
    'mossy_altar_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeVinylHead, makeHoodShell,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_granite', 'obsidian_crypt', 'sandstone_ruin'], 'weathered_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const statueHeight = clamp(options.statueHeight, 1.70, 2.80, 2.25);
  const hasHangingLantern = options.hasHangingLantern !== undefined ? Boolean(options.hasHangingLantern) : true;
  const hasMossAndOfferings = options.hasMossAndOfferings !== undefined ? Boolean(options.hasMossAndOfferings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, statueHeight, hasHangingLantern, hasMossAndOfferings, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    weathered_granite: {
      stone: '#7E8690',
      stoneDark: '#4D545E',
      stoneLight: '#9CA4AE',
      moss: '#467D42',
      iron: '#363D46',
      brass: '#C99A48',
      rune: '#00E5FF',
      lantern: '#FF9E2C'
    },
    obsidian_crypt: {
      stone: '#484E5A',
      stoneDark: '#2A2E38',
      stoneLight: '#666E7D',
      moss: '#335E4A',
      iron: '#262B34',
      brass: '#B88940',
      rune: '#00E5FF',
      lantern: '#7C4DFF'
    },
    sandstone_ruin: {
      stone: '#C4A87E',
      stoneDark: '#876F4E',
      stoneLight: '#DEC8A2',
      moss: '#638042',
      iron: '#453A32',
      brass: '#D8A64A',
      rune: '#FF9E2C',
      lantern: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_granite;
  const runeHex = resolveHex(accentColor, pal.rune);
  const lanternHex = resolveHex(accentColor, pal.lantern);

  const S = scaleVal;
  const hRatio = statueHeight / 2.25;
  const H = statueHeight * S;
  const W = 0.96 * S;

  const plinthFootH = 0.12 * H * 0.45 + 0.08 * S;
  const plinthBodyH = 0.36 * S * (0.85 + 0.15 * hRatio);
  const plinthCapH = 0.10 * S;
  const plinthTopY = plinthFootH + plinthBodyH + plinthCapH;
  const plinthFootW = 0.94 * S;
  const plinthFootD = 0.94 * S;
  const plinthBodyW = 0.76 * S;
  const plinthBodyD = 0.76 * S;
  const plinthCapW = 0.86 * S;
  const plinthCapD = 0.86 * S;

  const figureH = Math.max(1.15 * S, H - plinthTopY);
  const robeBaseY = plinthTopY - 0.018 * S;
  const robeH = figureH * 0.56;
  const waistY = robeBaseY + robeH;
  const torsoH = figureH * 0.25;
  const shoulderY = waistY + torsoH;
  const headH = figureH * 0.23;
  const headCenterY = shoulderY + headH * 0.44;
  const rRobeBase = 0.31 * S;
  const rWaist = 0.20 * S;
  const rShoulder = 0.255 * S;

  const shoulderRY = shoulderY - 0.03 * S;
  const shoulderRX = -rShoulder * 0.92;
  const shoulderRZ = 0.02 * S;
  const elbowRX = -rShoulder * 1.12;
  const elbowRY = shoulderRY - 0.14 * S;
  const elbowRZ = 0.20 * S;
  const wristRX = -rShoulder * 0.62;
  const wristRY = shoulderRY - 0.02 * S;
  const wristRZ = 0.50 * S;
  const fingerTipX = wristRX + 0.04 * S;
  const fingerTipY = wristRY + 0.015 * S;
  const fingerTipZ = wristRZ + 0.185 * S;

  const shoulderLX = rShoulder * 0.92;
  const shoulderLY = shoulderY - 0.035 * S;
  const shoulderLZ = 0.01 * S;
  const elbowLX = rShoulder * 1.08;
  const elbowLY = waistY + torsoH * 0.32;
  const elbowLZ = 0.07 * S;
  const wristLX = rShoulder * 0.58;
  const wristLY = waistY + torsoH * 0.42;
  const wristLZ = 0.24 * S;

  const L = strictLayout({
    S, H, W, hRatio,
    plinthFootH, plinthBodyH, plinthCapH, plinthTopY,
    plinthFootW, plinthFootD, plinthBodyW, plinthBodyD, plinthCapW, plinthCapD,
    figureH, robeBaseY, robeH, waistY, torsoH, shoulderY, headH, headCenterY,
    rRobeBase, rWaist, rShoulder,
    shoulderRX, shoulderRY, shoulderRZ,
    elbowRX, elbowRY, elbowRZ,
    wristRX, wristRY, wristRZ,
    fingerTipX, fingerTipY, fingerTipZ,
    shoulderLX, shoulderLY, shoulderLZ,
    elbowLX, elbowLY, elbowLZ,
    wristLX, wristLY, wristLZ,
    hasHangingLantern: hasHangingLantern ? 1 : 0,
    hasMossAndOfferings: hasMossAndOfferings ? 1 : 0
  });

  const matStone = makeMat('mat_statue_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoMode: 'warm'
  });
  const matStoneDark = makeMat('mat_statue_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle',
    aoMode: 'cool'
  });
  const matStoneLight = makeMat('mat_statue_stone_light', 'stone_mineral', {
    color: pal.stoneLight,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matMoss = makeMat('mat_statue_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.91,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matIron = makeMat('mat_statue_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_statue_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRune = makeMat('mat_statue_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLanternCore = makeMat('mat_statue_lantern_core', 'emissive_core', {
    color: lanternHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: lanternHex,
    emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: lanternHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: lanternHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_statue_glass', 'glass_clear', {
    color: '#D6ECFA',
    roughness: 0.10,
    metalness: 0.08,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_granite;
    const rCol = rHex(applied.accentColor, p.rune);
    const lCol = rHex(applied.accentColor, p.lantern);
    if (matByName.mat_statue_stone) matByName.mat_statue_stone.color.set(p.stone);
    if (matByName.mat_statue_stone_dark) matByName.mat_statue_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_statue_stone_light) matByName.mat_statue_stone_light.color.set(p.stoneLight);
    if (matByName.mat_statue_moss) matByName.mat_statue_moss.color.set(p.moss);
    if (matByName.mat_statue_iron) matByName.mat_statue_iron.color.set(p.iron);
    if (matByName.mat_statue_brass) matByName.mat_statue_brass.color.set(p.brass);
    if (matByName.mat_statue_rune) {
      matByName.mat_statue_rune.color.set(rCol);
      setDayEmissive(matByName.mat_statue_rune, rCol, 0.16);
      setNightEmissive(matByName.mat_statue_rune, rCol, 1.45);
    }
    if (matByName.mat_statue_lantern_core) {
      matByName.mat_statue_lantern_core.color.set(lCol);
      setDayEmissive(matByName.mat_statue_lantern_core, lCol, 0.24);
      setNightEmissive(matByName.mat_statue_lantern_core, lCol, 1.65);
    }
  });

  // ---- 1. TIERED CARVED STONE PLINTH ----
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthFootW, L.plinthFootH, L.plinthFootD, 0.024 * S, 2, 2.5, 0.94
  ));
  const plinthFoot = markNamedPart(makeMesh('plinth_footing', footGeo, matStoneDark));
  plinthFoot.position.set(0, L.plinthFootH * 0.5, 0);
  animGroup.add(plinthFoot);
  footGeo.dispose();

  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthBodyW, L.plinthBodyH, L.plinthBodyD, 0.020 * S, 2, 2.5, 0.96
  ));
  const plinthBody = markNamedPart(makeMesh('plinth_body', bodyGeo, matStone));
  plinthBody.position.set(0, L.plinthFootH + L.plinthBodyH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthBody);
  bodyGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthCapW, L.plinthCapH, L.plinthCapD, 0.018 * S, 2, 2.4, 1.04
  ));
  const plinthCap = markNamedPart(makeMesh('plinth_cornice', capGeo, matStoneLight));
  plinthCap.position.set(0, L.plinthFootH + L.plinthBodyH + L.plinthCapH * 0.5 - 0.012 * S, 0);
  animGroup.add(plinthCap);
  capGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.095 * S, L.plinthBodyH + 0.012 * S, 0.095 * S, 0.012 * S, 2, 2.6
  ));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pilaster = makeMesh(`plinth_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matStoneDark);
      pilaster.position.set(
        sx * (L.plinthBodyW * 0.5 - 0.028 * S),
        L.plinthFootH + L.plinthBodyH * 0.5 - 0.006 * S,
        sz * (L.plinthBodyD * 0.5 - 0.028 * S)
      );
      animGroup.add(pilaster);
    }
  }
  pilasterGeo.dispose();

  const runeBandPts = [
    [-L.plinthBodyW * 0.506, 0, L.plinthBodyD * 0.506],
    [L.plinthBodyW * 0.506, 0, L.plinthBodyD * 0.506],
    [L.plinthBodyW * 0.506, 0, -L.plinthBodyD * 0.506],
    [-L.plinthBodyW * 0.506, 0, -L.plinthBodyD * 0.506]
  ];
  const runeBandGeo = makeTaperedTube(runeBandPts, 0.011 * S, lodSeg(24, 16), 6, { closed: true, profile: 'rect' });
  const runeBand = markNamedPart(makeMesh('plinth_rune_band', runeBandGeo, matRune, false));
  runeBand.position.set(0, L.plinthFootH + L.plinthBodyH - 0.022 * S, 0);
  animGroup.add(runeBand);
  runeBandGeo.dispose();

  const matWayfinderDecal = makeCanvasDecal('mat_plinth_wayfinder_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#383E48';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.59, h * 0.50);
    ctx2d.lineTo(w * 0.5, h * 0.42);
    ctx2d.lineTo(w * 0.41, h * 0.50);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.84);
    ctx2d.lineTo(w * 0.56, h * 0.56);
    ctx2d.lineTo(w * 0.5, h * 0.62);
    ctx2d.lineTo(w * 0.44, h * 0.56);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.62, metalness: 0.18 });

  mountSurfaceDecal('plinth_front_sigil', plinthBody, matWayfinderDecal, [0.32 * S, 0.24 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('plinth_back_sigil', plinthBody, matWayfinderDecal, [0.28 * S, 0.22 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Carved octagonal stepping dais under the robe hem
  const daisPts = [];
  const rDais = L.rRobeBase * 1.12;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    daisPts.push([Math.cos(a) * rDais, Math.sin(a) * rDais]);
  }
  const daisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(daisPts, 0.048 * S, 0.010 * S, {
    axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 1
  }));
  const daisMesh = markNamedPart(makeMesh('statue_dais', daisGeo, matStoneDark));
  daisMesh.position.set(0, L.plinthTopY + 0.010 * S, 0);
  animGroup.add(daisMesh);
  daisGeo.dispose();

  // ---- 2. SCULPTED ROBE COLUMN, DRAPERY FOLDS & TORSO ----
  const robeLathePairs = [
    [0, 0],
    [L.rRobeBase * 1.03, 0],
    [L.rRobeBase, L.robeH * 0.08],
    [L.rRobeBase * 0.90, L.robeH * 0.34],
    [L.rRobeBase * 0.78, L.robeH * 0.68],
    [L.rWaist * 1.06, L.robeH * 0.92],
    [L.rWaist, L.robeH],
    [0, L.robeH]
  ];
  const robeLowerGeo = makeLatheProfile(robeLathePairs, lodSeg(16, 12), [1.0, 1.0, 0.92], 42);
  const robeLower = markNamedPart(makeMesh('statue_robe_lower', robeLowerGeo, matStone));
  robeLower.position.set(0, L.robeBaseY + 0.02 * S, 0);
  animGroup.add(robeLower);
  robeLowerGeo.dispose();

  // Carved vertical stone drapery pleats around front, flanks, and back
  const pleatAngles = [-2.65, -2.05, -1.45, -0.82, -0.22, 0.36, 0.95, 1.58, 2.20, 2.85];
  for (let i = 0; i < pleatAngles.length; i++) {
    const ang = pleatAngles[i];
    const cs = Math.cos(ang);
    const sn = Math.sin(ang);
    const rBot = L.rRobeBase * (0.95 + (i % 2) * 0.04);
    const rMid = L.rRobeBase * 0.82;
    const rTop = L.rWaist * 0.98;
    const pleatPts = [
      [cs * rTop, L.waistY - 0.01 * S, sn * rTop * 0.92],
      [cs * rMid, L.robeBaseY + L.robeH * 0.48, sn * rMid * 0.92],
      [cs * rBot, L.robeBaseY + 0.03 * S, sn * rBot * 0.92]
    ];
    const pleatGeo = makeTaperedTube(pleatPts, [0.022 * S, 0.032 * S, 0.042 * S], lodSeg(8, 6), 6, {
      profile: 'round', capEnds: true
    });
    const pleatMesh = makeMesh(`statue_robe_pleat_${i + 1}`, pleatGeo, i % 3 === 0 ? matStoneLight : matStone);
    animGroup.add(pleatMesh);
    pleatGeo.dispose();
  }

  // Sculpted upper torso via lofted elliptical silhouette
  const torsoPath = [
    [0, L.waistY - 0.03 * S, 0],
    [0, L.waistY + L.torsoH * 0.48, 0.012 * S],
    [0, L.shoulderY + 0.02 * S, 0.005 * S]
  ];
  const torsoStations = [
    { t: 0.0, profile: 'circle', scaleX: L.rWaist * 1.02, scaleY: L.rWaist * 0.88 },
    { t: 0.55, profile: 'circle', scaleX: L.rShoulder * 0.96, scaleY: L.rShoulder * 0.78 },
    { t: 1.0, profile: 'circle', scaleX: L.rShoulder * 0.88, scaleY: L.rShoulder * 0.72 }
  ];
  const torsoGeo = makeLoftSurface(torsoPath, torsoStations, {
    tubularSeg: lodSeg(10, 8),
    radialSeg: lodSeg(14, 10),
    normalHint: [1, 0, 0],
    smoothCapNormals: true
  });
  const torsoMesh = markNamedPart(makeMesh('statue_torso', torsoGeo, matStone));
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  // Layered stone cowl mantle draped across shoulders & back
  const mantlePairs = [
    [0, 0],
    [L.rShoulder * 1.18, 0],
    [L.rShoulder * 1.12, 0.08 * S],
    [L.rShoulder * 0.92, 0.17 * S],
    [L.rShoulder * 0.62, 0.22 * S],
    [0, 0.22 * S]
  ];
  const mantleGeo = makeLatheProfile(mantlePairs, lodSeg(16, 12), [1.05, 1.0, 0.92], 38);
  const mantleMesh = markNamedPart(makeMesh('statue_shoulder_mantle', mantleGeo, matStoneLight));
  mantleMesh.position.set(0, L.shoulderY - 0.16 * S, -0.01 * S);
  animGroup.add(mantleMesh);
  mantleGeo.dispose();

  // Back cape drapery panel for rich back_34 silhouette
  const backCapePts = [
    [0, L.shoulderY - 0.04 * S, -L.rShoulder * 0.72],
    [0, L.waistY + 0.04 * S, -L.rWaist * 1.12],
    [0, L.robeBaseY + 0.16 * S, -L.rRobeBase * 1.06]
  ];
  const backCapeGeo = makeTaperedTube(backCapePts, [0.15 * S, 0.19 * S, 0.23 * S], lodSeg(10, 8), 8, {
    profile: 'ribbon', aspect: 0.24, normalHint: [0, 0, -1], capEnds: true
  });
  const backCape = markNamedPart(makeMesh('statue_back_cape', backCapeGeo, matStoneDark));
  animGroup.add(backCape);
  backCapeGeo.dispose();

  // Carved rope cincture belt + asymmetric hanging sash tails on left hip
  const beltPts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    beltPts.push([Math.cos(a) * L.rWaist * 1.09, L.waistY, Math.sin(a) * L.rWaist * 0.97]);
  }
  const beltGeo = makeTaperedTube(beltPts, 0.026 * S, lodSeg(20, 14), 8, { closed: true, profile: 'round' });
  const beltMesh = markNamedPart(makeMesh('statue_rope_belt', beltGeo, matStoneDark));
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const knotGeo = makeSmoothBlob(0.040 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.8, scaleX: 1.15, scaleY: 0.9, scaleZ: 0.85, seed: 11 });
  const beltKnot = makeMesh('statue_belt_knot', knotGeo, matStoneDark);
  beltKnot.position.set(L.rWaist * 0.62, L.waistY - 0.01 * S, L.rWaist * 0.82);
  animGroup.add(beltKnot);
  knotGeo.dispose();

  for (const [ti, dx, dz, len, rad] of [
    [1, 0.02 * S, 0.01 * S, L.robeH * 0.46, 0.020 * S],
    [2, -0.03 * S, 0.02 * S, L.robeH * 0.34, 0.017 * S]
  ]) {
    const tailPts = [
      [L.rWaist * 0.62 + dx, L.waistY - 0.02 * S, L.rWaist * 0.84 + dz],
      [L.rWaist * 0.72 + dx, L.waistY - len * 0.5, L.rRobeBase * 0.86 + dz],
      [L.rRobeBase * 0.76 + dx, L.waistY - len, L.rRobeBase * 0.88 + dz]
    ];
    const tailGeo = makeTaperedTube(tailPts, [rad, rad * 1.08, rad * 0.72], lodSeg(8, 6), 6, { capEnds: true });
    const tailMesh = makeMesh(`statue_belt_sash_${ti}`, tailGeo, matStoneDark);
    animGroup.add(tailMesh);
    tailGeo.dispose();
  }

  // Throat brooch clasp & glowing rune gem
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.032 * S], [0.044 * S, 0.032 * S], [0.034 * S, -0.044 * S], [0, -0.062 * S], [-0.034 * S, -0.044 * S]],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspMesh = markNamedPart(makeMesh('statue_hood_clasp', claspGeo, matBrass));
  claspMesh.position.set(0, L.shoulderY + 0.01 * S, L.rShoulder * 0.76);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const claspGem = makeMesh('statue_clasp_gem', claspGemGeo, matRune, false);
  claspGem.position.set(0, L.shoulderY + 0.004 * S, L.rShoulder * 0.76 + 0.020 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  // ---- 3. DEEP STONE HOOD & SHADOWED VISAGE ----
  const neckGeo = makeLatheProfile([
    [0, 0],
    [L.headH * 0.34, 0],
    [L.headH * 0.28, L.headH * 0.36],
    [0, L.headH * 0.36]
  ], 10);
  const neckMesh = makeMesh('statue_neck_core', neckGeo, matStoneDark);
  neckMesh.position.set(0, L.shoulderY - 0.02 * S, 0);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const faceVoidGeo = makeVinylHead(L.headH * 0.88, lodSeg(14, 10));
  const faceVoid = markNamedPart(makeMesh('statue_face_shadow', faceVoidGeo, matStoneDark));
  faceVoid.position.set(0, L.headCenterY, -0.016 * S);
  animGroup.add(faceVoid);
  faceVoidGeo.dispose();

  const hoodGeo = makeHoodShell(L.headH, {
    style: 'mage_deep',
    expand: 1.18,
    crownExpand: 1.24,
    sideExpand: 1.16,
    backExpand: 1.26,
    wallThick: 0.036 * S,
    faceOpenHalfWDeg: 46,
    faceTopElevDeg: 30,
    faceBotElevDeg: -38,
    browPeak: 0.14,
    browOverhang: 0.22,
    tailLength: 0.42,
    tailDroop: 0.28,
    tailPinch: 0.38,
    neckDrapeDrop: 0.28,
    shoulderFlare: 0.16,
    foldAmp: 0.028,
    foldFreq: 5
  });
  const hoodMesh = markNamedPart(makeMesh('statue_stone_hood', hoodGeo, matStoneLight));
  hoodMesh.position.set(0, L.headCenterY, 0.004 * S);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  // Twin recessed glowing rune eyes inside hood shadow
  const eyeRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  for (const sx of [-1, 1]) {
    const eye = makeMesh(`statue_eye_rune_${sx > 0 ? 'l' : 'r'}`, eyeRuneGeo, matRune, false);
    eye.scale.set(1.25, 0.65, 0.75);
    eye.position.set(sx * L.headH * 0.18, L.headCenterY + L.headH * 0.03, L.headH * 0.33);
    animGroup.add(eye);
  }
  eyeRuneGeo.dispose();

  // ---- 4. POINTING RIGHT ARM (-X SIDE, EXTENDED PROUDLY FORWARD +Z) ----
  const rArmUpper = 0.072 * S;
  const rArmElbow = 0.064 * S;
  const rArmWrist = 0.048 * S;

  const armRPts = [
    [L.shoulderRX + 0.04 * S, L.shoulderRY, L.shoulderRZ - 0.02 * S],
    [L.elbowRX, L.elbowRY, L.elbowRZ],
    [L.wristRX, L.wristRY, L.wristRZ]
  ];
  const armRGeo = makeTaperedTube(armRPts, [rArmUpper, rArmElbow, rArmWrist], lodSeg(12, 8), lodSeg(10, 8), {
    profile: 'round', capEnds: true
  });
  const armR = markNamedPart(makeMesh('statue_pointing_arm_r', armRGeo, matStone));
  animGroup.add(armR);
  armRGeo.dispose();

  // Hanging carved stone bell-sleeve drapery beneath pointing elbow
  const sleeveDrapePts = [
    [L.shoulderRX - 0.01 * S, L.shoulderRY - 0.04 * S, L.shoulderRZ + 0.03 * S],
    [L.elbowRX - 0.01 * S, L.elbowRY - 0.13 * S, L.elbowRZ + 0.02 * S],
    [L.wristRX - 0.01 * S, L.wristRY - 0.08 * S, L.wristRZ - 0.06 * S]
  ];
  const sleeveDrapeGeo = makeTaperedTube(sleeveDrapePts, [0.056 * S, 0.088 * S, 0.048 * S], lodSeg(10, 8), 8, {
    profile: 'ribbon', aspect: 1.55, normalHint: [0, 1, 0], capEnds: true
  });
  const sleeveDrape = markNamedPart(makeMesh('statue_sleeve_drape_r', sleeveDrapeGeo, matStoneLight));
  animGroup.add(sleeveDrape);
  sleeveDrapeGeo.dispose();

  // Sculpted pointing cuff ring
  const cuffRGeo = makeLatheProfile([
    [0, 0],
    [rArmWrist * 1.38, 0],
    [rArmWrist * 1.48, 0.028 * S],
    [rArmWrist * 1.28, 0.062 * S],
    [0, 0.062 * S]
  ], 10);
  const cuffR = makeMesh('statue_cuff_r', cuffRGeo, matStoneDark);
  cuffR.rotation.x = Math.PI * 0.5;
  cuffR.position.set(L.wristRX, L.wristRY, L.wristRZ - 0.055 * S);
  animGroup.add(cuffR);
  cuffRGeo.dispose();

  // Sculpted pointing stone hand (palm + extended index finger + thumb + curled fingers)
  const palmRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.068 * S, 0.095 * S, 0.018 * S, 2, 2.4));
  const palmR = markNamedPart(makeMesh('statue_pointing_hand_r', palmRGeo, matStoneLight));
  palmR.position.set(L.wristRX + 0.012 * S, L.wristRY, L.wristRZ + 0.036 * S);
  animGroup.add(palmR);
  palmRGeo.dispose();

  const indexPts = [
    [L.wristRX + 0.026 * S, L.wristRY + 0.014 * S, L.wristRZ + 0.058 * S],
    [L.wristRX + 0.034 * S, L.wristRY + 0.015 * S, L.wristRZ + 0.125 * S],
    [L.fingerTipX, L.fingerTipY, L.fingerTipZ]
  ];
  const indexGeo = makeTaperedTube(indexPts, [0.019 * S, 0.016 * S, 0.012 * S], 8, 8, { capEnds: true });
  const indexFinger = markNamedPart(makeMesh('statue_pointing_finger', indexGeo, matStoneLight));
  animGroup.add(indexFinger);
  indexGeo.dispose();

  const thumbPts = [
    [L.wristRX + 0.042 * S, L.wristRY + 0.018 * S, L.wristRZ + 0.022 * S],
    [L.wristRX + 0.062 * S, L.wristRY + 0.038 * S, L.wristRZ + 0.056 * S],
    [L.wristRX + 0.056 * S, L.wristRY + 0.042 * S, L.wristRZ + 0.088 * S]
  ];
  const thumbGeo = makeTaperedTube(thumbPts, [0.017 * S, 0.015 * S, 0.012 * S], 6, 7, { capEnds: true });
  const thumbFinger = makeMesh('statue_pointing_thumb', thumbGeo, matStoneLight);
  animGroup.add(thumbFinger);
  thumbGeo.dispose();

  const curledGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.046 * S, 0.052 * S, 0.014 * S, 2, 2.5));
  const curledFingers = makeMesh('statue_curled_fingers_r', curledGeo, matStone);
  curledFingers.position.set(L.wristRX - 0.012 * S, L.wristRY - 0.020 * S, L.wristRZ + 0.064 * S);
  animGroup.add(curledFingers);
  curledGeo.dispose();

  // ---- 5. LEFT ARM (+X SIDE) & TOGGLEABLE LANTERN OR STONE SCROLL ----
  const armLPts = [
    [L.shoulderLX - 0.04 * S, L.shoulderLY, L.shoulderLZ - 0.02 * S],
    [L.elbowLX, L.elbowLY, L.elbowLZ],
    [L.wristLX, L.wristLY, L.wristLZ]
  ];
  const armLGeo = makeTaperedTube(armLPts, [rArmUpper, rArmElbow, rArmWrist], lodSeg(12, 8), lodSeg(10, 8), {
    profile: 'round', capEnds: true
  });
  const armL = markNamedPart(makeMesh('statue_arm_l', armLGeo, matStone));
  animGroup.add(armL);
  armLGeo.dispose();

  const sleeveLGeo = makeTaperedTube([
    [L.shoulderLX + 0.01 * S, L.shoulderLY - 0.04 * S, L.shoulderLZ + 0.02 * S],
    [L.elbowLX + 0.01 * S, L.elbowLY - 0.09 * S, L.elbowLZ + 0.02 * S],
    [L.wristLX + 0.02 * S, L.wristLY - 0.05 * S, L.wristLZ - 0.04 * S]
  ], [0.054 * S, 0.076 * S, 0.046 * S], lodSeg(8, 6), 8, {
    profile: 'ribbon', aspect: 1.4, normalHint: [0, 1, 0], capEnds: true
  });
  const sleeveL = makeMesh('statue_sleeve_drape_l', sleeveLGeo, matStoneLight);
  animGroup.add(sleeveL);
  sleeveLGeo.dispose();

  const handLGeo = makeSmoothBlob(0.048 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.5, scaleX: 0.95, scaleY: 0.90, scaleZ: 1.15, seed: 23 });
  const handL = markNamedPart(makeMesh('statue_hand_l', handLGeo, matStoneLight));
  handL.position.set(L.wristLX - 0.01 * S, L.wristLY, L.wristLZ + 0.025 * S);
  animGroup.add(handL);
  handLGeo.dispose();

  if (hasHangingLantern) {
    const hookX = L.wristLX + 0.01 * S;
    const hookY = L.wristLY - 0.025 * S;
    const hookZ = L.wristLZ + 0.055 * S;
    const lanternTopY = hookY - 0.14 * S;
    const lanternH = 0.24 * S;
    const rLantern = 0.082 * S;

    const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 7, 12);
    const topRing = makeMesh('lantern_grip_ring', ringGeo, matIron);
    topRing.position.set(hookX, hookY, hookZ);
    animGroup.add(topRing);
    ringGeo.dispose();

    makeStrutBetween('lantern_chain_link', [hookX, hookY - 0.01 * S, hookZ], [hookX, lanternTopY + 0.02 * S, hookZ], 0.009 * S, matIron, {
      embed: 0.012 * S, radialSeg: 7, parent: animGroup
    });

    const lCapGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 1.18, 0],
      [rLantern * 0.94, 0.036 * S],
      [rLantern * 0.36, 0.088 * S],
      [0, 0.098 * S]
    ], 8);
    const lCap = markNamedPart(makeMesh('lantern_roof_cap', lCapGeo, matIron));
    lCap.position.set(hookX, lanternTopY - 0.065 * S, hookZ);
    animGroup.add(lCap);
    lCapGeo.dispose();

    const lBaseGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 0.45, 0],
      [rLantern * 1.05, 0.042 * S],
      [rLantern * 1.12, 0.062 * S],
      [0, 0.062 * S]
    ], 8);
    const lBase = makeMesh('lantern_base_cup', lBaseGeo, matIron);
    lBase.position.set(hookX, lanternTopY - 0.065 * S - lanternH, hookZ);
    animGroup.add(lBase);
    lBaseGeo.dispose();

    const lGlassGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 0.82, 0],
      [rLantern * 0.88, lanternH * 0.5],
      [rLantern * 0.82, lanternH - 0.05 * S],
      [0, lanternH - 0.05 * S]
    ], 8);
    const lGlass = makeMesh('lantern_glass_pane', lGlassGeo, matGlass, false);
    lGlass.position.set(hookX, lanternTopY - 0.065 * S - lanternH + 0.052 * S, hookZ);
    animGroup.add(lGlass);
    lGlassGeo.dispose();

    const lCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rLantern * 0.46, 0)));
    const lCore = markNamedPart(makeMesh('lantern_flame_core', lCoreGeo, matLanternCore, false));
    lCore.scale.set(0.85, 1.35, 0.85);
    lCore.position.set(hookX, lanternTopY - 0.065 * S - lanternH * 0.46, hookZ);
    animGroup.add(lCore);
    lCoreGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const sx = hookX + Math.cos(a) * rLantern * 0.96;
      const sz = hookZ + Math.sin(a) * rLantern * 0.96;
      makeStrutBetween(`lantern_rib_${i + 1}`, [sx, lanternTopY - 0.062 * S, sz], [sx, lanternTopY - 0.065 * S - lanternH + 0.048 * S, sz], 0.008 * S, matIron, {
        embed: 0.012 * S, radialSeg: 6, parent: animGroup
      });
    }
  } else {
    // Clutched carved stone wayfinder scroll
    const rScroll = 0.042 * S;
    const scrollLen = 0.30 * S;
    const scrollGeo = makeLatheProfile([
      [0, -scrollLen * 0.5],
      [rScroll, -scrollLen * 0.5],
      [rScroll * 0.96, 0],
      [rScroll, scrollLen * 0.5],
      [0, scrollLen * 0.5]
    ], 12);
    const scrollMesh = markNamedPart(makeMesh('statue_stone_scroll', scrollGeo, matStoneLight));
    scrollMesh.position.set(L.wristLX - 0.02 * S, L.wristLY + 0.01 * S, L.wristLZ + 0.03 * S);
    scrollMesh.rotation.set(0.18, 0.12, 0.32);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const capKnobGeo = makeLatheProfile([
      [0, 0], [rScroll * 1.22, 0], [rScroll * 1.22, 0.024 * S], [rScroll * 0.55, 0.048 * S], [0, 0.052 * S]
    ], 10);
    for (const [si, dir] of [['t', 1], ['b', -1]]) {
      const sCap = makeMesh(`statue_scroll_cap_${si}`, capKnobGeo, matBrass);
      sCap.position.set(
        L.wristLX - 0.02 * S - dir * Math.sin(0.32) * scrollLen * 0.50,
        L.wristLY + 0.01 * S + dir * Math.cos(0.32) * scrollLen * 0.50,
        L.wristLZ + 0.03 * S + dir * Math.sin(0.18) * scrollLen * 0.45
      );
      sCap.rotation.set(0.18, 0.12, 0.32 + (dir < 0 ? Math.PI : 0));
      animGroup.add(sCap);
    }
    capKnobGeo.dispose();
  }

  // ---- 6. OPTIONAL MOSS OVERGROWTH, OFFERING BRAZIERS & FLOOR RUBBLE ----
  if (hasMossAndOfferings) {
    const mossSpecs = [
      [1, -L.plinthCapW * 0.41, L.plinthTopY - 0.012 * S, L.plinthCapD * 0.36, 0.088 * S, 1.3, 0.48, 1.05],
      [2, L.plinthCapW * 0.38, L.plinthTopY - 0.014 * S, -L.plinthCapD * 0.36, 0.095 * S, 1.2, 0.52, 1.15],
      [3, L.rRobeBase * 0.78, L.robeBaseY + 0.05 * S, L.rRobeBase * 0.54, 0.072 * S, 1.1, 0.55, 0.95],
      [4, L.shoulderLX * 0.78, L.shoulderY + 0.02 * S, -0.04 * S, 0.064 * S, 1.25, 0.45, 0.92],
      [5, -L.plinthFootW * 0.44, L.plinthFootH - 0.01 * S, -L.plinthFootD * 0.32, 0.078 * S, 1.15, 0.44, 1.20]
    ];
    for (const [mi, mx, my, mz, rM, sx, sy, sz] of mossSpecs) {
      const mGeo = makeSmoothBlob(rM, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.4, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 30 + mi * 7 });
      const mMesh = makeMesh(`statue_moss_patch_${mi}`, mGeo, matMoss);
      mMesh.position.set(mx, my, mz);
      mMesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
      animGroup.add(mMesh);
      mGeo.dispose();
    }

    // Twin front offering bowls with glowing rune embers on plinth corners
    const rBrazier = 0.068 * S;
    const brazierGeo = makeLatheProfile([
      [0, 0],
      [rBrazier * 0.68, 0],
      [rBrazier * 0.54, 0.032 * S],
      [rBrazier * 1.04, 0.068 * S],
      [rBrazier * 0.96, 0.088 * S],
      [rBrazier * 0.74, 0.064 * S],
      [0, 0.056 * S]
    ], 10);
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rBrazier * 0.44, 0)));
    for (const sx of [-1, 1]) {
      const bx = sx * (L.plinthCapW * 0.36);
      const bz = L.plinthCapD * 0.36;
      const bowl = markNamedPart(makeMesh(`plinth_offering_bowl_${sx > 0 ? 'l' : 'r'}`, brazierGeo, matStoneDark));
      bowl.position.set(bx, L.plinthTopY - 0.008 * S, bz);
      animGroup.add(bowl);

      const ember = makeMesh(`plinth_offering_ember_${sx > 0 ? 'l' : 'r'}`, emberGeo, matLanternCore, false);
      ember.scale.set(1.0, 0.72, 1.0);
      ember.position.set(bx, L.plinthTopY + 0.054 * S, bz);
      animGroup.add(ember);
    }
    brazierGeo.dispose();
    emberGeo.dispose();

    // Small fallen stone rubble anchored cleanly at floor level
    const rubbleSpecs = [
      [1, -L.plinthFootW * 0.54, 0.042 * S, L.plinthFootD * 0.34],
      [2, L.plinthFootW * 0.52, 0.036 * S, L.plinthFootD * 0.44],
      [3, L.plinthFootW * 0.46, 0.048 * S, -L.plinthFootD * 0.52]
    ];
    for (const [ri, rx, rRock, rz] of rubbleSpecs) {
      const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, {
        wSeg: 7, hSeg: 5, amp: 0.16, freq: 2.6, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05, seed: 70 + ri * 9
      })));
      const rock = makeMesh(`plinth_rubble_${ri}`, rockGeo, matStone);
      rock.position.set(rx, rRock * 0.52, rz);
      rock.rotation.y = rand() * Math.PI * 2;
      animGroup.add(rock);
      rockGeo.dispose();
    }
  }

  // ---- 7. SOCKETS & ANALYTICAL COLLIDERS ----
  addSocket('front_entry', animGroup, [0, 0, L.plinthFootD * 0.5 + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.headCenterY + L.headH * 0.64, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.fingerTipX, L.fingerTipY, L.fingerTipZ + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_muzzle']
  });
  addSocket('slot_2', animGroup, [L.wristLX + 0.01 * S, L.wristLY - 0.04 * S, L.wristLZ + 0.055 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthFoot, plinthBody, plinthCap], {
    name: 'col_statue_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([robeLower, torsoMesh, hoodMesh, armR, armL], {
    name: 'col_statue_figure',
    type: 'capsule',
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