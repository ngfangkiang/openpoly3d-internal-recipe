// Asset: arena_iron_gate | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m modular gladiator arena stone archway with twin articulated forged-iron gate leaves,
// spearhead pickets, crest keystone decal, optional battlement trim, and flanking fire braziers.

export const meta = {
  id: 'arena_iron_gate',
  name: 'Arena Iron Gate',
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
  sceneTags: ['arena', 'gladiator', 'iron', 'gate', 'dungeon', 'modular', 'arch', 'fortress'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular wall mating face (-X)',
    snap_right: 'Right 2.0m modular wall mating face (+X)',
    top_stack: 'Top center of cornice parapet for banners, braziers, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'colosseum_travertine',
      options: ['colosseum_travertine', 'obsidian_pit', 'bloodstone_fortress']
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.6,
      max: 3.4,
      step: 0.2
    },
    barCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    topTrimStyle: {
      type: 'select',
      group: 'structure',
      default: 'iron_spikes',
      options: ['iron_spikes', 'crenellated', 'flat_cornice']
    },
    hasArenaBraziers: {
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
      label: 'Colosseum Iron Gate',
      values: {
        colorway: 'colosseum_travertine',
        wallHeight: 3.0,
        barCount: 4,
        topTrimStyle: 'iron_spikes',
        hasArenaBraziers: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Low Pit Barrier',
      values: {
        colorway: 'obsidian_pit',
        wallHeight: 2.6,
        barCount: 3,
        topTrimStyle: 'flat_cornice',
        hasArenaBraziers: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Open Fortress Gate',
      values: {
        colorway: 'bloodstone_fortress',
        wallHeight: 3.4,
        barCount: 5,
        topTrimStyle: 'crenellated',
        hasArenaBraziers: true,
        openAmount: 0.8,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Torchlit Night Pit',
      values: {
        colorway: 'obsidian_pit',
        wallHeight: 3.0,
        barCount: 4,
        topTrimStyle: 'crenellated',
        hasArenaBraziers: true,
        openAmount: 0.4,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Tall Spiked Archway',
      values: {
        colorway: 'colosseum_travertine',
        wallHeight: 3.2,
        barCount: 5,
        topTrimStyle: 'iron_spikes',
        hasArenaBraziers: false,
        openAmount: 0.5,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'arena_stone_wall_segment',
    'gladiator_weapon_rack',
    'arena_flame_brazier',
    'colosseum_banner_pillar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['colosseum_travertine', 'obsidian_pit', 'bloodstone_fortress'],
    'colosseum_travertine'
  );
  const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
  const barCount = clampInt(options.barCount, 3, 5, 4);
  const topTrimStyle = pick(options.topTrimStyle, ['iron_spikes', 'crenellated', 'flat_cornice'], 'iron_spikes');
  const hasArenaBraziers = options.hasArenaBraziers !== undefined ? Boolean(options.hasArenaBraziers) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    wallHeight,
    barCount,
    topTrimStyle,
    hasArenaBraziers,
    openAmount,
    nightMode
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
    colosseum_travertine: {
      stone: '#C6B393',
      trim: '#8F7B5E',
      iron: '#343B45',
      brass: '#D4A24C',
      flame: '#FF9E2C'
    },
    obsidian_pit: {
      stone: '#58606E',
      trim: '#3D434F',
      iron: '#2A2F38',
      brass: '#B89352',
      flame: '#00E5FF'
    },
    bloodstone_fortress: {
      stone: '#7C625D',
      trim: '#523F3C',
      iron: '#2E333B',
      brass: '#DFAA46',
      flame: '#FF4F38'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.colosseum_travertine;

  const wallW = 2.0;
  const wallH = wallHeight;
  const wallD = 0.36;
  const dadoH = 0.44;
  const corniceH = 0.22;
  const gateW = 1.24;
  const gateH = 2.02;
  const pierW = (wallW - gateW) * 0.5;
  const headerH = wallH - corniceH - gateH;
  const leafGap = 0.016;
  const hingeInset = 0.028;
  const leafW = gateW * 0.5 - hingeInset - leafGap * 0.5;
  const leafH = gateH - 0.14;
  const hingeZ = wallD * 0.5 - 0.055;
  const rBar = 0.014;
  const rHinge = 0.022;
  const rRing = 0.056;
  const rRivet = 0.011;

  const L = strictLayout({
    wallW,
    wallH,
    wallD,
    dadoH,
    corniceH,
    gateW,
    gateH,
    pierW,
    headerH,
    leafGap,
    hingeInset,
    leafW,
    leafH,
    hingeZ,
    rBar,
    rHinge,
    rRing,
    rRivet,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
  });

  const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    aoYRange: [0, L.wallH]
  });
  const matTrim = makeMat('mat_arena_trim', 'stone_mineral', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.04,
    aoYRange: [0, L.wallH]
  });
  const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_arena_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matFlame = makeMat('mat_arena_flame', 'emissive_core', {
    color: pal.flame,
    roughness: 0.14,
    metalness: 0.06,
    emissive: pal.flame,
    emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: pal.flame,
    dayEmissiveIntensity: 0.32,
    nightEmissive: pal.flame,
    nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.colosseum_travertine;
    if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
    if (matByName.mat_arena_trim) matByName.mat_arena_trim.color.set(p.trim);
    if (matByName.mat_arena_iron) matByName.mat_arena_iron.color.set(p.iron);
    if (matByName.mat_arena_brass) matByName.mat_arena_brass.color.set(p.brass);
    if (matByName.mat_arena_flame) {
      matByName.mat_arena_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_arena_flame, p.flame, 0.32);
      setNightEmissive(matByName.mat_arena_flame, p.flame, 1.55);
    }
  });

  // ---- Tier 1 & 2: Stone Piers, Dado Plinths, Pilasters & Through-Passage Sill ----
  const pierGeo = makeRoundedBox(L.pierW, L.wallH - L.corniceH, L.wallD, 0.012, {
    segments: 1,
    smoothness: L.smoothness,
    flatAxes: ['x']
  });
  const dadoGeo = makeRoundedBox(L.pierW - 0.008, L.dadoH, L.wallD + 0.056, 0.014, 1, L.smoothness);
  const pilasterGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.11, L.gateH + 0.06, L.wallD + 0.044, 0.012, 1, L.smoothness)
  );
  const capGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.15, 0.11, L.wallD + 0.072, 0.014, 1, L.smoothness)
  );

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);

    const pier = markNamedPart(makeMesh(`arena_pier_${tag}`, pierGeo, matStone));
    pier.position.set(pierX, (L.wallH - L.corniceH) * 0.5, 0);
    animGroup.add(pier);

    const dado = makeMesh(`arena_dado_${tag}`, dadoGeo, matTrim);
    dado.position.set(pierX - sgn * 0.004, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const pilaster = makeMesh(`arena_pilaster_${tag}`, pilasterGeo, matTrim);
    pilaster.position.set(sgn * (L.gateW * 0.5 + 0.055), (L.gateH + 0.06) * 0.5, 0);
    animGroup.add(pilaster);

    const capital = makeMesh(`arena_pilaster_cap_${tag}`, capGeo, matTrim);
    capital.position.set(sgn * (L.gateW * 0.5 + 0.06), L.gateH - 0.02, 0);
    animGroup.add(capital);
  }
  pierGeo.dispose();
  dadoGeo.dispose();
  pilasterGeo.dispose();
  capGeo.dispose();

  const sillGeo = makeRoundedBox(L.gateW - 0.012, 0.036, L.wallD + 0.03, 0.008, 1, L.smoothness);
  const sillMesh = markNamedPart(makeMesh('arena_threshold_sill', sillGeo, matTrim));
  sillMesh.position.set(0, 0.018, 0);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  // ---- Tier 3: Arch Header, Soffit Lintel, Keystone, Cornice & Ashlar Relief ----
  const headerGeo = makeRoundedBox(L.gateW - 0.004, L.headerH, L.wallD, 0.010, {
    segments: 1,
    smoothness: L.smoothness,
    flatAxes: ['x']
  });
  const headerMesh = markNamedPart(makeMesh('arena_arch_header', headerGeo, matStone));
  headerMesh.position.set(0, L.gateH + L.headerH * 0.5, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const lintelGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.gateW + 0.06, 0.10, L.wallD + 0.056, 0.012, 1, L.smoothness)
  );
  const lintelMesh = markNamedPart(makeMesh('arena_arch_lintel', lintelGeo, matTrim));
  lintelMesh.position.set(0, L.gateH + 0.03, 0);
  animGroup.add(lintelMesh);
  lintelGeo.dispose();

  const keystoneGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(
      [[-0.14, 0.15], [0.14, 0.15], [0.095, -0.15], [-0.095, -0.15]],
      L.wallD + 0.092,
      0.012,
      { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 }
    )
  );
  const keystoneMesh = markNamedPart(makeMesh('arena_arch_keystone', keystoneGeo, matTrim));
  keystoneMesh.position.set(0, L.gateH + 0.09, 0);
  animGroup.add(keystoneMesh);
  keystoneGeo.dispose();

  const voussoirGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.11, 0.13, L.wallD + 0.072, 0.010, 1, L.smoothness)
  );
  for (const sgn of [-1, 1]) {
    const vBlock = makeMesh(`arena_voussoir_${sgn < 0 ? 'l' : 'r'}`, voussoirGeo, matTrim);
    vBlock.position.set(sgn * 0.34, L.gateH + 0.05, 0);
    animGroup.add(vBlock);
  }
  voussoirGeo.dispose();

  const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.016, {
    segments: 1,
    smoothness: L.smoothness,
    flatAxes: ['x']
  });
  const corniceMesh = markNamedPart(makeMesh('arena_wall_cornice', corniceGeo, matTrim));
  corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  // Front & back chiseled ashlar relief blocks (strictly inboard of |x| <= 0.86)
  const ashlarGeo = makeRoundedBox(0.20, 0.13, 0.022, 0.008, 1, 2.5);
  const ashlarCoords = [
    [-0.81, 0.86, L.wallD * 0.5 + 0.006],
    [0.81, 1.24, L.wallD * 0.5 + 0.006],
    [-0.81, 1.56, -L.wallD * 0.5 - 0.006],
    [0.81, 0.92, -L.wallD * 0.5 - 0.006],
    [-0.44, L.gateH + L.headerH * 0.62, -L.wallD * 0.5 - 0.006],
    [0.44, L.gateH + L.headerH * 0.62, -L.wallD * 0.5 - 0.006]
  ];
  for (let i = 0; i < ashlarCoords.length; i++) {
    const a = makeMesh(`arena_ashlar_${i + 1}`, ashlarGeo, matTrim);
    a.position.set(ashlarCoords[i][0], ashlarCoords[i][1], ashlarCoords[i][2]);
    animGroup.add(a);
  }
  ashlarGeo.dispose();

  // Gladiator Arena Crest Decal on Keystone Front Face
  const matCrestDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B241E';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();

    // Crossed gladius blades emblem
    ctx2d.strokeStyle = '#E8EEF5';
    ctx2d.lineWidth = 10;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.28);
    ctx2d.lineTo(w * 0.72, h * 0.72);
    ctx2d.moveTo(w * 0.72, h * 0.28);
    ctx2d.lineTo(w * 0.28, h * 0.72);
    ctx2d.stroke();

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARENA', w * 0.5, h * 0.86, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.28 });

  mountSurfaceDecal('arena_keystone_crest', keystoneMesh, matCrestDecal, [0.16, 0.16], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // ---- Top Trim Style (Structure Knob: iron_spikes | crenellated | flat_cornice) ----
  const topY = L.wallH;
  if (topTrimStyle === 'iron_spikes') {
    const railTop = makeMesh(
      'arena_top_spike_rail',
      bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.044, 0.08, 0.008, 1, 2.6)),
      matIron
    );
    railTop.position.set(0, topY + 0.016, 0);
    animGroup.add(railTop);

    const spikeShaftGeo = new THREE.CylinderGeometry(0.014, 0.018, 0.16, 6);
    const spikeTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.028, 0.12, 4)));
    for (let i = 0; i < 7; i++) {
      const sx = -0.84 + i * 0.28;
      const shaft = makeMesh(`arena_top_spike_shaft_${i + 1}`, spikeShaftGeo, matIron);
      shaft.position.set(sx, topY + 0.09, 0);
      const tip = makeMesh(`arena_top_spike_tip_${i + 1}`, spikeTipGeo, matBrass);
      tip.position.set(sx, topY + 0.21, 0);
      animGroup.add(shaft, tip);
    }
    spikeShaftGeo.dispose();
    spikeTipGeo.dispose();
  } else if (topTrimStyle === 'crenellated') {
    const merlonGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.44, 0.26, L.wallD + 0.036, 0.014, 1, L.smoothness)
    );
    for (const [mi, mx] of [[1, -0.74], [2, 0.0], [3, 0.74]]) {
      const merlon = makeMesh(`arena_merlon_${mi}`, merlonGeo, matStone);
      merlon.position.set(mx, topY + 0.12, 0);
      animGroup.add(merlon);
    }
    merlonGeo.dispose();
  } else {
    const copingGeo = makeRoundedBox(1.94, 0.056, L.wallD + 0.024, 0.010, 1, L.smoothness);
    const coping = makeMesh('arena_top_coping', copingGeo, matStone);
    coping.position.set(0, topY + 0.022, 0);
    animGroup.add(coping);
    copingGeo.dispose();
  }

  // ---- Twin Articulated Forged-Iron Gate Leaves (door_l_pivot, door_r_pivot) ----
  const stileW = 0.052;
  const stileD = 0.054;
  const railH = 0.062;
  const railD = 0.044;
  const kickH = 0.26;
  const kickD = 0.032;
  const barTopY = L.leafH;
  const spearLen = 0.11;

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.leafH, stileD, 0.008, 1, 2.8));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - stileW * 1.6, railH, railD, 0.008, 1, 2.8));
  const kickGeo = makeRoundedBox(L.leafW - stileW * 1.6, kickH, kickD, 0.006, 1, 2.6);
  const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, L.leafH - kickH + 0.04, 8);
  const spearGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.024, spearLen, 4)));
  const hingeBarrelGeo = makeLatheProfile(
    [[0, -0.055], [L.rHinge, -0.055], [L.rHinge * 1.15, -0.032], [L.rHinge, 0], [L.rHinge * 1.15, 0.032], [L.rHinge, 0.055], [0, 0.055]],
    10
  );
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.011, 8, 14);
  const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.12, 0.018, 0.006, 1, 2.6));
  const latchRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022, 0)));

  const doorHosts = {};
  for (const side of ['l', 'r']) {
    const isLeft = side === 'l';
    const dir = isLeft ? 1 : -1;
    const pivotX = isLeft ? -L.gateW * 0.5 + L.hingeInset : L.gateW * 0.5 - L.hingeInset;
    const maxAngle = 1.45;
    const previewRotY = isLeft ? -openAmount * maxAngle : openAmount * maxAngle;

    const doorPivot = markNamedPart(
      mountPivotAtLocal(`door_${side}_pivot`, animGroup, [pivotX, 0, L.hingeZ], {
        role: 'door_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: isLeft ? { y: [-95, 0] } : { y: [0, 95] },
        defaultOpenRatio: openAmount
      })
    );
    const doorOff = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, { rot: [0, previewRotY, 0] });
    doorHosts[side] = doorOff;

    const leafCenterX = dir * (L.leafW * 0.5);
    const leafCenterY = 0.045 + L.leafH * 0.5;

    // Outer hinge stile & inner meeting stile
    const outerStile = markNamedPart(makeMesh(`gate_stile_outer_${side}`, stileGeo, matIron));
    outerStile.position.set(dir * (stileW * 0.5), leafCenterY, 0);
    doorOff.add(outerStile);

    const innerStile = makeMesh(`gate_stile_inner_${side}`, stileGeo, matIron);
    innerStile.position.set(dir * (L.leafW - stileW * 0.5), leafCenterY, 0);
    doorOff.add(innerStile);

    // Bottom kick-plate + 3 horizontal forged iron rails
    const kickPlate = makeMesh(`gate_kickplate_${side}`, kickGeo, matIron);
    kickPlate.position.set(leafCenterX, 0.045 + kickH * 0.5, 0);
    doorOff.add(kickPlate);

    for (const [ri, ry] of [[1, 0.045 + kickH], [2, 0.045 + L.leafH * 0.52], [3, 0.045 + L.leafH - railH * 0.5]]) {
      const rail = makeMesh(`gate_rail_${side}_${ri}`, railGeo, matIron);
      rail.position.set(leafCenterX, ry, 0);
      doorOff.add(rail);
    }

    // Rivets along mid rail on both +Z and -Z faces
    for (const rz of [-1, 1]) {
      for (const rFrac of [0.22, 0.50, 0.78]) {
        const rv = makeMesh(`gate_rivet_${side}_${rz > 0 ? 'f' : 'b'}_${Math.round(rFrac * 100)}`, rivetGeo, matBrass);
        rv.position.set(dir * (L.leafW * rFrac), 0.045 + L.leafH * 0.52, rz * (railD * 0.5 + 0.004));
        doorOff.add(rv);
      }
    }

    // Vertical iron bars + spearhead finials (controlled by barCount structure knob)
    const innerSpan = L.leafW - stileW * 2.0;
    for (let bi = 0; bi < barCount; bi++) {
      const frac = (bi + 1) / (barCount + 1);
      const bx = dir * (stileW + innerSpan * frac);

      const bar = makeMesh(`gate_bar_${side}_${bi + 1}`, barGeo, matIron);
      bar.position.set(bx, 0.045 + kickH + (L.leafH - kickH) * 0.5, 0);
      doorOff.add(bar);

      const spear = makeMesh(`gate_spear_${side}_${bi + 1}`, spearGeo, matBrass);
      spear.position.set(bx, 0.045 + barTopY + spearLen * 0.42, 0);
      doorOff.add(spear);
    }

    // Heavy hinge knuckles embedded into pilaster + stile
    for (const [hi, hy] of [[1, 0.36], [2, L.leafH - 0.22]]) {
      const hingeBarrel = makeMesh(`gate_hinge_${side}_${hi}`, hingeBarrelGeo, matBrass);
      hingeBarrel.position.set(0, hy, 0);
      doorOff.add(hingeBarrel);

      makeStrutBetween(
        `gate_hinge_pin_${side}_${hi}`,
        [isLeft ? -L.gateW * 0.5 - 0.04 : L.gateW * 0.5 + 0.04, hy, L.hingeZ],
        [pivotX, hy, L.hingeZ],
        0.015,
        matIron,
        { embed: 0.02, parent: animGroup }
      );
    }

    // Twin front/back pull rings + escutcheon plates near center meeting stile
    const handleX = dir * (L.leafW - stileW * 1.1);
    const handleY = 0.045 + L.leafH * 0.52;
    for (const fz of [-1, 1]) {
      const plate = makeMesh(`gate_handle_plate_${side}_${fz > 0 ? 'f' : 'b'}`, escutcheonGeo, matBrass);
      plate.position.set(handleX, handleY, fz * (stileD * 0.5 + 0.008));
      doorOff.add(plate);

      const ring = makeMesh(`gate_handle_ring_${side}_${fz > 0 ? 'f' : 'b'}`, ringGeo, matBrass);
      ring.position.set(handleX, handleY - 0.045, fz * (stileD * 0.5 + 0.024));
      doorOff.add(ring);
    }

    // Center lock housing + glowing rune affordance on left leaf meeting stile
    if (isLeft) {
      const lockBox = makeMesh(
        'gate_center_lock_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.14, 0.078, 0.010, 1, 2.8)),
        matBrass
      );
      lockBox.position.set(L.leafW - 0.01, handleY, 0);
      doorOff.add(lockBox);

      const lockRune = makeMesh('gate_lock_rune', latchRuneGeo, matFlame, false);
      lockRune.position.set(L.leafW - 0.01, handleY, 0.044);
      doorOff.add(lockRune);
    }
  }

  stileGeo.dispose();
  railGeo.dispose();
  kickGeo.dispose();
  barGeo.dispose();
  spearGeo.dispose();
  hingeBarrelGeo.dispose();
  rivetGeo.dispose();
  ringGeo.dispose();
  escutcheonGeo.dispose();
  latchRuneGeo.dispose();

  // ---- Optional Flanking Arena Fire Braziers (Structure Knob: hasArenaBraziers) ----
  if (hasArenaBraziers) {
    const bowlGeo = makeLatheProfile(
      [
        [0, 0],
        [0.045, 0.012],
        [0.088, 0.065],
        [0.105, 0.125],
        [0.085, 0.125],
        [0.068, 0.072],
        [0, 0.048]
      ],
      10
    );
    const wallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.24, 0.026, 0.008, 1, 2.6));
    const flameCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.062, 0));
    const flameTipGeo = makeFaceted(new THREE.ConeGeometry(0.036, 0.095, 5));

    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      const bx = sgn * 0.81;
      const by = 1.72;
      const bz = L.wallD * 0.5 + 0.14;

      const backPlate = makeMesh(`brazier_plate_${tag}`, wallPlateGeo, matIron);
      backPlate.position.set(bx, by - 0.06, L.wallD * 0.5 + 0.008);
      animGroup.add(backPlate);

      makeStrutBetween(
        `brazier_arm_upper_${tag}`,
        [bx, by - 0.02, L.wallD * 0.5],
        [bx, by + 0.02, bz],
        0.015,
        matIron,
        { embed: 0.018, parent: animGroup }
      );
      makeStrutBetween(
        `brazier_arm_brace_${tag}`,
        [bx, by - 0.16, L.wallD * 0.5],
        [bx, by + 0.01, bz - 0.02],
        0.013,
        matBrass,
        { embed: 0.018, parent: animGroup }
      );

      const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
      bowl.position.set(bx, by, bz);
      animGroup.add(bowl);

      const flameCore = makeMesh(`brazier_flame_core_${tag}`, flameCoreGeo, matFlame, false);
      flameCore.position.set(bx, by + 0.13, bz);
      animGroup.add(flameCore);

      const flameTip = makeMesh(`brazier_flame_tip_${tag}`, flameTipGeo, matFlame, false);
      flameTip.position.set(bx, by + 0.21, bz);
      animGroup.add(flameTip);
    }
    bowlGeo.dispose();
    wallPlateGeo.dispose();
    flameCoreGeo.dispose();
    flameTipGeo.dispose();
  }

  // ---- Standard Modular Sockets & Passable Gate Colliders ----
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('top_stack', animGroup, [0, L.wallH + 0.05, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  // 5 analytical colliders: left pier, right pier, arch header, and both dynamic gate leaves
  addCollider({
    name: 'col_pier_l',
    type: 'box',
    parentNode: animGroup,
    center: [-(L.wallW * 0.5 - L.pierW * 0.5), L.wallH * 0.5, 0],
    halfExtents: [L.pierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.02],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_pier_r',
    type: 'box',
    parentNode: animGroup,
    center: [L.wallW * 0.5 - L.pierW * 0.5, L.wallH * 0.5, 0],
    halfExtents: [L.pierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.02],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_arch_header',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.gateH + (L.wallH - L.gateH) * 0.5, 0],
    halfExtents: [L.gateW * 0.5, (L.wallH - L.gateH) * 0.5, L.wallD * 0.5 + 0.02],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_door_l',
    type: 'box',
    parentNode: doorHosts.l,
    center: [L.leafW * 0.5, 0.045 + L.leafH * 0.5, 0],
    halfExtents: [L.leafW * 0.5, L.leafH * 0.5, 0.04],
    layer: 'mechanism'
  });
  addCollider({
    name: 'col_door_r',
    type: 'box',
    parentNode: doorHosts.r,
    center: [-L.leafW * 0.5, 0.045 + L.leafH * 0.5, 0],
    halfExtents: [L.leafW * 0.5, L.leafH * 0.5, 0.04],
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