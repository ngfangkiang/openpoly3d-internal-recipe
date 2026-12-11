// Asset: wooden_gangplank | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Deployable timber boarding gangplank with mooring bollards, winch lever, rope handrails & harbor lantern.

export const meta = {
  id: 'wooden_gangplank',
  name: 'Wooden Gangplank',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.5,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'deployable_ramp', 'dock_boarding', 'customizable_colorway'],
  sceneTags: ['dock', 'harbor', 'gangplank', 'pirate', 'wood', 'boarding', 'maritime', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the gangplank deck for placing cargo crates, rope coils, or lanterns',
    slot_1: 'Left mooring bollard cap for hanging harbor lanterns or signal flags',
    slot_2: 'Right mooring bollard cap for mounting dock bells or buoys'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_oak',
      options: ['weathered_oak', 'pirate_teak', 'harbor_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plankLength: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 1.8,
      max: 3.2,
      step: 0.2
    },
    hasRopeRails: {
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
      label: 'Harbor Oak Gangplank',
      values: { colorway: 'weathered_oak', accentColor: '', plankLength: 2.4, hasRopeRails: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Plank',
      values: { colorway: 'harbor_pine', accentColor: '', plankLength: 1.8, hasRopeRails: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Galleon Boarding Ramp',
      values: { colorway: 'pirate_teak', accentColor: '', plankLength: 3.2, hasRopeRails: true, openAmount: 0.2, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Harbor Hoisted Plank',
      values: { colorway: 'pirate_teak', accentColor: '#FF9E2C', plankLength: 2.6, hasRopeRails: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Unrailed Cargo Ramp',
      values: { colorway: 'weathered_oak', accentColor: '#00E5FF', plankLength: 3.0, hasRopeRails: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'harbor_mooring_bollard',
    'wooden_dock_crate',
    'coiled_hemp_rope',
    'brass_ship_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_oak', 'pirate_teak', 'harbor_pine'], 'weathered_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plankLength = clamp(options.plankLength, 1.8, 3.2, 2.4);
  const hasRopeRails = options.hasRopeRails !== undefined ? Boolean(options.hasRopeRails) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plankLength, hasRopeRails, openAmount, nightMode, scale: scaleVal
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
    weathered_oak: { wood: '#9C6B3F', woodDark: '#6E4726', rope: '#D8BE8B', iron: '#3A414A', brass: '#D4A24C', lever: '#C93B4B', glow: '#FF9E2C' },
    pirate_teak:   { wood: '#7C4B2A', woodDark: '#4F2E1A', rope: '#C8A972', iron: '#2F353E', brass: '#E2B352', lever: '#B8323F', glow: '#FFAE34' },
    harbor_pine:   { wood: '#B58858', woodDark: '#875F39', rope: '#E2CEA0', iron: '#48515C', brass: '#CFA050', lever: '#2F6FD6', glow: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plankLen = plankLength * S;
  const plankW = 0.96 * S;
  const plankThick = 0.056 * S;
  const stringerW = 0.072 * S;
  const stringerH = 0.095 * S;
  const cleatH = 0.026 * S;
  const cleatD = 0.052 * S;
  const dockBaseD = 0.44 * S;
  const dockBaseW = plankW + 0.44 * S;
  const dockBaseH = stringerH + plankThick;
  const totalLen = dockBaseD + plankLen;
  const dockCenterZ = -totalLen * 0.5 + dockBaseD * 0.5;
  const hingeZ = dockCenterZ + dockBaseD * 0.5;
  const hingeY = stringerH + plankThick * 0.5;
  const bollardX = dockBaseW * 0.5 - 0.13 * S;
  const bollardH = 0.42 * S;
  const rBollard = 0.074 * S;
  const stanchionH = 0.78 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, plankLen, plankW, plankThick, stringerW, stringerH, cleatH, cleatD,
    dockBaseD, dockBaseW, dockBaseH, totalLen, dockCenterZ, hingeZ, hingeY,
    bollardX, bollardH, rBollard, stanchionH, smooth
  });

  const matWood = makeMat('mat_plank_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_plank_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matRope = makeMat('mat_rope_hemp', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeverGrip = makeMat('mat_lever_grip', 'secondary_trim', {
    color: pal.lever, roughness: 0.44, metalness: 0.06
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plank_wood) matByName.mat_plank_wood.color.set(p.wood);
    if (matByName.mat_plank_dark) matByName.mat_plank_dark.color.set(p.woodDark);
    if (matByName.mat_rope_hemp) matByName.mat_rope_hemp.color.set(p.rope);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_lever_grip) matByName.mat_lever_grip.color.set(p.lever);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.65);
    }
  });

  // 1. Stationary Dock Threshold Sill, Bollards, Winch Lever & Harbor Details
  const dockGroup = makeGroup('dock_anchor_group');
  animGroup.add(dockGroup);

  const sillGeo = makeRoundedBox(L.dockBaseW, L.dockBaseH, L.dockBaseD, 0.018 * S, 2, L.smooth);
  const sillMesh = markNamedPart(makeMesh('dock_threshold_sill', sillGeo, matWoodDark));
  sillMesh.position.set(0, L.dockBaseH * 0.5, L.dockCenterZ);
  dockGroup.add(sillMesh);
  sillGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.dockBaseH + 0.014 * S, L.dockBaseD + 0.018 * S, 0.008 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`dock_iron_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matIron);
    cap.position.set(sx * (L.dockBaseW * 0.5 - 0.010 * S), L.dockBaseH * 0.5, L.dockCenterZ);
    dockGroup.add(cap);
  }
  endCapGeo.dispose();

  // Back-3/4 rear iron brace & mooring rings
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plankW * 0.86, L.dockBaseH * 0.58, 0.022 * S, 0.006 * S, 1, 3.0));
  const rearPlate = makeMesh('dock_rear_brace_plate', rearPlateGeo, matIron);
  rearPlate.position.set(0, L.dockBaseH * 0.52, L.dockCenterZ - L.dockBaseD * 0.5 - 0.008 * S);
  dockGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rearRingGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const ring = makeMesh(`dock_rear_mooring_ring_${sx > 0 ? 'l' : 'r'}`, rearRingGeo, matIron);
    ring.position.set(sx * L.plankW * 0.34, L.dockBaseH * 0.44, L.dockCenterZ - L.dockBaseD * 0.5 - 0.022 * S);
    ring.rotation.x = 0.22;
    dockGroup.add(ring);
  }
  rearRingGeo.dispose();

  // Pier stencil decal on top of dock threshold sill
  const matPierDecal = makeCanvasDecal('mat_pier_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    drawCivilizationMotif(ctx2d, w * 0.42, h, 'maritime_anchor', {
      primaryColor: '#E8D5B0', accentColor: '#D4A24C', transparentBg: true
    });
    ctx2d.fillStyle = '#F0DFBC';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PIER 04', w * 0.44, h * 0.52, w * 0.50);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.05 });
  mountSurfaceDecal('dock_pier_stencil', sillMesh, matPierDecal, [0.46 * S, 0.22 * S], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: dockGroup
  });

  // Twin turned mooring bollards + helical rope wraps
  const bollardProfile = [
    [0, 0],
    [L.rBollard * 1.18, 0],
    [L.rBollard * 1.14, 0.04 * S],
    [L.rBollard * 0.94, 0.08 * S],
    [L.rBollard * 0.88, L.bollardH * 0.72],
    [L.rBollard * 1.16, L.bollardH * 0.84],
    [L.rBollard * 1.12, L.bollardH * 0.94],
    [L.rBollard * 0.76, L.bollardH],
    [0, L.bollardH]
  ];
  const bollardGeo = makeLatheProfile(bollardProfile, 16);
  const bollardCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rBollard * 1.24, 0], [L.rBollard * 1.24, 0.036 * S], [0, 0.036 * S]
  ], 16));
  const ropeWrapGeo = wrapRibbonOnSurface(L.rBollard * 0.92, 0.07 * S, L.bollardH * 0.56, {
    turns: 3.5, samples: 40, thickness: 0.022 * S, width: 0.026 * S, embed: 0.004 * S, profile: 'round'
  });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * L.bollardX;
    const bollard = markNamedPart(makeMesh(`mooring_bollard_${tag}`, bollardGeo, matWood));
    bollard.position.set(bx, L.dockBaseH - 0.012 * S, L.dockCenterZ);
    dockGroup.add(bollard);

    const collar = makeMesh(`bollard_collar_${tag}`, bollardCollarGeo, matBrass);
    collar.position.set(bx, L.dockBaseH - 0.004 * S, L.dockCenterZ);
    dockGroup.add(collar);

    const wrap = makeMesh(`bollard_rope_wrap_${tag}`, ropeWrapGeo, matRope);
    wrap.position.set(bx, L.dockBaseH - 0.006 * S, L.dockCenterZ);
    dockGroup.add(wrap);
  }
  bollardGeo.dispose();
  bollardCollarGeo.dispose();
  ropeWrapGeo.dispose();

  // Hero Asymmetry Left (+X): Forged Iron Lantern Crook + Warm Brass Harbor Lantern
  const lanternGroup = makeGroup('harbor_lantern_assembly');
  dockGroup.add(lanternGroup);
  const crookPts = [
    [L.bollardX, L.dockBaseH + L.bollardH - 0.04 * S, L.dockCenterZ],
    [L.bollardX + 0.04 * S, L.dockBaseH + L.bollardH + 0.24 * S, L.dockCenterZ + 0.02 * S],
    [L.bollardX + 0.14 * S, L.dockBaseH + L.bollardH + 0.34 * S, L.dockCenterZ + 0.08 * S],
    [L.bollardX + 0.22 * S, L.dockBaseH + L.bollardH + 0.26 * S, L.dockCenterZ + 0.10 * S]
  ];
  const crookGeo = makeTaperedTube(crookPts, [0.016 * S, 0.014 * S, 0.012 * S, 0.010 * S], 18, 8);
  const crookMesh = markNamedPart(makeMesh('lantern_crook_arm', crookGeo, matIron));
  lanternGroup.add(crookMesh);
  crookGeo.dispose();

  const lanternX = L.bollardX + 0.22 * S;
  const lanternTopY = L.dockBaseH + L.bollardH + 0.25 * S;
  const lanternZ = L.dockCenterZ + 0.10 * S;

  const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.078 * S, 0], [0.068 * S, 0.032 * S], [0.032 * S, 0.068 * S], [0.018 * S, 0.088 * S], [0, 0.092 * S]
  ], 12));
  const lanternCap = makeMesh('harbor_lantern_cap', lanternCapGeo, matBrass);
  lanternCap.position.set(lanternX, lanternTopY - 0.092 * S, lanternZ);
  lanternGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternGlassGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.062 * S, 0.055 * S], [0.056 * S, 0.118 * S], [0, 0.118 * S]
  ], 8);
  const lanternGlass = makeMesh('harbor_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, lanternTopY - 0.205 * S, lanternZ);
  lanternGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternFlameGeo = makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0));
  const lanternFlame = markNamedPart(makeMesh('harbor_lantern_core', lanternFlameGeo, matGlow, false));
  lanternFlame.scale.set(0.85, 1.45, 0.85);
  lanternFlame.position.set(lanternX, lanternTopY - 0.148 * S, lanternZ);
  lanternGroup.add(lanternFlame);
  lanternFlameGeo.dispose();

  const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.066 * S, 0.026 * S], [0.058 * S, 0.036 * S], [0, 0.036 * S]
  ], 12));
  const lanternBase = makeMesh('harbor_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lanternX, lanternTopY - 0.232 * S, lanternZ);
  lanternGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  // Hero Asymmetry Right (-X): Coiled Hemp Rope + Articulated Winch Release Lever (lever_pivot)
  const coilGeo = new THREE.TorusGeometry(0.088 * S, 0.022 * S, 8, 18);
  for (let ci = 0; ci < 3; ci++) {
    const coil = makeMesh(`dock_rope_coil_${ci + 1}`, coilGeo, matRope);
    coil.rotation.x = Math.PI * 0.5;
    coil.position.set(-L.plankW * 0.36, L.dockBaseH + 0.018 * S + ci * 0.036 * S, L.dockCenterZ - 0.04 * S);
    coil.scale.setScalar(1.0 - ci * 0.09);
    dockGroup.add(coil);
  }
  coilGeo.dispose();

  const leverHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.12 * S, 0.18 * S, 0.014 * S, 1, 2.8));
  const leverX = -L.bollardX + 0.16 * S;
  const leverHousing = makeMesh('winch_lever_housing', leverHousingGeo, matIron);
  leverHousing.position.set(leverX, L.dockBaseH + 0.052 * S, L.dockCenterZ + 0.06 * S);
  dockGroup.add(leverHousing);
  leverHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', dockGroup, [leverX, L.dockBaseH + 0.095 * S, L.dockCenterZ + 0.06 * S], {
    role: 'winch_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-openAmount * 0.65, 0, 0] });

  const leverRodGeo = makeLatheProfile([
    [0, -0.02 * S], [0.014 * S, -0.02 * S], [0.011 * S, 0.24 * S], [0, 0.24 * S]
  ], 10);
  const leverRod = makeMesh('winch_lever_rod', leverRodGeo, matIron);
  leverOffset.add(leverRod);
  leverRodGeo.dispose();

  const leverKnobGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.030 * S, 0.032 * S], [0.026 * S, 0.072 * S], [0, 0.080 * S]
  ], 12);
  const leverKnob = makeMesh('winch_lever_grip', leverKnobGeo, matLeverGrip);
  leverKnob.position.set(0, 0.22 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // Heavy forged iron hinge knuckles on dock sill front edge
  const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.048 * S], [0.032 * S, -0.048 * S], [0.034 * S, 0.048 * S], [0, 0.048 * S]
  ], 12));
  const dockStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.018 * S, 0.24 * S, 0.005 * S, 1, 3.0));
  const hingeXs = [-L.plankW * 0.34, L.plankW * 0.34];
  for (const [hi, hx] of hingeXs.entries()) {
    const knuckle = makeMesh(`dock_hinge_knuckle_${hi + 1}`, knuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.hingeY, L.hingeZ);
    dockGroup.add(knuckle);

    const strap = makeMesh(`dock_hinge_strap_${hi + 1}`, dockStrapGeo, matIron);
    strap.position.set(hx, L.dockBaseH + 0.006 * S, L.hingeZ - 0.12 * S);
    dockGroup.add(strap);
  }
  knuckleGeo.dispose();
  dockStrapGeo.dispose();

  // 2. Articulated Gangplank Deck (ramp_pivot -> ramp_deploy_offset)
  const rampPivot = markNamedPart(mountPivotAtLocal('ramp_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'gangplank_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 10] },
    defaultOpenRatio: openAmount
  }));
  const rampOffset = makeOffsetGroup(rampPivot, 'ramp_deploy_offset', { rot: [-openAmount * 0.52, 0, 0] });

  // 4 parallel beveled timber deck planks with subtle organic micro-tilts
  const plankCount = 4;
  const seamGap = 0.012 * S;
  const singlePlankW = (L.plankW - seamGap * (plankCount - 1)) / plankCount;
  const deckBodyLen = L.plankLen - 0.14 * S;
  const plankGeo = makeRoundedBox(singlePlankW, L.plankThick, deckBodyLen, 0.010 * S, 2, L.smooth);

  for (let pi = 0; pi < plankCount; pi++) {
    const px = -L.plankW * 0.5 + singlePlankW * 0.5 + pi * (singlePlankW + seamGap);
    const pMat = pi % 2 === 0 ? matWood : matWoodDark;
    const plank = markNamedPart(makeMesh(`gangplank_plank_${pi + 1}`, plankGeo, pMat));
    plank.position.set(px, 0, deckBodyLen * 0.5 + 0.01 * S);
    plank.rotation.z = (rand() - 0.5) * 0.022;
    rampOffset.add(plank);
  }
  plankGeo.dispose();

  // Twin heavy longitudinal underside stringers (bottom rests at y = 0 when flat)
  const stringerGeo = makeRoundedBox(L.stringerW, L.stringerH, deckBodyLen - 0.04 * S, 0.012 * S, 1, L.smooth);
  for (const sx of [-1, 1]) {
    const stringer = markNamedPart(makeMesh(`gangplank_stringer_${sx > 0 ? 'l' : 'r'}`, stringerGeo, matWoodDark));
    stringer.position.set(sx * (L.plankW * 0.5 - L.stringerW * 0.5 - 0.03 * S), -(L.plankThick * 0.5 + L.stringerH * 0.5) + 0.004 * S, deckBodyLen * 0.5 + 0.02 * S);
    rampOffset.add(stringer);
  }
  stringerGeo.dispose();

  // 3 underside transverse cross-joists
  const joistGeo = makeRoundedBox(L.plankW - 0.10 * S, L.stringerH * 0.68, 0.075 * S, 0.010 * S, 1, L.smooth);
  for (const [ji, jf] of [0.18, 0.50, 0.82].entries()) {
    const joist = makeMesh(`gangplank_joist_${ji + 1}`, joistGeo, matWoodDark);
    joist.position.set(0, -(L.plankThick * 0.5 + L.stringerH * 0.36), deckBodyLen * jf);
    rampOffset.add(joist);
  }
  joistGeo.dispose();

  // Ramp-side forged iron hinge straps + rivets
  const rampStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.018 * S, 0.34 * S, 0.005 * S, 1, 3.0));
  for (const [hi, hx] of hingeXs.entries()) {
    const rStrap = makeMesh(`ramp_hinge_strap_${hi + 1}`, rampStrapGeo, matIron);
    rStrap.position.set(hx, L.plankThick * 0.5 + 0.006 * S, 0.16 * S);
    rampOffset.add(rStrap);
  }
  rampStrapGeo.dispose();

  // Non-slip foot cleats + 1.5x domed iron rivets
  const cleatCount = Math.max(5, Math.round(plankLength * 2.5));
  const cleatGeo = makeRoundedBox(L.plankW - 0.05 * S, L.cleatH, L.cleatD, 0.007 * S, 1, 2.2, 0.90);
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const cleatStartZ = 0.28 * S;
  const cleatEndZ = deckBodyLen - 0.14 * S;

  for (let ci = 0; ci < cleatCount; ci++) {
    const t = cleatCount > 1 ? ci / (cleatCount - 1) : 0.5;
    const cz = cleatStartZ + t * (cleatEndZ - cleatStartZ);
    const cleat = makeMesh(`gangplank_cleat_${ci + 1}`, cleatGeo, ci % 2 === 0 ? matWoodDark : matWood);
    cleat.position.set(0, L.plankThick * 0.5 + L.cleatH * 0.5 - 0.003 * S, cz);
    cleat.rotation.y = (rand() - 0.5) * 0.018;
    rampOffset.add(cleat);

    for (const sx of [-1, 1]) {
      const rv = makeMesh(`cleat_rivet_${ci + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
      rv.position.set(sx * (L.plankW * 0.5 - 0.075 * S), L.plankThick * 0.5 + L.cleatH + 0.002 * S, cz);
      rampOffset.add(rv);
    }
  }
  cleatGeo.dispose();

  // Iron-shod beveled landing toe lip at +Z front tip
  const lipPts = [
    [0, -L.plankThick * 0.5 - L.stringerH],
    [0.15 * S, -L.plankThick * 0.5 - L.stringerH],
    [0.15 * S, -L.plankThick * 0.5 - L.stringerH + 0.022 * S],
    [0, L.plankThick * 0.5]
  ];
  const toeLipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lipPts, L.plankW + 0.016 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const toeLip = markNamedPart(makeMesh('gangplank_toe_lip', toeLipGeo, matIron));
  toeLip.position.set(0, 0, deckBodyLen + 0.004 * S);
  rampOffset.add(toeLip);
  toeLipGeo.dispose();

  // Side iron reinforcement plates along stringers
  const sideBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.stringerH + L.plankThick * 0.7, 0.14 * S, 0.004 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    for (const [bi, bf] of [0.22, 0.55, 0.86].entries()) {
      const brk = makeMesh(`side_bracket_${sx > 0 ? 'l' : 'r'}_${bi + 1}`, sideBracketGeo, matIron);
      brk.position.set(sx * (L.plankW * 0.5 + 0.004 * S), -L.stringerH * 0.35, deckBodyLen * bf);
      rampOffset.add(brk);
    }
  }
  sideBracketGeo.dispose();
  rivetGeo.dispose();

  // 3. Optional Rope Handrail Stanchions & Catenary Braided Ropes (Structure Knob)
  if (hasRopeRails) {
    const postCount = plankLength >= 2.8 ? 4 : 3;
    const postGeo = makeRoundedBox(0.056 * S, L.stanchionH, 0.056 * S, 0.010 * S, 1, L.smooth, 0.88);
    const postCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.034 * S, 0.026 * S], [0.020 * S, 0.044 * S], [0, 0.048 * S]
    ], 10));
    const postSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.09 * S, 0.082 * S, 0.008 * S, 1, 3.0));
    const eyeRingGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 12);

    const postZStart = 0.22 * S;
    const postZEnd = deckBodyLen - 0.18 * S;

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const baseX = sx * (L.plankW * 0.5 + 0.016 * S);
      const topX = baseX + sx * 0.045 * S;
      const topY = L.stanchionH - 0.06 * S;
      const midY = L.stanchionH * 0.50;
      const postZs = [];

      for (let si = 0; si < postCount; si++) {
        const t = postCount > 1 ? si / (postCount - 1) : 0.5;
        const pz = postZStart + t * (postZEnd - postZStart);
        postZs.push(pz);

        const socketBrk = makeMesh(`stanchion_bracket_${tag}_${si + 1}`, postSocketGeo, matIron);
        socketBrk.position.set(baseX, -0.02 * S, pz);
        rampOffset.add(socketBrk);

        const post = markNamedPart(makeMesh(`stanchion_post_${tag}_${si + 1}`, postGeo, matWood));
        post.position.set(baseX + sx * 0.022 * S, L.stanchionH * 0.5 - 0.04 * S, pz);
        post.rotation.z = -sx * 0.06;
        rampOffset.add(post);

        const cap = makeMesh(`stanchion_cap_${tag}_${si + 1}`, postCapGeo, matBrass);
        cap.position.set(topX, L.stanchionH - 0.045 * S, pz);
        rampOffset.add(cap);

        const ring = makeMesh(`stanchion_ring_${tag}_${si + 1}`, eyeRingGeo, matBrass);
        ring.position.set(topX - sx * 0.028 * S, topY, pz);
        rampOffset.add(ring);
      }

      // Upper and lower catenary braided hemp ropes between stanchions
      for (const [ri, ropeY, rThick, sag] of [[1, topY, 0.019 * S, 0.075 * S], [2, midY, 0.014 * S, 0.055 * S]]) {
        const ropePts = [];
        for (let si = 0; si < postZs.length - 1; si++) {
          const z0 = postZs[si];
          const z1 = postZs[si + 1];
          const rx = ri === 1 ? topX - sx * 0.024 * S : baseX + sx * 0.012 * S;
          if (si === 0) ropePts.push([rx, ropeY, z0]);
          ropePts.push([rx, ropeY - sag * 0.72, z0 + (z1 - z0) * 0.25]);
          ropePts.push([rx, ropeY - sag, (z0 + z1) * 0.5]);
          ropePts.push([rx, ropeY - sag * 0.72, z0 + (z1 - z0) * 0.75]);
          ropePts.push([rx, ropeY, z1]);
        }
        const ropeGeo = makeTaperedTube(ropePts, rThick, 24, 8);
        const ropeMesh = markNamedPart(makeMesh(`handrail_rope_${tag}_${ri}`, ropeGeo, matRope));
        rampOffset.add(ropeMesh);
        ropeGeo.dispose();
      }
    }
    postGeo.dispose();
    postCapGeo.dispose();
    postSocketGeo.dispose();
    eyeRingGeo.dispose();
  }

  // 4. Strongly-Bound Sockets & Analytical Colliders
  addSocket('top_stack', rampOffset, [0, L.plankThick * 0.5 + L.cleatH, L.plankLen * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', dockGroup, [L.bollardX, L.dockBaseH + L.bollardH, L.dockCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', dockGroup, [-L.bollardX, L.dockBaseH + L.bollardH, L.dockCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(dockGroup, {
    name: 'col_dock_sill',
    type: 'box',
    parentNode: dockGroup,
    layer: 'prop'
  });
  addAutoCollider(rampOffset, {
    name: 'col_gangplank_deck',
    type: 'box',
    parentNode: rampOffset,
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