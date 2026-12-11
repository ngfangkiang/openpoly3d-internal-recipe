// Asset: dungeon_rubble_pile | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized dungeon collapse mound with chiseled masonry, shattered fluted pillar, timber beam, and runic relic.

export const meta = {
  id: 'dungeon_rubble_pile',
  name: 'Dungeon Rubble Pile',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cover_obstacle', 'loot_anchor', 'customizable_colorway'],
  sceneTags: ['dungeon', 'rubble', 'debris', 'ruins', 'stone', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of the rubble pile for placing torches, banners, or small dungeon props',
    slot_1: 'Front-left masonry shelf for loot pickups, discarded weapons, or arcane VFX',
    slot_2: 'Rear-right stone ledge for extra scatter props or hidden pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_granite',
      options: ['crypt_granite', 'mossy_catacomb', 'volcanic_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pileWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.15,
      max: 2.20,
      step: 0.05
    },
    hasBrokenPillar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDungeonRelic: {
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
      label: 'Collapsed Crypt Masonry',
      values: { colorway: 'crypt_granite', accentColor: '', pileWidth: 1.65, hasBrokenPillar: true, hasDungeonRelic: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Scatter Stones',
      values: { colorway: 'mossy_catacomb', accentColor: '', pileWidth: 1.15, hasBrokenPillar: false, hasDungeonRelic: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Massive Ruined Archway',
      values: { colorway: 'crypt_granite', accentColor: '', pileWidth: 2.20, hasBrokenPillar: true, hasDungeonRelic: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Arcane Runic Collapse',
      values: { colorway: 'volcanic_obsidian', accentColor: '#00E5FF', pileWidth: 1.75, hasBrokenPillar: true, hasDungeonRelic: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Shattered Pillar Barricade',
      values: { colorway: 'mossy_catacomb', accentColor: '#FF9E2C', pileWidth: 1.95, hasBrokenPillar: true, hasDungeonRelic: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cracked_dungeon_pillar',
    'wooden_dungeon_crate',
    'wall_mounted_torch',
    'iron_dungeon_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_granite', 'mossy_catacomb', 'volcanic_obsidian'], 'crypt_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pileWidth = clamp(options.pileWidth, 1.15, 2.20, 1.65);
  const hasBrokenPillar = options.hasBrokenPillar !== undefined ? Boolean(options.hasBrokenPillar) : true;
  const hasDungeonRelic = options.hasDungeonRelic !== undefined ? Boolean(options.hasDungeonRelic) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pileWidth, hasBrokenPillar, hasDungeonRelic, nightMode, scale: scaleVal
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
    crypt_granite: {
      dirt: '#4B4F57',
      stone: '#7A828E',
      stoneDark: '#555D69',
      moss: '#4D7B46',
      wood: '#7E5432',
      iron: '#3A414A',
      brass: '#D4A24C',
      glow: '#00E5FF'
    },
    mossy_catacomb: {
      dirt: '#464C42',
      stone: '#737D74',
      stoneDark: '#4F5952',
      moss: '#569E45',
      wood: '#6B492C',
      iron: '#3B4248',
      brass: '#C99A49',
      glow: '#FF9E2C'
    },
    volcanic_obsidian: {
      dirt: '#363238',
      stone: '#524D58',
      stoneDark: '#38343E',
      moss: '#5A4A42',
      wood: '#5E3D2B',
      iron: '#2E323A',
      brass: '#D68D3E',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_granite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const moundRx = pileWidth * 0.5 * S;
  const moundRz = pileWidth * 0.43 * S;
  const moundH = 0.50 * S * (0.85 + 0.15 * (pileWidth / 1.65));
  const peakY = moundH + (hasBrokenPillar ? 0.42 * S : 0.24 * S);
  const rPillar = 0.175 * S;
  const pillarLen = 0.62 * S;
  const beamLen = 0.88 * S;
  const beamW = 0.13 * S;
  const beamH = 0.12 * S;
  const stoneSmooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const L = strictLayout({
    S, moundRx, moundRz, moundH, peakY,
    rPillar, pillarLen, beamLen, beamW, beamH, stoneSmooth,
    hasBrokenPillar, hasDungeonRelic
  });

  const matDirt = makeMat('mat_rubble_dirt', 'stone_mineral', {
    color: pal.dirt, roughness: 0.90, metalness: 0.0, microKind: 'stone',
    weathering: 'subtle', aoMode: 'warm'
  });
  const matStone = makeMat('mat_rubble_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.84, metalness: 0.02, microKind: 'stone',
    weathering: 'subtle', aoMode: 'warm'
  });
  const matStoneDark = makeMat('mat_rubble_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.86, metalness: 0.03, microKind: 'stone',
    weathering: 'subtle', aoMode: 'cool'
  });
  const matMoss = makeMat('mat_rubble_moss', 'cloth_accent', {
    color: pal.moss, roughness: 0.88, metalness: 0.0, microKind: 'cloth',
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_rubble_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark',
    weathering: 'subtle', aoMode: 'warm'
  });
  const matIron = makeMat('mat_rubble_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_rubble_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRuneGlow = makeMat('mat_rubble_rune_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matKeystoneDecal = makeCanvasDecal('mat_rubble_keystone_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#333A44';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 42);
    ctx2d.lineTo(w * 0.74, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 42);
    ctx2d.lineTo(w * 0.26, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 68);
    ctx2d.lineTo(w * 0.5, h - 68);
    ctx2d.moveTo(w * 0.35, h * 0.38);
    ctx2d.lineTo(w * 0.65, h * 0.38);
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    roughness: 0.42,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.15 : 0.12,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_granite;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rubble_dirt) matByName.mat_rubble_dirt.color.set(p.dirt);
    if (matByName.mat_rubble_stone) matByName.mat_rubble_stone.color.set(p.stone);
    if (matByName.mat_rubble_stone_dark) matByName.mat_rubble_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_rubble_moss) matByName.mat_rubble_moss.color.set(p.moss);
    if (matByName.mat_rubble_wood) matByName.mat_rubble_wood.color.set(p.wood);
    if (matByName.mat_rubble_iron) matByName.mat_rubble_iron.color.set(p.iron);
    if (matByName.mat_rubble_brass) matByName.mat_rubble_brass.color.set(p.brass);
    if (matByName.mat_rubble_rune_glow) {
      matByName.mat_rubble_rune_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rubble_rune_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_rubble_rune_glow, gHex, 1.45);
    }
    if (matByName.mat_rubble_keystone_decal) {
      setDayEmissive(matByName.mat_rubble_keystone_decal, gHex, 0.12);
      setNightEmissive(matByName.mat_rubble_keystone_decal, gHex, 1.15);
    }
  });

  // ---- Primary Massing: Watertight Terraced Rubble Base Mound ----
  const moundProfile = [
    [0, 0],
    [0.98, 0],
    [0.95, L.moundH * 0.14],
    [0.84, L.moundH * 0.34],
    [0.68, L.moundH * 0.58],
    [0.46, L.moundH * 0.82],
    [0.22, L.moundH * 0.96],
    [0, L.moundH]
  ];
  const baseMoundGeo = makeLatheProfile(moundProfile, 18, [L.moundRx, 1, L.moundRz], 34);
  const baseMound = markNamedPart(makeMesh('rubble_mound_base', baseMoundGeo, matDirt));
  baseMound.position.set(0, 0, 0);
  animGroup.add(baseMound);
  baseMoundGeo.dispose();

  const moundLobeA = makeMesh(
    'rubble_mound_lobe_front',
    makeSmoothBlob(L.moundRx * 0.42, { wSeg: 12, hSeg: 8, amp: 0.11, freq: 2.8, scaleX: 1.25, scaleY: 0.52, scaleZ: 0.95, seed: 11 }),
    matDirt
  );
  moundLobeA.position.set(L.moundRx * 0.24, L.moundH * 0.34, L.moundRz * 0.22);
  animGroup.add(moundLobeA);

  const moundLobeB = makeMesh(
    'rubble_mound_lobe_rear',
    makeSmoothBlob(L.moundRx * 0.40, { wSeg: 12, hSeg: 8, amp: 0.12, freq: 2.6, scaleX: 1.18, scaleY: 0.56, scaleZ: 1.05, seed: 23 }),
    matDirt
  );
  moundLobeB.position.set(-L.moundRx * 0.22, L.moundH * 0.38, -L.moundRz * 0.24);
  animGroup.add(moundLobeB);

  // ---- Primary Masonry Blocks (Hero Chiseled Ashlar Slabs across All 4 Views) ----
  const blockDefs = [
    { name: 'ashlar_block_crown',   w: 0.44, h: 0.24, d: 0.32, x: -0.06, y: 0.54, z: -0.04, rx: 0.14,  ry: 0.32,  rz: -0.18, dark: false },
    { name: 'ashlar_block_front_l', w: 0.40, h: 0.22, d: 0.28, x: 0.34,  y: 0.26, z: 0.28,  rx: 0.22,  ry: -0.45, rz: 0.12,  dark: true  },
    { name: 'ashlar_block_front_r', w: 0.36, h: 0.20, d: 0.26, x: -0.36, y: 0.24, z: 0.24,  rx: 0.18,  ry: 0.52,  rz: -0.16, dark: false },
    { name: 'ashlar_block_rear_l',  w: 0.42, h: 0.24, d: 0.30, x: 0.26,  y: 0.32, z: -0.26, rx: -0.20, ry: 0.65,  rz: 0.14,  dark: false },
    { name: 'ashlar_block_rear_r',  w: 0.38, h: 0.22, d: 0.28, x: -0.32, y: 0.30, z: -0.28, rx: -0.16, ry: -0.58, rz: -0.12, dark: true  },
    { name: 'ashlar_block_side_r',  w: 0.34, h: 0.19, d: 0.25, x: -0.46, y: 0.17, z: -0.02, rx: 0.08,  ry: 1.15,  rz: 0.18,  dark: true  }
  ];

  for (const b of blockDefs) {
    const bw = b.w * L.S;
    const bh = b.h * L.S;
    const bd = b.d * L.S;
    const bGeo = bakeConvexEdgeHighlight(makeRoundedBox(bw, bh, bd, 0.024 * L.S, {
      segments: 2,
      smoothness: L.stoneSmooth,
      taper: 0.94
    }));
    const mesh = markNamedPart(makeMesh(b.name, bGeo, b.dark ? matStoneDark : matStone));
    const jitter = (rand() - 0.5) * 0.05;
    const px = b.x * L.moundRx;
    const pz = b.z * L.moundRz;
    const minSafeY = bh * 0.54 + 0.02 * L.S;
    const py = Math.max(minSafeY, b.y * L.moundH * 1.35);
    mesh.position.set(px, py, pz);
    mesh.rotation.set(b.rx + jitter, b.ry + jitter, b.rz - jitter);
    animGroup.add(mesh);
    bGeo.dispose();
  }

  // ---- Carved Runic Keystone Slab (Front-Center Focal + Canvas Decal) ----
  const ksW = 0.28 * L.S;
  const ksH = 0.32 * L.S;
  const ksD = 0.11 * L.S;
  const ksPts = [
    [-ksW * 0.52,  ksH * 0.5],
    [ ksW * 0.52,  ksH * 0.5],
    [ ksW * 0.38, -ksH * 0.5],
    [-ksW * 0.38, -ksH * 0.5]
  ];
  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ksPts, ksD, 0.014 * L.S, {
    axis: 'z', cornerRadius: 0.014 * L.S, bevelSegments: 2
  }));
  const keystoneMesh = markNamedPart(makeMesh('rubble_keystone_slab', keystoneGeo, matStone));
  keystoneMesh.position.set(L.moundRx * 0.08, Math.max(ksH * 0.56, L.moundH * 0.52), L.moundRz * 0.44);
  keystoneMesh.rotation.set(-0.34, 0.18, -0.08);
  animGroup.add(keystoneMesh);
  keystoneGeo.dispose();

  mountSurfaceDecal('keystone_rune_decal', keystoneMesh, matKeystoneDecal, [ksW * 0.72, ksH * 0.72], {
    face: '+z',
    surfaceOffset: 0.0045 * L.S,
    conformToSurface: 'auto',
    parent: keystoneMesh
  });

  // ---- Secondary Structure 1: Shattered Fluted Pillar & Snapped Timber Beam ----
  if (L.hasBrokenPillar) {
    const colProfile = [
      [0, 0],
      [L.rPillar * 1.18, 0],
      [L.rPillar * 1.18, 0.05 * L.S],
      [L.rPillar * 1.02, 0.08 * L.S],
      [L.rPillar * 0.96, L.pillarLen * 0.52],
      [L.rPillar * 0.92, L.pillarLen * 0.92],
      [L.rPillar * 0.76, L.pillarLen],
      [0, L.pillarLen]
    ];
    const pillarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(colProfile, 10, null, 28)));
    const pillarMesh = markNamedPart(makeMesh('broken_pillar_drum', pillarGeo, matStone));
    pillarMesh.position.set(-L.moundRx * 0.34, L.moundH * 0.58, -L.moundRz * 0.14);
    pillarMesh.rotation.set(0.54, 0.48, -0.82);
    animGroup.add(pillarMesh);
    pillarGeo.dispose();

    const colRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rPillar * 1.24, 0],
      [L.rPillar * 1.24, 0.055 * L.S],
      [L.rPillar * 1.10, 0.075 * L.S],
      [0, 0.075 * L.S]
    ], 12, null, 30));
    const colRing = makeMesh('broken_pillar_collar', colRingGeo, matStoneDark);
    colRing.position.copy(pillarMesh.position);
    colRing.rotation.copy(pillarMesh.rotation);
    animGroup.add(colRing);
    colRingGeo.dispose();

    const capW = L.rPillar * 2.55;
    const capH = 0.11 * L.S;
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(capW, capH, capW, 0.018 * L.S, {
      segments: 2, smoothness: L.stoneSmooth, taper: 1.08
    }));
    const capMesh = markNamedPart(makeMesh('broken_pillar_capital', capGeo, matStone));
    capMesh.position.set(L.moundRx * 0.48, Math.max(capH * 0.62, L.moundH * 0.34), -L.moundRz * 0.10);
    capMesh.rotation.set(0.18, -0.35, -0.26);
    animGroup.add(capMesh);
    capGeo.dispose();

    const capNeckGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [L.rPillar * 0.94, 0],
      [L.rPillar * 1.06, 0.09 * L.S],
      [0, 0.09 * L.S]
    ], 10, null, 28)));
    const capNeck = makeMesh('broken_pillar_capital_neck', capNeckGeo, matStoneDark);
    capNeck.position.set(L.moundRx * 0.46, capMesh.position.y + capH * 0.42, -L.moundRz * 0.10);
    capNeck.rotation.copy(capMesh.rotation);
    animGroup.add(capNeck);
    capNeckGeo.dispose();

    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamLen, L.beamH, L.beamW, 0.016 * L.S, {
      segments: 2, smoothness: 2.4, taper: 0.96
    }));
    const beamMesh = markNamedPart(makeMesh('snapped_timber_beam', beamGeo, matWood));
    beamMesh.position.set(L.moundRx * 0.18, L.moundH * 0.86, -L.moundRz * 0.06);
    beamMesh.rotation.set(0.12, -0.44, 0.48);
    animGroup.add(beamMesh);
    beamGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * L.S, L.beamH + 0.020 * L.S, L.beamW + 0.020 * L.S, 0.008 * L.S, 1, 3.0));
    const rivetGeo = new THREE.SphereGeometry(0.011 * L.S, 8, 6);
    for (const [sIdx, sFrac] of [[-0.28, -0.28], [0.24, 0.24]].entries()) {
      const strap = makeMesh(`timber_iron_strap_${sIdx + 1}`, strapGeo, matIron);
      strap.position.set(sFrac[0] * L.beamLen, 0, 0);
      beamMesh.add(strap);

      for (const sz of [-1, 1]) {
        const rv = makeMesh(`timber_strap_rivet_${sIdx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(sFrac[0] * L.beamLen, 0.01 * L.S, sz * (L.beamW * 0.5 + 0.012 * L.S));
        beamMesh.add(rv);
      }
    }
    strapGeo.dispose();
    rivetGeo.dispose();
  }

  // ---- Secondary Structure 2: Bent Iron Dungeon Grate & Glowing Crystal Relic ----
  if (L.hasDungeonRelic) {
    const grateTopA = [-L.moundRx * 0.58, L.moundH * 0.44, L.moundRz * 0.34];
    const grateTopB = [-L.moundRx * 0.24, L.moundH * 0.72, L.moundRz * 0.18];
    const grateBotA = [-L.moundRx * 0.50, L.moundH * 0.14, L.moundRz * 0.52];
    const grateBotB = [-L.moundRx * 0.18, L.moundH * 0.38, L.moundRz * 0.38];

    const rFrame = 0.020 * L.S;
    const rBar = 0.013 * L.S;
    markNamedPart(makeStrutBetween('relic_grate_rail_top', grateTopA, grateTopB, rFrame, matIron, { embed: 0.02 * L.S, parent: animGroup }));
    markNamedPart(makeStrutBetween('relic_grate_rail_bot', grateBotA, grateBotB, rFrame, matIron, { embed: 0.02 * L.S, parent: animGroup }));

    for (const [bi, frac] of [0.16, 0.50, 0.84].entries()) {
      const pTop = [
        grateTopA[0] + (grateTopB[0] - grateTopA[0]) * frac,
        grateTopA[1] + (grateTopB[1] - grateTopA[1]) * frac,
        grateTopA[2] + (grateTopB[2] - grateTopA[2]) * frac
      ];
      const pBot = [
        grateBotA[0] + (grateBotB[0] - grateBotA[0]) * frac,
        grateBotA[1] + (grateBotB[1] - grateBotA[1]) * frac,
        grateBotA[2] + (grateBotB[2] - grateBotA[2]) * frac
      ];
      makeStrutBetween(`relic_grate_bar_${bi + 1}`, pBot, pTop, rBar, matIron, { embed: 0.015 * L.S, parent: animGroup });
    }

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.095 * L.S, 0],
      [0.105 * L.S, 0.032 * L.S],
      [0.082 * L.S, 0.055 * L.S],
      [0, 0.055 * L.S]
    ], 10, null, 28));
    const crystalX = L.moundRx * 0.30;
    const crystalY = L.moundH * 0.56;
    const crystalZ = L.moundRz * 0.14;
    const relicCollar = markNamedPart(makeMesh('relic_brass_socket', collarGeo, matBrass));
    relicCollar.position.set(crystalX, crystalY - 0.015 * L.S, crystalZ);
    relicCollar.rotation.set(0.14, 0.3, -0.18);
    animGroup.add(relicCollar);
    collarGeo.dispose();

    const shardDefs = [
      { name: 'relic_crystal_main',  r: 0.056, h: 0.24, ox: 0.00,  oy: 0.08, oz: 0.00,  rx: 0.12,  rz: -0.16 },
      { name: 'relic_crystal_sub_l', r: 0.038, h: 0.16, ox: 0.05,  oy: 0.05, oz: 0.03,  rx: 0.28,  rz: -0.42 },
      { name: 'relic_crystal_sub_r', r: 0.034, h: 0.14, ox: -0.05, oy: 0.04, oz: -0.02, rx: -0.18, rz: 0.34  }
    ];
    for (const sh of shardDefs) {
      const shGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [sh.r * 0.72 * L.S, 0],
        [sh.r * L.S, sh.h * 0.45 * L.S],
        [0, sh.h * L.S]
      ], 6, null, 20)));
      const shMesh = makeMesh(sh.name, shGeo, matRuneGlow, false);
      shMesh.position.set(crystalX + sh.ox * L.S, crystalY + sh.oy * L.S - 0.04 * L.S, crystalZ + sh.oz * L.S);
      shMesh.rotation.set(sh.rx, rand() * 0.6, sh.rz);
      animGroup.add(shMesh);
      shGeo.dispose();
    }
  }

  // ---- Tertiary Details: Perimeter Faceted Boulders, Moss Patches & Pebbles ----
  const boulderDefs = [
    { ang: 0.28,  rad: 0.78, sz: 0.16, sy: 0.72, dark: false, seed: 31 },
    { ang: 1.05,  rad: 0.82, sz: 0.18, sy: 0.68, dark: true,  seed: 37 },
    { ang: 1.85,  rad: 0.76, sz: 0.15, sy: 0.74, dark: false, seed: 41 },
    { ang: 2.55,  rad: 0.84, sz: 0.19, sy: 0.66, dark: true,  seed: 43 },
    { ang: 3.38,  rad: 0.80, sz: 0.17, sy: 0.70, dark: false, seed: 47 },
    { ang: 4.15,  rad: 0.78, sz: 0.16, sy: 0.72, dark: true,  seed: 53 },
    { ang: 4.92,  rad: 0.82, sz: 0.18, sy: 0.68, dark: false, seed: 59 },
    { ang: 5.68,  rad: 0.76, sz: 0.15, sy: 0.74, dark: true,  seed: 61 }
  ];

  for (const [idx, bd] of boulderDefs.entries()) {
    const rB = bd.sz * L.S;
    const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rB, {
      wSeg: 7, hSeg: 5, amp: 0.18, freq: 2.4, scaleX: 1.18, scaleY: bd.sy, scaleZ: 0.94, seed: bd.seed
    })));
    const bMesh = makeMesh(`perimeter_boulder_${idx + 1}`, bGeo, bd.dark ? matStoneDark : matStone);
    bMesh.position.set(
      Math.cos(bd.ang) * L.moundRx * bd.rad,
      rB * bd.sy * 0.78,
      Math.sin(bd.ang) * L.moundRz * bd.rad
    );
    bMesh.rotation.set((rand() - 0.5) * 0.35, bd.ang * 1.3, (rand() - 0.5) * 0.35);
    animGroup.add(bMesh);
    bGeo.dispose();
  }

  const mossDefs = [
    { x: 0.22,  y: 0.74, z: 0.18,  rx: 0.14, sy: 0.42, seed: 71 },
    { x: -0.28, y: 0.68, z: 0.12,  rx: 0.13, sy: 0.38, seed: 73 },
    { x: 0.08,  y: 0.78, z: -0.24, rx: 0.15, sy: 0.40, seed: 79 },
    { x: -0.14, y: 0.46, z: -0.44, rx: 0.12, sy: 0.36, seed: 83 }
  ];
  for (const [mIdx, mp] of mossDefs.entries()) {
    const mGeo = makeSmoothBlob(mp.rx * L.S, {
      wSeg: 9, hSeg: 6, amp: 0.15, freq: 3.1, scaleX: 1.28, scaleY: mp.sy, scaleZ: 1.12, seed: mp.seed
    });
    const mMesh = makeMesh(`rubble_moss_patch_${mIdx + 1}`, mGeo, matMoss);
    mMesh.position.set(mp.x * L.moundRx, mp.y * L.moundH, mp.z * L.moundRz);
    mMesh.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
    animGroup.add(mMesh);
    mGeo.dispose();
  }

  for (let i = 0; i < 6; i++) {
    const ang = i * (Math.PI / 3) + 0.52;
    const rPeb = (0.055 + (i % 3) * 0.014) * L.S;
    const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rPeb, {
      wSeg: 6, hSeg: 4, amp: 0.16, freq: 2.5, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.92, seed: 97 + i * 7
    })));
    const pMesh = makeMesh(`scatter_pebble_${i + 1}`, pGeo, i % 2 === 0 ? matStone : matStoneDark);
    pMesh.position.set(
      Math.cos(ang) * L.moundRx * 0.96,
      rPeb * 0.55,
      Math.sin(ang) * L.moundRz * 0.96
    );
    pMesh.rotation.set(0, ang, 0);
    animGroup.add(pMesh);
    pGeo.dispose();
  }

  // ---- Sockets & Colliders ----
  addSocket('top_stack', animGroup, [0, L.peakY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.moundRx * 0.32, L.moundH * 0.62, L.moundRz * 0.38], [0, 0.35, 0], {
    accepts: ['pickup', 'weapon_melee', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.moundRx * 0.34, L.moundH * 0.52, -L.moundRz * 0.30], [0, -2.4, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_rubble_pile_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_rubble_pile_crown',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.moundH * 0.78, 0],
    halfExtents: [L.moundRx * 0.58, L.moundH * 0.52, L.moundRz * 0.56],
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