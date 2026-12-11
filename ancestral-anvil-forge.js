// Asset: ancestral_anvil_forge | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (crafting_outdoor_station) | Rig: hinge_mechanism | Pivot: bottom-center
// Blueprint: Stepped basalt rune plinth, iron-banded stump & ancestral horn anvil, recessed ember hearth, articulated bellows lever, quench barrel & optional hooded chimney.

export const meta = {
  id: 'ancestral_anvil_forge',
  name: 'Ancestral Anvil Forge',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'animated_bellows', 'customizable_colorway'],
  sceneTags: ['forge', 'anvil', 'blacksmith', 'crafting', 'dwarven', 'ancestral', 'hearth', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Hardened anvil work face for resting forged blades, ingots, or blacksmith tools',
    interior_socket: 'Center of recessed coal firepot for flame, spark, or smoke VFX emitters',
    slot_1: 'Top of oak quench barrel for hot billets, tongs, or steam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ancestral_bronze',
      options: ['ancestral_bronze', 'obsidian_runeforge', 'hearth_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    forgeWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 1.10,
      max: 1.55,
      step: 0.05
    },
    hasRunicHood: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pumpAmount: {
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
      label: 'Ancestral Bronze Smithy',
      values: { colorway: 'ancestral_bronze', accentColor: '', forgeWidth: 1.32, hasRunicHood: true, pumpAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open-Air Hearth',
      values: { colorway: 'hearth_iron', accentColor: '', forgeWidth: 1.10, hasRunicHood: false, pumpAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Masterwork Forge',
      values: { colorway: 'ancestral_bronze', accentColor: '#FF9E2C', forgeWidth: 1.55, hasRunicHood: true, pumpAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Obsidian Runeforge (Night)',
      values: { colorway: 'obsidian_runeforge', accentColor: '#00E5FF', forgeWidth: 1.35, hasRunicHood: true, pumpAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Field Anvil Station',
      values: { colorway: 'hearth_iron', accentColor: '#FF5E2B', forgeWidth: 1.45, hasRunicHood: false, pumpAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dwarven_smithing_hammer',
    'glowing_ingot_rack',
    'ironbound_coal_bin',
    'runic_weapon_grindstone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ancestral_bronze', 'obsidian_runeforge', 'hearth_iron'], 'ancestral_bronze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const forgeWidth = clamp(options.forgeWidth, 1.10, 1.55, 1.32);
  const hasRunicHood = options.hasRunicHood !== undefined ? Boolean(options.hasRunicHood) : true;
  const pumpAmount = clamp(options.pumpAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, forgeWidth, hasRunicHood, pumpAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    ancestral_bronze:   { stone: '#68707C', wood: '#7D4E2B', leather: '#5C3720', iron: '#3A414C', steel: '#B4C0CC', bronze: '#D4A24C', water: '#2F7D8A', ember: '#FF6B1A', rune: '#FF9E2C' },
    obsidian_runeforge: { stone: '#3C424D', wood: '#573B2C', leather: '#3F2B24', iron: '#2A2F38', steel: '#9AA8B8', bronze: '#B89558', water: '#1F5E78', ember: '#00C8FF', rune: '#00E5FF' },
    hearth_iron:        { stone: '#7C7A75', wood: '#8F5E38', leather: '#6A4024', iron: '#434A54', steel: '#C0C9D2', bronze: '#C48A45', water: '#3A7C7E', ember: '#FF5E2B', rune: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.ancestral_bronze;
  const emberHex = resolveHex(accentColor, pal.ember);
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const plinthW = forgeWidth * S;
  const plinthD = 1.12 * S;
  const plinthBaseH = 0.11 * S;
  const plinthTopH = 0.08 * S;
  const plinthTopW = plinthW - 0.10 * S;
  const plinthTopD = plinthD - 0.10 * S;
  const deckY = plinthBaseH + plinthTopH;

  const hearthW = plinthTopW * 0.52;
  const hearthH = 0.54 * S;
  const hearthD = 0.42 * S;
  const hearthX = -plinthTopW * 0.14;
  const hearthZ = -plinthTopD * 0.5 + hearthD * 0.5 + 0.025 * S;
  const hearthRightX = hearthX + hearthW * 0.5;
  const hearthTopY = deckY + hearthH;

  const rStump = 0.175 * S;
  const stumpH = 0.34 * S;
  const anvilX = 0.06 * S;
  const anvilZ = plinthTopD * 0.5 - rStump - 0.065 * S;
  const anvilBaseY = deckY + stumpH - 0.014 * S;
  const anvilH = 0.26 * S;
  const anvilTopY = anvilBaseY + anvilH;

  const rQuench = 0.135 * S;
  const quenchH = 0.34 * S;
  const quenchX = -plinthTopW * 0.5 + rQuench + 0.03 * S;
  const quenchZ = anvilZ - 0.03 * S;

  const bellowsW = 0.20 * S;
  const bellowsL = 0.34 * S;
  const bellowsX = hearthRightX + bellowsW * 0.5 + 0.06 * S;
  const bellowsStandH = 0.30 * S;
  const bellowsHingeY = deckY + bellowsStandH + 0.06 * S;
  const bellowsHingeZ = hearthZ - 0.11 * S;

  const hoodBaseY = hearthTopY + 0.44 * S;
  const hoodH = 0.36 * S;
  const chimneyH = 0.34 * S;

  const L = strictLayout({
    S, plinthW, plinthD, plinthBaseH, plinthTopH, plinthTopW, plinthTopD, deckY,
    hearthW, hearthH, hearthD, hearthX, hearthZ, hearthRightX, hearthTopY,
    rStump, stumpH, anvilX, anvilZ, anvilBaseY, anvilH, anvilTopY,
    rQuench, quenchH, quenchX, quenchZ,
    bellowsW, bellowsL, bellowsX, bellowsStandH, bellowsHingeY, bellowsHingeZ,
    hoodBaseY, hoodH, chimneyH, hasRunicHood
  });

  const matStone = makeMat('mat_forge_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_forge_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matLeather = makeMat('mat_forge_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matIron = makeMat('mat_forge_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_anvil_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matBronze = makeMat('mat_forge_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matWater = makeMat('mat_quench_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.84, depthWrite: false
  });
  const matEmber = makeMat('mat_forge_ember', 'emissive_core', {
    color: emberHex, roughness: 0.42, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.48,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.48,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matRune = makeMat('mat_forge_rune', 'emissive_core', {
    color: runeHex, roughness: 0.16, metalness: 0.14,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ancestral_bronze;
    const eHex = rHex(applied.accentColor, p.ember);
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_forge_stone) matByName.mat_forge_stone.color.set(p.stone);
    if (matByName.mat_forge_wood) matByName.mat_forge_wood.color.set(p.wood);
    if (matByName.mat_forge_leather) matByName.mat_forge_leather.color.set(p.leather);
    if (matByName.mat_forge_iron) matByName.mat_forge_iron.color.set(p.iron);
    if (matByName.mat_anvil_steel) matByName.mat_anvil_steel.color.set(p.steel);
    if (matByName.mat_forge_bronze) matByName.mat_forge_bronze.color.set(p.bronze);
    if (matByName.mat_quench_water) matByName.mat_quench_water.color.set(p.water);
    if (matByName.mat_forge_ember) {
      matByName.mat_forge_ember.color.set(eHex);
      setDayEmissive(matByName.mat_forge_ember, eHex, 0.48);
      setNightEmissive(matByName.mat_forge_ember, eHex, 1.65);
    }
    if (matByName.mat_forge_rune) {
      matByName.mat_forge_rune.color.set(rColor);
      setDayEmissive(matByName.mat_forge_rune, rColor, 0.22);
      setNightEmissive(matByName.mat_forge_rune, rColor, 1.45);
    }
  });

  // 1. Stepped Runic Basalt Plinth & Iron Corner Clamps
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.022 * S, 2, 2.6, 0.96));
  const plinthBase = markNamedPart(makeMesh('forge_plinth_base', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH + 0.012 * S, L.plinthTopD, 0.018 * S, 2, 2.5, 0.98));
  const plinthTop = markNamedPart(makeMesh('forge_plinth_deck', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthBaseH + L.plinthTopH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.plinthBaseH * 0.85, 0.085 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const clampMesh = makeMesh(`plinth_clamp_${tag}`, clampGeo, matBronze);
      clampMesh.position.set(sx * (L.plinthW * 0.5 - 0.036 * S), L.plinthBaseH * 0.44, sz * (L.plinthD * 0.5 - 0.036 * S));
      animGroup.add(clampMesh);

      const riv = makeMesh(`plinth_rivet_${tag}`, rivetGeo, matSteel);
      riv.position.set(sx * (L.plinthW * 0.5 - 0.018 * S), L.plinthBaseH * 0.62, sz * (L.plinthD * 0.5 + 0.006 * S));
      animGroup.add(riv);
    }
  }
  clampGeo.dispose();

  const matRunePlaque = makeCanvasDecal('mat_forge_rune_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.18, h * 0.5);
    ctx2d.lineTo(w * 0.30, h * 0.25);
    ctx2d.lineTo(w * 0.30, h * 0.75);
    ctx2d.moveTo(w * 0.82, h * 0.5);
    ctx2d.lineTo(w * 0.70, h * 0.25);
    ctx2d.lineTo(w * 0.70, h * 0.75);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8C068';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FORGE', w * 0.5, h * 0.52, w * 0.42);
  }, { width: 256, height: 96, roughness: 0.38, metalness: 0.32 });
  mountSurfaceDecal('forge_front_plaque', plinthBase, matRunePlaque, [0.32 * S, 0.082 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Iron-Banded Ancestral Stump & Sculpted Horn Anvil
  const stumpGeo = makeLatheProfile([
    [0, 0], [L.rStump * 1.08, 0], [L.rStump * 1.04, L.stumpH * 0.18],
    [L.rStump * 0.96, L.stumpH * 0.55], [L.rStump * 1.0, L.stumpH * 0.92],
    [L.rStump * 0.96, L.stumpH], [0, L.stumpH]
  ], 10);
  const stumpMesh = markNamedPart(makeMesh('anvil_stump', stumpGeo, matWood));
  stumpMesh.position.set(L.anvilX, L.deckY - 0.015 * S, L.anvilZ);
  stumpMesh.rotation.y = 0.15;
  animGroup.add(stumpMesh);
  stumpGeo.dispose();

  const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rStump * 1.05, 0], [L.rStump * 1.08, 0.008 * S],
    [L.rStump * 1.08, 0.032 * S], [L.rStump * 1.05, 0.040 * S], [0, 0.040 * S]
  ], 12));
  for (const [hIdx, hy] of [[1, 0.07 * S], [2, L.stumpH - 0.08 * S]]) {
    const hoop = makeMesh(`stump_hoop_${hIdx}`, hoopGeo, matIron);
    hoop.position.set(L.anvilX, L.deckY - 0.012 * S + hy, L.anvilZ);
    animGroup.add(hoop);
  }
  hoopGeo.dispose();

  const anvilFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.068 * S, 0.22 * S, 0.014 * S, 2, 2.6, 0.84));
  const anvilFoot = markNamedPart(makeMesh('anvil_foot', anvilFootGeo, matIron));
  anvilFoot.position.set(L.anvilX, L.anvilBaseY + 0.034 * S, L.anvilZ);
  animGroup.add(anvilFoot);
  anvilFootGeo.dispose();

  const anvilWaistGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.12 * S, 0.145 * S, 0.016 * S, 2, 2.4, 1.06));
  const anvilWaist = markNamedPart(makeMesh('anvil_waist', anvilWaistGeo, matIron));
  anvilWaist.position.set(L.anvilX, L.anvilBaseY + 0.115 * S, L.anvilZ);
  animGroup.add(anvilWaist);
  anvilWaistGeo.dispose();

  const anvilFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.095 * S, 0.175 * S, 0.014 * S, 2, 2.7, 1.04));
  const anvilFace = markNamedPart(makeMesh('anvil_face', anvilFaceGeo, matSteel));
  anvilFace.position.set(L.anvilX - 0.01 * S, L.anvilTopY - 0.048 * S, L.anvilZ);
  animGroup.add(anvilFace);
  anvilFaceGeo.dispose();

  const hornGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.062 * S, 0], [0.056 * S, 0.06 * S], [0.038 * S, 0.14 * S],
    [0.018 * S, 0.21 * S], [0.008 * S, 0.24 * S], [0, 0.248 * S]
  ], 14, [1.0, 1.0, 0.82]));
  const anvilHorn = markNamedPart(makeMesh('anvil_horn', hornGeo, matSteel));
  anvilHorn.rotation.z = -Math.PI * 0.5;
  anvilHorn.position.set(L.anvilX + 0.175 * S, L.anvilTopY - 0.044 * S, L.anvilZ);
  animGroup.add(anvilHorn);
  hornGeo.dispose();

  const heelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.12 * S, 0.045 * S], [0.02 * S, 0.045 * S], [0.02 * S, -0.042 * S], [-0.08 * S, -0.028 * S], [-0.12 * S, 0.005 * S]],
    0.155 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const anvilHeel = markNamedPart(makeMesh('anvil_heel', heelGeo, matSteel));
  anvilHeel.position.set(L.anvilX - 0.18 * S, L.anvilTopY - 0.045 * S, L.anvilZ);
  animGroup.add(anvilHeel);
  heelGeo.dispose();

  const hardyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.020 * S, 0.034 * S, 0.004 * S, 1, 2.8));
  const hardyRim = makeMesh('anvil_hardy_collar', hardyGeo, matBronze);
  hardyRim.position.set(L.anvilX - 0.22 * S, L.anvilTopY + 0.002 * S, L.anvilZ);
  animGroup.add(hardyRim);
  hardyGeo.dispose();

  const runeInlayGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  for (const sz of [-1, 1]) {
    const runeInlay = makeMesh(`anvil_waist_rune_${sz > 0 ? 'f' : 'b'}`, runeInlayGeo, matRune, false);
    runeInlay.scale.set(1.25, 1.45, 0.45);
    runeInlay.position.set(L.anvilX, L.anvilBaseY + 0.118 * S, L.anvilZ + sz * 0.074 * S);
    animGroup.add(runeInlay);
  }
  runeInlayGeo.dispose();

  // Resting Blacksmith Hammer on Anvil Heel (Hero Asymmetry)
  const hammerGroup = makeMesh('forge_hammer_head', bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.068 * S, 0.145 * S, 0.012 * S, 2, 2.6)), matIron);
  hammerGroup.position.set(L.anvilX - 0.11 * S, L.anvilTopY + 0.028 * S, L.anvilZ - 0.01 * S);
  hammerGroup.rotation.set(0.02, 0.42 + (rand() - 0.5) * 0.06, 0.04);
  animGroup.add(hammerGroup);

  const hammerHandle = makeMesh('forge_hammer_handle', makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.013 * S, 0.18 * S], [0.017 * S, 0.26 * S], [0.012 * S, 0.28 * S], [0, 0.28 * S]
  ], 10), matWood);
  hammerHandle.rotation.z = -Math.PI * 0.5;
  hammerHandle.position.set(0.02 * S, 0, 0);
  hammerGroup.add(hammerHandle);

  // 3. Recessed Coal Hearth & Glowing Ember Bed (Rear-Left)
  const hearthGeo = makeRecessedPanel(L.hearthW, L.hearthH, L.hearthD, 0.068 * S, L.hearthH * 0.48, 0.016 * S, { upAxis: '+y' });
  const hearthMesh = markNamedPart(makeMesh('forge_hearth_basin', hearthGeo, matStone));
  hearthMesh.position.set(L.hearthX, L.deckY - 0.015 * S + L.hearthH * 0.5, L.hearthZ);
  animGroup.add(hearthMesh);
  hearthGeo.dispose();

  const hearthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW + 0.036 * S, 0.044 * S, L.hearthD + 0.036 * S, 0.010 * S, 1, 2.8));
  const hearthTrim = makeMesh('forge_hearth_collar', hearthTrimGeo, matIron);
  hearthTrim.position.set(L.hearthX, L.hearthTopY - 0.034 * S, L.hearthZ);
  animGroup.add(hearthTrim);
  hearthTrimGeo.dispose();

  const ashHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const ashHatchFront = makeMesh('forge_ash_hatch_front', ashHatchGeo, matIron);
  ashHatchFront.position.set(L.hearthX, L.deckY + L.hearthH * 0.36, L.hearthZ + L.hearthD * 0.5 + 0.006 * S);
  animGroup.add(ashHatchFront);
  const ashHatchRear = makeMesh('forge_ash_hatch_rear', ashHatchGeo, matBronze);
  ashHatchRear.position.set(L.hearthX, L.deckY + L.hearthH * 0.42, L.hearthZ - L.hearthD * 0.5 - 0.006 * S);
  animGroup.add(ashHatchRear);
  ashHatchGeo.dispose();

  const emberMoundGeo = makeSmoothBlob(L.hearthW * 0.24, {
    wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.42, scaleY: 0.44, scaleZ: 0.92, seed: 19
  });
  const emberMound = markNamedPart(makeMesh('forge_ember_bed', emberMoundGeo, matEmber, false));
  emberMound.position.set(L.hearthX, L.hearthTopY - 0.12 * S, L.hearthZ);
  animGroup.add(emberMound);
  emberMoundGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));
  for (const [ci, cx, cy, cz] of [
    [1, -0.10, 0.03, 0.04], [2, 0.09, 0.04, -0.03], [3, -0.02, 0.055, -0.02], [4, 0.06, 0.025, 0.06]
  ]) {
    const coal = makeMesh(`forge_ember_chunk_${ci}`, coalGeo, ci % 2 === 0 ? matEmber : matIron, false);
    coal.position.set(L.hearthX + cx * S, L.hearthTopY - 0.095 * S + cy * S, L.hearthZ + cz * S);
    coal.rotation.set(0.4 * ci, 0.8 * ci, 0.3 * ci);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  // 4. Articulated Bellows Mechanism (Right Flank, lever_pivot — hinge_mechanism)
  const bellowsStandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bellowsW * 0.78, L.bellowsStandH, L.bellowsL * 0.74, 0.014 * S, 1, 2.6, 0.88));
  const bellowsStand = markNamedPart(makeMesh('bellows_stand', bellowsStandGeo, matWood));
  bellowsStand.position.set(L.bellowsX, L.deckY - 0.012 * S + L.bellowsStandH * 0.5, L.hearthZ + 0.02 * S);
  animGroup.add(bellowsStand);
  bellowsStandGeo.dispose();

  const bellowsLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bellowsW, 0.034 * S, L.bellowsL, 0.010 * S, 1, 2.6));
  const bellowsLower = makeMesh('bellows_lower_board', bellowsLowerGeo, matWood);
  bellowsLower.position.set(L.bellowsX, L.bellowsHingeY - 0.055 * S, L.bellowsHingeZ + L.bellowsL * 0.5);
  animGroup.add(bellowsLower);

  const accordionGeo = makeRoundedBox(L.bellowsW * 0.86, 0.085 * S, L.bellowsL * 0.84, 0.018 * S, 2, 2.2, 0.92);
  const bellowsAccordion = markNamedPart(makeMesh('bellows_accordion', accordionGeo, matLeather));
  bellowsAccordion.position.set(L.bellowsX, L.bellowsHingeY - 0.012 * S, L.bellowsHingeZ + L.bellowsL * 0.5);
  animGroup.add(bellowsAccordion);
  accordionGeo.dispose();

  // Tuyere Air Pipe bridging bellows into hearth firepot wall
  const tuyereGeo = makeTaperedTube([
    [L.bellowsX, L.bellowsHingeY - 0.03 * S, L.bellowsHingeZ + 0.02 * S],
    [L.bellowsX, L.bellowsHingeY - 0.01 * S, L.bellowsHingeZ - 0.06 * S],
    [L.hearthRightX + 0.05 * S, L.bellowsHingeY + 0.02 * S, L.hearthZ],
    [L.hearthRightX - 0.03 * S, L.bellowsHingeY + 0.02 * S, L.hearthZ]
  ], [0.030 * S, 0.026 * S, 0.026 * S, 0.028 * S], 14, 10, { capEnds: true });
  const tuyereMesh = markNamedPart(makeMesh('bellows_tuyere_pipe', tuyereGeo, matBronze));
  animGroup.add(tuyereMesh);
  tuyereGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bellowsX, L.bellowsHingeY, L.bellowsHingeZ], {
    role: 'bellows_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-36, 0] },
    defaultOpenRatio: pumpAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'bellows_pump_offset', { rot: [-pumpAmount * 0.56, 0, 0] });

  const bellowsUpper = markNamedPart(makeMesh('bellows_upper_board', bellowsLowerGeo, matWood));
  bellowsUpper.position.set(0, 0.025 * S, L.bellowsL * 0.5);
  leverOffset.add(bellowsUpper);
  bellowsLowerGeo.dispose();

  const bellowsTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bellowsW + 0.018 * S, 0.020 * S, 0.048 * S, 0.006 * S, 1, 2.8));
  const bellowsTrim = makeMesh('bellows_trim_band', bellowsTrimGeo, matBronze);
  bellowsTrim.position.set(0, 0.038 * S, L.bellowsL * 0.55);
  leverOffset.add(bellowsTrim);
  bellowsTrimGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.016 * S, 0.14 * S], [0.022 * S, 0.19 * S], [0.016 * S, 0.21 * S], [0, 0.21 * S]
  ], 10);
  const bellowsHandle = markNamedPart(makeMesh('bellows_handle', handleGeo, matLeather));
  bellowsHandle.rotation.x = Math.PI * 0.5;
  bellowsHandle.position.set(0, 0.030 * S, L.bellowsL - 0.015 * S);
  leverOffset.add(bellowsHandle);
  handleGeo.dispose();

  const handleGem = makeMesh('bellows_handle_rune', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matRune, false);
  handleGem.position.set(0, 0.030 * S, L.bellowsL + 0.195 * S);
  leverOffset.add(handleGem);

  // 5. Iron-Banded Oak Quench Barrel (Left Flank)
  const barrelGeo = makeLatheProfile([
    [0, 0], [L.rQuench * 0.90, 0], [L.rQuench * 1.04, L.quenchH * 0.48],
    [L.rQuench * 0.96, L.quenchH], [L.rQuench * 0.84, L.quenchH],
    [L.rQuench * 0.82, L.quenchH * 0.84], [0, L.quenchH * 0.84]
  ], 14);
  const quenchBarrel = markNamedPart(makeMesh('quench_barrel', barrelGeo, matWood));
  quenchBarrel.position.set(L.quenchX, L.deckY - 0.014 * S, L.quenchZ);
  animGroup.add(quenchBarrel);
  barrelGeo.dispose();

  const bHoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rQuench * 1.02, 0], [L.rQuench * 1.06, 0.008 * S],
    [L.rQuench * 1.06, 0.028 * S], [L.rQuench * 1.02, 0.036 * S], [0, 0.036 * S]
  ], 14));
  for (const [bi, by] of [[1, 0.07 * S], [2, L.quenchH - 0.08 * S]]) {
    const bHoop = makeMesh(`quench_hoop_${bi}`, bHoopGeo, matIron);
    bHoop.position.set(L.quenchX, L.deckY - 0.012 * S + by, L.quenchZ);
    animGroup.add(bHoop);
  }
  bHoopGeo.dispose();

  const waterGeo = makeLatheProfile([
    [0, 0], [L.rQuench * 0.83, 0], [L.rQuench * 0.83, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const quenchWater = markNamedPart(makeMesh('quench_water_surface', waterGeo, matWater, false));
  quenchWater.position.set(L.quenchX, L.deckY + L.quenchH * 0.85, L.quenchZ);
  animGroup.add(quenchWater);
  waterGeo.dispose();

  // 6. Optional Ancestral Runic Smoke Hood & Chimney Flue (hasRunicHood)
  const hoodNodes = [];
  if (hasRunicHood) {
    const postOffsetX = L.hearthW * 0.43;
    const postOffsetZ = L.hearthD * 0.36;
    for (const sx of [-1, 1]) {
      const px = L.hearthX + sx * postOffsetX;
      const rearPost = makeStrutBetween(
        `hood_rear_post_${sx > 0 ? 'l' : 'r'}`,
        [px, L.hearthTopY, L.hearthZ - postOffsetZ],
        [px, L.hoodBaseY + 0.02 * S, L.hearthZ - postOffsetZ],
        [0.026 * S, 0.024 * S],
        matIron,
        { embed: 0.025 * S, parent: animGroup }
      );
      const frontStrut = makeStrutBetween(
        `hood_front_strut_${sx > 0 ? 'l' : 'r'}`,
        [px, L.hearthTopY, L.hearthZ + postOffsetZ],
        [px, L.hoodBaseY + 0.02 * S, L.hearthZ + postOffsetZ],
        [0.022 * S, 0.020 * S],
        matIron,
        { embed: 0.025 * S, parent: animGroup }
      );
      hoodNodes.push(rearPost, frontStrut);
    }

    const hoodCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW + 0.05 * S, 0.052 * S, L.hearthD + 0.05 * S, 0.012 * S, 1, 2.8));
    const hoodCollar = markNamedPart(makeMesh('forge_hood_collar', hoodCollarGeo, matBronze));
    hoodCollar.position.set(L.hearthX, L.hoodBaseY + 0.026 * S, L.hearthZ);
    animGroup.add(hoodCollar);
    hoodCollarGeo.dispose();
    hoodNodes.push(hoodCollar);

    const hoodBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW + 0.01 * S, L.hoodH, L.hearthD + 0.01 * S, 0.018 * S, 2, 2.6, 0.42));
    const hoodBody = markNamedPart(makeMesh('forge_hood_canopy', hoodBodyGeo, matIron));
    hoodBody.position.set(L.hearthX, L.hoodBaseY + 0.044 * S + L.hoodH * 0.5, L.hearthZ);
    animGroup.add(hoodBody);
    hoodBodyGeo.dispose();
    hoodNodes.push(hoodBody);

    const chimneyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW * 0.36, L.chimneyH, L.hearthD * 0.44, 0.014 * S, 2, 2.6, 0.86));
    const chimney = markNamedPart(makeMesh('forge_chimney_flue', chimneyGeo, matIron));
    const chimneyTopY = L.hoodBaseY + 0.036 * S + L.hoodH + L.chimneyH;
    chimney.position.set(L.hearthX, chimneyTopY - L.chimneyH * 0.5, L.hearthZ);
    animGroup.add(chimney);
    chimneyGeo.dispose();
    hoodNodes.push(chimney);

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW * 0.50, 0.055 * S, L.hearthD * 0.60, 0.012 * S, 1, 2.6, 0.45));
    const chimneyCap = markNamedPart(makeMesh('forge_chimney_cap', capGeo, matBronze));
    chimneyCap.position.set(L.hearthX, chimneyTopY + 0.085 * S, L.hearthZ);
    animGroup.add(chimneyCap);
    capGeo.dispose();
    hoodNodes.push(chimneyCap);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const strut = makeStrutBetween(
          `chimney_cap_strut_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [L.hearthX + sx * L.hearthW * 0.14, chimneyTopY, L.hearthZ + sz * L.hearthD * 0.16],
          [L.hearthX + sx * L.hearthW * 0.14, chimneyTopY + 0.075 * S, L.hearthZ + sz * L.hearthD * 0.16],
          0.012 * S,
          matIron,
          { embed: 0.015 * S, parent: animGroup }
        );
        hoodNodes.push(strut);
      }
    }

    const matMedallion = makeCanvasDecal('mat_hood_medallion', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#323844';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.fillRect(w * 0.34, h * 0.46, w * 0.32, h * 0.14);
      ctx2d.fillRect(w * 0.45, h * 0.24, w * 0.10, h * 0.48);
    }, { size: 128, clipCircle: true, roughness: 0.30, metalness: 0.45 });
    const medallion = mountSurfaceDecal('forge_hood_crest', hoodCollar, matMedallion, [0.11 * S, 0.11 * S], {
      face: '+z',
      shape: 'circle',
      offsetUV: [0, 0.015 * S],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
    if (medallion) hoodNodes.push(medallion);
  }
  rivetGeo.dispose();

  // 7. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [L.anvilX, L.anvilTopY, L.anvilZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'weapon_melee', 'tool']
  });
  addSocket('interior_socket', animGroup, [L.hearthX, L.hearthTopY - 0.04 * S, L.hearthZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.quenchX, L.deckY + L.quenchH * 0.90, L.quenchZ], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'vfx_status']
  });

  addAutoCollider([plinthBase, plinthTop, hearthMesh, stumpMesh, anvilFace, quenchBarrel, bellowsStand], {
    name: 'col_forge_station',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasRunicHood && hoodNodes.length > 0) {
    addAutoCollider(hoodNodes, {
      name: 'col_forge_hood',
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