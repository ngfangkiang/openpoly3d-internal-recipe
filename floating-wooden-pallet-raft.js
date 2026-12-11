// Asset: floating_wooden_pallet_raft | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Modular pallet-deck river raft with pontoon drums, rope lashings, articulated rudder, and optional lantern mast kit.

export const meta = {
  id: 'floating_wooden_pallet_raft',
  name: 'Floating Wooden Pallet Raft',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rideable_craft', 'floating_platform', 'customizable_colorway'],
  sceneTags: ['raft', 'pallet', 'wood', 'floating', 'river', 'fishing', 'survival', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Center pallet deck anchor for a seated or standing character or large cargo crate',
    top_stack: 'Fore deck stacking pad for tackle boxes, camp lanterns, or pickups',
    slot_2: 'Starboard deck spot for fishing buckets, gear, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'driftwood_blue',
      options: ['driftwood_blue', 'harbor_amber', 'mossy_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    raftLength: {
      type: 'number',
      group: 'proportion',
      default: 2.20,
      min: 1.70,
      max: 2.80,
      step: 0.10
    },
    hasRiggingKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rudderAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Driftwood River Raft',
      values: { colorway: 'driftwood_blue', accentColor: '', raftLength: 2.20, hasRiggingKit: true, rudderAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Pallet',
      values: { colorway: 'harbor_amber', accentColor: '', raftLength: 1.70, hasRiggingKit: false, rudderAngle: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Expedition Raft',
      values: { colorway: 'driftwood_blue', accentColor: '', raftLength: 2.80, hasRiggingKit: true, rudderAngle: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Lantern Float',
      values: { colorway: 'mossy_cedar', accentColor: '#FF9E2C', raftLength: 2.30, hasRiggingKit: true, rudderAngle: -0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Harbor Skiff Deck',
      values: { colorway: 'harbor_amber', accentColor: '#2A9D8F', raftLength: 2.00, hasRiggingKit: false, rudderAngle: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_fishing_pier_post',
    'cozy_tackle_box',
    'floating_harbor_buoy',
    'wooden_canoe_paddle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    bindAutoSkinByAxis, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['driftwood_blue', 'harbor_amber', 'mossy_cedar'], 'driftwood_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const raftLength = clamp(options.raftLength, 1.70, 2.80, 2.20);
  const hasRiggingKit = options.hasRiggingKit !== undefined ? Boolean(options.hasRiggingKit) : true;
  const rudderAngle = clamp(options.rudderAngle, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, raftLength, hasRiggingKit, rudderAngle, nightMode, scale: scaleVal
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
    driftwood_blue: {
      wood: '#9E7147', woodAlt: '#8A5E39', woodDark: '#664326',
      drum: '#2B6CB0', buoy: '#E85D2A', rope: '#C9A875',
      cloth: '#F4EAD5', iron: '#3C444F', brass: '#D4A24C', flame: '#FF9E2C'
    },
    harbor_amber: {
      wood: '#B07943', woodAlt: '#9A6738', woodDark: '#633C1F',
      drum: '#D95F2B', buoy: '#2A9D8F', rope: '#D1B17E',
      cloth: '#2C4A6E', iron: '#3A404A', brass: '#C99646', flame: '#FFB347'
    },
    mossy_cedar: {
      wood: '#7E5637', woodAlt: '#6D4A2F', woodDark: '#4B321F',
      drum: '#4A7856', buoy: '#C93B4B', rope: '#B89E72',
      cloth: '#D9E4CC', iron: '#373E45', brass: '#BA914B', flame: '#48E5C2'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.driftwood_blue;
  const flameHex = resolveHex(accentColor, pal.flame);
  const buoyHex = resolveHex(accentColor, pal.buoy);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const rDrum = 0.165 * S;
  const deckW = 1.62 * S;
  const deckD = raftLength * S;
  const drumX = deckW * 0.35;
  const drumZOff = deckD * 0.245;
  const drumLen = deckD * 0.40;
  const drumY = rDrum;
  const runnerBotY = drumY + rDrum * 0.86;
  const bottomBoardH = 0.032 * S;
  const blockH = 0.095 * S;
  const stringerH = 0.044 * S;
  const plankH = 0.038 * S;
  const blockBotY = runnerBotY + bottomBoardH - 0.006 * S;
  const stringerBotY = blockBotY + blockH - 0.006 * S;
  const plankBotY = stringerBotY + stringerH - 0.005 * S;
  const deckTopY = plankBotY + plankH;
  const plankCount = clampInt(Math.round(raftLength / 0.24), 7, 12, 9);
  const mastX = deckW * 0.35;
  const mastZ = -deckD * 0.14;
  const mastH = 1.44 * S;

  const L = strictLayout({
    S, smooth, rDrum, deckW, deckD, drumX, drumZOff, drumLen, drumY,
    runnerBotY, bottomBoardH, blockH, stringerH, plankH,
    blockBotY, stringerBotY, plankBotY, deckTopY, plankCount,
    mastX, mastZ, mastH
  });

  const matWoodMain = makeMat('mat_raft_wood_main', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodAlt = makeMat('mat_raft_wood_alt', 'wood_natural', {
    color: pal.woodAlt, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_raft_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
  });
  const matDrum = makeMat('mat_raft_drum', 'primary_surface', {
    color: pal.drum, roughness: 0.44, metalness: 0.04, weathering: 'subtle'
  });
  const matBuoy = makeMat('mat_raft_buoy', 'secondary_trim', {
    color: buoyHex, roughness: 0.52, metalness: 0.02
  });
  const matRope = makeMat('mat_raft_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matCloth = makeMat('mat_raft_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matIron = makeMat('mat_raft_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_raft_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_raft_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });
  const matFlame = makeMat('mat_raft_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.driftwood_blue;
    const fHex = rHex(applied.accentColor, p.flame);
    const bHex = rHex(applied.accentColor, p.buoy);
    if (matByName.mat_raft_wood_main) matByName.mat_raft_wood_main.color.set(p.wood);
    if (matByName.mat_raft_wood_alt) matByName.mat_raft_wood_alt.color.set(p.woodAlt);
    if (matByName.mat_raft_wood_dark) matByName.mat_raft_wood_dark.color.set(p.woodDark);
    if (matByName.mat_raft_drum) matByName.mat_raft_drum.color.set(p.drum);
    if (matByName.mat_raft_buoy) matByName.mat_raft_buoy.color.set(bHex);
    if (matByName.mat_raft_rope) matByName.mat_raft_rope.color.set(p.rope);
    if (matByName.mat_raft_cloth) matByName.mat_raft_cloth.color.set(p.cloth);
    if (matByName.mat_raft_iron) matByName.mat_raft_iron.color.set(p.iron);
    if (matByName.mat_raft_brass) matByName.mat_raft_brass.color.set(p.brass);
    if (matByName.mat_raft_flame) {
      matByName.mat_raft_flame.color.set(fHex);
      setDayEmissive(matByName.mat_raft_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_raft_flame, fHex, 1.85);
    }
  });

  const hullMeshes = [];

  // 1. Primary Under-Deck Buoyancy Pontoon Drums (4 Ribbed Barrels)
  const halfDrum = L.drumLen * 0.5;
  const rRib = L.rDrum * 1.04;
  const rRim = L.rDrum * 0.96;
  const drumProfile = [
    [0, -halfDrum],
    [rRim * 0.88, -halfDrum],
    [rRim, -halfDrum + 0.018 * S],
    [L.rDrum, -halfDrum + 0.042 * S],
    [L.rDrum, -halfDrum * 0.42],
    [rRib, -halfDrum * 0.36],
    [rRib, -halfDrum * 0.28],
    [L.rDrum, -halfDrum * 0.22],
    [L.rDrum, halfDrum * 0.22],
    [rRib, halfDrum * 0.28],
    [rRib, halfDrum * 0.36],
    [L.rDrum, halfDrum * 0.42],
    [L.rDrum, halfDrum - 0.042 * S],
    [rRim, halfDrum - 0.018 * S],
    [rRim * 0.88, halfDrum],
    [0, halfDrum]
  ];
  const drumGeo = makeLatheProfile(drumProfile, lodSeg(18, 12), null, 38);
  const bungGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.018 * S], [0.020 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);

  const strapPts = [];
  const strapSegs = 16;
  const rStrap = L.rDrum + 0.008 * S;
  for (let i = 0; i < strapSegs; i++) {
    const a = (i / strapSegs) * Math.PI * 2;
    const sy = Math.sin(a) > 0.35
      ? Math.min(rStrap * Math.sin(a) + 0.055 * S, L.stringerBotY + L.stringerH - L.drumY)
      : rStrap * Math.sin(a);
    strapPts.push([rStrap * Math.cos(a), sy, 0]);
  }
  const strapGeo = makeTaperedTube(strapPts, 0.016 * S, lodSeg(20, 12), 6, {
    closed: true, profile: 'strap', aspect: 0.42, normalHint: [0, 0, 1]
  });

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const drum = markNamedPart(makeMesh(`raft_drum_${tag}`, drumGeo, matDrum));
      drum.rotation.x = Math.PI * 0.5;
      drum.position.set(sx * L.drumX, L.drumY, sz * L.drumZOff);
      animGroup.add(drum);
      hullMeshes.push(drum);

      const bung = makeMesh(`raft_drum_bung_${tag}`, bungGeo, matIron);
      bung.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      bung.position.set(sx * L.drumX + sx * 0.045 * S, L.drumY + 0.042 * S, sz * (L.drumZOff + halfDrum - 0.004 * S));
      animGroup.add(bung);

      for (const [si, zOff] of [[1, -halfDrum * 0.58], [2, halfDrum * 0.58]]) {
        const strap = makeMesh(`raft_drum_strap_${tag}_${si}`, strapGeo, matRope);
        strap.position.set(sx * L.drumX, L.drumY, sz * L.drumZOff + zOff);
        animGroup.add(strap);
      }
    }
  }
  drumGeo.dispose(); bungGeo.dispose(); strapGeo.dispose();

  // Cradle Chocks Bridging Drums into Pallet Bottom Runners
  const chockGeo = makeRoundedBox(0.32 * S, 0.068 * S, 0.075 * S, 0.012 * S, 1, L.smooth);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const chock = makeMesh(`raft_chock_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, chockGeo, matWoodDark);
      chock.position.set(sx * L.drumX, L.runnerBotY - 0.012 * S, sz * L.drumZOff);
      animGroup.add(chock);
      hullMeshes.push(chock);
    }
  }
  chockGeo.dispose();

  // 2. Wooden Shipping Pallet Structure (Bottom Runners -> 9 Spacer Blocks -> 3 Stringers -> Top Planks)
  const runnerGeo = makeRoundedBox(0.132 * S, L.bottomBoardH, L.deckD * 0.96, 0.008 * S, 1, L.smooth);
  const stringerGeo = makeRoundedBox(0.118 * S, L.stringerH, L.deckD * 0.98, 0.008 * S, 1, L.smooth);
  const blockGeo = makeRoundedBox(0.142 * S, L.blockH, 0.142 * S, 0.012 * S, 1, L.smooth);

  const railXs = [-L.drumX, 0, L.drumX];
  const blockZs = [-L.deckD * 0.41, 0, L.deckD * 0.41];

  for (const [ri, rx] of railXs.entries()) {
    const runner = makeMesh(`pallet_runner_${ri + 1}`, runnerGeo, matWoodDark);
    runner.position.set(rx, L.runnerBotY + L.bottomBoardH * 0.5, 0);
    animGroup.add(runner);
    hullMeshes.push(runner);

    const stringer = makeMesh(`pallet_stringer_${ri + 1}`, stringerGeo, matWoodDark);
    stringer.position.set(rx, L.stringerBotY + L.stringerH * 0.5, 0);
    animGroup.add(stringer);
    hullMeshes.push(stringer);

    for (const [bi, bz] of blockZs.entries()) {
      const block = makeMesh(`pallet_block_${ri + 1}_${bi + 1}`, blockGeo, matWoodAlt);
      block.position.set(rx, L.blockBotY + L.blockH * 0.5, bz);
      animGroup.add(block);
      hullMeshes.push(block);
    }
  }
  runnerGeo.dispose(); stringerGeo.dispose(); blockGeo.dispose();

  // Top Deck Planks with Organic Driftwood Variation & Chunky Nail Heads
  const plankPitch = L.deckD / L.plankCount;
  const plankBaseD = plankPitch * 0.80;
  const nailGeo = new THREE.SphereGeometry(0.011 * S, 7, 5);
  let centerPlankMesh = null;
  const centerIdx = Math.floor(L.plankCount * 0.5);

  for (let i = 0; i < L.plankCount; i++) {
    const pz = -L.deckD * 0.5 + plankPitch * (i + 0.5);
    const wJitter = i === centerIdx ? 0 : (rand() - 0.5) * 0.05 * S;
    const pW = L.deckW + wJitter;
    const pGeo = makeRoundedBox(pW, L.plankH, plankBaseD, 0.009 * S, 1, L.smooth);
    const pMat = (i % 3 === 1) ? matWoodAlt : matWoodMain;
    const plank = makeMesh(`pallet_plank_${i + 1}`, pGeo, pMat);
    plank.position.set((rand() - 0.5) * 0.012 * S, L.plankBotY + L.plankH * 0.5, pz);
    if (i !== centerIdx) {
      plank.rotation.y = (rand() - 0.5) * 0.026;
      plank.rotation.z = (rand() - 0.5) * 0.012;
    }
    animGroup.add(plank);
    hullMeshes.push(plank);
    if (i === centerIdx) centerPlankMesh = markNamedPart(plank);
    pGeo.dispose();

    for (const nx of [-L.drumX, L.drumX]) {
      const nail = makeMesh(`pallet_nail_${i + 1}_${nx > 0 ? 'l' : 'r'}`, nailGeo, matIron);
      nail.scale.set(1, 0.45, 1);
      nail.position.set(nx, L.deckTopY + 0.002 * S, pz);
      animGroup.add(nail);
    }
  }
  nailGeo.dispose();

  // Corner Iron Reinforcement Brackets
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.052 * S, 0.11 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`raft_corner_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matIron);
      brk.position.set(sx * (L.deckW * 0.5 - 0.044 * S), L.plankBotY + L.plankH * 0.45, sz * (L.deckD * 0.5 - 0.044 * S));
      animGroup.add(brk);
    }
  }
  cornerBracketGeo.dispose();

  // Weathered Shipping Pallet Stamp Decal on Center Deck Plank
  if (centerPlankMesh) {
    const matStampDecal = makeCanvasDecal('mat_pallet_stamp_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3B2514';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#3B2514';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('EUR • RAFT-04', w * 0.5, h * 0.5, w - 34);
    }, { width: 256, height: 84, roughness: 0.78, metalness: 0.02, alphaTest: 0.15 });
    mountSurfaceDecal('pallet_deck_stamp', centerPlankMesh, matStampDecal, [0.46 * S, plankBaseD * 0.78], {
      face: '+y',
      offsetUV: [0.06 * S, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 3. Fore-Right Mooring Cleat & Coiled Hemp Rope
  const cleatX = -L.deckW * 0.34;
  const cleatZ = L.deckD * 0.36;
  const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.024 * S, 0.145 * S, 0.006 * S, 1, 2.8));
  const cleatBase = makeMesh('raft_mooring_cleat_base', cleatBaseGeo, matIron);
  cleatBase.position.set(cleatX, L.deckTopY + 0.008 * S, cleatZ);
  animGroup.add(cleatBase);
  cleatBaseGeo.dispose();

  const cleatPost = makeStrutBetween('raft_mooring_cleat_post',
    [cleatX, L.deckTopY + 0.010 * S, cleatZ],
    [cleatX, L.deckTopY + 0.064 * S, cleatZ],
    [0.022 * S, 0.018 * S], matIron, { parent: animGroup }
  );
  const cleatHorn = makeStrutBetween('raft_mooring_cleat_horn',
    [cleatX, L.deckTopY + 0.062 * S, cleatZ - 0.105 * S],
    [cleatX, L.deckTopY + 0.062 * S, cleatZ + 0.105 * S],
    [0.015 * S, 0.015 * S], matIron, { parent: animGroup }
  );
  hullMeshes.push(cleatPost, cleatHorn);

  const coilX = L.deckW * 0.28;
  const coilZ = L.deckD * 0.34;
  for (let c = 0; c < 3; c++) {
    const rCoil = (0.145 - c * 0.026) * S;
    const coilRing = makeMesh(`raft_rope_coil_${c + 1}`, new THREE.TorusGeometry(rCoil, 0.018 * S, 8, 18), matRope);
    coilRing.rotation.x = Math.PI * 0.5;
    coilRing.position.set(coilX, L.deckTopY + 0.014 * S + c * 0.024 * S, coilZ);
    animGroup.add(coilRing);
  }

  // 4. Aft Steering Oar / Rudder Assembly (Zeroed Rest Pose + Offset Sink)
  const rudderZ = -L.deckD * 0.5 - 0.045 * S;
  const transomGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.072 * S, 0.095 * S, 0.010 * S, 1, 2.8));
  const transomBracket = markNamedPart(makeMesh('raft_rudder_bracket', transomGeo, matIron));
  transomBracket.position.set(0, L.deckTopY - 0.012 * S, -L.deckD * 0.5 - 0.008 * S);
  animGroup.add(transomBracket);
  transomGeo.dispose();

  const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', animGroup, [0, L.deckTopY + 0.015 * S, rudderZ], {
    role: 'rudder_steer',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-45, 45] }
  }));
  const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_steer_offset', { rot: [0, rudderAngle * 0.68, 0] });

  const rudderShaft = makeStrutBetween('rudder_shaft',
    [0, 0.08 * S, 0],
    [0, -(L.deckTopY - 0.14 * S), -0.22 * S],
    [0.024 * S, 0.020 * S], matWoodDark, { embed: 0.015 * S, parent: rudderOffset }
  );
  const rudderTiller = makeStrutBetween('rudder_tiller_handle',
    [0, 0.065 * S, 0],
    [0, 0.135 * S, 0.44 * S],
    [0.022 * S, 0.018 * S], matWoodMain, { embed: 0.015 * S, parent: rudderOffset }
  );
  const rudderCollar = makeMesh('rudder_collar', new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.045 * S, 10), matBrass);
  rudderCollar.position.set(0, 0.055 * S, 0);
  rudderOffset.add(rudderCollar);

  const bladePts = [
    [-0.08 * S, 0.14 * S],
    [0.08 * S, 0.14 * S],
    [0.12 * S, -0.08 * S],
    [0.06 * S, -0.18 * S],
    [-0.06 * S, -0.18 * S],
    [-0.12 * S, -0.08 * S]
  ];
  const bladeGeo = makeBeveledExtrude(bladePts, 0.026 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 1 });
  const rudderBlade = markNamedPart(makeMesh('rudder_blade', bladeGeo, matWoodAlt));
  rudderBlade.position.set(0, -(L.deckTopY - 0.19 * S), -0.27 * S);
  rudderBlade.rotation.x = 0.24;
  rudderOffset.add(rudderBlade);
  bladeGeo.dispose();
  hullMeshes.push(rudderShaft, rudderTiller);

  // 5. Optional Rigging Kit (Lantern Mast + Swinging Brass Lantern + Skinned Pennant + Supply Crate + Lifebuoy)
  const mastMeshes = [];
  if (hasRiggingKit) {
    const mastSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.09 * S, 0.18 * S, 0.012 * S, 1, 2.8));
    const mastSocket = makeMesh('raft_mast_socket', mastSocketGeo, matIron);
    mastSocket.position.set(L.mastX, L.deckTopY + 0.032 * S, L.mastZ);
    animGroup.add(mastSocket);
    mastMeshes.push(mastSocket);
    mastSocketGeo.dispose();

    const mastPts = [
      [L.mastX, L.deckTopY - 0.01 * S, L.mastZ],
      [L.mastX + 0.015 * S, L.deckTopY + L.mastH * 0.35, L.mastZ - 0.015 * S],
      [L.mastX - 0.010 * S, L.deckTopY + L.mastH * 0.72, L.mastZ + 0.012 * S],
      [L.mastX - 0.025 * S, L.deckTopY + L.mastH, L.mastZ + 0.022 * S]
    ];
    const mastGeo = makeTaperedTube(mastPts, [0.044 * S, 0.039 * S, 0.033 * S, 0.026 * S], lodSeg(14, 8), 8, { capEnds: true });
    const mastPole = markNamedPart(makeMesh('raft_lantern_mast', mastGeo, matWoodDark));
    animGroup.add(mastPole);
    mastMeshes.push(mastPole);
    mastGeo.dispose();

    const braceA = makeStrutBetween('raft_mast_brace_a',
      [L.mastX - 0.24 * S, L.deckTopY - 0.005 * S, L.mastZ],
      [L.mastX + 0.006 * S, L.deckTopY + 0.42 * S, L.mastZ - 0.010 * S],
      [0.022 * S, 0.018 * S], matWoodAlt, { embed: 0.015 * S, parent: animGroup }
    );
    const braceB = makeStrutBetween('raft_mast_brace_b',
      [L.mastX, L.deckTopY - 0.005 * S, L.mastZ - 0.26 * S],
      [L.mastX + 0.010 * S, L.deckTopY + 0.38 * S, L.mastZ - 0.012 * S],
      [0.022 * S, 0.018 * S], matWoodAlt, { embed: 0.015 * S, parent: animGroup }
    );
    mastMeshes.push(braceA, braceB);

    // Cross-arm Spar & Rope Lashing
    const sparY = L.deckTopY + L.mastH * 0.86;
    const sparTipX = L.mastX - 0.46 * S;
    const sparTipZ = L.mastZ + 0.05 * S;
    const spar = makeStrutBetween('raft_mast_spar',
      [L.mastX + 0.14 * S, sparY - 0.02 * S, L.mastZ + 0.01 * S],
      [sparTipX, sparY + 0.04 * S, sparTipZ],
      [0.026 * S, 0.020 * S], matWoodMain, { embed: 0.01 * S, parent: animGroup }
    );
    mastMeshes.push(spar);

    const sparWrap = makeMesh('raft_spar_lashing', new THREE.TorusGeometry(0.044 * S, 0.013 * S, 7, 12), matRope);
    sparWrap.position.set(L.mastX - 0.015 * S, sparY, L.mastZ + 0.018 * S);
    sparWrap.rotation.set(0.7, 0.4, 0.3);
    animGroup.add(sparWrap);

    // Swinging Brass Storm Lantern
    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [sparTipX + 0.04 * S, sparY + 0.02 * S, sparTipZ], {
      role: 'lantern_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-22, 22], z: [-22, 22] },
      idleMotion: { swayAmpDeg: 5, swayHz: 0.65 }
    }));

    const hookRing = makeMesh('lantern_hook_ring', new THREE.TorusGeometry(0.026 * S, 0.006 * S, 6, 12), matBrass);
    hookRing.position.set(0, -0.022 * S, 0);
    lanternPivot.add(hookRing);

    const rLantern = 0.088 * S;
    const lanternCapGeo = makeLatheProfile([
      [0, -0.055 * S], [rLantern * 1.15, -0.055 * S], [rLantern * 0.92, -0.022 * S],
      [rLantern * 0.45, 0.012 * S], [rLantern * 0.25, 0.026 * S], [0, 0.026 * S]
    ], lodSeg(14, 10), null, 36);
    const lanternCap = makeMesh('lantern_brass_cap', lanternCapGeo, matBrass);
    lanternCap.position.set(0, -0.068 * S, 0);
    lanternPivot.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([
      [0, -0.095 * S], [rLantern * 0.72, -0.095 * S], [rLantern * 0.88, -0.02 * S],
      [rLantern * 0.78, 0.075 * S], [0, 0.075 * S]
    ], lodSeg(14, 10));
    const lanternGlass = makeMesh('lantern_glass_globe', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(0, -0.195 * S, 0);
    lanternPivot.add(lanternGlass);
    lanternGlassGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, -0.036 * S], [0.026 * S, -0.018 * S], [0.032 * S, 0.008 * S], [0.016 * S, 0.036 * S], [0, 0.052 * S]
    ], 10);
    const lanternFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
    lanternFlame.position.set(0, -0.205 * S, 0);
    lanternPivot.add(lanternFlame);
    flameGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
      [0, -0.045 * S], [rLantern * 0.82, -0.045 * S], [rLantern * 1.02, -0.015 * S],
      [rLantern * 0.92, 0.018 * S], [0, 0.018 * S]
    ], lodSeg(14, 10), null, 36);
    const lanternBase = makeMesh('lantern_brass_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(0, -0.305 * S, 0);
    lanternPivot.add(lanternBase);
    lanternBaseGeo.dispose();

    for (let g = 0; g < 4; g++) {
      const ang = (g / 4) * Math.PI * 2 + Math.PI * 0.25;
      const gx = Math.cos(ang) * rLantern * 0.96;
      const gz = Math.sin(ang) * rLantern * 0.96;
      makeStrutBetween(`lantern_guard_${g + 1}`,
        [gx, -0.118 * S, gz], [gx, -0.295 * S, gz],
        0.006 * S, matBrass, { parent: lanternPivot }
      );
    }

    // Skinned Pennant Flag at Mast Top
    const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [L.mastX - 0.022 * S, L.deckTopY + L.mastH - 0.06 * S, L.mastZ + 0.022 * S], {
      role: 'flag_sway',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y'],
      limitsDeg: { y: [-35, 35] },
      idleMotion: { swayAmpDeg: 10, swayHz: 0.9 }
    }));
    const flagGeo = makeSubdividedSheet(0.46 * S, 0.20 * S, 0.005 * S, {
      segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.24, pleatAmp: 0.016 * S, pleatCount: 2, centered: false
    });
    flagGeo.rotateZ(-Math.PI * 0.5);
    const flagRig = bindAutoSkinByAxis('raft_pennant_flag', flagGeo, matCloth, {
      boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot, shadow: false
    });
    flagRig.mesh.receiveShadow = false;
    flagGeo.dispose();

    // Aft-Right Lashed Wooden Supply Crate
    const crateW = 0.42 * S;
    const crateH = 0.30 * S;
    const crateD = 0.34 * S;
    const crateX = -L.deckW * 0.24;
    const crateZ = -L.deckD * 0.22;
    const crateGroup = makeGroup('raft_supply_crate_group');
    crateGroup.position.set(crateX, L.deckTopY, crateZ);
    crateGroup.rotation.y = 0.14;
    animGroup.add(crateGroup);

    const crateGeo = makeRoundedBox(crateW, crateH, crateD, 0.014 * S, 1, L.smooth);
    const crateMesh = markNamedPart(makeMesh('raft_supply_crate', crateGeo, matWoodAlt));
    crateMesh.position.set(0, crateH * 0.5 - 0.004 * S, 0);
    crateGroup.add(crateMesh);
    crateGeo.dispose();

    const crateTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW + 0.022 * S, 0.042 * S, crateD + 0.022 * S, 0.008 * S, 1, 2.8));
    for (const [ti, ty] of [[1, crateH * 0.18], [2, crateH * 0.84]]) {
      const trim = makeMesh(`crate_trim_${ti}`, crateTrimGeo, matWoodDark);
      trim.position.set(0, ty, 0);
      crateGroup.add(trim);
    }
    crateTrimGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.072 * S, 0.020 * S, 0.005 * S, 1, 2.8));
    const clasp = makeMesh('crate_brass_clasp', claspGeo, matBrass);
    clasp.position.set(0, crateH * 0.72, crateD * 0.5 + 0.012 * S);
    crateGroup.add(clasp);
    claspGeo.dispose();

    const matCrateLabel = makeCanvasDecal('mat_crate_label_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F4EAD5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#664326';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#2B6CB0';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BAIT & GEAR', w * 0.5, h * 0.5, w - 24);
    }, { width: 192, height: 72, roughness: 0.72, metalness: 0.02 });
    mountSurfaceDecal('crate_front_label', crateMesh, matCrateLabel, [0.22 * S, 0.085 * S], {
      face: '+z',
      offsetUV: [0, -0.02 * S],
      surfaceOffset: 0.0045 * S,
      parent: crateGroup
    });

    // Side-Mounted Lifebuoy Ring on Starboard Edge
    const rBuoy = 0.185 * S;
    const buoyGroup = makeGroup('raft_lifebuoy_group');
    buoyGroup.position.set(-L.deckW * 0.5 - 0.028 * S, L.deckTopY + 0.04 * S, L.deckD * 0.08);
    buoyGroup.rotation.set(0.06, Math.PI * 0.5, 0.14);
    animGroup.add(buoyGroup);

    const buoyRing = markNamedPart(makeMesh('raft_lifebuoy_ring', new THREE.TorusGeometry(rBuoy, 0.056 * S, 10, 20), matBuoy));
    buoyGroup.add(buoyRing);

    const bandGeo = new THREE.TorusGeometry(0.060 * S, 0.014 * S, 6, 12);
    for (let b = 0; b < 4; b++) {
      const a = (b / 4) * Math.PI * 2;
      const band = makeMesh(`lifebuoy_band_${b + 1}`, bandGeo, matCloth);
      band.position.set(Math.cos(a) * rBuoy, Math.sin(a) * rBuoy, 0);
      band.rotation.z = a;
      band.rotation.x = Math.PI * 0.5;
      buoyGroup.add(band);
    }
    bandGeo.dispose();

    const buoyRope = makeMesh('lifebuoy_grab_rope', new THREE.TorusGeometry(rBuoy + 0.064 * S, 0.009 * S, 6, 20), matRope);
    buoyGroup.add(buoyRope);
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0.06 * S, L.deckTopY, 0.04 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [-0.04 * S, L.deckTopY, L.deckD * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.deckW * 0.26, L.deckTopY, L.deckD * 0.12], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(hullMeshes, {
    name: 'col_raft_hull',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasRiggingKit && mastMeshes.length > 0) {
    addAutoCollider(mastMeshes, {
      name: 'col_raft_mast',
      type: 'box',
      parentNode: animGroup,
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