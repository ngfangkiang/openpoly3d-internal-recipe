// Asset: arena_crystal_node | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'arena_crystal_node',
  name: 'Arena Crystal Node',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'capture_objective', 'energy_conduit', 'customizable_colorway'],
  sceneTags: ['arena', 'crystal', 'node', 'pylon', 'objective', 'arcane', 'gameplay_trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the central crystal spire for floating status icons or beam VFX',
    vfx_origin: 'Center of the levitating energy core for pulse rings and capture auras',
    slot_1: 'Front plinth offering ledge for placing relics, keys, or charge cells'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_cyan',
      options: ['arcane_cyan', 'solar_amber', 'crimson_rift']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    nodeHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.6,
      max: 2.8,
      step: 0.1
    },
    shardCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasOrbitalCrown: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arcane Arena Node',
      values: { colorway: 'arcane_cyan', accentColor: '', nodeHeight: 2.2, shardCount: 4, hasOrbitalCrown: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solar Obelisk',
      values: { colorway: 'solar_amber', accentColor: '', nodeHeight: 1.6, shardCount: 2, hasOrbitalCrown: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Crimson Nexus',
      values: { colorway: 'crimson_rift', accentColor: '', nodeHeight: 2.8, shardCount: 6, hasOrbitalCrown: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Overcharged Night Node',
      values: { colorway: 'arcane_cyan', accentColor: '#00E5FF', nodeHeight: 2.3, shardCount: 5, hasOrbitalCrown: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Grounded Shard Cluster',
      values: { colorway: 'solar_amber', accentColor: '#FF9E2C', nodeHeight: 2.0, shardCount: 6, hasOrbitalCrown: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'arena_capture_pad',
    'arcane_mana_pylon',
    'rune_shield_barrier',
    'crystal_charge_cell'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_cyan', 'solar_amber', 'crimson_rift'], 'arcane_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const nodeHeight = clamp(options.nodeHeight, 1.6, 2.8, 2.2);
  const shardCount = clampInt(options.shardCount, 2, 6, 4);
  const hasOrbitalCrown = options.hasOrbitalCrown !== undefined ? Boolean(options.hasOrbitalCrown) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, nodeHeight, shardCount, hasOrbitalCrown, nightMode, scale: scaleVal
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
    arcane_cyan:  { stone: '#68717E', slate: '#474F5B', iron: '#353C46', brass: '#D4A24C', crystal: '#2699C9', core: '#00E5FF' },
    solar_amber:  { stone: '#7C746A', slate: '#554E46', iron: '#3E3833', brass: '#E0AA46', crystal: '#D97B24', core: '#FF9E2C' },
    crimson_rift: { stone: '#5E5966', slate: '#3D3945', iron: '#2C2933', brass: '#C9924A', crystal: '#C42E58', core: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_cyan;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const totalH = nodeHeight * S;
  const rBase = 0.84 * S;
  const hBase = 0.16 * S;
  const rMid = 0.68 * S;
  const hMid = 0.14 * S;
  const rCap = 0.50 * S;
  const hCap = 0.10 * S;
  const plinthTopY = hBase + hMid + hCap;
  const cradleH = 0.16 * S;
  const crystalHalfH = Math.max(0.46 * S, (totalH - plinthTopY - cradleH - 0.18 * S) * 0.5);
  const rCrystal = 0.24 * S;
  const coreY = plinthTopY + cradleH + 0.14 * S + crystalHalfH;
  const rOrbital = 0.54 * S;
  const L = strictLayout({
    S, totalH, rBase, hBase, rMid, hMid, rCap, hCap,
    plinthTopY, cradleH, crystalHalfH, rCrystal, coreY, rOrbital,
    shardCount, hasOrbitalCrown
  });

  const matStone = makeMat('mat_node_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matSlate = makeMat('mat_node_slate', 'secondary_trim', {
    color: pal.slate, roughness: 0.78, metalness: 0.05,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_node_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_node_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCrystal = makeMat('mat_crystal_facet', 'primary_surface', {
    color: pal.crystal, roughness: 0.14, metalness: 0.18,
    clearcoat: 0.65, clearcoatRoughness: 0.12,
    emissive: coreHex, emissiveIntensity: nightMode ? 0.30 : 0.10,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.10,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.30,
    nightUseAccent: true
  });
  const matCore = makeMat('mat_energy_core', 'emissive_core', {
    color: coreHex, roughness: 0.10, metalness: 0.12,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_cyan;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_node_stone) matByName.mat_node_stone.color.set(p.stone);
    if (matByName.mat_node_slate) matByName.mat_node_slate.color.set(p.slate);
    if (matByName.mat_node_iron) matByName.mat_node_iron.color.set(p.iron);
    if (matByName.mat_node_brass) matByName.mat_node_brass.color.set(p.brass);
    if (matByName.mat_crystal_facet) {
      matByName.mat_crystal_facet.color.set(p.crystal);
      setDayEmissive(matByName.mat_crystal_facet, cHex, 0.10);
      setNightEmissive(matByName.mat_crystal_facet, cHex, 0.30);
    }
    if (matByName.mat_energy_core) {
      matByName.mat_energy_core.color.set(cHex);
      setDayEmissive(matByName.mat_energy_core, cHex, 0.35);
      setNightEmissive(matByName.mat_energy_core, cHex, 1.45);
    }
  });

  const makeOctPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  // 1. Stepped Octagonal Stone Plinth (zero coplanar overlap)
  const baseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rBase), L.hBase, 0.022 * S, {
    axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2
  }));
  const baseMesh = markNamedPart(makeMesh('plinth_base', baseGeo, matStone));
  baseMesh.position.set(0, L.hBase * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const midGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rMid), L.hMid, 0.018 * S, {
    axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2
  }));
  const midMesh = markNamedPart(makeMesh('plinth_mid', midGeo, matSlate));
  midMesh.position.set(0, L.hBase + L.hMid * 0.5, 0);
  animGroup.add(midMesh);
  midGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rCap), L.hCap, 0.014 * S, {
    axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 2
  }));
  const capMesh = markNamedPart(makeMesh('plinth_cap', capGeo, matStone));
  capMesh.position.set(0, L.hBase + L.hMid + L.hCap * 0.5, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  // Brass inlay collar on plinth deck
  const ringPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    ringPts.push([Math.cos(a) * (L.rCap * 0.72), L.plinthTopY + 0.014 * S, Math.sin(a) * (L.rCap * 0.72)]);
  }
  const deckRingGeo = makeTaperedTube(ringPts, 0.024 * S, 24, 8, { closed: true, profile: 'd_trim' });
  const deckRing = markNamedPart(makeMesh('plinth_rune_ring', deckRingGeo, matBrass));
  animGroup.add(deckRing);
  deckRingGeo.dispose();

  // Central brass emitter cradle (watertight lathe)
  const cradleGeo = makeLatheProfile([
    [0, 0],
    [0.24 * S, 0],
    [0.26 * S, 0.04 * S],
    [0.19 * S, 0.09 * S],
    [0.25 * S, L.cradleH],
    [0.16 * S, L.cradleH + 0.015 * S],
    [0.12 * S, L.cradleH * 0.55],
    [0, L.cradleH * 0.52]
  ], 12);
  const cradleMesh = markNamedPart(makeMesh('emitter_cradle', cradleGeo, matIron));
  cradleMesh.position.set(0, L.plinthTopY - 0.012 * S, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, 0],
    [0.13 * S, 0],
    [0.11 * S, 0.032 * S],
    [0, 0.045 * S]
  ], 12);
  const lensMesh = markNamedPart(makeMesh('emitter_core_lens', lensGeo, matCore, false));
  lensMesh.position.set(0, L.plinthTopY + L.cradleH * 0.48, 0);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  // 2. Four Perimeter Buttress Pylons + Brass Caps + Rune Tips
  const pylonH = 0.58 * S;
  const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, pylonH, 0.24 * S, 0.024 * S, {
    segments: 2, smoothness: 2.35, taper: 0.72
  }));
  const pylonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.065 * S, 0.20 * S, 0.014 * S, {
    segments: 2, smoothness: 2.4, taper: 0.88
  }));
  const pylonRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.23 * S, 0.08 * S, 0.27 * S, 0.014 * S, {
    segments: 1, smoothness: 2.5
  }));

  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const dist = L.rMid * 0.88;
    const px = Math.cos(ang) * dist;
    const pz = Math.sin(ang) * dist;

    const pylon = markNamedPart(makeMesh(`pylon_${i + 1}`, pylonGeo, matStone));
    pylon.position.set(px, L.hBase + pylonH * 0.44, pz);
    pylon.rotation.y = -ang + Math.PI / 2;
    animGroup.add(pylon);

    const footClamp = makeMesh(`pylon_clamp_${i + 1}`, clampGeo, matBrass);
    footClamp.position.set(px, L.hBase + 0.05 * S, pz);
    footClamp.rotation.y = -ang + Math.PI / 2;
    animGroup.add(footClamp);

    const pCap = makeMesh(`pylon_cap_${i + 1}`, pylonCapGeo, matIron);
    pCap.position.set(px, L.hBase + pylonH * 0.90, pz);
    pCap.rotation.y = -ang + Math.PI / 2;
    animGroup.add(pCap);

    const pRune = makeMesh(`pylon_rune_${i + 1}`, pylonRuneGeo, matCore, false);
    pRune.position.set(px, L.hBase + pylonH * 0.98, pz);
    pRune.rotation.y = ang;
    animGroup.add(pRune);
  }
  pylonGeo.dispose(); pylonCapGeo.dispose(); pylonRuneGeo.dispose(); clampGeo.dispose();

  // 3. Asymmetric Front Capture Console (+Z) + Circular Arena Sigil Decal
  const crestH = 0.34 * S;
  const crestW = 0.32 * S;
  const crestD = 0.14 * S;
  const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(crestW, crestH, crestD, 0.020 * S, {
    segments: 2, smoothness: 2.4, taper: 0.88
  }));
  const crestHousing = markNamedPart(makeMesh('front_crest_housing', crestGeo, matSlate));
  crestHousing.position.set(0, L.hBase + crestH * 0.48, L.rMid * 0.96);
  animGroup.add(crestHousing);
  crestGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(0.095 * S, 0.014 * S, 8, 18);
  const crestBezel = makeMesh('front_crest_bezel', bezelGeo, matBrass);
  crestBezel.position.set(0, L.hBase + crestH * 0.50, L.rMid * 0.96 + crestD * 0.5 + 0.008 * S);
  animGroup.add(crestBezel);
  bezelGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_arena_sigil_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E2530';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.28);
    ctx2d.lineTo(cx + w * 0.18, cy);
    ctx2d.lineTo(cx, cy + w * 0.28);
    ctx2d.lineTo(cx - w * 0.18, cy);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('A-01', cx, cy, w * 0.55);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.25 });

  mountSurfaceDecal('front_crest_decal', crestHousing, matCrestDecal, [0.16 * S, 0.16 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Asymmetric Rear Power Relay & Curved Conduit (-Z / +X back_34 polish)
  const relayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.18 * S, 0.018 * S, {
    segments: 2, smoothness: 2.3
  }));
  const relayBox = markNamedPart(makeMesh('rear_conduit_housing', relayGeo, matIron));
  relayBox.position.set(0.18 * S, L.hBase + 0.16 * S, -L.rMid * 0.90);
  relayBox.rotation.y = -0.22;
  animGroup.add(relayBox);
  relayGeo.dispose();

  const pipeGeo = makeTaperedTube([
    [0.18 * S, L.hBase + 0.26 * S, -L.rMid * 0.86],
    [0.14 * S, L.plinthTopY + 0.10 * S, -L.rCap * 0.78],
    [0.08 * S, L.plinthTopY + 0.06 * S, -0.22 * S],
    [0.04 * S, L.plinthTopY + 0.02 * S, -0.14 * S]
  ], [0.024 * S, 0.022 * S, 0.020 * S, 0.022 * S], 14, 8, { profile: 'round' });
  const conduitPipe = markNamedPart(makeMesh('rear_conduit_pipe', pipeGeo, matBrass));
  animGroup.add(conduitPipe);
  pipeGeo.dispose();

  // 5. Peripheral Grounded Crystal Shards (structure knob: shardCount 2..6)
  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.11 * S, 0],
    [0.09 * S, 0.06 * S],
    [0, 0.06 * S]
  ], 6);

  for (let i = 0; i < L.shardCount; i++) {
    const a = (i / L.shardCount) * Math.PI * 2 + 0.38;
    const dist = L.rCap * 0.68;
    const sx = Math.cos(a) * dist;
    const sz = Math.sin(a) * dist;
    const shH = (0.34 + 0.14 * rand()) * S;
    const rShard = (0.068 + 0.018 * rand()) * S;

    const shardCollar = makeMesh(`shard_collar_${i + 1}`, collarGeo, matIron);
    shardCollar.position.set(sx, L.plinthTopY - 0.015 * S, sz);
    shardCollar.rotation.y = a;
    animGroup.add(shardCollar);

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [rShard * 0.82, 0.02 * S],
      [rShard, shH * 0.58],
      [0, shH]
    ], 6)));
    const shard = markNamedPart(makeMesh(`crystal_shard_${i + 1}`, shardGeo, matCrystal));
    shard.position.set(sx, L.plinthTopY - 0.01 * S, sz);
    shard.rotation.set(
      Math.sin(a) * (0.24 + 0.08 * rand()),
      a,
      -Math.cos(a) * (0.24 + 0.08 * rand())
    );
    animGroup.add(shard);
    shardGeo.dispose();
  }
  collarGeo.dispose();

  // 6. Central Levitating Energy Core (core_pivot, Zeroed Rest Pose)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.045, bobHz: 0.75 }
  }));

  const mainCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.crystalHalfH],
    [L.rCrystal * 0.86, -L.crystalHalfH * 0.42],
    [L.rCrystal, 0.04 * S],
    [L.rCrystal * 0.78, L.crystalHalfH * 0.52],
    [0, L.crystalHalfH]
  ], 6)));
  const mainCrystal = markNamedPart(makeMesh('crystal_main', mainCrystalGeo, matCrystal));
  mainCrystal.userData.allowFloat = true;
  corePivot.add(mainCrystal);
  mainCrystalGeo.dispose();

  // Equatorial glowing energy band + brass cage fins on the hero crystal
  const heartBandGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -0.065 * S],
    [L.rCrystal * 1.07, -0.045 * S],
    [L.rCrystal * 1.11, 0],
    [L.rCrystal * 1.07, 0.045 * S],
    [0, 0.065 * S]
  ], 6)));
  const heartBand = markNamedPart(makeMesh('crystal_heart_band', heartBandGeo, matCore, false));
  heartBand.userData.allowFloat = true;
  corePivot.add(heartBand);
  heartBandGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.24 * S, 0.068 * S, 0.008 * S, {
    segments: 1, smoothness: 2.5, taper: 0.82
  }));
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const fin = makeMesh(`crystal_cage_fin_${i + 1}`, finGeo, matBrass);
    fin.position.set(Math.cos(a) * (L.rCrystal * 1.02), 0, Math.sin(a) * (L.rCrystal * 1.02));
    fin.rotation.y = -a + Math.PI / 2;
    fin.userData.allowFloat = true;
    corePivot.add(fin);
  }
  finGeo.dispose();

  // 7. Optional Gyroscopic Orbital Crown & Energy Prongs (structure knob: hasOrbitalCrown)
  if (L.hasOrbitalCrown) {
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -20, spinAxis: 'y' }
    }));
    const ringTiltOffset = makeOffsetGroup(ringOuterPivot, 'ring_tilt_offset', { rot: [0.22, 0, -0.14] });

    const orbPts = [];
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      orbPts.push([Math.cos(a) * L.rOrbital, 0, Math.sin(a) * L.rOrbital]);
    }
    const orbRingGeo = makeTaperedTube(orbPts, 0.026 * S, 32, 8, { closed: true, profile: 'strap', aspect: 1.8 });
    const orbRing = markNamedPart(makeMesh('orbital_ring_band', orbRingGeo, matBrass));
    orbRing.userData.allowFloat = true;
    ringTiltOffset.add(orbRing);
    orbRingGeo.dispose();

    const orbClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.072 * S, 0.088 * S, 0.012 * S, {
      segments: 1, smoothness: 2.5
    }));
    const orbGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));

    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const ox = Math.cos(a) * L.rOrbital;
      const oz = Math.sin(a) * L.rOrbital;

      const orbClamp = makeMesh(`orbital_clamp_${i + 1}`, orbClampGeo, matIron);
      orbClamp.position.set(ox, 0, oz);
      orbClamp.rotation.y = -a;
      orbClamp.userData.allowFloat = true;
      ringTiltOffset.add(orbClamp);

      const orbGem = makeMesh(`orbital_gem_${i + 1}`, orbGemGeo, matCore, false);
      orbGem.position.set(Math.cos(a) * (L.rOrbital + 0.048 * S), 0, Math.sin(a) * (L.rOrbital + 0.048 * S));
      orbGem.rotation.y = -a;
      orbGem.userData.allowFloat = true;
      ringTiltOffset.add(orbGem);
    }
    orbClampGeo.dispose();
    orbGemGeo.dispose();

    // 4 curved collector prongs rising from the 4 plinth buttresses toward the crystal
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const dStart = L.rMid * 0.86;
      const dMid = L.rMid * 1.02;
      const dTip = L.rOrbital * 0.84;
      const prongGeo = makeTaperedTube([
        [Math.cos(a) * dStart, L.hBase + pylonH * 0.80, Math.sin(a) * dStart],
        [Math.cos(a) * dMid, L.coreY - L.crystalHalfH * 0.55, Math.sin(a) * dMid],
        [Math.cos(a) * dTip, L.coreY - L.crystalHalfH * 0.10, Math.sin(a) * dTip]
      ], [0.034 * S, 0.026 * S, 0.016 * S], 14, 8, { profile: 'd_trim' });
      const prong = markNamedPart(makeMesh(`collector_prong_${i + 1}`, prongGeo, matIron));
      animGroup.add(prong);
      prongGeo.dispose();
    }
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', corePivot, [0, L.crystalHalfH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('slot_1', animGroup, [0, L.plinthTopY, L.rCap * 0.78], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([baseMesh, midMesh, capMesh], {
    name: 'col_node_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(corePivot, {
    name: 'col_node_core',
    type: 'capsule',
    axis: 'y',
    parentNode: corePivot,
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