// Asset: park_planter | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Park Planter with stepped stone plinth, hollow trough, cloud-puff foliage, asymmetric sapling & solar bollards.

export const meta = {
  id: 'park_planter',
  name: 'Stylized Park Planter',
  pack: 'nature',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'night_lamps', 'customizable_colorway', 'equippable_sockets'],
  sceneTags: ['park', 'planter', 'garden', 'foliage', 'nature', 'streetscape', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ground-level anchor for park signage, watering cans, or small garden props',
    top_stack: 'Upper foliage canopy center for perched birds, butterflies, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'botanical_cedar',
      options: ['botanical_cedar', 'granite_civic', 'terracotta_plaza']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    planterWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.10,
      max: 2.10,
      step: 0.10
    },
    hasOrnamentalTree: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSolarLamps: {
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
      label: 'Botanical Cedar Planter',
      values: { colorway: 'botanical_cedar', accentColor: '', planterWidth: 1.50, hasOrnamentalTree: true, hasSolarLamps: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Flower Box',
      values: { colorway: 'terracotta_plaza', accentColor: '', planterWidth: 1.10, hasOrnamentalTree: false, hasSolarLamps: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Civic Boulevard Planter',
      values: { colorway: 'granite_civic', accentColor: '', planterWidth: 2.10, hasOrnamentalTree: true, hasSolarLamps: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Solar Garden Planter',
      values: { colorway: 'granite_civic', accentColor: '#FF9E2C', planterWidth: 1.60, hasOrnamentalTree: true, hasSolarLamps: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Low Hedge Planter',
      values: { colorway: 'terracotta_plaza', accentColor: '#FF6B9D', planterWidth: 1.80, hasOrnamentalTree: false, hasSolarLamps: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'park_wooden_bench',
    'park_cast_iron_lamp',
    'park_stone_fountain',
    'park_litter_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeSmoothBlob, makeStrutBetween, makeBranchingTree, makeGroundFoliageClump,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['botanical_cedar', 'granite_civic', 'terracotta_plaza'], 'botanical_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const planterWidth = clamp(options.planterWidth, 1.10, 2.10, 1.50);
  const hasOrnamentalTree = options.hasOrnamentalTree !== undefined ? Boolean(options.hasOrnamentalTree) : true;
  const hasSolarLamps = options.hasSolarLamps !== undefined ? Boolean(options.hasSolarLamps) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, planterWidth, hasOrnamentalTree, hasSolarLamps, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    botanical_cedar: {
      stone: '#8B929B', wood: '#9C6B3F', darkWood: '#6B4424', soil: '#4B3626',
      leafDeep: '#2E6F40', leafBright: '#56A846', flower: '#FF708D', flowerCore: '#FFD166',
      metal: '#3A414A', brass: '#D4A24C', lamp: '#FF9E2C', crestBg: '#2E5E3E'
    },
    granite_civic: {
      stone: '#767E8A', wood: '#6E5A49', darkWood: '#4C3D31', soil: '#463325',
      leafDeep: '#2A6344', leafBright: '#4FA052', flower: '#7B8CDE', flowerCore: '#FFF1A8',
      metal: '#323842', brass: '#C8A45D', lamp: '#FFAE42', crestBg: '#36495E'
    },
    terracotta_plaza: {
      stone: '#C67B58', wood: '#A86E42', darkWood: '#784828', soil: '#523828',
      leafDeep: '#35743E', leafBright: '#68B24B', flower: '#FFA94D', flowerCore: '#FFF6E5',
      metal: '#423A36', brass: '#DFAA4E', lamp: '#FFB347', crestBg: '#8A4832'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.botanical_cedar;
  const flowerHex = resolveHex(accentColor, pal.flower);
  const lampHex = resolveHex(accentColor, pal.lamp);

  const troughW = planterWidth * S;
  const troughD = 0.78 * S;
  const troughH = 0.50 * S;
  const plinthH = 0.10 * S;
  const plinthW = troughW + 0.14 * S;
  const plinthD = troughD + 0.14 * S;
  const rimH = 0.082 * S;
  const rimW = troughW + 0.095 * S;
  const rimD = troughD + 0.095 * S;
  const troughBaseY = plinthH - 0.012 * S;
  const troughTopY = troughBaseY + troughH;
  const rimTopY = troughTopY + rimH * 0.78;
  const innerW = troughW - 0.18 * S;
  const innerD = troughD - 0.18 * S;
  const soilY = troughTopY - 0.032 * S;
  const L = strictLayout({
    S, troughW, troughD, troughH, plinthH, plinthW, plinthD,
    rimH, rimW, rimD, troughBaseY, troughTopY, rimTopY, innerW, innerD, soilY,
    hasOrnamentalTree, hasSolarLamps
  });

  const matStone = makeMat('mat_planter_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
  const matSoil = makeMat('mat_planter_soil', 'stone_mineral', { color: pal.soil, roughness: 0.92, metalness: 0.0, aoBottom: 0.48 });
  const matWood = makeMat('mat_planter_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
  const matBark = makeMat('mat_planter_bark', 'wood_natural', { color: pal.darkWood, roughness: 0.86, metalness: 0.02, microKind: 'bark' });
  const matLeafDeep = makeMat('mat_planter_leaf_deep', 'primary_surface', { color: pal.leafDeep, roughness: 0.78, metalness: 0.02 });
  const matLeafBright = makeMat('mat_planter_leaf_bright', 'primary_surface', { color: pal.leafBright, roughness: 0.72, metalness: 0.02 });
  const matFlower = makeMat('mat_planter_flower', 'cloth_accent', { color: flowerHex, roughness: 0.46, metalness: 0.04 });
  const matFlowerCore = makeMat('mat_planter_flower_core', 'secondary_trim', { color: pal.flowerCore, roughness: 0.42, metalness: 0.06 });
  const matMetal = makeMat('mat_planter_metal', 'metal_hardware', { color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
  const matBrass = makeMat('mat_planter_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
  const matGlass = makeMat('mat_planter_glass', 'glass_clear', {
    color: '#D6F0FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLampCore = makeMat('mat_planter_lamp_core', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.08,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.18,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.botanical_cedar;
    const fHex = rHex(applied.accentColor, p.flower);
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_planter_stone) matByName.mat_planter_stone.color.set(p.stone);
    if (matByName.mat_planter_soil) matByName.mat_planter_soil.color.set(p.soil);
    if (matByName.mat_planter_wood) matByName.mat_planter_wood.color.set(p.wood);
    if (matByName.mat_planter_bark) matByName.mat_planter_bark.color.set(p.darkWood);
    if (matByName.mat_planter_leaf_deep) matByName.mat_planter_leaf_deep.color.set(p.leafDeep);
    if (matByName.mat_planter_leaf_bright) matByName.mat_planter_leaf_bright.color.set(p.leafBright);
    if (matByName.mat_planter_flower) matByName.mat_planter_flower.color.set(fHex);
    if (matByName.mat_planter_flower_core) matByName.mat_planter_flower_core.color.set(p.flowerCore);
    if (matByName.mat_planter_metal) matByName.mat_planter_metal.color.set(p.metal);
    if (matByName.mat_planter_brass) matByName.mat_planter_brass.color.set(p.brass);
    if (matByName.mat_planter_lamp_core) {
      matByName.mat_planter_lamp_core.color.set(lHex);
      setDayEmissive(matByName.mat_planter_lamp_core, lHex, 0.18);
      setNightEmissive(matByName.mat_planter_lamp_core, lHex, 1.55);
    }
  });

  const boxParts = [];
  const foliageParts = [];

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 2, 2.45));
  const plinthMesh = markNamedPart(makeMesh('planter_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  boxParts.push(plinthMesh);
  plinthGeo.dispose();

  const troughGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, 0.085 * S, L.troughH * 0.68, 0.018 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('planter_trough_body', troughGeo, matStone));
  troughMesh.position.set(0, L.troughBaseY + L.troughH * 0.5, 0);
  animGroup.add(troughMesh);
  boxParts.push(troughMesh);
  troughGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.rimW, L.rimH, L.rimD, 0.112 * S, L.rimH * 0.78, 0.018 * S, { upAxis: '+y' }));
  const rimMesh = markNamedPart(makeMesh('planter_coping_rim', rimGeo, matStone));
  rimMesh.position.set(0, L.troughTopY + L.rimH * 0.28, 0);
  animGroup.add(rimMesh);
  boxParts.push(rimMesh);
  rimGeo.dispose();

  const pilasterH = L.troughH - 0.032 * S;
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, pilasterH, 0.105 * S, 0.018 * S, 2, 2.5));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.052 * S, 0.118 * S, 0.010 * S, 1, 2.6));
  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.troughW * 0.5 - 0.036 * S);
      const pz = sz * (L.troughD * 0.5 - 0.036 * S);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pilaster = makeMesh(`planter_pilaster_${tag}`, pilasterGeo, matStone);
      pilaster.position.set(px, L.troughBaseY + L.troughH * 0.5, pz);
      animGroup.add(pilaster);

      const brkTop = makeMesh(`planter_bracket_top_${tag}`, bracketGeo, matMetal);
      brkTop.position.set(px, L.troughTopY - 0.062 * S, pz);
      const brkBot = makeMesh(`planter_bracket_bot_${tag}`, bracketGeo, matMetal);
      brkBot.position.set(px, L.troughBaseY + 0.062 * S, pz);
      animGroup.add(brkTop, brkBot);

      const rivet = makeMesh(`planter_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(px + sx * 0.02 * S, L.troughTopY - 0.062 * S, pz + sz * 0.058 * S);
      animGroup.add(rivet);
    }
  }
  pilasterGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  const slatSpanX = L.troughW - 0.21 * S;
  const slatSpanZ = L.troughD - 0.21 * S;
  const slatCount = 4;
  const slatH = 0.082 * S;
  const slatGap = (L.troughH - 0.09 * S - slatCount * slatH) / Math.max(1, slatCount - 1);
  const frontSlatGeo = makeRoundedBox(slatSpanX, slatH, 0.026 * S, 0.008 * S, 1, 2.5);
  const sideSlatGeo = makeRoundedBox(0.026 * S, slatH, slatSpanZ, 0.008 * S, 1, 2.5);

  for (let i = 0; i < slatCount; i++) {
    const sy = L.troughBaseY + 0.048 * S + slatH * 0.5 + i * (slatH + slatGap);
    for (const sz of [-1, 1]) {
      const slat = makeMesh(`planter_slat_${sz > 0 ? 'f' : 'b'}_${i + 1}`, frontSlatGeo, matWood);
      slat.position.set(0, sy, sz * (L.troughD * 0.5 + 0.009 * S));
      animGroup.add(slat);
    }
    for (const sx of [-1, 1]) {
      const slatS = makeMesh(`planter_slat_${sx > 0 ? 'l' : 'r'}_${i + 1}`, sideSlatGeo, matWood);
      slatS.position.set(sx * (L.troughW * 0.5 + 0.009 * S), sy, 0);
      animGroup.add(slatS);
    }
  }
  frontSlatGeo.dispose();
  sideSlatGeo.dispose();

  const rCrestDisk = 0.115 * S;
  const crestPlaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, 0], [rCrestDisk, 0], [rCrestDisk, 0.018 * S], [rCrestDisk * 0.88, 0.028 * S], [0, 0.028 * S]],
    18
  ));
  const matCrestDecal = makeCanvasDecal('mat_planter_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.crestBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6C068';
    ctx2d.lineWidth = 22;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#8AD16E';
    ctx2d.beginPath();
    ctx2d.ellipse(cx - 44, cy + 10, 56, 98, -0.45, 0, Math.PI * 2);
    ctx2d.ellipse(cx + 44, cy + 10, 56, 98, 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + 120);
    ctx2d.lineTo(cx, cy - 110);
    ctx2d.stroke();
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.22 });

  for (const sz of [1, -1]) {
    const plaque = makeMesh(`planter_crest_plaque_${sz > 0 ? 'f' : 'b'}`, crestPlaqueGeo, matBrass);
    plaque.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    plaque.position.set(0, L.troughBaseY + L.troughH * 0.5, sz * (L.troughD * 0.5 + 0.018 * S));
    animGroup.add(plaque);
    mountSurfaceDecal(`planter_crest_decal_${sz > 0 ? 'f' : 'b'}`, plaque, matCrestDecal, [rCrestDisk * 1.62, rCrestDisk * 1.62], {
      face: sz > 0 ? '+z' : '-z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  crestPlaqueGeo.dispose();

  const soilGeo = makeSmoothBlob(0.38 * S, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.6,
    scaleX: (L.innerW * 0.52) / (0.38 * S),
    scaleY: 0.24,
    scaleZ: (L.innerD * 0.52) / (0.38 * S),
    seed: 19
  });
  const soilMesh = markNamedPart(makeMesh('planter_soil_bed', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY - 0.02 * S, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const shrubCount = Math.max(3, Math.round(planterWidth * 2.6));
  const shrubSpanX = L.innerW * 0.72;
  for (let i = 0; i < shrubCount; i++) {
    const u = shrubCount === 1 ? 0.5 : i / (shrubCount - 1);
    const sx = (u - 0.5) * shrubSpanX + (rand() - 0.5) * 0.05 * S;
    const sz = ((i % 2 === 0 ? 1 : -1) * 0.11 + (rand() - 0.5) * 0.05) * S;
    const rShrub = (0.17 + (i % 3 === 1 ? 0.045 : 0.015) + rand() * 0.025) * S;
    const sGeo = makeSmoothBlob(rShrub, {
      wSeg: 12, hSeg: 9, amp: 0.12, freq: 3.1,
      scaleX: 1.18, scaleY: 0.84, scaleZ: 1.08, seed: 31 + i * 7
    });
    const sMat = i % 2 === 0 ? matLeafDeep : matLeafBright;
    const shrub = markNamedPart(makeMesh(`planter_shrub_${i + 1}`, sGeo, sMat));
    shrub.position.set(sx, L.soilY + rShrub * 0.54, sz);
    shrub.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI * 2, (rand() - 0.5) * 0.10);
    animGroup.add(shrub);
    foliageParts.push(shrub);
    sGeo.dispose();
  }

  const rFlower = 0.042 * S;
  const petalGeo = makeSmoothBlob(rFlower, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 4.5, scaleX: 1.15, scaleY: 0.52, scaleZ: 1.15, seed: 77 });
  const coreGeo = new THREE.SphereGeometry(rFlower * 0.44, 8, 6);
  const bloomCount = Math.max(5, Math.round(planterWidth * 4.0));
  for (let b = 0; b < bloomCount; b++) {
    const u = (b + 0.5) / bloomCount;
    const bx = (u - 0.5) * (L.innerW * 0.78) + (rand() - 0.5) * 0.04 * S;
    const bz = (b % 2 === 0 ? 0.14 : -0.13) * S + (rand() - 0.5) * 0.05 * S;
    const by = L.soilY + (0.19 + (b % 3) * 0.035) * S;
    const flower = makeMesh(`planter_bloom_${b + 1}`, petalGeo, matFlower);
    flower.position.set(bx, by, bz);
    flower.rotation.set((rand() - 0.5) * 0.32, rand() * Math.PI * 2, (rand() - 0.5) * 0.32);
    const fCore = makeMesh(`planter_bloom_core_${b + 1}`, coreGeo, matFlowerCore);
    fCore.position.set(0, rFlower * 0.32, 0);
    flower.add(fCore);
    animGroup.add(flower);
    foliageParts.push(flower);
  }
  petalGeo.dispose();
  coreGeo.dispose();

  for (const [ti, tx, tz] of [
    [1, -L.innerW * 0.34, L.innerD * 0.30],
    [2, L.innerW * 0.32, -L.innerD * 0.28],
    [3, 0.05 * S, L.innerD * 0.32]
  ]) {
    const tuft = makeGroundFoliageClump(`planter_grass_tuft_${ti}`, matLeafBright, {
      blades: 5, width: 0.16 * S, height: 0.17 * S, tiltDeg: 24, shadow: true
    });
    tuft.position.set(tx, L.soilY - 0.015 * S, tz);
    tuft.rotation.y = rand() * Math.PI * 2;
    animGroup.add(tuft);
    foliageParts.push(tuft);
  }

  if (L.hasOrnamentalTree) {
    const treeX = -L.innerW * 0.24;
    const treeZ = -L.innerD * 0.06;
    const treeH = 0.96 * S;
    const tree = makeBranchingTree('planter_sapling', matBark, {
      trunkHeight: treeH,
      baseRadius: 0.062 * S,
      rootFlare: 1.6,
      branchCount: 4,
      subBranches: 1,
      lean: 0.08,
      seed: 42
    });
    tree.group.position.set(treeX, L.soilY - 0.03 * S, treeZ);
    animGroup.add(tree.group);
    foliageParts.push(tree.trunkMesh);

    const canopyOffsets = [
      [0, 0.06 * S, 0, 0.30 * S, matLeafBright],
      [-0.17 * S, -0.05 * S, 0.10 * S, 0.23 * S, matLeafDeep],
      [0.18 * S, -0.03 * S, -0.08 * S, 0.24 * S, matLeafBright],
      [0.03 * S, 0.20 * S, -0.04 * S, 0.21 * S, matLeafBright]
    ];
    for (const [ci, [cx, cy, cz, rCanopy, cMat]] of canopyOffsets.entries()) {
      const cGeo = makeSmoothBlob(rCanopy, {
        wSeg: 12, hSeg: 9, amp: 0.11, freq: 2.9, scaleX: 1.18, scaleY: 0.86, scaleZ: 1.12, seed: 88 + ci * 13
      });
      const puff = markNamedPart(makeMesh(`planter_tree_canopy_${ci + 1}`, cGeo, cMat));
      puff.position.set(
        treeX + tree.canopyCenter[0] + cx,
        L.soilY - 0.03 * S + tree.canopyCenter[1] + cy,
        treeZ + tree.canopyCenter[2] + cz
      );
      puff.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
      animGroup.add(puff);
      foliageParts.push(puff);
      cGeo.dispose();
    }

    const stakeX = L.innerW * 0.28;
    const stakeZ = L.innerD * 0.24;
    makeStrutBetween('planter_plaque_stake', [stakeX, L.soilY - 0.04 * S, stakeZ], [stakeX, L.soilY + 0.24 * S, stakeZ], 0.014 * S, matMetal, {
      parent: animGroup, embed: 0.015 * S
    });
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.13 * S, 0.022 * S, 0.006 * S, 1, 2.6));
    const signBoard = markNamedPart(makeMesh('planter_botanical_plaque', signGeo, matWood));
    signBoard.position.set(stakeX, L.soilY + 0.25 * S, stakeZ + 0.008 * S);
    signBoard.rotation.set(-0.28, -0.18, 0);
    animGroup.add(signBoard);
    signGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_planter_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F1E1';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3B6E4C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#244A32';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PARK FLORA', w * 0.5, h * 0.40, w - 44);
      ctx2d.fillStyle = '#6A5844';
      ctx2d.font = '20px sans-serif';
      ctx2d.fillText('ACER PALMATUM', w * 0.5, h * 0.72, w - 44);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.06 });
    mountSurfaceDecal('planter_plaque_label', signBoard, matPlaqueDecal, [0.21 * S, 0.105 * S], {
      face: '+z', surfaceOffset: 0.004 * S, parent: signBoard
    });
  }

  if (L.hasSolarLamps) {
    const rLamp = 0.044 * S;
    const bollardBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile(
      [[0, 0], [rLamp * 1.18, 0], [rLamp * 1.05, 0.04 * S], [rLamp * 0.72, 0.055 * S], [rLamp * 0.72, 0.22 * S], [0, 0.22 * S]],
      12
    ));
    const lampCoreGeo = new THREE.CylinderGeometry(rLamp * 0.42, rLamp * 0.42, 0.09 * S, 10);
    const lampGlassGeo = new THREE.CylinderGeometry(rLamp * 0.74, rLamp * 0.74, 0.105 * S, 12);
    const lampCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(
      [[0, 0], [rLamp * 1.24, 0], [rLamp * 1.12, 0.028 * S], [rLamp * 0.55, 0.052 * S], [0, 0.058 * S]],
      12
    ));

    for (const [li, lx, lz] of [
      [1, L.rimW * 0.5 - 0.062 * S, L.rimD * 0.5 - 0.062 * S],
      [2, -(L.rimW * 0.5 - 0.062 * S), -(L.rimD * 0.5 - 0.062 * S)]
    ]) {
      const lampY = L.rimTopY - 0.012 * S;
      const post = markNamedPart(makeMesh(`planter_solar_post_${li}`, bollardBaseGeo, matMetal));
      post.position.set(lx, lampY, lz);
      const core = makeMesh(`planter_solar_core_${li}`, lampCoreGeo, matLampCore, false);
      core.position.set(lx, lampY + 0.265 * S, lz);
      const glass = makeMesh(`planter_solar_glass_${li}`, lampGlassGeo, matGlass, false);
      glass.position.set(lx, lampY + 0.268 * S, lz);
      const cap = makeMesh(`planter_solar_cap_${li}`, lampCapGeo, matBrass);
      cap.position.set(lx, lampY + 0.315 * S, lz);
      animGroup.add(post, core, glass, cap);
      boxParts.push(post, cap);
    }
    bollardBaseGeo.dispose();
    lampCoreGeo.dispose();
    lampGlassGeo.dispose();
    lampCapGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.rimTopY + (L.hasOrnamentalTree ? 0.95 * S : 0.30 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(boxParts, {
    name: 'col_planter_box',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  if (foliageParts.length > 0) {
    addAutoCollider(foliageParts, {
      name: 'col_planter_foliage',
      type: 'box',
      parentNode: animGroup,
      layer: 'foliage'
    });
  }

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