// Asset: hanging_dried_herbs_rack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Wall-mounted apothecary timber rack with forged iron bar, brass S-hooks, sculpted dried herb bundles,
// and optional upper display ledge with corked glass jars, mortar, and brass candle lantern.

export const meta = {
  id: 'hanging_dried_herbs_rack',
  name: 'Hanging Dried Herbs Rack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'crafting_station', 'customizable_colorway', 'night_glow'],
  sceneTags: ['apothecary', 'herbs', 'drying_rack', 'crafting', 'cottage', 'alchemy', 'kitchen', 'wall_prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the rack shelf or crest for stacking small jars or candles',
    shelf_slot_1: 'Left display spot on the upper shelf for small herb bottles or pickups',
    shelf_slot_2: 'Center display spot on the upper shelf for small tools or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'apothecary_oak',
      options: ['apothecary_oak', 'cottage_sage', 'witchwood_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.28,
      step: 0.04
    },
    bundleCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasUpperShelf: {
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
      label: 'Apothecary Oak Rack',
      values: {
        colorway: 'apothecary_oak',
        accentColor: '',
        rackWidth: 0.96,
        bundleCount: 5,
        hasUpperShelf: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Kitchen Herb Bar',
      values: {
        colorway: 'cottage_sage',
        accentColor: '',
        rackWidth: 0.72,
        bundleCount: 3,
        hasUpperShelf: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Herbalist Display',
      values: {
        colorway: 'apothecary_oak',
        accentColor: '#FF9E2C',
        rackWidth: 1.24,
        bundleCount: 7,
        hasUpperShelf: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Moonlit Witchwood Rack',
      values: {
        colorway: 'witchwood_ebony',
        accentColor: '#00E5FF',
        rackWidth: 1.04,
        bundleCount: 5,
        hasUpperShelf: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Open Drying Rail',
      values: {
        colorway: 'cottage_sage',
        accentColor: '#FF9E2C',
        rackWidth: 1.16,
        bundleCount: 6,
        hasUpperShelf: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'apothecary_mortar_pestle',
    'alchemist_herb_cabinet',
    'hanging_copper_cauldron',
    'botanical_potion_shelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['apothecary_oak', 'cottage_sage', 'witchwood_ebony'], 'apothecary_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.72, 1.28, 0.96);
  const bundleCount = clampInt(options.bundleCount, 3, 7, 5);
  const hasUpperShelf = options.hasUpperShelf !== undefined ? Boolean(options.hasUpperShelf) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, bundleCount, hasUpperShelf, nightMode, scale: scaleVal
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
    apothecary_oak: {
      wood: '#946239',
      woodDark: '#684122',
      iron: '#3B424D',
      brass: '#D4A24C',
      twine: '#C9AE82',
      herbSage: '#5E7C4E',
      herbOlive: '#3D5B3A',
      blossom: '#8E62B0',
      goldHerb: '#D9A648',
      cork: '#B0855B',
      mortar: '#8E8B82',
      glow: '#FF9E2C'
    },
    cottage_sage: {
      wood: '#A79E87',
      woodDark: '#6E7C68',
      iron: '#454C56',
      brass: '#CCA052',
      twine: '#D6C3A0',
      herbSage: '#6A8F59',
      herbOlive: '#436947',
      blossom: '#C86D84',
      goldHerb: '#E4B856',
      cork: '#BA9064',
      mortar: '#D2C8B8',
      glow: '#FFB347'
    },
    witchwood_ebony: {
      wood: '#4B3A36',
      woodDark: '#2E2324',
      iron: '#2E343E',
      brass: '#B89550',
      twine: '#9C8A70',
      herbSage: '#486852',
      herbOlive: '#2D483E',
      blossom: '#7E54B8',
      goldHerb: '#C88D3E',
      cork: '#8E6A4B',
      mortar: '#545A66',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.apothecary_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const boardH = 0.21 * S;
  const boardD = 0.036 * S;
  const cleatD = 0.012 * S;
  const boardZ = cleatD + boardD * 0.5;
  const boardY = 0.58 * S;
  const shelfW = rackW + 0.044 * S;
  const shelfH = 0.028 * S;
  const shelfD = 0.156 * S;
  const shelfY = boardY + boardH * 0.5 + shelfH * 0.5;
  const shelfZ = cleatD + shelfD * 0.5;
  const bracketX = rackW * 0.41;
  const railY = boardY - 0.022 * S;
  const railZ = cleatD + boardD + 0.128 * S;
  const barLen = rackW + 0.08 * S;
  const rBar = 0.011 * S;
  const rHook = 0.0042 * S;
  const bundleSpanW = rackW * 0.74;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rackW, boardH, boardD, cleatD, boardZ, boardY,
    shelfW, shelfH, shelfD, shelfY, shelfZ,
    bracketX, railY, railZ, barLen, rBar, rHook,
    bundleSpanW, bundleCount, hasUpperShelf
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.70, metalness: 0.04, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTwine = makeMat('mat_rack_twine', 'cloth_accent', {
    color: pal.twine, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
  });
  const matHerbSage = makeMat('mat_herb_sage', 'primary_surface', {
    color: pal.herbSage, roughness: 0.84, metalness: 0.02, microKind: 'bark'
  });
  const matHerbOlive = makeMat('mat_herb_olive', 'primary_surface', {
    color: pal.herbOlive, roughness: 0.86, metalness: 0.02, microKind: 'bark'
  });
  const matHerbBlossom = makeMat('mat_herb_blossom', 'cloth_accent', {
    color: pal.blossom, roughness: 0.76, metalness: 0.02
  });
  const matHerbGold = makeMat('mat_herb_gold', 'secondary_trim', {
    color: pal.goldHerb, roughness: 0.80, metalness: 0.02
  });
  const matCork = makeMat('mat_jar_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.88, metalness: 0.01, microKind: 'cork'
  });
  const matMortar = makeMat('mat_mortar_stone', 'stone_mineral', {
    color: pal.mortar, roughness: 0.86, metalness: 0.02, microKind: 'stone'
  });
  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: '#CBE7F2',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.apothecary_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_twine) matByName.mat_rack_twine.color.set(p.twine);
    if (matByName.mat_herb_sage) matByName.mat_herb_sage.color.set(p.herbSage);
    if (matByName.mat_herb_olive) matByName.mat_herb_olive.color.set(p.herbOlive);
    if (matByName.mat_herb_blossom) matByName.mat_herb_blossom.color.set(p.blossom);
    if (matByName.mat_herb_gold) matByName.mat_herb_gold.color.set(p.goldHerb);
    if (matByName.mat_jar_cork) matByName.mat_jar_cork.color.set(p.cork);
    if (matByName.mat_mortar_stone) matByName.mat_mortar_stone.color.set(p.mortar);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  // --- Primary: Sculpted Wall Backboard, Rear Cleat & Decorative Trim ---
  const halfBW = L.rackW * 0.5;
  const halfBH = L.boardH * 0.5;
  const crestH = L.hasUpperShelf ? 0 : 0.036 * S;
  const boardProfile = [
    [-halfBW, -halfBH + 0.014 * S],
    [-halfBW + 0.018 * S, -halfBH],
    [halfBW - 0.018 * S, -halfBH],
    [halfBW, -halfBH + 0.014 * S],
    [halfBW, halfBH - 0.014 * S],
    [halfBW - 0.022 * S, halfBH],
    [halfBW * 0.34, halfBH + crestH * 0.45],
    [0, halfBH + crestH],
    [-halfBW * 0.34, halfBH + crestH * 0.45],
    [-halfBW + 0.022 * S, halfBH],
    [-halfBW, halfBH - 0.014 * S]
  ];
  const boardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boardProfile, L.boardD, 0.008 * S, {
    axis: 'z',
    cornerRadius: 0.010 * S,
    bevelSegments: 2
  }));
  const boardMesh = markNamedPart(makeMesh('rack_backboard', boardGeo, matWood));
  boardMesh.position.set(0, L.boardY, L.boardZ);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const trimRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - 0.06 * S, 0.016 * S, 0.012 * S, 0.004 * S, 2, smoothness));
  for (const [tTag, ty] of [['top', L.boardY + halfBH - 0.022 * S], ['bot', L.boardY - halfBH + 0.022 * S]]) {
    const trim = makeMesh(`rack_front_trim_${tTag}`, trimRailGeo, matWoodDark);
    trim.position.set(0, ty, L.cleatD + L.boardD + 0.004 * S);
    animGroup.add(trim);
  }
  trimRailGeo.dispose();

  // Rear French cleat & brass keyhole wall hangers (for finished back_34 view)
  const cleatGeo = makeRoundedBox(L.rackW * 0.80, 0.044 * S, L.cleatD + 0.006 * S, 0.004 * S, 1, 2.8);
  const cleatMesh = markNamedPart(makeMesh('rack_rear_cleat', cleatGeo, matWoodDark));
  cleatMesh.position.set(0, L.boardY + 0.032 * S, (L.cleatD + 0.006 * S) * 0.5);
  animGroup.add(cleatMesh);
  cleatGeo.dispose();

  const hangerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  for (const [hTag, sx] of [['l', 1], ['r', -1]]) {
    const hanger = makeMesh(`rack_rear_hanger_${hTag}`, hangerGeo, matBrass);
    hanger.position.set(sx * (L.rackW * 0.34), L.boardY + 0.032 * S, 0.004 * S);
    animGroup.add(hanger);
  }
  hangerGeo.dispose();

  // Front corner brass bolts (1.5x chunky vinyl hardware)
  const boltGeo = new THREE.SphereGeometry(0.010 * S, lodSeg(10, 6), lodSeg(8, 6));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`rack_corner_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
      bolt.scale.set(1, 1, 0.65);
      bolt.position.set(sx * (halfBW - 0.036 * S), L.boardY + sy * (halfBH - 0.032 * S), L.cleatD + L.boardD + 0.006 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // Front engraved brass/wood apothecary nameplate decal
  const matPlaqueDecal = makeCanvasDecal('mat_herb_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2616';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#9C7430';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F2D388';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HERBARIUM', w * 0.5, h * 0.52, w - 64);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.32 });

  const plaqueBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.072 * S, 0.014 * S, 0.004 * S, 1, 3.0));
  const plaqueBase = markNamedPart(makeMesh('rack_nameplate_base', plaqueBaseGeo, matBrass));
  plaqueBase.position.set(0, L.boardY + 0.022 * S, L.cleatD + L.boardD + 0.005 * S);
  animGroup.add(plaqueBase);
  plaqueBaseGeo.dispose();

  mountSurfaceDecal('rack_nameplate_decal', plaqueBase, matPlaqueDecal, [0.215 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Secondary: Forged Iron Scrolled Brackets & Horizontal Drying Bar ---
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.132 * S, 0.016 * S, 0.005 * S, 1, 3.0));
  const ringGeo = new THREE.TorusGeometry(L.rBar + 0.008 * S, 0.0065 * S, lodSeg(8, 6), lodSeg(14, 8));
  const scrollPts = [
    [0, -0.048 * S, 0.002 * S],
    [0, -0.042 * S, 0.055 * S],
    [0, -0.012 * S, 0.098 * S],
    [0, 0.002 * S, 0.128 * S]
  ];
  const scrollGeo = makeTaperedTube(scrollPts, [0.009 * S, 0.0085 * S, 0.008 * S, 0.0085 * S], lodSeg(14, 8), lodSeg(8, 6), {
    profile: 'rect',
    aspect: 1.25,
    capEnds: true
  });
  const bracePts = [
    [0, 0.038 * S, 0.002 * S],
    [0, 0.032 * S, 0.064 * S],
    [0, 0.006 * S, 0.122 * S]
  ];
  const braceGeo = makeTaperedTube(bracePts, [0.0075 * S, 0.007 * S, 0.0075 * S], lodSeg(12, 8), lodSeg(8, 6), {
    profile: 'rect',
    capEnds: true
  });

  for (const [bTag, sx] of [['l', 1], ['r', -1]]) {
    const bx = sx * L.bracketX;
    const flange = markNamedPart(makeMesh(`iron_bracket_flange_${bTag}`, flangeGeo, matIron));
    flange.position.set(bx, L.railY, L.cleatD + L.boardD + 0.002 * S);
    animGroup.add(flange);

    const scroll = makeMesh(`iron_bracket_scroll_${bTag}`, scrollGeo, matIron);
    scroll.position.set(bx, L.railY, L.cleatD + L.boardD);
    animGroup.add(scroll);

    const brace = makeMesh(`iron_bracket_brace_${bTag}`, braceGeo, matIron);
    brace.position.set(bx, L.railY, L.cleatD + L.boardD);
    animGroup.add(brace);

    const collar = makeMesh(`iron_bracket_collar_${bTag}`, ringGeo, matIron);
    collar.rotation.y = Math.PI / 2;
    collar.position.set(bx, L.railY, L.railZ);
    animGroup.add(collar);
  }
  flangeGeo.dispose();
  scrollGeo.dispose();
  braceGeo.dispose();
  ringGeo.dispose();

  // Horizontal forged iron drying bar + turned acorn finials
  const barProfile = [
    [0, -L.barLen * 0.5],
    [L.rBar, -L.barLen * 0.5],
    [L.rBar, L.barLen * 0.5],
    [0, L.barLen * 0.5]
  ];
  const barGeo = makeLatheProfile(barProfile, lodSeg(14, 8));
  const barMesh = markNamedPart(makeMesh('iron_drying_bar', barGeo, matIron));
  barMesh.rotation.z = -Math.PI / 2;
  barMesh.position.set(0, L.railY, L.railZ);
  animGroup.add(barMesh);
  barGeo.dispose();

  const finialProfile = [
    [0, 0],
    [L.rBar * 1.15, 0.002 * S],
    [L.rBar * 1.55, 0.012 * S],
    [L.rBar * 1.35, 0.024 * S],
    [L.rBar * 1.85, 0.036 * S],
    [L.rBar * 1.40, 0.052 * S],
    [0, 0.062 * S]
  ];
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile(finialProfile, lodSeg(12, 8)));
  for (const [fTag, sx] of [['l', 1], ['r', -1]]) {
    const finial = makeMesh(`iron_bar_finial_${fTag}`, finialGeo, matBrass);
    finial.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    finial.position.set(sx * (L.barLen * 0.5 - 0.004 * S), L.railY, L.railZ);
    animGroup.add(finial);
  }
  finialGeo.dispose();

  // --- Hanging Herbs Sway Pivot (Zeroed Rest Pose) ---
  const herbBarPivot = markNamedPart(mountPivotAtLocal('herb_bar_pivot', animGroup, [0, L.railY, L.railZ], {
    role: 'hanging_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-12, 12] },
    idleMotion: { swayAmpDeg: 2.2, swayHz: 0.45 }
  }));

  // Reusable S-hook & twine loop geometries
  const sHookPts = [
    [0, 0.012 * S, -0.014 * S],
    [0, 0.018 * S, 0.002 * S],
    [0, 0.004 * S, 0.014 * S],
    [0, -0.018 * S, -0.006 * S],
    [0, -0.042 * S, 0.004 * S],
    [0, -0.052 * S, -0.009 * S]
  ];
  const sHookGeo = makeTaperedTube(sHookPts, L.rHook, lodSeg(14, 8), lodSeg(7, 5), { capEnds: true });
  const twineLoopGeo = new THREE.TorusGeometry(0.016 * S, 0.0036 * S, lodSeg(6, 5), lodSeg(12, 8));
  const tieCollarGeo = new THREE.TorusGeometry(0.019 * S, 0.0062 * S, lodSeg(8, 6), lodSeg(12, 8));
  const tagGeo = makeRoundedBox(0.028 * S, 0.040 * S, 0.003 * S, 0.002 * S, 1, 2.4);

  const herbSpecies = ['lavender', 'rosemary', 'chamomile', 'sage', 'marigold', 'thyme', 'lavender'];

  for (let i = 0; i < L.bundleCount; i++) {
    const t = L.bundleCount > 1 ? i / (L.bundleCount - 1) : 0.5;
    const bx = (t - 0.5) * L.bundleSpanW;
    const species = herbSpecies[i % herbSpecies.length];
    const lenScale = 0.88 + ((i * 37) % 10) * 0.028;
    const bundleLen = 0.30 * S * lenScale;
    const rBundle = 0.042 * S * (0.92 + ((i * 19) % 5) * 0.04);

    const hook = makeMesh(`herb_shook_${i + 1}`, sHookGeo, matBrass);
    hook.position.set(bx, 0, 0);
    herbBarPivot.add(hook);

    const twineLoop = makeMesh(`herb_twine_loop_${i + 1}`, twineLoopGeo, matTwine);
    twineLoop.position.set(bx, -0.062 * S, 0);
    herbBarPivot.add(twineLoop);

    const tieY = -0.088 * S;
    const tieWrap = markNamedPart(makeMesh(`herb_bundle_tie_${i + 1}`, tieCollarGeo, matTwine));
    tieWrap.rotation.x = Math.PI / 2;
    tieWrap.position.set(bx, tieY, 0);
    herbBarPivot.add(tieWrap);

    const tieWrap2 = makeMesh(`herb_bundle_tie_low_${i + 1}`, tieCollarGeo, matTwine);
    tieWrap2.rotation.x = Math.PI / 2;
    tieWrap2.position.set(bx, tieY - 0.011 * S, 0);
    herbBarPivot.add(tieWrap2);

    // Splayed cut stems above the twine tie
    const stemMat = (i % 2 === 0) ? matHerbOlive : matWoodDark;
    for (let sIdx = 0; sIdx < 3; sIdx++) {
      const ang = (sIdx / 3) * Math.PI * 2 + i * 0.8;
      const sRad = 0.012 * S;
      const stemGeo = makeTaperedTube([
        [0, -0.014 * S, 0],
        [Math.cos(ang) * sRad * 0.4, 0.018 * S, Math.sin(ang) * sRad * 0.4],
        [Math.cos(ang) * sRad, 0.042 * S, Math.sin(ang) * sRad]
      ], [0.0052 * S, 0.0044 * S, 0.0036 * S], lodSeg(6, 5), lodSeg(6, 5), { capEnds: true });
      const stem = makeMesh(`herb_stem_${i + 1}_${sIdx + 1}`, stemGeo, stemMat);
      stem.position.set(bx, tieY, 0);
      herbBarPivot.add(stem);
      stemGeo.dispose();
    }

    // Core hanging herb foliage body (tapered organic upside-down bouquet)
    const leafMat = (species === 'sage' || species === 'rosemary') ? matHerbSage : matHerbOlive;
    const accentMat = (species === 'lavender')
      ? matHerbBlossom
      : (species === 'chamomile' || species === 'marigold')
        ? matHerbGold
        : matHerbSage;

    const coreGeo = makeSmoothBlob(rBundle, {
      wSeg: lodSeg(10, 6),
      hSeg: lodSeg(8, 6),
      amp: 0.14,
      freq: 3.4,
      scaleX: 0.92,
      scaleY: (bundleLen * 0.46) / rBundle,
      scaleZ: 0.88,
      seed: 11 + i * 13
    });
    const coreMesh = markNamedPart(makeMesh(`herb_bundle_${i + 1}`, coreGeo, leafMat));
    coreMesh.position.set(bx, tieY - bundleLen * 0.44, 0);
    coreMesh.rotation.set((rand() - 0.5) * 0.08, i * 0.9, (rand() - 0.5) * 0.09);
    herbBarPivot.add(coreMesh);
    coreGeo.dispose();

    // Sculpted hanging sprigs & botanical blossom tips radiating around the bundle
    const sprigCount = 4;
    for (let k = 0; k < sprigCount; k++) {
      const a = (k / sprigCount) * Math.PI * 2 + i * 0.65;
      const spread = rBundle * (0.62 + (k % 2) * 0.24);
      const sprigLen = bundleLen * (0.72 + (k % 2) * 0.22);
      const tipMat = (k % 2 === 0) ? accentMat : leafMat;

      const sprigGeo = makeSmoothBlob(rBundle * 0.46, {
        wSeg: lodSeg(8, 6),
        hSeg: lodSeg(6, 5),
        amp: 0.16,
        freq: 3.8,
        scaleX: 0.72,
        scaleY: 1.95,
        scaleZ: 0.72,
        seed: 41 + i * 17 + k * 7
      });
      const sprig = makeMesh(`herb_sprig_${i + 1}_${k + 1}`, sprigGeo, tipMat);
      sprig.position.set(
        bx + Math.cos(a) * spread * 0.72,
        tieY - sprigLen * 0.64,
        Math.sin(a) * spread * 0.68
      );
      sprig.rotation.set(Math.sin(a) * 0.18, a, -Math.cos(a) * 0.18);
      herbBarPivot.add(sprig);
      sprigGeo.dispose();
    }

    // Small parchment botanical label tag on alternating bundles
    if (i % 2 === 0) {
      const tag = makeMesh(`herb_tag_${i + 1}`, tagGeo, matTwine);
      tag.position.set(bx + 0.016 * S, tieY - 0.032 * S, 0.022 * S);
      tag.rotation.set(-0.18, 0.22, -0.14);
      herbBarPivot.add(tag);
    }
  }
  sHookGeo.dispose();
  twineLoopGeo.dispose();
  tieCollarGeo.dispose();
  tagGeo.dispose();

  // --- Optional Upper Apothecary Display Shelf & Curated Props ---
  if (L.hasUpperShelf) {
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfH, L.shelfD, 0.007 * S, 2, smoothness));
    const shelfMesh = markNamedPart(makeMesh('rack_upper_shelf', shelfGeo, matWood));
    shelfMesh.position.set(0, L.shelfY, L.shelfZ);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    const corbelPts = [
      [0, 0],
      [0.092 * S, 0],
      [0.078 * S, -0.024 * S],
      [0.036 * S, -0.056 * S],
      [0.018 * S, -0.095 * S],
      [0, -0.095 * S]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.026 * S, 0.004 * S, {
      axis: 'x',
      cornerRadius: 0.005 * S,
      bevelSegments: 1
    }));
    for (const [cTag, sx] of [['l', 1], ['r', -1]]) {
      const corbel = makeMesh(`shelf_corbel_${cTag}`, corbelGeo, matWoodDark);
      corbel.position.set(sx * (L.rackW * 0.36), L.shelfY - L.shelfH * 0.42, L.cleatD + L.boardD - 0.004 * S);
      animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const shelfTopY = L.shelfY + L.shelfH * 0.5 - 0.004 * S;
    const propZ = L.cleatD + L.shelfD * 0.54;

    // Left Apothecary Corked Glass Jars (2 varied sizes, sum-of-radii spaced)
    const jarSpecs = [
      { tag: 'tall', x: -L.rackW * 0.34, rJar: 0.036 * S, hJar: 0.115 * S, fillMat: matHerbBlossom },
      { tag: 'short', x: -L.rackW * 0.21, rJar: 0.032 * S, hJar: 0.084 * S, fillMat: matHerbSage }
    ];
    for (const js of jarSpecs) {
      const jarProfile = [
        [0, 0],
        [js.rJar * 0.92, 0],
        [js.rJar, js.hJar * 0.14],
        [js.rJar, js.hJar * 0.72],
        [js.rJar * 0.62, js.hJar * 0.86],
        [js.rJar * 0.66, js.hJar],
        [0, js.hJar]
      ];
      const jarGeo = makeLatheProfile(jarProfile, lodSeg(14, 8));
      const jarMesh = markNamedPart(makeMesh(`apothecary_jar_${js.tag}`, jarGeo, matGlass, false));
      jarMesh.position.set(js.x, shelfTopY, propZ);
      animGroup.add(jarMesh);
      jarGeo.dispose();

      const fillProfile = [
        [0, 0.008 * S],
        [js.rJar * 0.78, 0.008 * S],
        [js.rJar * 0.80, js.hJar * 0.56],
        [0, js.hJar * 0.60]
      ];
      const fillGeo = makeLatheProfile(fillProfile, lodSeg(12, 8));
      const fillMesh = makeMesh(`apothecary_jar_fill_${js.tag}`, fillGeo, js.fillMat);
      fillMesh.position.set(js.x, shelfTopY, propZ);
      animGroup.add(fillMesh);
      fillGeo.dispose();

      const corkProfile = [
        [0, js.hJar * 0.84],
        [js.rJar * 0.48, js.hJar * 0.84],
        [js.rJar * 0.58, js.hJar * 1.12],
        [0, js.hJar * 1.14]
      ];
      const corkGeo = makeLatheProfile(corkProfile, lodSeg(10, 6));
      const corkMesh = makeMesh(`apothecary_jar_cork_${js.tag}`, corkGeo, matCork);
      corkMesh.position.set(js.x, shelfTopY, propZ);
      animGroup.add(corkMesh);
      corkGeo.dispose();
    }

    // Center-Left Stone Mortar & Pestle
    const mortarX = L.rackW * 0.02;
    const rMortar = 0.048 * S;
    const mortarProfile = [
      [0, 0],
      [rMortar * 0.68, 0],
      [rMortar * 0.96, 0.032 * S],
      [rMortar, 0.068 * S],
      [rMortar * 0.82, 0.072 * S],
      [rMortar * 0.68, 0.022 * S],
      [0, 0.020 * S]
    ];
    const mortarGeo = makeLatheProfile(mortarProfile, lodSeg(14, 8));
    const mortarMesh = markNamedPart(makeMesh('apothecary_mortar', mortarGeo, matMortar));
    mortarMesh.position.set(mortarX, shelfTopY, propZ);
    animGroup.add(mortarMesh);
    mortarGeo.dispose();

    const pestleGeo = makeTaperedTube([
      [0, 0.022 * S, 0],
      [0.018 * S, 0.064 * S, 0.008 * S],
      [0.036 * S, 0.104 * S, 0.014 * S]
    ], [0.014 * S, 0.010 * S, 0.012 * S], lodSeg(8, 6), lodSeg(8, 6), { capEnds: true });
    const pestleMesh = makeMesh('apothecary_pestle', pestleGeo, matMortar);
    pestleMesh.position.set(mortarX, shelfTopY, propZ);
    animGroup.add(pestleMesh);
    pestleGeo.dispose();

    // Right Hero Focal Accent: Brass Apothecary Candle Lantern (Day/Night Emissive)
    const lanternX = L.rackW * 0.31;
    const rLantern = 0.044 * S;
    const lanternBaseH = 0.022 * S;
    const lanternBodyH = 0.096 * S;

    const lBaseProfile = [
      [0, 0],
      [rLantern * 1.12, 0],
      [rLantern, lanternBaseH],
      [0, lanternBaseH]
    ];
    const lBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile(lBaseProfile, 8));
    const lBase = markNamedPart(makeMesh('brass_lantern_base', lBaseGeo, matBrass));
    lBase.position.set(lanternX, shelfTopY, propZ);
    animGroup.add(lBase);
    lBaseGeo.dispose();

    const lCapProfile = [
      [0, 0],
      [rLantern * 1.18, 0],
      [rLantern * 0.72, 0.034 * S],
      [rLantern * 0.34, 0.050 * S],
      [0, 0.056 * S]
    ];
    const lCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(lCapProfile, 8));
    const lCap = makeMesh('brass_lantern_cap', lCapGeo, matBrass);
    lCap.position.set(lanternX, shelfTopY + lanternBaseH + lanternBodyH, propZ);
    animGroup.add(lCap);
    lCapGeo.dispose();

    const lRing = makeMesh('brass_lantern_ring', new THREE.TorusGeometry(0.015 * S, 0.0038 * S, lodSeg(6, 5), lodSeg(12, 8)), matBrass);
    lRing.position.set(lanternX, shelfTopY + lanternBaseH + lanternBodyH + 0.062 * S, propZ);
    animGroup.add(lRing);

    for (let p = 0; p < 4; p++) {
      const ang = (p / 4) * Math.PI * 2 + Math.PI / 4;
      const px = lanternX + Math.cos(ang) * rLantern * 0.90;
      const pz = propZ + Math.sin(ang) * rLantern * 0.90;
      makeStrutBetween(
        `brass_lantern_strut_${p + 1}`,
        [px, shelfTopY + lanternBaseH - 0.004 * S, pz],
        [px, shelfTopY + lanternBaseH + lanternBodyH + 0.004 * S, pz],
        0.0042 * S,
        matBrass,
        { parent: animGroup, radialSeg: 6 }
      );
    }

    const lGlassProfile = [
      [0, 0],
      [rLantern * 0.78, 0],
      [rLantern * 0.78, lanternBodyH],
      [0, lanternBodyH]
    ];
    const lGlassGeo = makeLatheProfile(lGlassProfile, lodSeg(12, 8));
    const lGlass = makeMesh('brass_lantern_glass', lGlassGeo, matGlass, false);
    lGlass.position.set(lanternX, shelfTopY + lanternBaseH, propZ);
    animGroup.add(lGlass);
    lGlassGeo.dispose();

    const candleProfile = [
      [0, 0],
      [rLantern * 0.34, 0],
      [rLantern * 0.32, lanternBodyH * 0.46],
      [0, lanternBodyH * 0.48]
    ];
    const candleGeo = makeLatheProfile(candleProfile, lodSeg(10, 6));
    const candleMesh = makeMesh('lantern_candle_wax', candleGeo, matTwine);
    candleMesh.position.set(lanternX, shelfTopY + lanternBaseH, propZ);
    animGroup.add(candleMesh);
    candleGeo.dispose();

    const flameProfile = [
      [0, 0],
      [0.010 * S, 0.008 * S],
      [0.008 * S, 0.022 * S],
      [0, 0.036 * S]
    ];
    const flameGeo = makeLatheProfile(flameProfile, lodSeg(10, 6));
    const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
    flameMesh.position.set(lanternX, shelfTopY + lanternBaseH + lanternBodyH * 0.46, propZ);
    animGroup.add(flameMesh);
    flameGeo.dispose();
  } else {
    // Compact mode night affordance: glowing brass elixir charm suspended from right finial collar
    const charmX = L.bracketX + 0.032 * S;
    const charmCord = makeStrutBetween(
      'elixir_charm_cord',
      [charmX, L.railY, L.railZ],
      [charmX, L.railY - 0.048 * S, L.railZ],
      0.003 * S,
      matBrass,
      { parent: animGroup, radialSeg: 6 }
    );
    charmCord.castShadow = true;

    const vialProfile = [
      [0, 0],
      [0.018 * S, 0.010 * S],
      [0.020 * S, 0.026 * S],
      [0.010 * S, 0.042 * S],
      [0, 0.046 * S]
    ];
    const vialGeo = makeLatheProfile(vialProfile, lodSeg(10, 6));
    const vialMesh = markNamedPart(makeMesh('elixir_charm_glow', vialGeo, matGlow, false));
    vialMesh.position.set(charmX, L.railY - 0.092 * S, L.railZ);
    animGroup.add(vialMesh);
    vialGeo.dispose();
  }

  // --- Standard Sockets & Analytical Collider ---
  const topAnchorY = L.hasUpperShelf ? L.shelfY + L.shelfH * 0.5 : L.boardY + L.boardH * 0.5 + 0.036 * S;
  const topAnchorZ = L.hasUpperShelf ? L.shelfZ : L.boardZ;

  addSocket('top_stack', animGroup, [0, topAnchorY, topAnchorZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('shelf_slot_1', animGroup, [-L.rackW * 0.28, topAnchorY, topAnchorZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('shelf_slot_2', animGroup, [L.rackW * 0.14, topAnchorY, topAnchorZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_herb_rack_body',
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