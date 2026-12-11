// Asset: dungeon_coin_heap | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'dungeon_coin_heap',
  name: 'Dungeon Coin Heap',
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
  affordances: ['placeable_floor', 'loot_source', 'collectible_hoard', 'customizable_colorway'],
  sceneTags: ['dungeon', 'coins', 'gold', 'treasure', 'heap', 'hoard', 'loot', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Summit of the coin heap for placing a relic, chalice, or glowing pickup',
    slot_1: 'Front-left floor scatter slot for an additional loot pouch or potion'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_gold',
      options: ['royal_gold', 'cursed_silver', 'dragon_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    heapHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.28,
      max: 0.62,
      step: 0.04
    },
    hasCrownAndGoblet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStonePlinth: {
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
      label: 'Royal Gold Hoard',
      values: { colorway: 'royal_gold', accentColor: '', heapHeight: 0.44, hasCrownAndGoblet: true, hasStonePlinth: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Copper Pile',
      values: { colorway: 'dragon_copper', accentColor: '', heapHeight: 0.28, hasCrownAndGoblet: false, hasStonePlinth: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Dragon Vault',
      values: { colorway: 'royal_gold', accentColor: '', heapHeight: 0.62, hasCrownAndGoblet: true, hasStonePlinth: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Cursed Silver Hoard',
      values: { colorway: 'cursed_silver', accentColor: '#00E5FF', heapHeight: 0.48, hasCrownAndGoblet: true, hasStonePlinth: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Raw Bullion Mound',
      values: { colorway: 'dragon_copper', accentColor: '#FF9E2C', heapHeight: 0.54, hasCrownAndGoblet: false, hasStonePlinth: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stylized_treasure_chest',
    'gold_coin_pouch',
    'dungeon_iron_key',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_gold', 'cursed_silver', 'dragon_copper'], 'royal_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const heapHeight = clamp(options.heapHeight, 0.28, 0.62, 0.44);
  const hasCrownAndGoblet = options.hasCrownAndGoblet !== undefined ? Boolean(options.hasCrownAndGoblet) : true;
  const hasStonePlinth = options.hasStonePlinth !== undefined ? Boolean(options.hasStonePlinth) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, heapHeight, hasCrownAndGoblet, hasStonePlinth, nightMode, scale: scaleVal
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
    royal_gold: {
      coin: '#F2B83B',
      coinDeep: '#C48824',
      goblet: '#E8C252',
      stone: '#6B7380',
      leather: '#6E4326',
      rope: '#B89464',
      gem: '#FF3B6B'
    },
    cursed_silver: {
      coin: '#C8D6E5',
      coinDeep: '#8494A6',
      goblet: '#DCE6F2',
      stone: '#525A66',
      leather: '#43384A',
      rope: '#8E8A99',
      gem: '#00E5FF'
    },
    dragon_copper: {
      coin: '#DE8245',
      coinDeep: '#A65424',
      goblet: '#E8A55A',
      stone: '#635C58',
      leather: '#5C3422',
      rope: '#B08458',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_gold;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const plinthH = hasStonePlinth ? 0.048 * S : 0;
  const rPlinth = 0.64 * S;
  const rMoundX = 0.49 * S;
  const rMoundZ = 0.45 * S;
  const heapH = heapHeight * S;
  const baseY = plinthH;
  const rCoin = 0.042 * S;
  const coinThick = 0.011 * S;
  const rHeroCoin = 0.078 * S;
  const L = strictLayout({
    S, plinthH, rPlinth, rMoundX, rMoundZ, heapH, baseY, rCoin, coinThick, rHeroCoin,
    hasCrownAndGoblet, hasStonePlinth
  });

  const matGold = makeMat('mat_heap_gold', 'primary_surface', {
    color: pal.coin,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matGoldDeep = makeMat('mat_heap_gold_deep', 'secondary_trim', {
    color: pal.coinDeep,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.86
  });
  const matGoblet = makeMat('mat_heap_goblet', 'metal_hardware', {
    color: pal.goblet,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matStone = makeMat('mat_heap_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone'
  });
  const matLeather = makeMat('mat_heap_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'leather'
  });
  const matRope = makeMat('mat_heap_rope', 'wood_natural', {
    color: pal.rope,
    roughness: 0.82,
    metalness: 0.0
  });
  const matGem = makeMat('mat_heap_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.10,
    metalness: 0.15,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_gold;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_heap_gold) matByName.mat_heap_gold.color.set(p.coin);
    if (matByName.mat_heap_gold_deep) matByName.mat_heap_gold_deep.color.set(p.coinDeep);
    if (matByName.mat_heap_goblet) matByName.mat_heap_goblet.color.set(p.goblet);
    if (matByName.mat_heap_stone) matByName.mat_heap_stone.color.set(p.stone);
    if (matByName.mat_heap_leather) matByName.mat_heap_leather.color.set(p.leather);
    if (matByName.mat_heap_rope) matByName.mat_heap_rope.color.set(p.rope);
    if (matByName.mat_heap_gem) {
      matByName.mat_heap_gem.color.set(gHex);
      setDayEmissive(matByName.mat_heap_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_heap_gem, gHex, 1.45);
    }
  });

  const evalMoundY = (x, z) => {
    const nx = x / L.rMoundX;
    const nz = z / L.rMoundZ;
    const d2 = nx * nx + nz * nz;
    if (d2 >= 1.0) return L.baseY;
    const radial = Math.sqrt(d2);
    const dome = Math.pow(Math.max(0, 1.0 - radial * radial), 0.72);
    return L.baseY + L.heapH * dome;
  };

  if (L.hasStonePlinth) {
    const octPts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const rad = L.rPlinth * (i % 2 === 0 ? 1.0 : 0.94);
      octPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.010 * S, {
      axis: 'y',
      cornerRadius: 0.025 * S,
      bevelSegments: 2
    }));
    const plinthMesh = markNamedPart(makeMesh('heap_stone_plinth', plinthGeo, matStone));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const chipDefs = [
      [1, -0.46, 0.36, 0.16, 0.040, 0.13, 0.35],
      [2, 0.48, -0.34, 0.18, 0.044, 0.14, -0.45],
      [3, -0.14, -0.52, 0.19, 0.038, 0.13, 0.18]
    ];
    for (const [ci, cx, cz, cw, ch, cd, ry] of chipDefs) {
      const chipGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(cw * S, ch * S, cd * S, 0.008 * S, 1, 2.4)));
      const chip = makeMesh(`heap_flagstone_chip_${ci}`, chipGeo, matStone);
      chip.position.set(cx * S, ch * 0.5 * S, cz * S);
      chip.rotation.y = ry;
      animGroup.add(chip);
      chipGeo.dispose();
    }

    const pouchGeo = makeLatheProfile([
      [0, 0],
      [0.095 * S, 0],
      [0.125 * S, 0.055 * S],
      [0.118 * S, 0.125 * S],
      [0.068 * S, 0.182 * S],
      [0.046 * S, 0.205 * S],
      [0.076 * S, 0.250 * S],
      [0.055 * S, 0.262 * S],
      [0, 0.242 * S]
    ], 14);
    const pouch = markNamedPart(makeMesh('heap_coin_pouch', pouchGeo, matLeather));
    pouch.position.set(-0.37 * S, L.baseY - 0.006 * S, -0.25 * S);
    pouch.rotation.set(0.06, 0.5, -0.05);
    animGroup.add(pouch);
    pouchGeo.dispose();

    const tieGeo = makeLatheProfile([
      [0.042 * S, 0.192 * S],
      [0.058 * S, 0.196 * S],
      [0.058 * S, 0.214 * S],
      [0.042 * S, 0.218 * S]
    ], 12);
    const tie = makeMesh('heap_pouch_tie', tieGeo, matRope);
    tie.position.copy(pouch.position);
    tie.rotation.copy(pouch.rotation);
    animGroup.add(tie);
    tieGeo.dispose();
  }

  const moundGeo = makeLatheProfile([
    [0, 0],
    [L.rMoundX, 0],
    [L.rMoundX * 0.94, L.heapH * 0.14],
    [L.rMoundX * 0.80, L.heapH * 0.36],
    [L.rMoundX * 0.60, L.heapH * 0.64],
    [L.rMoundX * 0.36, L.heapH * 0.88],
    [L.rMoundX * 0.14, L.heapH * 0.98],
    [0, L.heapH]
  ], 18, [1.0, 1.0, L.rMoundZ / L.rMoundX]);
  const moundMesh = markNamedPart(makeMesh('heap_coin_mound_base', moundGeo, matGoldDeep));
  moundMesh.position.set(0, L.baseY - 0.006 * S, 0);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const crestGeo = makeSmoothBlob(L.rMoundX * 0.66, {
    wSeg: 14, hSeg: 10, amp: 0.11, freq: 3.4, scaleX: 1.04, scaleY: (L.heapH * 0.62) / (L.rMoundX * 0.66), scaleZ: 0.96, seed: 11
  });
  const crestMesh = markNamedPart(makeMesh('heap_coin_mound_crest', crestGeo, matGold));
  crestMesh.position.set(0.02 * S, L.baseY + L.heapH * 0.42, 0.01 * S);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const lobeDefs = [
    [1, 0.25, 0.18, 0.24, 0.42, 19],
    [2, -0.24, -0.14, 0.22, 0.38, 27]
  ];
  for (const [li, lx, lz, lr, lsy, lseed] of lobeDefs) {
    const lobeGeo = makeSmoothBlob(lr * S, {
      wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.15, scaleY: lsy, scaleZ: 0.92, seed: lseed
    });
    const lobe = makeMesh(`heap_coin_spill_lobe_${li}`, lobeGeo, matGold);
    lobe.position.set(lx * S, L.baseY + lr * lsy * 0.62 * S, lz * S);
    animGroup.add(lobe);
    lobeGeo.dispose();
  }

  const stackDefs = [
    [1, 0.28, 0.28, 6, 0.04],
    [2, -0.32, 0.22, 5, -0.05],
    [3, 0.34, -0.12, 7, 0.03],
    [4, -0.16, -0.34, 5, -0.04],
    [5, 0.04, 0.36, 4, 0.05]
  ];
  for (const [si, sx, sz, count, tilt] of stackDefs) {
    const stackH = count * L.coinThick * 1.12;
    const pts = [[0, 0], [L.rCoin * 1.04, 0]];
    for (let k = 0; k < count; k++) {
      const y0 = k * L.coinThick * 1.12;
      const yMid = y0 + L.coinThick * 0.56;
      const y1 = (k + 1) * L.coinThick * 1.12;
      pts.push([L.rCoin * 1.05, y0 + 0.001 * S]);
      pts.push([L.rCoin * 0.92, yMid]);
      pts.push([L.rCoin * 1.05, y1 - 0.001 * S]);
    }
    pts.push([0, stackH]);
    const stackGeo = bakeConvexEdgeHighlight(makeLatheProfile(pts, 12));
    const stackMesh = markNamedPart(makeMesh(`heap_coin_stack_${si}`, stackGeo, si % 2 === 0 ? matGoldDeep : matGold));
    const groundY = Math.max(L.baseY, evalMoundY(sx * S, sz * S) - 0.025 * S);
    stackMesh.position.set(sx * S, groundY, sz * S);
    stackMesh.rotation.set(tilt * (rand() - 0.5), rand() * Math.PI, tilt);
    animGroup.add(stackMesh);
    stackGeo.dispose();
  }

  const heroCoinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHeroCoin, 0],
    [L.rHeroCoin * 1.04, L.coinThick * 0.4],
    [L.rHeroCoin * 1.04, L.coinThick * 1.2],
    [L.rHeroCoin * 0.92, L.coinThick * 1.55],
    [L.rHeroCoin * 0.80, L.coinThick * 1.55],
    [L.rHeroCoin * 0.78, L.coinThick * 1.22],
    [0, L.coinThick * 1.22]
  ], 16));
  const heroCoin = markNamedPart(makeMesh('heap_royal_medallion', heroCoinGeo, matGoblet));
  heroCoin.position.set(-0.18 * S, L.baseY, 0.42 * S);
  animGroup.add(heroCoin);
  heroCoinGeo.dispose();

  const matMedallionDecal = makeCanvasDecal('mat_heap_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#B87A1E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF2B2';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE27A';
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 48, cy + 28);
    ctx2d.lineTo(cx - 56, cy - 22);
    ctx2d.lineTo(cx - 22, cy - 2);
    ctx2d.lineTo(cx, cy - 42);
    ctx2d.lineTo(cx + 22, cy - 2);
    ctx2d.lineTo(cx + 56, cy - 22);
    ctx2d.lineTo(cx + 48, cy + 28);
    ctx2d.closePath();
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.26, metalness: 0.45 });

  mountSurfaceDecal('heap_medallion_crest', heroCoin, matMedallionDecal, [L.rHeroCoin * 1.50, L.rHeroCoin * 1.50], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (L.hasCrownAndGoblet) {
    const gobletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.062 * S, 0],
      [0.056 * S, 0.018 * S],
      [0.022 * S, 0.036 * S],
      [0.028 * S, 0.072 * S],
      [0.018 * S, 0.105 * S],
      [0.072 * S, 0.138 * S],
      [0.088 * S, 0.208 * S],
      [0.095 * S, 0.228 * S],
      [0.076 * S, 0.228 * S],
      [0.066 * S, 0.155 * S],
      [0, 0.135 * S]
    ], 16));
    const goblet = markNamedPart(makeMesh('heap_gilded_goblet', gobletGeo, matGoblet));
    const gx = -0.17 * S;
    const gz = 0.08 * S;
    goblet.position.set(gx, evalMoundY(gx, gz) - 0.026 * S, gz);
    goblet.rotation.set(0.32, 0.4, 0.42);
    animGroup.add(goblet);
    gobletGeo.dispose();

    const gobletGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    const gobletGem = makeMesh('heap_goblet_gem', gobletGemGeo, matGem, false);
    gobletGem.position.set(gx - 0.055 * S, goblet.position.y + 0.152 * S, gz + 0.062 * S);
    animGroup.add(gobletGem);
    gobletGemGeo.dispose();

    const crownGroup = new THREE.Group();
    crownGroup.name = 'heap_royal_crown_group';
    crownGroup.position.set(0.04 * S, L.baseY + L.heapH - 0.022 * S, -0.02 * S);
    crownGroup.rotation.set(0.18, 0.35, -0.16);
    animGroup.add(crownGroup);

    const rCrown = 0.112 * S;
    const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rCrown * 0.86, 0],
      [rCrown, 0],
      [rCrown * 1.06, 0.028 * S],
      [rCrown * 1.08, 0.056 * S],
      [rCrown * 0.90, 0.056 * S],
      [rCrown * 0.86, 0]
    ], 16));
    crownGroup.add(markNamedPart(makeMesh('heap_crown_band', crownBandGeo, matGoblet)));
    crownBandGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.024 * S, 0],
      [0.024 * S, 0],
      [0.012 * S, 0.048 * S],
      [0, 0.068 * S],
      [-0.012 * S, 0.048 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));

    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const px = Math.sin(a) * rCrown * 0.98;
      const pz = Math.cos(a) * rCrown * 0.98;
      const prong = makeMesh(`heap_crown_prong_${i + 1}`, prongGeo, matGoblet);
      prong.position.set(px, 0.050 * S, pz);
      prong.rotation.y = a;
      crownGroup.add(prong);

      const cGem = makeMesh(`heap_crown_gem_${i + 1}`, crownGemGeo, matGem, false);
      cGem.position.set(Math.sin(a) * rCrown * 1.08, 0.028 * S, Math.cos(a) * rCrown * 1.08);
      crownGroup.add(cGem);
    }
    prongGeo.dispose();
    crownGemGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.052 * S, 0.088 * S, 0.009 * S, 1, 2.8, 0.78));
    const ingotDefs = [
      [1, 0.28, -0.24, 0, 0.42],
      [2, 0.22, -0.32, 0, 0.42],
      [3, 0.25, -0.28, 0.048, 0.46]
    ];
    for (const [ii, ix, iz, iyOff, iry] of ingotDefs) {
      const ingot = markNamedPart(makeMesh(`heap_gold_ingot_${ii}`, ingotGeo, matGoblet));
      ingot.position.set(ix * S, L.baseY + 0.024 * S + iyOff * S, iz * S);
      ingot.rotation.y = iry;
      animGroup.add(ingot);
    }
    ingotGeo.dispose();
  }

  const looseCoinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCoin, 0],
    [L.rCoin * 1.03, L.coinThick * 0.45],
    [L.rCoin * 0.96, L.coinThick],
    [0, L.coinThick]
  ], 12));
  const looseCoords = [
    [1, 0.14, 0.44, false],
    [2, 0.36, 0.34, false],
    [3, -0.38, 0.34, false],
    [4, -0.45, 0.06, false],
    [5, 0.44, 0.08, false],
    [6, 0.18, 0.18, true],
    [7, -0.18, 0.22, true],
    [8, 0.22, -0.06, true],
    [9, -0.08, -0.24, true],
    [10, 0.08, -0.38, false]
  ];
  for (const [ci, cx, cz, onSlope] of looseCoords) {
    const coin = makeMesh(`heap_loose_coin_${ci}`, looseCoinGeo, ci % 3 === 0 ? matGoldDeep : matGold);
    const yPos = onSlope ? evalMoundY(cx * S, cz * S) - 0.008 * S : L.baseY;
    coin.position.set(cx * S, yPos, cz * S);
    if (onSlope) {
      coin.rotation.set(cz * 0.85, rand() * Math.PI, -cx * 0.85);
    } else {
      coin.rotation.y = rand() * Math.PI;
    }
    animGroup.add(coin);
  }
  looseCoinGeo.dispose();

  const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const gemCoords = [
    [1, 0.12, 0.28, 1.05],
    [2, -0.24, 0.14, 0.92],
    [3, 0.26, -0.04, 0.88],
    [4, -0.10, -0.22, 1.0],
    [5, -0.02, 0.18, 0.84],
    [6, 0.16, -0.24, 0.78]
  ];
  for (const [gi, gx, gz, gs] of gemCoords) {
    const gem = makeMesh(`heap_hoard_gem_${gi}`, hoardGemGeo, matGem, false);
    gem.position.set(gx * S, evalMoundY(gx * S, gz * S) + 0.008 * S, gz * S);
    gem.rotation.set(0.4 * gi, 0.9 * gi, 0.3 * gi);
    gem.scale.setScalar(gs);
    animGroup.add(gem);
  }
  hoardGemGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.baseY + L.heapH + (L.hasCrownAndGoblet ? 0.085 * S : 0.01 * S), 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-0.36 * S, L.baseY, 0.34 * S], [0, 0.35, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_dungeon_coin_heap',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}