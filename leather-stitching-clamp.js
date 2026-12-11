// Asset: leather_stitching_clamp | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan leathercraft stitching pony with hinged clamping jaw, brass tension wingnut, leather jaw pads, recessed tool tray, and clip-on work lamp.

export const meta = {
  id: 'leather_stitching_clamp',
  name: 'Leather Stitching Clamp',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'crafting_station', 'hinged_clamp', 'customizable_colorway'],
  sceneTags: ['leathercraft', 'stitching_pony', 'clamp', 'workshop', 'crafting', 'artisan', 'woodworking', 'tool'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Upper clamping jaw seam for holding leather workpieces, straps, or pouches',
    top_stack: 'Top rim of the fixed jaw for resting small tools or thread clips',
    slot_1: 'Right base wing for placing an awl, burnisher, or beeswax block'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'oak_iron', 'cherry_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jawHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.58,
      step: 0.02
    },
    hasWorkpiece: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.10,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut & Brass Saddler Pony',
      values: { colorway: 'walnut_brass', accentColor: '', jawHeight: 0.46, hasWorkpiece: true, openAmount: 0.10, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Oak Lap Clamp',
      values: { colorway: 'oak_iron', accentColor: '', jawHeight: 0.36, hasWorkpiece: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Cherry Master Pony',
      values: { colorway: 'cherry_copper', accentColor: '', jawHeight: 0.58, hasWorkpiece: true, openAmount: 0.35, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Evening Bench Work-Lamp',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', jawHeight: 0.48, hasWorkpiece: true, openAmount: 0.25, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide-Open Oak Clamp',
      values: { colorway: 'oak_iron', accentColor: '#00E5FF', jawHeight: 0.52, hasWorkpiece: false, openAmount: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'leather_stitching_awl',
    'beeswax_burnishing_block',
    'waxed_linen_thread_spool',
    'artisan_leather_workbench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'oak_iron', 'cherry_copper'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jawHeight = clamp(options.jawHeight, 0.36, 0.58, 0.46);
  const hasWorkpiece = options.hasWorkpiece !== undefined ? Boolean(options.hasWorkpiece) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.10);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, jawHeight, hasWorkpiece, openAmount, nightMode, scale: scaleVal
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
    walnut_brass:  { wood: '#7E4E2D', woodDark: '#59341C', hardware: '#D4A24C', steel: '#A8B4C0', leather: '#A65C32', workLeather: '#6A3820', thread: '#F4EAD5', lamp: '#FF9E2C' },
    oak_iron:      { wood: '#A87846', woodDark: '#7C532B', hardware: '#464E59', steel: '#B8C4D0', leather: '#7D4B2A', workLeather: '#4A2C1D', thread: '#E8D8B8', lamp: '#FFAD42' },
    cherry_copper: { wood: '#8E3E2E', woodDark: '#63281E', hardware: '#C8764B', steel: '#B0BAC4', leather: '#B87240', workLeather: '#5A3122', thread: '#FFF4E0', lamp: '#FF8C3B' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const footH = 0.016 * S;
  const baseW = 0.48 * S;
  const baseH = 0.032 * S;
  const baseD = 0.28 * S;
  const baseTopY = footH + baseH;
  const riserW = 0.165 * S;
  const riserH = 0.034 * S;
  const riserD = 0.165 * S;
  const riserTopY = baseTopY + riserH;
  const jawW = 0.092 * S;
  const jawH = jawHeight * S;
  const hingeY = riserTopY + 0.012 * S;
  const hingeZ = 0.048 * S;
  const boltY = riserTopY + jawH * 0.50;
  const jawTopY = riserTopY + jawH;
  const jawClampY = riserTopY + jawH * 0.94;
  const rBolt = 0.0085 * S;
  const rPin = 0.0075 * S;
  const rRivet = 0.0065 * S;
  const rSpool = 0.022 * S;
  const rLamp = 0.024 * S;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, baseTopY,
    riserW, riserH, riserD, riserTopY,
    jawW, jawH, hingeY, hingeZ, boltY, jawTopY, jawClampY,
    rBolt, rPin, rRivet, rSpool, rLamp
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_clamp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_clamp_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matHardware = makeMat('mat_clamp_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_clamp_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_clamp_rubber', 'secondary_trim', {
    color: '#2D3138', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPadLeather = makeMat('mat_clamp_pad_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matWorkLeather = makeMat('mat_clamp_work_leather', 'cloth_accent', {
    color: pal.workLeather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matThread = makeMat('mat_clamp_thread', 'cloth_accent', {
    color: pal.thread, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matLampGlow = makeMat('mat_clamp_lamp_glow', 'emissive_core', {
    color: lampHex, roughness: 0.12, metalness: 0.15,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_clamp_wood) matByName.mat_clamp_wood.color.set(p.wood);
    if (matByName.mat_clamp_wood_dark) matByName.mat_clamp_wood_dark.color.set(p.woodDark);
    if (matByName.mat_clamp_hardware) matByName.mat_clamp_hardware.color.set(p.hardware);
    if (matByName.mat_clamp_steel) matByName.mat_clamp_steel.color.set(p.steel);
    if (matByName.mat_clamp_pad_leather) matByName.mat_clamp_pad_leather.color.set(p.leather);
    if (matByName.mat_clamp_work_leather) matByName.mat_clamp_work_leather.color.set(p.workLeather);
    if (matByName.mat_clamp_thread) matByName.mat_clamp_thread.color.set(p.thread);
    if (matByName.mat_clamp_lamp_glow) {
      matByName.mat_clamp_lamp_glow.color.set(lHex);
      setDayEmissive(matByName.mat_clamp_lamp_glow, lHex, 0.16);
      setNightEmissive(matByName.mat_clamp_lamp_glow, lHex, 1.45);
    }
  });

  // --- Primary Base & Non-Slip Feet ---
  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.010 * S, { segments: 2, smoothness: smoothVal, taper: 0.97 });
  const baseMesh = markNamedPart(makeMesh('clamp_base_board', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, L.footH * 0.45], [0.022 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`clamp_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.044 * S), 0, sz * (L.baseD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const riserGeo = makeRoundedBox(L.riserW, L.riserH + 0.008 * S, L.riserD, 0.009 * S, { segments: 2, smoothness: smoothVal, taper: 0.94 });
  const riserMesh = markNamedPart(makeMesh('clamp_base_riser', riserGeo, matWoodDark));
  riserMesh.position.set(0, L.baseTopY + L.riserH * 0.5 - 0.004 * S, 0);
  animGroup.add(riserMesh);
  riserGeo.dispose();

  // Corner brass brackets & domed rivets on riser
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.riserH + 0.004 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const br = makeMesh(`clamp_riser_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matHardware);
      br.position.set(sx * (L.riserW * 0.5 - 0.006 * S), L.baseTopY + L.riserH * 0.5, sz * (L.riserD * 0.5 - 0.006 * S));
      animGroup.add(br);

      const rv = makeMesh(`clamp_riser_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matHardware);
      rv.position.set(sx * (L.riserW * 0.5 - 0.004 * S), L.baseTopY + L.riserH * 0.62, sz * (L.riserD * 0.5 + 0.006 * S));
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose();

  // Front brass maker's nameplate + canvas decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('clamp_maker_plaque', plaqueGeo, matHardware));
  plaqueMesh.position.set(0, L.footH + L.baseH * 0.50, L.baseD * 0.5 + 0.002 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_clamp_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2812';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6BD6A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7DF9C';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SADDLER NO. 04', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.35 });
  mountSurfaceDecal('clamp_plaque_label', plaqueMesh, matPlaqueDecal, [0.106 * S, 0.018 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // --- Fixed Rear Jaw (-Z side) ---
  const fixedJawProfile = [
    [-0.072 * S, 0],
    [-0.016 * S, 0],
    [-0.036 * S, L.jawH * 0.44],
    [-0.026 * S, L.jawH * 0.78],
    [-0.009 * S, L.jawH * 0.89],
    [-0.009 * S, L.jawH],
    [-0.034 * S, L.jawH],
    [-0.064 * S, L.jawH * 0.72],
    [-0.078 * S, L.jawH * 0.36]
  ];
  const fixedJawGeo = makeBeveledExtrude(fixedJawProfile, L.jawW, 0.007 * S, {
    axis: 'x', cornerRadius: 0.008 * S, cornerSegments: 3, bevelSegments: 2
  });
  const fixedJawMesh = markNamedPart(makeMesh('clamp_fixed_jaw', fixedJawGeo, matWood));
  fixedJawMesh.position.set(0, L.riserTopY - 0.010 * S, 0);
  animGroup.add(fixedJawMesh);
  fixedJawGeo.dispose();

  // Rear stabilizing gusset & spine plate (for back_34 detail)
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.076 * S, 0], [-0.056 * S, 0], [-0.056 * S, 0.075 * S], [-0.105 * S, 0.012 * S]
  ], 0.038 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const gussetMesh = markNamedPart(makeMesh('clamp_rear_gusset', gussetGeo, matWoodDark));
  gussetMesh.position.set(0, L.baseTopY - 0.004 * S, 0);
  animGroup.add(gussetMesh);
  gussetGeo.dispose();

  const rearSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.jawH * 0.56, 0.010 * S, 0.003 * S, 1, 2.8));
  const rearSpineMesh = makeMesh('clamp_rear_spine_plate', rearSpineGeo, matHardware);
  rearSpineMesh.position.set(0, L.riserTopY + L.jawH * 0.34, -0.076 * S);
  rearSpineMesh.rotation.x = 0.05;
  animGroup.add(rearSpineMesh);
  rearSpineGeo.dispose();

  // Fixed jaw leather grip pad
  const padH = L.jawH * 0.14;
  const padGeo = makeRoundedBox(L.jawW - 0.006 * S, padH, 0.0045 * S, 0.002 * S, 1, 2.2);
  const fixedPadMesh = markNamedPart(makeMesh('clamp_pad_fixed', padGeo, matPadLeather));
  fixedPadMesh.position.set(0, L.jawTopY - padH * 0.52, -0.0072 * S);
  animGroup.add(fixedPadMesh);

  // --- Brass Barrel Hinge Assembly ---
  const hingeBarrelGeo = makeLatheProfile([
    [0, -L.jawW * 0.54], [0.012 * S, -L.jawW * 0.54], [0.012 * S, L.jawW * 0.54], [0, L.jawW * 0.54]
  ], 14);
  const hingeBarrel = markNamedPart(makeMesh('clamp_hinge_barrel', hingeBarrelGeo, matHardware));
  hingeBarrel.rotation.z = -Math.PI * 0.5;
  hingeBarrel.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -L.jawW * 0.62], [L.rPin, -L.jawW * 0.62], [L.rPin, L.jawW * 0.62], [0, L.jawW * 0.62]
  ], 10);
  const hingePin = makeMesh('clamp_hinge_pin', hingePinGeo, matSteel);
  hingePin.rotation.z = -Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const hingeLeafBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jawW * 0.96, 0.009 * S, 0.036 * S, 0.003 * S, 1, 2.6));
  const hingeLeafBase = makeMesh('clamp_hinge_leaf_base', hingeLeafBaseGeo, matHardware);
  hingeLeafBase.position.set(0, L.riserTopY + 0.003 * S, L.hingeZ + 0.014 * S);
  animGroup.add(hingeLeafBase);
  hingeLeafBaseGeo.dispose();

  // --- Articulated Hinged Front Jaw (+Z side, Zeroed Rest Pose) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'jaw_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 32] },
    defaultOpenRatio: openAmount
  }));
  const openRad = openAmount * 0.48;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openRad, 0, 0] });

  const dyHinge = L.hingeY - L.riserTopY;
  const hingedJawProfile = [
    [0.016 * S - L.hingeZ, -dyHinge + 0.002 * S],
    [0.072 * S - L.hingeZ, -dyHinge + 0.002 * S],
    [0.078 * S - L.hingeZ, L.jawH * 0.36 - dyHinge],
    [0.064 * S - L.hingeZ, L.jawH * 0.72 - dyHinge],
    [0.034 * S - L.hingeZ, L.jawH - dyHinge],
    [0.009 * S - L.hingeZ, L.jawH - dyHinge],
    [0.009 * S - L.hingeZ, L.jawH * 0.89 - dyHinge],
    [0.026 * S - L.hingeZ, L.jawH * 0.78 - dyHinge],
    [0.036 * S - L.hingeZ, L.jawH * 0.44 - dyHinge]
  ];
  const hingedJawGeo = makeBeveledExtrude(hingedJawProfile, L.jawW, 0.007 * S, {
    axis: 'x', cornerRadius: 0.008 * S, cornerSegments: 3, bevelSegments: 2
  });
  const hingedJawMesh = markNamedPart(makeMesh('clamp_hinged_jaw', hingedJawGeo, matWood));
  leverOffset.add(hingedJawMesh);
  hingedJawGeo.dispose();

  const hingedPadMesh = markNamedPart(makeMesh('clamp_pad_hinged', padGeo, matPadLeather));
  hingedPadMesh.position.set(0, L.jawH - dyHinge - padH * 0.52, 0.0072 * S - L.hingeZ);
  leverOffset.add(hingedPadMesh);
  padGeo.dispose();

  const hingeLeafJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jawW * 0.94, 0.042 * S, 0.009 * S, 0.003 * S, 1, 2.6));
  const hingeLeafJaw = makeMesh('clamp_hinge_leaf_jaw', hingeLeafJawGeo, matHardware);
  hingeLeafJaw.position.set(0, 0.020 * S, 0.074 * S - L.hingeZ);
  leverOffset.add(hingeLeafJaw);
  hingeLeafJawGeo.dispose();

  // --- Horizontal Brass Tension Bolt, Spring & Wingnut ---
  const boltLen = 0.215 * S;
  const boltPairs = [[0, -0.095 * S], [L.rBolt, -0.095 * S]];
  const threadSteps = 14;
  for (let i = 0; i <= threadSteps; i++) {
    const zt = -0.082 * S + (i / threadSteps) * (boltLen - 0.022 * S);
    const rad = i % 2 === 0 ? L.rBolt * 1.12 : L.rBolt * 0.88;
    boltPairs.push([rad, zt]);
  }
  boltPairs.push([L.rBolt * 0.85, -0.095 * S + boltLen], [0, -0.095 * S + boltLen]);
  const boltGeo = makeLatheProfile(boltPairs, 12);
  const boltMesh = markNamedPart(makeMesh('clamp_tension_bolt', boltGeo, matSteel));
  boltMesh.rotation.x = Math.PI * 0.5;
  boltMesh.position.set(0, L.boltY, 0);
  animGroup.add(boltMesh);
  boltGeo.dispose();

  // Compression spring around bolt between the two jaws
  const springPts = [];
  const springTurns = 5;
  const springSamples = 40;
  const rSpring = L.rBolt * 1.65;
  for (let i = 0; i <= springSamples; i++) {
    const t = i / springSamples;
    const ang = t * springTurns * Math.PI * 2;
    const pz = -0.032 * S + t * 0.064 * S;
    springPts.push([Math.cos(ang) * rSpring, L.boltY + Math.sin(ang) * rSpring, pz]);
  }
  const springGeo = makeTaperedTube(springPts, 0.0026 * S, 36, 6);
  const springMesh = markNamedPart(makeMesh('clamp_return_spring', springGeo, matSteel));
  animGroup.add(springMesh);
  springGeo.dispose();

  // Rear brass washer & hex lock nut on fixed jaw
  const washerGeo = makeLatheProfile([
    [0, -0.004 * S], [0.020 * S, -0.004 * S], [0.020 * S, 0.004 * S], [0, 0.004 * S]
  ], 14);
  const rearWasher = makeMesh('clamp_washer_rear', washerGeo, matHardware);
  rearWasher.rotation.x = Math.PI * 0.5;
  rearWasher.position.set(0, L.boltY, -0.080 * S);
  animGroup.add(rearWasher);

  const rearNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.009 * S], [0.015 * S, -0.009 * S], [0.015 * S, 0.009 * S], [0, 0.009 * S]
  ], 6));
  const rearNut = makeMesh('clamp_nut_rear', rearNutGeo, matHardware);
  rearNut.rotation.x = Math.PI * 0.5;
  rearNut.position.set(0, L.boltY, -0.091 * S);
  animGroup.add(rearNut);
  rearNutGeo.dispose();

  // Front brass washer & ergonomic rotating wingnut on hinged jaw side
  const boltFrontZ = 0.086 * S + openAmount * 0.022 * S;
  const frontWasher = makeMesh('clamp_washer_front', washerGeo, matHardware);
  frontWasher.rotation.x = Math.PI * 0.5;
  frontWasher.position.set(0, L.boltY, boltFrontZ - 0.010 * S);
  animGroup.add(frontWasher);
  washerGeo.dispose();

  const wingnutPivot = markNamedPart(mountPivotAtLocal('wingnut_pivot', animGroup, [0, L.boltY, boltFrontZ], {
    role: 'tension_wingnut',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const wingnutOffset = makeOffsetGroup(wingnutPivot, 'wingnut_spin_offset', { rot: [0, 0, openAmount * 2.4] });

  const wingHubGeo = makeLatheProfile([
    [0, -0.012 * S], [0.015 * S, -0.012 * S], [0.016 * S, 0.006 * S], [0.012 * S, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const wingHub = makeMesh('clamp_wingnut_hub', wingHubGeo, matHardware);
  wingHub.rotation.x = Math.PI * 0.5;
  wingnutOffset.add(wingHub);
  wingHubGeo.dispose();

  const wingEarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.008 * S, -0.010 * S], [0.044 * S, -0.006 * S], [0.048 * S, 0.018 * S], [0.022 * S, 0.026 * S], [0.008 * S, 0.010 * S]
  ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  for (const [idx, sgn] of [[1, 1], [2, -1]]) {
    const ear = makeMesh(`clamp_wingnut_ear_${idx}`, wingEarGeo, matHardware);
    ear.position.set(0, 0, 0.004 * S);
    if (sgn < 0) ear.rotation.y = Math.PI;
    wingnutOffset.add(ear);
  }
  wingEarGeo.dispose();

  // --- Recessed Side Tool Tray (-X wing) with Thread Spool & Magnetic Needle Bar ---
  const trayW = 0.125 * S;
  const trayH = 0.024 * S;
  const trayD = 0.185 * S;
  const trayX = -L.baseW * 0.34;
  const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.014 * S, trayH * 0.65, 0.005 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('clamp_tool_tray', trayGeo, matWoodDark));
  trayMesh.position.set(trayX, L.baseTopY + trayH * 0.5 - 0.004 * S, 0.01 * S);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  // Waxed linen thread spool sitting inside tray
  const spoolH = 0.044 * S;
  const spoolCoreGeo = makeLatheProfile([
    [0, 0], [L.rSpool, 0], [L.rSpool, 0.006 * S], [L.rSpool * 0.52, 0.008 * S],
    [L.rSpool * 0.52, spoolH - 0.008 * S], [L.rSpool, spoolH - 0.006 * S], [L.rSpool, spoolH], [0, spoolH]
  ], 14);
  const spoolMesh = markNamedPart(makeMesh('clamp_thread_spool', spoolCoreGeo, matWood));
  spoolMesh.position.set(trayX, L.baseTopY + 0.004 * S, -0.028 * S);
  animGroup.add(spoolMesh);
  spoolCoreGeo.dispose();

  const threadWrapGeo = makeLatheProfile([
    [0, 0.006 * S], [L.rSpool * 0.90, 0.008 * S], [L.rSpool * 0.96, spoolH * 0.5],
    [L.rSpool * 0.90, spoolH - 0.008 * S], [0, spoolH - 0.006 * S]
  ], 14);
  const threadWrap = makeMesh('clamp_thread_wrap', threadWrapGeo, matThread);
  threadWrap.position.set(trayX, L.baseTopY + 0.004 * S, -0.028 * S);
  animGroup.add(threadWrap);
  threadWrapGeo.dispose();

  // Brass magnetic needle keeper & twin harness needles on front-left of tray
  const magnetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.5));
  const magnetBar = markNamedPart(makeMesh('clamp_magnet_bar', magnetGeo, matHardware));
  magnetBar.position.set(trayX, L.baseTopY + 0.009 * S, 0.048 * S);
  animGroup.add(magnetBar);
  magnetGeo.dispose();

  const needleY = L.baseTopY + 0.016 * S;
  makeStrutBetween('clamp_needle_1', [trayX - 0.028 * S, needleY, 0.043 * S], [trayX + 0.032 * S, needleY, 0.046 * S], [0.0018 * S, 0.0008 * S], matSteel, { radialSeg: 6, parent: animGroup });
  makeStrutBetween('clamp_needle_2', [trayX - 0.026 * S, needleY, 0.053 * S], [trayX + 0.030 * S, needleY, 0.051 * S], [0.0018 * S, 0.0008 * S], matSteel, { radialSeg: 6, parent: animGroup });

  // --- Rear Clip-On Artisan Work Lamp (Localized Night Affordance) ---
  const lampClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.024 * S, 0.004 * S, 1, 2.6));
  const lampClip = markNamedPart(makeMesh('clamp_lamp_clip', lampClipGeo, matHardware));
  lampClip.position.set(-L.jawW * 0.34, L.riserTopY + L.jawH * 0.70, -0.066 * S);
  animGroup.add(lampClip);
  lampClipGeo.dispose();

  const goosePts = [
    [-L.jawW * 0.34, L.riserTopY + L.jawH * 0.72, -0.068 * S],
    [-L.jawW * 0.56, L.jawTopY + 0.025 * S, -0.072 * S],
    [-L.jawW * 0.36, L.jawTopY + 0.095 * S, -0.044 * S],
    [-L.jawW * 0.14, L.jawTopY + 0.092 * S, -0.018 * S]
  ];
  const gooseGeo = makeTaperedTube(goosePts, [0.0055 * S, 0.005 * S, 0.0045 * S, 0.0045 * S], 18, 8);
  const gooseMesh = markNamedPart(makeMesh('clamp_lamp_arm', gooseGeo, matHardware));
  animGroup.add(gooseMesh);
  gooseGeo.dispose();

  const shadeGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [L.rLamp * 0.72, 0.016 * S], [L.rLamp, 0.034 * S],
    [L.rLamp * 0.86, 0.034 * S], [L.rLamp * 0.58, 0.016 * S], [0, 0.008 * S]
  ], 14);
  const lampShade = markNamedPart(makeMesh('clamp_lamp_shade', shadeGeo, matHardware));
  lampShade.position.set(-L.jawW * 0.12, L.jawTopY + 0.090 * S, -0.016 * S);
  lampShade.rotation.set(2.55, 0, -0.35);
  animGroup.add(lampShade);
  shadeGeo.dispose();

  const lensGeo = new THREE.SphereGeometry(L.rLamp * 0.62, 12, 8);
  const lampLens = markNamedPart(makeMesh('clamp_lamp_lens', lensGeo, matLampGlow, false));
  lampLens.position.set(-L.jawW * 0.08, L.jawTopY + 0.074 * S, -0.002 * S);
  lampLens.scale.set(1.0, 0.62, 1.0);
  animGroup.add(lampLens);
  lensGeo.dispose();

  // --- Structure Toggle: Clamped Leather Workpiece, Saddle Stitches & Stitching Awl ---
  if (hasWorkpiece) {
    const workW = L.jawW * 1.48;
    const workH = 0.092 * S;
    const workGeo = makeRoundedBox(workW, workH, 0.006 * S, 0.0025 * S, { segments: 2, smoothness: 2.2 });
    const workMesh = markNamedPart(makeMesh('clamp_leather_workpiece', workGeo, matWorkLeather));
    workMesh.position.set(0.006 * S, L.jawTopY + workH * 0.24, 0);
    workMesh.rotation.z = (rand() - 0.5) * 0.03;
    animGroup.add(workMesh);
    workGeo.dispose();

    const stitchGeo = makeRoundedBox(0.010 * S, 0.0035 * S, 0.0085 * S, 0.0012 * S, 1, 2.0);
    for (let si = 0; si < 5; si++) {
      const sx = -workW * 0.34 + si * (workW * 0.17);
      const stitch = makeMesh(`clamp_saddle_stitch_${si + 1}`, stitchGeo, matThread);
      stitch.position.set(0.006 * S + sx, L.jawTopY + workH * 0.56, 0);
      stitch.rotation.z = 0.22;
      animGroup.add(stitch);
    }
    stitchGeo.dispose();

    // Resting diamond stitching awl on right base wing
    const awlX = L.baseW * 0.32;
    const awlY = L.baseTopY + 0.015 * S;
    const awlHandleGeo = makeLatheProfile([
      [0, -0.048 * S], [0.009 * S, -0.046 * S], [0.015 * S, -0.018 * S],
      [0.013 * S, 0.016 * S], [0.008 * S, 0.034 * S], [0, 0.034 * S]
    ], 12);
    const awlHandle = markNamedPart(makeMesh('clamp_awl_handle', awlHandleGeo, matWoodDark));
    awlHandle.position.set(awlX, awlY, -0.018 * S);
    awlHandle.rotation.set(Math.PI * 0.5, 0.18, 0);
    animGroup.add(awlHandle);
    awlHandleGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, 0], [0.0085 * S, 0], [0.0072 * S, 0.014 * S], [0, 0.014 * S]
    ], 10);
    const awlFerrule = makeMesh('clamp_awl_ferrule', ferruleGeo, matHardware);
    awlFerrule.position.set(awlX + 0.006 * S, awlY, 0.016 * S);
    awlFerrule.rotation.set(Math.PI * 0.5, 0.18, 0);
    animGroup.add(awlFerrule);
    ferruleGeo.dispose();

    makeStrutBetween(
      'clamp_awl_blade',
      [awlX + 0.008 * S, awlY, 0.026 * S],
      [awlX + 0.017 * S, awlY, 0.076 * S],
      [0.0024 * S, 0.0006 * S],
      matSteel,
      { radialSeg: 6, parent: animGroup }
    );
  }

  // --- Right Wing Brass Reinforcing Rail & Rivets (Balances Tray & Details Back/Top Views) ---
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.010 * S, L.baseD * 0.72, 0.003 * S, 1, 2.5));
  const rightRail = makeMesh('clamp_right_guard_rail', railGeo, matHardware);
  rightRail.position.set(L.baseW * 0.45, L.baseTopY + 0.003 * S, 0);
  animGroup.add(rightRail);
  railGeo.dispose();

  for (const sz of [-1, 1]) {
    const railRivet = makeMesh(`clamp_rail_rivet_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matHardware);
    railRivet.position.set(L.baseW * 0.45, L.baseTopY + 0.009 * S, sz * L.baseD * 0.28);
    animGroup.add(railRivet);
  }
  rivetGeo.dispose();

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.jawClampY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.jawTopY, -0.021 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.34, L.baseTopY, 0.02 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });

  addAutoCollider([baseMesh, riserMesh, trayMesh], {
    name: 'col_clamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([fixedJawMesh, hingedJawMesh], {
    name: 'col_clamp_jaws',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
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