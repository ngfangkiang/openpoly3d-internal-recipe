// Asset: river_shrine_brazier | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Tiered river-stone plinth, sacred shimenawa column, lotus-bracket bronze fire bowl, glowing embers & optional flared shrine canopy.
export const meta = {
  id: 'river_shrine_brazier',
  name: 'River Shrine Brazier',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'shrine_offering', 'customizable_colorway'],
  sceneTags: ['shrine', 'river', 'brazier', 'lantern', 'temple', 'fire', 'east_asian', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the brazier ember basin for custom flame VFX or sacred relics',
    top_stack: 'Top finial apex for spirit wisps, birds, or ceremonial banners',
    slot_1: 'Front river-stone offering tray for incense sticks, coins, or scroll props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vermilion_shrine',
      options: ['vermilion_shrine', 'mossy_riverstone', 'imperial_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brazierHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.50,
      max: 2.80,
      step: 0.10
    },
    hasCanopyRoof: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPrayerCharm: {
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
      label: 'Vermilion River Brazier',
      values: { colorway: 'vermilion_shrine', accentColor: '', brazierHeight: 2.10, hasCanopyRoof: true, hasPrayerCharm: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stone Cauldron',
      values: { colorway: 'mossy_riverstone', accentColor: '', brazierHeight: 1.50, hasCanopyRoof: false, hasPrayerCharm: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Imperial Beacon',
      values: { colorway: 'imperial_bronze', accentColor: '', brazierHeight: 2.80, hasCanopyRoof: true, hasPrayerCharm: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Spirit Tide Night Shrine',
      values: { colorway: 'vermilion_shrine', accentColor: '#00E5FF', brazierHeight: 2.20, hasCanopyRoof: true, hasPrayerCharm: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Air Mossy Brazier',
      values: { colorway: 'mossy_riverstone', accentColor: '#FF9E2C', brazierHeight: 1.80, hasCanopyRoof: false, hasPrayerCharm: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'river_stone_lantern',
    'shrine_incense_burner',
    'floating_water_lantern',
    'temple_bronze_bell'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vermilion_shrine', 'mossy_riverstone', 'imperial_bronze'], 'vermilion_shrine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brazierHeight = clamp(options.brazierHeight, 1.50, 2.80, 2.10);
  const hasCanopyRoof = options.hasCanopyRoof !== undefined ? Boolean(options.hasCanopyRoof) : true;
  const hasPrayerCharm = options.hasPrayerCharm !== undefined ? Boolean(options.hasPrayerCharm) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, brazierHeight, hasCanopyRoof, hasPrayerCharm, nightMode, scale: scaleVal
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
    vermilion_shrine: {
      stone: '#7C858F',
      stoneDark: '#59616B',
      wood: '#B83A32',
      roof: '#354A59',
      iron: '#3A414A',
      brass: '#D8A54B',
      rope: '#DFC79A',
      paper: '#FFF6E5',
      moss: '#4F8B4A',
      flame: '#FF9E2C',
      flameTip: '#FFD166'
    },
    mossy_riverstone: {
      stone: '#6F7A77',
      stoneDark: '#4D5755',
      wood: '#7E5A3B',
      roof: '#3D5B52',
      iron: '#363E42',
      brass: '#C99B52',
      rope: '#D2BC8E',
      paper: '#F7EFE0',
      moss: '#448E48',
      flame: '#FF8C32',
      flameTip: '#FFE082'
    },
    imperial_bronze: {
      stone: '#6E737D',
      stoneDark: '#4A4F59',
      wood: '#6E3B2B',
      roof: '#2D4859',
      iron: '#423E3B',
      brass: '#E2B24E',
      rope: '#E5CFA3',
      paper: '#FFF8EB',
      moss: '#537E4B',
      flame: '#FF7B29',
      flameTip: '#FFD56B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vermilion_shrine;
  const flameHex = resolveHex(accentColor, pal.flame);
  const flameTipHex = resolveHex(accentColor, pal.flameTip);

  const S = scaleVal;
  const totalH = brazierHeight * S;
  const plinthBaseH = 0.16 * S;
  const plinthMidH = 0.22 * S;
  const plinthCapH = 0.08 * S;
  const plinthTopY = plinthBaseH + plinthMidH + plinthCapH;
  const plinthBaseW = 0.94 * S;
  const plinthMidW = 0.72 * S;
  const plinthCapW = 0.58 * S;

  const bowlH = 0.34 * S;
  const canopyClearH = hasCanopyRoof ? 0.50 * S : 0;
  const roofPitchH = hasCanopyRoof ? 0.28 * S : 0;
  const pillarH = Math.max(0.46 * S, totalH - plinthTopY - bowlH - canopyClearH - roofPitchH);
  const pillarBotY = plinthTopY - 0.015 * S;
  const pillarTopY = pillarBotY + pillarH;

  const rPillarBase = 0.21 * S;
  const rPillarWaist = 0.145 * S;
  const rPillarCap = 0.22 * S;

  const bowlBotY = pillarTopY - 0.02 * S;
  const bowlTopY = bowlBotY + bowlH;
  const bowlInnerY = bowlBotY + bowlH * 0.58;
  const rBowlBot = 0.19 * S;
  const rBowlOuter = 0.37 * S;
  const rBowlRim = 0.41 * S;
  const rBowlInner = 0.28 * S;

  const roofBaseY = bowlTopY + canopyClearH;
  const roofW = 1.08 * S;
  const roofD = 1.08 * S;
  const roofThick = 0.048 * S;
  const roofSag = 0.24;
  const rPostOrbit = rBowlOuter * 0.86;
  const rPost = 0.026 * S;

  const L = strictLayout({
    S, totalH,
    plinthBaseH, plinthMidH, plinthCapH, plinthTopY,
    plinthBaseW, plinthMidW, plinthCapW,
    pillarH, pillarBotY, pillarTopY,
    rPillarBase, rPillarWaist, rPillarCap,
    bowlH, bowlBotY, bowlTopY, bowlInnerY,
    rBowlBot, rBowlOuter, rBowlRim, rBowlInner,
    canopyClearH, roofBaseY, roofW, roofD, roofPitchH, roofThick, roofSag,
    rPostOrbit, rPost,
    hasCanopyRoof, hasPrayerCharm
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_stone_plinth', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_stone_trim', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.86, metalness: 0.03, weathering: 'subtle'
  });
  const matWood = makeMat('mat_wood_shrine', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.04, weathering: 'subtle'
  });
  const matRoof = makeMat('mat_roof_tile', 'primary_surface', {
    color: pal.roof, roughness: 0.46, metalness: 0.14, microKind: 'roof_tiles'
  });
  const matIron = makeMat('mat_iron_bowl', 'secondary_trim', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_shimenawa_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.82, metalness: 0.0, microKind: 'woven_basket'
  });
  const matPaper = makeMat('mat_shide_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.72, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matMoss = makeMat('mat_river_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.86, metalness: 0.0, microKind: 'stone'
  });
  const matChar = makeMat('mat_charred_log', 'wood_natural', {
    color: '#2B2522', roughness: 0.90, metalness: 0.02, microKind: 'bark'
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: flameHex, roughness: 0.16, metalness: 0.08,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.48,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.48,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_flame_tip', 'emissive_core', {
    color: flameTipHex, roughness: 0.14, metalness: 0.04,
    emissive: flameTipHex, emissiveIntensity: nightMode ? 1.45 : 0.36,
    dayEmissive: flameTipHex, dayEmissiveIntensity: 0.36,
    nightEmissive: flameTipHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vermilion_shrine;
    const fHex = rHex(applied.accentColor, p.flame);
    const tHex = rHex(applied.accentColor, p.flameTip);
    if (matByName.mat_stone_plinth) matByName.mat_stone_plinth.color.set(p.stone);
    if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.stoneDark);
    if (matByName.mat_wood_shrine) matByName.mat_wood_shrine.color.set(p.wood);
    if (matByName.mat_roof_tile) matByName.mat_roof_tile.color.set(p.roof);
    if (matByName.mat_iron_bowl) matByName.mat_iron_bowl.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_shimenawa_rope) matByName.mat_shimenawa_rope.color.set(p.rope);
    if (matByName.mat_shide_paper) matByName.mat_shide_paper.color.set(p.paper);
    if (matByName.mat_river_moss) matByName.mat_river_moss.color.set(p.moss);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(fHex);
      setDayEmissive(matByName.mat_ember_core, fHex, 0.48);
      setNightEmissive(matByName.mat_ember_core, fHex, 1.65);
    }
    if (matByName.mat_flame_tip) {
      matByName.mat_flame_tip.color.set(tHex);
      setDayEmissive(matByName.mat_flame_tip, tHex, 0.36);
      setNightEmissive(matByName.mat_flame_tip, tHex, 1.45);
    }
  });

  const baseGroup = makeGroup('brazier_base_group');
  animGroup.add(baseGroup);

  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBaseW, L.plinthBaseH, L.plinthBaseW, 0.028 * S, 2, smooth, 0.94));
  const plinthBase = markNamedPart(makeMesh('plinth_base', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
  baseGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthMidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthMidW, L.plinthMidH, L.plinthMidW, 0.022 * S, 2, smooth, 0.96));
  const plinthMid = markNamedPart(makeMesh('plinth_mid', plinthMidGeo, matStoneDark));
  plinthMid.position.set(0, L.plinthBaseH + L.plinthMidH * 0.5, 0);
  baseGroup.add(plinthMid);
  plinthMidGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthCapW, L.plinthCapH, L.plinthCapW, 0.018 * S, 2, smooth, 0.92));
  const plinthCap = markNamedPart(makeMesh('plinth_cap', plinthCapGeo, matStone));
  plinthCap.position.set(0, L.plinthBaseH + L.plinthMidH + L.plinthCapH * 0.5, 0);
  baseGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.plinthBaseH + L.plinthMidH * 0.65, 0.11 * S, 0.016 * S, 1, smooth, 0.78));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const b = makeMesh(`plinth_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matStoneDark);
      b.position.set(sx * (L.plinthMidW * 0.46), (L.plinthBaseH + L.plinthMidH * 0.65) * 0.5 + 0.008 * S, sz * (L.plinthMidW * 0.46));
      baseGroup.add(b);
    }
  }
  buttressGeo.dispose();

  const trayW = 0.30 * S;
  const trayH = 0.075 * S;
  const trayD = 0.19 * S;
  const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.028 * S, 0.032 * S, 0.008 * S, { upAxis: '+y' });
  const offeringTray = markNamedPart(makeMesh('offering_ledge', trayGeo, matStone));
  offeringTray.position.set(0, L.plinthBaseH + trayH * 0.42, L.plinthMidW * 0.5 + trayD * 0.34);
  baseGroup.add(offeringTray);
  trayGeo.dispose();

  const cupGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.042 * S, 0.022 * S], [0.038 * S, 0.048 * S],
    [0.028 * S, 0.048 * S], [0.022 * S, 0.026 * S], [0, 0.026 * S]
  ], 14);
  for (const [ci, cx] of [[1, -0.068 * S], [2, 0.068 * S]]) {
    const cup = makeMesh(`offering_cup_${ci}`, cupGeo, matBrass);
    cup.position.set(cx, L.plinthBaseH + trayH * 0.52, L.plinthMidW * 0.5 + trayD * 0.36);
    baseGroup.add(cup);
  }
  cupGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_shrine_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: '#2E363E',
      primaryColor: '#D8A54B',
      accentColor: '#F5E4BE'
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.25 });

  mountSurfaceDecal('plinth_crest_front', plinthMid, matCrestDecal, [0.15 * S, 0.15 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.025 * S],
    surfaceOffset: 0.0045 * S,
    parent: baseGroup
  });
  mountSurfaceDecal('plinth_crest_back', plinthMid, matCrestDecal, [0.15 * S, 0.15 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0.0],
    surfaceOffset: 0.0045 * S,
    parent: baseGroup
  });

  const pillarPts = [
    [0, 0],
    [L.rPillarBase * 1.06, 0],
    [L.rPillarBase * 1.02, L.pillarH * 0.08],
    [L.rPillarBase * 0.86, L.pillarH * 0.18],
    [L.rPillarWaist, L.pillarH * 0.48],
    [L.rPillarWaist * 1.12, L.pillarH * 0.72],
    [L.rPillarCap * 0.96, L.pillarH * 0.86],
    [L.rPillarCap * 1.08, L.pillarH * 0.94],
    [L.rPillarCap * 0.95, L.pillarH],
    [0, L.pillarH]
  ];
  const pillarGeo = makeLatheProfile(pillarPts, 20);
  const pillarMesh = markNamedPart(makeMesh('shrine_pillar', pillarGeo, matWood));
  pillarMesh.position.set(0, L.pillarBotY, 0);
  baseGroup.add(pillarMesh);
  pillarGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rPillarCap * 1.18, 0],
    [L.rPillarCap * 1.24, 0.032 * S],
    [L.rPillarCap * 1.10, 0.068 * S],
    [0, 0.068 * S]
  ], 18);
  const baseCollar = makeMesh('pillar_base_collar', collarGeo, matBrass);
  baseCollar.position.set(0, L.pillarBotY + 0.012 * S, 0);
  baseGroup.add(baseCollar);
  const topCollar = makeMesh('pillar_top_collar', collarGeo, matBrass);
  topCollar.position.set(0, L.pillarTopY - 0.065 * S, 0);
  baseGroup.add(topCollar);
  collarGeo.dispose();

  const bowlGroup = makeGroup('brazier_bowl_group');
  animGroup.add(bowlGroup);

  const bowlGeo = makeLatheProfile([
    [0, 0],
    [L.rBowlBot, 0],
    [L.rBowlBot * 1.24, L.bowlH * 0.18],
    [L.rBowlOuter * 0.92, L.bowlH * 0.44],
    [L.rBowlOuter, L.bowlH * 0.74],
    [L.rBowlRim, L.bowlH * 0.92],
    [L.rBowlRim * 0.98, L.bowlH],
    [L.rBowlInner + 0.032 * S, L.bowlH],
    [L.rBowlInner, L.bowlH * 0.86],
    [L.rBowlInner * 0.82, L.bowlH * 0.42],
    [0, L.bowlH * 0.36]
  ], 24);
  const bowlMesh = markNamedPart(makeMesh('brazier_bowl', bowlGeo, matIron));
  bowlMesh.position.set(0, L.bowlBotY, 0);
  bowlGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimBandGeo = makeLatheProfile([
    [L.rBowlOuter * 0.96, 0],
    [L.rBowlRim * 1.03, 0.008 * S],
    [L.rBowlRim * 1.03, 0.044 * S],
    [L.rBowlOuter * 0.98, 0.052 * S],
    [L.rBowlOuter * 0.96, 0]
  ], 24);
  const rimBand = markNamedPart(makeMesh('brazier_rim_band', rimBandGeo, matBrass));
  rimBand.position.set(0, L.bowlTopY - 0.056 * S, 0);
  bowlGroup.add(rimBand);
  rimBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rv = makeMesh(`brazier_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(
      Math.cos(ang) * (L.rBowlRim * 1.01),
      L.bowlTopY - 0.030 * S,
      Math.sin(ang) * (L.rBowlRim * 1.01)
    );
    bowlGroup.add(rv);
  }
  rivetGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.082 * S, 0.036 * S, 0.012 * S, 1, smooth));
  const ringGeo = new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 16);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2;
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);

    const boss = makeMesh(`brazier_boss_${i + 1}`, bossGeo, matBrass);
    boss.position.set(sinA * (L.rBowlOuter * 0.97), L.bowlBotY + L.bowlH * 0.56, cosA * (L.rBowlOuter * 0.97));
    boss.rotation.y = ang;
    bowlGroup.add(boss);

    const ring = makeMesh(`brazier_ring_${i + 1}`, ringGeo, matBrass);
    ring.position.set(sinA * (L.rBowlOuter * 1.04), L.bowlBotY + L.bowlH * 0.50, cosA * (L.rBowlOuter * 1.04));
    ring.rotation.y = ang;
    bowlGroup.add(ring);

    const bAng = ang + Math.PI / 4;
    const bSin = Math.sin(bAng);
    const bCos = Math.cos(bAng);
    const strutPts = [
      [bSin * (L.rPillarCap * 0.85), L.pillarTopY - 0.14 * S, bCos * (L.rPillarCap * 0.85)],
      [bSin * (L.rBowlOuter * 0.88), L.bowlBotY + L.bowlH * 0.16, bCos * (L.rBowlOuter * 0.88)],
      [bSin * (L.rBowlOuter * 0.96), L.bowlBotY + L.bowlH * 0.62, bCos * (L.rBowlOuter * 0.96)]
    ];
    const bracketGeo = makeTaperedTube(strutPts, [0.026 * S, 0.022 * S, 0.018 * S], 12, 8, {
      profile: 'd_trim', aspect: 1.25
    });
    const bracket = makeMesh(`brazier_bracket_${i + 1}`, bracketGeo, matBrass);
    bowlGroup.add(bracket);
    bracketGeo.dispose();
  }
  bossGeo.dispose();
  ringGeo.dispose();

  const emberGeo = makeSmoothBlob(L.rBowlInner * 0.88, {
    wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.2, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 19
  });
  const emberBed = markNamedPart(makeMesh('ember_bed', emberGeo, matEmber, false));
  emberBed.position.set(0, L.bowlInnerY, 0);
  bowlGroup.add(emberBed);
  emberGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + 0.35;
    const logLen = L.rBowlInner * 0.86;
    const logPts = [
      [-Math.cos(ang) * logLen * 0.48, L.bowlInnerY + 0.015 * S, -Math.sin(ang) * logLen * 0.48],
      [Math.cos(ang) * logLen * 0.45, L.bowlInnerY + 0.065 * S + (i % 2) * 0.018 * S, Math.sin(ang) * logLen * 0.45]
    ];
    const logGeo = makeTaperedTube(logPts, [0.028 * S, 0.022 * S], 8, 7);
    const logMesh = makeMesh(`charred_log_${i + 1}`, logGeo, matChar);
    bowlGroup.add(logMesh);
    logGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bowlInnerY + 0.02 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.012 * S, bobHz: 1.1 }
  }));

  const flameCoreGeo = makeLatheProfile([
    [0, 0],
    [0.095 * S, 0.03 * S],
    [0.105 * S, 0.11 * S],
    [0.068 * S, 0.21 * S],
    [0.026 * S, 0.30 * S],
    [0, 0.36 * S]
  ], 12);
  const flameCore = markNamedPart(makeMesh('sacred_flame_core', flameCoreGeo, matFlame, false));
  corePivot.add(flameCore);
  flameCoreGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + 0.4;
    const r0 = 0.075 * S;
    const tonguePts = [
      [Math.cos(ang) * r0, 0.01 * S, Math.sin(ang) * r0],
      [Math.cos(ang + 0.18) * (r0 * 1.25), 0.12 * S, Math.sin(ang + 0.18) * (r0 * 1.25)],
      [Math.cos(ang - 0.12) * (r0 * 0.45), 0.24 * S + (i % 2) * 0.04 * S, Math.sin(ang - 0.12) * (r0 * 0.45)]
    ];
    const tGeo = makeTaperedTube(tonguePts, [0.042 * S, 0.028 * S, 0.004 * S], 10, 7);
    const tongue = makeMesh(`flame_tongue_${i + 1}`, tGeo, i % 2 === 0 ? matEmber : matFlame, false);
    corePivot.add(tongue);
    tGeo.dispose();
  }

  let canopyGroup = null;
  if (L.hasCanopyRoof) {
    canopyGroup = makeGroup('shrine_canopy_group');
    animGroup.add(canopyGroup);

    const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('shrine_canopy_roof', roofGeo, matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    canopyGroup.add(roofMesh);
    roofGeo.dispose();

    const baffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW * 0.56, 0.042 * S, L.roofD * 0.56, 0.010 * S, 1, smooth));
    const baffle = makeMesh('canopy_heat_baffle', baffleGeo, matIron);
    baffle.position.set(0, L.roofBaseY + 0.055 * S, 0);
    canopyGroup.add(baffle);
    baffleGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const px = Math.cos(ang) * L.rPostOrbit;
      const pz = Math.sin(ang) * L.rPostOrbit;
      const roofLocalY = evalFlaredRoofY(px, pz, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x');
      const postTopY = L.roofBaseY + Math.max(0.03 * S, roofLocalY - 0.025 * S);
      makeStrutBetween(`canopy_post_${i + 1}`, [px, L.bowlTopY - 0.025 * S, pz], [px, postTopY, pz], [L.rPost, L.rPost * 0.90], matIron, {
        embedA: 0.015 * S, embedB: 0.02 * S, radialSeg: 10, parent: canopyGroup
      });

      const bellGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.020 * S, 0.035 * S], [0.010 * S, 0.055 * S], [0, 0.058 * S]
      ], 10);
      const ex = Math.cos(ang) * (L.roofW * 0.56);
      const ez = Math.sin(ang) * (L.roofD * 0.56);
      const eaveY = L.roofBaseY + evalFlaredRoofY(ex, ez, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x');
      makeStrutBetween(`eave_bell_cord_${i + 1}`, [ex, eaveY - 0.005 * S, ez], [ex, eaveY - 0.068 * S, ez], 0.005 * S, matBrass, {
        radialSeg: 6, parent: canopyGroup
      });
      const bell = makeMesh(`eave_wind_bell_${i + 1}`, bellGeo, matBrass);
      bell.position.set(ex, eaveY - 0.118 * S, ez);
      canopyGroup.add(bell);
      bellGeo.dispose();
    }

    const ridgeTopY = L.roofBaseY + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x');
    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW * 0.72, 0.058 * S, 0.088 * S, 0.014 * S, 1, smooth));
    const ridgeBeam = markNamedPart(makeMesh('canopy_ridge_beam', ridgeGeo, matBrass));
    ridgeBeam.position.set(0, ridgeTopY + 0.012 * S, 0);
    canopyGroup.add(ridgeBeam);
    ridgeGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0],
      [0.065 * S, 0],
      [0.048 * S, 0.045 * S],
      [0.072 * S, 0.095 * S],
      [0.054 * S, 0.145 * S],
      [0.022 * S, 0.195 * S],
      [0, 0.235 * S]
    ], 16);
    const finial = markNamedPart(makeMesh('canopy_lotus_finial', finialGeo, matBrass));
    finial.position.set(0, ridgeTopY + 0.032 * S, 0);
    canopyGroup.add(finial);
    finialGeo.dispose();
  } else {
    const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.026 * S, 0], [0.026 * S, 0], [0.034 * S, 0.08 * S], [0.012 * S, 0.16 * S], [-0.018 * S, 0.12 * S]
    ], 0.028 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const horn = makeMesh(`rim_flame_guard_${i + 1}`, hornGeo, matBrass);
      horn.position.set(Math.cos(ang) * (L.rBowlRim * 0.92), L.bowlTopY - 0.015 * S, Math.sin(ang) * (L.rBowlRim * 0.92));
      horn.rotation.y = -ang + Math.PI / 2;
      bowlGroup.add(horn);
    }
    hornGeo.dispose();
  }

  if (L.hasPrayerCharm) {
    const ropeY0 = L.pillarBotY + L.pillarH * 0.44;
    const ropeY1 = L.pillarBotY + L.pillarH * 0.58;
    const ropeGeo = wrapRibbonOnSurface(L.rPillarWaist * 1.06, ropeY0, ropeY1, {
      turns: 2.0, samples: 40, thickness: 0.022 * S, width: 0.036 * S, embed: 0.006 * S, profile: 'strap'
    });
    const ropeMesh = markNamedPart(makeMesh('shimenawa_rope', ropeGeo, matRope));
    baseGroup.add(ropeMesh);
    ropeGeo.dispose();

    const shideGeo = makeBeveledExtrude([
      [-0.016 * S, 0], [0.016 * S, 0], [0.028 * S, -0.045 * S], [0.004 * S, -0.055 * S],
      [0.024 * S, -0.105 * S], [-0.006 * S, -0.125 * S], [-0.026 * S, -0.078 * S], [-0.006 * S, -0.064 * S]
    ], 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2;
      const shide = makeMesh(`shide_charm_${i + 1}`, shideGeo, matPaper);
      shide.position.set(
        Math.sin(ang) * (L.rPillarWaist * 1.24),
        ropeY0 + 0.025 * S,
        Math.cos(ang) * (L.rPillarWaist * 1.24)
      );
      shide.rotation.y = ang;
      shide.rotation.x = 0.08 + (rand() - 0.5) * 0.06;
      baseGroup.add(shide);
    }
    shideGeo.dispose();

    const armY = L.pillarBotY + L.pillarH * 0.72;
    const armOutX = L.rPillarCap + 0.17 * S;
    makeStrutBetween('ema_hook_arm', [L.rPillarWaist * 0.85, armY, 0], [armOutX, armY + 0.03 * S, 0], 0.014 * S, matBrass, {
      embedA: 0.02 * S, radialSeg: 8, parent: baseGroup
    });
    makeStrutBetween('ema_hang_cord', [armOutX - 0.02 * S, armY + 0.025 * S, 0], [armOutX - 0.02 * S, armY - 0.055 * S, 0], 0.006 * S, matRope, {
      radialSeg: 6, parent: baseGroup
    });

    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.085 * S, 0.045 * S], [0, 0.082 * S], [0.085 * S, 0.045 * S],
      [0.085 * S, -0.068 * S], [-0.085 * S, -0.068 * S]
    ], 0.022 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const emaPlaque = markNamedPart(makeMesh('ema_prayer_plaque', plaqueGeo, matWood));
    emaPlaque.position.set(armOutX - 0.02 * S, armY - 0.125 * S, 0);
    emaPlaque.rotation.y = 0.22;
    emaPlaque.rotation.z = (rand() - 0.5) * 0.06;
    baseGroup.add(emaPlaque);
    plaqueGeo.dispose();

    const matEmaDecal = makeCanvasDecal('mat_ema_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E8CFA2';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#9E2A2B';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.strokeStyle = '#2B5B78';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.34, h * 0.64, 28, Math.PI, 0);
      ctx2d.arc(w * 0.66, h * 0.64, 28, Math.PI, 0);
      ctx2d.stroke();
      ctx2d.fillStyle = '#7A1F20';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('RIVER SHRINE', w * 0.5, h * 0.38, w - 36);
    }, { width: 256, height: 192, roughness: 0.68, metalness: 0.02 });
    mountSurfaceDecal('ema_plaque_face', emaPlaque, matEmaDecal, [0.135 * S, 0.095 * S], {
      face: '+z',
      offsetUV: [0, -0.012 * S],
      surfaceOffset: 0.0045 * S,
      parent: baseGroup
    });

    const rockSpec = [
      [-L.plinthBaseW * 0.48, 0.055 * S, L.plinthBaseW * 0.36, 0.095 * S, 0.65],
      [-L.plinthBaseW * 0.54, 0.038 * S, L.plinthBaseW * 0.22, 0.068 * S, 0.58],
      [L.plinthBaseW * 0.46, 0.044 * S, -L.plinthBaseW * 0.38, 0.078 * S, 0.62]
    ];
    for (const [ri, [rx, ry, rz, rRad, sy]] of rockSpec.entries()) {
      const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRad, {
        wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.4, scaleX: 1.15, scaleY: sy, scaleZ: 0.92, seed: 31 + ri
      })));
      const rock = makeMesh(`river_moss_rock_${ri + 1}`, rGeo, ri === 1 ? matMoss : matStoneDark);
      rock.position.set(rx, ry, rz);
      rock.rotation.y = ri * 1.1 + (rand() - 0.5) * 0.25;
      baseGroup.add(rock);
      rGeo.dispose();
    }
  }

  const topSocketY = L.hasCanopyRoof
    ? L.roofBaseY + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x') + 0.27 * S
    : L.bowlTopY + 0.18 * S;

  addSocket('interior_socket', corePivot, [0, 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthBaseH + trayH * 0.62, L.plinthMidW * 0.5 + trayD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseGroup, { name: 'col_brazier_base', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(bowlGroup, { name: 'col_brazier_bowl', type: 'box', parentNode: animGroup, layer: 'prop' });
  if (canopyGroup) {
    addAutoCollider(canopyGroup, { name: 'col_brazier_canopy', type: 'box', parentNode: animGroup, layer: 'prop' });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}