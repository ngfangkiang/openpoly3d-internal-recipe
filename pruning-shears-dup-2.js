// Asset: pruning_shears | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-chibi bypass pruning shears (secateurs) with articulated upper blade/handle lever, dynamic coil spring, thumb safety latch, and sculpted ergonomic grips.

export const meta = {
  id: 'pruning_shears',
  name: 'Pruning Shears',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'handheld_tool', 'hinged_mechanism', 'customizable_colorway'],
  sceneTags: ['garden', 'farming', 'crafting', 'tool', 'shears', 'botanical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Ergonomic handle center for character tool equip or workbench rack mounting',
    slot_1: 'Cutting jaw notch for stems, vines, or snip VFX',
    top_stack: 'Top of central brass pivot cap for small status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_red',
      options: ['heritage_red', 'botanical_green', 'artisan_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bladeLength: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    hasHolsterLoop: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      min: 0.65,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orchard Bypass Shears',
      values: { colorway: 'heritage_red', accentColor: '', bladeLength: 1.0, hasHolsterLoop: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bonsai Snips',
      values: { colorway: 'botanical_green', accentColor: '', bladeLength: 0.75, hasHolsterLoop: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Orchard Pruner',
      values: { colorway: 'artisan_brass', accentColor: '', bladeLength: 1.30, hasHolsterLoop: true, openAmount: 0.85, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Glow-Trim Night Shears',
      values: { colorway: 'botanical_green', accentColor: '#00E5FF', bladeLength: 1.05, hasHolsterLoop: true, openAmount: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Florist Cutter',
      values: { colorway: 'heritage_red', accentColor: '#FF9E2C', bladeLength: 1.20, hasHolsterLoop: false, openAmount: 0.50, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'garden_watering_can',
    'hand_trowel_spade',
    'terracotta_flower_pot',
    'woven_harvest_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_red', 'botanical_green', 'artisan_brass'], 'heritage_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bladeLength = clamp(options.bladeLength, 0.75, 1.30, 1.0);
  const hasHolsterLoop = options.hasHolsterLoop !== undefined ? Boolean(options.hasHolsterLoop) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.65, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, bladeLength, hasHolsterLoop, openAmount, nightMode, scale: scaleVal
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
    heritage_red: {
      grip: '#C93B4B',
      inlay: '#FFF6E5',
      steel: '#C0CCD8',
      iron: '#3A414A',
      brass: '#D4A24C',
      leather: '#6E4726',
      glow: '#FF9E2C'
    },
    botanical_green: {
      grip: '#3B8C5A',
      inlay: '#E4F0E6',
      steel: '#C8D4E0',
      iron: '#36404A',
      brass: '#DFB15B',
      leather: '#5A3A22',
      glow: '#3FB950'
    },
    artisan_brass: {
      grip: '#8B5A32',
      inlay: '#F5E6D0',
      steel: '#A6B2BE',
      iron: '#2E343D',
      brass: '#D4A24C',
      leather: '#4E301B',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const pivotZ = 0.075 * S;
  const bladeLen = 0.235 * S * bladeLength;
  const handleLen = 0.345 * S;
  const bladeThick = 0.015 * S;
  const lowerBladeY = 0.032 * S;
  const washerY = 0.044 * S;
  const upperBladeY = 0.056 * S;
  const handleCenterY = 0.044 * S;
  const rBolt = 0.030 * S;
  const rWasher = 0.034 * S;
  const rRivet = 0.0075 * S;
  const openAng = openAmount * (34 * Math.PI / 180);
  const latchAng = openAmount > 0.05 ? -0.68 : 0.0;

  const L = strictLayout({
    S,
    pivotZ,
    bladeLen,
    handleLen,
    bladeThick,
    lowerBladeY,
    washerY,
    upperBladeY,
    handleCenterY,
    rBolt,
    rWasher,
    rRivet,
    openAng,
    latchAng,
    hasHolsterLoop
  });

  const matSteel = makeMat('mat_blade_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_tang_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.38,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_grip_primary', 'primary_surface', {
    color: pal.grip,
    roughness: 0.52,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber',
    aoMode: 'warm'
  });
  const matInlay = makeMat('mat_grip_inlay', 'secondary_trim', {
    color: pal.inlay,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'knurled_grip',
    aoMode: 'warm'
  });
  const matLeather = makeMat('mat_leather_strap', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matGlow = makeMat('mat_indicator_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_blade_steel) matByName.mat_blade_steel.color.set(p.steel);
    if (matByName.mat_tang_iron) matByName.mat_tang_iron.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_grip_primary) matByName.mat_grip_primary.color.set(p.grip);
    if (matByName.mat_grip_inlay) matByName.mat_grip_inlay.color.set(p.inlay);
    if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
    if (matByName.mat_indicator_glow) {
      matByName.mat_indicator_glow.color.set(gHex);
      setDayEmissive(matByName.mat_indicator_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_indicator_glow, gHex, 1.35);
    }
  });

  // ---- [1] Fixed Lower Assembly (Counter-Hook Jaw on -X + Fixed Handle on +X) ----
  const hookPts = [
    [-0.036 * S, -0.048 * S],
    [0.036 * S, -0.056 * S],
    [0.044 * S, 0.015 * S],
    [0.014 * S, 0.055 * S],
    [-0.018 * S, 0.105 * S * bladeLength],
    [-0.010 * S, 0.175 * S * bladeLength],
    [0.022 * S, 0.215 * S * bladeLength],
    [0.008 * S, 0.232 * S * bladeLength],
    [-0.048 * S, 0.195 * S * bladeLength],
    [-0.068 * S, 0.115 * S * bladeLength],
    [-0.054 * S, 0.030 * S]
  ];
  const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hookPts, L.bladeThick, 0.0025 * S, {
    axis: 'z',
    cornerRadius: 0.009 * S,
    bevelSegments: 2
  }), 0.14);
  const hookMesh = markNamedPart(makeMesh('shear_counter_hook', hookGeo, matIron));
  hookMesh.rotation.x = Math.PI / 2;
  hookMesh.position.set(0, L.lowerBladeY, L.pivotZ);
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const sapRidgePts = [
    [-0.040 * S, 0.055 * S],
    [-0.024 * S, 0.060 * S],
    [-0.028 * S, 0.155 * S * bladeLength],
    [-0.046 * S, 0.148 * S * bladeLength]
  ];
  const sapRidgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sapRidgePts, 0.005 * S, 0.0012 * S, {
    axis: 'z',
    cornerRadius: 0.004 * S,
    bevelSegments: 1
  }));
  const sapRidge = makeMesh('shear_counter_sap_ridge', sapRidgeGeo, matSteel);
  sapRidge.rotation.x = Math.PI / 2;
  sapRidge.position.set(0, L.lowerBladeY - L.bladeThick * 0.5 - 0.001 * S, L.pivotZ);
  animGroup.add(sapRidge);
  sapRidgeGeo.dispose();

  const fixedTangPts = [
    [0.008 * S, L.lowerBladeY + 0.004 * S, L.pivotZ - 0.025 * S],
    [0.036 * S, L.handleCenterY, L.pivotZ - 0.085 * S],
    [0.058 * S, L.handleCenterY, L.pivotZ - 0.155 * S]
  ];
  const fixedTangGeo = bakeConvexEdgeHighlight(makeTaperedTube(fixedTangPts, [0.022 * S, 0.024 * S, 0.020 * S], 10, 10, {
    profile: 'rect',
    aspect: 0.72,
    squareness: 0.55,
    normalHint: [0, 1, 0]
  }));
  const fixedTang = markNamedPart(makeMesh('shear_fixed_tang', fixedTangGeo, matIron));
  animGroup.add(fixedTang);
  fixedTangGeo.dispose();

  const fixedBolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.052 * S, 0.011 * S, 2, 2.4));
  const fixedBolster = makeMesh('shear_fixed_bolster', fixedBolsterGeo, matBrass);
  fixedBolster.position.set(0.048 * S, L.handleCenterY, L.pivotZ - 0.118 * S);
  fixedBolster.rotation.y = -0.34;
  animGroup.add(fixedBolster);
  fixedBolsterGeo.dispose();

  const fixedGripPts = [
    [0.052 * S, L.handleCenterY, L.pivotZ - 0.125 * S],
    [0.078 * S, L.handleCenterY + 0.003 * S, L.pivotZ - 0.195 * S],
    [0.086 * S, L.handleCenterY + 0.004 * S, L.pivotZ - 0.275 * S],
    [0.064 * S, L.handleCenterY, L.pivotZ - 0.355 * S],
    [0.046 * S, L.handleCenterY - 0.003 * S, L.pivotZ - 0.398 * S]
  ];
  const fixedGripRadii = [0.028 * S, 0.034 * S, 0.036 * S, 0.031 * S, 0.022 * S];
  const fixedGripGeo = makeTaperedTube(fixedGripPts, fixedGripRadii, 18, 14, {
    profile: 'rect',
    aspect: 0.78,
    squareness: 0.42,
    normalHint: [0, 1, 0]
  });
  const fixedGrip = markNamedPart(makeMesh('shear_fixed_grip', fixedGripGeo, matGrip));
  animGroup.add(fixedGrip);
  fixedGripGeo.dispose();

  const fixedInlayPts = [
    [0.088 * S, L.handleCenterY + 0.002 * S, L.pivotZ - 0.185 * S],
    [0.104 * S, L.handleCenterY + 0.003 * S, L.pivotZ - 0.268 * S],
    [0.082 * S, L.handleCenterY, L.pivotZ - 0.345 * S]
  ];
  const fixedInlayGeo = makeTaperedTube(fixedInlayPts, [0.016 * S, 0.020 * S, 0.015 * S], 12, 10, {
    profile: 'rect',
    aspect: 1.15,
    squareness: 0.45,
    normalHint: [0, 1, 0]
  });
  const fixedInlay = makeMesh('shear_fixed_inlay', fixedInlayGeo, matInlay);
  animGroup.add(fixedInlay);
  fixedInlayGeo.dispose();

  const bumperGeo = makeRoundedBox(0.020 * S, 0.032 * S, 0.042 * S, 0.007 * S, 2, 2.3);
  const fixedBumper = makeMesh('shear_fixed_bumper', bumperGeo, matInlay);
  fixedBumper.position.set(0.038 * S, L.handleCenterY, L.pivotZ - 0.255 * S);
  fixedBumper.rotation.y = 0.08;
  animGroup.add(fixedBumper);

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [rIdx, rx, rz] of [[1, 0.046 * S, L.pivotZ - 0.108 * S], [2, 0.056 * S, L.pivotZ - 0.132 * S]]) {
    const rTop = makeMesh(`shear_fixed_rivet_top_${rIdx}`, rivetGeo, matSteel);
    rTop.position.set(rx, L.handleCenterY + 0.021 * S, rz);
    rTop.scale.set(1, 0.55, 1);
    animGroup.add(rTop);

    const rBot = makeMesh(`shear_fixed_rivet_bot_${rIdx}`, rivetGeo, matSteel);
    rBot.position.set(rx, L.handleCenterY - 0.021 * S, rz);
    rBot.scale.set(1, 0.55, 1);
    animGroup.add(rBot);
  }

  // ---- [2] Central Brass Pivot Bolt, Washer & Micrometer Lock Plate ----
  const washerGeo = makeLatheProfile([
    [0, -0.003 * S], [L.rWasher, -0.003 * S], [L.rWasher, 0.003 * S], [0, 0.003 * S]
  ], 18);
  const washerMesh = makeMesh('shear_pivot_washer', washerGeo, matBrass);
  washerMesh.position.set(0, L.washerY, L.pivotZ);
  animGroup.add(washerMesh);
  washerGeo.dispose();

  const boltCapGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rBolt * 0.62, -0.010 * S],
    [L.rBolt * 0.62, 0.002 * S],
    [L.rBolt, 0.002 * S],
    [L.rBolt, 0.012 * S],
    [L.rBolt * 0.86, 0.017 * S],
    [0, 0.018 * S]
  ], 20);
  const boltCap = markNamedPart(makeMesh('shear_pivot_bolt_cap', boltCapGeo, matBrass));
  boltCap.position.set(0, L.upperBladeY + L.bladeThick * 0.5 - 0.002 * S, L.pivotZ);
  animGroup.add(boltCap);
  boltCapGeo.dispose();

  const boltNutGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rBolt * 0.82, -0.014 * S],
    [L.rBolt * 0.96, -0.009 * S],
    [L.rBolt * 0.96, 0.004 * S],
    [0, 0.004 * S]
  ], 6);
  const boltNut = makeMesh('shear_pivot_nut_bot', bakeConvexEdgeHighlight(makeFaceted(boltNutGeo)), matIron);
  boltNut.position.set(0, L.lowerBladeY - L.bladeThick * 0.5 + 0.001 * S, L.pivotZ);
  animGroup.add(boltNut);
  boltNutGeo.dispose();

  const lockTabPts = [
    [-0.014 * S, -0.014 * S],
    [0.014 * S, -0.014 * S],
    [0.018 * S, 0.022 * S],
    [0, 0.032 * S],
    [-0.018 * S, 0.022 * S]
  ];
  const lockTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lockTabPts, 0.008 * S, 0.0015 * S, {
    axis: 'z',
    cornerRadius: 0.004 * S,
    bevelSegments: 1
  }));
  const lockTab = makeMesh('shear_pivot_lock_plate', lockTabGeo, matIron);
  lockTab.rotation.x = Math.PI / 2;
  lockTab.position.set(0, L.upperBladeY + L.bladeThick * 0.5 + 0.004 * S, L.pivotZ - 0.032 * S);
  animGroup.add(lockTab);
  lockTabGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_pivot_emblem_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B88735';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A2A12';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.20);
    ctx2d.quadraticCurveTo(w * 0.78, h * 0.45, w * 0.5, h * 0.80);
    ctx2d.quadraticCurveTo(w * 0.22, h * 0.45, w * 0.5, h * 0.20);
    ctx2d.fill();
    ctx2d.strokeStyle = '#B88735';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.26);
    ctx2d.lineTo(w * 0.5, h * 0.74);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A2A12';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OP3D', w * 0.5, h * 0.90, w * 0.55);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.42, clipCircle: true });

  mountSurfaceDecal('shear_pivot_emblem', boltCap, matEmblemDecal, [L.rBolt * 1.52, L.rBolt * 1.52], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // ---- [3] Thumb Safety Latch Pivot ----
  const latchPivot = markNamedPart(mountPivotAtLocal('latch_pivot', animGroup, [0.036 * S, L.upperBladeY + 0.012 * S, L.pivotZ - 0.072 * S], {
    role: 'safety_latch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-45, 0] },
    defaultOpenRatio: openAmount > 0.05 ? 1 : 0
  }));
  const latchOffset = makeOffsetGroup(latchPivot, 'latch_open_offset', { rot: [0, L.latchAng, 0] });

  const latchPts = [
    [-0.014 * S, -0.012 * S],
    [0.014 * S, -0.012 * S],
    [0.022 * S, 0.018 * S],
    [-0.044 * S, 0.032 * S],
    [-0.052 * S, 0.016 * S],
    [-0.018 * S, 0.004 * S]
  ];
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(latchPts, 0.012 * S, 0.0025 * S, {
    axis: 'z',
    cornerRadius: 0.004 * S,
    bevelSegments: 2
  }));
  const latchMesh = markNamedPart(makeMesh('shear_latch_body', latchGeo, matBrass));
  latchMesh.rotation.x = Math.PI / 2;
  latchOffset.add(latchMesh);
  latchGeo.dispose();

  const latchPipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)));
  const latchPip = markNamedPart(makeMesh('shear_latch_pip', latchPipGeo, matGlow, false));
  latchPip.position.set(0.004 * S, 0.009 * S, 0.006 * S);
  latchPip.scale.set(1.1, 0.65, 1.1);
  latchOffset.add(latchPip);
  latchPipGeo.dispose();

  // ---- [4] Articulated Upper Shear Arm (lever_pivot -> Bypass Cutting Blade + -X Handle) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.upperBladeY, L.pivotZ], {
    role: 'shear_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 38] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, L.openAng, 0] });

  const bladePts = [
    [-0.038 * S, -0.052 * S],
    [0.036 * S, -0.044 * S],
    [0.052 * S, 0.030 * S],
    [0.056 * S, 0.115 * S * bladeLength],
    [0.034 * S, 0.195 * S * bladeLength],
    [-0.016 * S, 0.242 * S * bladeLength],
    [-0.026 * S, 0.228 * S * bladeLength],
    [-0.002 * S, 0.145 * S * bladeLength],
    [-0.014 * S, 0.055 * S],
    [-0.042 * S, 0.010 * S]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThick, 0.003 * S, {
    axis: 'z',
    cornerRadius: 0.008 * S,
    bevelSegments: 2
  }), 0.16);
  const bladeMesh = markNamedPart(makeMesh('shear_bypass_blade', bladeGeo, matSteel));
  bladeMesh.rotation.x = Math.PI / 2;
  leverOffset.add(bladeMesh);
  bladeGeo.dispose();

  const spinePts = [
    [0.020 * S, 0.025 * S],
    [0.044 * S, 0.032 * S],
    [0.048 * S, 0.120 * S * bladeLength],
    [0.026 * S, 0.155 * S * bladeLength],
    [0.016 * S, 0.115 * S * bladeLength]
  ];
  const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts, 0.006 * S, 0.0015 * S, {
    axis: 'z',
    cornerRadius: 0.004 * S,
    bevelSegments: 1
  }));
  const spineMesh = makeMesh('shear_bypass_spine', spineGeo, matIron);
  spineMesh.rotation.x = Math.PI / 2;
  spineMesh.position.set(0, L.bladeThick * 0.5 + 0.002 * S, 0);
  leverOffset.add(spineMesh);
  spineGeo.dispose();

  const leverRelHandleY = L.handleCenterY - L.upperBladeY;
  const movingTangPts = [
    [-0.008 * S, -0.002 * S, -0.025 * S],
    [-0.036 * S, leverRelHandleY, -0.085 * S],
    [-0.058 * S, leverRelHandleY, -0.155 * S]
  ];
  const movingTangGeo = bakeConvexEdgeHighlight(makeTaperedTube(movingTangPts, [0.022 * S, 0.024 * S, 0.020 * S], 10, 10, {
    profile: 'rect',
    aspect: 0.72,
    squareness: 0.55,
    normalHint: [0, 1, 0]
  }));
  const movingTang = markNamedPart(makeMesh('shear_moving_tang', movingTangGeo, matIron));
  leverOffset.add(movingTang);
  movingTangGeo.dispose();

  const movingBolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.052 * S, 0.011 * S, 2, 2.4));
  const movingBolster = makeMesh('shear_moving_bolster', movingBolsterGeo, matBrass);
  movingBolster.position.set(-0.048 * S, leverRelHandleY, -0.118 * S);
  movingBolster.rotation.y = 0.34;
  leverOffset.add(movingBolster);
  movingBolsterGeo.dispose();

  const lockPinGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.018 * S], [0.006 * S, 0.021 * S], [0, 0.021 * S]
  ], 12);
  const lockPin = makeMesh('shear_lock_pin', lockPinGeo, matBrass);
  lockPin.position.set(-0.022 * S, L.bladeThick * 0.5 - 0.002 * S, -0.052 * S);
  leverOffset.add(lockPin);
  lockPinGeo.dispose();

  const movingGripPts = [
    [-0.052 * S, leverRelHandleY, -0.125 * S],
    [-0.078 * S, leverRelHandleY + 0.003 * S, -0.195 * S],
    [-0.086 * S, leverRelHandleY + 0.004 * S, -0.275 * S],
    [-0.064 * S, leverRelHandleY, -0.355 * S],
    [-0.046 * S, leverRelHandleY - 0.003 * S, -0.398 * S]
  ];
  const movingGripGeo = makeTaperedTube(movingGripPts, fixedGripRadii, 18, 14, {
    profile: 'rect',
    aspect: 0.78,
    squareness: 0.42,
    normalHint: [0, 1, 0]
  });
  const movingGrip = markNamedPart(makeMesh('shear_moving_grip', movingGripGeo, matGrip));
  leverOffset.add(movingGrip);
  movingGripGeo.dispose();

  const movingInlayPts = [
    [-0.088 * S, leverRelHandleY + 0.002 * S, -0.185 * S],
    [-0.104 * S, leverRelHandleY + 0.003 * S, -0.268 * S],
    [-0.082 * S, leverRelHandleY, -0.345 * S]
  ];
  const movingInlayGeo = makeTaperedTube(movingInlayPts, [0.016 * S, 0.020 * S, 0.015 * S], 12, 10, {
    profile: 'rect',
    aspect: 1.15,
    squareness: 0.45,
    normalHint: [0, 1, 0]
  });
  const movingInlay = makeMesh('shear_moving_inlay', movingInlayGeo, matInlay);
  leverOffset.add(movingInlay);
  movingInlayGeo.dispose();

  const movingBumper = makeMesh('shear_moving_bumper', bumperGeo, matInlay);
  movingBumper.position.set(-0.038 * S, leverRelHandleY, -0.255 * S);
  movingBumper.rotation.y = -0.08;
  leverOffset.add(movingBumper);
  bumperGeo.dispose();

  for (const [rIdx, rx, rz] of [[1, -0.046 * S, -0.108 * S], [2, -0.056 * S, -0.132 * S]]) {
    const rTop = makeMesh(`shear_moving_rivet_top_${rIdx}`, rivetGeo, matSteel);
    rTop.position.set(rx, leverRelHandleY + 0.021 * S, rz);
    rTop.scale.set(1, 0.55, 1);
    leverOffset.add(rTop);

    const rBot = makeMesh(`shear_moving_rivet_bot_${rIdx}`, rivetGeo, matSteel);
    rBot.position.set(rx, leverRelHandleY - 0.021 * S, rz);
    rBot.scale.set(1, 0.55, 1);
    leverOffset.add(rBot);
  }
  rivetGeo.dispose();

  // ---- [5] Dynamic Helical Return Spring + Opposed Brass Spring Pegs ----
  const pegFixedLocal = [0.056 * S, L.handleCenterY, L.pivotZ - 0.195 * S];
  const pegMovingRelX = -0.056 * S;
  const pegMovingRelZ = -0.195 * S;
  const cosO = Math.cos(L.openAng);
  const sinO = Math.sin(L.openAng);
  const pegMovingWorld = [
    pegMovingRelX * cosO + pegMovingRelZ * sinO,
    L.handleCenterY,
    L.pivotZ + (-pegMovingRelX * sinO + pegMovingRelZ * cosO)
  ];

  const pegGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.008 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const pegFixed = makeMesh('shear_spring_peg_fixed', pegGeo, matBrass);
  pegFixed.position.set(pegFixedLocal[0], pegFixedLocal[1], pegFixedLocal[2]);
  pegFixed.rotation.z = Math.PI / 2;
  animGroup.add(pegFixed);

  const pegMoving = makeMesh('shear_spring_peg_moving', pegGeo, matBrass);
  pegMoving.position.set(pegMovingRelX, leverRelHandleY, pegMovingRelZ);
  pegMoving.rotation.z = -Math.PI / 2;
  leverOffset.add(pegMoving);
  pegGeo.dispose();

  const spDx = pegMovingWorld[0] - pegFixedLocal[0];
  const spDz = pegMovingWorld[2] - pegFixedLocal[2];
  const spLen = Math.hypot(spDx, spDz);
  const spUx = spDx / spLen;
  const spUz = spDz / spLen;
  const spPx = -spUz;
  const spPz = spUx;
  const springPts = [];
  const coilTurns = 5.5;
  const springSamples = 44;
  for (let i = 0; i <= springSamples; i++) {
    const t = i / springSamples;
    const env = Math.sin(Math.PI * t);
    const rCoil = (0.007 + 0.012 * env) * S;
    const ang = t * coilTurns * Math.PI * 2;
    const cx = pegFixedLocal[0] + spDx * t + spPx * Math.cos(ang) * rCoil;
    const cy = L.handleCenterY + Math.sin(ang) * rCoil;
    const cz = pegFixedLocal[2] + spDz * t + spPz * Math.cos(ang) * rCoil;
    springPts.push([cx, cy, cz]);
  }
  const springGeo = makeTaperedTube(springPts, 0.0042 * S, 44, 6, { profile: 'round' });
  const springMesh = markNamedPart(makeMesh('shear_volute_spring', springGeo, matBrass));
  animGroup.add(springMesh);
  springGeo.dispose();

  // ---- [6] Optional Structure: Leather Wrist Lanyard Loop & Finger Guard Spur ----
  if (L.hasHolsterLoop) {
    const grommetGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 8, 14);
    const grommet = makeMesh('shear_lanyard_grommet', grommetGeo, matBrass);
    grommet.rotation.x = Math.PI / 2;
    grommet.position.set(0.044 * S, L.handleCenterY - 0.003 * S, L.pivotZ - 0.408 * S);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const strapPts = [
      [0.044 * S, L.handleCenterY - 0.002 * S, L.pivotZ - 0.415 * S],
      [0.072 * S, L.handleCenterY - 0.004 * S, L.pivotZ - 0.468 * S],
      [0.048 * S, L.handleCenterY - 0.006 * S, L.pivotZ - 0.525 * S],
      [0.002 * S, L.handleCenterY - 0.005 * S, L.pivotZ - 0.515 * S],
      [0.014 * S, L.handleCenterY - 0.003 * S, L.pivotZ - 0.458 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.0085 * S, 24, 8, {
      profile: 'strap',
      aspect: 0.48,
      closed: true,
      normalHint: [0, 1, 0]
    });
    const strapMesh = markNamedPart(makeMesh('shear_lanyard_strap', strapGeo, matLeather));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.5));
    const claspMesh = makeMesh('shear_lanyard_clasp', claspGeo, matBrass);
    claspMesh.position.set(0.040 * S, L.handleCenterY - 0.003 * S, L.pivotZ - 0.436 * S);
    claspMesh.rotation.y = 0.25;
    animGroup.add(claspMesh);
    claspGeo.dispose();

    const guardPts = [
      [-0.078 * S, leverRelHandleY, -0.178 * S],
      [-0.118 * S, leverRelHandleY + 0.002 * S, -0.172 * S],
      [-0.126 * S, leverRelHandleY + 0.003 * S, -0.215 * S],
      [-0.095 * S, leverRelHandleY + 0.002 * S, -0.245 * S]
    ];
    const guardGeo = makeTaperedTube(guardPts, [0.015 * S, 0.013 * S, 0.012 * S, 0.014 * S], 14, 10, {
      profile: 'rect',
      aspect: 0.85,
      squareness: 0.45,
      normalHint: [0, 1, 0]
    });
    const guardMesh = markNamedPart(makeMesh('shear_finger_guard', guardGeo, matGrip));
    leverOffset.add(guardMesh);
    guardGeo.dispose();
  }

  // ---- [7] Hardware Sockets & Colliders ----
  addSocket('grip', animGroup, [0.010 * S, L.handleCenterY, L.pivotZ - 0.245 * S], [0, 0, 0], {
    provides: 'tool',
    accepts: ['prop_small']
  });
  addSocket('slot_1', animGroup, [0.004 * S, L.washerY, L.pivotZ + 0.135 * S * bladeLength], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.upperBladeY + L.bladeThick * 0.5 + 0.020 * S, L.pivotZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([hookMesh, fixedGrip, boltCap], {
    name: 'col_shears_fixed',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bladeMesh, movingGrip], {
    name: 'col_shears_lever',
    type: 'box',
    parentNode: leverOffset,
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