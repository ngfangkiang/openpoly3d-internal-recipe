// Asset: urban_stone_planter | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Sculpted urban stone planter with recessed relief panels, brass plaque, uplights, and optional street tree + cedar perch.

export const meta = {
  id: 'urban_stone_planter',
  name: 'Urban Stone Planter',
  pack: 'ground_scatter',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'urban_foliage', 'night_accent_lighting', 'customizable_colorway'],
  sceneTags: ['urban', 'planter', 'stone', 'street', 'foliage', 'civic', 'park', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Right coping rim or cedar bench perch for placing a coffee cup, lantern, or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'granite_civic',
      options: ['granite_civic', 'sandstone_plaza', 'basalt_modern']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    planterWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.90,
      max: 1.80,
      step: 0.10
    },
    hasTreeAndBench: {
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
      label: 'Granite Civic Planter',
      values: { colorway: 'granite_civic', accentColor: '', planterWidth: 1.25, hasTreeAndBench: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Basalt Hedge Box',
      values: { colorway: 'basalt_modern', accentColor: '', planterWidth: 0.90, hasTreeAndBench: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Plaza Tree Planter',
      values: { colorway: 'sandstone_plaza', accentColor: '', planterWidth: 1.80, hasTreeAndBench: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Uplight Promenade',
      values: { colorway: 'basalt_modern', accentColor: '#FF9E2C', planterWidth: 1.35, hasTreeAndBench: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Sandstone Floral Bed',
      values: { colorway: 'sandstone_plaza', accentColor: '#FF7B89', planterWidth: 1.50, hasTreeAndBench: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'urban_cast_iron_bollard',
    'park_slat_timber_bench',
    'civic_street_lamp_post',
    'plaza_drinking_fountain'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeSmoothBlob, makeBranchingTree, makeGroundFoliageClump,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['granite_civic', 'sandstone_plaza', 'basalt_modern'], 'granite_civic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const planterWidth = clamp(options.planterWidth, 0.90, 1.80, 1.25);
  const hasTreeAndBench = options.hasTreeAndBench !== undefined ? Boolean(options.hasTreeAndBench) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, planterWidth, hasTreeAndBench, nightMode, scale: S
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
    granite_civic: {
      stone: '#8B939E', trim: '#A9B2BC', soil: '#4B3829',
      bark: '#6E4B32', timber: '#9C6B3F',
      foliage: '#4F9E45', foliageTip: '#74C058', blossom: '#FF7B89',
      metal: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C'
    },
    sandstone_plaza: {
      stone: '#C6B08E', trim: '#DECBA8', soil: '#523C2B',
      bark: '#755136', timber: '#8E5A32',
      foliage: '#5B9D44', foliageTip: '#84C65E', blossom: '#FFBE42',
      metal: '#C99542', iron: '#433C38', glow: '#FFB347'
    },
    basalt_modern: {
      stone: '#525964', trim: '#707986', soil: '#3F2F23',
      bark: '#5E422E', timber: '#A87446',
      foliage: '#3D8F54', foliageTip: '#64B86E', blossom: '#FFF0D4',
      metal: '#B8C4D0', iron: '#2E343D', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.granite_civic;
  const glowHex = resolveHex(accentColor, pal.glow);
  const blossomHex = resolveHex(accentColor, pal.blossom);

  const planterW = planterWidth * S;
  const planterD = clamp(planterWidth * 0.74, 0.74, 1.16, 0.92) * S;
  const plinthH = 0.105 * S;
  const plinthW = planterW + 0.14 * S;
  const plinthD = planterD + 0.14 * S;
  const bodyH = 0.52 * S;
  const wallThick = 0.105 * S;
  const bodyBaseY = plinthH - 0.015 * S;
  const bodyTopY = bodyBaseY + bodyH;
  const rimH = 0.088 * S;
  const rimW = planterW + 0.12 * S;
  const rimD = planterD + 0.12 * S;
  const rimBorder = wallThick + 0.045 * S;
  const rimBaseY = bodyTopY - 0.014 * S;
  const rimTopY = rimBaseY + rimH;
  const innerW = planterW - wallThick * 2;
  const innerD = planterD - wallThick * 2;
  const soilBaseY = bodyTopY - 0.055 * S;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.55, 2.42);

  const L = strictLayout({
    S, planterW, planterD, plinthH, plinthW, plinthD,
    bodyH, wallThick, bodyBaseY, bodyTopY,
    rimH, rimW, rimD, rimBorder, rimBaseY, rimTopY,
    innerW, innerD, soilBaseY, smooth
  });

  const matStone = makeMat('mat_planter_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matStoneTrim = makeMat('mat_planter_trim', 'stone_mineral', {
    color: pal.trim, roughness: 0.82, metalness: 0.03, weathering: 'subtle'
  });
  const matSoil = makeMat('mat_planter_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.92, metalness: 0.0, aoBottom: 0.52
  });
  const matBark = makeMat('mat_planter_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark'
  });
  const matTimber = makeMat('mat_planter_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.72, metalness: 0.02
  });
  const matFoliage = makeMat('mat_planter_foliage', 'primary_surface', {
    color: pal.foliage, roughness: 0.76, metalness: 0.02, aoBottom: 0.62
  });
  const matFoliageTip = makeMat('mat_planter_foliage_tip', 'primary_surface', {
    color: pal.foliageTip, roughness: 0.70, metalness: 0.02, aoBottom: 0.68
  });
  const matBlossom = makeMat('mat_planter_blossom', 'cloth_accent', {
    color: blossomHex, roughness: 0.44, metalness: 0.04
  });
  const matMetal = makeMat('mat_planter_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_planter_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matLight = makeMat('mat_planter_uplight', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.granite_civic;
    const gHex = rHex(applied.accentColor, p.glow);
    const bHex = rHex(applied.accentColor, p.blossom);
    if (matByName.mat_planter_stone) matByName.mat_planter_stone.color.set(p.stone);
    if (matByName.mat_planter_trim) matByName.mat_planter_trim.color.set(p.trim);
    if (matByName.mat_planter_soil) matByName.mat_planter_soil.color.set(p.soil);
    if (matByName.mat_planter_bark) matByName.mat_planter_bark.color.set(p.bark);
    if (matByName.mat_planter_timber) matByName.mat_planter_timber.color.set(p.timber);
    if (matByName.mat_planter_foliage) matByName.mat_planter_foliage.color.set(p.foliage);
    if (matByName.mat_planter_foliage_tip) matByName.mat_planter_foliage_tip.color.set(p.foliageTip);
    if (matByName.mat_planter_blossom) matByName.mat_planter_blossom.color.set(bHex);
    if (matByName.mat_planter_metal) matByName.mat_planter_metal.color.set(p.metal);
    if (matByName.mat_planter_iron) matByName.mat_planter_iron.color.set(p.iron);
    if (matByName.mat_planter_uplight) {
      matByName.mat_planter_uplight.color.set(gHex);
      setDayEmissive(matByName.mat_planter_uplight, gHex, 0.14);
      setNightEmissive(matByName.mat_planter_uplight, gHex, 1.40);
    }
  });

  // 1. Primary Stone Plinth, Hollow Basin & Overhanging Coping Rim
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('planter_stone_plinth', plinthGeo, matStoneTrim));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const basinGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.planterW, L.bodyH, L.planterD, L.wallThick, L.bodyH * 0.68, 0.022 * S, { upAxis: '+y' })
  );
  const basinMesh = markNamedPart(makeMesh('planter_stone_basin', basinGeo, matStone));
  basinMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.rimW, L.rimH, L.rimD, L.rimBorder, L.rimH * 0.82, 0.018 * S, { upAxis: '+y' })
  );
  const rimMesh = markNamedPart(makeMesh('planter_coping_rim', rimGeo, matStoneTrim));
  rimMesh.position.set(0, L.rimBaseY + L.rimH * 0.5, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  // 2. Recessed Relief Panels (All 4 Faces) + Front Civic Plaque + Back Drain Louver
  const frontReliefW = L.planterW - 0.26 * S;
  const sideReliefW = L.planterD - 0.24 * S;
  const reliefH = L.bodyH * 0.62;
  const reliefD = 0.044 * S;
  const reliefY = L.bodyBaseY + L.bodyH * 0.49;

  const frontPanelGeo = makeRecessedPanel(frontReliefW, reliefH, reliefD, 0.036 * S, 0.020 * S, 0.008 * S, { upAxis: '+z' });
  const frontPanel = markNamedPart(makeMesh('planter_relief_front', frontPanelGeo, matStoneTrim));
  frontPanel.position.set(0, reliefY, L.planterD * 0.5 + 0.006 * S);
  animGroup.add(frontPanel);

  const backPanel = makeMesh('planter_relief_back', frontPanelGeo, matStoneTrim);
  backPanel.position.set(0, reliefY, -(L.planterD * 0.5 + 0.006 * S));
  backPanel.rotation.y = Math.PI;
  animGroup.add(backPanel);
  frontPanelGeo.dispose();

  const sidePanelGeo = makeRecessedPanel(reliefD, reliefH, sideReliefW, 0.036 * S, 0.020 * S, 0.008 * S, { upAxis: '+x' });
  const leftPanel = makeMesh('planter_relief_left', sidePanelGeo, matStoneTrim);
  leftPanel.position.set(L.planterW * 0.5 + 0.006 * S, reliefY, 0);
  animGroup.add(leftPanel);
  sidePanelGeo.dispose();

  const rightPanelGeo = makeRecessedPanel(reliefD, reliefH, sideReliefW, 0.036 * S, 0.020 * S, 0.008 * S, { upAxis: '-x' });
  const rightPanel = makeMesh('planter_relief_right', rightPanelGeo, matStoneTrim);
  rightPanel.position.set(-(L.planterW * 0.5 + 0.006 * S), reliefY, 0);
  animGroup.add(rightPanel);
  rightPanelGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_planter_civic_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2F1D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#F0C76E';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.33, 28, 12, -0.35, 0, Math.PI * 2);
    ctx2d.ellipse(w * 0.5, h * 0.33, 28, 12, 0.35, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF2CF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CIVIC GREENWAY', w * 0.5, h * 0.62, w - 76);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('MUNICIPAL PARKS', w * 0.5, h * 0.80, w - 96);
  }, { width: 512, height: 256, roughness: 0.30, metalness: 0.42, transparent: false });

  const plaqueW = Math.min(frontReliefW * 0.64, 0.46 * S);
  const plaqueH = Math.min(reliefH * 0.62, 0.21 * S);
  const plaqueBackingGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW + 0.024 * S, plaqueH + 0.024 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const plaqueBacking = markNamedPart(makeMesh('planter_brass_plaque', plaqueBackingGeo, matMetal));
  plaqueBacking.position.set(0, reliefY, L.planterD * 0.5 + 0.014 * S);
  animGroup.add(plaqueBacking);
  plaqueBackingGeo.dispose();

  mountSurfaceDecal('planter_plaque_face', plaqueBacking, matPlaqueDecal, [plaqueW, plaqueH], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back service drain grate & access plate for Back 3/4 detail
  const grateFrameW = Math.min(frontReliefW * 0.42, 0.32 * S);
  const grateFrameH = reliefH * 0.56;
  const grateFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(grateFrameW, grateFrameH, 0.018 * S, 0.006 * S, 1, 2.8));
  const backGrate = markNamedPart(makeMesh('planter_back_drain_plate', grateFrameGeo, matIron));
  backGrate.position.set(0, reliefY, -(L.planterD * 0.5 + 0.014 * S));
  animGroup.add(backGrate);
  grateFrameGeo.dispose();

  const louverGeo = makeRoundedBox(grateFrameW * 0.76, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  for (let li = -1; li <= 1; li++) {
    const slat = makeMesh(`planter_back_louver_${li + 2}`, louverGeo, matMetal);
    slat.position.set(0, reliefY + li * 0.042 * S, -(L.planterD * 0.5 + 0.022 * S));
    slat.rotation.x = 0.22;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  // 3. Corner Cast-Iron Armor Brackets & 1.5x Domed Brass Rivets
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.bodyH - 0.04 * S, 0.082 * S, 0.014 * S, 2, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.planterW * 0.5 - 0.022 * S);
      const cz = sz * (L.planterD * 0.5 - 0.022 * S);
      const guard = makeMesh(`planter_corner_guard_${tag}`, cornerGuardGeo, matIron);
      guard.position.set(cx, L.bodyBaseY + L.bodyH * 0.5, cz);
      animGroup.add(guard);

      for (const [ri, ryOff] of [[1, 0.16 * S], [2, -0.16 * S]]) {
        const rivet = makeMesh(`planter_corner_rivet_${tag}_${ri}`, rivetGeo, matMetal);
        rivet.position.set(cx + sx * 0.026 * S, L.bodyBaseY + L.bodyH * 0.5 + ryOff, cz + sz * 0.036 * S);
        animGroup.add(rivet);
      }
    }
  }
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  // 4. Recessed Coping Uplight Sconces (Localized Night Mode Accents)
  const uplightHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.072 * S, 0.010 * S, 1, 2.8));
  const uplightLensGeo = makeRoundedBox(0.074 * S, 0.018 * S, 0.042 * S, 0.006 * S, 1, 2.6);
  for (const [ui, ux, uz] of [
    [1, -L.innerW * 0.34, L.innerD * 0.42],
    [2, L.innerW * 0.34, -L.innerD * 0.42]
  ]) {
    const housing = markNamedPart(makeMesh(`planter_uplight_bezel_${ui}`, uplightHousingGeo, matIron));
    housing.position.set(ux, L.rimTopY + 0.006 * S, uz);
    const lens = makeMesh(`planter_uplight_lens_${ui}`, uplightLensGeo, matLight, false);
    lens.position.set(ux, L.rimTopY + 0.022 * S, uz);
    animGroup.add(housing, lens);
  }
  uplightHousingGeo.dispose();
  uplightLensGeo.dispose();

  // 5. Soil Mound & River Pebbles Inside Recessed Cavity
  const soilGeo = makeSmoothBlob(0.48 * S, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.8,
    scaleX: (L.innerW * 0.51) / (0.48 * S),
    scaleY: (0.095 * S) / (0.48 * S),
    scaleZ: (L.innerD * 0.51) / (0.48 * S),
    seed: 11
  });
  const soilMesh = markNamedPart(makeMesh('planter_soil_mound', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilBaseY + 0.012 * S, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const pebbleGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.58, scaleZ: 0.95, seed: 23 });
  const pebbleOffsets = [
    [-0.32, 0.24], [0.28, 0.26], [-0.26, -0.24], [0.30, -0.22], [0.04, 0.30]
  ];
  for (const [pi, [pxFrac, pzFrac]] of pebbleOffsets.entries()) {
    const peb = makeMesh(`planter_pebble_${pi + 1}`, pebbleGeo, pi % 2 === 0 ? matStoneTrim : matStone);
    peb.position.set(pxFrac * L.innerW, L.soilBaseY + 0.046 * S, pzFrac * L.innerD);
    peb.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
    animGroup.add(peb);
  }
  pebbleGeo.dispose();

  // 6. Foliage & Hero Asymmetric Urban Structure (Tree + Cedar Bench vs Low Boxwood Hedge)
  const foliageGroup = makeGroup('planter_foliage_group');
  animGroup.add(foliageGroup);
  const blossomGeo = new THREE.SphereGeometry(0.028 * S, 8, 6);

  if (hasTreeAndBench) {
    const treeX = -L.innerW * 0.10;
    const treeZ = -L.innerD * 0.06;
    const treeRes = makeBranchingTree('planter_street_tree', matBark, {
      trunkHeight: 0.92 * S,
      baseRadius: 0.082 * S,
      rootFlare: 1.55,
      branchCount: 4,
      subBranches: 2,
      lean: 0.05,
      seed: 19
    });
    treeRes.group.position.set(treeX, L.soilBaseY - 0.03 * S, treeZ);
    markNamedPart(treeRes.group);
    foliageGroup.add(treeRes.group);

    // Cloud-puff vinyl canopy clusters anchored to branch tips & crown
    const puffCoords = [
      [0, 0.14 * S, 0, 0.34 * S, 1.18, 0.84, 1.12, true],
      [-0.22 * S, 0.04 * S, 0.14 * S, 0.25 * S, 1.15, 0.82, 1.08, false],
      [0.24 * S, 0.06 * S, 0.10 * S, 0.26 * S, 1.12, 0.85, 1.06, false],
      [0.06 * S, 0.02 * S, -0.22 * S, 0.24 * S, 1.16, 0.82, 1.08, false],
      [-0.14 * S, 0.24 * S, -0.06 * S, 0.21 * S, 1.10, 0.86, 1.05, true]
    ];
    for (const [ci, [ox, oy, oz, rPuff, sx, sy, sz, isTip]] of puffCoords.entries()) {
      const pGeo = makeSmoothBlob(rPuff, { wSeg: 12, hSeg: 10, amp: 0.10, freq: 3.0, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + ci });
      const puff = makeMesh(`planter_canopy_puff_${ci + 1}`, pGeo, isTip ? matFoliageTip : matFoliage);
      puff.position.set(
        treeX + treeRes.canopyCenter[0] + ox,
        L.soilBaseY - 0.03 * S + treeRes.canopyCenter[1] + oy,
        treeZ + treeRes.canopyCenter[2] + oz
      );
      foliageGroup.add(puff);
      pGeo.dispose();
    }

    // Vinyl blossoms nestled on the outer canopy crown
    const crownBlossoms = [
      [0.24, 0.12, 0.22], [-0.26, 0.08, 0.20], [0.10, 0.28, 0.16],
      [-0.14, 0.24, -0.20], [0.22, 0.10, -0.18], [-0.04, 0.34, 0.02]
    ];
    for (const [bi, [bx, by, bz]] of crownBlossoms.entries()) {
      const bl = makeMesh(`planter_canopy_blossom_${bi + 1}`, blossomGeo, matBlossom);
      bl.position.set(
        treeX + treeRes.canopyCenter[0] + bx * S,
        L.soilBaseY - 0.03 * S + treeRes.canopyCenter[1] + by * S,
        treeZ + treeRes.canopyCenter[2] + bz * S
      );
      foliageGroup.add(bl);
    }

    // Grounded understory foliage clumps around trunk root flare
    for (const [gi, gx, gz, gyRot] of [
      [1, 0.22 * L.innerW, 0.16 * L.innerD, 0.4],
      [2, -0.26 * L.innerW, 0.20 * L.innerD, 1.7],
      [3, 0.18 * L.innerW, -0.20 * L.innerD, 2.9]
    ]) {
      const clump = makeGroundFoliageClump(`planter_understory_${gi}`, gi === 2 ? matFoliageTip : matFoliage, {
        blades: 7, width: 0.16 * S, height: 0.18 * S, tiltDeg: 28
      });
      clump.position.set(gx, L.soilBaseY + 0.02 * S, gz);
      clump.rotation.y = gyRot;
      foliageGroup.add(clump);
    }

    // Hero Asymmetric Accent 1: Cantilevered Warm Cedar Corner Perch Bench on +X Rim
    const benchW = 0.24 * S;
    const benchD = L.rimD * 0.72;
    const benchX = L.rimW * 0.5 + benchW * 0.36;
    const benchY = L.rimTopY - 0.015 * S;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, benchD, 0.008 * S, 1, 2.6));
    for (let si = 0; si < 3; si++) {
      const slat = makeMesh(`planter_bench_slat_${si + 1}`, slatGeo, matTimber);
      slat.position.set(benchX + (si - 1) * 0.078 * S, benchY, 0);
      animGroup.add(slat);
    }
    slatGeo.dispose();

    for (const [bi, bz] of [[1, benchD * 0.32], [2, -benchD * 0.32]]) {
      makeStrutBetween(
        `planter_bench_bracket_${bi}`,
        [L.planterW * 0.5 - 0.02 * S, L.bodyBaseY + L.bodyH * 0.58, bz],
        [benchX + 0.07 * S, benchY - 0.016 * S, bz],
        0.022 * S, matIron, { parent: animGroup, embed: 0.022 * S }
      );
      makeStrutBetween(
        `planter_bench_tie_${bi}`,
        [L.rimW * 0.5 - 0.02 * S, benchY - 0.018 * S, bz],
        [benchX + 0.08 * S, benchY - 0.018 * S, bz],
        0.018 * S, matIron, { parent: animGroup, embed: 0.018 * S }
      );
    }

    // Hero Asymmetric Accent 2: Watertight Brass Irrigation Overflow Spout on -X Lower Basin
    const spoutGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.036 * S, 0.018 * S],
      [0.022 * S, 0.024 * S], [0.018 * S, 0.075 * S], [0.024 * S, 0.088 * S], [0, 0.088 * S]
    ], 12);
    const spout = markNamedPart(makeMesh('planter_brass_spout', spoutGeo, matMetal));
    spout.rotation.z = Math.PI * 0.5;
    spout.position.set(-(L.planterW * 0.5 - 0.012 * S), L.bodyBaseY + 0.14 * S, L.planterD * 0.24);
    animGroup.add(spout);
    spoutGeo.dispose();
  } else {
    // Sculpted Low Boxwood Topiary Hedge + Floral Mound (Alternative Silhouette)
    const hedgeOffsets = [
      [-L.innerW * 0.25, 0.02 * S, 0.02 * S, 0.26 * S, 1.15, 0.82, 1.12, false],
      [0, 0.08 * S, -0.02 * S, 0.30 * S, 1.25, 0.88, 1.14, true],
      [L.innerW * 0.25, 0.02 * S, 0.03 * S, 0.25 * S, 1.14, 0.80, 1.10, false]
    ];
    for (const [hi, [hx, hy, hz, rHedge, sx, sy, sz, isTip]] of hedgeOffsets.entries()) {
      const hGeo = makeSmoothBlob(rHedge, { wSeg: 12, hSeg: 10, amp: 0.09, freq: 3.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 47 + hi });
      const hedge = makeMesh(`planter_boxwood_mound_${hi + 1}`, hGeo, isTip ? matFoliageTip : matFoliage);
      hedge.position.set(hx, L.soilBaseY + 0.14 * S + hy, hz);
      foliageGroup.add(hedge);
      hGeo.dispose();
    }

    for (const [fi, fx, fy, fz] of [
      [1, -0.22 * L.innerW, 0.26 * S, 0.16 * L.innerD],
      [2, 0.04 * L.innerW, 0.34 * S, 0.12 * L.innerD],
      [3, 0.24 * L.innerW, 0.25 * S, -0.10 * L.innerD],
      [4, -0.12 * L.innerW, 0.30 * S, -0.14 * L.innerD],
      [5, 0.16 * L.innerW, 0.27 * S, 0.15 * L.innerD]
    ]) {
      const fl = makeMesh(`planter_hedge_blossom_${fi}`, blossomGeo, matBlossom);
      fl.position.set(fx, L.soilBaseY + fy, fz);
      foliageGroup.add(fl);
    }

    for (const [gi, gx, gz] of [[1, -0.34 * L.innerW, 0.22 * L.innerD], [2, 0.34 * L.innerW, -0.20 * L.innerD]]) {
      const fern = makeGroundFoliageClump(`planter_corner_fern_${gi}`, matFoliageTip, {
        blades: 6, width: 0.15 * S, height: 0.17 * S, tiltDeg: 30
      });
      fern.position.set(gx, L.soilBaseY + 0.02 * S, gz);
      foliageGroup.add(fern);
    }
  }
  blossomGeo.dispose();

  // 7. Standard Hardware Socket & Low-Poly Analytical Colliders
  const socketX = hasTreeAndBench ? L.rimW * 0.5 + 0.086 * S : L.rimW * 0.5 - L.rimBorder * 0.5;
  const socketY = hasTreeAndBench ? L.rimTopY + 0.004 * S : L.rimTopY;
  addSocket('top_stack', animGroup, [socketX, socketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, basinMesh, rimMesh], {
    name: 'col_planter_basin',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(foliageGroup, {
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