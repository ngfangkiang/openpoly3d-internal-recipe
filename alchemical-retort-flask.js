// Asset: alchemical_retort_flask | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'alchemical_retort_flask',
  name: 'Alchemical Retort Flask',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.44,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['alchemy', 'retort', 'flask', 'potion', 'crafting', 'fantasy', 'laboratory'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Top tubulure mouth inside the retort flask for reagent drops or glowing essence',
    slot_1: 'Right-hand wooden deck slot for a receiving vial or potion bottle',
    top_stack: 'Top of the hinged brass alembic cap for small runes or indicator crystals'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_elixir',
      options: ['emerald_elixir', 'crimson_philosopher', 'cobalt_aether']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    flaskWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 1.02,
      step: 0.04
    },
    hasReceiverVial: {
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
      label: 'Emerald Retort Apparatus',
      values: { colorway: 'emerald_elixir', accentColor: '', flaskWidth: 0.78, hasReceiverVial: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Retort',
      values: { colorway: 'cobalt_aether', accentColor: '', flaskWidth: 0.62, hasReceiverVial: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Philosopher Still',
      values: { colorway: 'crimson_philosopher', accentColor: '', flaskWidth: 1.02, hasReceiverVial: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Nocturnal Aether Brew',
      values: { colorway: 'cobalt_aether', accentColor: '#00E5FF', flaskWidth: 0.82, hasReceiverVial: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Crimson Alembic',
      values: { colorway: 'crimson_philosopher', accentColor: '#FF9E2C', flaskWidth: 0.90, hasReceiverVial: false, openAmount: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'alchemical_mortar_pestle',
    'potion_brewing_rack',
    'enchanted_elixir_vial',
    'brass_spirit_burner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_elixir', 'crimson_philosopher', 'cobalt_aether'], 'emerald_elixir');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const flaskWidth = clamp(options.flaskWidth, 0.62, 1.02, 0.78);
  const hasReceiverVial = options.hasReceiverVial !== undefined ? Boolean(options.hasReceiverVial) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, flaskWidth, hasReceiverVial, openAmount, nightMode, scale: scaleVal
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
    emerald_elixir:      { wood: '#8A5A36', stone: '#5F6672', brass: '#D4A24C', copper: '#C87544', iron: '#383F4A', elixir: '#34D399', flame: '#FF9E2C', glass: '#B8E8FA', cork: '#B88958', knob: '#C93B4B' },
    crimson_philosopher: { wood: '#6E4226', stone: '#545864', brass: '#E2B452', copper: '#BF683C', iron: '#2F343D', elixir: '#FF3B6B', flame: '#FFAE34', glass: '#D2EEF9', cork: '#A87B4C', knob: '#D4A24C' },
    cobalt_aether:       { wood: '#5C4A3E', stone: '#687382', brass: '#C7B07B', copper: '#B87A56', iron: '#333C4A', elixir: '#00E5FF', flame: '#66E3FF', glass: '#C6EEFF', cork: '#9E7854', knob: '#2F6FD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_elixir;
  const elixirHex = resolveHex(accentColor, pal.elixir);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const plinthW = flaskWidth * S;
  const plinthD = 0.46 * S;
  const footH = 0.032 * S;
  const plinthH = 0.084 * S;
  const plinthTopY = footH + plinthH;
  const hearthH = 0.016 * S;
  const hearthTopY = plinthTopY + hearthH;

  const retortX = hasReceiverVial ? -plinthW * 0.17 : -plinthW * 0.06;
  const receiverX = plinthW * 0.27;
  const rBelly = 0.132 * S;
  const rTubulure = 0.036 * S;
  const rBurner = 0.082 * S;
  const burnerH = 0.064 * S;
  const standRingY = hearthTopY + 0.165 * S;
  const rStandRing = rBelly * 0.74;
  const bulbCenterY = standRingY + rBelly * 0.62;
  const tubulureTopY = bulbCenterY + rBelly * 1.24;
  const capH = 0.056 * S;
  const finialH = 0.038 * S;
  const rReceiver = 0.068 * S;
  const receiverNeckTopY = plinthTopY + 0.168 * S;
  const rGauge = 0.042 * S;

  const L = strictLayout({
    S, plinthW, plinthD, footH, plinthH, plinthTopY, hearthH, hearthTopY,
    retortX, receiverX, rBelly, rTubulure, rBurner, burnerH,
    standRingY, rStandRing, bulbCenterY, tubulureTopY, capH, finialH,
    rReceiver, receiverNeckTopY, rGauge
  });

  const matWood = makeMat('mat_retort_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_retort_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02
  });
  const matCork = makeMat('mat_retort_cork', 'secondary_trim', {
    color: pal.cork, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matBrass = makeMat('mat_retort_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCopper = makeMat('mat_retort_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_retort_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
  });
  const matKnob = makeMat('mat_retort_knob', 'cloth_accent', {
    color: pal.knob, roughness: 0.38, metalness: 0.06
  });
  const matGlass = makeMat('mat_retort_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false,
    side: THREE.FrontSide, renderOrder: 6
  });
  const matElixir = makeMat('mat_retort_elixir', 'emissive_core', {
    color: elixirHex, roughness: 0.14, metalness: 0.12,
    emissive: elixirHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
    dayEmissive: elixirHex, dayEmissiveIntensity: 0.28,
    nightEmissive: elixirHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_retort_flame', 'emissive_core', {
    color: flameHex, roughness: 0.16, metalness: 0.08,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.42,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_elixir;
    const eHex = rHex(applied.accentColor, p.elixir);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_retort_wood) matByName.mat_retort_wood.color.set(p.wood);
    if (matByName.mat_retort_stone) matByName.mat_retort_stone.color.set(p.stone);
    if (matByName.mat_retort_brass) matByName.mat_retort_brass.color.set(p.brass);
    if (matByName.mat_retort_copper) matByName.mat_retort_copper.color.set(p.copper);
    if (matByName.mat_retort_iron) matByName.mat_retort_iron.color.set(p.iron);
    if (matByName.mat_retort_knob) matByName.mat_retort_knob.color.set(p.knob);
    if (matByName.mat_retort_glass) matByName.mat_retort_glass.color.set(p.glass);
    if (matByName.mat_retort_cork) matByName.mat_retort_cork.color.set(p.cork);
    if (matByName.mat_retort_elixir) {
      matByName.mat_retort_elixir.color.set(eHex);
      setDayEmissive(matByName.mat_retort_elixir, eHex, 0.28);
      setNightEmissive(matByName.mat_retort_elixir, eHex, 1.35);
    }
    if (matByName.mat_retort_flame) {
      matByName.mat_retort_flame.color.set(fHex);
      setDayEmissive(matByName.mat_retort_flame, fHex, 0.42);
      setNightEmissive(matByName.mat_retort_flame, fHex, 1.45);
    }
  });

  // 1. Stepped Artisan Oak Plinth, Iron Feet, Corner Hardware & Slate Hearth
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.020 * S, 2, 2.35, 0.96);
  const plinthMesh = markNamedPart(makeMesh('retort_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.010 * S, 0.088 * S, 0.012 * S, 1, 2.8));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.plinthH - 0.012 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.058 * S), (L.footH + 0.010 * S) * 0.5, sz * (L.plinthD * 0.5 - 0.058 * S));
      animGroup.add(foot);

      const brk = makeMesh(`plinth_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matBrass);
      brk.position.set(sx * (L.plinthW * 0.5 - 0.014 * S), L.footH + L.plinthH * 0.5, sz * (L.plinthD * 0.5 - 0.014 * S));
      animGroup.add(brk);

      const rvt = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rvt.position.set(sx * (L.plinthW * 0.5 - 0.012 * S), L.footH + L.plinthH * 0.72, sz * (L.plinthD * 0.5 + 0.008 * S));
      animGroup.add(rvt);
    }
  }
  footGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose();

  const hearthW = Math.min(L.plinthW * 0.48, 0.34 * S);
  const hearthD = L.plinthD - 0.08 * S;
  const hearthGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(hearthW, L.hearthH + 0.008 * S, hearthD, 0.010 * S, 1, 2.6)));
  const hearthMesh = markNamedPart(makeMesh('burner_hearth_slab', hearthGeo, matStone));
  hearthMesh.position.set(L.retortX, L.plinthTopY + L.hearthH * 0.5 - 0.004 * S, 0);
  animGroup.add(hearthMesh);
  hearthGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_retort_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#E6C275';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#F2CF7E';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALCHEMIA · IV', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('plinth_front_plaque', plinthMesh, matPlaqueDecal, [0.22 * S, 0.056 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.044 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const rearPlate = makeMesh('plinth_rear_plate', rearPlateGeo, matIron);
  rearPlate.position.set(0, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // 2. Brass Spirit Burner, Core Flame Pivot & Hinged Damper Lever
  const burnerProfile = [
    [0, 0],
    [L.rBurner * 0.94, 0],
    [L.rBurner * 1.02, L.burnerH * 0.22],
    [L.rBurner * 0.88, L.burnerH * 0.62],
    [L.rBurner * 0.56, L.burnerH * 0.84],
    [L.rBurner * 0.42, L.burnerH],
    [0, L.burnerH]
  ];
  const burnerGeo = makeLatheProfile(burnerProfile, lodSeg(18, 12));
  const burnerMesh = markNamedPart(makeMesh('spirit_burner_body', burnerGeo, matBrass));
  burnerMesh.position.set(L.retortX, L.hearthTopY - 0.006 * S, 0);
  animGroup.add(burnerMesh);
  burnerGeo.dispose();

  const wickCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rBurner * 0.34, 0],
    [L.rBurner * 0.30, 0.022 * S],
    [L.rBurner * 0.20, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(14, 10));
  const wickCollar = makeMesh('spirit_burner_collar', wickCollarGeo, matIron);
  wickCollar.position.set(L.retortX, L.hearthTopY + L.burnerH - 0.010 * S, 0);
  animGroup.add(wickCollar);
  wickCollarGeo.dispose();

  const flameBaseY = L.hearthTopY + L.burnerH + 0.012 * S;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.retortX, flameBaseY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 2.2 }
  }));

  const flameGeo = makeLatheProfile([
    [0, -0.006 * S],
    [0.024 * S, 0.008 * S],
    [0.030 * S, 0.028 * S],
    [0.020 * S, 0.056 * S],
    [0.008 * S, 0.080 * S],
    [0, 0.094 * S]
  ], lodSeg(14, 10));
  const flameMesh = markNamedPart(makeMesh('burner_flame_core', flameGeo, matFlame, false));
  corePivot.add(flameMesh);
  flameGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const emberMesh = makeMesh('burner_ember_gem', emberGeo, matElixir, false);
  emberMesh.position.set(0, 0.016 * S, 0);
  corePivot.add(emberMesh);
  emberGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    L.retortX - L.rBurner * 0.78,
    L.hearthTopY + L.burnerH * 0.62,
    0.028 * S
  ], {
    role: 'damper_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-35, 35] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0, 0, openAmount * 0.52] });

  const leverStem = makeStrutBetween('damper_lever_arm', [0.008 * S, 0, 0], [-0.072 * S, 0.036 * S, 0.014 * S], [0.007 * S, 0.006 * S], matBrass, { embed: 0.006 * S, parent: leverOffset });
  leverStem.castShadow = true;

  const knobGeo = new THREE.SphereGeometry(0.018 * S, 12, 10);
  const leverKnob = markNamedPart(makeMesh('damper_lever_knob', knobGeo, matKnob));
  leverKnob.position.set(-0.072 * S, 0.036 * S, 0.014 * S);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // 3. Forged Brass Tripod Ring Stand
  const ringGeo = new THREE.TorusGeometry(L.rStandRing, 0.013 * S, 10, lodSeg(24, 16));
  const standRing = markNamedPart(makeMesh('tripod_support_ring', ringGeo, matBrass));
  standRing.rotation.x = Math.PI / 2;
  standRing.position.set(L.retortX, L.standRingY, 0);
  animGroup.add(standRing);
  ringGeo.dispose();

  const legPadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.022 * S, 0.012 * S],
    [0.014 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 10));
  const legAngles = [Math.PI * 1.5, Math.PI * 0.18, Math.PI * 0.82];
  const legMidPts = [];
  for (let i = 0; i < legAngles.length; i++) {
    const a = legAngles[i];
    const topPt = [
      L.retortX + Math.cos(a) * L.rStandRing,
      L.standRingY,
      Math.sin(a) * L.rStandRing
    ];
    const botR = L.rStandRing * 1.24;
    const botPt = [
      L.retortX + Math.cos(a) * botR,
      L.hearthTopY,
      Math.sin(a) * botR
    ];
    makeStrutBetween(`tripod_leg_${i + 1}`, topPt, botPt, [0.009 * S, 0.011 * S], matIron, { embed: 0.012 * S, parent: animGroup });

    const pad = makeMesh(`tripod_pad_${i + 1}`, legPadGeo, matBrass);
    pad.position.set(botPt[0], L.hearthTopY - 0.004 * S, botPt[2]);
    animGroup.add(pad);

    legMidPts.push([
      (topPt[0] + botPt[0]) * 0.5,
      (topPt[1] + botPt[1]) * 0.5,
      (topPt[2] + botPt[2]) * 0.5
    ]);
  }
  legPadGeo.dispose();

  for (let i = 0; i < 3; i++) {
    makeStrutBetween(`tripod_brace_${i + 1}`, legMidPts[i], legMidPts[(i + 1) % 3], 0.006 * S, matBrass, { embed: 0.008 * S, parent: animGroup });
  }

  // 4. Hero Glass Retort Bulb, Inner Elixir, Brass Girdle, Gauge & Downward Bent Neck
  const bulbProfile = [
    [0, -L.rBelly * 0.96],
    [L.rBelly * 0.42, -L.rBelly * 0.90],
    [L.rBelly * 0.78, -L.rBelly * 0.66],
    [L.rBelly * 0.98, -L.rBelly * 0.28],
    [L.rBelly * 1.00, L.rBelly * 0.08],
    [L.rBelly * 0.86, L.rBelly * 0.48],
    [L.rBelly * 0.54, L.rBelly * 0.80],
    [L.rTubulure * 0.86, L.rBelly * 0.98],
    [L.rTubulure * 0.88, L.rBelly * 1.18],
    [L.rTubulure * 1.08, L.rBelly * 1.24],
    [L.rTubulure * 1.08, L.rBelly * 1.28],
    [0, L.rBelly * 1.28]
  ];
  const bulbGeo = makeLatheProfile(bulbProfile, lodSeg(24, 16));
  const bulbMesh = markNamedPart(makeMesh('retort_glass_bulb', bulbGeo, matGlass, false));
  bulbMesh.position.set(L.retortX, L.bulbCenterY, 0);
  animGroup.add(bulbMesh);
  bulbGeo.dispose();

  const elixirProfile = [
    [0, -L.rBelly * 0.84],
    [L.rBelly * 0.38, -L.rBelly * 0.78],
    [L.rBelly * 0.70, -L.rBelly * 0.56],
    [L.rBelly * 0.86, -L.rBelly * 0.22],
    [L.rBelly * 0.87, L.rBelly * 0.06],
    [L.rBelly * 0.78, L.rBelly * 0.16],
    [L.rBelly * 0.40, L.rBelly * 0.13],
    [0, L.rBelly * 0.12]
  ];
  const elixirGeo = makeLatheProfile(elixirProfile, lodSeg(20, 14));
  const elixirMesh = markNamedPart(makeMesh('retort_inner_elixir', elixirGeo, matElixir, false));
  elixirMesh.position.set(L.retortX, L.bulbCenterY, 0);
  animGroup.add(elixirMesh);
  elixirGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
  for (const [bi, bx, by, bz, bs] of [
    [1, -0.032, 0.15, 0.024, 1.0],
    [2, 0.028, 0.14, -0.018, 0.78],
    [3, 0.004, 0.13, 0.036, 0.65]
  ]) {
    const bbl = makeMesh(`elixir_bubble_${bi}`, bubbleGeo, matElixir, false);
    bbl.position.set(L.retortX + bx * S, L.bulbCenterY + L.rBelly * by, bz * S);
    bbl.scale.setScalar(bs);
    animGroup.add(bbl);
  }
  bubbleGeo.dispose();

  const girdleGeo = new THREE.TorusGeometry(L.rBelly * 1.015, 0.011 * S, 8, lodSeg(24, 16));
  const girdleMesh = markNamedPart(makeMesh('retort_brass_girdle', girdleGeo, matBrass));
  girdleMesh.rotation.x = Math.PI / 2;
  girdleMesh.position.set(L.retortX, L.bulbCenterY + L.rBelly * 0.06, 0);
  animGroup.add(girdleMesh);
  girdleGeo.dispose();

  // Rear vertical brass support pillar anchoring girdle to plinth (strong back_34 silhouette)
  const rearPostX = L.retortX;
  const rearPostZ = -L.rBelly * 1.12;
  makeStrutBetween(
    'retort_rear_pillar',
    [rearPostX, L.plinthTopY - 0.006 * S, rearPostZ],
    [rearPostX, L.bulbCenterY + L.rBelly * 0.42, rearPostZ],
    [0.015 * S, 0.012 * S],
    matIron,
    { embed: 0.010 * S, parent: animGroup }
  );
  makeStrutBetween(
    'retort_rear_clamp_arm',
    [rearPostX, L.bulbCenterY + L.rBelly * 0.06, rearPostZ],
    [rearPostX, L.bulbCenterY + L.rBelly * 0.06, -L.rBelly * 0.96],
    0.010 * S,
    matBrass,
    { embed: 0.010 * S, parent: animGroup }
  );

  // Brass Pressure Gauge mounted on front-left of girdle
  const gaugePos = [L.retortX - L.rBelly * 0.92, L.bulbCenterY + L.rBelly * 0.08, L.rBelly * 0.64];
  makeStrutBetween(
    'gauge_stem',
    [L.retortX - L.rBelly * 0.78, L.bulbCenterY + L.rBelly * 0.06, L.rBelly * 0.56],
    gaugePos,
    0.008 * S,
    matBrass,
    { embed: 0.012 * S, parent: animGroup }
  );
  const gaugePts = [];
  const gaugeSides = 16;
  for (let i = 0; i < gaugeSides; i++) {
    const a = (i / gaugeSides) * Math.PI * 2;
    gaugePts.push([Math.cos(a) * L.rGauge, Math.sin(a) * L.rGauge]);
  }
  const gaugeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gaugePts, 0.024 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
  const gaugeMesh = markNamedPart(makeMesh('retort_pressure_gauge', gaugeGeo, matBrass));
  gaugeMesh.position.set(gaugePos[0], gaugePos[1], gaugePos[2]);
  animGroup.add(gaugeMesh);
  gaugeGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_retort_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#383F4A';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    for (let i = 0; i < 9; i++) {
      const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (r * 0.72), cy + Math.sin(a) * (r * 0.72));
      ctx2d.lineTo(cx + Math.cos(a) * (r * 0.90), cy + Math.sin(a) * (r * 0.90));
      ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#2B2218';
      ctx2d.lineWidth = 5;
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.52, cy - r * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#383F4A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.08 });
  mountSurfaceDecal('retort_gauge_dial', gaugeMesh, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Signature Long Downward-Curving Glass Retort Neck
  const neckStart = [L.retortX + L.rBelly * 0.54, L.bulbCenterY + L.rBelly * 0.56, 0];
  const neckArch = [L.retortX + L.rBelly * 1.06, L.bulbCenterY + L.rBelly * 0.88, 0];
  const neckTip = hasReceiverVial
    ? [L.receiverX - 0.005 * S, L.receiverNeckTopY - 0.014 * S, 0]
    : [L.retortX + L.rBelly * 1.88, L.plinthTopY + 0.16 * S, 0];
  const neckMid = [
    neckArch[0] + (neckTip[0] - neckArch[0]) * 0.52,
    neckArch[1] + (neckTip[1] - neckArch[1]) * 0.44 + 0.025 * S,
    0
  ];
  const neckPts = [neckStart, neckArch, neckMid, neckTip];
  const neckGeo = makeTaperedTube(neckPts, [0.042 * S, 0.032 * S, 0.022 * S, 0.014 * S], lodSeg(24, 16), lodSeg(14, 10), {
    capEnds: true
  });
  const neckMesh = markNamedPart(makeMesh('retort_bent_neck', neckGeo, matGlass, false));
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const vaporGeo = makeTaperedTube(
    [neckStart, neckArch, neckMid, [neckTip[0] - 0.012 * S, neckTip[1] + 0.016 * S, 0]],
    [0.014 * S, 0.010 * S, 0.007 * S, 0.004 * S],
    lodSeg(18, 12),
    8,
    { capEnds: true }
  );
  const vaporMesh = makeMesh('retort_inner_vapor', vaporGeo, matElixir, false);
  animGroup.add(vaporMesh);
  vaporGeo.dispose();

  const neckCollarGeo = new THREE.TorusGeometry(0.042 * S, 0.009 * S, 8, 16);
  const neckCollar = makeMesh('retort_neck_collar', neckCollarGeo, matBrass);
  neckCollar.position.set(neckStart[0] + 0.014 * S, neckStart[1] + 0.008 * S, 0);
  neckCollar.rotation.set(0, Math.PI * 0.5, -0.45);
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  // 5. Hinged Brass Alembic Cap on Top Tubulure (lid_pivot at Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.retortX, L.tubulureTopY, -L.rTubulure], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.8));
  const hingeKnuckle = makeMesh('alembic_hinge_knuckle', hingeKnuckleGeo, matIron);
  hingeKnuckle.position.set(0, 0, 0);
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rTubulure * 1.18, 0],
    [L.rTubulure * 1.22, L.capH * 0.25],
    [L.rTubulure * 0.96, L.capH * 0.72],
    [L.rTubulure * 0.42, L.capH],
    [0, L.capH]
  ], lodSeg(16, 12));
  const capMesh = markNamedPart(makeMesh('alembic_brass_cap', capGeo, matBrass));
  capMesh.position.set(0, 0, L.rTubulure);
  lidOffset.add(capMesh);
  capGeo.dispose();

  const corkGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rTubulure * 0.72, -0.028 * S],
    [L.rTubulure * 0.84, 0.004 * S],
    [0, 0.004 * S]
  ], 12);
  const corkMesh = makeMesh('alembic_cork_stopper', corkGeo, matCork);
  corkMesh.position.set(0, 0, L.rTubulure);
  lidOffset.add(corkMesh);
  corkGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.finialH * 0.56, 0)));
  const finialMesh = markNamedPart(makeMesh('alembic_cap_finial', finialGeo, matElixir, false));
  finialMesh.position.set(0, L.capH + L.finialH * 0.42, L.rTubulure);
  lidOffset.add(finialMesh);
  finialGeo.dispose();

  // 6. Optional Condenser Coil, Neck Clamp Stand & Receiving Vial Assembly (Structure Knob)
  if (hasReceiverVial) {
    const cradleGeo = makeLatheProfile([
      [0, 0],
      [L.rReceiver * 1.06, 0],
      [L.rReceiver * 1.10, 0.018 * S],
      [L.rReceiver * 0.94, 0.032 * S],
      [L.rReceiver * 0.72, 0.022 * S],
      [0, 0.020 * S]
    ], lodSeg(16, 12));
    const cradleMesh = markNamedPart(makeMesh('receiver_brass_cradle', cradleGeo, matBrass));
    cradleMesh.position.set(L.receiverX, L.plinthTopY - 0.004 * S, 0);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const receiverGeo = makeLatheProfile([
      [0, 0.014 * S],
      [L.rReceiver * 0.64, 0.022 * S],
      [L.rReceiver * 0.98, 0.056 * S],
      [L.rReceiver * 0.94, 0.098 * S],
      [L.rReceiver * 0.44, 0.132 * S],
      [L.rReceiver * 0.36, 0.162 * S],
      [L.rReceiver * 0.46, 0.172 * S],
      [0, 0.172 * S]
    ], lodSeg(18, 12));
    const receiverMesh = markNamedPart(makeMesh('receiver_glass_vial', receiverGeo, matGlass, false));
    receiverMesh.position.set(L.receiverX, L.plinthTopY, 0);
    animGroup.add(receiverMesh);
    receiverGeo.dispose();

    const distilledGeo = makeLatheProfile([
      [0, 0.022 * S],
      [L.rReceiver * 0.58, 0.028 * S],
      [L.rReceiver * 0.84, 0.056 * S],
      [L.rReceiver * 0.80, 0.082 * S],
      [0, 0.078 * S]
    ], lodSeg(16, 12));
    const distilledMesh = makeMesh('receiver_distilled_elixir', distilledGeo, matElixir, false);
    distilledMesh.position.set(L.receiverX, L.plinthTopY, 0);
    animGroup.add(distilledMesh);
    distilledGeo.dispose();

    // Helical Copper Cooling Coil wrapped around the descending retort neck
    const coilPts = [];
    const coilTurns = 5;
    const coilSamples = 26;
    const segDx = neckTip[0] - neckArch[0];
    const segDy = neckTip[1] - neckArch[1];
    const segLen = Math.hypot(segDx, segDy) || 1;
    const dirX = segDx / segLen;
    const dirY = segDy / segLen;
    const perpX = -dirY;
    const perpY = dirX;
    for (let i = 0; i <= coilSamples; i++) {
      const u = i / coilSamples;
      const tSeg = 0.24 + u * 0.52;
      const cx = neckArch[0] + segDx * tSeg;
      const cy = neckArch[1] + segDy * tSeg + Math.sin(tSeg * Math.PI) * 0.022 * S;
      const rCoil = (0.034 - u * 0.008) * S;
      const ang = u * coilTurns * Math.PI * 2;
      coilPts.push([
        cx + perpX * Math.cos(ang) * rCoil,
        cy + perpY * Math.cos(ang) * rCoil,
        Math.sin(ang) * rCoil
      ]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.0055 * S, lodSeg(28, 18), 8, { capEnds: true });
    const coilMesh = markNamedPart(makeMesh('condenser_copper_coil', coilGeo, matCopper));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    // Vertical brass condenser clamp stand supporting the neck & coil
    const clampMid = coilPts[Math.floor(coilPts.length * 0.5)];
    makeStrutBetween(
      'condenser_clamp_post',
      [clampMid[0], L.plinthTopY - 0.006 * S, -0.048 * S],
      [clampMid[0], clampMid[1], -0.048 * S],
      [0.011 * S, 0.009 * S],
      matIron,
      { embed: 0.008 * S, parent: animGroup }
    );
    makeStrutBetween(
      'condenser_clamp_arm',
      [clampMid[0], clampMid[1], -0.048 * S],
      [clampMid[0], clampMid[1], 0],
      0.007 * S,
      matBrass,
      { embed: 0.010 * S, parent: animGroup }
    );

    // Small Reagent Phial resting on the front-right corner of the wooden deck
    const rPhial = 0.028 * S;
    const phialTilt = (rand() - 0.5) * 0.06;
    const phialGeo = makeLatheProfile([
      [0, 0],
      [rPhial * 0.92, 0],
      [rPhial, 0.056 * S],
      [rPhial * 0.52, 0.072 * S],
      [rPhial * 0.56, 0.088 * S],
      [0, 0.088 * S]
    ], 12);
    const phialX = L.receiverX + 0.012 * S;
    const phialZ = L.rReceiver + rPhial + 0.022 * S;
    const phialY = L.plinthTopY + rPhial * Math.sin(Math.abs(phialTilt));
    const phialMesh = makeMesh('reagent_side_phial', phialGeo, matGlass, false);
    phialMesh.position.set(phialX, phialY, phialZ);
    phialMesh.rotation.z = phialTilt;
    animGroup.add(phialMesh);
    phialGeo.dispose();

    const phialCorkGeo = makeLatheProfile([
      [0, 0],
      [rPhial * 0.44, 0],
      [rPhial * 0.52, 0.020 * S],
      [0, 0.020 * S]
    ], 10);
    const phialCork = makeMesh('reagent_phial_cork', phialCorkGeo, matCork);
    phialCork.position.set(phialX - Math.sin(phialTilt) * 0.082 * S, phialY + Math.cos(phialTilt) * 0.082 * S, phialZ);
    phialCork.rotation.z = phialTilt;
    animGroup.add(phialCork);
    phialCorkGeo.dispose();
  }

  // 7. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [L.retortX, L.tubulureTopY - 0.010 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.receiverX, L.plinthTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.capH + L.finialH * 0.85, L.rTubulure], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_retort_station',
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