// Asset: wooden_push_broom | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'wooden_push_broom',
  name: 'Wooden Push Broom',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'holdable_tool', 'workshop_prop', 'customizable_colorway'],
  sceneTags: ['workshop', 'broom', 'cleaning', 'wood', 'tool', 'prop', 'crafting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Primary two-handed wooden shaft grip point for character holding or rack mounting',
    hang_loop: 'Top pommel steel eyelet for hanging on a workshop pegboard or wall hook'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_oak',
      options: ['natural_oak', 'barn_cedar', 'industrial_ash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    headWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.60,
      min: 0.42,
      max: 0.84,
      step: 0.06
    },
    hasMetalBrace: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBumperGuards: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Natural Oak Workshop Broom',
      values: { colorway: 'natural_oak', accentColor: '', headWidth: 0.60, hasMetalBrace: true, hasBumperGuards: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cedar Shop Broom',
      values: { colorway: 'barn_cedar', accentColor: '', headWidth: 0.42, hasMetalBrace: false, hasBumperGuards: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy-Duty Wide Street Broom',
      values: { colorway: 'industrial_ash', accentColor: '', headWidth: 0.84, hasMetalBrace: true, hasBumperGuards: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night-Shift Hi-Vis Broom',
      values: { colorway: 'industrial_ash', accentColor: '#FF9E2C', headWidth: 0.66, hasMetalBrace: true, hasBumperGuards: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bumper-Guarded Cedar',
      values: { colorway: 'barn_cedar', accentColor: '#00E5FF', headWidth: 0.72, hasMetalBrace: false, hasBumperGuards: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'galvanized_mop_bucket',
    'wooden_dustpan_brush',
    'workshop_tool_rack',
    'heavy_wooden_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_oak', 'barn_cedar', 'industrial_ash'], 'natural_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const headWidth = clamp(options.headWidth, 0.42, 0.84, 0.60);
  const hasMetalBrace = options.hasMetalBrace !== undefined ? Boolean(options.hasMetalBrace) : true;
  const hasBumperGuards = options.hasBumperGuards !== undefined ? Boolean(options.hasBumperGuards) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, headWidth, hasMetalBrace, hasBumperGuards, nightMode, scale: scaleVal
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
    natural_oak:    { woodHead: '#9C6B3F', woodHandle: '#B58352', bristleOuter: '#C9A25B', bristleCore: '#7A542B', metal: '#4A525E', brass: '#D4A24C', rubber: '#323740', safety: '#FF9E2C' },
    barn_cedar:     { woodHead: '#7D452A', woodHandle: '#9A5B3A', bristleOuter: '#B88346', bristleCore: '#5E381E', metal: '#3B4049', brass: '#C9933B', rubber: '#2D2926', safety: '#FF6B4A' },
    industrial_ash: { woodHead: '#8A7B6A', woodHandle: '#A69784', bristleOuter: '#545B66', bristleCore: '#2E333B', metal: '#6E7A88', brass: '#B8C4D0', rubber: '#252930', safety: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_oak;
  const safetyHex = resolveHex(accentColor, pal.safety);

  const S = scaleVal;
  const headW = headWidth * S;
  const headH = 0.056 * S;
  const headD = 0.088 * S;
  const bristleH = 0.094 * S;
  const headCenterY = bristleH + headH * 0.5;
  const headTopY = bristleH + headH;
  const handleLen = 1.36 * S;
  const handleTiltRad = 0.19;
  const handleOriginY = headTopY - 0.008 * S;
  const rShaftBase = 0.0155 * S;
  const rShaftMid = 0.0168 * S;
  const rShaftTop = 0.0148 * S;
  const braceClampDist = 0.29 * S;
  const braceWingX = headW * 0.34;
  const clampWorldY = handleOriginY + braceClampDist * Math.cos(handleTiltRad);
  const clampWorldZ = -braceClampDist * Math.sin(handleTiltRad);
  const tuftCols = Math.max(5, Math.round(headWidth / 0.085));
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, headW, headH, headD, bristleH, headCenterY, headTopY,
    handleLen, handleTiltRad, handleOriginY,
    rShaftBase, rShaftMid, rShaftTop,
    braceClampDist, braceWingX, clampWorldY, clampWorldZ,
    tuftCols, smoothVal, hasMetalBrace, hasBumperGuards
  });

  const matWoodHead = makeMat('mat_broom_wood_head', 'wood_natural', {
    color: pal.woodHead, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodHandle = makeMat('mat_broom_wood_handle', 'wood_natural', {
    color: pal.woodHandle, roughness: 0.68, metalness: 0.02
  });
  const matBristleOuter = makeMat('mat_broom_bristle_outer', 'cloth_accent', {
    color: pal.bristleOuter, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
  });
  const matBristleCore = makeMat('mat_broom_bristle_core', 'cloth_accent', {
    color: pal.bristleCore, roughness: 0.90, metalness: 0.01, microKind: 'woven_basket'
  });
  const matMetal = makeMat('mat_broom_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_broom_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_broom_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.56, metalness: 0.04, microKind: 'rubber'
  });
  const matSafetyBand = makeMat('mat_broom_safety_band', 'emissive_core', {
    color: safetyHex, roughness: 0.22, metalness: 0.14,
    emissive: safetyHex, emissiveIntensity: nightMode ? 1.25 : 0.06,
    dayEmissive: safetyHex, dayEmissiveIntensity: 0.06,
    nightEmissive: safetyHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_oak;
    const sHex = rHex(applied.accentColor, p.safety);
    if (matByName.mat_broom_wood_head) matByName.mat_broom_wood_head.color.set(p.woodHead);
    if (matByName.mat_broom_wood_handle) matByName.mat_broom_wood_handle.color.set(p.woodHandle);
    if (matByName.mat_broom_bristle_outer) matByName.mat_broom_bristle_outer.color.set(p.bristleOuter);
    if (matByName.mat_broom_bristle_core) matByName.mat_broom_bristle_core.color.set(p.bristleCore);
    if (matByName.mat_broom_metal) matByName.mat_broom_metal.color.set(p.metal);
    if (matByName.mat_broom_brass) matByName.mat_broom_brass.color.set(p.brass);
    if (matByName.mat_broom_rubber) matByName.mat_broom_rubber.color.set(p.rubber);
    if (matByName.mat_broom_safety_band) {
      matByName.mat_broom_safety_band.color.set(sHex);
      setDayEmissive(matByName.mat_broom_safety_band, sHex, 0.06);
      setNightEmissive(matByName.mat_broom_safety_band, sHex, 1.25);
    }
  });

  const headGroup = markNamedPart(makeGroup('broom_head_group'));
  animGroup.add(headGroup);

  const headBlockGeo = makeRoundedBox(L.headW, L.headH, L.headD, 0.014 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 0.94
  });
  const headBlock = markNamedPart(makeMesh('broom_head_block', headBlockGeo, matWoodHead));
  headBlock.position.set(0, L.headCenterY, 0);
  headGroup.add(headBlock);
  headBlockGeo.dispose();

  const crownCapGeo = makeRoundedBox(L.headW * 0.72, 0.014 * S, L.headD * 0.66, 0.006 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 0.92
  });
  const crownCap = makeMesh('broom_head_crown_cap', crownCapGeo, matWoodHead);
  crownCap.position.set(0, L.headTopY + 0.002 * S, 0);
  headGroup.add(crownCap);
  crownCapGeo.dispose();

  const collarBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.headW + 0.008 * S, 0.013 * S, L.headD + 0.008 * S, 0.005 * S, { segments: 1, smoothness: 2.5 }
  ));
  const collarBand = markNamedPart(makeMesh('broom_head_trim_collar', collarBandGeo, matBrass));
  collarBand.position.set(0, L.bristleH + 0.009 * S, 0);
  headGroup.add(collarBand);
  collarBandGeo.dispose();

  const coreBristleH = L.bristleH + 0.014 * S;
  const bristleCoreGeo = makeRoundedBox(L.headW * 0.92, coreBristleH, L.headD * 0.72, 0.012 * S, {
    segments: 2, smoothness: 2.4, taper: 0.85
  });
  const bristleCore = markNamedPart(makeMesh('broom_bristle_core', bristleCoreGeo, matBristleCore));
  bristleCore.position.set(0, coreBristleH * 0.5, 0);
  headGroup.add(bristleCore);
  bristleCoreGeo.dispose();

  const tuftSpanW = (L.headW * 0.94) / L.tuftCols;
  const tuftH = L.bristleH + 0.010 * S;
  const tuftGeo = makeRoundedBox(tuftSpanW * 0.94, tuftH, 0.024 * S, 0.007 * S, {
    segments: 1, smoothness: 2.3, taper: 0.78
  });
  for (const [rowIdx, sz] of [-1, 1].entries()) {
    for (let i = 0; i < L.tuftCols; i++) {
      const tx = -L.headW * 0.47 + tuftSpanW * (i + 0.5);
      const jitterZ = (rand() - 0.5) * 0.003 * S;
      const tiltX = sz * (0.075 + (rand() - 0.5) * 0.03);
      const tiltZ = (rand() - 0.5) * 0.04;
      const liftY = 0.004 * S;
      const tuft = makeMesh(`broom_bristle_tuft_${rowIdx === 0 ? 'b' : 'f'}_${i + 1}`, tuftGeo, matBristleOuter);
      tuft.position.set(tx, tuftH * 0.5 + liftY, sz * (L.headD * 0.34) + jitterZ);
      tuft.rotation.set(tiltX, 0, tiltZ);
      headGroup.add(tuft);
    }
  }
  tuftGeo.dispose();

  const endTuftGeo = makeRoundedBox(0.024 * S, tuftH, L.headD * 0.74, 0.007 * S, {
    segments: 1, smoothness: 2.3, taper: 0.80
  });
  for (const sx of [-1, 1]) {
    const endTuft = makeMesh(`broom_bristle_end_${sx > 0 ? 'l' : 'r'}`, endTuftGeo, matBristleOuter);
    endTuft.position.set(sx * (L.headW * 0.465), tuftH * 0.5 + 0.004 * S, 0);
    endTuft.rotation.z = -sx * 0.07;
    headGroup.add(endTuft);
  }
  endTuftGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_broom_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2312';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#3B2312';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WORKSHOP', w * 0.5, h * 0.40, w - 34);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HEAVY DUTY', w * 0.5, h * 0.70, w - 34);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02 });
  mountSurfaceDecal('broom_head_brand_decal', headBlock, matBrandDecal, [Math.min(0.24 * S, L.headW * 0.42), 0.036 * S], {
    face: '+z',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: headGroup
  });

  if (L.hasBumperGuards) {
    const bumperGeo = makeRoundedBox(0.036 * S, L.headH + 0.010 * S, L.headD + 0.014 * S, 0.012 * S, {
      segments: 2, smoothness: 2.3
    });
    for (const sx of [-1, 1]) {
      const bumper = markNamedPart(makeMesh(`broom_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber));
      bumper.position.set(sx * (L.headW * 0.5 - 0.006 * S), L.headCenterY, 0);
      headGroup.add(bumper);
    }
    bumperGeo.dispose();

    const scraperW = L.headW * 0.68;
    const scraperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.012 * S, 0], [0.008 * S, 0], [0.008 * S, 0.034 * S], [-0.004 * S, 0.044 * S], [-0.012 * S, 0.024 * S]],
      scraperW, 0.003 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }
    ));
    const scraper = markNamedPart(makeMesh('broom_rear_scraper_blade', scraperGeo, matMetal));
    scraper.position.set(0, L.headTopY - 0.016 * S, -L.headD * 0.5 - 0.005 * S);
    headGroup.add(scraper);
    scraperGeo.dispose();

    const scraperBoltGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.014 * S, 6);
    for (const [bi, bx] of [-scraperW * 0.36, 0, scraperW * 0.36].entries()) {
      const bolt = makeMesh(`broom_scraper_bolt_${bi + 1}`, scraperBoltGeo, matBrass);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(bx, L.headTopY - 0.005 * S, -L.headD * 0.5 - 0.009 * S);
      headGroup.add(bolt);
    }
    scraperBoltGeo.dispose();
  }

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.014 * S, 0.068 * S, 0.006 * S, {
    segments: 1, smoothness: 2.5
  }));
  const flangePlate = markNamedPart(makeMesh('broom_socket_flange', flangeGeo, matMetal));
  flangePlate.position.set(0, L.headTopY + 0.008 * S, 0);
  headGroup.add(flangePlate);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.012 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`broom_flange_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * 0.032 * S, L.headTopY + 0.017 * S, sz * 0.021 * S);
      headGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const handleGroup = markNamedPart(makeGroup('broom_handle_assembly'));
  handleGroup.position.set(0, L.handleOriginY, 0);
  handleGroup.rotation.x = -L.handleTiltRad;
  animGroup.add(handleGroup);

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.028 * S, 0.014 * S],
    [0.022 * S, 0.026 * S],
    [0.023 * S, 0.052 * S],
    [0.020 * S, 0.072 * S],
    [0.019 * S, 0.088 * S],
    [0, 0.088 * S]
  ], 16));
  const ferruleMesh = markNamedPart(makeMesh('broom_socket_ferrule', ferruleGeo, matMetal));
  handleGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const shaftGeo = makeLatheProfile([
    [0, 0.020 * S],
    [L.rShaftBase, 0.020 * S],
    [L.rShaftBase, L.handleLen * 0.28],
    [L.rShaftMid, L.handleLen * 0.60],
    [L.rShaftTop, L.handleLen * 0.94],
    [L.rShaftTop * 0.92, L.handleLen * 0.985],
    [0, L.handleLen]
  ], 16);
  const shaftMesh = markNamedPart(makeMesh('broom_handle_shaft', shaftGeo, matWoodHandle));
  handleGroup.add(shaftMesh);
  shaftGeo.dispose();

  const gripStartY = L.handleLen * 0.77;
  const gripEndY = L.handleLen * 0.955;
  const rGrip = L.rShaftTop + 0.0038 * S;
  const gripGeo = makeLatheProfile([
    [0, gripStartY],
    [L.rShaftTop + 0.001 * S, gripStartY],
    [rGrip, gripStartY + 0.010 * S],
    [rGrip + 0.0012 * S, (gripStartY + gripEndY) * 0.5],
    [rGrip, gripEndY - 0.010 * S],
    [L.rShaftTop + 0.001 * S, gripEndY],
    [0, gripEndY]
  ], 16);
  const gripMesh = markNamedPart(makeMesh('broom_handle_grip', gripGeo, matRubber));
  handleGroup.add(gripMesh);
  gripGeo.dispose();

  const safetyBotY = gripStartY - 0.042 * S;
  const safetyTopY = gripStartY - 0.006 * S;
  const rSafety = L.rShaftMid + 0.0022 * S;
  const safetyBandGeo = makeLatheProfile([
    [0, safetyBotY],
    [rSafety, safetyBotY],
    [rSafety + 0.0008 * S, (safetyBotY + safetyTopY) * 0.5],
    [rSafety, safetyTopY],
    [0, safetyTopY]
  ], 16);
  const safetyBand = markNamedPart(makeMesh('broom_safety_collar', safetyBandGeo, matSafetyBand));
  handleGroup.add(safetyBand);
  safetyBandGeo.dispose();

  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, gripEndY - 0.004 * S],
    [rGrip + 0.0008 * S, gripEndY - 0.004 * S],
    [rGrip + 0.0005 * S, L.handleLen + 0.006 * S],
    [L.rShaftTop * 0.72, L.handleLen + 0.016 * S],
    [0, L.handleLen + 0.018 * S]
  ], 16));
  const pommelMesh = markNamedPart(makeMesh('broom_pommel_cap', pommelGeo, matBrass));
  handleGroup.add(pommelMesh);
  pommelGeo.dispose();

  const eyeletGeo = new THREE.TorusGeometry(0.016 * S, 0.0042 * S, 8, 16);
  const eyeletMesh = markNamedPart(makeMesh('broom_hanging_eyelet', eyeletGeo, matBrass));
  eyeletMesh.position.set(0, L.handleLen + 0.025 * S, 0);
  handleGroup.add(eyeletMesh);
  eyeletGeo.dispose();

  if (L.hasMetalBrace) {
    const clampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.braceClampDist - 0.022 * S],
      [L.rShaftBase + 0.006 * S, L.braceClampDist - 0.022 * S],
      [L.rShaftBase + 0.0075 * S, L.braceClampDist],
      [L.rShaftBase + 0.006 * S, L.braceClampDist + 0.022 * S],
      [0, L.braceClampDist + 0.022 * S]
    ], 14));
    const clampCollar = markNamedPart(makeMesh('broom_brace_clamp', clampGeo, matMetal));
    handleGroup.add(clampCollar);
    clampGeo.dispose();

    const wingBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.046 * S, 0.005 * S, {
      segments: 1, smoothness: 2.5
    }));
    const wingBoltGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.010 * S, 6);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const bracket = markNamedPart(makeMesh(`broom_brace_wing_${sideTag}`, wingBracketGeo, matMetal));
      bracket.position.set(sx * L.braceWingX, L.headTopY + 0.007 * S, 0);
      headGroup.add(bracket);

      for (const sz of [-1, 1]) {
        const wBolt = makeMesh(`broom_brace_bolt_${sideTag}_${sz > 0 ? 'f' : 'b'}`, wingBoltGeo, matBrass);
        wBolt.position.set(sx * L.braceWingX, L.headTopY + 0.016 * S, sz * 0.014 * S);
        headGroup.add(wBolt);
      }

      makeStrutBetween(
        `broom_brace_strut_${sideTag}`,
        [sx * 0.016 * S, L.clampWorldY, L.clampWorldZ],
        [sx * L.braceWingX, L.headTopY + 0.008 * S, 0],
        0.0065 * S,
        matMetal,
        { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
      );
    }
    wingBracketGeo.dispose();
    wingBoltGeo.dispose();
  }

  addSocket('grip', handleGroup, [0, L.handleLen * 0.62, 0], [0, 0, 0], {
    provides: 'tool'
  });
  addSocket('hang_loop', handleGroup, [0, L.handleLen + 0.025 * S, 0], [0, 0, 0], {
    provides: 'prop_small'
  });

  addAutoCollider(headGroup, {
    name: 'col_broom_head',
    type: 'box',
    parentNode: headGroup,
    layer: 'prop'
  });
  addAutoCollider(handleGroup, {
    name: 'col_broom_handle',
    type: 'box',
    parentNode: handleGroup,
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