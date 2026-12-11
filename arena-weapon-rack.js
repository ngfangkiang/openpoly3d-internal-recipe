// Asset: arena_weapon_rack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized gladiator arena weapon rack with A-frame trestle, hinged security locking bar, sliding whetstone drawer, modular weapons, side buckler, and brazier sconce.
// Rig: hinge_mechanism (lever_pivot + drawer_base_pivot) | Alignment: bottom-only | 4-View & Night-Mode Ready

export const meta = {
  id: 'arena_weapon_rack',
  name: 'Arena Weapon Rack',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'weapon_storage', 'interactive_lock', 'loot_source', 'customizable_colorway'],
  sceneTags: ['arena', 'dungeon', 'weapon_rack', 'gladiator', 'armory', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Far-left weapon cradle slot on the mid-rail for melee weapons or tools',
    slot_2: 'Center-left weapon cradle slot on the mid-rail for melee weapons or tools',
    slot_3: 'Center-right weapon cradle slot on the mid-rail for melee weapons or tools',
    slot_4: 'Far-right weapon cradle slot on the mid-rail for melee weapons or tools',
    interior_socket: 'Inside lower sliding whetstone drawer for small pickups or sharpening kits',
    top_stack: 'Top center of header beam for banners, lanterns, or status icons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gladiator_oak',
      options: ['gladiator_oak', 'obsidian_iron', 'imperial_bronze']
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.04,
      max: 1.68,
      step: 0.08
    },
    weaponCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 0,
      max: 4,
      step: 1
    },
    hasSideGear: {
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
      label: 'Gladiator Oak Rack',
      values: { colorway: 'gladiator_oak', rackWidth: 1.36, weaponCount: 3, hasSideGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Iron Stand',
      values: { colorway: 'obsidian_iron', rackWidth: 1.04, weaponCount: 0, hasSideGear: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Imperial Full Arsenal',
      values: { colorway: 'imperial_bronze', rackWidth: 1.68, weaponCount: 4, hasSideGear: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Arena Armory',
      values: { colorway: 'obsidian_iron', rackWidth: 1.44, weaponCount: 3, hasSideGear: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Compact Sparring Rack',
      values: { colorway: 'imperial_bronze', rackWidth: 1.20, weaponCount: 2, hasSideGear: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'gladiator_training_dummy',
    'arena_torch_brazier',
    'wooden_dungeon_crate',
    'ironbound_shield_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeDiamondBlade,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    buildSculptedWeaponGrip, buildHeroBlade,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gladiator_oak', 'obsidian_iron', 'imperial_bronze'], 'gladiator_oak');
  const rackWidth = clamp(options.rackWidth, 1.04, 1.68, 1.36);
  const weaponCount = clampInt(options.weaponCount, 0, 4, 3);
  const hasSideGear = options.hasSideGear !== undefined ? Boolean(options.hasSideGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, rackWidth, weaponCount, hasSideGear, openAmount, nightMode, scale: scaleVal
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
      wood: '#8D5B34', woodDark: '#5C391F', stone: '#767E8A',
      iron: '#3A424D', steel: '#BFCAD6', brass: '#D4A24C',
      leather: '#5A3A22', cloth: '#B8323E', ember: '#FF9E2C'
    },
    obsidian_iron: {
      wood: '#4E413B', woodDark: '#332A26', stone: '#5B626E',
      iron: '#2B313B', steel: '#A8B7C9', brass: '#8D9AA8',
      leather: '#3B2C24', cloth: '#2D5DA8', ember: '#00E5FF'
    },
    imperial_bronze: {
      wood: '#734427', woodDark: '#4D2B17', stone: '#8A8478',
      iron: '#453B34', steel: '#C8D2DC', brass: '#E2B44B',
      leather: '#6B3E26', cloth: '#9E2A3B', ember: '#FF6B35'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gladiator_oak;

  const S = scaleVal;
  const W = rackWidth * S;
  const D = 0.58 * S;
  const H = 1.48 * S;
  const plinthH = 0.056 * S;
  const runnerH = 0.082 * S;
  const runnerW = 0.115 * S;
  const postW = 0.102 * S;
  const postD = 0.112 * S;
  const postX = W * 0.5 - 0.085 * S;
  const postBotY = plinthH + runnerH * 0.55;
  const headerH = 0.112 * S;
  const headerD = 0.132 * S;
  const headerY = H - headerH * 0.5;
  const postH = headerY - postBotY + 0.020 * S;
  const boxW = Math.max(0.56 * S, W - 0.25 * S);
  const boxH = 0.22 * S;
  const boxD = 0.34 * S;
  const boxCenterY = plinthH + runnerH * 0.52 + boxH * 0.5;
  const deckY = boxCenterY + boxH * 0.5;
  const midRailY = 0.92 * S;
  const lockBarY = midRailY - 0.048 * S;
  const lockBarZ = postD * 0.5 + 0.042 * S;
  const innerSpan = Math.max(0.48 * S, W - 0.38 * S);
  const drawerSlideMax = 0.19 * S;

  const L = strictLayout({
    S, W, D, H, plinthH, runnerH, runnerW, postW, postD, postX, postBotY, postH,
    headerH, headerD, headerY, boxW, boxH, boxD, boxCenterY, deckY,
    midRailY, lockBarY, lockBarZ, innerSpan, drawerSlideMax,
    weaponCount, hasSideGear: hasSideGear ? 1 : 0
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matStone = makeMat('mat_rack_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_weapon_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_rack_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matCloth = makeMat('mat_rack_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
  });
  const matEmber = makeMat('mat_rack_ember', 'emissive_core', {
    color: pal.ember, roughness: 0.14, metalness: 0.12,
    emissive: pal.ember, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.ember, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gladiator_oak;
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rack_stone) matByName.mat_rack_stone.color.set(p.stone);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_weapon_steel) matByName.mat_weapon_steel.color.set(p.steel);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_leather) matByName.mat_rack_leather.color.set(p.leather);
    if (matByName.mat_rack_cloth) matByName.mat_rack_cloth.color.set(p.cloth);
    if (matByName.mat_rack_ember) {
      matByName.mat_rack_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_rack_ember, p.ember, 0.20);
      setNightEmissive(matByName.mat_rack_ember, p.ember, 1.45);
    }
  });

  // 1. Stone Plinths, Timber Trestle Runners & Uprights
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.19 * S, L.plinthH, L.D + 0.06 * S, 0.014 * S, { segments: 1, smoothness: 2.2, taper: 0.92 })));
  const runnerGeo = makeRoundedBox(L.runnerW, L.runnerH, L.D, 0.014 * S, { segments: 2, smoothness: smooth, taper: 0.96 });
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.014 * S, { segments: 2, smoothness: smooth });
  const ironCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018 * S, 0.052 * S, L.postD + 0.018 * S, 0.008 * S, { segments: 2, smoothness: 2.5 }));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.postX;

    const plinth = markNamedPart(makeMesh(`stone_plinth_${tag}`, plinthGeo, matStone));
    plinth.position.set(xPos, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const runner = markNamedPart(makeMesh(`trestle_runner_${tag}`, runnerGeo, matWoodDark));
    runner.position.set(xPos, L.plinthH + L.runnerH * 0.5 - 0.008 * S, 0);
    animGroup.add(runner);

    const post = markNamedPart(makeMesh(`rack_post_${tag}`, postGeo, matWood));
    post.position.set(xPos, L.postBotY + L.postH * 0.5, 0);
    animGroup.add(post);

    // Front and rear diagonal A-frame braces
    for (const sz of [-1, 1]) {
      const zFoot = sz * (L.D * 0.5 - 0.072 * S);
      const brace = makeStrutBetween(
        `trestle_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [xPos, L.plinthH + L.runnerH * 0.65, zFoot],
        [xPos, L.postBotY + L.postH * 0.38, sz * (L.postD * 0.22)],
        [0.032 * S, 0.028 * S],
        matWoodDark,
        { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
      );
      brace.castShadow = true;

      const footCap = makeMesh(`runner_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, ironCollarGeo, matIron);
      footCap.scale.set(1.02, 0.85, 0.52);
      footCap.position.set(xPos, L.plinthH + L.runnerH * 0.5 - 0.006 * S, sz * (L.D * 0.5 - 0.038 * S));
      animGroup.add(footCap);
    }

    // Iron reinforcement collars & 1.5x brass rivets on front & back of uprights
    for (const [cIdx, cy] of [L.postBotY + 0.08 * S, L.midRailY, L.headerY - 0.085 * S].entries()) {
      const collar = makeMesh(`post_collar_${tag}_${cIdx + 1}`, ironCollarGeo, matIron);
      collar.position.set(xPos, cy, 0);
      animGroup.add(collar);

      for (const sz of [-1, 1]) {
        const riv = makeMesh(`post_rivet_${tag}_${cIdx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(xPos, cy, sz * (L.postD * 0.5 + 0.012 * S));
        animGroup.add(riv);
      }
    }
    void sideIdx;
  }
  plinthGeo.dispose();
  runnerGeo.dispose();
  postGeo.dispose();

  // 2. Lower Storage Chest-Trough & Sliding Whetstone Drawer
  const boxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.038 * S, L.boxD * 0.72, 0.012 * S, { upAxis: '+z' });
  const boxMesh = markNamedPart(makeMesh('rack_lower_trough', boxGeo, matWoodDark));
  boxMesh.position.set(0, L.boxCenterY, 0);
  animGroup.add(boxMesh);
  boxGeo.dispose();

  const deckLipGeo = makeRoundedBox(L.boxW + 0.02 * S, 0.034 * S, 0.032 * S, 0.008 * S, { segments: 2, smoothness: smooth });
  const deckLipF = makeMesh('weapon_deck_lip_f', deckLipGeo, matWood);
  deckLipF.position.set(0, L.deckY + 0.014 * S, L.boxD * 0.5 - 0.022 * S);
  animGroup.add(deckLipF);
  const deckLipB = makeMesh('weapon_deck_lip_b', deckLipGeo, matWood);
  deckLipB.position.set(0, L.deckY + 0.014 * S, -L.boxD * 0.5 + 0.022 * S);
  animGroup.add(deckLipB);
  deckLipGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_base_pivot', animGroup, [0, L.boxCenterY, 0.03 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerSlideMax]
  });

  const drW = L.boxW - 0.092 * S;
  const drH = L.boxH - 0.088 * S;
  const drD = L.boxD * 0.68;
  const drawerGeo = makeRecessedPanel(drW, drH, drD, 0.022 * S, drH * 0.68, 0.008 * S, { upAxis: '+y' });
  const drawerMesh = markNamedPart(makeMesh('whetstone_drawer', drawerGeo, matWood));
  drawerMesh.position.set(0, 0, 0.015 * S);
  drawerOffset.add(drawerMesh);
  drawerGeo.dispose();

  const drFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(drW + 0.016 * S, drH + 0.012 * S, 0.024 * S, 0.008 * S, { segments: 2, smoothness: 2.5 }));
  const drFace = makeMesh('drawer_front_plate', drFaceGeo, matWood);
  drFace.position.set(0, 0, drD * 0.5 + 0.020 * S);
  drawerOffset.add(drFace);
  drFaceGeo.dispose();

  const drPullBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.014 * S, 0.006 * S, { segments: 2, smoothness: 2.5 }));
  const drPullBack = makeMesh('drawer_pull_plate', drPullBackGeo, matIron);
  drPullBack.position.set(0, 0, drD * 0.5 + 0.036 * S);
  drawerOffset.add(drPullBack);
  drPullBackGeo.dispose();

  const drPullRing = makeMesh('drawer_pull_ring', new THREE.TorusGeometry(0.026 * S, 0.0065 * S, 8, 14), matBrass);
  drPullRing.position.set(0, -0.012 * S, drD * 0.5 + 0.048 * S);
  drawerOffset.add(drPullRing);

  // Whetstone & oil flask inside the drawer
  const whetGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.14 * S, 0.038 * S, 0.068 * S, 0.007 * S, { segments: 1, smoothness: 2.2 })));
  const whetMesh = makeMesh('drawer_whetstone', whetGeo, matStone);
  whetMesh.position.set(-drW * 0.22, -drH * 0.14, 0.015 * S);
  whetMesh.rotation.y = 0.14;
  drawerOffset.add(whetMesh);
  whetGeo.dispose();

  const flaskGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.032 * S, 0.024 * S], [0.028 * S, 0.056 * S],
    [0.014 * S, 0.072 * S], [0.016 * S, 0.088 * S], [0, 0.088 * S]
  ], 12);
  const flaskMesh = makeMesh('drawer_oil_flask', flaskGeo, matBrass);
  flaskMesh.position.set(drW * 0.22, -drH * 0.30, 0.015 * S);
  drawerOffset.add(flaskMesh);
  flaskGeo.dispose();

  // 3. Top Header Beam, Arena Crest Plaque, Mid Weapon Rail & Rear X-Bracing
  const headerGeo = makeRoundedBox(L.W + 0.16 * S, L.headerH, L.headerD, 0.016 * S, { segments: 2, smoothness: smooth, taper: 0.95 });
  const headerMesh = markNamedPart(makeMesh('rack_header_beam', headerGeo, matWood));
  headerMesh.position.set(0, L.headerY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.headerH + 0.014 * S, L.headerD + 0.014 * S, 0.010 * S, { segments: 2, smoothness: 2.5 }));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`header_end_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matIron);
    cap.position.set(sx * (L.W * 0.5 + 0.068 * S), L.headerY, 0);
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  // Front Arena Crest Plaque + Canvas Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.14 * S, 0.085 * S], [0.14 * S, 0.085 * S], [0.125 * S, -0.045 * S], [0, -0.105 * S], [-0.125 * S, -0.045 * S]
  ], 0.026 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const plaqueFront = markNamedPart(makeMesh('arena_crest_plaque', plaqueGeo, matBrass));
  plaqueFront.position.set(0, L.headerY + 0.012 * S, L.headerD * 0.5 + 0.008 * S);
  animGroup.add(plaqueFront);

  const plaqueBack = makeMesh('arena_crest_back_boss', plaqueGeo, matIron);
  plaqueBack.scale.set(0.82, 0.82, 0.72);
  plaqueBack.position.set(0, L.headerY + 0.004 * S, -L.headerD * 0.5 - 0.006 * S);
  animGroup.add(plaqueBack);
  plaqueGeo.dispose();

  const matArenaDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2314';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B44B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#DCE4EE';
    ctx2d.lineWidth = 10;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.24);
    ctx2d.lineTo(w * 0.72, h * 0.72);
    ctx2d.moveTo(w * 0.72, h * 0.24);
    ctx2d.lineTo(w * 0.28, h * 0.72);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E2B44B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA', w * 0.5, h * 0.84, w - 44);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('arena_crest_emblem', plaqueFront, matArenaDecal, [0.18 * S, 0.14 * S], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Mid Weapon Support Rail & 4 Forged Iron U-Cradles
  const midRailGeo = makeRoundedBox(L.W - 0.06 * S, 0.072 * S, 0.076 * S, 0.012 * S, { segments: 2, smoothness: smooth });
  const midRail = markNamedPart(makeMesh('weapon_support_rail', midRailGeo, matWood));
  midRail.position.set(0, L.midRailY, -0.018 * S);
  animGroup.add(midRail);
  midRailGeo.dispose();

  // Back X-Bracing (offset in Z to prevent coplanar intersection)
  makeStrutBetween(
    'rear_xbrace_a',
    [-L.postX + 0.02 * S, L.deckY + 0.04 * S, -L.postD * 0.44],
    [L.postX - 0.02 * S, L.headerY - 0.04 * S, -L.postD * 0.44],
    [0.019 * S, 0.019 * S],
    matIron,
    { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'rear_xbrace_b',
    [L.postX - 0.02 * S, L.deckY + 0.04 * S, -L.postD * 0.56],
    [-L.postX + 0.02 * S, L.headerY - 0.04 * S, -L.postD * 0.56],
    [0.019 * S, 0.019 * S],
    matIron,
    { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
  );
  const rearBossGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.048 * S, 0.052 * S, 0.028 * S, 10));
  const rearBoss = makeMesh('rear_xbrace_boss', rearBossGeo, matBrass);
  rearBoss.rotation.x = Math.PI * 0.5;
  rearBoss.position.set(0, (L.deckY + L.headerY) * 0.5, -L.postD * 0.52);
  animGroup.add(rearBoss);
  rearBossGeo.dispose();

  // Asymmetric Rear Arena Pennant (breaks silhouette symmetry & enriches back_34)
  const pennantGeo = makeSubdividedSheet(0.24 * S, 0.54 * S, 0.012 * S, {
    segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.62,
    curveZ: -0.04 * S, pleatAmp: 0.012 * S, pleatCount: 2, centered: false
  });
  const pennantMesh = markNamedPart(makeMesh('arena_pennant_cloth', pennantGeo, matCloth));
  pennantMesh.position.set(L.postX * 0.56, L.headerY - L.headerH * 0.42, -L.headerD * 0.48);
  animGroup.add(pennantMesh);
  pennantGeo.dispose();

  // 4. Four Weapon Cradle Hooks + Modular Arena Weapons (weaponCount: 0..4)
  const slotPositionsX = [];
  for (let i = 0; i < 4; i++) {
    const u = (i / 3) - 0.5;
    slotPositionsX.push(u * L.innerSpan);
  }

  const cradleGeo = bakeConvexEdgeHighlight(makeTaperedTube([
    [-0.034 * S, 0, 0.068 * S],
    [-0.032 * S, 0, 0.016 * S],
    [0, 0, -0.008 * S],
    [0.032 * S, 0, 0.016 * S],
    [0.034 * S, 0, 0.068 * S]
  ], 0.0105 * S, 10, 8, { profile: 'rect', capEnds: true }));

  for (let i = 0; i < 4; i++) {
    const sx = slotPositionsX[i];
    const cradle = makeMesh(`weapon_cradle_${i + 1}`, cradleGeo, matIron);
    cradle.position.set(sx, L.midRailY, 0.018 * S);
    animGroup.add(cradle);

    addSocket(`slot_${i + 1}`, animGroup, [sx, L.midRailY, 0.042 * S], [0, 0, 0], {
      accepts: ['weapon_melee', 'tool']
    });
  }
  cradleGeo.dispose();

  // Helper slot order so 1..4 weapons stay balanced visually
  const activeIndices = weaponCount === 0 ? []
    : weaponCount === 1 ? [1]
    : weaponCount === 2 ? [1, 2]
    : weaponCount === 3 ? [0, 1, 2]
    : [0, 1, 2, 3];

  for (const slotIdx of activeIndices) {
    const wx = slotPositionsX[slotIdx];
    const wGroup = makeGroup(`racked_weapon_${slotIdx + 1}`);
    wGroup.position.set(wx, L.deckY - 0.006 * S, 0.040 * S);
    wGroup.rotation.x = -0.045;
    animGroup.add(wGroup);

    if (slotIdx === 0) {
      // Slot 1: Gladiator Broadsword
      const grip = buildSculptedWeaponGrip({ leather: matLeather, metal: matBrass, gem: matEmber }, {
        scale: 0.92 * S, length: 0.20 * S, radius: 0.018 * S, wrapStyle: 'leather_spiral', name: 'gladius_grip'
      });
      grip.group.position.set(0, -grip.pommelBottomY, 0);
      wGroup.add(grip.group);

      const guardY = -grip.pommelBottomY + grip.topY;
      const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.034 * S, 0.044 * S, 0.008 * S, { segments: 2, smoothness: 2.5 }));
      const guard = makeMesh('gladius_crossguard', guardGeo, matBrass);
      guard.position.set(0, guardY + 0.012 * S, 0);
      wGroup.add(guard);
      guardGeo.dispose();

      const blade = buildHeroBlade({ blade: matSteel, core: matBrass, emissive: matEmber }, {
        scale: 0.95 * S, length: 0.72 * S, widthBase: 0.068 * S, widthShoulder: 0.078 * S, thickX: 0.016 * S,
        hasFuller: true, hasRunes: false, name: 'gladius_blade'
      });
      blade.group.position.set(0, guardY + 0.022 * S, 0);
      wGroup.add(blade.group);
    } else if (slotIdx === 1) {
      // Slot 2: Arena Battle Axe
      const haftGeo = makeTaperedTube([[0, 0, 0], [0, 0.96 * S, 0]], [0.018 * S, 0.022 * S], 8, 10, { capEnds: true });
      const haft = markNamedPart(makeMesh('battle_axe_haft', haftGeo, matWoodDark));
      wGroup.add(haft);
      haftGeo.dispose();

      const wrapGeo = makeLatheProfile([
        [0, 0.14 * S], [0.023 * S, 0.14 * S], [0.025 * S, 0.24 * S], [0.023 * S, 0.34 * S], [0, 0.34 * S]
      ], 10);
      wGroup.add(makeMesh('battle_axe_grip', wrapGeo, matLeather));
      wrapGeo.dispose();

      const collarGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.032 * S, 0.030 * S, 0.13 * S, 10));
      const collar = makeMesh('battle_axe_collar', collarGeo, matIron);
      collar.position.set(0, 0.84 * S, 0);
      wGroup.add(collar);
      collarGeo.dispose();

      const axeBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.018 * S, 0.055 * S], [0.155 * S, 0.115 * S], [0.175 * S, 0], [0.155 * S, -0.115 * S], [0.018 * S, -0.055 * S]
      ], 0.022 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
      for (const sx of [-1, 1]) {
        const axeHalf = makeMesh(`battle_axe_blade_${sx > 0 ? 'l' : 'r'}`, axeBladeGeo, matSteel);
        axeHalf.position.set(0, 0.84 * S, 0);
        if (sx < 0) axeHalf.rotation.y = Math.PI;
        wGroup.add(axeHalf);
      }
      axeBladeGeo.dispose();

      const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.024 * S, 0.10 * S, 6)));
      const finial = makeMesh('battle_axe_finial', finialGeo, matBrass);
      finial.position.set(0, 0.99 * S, 0);
      wGroup.add(finial);
      finialGeo.dispose();
    } else if (slotIdx === 2) {
      // Slot 3: Arena War Spear
      const shaftGeo = makeTaperedTube([[0, 0, 0], [0, 1.06 * S, 0]], [0.016 * S, 0.018 * S], 8, 10, { capEnds: true });
      wGroup.add(markNamedPart(makeMesh('arena_spear_shaft', shaftGeo, matWood)));
      shaftGeo.dispose();

      const gripBandGeo = new THREE.CylinderGeometry(0.021 * S, 0.021 * S, 0.24 * S, 10);
      const gripBand = makeMesh('arena_spear_wrap', gripBandGeo, matLeather);
      gripBand.position.set(0, 0.42 * S, 0);
      wGroup.add(gripBand);
      gripBandGeo.dispose();

      const ferruleGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.024 * S, 0.020 * S, 0.085 * S, 10));
      const ferrule = makeMesh('arena_spear_ferrule', ferruleGeo, matBrass);
      ferrule.position.set(0, 1.05 * S, 0);
      wGroup.add(ferrule);
      ferruleGeo.dispose();

      const spearTipGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.28 * S, 0.056 * S, 0.068 * S, 0.018 * S, 0.36));
      const spearTip = makeMesh('arena_spear_head', spearTipGeo, matSteel);
      spearTip.position.set(0, 1.08 * S, 0);
      wGroup.add(spearTip);
      spearTipGeo.dispose();
    } else {
      // Slot 4: Flanged Arena Mace
      const mShaftGeo = makeTaperedTube([[0, 0, 0], [0, 0.82 * S, 0]], [0.018 * S, 0.021 * S], 8, 10, { capEnds: true });
      wGroup.add(markNamedPart(makeMesh('arena_mace_haft', mShaftGeo, matIron)));
      mShaftGeo.dispose();

      const mGripGeo = new THREE.CylinderGeometry(0.023 * S, 0.021 * S, 0.22 * S, 10);
      const mGrip = makeMesh('arena_mace_grip', mGripGeo, matLeather);
      mGrip.position.set(0, 0.16 * S, 0);
      wGroup.add(mGrip);
      mGripGeo.dispose();

      const coreGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0.02 * S], [0.048 * S, 0.09 * S], [0.032 * S, 0.16 * S], [0, 0.20 * S]
      ], 10);
      const core = makeMesh('arena_mace_core', coreGeo, matBrass);
      core.position.set(0, 0.78 * S, 0);
      wGroup.add(core);
      coreGeo.dispose();

      const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.022 * S, 0.072 * S], [0.082 * S, 0.032 * S], [0.076 * S, -0.042 * S], [0.022 * S, -0.068 * S]
      ], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
      for (let f = 0; f < 6; f++) {
        const fl = makeMesh(`arena_mace_flange_${f + 1}`, flangeGeo, matSteel);
        fl.position.set(0, 0.87 * S, 0);
        fl.rotation.y = (f * Math.PI * 2) / 6;
        wGroup.add(fl);
      }
      flangeGeo.dispose();
    }
  }

  // 5. Hinged Front Security Locking Bar (lever_pivot — full-arc clear in front of weapons)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.postX, L.lockBarY, L.lockBarZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', {
    rot: [0, 0, -openAmount * 1.18]
  });

  const hingePinGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.042 * S, 10));
  const hingePin = makeMesh('lock_bar_hinge_pin', hingePinGeo, matBrass);
  hingePin.rotation.x = Math.PI * 0.5;
  leverOffset.add(hingePin);
  hingePinGeo.dispose();

  const barLen = L.postX * 2 + 0.08 * S;
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barLen, 0.036 * S, 0.026 * S, 0.007 * S, { segments: 2, smoothness: 2.5 }));
  const lockBar = markNamedPart(makeMesh('security_lock_bar', barGeo, matIron));
  lockBar.position.set(-L.postX, 0, 0);
  leverOffset.add(lockBar);
  barGeo.dispose();

  const handleKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.042 * S, 0.010 * S, { segments: 2, smoothness: 2.4 }));
  const handleKnob = makeMesh('lock_bar_handle', handleKnobGeo, matBrass);
  handleKnob.position.set(-L.postX * 2 - 0.018 * S, 0, 0.012 * S);
  leverOffset.add(handleKnob);
  handleKnobGeo.dispose();

  // Right-post Lock Catch Bracket & Glowing Arena Lock Rune Gem
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.095 * S, 0.068 * S, 0.008 * S, { segments: 2, smoothness: 2.5 }));
  const catchMesh = markNamedPart(makeMesh('lock_catch_bracket', catchGeo, matIron));
  catchMesh.position.set(-L.postX, L.lockBarY, L.postD * 0.5 + 0.022 * S);
  animGroup.add(catchMesh);
  catchGeo.dispose();

  const lockGem = markNamedPart(makeMesh('lock_rune_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matEmber, false));
  lockGem.position.set(-L.postX, L.lockBarY, L.postD * 0.5 + 0.064 * S);
  animGroup.add(lockGem);

  // 6. Optional Side Gear: Buckler Shield (+X) & Iron Brazier Torch Sconce (-X)
  if (hasSideGear) {
    // Left Side (+X): Round Arena Buckler Shield mounted via twin iron hooks
    const shieldX = L.postX + L.postW * 0.5 + 0.042 * S;
    const shieldY = L.midRailY - 0.06 * S;
    for (const sz of [-0.042 * S, 0.042 * S]) {
      makeStrutBetween(
        `shield_hook_${sz > 0 ? 'f' : 'b'}`,
        [L.postX + L.postW * 0.32, shieldY + 0.06 * S, sz],
        [shieldX, shieldY + 0.05 * S, sz],
        0.011 * S,
        matIron,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const rShield = 0.24 * S;
    const shieldGeo = makeLatheProfile([
      [0, -0.016 * S], [rShield * 0.88, -0.010 * S], [rShield, 0.006 * S],
      [rShield, 0.024 * S], [rShield * 0.84, 0.036 * S], [0.068 * S, 0.044 * S], [0, 0.048 * S]
    ], 18);
    const shieldMesh = markNamedPart(makeMesh('side_arena_buckler', shieldGeo, matWood));
    shieldMesh.rotation.z = -Math.PI * 0.5;
    shieldMesh.position.set(shieldX, shieldY, 0);
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(rShield - 0.008 * S, 0.014 * S, 8, 20);
    const rimMesh = makeMesh('buckler_brass_rim', rimGeo, matBrass);
    rimMesh.rotation.y = Math.PI * 0.5;
    rimMesh.position.set(shieldX + 0.016 * S, shieldY, 0);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.064 * S, 0], [0.054 * S, 0.034 * S], [0.022 * S, 0.052 * S], [0, 0.058 * S]
    ], 12));
    const bossMesh = makeMesh('buckler_iron_boss', bossGeo, matIron);
    bossMesh.rotation.z = -Math.PI * 0.5;
    bossMesh.position.set(shieldX + 0.036 * S, shieldY, 0);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const matShieldDecal = makeCanvasDecal('mat_buckler_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#B8323E';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#E2B44B';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 8;
      for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI) / 2;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * w * 0.18, cy + Math.sin(a) * h * 0.18);
        ctx2d.lineTo(cx + Math.cos(a) * w * 0.36, cy + Math.sin(a) * h * 0.36);
        ctx2d.stroke();
      }
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.15 });
    mountSurfaceDecal('buckler_face_decal', shieldMesh, matShieldDecal, [rShield * 1.62, rShield * 1.62], {
      face: '+x',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Right Side (-X): Wrought-Iron Arena Brazier Torch Sconce
    const sconceX = -L.postX - L.postW * 0.5 - 0.12 * S;
    const sconceY = L.headerY - 0.14 * S;
    const armGeo = makeTaperedTube([
      [-L.postX - L.postW * 0.36, sconceY - 0.12 * S, 0],
      [-L.postX - L.postW * 0.5 - 0.07 * S, sconceY - 0.08 * S, 0],
      [sconceX, sconceY - 0.01 * S, 0]
    ], [0.016 * S, 0.014 * S, 0.015 * S], 10, 8, { profile: 'rect', capEnds: true });
    animGroup.add(makeMesh('brazier_sconce_arm', armGeo, matIron));
    armGeo.dispose();

    const bowlGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0.012 * S], [0.072 * S, 0.068 * S], [0.082 * S, 0.115 * S],
      [0.066 * S, 0.115 * S], [0.052 * S, 0.056 * S], [0, 0.044 * S]
    ], 12);
    const bowlMesh = markNamedPart(makeMesh('brazier_fire_bowl', bowlGeo, matIron));
    bowlMesh.position.set(sconceX, sconceY - 0.015 * S, 0);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.054 * S, 0)));
    const flameCore = markNamedPart(makeMesh('brazier_ember_core', flameGeo, matEmber, false));
    flameCore.scale.set(0.86, 1.48, 0.86);
    flameCore.position.set(sconceX, sconceY + 0.115 * S, 0);
    animGroup.add(flameCore);
    flameGeo.dispose();
  }

  ironCollarGeo.dispose();
  rivetGeo.dispose();

  // 7. Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOffset, [0, 0.01 * S, 0.015 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.H, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_rack_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOffset, {
    name: 'col_whetstone_drawer',
    type: 'box',
    parentNode: drawerPivot,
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