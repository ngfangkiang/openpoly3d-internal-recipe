// Asset: fantasy_elven_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Sculpted elven sylvan street lantern with stepped stone plinth, fluted scrollwork post,
// optional climbing ivy & twin cantilevered hanging lantern cages with glowing starlight crystal cores.

export const meta = {
  id: 'fantasy_elven_lantern',
  name: 'Fantasy Elven Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['fantasy', 'elven', 'lantern', 'lamp', 'lighting', 'magic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Primary lantern crystal core origin for starlight aura, fireflies, or volumetric glow',
    top_stack: 'Crown finial mount for perched birds, floating runes, or status indicators',
    base_slot: 'Front stone plinth ledge for small offerings, candles, or magical scrolls'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sylvan_silver',
      options: ['sylvan_silver', 'autumn_gilded', 'moonlit_mithril']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.4,
      max: 3.6,
      step: 0.2
    },
    lanternCount: {
      type: 'select',
      group: 'structure',
      default: 'single',
      options: ['single', 'twin']
    },
    hasVineWrap: {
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
      label: 'Sylvan Silver Lantern',
      values: {
        colorway: 'sylvan_silver',
        accentColor: '',
        postHeight: 2.8,
        lanternCount: 'single',
        hasVineWrap: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Garden Path Lantern',
      values: {
        colorway: 'autumn_gilded',
        accentColor: '',
        postHeight: 2.4,
        lanternCount: 'single',
        hasVineWrap: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Boulevard Twin Lantern',
      values: {
        colorway: 'autumn_gilded',
        accentColor: '#FF9E2C',
        postHeight: 3.6,
        lanternCount: 'twin',
        hasVineWrap: true,
        nightMode: false,
        scale: 1.2
      }
    },
    night_or_state: {
      label: 'Moonlit Starlight Lantern',
      values: {
        colorway: 'moonlit_mithril',
        accentColor: '#00E5FF',
        postHeight: 3.0,
        lanternCount: 'single',
        hasVineWrap: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Citadel Twin Mithril Lamp',
      values: {
        colorway: 'moonlit_mithril',
        accentColor: '#C875FF',
        postHeight: 3.2,
        lanternCount: 'twin',
        hasVineWrap: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'elven_garden_bench',
    'arcane_waystone_pillar',
    'hanging_tavern_lantern',
    'glowing_mana_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sylvan_silver', 'autumn_gilded', 'moonlit_mithril'], 'sylvan_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.4, 3.6, 2.8);
  const lanternCount = pick(options.lanternCount, ['single', 'twin'], 'single');
  const hasVineWrap = options.hasVineWrap !== undefined ? Boolean(options.hasVineWrap) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, lanternCount, hasVineWrap, nightMode, scale: scaleVal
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
    sylvan_silver: {
      stone: '#D4D9DF',
      metal: '#6A7B84',
      trim: '#D8B568',
      vine: '#5A4A38',
      leaf: '#479458',
      glass: '#BCEEFF',
      glow: '#7CF3FF'
    },
    autumn_gilded: {
      stone: '#C9BFA8',
      metal: '#5E4B3C',
      trim: '#E3B04B',
      vine: '#6B482C',
      leaf: '#C96B32',
      glass: '#FFE5B4',
      glow: '#FF9E2C'
    },
    moonlit_mithril: {
      stone: '#B8C2D4',
      metal: '#48556B',
      trim: '#B8CDE0',
      vine: '#3D4858',
      leaf: '#387A7C',
      glass: '#A4D8FF',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sylvan_silver;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = postHeight * S;
  const plinthH1 = 0.14 * S;
  const plinthH2 = 0.24 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const rPlinthBot = 0.34 * S;
  const rPlinthTop = 0.22 * S;
  const shaftBotY = plinthTopY - 0.02 * S;
  const shaftTopY = totalH - 0.36 * S;
  const rShaftBot = 0.095 * S;
  const rShaftMid = 0.062 * S;
  const rShaftTop = 0.056 * S;
  const armBaseY = shaftTopY - 0.26 * S;
  const armPeakY = shaftTopY + 0.18 * S;
  const armReach = 0.56 * S;
  const hookY = shaftTopY + 0.04 * S;
  const chainLen = 0.14 * S;
  const lanternBodyH = 0.34 * S;
  const rCanopy = 0.19 * S;
  const rCage = 0.135 * S;
  const rGlass = 0.105 * S;
  const rCrystal = 0.055 * S;
  const isTwin = lanternCount === 'twin';

  const L = strictLayout({
    S,
    totalH,
    plinthH1,
    plinthH2,
    plinthTopY,
    rPlinthBot,
    rPlinthTop,
    shaftBotY,
    shaftTopY,
    rShaftBot,
    rShaftMid,
    rShaftTop,
    armBaseY,
    armPeakY,
    armReach,
    hookY,
    chainLen,
    lanternBodyH,
    rCanopy,
    rCage,
    rGlass,
    rCrystal,
    isTwin,
    hasVineWrap
  });

  const matStone = makeMat('mat_elven_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_elven_metal', 'primary_surface', {
    color: pal.metal,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_elven_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matVine = makeMat('mat_elven_vine', 'wood_natural', {
    color: pal.vine,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark'
  });
  const matLeaf = makeMat('mat_elven_leaf', 'cloth_accent', {
    color: pal.leaf,
    roughness: 0.56,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_elven_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matCrystal = makeMat('mat_elven_crystal', 'emissive_core', {
    color: glowHex,
    roughness: 0.10,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.26,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matBlossom = makeMat('mat_elven_blossom', 'emissive_core', {
    color: glowHex,
    roughness: 0.22,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.95 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matFiligreeDecal = makeCanvasDecal('mat_elven_filigree_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
      bgColor: '#2B3540',
      primaryColor: '#E3C374',
      accentColor: '#7CF3FF',
      transparentBg: false
    });
  }, {
    width: 256,
    height: 256,
    roughness: 0.32,
    metalness: 0.28,
    clipCircle: true,
    dayEmissive: '#3A4A5A',
    dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sylvan_silver;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_elven_stone) matByName.mat_elven_stone.color.set(p.stone);
    if (matByName.mat_elven_metal) matByName.mat_elven_metal.color.set(p.metal);
    if (matByName.mat_elven_trim) matByName.mat_elven_trim.color.set(p.trim);
    if (matByName.mat_elven_vine) matByName.mat_elven_vine.color.set(p.vine);
    if (matByName.mat_elven_leaf) matByName.mat_elven_leaf.color.set(p.leaf);
    if (matByName.mat_elven_glass) matByName.mat_elven_glass.color.set(p.glass);
    if (matByName.mat_elven_crystal) {
      matByName.mat_elven_crystal.color.set(gHex);
      setDayEmissive(matByName.mat_elven_crystal, gHex, 0.26);
      setNightEmissive(matByName.mat_elven_crystal, gHex, 1.65);
    }
    if (matByName.mat_elven_blossom) {
      matByName.mat_elven_blossom.color.set(gHex);
      setDayEmissive(matByName.mat_elven_blossom, gHex, 0.14);
      setNightEmissive(matByName.mat_elven_blossom, gHex, 0.95);
    }
    if (matByName.mat_elven_filigree_decal) {
      setDayEmissive(matByName.mat_elven_filigree_decal, '#3A4A5A', 0.06);
      setNightEmissive(matByName.mat_elven_filigree_decal, gHex, 0.45);
    }
  });

  // 1. Stepped Sculpted Stone Plinth & Carved Buttresses
  const plinthBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH1 * 0.72],
    [L.rPlinthBot * 0.88, L.plinthH1],
    [0, L.plinthH1]
  ], 8));
  const plinthBot = markNamedPart(makeMesh('plinth_base', plinthBotGeo, matStone));
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthMidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH1 - 0.01 * S],
    [L.rPlinthTop * 1.18, L.plinthH1 - 0.01 * S],
    [L.rPlinthTop * 1.02, L.plinthH1 + L.plinthH2 * 0.18],
    [L.rPlinthTop * 0.90, L.plinthH1 + L.plinthH2 * 0.78],
    [L.rPlinthTop * 1.06, L.plinthH1 + L.plinthH2 * 0.90],
    [L.rPlinthTop * 0.86, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8));
  const plinthMid = markNamedPart(makeMesh('plinth_pedestal', plinthMidGeo, matStone));
  animGroup.add(plinthMid);
  plinthMidGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.14 * S, 0],
    [0.12 * S, 0.07 * S],
    [0.05 * S, 0.22 * S],
    [0, 0.28 * S]
  ], 0.048 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bt = makeMesh(`plinth_buttress_${i + 1}`, buttressGeo, matStone);
    bt.position.set(Math.cos(ang) * (L.rPlinthTop * 0.62), L.plinthH1 * 0.65, Math.sin(ang) * (L.rPlinthTop * 0.62));
    bt.rotation.y = -ang;
    animGroup.add(bt);
  }
  buttressGeo.dispose();

  // Raised Front & Rear Crest Bosses with Elven Filigree Decals
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.045 * S, 0.014 * S, 2, 2.4));
  for (const [bTag, zSign, face] of [['front', 1, '+z'], ['back', -1, '-z']]) {
    const boss = makeMesh(`plinth_crest_boss_${bTag}`, bossGeo, matTrim);
    boss.position.set(0, L.plinthH1 + L.plinthH2 * 0.48, zSign * (L.rPlinthTop * 0.88));
    animGroup.add(boss);
    mountSurfaceDecal(`plinth_filigree_${bTag}`, boss, matFiligreeDecal, [0.118 * S, 0.118 * S], {
      face,
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  bossGeo.dispose();

  // 2. Fluted Elven Post Shaft, Lotus Collars & Crown Finial
  const shaftSpan = L.shaftTopY - L.shaftBotY;
  const midCollarY = L.shaftBotY + shaftSpan * 0.46;
  const shaftGeo = makeLatheProfile([
    [0, L.shaftBotY],
    [L.rShaftBot * 1.48, L.shaftBotY],
    [L.rShaftBot * 1.32, L.shaftBotY + 0.12 * S],
    [L.rShaftBot, L.shaftBotY + 0.28 * S],
    [L.rShaftMid, midCollarY - 0.08 * S],
    [L.rShaftMid * 1.38, midCollarY],
    [L.rShaftMid * 0.96, midCollarY + 0.08 * S],
    [L.rShaftTop, L.shaftTopY - 0.14 * S],
    [L.rShaftTop * 1.55, L.shaftTopY - 0.04 * S],
    [L.rShaftTop * 1.25, L.shaftTopY],
    [0, L.shaftTopY]
  ], 12);
  const postShaft = markNamedPart(makeMesh('elven_post_shaft', shaftGeo, matMetal));
  animGroup.add(postShaft);
  shaftGeo.dispose();

  const collarRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.025 * S],
    [L.rShaftBot * 1.62, -0.025 * S],
    [L.rShaftBot * 1.72, 0],
    [L.rShaftBot * 1.55, 0.028 * S],
    [0, 0.028 * S]
  ], 12));
  const baseCollar = makeMesh('post_base_collar', collarRingGeo, matTrim);
  baseCollar.position.set(0, L.plinthTopY + 0.01 * S, 0);
  animGroup.add(baseCollar);
  collarRingGeo.dispose();

  const midRing = makeMesh('post_mid_ring', new THREE.TorusGeometry(L.rShaftMid * 1.34, 0.014 * S, 8, 16), matTrim);
  midRing.rotation.x = Math.PI / 2;
  midRing.position.set(0, midCollarY, 0);
  animGroup.add(midRing);

  const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.036 * S, 0.04 * S],
    [0.028 * S, 0.13 * S],
    [0, 0.19 * S],
    [-0.028 * S, 0.13 * S],
    [-0.036 * S, 0.04 * S]
  ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const bp = makeMesh(`base_lotus_petal_${i + 1}`, petalGeo, matTrim);
    bp.position.set(Math.sin(ang) * (L.rShaftBot * 1.12), L.plinthTopY + 0.02 * S, Math.cos(ang) * (L.rShaftBot * 1.12));
    bp.rotation.set(0.26, ang, 0);
    animGroup.add(bp);

    const tp = makeMesh(`capital_lotus_petal_${i + 1}`, petalGeo, matTrim);
    tp.scale.set(0.78, 0.78, 0.78);
    tp.position.set(Math.sin(ang) * (L.rShaftTop * 0.92), L.shaftTopY - 0.10 * S, Math.cos(ang) * (L.rShaftTop * 0.92));
    tp.rotation.set(0.32, ang, 0);
    animGroup.add(tp);
  }
  petalGeo.dispose();

  // Crowning Elven Spire & Crescent Finial
  const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.shaftTopY - 0.02 * S],
    [L.rShaftTop * 1.18, L.shaftTopY - 0.02 * S],
    [L.rShaftTop * 0.68, L.shaftTopY + 0.10 * S],
    [L.rShaftTop * 0.92, L.shaftTopY + 0.14 * S],
    [L.rShaftTop * 0.36, L.shaftTopY + 0.24 * S],
    [0, L.totalH]
  ], 10));
  const crownSpire = markNamedPart(makeMesh('crown_finial_spire', spireGeo, matTrim));
  animGroup.add(crownSpire);
  spireGeo.dispose();

  const crescentPts = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const ang = -Math.PI * 0.78 + t * Math.PI * 1.56;
    crescentPts.push([0, L.shaftTopY + 0.22 * S + Math.cos(ang) * 0.088 * S, Math.sin(ang) * 0.088 * S]);
  }
  const crescentRadii = crescentPts.map((_, i) => {
    const u = Math.sin((i / 10) * Math.PI);
    return (0.005 + 0.015 * u) * S;
  });
  const crescentGeo = makeTaperedTube(crescentPts, crescentRadii, 12, 8);
  const crownCrescent = makeMesh('crown_crescent_arc', crescentGeo, matTrim);
  animGroup.add(crownCrescent);
  crescentGeo.dispose();

  // 3. Optional Climbing Ivy Vine & Glowing Blossom Buds
  if (L.hasVineWrap) {
    const vineY0 = L.plinthTopY + 0.10 * S;
    const vineY1 = L.armBaseY - 0.08 * S;
    const vineTurns = 2.15;
    const evalPostR = (y, t) => L.rShaftBot * (1 - t) + L.rShaftTop * t + 0.004 * S;

    const vineGeo = wrapRibbonOnSurface(evalPostR, vineY0, vineY1, {
      turns: vineTurns,
      samples: 44,
      thickness: 0.016 * S,
      width: 0.018 * S,
      embed: 0.005 * S,
      startDeg: 25,
      profile: 'round'
    });
    const vineMesh = markNamedPart(makeMesh('climbing_elven_vine', vineGeo, matVine));
    animGroup.add(vineMesh);
    vineGeo.dispose();

    const ivyLeafGeo = makeBeveledExtrude([
      [0, 0],
      [0.038 * S, 0.025 * S],
      [0.026 * S, 0.075 * S],
      [0, 0.115 * S],
      [-0.026 * S, 0.075 * S],
      [-0.038 * S, 0.025 * S]
    ], 0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 });
    const budGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.5, scaleY: 1.35, seed: 19 });

    for (let i = 0; i < 7; i++) {
      const t = (i + 0.5) / 7;
      const yPos = vineY0 + (vineY1 - vineY0) * t;
      const ang = (25 * Math.PI) / 180 + t * vineTurns * Math.PI * 2;
      const rSurf = evalPostR(yPos, t) + 0.006 * S;
      const leaf = makeMesh(`vine_ivy_leaf_${i + 1}`, ivyLeafGeo, matLeaf);
      leaf.position.set(Math.cos(ang) * rSurf, yPos, Math.sin(ang) * rSurf);
      leaf.rotation.set(0.52 + (rand() - 0.5) * 0.18, -ang + Math.PI / 2, (rand() - 0.5) * 0.25);
      animGroup.add(leaf);

      if (i % 2 === 1) {
        const bud = makeMesh(`vine_blossom_bud_${i + 1}`, budGeo, matBlossom, false);
        bud.position.set(Math.cos(ang + 0.14) * (rSurf + 0.012 * S), yPos + 0.028 * S, Math.sin(ang + 0.14) * (rSurf + 0.012 * S));
        animGroup.add(bud);
      }
    }
    ivyLeafGeo.dispose();
    budGeo.dispose();
  }

  // 4. Cantilevered Scroll Arm(s) + Suspended Elven Lantern Assembly Builder
  const armDirs = L.isTwin ? [1, -1] : [1];
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const lanternGroupsForCollider = [];

  for (const dirZ of armDirs) {
    const suffix = dirZ > 0 ? 'front' : 'rear';

    // Graceful Curved Scroll Arm (embedded inside post shaft)
    const armPts = [
      [0, L.armBaseY, -0.02 * S * dirZ],
      [0, L.armBaseY + 0.14 * S, 0.12 * S * dirZ],
      [0, L.armPeakY + 0.04 * S, 0.30 * S * dirZ],
      [0, L.armPeakY, 0.46 * S * dirZ],
      [0, L.hookY + 0.04 * S, L.armReach * dirZ],
      [0, L.hookY, L.armReach * dirZ]
    ];
    const armRadii = [0.026 * S, 0.024 * S, 0.021 * S, 0.019 * S, 0.016 * S, 0.014 * S];
    const armGeo = makeTaperedTube(armPts, armRadii, 18, 8);
    const armMesh = markNamedPart(makeMesh(`scroll_arm_${suffix}`, armGeo, matMetal));
    animGroup.add(armMesh);
    armGeo.dispose();

    // Decorative S-Scroll Under-Brace
    const bracePts = [
      [0, L.armBaseY - 0.32 * S, 0.01 * S * dirZ],
      [0, L.armBaseY - 0.24 * S, 0.16 * S * dirZ],
      [0, L.armBaseY - 0.04 * S, 0.20 * S * dirZ],
      [0, L.armPeakY - 0.06 * S, 0.34 * S * dirZ]
    ];
    const braceGeo = makeTaperedTube(bracePts, [0.016 * S, 0.014 * S, 0.013 * S, 0.012 * S], 14, 8);
    const braceMesh = makeMesh(`scroll_brace_${suffix}`, braceGeo, matTrim);
    animGroup.add(braceMesh);
    braceGeo.dispose();

    // Decorative Filigree Curl on Upper Scroll
    const curlPts = [
      [0, L.armPeakY + 0.01 * S, 0.24 * S * dirZ],
      [0, L.armPeakY + 0.12 * S, 0.18 * S * dirZ],
      [0, L.armPeakY + 0.13 * S, 0.10 * S * dirZ],
      [0, L.armPeakY + 0.06 * S, 0.11 * S * dirZ]
    ];
    const curlGeo = makeTaperedTube(curlPts, [0.012 * S, 0.010 * S, 0.009 * S, 0.007 * S], 12, 7);
    const curlMesh = makeMesh(`scroll_curl_${suffix}`, curlGeo, matTrim);
    animGroup.add(curlMesh);
    curlGeo.dispose();

    // Chunky 1.5x Rivet Accent at Arm-Post Junction
    for (const sx of [-1, 1]) {
      const rv = makeMesh(`arm_rivet_${suffix}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
      rv.position.set(sx * 0.032 * S, L.armBaseY, 0.04 * S * dirZ);
      animGroup.add(rv);
    }

    // Zeroed Lantern Swing Pivot at Hook Tip
    const pivotName = dirZ > 0 ? 'lantern_pivot' : 'lantern_rear_pivot';
    const lanternPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [0, L.hookY, L.armReach * dirZ], {
      role: 'lantern_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 18], z: [-18, 18] },
      idleMotion: { swayAmpDeg: 3.2, swayHz: 0.45 }
    }));
    lanternGroupsForCollider.push(lanternPivot);

    // Suspension Chain Bridge & Bail Rings (Solid Mechanical Connection)
    const chainRod = makeStrutBetween(
      `lantern_chain_rod_${suffix}`,
      [0, 0.01 * S, 0],
      [0, -L.chainLen - 0.02 * S, 0],
      0.009 * S,
      matTrim,
      { embed: 0.01 * S, radialSeg: 7, parent: lanternPivot }
    );
    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 8, 12);
    const topRing = makeMesh(`lantern_hook_ring_${suffix}`, ringGeo, matTrim);
    topRing.position.set(0, -0.02 * S, 0);
    lanternPivot.add(topRing);

    const midChainRing = makeMesh(`lantern_mid_ring_${suffix}`, ringGeo, matMetal);
    midChainRing.rotation.y = Math.PI / 2;
    midChainRing.position.set(0, -L.chainLen * 0.55, 0);
    lanternPivot.add(midChainRing);
    ringGeo.dispose();

    // Flared Hexagonal Elven Lantern Roof Canopy
    const roofTopY = -L.chainLen;
    const roofBotY = roofTopY - 0.14 * S;
    const roofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, roofTopY + 0.03 * S],
      [0.028 * S, roofTopY + 0.01 * S],
      [0.068 * S, roofTopY - 0.04 * S],
      [L.rCanopy * 0.72, roofTopY - 0.10 * S],
      [L.rCanopy, roofBotY + 0.012 * S],
      [L.rCanopy * 0.92, roofBotY],
      [0, roofBotY]
    ], 6));
    const roofMesh = markNamedPart(makeMesh(`lantern_roof_${suffix}`, roofGeo, matMetal));
    lanternPivot.add(roofMesh);
    roofGeo.dispose();

    // Roof Crown Trim Collar
    const crownTrim = makeMesh(
      `lantern_roof_collar_${suffix}`,
      bakeConvexEdgeHighlight(makeLatheProfile([
        [0, roofBotY - 0.022 * S],
        [L.rCage * 1.08, roofBotY - 0.022 * S],
        [L.rCage * 1.14, roofBotY],
        [0, roofBotY]
      ], 6)),
      matTrim
    );
    lanternPivot.add(crownTrim);

    // Lower Lantern Base Bowl & Teardrop Finial
    const cageBotY = roofBotY - L.lanternBodyH;
    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, cageBotY - 0.13 * S],
      [0.018 * S, cageBotY - 0.08 * S],
      [0.052 * S, cageBotY - 0.05 * S],
      [L.rCage * 0.96, cageBotY - 0.02 * S],
      [L.rCage * 1.08, cageBotY + 0.018 * S],
      [0, cageBotY + 0.018 * S]
    ], 6));
    const dishMesh = markNamedPart(makeMesh(`lantern_base_dish_${suffix}`, dishGeo, matMetal));
    lanternPivot.add(dishMesh);
    dishGeo.dispose();

    // 6 Slender Corner Cage Mullions Bridging Roof to Base Dish
    for (let m = 0; m < 6; m++) {
      const ang = (m * Math.PI) / 3;
      const topX = Math.cos(ang) * (L.rCage * 0.98);
      const topZ = Math.sin(ang) * (L.rCage * 0.98);
      const botX = Math.cos(ang) * (L.rCage * 0.86);
      const botZ = Math.sin(ang) * (L.rCage * 0.86);
      makeStrutBetween(
        `lantern_mullion_${suffix}_${m + 1}`,
        [topX, roofBotY, topZ],
        [botX, cageBotY, botZ],
        [0.010 * S, 0.008 * S],
        matTrim,
        { embed: 0.016 * S, radialSeg: 6, parent: lanternPivot }
      );
    }

    // Recessed Closed Hexagonal Frosted Glass Chamber
    const glassGeo = makeLatheProfile([
      [0, cageBotY + 0.015 * S],
      [L.rGlass * 0.84, cageBotY + 0.015 * S],
      [L.rGlass, roofBotY - 0.022 * S],
      [0, roofBotY - 0.022 * S]
    ], 6);
    const glassMesh = markNamedPart(makeMesh(`lantern_glass_${suffix}`, glassGeo, matGlass, false));
    glassMesh.renderOrder = 4;
    lanternPivot.add(glassMesh);
    glassGeo.dispose();

    // Glowing Elven Starlight Crystal Core inside Zeroed core_pivot
    const coreY = (roofBotY + cageBotY) * 0.5;
    const corePivotName = dirZ > 0 ? 'core_pivot' : 'core_rear_pivot';
    const corePivot = markNamedPart(mountPivotAtLocal(corePivotName, lanternPivot, [0, coreY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.85 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal, 0)));
    crystalGeo.scale(0.82, 1.55, 0.82);
    const crystalMesh = markNamedPart(makeMesh(`starlight_crystal_${suffix}`, crystalGeo, matCrystal, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const coreHalo = makeMesh(
      `crystal_filigree_ring_${suffix}`,
      new THREE.TorusGeometry(L.rCrystal * 1.18, 0.006 * S, 6, 16),
      matTrim,
      false
    );
    coreHalo.rotation.x = Math.PI / 2;
    coreHalo.userData.allowFloat = true;
    corePivot.add(coreHalo);

    if (dirZ > 0) {
      addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_trail']
      });
    }
    void chainRod;
  }
  rivetGeo.dispose();

  // Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('base_slot', animGroup, [0, L.plinthH1, L.rPlinthBot * 0.72], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthBot, plinthMid, postShaft, crownSpire], {
    name: 'col_lantern_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (lanternGroupsForCollider.length > 0) {
    addAutoCollider(lanternGroupsForCollider, {
      name: 'col_lantern_head',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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