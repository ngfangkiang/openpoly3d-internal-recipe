// Asset: stone_tomb_sarcophagus | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stepped granite tomb sarcophagus with hollow cavity, articulated stone lid, carved relief decals & ritual relics.

export const meta = {
  id: 'stone_tomb_sarcophagus',
  name: 'Stone Tomb Sarcophagus',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'tomb', 'sarcophagus', 'crypt', 'stone', 'coffin', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside stone casket cavity for burial relics, weapons, or loot drops',
    top_stack: 'Center of closed sarcophagus lid for candles, chalices, or offerings',
    slot_1: 'Front-left stepped plinth corner ledge for ritual candles or small props',
    slot_2: 'Front-right stepped plinth corner ledge for ritual candles or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_granite',
      options: ['weathered_granite', 'obsidian_crypt', 'sandstone_pharaoh']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tombLength: {
      type: 'number',
      group: 'proportion',
      default: 1.88,
      min: 1.50,
      max: 2.25,
      step: 0.05
    },
    hasEffigyAndRelics: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Weathered Granite Tomb',
      values: { colorway: 'weathered_granite', accentColor: '', tombLength: 1.88, hasEffigyAndRelics: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Plain Crypt Ossuary',
      values: { colorway: 'weathered_granite', accentColor: '', tombLength: 1.50, hasEffigyAndRelics: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Pharaoh Sarcophagus',
      values: { colorway: 'sandstone_pharaoh', accentColor: '', tombLength: 2.25, hasEffigyAndRelics: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Obsidian Vault',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', tombLength: 1.95, hasEffigyAndRelics: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unsealed Basalt Casket',
      values: { colorway: 'obsidian_crypt', accentColor: '#FF9E2C', tombLength: 2.10, hasEffigyAndRelics: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'crypt_stone_brazier',
    'dungeon_skeleton_pile',
    'ornate_iron_candelabra',
    'carved_dungeon_altar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeDiamondBlade, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_granite', 'obsidian_crypt', 'sandstone_pharaoh'], 'weathered_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tombLength = clamp(options.tombLength, 1.50, 2.25, 1.88);
  const hasEffigyAndRelics = options.hasEffigyAndRelics !== undefined ? Boolean(options.hasEffigyAndRelics) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tombLength, hasEffigyAndRelics, openAmount, nightMode, scale: scaleVal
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
    weathered_granite: {
      stone: '#7A828E',
      stoneTrim: '#949CA8',
      stoneDark: '#4D5460',
      iron: '#3A414A',
      brass: '#C99B48',
      velvet: '#6E2432',
      gold: '#E5B44A',
      wax: '#F2E5C9',
      rune: '#00E5FF'
    },
    obsidian_crypt: {
      stone: '#424752',
      stoneTrim: '#5B6270',
      stoneDark: '#2A2E36',
      iron: '#2E343E',
      brass: '#B8924C',
      velvet: '#4B2154',
      gold: '#D8A648',
      wax: '#E8DEC8',
      rune: '#FF3B6B'
    },
    sandstone_pharaoh: {
      stone: '#C6A673',
      stoneTrim: '#DEC28E',
      stoneDark: '#8E7146',
      iron: '#4A3F35',
      brass: '#DFB04A',
      velvet: '#224E7A',
      gold: '#F5C542',
      wax: '#FAF0D7',
      rune: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_granite;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const casketW = tombLength * S;
  const casketD = 0.84 * S;
  const casketH = 0.50 * S;
  const wallT = 0.085 * S;
  const plinthH1 = 0.11 * S;
  const plinthH2 = 0.08 * S;
  const plinthW = casketW + 0.34 * S;
  const plinthD = casketD + 0.30 * S;
  const plinthW2 = casketW + 0.16 * S;
  const plinthD2 = casketD + 0.14 * S;
  const plinthTopY = plinthH1 + plinthH2 - 0.008 * S;
  const casketBaseY = plinthTopY - 0.008 * S;
  const cavityFloorY = casketBaseY + casketH * 0.22;
  const lidW = casketW + 0.08 * S;
  const lidD = casketD + 0.08 * S;
  const lidH = 0.12 * S;
  const lidArchH = 0.11 * S;
  const lidHingeY = casketBaseY + casketH;
  const lidHingeZ = -casketD * 0.5;

  const L = strictLayout({
    S, smooth,
    casketW, casketD, casketH, wallT,
    plinthH1, plinthH2, plinthW, plinthD, plinthW2, plinthD2, plinthTopY,
    casketBaseY, cavityFloorY,
    lidW, lidD, lidH, lidArchH, lidHingeY, lidHingeZ
  });

  const matStone = makeMat('mat_stone_main', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneTrim = makeMat('mat_stone_trim', 'secondary_trim', {
    color: pal.stoneTrim, roughness: 0.84, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_iron_clamps', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_ornament', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matVelvet = makeMat('mat_velvet_lining', 'cloth_accent', {
    color: pal.velvet, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_relic_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWax = makeMat('mat_candle_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.48, metalness: 0.02
  });
  const matRune = makeMat('mat_rune_glow', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.12,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_granite;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_stone_main) matByName.mat_stone_main.color.set(p.stone);
    if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.stoneTrim);
    if (matByName.mat_stone_dark) matByName.mat_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_iron_clamps) matByName.mat_iron_clamps.color.set(p.iron);
    if (matByName.mat_brass_ornament) matByName.mat_brass_ornament.color.set(p.brass);
    if (matByName.mat_velvet_lining) matByName.mat_velvet_lining.color.set(p.velvet);
    if (matByName.mat_relic_gold) matByName.mat_relic_gold.color.set(p.gold);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_rune_glow) {
      matByName.mat_rune_glow.color.set(rColor);
      setDayEmissive(matByName.mat_rune_glow, rColor, 0.22);
      setNightEmissive(matByName.mat_rune_glow, rColor, 1.45);
    }
  });

  // 1. Stepped Stone Plinth Base
  const plinth1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.022 * S, 2, L.smooth));
  const plinth1 = markNamedPart(makeMesh('tomb_plinth_lower', plinth1Geo, matStoneDark));
  plinth1.position.set(0, L.plinthH1 * 0.5, 0);
  animGroup.add(plinth1);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW2, L.plinthH2, L.plinthD2, 0.018 * S, 2, L.smooth));
  const plinth2 = markNamedPart(makeMesh('tomb_plinth_upper', plinth2Geo, matStoneTrim));
  plinth2.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.008 * S, 0);
  animGroup.add(plinth2);
  plinth2Geo.dispose();

  // 2. Hollow Stone Casket Body
  const casketGeo = makeRecessedPanel(L.casketW, L.casketH, L.casketD, L.wallT, L.casketH * 0.78, 0.018 * S, { upAxis: '+y' });
  const casketMesh = markNamedPart(makeMesh('sarcophagus_casket', casketGeo, matStone));
  casketMesh.position.set(0, L.casketBaseY + L.casketH * 0.5, 0);
  animGroup.add(casketMesh);
  casketGeo.dispose();

  // 3. Corner Pilasters, Capitals, Base Shoes & Iron Clamps
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.casketH - 0.02 * S, 0.115 * S, 0.014 * S, 2, 2.5));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.048 * S, 0.145 * S, 0.010 * S, 1, 2.6));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132 * S, 0.052 * S, 0.132 * S, 0.008 * S, 1, 2.8));
  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.casketW * 0.5 - 0.032 * S);
      const pz = sz * (L.casketD * 0.5 - 0.032 * S);

      const pilaster = makeMesh(`tomb_pilaster_${tag}`, pilasterGeo, matStoneTrim);
      pilaster.position.set(px, L.casketBaseY + L.casketH * 0.5, pz);
      animGroup.add(pilaster);

      const capTop = makeMesh(`tomb_pilaster_cap_${tag}`, capGeo, matStoneTrim);
      capTop.position.set(px, L.casketBaseY + L.casketH - 0.028 * S, pz);
      animGroup.add(capTop);

      const capBot = makeMesh(`tomb_pilaster_shoe_${tag}`, capGeo, matStoneDark);
      capBot.position.set(px, L.casketBaseY + 0.028 * S, pz);
      animGroup.add(capBot);

      const clampBand = makeMesh(`tomb_iron_clamp_${tag}`, clampGeo, matIron);
      clampBand.position.set(px, L.casketBaseY + L.casketH * 0.5, pz);
      animGroup.add(clampBand);

      const rivet = makeMesh(`tomb_clamp_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(px, L.casketBaseY + L.casketH * 0.5, pz + sz * 0.068 * S);
      animGroup.add(rivet);
    }

    // End-Wall Relief Ribs & Forged Iron Pull Rings (+/-X)
    const endBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.16 * S, 0.22 * S, 0.010 * S, 1, 2.6));
    const endBoss = makeMesh(`tomb_end_boss_${sx > 0 ? 'l' : 'r'}`, endBossGeo, matStoneTrim);
    endBoss.position.set(sx * (L.casketW * 0.5 + 0.008 * S), L.casketBaseY + L.casketH * 0.52, 0);
    animGroup.add(endBoss);
    endBossGeo.dispose();

    const rRing = 0.062 * S;
    const ringMount = makeMesh(`tomb_ring_mount_${sx > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.028 * S, 0.034 * S, 0.032 * S, 10), matIron);
    ringMount.rotation.z = Math.PI * 0.5;
    ringMount.position.set(sx * (L.casketW * 0.5 + 0.022 * S), L.casketBaseY + L.casketH * 0.56, 0);
    animGroup.add(ringMount);

    const endRing = makeMesh(`tomb_pull_ring_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(rRing, 0.013 * S, 8, 16), matBrass);
    endRing.rotation.y = Math.PI * 0.5;
    endRing.position.set(sx * (L.casketW * 0.5 + 0.036 * S), L.casketBaseY + L.casketH * 0.50, 0);
    animGroup.add(endRing);
  }
  pilasterGeo.dispose();
  capGeo.dispose();
  clampGeo.dispose();
  rivetGeo.dispose();

  // 4. Front Seal Medallion, Arcane Rune Gem & Rear Forged Hinges
  const sealGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.11 * S, 0.09 * S], [0.11 * S, 0.09 * S], [0.14 * S, 0.01 * S],
      [0.09 * S, -0.11 * S], [0, -0.15 * S], [-0.09 * S, -0.11 * S], [-0.14 * S, 0.01 * S]
    ],
    0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const sealPlate = markNamedPart(makeMesh('tomb_front_seal', sealGeo, matBrass));
  sealPlate.position.set(0, L.casketBaseY + L.casketH * 0.56, L.casketD * 0.5 + 0.010 * S);
  animGroup.add(sealPlate);
  sealGeo.dispose();

  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  const sealGem = markNamedPart(makeMesh('tomb_seal_rune_gem', sealGemGeo, matRune, false));
  sealGem.position.set(0, L.casketBaseY + L.casketH * 0.57, L.casketD * 0.5 + 0.036 * S);
  sealGem.scale.set(0.85, 1.25, 0.55);
  animGroup.add(sealGem);
  sealGemGeo.dispose();

  // Rear Heavy Iron Hinge Straps & Knuckles (-Z for back_34 polish)
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.24 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const hingePinGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.11 * S, 10);
  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.casketH * 0.72, 0.032 * S, 0.008 * S, 1, 2.5));
  for (const [hIdx, hx] of [[1, -L.casketW * 0.30], [2, 0], [3, L.casketW * 0.30]]) {
    const strap = makeMesh(`tomb_rear_hinge_strap_${hIdx}`, hingeStrapGeo, matIron);
    strap.position.set(hx, L.lidHingeY - 0.12 * S, L.lidHingeZ - 0.012 * S);
    animGroup.add(strap);

    const pin = makeMesh(`tomb_rear_hinge_pin_${hIdx}`, hingePinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(pin);
  }
  for (const sx of [-1, 1]) {
    const rearRib = makeMesh(`tomb_rear_rib_${sx > 0 ? 'l' : 'r'}`, rearRibGeo, matStoneTrim);
    rearRib.position.set(sx * L.casketW * 0.15, L.casketBaseY + L.casketH * 0.50, L.lidHingeZ - 0.008 * S);
    animGroup.add(rearRib);
  }
  hingeStrapGeo.dispose();
  hingePinGeo.dispose();
  rearRibGeo.dispose();

  // 5. Carved Rune Inscription Decals on Front & Back Unobstructed Panels
  const matRuneDecal = makeCanvasDecal('mat_tomb_inscription_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(32, 36, 44, 0.72)';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#C99B48';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#9BA4B4';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#E6C27A';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('REQUIESCAT', w * 0.5, h * 0.42, w - 56);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 18px serif';
    ctx2d.fillText('MCM · IV · IX', w * 0.5, h * 0.70, w - 64);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.08 });

  for (const [dIdx, dx] of [[1, -L.casketW * 0.26], [2, L.casketW * 0.26]]) {
    mountSurfaceDecal(`tomb_front_plaque_${dIdx}`, casketMesh, matRuneDecal, [L.casketW * 0.25, L.casketH * 0.44], {
      face: '+z',
      offsetUV: [dx, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 6. Interior Velvet Burial Cushion & Optional Relics + Asymmetric Ritual Candles
  const cushionGeo = makeRoundedBox(L.casketW - L.wallT * 2.25, 0.075 * S, L.casketD - L.wallT * 2.25, 0.022 * S, 2, 2.2);
  const cushion = markNamedPart(makeMesh('tomb_velvet_cushion', cushionGeo, matVelvet));
  cushion.position.set(0, L.cavityFloorY + 0.036 * S, 0);
  animGroup.add(cushion);
  cushionGeo.dispose();

  if (hasEffigyAndRelics) {
    // Ceremonial Relic Broadsword resting flat inside cavity
    const relicBladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.casketW * 0.48, 0.052 * S, 0.044 * S, 0.016 * S, 0.16));
    const relicBlade = markNamedPart(makeMesh('tomb_relic_blade', relicBladeGeo, matIron));
    relicBlade.rotation.z = -Math.PI * 0.5;
    relicBlade.rotation.x = Math.PI * 0.5;
    relicBlade.position.set(-L.casketW * 0.14, L.cavityFloorY + 0.088 * S, 0.02 * S);
    animGroup.add(relicBlade);
    relicBladeGeo.dispose();

    const relicGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.032 * S, 0.24 * S, 0.008 * S, 1, 2.8));
    const relicGuard = makeMesh('tomb_relic_guard', relicGuardGeo, matGold);
    relicGuard.position.set(-L.casketW * 0.14, L.cavityFloorY + 0.092 * S, 0.02 * S);
    animGroup.add(relicGuard);
    relicGuardGeo.dispose();

    const relicGripGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.18 * S, 8);
    const relicGrip = makeMesh('tomb_relic_grip', relicGripGeo, matVelvet);
    relicGrip.rotation.z = Math.PI * 0.5;
    relicGrip.position.set(-L.casketW * 0.14 - 0.105 * S, L.cavityFloorY + 0.092 * S, 0.02 * S);
    animGroup.add(relicGrip);
    relicGripGeo.dispose();

    const relicPommel = makeMesh('tomb_relic_pommel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))), matRune, false);
    relicPommel.position.set(-L.casketW * 0.14 - 0.21 * S, L.cavityFloorY + 0.092 * S, 0.02 * S);
    animGroup.add(relicPommel);

    // Gilded Burial Chalice lying near foot end of cavity
    const chaliceGeo = makeLatheProfile([
      [0, 0], [0.050 * S, 0], [0.052 * S, 0.016 * S], [0.018 * S, 0.032 * S],
      [0.016 * S, 0.085 * S], [0.058 * S, 0.115 * S], [0.064 * S, 0.175 * S],
      [0.054 * S, 0.180 * S], [0.044 * S, 0.125 * S], [0, 0.112 * S]
    ], 14);
    const chalice = markNamedPart(makeMesh('tomb_relic_chalice', chaliceGeo, matGold));
    chalice.rotation.z = Math.PI * 0.44;
    chalice.rotation.y = 0.35;
    chalice.position.set(L.casketW * 0.26, L.cavityFloorY + 0.105 * S, -0.14 * S);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    // Asymmetric Ritual Candles on Front Plinth Corners (clear of rear lid hinge sweep)
    const candleSpecs = [
      { id: 'l1', x: -L.plinthW * 0.44, z: L.plinthD * 0.40, h: 0.14 * S, r: 0.026 * S },
      { id: 'l2', x: -L.plinthW * 0.38, z: L.plinthD * 0.43, h: 0.095 * S, r: 0.022 * S },
      { id: 'r1', x: L.plinthW * 0.43, z: L.plinthD * 0.41, h: 0.115 * S, r: 0.024 * S }
    ];
    for (const c of candleSpecs) {
      const cGeo = makeLatheProfile([
        [0, 0], [c.r * 1.18, 0], [c.r * 1.05, 0.018 * S],
        [c.r, c.h * 0.88], [c.r * 0.85, c.h], [0, c.h]
      ], 10);
      const candle = makeMesh(`tomb_candle_${c.id}`, cGeo, matWax);
      candle.position.set(c.x, L.plinthH1 - 0.008 * S, c.z);
      candle.rotation.z = (rand() - 0.5) * 0.05;
      animGroup.add(candle);
      cGeo.dispose();

      const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
      const flame = makeMesh(`tomb_candle_flame_${c.id}`, flameGeo, matRune, false);
      flame.scale.set(0.7, 1.55, 0.7);
      flame.position.set(c.x, L.plinthH1 + c.h + 0.014 * S, c.z);
      animGroup.add(flame);
      flameGeo.dispose();
    }
  }

  // 7. Articulated Heavy Stone Lid (Zeroed Rest Pose Pivot + Hollow Vaulted Lid)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.lidW, L.lidW * 0.94, L.lidH, L.lidD, L.lidD * 0.88, L.lidArchH, {
    hollow: true, wallThickness: 0.045 * S
  });
  const lidMesh = markNamedPart(makeMesh('sarcophagus_lid', lidGeo, matStone));
  lidMesh.position.set(0, L.lidH * 0.5, L.casketD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Hollow Vaulted Lid Trim Bands (Zero Z-Fighting & Hollow Clearance)
  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.095 * S, 0.092 * S, L.lidH + 0.018 * S, L.lidD + 0.026 * S, L.lidD * 0.88 + 0.026 * S, L.lidArchH + 0.016 * S,
    { hollow: true, wallThickness: 0.032 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.lidW * 0.34], [2, L.lidW * 0.34]]) {
    const band = makeMesh(`tomb_lid_band_${bIdx}`, lidBandGeo, matStoneTrim);
    band.position.set(bx, L.lidH * 0.5, L.casketD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // Central Longitudinal Stone Crown Spine & Front Iron Hasp
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.82, 0.042 * S, 0.14 * S, 0.010 * S, 1, 2.6));
  const spineMesh = markNamedPart(makeMesh('tomb_lid_spine', spineGeo, matStoneTrim));
  spineMesh.position.set(0, L.lidH + L.lidArchH - 0.014 * S, L.casketD * 0.5);
  lidOffset.add(spineMesh);
  spineGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.135 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const haspMesh = makeMesh('tomb_lid_hasp', haspGeo, matIron);
  haspMesh.position.set(0, -0.018 * S, L.casketD + 0.022 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // Carved Lid Effigy Crest, Bosses & Localized Emissive Rune Inlay
  if (hasEffigyAndRelics) {
    const crestShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-0.14 * S, 0.12 * S], [0.14 * S, 0.12 * S], [0.16 * S, -0.02 * S],
        [0.09 * S, -0.15 * S], [0, -0.20 * S], [-0.09 * S, -0.15 * S], [-0.16 * S, -0.02 * S]
      ],
      0.036 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1 }
    ));
    const crestShield = markNamedPart(makeMesh('tomb_lid_effigy_crest', crestShieldGeo, matStoneTrim));
    crestShield.position.set(-L.lidW * 0.06, L.lidH + L.lidArchH + 0.016 * S, L.casketD * 0.5);
    lidOffset.add(crestShield);
    crestShieldGeo.dispose();

    const lidRuneGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.52, 0.018 * S, 0.032 * S, 0.004 * S, 1, 2.5));
    const lidRune = makeMesh('tomb_lid_rune_inlay', lidRuneGeo, matRune, false);
    lidRune.position.set(0, L.lidH + L.lidArchH + 0.010 * S, L.casketD * 0.5);
    lidOffset.add(lidRune);
    lidRuneGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const boss = makeMesh(`tomb_lid_boss_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bossGeo, matBrass);
        boss.scale.set(1.0, 0.55, 1.0);
        boss.position.set(sx * L.lidW * 0.34, L.lidH + L.lidArchH * 0.56, L.casketD * 0.5 + sz * L.lidD * 0.34);
        lidOffset.add(boss);
      }
    }
    bossGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.03 * S, L.casketD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.plinthW * 0.44, L.plinthH1, L.plinthD * 0.40], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.plinthW * 0.44, L.plinthH1, L.plinthD * 0.40], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_sarcophagus_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_sarcophagus_lid',
    type: 'box',
    parentNode: lidOffset,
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