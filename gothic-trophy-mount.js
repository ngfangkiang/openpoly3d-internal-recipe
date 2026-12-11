// Asset: gothic_trophy_mount | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: wall-back

export const meta = {
  id: 'gothic_trophy_mount',
  name: 'Gothic Trophy Mount',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'decorative_trophy', 'light_source', 'customizable_colorway'],
  sceneTags: ['gothic', 'dungeon', 'trophy', 'wall_mount', 'skull', 'antler', 'manor', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall-mounting anchor flush against vertical architecture',
    top_stack: 'Upper shield apex for hanging banners, garlands, or status icons',
    vfx_emitter: 'Front snout and rune focal point for spectral mist or arcane aura'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_gold',
      options: ['obsidian_gold', 'crimson_manor', 'cathedral_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hornSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasSideSconces: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCrossedBlades: {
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
      label: 'Obsidian Hall Trophy',
      values: { colorway: 'obsidian_gold', accentColor: '', hornSpan: 1.05, hasSideSconces: true, hasCrossedBlades: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Crypt Plaque',
      values: { colorway: 'cathedral_silver', accentColor: '', hornSpan: 0.75, hasSideSconces: false, hasCrossedBlades: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Crimson Manor',
      values: { colorway: 'crimson_manor', accentColor: '', hornSpan: 1.35, hasSideSconces: true, hasCrossedBlades: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Spectral Night Vigil',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', hornSpan: 1.15, hasSideSconces: true, hasCrossedBlades: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Armory Blade Crest',
      values: { colorway: 'crimson_manor', accentColor: '#FF9E2C', hornSpan: 0.90, hasSideSconces: false, hasCrossedBlades: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gothic_wall_sconce',
    'iron_dungeon_chandelier',
    'ornate_coat_of_arms_shield',
    'gothic_reliquary_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeDiamondBlade, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCreatureHeadLoft, evalCreatureHeadPoint, makeConformedHeadArmor,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_gold', 'crimson_manor', 'cathedral_silver'], 'obsidian_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hornSpan = clamp(options.hornSpan, 0.75, 1.35, 1.05);
  const hasSideSconces = options.hasSideSconces !== undefined ? Boolean(options.hasSideSconces) : true;
  const hasCrossedBlades = options.hasCrossedBlades !== undefined ? Boolean(options.hasCrossedBlades) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, hornSpan, hasSideSconces, hasCrossedBlades, nightMode, scale: scaleVal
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
    obsidian_gold:    { wood: '#43342B', stone: '#545B66', bone: '#E8DFCF', horn: '#5B4C42', iron: '#353B45', brass: '#D4A24C', steel: '#B8C4D0', wax: '#FFF2DC', glow: '#FF3B6B', flame: '#FF9E2C' },
    crimson_manor:    { wood: '#6B2F2A', stone: '#4B454B', bone: '#EFE5D4', horn: '#4A362C', iron: '#383238', brass: '#E2B252', steel: '#C2CCD6', wax: '#FFF4E0', glow: '#FF9E2C', flame: '#FFAE38' },
    cathedral_silver: { wood: '#4E5460', stone: '#737B87', bone: '#E4E7EC', horn: '#3F4652', iron: '#2F3640', brass: '#AEB9C7', steel: '#CED8E3', wax: '#F2F6FA', glow: '#00E5FF', flame: '#7CE8FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
  const glowHex = resolveHex(accentColor, pal.glow);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const plaqueW = 0.56 * S;
  const plaqueH = 0.78 * S;
  const plaqueD = 0.052 * S;
  const innerD = 0.024 * S;
  const backMountD = 0.014 * S;
  const plaqueCenterY = 0.42 * S;
  const plaqueFrontZ = backMountD + plaqueD + innerD - 0.008 * S;
  const bustY = plaqueCenterY + 0.055 * S;
  const neckLen = 0.165 * S;
  const headLen = 0.34 * S;
  const headMountZ = plaqueFrontZ + neckLen;
  const skullTipZ = headMountZ + headLen * 0.82;
  const plaqueTopY = plaqueCenterY + plaqueH * 0.52;

  const L = strictLayout({
    S, hornSpan, hasSideSconces, hasCrossedBlades,
    plaqueW, plaqueH, plaqueD, innerD, backMountD,
    plaqueCenterY, plaqueFrontZ, bustY, neckLen, headLen,
    headMountZ, skullTipZ, plaqueTopY
  });

  const matWood = makeMat('mat_trophy_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_trophy_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matBone = makeMat('mat_trophy_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.54, metalness: 0.04, microTexture: true, microKind: 'horn_bone'
  });
  const matHorn = makeMat('mat_trophy_horn', 'secondary_trim', {
    color: pal.horn, roughness: 0.64, metalness: 0.05, microTexture: true, microKind: 'horn_bone'
  });
  const matIron = makeMat('mat_trophy_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_trophy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_trophy_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWax = makeMat('mat_trophy_wax', 'cloth_accent', {
    color: pal.wax, roughness: 0.48, metalness: 0.02
  });
  const matGlow = makeMat('mat_trophy_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_trophy_flame', 'emissive_core', {
    color: flameHex, roughness: 0.18, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.38,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_trophy_wood) matByName.mat_trophy_wood.color.set(p.wood);
    if (matByName.mat_trophy_stone) matByName.mat_trophy_stone.color.set(p.stone);
    if (matByName.mat_trophy_bone) matByName.mat_trophy_bone.color.set(p.bone);
    if (matByName.mat_trophy_horn) matByName.mat_trophy_horn.color.set(p.horn);
    if (matByName.mat_trophy_iron) matByName.mat_trophy_iron.color.set(p.iron);
    if (matByName.mat_trophy_brass) matByName.mat_trophy_brass.color.set(p.brass);
    if (matByName.mat_trophy_steel) matByName.mat_trophy_steel.color.set(p.steel);
    if (matByName.mat_trophy_wax) matByName.mat_trophy_wax.color.set(p.wax);
    if (matByName.mat_trophy_glow) {
      matByName.mat_trophy_glow.color.set(gHex);
      setDayEmissive(matByName.mat_trophy_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_trophy_glow, gHex, 1.45);
    }
    if (matByName.mat_trophy_flame) {
      matByName.mat_trophy_flame.color.set(fHex);
      setDayEmissive(matByName.mat_trophy_flame, fHex, 0.38);
      setNightEmissive(matByName.mat_trophy_flame, fHex, 1.55);
    }
  });

  // 1. Primary Gothic Pointed-Arch Shield Plaque + Stepped Inner Plinth
  const hw = L.plaqueW * 0.5;
  const hh = L.plaqueH * 0.5;
  const outerPts = [
    [0, hh * 1.04],
    [hw * 0.58, hh * 0.88],
    [hw * 0.96, hh * 0.56],
    [hw * 1.00, hh * 0.08],
    [hw * 0.84, -hh * 0.44],
    [hw * 0.46, -hh * 0.82],
    [0, -hh * 1.04],
    [-hw * 0.46, -hh * 0.82],
    [-hw * 0.84, -hh * 0.44],
    [-hw * 1.00, hh * 0.08],
    [-hw * 0.96, hh * 0.56],
    [-hw * 0.58, hh * 0.88]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.plaqueD, 0.014 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const plaqueMesh = markNamedPart(makeMesh('plaque_base', plaqueGeo, matWood));
  plaqueMesh.position.set(0, L.plaqueCenterY, L.backMountD + L.plaqueD * 0.5);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const innerPts = outerPts.map(([px, py]) => [px * 0.82, py * 0.84]);
  const innerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerPts, L.innerD, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const innerMesh = markNamedPart(makeMesh('plaque_inner_panel', innerGeo, matStone));
  innerMesh.position.set(0, L.plaqueCenterY, L.backMountD + L.plaqueD + L.innerD * 0.5 - 0.008 * S);
  animGroup.add(innerMesh);
  innerGeo.dispose();

  // Rear wall-mount forged bracket & keyhole hanger (Back-3/4 craftsmanship)
  const backBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW * 0.54, L.plaqueH * 0.62, L.backMountD + 0.008 * S, 0.006 * S, 2, 2.4));
  const backBar = markNamedPart(makeMesh('back_mount_plate', backBarGeo, matIron));
  backBar.position.set(0, L.plaqueCenterY, L.backMountD * 0.5 + 0.004 * S);
  animGroup.add(backBar);
  backBarGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW * 0.66, 0.044 * S, L.backMountD + 0.006 * S, 0.005 * S, 1, 2.5));
  for (const [tag, cy] of [['top', L.plaqueCenterY + hh * 0.42], ['bot', L.plaqueCenterY - hh * 0.44]]) {
    const cleat = makeMesh(`back_cleat_${tag}`, cleatGeo, matBrass);
    cleat.position.set(0, cy, L.backMountD * 0.5 + 0.002 * S);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const hangerRing = makeMesh('back_hanger_ring', new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 16), matBrass);
  hangerRing.position.set(0, L.plaqueCenterY + hh * 0.72, L.backMountD * 0.45);
  animGroup.add(hangerRing);

  // Gothic Crown & Bottom Drop Finials
  const crownPts = [
    [0, 0.11 * S], [0.028 * S, 0.048 * S], [0.068 * S, 0.056 * S], [0.044 * S, 0.012 * S],
    [0.058 * S, -0.028 * S], [-0.058 * S, -0.028 * S], [-0.044 * S, 0.012 * S], [-0.068 * S, 0.056 * S], [-0.028 * S, 0.048 * S]
  ];
  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.028 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const crownFinial = markNamedPart(makeMesh('plaque_crown_finial', crownGeo, matBrass));
  crownFinial.position.set(0, L.plaqueTopY - 0.012 * S, L.plaqueFrontZ - 0.016 * S);
  animGroup.add(crownFinial);
  crownGeo.dispose();

  const dropPts = [[0, 0.032 * S], [0.036 * S, -0.008 * S], [0.018 * S, -0.052 * S], [0, -0.095 * S], [-0.018 * S, -0.052 * S], [-0.036 * S, -0.008 * S]];
  const dropGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(dropPts, 0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const dropFinial = markNamedPart(makeMesh('plaque_drop_finial', dropGeo, matBrass));
  dropFinial.position.set(0, L.plaqueCenterY - hh * 1.01, L.plaqueFrontZ - 0.014 * S);
  animGroup.add(dropFinial);
  dropGeo.dispose();

  // Perimeter Forged Brass Rivets (chunky 1.5x vinyl hardware)
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const rivetAnchors = [
    [0, hh * 0.90], [hw * 0.82, hh * 0.48], [hw * 0.72, -hh * 0.38],
    [-hw * 0.82, hh * 0.48], [-hw * 0.72, -hh * 0.38], [0, -hh * 0.90]
  ];
  for (const [idx, [rx, ry]] of rivetAnchors.entries()) {
    const rv = makeMesh(`plaque_rivet_${idx + 1}`, rivetGeo, matBrass);
    rv.position.set(rx, L.plaqueCenterY + ry, L.backMountD + L.plaqueD + 0.004 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // Engraved Brass Nameplate + Canvas Decal at lower shield
  const plateW = 0.24 * S;
  const plateH = 0.078 * S;
  const plateD = 0.018 * S;
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.006 * S, 2, 2.5));
  const plateMesh = markNamedPart(makeMesh('trophy_nameplate', plateGeo, matBrass));
  plateMesh.position.set(0, L.plaqueCenterY - hh * 0.62, L.plaqueFrontZ + plateD * 0.5 - 0.004 * S);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const matNameplateDecal = makeCanvasDecal('mat_trophy_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#9C7A32';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F5D47A';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('REX NOCTIS', w * 0.5, h * 0.42, w - 64);
    ctx2d.fillStyle = '#C9A45A';
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.fillText('ANNO MCCXLII', w * 0.5, h * 0.74, w - 72);
  }, { width: 512, height: 192, roughness: 0.32, metalness: 0.35 });

  mountSurfaceDecal('trophy_nameplate_text', plateMesh, matNameplateDecal, [plateW * 0.88, plateH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Optional Crossed Gothic Relic Blades behind the Bust
  if (hasCrossedBlades) {
    const bladeLen = 0.44 * S;
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(bladeLen, 0.052 * S, 0.036 * S, 0.012 * S, 0.24));
    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.026 * S, 0.024 * S, 0.007 * S, 2, 2.5));
    const gripGeo = makeLatheProfile([
      [0, -0.11 * S], [0.024 * S, -0.105 * S], [0.018 * S, -0.08 * S],
      [0.015 * S, -0.02 * S], [0.019 * S, 0.004 * S], [0, 0.004 * S]
    ], 12);

    for (const [bIdx, sgn] of [[1, -1], [2, 1]]) {
      const swordGrp = makeGroup(`crossed_blade_${bIdx}`);
      const zStep = bIdx === 1 ? L.plaqueFrontZ + 0.014 * S : L.plaqueFrontZ + 0.032 * S;
      swordGrp.position.set(0, L.bustY - 0.01 * S, zStep);
      swordGrp.rotation.z = sgn * 0.66;

      const blade = makeMesh(`relic_blade_${bIdx}`, bladeGeo, matSteel);
      blade.position.set(0, 0.01 * S, 0);
      swordGrp.add(blade);

      const guard = makeMesh(`relic_guard_${bIdx}`, guardGeo, matBrass);
      guard.position.set(0, 0.0, 0);
      swordGrp.add(guard);

      const grip = makeMesh(`relic_grip_${bIdx}`, gripGeo, matIron);
      grip.position.set(0, -0.01 * S, 0);
      swordGrp.add(grip);

      const pommelGem = makeMesh(`relic_pommel_gem_${bIdx}`, bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))), matGlow, false);
      pommelGem.position.set(0, -0.122 * S, 0);
      swordGrp.add(pommelGem);

      animGroup.add(swordGrp);
    }
    bladeGeo.dispose(); guardGeo.dispose(); gripGeo.dispose();
  }

  // 3. Sculpted Brass Bust Collar + Beast Neck + Hero Gothic Skull & Antlers
  const trophyHeadGroup = makeGroup('trophy_head_assembly');
  animGroup.add(trophyHeadGroup);

  const collarGeo = makeLatheProfile([
    [0, 0], [0.135 * S, 0], [0.135 * S, 0.018 * S], [0.118 * S, 0.032 * S],
    [0.102 * S, 0.044 * S], [0.088 * S, 0.056 * S], [0, 0.056 * S]
  ], 18);
  const collarMesh = markNamedPart(makeMesh('bust_collar', collarGeo, matBrass));
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, L.bustY, L.plaqueFrontZ - 0.008 * S);
  trophyHeadGroup.add(collarMesh);
  collarGeo.dispose();

  const neckPts = [
    [0, L.bustY, L.plaqueFrontZ + 0.015 * S],
    [0, L.bustY + 0.018 * S, L.plaqueFrontZ + L.neckLen * 0.52],
    [0, L.bustY + 0.044 * S, L.headMountZ + 0.025 * S]
  ];
  const neckGeo = makeTaperedTube(neckPts, [0.082 * S, 0.068 * S, 0.058 * S], 12, 12, { capEnds: true });
  const neckMesh = markNamedPart(makeMesh('bust_neck', neckGeo, matIron));
  trophyHeadGroup.add(neckMesh);
  neckGeo.dispose();

  const skullPivotGrp = makeGroup('skull_mount_frame');
  skullPivotGrp.position.set(0, L.bustY + 0.048 * S, L.headMountZ);
  skullPivotGrp.rotation.x = 0.16;
  trophyHeadGroup.add(skullPivotGrp);

  const headSpec = {
    headProfile: 'draconic',
    headLen: L.headLen,
    craniumW: 0.165 * S,
    craniumH: 0.145 * S,
    snoutW: 0.086 * S,
    snoutH: 0.068 * S,
    snoutDrop: 0.024 * S,
    browRidge: 0.028 * S,
    orbitIndent: 0.018 * S,
    cheekboneFlare: 0.024 * S,
    tubularSeg: 18,
    radialSeg: 14
  };
  const skullGeo = makeCreatureHeadLoft(headSpec);
  const skullMesh = markNamedPart(makeMesh('trophy_skull', skullGeo, matBone));
  skullPivotGrp.add(skullMesh);
  skullGeo.dispose();

  // Ornate Gilded Gothic Brow Crest conforming to skull
  const crestGeo = bakeConvexEdgeHighlight(makeConformedHeadArmor(headSpec, {
    tStart: 0.16, tEnd: 0.58, segZ: 10, segA: 12, spanAngleDeg: 112,
    thickness: 0.012 * S, clearance: 0.004 * S, crestHeight: 0.022 * S
  }));
  const crestMesh = markNamedPart(makeMesh('skull_brow_crest', crestGeo, matBrass));
  skullPivotGrp.add(crestMesh);
  crestGeo.dispose();

  // Forehead Arcane Rune Gem
  const gemPos = evalCreatureHeadPoint(headSpec, 0.42, 0, 0.014 * S);
  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const runeGem = markNamedPart(makeMesh('skull_rune_gem', runeGemGeo, matGlow, false));
  runeGem.position.set(gemPos[0], gemPos[1], gemPos[2]);
  runeGem.scale.set(0.85, 1.25, 0.72);
  skullPivotGrp.add(runeGem);
  runeGemGeo.dispose();

  // Recessed Glowing Eye Sockets
  const rEye = 0.021 * S;
  const eyeRimGeo = new THREE.TorusGeometry(rEye * 1.15, 0.006 * S, 8, 14);
  const eyeOrbGeo = new THREE.SphereGeometry(rEye * 0.92, 10, 8);
  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const ePos = evalCreatureHeadPoint(headSpec, 0.46, sgn * 66, -0.004 * S);
    const rim = makeMesh(`eye_rim_${side}`, eyeRimGeo, matIron);
    rim.position.set(ePos[0], ePos[1], ePos[2]);
    rim.rotation.y = sgn * 0.92;
    skullPivotGrp.add(rim);

    const orb = makeMesh(`eye_glow_${side}`, eyeOrbGeo, matGlow, false);
    orb.position.set(ePos[0] + sgn * 0.004 * S, ePos[1], ePos[2] + 0.004 * S);
    skullPivotGrp.add(orb);
  }
  eyeRimGeo.dispose(); eyeOrbGeo.dispose();

  // Sculpted Lower Mandible + Curved Ivory Fangs
  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.044 * S, L.headLen * 0.62, 0.014 * S, 2, 2.3, 0.84));
  const jawMesh = markNamedPart(makeMesh('skull_mandible', jawGeo, matBone));
  jawMesh.position.set(0, -0.056 * S, L.headLen * 0.34);
  jawMesh.rotation.x = 0.08;
  skullPivotGrp.add(jawMesh);
  jawGeo.dispose();

  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const fangPts = [
      [sgn * 0.036 * S, -0.026 * S, L.headLen * 0.56],
      [sgn * 0.038 * S, -0.058 * S, L.headLen * 0.60],
      [sgn * 0.032 * S, -0.088 * S, L.headLen * 0.57]
    ];
    const fangGeo = makeTaperedTube(fangPts, [0.011 * S, 0.007 * S, 0.002 * S], 8, 8, { capEnds: true });
    const fang = makeMesh(`skull_fang_${side}`, fangGeo, matBone);
    skullPivotGrp.add(fang);
    fangGeo.dispose();
  }

  // Sweeping Gothic Antlers / Lyre Horns + Branching Tines + Brass Collars
  const pedicleGeo = new THREE.CylinderGeometry(0.024 * S, 0.032 * S, 0.042 * S, 10);
  const hornCollarGeo = new THREE.TorusGeometry(0.025 * S, 0.007 * S, 8, 12);
  const hs = L.hornSpan;

  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const rootPt = evalCreatureHeadPoint(headSpec, 0.24, sgn * 34, -0.010 * S);
    const ped = makeMesh(`horn_pedicle_${side}`, pedicleGeo, matBrass);
    ped.position.set(rootPt[0], rootPt[1] + 0.010 * S, rootPt[2]);
    ped.rotation.z = -sgn * 0.38;
    skullPivotGrp.add(ped);

    const collar = makeMesh(`horn_collar_${side}`, hornCollarGeo, matBrass);
    collar.position.set(rootPt[0] + sgn * 0.012 * S, rootPt[1] + 0.024 * S, rootPt[2]);
    collar.rotation.x = Math.PI * 0.5;
    collar.rotation.y = sgn * 0.38;
    skullPivotGrp.add(collar);

    const p0 = [rootPt[0], rootPt[1], rootPt[2]];
    const p1 = [rootPt[0] + sgn * 0.11 * S * hs, rootPt[1] + 0.12 * S * hs, rootPt[2] - 0.03 * S];
    const p2 = [rootPt[0] + sgn * 0.25 * S * hs, rootPt[1] + 0.25 * S * hs, rootPt[2] - 0.01 * S];
    const p3 = [rootPt[0] + sgn * 0.33 * S * hs, rootPt[1] + 0.39 * S * hs, rootPt[2] + 0.05 * S];
    const p4 = [rootPt[0] + sgn * 0.28 * S * hs, rootPt[1] + 0.50 * S * hs, rootPt[2] + 0.11 * S];

    const beamGeo = makeTaperedTube([p0, p1, p2, p3, p4], [0.025 * S, 0.021 * S, 0.017 * S, 0.012 * S, 0.004 * S], 18, 10, { capEnds: true });
    const beam = markNamedPart(makeMesh(`antler_beam_${side}`, beamGeo, matHorn));
    skullPivotGrp.add(beam);
    beamGeo.dispose();

    // Inner brow tine
    const tine1Pts = [
      [p1[0] - sgn * 0.008 * S, p1[1] - 0.004 * S, p1[2]],
      [p1[0] + sgn * 0.02 * S * hs, p1[1] + 0.09 * S * hs, p1[2] + 0.07 * S],
      [p1[0] + sgn * 0.01 * S * hs, p1[1] + 0.17 * S * hs, p1[2] + 0.11 * S]
    ];
    const tine1Geo = makeTaperedTube(tine1Pts, [0.014 * S, 0.009 * S, 0.003 * S], 10, 8, { capEnds: true });
    const tine1 = makeMesh(`antler_tine_inner_${side}`, tine1Geo, matHorn);
    skullPivotGrp.add(tine1);
    tine1Geo.dispose();

    // Outer crown tine
    const tine2Pts = [
      [p2[0] - sgn * 0.006 * S, p2[1] - 0.004 * S, p2[2]],
      [p2[0] + sgn * 0.10 * S * hs, p2[1] + 0.08 * S * hs, p2[2] + 0.02 * S],
      [p2[0] + sgn * 0.15 * S * hs, p2[1] + 0.18 * S * hs, p2[2] + 0.06 * S]
    ];
    const tine2Geo = makeTaperedTube(tine2Pts, [0.013 * S, 0.008 * S, 0.003 * S], 10, 8, { capEnds: true });
    const tine2 = makeMesh(`antler_tine_outer_${side}`, tine2Geo, matHorn);
    skullPivotGrp.add(tine2);
    tine2Geo.dispose();
  }
  pedicleGeo.dispose(); hornCollarGeo.dispose();

  // 4. Optional Twin Forged-Iron Candle Sconces (Structure Knob)
  if (hasSideSconces) {
    const cupGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0.002 * S], [0.024 * S, 0.016 * S],
      [0.056 * S, 0.028 * S], [0.060 * S, 0.038 * S], [0.048 * S, 0.038 * S],
      [0.042 * S, 0.022 * S], [0, 0.020 * S]
    ], 16);
    const candleGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.025 * S, 0.055 * S], [0.022 * S, 0.105 * S],
      [0.016 * S, 0.112 * S], [0, 0.106 * S]
    ], 12);
    const flameGeo = makeSmoothBlob(0.018 * S, {
      wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.4, scaleX: 0.72, scaleY: 1.75, scaleZ: 0.72, seed: 11
    });

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
      const armBaseX = sgn * (hw * 0.86);
      const armBaseY = L.plaqueCenterY - 0.06 * S;
      const cupX = sgn * (hw + 0.125 * S);
      const cupY = L.plaqueCenterY + 0.015 * S;
      const cupZ = L.plaqueFrontZ + 0.12 * S;

      const armPts = [
        [armBaseX - sgn * 0.02 * S, armBaseY, L.plaqueFrontZ - 0.022 * S],
        [sgn * (hw + 0.045 * S), armBaseY - 0.045 * S, L.plaqueFrontZ + 0.055 * S],
        [cupX, cupY - 0.042 * S, cupZ],
        [cupX, cupY + 0.008 * S, cupZ]
      ];
      const armGeo = makeTaperedTube(armPts, [0.015 * S, 0.012 * S, 0.011 * S, 0.013 * S], 14, 8, { capEnds: true });
      const armMesh = markNamedPart(makeMesh(`sconce_arm_${side}`, armGeo, matIron));
      animGroup.add(armMesh);
      armGeo.dispose();

      // Reinforcing diagonal brace strut
      makeStrutBetween(
        `sconce_brace_${side}`,
        [armBaseX - sgn * 0.015 * S, armBaseY + 0.095 * S, L.plaqueFrontZ - 0.018 * S],
        [cupX - sgn * 0.025 * S, cupY - 0.032 * S, cupZ - 0.02 * S],
        0.008 * S,
        matIron,
        { embed: 0.012 * S, parent: animGroup }
      );

      const cup = markNamedPart(makeMesh(`sconce_cup_${side}`, cupGeo, matBrass));
      cup.position.set(cupX, cupY, cupZ);
      animGroup.add(cup);

      const tilt = (rand() - 0.5) * 0.06;
      const candle = makeMesh(`sconce_candle_${side}`, candleGeo, matWax);
      candle.position.set(cupX, cupY + 0.018 * S, cupZ);
      candle.rotation.z = tilt;
      animGroup.add(candle);

      const flame = markNamedPart(makeMesh(`sconce_flame_${side}`, flameGeo, matFlame, false));
      flame.position.set(cupX - Math.sin(tilt) * 0.115 * S, cupY + 0.146 * S, cupZ);
      animGroup.add(flame);
    }
    cupGeo.dispose(); candleGeo.dispose(); flameGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('wall_mount', animGroup, [0, L.plaqueCenterY, 0], [0, Math.PI, 0], {
    provides: 'prop_small',
    accepts: []
  });
  addSocket('top_stack', animGroup, [0, L.plaqueTopY + 0.02 * S, L.plaqueFrontZ * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_emitter', animGroup, [0, L.bustY + 0.05 * S, L.skullTipZ], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_breath']
  });

  addAutoCollider(plaqueMesh, {
    name: 'col_trophy_plaque',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(trophyHeadGroup, {
    name: 'col_trophy_head',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}