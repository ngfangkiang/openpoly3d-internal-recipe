// Asset: wooden_raft_boat | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Cozy log-built river & island raft with articulated tackle chest, stern steering oar, bow lantern & optional billowing sail.

export const meta = {
  id: 'wooden_raft_boat',
  name: 'Wooden Raft Boat',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'watercraft_prop', 'customizable_colorway'],
  sceneTags: ['raft', 'boat', 'fishing', 'cozy', 'wood', 'watercraft', 'camping'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Wooden rowing bench seat for a character driver or fisher',
    interior_socket: 'Inside the hollow deck tackle chest for bait, fish, or small loot',
    top_stack: 'Top of the tackle chest lid for stacking small props or lanterns',
    slot_1: 'Forward deck cargo slot for crates, buckets, or fishing gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cozy_cedar',
      options: ['cozy_cedar', 'tropical_bamboo', 'pirate_driftwood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    raftLength: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.6,
      max: 3.8,
      step: 0.2
    },
    hasSail: {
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
      step: 0.2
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cozy Cedar Sail Raft',
      values: { colorway: 'cozy_cedar', accentColor: '', raftLength: 3.2, hasSail: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bamboo Skiff',
      values: { colorway: 'tropical_bamboo', accentColor: '', raftLength: 2.6, hasSail: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Driftwood Explorer',
      values: { colorway: 'pirate_driftwood', accentColor: '', raftLength: 3.8, hasSail: true, openAmount: 0.8, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Lantern Night Fishing',
      values: { colorway: 'cozy_cedar', accentColor: '#FF9E2C', raftLength: 3.4, hasSail: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Deck Rowing Raft',
      values: { colorway: 'tropical_bamboo', accentColor: '#00E5FF', raftLength: 3.0, hasSail: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cozy_fishing_pier',
    'wooden_tackle_bucket',
    'riverbank_campfire_ring',
    'coastal_wooden_buoy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cozy_cedar', 'tropical_bamboo', 'pirate_driftwood'], 'cozy_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const raftLength = clamp(options.raftLength, 2.6, 3.8, 3.2);
  const hasSail = options.hasSail !== undefined ? Boolean(options.hasSail) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, raftLength, hasSail, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cozy_cedar:       { log: '#8E5B34', deck: '#B07B4B', rope: '#C9AD7E', sail: '#FFF3DC', stripe: '#C93B4B', iron: '#3C434E', brass: '#D4A24C', glow: '#FF9E2C' },
    tropical_bamboo:  { log: '#A59B4E', deck: '#C7B86A', rope: '#D8C394', sail: '#FFF8EA', stripe: '#2F8F6B', iron: '#4B443B', brass: '#E0B454', glow: '#FFB74D' },
    pirate_driftwood: { log: '#6B584A', deck: '#856E5B', rope: '#A69378', sail: '#EAE0CC', stripe: '#2F5FA8', iron: '#313640', brass: '#C89844', glow: '#FF8A3D' }
  };
  const pal = PALETTES[colorway] || PALETTES.cozy_cedar;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rLog = 0.155 * S;
  const beamH = 0.095 * S;
  const plankH = 0.046 * S;
  const beamY = rLog * 2 - 0.022 * S + beamH * 0.5;
  const deckBotY = beamY + beamH * 0.5 - 0.008 * S;
  const deckTopY = deckBotY + plankH;
  const length = raftLength * S;
  const width = 1.90 * S;
  const mastH = 2.48 * S;

  const L = strictLayout({
    S,
    length,
    width,
    rLog,
    logSpacingX: 0.345 * S,
    beamH,
    beamY,
    plankH,
    deckBotY,
    deckTopY,
    deckW: 1.48 * S,
    deckL: length * 0.68,
    mastZ: 0.24 * S,
    mastH,
    rMastBase: 0.068 * S,
    chestW: 0.56 * S,
    chestH: 0.26 * S,
    chestD: 0.38 * S,
    chestX: -0.34 * S,
    chestZ: -length * 0.17,
    barrelX: 0.44 * S,
    barrelZ: -length * 0.16,
    rBarrel: 0.19 * S,
    barrelH: 0.48 * S,
    benchY: deckTopY + 0.30 * S,
    benchZ: -length * 0.01,
    sternZ: -length * 0.43,
    bowZ: length * 0.42
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matLog = makeMat('mat_raft_log', 'wood_natural', { color: pal.log, roughness: 0.78, metalness: 0.02, microKind: 'bark' });
  const matDeck = makeMat('mat_raft_deck', 'wood_natural', { color: pal.deck, roughness: 0.72, metalness: 0.02, microKind: 'wood' });
  const matRope = makeMat('mat_raft_rope', 'secondary_trim', { color: pal.rope, roughness: 0.90, metalness: 0.0, microKind: 'woven_basket' });
  const matSail = makeMat('mat_raft_sail', 'cloth_accent', { color: pal.sail, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
  const matStripe = makeMat('mat_raft_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.80, metalness: 0.0, microKind: 'cloth_fold' });
  const matIron = makeMat('mat_raft_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88 });
  const matBrass = makeMat('mat_raft_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
  const matGlass = makeMat('mat_raft_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
  });
  const matLanternGlow = makeMat('mat_raft_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLureGem = makeMat('mat_raft_lure_gem', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cozy_cedar;
    const gx = rHex(applied.accentColor, p.glow);
    if (matByName.mat_raft_log) matByName.mat_raft_log.color.set(p.log);
    if (matByName.mat_raft_deck) matByName.mat_raft_deck.color.set(p.deck);
    if (matByName.mat_raft_rope) matByName.mat_raft_rope.color.set(p.rope);
    if (matByName.mat_raft_sail) matByName.mat_raft_sail.color.set(p.sail);
    if (matByName.mat_raft_stripe) matByName.mat_raft_stripe.color.set(p.stripe);
    if (matByName.mat_raft_iron) matByName.mat_raft_iron.color.set(p.iron);
    if (matByName.mat_raft_brass) matByName.mat_raft_brass.color.set(p.brass);
    if (matByName.mat_raft_lantern_glow) {
      matByName.mat_raft_lantern_glow.color.set(gx);
      setDayEmissive(matByName.mat_raft_lantern_glow, gx, 0.32);
      setNightEmissive(matByName.mat_raft_lantern_glow, gx, 1.55);
    }
    if (matByName.mat_raft_lure_gem) {
      matByName.mat_raft_lure_gem.color.set(gx);
      setDayEmissive(matByName.mat_raft_lure_gem, gx, 0.22);
      setNightEmissive(matByName.mat_raft_lure_gem, gx, 1.35);
    }
  });

  const logLenRatios = [0.84, 0.94, 1.0, 0.94, 0.84];
  for (let i = 0; i < 5; i++) {
    const idx = i - 2;
    const lx = idx * L.logSpacingX;
    const segL = L.length * logLenRatios[i];
    const halfSeg = segL * 0.5;
    const tipTaper = 0.22 * S;
    const logGeo = makeLatheProfile([
      [0, -halfSeg],
      [L.rLog * 0.62, -halfSeg + tipTaper * 0.35],
      [L.rLog * 0.96, -halfSeg + tipTaper],
      [L.rLog, -halfSeg * 0.35],
      [L.rLog * 1.02, 0],
      [L.rLog, halfSeg * 0.35],
      [L.rLog * 0.94, halfSeg - tipTaper],
      [L.rLog * 0.56, halfSeg - tipTaper * 0.32],
      [0, halfSeg]
    ], 12);
    logGeo.rotateX(Math.PI * 0.5);
    const logMesh = markNamedPart(makeMesh(`raft_log_${i + 1}`, logGeo, matLog));
    logMesh.position.set(lx, L.rLog, 0);
    logMesh.rotation.z = (rand() - 0.5) * 0.04;
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  const beamZs = [-L.deckL * 0.44, 0, L.deckL * 0.44];
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, L.beamH, 0.14 * S, 0.022 * S, 2, smooth));
  const lashGeo = new THREE.TorusGeometry(L.rLog + 0.018 * S, 0.026 * S, 7, 14);
  for (let bi = 0; bi < beamZs.length; bi++) {
    const bz = beamZs[bi];
    const beam = markNamedPart(makeMesh(`raft_crossbeam_${bi + 1}`, beamGeo, matDeck));
    beam.position.set(0, L.beamY, bz);
    animGroup.add(beam);

    for (const sgn of [-1, 1]) {
      const lash = makeMesh(`raft_lashing_${bi + 1}_${sgn > 0 ? 'l' : 'r'}`, lashGeo, matRope);
      lash.position.set(sgn * (L.logSpacingX * 2), L.rLog + 0.025 * S, bz);
      lash.rotation.set(0.18, sgn * 0.14, 0);
      animGroup.add(lash);
    }
  }
  beamGeo.dispose();
  lashGeo.dispose();

  const plankCount = 9;
  const plankPitch = L.deckL / plankCount;
  const plankD = plankPitch * 0.86;
  for (let pi = 0; pi < plankCount; pi++) {
    const pz = -L.deckL * 0.5 + (pi + 0.5) * plankPitch;
    const pw = L.deckW - (Math.abs(pi - 4) > 3 ? 0.12 * S : 0) + (rand() - 0.5) * 0.04 * S;
    const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(pw, L.plankH, plankD, 0.012 * S, 1, 2.5));
    const plank = makeMesh(`raft_deck_plank_${pi + 1}`, pGeo, matDeck);
    plank.position.set((rand() - 0.5) * 0.018 * S, L.deckBotY + L.plankH * 0.5, pz);
    plank.rotation.y = (rand() - 0.5) * 0.016;
    animGroup.add(plank);
    pGeo.dispose();
  }

  const fenderGeo = makeLatheProfile([
    [0, -0.14 * S], [0.052 * S, -0.11 * S], [0.068 * S, 0], [0.052 * S, 0.11 * S], [0, 0.14 * S]
  ], 10);
  fenderGeo.rotateX(Math.PI * 0.5);
  for (const sgn of [-1, 1]) {
    for (const [fi, fz] of [[1, -L.deckL * 0.24], [2, L.deckL * 0.24]]) {
      const fender = makeMesh(`raft_fender_${sgn > 0 ? 'l' : 'r'}_${fi}`, fenderGeo, matRope);
      fender.position.set(sgn * (L.logSpacingX * 2 + L.rLog + 0.032 * S), L.rLog + 0.035 * S, fz);
      animGroup.add(fender);
    }
  }
  fenderGeo.dispose();

  const benchGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.056 * S, 0.30 * S, 0.014 * S, 2, smooth));
  const benchTop = markNamedPart(makeMesh('raft_rower_bench', benchGeo, matDeck));
  benchTop.position.set(0, L.benchY, L.benchZ);
  animGroup.add(benchTop);
  benchGeo.dispose();

  const benchLegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.benchY - L.deckTopY + 0.02 * S, 0.24 * S, 0.012 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const bLeg = makeMesh(`raft_bench_leg_${sgn > 0 ? 'l' : 'r'}`, benchLegGeo, matLog);
    bLeg.position.set(sgn * 0.44 * S, L.deckTopY + (L.benchY - L.deckTopY) * 0.5 - 0.01 * S, L.benchZ);
    animGroup.add(bLeg);
  }
  benchLegGeo.dispose();

  const chestBaseGeo = makeRecessedPanel(L.chestW, L.chestH, L.chestD, 0.038 * S, L.chestH * 0.70, 0.010 * S, { upAxis: '+y' });
  const chestBase = markNamedPart(makeMesh('raft_tackle_chest_base', chestBaseGeo, matLog));
  chestBase.position.set(L.chestX, L.deckTopY + L.chestH * 0.5 - 0.008 * S, L.chestZ);
  animGroup.add(chestBase);
  chestBaseGeo.dispose();

  const chestCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.chestH + 0.008 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cPost = makeMesh(`chest_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, chestCornerGeo, matBrass);
      cPost.position.set(
        L.chestX + sx * (L.chestW * 0.5 - 0.012 * S),
        L.deckTopY + L.chestH * 0.5 - 0.008 * S,
        L.chestZ + sz * (L.chestD * 0.5 - 0.012 * S)
      );
      animGroup.add(cPost);
    }
  }
  chestCornerGeo.dispose();

  const lockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.095 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  const lockPlate = makeMesh('chest_lock_plate', lockGeo, matBrass);
  lockPlate.position.set(L.chestX, L.deckTopY + L.chestH - 0.045 * S, L.chestZ + L.chestD * 0.5 + 0.008 * S);
  const lockGem = makeMesh('chest_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matLureGem, false);
  lockGem.position.set(L.chestX, L.deckTopY + L.chestH - 0.045 * S, L.chestZ + L.chestD * 0.5 + 0.022 * S);
  animGroup.add(lockPlate, lockGem);
  lockGeo.dispose();

  const lootBlob = makeMesh('chest_tackle_coil', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 7, amp: 0.08, freq: 3.0, scaleX: 1.45, scaleY: 0.55, scaleZ: 0.92, seed: 11 }), matRope);
  lootBlob.position.set(L.chestX - 0.06 * S, L.deckTopY + L.chestH * 0.52, L.chestZ);
  const lootBobber = makeMesh('chest_lure_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0))), matLureGem, false);
  lootBobber.position.set(L.chestX + 0.11 * S, L.deckTopY + L.chestH * 0.62, L.chestZ + 0.02 * S);
  animGroup.add(lootBlob, lootBobber);

  const lidH = 0.085 * S;
  const lidArch = 0.072 * S;
  const lidHingeY = L.deckTopY + L.chestH - 0.008 * S;
  const lidHingeZ = L.chestZ - L.chestD * 0.5;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.chestX, lidHingeY, lidHingeZ], {
    role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.chestW, L.chestW * 1.02, lidH, L.chestD, L.chestD * 1.02, lidArch, {
    hollow: true, wallThickness: 0.026 * S
  });
  const lidMesh = markNamedPart(makeMesh('raft_tackle_chest_lid', lidGeo, matLog));
  lidMesh.position.set(0, lidH * 0.5, L.chestD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.046 * S, 0.050 * S, lidH + 0.012 * S, L.chestD + 0.018 * S, L.chestD + 0.022 * S, lidArch + 0.010 * S,
    { hollow: true, wallThickness: 0.020 * S }
  ));
  for (const [bi, bx] of [[1, -L.chestW * 0.28], [2, L.chestW * 0.28]]) {
    const band = makeMesh(`chest_lid_band_${bi}`, bandGeo, matBrass);
    band.position.set(bx, lidH * 0.5, L.chestD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  const hasp = makeMesh('chest_lid_hasp', bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.072 * S, 0.018 * S, 0.006 * S, 1, 2.8)), matBrass);
  hasp.position.set(0, -0.010 * S, L.chestD + 0.014 * S);
  lidOffset.add(hasp);

  const barrelGeo = makeLatheProfile([
    [0, 0], [L.rBarrel * 0.80, 0], [L.rBarrel * 0.94, L.barrelH * 0.22],
    [L.rBarrel, L.barrelH * 0.5], [L.rBarrel * 0.94, L.barrelH * 0.78],
    [L.rBarrel * 0.80, L.barrelH], [0, L.barrelH]
  ], 14);
  const barrel = markNamedPart(makeMesh('raft_provision_barrel', barrelGeo, matLog));
  barrel.position.set(L.barrelX, L.deckTopY - 0.010 * S, L.barrelZ);
  animGroup.add(barrel);
  barrelGeo.dispose();

  const hoopGeo = new THREE.TorusGeometry(L.rBarrel * 0.97, 0.014 * S, 6, 14);
  hoopGeo.rotateX(Math.PI * 0.5);
  for (const [hi, hy] of [[1, L.barrelH * 0.24], [2, L.barrelH * 0.76]]) {
    const hoop = makeMesh(`barrel_hoop_${hi}`, hoopGeo, matIron);
    hoop.position.set(L.barrelX, L.deckTopY - 0.010 * S + hy, L.barrelZ);
    animGroup.add(hoop);
  }
  hoopGeo.dispose();

  const ropeCoilGeo = new THREE.TorusGeometry(0.14 * S, 0.030 * S, 8, 16);
  ropeCoilGeo.rotateX(Math.PI * 0.5);
  for (let ri = 0; ri < 2; ri++) {
    const coil = makeMesh(`bow_mooring_coil_${ri + 1}`, ropeCoilGeo, matRope);
    coil.position.set(-0.36 * S, L.deckTopY + 0.024 * S + ri * 0.044 * S, L.deckL * 0.34);
    coil.scale.setScalar(1 - ri * 0.14);
    animGroup.add(coil);
  }
  ropeCoilGeo.dispose();

  const spareOarShaft = makeTaperedTube([[-0.66 * S, L.deckTopY + 0.036 * S, -0.58 * S], [-0.64 * S, L.deckTopY + 0.042 * S, 0.88 * S]], [0.024 * S, 0.020 * S], 10, 8);
  const spareOar = markNamedPart(makeMesh('raft_spare_oar', spareOarShaft, matDeck));
  const spareBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075 * S, -0.22 * S], [0.075 * S, -0.22 * S], [0.055 * S, 0.20 * S], [-0.055 * S, 0.20 * S]],
    0.022 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 1 }
  ));
  const spareBlade = makeMesh('raft_spare_oar_blade', spareBladeGeo, matStripe);
  spareBlade.position.set(-0.66 * S, L.deckTopY + 0.036 * S, -0.68 * S);
  animGroup.add(spareOar, spareBlade);
  spareOarShaft.dispose();
  spareBladeGeo.dispose();

  const postX = 0.52 * S;
  const postZ = L.deckL * 0.38;
  const lanternPoleGeo = makeTaperedTube([
    [postX, L.deckTopY - 0.02 * S, postZ],
    [postX + 0.02 * S, L.deckTopY + 0.55 * S, postZ + 0.02 * S],
    [postX + 0.06 * S, L.deckTopY + 1.02 * S, postZ + 0.10 * S],
    [postX + 0.08 * S, L.deckTopY + 1.12 * S, postZ + 0.28 * S]
  ], [0.036 * S, 0.032 * S, 0.026 * S, 0.022 * S], 14, 8);
  const lanternPole = markNamedPart(makeMesh('bow_lantern_pole', lanternPoleGeo, matLog));
  const poleCollar = makeMesh('bow_lantern_collar', makeRoundedBox(0.11 * S, 0.08 * S, 0.11 * S, 0.016 * S, 1, 2.5), matIron);
  poleCollar.position.set(postX, L.deckTopY + 0.03 * S, postZ);
  animGroup.add(lanternPole, poleCollar);
  lanternPoleGeo.dispose();

  const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [postX + 0.08 * S, L.deckTopY + 1.10 * S, postZ + 0.28 * S], {
    role: 'hanging_lantern', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-22, 22], z: [-22, 22] }
  }));
  makeStrutBetween('lantern_hang_link', [0, 0.01 * S, 0], [0, -0.09 * S, 0], 0.010 * S, matIron, { parent: lanternPivot });
  const lCapGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.072 * S, 0.048 * S], [0.022 * S, 0.082 * S], [0, 0.090 * S]], 10);
  const lCap = makeMesh('bow_lantern_cap', lCapGeo, matBrass);
  lCap.position.set(0, -0.17 * S, 0);
  const lBaseGeo = makeLatheProfile([[0, 0], [0.082 * S, 0], [0.092 * S, 0.032 * S], [0, 0.036 * S]], 10);
  const lBase = makeMesh('bow_lantern_base', lBaseGeo, matBrass);
  lBase.position.set(0, -0.36 * S, 0);
  const lGlassGeo = makeLatheProfile([[0, 0], [0.064 * S, 0], [0.072 * S, 0.08 * S], [0.064 * S, 0.16 * S], [0, 0.16 * S]], 10);
  const lGlass = makeMesh('bow_lantern_glass', lGlassGeo, matGlass, false);
  lGlass.position.set(0, -0.33 * S, 0);
  const lCore = makeMesh('bow_lantern_core', makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 3.0, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85, seed: 3 }), matLanternGlow, false);
  lCore.position.set(0, -0.25 * S, 0);
  lanternPivot.add(lCap, lBase, lGlass, lCore);
  lCapGeo.dispose();
  lBaseGeo.dispose();
  lGlassGeo.dispose();

  for (let mi = 0; mi < 4; mi++) {
    const ang = mi * Math.PI * 0.5 + Math.PI * 0.25;
    const mx = Math.cos(ang) * 0.076 * S;
    const mz = Math.sin(ang) * 0.076 * S;
    makeStrutBetween(`lantern_mullion_${mi + 1}`, [mx, -0.16 * S, mz], [mx, -0.34 * S, mz], 0.008 * S, matBrass, { parent: lanternPivot });
  }

  const transomGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.24 * S, 0.09 * S, 0.018 * S, 2, smooth));
  const transom = markNamedPart(makeMesh('raft_stern_transom', transomGeo, matLog));
  transom.position.set(0, L.deckTopY + 0.11 * S, L.sternZ + 0.14 * S);
  animGroup.add(transom);
  transomGeo.dispose();

  const matNameDecal = makeCanvasDecal('mat_raft_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B2F18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF3DC';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DRIFTER', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('raft_stern_nameplate', transom, matNameDecal, [0.56 * S, 0.17 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const oarlock = makeMesh('stern_oarlock', new THREE.TorusGeometry(0.052 * S, 0.015 * S, 7, 12), matIron);
  oarlock.position.set(0, L.deckTopY + 0.25 * S, L.sternZ + 0.14 * S);
  animGroup.add(oarlock);

  const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', animGroup, [0, L.deckTopY + 0.25 * S, L.sternZ + 0.14 * S], {
    role: 'steering_rudder', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-40, 40] }
  }));
  const rudderShaftGeo = makeTaperedTube([
    [0, 0.05 * S, 0.36 * S],
    [0, 0, 0],
    [0, -0.24 * S, -0.44 * S]
  ], [0.022 * S, 0.028 * S, 0.024 * S], 12, 8);
  const rudderShaft = makeMesh('stern_rudder_shaft', rudderShaftGeo, matDeck);
  const rudderBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085 * S, -0.24 * S], [0.085 * S, -0.24 * S], [0.055 * S, 0.18 * S], [-0.055 * S, 0.18 * S]],
    0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 1 }
  ));
  const rudderBlade = makeMesh('stern_rudder_blade', rudderBladeGeo, matStripe);
  rudderBlade.position.set(0, -0.31 * S, -0.58 * S);
  rudderBlade.rotation.x = 0.42;
  rudderPivot.add(rudderShaft, rudderBlade);
  rudderShaftGeo.dispose();
  rudderBladeGeo.dispose();

  if (hasSail) {
    const mastStep = markNamedPart(makeMesh('raft_mast_step', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.12 * S, 0.32 * S, 0.022 * S, 2, smooth)), matLog));
    mastStep.position.set(0, L.deckTopY + 0.045 * S, L.mastZ);
    const mastCollar = makeMesh('raft_mast_collar', new THREE.TorusGeometry(L.rMastBase + 0.016 * S, 0.022 * S, 7, 14), matIron);
    mastCollar.rotation.x = Math.PI * 0.5;
    mastCollar.position.set(0, L.deckTopY + 0.115 * S, L.mastZ);
    animGroup.add(mastStep, mastCollar);

    const mastGeo = makeLatheProfile([
      [0, 0], [L.rMastBase, 0], [L.rMastBase * 0.92, L.mastH * 0.4],
      [L.rMastBase * 0.72, L.mastH * 0.85], [L.rMastBase * 0.54, L.mastH], [0, L.mastH]
    ], 12);
    const mastMesh = markNamedPart(makeMesh('raft_main_mast', mastGeo, matLog));
    mastMesh.position.set(0, L.deckTopY - 0.01 * S, L.mastZ);
    animGroup.add(mastMesh);
    mastGeo.dispose();

    const mastCap = makeMesh('raft_mast_finial', makeSmoothBlob(0.058 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0, seed: 5 }), matBrass);
    mastCap.position.set(0, L.deckTopY + L.mastH + 0.03 * S, L.mastZ);
    animGroup.add(mastCap);

    for (const sgn of [-1, 1]) {
      makeStrutBetween(
        `mast_stay_${sgn > 0 ? 'l' : 'r'}`,
        [sgn * (L.deckW * 0.44), L.deckTopY + 0.02 * S, L.mastZ - 0.22 * S],
        [sgn * 0.03 * S, L.deckTopY + L.mastH * 0.76, L.mastZ],
        0.012 * S, matRope, { embed: 0.025 * S, parent: animGroup }
      );
    }

    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', animGroup, [0, L.deckTopY + L.mastH * 0.78, L.mastZ], {
      role: 'sail_boom', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-45, 45] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_wind_offset', { rot: [0, 0.16, 0] });

    const sailW = 1.44 * S;
    const sailH = 1.24 * S;
    const yardGeo = makeLatheProfile([
      [0, -sailW * 0.56], [0.024 * S, -sailW * 0.54], [0.038 * S, 0], [0.024 * S, sailW * 0.54], [0, sailW * 0.56]
    ], 10);
    yardGeo.rotateZ(Math.PI * 0.5);
    const topYard = makeMesh('sail_top_yard', yardGeo, matDeck);
    topYard.position.set(0, 0, 0.065 * S);
    const botYard = makeMesh('sail_bot_yard', yardGeo, matDeck);
    botYard.position.set(0, -sailH, 0.065 * S);
    boomOffset.add(topYard, botYard);
    yardGeo.dispose();

    const sailGeo = makeSubdividedSheet(sailW, sailH, 0.026 * S, {
      segX: 12, segY: 10, topWidthRatio: 0.94, bottomWidthRatio: 1.04,
      curveZ: 0.22 * S, wrapCurvX: -0.35, pleatAmp: 0.014 * S, pleatCount: 4, centered: false
    });
    const sailMesh = markNamedPart(makeMesh('raft_canvas_sail', sailGeo, matSail));
    sailMesh.position.set(0, 0, 0.072 * S);
    boomOffset.add(sailMesh);
    sailGeo.dispose();

    const matSailEmblem = makeCanvasDecal('mat_raft_sail_emblem', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.stripe;
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = pal.stripe;
      for (let k = 0; k < 4; k++) {
        ctx2d.save();
        ctx2d.translate(w * 0.5, h * 0.5);
        ctx2d.rotate(k * Math.PI * 0.5);
        ctx2d.beginPath();
        ctx2d.moveTo(0, -w * 0.34);
        ctx2d.lineTo(18, 0);
        ctx2d.lineTo(-18, 0);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.restore();
      }
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.02, clipCircle: true });
    mountSurfaceDecal('sail_compass_emblem', sailMesh, matSailEmblem, [0.58 * S, 0.58 * S], {
      face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: boomOffset
    });

    const pennantGeo = makeSubdividedSheet(0.56 * S, 0.16 * S, 0.014 * S, {
      segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.32, curveZ: 0.04 * S, centered: true
    });
    const pennant = makeMesh('raft_masthead_pennant', pennantGeo, matStripe);
    pennant.position.set(0.28 * S, L.deckTopY + L.mastH - 0.10 * S, L.mastZ);
    pennant.rotation.y = -0.25;
    animGroup.add(pennant);
    pennantGeo.dispose();
  }

  addSocket('seat_point', animGroup, [0, L.benchY + 0.03 * S, L.benchZ], [0, 0, 0], {
    accepts: ['character_driver', 'character_rider']
  });
  addSocket('interior_socket', animGroup, [L.chestX, L.deckTopY + L.chestH * 0.52, L.chestZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, lidH + lidArch, L.chestD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.deckTopY + 0.01 * S, L.deckL * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_raft_hull',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.deckTopY + 0.16 * S) * 0.5, 0],
    halfExtents: [L.width * 0.5, (L.deckTopY + 0.16 * S) * 0.5, L.length * 0.5],
    layer: 'prop'
  });
  if (hasSail) {
    addCollider({
      name: 'col_raft_mast',
      type: 'capsule',
      parentNode: animGroup,
      center: [0, L.deckTopY + L.mastH * 0.5, L.mastZ],
      radius: 0.14 * S,
      height: L.mastH,
      axis: 'y',
      layer: 'prop'
    });
  }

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