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
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'loot_source', 'collectible_pickup', 'customizable_colorway'],
  sceneTags: ['dungeon', 'treasure', 'coins', 'gold', 'hoard', 'loot', 'prop', 'fantasy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the coin heap for placing a crown, relic, or status VFX',
    pickup_center: 'Center of mass for collectible treasure pickup attachment',
    slot_1: 'Front-left flank perch for small dungeon props or keys'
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
      default: 0.42,
      min: 0.26,
      max: 0.62,
      step: 0.04
    },
    hasRelicGobletAndPouch: {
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
      values: { colorway: 'royal_gold', accentColor: '', heapHeight: 0.42, hasRelicGobletAndPouch: true, hasStonePlinth: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Copper Pile',
      values: { colorway: 'dragon_copper', accentColor: '', heapHeight: 0.26, hasRelicGobletAndPouch: false, hasStonePlinth: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Vault Mountain',
      values: { colorway: 'royal_gold', accentColor: '', heapHeight: 0.62, hasRelicGobletAndPouch: true, hasStonePlinth: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cursed Moonlit Silver',
      values: { colorway: 'cursed_silver', accentColor: '#00E5FF', heapHeight: 0.46, hasRelicGobletAndPouch: true, hasStonePlinth: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Floor-Spilled Dragon Cache',
      values: { colorway: 'dragon_copper', accentColor: '#FF9E2C', heapHeight: 0.50, hasRelicGobletAndPouch: true, hasStonePlinth: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stylized_treasure_chest',
    'dungeon_iron_key',
    'wall_mounted_torch',
    'gold_coin_pouch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_gold', 'cursed_silver', 'dragon_copper'], 'royal_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const heapHeight = clamp(options.heapHeight, 0.26, 0.62, 0.42);
  const hasRelicGobletAndPouch = options.hasRelicGobletAndPouch !== undefined ? Boolean(options.hasRelicGobletAndPouch) : true;
  const hasStonePlinth = options.hasStonePlinth !== undefined ? Boolean(options.hasStonePlinth) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, heapHeight, hasRelicGobletAndPouch, hasStonePlinth, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    royal_gold: {
      coin: '#F2B83B', coinDark: '#C48A24', ingot: '#FFD45E',
      stone: '#6B7380', leather: '#6E4326', cloth: '#B52B3E', gem: '#FF3B6B'
    },
    cursed_silver: {
      coin: '#C8D4E0', coinDark: '#8795A6', ingot: '#E2ECF5',
      stone: '#525A69', leather: '#493B36', cloth: '#2F5FA8', gem: '#00E5FF'
    },
    dragon_copper: {
      coin: '#D97B38', coinDark: '#9E4F20', ingot: '#F0A050',
      stone: '#73675E', leather: '#5A3620', cloth: '#2E6F40', gem: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_gold;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const L = strictLayout({
    S,
    plinthH: hasStonePlinth ? 0.056 * S : 0,
    rPlinth: 0.60 * S,
    rHeap: 0.48 * S,
    hHeap: heapHeight * S,
    rCoin: 0.044 * S,
    coinThick: 0.012 * S,
    rStack: 0.048 * S,
    ingotW: 0.145 * S,
    ingotH: 0.044 * S,
    ingotD: 0.072 * S,
    rGoblet: 0.072 * S,
    gobletH: 0.21 * S,
    rPouch: 0.105 * S,
    rGem: 0.056 * S,
    hasRelicGobletAndPouch,
    hasStonePlinth
  });

  const matStone = makeMat('mat_heap_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matCoin = makeMat('mat_heap_coin', 'metal_hardware', {
    color: pal.coin, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCoinDark = makeMat('mat_heap_coin_trim', 'secondary_trim', {
    color: pal.coinDark, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matIngot = makeMat('mat_heap_ingot', 'metal_hardware', {
    color: pal.ingot, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matLeather = makeMat('mat_heap_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
  });
  const matCloth = makeMat('mat_heap_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_heap_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_gold;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_heap_stone) matByName.mat_heap_stone.color.set(p.stone);
    if (matByName.mat_heap_coin) matByName.mat_heap_coin.color.set(p.coin);
    if (matByName.mat_heap_coin_trim) matByName.mat_heap_coin_trim.color.set(p.coinDark);
    if (matByName.mat_heap_ingot) matByName.mat_heap_ingot.color.set(p.ingot);
    if (matByName.mat_heap_leather) matByName.mat_heap_leather.color.set(p.leather);
    if (matByName.mat_heap_cloth) matByName.mat_heap_cloth.color.set(p.cloth);
    if (matByName.mat_heap_gem) {
      matByName.mat_heap_gem.color.set(gHex);
      setDayEmissive(matByName.mat_heap_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_heap_gem, gHex, 1.45);
    }
  });

  if (L.hasStonePlinth) {
    const octPts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const rad = L.rPlinth * (0.94 + (i % 2) * 0.06);
      octPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH - 0.012 * S, 0.006 * S, {
      axis: 'y', cornerRadius: 0.032 * S, bevelSegments: 2
    }));
    const plinthMesh = markNamedPart(makeMesh('dungeon_flagstone_plinth', plinthGeo, matStone));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const rimStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.plinthH * 0.78, 0.14 * S, 0.014 * S, 2, 2.35));
    const rimPlacements = [
      [-0.44, 0.34, 0.38], [0.46, 0.30, -0.45], [-0.40, -0.38, -0.52], [0.42, -0.36, 0.62]
    ];
    for (const [idx, [rx, rz, yaw]] of rimPlacements.entries()) {
      const st = makeMesh(`plinth_corner_stone_${idx + 1}`, rimStoneGeo, matStone);
      st.position.set(rx * S, L.plinthH * 0.39, rz * S);
      st.rotation.y = yaw + (rand() - 0.5) * 0.12;
      animGroup.add(st);
    }
    rimStoneGeo.dispose();
  }

  const baseMoundGeo = makeLatheProfile([
    [0, L.plinthH],
    [L.rHeap * 1.02, L.plinthH],
    [L.rHeap * 0.94, L.plinthH + L.hHeap * 0.18],
    [L.rHeap * 0.72, L.plinthH + L.hHeap * 0.48],
    [L.rHeap * 0.44, L.plinthH + L.hHeap * 0.78],
    [L.rHeap * 0.18, L.plinthH + L.hHeap * 0.96],
    [0, L.plinthH + L.hHeap]
  ], 22);
  const baseMound = markNamedPart(makeMesh('coin_heap_primary_mound', baseMoundGeo, matCoin));
  animGroup.add(baseMound);
  baseMoundGeo.dispose();

  const lobeSpecs = [
    ['coin_mound_lobe_front', 0.16, 0.18, 0.22, 0.16, 1.15, 0.62, 0.95, 11, matCoinDark],
    ['coin_mound_lobe_left', -0.20, 0.16, 0.06, 0.18, 1.05, 0.58, 1.10, 23, matCoin],
    ['coin_mound_lobe_right', 0.18, 0.15, -0.14, 0.17, 1.10, 0.55, 1.02, 37, matCoinDark],
    ['coin_mound_lobe_rear', -0.10, 0.22, -0.20, 0.16, 1.12, 0.65, 0.92, 51, matCoin],
    ['coin_mound_apex_drift', 0.04, 0.68, -0.02, 0.12, 1.08, 0.58, 1.04, 67, matIngot]
  ];
  for (const [name, lx, lyFrac, lz, rad, sx, sy, sz, sd, mat] of lobeSpecs) {
    const lGeo = makeSmoothBlob(rad * S, {
      wSeg: 14, hSeg: 10, amp: 0.11, freq: 3.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: sd
    });
    const lobe = makeMesh(name, lGeo, mat);
    const lobeY = Math.max(L.plinthH + rad * S * sy * 0.62, L.plinthH + L.hHeap * lyFrac);
    lobe.position.set(lx * S, lobeY, lz * S);
    animGroup.add(lobe);
    lGeo.dispose();
  }

  const stackSpecs = [
    [1, -0.34, 0.26, 7, matCoin],
    [2, -0.26, 0.34, 5, matCoinDark],
    [3, 0.36, 0.18, 6, matCoin],
    [4, 0.28, -0.30, 8, matCoinDark],
    [5, -0.30, -0.28, 6, matCoin]
  ];
  for (const [idx, sx, sz, count, mat] of stackSpecs) {
    const hStack = count * L.coinThick * 1.05;
    const pts = [[0, 0], [L.rStack, 0]];
    for (let c = 0; c < count; c++) {
      const y0 = c * L.coinThick * 1.05;
      const y1 = y0 + L.coinThick * 0.78;
      const y2 = (c + 1) * L.coinThick * 1.05;
      pts.push([L.rStack * 1.02, y0 + 0.002 * S], [L.rStack * 1.02, y1], [L.rStack * 0.88, y2]);
    }
    pts.push([0, hStack]);
    const stGeo = bakeConvexEdgeHighlight(makeLatheProfile(pts, 14));
    const stackMesh = markNamedPart(makeMesh(`coin_tower_stack_${idx}`, stGeo, mat));
    stackMesh.position.set(sx * S, L.plinthH, sz * S);
    stackMesh.rotation.y = rand() * Math.PI * 2;
    animGroup.add(stackMesh);
    stGeo.dispose();
  }

  const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ingotW, L.ingotH, L.ingotD, 0.007 * S, 2, 2.5, 0.78));
  const ingotBaseY = L.plinthH + L.hHeap * 0.22;
  const ingotPositions = [
    [-0.18, ingotBaseY, 0.26, 0.22, -0.18, 0.14],
    [-0.12, ingotBaseY, 0.34, 0.22, -0.18, 0.14],
    [-0.15, ingotBaseY + L.ingotH * 0.96, 0.30, 0.22, -0.18, 0.14]
  ];
  let topIngotMesh = null;
  for (const [idx, [ix, iy, iz, rx, ry, rz]] of ingotPositions.entries()) {
    const bar = markNamedPart(makeMesh(`treasure_bullion_bar_${idx + 1}`, ingotGeo, matIngot));
    bar.position.set(ix * S, iy, iz * S);
    bar.rotation.set(rx, ry, rz);
    animGroup.add(bar);
    if (idx === 2) topIngotMesh = bar;
  }
  ingotGeo.dispose();

  const matIngotDecal = makeCanvasDecal('mat_ingot_mint_mark', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7A4E10';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#7A4E10';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('999', w * 0.5, h * 0.52, w - 32);
  }, { width: 128, height: 64, roughness: 0.30, metalness: 0.45 });
  if (topIngotMesh) {
    mountSurfaceDecal('ingot_mint_stamp', topIngotMesh, matIngotDecal, [L.ingotW * 0.62, L.ingotD * 0.56], {
      face: '+y', surfaceOffset: 0.003 * S, parent: topIngotMesh
    });
  }

  if (L.hasRelicGobletAndPouch) {
    const gobletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rGoblet * 0.74, 0],
      [L.rGoblet * 0.70, L.gobletH * 0.09],
      [L.rGoblet * 0.24, L.gobletH * 0.18],
      [L.rGoblet * 0.34, L.gobletH * 0.34],
      [L.rGoblet * 0.22, L.gobletH * 0.46],
      [L.rGoblet * 0.86, L.gobletH * 0.62],
      [L.rGoblet * 1.02, L.gobletH * 0.94],
      [L.rGoblet * 1.08, L.gobletH],
      [L.rGoblet * 0.88, L.gobletH],
      [L.rGoblet * 0.72, L.gobletH * 0.64],
      [0, L.gobletH * 0.56]
    ], 18));
    const goblet = markNamedPart(makeMesh('relic_gilded_goblet', gobletGeo, matIngot));
    goblet.position.set(0.22 * S, L.plinthH + L.hHeap * 0.36, 0.20 * S);
    goblet.rotation.set(0.42, -0.55, -0.58);
    animGroup.add(goblet);
    gobletGeo.dispose();

    const rimGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) * 0.5;
      const rg = makeMesh(`goblet_rim_gem_${i + 1}`, rimGemGeo, matGem, false);
      rg.position.set(Math.cos(a) * L.rGoblet * 0.96, L.gobletH * 0.80, Math.sin(a) * L.rGoblet * 0.96);
      goblet.add(rg);
    }
    rimGemGeo.dispose();

    const pouchBodyGeo = makeSmoothBlob(L.rPouch, {
      wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.8, scaleX: 1.05, scaleY: 0.92, scaleZ: 0.98, seed: 19
    });
    const pouch = markNamedPart(makeMesh('leather_coin_pouch', pouchBodyGeo, matLeather));
    pouch.position.set(-0.22 * S, L.plinthH + L.hHeap * 0.38, -0.18 * S);
    pouch.rotation.set(-0.24, 0.45, 0.22);
    animGroup.add(pouch);
    pouchBodyGeo.dispose();

    const neckGeo = makeLatheProfile([
      [0, L.rPouch * 0.66],
      [L.rPouch * 0.44, L.rPouch * 0.72],
      [L.rPouch * 0.38, L.rPouch * 0.88],
      [L.rPouch * 0.64, L.rPouch * 1.18],
      [L.rPouch * 0.46, L.rPouch * 1.20],
      [0, L.rPouch * 0.86]
    ], 14);
    const pouchNeck = makeMesh('leather_pouch_neck', neckGeo, matLeather);
    pouch.add(pouchNeck);
    neckGeo.dispose();

    const cordPts = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      cordPts.push([Math.cos(a) * L.rPouch * 0.44, L.rPouch * 0.84, Math.sin(a) * L.rPouch * 0.44]);
    }
    const cordGeo = makeTaperedTube(cordPts, 0.012 * S, 16, 6, { closed: true, profile: 'round' });
    pouch.add(makeMesh('pouch_drawstring_tie', cordGeo, matCloth));
    cordGeo.dispose();

    for (const [ti, sx] of [[1, 1], [2, -1]]) {
      const tailGeo = makeTaperedTube([
        [sx * 0.015 * S, L.rPouch * 0.82, L.rPouch * 0.42],
        [sx * 0.045 * S, L.rPouch * 0.56, L.rPouch * 0.58],
        [sx * 0.062 * S, L.rPouch * 0.28, L.rPouch * 0.52]
      ], [0.010 * S, 0.009 * S, 0.015 * S], 8, 6);
      pouch.add(makeMesh(`pouch_cord_tassel_${ti}`, tailGeo, matCloth));
      tailGeo.dispose();
    }
  }

  const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCoin, 0],
    [L.rCoin * 1.03, L.coinThick * 0.25],
    [L.rCoin * 1.03, L.coinThick * 0.75],
    [L.rCoin, L.coinThick],
    [L.rCoin * 0.78, L.coinThick],
    [L.rCoin * 0.74, L.coinThick * 0.78],
    [0, L.coinThick * 0.78]
  ], 14));

  const flatFloorCoins = [
    [0.02, 0.46, matIngot],
    [0.14, 0.43, matCoin],
    [-0.10, 0.45, matCoinDark],
    [0.36, 0.34, matCoin],
    [-0.44, 0.14, matCoinDark],
    [0.44, -0.08, matCoin],
    [0.06, -0.45, matCoinDark],
    [-0.18, -0.42, matCoin]
  ];
  let heroFrontCoin = null;
  for (const [idx, [cx, cz, mat]] of flatFloorCoins.entries()) {
    const cMesh = makeMesh(`scattered_floor_coin_${idx + 1}`, coinGeo, mat);
    cMesh.position.set(cx * S, L.plinthH, cz * S);
    cMesh.rotation.y = rand() * Math.PI * 2;
    animGroup.add(cMesh);
    if (idx === 0) heroFrontCoin = cMesh;
  }
  coinGeo.dispose();

  const matCoinCrest = makeCanvasDecal('mat_hero_coin_crest', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6A82E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7C510B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#7C510B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.62);
    ctx2d.lineTo(w * 0.34, h * 0.34);
    ctx2d.lineTo(w * 0.50, h * 0.48);
    ctx2d.lineTo(w * 0.66, h * 0.34);
    ctx2d.lineTo(w * 0.72, h * 0.62);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.26, metalness: 0.50 });
  if (heroFrontCoin) {
    mountSurfaceDecal('hero_coin_crest_decal', heroFrontCoin, matCoinCrest, [L.rCoin * 1.48, L.rCoin * 1.48], {
      face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: heroFrontCoin
    });
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0.02 * S, L.plinthH + L.hHeap * 0.94, 0.01 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S], [L.rGem * 0.92, -0.022 * S], [L.rGem * 1.05, 0.018 * S],
    [L.rGem * 0.76, 0.018 * S], [0, -0.004 * S]
  ], 8));
  corePivot.add(makeMesh('crown_gem_bezel', bezelGeo, matIngot));
  bezelGeo.dispose();

  const heroGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const heroGem = markNamedPart(makeMesh('hoard_apex_crystal', heroGemGeo, matGem, false));
  heroGem.position.set(0, L.rGem * 0.68, 0);
  heroGem.scale.set(0.92, 1.32, 0.92);
  corePivot.add(heroGem);
  heroGemGeo.dispose();

  const sideGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem * 0.64, 0)));
  const sideGems = [
    [1, 0.14, 0.54, 0.24, 0.35, 0.40, 0.20],
    [2, -0.24, 0.44, 0.12, -0.25, 0.90, 0.30],
    [3, 0.26, 0.42, -0.14, 0.40, -0.60, -0.25],
    [4, -0.06, 0.52, -0.24, -0.35, 0.50, 0.15]
  ];
  for (const [gi, gx, gyFrac, gz, rx, ry, rz] of sideGems) {
    const sg = makeMesh(`hoard_slope_gem_${gi}`, sideGemGeo, matGem, false);
    sg.position.set(gx * S, L.plinthH + L.hHeap * gyFrac, gz * S);
    sg.rotation.set(rx, ry, rz);
    animGroup.add(sg);
  }
  sideGemGeo.dispose();

  addSocket('top_stack', animGroup, [0.02 * S, L.plinthH + L.hHeap + L.rGem * 1.65, 0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('pickup_center', animGroup, [0, L.plinthH + L.hHeap * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('slot_1', animGroup, [-0.34 * S, L.plinthH + L.hHeap * 0.42, 0.26 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_coin_heap_main',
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