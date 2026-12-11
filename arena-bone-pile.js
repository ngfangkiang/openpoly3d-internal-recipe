// Asset: arena_bone_pile | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'arena_bone_pile',
  name: 'Arena Bone Pile',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'environmental_cover', 'loot_marker', 'customizable_colorway'],
  sceneTags: ['dungeon', 'arena', 'bones', 'skull', 'gladiator', 'debris', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crest of the bone mound for placing torches, banners, or loot pickups',
    weapon_slot: 'Upper-right mound slot for planting a spear, sword, or arena standard',
    front_entry: 'Front ground approach anchor for status runes or loot drops'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunbleached_sand',
      options: ['sunbleached_sand', 'crypt_ash', 'cursed_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pileRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.55,
      max: 1.10,
      step: 0.05
    },
    skullCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 5,
      step: 1
    },
    hasArenaRelics: {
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
      label: 'Sunbleached Arena Pile',
      values: { colorway: 'sunbleached_sand', accentColor: '', pileRadius: 0.78, skullCount: 3, hasArenaRelics: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Crypt Scatter',
      values: { colorway: 'crypt_ash', accentColor: '', pileRadius: 0.55, skullCount: 1, hasArenaRelics: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Obsidian Pit',
      values: { colorway: 'cursed_obsidian', accentColor: '', pileRadius: 1.10, skullCount: 5, hasArenaRelics: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Spectral Night Mound',
      values: { colorway: 'crypt_ash', accentColor: '#00E5FF', pileRadius: 0.85, skullCount: 4, hasArenaRelics: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bare Ossuary',
      values: { colorway: 'sunbleached_sand', accentColor: '#FF9E2C', pileRadius: 0.95, skullCount: 5, hasArenaRelics: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'gladiator_iron_brazier',
    'cracked_arena_pillar',
    'spiked_arena_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeImplicitBlob, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    buildSculptedWeaponGrip, buildHeroBlade,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunbleached_sand', 'crypt_ash', 'cursed_obsidian'], 'sunbleached_sand');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pileRadius = clamp(options.pileRadius, 0.55, 1.10, 0.78);
  const skullCount = clampInt(options.skullCount, 1, 5, 3);
  const hasArenaRelics = options.hasArenaRelics !== undefined ? Boolean(options.hasArenaRelics) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pileRadius, skullCount, hasArenaRelics, nightMode, scale: scaleVal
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
    sunbleached_sand: {
      sand: '#C2A070',
      stone: '#847B70',
      bone: '#ECE2CE',
      boneAged: '#CFC1A6',
      wood: '#7A4F2B',
      cloth: '#A63440',
      iron: '#454A52',
      brass: '#C99646',
      socketDark: '#261D19',
      glow: '#FF9E2C'
    },
    crypt_ash: {
      sand: '#585D66',
      stone: '#6D7480',
      bone: '#DCE0E6',
      boneAged: '#A9B0BA',
      wood: '#54453B',
      cloth: '#5F4678',
      iron: '#363C47',
      brass: '#96A0AD',
      socketDark: '#191D24',
      glow: '#00E5FF'
    },
    cursed_obsidian: {
      sand: '#3E363B',
      stone: '#4E464D',
      bone: '#D8C6B0',
      boneAged: '#9C8A78',
      wood: '#4B3228',
      cloth: '#8F2D38',
      iron: '#2E323A',
      brass: '#A67C42',
      socketDark: '#1B1418',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunbleached_sand;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPile = pileRadius * S;
  const moundH = 0.40 * S * (0.82 + 0.24 * (pileRadius / 0.78));
  const rSkull = 0.115 * S;
  const rShield = 0.25 * S;
  const femurLen = 0.36 * S;
  const rFemur = 0.022 * S;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rPile, moundH, rSkull, rShield, femurLen, rFemur, smoothVal,
    skullCount, hasArenaRelics
  });

  const matSand = makeMat('mat_mound_sand', 'stone_mineral', {
    color: pal.sand, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matBone = makeMat('mat_bone_primary', 'organic_skin', {
    color: pal.bone, roughness: 0.50, metalness: 0.02,
    microTexture: true, microKind: 'horn_bone', aoMode: 'warm'
  });
  const matBoneAged = makeMat('mat_bone_aged', 'organic_skin', {
    color: pal.boneAged, roughness: 0.62, metalness: 0.02,
    microTexture: true, microKind: 'horn_bone', aoMode: 'warm'
  });
  const matWood = makeMat('mat_shield_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matCloth = makeMat('mat_arena_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_arena_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSocketGlow = makeMat('mat_socket_glow', 'emissive_core', {
    color: nightMode ? glowHex : pal.socketDark,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.04,
    dayEmissive: pal.socketDark,
    dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunbleached_sand;
    const gHex = rHex(applied.accentColor, p.glow);
    const isNight = Boolean(applied.nightMode);
    if (matByName.mat_mound_sand) matByName.mat_mound_sand.color.set(p.sand);
    if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
    if (matByName.mat_bone_primary) matByName.mat_bone_primary.color.set(p.bone);
    if (matByName.mat_bone_aged) matByName.mat_bone_aged.color.set(p.boneAged);
    if (matByName.mat_shield_wood) matByName.mat_shield_wood.color.set(p.wood);
    if (matByName.mat_arena_cloth) matByName.mat_arena_cloth.color.set(p.cloth);
    if (matByName.mat_arena_iron) matByName.mat_arena_iron.color.set(p.iron);
    if (matByName.mat_arena_brass) matByName.mat_arena_brass.color.set(p.brass);
    if (matByName.mat_socket_glow) {
      matByName.mat_socket_glow.color.set(isNight ? gHex : p.socketDark);
      setDayEmissive(matByName.mat_socket_glow, p.socketDark, 0.04);
      setNightEmissive(matByName.mat_socket_glow, gHex, 1.45);
    }
  });

  // 1. Primary Arena Sand Mound (watertight flat-bottom lathe + organic upper crest)
  const moundProfile = [
    [0, 0],
    [L.rPile * 1.02, 0],
    [L.rPile * 0.96, L.moundH * 0.14],
    [L.rPile * 0.78, L.moundH * 0.42],
    [L.rPile * 0.52, L.moundH * 0.74],
    [L.rPile * 0.24, L.moundH * 0.94],
    [0, L.moundH]
  ];
  const moundGeo = makeLatheProfile(moundProfile, 16, [1.04, 1.0, 0.96], 45);
  const moundMesh = markNamedPart(makeMesh('arena_mound_base', moundGeo, matSand));
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const humpGeo = makeSmoothBlob(L.rPile * 0.56, {
    wSeg: 12, hSeg: 8, amp: 0.12, freq: 2.6, scaleX: 1.05, scaleY: 0.48, scaleZ: 0.94, seed: 11
  });
  const humpMesh = markNamedPart(makeMesh('arena_mound_crest', humpGeo, matSand));
  humpMesh.position.set(-0.04 * L.rPile, L.moundH * 0.56, 0.03 * L.rPile);
  animGroup.add(humpMesh);
  humpGeo.dispose();

  // Perimeter faceted arena rubble stones (4-quadrant 360-degree grounding)
  const stoneSpecs = [
    [1,  0.76,  0.34, 0.14, 0.08, 0.12, 0.25],
    [2, -0.72,  0.44, 0.12, 0.07, 0.11, -0.40],
    [3, -0.68, -0.52, 0.15, 0.09, 0.13, 0.85],
    [4,  0.64, -0.58, 0.13, 0.08, 0.12, -0.70]
  ];
  for (const [idx, nx, nz, sx, sy, sz, ry] of stoneSpecs) {
    const stGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(1.0, {
      wSeg: 7, hSeg: 5, amp: 0.16, freq: 2.4, scaleX: sx * S, scaleY: sy * S, scaleZ: sz * S, seed: 20 + idx
    })));
    const stMesh = makeMesh(`arena_rubble_stone_${idx}`, stGeo, matStone);
    stMesh.position.set(nx * L.rPile, sy * S * 0.62, nz * L.rPile);
    stMesh.rotation.set((rand() - 0.5) * 0.12, ry, (rand() - 0.5) * 0.12);
    animGroup.add(stMesh);
    stGeo.dispose();
  }

  // Broken colosseum floor slab protruding at rear-left with weathered arena numeral decal
  const slabPts = [
    [-0.17 * S, -0.11 * S], [0.15 * S, -0.13 * S], [0.19 * S, 0.04 * S],
    [0.06 * S, 0.14 * S], [-0.14 * S, 0.11 * S]
  ];
  const slabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(slabPts, 0.055 * S, 0.010 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const slabMesh = markNamedPart(makeMesh('arena_broken_slab', slabGeo, matStone));
  slabMesh.position.set(-L.rPile * 0.42, L.moundH * 0.42, -L.rPile * 0.44);
  slabMesh.rotation.set(0.24, 0.48, -0.18);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  const matSlabDecal = makeCanvasDecal('mat_arena_slab_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A3B2C';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#524030';
    ctx2d.font = 'bold 54px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('XIV', w * 0.5, h * 0.52, w - 40);
  }, { width: 128, height: 128, roughness: 0.85, metalness: 0.02 });
  mountSurfaceDecal('arena_slab_numeral', slabMesh, matSlabDecal, [0.20 * S, 0.16 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: slabMesh
  });

  // 2. Sculpted Ribcage Arch & Vertebrae Spine (Secondary organic silhouette + back_34 detail)
  const ribGroup = markNamedPart(makeGroup('ribcage_arch_group'));
  animGroup.add(ribGroup);
  for (let i = 0; i < 5; i++) {
    const t = (i - 2) / 2;
    const span = (0.30 - Math.abs(t) * 0.045) * S;
    const archH = (0.28 - Math.abs(t) * 0.032) * S;
    const zOff = t * 0.085 * S;
    const ribPts = [
      [-span * 0.58, -0.02 * S, zOff],
      [-span * 0.46, archH * 0.62, zOff - 0.02 * S],
      [-span * 0.08, archH, zOff - 0.01 * S],
      [span * 0.34, archH * 0.72, zOff + 0.01 * S],
      [span * 0.52, 0.02 * S, zOff + 0.02 * S]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.015 * S, 0.019 * S, 0.016 * S, 0.013 * S, 0.010 * S], 12, 7, {
      profile: 'd_trim', capEnds: true
    });
    const ribMesh = makeMesh(`arena_rib_${i + 1}`, ribGeo, i % 2 === 0 ? matBone : matBoneAged);
    ribMesh.position.set(L.rPile * 0.10, L.moundH * 0.44, -L.rPile * 0.06);
    ribMesh.rotation.set(0.14 + (rand() - 0.5) * 0.06, -0.35, -0.22 + (rand() - 0.5) * 0.06);
    ribGroup.add(ribMesh);
    ribGeo.dispose();
  }

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.046 * S, 0.056 * S, 0.012 * S, 1, L.smoothVal, 0.88));
  for (let i = 0; i < 4; i++) {
    const u = i / 3;
    const sp = makeMesh(`arena_vertebra_${i + 1}`, spineGeo, i % 2 === 0 ? matBoneAged : matBone);
    sp.position.set(
      (-0.18 + u * 0.34) * L.rPile,
      L.moundH * (0.76 - Math.abs(u - 0.5) * 0.32),
      (-0.34 + u * 0.18) * L.rPile
    );
    sp.rotation.set(0.22 * (u - 0.5), 0.55 + u * 0.25, -0.18 + (rand() - 0.5) * 0.08);
    animGroup.add(sp);
  }
  spineGeo.dispose();

  // 3. Crossed Femur / Long Bones (watertight dumbbell-profiled shafts)
  const hHalf = L.femurLen * 0.5;
  const femurProfile = [
    [0, -hHalf],
    [L.rFemur * 1.65, -hHalf + 0.012 * S],
    [L.rFemur * 1.82, -hHalf + 0.036 * S],
    [L.rFemur * 1.05, -hHalf + 0.068 * S],
    [L.rFemur * 0.92, 0],
    [L.rFemur * 1.05, hHalf - 0.068 * S],
    [L.rFemur * 1.82, hHalf - 0.036 * S],
    [L.rFemur * 1.65, hHalf - 0.012 * S],
    [0, hHalf]
  ];
  const femurGeo = makeLatheProfile(femurProfile, 10, [1.0, 1.0, 0.86], 45);
  const femurPlacements = [
    [1,  0.34, 0.38,  0.46,  1.26,  0.52,  0.18],
    [2, -0.36, 0.34,  0.48,  1.32, -0.68, -0.14],
    [3,  0.52, 0.24, -0.18,  1.38,  1.42,  0.22],
    [4, -0.54, 0.22, -0.10,  1.44, -1.25, -0.18],
    [5,  0.04, 0.56,  0.24,  1.18,  0.18,  0.34],
    [6,  0.16, 0.28, -0.52,  1.34,  2.42, -0.24]
  ];
  for (const [idx, nx, ny, nz, rx, ry, rz] of femurPlacements) {
    const fMesh = makeMesh(`arena_femur_${idx}`, femurGeo, idx % 2 === 0 ? matBoneAged : matBone);
    fMesh.position.set(nx * L.rPile, Math.max(0.055 * S, ny * L.moundH), nz * L.rPile);
    fMesh.rotation.set(rx + (rand() - 0.5) * 0.08, ry, rz + (rand() - 0.5) * 0.08);
    animGroup.add(fMesh);
  }
  femurGeo.dispose();

  // 4. Hero Sculpted Skulls (implicit-blob cranium/cheeks + sculpted jaw + recessed glowing eye sockets)
  const skullGeo = makeImplicitBlob([
    { op: 'add', pos: [0, 0.032 * S, -0.012 * S], r: L.rSkull * 0.98, k: 0.05 * S },
    { op: 'add', pos: [-L.rSkull * 0.44, -0.020 * S, L.rSkull * 0.42], r: L.rSkull * 0.44, k: 0.04 * S },
    { op: 'add', pos: [L.rSkull * 0.44, -0.020 * S, L.rSkull * 0.42], r: L.rSkull * 0.44, k: 0.04 * S },
    { op: 'add', pos: [0, -0.046 * S, L.rSkull * 0.54], r: L.rSkull * 0.48, k: 0.04 * S },
    { op: 'sub', pos: [-L.rSkull * 0.36, 0.006 * S, L.rSkull * 0.86], r: L.rSkull * 0.28, k: 0.015 * S },
    { op: 'sub', pos: [L.rSkull * 0.36, 0.006 * S, L.rSkull * 0.86], r: L.rSkull * 0.28, k: 0.015 * S }
  ], { resolution: 16, blend: 0.035 * S, creaseAO: 0.25, seed: 3 });
  const jawGeo = makeRoundedBox(L.rSkull * 0.82, L.rSkull * 0.34, L.rSkull * 0.58, 0.012 * S, 1, L.smoothVal, 0.84);
  const eyeGeo = new THREE.SphereGeometry(L.rSkull * 0.20, 8, 6);

  const skullLayouts = [
    { nx:  0.04, ny: 0.94, nz:  0.22, rot: [-0.22,  0.18,  0.10], sc: 1.06, mat: matBone },
    { nx:  0.42, ny: 0.44, nz:  0.34, rot: [-0.14,  0.88, -0.18], sc: 0.94, mat: matBoneAged },
    { nx: -0.34, ny: 0.52, nz: -0.26, rot: [-0.18, -2.35,  0.14], sc: 0.96, mat: matBone },
    { nx: -0.46, ny: 0.36, nz:  0.32, rot: [-0.12, -0.78, -0.22], sc: 0.88, mat: matBoneAged },
    { nx:  0.38, ny: 0.38, nz: -0.38, rot: [-0.16,  2.28,  0.16], sc: 0.90, mat: matBone }
  ];

  for (let i = 0; i < L.skullCount; i++) {
    const sk = skullLayouts[i];
    const skGroup = markNamedPart(makeGroup(`arena_skull_${i + 1}`));
    skGroup.position.set(sk.nx * L.rPile, Math.max(L.rSkull * 0.72, sk.ny * L.moundH), sk.nz * L.rPile);
    skGroup.rotation.set(sk.rot[0], sk.rot[1], sk.rot[2]);
    skGroup.scale.setScalar(sk.sc);
    animGroup.add(skGroup);

    const cranium = makeMesh(`arena_skull_${i + 1}_cranium`, skullGeo, sk.mat);
    skGroup.add(cranium);

    const jaw = makeMesh(`arena_skull_${i + 1}_jaw`, jawGeo, sk.mat === matBone ? matBoneAged : matBone);
    jaw.position.set(0, -L.rSkull * 0.56, L.rSkull * 0.38);
    jaw.rotation.x = 0.14;
    skGroup.add(jaw);

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const eyeOrb = makeMesh(`arena_skull_${i + 1}_eye_${sideTag}`, eyeGeo, matSocketGlow, false);
      eyeOrb.position.set(sx * L.rSkull * 0.34, 0.004 * S, L.rSkull * 0.72);
      skGroup.add(eyeOrb);
    }
  }
  skullGeo.dispose();
  jawGeo.dispose();
  eyeGeo.dispose();

  // 5. Hero Asymmetric Arena Relics (gladiator gladius, leaning round shield, torn pennant, iron shackle)
  if (L.hasArenaRelics) {
    // 5a. Jammed Gladiator Sword planted into upper-right crest
    const swordGroup = markNamedPart(makeGroup('gladiator_sword_relic'));
    swordGroup.position.set(L.rPile * 0.24, L.moundH * 0.76, -L.rPile * 0.06);
    swordGroup.rotation.set(0.16, -0.42, -0.26);
    animGroup.add(swordGroup);

    const bladeRes = buildHeroBlade({ metal: matIron, core: matBrass, emissive: matSocketGlow }, {
      scale: S * 0.62,
      length: 0.68,
      widthBase: 0.092,
      widthShoulder: 0.072,
      thickX: 0.022,
      hasFuller: true,
      hasRunes: false,
      name: 'arena_gladius_blade'
    });
    bladeRes.group.rotation.x = Math.PI;
    bladeRes.group.position.set(0, 0.12 * S, 0);
    swordGroup.add(bladeRes.group);

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.036 * S, 0.056 * S, 0.010 * S, 1, L.smoothVal));
    const guardMesh = makeMesh('arena_gladius_guard', guardGeo, matBrass);
    guardMesh.position.set(0, 0.12 * S, 0);
    swordGroup.add(guardMesh);
    guardGeo.dispose();

    const gripRes = buildSculptedWeaponGrip({ grip: matWood, metal: matBrass, gem: matSocketGlow }, {
      scale: S * 0.68,
      length: 0.24,
      radius: 0.026,
      wrapStyle: 'leather_spiral',
      name: 'arena_gladius_grip'
    });
    gripRes.group.position.set(0, 0.24 * S, 0);
    swordGroup.add(gripRes.group);

    // 5b. Leaning Round Arena Shield on front-left slope (bottom above y = 0.02 * S)
    const shieldGroup = markNamedPart(makeGroup('arena_shield_relic'));
    shieldGroup.position.set(-L.rPile * 0.52, L.rShield * 0.96, L.rPile * 0.36);
    shieldGroup.rotation.set(-0.34, 0.56, 0.18);
    animGroup.add(shieldGroup);

    const shieldProfile = [
      [0, -0.018 * S],
      [L.rShield * 0.94, -0.018 * S],
      [L.rShield, 0.004 * S],
      [L.rShield * 0.92, 0.026 * S],
      [L.rShield * 0.45, 0.042 * S],
      [0, 0.048 * S]
    ];
    const shieldGeo = makeLatheProfile(shieldProfile, 16, null, 38);
    shieldGeo.rotateX(Math.PI * 0.5);
    const shieldBody = makeMesh('arena_shield_body', shieldGeo, matWood);
    shieldGroup.add(shieldBody);
    shieldGeo.dispose();

    const shieldRimGeo = new THREE.TorusGeometry(L.rShield * 0.96, 0.018 * S, 8, 20);
    const shieldRim = makeMesh('arena_shield_rim', shieldRimGeo, matBrass);
    shieldRim.position.set(0, 0, 0.008 * S);
    shieldGroup.add(shieldRim);
    shieldRimGeo.dispose();

    const bossProfile = [
      [0, 0], [0.068 * S, 0], [0.064 * S, 0.018 * S], [0.036 * S, 0.042 * S], [0, 0.056 * S]
    ];
    const bossGeo = makeLatheProfile(bossProfile, 12, null, 32);
    bossGeo.rotateX(Math.PI * 0.5);
    const shieldBoss = makeMesh('arena_shield_boss', bossGeo, matIron);
    shieldBoss.position.set(0, 0, 0.034 * S);
    shieldGroup.add(shieldBoss);
    bossGeo.dispose();

    const matShieldDecal = makeCanvasDecal('mat_arena_shield_crest', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C99646';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#A63440';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - w * 0.28, cy - h * 0.28);
      ctx2d.lineTo(cx + w * 0.28, cy + h * 0.28);
      ctx2d.moveTo(cx + w * 0.28, cy - h * 0.28);
      ctx2d.lineTo(cx - w * 0.28, cy + h * 0.28);
      ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.62, metalness: 0.14, clipCircle: true });
    mountSurfaceDecal('arena_shield_crest', shieldBody, matShieldDecal, [L.rShield * 1.56, L.rShield * 1.56], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: shieldGroup
    });

    // 5c. Draped Torn Arena Cloth Pennant on rear-right slope
    const clothGeo = makeSubdividedSheet(0.30 * S, 0.42 * S, 0.012 * S, {
      segX: 6, segY: 8, topWidthRatio: 0.82, bottomWidthRatio: 1.15,
      curveZ: 0.06 * S, wrapCurvX: 1.1, pleatAmp: 0.014 * S, pleatCount: 3, centered: false
    });
    const clothMesh = markNamedPart(makeMesh('arena_cloth_banner', clothGeo, matCloth));
    clothMesh.position.set(L.rPile * 0.28, L.moundH * 0.72, -L.rPile * 0.18);
    clothMesh.rotation.set(-0.78, 2.38, 0.16);
    animGroup.add(clothMesh);
    clothGeo.dispose();

    // 5d. Chunky Iron Shackle & Chain Links trailing on front-right slope
    const shackleGeo = new THREE.TorusGeometry(0.056 * S, 0.014 * S, 8, 14);
    const shackleMesh = markNamedPart(makeMesh('arena_iron_shackle', shackleGeo, matIron));
    shackleMesh.position.set(L.rPile * 0.56, 0.075 * S, L.rPile * 0.48);
    shackleMesh.rotation.set(1.22, 0.45, 0.12);
    animGroup.add(shackleMesh);
    shackleGeo.dispose();

    const linkGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 6, 12);
    for (let li = 0; li < 3; li++) {
      const link = makeMesh(`arena_chain_link_${li + 1}`, linkGeo, matIron);
      link.position.set(
        L.rPile * (0.48 - li * 0.08),
        (0.095 + li * 0.042) * S,
        L.rPile * (0.44 - li * 0.05)
      );
      link.rotation.set(li % 2 === 0 ? 1.35 : 0.35, 0.55 + li * 0.18, 0.22);
      animGroup.add(link);
    }
    linkGeo.dispose();
  }

  // Standard sockets & analytical collider
  addSocket('top_stack', animGroup, [0, L.moundH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('weapon_slot', animGroup, [L.rPile * 0.24, L.moundH * 0.76, -L.rPile * 0.06], [0, 0, 0], {
    accepts: ['weapon_melee', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rPile + 0.10 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_arena_bone_pile',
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