// Asset: office_potted_plant | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Mid-century modern ceramic office monstera planter with optional wooden stand & smart moisture sensor
export const meta = {
  id: 'office_potted_plant',
  name: 'Office Potted Plant',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'office_decor', 'customizable_colorway'],
  sceneTags: ['office', 'plant', 'monstera', 'planter', 'interior', 'decor', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    pot_rim_slot: 'Planter rim edge for clipping a watering globe, name tag, or desk charm',
    soil_bed_center: 'Pebble soil bed center for small decorative figurines or plant markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ceramic_nordic',
      options: ['ceramic_nordic', 'terracotta_warm', 'matte_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plantHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.75,
      max: 1.35,
      step: 0.10
    },
    leafClusters: {
      type: 'number',
      group: 'structure',
      default: 7,
      min: 5,
      max: 9,
      step: 1
    },
    hasWoodStand: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic Monstera Stand',
      values: { colorway: 'ceramic_nordic', accentColor: '', plantHeight: 1.05, leafClusters: 7, hasWoodStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Floor Pot',
      values: { colorway: 'terracotta_warm', accentColor: '', plantHeight: 0.75, leafClusters: 5, hasWoodStand: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Corner Monstera',
      values: { colorway: 'matte_charcoal', accentColor: '', plantHeight: 1.35, leafClusters: 9, hasWoodStand: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Smart Office Night Glow',
      values: { colorway: 'matte_charcoal', accentColor: '#00E5FF', plantHeight: 1.15, leafClusters: 8, hasWoodStand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Terracotta Saucer Planter',
      values: { colorway: 'terracotta_warm', accentColor: '#FF9E2C', plantHeight: 0.95, leafClusters: 6, hasWoodStand: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'office_ergonomic_chair',
    'office_standing_desk',
    'office_desk_lamp',
    'office_coffee_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ceramic_nordic', 'terracotta_warm', 'matte_charcoal'], 'ceramic_nordic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plantHeight = clamp(options.plantHeight, 0.75, 1.35, 1.05);
  const leafClusters = clampInt(options.leafClusters, 5, 9, 7);
  const hasWoodStand = options.hasWoodStand !== undefined ? Boolean(options.hasWoodStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, plantHeight, leafClusters, hasWoodStand, nightMode, scale: scaleVal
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
    ceramic_nordic: {
      pot: '#F2ECE1', potRough: 0.42, wood: '#B88450', trim: '#D4A24C',
      leaf: '#3B8C5A', leafYoung: '#64B852', stem: '#2F6E44',
      soil: '#46362A', pebbleA: '#A6AEB8', pebbleB: '#8C8378',
      sensor: '#C6D0DA', glow: '#00E5FF'
    },
    terracotta_warm: {
      pot: '#C66D49', potRough: 0.74, wood: '#6E4726', trim: '#D4944C',
      leaf: '#2E6F40', leafYoung: '#56A846', stem: '#275935',
      soil: '#3E2F24', pebbleA: '#C7B8A1', pebbleB: '#8E7D6B',
      sensor: '#464D57', glow: '#FF9E2C'
    },
    matte_charcoal: {
      pot: '#3E4550', potRough: 0.56, wood: '#D8B98E', trim: '#B8C4D0',
      leaf: '#359668', leafYoung: '#5EC987', stem: '#276B4B',
      soil: '#382C23', pebbleA: '#8E97A4', pebbleB: '#666E7A',
      sensor: '#2D333C', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ceramic_nordic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const potH = 0.34 * S;
  const standLiftY = hasWoodStand ? 0.145 * S : 0.022 * S;
  const potBaseY = standLiftY;
  const potTopY = potBaseY + potH;
  const rPotBot = 0.125 * S;
  const rPotBelly = 0.172 * S;
  const rPotTop = 0.165 * S;
  const rSaucer = 0.168 * S;
  const soilY = potTopY - 0.042 * S;
  const canopyH = Math.max(0.32 * S, plantHeight * S - soilY);
  const rPole = 0.019 * S;
  const poleTopY = soilY + canopyH * 0.58;
  const rLegTop = 0.015 * S;
  const rLegBot = 0.012 * S;

  const L = strictLayout({
    S, potH, standLiftY, potBaseY, potTopY,
    rPotBot, rPotBelly, rPotTop, rSaucer,
    soilY, canopyH, rPole, poleTopY, rLegTop, rLegBot,
    leafClusters, hasWoodStand,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matPot = makeMat('mat_pot_ceramic', 'primary_surface', {
    color: pal.pot, roughness: pal.potRough, metalness: 0.04,
    clearcoat: colorway === 'ceramic_nordic' ? 0.28 : 0.06,
    clearcoatRoughness: 0.25
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matTrim = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_rubber_pad', 'secondary_trim', {
    color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSoil = makeMat('mat_soil_dark', 'stone_mineral', {
    color: pal.soil, roughness: 0.92, metalness: 0.0, microKind: 'stone'
  });
  const matPebbleA = makeMat('mat_pebble_light', 'stone_mineral', {
    color: pal.pebbleA, roughness: 0.64, metalness: 0.02, microKind: 'stone'
  });
  const matPebbleB = makeMat('mat_pebble_warm', 'stone_mineral', {
    color: pal.pebbleB, roughness: 0.70, metalness: 0.02, microKind: 'stone'
  });
  const matLeaf = makeMat('mat_leaf_primary', 'organic_skin', {
    color: pal.leaf, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
  });
  const matLeafYoung = makeMat('mat_leaf_young', 'cloth_accent', {
    color: pal.leafYoung, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
  });
  const matStem = makeMat('mat_stem_bark', 'wood_natural', {
    color: pal.stem, roughness: 0.76, metalness: 0.02, microKind: 'bark'
  });
  const matCoir = makeMat('mat_coir_pole', 'wood_natural', {
    color: '#8C6843', roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
  });
  const matSensorBody = makeMat('mat_sensor_body', 'metal_hardware', {
    color: pal.sensor, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlow = makeMat('mat_sensor_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ceramic_nordic;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pot_ceramic) {
      matByName.mat_pot_ceramic.color.set(p.pot);
      matByName.mat_pot_ceramic.roughness = p.potRough;
    }
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.trim);
    if (matByName.mat_leaf_primary) matByName.mat_leaf_primary.color.set(p.leaf);
    if (matByName.mat_leaf_young) matByName.mat_leaf_young.color.set(p.leafYoung);
    if (matByName.mat_stem_bark) matByName.mat_stem_bark.color.set(p.stem);
    if (matByName.mat_soil_dark) matByName.mat_soil_dark.color.set(p.soil);
    if (matByName.mat_pebble_light) matByName.mat_pebble_light.color.set(p.pebbleA);
    if (matByName.mat_pebble_warm) matByName.mat_pebble_warm.color.set(p.pebbleB);
    if (matByName.mat_sensor_body) matByName.mat_sensor_body.color.set(p.sensor);
    if (matByName.mat_sensor_glow) {
      matByName.mat_sensor_glow.color.set(g);
      setDayEmissive(matByName.mat_sensor_glow, g, 0.22);
      setNightEmissive(matByName.mat_sensor_glow, g, 1.55);
    }
  });

  const baseGroup = makeGroup('planter_base_group');
  animGroup.add(baseGroup);

  if (L.hasWoodStand) {
    const rLegRing = L.rPotBelly + 0.022 * S;
    const crossY = L.potBaseY - 0.014 * S;
    const legTopY = L.potBaseY + L.potH * 0.60;

    const barXGeo = makeRoundedBox(rLegRing * 2.04, 0.028 * S, 0.030 * S, 0.007 * S, 2, L.smoothness);
    const barX = markNamedPart(makeMesh('stand_crossbar_x', barXGeo, matWood));
    barX.position.set(0, crossY, 0);
    baseGroup.add(barX);
    barXGeo.dispose();

    const barZGeo = makeRoundedBox(0.026 * S, 0.024 * S, rLegRing * 2.04, 0.006 * S, 2, L.smoothness);
    const barZ = markNamedPart(makeMesh('stand_crossbar_z', barZGeo, matWood));
    barZ.position.set(0, crossY - 0.006 * S, 0);
    baseGroup.add(barZ);
    barZGeo.dispose();

    const legGeo = makeLatheProfile([
      [0, 0.012 * S],
      [L.rLegBot, 0.012 * S],
      [L.rLegBot * 1.12, 0.09 * S],
      [L.rLegTop, legTopY - 0.014 * S],
      [L.rLegTop * 0.65, legTopY],
      [0, legTopY]
    ], 12);
    const ferruleGeo = makeLatheProfile([
      [0, 0.010 * S],
      [L.rLegBot + 0.002 * S, 0.010 * S],
      [L.rLegBot * 1.10 + 0.002 * S, 0.062 * S],
      [0, 0.062 * S]
    ], 12);
    const padGeo = makeLatheProfile([
      [0, 0],
      [L.rLegBot * 1.05, 0],
      [L.rLegBot * 1.05, 0.012 * S],
      [0, 0.012 * S]
    ], 10);
    const dowelGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

    const legAngles = [
      ['fl', Math.PI * 0.25],
      ['fr', -Math.PI * 0.25],
      ['bl', Math.PI * 0.75],
      ['br', -Math.PI * 0.75]
    ];
    for (const [tag, ang] of legAngles) {
      const lx = Math.sin(ang) * rLegRing;
      const lz = Math.cos(ang) * rLegRing;

      const leg = markNamedPart(makeMesh(`stand_leg_${tag}`, legGeo, matWood));
      leg.position.set(lx, 0, lz);
      baseGroup.add(leg);

      const ferrule = makeMesh(`stand_ferrule_${tag}`, ferruleGeo, matTrim);
      ferrule.position.set(lx, 0, lz);
      baseGroup.add(ferrule);

      const pad = makeMesh(`stand_pad_${tag}`, padGeo, matRubber);
      pad.position.set(lx, 0, lz);
      baseGroup.add(pad);

      const dowel = makeMesh(`stand_dowel_${tag}`, dowelGeo, matTrim);
      dowel.position.set(lx * 1.04, crossY, lz * 1.04);
      baseGroup.add(dowel);

      makeStrutBetween(
        `stand_cradle_${tag}`,
        [lx, legTopY - 0.045 * S, lz],
        [Math.sin(ang) * (L.rPotBelly - 0.016 * S), legTopY - 0.045 * S, Math.cos(ang) * (L.rPotBelly - 0.016 * S)],
        0.008 * S,
        matTrim,
        { parent: baseGroup, embed: 0.010 * S }
      );
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    padGeo.dispose();
    dowelGeo.dispose();
  } else {
    const saucerGeo = makeLatheProfile([
      [0, 0],
      [L.rSaucer * 0.84, 0],
      [L.rSaucer * 0.94, 0.012 * S],
      [L.rSaucer, 0.038 * S],
      [L.rSaucer * 0.93, 0.044 * S],
      [L.rSaucer * 0.84, 0.024 * S],
      [0, 0.024 * S]
    ], 20);
    const saucer = markNamedPart(makeMesh('planter_drip_saucer', saucerGeo, matPot));
    baseGroup.add(saucer);
    saucerGeo.dispose();
  }

  const potGeo = makeLatheProfile([
    [0, L.potBaseY],
    [L.rPotBot * 0.92, L.potBaseY],
    [L.rPotBot, L.potBaseY + 0.018 * S],
    [L.rPotBelly * 0.96, L.potBaseY + L.potH * 0.34],
    [L.rPotBelly, L.potBaseY + L.potH * 0.56],
    [L.rPotTop * 0.98, L.potTopY - 0.042 * S],
    [L.rPotTop * 1.04, L.potTopY - 0.018 * S],
    [L.rPotTop * 1.02, L.potTopY],
    [L.rPotTop * 0.88, L.potTopY],
    [L.rPotTop * 0.85, L.soilY - 0.035 * S],
    [0, L.soilY - 0.035 * S]
  ], 24);
  const potMesh = markNamedPart(makeMesh('planter_ceramic_pot', potGeo, matPot));
  baseGroup.add(potMesh);
  potGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(L.rPotTop * 0.995, 0.0085 * S, 8, 24);
  const collarRing = markNamedPart(makeMesh('planter_brass_collar', collarGeo, matTrim));
  collarRing.rotation.x = Math.PI * 0.5;
  collarRing.position.set(0, L.potTopY - 0.056 * S, 0);
  baseGroup.add(collarRing);
  collarGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.048 * S, 0.018 * S, 0.006 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('planter_front_plaque', plaqueGeo, matTrim));
  plaqueMesh.position.set(0, L.potBaseY + L.potH * 0.52, L.rPotBelly - 0.004 * S);
  baseGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_planter_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOTANICA', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.22, transparent: false });
  mountSurfaceDecal('planter_badge_decal', plaqueMesh, matBadgeDecal, [0.088 * S, 0.036 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: baseGroup
  });

  const rearPortGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.038 * S, 0.016 * S, 0.006 * S, 2, 2.5));
  const rearPort = makeMesh('planter_rear_water_gauge', rearPortGeo, matTrim);
  rearPort.position.set(0, L.potBaseY + L.potH * 0.44, -L.rPotBelly + 0.004 * S);
  baseGroup.add(rearPort);
  rearPortGeo.dispose();

  const rearSight = makeMesh('planter_rear_sight_dot', new THREE.SphereGeometry(0.011 * S, 8, 6), matGlow, false);
  rearSight.position.set(0, L.potBaseY + L.potH * 0.44, -L.rPotBelly - 0.005 * S);
  baseGroup.add(rearSight);

  const soilGeo = makeSmoothBlob(L.rPotTop * 0.87, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.2, scaleX: 1.0, scaleY: 0.26, scaleZ: 1.0, seed: 11
  });
  const soilMesh = markNamedPart(makeMesh('planter_soil_mound', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY, 0);
  baseGroup.add(soilMesh);
  soilGeo.dispose();

  const mossGeo = makeSmoothBlob(0.052 * S, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.8, scaleX: 1.25, scaleY: 0.45, scaleZ: 0.95, seed: 23
  });
  const mossMesh = makeMesh('planter_moss_cushion', mossGeo, matLeafYoung);
  mossMesh.position.set(0.065 * S, L.soilY + 0.018 * S, -0.048 * S);
  mossMesh.rotation.set(0.06, 0.4, -0.05);
  baseGroup.add(mossMesh);
  mossGeo.dispose();

  const pebbleCoords = [
    [-0.085, 0.045, 0.022], [-0.038, 0.095, 0.019], [0.055, 0.082, 0.023],
    [0.092, 0.018, 0.018], [-0.072, -0.068, 0.024], [0.018, -0.092, 0.020],
    [-0.012, 0.042, 0.017]
  ];
  for (let i = 0; i < pebbleCoords.length; i++) {
    const [px, pz, pr] = pebbleCoords[i];
    const pGeo = makeSmoothBlob(pr * S, {
      wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.5, scaleX: 1.25, scaleY: 0.56, scaleZ: 0.92, seed: 31 + i * 7
    });
    const pebble = makeMesh(`planter_pebble_${i + 1}`, pGeo, i % 2 === 0 ? matPebbleA : matPebbleB);
    pebble.position.set(px * S, L.soilY + 0.018 * S + (rand() - 0.5) * 0.004 * S, pz * S);
    pebble.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
    baseGroup.add(pebble);
    pGeo.dispose();
  }

  const poleGeo = makeLatheProfile([
    [0, L.soilY - 0.02 * S],
    [L.rPole * 1.15, L.soilY - 0.02 * S],
    [L.rPole, L.soilY + 0.04 * S],
    [L.rPole * 0.88, L.poleTopY - 0.016 * S],
    [L.rPole * 0.60, L.poleTopY],
    [0, L.poleTopY]
  ], 10);
  const poleMesh = markNamedPart(makeMesh('plant_coir_pole', poleGeo, matCoir));
  poleMesh.position.set(-0.012 * S, 0, -0.014 * S);
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const twineGeo = wrapRibbonOnSurface(L.rPole + 0.002 * S, L.soilY + 0.025 * S, L.poleTopY - 0.03 * S, {
    turns: 5, samples: 44, thickness: 0.004 * S, width: 0.011 * S, embed: 0.0015 * S, profile: 'strap'
  });
  const twineMesh = makeMesh('plant_coir_twine', twineGeo, matWood);
  twineMesh.position.set(-0.012 * S, 0, -0.014 * S);
  animGroup.add(twineMesh);
  twineGeo.dispose();

  const sensorGroup = makeGroup('smart_moisture_sensor');
  sensorGroup.position.set(-0.088 * S, L.soilY + 0.012 * S, 0.072 * S);
  sensorGroup.rotation.set(0.14, -0.52, 0.08);
  animGroup.add(sensorGroup);

  const probeGeo = makeLatheProfile([
    [0, -0.045 * S],
    [0.006 * S, -0.045 * S],
    [0.008 * S, 0.085 * S],
    [0, 0.085 * S]
  ], 10);
  const probeMesh = markNamedPart(makeMesh('sensor_probe_stem', probeGeo, matSensorBody));
  sensorGroup.add(probeMesh);
  probeGeo.dispose();

  const sensorHeadGeo = makeRecessedPanel(0.056 * S, 0.068 * S, 0.020 * S, 0.007 * S, 0.005 * S, 0.004 * S, { upAxis: '+z' });
  const sensorHead = markNamedPart(makeMesh('sensor_display_head', sensorHeadGeo, matSensorBody));
  sensorHead.position.set(0, 0.112 * S, 0);
  sensorGroup.add(sensorHead);
  sensorHeadGeo.dispose();

  const matSensorDecal = makeCanvasDecal('mat_sensor_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111924';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.30, 18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('78%', w * 0.5, h * 0.62, w - 24);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(22, h - 28, w - 44, 10);
  }, {
    width: 128, height: 144, roughness: 0.14, metalness: 0.10, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.65 : 0.12,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.65
  });
  mountSurfaceDecal('sensor_oled_decal', sensorHead, matSensorDecal, [0.040 * S, 0.050 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.005 * S,
    surfaceOffset: 0.002 * S,
    parent: sensorGroup
  });

  const ledRingGeo = new THREE.TorusGeometry(0.011 * S, 0.003 * S, 8, 16);
  const ledRing = makeMesh('sensor_status_led', ledRingGeo, matGlow, false);
  ledRing.position.set(0, 0.150 * S, 0);
  ledRing.rotation.x = Math.PI * 0.5;
  sensorGroup.add(ledRing);
  ledRingGeo.dispose();

  const foliageGroup = makeGroup('plant_foliage_group');
  animGroup.add(foliageGroup);

  const leafShapePts = [
    [0, 0],
    [0.052, 0.016],
    [0.088, 0.068],
    [0.082, 0.142],
    [0.054, 0.205],
    [0.022, 0.246],
    [0, 0.265],
    [-0.022, 0.246],
    [-0.054, 0.205],
    [-0.082, 0.142],
    [-0.088, 0.068],
    [-0.052, 0.016]
  ];
  const heroLeafPts = leafShapePts.map(([x, z]) => [x * S, z * S]);
  const heroLeafGeo = makeBeveledExtrude(heroLeafPts, 0.011 * S, 0.004 * S, {
    axis: 'y', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 2
  });
  const babyLeafPts = leafShapePts.map(([x, z]) => [x * 0.58 * S, z * 0.58 * S]);
  const babyLeafGeo = makeBeveledExtrude(babyLeafPts, 0.008 * S, 0.003 * S, {
    axis: 'y', cornerRadius: 0.009 * S, cornerSegments: 2, bevelSegments: 2
  });
  const midribGeo = makeTaperedTube(
    [[0, 0.004 * S, 0.010 * S], [0, 0.005 * S, 0.12 * S], [0, 0.003 * S, 0.22 * S]],
    [0.0065 * S, 0.0045 * S, 0.0020 * S],
    6, 5
  );

  const goldenAngle = 2.3999632;
  for (let i = 0; i < L.leafClusters; i++) {
    const t = i / Math.max(1, L.leafClusters - 1);
    const az = i * goldenAngle + 0.35;
    const stemH = L.canopyH * (0.52 + 0.48 * t);
    const reach = (0.14 + 0.13 * (1.0 - t * 0.45)) * S;
    const baseOff = (0.018 + 0.028 * (1.0 - t)) * S;

    const dx = Math.sin(az);
    const dz = Math.cos(az);
    const p0 = [dx * baseOff, L.soilY - 0.025 * S, dz * baseOff];
    const p1 = [dx * (baseOff + reach * 0.24), L.soilY + stemH * 0.42, dz * (baseOff + reach * 0.24)];
    const p2 = [dx * (baseOff + reach * 0.70), L.soilY + stemH * 0.84, dz * (baseOff + reach * 0.70)];
    const p3 = [dx * (baseOff + reach), L.soilY + stemH, dz * (baseOff + reach)];

    const stemGeo = makeTaperedTube([p0, p1, p2, p3], [0.011 * S, 0.0085 * S, 0.0065 * S, 0.005 * S], 10, 6);
    const stemMesh = makeMesh(`plant_stem_${i + 1}`, stemGeo, matStem);
    foliageGroup.add(stemMesh);
    stemGeo.dispose();

    const leafHolder = makeGroup(`plant_leaf_holder_${i + 1}`);
    leafHolder.position.set(p3[0], p3[1], p3[2]);
    leafHolder.rotation.set(0, az, 0);

    const leafPitch = 0.28 + (1.0 - t) * 0.36 + (rand() - 0.5) * 0.10;
    const leafRoll = (rand() - 0.5) * 0.18;
    const leafScale = (0.82 + 0.24 * Math.sin(t * Math.PI * 0.85 + 0.3));

    const leafPivot = makeGroup(`plant_leaf_tilt_${i + 1}`);
    leafPivot.rotation.set(leafPitch, 0, leafRoll);
    leafPivot.scale.set(leafScale, 1, leafScale);
    leafHolder.add(leafPivot);

    const leafMat = (i === L.leafClusters - 1 || i === L.leafClusters - 3) ? matLeafYoung : matLeaf;
    const leafMesh = markNamedPart(makeMesh(`plant_leaf_${i + 1}`, heroLeafGeo, leafMat));
    leafMesh.position.set(0, -0.004 * S, -0.014 * S);
    leafPivot.add(leafMesh);

    const ribMesh = makeMesh(`plant_leaf_rib_${i + 1}`, midribGeo, matStem);
    ribMesh.position.set(0, 0.004 * S, -0.010 * S);
    leafPivot.add(ribMesh);

    foliageGroup.add(leafHolder);
  }

  const babyCount = 3;
  for (let b = 0; b < babyCount; b++) {
    const az = b * (Math.PI * 2 / babyCount) + 1.05;
    const dx = Math.sin(az);
    const dz = Math.cos(az);
    const bH = L.canopyH * (0.28 + 0.07 * b);
    const bReach = (0.11 + 0.02 * b) * S;

    const bStemGeo = makeTaperedTube(
      [
        [dx * 0.03 * S, L.soilY - 0.02 * S, dz * 0.03 * S],
        [dx * bReach * 0.55, L.soilY + bH * 0.62, dz * bReach * 0.55],
        [dx * bReach, L.soilY + bH, dz * bReach]
      ],
      [0.008 * S, 0.006 * S, 0.004 * S],
      8, 6
    );
    const bStem = makeMesh(`plant_shoot_stem_${b + 1}`, bStemGeo, matStem);
    foliageGroup.add(bStem);
    bStemGeo.dispose();

    const bHolder = makeGroup(`plant_shoot_holder_${b + 1}`);
    bHolder.position.set(dx * bReach, L.soilY + bH, dz * bReach);
    bHolder.rotation.set(0, az, 0);

    const bTilt = makeGroup(`plant_shoot_tilt_${b + 1}`);
    bTilt.rotation.set(0.45 + (rand() - 0.5) * 0.12, 0, (rand() - 0.5) * 0.16);
    bHolder.add(bTilt);

    const bLeaf = makeMesh(`plant_shoot_leaf_${b + 1}`, babyLeafGeo, matLeafYoung);
    bLeaf.position.set(0, -0.003 * S, -0.008 * S);
    bTilt.add(bLeaf);
    foliageGroup.add(bHolder);
  }

  heroLeafGeo.dispose();
  babyLeafGeo.dispose();
  midribGeo.dispose();

  addSocket('pot_rim_slot', animGroup, [L.rPotTop * 0.94, L.potTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('soil_bed_center', animGroup, [0, L.soilY + 0.022 * S, 0.055 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(baseGroup, {
    name: 'col_planter_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(foliageGroup, {
    name: 'col_foliage_canopy',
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