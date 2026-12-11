// Asset: urban_concrete_planter | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Architectural precast concrete plaza planter with recessed cavity, LED cove, optional timber bench ledge & 3 botanical modes.

export const meta = {
  id: 'urban_concrete_planter',
  name: 'Urban Concrete Planter',
  pack: 'ground_scatter',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'outdoor_greenery', 'urban_barrier', 'night_accent_light', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'concrete', 'planter', 'street', 'plaza', 'greenery', 'shrub', 'scatter'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front plaza alignment anchor facing +Z along the pedestrian walkway',
    top_stack: 'Center of the soil bed for swapping seasonal plants, sculptures, or signage',
    seat_point_1: 'Optional integrated timber seating ledge on the front rim for characters or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civic_stone',
      options: ['civic_stone', 'terracotta_plaza', 'slate_modern']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    planterWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 0.96,
      max: 1.72,
      step: 0.08
    },
    hasBenchLedge: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    plantingStyle: {
      type: 'select',
      group: 'structure',
      default: 'ornamental_shrub',
      options: ['ornamental_shrub', 'mini_olive_tree', 'succulent_boulders']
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
      label: 'Civic Plaza Planter',
      values: { colorway: 'civic_stone', accentColor: '', planterWidth: 1.32, hasBenchLedge: true, plantingStyle: 'ornamental_shrub', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Curb Box',
      values: { colorway: 'slate_modern', accentColor: '', planterWidth: 0.96, hasBenchLedge: false, plantingStyle: 'succulent_boulders', nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Boulevard Tree Box',
      values: { colorway: 'terracotta_plaza', accentColor: '', planterWidth: 1.72, hasBenchLedge: true, plantingStyle: 'mini_olive_tree', nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Promenade Planter',
      values: { colorway: 'slate_modern', accentColor: '#FF9E2C', planterWidth: 1.40, hasBenchLedge: true, plantingStyle: 'mini_olive_tree', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Terracotta Shrub Trough',
      values: { colorway: 'terracotta_plaza', accentColor: '#00E5FF', planterWidth: 1.16, hasBenchLedge: false, plantingStyle: 'ornamental_shrub', nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'urban_park_bench',
    'street_bollard_lamp',
    'plaza_trash_receptacle',
    'modular_sidewalk_curb'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civic_stone', 'terracotta_plaza', 'slate_modern'], 'civic_stone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const planterWidth = clamp(options.planterWidth, 0.96, 1.72, 1.32);
  const hasBenchLedge = options.hasBenchLedge !== undefined ? Boolean(options.hasBenchLedge) : true;
  const plantingStyle = pick(options.plantingStyle, ['ornamental_shrub', 'mini_olive_tree', 'succulent_boulders'], 'ornamental_shrub');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, planterWidth, hasBenchLedge, plantingStyle, nightMode, scale: scaleVal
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
    civic_stone: {
      concrete: '#9EA4AD',
      plinth: '#636A75',
      coping: '#B8BEC7',
      wood: '#9C6B3F',
      steel: '#3A414A',
      brass: '#D4A24C',
      soil: '#4B3626',
      foliage: '#4C9B44',
      foliageLight: '#73BC54',
      bark: '#6E5038',
      bloom: '#FF8A80',
      led: '#FF9E2C'
    },
    terracotta_plaza: {
      concrete: '#C28265',
      plinth: '#7E5443',
      coping: '#D7A084',
      wood: '#85532E',
      steel: '#3C3A39',
      brass: '#DFAD52',
      soil: '#4E3524',
      foliage: '#3D8C4F',
      foliageLight: '#68B262',
      bark: '#6A4D38',
      bloom: '#FFF6E5',
      led: '#FF9E2C'
    },
    slate_modern: {
      concrete: '#5E6673',
      plinth: '#383E48',
      coping: '#798392',
      wood: '#A97848',
      steel: '#2C313A',
      brass: '#B8C4D0',
      soil: '#403025',
      foliage: '#3B8C5A',
      foliageLight: '#5DB374',
      bark: '#5B4636',
      bloom: '#00E5FF',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.civic_stone;
  const ledHex = resolveHex(accentColor, pal.led);
  const bloomHex = resolveHex(accentColor, pal.bloom);

  const S = scaleVal;
  const troughW = planterWidth * S;
  const troughD = 0.72 * S;
  const plinthH = 0.078 * S;
  const troughH = 0.48 * S;
  const rimH = 0.068 * S;
  const rimOverhang = 0.024 * S;
  const wallThick = 0.082 * S;
  const recessDepth = troughH * 0.68;
  const troughBotY = plinthH;
  const troughTopY = plinthH + troughH;
  const rimTopY = troughTopY + rimH;
  const soilTopY = troughTopY - 0.045 * S;
  const innerW = troughW - wallThick * 2;
  const innerD = troughD - wallThick * 2;
  const benchD = 0.28 * S;
  const benchY = plinthH + troughH * 0.72;
  const benchW = troughW - 0.14 * S;

  const L = strictLayout({
    S, troughW, troughD, plinthH, troughH, rimH, rimOverhang, wallThick, recessDepth,
    troughBotY, troughTopY, rimTopY, soilTopY, innerW, innerD, benchD, benchY, benchW,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4)
  });

  const matConcrete = makeMat('mat_concrete_main', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matPlinth = makeMat('mat_concrete_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.90, metalness: 0.02, microKind: 'stone', aoBottom: 0.56
  });
  const matCoping = makeMat('mat_concrete_coping', 'stone_mineral', {
    color: pal.coping, roughness: 0.84, metalness: 0.03, microKind: 'stone'
  });
  const matWood = makeMat('mat_bench_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
  });
  const matSteel = makeMat('mat_steel_frame', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matSoil = makeMat('mat_soil_mulch', 'stone_mineral', {
    color: pal.soil, roughness: 0.92, metalness: 0.0, microKind: 'stone', aoBottom: 0.52
  });
  const matFoliage = makeMat('mat_foliage_main', 'organic_skin', {
    color: pal.foliage, roughness: 0.52, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matFoliageLight = makeMat('mat_foliage_light', 'organic_skin', {
    color: pal.foliageLight, roughness: 0.48, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBark = makeMat('mat_tree_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark'
  });
  const matBloom = makeMat('mat_bloom_accent', 'cloth_accent', {
    color: bloomHex, roughness: 0.42, metalness: 0.04
  });
  const matLed = makeMat('mat_led_strip', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.08,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.08,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civic_stone;
    const lHex = rHex(applied.accentColor, p.led);
    const bHex = rHex(applied.accentColor, p.bloom);
    if (matByName.mat_concrete_main) matByName.mat_concrete_main.color.set(p.concrete);
    if (matByName.mat_concrete_plinth) matByName.mat_concrete_plinth.color.set(p.plinth);
    if (matByName.mat_concrete_coping) matByName.mat_concrete_coping.color.set(p.coping);
    if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
    if (matByName.mat_steel_frame) matByName.mat_steel_frame.color.set(p.steel);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_soil_mulch) matByName.mat_soil_mulch.color.set(p.soil);
    if (matByName.mat_foliage_main) matByName.mat_foliage_main.color.set(p.foliage);
    if (matByName.mat_foliage_light) matByName.mat_foliage_light.color.set(p.foliageLight);
    if (matByName.mat_tree_bark) matByName.mat_tree_bark.color.set(p.bark);
    if (matByName.mat_bloom_accent) matByName.mat_bloom_accent.color.set(bHex);
    if (matByName.mat_led_strip) {
      matByName.mat_led_strip.color.set(lHex);
      setDayEmissive(matByName.mat_led_strip, lHex, 0.08);
      setNightEmissive(matByName.mat_led_strip, lHex, 1.45);
    }
  });

  // 1. Primary Precast Concrete Plinth, Hollow Trough & Stepped Coping Rim
  const plinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.troughW - 0.08 * S, L.plinthH + 0.012 * S, L.troughD - 0.08 * S, 0.014 * S, 2, L.smoothness, 1.03)
  );
  const plinthMesh = markNamedPart(makeMesh('planter_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const troughGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, L.wallThick, L.recessDepth, 0.020 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('planter_trough', troughGeo, matConcrete));
  troughMesh.position.set(0, L.troughBotY + L.troughH * 0.5, 0);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  const copingW = L.troughW + L.rimOverhang * 2;
  const copingD = L.troughD + L.rimOverhang * 2;
  const copingGeo = makeRecessedPanel(copingW, L.rimH, copingD, L.wallThick + L.rimOverhang, L.rimH * 0.90, 0.016 * S, { upAxis: '+y' });
  const copingMesh = markNamedPart(makeMesh('planter_coping_rim', copingGeo, matCoping));
  copingMesh.position.set(0, L.troughTopY + L.rimH * 0.5 - 0.008 * S, 0);
  animGroup.add(copingMesh);
  copingGeo.dispose();

  // 2. Secondary Corner Steel Guards, Bolts, Drainage Scuppers & Under-Rim LED Cove
  const guardH = L.troughH - 0.04 * S;
  const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, guardH, 0.056 * S, 0.010 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.014 * S, 6);
  const scupperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.038 * S, 0.006 * S, 1, 2.6));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const guard = makeMesh(`planter_corner_guard_${tag}`, guardGeo, matSteel);
      guard.position.set(
        sx * (L.troughW * 0.5 - 0.014 * S),
        L.troughBotY + L.troughH * 0.5 - 0.006 * S,
        sz * (L.troughD * 0.5 - 0.014 * S)
      );
      animGroup.add(guard);

      for (const [bi, byFrac] of [[1, 0.24], [2, 0.76]]) {
        const bolt = makeMesh(`planter_corner_bolt_${tag}_${bi}`, boltGeo, matBrass);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(
          sx * (L.troughW * 0.5 - 0.014 * S),
          L.troughBotY + L.troughH * byFrac,
          sz * (L.troughD * 0.5 + 0.014 * S)
        );
        animGroup.add(bolt);
      }
    }

    for (const sz of [-1, 1]) {
      const scupper = makeMesh(`planter_scupper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, scupperGeo, matSteel);
      scupper.position.set(sx * L.troughW * 0.28, L.troughBotY + 0.058 * S, sz * (L.troughD * 0.5 + 0.006 * S));
      animGroup.add(scupper);
    }
  }
  guardGeo.dispose();
  boltGeo.dispose();
  scupperGeo.dispose();

  const ledY = L.troughTopY - 0.018 * S;
  const ledLongGeo = makeRoundedBox(L.troughW - 0.08 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.2);
  const ledShortGeo = makeRoundedBox(0.016 * S, 0.016 * S, L.troughD - 0.08 * S, 0.004 * S, 1, 2.2);
  for (const sz of [-1, 1]) {
    const strip = makeMesh(`planter_led_${sz > 0 ? 'front' : 'back'}`, ledLongGeo, matLed, false);
    strip.position.set(0, ledY, sz * (L.troughD * 0.5 + 0.007 * S));
    animGroup.add(strip);
  }
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`planter_led_${sx > 0 ? 'left' : 'right'}`, ledShortGeo, matLed, false);
    strip.position.set(sx * (L.troughW * 0.5 + 0.007 * S), ledY, 0);
    animGroup.add(strip);
  }
  ledLongGeo.dispose();
  ledShortGeo.dispose();

  // 3. Side Municipal Plaque (+X face, clear of front bench) & Rear Irrigation Hatch (-Z face)
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.145 * S, 0.25 * S, 0.006 * S, 1, 2.8));
  const plaqueFrame = markNamedPart(makeMesh('planter_civic_plaque', plaqueFrameGeo, matBrass));
  plaqueFrame.position.set(L.troughW * 0.5 + 0.006 * S, L.troughBotY + L.troughH * 0.52, 0);
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_civic_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#56A846';
    ctx2d.beginPath();
    ctx2d.arc(46, h * 0.5, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GREENWAY', 80, h * 0.38, w - 96);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('PLAZA · 04', 80, h * 0.68, w - 96);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('planter_plaque_face', plaqueFrame, matPlaqueDecal, [0.22 * S, 0.118 * S], {
    face: '+x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const hatchGeo = makeRecessedPanel(0.24 * S, 0.17 * S, 0.026 * S, 0.024 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' });
  const hatchMesh = markNamedPart(makeMesh('planter_irrigation_hatch', hatchGeo, matSteel));
  hatchMesh.position.set(-L.troughW * 0.14, L.troughBotY + L.troughH * 0.50, -L.troughD * 0.5 - 0.008 * S);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const latchGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.016 * S, 8);
  const latchMesh = makeMesh('planter_hatch_latch', latchGeo, matBrass);
  latchMesh.rotation.x = Math.PI * 0.5;
  latchMesh.position.set(-L.troughW * 0.14 + 0.068 * S, L.troughBotY + L.troughH * 0.50, -L.troughD * 0.5 - 0.020 * S);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  // 4. Optional Integrated Slatted Timber Seating Ledge (+Z face)
  const benchColliderNodes = [];
  if (hasBenchLedge) {
    const bracketPts = [
      [-0.025 * S, 0.015 * S],
      [L.benchD - 0.022 * S, 0.015 * S],
      [L.benchD - 0.022 * S, -0.022 * S],
      [0.015 * S, -0.155 * S],
      [-0.025 * S, -0.155 * S]
    ];
    const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, 0.036 * S, 0.005 * S, {
      axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const bracketXs = planterWidth >= 1.48 ? [-L.benchW * 0.38, 0, L.benchW * 0.38] : [-L.benchW * 0.34, L.benchW * 0.34];
    for (const [bi, bx] of bracketXs.entries()) {
      const brk = makeMesh(`bench_bracket_${bi + 1}`, bracketGeo, matSteel);
      brk.position.set(bx, L.benchY - 0.028 * S, L.troughD * 0.5);
      animGroup.add(brk);
      benchColliderNodes.push(brk);
    }
    bracketGeo.dispose();

    const slatD = 0.074 * S;
    const slatH = 0.036 * S;
    const slatGap = 0.014 * S;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, slatH, slatD, 0.009 * S, 2, 2.35));
    const benchBoltGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (let si = 0; si < 3; si++) {
      const sz = L.troughD * 0.5 + 0.048 * S + si * (slatD + slatGap);
      const slat = makeMesh(`bench_slat_${si + 1}`, slatGeo, matWood);
      if (si === 1) markNamedPart(slat);
      slat.position.set(0, L.benchY, sz);
      animGroup.add(slat);
      benchColliderNodes.push(slat);

      for (const [bi, bx] of bracketXs.entries()) {
        const bBolt = makeMesh(`bench_bolt_${si + 1}_${bi + 1}`, benchBoltGeo, matBrass);
        bBolt.position.set(bx, L.benchY + slatH * 0.5 + 0.002 * S, sz);
        animGroup.add(bBolt);
      }
    }
    slatGeo.dispose();
    benchBoltGeo.dispose();
  }

  // 5. Recessed Soil Bed & Decorative River Pebbles
  const soilGeo = makeSmoothBlob(L.innerD * 0.56, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.6,
    scaleX: (L.innerW * 0.51) / (L.innerD * 0.56),
    scaleY: 0.34,
    scaleZ: 0.90,
    seed: 13
  });
  const soilMesh = markNamedPart(makeMesh('planter_soil_bed', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilTopY - 0.03 * S, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const pebbleGeo = makeSmoothBlob(0.046 * S, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.4, scaleX: 1.25, scaleY: 0.58, scaleZ: 0.95, seed: 21 });
  const pebbleCoords = [
    [-0.34, 0.24], [-0.12, -0.26], [0.22, 0.26], [0.36, -0.18], [0.05, 0.28], [-0.28, -0.16]
  ];
  for (const [pi, [pxFrac, pzFrac]] of pebbleCoords.entries()) {
    const peb = makeMesh(`planter_pebble_${pi + 1}`, pebbleGeo, pi % 2 === 0 ? matCoping : matPlinth);
    const pScale = 0.72 + rand() * 0.45;
    peb.scale.set(pScale, pScale, pScale);
    peb.position.set(pxFrac * L.innerW, L.soilTopY + 0.012 * S, pzFrac * L.innerD);
    peb.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
    animGroup.add(peb);
  }
  pebbleGeo.dispose();

  // 6. Hero Botanicals (3 Distinct Structural Modes with Hero Asymmetry)
  const foliageColliderNodes = [];
  const grassTex = makeFoliageAlphaTexture('grass_tuft', {
    size: 128, seed: 19, baseColor: pal.foliage, tipColor: pal.foliageLight
  });
  const matGrass = makeMat('mat_ornamental_grass', 'organic_skin', {
    color: '#FFFFFF', map: grassTex, alphaTest: 0.35, roughness: 0.64, metalness: 0.0,
    side: THREE.DoubleSide, aoBottom: 0.52
  });

  if (plantingStyle === 'ornamental_shrub') {
    const puffConfigs = [
      { name: 'shrub_puff_main', x: -L.innerW * 0.18, y: L.soilTopY + 0.24 * S, z: -0.02 * S, r: 0.24 * S, sx: 1.18, sy: 0.92, sz: 1.05, mat: matFoliage, seed: 31 },
      { name: 'shrub_puff_crown', x: -L.innerW * 0.10, y: L.soilTopY + 0.41 * S, z: 0.02 * S, r: 0.18 * S, sx: 1.12, sy: 0.86, sz: 1.0, mat: matFoliageLight, seed: 37 },
      { name: 'shrub_puff_right', x: L.innerW * 0.22, y: L.soilTopY + 0.19 * S, z: 0.03 * S, r: 0.19 * S, sx: 1.16, sy: 0.84, sz: 1.04, mat: matFoliage, seed: 41 },
      { name: 'shrub_puff_back', x: L.innerW * 0.04, y: L.soilTopY + 0.23 * S, z: -L.innerD * 0.18, r: 0.17 * S, sx: 1.10, sy: 0.88, sz: 0.96, mat: matFoliageLight, seed: 47 }
    ];
    for (const cfg of puffConfigs) {
      const pGeo = makeSmoothBlob(cfg.r, {
        wSeg: 14, hSeg: 10, amp: 0.11, freq: 3.1, scaleX: cfg.sx, scaleY: cfg.sy, scaleZ: cfg.sz, seed: cfg.seed
      });
      const pMesh = makeMesh(cfg.name, pGeo, cfg.mat);
      if (cfg.name === 'shrub_puff_main') markNamedPart(pMesh);
      pMesh.position.set(cfg.x, cfg.y, cfg.z);
      pMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
      animGroup.add(pMesh);
      foliageColliderNodes.push(pMesh);
      pGeo.dispose();
    }

    const bloomGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.6, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 53 });
    const bloomSpots = [
      [-L.innerW * 0.26, L.soilTopY + 0.36 * S, 0.16 * S],
      [-L.innerW * 0.06, L.soilTopY + 0.52 * S, 0.12 * S],
      [L.innerW * 0.16, L.soilTopY + 0.30 * S, 0.15 * S],
      [L.innerW * 0.30, L.soilTopY + 0.27 * S, -0.06 * S],
      [-L.innerW * 0.18, L.soilTopY + 0.44 * S, -0.14 * S],
      [L.innerW * 0.06, L.soilTopY + 0.36 * S, -0.18 * S]
    ];
    for (const [bi, [bx, by, bz]] of bloomSpots.entries()) {
      const bloom = makeMesh(`planter_bloom_${bi + 1}`, bloomGeo, matBloom);
      bloom.position.set(bx, by, bz);
      bloom.rotation.set(rand() * 0.5, rand() * Math.PI * 2, rand() * 0.5);
      animGroup.add(bloom);
    }
    bloomGeo.dispose();

    for (const [gi, gx, gz] of [[1, L.innerW * 0.34, 0.12 * S], [2, -L.innerW * 0.35, -0.12 * S]]) {
      const clump = makeGroundFoliageClump(`planter_grass_${gi}`, matGrass, {
        blades: 6, width: 0.20 * S, height: 0.24 * S, tiltDeg: 26, shadow: true
      });
      clump.position.set(gx, L.soilTopY - 0.01 * S, gz);
      clump.rotation.y = gi * 1.1;
      animGroup.add(clump);
    }
  } else if (plantingStyle === 'mini_olive_tree') {
    const treeX = -L.innerW * 0.14;
    const tree = makeBranchingTree('planter_mini_tree', matBark, {
      trunkHeight: 0.66 * S,
      baseRadius: 0.064 * S,
      rootFlare: 1.55,
      branchCount: 4,
      subBranches: 1,
      lean: 0.12,
      seed: 61
    });
    tree.group.position.set(treeX, L.soilTopY - 0.04 * S, -0.02 * S);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);
    foliageColliderNodes.push(tree.group);

    const canopyOffsets = [
      { dx: 0.0, dy: 0.06 * S, dz: 0.0, r: 0.27 * S, sx: 1.24, sy: 0.78, sz: 1.16, mat: matFoliage, seed: 71 },
      { dx: -0.20 * S, dy: -0.04 * S, dz: 0.10 * S, r: 0.20 * S, sx: 1.18, sy: 0.80, sz: 1.08, mat: matFoliageLight, seed: 73 },
      { dx: 0.22 * S, dy: -0.02 * S, dz: -0.08 * S, r: 0.21 * S, sx: 1.16, sy: 0.82, sz: 1.10, mat: matFoliageLight, seed: 79 },
      { dx: 0.04 * S, dy: 0.18 * S, dz: 0.06 * S, r: 0.18 * S, sx: 1.12, sy: 0.76, sz: 1.06, mat: matFoliage, seed: 83 }
    ];
    for (const [ci, c] of canopyOffsets.entries()) {
      const cGeo = makeSmoothBlob(c.r, {
        wSeg: 14, hSeg: 10, amp: 0.11, freq: 3.0, scaleX: c.sx, scaleY: c.sy, scaleZ: c.sz, seed: c.seed
      });
      const cMesh = makeMesh(`tree_canopy_puff_${ci + 1}`, cGeo, c.mat);
      if (ci === 0) markNamedPart(cMesh);
      cMesh.position.set(
        treeX + tree.canopyCenter[0] + c.dx,
        L.soilTopY - 0.04 * S + tree.canopyCenter[1] + c.dy,
        -0.02 * S + tree.canopyCenter[2] + c.dz
      );
      animGroup.add(cMesh);
      foliageColliderNodes.push(cMesh);
      cGeo.dispose();
    }

    for (const [gi, gx, gz] of [[1, L.innerW * 0.24, 0.06 * S], [2, L.innerW * 0.10, -0.14 * S]]) {
      const clump = makeGroundFoliageClump(`tree_understory_${gi}`, matGrass, {
        blades: 6, width: 0.22 * S, height: 0.22 * S, tiltDeg: 28, shadow: true
      });
      clump.position.set(gx, L.soilTopY - 0.01 * S, gz);
      clump.rotation.y = gi * 1.4;
      animGroup.add(clump);
    }

    // Miniature brass garden uplight aimed at the trunk
    const uplightBodyGeo = new THREE.CylinderGeometry(0.028 * S, 0.032 * S, 0.075 * S, 10);
    const uplight = makeMesh('planter_garden_uplight', uplightBodyGeo, matBrass);
    uplight.position.set(L.innerW * 0.26, L.soilTopY + 0.028 * S, 0.14 * S);
    uplight.rotation.z = 0.32;
    uplight.rotation.x = -0.18;
    animGroup.add(uplight);
    uplightBodyGeo.dispose();

    const uplightLensGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.010 * S, 10);
    const uplightLens = makeMesh('planter_uplight_lens', uplightLensGeo, matLed, false);
    uplightLens.position.set(0, 0.038 * S, 0);
    uplight.add(uplightLens);
    uplightLensGeo.dispose();
  } else {
    // succulent_boulders: sculptural xeriscape boulders + layered agave rosettes
    const rockMainGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.16 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.2, scaleX: 1.22, scaleY: 0.88, scaleZ: 0.96, seed: 89
    })));
    const rockMain = markNamedPart(makeMesh('planter_accent_boulder_1', rockMainGeo, matCoping));
    rockMain.position.set(-L.innerW * 0.20, L.soilTopY + 0.075 * S, -0.04 * S);
    rockMain.rotation.set(0.08, 0.42, -0.06);
    animGroup.add(rockMain);
    foliageColliderNodes.push(rockMain);
    rockMainGeo.dispose();

    const rockSubGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.5, scaleX: 1.15, scaleY: 0.76, scaleZ: 1.05, seed: 97
    })));
    const rockSub = makeMesh('planter_accent_boulder_2', rockSubGeo, matPlinth);
    rockSub.position.set(L.innerW * 0.26, L.soilTopY + 0.052 * S, -0.10 * S);
    rockSub.rotation.set(-0.06, 1.35, 0.08);
    animGroup.add(rockSub);
    rockSubGeo.dispose();

    const leafPts = [
      [0, 0],
      [0.034 * S, 0.06 * S],
      [0.026 * S, 0.16 * S],
      [0, 0.22 * S],
      [-0.026 * S, 0.16 * S],
      [-0.034 * S, 0.06 * S]
    ];
    const leafGeo = makeBeveledExtrude(leafPts, 0.016 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
    });
    const rosettes = [
      { id: 1, x: L.innerW * 0.10, z: 0.04 * S, rScale: 1.0 },
      { id: 2, x: -L.innerW * 0.28, z: 0.12 * S, rScale: 0.74 }
    ];
    for (const ros of rosettes) {
      for (let tier = 0; tier < 2; tier++) {
        const count = tier === 0 ? 7 : 5;
        const tilt = tier === 0 ? 0.78 : 0.38;
        const lScale = ros.rScale * (tier === 0 ? 1.0 : 0.74);
        for (let li = 0; li < count; li++) {
          const ang = (li / count) * Math.PI * 2 + tier * 0.45;
          const leaf = makeMesh(`agave_${ros.id}_t${tier + 1}_${li + 1}`, leafGeo, tier === 0 ? matFoliage : matFoliageLight);
          if (ros.id === 1 && tier === 0 && li === 0) markNamedPart(leaf);
          leaf.scale.set(lScale, lScale, lScale);
          leaf.position.set(
            ros.x + Math.sin(ang) * 0.028 * S * ros.rScale,
            L.soilTopY + 0.008 * S,
            ros.z + Math.cos(ang) * 0.028 * S * ros.rScale
          );
          leaf.rotation.order = 'YXZ';
          leaf.rotation.y = ang;
          leaf.rotation.x = tilt + (rand() - 0.5) * 0.08;
          animGroup.add(leaf);
          foliageColliderNodes.push(leaf);
        }
      }
    }
    leafGeo.dispose();
  }

  // 7. Strongly-Bound Sockets & Analytical Colliders
  const frontZ = hasBenchLedge ? (L.troughD * 0.5 + L.benchD + 0.04 * S) : (L.troughD * 0.5 + 0.04 * S);
  addSocket('front_entry', animGroup, [0, 0, frontZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.soilTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  if (hasBenchLedge) {
    addSocket('seat_point_1', animGroup, [0, L.benchY + 0.018 * S, L.troughD * 0.5 + L.benchD * 0.52], [0, 0, 0], {
      accepts: ['character_rider', 'prop_small', 'pickup']
    });
  }

  addAutoCollider([plinthMesh, troughMesh, copingMesh], {
    name: 'col_planter_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (benchColliderNodes.length > 0) {
    addAutoCollider(benchColliderNodes, {
      name: 'col_planter_bench',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }
  if (foliageColliderNodes.length > 0) {
    addAutoCollider(foliageColliderNodes, {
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