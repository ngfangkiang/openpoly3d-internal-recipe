// Asset: arena_straw_target | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: #11 interactive_prop | Rig: static_diorama + target_pivot recoil hinge
// Vinyl-Chibi A-Frame Archery Straw Target with Coiled Bale, Bullseye Decal, Stuck Arrows & Side Quiver

export const meta = {
  id: 'arena_straw_target',
  name: 'Arena Straw Target',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hittable_target', 'archery_training', 'customizable_colorway'],
  sceneTags: ['arena', 'target', 'straw', 'archery', 'training', 'prop', 'medieval', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    bullseye_impact: 'Front bullseye center on the straw bale for arrow impact VFX or hit markers',
    top_stack: 'Apex finial mount above the A-frame yoke for floating score icons or status VFX',
    slot_1: 'Ground slot beside the left easel foot for placing extra quivers or archery pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_tourney',
      options: ['crimson_tourney', 'royal_azure', 'emerald_ranger']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    targetRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.56,
      step: 0.04
    },
    stuckArrows: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 0,
      max: 5,
      step: 1
    },
    hasSideQuiver: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Tourney Target',
      values: { colorway: 'crimson_tourney', accentColor: '', targetRadius: 0.46, stuckArrows: 3, hasSideQuiver: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Practice Target',
      values: { colorway: 'emerald_ranger', accentColor: '', targetRadius: 0.36, stuckArrows: 0, hasSideQuiver: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Championship Target',
      values: { colorway: 'royal_azure', accentColor: '', targetRadius: 0.56, stuckArrows: 5, hasSideQuiver: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Arena Illuminated Target',
      values: { colorway: 'crimson_tourney', accentColor: '#FF9E2C', targetRadius: 0.48, stuckArrows: 4, hasSideQuiver: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Azure Solo Target',
      values: { colorway: 'royal_azure', accentColor: '#00E5FF', targetRadius: 0.52, stuckArrows: 2, hasSideQuiver: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_weapon_rack',
    'archery_arrow_quiver',
    'arena_training_dummy',
    'tourney_pennant_banner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_tourney', 'royal_azure', 'emerald_ranger'], 'crimson_tourney');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const targetRadius = clamp(options.targetRadius, 0.36, 0.56, 0.46);
  const stuckArrows = clampInt(options.stuckArrows, 0, 5, 3);
  const hasSideQuiver = options.hasSideQuiver !== undefined ? Boolean(options.hasSideQuiver) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, targetRadius, stuckArrows, hasSideQuiver, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    crimson_tourney: {
      wood: '#946237',
      woodDark: '#6A4222',
      straw: '#DFB966',
      leather: '#5D3A22',
      cloth: '#C93B4B',
      canvas: '#EFE3C8',
      iron: '#3B424D',
      brass: '#D9A74A',
      fletch: '#C93B4B',
      rune: '#FF9E2C'
    },
    royal_azure: {
      wood: '#885B35',
      woodDark: '#5D3C22',
      straw: '#E2BE6F',
      leather: '#4E3424',
      cloth: '#2F6FD6',
      canvas: '#EEF3FA',
      iron: '#3A4352',
      brass: '#E2B44F',
      fletch: '#2F6FD6',
      rune: '#00E5FF'
    },
    emerald_ranger: {
      wood: '#7E5430',
      woodDark: '#56371E',
      straw: '#D6B15C',
      leather: '#523620',
      cloth: '#3B8C5A',
      canvas: '#ECE5D0',
      iron: '#384046',
      brass: '#CCA048',
      fletch: '#3B8C5A',
      rune: '#56E38A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_tourney;
  const runeHex = resolveHex(accentColor, pal.rune);
  const clothHex = resolveHex(accentColor, pal.cloth);

  const S = scaleVal;
  const rTarget = targetRadius * S;
  const baleHalfD = 0.125 * S;
  const footH = 0.046 * S;
  const rLegBase = 0.036 * S;
  const rLegTop = 0.030 * S;
  const targetCenterY = 0.52 * S + rTarget;
  const standHalfW = rTarget * 0.88 + 0.13 * S;
  const frontFootZ = 0.25 * S;
  const rearFootZ = 0.64 * S;
  const apexY = targetCenterY + rTarget + 0.15 * S;
  const apexZ = -0.13 * S;
  const apexHalfW = 0.064 * S;
  const legSpanY = apexY - footH * 0.55;
  const easelTiltRad = Math.atan2(frontFootZ - apexZ, legSpanY);
  const tMid = (targetCenterY - footH * 0.55) / legSpanY;
  const legZAtCenter = frontFootZ + tMid * (apexZ - frontFootZ);
  const pivotY = targetCenterY + rTarget * 0.68;
  const tPivot = (pivotY - footH * 0.55) / legSpanY;
  const pivotZ = frontFootZ + tPivot * (apexZ - frontFootZ) + rLegTop * 0.65;
  const pivotDropY = rTarget * 0.68 / Math.cos(easelTiltRad);
  const baleCenterLocalZ = baleHalfD + 0.016 * S;
  const ledgeY = targetCenterY - rTarget * 0.94;
  const tLedge = (ledgeY - footH * 0.55) / legSpanY;
  const ledgeZ = frontFootZ + tLedge * (apexZ - frontFootZ);
  const ledgeHalfW = standHalfW + tLedge * (apexHalfW - standHalfW);
  const rQuiver = 0.112 * S;
  const quiverH = 0.44 * S;
  const quiverX = standHalfW + 0.060 * S + rQuiver + 0.036 * S;
  const quiverZ = frontFootZ - 0.05 * S;

  const L = strictLayout({
    S, rTarget, baleHalfD, footH, rLegBase, rLegTop,
    targetCenterY, standHalfW, frontFootZ, rearFootZ,
    apexY, apexZ, apexHalfW, easelTiltRad, legZAtCenter,
    pivotY, pivotZ, pivotDropY, baleCenterLocalZ,
    ledgeY, ledgeZ, ledgeHalfW,
    rQuiver, quiverH, quiverX, quiverZ,
    stuckArrows, hasSideQuiver
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matStraw = makeMat('mat_target_straw', 'primary_surface', {
    color: pal.straw, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.55,
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.42,
    weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_stand_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.45
  });
  const matLeather = makeMat('mat_target_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.64, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.36
  });
  const matCanvas = makeMat('mat_sandbag_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.85, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.35
  });
  const matCloth = makeMat('mat_tourney_cloth', 'cloth_accent', {
    color: clothHex, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.30
  });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', normalScale: 0.22
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal', normalScale: 0.18
  });
  const matFletch = makeMat('mat_arrow_fletch', 'cloth_accent', {
    color: pal.fletch, roughness: 0.72, metalness: 0.02
  });
  const matRune = makeMat('mat_target_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_tourney;
    const rCol = rHex(applied.accentColor, p.rune);
    const cCol = rHex(applied.accentColor, p.cloth);
    if (matByName.mat_target_straw) matByName.mat_target_straw.color.set(p.straw);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_wood_dark) matByName.mat_stand_wood_dark.color.set(p.woodDark);
    if (matByName.mat_target_leather) matByName.mat_target_leather.color.set(p.leather);
    if (matByName.mat_sandbag_canvas) matByName.mat_sandbag_canvas.color.set(p.canvas);
    if (matByName.mat_tourney_cloth) matByName.mat_tourney_cloth.color.set(cCol);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_arrow_fletch) matByName.mat_arrow_fletch.color.set(p.fletch);
    if (matByName.mat_target_rune) {
      matByName.mat_target_rune.color.set(rCol);
      setDayEmissive(matByName.mat_target_rune, rCol, 0.16);
      setNightEmissive(matByName.mat_target_rune, rCol, 1.45);
    }
  });

  // ---- 1. Grounded A-Frame Tripod Stand ----
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH, 0.125 * S, 0.012 * S, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const footMesh = markNamedPart(makeMesh(`stand_foot_${tag}`, footGeo, matIron));
    footMesh.position.set(sx * L.standHalfW, L.footH * 0.5, L.frontFootZ);
    animGroup.add(footMesh);

    makeStrutBetween(
      `stand_front_leg_${tag}`,
      [sx * L.standHalfW, L.footH * 0.55, L.frontFootZ],
      [sx * L.apexHalfW, L.apexY, L.apexZ],
      [L.rLegBase, L.rLegTop],
      matWood,
      { embed: 0.024 * S, radialSeg: 10, parent: animGroup }
    );

    const braceY = L.footH + 0.24 * S;
    const tBrace = (braceY - L.footH * 0.55) / (L.apexY - L.footH * 0.55);
    const braceFrontX = sx * (L.standHalfW + tBrace * (L.apexHalfW - L.standHalfW));
    const braceFrontZ = L.frontFootZ + tBrace * (L.apexZ - L.frontFootZ);
    const braceRearZ = -L.rearFootZ + tBrace * (L.apexZ - 0.02 * S + L.rearFootZ);
    makeStrutBetween(
      `stand_side_brace_${tag}`,
      [braceFrontX, braceY, braceFrontZ],
      [0, braceY + 0.02 * S, braceRearZ],
      [0.020 * S, 0.018 * S],
      matWoodDark,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const rearFoot = markNamedPart(makeMesh('stand_foot_rear', footGeo, matIron));
  rearFoot.position.set(0, L.footH * 0.5, -L.rearFootZ);
  animGroup.add(rearFoot);
  footGeo.dispose();

  makeStrutBetween(
    'stand_rear_leg',
    [0, L.footH * 0.55, -L.rearFootZ],
    [0, L.apexY - 0.02 * S, L.apexZ - 0.02 * S],
    [L.rLegBase * 1.05, L.rLegTop * 1.02],
    matWood,
    { embed: 0.026 * S, radialSeg: 10, parent: animGroup }
  );

  // Horizontal target cradle ledge & lower spreader beam
  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ledgeHalfW * 2.15, 0.058 * S, 0.145 * S, 0.012 * S, 2, smoothVal));
  const ledgeMesh = markNamedPart(makeMesh('stand_target_ledge', ledgeGeo, matWoodDark));
  ledgeMesh.position.set(0, L.ledgeY, L.ledgeZ + 0.055 * S);
  animGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.072 * S, 0.165 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const brk = makeMesh(`ledge_iron_bracket_${tag}`, bracketGeo, matIron);
    brk.position.set(sx * L.ledgeHalfW, L.ledgeY, L.ledgeZ + 0.052 * S);
    animGroup.add(brk);

    const rv = makeMesh(`ledge_rivet_${tag}`, rivetGeo, matBrass);
    rv.position.set(sx * L.ledgeHalfW, L.ledgeY + 0.005 * S, L.ledgeZ + 0.136 * S);
    animGroup.add(rv);
  }
  bracketGeo.dispose();

  // Rear tally plaque on lower crossbar for back-3/4 detail
  const lowerBarY = L.footH + 0.25 * S;
  const tLow = (lowerBarY - L.footH * 0.55) / (L.apexY - L.footH * 0.55);
  const lowBarZ = L.frontFootZ + tLow * (L.apexZ - L.frontFootZ);
  const lowBarHalfW = L.standHalfW + tLow * (L.apexHalfW - L.standHalfW);
  makeStrutBetween(
    'stand_lower_crossbar',
    [-lowBarHalfW, lowerBarY, lowBarZ],
    [lowBarHalfW, lowerBarY, lowBarZ],
    [0.024 * S, 0.024 * S],
    matWoodDark,
    { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
  );

  // Apex yoke, forged iron collar, hinge pin & heraldic finial
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.088 * S, 0.115 * S, 0.016 * S, 2, smoothVal));
  const yokeMesh = markNamedPart(makeMesh('stand_apex_yoke', yokeGeo, matIron));
  yokeMesh.position.set(0, L.apexY, L.apexZ - 0.005 * S);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.245 * S, 10);
  pinGeo.rotateZ(Math.PI / 2);
  const apexPin = makeMesh('stand_apex_pin', pinGeo, matBrass);
  apexPin.position.set(0, L.apexY, L.apexZ - 0.005 * S);
  animGroup.add(apexPin);
  pinGeo.dispose();

  // Top heraldic finial & glowing arena beacon gem
  const finialStemGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.036 * S, 0.025 * S], [0.018 * S, 0.055 * S],
    [0.028 * S, 0.082 * S], [0.014 * S, 0.115 * S], [0, 0.135 * S]
  ], 14);
  const finialMesh = markNamedPart(makeMesh('stand_top_finial', finialStemGeo, matBrass));
  finialMesh.position.set(0, L.apexY + 0.036 * S, L.apexZ - 0.005 * S);
  animGroup.add(finialMesh);
  finialStemGeo.dispose();

  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const finialGem = makeMesh('stand_finial_gem', finialGemGeo, matRune, false);
  finialGem.position.set(0, L.apexY + 0.118 * S, L.apexZ + 0.024 * S);
  animGroup.add(finialGem);
  finialGemGeo.dispose();

  // Rear canvas ballast sandbag draped over rear tripod foot
  const bagGeo = makeSmoothBlob(0.145 * S, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 2.8, scaleX: 1.32, scaleY: 0.64, scaleZ: 0.92, seed: 19
  });
  const sandbagMesh = markNamedPart(makeMesh('rear_ballast_sandbag', bagGeo, matCanvas));
  sandbagMesh.position.set(0, L.footH + 0.052 * S, -L.rearFootZ + 0.06 * S);
  sandbagMesh.rotation.y = (rand() - 0.5) * 0.14;
  animGroup.add(sandbagMesh);
  bagGeo.dispose();

  const bagTieGeo = new THREE.TorusGeometry(0.105 * S, 0.012 * S, 8, 16);
  const bagTie = makeMesh('rear_sandbag_strap', bagTieGeo, matLeather);
  bagTie.position.set(0, L.footH + 0.056 * S, -L.rearFootZ + 0.06 * S);
  bagTie.rotation.y = Math.PI / 2;
  animGroup.add(bagTie);
  bagTieGeo.dispose();

  // ---- 2. Hinged Straw Target Bale & Bullseye Assembly ----
  const targetPivot = markNamedPart(mountPivotAtLocal('target_pivot', animGroup, [0, L.pivotY, L.pivotZ], {
    role: 'target_recoil',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 10] }
  }));
  const targetOffset = makeOffsetGroup(targetPivot, 'target_easel_offset', {
    rot: [-L.easelTiltRad, 0, 0]
  });

  // Coiled straw bale watertight lathe rotated so circular faces point +Z / -Z
  const rFlat = L.rTarget * 0.89;
  const baleProfile = [
    [0, -L.baleHalfD],
    [rFlat, -L.baleHalfD],
    [L.rTarget * 0.97, -L.baleHalfD * 0.78],
    [L.rTarget * 1.02, -L.baleHalfD * 0.35],
    [L.rTarget * 1.03, 0],
    [L.rTarget * 1.02, L.baleHalfD * 0.35],
    [L.rTarget * 0.97, L.baleHalfD * 0.78],
    [rFlat, L.baleHalfD],
    [0, L.baleHalfD]
  ];
  const baleGeo = makeLatheProfile(baleProfile, 26);
  baleGeo.rotateX(Math.PI / 2);
  const baleMesh = markNamedPart(makeMesh('straw_target_bale', baleGeo, matStraw));
  baleMesh.position.set(0, -L.pivotDropY, L.baleCenterLocalZ);
  targetOffset.add(baleMesh);
  baleGeo.dispose();

  // Outer braided leather/rope cinch bands around the straw bale circumference
  const rRopeTube = 0.015 * S;
  const ropeOffsetsZ = [-L.baleHalfD * 0.56, 0, L.baleHalfD * 0.56];
  for (const [rIdx, rz] of ropeOffsetsZ.entries()) {
    const rBand = rIdx === 1 ? L.rTarget * 1.028 : L.rTarget * 0.992;
    const ropeGeo = new THREE.TorusGeometry(rBand, rRopeTube, 8, 28);
    const ropeMesh = makeMesh(`bale_cinch_band_${rIdx + 1}`, ropeGeo, rIdx === 1 ? matLeather : matWoodDark);
    ropeMesh.position.set(0, -L.pivotDropY, L.baleCenterLocalZ + rz);
    targetOffset.add(ropeMesh);
    ropeGeo.dispose();
  }

  // Side brass clasp buckles clamping the central leather cinch band
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.068 * S, 0.062 * S, 0.007 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const clasp = makeMesh(`bale_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
    clasp.position.set(sx * (L.rTarget * 1.035), -L.pivotDropY, L.baleCenterLocalZ);
    targetOffset.add(clasp);
  }
  claspGeo.dispose();

  // Rear wooden backing cross-battens + iron center boss (back-3/4 visual richness)
  const battenVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.rTarget * 1.56, 0.032 * S, 0.008 * S, 1, 2.8));
  const battenV = markNamedPart(makeMesh('bale_rear_batten_v', battenVGeo, matWoodDark));
  battenV.position.set(0, -L.pivotDropY, L.baleCenterLocalZ - L.baleHalfD - 0.008 * S);
  targetOffset.add(battenV);
  battenVGeo.dispose();

  const battenHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTarget * 1.52, 0.064 * S, 0.030 * S, 0.008 * S, 1, 2.8));
  const battenH = makeMesh('bale_rear_batten_h', battenHGeo, matWoodDark);
  battenH.position.set(0, -L.pivotDropY, L.baleCenterLocalZ - L.baleHalfD - 0.014 * S);
  targetOffset.add(battenH);
  battenHGeo.dispose();

  const rearBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.064 * S, 0.018 * S], [0.036 * S, 0.032 * S], [0, 0.036 * S]
  ], 14));
  rearBossGeo.rotateX(-Math.PI / 2);
  const rearBoss = makeMesh('bale_rear_boss', rearBossGeo, matIron);
  rearBoss.position.set(0, -L.pivotDropY, L.baleCenterLocalZ - L.baleHalfD - 0.022 * S);
  targetOffset.add(rearBoss);
  rearBossGeo.dispose();

  // Upper leather suspension straps tying straw bale to the apex yoke
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.14 * S, 0.020 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`target_hanger_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matLeather);
    strap.position.set(sx * 0.095 * S, -L.pivotDropY + L.rTarget + 0.03 * S, L.baleCenterLocalZ - 0.03 * S);
    targetOffset.add(strap);
  }
  strapGeo.dispose();

  // ---- 3. Painted Circular Bullseye Decal + Center Hit-Rune ----
  const matBullseyeDecal = makeCanvasDecal('mat_bullseye_face_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.485;

    ctx2d.fillStyle = pal.canvas;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();

    // Subtle woven cloth texture lines
    ctx2d.strokeStyle = 'rgba(90, 62, 34, 0.09)';
    ctx2d.lineWidth = 2;
    for (let i = 16; i < w; i += 14) {
      ctx2d.beginPath(); ctx2d.moveTo(0, i); ctx2d.lineTo(w, i); ctx2d.stroke();
      ctx2d.beginPath(); ctx2d.moveTo(i, 0); ctx2d.lineTo(i, h); ctx2d.stroke();
    }

    const rings = [
      { frac: 0.94, fill: '#353B45' },
      { frac: 0.86, fill: pal.canvas },
      { frac: 0.72, fill: clothHex },
      { frac: 0.54, fill: pal.canvas },
      { frac: 0.36, fill: clothHex },
      { frac: 0.19, fill: '#E8B84B' }
    ];
    for (const ring of rings) {
      ctx2d.fillStyle = ring.fill;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * ring.frac, 0, Math.PI * 2);
      ctx2d.fill();
    }

    // Crisp scoring ring divider strokes
    ctx2d.strokeStyle = '#2B241D';
    ctx2d.lineWidth = 4;
    for (const frac of [0.94, 0.72, 0.54, 0.36, 0.19]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
      ctx2d.stroke();
    }

    // Score numerals with explicit maxWidth
    ctx2d.fillStyle = '#2A221B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('10', cx, cy - rMax * 0.79, 54);
    ctx2d.fillText('25', cx, cy - rMax * 0.45, 54);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillText('50', cx, cy - rMax * 0.63, 54);
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.78,
    metalness: 0.02
  });

  const decalDia = rFlat * 2 * 0.90;
  mountSurfaceDecal('target_bullseye_face', baleMesh, matBullseyeDecal, [decalDia, decalDia], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: targetOffset
  });

  // Sculpted brass bullseye bezel + glowing hit-sensor core
  const bezelGeo = new THREE.TorusGeometry(0.044 * S, 0.008 * S, 8, 18);
  const bezelMesh = makeMesh('bullseye_brass_bezel', bezelGeo, matBrass);
  bezelMesh.position.set(0, -L.pivotDropY, L.baleCenterLocalZ + L.baleHalfD + 0.007 * S);
  targetOffset.add(bezelMesh);
  bezelGeo.dispose();

  const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const runeMesh = markNamedPart(makeMesh('bullseye_hit_rune', runeGeo, matRune, false));
  runeMesh.scale.set(1, 1, 0.52);
  runeMesh.position.set(0, -L.pivotDropY, L.baleCenterLocalZ + L.baleHalfD + 0.011 * S);
  targetOffset.add(runeMesh);
  runeGeo.dispose();

  // ---- 4. Stuck Archery Arrows (0..5) ----
  const vaneShape = [
    [0, 0],
    [0.012 * S, 0.024 * S],
    [0.095 * S, 0.028 * S],
    [0.105 * S, 0.004 * S],
    [0.088 * S, 0]
  ];
  const vaneGeo = makeBeveledExtrude(vaneShape, 0.0045 * S, 0.0012 * S, {
    axis: 'z',
    cornerRadius: 0.002 * S,
    bevelSegments: 1
  });
  const ferruleGeo = new THREE.CylinderGeometry(0.011 * S, 0.0095 * S, 0.026 * S, 8);
  ferruleGeo.rotateX(Math.PI / 2);
  const nockGeo = new THREE.SphereGeometry(0.0105 * S, 8, 6);

  const arrowHits = [
    { xFrac: 0.04, yFrac: 0.08, yaw: -0.09, pitch: 0.11 },
    { xFrac: -0.26, yFrac: 0.22, yaw: 0.14, pitch: -0.08 },
    { xFrac: 0.30, yFrac: -0.16, yaw: -0.15, pitch: 0.10 },
    { xFrac: -0.46, yFrac: -0.24, yaw: 0.18, pitch: 0.13 },
    { xFrac: 0.40, yFrac: 0.32, yaw: -0.12, pitch: -0.14 }
  ];

  for (let i = 0; i < L.stuckArrows; i++) {
    const hit = arrowHits[i];
    const arrowGrp = makeGroup(`stuck_arrow_${i + 1}`);
    arrowGrp.position.set(
      hit.xFrac * L.rTarget,
      -L.pivotDropY + hit.yFrac * L.rTarget,
      L.baleCenterLocalZ + L.baleHalfD
    );
    arrowGrp.rotation.set(hit.pitch, hit.yaw, i * 0.7);
    targetOffset.add(arrowGrp);

    const arrowLen = 0.44 * S;
    makeStrutBetween(
      `stuck_arrow_shaft_${i + 1}`,
      [0, 0, -0.055 * S],
      [0, 0, arrowLen],
      [0.0075 * S, 0.007 * S],
      matWood,
      { embed: 0.004 * S, radialSeg: 7, parent: arrowGrp }
    );

    const fer = makeMesh(`stuck_arrow_ferrule_${i + 1}`, ferruleGeo, matIron);
    fer.position.set(0, 0, 0.012 * S);
    arrowGrp.add(fer);

    const nock = makeMesh(`stuck_arrow_nock_${i + 1}`, nockGeo, matBrass);
    nock.position.set(0, 0, arrowLen + 0.005 * S);
    arrowGrp.add(nock);

    for (let v = 0; v < 3; v++) {
      const vane = makeMesh(`stuck_arrow_vane_${i + 1}_${v + 1}`, vaneGeo, matFletch);
      vane.rotation.z = (v * Math.PI * 2) / 3;
      vane.rotation.y = Math.PI / 2;
      vane.position.set(0, 0, arrowLen - 0.025 * S);
      arrowGrp.add(vane);
    }
  }

  // ---- 5. Optional Asymmetric Floor Quiver Barrel & Spare Arrows ----
  if (L.hasSideQuiver) {
    const quiverGrp = markNamedPart(makeGroup('side_arrow_quiver'));
    quiverGrp.position.set(L.quiverX, 0, L.quiverZ);
    animGroup.add(quiverGrp);

    const quiverProfile = [
      [0, 0],
      [L.rQuiver * 0.92, 0],
      [L.rQuiver * 1.02, L.quiverH * 0.14],
      [L.rQuiver * 0.96, L.quiverH * 0.55],
      [L.rQuiver * 1.06, L.quiverH * 0.94],
      [L.rQuiver * 1.02, L.quiverH],
      [L.rQuiver * 0.84, L.quiverH],
      [L.rQuiver * 0.80, L.quiverH * 0.22],
      [0, L.quiverH * 0.22]
    ];
    const quiverGeo = makeLatheProfile(quiverProfile, 18);
    const quiverMesh = makeMesh('quiver_barrel_body', quiverGeo, matLeather);
    quiverGrp.add(quiverMesh);
    quiverGeo.dispose();

    for (const [hIdx, hy, hr] of [[1, L.quiverH * 0.22, L.rQuiver * 1.015], [2, L.quiverH * 0.82, L.rQuiver * 1.045]]) {
      const hoopGeo = new THREE.TorusGeometry(hr, 0.011 * S, 8, 20);
      hoopGeo.rotateX(Math.PI / 2);
      const hoop = makeMesh(`quiver_brass_hoop_${hIdx}`, hoopGeo, matBrass);
      hoop.position.set(0, hy, 0);
      quiverGrp.add(hoop);
      hoopGeo.dispose();
    }

    const spareSpecs = [
      { ox: -0.026, oz: -0.018, rx: -0.14, rz: 0.12, h: 0.68 },
      { ox: 0.028, oz: -0.022, rx: -0.10, rz: -0.15, h: 0.72 },
      { ox: -0.015, oz: 0.030, rx: 0.13, rz: 0.08, h: 0.65 },
      { ox: 0.024, oz: 0.024, rx: 0.11, rz: -0.11, h: 0.70 }
    ];
    for (const [sIdx, sp] of spareSpecs.entries()) {
      const spGrp = makeGroup(`quiver_spare_arrow_${sIdx + 1}`);
      spGrp.position.set(sp.ox * S, L.quiverH * 0.24, sp.oz * S);
      spGrp.rotation.set(sp.rx, sIdx * 1.1, sp.rz);
      quiverGrp.add(spGrp);

      const spLen = sp.h * S;
      makeStrutBetween(
        `quiver_arrow_shaft_${sIdx + 1}`,
        [0, 0, 0],
        [0, spLen, 0],
        [0.0072 * S, 0.007 * S],
        matWood,
        { embed: 0.005 * S, radialSeg: 7, parent: spGrp }
      );

      const spNock = makeMesh(`quiver_arrow_nock_${sIdx + 1}`, nockGeo, matBrass);
      spNock.position.set(0, spLen + 0.005 * S, 0);
      spGrp.add(spNock);

      for (let v = 0; v < 3; v++) {
        const spVane = makeMesh(`quiver_arrow_vane_${sIdx + 1}_${v + 1}`, vaneGeo, matFletch);
        spVane.rotation.y = (v * Math.PI * 2) / 3;
        spVane.rotation.z = Math.PI / 2;
        spVane.position.set(0, spLen - 0.11 * S, 0);
        spGrp.add(spVane);
      }
    }
  }

  vaneGeo.dispose();
  ferruleGeo.dispose();
  nockGeo.dispose();
  rivetGeo.dispose();

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('bullseye_impact', targetOffset, [0, -L.pivotDropY, L.baleCenterLocalZ + L.baleHalfD + 0.012 * S], [0, 0, 0], {
    accepts: ['projectile', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.apexY + 0.175 * S, L.apexZ - 0.005 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.standHalfW - 0.18 * S, 0, L.frontFootZ - 0.04 * S], [0, 0, 0], {
    accepts: ['ammo_quiver', 'pickup', 'prop_small']
  });

  addAutoCollider(baleMesh, {
    name: 'col_target_bale',
    type: 'box',
    parentNode: targetOffset,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_target_stand',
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