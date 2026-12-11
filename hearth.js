// Asset: hearth | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Stone cooking hearth with hollow firebox, hinged wrought-iron spark doors,
// hanging cauldron assembly, tapered chimney hood, timber mantel, and flanking tools/firewood.

export const meta = {
  id: 'hearth',
  name: 'Stone Cooking Hearth',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'light_source', 'openable_doors', 'customizable_colorway'],
  sceneTags: ['hearth', 'fireplace', 'cooking', 'crafting', 'tavern', 'stone', 'fire', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside firebox above the ember bed for hanging cauldrons, roasting spits, or fire VFX',
    top_stack: 'Center of the timber mantel shelf for placing lanterns, trophies, candles, or potion bottles',
    slot_1: 'Left mantel shelf slot for small decorative props or candles',
    slot_2: 'Right mantel shelf slot for mugs, jars, or spice tins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cottage_cobble',
      options: ['cottage_cobble', 'tavern_brick', 'dwarven_basalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hearthWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.20,
      max: 1.80,
      step: 0.05
    },
    hasCauldron: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.7,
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
      label: 'Cozy Cottage Hearth',
      values: { colorway: 'cottage_cobble', accentColor: '', hearthWidth: 1.48, hasCauldron: true, openAmount: 0.7, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Brick Hearth',
      values: { colorway: 'tavern_brick', accentColor: '', hearthWidth: 1.20, hasCauldron: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Dwarven Feast Hearth',
      values: { colorway: 'dwarven_basalt', accentColor: '', hearthWidth: 1.80, hasCauldron: true, openAmount: 1.0, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Nighttime Roaring Hearth',
      values: { colorway: 'cottage_cobble', accentColor: '#FF6B1A', hearthWidth: 1.52, hasCauldron: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arcane Basalt Hearth',
      values: { colorway: 'dwarven_basalt', accentColor: '#00E5FF', hearthWidth: 1.65, hasCauldron: false, openAmount: 0.4, nightMode: true, scale: 1.05 }
    }
  },
  relatedAssets: [
    'iron_cooking_cauldron',
    'firewood_log_rack',
    'brass_mantel_candelabra',
    'oak_tavern_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cottage_cobble', 'tavern_brick', 'dwarven_basalt'], 'cottage_cobble');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hearthWidth = clamp(options.hearthWidth, 1.20, 1.80, 1.48);
  const hasCauldron = options.hasCauldron !== undefined ? Boolean(options.hasCauldron) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.7);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, hearthWidth, hasCauldron, openAmount, nightMode, scale: scaleVal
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
    cottage_cobble: {
      stone: '#848B96', stoneTrim: '#6B727E', wood: '#9C6B3F', bark: '#6E4726',
      iron: '#3A414A', brass: '#D4A24C', ceramic: '#E8DFD1', stew: '#C86D2D',
      ember: '#FF6B1A', flame: '#FF9E2C'
    },
    tavern_brick: {
      stone: '#9C5A46', stoneTrim: '#7D4738', wood: '#7D502D', bark: '#58371E',
      iron: '#323840', brass: '#DFAA4E', ceramic: '#F2E8D5', stew: '#B85A24',
      ember: '#FF5E14', flame: '#FFA630'
    },
    dwarven_basalt: {
      stone: '#505763', stoneTrim: '#3F4550', wood: '#664329', bark: '#4B311D',
      iron: '#2E343D', brass: '#E2B454', ceramic: '#C8D0D8', stew: '#D47B2A',
      ember: '#FF751F', flame: '#FFB340'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cottage_cobble;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const hearthW = hearthWidth * S;
  const hearthD = 0.78 * S;
  const apronW = hearthW + 0.24 * S;
  const apronD = hearthD + 0.32 * S;
  const apronH = 0.10 * S;
  const apronZ = 0.14 * S;
  const bodyH = 1.04 * S;
  const jambW = 0.18 * S;
  const fireboxDepth = 0.52 * S;
  const cavityW = hearthW - jambW * 2;
  const cavityH = bodyH - jambW * 2;
  const cavityFloorY = apronH + jambW;
  const cavityTopY = apronH + bodyH - jambW;
  const bodyFrontZ = hearthD * 0.5;
  const bodyBackZ = -hearthD * 0.5;
  const cavityBackZ = bodyFrontZ - fireboxDepth;
  const mantelW = hearthW + 0.20 * S;
  const mantelH = 0.13 * S;
  const mantelD = hearthD + 0.16 * S;
  const mantelZ = 0.04 * S;
  const mantelTopY = apronH + bodyH + mantelH - 0.012 * S;
  const hoodW = hearthW * 0.84;
  const hoodH = 0.68 * S;
  const hoodD = hearthD * 0.82;
  const hoodZ = -0.05 * S;
  const flueW = hoodW * 0.54;
  const flueH = 0.38 * S;
  const flueD = hoodD * 0.58;
  const flueBaseY = mantelTopY + hoodH - 0.014 * S;
  const crownTopY = flueBaseY + flueH;
  const doorW = cavityW * 0.485;
  const doorH = cavityH * 0.94;
  const doorZ = bodyFrontZ + 0.014 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, hearthW, hearthD, apronW, apronD, apronH, apronZ,
    bodyH, jambW, fireboxDepth, cavityW, cavityH, cavityFloorY, cavityTopY,
    bodyFrontZ, bodyBackZ, cavityBackZ,
    mantelW, mantelH, mantelD, mantelZ, mantelTopY,
    hoodW, hoodH, hoodD, hoodZ,
    flueW, flueH, flueD, flueBaseY, crownTopY,
    doorW, doorH, doorZ, smoothVal
  });

  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneTrim = makeMat('mat_hearth_stone_trim', 'secondary_trim', {
    color: pal.stoneTrim, roughness: 0.82, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_hearth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matBark = makeMat('mat_hearth_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.84, metalness: 0.01, microKind: 'bark'
  });
  const matIron = makeMat('mat_hearth_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_hearth_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCeramic = makeMat('mat_hearth_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.42, metalness: 0.04
  });
  const matStew = makeMat('mat_hearth_stew', 'primary_surface', {
    color: pal.stew, roughness: 0.18, metalness: 0.05
  });
  const matEmber = makeMat('mat_hearth_ember', 'emissive_core', {
    color: emberHex, roughness: 0.20, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.55,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_hearth_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.02,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.75,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.75,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cottage_cobble;
    const eHex = rHex(applied.accentColor, p.ember);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_hearth_stone_trim) matByName.mat_hearth_stone_trim.color.set(p.stoneTrim);
    if (matByName.mat_hearth_wood) matByName.mat_hearth_wood.color.set(p.wood);
    if (matByName.mat_hearth_bark) matByName.mat_hearth_bark.color.set(p.bark);
    if (matByName.mat_hearth_iron) matByName.mat_hearth_iron.color.set(p.iron);
    if (matByName.mat_hearth_brass) matByName.mat_hearth_brass.color.set(p.brass);
    if (matByName.mat_hearth_ceramic) matByName.mat_hearth_ceramic.color.set(p.ceramic);
    if (matByName.mat_hearth_stew) matByName.mat_hearth_stew.color.set(p.stew);
    if (matByName.mat_hearth_ember) {
      matByName.mat_hearth_ember.color.set(eHex);
      setDayEmissive(matByName.mat_hearth_ember, eHex, 0.55);
      setNightEmissive(matByName.mat_hearth_ember, eHex, 1.65);
    }
    if (matByName.mat_hearth_flame) {
      matByName.mat_hearth_flame.color.set(fHex);
      setDayEmissive(matByName.mat_hearth_flame, fHex, 0.75);
      setNightEmissive(matByName.mat_hearth_flame, fHex, 1.85);
    }
  });

  // 1. Flagstone Apron & Stepped Stones
  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.022 * S, 2, L.smoothVal, 0.98));
  const apronMesh = markNamedPart(makeMesh('hearth_apron', apronGeo, matStoneTrim));
  apronMesh.position.set(0, L.apronH * 0.5, L.apronZ);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const slabW = (L.apronW - 0.14 * S) / 3;
  const slabGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(slabW - 0.024 * S, 0.024 * S, 0.24 * S, 0.008 * S, 1, 2.4)));
  for (let i = 0; i < 3; i++) {
    const sx = (i - 1) * slabW;
    const slab = makeMesh(`hearth_flagstone_${i + 1}`, slabGeo, matStone);
    slab.position.set(sx, L.apronH + 0.006 * S, L.bodyFrontZ + 0.145 * S);
    slab.rotation.y = (rand() - 0.5) * 0.04;
    animGroup.add(slab);
  }
  slabGeo.dispose();

  // 2. Hollow Stone Firebox Surround
  const bodyGeo = makeRecessedPanel(L.hearthW, L.bodyH, L.hearthD, L.jambW, L.fireboxDepth, 0.020 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('hearth_firebox_body', bodyGeo, matStone));
  bodyMesh.position.set(0, L.apronH + L.bodyH * 0.5 - 0.008 * S, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Sculpted Corner Quoins (front & back edges for 360-degree silhouette detail)
  const quoinWideGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.16 * S, 0.19 * S, 0.15 * S, 0.012 * S, 1, 2.5)));
  const quoinTallGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.12 * S, 0.19 * S, 0.19 * S, 0.012 * S, 1, 2.5)));
  for (const sx of [-1, 1]) {
    for (let row = 0; row < 4; row++) {
      const qy = L.apronH + 0.13 * S + row * 0.23 * S;
      const isWide = row % 2 === 0;
      const qFront = makeMesh(`hearth_quoin_f_${sx > 0 ? 'l' : 'r'}_${row + 1}`, isWide ? quoinWideGeo : quoinTallGeo, matStoneTrim);
      qFront.position.set(sx * (L.hearthW * 0.5 - (isWide ? 0.055 : 0.04) * S), qy, L.bodyFrontZ - 0.055 * S);
      qFront.rotation.z = (rand() - 0.5) * 0.03;
      animGroup.add(qFront);

      const qBack = makeMesh(`hearth_quoin_b_${sx > 0 ? 'l' : 'r'}_${row + 1}`, isWide ? quoinWideGeo : quoinTallGeo, matStoneTrim);
      qBack.position.set(sx * (L.hearthW * 0.5 - (isWide ? 0.055 : 0.04) * S), qy, L.bodyBackZ + 0.055 * S);
      animGroup.add(qBack);
    }
  }
  quoinWideGeo.dispose();
  quoinTallGeo.dispose();

  // Keystone & Voussoir Lintel Stones above Firebox Mouth
  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085 * S, 0.105 * S], [0.085 * S, 0.105 * S], [0.062 * S, -0.095 * S], [-0.062 * S, -0.095 * S]],
    0.045 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const keystone = markNamedPart(makeMesh('hearth_keystone', keystoneGeo, matStoneTrim));
  keystone.position.set(0, L.cavityTopY + L.jambW * 0.48, L.bodyFrontZ + 0.012 * S);
  animGroup.add(keystone);
  keystoneGeo.dispose();

  const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.036 * S, 0.010 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const [vi, vx] of [0.16, 0.34].entries()) {
      const vStone = makeMesh(`hearth_voussoir_${sx > 0 ? 'l' : 'r'}_${vi + 1}`, voussoirGeo, matStoneTrim);
      vStone.position.set(sx * vx * S, L.cavityTopY + L.jambW * 0.46 - vi * 0.012 * S, L.bodyFrontZ + 0.008 * S);
      vStone.rotation.z = -sx * (0.04 + vi * 0.04);
      animGroup.add(vStone);
    }
  }
  voussoirGeo.dispose();

  // Back-3/4 Polish: Masonry Buttress Ribs & Cleanout Hatch
  const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.bodyH * 0.92, 0.06 * S, 0.012 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`hearth_back_rib_${sx > 0 ? 'l' : 'r'}`, backRibGeo, matStoneTrim);
    rib.position.set(sx * L.hearthW * 0.24, L.apronH + L.bodyH * 0.46, L.bodyBackZ - 0.022 * S);
    animGroup.add(rib);
  }
  backRibGeo.dispose();

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const hatch = markNamedPart(makeMesh('hearth_ash_cleanout_hatch', hatchGeo, matIron));
  hatch.position.set(0, L.apronH + 0.24 * S, L.bodyBackZ - 0.012 * S);
  animGroup.add(hatch);
  hatchGeo.dispose();

  // 3. Heavy Timber Mantel Beam, Corbels & Hardware
  const mantelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mantelW, L.mantelH, L.mantelD, 0.020 * S, 2, L.smoothVal, 1.04));
  const mantelMesh = markNamedPart(makeMesh('hearth_mantel_beam', mantelGeo, matWood));
  mantelMesh.position.set(0, L.mantelTopY - L.mantelH * 0.5, L.mantelZ);
  animGroup.add(mantelMesh);
  mantelGeo.dispose();

  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08 * S, 0.09 * S], [0.10 * S, 0.09 * S], [0.10 * S, 0.02 * S], [0.02 * S, -0.09 * S], [-0.08 * S, -0.09 * S]],
    0.09 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.mantelH + 0.014 * S, L.mantelD + 0.016 * S, 0.008 * S, 1, 2.8));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const corbel = makeMesh(`hearth_corbel_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matWood);
    corbel.position.set(sx * (L.hearthW * 0.5 - 0.14 * S), L.mantelTopY - L.mantelH - 0.08 * S, L.bodyFrontZ + 0.03 * S);
    animGroup.add(corbel);

    const strap = makeMesh(`hearth_mantel_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
    strap.position.set(sx * (L.mantelW * 0.5 - 0.075 * S), L.mantelTopY - L.mantelH * 0.5, L.mantelZ);
    animGroup.add(strap);

    const rivet = makeMesh(`hearth_mantel_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rivet.position.set(sx * (L.mantelW * 0.5 - 0.075 * S), L.mantelTopY - L.mantelH * 0.5, L.mantelZ + L.mantelD * 0.5 + 0.010 * S);
    animGroup.add(rivet);
  }
  corbelGeo.dispose();
  strapGeo.dispose();

  // 4. Tapered Stone Chimney Hood, Flue Stack & Top-Down Recessed Shaft
  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, L.hoodH, L.hoodD, 0.028 * S, 2, L.smoothVal, 0.58));
  const hoodMesh = markNamedPart(makeMesh('hearth_chimney_hood', hoodGeo, matStone));
  hoodMesh.position.set(0, L.mantelTopY + L.hoodH * 0.5 - 0.012 * S, L.hoodZ);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const flueBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flueW + 0.07 * S, 0.055 * S, L.flueD + 0.07 * S, 0.012 * S, 1, 2.6));
  const flueBand = makeMesh('hearth_flue_collar', flueBandGeo, matIron);
  flueBand.position.set(0, L.flueBaseY + 0.018 * S, L.hoodZ);
  animGroup.add(flueBand);
  flueBandGeo.dispose();

  const flueGeo = makeRecessedPanel(L.flueW, L.flueH, L.flueD, 0.075 * S, L.flueH * 0.55, 0.016 * S, { upAxis: '+y' });
  const flueMesh = markNamedPart(makeMesh('hearth_chimney_flue', flueGeo, matStone));
  flueMesh.position.set(0, L.flueBaseY + L.flueH * 0.5, L.hoodZ);
  animGroup.add(flueMesh);
  flueGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.flueW + 0.10 * S, 0.072 * S, L.flueD + 0.10 * S, 0.095 * S, 0.052 * S, 0.012 * S, { upAxis: '+y' }));
  const crownMesh = markNamedPart(makeMesh('hearth_chimney_crown', crownGeo, matStoneTrim));
  crownMesh.position.set(0, L.crownTopY + 0.022 * S, L.hoodZ);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // Chimney Hood Heraldic Hearth Plaque Decal (Unobstructed Front Face)
  const matPlaqueDecal = makeCanvasDecal('mat_hearth_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.quadraticCurveTo(w * 0.68, h * 0.44, w * 0.5, h * 0.68);
    ctx2d.quadraticCurveTo(w * 0.32, h * 0.44, w * 0.5, h * 0.18);
    ctx2d.fill();
    ctx2d.fillStyle = '#F2E8D5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HEARTH', w * 0.5, h * 0.80, w - 56);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.24 });

  mountSurfaceDecal('hearth_hood_crest', hoodMesh, matPlaqueDecal, [0.28 * S, 0.28 * S], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.005 * S,
    alignToNormal: 'auto',
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 5. Firebox Interior: Cast-Iron Fireback, Andirons, Ember Bed, Logs & Stylized Flames
  const firebackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cavityW * 0.72, L.cavityH * 0.76, 0.028 * S, 0.008 * S, 1, 2.8));
  const fireback = makeMesh('hearth_iron_fireback', firebackGeo, matIron);
  fireback.position.set(0, L.cavityFloorY + L.cavityH * 0.38, L.cavityBackZ + 0.018 * S);
  animGroup.add(fireback);
  firebackGeo.dispose();

  const andironBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.32 * S, 0.008 * S, 1, 2.6));
  const andironPostGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.024 * S, 0.04 * S], [0.016 * S, 0.14 * S],
    [0.034 * S, 0.18 * S], [0.026 * S, 0.22 * S], [0, 0.24 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const ax = sx * L.cavityW * 0.24;
    const bar = makeMesh(`hearth_andiron_bar_${sx > 0 ? 'l' : 'r'}`, andironBarGeo, matIron);
    bar.position.set(ax, L.cavityFloorY + 0.032 * S, L.cavityBackZ + 0.24 * S);
    animGroup.add(bar);

    const post = makeMesh(`hearth_andiron_post_${sx > 0 ? 'l' : 'r'}`, andironPostGeo, matBrass);
    post.position.set(ax, L.cavityFloorY, L.cavityBackZ + 0.38 * S);
    animGroup.add(post);
  }
  andironBarGeo.dispose();
  andironPostGeo.dispose();

  const emberGeo = makeSmoothBlob(L.cavityW * 0.32, {
    wSeg: 14, hSeg: 9, amp: 0.10, freq: 3.4, scaleX: 1.05, scaleY: 0.24, scaleZ: 0.62, seed: 11
  });
  const emberMesh = markNamedPart(makeMesh('hearth_ember_bed', emberGeo, matEmber, false));
  emberMesh.position.set(0, L.cavityFloorY + 0.042 * S, L.cavityBackZ + 0.24 * S);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  const rLog = 0.044 * S;
  const logSpecs = [
    { pts: [[-0.26 * S, 0, -0.02 * S], [0, 0.02 * S, 0.02 * S], [0.26 * S, 0, 0.03 * S]], y: 0.075 * S, z: 0.22 * S },
    { pts: [[-0.22 * S, 0, 0.05 * S], [0, 0.03 * S, 0.01 * S], [0.24 * S, 0.01 * S, -0.04 * S]], y: 0.105 * S, z: 0.27 * S },
    { pts: [[-0.18 * S, 0.01 * S, -0.05 * S], [0.02 * S, 0.04 * S, 0], [0.20 * S, 0.02 * S, 0.06 * S]], y: 0.135 * S, z: 0.21 * S }
  ];
  for (let i = 0; i < logSpecs.length; i++) {
    const sp = logSpecs[i];
    const logGeo = makeTaperedTube(sp.pts, [rLog * 0.92, rLog * 1.04, rLog * 0.88], 8, 8);
    const logMesh = makeMesh(`hearth_fire_log_${i + 1}`, logGeo, matBark);
    logMesh.position.set(0, L.cavityFloorY + sp.y, L.cavityBackZ + sp.z);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  // Stylized Multi-Tongue Flame Cluster
  const flameSpecs = [
    { x: 0.0, z: 0.23 * S, h: 0.24 * S, r: 0.062 * S, leanX: 0.025 * S },
    { x: -0.10 * S, z: 0.25 * S, h: 0.17 * S, r: 0.044 * S, leanX: -0.032 * S },
    { x: 0.11 * S, z: 0.21 * S, h: 0.18 * S, r: 0.046 * S, leanX: 0.028 * S }
  ];
  for (let i = 0; i < flameSpecs.length; i++) {
    const fs = flameSpecs[i];
    const fPts = [
      [0, 0, 0],
      [fs.leanX * 0.5, fs.h * 0.42, 0.012 * S],
      [-fs.leanX * 0.35, fs.h * 0.78, -0.008 * S],
      [fs.leanX * 0.4, fs.h, 0]
    ];
    const fGeo = makeTaperedTube(fPts, [fs.r, fs.r * 0.78, fs.r * 0.34, 0.004 * S], 10, 8);
    const fMesh = makeMesh(`hearth_flame_${i + 1}`, fGeo, i === 0 ? matFlame : matEmber, false);
    fMesh.position.set(fs.x, L.cavityFloorY + 0.08 * S, L.cavityBackZ + fs.z);
    animGroup.add(fMesh);
    fGeo.dispose();
  }

  // 6. Optional Hanging Cast-Iron Cauldron Assembly (hasCauldron)
  if (hasCauldron) {
    const barY = L.cavityTopY - 0.075 * S;
    const barZ = L.cavityBackZ + 0.24 * S;
    const crossbar = markNamedPart(makeStrutBetween(
      'hearth_cauldron_bar',
      [-L.cavityW * 0.5, barY, barZ],
      [L.cavityW * 0.5, barY, barZ],
      0.018 * S, matIron, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    ));
    crossbar.name = 'hearth_cauldron_bar';

    const rCauldron = 0.155 * S;
    const cauldronY = L.cavityFloorY + 0.255 * S;
    const chainTopY = barY;
    const chainBotY = cauldronY + 0.23 * S;
    const hookRod = makeStrutBetween(
      'hearth_cauldron_chain',
      [0, chainTopY, barZ],
      [0, chainBotY, barZ],
      0.011 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
    hookRod.name = 'hearth_cauldron_chain';

    const cauldronGeo = makeLatheProfile([
      [0, 0],
      [rCauldron * 0.52, 0.012 * S],
      [rCauldron * 0.96, 0.068 * S],
      [rCauldron * 1.0, 0.135 * S],
      [rCauldron * 0.84, 0.195 * S],
      [rCauldron * 0.94, 0.220 * S],
      [rCauldron * 0.78, 0.220 * S],
      [rCauldron * 0.76, 0.175 * S],
      [0, 0.175 * S]
    ], 16);
    const cauldronMesh = markNamedPart(makeMesh('hearth_cauldron', cauldronGeo, matIron));
    cauldronMesh.position.set(0, cauldronY, barZ);
    animGroup.add(cauldronMesh);
    cauldronGeo.dispose();

    const stewGeo = makeLatheProfile([
      [0, 0], [rCauldron * 0.74, 0], [rCauldron * 0.74, 0.018 * S], [0, 0.022 * S]
    ], 14);
    const stewMesh = makeMesh('hearth_cauldron_stew', stewGeo, matStew);
    stewMesh.position.set(0, cauldronY + 0.176 * S, barZ);
    animGroup.add(stewMesh);
    stewGeo.dispose();

    const bailGeo = makeTaperedTube([
      [-rCauldron * 0.86, 0, 0],
      [-rCauldron * 0.72, 0.075 * S, 0],
      [0, 0.112 * S, 0],
      [rCauldron * 0.72, 0.075 * S, 0],
      [rCauldron * 0.86, 0, 0]
    ], 0.010 * S, 12, 6);
    const bailMesh = makeMesh('hearth_cauldron_bail', bailGeo, matIron);
    bailMesh.position.set(0, cauldronY + 0.195 * S, barZ);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    const ladleHandle = makeStrutBetween(
      'hearth_cauldron_ladle',
      [0.03 * S, cauldronY + 0.16 * S, barZ],
      [0.14 * S, cauldronY + 0.30 * S, barZ + 0.05 * S],
      [0.011 * S, 0.008 * S], matWood, { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
    );
    ladleHandle.name = 'hearth_cauldron_ladle';
  }

  // 7. Hinged Wrought-Iron Spark-Screen Doors (door_l_pivot & door_r_pivot · Zeroed Rest Pose)
  const buildSparkDoor = (side) => {
    const isLeft = side === 'l';
    const sx = isLeft ? -1 : 1;
    const pivotName = isLeft ? 'door_l_pivot' : 'door_r_pivot';
    const pivotX = sx * (L.cavityW * 0.5);
    const pivotY = L.cavityFloorY + L.cavityH * 0.5;
    const limitsY = isLeft ? [-110, 0] : [0, 110];
    const openRad = isLeft ? -openAmount * 1.65 : openAmount * 1.65;

    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [pivotX, pivotY, L.doorZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `${side}_door_open_offset`, { rot: [0, openRad, 0] });

    const dirX = isLeft ? 1 : -1;
    const frameT = 0.026 * S;
    const frameD = 0.024 * S;

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, frameT, frameD, 0.006 * S, 1, 2.8));
    for (const [rTag, ry] of [['top', L.doorH * 0.5 - frameT * 0.5], ['bot', -L.doorH * 0.5 + frameT * 0.5], ['mid', 0]]) {
      const rail = makeMesh(`hearth_door_${side}_rail_${rTag}`, railGeo, matIron);
      rail.position.set(dirX * L.doorW * 0.5, ry, 0);
      doorOffset.add(rail);
    }
    railGeo.dispose();

    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameT, L.doorH, frameD, 0.006 * S, 1, 2.8));
    for (const [sTag, stX] of [['hinge', frameT * 0.5], ['latch', L.doorW - frameT * 0.5]]) {
      const stile = makeMesh(`hearth_door_${side}_stile_${sTag}`, stileGeo, matIron);
      stile.position.set(dirX * stX, 0, 0);
      doorOffset.add(stile);
    }
    stileGeo.dispose();

    const barGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, L.doorH - frameT * 1.2, 6);
    for (let bi = 1; bi <= 3; bi++) {
      const frac = bi / 4;
      const bar = makeMesh(`hearth_door_${side}_bar_${bi}`, barGeo, matIron);
      bar.position.set(dirX * (L.doorW * frac), 0, 0);
      doorOffset.add(bar);
    }
    barGeo.dispose();

    const knuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.055 * S, 8);
    for (const ky of [-L.doorH * 0.34, L.doorH * 0.34]) {
      const knuckle = makeMesh(`hearth_door_${side}_knuckle_${ky > 0 ? 't' : 'b'}`, knuckleGeo, matBrass);
      knuckle.position.set(0, ky, -0.006 * S);
      doorOffset.add(knuckle);
    }
    knuckleGeo.dispose();

    const handleRing = makeMesh(`hearth_door_${side}_handle`, new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 12), matBrass);
    handleRing.position.set(dirX * (L.doorW - 0.048 * S), 0.01 * S, frameD * 0.5 + 0.014 * S);
    doorOffset.add(handleRing);
  };
  buildSparkDoor('l');
  buildSparkDoor('r');

  // 8. Mantel Shelf Cozy Storytelling Props (Asymmetric Candles + Mug + Spice Tin)
  const rCandle = 0.026 * S;
  const saucerGeo = makeLatheProfile([
    [0, 0], [0.088 * S, 0], [0.095 * S, 0.016 * S], [0.072 * S, 0.018 * S], [0, 0.014 * S]
  ], 14);
  const saucer = markNamedPart(makeMesh('hearth_mantel_saucer', saucerGeo, matBrass));
  saucer.position.set(-L.mantelW * 0.34, L.mantelTopY - 0.004 * S, L.mantelZ + L.mantelD * 0.24);
  animGroup.add(saucer);
  saucerGeo.dispose();

  for (const [ci, cx, cz, ch] of [[1, -0.026 * S, 0.010 * S, 0.125 * S], [2, 0.028 * S, -0.014 * S, 0.085 * S]]) {
    const candleGeo = makeLatheProfile([
      [0, 0], [rCandle, 0], [rCandle * 0.94, ch], [0, ch - 0.006 * S]
    ], 10);
    const candle = makeMesh(`hearth_candle_${ci}`, candleGeo, matCeramic);
    candle.position.set(-L.mantelW * 0.34 + cx, L.mantelTopY + 0.010 * S, L.mantelZ + L.mantelD * 0.24 + cz);
    animGroup.add(candle);
    candleGeo.dispose();

    const tipGeo = makeLatheProfile([
      [0, 0], [0.011 * S, 0.012 * S], [0.008 * S, 0.026 * S], [0, 0.040 * S]
    ], 8);
    const tip = makeMesh(`hearth_candle_flame_${ci}`, tipGeo, matFlame, false);
    tip.position.set(-L.mantelW * 0.34 + cx, L.mantelTopY + 0.008 * S + ch, L.mantelZ + L.mantelD * 0.24 + cz);
    animGroup.add(tip);
    tipGeo.dispose();
  }

  const rMug = 0.046 * S;
  const mugGeo = makeLatheProfile([
    [0, 0], [rMug * 0.92, 0], [rMug, 0.055 * S], [rMug * 0.94, 0.115 * S],
    [rMug * 0.80, 0.115 * S], [rMug * 0.78, 0.025 * S], [0, 0.025 * S]
  ], 14);
  const mugX = L.mantelW * 0.33;
  const mugZ = L.mantelZ + L.mantelD * 0.24;
  const mug = markNamedPart(makeMesh('hearth_mantel_mug', mugGeo, matCeramic));
  mug.position.set(mugX, L.mantelTopY - 0.004 * S, mugZ);
  animGroup.add(mug);
  mugGeo.dispose();

  const mugHandle = makeMesh('hearth_mug_handle', new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 12, Math.PI * 1.15), matCeramic);
  mugHandle.position.set(mugX + rMug * 0.85, L.mantelTopY + 0.056 * S, mugZ);
  mugHandle.rotation.z = -Math.PI * 0.55;
  animGroup.add(mugHandle);

  const tinGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.042 * S, 0.072 * S], [0.046 * S, 0.078 * S],
    [0.046 * S, 0.090 * S], [0.014 * S, 0.095 * S], [0, 0.106 * S]
  ], 12);
  const spiceTin = makeMesh('hearth_spice_tin', tinGeo, matBrass);
  spiceTin.position.set(mugX - 0.115 * S, L.mantelTopY - 0.004 * S, mugZ - 0.025 * S);
  animGroup.add(spiceTin);
  tinGeo.dispose();

  // 9. Flanking Floor Accessories (Outside Door Sweep Arc · Zero Floating)
  // Left Flank (-X): Wrought-Iron Firewood Cradle + Pyramid-Stacked Split Logs
  const rackX = -L.hearthW * 0.5 - 0.18 * S;
  const rackZ = 0.06 * S;
  const rStackLog = 0.044 * S;
  const cradlePts = [
    [-0.12 * S, 0.26 * S, 0],
    [-0.11 * S, 0.03 * S, 0],
    [0, 0.02 * S, 0],
    [0.11 * S, 0.03 * S, 0],
    [0.12 * S, 0.26 * S, 0]
  ];
  const cradleGeo = makeTaperedTube(cradlePts, 0.012 * S, 12, 8);
  for (const [ci, cz] of [[1, -0.10 * S], [2, 0.10 * S]]) {
    const hoop = makeMesh(`hearth_log_cradle_${ci}`, cradleGeo, matIron);
    hoop.position.set(rackX, 0, rackZ + cz);
    animGroup.add(hoop);
  }
  cradleGeo.dispose();

  const stackLogGeo = makeTaperedTube([[0, 0, -0.17 * S], [0, 0, 0], [0, 0, 0.17 * S]], [rStackLog * 0.92, rStackLog, rStackLog * 0.90], 6, 8);
  const row1Y = 0.034 * S + rStackLog;
  const row2Y = row1Y + rStackLog * Math.sqrt(3);
  const stackPositions = [
    [-rStackLog * 1.04, row1Y],
    [rStackLog * 1.04, row1Y],
    [0, row2Y]
  ];
  for (let i = 0; i < stackPositions.length; i++) {
    const [lx, ly] = stackPositions[i];
    const sLog = makeMesh(`hearth_stack_log_${i + 1}`, stackLogGeo, matBark);
    sLog.position.set(rackX + lx, ly, rackZ);
    sLog.rotation.y = (rand() - 0.5) * 0.06;
    animGroup.add(sLog);
  }
  stackLogGeo.dispose();

  // Right Flank (+X): Forged-Iron Hearth Tool Stand (Poker & Shovel)
  const standX = L.hearthW * 0.5 + 0.17 * S;
  const standZ = 0.06 * S;
  const standBaseGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.088 * S, 0.026 * S], [0.032 * S, 0.048 * S], [0, 0.052 * S]
  ], 14);
  const standBase = markNamedPart(makeMesh('hearth_tool_stand_base', standBaseGeo, matIron));
  standBase.position.set(standX, 0, standZ);
  animGroup.add(standBase);
  standBaseGeo.dispose();

  const standShaft = makeStrutBetween(
    'hearth_tool_stand_shaft',
    [standX, 0.03 * S, standZ],
    [standX, 0.64 * S, standZ],
    0.011 * S, matIron, { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
  );
  standShaft.name = 'hearth_tool_stand_shaft';

  const standFinial = makeMesh('hearth_tool_stand_finial', new THREE.TorusGeometry(0.030 * S, 0.008 * S, 8, 12), matBrass);
  standFinial.position.set(standX, 0.665 * S, standZ);
  animGroup.add(standFinial);

  const pokerRod = makeStrutBetween(
    'hearth_tool_poker',
    [standX - 0.032 * S, 0.04 * S, standZ + 0.02 * S],
    [standX - 0.026 * S, 0.59 * S, standZ + 0.015 * S],
    0.007 * S, matIron, { embed: 0.01 * S, radialSeg: 6, parent: animGroup }
  );
  pokerRod.name = 'hearth_tool_poker';

  const shovelRod = makeStrutBetween(
    'hearth_tool_shovel_rod',
    [standX + 0.032 * S, 0.12 * S, standZ - 0.015 * S],
    [standX + 0.026 * S, 0.59 * S, standZ - 0.010 * S],
    0.007 * S, matIron, { embed: 0.01 * S, radialSeg: 6, parent: animGroup }
  );
  shovelRod.name = 'hearth_tool_shovel_rod';

  const shovelBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.105 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const shovelBlade = makeMesh('hearth_tool_shovel_blade', shovelBladeGeo, matIron);
  shovelBlade.position.set(standX + 0.032 * S, 0.075 * S, standZ - 0.015 * S);
  animGroup.add(shovelBlade);
  shovelBladeGeo.dispose();

  rivetGeo.dispose();

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.24 * S, L.cavityBackZ + 0.24 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.mantelTopY, L.mantelZ + L.mantelD * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.mantelW * 0.20, L.mantelTopY, L.mantelZ + L.mantelD * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.mantelW * 0.18, L.mantelTopY, L.mantelZ + L.mantelD * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([apronMesh, bodyMesh, mantelMesh], {
    name: 'col_hearth_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([hoodMesh, flueMesh, crownMesh], {
    name: 'col_hearth_chimney',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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