// Asset: leather_stitching_pony | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'leather_stitching_pony',
  name: 'Leather Stitching Pony',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'crafting_station', 'articulated_clamp', 'customizable_colorway'],
  sceneTags: ['leathercraft', 'stitching', 'pony', 'workbench', 'crafting', 'artisan', 'wood', 'tool'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Between the leather-lined clamping jaws for mounting leatherwork or crafting VFX',
    top_stack: 'Left wooden deck wing for placing beeswax blocks, punches, or small props',
    slot_1: 'Right leather tool mat for holding awls, spools, or stitching needles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'maple_copper', 'ebony_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jawHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.02
    },
    hasLeatherWorkpiece: {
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
      label: 'Walnut Saddler Pony',
      values: { colorway: 'walnut_brass', accentColor: '', jawHeight: 0.48, hasLeatherWorkpiece: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bench Pony',
      values: { colorway: 'maple_copper', accentColor: '', jawHeight: 0.38, hasLeatherWorkpiece: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Master Saddler',
      values: { colorway: 'walnut_brass', accentColor: '#C93B4B', jawHeight: 0.62, hasLeatherWorkpiece: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Atelier Lamp',
      values: { colorway: 'ebony_steel', accentColor: '#FF9E2C', jawHeight: 0.52, hasLeatherWorkpiece: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Empty Clamp',
      values: { colorway: 'maple_copper', accentColor: '#3B8C5A', jawHeight: 0.44, hasLeatherWorkpiece: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'leather_punch_mallet',
    'artisan_waxed_thread_rack',
    'cobbler_skiving_knife',
    'leatherworker_tool_roll'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeRecessedPanel, makeTaperedTube, makeCogPoints, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'maple_copper', 'ebony_steel'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jawHeight = clamp(options.jawHeight, 0.38, 0.62, 0.48);
  const hasLeatherWorkpiece = options.hasLeatherWorkpiece !== undefined ? Boolean(options.hasLeatherWorkpiece) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, jawHeight, hasLeatherWorkpiece, openAmount, nightMode, scale: scaleVal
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
    walnut_brass: { wood: '#7D4E2D', woodDark: '#54321B', pad: '#4A2E1B', work: '#9E562A', metal: '#D4A24C', steel: '#B8C4D0', thread: '#F5E6C8', lamp: '#FF9E2C' },
    maple_copper: { wood: '#B88958', woodDark: '#875D34', pad: '#5C3A24', work: '#7A3E2E', metal: '#C97A4B', steel: '#AEB9C4', thread: '#FFF4DC', lamp: '#FFB347' },
    ebony_steel:  { wood: '#473B35', woodDark: '#2E2622', pad: '#362720', work: '#6B3626', metal: '#9AA6B4', steel: '#C5CFD9', thread: '#E8D8B5', lamp: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const workHex = resolveHex(accentColor, pal.work);
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const footH = 0.018 * S;
  const baseW = 0.66 * S;
  const baseH = 0.044 * S;
  const baseD = 0.28 * S;
  const baseTopY = footH + baseH;
  const saddleW = 0.165 * S;
  const saddleH = 0.046 * S;
  const saddleD = 0.168 * S;
  const jawW = 0.118 * S;
  const jawH = jawHeight * S;
  const jawHingeY = baseTopY + saddleH * 0.72;
  const jawHingeZ = 0.036 * S;
  const rodY = baseTopY + jawH * 0.45;
  const rFoot = 0.022 * S;
  const rRod = 0.011 * S;
  const rKnob = 0.032 * S;
  const rDish = 0.042 * S;
  const rSpool = 0.026 * S;
  const rLamp = 0.022 * S;
  const rRivet = 0.0065 * S;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, baseTopY,
    saddleW, saddleH, saddleD, jawW, jawH,
    jawHingeY, jawHingeZ, rodY,
    rFoot, rRod, rKnob, rDish, rSpool, rLamp, rRivet,
    hasLeatherWorkpiece
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_pony_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_pony_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matLeatherPad = makeMat('mat_pony_leather_pad', 'secondary_trim', {
    color: pal.pad, roughness: 0.78, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matLeatherWork = makeMat('mat_pony_leather_work', 'cloth_accent', {
    color: workHex, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matRubber = makeMat('mat_pony_rubber', 'secondary_trim', {
    color: '#2F343C', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_pony_brass', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_pony_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matThread = makeMat('mat_pony_thread', 'cloth_accent', {
    color: pal.thread, roughness: 0.82, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
  });
  const matLampLens = makeMat('mat_pony_lamp_lens', 'emissive_core', {
    color: lampHex, roughness: 0.12, metalness: 0.12,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const wHex = rHex(applied.accentColor, p.work);
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_pony_wood) matByName.mat_pony_wood.color.set(p.wood);
    if (matByName.mat_pony_wood_dark) matByName.mat_pony_wood_dark.color.set(p.woodDark);
    if (matByName.mat_pony_leather_pad) matByName.mat_pony_leather_pad.color.set(p.pad);
    if (matByName.mat_pony_leather_work) matByName.mat_pony_leather_work.color.set(wHex);
    if (matByName.mat_pony_brass) matByName.mat_pony_brass.color.set(p.metal);
    if (matByName.mat_pony_steel) matByName.mat_pony_steel.color.set(p.steel);
    if (matByName.mat_pony_thread) matByName.mat_pony_thread.color.set(p.thread);
    if (matByName.mat_pony_lamp_lens) {
      matByName.mat_pony_lamp_lens.color.set(lHex);
      setDayEmissive(matByName.mat_pony_lamp_lens, lHex, 0.16);
      setNightEmissive(matByName.mat_pony_lamp_lens, lHex, 1.45);
    }
  });

  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.012 * S, 2, smoothVal));
  const baseMesh = markNamedPart(makeMesh('pony_base_plank', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.45], [L.rFoot * 0.88, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pony_rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.055 * S), 0, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.saddleW, L.saddleH, L.saddleD, 0.009 * S, 2, smoothVal, 0.94));
  const saddleMesh = markNamedPart(makeMesh('pony_saddle_block', saddleGeo, matWoodDark));
  saddleMesh.position.set(0, L.baseTopY + L.saddleH * 0.5 - 0.006 * S, 0);
  animGroup.add(saddleMesh);
  saddleGeo.dispose();

  const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.saddleH * 0.72, L.saddleD * 0.86, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const brace = makeMesh(`pony_saddle_strap_${sx > 0 ? 'l' : 'r'}`, braceGeo, matBrass);
    brace.position.set(sx * (L.saddleW * 0.5 + 0.002 * S), L.baseTopY + L.saddleH * 0.36, 0);
    animGroup.add(brace);
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`pony_saddle_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.saddleW * 0.5 + 0.011 * S), L.baseTopY + L.saddleH * 0.38, sz * L.saddleD * 0.28);
      animGroup.add(rv);
    }
  }
  braceGeo.dispose();

  const fixedProfile = [
    [-0.068 * S, 0],
    [-0.016 * S, 0],
    [-0.014 * S, L.jawH * 0.36],
    [-0.012 * S, L.jawH * 0.72],
    [-0.009 * S, L.jawH * 0.96],
    [-0.020 * S, L.jawH],
    [-0.044 * S, L.jawH * 0.92],
    [-0.056 * S, L.jawH * 0.54],
    [-0.068 * S, L.jawH * 0.20]
  ];
  const jawFixedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fixedProfile, L.jawW, 0.007 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const jawFixedMesh = markNamedPart(makeMesh('pony_jaw_fixed', jawFixedGeo, matWood));
  jawFixedMesh.position.set(0, L.baseTopY + 0.012 * S, 0);
  animGroup.add(jawFixedMesh);
  jawFixedGeo.dispose();

  const padH = 0.095 * S;
  const padThick = 0.012 * S;
  const fixedPadGeo = makeRoundedBox(L.jawW + 0.008 * S, padH, padThick, 0.004 * S, 1, 2.4);
  const fixedPad = markNamedPart(makeMesh('pony_jaw_pad_fixed', fixedPadGeo, matLeatherPad));
  fixedPad.position.set(0, L.baseTopY + L.jawH - padH * 0.48, -0.012 * S);
  animGroup.add(fixedPad);

  const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', animGroup, [0, L.jawHingeY, L.jawHingeZ], {
    role: 'clamp_jaw_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 32] },
    defaultOpenRatio: openAmount
  }));
  const jawOffset = makeOffsetGroup(jawPivot, 'jaw_open_offset', { rot: [openAmount * 0.36, 0, 0] });

  const hingePinGeo = makeLatheProfile([
    [0, -L.jawW * 0.56], [0.011 * S, -L.jawW * 0.56], [0.011 * S, L.jawW * 0.56], [0, L.jawW * 0.56]
  ], 10);
  const hingePin = makeMesh('pony_hinge_barrel', hingePinGeo, matBrass);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.jawHingeY, L.jawHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jawW * 0.86, 0.032 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  const hingeLeafBase = makeMesh('pony_hinge_leaf_base', hingeLeafGeo, matBrass);
  hingeLeafBase.position.set(0, L.jawHingeY - 0.014 * S, L.jawHingeZ + 0.012 * S);
  animGroup.add(hingeLeafBase);

  const movH = L.jawH - (L.jawHingeY - L.baseTopY) + 0.012 * S;
  const movProfile = [
    [-0.018 * S, 0],
    [0.032 * S, 0],
    [0.030 * S, movH * 0.24],
    [0.020 * S, movH * 0.58],
    [0.010 * S, movH * 0.92],
    [-0.014 * S, movH],
    [-0.025 * S, movH * 0.96],
    [-0.021 * S, movH * 0.68],
    [-0.018 * S, movH * 0.30]
  ];
  const jawMovGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(movProfile, L.jawW, 0.007 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const jawMovMesh = markNamedPart(makeMesh('pony_jaw_movable', jawMovGeo, matWood));
  jawOffset.add(jawMovMesh);
  jawMovGeo.dispose();

  const hingeLeafJaw = makeMesh('pony_hinge_leaf_jaw', hingeLeafGeo, matBrass);
  hingeLeafJaw.position.set(0, 0.020 * S, 0.030 * S);
  jawOffset.add(hingeLeafJaw);
  hingeLeafGeo.dispose();

  const movPad = markNamedPart(makeMesh('pony_jaw_pad_movable', fixedPadGeo, matLeatherPad));
  movPad.position.set(0, movH - padH * 0.48, -0.022 * S);
  jawOffset.add(movPad);
  fixedPadGeo.dispose();

  const rodLen = 0.20 * S;
  const rodGeo = makeLatheProfile([
    [0, -rodLen * 0.5], [L.rRod, -rodLen * 0.5], [L.rRod, rodLen * 0.5], [0, rodLen * 0.5]
  ], 10);
  const tensionRod = markNamedPart(makeMesh('pony_tension_rod', rodGeo, matSteel));
  tensionRod.rotation.x = Math.PI * 0.5;
  tensionRod.position.set(0, L.rodY, 0.006 * S);
  animGroup.add(tensionRod);
  rodGeo.dispose();

  const washerGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.008 * S], [0.016 * S, 0.012 * S], [0.016 * S, 0.026 * S], [0.009 * S, 0.032 * S], [0, 0.032 * S]
  ], 12);
  const rearAcorn = markNamedPart(makeMesh('pony_rear_acorn_nut', washerGeo, matBrass));
  rearAcorn.rotation.x = -Math.PI * 0.5;
  rearAcorn.position.set(0, L.rodY, -0.064 * S);
  animGroup.add(rearAcorn);
  washerGeo.dispose();

  const knobPts = makeCogPoints(12, L.rKnob, L.rKnob * 0.84, 0.52);
  const knobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(knobPts, 0.020 * S, 0.004 * S, {
    axis: 'z', bevelSegments: 1
  }));
  const frontKnob = markNamedPart(makeMesh('pony_knurled_knob', knobGeo, matBrass));
  frontKnob.position.set(0, L.rodY, 0.088 * S);
  animGroup.add(frontKnob);
  knobGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.rodY, 0.106 * S], {
    role: 'quick_release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-75, 15] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, -openAmount * 1.15] });

  const camHubGeo = makeRoundedBox(0.030 * S, 0.030 * S, 0.026 * S, 0.007 * S, 1, 2.6);
  const camHub = makeMesh('pony_cam_hub', camHubGeo, matBrass);
  leverOffset.add(camHub);
  camHubGeo.dispose();

  const leverArm = makeStrutBetween('pony_cam_lever_arm', [0, 0, 0], [0.095 * S, -0.042 * S, 0.008 * S], [0.008 * S, 0.006 * S], matBrass, {
    embed: 0.008 * S, radialSeg: 10, parent: leverOffset
  });
  leverArm.name = 'pony_cam_lever_arm';

  const handleTipGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0.004 * S], [0.016 * S, 0.024 * S], [0.014 * S, 0.052 * S], [0.007 * S, 0.064 * S], [0, 0.066 * S]
  ], 12);
  const handleTip = markNamedPart(makeMesh('pony_lever_handle', handleTipGeo, matWoodDark));
  handleTip.position.set(0.092 * S, -0.041 * S, 0.008 * S);
  handleTip.rotation.z = -Math.PI * 0.5 - 0.42;
  leverOffset.add(handleTip);
  handleTipGeo.dispose();

  const lampMountPos = [-L.jawW * 0.5, L.baseTopY + L.jawH * 0.68, -0.038 * S];
  const lampClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.040 * S, 0.034 * S, 0.006 * S, 1, 2.6));
  const lampClamp = makeMesh('pony_lamp_clamp', lampClampGeo, matBrass);
  lampClamp.position.set(lampMountPos[0] - 0.006 * S, lampMountPos[1], lampMountPos[2]);
  animGroup.add(lampClamp);
  lampClampGeo.dispose();

  const lampNeckPts = [
    [lampMountPos[0] - 0.010 * S, lampMountPos[1] + 0.010 * S, lampMountPos[2]],
    [lampMountPos[0] - 0.055 * S, lampMountPos[1] + 0.095 * S, lampMountPos[2] - 0.012 * S],
    [lampMountPos[0] - 0.042 * S, L.baseTopY + L.jawH + 0.105 * S, -0.005 * S],
    [-0.018 * S, L.baseTopY + L.jawH + 0.118 * S, 0.004 * S]
  ];
  const lampNeckGeo = makeTaperedTube(lampNeckPts, [0.007 * S, 0.006 * S, 0.0055 * S, 0.006 * S], 14, 8);
  const lampNeck = markNamedPart(makeMesh('pony_lamp_gooseneck', lampNeckGeo, matBrass));
  animGroup.add(lampNeck);
  lampNeckGeo.dispose();

  const lampHeadGeo = makeLatheProfile([
    [0, 0.036 * S], [0.012 * S, 0.034 * S], [L.rLamp * 0.85, 0.016 * S], [L.rLamp, 0], [L.rLamp * 0.86, -0.004 * S], [0, -0.004 * S]
  ], 14);
  const lampHead = markNamedPart(makeMesh('pony_lamp_shade', lampHeadGeo, matBrass));
  lampHead.position.set(-0.014 * S, L.baseTopY + L.jawH + 0.108 * S, 0.006 * S);
  lampHead.rotation.set(0.18, 0, -0.32);
  animGroup.add(lampHead);
  lampHeadGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, 0], [L.rLamp * 0.78, 0], [L.rLamp * 0.62, -0.008 * S], [0, -0.010 * S]
  ], 12);
  const lampLens = markNamedPart(makeMesh('pony_lamp_lens', lensGeo, matLampLens, false));
  lampLens.position.set(-0.012 * S, L.baseTopY + L.jawH + 0.104 * S, 0.007 * S);
  lampLens.rotation.set(0.18, 0, -0.32);
  animGroup.add(lampLens);
  lensGeo.dispose();

  const matTrayGeo = makeRoundedBox(0.185 * S, 0.010 * S, 0.195 * S, 0.004 * S, 1, 2.4);
  const leatherTray = markNamedPart(makeMesh('pony_tool_mat', matTrayGeo, matLeatherPad));
  leatherTray.position.set(L.baseW * 0.5 - 0.125 * S, L.baseTopY + 0.004 * S, 0);
  animGroup.add(leatherTray);
  matTrayGeo.dispose();

  const dishGeo = makeRecessedPanel(L.rDish * 2.1, 0.022 * S, L.rDish * 2.1, 0.010 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' });
  const needleDish = markNamedPart(makeMesh('pony_magnet_dish', dishGeo, matBrass));
  needleDish.position.set(L.baseW * 0.5 - 0.088 * S, L.baseTopY + 0.018 * S, -0.042 * S);
  animGroup.add(needleDish);
  dishGeo.dispose();

  if (L.hasLeatherWorkpiece) {
    const workW = L.jawW * 1.18;
    const workH = 0.135 * S;
    const workD = 0.014 * S;
    const workGeo = makeRoundedBox(workW, workH, workD, 0.004 * S, 1, 2.4);
    const workMesh = markNamedPart(makeMesh('pony_leather_workpiece', workGeo, matLeatherWork));
    workMesh.position.set(0, L.baseTopY + L.jawH + 0.018 * S, 0.002 * S);
    animGroup.add(workMesh);
    workGeo.dispose();

    const stitchGeo = makeRoundedBox(workW * 0.84, 0.005 * S, workD + 0.004 * S, 0.002 * S, 1, 2.2);
    const stitchLine = makeMesh('pony_saddle_stitch_seam', stitchGeo, matThread);
    stitchLine.position.set(0, L.baseTopY + L.jawH + 0.068 * S, 0.002 * S);
    animGroup.add(stitchLine);
    stitchGeo.dispose();

    const snapGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.006 * S, 10);
    const snapBtn = makeMesh('pony_wallet_snap', snapGeo, matBrass);
    snapBtn.rotation.x = Math.PI * 0.5;
    snapBtn.position.set(0, L.baseTopY + L.jawH + 0.042 * S, 0.010 * S);
    animGroup.add(snapBtn);
    snapGeo.dispose();

    const needleGeo = new THREE.CylinderGeometry(0.0022 * S, 0.0012 * S, 0.072 * S, 6);
    for (const [idx, sz] of [[-1, -1], [1, 1]]) {
      const needle = makeMesh(`pony_harness_needle_${idx > 0 ? 'f' : 'b'}`, needleGeo, matSteel);
      needle.position.set(0.028 * S, L.baseTopY + L.jawH + 0.068 * S, 0.002 * S + sz * 0.032 * S);
      needle.rotation.set(sz * 1.12, 0, -0.22);
      animGroup.add(needle);

      const threadGeo = makeTaperedTube([
        [0.028 * S, L.baseTopY + L.jawH + 0.068 * S, 0.002 * S + sz * 0.010 * S],
        [0.048 * S, L.baseTopY + L.jawH + 0.056 * S, 0.002 * S + sz * 0.052 * S],
        [0.072 * S, L.baseTopY + L.jawH + 0.022 * S, 0.002 * S + sz * 0.068 * S]
      ], 0.0024 * S, 10, 6);
      const threadTail = makeMesh(`pony_waxed_thread_${idx > 0 ? 'f' : 'b'}`, threadGeo, matThread);
      animGroup.add(threadTail);
      threadGeo.dispose();
    }
    needleGeo.dispose();

    const spoolCoreGeo = makeLatheProfile([
      [0, 0], [L.rSpool, 0], [L.rSpool, 0.009 * S], [L.rSpool * 0.58, 0.011 * S],
      [L.rSpool * 0.58, 0.052 * S], [L.rSpool, 0.054 * S], [L.rSpool, 0.063 * S], [0, 0.063 * S]
    ], 14);
    const spoolX = L.baseW * 0.5 - 0.168 * S;
    const spoolZ = 0.042 * S;
    const spoolMesh = markNamedPart(makeMesh('pony_thread_spool', spoolCoreGeo, matWoodDark));
    spoolMesh.position.set(spoolX, L.baseTopY + 0.008 * S, spoolZ);
    animGroup.add(spoolMesh);
    spoolCoreGeo.dispose();

    const threadWrapGeo = makeLatheProfile([
      [0, 0.011 * S], [L.rSpool * 0.88, 0.011 * S], [L.rSpool * 0.92, 0.032 * S], [L.rSpool * 0.88, 0.052 * S], [0, 0.052 * S]
    ], 14);
    const threadWrap = makeMesh('pony_thread_wrap', threadWrapGeo, matThread);
    threadWrap.position.set(spoolX, L.baseTopY + 0.008 * S, spoolZ);
    animGroup.add(threadWrap);
    threadWrapGeo.dispose();

    const awlHandleGeo = makeLatheProfile([
      [0, 0], [0.009 * S, 0.006 * S], [0.015 * S, 0.032 * S], [0.012 * S, 0.072 * S], [0.008 * S, 0.084 * S], [0, 0.084 * S]
    ], 12);
    const awlHandle = markNamedPart(makeMesh('pony_scratch_awl_handle', awlHandleGeo, matWoodDark));
    awlHandle.position.set(L.baseW * 0.5 - 0.145 * S, L.baseTopY + 0.022 * S, -0.048 * S);
    awlHandle.rotation.set(0, 0.18 + (rand() - 0.5) * 0.08, -Math.PI * 0.5);
    animGroup.add(awlHandle);
    awlHandleGeo.dispose();

    const awlBladeGeo = makeLatheProfile([
      [0, 0.082 * S], [0.005 * S, 0.082 * S], [0.004 * S, 0.095 * S], [0.0012 * S, 0.148 * S], [0, 0.150 * S]
    ], 8);
    const awlBlade = makeMesh('pony_scratch_awl_blade', awlBladeGeo, matSteel);
    awlBlade.position.copy(awlHandle.position);
    awlBlade.rotation.copy(awlHandle.rotation);
    animGroup.add(awlBlade);
    awlBladeGeo.dispose();
  }

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jawW * 0.68, 0.042 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  const backPlate = makeMesh('pony_rear_maker_plate', backPlateGeo, matBrass);
  backPlate.position.set(0, L.baseTopY + L.jawH * 0.24, -0.068 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();
  for (const sx of [-1, 1]) {
    const bpRivet = makeMesh(`pony_rear_plate_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    bpRivet.position.set(sx * L.jawW * 0.24, L.baseTopY + L.jawH * 0.24, -0.072 * S);
    animGroup.add(bpRivet);
  }
  rivetGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_pony_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2414';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D08A';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SADDLER CO.', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('pony_front_badge', baseMesh, matBadgeDecal, [0.16 * S, 0.032 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRulerDecal = makeCanvasDecal('mat_pony_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#C99848';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2414';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    for (let i = 1; i < 16; i += 1) {
      const tx = (w / 16) * i;
      const tickH = i % 4 === 0 ? h * 0.42 : h * 0.24;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, 6);
      ctx2d.lineTo(tx, 6 + tickH);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2B190C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'bottom';
    ctx2d.fillText('MM  5  10  15', w * 0.5, h - 8, w - 24);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.42 });

  mountSurfaceDecal('pony_deck_ruler', baseMesh, matRulerDecal, [0.16 * S, 0.042 * S], {
    face: '+y',
    offsetUV: [-L.baseW * 0.30, 0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  addSocket('interior_socket', animGroup, [0, L.baseTopY + L.jawH * 0.96, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [-L.baseW * 0.32, L.baseTopY, -0.025 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 - 0.125 * S, L.baseTopY + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_pony_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(jawFixedMesh, {
    name: 'col_pony_jaws',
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