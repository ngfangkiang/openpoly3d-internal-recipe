// Asset: cafe_potted_plant | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan cafe fiddle-leaf fig in a glazed ceramic planter with optional mid-century walnut stand and fairy lights.

export const meta = {
  id: 'cafe_potted_plant',
  name: 'Cafe Potted Plant',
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
  affordances: ['placeable_floor', 'interior_decor', 'customizable_colorway', 'ambient_lighting'],
  sceneTags: ['cafe', 'plant', 'interior', 'furniture', 'botanical', 'planter', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    soil_top_center: 'Top center of the planter soil bed for placing miniature garden charms or care tags',
    rim_hang_front: 'Front rim anchor on the ceramic planter for hanging small cafe signage or charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_walnut',
      options: ['terracotta_walnut', 'sage_birch', 'espresso_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plantHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.95,
      max: 1.65,
      step: 0.05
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Terracotta Cafe Fig',
      values: { colorway: 'terracotta_walnut', accentColor: '', plantHeight: 1.28, hasWoodStand: true, hasFairyLights: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tabletop Planter',
      values: { colorway: 'sage_birch', accentColor: '', plantHeight: 0.95, hasWoodStand: false, hasFairyLights: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Lobby Fiddle Fig',
      values: { colorway: 'espresso_brass', accentColor: '', plantHeight: 1.65, hasWoodStand: true, hasFairyLights: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm Evening Patio Fig',
      values: { colorway: 'terracotta_walnut', accentColor: '#FF9E2C', plantHeight: 1.35, hasWoodStand: true, hasFairyLights: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Floor Ceramic Monstera',
      values: { colorway: 'sage_birch', accentColor: '#FFE082', plantHeight: 1.15, hasWoodStand: false, hasFairyLights: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cafe_bistro_table',
    'cafe_espresso_counter',
    'cafe_bentwood_chair',
    'cafe_menu_chalkboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeCurvedPatch, makeSmoothBlob, makeFaceted, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_walnut', 'sage_birch', 'espresso_brass'], 'terracotta_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plantHeight = clamp(options.plantHeight, 0.95, 1.65, 1.28);
  const hasWoodStand = options.hasWoodStand !== undefined ? Boolean(options.hasWoodStand) : true;
  const hasFairyLights = options.hasFairyLights !== undefined ? Boolean(options.hasFairyLights) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, plantHeight, hasWoodStand, hasFairyLights, nightMode, scale: S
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
    terracotta_walnut: {
      pot: '#C66A4B', rim: '#F2E7D5', wood: '#7A4F2B', brass: '#D4A24C',
      leafDark: '#2E6E41', leafLight: '#5BA352', bark: '#6B4C35', glow: '#FF9E2C'
    },
    sage_birch: {
      pot: '#7B9A86', rim: '#F5EFE2', wood: '#CFAF82', brass: '#C9A86A',
      leafDark: '#2A6340', leafLight: '#63AD5B', bark: '#70543C', glow: '#FFE082'
    },
    espresso_brass: {
      pot: '#3E3633', rim: '#D8C7B2', wood: '#573720', brass: '#E0B253',
      leafDark: '#265D39', leafLight: '#4F944B', bark: '#5C402D', glow: '#FFAE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const standLiftY = hasWoodStand ? 0.16 * S : 0.022 * S;
  const potH = 0.34 * S;
  const potTopY = standLiftY + potH;
  const soilY = potTopY - 0.042 * S;
  const totalTopY = Math.max(potTopY + 0.42 * S, plantHeight * S);
  const canopySpanY = totalTopY - soilY;

  const L = strictLayout({
    S,
    hasWoodStand,
    hasFairyLights,
    standLiftY,
    standCrossY: 0.145 * S,
    standLegH: standLiftY + potH * 0.56,
    rStand: 0.215 * S,
    rLegTop: 0.019 * S,
    rLegBot: 0.014 * S,
    saucerH: 0.038 * S,
    rSaucer: 0.205 * S,
    potH,
    potTopY,
    soilY,
    totalTopY,
    canopySpanY,
    rPotBase: 0.155 * S,
    rPotBelly: 0.205 * S,
    rPotTop: 0.192 * S,
    rPotInner: 0.168 * S,
    rTrunkBase: 0.030 * S,
    rTrunkTop: 0.011 * S
  });

  const matPot = makeMat('mat_plant_pot', 'primary_surface', {
    color: pal.pot, roughness: 0.46, metalness: 0.04
  });
  const matRim = makeMat('mat_plant_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.38, metalness: 0.04
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matBark = makeMat('mat_plant_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.80, metalness: 0.02, microKind: 'bark'
  });
  const matSoil = makeMat('mat_plant_soil', 'stone_mineral', {
    color: '#3A2B22', roughness: 0.90, metalness: 0.0, microKind: 'stone'
  });
  const matPebble = makeMat('mat_plant_pebble', 'stone_mineral', {
    color: '#9B9486', roughness: 0.84, metalness: 0.02, microKind: 'stone'
  });
  const matLeafDark = makeMat('mat_leaf_dark', 'organic_skin', {
    color: pal.leafDark, roughness: 0.42, metalness: 0.02
  });
  const matLeafLight = makeMat('mat_leaf_light', 'organic_skin', {
    color: pal.leafLight, roughness: 0.38, metalness: 0.02
  });
  const matBrass = makeMat('mat_plant_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWire = makeMat('mat_fairy_wire', 'metal_hardware', {
    color: '#3B3530', roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
  });
  const matBulb = makeMat('mat_fairy_bulb', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matEmblemDecal = makeCanvasDecal('mat_pot_emblem_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7A4F2B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2E6E41';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.44, h * 0.48, w * 0.12, h * 0.22, -0.35, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#5BA352';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.58, h * 0.52, w * 0.10, h * 0.18, 0.42, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3E2B14';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.50, h * 0.76);
    ctx2d.lineTo(w * 0.50, h * 0.34);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.12, clipCircle: true });

  const matTagDecal = makeCanvasDecal('mat_care_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6EDD9';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8B5A32';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2E4A36';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FICUS', w * 0.5, h * 0.38, w - 44);
    ctx2d.fillStyle = '#8B5A32';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('CAFE BLEND', w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 128, roughness: 0.58, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plant_pot) matByName.mat_plant_pot.color.set(p.pot);
    if (matByName.mat_plant_rim) matByName.mat_plant_rim.color.set(p.rim);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_plant_bark) matByName.mat_plant_bark.color.set(p.bark);
    if (matByName.mat_leaf_dark) matByName.mat_leaf_dark.color.set(p.leafDark);
    if (matByName.mat_leaf_light) matByName.mat_leaf_light.color.set(p.leafLight);
    if (matByName.mat_plant_brass) matByName.mat_plant_brass.color.set(p.brass);
    if (matByName.mat_fairy_bulb) {
      matByName.mat_fairy_bulb.color.set(gHex);
      setDayEmissive(matByName.mat_fairy_bulb, gHex, 0.16);
      setNightEmissive(matByName.mat_fairy_bulb, gHex, 1.65);
    }
  });

  if (L.hasWoodStand) {
    const railSpan = L.rStand * 2.02;
    const railXGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpan, 0.032 * S, 0.030 * S, 0.008 * S, 2, roleProfile.smoothness));
    const railX = markNamedPart(makeMesh('stand_cross_x', railXGeo, matWood));
    railX.position.set(0, L.standCrossY, 0);
    animGroup.add(railX);
    railXGeo.dispose();

    const railZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.028 * S, railSpan, 0.008 * S, 2, roleProfile.smoothness));
    const railZ = markNamedPart(makeMesh('stand_cross_z', railZGeo, matWood));
    railZ.position.set(0, L.standCrossY - 0.006 * S, 0);
    animGroup.add(railZ);
    railZGeo.dispose();

    const legGeo = makeLatheProfile([
      [0, 0],
      [L.rLegBot, 0],
      [L.rLegBot * 1.15, 0.06 * S],
      [L.rLegTop, L.standLegH - 0.015 * S],
      [L.rLegTop * 0.72, L.standLegH],
      [0, L.standLegH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
      [0, 0],
      [L.rLegBot + 0.002 * S, 0],
      [L.rLegBot * 1.18 + 0.002 * S, 0.048 * S],
      [0, 0.048 * S]
    ], 12);
    const pinGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const lx = Math.cos(ang) * L.rStand;
      const lz = Math.sin(ang) * L.rStand;
      const leg = markNamedPart(makeMesh(`stand_leg_${i + 1}`, legGeo, matWood));
      leg.position.set(lx, 0, lz);
      const ferrule = makeMesh(`stand_ferrule_${i + 1}`, ferruleGeo, matBrass);
      ferrule.position.set(lx, 0, lz);
      const pin = makeMesh(`stand_brass_pin_${i + 1}`, pinGeo, matBrass);
      pin.position.set(lx * 1.04, L.standCrossY, lz * 1.04);
      animGroup.add(leg, ferrule, pin);

      makeStrutBetween(
        `stand_brace_${i + 1}`,
        [0, L.standCrossY, 0],
        [lx, L.standCrossY, lz],
        0.014 * S,
        matWood,
        { parent: animGroup, embed: 0.018 * S }
      );
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    pinGeo.dispose();
  } else {
    const saucerGeo = makeLatheProfile([
      [0, 0],
      [L.rSaucer * 0.86, 0],
      [L.rSaucer, L.saucerH * 0.75],
      [L.rSaucer * 0.98, L.saucerH],
      [L.rSaucer * 0.90, L.saucerH],
      [L.rSaucer * 0.82, L.saucerH * 0.42],
      [0, L.saucerH * 0.42]
    ], 24);
    const saucer = markNamedPart(makeMesh('pot_saucer', saucerGeo, matRim));
    saucer.position.set(0, 0, 0);
    animGroup.add(saucer);
    saucerGeo.dispose();

    const padGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.020 * S, 0.008 * S], [0, 0.008 * S]], 8);
    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3;
      const pad = makeMesh(`saucer_pad_${i + 1}`, padGeo, matBark);
      pad.position.set(Math.cos(ang) * L.rSaucer * 0.62, 0, Math.sin(ang) * L.rSaucer * 0.62);
      animGroup.add(pad);
    }
    padGeo.dispose();
  }

  const potGeo = makeLatheProfile([
    [0, 0],
    [L.rPotBase, 0],
    [L.rPotBase * 1.08, L.potH * 0.14],
    [L.rPotBelly, L.potH * 0.48],
    [L.rPotBelly * 0.99, L.potH * 0.78],
    [L.rPotTop * 1.03, L.potH * 0.93],
    [L.rPotTop, L.potH],
    [L.rPotInner, L.potH],
    [L.rPotInner * 0.98, L.potH * 0.76],
    [0, L.potH * 0.76]
  ], 28);
  const potMesh = markNamedPart(makeMesh('pot_body', potGeo, matPot));
  potMesh.position.set(0, L.standLiftY, 0);
  animGroup.add(potMesh);
  potGeo.dispose();

  const glazeBandGeo = makeLatheProfile([
    [0, L.potH * 0.74],
    [L.rPotBelly * 1.015, L.potH * 0.74],
    [L.rPotTop * 1.055, L.potH * 0.93],
    [L.rPotTop * 1.02, L.potH + 0.004 * S],
    [L.rPotInner * 0.985, L.potH + 0.004 * S],
    [L.rPotInner * 0.985, L.potH * 0.88],
    [0, L.potH * 0.88]
  ], 28);
  const glazeBand = markNamedPart(makeMesh('pot_glaze_band', glazeBandGeo, matRim));
  glazeBand.position.set(0, L.standLiftY, 0);
  animGroup.add(glazeBand);
  glazeBandGeo.dispose();

  const brassBandGeo = new THREE.TorusGeometry(L.rPotBelly * 1.006, 0.0065 * S, 8, 28);
  const brassBand = markNamedPart(makeMesh('pot_brass_band', brassBandGeo, matBrass));
  brassBand.rotation.x = Math.PI * 0.5;
  brassBand.position.set(0, L.standLiftY + L.potH * 0.73, 0);
  animGroup.add(brassBand);
  brassBandGeo.dispose();

  const emblemGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.044 * S, -0.012 * S],
    [0.046 * S, 0.004 * S],
    [0.042 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 18);
  const frontEmblem = markNamedPart(makeMesh('pot_front_emblem', emblemGeo, matBrass));
  frontEmblem.rotation.x = Math.PI * 0.5;
  frontEmblem.position.set(0, L.standLiftY + L.potH * 0.50, L.rPotBelly - 0.003 * S);
  animGroup.add(frontEmblem);

  mountSurfaceDecal('pot_front_emblem_art', frontEmblem, matEmblemDecal, [0.072 * S, 0.072 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearStamp = makeMesh('pot_rear_stamp', emblemGeo, matRim);
  rearStamp.rotation.x = -Math.PI * 0.5;
  rearStamp.scale.set(0.62, 0.62, 0.62);
  rearStamp.position.set(0, L.standLiftY + L.potH * 0.44, -L.rPotBelly + 0.004 * S);
  animGroup.add(rearStamp);
  emblemGeo.dispose();

  const soilGeo = makeSmoothBlob(L.rPotInner * 0.96, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.4, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
  });
  const soilMesh = markNamedPart(makeMesh('soil_mound', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const pebbleGeo = makeFaceted(makeSmoothBlob(0.022 * S, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.15, scaleY: 0.65, scaleZ: 0.92, seed: 23
  }));
  const pebbleCoords = [
    [-0.085, 0.065, 0.95], [0.072, -0.078, 1.10], [-0.048, -0.092, 0.85],
    [0.095, 0.025, 0.90], [-0.105, -0.015, 1.05], [0.025, 0.098, 0.82]
  ];
  for (let i = 0; i < pebbleCoords.length; i++) {
    const [px, pz, ps] = pebbleCoords[i];
    const peb = makeMesh(`soil_pebble_${i + 1}`, pebbleGeo, matPebble);
    peb.position.set(px * S, L.soilY + 0.018 * S, pz * S);
    peb.rotation.set((rand() - 0.5) * 0.3, rand() * Math.PI * 2, (rand() - 0.5) * 0.3);
    peb.scale.setScalar(ps);
    animGroup.add(peb);
  }
  pebbleGeo.dispose();

  const tagBaseX = 0.092 * S;
  const tagBaseZ = 0.078 * S;
  const tagTopX = 0.112 * S;
  const tagTopY = L.soilY + 0.145 * S;
  const tagTopZ = 0.095 * S;
  makeStrutBetween(
    'care_tag_post',
    [tagBaseX, L.soilY - 0.015 * S, tagBaseZ],
    [tagTopX, tagTopY, tagTopZ],
    0.0055 * S,
    matBrass,
    { parent: animGroup, embed: 0.012 * S }
  );
  const tagBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.056 * S, 0.012 * S, 0.005 * S, 2, 2.5));
  const tagBoard = markNamedPart(makeMesh('care_tag_board', tagBoardGeo, matWood));
  tagBoard.position.set(tagTopX, tagTopY + 0.018 * S, tagTopZ);
  tagBoard.rotation.set(-0.22, 0.38, -0.06);
  animGroup.add(tagBoard);
  tagBoardGeo.dispose();

  mountSurfaceDecal('care_tag_label', tagBoard, matTagDecal, [0.090 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const collarGeo = makeSmoothBlob(L.rTrunkBase * 1.48, {
    wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.0, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.08, seed: 31
  });
  const rootCollar = makeMesh('trunk_root_collar', collarGeo, matBark);
  rootCollar.position.set(0, L.soilY + 0.014 * S, 0);
  animGroup.add(rootCollar);
  collarGeo.dispose();

  const mainTrunkPts = [
    [0, L.soilY - 0.035 * S, 0],
    [0.014 * S, L.soilY + L.canopySpanY * 0.24, 0.012 * S],
    [-0.018 * S, L.soilY + L.canopySpanY * 0.54, -0.014 * S],
    [0.010 * S, L.soilY + L.canopySpanY * 0.80, 0.008 * S],
    [0.004 * S, L.soilY + L.canopySpanY * 0.94, 0.002 * S]
  ];
  const mainTrunkGeo = makeTaperedTube(mainTrunkPts, [
    L.rTrunkBase, L.rTrunkBase * 0.84, L.rTrunkBase * 0.66, L.rTrunkTop * 1.35, L.rTrunkTop
  ], 18, 10);
  const mainTrunk = markNamedPart(makeMesh('plant_trunk_main', mainTrunkGeo, matBark));
  animGroup.add(mainTrunk);
  mainTrunkGeo.dispose();

  const branchSpecs = [
    {
      name: 'plant_branch_1',
      pts: [
        [0.006 * S, L.soilY + L.canopySpanY * 0.34, 0.004 * S],
        [0.095 * S, L.soilY + L.canopySpanY * 0.50, 0.075 * S],
        [0.165 * S, L.soilY + L.canopySpanY * 0.64, 0.115 * S]
      ],
      radii: [0.017 * S, 0.012 * S, 0.008 * S]
    },
    {
      name: 'plant_branch_2',
      pts: [
        [-0.012 * S, L.soilY + L.canopySpanY * 0.44, -0.008 * S],
        [-0.105 * S, L.soilY + L.canopySpanY * 0.60, 0.068 * S],
        [-0.175 * S, L.soilY + L.canopySpanY * 0.74, 0.095 * S]
      ],
      radii: [0.016 * S, 0.011 * S, 0.0075 * S]
    },
    {
      name: 'plant_branch_3',
      pts: [
        [-0.010 * S, L.soilY + L.canopySpanY * 0.48, -0.012 * S],
        [-0.078 * S, L.soilY + L.canopySpanY * 0.64, -0.108 * S],
        [-0.125 * S, L.soilY + L.canopySpanY * 0.78, -0.165 * S]
      ],
      radii: [0.016 * S, 0.011 * S, 0.0075 * S]
    },
    {
      name: 'plant_branch_4',
      pts: [
        [0.002 * S, L.soilY + L.canopySpanY * 0.58, -0.004 * S],
        [0.088 * S, L.soilY + L.canopySpanY * 0.74, -0.085 * S],
        [0.145 * S, L.soilY + L.canopySpanY * 0.86, -0.135 * S]
      ],
      radii: [0.014 * S, 0.010 * S, 0.007 * S]
    },
    {
      name: 'plant_shoot_side',
      pts: [
        [-0.032 * S, L.soilY - 0.015 * S, -0.020 * S],
        [-0.082 * S, L.soilY + L.canopySpanY * 0.22, -0.055 * S],
        [-0.125 * S, L.soilY + L.canopySpanY * 0.38, -0.068 * S]
      ],
      radii: [0.013 * S, 0.009 * S, 0.0065 * S]
    }
  ];

  for (const br of branchSpecs) {
    const bGeo = makeTaperedTube(br.pts, br.radii, 12, 8);
    const bMesh = markNamedPart(makeMesh(br.name, bGeo, matBark));
    animGroup.add(bMesh);
    bGeo.dispose();
  }

  const leafGeoLarge = makeCurvedPatch(0.145 * S, 0.205 * S, 0.007 * S, 1.8, 1.1, { segX: 6, segY: 8, oval: 0.88 });
  const leafGeoMed = makeCurvedPatch(0.115 * S, 0.165 * S, 0.006 * S, 2.0, 1.2, { segX: 6, segY: 8, oval: 0.86 });
  const leafGeoSmall = makeCurvedPatch(0.085 * S, 0.122 * S, 0.005 * S, 2.2, 1.3, { segX: 5, segY: 6, oval: 0.84 });

  const leafAnchors = [
    { stem: [-0.082 * S, L.soilY + L.canopySpanY * 0.24, -0.055 * S], yaw: 2.6, pitch: 0.82, size: 'med', light: false },
    { stem: [-0.125 * S, L.soilY + L.canopySpanY * 0.38, -0.068 * S], yaw: 3.3, pitch: 0.72, size: 'large', light: false },
    { stem: [0.095 * S, L.soilY + L.canopySpanY * 0.50, 0.075 * S], yaw: 0.65, pitch: 0.78, size: 'large', light: false },
    { stem: [0.165 * S, L.soilY + L.canopySpanY * 0.64, 0.115 * S], yaw: 0.92, pitch: 0.65, size: 'large', light: false },
    { stem: [0.140 * S, L.soilY + L.canopySpanY * 0.59, 0.098 * S], yaw: 0.18, pitch: 0.74, size: 'med', light: true },
    { stem: [-0.105 * S, L.soilY + L.canopySpanY * 0.60, 0.068 * S], yaw: -0.78, pitch: 0.76, size: 'large', light: false },
    { stem: [-0.175 * S, L.soilY + L.canopySpanY * 0.74, 0.095 * S], yaw: -1.12, pitch: 0.64, size: 'large', light: false },
    { stem: [-0.142 * S, L.soilY + L.canopySpanY * 0.68, 0.082 * S], yaw: -0.35, pitch: 0.70, size: 'med', light: true },
    { stem: [-0.078 * S, L.soilY + L.canopySpanY * 0.64, -0.108 * S], yaw: -2.25, pitch: 0.75, size: 'large', light: false },
    { stem: [-0.125 * S, L.soilY + L.canopySpanY * 0.78, -0.165 * S], yaw: -2.65, pitch: 0.66, size: 'large', light: false },
    { stem: [-0.102 * S, L.soilY + L.canopySpanY * 0.71, -0.138 * S], yaw: -1.78, pitch: 0.72, size: 'med', light: true },
    { stem: [0.088 * S, L.soilY + L.canopySpanY * 0.74, -0.085 * S], yaw: 2.15, pitch: 0.72, size: 'large', light: false },
    { stem: [0.145 * S, L.soilY + L.canopySpanY * 0.86, -0.135 * S], yaw: 2.55, pitch: 0.62, size: 'med', light: true },
    { stem: [0.115 * S, L.soilY + L.canopySpanY * 0.80, -0.108 * S], yaw: 1.55, pitch: 0.68, size: 'med', light: false },
    { stem: [0.010 * S, L.soilY + L.canopySpanY * 0.80, 0.008 * S], yaw: 0.22, pitch: 0.56, size: 'med', light: true },
    { stem: [0.008 * S, L.soilY + L.canopySpanY * 0.86, 0.005 * S], yaw: -1.35, pitch: 0.52, size: 'small', light: true },
    { stem: [0.006 * S, L.soilY + L.canopySpanY * 0.91, 0.003 * S], yaw: 1.88, pitch: 0.48, size: 'small', light: true },
    { stem: [0.004 * S, L.soilY + L.canopySpanY * 0.94, 0.002 * S], yaw: -2.95, pitch: 0.42, size: 'small', light: true }
  ];

  for (let i = 0; i < leafAnchors.length; i++) {
    const cfg = leafAnchors[i];
    const [sx, sy, sz] = cfg.stem;
    const petioleLen = (cfg.size === 'large' ? 0.068 : cfg.size === 'med' ? 0.056 : 0.044) * S;
    const leafHalfH = (cfg.size === 'large' ? 0.092 : cfg.size === 'med' ? 0.074 : 0.055) * S;
    const dx = Math.sin(cfg.yaw) * Math.sin(cfg.pitch);
    const dy = Math.cos(cfg.pitch);
    const dz = Math.cos(cfg.yaw) * Math.sin(cfg.pitch);

    const tipX = sx + dx * petioleLen;
    const tipY = sy + dy * petioleLen;
    const tipZ = sz + dz * petioleLen;

    makeStrutBetween(
      `leaf_petiole_${i + 1}`,
      [sx, sy, sz],
      [tipX, tipY, tipZ],
      0.0048 * S,
      matBark,
      { parent: animGroup, embed: 0.012 * S }
    );

    const geo = cfg.size === 'large' ? leafGeoLarge : cfg.size === 'med' ? leafGeoMed : leafGeoSmall;
    const mat = cfg.light ? matLeafLight : matLeafDark;
    const leaf = makeMesh(`plant_leaf_${i + 1}`, geo, mat);
    leaf.position.set(
      tipX + dx * (leafHalfH * 0.82),
      tipY + dy * (leafHalfH * 0.82),
      tipZ + dz * (leafHalfH * 0.82)
    );
    leaf.rotation.order = 'YXZ';
    leaf.rotation.set(cfg.pitch + (rand() - 0.5) * 0.14, cfg.yaw, (rand() - 0.5) * 0.22);
    animGroup.add(leaf);
  }
  leafGeoLarge.dispose();
  leafGeoMed.dispose();
  leafGeoSmall.dispose();

  if (L.hasFairyLights) {
    const wirePts = [
      [0.012 * S, L.soilY + L.canopySpanY * 0.24, 0.018 * S],
      [0.095 * S, L.soilY + L.canopySpanY * 0.48, 0.082 * S],
      [0.020 * S, L.soilY + L.canopySpanY * 0.56, 0.115 * S],
      [-0.105 * S, L.soilY + L.canopySpanY * 0.59, 0.076 * S],
      [-0.118 * S, L.soilY + L.canopySpanY * 0.63, -0.048 * S],
      [-0.078 * S, L.soilY + L.canopySpanY * 0.65, -0.112 * S],
      [0.045 * S, L.soilY + L.canopySpanY * 0.72, -0.105 * S],
      [0.095 * S, L.soilY + L.canopySpanY * 0.76, -0.068 * S],
      [0.016 * S, L.soilY + L.canopySpanY * 0.81, 0.014 * S]
    ];
    const wireGeo = makeTaperedTube(wirePts, 0.0028 * S, 24, 6);
    const wireMesh = markNamedPart(makeMesh('fairy_light_wire', wireGeo, matWire, false));
    animGroup.add(wireMesh);
    wireGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(0.0135 * S, 8, 6);
    const capGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.006 * S, 0.010 * S], [0, 0.010 * S]], 8);
    for (let i = 1; i < wirePts.length; i++) {
      const [bx, by, bz] = wirePts[i];
      const cap = makeMesh(`fairy_cap_${i}`, capGeo, matBrass, false);
      cap.position.set(bx, by - 0.008 * S, bz);
      const bulb = makeMesh(`fairy_bulb_${i}`, bulbGeo, matBulb, false);
      bulb.position.set(bx, by - 0.018 * S, bz);
      animGroup.add(cap, bulb);
    }
    bulbGeo.dispose();
    capGeo.dispose();
  }

  addSocket('soil_top_center', animGroup, [0, L.soilY + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('rim_hang_front', animGroup, [0, L.potTopY - 0.02 * S, L.rPotTop + 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(potMesh, {
    name: 'col_planter_base',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_plant_overall',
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