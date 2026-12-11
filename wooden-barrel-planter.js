// Asset: wooden_barrel_planter | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Style: vinyl_chibi

export const meta = {
  id: 'wooden_barrel_planter',
  name: 'Wooden Barrel Planter',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'interactive_lever',
    'night_light',
    'equippable_sockets',
    'customizable_colorway'
  ],
  sceneTags: ['barrel', 'planter', 'wood', 'garden', 'flowers', 'cozy', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center soil bed socket for hero crops, saplings, or glowing botanical pickups',
    slot_1: 'Front-left soil bed slot for small herbs, mushrooms, or garden tools',
    slot_2: 'Front-right soil bed slot for small herbs, mushrooms, or garden tools',
    top_stack: 'Upper rim perch socket for birds, butterflies, or quest signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak_bloom',
      options: ['warm_oak_bloom', 'weathered_cedar_herb', 'dark_walnut_berry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.62,
      max: 0.94,
      step: 0.04
    },
    hasLanternAndTrellis: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Warm Oak Garden Planter',
      values: {
        colorway: 'warm_oak_bloom',
        accentColor: '',
        barrelWidth: 0.76,
        hasLanternAndTrellis: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Cedar Herb Tub',
      values: {
        colorway: 'weathered_cedar_herb',
        accentColor: '',
        barrelWidth: 0.62,
        hasLanternAndTrellis: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Walnut Botanical Keg',
      values: {
        colorway: 'dark_walnut_berry',
        accentColor: '',
        barrelWidth: 0.94,
        hasLanternAndTrellis: true,
        openAmount: 0.6,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Firefly Lit Evening Planter',
      values: {
        colorway: 'warm_oak_bloom',
        accentColor: '#FF9E2C',
        barrelWidth: 0.82,
        hasLanternAndTrellis: true,
        openAmount: 0.8,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Wide Low Courtyard Barrel',
      values: {
        colorway: 'dark_walnut_berry',
        accentColor: '#00E5FF',
        barrelWidth: 0.88,
        hasLanternAndTrellis: false,
        openAmount: 0.3,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'cozy_watering_can',
    'wooden_garden_wheelbarrow',
    'potted_sunflower_sprout',
    'rustic_potting_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['warm_oak_bloom', 'weathered_cedar_herb', 'dark_walnut_berry'],
    'warm_oak_bloom'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelWidth = clamp(options.barrelWidth, 0.62, 0.94, 0.76);
  const hasLanternAndTrellis = options.hasLanternAndTrellis !== undefined ? Boolean(options.hasLanternAndTrellis) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    barrelWidth,
    hasLanternAndTrellis,
    openAmount,
    nightMode,
    scale: scaleVal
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
    warm_oak_bloom: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      soil: '#4A3222',
      leafMain: '#56A846',
      leafDark: '#2E6F40',
      petal: '#FF6B8B',
      lever: '#C93B4B',
      glow: '#FF9E2C'
    },
    weathered_cedar_herb: {
      wood: '#8C6244',
      woodDark: '#5C3E28',
      iron: '#464F5A',
      brass: '#C89B48',
      soil: '#422D1E',
      leafMain: '#4E9E52',
      leafDark: '#286438',
      petal: '#FFF6E5',
      lever: '#2F6FD6',
      glow: '#00E5FF'
    },
    dark_walnut_berry: {
      wood: '#6E4726',
      woodDark: '#4B2E18',
      iron: '#2E333B',
      brass: '#E2B04A',
      soil: '#3B2618',
      leafMain: '#3B8C5A',
      leafDark: '#24593A',
      petal: '#FF3B6B',
      lever: '#E2B04A',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak_bloom;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.042 * S;
  const barrelH = 0.62 * S;
  const rBelly = barrelWidth * 0.5 * S;
  const rBase = rBelly * 0.80;
  const rTop = rBelly * 0.88;
  const rInnerWell = rTop - 0.052 * S;
  const soilY = footH + barrelH - 0.055 * S;
  const spigotY = footH + barrelH * 0.30;
  const spigotZ = rBelly * 0.94;
  const plaqueW = 0.24 * S;
  const plaqueH = 0.11 * S;
  const plaqueD = 0.024 * S;
  const plaqueY = footH + barrelH * 0.62;
  const plaqueZ = rBelly * 0.955 + plaqueD * 0.5;
  const trellisH = 0.48 * S;
  const trellisW = rTop * 1.12;
  const trellisZ = -rTop * 0.68;

  const L = strictLayout({
    S,
    footH,
    barrelH,
    rBelly,
    rBase,
    rTop,
    rInnerWell,
    soilY,
    spigotY,
    spigotZ,
    plaqueW,
    plaqueH,
    plaqueD,
    plaqueY,
    plaqueZ,
    trellisH,
    trellisW,
    trellisZ,
    hasLanternAndTrellis,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_barrel_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.78,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matSoil = makeMat('mat_planter_soil', 'stone_mineral', {
    color: pal.soil,
    roughness: 0.90,
    metalness: 0.01,
    microKind: 'cork'
  });
  const matLeafMain = makeMat('mat_planter_leaf_main', 'organic_skin', {
    color: pal.leafMain,
    roughness: 0.56,
    metalness: 0.02
  });
  const matLeafDark = makeMat('mat_planter_leaf_dark', 'organic_skin', {
    color: pal.leafDark,
    roughness: 0.62,
    metalness: 0.02
  });
  const matPetal = makeMat('mat_planter_petal', 'cloth_accent', {
    color: pal.petal,
    roughness: 0.42,
    metalness: 0.04
  });
  const matLever = makeMat('mat_spigot_lever', 'secondary_trim', {
    color: pal.lever,
    roughness: 0.36,
    metalness: 0.12
  });
  const matLeather = makeMat('mat_tool_leather', 'cloth_accent', {
    color: '#5A3A22',
    roughness: 0.72,
    metalness: 0.03,
    microKind: 'leather'
  });
  const matGlow = makeMat('mat_planter_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak_bloom;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_wood_dark) matByName.mat_barrel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_planter_soil) matByName.mat_planter_soil.color.set(p.soil);
    if (matByName.mat_planter_leaf_main) matByName.mat_planter_leaf_main.color.set(p.leafMain);
    if (matByName.mat_planter_leaf_dark) matByName.mat_planter_leaf_dark.color.set(p.leafDark);
    if (matByName.mat_planter_petal) matByName.mat_planter_petal.color.set(p.petal);
    if (matByName.mat_spigot_lever) matByName.mat_spigot_lever.color.set(p.lever);
    if (matByName.mat_planter_glow) {
      matByName.mat_planter_glow.color.set(gHex);
      setDayEmissive(matByName.mat_planter_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_planter_glow, gHex, 1.45);
    }
  });

  // 1. Primary Barrel Core Body (watertight lathe with recessed top planter well)
  const barrelPts = [
    [0, 0],
    [L.rBase * 0.94, 0],
    [L.rBase, L.barrelH * 0.08],
    [L.rBelly * 0.96, L.barrelH * 0.28],
    [L.rBelly, L.barrelH * 0.52],
    [L.rBelly * 0.97, L.barrelH * 0.76],
    [L.rTop, L.barrelH * 0.94],
    [L.rTop * 0.99, L.barrelH],
    [L.rInnerWell, L.barrelH],
    [L.rInnerWell * 0.94, L.barrelH * 0.80],
    [0, L.barrelH * 0.80]
  ];
  const barrelCoreGeo = makeLatheProfile(barrelPts, 24, null, 38);
  const barrelBody = markNamedPart(makeMesh('barrel_body', barrelCoreGeo, matWoodDark));
  barrelBody.position.set(0, L.footH, 0);
  animGroup.add(barrelBody);
  barrelCoreGeo.dispose();

  // 2. Sculpted Outer Coopered Wooden Staves (12 radial planks with subtle organic micro-tilt)
  const staveCount = 12;
  const staveW = ((2 * Math.PI * L.rBelly) / staveCount) * 0.82;
  const staveThick = 0.028 * S;
  const staveGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(staveW, L.barrelH * 0.94, staveThick, 0.007 * S, 2, L.smoothness)
  );
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2 + Math.PI / staveCount;
    const rStave = L.rBelly * 0.945;
    const stave = makeMesh(`barrel_stave_${i + 1}`, staveGeo, i % 2 === 0 ? matWood : matWoodDark);
    stave.position.set(
      Math.sin(ang) * rStave,
      L.footH + L.barrelH * 0.50,
      Math.cos(ang) * rStave
    );
    stave.rotation.y = ang + (rand() - 0.5) * 0.018;
    animGroup.add(stave);
  }
  staveGeo.dispose();

  // 3. Three Chunky Chock Feet under Barrel Base (bottom strictly at y = 0)
  const footGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.13 * S, L.footH + 0.018 * S, 0.16 * S, 0.012 * S, 2, L.smoothness)
  );
  for (let fi = 0; fi < 3; fi++) {
    const fang = (fi / 3) * Math.PI * 2 + Math.PI * 0.25;
    const rFoot = L.rBase * 0.78;
    const foot = makeMesh(`barrel_foot_${fi + 1}`, footGeo, matWoodDark);
    foot.position.set(
      Math.sin(fang) * rFoot,
      (L.footH + 0.018 * S) * 0.5,
      Math.cos(fang) * rFoot
    );
    foot.rotation.y = fang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 4. Three Forged Iron Cooper Hoops + 1.5x Domed Brass Rivets
  const hoopDefs = [
    ['bot', L.barrelH * 0.16, L.rBase + (L.rBelly - L.rBase) * 0.48],
    ['mid', L.barrelH * 0.46, L.rBelly * 1.012],
    ['top', L.barrelH * 0.82, L.rTop + (L.rBelly - L.rTop) * 0.42]
  ];
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const [hTag, hLocalY, rHoopInner] of hoopDefs) {
    const hHalfH = 0.024 * S;
    const rHoopOuter = rHoopInner + 0.022 * S;
    const hoopGeo = bakeConvexEdgeHighlight(
      makeLatheProfile(
        [
          [0, -hHalfH],
          [rHoopOuter, -hHalfH],
          [rHoopOuter + 0.004 * S, 0],
          [rHoopOuter, hHalfH],
          [0, hHalfH]
        ],
        24,
        null,
        42
      )
    );
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${hTag}`, hoopGeo, matIron));
    hoopMesh.position.set(0, L.footH + hLocalY, 0);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    if (hTag !== 'mid') {
      for (let ri = 0; ri < 4; ri++) {
        const rAng = (ri / 4) * Math.PI * 2 + Math.PI * 0.25;
        const riv = makeMesh(`hoop_${hTag}_rivet_${ri + 1}`, rivetGeo, matBrass);
        riv.position.set(
          Math.sin(rAng) * (rHoopOuter + 0.005 * S),
          L.footH + hLocalY,
          Math.cos(rAng) * (rHoopOuter + 0.005 * S)
        );
        animGroup.add(riv);
      }
    }
  }
  rivetGeo.dispose();

  // 5. Side Forged Lug Brackets & Drop Ring Handles
  const lugGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.048 * S, 0.082 * S, 0.068 * S, 0.010 * S, 2, L.smoothness)
  );
  const ringGeo = new THREE.TorusGeometry(0.052 * S, 0.012 * S, 8, 16);
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const lugX = sx * (L.rBelly * 0.99);
    const lugY = L.footH + L.barrelH * 0.58;
    const lug = makeMesh(`barrel_handle_lug_${sTag}`, lugGeo, matIron);
    lug.position.set(lugX, lugY, 0);
    animGroup.add(lug);

    const ring = makeMesh(`barrel_handle_ring_${sTag}`, ringGeo, matBrass);
    ring.position.set(sx * (L.rBelly * 1.025), lugY - 0.028 * S, 0);
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.x = sx * 0.22;
    animGroup.add(ring);
  }
  lugGeo.dispose();
  ringGeo.dispose();

  // 6. Front Cooperage Plaque & Botanical Stencil Decal
  const plaqueGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.008 * S, 2, L.smoothness)
  );
  const plaqueBoard = markNamedPart(makeMesh('barrel_front_plaque', plaqueGeo, matWood));
  plaqueBoard.position.set(0, L.plaqueY, L.plaqueZ);
  animGroup.add(plaqueBoard);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal(
    'mat_barrel_crest_decal',
    (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2414';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#56A846';
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.24, h * 0.5, 22, 12, -0.4, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('HERB CO.', w * 0.58, h * 0.52, w * 0.56);
    },
    { width: 256, height: 128, roughness: 0.36, metalness: 0.20 }
  );
  mountSurfaceDecal(
    'barrel_front_crest',
    plaqueBoard,
    matCrestDecal,
    [L.plaqueW * 0.84, L.plaqueH * 0.76],
    {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    }
  );

  // 7. Interactive Brass Irrigation Spigot & Articulated Lever (`lever_pivot`)
  const spigotBodyGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.064 * S, 0.064 * S, 0.095 * S, 0.012 * S, 2, L.smoothness)
  );
  const spigotBody = markNamedPart(makeMesh('spigot_body', spigotBodyGeo, matBrass));
  spigotBody.position.set(0, L.spigotY, L.spigotZ + 0.028 * S);
  animGroup.add(spigotBody);
  spigotBodyGeo.dispose();

  const spoutGeo = makeTaperedTube(
    [
      [0, L.spigotY, L.spigotZ + 0.055 * S],
      [0, L.spigotY - 0.008 * S, L.spigotZ + 0.095 * S],
      [0, L.spigotY - 0.048 * S, L.spigotZ + 0.105 * S]
    ],
    [0.020 * S, 0.018 * S, 0.015 * S],
    10,
    10
  );
  const spigotSpout = makeMesh('spigot_spout', spoutGeo, matBrass);
  animGroup.add(spigotSpout);
  spoutGeo.dispose();

  const gaugeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const spigotGem = makeMesh('spigot_moisture_gem', gaugeGemGeo, matGlow, false);
  spigotGem.position.set(0, L.spigotY - 0.065 * S, L.spigotZ + 0.105 * S);
  animGroup.add(spigotGem);
  gaugeGemGeo.dispose();

  const leverPivot = markNamedPart(
    mountPivotAtLocal('lever_pivot', animGroup, [0, L.spigotY + 0.032 * S, L.spigotZ + 0.052 * S], {
      role: 'valve_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-85, 0] },
      defaultOpenRatio: openAmount
    })
  );
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', {
    rot: [0, 0, -openAmount * 1.35]
  });

  const leverStemGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.022 * S, 0.052 * S, 0.022 * S, 0.005 * S, 1, L.smoothness)
  );
  const leverStem = makeMesh('spigot_lever_stem', leverStemGeo, matBrass);
  leverStem.position.set(0, 0.022 * S, 0);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverGripGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.088 * S, 0.026 * S, 0.032 * S, 0.008 * S, 2, L.smoothness)
  );
  const leverGrip = markNamedPart(makeMesh('spigot_lever_grip', leverGripGeo, matLever));
  leverGrip.position.set(0.024 * S, 0.052 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 8. Plump Potting Soil Bed & Lush Vinyl Botanical Arrangement
  const soilGeo = makeSmoothBlob(L.rInnerWell * 0.96, {
    wSeg: 14,
    hSeg: 10,
    amp: 0.06,
    freq: 2.8,
    scaleX: 1.0,
    scaleY: 0.34,
    scaleZ: 1.0,
    seed: 11
  });
  const soilMound = markNamedPart(makeMesh('planter_soil_mound', soilGeo, matSoil));
  soilMound.position.set(0, L.soilY, 0);
  animGroup.add(soilMound);
  soilGeo.dispose();

  const bushPlacements = [
    ['center', 0, L.soilY + 0.14 * S, 0.02 * S, 0.22 * S, 1.15, 0.88, 1.10, matLeafMain, 19],
    ['left', 0.15 * S, L.soilY + 0.10 * S, 0.06 * S, 0.16 * S, 1.10, 0.82, 1.05, matLeafDark, 23],
    ['right', -0.15 * S, L.soilY + 0.11 * S, 0.04 * S, 0.17 * S, 1.08, 0.85, 1.12, matLeafMain, 31],
    ['back', -0.02 * S, L.soilY + 0.13 * S, -0.13 * S, 0.18 * S, 1.18, 0.90, 1.04, matLeafDark, 43]
  ];
  for (const [bTag, bx, by, bz, bRad, sx, sy, sz, bMat, bSeed] of bushPlacements) {
    const bGeo = makeSmoothBlob(bRad, {
      wSeg: 12,
      hSeg: 9,
      amp: 0.11,
      freq: 2.6,
      scaleX: sx,
      scaleY: sy,
      scaleZ: sz,
      seed: bSeed
    });
    const bush = markNamedPart(makeMesh(`foliage_bush_${bTag}`, bGeo, bMat));
    bush.position.set(bx, by, bz);
    animGroup.add(bush);
    bGeo.dispose();
  }

  // 9. Sculpted Vinyl Blossoms & Glowing Nectar Cores
  const cupGeo = bakeConvexEdgeHighlight(
    makeLatheProfile(
      [
        [0, 0],
        [0.024 * S, 0.008 * S],
        [0.056 * S, 0.032 * S],
        [0.064 * S, 0.048 * S],
        [0.038 * S, 0.052 * S],
        [0, 0.024 * S]
      ],
      12,
      null,
      36
    )
  );
  const coreGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
  const flowerCoords = [
    [1, 0.0, L.soilY + 0.28 * S, 0.04 * S, 0.18, 0.0, -0.08],
    [2, 0.14 * S, L.soilY + 0.21 * S, 0.11 * S, 0.32, 0.4, -0.22],
    [3, -0.14 * S, L.soilY + 0.22 * S, 0.09 * S, 0.28, -0.4, 0.24],
    [4, 0.09 * S, L.soilY + 0.24 * S, -0.11 * S, -0.22, 0.2, -0.18],
    [5, -0.10 * S, L.soilY + 0.25 * S, -0.10 * S, -0.25, -0.3, 0.20]
  ];
  for (const [fi, fx, fy, fz, rx, ry, rz] of flowerCoords) {
    const cup = makeMesh(`flower_bloom_${fi}`, cupGeo, matPetal);
    cup.position.set(fx, fy, fz);
    cup.rotation.set(rx, ry, rz);
    animGroup.add(cup);

    const core = makeMesh(`flower_core_${fi}`, coreGeo, matGlow, false);
    core.position.set(fx, fy + 0.028 * S, fz);
    animGroup.add(core);
  }
  cupGeo.dispose();
  coreGeo.dispose();

  // 10. Cascading Trailing Ivy Vines over Front-Left & Back-Right Rim
  const vineFLGeo = makeTaperedTube(
    [
      [L.rTop * 0.52, L.soilY + 0.04 * S, L.rTop * 0.55],
      [L.rTop * 0.72, L.soilY + 0.02 * S, L.rTop * 0.74],
      [L.rBelly * 0.76, L.footH + L.barrelH * 0.66, L.rBelly * 0.76],
      [L.rBelly * 0.72, L.footH + L.barrelH * 0.42, L.rBelly * 0.72]
    ],
    [0.022 * S, 0.020 * S, 0.016 * S, 0.010 * S],
    12,
    8
  );
  const vineFL = makeMesh('vine_trail_fl', vineFLGeo, matLeafDark);
  animGroup.add(vineFL);
  vineFLGeo.dispose();

  const vineBRGeo = makeTaperedTube(
    [
      [-L.rTop * 0.50, L.soilY + 0.04 * S, -L.rTop * 0.55],
      [-L.rTop * 0.70, L.soilY + 0.02 * S, -L.rTop * 0.74],
      [-L.rBelly * 0.75, L.footH + L.barrelH * 0.64, -L.rBelly * 0.75],
      [-L.rBelly * 0.70, L.footH + L.barrelH * 0.44, -L.rBelly * 0.70]
    ],
    [0.022 * S, 0.019 * S, 0.015 * S, 0.009 * S],
    12,
    8
  );
  const vineBR = makeMesh('vine_trail_br', vineBRGeo, matLeafMain);
  animGroup.add(vineBR);
  vineBRGeo.dispose();

  // 11. Structure Knob Group: Rear Cedar Trellis, Side Shepherd Lantern & Hand Trowel
  if (L.hasLanternAndTrellis) {
    const postGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.038 * S, L.trellisH, 0.038 * S, 0.008 * S, 2, L.smoothness)
    );
    for (const [pTag, px] of [['l', L.trellisW * 0.42], ['r', -L.trellisW * 0.42]]) {
      const post = makeMesh(`trellis_post_${pTag}`, postGeo, matWood);
      post.position.set(px, L.soilY + L.trellisH * 0.44, L.trellisZ);
      animGroup.add(post);
    }
    postGeo.dispose();

    const barGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.trellisW, 0.034 * S, 0.030 * S, 0.007 * S, 2, L.smoothness)
    );
    for (const [bIdx, by] of [[1, L.soilY + L.trellisH * 0.36], [2, L.soilY + L.trellisH * 0.74]]) {
      const bar = makeMesh(`trellis_crossbar_${bIdx}`, barGeo, matWoodDark);
      bar.position.set(0, by, L.trellisZ + 0.026 * S);
      animGroup.add(bar);
    }
    barGeo.dispose();

    // Shepherd Hook & Hanging Cozy Lantern on Left (+X) Side
    const hookX0 = L.rTop * 0.88;
    const hookXTip = L.rBelly + 0.16 * S;
    const hookTopY = L.soilY + 0.34 * S;
    const hookGeo = makeTaperedTube(
      [
        [hookX0, L.footH + L.barrelH * 0.72, 0],
        [hookX0 + 0.02 * S, hookTopY - 0.06 * S, 0],
        [(hookX0 + hookXTip) * 0.5, hookTopY + 0.04 * S, 0],
        [hookXTip, hookTopY - 0.02 * S, 0]
      ],
      [0.018 * S, 0.016 * S, 0.014 * S, 0.012 * S],
      14,
      8
    );
    const lanternHook = markNamedPart(makeMesh('lantern_shepherd_hook', hookGeo, matIron));
    animGroup.add(lanternHook);
    hookGeo.dispose();

    const lanternY = hookTopY - 0.14 * S;
    makeStrutBetween(
      'lantern_hang_chain',
      [hookXTip, hookTopY - 0.01 * S, 0],
      [hookXTip, lanternY + 0.055 * S, 0],
      0.009 * S,
      matIron,
      { parent: animGroup, embed: 0.012 * S }
    );

    const lanCapGeo = bakeConvexEdgeHighlight(
      makeLatheProfile(
        [
          [0, 0],
          [0.068 * S, 0],
          [0.048 * S, 0.036 * S],
          [0.018 * S, 0.052 * S],
          [0, 0.052 * S]
        ],
        12,
        null,
        38
      )
    );
    const lanCap = makeMesh('lantern_cap', lanCapGeo, matBrass);
    lanCap.position.set(hookXTip, lanternY + 0.028 * S, 0);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanCoreGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.076 * S, 0.088 * S, 0.076 * S, 0.016 * S, 2, L.smoothness)
    );
    const lanCore = markNamedPart(makeMesh('lantern_glow_core', lanCoreGeo, matGlow, false));
    lanCore.position.set(hookXTip, lanternY - 0.012 * S, 0);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanBaseGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.088 * S, 0.024 * S, 0.088 * S, 0.006 * S, 2, L.smoothness)
    );
    const lanBase = makeMesh('lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(hookXTip, lanternY - 0.062 * S, 0);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    // Asymmetric Right (-X) Side Leather Holster & Brass Hand Trowel
    const toolX = -(L.rBelly * 0.99);
    const toolY = L.footH + L.barrelH * 0.46;
    const toolZ = 0.14 * S;
    const strapLoop = makeMesh(
      'trowel_leather_holster',
      bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.058 * S, 0.082 * S, 0.008 * S, 2, L.smoothness)),
      matLeather
    );
    strapLoop.position.set(toolX, toolY, toolZ);
    animGroup.add(strapLoop);

    const trowelHandle = makeMesh(
      'garden_trowel_handle',
      bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.11 * S, 0.034 * S, 0.010 * S, 2, L.smoothness)),
      matWood
    );
    trowelHandle.position.set(toolX - 0.016 * S, toolY + 0.058 * S, toolZ);
    animGroup.add(trowelHandle);

    const trowelBlade = makeMesh(
      'garden_trowel_blade',
      bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.12 * S, 0.064 * S, 0.006 * S, 2, L.smoothness, 0.65)),
      matBrass
    );
    trowelBlade.position.set(toolX - 0.016 * S, toolY - 0.048 * S, toolZ);
    animGroup.add(trowelBlade);
  }

  // 12. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.soilY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rInnerWell * 0.45, L.soilY + 0.04 * S, L.rInnerWell * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('slot_2', animGroup, [-L.rInnerWell * 0.45, L.soilY + 0.04 * S, L.rInnerWell * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('top_stack', animGroup, [0, L.soilY + 0.32 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_barrel_planter',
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