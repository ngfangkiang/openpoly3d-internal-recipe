// Asset: cobbler_iron_shoe_last | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted 3-way cast-iron cobbler shoe last anvil on iron-bound oak block with workshop tools & brass oil lamp.
export const meta = {
  id: 'cobbler_iron_shoe_last',
  name: 'Cobbler Iron Shoe Last',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['cobbler', 'anvil', 'iron', 'shoe_last', 'workshop', 'crafting', 'leatherwork'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Flat hammering sole surface of the primary iron shoe last for boots or leather soles',
    slot_1: 'Front-left oak workbench deck space for cobbler tools or small props',
    slot_2: 'Front-right oak workbench deck space for leather patches or tack containers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cast_iron_oak',
      options: ['cast_iron_oak', 'antique_bronze_walnut', 'forged_steel_ash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.42,
      max: 0.68,
      step: 0.02
    },
    hasMultiLastArms: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWorkshopTools: {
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
      label: 'Classic Three-Way Last',
      values: { colorway: 'cast_iron_oak', accentColor: '', standHeight: 0.54, hasMultiLastArms: true, hasWorkshopTools: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single Bench Last',
      values: { colorway: 'forged_steel_ash', accentColor: '', standHeight: 0.42, hasMultiLastArms: false, hasWorkshopTools: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Master Bootmaker Station',
      values: { colorway: 'antique_bronze_walnut', accentColor: '', standHeight: 0.68, hasMultiLastArms: true, hasWorkshopTools: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Lamplight Cobbler Bench',
      values: { colorway: 'cast_iron_oak', accentColor: '#FF9E2C', standHeight: 0.56, hasMultiLastArms: true, hasWorkshopTools: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Bronze Three-Way Stand',
      values: { colorway: 'antique_bronze_walnut', accentColor: '#00E5FF', standHeight: 0.60, hasMultiLastArms: true, hasWorkshopTools: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'cobbler_wooden_workbench',
    'leather_stitching_pony',
    'cobbler_tool_rack',
    'waxed_thread_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cast_iron_oak', 'antique_bronze_walnut', 'forged_steel_ash'], 'cast_iron_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.42, 0.68, 0.54);
  const hasMultiLastArms = options.hasMultiLastArms !== undefined ? Boolean(options.hasMultiLastArms) : true;
  const hasWorkshopTools = options.hasWorkshopTools !== undefined ? Boolean(options.hasWorkshopTools) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasMultiLastArms, hasWorkshopTools, nightMode, scale: scaleVal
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
    cast_iron_oak: {
      wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', steel: '#8B96A4',
      brass: '#D4A24C', leather: '#6B3E26', flame: '#FF9E2C'
    },
    antique_bronze_walnut: {
      wood: '#6B442A', woodDark: '#4A2E1B', iron: '#4B433B', steel: '#A89476',
      brass: '#E2B45A', leather: '#7C4528', flame: '#FF8C24'
    },
    forged_steel_ash: {
      wood: '#A68B6B', woodDark: '#7A634A', iron: '#4B5563', steel: '#B8C4D0',
      brass: '#C99E52', leather: '#5A3A22', flame: '#FFAE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cast_iron_oak;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const footH = 0.022 * S;
  const blockW = 0.58 * S;
  const blockH = 0.145 * S;
  const blockD = 0.48 * S;
  const blockTopY = footH + blockH;
  const standX = 0.015 * S;
  const standZ = -0.02 * S;
  const rFlange = 0.108 * S;
  const flangeH = 0.024 * S;
  const colH = standHeight * 0.56 * S;
  const hubY = blockTopY + flangeH + colH;
  const rHub = 0.044 * S;
  const neckH = 0.088 * S;
  const mainLastY = hubY + neckH;
  const mainLastLen = 0.275 * S;
  const mainLastH = 0.068 * S;
  const mainLastTopY = mainLastY + mainLastH * 0.62;

  const L = strictLayout({
    S, footH, blockW, blockH, blockD, blockTopY,
    standX, standZ, rFlange, flangeH, colH, hubY, rHub, neckH,
    mainLastY, mainLastLen, mainLastH, mainLastTopY,
    hasMultiLastArms, hasWorkshopTools
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_oak_block', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_oak_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_cast_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_polished_iron', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_brass_trim', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_lamp_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.08,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.18,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cast_iron_oak;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_oak_block) matByName.mat_oak_block.color.set(p.wood);
    if (matByName.mat_oak_dark) matByName.mat_oak_dark.color.set(p.woodDark);
    if (matByName.mat_cast_iron) matByName.mat_cast_iron.color.set(p.iron);
    if (matByName.mat_polished_iron) matByName.mat_polished_iron.color.set(p.steel);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_leather) matByName.mat_leather.color.set(p.leather);
    if (matByName.mat_lamp_flame) {
      matByName.mat_lamp_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lamp_flame, fHex, 0.18);
      setNightEmissive(matByName.mat_lamp_flame, fHex, 1.35);
    }
  });

  // Helper: 10-point D-shaped sole cross-section (flat top hammering face, rounded bottom instep)
  const soleProfile = [
    [-0.92, 0.48], [-1.00, 0.18], [-0.88, -0.35], [-0.52, -0.82], [0.0, -1.00],
    [0.52, -0.82], [0.88, -0.35], [1.00, 0.18], [0.92, 0.48], [0.0, 0.56]
  ];

  const buildShoeLastGeo = (len, wBall, wHeel, hInstep, toeSpring) => {
    const halfL = len * 0.5;
    const path = [
      [0, 0.002 * S, -halfL],
      [0, 0.0, -halfL * 0.52],
      [0, -0.002 * S, -halfL * 0.08],
      [0, 0.0, halfL * 0.36],
      [0, toeSpring * 0.45, halfL * 0.78],
      [0, toeSpring, halfL]
    ];
    const stations = [
      { t: 0.00, profile: soleProfile, scaleX: wHeel * 0.36, scaleY: hInstep * 0.34 },
      { t: 0.14, profile: soleProfile, scaleX: wHeel * 0.96, scaleY: hInstep * 0.88 },
      { t: 0.38, profile: soleProfile, scaleX: wHeel * 0.78, scaleY: hInstep * 0.96 },
      { t: 0.66, profile: soleProfile, scaleX: wBall * 1.00, scaleY: hInstep * 0.92 },
      { t: 0.88, profile: soleProfile, scaleX: wBall * 0.76, scaleY: hInstep * 0.58 },
      { t: 1.00, profile: soleProfile, scaleX: wBall * 0.24, scaleY: hInstep * 0.22 }
    ];
    return bakeConvexEdgeHighlight(makeLoftSurface(path, stations, {
      tubularSeg: lodSeg(18, 12),
      radialSeg: lodSeg(14, 10),
      normalHint: [1, 0, 0],
      binormalHint: [0, 1, 0],
      smoothCapNormals: true
    }), 0.12);
  };

  // --- 1. Iron-Bound Seasoned Oak Workbench Plinth ---
  const plinthGroup = makeGroup('oak_plinth_group');
  animGroup.add(plinthGroup);

  const blockGeo = makeRoundedBox(L.blockW, L.blockH, L.blockD, 0.016 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.95, taperAnchor: 'bottom'
  });
  const blockMesh = markNamedPart(makeMesh('oak_workbench_block', blockGeo, matWood));
  blockMesh.position.set(0, L.footH + L.blockH * 0.5, 0);
  plinthGroup.add(blockMesh);
  blockGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.006 * S, 0.088 * S, 0.009 * S, 1, 3.0));
  const cornerBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.blockH * 0.72, 0.052 * S, 0.008 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fMesh = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      fMesh.position.set(sx * (L.blockW * 0.5 - 0.06 * S), L.footH * 0.5, sz * (L.blockD * 0.5 - 0.06 * S));
      plinthGroup.add(fMesh);

      const cMesh = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBandGeo, matIron);
      cMesh.position.set(sx * (L.blockW * 0.5 - 0.022 * S), L.footH + L.blockH * 0.5, sz * (L.blockD * 0.5 - 0.022 * S));
      plinthGroup.add(cMesh);

      for (const ry of [0.28, 0.72]) {
        const rv = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.blockW * 0.5 - 0.018 * S), L.footH + L.blockH * ry, sz * (L.blockD * 0.5 + 0.004 * S));
        plinthGroup.add(rv);
      }
    }
  }
  footGeo.dispose();
  cornerBandGeo.dispose();

  const matNameplateDecal = makeCanvasDecal('mat_cobbler_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D08B';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LAST NO. 8', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('cobbler_front_nameplate', blockMesh, matNameplateDecal, [0.21 * S, 0.068 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: plinthGroup
  });

  // --- 2. Cast-Iron Pedestal Stand, Ribbed Column & Primary Shoe Last ---
  const standGroup = makeGroup('iron_shoe_last_stand');
  standGroup.position.set(L.standX, 0, L.standZ);
  animGroup.add(standGroup);

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [L.rFlange, -0.008 * S],
    [L.rFlange, L.flangeH * 0.55],
    [L.rFlange * 0.86, L.flangeH],
    [0.052 * S, L.flangeH + 0.016 * S],
    [0, L.flangeH + 0.016 * S]
  ], lodSeg(20, 14)), 0.10);
  const flangeMesh = markNamedPart(makeMesh('iron_base_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, L.blockTopY, 0);
  standGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.016 * S, 6));
  const washerGeo = new THREE.CylinderGeometry(0.017 * S, 0.018 * S, 0.005 * S, 10);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bx = Math.cos(ang) * (L.rFlange * 0.76);
    const bz = Math.sin(ang) * (L.rFlange * 0.76);
    const wMesh = makeMesh(`flange_washer_${i + 1}`, washerGeo, matSteel);
    wMesh.position.set(bx, L.blockTopY + L.flangeH * 0.62, bz);
    standGroup.add(wMesh);
    const bMesh = makeMesh(`flange_bolt_${i + 1}`, boltGeo, matBrass);
    bMesh.position.set(bx, L.blockTopY + L.flangeH * 0.62 + 0.009 * S, bz);
    standGroup.add(bMesh);
  }
  boltGeo.dispose();
  washerGeo.dispose();

  const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.01 * S],
    [0.048 * S, -0.01 * S],
    [0.044 * S, L.colH * 0.18],
    [0.032 * S, L.colH * 0.55],
    [0.038 * S, L.colH * 0.88],
    [0.044 * S, L.colH + 0.01 * S],
    [0, L.colH + 0.01 * S]
  ], lodSeg(16, 12)), 0.08);
  const colMesh = markNamedPart(makeMesh('iron_pedestal_column', colGeo, matIron));
  colMesh.position.set(0, L.blockTopY + L.flangeH, 0);
  standGroup.add(colMesh);
  colGeo.dispose();

  const gussetPts = [
    [0.022 * S, 0],
    [0.078 * S, 0],
    [0.056 * S, L.colH * 0.24],
    [0.028 * S, L.colH * 0.62],
    [0.020 * S, L.colH * 0.62]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.016 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  for (let i = 0; i < 4; i++) {
    const gMesh = makeMesh(`iron_column_gusset_${i + 1}`, gussetGeo, matIron);
    gMesh.position.set(0, L.blockTopY + L.flangeH * 0.72, 0);
    gMesh.rotation.y = (i * Math.PI) / 2;
    standGroup.add(gMesh);
  }
  gussetGeo.dispose();

  const hubGeo = bakeConvexEdgeHighlight(new THREE.SphereGeometry(L.rHub, lodSeg(16, 12), lodSeg(12, 8)));
  const hubMesh = markNamedPart(makeMesh('iron_central_hub', hubGeo, matIron));
  hubMesh.position.set(0, L.hubY, 0);
  standGroup.add(hubMesh);
  hubGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.030 * S, 0],
    [0.026 * S, L.neckH * 0.55],
    [0.036 * S, L.neckH * 0.78],
    [0.032 * S, L.neckH + 0.018 * S],
    [0, L.neckH + 0.018 * S]
  ], lodSeg(14, 10)), 0.10);
  const neckMesh = markNamedPart(makeMesh('iron_main_neck', collarGeo, matIron));
  neckMesh.position.set(0, L.hubY + L.rHub * 0.55, 0);
  standGroup.add(neckMesh);
  collarGeo.dispose();

  const mainLastGeo = buildShoeLastGeo(L.mainLastLen, 0.054 * S, 0.038 * S, L.mainLastH * 0.58, 0.016 * S);
  const mainLastMesh = markNamedPart(makeMesh('iron_main_shoe_last', mainLastGeo, matIron));
  mainLastMesh.position.set(0, L.mainLastY + L.mainLastH * 0.34, 0.025 * S);
  standGroup.add(mainLastMesh);
  mainLastGeo.dispose();

  // Burnished hammered steel working face on top of the main shoe last (stepped 0.004*S proud)
  const soleFaceGeo = buildShoeLastGeo(L.mainLastLen * 0.90, 0.048 * S, 0.033 * S, 0.012 * S, 0.014 * S);
  const soleFaceMesh = markNamedPart(makeMesh('iron_main_sole_face', soleFaceGeo, matSteel));
  soleFaceMesh.position.set(0, L.mainLastY + L.mainLastH * 0.54, 0.025 * S);
  standGroup.add(soleFaceMesh);
  soleFaceGeo.dispose();

  // --- 3. Classic Three-Way Multi-Last Arms (Structure Knob: hasMultiLastArms) ---
  if (L.hasMultiLastArms) {
    const rearArmPts = [
      [0, L.hubY, -0.01 * S],
      [0, L.hubY - 0.018 * S, -0.085 * S],
      [0, L.hubY - 0.032 * S, -0.150 * S]
    ];
    const rearArmGeo = bakeConvexEdgeHighlight(makeTaperedTube(rearArmPts, [0.024 * S, 0.020 * S, 0.022 * S], 12, 10));
    const rearArmMesh = markNamedPart(makeMesh('iron_rear_last_arm', rearArmGeo, matIron));
    standGroup.add(rearArmMesh);
    rearArmGeo.dispose();

    const rearLastGeo = buildShoeLastGeo(0.165 * S, 0.038 * S, 0.028 * S, 0.030 * S, 0.010 * S);
    const rearLastMesh = markNamedPart(makeMesh('iron_child_heel_last', rearLastGeo, matIron));
    rearLastMesh.position.set(0, L.hubY - 0.016 * S, -0.165 * S);
    rearLastMesh.rotation.set(0.18, Math.PI, 0);
    standGroup.add(rearLastMesh);
    rearLastGeo.dispose();

    const sideArmPts = [
      [0.01 * S, L.hubY, 0],
      [0.085 * S, L.hubY - 0.012 * S, 0.008 * S],
      [0.148 * S, L.hubY - 0.018 * S, 0.012 * S]
    ];
    const sideArmGeo = bakeConvexEdgeHighlight(makeTaperedTube(sideArmPts, [0.023 * S, 0.019 * S, 0.021 * S], 12, 10));
    const sideArmMesh = markNamedPart(makeMesh('iron_side_horn_arm', sideArmGeo, matIron));
    standGroup.add(sideArmMesh);
    sideArmGeo.dispose();

    const sideHornGeo = buildShoeLastGeo(0.145 * S, 0.030 * S, 0.024 * S, 0.024 * S, 0.009 * S);
    const sideHornMesh = markNamedPart(makeMesh('iron_side_toe_horn', sideHornGeo, matSteel));
    sideHornMesh.position.set(0.162 * S, L.hubY - 0.004 * S, 0.014 * S);
    sideHornMesh.rotation.set(0, Math.PI * 0.5, -0.14);
    standGroup.add(sideHornMesh);
    sideHornGeo.dispose();
  }

  // --- 4. Workshop Tools & Leather Supplies (Structure Knob: hasWorkshopTools) ---
  if (L.hasWorkshopTools) {
    // A. Cobbler's Hammer resting on front-left oak deck
    const hammerGroup = makeGroup('cobbler_hammer_group');
    hammerGroup.position.set(-0.175 * S, L.blockTopY + 0.014 * S, 0.115 * S);
    hammerGroup.rotation.set(0, 0.42, 0);
    plinthGroup.add(hammerGroup);

    const handleGeo = makeLatheProfile([
      [0, -0.115 * S],
      [0.011 * S, -0.112 * S],
      [0.014 * S, -0.055 * S],
      [0.010 * S, 0.025 * S],
      [0.012 * S, 0.085 * S],
      [0, 0.088 * S]
    ], 12);
    const handleMesh = markNamedPart(makeMesh('cobbler_hammer_handle', handleGeo, matWoodDark));
    handleMesh.rotation.z = -Math.PI * 0.5;
    hammerGroup.add(handleMesh);
    handleGeo.dispose();

    const ferruleGeo = new THREE.CylinderGeometry(0.014 * S, 0.013 * S, 0.016 * S, 10);
    const ferruleMesh = makeMesh('cobbler_hammer_ferrule', ferruleGeo, matBrass);
    ferruleMesh.rotation.z = -Math.PI * 0.5;
    ferruleMesh.position.set(0.068 * S, 0, 0);
    hammerGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const headGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.042 * S],
      [0.020 * S, -0.042 * S],
      [0.018 * S, -0.024 * S],
      [0.015 * S, 0.0],
      [0.017 * S, 0.028 * S],
      [0.008 * S, 0.044 * S],
      [0, 0.046 * S]
    ], 12));
    const headMesh = markNamedPart(makeMesh('cobbler_hammer_head', headGeo, matSteel));
    headMesh.rotation.x = Math.PI * 0.5;
    headMesh.position.set(0.082 * S, 0.005 * S, 0);
    hammerGroup.add(headMesh);
    headGeo.dispose();

    // B. Stitched Leather Sole Blank + Heel Lift on front-right deck
    const solePts = [
      [-0.024 * S, -0.062 * S], [0.024 * S, -0.062 * S],
      [0.028 * S, -0.020 * S], [0.022 * S, 0.005 * S],
      [0.036 * S, 0.042 * S], [0.028 * S, 0.072 * S],
      [0.0, 0.082 * S], [-0.028 * S, 0.070 * S],
      [-0.034 * S, 0.040 * S], [-0.022 * S, 0.005 * S],
      [-0.028 * S, -0.022 * S]
    ];
    const leatherSoleGeo = makeBeveledExtrude(solePts, 0.010 * S, 0.003 * S, {
      axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1
    });
    const leatherSoleMesh = markNamedPart(makeMesh('leather_sole_blank', leatherSoleGeo, matLeather));
    leatherSoleMesh.position.set(0.185 * S, L.blockTopY + 0.003 * S, 0.118 * S);
    leatherSoleMesh.rotation.y = -0.38;
    plinthGroup.add(leatherSoleMesh);
    leatherSoleGeo.dispose();

    const heelTapGeo = makeRoundedBox(0.052 * S, 0.012 * S, 0.048 * S, 0.006 * S, 1, 2.5);
    const heelTapMesh = makeMesh('leather_heel_tap', heelTapGeo, matWoodDark);
    heelTapMesh.position.set(0.172 * S, L.blockTopY + 0.016 * S, 0.145 * S);
    heelTapMesh.rotation.y = -0.25;
    plinthGroup.add(heelTapMesh);
    heelTapGeo.dispose();

    // C. Brass Tack Dish + Tacks on rear-left deck
    const rTin = 0.042 * S;
    const tinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rTin * 0.88, 0],
      [rTin, 0.024 * S],
      [rTin * 0.88, 0.026 * S],
      [rTin * 0.80, 0.008 * S],
      [0, 0.008 * S]
    ], 14));
    const tinMesh = markNamedPart(makeMesh('brass_tack_dish', tinGeo, matBrass));
    tinMesh.position.set(-0.19 * S, L.blockTopY - 0.002 * S, -0.125 * S);
    plinthGroup.add(tinMesh);
    tinGeo.dispose();

    const tackGeo = new THREE.ConeGeometry(0.0045 * S, 0.018 * S, 6);
    for (const [ti, tx, tz, rx, rz] of [
      [1, -0.012, -0.008, 0.7, 0.4],
      [2, 0.011, -0.006, -0.5, 0.6],
      [3, 0.0, 0.010, 0.6, -0.5],
      [4, -0.008, 0.012, -0.6, -0.3]
    ]) {
      const tk = makeMesh(`brass_shoe_tack_${ti}`, tackGeo, matSteel);
      tk.position.set(-0.19 * S + tx * S, L.blockTopY + 0.012 * S, -0.125 * S + tz * S);
      tk.rotation.set(rx, ti * 0.8, rz);
      plinthGroup.add(tk);
    }
    tackGeo.dispose();

    // D. Side-Mounted Leather Strap & Stitching Awl on -X face (Hero Asymmetry)
    const strapGeo = makeRoundedBox(0.024 * S, 0.036 * S, 0.092 * S, 0.005 * S, 1, 2.4);
    const strapMesh = makeMesh('side_tool_strap', strapGeo, matLeather);
    strapMesh.position.set(-L.blockW * 0.5 - 0.006 * S, L.footH + L.blockH * 0.56, 0.015 * S);
    plinthGroup.add(strapMesh);
    strapGeo.dispose();

    const awlHandleGeo = makeLatheProfile([
      [0, 0],
      [0.011 * S, 0.005 * S],
      [0.016 * S, 0.036 * S],
      [0.014 * S, 0.068 * S],
      [0.008 * S, 0.078 * S],
      [0, 0.080 * S]
    ], 10);
    const awlHandle = markNamedPart(makeMesh('stitching_awl_handle', awlHandleGeo, matWoodDark));
    awlHandle.position.set(-L.blockW * 0.5 - 0.014 * S, L.footH + L.blockH * 0.52, 0.015 * S);
    plinthGroup.add(awlHandle);
    awlHandleGeo.dispose();

    const awlSpikeGeo = new THREE.ConeGeometry(0.004 * S, 0.056 * S, 8);
    const awlSpike = makeMesh('stitching_awl_spike', awlSpikeGeo, matSteel);
    awlSpike.rotation.x = Math.PI;
    awlSpike.position.set(-L.blockW * 0.5 - 0.014 * S, L.footH + L.blockH * 0.52 - 0.026 * S, 0.015 * S);
    plinthGroup.add(awlSpike);
    awlSpikeGeo.dispose();
  }

  // --- 5. Compact Brass Workshop Oil Lamp (Day/Night Emissive Affordance) ---
  const lampGroup = makeGroup('workshop_oil_lamp');
  lampGroup.position.set(0.195 * S, L.blockTopY - 0.002 * S, -0.155 * S);
  plinthGroup.add(lampGroup);

  const rLamp = 0.046 * S;
  const lampBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rLamp, 0],
    [rLamp * 0.96, 0.012 * S],
    [rLamp * 0.72, 0.020 * S],
    [rLamp * 0.78, 0.044 * S],
    [rLamp * 0.42, 0.056 * S],
    [0.020 * S, 0.068 * S],
    [0, 0.068 * S]
  ], 14));
  const lampBase = markNamedPart(makeMesh('oil_lamp_reservoir', lampBaseGeo, matBrass));
  lampGroup.add(lampBase);
  lampBaseGeo.dispose();

  const chimneyGeo = makeLatheProfile([
    [0.018 * S, 0.064 * S],
    [0.028 * S, 0.092 * S],
    [0.022 * S, 0.132 * S],
    [0.016 * S, 0.158 * S]
  ], 14);
  const chimneyMesh = makeMesh('oil_lamp_chimney', chimneyGeo, matGlass, false);
  chimneyMesh.renderOrder = 2;
  lampGroup.add(chimneyMesh);
  chimneyGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0.070 * S],
    [0.008 * S, 0.080 * S],
    [0.006 * S, 0.096 * S],
    [0, 0.108 * S]
  ], 10);
  const flameMesh = markNamedPart(makeMesh('oil_lamp_flame', flameGeo, matFlame, false));
  lampGroup.add(flameMesh);
  flameGeo.dispose();

  rivetGeo.dispose();

  // --- 6. Sockets & Colliders ---
  addSocket('top_stack', animGroup, [L.standX, L.mainLastTopY, L.standZ + 0.025 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-0.175 * S, L.blockTopY, 0.115 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0.185 * S, L.blockTopY, 0.118 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_workbench_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(standGroup, {
    name: 'col_iron_last_stand',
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