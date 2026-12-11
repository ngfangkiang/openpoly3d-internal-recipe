// Asset: drawbridge_counterweight | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Medieval gatehouse drawbridge counterweight gantry with ratchet drum, sliding stone ballast & brake lever.

export const meta = {
  id: 'drawbridge_counterweight',
  name: 'Drawbridge Counterweight',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'interactive_mechanism', 'counterweight_hoist', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'castle', 'drawbridge', 'counterweight', 'mechanism', 'hoist', 'trap'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Top shackle bay of the counterweight ballast block for extra weights or rune charms',
    top_stack: 'Center of the upper timber crossbeam for stacking banners, lanterns, or small props',
    wall_mount: 'Front fairlead anchor point where the outgoing drawbridge haul chain connects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fortress_oak',
      options: ['fortress_oak', 'iron_keep', 'royal_citadel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.20,
      min: 1.80,
      max: 2.60,
      step: 0.10
    },
    hasWatchLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    liftAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Fortress Oak Hoist',
      values: { colorway: 'fortress_oak', accentColor: '', frameHeight: 2.20, hasWatchLantern: true, liftAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Keep Winch',
      values: { colorway: 'iron_keep', accentColor: '', frameHeight: 1.80, hasWatchLantern: false, liftAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Citadel Hoist',
      values: { colorway: 'royal_citadel', accentColor: '', frameHeight: 2.60, hasWatchLantern: true, liftAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Gatehouse',
      values: { colorway: 'iron_keep', accentColor: '#FF9E2C', frameHeight: 2.30, hasWatchLantern: true, liftAmount: 0.60, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Raised Bare Ballast',
      values: { colorway: 'royal_citadel', accentColor: '#00E5FF', frameHeight: 2.10, hasWatchLantern: false, liftAmount: 0.90, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'castle_portcullis_winch',
    'fortress_drawbridge_deck',
    'iron_gatehouse_lever',
    'medieval_wall_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fortress_oak', 'iron_keep', 'royal_citadel'], 'fortress_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameHeight = clamp(options.frameHeight, 1.80, 2.60, 2.20);
  const hasWatchLantern = options.hasWatchLantern !== undefined ? Boolean(options.hasWatchLantern) : true;
  const liftAmount = clamp(options.liftAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameHeight, hasWatchLantern, liftAmount, nightMode, scale: S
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
    fortress_oak: {
      timber: '#8A5A32', stone: '#78808C', ballast: '#646C78',
      iron: '#3A414A', brass: '#D4A24C', grip: '#B83844', glow: '#FF9E2C'
    },
    iron_keep: {
      timber: '#5C4432', stone: '#58606B', ballast: '#454C56',
      iron: '#2C323B', brass: '#9AA6B5', grip: '#C45A2C', glow: '#00E5FF'
    },
    royal_citadel: {
      timber: '#6E4326', stone: '#8D8980', ballast: '#747068',
      iron: '#343B46', brass: '#E2B44F', grip: '#2F6FD6', glow: '#FFB84D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.fortress_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const frameH = frameHeight * S;
  const plinthW = 1.32 * S;
  const plinthH = 0.16 * S;
  const plinthD = 0.96 * S;
  const postX = 0.46 * S;
  const postW = 0.14 * S;
  const postD = 0.16 * S;
  const beamY = frameH - 0.11 * S;
  const beamW = plinthW + 0.14 * S;
  const beamH = 0.15 * S;
  const beamD = 0.20 * S;
  const sheaveY = beamY - 0.19 * S;
  const rSheave = 0.19 * S;
  const rCog = 0.22 * S;
  const rAxle = 0.042 * S;
  const weightW = 0.56 * S;
  const weightH = 0.46 * S;
  const weightD = 0.44 * S;
  const bumperTopY = plinthH + 0.055 * S;
  const weightMinY = bumperTopY + weightH * 0.5;
  const weightMaxY = sheaveY - rSheave - 0.14 * S - weightH * 0.5;
  const weightMidY = (weightMinY + weightMaxY) * 0.5;
  const slideRange = Math.max(0.14 * S, (weightMaxY - weightMinY) * 0.5);
  const slideY = (liftAmount * 2.0 - 1.0) * slideRange;
  const shackleTopY = weightMidY + slideY + weightH * 0.5 + 0.11 * S;
  const leverY = plinthH + 0.72 * S;
  const leverAng = -0.62 + liftAmount * 1.15;
  const fairleadY = plinthH + 0.52 * S;
  const fairleadZ = plinthD * 0.44;

  const L = strictLayout({
    S, frameH, plinthW, plinthH, plinthD, postX, postW, postD,
    beamY, beamW, beamH, beamD, sheaveY, rSheave, rCog, rAxle,
    weightW, weightH, weightD, bumperTopY, weightMinY, weightMaxY,
    weightMidY, slideRange, slideY, shackleTopY, leverY, leverAng,
    fairleadY, fairleadZ, smooth: roleProfile.smoothness || 2.35
  });

  const matTimber = makeMat('mat_cw_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
  const matStone = makeMat('mat_cw_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
  const matBallast = makeMat('mat_cw_ballast', 'stone_mineral', { color: pal.ballast, roughness: 0.86, metalness: 0.04 });
  const matIron = makeMat('mat_cw_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86 });
  const matDrum = makeMat('mat_cw_drum', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y' });
  const matCog = makeMat('mat_cw_cog', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
  const matBrass = makeMat('mat_cw_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matGrip = makeMat('mat_cw_grip', 'cloth_accent', { color: pal.grip, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
  const matGlass = makeMat('mat_cw_glass', 'glass_clear', {
    color: '#9FD8F5', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_cw_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fortress_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cw_timber) matByName.mat_cw_timber.color.set(p.timber);
    if (matByName.mat_cw_stone) matByName.mat_cw_stone.color.set(p.stone);
    if (matByName.mat_cw_ballast) matByName.mat_cw_ballast.color.set(p.ballast);
    if (matByName.mat_cw_iron) matByName.mat_cw_iron.color.set(p.iron);
    if (matByName.mat_cw_drum) matByName.mat_cw_drum.color.set(p.iron);
    if (matByName.mat_cw_cog) matByName.mat_cw_cog.color.set(p.brass);
    if (matByName.mat_cw_brass) matByName.mat_cw_brass.color.set(p.brass);
    if (matByName.mat_cw_grip) matByName.mat_cw_grip.color.set(p.grip);
    if (matByName.mat_cw_glow) {
      matByName.mat_cw_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cw_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_cw_glow, gHex, 1.55);
    }
  });

  // --- 1. Stepped Stone Plinth & Impact Cradle ---
  const plinthBaseGeo = makeRoundedBox(L.plinthW, L.plinthH * 0.62, L.plinthD, 0.022 * S, 2, L.smooth);
  const plinthBase = markNamedPart(makeMesh('cw_plinth_base', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.plinthH * 0.31, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthCapGeo = makeRecessedPanel(L.plinthW - 0.06 * S, L.plinthH * 0.44, L.plinthD - 0.06 * S, 0.14 * S, 0.036 * S, 0.014 * S, { upAxis: '+y' });
  const plinthCap = markNamedPart(makeMesh('cw_plinth_cap', plinthCapGeo, matStone));
  plinthCap.position.set(0, L.plinthH * 0.60 + L.plinthH * 0.22, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.weightW + 0.08 * S, 0.056 * S, 0.095 * S, 0.012 * S, 1, 2.5));
  for (const [bi, bz] of [[1, -0.14 * S], [2, 0.14 * S]]) {
    const bumper = makeMesh(`cw_bumper_beam_${bi}`, bumperGeo, matTimber);
    bumper.position.set(0, L.plinthH + 0.028 * S, bz);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const anchorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const plate = makeMesh(`cw_anchor_plate_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorPlateGeo, matIron);
      plate.position.set(sx * (L.plinthW * 0.42), L.plinthH + 0.008 * S, sz * (L.plinthD * 0.38));
      animGroup.add(plate);
      const bolt = makeMesh(`cw_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.42), L.plinthH + 0.024 * S, sz * (L.plinthD * 0.38));
      animGroup.add(bolt);
    }
  }
  anchorPlateGeo.dispose();

  // --- 2. Timber Gantry Trestle, Knee Braces & Crossbeam ---
  const postH = L.beamY - L.plinthH + 0.04 * S;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.018 * S, 2, L.smooth));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036 * S, 0.13 * S, L.postD + 0.036 * S, 0.014 * S, 1, 2.7));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026 * S, 0.055 * S, L.postD + 0.026 * S, 0.010 * S, 1, 2.8));
  const pillowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.14 * S, 0.15 * S, 0.014 * S, 1, 2.6));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.postX;

    const post = markNamedPart(makeMesh(`cw_upright_post_${tag}`, postGeo, matTimber));
    post.position.set(px, L.plinthH + postH * 0.5 - 0.015 * S, 0);
    animGroup.add(post);

    const shoe = makeMesh(`cw_post_shoe_${tag}`, shoeGeo, matIron);
    shoe.position.set(px, L.plinthH + 0.062 * S, 0);
    animGroup.add(shoe);

    for (const [ci, cy] of [[1, L.plinthH + postH * 0.44], [2, L.beamY - 0.16 * S]]) {
      const collar = makeMesh(`cw_post_collar_${tag}_${ci}`, collarGeo, matIron);
      collar.position.set(px, cy, 0);
      animGroup.add(collar);
      const rvt = makeMesh(`cw_collar_rivet_${tag}_${ci}`, rivetGeo, matBrass);
      rvt.position.set(px, cy, L.postD * 0.5 + 0.016 * S);
      animGroup.add(rvt);
    }

    const pillow = makeMesh(`cw_bearing_block_${tag}`, pillowGeo, matIron);
    pillow.position.set(px - sgn * (L.postW * 0.5 + 0.022 * S), L.sheaveY, 0);
    animGroup.add(pillow);

    // Front & rear diagonal timber knee-braces
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `cw_knee_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [px, L.plinthH + 0.04 * S, sz * (L.plinthD * 0.36)],
        [px, L.plinthH + 0.56 * S, sz * 0.02 * S],
        0.046 * S, matTimber, { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
      );
    }
    // Upper corner corbel brace into overhead crossbeam
    makeStrutBetween(
      `cw_upper_corbel_${tag}`,
      [px - sgn * 0.02 * S, L.beamY - 0.36 * S, 0],
      [px - sgn * 0.24 * S, L.beamY - 0.02 * S, 0],
      0.042 * S, matTimber, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
  }
  postGeo.dispose(); shoeGeo.dispose(); collarGeo.dispose(); pillowGeo.dispose();

  // Rear structural tie-beam & X-bracing for rich back_34 silhouette
  const rearTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2.0 + 0.04 * S, 0.095 * S, 0.085 * S, 0.014 * S, 1, 2.5));
  const rearTie = markNamedPart(makeMesh('cw_rear_tie_beam', rearTieGeo, matTimber));
  rearTie.position.set(0, L.plinthH + 0.62 * S, -L.postD * 0.5 - 0.035 * S);
  animGroup.add(rearTie);
  rearTieGeo.dispose();

  makeStrutBetween('cw_rear_xbrace_1', [-L.postX + 0.03 * S, L.plinthH + 0.14 * S, -L.postD * 0.5 - 0.02 * S], [L.postX - 0.03 * S, L.plinthH + 0.62 * S, -L.postD * 0.5 - 0.02 * S], 0.024 * S, matIron, { embed: 0.02 * S, radialSeg: 6, parent: animGroup });
  makeStrutBetween('cw_rear_xbrace_2', [L.postX - 0.03 * S, L.plinthH + 0.14 * S, -L.postD * 0.5 - 0.048 * S], [-L.postX + 0.03 * S, L.plinthH + 0.62 * S, -L.postD * 0.5 - 0.048 * S], 0.024 * S, matIron, { embed: 0.02 * S, radialSeg: 6, parent: animGroup });

  // Massive overhead crossbeam with iron end-caps and top finial crest
  const topBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.022 * S, 2, L.smooth));
  const topBeam = markNamedPart(makeMesh('cw_top_crossbeam', topBeamGeo, matTimber));
  topBeam.position.set(0, L.beamY, 0);
  animGroup.add(topBeam);
  topBeamGeo.dispose();

  const beamCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.beamH + 0.022 * S, L.beamD + 0.022 * S, 0.012 * S, 1, 2.7));
  const finialGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.044 * S, 0.035 * S], [0.062 * S, 0.075 * S], [0.025 * S, 0.115 * S], [0, 0.135 * S]], 10);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bCap = makeMesh(`cw_beam_cap_${tag}`, beamCapGeo, matIron);
    bCap.position.set(sgn * (L.beamW * 0.5 - 0.015 * S), L.beamY, 0);
    animGroup.add(bCap);

    const finial = makeMesh(`cw_beam_finial_${tag}`, finialGeo, matBrass);
    finial.position.set(sgn * L.postX, L.beamY + L.beamH * 0.5 - 0.006 * S, 0);
    animGroup.add(finial);
  }
  beamCapGeo.dispose(); finialGeo.dispose();

  const topStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.beamH + 0.028 * S, L.beamD + 0.028 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-0.26 * S, 0.26 * S]) {
    const strap = makeMesh(`cw_beam_strap_${sx > 0 ? 'l' : 'r'}`, topStrapGeo, matIron);
    strap.position.set(sx, L.beamY, 0);
    animGroup.add(strap);
  }
  topStrapGeo.dispose();

  // --- 3. Rotating Overhead Sheave Drum & Ratchet Cogwheel (drum_pivot) ---
  const drumPivot = markNamedPart(mountPivotAtLocal('drum_pivot', animGroup, [0, L.sheaveY, 0], {
    role: 'winch_drum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    defaultOpenRatio: liftAmount
  }));
  const drumOffset = makeOffsetGroup(drumPivot, 'drum_spin_offset', { rot: [liftAmount * Math.PI * 1.35, 0, 0] });

  const axleLen = L.postX * 2.0 + L.postW + 0.16 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleLen * 0.5], [L.rAxle * 1.18, -axleLen * 0.5], [L.rAxle * 1.18, -axleLen * 0.46],
    [L.rAxle, -axleLen * 0.46], [L.rAxle, axleLen * 0.46],
    [L.rAxle * 1.18, axleLen * 0.46], [L.rAxle * 1.18, axleLen * 0.5], [0, axleLen * 0.5]
  ], 12);
  axleGeo.rotateZ(Math.PI * 0.5);
  drumOffset.add(markNamedPart(makeMesh('cw_main_axle', axleGeo, matDrum)));
  axleGeo.dispose();

  // Flanged chain sheave pulley centered at local [0, 0, 0]
  const sheaveW = 0.20 * S;
  const sheaveGeo = makeLatheProfile([
    [0, -sheaveW * 0.5], [L.rSheave, -sheaveW * 0.5], [L.rSheave, -sheaveW * 0.34],
    [L.rSheave * 0.76, -sheaveW * 0.22], [L.rSheave * 0.76, sheaveW * 0.22],
    [L.rSheave, sheaveW * 0.34], [L.rSheave, sheaveW * 0.5], [0, sheaveW * 0.5]
  ], 18);
  sheaveGeo.rotateZ(Math.PI * 0.5);
  drumOffset.add(markNamedPart(makeMesh('cw_chain_sheave', sheaveGeo, matDrum)));
  sheaveGeo.dispose();

  // Brass toothed ratchet cogwheel on right side of axle (X-axis extrude -> radial_x AO)
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, L.rCog, L.rCog * 0.78, 0.44),
    0.058 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const cogMesh = markNamedPart(makeMesh('cw_ratchet_cog', cogGeo, matCog));
  cogMesh.position.set(0.24 * S, 0, 0);
  drumOffset.add(cogMesh);
  cogGeo.dispose();

  // Secondary balance flywheel on left side of axle
  const flyRingGeo = new THREE.TorusGeometry(L.rSheave * 0.84, 0.022 * S, 8, 18);
  flyRingGeo.rotateY(Math.PI * 0.5);
  const flyRing = makeMesh('cw_balance_flywheel', flyRingGeo, matCog);
  flyRing.position.set(-0.24 * S, 0, 0);
  drumOffset.add(flyRing);
  flyRingGeo.dispose();

  const spokeGeo = makeRoundedBox(0.022 * S, L.rSheave * 1.62, 0.028 * S, 0.006 * S, 1, 2.6);
  for (let si = 0; si < 3; si++) {
    const spoke = makeMesh(`cw_flywheel_spoke_${si + 1}`, spokeGeo, matDrum);
    spoke.position.set(-0.24 * S, 0, 0);
    spoke.rotation.x = (si * Math.PI) / 3;
    drumOffset.add(spoke);
  }
  spokeGeo.dispose();

  // --- 4. Sliding Iron-Bound Stone Counterweight Block (weight_slide_pivot) ---
  const weightSlidePivot = markNamedPart(mountPivotAtLocal('weight_slide_pivot', animGroup, [0, L.weightMidY, 0], {
    role: 'counterweight_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.slideRange, L.slideRange] },
    defaultOpenRatio: liftAmount
  }));
  const weightOffset = makeOffsetGroup(weightSlidePivot, 'weight_slide_offset', { pos: [0, L.slideY, 0] });

  const blockGeo = makeRoundedBox(L.weightW, L.weightH, L.weightD, 0.032 * S, 2, L.smooth, 0.92);
  const blockMesh = markNamedPart(makeMesh('cw_stone_block', blockGeo, matBallast));
  weightOffset.add(blockMesh);
  blockGeo.dispose();

  // Heavy forged iron cage bands wrapping the stone block (stepped proud >= 0.012*S)
  const bandH = 0.056 * S;
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.weightW + 0.026 * S, bandH, L.weightD + 0.026 * S, 0.012 * S, 1, 2.8));
  for (const [bi, by] of [[1, -L.weightH * 0.34], [2, L.weightH * 0.34]]) {
    const band = makeMesh(`cw_cage_band_${bi}`, bandGeo, matIron);
    band.position.set(0, by, 0);
    weightOffset.add(band);
  }
  bandGeo.dispose();

  const cornerStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.weightH + 0.024 * S, 0.056 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const strap = makeMesh(`cw_cage_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerStrapGeo, matIron);
      strap.position.set(sx * (L.weightW * 0.46), 0, sz * (L.weightD * 0.44));
      weightOffset.add(strap);
      const rvt = makeMesh(`cw_cage_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rvt.position.set(sx * (L.weightW * 0.47), L.weightH * 0.34, sz * (L.weightD * 0.49));
      weightOffset.add(rvt);
    }
  }
  cornerStrapGeo.dispose();

  // Top lifting yoke & forged U-shackle
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.052 * S, 0.14 * S, 0.012 * S, 1, 2.6));
  const yoke = makeMesh('cw_lifting_yoke', yokeGeo, matIron);
  yoke.position.set(0, L.weightH * 0.5 + 0.022 * S, 0);
  weightOffset.add(yoke);
  yokeGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.058 * S, 0.016 * S, 8, 16);
  const shackle = markNamedPart(makeMesh('cw_lifting_shackle', shackleGeo, matBrass));
  shackle.position.set(0, L.weightH * 0.5 + 0.072 * S, 0);
  weightOffset.add(shackle);
  shackleGeo.dispose();

  // Front brass-rimmed load-rating & gatehouse heraldry plaque via mountSurfaceDecal
  const matPlaque = makeCanvasDecal('mat_cw_load_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#8B6B2E';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    // Portcullis emblem
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    for (let gx = 0; gx < 3; gx++) {
      const lx = w * 0.16 + gx * 22;
      ctx2d.beginPath(); ctx2d.moveTo(lx, 46); ctx2d.lineTo(lx, h - 46); ctx2d.stroke();
    }
    ctx2d.beginPath(); ctx2d.moveTo(w * 0.13, h * 0.38); ctx2d.lineTo(w * 0.13 + 74, h * 0.38); ctx2d.stroke();
    ctx2d.beginPath(); ctx2d.moveTo(w * 0.13, h * 0.62); ctx2d.lineTo(w * 0.13 + 74, h * 0.62); ctx2d.stroke();
    // Load rating text with strict maxWidth
    ctx2d.fillStyle = '#F2D27A';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('GATEHOUSE HOIST', w * 0.61, h * 0.44, w * 0.58);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('BALLAST · IV TON', w * 0.61, h * 0.68, w * 0.56);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.32 });

  mountSurfaceDecal('cw_front_load_plaque', blockMesh, matPlaque, [L.weightW * 0.66, L.weightH * 0.44], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: weightOffset
  });

  // --- 5. Taut Vertical Hoist Chain & Outgoing Drawbridge Haul Chain ---
  const linkStep = 0.056 * S;
  const linkGeo = new THREE.TorusGeometry(0.032 * S, 0.011 * S, 6, 12);
  const vChainSpan = Math.max(linkStep, L.sheaveY - (L.shackleTopY - 0.02 * S));
  const vLinkCount = Math.max(2, Math.min(26, Math.ceil(vChainSpan / linkStep)));
  for (let i = 0; i < vLinkCount; i++) {
    const t = i / Math.max(1, vLinkCount - 1);
    const ly = (L.shackleTopY - 0.015 * S) + t * vChainSpan;
    const link = makeMesh(`cw_vert_chain_${i + 1}`, linkGeo, matIron);
    link.position.set(0, ly, 0);
    link.rotation.y = (i % 2) * (Math.PI * 0.5);
    animGroup.add(link);
  }

  // Front fairlead arch & outgoing haul chain toward +Z
  const fairleadRingGeo = new THREE.TorusGeometry(0.068 * S, 0.018 * S, 8, 16);
  const fairleadRing = markNamedPart(makeMesh('cw_front_fairlead', fairleadRingGeo, matBrass));
  fairleadRing.position.set(0, L.fairleadY, L.fairleadZ);
  animGroup.add(fairleadRing);
  fairleadRingGeo.dispose();

  const fairleadBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.075 * S, 0.10 * S, 0.012 * S, 1, 2.6));
  const fairleadBase = makeMesh('cw_fairlead_mount', fairleadBaseGeo, matIron);
  fairleadBase.position.set(0, L.fairleadY - 0.068 * S, L.fairleadZ);
  animGroup.add(fairleadBase);
  fairleadBaseGeo.dispose();

  makeStrutBetween('cw_fairlead_post', [0, L.plinthH, L.fairleadZ], [0, L.fairleadY - 0.05 * S, L.fairleadZ], 0.036 * S, matIron, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });

  const haulStart = [0, L.sheaveY + 0.02 * S, L.rSheave * 0.85];
  const haulEnd = [0, L.fairleadY, L.fairleadZ + 0.05 * S];
  const hDx = haulEnd[0] - haulStart[0];
  const hDy = haulEnd[1] - haulStart[1];
  const hDz = haulEnd[2] - haulStart[2];
  const hLen = Math.hypot(hDx, hDy, hDz);
  const hPitch = Math.atan2(hDz, -hDy);
  const hLinkCount = Math.max(4, Math.min(20, Math.ceil(hLen / linkStep)));
  for (let i = 0; i < hLinkCount; i++) {
    const t = i / Math.max(1, hLinkCount - 1);
    const link = makeMesh(`cw_haul_chain_${i + 1}`, linkGeo, matIron);
    link.position.set(haulStart[0] + hDx * t, haulStart[1] + hDy * t, haulStart[2] + hDz * t);
    link.rotation.set(-hPitch, (i % 2) * (Math.PI * 0.5), 0);
    animGroup.add(link);
  }
  linkGeo.dispose();

  // --- 6. Ratchet Brake Lever & Quadrant Rack (Mandatory lever_pivot) ---
  const quadrantPts = [
    [-0.03 * S, -0.14 * S], [0.16 * S, -0.12 * S], [0.22 * S, 0],
    [0.16 * S, 0.14 * S], [-0.03 * S, 0.16 * S]
  ];
  const quadrantGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(quadrantPts, 0.038 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  const quadrant = markNamedPart(makeMesh('cw_ratchet_quadrant', quadrantGeo, matIron));
  quadrant.position.set(L.postX + L.postW * 0.5 + 0.012 * S, L.leverY, 0.06 * S);
  animGroup.add(quadrant);
  quadrantGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.postX + L.postW * 0.5 + 0.044 * S, L.leverY, 0.04 * S], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 35] },
    defaultOpenRatio: liftAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [L.leverAng, 0, 0] });

  const leverHubGeo = makeLatheProfile([[0, -0.032 * S], [0.055 * S, -0.032 * S], [0.055 * S, 0.032 * S], [0, 0.032 * S]], 12);
  leverHubGeo.rotateZ(Math.PI * 0.5);
  leverOffset.add(makeMesh('cw_lever_hub', leverHubGeo, matBrass));
  leverHubGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.44 * S, 0.042 * S, 0.008 * S, 1, 2.7));
  const leverArm = markNamedPart(makeMesh('cw_lever_arm', leverArmGeo, matIron));
  leverArm.position.set(0.022 * S, 0.22 * S, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.036 * S, 0.04 * S], [0.034 * S, 0.14 * S],
    [0.042 * S, 0.17 * S], [0.026 * S, 0.195 * S], [0, 0.205 * S]
  ], 12);
  const gripMesh = makeMesh('cw_lever_grip', gripGeo, matGrip);
  gripMesh.position.set(0.022 * S, 0.40 * S, 0);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  const leverGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const leverGem = makeMesh('cw_lever_status_gem', leverGemGeo, matGlow, false);
  leverGem.position.set(0.022 * S, 0.618 * S, 0);
  leverOffset.add(leverGem);
  leverGemGeo.dispose();

  // --- 7. Structure Knob: Watchman Lantern, Gear Shroud & Extra Ballast Plates ---
  if (hasWatchLantern) {
    // Asymmetric scrolled iron watchman lantern on left upright (-X)
    const lx = -L.postX - L.postW * 0.5;
    const ly = L.beamY - 0.36 * S;
    const bracketCurve = [
      [lx + 0.02 * S, ly, 0],
      [lx - 0.10 * S, ly + 0.06 * S, 0.02 * S],
      [lx - 0.24 * S, ly + 0.04 * S, 0.04 * S],
      [lx - 0.26 * S, ly - 0.03 * S, 0.04 * S]
    ];
    const bracketGeo = makeTaperedTube(bracketCurve, [0.022 * S, 0.018 * S, 0.016 * S, 0.014 * S], 14, 8, { profile: 'rect', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('cw_lantern_bracket', bracketGeo, matIron)));
    bracketGeo.dispose();

    makeStrutBetween('cw_lantern_brace', [lx + 0.02 * S, ly - 0.16 * S, 0], [lx - 0.15 * S, ly + 0.04 * S, 0.02 * S], 0.012 * S, matIron, { embed: 0.015 * S, radialSeg: 6, parent: animGroup });

    const lanX = lx - 0.26 * S;
    const lanY = ly - 0.18 * S;
    const lanZ = 0.04 * S;

    const lanCapGeo = makeLatheProfile([
      [0, 0.13 * S], [0.024 * S, 0.12 * S], [0.095 * S, 0.055 * S],
      [0.088 * S, 0.045 * S], [0, 0.045 * S]
    ], 8);
    const lanCap = markNamedPart(makeMesh('cw_lantern_cap', lanCapGeo, matIron));
    lanCap.position.set(lanX, lanY + 0.04 * S, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, -0.095 * S], [0.042 * S, -0.085 * S], [0.082 * S, -0.048 * S], [0, -0.048 * S]
    ], 8);
    const lanBase = makeMesh('cw_lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(lanX, lanY - 0.03 * S, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, -0.072 * S], [0.068 * S, -0.072 * S], [0.078 * S, 0.082 * S], [0, 0.082 * S]
    ], 8);
    const lanGlass = makeMesh('cw_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanY, lanZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanFlameGeo = makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0));
    const lanFlame = markNamedPart(makeMesh('cw_lantern_flame', lanFlameGeo, matGlow, false));
    lanFlame.position.set(lanX, lanY, lanZ);
    animGroup.add(lanFlame);
    lanFlameGeo.dispose();

    // Protective forged iron cogwheel shroud above the ratchet gear
    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.045 * S, L.rCog * 2.15, 0.012 * S, 1, 2.6));
    const shroud = markNamedPart(makeMesh('cw_gear_shroud', shroudGeo, matIron));
    shroud.position.set(0.24 * S, L.sheaveY + L.rCog + 0.035 * S, 0);
    animGroup.add(shroud);
    shroudGeo.dispose();

    // Extra side iron ballast plates bolted onto the counterweight block
    const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.weightH * 0.56, L.weightD * 0.62, 0.010 * S, 1, 2.7));
    for (const sgn of [-1, 1]) {
      const sp = makeMesh(`cw_ballast_plate_${sgn > 0 ? 'l' : 'r'}`, sidePlateGeo, matBrass);
      sp.position.set(sgn * (L.weightW * 0.5 + 0.016 * S), 0, 0);
      weightOffset.add(sp);
    }
    sidePlateGeo.dispose();
  }
  rivetGeo.dispose();

  // --- 8. Standard Sockets & Analytical Colliders ---
  addSocket('interior_socket', weightOffset, [0, L.weightH * 0.5 + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.beamY + L.beamH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.fairleadY, L.fairleadZ + 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthBase, topBeam], {
    name: 'col_counterweight_gantry',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(weightOffset, {
    name: 'col_counterweight_block',
    type: 'box',
    parentNode: weightOffset,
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