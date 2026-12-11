// Asset: hummingbird_feeder | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Top-fill blown-glass hummingbird feeder with sculpted flower ports, brass cage ribs, hinged solar crown cap, and optional ant moat + cedar perch ring.
export const meta = {
  id: 'hummingbird_feeder',
  name: 'Hummingbird Feeder',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'hangable_prop',
    'openable_container',
    'wildlife_feeder',
    'solar_night_glow',
    'customizable_colorway'
  ],
  sceneTags: ['garden', 'outdoor', 'bird', 'hummingbird', 'feeder', 'cozy', 'glass', 'nature'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top-fill neck opening for nectar refill stream or ambient VFX',
    top_stack: 'Top crown loop or hanging hook anchor for suspending from branches or pergolas',
    slot_1: 'Front-left flower perch point for visiting birds or small garden VFX',
    slot_2: 'Front-right flower perch point for visiting birds or small garden VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ruby_brass',
      options: ['ruby_brass', 'cobalt_copper', 'emerald_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bottleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.44,
      step: 0.02
    },
    portCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasAntMoat: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Ruby Brass Garden Feeder',
      values: { colorway: 'ruby_brass', accentColor: '', bottleHeight: 0.34, portCount: 4, hasAntMoat: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Cobalt Tabletop Feeder',
      values: { colorway: 'cobalt_copper', accentColor: '', bottleHeight: 0.24, portCount: 3, hasAntMoat: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Emerald Six-Port Feeder',
      values: { colorway: 'emerald_cedar', accentColor: '', bottleHeight: 0.44, portCount: 6, hasAntMoat: true, openAmount: 0.0, nightMode: false }
    },
    night_or_state: {
      label: 'Solar Glow Open-Fill Feeder',
      values: { colorway: 'ruby_brass', accentColor: '#FF9E2C', bottleHeight: 0.36, portCount: 5, hasAntMoat: true, openAmount: 0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Cobalt Porch Feeder',
      values: { colorway: 'cobalt_copper', accentColor: '#00E5FF', bottleHeight: 0.28, portCount: 5, hasAntMoat: false, openAmount: 0.35, nightMode: false }
    }
  },
  relatedAssets: [
    'shepherds_hook_garden_stand',
    'wooden_bluebird_house',
    'stone_garden_birdbath',
    'copper_watering_can'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ruby_brass', 'cobalt_copper', 'emerald_cedar'], 'ruby_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bottleHeight = clamp(options.bottleHeight, 0.24, 0.44, 0.34);
  const portCount = clampInt(options.portCount, 3, 6, 4);
  const hasAntMoat = options.hasAntMoat !== undefined ? Boolean(options.hasAntMoat) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bottleHeight, portCount, hasAntMoat, openAmount, nightMode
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
    ruby_brass: {
      basin: '#C93B4B',
      flower: '#E03E52',
      stamen: '#F4C430',
      metal: '#D4A24C',
      darkMetal: '#524432',
      wood: '#9C6B3F',
      glass: '#DCF4FF',
      nectar: '#D63D4C',
      water: '#6BC5E8',
      glow: '#FF9E2C'
    },
    cobalt_copper: {
      basin: '#2F6FD6',
      flower: '#E84A5F',
      stamen: '#FFD166',
      metal: '#C87A4B',
      darkMetal: '#4A362C',
      wood: '#856549',
      glass: '#D6EEFF',
      nectar: '#E27A3F',
      water: '#7AD4F0',
      glow: '#00E5FF'
    },
    emerald_cedar: {
      basin: '#3B8C5A',
      flower: '#D93B4E',
      stamen: '#F2C14E',
      metal: '#B5945B',
      darkMetal: '#3E3A32',
      wood: '#A67242',
      glass: '#E2F7EE',
      nectar: '#DC4C54',
      water: '#74D2C8',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ruby_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.018;
  const rFootRing = 0.088;
  const basinH = 0.072;
  const rBasinBot = 0.104;
  const rBasinTop = 0.132;
  const rCollar = 0.068;
  const bottleBotY = footH + basinH - 0.012;
  const bottleH = bottleHeight;
  const rBottleBase = 0.060;
  const rBottleBelly = 0.094;
  const rNeck = 0.044;
  const neckTopY = bottleBotY + bottleH;
  const collarTopY = neckTopY + 0.022;
  const capHingeY = collarTopY;
  const capHingeZ = -(rNeck + 0.009);
  const capDomeH = 0.056;
  const rPerchRing = rBasinTop + 0.036;
  const rPortOrbit = rBasinTop - 0.022;
  const moatStemH = 0.072;
  const moatCupH = 0.046;
  const hookRiseH = 0.092;

  const L = strictLayout({
    footH, rFootRing, basinH, rBasinBot, rBasinTop, rCollar,
    bottleBotY, bottleH, rBottleBase, rBottleBelly, rNeck,
    neckTopY, collarTopY, capHingeY, capHingeZ, capDomeH,
    rPerchRing, rPortOrbit, moatStemH, moatCupH, hookRiseH
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matBasin = makeMat('mat_feeder_basin', 'primary_surface', {
    color: pal.basin, roughness: 0.42, metalness: 0.04, weathering: 'subtle'
  });
  const matFlower = makeMat('mat_feeder_flower', 'cloth_accent', {
    color: pal.flower, roughness: 0.44, metalness: 0.03
  });
  const matStamen = makeMat('mat_feeder_stamen', 'secondary_trim', {
    color: pal.stamen, roughness: 0.46, metalness: 0.04
  });
  const matMetal = makeMat('mat_feeder_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matDarkMetal = makeMat('mat_feeder_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matWood = makeMat('mat_feeder_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matGlass = makeMat('mat_feeder_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 4
  });
  const matNectar = makeMat('mat_feeder_nectar', 'organic_skin', {
    color: pal.nectar,
    roughness: 0.14,
    metalness: 0.06,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.28 : 0.0,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.28,
    nightUseAccent: true
  });
  const matWater = makeMat('mat_feeder_moat_water', 'glass_clear', {
    color: pal.water, roughness: 0.12, metalness: 0.15
  });
  const matGem = makeMat('mat_feeder_gem', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ruby_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_feeder_basin) matByName.mat_feeder_basin.color.set(p.basin);
    if (matByName.mat_feeder_flower) matByName.mat_feeder_flower.color.set(p.flower);
    if (matByName.mat_feeder_stamen) matByName.mat_feeder_stamen.color.set(p.stamen);
    if (matByName.mat_feeder_metal) matByName.mat_feeder_metal.color.set(p.metal);
    if (matByName.mat_feeder_dark_metal) matByName.mat_feeder_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_feeder_wood) matByName.mat_feeder_wood.color.set(p.wood);
    if (matByName.mat_feeder_glass) matByName.mat_feeder_glass.color.set(p.glass);
    if (matByName.mat_feeder_moat_water) matByName.mat_feeder_moat_water.color.set(p.water);
    if (matByName.mat_feeder_nectar) {
      matByName.mat_feeder_nectar.color.set(p.nectar);
      setDayEmissive(matByName.mat_feeder_nectar, '#000000', 0.0);
      setNightEmissive(matByName.mat_feeder_nectar, gHex, 0.28);
    }
    if (matByName.mat_feeder_gem) {
      matByName.mat_feeder_gem.color.set(gHex);
      setDayEmissive(matByName.mat_feeder_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_feeder_gem, gHex, 1.45);
    }
  });

  const segLathe = lodSeg(24, 16);

  // 1. Grounded Feet + Sculpted Flared Saucer Basin
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.footH + 0.008, 0.036, 0.008, 2, smoothVal));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const foot = makeMesh(`feeder_foot_${i + 1}`, footGeo, matDarkMetal);
    foot.position.set(Math.sin(ang) * L.rFootRing, (L.footH + 0.008) * 0.5, Math.cos(ang) * L.rFootRing);
    foot.rotation.y = ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const basinPts = [
    [0, L.footH],
    [L.rBasinBot * 0.88, L.footH],
    [L.rBasinBot, L.footH + 0.010],
    [L.rBasinTop * 0.94, L.footH + L.basinH * 0.45],
    [L.rBasinTop + 0.006, L.footH + L.basinH * 0.78],
    [L.rBasinTop, L.footH + L.basinH],
    [L.rBasinTop * 0.86, L.footH + L.basinH + 0.005],
    [L.rCollar + 0.012, L.footH + L.basinH + 0.008],
    [0, L.footH + L.basinH + 0.008]
  ];
  const basinGeo = makeLatheProfile(basinPts, segLathe, null, 45);
  const basinMesh = markNamedPart(makeMesh('feeder_basin', basinGeo, matBasin));
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // 2. Lower Brass Locking Collar + Front Botanical Medallion Plaque + Decal
  const lowerCollarPts = [
    [0, L.bottleBotY - 0.006],
    [L.rCollar + 0.010, L.bottleBotY - 0.006],
    [L.rCollar + 0.012, L.bottleBotY + 0.010],
    [L.rCollar + 0.004, L.bottleBotY + 0.018],
    [L.rCollar, L.bottleBotY + 0.032],
    [L.rBottleBase + 0.003, L.bottleBotY + 0.038],
    [0, L.bottleBotY + 0.038]
  ];
  const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile(lowerCollarPts, segLathe, null, 38));
  const lowerCollar = markNamedPart(makeMesh('feeder_lower_collar', lowerCollarGeo, matMetal));
  animGroup.add(lowerCollar);
  lowerCollarGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.044, 0.018, 0.006, 2, smoothVal));
  const plaqueMesh = markNamedPart(makeMesh('feeder_front_plaque', plaqueGeo, matMetal));
  plaqueMesh.position.set(0, L.footH + L.basinH * 0.56, L.rBasinTop - 0.004);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_feeder_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8BE68';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F4D58D';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.38, 22, 11, -0.25, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NECTAR', w * 0.5, h * 0.74, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('feeder_front_crest', plaqueMesh, matCrestDecal, [0.056, 0.034], {
    face: '+z',
    surfaceOffset: 0.004,
    parent: animGroup
  });

  // Asymmetric botanical brass leaf accent on the left-front lower collar
  const leafPts = [
    [0, 0], [0.018, 0.014], [0.026, 0.036], [0.014, 0.058], [0, 0.068],
    [-0.014, 0.054], [-0.022, 0.030], [-0.012, 0.010]
  ];
  const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.008, 0.003, { axis: 'z', cornerRadius: 0.004, bevelSegments: 2 }));
  const leafMesh = markNamedPart(makeMesh('feeder_leaf_accent', leafGeo, matMetal));
  leafMesh.position.set(L.rCollar + 0.006, L.bottleBotY + 0.018, 0.018);
  leafMesh.rotation.set(0.22, 1.18, -0.34);
  animGroup.add(leafMesh);
  leafGeo.dispose();

  // 3. Sculpted Flower Feeding Ports around Saucer Deck
  const flowerPts = [];
  const petalN = 5;
  const fSamples = 40;
  for (let i = 0; i < fSamples; i++) {
    const a = (i / fSamples) * Math.PI * 2;
    const r = 0.0175 + 0.0095 * Math.pow(Math.abs(Math.cos(a * petalN * 0.5)), 0.75);
    flowerPts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  const flowerGeo = makeBeveledExtrude(flowerPts, 0.010, 0.0035, { axis: 'y', cornerRadius: 0.002, bevelSegments: 2 });
  const stamenGeo = makeLatheProfile([
    [0, -0.014],
    [0.007, -0.014],
    [0.009, 0.005],
    [0.011, 0.012],
    [0.0055, 0.014],
    [0.004, 0.006],
    [0, 0.006]
  ], lodSeg(12, 8), null, 35);

  const portAngles = [];
  for (let i = 0; i < portCount; i++) {
    const ang = (i / portCount) * Math.PI * 2 + (portCount % 2 === 0 ? Math.PI / portCount : 0);
    portAngles.push(ang);
    const px = Math.sin(ang) * L.rPortOrbit;
    const pz = Math.cos(ang) * L.rPortOrbit;
    const py = L.footH + L.basinH + 0.005;

    const flower = makeMesh(`feeder_flower_${i + 1}`, flowerGeo, matFlower);
    flower.position.set(px, py, pz);
    flower.rotation.y = ang;
    flower.rotation.x = 0.24;
    animGroup.add(flower);

    const stamen = makeMesh(`feeder_stamen_${i + 1}`, stamenGeo, matStamen);
    stamen.position.set(px + Math.sin(ang) * 0.002, py + 0.005, pz + Math.cos(ang) * 0.002);
    stamen.rotation.y = ang;
    stamen.rotation.x = 0.24;
    animGroup.add(stamen);
  }
  flowerGeo.dispose();
  stamenGeo.dispose();

  // 4. Blown-Glass Nectar Reservoir + Inner Opaque Glossy Nectar Liquid
  const evalBottleRadius = (u) => {
    if (u < 0.12) return L.rBottleBase + (L.rBottleBelly * 0.86 - L.rBottleBase) * (u / 0.12);
    if (u < 0.56) {
      const t = (u - 0.12) / 0.44;
      return L.rBottleBelly * (0.86 + 0.14 * Math.sin(t * Math.PI));
    }
    if (u < 0.86) {
      const t = (u - 0.56) / 0.30;
      const s = t * t * (3 - 2 * t);
      return L.rBottleBelly * 0.86 * (1 - s) + (L.rNeck + 0.006) * s;
    }
    const t = (u - 0.86) / 0.14;
    return (L.rNeck + 0.006) * (1 - t) + L.rNeck * t;
  };

  const glassPts = [[0, L.bottleBotY]];
  const bottleSteps = 18;
  for (let i = 0; i <= bottleSteps; i++) {
    const u = i / bottleSteps;
    glassPts.push([evalBottleRadius(u), L.bottleBotY + u * L.bottleH]);
  }
  glassPts.push([0, L.neckTopY]);
  const glassGeo = makeLatheProfile(glassPts, segLathe, null, 60);
  const glassMesh = markNamedPart(makeMesh('feeder_glass_bottle', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const nectarFillU = 0.66;
  const nectarPts = [[0, L.bottleBotY + 0.012]];
  const nectarSteps = 12;
  for (let i = 0; i <= nectarSteps; i++) {
    const u = 0.04 + (i / nectarSteps) * (nectarFillU - 0.04);
    nectarPts.push([evalBottleRadius(u) * 0.86, L.bottleBotY + u * L.bottleH]);
  }
  const nectarTopY = L.bottleBotY + nectarFillU * L.bottleH;
  nectarPts.push([evalBottleRadius(nectarFillU) * 0.52, nectarTopY - 0.005]);
  nectarPts.push([0, nectarTopY - 0.006]);
  const nectarGeo = makeLatheProfile(nectarPts, lodSeg(20, 14), null, 50);
  const nectarMesh = markNamedPart(makeMesh('feeder_nectar_core', nectarGeo, matNectar));
  animGroup.add(nectarMesh);
  nectarGeo.dispose();

  // 5. Four Sculpted Brass Cage Ribs Hugging the Glass Bottle
  const ribCount = 4;
  for (let i = 0; i < ribCount; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const pts = [];
    for (let s = 0; s <= 10; s++) {
      const u = s / 10;
      const r = evalBottleRadius(u) + 0.0055;
      pts.push([Math.sin(ang) * r, L.bottleBotY + 0.014 + u * (L.bottleH - 0.004), Math.cos(ang) * r]);
    }
    const ribGeo = makeTaperedTube(pts, 0.0052, lodSeg(14, 10), 6, { profile: 'd_trim', normalHint: [Math.sin(ang), 0, Math.cos(ang)] });
    const ribMesh = makeMesh(`feeder_cage_rib_${i + 1}`, ribGeo, matMetal);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // 6. Upper Brass Refill Neck Collar + Recessed Hollow Refill Mouth
  const upperCollarPts = [
    [0, L.neckTopY - 0.020],
    [L.rNeck + 0.010, L.neckTopY - 0.020],
    [L.rNeck + 0.013, L.neckTopY - 0.004],
    [L.rNeck + 0.011, L.collarTopY - 0.004],
    [L.rNeck + 0.008, L.collarTopY],
    [L.rNeck - 0.006, L.collarTopY],
    [L.rNeck - 0.008, L.neckTopY - 0.010],
    [0, L.neckTopY - 0.010]
  ];
  const upperCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile(upperCollarPts, segLathe, null, 35));
  const upperCollar = markNamedPart(makeMesh('feeder_upper_collar', upperCollarGeo, matMetal));
  animGroup.add(upperCollar);
  upperCollarGeo.dispose();

  const refillWellGeo = makeLatheProfile([
    [0, L.neckTopY - 0.012],
    [L.rNeck - 0.009, L.neckTopY - 0.012],
    [L.rNeck - 0.009, L.collarTopY - 0.006],
    [0, L.collarTopY - 0.006]
  ], lodSeg(16, 12));
  const refillWell = makeMesh('feeder_refill_well', refillWellGeo, matDarkMetal);
  animGroup.add(refillWell);
  refillWellGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.016, 0.018, 0.005, 1, 2.8));
  const hingeKnuckle = markNamedPart(makeMesh('feeder_hinge_knuckle', hingeKnuckleGeo, matDarkMetal));
  hingeKnuckle.position.set(0, L.capHingeY, L.capHingeZ);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  // 7. Optional Cedar Wrap-Around Perch Ring + Radial Brass Brackets (hasAntMoat)
  if (hasAntMoat) {
    const perchGeo = new THREE.TorusGeometry(L.rPerchRing, 0.0085, 10, lodSeg(28, 20));
    const perchMesh = markNamedPart(makeMesh('feeder_perch_ring', perchGeo, matWood));
    perchMesh.rotation.x = Math.PI * 0.5;
    perchMesh.position.set(0, L.footH + L.basinH * 0.72, 0);
    animGroup.add(perchMesh);
    perchGeo.dispose();

    for (let i = 0; i < portAngles.length; i++) {
      const ang = portAngles[i];
      const pA = [Math.sin(ang) * (L.rBasinTop - 0.014), L.footH + L.basinH * 0.64, Math.cos(ang) * (L.rBasinTop - 0.014)];
      const pB = [Math.sin(ang) * L.rPerchRing, L.footH + L.basinH * 0.72, Math.cos(ang) * L.rPerchRing];
      makeStrutBetween(`feeder_perch_strut_${i + 1}`, pA, pB, 0.0052, matMetal, { embed: 0.008, parent: animGroup });
    }
  }

  // 8. Hinged Top-Fill Brass Crown Cap + Solar Finial + Optional Ant Moat & Hanging Hook
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.capHingeY, L.capHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });
  const capCenterZ = -L.capHingeZ;

  const capPts = [
    [0, -0.004],
    [L.rNeck + 0.014, -0.004],
    [L.rNeck + 0.016, 0.010],
    [L.rNeck + 0.004, 0.028],
    [L.rNeck * 0.56, L.capDomeH - 0.008],
    [0.016, L.capDomeH],
    [0, L.capDomeH]
  ];
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile(capPts, segLathe, null, 40));
  const capMesh = markNamedPart(makeMesh('feeder_top_cap', capGeo, matMetal));
  capMesh.position.set(0, 0, capCenterZ);
  lidOffset.add(capMesh);
  capGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.022, 0.016, 0.005, 1, 2.8));
  const latchMesh = makeMesh('feeder_cap_latch', latchGeo, matDarkMetal);
  latchMesh.position.set(0, 0.002, capCenterZ + L.rNeck + 0.014);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.020, 0], [0.022, 0.010], [0.014, 0.016], [0, 0.016]
  ], lodSeg(14, 10), null, 35));
  const bezelMesh = makeMesh('feeder_solar_bezel', bezelGeo, matDarkMetal);
  bezelMesh.position.set(0, L.capDomeH - 0.004, capCenterZ);
  lidOffset.add(bezelMesh);
  bezelGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017, 0)));
  const gemMesh = markNamedPart(makeMesh('feeder_solar_gem', gemGeo, matGem, false));
  gemMesh.position.set(0, L.capDomeH + 0.016, capCenterZ);
  lidOffset.add(gemMesh);
  gemGeo.dispose();

  let topSocketY = L.capDomeH + 0.042;
  if (hasAntMoat) {
    const moatBaseY = L.capDomeH + L.moatStemH;
    makeStrutBetween('feeder_moat_stem', [0, L.capDomeH + 0.020, capCenterZ], [0, moatBaseY + 0.008, capCenterZ], 0.006, matMetal, {
      embed: 0.010, parent: lidOffset
    });

    const moatPts = [
      [0, moatBaseY],
      [0.022, moatBaseY + 0.004],
      [0.036, moatBaseY + L.moatCupH * 0.52],
      [0.042, moatBaseY + L.moatCupH],
      [0.035, moatBaseY + L.moatCupH],
      [0.028, moatBaseY + L.moatCupH * 0.32],
      [0, moatBaseY + L.moatCupH * 0.25]
    ];
    const moatGeo = bakeConvexEdgeHighlight(makeLatheProfile(moatPts, lodSeg(18, 12), null, 38));
    const moatMesh = markNamedPart(makeMesh('feeder_ant_moat', moatGeo, matMetal));
    moatMesh.position.set(0, 0, capCenterZ);
    lidOffset.add(moatMesh);
    moatGeo.dispose();

    const moatWaterGeo = makeLatheProfile([
      [0, moatBaseY + L.moatCupH * 0.68],
      [0.033, moatBaseY + L.moatCupH * 0.68],
      [0.033, moatBaseY + L.moatCupH * 0.78],
      [0, moatBaseY + L.moatCupH * 0.78]
    ], lodSeg(16, 10));
    const moatWater = makeMesh('feeder_moat_water', moatWaterGeo, matWater, false);
    moatWater.position.set(0, 0, capCenterZ);
    lidOffset.add(moatWater);
    moatWaterGeo.dispose();

    const hookBaseY = moatBaseY + L.moatCupH * 0.50;
    const hookPts = [
      [0, hookBaseY, capCenterZ],
      [0, hookBaseY + L.hookRiseH * 0.45, capCenterZ],
      [0.018, hookBaseY + L.hookRiseH * 0.78, capCenterZ],
      [0.008, hookBaseY + L.hookRiseH, capCenterZ],
      [-0.018, hookBaseY + L.hookRiseH * 0.96, capCenterZ],
      [-0.024, hookBaseY + L.hookRiseH * 0.70, capCenterZ]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.0058, lodSeg(16, 10), 8);
    const hookMesh = markNamedPart(makeMesh('feeder_hang_hook', hookGeo, matMetal));
    lidOffset.add(hookMesh);
    hookGeo.dispose();

    topSocketY = hookBaseY + L.hookRiseH;
  } else {
    const loopGeo = new THREE.TorusGeometry(0.022, 0.0055, 8, 16);
    const loopMesh = markNamedPart(makeMesh('feeder_crown_loop', loopGeo, matMetal));
    loopMesh.position.set(0, L.capDomeH + 0.036, capCenterZ);
    lidOffset.add(loopMesh);
    loopGeo.dispose();
    topSocketY = L.capDomeH + 0.058;
  }

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.collarTopY - 0.004, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, topSocketY, capCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  const slotRadius = hasAntMoat ? L.rPerchRing : L.rPortOrbit;
  const slotY = hasAntMoat ? L.footH + L.basinH * 0.72 + 0.010 : L.footH + L.basinH + 0.018;
  addSocket('slot_1', animGroup, [slotRadius * 0.707, slotY, slotRadius * 0.707], [0, Math.PI * 0.25, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-slotRadius * 0.707, slotY, slotRadius * 0.707], [0, -Math.PI * 0.25, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_feeder_body',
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