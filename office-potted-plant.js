// Asset: office_potted_plant | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Mid-century ceramic office planter with sculpted broad-leaf tropical foliage,
// smart soil moisture probe, optional splayed wood stand, and halo grow-light.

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
  affordances: ['placeable_floor', 'decorative_biophilic', 'customizable_colorway', 'night_grow_light'],
  sceneTags: ['office', 'plant', 'planter', 'pot', 'foliage', 'furniture', 'interior', 'biophilic', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Canopy crown anchor for ambient status icons or floating office indicators',
    interior_socket: 'Soil surface anchor for small desk figurines, moisture stakes, or plant tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_cream',
      options: ['nordic_cream', 'terracotta_walnut', 'studio_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plantHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.45,
      step: 0.10
    },
    hasWoodStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGrowLight: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic Ceramic Planter',
      values: { colorway: 'nordic_cream', accentColor: '', plantHeight: 1.15, hasWoodStand: true, hasGrowLight: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Floor Terracotta',
      values: { colorway: 'terracotta_walnut', accentColor: '', plantHeight: 0.85, hasWoodStand: false, hasGrowLight: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Studio Monstera',
      values: { colorway: 'studio_obsidian', accentColor: '', plantHeight: 1.45, hasWoodStand: true, hasGrowLight: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Evening Grow-Light Plant',
      values: { colorway: 'studio_obsidian', accentColor: '#FF9E2C', plantHeight: 1.20, hasWoodStand: true, hasGrowLight: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low Terracotta Grow-Lamp',
      values: { colorway: 'terracotta_walnut', accentColor: '#00E5FF', plantHeight: 1.05, hasWoodStand: false, hasGrowLight: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ergonomic_office_chair',
    'minimalist_standing_desk',
    'office_water_dispenser',
    'acoustic_desk_partition'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_cream', 'terracotta_walnut', 'studio_obsidian'], 'nordic_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plantHeight = clamp(options.plantHeight, 0.85, 1.45, 1.15);
  const hasWoodStand = options.hasWoodStand !== undefined ? Boolean(options.hasWoodStand) : true;
  const hasGrowLight = options.hasGrowLight !== undefined ? Boolean(options.hasGrowLight) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, plantHeight, hasWoodStand, hasGrowLight, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    nordic_cream:      { pot: '#F2ECE1', saucer: '#DDD3C2', wood: '#9C6B3F', metal: '#D4A24C', leafMain: '#2E7D4A', leafYoung: '#4FA85A', stem: '#3B6E3E', soil: '#4A3628', pebble: '#A8A298', sensor: '#E8EDF2', glow: '#FFF2C2' },
    terracotta_walnut: { pot: '#C46845', saucer: '#A65234', wood: '#6E4726', metal: '#C89B4B', leafMain: '#2B6E43', leafYoung: '#54A657', stem: '#366339', soil: '#453124', pebble: '#B8AC99', sensor: '#3A414A', glow: '#FF9E2C' },
    studio_obsidian:   { pot: '#343A44', saucer: '#262B33', wood: '#5A4332', metal: '#B8C4D0', leafMain: '#266B47', leafYoung: '#429B62', stem: '#2E5E3B', soil: '#3E2E23', pebble: '#8A929E', sensor: '#232830', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_cream;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const potH = 0.34 * S;
  const rPotBot = 0.145 * S;
  const rPotMid = 0.188 * S;
  const rPotTop = 0.176 * S;
  const standCradleY = 0.145 * S;
  const standTopY = 0.36 * S;
  const rStand = rPotMid + 0.024 * S;
  const saucerH = 0.032 * S;
  const rSaucer = rPotBot + 0.044 * S;
  const potBaseY = hasWoodStand ? (standCradleY + 0.012 * S) : (saucerH * 0.52);
  const soilY = potBaseY + potH - 0.034 * S;
  const foliageH = Math.max(0.42 * S, (plantHeight * S) - soilY);
  const growLightY = soilY + foliageH + 0.12 * S;

  const L = strictLayout({
    S, potH, rPotBot, rPotMid, rPotTop, standCradleY, standTopY, rStand,
    saucerH, rSaucer, potBaseY, soilY, foliageH, growLightY
  });

  const matPot = makeMat('mat_plant_pot', 'primary_surface', {
    color: pal.pot, roughness: 0.42, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matSaucer = makeMat('mat_plant_saucer', 'secondary_trim', {
    color: pal.saucer, roughness: 0.54, metalness: 0.03
  });
  const matWood = makeMat('mat_plant_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matMetal = makeMat('mat_plant_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeafMain = makeMat('mat_plant_leaf_main', 'organic_skin', {
    color: pal.leafMain, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
  });
  const matLeafYoung = makeMat('mat_plant_leaf_young', 'organic_skin', {
    color: pal.leafYoung, roughness: 0.40, metalness: 0.02, aoMode: 'warm'
  });
  const matStem = makeMat('mat_plant_stem', 'wood_natural', {
    color: pal.stem, roughness: 0.68, metalness: 0.02
  });
  const matSoil = makeMat('mat_plant_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.0
  });
  const matPebble = makeMat('mat_plant_pebble', 'stone_mineral', {
    color: pal.pebble, roughness: 0.78, metalness: 0.02
  });
  const matSensor = makeMat('mat_plant_sensor', 'secondary_trim', {
    color: pal.sensor, roughness: 0.34, metalness: 0.14
  });
  const matGlow = makeMat('mat_plant_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_cream;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plant_pot) matByName.mat_plant_pot.color.set(p.pot);
    if (matByName.mat_plant_saucer) matByName.mat_plant_saucer.color.set(p.saucer);
    if (matByName.mat_plant_wood) matByName.mat_plant_wood.color.set(p.wood);
    if (matByName.mat_plant_metal) matByName.mat_plant_metal.color.set(p.metal);
    if (matByName.mat_plant_leaf_main) matByName.mat_plant_leaf_main.color.set(p.leafMain);
    if (matByName.mat_plant_leaf_young) matByName.mat_plant_leaf_young.color.set(p.leafYoung);
    if (matByName.mat_plant_stem) matByName.mat_plant_stem.color.set(p.stem);
    if (matByName.mat_plant_soil) matByName.mat_plant_soil.color.set(p.soil);
    if (matByName.mat_plant_pebble) matByName.mat_plant_pebble.color.set(p.pebble);
    if (matByName.mat_plant_sensor) matByName.mat_plant_sensor.color.set(p.sensor);
    if (matByName.mat_plant_glow) {
      matByName.mat_plant_glow.color.set(g);
      setDayEmissive(matByName.mat_plant_glow, g, 0.18);
      setNightEmissive(matByName.mat_plant_glow, g, 1.45);
    }
  });

  if (hasWoodStand) {
    const legGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.017 * S, 0.04 * S],
      [0.022 * S, L.standTopY - 0.015 * S], [0.016 * S, L.standTopY], [0, L.standTopY]
    ], 12);
    const ferruleGeo = makeLatheProfile([
      [0, 0], [0.015 * S, 0], [0.0185 * S, 0.048 * S], [0, 0.048 * S]
    ], 12);
    const capGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];

    for (const [i, ang] of legAngles.entries()) {
      const lx = Math.cos(ang) * L.rStand;
      const lz = Math.sin(ang) * L.rStand;
      const leg = markNamedPart(makeMesh(`stand_leg_${i + 1}`, legGeo, matWood));
      leg.position.set(lx, 0, lz);
      const ferrule = makeMesh(`stand_ferrule_${i + 1}`, ferruleGeo, matMetal);
      ferrule.position.set(lx, 0, lz);
      const cap = makeMesh(`stand_cap_${i + 1}`, capGeo, matMetal);
      cap.position.set(lx, L.standTopY, lz);
      animGroup.add(leg, ferrule, cap);
    }
    legGeo.dispose(); ferruleGeo.dispose(); capGeo.dispose();

    const braceLen = L.rStand * 2.02;
    const braceA = markNamedPart(makeMesh(
      'stand_cross_brace_a',
      makeRoundedBox(braceLen, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.4),
      matWood
    ));
    braceA.position.set(0, L.standCradleY, 0);
    braceA.rotation.y = Math.PI * 0.25;

    const braceB = markNamedPart(makeMesh(
      'stand_cross_brace_b',
      makeRoundedBox(braceLen, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.4),
      matWood
    ));
    braceB.position.set(0, L.standCradleY - 0.008 * S, 0);
    braceB.rotation.y = -Math.PI * 0.25;

    const cradleRing = makeMesh(
      'stand_cradle_ring',
      new THREE.TorusGeometry(L.rStand * 0.96, 0.009 * S, 8, 24),
      matMetal
    );
    cradleRing.rotation.x = Math.PI * 0.5;
    cradleRing.position.set(0, L.standTopY - 0.055 * S, 0);
    animGroup.add(braceA, braceB, cradleRing);
  } else {
    const saucerGeo = makeLatheProfile([
      [0, 0], [L.rSaucer * 0.88, 0], [L.rSaucer, L.saucerH * 0.85],
      [L.rSaucer - 0.006 * S, L.saucerH], [L.rSaucer - 0.016 * S, L.saucerH],
      [L.rSaucer - 0.024 * S, L.saucerH * 0.45], [0, L.saucerH * 0.45]
    ], 20);
    const saucer = markNamedPart(makeMesh('planter_drip_saucer', saucerGeo, matSaucer));
    saucer.position.set(0, 0, 0);
    animGroup.add(saucer);
    saucerGeo.dispose();
  }

  const potGeo = makeLatheProfile([
    [0, 0],
    [L.rPotBot * 0.92, 0],
    [L.rPotBot, 0.014 * S],
    [L.rPotMid, L.potH * 0.46],
    [L.rPotTop, L.potH * 0.90],
    [L.rPotTop + 0.012 * S, L.potH * 0.96],
    [L.rPotTop + 0.006 * S, L.potH],
    [L.rPotTop - 0.016 * S, L.potH],
    [L.rPotTop - 0.022 * S, L.potH - 0.036 * S],
    [0, L.potH - 0.036 * S]
  ], 22);
  const potMesh = markNamedPart(makeMesh('planter_ceramic_pot', potGeo, matPot));
  potMesh.position.set(0, L.potBaseY, 0);
  animGroup.add(potMesh);
  potGeo.dispose();

  const collarR = L.rPotMid * 0.992;
  const collarBand = makeMesh(
    'planter_brass_collar',
    new THREE.TorusGeometry(collarR, 0.0075 * S, 8, 24),
    matMetal
  );
  collarBand.rotation.x = Math.PI * 0.5;
  collarBand.position.set(0, L.potBaseY + L.potH * 0.72, 0);
  animGroup.add(collarBand);

  const plaqueFrame = markNamedPart(makeMesh(
    'planter_front_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.012 * S, 0.005 * S, 1, 2.5)),
    matMetal
  ));
  plaqueFrame.position.set(0, L.potBaseY + L.potH * 0.48, L.rPotMid + 0.001 * S);
  animGroup.add(plaqueFrame);

  const matPlaqueDecal = makeCanvasDecal('mat_planter_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A332D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8F0E4';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOTANICA', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('OFFICE FLORA', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.20, transparent: false });
  mountSurfaceDecal('planter_plaque_label', plaqueFrame, matPlaqueDecal, [0.074 * S, 0.034 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const soilGeo = makeSmoothBlob(L.rPotTop - 0.016 * S, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.2, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
  });
  const soilMesh = markNamedPart(makeMesh('planter_soil_mound', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY + 0.008 * S, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const pebbleCoords = [
    [-0.075, 0.055, 0.022], [0.068, 0.072, 0.019], [-0.045, -0.078, 0.024],
    [0.082, -0.042, 0.020], [0.012, 0.088, 0.017], [-0.086, -0.015, 0.018]
  ];
  for (const [idx, [px, pz, pr]] of pebbleCoords.entries()) {
    const pGeo = makeSmoothBlob(pr * S, {
      wSeg: 8, hSeg: 6, amp: 0.09, freq: 2.6, scaleX: 1.25, scaleY: 0.58, scaleZ: 0.95, seed: 20 + idx
    });
    const pebble = makeMesh(`soil_pebble_${idx + 1}`, pGeo, matPebble);
    pebble.position.set(px * S, L.soilY + 0.018 * S, pz * S);
    pebble.rotation.y = rand() * Math.PI * 2;
    animGroup.add(pebble);
    pGeo.dispose();
  }

  const sensorX = 0.078 * S;
  const sensorZ = 0.062 * S;
  const sensorStake = makeMesh(
    'moisture_sensor_stake',
    makeRoundedBox(0.014 * S, 0.095 * S, 0.008 * S, 0.003 * S, 1, 2.5),
    matMetal
  );
  sensorStake.position.set(sensorX, L.soilY + 0.016 * S, sensorZ);
  const sensorHead = markNamedPart(makeMesh(
    'moisture_sensor_head',
    bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.042 * S, 0.016 * S, 0.005 * S, 1, 2.6)),
    matSensor
  ));
  sensorHead.position.set(sensorX, L.soilY + 0.072 * S, sensorZ);
  sensorHead.rotation.y = 0.45;
  const sensorLed = makeMesh('moisture_sensor_led', new THREE.SphereGeometry(0.0055 * S, 8, 6), matGlow, false);
  sensorLed.position.set(sensorX + 0.004 * S, L.soilY + 0.082 * S, sensorZ + 0.008 * S);
  animGroup.add(sensorStake, sensorHead, sensorLed);

  const leafShapePts = [
    [0, 0],
    [0.055 * S, 0.028 * S],
    [0.088 * S, 0.095 * S],
    [0.074 * S, 0.175 * S],
    [0.036 * S, 0.232 * S],
    [0, 0.265 * S],
    [-0.036 * S, 0.232 * S],
    [-0.074 * S, 0.175 * S],
    [-0.088 * S, 0.095 * S],
    [-0.055 * S, 0.028 * S]
  ];
  const baseLeafGeo = makeBeveledExtrude(leafShapePts, 0.009 * S, 0.0035 * S, {
    axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 1, smoothBevel: true
  });

  const leafConfigs = [
    { az: 0.15,  hFrac: 0.46, spread: 0.16, scaleL: 0.88, pitch: 0.56, young: false },
    { az: 1.38,  hFrac: 0.52, spread: 0.17, scaleL: 0.94, pitch: 0.50, young: false },
    { az: 2.62,  hFrac: 0.48, spread: 0.16, scaleL: 0.90, pitch: 0.54, young: false },
    { az: 3.88,  hFrac: 0.55, spread: 0.18, scaleL: 0.92, pitch: 0.48, young: false },
    { az: 5.14,  hFrac: 0.44, spread: 0.15, scaleL: 0.84, pitch: 0.58, young: false },
    { az: 0.72,  hFrac: 0.78, spread: 0.13, scaleL: 1.06, pitch: 0.36, young: false },
    { az: 1.98,  hFrac: 0.84, spread: 0.14, scaleL: 1.02, pitch: 0.34, young: false },
    { az: 3.24,  hFrac: 0.80, spread: 0.13, scaleL: 1.08, pitch: 0.38, young: false },
    { az: 4.52,  hFrac: 0.86, spread: 0.12, scaleL: 0.98, pitch: 0.32, young: true },
    { az: 5.76,  hFrac: 0.96, spread: 0.08, scaleL: 0.78, pitch: 0.24, young: true }
  ];

  for (const [idx, cfg] of leafConfigs.entries()) {
    const dirX = Math.sin(cfg.az);
    const dirZ = Math.cos(cfg.az);
    const stemH = L.foliageH * cfg.hFrac;
    const reach = cfg.spread * S;
    const baseR = 0.028 * S;

    const p0 = [dirX * baseR, L.soilY - 0.018 * S, dirZ * baseR];
    const p1 = [dirX * (baseR + reach * 0.35), L.soilY + stemH * 0.48, dirZ * (baseR + reach * 0.35)];
    const p2 = [dirX * (baseR + reach * 0.82), L.soilY + stemH * 0.88, dirZ * (baseR + reach * 0.82)];
    const p3 = [dirX * (baseR + reach), L.soilY + stemH, dirZ * (baseR + reach)];

    const stemGeo = makeTaperedTube([p0, p1, p2, p3], [0.0115 * S, 0.009 * S, 0.007 * S, 0.0055 * S], 8, 6);
    const stemMesh = makeMesh(`plant_stem_${idx + 1}`, stemGeo, matStem);
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const leafMat = cfg.young ? matLeafYoung : matLeafMain;
    const leafMesh = markNamedPart(makeMesh(`plant_leaf_${idx + 1}`, baseLeafGeo, leafMat));
    leafMesh.scale.set(cfg.scaleL, 1.0, cfg.scaleL);
    leafMesh.position.set(p3[0] - dirX * 0.012 * S, p3[1] - 0.004 * S, p3[2] - dirZ * 0.012 * S);
    leafMesh.rotation.order = 'YXZ';
    leafMesh.rotation.set(cfg.pitch + (rand() - 0.5) * 0.08, cfg.az, (rand() - 0.5) * 0.12);
    animGroup.add(leafMesh);
  }
  baseLeafGeo.dispose();

  const sproutPts = [
    [0, L.soilY - 0.015 * S, 0],
    [0.008 * S, L.soilY + L.foliageH * 0.28, -0.006 * S],
    [0.018 * S, L.soilY + L.foliageH * 0.56, 0.008 * S]
  ];
  const sproutGeo = makeTaperedTube(sproutPts, [0.011 * S, 0.014 * S, 0.003 * S], 8, 7);
  const sproutMesh = markNamedPart(makeMesh('plant_center_sprout', sproutGeo, matLeafYoung));
  animGroup.add(sproutMesh);
  sproutGeo.dispose();

  if (hasGrowLight) {
    const rodX = -0.065 * S;
    const rodZ = -0.082 * S;
    makeStrutBetween(
      'grow_light_post',
      [rodX, L.soilY - 0.03 * S, rodZ],
      [rodX, L.growLightY, rodZ],
      [0.0095 * S, 0.0075 * S],
      matMetal,
      { parent: animGroup, embed: 0.012 * S }
    );
    makeStrutBetween(
      'grow_light_arm',
      [rodX, L.growLightY, rodZ],
      [0, L.growLightY, -0.082 * S],
      0.007 * S,
      matMetal,
      { parent: animGroup, embed: 0.010 * S }
    );

    const haloR = 0.092 * S;
    const haloFrame = markNamedPart(makeMesh(
      'grow_light_halo_frame',
      new THREE.TorusGeometry(haloR, 0.011 * S, 10, 24),
      matMetal
    ));
    haloFrame.rotation.x = Math.PI * 0.5;
    haloFrame.position.set(0, L.growLightY, 0.006 * S);

    const haloDiffuser = markNamedPart(makeMesh(
      'grow_light_halo_led',
      new THREE.TorusGeometry(haloR, 0.0065 * S, 8, 24),
      matGlow,
      false
    ));
    haloDiffuser.rotation.x = Math.PI * 0.5;
    haloDiffuser.position.set(0, L.growLightY - 0.007 * S, 0.006 * S);
    animGroup.add(haloFrame, haloDiffuser);
  }

  addSocket('top_stack', animGroup, [0, L.soilY + L.foliageH + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.soilY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_office_potted_plant',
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