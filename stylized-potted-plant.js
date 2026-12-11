// Asset: stylized_potted_plant | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted ceramic planter on optional mid-century walnut stand with layered tropical foliage, river pebbles, blooms, and night fairy lights.

export const meta = {
  id: 'stylized_potted_plant',
  name: 'Stylized Potted Plant',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.44,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'decorative_foliage', 'customizable_colorway'],
  sceneTags: ['plant', 'potted_plant', 'interior', 'monstera', 'ceramic', 'decor', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Soil bed center for small decorative stakes, garden ornaments, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_monstera',
      options: ['terracotta_monstera', 'sage_ceramic', 'cobalt_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    foliageDensity: {
      type: 'number',
      group: 'proportion',
      default: 10,
      min: 6,
      max: 14,
      step: 2
    },
    hasWoodStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBloomsAndLights: {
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
      label: 'Terracotta Monstera on Stand',
      values: { colorway: 'terracotta_monstera', accentColor: '', foliageDensity: 10, hasWoodStand: true, hasBloomsAndLights: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Tabletop Pot',
      values: { colorway: 'sage_ceramic', accentColor: '', foliageDensity: 6, hasWoodStand: false, hasBloomsAndLights: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cobalt Studio Planter',
      values: { colorway: 'cobalt_studio', accentColor: '', foliageDensity: 14, hasWoodStand: true, hasBloomsAndLights: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cozy Night Fairy-Light Planter',
      values: { colorway: 'terracotta_monstera', accentColor: '#FF9E2C', foliageDensity: 10, hasWoodStand: true, hasBloomsAndLights: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Lush Floor Ceramic Planter',
      values: { colorway: 'sage_ceramic', accentColor: '#FF8A80', foliageDensity: 12, hasWoodStand: false, hasBloomsAndLights: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'ceramic_watering_can',
    'midcentury_side_table',
    'hanging_macrame_planter',
    'wooden_plant_shelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_monstera', 'sage_ceramic', 'cobalt_studio'], 'terracotta_monstera');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const foliageDensity = clampInt(options.foliageDensity, 6, 14, 10);
  const hasWoodStand = options.hasWoodStand !== undefined ? Boolean(options.hasWoodStand) : true;
  const hasBloomsAndLights = options.hasBloomsAndLights !== undefined ? Boolean(options.hasBloomsAndLights) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, foliageDensity, hasWoodStand, hasBloomsAndLights, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    terracotta_monstera: {
      pot: '#C86D4A', potTrim: '#FFF2E0', wood: '#7E522E', brass: '#D4A24C',
      soil: '#4A3628', pebble: '#B8AEA2', leaf: '#3B8C52', leafYoung: '#63B55B',
      stem: '#2E6F40', bloom: '#FF7A70', glow: '#FFAE42'
    },
    sage_ceramic: {
      pot: '#7FA38D', potTrim: '#F4EDE1', wood: '#B99266', brass: '#D8AD5C',
      soil: '#463529', pebble: '#CEC6B8', leaf: '#2F7D4C', leafYoung: '#5EB06A',
      stem: '#27623C', bloom: '#F5B841', glow: '#FFF0A6'
    },
    cobalt_studio: {
      pot: '#2F5FA8', potTrim: '#EEF3F8', wood: '#5A3A22', brass: '#C6D1DC',
      soil: '#3D2E25', pebble: '#9DA6B0', leaf: '#2D8556', leafYoung: '#56B87A',
      stem: '#236342', bloom: '#FF5C8A', glow: '#66E3FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_monstera;
  const bloomHex = resolveHex(accentColor, pal.bloom);
  const glowHex = resolveHex(accentColor, pal.glow);

  const standLift = hasWoodStand ? 0.20 * S : 0;
  const saucerH = 0.036 * S;
  const potH = 0.34 * S;
  const potBaseY = standLift + saucerH * 0.62;
  const potRimY = potBaseY + potH;
  const soilY = potRimY - 0.042 * S;
  const rSaucer = 0.175 * S;
  const rPotBot = 0.135 * S;
  const rPotBelly = 0.215 * S;
  const rPotRim = 0.195 * S;
  const rStandSpread = 0.225 * S;
  const rLegBot = 0.015 * S;
  const rLegTop = 0.022 * S;

  const L = strictLayout({
    S, standLift, saucerH, potH, potBaseY, potRimY, soilY,
    rSaucer, rPotBot, rPotBelly, rPotRim, rStandSpread, rLegBot, rLegTop,
    foliageDensity, hasWoodStand, hasBloomsAndLights
  });

  const matPot = makeMat('mat_plant_pot', 'primary_surface', {
    color: pal.pot, roughness: 0.44, metalness: 0.04,
    aoBottom: 0.72, aoTop: 1.04
  });
  const matPotTrim = makeMat('mat_plant_pot_trim', 'secondary_trim', {
    color: pal.potTrim, roughness: 0.54, metalness: 0.03
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSoil = makeMat('mat_plant_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone'
  });
  const matPebble = makeMat('mat_plant_pebble', 'stone_mineral', {
    color: pal.pebble, roughness: 0.84, metalness: 0.02, microKind: 'stone'
  });
  const matStem = makeMat('mat_plant_stem', 'organic_skin', {
    color: pal.stem, roughness: 0.62, metalness: 0.02
  });
  const matLeaf = makeMat('mat_plant_leaf', 'organic_skin', {
    color: pal.leaf, roughness: 0.42, metalness: 0.02,
    aoBottom: 0.76, aoTop: 1.06
  });
  const matLeafYoung = makeMat('mat_plant_leaf_young', 'cloth_accent', {
    color: pal.leafYoung, roughness: 0.46, metalness: 0.02
  });
  const matBloom = makeMat('mat_plant_bloom', 'cloth_accent', {
    color: bloomHex, roughness: 0.50, metalness: 0.02
  });
  const matGlow = makeMat('mat_plant_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_monstera;
    const bHex = rHex(applied.accentColor, p.bloom);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plant_pot) matByName.mat_plant_pot.color.set(p.pot);
    if (matByName.mat_plant_pot_trim) matByName.mat_plant_pot_trim.color.set(p.potTrim);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_plant_soil) matByName.mat_plant_soil.color.set(p.soil);
    if (matByName.mat_plant_pebble) matByName.mat_plant_pebble.color.set(p.pebble);
    if (matByName.mat_plant_stem) matByName.mat_plant_stem.color.set(p.stem);
    if (matByName.mat_plant_leaf) matByName.mat_plant_leaf.color.set(p.leaf);
    if (matByName.mat_plant_leaf_young) matByName.mat_plant_leaf_young.color.set(p.leafYoung);
    if (matByName.mat_plant_bloom) matByName.mat_plant_bloom.color.set(bHex);
    if (matByName.mat_plant_glow) {
      matByName.mat_plant_glow.color.set(gHex);
      setDayEmissive(matByName.mat_plant_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_plant_glow, gHex, 1.55);
    }
  });

  const potGroup = makeGroup('planter_base_group');
  const canopyGroup = makeGroup('foliage_canopy_group');
  animGroup.add(potGroup, canopyGroup);

  if (L.hasWoodStand) {
    const legSeg = lodSeg(10, 8);
    const legTopY = L.potBaseY + L.potH * 0.42;
    const crossbarY = L.standLift - 0.012 * S;
    const legFootGeo = makeLatheProfile([
      [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.12, 0.042 * S], [0, 0.042 * S]
    ], legSeg);
    const boltGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const botX = ca * L.rStandSpread, botZ = sa * L.rStandSpread;
      const topX = ca * (L.rPotBelly + 0.012 * S), topZ = sa * (L.rPotBelly + 0.012 * S);

      makeStrutBetween(
        `stand_leg_${i + 1}`,
        [botX, 0.025 * S, botZ],
        [topX, legTopY, topZ],
        [L.rLegBot * 1.05, L.rLegTop],
        matWood,
        { parent: potGroup, embedA: 0.012 * S, embedB: 0.004 * S, radialSeg: legSeg }
      );

      const ferrule = makeMesh(`stand_ferrule_${i + 1}`, legFootGeo, matBrass);
      ferrule.position.set(botX, 0, botZ);
      potGroup.add(ferrule);

      const bolt = makeMesh(`stand_bolt_${i + 1}`, boltGeo, matBrass);
      bolt.position.set(
        ca * (L.rStandSpread * 0.52 + (L.rPotBelly + 0.012 * S) * 0.48) + ca * 0.016 * S,
        crossbarY,
        sa * (L.rStandSpread * 0.52 + (L.rPotBelly + 0.012 * S) * 0.48) + sa * 0.016 * S
      );
      potGroup.add(bolt);

      const cap = makeMesh(`stand_leg_cap_${i + 1}`, boltGeo, matBrass);
      cap.scale.set(1.35, 0.75, 1.35);
      cap.position.set(topX, legTopY + 0.004 * S, topZ);
      potGroup.add(cap);
    }
    legFootGeo.dispose();
    boltGeo.dispose();

    const barSpan = (L.rStandSpread + L.rPotBelly) * 0.96;
    const crossA = markNamedPart(makeMesh('stand_crossbar_a', bakeConvexEdgeHighlight(makeRoundedBox(barSpan, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.6)), matWood));
    crossA.position.set(0, crossbarY, 0);
    crossA.rotation.y = Math.PI * 0.25;
    const crossB = makeMesh('stand_crossbar_b', bakeConvexEdgeHighlight(makeRoundedBox(barSpan, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.6)), matWood);
    crossB.position.set(0, crossbarY - 0.010 * S, 0);
    crossB.rotation.y = -Math.PI * 0.25;
    potGroup.add(crossA, crossB);
  }

  const potSeg = lodSeg(20, 14);
  const saucerGeo = makeLatheProfile([
    [0, 0],
    [L.rSaucer * 0.82, 0],
    [L.rSaucer, L.saucerH * 0.72],
    [L.rSaucer * 0.96, L.saucerH],
    [L.rSaucer * 0.86, L.saucerH * 0.85],
    [L.rPotBot * 0.90, L.saucerH * 0.45],
    [0, L.saucerH * 0.45]
  ], potSeg);
  const saucerMesh = markNamedPart(makeMesh('planter_saucer', saucerGeo, matPotTrim));
  saucerMesh.position.set(0, L.standLift, 0);
  potGroup.add(saucerMesh);
  saucerGeo.dispose();

  const potGeo = makeLatheProfile([
    [0, 0],
    [L.rPotBot, 0],
    [L.rPotBot * 1.15, L.potH * 0.14],
    [L.rPotBelly * 0.96, L.potH * 0.40],
    [L.rPotBelly, L.potH * 0.62],
    [L.rPotRim * 0.96, L.potH * 0.84],
    [L.rPotRim * 1.04, L.potH * 0.92],
    [L.rPotRim * 1.03, L.potH],
    [L.rPotRim * 0.90, L.potH],
    [L.rPotRim * 0.86, L.potH * 0.86],
    [L.rPotRim * 0.82, L.potH * 0.76],
    [0, L.potH * 0.76]
  ], potSeg);
  const potMesh = markNamedPart(makeMesh('planter_pot_body', potGeo, matPot));
  potMesh.position.set(0, L.potBaseY, 0);
  potGroup.add(potMesh);
  potGeo.dispose();

  const bandGeo = makeLatheProfile([
    [0, 0],
    [L.rPotBelly + 0.006 * S, 0],
    [L.rPotBelly + 0.008 * S, 0.022 * S],
    [L.rPotBelly + 0.006 * S, 0.044 * S],
    [0, 0.044 * S]
  ], potSeg);
  const bandMesh = markNamedPart(makeMesh('planter_collar_band', bandGeo, matPotTrim));
  bandMesh.position.set(0, L.potBaseY + L.potH * 0.56, 0);
  potGroup.add(bandMesh);
  bandGeo.dispose();

  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.056 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const frontPlaque = markNamedPart(makeMesh('planter_front_plaque', plaqueFrameGeo, matBrass));
  frontPlaque.position.set(0, L.potBaseY + L.potH * 0.62, L.rPotBelly + 0.011 * S);
  potGroup.add(frontPlaque);

  const rearPlaque = makeMesh('planter_rear_seal', plaqueFrameGeo, matBrass);
  rearPlaque.scale.set(0.68, 0.68, 0.85);
  rearPlaque.position.set(0, L.potBaseY + L.potH * 0.62, -(L.rPotBelly + 0.010 * S));
  potGroup.add(rearPlaque);
  plaqueFrameGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_botanical_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B8C52';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2E6F40';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOTANICA', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('planter_front_label', frontPlaque, matLabelDecal, [0.090 * S, 0.044 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: potGroup
  });

  const soilGeo = makeSmoothBlob(L.rPotRim * 0.86, {
    wSeg: 14, hSeg: 8, amp: 0.06, freq: 3.4, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
  });
  const soilMesh = markNamedPart(makeMesh('planter_soil_mound', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY, 0);
  potGroup.add(soilMesh);
  soilGeo.dispose();

  const pebbleGeo = makeSmoothBlob(0.024 * S, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.95, seed: 23
  });
  for (let pIdx = 0; pIdx < 8; pIdx++) {
    const pAng = pIdx * 2.39996 + 0.4;
    const pRad = (0.045 + (pIdx % 3) * 0.036) * S;
    const peb = makeMesh(`soil_pebble_${pIdx + 1}`, pebbleGeo, matPebble);
    peb.position.set(Math.cos(pAng) * pRad, L.soilY + 0.012 * S, Math.sin(pAng) * pRad);
    peb.rotation.set((rand() - 0.5) * 0.25, pAng, (rand() - 0.5) * 0.25);
    peb.scale.setScalar(0.82 + (pIdx % 4) * 0.14);
    potGroup.add(peb);
  }
  pebbleGeo.dispose();

  const stakeMesh = markNamedPart(makeMesh('botanical_care_stake', bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.145 * S, 0.008 * S, 0.003 * S, 1, 2.4)), matWood));
  stakeMesh.position.set(L.rPotRim * 0.48, L.soilY + 0.055 * S, L.rPotRim * 0.34);
  stakeMesh.rotation.set(0.14, -0.45, -0.18);
  potGroup.add(stakeMesh);

  const leafShapePts = [
    [0, 0],
    [0.042 * S, 0.016 * S],
    [0.088 * S, 0.068 * S],
    [0.095 * S, 0.138 * S],
    [0.062 * S, 0.205 * S],
    [0, 0.258 * S],
    [-0.062 * S, 0.205 * S],
    [-0.095 * S, 0.138 * S],
    [-0.088 * S, 0.068 * S],
    [-0.042 * S, 0.016 * S]
  ];
  const heroLeafGeo = makeBeveledExtrude(leafShapePts, 0.007 * S, 0.003 * S, {
    axis: 'y', cornerRadius: 0.014 * S, cornerSegments: 1, bevelSegments: 1
  });
  const midribGeo = makeRoundedBox(0.009 * S, 0.009 * S, 0.195 * S, 0.003 * S, 1, 2.4);

  const goldenAngle = 2.3999632;
  const stemRadialSeg = lodSeg(6, 5);
  const stemTubularSeg = lodSeg(7, 5);

  for (let i = 0; i < L.foliageDensity; i++) {
    const u = i / Math.max(1, L.foliageDensity - 1);
    const isInner = i < Math.ceil(L.foliageDensity * 0.38);
    const az = i * goldenAngle + 0.25;
    const ca = Math.cos(az), sa = Math.sin(az);

    const rootR = (isInner ? 0.024 + u * 0.025 : 0.042 + (i % 3) * 0.022) * S;
    const stemH = (isInner ? 0.38 + (i % 3) * 0.065 : 0.23 + (i % 4) * 0.055) * S;
    const reachR = (isInner ? 0.11 + (i % 3) * 0.045 : 0.21 + (i % 3) * 0.055) * S;

    const p0 = [ca * rootR, L.soilY - 0.025 * S, sa * rootR];
    const p1 = [ca * (rootR + reachR * 0.34), L.soilY + stemH * 0.56, sa * (rootR + reachR * 0.34)];
    const p2 = [ca * (rootR + reachR * 0.78), L.soilY + stemH * 0.94, sa * (rootR + reachR * 0.78)];
    const p3 = [ca * (rootR + reachR), L.soilY + stemH * (isInner ? 1.02 : 0.86), sa * (rootR + reachR)];

    const stemGeo = makeTaperedTube([p0, p1, p2, p3], [0.011 * S, 0.0085 * S, 0.0065 * S, 0.005 * S], stemTubularSeg, stemRadialSeg);
    const stemMesh = makeMesh(`plant_stem_${i + 1}`, stemGeo, matStem);
    canopyGroup.add(stemMesh);
    stemGeo.dispose();

    const leafScale = (isInner ? 0.72 + (i % 2) * 0.14 : 0.94 + (i % 3) * 0.12);
    const leafMat = isInner ? matLeafYoung : matLeaf;
    const leafPivot = makeGroup(`leaf_holder_${i + 1}`);
    leafPivot.position.set(p3[0], p3[1], p3[2]);
    leafPivot.rotation.order = 'YXZ';
    const droopPitch = (isInner ? 0.28 : 0.62) + (rand() - 0.5) * 0.14;
    const microRoll = (rand() - 0.5) * 0.18;
    leafPivot.rotation.set(droopPitch, Math.atan2(ca, sa), microRoll);
    canopyGroup.add(leafPivot);

    const blade = markNamedPart(makeMesh(`plant_leaf_${i + 1}`, heroLeafGeo, leafMat));
    blade.scale.set(leafScale, 1.0, leafScale);
    blade.position.set(0, 0, -0.012 * S * leafScale);
    leafPivot.add(blade);

    const rib = makeMesh(`plant_leaf_midrib_${i + 1}`, midribGeo, matStem);
    rib.scale.set(leafScale, 1.0, leafScale);
    rib.position.set(0, 0.004 * S, 0.095 * S * leafScale);
    leafPivot.add(rib);
  }
  heroLeafGeo.dispose();
  midribGeo.dispose();

  if (L.hasBloomsAndLights) {
    const petalGeo = makeSmoothBlob(0.032 * S, {
      wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.2, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.35, seed: 31
    });
    const stamenGeo = makeLatheProfile([
      [0, 0], [0.007 * S, 0], [0.009 * S, 0.048 * S], [0.004 * S, 0.062 * S], [0, 0.065 * S]
    ], 8);

    const bloomAngles = [0.65, 2.75, 4.85];
    for (let b = 0; b < bloomAngles.length; b++) {
      const ba = bloomAngles[b];
      const ca = Math.cos(ba), sa = Math.sin(ba);
      const bH = (0.36 + b * 0.055) * S;
      const bR = (0.105 + (b % 2) * 0.035) * S;
      const bp0 = [ca * 0.025 * S, L.soilY - 0.02 * S, sa * 0.025 * S];
      const bp1 = [ca * bR * 0.55, L.soilY + bH * 0.62, sa * bR * 0.55];
      const bp2 = [ca * bR, L.soilY + bH, sa * bR];

      const bStemGeo = makeTaperedTube([bp0, bp1, bp2], [0.007 * S, 0.0055 * S, 0.0045 * S], 6, 6);
      const bStem = makeMesh(`bloom_stem_${b + 1}`, bStemGeo, matStem);
      canopyGroup.add(bStem);
      bStemGeo.dispose();

      const flowerNode = makeGroup(`bloom_head_${b + 1}`);
      flowerNode.position.set(bp2[0], bp2[1], bp2[2]);
      flowerNode.rotation.set(0.32, Math.atan2(ca, sa), 0);
      canopyGroup.add(flowerNode);

      const spathe = markNamedPart(makeMesh(`bloom_spathe_${b + 1}`, petalGeo, matBloom));
      spathe.position.set(0, 0.024 * S, -0.006 * S);
      const spadix = makeMesh(`bloom_spadix_${b + 1}`, stamenGeo, matBrass);
      spadix.position.set(0, 0.008 * S, 0.008 * S);
      spadix.rotation.x = 0.22;
      flowerNode.add(spathe, spadix);
    }
    petalGeo.dispose();
    stamenGeo.dispose();

    const wirePts = [];
    const bulbGeo = new THREE.SphereGeometry(0.0115 * S, 8, 6);
    const bulbCount = 6;
    for (let k = 0; k < bulbCount; k++) {
      const wa = (k / bulbCount) * Math.PI * 2 + 0.3;
      const wr = (0.145 + (k % 2) * 0.045) * S;
      const wy = L.soilY + (0.18 + (k % 3) * 0.075) * S;
      const wx = Math.cos(wa) * wr;
      const wz = Math.sin(wa) * wr;
      wirePts.push([wx, wy, wz]);

      const bulb = makeMesh(`fairy_bulb_${k + 1}`, bulbGeo, matGlow, false);
      bulb.position.set(wx, wy, wz);
      canopyGroup.add(bulb);
    }
    const wireGeo = makeTaperedTube(wirePts, 0.003 * S, 18, 5, { closed: true });
    const wireMesh = makeMesh('fairy_light_wire', wireGeo, matBrass);
    canopyGroup.add(wireMesh);
    wireGeo.dispose();
    bulbGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.soilY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(potGroup, {
    name: 'col_planter_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(canopyGroup, {
    name: 'col_planter_foliage',
    type: 'sphere',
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