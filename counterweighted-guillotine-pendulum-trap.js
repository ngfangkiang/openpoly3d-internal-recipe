// Asset: counterweighted_guillotine_pendulum_trap | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy timber & stone corridor gantry with zeroed-rest swinging crescent guillotine blade,
// asymmetric side counterweight pulley rig, central brass escapement cog, and recessed arcane pressure plate.

export const meta = {
  id: 'counterweighted_guillotine_pendulum_trap',
  name: 'Counterweighted Guillotine Pendulum Trap',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_hazard', 'pressure_triggered', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'guillotine', 'pendulum', 'counterweight', 'mechanism', 'hazard', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of floor pressure plate for bait loot or status VFX triggers',
    top_stack: 'Top center of upper lintel crossbeam for braziers, skulls, or warning beacons',
    slot_1: 'Moving cutting-edge anchor on the swinging guillotine blade for slash trail VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ironbound_crypt',
      options: ['ironbound_crypt', 'gilded_inquisition', 'bloodforged_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.4,
      step: 0.1
    },
    hasCounterweightRig: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAngle: {
      type: 'number',
      group: 'state',
      default: 0.2,
      min: -1.0,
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
      label: 'Crypt Pendulum Trap',
      values: { colorway: 'ironbound_crypt', accentColor: '', frameHeight: 2.8, hasCounterweightRig: true, swingAngle: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Corridor Blade',
      values: { colorway: 'ironbound_crypt', accentColor: '', frameHeight: 2.2, hasCounterweightRig: false, swingAngle: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Inquisitor Guillotine',
      values: { colorway: 'gilded_inquisition', accentColor: '', frameHeight: 3.4, hasCounterweightRig: true, swingAngle: -0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Armed Bloodforged Trap',
      values: { colorway: 'bloodforged_obsidian', accentColor: '#FF3B6B', frameHeight: 2.9, hasCounterweightRig: true, swingAngle: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Gantry Pendulum',
      values: { colorway: 'gilded_inquisition', accentColor: '#00E5FF', frameHeight: 2.6, hasCounterweightRig: false, swingAngle: -0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_floor_spike_trap',
    'wall_mounted_lever_switch',
    'ironbound_portcullis_gate',
    'wall_mounted_dungeon_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ironbound_crypt', 'gilded_inquisition', 'bloodforged_obsidian'], 'ironbound_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameHeight = clamp(options.frameHeight, 2.2, 3.4, 2.8);
  const hasCounterweightRig = options.hasCounterweightRig !== undefined ? Boolean(options.hasCounterweightRig) : true;
  const swingAngle = clamp(options.swingAngle, -1.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameHeight, hasCounterweightRig, swingAngle, nightMode, scale: scaleVal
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
    ironbound_crypt: {
      stone: '#6D7480',
      timber: '#6E4A2D',
      iron: '#3A414C',
      blade: '#B8C4D0',
      brass: '#D4A24C',
      leather: '#5A3A22',
      rune: '#FF9E2C'
    },
    gilded_inquisition: {
      stone: '#87837A',
      timber: '#7A462B',
      iron: '#434852',
      blade: '#CBD4DE',
      brass: '#E4B852',
      leather: '#6A2E2A',
      rune: '#00E5FF'
    },
    bloodforged_obsidian: {
      stone: '#484D58',
      timber: '#4E342A',
      iron: '#2D313A',
      blade: '#9EABB8',
      brass: '#C98A42',
      leather: '#4B2326',
      rune: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ironbound_crypt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const maxSwingDeg = 30;
  const maxSwingRad = (maxSwingDeg * Math.PI) / 180;
  const swingRad = swingAngle * maxSwingRad;

  const totalH = frameHeight * S;
  const plinthW = 0.48 * S;
  const plinthH = 0.24 * S;
  const plinthD = 0.78 * S;
  const postW = 0.20 * S;
  const postD = 0.22 * S;
  const beamH = 0.24 * S;
  const beamD = 0.30 * S;
  const beamY = totalH - beamH * 0.5;
  const axleY = beamY - beamH * 0.5 - 0.12 * S;

  const bladeW = 0.78 * S;
  const bladeH = 0.34 * S;
  const bladeThick = 0.036 * S;
  const armLen = Math.max(1.20 * S, axleY - 0.42 * S);
  const bladeTipReachX = (armLen + bladeH * 0.32) * Math.sin(maxSwingRad) + (bladeW * 0.5) * Math.cos(maxSwingRad);
  const innerClearHalfW = bladeTipReachX + 0.08 * S;
  const xSpan = innerClearHalfW + postW * 0.5;

  const jibExtraX = hasCounterweightRig ? 0.56 * S : 0.24 * S;
  const beamLeftX = -(xSpan + 0.26 * S);
  const beamRightX = xSpan + jibExtraX;
  const beamW = beamRightX - beamLeftX;
  const beamCenterX = (beamLeftX + beamRightX) * 0.5;

  const cwX = xSpan + 0.38 * S;
  const cwBaseY = beamY * 0.52;
  const cwSlideY = -swingAngle * 0.26 * S;

  const plateW = Math.min(1.16 * S, innerClearHalfW * 1.15);
  const plateD = 0.68 * S;
  const plateCurbH = 0.085 * S;

  const L = strictLayout({
    S, maxSwingDeg, maxSwingRad, swingRad, totalH,
    plinthW, plinthH, plinthD, postW, postD,
    beamH, beamD, beamY, beamW, beamCenterX, beamLeftX, beamRightX,
    axleY, armLen, bladeW, bladeH, bladeThick,
    innerClearHalfW, xSpan, jibExtraX, cwX, cwBaseY, cwSlideY,
    plateW, plateD, plateCurbH, hasCounterweightRig: hasCounterweightRig ? 1 : 0
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_trap_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matTimber = makeMat('mat_trap_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
  });
  const matBlade = makeMat('mat_trap_blade', 'metal_hardware', {
    color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94, microKind: 'metal'
  });
  const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_trap_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather'
  });
  const matRune = makeMat('mat_trap_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.20,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ironbound_crypt;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_trap_stone) matByName.mat_trap_stone.color.set(p.stone);
    if (matByName.mat_trap_timber) matByName.mat_trap_timber.color.set(p.timber);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_trap_blade) matByName.mat_trap_blade.color.set(p.blade);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_leather) matByName.mat_trap_leather.color.set(p.leather);
    if (matByName.mat_trap_rune) {
      matByName.mat_trap_rune.color.set(rColor);
      setDayEmissive(matByName.mat_trap_rune, rColor, 0.20);
      setNightEmissive(matByName.mat_trap_rune, rColor, 1.45);
    }
  });

  // 1. Stone Pier Plinths & Tapered Timber Uprights
  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH * 0.55, L.plinthD, 0.024 * S, 2, smooth, 0.94));
  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.06 * S, L.plinthH * 0.52, L.plinthD - 0.06 * S, 0.020 * S, 2, smooth, 0.92));
  const postH = L.beamY - L.plinthH + 0.06 * S;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.022 * S, 2, smooth, 0.92));
  const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.045 * S, 0.10 * S, L.postD + 0.045 * S, 0.014 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = sx < 0 ? 'l' : 'r';
    const px = sx * L.xSpan;

    const pBot = markNamedPart(makeMesh(`pier_plinth_base_${tag}`, plinthBotGeo, matStone));
    pBot.position.set(px, L.plinthH * 0.275, 0);
    animGroup.add(pBot);

    const pTop = makeMesh(`pier_plinth_cap_${tag}`, plinthTopGeo, matStone);
    pTop.position.set(px, L.plinthH * 0.74, 0);
    animGroup.add(pTop);

    const post = markNamedPart(makeMesh(`gantry_post_${tag}`, postGeo, matTimber));
    post.position.set(px, L.plinthH + postH * 0.5 - 0.03 * S, 0);
    post.rotation.y = (rand() - 0.5) * 0.02;
    animGroup.add(post);

    for (const [cIdx, cy] of [L.plinthH + 0.05 * S, L.beamY - L.beamH * 0.5 - 0.08 * S].entries()) {
      const collar = makeMesh(`post_collar_${tag}_${cIdx + 1}`, postCollarGeo, matIron);
      collar.position.set(px, cy, 0);
      animGroup.add(collar);

      for (const sz of [-1, 1]) {
        const riv = makeMesh(`collar_rivet_${tag}_${cIdx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(px + sx * 0.04 * S, cy, sz * (L.postD * 0.5 + 0.026 * S));
        animGroup.add(riv);
      }
    }

    // Front and rear angled buttress braces for deep 4-view silhouette
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `post_buttress_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [px, L.plinthH + 0.02 * S, sz * (L.plinthD * 0.5 - 0.08 * S)],
        [px, L.plinthH + postH * 0.34, sz * (L.postD * 0.5 - 0.02 * S)],
        [0.055 * S, 0.045 * S],
        matTimber,
        { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
      );
      const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.06 * S, 0.09 * S, 0.010 * S, 1, 2.8));
      const clampM = makeMesh(`buttress_shoe_${tag}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matIron);
      clampM.position.set(px, L.plinthH + 0.025 * S, sz * (L.plinthD * 0.5 - 0.09 * S));
      animGroup.add(clampM);
      clampGeo.dispose();
    }
    void idx;
  }
  plinthBotGeo.dispose(); plinthTopGeo.dispose(); postGeo.dispose(); postCollarGeo.dispose();

  // 2. Top Crossbeam Lintel, Iron Gussets & Carved Front Warning Plaque
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.026 * S, 2, smooth));
  const beamMesh = markNamedPart(makeMesh('gantry_top_lintel', beamGeo, matTimber));
  beamMesh.position.set(L.beamCenterX, L.beamY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const capStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW - 0.08 * S, 0.042 * S, L.beamD + 0.024 * S, 0.010 * S, 1, 2.6));
  const capStrip = makeMesh('lintel_iron_cap', capStripGeo, matIron);
  capStrip.position.set(L.beamCenterX, L.beamY + L.beamH * 0.5 + 0.016 * S, 0);
  animGroup.add(capStrip);
  capStripGeo.dispose();

  // Corner iron knee braces under lintel
  for (const sx of [-1, 1]) {
    const px = sx * L.xSpan;
    makeStrutBetween(
      `lintel_knee_brace_${sx < 0 ? 'l' : 'r'}`,
      [px - sx * 0.04 * S, L.beamY - L.beamH * 0.5 - 0.34 * S, 0],
      [px - sx * 0.34 * S, L.beamY - L.beamH * 0.5 + 0.02 * S, 0],
      [0.036 * S, 0.036 * S],
      matIron,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // Front & back lintel forged straps + rivets
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.beamH + 0.032 * S, L.beamD + 0.032 * S, 0.012 * S, 1, 2.8));
  for (const [sIdx, sxPos] of [-L.xSpan, 0, L.xSpan].entries()) {
    const strap = makeMesh(`lintel_iron_strap_${sIdx + 1}`, strapGeo, matIron);
    strap.position.set(sxPos, L.beamY, 0);
    animGroup.add(strap);
    for (const sz of [-1, 1]) {
      const riv = makeMesh(`lintel_rivet_${sIdx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sxPos, L.beamY, sz * (L.beamD * 0.5 + 0.020 * S));
      animGroup.add(riv);
    }
  }
  strapGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_trap_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BEWARE', w * 0.5, h * 0.52, w - 48);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.25 });

  const plaqueHostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.16 * S, 0.034 * S, 0.008 * S, 1, 2.8));
  const plaqueHost = makeMesh('lintel_warning_plaque', plaqueHostGeo, matBrass);
  plaqueHost.position.set(0, L.beamY, L.beamD * 0.5 + 0.018 * S);
  animGroup.add(plaqueHost);
  plaqueHostGeo.dispose();

  mountSurfaceDecal('lintel_warning_decal', plaqueHost, matPlaqueDecal, [0.40 * S, 0.13 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Central Pillow-Block Axle Housing & Horizontal Shaft
  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, L.beamD + 0.06 * S, 0.020 * S, 2, smooth));
  const saddleMesh = markNamedPart(makeMesh('axle_bearing_saddle', saddleGeo, matIron));
  saddleMesh.position.set(0, L.axleY + 0.05 * S, 0);
  animGroup.add(saddleMesh);
  saddleGeo.dispose();

  const rAxle = 0.068 * S;
  const axleHalfZ = L.beamD * 0.5 + 0.10 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleHalfZ],
    [rAxle * 0.85, -axleHalfZ],
    [rAxle, -axleHalfZ + 0.025 * S],
    [rAxle, axleHalfZ - 0.025 * S],
    [rAxle * 0.85, axleHalfZ],
    [0, axleHalfZ]
  ], 18);
  const axleMesh = markNamedPart(makeMesh('main_axle_shaft', axleGeo, matIron));
  axleMesh.rotation.x = Math.PI * 0.5;
  axleMesh.position.set(0, L.axleY, 0);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  // Rear axle brass endcap for back-3/4 visual richness
  const rearCapGeo = new THREE.CylinderGeometry(rAxle * 1.15, rAxle * 1.15, 0.042 * S, 12);
  const rearCap = makeMesh('axle_rear_cap', rearCapGeo, matBrass);
  rearCap.rotation.x = Math.PI * 0.5;
  rearCap.position.set(0, L.axleY, -(axleHalfZ + 0.010 * S));
  animGroup.add(rearCap);
  rearCapGeo.dispose();

  // 4. Swinging Guillotine Pendulum Assembly (Zeroed Rest Pose)
  const pendulumPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.axleY, 0], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-L.maxSwingDeg, L.maxSwingDeg] },
    defaultOpenRatio: swingAngle
  }));
  const pendulumOffset = makeOffsetGroup(pendulumPivot, 'pendulum_swing_offset', { rot: [0, 0, L.swingRad] });

  // Central Brass Escapement Cogwheel (spins with pendulum axle on front face)
  const rCogOuter = 0.165 * S;
  const rCogInner = 0.125 * S;
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, rCogOuter, rCogInner, 0.48),
    0.036 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const cogMesh = markNamedPart(makeMesh('axle_escapement_cog', cogGeo, matBrass));
  cogMesh.position.set(0, 0, axleHalfZ + 0.014 * S);
  pendulumOffset.add(cogMesh);
  cogGeo.dispose();

  // Front circular brass dial gauge on the cog hub
  const dialPlateGeo = new THREE.CylinderGeometry(0.082 * S, 0.088 * S, 0.022 * S, 16);
  const dialPlate = makeMesh('axle_dial_bezel', dialPlateGeo, matIron);
  dialPlate.rotation.x = Math.PI * 0.5;
  dialPlate.position.set(0, 0, axleHalfZ + 0.036 * S);
  pendulumOffset.add(dialPlate);
  dialPlateGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_trap_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#26211C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E4B852';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.65, cy + Math.sin(a) * r * 0.65);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.90, cy + Math.sin(a) * r * 0.90);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.26, metalness: 0.35 });

  mountSurfaceDecal('axle_tension_dial_decal', dialPlate, matDialDecal, [0.14 * S, 0.14 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: pendulumOffset
  });

  // Pendulum yoke + twin forged iron A-frame arms
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.16 * S, 0.020 * S, 2, smooth));
  const yokeMesh = makeMesh('pendulum_axle_yoke', yokeGeo, matIron);
  yokeMesh.position.set(0, -0.04 * S, 0);
  pendulumOffset.add(yokeMesh);
  yokeGeo.dispose();

  const armSpreadTop = 0.085 * S;
  const armSpreadBot = 0.145 * S;
  const rShaft = 0.030 * S;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `pendulum_arm_${sx < 0 ? 'l' : 'r'}`,
      [sx * armSpreadTop, -0.08 * S, 0],
      [sx * armSpreadBot, -(L.armLen - L.bladeH * 0.22), 0],
      [rShaft, rShaft * 1.12],
      matIron,
      { embed: 0.025 * S, radialSeg: 10, parent: pendulumOffset }
    );
  }

  // Horizontal tie-rungs across the twin pendulum arms
  for (const [rIdx, frac] of [0.30, 0.62].entries()) {
    const ry = -L.armLen * frac;
    const spanX = armSpreadTop + (armSpreadBot - armSpreadTop) * frac;
    const rungGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanX * 2 + 0.07 * S, 0.056 * S, 0.085 * S, 0.010 * S, 1, 2.8));
    const rung = makeMesh(`pendulum_cross_rung_${rIdx + 1}`, rungGeo, matIron);
    rung.position.set(0, ry, 0);
    pendulumOffset.add(rung);
    rungGeo.dispose();

    for (const sz of [-1, 1]) {
      const riv = makeMesh(`rung_rivet_${rIdx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(0, ry, sz * 0.048 * S);
      pendulumOffset.add(riv);
    }
  }

  // Sculpted Crescent Guillotine Blade (beveled double-edged axe silhouette)
  const bw = L.bladeW * 0.5;
  const bh = L.bladeH;
  const bladePts = [
    [-bw * 0.44, bh * 0.48],
    [bw * 0.44, bh * 0.48],
    [bw * 0.72, bh * 0.22],
    [bw, -bh * 0.10],
    [bw * 0.74, -bh * 0.44],
    [bw * 0.34, -bh * 0.58],
    [0, -bh * 0.62],
    [-bw * 0.34, -bh * 0.58],
    [-bw * 0.74, -bh * 0.44],
    [-bw, -bh * 0.10],
    [-bw * 0.72, bh * 0.22]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThick, 0.010 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    bevelSegments: 2,
    bevelHighlight: 0.22
  }));
  const bladeMesh = markNamedPart(makeMesh('guillotine_crescent_blade', bladeGeo, matBlade));
  bladeMesh.position.set(0, -L.armLen, 0);
  pendulumOffset.add(bladeMesh);
  bladeGeo.dispose();

  // Heavy forged blade spine clamp + brass bolts
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeW * 0.58, 0.13 * S, 0.11 * S, 0.016 * S, 2, smooth, 0.92));
  const spineMesh = markNamedPart(makeMesh('blade_spine_clamp', spineGeo, matIron));
  spineMesh.position.set(0, -(L.armLen - bh * 0.36), 0);
  pendulumOffset.add(spineMesh);
  spineGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`blade_bolt_${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(sx * L.bladeW * 0.20, -(L.armLen - bh * 0.36), sz * 0.058 * S);
      pendulumOffset.add(bolt);
    }
  }

  // Standard core_pivot Energy Core Crystal inlaid in the blade spine collar
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', pendulumOffset, [0, -(L.armLen - bh * 0.14), 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  for (const sz of [-1, 1]) {
    const coreGem = makeMesh(`blade_core_gem_${sz > 0 ? 'f' : 'b'}`, coreGemGeo, matRune, false);
    coreGem.position.set(0, 0, sz * 0.036 * S);
    coreGem.scale.set(0.85, 1.25, 0.55);
    corePivot.add(coreGem);
  }
  coreGemGeo.dispose();

  // 5. Asymmetric Side Counterweight Rig (+X exterior) when hasCounterweightRig is true
  if (hasCounterweightRig) {
    // Diagonal jib support strut under the right lintel overhang
    makeStrutBetween(
      'jib_support_brace',
      [L.xSpan + L.postW * 0.5 - 0.02 * S, L.beamY - L.beamH * 0.5 - 0.42 * S, 0],
      [L.cwX + 0.04 * S, L.beamY - L.beamH * 0.5 + 0.02 * S, 0],
      [0.042 * S, 0.038 * S],
      matTimber,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );

    // Pulley sheave bracket + brass pulley wheel at outer jib tip
    const pulleyBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.22 * S, 0.16 * S, 0.014 * S, 1, 2.8));
    const pulleyBracket = makeMesh('jib_pulley_bracket', pulleyBracketGeo, matIron);
    pulleyBracket.position.set(L.cwX, L.beamY + L.beamH * 0.5 + 0.07 * S, 0);
    animGroup.add(pulleyBracket);
    pulleyBracketGeo.dispose();

    const pulleyPivot = markNamedPart(mountPivotAtLocal('pulley_pivot', animGroup, [L.cwX, L.beamY + L.beamH * 0.5 + 0.12 * S, 0], {
      role: 'pulley_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] }
    }));
    const pulleyOffset = makeOffsetGroup(pulleyPivot, 'pulley_spin_offset', { rot: [0, 0, -L.swingRad * 1.8] });

    const rPulley = 0.135 * S;
    const sheaveGeo = makeLatheProfile([
      [0, -0.040 * S],
      [rPulley, -0.040 * S],
      [rPulley, -0.022 * S],
      [rPulley * 0.78, -0.012 * S],
      [rPulley * 0.78, 0.012 * S],
      [rPulley, 0.022 * S],
      [rPulley, 0.040 * S],
      [0, 0.040 * S]
    ], 18);
    const sheaveMesh = markNamedPart(makeMesh('jib_brass_pulley', sheaveGeo, matBrass));
    sheaveMesh.rotation.x = Math.PI * 0.5;
    pulleyOffset.add(sheaveMesh);
    sheaveGeo.dispose();

    // Central upper guide drum over axle + horizontal tension cable
    const drumGeo = new THREE.CylinderGeometry(0.075 * S, 0.075 * S, 0.10 * S, 12);
    const drumMesh = makeMesh('lintel_cable_drum', drumGeo, matIron);
    drumMesh.rotation.x = Math.PI * 0.5;
    drumMesh.position.set(0, L.beamY + L.beamH * 0.5 + 0.12 * S, 0);
    animGroup.add(drumMesh);
    drumGeo.dispose();

    makeStrutBetween(
      'counterweight_top_cable',
      [0, L.beamY + L.beamH * 0.5 + 0.18 * S, 0],
      [L.cwX, L.beamY + L.beamH * 0.5 + 0.22 * S, 0],
      [0.016 * S, 0.016 * S],
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    // Stone floor buffer pad & vertical guide rails for counterweight
    const cwBufferGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.12 * S, 0.36 * S, 0.018 * S, 2, smooth, 0.94));
    const cwBuffer = makeMesh('counterweight_floor_buffer', cwBufferGeo, matStone);
    cwBuffer.position.set(L.cwX, 0.06 * S, 0);
    animGroup.add(cwBuffer);
    cwBufferGeo.dispose();

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `counterweight_guide_rail_${sz > 0 ? 'f' : 'b'}`,
        [L.cwX, 0.10 * S, sz * 0.13 * S],
        [L.cwX, L.beamY - L.beamH * 0.5 + 0.02 * S, sz * 0.13 * S],
        [0.014 * S, 0.014 * S],
        matIron,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Sliding Cast-Iron Counterweight Block (Prismatic Slide Joint)
    const cwPivot = markNamedPart(mountPivotAtLocal('counterweight_pivot', animGroup, [L.cwX, L.cwBaseY, 0], {
      role: 'counterweight_slide',
      kind: 'prismatic_slide',
      axes: ['y'],
      limitsMeters: { y: [-0.30 * S, 0.30 * S] },
      defaultOpenRatio: swingAngle
    }));
    const cwOffset = makeOffsetGroup(cwPivot, 'counterweight_slide_offset', { rot: [0, 0, 0], pos: [0, L.cwSlideY, 0] });

    const cwBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.44 * S, 0.28 * S, 0.026 * S, 2, smooth, 0.92));
    const cwBlock = markNamedPart(makeMesh('cast_iron_counterweight', cwBlockGeo, matIron));
    cwOffset.add(cwBlock);
    cwBlockGeo.dispose();

    const cwBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.305 * S, 0.065 * S, 0.305 * S, 0.012 * S, 1, 2.8));
    for (const [bIdx, by] of [-0.11 * S, 0.11 * S].entries()) {
      const band = makeMesh(`counterweight_band_${bIdx + 1}`, cwBandGeo, matBrass);
      band.position.set(0, by, 0);
      cwOffset.add(band);
    }
    cwBandGeo.dispose();

    const shackleGeo = new THREE.TorusGeometry(0.048 * S, 0.014 * S, 8, 14);
    const shackle = makeMesh('counterweight_shackle', shackleGeo, matBrass);
    shackle.position.set(0, 0.24 * S, 0);
    cwOffset.add(shackle);
    shackleGeo.dispose();

    // Vertical suspension chain/cable from pulley to counterweight shackle
    const dropTopY = L.beamY + L.beamH * 0.5 + 0.12 * S;
    const dropBotY = L.cwBaseY + L.cwSlideY + 0.24 * S;
    makeStrutBetween(
      'counterweight_drop_cable',
      [L.cwX, dropTopY, 0],
      [L.cwX, dropBotY, 0],
      [0.018 * S, 0.018 * S],
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 6. Left-Side Manual Trip / Reset Lever (-X exterior)
  const leverX = -(L.xSpan + L.postW * 0.5 + 0.025 * S);
  const leverY = L.plinthH + 0.88 * S;
  const leverBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.24 * S, 0.18 * S, 0.014 * S, 1, 2.8));
  const leverBox = makeMesh('lever_wall_housing', leverBoxGeo, matIron);
  leverBox.position.set(leverX, leverY, 0);
  animGroup.add(leverBox);
  leverBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX - 0.04 * S, leverY, 0], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: Math.abs(swingAngle)
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [Math.abs(swingAngle) * 0.52, 0, 0] });

  makeStrutBetween(
    'release_lever_arm',
    [0, 0, 0],
    [-0.08 * S, 0.34 * S, 0.12 * S],
    [0.018 * S, 0.016 * S],
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: leverOffset }
  );
  const gripGeo = new THREE.CylinderGeometry(0.026 * S, 0.024 * S, 0.13 * S, 10);
  const gripMesh = makeMesh('release_lever_grip', gripGeo, matLeather);
  gripMesh.position.set(-0.08 * S, 0.36 * S, 0.13 * S);
  gripMesh.rotation.x = 0.32;
  gripMesh.rotation.z = 0.22;
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  const leverKnob = makeMesh('release_lever_knob', new THREE.SphereGeometry(0.036 * S, 10, 8), matBrass);
  leverKnob.position.set(-0.10 * S, 0.43 * S, 0.15 * S);
  leverOffset.add(leverKnob);

  // 7. Recessed Floor Pressure Plate & Arcane Trigger Runes (Center Corridor Floor)
  const curbGeo = makeRecessedPanel(L.plateW, L.plateCurbH, L.plateD, 0.085 * S, L.plateCurbH * 0.58, 0.014 * S, { upAxis: '+y' });
  const curbMesh = markNamedPart(makeMesh('floor_trigger_curb', curbGeo, matStone));
  curbMesh.position.set(0, L.plateCurbH * 0.5, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_plate_pivot', animGroup, [0, L.plateCurbH * 0.65, 0], {
    role: 'pressure_plate',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-0.025 * S, 0] },
    defaultOpenRatio: Math.abs(swingAngle)
  }));
  const triggerOffset = makeOffsetGroup(triggerPivot, 'trigger_plate_offset', {
    rot: [0, 0, 0],
    pos: [0, -Math.abs(swingAngle) * 0.020 * S, 0]
  });

  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW - 0.19 * S, 0.048 * S, L.plateD - 0.19 * S, 0.012 * S, 1, 2.6));
  const slabMesh = markNamedPart(makeMesh('floor_pressure_plate', slabGeo, matStone));
  slabMesh.position.set(0, 0.018 * S, 0);
  triggerOffset.add(slabMesh);
  slabGeo.dispose();

  // Four localized glowing arcane rune strips on pressure plate corners
  const runeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.016 * S, 0.032 * S, 0.004 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rBar = makeMesh(`trigger_rune_${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, runeBarGeo, matRune, false);
      rBar.position.set(sx * (L.plateW * 0.28), 0.045 * S, sz * (L.plateD * 0.28));
      triggerOffset.add(rBar);
    }
  }
  runeBarGeo.dispose();

  const matSigilDecal = makeCanvasDecal('mat_trap_floor_sigil', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.42;
    ctx2d.fillStyle = '#363A42';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.62, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(cx - r * 0.55, cy);
    ctx2d.lineTo(cx + r * 0.55, cy);
    ctx2d.moveTo(cx, cy - r * 0.55);
    ctx2d.lineTo(cx, cy + r * 0.55);
    ctx2d.stroke();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.42, metalness: 0.15 });

  mountSurfaceDecal('pressure_plate_sigil', slabMesh, matSigilDecal, [0.30 * S, 0.30 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: triggerOffset
  });

  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.plateCurbH + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.beamY + L.beamH * 0.5 + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', pendulumOffset, [0, -(L.armLen + L.bladeH * 0.55), 0], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_status']
  });

  addCollider({
    name: 'col_left_pier',
    type: 'box',
    parentNode: animGroup,
    center: [-L.xSpan, L.totalH * 0.5, 0],
    halfExtents: [L.plinthW * 0.5, L.totalH * 0.5, L.plinthD * 0.5],
    layer: 'mechanism'
  });
  addCollider({
    name: 'col_right_pier',
    type: 'box',
    parentNode: animGroup,
    center: [L.xSpan + (hasCounterweightRig ? 0.18 * S : 0), L.totalH * 0.5, 0],
    halfExtents: [L.plinthW * 0.5 + (hasCounterweightRig ? 0.22 * S : 0), L.totalH * 0.5, L.plinthD * 0.5],
    layer: 'mechanism'
  });
  addCollider({
    name: 'col_top_lintel',
    type: 'box',
    parentNode: animGroup,
    center: [L.beamCenterX, L.beamY, 0],
    halfExtents: [L.beamW * 0.5, L.beamH * 0.5, L.beamD * 0.5],
    layer: 'mechanism'
  });
  addCollider({
    name: 'col_pendulum_blade',
    type: 'box',
    parentNode: pendulumOffset,
    center: [0, -L.armLen, 0],
    halfExtents: [L.bladeW * 0.5, L.bladeH * 0.55, 0.08 * S],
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