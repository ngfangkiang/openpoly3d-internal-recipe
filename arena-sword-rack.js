// Asset: arena_sword_rack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'arena_sword_rack',
  name: 'Arena Sword Rack',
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
  affordances: ['placeable_floor', 'weapon_storage', 'arena_prop', 'customizable_colorway'],
  sceneTags: ['arena', 'gladiator', 'dungeon', 'sword', 'weapon_rack', 'armory', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Primary weapon rack slot 1 for melee swords or gladius',
    slot_2: 'Weapon rack slot 2 for melee swords',
    slot_3: 'Weapon rack slot 3 for melee swords',
    slot_4: 'Weapon rack slot 4 for melee swords',
    slot_5: 'Weapon rack slot 5 for melee swords',
    top_stack: 'Top center of header beam for trophies, helmets, or lanterns',
    wall_mount: 'Left upright forged hook for hanging a buckler or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gladiator_oak',
      options: ['gladiator_oak', 'colosseum_bronze', 'obsidian_pit']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.92,
      max: 1.64,
      step: 0.12
    },
    swordCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 0,
      max: 5,
      step: 1
    },
    hasShieldAndLanterns: {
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
      label: 'Gladiator Oak Armory',
      values: {
        colorway: 'gladiator_oak',
        accentColor: '',
        rackWidth: 1.28,
        swordCount: 4,
        hasShieldAndLanterns: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Empty Pit Frame',
      values: {
        colorway: 'obsidian_pit',
        accentColor: '',
        rackWidth: 0.92,
        swordCount: 0,
        hasShieldAndLanterns: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Colosseum Arsenal',
      values: {
        colorway: 'colosseum_bronze',
        accentColor: '',
        rackWidth: 1.64,
        swordCount: 5,
        hasShieldAndLanterns: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Torchlit Night Pit',
      values: {
        colorway: 'obsidian_pit',
        accentColor: '#FF9E2C',
        rackWidth: 1.28,
        swordCount: 3,
        hasShieldAndLanterns: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Dual-Blade Sparring Stand',
      values: {
        colorway: 'colosseum_bronze',
        accentColor: '#00E5FF',
        rackWidth: 1.16,
        swordCount: 2,
        hasShieldAndLanterns: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'arena_gladiator_shield',
    'colosseum_iron_brazier',
    'wooden_training_dummy',
    'dungeon_weapon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    buildSculptedWeaponGrip, buildHeroBlade,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gladiator_oak', 'colosseum_bronze', 'obsidian_pit'], 'gladiator_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.92, 1.64, 1.28);
  const swordCount = clampInt(options.swordCount, 0, 5, 4);
  const hasShieldAndLanterns = options.hasShieldAndLanterns !== undefined ? Boolean(options.hasShieldAndLanterns) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    rackWidth,
    swordCount,
    hasShieldAndLanterns,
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
    gladiator_oak: {
      wood: '#946239',
      darkWood: '#633E21',
      iron: '#3C434D',
      brass: '#D4A24C',
      steel: '#BCC7D4',
      leather: '#5A3820',
      banner: '#C43746',
      stone: '#808792',
      glow: '#FF9E2C'
    },
    colosseum_bronze: {
      wood: '#7E5535',
      darkWood: '#52341D',
      iron: '#4A433D',
      brass: '#E2B456',
      steel: '#CAD3DC',
      leather: '#694025',
      banner: '#2F6FD6',
      stone: '#9C9488',
      glow: '#FFB347'
    },
    obsidian_pit: {
      wood: '#564336',
      darkWood: '#382B23',
      iron: '#2D333D',
      brass: '#B89558',
      steel: '#A6B5C6',
      leather: '#3E2A20',
      banner: '#8F2D45',
      stone: '#5B626E',
      glow: '#FF5E3A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gladiator_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const rackH = 1.36 * S;
  const sledD = 0.58 * S;
  const sledH = 0.11 * S;
  const sledW = 0.13 * S;
  const postW = 0.096 * S;
  const postD = 0.106 * S;
  const postX = rackW * 0.5 - postW * 0.65;
  const innerSpan = Math.max(0.46 * S, (postX - postW * 0.5) * 2);
  const lowerBarY = 0.25 * S;
  const troughH = 0.088 * S;
  const troughD = 0.23 * S;
  const troughFloorY = lowerBarY - troughH * 0.5 + troughH * 0.36;
  const midBarY = 0.78 * S;
  const midBarH = 0.072 * S;
  const midBarD = 0.082 * S;
  const topBarY = 1.18 * S;
  const topBarH = 0.115 * S;
  const topBarD = 0.118 * S;
  const rRivet = 0.011 * S;
  const rBrace = 0.022 * S;
  const rShield = 0.21 * S;
  const rLantern = 0.056 * S;

  const L = strictLayout({
    S,
    rackW,
    rackH,
    sledD,
    sledH,
    sledW,
    postW,
    postD,
    postX,
    innerSpan,
    lowerBarY,
    troughH,
    troughD,
    troughFloorY,
    midBarY,
    midBarH,
    midBarD,
    topBarY,
    topBarH,
    topBarD,
    rRivet,
    rBrace,
    rShield,
    rLantern,
    swordCount,
    hasShieldAndLanterns
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_rack_dark_wood', 'wood_natural', {
    color: pal.darkWood,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_sword_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matLeather = makeMat('mat_grip_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.72,
    metalness: 0.03,
    microKind: 'leather'
  });
  const matBanner = makeMat('mat_banner_cloth', 'cloth_accent', {
    color: pal.banner,
    roughness: 0.84,
    metalness: 0.01,
    microKind: 'cloth_fold'
  });
  const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF0FA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.40,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_arena_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gladiator_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_dark_wood) matByName.mat_rack_dark_wood.color.set(p.darkWood);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_sword_steel) matByName.mat_sword_steel.color.set(p.steel);
    if (matByName.mat_grip_leather) matByName.mat_grip_leather.color.set(p.leather);
    if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.banner);
    if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
    if (matByName.mat_arena_glow) {
      matByName.mat_arena_glow.color.set(gHex);
      setDayEmissive(matByName.mat_arena_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_arena_glow, gHex, 1.45);
    }
  });

  const sledProfile = [
    [-L.sledD * 0.5, 0],
    [L.sledD * 0.5, 0],
    [L.sledD * 0.44, L.sledH * 0.62],
    [L.sledD * 0.22, L.sledH],
    [-L.sledD * 0.22, L.sledH],
    [-L.sledD * 0.44, L.sledH * 0.62]
  ];
  const sledGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sledProfile, L.sledW, 0.012 * S, {
    axis: 'x',
    cornerRadius: 0.014 * S,
    bevelSegments: 2
  }));
  const toeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sledW + 0.018 * S, L.sledH * 0.66, 0.075 * S, 0.010 * S, 2, smoothVal));
  const stonePlinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.sledW * 0.88, L.sledH * 0.58, L.sledD * 0.34, 0.014 * S, 1, 2.5)));
  const postGeo = makeRoundedBox(L.postW, L.rackH - L.sledH * 0.65, L.postD, 0.016 * S, {
    segments: 2,
    smoothness: smoothVal,
    taper: 0.90
  });
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.postW * 0.60, 0],
    [L.postW * 0.64, 0.026 * S],
    [L.postW * 0.48, 0.044 * S],
    [L.postW * 0.36, 0.082 * S],
    [L.postW * 0.44, 0.105 * S],
    [L.postW * 0.18, 0.132 * S],
    [0, 0.145 * S]
  ], 16));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.020 * S, 0.048 * S, L.postD + 0.020 * S, 0.009 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  const postTopY = L.sledH * 0.65 + (L.rackH - L.sledH * 0.65);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const sled = markNamedPart(makeMesh(`rack_sled_${tag}`, sledGeo, matDarkWood));
    sled.position.set(px, 0, 0);
    animGroup.add(sled);

    const ballast = makeMesh(`rack_ballast_${tag}`, stonePlinthGeo, matStone);
    ballast.position.set(px, L.sledH * 0.29, 0);
    animGroup.add(ballast);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const cap = makeMesh(`rack_toecap_${tag}_${zTag}`, toeCapGeo, matIron);
      cap.position.set(px, L.sledH * 0.34, sz * (L.sledD * 0.5 - 0.036 * S));
      animGroup.add(cap);

      makeStrutBetween(
        `rack_brace_${tag}_${zTag}`,
        [px, L.sledH * 0.72, sz * (L.sledD * 0.36)],
        [px, L.lowerBarY + 0.24 * S, sz * (L.postD * 0.28)],
        [L.rBrace, L.rBrace * 0.88],
        matWood,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const post = markNamedPart(makeMesh(`rack_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.sledH * 0.65 + (L.rackH - L.sledH * 0.65) * 0.5, 0);
    animGroup.add(post);

    const baseCollar = makeMesh(`rack_collar_bot_${tag}`, collarGeo, matIron);
    baseCollar.position.set(px, L.sledH + 0.035 * S, 0);
    animGroup.add(baseCollar);

    const topCollar = makeMesh(`rack_collar_top_${tag}`, collarGeo, matBrass);
    topCollar.position.set(px, L.topBarY, 0);
    animGroup.add(topCollar);

    const finial = markNamedPart(makeMesh(`rack_finial_${tag}`, finialGeo, matIron));
    finial.position.set(px, postTopY - 0.012 * S, 0);
    animGroup.add(finial);
  }
  sledGeo.dispose();
  toeCapGeo.dispose();
  stonePlinthGeo.dispose();
  postGeo.dispose();
  finialGeo.dispose();
  collarGeo.dispose();

  const troughGeo = makeRecessedPanel(
    L.innerSpan + 0.04 * S,
    L.troughH,
    L.troughD,
    0.030 * S,
    L.troughH * 0.64,
    0.012 * S,
    { upAxis: '+y' }
  );
  const troughMesh = markNamedPart(makeMesh('rack_tip_trough', troughGeo, matDarkWood));
  troughMesh.position.set(0, L.lowerBarY, 0);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  const padGeo = makeRoundedBox(L.innerSpan - 0.03 * S, 0.018 * S, L.troughD - 0.072 * S, 0.006 * S, 1, 2.3);
  const padMesh = makeMesh('rack_trough_pad', padGeo, matLeather);
  padMesh.position.set(0, L.troughFloorY, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const troughBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.troughH + 0.014 * S, L.troughD + 0.018 * S, 0.008 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const band = makeMesh(`rack_trough_band_${sx > 0 ? 'l' : 'r'}`, troughBandGeo, matIron);
    band.position.set(sx * (L.innerSpan * 0.44), L.lowerBarY, 0);
    animGroup.add(band);
  }
  troughBandGeo.dispose();

  const midRailGeo = makeRoundedBox(L.innerSpan + 0.05 * S, L.midBarH, L.midBarD, 0.013 * S, 2, smoothVal);
  const midRail = markNamedPart(makeMesh('rack_mid_rail', midRailGeo, matWood));
  midRail.position.set(0, L.midBarY, 0);
  animGroup.add(midRail);
  midRailGeo.dispose();

  const midStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan + 0.02 * S, 0.024 * S, 0.016 * S, 0.005 * S, 1, 2.4));
  for (const sz of [-1, 1]) {
    const strap = makeMesh(`rack_mid_strap_${sz > 0 ? 'f' : 'b'}`, midStrapGeo, matIron);
    strap.position.set(0, L.midBarY, sz * (L.midBarD * 0.5 + 0.006 * S));
    animGroup.add(strap);
  }
  midStrapGeo.dispose();

  const headerGeo = makeRoundedBox(L.rackW + 0.14 * S, L.topBarH, L.topBarD, 0.018 * S, 2, smoothVal);
  const headerMesh = markNamedPart(makeMesh('rack_header_beam', headerGeo, matDarkWood));
  headerMesh.position.set(0, L.topBarY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const crownW = L.innerSpan * 0.58;
  const crownProfile = [
    [-crownW * 0.5, 0],
    [crownW * 0.5, 0],
    [crownW * 0.42, 0.055 * S],
    [0, 0.115 * S],
    [-crownW * 0.42, 0.055 * S]
  ];
  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownProfile, L.topBarD * 0.78, 0.012 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    bevelSegments: 2
  }));
  const crownMesh = markNamedPart(makeMesh('rack_header_crown', crownGeo, matWood));
  crownMesh.position.set(0, L.topBarY + L.topBarH * 0.46, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const headerBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.topBarH + 0.018 * S, L.topBarD + 0.020 * S, 0.009 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const bx = sx * (L.innerSpan * 0.34);
    const hBand = makeMesh(`rack_header_band_${sx > 0 ? 'l' : 'r'}`, headerBandGeo, matBrass);
    hBand.position.set(bx, L.topBarY, 0);
    animGroup.add(hBand);

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`rack_header_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      rv.position.set(bx, L.topBarY, sz * (L.topBarD * 0.5 + 0.014 * S));
      animGroup.add(rv);
    }
  }
  headerBandGeo.dispose();

  const crestProfile = [
    [-0.105 * S, 0.088 * S],
    [0.105 * S, 0.088 * S],
    [0.095 * S, -0.022 * S],
    [0, -0.102 * S],
    [-0.095 * S, -0.022 * S]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestProfile, 0.028 * S, 0.007 * S, {
    axis: 'z',
    cornerRadius: 0.010 * S,
    bevelSegments: 2
  }));
  const crestFront = markNamedPart(makeMesh('arena_crest_plate', crestGeo, matBrass));
  crestFront.position.set(0, L.topBarY + 0.012 * S, L.topBarD * 0.5 + 0.014 * S);
  animGroup.add(crestFront);

  const crestBack = makeMesh('arena_back_plate', crestGeo, matIron);
  crestBack.position.set(0, L.topBarY + 0.012 * S, -(L.topBarD * 0.5 + 0.014 * S));
  animGroup.add(crestBack);
  crestGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2314';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#DCE4EE';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.25, h * 0.72);
    ctx2d.lineTo(w * 0.75, h * 0.22);
    ctx2d.moveTo(w * 0.75, h * 0.72);
    ctx2d.lineTo(w * 0.25, h * 0.22);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA', w * 0.5, h * 0.80, w - 56);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('arena_crest_decal', crestFront, matCrestDecal, [0.145 * S, 0.135 * S], {
    face: '+z',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  makeStrutBetween(
    'rack_back_xbrace_1',
    [-L.postX + L.postW * 0.3, L.lowerBarY + 0.02 * S, -L.postD * 0.38],
    [L.postX - L.postW * 0.3, L.topBarY - 0.04 * S, -L.postD * 0.38],
    [0.015 * S, 0.015 * S],
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'rack_back_xbrace_2',
    [L.postX - L.postW * 0.3, L.lowerBarY + 0.02 * S, -L.postD * 0.38],
    [-L.postX + L.postW * 0.3, L.topBarY - 0.04 * S, -L.postD * 0.38],
    [0.015 * S, 0.015 * S],
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );

  const slotCount = 5;
  const usableW = L.innerSpan - 0.14 * S;
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.042 * S, 0.055 * S, 0.005 * S, 1, 2.4));

  for (let i = 0; i <= slotCount; i++) {
    const fx = -usableW * 0.5 + (usableW * i) / slotCount;
    const fork = makeMesh(`rack_slot_fork_${i + 1}`, forkGeo, matBrass);
    fork.position.set(fx, L.midBarY + 0.018 * S, L.midBarD * 0.5 + 0.020 * S);
    animGroup.add(fork);
  }
  forkGeo.dispose();

  const slotXs = [];
  for (let sIdx = 0; sIdx < slotCount; sIdx++) {
    const sx = -usableW * 0.5 + usableW * ((sIdx + 0.5) / slotCount);
    slotXs.push(sx);
    addSocket(`slot_${sIdx + 1}`, animGroup, [sx, L.midBarY + 0.06 * S, 0.03 * S], [0, 0, 0], {
      accepts: ['weapon_melee']
    });
  }

  if (L.swordCount > 0) {
    const activeIndices = [];
    for (let k = 0; k < L.swordCount; k++) {
      const idx = L.swordCount === 1
        ? 2
        : Math.round((k * (slotCount - 1)) / (L.swordCount - 1));
      activeIndices.push(idx);
    }

    const guardGeoWide = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.028 * S, 0.036 * S, 0.008 * S, 2, 2.5));
    const guardGeoGladius = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.032 * S, 0.040 * S, 0.010 * S, 2, 2.3));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));

    for (let k = 0; k < activeIndices.length; k++) {
      const slotIdx = activeIndices[k];
      const sx = slotXs[slotIdx];
      const isHeroCenter = k === Math.floor(activeIndices.length * 0.5);
      const bladeLen = (isHeroCenter ? 0.72 : (k % 2 === 0 ? 0.62 : 0.66)) * S;
      const gripLen = (isHeroCenter ? 0.19 : 0.16) * S;
      const guardY = L.troughFloorY + bladeLen - 0.010 * S;

      const swordGroup = markNamedPart(makeGroup(`arena_sword_${k + 1}`));
      swordGroup.position.set(sx, guardY, 0.022 * S);
      swordGroup.rotation.set(-0.045, (rand() - 0.5) * 0.10, (rand() - 0.5) * 0.05);
      animGroup.add(swordGroup);

      const bladeRes = buildHeroBlade(
        { blade: matSteel, core: matIron, emissive: matGlow },
        {
          scale: S,
          length: bladeLen,
          widthBase: (isHeroCenter ? 0.064 : 0.054) * S,
          widthShoulder: (isHeroCenter ? 0.052 : 0.044) * S,
          thickX: 0.018 * S,
          hasFuller: true,
          hasRunes: isHeroCenter,
          name: `sword_${k + 1}_blade`
        }
      );
      bladeRes.group.rotation.z = Math.PI;
      swordGroup.add(bladeRes.group);

      const guardMat = k % 2 === 0 ? matBrass : matIron;
      const guardMesh = makeMesh(`sword_${k + 1}_guard`, isHeroCenter ? guardGeoWide : guardGeoGladius, guardMat);
      guardMesh.position.set(0, 0.008 * S, 0);
      swordGroup.add(guardMesh);

      const gripRes = buildSculptedWeaponGrip(
        { grip: matLeather, metal: guardMat, gem: matGlow },
        {
          scale: S,
          length: gripLen,
          radius: 0.017 * S,
          wrapStyle: k % 2 === 0 ? 'leather_spiral' : 'ribbed_wood',
          name: `sword_${k + 1}_grip`
        }
      );
      gripRes.group.position.set(0, 0.020 * S, 0);
      swordGroup.add(gripRes.group);

      if (isHeroCenter) {
        const gMesh = makeMesh(`sword_${k + 1}_guard_gem`, gemGeo, matGlow, false);
        gMesh.position.set(0, 0.008 * S, 0.020 * S);
        swordGroup.add(gMesh);
      }
    }
    guardGeoWide.dispose();
    guardGeoGladius.dispose();
    gemGeo.dispose();
  }

  if (L.hasShieldAndLanterns) {
    const hookX = L.postX + L.postW * 0.5;
    const hookY = L.midBarY + 0.06 * S;
    makeStrutBetween(
      'rack_shield_hook',
      [hookX - 0.018 * S, hookY, 0],
      [hookX + 0.068 * S, hookY + 0.022 * S, 0],
      [0.014 * S, 0.011 * S],
      matIron,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    const bucklerGroup = markNamedPart(makeGroup('arena_side_buckler'));
    bucklerGroup.position.set(hookX + 0.056 * S, hookY - 0.04 * S, 0);
    bucklerGroup.rotation.set(0, 0, -0.08);
    animGroup.add(bucklerGroup);

    const shieldGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.018 * S],
      [L.rShield * 0.92, -0.016 * S],
      [L.rShield, 0],
      [L.rShield * 0.96, 0.024 * S],
      [L.rShield * 0.34, 0.048 * S],
      [L.rShield * 0.22, 0.082 * S],
      [0, 0.092 * S]
    ], 20));
    const shieldMesh = makeMesh('arena_buckler_body', shieldGeo, matDarkWood);
    shieldMesh.rotation.z = -Math.PI * 0.5;
    bucklerGroup.add(shieldMesh);
    shieldGeo.dispose();

    const shieldRim = makeMesh('arena_buckler_rim', new THREE.TorusGeometry(L.rShield * 0.96, 0.016 * S, 8, 22), matBrass);
    shieldRim.rotation.y = Math.PI * 0.5;
    shieldRim.position.set(0.012 * S, 0, 0);
    bucklerGroup.add(shieldRim);

    const shieldBoss = makeMesh('arena_buckler_boss', new THREE.SphereGeometry(0.052 * S, 12, 8), matIron);
    shieldBoss.scale.set(0.75, 1, 1);
    shieldBoss.position.set(0.068 * S, 0, 0);
    bucklerGroup.add(shieldBoss);

    const matShieldDecal = makeCanvasDecal('mat_buckler_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#5E242B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E2B456';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#E2B456';
      for (let a = 0; a < 8; a++) {
        const ang = (a * Math.PI) / 4;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5 + Math.cos(ang) * w * 0.28, h * 0.5 + Math.sin(ang) * h * 0.28, 10, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.25 });
    mountSurfaceDecal('arena_buckler_decal', shieldMesh, matShieldDecal, [L.rShield * 1.45, L.rShield * 1.45], {
      face: '+x',
      shape: 'circle',
      surfaceOffset: 0.005 * S,
      parent: bucklerGroup
    });

    const barX = -(L.postX + L.postW * 0.5);
    const barY = L.topBarY - 0.08 * S;
    makeStrutBetween(
      'rack_pennant_rod',
      [barX + 0.018 * S, barY, 0],
      [barX - 0.16 * S, barY, 0],
      [0.012 * S, 0.010 * S],
      matBrass,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    const pennantGeo = makeSubdividedSheet(0.13 * S, 0.42 * S, 0.010 * S, {
      segX: 6,
      segY: 10,
      topWidthRatio: 1.0,
      bottomWidthRatio: 0.38,
      curveZ: 0.018 * S,
      pleatAmp: 0.008 * S,
      pleatCount: 2,
      centered: false
    });
    const pennant = markNamedPart(makeMesh('arena_side_pennant', pennantGeo, matBanner));
    pennant.position.set(barX - 0.085 * S, barY - 0.012 * S, 0);
    animGroup.add(pennant);
    pennantGeo.dispose();

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.15, 0],
      [L.rLantern * 1.05, 0.022 * S],
      [L.rLantern * 0.85, 0.032 * S],
      [0, 0.032 * S]
    ], 12));
    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.28, 0],
      [L.rLantern * 0.72, 0.048 * S],
      [L.rLantern * 0.24, 0.072 * S],
      [0, 0.082 * S]
    ], 12));
    const lanternGlassGeo = new THREE.CylinderGeometry(L.rLantern * 0.82, L.rLantern * 0.72, 0.11 * S, 10);
    const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLantern * 0.42, 0)));

    for (const sx of [-1, 1]) {
      const lTag = sx > 0 ? 'l' : 'r';
      const lGroup = markNamedPart(makeGroup(`arena_lantern_${lTag}`));
      lGroup.position.set(sx * L.postX, postTopY + 0.115 * S, 0);
      animGroup.add(lGroup);

      const lBase = makeMesh(`lantern_base_${lTag}`, lanternBaseGeo, matIron);
      lGroup.add(lBase);

      const lCore = makeMesh(`lantern_core_${lTag}`, lanternCoreGeo, matGlow, false);
      lCore.position.set(0, 0.085 * S, 0);
      lGroup.add(lCore);

      const lGlass = makeMesh(`lantern_glass_${lTag}`, lanternGlassGeo, matGlass, false);
      lGlass.position.set(0, 0.085 * S, 0);
      lGroup.add(lGlass);

      const lCap = makeMesh(`lantern_cap_${lTag}`, lanternCapGeo, matIron);
      lCap.position.set(0, 0.138 * S, 0);
      lGroup.add(lCap);

      for (let c = 0; c < 4; c++) {
        const ang = (c * Math.PI) / 2 + Math.PI / 4;
        const cx = Math.cos(ang) * L.rLantern * 0.92;
        const cz = Math.sin(ang) * L.rLantern * 0.92;
        makeStrutBetween(
          `lantern_cage_${lTag}_${c + 1}`,
          [cx, 0.020 * S, cz],
          [cx, 0.145 * S, cz],
          [0.006 * S, 0.006 * S],
          matIron,
          { embed: 0.008 * S, radialSeg: 6, parent: lGroup }
        );
      }
    }
    lanternBaseGeo.dispose();
    lanternCapGeo.dispose();
    lanternGlassGeo.dispose();
    lanternCoreGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.topBarY + L.topBarH * 0.5 + 0.115 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'helmet']
  });
  addSocket('wall_mount', animGroup, [L.postX + L.postW * 0.5 + 0.05 * S, L.midBarY + 0.06 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['shield', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_arena_sword_rack',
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