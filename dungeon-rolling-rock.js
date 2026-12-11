// Asset: dungeon_rolling_rock | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted dungeon boulder trap with recessed stone track, iron war-bands, glowing rune seals & hinged release lever.
// Rig: hinge_mechanism (lever_pivot + rotor_pivot) | Zeroed rest pose | 4-view polished.

export const meta = {
  id: 'dungeon_rolling_rock',
  name: 'Dungeon Rolling Rock Trap',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'kinetic_trap', 'triggerable_hazard', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'boulder', 'rolling_rock', 'stone', 'fantasy', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top apex of the rolling boulder for status markers or dust VFX',
    slot_1: 'Front threshold of the stone track for impact or tripwire trigger VFX',
    slot_2: 'Top of the release lever grip for interactive prompt indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_granite',
      options: ['crypt_granite', 'obsidian_rune', 'mossy_ruin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boulderRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.02
    },
    hasIronBands: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideRails: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggered: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Ironbound Crypt Boulder',
      values: { colorway: 'crypt_granite', accentColor: '', boulderRadius: 0.62, hasIronBands: true, hasSideRails: true, triggered: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Mossy Boulder',
      values: { colorway: 'mossy_ruin', accentColor: '', boulderRadius: 0.48, hasIronBands: false, hasSideRails: false, triggered: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Colossal War-Band Boulder',
      values: { colorway: 'crypt_granite', accentColor: '#FF9E2C', boulderRadius: 0.78, hasIronBands: true, hasSideRails: true, triggered: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Obsidian Trap',
      values: { colorway: 'obsidian_rune', accentColor: '#00E5FF', boulderRadius: 0.66, hasIronBands: true, hasSideRails: false, triggered: 1.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Unbanded Ruin Track',
      values: { colorway: 'mossy_ruin', accentColor: '#FF3B6B', boulderRadius: 0.56, hasIronBands: false, hasSideRails: true, triggered: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_spike_floor_trap',
    'dungeon_stone_lever',
    'dungeon_iron_brazier',
    'wooden_dungeon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_granite', 'obsidian_rune', 'mossy_ruin'], 'crypt_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boulderRadius = clamp(options.boulderRadius, 0.48, 0.78, 0.62);
  const hasIronBands = options.hasIronBands !== undefined ? Boolean(options.hasIronBands) : true;
  const hasSideRails = options.hasSideRails !== undefined ? Boolean(options.hasSideRails) : true;
  const triggered = clamp(options.triggered, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boulderRadius, hasIronBands, hasSideRails, triggered, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    crypt_granite: { rock: '#7A828E', plinth: '#5C636E', accent: '#68707C', iron: '#3A414A', brass: '#D4A24C', wood: '#8B5A32', rune: '#FF9E2C' },
    obsidian_rune: { rock: '#3B404C', plinth: '#2A2E38', accent: '#4C5264', iron: '#282E36', brass: '#B8C4D0', wood: '#5A3A22', rune: '#00E5FF' },
    mossy_ruin:    { rock: '#82867C', plinth: '#63685E', accent: '#4C7A46', iron: '#444946', brass: '#C79B4B', wood: '#7D5430', rune: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_granite;
  const runeHex = resolveHex(accentColor, pal.rune);

  const rBoulder = boulderRadius;
  const S = rBoulder / 0.62;
  const plinthH = 0.14 * S;
  const plinthW = rBoulder * 2.52;
  const plinthD = rBoulder * 2.58;
  const grooveDepth = 0.055 * S;
  const grooveFloorY = plinthH - grooveDepth;
  const boulderY = grooveFloorY + rBoulder - 0.014 * S;
  const railOffsetX = rBoulder + 0.165 * S;
  const leverX = rBoulder + 0.34 * S;
  const leverZ = rBoulder * 0.42;
  const leverHingeY = plinthH + 0.125 * S;
  const chockZ = -rBoulder * 0.88;
  const rCap = rBoulder * 0.34;
  const capH = 0.075 * S;
  const rBand = rBoulder * 0.988;

  const L = strictLayout({
    S, rBoulder, plinthH, plinthW, plinthD, grooveDepth, grooveFloorY,
    boulderY, railOffsetX, leverX, leverZ, leverHingeY, chockZ, rCap, capH, rBand,
    hasIronBands, hasSideRails
  });

  const matRock = makeMat('mat_rock_stone', 'stone_mineral', {
    color: pal.rock, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matPlinth = makeMat('mat_track_stone', 'stone_mineral', {
    color: pal.plinth, roughness: 0.86, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matAccent = makeMat('mat_stone_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.82, metalness: 0.04, microKind: 'stone'
  });
  const matIron = makeMat('mat_iron_band', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matWood = makeMat('mat_lever_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matRune = makeMat('mat_rune_glow', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_granite;
    const eHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_rock_stone) matByName.mat_rock_stone.color.set(p.rock);
    if (matByName.mat_track_stone) matByName.mat_track_stone.color.set(p.plinth);
    if (matByName.mat_stone_accent) matByName.mat_stone_accent.color.set(p.accent);
    if (matByName.mat_iron_band) matByName.mat_iron_band.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_lever_wood) matByName.mat_lever_wood.color.set(p.wood);
    if (matByName.mat_rune_glow) {
      matByName.mat_rune_glow.color.set(eHex);
      setDayEmissive(matByName.mat_rune_glow, eHex, 0.22);
      setNightEmissive(matByName.mat_rune_glow, eHex, 1.45);
    }
  });

  // 1. Stone Trap Plinth & Recessed Rolling Track
  const plinthGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, 0.18 * S, L.grooveDepth, 0.018 * S, { upAxis: '+y' })
  );
  const plinthMesh = markNamedPart(makeMesh('trap_stone_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.plinthH + 0.022 * S, 0.18 * S, 0.016 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cMesh = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matAccent);
      cMesh.position.set(sx * (L.plinthW * 0.5 - 0.08 * S), (L.plinthH + 0.022 * S) * 0.5, sz * (L.plinthD * 0.5 - 0.08 * S));
      animGroup.add(cMesh);

      const cRiv = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      cRiv.position.set(sx * (L.plinthW * 0.5 - 0.08 * S), L.plinthH + 0.026 * S, sz * (L.plinthD * 0.5 - 0.08 * S));
      animGroup.add(cRiv);
    }
  }
  cornerGeo.dispose();

  const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, L.plinthD - 0.38 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const runner = makeMesh(`track_runner_${sx > 0 ? 'l' : 'r'}`, runnerGeo, matIron);
    runner.position.set(sx * L.rBoulder * 0.36, L.grooveFloorY + 0.006 * S, 0);
    animGroup.add(runner);
  }
  runnerGeo.dispose();

  // Rear Chock Block & Iron Stopper Claws (Back 3/4 polish)
  const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0], [0.16 * S, 0], [0.09 * S, 0.19 * S], [-0.12 * S, 0.24 * S]],
    L.rBoulder * 1.12, 0.014 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }
  ));
  const chockMesh = markNamedPart(makeMesh('rear_chock_block', chockGeo, matAccent));
  chockMesh.position.set(0, L.grooveFloorY - 0.01 * S, L.chockZ);
  animGroup.add(chockMesh);
  chockGeo.dispose();

  const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.22 * S, 0.11 * S, 0.012 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const claw = makeMesh(`chock_clamp_${sx > 0 ? 'l' : 'r'}`, clawGeo, matIron);
    claw.position.set(sx * L.rBoulder * 0.40, L.grooveFloorY + 0.11 * S, L.chockZ - 0.04 * S);
    animGroup.add(claw);
  }
  clawGeo.dispose();

  // Front Threshold Trigger Strip & Hazard Decal
  const threshGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBoulder * 1.32, 0.024 * S, 0.11 * S, 0.008 * S, 1, 2.5));
  const threshMesh = markNamedPart(makeMesh('front_trigger_strip', threshGeo, matIron));
  threshMesh.position.set(0, L.plinthH + 0.006 * S, L.plinthD * 0.5 - 0.095 * S);
  animGroup.add(threshMesh);
  threshGeo.dispose();

  const runeBarGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  for (const [ri, rx] of [[-1, -0.30], [0, 0], [1, 0.30]]) {
    const rNode = makeMesh(`front_rune_gem_${ri + 2}`, runeBarGeo, matRune, false);
    rNode.scale.set(1.6, 0.55, 0.8);
    rNode.position.set(rx * L.rBoulder, L.plinthH + 0.022 * S, L.plinthD * 0.5 - 0.095 * S);
    animGroup.add(rNode);
  }
  runeBarGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_trap_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2D34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRAP · ROLL', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('trap_front_decal', plinthMesh, matHazardDecal, [0.46 * S, 0.09 * S], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Optional Heavy Side Guide Rails & Rune Pylons
  if (L.hasSideRails) {
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.24 * S, L.plinthD - 0.34 * S, 0.018 * S, 2, 2.4, 0.86));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.09 * S, 0.11 * S, 0.012 * S, 1, 2.5));
    const pylonGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const rail = markNamedPart(makeMesh(`side_rail_${side}`, railGeo, matAccent));
      rail.position.set(sx * L.railOffsetX, L.plinthH + 0.105 * S, -0.04 * S);
      animGroup.add(rail);

      for (const [ci, cz] of [[1, -0.52], [2, 0.44]]) {
        const cl = makeMesh(`rail_clamp_${side}_${ci}`, clampGeo, matIron);
        cl.position.set(sx * L.railOffsetX, L.plinthH + 0.045 * S, cz * L.rBoulder);
        animGroup.add(cl);
      }

      const pylonGem = makeMesh(`rail_pylon_gem_${side}`, pylonGemGeo, matRune, false);
      pylonGem.position.set(sx * L.railOffsetX, L.plinthH + 0.255 * S, L.plinthD * 0.5 - 0.25 * S);
      animGroup.add(pylonGem);
    }
    railGeo.dispose(); clampGeo.dispose(); pylonGemGeo.dispose();
  }

  // 3. Hinged Release Lever Assembly (Mandatory hinge_mechanism pivot)
  const leverBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.26 * S, 0.016 * S, 2, 2.5));
  const leverBase = markNamedPart(makeMesh('lever_housing', leverBaseGeo, matIron));
  leverBase.position.set(L.leverX, L.plinthH + 0.055 * S, L.leverZ);
  animGroup.add(leverBase);
  leverBaseGeo.dispose();

  const gearPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, 0], [0.068 * S, 0], [0.068 * S, 0.022 * S], [0.048 * S, 0.028 * S], [0, 0.028 * S]], 12
  ));
  const gearPlate = makeMesh('lever_side_plate', gearPlateGeo, matBrass);
  gearPlate.rotation.z = -Math.PI * 0.5;
  gearPlate.position.set(L.leverX + 0.072 * S, L.leverHingeY, L.leverZ);
  animGroup.add(gearPlate);
  gearPlateGeo.dispose();

  makeStrutBetween('lever_linkage_rod',
    [L.leverX - 0.04 * S, L.plinthH + 0.065 * S, L.leverZ - 0.08 * S],
    [L.rBoulder * 0.42, L.grooveFloorY + 0.09 * S, L.chockZ + 0.04 * S],
    [0.020 * S, 0.018 * S], matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverHingeY, L.leverZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: triggered
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_throw_offset', { rot: [(-0.55 + triggered * 1.10), 0, 0] });

  const shaftGeo = makeTaperedTube([[0, -0.02 * S, 0], [0, 0.30 * S, 0]], [0.022 * S, 0.018 * S], 8, 8);
  const shaftMesh = markNamedPart(makeMesh('lever_shaft', shaftGeo, matIron));
  leverOffset.add(shaftMesh);
  shaftGeo.dispose();

  const gripGeo = makeLatheProfile(
    [[0, -0.095 * S], [0.026 * S, -0.09 * S], [0.032 * S, -0.04 * S], [0.032 * S, 0.04 * S], [0.026 * S, 0.09 * S], [0, 0.095 * S]], 12
  );
  const gripMesh = markNamedPart(makeMesh('lever_grip', gripGeo, matWood));
  gripMesh.rotation.z = Math.PI * 0.5;
  gripMesh.position.set(0, 0.30 * S, 0);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  const leverGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const leverGem = makeMesh('lever_crystal_pommel', leverGemGeo, matRune, false);
  leverGem.position.set(0, 0.355 * S, 0);
  leverOffset.add(leverGem);
  leverGemGeo.dispose();

  // 4. Hero Rolling Boulder (Zeroed rotor_pivot centered at boulder axis)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.boulderY, 0], {
    role: 'boulder_roll',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'x' }
  }));
  const boulderOffset = makeOffsetGroup(rotorPivot, 'boulder_roll_offset', { rot: [triggered * Math.PI * 0.65, 0, 0] });

  const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBoulder, {
    wSeg: 14, hSeg: 10, amp: 0.085, freq: 2.8, scaleX: 1.0, scaleY: 0.98, scaleZ: 1.02, seed: 42
  })));
  const boulderMesh = markNamedPart(makeMesh('boulder_core', boulderGeo, matRock));
  boulderOffset.add(boulderMesh);
  boulderGeo.dispose();

  // Secondary Sculpted Crags & Strata Outcrops (All 4 views)
  const cragDirs = [
    [0.52, 0.58, 0.44, 0.32], [-0.55, 0.48, 0.48, 0.30],
    [0.48, -0.50, 0.52, 0.29], [-0.46, 0.52, -0.54, 0.31],
    [0.54, -0.44, -0.50, 0.30], [-0.50, -0.54, -0.46, 0.28]
  ];
  for (let i = 0; i < cragDirs.length; i++) {
    const [dx, dy, dz, rFrac] = cragDirs[i];
    const cragGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBoulder * rFrac, {
      wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.1, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05, seed: 100 + i * 13
    })));
    const crag = makeMesh(`boulder_crag_${i + 1}`, cragGeo, i % 2 === 0 ? matAccent : matRock);
    crag.position.set(dx * L.rBoulder * 0.78, dy * L.rBoulder * 0.78, dz * L.rBoulder * 0.78);
    crag.rotation.set((rand() - 0.5) * 0.12, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.12);
    boulderOffset.add(crag);
    cragGeo.dispose();
  }

  // Carved Axial Rune Medallions on +/-X Poles + Circular Rune Decals
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, 0], [L.rCap, 0], [L.rCap * 0.96, L.capH * 0.65], [L.rCap * 0.82, L.capH], [0, L.capH]], 16
  ));
  const rimGeo = new THREE.TorusGeometry(L.rCap * 0.88, 0.018 * S, 8, 18);
  const poleGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));

  const matRuneDecal = makeCanvasDecal('mat_boulder_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#363C46';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.78, h * 0.68);
    ctx2d.lineTo(w * 0.22, h * 0.68);
    ctx2d.closePath();
    ctx2d.stroke();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.45, metalness: 0.15 });

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const cap = markNamedPart(makeMesh(`boulder_rune_cap_${side}`, capGeo, matPlinth));
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * L.rBoulder * 0.88, 0, 0);
    boulderOffset.add(cap);

    const rim = makeMesh(`boulder_rune_rim_${side}`, rimGeo, matBrass);
    rim.rotation.y = Math.PI * 0.5;
    rim.position.set(sx * (L.rBoulder * 0.88 + L.capH * 0.55), 0, 0);
    boulderOffset.add(rim);

    mountSurfaceDecal(`boulder_rune_decal_${side}`, cap, matRuneDecal, [L.rCap * 1.46, L.rCap * 1.46], {
      face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.005 * S, parent: boulderOffset
    });

    const pGem = makeMesh(`boulder_pole_gem_${side}`, poleGemGeo, matRune, false);
    pGem.position.set(sx * (L.rBoulder * 0.88 + L.capH + 0.015 * S), 0, 0);
    boulderOffset.add(pGem);
  }
  capGeo.dispose(); rimGeo.dispose(); poleGemGeo.dispose();

  // Equatorial Glowing Rune Crystals (Localized <= 10% accent budget)
  const veinGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const vg = makeMesh(`boulder_rune_vein_${i + 1}`, veinGemGeo, matRune, false);
    vg.position.set(0, Math.sin(ang) * L.rBoulder * 0.96, Math.cos(ang) * L.rBoulder * 0.96);
    vg.rotation.set(ang, 0, 0);
    boulderOffset.add(vg);
  }
  veinGemGeo.dispose();

  // Optional Forged Iron War-Bands, Rivets & Crusher Studs
  if (L.hasIronBands) {
    const ringPtsA = [];
    const ringPtsB = [];
    const steps = 20;
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      ringPtsA.push([0, Math.cos(a) * L.rBand, Math.sin(a) * L.rBand]);
      ringPtsB.push([Math.sin(a) * (L.rBand + 0.009 * S) * 0.52, Math.cos(a) * (L.rBand + 0.009 * S), Math.sin(a) * (L.rBand + 0.009 * S) * 0.854]);
    }
    const bandGeoA = bakeConvexEdgeHighlight(makeTaperedTube(ringPtsA, 0.042 * S, 24, 6, { closed: true, profile: 'strap', aspect: 0.45 }));
    const bandMeshA = markNamedPart(makeMesh('boulder_iron_band_main', bandGeoA, matIron));
    boulderOffset.add(bandMeshA);
    bandGeoA.dispose();

    const bandGeoB = bakeConvexEdgeHighlight(makeTaperedTube(ringPtsB, 0.036 * S, 24, 6, { closed: true, profile: 'strap', aspect: 0.45 }));
    const bandMeshB = markNamedPart(makeMesh('boulder_iron_band_cross', bandGeoB, matIron));
    boulderOffset.add(bandMeshB);
    bandGeoB.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.042 * S, 0.088 * S, 4)));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const ny = Math.cos(a);
      const nz = Math.sin(a);
      const stud = makeMesh(`boulder_crusher_stud_${i + 1}`, studGeo, matBrass);
      stud.position.set(0, ny * (L.rBand + 0.028 * S), nz * (L.rBand + 0.028 * S));
      stud.rotation.x = a;
      boulderOffset.add(stud);

      const briv = makeMesh(`boulder_band_rivet_${i + 1}`, rivetGeo, matBrass);
      const ra = a + Math.PI / 6;
      briv.position.set(0, Math.cos(ra) * (L.rBand + 0.018 * S), Math.sin(ra) * (L.rBand + 0.018 * S));
      boulderOffset.add(briv);
    }
    studGeo.dispose();
  }
  rivetGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('top_stack', boulderOffset, [0, L.rBoulder + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH + 0.02 * S, L.plinthD * 0.5 - 0.095 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('slot_2', leverOffset, [0, 0.36 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addCollider({
    name: 'col_boulder_sphere',
    type: 'sphere',
    parentNode: rotorPivot,
    center: [0, 0, 0],
    radius: L.rBoulder * 1.03,
    layer: 'prop'
  });
  addAutoCollider(plinthMesh, {
    name: 'col_trap_plinth',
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