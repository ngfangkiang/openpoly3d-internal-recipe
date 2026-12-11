// Asset: glass_alembic_still | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Persona: arcane_dungeon_trap / clinical_lab_pro

export const meta = {
  id: 'glass_alembic_still',
  name: 'Glass Alembic Still',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_station', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['alchemy', 'alembic', 'still', 'laboratory', 'potion', 'crafting', 'glass', 'distillery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Primary alchemical burner firebox chamber for flame or arcane heat VFX',
    slot_1: 'Distillate receiving flask mouth for potion drop or vapor status VFX',
    slot_2: 'Auxiliary side reagent rack slot for small vial or herb pickups',
    top_stack: 'Top of alembic helm dome for small arcane charm or status indicator'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_alchemist',
      options: ['arcane_alchemist', 'royal_apothecary', 'verdigris_scholar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    apparatusWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.74,
      max: 1.16,
      step: 0.04
    },
    hasCondenserAndVials: {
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
      label: 'Arcane Alchemist Still',
      values: { colorway: 'arcane_alchemist', accentColor: '', apparatusWidth: 0.92, hasCondenserAndVials: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Apprentice Bench Retort',
      values: { colorway: 'verdigris_scholar', accentColor: '', apparatusWidth: 0.74, hasCondenserAndVials: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Apothecary Distillery',
      values: { colorway: 'royal_apothecary', accentColor: '', apparatusWidth: 1.16, hasCondenserAndVials: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Elixir Boil',
      values: { colorway: 'arcane_alchemist', accentColor: '#00E5FF', apparatusWidth: 0.96, hasCondenserAndVials: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Simple Verdigris Cucurbit',
      values: { colorway: 'verdigris_scholar', accentColor: '#FF9E2C', apparatusWidth: 1.08, hasCondenserAndVials: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'alchemist_mortar_pestle',
    'glowing_potion_rack',
    'arcane_herb_planter',
    'brass_balance_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_alchemist', 'royal_apothecary', 'verdigris_scholar'], 'arcane_alchemist');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const apparatusWidth = clamp(options.apparatusWidth, 0.74, 1.16, 0.92);
  const hasCondenserAndVials = options.hasCondenserAndVials !== undefined ? Boolean(options.hasCondenserAndVials) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, apparatusWidth, hasCondenserAndVials, openAmount, nightMode, scale: scaleVal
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
    arcane_alchemist: {
      wood: '#6E4726', stone: '#525964', brass: '#D4A24C', copper: '#C87544',
      iron: '#3A414A', glass: '#8FD3F4', cork: '#B8895A', elixir: '#00E5FF', flame: '#FF9E2C'
    },
    royal_apothecary: {
      wood: '#8B5A32', stone: '#645D6E', brass: '#E6B84C', copper: '#D9824E',
      iron: '#3E3846', glass: '#A4E2F9', cork: '#C49566', elixir: '#FF3B6B', flame: '#FFCA3A'
    },
    verdigris_scholar: {
      wood: '#5A3A22', stone: '#4E5B58', brass: '#4F9E84', copper: '#B86E48',
      iron: '#2E3638', glass: '#98E4D8', cork: '#A87C51', elixir: '#3FB950', flame: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_alchemist;
  const elixirHex = resolveHex(accentColor, pal.elixir);

  const S = scaleVal;
  const baseW = apparatusWidth * S;
  const baseH = 0.11 * S;
  const baseD = 0.56 * S;
  const footH = 0.036 * S;
  const deckTopY = footH + baseH;

  // Left: Furnace & Boiling Cucurbit Flask; Right: Condenser Column & Receiver Vessel
  const boilX = -baseW * 0.25;
  const recvX = baseW * 0.25;
  const rFurnace = 0.165 * S;
  const furnaceH = 0.22 * S;
  const furnaceTopY = deckTopY + furnaceH;

  const rBoilBelly = 0.168 * S;
  const boilBaseY = furnaceTopY - 0.025 * S;
  const boilNeckTopY = boilBaseY + 0.36 * S;
  const helmTopY = boilNeckTopY + 0.16 * S;

  const rCondenser = 0.092 * S;
  const condStandH = 0.14 * S;
  const condBaseY = deckTopY + condStandH;
  const condH = 0.26 * S;
  const condTopY = condBaseY + condH;

  const rRecvBelly = 0.118 * S;
  const recvBaseY = deckTopY + 0.024 * S;
  const recvTopY = recvBaseY + 0.25 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, deckTopY,
    boilX, recvX, rFurnace, furnaceH, furnaceTopY,
    rBoilBelly, boilBaseY, boilNeckTopY, helmTopY,
    rCondenser, condStandH, condBaseY, condH, condTopY,
    rRecvBelly, recvBaseY, recvTopY,
    hasCondenserAndVials, openAmount, smoothness: roleProfile.smoothness || 2.4
  });

  const matWood = makeMat('mat_still_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matStone = makeMat('mat_still_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.03, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_still_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCopper = makeMat('mat_still_copper', 'secondary_trim', {
    color: pal.copper, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_still_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
  });
  const matCork = makeMat('mat_still_cork', 'organic_skin', {
    color: pal.cork, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cork'
  });
  const matGlass = makeMat('mat_still_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.42, depthWrite: false,
    transparentLayer: 'outer', hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08
  });
  const matElixir = makeMat('mat_still_elixir', 'emissive_core', {
    color: elixirHex, roughness: 0.14, metalness: 0.12,
    emissive: elixirHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
    dayEmissive: elixirHex, dayEmissiveIntensity: 0.24,
    nightEmissive: elixirHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_still_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.16, metalness: 0.10,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.32,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_alchemist;
    const eHex = rHex(applied.accentColor, p.elixir);
    if (matByName.mat_still_wood) matByName.mat_still_wood.color.set(p.wood);
    if (matByName.mat_still_stone) matByName.mat_still_stone.color.set(p.stone);
    if (matByName.mat_still_brass) matByName.mat_still_brass.color.set(p.brass);
    if (matByName.mat_still_copper) matByName.mat_still_copper.color.set(p.copper);
    if (matByName.mat_still_iron) matByName.mat_still_iron.color.set(p.iron);
    if (matByName.mat_still_cork) matByName.mat_still_cork.color.set(p.cork);
    if (matByName.mat_still_glass) matByName.mat_still_glass.color.set(p.glass);
    if (matByName.mat_still_elixir) {
      matByName.mat_still_elixir.color.set(eHex);
      setDayEmissive(matByName.mat_still_elixir, eHex, 0.24);
      setNightEmissive(matByName.mat_still_elixir, eHex, 1.35);
    }
    if (matByName.mat_still_flame) {
      matByName.mat_still_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_still_flame, p.flame, 0.32);
      setNightEmissive(matByName.mat_still_flame, p.flame, 1.45);
    }
  });

  // 1. Primary Base Plinth, Feet & Corner Brass Brackets
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.96
  }));
  const plinthMesh = markNamedPart(makeMesh('alembic_workbench_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stoneTrayGeo = makeRecessedPanel(L.baseW * 0.90, 0.028 * S, L.baseD * 0.84, 0.028 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' });
  const stoneTray = markNamedPart(makeMesh('alembic_spill_tray', stoneTrayGeo, matStone));
  stoneTray.position.set(0, L.deckTopY + 0.006 * S, 0);
  animGroup.add(stoneTray);
  stoneTrayGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH + 0.012 * S, 0.11 * S, 0.012 * S, 2, 2.5));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.012 * S, 0.056 * S, 0.010 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`plinth_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.065 * S), (L.footH + 0.012 * S) * 0.5, sz * (L.baseD * 0.5 - 0.065 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`plinth_corner_${tag}`, cornerBracketGeo, matBrass);
      bracket.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(bracket);
    }
  }
  footGeo.dispose();
  cornerBracketGeo.dispose();

  // Front Brass Nameplate & Decal on Plinth
  const matPlaqueDecal = makeCanvasDecal('mat_alembic_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1D12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALEMBIC · VII', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.38 });
  mountSurfaceDecal('plinth_front_plaque', plinthMesh, matPlaqueDecal, [0.24 * S, 0.056 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 2. Left Station: Copper Brazier Furnace, Recessed Firebox & Hinged Hatch Door
  const furnaceGeo = makeLatheProfile([
    [0, 0],
    [L.rFurnace * 0.92, 0],
    [L.rFurnace * 1.02, L.furnaceH * 0.18],
    [L.rFurnace * 0.88, L.furnaceH * 0.55],
    [L.rFurnace * 0.96, L.furnaceH * 0.86],
    [L.rFurnace * 1.06, L.furnaceH],
    [0, L.furnaceH]
  ], 24);
  const furnaceMesh = markNamedPart(makeMesh('furnace_brazier_body', furnaceGeo, matCopper));
  furnaceMesh.position.set(L.boilX, L.deckTopY, 0);
  animGroup.add(furnaceMesh);
  furnaceGeo.dispose();

  // Recessed Firebox Cavity on Front (+Z) of Furnace
  const fireboxW = 0.145 * S;
  const fireboxH = 0.115 * S;
  const fireboxD = 0.065 * S;
  const fireboxY = L.deckTopY + L.furnaceH * 0.44;
  const fireboxZ = L.rFurnace * 0.82;
  const fireboxGeo = makeRecessedPanel(fireboxW, fireboxH, fireboxD, 0.018 * S, 0.042 * S, 0.006 * S, { upAxis: '+z' });
  const fireboxMesh = markNamedPart(makeMesh('furnace_firebox_frame', fireboxGeo, matIron));
  fireboxMesh.position.set(L.boilX, fireboxY, fireboxZ);
  animGroup.add(fireboxMesh);
  fireboxGeo.dispose();

  // Glowing Alchemical Ember Core Inside Firebox
  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 1)));
  const emberMesh = markNamedPart(makeMesh('furnace_ember_core', emberGeo, matFlame, false));
  emberMesh.scale.set(1.25, 0.85, 0.75);
  emberMesh.position.set(L.boilX, fireboxY - 0.008 * S, fireboxZ - 0.006 * S);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  // Hinged Firebox Door (`lid_pivot` per `hinge_mechanism` contract, opens around -X downward/upward)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [
    L.boilX,
    fireboxY + fireboxH * 0.44,
    fireboxZ + fireboxD * 0.48
  ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: L.openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openAmount * 1.35, 0, 0] });

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(fireboxW * 0.84, fireboxH * 0.82, 0.018 * S, 0.006 * S, 2, 2.4));
  const hatchMesh = markNamedPart(makeMesh('furnace_hatch_door', hatchGeo, matBrass));
  hatchMesh.position.set(0, -fireboxH * 0.40, 0.008 * S);
  lidOffset.add(hatchMesh);
  hatchGeo.dispose();

  const hatchKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5));
  const hatchKnob = makeMesh('furnace_hatch_handle', hatchKnobGeo, matIron);
  hatchKnob.position.set(0, -fireboxH * 0.64, 0.020 * S);
  lidOffset.add(hatchKnob);
  hatchKnobGeo.dispose();

  // Rear Chimney Vent Pipe on Furnace (-Z view detail)
  const chimneyGeo = makeTaperedTube([
    [L.boilX, L.deckTopY + L.furnaceH * 0.55, -L.rFurnace * 0.78],
    [L.boilX, L.deckTopY + L.furnaceH * 0.72, -L.rFurnace * 1.18],
    [L.boilX, L.deckTopY + L.furnaceH * 1.38, -L.rFurnace * 1.22]
  ], [0.028 * S, 0.026 * S, 0.034 * S], 12, 10, { capEnds: true });
  const chimneyMesh = markNamedPart(makeMesh('furnace_rear_chimney', chimneyGeo, matIron));
  animGroup.add(chimneyMesh);
  chimneyGeo.dispose();

  // 3 Brass Tripod Support Struts around Boiling Cucurbit
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const x0 = L.boilX + Math.cos(ang) * (L.rFurnace * 0.98);
    const z0 = Math.sin(ang) * (L.rFurnace * 0.98);
    const x1 = L.boilX + Math.cos(ang) * (L.rBoilBelly * 1.02);
    const z1 = Math.sin(ang) * (L.rBoilBelly * 1.02);
    makeStrutBetween(
      `cucurbit_tripod_strut_${i + 1}`,
      [x0, L.deckTopY + 0.02 * S, z0],
      [x1, L.boilBaseY + 0.14 * S, z1],
      [0.016 * S, 0.013 * S],
      matBrass,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 3. Boiling Cucurbit Glass Flask, Inner Glowing Liquid, Brass Belly Band & Alembic Helm
  const boilLiquidGeo = makeLatheProfile([
    [0, 0.018 * S],
    [L.rBoilBelly * 0.58, 0.018 * S],
    [L.rBoilBelly * 0.84, 0.085 * S],
    [L.rBoilBelly * 0.78, 0.155 * S],
    [0, 0.162 * S]
  ], 24);
  const boilLiquidMesh = markNamedPart(makeMesh('cucurbit_liquid_core', boilLiquidGeo, matElixir, false));
  boilLiquidMesh.position.set(L.boilX, L.boilBaseY, 0);
  animGroup.add(boilLiquidMesh);
  boilLiquidGeo.dispose();

  // Rising Vapor Bubbles inside Cucurbit
  const bubbleGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  for (const [bi, bx, by, bz, bScale] of [
    [1, -0.032, 0.185, 0.022, 1.0],
    [2, 0.028, 0.235, -0.018, 0.82],
    [3, -0.008, 0.285, 0.012, 0.68]
  ]) {
    const bubble = makeMesh(`cucurbit_vapor_bubble_${bi}`, bubbleGeo, matElixir, false);
    bubble.scale.setScalar(bScale);
    bubble.position.set(L.boilX + bx * S, L.boilBaseY + by * S, bz * S);
    animGroup.add(bubble);
  }
  bubbleGeo.dispose();

  // Outer Glass Cucurbit Flask (Closed watertight glass)
  const cucurbitGeo = makeLatheProfile([
    [0, 0],
    [L.rBoilBelly * 0.62, 0],
    [L.rBoilBelly * 0.98, 0.08 * S],
    [L.rBoilBelly, 0.15 * S],
    [L.rBoilBelly * 0.74, 0.23 * S],
    [L.rBoilBelly * 0.36, 0.29 * S],
    [L.rBoilBelly * 0.34, L.boilNeckTopY - L.boilBaseY],
    [0, L.boilNeckTopY - L.boilBaseY]
  ], 28);
  const cucurbitMesh = markNamedPart(makeMesh('cucurbit_glass_flask', cucurbitGeo, matGlass, false));
  cucurbitMesh.position.set(L.boilX, L.boilBaseY, 0);
  animGroup.add(cucurbitMesh);
  cucurbitGeo.dispose();

  // Brass Equatorial Clamping Ring around Cucurbit Belly
  const bellyBandGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rBoilBelly * 1.04, -0.018 * S],
    [L.rBoilBelly * 1.06, 0],
    [L.rBoilBelly * 1.04, 0.018 * S],
    [0, 0.018 * S]
  ], 24);
  const bellyBandMesh = markNamedPart(makeMesh('cucurbit_brass_collar', bellyBandGeo, matBrass));
  bellyBandMesh.position.set(L.boilX, L.boilBaseY + 0.145 * S, 0);
  animGroup.add(bellyBandMesh);
  bellyBandGeo.dispose();

  // Brass Neck Joint Collar & Alembic Onion Dome Helm (Chapitel)
  const neckJointGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rBoilBelly * 0.44, -0.022 * S],
    [L.rBoilBelly * 0.48, 0],
    [L.rBoilBelly * 0.44, 0.022 * S],
    [0, 0.022 * S]
  ], 22);
  const neckJointMesh = markNamedPart(makeMesh('alembic_neck_collar', neckJointGeo, matBrass));
  neckJointMesh.position.set(L.boilX, L.boilNeckTopY, 0);
  animGroup.add(neckJointMesh);
  neckJointGeo.dispose();

  const helmH = L.helmTopY - L.boilNeckTopY;
  const helmGeo = makeLatheProfile([
    [0, 0],
    [L.rBoilBelly * 0.40, 0],
    [L.rBoilBelly * 0.68, helmH * 0.36],
    [L.rBoilBelly * 0.56, helmH * 0.72],
    [L.rBoilBelly * 0.20, helmH * 0.92],
    [0, helmH]
  ], 24);
  const helmMesh = markNamedPart(makeMesh('alembic_distill_helm', helmGeo, matGlass, false));
  helmMesh.position.set(L.boilX, L.boilNeckTopY, 0);
  animGroup.add(helmMesh);
  helmGeo.dispose();

  // Cork Stopper & Brass Finial Cap on Top of Alembic Helm
  const stopperGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.028 * S, -0.012 * S],
    [0.036 * S, 0.026 * S],
    [0.022 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 16);
  const stopperMesh = markNamedPart(makeMesh('alembic_top_stopper', stopperGeo, matCork));
  stopperMesh.position.set(L.boilX, L.helmTopY - 0.008 * S, 0);
  animGroup.add(stopperMesh);
  stopperGeo.dispose();

  // 4. Swan-Neck Vapor Delivery Tube (Rooster Beak / Spout) Bridging Left Helm to Right Station
  const beakStart = [L.boilX + L.rBoilBelly * 0.42, L.boilNeckTopY + helmH * 0.48, 0];
  const beakApex = [(L.boilX + L.recvX) * 0.5, L.helmTopY + 0.045 * S, 0];
  const beakEnd = L.hasCondenserAndVials
    ? [L.recvX, L.condTopY - 0.012 * S, 0]
    : [L.recvX, L.recvTopY - 0.015 * S, 0];

  const swanNeckGeo = makeTaperedTube([
    [L.boilX, L.boilNeckTopY + helmH * 0.44, 0],
    beakStart,
    beakApex,
    [L.recvX - 0.05 * S, beakEnd[1] + 0.055 * S, 0],
    beakEnd
  ], [0.028 * S, 0.024 * S, 0.020 * S, 0.017 * S, 0.015 * S], 20, 12, { capEnds: true });
  const swanNeckMesh = markNamedPart(makeMesh('alembic_swan_neck_tube', swanNeckGeo, matCopper));
  animGroup.add(swanNeckMesh);
  swanNeckGeo.dispose();

  // Central Structural Arch Bridge Bracket + Round Pressure Gauge Decal + Rotary Valve Wheel
  const pillarX = (L.boilX + L.recvX) * 0.5;
  const pillarH = L.boilNeckTopY + 0.04 * S - L.deckTopY;
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, pillarH, 0.054 * S, 0.010 * S, 2, 2.4));
  const pillarMesh = markNamedPart(makeMesh('center_support_column', pillarGeo, matIron));
  pillarMesh.position.set(pillarX, L.deckTopY + pillarH * 0.5, -0.035 * S);
  animGroup.add(pillarMesh);
  pillarGeo.dispose();

  makeStrutBetween(
    'swan_neck_clamp_strut',
    [pillarX, L.deckTopY + pillarH - 0.02 * S, -0.035 * S],
    [beakApex[0], beakApex[1], 0],
    [0.018 * S, 0.016 * S],
    matBrass,
    { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
  );

  // Cylindrical Pressure Manometer Bezel (Rotated so flat cap faces +Z)
  const rGauge = 0.052 * S;
  const gaugeDepth = 0.028 * S;
  const gaugeY = L.deckTopY + pillarH * 0.64;
  const gaugeZ = 0.008 * S;
  const gaugeBezelGeo = makeLatheProfile([
    [0, -gaugeDepth * 0.5],
    [rGauge, -gaugeDepth * 0.5],
    [rGauge * 1.04, 0],
    [rGauge, gaugeDepth * 0.5],
    [0, gaugeDepth * 0.5]
  ], 24);
  gaugeBezelGeo.rotateX(Math.PI / 2);
  const gaugeMesh = markNamedPart(makeMesh('pressure_manometer_bezel', gaugeBezelGeo, matBrass));
  gaugeMesh.position.set(pillarX, gaugeY, gaugeZ);
  animGroup.add(gaugeMesh);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_alembic_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let a = -120; a <= 120; a += 30) {
      const rad = (a - 90) * (Math.PI / 180);
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(rad) * (w * 0.32), cy + Math.sin(rad) * (h * 0.32));
      ctx2d.lineTo(cx + Math.cos(rad) * (w * 0.41), cy + Math.sin(rad) * (h * 0.41));
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.22, cy - h * 0.20);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAR', cx, cy + h * 0.22, w * 0.5);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.10 });
  mountSurfaceDecal('manometer_dial_face', gaugeMesh, matGaugeDecal, [rGauge * 1.72, rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Articulated Steam Valve Wheel (`lever_pivot` on central column)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    pillarX,
    L.deckTopY + pillarH * 0.34,
    0.012 * S
  ], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] },
    defaultOpenRatio: L.openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_turn_offset', { rot: [0, 0, L.openAmount * Math.PI] });

  const valveRimGeo = new THREE.TorusGeometry(0.044 * S, 0.008 * S, 8, 18);
  const valveRim = markNamedPart(makeMesh('steam_valve_handwheel', valveRimGeo, matCopper));
  valveRim.position.set(0, 0, 0.012 * S);
  leverOffset.add(valveRim);
  valveRimGeo.dispose();

  const valveHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.4));
  const valveHub = makeMesh('steam_valve_hub', valveHubGeo, matBrass);
   leverOffset.add(valveHub);
  valveHubGeo.dispose();

  // 5. Right Station: Optional Serpentine Condenser Column + Distillate Receiving Flask
  if (L.hasCondenserAndVials) {
    // Condenser Stand Tripod & Glass Jacket Column
    const condStandBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rCondenser * 0.95, 0],
      [L.rCondenser * 0.72, L.condStandH * 0.35],
      [L.rCondenser * 0.42, L.condStandH],
      [L.rCondenser * 0.92, L.condStandH],
      [0, L.condStandH]
    ], 20);
    const condStandMesh = markNamedPart(makeMesh('condenser_pedestal_stand', condStandBaseGeo, matIron));
    condStandMesh.position.set(L.recvX, L.deckTopY, -0.075 * S);
    animGroup.add(condStandMesh);
    condStandBaseGeo.dispose();

    // Helical Copper Cooling Coil inside Condenser Column
    const coilPts = [];
    const turns = 3.5;
    const samples = 28;
    for (let i = 0; i <= samples; i++) {
      const t = i / samples;
      const ang = t * turns * Math.PI * 2;
      const rCoil = L.rCondenser * 0.56;
      coilPts.push([
        L.recvX + Math.cos(ang) * rCoil,
        L.condTopY - 0.024 * S - t * (L.condH - 0.048 * S),
        -0.075 * S + Math.sin(ang) * rCoil
      ]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.012 * S, 36, 8, { capEnds: true });
    const coilMesh = markNamedPart(makeMesh('condenser_helical_coil', coilGeo, matCopper));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    // Outer Glass Condenser Jacket & Brass End Caps
    const condGlassGeo = makeLatheProfile([
      [0, 0],
      [L.rCondenser, 0],
      [L.rCondenser, L.condH],
      [0, L.condH]
    ], 22);
    const condGlassMesh = markNamedPart(makeMesh('condenser_glass_jacket', condGlassGeo, matGlass, false));
    condGlassMesh.position.set(L.recvX, L.condBaseY, -0.075 * S);
    animGroup.add(condGlassMesh);
    condGlassGeo.dispose();

    const condCapGeo = makeLatheProfile([
      [0, -0.014 * S],
      [L.rCondenser * 1.08, -0.014 * S],
      [L.rCondenser * 1.08, 0.014 * S],
      [0, 0.014 * S]
    ], 22);
    for (const [ci, cy] of [[1, L.condBaseY], [2, L.condTopY]]) {
      const cap = makeMesh(`condenser_brass_cap_${ci}`, condCapGeo, matBrass);
      cap.position.set(L.recvX, cy, -0.075 * S);
      animGroup.add(cap);
    }
    condCapGeo.dispose();

    // Drip Spout from Condenser Base into Front Receiving Flask
    const dripSpoutGeo = makeTaperedTube([
      [L.recvX, L.condBaseY + 0.01 * S, -0.075 * S],
      [L.recvX, L.recvTopY + 0.025 * S, 0.02 * S],
      [L.recvX, L.recvTopY - 0.015 * S, 0.075 * S]
    ], [0.014 * S, 0.012 * S, 0.010 * S], 10, 8, { capEnds: true });
    const dripSpout = makeMesh('condenser_drip_spout', dripSpoutGeo, matBrass);
    animGroup.add(dripSpout);
    dripSpoutGeo.dispose();

    // Front Side Wooden Vial Rack + 2 Corked Reagent Vials (Sum-of-Radii Spaced)
    const rackX = 0.02 * S;
    const rackZ = L.baseD * 0.28;
    const rackFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.075 * S, 0.068 * S, 0.008 * S, 2, 2.4));
    const rackFrame = markNamedPart(makeMesh('reagent_vial_rack', rackFrameGeo, matWood));
    rackFrame.position.set(rackX, L.deckTopY + 0.038 * S, rackZ);
    animGroup.add(rackFrame);
    rackFrameGeo.dispose();

    const vialLiquidGeo = makeLatheProfile([
      [0, 0.008 * S],
      [0.018 * S, 0.008 * S],
      [0.018 * S, 0.065 * S],
      [0, 0.065 * S]
    ], 14);
    const vialGlassGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.022 * S, 0.095 * S],
      [0.015 * S, 0.115 * S],
      [0, 0.115 * S]
    ], 16);
    const vialCorkGeo = makeLatheProfile([
      [0, 0],
      [0.013 * S, 0],
      [0.016 * S, 0.022 * S],
      [0, 0.022 * S]
    ], 12);

    for (const [vi, vx] of [[1, -0.042 * S], [2, 0.042 * S]]) {
      const vLiq = makeMesh(`reagent_vial_liquid_${vi}`, vialLiquidGeo, vi === 1 ? matElixir : matFlame, false);
      vLiq.position.set(rackX + vx, L.deckTopY + 0.022 * S, rackZ);
      animGroup.add(vLiq);

      const vGlass = makeMesh(`reagent_vial_glass_${vi}`, vialGlassGeo, matGlass, false);
      vGlass.position.set(rackX + vx, L.deckTopY + 0.022 * S, rackZ);
      animGroup.add(vGlass);

      const vCork = makeMesh(`reagent_vial_cork_${vi}`, vialCorkGeo, matCork);
      vCork.position.set(rackX + vx, L.deckTopY + 0.132 * S, rackZ);
      animGroup.add(vCork);
    }
    vialLiquidGeo.dispose();
    vialGlassGeo.dispose();
    vialCorkGeo.dispose();
  }

  // Distillate Receiving Flask (Seated on Brass Ring Coaster on Right Side)
  const recvZ = L.hasCondenserAndVials ? 0.075 * S : 0;
  const coasterGeo = makeLatheProfile([
    [0, 0],
    [L.rRecvBelly * 0.88, 0],
    [L.rRecvBelly * 0.94, 0.028 * S],
    [0, 0.028 * S]
  ], 22);
  const coasterMesh = markNamedPart(makeMesh('receiver_brass_coaster', coasterGeo, matBrass));
  coasterMesh.position.set(L.recvX, L.deckTopY, recvZ);
  animGroup.add(coasterMesh);
  coasterGeo.dispose();

  const recvLiquidGeo = makeLatheProfile([
    [0, 0.014 * S],
    [L.rRecvBelly * 0.62, 0.014 * S],
    [L.rRecvBelly * 0.84, 0.068 * S],
    [L.rRecvBelly * 0.72, 0.115 * S],
    [0, 0.120 * S]
  ], 22);
  const recvLiquidMesh = markNamedPart(makeMesh('receiver_distillate_liquid', recvLiquidGeo, matElixir, false));
  recvLiquidMesh.position.set(L.recvX, L.recvBaseY, recvZ);
  animGroup.add(recvLiquidMesh);
  recvLiquidGeo.dispose();

  const recvFlaskH = L.recvTopY - L.recvBaseY;
  const recvFlaskGeo = makeLatheProfile([
    [0, 0],
    [L.rRecvBelly * 0.66, 0],
    [L.rRecvBelly, recvFlaskH * 0.34],
    [L.rRecvBelly * 0.88, recvFlaskH * 0.58],
    [L.rRecvBelly * 0.34, recvFlaskH * 0.82],
    [L.rRecvBelly * 0.38, recvFlaskH],
    [0, recvFlaskH]
  ], 24);
  const recvFlaskMesh = markNamedPart(makeMesh('receiver_glass_flask', recvFlaskGeo, matGlass, false));
  recvFlaskMesh.position.set(L.recvX, L.recvBaseY, recvZ);
  animGroup.add(recvFlaskMesh);
  recvFlaskGeo.dispose();

  const recvLipGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rRecvBelly * 0.44, -0.010 * S],
    [L.rRecvBelly * 0.44, 0.010 * S],
    [0, 0.010 * S]
  ], 20);
  const recvLipMesh = makeMesh('receiver_neck_collar', recvLipGeo, matBrass);
  recvLipMesh.position.set(L.recvX, L.recvTopY, recvZ);
  animGroup.add(recvLipMesh);
  recvLipGeo.dispose();

  // 6. Standard Hardware Interface Sockets & Physics Colliders
  addSocket('interior_socket', animGroup, [L.boilX, fireboxY, fireboxZ], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.recvX, L.recvTopY + 0.015 * S, recvZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [0.02 * S, L.deckTopY + 0.08 * S, L.baseD * 0.28], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [L.boilX, L.helmTopY + 0.036 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_alembic_still_base',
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