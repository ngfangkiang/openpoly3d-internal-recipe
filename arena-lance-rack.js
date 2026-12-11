// Asset: arena_lance_rack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'arena_lance_rack',
  name: 'Arena Lance Rack',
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
  affordances: ['placeable_floor', 'weapon_rack', 'interactive_latch', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['arena', 'tournament', 'jousting', 'lance', 'weapon_rack', 'medieval', 'dungeon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Lance cradle slot 1 on the arena rack',
    slot_2: 'Lance cradle slot 2 on the arena rack',
    slot_3: 'Lance cradle slot 3 on the arena rack',
    slot_4: 'Lance cradle slot 4 on the arena rack',
    interior_socket: 'Lower timber butt-trough for small pickups or arena tokens',
    top_stack: 'Top center of upper header beam for stacking small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_joust',
      options: ['royal_joust', 'crimson_gladiator', 'iron_citadel']
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.10,
      max: 1.85,
      step: 0.05
    },
    lanceCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasHeraldicCrest: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Jousting Rack',
      values: { colorway: 'royal_joust', rackWidth: 1.45, lanceCount: 3, hasHeraldicCrest: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Squire Rack',
      values: { colorway: 'iron_citadel', rackWidth: 1.10, lanceCount: 2, hasHeraldicCrest: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Tournament Rack',
      values: { colorway: 'crimson_gladiator', rackWidth: 1.85, lanceCount: 4, hasHeraldicCrest: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Torchlit Arena Rack',
      values: { colorway: 'crimson_gladiator', rackWidth: 1.50, lanceCount: 3, hasHeraldicCrest: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Garrison Rack',
      values: { colorway: 'iron_citadel', rackWidth: 1.60, lanceCount: 4, hasHeraldicCrest: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'jousting_tournament_lance',
    'arena_weapon_stand',
    'heraldic_kite_shield',
    'iron_brazier_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_joust', 'crimson_gladiator', 'iron_citadel'], 'royal_joust');
  const rackWidth = clamp(options.rackWidth, 1.10, 1.85, 1.45);
  const lanceCount = clampInt(options.lanceCount, 2, 4, 3);
  const hasHeraldicCrest = options.hasHeraldicCrest !== undefined ? Boolean(options.hasHeraldicCrest) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, rackWidth, lanceCount, hasHeraldicCrest, openAmount, nightMode, scale: scaleVal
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
    royal_joust: {
      wood: '#8F5E34', woodDark: '#5E3A1E', iron: '#3A424D', brass: '#D4A24C',
      steel: '#B8C4D0', cloth: '#2F6FD6', clothAlt: '#FFF6E5', leather: '#5A3A22', glow: '#FF9E2C'
    },
    crimson_gladiator: {
      wood: '#7A4A28', woodDark: '#4D2C16', iron: '#34383F', brass: '#E0AE4B',
      steel: '#B4BFC9', cloth: '#C93B4B', clothAlt: '#F2C14E', leather: '#4B2E1A', glow: '#FF7A2F'
    },
    iron_citadel: {
      wood: '#614836', woodDark: '#3E2D22', iron: '#2F3640', brass: '#B69A64',
      steel: '#A6B4C2', cloth: '#3B8C5A', clothAlt: '#DCE5EE', leather: '#3F2D20', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_joust;

  const S = scaleVal;
  const rackW = rackWidth * S;
  const rackD = 0.68 * S;
  const sledH = 0.095 * S;
  const sledW = 0.125 * S;
  const postW = 0.11 * S;
  const postD = 0.11 * S;
  const postH = 1.54 * S;
  const postX = rackW * 0.5 - 0.13 * S;
  const postTopY = sledH + postH - 0.02 * S;
  const innerSpan = Math.max(0.42 * S, (postX - postW * 0.5) * 2 - 0.06 * S);
  const troughH = 0.13 * S;
  const troughD = 0.24 * S;
  const troughY = sledH + troughH * 0.5 + 0.03 * S;
  const troughFloorY = troughY - troughH * 0.5 + 0.032 * S;
  const midRailY = sledH + 0.84 * S;
  const topRailY = postTopY - 0.11 * S;
  const headerH = 0.12 * S;
  const headerD = 0.135 * S;
  const beamZ = -0.055 * S;
  const lanceZ = 0.045 * S;
  const lanceH = 2.34 * S;
  const latchHingeY = midRailY + 0.12 * S;
  const latchHingeZ = lanceZ + 0.105 * S;
  const latchArmLen = 0.135 * S;
  const slotStep = lanceCount > 1 ? innerSpan / lanceCount : innerSpan;
  const rVamplate = Math.min(0.092 * S, slotStep * 0.36);

  const L = strictLayout({
    S, rackW, rackD, sledH, sledW, postW, postD, postH, postX, postTopY,
    innerSpan, troughH, troughD, troughY, troughFloorY,
    midRailY, topRailY, headerH, headerD, beamZ, lanceZ, lanceH,
    latchHingeY, latchHingeZ, latchArmLen, slotStep, rVamplate,
    lanceCount, hasHeraldicCrest
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_lance_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
  });
  const matCloth = makeMat('mat_lance_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.01, microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matClothAlt = makeMat('mat_lance_cloth_alt', 'cloth_accent', {
    color: pal.clothAlt, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_lance_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matGlow = makeMat('mat_arena_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.12, metalness: 0.12,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.50 : 0.20,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.50
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_joust;
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_lance_steel) matByName.mat_lance_steel.color.set(p.steel);
    if (matByName.mat_lance_cloth) matByName.mat_lance_cloth.color.set(p.cloth);
    if (matByName.mat_lance_cloth_alt) matByName.mat_lance_cloth_alt.color.set(p.clothAlt);
    if (matByName.mat_lance_leather) matByName.mat_lance_leather.color.set(p.leather);
    if (matByName.mat_arena_glow) {
      matByName.mat_arena_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_arena_glow, p.glow, 0.20);
      setNightEmissive(matByName.mat_arena_glow, p.glow, 1.50);
    }
  });

  // --- Primary Structure: Sled Feet, Tie Beams, Uprights & A-Frame Struts ---
  const sledGeo = makeRoundedBox(L.sledW, L.sledH, L.rackD, 0.014 * S, 2, smooth, 0.92);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sledW + 0.018 * S, L.sledH * 0.78, 0.085 * S, 0.010 * S, 2, 2.5));
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.014 * S, 2, smooth, 0.90);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.075 * S, L.postD + 0.022 * S, 0.010 * S, 2, 2.6));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const [si, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const sled = markNamedPart(makeMesh(`rack_sled_${tag}`, sledGeo, matWoodDark));
    sled.position.set(px, L.sledH * 0.5, 0);
    animGroup.add(sled);

    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`rack_sled_shoe_${tag}_${sz > 0 ? 'f' : 'b'}`, shoeGeo, matIron);
      shoe.position.set(px, L.sledH * 0.42, sz * (L.rackD * 0.5 - 0.042 * S));
      animGroup.add(shoe);

      makeStrutBetween(
        `rack_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [px, L.sledH * 0.72, sz * (L.rackD * 0.5 - 0.095 * S)],
        [px, L.sledH + L.postH * 0.42, L.beamZ],
        [0.032 * S, 0.026 * S],
        matWoodDark,
        { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const post = markNamedPart(makeMesh(`rack_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.sledH + L.postH * 0.5 - 0.02 * S, L.beamZ);
    animGroup.add(post);

    for (const [ci, cy] of [L.sledH + 0.06 * S, L.midRailY, L.topRailY].entries()) {
      const collar = makeMesh(`rack_post_collar_${tag}_${ci + 1}`, collarGeo, matIron);
      collar.position.set(px, cy, L.beamZ);
      animGroup.add(collar);

      const rvF = makeMesh(`rack_rivet_${tag}_${ci + 1}_f`, rivetGeo, matBrass);
      rvF.position.set(px, cy, L.beamZ + L.postD * 0.5 + 0.011 * S);
      animGroup.add(rvF);

      const rvB = makeMesh(`rack_rivet_${tag}_${ci + 1}_b`, rivetGeo, matBrass);
      rvB.position.set(px, cy, L.beamZ - L.postD * 0.5 - 0.011 * S);
      animGroup.add(rvB);
    }
    if (si < 0) break;
  }
  sledGeo.dispose(); shoeGeo.dispose(); postGeo.dispose(); collarGeo.dispose();

  // Floor tie beams (inset slightly in Y so zero coplanar faces with sleds)
  const tieGeo = makeRoundedBox(L.postX * 2 - 0.04 * S, L.sledH * 0.74, 0.08 * S, 0.010 * S, 2, smooth);
  for (const [ti, tz] of [-L.rackD * 0.30, L.rackD * 0.30].entries()) {
    const tie = makeMesh(`rack_tie_beam_${ti + 1}`, tieGeo, matWoodDark);
    tie.position.set(0, L.sledH * 0.46, tz);
    animGroup.add(tie);
  }
  tieGeo.dispose();

  // Lower Kick-Trough / Butt-Rest Deck (recessed +y cavity so lance butts seat cleanly)
  const troughW = L.postX * 2 - L.postW * 0.85;
  const troughGeo = makeRecessedPanel(troughW, L.troughH, L.troughD, 0.036 * S, L.troughH * 0.68, 0.012 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('rack_butt_trough', troughGeo, matWood));
  troughMesh.position.set(0, L.troughY, L.lanceZ);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  // Front Arena Armory Nameplate Decal
  const matPlaque = makeCanvasDecal('mat_arena_plaque_decal', (ctx, w, h) => {
    ctx.fillStyle = '#3B2514';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#D4A24C';
    ctx.lineWidth = 6;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.fillStyle = '#F7E3B5';
    ctx.font = 'bold 26px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('ARENA ARMORY', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('rack_front_plaque', troughMesh, matPlaque, [0.38 * S, 0.082 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Mid Retaining Crossbeam + Back Iron Reinforcement Strap
  const midBeamGeo = makeRoundedBox(L.postX * 2 + 0.04 * S, 0.095 * S, 0.09 * S, 0.012 * S, 2, smooth);
  const midBeam = markNamedPart(makeMesh('rack_mid_beam', midBeamGeo, matWood));
  midBeam.position.set(0, L.midRailY, L.beamZ);
  animGroup.add(midBeam);
  midBeamGeo.dispose();

  const backStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 - 0.16 * S, 0.046 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const backStrap = makeMesh('rack_mid_back_strap', backStrapGeo, matIron);
  backStrap.position.set(0, L.midRailY, L.beamZ - 0.048 * S);
  animGroup.add(backStrap);
  backStrapGeo.dispose();

  // Upper Header Beam + Stepped Iron Ridge Cap + Brass End Finials
  const headerW = L.rackW + 0.14 * S;
  const headerGeo = makeRoundedBox(headerW, L.headerH, L.headerD, 0.016 * S, 2, smooth, 1.04);
  const headerMesh = markNamedPart(makeMesh('rack_header_beam', headerGeo, matWoodDark));
  headerMesh.position.set(0, L.topRailY, L.beamZ);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(headerW - 0.03 * S, 0.028 * S, L.headerD - 0.02 * S, 0.008 * S, 2, 2.5));
  const capMesh = makeMesh('rack_header_cap', capGeo, matIron);
  capMesh.position.set(0, L.topRailY + L.headerH * 0.5 + 0.011 * S, L.beamZ);
  animGroup.add(capMesh);
  capGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0.004 * S], [0.046 * S, 0.022 * S], [0.024 * S, 0.045 * S],
    [0.036 * S, 0.072 * S], [0.014 * S, 0.105 * S], [0, 0.125 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`rack_header_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    fin.position.set(sx * (headerW * 0.5 - 0.008 * S), L.topRailY, L.beamZ);
    fin.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(fin);
  }
  finialGeo.dispose();

  // --- Hinged Front Retaining Latch Bar (lever_pivot -> lever_open_offset) ---
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.068 * S, L.latchHingeZ - L.beamZ + 0.04 * S, 0.008 * S, 2, 2.5));
  const pinGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.056 * S, 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ear = makeMesh(`latch_hinge_ear_${tag}`, earGeo, matIron);
    ear.position.set(sx * (L.postX - 0.004 * S), L.latchHingeY, (L.beamZ + L.latchHingeZ) * 0.5);
    animGroup.add(ear);

    const pin = makeMesh(`latch_hinge_pin_${tag}`, pinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * (L.postX - 0.018 * S), L.latchHingeY, L.latchHingeZ);
    animGroup.add(pin);
  }
  earGeo.dispose(); pinGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.latchHingeY, L.latchHingeZ], {
    role: 'latch_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const armSpanX = L.postX - 0.038 * S;
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.latchArmLen + 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const arm = makeMesh(`latch_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matIron);
    arm.position.set(sx * armSpanX, -L.latchArmLen * 0.5, 0);
    leverOffset.add(arm);
  }
  armGeo.dispose();

  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(armSpanX * 2 + 0.04 * S, 0.042 * S, 0.032 * S, 0.008 * S, 2, 2.5));
  const barMesh = markNamedPart(makeMesh('latch_retainer_bar', barGeo, matIron));
  barMesh.position.set(0, -L.latchArmLen, 0);
  leverOffset.add(barMesh);
  barGeo.dispose();

  const handleGeo = makeTaperedTube([
    [-0.065 * S, -L.latchArmLen, 0.012 * S],
    [-0.055 * S, -L.latchArmLen, 0.065 * S],
    [0, -L.latchArmLen, 0.075 * S],
    [0.055 * S, -L.latchArmLen, 0.065 * S],
    [0.065 * S, -L.latchArmLen, 0.012 * S]
  ], 0.011 * S, 14, 8);
  const handleMesh = markNamedPart(makeMesh('latch_pull_handle', handleGeo, matBrass));
  leverOffset.add(handleMesh);
  handleGeo.dispose();

  const lockGem = makeMesh('latch_rune_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matGlow, false);
  lockGem.position.set(0, -L.latchArmLen, 0.024 * S);
  leverOffset.add(lockGem);

  // --- Secondary Asymmetric Focal Accent: Forged Side Arena Lantern Sconce ---
  const sconceY = L.postTopY - 0.24 * S;
  const sconceX = L.postX + L.postW * 0.5;
  const lanternX = sconceX + 0.22 * S;
  const bracketGeo = makeTaperedTube([
    [sconceX - 0.02 * S, sconceY - 0.10 * S, L.beamZ],
    [sconceX + 0.08 * S, sconceY - 0.02 * S, L.beamZ],
    [sconceX + 0.16 * S, sconceY + 0.05 * S, L.beamZ],
    [lanternX, sconceY + 0.03 * S, L.beamZ]
  ], [0.016 * S, 0.014 * S, 0.012 * S, 0.011 * S], 14, 8);
  animGroup.add(markNamedPart(makeMesh('arena_lantern_bracket', bracketGeo, matIron)));
  bracketGeo.dispose();

  const lanternTopY = sconceY - 0.05 * S;
  const lanternH = 0.20 * S;
  makeStrutBetween(
    'arena_lantern_chain',
    [lanternX, sconceY + 0.03 * S, L.beamZ],
    [lanternX, lanternTopY, L.beamZ],
    0.008 * S,
    matBrass,
    { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
  );

  const lanternCapGeo = makeLatheProfile([
    [0, 0.068 * S], [0.022 * S, 0.052 * S], [0.082 * S, 0.008 * S], [0.082 * S, 0], [0, 0]
  ], 6);
  const lanternCap = markNamedPart(makeMesh('arena_lantern_cap', lanternCapGeo, matIron));
  lanternCap.position.set(lanternX, lanternTopY - 0.055 * S, L.beamZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0.008 * S], [0.068 * S, 0.032 * S], [0, 0.036 * S]
  ], 6);
  const lanternBase = makeMesh('arena_lantern_base', lanternBaseGeo, matIron);
  lanternBase.position.set(lanternX, lanternTopY - 0.055 * S - lanternH, L.beamZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = new THREE.CylinderGeometry(0.058 * S, 0.048 * S, lanternH - 0.02 * S, 6);
  const lanternGlass = makeMesh('arena_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, lanternTopY - 0.055 * S - lanternH * 0.5, L.beamZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const rFlame = 0.026 * S;
  const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rFlame, 0)));
  const flameMesh = markNamedPart(makeMesh('arena_lantern_flame', flameGeo, matGlow, false));
  flameMesh.scale.set(0.85, 1.45, 0.85);
  flameMesh.position.set(lanternX, lanternTopY - 0.055 * S - lanternH * 0.52, L.beamZ);
  animGroup.add(flameMesh);
  flameGeo.dispose();

  for (let fi = 0; fi < 4; fi++) {
    const ang = (fi * Math.PI * 0.5) + Math.PI * 0.25;
    const fx = lanternX + Math.cos(ang) * 0.062 * S;
    const fz = L.beamZ + Math.sin(ang) * 0.062 * S;
    makeStrutBetween(
      `arena_lantern_rib_${fi + 1}`,
      [fx, lanternTopY - 0.055 * S, fz],
      [fx, lanternTopY - 0.055 * S - lanternH + 0.02 * S, fz],
      0.006 * S,
      matIron,
      { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // --- Optional Structure: Heraldic Arena Crest Shield & Post Finials ---
  if (hasHeraldicCrest) {
    const shieldY = L.topRailY + L.headerH * 0.5 + 0.22 * S;
    const shieldW = 0.30 * S;
    const shieldH = 0.34 * S;

    const crestStem = makeMesh('crest_mount_stem', makeRoundedBox(0.055 * S, 0.14 * S, 0.042 * S, 0.008 * S, 1, 2.6), matIron);
    crestStem.position.set(0, L.topRailY + L.headerH * 0.5 + 0.055 * S, L.beamZ);
    animGroup.add(crestStem);

    const shieldPts = [
      [-shieldW * 0.48, shieldH * 0.46],
      [shieldW * 0.48, shieldH * 0.46],
      [shieldW * 0.46, 0.02 * S],
      [shieldW * 0.28, -shieldH * 0.28],
      [0, -shieldH * 0.50],
      [-shieldW * 0.28, -shieldH * 0.28],
      [-shieldW * 0.46, 0.02 * S]
    ];
    const shieldGeo = makeBeveledExtrude(shieldPts, 0.036 * S, 0.009 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    });
    const shieldMesh = markNamedPart(makeMesh('arena_heraldic_shield', shieldGeo, matBrass));
    shieldMesh.position.set(0, shieldY, L.beamZ + 0.025 * S);
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const matCrest = makeCanvasDecal('mat_arena_heraldry_decal', (ctx, w, h) => {
      drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
        bgColor: pal.cloth,
        primaryColor: pal.brass,
        accentColor: pal.clothAlt
      });
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.22 });
    mountSurfaceDecal('arena_heraldic_decal', shieldMesh, matCrest, [shieldW * 0.72, shieldH * 0.72], {
      face: '+z',
      offsetUV: [0, 0.02 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const strapBackGeo = makeRoundedBox(0.14 * S, 0.028 * S, 0.018 * S, 0.005 * S, 1, 2.5);
    for (const [bi, by] of [shieldY + 0.05 * S, shieldY - 0.06 * S].entries()) {
      const sb = makeMesh(`shield_back_strap_${bi + 1}`, strapBackGeo, matLeather);
      sb.position.set(0, by, L.beamZ - 0.002 * S);
      animGroup.add(sb);
    }
    strapBackGeo.dispose();

    const spireGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0.006 * S], [0.044 * S, 0.032 * S], [0.022 * S, 0.065 * S],
      [0.032 * S, 0.11 * S], [0.012 * S, 0.17 * S], [0, 0.21 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      const spire = makeMesh(`rack_post_spire_${sx > 0 ? 'l' : 'r'}`, spireGeo, matBrass);
      spire.position.set(sx * L.postX, L.postTopY + 0.002 * S, L.beamZ);
      animGroup.add(spire);
    }
    spireGeo.dispose();
  }

  // --- Tournament Jousting Lances & Forged Iron U-Cradles ---
  const cradleSpanZ = L.lanceZ - L.beamZ;
  const rCradle = 0.044 * S;
  const cradleGeo = makeTaperedTube([
    [-rCradle, 0, cradleSpanZ + 0.028 * S],
    [-rCradle, 0, cradleSpanZ - 0.012 * S],
    [-rCradle * 0.55, 0, cradleSpanZ - rCradle],
    [0, 0, 0],
    [rCradle * 0.55, 0, cradleSpanZ - rCradle],
    [rCradle, 0, cradleSpanZ - 0.012 * S],
    [rCradle, 0, cradleSpanZ + 0.028 * S]
  ], 0.011 * S, 18, 8);

  const gripGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0.006 * S], [0.042 * S, 0.045 * S], [0.028 * S, 0.08 * S],
    [0.025 * S, 0.28 * S], [0.032 * S, 0.34 * S], [0, 0.35 * S]
  ], 12);

  const vamplateGeo = makeLatheProfile([
    [0, 0], [L.rVamplate, 0.008 * S], [L.rVamplate * 0.96, 0.024 * S],
    [L.rVamplate * 0.58, 0.14 * S], [0.044 * S, 0.24 * S], [0, 0.25 * S]
  ], 14);

  const shaftLen = L.lanceH - 0.86 * S;
  const shaftGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0.01 * S], [0.036 * S, shaftLen * 0.38],
    [0.026 * S, shaftLen * 0.78], [0.018 * S, shaftLen], [0, shaftLen + 0.005 * S]
  ], 12);

  const tipGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0.012 * S], [0.026 * S, 0.045 * S],
    [0.016 * S, 0.14 * S], [0.007 * S, 0.25 * S], [0, 0.29 * S]
  ], 10);

  const bandRingGeo = new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 12);
  const pennantGeo = makeSubdividedSheet(0.28 * S, 0.11 * S, 0.006 * S, {
    segX: 6, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
    curveZ: -0.028 * S, pleatAmp: 0.010 * S, pleatCount: 2, centered: false
  });

  for (let i = 0; i < L.lanceCount; i++) {
    const frac = L.lanceCount === 1 ? 0 : (i / (L.lanceCount - 1)) - 0.5;
    const lx = frac * (L.innerSpan - L.slotStep * 0.55);

    const cradleMid = makeMesh(`lance_cradle_mid_${i + 1}`, cradleGeo, matIron);
    cradleMid.position.set(lx, L.midRailY, L.beamZ + 0.018 * S);
    animGroup.add(cradleMid);

    const cradleTop = makeMesh(`lance_cradle_top_${i + 1}`, cradleGeo, matIron);
    cradleTop.position.set(lx, L.topRailY, L.beamZ + 0.024 * S);
    animGroup.add(cradleTop);

    const lanceGrp = makeGroup(`arena_lance_${i + 1}`);
    lanceGrp.position.set(lx, L.troughFloorY, L.lanceZ);
    lanceGrp.rotation.y = (rand() - 0.5) * 0.14;
    animGroup.add(lanceGrp);

    const grip = markNamedPart(makeMesh(`lance_grip_${i + 1}`, gripGeo, matLeather));
    lanceGrp.add(grip);

    const vamplate = markNamedPart(makeMesh(`lance_vamplate_${i + 1}`, vamplateGeo, i % 2 === 0 ? matSteel : matBrass));
    vamplate.position.set(0, 0.34 * S, 0);
    lanceGrp.add(vamplate);

    const shaft = markNamedPart(makeMesh(`lance_shaft_${i + 1}`, shaftGeo, i % 2 === 0 ? matClothAlt : matWood));
    shaft.position.set(0, 0.57 * S, 0);
    lanceGrp.add(shaft);

    const ring = makeMesh(`lance_ferrule_${i + 1}`, bandRingGeo, matBrass);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, 0.57 * S + shaftLen * 0.45, 0);
    lanceGrp.add(ring);

    const tip = markNamedPart(makeMesh(`lance_tip_${i + 1}`, tipGeo, matSteel));
    tip.position.set(0, 0.57 * S + shaftLen - 0.01 * S, 0);
    lanceGrp.add(tip);

    const pennant = makeMesh(`lance_pennant_${i + 1}`, pennantGeo, i % 2 === 0 ? matCloth : matClothAlt);
    pennant.position.set(0.015 * S, 0.57 * S + shaftLen * 0.84, 0);
    pennant.rotation.set(0, -0.35 + (i % 2) * 0.25, -Math.PI * 0.5 + 0.18);
    lanceGrp.add(pennant);

    addSocket(`slot_${i + 1}`, animGroup, [lx, L.midRailY, L.lanceZ], [0, 0, 0], {
      accepts: ['weapon_melee']
    });
  }

  cradleGeo.dispose(); gripGeo.dispose(); vamplateGeo.dispose();
  shaftGeo.dispose(); tipGeo.dispose(); bandRingGeo.dispose();
  pennantGeo.dispose(); rivetGeo.dispose();

  // --- Standard Sockets & Colliders ---
  addSocket('interior_socket', animGroup, [0, L.troughFloorY + 0.04 * S, L.lanceZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topRailY + L.headerH * 0.5 + 0.025 * S, L.beamZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([troughMesh, midBeam, headerMesh], {
    name: 'col_rack_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_rack_full_bounds',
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