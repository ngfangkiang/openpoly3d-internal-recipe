// Asset: planter_box | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi raised garden planter box with hollow cavity, mitered rim, brass brackets, layered botanicals, botanical plaque decal, optional timber lattice trellis, and warm hanging lantern.

export const meta = {
  id: 'planter_box',
  name: 'Garden Planter Box',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'decorative_foliage', 'ambient_lighting', 'customizable_colorway'],
  sceneTags: ['garden', 'planter', 'flower_box', 'outdoor', 'cozy', 'botanical', 'trellis'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the soil bed for mounting extra potted plants, garden gnomes, or status VFX',
    top_stack: 'Upper rim or trellis cap anchor for small garden ornaments or bird props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_garden',
      options: ['cedar_garden', 'mossy_stone', 'painted_cottage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.16,
      min: 0.85,
      max: 1.50,
      step: 0.05
    },
    hasTrellis: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    plantDensity: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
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
      label: 'Cedar Trellis Planter',
      values: { colorway: 'cedar_garden', accentColor: '', boxWidth: 1.16, hasTrellis: true, plantDensity: 2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stone Herb Box',
      values: { colorway: 'mossy_stone', accentColor: '', boxWidth: 0.85, hasTrellis: false, plantDensity: 1, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cottage Arbor',
      values: { colorway: 'painted_cottage', accentColor: '', boxWidth: 1.50, hasTrellis: true, plantDensity: 3, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Lantern Planter',
      values: { colorway: 'cedar_garden', accentColor: '#FF9E2C', boxWidth: 1.20, hasTrellis: true, plantDensity: 2, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Blooming Stone Bed',
      values: { colorway: 'mossy_stone', accentColor: '#FF5C8A', boxWidth: 1.35, hasTrellis: false, plantDensity: 3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_watering_can',
    'wooden_garden_bench',
    'potting_worktable',
    'hanging_flower_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_garden', 'mossy_stone', 'painted_cottage'], 'cedar_garden');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.85, 1.50, 1.16);
  const hasTrellis = options.hasTrellis !== undefined ? Boolean(options.hasTrellis) : true;
  const plantDensity = clampInt(options.plantDensity, 1, 3, 2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasTrellis, plantDensity, nightMode, scale: scaleVal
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
    cedar_garden: {
      body: '#9C6B3F',
      trim: '#6E4726',
      metal: '#D4A24C',
      iron: '#3A414A',
      soil: '#4A3525',
      foliage: '#4E9F44',
      foliageAlt: '#78C257',
      flower: '#FF6B7A',
      glow: '#FF9E2C',
      plaqueBg: '#5C3A1E',
      plaqueBorder: '#D4A24C'
    },
    mossy_stone: {
      body: '#7A828E',
      trim: '#565E6A',
      metal: '#505864',
      iron: '#343A42',
      soil: '#423124',
      foliage: '#3F8E4C',
      foliageAlt: '#6BB85E',
      flower: '#F6B93B',
      glow: '#FFAE42',
      plaqueBg: '#414752',
      plaqueBorder: '#B8C4D0'
    },
    painted_cottage: {
      body: '#EFE6D5',
      trim: '#5D8AA8',
      metal: '#D4A24C',
      iron: '#434C59',
      soil: '#4E3828',
      foliage: '#56A846',
      foliageAlt: '#84CC62',
      flower: '#E0569C',
      glow: '#FFB347',
      plaqueBg: '#3D5F75',
      plaqueBorder: '#FFF6E5'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_garden;
  const flowerHex = resolveHex(accentColor, pal.flower);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const bodyH = 0.44 * S;
  const boxD = 0.58 * S;
  const footH = 0.068 * S;
  const wallThick = 0.056 * S;
  const rimH = 0.048 * S;
  const rimOverhang = 0.026 * S;
  const rimTopY = footH + bodyH + rimH - 0.008 * S;
  const soilY = footH + bodyH - 0.065 * S;
  const innerW = boxW - wallThick * 2 - 0.016 * S;
  const innerD = boxD - wallThick * 2 - 0.016 * S;
  const trellisH = 0.78 * S;
  const trellisTopY = rimTopY + trellisH;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, boxW, bodyH, boxD, footH, wallThick, rimH, rimOverhang,
    rimTopY, soilY, innerW, innerD, trellisH, trellisTopY, smoothness,
    hasTrellis, plantDensity
  });

  const matBody = makeMat('mat_planter_body', 'wood_natural', {
    color: pal.body,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: colorway === 'mossy_stone' ? 'stone' : 'wood',
    weathering: 'subtle',
    aoMode: 'warm'
  });
  const matTrim = makeMat('mat_planter_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.70,
    metalness: 0.03,
    microTexture: true,
    microKind: colorway === 'mossy_stone' ? 'stone' : 'wood',
    aoMode: 'warm'
  });
  const matMetal = makeMat('mat_planter_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_planter_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.84
  });
  const matSoil = makeMat('mat_planter_soil', 'stone_mineral', {
    color: pal.soil,
    roughness: 0.92,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone',
    aoBottom: 0.52
  });
  const matFoliage = makeMat('mat_planter_foliage', 'organic_skin', {
    color: pal.foliage,
    roughness: 0.56,
    metalness: 0.02,
    aoMode: 'warm',
    aoBottom: 0.62
  });
  const matFoliageAlt = makeMat('mat_planter_foliage_alt', 'organic_skin', {
    color: pal.foliageAlt,
    roughness: 0.52,
    metalness: 0.02,
    aoMode: 'warm',
    aoBottom: 0.66
  });
  const matFlower = makeMat('mat_planter_flower', 'cloth_accent', {
    color: flowerHex,
    roughness: 0.44,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matPollen = makeMat('mat_planter_pollen', 'cloth_accent', {
    color: '#FFE066',
    roughness: 0.48,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_planter_glass', 'glass_clear', {
    color: '#FFF4DC',
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matGlow = makeMat('mat_planter_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_garden;
    const fHex = rHex(applied.accentColor, p.flower);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_planter_body) matByName.mat_planter_body.color.set(p.body);
    if (matByName.mat_planter_trim) matByName.mat_planter_trim.color.set(p.trim);
    if (matByName.mat_planter_metal) matByName.mat_planter_metal.color.set(p.metal);
    if (matByName.mat_planter_iron) matByName.mat_planter_iron.color.set(p.iron);
    if (matByName.mat_planter_soil) matByName.mat_planter_soil.color.set(p.soil);
    if (matByName.mat_planter_foliage) matByName.mat_planter_foliage.color.set(p.foliage);
    if (matByName.mat_planter_foliage_alt) matByName.mat_planter_foliage_alt.color.set(p.foliageAlt);
    if (matByName.mat_planter_flower) matByName.mat_planter_flower.color.set(fHex);
    if (matByName.mat_planter_glow) {
      matByName.mat_planter_glow.color.set(gHex);
      setDayEmissive(matByName.mat_planter_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_planter_glow, gHex, 1.45);
    }
  });

  const basinGroup = markNamedPart(makeGroup('planter_basin_group'));
  animGroup.add(basinGroup);

  // 1. Primary Hollow Basin
  const basinGeo = makeRecessedPanel(
    L.boxW, L.bodyH, L.boxD,
    L.wallThick, L.bodyH * 0.68, 0.016 * S,
    { upAxis: '+y' }
  );
  const basinMesh = markNamedPart(makeMesh('planter_basin', basinGeo, matBody));
  basinMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  basinGroup.add(basinMesh);
  basinGeo.dispose();

  // 2. Chunky Corner Feet, Vertical Corner Posts, Brass Brackets & Rivets
  const footFullH = L.footH + 0.018 * S;
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, footFullH, 0.092 * S, 0.014 * S, 2, L.smoothness, 1.12));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.bodyH + 0.010 * S, 0.068 * S, 0.012 * S, 2, L.smoothness));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.080 * S, 0.044 * S, 0.080 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`planter_foot_${sideTag}`, footGeo, matTrim);
      foot.position.set(sx * (L.boxW * 0.5 - 0.056 * S), footFullH * 0.5, sz * (L.boxD * 0.5 - 0.056 * S));
      basinGroup.add(foot);

      const post = makeMesh(`planter_post_${sideTag}`, postGeo, matTrim);
      post.position.set(sx * (L.boxW * 0.5 - 0.022 * S), L.footH + L.bodyH * 0.5, sz * (L.boxD * 0.5 - 0.022 * S));
      basinGroup.add(post);

      for (const [bIdx, byFrac] of [0.22, 0.78].entries()) {
        const bracket = makeMesh(`planter_bracket_${sideTag}_${bIdx + 1}`, bracketGeo, matMetal);
        bracket.position.set(
          sx * (L.boxW * 0.5 - 0.020 * S),
          L.footH + L.bodyH * byFrac,
          sz * (L.boxD * 0.5 - 0.020 * S)
        );
        basinGroup.add(bracket);

        const rivet = makeMesh(`planter_rivet_${sideTag}_${bIdx + 1}`, rivetGeo, matMetal);
        rivet.position.set(
          sx * (L.boxW * 0.5 - 0.014 * S),
          L.footH + L.bodyH * byFrac,
          sz * (L.boxD * 0.5 + 0.020 * S)
        );
        basinGroup.add(rivet);
      }
    }
  }
  footGeo.dispose();
  postGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  // 3. Mitered Overhanging Rim Cap (Stepped Non-Overlapping X/Z Rails -> Zero Z-Fighting)
  const rimY = L.rimTopY - L.rimH * 0.5;
  const rimSpanX = L.boxW + L.rimOverhang * 2;
  const rimRailD = L.wallThick + L.rimOverhang;
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimSpanX, L.rimH, rimRailD, 0.012 * S, 2, L.smoothness));
  for (const [rIdx, sz] of [-1, 1].entries()) {
    const rimFB = makeMesh(`planter_rim_${rIdx === 0 ? 'back' : 'front'}`, rimFBGeo, matTrim);
    rimFB.position.set(0, rimY, sz * (L.boxD * 0.5 + L.rimOverhang - rimRailD * 0.5));
    basinGroup.add(rimFB);
  }
  rimFBGeo.dispose();

  const sideSpanZ = Math.max(0.08 * S, L.boxD + L.rimOverhang * 2 - rimRailD * 2 - 0.004 * S);
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimRailD, L.rimH - 0.004 * S, sideSpanZ, 0.011 * S, 2, L.smoothness));
  for (const [sIdx, sx] of [-1, 1].entries()) {
    const rimLR = makeMesh(`planter_rim_${sIdx === 0 ? 'right' : 'left'}`, rimLRGeo, matTrim);
    rimLR.position.set(sx * (L.boxW * 0.5 + L.rimOverhang - rimRailD * 0.5), rimY - 0.002 * S, 0);
    basinGroup.add(rimLR);
  }
  rimLRGeo.dispose();

  // 4. Sculpted Horizontal Belly Slats (Front +Z & Back -Z for 4-View Polish)
  const slatSpanX = L.boxW - 0.12 * S;
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatSpanX, 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.4));
  for (const sz of [-1, 1]) {
    for (const [sIdx, yFrac] of [0.32, 0.68].entries()) {
      const slat = makeMesh(`planter_slat_${sz > 0 ? 'f' : 'b'}_${sIdx + 1}`, slatGeo, matTrim);
      slat.position.set(0, L.footH + L.bodyH * yFrac, sz * (L.boxD * 0.5 + 0.006 * S));
      basinGroup.add(slat);
    }
  }
  slatGeo.dispose();

  // 5. Twin Forged Side Handles & Backing Plates
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.072 * S, 0.14 * S, 0.005 * S, 1, 2.6));
  const handleRingGeo = new THREE.TorusGeometry(0.048 * S, 0.010 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`planter_handle_plate_${tag}`, handlePlateGeo, matIron);
    plate.position.set(sx * (L.boxW * 0.5 + 0.006 * S), L.footH + L.bodyH * 0.54, 0);
    basinGroup.add(plate);

    const ring = makeMesh(`planter_handle_ring_${tag}`, handleRingGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.boxW * 0.5 + 0.018 * S), L.footH + L.bodyH * 0.50, 0);
    basinGroup.add(ring);
  }
  handlePlateGeo.dispose();
  handleRingGeo.dispose();

  // 6. Front Botanical Nameplate Plaque + 256x128 Canvas Decal
  const plaqueW = Math.min(0.36 * S, L.boxW * 0.34);
  const plaqueH = 0.125 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-plaqueW * 0.5, -plaqueH * 0.44],
      [plaqueW * 0.5, -plaqueH * 0.44],
      [plaqueW * 0.54, 0],
      [plaqueW * 0.5, plaqueH * 0.44],
      [-plaqueW * 0.5, plaqueH * 0.44],
      [-plaqueW * 0.54, 0]
    ],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const plaqueMesh = markNamedPart(makeMesh('planter_front_plaque', plaqueGeo, matTrim));
  plaqueMesh.position.set(0, L.footH + L.bodyH * 0.50, L.boxD * 0.5 + 0.014 * S);
  basinGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_planter_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.plaqueBorder;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#78C257';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.22, h * 0.50, 16, 8, -0.45, 0, Math.PI * 2);
    ctx2d.ellipse(w * 0.78, h * 0.50, 16, 8, 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOTANICA', w * 0.5, h * 0.52, w - 76);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.10 });
  mountSurfaceDecal('planter_plaque_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.86, plaqueH * 0.74], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: basinGroup
  });

  // 7. Rich Soil Bed Mound & Nestled Garden Pebbles
  const soilGeo = makeSmoothBlob(0.5, {
    wSeg: 14, hSeg: 8, amp: 0.045, freq: 3.2,
    scaleX: L.innerW, scaleY: 0.13 * S, scaleZ: L.innerD, seed: 19
  });
  const soilMesh = markNamedPart(makeMesh('planter_soil_mound', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.036 * S, {
    wSeg: 6, hSeg: 5, amp: 0.14, freq: 2.8, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.95, seed: 31
  })));
  for (const [pIdx, pxFrac, pzFrac] of [[-0.36, 0.24], [0.06, 0.30], [0.34, -0.22], [-0.18, -0.26]].entries()) {
    const pebble = makeMesh(`planter_pebble_${pIdx + 1}`, pebbleGeo, matTrim);
    pebble.position.set(pxFrac * L.innerW, L.soilY + 0.036 * S, pzFrac * L.innerD);
    pebble.rotation.set((rand() - 0.5) * 0.3, rand() * Math.PI * 2, (rand() - 0.5) * 0.3);
    animGroup.add(pebble);
  }
  pebbleGeo.dispose();

  // 8. Layered Vinyl-Chibi Foliage Clumps, Sculpted Flowers & Cascading Ivy
  const foliageGroup = markNamedPart(makeGroup('planter_foliage_group'));
  animGroup.add(foliageGroup);

  const clumpSpecs = plantDensity === 1
    ? [[-0.28, -0.02, 0.14, 0], [0.02, 0.04, 0.16, 1], [0.29, -0.04, 0.13, 0]]
    : plantDensity === 2
      ? [[-0.34, -0.08, 0.16, 0], [-0.14, 0.08, 0.15, 1], [0.04, -0.06, 0.18, 0], [0.22, 0.07, 0.15, 1], [0.36, -0.06, 0.14, 0]]
      : [
          [-0.38, -0.10, 0.17, 0], [-0.24, 0.10, 0.15, 1], [-0.09, -0.08, 0.18, 0],
          [0.06, 0.09, 0.16, 1], [0.19, -0.09, 0.17, 0], [0.33, 0.07, 0.15, 1], [0.39, -0.06, 0.14, 0]
        ];

  const leafDropGeo = makeSmoothBlob(0.034 * S, {
    wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.5, scaleX: 0.72, scaleY: 1.35, scaleZ: 0.42, seed: 47
  });

  for (const [cIdx, [cxFrac, czFrac, baseR, altFlag]] of clumpSpecs.entries()) {
    const rBush = baseR * S;
    const bushGeo = makeSmoothBlob(rBush, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.1,
      scaleX: 1.15, scaleY: 0.86, scaleZ: 1.05, seed: 50 + cIdx * 7
    });
    const bush = makeMesh(`planter_bush_${cIdx + 1}`, bushGeo, altFlag ? matFoliageAlt : matFoliage);
    const bx = cxFrac * L.innerW;
    const bz = czFrac * L.innerD;
    const by = L.soilY + rBush * 0.62;
    bush.position.set(bx, by, bz);
    bush.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
    foliageGroup.add(bush);
    bushGeo.dispose();

    // Crown sprout blades
    for (let k = 0; k < 3; k++) {
      const ang = (k / 3) * Math.PI * 2 + cIdx * 0.7;
      const sprout = makeMesh(`planter_sprout_${cIdx + 1}_${k + 1}`, leafDropGeo, altFlag ? matFoliage : matFoliageAlt);
      sprout.position.set(bx + Math.cos(ang) * rBush * 0.55, by + rBush * 0.58, bz + Math.sin(ang) * rBush * 0.55);
      sprout.rotation.set(0.38 * Math.sin(ang), ang, -0.38 * Math.cos(ang));
      foliageGroup.add(sprout);
    }
  }

  // Sculpted Flowers on Curved Stems (plantDensity >= 2)
  const petalGeo = makeSmoothBlob(0.026 * S, {
    wSeg: 7, hSeg: 5, amp: 0.05, freq: 2.2, scaleX: 1.0, scaleY: 0.44, scaleZ: 1.25, seed: 83
  });
  const pollenGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);

  if (plantDensity >= 2) {
    const flowerPositions = plantDensity === 2
      ? [[-0.30, 0.04, 0.24], [-0.10, -0.04, 0.28], [0.12, 0.05, 0.26], [0.30, -0.02, 0.22], [-0.20, -0.14, 0.20]]
      : [
          [-0.36, 0.02, 0.25], [-0.22, 0.12, 0.27], [-0.08, -0.06, 0.31], [0.05, 0.08, 0.29],
          [0.18, -0.05, 0.27], [0.32, 0.06, 0.24], [-0.14, -0.16, 0.22], [0.24, -0.14, 0.23]
        ];

    for (const [fIdx, [fxFrac, fzFrac, stemHVal]] of flowerPositions.entries()) {
      const fx = fxFrac * L.innerW;
      const fz = fzFrac * L.innerD;
      const stemH = stemHVal * S;
      const swayX = ((fIdx % 2 === 0 ? 1 : -1) * 0.032) * S;
      const swayZ = ((fIdx % 3 === 0 ? 1 : -1) * 0.024) * S;
      const rStem = 0.0085 * S;

      const stemGeo = makeTaperedTube([
        [fx, L.soilY + 0.01 * S, fz],
        [fx + swayX * 0.45, L.soilY + stemH * 0.52, fz + swayZ * 0.45],
        [fx + swayX, L.soilY + stemH, fz + swayZ]
      ], [rStem * 1.15, rStem, rStem * 0.8], 8, 6);
      const stemMesh = makeMesh(`planter_stem_${fIdx + 1}`, stemGeo, matFoliage);
      foliageGroup.add(stemMesh);
      stemGeo.dispose();

      const headGroup = makeGroup(`planter_flower_${fIdx + 1}`);
      headGroup.position.set(fx + swayX, L.soilY + stemH, fz + swayZ);
      headGroup.rotation.set(0.24 + (rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
      foliageGroup.add(headGroup);

      const centerMesh = makeMesh(`planter_pollen_${fIdx + 1}`, pollenGeo, matPollen);
      headGroup.add(centerMesh);

      for (let p = 0; p < 5; p++) {
        const pAng = (p / 5) * Math.PI * 2;
        const petal = makeMesh(`planter_petal_${fIdx + 1}_${p + 1}`, petalGeo, matFlower);
        petal.position.set(Math.cos(pAng) * 0.030 * S, -0.004 * S, Math.sin(pAng) * 0.030 * S);
        petal.rotation.y = -pAng;
        petal.rotation.z = 0.22;
        headGroup.add(petal);
      }
    }
  }
  petalGeo.dispose();
  pollenGeo.dispose();

  // Cascading Front Rim Ivy Vines (plantDensity === 3)
  if (plantDensity >= 3) {
    for (const [vIdx, vxFrac] of [-0.28, 0.24].entries()) {
      const vx = vxFrac * L.innerW;
      const zRimOut = L.boxD * 0.5 + L.rimOverhang + 0.014 * S;
      const vinePts = [
        [vx, L.soilY + 0.04 * S, L.innerD * 0.35],
        [vx + 0.015 * S, L.rimTopY + 0.022 * S, L.boxD * 0.5],
        [vx - 0.010 * S, L.rimTopY - 0.09 * S, zRimOut],
        [vx + 0.018 * S, L.rimTopY - 0.22 * S, zRimOut + 0.006 * S]
      ];
      const vineGeo = makeTaperedTube(vinePts, [0.009 * S, 0.008 * S, 0.007 * S, 0.005 * S], 10, 6);
      const vineMesh = makeMesh(`planter_ivy_vine_${vIdx + 1}`, vineGeo, matFoliage);
      foliageGroup.add(vineMesh);
      vineGeo.dispose();

      for (const [lIdx, pt] of [vinePts[1], vinePts[2], vinePts[3]].entries()) {
        const ivyLeaf = makeMesh(`planter_ivy_leaf_${vIdx + 1}_${lIdx + 1}`, leafDropGeo, lIdx % 2 === 0 ? matFoliageAlt : matFoliage);
        ivyLeaf.position.set(pt[0] + (lIdx % 2 === 0 ? 0.016 : -0.016) * S, pt[1], pt[2] + 0.010 * S);
        ivyLeaf.rotation.set(0.85, (lIdx % 2 === 0 ? 0.4 : -0.4), 0.25);
        foliageGroup.add(ivyLeaf);
      }
    }
  }

  // 9. Hero Asymmetry: Cozy Hand Trowel Tucked into Right-Front Soil
  const trowelGroup = markNamedPart(makeGroup('planter_garden_trowel'));
  trowelGroup.position.set(L.innerW * 0.38, L.soilY + 0.048 * S, L.innerD * 0.24);
  trowelGroup.rotation.set(-0.42, -0.35, -0.28);
  animGroup.add(trowelGroup);

  const trowelHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.115 * S, 0.028 * S, 0.010 * S, 2, 2.2));
  const trowelHandle = makeMesh('trowel_handle', trowelHandleGeo, matTrim);
  trowelHandle.position.set(0, 0.078 * S, 0);
  trowelGroup.add(trowelHandle);
  trowelHandleGeo.dispose();

  const trowelFerruleGeo = new THREE.CylinderGeometry(0.013 * S, 0.015 * S, 0.022 * S, 8);
  const trowelFerrule = makeMesh('trowel_ferrule', trowelFerruleGeo, matMetal);
  trowelFerrule.position.set(0, 0.018 * S, 0);
  trowelGroup.add(trowelFerrule);
  trowelFerruleGeo.dispose();

  const trowelBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, 0.012 * S], [0.024 * S, 0.012 * S], [0.028 * S, -0.055 * S], [0, -0.095 * S], [-0.028 * S, -0.055 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const trowelBlade = makeMesh('trowel_blade', trowelBladeGeo, matIron);
  trowelBlade.position.set(0, 0.0, 0);
  trowelGroup.add(trowelBlade);
  trowelBladeGeo.dispose();

  // 10. Optional Back Timber Lattice Trellis + Asymmetric Hanging Brass Lantern
  const trellisGroup = hasTrellis ? markNamedPart(makeGroup('planter_trellis_group')) : null;
  if (hasTrellis && trellisGroup) {
    animGroup.add(trellisGroup);
    const zTrellis = -L.boxD * 0.5 + 0.012 * S;
    const postHalfSpanX = L.boxW * 0.5 - 0.055 * S;
    const tPostH = L.trellisH + 0.025 * S;

    const tPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, tPostH, 0.056 * S, 0.010 * S, 2, L.smoothness));
    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.036 * S, 0.072 * S, 0.010 * S, 2, 2.4, 0.72));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const tPost = makeMesh(`trellis_post_${tag}`, tPostGeo, matTrim);
      tPost.position.set(sx * postHalfSpanX, L.rimTopY + L.trellisH * 0.5 - 0.012 * S, zTrellis);
      trellisGroup.add(tPost);

      const finial = makeMesh(`trellis_finial_${tag}`, finialGeo, matMetal);
      finial.position.set(sx * postHalfSpanX, L.trellisTopY + 0.014 * S, zTrellis);
      trellisGroup.add(finial);
    }
    tPostGeo.dispose();
    finialGeo.dispose();

    const railSpanX = postHalfSpanX * 2 + 0.090 * S;
    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpanX, 0.052 * S, 0.062 * S, 0.012 * S, 2, L.smoothness));
    const topRail = makeMesh('trellis_top_rail', topRailGeo, matTrim);
    topRail.position.set(0, L.trellisTopY - 0.036 * S, zTrellis);
    trellisGroup.add(topRail);
    topRailGeo.dispose();

    const botRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(postHalfSpanX * 2 - 0.04 * S, 0.034 * S, 0.044 * S, 0.008 * S, 1, 2.4));
    const botRail = makeMesh('trellis_bot_rail', botRailGeo, matTrim);
    botRail.position.set(0, L.rimTopY + 0.10 * S, zTrellis);
    trellisGroup.add(botRail);
    botRailGeo.dispose();

    // Non-overlapping Lattice Slats (Vertical offset +0.008*S Z vs Horizontal -0.008*S Z)
    const vCount = boxWidth >= 1.25 ? 4 : 3;
    const vSlatH = L.trellisH - 0.14 * S;
    const vSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, vSlatH, 0.014 * S, 0.004 * S, 1, 2.2));
    for (let i = 0; i < vCount; i++) {
      const frac = (i + 1) / (vCount + 1);
      const vx = -postHalfSpanX + frac * (postHalfSpanX * 2);
      const vSlat = makeMesh(`trellis_vslat_${i + 1}`, vSlatGeo, matBody);
      vSlat.position.set(vx, L.rimTopY + 0.10 * S + vSlatH * 0.5, zTrellis + 0.008 * S);
      trellisGroup.add(vSlat);
    }
    vSlatGeo.dispose();

    const hSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(postHalfSpanX * 2 - 0.04 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.2));
    for (const [hIdx, yFrac] of [0.34, 0.62, 0.86].entries()) {
      const hSlat = makeMesh(`trellis_hslat_${hIdx + 1}`, hSlatGeo, matBody);
      hSlat.position.set(0, L.rimTopY + 0.10 * S + vSlatH * yFrac, zTrellis - 0.008 * S);
      trellisGroup.add(hSlat);
    }
    hSlatGeo.dispose();

    // Climbing Trellis Vine on Right-Back Lattice
    const climbPts = [
      [-postHalfSpanX * 0.55, L.soilY + 0.05 * S, zTrellis + 0.05 * S],
      [-postHalfSpanX * 0.35, L.rimTopY + L.trellisH * 0.35, zTrellis + 0.025 * S],
      [-postHalfSpanX * 0.58, L.rimTopY + L.trellisH * 0.68, zTrellis + 0.028 * S],
      [-postHalfSpanX * 0.22, L.trellisTopY - 0.05 * S, zTrellis + 0.026 * S]
    ];
    const climbGeo = makeTaperedTube(climbPts, [0.010 * S, 0.008 * S, 0.007 * S, 0.005 * S], 12, 6);
    const climbMesh = makeMesh('trellis_climbing_vine', climbGeo, matFoliage);
    trellisGroup.add(climbMesh);
    climbGeo.dispose();

    for (const [kIdx, pt] of [climbPts[1], climbPts[2], climbPts[3]].entries()) {
      const clLeaf = makeMesh(`trellis_vine_leaf_${kIdx + 1}`, leafDropGeo, kIdx % 2 === 0 ? matFoliageAlt : matFoliage);
      clLeaf.position.set(pt[0] + 0.022 * S, pt[1], pt[2] + 0.012 * S);
      clLeaf.rotation.set(0.4, 0.3 * (kIdx + 1), -0.5);
      trellisGroup.add(clLeaf);
    }

    // Hero Asymmetry: Hanging Brass Garden Lantern on Left Trellis Post (+X)
    const hookAnchor = [postHalfSpanX, L.trellisTopY - 0.11 * S, zTrellis + 0.022 * S];
    const hookTip = [postHalfSpanX + 0.015 * S, L.trellisTopY - 0.075 * S, zTrellis + 0.195 * S];
    const armGeo = makeTaperedTube([
      hookAnchor,
      [postHalfSpanX + 0.008 * S, L.trellisTopY - 0.055 * S, zTrellis + 0.115 * S],
      hookTip
    ], [0.011 * S, 0.009 * S, 0.008 * S], 10, 6);
    const armMesh = makeMesh('trellis_lantern_arm', armGeo, matIron);
    trellisGroup.add(armMesh);
    armGeo.dispose();

    const lanternTopY = hookTip[1] - 0.055 * S;
    makeStrutBetween('trellis_lantern_chain', hookTip, [hookTip[0], lanternTopY, hookTip[2]], 0.006 * S, matIron, {
      embed: 0.008 * S, radialSeg: 6, parent: trellisGroup
    });

    const lanternCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.028 * S, 0.095 * S, 0.008 * S, 2, 2.4, 0.55));
    const lanternCap = makeMesh('trellis_lantern_cap', lanternCapGeo, matMetal);
    lanternCap.position.set(hookTip[0], lanternTopY - 0.010 * S, hookTip[2]);
    trellisGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternH = 0.115 * S;
    const lanternMidY = lanternTopY - 0.022 * S - lanternH * 0.5;
    const lanternGlassGeo = new THREE.CylinderGeometry(0.036 * S, 0.032 * S, lanternH, 10);
    const lanternGlass = makeMesh('trellis_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(hookTip[0], lanternMidY, hookTip[2]);
    trellisGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const rBulb = 0.020 * S;
    const lanternCoreGeo = new THREE.SphereGeometry(rBulb, 10, 8);
    const lanternCore = markNamedPart(makeMesh('trellis_lantern_core', lanternCoreGeo, matGlow, false));
    lanternCore.position.set(hookTip[0], lanternMidY, hookTip[2]);
    trellisGroup.add(lanternCore);
    lanternCoreGeo.dispose();

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.024 * S, 0.088 * S, 0.007 * S, 2, 2.4));
    const lanternBase = makeMesh('trellis_lantern_base', lanternBaseGeo, matMetal);
    lanternBase.position.set(hookTip[0], lanternMidY - lanternH * 0.5 - 0.010 * S, hookTip[2]);
    trellisGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    // Subtle Fairy-Light Accent Bulbs along Top Rail (<= 10% Emissive Accent)
    const fairyGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const [bIdx, bxFrac] of [-0.35, 0.0, 0.35].entries()) {
      const bulb = makeMesh(`trellis_fairy_bulb_${bIdx + 1}`, fairyGeo, matGlow, false);
      bulb.position.set(bxFrac * postHalfSpanX * 1.6, L.trellisTopY - 0.068 * S, zTrellis + 0.024 * S);
      trellisGroup.add(bulb);
    }
    fairyGeo.dispose();
  } else {
    // Low-Profile Solar Garden Stake Light when Trellis is Disabled (Night Affordance)
    const sx = -L.innerW * 0.36;
    const sz = -L.innerD * 0.24;
    const stakeTopY = L.soilY + 0.24 * S;
    makeStrutBetween('solar_stake_post', [sx, L.soilY - 0.02 * S, sz], [sx, stakeTopY, sz], 0.008 * S, matIron, {
      embed: 0.006 * S, radialSeg: 6, parent: animGroup
    });
    const stakeBulbGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
    const stakeBulb = markNamedPart(makeMesh('solar_stake_bulb', stakeBulbGeo, matGlow, false));
    stakeBulb.position.set(sx, stakeTopY + 0.018 * S, sz);
    animGroup.add(stakeBulb);
    stakeBulbGeo.dispose();

    const stakeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.018 * S, 0.068 * S, 0.006 * S, 2, 2.4, 0.72));
    const stakeCap = makeMesh('solar_stake_cap', stakeCapGeo, matMetal);
    stakeCap.position.set(sx, stakeTopY + 0.042 * S, sz);
    animGroup.add(stakeCap);
    stakeCapGeo.dispose();
  }
  leafDropGeo.dispose();

  // 11. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.soilY + 0.055 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket(
    'top_stack',
    animGroup,
    hasTrellis ? [0, L.trellisTopY + 0.012 * S, -L.boxD * 0.5 + 0.012 * S] : [0, L.rimTopY, L.boxD * 0.5],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );

  addAutoCollider(basinGroup, {
    name: 'col_planter_basin',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (trellisGroup) {
    addAutoCollider(trellisGroup, {
      name: 'col_planter_trellis',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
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