// Asset: gelatinous_cube | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Translucent vinyl-stylized dungeon ooze cube on a flagstone plinth with suspended protoplasmic core, gas bubbles, and optional digested adventurer loot.

export const meta = {
  id: 'gelatinous_cube',
  name: 'Gelatinous Cube',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_zone', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'ooze', 'slime', 'monster', 'trap', 'fantasy', 'gelatinous'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Suspended center inside the gelatinous cube for trapped relics or quest items',
    top_stack: 'Top center of the cube surface for status VFX or floating dungeon markers',
    vfx_core: 'Bound to core_pivot for pulsing bioluminescent or acid aura VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_ooze',
      options: ['emerald_ooze', 'acid_amber', 'arcane_violet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cubeWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.90,
      max: 1.50,
      step: 0.05
    },
    hasDigestedLoot: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bubbleDensity: {
      type: 'select',
      group: 'structure',
      default: 'medium',
      options: ['low', 'medium', 'high']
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Emerald Dungeon Ooze',
      values: { colorway: 'emerald_ooze', accentColor: '', cubeWidth: 1.15, hasDigestedLoot: true, bubbleDensity: 'medium', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Young Acid Cube',
      values: { colorway: 'acid_amber', accentColor: '', cubeWidth: 0.90, hasDigestedLoot: false, bubbleDensity: 'low', nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Elder Hoard Cube',
      values: { colorway: 'emerald_ooze', accentColor: '', cubeWidth: 1.50, hasDigestedLoot: true, bubbleDensity: 'high', nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Bioluminescent Arcane Cube',
      values: { colorway: 'arcane_violet', accentColor: '#00E5FF', cubeWidth: 1.20, hasDigestedLoot: true, bubbleDensity: 'high', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Clear Amber Cube',
      values: { colorway: 'acid_amber', accentColor: '#FF9E2C', cubeWidth: 1.35, hasDigestedLoot: false, bubbleDensity: 'medium', nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stylized_treasure_chest',
    'dungeon_spike_trap',
    'skeleton_bone_pile',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    buildSculptedWeaponGrip, buildHeroBlade,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_ooze', 'acid_amber', 'arcane_violet'], 'emerald_ooze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cubeWidth = clamp(options.cubeWidth, 0.90, 1.50, 1.15);
  const hasDigestedLoot = options.hasDigestedLoot !== undefined ? Boolean(options.hasDigestedLoot) : true;
  const bubbleDensity = pick(options.bubbleDensity, ['low', 'medium', 'high'], 'medium');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, cubeWidth, hasDigestedLoot, bubbleDensity, nightMode, scale: scaleVal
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
    emerald_ooze:  { gel: '#38D98A', puddle: '#22A86B', bubble: '#B8FFE0', core: '#5CFFB0', stone: '#68707C', trim: '#D4A24C', steel: '#B8C4D0' },
    acid_amber:    { gel: '#E5B238', puddle: '#B87E1E', bubble: '#FFF0B3', core: '#FF9E2C', stone: '#6E665E', trim: '#C89B42', steel: '#B4BFC9' },
    arcane_violet: { gel: '#8C52FF', puddle: '#5C2EC4', bubble: '#DFC4FF', core: '#00E5FF', stone: '#585A6E', trim: '#C9A8E8', steel: '#B8C8D8' }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_ooze;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const cubeW = cubeWidth * S;
  const cubeH = cubeWidth * 0.96 * S;
  const cubeD = cubeWidth * S;
  const cubeCornerR = Math.min(0.11 * S, cubeW * 0.10);
  const plinthH = 0.085 * S;
  const plinthW = cubeW + 0.34 * S;
  const plinthD = cubeD + 0.34 * S;
  const puddleH = 0.045 * S;
  const cubeBaseY = plinthH + puddleH * 0.35;
  const cubeCenterY = cubeBaseY + cubeH * 0.5;
  const bubbleCount = bubbleDensity === 'low' ? 6 : (bubbleDensity === 'high' ? 18 : 12);

  const L = strictLayout({
    S, cubeW, cubeH, cubeD, cubeCornerR,
    plinthH, plinthW, plinthD, puddleH,
    cubeBaseY, cubeCenterY, bubbleCount
  });

  const matStone = makeMat('mat_dungeon_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneTile = makeMat('mat_dungeon_tile', 'stone_mineral', {
    color: '#555D68', roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matBone = makeMat('mat_bone_ivory', 'organic_skin', {
    color: '#EDE4D3', roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'horn_bone'
  });
  const matDarkSocket = makeMat('mat_skull_socket', 'secondary_trim', {
    color: '#2A2F38', roughness: 0.86, metalness: 0.04
  });
  const matSteel = makeMat('mat_loot_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_loot_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_loot_leather', 'wood_natural', {
    color: '#6E4726', roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matCore = makeMat('mat_cube_core', 'emissive_core', {
    color: coreHex, roughness: 0.16, metalness: 0.10,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.40 : 0.26,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.26,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matBubble = makeMat('mat_cube_bubble', 'glass_clear', {
    color: pal.bubble, roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.62, depthWrite: false,
    side: THREE.FrontSide, transparentLayer: 'inner', renderOrder: 4
  });
  const matPuddle = makeMat('mat_cube_puddle', 'glass_clear', {
    color: pal.puddle, roughness: 0.14, metalness: 0.06,
    transparent: true, opacity: 0.74, depthWrite: false,
    side: THREE.FrontSide, transparentLayer: 'outer', renderOrder: 5
  });
  const matShell = makeMat('mat_cube_shell', 'glass_clear', {
    color: pal.gel, roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.50, depthWrite: false,
    side: THREE.FrontSide, transparentLayer: 'outer', renderOrder: 6,
    clearcoat: 0.85, clearcoatRoughness: 0.12
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_ooze;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_dungeon_stone) matByName.mat_dungeon_stone.color.set(p.stone);
    if (matByName.mat_loot_steel) matByName.mat_loot_steel.color.set(p.steel);
    if (matByName.mat_loot_brass) matByName.mat_loot_brass.color.set(p.trim);
    if (matByName.mat_cube_shell) matByName.mat_cube_shell.color.set(p.gel);
    if (matByName.mat_cube_puddle) matByName.mat_cube_puddle.color.set(p.puddle);
    if (matByName.mat_cube_bubble) matByName.mat_cube_bubble.color.set(p.bubble);
    if (matByName.mat_cube_core) {
      matByName.mat_cube_core.color.set(cHex);
      setDayEmissive(matByName.mat_cube_core, cHex, 0.26);
      setNightEmissive(matByName.mat_cube_core, cHex, 1.40);
    }
  });

  // 1. Dungeon Flagstone Plinth Base & Corner Cobbles
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, {
    segments: 2, smoothness: 2.35, taper: 0.95, taperAnchor: 'bottom'
  }));
  const plinthMesh = markNamedPart(makeMesh('dungeon_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const tileGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.24 * S, 0.022 * S, 0.24 * S, 0.012 * S, 1, 2.4)));
  for (const [ti, sx, sz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
    const tile = makeMesh(`plinth_cobble_${ti}`, tileGeo, matStoneTile);
    tile.position.set(
      sx * (L.plinthW * 0.5 - 0.15 * S),
      L.plinthH + 0.006 * S,
      sz * (L.plinthD * 0.5 - 0.15 * S)
    );
    tile.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(tile);
  }
  tileGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_plinth_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B414B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA4B2';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OOZE HAZARD', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.78, metalness: 0.08 });
  mountSurfaceDecal('plinth_front_rune', plinthMesh, matRuneDecal, [0.32 * S, 0.056 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Basal Slime Puddle & Oozing Tendrils
  const puddleGeo = makeSmoothBlob(L.cubeW * 0.56, {
    wSeg: 18, hSeg: 10, amp: 0.09, freq: 3.4,
    scaleX: 1.06, scaleY: 0.09, scaleZ: 1.04, seed: 19
  });
  const puddleMesh = markNamedPart(makeMesh('ooze_puddle_skirt', puddleGeo, matPuddle, false));
  puddleMesh.position.set(0, L.plinthH + L.puddleH * 0.25, 0);
  animGroup.add(puddleMesh);
  puddleGeo.dispose();

  const tendrilDirs = [
    [1, 0.42], [0.85, -0.72], [-0.92, 0.64], [-0.78, -0.82], [0.18, 1.02], [-0.24, -1.0]
  ];
  for (let i = 0; i < tendrilDirs.length; i++) {
    const [dx, dz] = tendrilDirs[i];
    const len = Math.hypot(dx, dz);
    const nx = dx / len;
    const nz = dz / len;
    const rStart = L.cubeW * 0.42;
    const rEnd = L.cubeW * 0.58 + (0.04 + rand() * 0.05) * S;
    const pts = [
      [nx * rStart, L.plinthH + 0.032 * S, nz * rStart],
      [nx * (rStart + rEnd) * 0.5, L.plinthH + 0.018 * S, nz * (rStart + rEnd) * 0.5],
      [nx * rEnd, L.plinthH + 0.010 * S, nz * rEnd]
    ];
    const tGeo = makeTaperedTube(pts, [0.044 * S, 0.028 * S, 0.012 * S], 8, 8, {
      profile: 'round', capEnds: true
    });
    const tMesh = makeMesh(`ooze_tendril_${i + 1}`, tGeo, matPuddle, false);
    animGroup.add(tMesh);
    tGeo.dispose();
  }

  // 3. Protoplasmic Energy Core (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cubeCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-15, 15], y: [-180, 180], z: [-15, 15] },
    idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.65 }
  }));

  const nucleusGeo = makeSmoothBlob(L.cubeW * 0.145, {
    wSeg: 14, hSeg: 10, amp: 0.16, freq: 2.8,
    scaleX: 1.08, scaleY: 0.92, scaleZ: 1.04, seed: 42
  });
  const nucleusMesh = markNamedPart(makeMesh('protoplasm_nucleus', nucleusGeo, matCore, false));
  nucleusMesh.userData.allowFloat = true;
  corePivot.add(nucleusMesh);
  nucleusGeo.dispose();

  for (const [fi, sgn] of [[1, 1], [2, -1]]) {
    const rCoil = L.cubeW * 0.19;
    const fPts = [
      [sgn * rCoil * 0.35, -rCoil * 0.55, -rCoil * 0.25],
      [sgn * rCoil * 0.95, -rCoil * 0.10, rCoil * 0.35],
      [sgn * rCoil * 0.45, rCoil * 0.45, rCoil * 0.65],
      [-sgn * rCoil * 0.30, rCoil * 0.60, -rCoil * 0.20]
    ];
    const fGeo = makeTaperedTube(fPts, [0.012 * S, 0.022 * S, 0.018 * S, 0.008 * S], 12, 8, {
      profile: 'round', capEnds: true
    });
    const fMesh = makeMesh(`acid_filament_${fi}`, fGeo, matCore, false);
    fMesh.userData.allowFloat = true;
    corePivot.add(fMesh);
    fGeo.dispose();
  }

  // 4. Optional Digested Dungeon Loot (Skull, Hero Sword, Heraldry Shield, Bones & Coins)
  if (hasDigestedLoot) {
    // 4A. Suspended Adventurer Skull (Upper-Front-Left)
    const skullGroup = markNamedPart(makeGroup('digested_skull'));
    skullGroup.position.set(L.cubeW * 0.21, L.cubeCenterY + L.cubeH * 0.19, L.cubeD * 0.18);
    skullGroup.rotation.set(0.24, -0.42, 0.18);
    animGroup.add(skullGroup);

    const craniumGeo = makeSmoothBlob(0.115 * S, {
      wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 0.94, scaleY: 1.04, scaleZ: 1.06, seed: 11
    });
    const cranium = makeMesh('skull_cranium', craniumGeo, matBone);
    cranium.userData.allowFloat = true;
    skullGroup.add(cranium);
    craniumGeo.dispose();

    const jawGeo = makeRoundedBox(0.13 * S, 0.075 * S, 0.11 * S, 0.020 * S, { segments: 2, smoothness: 2.2, taper: 0.86 });
    const jaw = makeMesh('skull_jaw', jawGeo, matBone);
    jaw.position.set(0, -0.078 * S, 0.032 * S);
    jaw.userData.allowFloat = true;
    skullGroup.add(jaw);
    jawGeo.dispose();

    const socketGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.08, scaleY: 0.96, scaleZ: 0.55 });
    for (const sx of [-1, 1]) {
      const eyeSock = makeMesh(`skull_eye_${sx > 0 ? 'l' : 'r'}`, socketGeo, matDarkSocket, false);
      eyeSock.position.set(sx * 0.040 * S, -0.008 * S, 0.104 * S);
      eyeSock.userData.allowFloat = true;
      skullGroup.add(eyeSock);
    }
    socketGeo.dispose();

    const noseGeo = makeFaceted(makeBeveledExtrude(
      [[-0.014 * S, -0.016 * S], [0.014 * S, -0.016 * S], [0, 0.020 * S]],
      0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }
    ));
    const noseCav = makeMesh('skull_nose', noseGeo, matDarkSocket, false);
    noseCav.position.set(0, -0.042 * S, 0.106 * S);
    noseCav.userData.allowFloat = true;
    skullGroup.add(noseCav);
    noseGeo.dispose();

    const toothGeo = makeRoundedBox(0.016 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.5);
    for (let ti = 0; ti < 4; ti++) {
      const tooth = makeMesh(`skull_tooth_${ti + 1}`, toothGeo, matBone, false);
      tooth.position.set((-0.033 + ti * 0.022) * S, -0.088 * S, 0.092 * S);
      tooth.userData.allowFloat = true;
      skullGroup.add(tooth);
    }
    toothGeo.dispose();

    // 4B. Suspended Adventurer Broadsword (Diagonal Right-Front to Rear)
    const swordGroup = markNamedPart(makeGroup('digested_sword'));
    swordGroup.position.set(-L.cubeW * 0.18, L.cubeCenterY - L.cubeH * 0.05, L.cubeD * 0.06);
    swordGroup.rotation.set(0.42, 0.55, -0.68);
    animGroup.add(swordGroup);

    const gripRes = buildSculptedWeaponGrip({
      grip: matLeather, metal: matBrass, gem: matCore
    }, { scale: 0.72 * S, length: 0.16 * S, radius: 0.018 * S, wrapStyle: 'leather_spiral', name: 'digested_sword_grip' });
    gripRes.group.position.set(0, -0.18 * S, 0);
    gripRes.group.traverse((n) => { if (n.isMesh) n.userData.allowFloat = true; });
    swordGroup.add(gripRes.group);

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.105 * S, 0.016 * S], [0.105 * S, 0.016 * S], [0.088 * S, -0.018 * S], [-0.088 * S, -0.018 * S]],
      0.028 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const guard = makeMesh('digested_sword_guard', guardGeo, matBrass);
    guard.position.set(0, -0.02 * S, 0);
    guard.userData.allowFloat = true;
    swordGroup.add(guard);
    guardGeo.dispose();

    const bladeRes = buildHeroBlade({
      blade: matSteel, metal: matSteel, core: matBrass, emissive: matCore
    }, { scale: 0.72 * S, length: 0.52 * S, widthBase: 0.062 * S, widthShoulder: 0.048 * S, thickX: 0.016 * S, hasFuller: true, hasRunes: false, name: 'digested_sword_blade' });
    bladeRes.group.position.set(0, -0.012 * S, 0);
    bladeRes.group.traverse((n) => { if (n.isMesh) n.userData.allowFloat = true; });
    swordGroup.add(bladeRes.group);

    // 4C. Suspended Heater Shield (Rear-Left Quadrant for Back-3/4 Polish)
    const shieldGroup = markNamedPart(makeGroup('digested_shield'));
    shieldGroup.position.set(L.cubeW * 0.16, L.cubeCenterY - L.cubeH * 0.06, -L.cubeD * 0.21);
    shieldGroup.rotation.set(-0.22, Math.PI - 0.36, 0.28);
    animGroup.add(shieldGroup);

    const shieldPts = [
      [-0.14 * S, 0.16 * S], [0.14 * S, 0.16 * S],
      [0.14 * S, -0.02 * S], [0.09 * S, -0.14 * S],
      [0, -0.20 * S], [-0.09 * S, -0.14 * S], [-0.14 * S, -0.02 * S]
    ];
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.028 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1
    }));
    const shieldBody = makeMesh('digested_shield_body', shieldGeo, matLeather);
    shieldBody.userData.allowFloat = true;
    shieldGroup.add(shieldBody);
    shieldGeo.dispose();

    const bossGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.044 * S, 0.018 * S], [0.026 * S, 0.032 * S], [0, 0.036 * S]
    ], 12);
    const shieldBoss = makeMesh('digested_shield_boss', bossGeo, matBrass);
    shieldBoss.rotation.x = Math.PI * 0.5;
    shieldBoss.position.set(0, 0.01 * S, 0.014 * S);
    shieldBoss.userData.allowFloat = true;
    shieldGroup.add(shieldBoss);
    bossGeo.dispose();

    const matShieldCrest = makeCanvasDecal('mat_shield_crest_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.18);
      ctx2d.lineTo(w * 0.72, h * 0.5);
      ctx2d.lineTo(w * 0.5, h * 0.82);
      ctx2d.lineTo(w * 0.28, h * 0.5);
      ctx2d.closePath();
      ctx2d.fill();
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.42, metalness: 0.25 });
    const crestDecal = mountSurfaceDecal('digested_shield_crest', shieldBody, matShieldCrest, [0.18 * S, 0.18 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: shieldGroup
    });
    if (crestDecal) crestDecal.userData.allowFloat = true;

    // 4D. Suspended Femur Bones & Scattered Gold Coins
    const femurGeo = makeLatheProfile([
      [0, -0.14 * S], [0.022 * S, -0.135 * S], [0.012 * S, -0.095 * S],
      [0.011 * S, 0.095 * S], [0.022 * S, 0.135 * S], [0, 0.14 * S]
    ], 10);
    const condyleGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    const bonePlacements = [
      { pos: [-L.cubeW * 0.20, L.cubeCenterY - L.cubeH * 0.24, -L.cubeD * 0.14], rot: [0.5, 0.3, 1.1] },
      { pos: [L.cubeW * 0.12, L.cubeCenterY - L.cubeH * 0.28, L.cubeD * 0.24], rot: [-0.3, 0.9, 0.8] }
    ];
    for (let bi = 0; bi < bonePlacements.length; bi++) {
      const bp = bonePlacements[bi];
      const bGrp = makeGroup(`digested_femur_${bi + 1}`);
      bGrp.position.set(bp.pos[0], bp.pos[1], bp.pos[2]);
      bGrp.rotation.set(bp.rot[0], bp.rot[1], bp.rot[2]);
      const shaft = makeMesh(`femur_shaft_${bi + 1}`, femurGeo, matBone);
      shaft.userData.allowFloat = true;
      bGrp.add(shaft);
      for (const sy of [-1, 1]) {
        for (const sx of [-1, 1]) {
          const knob = makeMesh(`femur_knob_${bi + 1}_${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`, condyleGeo, matBone, false);
          knob.position.set(sx * 0.014 * S, sy * 0.135 * S, 0);
          knob.userData.allowFloat = true;
          bGrp.add(knob);
        }
      }
      animGroup.add(bGrp);
    }
    femurGeo.dispose();
    condyleGeo.dispose();

    const coinGeo = makeLatheProfile([
      [0, -0.005 * S], [0.028 * S, -0.005 * S], [0.030 * S, 0], [0.028 * S, 0.005 * S], [0, 0.005 * S]
    ], 12);
    const coinCoords = [
      [-0.22, -0.26, 0.22], [-0.15, -0.18, 0.26], [0.24, -0.14, -0.05], [0.06, 0.26, -0.22], [-0.24, 0.22, -0.18]
    ];
    for (let ci = 0; ci < coinCoords.length; ci++) {
      const [cx, cy, cz] = coinCoords[ci];
      const coin = makeMesh(`digested_coin_${ci + 1}`, coinGeo, matBrass, false);
      coin.position.set(cx * L.cubeW, L.cubeCenterY + cy * L.cubeH, cz * L.cubeD);
      coin.rotation.set(0.4 + ci * 0.5, ci * 0.9, 0.3 * ci);
      coin.userData.allowFloat = true;
      animGroup.add(coin);
    }
    coinGeo.dispose();
  }

  // 5. Suspended Internal Gas Bubbles (Scaled by bubbleDensity)
  const bubbleUnitGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0, seed: 31 });
  const maxSpanX = L.cubeW * 0.38;
  const maxSpanY = L.cubeH * 0.36;
  const maxSpanZ = L.cubeD * 0.38;
  for (let i = 0; i < L.bubbleCount; i++) {
    const rBub = (0.022 + rand() * 0.038) * S;
    const octX = (i % 2 === 0 ? 1 : -1) * (0.28 + rand() * 0.68) * maxSpanX;
    const octY = ((Math.floor(i / 2) % 2 === 0 ? 1 : -1) * (0.22 + rand() * 0.72)) * maxSpanY;
    const octZ = ((Math.floor(i / 4) % 2 === 0 ? 1 : -1) * (0.28 + rand() * 0.68)) * maxSpanZ;
    const bMesh = makeMesh(`ooze_bubble_${i + 1}`, bubbleUnitGeo, matBubble, false);
    bMesh.scale.set(rBub, rBub * (0.90 + rand() * 0.24), rBub);
    bMesh.position.set(octX, L.cubeCenterY + octY, octZ);
    bMesh.userData.allowFloat = true;
    animGroup.add(bMesh);
  }
  bubbleUnitGeo.dispose();

  // 6. Hero Translucent Gelatinous Cube Shell, Corner Bulges & Top Meniscus Ripples
  const shellGeo = makeRoundedBox(L.cubeW, L.cubeH, L.cubeD, L.cubeCornerR, {
    segments: 3, smoothness: 2.25, taper: 0.94, taperAnchor: 'bottom'
  });
  const shellMesh = markNamedPart(makeMesh('gelatinous_cube_shell', shellGeo, matShell, false));
  shellMesh.position.set(0, L.cubeCenterY, 0);
  animGroup.add(shellMesh);
  shellGeo.dispose();

  const bulgeGeo = makeSmoothBlob(L.cubeW * 0.11, {
    wSeg: 12, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15, seed: 73
  });
  for (const [bi, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
    const bulge = makeMesh(`cube_slump_bulge_${bi}`, bulgeGeo, matPuddle, false);
    bulge.position.set(
      sx * (L.cubeW * 0.44),
      L.cubeBaseY + 0.055 * S,
      sz * (L.cubeD * 0.44)
    );
    bulge.rotation.y = bi * 0.8;
    animGroup.add(bulge);
  }
  bulgeGeo.dispose();

  const topY = L.cubeBaseY + L.cubeH - 0.025 * S;
  const rRim = L.cubeW * 0.34;
  for (const [ri, sx, sz] of [[1, 1, 1], [2, -1, -1], [3, -1, 1], [4, 1, -1]]) {
    const arcPts = [
      [sx * rRim * 0.35, topY, sz * rRim * 0.85],
      [sx * rRim * 0.72, topY + 0.018 * S, sz * rRim * 0.72],
      [sx * rRim * 0.85, topY, sz * rRim * 0.35]
    ];
    const arcGeo = makeTaperedTube(arcPts, [0.014 * S, 0.026 * S, 0.014 * S], 8, 8, {
      profile: 'round', capEnds: true
    });
    const arcMesh = makeMesh(`cube_top_ripple_${ri}`, arcGeo, matPuddle, false);
    animGroup.add(arcMesh);
    arcGeo.dispose();
  }

  // 7. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cubeCenterY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.cubeBaseY + L.cubeH - 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_core', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, shellMesh], {
    name: 'col_gelatinous_cube',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}