// Asset: guillotine_angled_blade | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Angled-Blade Dungeon Guillotine Trap

export const meta = {
  id: 'guillotine_angled_blade',
  name: 'Guillotine Angled Blade',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'triggerable_mechanism', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'guillotine', 'blade', 'mechanism', 'medieval', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the lower anvil catch trough for target props or arcane trigger runes',
    top_stack: 'Top center of the upper crossbeam for mounting banners, warning beacons, or small props',
    slot_1: 'Side release lever mount for attaching trigger ropes, chains, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ironbound_oak',
      options: ['ironbound_oak', 'obsidian_crypt', 'brass_inquisitor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.85,
      max: 2.90,
      step: 0.05
    },
    hasSidePulleyAndCounterweight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    dropAmount: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Ironbound Oak Guillotine',
      values: { colorway: 'ironbound_oak', accentColor: '', frameHeight: 2.35, hasSidePulleyAndCounterweight: true, dropAmount: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Blade Frame',
      values: { colorway: 'obsidian_crypt', accentColor: '', frameHeight: 1.85, hasSidePulleyAndCounterweight: false, dropAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Inquisitor Guillotine',
      values: { colorway: 'brass_inquisitor', accentColor: '', frameHeight: 2.85, hasSidePulleyAndCounterweight: true, dropAmount: 0.55, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Triggered Guillotine',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', frameHeight: 2.40, hasSidePulleyAndCounterweight: true, dropAmount: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Lightweight Brass Guillotine',
      values: { colorway: 'brass_inquisitor', accentColor: '#FF9E2C', frameHeight: 2.20, hasSidePulleyAndCounterweight: false, dropAmount: 0.40, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_floor_spike_trap',
    'wall_mounted_iron_lever',
    'ironbound_dungeon_stocks',
    'hanging_iron_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ironbound_oak', 'obsidian_crypt', 'brass_inquisitor'], 'ironbound_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameHeight = clamp(options.frameHeight, 1.85, 2.90, 2.35);
  const hasSidePulleyAndCounterweight = options.hasSidePulleyAndCounterweight !== undefined
    ? Boolean(options.hasSidePulleyAndCounterweight) : true;
  const dropAmount = clamp(options.dropAmount, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameHeight, hasSidePulleyAndCounterweight, dropAmount, nightMode, scale: scaleVal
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
    ironbound_oak:    { wood: '#8B5A32', darkWood: '#5E3B20', stone: '#737B87', iron: '#3A414A', steel: '#C2CDD8', brass: '#D4A24C', rope: '#B89A6B', rune: '#FF9E2C' },
    obsidian_crypt:   { wood: '#4C423B', darkWood: '#332C28', stone: '#525964', iron: '#2A303A', steel: '#B4C2D0', brass: '#8E99A8', rope: '#7E7466', rune: '#00E5FF' },
    brass_inquisitor: { wood: '#6E3E26', darkWood: '#482818', stone: '#7D7A74', iron: '#3D3734', steel: '#CFD8E2', brass: '#E2B24C', rope: '#C8A672', rune: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.ironbound_oak;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const baseW = 1.44 * S;
  const baseH = 0.14 * S;
  const baseD = 1.04 * S;
  const deckW = baseW - 0.12 * S;
  const deckH = 0.10 * S;
  const deckD = baseD - 0.12 * S;
  const deckTopY = baseH + deckH;
  const totalH = frameHeight * S;
  const postW = 0.14 * S;
  const postD = 0.16 * S;
  const postSpanHalf = 0.40 * S;
  const beamH = 0.18 * S;
  const beamD = 0.22 * S;
  const beamW = postSpanHalf * 2 + postW + 0.34 * S;
  const postH = totalH - deckTopY - beamH;
  const beamCenterY = deckTopY + postH + beamH * 0.5;
  const beamTopY = deckTopY + postH + beamH;

  const catchW = postSpanHalf * 2 - postW - 0.04 * S;
  const catchH = 0.26 * S;
  const catchD = 0.24 * S;
  const catchTopY = deckTopY + catchH;

  const bladeW = postSpanHalf * 2 - postW - 0.05 * S;
  const bladeShortH = 0.17 * S;
  const bladeLongH = 0.46 * S;
  const bladeThick = 0.028 * S;
  const weightBarH = 0.13 * S;
  const weightBarD = 0.095 * S;
  const bladeTopY = beamCenterY - beamH * 0.5 - weightBarH - 0.05 * S;
  const bladeBottomY = catchTopY + bladeLongH - 0.04 * S;
  const bladeTravel = Math.max(0.28 * S, bladeTopY - bladeBottomY);
  const currentBladeY = bladeTopY - dropAmount * bladeTravel;

  const pulleyCenterY = beamTopY + 0.11 * S;
  const rPulley = 0.095 * S;
  const leverY = deckTopY + Math.min(postH * 0.46, 0.88 * S);
  const sidePulleyX = -(postSpanHalf + postW * 0.5 + 0.20 * S);
  const rWeight = 0.095 * S;
  const weightH = 0.28 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, deckW, deckH, deckD, deckTopY,
    totalH, postW, postD, postSpanHalf, postH,
    beamW, beamH, beamD, beamCenterY, beamTopY,
    catchW, catchH, catchD, catchTopY,
    bladeW, bladeShortH, bladeLongH, bladeThick, weightBarH, weightBarD,
    bladeTopY, bladeBottomY, bladeTravel, currentBladeY,
    pulleyCenterY, rPulley, leverY, sidePulleyX, rWeight, weightH,
    hasSidePulleyAndCounterweight
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.5;
  const matWood = makeMat('mat_guillotine_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_guillotine_dark_wood', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matStone = makeMat('mat_guillotine_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_guillotine_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBladeSteel = makeMat('mat_guillotine_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_guillotine_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_guillotine_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matRuneGlow = makeMat('mat_guillotine_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ironbound_oak;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_guillotine_wood) matByName.mat_guillotine_wood.color.set(p.wood);
    if (matByName.mat_guillotine_dark_wood) matByName.mat_guillotine_dark_wood.color.set(p.darkWood);
    if (matByName.mat_guillotine_stone) matByName.mat_guillotine_stone.color.set(p.stone);
    if (matByName.mat_guillotine_iron) matByName.mat_guillotine_iron.color.set(p.iron);
    if (matByName.mat_guillotine_steel) matByName.mat_guillotine_steel.color.set(p.steel);
    if (matByName.mat_guillotine_brass) matByName.mat_guillotine_brass.color.set(p.brass);
    if (matByName.mat_guillotine_rope) matByName.mat_guillotine_rope.color.set(p.rope);
    if (matByName.mat_guillotine_rune) {
      matByName.mat_guillotine_rune.color.set(gHex);
      setDayEmissive(matByName.mat_guillotine_rune, gHex, 0.22);
      setNightEmissive(matByName.mat_guillotine_rune, gHex, 1.45);
    }
  });

  // 1. Stepped Stone & Timber Plinth Base
  const stonePlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, 2, smoothVal, 0.95));
  const stonePlinth = markNamedPart(makeMesh('plinth_stone_base', stonePlinthGeo, matStone));
  stonePlinth.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(stonePlinth);
  stonePlinthGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.016 * S, 2, smoothVal, 0.97));
  const deckMesh = markNamedPart(makeMesh('plinth_timber_deck', deckGeo, matDarkWood));
  deckMesh.position.set(0, L.baseH + L.deckH * 0.5 - 0.008 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.08 * S, 0.18 * S, 0.014 * S, 2, smoothVal, 0.94));
  const frontStep = makeMesh('plinth_front_step', stepGeo, matStone);
  frontStep.position.set(0, 0.04 * S, L.baseD * 0.5 + 0.065 * S);
  animGroup.add(frontStep);
  stepGeo.dispose();

  const cornerShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.deckH + 0.018 * S, 0.11 * S, 0.012 * S, 1, 3.0));
  const rRivet = 0.014 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`plinth_corner_shoe_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerShoeGeo, matIron);
      shoe.position.set(sx * (L.deckW * 0.5 - 0.042 * S), L.baseH + L.deckH * 0.5, sz * (L.deckD * 0.5 - 0.042 * S));
      animGroup.add(shoe);

      const bolt = makeMesh(`plinth_corner_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.deckW * 0.5 - 0.042 * S), L.deckTopY + 0.006 * S, sz * (L.deckD * 0.5 - 0.042 * S));
      animGroup.add(bolt);
    }
  }
  cornerShoeGeo.dispose();

  const matWarningDecal = makeCanvasDecal('mat_guillotine_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8B84B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRAP ZONE', w * 0.5, h * 0.5, w - 40);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.20 });
  mountSurfaceDecal('plinth_warning_plate', deckMesh, matWarningDecal, [0.34 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Twin Upright Guide Posts, Steel Channels & Diagonal Buttresses
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH + 0.04 * S, L.postD, 0.016 * S, 2, smoothVal));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.postH - 0.06 * S, 0.075 * S, 0.006 * S, 1, 3.0));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032 * S, 0.075 * S, L.postD + 0.032 * S, 0.010 * S, 1, 3.0));
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.06 * S, 0.05 * S, L.postD + 0.06 * S, 0.010 * S, 1, 3.0));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postSpanHalf;

    const post = markNamedPart(makeMesh(`upright_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.deckTopY + L.postH * 0.5, 0);
    animGroup.add(post);

    const rail = makeMesh(`guide_rail_${tag}`, railGeo, matIron);
    rail.position.set(px - sx * (L.postW * 0.5 + 0.008 * S), L.deckTopY + L.postH * 0.5, 0);
    animGroup.add(rail);

    const basePlate = makeMesh(`post_base_plate_${tag}`, basePlateGeo, matIron);
    basePlate.position.set(px, L.deckTopY + 0.02 * S, 0);
    animGroup.add(basePlate);

    for (const [ci, cyFrac] of [[1, 0.36], [2, 0.88]]) {
      const collar = makeMesh(`post_collar_${tag}_${ci}`, collarGeo, matIron);
      collar.position.set(px, L.deckTopY + L.postH * cyFrac, 0);
      animGroup.add(collar);

      for (const sz of [-1, 1]) {
        const rv = makeMesh(`post_rivet_${tag}_${ci}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(px, L.deckTopY + L.postH * cyFrac, sz * (L.postD * 0.5 + 0.020 * S));
        animGroup.add(rv);
      }
    }

    // Diagonal front & rear timber buttress braces
    for (const sz of [-1, 1]) {
      const bTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
      const pBot = [px + sx * 0.14 * S, L.deckTopY + 0.01 * S, sz * (L.deckD * 0.5 - 0.11 * S)];
      const pTop = [px, L.deckTopY + L.postH * 0.36, sz * (L.postD * 0.35)];
      const brace = makeStrutBetween(`buttress_brace_${bTag}`, pBot, pTop, [0.044 * S, 0.038 * S], matDarkWood, {
        embed: 0.022 * S, radialSeg: 8, parent: animGroup
      });
      brace.name = `buttress_brace_${bTag}`;
    }
  }
  postGeo.dispose(); railGeo.dispose(); collarGeo.dispose(); basePlateGeo.dispose();

  // Rear structural tie-bar and iron X-bracing for back_34 visual interest
  const rearTieY = L.deckTopY + L.postH * 0.62;
  const rearTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSpanHalf * 2 + L.postW * 0.4, 0.075 * S, 0.055 * S, 0.008 * S, 1, 3.0));
  const rearTie = makeMesh('rear_tie_beam', rearTieGeo, matDarkWood);
  rearTie.position.set(0, rearTieY, -(L.postD * 0.5 + 0.016 * S));
  animGroup.add(rearTie);
  rearTieGeo.dispose();

  makeStrutBetween('rear_cross_rod_a',
    [-L.postSpanHalf, L.deckTopY + L.postH * 0.36, -(L.postD * 0.5 + 0.018 * S)],
    [L.postSpanHalf, rearTieY, -(L.postD * 0.5 + 0.018 * S)],
    0.013 * S, matIron, { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
  );
  makeStrutBetween('rear_cross_rod_b',
    [L.postSpanHalf, L.deckTopY + L.postH * 0.36, -(L.postD * 0.5 + 0.018 * S)],
    [-L.postSpanHalf, rearTieY, -(L.postD * 0.5 + 0.018 * S)],
    0.013 * S, matIron, { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
  );

  // 3. Upper Crossbeam Crown & Top Pulley Assembly
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.020 * S, 2, smoothVal, 0.96));
  const topBeam = markNamedPart(makeMesh('top_crossbeam', beamGeo, matWood));
  topBeam.position.set(0, L.beamCenterY, 0);
  animGroup.add(topBeam);
  beamGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW - 0.06 * S, 0.042 * S, L.beamD - 0.03 * S, 0.010 * S, 1, 3.0));
  const topCap = makeMesh('top_iron_cap', capGeo, matIron);
  topCap.position.set(0, L.beamTopY + 0.014 * S, 0);
  animGroup.add(topCap);
  capGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.beamH + 0.022 * S, L.beamD + 0.022 * S, 0.010 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const endCap = makeMesh(`beam_end_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matIron);
    endCap.position.set(sx * (L.beamW * 0.5 - 0.04 * S), L.beamCenterY, 0);
    animGroup.add(endCap);
  }
  endCapGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.024 * S, 0.008 * S, 1, 3.0));
  for (const sz of [-1, 1]) {
    const cheek = makeMesh(`pulley_top_cheek_${sz > 0 ? 'f' : 'b'}`, cheekGeo, matIron);
    cheek.position.set(0, L.beamTopY + 0.075 * S, sz * 0.042 * S);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const pulleyTopPivot = markNamedPart(mountPivotAtLocal('pulley_top_pivot', animGroup, [0, L.pulleyCenterY, 0], {
    role: 'pulley_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const pulleyWheelGeo = makeLatheProfile([
    [0, -0.026 * S], [L.rPulley, -0.026 * S], [L.rPulley * 0.80, -0.010 * S],
    [L.rPulley * 0.80, 0.010 * S], [L.rPulley, 0.026 * S], [0, 0.026 * S]
  ], 18);
  pulleyWheelGeo.rotateX(Math.PI / 2);
  const pulleyTopWheel = makeMesh('pulley_top_wheel', pulleyWheelGeo, matBrass);
  pulleyTopPivot.add(pulleyTopWheel);

  const pulleyAxleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.12 * S, 8);
  pulleyAxleGeo.rotateX(Math.PI / 2);
  const pulleyTopAxle = makeMesh('pulley_top_axle', pulleyAxleGeo, matIron);
  pulleyTopPivot.add(pulleyTopAxle);

  // 4. Lower Anvil / Yoke Catch Block (Hollow Trough for Blade Seating)
  const catchGeo = makeRecessedPanel(L.catchW, L.catchH, L.catchD, 0.048 * S, L.catchH * 0.42, 0.014 * S, { upAxis: '+y' });
  const catchMesh = markNamedPart(makeMesh('anvil_catch_block', catchGeo, matDarkWood));
  catchMesh.position.set(0, L.deckTopY + L.catchH * 0.5 - 0.008 * S, 0);
  animGroup.add(catchMesh);
  catchGeo.dispose();

  const yokeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.catchW + 0.024 * S, 0.052 * S, L.catchD + 0.024 * S, 0.008 * S, 1, 3.0));
  const yokeCollar = makeMesh('anvil_iron_collar', yokeCollarGeo, matIron);
  yokeCollar.position.set(0, L.deckTopY + L.catchH * 0.36, 0);
  animGroup.add(yokeCollar);
  yokeCollarGeo.dispose();

  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const anvilRuneGem = markNamedPart(makeMesh('anvil_trigger_rune', runeGemGeo, matRuneGlow, false));
  anvilRuneGem.position.set(0, L.deckTopY + L.catchH * 0.56, L.catchD * 0.5 + 0.014 * S);
  animGroup.add(anvilRuneGem);

  // 5. HERO: Angled Guillotine Blade & Weighted Iron Carriage (Prismatic Slide)
  const bladeCarriagePivot = markNamedPart(mountPivotAtLocal('blade_carriage_pivot', animGroup, [0, L.bladeTopY, 0], {
    role: 'blade_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-L.bladeTravel, 0] },
    slideAxis: [0, -1, 0],
    defaultOpenRatio: dropAmount
  }));
  const bladeOffset = makeOffsetGroup(bladeCarriagePivot, 'blade_drop_offset', {
    rot: [0, 0, 0],
    pos: [0, -dropAmount * L.bladeTravel, 0]
  });

  // Sculpted 38-degree angled forged-steel blade
  const bHalfW = L.bladeW * 0.5;
  const bladePts = [
    [-bHalfW, 0.02 * S],
    [bHalfW, 0.02 * S],
    [bHalfW, -L.bladeLongH],
    [-bHalfW, -L.bladeShortH]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThick, 0.008 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2, bevelHighlight: 0.16
  }));
  const bladeMesh = markNamedPart(makeMesh('guillotine_angled_blade', bladeGeo, matBladeSteel));
  bladeOffset.add(bladeMesh);
  bladeGeo.dispose();

  // Honed cutting-edge bevel accent strip along the diagonal blade edge
  const edgeMidA = [-bHalfW + 0.015 * S, -L.bladeShortH + 0.012 * S, 0];
  const edgeMidB = [bHalfW - 0.015 * S, -L.bladeLongH + 0.012 * S, 0];
  makeStrutBetween('blade_honed_edge_rib', edgeMidA, edgeMidB, 0.009 * S, matBladeSteel, {
    embed: 0.006 * S, radialSeg: 6, parent: bladeOffset
  });

  // Heavy cast-iron ballast weight head clamping top of blade
  const weightHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeW + 0.03 * S, L.weightBarH, L.weightBarD, 0.014 * S, 2, smoothVal, 0.94));
  const weightHead = markNamedPart(makeMesh('blade_ballast_head', weightHeadGeo, matIron));
  weightHead.position.set(0, L.weightBarH * 0.5 - 0.01 * S, 0);
  bladeOffset.add(weightHead);
  weightHeadGeo.dispose();

  // Oversized brass clamp bolts along front & back of ballast head
  const boltPosX = [-L.bladeW * 0.34, -L.bladeW * 0.14, L.bladeW * 0.14, L.bladeW * 0.34];
  for (const [bi, bx] of boltPosX.entries()) {
    for (const sz of [-1, 1]) {
      const bBolt = makeMesh(`blade_bolt_${bi}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bBolt.position.set(bx, L.weightBarH * 0.45, sz * (L.weightBarD * 0.5 + 0.004 * S));
      bladeOffset.add(bBolt);
    }
  }

  // Twin side guide shoes bridging blade ballast head to the upright rails
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.weightBarH + 0.04 * S, L.weightBarD + 0.036 * S, 0.008 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const gShoe = makeMesh(`blade_guide_shoe_${sx > 0 ? 'l' : 'r'}`, shoeGeo, matIron);
    gShoe.position.set(sx * (L.bladeW * 0.5 + 0.012 * S), L.weightBarH * 0.5, 0);
    bladeOffset.add(gShoe);
  }
  shoeGeo.dispose();

  // Lifting shackle ring & front arcane lock crystal on ballast head
  const shackleRing = makeMesh('blade_hoist_shackle', new THREE.TorusGeometry(0.038 * S, 0.011 * S, 8, 14), matBrass);
  shackleRing.position.set(0, L.weightBarH + 0.022 * S, 0);
  bladeOffset.add(shackleRing);

  const bladeLockGem = makeMesh('blade_lock_gem', runeGemGeo, matRuneGlow, false);
  bladeLockGem.scale.set(0.75, 0.75, 0.75);
  bladeLockGem.position.set(0, L.weightBarH * 0.5, L.weightBarD * 0.5 + 0.014 * S);
  bladeOffset.add(bladeLockGem);

  // Vertical hoist rope connecting top pulley down to the blade carriage shackle
  const shackleWorldY = L.currentBladeY + L.weightBarH + 0.022 * S;
  makeStrutBetween('hoist_rope_vertical',
    [0, L.pulleyCenterY, 0],
    [0, shackleWorldY, 0],
    0.012 * S, matRope, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );

  // 6. Side Release Lever Mechanism (Left +X Upright)
  const leverX = L.postSpanHalf + L.postW * 0.5 + 0.032 * S;
  const leverBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.16 * S, 0.12 * S, 0.010 * S, 1, 3.0));
  const leverHousing = markNamedPart(makeMesh('release_lever_housing', leverBoxGeo, matIron));
  leverHousing.position.set(leverX - 0.012 * S, L.leverY, 0.01 * S);
  animGroup.add(leverHousing);
  leverBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX + 0.024 * S, L.leverY, 0.01 * S], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 48] },
    defaultOpenRatio: dropAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', {
    rot: [(dropAmount - 0.5) * 1.15, 0, 0]
  });

  makeStrutBetween('lever_arm_rod', [0, 0, 0], [0.02 * S, 0.30 * S, 0.06 * S], 0.015 * S, matIron, {
    embed: 0.012 * S, radialSeg: 8, parent: leverOffset
  });
  const handleGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0.008 * S], [0.030 * S, 0.055 * S], [0.026 * S, 0.11 * S], [0, 0.12 * S]
  ], 12);
  const leverHandle = makeMesh('lever_brass_grip', handleGeo, matBrass);
  leverHandle.position.set(0.02 * S, 0.28 * S, 0.055 * S);
  leverHandle.rotation.x = 0.20;
  leverOffset.add(leverHandle);
  handleGeo.dispose();

  const leverGem = makeMesh('lever_indicator_gem', runeGemGeo, matRuneGlow, false);
  leverGem.scale.set(0.65, 0.65, 0.65);
  leverGem.position.set(0.02 * S, 0.405 * S, 0.080 * S);
  leverOffset.add(leverGem);

  // 7. Conditional Structure: Side Pulley, Counterweight Block & Asymmetric Warning Lantern
  if (L.hasSidePulleyAndCounterweight) {
    const sideArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.065 * S, 0.095 * S, 0.008 * S, 1, 3.0));
    const sideBracket = makeMesh('side_pulley_bracket', sideArmGeo, matIron);
    sideBracket.position.set(L.sidePulleyX + 0.10 * S, L.beamTopY + 0.03 * S, 0);
    animGroup.add(sideBracket);
    sideArmGeo.dispose();

    const pulleySidePivot = markNamedPart(mountPivotAtLocal('pulley_side_pivot', animGroup, [L.sidePulleyX, L.pulleyCenterY, 0], {
      role: 'pulley_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] }
    }));
    const pulleySideWheel = makeMesh('pulley_side_wheel', pulleyWheelGeo, matBrass);
    pulleySidePivot.add(pulleySideWheel);
    const pulleySideAxle = makeMesh('pulley_side_axle', pulleyAxleGeo, matIron);
    pulleySidePivot.add(pulleySideAxle);

    // Horizontal top rope from center pulley to side pulley
    makeStrutBetween('hoist_rope_horizontal',
      [0, L.pulleyCenterY + L.rPulley * 0.72, 0],
      [L.sidePulleyX, L.pulleyCenterY + L.rPulley * 0.72, 0],
      0.011 * S, matRope, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    // Counterweight rises as blade drops
    const cwMinY = L.deckTopY + L.weightH * 0.5 + 0.05 * S;
    const cwMaxY = L.beamCenterY - L.beamH * 0.5 - L.weightH * 0.65;
    const cwY = cwMinY + dropAmount * Math.max(0.22 * S, cwMaxY - cwMinY);

    const cwGeo = makeLatheProfile([
      [0, -L.weightH * 0.5], [L.rWeight, -L.weightH * 0.5], [L.rWeight * 1.06, -L.weightH * 0.35],
      [L.rWeight * 1.06, L.weightH * 0.35], [L.rWeight * 0.75, L.weightH * 0.5], [0, L.weightH * 0.5]
    ], 10);
    const cwMesh = markNamedPart(makeMesh('iron_counterweight', cwGeo, matIron));
    cwMesh.position.set(L.sidePulleyX, cwY, 0);
    animGroup.add(cwMesh);
    cwGeo.dispose();

    const cwPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.045 * S, 0.24 * S, 0.008 * S, 1, 3.0));
    const cwPad = makeMesh('counterweight_floor_pad', cwPadGeo, matStone);
    cwPad.position.set(L.sidePulleyX, L.baseH + 0.022 * S, 0);
    animGroup.add(cwPad);
    cwPadGeo.dispose();

    makeStrutBetween('counterweight_rope_vertical',
      [L.sidePulleyX, L.pulleyCenterY, 0],
      [L.sidePulleyX, cwY + L.weightH * 0.45, 0],
      0.011 * S, matRope, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );

    // Asymmetric side cage lantern on +X upright for silhouette & night ambiance
    const lanternY = L.beamCenterY - L.beamH * 0.5 - 0.14 * S;
    const lanternX = L.postSpanHalf + L.postW * 0.5 + 0.16 * S;
    makeStrutBetween('lantern_bracket_arm',
      [L.postSpanHalf + L.postW * 0.4, lanternY + 0.10 * S, 0],
      [lanternX, lanternY + 0.10 * S, 0],
      0.014 * S, matIron, { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );
    const lanternCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.11 * S, 0.008 * S, 1, 3.0));
    const lanternCap = makeMesh('side_lantern_cap', lanternCapGeo, matIron);
    lanternCap.position.set(lanternX, lanternY + 0.065 * S, 0);
    animGroup.add(lanternCap);
    const lanternBase = makeMesh('side_lantern_base', lanternCapGeo, matIron);
    lanternBase.position.set(lanternX, lanternY - 0.065 * S, 0);
    animGroup.add(lanternBase);
    lanternCapGeo.dispose();

    const rLantern = 0.038 * S;
    const lanternCore = markNamedPart(makeMesh('side_lantern_core', new THREE.CylinderGeometry(rLantern, rLantern * 0.85, 0.105 * S, 8), matRuneGlow, false));
    lanternCore.position.set(lanternX, lanternY, 0);
    animGroup.add(lanternCore);
  }

  pulleyWheelGeo.dispose();
  pulleyAxleGeo.dispose();
  rivetGeo.dispose();
  runeGemGeo.dispose();

  // Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.catchTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.beamTopY + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', leverOffset, [0.02 * S, 0.34 * S, 0.07 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([stonePlinth, deckMesh, frontStep], {
    name: 'col_guillotine_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([topBeam, catchMesh], {
    name: 'col_guillotine_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([bladeMesh, weightHead], {
    name: 'col_guillotine_blade',
    type: 'box',
    parentNode: bladeOffset,
    layer: 'mechanism'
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