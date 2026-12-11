// Asset: weaver_wooden_shuttle | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Traditional handloom weaver's boat shuttle with hollow bobbin bay, hinged steel spindle, rotary yarn pirn, ceramic eyelet, and brass ferrules.

export const meta = {
  id: 'weaver_wooden_shuttle',
  name: 'Weaver Wooden Shuttle',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_tool', 'hinged_spindle', 'customizable_colorway'],
  sceneTags: ['crafting', 'weaving', 'loom', 'shuttle', 'wood', 'textile', 'artisan', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the hollow bobbin well for alternate spools, bobbins, or craft pickups',
    top_stack: 'Flat prow deck surface for resting small craft pins or tokens',
    slot_1: 'Spindle-mounted bobbin slot that lifts with the hinged steel pin'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_crimson',
      options: ['walnut_crimson', 'maple_indigo', 'ebony_saffron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shuttleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.58,
      max: 0.96,
      step: 0.04
    },
    hasYarnBobbin: {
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
      label: 'Walnut & Crimson Yarn',
      values: { colorway: 'walnut_crimson', accentColor: '', shuttleLength: 0.76, hasYarnBobbin: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Maple Shuttle',
      values: { colorway: 'maple_indigo', accentColor: '', shuttleLength: 0.58, hasYarnBobbin: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Master Ebony Loom Shuttle',
      values: { colorway: 'ebony_saffron', accentColor: '', shuttleLength: 0.96, hasYarnBobbin: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Enchanted Loom Shuttle',
      values: { colorway: 'ebony_saffron', accentColor: '#00E5FF', shuttleLength: 0.80, hasYarnBobbin: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Empty Reload Shuttle',
      values: { colorway: 'maple_indigo', accentColor: '#FF9E2C', shuttleLength: 0.88, hasYarnBobbin: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_yarn_spindle',
    'handloom_weaving_frame',
    'dyed_wool_yarn_basket',
    'tailor_brass_shears'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_crimson', 'maple_indigo', 'ebony_saffron'], 'walnut_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shuttleLength = clamp(options.shuttleLength, 0.58, 0.96, 0.76);
  const hasYarnBobbin = options.hasYarnBobbin !== undefined ? Boolean(options.hasYarnBobbin) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, shuttleLength, hasYarnBobbin, openAmount, nightMode, scale: scaleVal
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
    walnut_crimson: {
      wood: '#8C5832',
      woodDark: '#5A361D',
      brass: '#D4A24C',
      steel: '#B4C0CC',
      ceramic: '#F5EFE2',
      yarn: '#C93B4B',
      yarnTrim: '#E2626B',
      gem: '#FF9E2C'
    },
    maple_indigo: {
      wood: '#C89B65',
      woodDark: '#8A6035',
      brass: '#C99846',
      steel: '#BCC8D4',
      ceramic: '#FAF6EE',
      yarn: '#2F6FD6',
      yarnTrim: '#5B94EB',
      gem: '#00E5FF'
    },
    ebony_saffron: {
      wood: '#4B3A32',
      woodDark: '#2E231E',
      brass: '#E2B24C',
      steel: '#A8B4C2',
      ceramic: '#F2EBD9',
      yarn: '#D98C2B',
      yarnTrim: '#F0B34E',
      gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_crimson;
  const yarnHex = resolveHex(accentColor, pal.yarn);
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const shuttleL = shuttleLength * S;
  const shuttleW = 0.175 * S;
  const hullHalfL = shuttleL * 0.41;
  const hullHalfW = shuttleW * 0.5;
  const tipHalfW = 0.017 * S;
  const cavHalfL = hullHalfL * 0.56;
  const cavHalfW = hullHalfW * 0.54;
  const runnerH = 0.014 * S;
  const keelH = 0.022 * S;
  const hullH = 0.072 * S;
  const hullCenterY = runnerH + keelH + hullH * 0.5 - 0.004 * S;
  const hullTopY = runnerH + keelH + hullH - 0.004 * S;
  const cavityFloorY = runnerH + keelH;
  const spindleY = cavityFloorY + (hullTopY - cavityFloorY) * 0.54;
  const spindleHingeX = -cavHalfL + 0.010 * S;
  const spindleLen = cavHalfL * 2 - 0.022 * S;
  const tipStartX = hullHalfL - 0.018 * S;
  const tipLen = shuttleL * 0.50 - tipStartX;
  const rTipBase = 0.025 * S;
  const rSpindle = 0.0062 * S;
  const rFlange = cavHalfW * 0.72;
  const rBarrel = cavHalfW * 0.32;
  const rYarnMax = cavHalfW * 0.77;
  const rEye = 0.015 * S;
  const rRivet = 0.0068 * S;
  const bobbinHalfL = spindleLen * 0.39;

  const L = strictLayout({
    S, shuttleL, shuttleW, hullHalfL, hullHalfW, tipHalfW, cavHalfL, cavHalfW,
    runnerH, keelH, hullH, hullCenterY, hullTopY, cavityFloorY, spindleY,
    spindleHingeX, spindleLen, tipStartX, tipLen, rTipBase, rSpindle,
    rFlange, rBarrel, rYarnMax, rEye, rRivet, bobbinHalfL
  });

  const weathering = roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset;
  const matWood = makeMat('mat_shuttle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering
  });
  const matWoodDark = makeMat('mat_shuttle_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.03, weathering
  });
  const matBrass = makeMat('mat_shuttle_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_shuttle_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCeramic = makeMat('mat_shuttle_ceramic', 'secondary_trim', {
    color: pal.ceramic, roughness: 0.14, metalness: 0.08
  });
  const matBore = makeMat('mat_shuttle_bore', 'secondary_trim', {
    color: '#221C18', roughness: 0.88, metalness: 0.02
  });
  const matYarn = makeMat('mat_shuttle_yarn', 'cloth_accent', {
    color: yarnHex, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matYarnTrim = makeMat('mat_shuttle_yarn_trim', 'cloth_accent', {
    color: pal.yarnTrim, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_shuttle_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_crimson;
    const yHex = rHex(applied.accentColor, p.yarn);
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_shuttle_wood) matByName.mat_shuttle_wood.color.set(p.wood);
    if (matByName.mat_shuttle_wood_dark) matByName.mat_shuttle_wood_dark.color.set(p.woodDark);
    if (matByName.mat_shuttle_brass) matByName.mat_shuttle_brass.color.set(p.brass);
    if (matByName.mat_shuttle_steel) matByName.mat_shuttle_steel.color.set(p.steel);
    if (matByName.mat_shuttle_ceramic) matByName.mat_shuttle_ceramic.color.set(p.ceramic);
    if (matByName.mat_shuttle_yarn) matByName.mat_shuttle_yarn.color.set(yHex);
    if (matByName.mat_shuttle_yarn_trim) matByName.mat_shuttle_yarn_trim.color.set(p.yarnTrim);
    if (matByName.mat_shuttle_gem) {
      matByName.mat_shuttle_gem.color.set(gHex);
      setDayEmissive(matByName.mat_shuttle_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_shuttle_gem, gHex, 1.35);
    }
  });

  const buildBoatProfile = (halfL, halfW, tipW, steps) => {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = -1 + (2 * i) / steps;
      const w = tipW + (halfW - tipW) * Math.pow(Math.max(0, Math.cos(t * Math.PI * 0.5)), 0.72);
      pts.push([t * halfL, -w]);
    }
    for (let i = steps; i >= 0; i--) {
      const t = -1 + (2 * i) / steps;
      const w = tipW + (halfW - tipW) * Math.pow(Math.max(0, Math.cos(t * Math.PI * 0.5)), 0.72);
      pts.push([t * halfL, w]);
    }
    return pts;
  };

  const buildCavityHole = (halfL, halfW) => {
    const r = halfW * 0.42;
    const xIn = halfL - r;
    const zIn = halfW - r;
    return [
      [-xIn, halfW], [xIn, halfW], [halfL, zIn], [halfL, -zIn],
      [xIn, -halfW], [-xIn, -halfW], [-halfL, -zIn], [-halfL, zIn]
    ];
  };

  const hullOuterPts = buildBoatProfile(L.hullHalfL, L.hullHalfW, L.tipHalfW, 10);
  const cavityHolePts = buildCavityHole(L.cavHalfL, L.cavHalfW);

  const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    hullOuterPts, L.hullH, 0.008 * S,
    { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2, smoothBevel: true, holes: [cavityHolePts] }
  ));
  const hullMesh = markNamedPart(makeMesh('shuttle_hull', hullGeo, matWood));
  hullMesh.position.set(0, L.hullCenterY, 0);
  animGroup.add(hullMesh);
  hullGeo.dispose();

  const keelPts = buildBoatProfile(L.hullHalfL * 0.90, L.hullHalfW * 0.86, L.tipHalfW * 0.85, 8);
  const keelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    keelPts, L.keelH, 0.005 * S,
    { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 2, smoothBevel: true }
  ));
  const keelMesh = markNamedPart(makeMesh('shuttle_keel', keelGeo, matWoodDark));
  keelMesh.position.set(0, L.runnerH + L.keelH * 0.5, 0);
  animGroup.add(keelMesh);
  keelGeo.dispose();

  const linerGeo = makeRoundedBox(L.cavHalfL * 1.84, 0.009 * S, L.cavHalfW * 1.78, 0.003 * S, 1, 2.4);
  const linerMesh = markNamedPart(makeMesh('shuttle_cavity_liner', linerGeo, matWoodDark));
  linerMesh.position.set(0, L.cavityFloorY + 0.002 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullHalfL * 1.18, L.runnerH + 0.006 * S, 0.018 * S, 0.005 * S, 2, 2.5));
  for (const [rTag, sz] of [['f', 1], ['b', -1]]) {
    const runner = markNamedPart(makeMesh(`shuttle_runner_${rTag}`, runnerGeo, matBrass));
    runner.position.set(0, (L.runnerH + 0.006 * S) * 0.5, sz * L.hullHalfW * 0.44);
    animGroup.add(runner);
  }
  runnerGeo.dispose();

  const tipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rTipBase, 0],
    [L.rTipBase * 0.96, L.tipLen * 0.22],
    [L.rTipBase * 0.72, L.tipLen * 0.58],
    [L.rTipBase * 0.34, L.tipLen * 0.88],
    [L.rTipBase * 0.14, L.tipLen * 0.97],
    [0, L.tipLen]
  ], 16, [1.0, 1.0, 0.86]));

  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.hullH * 0.86, L.rTipBase * 2.15, 0.006 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const tip = markNamedPart(makeMesh(`shuttle_tip_${sideTag}`, tipGeo, matSteel));
    tip.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    tip.position.set(sx * L.tipStartX, L.hullCenterY, 0);
    animGroup.add(tip);

    const ferrule = markNamedPart(makeMesh(`shuttle_ferrule_${sideTag}`, ferruleGeo, matBrass));
    ferrule.position.set(sx * (L.hullHalfL - 0.012 * S), L.hullCenterY, 0);
    animGroup.add(ferrule);

    for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
      const rv = makeMesh(`shuttle_ferrule_rivet_${sideTag}_${zTag}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.hullHalfL - 0.012 * S), L.hullCenterY, sz * (L.rTipBase * 1.04));
      animGroup.add(rv);
    }
  }
  tipGeo.dispose();
  ferruleGeo.dispose();

  const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.008 * S, L.hullHalfW * 1.05, 0.003 * S, 1, 2.6));
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const inlay = makeMesh(`shuttle_deck_inlay_${sideTag}`, inlayGeo, matBrass);
    inlay.position.set(sx * (L.cavHalfL + 0.028 * S), L.hullTopY + 0.002 * S, 0);
    animGroup.add(inlay);
  }
  inlayGeo.dispose();

  const matSealDecal = makeCanvasDecal('mat_shuttle_seal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3C2716';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2CF7E';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.25, h * 0.5);
    ctx2d.lineTo(w * 0.75, h * 0.5);
    ctx2d.moveTo(w * 0.5, h * 0.25);
    ctx2d.lineTo(w * 0.5, h * 0.75);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2CF7E';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOOM', w * 0.5, h * 0.5, w * 0.62);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.32, metalness: 0.42 });

  mountSurfaceDecal('shuttle_makers_seal', hullMesh, matSealDecal, [0.048 * S, 0.048 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [-(L.cavHalfL + 0.058 * S), 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const eyePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0], [0, 0.022 * S], [0.036 * S, 0], [0, -0.022 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const eyePlate = markNamedPart(makeMesh('shuttle_eyelet_plate', eyePlateGeo, matBrass));
  eyePlate.position.set(0, L.hullCenterY, L.hullHalfW - 0.001 * S);
  animGroup.add(eyePlate);
  eyePlateGeo.dispose();

  const ceramicEyeGeo = new THREE.TorusGeometry(L.rEye, 0.0052 * S, 10, 18);
  const ceramicEye = markNamedPart(makeMesh('shuttle_ceramic_eye', ceramicEyeGeo, matCeramic));
  ceramicEye.position.set(0, L.hullCenterY, L.hullHalfW + 0.006 * S);
  animGroup.add(ceramicEye);
  ceramicEyeGeo.dispose();

  const boreGeo = new THREE.CylinderGeometry(L.rEye * 0.66, L.rEye * 0.66, 0.012 * S, 12);
  const eyeBore = makeMesh('shuttle_eyelet_bore', boreGeo, matBore, false);
  eyeBore.rotation.x = Math.PI * 0.5;
  eyeBore.position.set(0, L.hullCenterY, L.hullHalfW + 0.002 * S);
  animGroup.add(eyeBore);
  boreGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0105 * S, 0)));
  const eyeGem = markNamedPart(makeMesh('shuttle_eyelet_gem', gemGeo, matGem, false));
  eyeGem.position.set(0, L.hullCenterY + 0.022 * S, L.hullHalfW + 0.006 * S);
  animGroup.add(eyeGem);

  for (const [eTag, sx] of [['l', -1], ['r', 1]]) {
    const erv = makeMesh(`shuttle_eyelet_rivet_${eTag}`, rivetGeo, matBrass);
    erv.position.set(sx * 0.028 * S, L.hullCenterY, L.hullHalfW + 0.005 * S);
    animGroup.add(erv);
  }

  const backBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cavHalfL * 0.92, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  const backBar = markNamedPart(makeMesh('shuttle_back_bar', backBarGeo, matBrass));
  backBar.position.set(0, L.hullCenterY, -L.hullHalfW - 0.001 * S);
  animGroup.add(backBar);
  backBarGeo.dispose();

  const backInlayGeo = makeRoundedBox(L.cavHalfL * 0.56, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const backInlay = makeMesh('shuttle_back_inlay', backInlayGeo, matWoodDark);
  backInlay.position.set(0, L.hullCenterY, -L.hullHalfW - 0.006 * S);
  animGroup.add(backInlay);
  backInlayGeo.dispose();

  for (const [bTag, sx] of [['l', -1], ['r', 1]]) {
    const brv = makeMesh(`shuttle_back_rivet_${bTag}`, rivetGeo, matBrass);
    brv.position.set(sx * L.cavHalfL * 0.38, L.hullCenterY, -L.hullHalfW - 0.007 * S);
    animGroup.add(brv);
  }
  rivetGeo.dispose();

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.5));
  const hingeClevis = markNamedPart(makeMesh('spindle_hinge_clevis', clevisGeo, matBrass));
  hingeClevis.position.set(-L.cavHalfL + 0.002 * S, L.spindleY, 0);
  animGroup.add(hingeClevis);
  clevisGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.024 * S, 0.005 * S, 1, 2.5));
  const catchClip = markNamedPart(makeMesh('spindle_catch_clip', catchGeo, matBrass));
  catchClip.position.set(L.cavHalfL - 0.002 * S, L.spindleY, 0);
  animGroup.add(catchClip);
  catchGeo.dispose();

  const catchGem = makeMesh('spindle_catch_gem', gemGeo, matGem, false);
  catchGem.position.set(L.cavHalfL - 0.002 * S, L.spindleY + 0.018 * S, 0);
  animGroup.add(catchGem);
  gemGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.spindleHingeX, L.spindleY, 0], {
    role: 'spindle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 72] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, openAmount * 1.08] });

  const spindleGeo = makeLatheProfile([
    [0, 0],
    [L.rSpindle * 1.35, 0],
    [L.rSpindle * 1.35, 0.012 * S],
    [L.rSpindle, 0.016 * S],
    [L.rSpindle, L.spindleLen - 0.012 * S],
    [L.rSpindle * 0.72, L.spindleLen],
    [0, L.spindleLen]
  ], 12);
  const spindleMesh = markNamedPart(makeMesh('spindle_rod', spindleGeo, matSteel));
  spindleMesh.rotation.z = -Math.PI * 0.5;
  leverOffset.add(spindleMesh);
  spindleGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.4));
  const latchKnob = markNamedPart(makeMesh('spindle_latch_knob', knobGeo, matBrass));
  latchKnob.position.set(L.spindleLen - 0.004 * S, 0, 0);
  leverOffset.add(latchKnob);
  knobGeo.dispose();

  const bobbinPivot = markNamedPart(mountPivotAtLocal('bobbin_pivot', leverOffset, [L.spindleLen * 0.5, 0, 0], {
    role: 'bobbin_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'x' }
  }));

  if (hasYarnBobbin) {
    const spoolGeo = makeLatheProfile([
      [0, -L.bobbinHalfL],
      [L.rFlange, -L.bobbinHalfL],
      [L.rFlange, -L.bobbinHalfL * 0.86],
      [L.rBarrel, -L.bobbinHalfL * 0.80],
      [L.rBarrel, L.bobbinHalfL * 0.80],
      [L.rFlange, L.bobbinHalfL * 0.86],
      [L.rFlange, L.bobbinHalfL],
      [0, L.bobbinHalfL]
    ], 16);
    const spoolMesh = markNamedPart(makeMesh('bobbin_spool', spoolGeo, matWood));
    spoolMesh.rotation.z = -Math.PI * 0.5;
    bobbinPivot.add(spoolMesh);
    spoolGeo.dispose();

    const yarnGeo = makeLatheProfile([
      [0, -L.bobbinHalfL * 0.82],
      [L.rBarrel * 1.15, -L.bobbinHalfL * 0.82],
      [L.rYarnMax * 0.90, -L.bobbinHalfL * 0.54],
      [L.rYarnMax, 0],
      [L.rYarnMax * 0.90, L.bobbinHalfL * 0.54],
      [L.rBarrel * 1.15, L.bobbinHalfL * 0.82],
      [0, L.bobbinHalfL * 0.82]
    ], 18);
    const yarnMesh = markNamedPart(makeMesh('bobbin_yarn_belly', yarnGeo, matYarn));
    yarnMesh.rotation.z = -Math.PI * 0.5;
    bobbinPivot.add(yarnMesh);
    yarnGeo.dispose();

    const bandOffsets = [
      [-L.bobbinHalfL * 0.36, L.rYarnMax * 0.93, 0.08],
      [0, L.rYarnMax * 1.01, -0.05],
      [L.bobbinHalfL * 0.36, L.rYarnMax * 0.93, 0.07]
    ];
    for (const [idx, [bx, rBand, tilt]] of bandOffsets.entries()) {
      const bandGeo = new THREE.TorusGeometry(rBand, 0.0052 * S, 8, 18);
      const band = makeMesh(`bobbin_yarn_band_${idx + 1}`, bandGeo, matYarnTrim);
      band.rotation.y = Math.PI * 0.5 + tilt;
      band.position.set(bx, 0, 0);
      bobbinPivot.add(band);
      bandGeo.dispose();
    }

    const weftTailPts = [
      [0, L.hullCenterY, L.hullHalfW + 0.002 * S],
      [0.018 * S, L.hullCenterY - 0.012 * S, L.hullHalfW + 0.036 * S],
      [0.052 * S, 0.014 * S, L.hullHalfW + 0.068 * S],
      [0.105 * S, 0.007 * S, L.hullHalfW + 0.082 * S],
      [0.155 * S, 0.006 * S, L.hullHalfW + 0.058 * S]
    ];
    const weftTailGeo = makeTaperedTube(weftTailPts, [0.0046 * S, 0.0044 * S, 0.0042 * S, 0.0038 * S, 0.0028 * S], 18, 8);
    const weftTail = markNamedPart(makeMesh('shuttle_weft_tail', weftTailGeo, matYarn));
    animGroup.add(weftTail);
    weftTailGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.spindleY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [-(L.cavHalfL + 0.058 * S), L.hullTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', leverOffset, [L.spindleLen * 0.5, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_shuttle_body',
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