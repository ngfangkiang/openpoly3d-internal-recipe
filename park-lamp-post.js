// Asset: park_lamp_post | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Victorian Park Lamp Post — Single/Double Lanterns, Optional Hanging Flower Basket, Day/Night Emissive

export const meta = {
  id: 'park_lamp_post',
  name: 'Victorian Park Lamp Post',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['park', 'lamp', 'streetlamp', 'lantern', 'lighting', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground-level front anchor facing +Z for nearby park signs or planters',
    top_stack: 'Crown finial anchor for birds, holiday garlands, or status VFX',
    slot_1: 'Primary lantern core anchor for runtime point light or glow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_green',
      options: ['heritage_green', 'wrought_iron', 'antique_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.4,
      max: 4.0,
      step: 0.2
    },
    lanternCount: {
      type: 'select',
      group: 'structure',
      default: 'single',
      options: ['single', 'double']
    },
    hasFlowerBasket: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Heritage Park Lamp',
      values: {
        colorway: 'heritage_green',
        accentColor: '',
        postHeight: 3.2,
        lanternCount: 'single',
        hasFlowerBasket: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Path Lantern',
      values: {
        colorway: 'wrought_iron',
        accentColor: '',
        postHeight: 2.4,
        lanternCount: 'single',
        hasFlowerBasket: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Boulevard Double',
      values: {
        colorway: 'antique_brass',
        accentColor: '',
        postHeight: 4.0,
        lanternCount: 'double',
        hasFlowerBasket: true,
        nightMode: false,
        scale: 1.2
      }
    },
    night_or_state: {
      label: 'Moonlit Promenade Lamp',
      values: {
        colorway: 'wrought_iron',
        accentColor: '#FF9E2C',
        postHeight: 3.4,
        lanternCount: 'double',
        hasFlowerBasket: false,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Botanical Garden Double',
      values: {
        colorway: 'heritage_green',
        accentColor: '#00E5FF',
        postHeight: 3.0,
        lanternCount: 'double',
        hasFlowerBasket: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'park_wooden_bench',
    'cast_iron_trash_bin',
    'park_wayfinding_signpost',
    'stone_garden_bollard_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_green', 'wrought_iron', 'antique_brass'], 'heritage_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.4, 4.0, 3.2);
  const lanternCount = pick(options.lanternCount, ['single', 'double'], 'single');
  const hasFlowerBasket = options.hasFlowerBasket !== undefined ? Boolean(options.hasFlowerBasket) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, lanternCount, hasFlowerBasket, nightMode, scale: scaleVal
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
    heritage_green: {
      body: '#2B4A3E',
      trim: '#D4A24C',
      iron: '#323A42',
      stone: '#7A828E',
      glow: '#FF9E2C',
      planter: '#8F5838',
      foliage: '#3D8C46',
      flowerA: '#E85A71',
      flowerB: '#FFD166'
    },
    wrought_iron: {
      body: '#353C46',
      trim: '#A6B2C0',
      iron: '#252A32',
      stone: '#6D747E',
      glow: '#FFB347',
      planter: '#7D4E34',
      foliage: '#357A42',
      flowerA: '#FF758F',
      flowerB: '#FFF0B8'
    },
    antique_brass: {
      body: '#5C4A32',
      trim: '#E4B653',
      iron: '#3E352B',
      stone: '#8D8477',
      glow: '#FF9E2C',
      planter: '#9C5E3A',
      foliage: '#4A8F44',
      flowerA: '#F26457',
      flowerB: '#FFE066'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = postHeight * S;
  const plinthH = 0.14 * S;
  const rPlinth = 0.28 * S;
  const pedH = 0.62 * S;
  const rPedBot = 0.21 * S;
  const rPedTop = 0.105 * S;
  const lanternH = 0.52 * S;
  const capH = 0.16 * S;
  const colBotY = plinthH + pedH - 0.02 * S;
  const colTopY = Math.max(colBotY + 0.9 * S, totalH - lanternH - capH);
  const rColBot = 0.088 * S;
  const rColTop = 0.056 * S;
  const rLanternBot = 0.115 * S;
  const rLanternTop = 0.175 * S;
  const rBulb = 0.052 * S;
  const armSpanX = 0.44 * S;
  const armLiftY = 0.16 * S;
  const basketY = colBotY + (colTopY - colBotY) * 0.56;
  const rBasket = 0.145 * S;
  const isDouble = lanternCount === 'double';

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, pedH, rPedBot, rPedTop,
    lanternH, capH, colBotY, colTopY, rColBot, rColTop,
    rLanternBot, rLanternTop, rBulb, armSpanX, armLiftY,
    basketY, rBasket, isDouble
  });

  const matBody = makeMat('mat_lamp_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.42,
    metalness: 0.46,
    hdrMetalness: 0.82,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_lamp_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_lamp_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matStone = makeMat('mat_lamp_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#D4F0FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 6
  });
  const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 2.15 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 2.15,
    nightUseAccent: true
  });
  const matPlanter = makeMat('mat_lamp_planter', 'wood_natural', {
    color: pal.planter,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matFoliage = makeMat('mat_lamp_foliage', 'cloth_accent', {
    color: pal.foliage,
    roughness: 0.76,
    metalness: 0.02
  });
  const matFlowerA = makeMat('mat_lamp_flower_a', 'cloth_accent', {
    color: pal.flowerA,
    roughness: 0.56,
    metalness: 0.02
  });
  const matFlowerB = makeMat('mat_lamp_flower_b', 'cloth_accent', {
    color: pal.flowerB,
    roughness: 0.56,
    metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_green;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_body) matByName.mat_lamp_body.color.set(p.body);
    if (matByName.mat_lamp_trim) matByName.mat_lamp_trim.color.set(p.trim);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_stone) matByName.mat_lamp_stone.color.set(p.stone);
    if (matByName.mat_lamp_planter) matByName.mat_lamp_planter.color.set(p.planter);
    if (matByName.mat_lamp_foliage) matByName.mat_lamp_foliage.color.set(p.foliage);
    if (matByName.mat_lamp_flower_a) matByName.mat_lamp_flower_a.color.set(p.flowerA);
    if (matByName.mat_lamp_flower_b) matByName.mat_lamp_flower_b.color.set(p.flowerB);
    if (matByName.mat_lamp_bulb) {
      matByName.mat_lamp_bulb.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_bulb, gHex, 0.22);
      setNightEmissive(matByName.mat_lamp_bulb, gHex, 2.15);
    }
  });

  // 1. Octagonal Stone Plinth & Sculpted Cast-Iron Pedestal
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.72],
    [L.rPlinth * 0.88, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('lamp_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedBaseY = L.plinthH - 0.014 * S;
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPedBot * 1.08, 0],
    [L.rPedBot * 1.08, 0.055 * S],
    [L.rPedBot * 0.92, 0.10 * S],
    [L.rPedBot * 0.86, 0.14 * S],
    [L.rPedBot * 0.76, L.pedH * 0.62],
    [L.rPedTop * 1.28, L.pedH * 0.74],
    [L.rPedTop * 1.38, L.pedH * 0.82],
    [L.rPedTop * 1.06, L.pedH * 0.90],
    [L.rPedTop, L.pedH],
    [0, L.pedH]
  ], lodSeg(12, 8)));
  const pedMesh = markNamedPart(makeMesh('lamp_pedestal_base', pedGeo, matBody));
  pedMesh.position.set(0, pedBaseY, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  // Anchor bolts around pedestal flange
  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.018 * S],
    [0.016 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 6));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const bolt = makeMesh(`lamp_anchor_bolt_${i + 1}`, boltGeo, matTrim);
    bolt.position.set(Math.cos(ang) * L.rPedBot * 0.96, L.plinthH + 0.032 * S, Math.sin(ang) * L.rPedBot * 0.96);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // Front inspection hatch & heritage plaque decal (+Z)
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.22 * S, 0.032 * S, 0.010 * S, 2, 2.5));
  const hatchMesh = markNamedPart(makeMesh('lamp_pedestal_hatch', hatchGeo, matIron));
  hatchMesh.position.set(0, pedBaseY + L.pedH * 0.40, L.rPedBot * 0.76);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const matPlaque = makeCanvasDecal('mat_lamp_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24302A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2D078';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PARK DEPT', w * 0.5, h * 0.36, w - 36);
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('NO. 04', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 192, roughness: 0.36, metalness: 0.28 });
  mountSurfaceDecal('lamp_plaque_decal', hatchMesh, matPlaque, [0.088 * S, 0.145 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear electrical junction box & conduit (-Z back-3/4 detail)
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.14 * S, 0.048 * S, 0.010 * S, 2, 2.5));
  const jboxMesh = markNamedPart(makeMesh('lamp_rear_junction_box', jboxGeo, matIron));
  jboxMesh.position.set(0, pedBaseY + L.pedH * 0.36, -(L.rPedBot * 0.78));
  animGroup.add(jboxMesh);
  jboxGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [0, pedBaseY + L.pedH * 0.28, -(L.rPedBot * 0.80)],
    [0, pedBaseY + 0.08 * S, -(L.rPedBot * 0.90)],
    [0, L.plinthH * 0.5, -(L.rPedBot * 0.90)]
  ], 0.014 * S, 8, 8);
  const conduitMesh = makeMesh('lamp_rear_conduit', conduitGeo, matTrim);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 2. Main Fluted Column, Mid Brass Band, Capital & Ladder Rest
  const colLen = L.colTopY - L.colBotY;
  const colGeo = makeLatheProfile([
    [0, 0],
    [L.rColBot, 0],
    [L.rColBot * 0.96, colLen * 0.12],
    [L.rColTop * 1.18, colLen * 0.52],
    [L.rColTop, colLen],
    [0, colLen]
  ], lodSeg(12, 8));
  const colMesh = markNamedPart(makeMesh('lamp_main_column', colGeo, matBody));
  colMesh.position.set(0, L.colBotY, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const bandY = L.colBotY + colLen * 0.48;
  const rBand = (L.rColBot + L.rColTop) * 0.52;
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rBand * 1.12, 0],
    [rBand * 1.24, 0.032 * S],
    [rBand * 1.24, 0.072 * S],
    [rBand * 1.12, 0.104 * S],
    [0, 0.104 * S]
  ], lodSeg(12, 8)));
  const bandMesh = markNamedPart(makeMesh('lamp_mid_band', bandGeo, matTrim));
  bandMesh.position.set(0, bandY, 0);
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rColTop * 1.12, 0],
    [L.rColTop * 1.48, L.capH * 0.35],
    [L.rColTop * 1.88, L.capH * 0.72],
    [L.rColTop * 1.62, L.capH],
    [0, L.capH]
  ], lodSeg(12, 8)));
  const capMesh = markNamedPart(makeMesh('lamp_capital', capGeo, matBody));
  capMesh.position.set(0, L.colTopY - 0.015 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  // Victorian ladder rest crossbar
  const ladderY = L.colTopY - 0.12 * S;
  const ladderHalfW = 0.24 * S;
  const ladderGeo = makeTaperedTube([
    [-ladderHalfW, ladderY, 0],
    [0, ladderY, 0],
    [ladderHalfW, ladderY, 0]
  ], 0.018 * S, 6, 8);
  const ladderBar = markNamedPart(makeMesh('lamp_ladder_bar', ladderGeo, matIron));
  animGroup.add(ladderBar);
  ladderGeo.dispose();

  const finBallGeo = makeLatheProfile([
    [0, -0.028 * S],
    [0.026 * S, -0.014 * S],
    [0.032 * S, 0],
    [0.024 * S, 0.018 * S],
    [0, 0.032 * S]
  ], 8);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const fin = makeMesh(`lamp_ladder_finial_${sideTag}`, finBallGeo, matTrim);
    fin.position.set(sx * (ladderHalfW + 0.012 * S), ladderY, 0);
    fin.rotation.z = sx * -Math.PI * 0.5;
    animGroup.add(fin);
  }
  finBallGeo.dispose();

  // 3. Sculpted Hexagonal Lantern Head Builder
  function buildLanternHead(prefix, parentNode, posXYZ) {
    const grp = makeGroup(`${prefix}_group`);
    grp.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
    parentNode.add(grp);

    const cupH = 0.095 * S;
    const glassH = 0.26 * S;
    const roofH = 0.145 * S;

    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rColTop * 1.15, 0],
      [L.rLanternBot * 0.78, cupH * 0.45],
      [L.rLanternBot * 1.08, cupH],
      [0, cupH]
    ], 6));
    const cupMesh = markNamedPart(makeMesh(`${prefix}_cup`, cupGeo, matBody));
    grp.add(cupMesh);
    cupGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, 0],
      [L.rLanternBot * 0.94, 0],
      [L.rLanternTop * 0.94, glassH],
      [0, glassH]
    ], 6);
    const glassMesh = markNamedPart(makeMesh(`${prefix}_glass`, glassGeo, matGlass, false));
    glassMesh.position.set(0, cupH - 0.008 * S, 0);
    grp.add(glassMesh);
    glassGeo.dispose();

    // 6 external corner frame ribs + upper collar rim
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const pA = [
        Math.cos(ang) * (L.rLanternBot * 1.02),
        cupH - 0.006 * S,
        Math.sin(ang) * (L.rLanternBot * 1.02)
      ];
      const pB = [
        Math.cos(ang) * (L.rLanternTop * 1.03),
        cupH + glassH + 0.006 * S,
        Math.sin(ang) * (L.rLanternTop * 1.03)
      ];
      makeStrutBetween(`${prefix}_rib_${i + 1}`, pA, pB, 0.011 * S, matIron, {
        embed: 0.012 * S,
        radialSeg: 6,
        parent: grp
      });
    }

    // Inner brass bulb socket & glowing Edison bulb core
    const sockGeo = makeLatheProfile([
      [0, 0],
      [0.032 * S, 0],
      [0.026 * S, 0.055 * S],
      [0, 0.055 * S]
    ], 8);
    const sockMesh = makeMesh(`${prefix}_socket`, sockGeo, matTrim);
    sockMesh.position.set(0, cupH - 0.005 * S, 0);
    grp.add(sockMesh);
    sockGeo.dispose();

    const bulbGeo = makeLatheProfile([
      [0, 0],
      [L.rBulb * 0.45, 0.01 * S],
      [L.rBulb * 0.95, 0.065 * S],
      [L.rBulb, 0.105 * S],
      [L.rBulb * 0.65, 0.145 * S],
      [0, 0.16 * S]
    ], 10);
    const bulbMesh = markNamedPart(makeMesh(`${prefix}_bulb`, bulbGeo, matBulb, false));
    bulbMesh.position.set(0, cupH + 0.042 * S, 0);
    grp.add(bulbMesh);
    bulbGeo.dispose();

    // Tiered hexagonal roof cap + spire finial
    const roofY = cupH + glassH - 0.010 * S;
    const roofGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [L.rLanternTop * 1.18, 0],
      [L.rLanternTop * 1.12, 0.024 * S],
      [L.rLanternTop * 0.72, roofH * 0.48],
      [L.rLanternTop * 0.48, roofH * 0.78],
      [L.rLanternTop * 0.24, roofH],
      [0, roofH]
    ], 6)));
    const roofMesh = markNamedPart(makeMesh(`${prefix}_roof`, roofGeo, matBody));
    roofMesh.position.set(0, roofY, 0);
    grp.add(roofMesh);
    roofGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.020 * S, 0.028 * S],
      [0.034 * S, 0.056 * S],
      [0.012 * S, 0.095 * S],
      [0, 0.125 * S]
    ], 8));
    const finialMesh = makeMesh(`${prefix}_finial`, finialGeo, matTrim);
    finialMesh.position.set(0, roofY + roofH - 0.008 * S, 0);
    grp.add(finialMesh);
    finialGeo.dispose();

    return {
      group: grp,
      bulbWorldPos: [posXYZ[0], posXYZ[1] + cupH + 0.11 * S, posXYZ[2]],
      topWorldPos: [posXYZ[0], posXYZ[1] + roofY + roofH + 0.115 * S, posXYZ[2]]
    };
  }

  let crownTopPos = [0, L.colTopY + L.capH, 0];
  let primaryBulbPos = [0, L.colTopY + L.capH + 0.20 * S, 0];

  if (!L.isDouble) {
    const res = buildLanternHead('lantern_c', animGroup, [0, L.colTopY + L.capH - 0.018 * S, 0]);
    crownTopPos = res.topWorldPos;
    primaryBulbPos = res.bulbWorldPos;
  } else {
    // Central decorative finial atop main column
    const centerCapY = L.colTopY + L.capH - 0.015 * S;
    const centerFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rColTop * 1.45, 0],
      [L.rColTop * 0.95, 0.08 * S],
      [L.rColTop * 1.25, 0.14 * S],
      [0.022 * S, 0.24 * S],
      [0, 0.30 * S]
    ], 8));
    const centerFinial = markNamedPart(makeMesh('lamp_center_finial', centerFinialGeo, matTrim));
    centerFinial.position.set(0, centerCapY, 0);
    animGroup.add(centerFinial);
    centerFinialGeo.dispose();
    crownTopPos = [0, centerCapY + 0.29 * S, 0];

    // Twin S-curved scrollwork arms + twin lanterns
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const armBaseY = L.colTopY + 0.04 * S;
      const armEndY = L.colTopY + L.armLiftY;
      const armGeo = makeTaperedTube([
        [sx * 0.02 * S, armBaseY, 0],
        [sx * L.armSpanX * 0.38, armBaseY - 0.04 * S, 0],
        [sx * L.armSpanX * 0.78, armBaseY + 0.04 * S, 0],
        [sx * L.armSpanX, armEndY, 0]
      ], [0.032 * S, 0.028 * S, 0.025 * S, 0.028 * S], 12, 8);
      const armMesh = markNamedPart(makeMesh(`lamp_arm_${sideTag}`, armGeo, matIron));
      animGroup.add(armMesh);
      armGeo.dispose();

      // Lower ornamental scroll volute bracing the arm
      const scrollGeo = makeTaperedTube([
        [sx * (L.rColTop * 0.85), L.colTopY - 0.24 * S, 0],
        [sx * L.armSpanX * 0.32, L.colTopY - 0.14 * S, 0],
        [sx * L.armSpanX * 0.56, armBaseY - 0.01 * S, 0]
      ], 0.014 * S, 10, 6);
      const scrollMesh = makeMesh(`lamp_arm_scroll_${sideTag}`, scrollGeo, matTrim);
      animGroup.add(scrollMesh);
      scrollGeo.dispose();

      const res = buildLanternHead(`lantern_${sideTag}`, animGroup, [sx * L.armSpanX, armEndY - 0.012 * S, 0]);
      if (sideTag === 'l') primaryBulbPos = res.bulbWorldPos;
    }
  }

  // 4. Optional Asymmetric Hanging Flower Basket (+X)
  if (hasFlowerBasket) {
    const hookX = L.rColBot + 0.26 * S;
    const hookY = L.basketY + 0.16 * S;

    const brkCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rColBot * 1.08, 0],
      [L.rColBot * 1.12, 0.065 * S],
      [L.rColBot * 1.08, 0.08 * S],
      [0, 0.08 * S]
    ], 10));
    const brkCollar = makeMesh('basket_bracket_collar', brkCollarGeo, matIron);
    brkCollar.position.set(0, L.basketY + 0.10 * S, 0);
    animGroup.add(brkCollar);
    brkCollarGeo.dispose();

    const brkArmGeo = makeTaperedTube([
      [0.02 * S, hookY, 0],
      [hookX * 0.55, hookY + 0.025 * S, 0],
      [hookX, hookY, 0],
      [hookX + 0.02 * S, hookY - 0.032 * S, 0]
    ], 0.015 * S, 10, 6);
    const brkArm = markNamedPart(makeMesh('basket_bracket_arm', brkArmGeo, matIron));
    animGroup.add(brkArm);
    brkArmGeo.dispose();

    makeStrutBetween(
      'basket_bracket_brace',
      [L.rColTop * 0.9, L.basketY - 0.04 * S, 0],
      [hookX * 0.72, hookY + 0.005 * S, 0],
      0.011 * S,
      matIron,
      { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );

    const basketRimY = hookY - 0.22 * S;
    const basketBotY = basketRimY - 0.15 * S;

    // 3 suspension chains bridging bracket hook to basket rim
    for (let c = 0; c < 3; c++) {
      const ang = (c / 3) * Math.PI * 2 + 0.35;
      makeStrutBetween(
        `basket_chain_${c + 1}`,
        [hookX, hookY - 0.015 * S, 0],
        [hookX + Math.cos(ang) * (L.rBasket * 0.92), basketRimY - 0.005 * S, Math.sin(ang) * (L.rBasket * 0.92)],
        0.0055 * S,
        matTrim,
        { embed: 0.008 * S, radialSeg: 5, parent: animGroup }
      );
    }

    const bowlGeo = makeLatheProfile([
      [0, 0],
      [L.rBasket * 0.42, 0.012 * S],
      [L.rBasket * 0.84, 0.075 * S],
      [L.rBasket, 0.135 * S],
      [L.rBasket * 1.05, 0.155 * S],
      [0, 0.155 * S]
    ], 10);
    const bowlMesh = markNamedPart(makeMesh('flower_basket_bowl', bowlGeo, matPlanter));
    bowlMesh.position.set(hookX, basketBotY, 0);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    // Lush foliage mounds + stylized flower clusters
    const folGeo = makeSmoothBlob(L.rBasket * 0.64, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.08, seed: 11
    });
    for (const [fi, fx, fy, fz, fs] of [
      [1, 0, 0.028, 0, 1.05],
      [2, -0.065, 0.015, 0.055, 0.74],
      [3, 0.068, 0.018, -0.048, 0.78]
    ]) {
      const fol = makeMesh(`basket_foliage_${fi}`, folGeo, matFoliage);
      fol.position.set(hookX + fx * S, basketRimY + fy * S, fz * S);
      fol.scale.set(fs, fs, fs);
      animGroup.add(fol);
    }
    folGeo.dispose();

    const bloomGeo = makeSmoothBlob(0.036 * S, {
      wSeg: 8, hSeg: 6, amp: 0.18, freq: 4.0, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 19
    });
    const blooms = [
      [1, -0.06, 0.075, 0.05, matFlowerA],
      [2, 0.065, 0.082, 0.04, matFlowerB],
      [3, 0.01, 0.095, -0.045, matFlowerA],
      [4, -0.04, 0.065, -0.06, matFlowerB],
      [5, 0.085, 0.052, -0.015, matFlowerA]
    ];
    for (const [bi, bx, by, bz, bMat] of blooms) {
      const bloom = makeMesh(`basket_flower_${bi}`, bloomGeo, bMat);
      bloom.position.set(hookX + bx * S, basketRimY + by * S, bz * S);
      animGroup.add(bloom);
    }
    bloomGeo.dispose();

    // Trailing decorative vine tendrils
    const vineGeo = makeTaperedTube([
      [hookX + 0.07 * S, basketRimY + 0.01 * S, 0.08 * S],
      [hookX + 0.11 * S, basketRimY - 0.07 * S, 0.12 * S],
      [hookX + 0.09 * S, basketRimY - 0.17 * S, 0.10 * S]
    ], [0.018 * S, 0.014 * S, 0.008 * S], 8, 6);
    const vine = makeMesh('basket_trailing_vine', vineGeo, matFoliage);
    animGroup.add(vine);
    vineGeo.dispose();
  }

  // 5. Sockets & Analytical Collider
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.05 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, crownTopPos, [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, primaryBulbPos, [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_lamp_post',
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