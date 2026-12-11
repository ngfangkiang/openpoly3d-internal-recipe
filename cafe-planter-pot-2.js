// Asset: cafe_planter_pot | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan cafe floor planter with glazed ceramic pot, optional mid-century stand, sculpted broad-leaf foliage, and warm fairy lights.

export const meta = {
  id: 'cafe_planter_pot',
  name: 'Cafe Planter Pot',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interior_decor', 'ambient_lighting', 'customizable_colorway'],
  sceneTags: ['cafe', 'planter', 'pot', 'plant', 'interior', 'cozy', 'artisan', 'foliage', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front soil bed anchor for mini cafe table number, figurine, or garden marker',
    slot_2: 'Upper ceramic rim anchor for hanging charm or subtle ambient status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_oak',
      options: ['terracotta_oak', 'sage_ceramic', 'espresso_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    hasWoodStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFairyLights: {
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
      label: 'Terracotta Cafe Planter',
      values: { colorway: 'terracotta_oak', accentColor: '', potRadius: 0.24, hasWoodStand: true, hasFairyLights: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Tabletop Pot',
      values: { colorway: 'sage_ceramic', accentColor: '', potRadius: 0.18, hasWoodStand: false, hasFairyLights: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Espresso Lounge Planter',
      values: { colorway: 'espresso_brass', accentColor: '', potRadius: 0.32, hasWoodStand: true, hasFairyLights: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Fairy-Lit Planter',
      values: { colorway: 'terracotta_oak', accentColor: '#FF9E2C', potRadius: 0.26, hasWoodStand: true, hasFairyLights: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Floor Saucer Cafe Planter',
      values: { colorway: 'sage_ceramic', accentColor: '#FFF2A6', potRadius: 0.28, hasWoodStand: false, hasFairyLights: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cafe_bistro_table',
    'artisan_espresso_bar',
    'cafe_chalkboard_menu',
    'rattan_cafe_chair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile, makeGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_oak', 'sage_ceramic', 'espresso_brass'], 'terracotta_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potRadius = clamp(options.potRadius, 0.18, 0.32, 0.24);
  const hasWoodStand = options.hasWoodStand !== undefined ? Boolean(options.hasWoodStand) : true;
  const hasFairyLights = options.hasFairyLights !== undefined ? Boolean(options.hasFairyLights) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, potRadius, hasWoodStand, hasFairyLights, nightMode, scale: scaleVal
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
    terracotta_oak: {
      pot: '#C86D4A', trim: '#F4E7D3', wood: '#9C6B3F', metal: '#D4A24C',
      soil: '#463325', pebble: '#D8C9B4', stem: '#6E4E33',
      leafMain: '#3B7D4F', leafYoung: '#68AF5E', wire: '#4A3A2C', glow: '#FF9E2C'
    },
    sage_ceramic: {
      pot: '#7FA38D', trim: '#FAF3E3', wood: '#C9A477', metal: '#C8B078',
      soil: '#423228', pebble: '#E4DCD0', stem: '#664C36',
      leafMain: '#2F6E49', leafYoung: '#5FA658', wire: '#3F4248', glow: '#FFF2A6'
    },
    espresso_brass: {
      pot: '#4B362B', trim: '#E5D3BC', wood: '#6E4726', metal: '#E0AF52',
      soil: '#382A20', pebble: '#C9B9A4', stem: '#5C422B',
      leafMain: '#336E45', leafYoung: '#5FA354', wire: '#362D27', glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPotTop = potRadius * S;
  const rPotBelly = rPotTop * 1.08;
  const rPotBot = rPotTop * 0.78;
  const potH = (0.34 + (potRadius - 0.18) * 0.45) * S;
  const saucerH = 0.042 * S;
  const standH = hasWoodStand ? 0.22 * S : 0;
  const potBaseY = hasWoodStand ? standH : 0.022 * S;
  const potTopY = potBaseY + potH;
  const soilY = potTopY - 0.042 * S;
  const rStand = rPotBelly + 0.022 * S;
  const standLegH = potBaseY + potH * 0.52;
  const rLegBot = 0.017 * S;
  const rLegTop = 0.024 * S;
  const canopyBaseH = 0.56 * S;
  const rBulb = 0.015 * S;

  const L = strictLayout({
    S, rPotTop, rPotBelly, rPotBot, potH, saucerH, standH,
    potBaseY, potTopY, soilY, rStand, standLegH, rLegBot, rLegTop,
    canopyBaseH, rBulb, hasWoodStand, hasFairyLights
  });

  const matPot = makeMat('mat_pot_ceramic', 'primary_surface', {
    color: pal.pot, roughness: 0.44, metalness: 0.04,
    clearcoat: 0.18, clearcoatRoughness: 0.32,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_pot_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.03,
    clearcoat: 0.12, clearcoatRoughness: 0.36
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSoil = makeMat('mat_soil_bed', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.0, microKind: 'stone'
  });
  const matPebble = makeMat('mat_river_pebble', 'stone_mineral', {
    color: pal.pebble, roughness: 0.84, metalness: 0.02
  });
  const matStem = makeMat('mat_plant_stem', 'wood_natural', {
    color: pal.stem, roughness: 0.76, metalness: 0.0, microKind: 'bark'
  });
  const matLeafMain = makeMat('mat_leaf_main', 'organic_skin', {
    color: pal.leafMain, roughness: 0.46, metalness: 0.02
  });
  const matLeafYoung = makeMat('mat_leaf_young', 'organic_skin', {
    color: pal.leafYoung, roughness: 0.42, metalness: 0.02
  });
  const matWire = makeMat('mat_fairy_wire', 'metal_hardware', {
    color: pal.wire, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
  });
  const matBulb = makeMat('mat_fairy_bulb', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pot_ceramic) matByName.mat_pot_ceramic.color.set(p.pot);
    if (matByName.mat_pot_trim) matByName.mat_pot_trim.color.set(p.trim);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.metal);
    if (matByName.mat_soil_bed) matByName.mat_soil_bed.color.set(p.soil);
    if (matByName.mat_river_pebble) matByName.mat_river_pebble.color.set(p.pebble);
    if (matByName.mat_plant_stem) matByName.mat_plant_stem.color.set(p.stem);
    if (matByName.mat_leaf_main) matByName.mat_leaf_main.color.set(p.leafMain);
    if (matByName.mat_leaf_young) matByName.mat_leaf_young.color.set(p.leafYoung);
    if (matByName.mat_fairy_wire) matByName.mat_fairy_wire.color.set(p.wire);
    if (matByName.mat_fairy_bulb) {
      matByName.mat_fairy_bulb.color.set(gHex);
      setDayEmissive(matByName.mat_fairy_bulb, gHex, 0.16);
      setNightEmissive(matByName.mat_fairy_bulb, gHex, 1.65);
    }
  });

  const potGroup = makeGroup('planter_base_group');
  const foliageGroup = makeGroup('planter_foliage_group');
  animGroup.add(potGroup, foliageGroup);

  const radialSeg = lodSeg(18, 12);

  if (L.hasWoodStand) {
    const legGeo = makeLatheProfile([
      [0, 0],
      [L.rLegBot, 0],
      [L.rLegBot * 1.06, 0.045 * S],
      [L.rLegTop, L.standLegH - 0.014 * S],
      [L.rLegTop * 0.72, L.standLegH],
      [0, L.standLegH]
    ], lodSeg(10, 8));
    const ferruleGeo = makeLatheProfile([
      [0, 0],
      [L.rLegBot + 0.0025 * S, 0],
      [L.rLegBot + 0.003 * S, 0.044 * S],
      [0, 0.044 * S]
    ], lodSeg(10, 8));

    const legCoords = [];
    for (let i = 0; i < 4; i++) {
      const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
      const lx = Math.cos(ang) * L.rStand;
      const lz = Math.sin(ang) * L.rStand;
      legCoords.push([lx, lz]);
      const leg = markNamedPart(makeMesh(`stand_leg_${i + 1}`, legGeo, matWood));
      leg.position.set(lx, 0, lz);
      const fer = makeMesh(`stand_ferrule_${i + 1}`, ferruleGeo, matBrass);
      fer.position.set(lx, 0, lz);
      potGroup.add(leg, fer);
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const beamSpan = L.rStand * 2.0 + 0.012 * S;
    const beamH = 0.032 * S;
    const beamThick = 0.028 * S;
    const crossA = markNamedPart(makeMesh('stand_cross_beam_a', makeRoundedBox(beamSpan, beamH, beamThick, 0.006 * S, 1, 2.5), matWood));
    crossA.position.set(0, L.potBaseY - beamH * 0.42, 0);
    crossA.rotation.y = Math.PI * 0.25;

    const crossB = markNamedPart(makeMesh('stand_cross_beam_b', makeRoundedBox(beamSpan, beamH, beamThick, 0.006 * S, 1, 2.5), matWood));
    crossB.position.set(0, L.potBaseY - beamH * 0.42 - 0.008 * S, 0);
    crossB.rotation.y = -Math.PI * 0.25;
    potGroup.add(crossA, crossB);

    const railY = L.potBaseY + L.potH * 0.42;
    for (let i = 0; i < 4; i++) {
      const a = legCoords[i];
      const b = legCoords[(i + 1) % 4];
      makeStrutBetween(`stand_collar_rail_${i + 1}`, [a[0], railY, a[1]], [b[0], railY, b[1]], 0.011 * S, matWood, {
        parent: potGroup, embed: 0.014 * S, radialSeg: 8
      });
    }
  } else {
    const saucerGeo = makeLatheProfile([
      [0, 0],
      [L.rPotBot * 1.06, 0],
      [L.rPotBot * 1.18, L.saucerH * 0.45],
      [L.rPotBot * 1.22, L.saucerH],
      [L.rPotBot * 1.14, L.saucerH],
      [L.rPotBot * 1.04, 0.018 * S],
      [0, 0.018 * S]
    ], radialSeg);
    const saucer = markNamedPart(makeMesh('planter_drip_saucer', saucerGeo, matTrim));
    potGroup.add(saucer);
    saucerGeo.dispose();
  }

  const potGeo = makeLatheProfile([
    [0, 0],
    [L.rPotBot, 0],
    [L.rPotBot * 1.03, L.potH * 0.14],
    [L.rPotBelly, L.potH * 0.56],
    [L.rPotTop * 0.99, L.potH * 0.86],
    [L.rPotTop * 1.05, L.potH * 0.92],
    [L.rPotTop * 1.05, L.potH],
    [L.rPotTop * 0.92, L.potH],
    [L.rPotTop * 0.89, L.potH - 0.055 * S],
    [0, L.potH - 0.055 * S]
  ], radialSeg);
  const potMesh = markNamedPart(makeMesh('planter_ceramic_pot', potGeo, matPot));
  potMesh.position.set(0, L.potBaseY, 0);
  potGroup.add(potMesh);
  potGeo.dispose();

  const dipBandGeo = makeLatheProfile([
    [L.rPotBot * 0.98, L.potH * 0.03],
    [L.rPotBot * 1.055, L.potH * 0.04],
    [L.rPotBot * 1.11, L.potH * 0.24],
    [L.rPotBot * 1.07, L.potH * 0.255],
    [L.rPotBot * 0.98, L.potH * 0.255]
  ], radialSeg);
  const dipBand = markNamedPart(makeMesh('planter_lower_glaze_band', dipBandGeo, matTrim));
  dipBand.position.set(0, L.potBaseY, 0);
  potGroup.add(dipBand);
  dipBandGeo.dispose();

  const brassRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rPotTop * 0.96, L.potH * 0.80],
    [L.rPotTop * 1.035, L.potH * 0.805],
    [L.rPotTop * 1.04, L.potH * 0.855],
    [L.rPotTop * 0.96, L.potH * 0.86]
  ], radialSeg));
  const brassRing = markNamedPart(makeMesh('planter_brass_collar', brassRingGeo, matBrass));
  brassRing.position.set(0, L.potBaseY, 0);
  potGroup.add(brassRing);
  brassRingGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const rivet = makeMesh(`planter_collar_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(
      Math.cos(ang) * (L.rPotTop * 1.042),
      L.potBaseY + L.potH * 0.83,
      Math.sin(ang) * (L.rPotTop * 1.042)
    );
    potGroup.add(rivet);
  }
  rivetGeo.dispose();

  const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [0.044 * S, -0.008 * S],
    [0.048 * S, 0],
    [0.042 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 14));
  const frontMedallion = markNamedPart(makeMesh('planter_front_medallion', medallionGeo, matTrim));
  frontMedallion.rotation.x = Math.PI * 0.5;
  frontMedallion.position.set(0, L.potBaseY + L.potH * 0.54, L.rPotBelly + 0.002 * S);
  potGroup.add(frontMedallion);

  const rearStamp = makeMesh('planter_rear_makers_stamp', medallionGeo, matBrass);
  rearStamp.rotation.x = -Math.PI * 0.5;
  rearStamp.scale.set(0.68, 0.68, 0.68);
  rearStamp.position.set(0, L.potBaseY + L.potH * 0.54, -(L.rPotBelly + 0.002 * S));
  potGroup.add(rearStamp);
  medallionGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_pot_emblem_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4E7D3';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3B7D4F';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.42, h * 0.48, 18, 32, -0.45, 0, Math.PI * 2);
    ctx2d.ellipse(w * 0.58, h * 0.48, 18, 32, 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#6E4726';
    ctx2d.fillRect(w * 0.48, h * 0.42, w * 0.04, h * 0.30);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.40, metalness: 0.04 });
  mountSurfaceDecal('planter_emblem_decal', frontMedallion, matCrestDecal, [0.072 * S, 0.072 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: potGroup
  });

  const soilGeo = makeSmoothBlob(L.rPotTop * 0.90, {
    wSeg: 14, hSeg: 8, amp: 0.05, freq: 2.6, scaleX: 1.0, scaleY: 0.22, scaleZ: 1.0, seed: 11
  });
  const soilMesh = markNamedPart(makeMesh('planter_soil_mound', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY, 0);
  potGroup.add(soilMesh);
  soilGeo.dispose();

  const pebbleGeo = makeSmoothBlob(0.026 * S, {
    wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.4, scaleX: 1.25, scaleY: 0.58, scaleZ: 0.95, seed: 23
  });
  const pebbleSpecs = [
    [-0.10, 0.09, 1.05], [0.11, 0.08, 0.92], [-0.12, -0.07, 1.12],
    [0.09, -0.10, 0.88], [0.01, 0.13, 0.96], [-0.04, -0.12, 1.0], [0.14, -0.01, 0.84]
  ];
  for (let i = 0; i < pebbleSpecs.length; i++) {
    const [px, pz, ps] = pebbleSpecs[i];
    const pMesh = makeMesh(`planter_pebble_${i + 1}`, pebbleGeo, matPebble);
    pMesh.position.set(px * (L.rPotTop / 0.24), L.soilY + 0.014 * S, pz * (L.rPotTop / 0.24));
    pMesh.scale.setScalar(ps);
    pMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
    potGroup.add(pMesh);
  }
  pebbleGeo.dispose();

  const leafPts = [
    [0, 0],
    [0.058 * S, 0.032 * S],
    [0.088 * S, 0.105 * S],
    [0.064 * S, 0.195 * S],
    [0, 0.245 * S],
    [-0.064 * S, 0.195 * S],
    [-0.088 * S, 0.105 * S],
    [-0.058 * S, 0.032 * S]
  ];
  const leafGeo = makeBeveledExtrude(leafPts, 0.012 * S, 0.004 * S, {
    axis: 'y', cornerRadius: 0.018 * S, cornerSegments: 2, bevelSegments: 1
  });

  const mainStemPts = [
    [-0.012 * S, L.soilY - 0.035 * S, -0.010 * S],
    [-0.024 * S, L.soilY + L.canopyBaseH * 0.34, 0.014 * S],
    [0.018 * S, L.soilY + L.canopyBaseH * 0.70, -0.012 * S],
    [0.034 * S, L.soilY + L.canopyBaseH * 1.02, 0.008 * S]
  ];
  const mainStemGeo = makeTaperedTube(mainStemPts, [0.024 * S, 0.019 * S, 0.014 * S, 0.009 * S], {
    tubularSeg: 12, radialSeg: 8, capEnds: true
  });
  const mainStem = markNamedPart(makeMesh('plant_trunk_main', mainStemGeo, matStem));
  foliageGroup.add(mainStem);
  mainStemGeo.dispose();

  const secStemPts = [
    [0.032 * S, L.soilY - 0.030 * S, 0.020 * S],
    [0.072 * S, L.soilY + L.canopyBaseH * 0.30, 0.052 * S],
    [0.108 * S, L.soilY + L.canopyBaseH * 0.62, 0.074 * S]
  ];
  const secStemGeo = makeTaperedTube(secStemPts, [0.018 * S, 0.013 * S, 0.008 * S], {
    tubularSeg: 10, radialSeg: 7, capEnds: true
  });
  const secStem = markNamedPart(makeMesh('plant_stem_right', secStemGeo, matStem));
  foliageGroup.add(secStem);
  secStemGeo.dispose();

  const backStemPts = [
    [-0.035 * S, L.soilY - 0.030 * S, -0.028 * S],
    [-0.088 * S, L.soilY + L.canopyBaseH * 0.32, -0.064 * S],
    [-0.125 * S, L.soilY + L.canopyBaseH * 0.68, -0.092 * S]
  ];
  const backStemGeo = makeTaperedTube(backStemPts, [0.017 * S, 0.012 * S, 0.0075 * S], {
    tubularSeg: 10, radialSeg: 7, capEnds: true
  });
  const backStem = markNamedPart(makeMesh('plant_stem_back', backStemGeo, matStem));
  foliageGroup.add(backStem);
  backStemGeo.dispose();

  const twigSpecs = [
    { start: [-0.018 * S, L.soilY + L.canopyBaseH * 0.42, 0.008 * S], end: [-0.145 * S, L.soilY + L.canopyBaseH * 0.58, 0.088 * S] },
    { start: [0.008 * S, L.soilY + L.canopyBaseH * 0.60, -0.006 * S], end: [0.148 * S, L.soilY + L.canopyBaseH * 0.78, -0.082 * S] },
    { start: [0.022 * S, L.soilY + L.canopyBaseH * 0.80, -0.004 * S], end: [-0.115 * S, L.soilY + L.canopyBaseH * 0.94, 0.068 * S] },
    { start: [0.026 * S, L.soilY + L.canopyBaseH * 0.84, 0.002 * S], end: [0.105 * S, L.soilY + L.canopyBaseH * 0.98, 0.082 * S] }
  ];
  for (let i = 0; i < twigSpecs.length; i++) {
    const tw = twigSpecs[i];
    const mid = [
      (tw.start[0] + tw.end[0]) * 0.5,
      (tw.start[1] + tw.end[1]) * 0.5 + 0.025 * S,
      (tw.start[2] + tw.end[2]) * 0.5
    ];
    const twGeo = makeTaperedTube([tw.start, mid, tw.end], [0.011 * S, 0.008 * S, 0.0055 * S], {
      tubularSeg: 7, radialSeg: 6, capEnds: true
    });
    foliageGroup.add(makeMesh(`plant_twig_${i + 1}`, twGeo, matStem));
    twGeo.dispose();
  }

  const leafAnchors = [
    { pos: [-0.140 * S, L.soilY + L.canopyBaseH * 0.57, 0.084 * S], yaw: -1.05, pitch: 0.48, roll: 0.14, sc: 1.08, young: false },
    { pos: [0.104 * S, L.soilY + L.canopyBaseH * 0.61, 0.070 * S], yaw: 0.92, pitch: 0.44, roll: -0.12, sc: 1.05, young: false },
    { pos: [0.088 * S, L.soilY + L.canopyBaseH * 0.46, 0.060 * S], yaw: 0.35, pitch: 0.60, roll: -0.10, sc: 0.96, young: false },
    { pos: [-0.120 * S, L.soilY + L.canopyBaseH * 0.67, -0.088 * S], yaw: -2.28, pitch: 0.46, roll: 0.10, sc: 1.12, young: false },
    { pos: [-0.095 * S, L.soilY + L.canopyBaseH * 0.50, -0.070 * S], yaw: -2.92, pitch: 0.56, roll: -0.08, sc: 0.98, young: false },
    { pos: [0.144 * S, L.soilY + L.canopyBaseH * 0.77, -0.078 * S], yaw: 2.12, pitch: 0.42, roll: -0.12, sc: 1.06, young: false },
    { pos: [-0.110 * S, L.soilY + L.canopyBaseH * 0.93, 0.064 * S], yaw: -0.95, pitch: 0.38, roll: 0.08, sc: 0.94, young: false },
    { pos: [0.100 * S, L.soilY + L.canopyBaseH * 0.97, 0.078 * S], yaw: 0.84, pitch: 0.35, roll: -0.08, sc: 0.92, young: false },
    { pos: [0.012 * S, L.soilY + L.canopyBaseH * 0.72, -0.018 * S], yaw: 3.05, pitch: 0.50, roll: 0.06, sc: 1.02, young: false },
    { pos: [-0.014 * S, L.soilY + L.canopyBaseH * 0.52, 0.016 * S], yaw: -0.22, pitch: 0.55, roll: -0.05, sc: 0.96, young: false },
    { pos: [0.032 * S, L.soilY + L.canopyBaseH * 1.00, 0.008 * S], yaw: 0.18, pitch: 0.28, roll: 0.05, sc: 0.78, young: true },
    { pos: [0.032 * S, L.soilY + L.canopyBaseH * 1.01, 0.006 * S], yaw: 2.30, pitch: 0.26, roll: -0.08, sc: 0.74, young: true },
    { pos: [0.030 * S, L.soilY + L.canopyBaseH * 0.99, 0.006 * S], yaw: -1.90, pitch: 0.30, roll: 0.06, sc: 0.72, young: true },
    { pos: [0.034 * S, L.soilY + L.canopyBaseH * 1.02, 0.008 * S], yaw: -0.70, pitch: 0.22, roll: -0.04, sc: 0.64, young: true }
  ];
  for (let i = 0; i < leafAnchors.length; i++) {
    const lf = leafAnchors[i];
    const leafMesh = makeMesh(`plant_leaf_${i + 1}`, leafGeo, lf.young ? matLeafYoung : matLeafMain);
    leafMesh.position.set(lf.pos[0], lf.pos[1], lf.pos[2]);
    leafMesh.rotation.order = 'YXZ';
    leafMesh.rotation.set(lf.pitch + (rand() - 0.5) * 0.08, lf.yaw, lf.roll + (rand() - 0.5) * 0.08);
    leafMesh.scale.setScalar(lf.sc);
    foliageGroup.add(leafMesh);
  }

  const vinePts = [
    [-L.rPotTop * 0.42, L.soilY - 0.015 * S, L.rPotTop * 0.42],
    [-L.rPotTop * 0.72, L.potTopY + 0.028 * S, L.rPotTop * 0.72],
    [-L.rPotTop * 0.80, L.potTopY - 0.055 * S, L.rPotTop * 0.82],
    [-L.rPotTop * 0.82, L.potTopY - 0.165 * S, L.rPotTop * 0.84]
  ];
  const vineGeo = makeTaperedTube(vinePts, [0.008 * S, 0.0065 * S, 0.0055 * S, 0.004 * S], {
    tubularSeg: 10, radialSeg: 6, capEnds: true
  });
  const vineMesh = markNamedPart(makeMesh('plant_trailing_vine', vineGeo, matStem));
  foliageGroup.add(vineMesh);
  vineGeo.dispose();

  for (let i = 1; i < vinePts.length; i++) {
    const vp = vinePts[i];
    const vLeaf = makeMesh(`plant_vine_leaf_${i}`, leafGeo, i === vinePts.length - 1 ? matLeafYoung : matLeafMain);
    vLeaf.position.set(vp[0], vp[1], vp[2]);
    vLeaf.rotation.order = 'YXZ';
    vLeaf.rotation.set(0.95 + i * 0.12, -0.78 + (i % 2 === 0 ? 0.32 : -0.28), 0.15);
    vLeaf.scale.setScalar(0.46 - i * 0.05);
    foliageGroup.add(vLeaf);
  }
  leafGeo.dispose();

  if (L.hasFairyLights) {
    const stakeX = L.rPotTop * 0.52;
    const stakeZ = L.rPotTop * 0.36;
    const stakeLen = 0.24 * S;
    const stakeMesh = markNamedPart(makeMesh('cafe_tag_stake', makeRoundedBox(0.016 * S, stakeLen, 0.012 * S, 0.003 * S, 1, 2.5), matWood));
    stakeMesh.position.set(stakeX, L.soilY + stakeLen * 0.38, stakeZ);
    stakeMesh.rotation.set(0.12, -0.32, -0.08);
    potGroup.add(stakeMesh);

    const boardW = 0.155 * S;
    const boardH = 0.088 * S;
    const boardD = 0.018 * S;
    const signBoard = markNamedPart(makeMesh('cafe_chalkboard_sign', bakeConvexEdgeHighlight(makeRoundedBox(boardW, boardH, boardD, 0.006 * S, 2, 2.6)), matWood));
    signBoard.position.set(stakeX + 0.008 * S, L.soilY + stakeLen * 0.80, stakeZ + 0.014 * S);
    signBoard.rotation.set(-0.18, -0.32, -0.04);
    potGroup.add(signBoard);

    const matCafeSignDecal = makeCanvasDecal('mat_cafe_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B2F36';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E5D3BC';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CAFE BOTANICA', w * 0.5, h * 0.38, w - 36);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = '600 20px sans-serif';
      ctx2d.fillText('FRESH ROAST', w * 0.5, h * 0.68, w - 42);
    }, { width: 256, height: 128, transparent: false, roughness: 0.78, metalness: 0.02 });

    mountSurfaceDecal('cafe_sign_face', signBoard, matCafeSignDecal, [boardW * 0.86, boardH * 0.80], {
      face: '+z', surfaceOffset: 0.0035 * S, parent: potGroup
    });

    const wirePts = [
      [stakeX * 0.6, L.soilY + 0.02 * S, stakeZ * 0.6],
      [0.095 * S, L.soilY + L.canopyBaseH * 0.25, 0.075 * S],
      [-0.085 * S, L.soilY + L.canopyBaseH * 0.45, 0.078 * S],
      [-0.092 * S, L.soilY + L.canopyBaseH * 0.62, -0.068 * S],
      [0.092 * S, L.soilY + L.canopyBaseH * 0.78, -0.052 * S],
      [0.055 * S, L.soilY + L.canopyBaseH * 0.90, 0.065 * S]
    ];
    const wireGeo = makeTaperedTube(wirePts, 0.0035 * S, { tubularSeg: 16, radialSeg: 5, capEnds: true });
    const wireMesh = markNamedPart(makeMesh('cafe_fairy_wire', wireGeo, matWire));
    foliageGroup.add(wireMesh);
    wireGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(L.rBulb, 8, 6);
    for (let i = 1; i < wirePts.length; i++) {
      const bp = wirePts[i];
      const bulb = makeMesh(`cafe_fairy_bulb_${i}`, bulbGeo, matBulb, false);
      bulb.position.set(bp[0], bp[1] - L.rBulb * 0.9, bp[2]);
      foliageGroup.add(bulb);
    }
    bulbGeo.dispose();
  }

  addSocket('slot_1', animGroup, [0, L.soilY + 0.022 * S, L.rPotTop * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, L.potTopY + 0.006 * S, L.rPotTop * 0.98], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(potGroup, {
    name: 'col_planter_pot',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(foliageGroup, {
    name: 'col_planter_canopy',
    type: 'box',
    parentNode: animGroup,
    layer: 'foliage'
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