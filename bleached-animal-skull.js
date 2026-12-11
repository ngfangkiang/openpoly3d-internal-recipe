// Asset: bleached_animal_skull | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi sun-bleached longhorn skull resting on a desert sand mound with sweeping horns and optional scrub/relics.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'bleached_animal_skull',
  name: 'Bleached Animal Skull',
  pack: 'arid_desert',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'biome_scatter', 'environmental_storytelling', 'customizable_colorway'],
  sceneTags: ['desert', 'skull', 'bone', 'scatter', 'arid', 'wild_west', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    crown_perch: 'Top of skull cranium for perching small props, candles, or glowing desert relics',
    horn_hang_l: 'Left horn curve anchor for hanging charm ribbons or small lanterns',
    front_entry: 'Front sand-mound perimeter anchor for adjacent scatter or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sun_bleached',
      options: ['sun_bleached', 'red_canyon', 'ash_relic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hornSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.65,
      max: 1.45,
      step: 0.05
    },
    hasDesertScrubAndRelics: {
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
      label: 'Sun-Bleached Longhorn',
      values: { colorway: 'sun_bleached', accentColor: '', hornSpan: 1.0, hasDesertScrubAndRelics: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Skull',
      values: { colorway: 'sun_bleached', accentColor: '', hornSpan: 0.65, hasDesertScrubAndRelics: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Canyon Bull',
      values: { colorway: 'red_canyon', accentColor: '', hornSpan: 1.45, hasDesertScrubAndRelics: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Spirit-Lit Ash Relic',
      values: { colorway: 'ash_relic', accentColor: '#00E5FF', hornSpan: 1.10, hasDesertScrubAndRelics: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Horned Trophy',
      values: { colorway: 'red_canyon', accentColor: '#FF9E2C', hornSpan: 1.30, hasDesertScrubAndRelics: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'saguaro_cactus_cluster',
    'red_sandstone_arch',
    'weathered_wagon_wheel',
    'desert_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    drawCivilizationMotif, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sun_bleached', 'red_canyon', 'ash_relic'], 'sun_bleached');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hornSpan = clamp(options.hornSpan, 0.65, 1.45, 1.0);
  const hasDesertScrubAndRelics = options.hasDesertScrubAndRelics !== undefined ? Boolean(options.hasDesertScrubAndRelics) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hornSpan, hasDesertScrubAndRelics, nightMode, scale: scaleVal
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
    sun_bleached: {
      bone: '#F3EAD8',
      ivory: '#FFF7E8',
      horn: '#8A7662',
      cavity: '#352B24',
      sand: '#DFBE86',
      rock: '#B8724E',
      cactus: '#4F8F4A',
      blossom: '#E85A4F',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    red_canyon: {
      bone: '#EAD9C0',
      ivory: '#F8ECD6',
      horn: '#6E5644',
      cavity: '#2E211C',
      sand: '#D49A6A',
      rock: '#A24F36',
      cactus: '#447F45',
      blossom: '#F2B83B',
      brass: '#C98F3F',
      glow: '#FF9E2C'
    },
    ash_relic: {
      bone: '#D8D4CC',
      ivory: '#EDEAE2',
      horn: '#555A62',
      cavity: '#22262C',
      sand: '#A69D8F',
      rock: '#6A6E75',
      cactus: '#46735B',
      blossom: '#00E5FF',
      brass: '#9EA8B5',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sun_bleached;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const L = strictLayout({
    S,
    rMound: 0.56 * S,
    moundH: 0.14 * S,
    skullLiftY: 0.24 * S,
    skullLen: 0.70 * S,
    craniumW: 0.34 * S,
    craniumH: 0.24 * S,
    snoutW: 0.15 * S,
    snoutH: 0.13 * S,
    hornReachX: 0.54 * hornSpan * S,
    hornSweepZ: 0.28 * hornSpan * S,
    hornRiseY: 0.30 * hornSpan * S,
    rHornBase: 0.062 * S,
    rEye: 0.024 * S,
    rCactus: 0.11 * S,
    cactusH: 0.22 * S,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matBone = makeMat('mat_skull_bone', 'primary_surface', {
    color: pal.bone, roughness: 0.82, metalness: 0.02, microKind: 'horn_bone', weathering: 'subtle'
  });
  const matIvory = makeMat('mat_skull_ivory', 'primary_surface', {
    color: pal.ivory, roughness: 0.42, metalness: 0.04
  });
  const matHorn = makeMat('mat_skull_horn', 'secondary_trim', {
    color: pal.horn, roughness: 0.54, metalness: 0.04, microKind: 'horn_bone', weathering: 'subtle'
  });
  const matCavity = makeMat('mat_skull_cavity', 'secondary_trim', {
    color: pal.cavity, roughness: 0.92, metalness: 0.0
  });
  const matSand = makeMat('mat_desert_sand', 'stone_mineral', {
    color: pal.sand, roughness: 0.90, metalness: 0.01, aoBottom: 0.55
  });
  const matRock = makeMat('mat_desert_rock', 'stone_mineral', {
    color: pal.rock, roughness: 0.86, metalness: 0.02, weathering: 'subtle'
  });
  const matCactus = makeMat('mat_desert_cactus', 'organic_skin', {
    color: pal.cactus, roughness: 0.62, metalness: 0.02
  });
  const matBlossom = makeMat('mat_desert_blossom', 'cloth_accent', {
    color: pal.blossom, roughness: 0.48, metalness: 0.02
  });
  const matBrass = makeMat('mat_relic_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlow = makeMat('mat_skull_spirit_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sun_bleached;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_skull_bone) matByName.mat_skull_bone.color.set(p.bone);
    if (matByName.mat_skull_ivory) matByName.mat_skull_ivory.color.set(p.ivory);
    if (matByName.mat_skull_horn) matByName.mat_skull_horn.color.set(p.horn);
    if (matByName.mat_skull_cavity) matByName.mat_skull_cavity.color.set(p.cavity);
    if (matByName.mat_desert_sand) matByName.mat_desert_sand.color.set(p.sand);
    if (matByName.mat_desert_rock) matByName.mat_desert_rock.color.set(p.rock);
    if (matByName.mat_desert_cactus) matByName.mat_desert_cactus.color.set(p.cactus);
    if (matByName.mat_desert_blossom) matByName.mat_desert_blossom.color.set(p.blossom);
    if (matByName.mat_relic_brass) matByName.mat_relic_brass.color.set(p.brass);
    if (matByName.mat_skull_spirit_glow) {
      matByName.mat_skull_spirit_glow.color.set(g);
      setDayEmissive(matByName.mat_skull_spirit_glow, g, 0.12);
      setNightEmissive(matByName.mat_skull_spirit_glow, g, 1.55);
    }
  });

  const moundGeo = makeLatheProfile([
    [0, 0],
    [L.rMound, 0],
    [L.rMound * 0.97, L.moundH * 0.28],
    [L.rMound * 0.80, L.moundH * 0.68],
    [L.rMound * 0.48, L.moundH * 0.94],
    [0, L.moundH]
  ], 24, [1.14, 1.0, 1.24]);
  const sandMound = markNamedPart(makeMesh('sand_mound_base', moundGeo, matSand));
  sandMound.position.set(0, 0, 0);
  animGroup.add(sandMound);
  moundGeo.dispose();

  const skullGroup = makeGroup('skull_assembly');
  animGroup.add(skullGroup);

  const craniumPath = [
    [0, 0.035 * S, -0.27 * S],
    [0, 0.055 * S, -0.14 * S],
    [0, 0.048 * S, -0.01 * S],
    [0, 0.012 * S, 0.13 * S],
    [0, -0.032 * S, 0.28 * S],
    [0, -0.062 * S, 0.43 * S]
  ];
  const makeSkullRing = (rx, ryTop, ryBot, pinchTop) => {
    const pts = [];
    const n = 16;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const ry = sa >= 0 ? ryTop : ryBot;
      const xMod = sa > 0 ? 1 - pinchTop * sa * 0.28 : 1;
      pts.push([ca * rx * xMod, sa * ry]);
    }
    return pts;
  };
  const craniumStations = [
    { t: 0.00, profile: makeSkullRing(0.11 * S, 0.095 * S, 0.080 * S, 0.2) },
    { t: 0.22, profile: makeSkullRing(0.165 * S, 0.125 * S, 0.105 * S, 0.15) },
    { t: 0.44, profile: makeSkullRing(0.185 * S, 0.120 * S, 0.110 * S, 0.08) },
    { t: 0.66, profile: makeSkullRing(0.128 * S, 0.092 * S, 0.095 * S, 0.30) },
    { t: 0.86, profile: makeSkullRing(0.092 * S, 0.072 * S, 0.075 * S, 0.35) },
    { t: 1.00, profile: makeSkullRing(0.058 * S, 0.048 * S, 0.044 * S, 0.25) }
  ];
  const craniumGeo = makeLoftSurface(craniumPath, craniumStations, {
    tubularSeg: 22, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const craniumMesh = markNamedPart(makeMesh('skull_cranium_main', craniumGeo, matBone));
  skullGroup.add(craniumMesh);
  craniumGeo.dispose();

  const crestGeo = makeRoundedBox(0.28 * S, 0.085 * S, 0.11 * S, 0.026 * S, 2, L.smoothness, 0.88);
  const occipitalCrest = markNamedPart(makeMesh('skull_occipital_crest', crestGeo, matBone));
  occipitalCrest.position.set(0, 0.135 * S, -0.175 * S);
  occipitalCrest.rotation.x = -0.18;
  skullGroup.add(occipitalCrest);
  crestGeo.dispose();

  const condyleGeo = makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.0, scaleY: 1.15, scaleZ: 0.9, seed: 11 });
  for (const sgn of [-1, 1]) {
    const condyle = makeMesh(`skull_condyle_${sgn > 0 ? 'l' : 'r'}`, condyleGeo, matBone);
    condyle.position.set(sgn * 0.058 * S, -0.015 * S, -0.255 * S);
    skullGroup.add(condyle);
  }
  condyleGeo.dispose();

  const foreheadBossGeo = makeRoundedBox(0.18 * S, 0.036 * S, 0.17 * S, 0.014 * S, 2, 2.4, 0.92);
  const foreheadBoss = makeMesh('skull_forehead_boss', foreheadBossGeo, matBone);
  foreheadBoss.position.set(0, 0.152 * S, -0.035 * S);
  foreheadBoss.rotation.x = 0.16;
  skullGroup.add(foreheadBoss);
  foreheadBossGeo.dispose();

  const matBrowDecal = makeCanvasDecal('mat_skull_brow_motif', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: pal.bone, primaryColor: pal.rock, accentColor: pal.horn, transparentBg: true
    });
    ctx2d.strokeStyle = 'rgba(58, 44, 34, 0.55)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.50, h * 0.12);
    ctx2d.lineTo(w * 0.47, h * 0.36);
    ctx2d.lineTo(w * 0.53, h * 0.62);
    ctx2d.lineTo(w * 0.49, h * 0.88);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.80, metalness: 0.02, clipCircle: true });
  mountSurfaceDecal('skull_brow_motif', foreheadBoss, matBrowDecal, [0.135 * S, 0.135 * S], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: skullGroup
  });

  const nasalBridgeGeo = makeTaperedTube([
    [0, 0.122 * S, 0.03 * S],
    [0, 0.088 * S, 0.16 * S],
    [0, 0.038 * S, 0.29 * S],
    [0, -0.008 * S, 0.38 * S]
  ], [0.052 * S, 0.044 * S, 0.036 * S, 0.022 * S], 12, 10, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0] });
  const nasalBridge = markNamedPart(makeMesh('skull_nasal_bridge', nasalBridgeGeo, matBone));
  skullGroup.add(nasalBridge);
  nasalBridgeGeo.dispose();

  const nasalCavGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.92, scaleY: 0.68, scaleZ: 1.45, seed: 3 });
  const nasalCavity = markNamedPart(makeMesh('skull_nasal_cavity', nasalCavGeo, matCavity, false));
  nasalCavity.position.set(0, -0.020 * S, 0.355 * S);
  nasalCavity.rotation.x = 0.24;
  skullGroup.add(nasalCavity);
  nasalCavGeo.dispose();

  const septumGeo = makeRoundedBox(0.015 * S, 0.056 * S, 0.115 * S, 0.005 * S, 1, 2.5);
  const nasalSeptum = makeMesh('skull_nasal_septum', septumGeo, matIvory);
  nasalSeptum.position.set(0, -0.014 * S, 0.375 * S);
  nasalSeptum.rotation.x = 0.26;
  skullGroup.add(nasalSeptum);
  septumGeo.dispose();

  const socketGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.65, scaleY: 0.92, scaleZ: 1.05, seed: 5 });
  const wispGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rEye, 0)));
  const toothGeo = makeRoundedBox(0.022 * S, 0.046 * S, 0.032 * S, 0.007 * S, 1, 2.4, 0.85);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';

    const browGeo = makeTaperedTube([
      [sgn * 0.115 * S, 0.135 * S, -0.06 * S],
      [sgn * 0.195 * S, 0.105 * S, 0.02 * S],
      [sgn * 0.192 * S, 0.042 * S, 0.105 * S],
      [sgn * 0.138 * S, 0.005 * S, 0.145 * S]
    ], [0.034 * S, 0.038 * S, 0.032 * S, 0.024 * S], 12, 10);
    const browMesh = markNamedPart(makeMesh(`skull_brow_ridge_${tag}`, browGeo, matBone));
    skullGroup.add(browMesh);
    browGeo.dispose();

    const cheekGeo = makeTaperedTube([
      [sgn * 0.138 * S, -0.025 * S, -0.145 * S],
      [sgn * 0.185 * S, -0.032 * S, -0.025 * S],
      [sgn * 0.165 * S, -0.028 * S, 0.095 * S],
      [sgn * 0.108 * S, -0.048 * S, 0.185 * S]
    ], [0.028 * S, 0.030 * S, 0.026 * S, 0.022 * S], 12, 10);
    const cheekMesh = makeMesh(`skull_cheek_arch_${tag}`, cheekGeo, matBone);
    skullGroup.add(cheekMesh);
    cheekGeo.dispose();

    const socketDark = markNamedPart(makeMesh(`skull_socket_dark_${tag}`, socketGeo, matCavity, false));
    socketDark.position.set(sgn * 0.156 * S, 0.045 * S, 0.038 * S);
    socketDark.rotation.y = sgn * 0.36;
    skullGroup.add(socketDark);

    const wispEye = makeMesh(`skull_wisp_eye_${tag}`, wispGeo, matGlow, false);
    wispEye.position.set(sgn * 0.162 * S, 0.044 * S, 0.056 * S);
    wispEye.rotation.set(0.3, sgn * 0.5, 0.2);
    skullGroup.add(wispEye);

    for (let ti = 0; ti < 3; ti++) {
      const tooth = makeMesh(`skull_tooth_${tag}_${ti + 1}`, toothGeo, matIvory);
      tooth.position.set(sgn * (0.092 - ti * 0.012) * S, (-0.072 - ti * 0.010) * S, (0.145 + ti * 0.056) * S);
      tooth.rotation.set(0.18 + (rand() - 0.5) * 0.08, sgn * 0.14, sgn * (0.08 + (rand() - 0.5) * 0.06));
      skullGroup.add(tooth);
    }

    const asymSpan = sgn > 0 ? 1.0 : 0.93;
    const asymLift = sgn > 0 ? 1.0 : 1.08;
    const hornBaseGeo = makeLatheProfile([
      [0, -0.025 * S],
      [L.rHornBase * 1.18, -0.025 * S],
      [L.rHornBase * 1.12, 0.035 * S],
      [L.rHornBase * 0.96, 0.075 * S],
      [0, 0.075 * S]
    ], 12);
    const hornBase = makeMesh(`skull_horn_base_${tag}`, hornBaseGeo, matBone);
    hornBase.position.set(sgn * 0.145 * S, 0.118 * S, -0.135 * S);
    hornBase.rotation.z = -sgn * 1.24;
    hornBase.rotation.y = -sgn * 0.16;
    skullGroup.add(hornBase);
    hornBaseGeo.dispose();

    const hornPts = [
      [sgn * 0.145 * S, 0.118 * S, -0.135 * S],
      [sgn * (0.195 * S + L.hornReachX * 0.34 * asymSpan), 0.128 * S + L.hornRiseY * 0.04, -0.120 * S + L.hornSweepZ * 0.12],
      [sgn * (0.215 * S + L.hornReachX * 0.72 * asymSpan), 0.150 * S + L.hornRiseY * 0.24 * asymLift, -0.075 * S + L.hornSweepZ * 0.52],
      [sgn * (0.195 * S + L.hornReachX * 0.98 * asymSpan), 0.195 * S + L.hornRiseY * 0.66 * asymLift, -0.015 * S + L.hornSweepZ * 0.88],
      [sgn * (0.145 * S + L.hornReachX * 0.88 * asymSpan), 0.235 * S + L.hornRiseY * 1.02 * asymLift, 0.035 * S + L.hornSweepZ * 1.02]
    ];
    const hornRadii = [
      L.rHornBase * 0.98,
      L.rHornBase * 0.82,
      L.rHornBase * 0.58,
      L.rHornBase * 0.32,
      0.011 * S
    ];
    const hornGeo = makeTaperedTube(hornPts, hornRadii, 20, 12);
    const hornMesh = markNamedPart(makeMesh(`skull_horn_${tag}`, hornGeo, matHorn));
    skullGroup.add(hornMesh);
    hornGeo.dispose();

    for (const [rIdx, frac] of [[1, 0.22], [2, 0.36]]) {
      const rx = sgn * (0.165 * S + L.hornReachX * frac * asymSpan);
      const ry = 0.124 * S + L.hornRiseY * frac * 0.18;
      const rz = -0.122 * S + L.hornSweepZ * frac * 0.32;
      const ringGeo = new THREE.TorusGeometry(L.rHornBase * (0.94 - frac * 0.38), 0.012 * S, 8, 14);
      const ringMesh = makeMesh(`skull_horn_ring_${tag}_${rIdx}`, ringGeo, matHorn);
      ringMesh.position.set(rx, ry, rz);
      ringMesh.rotation.y = Math.PI * 0.5 - sgn * 0.28;
      ringMesh.rotation.x = 0.12;
      skullGroup.add(ringMesh);
      ringGeo.dispose();
    }
  }
  socketGeo.dispose();
  wispGeo.dispose();
  toothGeo.dispose();

  if (hasDesertScrubAndRelics) {
    const brassRingGeo = new THREE.TorusGeometry(L.rHornBase * 0.90, 0.016 * S, 8, 16);
    const brassBand = markNamedPart(makeMesh('horn_brass_band', brassRingGeo, matBrass));
    brassBand.position.set(0.182 * S + L.hornReachX * 0.14, 0.125 * S, -0.124 * S + L.hornSweepZ * 0.06);
    brassBand.rotation.y = Math.PI * 0.5 - 0.22;
    skullGroup.add(brassBand);
    brassRingGeo.dispose();

    const talismanGem = makeMesh('horn_turquoise_bead', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matGlow, false);
    talismanGem.position.set(0.186 * S + L.hornReachX * 0.14, 0.126 * S, -0.066 * S + L.hornSweepZ * 0.06);
    skullGroup.add(talismanGem);
  }

  skullGroup.position.set(0.02 * S, L.skullLiftY, 0.02 * S);
  skullGroup.rotation.set(0.20, -0.06, -0.08);

  if (hasDesertScrubAndRelics) {
    const cactusGroup = makeGroup('desert_cactus_cluster');
    cactusGroup.position.set(-0.33 * S, L.moundH * 0.52, 0.17 * S);
    cactusGroup.rotation.set(0.04, 0.35, 0.06);
    animGroup.add(cactusGroup);

    const cactusBodyGeo = makeLatheProfile([
      [0, 0],
      [L.rCactus * 0.82, 0],
      [L.rCactus * 1.04, L.cactusH * 0.36],
      [L.rCactus * 0.98, L.cactusH * 0.74],
      [L.rCactus * 0.55, L.cactusH * 0.96],
      [0, L.cactusH]
    ], 14);
    const cactusBody = markNamedPart(makeMesh('desert_cactus_body', cactusBodyGeo, matCactus));
    cactusGroup.add(cactusBody);
    cactusBodyGeo.dispose();

    const ribGeo = makeTaperedTube([
      [L.rCactus * 0.78, 0.01 * S, 0],
      [L.rCactus * 1.02, L.cactusH * 0.42, 0],
      [L.rCactus * 0.82, L.cactusH * 0.82, 0],
      [L.rCactus * 0.28, L.cactusH * 0.96, 0]
    ], [0.020 * S, 0.026 * S, 0.022 * S, 0.012 * S], 8, 6);
    for (let ri = 0; ri < 6; ri++) {
      const rib = makeMesh(`desert_cactus_rib_${ri + 1}`, ribGeo, matCactus);
      rib.rotation.y = (ri / 6) * Math.PI * 2;
      cactusGroup.add(rib);
    }
    ribGeo.dispose();

    const flowerGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.2, seed: 9 });
    const cactusFlower = makeMesh('desert_cactus_blossom', flowerGeo, matBlossom);
    cactusFlower.position.set(0.012 * S, L.cactusH + 0.008 * S, 0.010 * S);
    cactusGroup.add(cactusFlower);
    flowerGeo.dispose();

    const rockSpecs = [
      { id: 1, pos: [0.30 * S, L.moundH * 0.56, -0.22 * S], r: 0.115 * S, sx: 1.25, sy: 0.72, sz: 1.05, ry: 0.6 },
      { id: 2, pos: [-0.24 * S, L.moundH * 0.45, -0.26 * S], r: 0.088 * S, sx: 1.10, sy: 0.65, sz: 0.95, ry: 1.9 },
      { id: 3, pos: [0.18 * S, L.moundH * 0.42, 0.34 * S], r: 0.068 * S, sx: 1.18, sy: 0.60, sz: 0.88, ry: 2.7 }
    ];
    for (const rk of rockSpecs) {
      const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rk.r, {
        wSeg: 8, hSeg: 6, amp: 0.16, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: rk.id * 17
      })));
      const rMesh = markNamedPart(makeMesh(`desert_rock_${rk.id}`, rGeo, matRock));
      rMesh.position.set(rk.pos[0], rk.pos[1], rk.pos[2]);
      rMesh.rotation.set((rand() - 0.5) * 0.08, rk.ry, (rand() - 0.5) * 0.08);
      animGroup.add(rMesh);
      rGeo.dispose();
    }

    const jawFragGeo = makeTaperedTube([
      [0.22 * S, L.moundH * 0.54, 0.10 * S],
      [0.32 * S, L.moundH * 0.78, 0.22 * S],
      [0.27 * S, L.moundH * 0.68, 0.36 * S]
    ], [0.028 * S, 0.022 * S, 0.015 * S], 10, 8);
    const jawFrag = markNamedPart(makeMesh('desert_jaw_fragment', jawFragGeo, matBone));
    animGroup.add(jawFrag);
    jawFragGeo.dispose();
  }

  addSocket('crown_perch', skullGroup, [0, 0.18 * S, -0.05 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('horn_hang_l', skullGroup, [0.21 * S + L.hornReachX * 0.62, 0.15 * S + L.hornRiseY * 0.22, -0.06 * S + L.hornSweepZ * 0.46], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.moundH * 0.30, L.rMound * 1.18], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(sandMound, {
    name: 'col_skull_mound',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });
  addAutoCollider(skullGroup, {
    name: 'col_skull_main',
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