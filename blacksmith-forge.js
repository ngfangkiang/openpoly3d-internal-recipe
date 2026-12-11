// Asset: blacksmith_forge | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'blacksmith_forge',
  name: 'Blacksmith Forge',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'interactive_bellows', 'emissive_hearth', 'customizable_colorway'],
  sceneTags: ['blacksmith', 'forge', 'anvil', 'bellows', 'crafting', 'medieval', 'hearth', 'firepit'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed forge firepit for smelting ores, ingots, or fire VFX',
    slot_1: 'Anvil work face (or hearth front ledge) for resting forged blades or crafting tools',
    top_stack: 'Chimney flue exhaust crown for smoke or ember VFX emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'village_hearth',
      options: ['village_hearth', 'dwarven_foundry', 'royal_armory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    forgeWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.00,
      max: 1.65,
      step: 0.05
    },
    hasAnvilStation: {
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
      label: 'Village Hearth Forge',
      values: { colorway: 'village_hearth', accentColor: '', forgeWidth: 1.28, hasAnvilStation: true, pumpAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Hearth',
      values: { colorway: 'village_hearth', accentColor: '', forgeWidth: 1.00, hasAnvilStation: false, pumpAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Dwarven Foundry',
      values: { colorway: 'dwarven_foundry', accentColor: '', forgeWidth: 1.60, hasAnvilStation: true, pumpAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Blazing Night Foundry',
      values: { colorway: 'dwarven_foundry', accentColor: '#FF6B1A', forgeWidth: 1.35, hasAnvilStation: true, pumpAmount: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Royal Runeforge Hearth',
      values: { colorway: 'royal_armory', accentColor: '#00E5FF', forgeWidth: 1.45, hasAnvilStation: false, pumpAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'blacksmith_weapon_rack',
    'wooden_coal_cart',
    'grindstone_wheel_bench',
    'forged_iron_ingot_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['village_hearth', 'dwarven_foundry', 'royal_armory'], 'village_hearth');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const forgeWidth = clamp(options.forgeWidth, 1.00, 1.65, 1.28);
  const hasAnvilStation = options.hasAnvilStation !== undefined ? Boolean(options.hasAnvilStation) : true;
  const pumpAmount = clamp(options.pumpAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, forgeWidth, hasAnvilStation, pumpAmount, nightMode, scale: scaleVal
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
    village_hearth:  { stone: '#7C818A', stoneDark: '#595E68', wood: '#8D5B34', woodDark: '#633E22', leather: '#7A482B', iron: '#383E47', steel: '#AEB9C6', brass: '#D4A24C', ember: '#FF8A1F', water: '#4FA8C8' },
    dwarven_foundry: { stone: '#5E626C', stoneDark: '#3E424A', wood: '#6B4428', woodDark: '#472B18', leather: '#5E3424', iron: '#2C313A', steel: '#9AA6B5', brass: '#E2A83B', ember: '#FF5E1A', water: '#3E8FA8' },
    royal_armory:    { stone: '#8E929B', stoneDark: '#646A76', wood: '#7E4D2C', woodDark: '#52311B', leather: '#8C3E32', iron: '#353C4A', steel: '#C2CDD9', brass: '#E5BC54', ember: '#FF9E2C', water: '#5CB8D8' }
  };
  const pal = PALETTES[colorway] || PALETTES.village_hearth;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const plinthH = 0.075 * S;
  const hearthW = forgeWidth * S;
  const hearthH = 0.76 * S;
  const hearthD = 0.92 * S;
  const hearthTopY = plinthH + hearthH;
  const wallThick = 0.13 * S;
  const backWallH = 0.86 * S;
  const backWallD = 0.20 * S;
  const hoodBaseY = hearthTopY + 0.56 * S;
  const hoodH = 0.64 * S;
  const hoodW = hearthW * 0.96;
  const hoodD = hearthD * 0.84;
  const flueW = 0.42 * S;
  const flueH = 0.74 * S;
  const flueBaseY = hoodBaseY + hoodH - 0.03 * S;
  const capTopY = flueBaseY + flueH + 0.14 * S;

  const rStump = 0.23 * S;
  const stumpH = 0.50 * S;
  const anvilX = hearthW * 0.5 + rStump + 0.08 * S;
  const anvilZ = 0.06 * S;
  const anvilFaceY = stumpH + 0.25 * S;

  const rBarrel = 0.20 * S;
  const barrelH = 0.48 * S;
  const barrelX = anvilX - 0.04 * S;
  const barrelZ = anvilZ + rStump + rBarrel + 0.06 * S;

  const bellowsNozzleX = -hearthW * 0.5 - 0.01 * S;
  const bellowsY = plinthH + hearthH * 0.78;
  const bellowsZ = -0.04 * S;
  const bellowsLen = 0.56 * S;
  const bellowsHingeX = bellowsNozzleX - 0.12 * S;

  const L = strictLayout({
    S, plinthH, hearthW, hearthH, hearthD, hearthTopY, wallThick,
    backWallH, backWallD, hoodBaseY, hoodH, hoodW, hoodD,
    flueW, flueH, flueBaseY, capTopY,
    rStump, stumpH, anvilX, anvilZ, anvilFaceY,
    rBarrel, barrelH, barrelX, barrelZ,
    bellowsNozzleX, bellowsY, bellowsZ, bellowsLen, bellowsHingeX,
    smooth: roleProfile.smoothness || 2.35
  });

  const matStone = makeMat('mat_forge_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_forge_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matWood = makeMat('mat_forge_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matBark = makeMat('mat_forge_bark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'bark'
  });
  const matLeather = makeMat('mat_forge_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_forge_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_forge_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_forge_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCoal = makeMat('mat_forge_coal', 'stone_mineral', {
    color: '#26282E', roughness: 0.92, metalness: 0.04
  });
  const matEmber = makeMat('mat_forge_ember', 'emissive_core', {
    color: emberHex, roughness: 0.22, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.48,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.48,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matWater = makeMat('mat_forge_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.86, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.village_hearth;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_forge_stone) matByName.mat_forge_stone.color.set(p.stone);
    if (matByName.mat_forge_stone_dark) matByName.mat_forge_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_forge_wood) matByName.mat_forge_wood.color.set(p.wood);
    if (matByName.mat_forge_bark) matByName.mat_forge_bark.color.set(p.woodDark);
    if (matByName.mat_forge_leather) matByName.mat_forge_leather.color.set(p.leather);
    if (matByName.mat_forge_iron) matByName.mat_forge_iron.color.set(p.iron);
    if (matByName.mat_forge_steel) matByName.mat_forge_steel.color.set(p.steel);
    if (matByName.mat_forge_brass) matByName.mat_forge_brass.color.set(p.brass);
    if (matByName.mat_forge_water) matByName.mat_forge_water.color.set(p.water);
    if (matByName.mat_forge_ember) {
      matByName.mat_forge_ember.color.set(eHex);
      setDayEmissive(matByName.mat_forge_ember, eHex, 0.48);
      setNightEmissive(matByName.mat_forge_ember, eHex, 1.65);
    }
  });

  const forgeGroup = makeGroup('forge_hearth_assembly');
  animGroup.add(forgeGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW + 0.10 * S, L.plinthH, L.hearthD + 0.10 * S, 0.018 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('forge_plinth', plinthGeo, matStoneDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  forgeGroup.add(plinthMesh);
  plinthGeo.dispose();

  const hearthGeo = makeRecessedPanel(L.hearthW, L.hearthH, L.hearthD, L.wallThick, L.hearthH * 0.24, 0.020 * S, { upAxis: '+y' });
  const hearthMesh = markNamedPart(makeMesh('forge_hearth_base', hearthGeo, matStone));
  hearthMesh.position.set(0, L.plinthH + L.hearthH * 0.5, 0);
  forgeGroup.add(hearthMesh);
  hearthGeo.dispose();

  const alcoveW = L.hearthW * 0.54;
  const alcoveH = L.hearthH * 0.42;
  const alcoveD = 0.09 * S;
  const alcoveGeo = makeRecessedPanel(alcoveW, alcoveH, alcoveD, 0.042 * S, 0.068 * S, 0.012 * S, { upAxis: '+z' });
  const alcoveMesh = markNamedPart(makeMesh('forge_fuel_alcove', alcoveGeo, matStoneDark));
  alcoveMesh.position.set(0, L.plinthH + alcoveH * 0.5 + 0.03 * S, L.hearthD * 0.5 + alcoveD * 0.5 - 0.016 * S);
  forgeGroup.add(alcoveMesh);
  alcoveGeo.dispose();

  const storeCoalGeo = makeFaceted(makeSmoothBlob(0.055 * S, { wSeg: 7, hSeg: 5, amp: 0.14, freq: 2.5, scaleX: 1.2, scaleY: 0.72, scaleZ: 0.9, seed: 11 }));
  for (const [ci, cx, cy, cz] of [
    [1, -0.11, 0.04, 0.01], [2, 0.0, 0.05, 0.015], [3, 0.11, 0.04, 0.008],
    [4, -0.055, 0.095, 0.005], [5, 0.06, 0.09, 0.006]
  ]) {
    const sc = makeMesh(`forge_stored_coal_${ci}`, storeCoalGeo, matCoal);
    sc.position.set(cx * S, L.plinthH + 0.065 * S + cy * S, L.hearthD * 0.5 + cz * S);
    sc.rotation.set(0.2 * ci, 0.5 * ci, 0.15 * ci);
    forgeGroup.add(sc);
  }
  storeCoalGeo.dispose();

  const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.hearthH + 0.024 * S, 0.095 * S, 0.016 * S, 2, L.smooth));
  const strapBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW + 0.036 * S, 0.042 * S, L.hearthD + 0.036 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const q = makeMesh(`forge_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStoneDark);
      q.position.set(sx * (L.hearthW * 0.5 - 0.028 * S), L.plinthH + L.hearthH * 0.5, sz * (L.hearthD * 0.5 - 0.028 * S));
      forgeGroup.add(q);

      const rv = makeMesh(`forge_strap_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.hearthW * 0.5 - 0.04 * S), L.hearthTopY - 0.075 * S, sz * (L.hearthD * 0.5 + 0.020 * S));
      forgeGroup.add(rv);
    }
  }
  const upperBand = makeMesh('forge_iron_band_top', strapBandGeo, matIron);
  upperBand.position.set(0, L.hearthTopY - 0.075 * S, 0);
  forgeGroup.add(upperBand);
  quoinGeo.dispose(); strapBandGeo.dispose();

  const coalBedGeo = makeSmoothBlob(L.hearthW * 0.28, {
    wSeg: 14, hSeg: 9, amp: 0.10, freq: 3.4, scaleX: 1.24, scaleY: 0.34, scaleZ: 0.92, seed: 19
  });
  const coalBed = markNamedPart(makeMesh('forge_coal_bed', coalBedGeo, matCoal));
  coalBed.position.set(0, L.hearthTopY - 0.095 * S, 0.02 * S);
  forgeGroup.add(coalBed);
  coalBedGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
  for (const [ei, ex, ey, ez, sc] of [
    [1, 0.0, 0.032, 0.02, 1.25], [2, -0.14, 0.018, 0.05, 0.92], [3, 0.13, 0.022, -0.04, 0.98],
    [4, -0.06, 0.024, -0.09, 0.84], [5, 0.09, 0.016, 0.09, 0.86]
  ]) {
    const emb = makeMesh(`forge_ember_${ei}`, emberGeo, matEmber, false);
    emb.position.set(ex * S, L.hearthTopY - 0.068 * S + ey * S, ez * S);
    emb.scale.set(sc, sc * 0.72, sc);
    emb.rotation.set(0.4 * ei, 0.8 * ei, 0.25 * ei);
    forgeGroup.add(emb);
  }
  emberGeo.dispose();

  const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.032 * S, 0.062 * S, 0.008 * S, 1, 2.8));
  const heatedIngot = markNamedPart(makeMesh('forge_heated_ingot', ingotGeo, matEmber, false));
  heatedIngot.position.set(0.08 * S, L.hearthTopY - 0.028 * S, 0.08 * S);
  heatedIngot.rotation.set(0.14, -0.42, -0.10);
  forgeGroup.add(heatedIngot);
  ingotGeo.dispose();

  const backWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW * 0.94, L.backWallH, L.backWallD, 0.022 * S, 2, L.smooth));
  const backWall = markNamedPart(makeMesh('forge_back_wall', backWallGeo, matStone));
  backWall.position.set(0, L.hearthTopY + L.backWallH * 0.5 - 0.02 * S, -L.hearthD * 0.5 + L.backWallD * 0.5 + 0.012 * S);
  forgeGroup.add(backWall);
  backWallGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.hearthH + L.backWallH * 0.72, 0.10 * S, 0.016 * S, 2, L.smooth, 0.82));
  for (const sx of [-1, 1]) {
    const buttress = makeMesh(`forge_rear_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matStoneDark);
    buttress.position.set(sx * (L.hearthW * 0.30), L.plinthH + (L.hearthH + L.backWallH * 0.72) * 0.5, -L.hearthD * 0.5 - 0.025 * S);
    forgeGroup.add(buttress);
  }
  buttressGeo.dispose();

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.30 * S, 0.036 * S, 0.008 * S, 1, 3.0));
  const rearHatch = makeMesh('forge_rear_cleanout_hatch', hatchGeo, matIron);
  rearHatch.position.set(0, L.plinthH + L.hearthH * 0.52, -L.hearthD * 0.5 - 0.014 * S);
  forgeGroup.add(rearHatch);
  hatchGeo.dispose();

  const hoodRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.04 * S, 0.075 * S, L.hoodD + 0.04 * S, 0.014 * S, 2, L.smooth));
  const hoodRim = markNamedPart(makeMesh('forge_hood_rim', hoodRimGeo, matIron));
  hoodRim.position.set(0, L.hoodBaseY, -L.hearthD * 0.5 + L.hoodD * 0.5 + 0.01 * S);
  forgeGroup.add(hoodRim);
  hoodRimGeo.dispose();

  const hoodBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, L.hoodH, L.hoodD, 0.026 * S, 2, L.smooth, 0.52));
  const hoodBody = markNamedPart(makeMesh('forge_chimney_hood', hoodBodyGeo, matIron));
  hoodBody.position.set(0, L.hoodBaseY + L.hoodH * 0.5 + 0.01 * S, -L.hearthD * 0.5 + L.hoodD * 0.5 + 0.01 * S);
  forgeGroup.add(hoodBody);
  hoodBodyGeo.dispose();

  const hoodFrontZ = -L.hearthD * 0.5 + L.hoodD + 0.01 * S;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `forge_hood_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.hearthW * 0.5 - 0.075 * S), L.hearthTopY - 0.02 * S, L.hearthD * 0.5 - 0.14 * S],
      [sx * (L.hoodW * 0.5 - 0.055 * S), L.hoodBaseY + 0.02 * S, hoodFrontZ - 0.05 * S],
      [0.032 * S, 0.026 * S],
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: forgeGroup }
    );
    const hoodRivet = makeMesh(`forge_hood_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    hoodRivet.position.set(sx * (L.hoodW * 0.36), L.hoodBaseY, hoodFrontZ + 0.022 * S);
    forgeGroup.add(hoodRivet);
  }

  const flueZ = -L.hearthD * 0.5 + L.hoodD * 0.44;
  const flueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flueW, L.flueH, L.flueW, 0.024 * S, 2, L.smooth, 0.90));
  const flueMesh = markNamedPart(makeMesh('forge_chimney_flue', flueGeo, matStone));
  flueMesh.position.set(0, L.flueBaseY + L.flueH * 0.5, flueZ);
  forgeGroup.add(flueMesh);
  flueGeo.dispose();

  const flueCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flueW + 0.048 * S, 0.048 * S, L.flueW + 0.048 * S, 0.010 * S, 1, 2.8));
  for (const [fi, fy] of [[1, L.flueBaseY + L.flueH * 0.34], [2, L.flueBaseY + L.flueH * 0.88]]) {
    const fc = makeMesh(`forge_flue_collar_${fi}`, flueCollarGeo, matIron);
    fc.position.set(0, fy, flueZ);
    forgeGroup.add(fc);
  }
  flueCollarGeo.dispose();

  const capPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flueW + 0.14 * S, 0.055 * S, L.flueW + 0.14 * S, 0.014 * S, 2, L.smooth, 0.76));
  const capPlate = markNamedPart(makeMesh('forge_chimney_cap', capPlateGeo, matIron));
  capPlate.position.set(0, L.capTopY, flueZ);
  forgeGroup.add(capPlate);
  capPlateGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `forge_cap_strut_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
        [sx * (L.flueW * 0.38), L.flueBaseY + L.flueH - 0.02 * S, flueZ + sz * (L.flueW * 0.38)],
        [sx * (L.flueW * 0.42), L.capTopY - 0.01 * S, flueZ + sz * (L.flueW * 0.42)],
        0.016 * S,
        matIron,
        { embed: 0.015 * S, radialSeg: 6, parent: forgeGroup }
      );
    }
  }

  const matPlaqueDecal = makeCanvasDecal('mat_forge_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5BC54';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.40);
    ctx2d.lineTo(w * 0.78, h * 0.40);
    ctx2d.lineTo(w * 0.68, h * 0.56);
    ctx2d.lineTo(w * 0.32, h * 0.56);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = '#FFF2D6';
    ctx2d.fillText('IRONWORKS', w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.30 });

  mountSurfaceDecal('forge_guild_plaque', hoodBody, matPlaqueDecal, [L.hoodW * 0.44, L.hoodH * 0.36], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: forgeGroup
  });

  const rackBar = makeStrutBetween(
    'forge_tool_rack_bar',
    [L.hearthW * 0.5 + 0.032 * S, L.hearthTopY - 0.14 * S, -0.22 * S],
    [L.hearthW * 0.5 + 0.032 * S, L.hearthTopY - 0.14 * S, 0.24 * S],
    0.014 * S,
    matIron,
    { embed: 0.01 * S, radialSeg: 8, parent: forgeGroup }
  );
  for (const tz of [-0.18 * S, 0.20 * S]) {
    makeStrutBetween(
      `forge_rack_bracket_${tz > 0 ? 'f' : 'b'}`,
      [L.hearthW * 0.5 - 0.02 * S, L.hearthTopY - 0.14 * S, tz],
      [L.hearthW * 0.5 + 0.034 * S, L.hearthTopY - 0.14 * S, tz],
      0.013 * S,
      matIron,
      { embed: 0.012 * S, radialSeg: 6, parent: forgeGroup }
    );
  }
  const tongsGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.34 * S, 0.038 * S, 0.005 * S, 1, 2.6));
  const hangingTongs = makeMesh('forge_hanging_tongs', tongsGeo, matSteel);
  hangingTongs.position.set(L.hearthW * 0.5 + 0.036 * S, L.hearthTopY - 0.30 * S, 0.06 * S);
  hangingTongs.rotation.z = 0.04;
  forgeGroup.add(hangingTongs);
  tongsGeo.dispose();

  const bellowsGroup = makeGroup('forge_bellows_assembly');
  animGroup.add(bellowsGroup);

  const standPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.bellowsY - 0.06 * S, 0.068 * S, 0.012 * S, 2, L.smooth));
  for (const sz of [-1, 1]) {
    const leg = makeMesh(`bellows_stand_leg_${sz > 0 ? 'f' : 'b'}`, standPostGeo, matWood);
    leg.position.set(L.bellowsHingeX - L.bellowsLen * 0.54, (L.bellowsY - 0.06 * S) * 0.5, L.bellowsZ + sz * 0.15 * S);
    bellowsGroup.add(leg);
  }
  standPostGeo.dispose();

  makeStrutBetween(
    'bellows_stand_crossbar',
    [L.bellowsHingeX - L.bellowsLen * 0.54, L.bellowsY * 0.44, L.bellowsZ - 0.16 * S],
    [L.bellowsHingeX - L.bellowsLen * 0.54, L.bellowsY * 0.44, L.bellowsZ + 0.16 * S],
    0.022 * S,
    matWood,
    { embed: 0.02 * S, radialSeg: 8, parent: bellowsGroup }
  );

  const nozzleGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.052 * S, 0.06 * S], [0.034 * S, 0.16 * S], [0.028 * S, 0.24 * S], [0, 0.24 * S]
  ], 12);
  const nozzleMesh = markNamedPart(makeMesh('bellows_tuyere_nozzle', nozzleGeo, matBrass));
  nozzleMesh.rotation.z = -Math.PI * 0.5;
  nozzleMesh.position.set(L.bellowsHingeX - 0.04 * S, L.bellowsY, L.bellowsZ);
  bellowsGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  const boardPts = [
    [0.0, 0.055 * S], [-0.14 * S, 0.14 * S], [-0.36 * S, 0.19 * S],
    [-L.bellowsLen, 0.14 * S], [-L.bellowsLen - 0.04 * S, 0.0],
    [-L.bellowsLen, -0.14 * S], [-0.36 * S, -0.19 * S], [-0.14 * S, -0.14 * S], [0.0, -0.055 * S]
  ];
  const boardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boardPts, 0.036 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 1 }));
  const botBoard = markNamedPart(makeMesh('bellows_bottom_board', boardGeo, matWood));
  botBoard.position.set(L.bellowsHingeX, L.bellowsY - 0.085 * S, L.bellowsZ);
  bellowsGroup.add(botBoard);

  const pleatPts = [
    [-0.04 * S, 0.045 * S], [-0.16 * S, 0.125 * S], [-0.36 * S, 0.172 * S],
    [-L.bellowsLen + 0.02 * S, 0.125 * S], [-L.bellowsLen + 0.02 * S, -0.125 * S],
    [-0.36 * S, -0.172 * S], [-0.16 * S, -0.125 * S], [-0.04 * S, -0.045 * S]
  ];
  const pleatGeo = makeBeveledExtrude(pleatPts, 0.048 * S, 0.010 * S, { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 1 });
  for (let pi = 0; pi < 3; pi++) {
    const pleat = makeMesh(`bellows_leather_pleat_${pi + 1}`, pleatGeo, matLeather);
    const sc = pi === 1 ? 0.92 : 1.0;
    pleat.scale.set(sc, 1.0, sc);
    pleat.position.set(L.bellowsHingeX, L.bellowsY - 0.045 * S + pi * 0.046 * S, L.bellowsZ);
    bellowsGroup.add(pleat);
  }
  pleatGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bellowsHingeX, L.bellowsY + 0.055 * S, L.bellowsZ], {
    role: 'bellows_pump_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-26, 8] },
    defaultOpenRatio: pumpAmount
  }));
  const pumpOffset = makeOffsetGroup(leverPivot, 'bellows_pump_offset', { rot: [0, 0, -pumpAmount * 0.36] });

  const topBoard = markNamedPart(makeMesh('bellows_top_board', boardGeo, matWood));
  topBoard.position.set(0, 0.018 * S, 0);
  pumpOffset.add(topBoard);
  boardGeo.dispose();

  const handleBar = makeStrutBetween(
    'bellows_pump_handle',
    [-L.bellowsLen * 0.72, 0.032 * S, 0],
    [-L.bellowsLen - 0.24 * S, 0.14 * S, 0],
    [0.018 * S, 0.016 * S],
    matIron,
    { embed: 0.016 * S, radialSeg: 8, parent: pumpOffset }
  );
  const gripGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0.01 * S], [0.028 * S, 0.07 * S], [0.024 * S, 0.14 * S], [0, 0.15 * S]
  ], 10);
  const pumpGrip = makeMesh('bellows_handle_grip', gripGeo, matWood);
  pumpGrip.rotation.z = Math.PI * 0.5 - 0.28;
  pumpGrip.position.set(-L.bellowsLen - 0.18 * S, 0.125 * S, 0);
  pumpOffset.add(pumpGrip);
  gripGeo.dispose();

  for (const [ri, rx, rz] of [[1, -0.22 * S, 0.11 * S], [2, -0.22 * S, -0.11 * S], [3, -0.44 * S, 0.12 * S], [4, -0.44 * S, -0.12 * S]]) {
    const br = makeMesh(`bellows_rivet_${ri}`, rivetGeo, matBrass);
    br.position.set(rx, 0.040 * S, rz);
    pumpOffset.add(br);
  }
  rivetGeo.dispose();

  let anvilGroup = null;
  if (hasAnvilStation) {
    anvilGroup = makeGroup('anvil_crafting_station');
    animGroup.add(anvilGroup);

    const stumpGeo = makeLatheProfile([
      [0, 0], [L.rStump * 1.12, 0], [L.rStump * 1.04, L.stumpH * 0.22],
      [L.rStump * 0.96, L.stumpH * 0.75], [L.rStump * 1.0, L.stumpH], [0, L.stumpH]
    ], 14);
    const stumpMesh = markNamedPart(makeMesh('anvil_oak_stump', stumpGeo, matBark));
    stumpMesh.position.set(L.anvilX, 0, L.anvilZ);
    anvilGroup.add(stumpMesh);
    stumpGeo.dispose();

    const hoopGeo = new THREE.TorusGeometry(L.rStump * 1.01, 0.014 * S, 8, 16);
    for (const [hi, hy] of [[1, L.stumpH * 0.28], [2, L.stumpH * 0.76]]) {
      const hoop = makeMesh(`anvil_stump_hoop_${hi}`, hoopGeo, matIron);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(L.anvilX, hy, L.anvilZ);
      anvilGroup.add(hoop);
    }
    hoopGeo.dispose();

    const anvilFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.072 * S, 0.24 * S, 0.014 * S, 2, L.smooth, 0.80));
    const anvilFoot = markNamedPart(makeMesh('anvil_base_foot', anvilFootGeo, matIron));
    anvilFoot.position.set(L.anvilX, L.stumpH + 0.028 * S, L.anvilZ);
    anvilGroup.add(anvilFoot);
    anvilFootGeo.dispose();

    const anvilWaistGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.115 * S, 0.15 * S, 0.014 * S, 2, L.smooth, 0.88));
    const anvilWaist = makeMesh('anvil_waist', anvilWaistGeo, matIron);
    anvilWaist.position.set(L.anvilX, L.stumpH + 0.115 * S, L.anvilZ);
    anvilGroup.add(anvilWaist);
    anvilWaistGeo.dispose();

    const anvilFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.095 * S, 0.19 * S, 0.014 * S, 2, L.smooth));
    const anvilFace = markNamedPart(makeMesh('anvil_face', anvilFaceGeo, matSteel));
    anvilFace.position.set(L.anvilX - 0.01 * S, L.stumpH + 0.205 * S, L.anvilZ);
    anvilGroup.add(anvilFace);
    anvilFaceGeo.dispose();

    const hornGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.056 * S, 0.07 * S], [0.028 * S, 0.17 * S], [0.008 * S, 0.22 * S], [0, 0.225 * S]
    ], 12);
    const anvilHorn = markNamedPart(makeMesh('anvil_horn', hornGeo, matSteel));
    anvilHorn.rotation.z = -Math.PI * 0.5;
    anvilHorn.position.set(L.anvilX + 0.16 * S, L.stumpH + 0.208 * S, L.anvilZ);
    anvilGroup.add(anvilHorn);
    hornGeo.dispose();

    const hammerGroup = makeGroup('anvil_smith_hammer');
    hammerGroup.position.set(L.anvilX - 0.04 * S, L.anvilFaceY + 0.022 * S, L.anvilZ + 0.01 * S);
    hammerGroup.rotation.set(0, 0.45 + (rand() - 0.5) * 0.08, 0.02);
    anvilGroup.add(hammerGroup);

    const hHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.052 * S, 0.052 * S, 0.009 * S, 1, 2.8));
    const hHead = makeMesh('hammer_head', hHeadGeo, matSteel);
    hHead.position.set(0, 0.004 * S, 0);
    hammerGroup.add(hHead);
    hHeadGeo.dispose();

    makeStrutBetween(
      'hammer_handle',
      [0, 0.004 * S, 0],
      [0, -0.004 * S, 0.26 * S],
      [0.015 * S, 0.018 * S],
      matWood,
      { embed: 0.01 * S, radialSeg: 8, parent: hammerGroup }
    );

    const barrelGeo = makeLatheProfile([
      [0, 0], [L.rBarrel * 0.90, 0], [L.rBarrel * 1.04, L.barrelH * 0.48],
      [L.rBarrel * 0.96, L.barrelH], [L.rBarrel * 0.84, L.barrelH],
      [L.rBarrel * 0.84, L.barrelH * 0.84], [0, L.barrelH * 0.84]
    ], 14);
    const quenchBarrel = markNamedPart(makeMesh('quench_water_barrel', barrelGeo, matWood));
    quenchBarrel.position.set(L.barrelX, 0, L.barrelZ);
    anvilGroup.add(quenchBarrel);
    barrelGeo.dispose();

    const bHoopGeo = new THREE.TorusGeometry(L.rBarrel * 1.02, 0.012 * S, 8, 16);
    for (const [bi, by] of [[1, L.barrelH * 0.25], [2, L.barrelH * 0.74]]) {
      const bh = makeMesh(`quench_barrel_hoop_${bi}`, bHoopGeo, matIron);
      bh.rotation.x = Math.PI * 0.5;
      bh.position.set(L.barrelX, by, L.barrelZ);
      anvilGroup.add(bh);
    }
    bHoopGeo.dispose();

    const waterGeo = new THREE.CylinderGeometry(L.rBarrel * 0.83, L.rBarrel * 0.83, 0.02 * S, 14);
    const waterMesh = makeMesh('quench_water_surface', waterGeo, matWater, false);
    waterMesh.position.set(L.barrelX, L.barrelH * 0.88, L.barrelZ);
    anvilGroup.add(waterMesh);
    waterGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.hearthTopY - 0.04 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket(
    'slot_1',
    animGroup,
    hasAnvilStation ? [L.anvilX, L.anvilFaceY + 0.01 * S, L.anvilZ] : [0, L.hearthTopY + 0.01 * S, L.hearthD * 0.36],
    [0, 0, 0],
    { accepts: ['weapon_melee', 'tool', 'prop_small'] }
  );
  addSocket('top_stack', animGroup, [0, L.capTopY + 0.04 * S, flueZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(forgeGroup, {
    name: 'col_forge_hearth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (anvilGroup) {
    addAutoCollider(anvilGroup, {
      name: 'col_anvil_station',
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