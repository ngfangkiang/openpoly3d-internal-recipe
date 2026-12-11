// Asset: farm_water_trough | Pack: farm | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Vinyl Chibi Miniature Diorama
// Primary: Recessed timber basin + iron straps | Hero Asymmetric: Cast-iron hand pump, lantern & oak bucket

export const meta = {
  id: 'farm_water_trough',
  name: 'Farm Water Trough',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'water_source', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['farm', 'water', 'trough', 'livestock', 'pump', 'rural', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front drinking approach point for livestock or villagers',
    interior_socket: 'Center of the water surface for floating props or splash VFX',
    top_stack: 'Right timber rim ledge for resting cups, brushes, or small farm tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_cedar',
      options: ['warm_cedar', 'weathered_barn', 'galvanized_ranch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    troughLength: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.20,
      max: 1.92,
      step: 0.12
    },
    waterLevel: {
      type: 'number',
      group: 'state',
      default: 0.78,
      min: 0.25,
      max: 0.95,
      step: 0.05
    },
    hasHandPumpAndBucket: {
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
      label: 'Cedar Pump Trough',
      values: { colorway: 'warm_cedar', accentColor: '', troughLength: 1.56, waterLevel: 0.78, hasHandPumpAndBucket: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Barn Trough',
      values: { colorway: 'weathered_barn', accentColor: '', troughLength: 1.20, waterLevel: 0.55, hasHandPumpAndBucket: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Ranch Trough',
      values: { colorway: 'galvanized_ranch', accentColor: '', troughLength: 1.92, waterLevel: 0.90, hasHandPumpAndBucket: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Lantern Lit Trough',
      values: { colorway: 'warm_cedar', accentColor: '#FF9E2C', troughLength: 1.68, waterLevel: 0.82, hasHandPumpAndBucket: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Galvanized Basin',
      values: { colorway: 'galvanized_ranch', accentColor: '#56A846', troughLength: 1.44, waterLevel: 0.35, hasHandPumpAndBucket: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'farm_hay_bale_stack',
    'wooden_farm_fence_gate',
    'rustic_barn_windmill',
    'farm_chicken_coop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_cedar', 'weathered_barn', 'galvanized_ranch'], 'warm_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const troughLength = clamp(options.troughLength, 1.20, 1.92, 1.56);
  const waterLevel = clamp(options.waterLevel, 0.25, 0.95, 0.78);
  const hasHandPumpAndBucket = options.hasHandPumpAndBucket !== undefined ? Boolean(options.hasHandPumpAndBucket) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, troughLength, waterLevel, hasHandPumpAndBucket, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    warm_cedar: {
      basin: '#9C6B3F',
      trimWood: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      stone: '#7A828E',
      water: '#48A9D6',
      foam: '#E4F7FF',
      grass: '#56A846',
      glow: '#FF9E2C'
    },
    weathered_barn: {
      basin: '#8C4438',
      trimWood: '#5A3A22',
      iron: '#323740',
      brass: '#C99642',
      stone: '#727882',
      water: '#3F96BF',
      foam: '#DCF2FA',
      grass: '#4E9940',
      glow: '#FF9E2C'
    },
    galvanized_ranch: {
      basin: '#98A4B0',
      trimWood: '#78502E',
      iron: '#3E4652',
      brass: '#D9A74A',
      stone: '#7D848F',
      water: '#52B6E0',
      foam: '#EAF9FF',
      grass: '#5CB04B',
      glow: '#FFBE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_cedar;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const troughW = troughLength * S;
  const troughH = 0.44 * S;
  const troughD = 0.66 * S;
  const wallThick = 0.062 * S;
  const cavityDepth = troughH * 0.78;
  const skidH = 0.058 * S;
  const legH = 0.24 * S;
  const basinBotY = legH;
  const basinTopY = legH + troughH;
  const cavityFloorY = basinTopY - cavityDepth;
  const rimH = 0.048 * S;
  const rimTopY = basinTopY + rimH - 0.012 * S;
  const waterTopY = cavityFloorY + cavityDepth * waterLevel;
  const postW = 0.13 * S;
  const postH = 1.32 * S;
  const postX = -(troughW * 0.5 + postW * 0.5 + 0.055 * S);
  const postZ = -0.02 * S;
  const rBucketBot = 0.125 * S;
  const rBucketTop = 0.165 * S;
  const bucketH = 0.30 * S;
  const bucketX = troughW * 0.5 + rBucketTop + 0.075 * S;
  const bucketZ = 0.11 * S;

  const L = strictLayout({
    S, troughW, troughH, troughD, wallThick, cavityDepth,
    skidH, legH, basinBotY, basinTopY, cavityFloorY,
    rimH, rimTopY, waterTopY,
    postW, postH, postX, postZ,
    rBucketBot, rBucketTop, bucketH, bucketX, bucketZ,
    hasHandPumpAndBucket
  });

  const isGalvanized = colorway === 'galvanized_ranch';
  const matBasin = makeMat('mat_trough_basin', isGalvanized ? 'metal_hardware' : 'wood_natural', {
    color: pal.basin,
    roughness: isGalvanized ? 0.36 : 0.76,
    metalness: isGalvanized ? 0.52 : 0.02,
    hdrMetalness: isGalvanized ? 0.84 : 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matTrimWood = makeMat('mat_trough_trim_wood', 'wood_natural', {
    color: pal.trimWood,
    roughness: 0.72,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_trough_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_trough_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_trough_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02
  });
  const matWater = makeMat('mat_trough_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.14
  });
  const matFoam = makeMat('mat_trough_foam', 'primary_surface', {
    color: pal.foam,
    roughness: 0.22,
    metalness: 0.04
  });
  const matGrass = makeMat('mat_trough_grass', 'primary_surface', {
    color: pal.grass,
    roughness: 0.84,
    metalness: 0.02
  });
  const matLanternGlow = makeMat('mat_trough_lantern_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
    const gHex = rHex(applied.accentColor, p.glow);
    const galv = applied.colorway === 'galvanized_ranch';
    if (matByName.mat_trough_basin) {
      matByName.mat_trough_basin.color.set(p.basin);
      setBasePbr(matByName.mat_trough_basin, {
        roughness: galv ? 0.36 : 0.76,
        metalness: galv ? 0.52 : 0.02,
        hdrMetalness: galv ? 0.84 : 0.02
      });
    }
    if (matByName.mat_trough_trim_wood) matByName.mat_trough_trim_wood.color.set(p.trimWood);
    if (matByName.mat_trough_iron) matByName.mat_trough_iron.color.set(p.iron);
    if (matByName.mat_trough_brass) matByName.mat_trough_brass.color.set(p.brass);
    if (matByName.mat_trough_stone) matByName.mat_trough_stone.color.set(p.stone);
    if (matByName.mat_trough_water) matByName.mat_trough_water.color.set(p.water);
    if (matByName.mat_trough_foam) matByName.mat_trough_foam.color.set(p.foam);
    if (matByName.mat_trough_grass) matByName.mat_trough_grass.color.set(p.grass);
    if (matByName.mat_trough_lantern_glow) {
      matByName.mat_trough_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_trough_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_trough_lantern_glow, gHex, 1.55);
    }
  });

  // 1. Hollow recessed trough basin
  const basinGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, L.wallThick, L.cavityDepth, 0.020 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('trough_basin', basinGeo, matBasin));
  basinMesh.position.set(0, L.basinBotY + L.troughH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Chunky rolled timber top rim (front/back rails + flush inset side rails)
  const rimW = L.wallThick + 0.036 * S;
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.troughW + 0.052 * S, L.rimH, rimW, 0.015 * S, 2, 2.45));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`trough_rim_${sz > 0 ? 'f' : 'b'}`, rimFBGeo, matTrimWood);
    rail.position.set(0, L.basinTopY + L.rimH * 0.5 - 0.012 * S, sz * (L.troughD * 0.5 - L.wallThick * 0.5 + 0.008 * S));
    animGroup.add(rail);
  }
  rimFBGeo.dispose();

  const innerSpanZ = L.troughD - 2 * rimW + 0.008 * S;
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimW, L.rimH - 0.008 * S, innerSpanZ, 0.013 * S, 2, 2.45));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`trough_rim_${sx > 0 ? 'r' : 'l'}`, rimLRGeo, matTrimWood);
    rail.position.set(sx * (L.troughW * 0.5 - L.wallThick * 0.5 + 0.008 * S), L.basinTopY + (L.rimH - 0.008 * S) * 0.5 - 0.012 * S, 0);
    animGroup.add(rail);
  }
  rimLRGeo.dispose();

  // 2. Splayed A-frame timber cradle legs & floor skids
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.skidH, L.troughD + 0.14 * S, 0.016 * S, 2, 2.4));
  const legSpanX = L.troughW * 0.34;
  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'r' : 'l';
    const skid = markNamedPart(makeMesh(`trough_skid_${tagX}`, skidGeo, matTrimWood));
    skid.position.set(sx * legSpanX, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `trough_leg_${tagX}_${sz > 0 ? 'f' : 'b'}`,
        [sx * legSpanX, L.skidH * 0.75, sz * (L.troughD * 0.5 - 0.02 * S)],
        [sx * legSpanX, L.basinBotY + 0.015 * S, sz * (L.troughD * 0.32)],
        [0.044 * S, 0.040 * S],
        matTrimWood,
        { parent: animGroup, embed: 0.022 * S, radialSeg: 8 }
      );
    }
  }
  skidGeo.dispose();

  makeStrutBetween(
    'trough_cross_stretcher',
    [-legSpanX, L.skidH + 0.075 * S, 0],
    [legSpanX, L.skidH + 0.075 * S, 0],
    0.036 * S,
    matTrimWood,
    { parent: animGroup, embed: 0.03 * S, radialSeg: 8 }
  );

  // 3. Heavy iron strapping bands, corner brackets & 1.5x domed rivets
  const strapSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.troughH - 0.024 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const strapBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.020 * S, L.troughD + 0.028 * S, 0.006 * S, 1, 2.8));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.troughH - 0.028 * S, 0.056 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'r' : 'l';
    const strapX = sx * L.troughW * 0.28;
    const botStrap = makeMesh(`trough_strap_bot_${tagX}`, strapBotGeo, matIron);
    botStrap.position.set(strapX, L.basinBotY - 0.004 * S, 0);
    animGroup.add(botStrap);

    for (const sz of [-1, 1]) {
      const tagZ = sz > 0 ? 'f' : 'b';
      const vStrap = makeMesh(`trough_strap_${tagX}_${tagZ}`, strapSideGeo, matIron);
      vStrap.position.set(strapX, L.basinBotY + L.troughH * 0.5, sz * (L.troughD * 0.5 + 0.006 * S));
      animGroup.add(vStrap);

      for (const ryFrac of [0.24, 0.76]) {
        const rivet = makeMesh(`trough_rivet_${tagX}_${tagZ}_${ryFrac > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        rivet.position.set(strapX, L.basinBotY + L.troughH * ryFrac, sz * (L.troughD * 0.5 + 0.016 * S));
        animGroup.add(rivet);
      }

      const corner = makeMesh(`trough_corner_${tagX}_${tagZ}`, cornerGeo, matIron);
      corner.position.set(sx * (L.troughW * 0.5 - 0.014 * S), L.basinBotY + L.troughH * 0.5, sz * (L.troughD * 0.5 - 0.014 * S));
      animGroup.add(corner);
    }
  }
  strapSideGeo.dispose(); strapBotGeo.dispose(); cornerGeo.dispose(); rivetGeo.dispose();

  // Brass drain bung on front-right lower wall
  const bungGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.032 * S, 0.018 * S],
    [0.024 * S, 0.022 * S],
    [0.020 * S, 0.050 * S],
    [0.026 * S, 0.056 * S],
    [0, 0.058 * S]
  ], 10);
  const drainBung = markNamedPart(makeMesh('trough_drain_bung', bungGeo, matBrass));
  drainBung.rotation.x = Math.PI * 0.5;
  drainBung.position.set(L.troughW * 0.14, L.basinBotY + 0.11 * S, L.troughD * 0.5 - 0.014 * S);
  animGroup.add(drainBung);
  bungGeo.dispose();

  // 4. Water surface volume, concentric ripples & floating leaves
  const waterW = L.troughW - 2 * L.wallThick - 0.010 * S;
  const waterD = L.troughD - 2 * L.wallThick - 0.010 * S;
  const waterSlabH = Math.max(0.035 * S, L.waterTopY - L.cavityFloorY);
  const waterGeo = makeRoundedBox(waterW, waterSlabH, waterD, 0.010 * S, 2, 2.5);
  const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
  waterMesh.position.set(0, L.cavityFloorY + waterSlabH * 0.5, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const rippleCenterX = L.hasHandPumpAndBucket ? -L.troughW * 0.30 : 0;
  for (const [ri, rRing, rTube] of [[1, 0.068 * S, 0.008 * S], [2, 0.135 * S, 0.006 * S]]) {
    const ringGeo = new THREE.TorusGeometry(rRing, rTube, 6, 16);
    const ring = makeMesh(`water_ripple_${ri}`, ringGeo, matFoam, false);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(rippleCenterX, L.waterTopY + 0.002 * S, 0);
    animGroup.add(ring);
    ringGeo.dispose();
  }

  const leafGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.3, scaleY: 0.16, scaleZ: 0.92, seed: 11 });
  for (const [li, lx, lz, lRot] of [
    [1, L.troughW * 0.22, -0.08 * S, 0.6],
    [2, L.troughW * 0.11, 0.10 * S, -1.1]
  ]) {
    const leaf = makeMesh(`water_leaf_${li}`, leafGeo, matGrass, false);
    leaf.position.set(lx, L.waterTopY + 0.006 * S, lz);
    leaf.rotation.y = lRot;
    animGroup.add(leaf);
  }
  leafGeo.dispose();

  // 5. 512px Crisp Farm Brand Plaque on front face
  const plaqueW = Math.min(0.32 * S, L.troughW * 0.34);
  const plaqueH = 0.14 * S;
  const matBrandDecal = makeCanvasDecal('mat_trough_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B2E17';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUNNY FARM', w * 0.5, h * 0.44, w - 72);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('FRESH SPRING WATER', w * 0.5, h * 0.74, w - 84);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('trough_front_plaque', basinMesh, matBrandDecal, [plaqueW, plaqueH], {
    face: '+z',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.0055 * S,
    parent: animGroup
  });

  // 6. Hero Asymmetric Cast-Iron Hand Pump, Barn Lantern & Side Oak Bucket
  if (L.hasHandPumpAndBucket) {
    // Grounded stone pad & stout timber post
    const padGeo = makeRoundedBox(0.30 * S, 0.068 * S, 0.30 * S, 0.022 * S, 2, 2.35);
    const pumpPad = makeMesh('pump_stone_pad', padGeo, matStone);
    pumpPad.position.set(L.postX, 0.034 * S, L.postZ);
    animGroup.add(pumpPad);
    padGeo.dispose();

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.020 * S, 2, 2.45));
    const pumpPost = markNamedPart(makeMesh('pump_timber_post', postGeo, matTrimWood));
    pumpPost.position.set(L.postX, L.postH * 0.5 + 0.048 * S, L.postZ);
    animGroup.add(pumpPost);
    postGeo.dispose();

    const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.044 * S, 0.042 * S, L.postW + 0.044 * S, 0.012 * S, 2, 2.5));
    const postCap = makeMesh('pump_post_cap', postCapGeo, matIron);
    postCap.position.set(L.postX, L.postH + 0.056 * S, L.postZ);
    animGroup.add(postCap);
    postCapGeo.dispose();

    // Twin iron collars bridging post to trough left wall
    for (const [ci, cy] of [[1, L.basinBotY + 0.12 * S], [2, L.basinTopY - 0.10 * S]]) {
      makeStrutBetween(
        `pump_post_tie_${ci}`,
        [L.postX, cy, L.postZ],
        [-L.troughW * 0.5 + 0.02 * S, cy, L.postZ],
        0.024 * S,
        matIron,
        { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
      );
    }

    // Cast-iron vintage hand pump mounted on right-side shelf of post
    const pumpShelfY = L.rimTopY + 0.04 * S;
    const pumpX = L.postX + L.postW * 0.5 + 0.045 * S;
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.038 * S, 0.18 * S, 0.010 * S, 1, 2.6));
    const pumpShelf = makeMesh('pump_mount_shelf', shelfGeo, matIron);
    pumpShelf.position.set(pumpX - 0.02 * S, pumpShelfY - 0.018 * S, L.postZ);
    animGroup.add(pumpShelf);
    shelfGeo.dispose();

    const pumpBarrelGeo = makeLatheProfile([
      [0, 0],
      [0.078 * S, 0],
      [0.074 * S, 0.026 * S],
      [0.052 * S, 0.042 * S],
      [0.056 * S, 0.14 * S],
      [0.068 * S, 0.165 * S],
      [0.068 * S, 0.28 * S],
      [0.076 * S, 0.30 * S],
      [0.054 * S, 0.34 * S],
      [0.024 * S, 0.37 * S],
      [0, 0.385 * S]
    ], 14);
    const pumpBarrel = markNamedPart(makeMesh('hand_pump_barrel', pumpBarrelGeo, matIron));
    pumpBarrel.position.set(pumpX, pumpShelfY, L.postZ);
    animGroup.add(pumpBarrel);
    pumpBarrelGeo.dispose();

    // Curved spout aiming +X over trough basin
    const spoutPts = [
      [pumpX + 0.03 * S, pumpShelfY + 0.21 * S, L.postZ],
      [pumpX + 0.14 * S, pumpShelfY + 0.20 * S, L.postZ],
      [pumpX + 0.23 * S, pumpShelfY + 0.16 * S, L.postZ],
      [pumpX + 0.27 * S, pumpShelfY + 0.10 * S, L.postZ]
    ];
    const spoutGeo = makeTaperedTube(spoutPts, [0.034 * S, 0.028 * S, 0.024 * S, 0.020 * S], 10, 10);
    const pumpSpout = markNamedPart(makeMesh('hand_pump_spout', spoutGeo, matIron));
    animGroup.add(pumpSpout);
    spoutGeo.dispose();

    // Flowing water stream from spout into water surface
    const streamPts = [
      [pumpX + 0.26 * S, pumpShelfY + 0.10 * S, L.postZ],
      [pumpX + 0.29 * S, (pumpShelfY + 0.10 * S + L.waterTopY) * 0.55, L.postZ],
      [rippleCenterX, L.waterTopY - 0.01 * S, 0]
    ];
    const streamGeo = makeTaperedTube(streamPts, [0.014 * S, 0.017 * S, 0.024 * S], 10, 8);
    const waterStream = makeMesh('pump_water_stream', streamGeo, matWater, false);
    animGroup.add(waterStream);
    streamGeo.dispose();

    // S-curved pump lever handle on -X side
    const handlePts = [
      [pumpX - 0.04 * S, pumpShelfY + 0.26 * S, L.postZ],
      [pumpX - 0.16 * S, pumpShelfY + 0.30 * S, L.postZ],
      [pumpX - 0.28 * S, pumpShelfY + 0.22 * S, L.postZ],
      [pumpX - 0.34 * S, pumpShelfY + 0.12 * S, L.postZ]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.018 * S, 0.016 * S, 0.015 * S, 0.014 * S], 10, 8);
    const pumpHandle = markNamedPart(makeMesh('hand_pump_lever', handleGeo, matIron));
    animGroup.add(pumpHandle);
    handleGeo.dispose();

    const knobGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
    const handleKnob = makeMesh('hand_pump_knob', knobGeo, matBrass);
    handleKnob.position.set(pumpX - 0.35 * S, pumpShelfY + 0.10 * S, L.postZ);
    animGroup.add(handleKnob);
    knobGeo.dispose();

    // Hanging barn lantern on upper post arm
    const armY = L.postH - 0.08 * S;
    const lanX = L.postX + 0.24 * S;
    const lanZ = L.postZ + 0.20 * S;
    makeStrutBetween('lantern_bracket_arm', [L.postX, armY, L.postZ], [lanX, armY, lanZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
    makeStrutBetween('lantern_bracket_brace', [L.postX, armY - 0.16 * S, L.postZ], [L.postX + 0.14 * S, armY, L.postZ + 0.12 * S], 0.014 * S, matIron, { parent: animGroup, embed: 0.018 * S, radialSeg: 6 });
    makeStrutBetween('lantern_chain', [lanX, armY, lanZ], [lanX, armY - 0.10 * S, lanZ], 0.010 * S, matIron, { parent: animGroup, embed: 0.012 * S, radialSeg: 6 });

    const lanTopY = armY - 0.10 * S;
    const lanCapGeo = makeLatheProfile([
      [0, 0],
      [0.082 * S, 0],
      [0.068 * S, 0.036 * S],
      [0.026 * S, 0.064 * S],
      [0, 0.072 * S]
    ], 10);
    const lanCap = markNamedPart(makeMesh('barn_lantern_cap', lanCapGeo, matIron));
    lanCap.position.set(lanX, lanTopY - 0.062 * S, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanCoreGeo = makeLatheProfile([
      [0, 0],
      [0.048 * S, 0],
      [0.056 * S, 0.065 * S],
      [0.048 * S, 0.130 * S],
      [0, 0.130 * S]
    ], 10);
    const lanCore = markNamedPart(makeMesh('barn_lantern_glow', lanCoreGeo, matLanternGlow, false));
    lanCore.position.set(lanX, lanTopY - 0.190 * S, lanZ);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, 0],
      [0.052 * S, 0],
      [0.070 * S, 0.024 * S],
      [0.064 * S, 0.044 * S],
      [0, 0.044 * S]
    ], 10);
    const lanBase = makeMesh('barn_lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(lanX, lanTopY - 0.228 * S, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI * 0.5) + Math.PI * 0.25;
      const cx = lanX + Math.cos(ang) * 0.062 * S;
      const cz = lanZ + Math.sin(ang) * 0.062 * S;
      makeStrutBetween(`barn_lantern_bar_${bi + 1}`, [cx, lanTopY - 0.194 * S, cz], [cx, lanTopY - 0.058 * S, cz], 0.007 * S, matIron, { parent: animGroup, embed: 0.010 * S, radialSeg: 6 });
    }

    // Side oak water bucket (sum-of-radii spaced clear of trough)
    const bucketGeo = makeLatheProfile([
      [0, 0],
      [L.rBucketBot, 0],
      [L.rBucketTop, L.bucketH],
      [L.rBucketTop - 0.020 * S, L.bucketH],
      [L.rBucketTop - 0.024 * S, L.bucketH * 0.72],
      [0, L.bucketH * 0.72]
    ], 14);
    const bucketMesh = markNamedPart(makeMesh('side_oak_bucket', bucketGeo, matTrimWood));
    bucketMesh.position.set(L.bucketX, 0, L.bucketZ);
    animGroup.add(bucketMesh);
    bucketGeo.dispose();

    const bucketWaterGeo = makeLatheProfile([
      [0, 0],
      [L.rBucketTop - 0.026 * S, 0],
      [L.rBucketTop - 0.026 * S, 0.018 * S],
      [0, 0.018 * S]
    ], 12);
    const bucketWater = makeMesh('side_bucket_water', bucketWaterGeo, matWater, false);
    bucketWater.position.set(L.bucketX, L.bucketH * 0.78, L.bucketZ);
    animGroup.add(bucketWater);
    bucketWaterGeo.dispose();

    for (const [hi, hy, hr] of [
      [1, L.bucketH * 0.26, L.rBucketBot + (L.rBucketTop - L.rBucketBot) * 0.26 + 0.006 * S],
      [2, L.bucketH * 0.76, L.rBucketBot + (L.rBucketTop - L.rBucketBot) * 0.76 + 0.006 * S]
    ]) {
      const hoopGeo = new THREE.TorusGeometry(hr, 0.009 * S, 6, 16);
      const hoop = makeMesh(`side_bucket_hoop_${hi}`, hoopGeo, matIron);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(L.bucketX, hy, L.bucketZ);
      animGroup.add(hoop);
      hoopGeo.dispose();
    }

    const bailPts = [
      [L.bucketX - L.rBucketTop, L.bucketH - 0.018 * S, L.bucketZ],
      [L.bucketX - L.rBucketTop * 0.65, L.bucketH + 0.12 * S, L.bucketZ + 0.04 * S],
      [L.bucketX, L.bucketH + 0.16 * S, L.bucketZ + 0.06 * S],
      [L.bucketX + L.rBucketTop * 0.65, L.bucketH + 0.12 * S, L.bucketZ + 0.04 * S],
      [L.bucketX + L.rBucketTop, L.bucketH - 0.018 * S, L.bucketZ]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.008 * S, 12, 6);
    const bailMesh = makeMesh('side_bucket_bail', bailGeo, matIron);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    const gripGeo = makeRoundedBox(0.088 * S, 0.026 * S, 0.026 * S, 0.009 * S, 1, 2.5);
    const bailGrip = makeMesh('side_bucket_grip', gripGeo, matBasin);
    bailGrip.position.set(L.bucketX, L.bucketH + 0.158 * S, L.bucketZ + 0.058 * S);
    animGroup.add(bailGrip);
    gripGeo.dispose();
  }

  // 7. Grounding stepping stones & stylized grass tufts
  const stoneGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.34, scaleZ: 1.05, seed: 19 });
  for (const [si, sx, sz, sc] of [
    [1, -L.troughW * 0.16, L.troughD * 0.5 + 0.17 * S, 1.0],
    [2, L.troughW * 0.18, L.troughD * 0.5 + 0.19 * S, 0.85],
    [3, -L.troughW * 0.02, -(L.troughD * 0.5 + 0.15 * S), 0.92]
  ]) {
    const st = makeMesh(`trough_ground_stone_${si}`, stoneGeo, matStone);
    st.scale.setScalar(sc);
    st.position.set(sx, 0.028 * S * sc, sz);
    st.rotation.y = (rand() - 0.5) * 1.4;
    animGroup.add(st);
  }
  stoneGeo.dispose();

  const tuftGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.15, seed: 29 });
  for (const [ti, tx, tz] of [
    [1, -L.troughW * 0.44, L.troughD * 0.5 + 0.08 * S],
    [2, L.troughW * 0.43, -(L.troughD * 0.5 + 0.09 * S)]
  ]) {
    const tuft = makeMesh(`trough_grass_tuft_${ti}`, tuftGeo, matGrass);
    tuft.position.set(tx, 0.048 * S, tz);
    tuft.rotation.y = (rand() - 0.5) * 1.2;
    animGroup.add(tuft);
  }
  tuftGeo.dispose();

  // 8. Standard sockets & analytical collider
  addSocket('front_entry', animGroup, [0, 0, L.troughD * 0.5 + 0.32 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.waterTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.troughW * 0.38, L.rimTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_farm_water_trough',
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