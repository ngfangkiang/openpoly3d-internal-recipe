// Asset: splintered_wood_crate | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'splintered_wood_crate',
  name: 'Splintered Wood Crate',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'destructible_prop', 'loot_source', 'customizable_colorway'],
  sceneTags: ['crate', 'wood', 'splintered', 'destructible', 'debris', 'cargo', 'hazard', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow crate cavity for salvaged pickups or loot drops',
    top_stack: 'Top center of hinged splintered lid for stacking small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_pine',
      options: ['weathered_pine', 'charred_cargo', 'industrial_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.24,
      step: 0.06
    },
    hasDebrisAndLoot: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Weathered Splintered Crate',
      values: { colorway: 'weathered_pine', accentColor: '', crateWidth: 0.96, hasDebrisAndLoot: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Charred Box',
      values: { colorway: 'charred_cargo', accentColor: '', crateWidth: 0.76, hasDebrisAndLoot: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Hazard Supply Crate',
      values: { colorway: 'industrial_hazard', accentColor: '', crateWidth: 1.24, hasDebrisAndLoot: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Salvage Crate',
      values: { colorway: 'industrial_hazard', accentColor: '#FF9E2C', crateWidth: 1.02, hasDebrisAndLoot: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Cargo Crate',
      values: { colorway: 'weathered_pine', accentColor: '#00E5FF', crateWidth: 1.12, hasDebrisAndLoot: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cracked_wooden_barrel',
    'wooden_pallet_stack',
    'rusted_crowbar_tool',
    'broken_timber_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_pine', 'charred_cargo', 'industrial_hazard'], 'weathered_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.76, 1.24, 0.96);
  const hasDebrisAndLoot = options.hasDebrisAndLoot !== undefined ? Boolean(options.hasDebrisAndLoot) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasDebrisAndLoot, openAmount, nightMode, scale: scaleVal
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
    weathered_pine:    { wood: '#9C6B3F', splinter: '#CFA676', woodDark: '#6A4525', iron: '#3A414A', brass: '#D4A24C', canister: '#3B6E5C', glow: '#FF9E2C', decalBg: '#2B2219', decalFg: '#E8B84B' },
    charred_cargo:     { wood: '#584436', splinter: '#9E7B5A', woodDark: '#352820', iron: '#2D323A', brass: '#A68852', canister: '#5A4A42', glow: '#FF6B35', decalBg: '#1F1A17', decalFg: '#D99B43' },
    industrial_hazard: { wood: '#8A633A', splinter: '#D4AF7A', woodDark: '#4D3822', iron: '#323842', brass: '#E2A832', canister: '#3A5A78', glow: '#00E5FF', decalBg: '#242930', decalFg: '#F2B830' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_pine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.68 * S;
  const baseD = 0.76 * S;
  const skidH = 0.056 * S;
  const wallT = 0.055 * S;
  const postW = 0.072 * S;
  const railH = 0.068 * S;
  const railT = 0.026 * S;
  const lidT = 0.036 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerFloorY = skidH + baseH * 0.22;
  const rRivet = 0.012 * S;
  const rCanister = 0.105 * S;
  const rNail = 0.005 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallT, postW, railH, railT, lidT,
    lidHingeY, lidHingeZ, innerFloorY, rRivet, rCanister, rNail,
    smoothness: roleProfile.smoothness || 2.5
  });

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matSplinter = makeMat('mat_crate_splinter', 'wood_natural', {
    color: pal.splinter, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_crate_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matCanister = makeMat('mat_crate_canister', 'primary_surface', {
    color: pal.canister, roughness: 0.44, metalness: 0.22,
    microTexture: true, microKind: 'panel_lines'
  });
  const matGlow = makeMat('mat_crate_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_pine;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_splinter) matByName.mat_crate_splinter.color.set(p.splinter);
    if (matByName.mat_crate_wood_dark) matByName.mat_crate_wood_dark.color.set(p.woodDark);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_canister) matByName.mat_crate_canister.color.set(p.canister);
    if (matByName.mat_crate_glow) {
      matByName.mat_crate_glow.color.set(gHex);
      setDayEmissive(matByName.mat_crate_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_crate_glow, gHex, 1.4);
    }
  });

  // 1. Hollow Crate Body + Pallet Skids
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.78, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matWood));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.skidH, L.baseD - 0.04 * S, 0.010 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    const skid = markNamedPart(makeMesh(`crate_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matWoodDark));
    skid.position.set(sx * (L.baseW * 0.5 - 0.095 * S), L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 2. Corner Posts, Perimeter Rails & Iron Corner Brackets
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.baseH + 0.008 * S, L.postW, 0.010 * S, 2, L.smoothness));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018 * S, 0.095 * S, L.postW + 0.018 * S, 0.008 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.baseW * 0.5 - L.postW * 0.32);
      const pz = sz * (L.baseD * 0.5 - L.postW * 0.32);

      const post = makeMesh(`crate_post_${tag}`, postGeo, matWoodDark);
      post.position.set(px, L.skidH + L.baseH * 0.5, pz);
      animGroup.add(post);

      for (const [bTag, by] of [['bot', L.skidH + 0.068 * S], ['top', L.lidHingeY - 0.068 * S]]) {
        const brk = makeMesh(`crate_bracket_${tag}_${bTag}`, bracketGeo, matIron);
        brk.position.set(px, by, pz);
        animGroup.add(brk);

        const rivZ = makeMesh(`crate_rivet_z_${tag}_${bTag}`, rivetGeo, matBrass);
        rivZ.position.set(px, by, pz + sz * (L.postW * 0.5 + 0.012 * S));
        animGroup.add(rivZ);

        const rivX = makeMesh(`crate_rivet_x_${tag}_${bTag}`, rivetGeo, matBrass);
        rivX.position.set(px + sx * (L.postW * 0.5 + 0.012 * S), by, pz);
        animGroup.add(rivX);
      }
    }
  }
  postGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  const fbRailW = L.baseW - L.postW * 1.42;
  const lrRailD = L.baseD - L.postW * 1.42;
  const fbRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(fbRailW, L.railH, L.railT, 0.007 * S, 1, 2.8));
  const lrRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railT, L.railH, lrRailD, 0.007 * S, 1, 2.8));

  for (const sz of [-1, 1]) {
    const fTag = sz > 0 ? 'f' : 'b';
    for (const [rTag, ry] of [['bot', L.skidH + L.railH * 0.55], ['top', L.lidHingeY - L.railH * 0.55]]) {
      const rail = makeMesh(`crate_rail_${fTag}_${rTag}`, fbRailGeo, matWood);
      rail.position.set(0, ry, sz * (L.baseD * 0.5 + L.railT * 0.32));
      animGroup.add(rail);
    }
  }
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    for (const [rTag, ry] of [['bot', L.skidH + L.railH * 0.55], ['top', L.lidHingeY - L.railH * 0.55]]) {
      const rail = makeMesh(`crate_rail_${sTag}_${rTag}`, lrRailGeo, matWood);
      rail.position.set(sx * (L.baseW * 0.5 + L.railT * 0.32), ry, 0);
      animGroup.add(rail);
    }
  }
  fbRailGeo.dispose();
  lrRailGeo.dispose();

  // 3. Stencil Boards (Front & Back) + Diagonal Braces + Splintered Jagged Breach Planks
  const boardW = fbRailW * 0.92;
  const boardH = 0.17 * S;
  const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(boardW, boardH, 0.018 * S, 0.005 * S, 1, 2.6));
  const frontBoard = markNamedPart(makeMesh('crate_front_stencil_board', boardGeo, matWood));
  frontBoard.position.set(0, L.skidH + L.baseH * 0.32, L.baseD * 0.5 + 0.009 * S);
  animGroup.add(frontBoard);

  const backBoard = markNamedPart(makeMesh('crate_back_stencil_board', boardGeo, matWood));
  backBoard.position.set(0, L.skidH + L.baseH * 0.50, -(L.baseD * 0.5 + 0.009 * S));
  animGroup.add(backBoard);
  boardGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_crate_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalFg;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.decalFg;
    for (let i = 0; i < 6; i++) {
      ctx2d.fillRect(24 + i * 38, 18, 22, 12);
    }
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRAGILE // 04', w * 0.5, h * 0.64, w - 44);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.05 });

  mountSurfaceDecal('crate_front_stencil', frontBoard, matFrontDecal, [boardW * 0.78, boardH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_crate_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalFg;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.decalFg;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CARGO LOT B-7', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.65, metalness: 0.04 });

  mountSurfaceDecal('crate_back_stencil', backBoard, matBackDecal, [boardW * 0.74, boardH * 0.72], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back & Left Diagonal Cross-Braces (intact structural faces)
  const yBotBr = L.skidH + L.railH;
  const yTopBr = L.lidHingeY - L.railH;
  makeStrutBetween(
    'crate_brace_back',
    [-fbRailW * 0.44, yBotBr, -(L.baseD * 0.5 + 0.022 * S)],
    [fbRailW * 0.44, yTopBr, -(L.baseD * 0.5 + 0.022 * S)],
    0.024 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 }
  );
  makeStrutBetween(
    'crate_brace_left',
    [L.baseW * 0.5 + 0.016 * S, yBotBr, -lrRailD * 0.44],
    [L.baseW * 0.5 + 0.016 * S, yTopBr, lrRailD * 0.44],
    0.024 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 }
  );

  // Splintered Jagged Plank Stubs (Front Upper Breach & Right-Side Breach)
  const stubFrontLGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -0.055 * S], [0.24 * S, -0.055 * S], [0.29 * S, -0.018 * S],
    [0.21 * S, 0.014 * S], [0.26 * S, 0.055 * S], [0, 0.055 * S]
  ], 0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
  const stubFrontL = markNamedPart(makeMesh('crate_splinter_front_l', stubFrontLGeo, matSplinter));
  stubFrontL.position.set(-fbRailW * 0.46, L.skidH + L.baseH * 0.68, L.baseD * 0.5 + 0.016 * S);
  stubFrontL.rotation.z = 0.05;
  animGroup.add(stubFrontL);
  stubFrontLGeo.dispose();

  const stubFrontRGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.22 * S, -0.052 * S], [0, -0.052 * S], [0, 0.052 * S],
    [-0.18 * S, 0.052 * S], [-0.27 * S, 0.016 * S], [-0.19 * S, -0.020 * S]
  ], 0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
  const stubFrontR = markNamedPart(makeMesh('crate_splinter_front_r', stubFrontRGeo, matSplinter));
  stubFrontR.position.set(fbRailW * 0.46, L.skidH + L.baseH * 0.66, L.baseD * 0.5 + 0.018 * S);
  stubFrontR.rotation.z = -0.07;
  animGroup.add(stubFrontR);
  stubFrontRGeo.dispose();

  const stubRightFGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.22 * S, -0.056 * S], [0, -0.056 * S], [0, 0.056 * S],
    [-0.17 * S, 0.056 * S], [-0.25 * S, 0.008 * S], [-0.15 * S, -0.026 * S]
  ], 0.022 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }));
  const stubRightF = markNamedPart(makeMesh('crate_splinter_right_f', stubRightFGeo, matSplinter));
  stubRightF.position.set(-(L.baseW * 0.5 + 0.016 * S), L.skidH + L.baseH * 0.52, lrRailD * 0.44);
  stubRightF.rotation.x = 0.06;
  animGroup.add(stubRightF);
  stubRightFGeo.dispose();

  const stubRightBGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -0.054 * S], [0.20 * S, -0.054 * S], [0.26 * S, -0.012 * S],
    [0.18 * S, 0.022 * S], [0.23 * S, 0.054 * S], [0, 0.054 * S]
  ], 0.022 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }));
  const stubRightB = markNamedPart(makeMesh('crate_splinter_right_b', stubRightBGeo, matSplinter));
  stubRightB.position.set(-(L.baseW * 0.5 + 0.016 * S), L.skidH + L.baseH * 0.48, -lrRailD * 0.44);
  stubRightB.rotation.x = -0.05;
  animGroup.add(stubRightB);
  stubRightBGeo.dispose();

  // Bent Protruding Iron Nails near Breach
  const nailSpecs = [
    ['crate_nail_1', [-fbRailW * 0.24, L.skidH + L.baseH * 0.70, L.baseD * 0.5 + 0.012 * S], [-fbRailW * 0.21, L.skidH + L.baseH * 0.73, L.baseD * 0.5 + 0.056 * S]],
    ['crate_nail_2', [fbRailW * 0.26, L.skidH + L.baseH * 0.64, L.baseD * 0.5 + 0.012 * S], [fbRailW * 0.29, L.skidH + L.baseH * 0.61, L.baseD * 0.5 + 0.052 * S]],
    ['crate_nail_3', [-(L.baseW * 0.5 + 0.012 * S), L.skidH + L.baseH * 0.54, lrRailD * 0.22], [-(L.baseW * 0.5 + 0.054 * S), L.skidH + L.baseH * 0.57, lrRailD * 0.19]]
  ];
  for (const [nName, pA, pB] of nailSpecs) {
    makeStrutBetween(nName, pA, pB, L.rNail, matIron, { parent: animGroup, embed: 0.010 * S, radialSeg: 6 });
  }

  // Front Top-Left Cargo Tracker Beacon (Focal Affordance & Night Indicator)
  const beaconBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.052 * S, 0.026 * S, 0.007 * S, 1, 2.8));
  const beaconBox = markNamedPart(makeMesh('crate_beacon_housing', beaconBoxGeo, matIron));
  beaconBox.position.set(L.baseW * 0.5 - 0.16 * S, L.lidHingeY - L.railH * 0.55, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(beaconBox);
  beaconBoxGeo.dispose();

  const beaconLensGeo = makeRoundedBox(0.054 * S, 0.020 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const beaconLens = makeMesh('crate_beacon_lens', beaconLensGeo, matGlow, false);
  beaconLens.position.set(L.baseW * 0.5 - 0.16 * S, L.lidHingeY - L.railH * 0.55, L.baseD * 0.5 + 0.038 * S);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // Rear Hinge Knuckles (bridging base to lid_pivot)
  const knuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.085 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`crate_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matIron);
    kn.position.set(sx * (L.baseW * 0.30), L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  // 4. Hinged Splintered Lid (Zeroed Rest Pose -> makeOffsetGroup)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const slatD = L.baseD * 0.30;
  const intactSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.024 * S, L.lidT, slatD, 0.008 * S, 2, L.smoothness));
  const lidSlatBack = markNamedPart(makeMesh('lid_slat_back', intactSlatGeo, matWood));
  lidSlatBack.position.set(0, L.lidT * 0.5, L.baseD * 0.17);
  lidOffset.add(lidSlatBack);

  const lidSlatMid = markNamedPart(makeMesh('lid_slat_mid', intactSlatGeo, matWood));
  lidSlatMid.position.set(0, L.lidT * 0.5, L.baseD * 0.50);
  lidSlatMid.rotation.y = (rand() - 0.5) * 0.03;
  lidOffset.add(lidSlatMid);
  intactSlatGeo.dispose();

  // Front Lid Slat: Snapped & Splintered Left/Right Halves
  const lidFrontLGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.baseW * 0.51, -slatD * 0.48], [0.06 * S, -slatD * 0.48],
    [0.14 * S, -slatD * 0.14], [0.03 * S, slatD * 0.16],
    [0.10 * S, slatD * 0.48], [-L.baseW * 0.51, slatD * 0.48]
  ], L.lidT, 0.006 * S, { axis: 'y', bevelSegments: 1 }));
  const lidFrontL = markNamedPart(makeMesh('lid_slat_front_l', lidFrontLGeo, matSplinter));
  lidFrontL.position.set(0, L.lidT * 0.5 + 0.006 * S, L.baseD * 0.83);
  lidFrontL.rotation.set(0.04, 0.03, 0.04);
  lidOffset.add(lidFrontL);
  lidFrontLGeo.dispose();

  const lidFrontRGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.24 * S, -slatD * 0.48], [L.baseW * 0.51, -slatD * 0.48],
    [L.baseW * 0.51, slatD * 0.48], [0.28 * S, slatD * 0.48],
    [0.19 * S, slatD * 0.10], [0.30 * S, -slatD * 0.18]
  ], L.lidT, 0.006 * S, { axis: 'y', bevelSegments: 1 }));
  const lidFrontR = markNamedPart(makeMesh('lid_slat_front_r', lidFrontRGeo, matSplinter));
  lidFrontR.position.set(0, L.lidT * 0.5 + 0.004 * S, L.baseD * 0.83);
  lidFrontR.rotation.set(-0.03, -0.04, -0.05);
  lidOffset.add(lidFrontR);
  lidFrontRGeo.dispose();

  // Underside Batten Cleats + Top Iron Hinge Straps + Bent Front Clasp
  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.028 * S, L.baseD * 0.86, 0.006 * S, 1, 2.8));
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, L.baseD * 0.62, 0.004 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const batten = makeMesh(`lid_batten_${sx > 0 ? 'l' : 'r'}`, battenGeo, matWoodDark);
    batten.position.set(sx * (L.baseW * 0.30), -0.010 * S, L.baseD * 0.48);
    lidOffset.add(batten);

    const strap = makeMesh(`lid_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
    strap.position.set(sx * (L.baseW * 0.30), L.lidT + 0.007 * S, L.baseD * 0.32);
    lidOffset.add(strap);
  }
  battenGeo.dispose();
  strapGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.095 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const clasp = markNamedPart(makeMesh('lid_front_clasp', claspGeo, matBrass));
  clasp.position.set(-0.04 * S, -0.018 * S, L.baseD + 0.020 * S);
  clasp.rotation.x = -0.18;
  lidOffset.add(clasp);
  claspGeo.dispose();

  // 5. Optional Debris Cluster & Interior Salvage Loot (Structure Knob)
  if (hasDebrisAndLoot) {
    // Interior Salvaged Supply Canister (watertight lathe + glowing status ring)
    const canH = L.baseH * 0.56;
    const canGeo = makeLatheProfile([
      [0, 0],
      [L.rCanister * 0.88, 0],
      [L.rCanister, 0.025 * S],
      [L.rCanister, canH - 0.035 * S],
      [L.rCanister * 0.78, canH - 0.010 * S],
      [L.rCanister * 0.78, canH],
      [0, canH]
    ], 16);
    const canister = markNamedPart(makeMesh('crate_inner_canister', canGeo, matCanister));
    canister.position.set(-L.baseW * 0.14, L.innerFloorY, 0.02 * S);
    animGroup.add(canister);
    canGeo.dispose();

    const canRingGeo = new THREE.TorusGeometry(L.rCanister + 0.006 * S, 0.012 * S, 8, 16);
    canRingGeo.rotateX(Math.PI * 0.5);
    const canRing = makeMesh('crate_canister_glow_ring', canRingGeo, matGlow, false);
    canRing.position.set(-L.baseW * 0.14, L.innerFloorY + canH * 0.64, 0.02 * S);
    animGroup.add(canRing);
    canRingGeo.dispose();

    const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.22 * S, 0.012 * S, 1, 2.6));
    const innerCrate = makeMesh('crate_inner_supply_box', wedgeGeo, matWoodDark);
    innerCrate.position.set(L.baseW * 0.18, L.innerFloorY + 0.07 * S, -0.04 * S);
    innerCrate.rotation.y = 0.22;
    animGroup.add(innerCrate);
    wedgeGeo.dispose();

    // Floor-Resting Splintered Planks (strictly outside crate footprint, y >= 0)
    const shardThick = 0.022 * S;
    const shardGeoA = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.22 * S, -0.042 * S], [0.16 * S, -0.042 * S], [0.24 * S, -0.008 * S],
      [0.14 * S, 0.018 * S], [0.20 * S, 0.042 * S], [-0.22 * S, 0.042 * S]
    ], shardThick, 0.004 * S, { axis: 'y', bevelSegments: 1 }));
    const shardFront = markNamedPart(makeMesh('debris_plank_front', shardGeoA, matSplinter));
    shardFront.position.set(0.14 * S, shardThick * 0.5, L.baseD * 0.5 + 0.16 * S);
    shardFront.rotation.y = 0.38;
    animGroup.add(shardFront);

    const shardSide = markNamedPart(makeMesh('debris_plank_side', shardGeoA, matWood));
    shardSide.position.set(-(L.baseW * 0.5 + 0.16 * S), shardThick * 0.5, 0.12 * S);
    shardSide.rotation.y = 1.24;
    animGroup.add(shardSide);
    shardGeoA.dispose();

    // Leaning Broken Plank propped cleanly against front-right corner (lifted so bottom >= 0)
    const leanLen = 0.44 * S;
    const leanTilt = 0.46;
    const leanGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.045 * S, 0], [0.045 * S, 0], [0.045 * S, leanLen * 0.78],
      [0.012 * S, leanLen], [-0.022 * S, leanLen * 0.84], [-0.045 * S, leanLen * 0.92]
    ], shardThick, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
    const leanPlank = markNamedPart(makeMesh('debris_plank_leaning', leanGeo, matSplinter));
    leanPlank.position.set(
      -(L.baseW * 0.5 + 0.14 * S),
      shardThick * 0.5 * Math.sin(leanTilt) + 0.004 * S,
      L.baseD * 0.5 + 0.04 * S
    );
    leanPlank.rotation.set(-0.18, 0.55, -leanTilt);
    animGroup.add(leanPlank);
    leanGeo.dispose();

    // Small Wood Chips on Floor
    const chipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.014 * S, 0.032 * S, 0.003 * S, 1, 2.4));
    const chipCoords = [
      [-0.18 * S, L.baseD * 0.5 + 0.14 * S, -0.52],
      [0.34 * S, L.baseD * 0.5 + 0.11 * S, 0.85],
      [-(L.baseW * 0.5 + 0.11 * S), -0.18 * S, -1.12]
    ];
    for (const [idx, [cx, cz, ry]] of chipCoords.entries()) {
      const chip = makeMesh(`debris_chip_${idx + 1}`, chipGeo, matSplinter);
      chip.position.set(cx, 0.007 * S, cz);
      chip.rotation.y = ry;
      animGroup.add(chip);
    }
    chipGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidT + 0.012 * S, L.baseD * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(baseMesh, {
    name: 'col_crate_body',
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