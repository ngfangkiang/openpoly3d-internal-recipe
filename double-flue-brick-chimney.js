// Asset: double_flue_brick_chimney | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Double-flue tapered brick chimney with corbeled crown, twin terracotta pots, optional iron rain cowls & asymmetric rooftop fixtures.
export const meta = {
  id: 'double_flue_brick_chimney',
  name: 'Double Flue Brick Chimney',
  pack: 'victorian_gothic',
  archetype: 'nature_structure',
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
  affordances: ['placeable_floor', 'rooftop_structure', 'night_embers', 'customizable_colorway'],
  sceneTags: ['chimney', 'brick', 'victorian', 'rooftop', 'architecture', 'masonry', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front cleanout door access point at the chimney base',
    roof_mount: 'Center of the limestone chimney crown between the twin flue pots',
    flue_exhaust_1: 'Left terracotta flue throat mouth for smoke or ember VFX',
    flue_exhaust_2: 'Right terracotta flue throat mouth for smoke or ember VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_red',
      options: ['heritage_red', 'soot_clinker', 'sandstone_cottage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chimneyHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.05,
      min: 1.55,
      max: 2.65,
      step: 0.1
    },
    hasRainCowls: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideFixtures: {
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
      label: 'Victorian Red Brick',
      values: { colorway: 'heritage_red', accentColor: '', chimneyHeight: 2.05, hasRainCowls: true, hasSideFixtures: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cottage Stack',
      values: { colorway: 'sandstone_cottage', accentColor: '', chimneyHeight: 1.55, hasRainCowls: false, hasSideFixtures: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall Clinker Manor Stack',
      values: { colorway: 'soot_clinker', accentColor: '', chimneyHeight: 2.65, hasRainCowls: true, hasSideFixtures: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Hearth Night',
      values: { colorway: 'heritage_red', accentColor: '#FF9E2C', chimneyHeight: 2.15, hasRainCowls: true, hasSideFixtures: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Pot Clinker Stack',
      values: { colorway: 'soot_clinker', accentColor: '#FF7A1A', chimneyHeight: 2.35, hasRainCowls: false, hasSideFixtures: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'victorian_slate_dormer',
    'cast_iron_rooftop_weathervane',
    'brick_garden_wall_pillar',
    'wrought_iron_lantern_bracket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_red', 'soot_clinker', 'sandstone_cottage'], 'heritage_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chimneyHeight = clamp(options.chimneyHeight, 1.55, 2.65, 2.05);
  const hasRainCowls = options.hasRainCowls !== undefined ? Boolean(options.hasRainCowls) : true;
  const hasSideFixtures = options.hasSideFixtures !== undefined ? Boolean(options.hasSideFixtures) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chimneyHeight, hasRainCowls, hasSideFixtures, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    heritage_red: {
      brick: '#9E4738', quoin: '#B85A46', stone: '#B9B2A4', terracotta: '#C66642',
      lead: '#555E6B', iron: '#343A43', brass: '#D4A24C', moss: '#4E8244', ember: '#FF8A2B'
    },
    soot_clinker: {
      brick: '#5C4844', quoin: '#735B55', stone: '#8B8E94', terracotta: '#A4533B',
      lead: '#444B56', iron: '#2A2F37', brass: '#C79644', moss: '#436E41', ember: '#FF6E24'
    },
    sandstone_cottage: {
      brick: '#C49A6C', quoin: '#D6B083', stone: '#CEC5B4', terracotta: '#CC714A',
      lead: '#5E6874', iron: '#3A4049', brass: '#DBA94F', moss: '#5A9248', ember: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_red;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const wallTaper = clamp(roleProfile.wallTaper, 0.88, 0.95, 0.92);
  const stackW = 1.18 * S;
  const stackD = 0.68 * S;
  const stackH = chimneyHeight * S;
  const plinthH = 0.16 * S;
  const plinthW = stackW + 0.34 * S;
  const plinthD = stackD + 0.34 * S;
  const flashingH = 0.10 * S;
  const stackBaseY = plinthH + flashingH - 0.028 * S;
  const stackTopY = stackBaseY + stackH;
  const topW = stackW * wallTaper;
  const topD = stackD * wallTaper;
  const beltY = stackBaseY + stackH * 0.56;
  const cleanoutY = stackBaseY + 0.38 * S;
  const plaqueY = beltY + 0.28 * S;
  const crownTopY = stackTopY + 0.28 * S;
  const flueH = 0.44 * S;
  const flueOffsetX = topW * 0.255;

  const L = strictLayout({
    S, wallTaper, stackW, stackD, stackH,
    plinthH, plinthW, plinthD, flashingH,
    stackBaseY, stackTopY, topW, topD,
    beltY, cleanoutY, plaqueY, crownTopY, flueH, flueOffsetX,
    hasRainCowls, hasSideFixtures
  });

  const evalTaperAtY = (y) => {
    const u = clamp((y - L.stackBaseY) / L.stackH, 0, 1, 0);
    return 1 - (1 - L.wallTaper) * u;
  };

  const matBrick = makeMat('mat_chimney_brick', 'stone_mineral', {
    color: pal.brick, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matQuoin = makeMat('mat_chimney_quoin', 'secondary_trim', {
    color: pal.quoin, roughness: 0.84, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matStone = makeMat('mat_chimney_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.82, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matTerracotta = makeMat('mat_chimney_terracotta', 'primary_surface', {
    color: pal.terracotta, roughness: 0.70, metalness: 0.03, microKind: 'stone'
  });
  const matLead = makeMat('mat_chimney_lead', 'secondary_trim', {
    color: pal.lead, roughness: 0.54, metalness: 0.42, hdrMetalness: 0.72, microKind: 'metal'
  });
  const matIron = makeMat('mat_chimney_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matBrass = makeMat('mat_chimney_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matMoss = makeMat('mat_chimney_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.86, metalness: 0.02
  });
  const matEmber = makeMat('mat_chimney_ember', 'emissive_core', {
    color: emberHex, roughness: 0.16, metalness: 0.08,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.16,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLanternGlass = makeMat('mat_chimney_lantern_glass', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_red;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_chimney_brick) matByName.mat_chimney_brick.color.set(p.brick);
    if (matByName.mat_chimney_quoin) matByName.mat_chimney_quoin.color.set(p.quoin);
    if (matByName.mat_chimney_stone) matByName.mat_chimney_stone.color.set(p.stone);
    if (matByName.mat_chimney_terracotta) matByName.mat_chimney_terracotta.color.set(p.terracotta);
    if (matByName.mat_chimney_lead) matByName.mat_chimney_lead.color.set(p.lead);
    if (matByName.mat_chimney_iron) matByName.mat_chimney_iron.color.set(p.iron);
    if (matByName.mat_chimney_brass) matByName.mat_chimney_brass.color.set(p.brass);
    if (matByName.mat_chimney_moss) matByName.mat_chimney_moss.color.set(p.moss);
    if (matByName.mat_chimney_ember) {
      matByName.mat_chimney_ember.color.set(eHex);
      setDayEmissive(matByName.mat_chimney_ember, eHex, 0.16);
      setNightEmissive(matByName.mat_chimney_ember, eHex, 1.55);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.042 * S, 2, 2.45));
  const plinthBase = markNamedPart(makeMesh('chimney_plinth_base', plinthGeo, matStone));
  plinthBase.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthGeo.dispose();

  const flashGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stackW + 0.22 * S, L.flashingH, L.stackD + 0.22 * S, 0.032 * S, 2, 2.5, 0.88));
  const flashingApron = markNamedPart(makeMesh('chimney_lead_flashing', flashGeo, matLead));
  flashingApron.position.set(0, L.plinthH + L.flashingH * 0.5 - 0.014 * S, 0);
  animGroup.add(flashingApron);
  flashGeo.dispose();

  const stackGeo = makeRoundedBox(L.stackW, L.stackH, L.stackD, 0.045 * S, 2, 2.45, L.wallTaper);
  const stackMesh = markNamedPart(makeMesh('chimney_brick_stack', stackGeo, matBrick));
  stackMesh.position.set(0, L.stackBaseY + L.stackH * 0.5, 0);
  animGroup.add(stackMesh);
  stackGeo.dispose();

  const beltScale = evalTaperAtY(L.beltY);
  const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stackW * beltScale + 0.11 * S, 0.105 * S, L.stackD * beltScale + 0.11 * S, 0.026 * S, 2, 2.5));
  const beltCourse = markNamedPart(makeMesh('chimney_belt_course', beltGeo, matStone));
  beltCourse.position.set(0, L.beltY, 0);
  animGroup.add(beltCourse);
  beltGeo.dispose();

  const quoinH = 0.135 * S;
  const quoinGeoLongX = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, quoinH, 0.13 * S, 0.020 * S, 1, 2.6));
  const quoinGeoLongZ = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, quoinH, 0.21 * S, 0.020 * S, 1, 2.6));
  const quoinFracs = [0.14, 0.30, 0.45, 0.72, 0.86];
  for (const [qi, frac] of quoinFracs.entries()) {
    const qy = L.stackBaseY + L.stackH * frac;
    const tq = evalTaperAtY(qy);
    const hw = L.stackW * 0.5 * tq;
    const hd = L.stackD * 0.5 * tq;
    const isLongX = qi % 2 === 0;
    const qGeo = isLongX ? quoinGeoLongX : quoinGeoLongZ;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const q = makeMesh(`chimney_quoin_${qi + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, qGeo, matQuoin);
        q.position.set(
          sx * (hw - (isLongX ? 0.072 : 0.032) * S),
          qy,
          sz * (hd - (isLongX ? 0.032 : 0.072) * S)
        );
        q.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.035);
        animGroup.add(q);
      }
    }
  }
  quoinGeoLongX.dispose();
  quoinGeoLongZ.dispose();

  const corbel1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.topW + 0.10 * S, 0.095 * S, L.topD + 0.10 * S, 0.024 * S, 2, 2.5));
  const corbel1 = makeMesh('chimney_corbel_tier_1', corbel1Geo, matQuoin);
  corbel1.position.set(0, L.stackTopY + 0.028 * S, 0);
  animGroup.add(corbel1);
  corbel1Geo.dispose();

  const corbel2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.topW + 0.20 * S, 0.10 * S, L.topD + 0.20 * S, 0.026 * S, 2, 2.5));
  const corbel2 = makeMesh('chimney_corbel_tier_2', corbel2Geo, matBrick);
  corbel2.position.set(0, L.stackTopY + 0.115 * S, 0);
  animGroup.add(corbel2);
  corbel2Geo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topW + 0.30 * S, 0.115 * S, L.topD + 0.30 * S, 0.032 * S, 2, 2.45));
  const crownSlab = markNamedPart(makeMesh('chimney_crown_slab', crownGeo, matStone));
  crownSlab.position.set(0, L.stackTopY + 0.215 * S, 0);
  animGroup.add(crownSlab);
  crownGeo.dispose();

  const mortarGeo = makeRoundedBox(L.topW + 0.14 * S, 0.048 * S, L.topD + 0.14 * S, 0.018 * S, 1, 2.5, 0.90);
  const mortarBed = makeMesh('chimney_crown_mortar', mortarGeo, matStone);
  mortarBed.position.set(0, L.crownTopY + 0.008 * S, 0);
  animGroup.add(mortarBed);
  mortarGeo.dispose();

  const rFlueBase = 0.168 * S;
  const rFlueWaist = 0.126 * S;
  const rFlueCollar = 0.156 * S;
  const rFlueInner = 0.098 * S;
  const potProfile = [
    [0, 0],
    [rFlueBase, 0],
    [rFlueBase * 1.02, 0.055 * S],
    [rFlueBase * 0.90, 0.095 * S],
    [rFlueWaist, L.flueH * 0.64],
    [rFlueCollar * 0.96, L.flueH * 0.78],
    [rFlueCollar, L.flueH * 0.86],
    [rFlueCollar * 0.94, L.flueH * 0.95],
    [rFlueCollar * 0.84, L.flueH],
    [rFlueInner, L.flueH],
    [rFlueInner * 0.90, L.flueH - 0.15 * S],
    [0, L.flueH - 0.15 * S]
  ];
  const fluePotGeo = makeLatheProfile(potProfile, 16, null, 38);
  const emberGeo = makeLatheProfile([
    [0, 0],
    [rFlueInner * 0.88, 0],
    [rFlueInner * 0.82, 0.022 * S],
    [0, 0.026 * S]
  ], 12);

  const cowlH = 0.125 * S;
  const rCowl = rFlueCollar * 1.18;
  const cowlGeo = L.hasRainCowls ? makeLatheProfile([
    [0, 0],
    [rCowl * 0.75, 0],
    [rCowl, 0.016 * S],
    [rCowl * 0.92, 0.042 * S],
    [rCowl * 0.56, 0.088 * S],
    [0.024 * S, cowlH],
    [0.030 * S, cowlH + 0.028 * S],
    [0.012 * S, cowlH + 0.058 * S],
    [0, cowlH + 0.066 * S]
  ], 16, null, 34) : null;

  const potBaseY = L.crownTopY + 0.014 * S;
  const cowlLiftY = potBaseY + L.flueH + 0.095 * S;

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const fx = sx * L.flueOffsetX;

    const pot = markNamedPart(makeMesh(`chimney_flue_pot_${tag}`, fluePotGeo, matTerracotta));
    pot.position.set(fx, potBaseY, 0);
    animGroup.add(pot);

    const ember = makeMesh(`chimney_flue_ember_${tag}`, emberGeo, matEmber, false);
    ember.position.set(fx, potBaseY + L.flueH - 0.145 * S, 0);
    animGroup.add(ember);

    if (L.hasRainCowls && cowlGeo) {
      const cowl = markNamedPart(makeMesh(`chimney_rain_cowl_${tag}`, cowlGeo, matIron));
      cowl.position.set(fx, cowlLiftY, 0);
      animGroup.add(cowl);

      const rLegBot = rFlueCollar * 0.78;
      const rLegTop = rCowl * 0.62;
      for (let li = 0; li < 3; li++) {
        const ang = (li * Math.PI * 2) / 3 + sideIdx * 0.4;
        const pA = [fx + Math.cos(ang) * rLegBot, potBaseY + L.flueH - 0.015 * S, Math.sin(ang) * rLegBot];
        const pB = [fx + Math.cos(ang) * rLegTop, cowlLiftY + 0.024 * S, Math.sin(ang) * rLegTop];
        makeStrutBetween(`cowl_strut_${tag}_${li + 1}`, pA, pB, 0.012 * S, matIron, {
          parent: animGroup, embed: 0.016 * S, radialSeg: 6
        });
      }
    }
  }
  fluePotGeo.dispose();
  emberGeo.dispose();
  if (cowlGeo) cowlGeo.dispose();

  const cleanoutWallZ = L.stackD * 0.5 * evalTaperAtY(L.cleanoutY - 0.20 * S);
  const cleanoutFrameGeo = makeRecessedPanel(0.38 * S, 0.40 * S, 0.10 * S, 0.044 * S, 0.052 * S, 0.010 * S);
  const cleanoutFrame = markNamedPart(makeMesh('chimney_cleanout_frame', cleanoutFrameGeo, matIron));
  cleanoutFrame.position.set(0, L.cleanoutY, cleanoutWallZ + 0.042 * S);
  animGroup.add(cleanoutFrame);
  cleanoutFrameGeo.dispose();

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.28 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const cleanoutDoor = makeMesh('chimney_cleanout_door', doorGeo, matIron);
  cleanoutDoor.position.set(0, L.cleanoutY, cleanoutWallZ + 0.068 * S);
  animGroup.add(cleanoutDoor);
  doorGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.095 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const cleanoutLatch = makeMesh('chimney_cleanout_latch', latchGeo, matBrass);
  cleanoutLatch.position.set(0.095 * S, L.cleanoutY, cleanoutWallZ + 0.090 * S);
  animGroup.add(cleanoutLatch);
  latchGeo.dispose();

  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const [ri, rx, ry] of [
    [1, -0.145, 0.145], [2, 0.145, 0.145], [3, -0.145, -0.145], [4, 0.145, -0.145]
  ]) {
    const rv = makeMesh(`cleanout_rivet_${ri}`, rivetGeo, matBrass);
    rv.position.set(rx * S, L.cleanoutY + ry * S, cleanoutWallZ + 0.090 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const plaqueWallZ = L.stackD * 0.5 * evalTaperAtY(L.plaqueY - 0.14 * S);
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.24 * S, 0.075 * S, 0.014 * S, 1, 2.6));
  const plaqueStone = markNamedPart(makeMesh('chimney_front_datestone', plaqueGeo, matStone));
  plaqueStone.position.set(0, L.plaqueY, plaqueWallZ + 0.024 * S);
  animGroup.add(plaqueStone);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_chimney_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#CFC6B6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E6458';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#8A7E6E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);
    ctx2d.fillStyle = '#3B342E';
    ctx2d.font = 'bold 84px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('1884', w * 0.5, h * 0.48, w - 96);
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.fillStyle = '#6B5C4E';
    ctx2d.fillText('DOUBLE FLUE', w * 0.5, h * 0.78, w - 96);
  }, { width: 512, height: 256, roughness: 0.72, metalness: 0.05 });

  mountSurfaceDecal('chimney_datestone_decal', plaqueStone, matPlaqueDecal, [0.40 * S, 0.19 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backAnchorY = L.beltY - 0.24 * S;
  const backWallZ = -(L.stackD * 0.5 * evalTaperAtY(backAnchorY));
  const starPts = [];
  for (let si = 0; si < 10; si++) {
    const a = (si * Math.PI) / 5 - Math.PI * 0.5;
    const rad = (si % 2 === 0 ? 0.095 : 0.042) * S;
    starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.028 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }));
  for (const [bi, sx] of [-1, 1].entries()) {
    const anchor = makeMesh(`chimney_back_anchor_${bi + 1}`, starGeo, matIron);
    anchor.position.set(sx * L.topW * 0.28, backAnchorY, backWallZ - 0.012 * S);
    animGroup.add(anchor);
  }
  starGeo.dispose();

  const backStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.18 * S, 0.06 * S, 0.014 * S, 1, 2.6));
  const backStone = makeMesh('chimney_back_inspection_stone', backStoneGeo, matStone);
  backStone.position.set(0, L.plaqueY, -(L.stackD * 0.5 * evalTaperAtY(L.plaqueY)) - 0.014 * S);
  animGroup.add(backStone);
  backStoneGeo.dispose();

  const mossGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.05, seed: 11 });
  const mossFront = makeMesh('chimney_base_moss_1', mossGeo, matMoss);
  mossFront.position.set(-L.stackW * 0.44, L.plinthH + 0.032 * S, L.stackD * 0.5 + 0.055 * S);
  animGroup.add(mossFront);
  const mossBack = makeMesh('chimney_base_moss_2', mossGeo, matMoss);
  mossBack.position.set(L.stackW * 0.42, L.plinthH + 0.028 * S, -(L.stackD * 0.5 + 0.055 * S));
  mossBack.scale.set(0.85, 0.82, 0.85);
  animGroup.add(mossBack);
  mossGeo.dispose();

  if (L.hasSideFixtures) {
    const rodX = -(L.stackW * 0.5 + 0.085 * S);
    const rodBotY = L.plinthH + 0.06 * S;
    const rodTopY = L.crownTopY + L.flueH + 0.22 * S;
    makeStrutBetween('chimney_lightning_rod', [rodX, rodBotY, -0.08 * S], [rodX, rodTopY, -0.08 * S], 0.016 * S, matBrass, {
      parent: animGroup, embed: 0.02 * S, radialSeg: 8
    });

    const finialGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0.02 * S], [0.022 * S, 0.07 * S], [0.032 * S, 0.11 * S], [0.008 * S, 0.22 * S], [0, 0.24 * S]
    ], 10);
    const finial = markNamedPart(makeMesh('chimney_lightning_finial', finialGeo, matBrass));
    finial.position.set(rodX, rodTopY - 0.015 * S, -0.08 * S);
    animGroup.add(finial);
    finialGeo.dispose();

    for (const [ci, frac] of [0.22, 0.56, 0.88].entries()) {
      const cy = L.stackBaseY + L.stackH * frac;
      const wallX = -(L.stackW * 0.5 * evalTaperAtY(cy));
      makeStrutBetween(`lightning_clamp_${ci + 1}`, [wallX + 0.025 * S, cy, -0.08 * S], [rodX, cy, -0.08 * S], 0.014 * S, matIron, {
        parent: animGroup, embed: 0.015 * S, radialSeg: 6
      });
    }

    const lantY = L.beltY + 0.16 * S;
    const rightWallX = L.stackW * 0.5 * evalTaperAtY(lantY);
    const lantX = rightWallX + 0.28 * S;
    const lantPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.26 * S, 0.14 * S, 0.008 * S, 1, 2.8));
    const lantPlate = makeMesh('chimney_lantern_wallplate', lantPlateGeo, matIron);
    lantPlate.position.set(rightWallX + 0.006 * S, lantY, 0.06 * S);
    animGroup.add(lantPlate);
    lantPlateGeo.dispose();

    makeStrutBetween('lantern_bracket_top', [rightWallX, lantY + 0.09 * S, 0.06 * S], [lantX + 0.02 * S, lantY + 0.09 * S, 0.06 * S], 0.015 * S, matIron, {
      parent: animGroup, embed: 0.018 * S, radialSeg: 6
    });
    makeStrutBetween('lantern_bracket_brace', [rightWallX, lantY - 0.08 * S, 0.06 * S], [lantX - 0.04 * S, lantY + 0.09 * S, 0.06 * S], 0.013 * S, matIron, {
      parent: animGroup, embed: 0.018 * S, radialSeg: 6
    });

    const lantTopY = lantY + 0.04 * S;
    const lantBotY = lantTopY - 0.24 * S;
    const rLantern = 0.082 * S;
    const lantCapGeo = makeLatheProfile([
      [0, 0], [rLantern * 1.12, 0], [rLantern * 0.72, 0.055 * S], [0.022 * S, 0.085 * S], [0, 0.095 * S]
    ], 10);
    const lantCap = markNamedPart(makeMesh('chimney_lantern_cap', lantCapGeo, matIron));
    lantCap.position.set(lantX, lantTopY - 0.04 * S, 0.06 * S);
    animGroup.add(lantCap);
    lantCapGeo.dispose();

    const lantBaseGeo = makeLatheProfile([
      [0, 0], [rLantern * 0.65, 0.012 * S], [rLantern * 1.05, 0.036 * S], [rLantern * 0.95, 0.052 * S], [0, 0.052 * S]
    ], 10);
    const lantBase = makeMesh('chimney_lantern_base', lantBaseGeo, matIron);
    lantBase.position.set(lantX, lantBotY, 0.06 * S);
    animGroup.add(lantBase);
    lantBaseGeo.dispose();

    const lantGlassGeo = makeLatheProfile([
      [0, 0], [rLantern * 0.78, 0], [rLantern * 0.88, 0.16 * S], [0, 0.16 * S]
    ], 12);
    const lantGlass = makeMesh('chimney_lantern_glass', lantGlassGeo, matLanternGlass, false);
    lantGlass.position.set(lantX, lantBotY + 0.044 * S, 0.06 * S);
    animGroup.add(lantGlass);
    lantGlassGeo.dispose();

    const lantCoreGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85 });
    const lantCore = makeMesh('chimney_lantern_core', lantCoreGeo, matEmber, false);
    lantCore.position.set(lantX, lantBotY + 0.125 * S, 0.06 * S);
    animGroup.add(lantCore);
    lantCoreGeo.dispose();

    for (let bi = 0; bi < 4; bi++) {
      const a = (bi * Math.PI) / 2 + Math.PI * 0.25;
      const gx = lantX + Math.cos(a) * rLantern * 0.94;
      const gz = 0.06 * S + Math.sin(a) * rLantern * 0.94;
      makeStrutBetween(`lantern_cage_bar_${bi + 1}`, [gx, lantBotY + 0.042 * S, gz], [gx, lantTopY - 0.035 * S, gz], 0.008 * S, matIron, {
        parent: animGroup, embed: 0.012 * S, radialSeg: 6
      });
    }
  }

  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addSocket('roof_mount', animGroup, [0, L.crownTopY + 0.032 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('flue_exhaust_1', animGroup, [L.flueOffsetX, potBaseY + L.flueH, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pipe_port']
  });
  addSocket('flue_exhaust_2', animGroup, [-L.flueOffsetX, potBaseY + L.flueH, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pipe_port']
  });

  addAutoCollider(plinthBase, { name: 'col_chimney_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(stackMesh, { name: 'col_chimney_stack', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(crownSlab, { name: 'col_chimney_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });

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