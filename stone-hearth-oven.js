// Asset: stone_hearth_oven | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'stone_hearth_oven',
  name: 'Stone Hearth Oven',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'crafting_station', 'openable_door', 'light_source', 'customizable_colorway'],
  sceneTags: ['crafting', 'oven', 'hearth', 'stone', 'bakery', 'tavern', 'medieval', 'kitchen'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the recessed stone baking chamber for loaves, pans, or flame VFX',
    slot_1: 'Side timber prep shelf surface for flour sacks, dough bowls, or kitchen tools',
    top_stack: 'Chimney crown exhaust point for rising smoke or ember VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobblestone_hearth',
      options: ['cobblestone_hearth', 'terracotta_bakery', 'basalt_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ovenWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.14,
      min: 0.95,
      max: 1.40,
      step: 0.05
    },
    hasSidePrepRack: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cobblestone Hearth Oven',
      values: { colorway: 'cobblestone_hearth', accentColor: '', ovenWidth: 1.14, hasSidePrepRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Basalt Hearth',
      values: { colorway: 'basalt_forge', accentColor: '', ovenWidth: 0.95, hasSidePrepRack: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Terracotta Bakery',
      values: { colorway: 'terracotta_bakery', accentColor: '', ovenWidth: 1.38, hasSidePrepRack: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Nighttime Roaring Hearth',
      values: { colorway: 'cobblestone_hearth', accentColor: '#FF9E2C', ovenWidth: 1.18, hasSidePrepRack: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Freestanding Oven',
      values: { colorway: 'terracotta_bakery', accentColor: '#FF5722', ovenWidth: 1.28, hasSidePrepRack: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_bakers_peel',
    'stacked_firewood_rack',
    'artisan_flour_sack',
    'cast_iron_bread_kettle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobblestone_hearth', 'terracotta_bakery', 'basalt_forge'], 'cobblestone_hearth');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ovenWidth = clamp(options.ovenWidth, 0.95, 1.40, 1.14);
  const hasSidePrepRack = options.hasSidePrepRack !== undefined ? Boolean(options.hasSidePrepRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, ovenWidth, hasSidePrepRack, openAmount, nightMode, scale: scaleVal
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
    cobblestone_hearth: {
      stone: '#7A828E',
      trimStone: '#99A0AA',
      iron: '#3A414A',
      brass: '#D4A24C',
      wood: '#9C6B3F',
      bark: '#5E3D24',
      ceramic: '#E8DCC8',
      bread: '#C87D36',
      ember: '#FF8C24'
    },
    terracotta_bakery: {
      stone: '#B86A4B',
      trimStone: '#D9A782',
      iron: '#3E3836',
      brass: '#E2B454',
      wood: '#8F5D34',
      bark: '#56361E',
      ceramic: '#F2E7D3',
      bread: '#D2863A',
      ember: '#FF7A1A'
    },
    basalt_forge: {
      stone: '#4B515C',
      trimStone: '#69717E',
      iron: '#2A3038',
      brass: '#C99642',
      wood: '#6E4726',
      bark: '#422916',
      ceramic: '#CFC8BC',
      bread: '#B86D2E',
      ember: '#FF5E1A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cobblestone_hearth;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const baseW = ovenWidth * S;
  const baseD = 0.90 * S;
  const plinthH = 0.09 * S;
  const plinthW = baseW + 0.08 * S;
  const plinthD = baseD + 0.08 * S;
  const pedestalH = 0.64 * S;
  const pedestalY = plinthH + pedestalH * 0.5 - 0.008 * S;
  const pedestalTopY = plinthH + pedestalH - 0.008 * S;
  const alcoveBorder = 0.13 * S;
  const alcoveFloorY = plinthH + alcoveBorder - 0.008 * S;
  const slabH = 0.092 * S;
  const slabW = baseW + 0.12 * S;
  const slabD = baseD + 0.18 * S;
  const slabZ = 0.04 * S;
  const slabY = pedestalTopY + slabH * 0.5 - 0.006 * S;
  const hearthTopY = pedestalTopY + slabH - 0.006 * S;
  const chamberW = baseW * 0.90;
  const chamberH = 0.44 * S;
  const chamberD = baseD * 0.86;
  const chamberZ = -0.02 * S;
  const chamberY = hearthTopY + chamberH * 0.5 - 0.010 * S;
  const chamberTopY = hearthTopY + chamberH - 0.010 * S;
  const chamberFrontZ = chamberZ + chamberD * 0.5;
  const chamberBorder = 0.115 * S;
  const mouthW = chamberW - chamberBorder * 2;
  const mouthH = chamberH - chamberBorder * 2;
  const domeH = 0.12 * S;
  const domeArchH = 0.24 * S;
  const chimneyW = 0.29 * S;
  const chimneyH = 0.68 * S;
  const chimneyX = -baseW * 0.16;
  const chimneyZ = -baseD * 0.17;
  const chimneyBaseY = chamberTopY + 0.10 * S;
  const chimneyTopY = chimneyBaseY + chimneyH;
  const doorW = mouthW + 0.036 * S;
  const doorH = mouthH + 0.032 * S;
  const doorThick = 0.026 * S;
  const doorHingeX = -doorW * 0.5;
  const doorHingeY = chamberY;
  const doorHingeZ = chamberFrontZ + 0.020 * S;
  const shelfW = 0.34 * S;
  const shelfD = baseD * 0.68;
  const shelfThick = 0.046 * S;
  const shelfX = baseW * 0.5 + shelfW * 0.5 - 0.014 * S;
  const shelfY = hearthTopY - shelfThick * 0.5 - 0.016 * S;
  const rLog = 0.052 * S;
  const rDial = 0.048 * S;
  const rRivet = 0.009 * S;

  const L = strictLayout({
    S, baseW, baseD, plinthH, plinthW, plinthD,
    pedestalH, pedestalY, pedestalTopY, alcoveBorder, alcoveFloorY,
    slabH, slabW, slabD, slabZ, slabY, hearthTopY,
    chamberW, chamberH, chamberD, chamberZ, chamberY, chamberTopY, chamberFrontZ,
    chamberBorder, mouthW, mouthH, domeH, domeArchH,
    chimneyW, chimneyH, chimneyX, chimneyZ, chimneyBaseY, chimneyTopY,
    doorW, doorH, doorThick, doorHingeX, doorHingeY, doorHingeZ,
    shelfW, shelfD, shelfThick, shelfX, shelfY, rLog, rDial, rRivet
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);

  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matTrimStone = makeMat('mat_hearth_trim_stone', 'secondary_trim', {
    color: pal.trimStone, roughness: 0.82, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_hearth_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matBrass = makeMat('mat_hearth_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_hearth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matBark = makeMat('mat_hearth_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.85, metalness: 0.01, microKind: 'bark'
  });
  const matCeramic = makeMat('mat_hearth_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.42, metalness: 0.04
  });
  const matBread = makeMat('mat_hearth_bread', 'primary_surface', {
    color: pal.bread, roughness: 0.64, metalness: 0.01, microKind: 'cork'
  });
  const matEmber = makeMat('mat_hearth_ember', 'emissive_core', {
    color: emberHex, roughness: 0.38, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.85 : 0.52,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.52,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobblestone_hearth;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_hearth_trim_stone) matByName.mat_hearth_trim_stone.color.set(p.trimStone);
    if (matByName.mat_hearth_iron) matByName.mat_hearth_iron.color.set(p.iron);
    if (matByName.mat_hearth_brass) matByName.mat_hearth_brass.color.set(p.brass);
    if (matByName.mat_hearth_wood) matByName.mat_hearth_wood.color.set(p.wood);
    if (matByName.mat_hearth_bark) matByName.mat_hearth_bark.color.set(p.bark);
    if (matByName.mat_hearth_ceramic) matByName.mat_hearth_ceramic.color.set(p.ceramic);
    if (matByName.mat_hearth_bread) matByName.mat_hearth_bread.color.set(p.bread);
    if (matByName.mat_hearth_ember) {
      matByName.mat_hearth_ember.color.set(eHex);
      setDayEmissive(matByName.mat_hearth_ember, eHex, 0.52);
      setNightEmissive(matByName.mat_hearth_ember, eHex, 1.85);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('hearth_plinth', plinthGeo, matTrimStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedestalGeo = makeRecessedPanel(L.baseW, L.pedestalH, L.baseD, L.alcoveBorder, L.baseD * 0.62, 0.022 * S, { face: '+z' });
  const pedestalMesh = markNamedPart(makeMesh('hearth_pedestal', pedestalGeo, matStone));
  pedestalMesh.position.set(0, L.pedestalY, 0);
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.115 * S, 0.095 * S, 0.016 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      for (let qi = 0; qi < 4; qi++) {
        const altW = qi % 2 === 0 ? 1.0 : 0.84;
        const quoin = makeMesh(`hearth_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${qi}`, quoinGeo, matTrimStone);
        quoin.scale.set(altW, 1.0, qi % 2 === 0 ? 0.86 : 1.0);
        quoin.position.set(
          sx * (L.baseW * 0.5 - 0.032 * S),
          L.plinthH + 0.08 * S + qi * 0.145 * S,
          sz * (L.baseD * 0.5 - 0.028 * S)
        );
        quoin.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.03);
        animGroup.add(quoin);
      }
    }
  }
  quoinGeo.dispose();

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.pedestalH * 0.90, 0.065 * S, 0.016 * S, 1, 2.4));
  for (const [ri, rx] of [[1, -L.baseW * 0.26], [2, L.baseW * 0.26]]) {
    const rib = makeMesh(`hearth_rear_buttress_${ri}`, rearRibGeo, matTrimStone);
    rib.position.set(rx, L.pedestalY, -L.baseD * 0.5 - 0.016 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const ashHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.18 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const ashHatch = markNamedPart(makeMesh('hearth_rear_ash_hatch', ashHatchGeo, matIron));
  ashHatch.position.set(0, L.plinthH + 0.24 * S, -L.baseD * 0.5 - 0.008 * S);
  animGroup.add(ashHatch);
  ashHatchGeo.dispose();

  const ashKnob = makeMesh('hearth_rear_ash_knob', new THREE.SphereGeometry(0.018 * S, 8, 6), matBrass);
  ashKnob.position.set(0.06 * S, L.plinthH + 0.24 * S, -L.baseD * 0.5 - 0.028 * S);
  animGroup.add(ashKnob);

  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slabW, L.slabH, L.slabD, 0.024 * S, 2, smooth));
  const slabMesh = markNamedPart(makeMesh('hearth_counter_slab', slabGeo, matTrimStone));
  slabMesh.position.set(0, L.slabY, L.slabZ);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  const chamberGeo = makeRecessedPanel(L.chamberW, L.chamberH, L.chamberD, L.chamberBorder, L.chamberD * 0.68, 0.022 * S, { face: '+z' });
  const chamberMesh = markNamedPart(makeMesh('hearth_baking_chamber', chamberGeo, matStone));
  chamberMesh.position.set(0, L.chamberY, L.chamberZ);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  const domeGeo = makeVaultedChestBox(L.chamberW * 1.03, L.chamberW * 0.86, L.domeH, L.chamberD * 1.03, L.chamberD * 0.86, L.domeArchH);
  const domeMesh = markNamedPart(makeMesh('hearth_vault_dome', domeGeo, matStone));
  domeMesh.position.set(0, L.chamberTopY + L.domeH * 0.5 - 0.012 * S, L.chamberZ);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chamberW * 1.055, 0.036 * S, L.chamberD * 1.055, 0.008 * S, 1, 2.8));
  const ironBand = markNamedPart(makeMesh('hearth_tension_band', bandGeo, matIron));
  ironBand.position.set(0, L.chamberTopY - 0.018 * S, L.chamberZ);
  animGroup.add(ironBand);
  bandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`hearth_band_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.chamberW * 0.525), L.chamberTopY - 0.018 * S, L.chamberZ + sz * (L.chamberD * 0.532));
      animGroup.add(rv);
    }
  }

  const archStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.056 * S, 0.014 * S, 1, 2.4));
  const archSpanX = L.mouthW * 0.5 + 0.048 * S;
  const archSpanY = L.mouthH * 0.5 + 0.042 * S;
  for (let ai = 0; ai < 7; ai++) {
    const t = ai / 6;
    const ang = Math.PI * (1 - t);
    const isKeystone = ai === 3;
    const vStone = makeMesh(`hearth_arch_stone_${ai + 1}`, archStoneGeo, matTrimStone);
    vStone.scale.set(isKeystone ? 1.18 : 1.0, isKeystone ? 1.24 : 1.0, isKeystone ? 1.16 : 1.0);
    vStone.position.set(
      Math.cos(ang) * archSpanX,
      L.chamberY + Math.sin(ang) * archSpanY,
      L.chamberFrontZ + 0.012 * S
    );
    vStone.rotation.z = ang - Math.PI * 0.5;
    animGroup.add(vStone);
  }
  archStoneGeo.dispose();

  const emberBedGeo = makeSmoothBlob(L.mouthW * 0.36, {
    wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.6, scaleX: 1.18, scaleY: 0.28, scaleZ: 0.92, seed: 19
  });
  const emberBed = markNamedPart(makeMesh('hearth_ember_bed', emberBedGeo, matEmber, false));
  emberBed.position.set(0, L.hearthTopY + L.chamberBorder * 0.92, L.chamberZ - 0.04 * S);
  animGroup.add(emberBed);
  emberBedGeo.dispose();

  const loafGeo = makeSmoothBlob(0.092 * S, {
    wSeg: 12, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.95, seed: 31
  });
  const loafMesh = markNamedPart(makeMesh('hearth_baking_loaf', loafGeo, matBread));
  loafMesh.position.set(0.04 * S, L.hearthTopY + L.chamberBorder + 0.036 * S, L.chamberZ + 0.10 * S);
  loafMesh.rotation.y = 0.25;
  animGroup.add(loafMesh);
  loafGeo.dispose();

  const chimneyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chimneyW, L.chimneyH, L.chimneyW, 0.022 * S, 2, smooth, 0.74));
  const chimneyMesh = markNamedPart(makeMesh('hearth_chimney_shaft', chimneyGeo, matStone));
  chimneyMesh.position.set(L.chimneyX, L.chimneyBaseY + L.chimneyH * 0.5, L.chimneyZ);
  animGroup.add(chimneyMesh);
  chimneyGeo.dispose();

  const crownW = L.chimneyW * 0.86;
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(crownW, 0.072 * S, crownW, 0.014 * S, 1, 2.5));
  const crownMesh = markNamedPart(makeMesh('hearth_chimney_crown', crownGeo, matTrimStone));
  crownMesh.position.set(L.chimneyX, L.chimneyTopY - 0.014 * S, L.chimneyZ);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const flueGlowGeo = makeSmoothBlob(crownW * 0.28, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.5, scaleX: 1.0, scaleY: 0.32, scaleZ: 1.0, seed: 5 });
  const flueGlow = makeMesh('hearth_flue_glow', flueGlowGeo, matEmber, false);
  flueGlow.position.set(L.chimneyX, L.chimneyTopY + 0.018 * S, L.chimneyZ);
  animGroup.add(flueGlow);
  flueGlowGeo.dispose();

  const capY = L.chimneyTopY + 0.135 * S;
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(crownW * 1.24, 0.044 * S, crownW * 1.24, 0.012 * S, 1, 2.6, 0.52));
  const capMesh = markNamedPart(makeMesh('hearth_chimney_cap', capGeo, matIron));
  capMesh.position.set(L.chimneyX, capY, L.chimneyZ);
  animGroup.add(capMesh);
  capGeo.dispose();

  const postOff = crownW * 0.36;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `hearth_cap_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
        [L.chimneyX + sx * postOff, L.chimneyTopY + 0.010 * S, L.chimneyZ + sz * postOff],
        [L.chimneyX + sx * postOff * 0.92, capY - 0.008 * S, L.chimneyZ + sz * postOff * 0.92],
        0.012 * S,
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  const damperRod = makeStrutBetween(
    'hearth_damper_rod',
    [L.chimneyX + L.chimneyW * 0.34, L.chimneyBaseY + L.chimneyH * 0.52, L.chimneyZ],
    [L.chimneyX + L.chimneyW * 0.62, L.chimneyBaseY + L.chimneyH * 0.52, L.chimneyZ],
    0.011 * S,
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  const damperKnob = makeMesh('hearth_damper_knob', new THREE.SphereGeometry(0.022 * S, 8, 6), matBrass);
  damperKnob.position.set(L.chimneyX + L.chimneyW * 0.63, L.chimneyBaseY + L.chimneyH * 0.52, L.chimneyZ);
  animGroup.add(damperKnob);
  if (damperRod) damperRod.castShadow = true;

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorHingeY, L.doorHingeZ], {
    role: 'oven_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_offset', { rot: [0, -openAmount * 1.75, 0] });

  const hw = L.doorW * 0.5;
  const hh = L.doorH * 0.5;
  const doorPts = [
    [-hw, -hh],
    [hw, -hh],
    [hw, hh * 0.45],
    [hw * 0.72, hh * 0.92],
    [0, hh * 1.08],
    [-hw * 0.72, hh * 0.92],
    [-hw, hh * 0.45]
  ];
  const doorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(doorPts, L.doorThick, 0.007 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const doorMesh = markNamedPart(makeMesh('hearth_oven_door', doorGeo, matIron));
  doorMesh.position.set(hw, 0, L.doorThick * 0.5);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW * 0.84, 0.032 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  for (const [si, sy] of [[1, -hh * 0.46], [2, hh * 0.36]]) {
    const strap = makeMesh(`hearth_door_strap_${si}`, strapGeo, matBrass);
    strap.position.set(L.doorW * 0.44, sy, L.doorThick + 0.006 * S);
    doorOffset.add(strap);

    const knuckle = makeMesh(`hearth_hinge_knuckle_${si}`, new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.044 * S, 8), matIron);
    knuckle.position.set(0, sy, 0.004 * S);
    doorOffset.add(knuckle);
  }
  strapGeo.dispose();

  const handleBar = makeStrutBetween(
    'hearth_door_handle_bar',
    [L.doorW * 0.84, -hh * 0.22, L.doorThick + 0.032 * S],
    [L.doorW * 0.84, hh * 0.22, L.doorThick + 0.032 * S],
    0.012 * S,
    matBrass,
    { embed: 0.008 * S, radialSeg: 8, parent: doorOffset }
  );
  for (const [hi, hy] of [[1, -hh * 0.18], [2, hh * 0.18]]) {
    makeStrutBetween(
      `hearth_door_handle_post_${hi}`,
      [L.doorW * 0.84, hy, L.doorThick - 0.004 * S],
      [L.doorW * 0.84, hy, L.doorThick + 0.032 * S],
      0.009 * S,
      matIron,
      { embed: 0.008 * S, radialSeg: 8, parent: doorOffset }
    );
  }
  if (handleBar) handleBar.castShadow = true;

  const bezelGeo = new THREE.CylinderGeometry(L.rDial, L.rDial * 1.08, 0.018 * S, 16);
  bezelGeo.rotateX(Math.PI * 0.5);
  const dialBezel = markNamedPart(makeMesh('hearth_temp_bezel', bezelGeo, matBrass));
  dialBezel.position.set(hw * 0.88, hh * 0.10, L.doorThick + 0.008 * S);
  doorOffset.add(dialBezel);
  bezelGeo.dispose();

  const matTempDial = makeCanvasDecal('mat_hearth_temp_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let ti = 0; ti <= 8; ti++) {
      const a = Math.PI * 0.75 + (ti / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = ti >= 6 ? '#D93829' : '#2E333B';
      ctx2d.lineWidth = ti % 2 === 0 ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAKE', cx, cy + rad * 0.54, rad * 1.15);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });

  mountSurfaceDecal('hearth_temp_dial_face', dialBezel, matTempDial, [L.rDial * 1.72, L.rDial * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: doorOffset
  });

  const logLen = L.baseD * 0.54;
  const logGeo = makeTaperedTube(
    [[0, 0, -logLen * 0.5], [0, 0, logLen * 0.5]],
    [L.rLog, L.rLog * 0.94],
    6,
    8
  );
  const yRow1 = L.alcoveFloorY + L.rLog;
  const xStep = L.rLog * 2.12;
  const baseRowCount = Math.max(3, Math.floor((L.baseW - L.alcoveBorder * 2.4) / xStep));
  for (let li = 0; li < baseRowCount; li++) {
    const lx = (li - (baseRowCount - 1) * 0.5) * xStep;
    const logMesh = makeMesh(`hearth_log_row1_${li + 1}`, logGeo, matBark);
    logMesh.position.set(lx, yRow1, 0.05 * S + (rand() - 0.5) * 0.02 * S);
    logMesh.rotation.y = (rand() - 0.5) * 0.06;
    animGroup.add(logMesh);
  }

  if (hasSidePrepRack) {
    const yRow2 = yRow1 + L.rLog * Math.sqrt(3);
    const upperCount = Math.max(2, baseRowCount - 1);
    for (let ui = 0; ui < upperCount; ui++) {
      const lx = (ui - (upperCount - 1) * 0.5) * xStep;
      const logMesh = makeMesh(`hearth_log_row2_${ui + 1}`, logGeo, matBark);
      logMesh.position.set(lx, yRow2, 0.04 * S + (rand() - 0.5) * 0.02 * S);
      logMesh.rotation.y = (rand() - 0.5) * 0.06;
      animGroup.add(logMesh);
    }

    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfThick, L.shelfD, 0.012 * S, 2, 2.4));
    const shelfMesh = markNamedPart(makeMesh('hearth_prep_shelf', shelfGeo, matWood));
    shelfMesh.position.set(L.shelfX, L.shelfY, 0);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    for (const [bi, bz] of [[1, -L.shelfD * 0.34], [2, L.shelfD * 0.34]]) {
      makeStrutBetween(
        `hearth_shelf_bracket_${bi}`,
        [L.baseW * 0.5 - 0.015 * S, L.shelfY - 0.24 * S, bz],
        [L.shelfX + L.shelfW * 0.24, L.shelfY - L.shelfThick * 0.35, bz],
        0.016 * S,
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const jarGeo = makeLatheProfile([
      [0, 0],
      [0.064 * S, 0],
      [0.082 * S, 0.065 * S],
      [0.076 * S, 0.145 * S],
      [0.052 * S, 0.175 * S],
      [0.058 * S, 0.195 * S],
      [0, 0.195 * S]
    ], 14);
    const flourJar = markNamedPart(makeMesh('hearth_flour_jar', jarGeo, matCeramic));
    flourJar.position.set(L.shelfX + 0.02 * S, L.shelfY + L.shelfThick * 0.5 - 0.004 * S, -L.shelfD * 0.22);
    animGroup.add(flourJar);
    jarGeo.dispose();

    const lidGeo = makeLatheProfile([
      [0, 0],
      [0.062 * S, 0],
      [0.056 * S, 0.024 * S],
      [0.022 * S, 0.036 * S],
      [0.024 * S, 0.052 * S],
      [0, 0.056 * S]
    ], 12);
    const jarLid = makeMesh('hearth_flour_jar_lid', lidGeo, matWood);
    jarLid.position.set(L.shelfX + 0.02 * S, L.shelfY + L.shelfThick * 0.5 + 0.188 * S, -L.shelfD * 0.22);
    animGroup.add(jarLid);
    lidGeo.dispose();

    const peelGroup = markNamedPart(K.makeGroup('hearth_bread_peel'));
    const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.24 * S, 0.016 * S, 0.006 * S, 1, 2.6, 0.88));
    const paddle = makeMesh('hearth_peel_paddle', paddleGeo, matWood);
    paddle.position.set(0, 0.12 * S, 0);
    peelGroup.add(paddle);
    paddleGeo.dispose();

    makeStrutBetween(
      'hearth_peel_handle',
      [0, 0.21 * S, 0],
      [0, 1.06 * S, 0],
      0.015 * S,
      matWood,
      { embed: 0.02 * S, radialSeg: 8, parent: peelGroup }
    );
    peelGroup.position.set(L.shelfX + L.shelfW * 0.5 + 0.024 * S, 0.004 * S, L.shelfD * 0.24);
    peelGroup.rotation.set(-0.08, Math.PI * 0.5, 0.14);
    animGroup.add(peelGroup);
  }
  logGeo.dispose();
  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.hearthTopY + L.chamberBorder + 0.04 * S, L.chamberZ + 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [hasSidePrepRack ? L.shelfX : L.slabW * 0.34, hasSidePrepRack ? L.shelfY + L.shelfThick * 0.5 : L.hearthTopY, hasSidePrepRack ? L.shelfD * 0.18 : L.slabZ + L.slabD * 0.32], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('top_stack', animGroup, [L.chimneyX, capY + 0.022 * S, L.chimneyZ], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider([plinthMesh, pedestalMesh, slabMesh, chamberMesh, domeMesh], {
    name: 'col_hearth_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([chimneyMesh, crownMesh, capMesh], {
    name: 'col_hearth_chimney',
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