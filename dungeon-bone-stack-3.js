// Asset: dungeon_bone_stack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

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
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_prop', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'bones', 'skull', 'crypt', 'ossuary', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the bone pile for stacking candles, relics, or quest markers',
    slot_1: 'Front-left flagstone alcove for dropped coins, potions, or small loot',
    slot_2: 'Front-right flagstone alcove for keys, scrolls, or small dungeon props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_ivory',
      options: ['aged_ivory', 'charred_catacomb', 'mossy_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.52,
      max: 1.08,
      step: 0.04
    },
    skullCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 5,
      step: 1
    },
    hasLanternAndChains: {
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
      label: 'Aged Ossuary Stack',
      values: {
        colorway: 'aged_ivory',
        accentColor: '',
        stackHeight: 0.78,
        skullCount: 3,
        hasLanternAndChains: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Small Charred Bone Pile',
      values: {
        colorway: 'charred_catacomb',
        accentColor: '',
        stackHeight: 0.56,
        skullCount: 1,
        hasLanternAndChains: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Mossy Catacomb Cairn',
      values: {
        colorway: 'mossy_crypt',
        accentColor: '',
        stackHeight: 1.04,
        skullCount: 5,
        hasLanternAndChains: true,
        nightMode: false,
        scale: 1.2
      }
    },
    night_or_state: {
      label: 'Cursed Soul-Lit Ossuary',
      values: {
        colorway: 'charred_catacomb',
        accentColor: '#00E5FF',
        stackHeight: 0.84,
        skullCount: 4,
        hasLanternAndChains: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Tall Unchained Bone Mound',
      values: {
        colorway: 'mossy_crypt',
        accentColor: '#FF9E2C',
        stackHeight: 0.92,
        skullCount: 2,
        hasLanternAndChains: false,
        nightMode: false,
        scale: 1.1
      }
    }
  },
  relatedAssets: [
    'dungeon_skull_brazier',
    'crypt_iron_cage',
    'stone_ossuary_urn',
    'broken_dungeon_shield'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_ivory', 'charred_catacomb', 'mossy_crypt'], 'aged_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackHeight = clamp(options.stackHeight, 0.52, 1.08, 0.78);
  const skullCount = clampInt(options.skullCount, 1, 5, 3);
  const hasLanternAndChains = options.hasLanternAndChains !== undefined ? Boolean(options.hasLanternAndChains) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    stackHeight,
    skullCount,
    hasLanternAndChains,
    nightMode,
    scale: scaleVal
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
    aged_ivory: {
      bone: '#E6DCC8',
      boneDark: '#BFA98B',
      stone: '#6D7480',
      ash: '#3E3A37',
      iron: '#3A414A',
      brass: '#C99848',
      strap: '#5A3A22',
      glow: '#FF9E2C',
      moss: '#4C6B42'
    },
    charred_catacomb: {
      bone: '#C8BFB2',
      boneDark: '#877C72',
      stone: '#4B505A',
      ash: '#262426',
      iron: '#2B3038',
      brass: '#9E855B',
      strap: '#3F2D24',
      glow: '#00E5FF',
      moss: '#3E4A42'
    },
    mossy_crypt: {
      bone: '#DDD8C4',
      boneDark: '#A5A188',
      stone: '#626D68',
      ash: '#373C35',
      iron: '#363F3E',
      brass: '#BFA054',
      strap: '#4F422B',
      glow: '#3FB950',
      moss: '#4F8448'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.aged_ivory;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPlinth = 0.56 * S;
  const plinthH = 0.068 * S;
  const stackH = stackHeight * S;
  const rBoneBase = 0.044 * S;
  const rBoneMid = 0.038 * S;
  const rBoneTop = 0.033 * S;
  const tier1Y = plinthH + 0.062 * S;
  const tier2Y = tier1Y + (stackH - plinthH) * 0.30;
  const tier3Y = tier1Y + (stackH - plinthH) * 0.56;
  const rHeroSkull = 0.118 * S;
  const apexY = tier3Y + rHeroSkull * 1.62;
  const lanternX = 0.34 * S;
  const lanternZ = 0.25 * S;

  const L = strictLayout({
    S,
    rPlinth,
    plinthH,
    stackH,
    rBoneBase,
    rBoneMid,
    rBoneTop,
    tier1Y,
    tier2Y,
    tier3Y,
    rHeroSkull,
    apexY,
    lanternX,
    lanternZ,
    skullCount,
    hasLanternAndChains: hasLanternAndChains ? 1 : 0
  });

  const matBone = makeMat('mat_bone_ivory', 'organic_skin', {
    color: pal.bone,
    roughness: 0.56,
    metalness: 0.02,
    microTexture: true,
    microKind: 'horn_bone',
    aoMode: 'warm'
  });
  const matBoneDark = makeMat('mat_bone_aged', 'secondary_trim', {
    color: pal.boneDark,
    roughness: 0.64,
    metalness: 0.02,
    microTexture: true,
    microKind: 'horn_bone',
    aoMode: 'warm'
  });
  const matSocket = makeMat('mat_skull_socket', 'secondary_trim', {
    color: '#231D22',
    roughness: 0.88,
    metalness: 0.0
  });
  const matStone = makeMat('mat_crypt_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matAsh = makeMat('mat_crypt_ash', 'stone_mineral', {
    color: pal.ash,
    roughness: 0.92,
    metalness: 0.0
  });
  const matStrap = makeMat('mat_binding_leather', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.55,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_aged_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#A8D8EA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  const matSoulGlow = makeMat('mat_soul_glow', 'emissive_core', {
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
    const p = PALETTES[applied.colorway] || PALETTES.aged_ivory;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bone_ivory) matByName.mat_bone_ivory.color.set(p.bone);
    if (matByName.mat_bone_aged) matByName.mat_bone_aged.color.set(p.boneDark);
    if (matByName.mat_crypt_stone) matByName.mat_crypt_stone.color.set(p.stone);
    if (matByName.mat_crypt_ash) matByName.mat_crypt_ash.color.set(p.ash);
    if (matByName.mat_binding_leather) matByName.mat_binding_leather.color.set(p.strap);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_aged_brass) matByName.mat_aged_brass.color.set(p.brass);
    if (matByName.mat_soul_glow) {
      matByName.mat_soul_glow.color.set(gHex);
      setDayEmissive(matByName.mat_soul_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_soul_glow, gHex, 1.55);
    }
  });

  function makeBoneGeo(len, rShaft, rKnob) {
    const hL = len * 0.5;
    const pairs = [
      [0, -hL],
      [rKnob * 0.72, -hL * 0.96],
      [rKnob * 1.02, -hL * 0.84],
      [rKnob * 0.88, -hL * 0.70],
      [rShaft * 1.12, -hL * 0.52],
      [rShaft * 0.94, 0],
      [rShaft * 1.12, hL * 0.52],
      [rKnob * 0.88, hL * 0.70],
      [rKnob * 1.02, hL * 0.84],
      [rKnob * 0.72, hL * 0.96],
      [0, hL]
    ];
    return makeLatheProfile(pairs, 10, [1.0, 1.0, 0.88], 35);
  }

  function buildStylizedSkull(tag, pos, rot, rSkull, isHero) {
    const skullGroup = makeGroup(`skull_${tag}_grp`);
    skullGroup.position.set(pos[0], pos[1], pos[2]);
    skullGroup.rotation.set(rot[0], rot[1], rot[2]);

    const craniumGeo = makeSmoothBlob(rSkull, {
      wSeg: 12,
      hSeg: 10,
      amp: 0.035,
      freq: 2.2,
      scaleX: 0.95,
      scaleY: 1.02,
      scaleZ: 1.06,
      seed: isHero ? 11 : 17
    });
    const cranium = makeMesh(`skull_${tag}_cranium`, craniumGeo, isHero ? matBone : matBoneDark);
    skullGroup.add(cranium);
    craniumGeo.dispose();

    const jawGeo = makeRoundedBox(rSkull * 1.08, rSkull * 0.62, rSkull * 0.88, rSkull * 0.18, 2, 2.3, 0.88);
    const jaw = makeMesh(`skull_${tag}_jaw`, jawGeo, isHero ? matBone : matBoneDark);
    jaw.position.set(0, -rSkull * 0.52, rSkull * 0.42);
    skullGroup.add(jaw);
    jawGeo.dispose();

    const browGeo = makeRoundedBox(rSkull * 1.24, rSkull * 0.24, rSkull * 0.44, rSkull * 0.08, 1, 2.4);
    const brow = makeMesh(`skull_${tag}_brow`, browGeo, isHero ? matBone : matBoneDark);
    brow.position.set(0, rSkull * 0.14, rSkull * 0.78);
    skullGroup.add(brow);
    browGeo.dispose();

    const socketGeo = makeRoundedBox(rSkull * 0.42, rSkull * 0.36, rSkull * 0.28, rSkull * 0.12, 1, 2.2);
    const emberGeo = new THREE.SphereGeometry(rSkull * 0.095, 8, 6);
    for (const sx of [-1, 1]) {
      const sock = makeMesh(`skull_${tag}_eye_${sx > 0 ? 'l' : 'r'}`, socketGeo, matSocket, false);
      sock.position.set(sx * rSkull * 0.34, -rSkull * 0.08, rSkull * 0.86);
      sock.rotation.z = sx * -0.14;
      skullGroup.add(sock);

      if (isHero) {
        const ember = makeMesh(`skull_${tag}_ember_${sx > 0 ? 'l' : 'r'}`, emberGeo, matSoulGlow, false);
        ember.position.set(sx * rSkull * 0.34, -rSkull * 0.08, rSkull * 0.96);
        skullGroup.add(ember);
      }
    }
    socketGeo.dispose();
    emberGeo.dispose();

    const noseGeo = makeFaceted(new THREE.ConeGeometry(rSkull * 0.13, rSkull * 0.22, 4));
    const nose = makeMesh(`skull_${tag}_nose`, noseGeo, matSocket, false);
    nose.position.set(0, -rSkull * 0.30, rSkull * 0.90);
    skullGroup.add(nose);
    noseGeo.dispose();

    const toothGeo = makeRoundedBox(rSkull * 0.18, rSkull * 0.18, rSkull * 0.14, rSkull * 0.04, 1, 2.5);
    for (const [ti, tx] of [-0.26, 0, 0.26].entries()) {
      const tooth = makeMesh(`skull_${tag}_tooth_${ti + 1}`, toothGeo, matBone);
      tooth.position.set(tx * rSkull, -rSkull * 0.80, rSkull * 0.78);
      skullGroup.add(tooth);
    }
    toothGeo.dispose();

    animGroup.add(skullGroup);
    return skullGroup;
  }

  // 1. Flagstone plinth + secondary cracked slab + ash bed
  const plinthPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rad = L.rPlinth * (i % 2 === 0 ? 1.0 : 0.94);
    plinthPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(plinthPts, L.plinthH, 0.012 * S, {
    axis: 'y',
    cornerRadius: 0.04 * S,
    bevelSegments: 1
  })));
  const plinthMesh = markNamedPart(makeMesh('crypt_flagstone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const sideSlabGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.34 * S, L.plinthH - 0.012 * S, 0.28 * S, 0.016 * S, 1, 2.4, 0.92)));
  const sideSlab = makeMesh('crypt_side_flagstone', sideSlabGeo, matStone);
  sideSlab.position.set(-0.34 * S, (L.plinthH - 0.012 * S) * 0.5, 0.28 * S);
  sideSlab.rotation.y = 0.36;
  animGroup.add(sideSlab);
  sideSlabGeo.dispose();

  const ashGeo = makeSmoothBlob(0.42 * S, {
    wSeg: 14,
    hSeg: 8,
    amp: 0.08,
    freq: 2.6,
    scaleX: 1.04,
    scaleY: 0.36,
    scaleZ: 0.96,
    seed: 5
  });
  const ashMound = markNamedPart(makeMesh('crypt_ash_mound', ashGeo, matAsh));
  ashMound.position.set(0, L.plinthH + 0.042 * S, -0.02 * S);
  animGroup.add(ashMound);
  ashGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_crypt_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99848';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.26, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let k = 0; k < 6; k++) {
      const ang = (k / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.26, h * 0.5 + Math.sin(ang) * h * 0.26);
      ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.40, h * 0.5 + Math.sin(ang) * h * 0.40);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E6DCC8';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('XIII', w * 0.5, h * 0.5, w * 0.38);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.55, metalness: 0.18 });
  mountSurfaceDecal('plinth_rune_seal', plinthMesh, matRuneDecal, [0.20 * S, 0.20 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, -0.36 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Tiered Stacked Long Bones (Big -> Medium -> Small pyramid massing)
  const boneBaseGeo = makeBoneGeo(0.68 * S, L.rBoneBase, L.rBoneBase * 1.56);
  const boneMidGeo = makeBoneGeo(0.56 * S, L.rBoneMid, L.rBoneMid * 1.52);
  const boneTopGeo = makeBoneGeo(0.42 * S, L.rBoneTop, L.rBoneTop * 1.48);

  const tier1Specs = [
    [-0.14, 0.0, -0.16, 0.14, 0.18],
    [0.02, 0.015, 0.02, -0.10, -0.22],
    [0.16, 0.0, 0.14, 0.18, 0.28],
    [-0.08, 0.042, 0.16, 1.38, -0.14],
    [0.12, 0.044, -0.14, 1.74, 0.16]
  ];
  for (const [idx, sp] of tier1Specs.entries()) {
    const jitter = (rand() - 0.5) * 0.05;
    const bone = makeMesh(`bone_tier1_${idx + 1}`, boneBaseGeo, idx % 2 === 0 ? matBone : matBoneDark);
    bone.position.set(sp[0] * S, L.tier1Y + sp[1] * S, sp[2] * S);
    bone.rotation.set(Math.PI * 0.5 + sp[4] * 0.25 + jitter, sp[3], Math.PI * 0.5 + jitter);
    animGroup.add(bone);
  }

  const tier2Specs = [
    [-0.12, 0.0, 0.04, 0.62, 0.22],
    [0.12, 0.018, -0.05, -0.56, -0.18],
    [0.0, 0.046, 0.12, 1.52, 0.14],
    [-0.04, 0.052, -0.12, 1.68, -0.20]
  ];
  for (const [idx, sp] of tier2Specs.entries()) {
    const jitter = (rand() - 0.5) * 0.06;
    const bone = makeMesh(`bone_tier2_${idx + 1}`, boneMidGeo, idx % 2 === 0 ? matBoneDark : matBone);
    bone.position.set(sp[0] * S, L.tier2Y + sp[1] * S, sp[2] * S);
    bone.rotation.set(Math.PI * 0.5 + sp[4] * 0.28 + jitter, sp[3], Math.PI * 0.5 + jitter);
    animGroup.add(bone);
  }

  const tier3Specs = [
    [-0.07, 0.0, -0.04, 0.42, 0.24],
    [0.08, 0.014, 0.03, -0.48, -0.22],
    [0.0, 0.032, 0.0, 1.44, 0.16]
  ];
  for (const [idx, sp] of tier3Specs.entries()) {
    const bone = makeMesh(`bone_tier3_${idx + 1}`, boneTopGeo, idx === 2 ? matBone : matBoneDark);
    bone.position.set(sp[0] * S, L.tier3Y + sp[1] * S, sp[2] * S);
    bone.rotation.set(Math.PI * 0.5 + sp[4] * 0.3, sp[3], Math.PI * 0.5);
    animGroup.add(bone);
  }
  boneBaseGeo.dispose();
  boneMidGeo.dispose();
  boneTopGeo.dispose();

  // 3. Curved Ribcage Arches (360-degree silhouette & back_34 depth)
  const ribConfigs = [
    { name: 'rib_arch_1', side: -1, yOff: 0.02, zOff: -0.10, yaw: -0.45 },
    { name: 'rib_arch_2', side: -1, yOff: 0.09, zOff: -0.02, yaw: -0.20 },
    { name: 'rib_arch_3', side: 1, yOff: 0.05, zOff: -0.12, yaw: 0.55 }
  ];
  for (const rc of ribConfigs) {
    const sgn = rc.side;
    const ribPts = [
      [sgn * 0.04 * S, L.tier1Y + rc.yOff * S, rc.zOff * S],
      [sgn * 0.26 * S, L.tier1Y + (rc.yOff + 0.11) * S, (rc.zOff - 0.06) * S],
      [sgn * 0.30 * S, L.tier2Y + (rc.yOff + 0.08) * S, (rc.zOff + 0.06) * S],
      [sgn * 0.14 * S, L.tier2Y + (rc.yOff + 0.14) * S, (rc.zOff + 0.14) * S]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.020 * S, 0.024 * S, 0.018 * S, 0.010 * S], 12, 8, {
      profile: 'ribbon',
      aspect: 1.45,
      capEnds: true
    });
    const ribMesh = makeMesh(rc.name, ribGeo, matBone);
    ribMesh.rotation.y = rc.yaw;
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // 4. Mid-Stack Leather Binding Strap + Brass Buckle
  const strapPts = [];
  const rStrap = 0.255 * S;
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2;
    strapPts.push([Math.cos(ang) * rStrap, L.tier2Y + 0.015 * S + Math.sin(ang * 2) * 0.014 * S, Math.sin(ang) * rStrap * 0.92]);
  }
  const strapGeo = makeTaperedTube(strapPts, 0.020 * S, 20, 8, { closed: true, profile: 'strap', aspect: 1.8 });
  const strapMesh = markNamedPart(makeMesh('bone_stack_binding_strap', strapGeo, matStrap));
  animGroup.add(strapMesh);
  strapGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const buckleMesh = makeMesh('bone_stack_strap_buckle', buckleGeo, matBrass);
  buckleMesh.position.set(0, L.tier2Y + 0.02 * S, rStrap * 0.94);
  animGroup.add(buckleMesh);
  buckleGeo.dispose();

  // 5. Stylized Skulls (1..5 controlled by skullCount)
  const skullPlacements = [
    { tag: 'hero', pos: [0.02 * S, L.tier3Y + L.rHeroSkull * 0.84, 0.02 * S], rot: [0.12, 0.24, -0.09], r: L.rHeroSkull, hero: true },
    { tag: 'front_l', pos: [-0.26 * S, L.plinthH + 0.12 * S, 0.20 * S], rot: [0.18, 0.62, 0.14], r: 0.092 * S, hero: false },
    { tag: 'back_r', pos: [0.22 * S, L.tier1Y + 0.08 * S, -0.22 * S], rot: [-0.14, 2.45, -0.12], r: 0.096 * S, hero: false },
    { tag: 'mid_r', pos: [0.22 * S, L.tier2Y + 0.07 * S, 0.14 * S], rot: [0.10, -0.58, 0.16], r: 0.088 * S, hero: false },
    { tag: 'back_l', pos: [-0.20 * S, L.tier2Y + 0.09 * S, -0.18 * S], rot: [-0.12, -2.35, 0.10], r: 0.086 * S, hero: false }
  ];
  for (let i = 0; i < L.skullCount; i++) {
    const sp = skullPlacements[i];
    const grp = buildStylizedSkull(sp.tag, sp.pos, sp.rot, sp.r, sp.hero);
    if (sp.hero) markNamedPart(grp);
  }

  // 6. Optional Soul Lantern & Forged Iron Chains (hasLanternAndChains)
  if (hasLanternAndChains) {
    const lanternGrp = markNamedPart(makeGroup('soul_lantern_grp'));
    lanternGrp.position.set(L.lanternX, L.plinthH - 0.008 * S, L.lanternZ);
    lanternGrp.rotation.y = -0.45;
    animGroup.add(lanternGrp);

    const lanBaseGeo = makeLatheProfile([
      [0, 0],
      [0.092 * S, 0.004 * S],
      [0.084 * S, 0.028 * S],
      [0.068 * S, 0.042 * S],
      [0, 0.042 * S]
    ], 10);
    const lanBase = makeMesh('lantern_base', lanBaseGeo, matIron);
    lanternGrp.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0.038 * S],
      [0.056 * S, 0.040 * S],
      [0.064 * S, 0.115 * S],
      [0.054 * S, 0.188 * S],
      [0, 0.190 * S]
    ], 10);
    const lanGlass = makeMesh('lantern_glass', lanGlassGeo, matGlass, false);
    lanternGrp.add(lanGlass);
    lanGlassGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const crystal = markNamedPart(makeMesh('lantern_soul_crystal', crystalGeo, matSoulGlow, false));
    crystal.position.set(0, 0.112 * S, 0);
    crystal.scale.set(0.85, 1.45, 0.85);
    lanternGrp.add(crystal);
    crystalGeo.dispose();

    const lanCapGeo = makeLatheProfile([
      [0, 0.182 * S],
      [0.088 * S, 0.188 * S],
      [0.072 * S, 0.222 * S],
      [0.034 * S, 0.252 * S],
      [0, 0.262 * S]
    ], 10);
    const lanCap = makeMesh('lantern_cap', lanCapGeo, matBrass);
    lanternGrp.add(lanCap);
    lanCapGeo.dispose();

    const bailGeo = new THREE.TorusGeometry(0.026 * S, 0.006 * S, 6, 12);
    const bail = makeMesh('lantern_bail_ring', bailGeo, matIron);
    bail.position.set(0, 0.278 * S, 0);
    lanternGrp.add(bail);
    bailGeo.dispose();

    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + Math.PI / 4;
      const rP = 0.070 * S;
      makeStrutBetween(
        `lantern_cage_bar_${k + 1}`,
        [Math.cos(a) * rP, 0.036 * S, Math.sin(a) * rP],
        [Math.cos(a) * rP, 0.192 * S, Math.sin(a) * rP],
        0.007 * S,
        matIron,
        { embed: 0.010 * S, radialSeg: 6, parent: lanternGrp }
      );
    }

    // Iron shackle cuff + trailing chain links on left flank
    const cuffGeo = new THREE.TorusGeometry(0.056 * S, 0.013 * S, 8, 14);
    const cuff = markNamedPart(makeMesh('iron_shackle_cuff', cuffGeo, matIron));
    cuff.position.set(-0.28 * S, L.tier1Y + 0.05 * S, -0.02 * S);
    cuff.rotation.set(0.4, 0.8, 0.2);
    animGroup.add(cuff);
    cuffGeo.dispose();

    const linkGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 6, 10);
    const chainPts = [
      [-0.32 * S, L.tier1Y + 0.01 * S, 0.04 * S, 0.3, 0.5, 0.0],
      [-0.36 * S, L.plinthH + 0.022 * S, 0.09 * S, 1.3, 0.2, 0.4],
      [-0.40 * S, L.plinthH + 0.014 * S, 0.15 * S, 1.5, 0.6, 0.1]
    ];
    for (const [ci, cp] of chainPts.entries()) {
      const link = makeMesh(`iron_chain_link_${ci + 1}`, linkGeo, matIron);
      link.position.set(cp[0], cp[1], cp[2]);
      link.rotation.set(cp[3], cp[4], cp[5]);
      animGroup.add(link);
    }
    linkGeo.dispose();

    // Bridged tether strut connecting lantern base ring to ash mound anchor
    makeStrutBetween(
      'lantern_anchor_chain',
      [L.lanternX - 0.06 * S, L.plinthH + 0.022 * S, L.lanternZ - 0.04 * S],
      [0.14 * S, L.tier1Y + 0.01 * S, 0.12 * S],
      0.009 * S,
      matIron,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // 7. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0.02 * S, L.apexY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-0.36 * S, L.plinthH, 0.30 * S], [0, 0.4, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0.36 * S, L.plinthH, 0.34 * S], [0, -0.4, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_bone_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_bone_stack_bounds',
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