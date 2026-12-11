// Asset: milk_churn_metal_can | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'milk_churn_metal_can',
  name: 'Milk Churn Metal Can',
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
  affordances: ['placeable_floor', 'openable_container', 'crafting_ingredient', 'customizable_colorway'],
  sceneTags: ['farm', 'dairy', 'milk', 'churn', 'metal_can', 'container', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow milk churn cavity for ladles, cream pickups, or steam VFX',
    top_stack: 'Top center of closed umbrella lid for stacking crocks, lamps, or small props',
    slot_1: 'Front-right shoulder hook for hanging farm delivery tags or charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_tin',
      options: ['galvanized_tin', 'enamel_cream', 'copper_dairy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.90,
      step: 0.02
    },
    hasSideHandlesAndTag: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Galvanized Dairy Churn',
      values: { colorway: 'galvanized_tin', accentColor: '', canHeight: 0.72, hasSideHandlesAndTag: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Enamel Can',
      values: { colorway: 'enamel_cream', accentColor: '', canHeight: 0.56, hasSideHandlesAndTag: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Copper Creamery Can',
      values: { colorway: 'copper_dairy', accentColor: '', canHeight: 0.90, hasSideHandlesAndTag: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Delivery Churn',
      values: { colorway: 'enamel_cream', accentColor: '#FF9E2C', canHeight: 0.76, hasSideHandlesAndTag: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Short Open Copper Can',
      values: { colorway: 'copper_dairy', accentColor: '#2F6FD6', canHeight: 0.64, hasSideHandlesAndTag: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_milking_stool',
    'farm_cheese_wheel_rack',
    'brass_dairy_ladle',
    'hay_bale_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_tin', 'enamel_cream', 'copper_dairy'], 'galvanized_tin');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canHeight = clamp(options.canHeight, 0.56, 0.90, 0.72);
  const hasSideHandlesAndTag = options.hasSideHandlesAndTag !== undefined ? Boolean(options.hasSideHandlesAndTag) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, canHeight, hasSideHandlesAndTag, openAmount, nightMode, scale: scaleVal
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
    galvanized_tin: {
      body: '#B8C4D0', trim: '#7D8B99', hardware: '#D4A24C', iron: '#3A414A',
      wood: '#9C6B3F', accent: '#2F6FD6', metal: 0.56, hdrMetal: 0.88, bodyRough: 0.28
    },
    enamel_cream: {
      body: '#EFE9DC', trim: '#2F6FD6', hardware: '#D4A24C', iron: '#3E4652',
      wood: '#8B5A32', accent: '#C93B4B', metal: 0.14, hdrMetal: 0.28, bodyRough: 0.34
    },
    copper_dairy: {
      body: '#C67B52', trim: '#D4A24C', hardware: '#E0B45A', iron: '#3A322E',
      wood: '#6E4726', accent: '#3B8C5A', metal: 0.58, hdrMetal: 0.92, bodyRough: 0.25
    }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_tin;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const totalBodyH = canHeight * S;
  const gasketH = 0.016 * S;
  const rBase = 0.205 * S;
  const rBody = 0.196 * S;
  const rBelly = 0.204 * S;
  const rNeck = 0.112 * S;
  const rRim = 0.126 * S;
  const rInnerNeck = 0.098 * S;
  const rInnerBody = 0.178 * S;
  const wallThick = 0.014 * S;

  const bellyBotY = gasketH + totalBodyH * 0.10;
  const bellyMidY = gasketH + totalBodyH * 0.34;
  const shoulderBotY = gasketH + totalBodyH * 0.60;
  const neckBotY = gasketH + totalBodyH * 0.80;
  const neckTopY = gasketH + totalBodyH;
  const innerFloorY = gasketH + 0.045 * S;
  const milkLevelY = gasketH + totalBodyH * 0.72;

  const lidCrownH = 0.088 * S;
  const lidBrimR = rRim + 0.018 * S;
  const lidHingeY = neckTopY - 0.010 * S;
  const lidHingeZ = -(rRim + 0.012 * S);

  const L = strictLayout({
    S, totalBodyH, gasketH,
    rBase, rBody, rBelly, rNeck, rRim, rInnerNeck, rInnerBody, wallThick,
    bellyBotY, bellyMidY, shoulderBotY, neckBotY, neckTopY, innerFloorY, milkLevelY,
    lidCrownH, lidBrimR, lidHingeY, lidHingeZ,
    hasSideHandlesAndTag: hasSideHandlesAndTag ? 1 : 0
  });

  const matBody = makeMat('mat_churn_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.metal,
    hdrMetalness: pal.hdrMetal,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_churn_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_churn_brass', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_churn_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matWood = makeMat('mat_churn_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matRubber = makeMat('mat_churn_rubber', 'secondary_trim', {
    color: '#2E333B',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMilk = makeMat('mat_churn_milk', 'organic_skin', {
    color: '#FFF6E5',
    roughness: 0.14,
    metalness: 0.04
  });
  const matSealGlow = makeMat('mat_churn_seal_glow', 'emissive_core', {
    color: accentHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_tin;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_churn_body) {
      matByName.mat_churn_body.color.set(p.body);
      setBasePbr(matByName.mat_churn_body, { roughness: p.bodyRough, metalness: p.metal, hdrMetalness: p.hdrMetal });
    }
    if (matByName.mat_churn_trim) matByName.mat_churn_trim.color.set(p.trim);
    if (matByName.mat_churn_brass) matByName.mat_churn_brass.color.set(p.hardware);
    if (matByName.mat_churn_iron) matByName.mat_churn_iron.color.set(p.iron);
    if (matByName.mat_churn_wood) matByName.mat_churn_wood.color.set(p.wood);
    if (matByName.mat_churn_seal_glow) {
      matByName.mat_churn_seal_glow.color.set(aHex);
      setDayEmissive(matByName.mat_churn_seal_glow, aHex, 0.18);
      setNightEmissive(matByName.mat_churn_seal_glow, aHex, 1.35);
    }
  });

  const latheSegs = lodSeg(28, 16);

  // 1. Bottom protective rubber chime gasket (sits flat at y = 0)
  const gasketGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.98, 0],
    [L.rBase * 1.01, L.gasketH * 0.45],
    [L.rBase * 0.99, L.gasketH + 0.008 * S],
    [0, L.gasketH + 0.008 * S]
  ], latheSegs);
  const gasketMesh = markNamedPart(makeMesh('churn_base_gasket', gasketGeo, matRubber));
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // 2. Primary hollow double-walled milk churn body
  const bodyGeo = makeLatheProfile([
    [0, L.gasketH],
    [L.rBase, L.gasketH],
    [L.rBase * 1.02, L.gasketH + 0.024 * S],
    [L.rBody, L.bellyBotY],
    [L.rBelly, L.bellyMidY],
    [L.rBody * 1.01, L.shoulderBotY],
    [L.rBody * 0.94, L.shoulderBotY + (L.neckBotY - L.shoulderBotY) * 0.25],
    [L.rNeck * 1.12, L.neckBotY - 0.015 * S],
    [L.rNeck, L.neckBotY],
    [L.rNeck, L.neckTopY - 0.022 * S],
    [L.rRim, L.neckTopY - 0.012 * S],
    [L.rRim, L.neckTopY],
    [L.rInnerNeck + 0.006 * S, L.neckTopY],
    [L.rInnerNeck, L.neckTopY - 0.016 * S],
    [L.rInnerNeck, L.neckBotY],
    [L.rInnerBody, L.shoulderBotY],
    [L.rInnerBody, L.innerFloorY],
    [0, L.innerFloorY]
  ], latheSegs);
  const bodyMesh = markNamedPart(makeMesh('churn_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Fresh milk liquid interior surface with gentle meniscus
  const rMilk = L.rInnerBody * 0.78;
  const milkGeo = makeLatheProfile([
    [0, L.milkLevelY - 0.018 * S],
    [rMilk, L.milkLevelY - 0.018 * S],
    [rMilk, L.milkLevelY + 0.005 * S],
    [rMilk * 0.88, L.milkLevelY],
    [0, L.milkLevelY]
  ], lodSeg(20, 12));
  const milkMesh = markNamedPart(makeMesh('churn_milk_surface', milkGeo, matMilk));
  animGroup.add(milkMesh);
  milkGeo.dispose();

  // 4. Secondary reinforcing rolled bands (closed perimeter loops, stepped proud >= 0.008*S)
  const makeHoopGeo = (rIn, rOut, yBot, yTop) => {
    const midY = (yBot + yTop) * 0.5;
    return makeLatheProfile([
      [rIn, yBot],
      [rOut - 0.003 * S, yBot],
      [rOut, midY],
      [rOut - 0.003 * S, yTop],
      [rIn, yTop],
      [rIn, yBot]
    ], latheSegs);
  };

  const baseBandGeo = makeHoopGeo(L.rBase - 0.006 * S, L.rBase + 0.012 * S, L.gasketH + 0.008 * S, L.gasketH + 0.056 * S);
  const baseBand = markNamedPart(makeMesh('churn_base_band', baseBandGeo, matTrim));
  animGroup.add(baseBand);
  baseBandGeo.dispose();

  const bellyBandY = L.shoulderBotY - 0.022 * S;
  const bellyBandGeo = makeHoopGeo(L.rBody - 0.006 * S, L.rBody + 0.013 * S, bellyBandY - 0.018 * S, bellyBandY + 0.018 * S);
  const bellyBand = markNamedPart(makeMesh('churn_belly_band', bellyBandGeo, matTrim));
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  const neckCollarGeo = makeHoopGeo(L.rNeck - 0.005 * S, L.rNeck + 0.013 * S, L.neckBotY + 0.008 * S, L.neckBotY + 0.036 * S);
  const neckCollar = markNamedPart(makeMesh('churn_neck_collar', neckCollarGeo, matBrass));
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  // 8 domed 1.5x rivets around the upper belly hoop (all-around detail for front_34 & back_34)
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rRiv = L.rBody + 0.012 * S;
    const riv = makeMesh(`churn_belly_rivet_${i}`, rivetGeo, matBrass);
    riv.position.set(Math.sin(ang) * rRiv, bellyBandY, Math.cos(ang) * rRiv);
    animGroup.add(riv);
  }

  // 5. Front embossed dairy plaque & 256x160 canvas decal (+Z)
  const plaqueW = 0.145 * S;
  const plaqueH = 0.095 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-plaqueW * 0.5, plaqueH * 0.42],
    [plaqueW * 0.5, plaqueH * 0.42],
    [plaqueW * 0.46, -plaqueH * 0.42],
    [0, -plaqueH * 0.52],
    [-plaqueW * 0.46, -plaqueH * 0.42]
  ], 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const plaqueMesh = markNamedPart(makeMesh('churn_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.bellyMidY, L.rBelly - 0.002 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  for (const sx of [-1, 1]) {
    const pRiv = makeMesh(`churn_plaque_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
    pRiv.position.set(sx * plaqueW * 0.36, L.bellyMidY + plaqueH * 0.24, L.rBelly + 0.011 * S);
    animGroup.add(pRiv);
  }

  const matDairyDecal = makeCanvasDecal('mat_churn_dairy_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRESH MILK', w * 0.5, h * 0.36, w - 44);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('GRADE A · 40L', w * 0.5, h * 0.70, w - 48);
  }, { width: 256, height: 160, roughness: 0.36, metalness: 0.08 });
  mountSurfaceDecal('churn_dairy_decal', plaqueMesh, matDairyDecal, [plaqueW * 0.80, plaqueH * 0.72], {
    face: '+z',
    offsetUV: [0, 0.002 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Front neck toggle clasp + localized freshness seal indicator (+Z focal affordance)
  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, 0.024 * S, 0.007 * S, 2, 2.5));
  const latchBase = markNamedPart(makeMesh('churn_latch_base', latchBaseGeo, matIron));
  latchBase.position.set(0, L.neckTopY - 0.048 * S, L.rNeck + 0.010 * S);
  animGroup.add(latchBase);
  latchBaseGeo.dispose();

  const latchLoopGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 14);
  const latchLoop = makeMesh('churn_latch_loop', latchLoopGeo, matBrass);
  latchLoop.position.set(0, L.neckTopY - 0.062 * S, L.rNeck + 0.022 * S);
  animGroup.add(latchLoop);
  latchLoopGeo.dispose();

  const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const sealMesh = markNamedPart(makeMesh('churn_status_indicator', sealGeo, matSealGlow, false));
  sealMesh.position.set(0, L.neckTopY - 0.036 * S, L.rNeck + 0.025 * S);
  animGroup.add(sealMesh);
  sealGeo.dispose();

  // 7. Rear heavy-duty hinge plate, knuckles & pin (-Z back_34 detail + mechanical bridge)
  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.022 * S, 0.006 * S, 2, 2.5));
  const hingePlate = markNamedPart(makeMesh('churn_back_hinge_plate', hingePlateGeo, matIron));
  hingePlate.position.set(0, L.lidHingeY - 0.028 * S, -(L.rNeck + 0.008 * S));
  animGroup.add(hingePlate);
  hingePlateGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.018 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`churn_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matIron);
    kn.position.set(sx * 0.022 * S, L.lidHingeY, L.lidHingeZ);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.076 * S, 10);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = markNamedPart(makeMesh('churn_hinge_pin', hingePinGeo, matBrass));
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // 8. Optional structure knob: Forged side handles with wooden grips + hanging brass dairy tag
  if (hasSideHandlesAndTag) {
    const handleYTop = L.neckBotY - 0.018 * S;
    const handleYBot = L.shoulderBotY + 0.028 * S;
    const handleMidY = (handleYTop + handleYBot) * 0.5;
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.056 * S, 0.006 * S, 2, 2.4));
    const woodGripGeo = makeLatheProfile([
      [0, -0.036 * S],
      [0.014 * S, -0.036 * S],
      [0.018 * S, 0],
      [0.014 * S, 0.036 * S],
      [0, 0.036 * S]
    ], lodSeg(14, 8));
    woodGripGeo.rotateX(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const rShoulderMid = L.rNeck + (L.rBody - L.rNeck) * 0.42;

      const brk = markNamedPart(makeMesh(`churn_handle_bracket_${sideTag}`, bracketGeo, matIron));
      brk.position.set(sx * (rShoulderMid + 0.004 * S), handleMidY, 0);
      brk.rotation.z = -sx * 0.42;
      animGroup.add(brk);

      for (const sz of [-1, 1]) {
        const bRiv = makeMesh(`churn_handle_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        bRiv.position.set(sx * (rShoulderMid + 0.016 * S), handleMidY, sz * 0.018 * S);
        animGroup.add(bRiv);
      }

      const loopPts = [
        [sx * (rShoulderMid - 0.006 * S), handleMidY, -0.024 * S],
        [sx * (L.rBody + 0.042 * S), handleMidY + 0.024 * S, -0.036 * S],
        [sx * (L.rBody + 0.058 * S), handleMidY + 0.030 * S, 0],
        [sx * (L.rBody + 0.042 * S), handleMidY + 0.024 * S, 0.036 * S],
        [sx * (rShoulderMid - 0.006 * S), handleMidY, 0.024 * S]
      ];
      const loopGeo = makeTaperedTube(loopPts, 0.0095 * S, lodSeg(16, 10), lodSeg(10, 6));
      const loopMesh = markNamedPart(makeMesh(`churn_handle_${sideTag}`, loopGeo, matIron));
      animGroup.add(loopMesh);
      loopGeo.dispose();

      const grip = markNamedPart(makeMesh(`churn_handle_grip_${sideTag}`, woodGripGeo, matWood));
      grip.position.set(sx * (L.rBody + 0.056 * S), handleMidY + 0.029 * S, 0);
      animGroup.add(grip);
    }
    bracketGeo.dispose();
    woodGripGeo.dispose();

    // Asymmetric focal accent: hanging brass dairy farm tag on front-right shoulder
    const tagAnchor = [-L.rNeck * 0.72, L.neckBotY + 0.018 * S, L.rNeck * 0.78];
    const tagCenter = [-L.rBody * 0.66, L.shoulderBotY + 0.055 * S, L.rBody * 0.74];
    makeStrutBetween('churn_tag_chain', tagAnchor, tagCenter, 0.004 * S, matBrass, { embed: 0.010 * S, parent: animGroup });

    const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.026 * S, 0.034 * S],
      [0.026 * S, 0.034 * S],
      [0.034 * S, 0.012 * S],
      [0.028 * S, -0.034 * S],
      [-0.028 * S, -0.034 * S],
      [-0.034 * S, 0.012 * S]
    ], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
    const tagMesh = markNamedPart(makeMesh('churn_brass_tag', tagGeo, matBrass));
    tagMesh.position.set(tagCenter[0], tagCenter[1] - 0.018 * S, tagCenter[2] + 0.004 * S);
    tagMesh.rotation.set(-0.22, -0.68, (rand() - 0.5) * 0.10);
    animGroup.add(tagMesh);
    tagGeo.dispose();
  }
  rivetGeo.dispose();

  // 9. Articulated zeroed lid_pivot -> lid_open_offset (opens upward around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidBaseY = L.neckTopY - L.lidHingeY;
  const plugBotY = lidBaseY - 0.038 * S;
  const rPlug = L.rInnerNeck - 0.005 * S;

  const lidGeo = makeLatheProfile([
    [0, plugBotY],
    [rPlug, plugBotY],
    [rPlug, lidBaseY - 0.004 * S],
    [L.lidBrimR, lidBaseY - 0.008 * S],
    [L.lidBrimR + 0.005 * S, lidBaseY + 0.006 * S],
    [L.lidBrimR * 0.94, lidBaseY + 0.024 * S],
    [L.rNeck * 0.88, lidBaseY + L.lidCrownH * 0.56],
    [L.rNeck * 0.52, lidBaseY + L.lidCrownH * 0.92],
    [L.rNeck * 0.24, lidBaseY + L.lidCrownH],
    [0, lidBaseY + L.lidCrownH]
  ], latheSegs);
  const lidMesh = markNamedPart(makeMesh('churn_lid', lidGeo, matBody));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid top arch handle + twin foot pads (rich top_down detail)
  const lidHandlePts = [
    [-0.056 * S, lidBaseY + L.lidCrownH * 0.80, lidCenterZ],
    [-0.052 * S, lidBaseY + L.lidCrownH + 0.044 * S, lidCenterZ],
    [0, lidBaseY + L.lidCrownH + 0.056 * S, lidCenterZ],
    [0.052 * S, lidBaseY + L.lidCrownH + 0.044 * S, lidCenterZ],
    [0.056 * S, lidBaseY + L.lidCrownH * 0.80, lidCenterZ]
  ];
  const lidHandleGeo = makeTaperedTube(lidHandlePts, 0.011 * S, lodSeg(16, 10), lodSeg(10, 6));
  const lidHandle = markNamedPart(makeMesh('churn_lid_handle', lidHandleGeo, matTrim));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const padGeo = new THREE.CylinderGeometry(0.017 * S, 0.020 * S, 0.014 * S, 10);
  for (const sx of [-1, 1]) {
    const pad = makeMesh(`churn_lid_handle_pad_${sx > 0 ? 'l' : 'r'}`, padGeo, matBrass);
    pad.position.set(sx * 0.054 * S, lidBaseY + L.lidCrownH * 0.86, lidCenterZ);
    lidOffset.add(pad);
  }
  padGeo.dispose();

  // Lid rear hinge strap + front hasp tongue
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.016 * S, 0.056 * S, 0.005 * S, 1, 2.6));
  const hingeStrap = markNamedPart(makeMesh('churn_lid_hinge_strap', hingeStrapGeo, matBrass));
  hingeStrap.position.set(0, lidBaseY + 0.004 * S, 0.022 * S);
  lidOffset.add(hingeStrap);
  hingeStrapGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.046 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const hasp = markNamedPart(makeMesh('churn_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, lidBaseY - 0.012 * S, lidCenterZ + L.lidBrimR - 0.004 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 10. Sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.milkLevelY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, lidBaseY + L.lidCrownH + 0.058 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.rNeck * 0.72, L.neckBotY + 0.018 * S, L.rNeck * 0.78], [0, -0.68, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_churn_body',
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