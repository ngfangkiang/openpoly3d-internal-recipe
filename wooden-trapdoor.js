// Asset: wooden_trapdoor | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Hinged oak cellar trapdoor with recessed stone pit, forged spear-strap hinges, underside Z-brace, and optional cellar ladder.

export const meta = {
  id: 'wooden_trapdoor',
  name: 'Wooden Trapdoor',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'hinged_hatch', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trapdoor', 'hatch', 'wood', 'cellar', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed cellar pit below the trapdoor hatch for ladder tops, loot, or arcane glow VFX',
    top_stack: 'Top center of the closed trapdoor lid for placing crates, lanterns, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oak_cellar',
      options: ['oak_cellar', 'ironbound_crypt', 'mossy_tavern']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hatchSize: {
      type: 'number',
      group: 'proportion',
      default: 1.16,
      min: 0.88,
      max: 1.48,
      step: 0.06
    },
    hasIronGrateAndLadder: {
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
      label: 'Oak Cellar Trapdoor',
      values: { colorway: 'oak_cellar', accentColor: '', hatchSize: 1.16, hasIronGrateAndLadder: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sealed Hatch',
      values: { colorway: 'ironbound_crypt', accentColor: '', hatchSize: 0.88, hasIronGrateAndLadder: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Open Cellar Hatch',
      values: { colorway: 'mossy_tavern', accentColor: '', hatchSize: 1.48, hasIronGrateAndLadder: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Crypt Trapdoor',
      values: { colorway: 'ironbound_crypt', accentColor: '#00E5FF', hatchSize: 1.22, hasIronGrateAndLadder: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unbarred Hatch',
      values: { colorway: 'oak_cellar', accentColor: '#FF9E2C', hatchSize: 1.36, hasIronGrateAndLadder: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_cellar_ladder',
    'iron_dungeon_padlock',
    'wall_mounted_torch',
    'wooden_dungeon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oak_cellar', 'ironbound_crypt', 'mossy_tavern'], 'oak_cellar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hatchSize = clamp(options.hatchSize, 0.88, 1.48, 1.16);
  const hasIronGrateAndLadder = options.hasIronGrateAndLadder !== undefined ? Boolean(options.hasIronGrateAndLadder) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hatchSize, hasIronGrateAndLadder, openAmount, nightMode, scale: scaleVal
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
    oak_cellar: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      stone: '#7A828E',
      iron: '#3A414A',
      brass: '#D4A24C',
      moss: '#4E7D44',
      pit: '#1B1E24',
      gem: '#FF9E2C'
    },
    ironbound_crypt: {
      wood: '#634B3A',
      woodDark: '#443227',
      stone: '#5B626E',
      iron: '#2E343E',
      brass: '#A9B4C2',
      moss: '#3E5E58',
      pit: '#14171D',
      gem: '#00E5FF'
    },
    mossy_tavern: {
      wood: '#8A5A32',
      woodDark: '#59371E',
      stone: '#6F776E',
      iron: '#3E3936',
      brass: '#E0AE4E',
      moss: '#569444',
      pit: '#1C1A18',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.oak_cellar;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const outerW = hatchSize * S;
  const outerD = hatchSize * S;
  const plinthH = 0.056 * S;
  const plinthW = outerW + 0.09 * S;
  const plinthD = outerD + 0.09 * S;
  const curbH = 0.165 * S;
  const borderW = 0.145 * S;
  const innerW = outerW - borderW * 2;
  const innerD = outerD - borderW * 2;
  const pitDepth = curbH * 0.80;
  const curbTopY = plinthH + curbH;
  const pitFloorY = curbTopY - pitDepth;
  const lidW = innerW + 0.064 * S;
  const lidD = innerD + 0.064 * S;
  const lidThick = 0.056 * S;
  const lidHingeY = curbTopY + 0.008 * S;
  const lidHingeZ = -lidD * 0.5;
  const plankCount = 5;
  const plankGap = 0.007 * S;
  const plankW = (lidW - plankGap * (plankCount - 1)) / plankCount;
  const strapOffsetX = lidW * 0.30;
  const strapLen = lidD * 0.72;
  const battenThick = 0.028 * S;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, outerW, outerD, plinthH, plinthW, plinthD, curbH, borderW,
    innerW, innerD, pitDepth, curbTopY, pitFloorY,
    lidW, lidD, lidThick, lidHingeY, lidHingeZ,
    plankCount, plankGap, plankW, strapOffsetX, strapLen, battenThick, smoothVal,
    hasIronGrateAndLadder
  });

  const matWood = makeMat('mat_trapdoor_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_trapdoor_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matStone = makeMat('mat_trapdoor_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_trapdoor_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_trapdoor_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matMoss = makeMat('mat_trapdoor_moss', 'cloth_accent', {
    color: pal.moss, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth'
  });
  const matPitVoid = makeMat('mat_trapdoor_pit', 'secondary_trim', {
    color: pal.pit, roughness: 0.92, metalness: 0.0
  });
  const matGem = makeMat('mat_trapdoor_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oak_cellar;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_trapdoor_wood) matByName.mat_trapdoor_wood.color.set(p.wood);
    if (matByName.mat_trapdoor_wood_dark) matByName.mat_trapdoor_wood_dark.color.set(p.woodDark);
    if (matByName.mat_trapdoor_stone) matByName.mat_trapdoor_stone.color.set(p.stone);
    if (matByName.mat_trapdoor_iron) matByName.mat_trapdoor_iron.color.set(p.iron);
    if (matByName.mat_trapdoor_brass) matByName.mat_trapdoor_brass.color.set(p.brass);
    if (matByName.mat_trapdoor_moss) matByName.mat_trapdoor_moss.color.set(p.moss);
    if (matByName.mat_trapdoor_pit) matByName.mat_trapdoor_pit.color.set(p.pit);
    if (matByName.mat_trapdoor_gem) {
      matByName.mat_trapdoor_gem.color.set(gHex);
      setDayEmissive(matByName.mat_trapdoor_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_trapdoor_gem, gHex, 1.35);
    }
  });

  // 1. Stepped Stone Foundation Plinth & Hollow Recessed Curb Frame
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, L.smoothVal, 0.96));
  const plinthMesh = markNamedPart(makeMesh('trapdoor_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const curbGeo = makeRecessedPanel(L.outerW, L.curbH, L.outerD, L.borderW, L.pitDepth, 0.015 * S, { upAxis: '+y' });
  const curbMesh = markNamedPart(makeMesh('trapdoor_curb', curbGeo, matStone));
  curbMesh.position.set(0, L.plinthH + L.curbH * 0.5, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const pitFloorGeo = makeRoundedBox(L.innerW - 0.016 * S, 0.014 * S, L.innerD - 0.016 * S, 0.004 * S, 1, 2.4);
  const pitFloorMesh = markNamedPart(makeMesh('trapdoor_pit_floor', pitFloorGeo, matPitVoid));
  pitFloorMesh.position.set(0, L.pitFloorY + 0.008 * S, 0);
  animGroup.add(pitFloorMesh);
  pitFloorGeo.dispose();

  const rPitGlow = Math.min(L.innerW, L.innerD) * 0.18;
  const pitGlowGeo = new THREE.TorusGeometry(rPitGlow, 0.010 * S, 8, 20);
  const pitGlowMesh = makeMesh('trapdoor_pit_rune_ring', pitGlowGeo, matGem, false);
  pitGlowMesh.rotation.x = Math.PI / 2;
  pitGlowMesh.position.set(0, L.pitFloorY + 0.018 * S, -L.innerD * 0.12);
  animGroup.add(pitGlowMesh);
  pitGlowGeo.dispose();

  // 2. Corner Stone Quoins & Rear Hinge Anchor Plates
  const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.curbH + 0.012 * S, 0.16 * S, 0.014 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const q = makeMesh(`curb_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStone);
      q.position.set(sx * (L.outerW * 0.5 - 0.068 * S), L.plinthH + L.curbH * 0.5 + 0.004 * S, sz * (L.outerD * 0.5 - 0.068 * S));
      animGroup.add(q);
    }
  }
  quoinGeo.dispose();

  const rearAnchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.022 * S, 0.115 * S, 0.006 * S, 1, 2.8));
  const rearBolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.095 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  for (const [idx, sx] of [[-1, -1], [1, 1]]) {
    const tag = idx > 0 ? 'l' : 'r';
    const anchorTop = makeMesh(`hinge_anchor_top_${tag}`, rearAnchorGeo, matIron);
    anchorTop.position.set(sx * L.strapOffsetX, L.curbTopY + 0.004 * S, L.lidHingeZ - 0.048 * S);
    animGroup.add(anchorTop);

    const anchorBack = makeMesh(`hinge_anchor_back_${tag}`, rearBolsterGeo, matIron);
    anchorBack.position.set(sx * L.strapOffsetX, L.curbTopY - 0.042 * S, -L.outerD * 0.5 - 0.006 * S);
    animGroup.add(anchorBack);
  }
  rearAnchorGeo.dispose();
  rearBolsterGeo.dispose();

  // Front curb latch catch & glowing rune indicator
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.056 * S, 0.008 * S, 1, 2.6));
  const catchMesh = markNamedPart(makeMesh('trapdoor_latch_catch', catchGeo, matIron));
  catchMesh.position.set(0, L.curbTopY - 0.012 * S, L.outerD * 0.5 - L.borderW * 0.34);
  animGroup.add(catchMesh);
  catchGeo.dispose();

  const frontGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const frontGem = makeMesh('trapdoor_front_rune', frontGemGeo, matGem, false);
  frontGem.position.set(0, L.curbTopY - 0.012 * S, L.outerD * 0.5 + 0.012 * S);
  animGroup.add(frontGem);
  frontGemGeo.dispose();

  // 3. Optional Structure Knob: Cellar Ladder, Corner Iron Brackets, Padlock & Diorama Moss
  if (L.hasIronGrateAndLadder) {
    const ladderZ = L.innerD * 0.5 - 0.052 * S;
    const ladderTopY = L.lidHingeY - L.battenThick - 0.022 * S;
    const ladderBotY = L.pitFloorY + 0.006 * S;
    const ladderH = Math.max(0.06 * S, ladderTopY - ladderBotY);
    const ladderHalfW = Math.min(L.innerW * 0.28, 0.22 * S);

    const railGeo = makeRoundedBox(0.036 * S, ladderH, 0.036 * S, 0.008 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const rail = markNamedPart(makeMesh(`cellar_ladder_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matWoodDark));
      rail.position.set(sx * ladderHalfW, ladderBotY + ladderH * 0.5, ladderZ);
      animGroup.add(rail);
    }
    railGeo.dispose();

    const rungY1 = ladderBotY + ladderH * 0.34;
    const rungY2 = ladderBotY + ladderH * 0.74;
    makeStrutBetween('cellar_ladder_rung_1', [-ladderHalfW, rungY1, ladderZ], [ladderHalfW, rungY1, ladderZ], 0.015 * S, matWood, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('cellar_ladder_rung_2', [-ladderHalfW, rungY2, ladderZ], [ladderHalfW, rungY2, ladderZ], 0.015 * S, matWood, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.026 * S, 0.064 * S, 0.006 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const br = makeMesh(`curb_iron_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
        br.position.set(sx * (L.outerW * 0.5 - 0.044 * S), L.curbTopY + 0.008 * S, sz * (L.outerD * 0.5 - 0.044 * S));
        animGroup.add(br);
      }
    }
    bracketGeo.dispose();

    const padlockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.072 * S, 0.030 * S, 0.009 * S, 1, 2.6));
    const padlockBody = markNamedPart(makeMesh('trapdoor_padlock_body', padlockBodyGeo, matBrass));
    padlockBody.position.set(0.072 * S, L.curbTopY - 0.048 * S, L.outerD * 0.5 + 0.014 * S);
    padlockBody.rotation.z = -0.14;
    animGroup.add(padlockBody);
    padlockBodyGeo.dispose();

    const shackleGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 8, 14, Math.PI);
    const shackleMesh = makeMesh('trapdoor_padlock_shackle', shackleGeo, matIron);
    shackleMesh.position.set(0.068 * S, L.curbTopY - 0.012 * S, L.outerD * 0.5 + 0.014 * S);
    shackleMesh.rotation.z = -0.14;
    animGroup.add(shackleMesh);
    shackleGeo.dispose();

    const mossGeo1 = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.8, scaleX: 1.3, scaleY: 0.55, scaleZ: 0.9, seed: 19 });
    const moss1 = makeMesh('trapdoor_moss_cluster_l', mossGeo1, matMoss);
    moss1.position.set(L.plinthW * 0.42, L.plinthH + 0.012 * S, -L.plinthD * 0.40);
    moss1.rotation.y = 0.45;
    animGroup.add(moss1);
    mossGeo1.dispose();

    const mossGeo2 = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 3.1, scaleX: 1.1, scaleY: 0.50, scaleZ: 1.25, seed: 31 });
    const moss2 = makeMesh('trapdoor_moss_cluster_r', mossGeo2, matMoss);
    moss2.position.set(-L.plinthW * 0.43, L.plinthH + 0.008 * S, L.plinthD * 0.36);
    moss2.rotation.y = -0.35;
    animGroup.add(moss2);
    mossGeo2.dispose();
  }

  // 4. Hinged Wooden Trapdoor Lid (Zeroed Rest Pose Pivot -> Preview Offset Group)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  // 5 Sculpted Timber Planks with subtle micro-variation
  let centerPlankMesh = null;
  for (let i = 0; i < L.plankCount; i++) {
    const px = -L.lidW * 0.5 + L.plankW * 0.5 + i * (L.plankW + L.plankGap);
    const hJitter = (rand() - 0.5) * 0.005 * S;
    const tiltZ = (rand() - 0.5) * 0.016;
    const plankGeo = makeRoundedBox(L.plankW, L.lidThick + hJitter, L.lidD, 0.010 * S, 2, 2.25);
    const pMat = i % 2 === 1 ? matWoodDark : matWood;
    const plankMesh = markNamedPart(makeMesh(`trapdoor_plank_${i + 1}`, plankGeo, pMat));
    plankMesh.position.set(px, L.lidThick * 0.5, L.lidD * 0.5);
    plankMesh.rotation.z = tiltZ;
    lidOffset.add(plankMesh);
    plankGeo.dispose();
    if (i === 2) centerPlankMesh = plankMesh;
  }

  // Perimeter timber lip trim on left/right edges
  const sideTrimGeo = makeRoundedBox(0.032 * S, L.lidThick + 0.010 * S, L.lidD + 0.012 * S, 0.008 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const trim = makeMesh(`trapdoor_side_trim_${sx > 0 ? 'l' : 'r'}`, sideTrimGeo, matWoodDark);
    trim.position.set(sx * (L.lidW * 0.5 + 0.004 * S), L.lidThick * 0.5, L.lidD * 0.5);
    lidOffset.add(trim);
  }
  sideTrimGeo.dispose();

  // Underside Z-Brace Battens (inset strictly inside innerW/innerD so zero clip when closed)
  const battenW = L.innerW - 0.056 * S;
  const battenZFront = L.lidD * 0.78;
  const battenZRear = L.lidD * 0.22;
  const battenGeo = makeRoundedBox(battenW, L.battenThick, 0.072 * S, 0.008 * S, 1, 2.4);
  for (const [bTag, bz] of [['rear', battenZRear], ['front', battenZFront]]) {
    const bat = markNamedPart(makeMesh(`trapdoor_batten_${bTag}`, battenGeo, matWoodDark));
    bat.position.set(0, -L.battenThick * 0.5 + 0.006 * S, bz);
    lidOffset.add(bat);
  }
  battenGeo.dispose();

  makeStrutBetween(
    'trapdoor_z_brace',
    [-battenW * 0.42, -L.battenThick * 0.5 + 0.006 * S, battenZRear],
    [battenW * 0.42, -L.battenThick * 0.5 + 0.006 * S, battenZFront],
    0.020 * S,
    matWoodDark,
    { embed: 0.014 * S, radialSeg: 8, parent: lidOffset }
  );

  // Twin Forged Iron Spear-Tipped Hinge Straps, Barrels & 1.5x Brass Rivets
  const strapHalfW = 0.042 * S;
  const tipLen = 0.095 * S;
  const strapPts = [
    [-strapHalfW, 0],
    [strapHalfW, 0],
    [strapHalfW, L.strapLen - tipLen],
    [0, L.strapLen],
    [-strapHalfW, L.strapLen - tipLen]
  ];
  const strapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(strapPts, 0.018 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  const rBarrel = 0.024 * S;
  const barrelHalfL = 0.056 * S;
  const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -barrelHalfL],
    [rBarrel * 0.85, -barrelHalfL],
    [rBarrel, -barrelHalfL * 0.78],
    [rBarrel, barrelHalfL * 0.78],
    [rBarrel * 0.85, barrelHalfL],
    [0, barrelHalfL]
  ], 12));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strap = markNamedPart(makeMesh(`trapdoor_hinge_strap_${tag}`, strapGeo, matIron));
    strap.rotation.x = Math.PI / 2;
    strap.position.set(sx * L.strapOffsetX, L.lidThick + 0.007 * S, 0);
    lidOffset.add(strap);

    const barrel = markNamedPart(makeMesh(`trapdoor_hinge_barrel_${tag}`, barrelGeo, matIron));
    barrel.rotation.z = -Math.PI / 2;
    barrel.position.set(sx * L.strapOffsetX, 0.012 * S, 0);
    lidOffset.add(barrel);

    for (const [ri, frac] of [0.20, 0.50, 0.78].entries()) {
      const riv = makeMesh(`strap_rivet_${tag}_${ri + 1}`, rivetGeo, matBrass);
      riv.position.set(sx * L.strapOffsetX, L.lidThick + 0.017 * S, L.strapLen * frac);
      lidOffset.add(riv);
    }
  }
  strapGeo.dispose();
  barrelGeo.dispose();
  rivetGeo.dispose();

  // Front Pull-Ring Escutcheon, Heavy Iron Ring & Glowing Latch Gem
  const escZ = L.lidD * 0.84;
  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.068 * S, -0.052 * S],
    [0.068 * S, -0.052 * S],
    [0.082 * S, 0],
    [0.068 * S, 0.052 * S],
    [-0.068 * S, 0.052 * S],
    [-0.082 * S, 0]
  ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const escMesh = markNamedPart(makeMesh('trapdoor_ring_escutcheon', escGeo, matIron));
  escMesh.rotation.x = Math.PI / 2;
  escMesh.position.set(0, L.lidThick + 0.007 * S, escZ);
  lidOffset.add(escMesh);
  escGeo.dispose();

  const stapleGeo = new THREE.TorusGeometry(0.022 * S, 0.0075 * S, 8, 12, Math.PI);
  const stapleMesh = makeMesh('trapdoor_ring_staple', stapleGeo, matBrass);
  stapleMesh.position.set(0, L.lidThick + 0.014 * S, escZ - 0.010 * S);
  lidOffset.add(stapleMesh);
  stapleGeo.dispose();

  const rPullRing = 0.064 * S;
  const pullRingGeo = new THREE.TorusGeometry(rPullRing, 0.013 * S, 10, 20);
  const pullRingMesh = markNamedPart(makeMesh('trapdoor_pull_ring', pullRingGeo, matBrass));
  pullRingMesh.rotation.x = Math.PI / 2 - 0.34;
  pullRingMesh.position.set(0, L.lidThick + 0.036 * S, escZ + 0.032 * S);
  lidOffset.add(pullRingMesh);
  pullRingGeo.dispose();

  const lidGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const lidGem = makeMesh('trapdoor_lid_gem', lidGemGeo, matGem, false);
  lidGem.position.set(0, L.lidThick + 0.020 * S, escZ - 0.032 * S);
  lidOffset.add(lidGem);
  lidGemGeo.dispose();

  // Top-Down Circular Branded Cellar Crest Decal on Center Plank
  if (centerPlankMesh) {
    const matCrestDecal = makeCanvasDecal('mat_trapdoor_crest_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#3B2514';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#8C6239';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.32, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F2C14E';
      ctx2d.font = 'bold 54px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('IV', cx, cy + 2, w * 0.52);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.44, metalness: 0.18 });

    const crestDiam = Math.min(L.plankW * 0.86, 0.16 * S);
    mountSurfaceDecal('trapdoor_center_crest', centerPlankMesh, matCrestDecal, [crestDiam, crestDiam], {
      face: '+y',
      shape: 'circle',
      offsetUV: [0, 0.06 * S],
      surfaceOffset: 0.0045 * S,
      parent: lidOffset
    });
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.pitFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.018 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, curbMesh], {
    name: 'col_trapdoor_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_trapdoor_lid',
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