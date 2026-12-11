// Asset: raw_coal_lump | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Faceted bituminous/anthracite coal lump with shale matrix, pyrite crystals & ember seams

export const meta = {
  id: 'raw_coal_lump',
  name: 'Raw Coal Lump',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'fuel_source', 'collectible_pickup'],
  sceneTags: ['coal', 'ore', 'mineral', 'fuel', 'mining', 'crafting', 'resource', 'stone', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip/pickup anchor for inventory collection or furnace feeding',
    top_stack: 'Upper ridge anchor for status VFX, sparks, or stacked small props'
  },
  parameters: {
    coalGrade: {
      type: 'select',
      group: 'style',
      default: 'bituminous',
      options: ['bituminous', 'anthracite', 'cinder_seam']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lumpHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.48,
      step: 0.02
    },
    chunkCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 0,
      max: 3,
      step: 1
    },
    hasShaleBed: {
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
      label: 'Raw Bituminous Lump',
      values: { coalGrade: 'bituminous', accentColor: '', lumpHeight: 0.34, chunkCount: 2, hasShaleBed: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Loose Anthracite Shard',
      values: { coalGrade: 'anthracite', accentColor: '', lumpHeight: 0.24, chunkCount: 0, hasShaleBed: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Rich Cinder Seam Cluster',
      values: { coalGrade: 'cinder_seam', accentColor: '', lumpHeight: 0.46, chunkCount: 3, hasShaleBed: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Smoldering Ember Coal',
      values: { coalGrade: 'cinder_seam', accentColor: '#FF7A1A', lumpHeight: 0.36, chunkCount: 2, hasShaleBed: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Arcane Anthracite',
      values: { coalGrade: 'anthracite', accentColor: '#00E5FF', lumpHeight: 0.42, chunkCount: 1, hasShaleBed: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'raw_iron_ore_chunk',
    'wooden_mining_crate',
    'forged_coal_brazier',
    'iron_miner_pickaxe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeSmoothBlob, makeBeveledExtrude, makeTaperedTube,
    makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const coalGrade = pick(options.coalGrade, ['bituminous', 'anthracite', 'cinder_seam'], 'bituminous');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lumpHeight = clamp(options.lumpHeight, 0.24, 0.48, 0.34);
  const chunkCount = clampInt(options.chunkCount, 0, 3, 2);
  const hasShaleBed = options.hasShaleBed !== undefined ? Boolean(options.hasShaleBed) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    coalGrade, accentColor, lumpHeight, chunkCount, hasShaleBed, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway: coalGrade
  });

  const PALETTES = {
    bituminous: {
      coalBody: '#2A2E36',
      anthracite: '#3E4654',
      shale: '#6C7380',
      pyrite: '#D4A24C',
      ember: '#FF8C24'
    },
    anthracite: {
      coalBody: '#222832',
      anthracite: '#49566A',
      shale: '#5F6978',
      pyrite: '#C8B06A',
      ember: '#38D6FF'
    },
    cinder_seam: {
      coalBody: '#302826',
      anthracite: '#473D3B',
      shale: '#736863',
      pyrite: '#E0A443',
      ember: '#FF5E1A'
    }
  };
  const pal = PALETTES[coalGrade] || PALETTES.bituminous;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const H = lumpHeight * S;
  const shaleH = hasShaleBed ? 0.056 * S : 0;
  const rCore = 0.165 * S;
  const coreY = shaleH + H * 0.44;
  const totalTopY = shaleH + H;

  const L = strictLayout({
    S,
    H,
    shaleH,
    rCore,
    coreY,
    totalTopY,
    rShale: 0.235 * S,
    rDust: 0.185 * S,
    rPyrite: 0.024 * S,
    chunkCount,
    hasShaleBed: hasShaleBed ? 1 : 0
  });

  const matCoalBody = makeMat('mat_coal_body', 'stone_mineral', {
    color: pal.coalBody,
    roughness: 0.88,
    metalness: 0.04,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matAnthracite = makeMat('mat_coal_anthracite', 'secondary_trim', {
    color: pal.anthracite,
    roughness: 0.28,
    metalness: 0.24,
    hdrMetalness: 0.48,
    aoAxis: 'y'
  });
  const matShale = makeMat('mat_shale_matrix', 'stone_mineral', {
    color: pal.shale,
    roughness: 0.91,
    metalness: 0.02,
    microKind: 'stone'
  });
  const matPyrite = makeMat('mat_pyrite_fleck', 'metal_hardware', {
    color: pal.pyrite,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matEmber = makeMat('mat_ember_vein', 'emissive_core', {
    color: emberHex,
    roughness: 0.22,
    metalness: 0.06,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.coalGrade] || PALETTES.bituminous;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_coal_body) matByName.mat_coal_body.color.set(p.coalBody);
    if (matByName.mat_coal_anthracite) matByName.mat_coal_anthracite.color.set(p.anthracite);
    if (matByName.mat_shale_matrix) matByName.mat_shale_matrix.color.set(p.shale);
    if (matByName.mat_pyrite_fleck) matByName.mat_pyrite_fleck.color.set(p.pyrite);
    if (matByName.mat_ember_vein) {
      matByName.mat_ember_vein.color.set(eHex);
      setDayEmissive(matByName.mat_ember_vein, eHex, 0.14);
      setNightEmissive(matByName.mat_ember_vein, eHex, 1.45);
    }
  });

  const makeCoalBoulderGeo = (radius, opts) => {
    const raw = makeSmoothBlob(radius, opts);
    const faceted = makeFaceted(raw, true);
    return bakeConvexEdgeHighlight(faceted, 0.26, 0.42);
  };

  // 1. Primary coal massing: core boulder + 3 interlocking asymmetric cleavage lobes
  const coreGeo = makeCoalBoulderGeo(L.rCore, {
    wSeg: 14, hSeg: 10, amp: 0.15, freq: 2.6,
    scaleX: 1.24, scaleY: (L.H / (L.rCore * 2)) * 0.94, scaleZ: 1.06, seed: 11
  });
  const coreMesh = markNamedPart(makeMesh('coal_core_primary', coreGeo, matCoalBody));
  coreMesh.position.set(0, L.coreY, 0);
  coreMesh.rotation.set(0.04, 0.22, -0.05);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const lobeSpecs = [
    ['coal_lobe_front_r', L.rCore * 0.66, [-0.085 * S, L.shaleH + L.H * 0.36, 0.072 * S], [0.14, -0.45, 0.18], 1.18, 0.86, 0.96, 23],
    ['coal_lobe_back_l', L.rCore * 0.72, [0.088 * S, L.shaleH + L.H * 0.40, -0.068 * S], [-0.12, 0.58, -0.15], 1.12, 0.94, 1.08, 37],
    ['coal_lobe_crown', L.rCore * 0.54, [0.022 * S, L.shaleH + L.H * 0.74, -0.012 * S], [0.16, 0.34, -0.22], 1.05, 0.88, 0.92, 51]
  ];
  for (const [name, rad, pos, rot, sx, sy, sz, sd] of lobeSpecs) {
    const lGeo = makeCoalBoulderGeo(rad, {
      wSeg: 12, hSeg: 9, amp: 0.16, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: sd
    });
    const lMesh = markNamedPart(makeMesh(name, lGeo, matCoalBody));
    lMesh.position.set(pos[0], pos[1], pos[2]);
    lMesh.rotation.set(rot[0], rot[1], rot[2]);
    animGroup.add(lMesh);
    lGeo.dispose();
  }

  // Low grounded coal-grit apron so the primary lump always seats flat
  const dustGeo = makeCoalBoulderGeo(L.rDust, {
    wSeg: 12, hSeg: 8, amp: 0.11, freq: 3.1, scaleX: 1.16, scaleY: 0.24, scaleZ: 1.06, seed: 64
  });
  const dustMesh = makeMesh('coal_dust_apron', dustGeo, matCoalBody);
  dustMesh.position.set(0, L.shaleH + 0.036 * S, 0);
  animGroup.add(dustMesh);
  dustGeo.dispose();

  // 2. Secondary stratified cleavage plates (stepped sedimentary coal shelves)
  const plateConfigs = [
    ['coal_strata_plate_1', [[-0.095, -0.055], [0.085, -0.068], [0.112, 0.015], [0.038, 0.078], [-0.082, 0.062]], 0.044, [0.045 * S, L.shaleH + L.H * 0.54, 0.078 * S], [0.28, 0.35, -0.18]],
    ['coal_strata_plate_2', [[-0.082, -0.058], [0.092, -0.042], [0.074, 0.065], [-0.054, 0.072], [-0.096, 0.008]], 0.040, [-0.092 * S, L.shaleH + L.H * 0.56, -0.048 * S], [-0.22, -0.62, 0.24]],
    ['coal_strata_plate_3', [[-0.078, -0.048], [0.084, -0.052], [0.096, 0.028], [-0.015, 0.074], [-0.088, 0.032]], 0.038, [0.015 * S, L.shaleH + L.H * 0.34, -0.118 * S], [-0.34, 0.18, 0.12]]
  ];
  for (const [name, pts, depth, pos, rot] of plateConfigs) {
    const scaledPts = pts.map(([x, y]) => [x * S, y * S]);
    const pGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scaledPts, depth * S, 0.009 * S, {
      axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.24, 0.45);
    const pMesh = markNamedPart(makeMesh(name, pGeo, matCoalBody));
    pMesh.position.set(pos[0], pos[1], pos[2]);
    pMesh.rotation.set(rot[0], rot[1], rot[2]);
    animGroup.add(pMesh);
    pGeo.dispose();
  }

  // 3. Glossy fractured anthracite cleavage facets (high-contrast specular planes)
  const facetSpecs = [
    ['coal_anthracite_facet_1', 0.078 * S, [0.096 * S, L.shaleH + L.H * 0.58, 0.072 * S], [0.24, 0.52, -0.32], 1.15, 0.72, 0.52, 71],
    ['coal_anthracite_facet_2', 0.068 * S, [-0.115 * S, L.shaleH + L.H * 0.46, 0.052 * S], [-0.18, -0.74, 0.26], 1.05, 0.78, 0.58, 83],
    ['coal_anthracite_facet_3', 0.072 * S, [0.042 * S, L.shaleH + L.H * 0.80, 0.028 * S], [0.32, 0.18, -0.14], 1.22, 0.54, 0.82, 95],
    ['coal_anthracite_facet_4', 0.076 * S, [-0.048 * S, L.shaleH + L.H * 0.52, -0.108 * S], [-0.26, 2.45, 0.18], 1.18, 0.76, 0.54, 107]
  ];
  for (const [name, rad, pos, rot, sx, sy, sz, sd] of facetSpecs) {
    const fGeo = makeCoalBoulderGeo(rad, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.0, scaleX: sx, scaleY: sy, scaleZ: sz, seed: sd
    });
    const fMesh = markNamedPart(makeMesh(name, fGeo, matAnthracite));
    fMesh.position.set(pos[0], pos[1], pos[2]);
    fMesh.rotation.set(rot[0], rot[1], rot[2]);
    animGroup.add(fMesh);
    fGeo.dispose();
  }

  // 4. Localized smoldering ember fissures tucked into cleavage seams (<= 10% accent budget)
  const veinPaths = [
    [
      'coal_ember_vein_1',
      [
        [-0.045 * S, L.shaleH + L.H * 0.30, 0.118 * S],
        [0.012 * S, L.shaleH + L.H * 0.46, 0.132 * S],
        [0.068 * S, L.shaleH + L.H * 0.62, 0.098 * S]
      ]
    ],
    [
      'coal_ember_vein_2',
      [
        [-0.128 * S, L.shaleH + L.H * 0.32, 0.025 * S],
        [-0.105 * S, L.shaleH + L.H * 0.50, -0.022 * S],
        [-0.058 * S, L.shaleH + L.H * 0.68, -0.045 * S]
      ]
    ],
    [
      'coal_ember_vein_3',
      [
        [0.088 * S, L.shaleH + L.H * 0.34, -0.092 * S],
        [0.025 * S, L.shaleH + L.H * 0.48, -0.122 * S],
        [-0.032 * S, L.shaleH + L.H * 0.60, -0.102 * S]
      ]
    ]
  ];
  for (const [name, pts] of veinPaths) {
    const vGeo = makeTaperedTube(pts, [0.005 * S, 0.011 * S, 0.004 * S], 10, 6, { profile: 'd_trim' });
    const vMesh = markNamedPart(makeMesh(name, vGeo, matEmber, false));
    animGroup.add(vMesh);
    vGeo.dispose();
  }

  // 5. Embedded metallic pyrite crystal cubes (focal 10% brassy mineral glints)
  const pyriteGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPyrite * 1.9, L.rPyrite * 1.9, L.rPyrite * 1.9, 0.004 * S, 1, 3.2), 0.28, 0.45);
  const pyriteSpots = [
    ['coal_pyrite_cube_1', [0.118 * S, L.shaleH + L.H * 0.42, 0.088 * S], [0.42, 0.65, 0.28], 1.12],
    ['coal_pyrite_cube_2', [-0.072 * S, L.shaleH + L.H * 0.66, 0.082 * S], [-0.36, 0.48, 0.52], 0.92],
    ['coal_pyrite_cube_3', [0.068 * S, L.shaleH + L.H * 0.64, -0.088 * S], [0.58, -0.44, 0.24], 1.04],
    ['coal_pyrite_cube_4', [-0.112 * S, L.shaleH + L.H * 0.36, -0.076 * S], [0.22, 0.85, -0.48], 0.88]
  ];
  for (const [name, pos, rot, sc] of pyriteSpots) {
    const pMesh = makeMesh(name, pyriteGeo, matPyrite);
    pMesh.position.set(pos[0], pos[1], pos[2]);
    pMesh.rotation.set(rot[0], rot[1], rot[2]);
    pMesh.scale.setScalar(sc);
    animGroup.add(pMesh);
  }
  pyriteGeo.dispose();

  // 6. Optional natural shale host rock bed (structure knob: hasShaleBed)
  if (hasShaleBed) {
    const bedPts = [
      [-0.22, -0.14], [0.04, -0.21], [0.23, -0.09],
      [0.20, 0.14], [-0.06, 0.21], [-0.24, 0.08]
    ].map(([x, z]) => [x * S, z * S]);
    const bedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bedPts, L.shaleH, 0.014 * S, {
      axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2
    }), 0.20, 0.48);
    const bedMesh = markNamedPart(makeMesh('coal_shale_bed_main', bedGeo, matShale));
    bedMesh.position.set(0, L.shaleH * 0.5, 0);
    animGroup.add(bedMesh);
    bedGeo.dispose();

    const ledgeLGeo = makeCoalBoulderGeo(0.082 * S, {
      wSeg: 10, hSeg: 7, amp: 0.13, freq: 2.9, scaleX: 1.25, scaleY: 0.48, scaleZ: 0.92, seed: 131
    });
    const ledgeL = makeMesh('coal_shale_ledge_l', ledgeLGeo, matShale);
    ledgeL.position.set(0.145 * S, L.shaleH * 0.72, 0.085 * S);
    ledgeL.rotation.set(0.04, 0.42, -0.06);
    animGroup.add(ledgeL);
    ledgeLGeo.dispose();

    const ledgeRGeo = makeCoalBoulderGeo(0.078 * S, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.7, scaleX: 1.18, scaleY: 0.46, scaleZ: 1.04, seed: 149
    });
    const ledgeR = makeMesh('coal_shale_ledge_r', ledgeRGeo, matShale);
    ledgeR.position.set(-0.148 * S, L.shaleH * 0.68, -0.078 * S);
    ledgeR.rotation.set(-0.05, -0.56, 0.04);
    animGroup.add(ledgeR);
    ledgeRGeo.dispose();

    const bedPyriteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0), true), 0.25, 0.45);
    for (const [pi, px, pz] of [[1, 0.165, 0.105], [2, -0.155, -0.095]]) {
      const bp = makeMesh(`coal_shale_pyrite_${pi}`, bedPyriteGeo, matPyrite);
      bp.position.set(px * S, L.shaleH * 0.92, pz * S);
      bp.rotation.set(0.4 * pi, 0.9 * pi, 0.3);
      animGroup.add(bp);
    }
    bedPyriteGeo.dispose();
  }

  // 7. Optional satellite raw coal chunks around the base (structure knob: chunkCount)
  const chunkTemplates = [
    { x: 0.178 * S, z: 0.118 * S, rChunk: 0.068 * S, yaw: 0.48, seed: 173 },
    { x: -0.186 * S, z: 0.092 * S, rChunk: 0.062 * S, yaw: -0.82, seed: 191 },
    { x: -0.042 * S, z: -0.192 * S, rChunk: 0.072 * S, yaw: 1.65, seed: 211 }
  ];
  for (let i = 0; i < chunkCount; i++) {
    const tpl = chunkTemplates[i];
    const microTilt = (rand() - 0.5) * 0.08;
    const cGeo = makeCoalBoulderGeo(tpl.rChunk, {
      wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.8, scaleX: 1.18, scaleY: 0.74, scaleZ: 0.96, seed: tpl.seed
    });
    const cMesh = markNamedPart(makeMesh(`coal_chunk_${i + 1}`, cGeo, matCoalBody));
    const baseLift = hasShaleBed ? L.shaleH * 0.35 : 0;
    cMesh.position.set(tpl.x, baseLift + tpl.rChunk * 0.68, tpl.z);
    cMesh.rotation.set(microTilt, tpl.yaw, -microTilt);
    animGroup.add(cMesh);
    cGeo.dispose();

    const cfGeo = makeCoalBoulderGeo(tpl.rChunk * 0.54, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.1, scaleX: 1.12, scaleY: 0.68, scaleZ: 0.72, seed: tpl.seed + 7
    });
    const cfMesh = makeMesh(`coal_chunk_facet_${i + 1}`, cfGeo, matAnthracite);
    cfMesh.position.set(tpl.x * 1.04, baseLift + tpl.rChunk * 0.92, tpl.z * 1.04);
    cfMesh.rotation.set(0.22, tpl.yaw + 0.6, -0.18);
    animGroup.add(cfMesh);
    cfGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.coreY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.totalTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_coal_lump_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}