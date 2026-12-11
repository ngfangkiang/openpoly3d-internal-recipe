// Asset: accordion_bellows | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Style: vinyl_chibi

export const meta = {
  id: 'accordion_bellows',
  name: 'Accordion Bellows',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'crafting_tool', 'customizable_colorway'],
  sceneTags: ['crafting', 'forge', 'bellows', 'accordion', 'blacksmith', 'leather', 'wood', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top ornate medallion surface of the upper bellows paddle for stacking small props',
    interior_socket: 'Underside air-intake flapper valve port for airflow or ember VFX',
    slot_1: 'Tapered brass nozzle outlet tip for forced-air stream or forge spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_oak',
      options: ['artisan_oak', 'forgemaster_iron', 'gilded_hearth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pleatCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasNozzleGuardAndStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      label: 'Artisan Forge Bellows',
      values: { colorway: 'artisan_oak', accentColor: '', pleatCount: 4, hasNozzleGuardAndStand: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hearth Bellows',
      values: { colorway: 'forgemaster_iron', accentColor: '', pleatCount: 3, hasNozzleGuardAndStand: false, openAmount: 0.1, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Master Bellows',
      values: { colorway: 'gilded_hearth', accentColor: '', pleatCount: 6, hasNozzleGuardAndStand: true, openAmount: 0.9, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Ember-Lit Forge Bellows',
      values: { colorway: 'forgemaster_iron', accentColor: '#FF9E2C', pleatCount: 5, hasNozzleGuardAndStand: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open Field Bellows',
      values: { colorway: 'gilded_hearth', accentColor: '#00E5FF', pleatCount: 5, hasNozzleGuardAndStand: false, openAmount: 0.8, nightMode: false, scale: 0.90 }
    }
  },
  relatedAssets: [
    'blacksmith_anvil_block',
    'coal_forge_hearth',
    'forged_iron_tongs',
    'quench_water_barrel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_oak', 'forgemaster_iron', 'gilded_hearth'], 'artisan_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pleatCount = clampInt(options.pleatCount, 3, 6, 4);
  const hasNozzleGuardAndStand = options.hasNozzleGuardAndStand !== undefined ? Boolean(options.hasNozzleGuardAndStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pleatCount, hasNozzleGuardAndStand, openAmount, nightMode, scale: scaleVal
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
    artisan_oak:      { wood: '#9C6B3F', woodDark: '#6E4726', leather: '#7A3E2A', fold: '#4F2418', brass: '#D4A24C', iron: '#3A414A', ember: '#FF9E2C' },
    forgemaster_iron: { wood: '#5E4636', woodDark: '#3E2E24', leather: '#4B3630', fold: '#2D201D', brass: '#B8C4D0', iron: '#2C313A', ember: '#FF5E2C' },
    gilded_hearth:    { wood: '#843B2E', woodDark: '#59231B', leather: '#A34832', fold: '#6A291C', brass: '#E6B84C', iron: '#433834', ember: '#FFCA3A' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_oak;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const bodyW = 0.44 * S;
  const paddleT = 0.034 * S;
  const neckZ = -0.23 * S;
  const bellyZ = 0.05 * S;
  const handleRootZ = 0.24 * S;
  const handleLen = 0.19 * S;
  const nozzleLen = 0.24 * S;
  const standH = hasNozzleGuardAndStand ? 0.072 * S : 0.024 * S;
  const lowerPaddleY = standH + paddleT * 0.5;
  const lowerTopY = lowerPaddleY + paddleT * 0.5;
  const bellowsClosedH = 0.074 * S;
  const hingeY = lowerTopY + bellowsClosedH * 0.5;
  const hingeZ = neckZ + 0.024 * S;
  const maxOpenRad = 0.54;
  const openAng = openAmount * maxOpenRad;
  const upperLocalY = bellowsClosedH * 0.5 + paddleT * 0.5;
  const rNozzleBase = 0.044 * S;
  const rNozzleTip = 0.018 * S;
  const rHandle = 0.024 * S;
  const rMedallion = 0.095 * S;
  const rRivet = 0.010 * S;
  const rValve = 0.068 * S;

  const L = strictLayout({
    S, bodyW, paddleT, neckZ, bellyZ, handleRootZ, handleLen, nozzleLen,
    standH, lowerPaddleY, lowerTopY, bellowsClosedH, hingeY, hingeZ,
    maxOpenRad, openAng, upperLocalY,
    rNozzleBase, rNozzleTip, rHandle, rMedallion, rRivet, rValve,
    pleatCount, hasNozzleGuardAndStand
  });

  const matWood = makeMat('mat_bellows_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_bellows_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_bellows_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.68, metalness: 0.03,
    microTexture: true, microKind: 'leather', weathering: roleProfile.weatheringPreset
  });
  const matLeatherFold = makeMat('mat_bellows_fold', 'cloth_accent', {
    color: pal.fold, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matBrass = makeMat('mat_bellows_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_bellows_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matEmber = makeMat('mat_bellows_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.18,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_bellows_wood) matByName.mat_bellows_wood.color.set(p.wood);
    if (matByName.mat_bellows_wood_dark) matByName.mat_bellows_wood_dark.color.set(p.woodDark);
    if (matByName.mat_bellows_leather) matByName.mat_bellows_leather.color.set(p.leather);
    if (matByName.mat_bellows_fold) matByName.mat_bellows_fold.color.set(p.fold);
    if (matByName.mat_bellows_brass) matByName.mat_bellows_brass.color.set(p.brass);
    if (matByName.mat_bellows_iron) matByName.mat_bellows_iron.color.set(p.iron);
    if (matByName.mat_bellows_ember) {
      matByName.mat_bellows_ember.color.set(eHex);
      setDayEmissive(matByName.mat_bellows_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_bellows_ember, eHex, 1.45);
    }
  });

  const makeTeardropGeo = (scaleW, scaleL, thickness, bevelSize) => {
    const hw = L.bodyW * 0.5 * scaleW;
    const pts = [
      [0, L.neckZ * scaleL],
      [hw * 0.34, (L.neckZ + 0.04 * S) * scaleL],
      [hw * 0.78, -0.07 * S * scaleL],
      [hw * 1.00, L.bellyZ * scaleL],
      [hw * 0.86, 0.16 * S * scaleL],
      [hw * 0.34, L.handleRootZ * scaleL],
      [-hw * 0.34, L.handleRootZ * scaleL],
      [-hw * 0.86, 0.16 * S * scaleL],
      [-hw * 1.00, L.bellyZ * scaleL],
      [-hw * 0.78, -0.07 * S * scaleL],
      [-hw * 0.34, (L.neckZ + 0.04 * S) * scaleL]
    ];
    const geo = makeBeveledExtrude(pts, thickness, bevelSize, {
      axis: 'y',
      cornerRadius: 0.024 * S * scaleW,
      cornerSegments: 3,
      bevelSegments: 2
    });
    const posAttr = geo.getAttribute('position');
    let maxXNegZ = 0;
    let maxXPosZ = 0;
    for (let i = 0; i < posAttr.count; i++) {
      const ax = Math.abs(posAttr.getX(i));
      const az = posAttr.getZ(i);
      if (az < -0.06 * S && ax > maxXNegZ) maxXNegZ = ax;
      if (az > 0.06 * S && ax > maxXPosZ) maxXPosZ = ax;
    }
    if (maxXNegZ > maxXPosZ) geo.rotateY(Math.PI);
    return geo;
  };

  const makeHandleGeo = () => {
    const hGeo = makeLatheProfile([
      [0, 0],
      [L.rHandle * 0.95, 0],
      [L.rHandle * 0.98, 0.025 * S],
      [L.rHandle * 0.78, 0.055 * S],
      [L.rHandle * 1.12, 0.115 * S],
      [L.rHandle * 1.05, 0.155 * S],
      [L.rHandle * 1.24, 0.175 * S],
      [L.rHandle * 0.85, L.handleLen],
      [0, L.handleLen]
    ], 14);
    hGeo.rotateX(Math.PI * 0.5);
    return hGeo;
  };

  const rivetPerimeter = [
    [-0.082, -0.155], [0.082, -0.155],
    [-0.162, -0.055], [0.162, -0.055],
    [-0.194, 0.050],  [0.194, 0.050],
    [-0.164, 0.148],  [0.164, 0.148],
    [-0.082, 0.212],  [0.082, 0.212]
  ];
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [L.rHandle * 1.22, 0],
    [L.rHandle * 1.26, 0.018 * S],
    [L.rHandle * 1.16, 0.036 * S],
    [0, 0.036 * S]
  ], 12);
  ferruleGeo.rotateX(Math.PI * 0.5);

  const lowerGeo = makeTeardropGeo(1.0, 1.0, L.paddleT, 0.008 * S);
  const lowerPaddle = markNamedPart(makeMesh('bellows_lower_paddle', lowerGeo, matWood));
  lowerPaddle.position.set(0, L.lowerPaddleY, 0);
  animGroup.add(lowerPaddle);
  lowerGeo.dispose();

  const handleGeo = makeHandleGeo();
  const lowerHandle = markNamedPart(makeMesh('bellows_lower_handle', handleGeo, matWoodDark));
  lowerHandle.position.set(0, L.lowerPaddleY, L.handleRootZ - 0.018 * S);
  animGroup.add(lowerHandle);

  const lowerFerrule = makeMesh('bellows_lower_ferrule', ferruleGeo, matBrass);
  lowerFerrule.position.set(0, L.lowerPaddleY, L.handleRootZ - 0.010 * S);
  animGroup.add(lowerFerrule);

  for (const [idx, pt] of rivetPerimeter.entries()) {
    const rv = makeMesh(`bellows_lower_rivet_${idx + 1}`, rivetGeo, matBrass);
    rv.position.set(pt[0] * S, L.lowerPaddleY - L.paddleT * 0.5 - 0.002 * S, pt[1] * S);
    animGroup.add(rv);
  }

  const valveRingGeo = makeLatheProfile([
    [0, 0],
    [L.rValve, 0],
    [L.rValve * 1.04, 0.008 * S],
    [L.rValve * 0.88, 0.016 * S],
    [0, 0.016 * S]
  ], 16);
  const intakeValve = markNamedPart(makeMesh('bellows_intake_valve', valveRingGeo, matIron));
  intakeValve.rotation.x = Math.PI;
  intakeValve.position.set(0, L.lowerPaddleY - L.paddleT * 0.5 + 0.004 * S, L.bellyZ);
  animGroup.add(intakeValve);
  valveRingGeo.dispose();

  const valveCoreGeo = makeFaceted(new THREE.CylinderGeometry(L.rValve * 0.42, L.rValve * 0.48, 0.010 * S, 8));
  const valveCore = makeMesh('bellows_intake_core', valveCoreGeo, matEmber, false);
  valveCore.position.set(0, L.lowerPaddleY - L.paddleT * 0.5 - 0.010 * S, L.bellyZ);
  animGroup.add(valveCore);
  valveCoreGeo.dispose();

  if (L.hasNozzleGuardAndStand) {
    const standRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.34 * S, 0.007 * S, 2, 2.4));
    for (const [sIdx, sx] of [-1, 1].entries()) {
      const rail = makeMesh(`bellows_stand_rail_${sIdx === 0 ? 'r' : 'l'}`, standRailGeo, matIron);
      rail.position.set(sx * 0.145 * S, 0.013 * S, 0.01 * S);
      animGroup.add(rail);

      makeStrutBetween(
        `bellows_stand_post_f_${sIdx === 0 ? 'r' : 'l'}`,
        [sx * 0.145 * S, 0.016 * S, 0.135 * S],
        [sx * 0.135 * S, L.lowerPaddleY, 0.125 * S],
        [0.015 * S, 0.014 * S],
        matIron,
        { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `bellows_stand_post_b_${sIdx === 0 ? 'r' : 'l'}`,
        [sx * 0.145 * S, 0.016 * S, -0.115 * S],
        [sx * 0.105 * S, L.lowerPaddleY, -0.105 * S],
        [0.015 * S, 0.014 * S],
        matIron,
        { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );
    }
    standRailGeo.dispose();

    const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.020 * S, 0.028 * S, 0.006 * S, 2, 2.4));
    for (const [cIdx, cz] of [0.135, -0.115].entries()) {
      const bar = makeMesh(`bellows_stand_cross_${cIdx + 1}`, crossBarGeo, matWoodDark);
      bar.position.set(0, 0.026 * S, cz * S);
      animGroup.add(bar);
    }
    crossBarGeo.dispose();

    const loopPts = [
      [0, L.lowerPaddleY, L.handleRootZ + L.handleLen - 0.012 * S],
      [0.028 * S, L.lowerPaddleY - 0.018 * S, L.handleRootZ + L.handleLen + 0.028 * S],
      [0, L.lowerPaddleY - 0.036 * S, L.handleRootZ + L.handleLen + 0.056 * S],
      [-0.028 * S, L.lowerPaddleY - 0.018 * S, L.handleRootZ + L.handleLen + 0.028 * S]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.009 * S, 16, 8, { closed: true, profile: 'strap', aspect: 1.5 });
    const hangLoop = markNamedPart(makeMesh('bellows_hanging_loop', loopGeo, matLeather));
    animGroup.add(hangLoop);
    loopGeo.dispose();
  } else {
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.standH + 0.008 * S, 0.046 * S, 0.009 * S, 2, 2.4));
    for (const [fIdx, fp] of [[-0.125, 0.115], [0.125, 0.115], [-0.075, -0.125], [0.075, -0.125]].entries()) {
      const ft = makeMesh(`bellows_foot_${fIdx + 1}`, footGeo, matIron);
      ft.position.set(fp[0] * S, L.standH * 0.5, fp[1] * S);
      animGroup.add(ft);
    }
    footGeo.dispose();
  }

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, L.bellowsClosedH + L.paddleT * 1.45, 0.088 * S, 0.018 * S, 2, 2.4));
  const hingeCollar = markNamedPart(makeMesh('bellows_hinge_collar', collarGeo, matIron));
  hingeCollar.position.set(0, L.hingeY, L.hingeZ - 0.012 * S);
  animGroup.add(hingeCollar);
  collarGeo.dispose();

  const nozzleGeo = makeLatheProfile([
    [0, 0],
    [L.rNozzleBase * 1.05, 0],
    [L.rNozzleBase * 0.96, 0.035 * S],
    [L.rNozzleBase * 0.72, 0.115 * S],
    [L.rNozzleTip * 1.15, L.nozzleLen - 0.024 * S],
    [L.rNozzleTip * 1.32, L.nozzleLen - 0.010 * S],
    [L.rNozzleTip * 1.12, L.nozzleLen],
    [L.rNozzleTip * 0.55, L.nozzleLen],
    [L.rNozzleTip * 0.48, L.nozzleLen - 0.025 * S],
    [0, L.nozzleLen - 0.025 * S]
  ], 18);
  nozzleGeo.rotateX(-Math.PI * 0.5);
  const nozzleMesh = markNamedPart(makeMesh('bellows_brass_nozzle', nozzleGeo, matBrass));
  nozzleMesh.position.set(0, L.hingeY - 0.004 * S, L.neckZ + 0.018 * S);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  for (const [rIdx, rz, rad] of [[1, -0.055, L.rNozzleBase * 0.90], [2, -0.145, L.rNozzleBase * 0.64]]) {
    const ringGeo = new THREE.TorusGeometry(rad, 0.008 * S, 8, 16);
    const ring = makeMesh(`bellows_nozzle_ring_${rIdx}`, ringGeo, matBrass);
    ring.position.set(0, L.hingeY - 0.004 * S, L.neckZ + rz * S);
    animGroup.add(ring);
    ringGeo.dispose();
  }

  if (L.hasNozzleGuardAndStand) {
    const guardGeo = makeLatheProfile([
      [0, 0],
      [L.rNozzleBase * 1.35, 0],
      [L.rNozzleBase * 1.52, 0.014 * S],
      [L.rNozzleBase * 1.28, 0.028 * S],
      [0, 0.028 * S]
    ], 14);
    guardGeo.rotateX(-Math.PI * 0.5);
    const nozzleGuard = markNamedPart(makeMesh('bellows_nozzle_guard', guardGeo, matIron));
    nozzleGuard.position.set(0, L.hingeY - 0.004 * S, L.neckZ - 0.022 * S);
    animGroup.add(nozzleGuard);
    guardGeo.dispose();
  }

  const openSpanY = L.bellowsClosedH + 0.42 * S * Math.sin(L.openAng);
  const ribThick = Math.max(0.014 * S, (openSpanY / L.pleatCount) * 0.44);
  const valleyThick = Math.max(0.018 * S, (openSpanY / L.pleatCount) * 0.72);
  const pleatRibGeo = makeTeardropGeo(0.93, 0.94, ribThick, 0.005 * S);
  const pleatValleyGeo = makeTeardropGeo(0.80, 0.86, valleyThick, 0.004 * S);
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, ribThick * 0.85, 0.036 * S, 0.005 * S, 1, 2.4));

  for (let i = 0; i < L.pleatCount; i++) {
    const fMid = (i + 0.5) / L.pleatCount;
    const pleatAng = -L.openAng * fMid;
    const pleatBaseY = (fMid - 0.5) * L.bellowsClosedH;

    const pleatGroup = makeOffsetGroup(animGroup, `bellows_pleat_${i + 1}_offset`, {
      pos: [0, L.hingeY, L.hingeZ],
      rot: [pleatAng, 0, 0]
    });

    const rib = makeMesh(`bellows_pleat_rib_${i + 1}`, pleatRibGeo, matLeather);
    rib.position.set(0, pleatBaseY, -L.hingeZ);
    pleatGroup.add(rib);

    const valley = makeMesh(`bellows_pleat_valley_${i + 1}`, pleatValleyGeo, matLeatherFold);
    valley.position.set(0, pleatBaseY + ribThick * 0.48, -L.hingeZ);
    pleatGroup.add(valley);

    for (const [cIdx, sx] of [-1, 1].entries()) {
      const clip = makeMesh(`bellows_pleat_clip_${i + 1}_${cIdx === 0 ? 'r' : 'l'}`, clipGeo, matBrass);
      clip.position.set(sx * (L.bodyW * 0.468), pleatBaseY, L.bellyZ - L.hingeZ);
      pleatGroup.add(clip);
    }
  }
  pleatRibGeo.dispose();
  pleatValleyGeo.dispose();
  clipGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-36, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openAng, 0, 0] });

  const upperGeo = makeTeardropGeo(1.0, 1.0, L.paddleT, 0.008 * S);
  const upperPaddle = markNamedPart(makeMesh('bellows_upper_paddle', upperGeo, matWood));
  upperPaddle.position.set(0, L.upperLocalY, -L.hingeZ);
  lidOffset.add(upperPaddle);
  upperGeo.dispose();

  const upperHandle = markNamedPart(makeMesh('bellows_upper_handle', handleGeo, matWoodDark));
  upperHandle.position.set(0, L.upperLocalY, L.handleRootZ - 0.018 * S - L.hingeZ);
  lidOffset.add(upperHandle);
  handleGeo.dispose();

  const upperFerrule = makeMesh('bellows_upper_ferrule', ferruleGeo, matBrass);
  upperFerrule.position.set(0, L.upperLocalY, L.handleRootZ - 0.010 * S - L.hingeZ);
  lidOffset.add(upperFerrule);
  ferruleGeo.dispose();

  for (const [idx, pt] of rivetPerimeter.entries()) {
    const rv = makeMesh(`bellows_upper_rivet_${idx + 1}`, rivetGeo, matBrass);
    rv.position.set(pt[0] * S, L.upperLocalY + L.paddleT * 0.5 + 0.002 * S, pt[1] * S - L.hingeZ);
    lidOffset.add(rv);
  }
  rivetGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.012 * S, 0.115 * S, 0.004 * S, 1, 2.4));
  for (const [stIdx, sx] of [-1, 1].entries()) {
    const strap = makeMesh(`bellows_hinge_strap_${stIdx === 0 ? 'r' : 'l'}`, strapGeo, matBrass);
    strap.position.set(sx * 0.048 * S, L.upperLocalY + L.paddleT * 0.5 + 0.004 * S, 0.042 * S);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rMedallion, 0],
    [L.rMedallion * 1.03, 0.007 * S],
    [L.rMedallion * 0.90, 0.015 * S],
    [L.rMedallion * 0.78, 0.012 * S],
    [0, 0.012 * S]
  ], 20));
  const medallion = markNamedPart(makeMesh('bellows_brass_medallion', medGeo, matBrass));
  medallion.position.set(0, L.upperLocalY + L.paddleT * 0.5 - 0.002 * S, L.bellyZ - L.hingeZ);
  lidOffset.add(medallion);
  medGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_bellows_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#3B2518';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = w * 0.045;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = w * 0.022;
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.34, cy + Math.sin(a) * r * 0.34);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.78, cy + Math.sin(a) * r * 0.78);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = `bold ${Math.round(w * 0.14)}px serif`;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FORGE', cx, cy + r * 0.56, r * 1.15);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.28 });

  const decalDiam = L.rMedallion * 1.52;
  mountSurfaceDecal('bellows_medallion_crest', medallion, matCrestDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const emberGem = markNamedPart(makeMesh('bellows_ember_gem', gemGeo, matEmber, false));
  emberGem.scale.set(1.0, 0.58, 1.0);
  emberGem.position.set(0, L.upperLocalY + L.paddleT * 0.5 + 0.017 * S, L.bellyZ - L.hingeZ);
  lidOffset.add(emberGem);
  gemGeo.dispose();

  addSocket('top_stack', lidOffset, [0, L.upperLocalY + L.paddleT * 0.5 + 0.026 * S, L.bellyZ - L.hingeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.lowerPaddleY - L.paddleT * 0.5 - 0.012 * S, L.bellyZ], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.hingeY - 0.004 * S, L.neckZ - L.nozzleLen + 0.018 * S], [0, Math.PI, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_accordion_bellows',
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