// Asset: blue_altar_statue | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Tiered temple altar with glazed azure guardian statue, mana basin, halo arch & arcane braziers.
// Rig: static_diorama + energy_core pivot | Align: bottom-only | PBR: vinyl_chibi studio spec.

export const meta = {
  id: 'blue_altar_statue',
  name: 'Blue Altar Statue',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'shrine_altar', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'altar', 'statue', 'shrine', 'blue', 'arcane', 'fantasy', 'temple'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Offering basin ledge for placing relics, potions, or quest offerings',
    slot_1: 'Arcane energy core focal point held before the guardian statue',
    front_entry: 'Front altar step anchor for blessing VFX or interaction rings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sapphire_sanctum',
      options: ['sapphire_sanctum', 'cobalt_glacier', 'midnight_lapis']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    altarHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.45,
      min: 1.95,
      max: 3.10,
      step: 0.05
    },
    hasBraziers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHaloArch: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Sapphire Sanctum Altar',
      values: { colorway: 'sapphire_sanctum', accentColor: '', altarHeight: 2.45, hasBraziers: true, hasHaloArch: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Wayshrine',
      values: { colorway: 'cobalt_glacier', accentColor: '', altarHeight: 1.95, hasBraziers: false, hasHaloArch: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Lapis Cathedral Altar',
      values: { colorway: 'midnight_lapis', accentColor: '', altarHeight: 3.10, hasBraziers: true, hasHaloArch: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Arcane Awakening',
      values: { colorway: 'midnight_lapis', accentColor: '#00E5FF', altarHeight: 2.55, hasBraziers: true, hasHaloArch: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Glacier Halo Monolith',
      values: { colorway: 'cobalt_glacier', accentColor: '#7DF9FF', altarHeight: 2.30, hasBraziers: false, hasHaloArch: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_rune_brazier',
    'sapphire_offering_chalice',
    'temple_stone_pillar',
    'glowing_mana_crystal_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeVinylHead, makeHoodShell, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sapphire_sanctum', 'cobalt_glacier', 'midnight_lapis'], 'sapphire_sanctum');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const altarHeight = clamp(options.altarHeight, 1.95, 3.10, 2.45);
  const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
  const hasHaloArch = options.hasHaloArch !== undefined ? Boolean(options.hasHaloArch) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, altarHeight, hasBraziers, hasHaloArch, nightMode, scale: scaleVal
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
    sapphire_sanctum: {
      stone: '#7E8898',
      darkStone: '#4D5666',
      statueBlue: '#2A6FD6',
      robeBlue: '#1D4FA0',
      brass: '#D4A24C',
      core: '#00E5FF',
      water: '#3CC8FF',
      wax: '#FFF4DE'
    },
    cobalt_glacier: {
      stone: '#9AA9BA',
      darkStone: '#5B6B7D',
      statueBlue: '#3D9AE8',
      robeBlue: '#256DB2',
      brass: '#C9D6E2',
      core: '#7DF9FF',
      water: '#5EE2FF',
      wax: '#F2F8FF'
    },
    midnight_lapis: {
      stone: '#5E6878',
      darkStone: '#38404E',
      statueBlue: '#1E4BB8',
      robeBlue: '#142F7A',
      brass: '#E2B24E',
      core: '#38D9FF',
      water: '#249EF0',
      wax: '#FDECD2'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sapphire_sanctum;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const heightRatio = altarHeight / 2.45;
  const dais1H = 0.14 * S;
  const dais2H = 0.13 * S;
  const rDais1 = 0.86 * S;
  const rDais2 = 0.68 * S;
  const pedW = 0.92 * S;
  const pedH = 0.64 * S * Math.pow(heightRatio, 0.55);
  const pedD = 0.74 * S;
  const corniceH = 0.10 * S;
  const deckY = dais1H + dais2H + pedH + corniceH;
  const statueH = 1.24 * S * heightRatio;
  const headH = 0.30 * S * Math.pow(heightRatio, 0.45);
  const torsoBaseY = deckY + 0.06 * S;
  const chestY = torsoBaseY + statueH * 0.58;
  const neckY = torsoBaseY + statueH * 0.77;
  const headCenterY = neckY + headH * 0.46;
  const basinZ = pedD * 0.5 + 0.17 * S;
  const basinY = dais1H + dais2H + pedH * 0.54;
  const rHalo = 0.46 * S * Math.pow(heightRatio, 0.5);
  const haloCenterY = chestY + 0.12 * S;
  const rCore = 0.082 * S;
  const brazierX = rDais1 * 0.76;
  const brazierZ = 0.10 * S;
  const brazierH = 0.56 * S;

  const L = strictLayout({
    S, heightRatio, dais1H, dais2H, rDais1, rDais2,
    pedW, pedH, pedD, corniceH, deckY,
    statueH, headH, torsoBaseY, chestY, neckY, headCenterY,
    basinZ, basinY, rHalo, haloCenterY, rCore,
    brazierX, brazierZ, brazierH,
    hasBraziers: hasBraziers ? 1 : 0,
    hasHaloArch: hasHaloArch ? 1 : 0
  });

  const matStone = makeMat('mat_altar_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matDarkStone = makeMat('mat_altar_dark', 'secondary_trim', {
    color: pal.darkStone, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStatueBlue = makeMat('mat_statue_blue', 'primary_surface', {
    color: pal.statueBlue, roughness: 0.42, metalness: 0.06,
    hdrClearcoat: 0.38, hdrClearcoatRoughness: 0.24
  });
  const matRobeBlue = makeMat('mat_statue_robe', 'cloth_accent', {
    color: pal.robeBlue, roughness: 0.68, metalness: 0.03,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_altar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCore = makeMat('mat_arcane_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.18,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.30,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matWater = makeMat('mat_mana_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.86, depthWrite: false,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.15 : 0.18,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matWax = makeMat('mat_candle_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.52, metalness: 0.0
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sapphire_sanctum;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_altar_stone) matByName.mat_altar_stone.color.set(p.stone);
    if (matByName.mat_altar_dark) matByName.mat_altar_dark.color.set(p.darkStone);
    if (matByName.mat_statue_blue) matByName.mat_statue_blue.color.set(p.statueBlue);
    if (matByName.mat_statue_robe) matByName.mat_statue_robe.color.set(p.robeBlue);
    if (matByName.mat_altar_brass) matByName.mat_altar_brass.color.set(p.brass);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_arcane_core) {
      matByName.mat_arcane_core.color.set(cHex);
      setDayEmissive(matByName.mat_arcane_core, cHex, 0.30);
      setNightEmissive(matByName.mat_arcane_core, cHex, 1.65);
    }
    if (matByName.mat_mana_water) {
      matByName.mat_mana_water.color.set(p.water);
      setDayEmissive(matByName.mat_mana_water, cHex, 0.18);
      setNightEmissive(matByName.mat_mana_water, cHex, 1.15);
    }
  });

  const makeOctagonPts = (r, aspectZ = 0.88) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * r, Math.sin(a) * r * aspectZ]);
    }
    return pts;
  };

  const baseGroup = makeGroup('altar_base_group');
  animGroup.add(baseGroup);

  const dais1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rDais1, 0.86), L.dais1H, 0.018 * S, { axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2 }
  ));
  const dais1 = markNamedPart(makeMesh('altar_dais_lower', dais1Geo, matStone));
  dais1.position.set(0, L.dais1H * 0.5, 0);
  baseGroup.add(dais1);
  dais1Geo.dispose();

  const dais2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rDais2, 0.86), L.dais2H, 0.016 * S, { axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2 }
  ));
  const dais2 = markNamedPart(makeMesh('altar_dais_upper', dais2Geo, matDarkStone));
  dais2.position.set(0, L.dais1H + L.dais2H * 0.5 - 0.006 * S, 0);
  baseGroup.add(dais2);
  dais2Geo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.dais1H * 0.82, 0.24 * S, 0.016 * S, 2, 2.5));
  const frontStep = makeMesh('altar_front_step', stepGeo, matStone);
  frontStep.position.set(0, L.dais1H * 0.41, L.rDais1 * 0.84);
  baseGroup.add(frontStep);
  stepGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.032 * S, 2, 2.4, 0.90));
  const pedestal = markNamedPart(makeMesh('altar_pedestal', pedGeo, matStone));
  pedestal.position.set(0, L.dais1H + L.dais2H + L.pedH * 0.5 - 0.012 * S, 0);
  baseGroup.add(pedestal);
  pedGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.pedH + 0.02 * S, 0.11 * S, 0.016 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pilaster = makeMesh(`altar_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matDarkStone);
      pilaster.position.set(sx * (L.pedW * 0.46), L.dais1H + L.dais2H + L.pedH * 0.5 - 0.008 * S, sz * (L.pedD * 0.45));
      baseGroup.add(pilaster);

      const capStud = makeMesh(`altar_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      capStud.position.set(sx * (L.pedW * 0.46), L.deckY - L.corniceH * 0.5, sz * (L.pedD * 0.48 + 0.014 * S));
      baseGroup.add(capStud);
    }
  }
  pilasterGeo.dispose();
  rivetGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.14 * S, L.corniceH, L.pedD + 0.14 * S, 0.022 * S, 2, 2.4, 1.06));
  const cornice = markNamedPart(makeMesh('altar_cornice', corniceGeo, matDarkStone));
  cornice.position.set(0, L.deckY - L.corniceH * 0.5, 0);
  baseGroup.add(cornice);
  corniceGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.165 * S, 0.024 * S, L.pedD + 0.165 * S, 0.008 * S, 1, 2.8));
  const trimBand = makeMesh('altar_brass_band', trimBandGeo, matBrass);
  trimBand.position.set(0, L.deckY - L.corniceH * 0.5, 0);
  baseGroup.add(trimBand);
  trimBandGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_altar_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#7DF9FF';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.66, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.84);
    ctx2d.lineTo(w * 0.34, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, roughness: 0.28, metalness: 0.30,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.14,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const rearPanelGeo = makeRecessedPanel(L.pedW * 0.56, L.pedH * 0.66, 0.06 * S, 0.045 * S, 0.028 * S, 0.010 * S, { upAxis: '-z' });
  const rearPanel = makeMesh('altar_rear_panel', rearPanelGeo, matDarkStone);
  rearPanel.position.set(0, L.dais1H + L.dais2H + L.pedH * 0.5 - 0.01 * S, -L.pedD * 0.5 - 0.008 * S);
  baseGroup.add(rearPanel);
  rearPanelGeo.dispose();

  mountSurfaceDecal('altar_rear_rune_decal', rearPanel, matRuneDecal, [L.pedW * 0.36, L.pedH * 0.44], {
    face: '-z', surfaceOffset: 0.0045 * S, insideRecess: true, recessDepth: 0.028 * S, parent: baseGroup
  });

  const basinSupportGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.16 * S, 0], [0.14 * S, 0.06 * S], [0.095 * S, 0.16 * S],
    [0.19 * S, 0.28 * S], [0.23 * S, 0.34 * S], [0.21 * S, 0.37 * S],
    [0.16 * S, 0.34 * S], [0.12 * S, 0.29 * S], [0, 0.29 * S]
  ], 16));
  const offeringBasin = markNamedPart(makeMesh('altar_offering_basin', basinSupportGeo, matStone));
  offeringBasin.position.set(0, L.dais1H + L.dais2H - 0.01 * S, L.basinZ);
  baseGroup.add(offeringBasin);
  basinSupportGeo.dispose();

  const basinRimGeo = new THREE.TorusGeometry(0.215 * S, 0.018 * S, 10, 20);
  basinRimGeo.rotateX(Math.PI / 2);
  const basinRim = makeMesh('altar_basin_rim', basinRimGeo, matBrass);
  basinRim.position.set(0, L.dais1H + L.dais2H + 0.352 * S, L.basinZ);
  baseGroup.add(basinRim);
  basinRimGeo.dispose();

  const waterGeo = makeLatheProfile([
    [0, 0], [0.165 * S, 0], [0.172 * S, 0.018 * S], [0, 0.022 * S]
  ], 16);
  const manaPool = markNamedPart(makeMesh('altar_mana_pool', waterGeo, matWater, false));
  manaPool.position.set(0, L.dais1H + L.dais2H + 0.305 * S, L.basinZ);
  baseGroup.add(manaPool);
  waterGeo.dispose();

  mountSurfaceDecal('altar_front_rune_decal', pedestal, matRuneDecal, [L.pedW * 0.34, L.pedH * 0.34], {
    face: '+z', offsetUV: [0, 0.14 * S], surfaceOffset: 0.0045 * S, parent: baseGroup
  });

  const sashGeo = makeTaperedTube([
    [-L.pedW * 0.36, L.deckY + 0.006 * S, L.pedD * 0.28],
    [-L.pedW * 0.42, L.deckY - 0.02 * S, L.pedD * 0.56],
    [-L.pedW * 0.44, L.deckY - 0.26 * S, L.pedD * 0.57],
    [-L.pedW * 0.41, L.deckY - 0.50 * S, L.pedD * 0.54]
  ], [0.068 * S, 0.072 * S, 0.064 * S, 0.048 * S], 14, 8, { profile: 'ribbon', aspect: 0.24, normalHint: [0, 0, 1] });
  const altarSash = markNamedPart(makeMesh('altar_draped_sash', sashGeo, matRobeBlue));
  baseGroup.add(altarSash);
  sashGeo.dispose();

  const tasselGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.024 * S, 0.015 * S], [0.014 * S, 0.075 * S], [0.022 * S, 0.095 * S], [0, 0.105 * S]
  ], 10));
  const sashTassel = makeMesh('altar_sash_tassel', tasselGeo, matBrass);
  sashTassel.position.set(-L.pedW * 0.41, L.deckY - 0.58 * S, L.pedD * 0.54);
  baseGroup.add(sashTassel);
  tasselGeo.dispose();

  const candleOffsets = [
    [L.pedW * 0.36, L.pedD * 0.32, 0.14 * S, 0.028 * S],
    [L.pedW * 0.43, L.pedD * 0.22, 0.095 * S, 0.024 * S]
  ];
  for (const [ci, [cx, cz, ch, rCandle]] of candleOffsets.entries()) {
    const cGeo = makeLatheProfile([
      [0, 0], [rCandle * 1.1, 0], [rCandle, ch * 0.92], [rCandle * 0.72, ch], [0, ch * 0.95]
    ], 10);
    const candle = makeMesh(`altar_candle_${ci + 1}`, cGeo, matWax);
    candle.position.set(cx, L.deckY - 0.008 * S, cz);
    candle.rotation.z = (rand() - 0.5) * 0.06;
    baseGroup.add(candle);
    cGeo.dispose();

    const flameGeo = makeFaceted(makeLatheProfile([
      [0, 0], [rCandle * 0.48, 0.018 * S], [rCandle * 0.34, 0.044 * S], [0, 0.068 * S]
    ], 8));
    const flame = makeMesh(`altar_candle_flame_${ci + 1}`, flameGeo, matCore, false);
    flame.position.set(cx, L.deckY + ch - 0.006 * S, cz);
    baseGroup.add(flame);
    flameGeo.dispose();
  }

  const statueGroup = makeGroup('statue_hero_group');
  animGroup.add(statueGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.34 * S, 0], [0.32 * S, 0.045 * S], [0.27 * S, 0.08 * S], [0, 0.08 * S]
  ], 16));
  const statuePlinth = markNamedPart(makeMesh('statue_lotus_plinth', plinthGeo, matBrass));
  statuePlinth.position.set(0, L.deckY - 0.008 * S, -0.02 * S);
  statueGroup.add(statuePlinth);
  plinthGeo.dispose();

  const robeGeo = makeLatheProfile([
    [0, 0], [0.26 * S, 0], [0.28 * S, L.statueH * 0.08], [0.23 * S, L.statueH * 0.28],
    [0.175 * S, L.statueH * 0.48], [0.195 * S, L.statueH * 0.62], [0.22 * S, L.statueH * 0.72],
    [0.12 * S, L.statueH * 0.78], [0, L.statueH * 0.79]
  ], 20, [1.0, 1.0, 0.84]);
  const statueRobe = markNamedPart(makeMesh('statue_robed_body', robeGeo, matStatueBlue));
  statueRobe.position.set(0, L.torsoBaseY, -0.02 * S);
  statueGroup.add(statueRobe);
  robeGeo.dispose();

  const beltGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.182 * S, 0.022 * S, 10, 22));
  beltGeo.rotateX(Math.PI / 2);
  beltGeo.scale(1.0, 1.0, 0.86);
  const statueBelt = makeMesh('statue_waist_sash', beltGeo, matBrass);
  statueBelt.position.set(0, L.torsoBaseY + L.statueH * 0.48, -0.02 * S);
  statueGroup.add(statueBelt);
  beltGeo.dispose();

  const tabardGeo = makeRoundedBox(0.14 * S, L.statueH * 0.46, 0.045 * S, 0.014 * S, 2, 2.3, 0.84);
  const frontTabard = makeMesh('statue_front_tabard', tabardGeo, matRobeBlue);
  frontTabard.position.set(0, L.torsoBaseY + L.statueH * 0.25, 0.165 * S);
  frontTabard.rotation.x = -0.14;
  statueGroup.add(frontTabard);
  tabardGeo.dispose();

  const mantleGeo = makeLatheProfile([
    [0, 0], [0.28 * S, 0], [0.29 * S, 0.06 * S], [0.25 * S, 0.16 * S],
    [0.14 * S, 0.22 * S], [0, 0.23 * S]
  ], 18, [1.05, 1.0, 0.84]);
  const statueMantle = markNamedPart(makeMesh('statue_shoulder_mantle', mantleGeo, matRobeBlue));
  statueMantle.position.set(0, L.torsoBaseY + L.statueH * 0.58, -0.02 * S);
  statueGroup.add(statueMantle);
  mantleGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.135 * S, 0.018 * S, 8, 20));
  collarGeo.rotateX(Math.PI / 2);
  const statueCollar = makeMesh('statue_collar_ring', collarGeo, matBrass);
  statueCollar.position.set(0, L.neckY - 0.01 * S, -0.02 * S);
  statueGroup.add(statueCollar);
  collarGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armGeo = makeTaperedTube([
      [sx * 0.21 * S, L.torsoBaseY + L.statueH * 0.69, -0.01 * S],
      [sx * 0.24 * S, L.chestY - 0.04 * S, 0.09 * S],
      [sx * 0.12 * S, L.chestY - 0.06 * S, 0.22 * S],
      [sx * 0.065 * S, L.chestY - 0.04 * S, 0.27 * S]
    ], [0.068 * S, 0.062 * S, 0.050 * S, 0.036 * S], 14, 10, { capEnds: true });
    const armMesh = makeMesh(`statue_arm_${tag}`, armGeo, matStatueBlue);
    statueGroup.add(armMesh);
    armGeo.dispose();

    const cuffGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.046 * S, 0.011 * S, 8, 14));
    const cuff = makeMesh(`statue_cuff_${tag}`, cuffGeo, matBrass);
    cuff.position.set(sx * 0.105 * S, L.chestY - 0.055 * S, 0.23 * S);
    cuff.rotation.y = sx * 0.65;
    statueGroup.add(cuff);
    cuffGeo.dispose();
  }

  const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.055 * S, 0.008 * S], [0.115 * S, 0.038 * S], [0.105 * S, 0.052 * S], [0, 0.026 * S]
  ], 14));
  const coreCradle = makeMesh('statue_core_cradle', cradleGeo, matBrass);
  coreCradle.position.set(0, L.chestY - 0.09 * S, 0.265 * S);
  statueGroup.add(coreCradle);
  cradleGeo.dispose();

  const headGeo = makeVinylHead(L.headH, 20);
  const statueHead = markNamedPart(makeMesh('statue_head', headGeo, matStatueBlue));
  statueHead.position.set(0, L.headCenterY, -0.01 * S);
  statueGroup.add(statueHead);
  headGeo.dispose();

  const hoodGeo = makeHoodShell(L.headH, {
    style: 'mage_deep', expand: 0.022 * S, wallThick: 0.020 * S,
    faceOpenHalfWDeg: 52, tailLength: 0.16 * S, neckDrapeDrop: 0.10 * S
  });
  const statueHood = markNamedPart(makeMesh('statue_hood', hoodGeo, matRobeBlue));
  statueHood.position.set(0, L.headCenterY, -0.01 * S);
  statueGroup.add(statueHood);
  hoodGeo.dispose();

  const crownPts = [
    [-0.10 * S, 0], [-0.07 * S, 0.07 * S], [-0.035 * S, 0.04 * S],
    [0, 0.125 * S], [0.035 * S, 0.04 * S], [0.07 * S, 0.07 * S], [0.10 * S, 0]
  ];
  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.026 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const statueCrown = markNamedPart(makeMesh('statue_diadem_crown', crownGeo, matBrass));
  statueCrown.position.set(0, L.headCenterY + L.headH * 0.44, 0.065 * S);
  statueCrown.rotation.x = -0.18;
  statueGroup.add(statueCrown);
  crownGeo.dispose();

  const browGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const browGem = makeMesh('statue_brow_gem', browGemGeo, matCore, false);
  browGem.position.set(0, L.headCenterY + L.headH * 0.49, 0.088 * S);
  statueGroup.add(browGem);
  browGemGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', statueGroup, [0, L.chestY + 0.03 * S, 0.265 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 0.65 }
  }));

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  coreCrystalGeo.scale(0.78, 1.38, 0.78);
  const coreCrystal = markNamedPart(makeMesh('arcane_sapphire_core', coreCrystalGeo, matCore, false));
  coreCrystal.userData.allowFloat = true;
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rCore * 1.38, 0.011 * S, 8, 20));
  const coreRing = makeMesh('arcane_core_orbit_ring', coreRingGeo, matBrass);
  coreRing.rotation.set(0.45, 0.35, 0.22);
  coreRing.userData.allowFloat = true;
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  if (hasHaloArch) {
    const haloGroup = makeGroup('statue_halo_arch_group');
    statueGroup.add(haloGroup);

    const archPts = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const ang = -Math.PI * 0.15 + t * Math.PI * 1.30;
      archPts.push([Math.cos(ang) * L.rHalo, L.haloCenterY + Math.sin(ang) * L.rHalo, -0.22 * S]);
    }
    const haloRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, 0.044 * S, 24, 10, {
      profile: 'rect', aspect: 0.62, normalHint: [0, 0, 1], capEnds: true
    }));
    const haloArch = markNamedPart(makeMesh('statue_halo_arch', haloRingGeo, matDarkStone));
    haloGroup.add(haloArch);
    haloRingGeo.dispose();

    const innerHaloGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rHalo * 0.86, 0.014 * S, 8, 28, Math.PI * 1.25));
    const innerHalo = makeMesh('statue_halo_brass_ring', innerHaloGeo, matBrass);
    innerHalo.position.set(0, L.haloCenterY, -0.205 * S);
    innerHalo.rotation.z = -Math.PI * 0.125;
    haloGroup.add(innerHalo);
    innerHaloGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.022 * S, 0], [0.022 * S, 0], [0, 0.16 * S]], 0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }
    ));
    for (let fi = 0; fi < 7; fi++) {
      const ang = (fi / 6) * Math.PI;
      const fin = makeMesh(`statue_halo_ray_${fi + 1}`, finGeo, fi % 2 === 0 ? matBrass : matStatueBlue);
      fin.position.set(
        Math.cos(ang) * (L.rHalo + 0.015 * S),
        L.haloCenterY + Math.sin(ang) * (L.rHalo + 0.015 * S),
        -0.22 * S
      );
      fin.rotation.z = ang - Math.PI * 0.5;
      haloGroup.add(fin);
    }
    finGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `halo_rear_strut_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.pedW * 0.28, L.deckY - 0.02 * S, -0.22 * S],
        [sx * L.rHalo * 0.78, L.haloCenterY - L.rHalo * 0.28, -0.22 * S],
        [0.036 * S, 0.026 * S],
        matDarkStone,
        { embed: 0.02 * S, parent: haloGroup }
      );
    }
  }

  if (hasBraziers) {
    const brazierColGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.15 * S, 0], [0.13 * S, 0.07 * S], [0.085 * S, L.brazierH * 0.65],
      [0.14 * S, L.brazierH * 0.85], [0.175 * S, L.brazierH], [0.145 * S, L.brazierH + 0.02 * S],
      [0.11 * S, L.brazierH - 0.03 * S], [0, L.brazierH - 0.03 * S]
    ], 14));
    const brazierRimGeo = new THREE.TorusGeometry(0.165 * S, 0.016 * S, 8, 16);
    brazierRimGeo.rotateX(Math.PI / 2);
    const brazierFlameGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0], [0.075 * S, 0.04 * S], [0.055 * S, 0.13 * S], [0, 0.21 * S]
    ], 8)));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bx = sx * L.brazierX;
      const col = markNamedPart(makeMesh(`altar_brazier_${tag}`, brazierColGeo, matDarkStone));
      col.position.set(bx, L.dais1H - 0.01 * S, L.brazierZ);
      baseGroup.add(col);

      const rim = makeMesh(`altar_brazier_rim_${tag}`, brazierRimGeo, matBrass);
      rim.position.set(bx, L.dais1H + L.brazierH, L.brazierZ);
      baseGroup.add(rim);

      const flame = makeMesh(`altar_brazier_flame_${tag}`, brazierFlameGeo, matCore, false);
      flame.position.set(bx, L.dais1H + L.brazierH - 0.02 * S, L.brazierZ);
      baseGroup.add(flame);
    }
    brazierColGeo.dispose();
    brazierRimGeo.dispose();
    brazierFlameGeo.dispose();
  }

  addSocket('top_stack', baseGroup, [0, L.dais1H + L.dais2H + 0.36 * S, L.basinZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('front_entry', baseGroup, [0, 0.02 * S, L.rDais1 * 0.98], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(baseGroup, { name: 'col_altar_base', type: 'box', parentNode: baseGroup, layer: 'prop' });
  addAutoCollider(statueGroup, { name: 'col_statue_body', type: 'box', parentNode: statueGroup, layer: 'prop' });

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