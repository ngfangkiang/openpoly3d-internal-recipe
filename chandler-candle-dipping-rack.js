// Asset: chandler_candle_dipping_rack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Traditional artisan chandler's candle dipping rack with copper wax vat, stone warming brazier,
// counterweighted hinged dipping yoke, tapered beeswax candles, and optional side drying shelf.

export const meta = {
  id: 'chandler_candle_dipping_rack',
  name: 'Chandler Candle Dipping Rack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'animated_lever', 'customizable_colorway', 'night_emissive'],
  sceneTags: ['medieval', 'crafting', 'chandler', 'candle', 'workshop', 'beeswax', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of molten copper wax vat for dipping refills or rising steam VFX',
    top_stack: 'Work surface on right bench deck for wax cakes, pouring ladle, or small lantern',
    slot_1: 'Front bench forged iron hook for hanging wick shears or dipper tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'beeswax_oak',
      options: ['beeswax_oak', 'tallow_iron', 'abbey_gilded']
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.30,
      step: 0.05
    },
    rodCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasDryingShelf: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    dipAmount: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Beeswax Oak Station',
      values: { colorway: 'beeswax_oak', rackWidth: 1.05, rodCount: 3, hasDryingShelf: true, dipAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tallow Frame',
      values: { colorway: 'tallow_iron', rackWidth: 0.85, rodCount: 2, hasDryingShelf: false, dipAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Abbey Chandlery',
      values: { colorway: 'abbey_gilded', rackWidth: 1.30, rodCount: 4, hasDryingShelf: true, dipAmount: 0.3, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Nighttime Wax Dipping',
      values: { colorway: 'beeswax_oak', rackWidth: 1.10, rodCount: 3, hasDryingShelf: true, dipAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Forge Dipping Rig',
      values: { colorway: 'tallow_iron', rackWidth: 1.15, rodCount: 4, hasDryingShelf: false, dipAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'beeswax_melting_cauldron',
    'artisan_tallow_barrel',
    'wrought_iron_candelabra',
    'medieval_wick_cutting_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['beeswax_oak', 'tallow_iron', 'abbey_gilded'], 'beeswax_oak');
  const rackWidth = clamp(options.rackWidth, 0.85, 1.30, 1.05);
  const rodCount = clampInt(options.rodCount, 2, 4, 3);
  const hasDryingShelf = options.hasDryingShelf !== undefined ? Boolean(options.hasDryingShelf) : true;
  const dipAmount = clamp(options.dipAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, rackWidth, rodCount, hasDryingShelf, dipAmount, nightMode, scale: scaleVal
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
    beeswax_oak: {
      wood: '#946238',
      woodDark: '#633F22',
      stone: '#767D87',
      copper: '#C97542',
      iron: '#3B414B',
      brass: '#D9A74A',
      wax: '#F2CE74',
      molten: '#F5B53B',
      ember: '#FF6B1A',
      flame: '#FFAE33',
      wick: '#EAE0CC',
      leather: '#5A3820'
    },
    tallow_iron: {
      wood: '#6D523B',
      woodDark: '#473425',
      stone: '#626872',
      copper: '#7D6A5B',
      iron: '#313740',
      brass: '#B89552',
      wax: '#EDE5CE',
      molten: '#E6D29E',
      ember: '#FF5A1F',
      flame: '#FF9E2C',
      wick: '#DDD4BE',
      leather: '#432B1A'
    },
    abbey_gilded: {
      wood: '#7D4A28',
      woodDark: '#4F2D18',
      stone: '#87837B',
      copper: '#D88D48',
      iron: '#363A44',
      brass: '#E7BC54',
      wax: '#FFF2C6',
      molten: '#FFC94A',
      ember: '#FF7B24',
      flame: '#FFC247',
      wick: '#F4ECDA',
      leather: '#6B3424'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.beeswax_oak;

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const benchW = rackWidth * S;
  const benchD = 0.68 * S;
  const benchH = 0.64 * S;
  const deckThick = 0.058 * S;
  const legThick = 0.068 * S;
  const hearthH = 0.24 * S;
  const rVatOuter = Math.min(0.215 * S, benchW * 0.22);
  const rVatInner = rVatOuter - 0.022 * S;
  const vatH = 0.34 * S;
  const vatX = hasDryingShelf ? -benchW * 0.14 : 0;
  const vatZ = 0.05 * S;
  const vatBaseY = benchH - 0.06 * S;
  const vatRimY = vatBaseY + vatH;
  const uprightSpanHalf = Math.min(benchW * 0.34, rVatOuter + 0.145 * S);
  const uprightH = 0.88 * S;
  const uprightThick = 0.058 * S;
  const trunnionY = benchH + uprightH - 0.085 * S;
  const pivotZ = vatZ - 0.20 * S;
  const armFwdLen = vatZ - pivotZ;
  const armRearLen = 0.24 * S;
  const yokeW = uprightSpanHalf * 1.62;
  const yokeDropH = 0.15 * S;
  const candleLen = 0.25 * S;
  const rCandle = 0.0155 * S;
  const rRod = 0.0125 * S;
  const shelfX = vatX + rVatOuter + (benchW * 0.5 - (vatX + rVatOuter)) * 0.52;
  const shelfW = Math.max(0.22 * S, benchW * 0.5 - (vatX + rVatOuter) - 0.04 * S);
  const rWeight = 0.052 * S;

  const L = strictLayout({
    S, smooth, benchW, benchD, benchH, deckThick, legThick, hearthH,
    rVatOuter, rVatInner, vatH, vatX, vatZ, vatBaseY, vatRimY,
    uprightSpanHalf, uprightH, uprightThick, trunnionY, pivotZ,
    armFwdLen, armRearLen, yokeW, yokeDropH, candleLen, rCandle, rRod,
    shelfX, shelfW, rWeight
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matCopper = makeMat('mat_copper_vat', 'metal_hardware', {
    color: pal.copper, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWax = makeMat('mat_beeswax', 'primary_surface', {
    color: pal.wax, roughness: 0.42, metalness: 0.02
  });
  const matMolten = makeMat('mat_molten_wax', 'emissive_core', {
    color: pal.molten, roughness: 0.14, metalness: 0.05,
    emissive: pal.molten, emissiveIntensity: nightMode ? 0.65 : 0.10,
    dayEmissive: pal.molten, dayEmissiveIntensity: 0.10,
    nightEmissive: pal.molten, nightEmissiveIntensity: 0.65
  });
  const matEmber = makeMat('mat_ember_glow', 'emissive_core', {
    color: pal.ember, roughness: 0.30, metalness: 0.04,
    emissive: pal.ember, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.32,
    nightEmissive: pal.ember, nightEmissiveIntensity: 1.55
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.16, metalness: 0.02,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.85 : 0.28,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.85
  });
  const matWick = makeMat('mat_wick_cloth', 'cloth_accent', {
    color: pal.wick, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_leather_grip', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.02, microKind: 'leather'
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.beeswax_oak;
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_copper_vat) matByName.mat_copper_vat.color.set(p.copper);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_beeswax) matByName.mat_beeswax.color.set(p.wax);
    if (matByName.mat_wick_cloth) matByName.mat_wick_cloth.color.set(p.wick);
    if (matByName.mat_leather_grip) matByName.mat_leather_grip.color.set(p.leather);
    if (matByName.mat_molten_wax) {
      matByName.mat_molten_wax.color.set(p.molten);
      setDayEmissive(matByName.mat_molten_wax, p.molten, 0.10);
      setNightEmissive(matByName.mat_molten_wax, p.molten, 0.65);
    }
    if (matByName.mat_ember_glow) {
      matByName.mat_ember_glow.color.set(p.ember);
      setDayEmissive(matByName.mat_ember_glow, p.ember, 0.32);
      setNightEmissive(matByName.mat_ember_glow, p.ember, 1.55);
    }
    if (matByName.mat_candle_flame) {
      matByName.mat_candle_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_candle_flame, p.flame, 0.28);
      setNightEmissive(matByName.mat_candle_flame, p.flame, 1.85);
    }
  });

  // 1. Primary Massing: Heavy Timber Trestle Bench
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.deckThick, L.benchD, 0.014 * S, 2, L.smooth));
  const benchDeck = markNamedPart(makeMesh('bench_deck', deckGeo, matWood));
  benchDeck.position.set(0, L.benchH - L.deckThick * 0.5, 0);
  animGroup.add(benchDeck);
  deckGeo.dispose();

  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.10 * S, 0.072 * S, 0.036 * S, 0.008 * S, 1, L.smooth));
  for (const sz of [-1, 1]) {
    const apron = makeMesh(`bench_apron_${sz > 0 ? 'f' : 'b'}`, apronGeo, matWoodDark);
    apron.position.set(0, L.benchH - L.deckThick - 0.032 * S, sz * (L.benchD * 0.5 - 0.056 * S));
    animGroup.add(apron);
  }
  apronGeo.dispose();

  const legH = L.benchH - L.deckThick + 0.012 * S;
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legThick, legH, L.legThick, 0.011 * S, 1, L.smooth, 0.90));
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legThick * 1.18, 0.044 * S, L.legThick * 1.18, 0.009 * S, 1, 2.8));
  const legOffX = L.benchW * 0.5 - 0.078 * S;
  const legOffZ = L.benchD * 0.5 - 0.078 * S;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const leg = makeMesh(`bench_leg_${tag}`, legGeo, matWood);
      leg.position.set(sx * legOffX, legH * 0.5, sz * legOffZ);
      animGroup.add(leg);

      const shoe = makeMesh(`bench_shoe_${tag}`, footShoeGeo, matIron);
      shoe.position.set(sx * legOffX, 0.022 * S, sz * legOffZ);
      animGroup.add(shoe);

      makeStrutBetween(
        `bench_knee_${tag}`,
        [sx * legOffX, L.benchH - L.deckThick - 0.16 * S, sz * legOffZ],
        [sx * (legOffX - 0.14 * S), L.benchH - L.deckThick + 0.005 * S, sz * legOffZ],
        0.018 * S, matWoodDark, { embed: 0.014 * S, parent: animGroup }
      );
    }

    const sideStretchGeo = makeRoundedBox(0.046 * S, 0.048 * S, L.benchD - 0.14 * S, 0.008 * S, 1, L.smooth);
    const sideStretch = makeMesh(`bench_side_stretcher_${sx > 0 ? 'l' : 'r'}`, sideStretchGeo, matWoodDark);
    sideStretch.position.set(sx * legOffX, 0.15 * S, 0);
    animGroup.add(sideStretch);
    sideStretchGeo.dispose();
  }
  legGeo.dispose();
  footShoeGeo.dispose();

  const lowerStretchGeo = makeRoundedBox(L.benchW - 0.14 * S, 0.046 * S, 0.056 * S, 0.008 * S, 1, L.smooth);
  const lowerStretch = makeMesh('bench_lower_stretcher', lowerStretchGeo, matWoodDark);
  lowerStretch.position.set(0, 0.15 * S, -legOffZ + 0.02 * S);
  animGroup.add(lowerStretch);
  lowerStretchGeo.dispose();

  // Front Chandler Guild Plaque Decal
  const matGuildDecal = makeCanvasDecal('mat_chandler_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2514';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D9A74A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5E4BE';
    ctx2d.fillRect(36, 48, 16, 44);
    ctx2d.fillStyle = '#FFAE33';
    ctx2d.beginPath();
    ctx2d.ellipse(44, 34, 8, 13, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F5E4BE';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHANDLER', w * 0.58, h * 0.52, w * 0.62);
  }, { width: 256, height: 112, roughness: 0.42, metalness: 0.15 });

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.095 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('bench_guild_plaque', plaqueGeo, matWoodDark));
  plaqueMesh.position.set(L.vatX, L.benchH - L.deckThick - 0.036 * S, L.benchD * 0.5 - 0.028 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('chandler_plaque_emblem', plaqueMesh, matGuildDecal, [0.24 * S, 0.078 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Front Iron Tool Hook (slot_1 visual anchor)
  const hookGeo = makeTaperedTube(
    [[0, 0, 0], [0, -0.022 * S, 0.034 * S], [0, 0.008 * S, 0.048 * S]],
    [0.009 * S, 0.008 * S, 0.006 * S], 10, 6
  );
  const toolHook = makeMesh('bench_front_tool_hook', hookGeo, matIron);
  toolHook.position.set(L.benchW * 0.34, L.benchH - L.deckThick * 0.5, L.benchD * 0.5 - 0.004 * S);
  animGroup.add(toolHook);
  hookGeo.dispose();

  // 2. Warming Stone Hearth & Glowing Charcoal Brazier beneath the Vat
  const hearthPlinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rVatOuter * 1.06, 0],
    [L.rVatOuter * 1.02, 0.06 * S],
    [L.rVatOuter * 0.92, L.hearthH],
    [0, L.hearthH]
  ], 10)));
  const hearthBase = markNamedPart(makeMesh('warming_hearth_base', hearthPlinthGeo, matStone));
  hearthBase.position.set(L.vatX, 0, L.vatZ);
  animGroup.add(hearthBase);
  hearthPlinthGeo.dispose();

  const brazierGeo = makeLatheProfile([
    [0, 0],
    [L.rVatOuter * 0.78, 0],
    [L.rVatOuter * 0.88, 0.14 * S],
    [L.rVatOuter * 0.92, 0.17 * S],
    [L.rVatOuter * 0.78, 0.17 * S],
    [L.rVatOuter * 0.70, 0.06 * S],
    [0, 0.06 * S]
  ], 16);
  const brazierBowl = markNamedPart(makeMesh('brazier_fire_bowl', brazierGeo, matIron));
  brazierBowl.position.set(L.vatX, L.hearthH - 0.015 * S, L.vatZ);
  animGroup.add(brazierBowl);
  brazierGeo.dispose();

  const emberGeo = makeLatheProfile([
    [0, 0],
    [L.rVatOuter * 0.68, 0],
    [L.rVatOuter * 0.62, 0.048 * S],
    [L.rVatOuter * 0.36, 0.082 * S],
    [0, 0.095 * S]
  ], 12);
  const emberBed = markNamedPart(makeMesh('brazier_ember_core', emberGeo, matEmber, false));
  emberBed.position.set(L.vatX, L.hearthH + 0.075 * S, L.vatZ);
  animGroup.add(emberBed);
  emberGeo.dispose();

  // Rear Iron Ash Hatch on Hearth (back_34 detail)
  const ashDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.09 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const ashDoor = makeMesh('hearth_rear_ash_door', ashDoorGeo, matIron);
  ashDoor.position.set(L.vatX, L.hearthH * 0.52, L.vatZ - L.rVatOuter * 0.94);
  animGroup.add(ashDoor);
  ashDoorGeo.dispose();

  // 3. Hammered Copper Wax Vat & Molten Beeswax Pool
  const vatCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rVatOuter + 0.032 * S, 0],
    [L.rVatOuter + 0.032 * S, 0.032 * S],
    [L.rVatOuter + 0.018 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 20);
  const vatCollar = makeMesh('vat_deck_collar', vatCollarGeo, matIron);
  vatCollar.position.set(L.vatX, L.benchH - 0.008 * S, L.vatZ);
  animGroup.add(vatCollar);
  vatCollarGeo.dispose();

  const vatGeo = makeLatheProfile([
    [0, 0],
    [L.rVatOuter * 0.80, 0],
    [L.rVatOuter * 0.96, L.vatH * 0.25],
    [L.rVatOuter * 1.03, L.vatH * 0.58],
    [L.rVatOuter * 0.97, L.vatH * 0.88],
    [L.rVatOuter * 1.08, L.vatH * 0.96],
    [L.rVatOuter * 1.06, L.vatH],
    [L.rVatInner, L.vatH],
    [L.rVatInner * 0.96, L.vatH * 0.72],
    [0, L.vatH * 0.72]
  ], 22);
  const waxVat = markNamedPart(makeMesh('copper_wax_vat', vatGeo, matCopper));
  waxVat.position.set(L.vatX, L.vatBaseY, L.vatZ);
  animGroup.add(waxVat);
  vatGeo.dispose();

  // Brass Hoop Band & Twin Iron Bail Handles on Vat
  const hoopGeo = new THREE.TorusGeometry(L.rVatOuter * 1.03, 0.010 * S, 8, 22);
  const vatHoop = makeMesh('vat_brass_hoop', hoopGeo, matBrass);
  vatHoop.rotation.x = Math.PI / 2;
  vatHoop.position.set(L.vatX, L.vatBaseY + L.vatH * 0.62, L.vatZ);
  animGroup.add(vatHoop);
  hoopGeo.dispose();

  const bailGeo = new THREE.TorusGeometry(0.042 * S, 0.009 * S, 7, 14);
  for (const sx of [-1, 1]) {
    const bail = makeMesh(`vat_handle_${sx > 0 ? 'l' : 'r'}`, bailGeo, matIron);
    bail.rotation.y = Math.PI / 2;
    bail.rotation.z = sx * 0.35;
    bail.position.set(L.vatX + sx * (L.rVatOuter * 1.04), L.vatBaseY + L.vatH * 0.78, L.vatZ);
    animGroup.add(bail);
  }
  bailGeo.dispose();

  // Molten Beeswax Liquid Surface inside Vat
  const moltenGeo = makeLatheProfile([
    [0, 0],
    [L.rVatInner * 0.98, 0],
    [L.rVatInner * 0.98, 0.028 * S],
    [L.rVatInner * 0.55, 0.034 * S],
    [0, 0.036 * S]
  ], 18);
  const moltenWax = markNamedPart(makeMesh('molten_beeswax_pool', moltenGeo, matMolten, false));
  moltenWax.position.set(L.vatX, L.vatRimY - 0.068 * S, L.vatZ);
  animGroup.add(moltenWax);
  moltenGeo.dispose();

  // 4. Twin Mortised Timber A-Frame Uprights & Trunnion Bearings
  const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightThick, L.uprightH, L.uprightThick * 1.15, 0.010 * S, 1, L.smooth, 0.86));
  const bearingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, -0.038 * S], [0.042 * S, -0.038 * S], [0.034 * S, 0.042 * S], [0, 0.056 * S], [-0.034 * S, 0.042 * S]],
    0.036 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 7, 5);

  for (const sx of [-1, 1]) {
    const ux = L.vatX + sx * L.uprightSpanHalf;
    const tag = sx > 0 ? 'l' : 'r';

    const upright = markNamedPart(makeMesh(`rack_upright_${tag}`, uprightGeo, matWood));
    upright.position.set(ux, L.benchH + L.uprightH * 0.5 - 0.018 * S, L.pivotZ);
    animGroup.add(upright);

    // Front & rear diagonal timber braces anchoring upright to bench deck
    makeStrutBetween(
      `upright_brace_f_${tag}`,
      [ux, L.benchH + L.uprightH * 0.36, L.pivotZ],
      [ux, L.benchH - 0.006 * S, L.pivotZ + 0.24 * S],
      0.022 * S, matWoodDark, { embed: 0.016 * S, parent: animGroup }
    );
    makeStrutBetween(
      `upright_brace_b_${tag}`,
      [ux, L.benchH + L.uprightH * 0.34, L.pivotZ],
      [ux, L.benchH - 0.006 * S, L.pivotZ - 0.14 * S],
      0.020 * S, matWoodDark, { embed: 0.016 * S, parent: animGroup }
    );

    const bearing = makeMesh(`trunnion_bearing_${tag}`, bearingGeo, matIron);
    bearing.position.set(ux, L.trunnionY, L.pivotZ);
    animGroup.add(bearing);

    const brassCap = makeMesh(`trunnion_cap_${tag}`, rivetGeo, matBrass);
    brassCap.scale.set(1.6, 1.6, 1.6);
    brassCap.position.set(ux + sx * (L.uprightThick * 0.56), L.trunnionY, L.pivotZ);
    animGroup.add(brassCap);
  }
  uprightGeo.dispose();
  bearingGeo.dispose();

  // Rear Cross-Tie Beam & Diagonal X-Bracing between Uprights (back_34 detail)
  const crossTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightSpanHalf * 2 + 0.09 * S, 0.056 * S, 0.052 * S, 0.009 * S, 1, L.smooth));
  const crossTie = markNamedPart(makeMesh('rack_top_tie_beam', crossTieGeo, matWoodDark));
  crossTie.position.set(L.vatX, L.benchH + L.uprightH - 0.015 * S, L.pivotZ);
  animGroup.add(crossTie);
  crossTieGeo.dispose();

  makeStrutBetween(
    'rack_rear_xbrace_a',
    [L.vatX - L.uprightSpanHalf, L.benchH + 0.12 * S, L.pivotZ - 0.018 * S],
    [L.vatX + L.uprightSpanHalf, L.benchH + L.uprightH * 0.56, L.pivotZ - 0.018 * S],
    0.015 * S, matIron, { embed: 0.016 * S, parent: animGroup }
  );
  makeStrutBetween(
    'rack_rear_xbrace_b',
    [L.vatX + L.uprightSpanHalf, L.benchH + 0.12 * S, L.pivotZ - 0.028 * S],
    [L.vatX - L.uprightSpanHalf, L.benchH + L.uprightH * 0.56, L.pivotZ - 0.028 * S],
    0.015 * S, matIron, { embed: 0.016 * S, parent: animGroup }
  );

  // 5. Hinged Counterweighted Dipping Arm & Suspended Candle Rack (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.vatX, L.trunnionY, L.pivotZ], {
    role: 'dipping_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 28] },
    defaultOpenRatio: dipAmount
  }));

  // Dip angle: dipAmount 0 -> raised (-0.18 rad), dipAmount 1 -> dipped into vat (+0.26 rad)
  const dipAngleRad = -0.18 + dipAmount * 0.44;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_dip_offset', { rot: [dipAngleRad, 0, 0] });

  // Horizontal Iron Axle Rod spanning both trunnion bearings
  const axleGeo = makeLatheProfile([
    [0, -L.uprightSpanHalf - 0.042 * S],
    [0.018 * S, -L.uprightSpanHalf - 0.042 * S],
    [0.018 * S, L.uprightSpanHalf + 0.042 * S],
    [0, L.uprightSpanHalf + 0.042 * S]
  ], 12);
  const axleMesh = makeMesh('lever_trunnion_axle', axleGeo, matIron);
  axleMesh.rotation.z = -Math.PI / 2;
  leverOffset.add(axleMesh);
  axleGeo.dispose();

  // Twin Cantilevered Oak Rocker Arms extending forward over vat (+Z) and back to counterweight (-Z)
  const totalArmLen = L.armFwdLen + L.armRearLen;
  const armCenterZ = (L.armFwdLen - L.armRearLen) * 0.5;
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, totalArmLen, 0.008 * S, 1, L.smooth));
  const armHalfX = L.yokeW * 0.46;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const arm = markNamedPart(makeMesh(`dipping_rocker_arm_${tag}`, armGeo, matWood));
    arm.position.set(sx * armHalfX, 0, armCenterZ);
    leverOffset.add(arm);

    // Forged Iron Collar at Pivot Hub
    const hubRing = makeMesh(`lever_hub_band_${tag}`, makeRoundedBox(0.046 * S, 0.056 * S, 0.056 * S, 0.008 * S, 1, 2.8), matBrass);
    hubRing.position.set(sx * armHalfX, 0, 0);
    leverOffset.add(hubRing);

    // Vertical Suspension Hanger Rods down to the Dipping Cradle Frame
    makeStrutBetween(
      `dipping_hanger_${tag}`,
      [sx * armHalfX, 0, L.armFwdLen - 0.02 * S],
      [sx * armHalfX, -L.yokeDropH, L.armFwdLen - 0.02 * S],
      0.011 * S, matIron, { embed: 0.014 * S, parent: leverOffset }
    );
  }
  armGeo.dispose();

  // Rear Iron Counterweight Drum & Leather Pull Handle (-Z side of lever)
  const weightBarGeo = makeLatheProfile([
    [0, -armHalfX - 0.025 * S],
    [L.rWeight * 0.48, -armHalfX - 0.025 * S],
    [L.rWeight, -armHalfX * 0.72],
    [L.rWeight, armHalfX * 0.72],
    [L.rWeight * 0.48, armHalfX + 0.025 * S],
    [0, armHalfX + 0.025 * S]
  ], 14);
  const counterWeight = markNamedPart(makeMesh('lever_counterweight', weightBarGeo, matIron));
  counterWeight.rotation.z = -Math.PI / 2;
  counterWeight.position.set(0, 0, -L.armRearLen + 0.025 * S);
  leverOffset.add(counterWeight);
  weightBarGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -0.072 * S],
    [0.018 * S, -0.072 * S],
    [0.022 * S, 0],
    [0.018 * S, 0.072 * S],
    [0, 0.072 * S]
  ], 12);
  const handleGrip = markNamedPart(makeMesh('lever_leather_handle', gripGeo, matLeather));
  handleGrip.rotation.z = -Math.PI / 2;
  handleGrip.position.set(0, -0.024 * S, -L.armRearLen - 0.055 * S);
  leverOffset.add(handleGrip);
  gripGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `handle_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.072 * S, -0.024 * S, -L.armRearLen - 0.055 * S],
      [sx * (armHalfX * 0.65), 0, -L.armRearLen + 0.025 * S],
      0.008 * S, matBrass, { embed: 0.012 * S, parent: leverOffset }
    );
  }

  // Suspended Rectangular Dipping Cradle Frame (holds rodCount wooden dipping rods + candles)
  const cradleDepth = Math.min(0.24 * S, L.rVatInner * 1.18);
  const cradleRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.030 * S, cradleDepth, 0.006 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`dipping_cradle_rail_${sx > 0 ? 'l' : 'r'}`, cradleRailGeo, matWoodDark);
    rail.position.set(sx * armHalfX, -L.yokeDropH, L.armFwdLen - 0.02 * S);
    leverOffset.add(rail);
  }
  cradleRailGeo.dispose();

  // Sculpted Beeswax Taper Candle Profile (watertight lathe)
  const candleGeo = makeLatheProfile([
    [0, -L.candleLen],
    [L.rCandle * 0.72, -L.candleLen],
    [L.rCandle * 1.14, -L.candleLen * 0.84],
    [L.rCandle * 1.02, -L.candleLen * 0.45],
    [L.rCandle * 0.78, -L.candleLen * 0.08],
    [L.rCandle * 0.36, 0],
    [0, 0]
  ], 10);

  const wickLoopGeo = new THREE.TorusGeometry(L.rRod * 1.08, 0.0036 * S, 6, 10);
  const dippingRodGeo = makeLatheProfile([
    [0, -(armHalfX + 0.042 * S)],
    [L.rRod, -(armHalfX + 0.042 * S)],
    [L.rRod, armHalfX + 0.042 * S],
    [0, armHalfX + 0.042 * S]
  ], 10);

  const candlesPerRod = Math.max(3, Math.min(5, Math.floor((armHalfX * 1.65) / (L.rCandle * 3.4))));
  for (let ri = 0; ri < rodCount; ri++) {
    const rzFrac = rodCount > 1 ? (ri / (rodCount - 1)) - 0.5 : 0;
    const rodZ = L.armFwdLen - 0.02 * S + rzFrac * (cradleDepth - 0.055 * S);
    const rodY = -L.yokeDropH + 0.020 * S;

    const rodMesh = markNamedPart(makeMesh(`dipping_rod_${ri + 1}`, dippingRodGeo, matWood));
    rodMesh.rotation.z = -Math.PI / 2;
    rodMesh.position.set(0, rodY, rodZ);
    leverOffset.add(rodMesh);

    // Brass End Ferrules on Dipping Rod
    for (const sx of [-1, 1]) {
      const ferrule = makeMesh(`rod_ferrule_${ri + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      ferrule.scale.set(1.4, 1.4, 1.4);
      ferrule.position.set(sx * (armHalfX + 0.040 * S), rodY, rodZ);
      leverOffset.add(ferrule);
    }

    for (let ci = 0; ci < candlesPerRod; ci++) {
      const cxFrac = candlesPerRod > 1 ? (ci / (candlesPerRod - 1)) - 0.5 : 0;
      const cx = cxFrac * (armHalfX * 1.42);
      const lenJitter = 0.90 + rand() * 0.18;
      const tiltX = (rand() - 0.5) * 0.06;
      const tiltZ = (rand() - 0.5) * 0.06;

      const loop = makeMesh(`candle_wick_loop_${ri + 1}_${ci + 1}`, wickLoopGeo, matWick);
      loop.rotation.y = Math.PI / 2;
      loop.position.set(cx, rodY, rodZ);
      leverOffset.add(loop);

      const candle = makeMesh(`dipped_candle_${ri + 1}_${ci + 1}`, candleGeo, matWax);
      candle.position.set(cx, rodY - L.rRod * 0.65, rodZ);
      candle.scale.set(1, lenJitter, 1);
      candle.rotation.set(tiltX, 0, tiltZ);
      leverOffset.add(candle);
    }
  }
  dippingRodGeo.dispose();
  wickLoopGeo.dispose();

  // 6. Optional Structure: Side Drying Shelf, Finished Candles, Beeswax Cakes & Brass Ladle
  if (hasDryingShelf) {
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.34 * S, 0.036 * S, 0.007 * S, 1, L.smooth));
    const shelfHalfZ = L.benchD * 0.34;
    for (const sz of [-1, 1]) {
      const sp = makeMesh(`drying_rack_post_${sz > 0 ? 'f' : 'b'}`, postGeo, matWoodDark);
      sp.position.set(L.shelfX, L.benchH + 0.16 * S, sz * shelfHalfZ);
      animGroup.add(sp);
    }
    postGeo.dispose();

    const dryBarGeo = makeLatheProfile([
      [0, -shelfHalfZ - 0.025 * S],
      [0.011 * S, -shelfHalfZ - 0.025 * S],
      [0.011 * S, shelfHalfZ + 0.025 * S],
      [0, shelfHalfZ + 0.025 * S]
    ], 10);
    const dryBar = markNamedPart(makeMesh('side_drying_bar', dryBarGeo, matWood));
    dryBar.rotation.x = Math.PI / 2;
    dryBar.position.set(L.shelfX, L.benchH + 0.31 * S, 0);
    animGroup.add(dryBar);
    dryBarGeo.dispose();

    // Hanging Finished Beeswax Candles on Side Drying Bar
    for (let di = 0; di < 3; di++) {
      const dz = (di - 1) * 0.11 * S;
      const dryCandle = makeMesh(`drying_candle_${di + 1}`, candleGeo, matWax);
      dryCandle.position.set(L.shelfX, L.benchH + 0.30 * S, dz);
      dryCandle.scale.set(0.95, 0.82 + di * 0.05, 0.95);
      dryCandle.rotation.z = (rand() - 0.5) * 0.05;
      animGroup.add(dryCandle);
    }

    // Stacked Raw Beeswax Cakes on Bench Deck (front-right corner)
    const cakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.038 * S, 0.085 * S, 0.010 * S, 1, 2.4));
    const cake1 = markNamedPart(makeMesh('raw_beeswax_cake_1', cakeGeo, matWax));
    cake1.position.set(L.shelfX - 0.01 * S, L.benchH + 0.018 * S, L.benchD * 0.28);
    cake1.rotation.y = 0.18;
    animGroup.add(cake1);

    const cake2 = makeMesh('raw_beeswax_cake_2', cakeGeo, matWax);
    cake2.position.set(L.shelfX + 0.005 * S, L.benchH + 0.056 * S, L.benchD * 0.27);
    cake2.rotation.y = -0.24;
    animGroup.add(cake2);
    cakeGeo.dispose();

    // Standing Lit Workshop Tester Candle in Brass Saucer (gives crisp nightMode accent)
    const saucerGeo = makeLatheProfile([
      [0, 0],
      [0.048 * S, 0],
      [0.056 * S, 0.018 * S],
      [0.044 * S, 0.020 * S],
      [0, 0.012 * S]
    ], 14);
    const saucer = markNamedPart(makeMesh('tester_candle_saucer', saucerGeo, matBrass));
    saucer.position.set(L.shelfX + 0.015 * S, L.benchH - 0.002 * S, -L.benchD * 0.24);
    animGroup.add(saucer);
    saucerGeo.dispose();

    const pillarGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.022 * S, 0.095 * S],
      [0.016 * S, 0.102 * S],
      [0, 0.102 * S]
    ], 12);
    const testerCandle = makeMesh('tester_pillar_candle', pillarGeo, matWax);
    testerCandle.position.set(L.shelfX + 0.015 * S, L.benchH + 0.008 * S, -L.benchD * 0.24);
    animGroup.add(testerCandle);
    pillarGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.009 * S, 0.010 * S],
      [0.007 * S, 0.026 * S],
      [0, 0.042 * S]
    ], 8);
    const testerFlame = markNamedPart(makeMesh('tester_candle_flame', flameGeo, matFlame, false));
    testerFlame.position.set(L.shelfX + 0.015 * S, L.benchH + 0.110 * S, -L.benchD * 0.24);
    animGroup.add(testerFlame);
    flameGeo.dispose();

    // Brass Pouring Ladle resting across right bench edge
    const ladleBowlGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0.008 * S],
      [0.044 * S, 0.038 * S],
      [0.036 * S, 0.038 * S],
      [0, 0.014 * S]
    ], 12);
    const ladleBowl = makeMesh('brass_ladle_bowl', ladleBowlGeo, matBrass);
    ladleBowl.position.set(L.shelfX - 0.045 * S, L.benchH - 0.002 * S, 0.02 * S);
    animGroup.add(ladleBowl);
    ladleBowlGeo.dispose();

    makeStrutBetween(
      'brass_ladle_handle',
      [L.shelfX - 0.045 * S, L.benchH + 0.026 * S, 0.04 * S],
      [L.shelfX + 0.055 * S, L.benchH + 0.014 * S, 0.24 * S],
      0.007 * S, matBrass, { embed: 0.010 * S, parent: animGroup }
    );
  }

  candleGeo.dispose();
  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.vatX, L.vatRimY - 0.03 * S, L.vatZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [hasDryingShelf ? L.shelfX : L.benchW * 0.34, L.benchH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.benchW * 0.34, L.benchH - L.deckThick * 0.5, L.benchD * 0.5 + 0.048 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addCollider({
    name: 'col_rack_bench',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.benchH * 0.5, 0],
    halfExtents: [L.benchW * 0.5, L.benchH * 0.5, L.benchD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_rack_upper_frame',
    type: 'box',
    parentNode: animGroup,
    center: [L.vatX, L.benchH + L.uprightH * 0.5, L.pivotZ + 0.04 * S],
    halfExtents: [L.uprightSpanHalf + 0.05 * S, L.uprightH * 0.5, 0.28 * S],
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