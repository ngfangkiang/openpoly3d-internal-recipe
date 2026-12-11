// Asset: gothic_smelter_vat | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'gothic_smelter_vat',
  name: 'Gothic Smelter Vat',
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
  affordances: ['placeable_floor', 'crafting_station', 'openable_lid', 'glowing_molten_core', 'customizable_colorway'],
  sceneTags: ['gothic', 'smelter', 'vat', 'forge', 'foundry', 'dungeon', 'crafting', 'molten'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the molten crucible vat for ore drops, ingot tongs, or rising heat VFX',
    top_stack: 'Crown of the hinged gothic iron lid for alchemy props or status signifiers',
    slot_1: 'Front cast-iron pouring spout lip for molten stream VFX or ladle alignment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_iron',
      options: ['obsidian_iron', 'cathedral_bronze', 'ashen_stone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    vatRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasHoistYoke: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Obsidian Foundry Vat',
      values: { colorway: 'obsidian_iron', accentColor: '', vatRadius: 0.56, hasHoistYoke: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Crucible',
      values: { colorway: 'ashen_stone', accentColor: '', vatRadius: 0.44, hasHoistYoke: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Cathedral Smelter',
      values: { colorway: 'cathedral_bronze', accentColor: '', vatRadius: 0.72, hasHoistYoke: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Soulfire Night Smelter',
      values: { colorway: 'obsidian_iron', accentColor: '#00E5FF', vatRadius: 0.60, hasHoistYoke: true, openAmount: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Alchemist Vat',
      values: { colorway: 'cathedral_bronze', accentColor: '#FF3B6B', vatRadius: 0.64, hasHoistYoke: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_anvil_pedestal',
    'iron_ingot_rack',
    'dungeon_bellows_hearth',
    'hanging_crucible_chain'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_iron', 'cathedral_bronze', 'ashen_stone'], 'obsidian_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const vatRadius = clamp(options.vatRadius, 0.44, 0.72, 0.56);
  const hasHoistYoke = options.hasHoistYoke !== undefined ? Boolean(options.hasHoistYoke) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, vatRadius, hasHoistYoke, openAmount, nightMode, scale: scaleVal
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
    obsidian_iron:    { stone: '#585F6B', iron: '#343A44', brass: '#D4A24C', slag: '#272B33', wood: '#5A3A22', glow: '#FF7A1A' },
    cathedral_bronze: { stone: '#6D6862', iron: '#4A3B31', brass: '#E2B456', slag: '#322823', wood: '#6E4726', glow: '#FF9E2C' },
    ashen_stone:      { stone: '#7A828E', iron: '#434B56', brass: '#B8C4D0', slag: '#30363E', wood: '#524034', glow: '#FF5E2B' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rVat = vatRadius * S;
  const rRim = rVat * 1.08;
  const rInner = rVat * 0.84;
  const rPlinthBot = rVat * 1.24;
  const rPlinthTop = rVat * 1.05;
  const plinthBotH = 0.11 * S;
  const plinthTopH = 0.15 * S;
  const plinthH = plinthBotH + plinthTopH;
  const vatBotY = plinthH - 0.02 * S;
  const vatH = 0.74 * S;
  const vatTopY = vatBotY + vatH;
  const moltenY = vatBotY + vatH * 0.78;
  const lidHingeY = vatTopY;
  const lidHingeZ = -rVat * 0.98;
  const lidDomeH = 0.24 * S;
  const lidCrownY = lidDomeH + 0.13 * S;
  const spoutY = vatTopY - 0.10 * S;
  const spoutLen = 0.26 * S;
  const spoutTipZ = rVat * 0.96 + spoutLen;
  const dLip = -lidHingeZ + rRim;
  const hoistX = rRim + 0.15 * S;
  const hoistZ = -0.10 * S;
  const hoistTopY = vatTopY + dLip * Math.sin(1.16) + 0.22 * S;
  const rGauge = 0.075 * S;
  const rWheel = 0.16 * S;
  const rRivet = 0.017 * S;

  const L = strictLayout({
    S, rVat, rRim, rInner, rPlinthBot, rPlinthTop,
    plinthBotH, plinthTopH, plinthH,
    vatBotY, vatH, vatTopY, moltenY,
    lidHingeY, lidHingeZ, lidDomeH, lidCrownY,
    spoutY, spoutLen, spoutTipZ, dLip,
    hoistX, hoistZ, hoistTopY,
    rGauge, rWheel, rRivet,
    hasHoistYoke: hasHoistYoke ? 1 : 0
  });

  const matStone = makeMat('mat_smelter_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_smelter_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.38,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_smelter_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matSlag = makeMat('mat_smelter_slag', 'secondary_trim', {
    color: pal.slag,
    roughness: 0.84,
    metalness: 0.08,
    microTexture: true,
    microKind: 'stone'
  });
  const matWood = makeMat('mat_smelter_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matMolten = makeMat('mat_smelter_molten', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_smelter_stone) matByName.mat_smelter_stone.color.set(p.stone);
    if (matByName.mat_smelter_iron) matByName.mat_smelter_iron.color.set(p.iron);
    if (matByName.mat_smelter_brass) matByName.mat_smelter_brass.color.set(p.brass);
    if (matByName.mat_smelter_slag) matByName.mat_smelter_slag.color.set(p.slag);
    if (matByName.mat_smelter_wood) matByName.mat_smelter_wood.color.set(p.wood);
    if (matByName.mat_smelter_molten) {
      matByName.mat_smelter_molten.color.set(gHex);
      setDayEmissive(matByName.mat_smelter_molten, gHex, 0.45);
      setNightEmissive(matByName.mat_smelter_molten, gHex, 1.55);
    }
  });

  // 1. Stepped Octagonal Gothic Stone Plinth & Recessed Firebox Hearth
  const plinthBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthBotH * 0.72],
    [L.rPlinthBot * 0.94, L.plinthBotH],
    [0, L.plinthBotH]
  ], 8, null, 28));
  const plinthBot = markNamedPart(makeMesh('smelter_plinth_base', plinthBotGeo, matStone));
  plinthBot.rotation.y = Math.PI / 8;
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthTop, 0],
    [L.rPlinthTop * 0.97, L.plinthTopH * 0.85],
    [L.rPlinthTop * 0.90, L.plinthTopH],
    [0, L.plinthTopH]
  ], 8, null, 28));
  const plinthTop = markNamedPart(makeMesh('smelter_hearth_pedestal', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthBotH - 0.008 * S, 0);
  plinthTop.rotation.y = Math.PI / 8;
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const hearthW = L.rVat * 0.62;
  const hearthH = L.plinthTopH * 0.92;
  const hearthD = 0.095 * S;
  const hearthZ = L.rPlinthTop * Math.cos(Math.PI / 8) - 0.015 * S;
  const hearthGeo = bakeConvexEdgeHighlight(makeRecessedPanel(hearthW, hearthH, hearthD, 0.036 * S, 0.055 * S, 0.010 * S, { upAxis: '+z' }));
  const hearthMesh = markNamedPart(makeMesh('smelter_firebox_frame', hearthGeo, matIron));
  hearthMesh.position.set(0, L.plinthBotH + hearthH * 0.48, hearthZ);
  animGroup.add(hearthMesh);
  hearthGeo.dispose();

  const emberGeo = makeRoundedBox(hearthW - 0.08 * S, hearthH - 0.075 * S, 0.022 * S, 0.006 * S, 1, 2.4);
  const emberMesh = makeMesh('smelter_firebox_embers', emberGeo, matMolten, false);
  emberMesh.position.set(0, L.plinthBotH + hearthH * 0.48, hearthZ + hearthD * 0.5 - 0.044 * S);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  const barGeo = makeRoundedBox(0.015 * S, hearthH - 0.068 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  for (const [bi, bxFrac] of [-0.30, -0.10, 0.10, 0.30].entries()) {
    const bar = makeMesh(`firebox_grate_bar_${bi + 1}`, barGeo, matIron);
    bar.position.set(bxFrac * (hearthW - 0.07 * S), L.plinthBotH + hearthH * 0.48, hearthZ + hearthD * 0.5 - 0.016 * S);
    animGroup.add(bar);
  }
  barGeo.dispose();

  const ashDoorGeo = bakeConvexEdgeHighlight(makeRecessedPanel(hearthW * 0.72, hearthH * 0.82, 0.07 * S, 0.028 * S, 0.032 * S, 0.008 * S, { upAxis: '-z' }));
  const ashDoor = makeMesh('smelter_rear_ash_vent', ashDoorGeo, matIron);
  ashDoor.position.set(0, L.plinthBotH + hearthH * 0.46, -hearthZ);
  animGroup.add(ashDoor);
  ashDoorGeo.dispose();

  // 2. Hollow Cast-Iron Crucible Vat Body & Molten Core
  const vatSegs = lodSeg(16, 12);
  const vatGeo = makeLatheProfile([
    [0, 0],
    [L.rVat * 0.78, 0],
    [L.rVat * 0.90, L.vatH * 0.12],
    [L.rVat * 1.02, L.vatH * 0.42],
    [L.rVat * 0.98, L.vatH * 0.78],
    [L.rRim, L.vatH * 0.90],
    [L.rRim, L.vatH],
    [L.rInner, L.vatH],
    [L.rInner * 0.98, L.vatH * 0.65],
    [L.rInner * 0.86, L.vatH * 0.38],
    [0, L.vatH * 0.36]
  ], vatSegs, null, 34);
  const vatMesh = markNamedPart(makeMesh('smelter_crucible_vat', vatGeo, matIron));
  vatMesh.position.set(0, L.vatBotY, 0);
  animGroup.add(vatMesh);
  vatGeo.dispose();

  const moltenGeo = makeLatheProfile([
    [0, 0],
    [L.rInner * 0.99, 0],
    [L.rInner * 0.96, 0.022 * S],
    [L.rInner * 0.48, 0.036 * S],
    [0, 0.042 * S]
  ], vatSegs, null, 45);
  const moltenMesh = markNamedPart(makeMesh('smelter_molten_pool', moltenGeo, matMolten, false));
  moltenMesh.position.set(0, L.moltenY, 0);
  animGroup.add(moltenMesh);
  moltenGeo.dispose();

  const slagSpecs = [
    [-0.24, 0.14, 0.105, 11],
    [0.21, -0.18, 0.092, 23],
    [0.04, 0.25, 0.078, 37]
  ];
  for (const [si, [sx, sz, sr, sSeed]] of slagSpecs.entries()) {
    const slagGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(sr * S, {
      wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.8, scaleX: 1.25, scaleY: 0.48, scaleZ: 0.95, seed: sSeed
    })));
    const slag = makeMesh(`smelter_slag_chunk_${si + 1}`, slagGeo, matSlag);
    slag.position.set(sx * L.rVat, L.moltenY + 0.022 * S, sz * L.rVat);
    slag.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
    animGroup.add(slag);
    slagGeo.dispose();
  }

  // Reinforcement Hoops & Chunky Brass Rivets
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [hi, [yFrac, rScale]] of [[0.32, 1.015], [0.78, 0.995]].entries()) {
    const hoopR = L.rVat * rScale;
    const hoopY = L.vatBotY + L.vatH * yFrac;
    const hoopGeo = new THREE.TorusGeometry(hoopR, 0.024 * S, 8, vatSegs);
    const hoop = makeMesh(`smelter_iron_hoop_${hi + 1}`, hoopGeo, matBrass);
    hoop.rotation.x = Math.PI * 0.5;
    hoop.position.set(0, hoopY, 0);
    animGroup.add(hoop);
    hoopGeo.dispose();

    for (let ri = 0; ri < 8; ri++) {
      const ang = (ri / 8) * Math.PI * 2 + Math.PI / 8;
      const rivet = makeMesh(`smelter_rivet_${hi + 1}_${ri + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.sin(ang) * (hoopR + 0.018 * S), hoopY, Math.cos(ang) * (hoopR + 0.018 * S));
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();

  // 3. Four Gothic Pointed-Arch Flying Buttresses & Pinnacle Finials (Diagonal 45/135/225/315 deg)
  const butInnerZ = L.rVat * 0.88;
  const butOuterZ = L.rPlinthBot * 0.92;
  const butBotY = L.plinthBotH * 0.55;
  const butTopY = L.vatTopY - 0.04 * S;
  const butKneeY = L.vatBotY + L.vatH * 0.62;
  const buttressPts = [
    [butInnerZ, butBotY],
    [butOuterZ, butBotY],
    [butOuterZ * 0.97, butKneeY],
    [L.rRim * 0.96, butTopY],
    [butInnerZ, butTopY - 0.04 * S],
    [butInnerZ + 0.06 * S, butKneeY * 0.86]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.088 * S, 0.014 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.052 * S, 0],
    [0.046 * S, 0.045 * S],
    [0.028 * S, 0.065 * S],
    [0.036 * S, 0.115 * S],
    [0.006 * S, 0.21 * S],
    [0, 0.22 * S]
  ], 6, null, 24));

  for (let bi = 0; bi < 4; bi++) {
    const ang = (bi * Math.PI * 0.5) + Math.PI * 0.25;
    const bGroup = makeOffsetGroup(animGroup, `gothic_buttress_grp_${bi + 1}`, { rot: [0, ang, 0] });
    const bMesh = makeMesh(`gothic_buttress_${bi + 1}`, buttressGeo, matIron);
    bGroup.add(bMesh);

    const finial = makeMesh(`gothic_finial_${bi + 1}`, finialGeo, matBrass);
    finial.position.set(0, butKneeY - 0.015 * S, butOuterZ * 0.95);
    bGroup.add(finial);
  }
  buttressGeo.dispose();
  finialGeo.dispose();

  // 4. Front Cast-Iron Pouring Spout, Brass Scroll Corbel & Foundry Crest Decal (+Z)
  const spoutGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    0.22 * S, 0.12 * S, L.spoutLen + 0.08 * S, 0.038 * S, 0.075 * S, 0.010 * S, { upAxis: '+y' }
  ));
  const spoutMesh = markNamedPart(makeMesh('smelter_pouring_spout', spoutGeo, matIron));
  spoutMesh.position.set(0, L.spoutY, L.rVat * 0.94 + L.spoutLen * 0.45);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const corbelGeo = makeTaperedTube([
    [0, L.spoutY - 0.22 * S, L.rVat * 0.94],
    [0, L.spoutY - 0.14 * S, L.rVat * 1.04],
    [0, L.spoutY - 0.05 * S, L.spoutTipZ - 0.05 * S]
  ], [0.042 * S, 0.032 * S, 0.022 * S], 10, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
  const corbelMesh = makeMesh('spout_scroll_corbel', corbelGeo, matBrass);
  animGroup.add(corbelMesh);
  corbelGeo.dispose();

  const trickleGeo = makeTaperedTube([
    [0, L.spoutY + 0.008 * S, L.rInner * 0.92],
    [0, L.spoutY + 0.002 * S, L.rVat * 1.02],
    [0, L.spoutY - 0.008 * S, L.spoutTipZ - 0.015 * S]
  ], [0.032 * S, 0.026 * S, 0.018 * S], 8, 8, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0] });
  const trickleMesh = makeMesh('spout_molten_trickle', trickleGeo, matMolten, false);
  animGroup.add(trickleMesh);
  trickleGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.13 * S, 0.034 * S, 0.009 * S, 2, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('smelter_foundry_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.vatBotY + L.vatH * 0.46, L.rVat * 1.015);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_smelter_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252932';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.16, h * 0.26);
    ctx2d.lineTo(w * 0.22, h * 0.50);
    ctx2d.lineTo(w * 0.16, h * 0.74);
    ctx2d.lineTo(w * 0.10, h * 0.50);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FOUNDRY IV', w * 0.56, h * 0.52, w * 0.64);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('smelter_crest_decal', plaqueMesh, matCrestDecal, [0.24 * S, 0.10 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rear Exhaust Flue Manifold & Circular Brass Pressure Gauge (-Z Back-3/4 Detail)
  const flueGeo = makeTaperedTube([
    [0, L.vatBotY + L.vatH * 0.44, -L.rVat * 0.90],
    [0, L.vatBotY + L.vatH * 0.44, -L.rVat * 1.18],
    [0, L.vatBotY + L.vatH * 0.66, -L.rVat * 1.24]
  ], [0.082 * S, 0.072 * S, 0.068 * S], 10, 10, { profile: 'round' });
  const flueMesh = markNamedPart(makeMesh('smelter_rear_flue', flueGeo, matIron));
  animGroup.add(flueMesh);
  flueGeo.dispose();

  const flueCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.095 * S, 0.025 * S], [0.075 * S, 0.025 * S], [0, 0.025 * S]
  ], 10, null, 25));
  const flueCap = makeMesh('smelter_flue_collar', flueCapGeo, matBrass);
  flueCap.position.set(0, L.vatBotY + L.vatH * 0.66, -L.rVat * 1.24);
  animGroup.add(flueCap);
  flueCapGeo.dispose();

  const gaugeFlatDiam = L.rGauge * 1.72;
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rGauge, 0],
    [L.rGauge, 0.036 * S],
    [gaugeFlatDiam * 0.5, 0.042 * S],
    [0, 0.042 * S]
  ], 16, null, 28);
  const gaugeBezel = markNamedPart(makeMesh('smelter_temp_gauge', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = -Math.PI * 0.5;
  gaugeBezel.rotation.z = 0.35;
  gaugeBezel.position.set(L.rVat * 0.42, L.vatBotY + L.vatH * 0.52, -L.rVat * 0.94);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_smelter_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, -Math.PI * 0.25, Math.PI * 0.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#272B33';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.28, cy - h * 0.14);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A414A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.12 });
  const gaugeDecalSize = gaugeFlatDiam * 0.88;
  mountSurfaceDecal('smelter_gauge_face', gaugeBezel, matGaugeDecal, [gaugeDecalSize, gaugeDecalSize], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 6. Articulated Hinged Gothic Vaulted Lid (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.08, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidGeo = makeLatheProfile([
    [L.rInner * 0.94, 0],
    [L.rRim * 1.02, 0],
    [L.rRim * 1.02, 0.042 * S],
    [L.rVat * 0.88, L.lidDomeH * 0.45],
    [L.rVat * 0.56, L.lidDomeH * 0.82],
    [L.rVat * 0.24, L.lidDomeH],
    [0, L.lidDomeH + 0.02 * S],
    [0, L.lidDomeH - 0.022 * S],
    [L.rVat * 0.50, L.lidDomeH * 0.72],
    [L.rInner * 0.94, 0.012 * S],
    [L.rInner * 0.94, 0]
  ], vatSegs, null, 32);
  const lidMesh = markNamedPart(makeMesh('smelter_gothic_lid', lidGeo, matIron));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  for (let ri = 0; ri < 4; ri++) {
    const ang = (ri / 4) * Math.PI * 2 + Math.PI * 0.25;
    const ribGeo = makeTaperedTube([
      [Math.sin(ang) * L.rRim * 1.01, 0.02 * S, lidCenterZ + Math.cos(ang) * L.rRim * 1.01],
      [Math.sin(ang) * L.rVat * 0.88, L.lidDomeH * 0.48, lidCenterZ + Math.cos(ang) * L.rVat * 0.88],
      [Math.sin(ang) * L.rVat * 0.56, L.lidDomeH * 0.85, lidCenterZ + Math.cos(ang) * L.rVat * 0.56],
      [0, L.lidDomeH + 0.025 * S, lidCenterZ]
    ], [0.024 * S, 0.022 * S, 0.018 * S, 0.015 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
    const rib = makeMesh(`lid_gothic_rib_${ri + 1}`, ribGeo, matBrass);
    lidOffset.add(rib);
    ribGeo.dispose();
  }

  const crownBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.072 * S, 0.055 * S], [0.042 * S, 0.09 * S], [0.012 * S, 0.14 * S], [0, 0.145 * S]
  ], 8, null, 24));
  const crownBase = makeMesh('lid_crown_finial', crownBaseGeo, matBrass);
  crownBase.position.set(0, L.lidDomeH, lidCenterZ);
  lidOffset.add(crownBase);
  crownBaseGeo.dispose();

  const crownRingGeo = new THREE.TorusGeometry(0.055 * S, 0.013 * S, 8, 14);
  const crownRing = makeMesh('lid_crown_ring', crownRingGeo, matBrass);
  crownRing.position.set(0, L.lidDomeH + 0.095 * S, lidCenterZ);
  lidOffset.add(crownRing);
  crownRingGeo.dispose();

  const lidHandleGeo = makeTaperedTube([
    [-0.10 * S, 0.025 * S, lidCenterZ + L.rRim * 0.96],
    [-0.08 * S, 0.025 * S, lidCenterZ + L.rRim + 0.08 * S],
    [0.08 * S, 0.025 * S, lidCenterZ + L.rRim + 0.08 * S],
    [0.10 * S, 0.025 * S, lidCenterZ + L.rRim * 0.96]
  ], 0.016 * S, 10, 8);
  const lidHandle = makeMesh('lid_front_handle', lidHandleGeo, matBrass);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.09 * S, 8);
  for (const [ki, kx] of [-0.15 * S, 0.15 * S].entries()) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${ki + 1}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(kx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 7. Side Ratchet Control Lever (-X Asymmetric Focal Accent, lever_pivot -> lever_offset)
  const leverBaseX = -L.rVat * 1.01;
  const leverBaseY = L.vatBotY + L.vatH * 0.56;
  const leverBaseZ = 0.06 * S;
  const ratchetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.18 * S, 0.20 * S, 0.012 * S, 1, 2.8));
  const ratchetBox = markNamedPart(makeMesh('smelter_lever_housing', ratchetGeo, matIron));
  ratchetBox.position.set(leverBaseX, leverBaseY, leverBaseZ);
  animGroup.add(ratchetBox);
  ratchetGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverBaseX - 0.022 * S, leverBaseY, leverBaseZ], {
    role: 'control_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [(openAmount - 0.5) * 0.92, 0, 0] });

  const leverArmGeo = makeTaperedTube([
    [0, 0, 0],
    [-0.065 * S, 0.12 * S, 0],
    [-0.075 * S, 0.28 * S, 0]
  ], [0.022 * S, 0.018 * S, 0.015 * S], 8, 8);
  const leverArm = makeMesh('smelter_lever_arm', leverArmGeo, matBrass);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.030 * S, 0.045 * S], [0.028 * S, 0.11 * S], [0.018 * S, 0.135 * S], [0, 0.14 * S]
  ], 10, null, 28);
  const leverGrip = makeMesh('smelter_lever_grip', leverGripGeo, matWood);
  leverGrip.position.set(-0.075 * S, 0.26 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 8. Optional Gothic Overhead Hoist Yoke & Floor Ingot Trough (Structure Toggle)
  if (hasHoistYoke) {
    const pillarBaseH = 0.14 * S;
    const pillarTopY = L.hoistTopY - 0.24 * S;
    const pillarFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, pillarBaseH, 0.18 * S, 0.014 * S, 2, 2.8));
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, pillarTopY - pillarBaseH + 0.04 * S, 0.096 * S, 0.012 * S, 1, 2.8));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const pFoot = makeMesh(`hoist_pillar_foot_${tag}`, pillarFootGeo, matStone);
      pFoot.position.set(sx * L.hoistX, pillarBaseH * 0.5, L.hoistZ);
      animGroup.add(pFoot);

      const pillar = markNamedPart(makeMesh(`hoist_pillar_${tag}`, pillarGeo, matIron));
      pillar.position.set(sx * L.hoistX, pillarBaseH + (pillarTopY - pillarBaseH) * 0.5 - 0.01 * S, L.hoistZ);
      animGroup.add(pillar);

      makeStrutBetween(`hoist_brace_${tag}`,
        [sx * (L.rPlinthTop * 0.86), L.plinthH * 0.72, L.hoistZ],
        [sx * L.hoistX, L.vatBotY + L.vatH * 0.35, L.hoistZ],
        0.028 * S, matIron, { embed: 0.025 * S, parent: animGroup });
    }
    pillarFootGeo.dispose();
    pillarGeo.dispose();

    // Pointed Gothic Arch Crossbeam strictly above open lid sweep arc
    const archGeo = makeTaperedTube([
      [-L.hoistX, pillarTopY - 0.02 * S, L.hoistZ],
      [-L.hoistX * 0.55, L.hoistTopY - 0.08 * S, L.hoistZ],
      [0, L.hoistTopY + 0.08 * S, L.hoistZ],
      [L.hoistX * 0.55, L.hoistTopY - 0.08 * S, L.hoistZ],
      [L.hoistX, pillarTopY - 0.02 * S, L.hoistZ]
    ], [0.052 * S, 0.046 * S, 0.056 * S, 0.046 * S, 0.052 * S], 16, 8, { profile: 'rect', aspect: 1.15, normalHint: [0, 1, 0] });
    const archMesh = markNamedPart(makeMesh('hoist_gothic_arch', archGeo, matIron));
    animGroup.add(archMesh);
    archGeo.dispose();

    const tieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoistX * 2.02, 0.068 * S, 0.072 * S, 0.010 * S, 1, 2.8));
    const tieBeam = makeMesh('hoist_tie_beam', tieBeamGeo, matBrass);
    tieBeam.position.set(0, pillarTopY - 0.01 * S, L.hoistZ);
    animGroup.add(tieBeam);
    tieBeamGeo.dispose();

    // Overhead Pulley Sheave & Short Hanging Hook
    const pulleyHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.012 * S, 1, 2.6));
    const pulleyHousing = makeMesh('hoist_pulley_housing', pulleyHousingGeo, matBrass);
    pulleyHousing.position.set(0, pillarTopY - 0.08 * S, L.hoistZ);
    animGroup.add(pulleyHousing);
    pulleyHousingGeo.dispose();

    const hookGeo = makeTaperedTube([
      [0, pillarTopY - 0.13 * S, L.hoistZ],
      [0, pillarTopY - 0.24 * S, L.hoistZ],
      [0.048 * S, pillarTopY - 0.28 * S, L.hoistZ],
      [0.062 * S, pillarTopY - 0.22 * S, L.hoistZ]
    ], [0.016 * S, 0.015 * S, 0.014 * S, 0.010 * S], 10, 8);
    const hookMesh = makeMesh('hoist_hook', hookGeo, matIron);
    animGroup.add(hookMesh);
    hookGeo.dispose();

    // Side Winch Handwheel on +X Pillar
    const wheelX = L.hoistX + 0.08 * S;
    const wheelY = L.vatBotY + L.vatH * 0.58;
    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.020 * S, 8, 16);
    const wheelRim = markNamedPart(makeMesh('hoist_winch_wheel', wheelRimGeo, matBrass));
    wheelRim.rotation.y = Math.PI * 0.5;
    wheelRim.position.set(wheelX, wheelY, L.hoistZ);
    animGroup.add(wheelRim);
    wheelRimGeo.dispose();

    makeStrutBetween('hoist_winch_axle',
      [L.hoistX, wheelY, L.hoistZ],
      [wheelX + 0.02 * S, wheelY, L.hoistZ],
      0.022 * S, matIron, { embed: 0.02 * S, parent: animGroup });

    for (let si = 0; si < 4; si++) {
      const sang = (si / 4) * Math.PI;
      makeStrutBetween(`hoist_wheel_spoke_${si + 1}`,
        [wheelX, wheelY - Math.sin(sang) * L.rWheel, L.hoistZ - Math.cos(sang) * L.rWheel],
        [wheelX, wheelY + Math.sin(sang) * L.rWheel, L.hoistZ + Math.cos(sang) * L.rWheel],
        0.012 * S, matBrass, { embed: 0.01 * S, parent: animGroup });
    }

    // Floor-Resting Ingot Mold Trough on +X Front Quadrant (Sum-of-Radii Clear of Plinth)
    const troughW = 0.24 * S;
    const troughH = 0.11 * S;
    const troughD = 0.34 * S;
    const troughX = L.rPlinthBot + troughW * 0.5 + 0.06 * S;
    const troughZ = L.rVat * 0.58;
    const troughGeo = bakeConvexEdgeHighlight(makeRecessedPanel(troughW, troughH, troughD, 0.032 * S, 0.062 * S, 0.010 * S, { upAxis: '+y' }));
    const troughMesh = markNamedPart(makeMesh('smelter_ingot_trough', troughGeo, matIron));
    troughMesh.position.set(troughX, troughH * 0.5, troughZ);
    animGroup.add(troughMesh);
    troughGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(troughW * 0.58, 0.048 * S, troughD * 0.68, 0.008 * S, 1, 2.4, 0.82));
    const ingotMesh = makeMesh('smelter_glowing_ingot', ingotGeo, matBrass);
    ingotMesh.position.set(troughX, troughH * 0.58, troughZ);
    animGroup.add(ingotMesh);
    ingotGeo.dispose();
  }

  // 9. Sockets & Analytical Physics Colliders
  addSocket('interior_socket', animGroup, [0, L.moltenY + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidCrownY, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.spoutY + 0.02 * S, L.spoutTipZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small', 'pickup']
  });

  addAutoCollider([plinthBot, vatMesh], {
    name: 'col_smelter_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_smelter_lid',
    type: 'box',
    parentNode: lidOffset,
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