// Asset: wooden_window_flower_box | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'wooden_window_flower_box',
  name: 'Wooden Window Flower Box',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'window_sill',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_sill', 'wall_mountable', 'decorative_foliage', 'customizable_colorway'],
  sceneTags: ['window', 'flower_box', 'planter', 'wood', 'garden', 'cottage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear bracket anchor for mounting flush against exterior window sills or cottage walls',
    slot_1: 'Left soil bed slot for custom potted herbs, candles, or garden stakes',
    slot_2: 'Right soil bed slot for custom potted herbs, candles, or garden stakes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_cedar',
      options: ['warm_cedar', 'cottage_white', 'weathered_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.68,
      max: 1.32,
      step: 0.04
    },
    bloomDensity: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 4,
      step: 1
    },
    hasIronBrackets: {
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Cedar Cottage Box',
      values: { colorway: 'warm_cedar', accentColor: '', boxWidth: 0.96, bloomDensity: 3, hasIronBrackets: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact White Sill Planter',
      values: { colorway: 'cottage_white', accentColor: '', boxWidth: 0.68, bloomDensity: 1, hasIronBrackets: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Overgrown Window Box',
      values: { colorway: 'warm_cedar', accentColor: '#FF5C8A', boxWidth: 1.32, bloomDensity: 4, hasIronBrackets: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Fairy-Lit Evening Planter',
      values: { colorway: 'weathered_oak', accentColor: '#FF9E2C', boxWidth: 1.04, bloomDensity: 3, hasIronBrackets: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Lavender Sill Trough',
      values: { colorway: 'cottage_white', accentColor: '#8B6BFF', boxWidth: 1.16, bloomDensity: 2, hasIronBrackets: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cottage_window_shutter_pair',
    'terracotta_watering_can',
    'hanging_wrought_iron_lantern',
    'potted_balcony_herb_trio'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeSmoothBlob, makeTaperedTube, makeGroundFoliageClump, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_cedar', 'cottage_white', 'weathered_oak'], 'warm_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.68, 1.32, 0.96);
  const bloomDensity = clampInt(options.bloomDensity, 1, 4, 3);
  const hasIronBrackets = options.hasIronBrackets !== undefined ? Boolean(options.hasIronBrackets) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, bloomDensity, hasIronBrackets, nightMode, scale: scaleVal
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
    warm_cedar: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      soil: '#4B3626',
      foliage: '#468C43',
      foliageDark: '#2E6F40',
      petalMain: '#E04F5F',
      petalAlt: '#FFF2B8',
      pollen: '#F4B83A',
      glow: '#FF9E2C',
      clay: '#C86D4A'
    },
    cottage_white: {
      wood: '#EAE4D8',
      woodDark: '#C8BFB0',
      iron: '#454D57',
      brass: '#CFA150',
      soil: '#4A382A',
      foliage: '#4F9A4B',
      foliageDark: '#347445',
      petalMain: '#7E6CE6',
      petalAlt: '#FFD6E0',
      pollen: '#F7C948',
      glow: '#FFBC5E',
      clay: '#D47B56'
    },
    weathered_oak: {
      wood: '#7A634E',
      woodDark: '#524133',
      iron: '#2F353E',
      brass: '#C49444',
      soil: '#3F2E21',
      foliage: '#3D8240',
      foliageDark: '#285E37',
      petalMain: '#EB6B40',
      petalAlt: '#FFE7A3',
      pollen: '#F5B536',
      glow: '#FF9E2C',
      clay: '#B86242'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.warm_cedar;
  const heroPetalHex = resolveHex(accentColor, pal.petalMain);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.25 * S;
  const boxD = 0.27 * S;
  const footH = 0.028 * S;
  const wallThick = 0.028 * S;
  const rimH = 0.030 * S;
  const rimOverhang = 0.020 * S;
  const boxBaseY = footH;
  const boxTopY = footH + boxH;
  const soilY = footH + boxH * 0.78;
  const innerW = boxW - wallThick * 2.2;
  const innerD = boxD - wallThick * 2.2;
  const bracketOffsetX = boxW * 0.30;
  const rRivet = 0.0085 * S;
  const rBulb = 0.0115 * S;
  const rWire = 0.0032 * S;
  const rScroll = 0.0095 * S;

  const L = strictLayout({
    S, boxW, boxH, boxD, footH, wallThick, rimH, rimOverhang,
    boxBaseY, boxTopY, soilY, innerW, innerD, bracketOffsetX,
    rRivet, rBulb, rWire, rScroll, bloomDensity, hasIronBrackets
  });

  const matWood = makeMat('mat_box_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_box_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_box_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.55,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_box_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matSoil = makeMat('mat_box_soil', 'stone_mineral', {
    color: pal.soil,
    roughness: 0.90,
    metalness: 0.0,
    microKind: 'stone'
  });
  const matFoliage = makeMat('mat_box_foliage', 'organic_skin', {
    color: pal.foliage,
    roughness: 0.56,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matFoliageDark = makeMat('mat_box_foliage_dark', 'organic_skin', {
    color: pal.foliageDark,
    roughness: 0.60,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matPetalMain = makeMat('mat_box_petal_main', 'cloth_accent', {
    color: heroPetalHex,
    roughness: 0.44,
    metalness: 0.04
  });
  const matPetalAlt = makeMat('mat_box_petal_alt', 'cloth_accent', {
    color: pal.petalAlt,
    roughness: 0.46,
    metalness: 0.04
  });
  const matPollen = makeMat('mat_box_pollen', 'secondary_trim', {
    color: pal.pollen,
    roughness: 0.52,
    metalness: 0.02
  });
  const matClay = makeMat('mat_box_clay', 'primary_surface', {
    color: pal.clay,
    roughness: 0.68,
    metalness: 0.02,
    microKind: 'stone'
  });
  const matFairyGlow = makeMat('mat_box_fairy_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
    const petalHex = rHex(applied.accentColor, p.petalMain);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_box_wood) matByName.mat_box_wood.color.set(p.wood);
    if (matByName.mat_box_wood_dark) matByName.mat_box_wood_dark.color.set(p.woodDark);
    if (matByName.mat_box_iron) matByName.mat_box_iron.color.set(p.iron);
    if (matByName.mat_box_brass) matByName.mat_box_brass.color.set(p.brass);
    if (matByName.mat_box_soil) matByName.mat_box_soil.color.set(p.soil);
    if (matByName.mat_box_foliage) matByName.mat_box_foliage.color.set(p.foliage);
    if (matByName.mat_box_foliage_dark) matByName.mat_box_foliage_dark.color.set(p.foliageDark);
    if (matByName.mat_box_petal_main) matByName.mat_box_petal_main.color.set(petalHex);
    if (matByName.mat_box_petal_alt) matByName.mat_box_petal_alt.color.set(p.petalAlt);
    if (matByName.mat_box_pollen) matByName.mat_box_pollen.color.set(p.pollen);
    if (matByName.mat_box_clay) matByName.mat_box_clay.color.set(p.clay);
    if (matByName.mat_box_fairy_glow) {
      matByName.mat_box_fairy_glow.color.set(gHex);
      setDayEmissive(matByName.mat_box_fairy_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_box_fairy_glow, gHex, 1.55);
    }
  });

  // 1. Primary Wooden Trough (Hollow Cavity) + Sleeper Runners
  const troughGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallThick, L.boxH * 0.74, 0.012 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('planter_trough', troughGeo, matWood));
  troughMesh.position.set(0, L.boxBaseY + L.boxH * 0.5, 0);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  const runnerGeo = makeRoundedBox(0.068 * S, L.footH + 0.008 * S, L.boxD * 0.88, 0.008 * S, 1, 2.4);
  for (const [rIdx, rx] of [-L.bracketOffsetX, L.bracketOffsetX].entries()) {
    const runner = markNamedPart(makeMesh(`planter_runner_${rIdx + 1}`, runnerGeo, matWoodDark));
    runner.position.set(rx, L.footH * 0.5 + 0.002 * S, 0);
    animGroup.add(runner);
  }
  runnerGeo.dispose();

  // Horizontal Shiplap Relief Slats on Front (+Z) & Back (-Z)
  const slatH = (L.boxH - 0.048 * S) / 3;
  const slatGeo = makeRoundedBox(L.boxW - 0.048 * S, slatH * 0.84, 0.014 * S, 0.005 * S, 1, 2.3);
  for (const [sFace, sz] of [['front', 1], ['back', -1]]) {
    for (let si = 0; si < 3; si++) {
      const slat = makeMesh(`planter_slat_${sFace}_${si + 1}`, slatGeo, si === 1 ? matWood : matWoodDark);
      const sy = L.boxBaseY + 0.026 * S + slatH * (si + 0.5);
      slat.position.set(0, sy, sz * (L.boxD * 0.5 + 0.005 * S));
      slat.rotation.z = (rand() - 0.5) * 0.008;
      animGroup.add(slat);
    }
  }
  slatGeo.dispose();

  // Overhanging Mitered Top Rim Coping (4 Stepped Rails, Zero Coplanar Z-Fight)
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + L.rimOverhang * 2, L.rimH, L.wallThick + L.rimOverhang, 0.009 * S, 2, 2.35));
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick + L.rimOverhang, L.rimH - 0.006 * S, L.boxD - L.wallThick * 1.4, 0.008 * S, 2, 2.35));
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const rimFB = markNamedPart(makeMesh(`planter_rim_${tag}`, rimFBGeo, matWoodDark));
    rimFB.position.set(0, L.boxTopY + L.rimH * 0.36, sz * (L.boxD * 0.5 + L.rimOverhang * 0.35 - L.wallThick * 0.25));
    animGroup.add(rimFB);
  }
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const rimLR = markNamedPart(makeMesh(`planter_rim_${tag}`, rimLRGeo, matWoodDark));
    rimLR.position.set(sx * (L.boxW * 0.5 + L.rimOverhang * 0.32 - L.wallThick * 0.25), L.boxTopY + L.rimH * 0.36, 0);
    animGroup.add(rimLR);
  }
  rimFBGeo.dispose();
  rimLRGeo.dispose();

  // Bottom Plinth Apron Molding
  const apronGeo = makeRoundedBox(L.boxW + 0.018 * S, 0.026 * S, L.boxD + 0.018 * S, 0.007 * S, 1, 2.4);
  const apron = markNamedPart(makeMesh('planter_base_apron', apronGeo, matWoodDark));
  apron.position.set(0, L.boxBaseY + 0.014 * S, 0);
  animGroup.add(apron);
  apronGeo.dispose();

  // 2. Corner Straps / Pilasters & Forged Wrought-Iron Wall Brackets
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  if (L.hasIronBrackets) {
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.boxH + 0.006 * S, 0.036 * S, 0.007 * S, 1, 2.6));
    for (const [sxTag, sx] of [['l', 1], ['r', -1]]) {
      for (const [szTag, sz] of [['f', 1], ['b', -1]]) {
        const corner = makeMesh(`iron_corner_${sxTag}_${szTag}`, cornerGeo, matIron);
        corner.position.set(sx * (L.boxW * 0.5 - 0.004 * S), L.boxBaseY + L.boxH * 0.5, sz * (L.boxD * 0.5 - 0.004 * S));
        animGroup.add(corner);

        for (const [ri, ryFrac] of [0.22, 0.78].entries()) {
          const riv = makeMesh(`corner_rivet_${sxTag}_${szTag}_${ri + 1}`, rivetGeo, matBrass);
          riv.position.set(
            sx * (L.boxW * 0.5 + 0.008 * S),
            L.boxBaseY + L.boxH * ryFrac,
            sz * (L.boxD * 0.5 + 0.010 * S)
          );
          animGroup.add(riv);
        }
      }
    }
    cornerGeo.dispose();

    // Rear Wrought-Iron Wall-Mount Backplates + S-Scroll Under-Braces
    const platePts = [
      [-0.026 * S, 0.125 * S], [0.026 * S, 0.125 * S],
      [0.032 * S, 0.075 * S], [0.024 * S, -0.105 * S],
      [0, -0.132 * S], [-0.024 * S, -0.105 * S],
      [-0.032 * S, 0.075 * S]
    ];
    const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, 0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const cradleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, L.boxD + 0.024 * S, 0.005 * S, 1, 2.6));
    const scrollPts = [
      [0, L.boxBaseY + L.boxH * 0.14, -L.boxD * 0.5 - 0.008 * S],
      [0, L.boxBaseY + L.boxH * 0.30, -L.boxD * 0.5 - 0.038 * S],
      [0, L.boxBaseY + L.boxH * 0.56, -L.boxD * 0.5 - 0.044 * S],
      [0, L.boxBaseY + L.boxH * 0.80, -L.boxD * 0.5 - 0.024 * S],
      [0, L.boxBaseY + L.boxH * 0.88, -L.boxD * 0.5 + 0.008 * S]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [L.rScroll * 1.1, L.rScroll, L.rScroll * 0.9, L.rScroll, L.rScroll * 1.05], 14, 8, { profile: 'strap', aspect: 1.5, normalHint: [1, 0, 0] });

    for (const [bIdx, bx] of [-L.bracketOffsetX, L.bracketOffsetX].entries()) {
      const plate = markNamedPart(makeMesh(`wall_bracket_plate_${bIdx + 1}`, plateGeo, matIron));
      plate.position.set(bx, L.boxBaseY + L.boxH * 0.52, -L.boxD * 0.5 - 0.012 * S);
      animGroup.add(plate);

      const cradle = makeMesh(`wall_bracket_cradle_${bIdx + 1}`, cradleBarGeo, matIron);
      cradle.position.set(bx, L.boxBaseY + 0.006 * S, 0);
      animGroup.add(cradle);

      const scroll = markNamedPart(makeMesh(`wall_bracket_scroll_${bIdx + 1}`, scrollGeo, matIron));
      scroll.position.set(bx, 0, 0);
      animGroup.add(scroll);

      const boltTop = makeMesh(`bracket_bolt_top_${bIdx + 1}`, rivetGeo, matBrass);
      boltTop.position.set(bx, L.boxBaseY + L.boxH * 0.86, -L.boxD * 0.5 - 0.020 * S);
      animGroup.add(boltTop);

      const boltBot = makeMesh(`bracket_bolt_bot_${bIdx + 1}`, rivetGeo, matBrass);
      boltBot.position.set(bx, L.boxBaseY + L.boxH * 0.18, -L.boxD * 0.5 - 0.020 * S);
      animGroup.add(boltBot);
    }
    plateGeo.dispose();
    cradleBarGeo.dispose();
    scrollGeo.dispose();
  } else {
    const pilasterGeo = makeRoundedBox(0.038 * S, L.boxH + 0.004 * S, 0.038 * S, 0.008 * S, 1, 2.3);
    for (const [sxTag, sx] of [['l', 1], ['r', -1]]) {
      for (const [szTag, sz] of [['f', 1], ['b', -1]]) {
        const pil = makeMesh(`wood_pilaster_${sxTag}_${szTag}`, pilasterGeo, matWoodDark);
        pil.position.set(sx * (L.boxW * 0.5 - 0.005 * S), L.boxBaseY + L.boxH * 0.5, sz * (L.boxD * 0.5 - 0.005 * S));
        animGroup.add(pil);
      }
    }
    pilasterGeo.dispose();
  }

  // Front Brass Botanical Crest Plaque + Canvas Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.072 * S, 0.016 * S, 0.006 * S, 1, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('planter_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.boxBaseY + L.boxH * 0.50, L.boxD * 0.5 + 0.014 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  for (const [pIdx, px] of [-0.074 * S, 0.074 * S].entries()) {
    const pin = makeMesh(`plaque_pin_${pIdx + 1}`, rivetGeo, matIron);
    pin.position.set(px, L.boxBaseY + L.boxH * 0.50, L.boxD * 0.5 + 0.022 * S);
    animGroup.add(pin);
  }
  rivetGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_planter_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E4B85A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5D688';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLORA', w * 0.5, h * 0.52, w - 48);
  }, { width: 256, height: 112, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('planter_plaque_decal', plaqueMesh, matPlaqueDecal, [0.156 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 3. Soil Mound & Dense Layered Foliage Bed
  const soilGeo = makeSmoothBlob(L.innerD * 0.48, {
    wSeg: 14, hSeg: 8, amp: 0.06, freq: 3.4,
    scaleX: (L.innerW * 0.50) / (L.innerD * 0.48),
    scaleY: 0.42,
    scaleZ: 0.96,
    seed: 19
  });
  const soilMesh = markNamedPart(makeMesh('planter_soil_mound', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY - 0.012 * S, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const clumpCount = 3 + L.bloomDensity;
  for (let ci = 0; ci < clumpCount; ci++) {
    const t = clumpCount === 1 ? 0.5 : ci / (clumpCount - 1);
    const cx = (t - 0.5) * (L.innerW * 0.84) + (rand() - 0.5) * 0.03 * S;
    const cz = (rand() - 0.5) * (L.innerD * 0.48);
    const clump = makeGroundFoliageClump(`foliage_clump_${ci + 1}`, ci % 2 === 0 ? matFoliage : matFoliageDark, {
      blades: 7,
      width: 0.032 * S,
      height: (0.095 + rand() * 0.045) * S,
      tiltDeg: 30
    });
    clump.position.set(cx, L.soilY - 0.010 * S, cz);
    clump.rotation.y = rand() * Math.PI * 2;
    animGroup.add(clump);
  }

  // Broad Leaf Rosette Cushions (Enriches Top-Down & Side Silhouette)
  const leafPadGeo = makeSmoothBlob(0.034 * S, {
    wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.6, scaleX: 1.25, scaleY: 0.24, scaleZ: 0.82, seed: 31
  });
  const leafCount = 6 + L.bloomDensity * 3;
  for (let li = 0; li < leafCount; li++) {
    const t = li / Math.max(1, leafCount - 1);
    const lx = (t - 0.5) * (L.innerW * 0.92) + (rand() - 0.5) * 0.025 * S;
    const lz = (li % 2 === 0 ? 1 : -1) * (L.innerD * 0.28 + rand() * 0.025 * S);
    const leaf = makeMesh(`foliage_leaf_${li + 1}`, leafPadGeo, li % 3 === 0 ? matFoliageDark : matFoliage);
    leaf.position.set(lx, L.soilY + (0.022 + rand() * 0.026) * S, lz);
    leaf.rotation.set(
      (lz > 0 ? 0.28 : -0.24) + (rand() - 0.5) * 0.18,
      rand() * Math.PI * 2,
      (rand() - 0.5) * 0.25
    );
    animGroup.add(leaf);
  }
  leafPadGeo.dispose();

  // 4. Sculpted Hero Blossoms (Scaled by bloomDensity 1..4)
  const flowerCount = 2 + L.bloomDensity * 2;
  const petalGeo = makeSmoothBlob(0.024 * S, {
    wSeg: 8, hSeg: 6, amp: 0.05, freq: 2.4, scaleX: 0.95, scaleY: 0.34, scaleZ: 1.35, seed: 43
  });
  const pollenGeo = makeSmoothBlob(0.017 * S, {
    wSeg: 8, hSeg: 6, amp: 0.06, freq: 3.0, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 51
  });

  for (let fi = 0; fi < flowerCount; fi++) {
    const t = flowerCount === 1 ? 0.5 : fi / (flowerCount - 1);
    const fx = (t - 0.5) * (L.innerW * 0.86) + (rand() - 0.5) * 0.024 * S;
    const fz = ((fi % 3) - 1) * (L.innerD * 0.24) + (rand() - 0.5) * 0.018 * S;
    const stemH = (0.11 + (fi % 3) * 0.032 + rand() * 0.028) * S;
    const leanX = (t - 0.5) * 0.045 * S + (rand() - 0.5) * 0.02 * S;
    const leanZ = (fz >= 0 ? 0.032 : -0.018) * S + (rand() - 0.5) * 0.018 * S;
    const rStem = 0.0062 * S;

    const stemPts = [
      [fx, L.soilY - 0.018 * S, fz],
      [fx + leanX * 0.45, L.soilY + stemH * 0.52, fz + leanZ * 0.45],
      [fx + leanX, L.soilY + stemH, fz + leanZ]
    ];
    const stemGeo = makeTaperedTube(stemPts, [rStem * 1.15, rStem, rStem * 0.78], 8, 6);
    const stemMesh = makeMesh(`flower_stem_${fi + 1}`, stemGeo, matFoliageDark);
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const bloomGroup = new THREE.Group();
    bloomGroup.name = `flower_bloom_${fi + 1}`;
    bloomGroup.position.set(fx + leanX, L.soilY + stemH, fz + leanZ);
    bloomGroup.rotation.set(
      (fz >= 0 ? 0.34 : -0.18) + (rand() - 0.5) * 0.22,
      rand() * Math.PI * 2,
      -leanX * 2.2
    );

    const isHero = fi % 3 !== 2;
    const petalMat = isHero ? matPetalMain : matPetalAlt;
    const bloomScale = (isHero ? 1.05 : 0.86) + (rand() - 0.5) * 0.12;

    const centerMesh = makeMesh(`flower_center_${fi + 1}`, pollenGeo, matPollen);
    centerMesh.scale.setScalar(bloomScale);
    centerMesh.position.set(0, 0.006 * S, 0);
    bloomGroup.add(centerMesh);

    const petalCount = 5;
    for (let pi = 0; pi < petalCount; pi++) {
      const ang = (pi / petalCount) * Math.PI * 2;
      const pet = makeMesh(`flower_petal_${fi + 1}_${pi + 1}`, petalGeo, petalMat);
      pet.scale.setScalar(bloomScale);
      pet.position.set(Math.sin(ang) * 0.025 * S * bloomScale, 0.002 * S, Math.cos(ang) * 0.025 * S * bloomScale);
      pet.rotation.set(-0.22, ang, 0);
      bloomGroup.add(pet);
    }

    if (fi === 0 || fi === Math.floor(flowerCount / 2)) markNamedPart(bloomGroup);
    animGroup.add(bloomGroup);
  }
  petalGeo.dispose();
  pollenGeo.dispose();

  // 5. Asymmetric Cascading Ivy Vines (bloomDensity >= 2)
  if (L.bloomDensity >= 2) {
    const vineLeafGeo = makeSmoothBlob(0.019 * S, {
      wSeg: 6, hSeg: 5, amp: 0.06, freq: 2.5, scaleX: 1.05, scaleY: 0.24, scaleZ: 1.25, seed: 67
    });
    const vineSpecs = L.bloomDensity >= 4
      ? [[-L.boxW * 0.34, 0.15 * S, 1], [L.boxW * 0.26, 0.12 * S, 1], [-L.boxW * 0.10, 0.10 * S, -1]]
      : [[-L.boxW * 0.32, 0.14 * S, 1], [L.boxW * 0.28, 0.11 * S, 1]];

    for (const [vIdx, [vx, dropLen, vzSign]] of vineSpecs.entries()) {
      const zRim = vzSign * (L.boxD * 0.5 + L.rimOverhang + 0.008 * S);
      const vinePts = [
        [vx, L.soilY + 0.005 * S, vzSign * (L.innerD * 0.36)],
        [vx + 0.012 * S, L.boxTopY + L.rimH * 0.72, vzSign * (L.boxD * 0.5 - 0.005 * S)],
        [vx + 0.022 * S, L.boxTopY - dropLen * 0.28, zRim + vzSign * 0.014 * S],
        [vx - 0.008 * S, L.boxTopY - dropLen * 0.68, zRim + vzSign * 0.022 * S],
        [vx + 0.014 * S, L.boxTopY - dropLen, zRim + vzSign * 0.012 * S]
      ];
      const vineGeo = makeTaperedTube(vinePts, [0.0055 * S, 0.005 * S, 0.0046 * S, 0.004 * S, 0.0028 * S], 12, 6);
      const vineMesh = markNamedPart(makeMesh(`cascading_vine_${vIdx + 1}`, vineGeo, matFoliageDark));
      animGroup.add(vineMesh);
      vineGeo.dispose();

      for (let vl = 1; vl < vinePts.length; vl++) {
        const pt = vinePts[vl];
        const vLeaf = makeMesh(`vine_leaf_${vIdx + 1}_${vl}`, vineLeafGeo, vl % 2 === 0 ? matFoliage : matFoliageDark);
        vLeaf.position.set(pt[0] + (vl % 2 === 0 ? 0.012 : -0.012) * S, pt[1], pt[2] + vzSign * 0.008 * S);
        vLeaf.rotation.set(vzSign * 0.55, (vl % 2 === 0 ? 0.45 : -0.45), 0.2);
        animGroup.add(vLeaf);
      }
    }
    vineLeafGeo.dispose();
  }

  // 6. Asymmetric Artisan Accents: Garden Marker Stake (bloomDensity >= 3) & Mini Clay Pot (bloomDensity >= 4)
  if (L.bloomDensity >= 3) {
    const stakeStickGeo = makeRoundedBox(0.014 * S, 0.115 * S, 0.008 * S, 0.0025 * S, 1, 2.2);
    const stakeBoardGeo = makeRoundedBox(0.088 * S, 0.048 * S, 0.010 * S, 0.003 * S, 1, 2.2);
    const stakeX = L.innerW * 0.36;
    const stakeZ = L.innerD * 0.22;

    const stakeStick = makeMesh('garden_marker_stick', stakeStickGeo, matWoodDark);
    stakeStick.position.set(stakeX, L.soilY + 0.042 * S, stakeZ);
    stakeStick.rotation.set(0.08, -0.26, -0.10);
    animGroup.add(stakeStick);

    const stakeBoard = markNamedPart(makeMesh('garden_marker_board', stakeBoardGeo, matWood));
    stakeBoard.position.set(stakeX + 0.006 * S, L.soilY + 0.096 * S, stakeZ + 0.006 * S);
    stakeBoard.rotation.set(0.08, -0.26, -0.10);
    animGroup.add(stakeBoard);

    const matTagDecal = makeCanvasDecal('mat_herb_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7EFE0';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4726';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#3B6E3A';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('HERBS', w * 0.5, h * 0.52, w - 24);
    }, { width: 128, height: 64, roughness: 0.65, metalness: 0.0 });
    mountSurfaceDecal('garden_marker_decal', stakeBoard, matTagDecal, [0.072 * S, 0.036 * S], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });
    stakeStickGeo.dispose();
    stakeBoardGeo.dispose();
  }

  if (L.bloomDensity >= 4) {
    const potPts = [
      [0, 0], [0.026 * S, 0], [0.036 * S, 0.056 * S],
      [0.042 * S, 0.060 * S], [0.042 * S, 0.074 * S],
      [0.032 * S, 0.074 * S], [0.028 * S, 0.058 * S], [0, 0.058 * S]
    ];
    const miniPotGeo = K.makeLatheProfile(potPts, 14);
    const miniPot = markNamedPart(makeMesh('accent_mini_clay_pot', miniPotGeo, matClay));
    miniPot.position.set(-L.innerW * 0.38, L.soilY + 0.004 * S, -L.innerD * 0.16);
    miniPot.rotation.set(0.16, 0.3, -0.22);
    animGroup.add(miniPot);
    miniPotGeo.dispose();
  }

  // 7. Day/Night Draped Fairy-Light String Along Front Rim
  const wireZ = L.boxD * 0.5 + L.rimOverhang + 0.010 * S;
  const wireYTop = L.boxTopY + L.rimH * 0.42;
  const wirePts = [
    [-L.boxW * 0.44, wireYTop, wireZ - 0.006 * S],
    [-L.boxW * 0.22, wireYTop - 0.032 * S, wireZ + 0.008 * S],
    [0, wireYTop - 0.010 * S, wireZ + 0.004 * S],
    [L.boxW * 0.22, wireYTop - 0.034 * S, wireZ + 0.008 * S],
    [L.boxW * 0.44, wireYTop, wireZ - 0.006 * S]
  ];
  const wireGeo = makeTaperedTube(wirePts, L.rWire, 18, 6);
  const wireMesh = markNamedPart(makeMesh('fairy_light_wire', wireGeo, matIron));
  animGroup.add(wireMesh);
  wireGeo.dispose();

  const bulbGeo = new THREE.SphereGeometry(L.rBulb, 8, 6);
  for (let bi = 0; bi < wirePts.length; bi++) {
    const bp = wirePts[bi];
    const bulb = makeMesh(`fairy_light_bulb_${bi + 1}`, bulbGeo, matFairyGlow, false);
    bulb.position.set(bp[0], bp[1] - L.rBulb * 0.9, bp[2] + 0.004 * S);
    animGroup.add(bulb);
  }
  bulbGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('wall_mount', animGroup, [0, L.boxBaseY + L.boxH * 0.5, -L.boxD * 0.5], [0, Math.PI, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.28, L.soilY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.28, L.soilY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_flower_box_body',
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