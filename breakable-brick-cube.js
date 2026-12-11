// Asset: breakable_brick_cube | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi breakable masonry cube with interlocking running-bond bricks,
// optional iron corner brackets, base rubble shards, and a glowing fracture core.

export const meta = {
  id: 'breakable_brick_cube',
  name: 'Breakable Brick Cube',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_obstacle', 'stackable_block', 'customizable_colorway'],
  sceneTags: ['brick', 'breakable', 'destructible', 'cube', 'block', 'masonry', 'obstacle', 'debris'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the brick cube for stacking blocks, pickups, or small props',
    interior_socket: 'Center cavity inside the fracture core for hidden loot or powerup drops',
    vfx_impact_front: 'Front center impact plaque anchor for hit sparks or shatter bursts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_classic',
      options: ['terracotta_classic', 'dungeon_slate', 'obsidian_ember']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cubeSize: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    hasCornerBrackets: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDebrisCluster: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    crackLevel: {
      type: 'number',
      group: 'state',
      default: 0.2,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Terracotta Brick',
      values: {
        colorway: 'terracotta_classic',
        accentColor: '',
        cubeSize: 1.0,
        hasCornerBrackets: true,
        hasDebrisCluster: true,
        crackLevel: 0.2,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Clean Block',
      values: {
        colorway: 'dungeon_slate',
        accentColor: '',
        cubeSize: 0.75,
        hasCornerBrackets: false,
        hasDebrisCluster: false,
        crackLevel: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Heavy Reinforced Monolith',
      values: {
        colorway: 'terracotta_classic',
        accentColor: '',
        cubeSize: 1.30,
        hasCornerBrackets: true,
        hasDebrisCluster: true,
        crackLevel: 0.5,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Ember Core Fracture',
      values: {
        colorway: 'obsidian_ember',
        accentColor: '#FF9E2C',
        cubeSize: 1.05,
        hasCornerBrackets: true,
        hasDebrisCluster: false,
        crackLevel: 0.8,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Cracked Masonry Ruin',
      values: {
        colorway: 'dungeon_slate',
        accentColor: '#00E5FF',
        cubeSize: 0.90,
        hasCornerBrackets: false,
        hasDebrisCluster: true,
        crackLevel: 0.6,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'cracked_stone_pillar',
    'wooden_explosive_barrel',
    'reinforced_hazard_crate',
    'shattered_brick_rubble_pile'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_classic', 'dungeon_slate', 'obsidian_ember'], 'terracotta_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cubeSize = clamp(options.cubeSize, 0.75, 1.30, 1.0);
  const hasCornerBrackets = options.hasCornerBrackets !== undefined ? Boolean(options.hasCornerBrackets) : true;
  const hasDebrisCluster = options.hasDebrisCluster !== undefined ? Boolean(options.hasDebrisCluster) : true;
  const crackLevel = clamp(options.crackLevel, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cubeSize, hasCornerBrackets, hasDebrisCluster, crackLevel, nightMode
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
    terracotta_classic: {
      brickA: '#B85A3A',
      brickB: '#9E472D',
      mortar: '#4B443E',
      iron: '#3A414A',
      brass: '#D4A24C',
      core: '#FF9E2C'
    },
    dungeon_slate: {
      brickA: '#7A828E',
      brickB: '#626A76',
      mortar: '#3A3F47',
      iron: '#2E333B',
      brass: '#C99A4A',
      core: '#00E5FF'
    },
    obsidian_ember: {
      brickA: '#46414C',
      brickB: '#35313B',
      mortar: '#221E26',
      iron: '#2A2E36',
      brass: '#D98E3B',
      core: '#FF5A2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_classic;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = cubeSize;
  const halfW = 0.495 * S;
  const footH = 0.032 * S;
  const coreSize = 0.84 * S;
  const centerY = footH + 0.47 * S;
  const brickT = 0.098 * S;
  const courseH = 0.282 * S;
  const gapH = 0.024 * S;
  const brickCenterDist = 0.42 * S - 0.020 * S + brickT * 0.5;
  const crackPush = crackLevel * 0.014 * S;
  const cubeTopY = footH + 0.945 * S;
  const rRivet = 0.013 * S;
  const rCore = 0.165 * S;

  const L = strictLayout({
    S, halfW, footH, coreSize, centerY, brickT, courseH, gapH,
    brickCenterDist, crackPush, cubeTopY, rRivet, rCore,
    hasCornerBrackets, hasDebrisCluster, crackLevel
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const matBrickA = makeMat('mat_brick_main', 'primary_surface', {
    color: pal.brickA,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'stone',
    weathering: 'subtle',
    aoMode: 'warm'
  });
  const matBrickB = makeMat('mat_brick_alt', 'stone_mineral', {
    color: pal.brickB,
    roughness: 0.89,
    metalness: 0.02,
    microKind: 'stone',
    weathering: 'subtle',
    aoMode: 'warm'
  });
  const matMortar = makeMat('mat_mortar_core', 'secondary_trim', {
    color: pal.mortar,
    roughness: 0.92,
    metalness: 0.02,
    microKind: 'stone',
    aoMode: 'cool'
  });
  const matIron = makeMat('mat_bracket_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_rivet_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matCore = makeMat('mat_fracture_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_classic;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_brick_main) matByName.mat_brick_main.color.set(p.brickA);
    if (matByName.mat_brick_alt) matByName.mat_brick_alt.color.set(p.brickB);
    if (matByName.mat_mortar_core) matByName.mat_mortar_core.color.set(p.mortar);
    if (matByName.mat_bracket_iron) matByName.mat_bracket_iron.color.set(p.iron);
    if (matByName.mat_rivet_brass) matByName.mat_rivet_brass.color.set(p.brass);
    if (matByName.mat_fracture_core) {
      matByName.mat_fracture_core.color.set(cHex);
      setDayEmissive(matByName.mat_fracture_core, cHex, 0.24);
      setNightEmissive(matByName.mat_fracture_core, cHex, 1.45);
    }
  });

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, L.footH + 0.012 * S, 0.92 * S, 0.012 * S, 1, 2.5));
  const footMesh = markNamedPart(makeMesh('cube_mortar_plinth', footGeo, matMortar));
  footMesh.position.set(0, L.footH * 0.5 + 0.004 * S, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  const coreBoxGeo = makeRoundedBox(L.coreSize, L.coreSize, L.coreSize, 0.024 * S, 1, 2.4);
  const coreBoxMesh = markNamedPart(makeMesh('cube_mortar_core', coreBoxGeo, matMortar));
  coreBoxMesh.position.set(0, L.centerY, 0);
  animGroup.add(coreBoxMesh);
  coreBoxGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.centerY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.9 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const crystalMesh = markNamedPart(makeMesh('cube_energy_crystal', crystalGeo, matCore, false));
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const veinHGeo = makeRoundedBox(0.865 * S + L.crackPush * 1.4, 0.016 * S, 0.865 * S + L.crackPush * 1.4, 0.004 * S, 1, 2.6);
  for (const [vIdx, vy] of [[1, -0.153 * S], [2, 0.153 * S]]) {
    const vein = makeMesh(`cube_fracture_vein_h_${vIdx}`, veinHGeo, matCore, false);
    vein.position.set(0, L.centerY + vy, 0);
    animGroup.add(vein);
  }
  veinHGeo.dispose();

  const brickWideW = 0.304 * S;
  const brickInnerW = 0.366 * S;
  const brickWideGeo = bakeConvexEdgeHighlight(makeRoundedBox(brickWideW, L.courseH, L.brickT, 0.016 * S, 1, smoothVal));
  const brickInnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(brickInnerW, L.courseH, L.brickT, 0.016 * S, 1, smoothVal));

  const courseYs = [
    L.footH + L.courseH * 0.5 + 0.012 * S,
    L.centerY,
    L.footH + 0.945 * S - L.courseH * 0.5 - 0.018 * S
  ];

  for (let c = 0; c < 3; c++) {
    const yPos = courseYs[c];
    const zIsFull = c !== 1;
    const zCount = zIsFull ? 3 : 2;
    const xCount = zIsFull ? 2 : 3;
    const zSpan = zIsFull ? 0.330 * S : 0.196 * S;
    const xSpan = zIsFull ? 0.196 * S : 0.330 * S;

    for (const sz of [-1, 1]) {
      for (let i = 0; i < zCount; i++) {
        const bx = zIsFull ? (i - 1) * zSpan : (i === 0 ? -xSpan : xSpan);
        const altMat = (c + i + (sz > 0 ? 0 : 1)) % 2 === 0 ? matBrickA : matBrickB;
        const microOut = (rand() - 0.5) * 0.008 * S;
        const tiltScale = 0.016 + L.crackLevel * 0.042;
        const brick = makeMesh(
          `brick_z_${sz > 0 ? 'f' : 'b'}_c${c}_${i}`,
          zIsFull ? brickWideGeo : brickInnerGeo,
          altMat
        );
        brick.position.set(
          bx + (rand() - 0.5) * 0.005 * S,
          yPos + (rand() - 0.5) * 0.004 * S,
          sz * (L.brickCenterDist + L.crackPush + microOut)
        );
        brick.rotation.set(
          (rand() - 0.5) * tiltScale,
          (rand() - 0.5) * tiltScale,
          (rand() - 0.5) * tiltScale
        );
        animGroup.add(brick);
      }
    }

    for (const sx of [-1, 1]) {
      for (let i = 0; i < xCount; i++) {
        const bz = zIsFull ? (i === 0 ? -xSpan : xSpan) : (i - 1) * zSpan;
        const altMat = (c + i + (sx > 0 ? 1 : 0)) % 2 === 0 ? matBrickA : matBrickB;
        const microOut = (rand() - 0.5) * 0.008 * S;
        const tiltScale = 0.016 + L.crackLevel * 0.042;
        const brick = makeMesh(
          `brick_x_${sx > 0 ? 'l' : 'r'}_c${c}_${i}`,
          zIsFull ? brickInnerGeo : brickWideGeo,
          altMat
        );
        brick.position.set(
          sx * (L.brickCenterDist + L.crackPush + microOut),
          yPos + (rand() - 0.5) * 0.004 * S,
          bz + (rand() - 0.5) * 0.005 * S
        );
        brick.rotation.set(
          (rand() - 0.5) * tiltScale,
          Math.PI * 0.5 + (rand() - 0.5) * tiltScale,
          (rand() - 0.5) * tiltScale
        );
        animGroup.add(brick);
      }
    }
  }
  brickWideGeo.dispose();
  brickInnerGeo.dispose();

  const capGeo = makeRecessedPanel(0.78 * S, 0.068 * S, 0.78 * S, 0.095 * S, 0.032 * S, 0.012 * S, { upAxis: '+y' });
  const capMesh = markNamedPart(makeMesh('cube_top_capstone', capGeo, matBrickA));
  capMesh.position.set(0, L.cubeTopY - 0.034 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const topKeystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.034 * S, 0.28 * S, 0.010 * S, 1, 2.5));
  const topKeystone = markNamedPart(makeMesh('cube_top_keystone', topKeystoneGeo, matBrass));
  topKeystone.position.set(0, L.cubeTopY - 0.022 * S, 0);
  animGroup.add(topKeystone);
  topKeystoneGeo.dispose();

  const topGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const topGem = makeMesh('cube_top_core_gem', topGemGeo, matCore, false);
  topGem.position.set(0, L.cubeTopY - 0.004 * S, 0);
  topGem.scale.set(1.0, 0.45, 1.0);
  animGroup.add(topGem);
  topGemGeo.dispose();

  const plaquePts = [
    [-0.145 * S, 0.115 * S],
    [0.145 * S, 0.115 * S],
    [0.175 * S, 0.0],
    [0.145 * S, -0.115 * S],
    [-0.145 * S, -0.115 * S],
    [-0.175 * S, 0.0]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.032 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const frontPlaque = markNamedPart(makeMesh('cube_impact_plaque_front', plaqueGeo, matIron));
  frontPlaque.position.set(0, L.centerY, L.brickCenterDist + L.brickT * 0.5 + L.crackPush + 0.006 * S);
  animGroup.add(frontPlaque);

  const backPlaque = markNamedPart(makeMesh('cube_impact_plaque_back', plaqueGeo, matIron));
  backPlaque.position.set(0, L.centerY, -(L.brickCenterDist + L.brickT * 0.5 + L.crackPush + 0.006 * S));
  backPlaque.rotation.y = Math.PI;
  animGroup.add(backPlaque);
  plaqueGeo.dispose();

  const matImpactDecal = makeCanvasDecal('mat_impact_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.16, h * 0.22);
    ctx2d.lineTo(w * 0.84, h * 0.22);
    ctx2d.lineTo(w * 0.92, h * 0.5);
    ctx2d.lineTo(w * 0.84, h * 0.78);
    ctx2d.lineTo(w * 0.16, h * 0.78);
    ctx2d.lineTo(w * 0.08, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 12;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.26, h * 0.28);
    ctx2d.lineTo(w * 0.48, h * 0.46);
    ctx2d.lineTo(w * 0.42, h * 0.58);
    ctx2d.lineTo(w * 0.74, h * 0.74);
    ctx2d.moveTo(w * 0.70, h * 0.28);
    ctx2d.lineTo(w * 0.52, h * 0.48);
    ctx2d.lineTo(w * 0.30, h * 0.72);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.065, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    roughness: 0.32,
    metalness: 0.22,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 0.85 : 0.12,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  mountSurfaceDecal('cube_front_crack_decal', frontPlaque, matImpactDecal, [0.24 * S, 0.19 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('cube_back_crack_decal', backPlaque, matImpactDecal, [0.24 * S, 0.19 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (L.hasCornerBrackets) {
    const cornerArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.016 * S, 1, 2.55));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const cornerOff = L.halfW - 0.044 * S + L.crackPush;
    const cornerYs = [L.footH + 0.078 * S, L.cubeTopY - 0.072 * S];

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        for (const [cyIdx, cy] of cornerYs.entries()) {
          const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${cyIdx === 0 ? 'bot' : 'top'}`;
          const bracket = makeMesh(`cube_corner_bracket_${tag}`, cornerArmGeo, matIron);
          bracket.position.set(sx * cornerOff, cy, sz * cornerOff);
          animGroup.add(bracket);

          const rivZ = makeMesh(`cube_rivet_z_${tag}`, rivetGeo, matBrass);
          rivZ.position.set(sx * (cornerOff - 0.015 * S), cy, sz * (cornerOff + 0.072 * S));
          animGroup.add(rivZ);

          const rivX = makeMesh(`cube_rivet_x_${tag}`, rivetGeo, matBrass);
          rivX.position.set(sx * (cornerOff + 0.072 * S), cy, sz * (cornerOff - 0.015 * S));
          animGroup.add(rivX);
        }
      }
    }
    cornerArmGeo.dispose();
    rivetGeo.dispose();
  }

  if (L.hasDebrisCluster) {
    const shardSpecs = [
      { id: 'fl', x: 0.58 * S, z: 0.44 * S, w: 0.12 * S, h: 0.065 * S, d: 0.095 * S, ry: 0.45, mat: matBrickA },
      { id: 'fr', x: -0.56 * S, z: 0.48 * S, w: 0.095 * S, h: 0.052 * S, d: 0.085 * S, ry: -0.62, mat: matBrickB },
      { id: 'bl', x: 0.59 * S, z: -0.42 * S, w: 0.11 * S, h: 0.058 * S, d: 0.090 * S, ry: 1.12, mat: matBrickB },
      { id: 'br', x: -0.57 * S, z: -0.46 * S, w: 0.085 * S, h: 0.048 * S, d: 0.075 * S, ry: -1.35, mat: matMortar },
      { id: 'front_chip', x: 0.18 * S, z: 0.59 * S, w: 0.078 * S, h: 0.042 * S, d: 0.068 * S, ry: 0.28, mat: matBrickA }
    ];
    for (const sh of shardSpecs) {
      const shGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(sh.w, sh.h, sh.d, 0.010 * S, 1, 2.2)));
      const shMesh = makeMesh(`cube_rubble_shard_${sh.id}`, shGeo, sh.mat);
      shMesh.position.set(sh.x, sh.h * 0.5, sh.z);
      shMesh.rotation.y = sh.ry;
      animGroup.add(shMesh);
      shGeo.dispose();
    }
  }

  addSocket('top_stack', animGroup, [0, L.cubeTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('vfx_impact_front', animGroup, [0, L.centerY, L.halfW + L.crackPush + 0.032 * S], [0, 0, 0], {
    accepts: ['vfx_impact']
  });

  addAutoCollider(animGroup, {
    name: 'col_brick_cube_body',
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