// Asset: dungeon_wooden_door | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m ironbound oak dungeon doorway with articulated hinge leaf, barred peephole, and wall sconces.

export const meta = {
  id: 'dungeon_wooden_door',
  name: 'Dungeon Wooden Door',
  pack: 'dungeon_module',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'customizable_colorway'],
  sceneTags: ['dungeon', 'door', 'wooden', 'modular', 'arch', 'medieval', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular wall mating face at X = -1.0m',
    snap_right: 'Right 2.0m modular wall mating face at X = +1.0m',
    wall_mount: 'Upper header crest mount above doorway keystone'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oak_ironbound',
      options: ['oak_ironbound', 'crypt_ebony', 'mossy_keep']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.6,
      max: 3.4,
      step: 0.2
    },
    hasPeepholeGrate: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWallSconces: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Ironbound Oak Door',
      values: {
        colorway: 'oak_ironbound',
        accentColor: '',
        wallHeight: 3.0,
        hasPeepholeGrate: true,
        hasWallSconces: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Low Cellar Doorway',
      values: {
        colorway: 'oak_ironbound',
        accentColor: '',
        wallHeight: 2.6,
        hasPeepholeGrate: false,
        hasWallSconces: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Tall Open Keep Gate',
      values: {
        colorway: 'mossy_keep',
        accentColor: '',
        wallHeight: 3.4,
        hasPeepholeGrate: true,
        hasWallSconces: true,
        openAmount: 0.7,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Lit Crypt Night Door',
      values: {
        colorway: 'crypt_ebony',
        accentColor: '#00E5FF',
        wallHeight: 3.0,
        hasPeepholeGrate: false,
        hasWallSconces: true,
        openAmount: 0.4,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Ebony Guarded Door',
      values: {
        colorway: 'crypt_ebony',
        accentColor: '#FF9E2C',
        wallHeight: 3.2,
        hasPeepholeGrate: true,
        hasWallSconces: false,
        openAmount: 0.5,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'dungeon_stone_wall_2m',
    'dungeon_iron_portcullis',
    'wall_mounted_torch',
    'stylized_treasure_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    drawCivilizationMotif, registerStyleUpdater, markNamedPart,
    addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oak_ironbound', 'crypt_ebony', 'mossy_keep'], 'oak_ironbound');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
  const hasPeepholeGrate = options.hasPeepholeGrate !== undefined ? Boolean(options.hasPeepholeGrate) : true;
  const hasWallSconces = options.hasWallSconces !== undefined ? Boolean(options.hasWallSconces) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wallHeight, hasPeepholeGrate, hasWallSconces, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'modular_2m_kit',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    oak_ironbound: {
      stone: '#737B87',
      stoneTrim: '#545B66',
      wood: '#8C5B34',
      woodDark: '#5C3A1E',
      iron: '#363D47',
      brass: '#D4A24C',
      emissive: '#FF9E2C'
    },
    crypt_ebony: {
      stone: '#5B6270',
      stoneTrim: '#404652',
      wood: '#4B3930',
      woodDark: '#332620',
      iron: '#2B313B',
      brass: '#B89B62',
      emissive: '#00E5FF'
    },
    mossy_keep: {
      stone: '#667369',
      stoneTrim: '#4A564D',
      wood: '#7A5434',
      woodDark: '#4F3520',
      iron: '#353C42',
      brass: '#C99E4E',
      emissive: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.oak_ironbound;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const wallW = 2.0;
  const wallH = wallHeight;
  const wallD = 0.36;
  const corniceH = 0.20;
  const dadoH = 0.42;
  const doorW = 1.12;
  const doorH = 2.04;
  const sillH = 0.055;
  const jambW = 0.065;
  const lintelH = 0.070;
  const sidePierW = (wallW - doorW) * 0.5;
  const headerH = wallH - corniceH - doorH;
  const leafW = doorW - jambW * 2 - 0.016;
  const leafH = doorH - sillH - lintelH - 0.014;
  const leafD = 0.072;
  const hingeX = -(doorW * 0.5 - jambW - 0.008);
  const hingeY = sillH + 0.007;
  const hingeZ = wallD * 0.5 - 0.052;

  const L = strictLayout({
    wallW, wallH, wallD, corniceH, dadoH, doorW, doorH,
    sillH, jambW, lintelH, sidePierW, headerH,
    leafW, leafH, leafD, hingeX, hingeY, hingeZ,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matStone = makeMat('mat_door_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.89, metalness: 0.02, aoYRange: [0, L.wallH]
  });
  const matStoneTrim = makeMat('mat_door_stone_trim', 'stone_mineral', {
    color: pal.stoneTrim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH]
  });
  const matWood = makeMat('mat_door_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matWoodDark = makeMat('mat_door_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matIron = makeMat('mat_door_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_door_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matEmissive = makeMat('mat_door_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oak_ironbound;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_door_stone) matByName.mat_door_stone.color.set(p.stone);
    if (matByName.mat_door_stone_trim) matByName.mat_door_stone_trim.color.set(p.stoneTrim);
    if (matByName.mat_door_wood) matByName.mat_door_wood.color.set(p.wood);
    if (matByName.mat_door_wood_dark) matByName.mat_door_wood_dark.color.set(p.woodDark);
    if (matByName.mat_door_iron) matByName.mat_door_iron.color.set(p.iron);
    if (matByName.mat_door_brass) matByName.mat_door_brass.color.set(p.brass);
    if (matByName.mat_door_emissive) {
      matByName.mat_door_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_door_emissive, gHex, 0.28);
      setNightEmissive(matByName.mat_door_emissive, gHex, 1.55);
    }
  });

  const pierGeo = makeRoundedBox(L.sidePierW, L.wallH - L.corniceH, L.wallD, 0.012, {
    segments: 1, smoothness: L.smoothness, flatAxes: ['x']
  });
  const dadoGeo = makeRoundedBox(L.sidePierW - 0.012, L.dadoH, L.wallD + 0.044, 0.012, 1, 2.5);
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, L.doorH + 0.12, L.wallD + 0.056, 0.014, 2, 2.5));
  const jambGeo = makeRoundedBox(L.jambW, L.doorH - L.sillH, L.wallD - 0.05, 0.008, 1, 2.4);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

    const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
    pier.position.set(pierX, (L.wallH - L.corniceH) * 0.5, 0);
    animGroup.add(pier);

    const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matStoneTrim);
    dado.position.set(pierX - sgn * 0.006, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const pilaster = markNamedPart(makeMesh(`door_pilaster_${tag}`, pilasterGeo, matStoneTrim));
    pilaster.position.set(sgn * (L.doorW * 0.5 + 0.065), (L.doorH + 0.12) * 0.5, 0);
    animGroup.add(pilaster);

    const jamb = makeMesh(`door_wood_jamb_${tag}`, jambGeo, matWoodDark);
    jamb.position.set(sgn * (L.doorW * 0.5 - L.jambW * 0.5), L.sillH + (L.doorH - L.sillH) * 0.5, 0);
    jamb.userData.aoOccluder = false;
    animGroup.add(jamb);
  }
  pierGeo.dispose();
  dadoGeo.dispose();
  pilasterGeo.dispose();
  jambGeo.dispose();

  const headerGeo = makeRoundedBox(L.doorW, L.headerH, L.wallD, 0.010, {
    segments: 1, smoothness: L.smoothness, flatAxes: ['x']
  });
  const headerMesh = markNamedPart(makeMesh('wall_header', headerGeo, matStone));
  headerMesh.position.set(0, L.doorH + L.headerH * 0.5, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.016, {
    segments: 1, smoothness: 2.5, flatAxes: ['x']
  });
  const corniceMesh = markNamedPart(makeMesh('wall_cornice', corniceGeo, matStoneTrim));
  corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const subCorniceGeo = makeRoundedBox(L.wallW - 0.012, 0.048, L.wallD + 0.052, 0.008, 1, 2.5);
  const subCornice = makeMesh('wall_sub_cornice', subCorniceGeo, matStoneTrim);
  subCornice.position.set(0, L.wallH - L.corniceH - 0.024, 0);
  animGroup.add(subCornice);
  subCorniceGeo.dispose();

  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.008, L.sillH, L.wallD + 0.054, 0.010, 1, 2.5));
  const sillMesh = markNamedPart(makeMesh('door_threshold_sill', sillGeo, matStoneTrim));
  sillMesh.position.set(0, L.sillH * 0.5, 0);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const lintelGeo = makeRoundedBox(L.doorW - L.jambW * 2, L.lintelH, L.wallD - 0.05, 0.008, 1, 2.4);
  const lintelMesh = makeMesh('door_wood_lintel', lintelGeo, matWoodDark);
  lintelMesh.position.set(0, L.doorH - L.lintelH * 0.5, 0);
  lintelMesh.userData.aoOccluder = false;
  animGroup.add(lintelMesh);
  lintelGeo.dispose();

  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.13, 0.14], [0.13, 0.14], [0.085, -0.14], [-0.085, -0.14]],
    L.wallD + 0.092, 0.012, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 }
  ));
  const keystoneMesh = markNamedPart(makeMesh('door_arch_keystone', keystoneGeo, matStoneTrim));
  keystoneMesh.position.set(0, L.doorH + 0.075, 0);
  animGroup.add(keystoneMesh);
  keystoneGeo.dispose();

  const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.15, L.wallD + 0.068, 0.012, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const voussoir = makeMesh(`door_voussoir_${sgn > 0 ? 'l' : 'r'}`, voussoirGeo, matStoneTrim);
    voussoir.position.set(sgn * 0.28, L.doorH + 0.055, 0);
    voussoir.rotation.z = -sgn * 0.06;
    animGroup.add(voussoir);
  }
  voussoirGeo.dispose();

  const ashlarSpots = [
    [-0.78, 0.88, L.wallD * 0.5, 0.22, 0.13],
    [0.77, 1.32, L.wallD * 0.5, 0.24, 0.14],
    [-0.76, 1.98, L.wallD * 0.5, 0.21, 0.12],
    [0.78, 0.82, -L.wallD * 0.5, 0.23, 0.13],
    [-0.77, 1.44, -L.wallD * 0.5, 0.24, 0.14],
    [0.34, L.doorH + L.headerH * 0.52, -L.wallD * 0.5, 0.28, 0.13]
  ];
  for (let i = 0; i < ashlarSpots.length; i++) {
    const [ax, ay, az, aw, ah] = ashlarSpots[i];
    const ashlarGeo = makeRoundedBox(aw, ah, 0.028, 0.008, 1, 2.5);
    const ashlar = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matStoneTrim);
    ashlar.position.set(ax, ay, az);
    ashlar.rotation.z = (rand() - 0.5) * 0.03;
    animGroup.add(ashlar);
    ashlarGeo.dispose();
  }

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, L.hingeY, L.hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', {
    rot: [0, -openAmount * 1.48, 0]
  });

  const coreGeo = makeRoundedBox(L.leafW - 0.018, L.leafH - 0.018, L.leafD * 0.54, 0.006, 1, 2.4);
  const coreMesh = markNamedPart(makeMesh('door_leaf_core', coreGeo, matWoodDark));
  coreMesh.position.set(L.leafW * 0.5, L.leafH * 0.5, 0);
  doorOff.add(coreMesh);
  coreGeo.dispose();

  const plankCount = 5;
  const plankPitch = L.leafW / plankCount;
  const plankGeo = makeRoundedBox(plankPitch - 0.006, L.leafH, L.leafD, 0.010, 2, 2.35);
  let centerPlankMesh = null;
  for (let i = 0; i < plankCount; i++) {
    const px = plankPitch * (i + 0.5);
    const zJitter = (rand() - 0.5) * 0.005;
    const plank = makeMesh(`door_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
    plank.position.set(px, L.leafH * 0.5, zJitter);
    doorOff.add(plank);
    if (i === 2) centerPlankMesh = plank;
  }
  plankGeo.dispose();

  const battenGeo = makeRoundedBox(L.leafW - 0.06, 0.13, 0.036, 0.008, 1, 2.4);
  for (const [bi, by] of [[1, 0.32], [2, 1.56]]) {
    const batten = makeMesh(`door_back_batten_${bi}`, battenGeo, matWoodDark);
    batten.position.set(L.leafW * 0.5, by, -L.leafD * 0.5 - 0.012);
    doorOff.add(batten);
  }
  battenGeo.dispose();

  makeStrutBetween(
    'door_back_zbrace',
    [0.09, 0.36, -L.leafD * 0.5 - 0.014],
    [L.leafW - 0.09, 1.52, -L.leafD * 0.5 - 0.014],
    [0.036, 0.036],
    matWoodDark,
    { embed: 0.02, radialSeg: 6, parent: doorOff }
  );

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.84, 0.082, L.leafD + 0.022, 0.008, 1, 2.6));
  const strapTipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.056], [0.095, 0], [0, -0.056], [-0.025, 0]],
    L.leafD + 0.024, 0.006, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  const rHinge = 0.022;
  const hingeBarrelGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.14, 10);
  const rRivet = 0.012;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const [si, sy] of [[1, 0.32], [2, 1.62]]) {
    const strap = markNamedPart(makeMesh(`door_iron_strap_${si}`, strapGeo, matIron));
    strap.position.set(L.leafW * 0.42, sy, 0);
    doorOff.add(strap);

    const tip = makeMesh(`door_strap_tip_${si}`, strapTipGeo, matIron);
    tip.position.set(L.leafW * 0.84, sy, 0);
    doorOff.add(tip);

    const barrel = makeMesh(`door_hinge_barrel_${si}`, hingeBarrelGeo, matIron);
    barrel.position.set(0, sy, L.leafD * 0.5 + 0.006);
    doorOff.add(barrel);

    for (const [ri, rx] of [[1, 0.14], [2, 0.44], [3, 0.72]]) {
      for (const sz of [-1, 1]) {
        const rivet = makeMesh(`door_rivet_${si}_${ri}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rivet.position.set(rx, sy, sz * (L.leafD * 0.5 + 0.014));
        doorOff.add(rivet);
      }
    }
  }
  strapGeo.dispose();
  strapTipGeo.dispose();
  hingeBarrelGeo.dispose();
  rivetGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, L.leafD + 0.018, 0.008, 1, 2.6));
  for (const [ci, cx, cy] of [
    [1, 0.055, 0.055],
    [2, L.leafW - 0.055, 0.055],
    [3, 0.055, L.leafH - 0.055],
    [4, L.leafW - 0.055, L.leafH - 0.055]
  ]) {
    const corner = makeMesh(`door_corner_bracket_${ci}`, cornerGeo, matIron);
    corner.position.set(cx, cy, 0);
    doorOff.add(corner);
  }
  cornerGeo.dispose();

  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.058, 0.068], [0.058, 0.068], [0.048, -0.045], [0, -0.088], [-0.048, -0.045]],
    0.020, 0.005, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  const rRing = 0.062;
  const ringGeo = new THREE.TorusGeometry(rRing, 0.013, 8, 16);
  const bossGeo = new THREE.SphereGeometry(0.022, 10, 8);

  for (const sz of [-1, 1]) {
    const fTag = sz > 0 ? 'f' : 'b';
    const plate = markNamedPart(makeMesh(`door_handle_plate_${fTag}`, escutcheonGeo, matIron));
    plate.position.set(L.leafW * 0.80, 0.94, sz * (L.leafD * 0.5 + 0.008));
    doorOff.add(plate);

    const boss = makeMesh(`door_handle_boss_${fTag}`, bossGeo, matBrass);
    boss.position.set(L.leafW * 0.80, 0.96, sz * (L.leafD * 0.5 + 0.022));
    doorOff.add(boss);

    const ring = markNamedPart(makeMesh(`door_handle_ring_${fTag}`, ringGeo, matIron));
    ring.position.set(L.leafW * 0.80, 0.90, sz * (L.leafD * 0.5 + 0.032));
    ring.rotation.x = sz * 0.14;
    doorOff.add(ring);
  }
  escutcheonGeo.dispose();
  ringGeo.dispose();
  bossGeo.dispose();

  const lockBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.14, 0.032, 0.008, 1, 2.6));
  const lockBox = markNamedPart(makeMesh('door_lock_box', lockBoxGeo, matIron));
  lockBox.position.set(L.leafW * 0.80, 0.68, L.leafD * 0.5 + 0.012);
  doorOff.add(lockBox);
  lockBoxGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024, 0)));
  const lockGem = markNamedPart(makeMesh('door_lock_rune', lockGemGeo, matEmissive, false));
  lockGem.position.set(L.leafW * 0.80, 0.68, L.leafD * 0.5 + 0.030);
  doorOff.add(lockGem);
  lockGemGeo.dispose();

  if (centerPlankMesh) {
    const matCrest = makeCanvasDecal('mat_door_ward_crest', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
        bgColor: '#2B241E',
        primaryColor: pal.brass,
        accentColor: glowHex,
        transparentBg: false
      });
    }, {
      width: 256, height: 256, roughness: 0.34, metalness: 0.25, clipCircle: true
    });
    mountSurfaceDecal('door_front_ward_crest', centerPlankMesh, matCrest, [0.16, 0.16], {
      face: '+z',
      shape: 'circle',
      offsetUV: [0, -0.02],
      surfaceOffset: 0.0045,
      parent: doorOff
    });
  }

  if (hasPeepholeGrate) {
    const peepGeo = makeRecessedPanel(0.28, 0.24, L.leafD + 0.026, 0.038, 0.034, 0.008);
    const peepFrame = markNamedPart(makeMesh('door_peephole_frame', peepGeo, matIron));
    peepFrame.position.set(L.leafW * 0.5, 1.32, 0);
    doorOff.add(peepFrame);
    peepGeo.dispose();

    const rBar = 0.009;
    const barGeo = new THREE.CylinderGeometry(rBar, rBar, 0.19, 8);
    for (const [bi, bx] of [[1, -0.055], [2, 0], [3, 0.055]]) {
      const bar = makeMesh(`door_peephole_bar_${bi}`, barGeo, matIron);
      bar.position.set(L.leafW * 0.5 + bx, 1.32, L.leafD * 0.5 - 0.006);
      doorOff.add(bar);
    }
    barGeo.dispose();

    const crossBarGeo = new THREE.CylinderGeometry(rBar * 0.9, rBar * 0.9, 0.20, 8);
    const crossBar = makeMesh('door_peephole_crossbar', crossBarGeo, matBrass);
    crossBar.rotation.z = Math.PI * 0.5;
    crossBar.position.set(L.leafW * 0.5, 1.32, L.leafD * 0.5 + 0.002);
    doorOff.add(crossBar);
    crossBarGeo.dispose();
  }

  if (hasWallSconces) {
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.20, 0.026, 0.008, 1, 2.6));
    const cupGeo = makeLatheProfile([
      [0.0, 0.0],
      [0.028, 0.0],
      [0.044, 0.045],
      [0.058, 0.095],
      [0.048, 0.105],
      [0.0, 0.095]
    ], 12);
    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.056, 0));

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const sx = sgn * 0.78;
      const sy = 1.66;
      const sz = L.wallD * 0.5 + 0.012;

      const sPlate = markNamedPart(makeMesh(`sconce_plate_${tag}`, plateGeo, matIron));
      sPlate.position.set(sx, sy, sz);
      animGroup.add(sPlate);

      makeStrutBetween(
        `sconce_arm_${tag}`,
        [sx, sy - 0.04, sz + 0.006],
        [sx, sy + 0.06, sz + 0.135],
        [0.013, 0.011],
        matIron,
        { embed: 0.015, radialSeg: 8, parent: animGroup }
      );

      const cup = makeMesh(`sconce_cup_${tag}`, cupGeo, matBrass);
      cup.position.set(sx, sy + 0.04, sz + 0.135);
      animGroup.add(cup);

      const flame = markNamedPart(makeMesh(`sconce_flame_${tag}`, flameGeo, matEmissive, false));
      flame.position.set(sx, sy + 0.18, sz + 0.135);
      flame.scale.set(0.82, 1.35, 0.82);
      animGroup.add(flame);
    }
    plateGeo.dispose();
    cupGeo.dispose();
    flameGeo.dispose();
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('wall_mount', animGroup, [0, L.doorH + 0.34, L.wallD * 0.5 + 0.01], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_pier_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.wallW * 0.5 - L.sidePierW * 0.5, L.wallH * 0.5, 0],
    halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_pier_r',
    type: 'box',
    parentNode: animGroup,
    center: [-(L.wallW * 0.5 - L.sidePierW * 0.5), L.wallH * 0.5, 0],
    halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_header',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.doorH + (L.wallH - L.doorH) * 0.5, 0],
    halfExtents: [L.doorW * 0.5, (L.wallH - L.doorH) * 0.5, L.wallD * 0.5],
    layer: 'architecture'
  });
  addAutoCollider(doorOff, {
    name: 'col_door_leaf',
    type: 'box',
    parentNode: doorOff,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}