// Asset: clay_pipe_prop | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Terracotta kiln-fired clay drainage pipe stack on timber sleeper skids with iron straps & optional workshop lantern.

export const meta = {
  id: 'clay_pipe_prop',
  name: 'Clay Pipe Prop',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'stackable_prop', 'modular_conduit', 'customizable_colorway'],
  sceneTags: ['clay', 'pipe', 'terracotta', 'ceramic', 'crafting', 'kiln', 'conduit', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    pipe_port_front: 'Front bell-mouth bore opening for connecting modular clay pipe runs',
    pipe_port_rear: 'Rear spigot bore opening for chaining pipe segments',
    top_stack: 'Top crest of the pipe stack for placing small tools, lanterns, or crates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_kiln',
      options: ['terracotta_kiln', 'glazed_ochre', 'aged_slate_clay']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pipeLength: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.80,
      max: 1.55,
      step: 0.05
    },
    stackTier: {
      type: 'select',
      group: 'structure',
      default: 'pyramid_3',
      options: ['single_cradled', 'pyramid_3', 'yard_6']
    },
    hasKilnLantern: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Terracotta Pyramid Stack',
      values: { colorway: 'terracotta_kiln', accentColor: '', pipeLength: 1.15, stackTier: 'pyramid_3', hasKilnLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Cradled Pipe',
      values: { colorway: 'aged_slate_clay', accentColor: '', pipeLength: 0.80, stackTier: 'single_cradled', hasKilnLantern: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Kiln Yard Stack',
      values: { colorway: 'glazed_ochre', accentColor: '', pipeLength: 1.50, stackTier: 'yard_6', hasKilnLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Kiln Watch Stack',
      values: { colorway: 'terracotta_kiln', accentColor: '#FF9E2C', pipeLength: 1.20, stackTier: 'pyramid_3', hasKilnLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Glazed Conduit',
      values: { colorway: 'glazed_ochre', accentColor: '#00E5FF', pipeLength: 1.35, stackTier: 'single_cradled', hasKilnLantern: true, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'terracotta_kiln_furnace',
    'wooden_supply_crate',
    'clay_brick_pallet',
    'pottery_water_amphora'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_kiln', 'glazed_ochre', 'aged_slate_clay'], 'terracotta_kiln');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pipeLength = clamp(options.pipeLength, 0.80, 1.55, 1.15);
  const stackTier = pick(options.stackTier, ['single_cradled', 'pyramid_3', 'yard_6'], 'pyramid_3');
  const hasKilnLantern = options.hasKilnLantern !== undefined ? Boolean(options.hasKilnLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pipeLength, stackTier, hasKilnLantern, nightMode, scale: scaleVal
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
    terracotta_kiln: {
      clay: '#B85D3B',
      glaze: '#8E3F24',
      wood: '#8A5D36',
      iron: '#3E4550',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    glazed_ochre: {
      clay: '#C8894B',
      glaze: '#9A632C',
      wood: '#754C29',
      iron: '#3A404A',
      brass: '#E2B454',
      glow: '#FFAA33'
    },
    aged_slate_clay: {
      clay: '#7E7872',
      glaze: '#5E5852',
      wood: '#6B4C35',
      iron: '#323842',
      brass: '#B8965A',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_kiln;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const pipeLen = pipeLength * S;
  const halfLen = pipeLen * 0.5;
  const rOuter = 0.145 * S;
  const wallThick = 0.024 * S;
  const rInner = rOuter - wallThick;
  const rBell = 0.170 * S;
  const rBellInner = rOuter + 0.004 * S;
  const bellLen = Math.min(0.18 * S, pipeLen * 0.22);
  const wallChamfer = 0.008 * S;

  const skidH = 0.068 * S;
  const skidD = 0.112 * S;
  const skidZ = pipeLen * 0.28;
  const battenH = 0.042 * S;
  const battenD = 0.072 * S;
  const dxPipe = rBell * 2 + 0.012 * S;

  const rowCounts = stackTier === 'single_cradled' ? [1] : (stackTier === 'pyramid_3' ? [2, 1] : [3, 2, 1]);
  const bottomCount = rowCounts[0];
  const baseSpanW = (bottomCount - 1) * dxPipe + rBell * 2 + 0.20 * S;
  const skidW = Math.max(baseSpanW, 0.56 * S);
  const yRow0 = skidH - 0.006 * S + rOuter;
  const rowStepY = rOuter * 2 + battenH - 0.010 * S;
  const topRowIdx = rowCounts.length - 1;
  const topPipeY = yRow0 + topRowIdx * rowStepY;
  const lanternX = skidW * 0.5 + 0.095 * S;
  const lanternBaseY = skidH + 0.012 * S;
  const rLantern = 0.062 * S;

  const L = strictLayout({
    S, pipeLen, halfLen, rOuter, wallThick, rInner, rBell, rBellInner, bellLen, wallChamfer,
    skidH, skidD, skidZ, skidW, battenH, battenD, dxPipe, yRow0, rowStepY, topPipeY,
    lanternX, lanternBaseY, rLantern
  });

  const matClay = makeMat('mat_clay_body', 'primary_surface', {
    color: pal.clay,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    normalScale: 0.35,
    weathering: roleProfile.weatheringPreset
  });
  const matGlaze = makeMat('mat_clay_glaze', 'secondary_trim', {
    color: pal.glaze,
    roughness: 0.44,
    metalness: 0.04,
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_skid_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    normalScale: 0.42
  });
  const matIron = makeMat('mat_strap_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_kiln;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_clay_body) matByName.mat_clay_body.color.set(p.clay);
    if (matByName.mat_clay_glaze) matByName.mat_clay_glaze.color.set(p.glaze);
    if (matByName.mat_skid_wood) matByName.mat_skid_wood.color.set(p.wood);
    if (matByName.mat_strap_iron) matByName.mat_strap_iron.color.set(p.iron);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.65);
    }
  });

  // 1. Primary Timber Sleeper Skids & End Foot Pads
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.012 * S, { segments: 2, smoothness: 2.35 });
  const frontSkid = markNamedPart(makeMesh('skid_front', skidGeo, matWood));
  frontSkid.position.set(0, L.skidH * 0.5, L.skidZ);
  animGroup.add(frontSkid);

  const rearSkid = markNamedPart(makeMesh('skid_rear', skidGeo, matWood));
  rearSkid.position.set(0, L.skidH * 0.5, -L.skidZ);
  animGroup.add(rearSkid);
  skidGeo.dispose();

  const runnerLen = L.skidZ * 2 + L.skidD * 0.72;
  const runnerGeo = makeRoundedBox(0.068 * S, L.skidH * 0.56, runnerLen, 0.008 * S, { segments: 1, smoothness: 2.4 });
  for (const [ri, sx] of [-1, 1].entries()) {
    const runner = makeMesh(`skid_runner_${ri === 0 ? 'r' : 'l'}`, runnerGeo, matWood);
    runner.position.set(sx * (L.skidW * 0.5 - 0.055 * S), L.skidH * 0.28, 0);
    animGroup.add(runner);
  }
  runnerGeo.dispose();

  // Kiln Maker Stamp Decal on front sleeper skid
  const matKilnDecal = makeCanvasDecal('mat_kiln_stamp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2B18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E3C6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KILN #04 · CLAY', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.45, metalness: 0.12 });
  mountSurfaceDecal('skid_kiln_stamp', frontSkid, matKilnDecal, [Math.min(0.26 * S, L.skidW * 0.45), L.skidH * 0.72], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Sculpted Hollow Watertight Clay Pipe Geometry (Bell-and-Spigot)
  const pipeProfile = [
    [L.rInner, -L.halfLen],
    [L.rOuter - L.wallChamfer, -L.halfLen],
    [L.rOuter, -L.halfLen + L.wallChamfer],
    [L.rOuter, -L.halfLen + 0.075 * S],
    [L.rOuter + 0.006 * S, -L.halfLen + 0.102 * S],
    [L.rOuter, -L.halfLen + 0.128 * S],
    [L.rOuter, L.halfLen - L.bellLen - 0.045 * S],
    [L.rBell, L.halfLen - L.bellLen],
    [L.rBell + 0.007 * S, L.halfLen - L.bellLen * 0.52],
    [L.rBell, L.halfLen - L.wallChamfer],
    [L.rBell - L.wallChamfer, L.halfLen],
    [L.rBellInner + L.wallChamfer, L.halfLen],
    [L.rBellInner, L.halfLen - L.wallChamfer],
    [L.rBellInner, L.halfLen - L.bellLen * 0.72],
    [L.rInner, L.halfLen - L.bellLen * 0.92],
    [L.rInner, -L.halfLen + L.wallChamfer],
    [L.rInner, -L.halfLen]
  ];
  const pipeGeo = makeLatheProfile(pipeProfile, lodSeg(22, 14), null, 34);
  const collarRingGeo = new THREE.TorusGeometry(L.rBell + 0.003 * S, 0.011 * S, 8, lodSeg(20, 14));
  const spigotBandGeo = new THREE.TorusGeometry(L.rOuter + 0.003 * S, 0.008 * S, 8, lodSeg(18, 12));

  const wedgeGeo = makeBeveledExtrude(
    [[-0.045 * S, 0], [0.045 * S, 0], [0.045 * S, 0.056 * S], [-0.012 * S, 0.022 * S]],
    L.skidD * 0.74, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  );

  let pipeIdx = 0;
  for (let row = 0; row < rowCounts.length; row++) {
    const count = rowCounts[row];
    const rowY = L.yRow0 + row * L.rowStepY;

    // Dunnage timber battens between tiers
    if (row > 0) {
      const prevCount = rowCounts[row - 1];
      const battenW = (prevCount - 1) * L.dxPipe + L.rOuter * 1.95;
      const battenY = rowY - L.rOuter - L.battenH * 0.5 + 0.005 * S;
      const battenGeo = makeRoundedBox(battenW, L.battenH, L.battenD, 0.007 * S, { segments: 1, smoothness: 2.3 });
      for (const sz of [-1, 1]) {
        const batten = markNamedPart(makeMesh(`dunnage_tier_${row}_${sz > 0 ? 'f' : 'b'}`, battenGeo, matWood));
        batten.position.set(0, battenY, sz * L.skidZ);
        animGroup.add(batten);
      }
      battenGeo.dispose();
    }

    // Place clay pipes in this row
    for (let i = 0; i < count; i++) {
      pipeIdx++;
      const px = (i - (count - 1) * 0.5) * L.dxPipe;
      const flipBell = (row % 2 === 1);
      const microRoll = (rand() - 0.5) * 0.04;

      const pipeMesh = markNamedPart(makeMesh(`clay_pipe_${pipeIdx}`, pipeGeo, matClay));
      pipeMesh.position.set(px, rowY, 0);
      pipeMesh.rotation.set(flipBell ? -Math.PI * 0.5 : Math.PI * 0.5, 0, microRoll);
      animGroup.add(pipeMesh);

      const collar = makeMesh(`clay_pipe_collar_${pipeIdx}`, collarRingGeo, matGlaze);
      collar.position.set(px, rowY, (flipBell ? -1 : 1) * (L.halfLen - L.bellLen * 0.52));
      animGroup.add(collar);

      const spigotBand = makeMesh(`clay_pipe_spigot_band_${pipeIdx}`, spigotBandGeo, matGlaze);
      spigotBand.position.set(px, rowY, (flipBell ? 1 : -1) * (L.halfLen - 0.102 * S));
      animGroup.add(spigotBand);
    }

    // Wooden wedge chocks locking the outermost pipes of each row
    const outerX = ((count - 1) * 0.5) * L.dxPipe + L.rOuter + 0.018 * S;
    const chockBaseY = row === 0 ? L.skidH - 0.004 * S : (rowY - L.rOuter + 0.002 * S);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const chock = makeMesh(`chock_r${row}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, wedgeGeo, matWood);
        chock.position.set(sx * outerX, chockBaseY, sz * L.skidZ);
        if (sx < 0) chock.rotation.y = Math.PI;
        animGroup.add(chock);
      }
    }
  }
  pipeGeo.dispose();
  collarRingGeo.dispose();
  spigotBandGeo.dispose();
  wedgeGeo.dispose();

  // 3. Forged Iron Binding Straps, Anchor Plates & 1.5x Rivets
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.052 * S, 0.006 * S, { segments: 1, smoothness: 2.8 }));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.022 * S, 0.044 * S, 0.005 * S, { segments: 1, smoothness: 2.8 }));

  const strapAnchorX = L.skidW * 0.5 - 0.022 * S;
  const botOuterX = ((bottomCount - 1) * 0.5) * L.dxPipe + L.rOuter + 0.008 * S;
  const topCrownY = L.topPipeY + L.rOuter + 0.008 * S;

  for (const [si, sz] of [-1, 1].entries()) {
    const zPos = sz * L.skidZ;
    const strapPts = [
      [-strapAnchorX, L.skidH * 0.55, zPos],
      [-botOuterX - 0.015 * S, L.yRow0, zPos],
      [-botOuterX * 0.62, (L.yRow0 + topCrownY) * 0.55, zPos],
      [0, topCrownY, zPos],
      [botOuterX * 0.62, (L.yRow0 + topCrownY) * 0.55, zPos],
      [botOuterX + 0.015 * S, L.yRow0, zPos],
      [strapAnchorX, L.skidH * 0.55, zPos]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.016 * S, lodSeg(24, 14), 6, {
      profile: 'strap', aspect: 0.28, normalHint: [0, 0, 1]
    });
    const strapMesh = markNamedPart(makeMesh(`iron_strap_${si === 0 ? 'rear' : 'front'}`, strapGeo, matIron));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const buckle = makeMesh(`strap_buckle_${si === 0 ? 'rear' : 'front'}`, buckleGeo, matBrass);
    buckle.position.set(0, topCrownY + 0.006 * S, zPos);
    animGroup.add(buckle);

    for (const sx of [-1, 1]) {
      const clampMesh = makeMesh(`strap_clamp_${si}_${sx > 0 ? 'l' : 'r'}`, clampGeo, matIron);
      clampMesh.position.set(sx * (L.skidW * 0.5 + 0.006 * S), L.skidH * 0.52, zPos);
      animGroup.add(clampMesh);

      const rivet = makeMesh(`strap_rivet_${si}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.skidW * 0.5 + 0.022 * S), L.skidH * 0.56, zPos);
      animGroup.add(rivet);
    }
  }
  clampGeo.dispose();
  rivetGeo.dispose();
  buckleGeo.dispose();

  // 4. Optional Asymmetric Kiln Workshop Lantern (Night Mode & Focal Affordance)
  if (hasKilnLantern) {
    const shelfGeo = makeRoundedBox(0.18 * S, 0.026 * S, 0.16 * S, 0.006 * S, { segments: 1, smoothness: 2.4 });
    const shelf = markNamedPart(makeMesh('lantern_shelf', shelfGeo, matWood));
    shelf.position.set(L.lanternX - 0.015 * S, L.skidH, L.skidZ);
    animGroup.add(shelf);
    shelfGeo.dispose();

    const brace = makeStrutBetween(
      'lantern_shelf_brace',
      [L.skidW * 0.5 - 0.01 * S, L.skidH * 0.28, L.skidZ],
      [L.lanternX + 0.03 * S, L.skidH - 0.008 * S, L.skidZ],
      0.012 * S,
      matIron,
      { embed: 0.012 * S, parent: animGroup }
    );
    brace.castShadow = true;

    const baseProfile = [
      [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 1.12, 0.022 * S],
      [L.rLantern * 0.92, 0.048 * S], [L.rLantern * 0.78, 0.058 * S], [0, 0.058 * S]
    ];
    const lanternBaseGeo = makeLatheProfile(baseProfile, lodSeg(16, 12), null, 36);
    const lanternBase = markNamedPart(makeMesh('kiln_lantern_base', lanternBaseGeo, matBrass));
    lanternBase.position.set(L.lanternX, L.lanternBaseY, L.skidZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const globeH = 0.115 * S;
    const globeY = L.lanternBaseY + 0.054 * S;
    const globeProfile = [
      [0, 0], [L.rLantern * 0.72, 0], [L.rLantern * 0.88, globeH * 0.45],
      [L.rLantern * 0.76, globeH], [0, globeH]
    ];
    const globeGeo = makeLatheProfile(globeProfile, lodSeg(16, 12), null, 45);
    const globeMesh = markNamedPart(makeMesh('kiln_lantern_glass', globeGeo, matGlass, false));
    globeMesh.position.set(L.lanternX, globeY, L.skidZ);
    animGroup.add(globeMesh);
    globeGeo.dispose();

    const coreGeo = new THREE.OctahedronGeometry(L.rLantern * 0.36, 1);
    const coreMesh = markNamedPart(makeMesh('kiln_lantern_core', coreGeo, matGlow, false));
    coreMesh.position.set(L.lanternX, globeY + globeH * 0.46, L.skidZ);
    coreMesh.scale.set(0.85, 1.35, 0.85);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const hoodProfile = [
      [0, 0], [L.rLantern * 1.05, 0], [L.rLantern * 1.02, 0.014 * S],
      [L.rLantern * 0.58, 0.052 * S], [L.rLantern * 0.28, 0.072 * S], [0, 0.076 * S]
    ];
    const hoodGeo = makeLatheProfile(hoodProfile, lodSeg(16, 12), null, 34);
    const hoodMesh = markNamedPart(makeMesh('kiln_lantern_hood', hoodGeo, matIron));
    hoodMesh.position.set(L.lanternX, globeY + globeH - 0.004 * S, L.skidZ);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    for (let gi = 0; gi < 3; gi++) {
      const ang = (gi / 3) * Math.PI * 2 + 0.4;
      const gx = L.lanternX + Math.cos(ang) * L.rLantern * 0.94;
      const gz = L.skidZ + Math.sin(ang) * L.rLantern * 0.94;
      makeStrutBetween(
        `lantern_guard_${gi + 1}`,
        [gx, L.lanternBaseY + 0.044 * S, gz],
        [gx, globeY + globeH + 0.008 * S, gz],
        0.005 * S,
        matIron,
        { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const bailPts = [
      [L.lanternX - L.rLantern * 0.56, globeY + globeH + 0.036 * S, L.skidZ],
      [L.lanternX - L.rLantern * 0.44, globeY + globeH + 0.112 * S, L.skidZ],
      [L.lanternX, globeY + globeH + 0.132 * S, L.skidZ],
      [L.lanternX + L.rLantern * 0.44, globeY + globeH + 0.112 * S, L.skidZ],
      [L.lanternX + L.rLantern * 0.56, globeY + globeH + 0.036 * S, L.skidZ]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.006 * S, 12, 6, { profile: 'round' });
    const bailMesh = makeMesh('kiln_lantern_bail', bailGeo, matBrass);
    animGroup.add(bailMesh);
    bailGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Collider
  addSocket('pipe_port_front', animGroup, [0, L.topPipeY, L.halfLen], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('pipe_port_rear', animGroup, [0, L.topPipeY, -L.halfLen], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.topPipeY + L.rOuter, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_clay_pipe_prop',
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