// Asset: metal_workbench_vise | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'metal_workbench_vise',
  name: 'Metal Workbench Vise',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['workshop', 'vise', 'metal', 'workbench', 'crafting', 'industrial', 'tool'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Clamping throat between fixed and movable jaws for holding workpieces',
    top_stack: 'Flat machined rear anvil deck for resting hammers, chisels, or small stock'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'machinist_blue',
      options: ['machinist_blue', 'forge_red', 'olive_ordnance']
    },
    jawWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.16,
      max: 0.30,
      step: 0.02
    },
    hasSwivelBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPipeJaws: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    jawOpenAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Machinist Blue 6-Inch Vise',
      values: { colorway: 'machinist_blue', jawWidth: 0.22, hasSwivelBase: true, hasPipeJaws: true, jawOpenAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Fixed Bench Vise',
      values: { colorway: 'olive_ordnance', jawWidth: 0.16, hasSwivelBase: false, hasPipeJaws: false, jawOpenAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Forge Wide Vise',
      values: { colorway: 'forge_red', jawWidth: 0.30, hasSwivelBase: true, hasPipeJaws: true, jawOpenAmount: 0.85, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Shift Lit Gauge Vise',
      values: { colorway: 'machinist_blue', jawWidth: 0.24, hasSwivelBase: true, hasPipeJaws: true, jawOpenAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Fixed-Flange Pipe-Jaw Vise',
      values: { colorway: 'forge_red', jawWidth: 0.26, hasSwivelBase: false, hasPipeJaws: true, jawOpenAmount: 0.50, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'heavy_timber_workbench',
    'blacksmith_ball_peen_hammer',
    'benchtop_pillar_drill',
    'steel_tool_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeRecessedPanel, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['machinist_blue', 'forge_red', 'olive_ordnance'], 'machinist_blue');
  const jawWidth = clamp(options.jawWidth, 0.16, 0.30, 0.22);
  const hasSwivelBase = options.hasSwivelBase !== undefined ? Boolean(options.hasSwivelBase) : true;
  const hasPipeJaws = options.hasPipeJaws !== undefined ? Boolean(options.hasPipeJaws) : true;
  const jawOpenAmount = clamp(options.jawOpenAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, jawWidth, hasSwivelBase, hasPipeJaws, jawOpenAmount, nightMode, scale: scaleVal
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
    machinist_blue: { body: '#2C5E8A', iron: '#343B44', steel: '#C2CCD6', brass: '#D4A24C', rubber: '#262A30', glow: '#00E5FF' },
    forge_red:      { body: '#B53538', iron: '#2E333B', steel: '#C8D0D8', brass: '#D8A84E', rubber: '#24272C', glow: '#FF9E2C' },
    olive_ordnance: { body: '#4D6644', iron: '#333A42', steel: '#B8C3CE', brass: '#C99648', rubber: '#272B30', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.machinist_blue;

  const S = scaleVal;
  const jawW = jawWidth * S;
  const bodyW = jawW * 0.68;
  const baseH = (hasSwivelBase ? 0.044 : 0.028) * S;
  const rBase = Math.max(jawW * 0.68, 0.145 * S);
  const bodyCenterZ = -0.105 * S;
  const fixedRearZ = -0.225 * S;
  const fixedFrontZ = -0.020 * S;
  const jawPlateThick = 0.016 * S;
  const anvilLocalY = 0.128 * S;
  const jawTopLocalY = 0.212 * S;
  const jawPlateH = 0.068 * S;
  const railCenterLocalY = 0.074 * S;
  const screwLocalY = 0.074 * S;
  const maxTravel = 0.135 * S;
  const movPlateBackZ = 0.004 * S;
  const movJawFrontZ = 0.128 * S;
  const rScrew = 0.018 * S;
  const rCollar = 0.032 * S;
  const rBar = 0.0095 * S;
  const rKnob = 0.017 * S;
  const rBolt = 0.011 * S;
  const rDial = 0.026 * S;
  const tommyHalfLen = Math.max(jawW * 0.62, 0.135 * S);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, jawW, bodyW, baseH, rBase, bodyCenterZ, fixedRearZ, fixedFrontZ,
    jawPlateThick, anvilLocalY, jawTopLocalY, jawPlateH, railCenterLocalY,
    screwLocalY, maxTravel, movPlateBackZ, movJawFrontZ,
    rScrew, rCollar, rBar, rKnob, rBolt, rDial, tommyHalfLen, smooth
  });

  const matBody = makeMat('mat_vise_body', 'primary_surface', {
    color: pal.body, roughness: 0.62, metalness: 0.18, hdrMetalness: 0.35,
    microTexture: true, microKind: 'stone', normalScale: 0.35, weathering: 'subtle'
  });
  const matIron = makeMat('mat_vise_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.56, metalness: 0.44, hdrMetalness: 0.78,
    microTexture: true, microKind: 'metal', normalScale: 0.4, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_vise_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal', normalScale: 0.22
  });
  const matJawFace = makeMat('mat_vise_jaw_face', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.75
  });
  const matBrass = makeMat('mat_vise_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_vise_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.45
  });
  const matGlow = makeMat('mat_vise_indicator', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.12,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.4 : 0.16,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.machinist_blue;
    if (matByName.mat_vise_body) matByName.mat_vise_body.color.set(p.body);
    if (matByName.mat_vise_iron) matByName.mat_vise_iron.color.set(p.iron);
    if (matByName.mat_vise_steel) matByName.mat_vise_steel.color.set(p.steel);
    if (matByName.mat_vise_jaw_face) matByName.mat_vise_jaw_face.color.set(p.steel);
    if (matByName.mat_vise_brass) matByName.mat_vise_brass.color.set(p.brass);
    if (matByName.mat_vise_rubber) matByName.mat_vise_rubber.color.set(p.rubber);
    if (matByName.mat_vise_indicator) {
      matByName.mat_vise_indicator.color.set(p.glow);
      setDayEmissive(matByName.mat_vise_indicator, p.glow, 0.16);
      setNightEmissive(matByName.mat_vise_indicator, p.glow, 1.4);
    }
  });

  const boltHeadGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6);
  const washerGeo = new THREE.CylinderGeometry(L.rBolt * 1.42, L.rBolt * 1.42, 0.005 * S, 12);

  if (hasSwivelBase) {
    const baseProf = [
      [0, 0],
      [L.rBase, 0],
      [L.rBase, L.baseH * 0.42],
      [L.rBase * 0.94, L.baseH * 0.56],
      [L.rBase * 0.86, L.baseH * 0.62],
      [L.rBase * 0.84, L.baseH],
      [0, L.baseH]
    ];
    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile(baseProf, lodSeg(24, 14)));
    const baseMesh = markNamedPart(makeMesh('vise_swivel_base', baseGeo, matIron));
    baseMesh.position.set(0, 0, L.bodyCenterZ);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH * 0.48, 0.052 * S, 0.008 * S, 2, L.smooth));
    const earAngles = [Math.PI * 0.25, Math.PI * 0.92, -Math.PI * 0.42];
    for (const [idx, ang] of earAngles.entries()) {
      const ex = Math.cos(ang) * (L.rBase + 0.012 * S);
      const ez = L.bodyCenterZ + Math.sin(ang) * (L.rBase + 0.012 * S);
      const ear = makeMesh(`vise_mount_ear_${idx + 1}`, earGeo, matIron);
      ear.position.set(ex, L.baseH * 0.24, ez);
      ear.rotation.y = -ang;
      animGroup.add(ear);

      const washer = makeMesh(`vise_base_washer_${idx + 1}`, washerGeo, matSteel);
      washer.position.set(ex, L.baseH * 0.48 + 0.0025 * S, ez);
      animGroup.add(washer);

      const bolt = makeMesh(`vise_base_bolt_${idx + 1}`, boltHeadGeo, matSteel);
      bolt.position.set(ex, L.baseH * 0.48 + 0.010 * S, ez);
      animGroup.add(bolt);
    }
    earGeo.dispose();

    const lockStudGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.036 * S, 10);
    const lockLeverGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.006 * S, 0], [0.007 * S, 0.038 * S], [0.011 * S, 0.048 * S], [0.009 * S, 0.058 * S], [0, 0.060 * S]
    ], lodSeg(12, 8)));
    for (const sx of [-1, 1]) {
      const lx = sx * (L.rBase * 0.88);
      const stud = makeMesh(`vise_swivel_lock_stud_${sx > 0 ? 'l' : 'r'}`, lockStudGeo, matBrass);
      stud.position.set(lx, L.baseH + 0.010 * S, L.bodyCenterZ);
      animGroup.add(stud);

      const lever = makeMesh(`vise_swivel_lock_lever_${sx > 0 ? 'l' : 'r'}`, lockLeverGeo, matBrass);
      lever.position.set(lx, L.baseH + 0.022 * S, L.bodyCenterZ);
      lever.rotation.z = sx > 0 ? -Math.PI * 0.44 : Math.PI * 0.44;
      animGroup.add(lever);
    }
    lockStudGeo.dispose();
    lockLeverGeo.dispose();
  } else {
    const flangeW = L.bodyW + 0.095 * S;
    const flangeD = (L.fixedFrontZ - L.fixedRearZ) + 0.045 * S;
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(flangeW, L.baseH, flangeD, 0.009 * S, 2, L.smooth));
    const flangeMesh = markNamedPart(makeMesh('vise_fixed_flange', flangeGeo, matIron));
    flangeMesh.position.set(0, L.baseH * 0.5, L.bodyCenterZ);
    animGroup.add(flangeMesh);
    flangeGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bx = sx * (flangeW * 0.5 - 0.024 * S);
        const bz = L.bodyCenterZ + sz * (flangeD * 0.5 - 0.024 * S);
        const w = makeMesh(`vise_flange_washer_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, washerGeo, matSteel);
        w.position.set(bx, L.baseH + 0.0025 * S, bz);
        animGroup.add(w);

        const b = makeMesh(`vise_flange_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltHeadGeo, matSteel);
        b.position.set(bx, L.baseH + 0.010 * S, bz);
        animGroup.add(b);
      }
    }
  }
  boltHeadGeo.dispose();
  washerGeo.dispose();

  let upperHost = animGroup;
  let upperOriginY = L.baseH;
  let upperOriginZ = 0;

  if (hasSwivelBase) {
    const swivelPivot = markNamedPart(mountPivotAtLocal('swivel_pivot', animGroup, [0, L.baseH, L.bodyCenterZ], {
      role: 'swivel_turntable',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-180, 180] }
    }));
    upperHost = swivelPivot;
    upperOriginY = 0;
    upperOriginZ = -L.bodyCenterZ;
  }

  const fixedProfile = [
    [L.fixedRearZ + 0.022 * S, -0.008 * S],
    [L.fixedFrontZ, -0.008 * S],
    [L.fixedFrontZ, L.jawTopLocalY],
    [L.fixedFrontZ - 0.068 * S, L.jawTopLocalY],
    [L.fixedFrontZ - 0.094 * S, L.anvilLocalY],
    [L.fixedRearZ + 0.016 * S, L.anvilLocalY],
    [L.fixedRearZ, L.anvilLocalY - 0.044 * S]
  ];
  const fixedBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    fixedProfile, L.bodyW, 0.011 * S,
    { axis: 'x', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2 }
  ));
  const fixedBodyMesh = markNamedPart(makeMesh('vise_fixed_body', fixedBodyGeo, matBody));
  fixedBodyMesh.position.set(0, upperOriginY, upperOriginZ);
  upperHost.add(fixedBodyMesh);
  fixedBodyGeo.dispose();

  const fixedJawCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.jawW, L.jawPlateH + 0.018 * S, 0.062 * S, 0.011 * S, 2, L.smooth, 0.94
  ));
  const fixedJawCheek = markNamedPart(makeMesh('vise_fixed_jaw_cheek', fixedJawCheekGeo, matBody));
  fixedJawCheek.position.set(0, upperOriginY + L.jawTopLocalY - (L.jawPlateH + 0.018 * S) * 0.5, upperOriginZ + L.fixedFrontZ - 0.031 * S);
  upperHost.add(fixedJawCheek);
  fixedJawCheekGeo.dispose();

  const jawPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.jawW + 0.006 * S, L.jawPlateH, L.jawPlateThick, 0.004 * S, 2, 2.6
  ));
  const fixedJawPlate = markNamedPart(makeMesh('vise_fixed_jaw_plate', jawPlateGeo, matJawFace));
  fixedJawPlate.position.set(0, upperOriginY + L.jawTopLocalY - L.jawPlateH * 0.5 - 0.004 * S, upperOriginZ + L.fixedFrontZ + L.jawPlateThick * 0.5 - 0.002 * S);
  upperHost.add(fixedJawPlate);

  const jawBoltGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.010 * S, 6);
  for (const sx of [-1, 1]) {
    const jb = makeMesh(`vise_fixed_jaw_bolt_${sx > 0 ? 'l' : 'r'}`, jawBoltGeo, matIron);
    jb.rotation.x = Math.PI * 0.5;
    jb.position.set(sx * L.jawW * 0.30, upperOriginY + L.jawTopLocalY - L.jawPlateH * 0.5 - 0.004 * S, upperOriginZ + L.fixedFrontZ + L.jawPlateThick - 0.001 * S);
    upperHost.add(jb);
  }

  const anvilDeckW = L.bodyW * 0.88;
  const anvilDeckD = (L.fixedFrontZ - 0.098 * S) - (L.fixedRearZ + 0.018 * S);
  const anvilDeckZ = ((L.fixedFrontZ - 0.098 * S) + (L.fixedRearZ + 0.018 * S)) * 0.5;
  const anvilDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(anvilDeckW, 0.016 * S, anvilDeckD, 0.004 * S, 2, 2.5));
  const anvilDeck = markNamedPart(makeMesh('vise_anvil_deck', anvilDeckGeo, matSteel));
  anvilDeck.position.set(0, upperOriginY + L.anvilLocalY + 0.004 * S, upperOriginZ + anvilDeckZ);
  upperHost.add(anvilDeck);
  anvilDeckGeo.dispose();

  const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.64, 0.052 * S, 0.026 * S, 0.008 * S, 2, L.smooth));
  const rearCap = markNamedPart(makeMesh('vise_rear_tail_cap', rearCapGeo, matIron));
  rearCap.position.set(0, upperOriginY + L.railCenterLocalY, upperOriginZ + L.fixedRearZ - 0.006 * S);
  upperHost.add(rearCap);
  rearCapGeo.dispose();

  const rearNutGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.016 * S, 6);
  const rearNut = makeMesh('vise_rear_tension_nut', rearNutGeo, matBrass);
  rearNut.rotation.x = Math.PI * 0.5;
  rearNut.position.set(0, upperOriginY + L.railCenterLocalY, upperOriginZ + L.fixedRearZ - 0.022 * S);
  upperHost.add(rearNut);
  rearNutGeo.dispose();

  const nameplateBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.044 * S, 0.118 * S, 0.004 * S, 2, 2.5));
  const matNameplateDecal = makeCanvasDecal('mat_vise_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F37';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F0C76B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPENPOLY NO.6', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#C4CDD6';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('HEAVY DUTY', w * 0.5, h * 0.68, w - 40);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.35 });

  for (const sx of [-1, 1]) {
    const boss = makeMesh(`vise_nameplate_boss_${sx > 0 ? 'l' : 'r'}`, nameplateBossGeo, matIron);
    boss.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), upperOriginY + 0.068 * S, upperOriginZ + L.bodyCenterZ - 0.018 * S);
    upperHost.add(boss);

    mountSurfaceDecal(`vise_nameplate_decal_${sx > 0 ? 'l' : 'r'}`, boss, matNameplateDecal, [0.104 * S, 0.034 * S], {
      face: sx > 0 ? '+x' : '-x',
      surfaceOffset: 0.0045 * S,
      parent: upperHost
    });
  }
  nameplateBossGeo.dispose();

  const gaugePodGeo = makeRecessedPanel(0.022 * S, 0.064 * S, 0.064 * S, 0.008 * S, 0.008 * S, 0.004 * S, { upAxis: '+x' });
  const gaugePod = markNamedPart(makeMesh('vise_tension_gauge_pod', gaugePodGeo, matIron));
  gaugePod.position.set(L.bodyW * 0.5 + 0.006 * S, upperOriginY + 0.145 * S, upperOriginZ + L.fixedFrontZ - 0.044 * S);
  upperHost.add(gaugePod);
  gaugePodGeo.dispose();

  const gaugeFaceGeo = new THREE.CylinderGeometry(L.rDial, L.rDial, 0.008 * S, lodSeg(18, 12));
  const gaugeFace = makeMesh('vise_tension_gauge_bezel', gaugeFaceGeo, matBrass);
  gaugeFace.rotation.z = -Math.PI * 0.5;
  gaugeFace.position.set(L.bodyW * 0.5 + 0.015 * S, upperOriginY + 0.145 * S, upperOriginZ + L.fixedFrontZ - 0.044 * S);
  upperHost.add(gaugeFace);
  gaugeFaceGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_vise_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B313B';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = i >= 6 ? '#D93B3B' : '#2B313B';
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2B313B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('kN', cx, cy + r * 0.48, r * 0.9);
    ctx2d.strokeStyle = '#D93B3B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(-0.6) * r * 0.62, cy + Math.sin(-0.6) * r * 0.62);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B313B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });

  mountSurfaceDecal('vise_tension_dial_decal', gaugeFace, matGaugeDecal, [L.rDial * 1.78, L.rDial * 1.78], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: upperHost
  });

  const ledStripGeo = makeRoundedBox(0.008 * S, 0.010 * S, 0.044 * S, 0.003 * S, 1, 2.4);
  const ledStrip = makeMesh('vise_status_led', ledStripGeo, matGlow, false);
  ledStrip.position.set(L.bodyW * 0.5 + 0.015 * S, upperOriginY + 0.184 * S, upperOriginZ + L.fixedFrontZ - 0.044 * S);
  upperHost.add(ledStrip);
  ledStripGeo.dispose();

  const pipeJawPts = [
    [-0.012 * S, -0.022 * S],
    [0.012 * S, -0.022 * S],
    [0.012 * S, -0.008 * S],
    [0.003 * S, 0.0],
    [0.012 * S, 0.008 * S],
    [0.012 * S, 0.022 * S],
    [-0.012 * S, 0.022 * S]
  ];
  const pipeJawGeo = hasPipeJaws ? bakeConvexEdgeHighlight(makeBeveledExtrude(
    pipeJawPts, L.jawW * 0.56, 0.003 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }
  )) : null;

  if (hasPipeJaws && pipeJawGeo) {
    const fixedPipeJaw = markNamedPart(makeMesh('vise_fixed_pipe_jaw', pipeJawGeo, matIron));
    fixedPipeJaw.position.set(0, upperOriginY + L.jawTopLocalY - L.jawPlateH - 0.032 * S, upperOriginZ + L.fixedFrontZ + 0.004 * S);
    upperHost.add(fixedPipeJaw);
  }

  const jawSlidePivot = markNamedPart(mountPivotAtLocal('jaw_slide_pivot', upperHost, [0, upperOriginY + L.railCenterLocalY, upperOriginZ], {
    role: 'jaw_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [0, L.maxTravel] },
    defaultOpenRatio: jawOpenAmount
  }));
  const jawSlideOffset = makeOffsetGroup(jawSlidePivot, 'jaw_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, jawOpenAmount * L.maxTravel]
  });

  const slideBarW = L.bodyW * 0.54;
  const slideBarH = 0.056 * S;
  const slideBarLen = 0.295 * S;
  const slideBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(slideBarW, slideBarH, slideBarLen, 0.007 * S, 2, L.smooth));
  const slideBar = markNamedPart(makeMesh('vise_slide_bar', slideBarGeo, matIron));
  slideBar.position.set(0, 0, L.movJawFrontZ - 0.035 * S - slideBarLen * 0.5);
  jawSlideOffset.add(slideBar);
  slideBarGeo.dispose();

  const movProfile = [
    [L.movPlateBackZ + L.jawPlateThick, -0.040 * S],
    [L.movJawFrontZ, -0.040 * S],
    [L.movJawFrontZ, 0.044 * S],
    [L.movPlateBackZ + L.jawPlateThick + 0.068 * S, L.jawTopLocalY - L.railCenterLocalY],
    [L.movPlateBackZ + L.jawPlateThick, L.jawTopLocalY - L.railCenterLocalY]
  ];
  const movBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    movProfile, L.bodyW * 0.94, 0.011 * S,
    { axis: 'x', cornerRadius: 0.012 * S, cornerSegments: 3, bevelSegments: 2 }
  ));
  const movBodyMesh = markNamedPart(makeMesh('vise_movable_body', movBodyGeo, matBody));
  jawSlideOffset.add(movBodyMesh);
  movBodyGeo.dispose();

  const movJawCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.jawW, L.jawPlateH + 0.018 * S, 0.060 * S, 0.011 * S, 2, L.smooth, 0.94
  ));
  const movJawCheek = markNamedPart(makeMesh('vise_movable_jaw_cheek', movJawCheekGeo, matBody));
  movJawCheek.position.set(0, L.jawTopLocalY - L.railCenterLocalY - (L.jawPlateH + 0.018 * S) * 0.5, L.movPlateBackZ + L.jawPlateThick + 0.028 * S);
  jawSlideOffset.add(movJawCheek);
  movJawCheekGeo.dispose();

  const movJawPlate = markNamedPart(makeMesh('vise_movable_jaw_plate', jawPlateGeo, matJawFace));
  movJawPlate.position.set(0, L.jawTopLocalY - L.railCenterLocalY - L.jawPlateH * 0.5 - 0.004 * S, L.movPlateBackZ + L.jawPlateThick * 0.5 + 0.002 * S);
  jawSlideOffset.add(movJawPlate);
  jawPlateGeo.dispose();

  for (const sx of [-1, 1]) {
    const jb = makeMesh(`vise_movable_jaw_bolt_${sx > 0 ? 'l' : 'r'}`, jawBoltGeo, matIron);
    jb.rotation.x = Math.PI * 0.5;
    jb.position.set(sx * L.jawW * 0.30, L.jawTopLocalY - L.railCenterLocalY - L.jawPlateH * 0.5 - 0.004 * S, L.movPlateBackZ + 0.001 * S);
    jawSlideOffset.add(jb);
  }
  jawBoltGeo.dispose();

  if (hasPipeJaws && pipeJawGeo) {
    const movPipeJaw = markNamedPart(makeMesh('vise_movable_pipe_jaw', pipeJawGeo, matIron));
    movPipeJaw.rotation.y = Math.PI;
    movPipeJaw.position.set(0, L.jawTopLocalY - L.railCenterLocalY - L.jawPlateH - 0.032 * S, L.movPlateBackZ + 0.012 * S);
    jawSlideOffset.add(movPipeJaw);
    pipeJawGeo.dispose();
  }

  const collarProf = [
    [0, 0],
    [L.rCollar, 0],
    [L.rCollar, 0.018 * S],
    [L.rCollar * 0.84, 0.026 * S],
    [L.rCollar * 0.84, 0.034 * S],
    [0, 0.034 * S]
  ];
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarProf, lodSeg(18, 12)));
  const collarMesh = markNamedPart(makeMesh('vise_leadscrew_collar', collarGeo, matBrass));
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, L.screwLocalY - L.railCenterLocalY, L.movJawFrontZ - 0.004 * S);
  jawSlideOffset.add(collarMesh);
  collarGeo.dispose();

  const handlePivotZ = L.movJawFrontZ + 0.030 * S;
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', jawSlideOffset, [0, L.screwLocalY - L.railCenterLocalY, handlePivotZ], {
    role: 'leadscrew_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-720, 720] }
  }));
  const handleSpinOffset = makeOffsetGroup(handlePivot, 'handle_spin_offset', {
    rot: [0, 0, -jawOpenAmount * Math.PI * 1.65],
    pos: [0, 0, 0]
  });

  const screwLen = 0.34 * S;
  const screwProf = [[0, -screwLen]];
  const threadRings = 16;
  for (let i = 0; i < threadRings; i++) {
    const y0 = -screwLen + (i / threadRings) * (screwLen - 0.012 * S);
    const yMid = y0 + (0.5 / threadRings) * (screwLen - 0.012 * S);
    screwProf.push([L.rScrew * 0.80, y0]);
    screwProf.push([L.rScrew, yMid]);
  }
  screwProf.push([L.rScrew * 0.88, -0.004 * S]);
  screwProf.push([L.rCollar * 0.72, 0.002 * S]);
  screwProf.push([L.rCollar * 0.72, 0.036 * S]);
  screwProf.push([L.rCollar * 0.56, 0.048 * S]);
  screwProf.push([0, 0.050 * S]);

  const screwGeo = bakeConvexEdgeHighlight(makeLatheProfile(screwProf, lodSeg(16, 10)));
  const screwMesh = markNamedPart(makeMesh('vise_leadscrew_spindle', screwGeo, matSteel));
  screwMesh.rotation.x = Math.PI * 0.5;
  handleSpinOffset.add(screwMesh);
  screwGeo.dispose();

  const barProf = [
    [0, -L.tommyHalfLen],
    [L.rBar, -L.tommyHalfLen],
    [L.rBar, L.tommyHalfLen],
    [0, L.tommyHalfLen]
  ];
  const barGeo = bakeConvexEdgeHighlight(makeLatheProfile(barProf, lodSeg(12, 8)));
  const barMesh = markNamedPart(makeMesh('vise_tommy_bar', barGeo, matSteel));
  barMesh.rotation.z = Math.PI * 0.5;
  barMesh.position.set(0, 0, 0.024 * S);
  handleSpinOffset.add(barMesh);
  barGeo.dispose();

  const knobGeo = new THREE.SphereGeometry(L.rKnob, lodSeg(14, 10), lodSeg(10, 8));
  const bumperGeo = new THREE.TorusGeometry(L.rBar * 1.28, 0.0045 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const knob = makeMesh(`vise_handle_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matBrass);
    knob.position.set(sx * (L.tommyHalfLen + L.rKnob * 0.58), 0, 0.024 * S);
    handleSpinOffset.add(knob);

    const bumper = makeMesh(`vise_handle_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
    bumper.rotation.y = Math.PI * 0.5;
    bumper.position.set(sx * (L.tommyHalfLen - 0.008 * S), 0, 0.024 * S);
    handleSpinOffset.add(bumper);
  }
  knobGeo.dispose();
  bumperGeo.dispose();

  const clampCenterZ = upperOriginZ + (L.fixedFrontZ + L.jawPlateThick + jawOpenAmount * L.maxTravel * 0.5);
  addSocket('interior_socket', upperHost, [0, upperOriginY + L.jawTopLocalY - L.jawPlateH * 0.5, clampCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('top_stack', upperHost, [0, upperOriginY + L.anvilLocalY + 0.012 * S, upperOriginZ + anvilDeckZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider([fixedBodyMesh, fixedJawCheek], {
    name: 'col_vise_body',
    type: 'box',
    parentNode: upperHost,
    layer: 'prop'
  });
  addAutoCollider([movBodyMesh, movJawCheek], {
    name: 'col_vise_movable_jaw',
    type: 'box',
    parentNode: jawSlideOffset,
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