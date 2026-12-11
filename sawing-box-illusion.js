// Asset: sawing_box_illusion | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Grand stage magician's wheeled sawing-in-half illusion table with split sliding cabinets,
// vaulted hinged lids, neck & twin ankle stocks, theatrical marquee decals, stage bulbs, and giant handsaw.

export const meta = {
  id: 'sawing_box_illusion',
  name: 'Sawing Box Illusion',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'sliding_mechanism', 'customizable_colorway'],
  sceneTags: ['magic', 'stage', 'illusion', 'sawing_box', 'circus', 'theater', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside head-side cabinet cavity for stage props or arcane relics',
    slot_1: 'Inside foot-side cabinet cavity for secondary illusion props',
    top_stack: 'Top center of head-side vaulted lid for magician hat, wand, or doves'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'velvet_crimson',
      options: ['velvet_crimson', 'midnight_arcane', 'gilded_ivory']
    },
    boxLength: {
      type: 'number',
      group: 'proportion',
      default: 1.64,
      min: 1.36,
      max: 1.96,
      step: 0.06
    },
    hasStageSaw: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    splitAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Grand Crimson Stage Box',
      values: { colorway: 'velvet_crimson', boxLength: 1.64, hasStageSaw: true, splitAmount: 0.0, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Parlor Illusion Box',
      values: { colorway: 'gilded_ivory', boxLength: 1.36, hasStageSaw: false, splitAmount: 0.0, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Finale Split Showcase',
      values: { colorway: 'velvet_crimson', boxLength: 1.96, hasStageSaw: true, splitAmount: 0.8, openAmount: 0.5, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Midnight Arcane Spotlight',
      values: { colorway: 'midnight_arcane', boxLength: 1.70, hasStageSaw: true, splitAmount: 0.6, openAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Ivory Reveal (No Saw)',
      values: { colorway: 'gilded_ivory', boxLength: 1.54, hasStageSaw: false, splitAmount: 1.0, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'magician_top_hat_stand',
    'velvet_stage_curtain_arch',
    'floating_levitation_table',
    'arcane_trick_hat_prop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['velvet_crimson', 'midnight_arcane', 'gilded_ivory'], 'velvet_crimson');
  const boxLength = clamp(options.boxLength, 1.36, 1.96, 1.64);
  const hasStageSaw = options.hasStageSaw !== undefined ? Boolean(options.hasStageSaw) : true;
  const splitAmount = clamp(options.splitAmount, 0.0, 1.0, 0.0);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, boxLength, hasStageSaw, splitAmount, openAmount, nightMode, scale: scaleVal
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
    velvet_crimson: {
      lacquer: '#9E2434',
      tableWood: '#4A2B1D',
      velvet: '#5C1222',
      brass: '#D8A648',
      steel: '#BCC8D4',
      darkIron: '#2F3640',
      bulb: '#FFB84D',
      decalBg: '#6E1624',
      decalInk: '#F4C96B'
    },
    midnight_arcane: {
      lacquer: '#233368',
      tableWood: '#222738',
      velvet: '#171E42',
      brass: '#D4B26A',
      steel: '#C2CEDB',
      darkIron: '#252B36',
      bulb: '#00E5FF',
      decalBg: '#16214A',
      decalInk: '#7EE8FA'
    },
    gilded_ivory: {
      lacquer: '#E6DCC8',
      tableWood: '#6B442A',
      velvet: '#7D2234',
      brass: '#DFB04C',
      steel: '#C4CFD9',
      darkIron: '#3A3E46',
      bulb: '#FFAA3B',
      decalBg: '#4A2E20',
      decalInk: '#F7D07A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.velvet_crimson;

  const S = scaleVal;
  const rCaster = 0.052 * S;
  const casterTotalH = 0.118 * S;
  const legH = 0.56 * S;
  const tableThick = 0.068 * S;
  const tableBotY = casterTotalH + legH;
  const tableTopY = tableBotY + tableThick;
  const kerfHalf = 0.014 * S;
  const halfBoxW = (boxLength * S - kerfHalf * 2) * 0.5;
  const maxSplitSlide = 0.22 * S;
  const tableW = boxLength * S + maxSplitSlide * 2 + 0.18 * S;
  const tableD = 0.74 * S;
  const boxD = 0.58 * S;
  const boxH = 0.36 * S;
  const lidH = 0.105 * S;
  const archH = 0.088 * S;
  const railH = 0.018 * S;
  const boxBaseY = tableTopY + railH;
  const lidHingeY = boxH;
  const lidHingeZ = -boxD * 0.5;
  const legSpanX = tableW * 0.5 - 0.14 * S;
  const legSpanZ = tableD * 0.5 - 0.11 * S;
  const rBulb = 0.016 * S;
  const rHandle = 0.044 * S;
  const rNeckCut = 0.072 * S;
  const rAnkleCut = 0.044 * S;

  const L = strictLayout({
    S,
    rCaster,
    casterTotalH,
    legH,
    tableThick,
    tableBotY,
    tableTopY,
    kerfHalf,
    halfBoxW,
    maxSplitSlide,
    tableW,
    tableD,
    boxD,
    boxH,
    lidH,
    archH,
    railH,
    boxBaseY,
    lidHingeY,
    lidHingeZ,
    legSpanX,
    legSpanZ,
    rBulb,
    rHandle,
    rNeckCut,
    rAnkleCut,
    smooth: clamp(roleProfile.smoothness, 2.2, 2.55, 2.35)
  });

  const matLacquer = makeMat('mat_box_lacquer', 'primary_surface', {
    color: pal.lacquer,
    roughness: 0.44,
    metalness: 0.06,
    surfaceFinish: 'satin',
    aoMode: 'warm'
  });
  const matTableWood = makeMat('mat_table_wood', 'wood_natural', {
    color: pal.tableWood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matVelvet = makeMat('mat_box_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_stage_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_saw_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_caster_iron', 'secondary_trim', {
    color: pal.darkIron,
    roughness: 0.56,
    metalness: 0.28,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBulb = makeMat('mat_stage_bulb', 'emissive_core', {
    color: pal.bulb,
    roughness: 0.14,
    metalness: 0.10,
    emissive: pal.bulb,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.bulb,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.bulb,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.velvet_crimson;
    if (matByName.mat_box_lacquer) matByName.mat_box_lacquer.color.set(p.lacquer);
    if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.tableWood);
    if (matByName.mat_box_velvet) matByName.mat_box_velvet.color.set(p.velvet);
    if (matByName.mat_stage_brass) matByName.mat_stage_brass.color.set(p.brass);
    if (matByName.mat_saw_steel) matByName.mat_saw_steel.color.set(p.steel);
    if (matByName.mat_caster_iron) matByName.mat_caster_iron.color.set(p.darkIron);
    if (matByName.mat_stage_bulb) {
      matByName.mat_stage_bulb.color.set(p.bulb);
      setDayEmissive(matByName.mat_stage_bulb, p.bulb, 0.22);
      setNightEmissive(matByName.mat_stage_bulb, p.bulb, 1.45);
    }
  });

  // ---- 1. Wheeled Stage Trestle Table ----
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.tableThick, L.tableD, 0.018 * S, 2, L.smooth));
  const deckMesh = markNamedPart(makeMesh('stage_table_deck', deckGeo, matTableWood));
  deckMesh.position.set(0, L.tableBotY + L.tableThick * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const apronH = 0.095 * S;
  const apronThick = 0.028 * S;
  const apronLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - 0.14 * S, apronH, apronThick, 0.008 * S, 1, 2.5));
  const apronSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(apronThick, apronH, L.tableD - 0.14 * S, 0.008 * S, 1, 2.5));
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const apron = makeMesh(`table_apron_${tag}`, apronLongGeo, matLacquer);
    apron.position.set(0, L.tableBotY - apronH * 0.44, sz * (L.tableD * 0.5 - 0.068 * S));
    animGroup.add(apron);
  }
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const apron = makeMesh(`table_apron_${tag}`, apronSideGeo, matLacquer);
    apron.position.set(sx * (L.tableW * 0.5 - 0.068 * S), L.tableBotY - apronH * 0.44, 0);
    animGroup.add(apron);
  }
  apronLongGeo.dispose();
  apronSideGeo.dispose();

  // Brass edge trim strips along table perimeter + sliding guide rails on tabletop
  const trimLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW + 0.014 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - 0.14 * S, L.railH, 0.036 * S, 0.005 * S, 1, 2.6));
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const trim = makeMesh(`table_brass_trim_${tag}`, trimLongGeo, matBrass);
    trim.position.set(0, L.tableBotY + L.tableThick * 0.5, sz * (L.tableD * 0.5 + 0.003 * S));
    animGroup.add(trim);

    const rail = makeMesh(`table_slide_rail_${tag}`, railGeo, matBrass);
    rail.position.set(0, L.tableTopY + L.railH * 0.5 - 0.003 * S, sz * (L.boxD * 0.36));
    animGroup.add(rail);
  }
  trimLongGeo.dispose();
  railGeo.dispose();

  // Stage footlight bulbs along front & rear aprons
  const bulbSocketGeo = new THREE.CylinderGeometry(L.rBulb * 1.15, L.rBulb * 1.25, 0.016 * S, 10);
  const bulbGeo = new THREE.SphereGeometry(L.rBulb, 10, 8);
  const bulbCount = 5;
  for (const [faceTag, sz] of [['front', 1], ['back', -1]]) {
    for (let bi = 0; bi < bulbCount; bi++) {
      const u = (bi / (bulbCount - 1)) - 0.5;
      const bx = u * (L.tableW - 0.48 * S);
      const by = L.tableBotY - apronH * 0.46;
      const bz = sz * (L.tableD * 0.5 - 0.052 * S);
      const bSock = makeMesh(`stage_bulb_sock_${faceTag}_${bi}`, bulbSocketGeo, matBrass);
      bSock.rotation.x = Math.PI * 0.5;
      bSock.position.set(bx, by, bz);
      animGroup.add(bSock);

      const bulb = makeMesh(`stage_bulb_${faceTag}_${bi}`, bulbGeo, matBulb, false);
      bulb.position.set(bx, by, bz + sz * 0.014 * S);
      animGroup.add(bulb);
    }
  }
  bulbSocketGeo.dispose();
  bulbGeo.dispose();

  // Turned stage legs + swivel caster assemblies
  const legGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.044 * S, 0.04 * S],
    [0.030 * S, 0.12 * S],
    [0.048 * S, 0.24 * S],
    [0.036 * S, 0.38 * S],
    [0.052 * S, 0.48 * S],
    [0.046 * S, L.legH + 0.016 * S],
    [0, L.legH + 0.016 * S]
  ], 14);
  const wheelGeo = makeLatheProfile([
    [0, -0.020 * S],
    [L.rCaster * 0.82, -0.020 * S],
    [L.rCaster, -0.012 * S],
    [L.rCaster, 0.012 * S],
    [L.rCaster * 0.82, 0.020 * S],
    [0, 0.020 * S]
  ], 14);
  const casterPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.088 * S, 0.005 * S, 1, 2.8));
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const legCollarGeo = new THREE.CylinderGeometry(0.046 * S, 0.048 * S, 0.032 * S, 12);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lx = sx * L.legSpanX;
      const lz = sz * L.legSpanZ;
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;

      const leg = makeMesh(`table_leg_${tag}`, legGeo, matTableWood);
      leg.position.set(lx, L.casterTotalH - 0.008 * S, lz);
      animGroup.add(leg);

      const collar = makeMesh(`table_leg_collar_${tag}`, legCollarGeo, matBrass);
      collar.position.set(lx, L.casterTotalH + 0.24 * S, lz);
      animGroup.add(collar);

      const plate = makeMesh(`caster_plate_${tag}`, casterPlateGeo, matBrass);
      plate.position.set(lx, L.casterTotalH - 0.009 * S, lz);
      animGroup.add(plate);

      const fork = makeMesh(`caster_fork_${tag}`, forkGeo, matBrass);
      fork.position.set(lx, L.rCaster + 0.026 * S, lz);
      animGroup.add(fork);

      const wheel = makeMesh(`caster_wheel_${tag}`, wheelGeo, matIron);
      wheel.rotation.x = Math.PI * 0.5;
      wheel.position.set(lx, L.rCaster, lz);
      animGroup.add(wheel);
    }
  }
  legGeo.dispose();
  wheelGeo.dispose();
  casterPlateGeo.dispose();
  forkGeo.dispose();
  legCollarGeo.dispose();

  // Lower H-stretcher braces connecting the four legs
  const stretcherY = L.casterTotalH + 0.16 * S;
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    makeStrutBetween(`table_stretcher_side_${tag}`, [sx * L.legSpanX, stretcherY, -L.legSpanZ], [sx * L.legSpanX, stretcherY, L.legSpanZ], 0.022 * S, matTableWood, { embed: 0.02 * S, parent: animGroup });
  }
  makeStrutBetween('table_stretcher_center', [-L.legSpanX, stretcherY, 0], [L.legSpanX, stretcherY, 0], 0.024 * S, matTableWood, { embed: 0.02 * S, parent: animGroup });
  const centerRosette = makeMesh('stretcher_brass_rosette', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.072 * S, 0.012 * S, 1, 2.6)), matBrass);
  centerRosette.position.set(0, stretcherY, 0);
  animGroup.add(centerRosette);

  // ---- 2. Theatrical Marquee Decal Generator (Front & Back Panels) ----
  const matMarqueeDecal = makeCanvasDecal('mat_illusion_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    // Sunburst rays from center
    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.5);
    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.globalAlpha = 0.28;
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(Math.cos(ang) * 26, Math.sin(ang) * 26);
      ctx2d.lineTo(Math.cos(ang) * 140, Math.sin(ang) * 90);
      ctx2d.stroke();
    }
    ctx2d.restore();

    // Central golden diamond & crescent moon motif
    ctx2d.fillStyle = pal.decalInk;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 32);
    ctx2d.lineTo(w * 0.5 + 34, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 32);
    ctx2d.lineTo(w * 0.5 - 34, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GRAND ILLUSION', w * 0.5, h * 0.5, w - 64);

    // Corner stars
    for (const [sx, sy] of [[42, 42], [w - 42, 42], [42, h - 42], [w - 42, h - 42]]) {
      ctx2d.beginPath();
      ctx2d.arc(sx, sy, 8, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 384, height: 160, roughness: 0.36, metalness: 0.24 });

  // ---- 3. Split Illusion Cabinet Halves (Head Box -X & Foot Box +X) ----
  const halfBaseGeo = makeRecessedPanel(L.halfBoxW, L.boxH, L.boxD, 0.046 * S, L.boxH * 0.76, 0.014 * S, { upAxis: '+y' });
  const cushionGeo = makeRoundedBox(L.halfBoxW - 0.11 * S, 0.068 * S, L.boxD - 0.11 * S, 0.022 * S, 2, 2.2);
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.boxH + 0.012 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const lidGeo = makeVaultedChestBox(L.halfBoxW, L.halfBoxW * 1.01, L.lidH, L.boxD, L.boxD * 1.01, L.archH, {
    hollow: true,
    wallThickness: 0.032 * S
  });
  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.056 * S, 0.060 * S, L.lidH + 0.014 * S, L.boxD + 0.022 * S, L.boxD + 0.024 * S, L.archH + 0.012 * S, {
    hollow: true,
    wallThickness: 0.022 * S
  }));
  const dividerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.boxH + L.lidH + 0.05 * S, L.boxD - 0.06 * S, 0.004 * S, 1, 2.8));
  const dividerGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.034 * S, 0.18 * S, 0.008 * S, 1, 2.6));
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.088 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const starCrestGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const handleRingGeo = new THREE.TorusGeometry(L.rHandle, 0.010 * S, 8, 14);
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.054 * S, 0.016 * S, 0.006 * S, 1, 2.8));

  const buildCabinetHalf = (side) => {
    const isFoot = side === 'l';
    const dirX = isFoot ? 1 : -1;
    const pivotName = isFoot ? 'half_l_pivot' : 'half_r_pivot';
    const lidPivotName = isFoot ? 'lid_foot_pivot' : 'lid_pivot';
    const restCenterX = dirX * (L.kerfHalf + L.halfBoxW * 0.5);

    const halfPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [restCenterX, L.boxBaseY, 0], {
      role: 'cabinet_slide',
      kind: 'prismatic_slide',
      axes: ['x'],
      limitsMeters: { x: isFoot ? [0, L.maxSplitSlide] : [-L.maxSplitSlide, 0] },
      defaultOpenRatio: splitAmount
    }));
    const halfOffset = makeOffsetGroup(halfPivot, `${pivotName}_offset`, [0, 0, 0], [dirX * splitAmount * L.maxSplitSlide, 0, 0]);

    const boxMesh = markNamedPart(makeMesh(`cabinet_base_${side}`, halfBaseGeo, matLacquer));
    boxMesh.position.set(0, L.boxH * 0.5, 0);
    halfOffset.add(boxMesh);

    const cushion = makeMesh(`cabinet_velvet_pad_${side}`, cushionGeo, matVelvet);
    cushion.position.set(0, 0.082 * S, 0);
    halfOffset.add(cushion);

    // Corner brass posts + domed rivets
    for (const cx of [-1, 1]) {
      for (const cz of [-1, 1]) {
        const post = makeMesh(`cabinet_post_${side}_${cx > 0 ? 'p' : 'n'}_${cz > 0 ? 'f' : 'b'}`, cornerPostGeo, matBrass);
        post.position.set(cx * (L.halfBoxW * 0.5 - 0.012 * S), L.boxH * 0.5, cz * (L.boxD * 0.5 - 0.012 * S));
        halfOffset.add(post);

        const riv = makeMesh(`cabinet_rivet_${side}_${cx > 0 ? 'p' : 'n'}_${cz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(cx * (L.halfBoxW * 0.5 - 0.010 * S), L.boxH * 0.82, cz * (L.boxD * 0.5 + 0.011 * S));
        halfOffset.add(riv);
      }
    }

    // Marquee decals on both +Z (front) and -Z (back) faces
    const decalW = Math.min(L.halfBoxW * 0.68, 0.50 * S);
    const decalH = L.boxH * 0.56;
    mountSurfaceDecal(`marquee_front_${side}`, boxMesh, matMarqueeDecal, [decalW, decalH], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: halfOffset
    });
    mountSurfaceDecal(`marquee_back_${side}`, boxMesh, matMarqueeDecal, [decalW, decalH], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: halfOffset
    });

    // Brass carry handles near outer ends on front & back
    const handleX = dirX * (L.halfBoxW * 0.5 - 0.095 * S);
    for (const [ftag, cz] of [['f', 1], ['b', -1]]) {
      const hMount = makeMesh(`cabinet_handle_mount_${side}_${ftag}`, handleMountGeo, matBrass);
      hMount.position.set(handleX, L.boxH * 0.52, cz * (L.boxD * 0.5 + 0.006 * S));
      halfOffset.add(hMount);

      const hRing = makeMesh(`cabinet_handle_ring_${side}_${ftag}`, handleRingGeo, matBrass);
      hRing.position.set(handleX, L.boxH * 0.44, cz * (L.boxD * 0.5 + 0.018 * S));
      halfOffset.add(hRing);
    }

    // Inner dividing steel plate at the saw kerf face
    const innerEdgeX = -dirX * (L.halfBoxW * 0.5 - 0.004 * S);
    const divPlate = markNamedPart(makeMesh(`divider_plate_${side}`, dividerPlateGeo, matSteel));
    divPlate.position.set(innerEdgeX, (L.boxH + L.lidH) * 0.5 + 0.01 * S, 0);
    halfOffset.add(divPlate);

    const divGrip = makeMesh(`divider_grip_${side}`, dividerGripGeo, matBrass);
    divGrip.position.set(innerEdgeX, L.boxH + L.lidH + 0.052 * S, 0);
    halfOffset.add(divGrip);

    // Outer end stocks: Head/Neck stock on -X (side === 'r'), Twin Ankle stocks on +X (side === 'l')
    const outerFaceX = dirX * (L.halfBoxW * 0.5 + 0.012 * S);
    if (!isFoot) {
      // Sculpted neck stock plate with semicircular neck cutout
      const stockW = L.boxD * 0.72;
      const stockH = L.boxH * 0.84;
      const neckPts = [
        [-stockW * 0.5, -stockH * 0.5],
        [stockW * 0.5, -stockH * 0.5],
        [stockW * 0.5, stockH * 0.5],
        [L.rNeckCut, stockH * 0.5],
        [L.rNeckCut * 0.72, stockH * 0.5 - L.rNeckCut * 0.68],
        [0, stockH * 0.5 - L.rNeckCut * 0.96],
        [-L.rNeckCut * 0.72, stockH * 0.5 - L.rNeckCut * 0.68],
        [-L.rNeckCut, stockH * 0.5],
        [-stockW * 0.5, stockH * 0.5]
      ];
      const neckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(neckPts, 0.032 * S, 0.006 * S, {
        axis: 'x',
        cornerRadius: 0.006 * S,
        bevelSegments: 1
      }));
      const neckStock = markNamedPart(makeMesh('head_neck_stock', neckGeo, matTableWood));
      neckStock.position.set(outerFaceX, L.boxH * 0.52, 0);
      halfOffset.add(neckStock);
      neckGeo.dispose();

      // Brass locking bar across top of neck stock
      const stockBar = makeMesh('neck_stock_brass_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, stockW + 0.02 * S, 0.006 * S, 1, 2.6)), matBrass);
      stockBar.position.set(outerFaceX - 0.012 * S, L.boxH * 0.92, 0);
      halfOffset.add(stockBar);
    } else {
      // Twin ankle stocks plate on +X end
      const stockW = L.boxD * 0.74;
      const stockH = L.boxH * 0.84;
      const sep = 0.088 * S;
      const anklePts = [
        [-stockW * 0.5, -stockH * 0.5],
        [stockW * 0.5, -stockH * 0.5],
        [stockW * 0.5, stockH * 0.5],
        [sep + L.rAnkleCut, stockH * 0.5],
        [sep, stockH * 0.5 - L.rAnkleCut * 0.95],
        [sep - L.rAnkleCut, stockH * 0.5],
        [-sep + L.rAnkleCut, stockH * 0.5],
        [-sep, stockH * 0.5 - L.rAnkleCut * 0.95],
        [-sep - L.rAnkleCut, stockH * 0.5],
        [-stockW * 0.5, stockH * 0.5]
      ];
      const ankleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(anklePts, 0.032 * S, 0.006 * S, {
        axis: 'x',
        cornerRadius: 0.005 * S,
        bevelSegments: 1
      }));
      const ankleStock = markNamedPart(makeMesh('foot_ankle_stock', ankleGeo, matTableWood));
      ankleStock.position.set(outerFaceX, L.boxH * 0.52, 0);
      halfOffset.add(ankleStock);
      ankleGeo.dispose();

      const ankleBar = makeMesh('ankle_stock_brass_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, stockW + 0.02 * S, 0.006 * S, 1, 2.6)), matBrass);
      ankleBar.position.set(outerFaceX + 0.012 * S, L.boxH * 0.92, 0);
      halfOffset.add(ankleBar);
    }

    // Hinged vaulted lid on upper-rear rim (Z <= baseCenter.z, opens around -X)
    const lidPivot = markNamedPart(mountPivotAtLocal(lidPivotName, halfOffset, [0, L.lidHingeY, L.lidHingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-100, 0] },
      defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, `${lidPivotName}_offset`, { rot: [-openAmount * 1.42, 0, 0] });

    const lidMesh = markNamedPart(makeMesh(`cabinet_lid_${side}`, lidGeo, matLacquer));
    lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
    lidOffset.add(lidMesh);

    for (const [bIdx, bx] of [[1, -L.halfBoxW * 0.28], [2, L.halfBoxW * 0.28]]) {
      const band = makeMesh(`cabinet_lid_band_${side}_${bIdx}`, lidBandGeo, matBrass);
      band.position.set(bx, L.lidH * 0.5, L.boxD * 0.5);
      lidOffset.add(band);
    }

    const hasp = makeMesh(`cabinet_lid_hasp_${side}`, haspGeo, matBrass);
    hasp.position.set(0, -0.010 * S, L.boxD + 0.014 * S);
    lidOffset.add(hasp);

    const topCrest = makeMesh(`cabinet_lid_crest_${side}`, starCrestGeo, matBulb, false);
    topCrest.scale.set(1.25, 0.55, 1.25);
    topCrest.position.set(0, L.lidH + L.archH + 0.010 * S, L.boxD * 0.5);
    lidOffset.add(topCrest);

    return { halfPivot, halfOffset, lidPivot, lidOffset };
  };

  const headHalf = buildCabinetHalf('r');
  const footHalf = buildCabinetHalf('l');

  halfBaseGeo.dispose();
  cushionGeo.dispose();
  cornerPostGeo.dispose();
  rivetGeo.dispose();
  lidGeo.dispose();
  lidBandGeo.dispose();
  dividerPlateGeo.dispose();
  dividerGripGeo.dispose();
  haspGeo.dispose();
  starCrestGeo.dispose();
  handleRingGeo.dispose();
  handleMountGeo.dispose();

  // ---- 4. Optional Giant Theatrical Handsaw (Structure Knob: hasStageSaw) ----
  if (hasStageSaw) {
    const sawPivot = markNamedPart(mountPivotAtLocal('saw_pivot', animGroup, [0, L.boxBaseY + L.boxH * 0.72, 0.06 * S], {
      role: 'saw_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [-0.18 * S, 0.18 * S] },
      defaultOpenRatio: 0
    }));
    const sawOffset = makeOffsetGroup(sawPivot, 'saw_rest_offset', { rot: [0.06, 0, 0] });

    // Sculpted toothed steel blade in Y-Z plane (axis: 'x', u -> +Z, v -> +Y)
    const bladeZBack = -0.34 * S;
    const bladeZFront = 0.38 * S;
    const bladeTopBack = 0.24 * S;
    const bladeTopFront = 0.28 * S;
    const teethCount = 11;
    const bladePts = [
      [bladeZBack, bladeTopBack],
      [bladeZFront, bladeTopFront],
      [bladeZFront, 0.02 * S]
    ];
    for (let ti = 0; ti < teethCount; ti++) {
      const z0 = bladeZFront - (ti / teethCount) * (bladeZFront - bladeZBack);
      const zMid = z0 - 0.5 * ((bladeZFront - bladeZBack) / teethCount);
      const z1 = bladeZFront - ((ti + 1) / teethCount) * (bladeZFront - bladeZBack);
      bladePts.push([zMid, -0.026 * S]);
      bladePts.push([z1, 0.018 * S]);
    }
    const sawBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.012 * S, 0.0025 * S, {
      axis: 'x',
      bevelSegments: 1
    }));
    const sawBlade = markNamedPart(makeMesh('stage_saw_blade', sawBladeGeo, matSteel));
    sawOffset.add(sawBlade);
    sawBladeGeo.dispose();

    // Brass reinforcement spine along top edge of saw blade
    makeStrutBetween('stage_saw_spine', [0, bladeTopBack + 0.008 * S, bladeZBack + 0.02 * S], [0, bladeTopFront + 0.008 * S, bladeZFront - 0.01 * S], 0.014 * S, matBrass, { embed: 0.01 * S, parent: sawOffset });

    // Ornate wooden D-handle at front (+Z) of saw with hollow grip hole
    const handleOuter = [
      [bladeZFront - 0.04 * S, 0.04 * S],
      [bladeZFront + 0.14 * S, 0.03 * S],
      [bladeZFront + 0.19 * S, 0.12 * S],
      [bladeZFront + 0.18 * S, 0.27 * S],
      [bladeZFront + 0.06 * S, 0.31 * S],
      [bladeZFront - 0.05 * S, 0.28 * S]
    ];
    const handleHole = [
      [bladeZFront + 0.04 * S, 0.10 * S],
      [bladeZFront + 0.12 * S, 0.10 * S],
      [bladeZFront + 0.12 * S, 0.22 * S],
      [bladeZFront + 0.04 * S, 0.22 * S]
    ];
    const handleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(handleOuter, 0.036 * S, 0.007 * S, {
      axis: 'x',
      cornerRadius: 0.012 * S,
      bevelSegments: 1,
      holes: [handleHole]
    }));
    const sawHandle = markNamedPart(makeMesh('stage_saw_handle', handleGeo, matTableWood));
    sawOffset.add(sawHandle);
    handleGeo.dispose();

    // Twin brass handle rivets
    const sawRivetGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.042 * S, 10);
    for (const [ri, ry] of [[1, 0.11 * S], [2, 0.22 * S]]) {
      const sr = makeMesh(`stage_saw_rivet_${ri}`, sawRivetGeo, matBrass);
      sr.rotation.z = Math.PI * 0.5;
      sr.position.set(0, ry, bladeZFront - 0.005 * S);
      sawOffset.add(sr);
    }
    sawRivetGeo.dispose();
  }

  // ---- 5. Standard Sockets & Analytical Colliders ----
  addSocket('interior_socket', headHalf.halfOffset, [0, L.boxH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', footHalf.halfOffset, [0, L.boxH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', headHalf.lidOffset, [0, L.lidH + L.archH, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(deckMesh, {
    name: 'col_stage_table',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(headHalf.halfOffset, {
    name: 'col_cabinet_head_half',
    type: 'box',
    parentNode: headHalf.halfPivot,
    layer: 'prop'
  });
  addAutoCollider(footHalf.halfOffset, {
    name: 'col_cabinet_foot_half',
    type: 'box',
    parentNode: footHalf.halfPivot,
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