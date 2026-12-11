// Asset: dungeon_gold_pile | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted multi-lobe dungeon treasure hoard with bullion bars, coin stacks, chalice, leather pouch, and jeweled crown.
// Rig: static_diorama (with optional core_pivot energy gem) | Align: bottom-only | Shading: hybrid

export const meta = {
  id: 'dungeon_gold_pile',
  name: 'Dungeon Gold Pile',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.82,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'loot_source', 'dungeon_landmark', 'customizable_colorway'],
  sceneTags: ['dungeon', 'gold', 'treasure', 'coins', 'hoard', 'prop', 'fantasy', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Summit of the treasure mound for placing a relic, potion, or crown artifact',
    slot_1: 'Front-left hoard flank for planting a hero sword, staff, or loot pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_hoard',
      options: ['royal_hoard', 'dragon_ember', 'cursed_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pileRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.55,
      max: 0.95,
      step: 0.05
    },
    moundHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.32,
      max: 0.68,
      step: 0.04
    },
    hasRelicCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFlagstoneBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Vault Hoard',
      values: { colorway: 'royal_hoard', accentColor: '', pileRadius: 0.72, moundHeight: 0.48, hasRelicCrown: true, hasFlagstoneBase: true, nightMode: false }
    },
    compact_min: {
      label: 'Small Scattered Stash',
      values: { colorway: 'cursed_crypt', accentColor: '', pileRadius: 0.55, moundHeight: 0.32, hasRelicCrown: false, hasFlagstoneBase: false, nightMode: false }
    },
    grand_max: {
      label: 'Dragon Mountain Hoard',
      values: { colorway: 'dragon_ember', accentColor: '', pileRadius: 0.95, moundHeight: 0.68, hasRelicCrown: true, hasFlagstoneBase: true, nightMode: false }
    },
    night_or_state: {
      label: 'Cursed Crypt Glow',
      values: { colorway: 'cursed_crypt', accentColor: '#00E5FF', pileRadius: 0.76, moundHeight: 0.52, hasRelicCrown: true, hasFlagstoneBase: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Bullion Plinth',
      values: { colorway: 'dragon_ember', accentColor: '#FF9E2C', pileRadius: 0.85, moundHeight: 0.40, hasRelicCrown: false, hasFlagstoneBase: true, nightMode: false }
    }
  },
  relatedAssets: [
    'stylized_treasure_chest',
    'dungeon_brazier_stand',
    'royal_jeweled_goblet',
    'ancient_dungeon_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_hoard', 'dragon_ember', 'cursed_crypt'], 'royal_hoard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pileRadius = clamp(options.pileRadius, 0.55, 0.95, 0.72);
  const moundHeight = clamp(options.moundHeight, 0.32, 0.68, 0.48);
  const hasRelicCrown = options.hasRelicCrown !== undefined ? Boolean(options.hasRelicCrown) : true;
  const hasFlagstoneBase = options.hasFlagstoneBase !== undefined ? Boolean(options.hasFlagstoneBase) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, pileRadius, moundHeight, hasRelicCrown, hasFlagstoneBase, nightMode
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
    royal_hoard: {
      gold: '#F2B83B',
      brass: '#D4A24C',
      silver: '#B8C4D0',
      stone: '#6B7380',
      cloth: '#8E2332',
      leather: '#6A4125',
      gem: '#FF3B6B'
    },
    dragon_ember: {
      gold: '#FFCA3A',
      brass: '#C4833E',
      silver: '#9DA8B4',
      stone: '#454B56',
      cloth: '#6E1E24',
      leather: '#52321E',
      gem: '#FF5E2B'
    },
    cursed_crypt: {
      gold: '#D9BC6A',
      brass: '#9E8C58',
      silver: '#9AA8B8',
      stone: '#525C66',
      cloth: '#342A54',
      leather: '#4B3A32',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_hoard;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = pileRadius / 0.72;
  const baseH = hasFlagstoneBase ? 0.056 * S : 0.0;
  const L = strictLayout({
    S,
    rPile: pileRadius,
    moundH: moundHeight,
    baseH,
    plinthR: pileRadius * 1.14,
    rCoin: 0.044 * S,
    coinThick: 0.013 * S,
    rStack: 0.046 * S,
    ingotL: 0.21 * S,
    ingotW: 0.095 * S,
    ingotH: 0.058 * S,
    rCrown: 0.115 * S,
    crownH: 0.11 * S,
    hasRelicCrown,
    hasFlagstoneBase
  });

  const matGold = makeMat('mat_hoard_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_hoard_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matSilver = makeMat('mat_hoard_silver', 'metal_hardware', {
    color: pal.silver, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matStone = makeMat('mat_hoard_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matCloth = makeMat('mat_hoard_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.80, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_hoard_leather', 'wood_natural', {
    color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
  });
  const matGem = makeMat('mat_hoard_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.38 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_hoard_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#B87E1E';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#FFE484';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#FFE899';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.68);
    ctx2d.lineTo(w * 0.28, h * 0.34);
    ctx2d.lineTo(w * 0.40, h * 0.52);
    ctx2d.lineTo(w * 0.50, h * 0.28);
    ctx2d.lineTo(w * 0.60, h * 0.52);
    ctx2d.lineTo(w * 0.72, h * 0.34);
    ctx2d.lineTo(w * 0.76, h * 0.68);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.28, metalness: 0.45 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_hoard;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_hoard_gold) matByName.mat_hoard_gold.color.set(p.gold);
    if (matByName.mat_hoard_brass) matByName.mat_hoard_brass.color.set(p.brass);
    if (matByName.mat_hoard_silver) matByName.mat_hoard_silver.color.set(p.silver);
    if (matByName.mat_hoard_stone) matByName.mat_hoard_stone.color.set(p.stone);
    if (matByName.mat_hoard_cloth) matByName.mat_hoard_cloth.color.set(p.cloth);
    if (matByName.mat_hoard_leather) matByName.mat_hoard_leather.color.set(p.leather);
    if (matByName.mat_hoard_gem) {
      matByName.mat_hoard_gem.color.set(gHex);
      setDayEmissive(matByName.mat_hoard_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_hoard_gem, gHex, 1.38);
    }
  });

  const evalMoundY = (x, z) => {
    const d = Math.hypot(x, z) / L.rPile;
    const u = Math.max(0, 1 - d * d);
    return L.baseH + L.moundH * Math.pow(u, 1.35);
  };

  if (L.hasFlagstoneBase) {
    const octPts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + Math.PI / 8;
      const rVar = L.plinthR * (i % 2 === 0 ? 1.0 : 0.95);
      octPts.push([Math.cos(a) * rVar, Math.sin(a) * rVar]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.baseH, 0.012 * S, {
      axis: 'y', cornerRadius: 0.035 * S, bevelSegments: 2
    }));
    const plinth = markNamedPart(makeMesh('hoard_flagstone_plinth', plinthGeo, matStone));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.baseH * 0.72, 0.24 * S, 0.016 * S, 2, 2.4));
    const slabConfigs = [
      [1, 0.72, 0.58, 0.35],
      [2, -0.76, 0.52, -0.42],
      [3, 0.68, -0.64, -0.28],
      [4, -0.66, -0.62, 0.46]
    ];
    for (const [si, sx, sz, ry] of slabConfigs) {
      const slab = makeMesh(`hoard_flagstone_slab_${si}`, slabGeo, matStone);
      slab.position.set(sx * L.rPile, L.baseH * 0.36, sz * L.rPile);
      slab.rotation.y = ry;
      animGroup.add(slab);
    }
    slabGeo.dispose();

    const runnerGeo = makeRoundedBox(L.rPile * 0.68, 0.014 * S, L.plinthR * 1.18, 0.006 * S, 2, 2.4);
    const runner = markNamedPart(makeMesh('hoard_velvet_runner', runnerGeo, matCloth));
    runner.position.set(0, L.baseH + 0.007 * S, L.plinthR * 0.34);
    animGroup.add(runner);
    runnerGeo.dispose();

    const runnerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPile * 0.70, 0.010 * S, 0.026 * S, 0.004 * S, 1, 2.5));
    const runnerTrim = makeMesh('hoard_runner_trim', runnerTrimGeo, matBrass);
    runnerTrim.position.set(0, L.baseH + 0.011 * S, L.plinthR * 0.90);
    animGroup.add(runnerTrim);
    runnerTrimGeo.dispose();
  }

  const moundProfile = [[0, L.baseH]];
  const moundSteps = 10;
  for (let i = 0; i <= moundSteps; i++) {
    const t = i / moundSteps;
    const r = L.rPile * (1 - t);
    const y = L.baseH + L.moundH * Math.pow(1 - (1 - t) * (1 - t), 1.35);
    moundProfile.push([r, y]);
  }
  const coreGeo = makeLatheProfile(moundProfile, 22);
  const moundCore = markNamedPart(makeMesh('hoard_mound_core', coreGeo, matGold));
  animGroup.add(moundCore);
  coreGeo.dispose();

  const lobeSpecs = [
    [1, 0.24, 0.16, 0.26, 1.18, 0.54, 0.96, 11, matGold],
    [2, -0.26, 0.14, 0.22, 1.08, 0.48, 1.06, 23, matBrass],
    [3, -0.06, 0.16, -0.28, 1.24, 0.56, 0.92, 37, matGold]
  ];
  for (const [li, lx, lyFrac, lz, sx, sy, sz, seedVal, mat] of lobeSpecs) {
    const rLobe = L.rPile * 0.38;
    const lobeGeo = makeSmoothBlob(rLobe, {
      wSeg: 14, hSeg: 10, amp: 0.10, freq: 3.4, scaleX: sx, scaleY: sy, scaleZ: sz, seed: seedVal
    });
    const lobe = makeMesh(`hoard_mound_lobe_${li}`, lobeGeo, mat);
    lobe.position.set(lx * L.rPile, L.baseH + L.moundH * lyFrac, lz * L.rPile);
    animGroup.add(lobe);
    lobeGeo.dispose();
  }

  const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ingotL, L.ingotH, L.ingotW, 0.010 * S, 2, 2.35, 0.78));
  const ingotSpecs = [
    [1, 0.44, 0.38, 0.32, 0.0, matGold],
    [2, 0.35, 0.48, 0.28, 0.0, matGold],
    [3, 0.39, 0.43, 0.30, L.ingotH * 0.92, matGold],
    [4, -0.46, -0.34, -0.62, 0.0, matSilver],
    [5, -0.38, -0.44, -0.56, 0.0, matBrass],
    [6, -0.42, -0.39, -0.59, L.ingotH * 0.92, matSilver]
  ];
  let heroIngot = null;
  for (const [ii, ix, iz, ry, yBoost, mat] of ingotSpecs) {
    const wx = ix * L.rPile;
    const wz = iz * L.rPile;
    const groundY = Math.max(L.baseH, evalMoundY(wx, wz) - 0.016 * S);
    const bar = makeMesh(`hoard_ingot_${ii}`, ingotGeo, mat);
    bar.position.set(wx, groundY + L.ingotH * 0.5 + yBoost, wz);
    bar.rotation.y = ry;
    animGroup.add(bar);
    if (ii === 3) heroIngot = markNamedPart(bar);
  }
  ingotGeo.dispose();

  if (heroIngot) {
    mountSurfaceDecal('hoard_ingot_crest', heroIngot, matCrestDecal, [L.ingotL * 0.62, L.ingotW * 0.56], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const buildCoinStackGeo = (count) => {
    const pts = [[0, 0]];
    const hStep = L.coinThick;
    for (let k = 0; k < count; k++) {
      const y0 = k * hStep;
      const yMid = y0 + hStep * 0.5;
      const y1 = (k + 1) * hStep;
      const rOuter = L.rStack * (1 - k * 0.015);
      pts.push([rOuter * 0.92, y0], [rOuter, yMid], [rOuter * 0.90, y1]);
    }
    pts.push([0, count * hStep]);
    return bakeConvexEdgeHighlight(makeLatheProfile(pts, 14));
  };

  const stackSpecs = [
    [1, 0.14, 0.64, 7, 0.05, -0.04, matGold],
    [2, 0.24, 0.58, 5, -0.04, 0.03, matBrass],
    [3, -0.22, 0.66, 6, 0.03, 0.05, matSilver],
    [4, 0.62, -0.18, 8, -0.05, -0.03, matGold],
    [5, -0.60, 0.16, 5, 0.04, -0.05, matGold],
    [6, 0.12, -0.66, 7, -0.03, 0.04, matBrass],
    [7, -0.14, -0.58, 4, 0.05, 0.02, matSilver]
  ];
  for (const [si, sx, sz, cnt, rx, rz, mat] of stackSpecs) {
    const wx = sx * L.rPile;
    const wz = sz * L.rPile;
    const stackGeo = buildCoinStackGeo(cnt);
    const stack = makeMesh(`hoard_coin_stack_${si}`, stackGeo, mat);
    const yBase = Math.max(L.baseH, evalMoundY(wx, wz) - 0.018 * S);
    const lift = L.rStack * Math.sin(Math.hypot(rx, rz));
    stack.position.set(wx, yBase + lift, wz);
    stack.rotation.set(rx, rand() * Math.PI, rz);
    animGroup.add(stack);
    stackGeo.dispose();
  }

  const looseCoinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rCoin * 0.92, 0], [L.rCoin, L.coinThick * 0.45],
    [L.rCoin * 0.94, L.coinThick], [L.rCoin * 0.72, L.coinThick * 0.78], [0, L.coinThick * 0.78]
  ], 12));
  const looseSpecs = [
    [1, 0.04, 0.88, matGold],
    [2, -0.16, 0.86, matBrass],
    [3, 0.34, 0.80, matGold],
    [4, -0.44, 0.74, matSilver],
    [5, 0.76, 0.24, matGold],
    [6, -0.78, -0.18, matBrass],
    [7, 0.32, -0.82, matGold],
    [8, -0.28, -0.80, matSilver]
  ];
  for (const [ci, cx, cz, mat] of looseSpecs) {
    const coin = makeMesh(`hoard_loose_coin_${ci}`, looseCoinGeo, mat);
    coin.position.set(cx * L.rPile, L.baseH, cz * L.rPile);
    coin.rotation.y = ci * 0.9;
    animGroup.add(coin);
  }
  looseCoinGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));
  const gemSpecs = [
    [1, 0.22, 0.34, 0.95],
    [2, -0.28, 0.28, 1.08],
    [3, 0.36, -0.24, 0.88],
    [4, -0.18, -0.36, 1.02],
    [5, 0.04, 0.46, 0.84],
    [6, -0.44, 0.02, 0.90]
  ];
  for (const [gi, gx, gz, gs] of gemSpecs) {
    const wx = gx * L.rPile;
    const wz = gz * L.rPile;
    const gem = makeMesh(`hoard_gem_${gi}`, gemGeo, matGem, false);
    gem.position.set(wx, evalMoundY(wx, wz) + 0.010 * S, wz);
    gem.rotation.set(0.45 * gi, 0.8 * gi, 0.25 * gi);
    gem.scale.set(gs, gs * 1.18, gs);
    animGroup.add(gem);
  }
  gemGeo.dispose();

  if (L.hasRelicCrown) {
    const crownGroup = makeOffsetGroup(animGroup, 'hoard_crown_cluster', {
      pos: [0.02 * S, L.baseH + L.moundH - 0.022 * S, -0.02 * S],
      rot: [0.14, 0.28, -0.16]
    });

    const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rCrown * 0.86, 0], [L.rCrown * 0.94, L.crownH * 0.16],
      [L.rCrown * 1.06, L.crownH * 0.56], [L.rCrown * 0.92, L.crownH * 0.56],
      [L.rCrown * 0.78, L.crownH * 0.16], [0, L.crownH * 0.14]
    ], 18));
    crownGroup.add(markNamedPart(makeMesh('hoard_royal_crown', crownBandGeo, matBrass)));
    crownBandGeo.dispose();

    const tineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.022 * S, 0], [0.022 * S, 0], [0.008 * S, L.crownH * 0.62], [0, L.crownH * 0.72], [-0.008 * S, L.crownH * 0.62]],
      0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const tine = makeMesh(`hoard_crown_tine_${i + 1}`, tineGeo, matGold);
      tine.position.set(Math.cos(a) * L.rCrown * 0.98, L.crownH * 0.44, Math.sin(a) * L.rCrown * 0.98);
      tine.rotation.y = -a + Math.PI * 0.5;
      crownGroup.add(tine);

      const cGem = makeMesh(`hoard_crown_gem_${i + 1}`, crownGemGeo, matGem, false);
      cGem.position.set(Math.cos(a) * L.rCrown * 1.04, L.crownH * 0.34, Math.sin(a) * L.rCrown * 1.04);
      crownGroup.add(cGem);
    }
    tineGeo.dispose();
    crownGemGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [
      0.02 * S, L.baseH + L.moundH + 0.045 * S, -0.02 * S
    ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-180, 180] }
    }));
    const crystalOffset = makeOffsetGroup(corePivot, 'core_crystal_offset', { rot: [0.10, 0.35, -0.08] });
    const heroCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.062 * S, 0)));
    const heroCrystal = markNamedPart(makeMesh('hoard_hero_crystal', heroCrystalGeo, matGem, false));
    heroCrystal.scale.set(0.86, 1.48, 0.86);
    crystalOffset.add(heroCrystal);
    heroCrystalGeo.dispose();

    const chaliceX = 0.28 * L.rPile;
    const chaliceZ = -0.34 * L.rPile;
    const chaliceGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.052 * S, 0.016 * S], [0.018 * S, 0.032 * S],
      [0.026 * S, 0.072 * S], [0.016 * S, 0.105 * S], [0.068 * S, 0.145 * S],
      [0.076 * S, 0.215 * S], [0.064 * S, 0.215 * S], [0.054 * S, 0.148 * S], [0, 0.125 * S]
    ], 16));
    const chalice = markNamedPart(makeMesh('hoard_chalice', chaliceGeo, matSilver));
    chalice.position.set(chaliceX, evalMoundY(chaliceX, chaliceZ) + 0.018 * S, chaliceZ);
    chalice.rotation.set(-0.92, 0.55, 0.38);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    const pouchX = -0.44 * L.rPile;
    const pouchZ = 0.40 * L.rPile;
    const pouchBaseY = Math.max(L.baseH, evalMoundY(pouchX, pouchZ) - 0.022 * S);
    const pouchGroup = makeOffsetGroup(animGroup, 'hoard_pouch_cluster', {
      pos: [pouchX, pouchBaseY + 0.082 * S, pouchZ],
      rot: [0.32, 0.58, 0.18]
    });
    const pouchBodyGeo = makeSmoothBlob(0.105 * S, {
      wSeg: 12, hSeg: 10, amp: 0.08, freq: 3.2, scaleX: 1.08, scaleY: 0.92, scaleZ: 1.04, seed: 19
    });
    pouchGroup.add(markNamedPart(makeMesh('hoard_coin_pouch', pouchBodyGeo, matLeather)));
    pouchBodyGeo.dispose();

    const pouchNeckGeo = makeLatheProfile([
      [0, 0.068 * S], [0.044 * S, 0.068 * S], [0.032 * S, 0.098 * S],
      [0.058 * S, 0.138 * S], [0.046 * S, 0.138 * S], [0.024 * S, 0.098 * S], [0, 0.092 * S]
    ], 14);
    pouchGroup.add(makeMesh('hoard_pouch_neck', pouchNeckGeo, matLeather));
    pouchNeckGeo.dispose();

    const tiePts = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      tiePts.push([Math.cos(a) * 0.040 * S, 0.098 * S, Math.sin(a) * 0.040 * S]);
    }
    const tieGeo = makeTaperedTube(tiePts, 0.008 * S, 16, 6, { closed: true, profile: 'round' });
    pouchGroup.add(makeMesh('hoard_pouch_tie', tieGeo, matBrass));
    tieGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.baseH + L.moundH + (L.hasRelicCrown ? 0.12 * S : 0.01 * S), 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.34 * L.rPile, evalMoundY(0.34 * L.rPile, 0.24 * L.rPile), 0.24 * L.rPile], [0.12, 0.35, -0.18], {
    accepts: ['weapon_melee', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_hoard_main',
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