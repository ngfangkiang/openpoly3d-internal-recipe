// Asset: hanging_dried_herbs | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Wall-mounted apothecary herb drying rack with carved wood backplate, iron brackets,
// turned dowel bar, optional upper vial shelf, and staggered dried botanical bundles.

export const meta = {
  id: 'hanging_dried_herbs',
  name: 'Hanging Dried Herbs',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.54,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'harvestable_resource', 'crafting_ingredient', 'customizable_colorway'],
  sceneTags: ['herbs', 'apothecary', 'crafting', 'drying_rack', 'wall_prop', 'botanical', 'cozy', 'medieval'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Flush rear wall mounting anchor on the backplate center',
    slot_1: 'Left hanging hook slot for swapping dried herb bundles or garlic braids',
    slot_2: 'Center hanging hook slot for hero botanical bundle or apothecary charm',
    slot_3: 'Right hanging hook slot for swapping dried herb bundles or sachets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'apothecary_lavender',
      options: ['apothecary_lavender', 'harvest_sage', 'autumn_spice']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.62,
      max: 1.18,
      step: 0.04
    },
    bundleCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasShelfAndVials: {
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
      label: 'Apothecary Lavender Rack',
      values: { colorway: 'apothecary_lavender', accentColor: '', rackWidth: 0.86, bundleCount: 5, hasShelfAndVials: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Rail',
      values: { colorway: 'harvest_sage', accentColor: '', rackWidth: 0.62, bundleCount: 3, hasShelfAndVials: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Harvest Spice Rack',
      values: { colorway: 'autumn_spice', accentColor: '', rackWidth: 1.18, bundleCount: 7, hasShelfAndVials: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Herbalist Rack',
      values: { colorway: 'apothecary_lavender', accentColor: '#00E5FF', rackWidth: 0.90, bundleCount: 5, hasShelfAndVials: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-Rail Herb Bar',
      values: { colorway: 'harvest_sage', accentColor: '#FF9E2C', rackWidth: 1.02, bundleCount: 6, hasShelfAndVials: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'apothecary_mortar_pestle',
    'alchemist_potion_shelf',
    'wooden_herb_planter_box',
    'hanging_brass_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['apothecary_lavender', 'harvest_sage', 'autumn_spice'], 'apothecary_lavender');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.62, 1.18, 0.86);
  const bundleCount = clampInt(options.bundleCount, 3, 7, 5);
  const hasShelfAndVials = options.hasShelfAndVials !== undefined ? Boolean(options.hasShelfAndVials) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, bundleCount, hasShelfAndVials, nightMode, scale: scaleVal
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
    apothecary_lavender: {
      wood: '#8E5E38',
      woodDark: '#633E22',
      leafMain: '#4E6B47',
      leafAlt: '#7B8F6B',
      blossomA: '#8B68B8',
      blossomB: '#E8B84A',
      twine: '#C8A97E',
      parchment: '#F3E6CE',
      iron: '#3A414A',
      brass: '#D4A24C',
      elixir: '#FF9E2C'
    },
    harvest_sage: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      leafMain: '#5C7B52',
      leafAlt: '#8FA382',
      blossomA: '#E9C45A',
      blossomB: '#D97B48',
      twine: '#D2B48C',
      parchment: '#F6ECD8',
      iron: '#434A54',
      brass: '#CCA04E',
      elixir: '#76E06A'
    },
    autumn_spice: {
      wood: '#734527',
      woodDark: '#4D2D18',
      leafMain: '#5E683B',
      leafAlt: '#8A7A4A',
      blossomA: '#C9423B',
      blossomB: '#E28C32',
      twine: '#BFA074',
      parchment: '#EFE0C4',
      iron: '#343A42',
      brass: '#DFAA49',
      elixir: '#FF7B2E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.apothecary_lavender;
  const elixirHex = resolveHex(accentColor, pal.elixir);

  const S = scaleVal;
  const plateW = rackWidth * S;
  const plateH = 0.145 * S;
  const plateD = 0.032 * S;
  const rackY = 0.44 * S;
  const barY = rackY - 0.015 * S;
  const barZ = plateD + 0.088 * S;
  const rBar = 0.015 * S;
  const bracketX = plateW * 0.37;
  const shelfY = rackY + plateH * 0.5 + 0.014 * S;
  const shelfD = 0.142 * S;
  const shelfH = 0.024 * S;
  const shelfTopY = shelfY + shelfH * 0.5;
  const spanX = Math.max(plateW * 0.36, bracketX - 0.045 * S);
  const stepX = bundleCount > 1 ? (spanX * 2) / (bundleCount - 1) : 0;
  const maxBundleR = Math.min(0.058 * S, Math.max(0.034 * S, stepX * 0.42));

  const L = strictLayout({
    S, plateW, plateH, plateD, rackY, barY, barZ, rBar,
    bracketX, shelfY, shelfD, shelfH, shelfTopY,
    spanX, stepX, maxBundleR, bundleCount, hasShelfAndVials
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matLeafMain = makeMat('mat_herb_leaf_main', 'primary_surface', {
    color: pal.leafMain, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matLeafAlt = makeMat('mat_herb_leaf_alt', 'secondary_trim', {
    color: pal.leafAlt, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matBlossomA = makeMat('mat_herb_blossom_a', 'cloth_accent', {
    color: pal.blossomA, roughness: 0.76, metalness: 0.03
  });
  const matBlossomB = makeMat('mat_herb_blossom_b', 'cloth_accent', {
    color: pal.blossomB, roughness: 0.74, metalness: 0.03
  });
  const matTwine = makeMat('mat_herb_twine', 'cloth_accent', {
    color: pal.twine, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'woven_basket'
  });
  const matParchment = makeMat('mat_herb_parchment', 'cloth_accent', {
    color: pal.parchment, roughness: 0.82, metalness: 0.01
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCork = makeMat('mat_vial_cork', 'wood_natural', {
    color: '#B6895B', roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'cork'
  });
  const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
    color: '#C8ECFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matElixir = makeMat('mat_vial_elixir', 'emissive_core', {
    color: elixirHex, roughness: 0.14, metalness: 0.10,
    emissive: elixirHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: elixirHex, dayEmissiveIntensity: 0.14,
    nightEmissive: elixirHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.apothecary_lavender;
    const eHex = rHex(applied.accentColor, p.elixir);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_herb_leaf_main) matByName.mat_herb_leaf_main.color.set(p.leafMain);
    if (matByName.mat_herb_leaf_alt) matByName.mat_herb_leaf_alt.color.set(p.leafAlt);
    if (matByName.mat_herb_blossom_a) matByName.mat_herb_blossom_a.color.set(p.blossomA);
    if (matByName.mat_herb_blossom_b) matByName.mat_herb_blossom_b.color.set(p.blossomB);
    if (matByName.mat_herb_twine) matByName.mat_herb_twine.color.set(p.twine);
    if (matByName.mat_herb_parchment) matByName.mat_herb_parchment.color.set(p.parchment);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_vial_elixir) {
      matByName.mat_vial_elixir.color.set(eHex);
      setDayEmissive(matByName.mat_vial_elixir, eHex, 0.14);
      setNightEmissive(matByName.mat_vial_elixir, eHex, 1.45);
    }
  });

  // 1. Carved Scalloped Wooden Backplate
  const hw = L.plateW * 0.5;
  const hh = L.plateH * 0.5;
  const backplatePts = [
    [-hw, -hh * 0.72],
    [-hw * 0.86, -hh],
    [hw * 0.86, -hh],
    [hw, -hh * 0.72],
    [hw, hh * 0.72],
    [hw * 0.84, hh],
    [hw * 0.28, hh],
    [hw * 0.18, hh * 1.18],
    [-hw * 0.18, hh * 1.18],
    [-hw * 0.28, hh],
    [-hw * 0.84, hh],
    [-hw, hh * 0.72]
  ];
  const backplateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    backplatePts, L.plateD, 0.006 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const backplateMesh = markNamedPart(makeMesh('rack_backplate', backplateGeo, matWood));
  backplateMesh.position.set(0, L.rackY, L.plateD * 0.5);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  // Botanical nameplate decal on backplate front
  const matLabelDecal = makeCanvasDecal('mat_rack_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4E311B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5E4C3';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HERBARIUM', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('rack_plaque_decal', backplateMesh, matLabelDecal, [Math.min(0.24 * S, L.plateW * 0.34), 0.052 * S], {
    face: '+z',
    offsetUV: [0, 0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Twin Forged-Iron Wall Brackets & Brass Mounting Studs
  const brkOutZ = L.barZ - L.plateD + 0.028 * S;
  const bracketPts = [
    [-0.010 * S, -0.056 * S],
    [0.018 * S, -0.056 * S],
    [brkOutZ * 0.58, -0.036 * S],
    [brkOutZ, -0.024 * S],
    [brkOutZ, 0.024 * S],
    [brkOutZ * 0.72, 0.042 * S],
    [0.018 * S, 0.058 * S],
    [-0.010 * S, 0.058 * S]
  ];
  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    bracketPts, 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const studGeo = bakeConvexEdgeHighlight(new THREE.SphereGeometry(0.011 * S, 8, 6));
  const collarGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rBar * 1.18, 0.0065 * S, 8, 14));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const brk = markNamedPart(makeMesh(`rack_bracket_${sideTag}`, bracketGeo, matIron));
    brk.position.set(sx * L.bracketX, L.barY, L.plateD);
    animGroup.add(brk);

    const collar = makeMesh(`bar_collar_${sideTag}`, collarGeo, matBrass);
    collar.rotation.y = Math.PI * 0.5;
    collar.position.set(sx * L.bracketX, L.barY, L.barZ);
    animGroup.add(collar);

    const stud = makeMesh(`rack_mount_stud_${sideTag}`, studGeo, matBrass);
    stud.position.set(sx * (L.plateW * 0.445), L.rackY, L.plateD + 0.004 * S);
    animGroup.add(stud);
  }
  bracketGeo.dispose();
  studGeo.dispose();
  collarGeo.dispose();

  // 3. Turned Wooden Hanging Dowel Bar
  const halfBarLen = L.plateW * 0.5 + 0.048 * S;
  const barProfile = [
    [0, -halfBarLen],
    [L.rBar * 0.68, -halfBarLen + 0.008 * S],
    [L.rBar * 1.48, -halfBarLen + 0.024 * S],
    [L.rBar * 0.88, -halfBarLen + 0.040 * S],
    [L.rBar * 1.12, -halfBarLen + 0.048 * S],
    [L.rBar, -halfBarLen + 0.058 * S],
    [L.rBar, halfBarLen - 0.058 * S],
    [L.rBar * 1.12, halfBarLen - 0.048 * S],
    [L.rBar * 0.88, halfBarLen - 0.040 * S],
    [L.rBar * 1.48, halfBarLen - 0.024 * S],
    [L.rBar * 0.68, halfBarLen - 0.008 * S],
    [0, halfBarLen]
  ];
  const barGeo = makeLatheProfile(barProfile, 14);
  const barMesh = markNamedPart(makeMesh('hanging_dowel_bar', barGeo, matWoodDark));
  barMesh.rotation.z = -Math.PI * 0.5;
  barMesh.position.set(0, L.barY, L.barZ);
  animGroup.add(barMesh);
  barGeo.dispose();

  // 4. Optional Top Apothecary Shelf, Brass Guard Rail, Glass Vials & Twine Spool
  if (L.hasShelfAndVials) {
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.plateW * 0.96, L.shelfH, L.shelfD, 0.008 * S, { segments: 2, smoothness: 2.35, taper: 0.97 }
    ));
    const shelfMesh = markNamedPart(makeMesh('apothecary_shelf', shelfGeo, matWood));
    shelfMesh.position.set(0, L.shelfY, L.shelfD * 0.5);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    // Front brass guard rail + twin stanchions
    const railHalfW = L.plateW * 0.42;
    const railY = L.shelfTopY + 0.030 * S;
    const railZ = L.shelfD - 0.016 * S;
    const railGeo = makeTaperedTube(
      [[-railHalfW, railY, railZ], [0, railY, railZ], [railHalfW, railY, railZ]],
      0.0045 * S, 8, 8
    );
    const railMesh = makeMesh('shelf_guard_rail', railGeo, matBrass);
    animGroup.add(railMesh);
    railGeo.dispose();

    for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
      makeStrutBetween(`shelf_rail_post_${sTag}`,
        [sx * railHalfW, L.shelfTopY - 0.004 * S, railZ],
        [sx * railHalfW, railY + 0.003 * S, railZ],
        0.0048 * S, matBrass, { parent: animGroup, radialSeg: 8 }
      );
    }

    // Miniature stoppered glass herb vials (asymmetric left/center-left cluster)
    const vialSpecs = [
      { id: 'vial_1', x: -L.plateW * 0.28, z: L.shelfD * 0.50, rVial: 0.028 * S, hVial: 0.088 * S, glowing: true },
      { id: 'vial_2', x: -L.plateW * 0.16, z: L.shelfD * 0.56, rVial: 0.022 * S, hVial: 0.068 * S, glowing: false },
      { id: 'vial_3', x: L.plateW * 0.26, z: L.shelfD * 0.52, rVial: 0.026 * S, hVial: 0.082 * S, glowing: true }
    ];
    for (const v of vialSpecs) {
      const rv = v.rVial;
      const hv = v.hVial;
      const glassGeo = makeLatheProfile([
        [0, 0],
        [rv * 0.86, 0],
        [rv, hv * 0.16],
        [rv * 0.98, hv * 0.58],
        [rv * 0.44, hv * 0.78],
        [rv * 0.44, hv * 0.94],
        [rv * 0.56, hv],
        [0, hv]
      ], 12);
      const vialGlass = markNamedPart(makeMesh(`shelf_${v.id}_glass`, glassGeo, matGlass, false));
      vialGlass.position.set(v.x, L.shelfTopY - 0.003 * S, v.z);
      animGroup.add(vialGlass);
      glassGeo.dispose();

      const innerGeo = makeLatheProfile([
        [0, hv * 0.06],
        [rv * 0.78, hv * 0.06],
        [rv * 0.80, hv * 0.48],
        [rv * 0.62, hv * 0.54],
        [0, hv * 0.54]
      ], 10);
      const vialInner = makeMesh(
        `shelf_${v.id}_essence`,
        innerGeo,
        v.glowing ? matElixir : matLeafAlt,
        false
      );
      vialInner.position.set(v.x, L.shelfTopY - 0.003 * S, v.z);
      animGroup.add(vialInner);
      innerGeo.dispose();

      const corkGeo = makeLatheProfile([
        [0, hv * 0.84],
        [rv * 0.36, hv * 0.84],
        [rv * 0.44, hv * 1.14],
        [0, hv * 1.14]
      ], 10);
      const cork = makeMesh(`shelf_${v.id}_cork`, corkGeo, matCork);
      cork.position.set(v.x, L.shelfTopY - 0.003 * S, v.z);
      animGroup.add(cork);
      corkGeo.dispose();
    }

    // Coiled Twine Spool on right-center of shelf for artisan asymmetry
    const rSpool = 0.032 * S;
    const hSpool = 0.054 * S;
    const spoolWoodGeo = makeLatheProfile([
      [0, 0], [rSpool, 0], [rSpool, 0.009 * S], [rSpool * 0.52, 0.011 * S],
      [rSpool * 0.52, hSpool - 0.011 * S], [rSpool, hSpool - 0.009 * S],
      [rSpool, hSpool], [0, hSpool]
    ], 12);
    const spoolWood = markNamedPart(makeMesh('shelf_twine_spool', spoolWoodGeo, matWoodDark));
    spoolWood.position.set(L.plateW * 0.08, L.shelfTopY - 0.003 * S, L.shelfD * 0.54);
    animGroup.add(spoolWood);
    spoolWoodGeo.dispose();

    const spoolThreadGeo = makeLatheProfile([
      [0, 0.009 * S], [rSpool * 0.88, 0.010 * S],
      [rSpool * 0.94, hSpool * 0.5],
      [rSpool * 0.88, hSpool - 0.010 * S], [0, hSpool - 0.009 * S]
    ], 12);
    const spoolThread = makeMesh('shelf_twine_wrap', spoolThreadGeo, matTwine);
    spoolThread.position.set(L.plateW * 0.08, L.shelfTopY - 0.003 * S, L.shelfD * 0.54);
    animGroup.add(spoolThread);
    spoolThreadGeo.dispose();
  }

  // 5. Hanging Dried Herb Bundles (3 to 7, with 3 articulated sway pivots)
  const pivotIndexSet = new Set([0, Math.floor((L.bundleCount - 1) * 0.5), L.bundleCount - 1]);
  const bundleRoots = [];

  for (let i = 0; i < L.bundleCount; i++) {
    const t = L.bundleCount > 1 ? i / (L.bundleCount - 1) : 0.5;
    const bx = -L.spanX + t * L.spanX * 2;
    const centerBias = 1.0 - Math.abs(t - 0.5) * 1.4;
    const bLen = (0.28 + 0.095 * centerBias + (i % 2 === 0 ? 0.025 : -0.015)) * S;
    const rBundle = L.maxBundleR * (0.86 + 0.14 * centerBias);
    const hookDrop = 0.044 * S;
    const cordLen = (0.036 + (i % 3) * 0.014) * S;
    const hookBotY = L.barY - hookDrop;

    // Brass S-Hook looping over the wooden dowel bar
    const hookPts = [
      [bx, L.barY + L.rBar * 1.25, L.barZ - L.rBar * 0.85],
      [bx, L.barY + L.rBar * 1.45, L.barZ + L.rBar * 0.35],
      [bx, L.barY + L.rBar * 0.35, L.barZ + L.rBar * 1.35],
      [bx, L.barY - L.rBar * 1.15, L.barZ + L.rBar * 0.55],
      [bx, hookBotY + 0.012 * S, L.barZ - 0.005 * S],
      [bx, hookBotY, L.barZ + 0.008 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.0042 * S, 12, 6);
    const hookMesh = makeMesh(`herb_hook_${i + 1}`, hookGeo, matBrass);
    animGroup.add(hookMesh);
    hookGeo.dispose();

    // Parent bundle to a zeroed sway pivot (for left/center/right hero bundles) or offset group
    let bundleHost;
    if (pivotIndexSet.has(i)) {
      const pTag = i === 0 ? 'l' : (i === L.bundleCount - 1 ? 'r' : 'c');
      const bPivot = markNamedPart(mountPivotAtLocal(`bundle_${pTag}_pivot`, animGroup, [bx, hookBotY, L.barZ], {
        role: 'hanging_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-16, 16], z: [-20, 20] },
        idleMotion: { swayAmpDeg: 3.5 + (i % 2) * 1.2, swayHz: 0.42 + i * 0.06 }
      }));
      bundleHost = makeOffsetGroup(bPivot, `bundle_${pTag}_offset`, {
        rot: [(rand() - 0.5) * 0.06, (rand() - 0.5) * 0.16, (rand() - 0.5) * 0.08]
      });
    } else {
      bundleHost = makeOffsetGroup(animGroup, `bundle_static_${i + 1}_offset`, {
        pos: [bx, hookBotY, L.barZ],
        rot: [(rand() - 0.5) * 0.06, (rand() - 0.5) * 0.16, (rand() - 0.5) * 0.08]
      });
    }
    bundleRoots.push(bundleHost);

    // Twine hanging cord into tied stem knot
    const knotY = -cordLen;
    makeStrutBetween(`herb_cord_${i + 1}`,
      [0, 0.004 * S, 0],
      [0, knotY - 0.018 * S, 0],
      0.0038 * S, matTwine, { parent: bundleHost, radialSeg: 6 }
    );

    // Cut herb stems flaring slightly above the twine knot
    for (let st = 0; st < 3; st++) {
      const ang = (st / 3) * Math.PI * 2 + i * 0.7;
      const sRad = 0.011 * S;
      const stemGeo = makeTaperedTube([
        [Math.cos(ang) * sRad, knotY + 0.028 * S, Math.sin(ang) * sRad],
        [Math.cos(ang) * sRad * 0.35, knotY, Math.sin(ang) * sRad * 0.35],
        [Math.cos(ang) * sRad * 0.75, knotY - 0.055 * S, Math.sin(ang) * sRad * 0.75]
      ], [0.0042 * S, 0.0048 * S, 0.0040 * S], 6, 6);
      const stemMesh = makeMesh(`herb_stem_${i + 1}_${st + 1}`, stemGeo, matWoodDark);
      bundleHost.add(stemMesh);
      stemGeo.dispose();
    }

    // Twine waist wrap + hanging bow tail
    const rKnot = rBundle * 0.36;
    const wrapGeo = makeLatheProfile([
      [0, knotY - 0.022 * S],
      [rKnot * 0.92, knotY - 0.020 * S],
      [rKnot * 1.14, knotY - 0.008 * S],
      [rKnot * 1.10, knotY + 0.008 * S],
      [rKnot * 0.88, knotY + 0.018 * S],
      [0, knotY + 0.020 * S]
    ], 10);
    const wrapMesh = makeMesh(`herb_twine_wrap_${i + 1}`, wrapGeo, matTwine);
    bundleHost.add(wrapMesh);
    wrapGeo.dispose();

    // Sculpted upside-down main foliage mass
    const leafMat = i % 2 === 0 ? matLeafMain : matLeafAlt;
    const accentLeafMat = i % 2 === 0 ? matLeafAlt : matLeafMain;
    const blossomMat = i % 2 === 0 ? matBlossomA : matBlossomB;

    const coreCenterY = knotY - bLen * 0.48;
    const coreGeo = makeSmoothBlob(rBundle, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2,
      scaleX: 0.88, scaleY: (bLen * 0.44) / rBundle, scaleZ: 0.86,
      seed: 19 + i * 13
    });
    const coreMesh = markNamedPart(makeMesh(`herb_bundle_${i + 1}_core`, coreGeo, leafMat));
    coreMesh.position.set(0, coreCenterY, 0);
    bundleHost.add(coreMesh);
    coreGeo.dispose();

    // 5 Sculpted layered herb fronds radiating downward around the bouquet
    for (let f = 0; f < 5; f++) {
      const fAng = (f / 5) * Math.PI * 2 + i * 0.55;
      const fSpread = rBundle * (0.72 + (f % 2) * 0.28);
      const fLen = bLen * (0.74 + (f % 3) * 0.11);
      const frondPts = [
        [Math.cos(fAng) * rKnot * 0.55, knotY - 0.012 * S, Math.sin(fAng) * rKnot * 0.55],
        [Math.cos(fAng) * fSpread * 0.92, knotY - fLen * 0.46, Math.sin(fAng) * fSpread * 0.92],
        [Math.cos(fAng) * fSpread * 1.12, knotY - fLen * 0.82, Math.sin(fAng) * fSpread * 1.12],
        [Math.cos(fAng) * fSpread * 0.78, knotY - fLen, Math.sin(fAng) * fSpread * 0.78]
      ];
      const frondGeo = makeTaperedTube(
        frondPts,
        [0.005 * S, rBundle * 0.34, rBundle * 0.26, 0.004 * S],
        8, 6, { profile: 'ribbon', aspect: 0.52 }
      );
      const frondMesh = makeMesh(`herb_frond_${i + 1}_${f + 1}`, frondGeo, f % 2 === 0 ? leafMat : accentLeafMat);
      bundleHost.add(frondMesh);
      frondGeo.dispose();
    }

    // 6 Dried flower / blossom buds clustered at the lower bouquet tips
    for (let b = 0; b < 6; b++) {
      const bAng = (b / 6) * Math.PI * 2 + i * 0.9;
      const bRad = rBundle * (0.45 + (b % 2) * 0.42);
      const bY = knotY - bLen * (0.64 + (b % 3) * 0.14);
      const rBud = (0.011 + (b % 2) * 0.004) * S;
      const budGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeSmoothBlob(rBud, { wSeg: 6, hSeg: 5, amp: 0.12, freq: 2.8, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 41 + i * 7 + b })
      ));
      const budMesh = makeMesh(`herb_blossom_${i + 1}_${b + 1}`, budGeo, blossomMat);
      budMesh.position.set(Math.cos(bAng) * bRad, bY, Math.sin(bAng) * bRad);
      budMesh.rotation.set(Math.sin(bAng) * 0.25, bAng, -Math.cos(bAng) * 0.25);
      bundleHost.add(budMesh);
      budGeo.dispose();
    }

    // Hanging parchment apothecary tag on alternate bundles
    if (i % 2 === 0) {
      const tagGeo = makeRoundedBox(0.032 * S, 0.048 * S, 0.005 * S, 0.003 * S, 1, 2.4);
      const tagMesh = makeMesh(`herb_tag_${i + 1}`, tagGeo, matParchment);
      tagMesh.position.set(rKnot * 0.95, knotY - 0.046 * S, rKnot * 1.05);
      tagMesh.rotation.set(-0.14, 0.32, 0.18);
      bundleHost.add(tagMesh);
      tagGeo.dispose();

      makeStrutBetween(`herb_tag_string_${i + 1}`,
        [rKnot * 0.55, knotY - 0.004 * S, rKnot * 0.65],
        [rKnot * 0.90, knotY - 0.026 * S, rKnot * 1.00],
        0.0022 * S, matTwine, { parent: bundleHost, radialSeg: 5 }
      );
    }
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('wall_mount', animGroup, [0, L.rackY, 0], [0, Math.PI, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('slot_1', animGroup, [-L.spanX, L.barY - 0.044 * S, L.barZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('slot_2', animGroup, [0, L.barY - 0.044 * S, L.barZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('slot_3', animGroup, [L.spanX, L.barY - 0.044 * S, L.barZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_herb_rack_bounds',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}