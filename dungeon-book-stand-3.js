// Asset: dungeon_book_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Hinged arcane lectern with hollow secret compartment, open grimoire, and wrought-iron sconces

export const meta = {
  id: 'dungeon_book_stand',
  name: 'Dungeon Book Stand',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'readable_tome', 'customizable_colorway'],
  sceneTags: ['dungeon', 'lectern', 'book_stand', 'grimoire', 'arcane', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside secret lectern compartment for scrolls, keys, or glowing relics',
    top_stack: 'Center of slanted lectern deck for placing tomes, candles, or ritual props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_stone',
      options: ['crypt_stone', 'royal_oak', 'obsidian_arcane']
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
      min: 0.95,
      max: 1.35,
      step: 0.05
    },
    hasGrimoire: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideSconces: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Arcane Crypt Lectern',
      values: { colorway: 'crypt_stone', accentColor: '', standHeight: 1.15, hasGrimoire: true, hasSideSconces: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Bare Stone Pedestal',
      values: { colorway: 'crypt_stone', accentColor: '', standHeight: 0.95, hasGrimoire: false, hasSideSconces: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Archive Lectern',
      values: { colorway: 'royal_oak', accentColor: '', standHeight: 1.35, hasGrimoire: true, hasSideSconces: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Obsidian Ritual Stand',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', standHeight: 1.20, hasGrimoire: true, hasSideSconces: true, openAmount: 0.35, nightMode: true }
    },
    alt_silhouette: {
      label: 'Sconced Empty Lectern',
      values: { colorway: 'royal_oak', accentColor: '#FF9E2C', standHeight: 1.05, hasGrimoire: false, hasSideSconces: true, openAmount: 0.65, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_wall_sconce',
    'arcane_spell_tome',
    'dungeon_stone_altar',
    'wooden_dungeon_bookshelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_stone', 'royal_oak', 'obsidian_arcane'], 'crypt_stone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.95, 1.35, 1.15);
  const hasGrimoire = options.hasGrimoire !== undefined ? Boolean(options.hasGrimoire) : true;
  const hasSideSconces = options.hasSideSconces !== undefined ? Boolean(options.hasSideSconces) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasGrimoire, hasSideSconces, openAmount, nightMode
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
    crypt_stone: {
      stone: '#6B727E', wood: '#6E4726', iron: '#383F48', brass: '#D4A24C',
      leather: '#5B2B29', parchment: '#EFE3C6', cloth: '#A82E3A', wax: '#F6ECD8',
      gem: '#00E5FF', flame: '#FF9E2C'
    },
    royal_oak: {
      stone: '#7C7A72', wood: '#8E5B32', iron: '#3E4550', brass: '#E2B454',
      leather: '#4B281E', parchment: '#F3E8CE', cloth: '#2F5FA8', wax: '#FFF5E1',
      gem: '#FF9E2C', flame: '#FFA834'
    },
    obsidian_arcane: {
      stone: '#363A44', wood: '#47362E', iron: '#282D36', brass: '#C79B52',
      leather: '#35223B', parchment: '#E8DEC4', cloth: '#6D2E7E', wax: '#EDE4D3',
      gem: '#FF3B6B', flame: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_stone;
  const gemHex = resolveHex(accentColor, pal.gem);
  const flameHex = colorway === 'obsidian_arcane' ? resolveHex(accentColor, pal.flame) : pal.flame;

  const deskW = 0.68;
  const deskD = 0.48;
  const deskBoxH = 0.11;
  const lidThick = 0.028;
  const deskTiltRad = 0.36;
  const plinthLowerH = 0.085;
  const plinthUpperH = 0.065;
  const rPlinthLower = 0.34;
  const rPlinthUpper = 0.255;
  const colBaseY = 0.135;
  const deskHingeY = standHeight - 0.05;
  const deskHingeZ = -deskD * 0.44;
  const colTopY = deskHingeY - 0.165;
  const colH = Math.max(0.45, colTopY - colBaseY);
  const rSconceX = deskW * 0.5 + 0.115;

  const L = strictLayout({
    standHeight, hasGrimoire, hasSideSconces,
    deskW, deskD, deskBoxH, lidThick, deskTiltRad,
    plinthLowerH, plinthUpperH, rPlinthLower, rPlinthUpper,
    colBaseY, colTopY, colH, deskHingeY, deskHingeZ, rSconceX
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matStone = makeMat('mat_stand_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.57, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_stand_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matParchment = makeMat('mat_stand_parchment', 'primary_surface', {
    color: pal.parchment, roughness: 0.84, metalness: 0.0
  });
  const matCloth = makeMat('mat_stand_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.80, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_stand_wax', 'secondary_trim', {
    color: pal.wax, roughness: 0.46, metalness: 0.02
  });
  const matGem = makeMat('mat_stand_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_stand_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.55,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_stone;
    const gHex = rHex(applied.accentColor, p.gem);
    const fHex = applied.colorway === 'obsidian_arcane' ? rHex(applied.accentColor, p.flame) : p.flame;
    if (matByName.mat_stand_stone) matByName.mat_stand_stone.color.set(p.stone);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_stand_leather) matByName.mat_stand_leather.color.set(p.leather);
    if (matByName.mat_stand_parchment) matByName.mat_stand_parchment.color.set(p.parchment);
    if (matByName.mat_stand_cloth) matByName.mat_stand_cloth.color.set(p.cloth);
    if (matByName.mat_stand_wax) matByName.mat_stand_wax.color.set(p.wax);
    if (matByName.mat_stand_gem) {
      matByName.mat_stand_gem.color.set(gHex);
      setDayEmissive(matByName.mat_stand_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_stand_gem, gHex, 1.45);
    }
    if (matByName.mat_stand_flame) {
      matByName.mat_stand_flame.color.set(fHex);
      setDayEmissive(matByName.mat_stand_flame, fHex, 0.55);
      setNightEmissive(matByName.mat_stand_flame, fHex, 1.65);
    }
  });

  // 1. Stepped Chiseled Octagonal Stone Plinth
  const plinthLowerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [L.rPlinthLower, 0], [L.rPlinthLower, L.plinthLowerH * 0.78],
    [L.rPlinthLower - 0.022, L.plinthLowerH], [0, L.plinthLowerH]
  ], 8)));
  const plinthLower = markNamedPart(makeMesh('plinth_base_lower', plinthLowerGeo, matStone));
  plinthLower.rotation.y = Math.PI / 8;
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [L.rPlinthUpper, 0], [L.rPlinthUpper, L.plinthUpperH * 0.75],
    [L.rPlinthUpper - 0.024, L.plinthUpperH], [0, L.plinthUpperH]
  ], 8)));
  const plinthUpper = markNamedPart(makeMesh('plinth_base_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.plinthLowerH - 0.012, 0);
  plinthUpper.rotation.y = Math.PI / 8;
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  // 2. Central Turned Pedestal Column + Iron Collars + Buttresses
  const colProfile = [
    [0, 0], [0.175, 0], [0.175, 0.045], [0.145, 0.085],
    [0.112, L.colH * 0.26], [0.104, L.colH * 0.42],
    [0.132, L.colH * 0.49], [0.132, L.colH * 0.55],
    [0.102, L.colH * 0.62], [0.108, L.colH * 0.80],
    [0.155, L.colH * 0.93], [0.172, L.colH], [0, L.colH]
  ];
  const colGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(colProfile, 12)));
  const pedestalColumn = markNamedPart(makeMesh('pedestal_column', colGeo, matStone));
  pedestalColumn.position.set(0, L.colBaseY, 0);
  animGroup.add(pedestalColumn);
  colGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.08, 0.0], [0.30, 0.0], [0.29, 0.045], [0.21, 0.13], [0.14, 0.27], [0.08, 0.29]
  ], 0.036, 0.006, { axis: 'z', cornerRadius: 0.008, bevelSegments: 2 }));
  const rivetGeo = new THREE.SphereGeometry(0.011, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const buttress = makeMesh(`plinth_buttress_${i + 1}`, buttressGeo, matIron);
    buttress.position.set(0, 0.025, 0);
    buttress.rotation.y = ang;
    animGroup.add(buttress);

    const bolt = makeMesh(`plinth_buttress_rivet_${i + 1}`, rivetGeo, matBrass);
    bolt.position.set(Math.cos(ang) * 0.255, 0.082, -Math.sin(ang) * 0.255);
    animGroup.add(bolt);
  }
  buttressGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.100, 0], [0.126, 0], [0.130, 0.012], [0.130, 0.036], [0.126, 0.048], [0.100, 0.048]
  ], 12));
  for (const [cIdx, frac] of [[1, 0.28], [2, 0.75]]) {
    const cy = L.colBaseY + L.colH * frac;
    const collar = makeMesh(`column_iron_collar_${cIdx}`, collarGeo, matIron);
    collar.position.set(0, cy, 0);
    animGroup.add(collar);
    for (let rIdx = 0; rIdx < 4; rIdx++) {
      const rAng = (rIdx * Math.PI) / 2;
      const riv = makeMesh(`collar_${cIdx}_rivet_${rIdx + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.cos(rAng) * 0.130, cy + 0.024, Math.sin(rAng) * 0.130);
      animGroup.add(riv);
    }
  }
  collarGeo.dispose();

  // Front Arcane Medallion (+Z) & Rear Iron Ring Pull (-Z) for 360° polish
  const midRingY = L.colBaseY + L.colH * 0.52;
  const medallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.052, 0.056], [0.052, 0.056], [0.062, 0.0], [0.0, -0.072], [-0.062, 0.0]
  ], 0.022, 0.005, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }));
  const frontMedallion = markNamedPart(makeMesh('column_front_medallion', medallionGeo, matBrass));
  frontMedallion.position.set(0, midRingY, 0.128);
  animGroup.add(frontMedallion);
  medallionGeo.dispose();

  const colRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026, 0)));
  const colRune = makeMesh('column_rune_gem', colRuneGeo, matGem, false);
  colRune.position.set(0, midRingY, 0.144);
  colRune.scale.set(0.85, 1.25, 0.65);
  animGroup.add(colRune);
  colRuneGeo.dispose();

  const rearBoss = makeMesh('column_rear_boss', makeRoundedBox(0.062, 0.062, 0.026, 0.008, 1, 2.4), matIron);
  rearBoss.position.set(0, midRingY, -0.128);
  animGroup.add(rearBoss);
  const rearRing = makeMesh('column_rear_ring', new THREE.TorusGeometry(0.042, 0.009, 8, 14), matBrass);
  rearRing.position.set(0, midRingY - 0.036, -0.144);
  animGroup.add(rearRing);

  // 4 Capital Support Corbel Struts bridging Column -> Lectern Underside
  for (const [sIdx, sx, sz] of [[1, -1, -1], [2, 1, -1], [3, -1, 1], [4, 1, 1]]) {
    const pBot = [sx * 0.105, L.colTopY - 0.12, sz * 0.085];
    const pTop = [sx * (L.deskW * 0.34), L.colTopY + 0.03 - sz * 0.055, sz * (L.deskD * 0.28)];
    makeStrutBetween(`capital_corbel_${sIdx}`, pBot, pTop, [0.018, 0.015], matIron, {
      embed: 0.022, radialSeg: 8, parent: animGroup
    });
  }

  // 3. Slanted Lectern Storage Cradle (Hollow Secret Compartment)
  const deskCradleGroup = makeGroup('desk_cradle_tilt');
  deskCradleGroup.position.set(0, L.deskHingeY, L.deskHingeZ);
  deskCradleGroup.rotation.x = L.deskTiltRad;
  animGroup.add(deskCradleGroup);

  const deskBoxGeo = makeRecessedPanel(L.deskW, L.deskBoxH, L.deskD, 0.042, L.deskBoxH * 0.76, 0.012, { upAxis: '+y' });
  const deskBoxMesh = markNamedPart(makeMesh('lectern_cradle_box', deskBoxGeo, matWood));
  deskBoxMesh.position.set(0, -L.deskBoxH * 0.5, L.deskD * 0.5);
  deskCradleGroup.add(deskBoxMesh);
  deskBoxGeo.dispose();

  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, L.deskBoxH + 0.010, 0.044, 0.008, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [0, 1]) {
      const cap = makeMesh(`cradle_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matBrass);
      cap.position.set(sx * (L.deskW * 0.5 - 0.012), -L.deskBoxH * 0.5, sz === 0 ? 0.012 : L.deskD - 0.012);
      deskCradleGroup.add(cap);
    }
  }
  cornerCapGeo.dispose();

  // Front Lock Plate & Glowing Gem on Lectern Cradle
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.048, 0.036], [0.048, 0.036], [0.038, -0.040], [0, -0.056], [-0.038, -0.040]
  ], 0.016, 0.004, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }));
  const lockPlate = markNamedPart(makeMesh('lectern_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, -L.deskBoxH * 0.44, L.deskD + 0.008);
  deskCradleGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGem = makeMesh('lectern_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017, 0))), matGem, false);
  lockGem.position.set(0, -L.deskBoxH * 0.44, L.deskD + 0.020);
  deskCradleGroup.add(lockGem);

  // Rear Forged Hinge Knuckles (back_34 detail)
  const knuckleGeo = makeRoundedBox(0.042, 0.026, 0.026, 0.007, 1, 2.4);
  for (const [kIdx, kx] of [[1, -L.deskW * 0.30], [2, L.deskW * 0.30]]) {
    const knuckle = makeMesh(`rear_hinge_knuckle_${kIdx}`, knuckleGeo, matIron);
    knuckle.position.set(kx, -0.006, -0.008);
    deskCradleGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // Secret Compartment Interior (Velvet Lining, Tied Scroll, Glowing Relic Crystal)
  const cavityFloorY = -L.deskBoxH * 0.76;
  const velvetPad = makeMesh('compartment_velvet_pad', makeRoundedBox(L.deskW - 0.096, 0.008, L.deskD - 0.096, 0.003, 1, 2.2), matCloth);
  velvetPad.position.set(0, cavityFloorY + 0.004, L.deskD * 0.5);
  deskCradleGroup.add(velvetPad);

  const scrollGeo = makeLatheProfile([
    [0, -0.11], [0.024, -0.11], [0.024, 0.11], [0, 0.11]
  ], 10);
  const scrollMesh = markNamedPart(makeMesh('secret_scroll', scrollGeo, matParchment));
  scrollMesh.rotation.x = Math.PI / 2;
  scrollMesh.rotation.z = 0.18;
  scrollMesh.position.set(-0.13, cavityFloorY + 0.030, L.deskD * 0.52);
  deskCradleGroup.add(scrollMesh);
  scrollGeo.dispose();

  const ribbonBandGeo = new THREE.TorusGeometry(0.025, 0.004, 6, 12);
  const scrollRibbon = makeMesh('secret_scroll_ribbon', ribbonBandGeo, matCloth);
  scrollRibbon.position.set(-0.13, cavityFloorY + 0.030, L.deskD * 0.52);
  scrollRibbon.rotation.y = -0.18;
  deskCradleGroup.add(scrollRibbon);
  ribbonBandGeo.dispose();

  const relicGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034, 0)));
  const relicCrystal = markNamedPart(makeMesh('secret_relic_crystal', relicGeo, matGem, false));
  relicCrystal.position.set(0.13, cavityFloorY + 0.034, L.deskD * 0.50);
  relicCrystal.rotation.set(0.45, 0.6, 0.25);
  relicCrystal.scale.set(0.75, 1.35, 0.75);
  deskCradleGroup.add(relicCrystal);
  relicGeo.dispose();

  // 4. Hinged Lectern Top Lid (Zeroed Rest Pose at Upper-Rear Rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.deskHingeY + 0.002, L.deskHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });
  const lidSlopeFrame = makeGroup('lid_slope_frame');
  lidSlopeFrame.rotation.x = L.deskTiltRad;
  lidOffset.add(lidSlopeFrame);

  const deckGeo = makeRoundedBox(L.deskW + 0.034, L.lidThick, L.deskD + 0.026, 0.008, 2, smoothVal);
  const deckMesh = markNamedPart(makeMesh('lectern_lid_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.lidThick * 0.5, L.deskD * 0.5 + 0.006);
  lidSlopeFrame.add(deckMesh);
  deckGeo.dispose();

  // Raised Front Book-Stop Ledge + Brass End Caps + Rivets
  const stopLedgeGeo = makeRoundedBox(L.deskW + 0.022, 0.038, 0.028, 0.007, 2, smoothVal);
  const stopLedge = markNamedPart(makeMesh('lectern_book_stop', stopLedgeGeo, matWood));
  stopLedge.position.set(0, L.lidThick + 0.012, L.deskD - 0.002);
  lidSlopeFrame.add(stopLedge);
  stopLedgeGeo.dispose();

  const stopCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.044, 0.034, 0.006, 1, 2.5));
  for (const sx of [-1, 1]) {
    const sCap = makeMesh(`book_stop_cap_${sx > 0 ? 'l' : 'r'}`, stopCapGeo, matBrass);
    sCap.position.set(sx * (L.deskW * 0.5 + 0.002), L.lidThick + 0.012, L.deskD - 0.002);
    lidSlopeFrame.add(sCap);

    const sideRail = makeMesh(`lid_side_rail_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.022, L.lidThick + 0.008, L.deskD + 0.020, 0.005, 1, 2.5)), matBrass);
    sideRail.position.set(sx * (L.deskW * 0.5 + 0.014), L.lidThick * 0.5, L.deskD * 0.5 + 0.006);
    lidSlopeFrame.add(sideRail);
  }
  stopCapGeo.dispose();

  for (const [rIdx, rx] of [[1, -0.22], [2, 0.0], [3, 0.22]]) {
    const rMesh = makeMesh(`book_stop_rivet_${rIdx}`, rivetGeo, matBrass);
    rMesh.position.set(rx, L.lidThick + 0.014, L.deskD + 0.013);
    lidSlopeFrame.add(rMesh);
  }

  // Rear Hinge Straps & Front Hasp on Lid
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.010, 0.11, 0.003, 1, 2.4));
  for (const [hIdx, hx] of [[1, -L.deskW * 0.30], [2, L.deskW * 0.30]]) {
    const strap = makeMesh(`lid_hinge_strap_${hIdx}`, strapGeo, matIron);
    strap.position.set(hx, L.lidThick + 0.002, 0.045);
    lidSlopeFrame.add(strap);
  }
  strapGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040, 0.056, 0.016, 0.005, 1, 2.6));
  const haspMesh = makeMesh('lectern_lid_hasp', haspGeo, matBrass);
  haspMesh.position.set(0, -0.014, L.deskD + 0.022);
  lidSlopeFrame.add(haspMesh);
  haspGeo.dispose();

  // 5. Open Arcane Dungeon Grimoire (Conditional Structure Knob)
  if (L.hasGrimoire) {
    const bookGroup = makeGroup('arcane_grimoire_group');
    bookGroup.position.set(0, L.lidThick, L.deskD * 0.51);
    lidSlopeFrame.add(bookGroup);

    const bookHalfW = 0.22;
    const bookD = 0.32;
    const coverThick = 0.012;
    const pageThick = 0.026;

    const spineMesh = markNamedPart(makeMesh('grimoire_spine', makeRoundedBox(0.048, 0.024, bookD + 0.012, 0.008, 1, 2.4), matLeather));
    spineMesh.position.set(0, 0.010, 0);
    bookGroup.add(spineMesh);

    const matPageLeftDecal = makeCanvasDecal('mat_grimoire_page_l', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#EFE3C6';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4726';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(20, 20, w - 40, h - 40);
      ctx2d.strokeStyle = '#A82E3A';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.42, w * 0.26, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.42, w * 0.18, 0, Math.PI * 2);
      ctx2d.stroke();
      for (let i = 0; i < 6; i++) {
        const a1 = (i * Math.PI) / 3;
        const a2 = ((i + 2) * Math.PI) / 3;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5 + Math.cos(a1) * w * 0.24, h * 0.42 + Math.sin(a1) * w * 0.24);
        ctx2d.lineTo(w * 0.5 + Math.cos(a2) * w * 0.24, h * 0.42 + Math.sin(a2) * w * 0.24);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#3B2818';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('ARCANA', w * 0.5, h * 0.80, w - 72);
      for (let row = 0; row < 3; row++) {
        ctx2d.fillRect(54, h * 0.84 + row * 16, w - 108, 5);
      }
    }, { width: 256, height: 384, roughness: 0.82, metalness: 0.0 });

    const matPageRightDecal = makeCanvasDecal('mat_grimoire_page_r', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#EFE3C6';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4726';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(20, 20, w - 40, h - 40);
      ctx2d.fillStyle = '#A82E3A';
      ctx2d.fillRect(42, 42, 54, 54);
      ctx2d.fillStyle = '#F2C94C';
      ctx2d.font = 'bold 38px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('R', 69, 82, 44);
      ctx2d.fillStyle = '#3B2818';
      for (let i = 0; i < 12; i++) {
        const xStart = i < 3 ? 110 : 42;
        const lineW = (i === 11 ? 0.58 : 1.0) * (w - xStart - 42);
        ctx2d.fillRect(xStart, 52 + i * 24, lineW, 6);
      }
    }, { width: 256, height: 384, roughness: 0.82, metalness: 0.0 });

    const coverGeo = makeRoundedBox(bookHalfW, coverThick, bookD, 0.004, 1, 2.4);
    const pageGeo = makeRoundedBox(bookHalfW - 0.022, pageThick, bookD - 0.024, 0.005, 1, 2.2);
    const bookCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, coverThick + 0.006, 0.032, 0.004, 1, 2.6));

    for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
      const leafGroup = makeGroup(`grimoire_leaf_${sideTag}`);
      leafGroup.position.set(sx * 0.012, 0.004, 0);
      leafGroup.rotation.z = -sx * 0.06;
      bookGroup.add(leafGroup);

      const coverMesh = markNamedPart(makeMesh(`grimoire_cover_${sideTag}`, coverGeo, matLeather));
      coverMesh.position.set(sx * (bookHalfW * 0.5), coverThick * 0.5, 0);
      leafGroup.add(coverMesh);

      const pageMesh = markNamedPart(makeMesh(`grimoire_pages_${sideTag}`, pageGeo, matParchment));
      pageMesh.position.set(sx * (bookHalfW * 0.5 - 0.006), coverThick + pageThick * 0.5 - 0.002, 0);
      leafGroup.add(pageMesh);

      mountSurfaceDecal(`grimoire_script_${sideTag}`, pageMesh, sx < 0 ? matPageLeftDecal : matPageRightDecal, [bookHalfW - 0.036, bookD - 0.042], {
        face: '+y',
        surfaceOffset: 0.0035,
        parent: leafGroup
      });

      for (const sz of [-1, 1]) {
        const bCorner = makeMesh(`grimoire_clasp_${sideTag}_${sz > 0 ? 'f' : 'b'}`, bookCornerGeo, matBrass);
        bCorner.position.set(sx * (bookHalfW - 0.010), coverThick * 0.5, sz * (bookD * 0.5 - 0.010));
        leafGroup.add(bCorner);
      }
    }
    coverGeo.dispose(); pageGeo.dispose(); bookCornerGeo.dispose();

    // Draped Crimson Bookmark Ribbon
    const ribbonGeo = makeTaperedTube([
      [0, 0.034, -0.02],
      [0.012, 0.038, 0.08],
      [0.026, 0.036, 0.17],
      [0.032, 0.032, 0.235],
      [0.036, -0.012, 0.260],
      [0.038, -0.058, 0.268]
    ], [0.011, 0.012, 0.012, 0.012, 0.013, 0.014], 14, 6, {
      profile: 'ribbon', aspect: 0.22, normalHint: [0, 1, 0]
    });
    const bookmarkMesh = markNamedPart(makeMesh('grimoire_bookmark_ribbon', ribbonGeo, matCloth));
    bookGroup.add(bookmarkMesh);
    ribbonGeo.dispose();
  }

  // 6. Twin Wrought-Iron Side Candle Sconces (Conditional Structure Knob)
  if (L.hasSideSconces) {
    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.026, 0], [0.056, 0.014], [0.062, 0.024],
      [0.052, 0.026], [0.032, 0.012], [0, 0.012]
    ], 12));
    const candleGeo = makeLatheProfile([
      [0, 0], [0.024, 0], [0.025, 0.055], [0.022, 0.115],
      [0.016, 0.120], [0.008, 0.114], [0, 0.114]
    ], 10);
    const flameGeo = makeLatheProfile([
      [0, 0], [0.011, 0.010], [0.012, 0.022], [0.006, 0.038], [0, 0.048]
    ], 8);
    const wickGeo = new THREE.CylinderGeometry(0.0022, 0.0025, 0.012, 6);

    for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
      const armY = L.colTopY - 0.10;
      const armGeo = makeTaperedTube([
        [sx * 0.095, armY - 0.14, 0],
        [sx * 0.20, armY - 0.16, 0],
        [sx * 0.34, armY - 0.08, 0],
        [sx * L.rSconceX, armY - 0.02, 0],
        [sx * L.rSconceX, armY + 0.018, 0]
      ], [0.016, 0.014, 0.012, 0.012, 0.014], 14, 8, { profile: 'round' });
      const armMesh = markNamedPart(makeMesh(`sconce_arm_${sideTag}`, armGeo, matIron));
      animGroup.add(armMesh);
      armGeo.dispose();

      const dish = makeMesh(`sconce_dish_${sideTag}`, dishGeo, matBrass);
      dish.position.set(sx * L.rSconceX, armY + 0.012, 0);
      animGroup.add(dish);

      const candle = markNamedPart(makeMesh(`sconce_candle_${sideTag}`, candleGeo, matWax));
      candle.position.set(sx * L.rSconceX, armY + 0.024, 0);
      animGroup.add(candle);

      const wick = makeMesh(`sconce_wick_${sideTag}`, wickGeo, matIron);
      wick.position.set(sx * L.rSconceX, armY + 0.142, 0);
      animGroup.add(wick);

      const flame = makeMesh(`sconce_flame_${sideTag}`, flameGeo, matFlame, false);
      flame.position.set(sx * L.rSconceX, armY + 0.144, 0);
      animGroup.add(flame);
    }
    dishGeo.dispose(); candleGeo.dispose(); flameGeo.dispose(); wickGeo.dispose();
  }

  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', deskCradleGroup, [0, -L.deskBoxH * 0.55, L.deskD * 0.50], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidSlopeFrame, [0, L.lidThick + (L.hasGrimoire ? 0.044 : 0.004), L.deskD * 0.51], [0, 0, 0], {
    accepts: ['tome', 'prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_book_stand_body',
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