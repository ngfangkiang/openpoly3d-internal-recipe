// Asset: alchemy_distillation_coil | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi alchemy distillation apparatus with spirit burner, hinged alembic hatch,
// helical copper condenser coil, optional borosilicate cooling jacket, pressure gauge & elixir decanter.

export const meta = {
  id: 'alchemy_distillation_coil',
  name: 'Alchemy Distillation Coil',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'openable_container', 'customizable_colorway'],
  sceneTags: ['alchemy', 'distillation', 'coil', 'crafting', 'potion', 'laboratory', 'fantasy', 'steampunk'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside boiler reagent chamber for herbs, crystals, or catalyst pickups',
    slot_1: 'Right brass drip cradle for receiving potion vials or flasks',
    top_stack: 'Top finial pad of the hinged alembic lid for small props or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'copper_alchemist',
      options: ['copper_alchemist', 'arcane_obsidian', 'gilded_apothecary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilTurns: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasCoolingJacket: {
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Copper Alchemist Coil',
      values: { colorway: 'copper_alchemist', accentColor: '', coilTurns: 5, hasCoolingJacket: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open-Air Still',
      values: { colorway: 'gilded_apothecary', accentColor: '', coilTurns: 3, hasCoolingJacket: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Apothecary Tower',
      values: { colorway: 'gilded_apothecary', accentColor: '#FF9E2C', coilTurns: 7, hasCoolingJacket: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Night Distillation',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', coilTurns: 6, hasCoolingJacket: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Exposed Obsidian Condenser',
      values: { colorway: 'arcane_obsidian', accentColor: '#FF3B6B', coilTurns: 5, hasCoolingJacket: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'alchemy_potion_rack',
    'alchemist_mortar_pestle',
    'arcane_ingredient_cabinet',
    'bubbling_elixir_cauldron'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['copper_alchemist', 'arcane_obsidian', 'gilded_apothecary'], 'copper_alchemist');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilTurns = clampInt(options.coilTurns, 3, 7, 5);
  const hasCoolingJacket = options.hasCoolingJacket !== undefined ? Boolean(options.hasCoolingJacket) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coilTurns, hasCoolingJacket, openAmount, nightMode, scale: scaleVal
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
    copper_alchemist: {
      wood: '#7C4F2B',
      stone: '#5E646E',
      copper: '#C86F43',
      brass: '#D4A24C',
      iron: '#3A414A',
      glass: '#9AD8F0',
      cork: '#B08454',
      elixir: '#3CE69A',
      flame: '#FF9E2C',
      valveGrip: '#C93B4B'
    },
    arcane_obsidian: {
      wood: '#463A4E',
      stone: '#3D4250',
      copper: '#9B6B8A',
      brass: '#9EAAC0',
      iron: '#282E38',
      glass: '#8FBFF5',
      cork: '#7A6352',
      elixir: '#00E5FF',
      flame: '#9B5CFF',
      valveGrip: '#2F6FD6'
    },
    gilded_apothecary: {
      wood: '#683D22',
      stone: '#7A746A',
      copper: '#D8824A',
      brass: '#E6B84C',
      iron: '#423934',
      glass: '#BCE8E2',
      cork: '#BA905C',
      elixir: '#FF3B6B',
      flame: '#FFAE38',
      valveGrip: '#3B8C5A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.copper_alchemist;
  const elixirHex = resolveHex(accentColor, pal.elixir);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const baseW = 1.04 * S;
  const baseH = 0.14 * S;
  const baseD = 0.62 * S;
  const footH = 0.042 * S;
  const deckY = footH + baseH - 0.026 * S;

  const boilerX = -0.31 * S;
  const rHearth = 0.145 * S;
  const hearthH = 0.135 * S;
  const rBoiler = 0.142 * S;
  const boilerCenterY = deckY + hearthH + 0.145 * S;
  const rBoilerNeck = 0.056 * S;
  const boilerNeckTopY = boilerCenterY + rBoiler + 0.105 * S;

  const coilX = 0.06 * S;
  const coilSpanH = (0.34 + (coilTurns - 3) * 0.058) * S;
  const coilBaseH = 0.095 * S;
  const coilBotY = deckY + coilBaseH + 0.03 * S;
  const coilTopY = coilBotY + coilSpanH;
  const rCoil = 0.098 * S;
  const rCoilTube = 0.0145 * S;
  const rJacket = 0.138 * S;
  const rJacketFlange = 0.156 * S;

  const receiverX = 0.365 * S;
  const rCradle = 0.088 * S;
  const cradleH = 0.052 * S;
  const rReceiver = 0.072 * S;
  const receiverBaseY = deckY + cradleH - 0.008 * S;

  const rGaugeOuter = 0.046 * S;
  const rGaugeFace = 0.037 * S;
  const gaugeDepth = 0.026 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, deckY,
    boilerX, rHearth, hearthH, rBoiler, boilerCenterY, rBoilerNeck, boilerNeckTopY,
    coilX, coilTurns, coilSpanH, coilBaseH, coilBotY, coilTopY, rCoil, rCoilTube, rJacket, rJacketFlange,
    receiverX, rCradle, cradleH, rReceiver, receiverBaseY,
    rGaugeOuter, rGaugeFace, gaugeDepth
  });

  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matCopper = makeMat('mat_copper_coil', 'metal_hardware', {
    color: pal.copper, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.27, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.35, metalness: 0.54, hdrMetalness: 0.86
  });
  const matCork = makeMat('mat_cork', 'primary_surface', {
    color: pal.cork, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cork'
  });
  const matValveGrip = makeMat('mat_valve_grip', 'secondary_trim', {
    color: pal.valveGrip, roughness: 0.44, metalness: 0.06
  });
  const matGlass = makeMat('mat_glass_clear', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matElixir = makeMat('mat_elixir_core', 'emissive_core', {
    color: elixirHex, roughness: 0.14, metalness: 0.10,
    emissive: elixirHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: elixirHex, dayEmissiveIntensity: 0.24,
    nightEmissive: elixirHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBurnerCore = makeMat('mat_burner_core', 'emissive_core', {
    color: flameHex, roughness: 0.16, metalness: 0.08,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.copper_alchemist;
    const eHex = rHex(applied.accentColor, p.elixir);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_copper_coil) matByName.mat_copper_coil.color.set(p.copper);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_cork) matByName.mat_cork.color.set(p.cork);
    if (matByName.mat_valve_grip) matByName.mat_valve_grip.color.set(p.valveGrip);
    if (matByName.mat_glass_clear) matByName.mat_glass_clear.color.set(p.glass);
    if (matByName.mat_elixir_core) {
      matByName.mat_elixir_core.color.set(eHex);
      setDayEmissive(matByName.mat_elixir_core, eHex, 0.24);
      setNightEmissive(matByName.mat_elixir_core, eHex, 1.45);
    }
    if (matByName.mat_burner_core) {
      matByName.mat_burner_core.color.set(fHex);
      setDayEmissive(matByName.mat_burner_core, fHex, 0.35);
      setNightEmissive(matByName.mat_burner_core, fHex, 1.65);
    }
  });

  // 1. Primary Plinth Workbench Base + Feet + Corner Hardware
  const plinthGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.052 * S, 0.028 * S, 0.016 * S, { upAxis: '+y' });
  const plinthMesh = markNamedPart(makeMesh('alchemy_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.footH + 0.008 * S, 0.105 * S, 0.014 * S, 2, 2.4));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.010 * S, 0.056 * S, 0.010 * S, 2, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`plinth_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.062 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.5 - 0.062 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`plinth_bracket_${tag}`, bracketGeo, matBrass);
      bracket.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`plinth_rivet_${tag}`, rivetGeo, matCopper);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.65, sz * (L.baseD * 0.5 + 0.010 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose(); bracketGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_alchemy_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B25A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F7DF9E';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALEMBIC NO. VII', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 80, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('plinth_front_plaque', plinthMesh, matPlaqueDecal, [0.30 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Left Station: Spirit Burner Brazier, Energy Core, Retort Flask & Hinged Reagent Lid
  const hearthGeo = makeLatheProfile([
    [0, 0],
    [L.rHearth, 0],
    [L.rHearth * 1.04, 0.025 * S],
    [L.rHearth * 0.90, L.hearthH * 0.55],
    [L.rHearth * 0.98, L.hearthH * 0.85],
    [L.rHearth * 0.86, L.hearthH],
    [L.rHearth * 0.56, L.hearthH],
    [L.rHearth * 0.48, L.hearthH * 0.52],
    [0, L.hearthH * 0.48]
  ], lodSeg(18, 12));
  const hearthMesh = markNamedPart(makeMesh('spirit_burner_hearth', hearthGeo, matStone));
  hearthMesh.position.set(L.boilerX, L.deckY - 0.006 * S, 0);
  animGroup.add(hearthMesh);
  hearthGeo.dispose();

  const hearthBand = makeMesh('hearth_brass_band', new THREE.TorusGeometry(L.rHearth * 0.96, 0.012 * S, 8, lodSeg(18, 12)), matBrass);
  hearthBand.rotation.x = Math.PI * 0.5;
  hearthBand.position.set(L.boilerX, L.deckY + L.hearthH * 0.82, 0);
  animGroup.add(hearthBand);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.boilerX, L.deckY + L.hearthH * 0.82, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.2 }
  }));
  const flameCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const flameCrystal = makeMesh('spirit_flame_crystal', flameCrystalGeo, matBurnerCore, false);
  flameCrystal.scale.set(0.85, 1.32, 0.85);
  flameCrystal.position.set(0, 0.024 * S, 0);
  corePivot.add(flameCrystal);
  flameCrystalGeo.dispose();

  const gimbalRingY = L.boilerCenterY - L.rBoiler * 0.24;
  const gimbalRing = makeMesh('boiler_gimbal_ring', new THREE.TorusGeometry(L.rBoiler * 1.06, 0.014 * S, 8, lodSeg(20, 12)), matIron);
  gimbalRing.rotation.x = Math.PI * 0.5;
  gimbalRing.position.set(L.boilerX, gimbalRingY, 0);
  animGroup.add(gimbalRing);

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const pA = [L.boilerX + Math.cos(ang) * L.rHearth * 0.82, L.deckY + L.hearthH * 0.88, Math.sin(ang) * L.rHearth * 0.82];
    const pB = [L.boilerX + Math.cos(ang) * L.rBoiler * 1.05, gimbalRingY, Math.sin(ang) * L.rBoiler * 1.05];
    makeStrutBetween(`boiler_tripod_strut_${i + 1}`, pA, pB, [0.011 * S, 0.010 * S], matIron, {
      embed: 0.014 * S, radialSeg: 8, parent: animGroup
    });
  }

  const boilerLiquidGeo = makeLatheProfile([
    [0, -L.rBoiler * 0.84],
    [L.rBoiler * 0.62, -L.rBoiler * 0.72],
    [L.rBoiler * 0.86, -L.rBoiler * 0.30],
    [L.rBoiler * 0.84, L.rBoiler * 0.14],
    [L.rBoiler * 0.76, L.rBoiler * 0.20],
    [0, L.rBoiler * 0.22]
  ], lodSeg(18, 12));
  const boilerLiquid = markNamedPart(makeMesh('boiler_elixir_liquid', boilerLiquidGeo, matElixir, false));
  boilerLiquid.position.set(L.boilerX, L.boilerCenterY, 0);
  animGroup.add(boilerLiquid);
  boilerLiquidGeo.dispose();

  const bubbleGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.5, seed: 11 });
  for (const [bi, bx, by, bz] of [[1, -0.04, 0.03, 0.03], [2, 0.035, 0.04, -0.02], [3, 0.005, 0.055, 0.015]]) {
    const bub = makeMesh(`boiler_bubble_${bi}`, bubbleGeo, matElixir, false);
    bub.position.set(L.boilerX + bx * S, L.boilerCenterY + by * S, bz * S);
    animGroup.add(bub);
  }
  bubbleGeo.dispose();

  const boilerGlassGeo = makeLatheProfile([
    [0, -L.rBoiler],
    [L.rBoiler * 0.72, -L.rBoiler * 0.84],
    [L.rBoiler, -L.rBoiler * 0.22],
    [L.rBoiler * 0.96, L.rBoiler * 0.34],
    [L.rBoiler * 0.56, L.rBoiler * 0.86],
    [L.rBoilerNeck, L.rBoiler + 0.02 * S],
    [L.rBoilerNeck, L.boilerNeckTopY - L.boilerCenterY],
    [0, L.boilerNeckTopY - L.boilerCenterY]
  ], lodSeg(22, 14));
  const boilerGlass = markNamedPart(makeMesh('boiler_retort_glass', boilerGlassGeo, matGlass, false));
  boilerGlass.position.set(L.boilerX, L.boilerCenterY, 0);
  animGroup.add(boilerGlass);
  boilerGlassGeo.dispose();

  const neckCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rBoilerNeck * 1.38, 0],
    [L.rBoilerNeck * 1.46, 0.018 * S],
    [L.rBoilerNeck * 1.34, 0.052 * S],
    [L.rBoilerNeck * 1.44, 0.068 * S],
    [0, 0.068 * S]
  ], lodSeg(18, 12));
  const neckCollar = markNamedPart(makeMesh('alembic_neck_collar', neckCollarGeo, matBrass));
  neckCollar.position.set(L.boilerX, L.boilerNeckTopY - 0.054 * S, 0);
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  // Hinged Alembic Reagent Hatch (lid_pivot at rear rim Z <= baseCenter.z, opens around -X)
  const lidHingeZ = -L.rBoilerNeck * 1.25;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.boilerX, L.boilerNeckTopY + 0.012 * S, lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidDomeGeo = makeLatheProfile([
    [0, 0],
    [L.rBoilerNeck * 1.36, 0],
    [L.rBoilerNeck * 1.30, 0.026 * S],
    [L.rBoilerNeck * 0.92, 0.066 * S],
    [L.rBoilerNeck * 0.42, 0.088 * S],
    [L.rBoilerNeck * 0.48, 0.102 * S],
    [0, 0.104 * S]
  ], lodSeg(18, 12));
  const lidDome = markNamedPart(makeMesh('alembic_reagent_lid', lidDomeGeo, matCopper));
  lidDome.position.set(0, 0, -lidHingeZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  const hingeKnuckle = makeMesh('alembic_lid_hinge', hingeKnuckleGeo, matIron);
  hingeKnuckle.position.set(0, 0.004 * S, 0);
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lidLatch = makeMesh('alembic_lid_latch', new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 10), matBrass);
  lidLatch.position.set(0, 0.014 * S, -lidHingeZ + L.rBoilerNeck * 1.34);
  lidOffset.add(lidLatch);

  // 3. Center-Right Hero: Helical Copper Distillation Coil & Condenser Tower
  const coilPedestalGeo = makeLatheProfile([
    [0, 0],
    [L.rJacketFlange * 1.06, 0],
    [L.rJacketFlange * 1.02, 0.028 * S],
    [L.rJacketFlange * 0.88, L.coilBaseH * 0.62],
    [L.rJacketFlange, L.coilBaseH * 0.82],
    [L.rJacketFlange, L.coilBaseH],
    [0, L.coilBaseH]
  ], lodSeg(20, 12));
  const coilPedestal = markNamedPart(makeMesh('condenser_base_flange', coilPedestalGeo, matIron));
  coilPedestal.position.set(L.coilX, L.deckY - 0.006 * S, 0);
  animGroup.add(coilPedestal);
  coilPedestalGeo.dispose();

  const coilCrownGeo = makeLatheProfile([
    [0, 0],
    [L.rJacketFlange, 0],
    [L.rJacketFlange, 0.032 * S],
    [L.rJacketFlange * 0.86, 0.052 * S],
    [L.rCoil * 0.52, 0.068 * S],
    [L.rCoil * 0.56, 0.088 * S],
    [0, 0.090 * S]
  ], lodSeg(20, 12));
  const coilCrown = markNamedPart(makeMesh('condenser_top_crown', coilCrownGeo, matBrass));
  coilCrown.position.set(L.coilX, L.coilTopY + 0.012 * S, 0);
  animGroup.add(coilCrown);
  coilCrownGeo.dispose();

  const tieRodCount = 3;
  const rTieRing = L.rJacketFlange * 0.88;
  for (let i = 0; i < tieRodCount; i++) {
    const ang = (i / tieRodCount) * Math.PI * 2 + Math.PI / 6;
    const tx = L.coilX + Math.cos(ang) * rTieRing;
    const tz = Math.sin(ang) * rTieRing;
    makeStrutBetween(`condenser_tie_rod_${i + 1}`, [tx, L.deckY + L.coilBaseH - 0.008 * S, tz], [tx, L.coilTopY + 0.032 * S, tz], 0.0085 * S, matBrass, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });
    const capNut = makeMesh(`condenser_tie_nut_${i + 1}`, rivetGeo, matCopper);
    capNut.position.set(tx, L.coilTopY + 0.052 * S, tz);
    animGroup.add(capNut);
  }
  rivetGeo.dispose();

  // Helical Copper Coil
  const helixSteps = L.coilTurns * 14;
  const coilPts = [
    [L.coilX, L.coilTopY + 0.042 * S, 0],
    [L.coilX + L.rCoil * 0.55, L.coilTopY + 0.010 * S, 0]
  ];
  for (let i = 0; i <= helixSteps; i++) {
    const t = i / helixSteps;
    const theta = t * L.coilTurns * Math.PI * 2;
    coilPts.push([
      L.coilX + Math.cos(theta) * L.rCoil,
      L.coilTopY - t * L.coilSpanH,
      Math.sin(theta) * L.rCoil
    ]);
  }
  coilPts.push([L.coilX + L.rCoil * 0.52, L.coilBotY - 0.022 * S, 0]);
  coilPts.push([L.coilX, L.coilBotY - 0.042 * S, 0]);

  const coilGeo = makeTaperedTube(coilPts, L.rCoilTube, lodSeg(helixSteps + 8, 28), lodSeg(8, 6));
  const coilMesh = markNamedPart(makeMesh('copper_distillation_coil', coilGeo, matCopper));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  // Central brass spine rod inside coil for mechanical rigidity
  makeStrutBetween('condenser_center_spine', [L.coilX, L.coilBotY - 0.03 * S, 0], [L.coilX, L.coilTopY + 0.03 * S, 0], 0.012 * S, matIron, {
    embed: 0.014 * S, radialSeg: 8, parent: animGroup
  });

  // Optional Borosilicate Cooling Jacket + Rear Coolant Return Manifold
  if (hasCoolingJacket) {
    const jacketH = (L.coilTopY + 0.018 * S) - (L.deckY + L.coilBaseH - 0.004 * S);
    const jacketGeo = makeLatheProfile([
      [0, 0],
      [L.rJacket, 0],
      [L.rJacket, jacketH],
      [0, jacketH]
    ], lodSeg(22, 14));
    const jacketMesh = markNamedPart(makeMesh('condenser_cooling_jacket', jacketGeo, matGlass, false));
    jacketMesh.position.set(L.coilX, L.deckY + L.coilBaseH - 0.004 * S, 0);
    animGroup.add(jacketMesh);
    jacketGeo.dispose();

    const midBand = makeMesh('jacket_mid_band', new THREE.TorusGeometry(L.rJacket + 0.006 * S, 0.009 * S, 8, lodSeg(22, 14)), matBrass);
    midBand.rotation.x = Math.PI * 0.5;
    midBand.position.set(L.coilX, L.coilBotY + L.coilSpanH * 0.5, 0);
    animGroup.add(midBand);

    const rearZ = -L.rJacketFlange - 0.052 * S;
    const returnPipePts = [
      [L.coilX, L.coilTopY + 0.025 * S, -L.rJacketFlange * 0.72],
      [L.coilX, L.coilTopY + 0.025 * S, rearZ],
      [L.coilX, L.deckY + L.coilBaseH * 0.55, rearZ],
      [L.coilX, L.deckY + L.coilBaseH * 0.55, -L.rJacketFlange * 0.72]
    ];
    const returnPipeGeo = makeTaperedTube(returnPipePts, 0.012 * S, lodSeg(18, 12), 8);
    const returnPipe = markNamedPart(makeMesh('rear_coolant_return_pipe', returnPipeGeo, matBrass));
    animGroup.add(returnPipe);
    returnPipeGeo.dispose();

    const handwheelY = L.coilBotY + L.coilSpanH * 0.45;
    const handwheel = makeMesh('rear_shutoff_handwheel', new THREE.TorusGeometry(0.042 * S, 0.008 * S, 8, 14), matValveGrip);
    handwheel.position.set(L.coilX, handwheelY, rearZ - 0.028 * S);
    animGroup.add(handwheel);
    makeStrutBetween('rear_handwheel_stem', [L.coilX, handwheelY, rearZ], [L.coilX, handwheelY, rearZ - 0.028 * S], 0.008 * S, matBrass, {
      embed: 0.008 * S, radialSeg: 8, parent: animGroup
    });
  }

  // 4. Swan-Neck Vapor Bridge + Circular Pressure Gauge
  const apexY = Math.max(L.boilerNeckTopY, L.coilTopY) + 0.14 * S;
  const bridgeMidX = (L.boilerX + L.coilX) * 0.5;
  const bridgePts = [
    [L.boilerX + L.rBoilerNeck * 0.85, L.boilerNeckTopY - 0.022 * S, 0],
    [L.boilerX + L.rBoilerNeck * 1.55, L.boilerNeckTopY + 0.055 * S, 0],
    [bridgeMidX, apexY, 0],
    [L.coilX - 0.04 * S, L.coilTopY + 0.125 * S, 0],
    [L.coilX, L.coilTopY + 0.072 * S, 0]
  ];
  const bridgeGeo = makeTaperedTube(bridgePts, [0.020 * S, 0.018 * S, 0.017 * S, 0.016 * S, 0.016 * S], lodSeg(22, 14), 10);
  const bridgeMesh = markNamedPart(makeMesh('swan_neck_vapor_bridge', bridgeGeo, matCopper));
  animGroup.add(bridgeMesh);
  bridgeGeo.dispose();

  const gaugeHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.048 * S, 0.052 * S, 0.008 * S, 1, 2.8));
  const gaugeHub = makeMesh('vapor_pressure_hub', gaugeHubGeo, matBrass);
  gaugeHub.position.set(bridgeMidX, apexY - 0.008 * S, 0);
  animGroup.add(gaugeHub);
  gaugeHubGeo.dispose();

  const gaugeZ = 0.036 * S;
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rGaugeOuter * 0.86, 0],
    [L.rGaugeOuter, L.gaugeDepth * 0.25],
    [L.rGaugeOuter, L.gaugeDepth * 0.85],
    [L.rGaugeFace, L.gaugeDepth],
    [0, L.gaugeDepth]
  ], lodSeg(18, 12));
  const gaugeMesh = markNamedPart(makeMesh('pressure_gauge_bezel', gaugeBezelGeo, matBrass));
  gaugeMesh.rotation.x = Math.PI * 0.5;
  gaugeMesh.position.set(bridgeMidX, apexY - 0.008 * S, gaugeZ);
  animGroup.add(gaugeMesh);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_pressure_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#FBF3DF';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A2E24';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
      ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#3A2E24';
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (r * 0.72), cy + Math.sin(a) * (r * 0.72));
      ctx2d.lineTo(cx + Math.cos(a) * (r * 0.90), cy + Math.sin(a) * (r * 0.90));
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.56, cy - r * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2A221C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 128, clipCircle: true, roughness: 0.22, metalness: 0.08 });
  mountSurfaceDecal('pressure_gauge_dial', gaugeMesh, matGaugeDecal, [L.rGaugeFace * 1.72, L.rGaugeFace * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 5. Right Station: Drip Spout, Receiving Elixir Decanter & Kinetic Valve Lever
  const cradleGeo = makeLatheProfile([
    [0, 0],
    [L.rCradle * 1.08, 0],
    [L.rCradle, L.cradleH * 0.55],
    [L.rCradle * 1.04, L.cradleH],
    [L.rCradle * 0.80, L.cradleH],
    [L.rCradle * 0.76, L.cradleH * 0.65],
    [0, L.cradleH * 0.65]
  ], lodSeg(16, 10));
  const cradleMesh = markNamedPart(makeMesh('receiver_flask_cradle', cradleGeo, matBrass));
  cradleMesh.position.set(L.receiverX, L.deckY - 0.005 * S, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const decanterH = 0.205 * S;
  const decanterLiqGeo = makeLatheProfile([
    [0, 0.012 * S],
    [L.rReceiver * 0.80, 0.022 * S],
    [L.rReceiver * 0.86, 0.068 * S],
    [L.rReceiver * 0.62, 0.115 * S],
    [0, 0.118 * S]
  ], lodSeg(16, 10));
  const decanterLiq = makeMesh('receiver_elixir_liquid', decanterLiqGeo, matElixir, false);
  decanterLiq.position.set(L.receiverX, L.receiverBaseY, 0);
  animGroup.add(decanterLiq);
  decanterLiqGeo.dispose();

  const decanterGlassGeo = makeLatheProfile([
    [0, 0],
    [L.rReceiver * 0.88, 0.008 * S],
    [L.rReceiver, 0.068 * S],
    [L.rReceiver * 0.72, 0.132 * S],
    [L.rReceiver * 0.34, 0.168 * S],
    [L.rReceiver * 0.34, decanterH],
    [L.rReceiver * 0.44, decanterH + 0.012 * S],
    [0, decanterH + 0.012 * S]
  ], lodSeg(18, 12));
  const decanterGlass = markNamedPart(makeMesh('receiver_elixir_decanter', decanterGlassGeo, matGlass, false));
  decanterGlass.position.set(L.receiverX, L.receiverBaseY, 0);
  animGroup.add(decanterGlass);
  decanterGlassGeo.dispose();

  const dripSpoutPts = [
    [L.coilX + L.rJacketFlange * 0.76, L.deckY + L.coilBaseH * 0.65, 0],
    [L.coilX + L.rJacketFlange + 0.055 * S, L.receiverBaseY + decanterH + 0.065 * S, 0],
    [L.receiverX - 0.025 * S, L.receiverBaseY + decanterH + 0.072 * S, 0],
    [L.receiverX, L.receiverBaseY + decanterH + 0.022 * S, 0]
  ];
  const dripSpoutGeo = makeTaperedTube(dripSpoutPts, [0.014 * S, 0.012 * S, 0.010 * S, 0.008 * S], lodSeg(16, 10), 8);
  const dripSpout = markNamedPart(makeMesh('condenser_drip_spout', dripSpoutGeo, matCopper));
  animGroup.add(dripSpout);
  dripSpoutGeo.dispose();

  const manifoldBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.068 * S, 0.068 * S, 0.010 * S, 1, 2.8));
  const manifoldBlock = makeMesh('valve_manifold_block', manifoldBlockGeo, matIron);
  manifoldBlock.position.set(L.coilX + L.rJacketFlange * 0.92, L.deckY + L.coilBaseH * 0.65, 0.075 * S);
  animGroup.add(manifoldBlock);
  manifoldBlockGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.coilX + L.rJacketFlange * 0.92, L.deckY + L.coilBaseH * 0.65, 0.105 * S], {
    role: 'valve_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [(openAmount - 0.5) * 0.85, 0, 0] });
  makeStrutBetween('valve_lever_arm', [0, 0, 0], [0, 0.095 * S, 0.032 * S], 0.008 * S, matBrass, {
    embed: 0.008 * S, radialSeg: 8, parent: leverOffset
  });
  const leverKnobGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0.008 * S], [0.020 * S, 0.028 * S], [0.014 * S, 0.046 * S], [0, 0.050 * S]
  ], 10);
  const leverKnob = makeMesh('valve_lever_knob', leverKnobGeo, matValveGrip);
  leverKnob.position.set(0, 0.088 * S, 0.030 * S);
  leverKnob.rotation.x = 0.32;
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // Back-View Polish: Twin Spare Reagent Vials on Rear Plinth Rack
  const rackRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  const rackRail = makeMesh('rear_reagent_rack', rackRailGeo, matIron);
  rackRail.position.set(L.receiverX - 0.04 * S, L.deckY + 0.014 * S, -L.baseD * 0.34);
  animGroup.add(rackRail);
  rackRailGeo.dispose();

  const spareVialGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0.004 * S], [0.028 * S, 0.085 * S], [0.015 * S, 0.112 * S], [0.018 * S, 0.125 * S], [0, 0.125 * S]
  ], 12);
  const corkGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.016 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  for (const [vi, vx] of [[1, -0.055 * S], [2, 0.055 * S]]) {
    const vial = makeMesh(`rear_spare_vial_${vi}`, spareVialGeo, matGlass, false);
    vial.position.set(L.receiverX - 0.04 * S + vx, L.deckY + 0.028 * S, -L.baseD * 0.34);
    animGroup.add(vial);

    const cork = makeMesh(`rear_spare_cork_${vi}`, corkGeo, matCork);
    cork.position.set(L.receiverX - 0.04 * S + vx, L.deckY + 0.145 * S, -L.baseD * 0.34);
    animGroup.add(cork);
  }
  spareVialGeo.dispose(); corkGeo.dispose();

  // 6. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [L.boilerX, L.boilerNeckTopY - 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.receiverX, L.receiverBaseY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.104 * S, -lidHingeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, hearthMesh, cradleMesh], {
    name: 'col_alchemy_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([boilerGlass, coilMesh, coilCrown, bridgeMesh], {
    name: 'col_distillation_tower',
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