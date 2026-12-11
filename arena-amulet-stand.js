// Asset: arena_amulet_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'arena_amulet_stand',
  name: 'Arena Amulet Stand',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['arena', 'amulet', 'stand', 'pedestal', 'dungeon', 'fantasy', 'relic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Velvet cradle seat inside reliquary deck for champion amulet or relic pickups',
    top_stack: 'Top finial crown of the hinged reliquary hood for small props or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'champion_gold',
      options: ['champion_gold', 'gladiator_iron', 'arcane_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.90,
      max: 1.45,
      step: 0.05
    },
    hasSideBraziers: {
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
      label: 'Champion Gold Stand',
      values: { colorway: 'champion_gold', accentColor: '', standHeight: 1.15, hasSideBraziers: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Gladiator Pedestal',
      values: { colorway: 'gladiator_iron', accentColor: '', standHeight: 0.90, hasSideBraziers: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Colosseum Reliquary',
      values: { colorway: 'champion_gold', accentColor: '', standHeight: 1.45, hasSideBraziers: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Night Shrine',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', standHeight: 1.20, hasSideBraziers: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Iron Display Stand',
      values: { colorway: 'gladiator_iron', accentColor: '#FF9E2C', standHeight: 1.05, hasSideBraziers: false, openAmount: 0.35, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'arena_champion_amulet',
    'colosseum_torch_brazier',
    'gladiator_weapon_rack',
    'arena_victory_banner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['champion_gold', 'gladiator_iron', 'arcane_obsidian'], 'champion_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.90, 1.45, 1.15);
  const hasSideBraziers = options.hasSideBraziers !== undefined ? Boolean(options.hasSideBraziers) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasSideBraziers, openAmount, nightMode, scale: scaleVal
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
    champion_gold: {
      stone: '#8C8478',
      stoneDark: '#696259',
      brass: '#D9A74A',
      iron: '#3D434D',
      velvet: '#A82838',
      gem: '#FF3B6B',
      ember: '#FF9E2C',
      glass: '#A6DCF5'
    },
    gladiator_iron: {
      stone: '#767D87',
      stoneDark: '#515761',
      brass: '#B89B6A',
      iron: '#333942',
      velvet: '#7A2E3A',
      gem: '#FF9E2C',
      ember: '#FF6B2C',
      glass: '#9ECAE0'
    },
    arcane_obsidian: {
      stone: '#484D5C',
      stoneDark: '#2F3340',
      brass: '#C49A45',
      iron: '#242933',
      velvet: '#3A2E6E',
      gem: '#00E5FF',
      ember: '#00E5FF',
      glass: '#8FD3F4'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.champion_gold;
  const gemHex = resolveHex(accentColor, pal.gem);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const footH = 0.036 * S;
  const plinthLowW = 0.64 * S;
  const plinthLowD = 0.58 * S;
  const plinthLowH = 0.075 * S;
  const plinthMidW = 0.50 * S;
  const plinthMidD = 0.46 * S;
  const plinthMidH = 0.068 * S;
  const plinthTopY = footH + plinthLowH + plinthMidH;

  const deckW = 0.52 * S;
  const deckD = 0.44 * S;
  const deckH = 0.115 * S;
  const hoodH = 0.125 * S;
  const hoodArchH = 0.145 * S;
  const finialH = 0.085 * S;
  const totalUpperH = deckH + hoodH + hoodArchH + finialH;
  const colH = Math.max(0.32 * S, standHeight * S - plinthTopY - totalUpperH);
  const colTopY = plinthTopY + colH;
  const rColBot = 0.175 * S;
  const rColMid = 0.135 * S;
  const rColTop = 0.165 * S;

  const deckCenterY = colTopY + deckH * 0.5;
  const deckTopY = colTopY + deckH;
  const hingeY = deckTopY;
  const hingeZ = -deckD * 0.5 + 0.012 * S;

  const L = strictLayout({
    S, footH,
    plinthLowW, plinthLowD, plinthLowH,
    plinthMidW, plinthMidD, plinthMidH, plinthTopY,
    colH, colTopY, rColBot, rColMid, rColTop,
    deckW, deckD, deckH, deckCenterY, deckTopY,
    hoodH, hoodArchH, finialH, hingeY, hingeZ,
    hasSideBraziers: hasSideBraziers ? 1 : 0,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matStone = makeMat('mat_stand_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matStoneDark = makeMat('mat_stand_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.86, metalness: 0.04, microKind: 'stone'
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_stand_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGem = makeMat('mat_amulet_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: emberHex, roughness: 0.42, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.32 : 0.28,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.28,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.32,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.champion_gold;
    const gHex = rHex(applied.accentColor, p.gem);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_stand_stone) matByName.mat_stand_stone.color.set(p.stone);
    if (matByName.mat_stand_stone_dark) matByName.mat_stand_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
    if (matByName.mat_stand_glass) matByName.mat_stand_glass.color.set(p.glass);
    if (matByName.mat_amulet_gem) {
      matByName.mat_amulet_gem.color.set(gHex);
      setDayEmissive(matByName.mat_amulet_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_amulet_gem, gHex, 1.40);
    }
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(eHex);
      setDayEmissive(matByName.mat_brazier_ember, eHex, 0.28);
      setNightEmissive(matByName.mat_brazier_ember, eHex, 1.32);
    }
  });

  // 1. Stepped Arena Plinth & Corner Feet
  const plinthLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthLowW, L.plinthLowH, L.plinthLowD, 0.016 * S, 2, L.smoothness, 0.96
  ));
  const plinthLow = markNamedPart(makeMesh('stand_plinth_low', plinthLowGeo, matStoneDark));
  plinthLow.position.set(0, L.footH + L.plinthLowH * 0.5, 0);
  animGroup.add(plinthLow);
  plinthLowGeo.dispose();

  const plinthMidGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthMidW, L.plinthMidH, L.plinthMidD, 0.014 * S, 2, L.smoothness, 0.93
  ));
  const plinthMid = markNamedPart(makeMesh('stand_plinth_mid', plinthMidGeo, matStone));
  plinthMid.position.set(0, L.footH + L.plinthLowH + L.plinthMidH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthMid);
  plinthMidGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.footH + 0.012 * S, 0.105 * S, 0.014 * S, 1, 2.8));
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.068 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`stand_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthLowW * 0.5 - 0.048 * S), (L.footH + 0.012 * S) * 0.5, sz * (L.plinthLowD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const cap = makeMesh(`plinth_corner_cap_${tag}`, cornerCapGeo, matBrass);
      cap.position.set(sx * (L.plinthLowW * 0.5 - 0.022 * S), L.footH + L.plinthLowH - 0.004 * S, sz * (L.plinthLowD * 0.5 - 0.022 * S));
      animGroup.add(cap);
    }
  }
  footGeo.dispose();
  cornerCapGeo.dispose();

  // 2. Sculpted Colosseum Column & Diagonal Buttress Ribs
  const colPts = [
    [0, -0.015 * S],
    [L.rColBot * 1.12, -0.015 * S],
    [L.rColBot * 1.14, 0.025 * S],
    [L.rColBot * 0.98, 0.055 * S],
    [L.rColMid * 1.04, L.colH * 0.35],
    [L.rColMid * 0.96, L.colH * 0.72],
    [L.rColTop * 1.06, L.colH - 0.045 * S],
    [L.rColTop * 1.16, L.colH - 0.012 * S],
    [L.rColTop * 1.12, L.colH + 0.018 * S],
    [0, L.colH + 0.018 * S]
  ];
  const colGeo = makeLatheProfile(colPts, lodSeg(16, 10), null, 38);
  const colMesh = markNamedPart(makeMesh('stand_column', colGeo, matStone));
  colMesh.position.set(0, L.plinthTopY, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.colH * 0.88, 0.072 * S, 0.010 * S, 1, 2.5, 0.82));
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const rPlace = L.rColMid * 1.02;
    const buttress = makeMesh(`column_buttress_${i + 1}`, buttressGeo, matStoneDark);
    buttress.position.set(Math.cos(ang) * rPlace, L.plinthTopY + L.colH * 0.44, Math.sin(ang) * rPlace);
    buttress.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  // Front & Rear Crest Tablets + Decals
  const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.14 * S, 0.042 * S, 0.008 * S, 1, 2.6));
  const frontTablet = markNamedPart(makeMesh('stand_front_tablet', tabletGeo, matBrass));
  frontTablet.position.set(0, L.plinthTopY + L.colH * 0.52, L.rColMid + 0.022 * S);
  animGroup.add(frontTablet);

  const rearTablet = makeMesh('stand_rear_tablet', tabletGeo, matBrass);
  rearTablet.position.set(0, L.plinthTopY + L.colH * 0.52, -(L.rColMid + 0.022 * S));
  animGroup.add(rearTablet);
  tabletGeo.dispose();

  const matFrontCrest = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B231B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D9A74A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.34, h * 0.72);
    ctx2d.lineTo(w * 0.66, h * 0.28);
    ctx2d.moveTo(w * 0.66, h * 0.72);
    ctx2d.lineTo(w * 0.34, h * 0.28);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA', w * 0.5, h * 0.50, w - 44);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('arena_front_crest_decal', frontTablet, matFrontCrest, [0.185 * S, 0.105 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearRune = makeCanvasDecal('mat_arena_rear_rune', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#26211B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C49A45';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, h * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.stroke();
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });

  mountSurfaceDecal('arena_rear_rune_decal', rearTablet, matRearRune, [0.185 * S, 0.105 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Recessed Reliquary Deck, Velvet Cushion & Brass Corner Hardware
  const deckGeo = makeRecessedPanel(
    L.deckW, L.deckH, L.deckD, 0.048 * S, L.deckH * 0.62, 0.014 * S, { upAxis: '+y' }
  );
  const deckMesh = markNamedPart(makeMesh('stand_reliquary_deck', deckGeo, matStoneDark));
  deckMesh.position.set(0, L.deckCenterY, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const deckCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.deckH + 0.014 * S, 0.056 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`deck_corner_${tag}`, deckCornerGeo, matBrass);
      corner.position.set(sx * (L.deckW * 0.5 - 0.012 * S), L.deckCenterY, sz * (L.deckD * 0.5 - 0.012 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`deck_rivet_${tag}`, rivetGeo, matIron);
      rivet.position.set(sx * (L.deckW * 0.5 - 0.010 * S), L.deckCenterY + L.deckH * 0.22, sz * (L.deckD * 0.5 + 0.012 * S));
      animGroup.add(rivet);
    }
  }
  deckCornerGeo.dispose();
  rivetGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.058 * S, 0.044 * S], [0.058 * S, 0.044 * S], [0.045 * S, -0.052 * S], [0, -0.072 * S], [-0.045 * S, -0.052 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('stand_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.deckTopY - 0.040 * S, L.deckD * 0.5 + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGem = makeMesh('stand_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))), matGem, false);
  lockGem.position.set(0, L.deckTopY - 0.040 * S, L.deckD * 0.5 + 0.022 * S);
  animGroup.add(lockGem);

  const velvetGeo = makeRoundedBox(L.deckW - 0.112 * S, 0.044 * S, L.deckD - 0.112 * S, 0.016 * S, 2, 2.2);
  const velvetMesh = markNamedPart(makeMesh('stand_velvet_cushion', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.deckTopY - L.deckH * 0.42, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  // 4. Sculpted Amulet Easel & Hero Champion Arena Amulet (core_pivot)
  const cushionTopY = L.deckTopY - L.deckH * 0.42 + 0.020 * S;
  const easelBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.024 * S, 0.14 * S, 0.008 * S, 1, 2.6));
  const easelBase = makeMesh('amulet_easel_base', easelBaseGeo, matBrass);
  easelBase.position.set(0, cushionTopY + 0.008 * S, -0.01 * S);
  animGroup.add(easelBase);
  easelBaseGeo.dispose();

  const easelBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.125 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const easelBack = makeMesh('amulet_easel_back', easelBackGeo, matIron);
  easelBack.position.set(0, cushionTopY + 0.068 * S, -0.042 * S);
  easelBack.rotation.x = -0.42;
  animGroup.add(easelBack);
  easelBackGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, cushionTopY + 0.078 * S, -0.004 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-15, 15] }
  }));
  const amuletTilt = makeOffsetGroup(corePivot, 'amulet_display_offset', { rot: [-0.42, 0, 0] });

  const rAmulet = 0.062 * S;
  const amuletRingPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    amuletRingPts.push([Math.cos(a) * rAmulet, Math.sin(a) * rAmulet]);
  }
  const amuletBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    amuletRingPts, 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const amuletBezel = markNamedPart(makeMesh('arena_amulet_bezel', amuletBezelGeo, matBrass));
  amuletTilt.add(amuletBezel);
  amuletBezelGeo.dispose();

  const amuletGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const amuletGem = markNamedPart(makeMesh('arena_amulet_gem', amuletGemGeo, matGem, false));
  amuletGem.scale.set(1.0, 1.15, 0.65);
  amuletGem.position.set(0, 0, 0.012 * S);
  amuletTilt.add(amuletGem);
  amuletGemGeo.dispose();

  const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.024 * S, 0.028 * S, 0.004 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    const prong = makeMesh(`amulet_prong_${i + 1}`, prongGeo, matIron);
    prong.position.set(Math.cos(ang) * (rAmulet * 0.68), Math.sin(ang) * (rAmulet * 0.68), 0.012 * S);
    prong.rotation.z = ang + Math.PI * 0.5;
    amuletTilt.add(prong);
  }
  prongGeo.dispose();

  const bailGeo = new THREE.TorusGeometry(0.018 * S, 0.006 * S, 8, 12);
  const amuletBail = makeMesh('arena_amulet_bail', bailGeo, matBrass);
  amuletBail.position.set(0, rAmulet + 0.010 * S, 0);
  amuletTilt.add(amuletBail);
  bailGeo.dispose();

  const chainPts = [
    [-0.012 * S, cushionTopY + 0.132 * S, -0.032 * S],
    [-0.088 * S, cushionTopY + 0.035 * S, -0.025 * S],
    [-0.115 * S, cushionTopY + 0.012 * S, 0.055 * S],
    [0, cushionTopY + 0.010 * S, 0.105 * S],
    [0.115 * S, cushionTopY + 0.012 * S, 0.055 * S],
    [0.088 * S, cushionTopY + 0.035 * S, -0.025 * S],
    [0.012 * S, cushionTopY + 0.132 * S, -0.032 * S]
  ];
  const chainGeo = makeTaperedTube(chainPts, 0.0075 * S, lodSeg(22, 12), 6, { profile: 'round' });
  const chainMesh = markNamedPart(makeMesh('arena_amulet_chain', chainGeo, matBrass));
  animGroup.add(chainMesh);
  chainGeo.dispose();

  // 5. Hinged Protective Reliquary Hood (Zeroed Rest Pose + Hollow Vault)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidCenterZ = L.deckD * 0.5 - 0.012 * S;
  const hoodW = L.deckW - 0.024 * S;
  const hoodD = L.deckD - 0.024 * S;

  const glassVaultGeo = makeVaultedChestBox(hoodW, hoodW * 0.96, L.hoodH, hoodD, hoodD * 0.96, L.hoodArchH, {
    hollow: true, wallThickness: 0.018 * S
  });
  const glassVault = markNamedPart(makeMesh('reliquary_hood_glass', glassVaultGeo, matGlass, false));
  glassVault.position.set(0, L.hoodH * 0.5, lidCenterZ);
  lidOffset.add(glassVault);
  glassVaultGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.044 * S, 0.046 * S, L.hoodH + 0.014 * S, hoodD + 0.022 * S, hoodD + 0.024 * S, L.hoodArchH + 0.014 * S,
    { hollow: true, wallThickness: 0.020 * S }
  ));
  for (const [rIdx, rx] of [[1, -hoodW * 0.34], [2, hoodW * 0.34]]) {
    const rib = makeMesh(`reliquary_hood_rib_${rIdx}`, ribGeo, matBrass);
    rib.position.set(rx, L.hoodH * 0.5, lidCenterZ);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Open-Bottom Brass Rim Frame (4 Perimeter Bars -> Zero Interior Clipping)
  const rimLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(hoodW + 0.020 * S, 0.026 * S, 0.028 * S, 0.005 * S, 1, 2.8));
  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, hoodD - 0.024 * S, 0.005 * S, 1, 2.8));
  const rimFront = makeMesh('hood_rim_front', rimLongGeo, matBrass);
  rimFront.position.set(0, 0.013 * S, lidCenterZ + hoodD * 0.5);
  lidOffset.add(rimFront);
  const rimBack = makeMesh('hood_rim_back', rimLongGeo, matBrass);
  rimBack.position.set(0, 0.013 * S, lidCenterZ - hoodD * 0.5);
  lidOffset.add(rimBack);
  for (const sx of [-1, 1]) {
    const rimSide = makeMesh(`hood_rim_${sx > 0 ? 'l' : 'r'}`, rimSideGeo, matBrass);
    rimSide.position.set(sx * (hoodW * 0.5), 0.013 * S, lidCenterZ);
    lidOffset.add(rimSide);
  }
  rimLongGeo.dispose();
  rimSideGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.034 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`hood_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matIron);
    knuckle.position.set(sx * (hoodW * 0.28), 0.006 * S, 0.002 * S);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.072 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const hasp = makeMesh('hood_front_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.012 * S, lidCenterZ + hoodD * 0.5 + 0.014 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const finialPts = [
    [0, -0.008 * S],
    [0.044 * S, -0.008 * S],
    [0.048 * S, 0.012 * S],
    [0.022 * S, 0.026 * S],
    [0.034 * S, 0.048 * S],
    [0.014 * S, 0.068 * S],
    [0, L.finialH]
  ];
  const finialGeo = makeLatheProfile(finialPts, lodSeg(12, 8), null, 34);
  const finialMesh = markNamedPart(makeMesh('reliquary_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.hoodH + L.hoodArchH + 0.006 * S, lidCenterZ);
  lidOffset.add(finialMesh);
  finialGeo.dispose();

  // 6. Optional Twin Side Arena Braziers (Structure Toggle)
  if (hasSideBraziers) {
    const brazierY = L.plinthTopY + L.colH * 0.70;
    const bowlPts = [
      [0, -0.012 * S],
      [0.028 * S, -0.012 * S],
      [0.044 * S, 0.010 * S],
      [0.088 * S, 0.044 * S],
      [0.096 * S, 0.072 * S],
      [0.078 * S, 0.076 * S],
      [0.064 * S, 0.038 * S],
      [0, 0.032 * S]
    ];
    const bowlGeo = makeLatheProfile(bowlPts, lodSeg(14, 8), null, 36);
    const coalGeo = makeSmoothBlob(0.058 * S, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.2, scaleX: 1.0, scaleY: 0.58, scaleZ: 1.0, seed: 13
    });
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const armPts = [
        [sx * (L.rColMid - 0.025 * S), brazierY - 0.11 * S, 0],
        [sx * (L.rColMid + 0.105 * S), brazierY - 0.09 * S, 0],
        [sx * (L.deckW * 0.5 + 0.115 * S), brazierY - 0.04 * S, 0],
        [sx * (L.deckW * 0.5 + 0.115 * S), brazierY + 0.012 * S, 0]
      ];
      const armGeo = makeTaperedTube(armPts, [0.022 * S, 0.018 * S, 0.015 * S, 0.016 * S], lodSeg(14, 8), 8, { profile: 'rect' });
      const armMesh = makeMesh(`brazier_arm_${sideTag}`, armGeo, matIron);
      animGroup.add(armMesh);
      armGeo.dispose();

      const bx = sx * (L.deckW * 0.5 + 0.115 * S);
      const bowl = markNamedPart(makeMesh(`brazier_bowl_${sideTag}`, bowlGeo, matBrass));
      bowl.position.set(bx, brazierY, 0);
      animGroup.add(bowl);

      const coals = makeMesh(`brazier_embers_${sideTag}`, coalGeo, matEmber, false);
      coals.position.set(bx, brazierY + 0.056 * S, 0);
      animGroup.add(coals);

      const shard = makeMesh(`brazier_flame_core_${sideTag}`, shardGeo, matEmber, false);
      shard.position.set(bx, brazierY + 0.088 * S, 0);
      shard.rotation.set(0.2 * sx, 0.5, 0.15 * sx);
      animGroup.add(shard);
    }
    bowlGeo.dispose();
    coalGeo.dispose();
    shardGeo.dispose();
  }

  // 7. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, cushionTopY + 0.055 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hoodH + L.hoodArchH + L.finialH + 0.006 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_arena_stand_body',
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