// Asset: dragon_head_forge_bellows | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted draconic tuyere nozzle, pleated leather chamber, oak cradle & hinged overhead pump lever

export const meta = {
  id: 'dragon_head_forge_bellows',
  name: 'Dragon Head Forge Bellows',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['forge', 'blacksmith', 'bellows', 'dragon', 'crafting', 'fantasy', 'hearth'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    mouth_fx: 'Dragon nozzle mouth opening for forge air blast, sparks, or flame breath VFX',
    top_stack: 'Center of upper bellows board for resting small tools or tongs',
    slot_1: 'Rear bellows handle grip anchor for blacksmith interaction or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_forge',
      options: ['royal_forge', 'obsidian_drake', 'dwarven_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellowsLength: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.18,
      step: 0.05
    },
    hasOverheadLever: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pumpAmount: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Forge Drake',
      values: { colorway: 'royal_forge', accentColor: '', bellowsLength: 0.96, hasOverheadLever: true, pumpAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hand-Pump Bellows',
      values: { colorway: 'obsidian_drake', accentColor: '', bellowsLength: 0.78, hasOverheadLever: false, pumpAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Dwarven Great-Bellows',
      values: { colorway: 'dwarven_brass', accentColor: '', bellowsLength: 1.18, hasOverheadLever: true, pumpAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Ember-Stoked Night Forge',
      values: { colorway: 'obsidian_drake', accentColor: '#FF5E1A', bellowsLength: 1.02, hasOverheadLever: true, pumpAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Runeforged Brass Bellows',
      values: { colorway: 'dwarven_brass', accentColor: '#00E5FF', bellowsLength: 1.10, hasOverheadLever: false, pumpAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dwarven_forge_anvil',
    'blacksmith_quench_barrel',
    'iron_coal_brazier',
    'forged_hammer_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCreatureHeadLoft, evalCreatureHeadPoint, makeConformedHeadArmor,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_forge', 'obsidian_drake', 'dwarven_brass'], 'royal_forge');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellowsLength = clamp(options.bellowsLength, 0.78, 1.18, 0.96);
  const hasOverheadLever = options.hasOverheadLever !== undefined ? Boolean(options.hasOverheadLever) : true;
  const pumpAmount = clamp(options.pumpAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellowsLength, hasOverheadLever, pumpAmount, nightMode, scale: scaleVal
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
    royal_forge:    { wood: '#8A5630', darkWood: '#5C371E', leather: '#6B2429', iron: '#3A404A', trim: '#D4A24C', ember: '#FF8A1F' },
    obsidian_drake: { wood: '#4F3B2E', darkWood: '#33251D', leather: '#3B2832', iron: '#2A2F38', trim: '#B48842', ember: '#FF4B2B' },
    dwarven_brass:  { wood: '#7D4F2A', darkWood: '#52321A', leather: '#5E3822', iron: '#444C56', trim: '#E6B84C', ember: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_forge;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const boardLen = bellowsLength * S;
  const boardHalfW = 0.31 * S;
  const boardThick = 0.048 * S;
  const standH = 0.34 * S;
  const lowerBoardY = standH;
  const lowerTopY = lowerBoardY + boardThick * 0.5;
  const minBagH = 0.18 * S;
  const hingeY = lowerTopY + minBagH;
  const hingeZ = 0.24 * S;
  const rearZ = hingeZ - boardLen;
  const pumpRad = 0.04 + pumpAmount * 0.24;
  const jawRad = 0.08 + pumpAmount * 0.32;
  const dragonLen = 0.42 * S;
  const dragonW = 0.25 * S;
  const dragonH = 0.22 * S;
  const dragonBaseY = lowerTopY + minBagH * 0.52;
  const dragonBaseZ = hingeZ + 0.06 * S;
  const dragonJawY = dragonBaseY - dragonH * 0.22;
  const dragonJawZ = dragonBaseZ + dragonLen * 0.12;
  const nozzleTipZ = dragonBaseZ + dragonLen * 0.84;
  const handleLen = 0.24 * S;
  const handleTipZ = rearZ - handleLen;
  const leverYokeX = boardHalfW + 0.085 * S;
  const leverPivotY = hingeY + 0.44 * S;
  const leverPivotZ = hingeZ - boardLen * 0.48;

  const L = strictLayout({
    S, boardLen, boardHalfW, boardThick, standH, lowerBoardY, lowerTopY,
    minBagH, hingeY, hingeZ, rearZ, pumpRad, jawRad,
    dragonLen, dragonW, dragonH, dragonBaseY, dragonBaseZ, dragonJawY, dragonJawZ,
    nozzleTipZ, handleLen, handleTipZ, leverYokeX, leverPivotY, leverPivotZ,
    hasOverheadLever: hasOverheadLever ? 1 : 0
  });

  const matWood = makeMat('mat_bellows_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_bellows_stand_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_bellows_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'leather', normalScale: 0.55
  });
  const matIron = makeMat('mat_bellows_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', normalScale: 0.35
  });
  const matTrim = makeMat('mat_bellows_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matEmber = makeMat('mat_bellows_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.12,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.24,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_forge;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_bellows_wood) matByName.mat_bellows_wood.color.set(p.wood);
    if (matByName.mat_bellows_stand_wood) matByName.mat_bellows_stand_wood.color.set(p.darkWood);
    if (matByName.mat_bellows_leather) matByName.mat_bellows_leather.color.set(p.leather);
    if (matByName.mat_bellows_iron) matByName.mat_bellows_iron.color.set(p.iron);
    if (matByName.mat_bellows_brass) matByName.mat_bellows_brass.color.set(p.trim);
    if (matByName.mat_bellows_ember) {
      matByName.mat_bellows_ember.color.set(eHex);
      setDayEmissive(matByName.mat_bellows_ember, eHex, 0.24);
      setNightEmissive(matByName.mat_bellows_ember, eHex, 1.45);
    }
  });

  const makePearProfile = (lenVal, halfWVal, inset = 0) => {
    const pts = [];
    const nPts = lodSeg(22, 14);
    const lEff = Math.max(0.08 * S, lenVal - inset * 2);
    const wEff = Math.max(0.04 * S, halfWVal - inset);
    for (let i = 0; i < nPts; i++) {
      const a = (i / nPts) * Math.PI * 2;
      const c = Math.cos(a);
      const s = Math.sin(a);
      const t = (1 - c) * 0.5;
      const zLocal = -inset - t * lEff;
      const bulge = (0.34 + 0.82 * Math.sin(t * Math.PI * 0.78)) / 1.12;
      const xLocal = s * wEff * bulge;
      pts.push([zLocal, xLocal]);
    }
    return pts;
  };

  const makePearBoardGeo = (lenVal, halfWVal, thickVal, inset = 0) => {
    const profOuter = makePearProfile(lenVal, halfWVal, inset);
    const profBevel = makePearProfile(lenVal, halfWVal, inset + thickVal * 0.22);
    const hHalf = thickVal * 0.5;
    const hInner = hHalf * 0.68;
    return makeLoftSurface(
      [[0, -hHalf, 0], [0, -hInner, 0], [0, hInner, 0], [0, hHalf, 0]],
      [
        { t: 0.0, profile: profBevel, scale: 1.0 },
        { t: 0.22, profile: profOuter, scale: 1.0 },
        { t: 0.78, profile: profOuter, scale: 1.0 },
        { t: 1.0, profile: profBevel, scale: 1.0 }
      ],
      { tubularSeg: 6, radialSeg: profOuter.length, normalHint: [0, 0, 1], binormalHint: [1, 0, 0], smoothCapNormals: false }
    );
  };

  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  // 1. Timber Forge Cradle & Iron-Bound Sled Base
  const runnerLen = L.boardLen * 0.94;
  const runnerW = 0.072 * S;
  const runnerH = 0.068 * S;
  const runnerX = L.boardHalfW * 0.82;
  const runnerCenterZ = L.hingeZ - L.boardLen * 0.48;
  const runnerGeo = makeRoundedBox(runnerW, runnerH, runnerLen, 0.014 * S, 2, 2.35);
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(runnerW + 0.016 * S, runnerH * 0.76, 0.095 * S, 0.010 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const runner = markNamedPart(makeMesh(`stand_runner_${tag}`, runnerGeo, matDarkWood));
    runner.position.set(sx * runnerX, runnerH * 0.5, runnerCenterZ);
    animGroup.add(runner);

    for (const [endTag, sz] of [['f', 1], ['b', -1]]) {
      const shoe = makeMesh(`stand_shoe_${tag}_${endTag}`, footShoeGeo, matIron);
      shoe.position.set(sx * runnerX, runnerH * 0.42, runnerCenterZ + sz * (runnerLen * 0.5 - 0.042 * S));
      animGroup.add(shoe);
    }

    const frontLeg = makeStrutBetween(
      `stand_leg_front_${tag}`,
      [sx * runnerX, runnerH * 0.75, L.hingeZ - L.boardLen * 0.14],
      [sx * (L.boardHalfW * 0.42), L.lowerBoardY - 0.004 * S, L.hingeZ - L.boardLen * 0.18],
      [0.032 * S, 0.028 * S],
      matDarkWood,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(frontLeg);

    const rearLeg = makeStrutBetween(
      `stand_leg_rear_${tag}`,
      [sx * runnerX, runnerH * 0.75, L.hingeZ - L.boardLen * 0.78],
      [sx * (L.boardHalfW * 0.72), L.lowerBoardY - 0.004 * S, L.hingeZ - L.boardLen * 0.74],
      [0.034 * S, 0.028 * S],
      matDarkWood,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(rearLeg);

    makeStrutBetween(
      `stand_brace_side_${tag}`,
      [sx * runnerX, runnerH * 0.75, L.hingeZ - L.boardLen * 0.46],
      [sx * (L.boardHalfW * 0.64), L.lowerBoardY - 0.012 * S, L.hingeZ - L.boardLen * 0.70],
      [0.018 * S, 0.018 * S],
      matIron,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
  }
  runnerGeo.dispose();
  footShoeGeo.dispose();

  const crossBeamGeo = makeRoundedBox(runnerX * 2 + runnerW * 0.6, 0.056 * S, 0.068 * S, 0.010 * S, 2, 2.4);
  for (const [bTag, bz] of [['front', L.hingeZ - L.boardLen * 0.18], ['rear', L.hingeZ - L.boardLen * 0.76]]) {
    const beam = makeMesh(`stand_crossbeam_${bTag}`, crossBeamGeo, matDarkWood);
    beam.position.set(0, runnerH * 0.68, bz);
    animGroup.add(beam);
  }
  crossBeamGeo.dispose();

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardHalfW * 1.48, 0.044 * S, 0.075 * S, 0.008 * S, 1, 2.8));
  const rearCradle = makeMesh('stand_rear_cradle', cradleGeo, matIron);
  rearCradle.position.set(0, L.lowerBoardY - L.boardThick * 0.52, L.hingeZ - L.boardLen * 0.74);
  animGroup.add(rearCradle);
  cradleGeo.dispose();

  // 2. Stationary Lower Teardrop Board, Intake Valve & Rear Lower Handle
  const lowerBoardGeo = makePearBoardGeo(L.boardLen, L.boardHalfW, L.boardThick, 0);
  const lowerBoard = markNamedPart(makeMesh('bellows_board_lower', lowerBoardGeo, matWood));
  lowerBoard.position.set(0, L.lowerBoardY, L.hingeZ);
  animGroup.add(lowerBoard);
  lowerBoardGeo.dispose();

  const lowerRimGeo = bakeConvexEdgeHighlight(makePearBoardGeo(L.boardLen + 0.012 * S, L.boardHalfW + 0.010 * S, L.boardThick * 0.42, 0));
  const lowerRim = makeMesh('bellows_lower_rim', lowerRimGeo, matTrim);
  lowerRim.position.set(0, L.lowerBoardY, L.hingeZ + 0.006 * S);
  animGroup.add(lowerRim);
  lowerRimGeo.dispose();

  const rValve = 0.095 * S;
  const valveRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S], [rValve * 0.86, -0.014 * S], [rValve, -0.006 * S],
    [rValve, 0.010 * S], [rValve * 0.78, 0.014 * S], [0, 0.014 * S]
  ], lodSeg(16, 10)));
  const valveRing = makeMesh('bellows_intake_valve', valveRingGeo, matIron);
  valveRing.position.set(0, L.lowerBoardY - L.boardThick * 0.56, L.hingeZ - L.boardLen * 0.58);
  animGroup.add(valveRing);
  valveRingGeo.dispose();

  const makeHandleGeo = () => makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, 0.032 * S], [0.024 * S, 0.075 * S],
    [0.028 * S, 0.145 * S], [0.035 * S, 0.195 * S], [0.028 * S, L.handleLen - 0.018 * S],
    [0.014 * S, L.handleLen], [0, L.handleLen]
  ], lodSeg(14, 10));

  const lowerHandleGeo = makeHandleGeo();
  const lowerHandle = markNamedPart(makeMesh('bellows_handle_lower', lowerHandleGeo, matDarkWood));
  lowerHandle.rotation.x = -Math.PI * 0.5;
  lowerHandle.position.set(0, L.lowerBoardY, L.rearZ + 0.022 * S);
  animGroup.add(lowerHandle);
  lowerHandleGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.039 * S, 0], [0.041 * S, 0.042 * S], [0.036 * S, 0.046 * S], [0, 0.046 * S]
  ], lodSeg(12, 8)));
  const lowerFerrule = makeMesh('bellows_handle_ferrule_lower', ferruleGeo, matTrim);
  lowerFerrule.rotation.x = -Math.PI * 0.5;
  lowerFerrule.position.set(0, L.lowerBoardY, L.rearZ + 0.026 * S);
  animGroup.add(lowerFerrule);

  // 3. Multi-Pleat Accordion Leather Chamber (Zero-Gap Wedge Interpolation)
  const pleatCount = 4;
  const stepY = L.minBagH / pleatCount;
  const sinPump = Math.sin(L.pumpRad);
  const pleatThick = (stepY + (L.boardLen * 0.62 * sinPump) / pleatCount) * 1.12;
  const pleatInset = 0.024 * S;

  const profValley = makePearProfile(L.boardLen, L.boardHalfW, pleatInset + 0.044 * S);
  const profCrest = makePearProfile(L.boardLen, L.boardHalfW, pleatInset - 0.008 * S);
  const pleatGeo = makeLoftSurface(
    [[0, -pleatThick * 0.5, 0], [0, 0, 0], [0, pleatThick * 0.5, 0]],
    [
      { t: 0.0, profile: profValley, scale: 1.0 },
      { t: 0.5, profile: profCrest, scale: 1.0 },
      { t: 1.0, profile: profValley, scale: 1.0 }
    ],
    { tubularSeg: 6, radialSeg: profCrest.length, normalHint: [0, 0, 1], binormalHint: [1, 0, 0], smoothCapNormals: true }
  );

  for (let i = 0; i < pleatCount; i++) {
    const frac = (i + 0.5) / pleatCount;
    const pleatHolder = makeGroup(`bellows_pleat_holder_${i + 1}`);
    pleatHolder.position.set(0, L.lowerTopY + frac * L.minBagH, L.hingeZ);
    pleatHolder.rotation.x = frac * L.pumpRad;
    animGroup.add(pleatHolder);

    const pleatMesh = markNamedPart(makeMesh(`bellows_pleat_${i + 1}`, pleatGeo, matLeather));
    pleatHolder.add(pleatMesh);

    const lacingBandGeo = makePearBoardGeo(L.boardLen, L.boardHalfW, 0.010 * S, pleatInset - 0.012 * S);
    const lacingBand = makeMesh(`bellows_pleat_seam_${i + 1}`, lacingBandGeo, matTrim);
    pleatHolder.add(lacingBand);
    lacingBandGeo.dispose();
  }
  pleatGeo.dispose();

  // Inner leather gusset core so extreme pump angles never show daylight between pleats
  const coreH = L.minBagH + L.boardLen * 0.44 * sinPump;
  const coreGeo = makePearBoardGeo(L.boardLen * 0.86, L.boardHalfW * 0.74, coreH, 0.02 * S);
  const coreMesh = makeMesh('bellows_inner_gusset', coreGeo, matLeather);
  coreMesh.position.set(0, L.lowerTopY + coreH * 0.42, L.hingeZ - 0.03 * S);
  coreMesh.rotation.x = L.pumpRad * 0.48;
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // 4. Hinged Upper Bellows Board (`lever_pivot`, Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'bellows_pump_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 26] },
    defaultOpenRatio: pumpAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pump_offset', { rot: [L.pumpRad, 0, 0] });

  const upperBoardGeo = makePearBoardGeo(L.boardLen, L.boardHalfW, L.boardThick, 0);
  const upperBoard = markNamedPart(makeMesh('bellows_board_upper', upperBoardGeo, matWood));
  upperBoard.position.set(0, L.boardThick * 0.5, 0);
  leverOffset.add(upperBoard);
  upperBoardGeo.dispose();

  const upperRimGeo = bakeConvexEdgeHighlight(makePearBoardGeo(L.boardLen + 0.014 * S, L.boardHalfW + 0.012 * S, L.boardThick * 0.45, 0));
  const upperRim = makeMesh('bellows_upper_rim', upperRimGeo, matTrim);
  upperRim.position.set(0, L.boardThick * 0.52, 0.006 * S);
  leverOffset.add(upperRim);
  upperRimGeo.dispose();

  // Brass straps & chunky rivets on upper board
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardHalfW * 1.46, 0.016 * S, 0.052 * S, 0.005 * S, 1, 2.8));
  const upperStrap = makeMesh('bellows_upper_strap', strapGeo, matIron);
  upperStrap.position.set(0, L.boardThick + 0.005 * S, -L.boardLen * 0.64);
  leverOffset.add(upperStrap);
  strapGeo.dispose();

  for (const [rx, rz] of [
    [-0.14, -0.24], [0.14, -0.24],
    [-0.24, -0.52], [0.24, -0.52],
    [-0.20, -0.78], [0.20, -0.78],
    [0.0, -0.90]
  ]) {
    const rv = makeMesh(`bellows_upper_rivet_${rx > 0 ? 'l' : (rx < 0 ? 'r' : 'c')}_${Math.round(Math.abs(rz) * 100)}`, rivetGeo, matTrim);
    rv.position.set(rx * S, L.boardThick + 0.008 * S, rz * L.boardLen);
    leverOffset.add(rv);
  }

  // Guild Emblem Medallion Decal on Upper Board (+Y)
  const matGuildDecal = makeCanvasDecal('mat_bellows_guild_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#2B1F19';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 12;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();
    // Stylized dragon flame sigil
    ctx2d.fillStyle = '#FF8A1F';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.56);
    ctx2d.quadraticCurveTo(cx + r * 0.36, cy - r * 0.05, cx + r * 0.24, cy + r * 0.44);
    ctx2d.lineTo(cx, cy + r * 0.22);
    ctx2d.lineTo(cx - r * 0.24, cy + r * 0.44);
    ctx2d.quadraticCurveTo(cx - r * 0.36, cy - r * 0.05, cx, cy - r * 0.56);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FORGE', cx, cy + r * 0.66, r * 1.15);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.36,
    dayEmissive: '#FF8A1F', dayEmissiveIntensity: 0.12,
    nightEmissive: emberHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
  });
  mountSurfaceDecal('bellows_top_emblem', upperBoard, matGuildDecal, [0.22 * S, 0.22 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, 0.05 * S],
    surfaceOffset: 0.005 * S,
    parent: leverOffset
  });

  // Upper Rear Handle & Brass Ferrule
  const upperHandleGeo = makeHandleGeo();
  const upperHandle = markNamedPart(makeMesh('bellows_handle_upper', upperHandleGeo, matDarkWood));
  upperHandle.rotation.x = -Math.PI * 0.5;
  upperHandle.position.set(0, L.boardThick * 0.5, -L.boardLen + 0.022 * S);
  leverOffset.add(upperHandle);
  upperHandleGeo.dispose();

  const upperFerrule = makeMesh('bellows_handle_ferrule_upper', ferruleGeo, matTrim);
  upperFerrule.rotation.x = -Math.PI * 0.5;
  upperFerrule.position.set(0, L.boardThick * 0.5, -L.boardLen + 0.026 * S);
  leverOffset.add(upperFerrule);
  ferruleGeo.dispose();

  // Rear Brass Pressure Relief Valve on Upper Board (asymmetric focal accent)
  const reliefValveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, 0.018 * S], [0.020 * S, 0.024 * S],
    [0.018 * S, 0.068 * S], [0.036 * S, 0.078 * S], [0.028 * S, 0.092 * S], [0, 0.092 * S]
  ], lodSeg(12, 8)));
  const reliefValve = markNamedPart(makeMesh('bellows_relief_valve', reliefValveGeo, matTrim));
  reliefValve.position.set(0.14 * S, L.boardThick, -L.boardLen * 0.36);
  leverOffset.add(reliefValve);
  reliefValveGeo.dispose();

  // 5. Optional Forged Iron Overhead Pump Lever & Hanging Pull-Chain (`hasOverheadLever`)
  if (hasOverheadLever) {
    const yokeBaseZ = L.leverPivotZ;
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `lever_yoke_post_${tag}`,
        [sx * runnerX, runnerH * 0.78, yokeBaseZ],
        [sx * L.leverYokeX, L.leverPivotY, yokeBaseZ],
        [0.028 * S, 0.024 * S],
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
      const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.068 * S, 0.010 * S, 1, 2.8));
      const bearing = makeMesh(`lever_yoke_bearing_${tag}`, bearingGeo, matTrim);
      bearing.position.set(sx * L.leverYokeX, L.leverPivotY, yokeBaseZ);
      animGroup.add(bearing);
      bearingGeo.dispose();
    }

    makeStrutBetween(
      'lever_axle_bar',
      [-L.leverYokeX - 0.03 * S, L.leverPivotY, yokeBaseZ],
      [L.leverYokeX + 0.03 * S, L.leverPivotY, yokeBaseZ],
      [0.020 * S, 0.020 * S],
      matIron,
      { embed: 0.01 * S, radialSeg: 10, parent: animGroup }
    );

    const rockerGroup = makeGroup('lever_rocker_assembly');
    rockerGroup.position.set(0, L.leverPivotY, yokeBaseZ);
    rockerGroup.rotation.x = -L.pumpRad * 0.72;
    animGroup.add(rockerGroup);

    const beamLen = L.boardLen * 0.92;
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.058 * S, beamLen, 0.010 * S, 2, 2.5));
    const rockerBeam = markNamedPart(makeMesh('lever_rocker_beam', beamGeo, matIron));
    rockerBeam.position.set(0, 0.022 * S, -beamLen * 0.14);
    rockerGroup.add(rockerBeam);
    beamGeo.dispose();

    const counterWeightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.095 * S, 0.11 * S, 0.016 * S, 2, 2.4));
    const counterWeight = markNamedPart(makeMesh('lever_counterweight', counterWeightGeo, matTrim));
    counterWeight.position.set(0, 0.022 * S, beamLen * 0.34);
    rockerGroup.add(counterWeight);
    counterWeightGeo.dispose();

    // Link rod connecting rocker beam to upper bellows board
    const upperAnchorZ = L.hingeZ - L.boardLen * 0.64;
    const upperAnchorY = L.hingeY + L.boardThick + Math.abs(upperAnchorZ - L.hingeZ) * Math.sin(L.pumpRad);
    const beamFrontWorldY = L.leverPivotY + 0.022 * S + Math.sin(L.pumpRad * 0.72) * (L.boardLen * 0.16);
    makeStrutBetween(
      'lever_push_rod',
      [0, beamFrontWorldY, yokeBaseZ - L.boardLen * 0.16],
      [0, upperAnchorY, upperAnchorZ],
      [0.014 * S, 0.014 * S],
      matTrim,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );

    // Hanging Pull-Chain & Forged Ring at Rear Tip of Rocker Beam
    const chainTopZ = -beamLen * 0.56;
    const rChain = 0.016 * S;
    const linkGeo = new THREE.TorusGeometry(rChain, 0.0055 * S, 6, 12);
    for (let c = 0; c < 5; c++) {
      const link = makeMesh(`lever_chain_link_${c + 1}`, linkGeo, matIron);
      link.position.set(0, -0.028 * S - c * 0.026 * S, chainTopZ);
      link.rotation.y = (c % 2) * (Math.PI * 0.5);
      rockerGroup.add(link);
    }
    linkGeo.dispose();

    const pullGripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.068 * S], [0.018 * S, -0.068 * S], [0.024 * S, -0.045 * S],
      [0.024 * S, 0.045 * S], [0.018 * S, 0.068 * S], [0, 0.068 * S]
    ], lodSeg(12, 8)));
    const pullGrip = markNamedPart(makeMesh('lever_pull_handle', pullGripGeo, matWood));
    pullGrip.rotation.z = Math.PI * 0.5;
    pullGrip.position.set(0, -0.175 * S, chainTopZ);
    rockerGroup.add(pullGrip);
    pullGripGeo.dispose();
  }

  // 6. Sculpted Iron & Brass Dragon Head Nozzle (+Z Centerpiece)
  const rNozzle = 0.125 * S;
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.08 * S], [rNozzle * 1.18, -0.08 * S], [rNozzle * 1.24, -0.04 * S],
    [rNozzle * 1.06, 0.02 * S], [rNozzle * 0.94, 0.08 * S], [0, 0.08 * S]
  ], lodSeg(16, 10)));
  const collarMesh = markNamedPart(makeMesh('dragon_neck_collar', collarGeo, matTrim));
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, L.dragonBaseY, L.hingeZ + 0.01 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  for (let b = 0; b < 6; b++) {
    const ang = (b / 6) * Math.PI * 2 + Math.PI / 6;
    const bolt = makeMesh(`dragon_collar_bolt_${b + 1}`, rivetGeo, matIron);
    bolt.position.set(
      Math.cos(ang) * rNozzle * 1.16,
      L.dragonBaseY + Math.sin(ang) * rNozzle * 1.16,
      L.hingeZ - 0.028 * S
    );
    animGroup.add(bolt);
  }

  const dragonHeadGroup = makeGroup('dragon_head_assembly');
  dragonHeadGroup.position.set(0, L.dragonBaseY, L.dragonBaseZ);
  animGroup.add(dragonHeadGroup);

  const dragonSpec = {
    headProfile: 'draconic',
    headLen: L.dragonLen,
    craniumW: L.dragonW,
    craniumH: L.dragonH,
    snoutW: L.dragonW * 0.56,
    snoutH: L.dragonH * 0.44,
    snoutDrop: 0.04,
    browRidge: 0.24,
    orbitIndent: 0.14,
    cheekboneFlare: 0.18,
    tubularSeg: lodSeg(14, 10),
    radialSeg: lodSeg(16, 12)
  };
  const dragonHeadGeo = bakeConvexEdgeHighlight(makeCreatureHeadLoft(dragonSpec));
  const dragonHeadMesh = markNamedPart(makeMesh('dragon_head_skull', dragonHeadGeo, matIron));
  dragonHeadGroup.add(dragonHeadMesh);
  dragonHeadGeo.dispose();

  // Conformed Brass Brow Crest Armor Plate
  const browArmorGeo = bakeConvexEdgeHighlight(makeConformedHeadArmor(dragonSpec, {
    tStart: 0.14, tEnd: 0.86, segZ: 10, segA: 12, spanAngleDeg: 118,
    thickness: 0.014 * S, clearance: 0.005 * S, crestHeight: 0.026 * S
  }));
  const browArmor = markNamedPart(makeMesh('dragon_brow_armor', browArmorGeo, matTrim));
  dragonHeadGroup.add(browArmor);
  browArmorGeo.dispose();

  // Swept Back Dragon Horns & Cheek Spikes anchored via evalCreatureHeadPoint
  const rEye = 0.022 * S;
  const eyeBezelGeo = new THREE.TorusGeometry(rEye * 1.18, 0.007 * S, 8, 12);
  const eyeOrbGeo = new THREE.SphereGeometry(rEye, 10, 8);
  const fangGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.009 * S, -0.028 * S], [0.002 * S, -0.048 * S], [0, -0.050 * S]
  ], 8);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hornRoot = evalCreatureHeadPoint(dragonSpec, 0.22, sx * 42, -0.012 * S);
    const hornPts = [
      hornRoot,
      [hornRoot[0] + sx * 0.055 * S, hornRoot[1] + 0.068 * S, hornRoot[2] - 0.075 * S],
      [hornRoot[0] + sx * 0.105 * S, hornRoot[1] + 0.115 * S, hornRoot[2] - 0.175 * S],
      [hornRoot[0] + sx * 0.125 * S, hornRoot[1] + 0.155 * S, hornRoot[2] - 0.255 * S]
    ];
    const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, [0.030 * S, 0.022 * S, 0.014 * S, 0.004 * S], lodSeg(12, 8), 8, { capEnds: true }));
    const horn = markNamedPart(makeMesh(`dragon_horn_${tag}`, hornGeo, matTrim));
    dragonHeadGroup.add(horn);
    hornGeo.dispose();

    const cheekRoot = evalCreatureHeadPoint(dragonSpec, 0.24, sx * 96, -0.010 * S);
    const cheekPts = [
      cheekRoot,
      [cheekRoot[0] + sx * 0.048 * S, cheekRoot[1] - 0.008 * S, cheekRoot[2] - 0.065 * S],
      [cheekRoot[0] + sx * 0.078 * S, cheekRoot[1] - 0.004 * S, cheekRoot[2] - 0.135 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeTaperedTube(cheekPts, [0.020 * S, 0.013 * S, 0.004 * S], 8, 8, { capEnds: true }));
    const cheekHorn = makeMesh(`dragon_cheek_spike_${tag}`, cheekGeo, matTrim);
    dragonHeadGroup.add(cheekHorn);
    cheekGeo.dispose();

    // Glowing Dragon Eyes
    const eyePos = evalCreatureHeadPoint(dragonSpec, 0.44, sx * 56, 0.002 * S);
    const eyeBezel = makeMesh(`dragon_eye_bezel_${tag}`, eyeBezelGeo, matTrim);
    eyeBezel.position.set(eyePos[0], eyePos[1], eyePos[2]);
    eyeBezel.rotation.y = sx * 0.95;
    dragonHeadGroup.add(eyeBezel);

    const eyeOrb = makeMesh(`dragon_eye_glow_${tag}`, eyeOrbGeo, matEmber, false);
    eyeOrb.position.set(eyePos[0], eyePos[1], eyePos[2]);
    dragonHeadGroup.add(eyeOrb);

    // Flared Brass Nostrils
    const nostrilPos = evalCreatureHeadPoint(dragonSpec, 0.84, sx * 38, 0.003 * S);
    const nostril = makeMesh(`dragon_nostril_${tag}`, eyeBezelGeo, matTrim);
    nostril.scale.set(0.62, 0.62, 0.62);
    nostril.position.set(nostrilPos[0], nostrilPos[1], nostrilPos[2]);
    nostril.rotation.y = sx * 0.55;
    dragonHeadGroup.add(nostril);

    // Upper Fangs
    const fang = makeMesh(`dragon_fang_upper_${tag}`, fangGeo, matTrim);
    fang.position.set(sx * L.dragonW * 0.22, -L.dragonH * 0.16, L.dragonLen * 0.68);
    dragonHeadGroup.add(fang);
  }
  eyeBezelGeo.dispose();
  eyeOrbGeo.dispose();
  fangGeo.dispose();

  // Dorsal Snout Spines
  const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0], [0.024 * S, 0], [0.006 * S, 0.048 * S], [-0.024 * S, 0.032 * S]],
    0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (let sp = 0; sp < 3; sp++) {
    const uSp = 0.28 + sp * 0.22;
    const spPos = evalCreatureHeadPoint(dragonSpec, uSp, 0, 0.012 * S);
    const spine = makeMesh(`dragon_crest_spine_${sp + 1}`, spineGeo, matTrim);
    spine.position.set(0, spPos[1] - 0.006 * S, spPos[2]);
    spine.scale.setScalar(1.0 - sp * 0.16);
    dragonHeadGroup.add(spine);
  }
  spineGeo.dispose();

  // Internal Cast-Iron Air Tuyere Pipe & Glowing Ember Core (`core_pivot`)
  const tuyereGeo = makeLatheProfile([
    [0, -0.02 * S], [0.056 * S, -0.02 * S], [0.052 * S, 0.16 * S],
    [0.044 * S, 0.24 * S], [0.032 * S, 0.24 * S], [0.032 * S, 0.06 * S], [0, 0.06 * S]
  ], lodSeg(14, 10));
  const tuyere = markNamedPart(makeMesh('dragon_tuyere_nozzle', tuyereGeo, matIron));
  tuyere.rotation.x = Math.PI * 0.5;
  tuyere.position.set(0, -L.dragonH * 0.12, L.dragonLen * 0.12);
  dragonHeadGroup.add(tuyere);
  tuyereGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', dragonHeadGroup, [0, -L.dragonH * 0.12, L.dragonLen * 0.42], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const emberCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  const emberCore = markNamedPart(makeMesh('dragon_ember_core', emberCoreGeo, matEmber, false));
  corePivot.add(emberCore);
  emberCoreGeo.dispose();

  // Articulated Lower Dragon Jaw (`jaw_pivot`, Zeroed Rest Pose)
  const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', animGroup, [0, L.dragonJawY, L.dragonJawZ], {
    role: 'dragon_jaw_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 30] },
    defaultOpenRatio: pumpAmount
  }));
  const jawOffset = makeOffsetGroup(jawPivot, 'jaw_open_offset', { rot: [L.jawRad, 0, 0] });

  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dragonW * 0.52, L.dragonH * 0.28, L.dragonLen * 0.64, 0.018 * S, 2, 2.35, 0.86));
  const jawMesh = markNamedPart(makeMesh('dragon_jaw_lower', jawGeo, matIron));
  jawMesh.position.set(0, -L.dragonH * 0.12, L.dragonLen * 0.30);
  jawOffset.add(jawMesh);
  jawGeo.dispose();

  const chinGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dragonW * 0.36, L.dragonH * 0.18, 0.068 * S, 0.012 * S, 1, 2.6));
  const chinGuard = makeMesh('dragon_chin_plate', chinGuardGeo, matTrim);
  chinGuard.position.set(0, -L.dragonH * 0.18, L.dragonLen * 0.58);
  jawOffset.add(chinGuard);
  chinGuardGeo.dispose();

  const lowerFangGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.007 * S, 0.024 * S], [0.002 * S, 0.038 * S], [0, 0.040 * S]
  ], 8);
  for (const sx of [-1, 1]) {
    const lf = makeMesh(`dragon_fang_lower_${sx > 0 ? 'l' : 'r'}`, lowerFangGeo, matTrim);
    lf.position.set(sx * L.dragonW * 0.16, -L.dragonH * 0.01, L.dragonLen * 0.54);
    jawOffset.add(lf);
  }
  lowerFangGeo.dispose();
  rivetGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('mouth_fx', dragonHeadGroup, [0, -L.dragonH * 0.12, L.dragonLen * 0.82], [0, 0, 0], {
    accepts: ['vfx_breath', 'vfx_muzzle']
  });
  addSocket('top_stack', leverOffset, [0, L.boardThick + 0.008 * S, -L.boardLen * 0.50], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.lowerBoardY, L.handleTipZ], [0, Math.PI, 0], {
    accepts: ['tool', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_bellows_body',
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