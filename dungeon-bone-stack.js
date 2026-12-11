// Asset: dungeon_bone_stack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'dungeon_bone_stack',
  name: 'Dungeon Bone Stack',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'dungeon_scatter', 'loot_marker', 'customizable_colorway'],
  sceneTags: ['dungeon', 'bone', 'skull', 'crypt', 'catacomb', 'prop', 'fantasy', 'ossuary'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the bone mound for candles, quest items, or spirit wisps',
    relic_slot: 'Right-rear flank anchor for embedded dungeon weapons or banners',
    front_entry: 'Front flagstone ledge for small offerings or loot pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'catacomb_ivory',
      options: ['catacomb_ivory', 'mossy_crypt', 'cursed_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pileRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.50,
      max: 0.90,
      step: 0.05
    },
    skullCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 1,
      max: 5,
      step: 1
    },
    hasRelicAndCandle: {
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
      label: 'Catacomb Ossuary Stack',
      values: { colorway: 'catacomb_ivory', accentColor: '', pileRadius: 0.68, skullCount: 3, hasRelicAndCandle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Crypt Scatter',
      values: { colorway: 'mossy_crypt', accentColor: '', pileRadius: 0.50, skullCount: 1, hasRelicAndCandle: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Bone Cairn',
      values: { colorway: 'catacomb_ivory', accentColor: '', pileRadius: 0.90, skullCount: 5, hasRelicAndCandle: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cursed Soul Ossuary',
      values: { colorway: 'cursed_obsidian', accentColor: '#00E5FF', pileRadius: 0.72, skullCount: 4, hasRelicAndCandle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Mossy Bone Bed',
      values: { colorway: 'mossy_crypt', accentColor: '#FF9E2C', pileRadius: 0.80, skullCount: 2, hasRelicAndCandle: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_iron_cage',
    'stone_crypt_sarcophagus',
    'wall_mounted_torch',
    'dungeon_cobweb_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeDiamondBlade, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['catacomb_ivory', 'mossy_crypt', 'cursed_obsidian'], 'catacomb_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pileRadius = clamp(options.pileRadius, 0.50, 0.90, 0.68);
  const skullCount = clampInt(options.skullCount, 1, 5, 3);
  const hasRelicAndCandle = options.hasRelicAndCandle !== undefined ? Boolean(options.hasRelicAndCandle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pileRadius, skullCount, hasRelicAndCandle, nightMode, scale: scaleVal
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
    catacomb_ivory: {
      bone: '#EAE0CA',
      boneAged: '#CBB898',
      stone: '#6B727E',
      ash: '#484952',
      iron: '#434A54',
      brass: '#D4A24C',
      wax: '#F6EBD8',
      socket: '#242026',
      ember: '#FF9E2C'
    },
    mossy_crypt: {
      bone: '#DCE0CB',
      boneAged: '#AEB396',
      stone: '#5E6C64',
      ash: '#3E4842',
      iron: '#464C48',
      brass: '#B89B54',
      wax: '#E8E3CD',
      socket: '#1E2420',
      ember: '#56E39F'
    },
    cursed_obsidian: {
      bone: '#D4D2E0',
      boneAged: '#9C98B0',
      stone: '#424454',
      ash: '#2B2B38',
      iron: '#343846',
      brass: '#9EA8B8',
      wax: '#D8D4E8',
      socket: '#171522',
      ember: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.catacomb_ivory;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rPile = pileRadius * S;
  const plinthH = 0.068 * S;
  const plinthW = rPile * 2.08;
  const plinthD = rPile * 1.94;
  const moundH = 0.28 * S + (pileRadius - 0.50) * 0.24 * S;
  const rSkull = 0.115 * S;
  const rFemur = 0.024 * S;
  const femurLen = 0.36 * S + (pileRadius - 0.50) * 0.16 * S;
  const rCandle = 0.036 * S;
  const candleH = 0.145 * S;

  const L = strictLayout({
    S,
    rPile,
    plinthH,
    plinthW,
    plinthD,
    moundH,
    rSkull,
    rFemur,
    femurLen,
    rCandle,
    candleH,
    skullCount,
    hasRelicAndCandle
  });

  const matBone = makeMat('mat_bone_ivory', 'organic_skin', {
    color: pal.bone,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'horn_bone',
    aoMode: 'warm'
  });
  const matBoneAged = makeMat('mat_bone_aged', 'secondary_trim', {
    color: pal.boneAged,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'horn_bone',
    aoMode: 'warm'
  });
  const matStone = makeMat('mat_crypt_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matAsh = makeMat('mat_mound_ash', 'primary_surface', {
    color: pal.ash,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone'
  });
  const matIron = makeMat('mat_rusted_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_aged_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matWax = makeMat('mat_candle_wax', 'cloth_accent', {
    color: pal.wax,
    roughness: 0.44,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matSocket = makeMat('mat_skull_socket', 'secondary_trim', {
    color: pal.socket,
    roughness: 0.86,
    metalness: 0.02
  });
  const matEmber = makeMat('mat_soul_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.catacomb_ivory;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_bone_ivory) matByName.mat_bone_ivory.color.set(p.bone);
    if (matByName.mat_bone_aged) matByName.mat_bone_aged.color.set(p.boneAged);
    if (matByName.mat_crypt_stone) matByName.mat_crypt_stone.color.set(p.stone);
    if (matByName.mat_mound_ash) matByName.mat_mound_ash.color.set(p.ash);
    if (matByName.mat_rusted_iron) matByName.mat_rusted_iron.color.set(p.iron);
    if (matByName.mat_aged_brass) matByName.mat_aged_brass.color.set(p.brass);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_skull_socket) matByName.mat_skull_socket.color.set(p.socket);
    if (matByName.mat_soul_ember) {
      matByName.mat_soul_ember.color.set(eHex);
      setDayEmissive(matByName.mat_soul_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_soul_ember, eHex, 1.45);
    }
  });

  // 1. Primary Base: Cracked Crypt Flagstone Plinth + Rubble Stones + Ash Mound
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, {
    segments: 2,
    smoothness: 2.35,
    taper: 0.94
  }));
  const plinthMesh = markNamedPart(makeMesh('crypt_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPile * 0.82, L.plinthH * 0.62, L.rPile * 0.66, 0.014 * S, {
    segments: 2,
    smoothness: 2.4,
    taper: 0.92
  }));
  const slabDefs = [
    [-L.rPile * 0.42, L.plinthH * 0.72, -L.rPile * 0.34, 0.18],
    [L.rPile * 0.38, L.plinthH * 0.68, L.rPile * 0.30, -0.24],
    [L.rPile * 0.30, L.plinthH * 0.66, -L.rPile * 0.40, 0.42]
  ];
  for (const [idx, [sx, sy, sz, ry]] of slabDefs.entries()) {
    const slab = makeMesh(`crypt_flagstone_${idx + 1}`, slabGeo, matStone);
    slab.position.set(sx, sy, sz);
    slab.rotation.set(0, ry, 0);
    animGroup.add(slab);
  }
  slabGeo.dispose();

  const rubbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085 * S, {
    wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.16, freq: 2.8, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05, seed: 11
  })));
  const rubblePos = [
    [-L.rPile * 0.80, L.plinthH * 0.55, L.rPile * 0.52, 0.4],
    [L.rPile * 0.76, L.plinthH * 0.50, -L.rPile * 0.58, 1.3],
    [-L.rPile * 0.68, L.plinthH * 0.52, -L.rPile * 0.66, 2.1],
    [L.rPile * 0.82, L.plinthH * 0.48, L.rPile * 0.18, 0.9]
  ];
  for (const [idx, [rx, ry, rz, yaw]] of rubblePos.entries()) {
    const stone = makeMesh(`crypt_rubble_${idx + 1}`, rubbleGeo, matStone);
    stone.position.set(rx, ry, rz);
    stone.rotation.set(0, yaw, 0);
    stone.scale.setScalar(0.85 + (idx % 3) * 0.18);
    animGroup.add(stone);
  }
  rubbleGeo.dispose();

  const moundGeo = makeSmoothBlob(L.rPile * 0.76, {
    wSeg: lodSeg(14, 10),
    hSeg: lodSeg(10, 8),
    amp: 0.10,
    freq: 3.1,
    scaleX: 1.05,
    scaleY: L.moundH / (L.rPile * 0.76),
    scaleZ: 0.98,
    seed: 23
  });
  const moundMesh = markNamedPart(makeMesh('bone_pile_mound', moundGeo, matAsh));
  moundMesh.position.set(-0.02 * S, L.plinthH + L.moundH * 0.26, -0.02 * S);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  // Front plinth ossuary rune decal
  const matRuneDecal = makeCanvasDecal('mat_ossuary_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#383B44';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9EA4B0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DCD6C4';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#242026';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5 - 8, h * 0.42, 4.5, 0, Math.PI * 2);
    ctx2d.arc(w * 0.5 + 8, h * 0.42, 4.5, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#C9B898';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OSSUARY', w * 0.5, h * 0.84, w - 36);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.08 });

  const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.036 * S, 0.008 * S, {
    segments: 1, smoothness: 2.5
  }));
  const tabletMesh = markNamedPart(makeMesh('ossuary_rune_tablet', tabletGeo, matStone));
  tabletMesh.position.set(0, L.plinthH + 0.036 * S, L.plinthD * 0.44);
  tabletMesh.rotation.set(-0.24, 0, 0);
  animGroup.add(tabletMesh);
  tabletGeo.dispose();

  mountSurfaceDecal('ossuary_tablet_decal', tabletMesh, matRuneDecal, [0.20 * S, 0.088 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 2. Secondary Massing: Sculpted Stylized Femurs (Lathe + Condyle Knuckles)
  const halfLen = L.femurLen * 0.5;
  const rShaft = L.rFemur;
  const femurPairs = [
    [0, -halfLen],
    [rShaft * 1.48, -halfLen + 0.016 * S],
    [rShaft * 1.62, -halfLen + 0.038 * S],
    [rShaft * 1.12, -halfLen * 0.66],
    [rShaft * 0.88, -halfLen * 0.25],
    [rShaft * 0.84, 0],
    [rShaft * 0.88, halfLen * 0.25],
    [rShaft * 1.12, halfLen * 0.66],
    [rShaft * 1.62, halfLen - 0.038 * S],
    [rShaft * 1.48, halfLen - 0.016 * S],
    [0, halfLen]
  ];
  const femurGeo = makeLatheProfile(femurPairs, lodSeg(10, 8), [1, 1, 0.88], 42);
  const femurDefs = [
    [-L.rPile * 0.34, L.plinthH + L.moundH * 0.44, L.rPile * 0.26, 0.28, 0.55, 1.32, true],
    [L.rPile * 0.30, L.plinthH + L.moundH * 0.42, L.rPile * 0.28, -0.22, -0.48, 1.24, false],
    [-L.rPile * 0.24, L.plinthH + L.moundH * 0.68, -L.rPile * 0.16, 0.36, 1.12, 1.42, true],
    [L.rPile * 0.28, L.plinthH + L.moundH * 0.62, -L.rPile * 0.22, -0.32, 0.85, 1.38, false],
    [0.02 * S, L.plinthH + L.moundH * 0.76, L.rPile * 0.18, 0.18, 0.12, 1.54, true],
    [-L.rPile * 0.44, L.plinthH + L.moundH * 0.26, -L.rPile * 0.06, 0.12, -0.92, 1.48, false],
    [L.rPile * 0.44, L.plinthH + L.moundH * 0.24, L.rPile * 0.02, -0.15, 0.74, 1.46, true],
    [-0.04 * S, L.plinthH + L.moundH * 0.52, -L.rPile * 0.36, -0.30, 0.26, 1.52, false],
    [L.rPile * 0.14, L.plinthH + L.moundH * 0.84, -L.rPile * 0.04, 0.25, -0.62, 1.30, true]
  ];
  for (const [idx, [fx, fy, fz, rx, ry, rz, isBright]] of femurDefs.entries()) {
    const jitter = (rand() - 0.5) * 0.08;
    const bone = makeMesh(`dungeon_femur_${idx + 1}`, femurGeo, isBright ? matBone : matBoneAged);
    bone.position.set(fx, fy, fz);
    bone.rotation.set(rx + jitter, ry + jitter, rz);
    animGroup.add(bone);
  }
  femurGeo.dispose();

  // 3. Asymmetric Ribcage Arc on Rear-Left Flank (Silhouettes Front, Back-3/4 & Top-Down)
  const spinePts = [
    [-L.rPile * 0.42, L.plinthH + 0.06 * S, -L.rPile * 0.32],
    [-L.rPile * 0.34, L.plinthH + L.moundH * 0.66, -L.rPile * 0.28],
    [-L.rPile * 0.22, L.plinthH + L.moundH * 1.02, -L.rPile * 0.22],
    [-L.rPile * 0.12, L.plinthH + L.moundH * 1.18, -L.rPile * 0.14]
  ];
  const spineGeo = makeTaperedTube(spinePts, [0.032 * S, 0.028 * S, 0.024 * S, 0.020 * S], {
    tubularSeg: lodSeg(10, 8),
    radialSeg: lodSeg(8, 6),
    profile: 'round',
    capEnds: true
  });
  const spineMesh = markNamedPart(makeMesh('ribcage_spine', spineGeo, matBoneAged));
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const ribTiers = [0, 1, 2];
  for (const tier of ribTiers) {
    const u = 0.25 + tier * 0.28;
    const baseX = -L.rPile * (0.38 - tier * 0.08);
    const baseY = L.plinthH + L.moundH * (0.52 + tier * 0.26);
    const baseZ = -L.rPile * (0.29 - tier * 0.05);
    const ribSpan = (0.21 - tier * 0.025) * S;

    for (const sgn of [-1, 1]) {
      const ribPts = [
        [baseX, baseY, baseZ],
        [baseX + sgn * ribSpan * 0.56, baseY + 0.038 * S, baseZ + 0.065 * S],
        [baseX + sgn * ribSpan * 0.88, baseY - 0.015 * S, baseZ + 0.145 * S],
        [baseX + sgn * ribSpan * 0.52, baseY - 0.075 * S, baseZ + 0.195 * S]
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.015 * S, 0.013 * S, 0.011 * S, 0.008 * S], {
        tubularSeg: lodSeg(10, 8),
        radialSeg: lodSeg(6, 5),
        profile: 'ribbon',
        aspect: 1.35,
        capEnds: true
      });
      const rib = makeMesh(`ribcage_rib_${tier + 1}_${sgn > 0 ? 'l' : 'r'}`, ribGeo, matBone);
      animGroup.add(rib);
      ribGeo.dispose();
    }
    void u;
  }

  // 4. Stylized Dungeon Skulls (1..5 driven by skullCount)
  const craniumGeo = makeSmoothBlob(L.rSkull, {
    wSeg: lodSeg(12, 8),
    hSeg: lodSeg(10, 8),
    amp: 0.04,
    freq: 2.2,
    scaleX: 0.92,
    scaleY: 0.96,
    scaleZ: 1.06,
    seed: 41
  });
  const maxillaGeo = makeRoundedBox(L.rSkull * 1.08, L.rSkull * 0.62, L.rSkull * 0.78, 0.024 * S, {
    segments: 2,
    smoothness: 2.25,
    taper: 0.88
  });
  const eyeSocketGeo = new THREE.SphereGeometry(L.rSkull * 0.28, lodSeg(10, 8), lodSeg(8, 6));
  const noseSocketGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.rSkull * 0.14, L.rSkull * 0.26, 4)));
  const toothGeo = makeRoundedBox(L.rSkull * 0.18, L.rSkull * 0.22, L.rSkull * 0.14, 0.006 * S, { segments: 1, smoothness: 2.2 });
  const eyeSparkGeo = new THREE.SphereGeometry(L.rSkull * 0.10, 8, 6);

  const skullPlacements = [
    { pos: [0.02 * S, L.plinthH + L.moundH + L.rSkull * 0.62, 0.05 * S], rot: [-0.14, 0.24, -0.10], scale: 1.06, isHero: true },
    { pos: [-L.rPile * 0.36, L.plinthH + L.moundH * 0.56 + L.rSkull * 0.38, L.rPile * 0.30], rot: [0.16, -0.58, 0.22], scale: 0.92, isHero: false },
    { pos: [L.rPile * 0.34, L.plinthH + L.moundH * 0.50 + L.rSkull * 0.36, -L.rPile * 0.26], rot: [-0.10, 2.35, -0.16], scale: 0.94, isHero: false },
    { pos: [-L.rPile * 0.26, L.plinthH + L.moundH * 0.48 + L.rSkull * 0.34, -L.rPile * 0.38], rot: [0.12, -2.55, 0.14], scale: 0.88, isHero: false },
    { pos: [L.rPile * 0.42, L.plinthH + L.moundH * 0.36 + L.rSkull * 0.34, L.rPile * 0.22], rot: [0.22, 0.85, -0.26], scale: 0.86, isHero: false }
  ];

  for (let i = 0; i < L.skullCount; i++) {
    const sp = skullPlacements[i];
    const sGroup = new THREE.Group();
    sGroup.name = `dungeon_skull_${i + 1}`;
    sGroup.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
    sGroup.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
    sGroup.scale.setScalar(sp.scale);
    animGroup.add(sGroup);

    const cranium = markNamedPart(makeMesh(`skull_cranium_${i + 1}`, craniumGeo, i % 2 === 0 ? matBone : matBoneAged));
    sGroup.add(cranium);

    const maxilla = makeMesh(`skull_maxilla_${i + 1}`, maxillaGeo, i % 2 === 0 ? matBone : matBoneAged);
    maxilla.position.set(0, -L.rSkull * 0.56, L.rSkull * 0.36);
    sGroup.add(maxilla);

    for (const sgn of [-1, 1]) {
      const sock = makeMesh(`skull_eye_socket_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, eyeSocketGeo, matSocket, false);
      sock.position.set(sgn * L.rSkull * 0.36, -L.rSkull * 0.08, L.rSkull * 0.80);
      sock.scale.set(1.0, 1.05, 0.62);
      sGroup.add(sock);

      if (sp.isHero) {
        const spark = makeMesh(`skull_soul_spark_${sgn > 0 ? 'l' : 'r'}`, eyeSparkGeo, matEmber, false);
        spark.position.set(sgn * L.rSkull * 0.36, -L.rSkull * 0.08, L.rSkull * 0.90);
        sGroup.add(spark);
      }
    }

    const nose = makeMesh(`skull_nose_${i + 1}`, noseSocketGeo, matSocket, false);
    nose.position.set(0, -L.rSkull * 0.34, L.rSkull * 0.88);
    nose.rotation.set(0.18, 0, 0);
    sGroup.add(nose);

    for (const [ti, tx] of [-0.28, -0.09, 0.09, 0.28].entries()) {
      const tooth = makeMesh(`skull_tooth_${i + 1}_${ti + 1}`, toothGeo, matBone);
      tooth.position.set(tx * L.rSkull, -L.rSkull * 0.88, L.rSkull * 0.68);
      sGroup.add(tooth);
    }
  }
  craniumGeo.dispose();
  maxillaGeo.dispose();
  eyeSocketGeo.dispose();
  noseSocketGeo.dispose();
  toothGeo.dispose();
  eyeSparkGeo.dispose();

  // 5. Tertiary Iron Shackle & Chain Links (Front-Left Flank)
  const cuffGeo = new THREE.TorusGeometry(0.064 * S, 0.015 * S, 8, lodSeg(14, 10));
  const cuffMesh = markNamedPart(makeMesh('rusted_shackle_cuff', cuffGeo, matIron));
  cuffMesh.position.set(-L.rPile * 0.56, L.plinthH + 0.022 * S, L.rPile * 0.42);
  cuffMesh.rotation.set(Math.PI * 0.44, 0.35, 0.22);
  animGroup.add(cuffMesh);
  cuffGeo.dispose();

  const linkGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 6, lodSeg(10, 8));
  const linkOffsets = [
    [-L.rPile * 0.48, L.plinthH + 0.024 * S, L.rPile * 0.48, Math.PI * 0.5, 0.1, 0.4],
    [-L.rPile * 0.42, L.plinthH + 0.028 * S, L.rPile * 0.53, 0.35, 0.6, 0.2],
    [-L.rPile * 0.35, L.plinthH + 0.020 * S, L.rPile * 0.56, Math.PI * 0.48, -0.3, 0.1]
  ];
  for (const [idx, [lx, ly, lz, rx, ry, rz]] of linkOffsets.entries()) {
    const link = makeMesh(`shackle_chain_link_${idx + 1}`, linkGeo, matIron);
    link.position.set(lx, ly, lz);
    link.rotation.set(rx, ry, rz);
    animGroup.add(link);
  }
  linkGeo.dispose();

  const shackleRivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const shackleRivet = makeMesh('shackle_brass_pin', shackleRivetGeo, matBrass);
  shackleRivet.position.set(-L.rPile * 0.61, L.plinthH + 0.038 * S, L.rPile * 0.39);
  animGroup.add(shackleRivet);
  shackleRivetGeo.dispose();

  // 6. Optional Structure: Embedded Rusted Broadsword Relic + Melted Ritual Candle
  if (L.hasRelicAndCandle) {
    const swordGroup = new THREE.Group();
    swordGroup.name = 'embedded_relic_sword';
    swordGroup.position.set(L.rPile * 0.36, L.plinthH + L.moundH * 0.62, -L.rPile * 0.08);
    swordGroup.rotation.set(-0.24, -0.52, -0.34);
    animGroup.add(swordGroup);

    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.42 * S, 0.072 * S, 0.058 * S, 0.018 * S, 0.18));
    const bladeMesh = markNamedPart(makeMesh('relic_sword_blade', bladeGeo, matIron));
    bladeMesh.position.set(0, -0.18 * S, 0);
    swordGroup.add(bladeMesh);
    bladeGeo.dispose();

    const guardPts = [
      [-0.14 * S, -0.022 * S],
      [0.14 * S, -0.022 * S],
      [0.12 * S, 0.022 * S],
      [-0.12 * S, 0.022 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.038 * S, 0.007 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const guardMesh = markNamedPart(makeMesh('relic_sword_guard', guardGeo, matBrass));
    guardMesh.position.set(0, 0.24 * S, 0);
    swordGroup.add(guardMesh);
    guardGeo.dispose();

    const gripPairs = [
      [0, 0],
      [0.020 * S, 0.01 * S],
      [0.017 * S, 0.08 * S],
      [0.021 * S, 0.15 * S],
      [0, 0.16 * S]
    ];
    const gripGeo = makeLatheProfile(gripPairs, lodSeg(10, 8), null, 38);
    const gripMesh = makeMesh('relic_sword_grip', gripGeo, matIron);
    gripMesh.position.set(0, 0.25 * S, 0);
    swordGroup.add(gripMesh);
    gripGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    const pommelMesh = makeMesh('relic_sword_pommel', pommelGeo, matBrass);
    pommelMesh.position.set(0, 0.43 * S, 0);
    swordGroup.add(pommelMesh);
    pommelGeo.dispose();

    // Melted ritual candle on front-right flagstone corner
    const cX = L.rPile * 0.46;
    const cY = L.plinthH + 0.034 * S;
    const cZ = L.rPile * 0.36;

    const waxPoolGeo = makeSmoothBlob(L.rCandle * 1.85, {
      wSeg: lodSeg(10, 8), hSeg: lodSeg(6, 5), amp: 0.14, freq: 3.4, scaleX: 1.15, scaleY: 0.24, scaleZ: 1.05, seed: 77
    });
    const waxPool = makeMesh('ritual_wax_pool', waxPoolGeo, matWax);
    waxPool.position.set(cX, cY, cZ);
    animGroup.add(waxPool);
    waxPoolGeo.dispose();

    const candlePairs = [
      [0, 0],
      [L.rCandle * 1.08, 0.008 * S],
      [L.rCandle * 0.98, L.candleH * 0.55],
      [L.rCandle * 1.04, L.candleH * 0.92],
      [L.rCandle * 0.72, L.candleH],
      [0, L.candleH - 0.010 * S]
    ];
    const candleGeo = makeLatheProfile(candlePairs, lodSeg(12, 8), null, 40);
    const candleMesh = markNamedPart(makeMesh('ritual_candle_body', candleGeo, matWax));
    candleMesh.position.set(cX, cY, cZ);
    animGroup.add(candleMesh);
    candleGeo.dispose();

    const wickGeo = new THREE.CylinderGeometry(0.004 * S, 0.005 * S, 0.022 * S, 6);
    const wickMesh = makeMesh('ritual_candle_wick', wickGeo, matSocket, false);
    wickMesh.position.set(cX, cY + L.candleH + 0.004 * S, cZ);
    animGroup.add(wickMesh);
    wickGeo.dispose();

    const flamePairs = [
      [0, 0],
      [0.014 * S, 0.012 * S],
      [0.018 * S, 0.026 * S],
      [0.010 * S, 0.048 * S],
      [0, 0.068 * S]
    ];
    const flameGeo = makeLatheProfile(flamePairs, lodSeg(10, 8), null, 45);
    const flameMesh = markNamedPart(makeMesh('ritual_candle_flame', flameGeo, matEmber, false));
    flameMesh.position.set(cX, cY + L.candleH + 0.010 * S, cZ);
    animGroup.add(flameMesh);
    flameGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0.02 * S, L.plinthH + L.moundH + L.rSkull * 1.65, 0.05 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('relic_slot', animGroup, [L.rPile * 0.36, L.plinthH + L.moundH * 0.68, -L.rPile * 0.08], [0, 0, 0], {
    accepts: ['weapon_melee', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, L.plinthH + 0.02 * S, L.plinthD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_bone_stack_body',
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