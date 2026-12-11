// Asset: glassblower_annealing_oven | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan glassblowing annealing kiln (lehr) with recessed glowing firebrick chamber, hinged peephole door, analog pyrometer & flue damper.

export const meta = {
  id: 'glassblower_annealing_oven',
  name: 'Glassblower Annealing Oven',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['crafting', 'glassblowing', 'kiln', 'oven', 'workshop', 'artisan', 'furnace'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Refractory kiln shelf inside the annealing chamber for hot glass pieces or crucibles',
    top_stack: 'Insulated upper crown deck to the right of the chimney flue for tools or cooling trays',
    flue_exhaust: 'Top chimney flue outlet for rising heat shimmer or exhaust smoke VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_terracotta',
      options: ['artisan_terracotta', 'workshop_slate', 'brass_foundry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ovenWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.72,
      max: 1.12,
      step: 0.05
    },
    hasGlassware: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Terracotta Kiln',
      values: { colorway: 'artisan_terracotta', accentColor: '', ovenWidth: 0.88, hasGlassware: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cold Slate Kiln',
      values: { colorway: 'workshop_slate', accentColor: '', ovenWidth: 0.72, hasGlassware: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Brass Foundry Lehr',
      values: { colorway: 'brass_foundry', accentColor: '', ovenWidth: 1.12, hasGlassware: true, openAmount: 0.65, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Active Annealing Cycle',
      values: { colorway: 'workshop_slate', accentColor: '#FF7A1A', ovenWidth: 0.92, hasGlassware: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Brass Lehr',
      values: { colorway: 'brass_foundry', accentColor: '#00E5FF', ovenWidth: 1.02, hasGlassware: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'glassblower_marver_table',
    'glassblowing_glory_hole_furnace',
    'artisan_blowpipe_rack',
    'molten_glass_crucible_pot'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_terracotta', 'workshop_slate', 'brass_foundry'], 'artisan_terracotta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ovenWidth = clamp(options.ovenWidth, 0.72, 1.12, 0.88);
  const hasGlassware = options.hasGlassware !== undefined ? Boolean(options.hasGlassware) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, ovenWidth, hasGlassware, openAmount, nightMode, scale: scaleVal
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
    artisan_terracotta: { shell: '#A84B31', iron: '#383E47', brass: '#D4A24C', brick: '#C79B74', wood: '#8B5A32', glass: '#7FD4E8', glow: '#FF8624' },
    workshop_slate:     { shell: '#4E5B6B', iron: '#2D333B', brass: '#C8A45D', brick: '#BDA084', wood: '#704728', glass: '#8ED6F5', glow: '#FF7A1A' },
    brass_foundry:      { shell: '#3C5954', iron: '#30343A', brass: '#DFB054', brick: '#CFA67E', wood: '#6A4024', glass: '#A2E3D4', glow: '#FFA229' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_terracotta;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const chamberW = ovenWidth * S;
  const chamberH = 0.66 * S;
  const chamberD = 0.72 * S;
  const wallThick = 0.088 * S;
  const cavityDepth = chamberD - 0.11 * S;
  const innerW = chamberW - wallThick * 2;
  const innerH = chamberH - wallThick * 2;
  const legH = 0.56 * S;
  const footH = 0.032 * S;
  const shelfY = footH + 0.16 * S;
  const chamberBotY = footH + legH;
  const chamberCenterY = chamberBotY + chamberH * 0.5;
  const chamberTopY = chamberBotY + chamberH;
  const crownH = 0.072 * S;
  const crownTopY = chamberTopY + crownH;
  const chamberFrontZ = chamberD * 0.5;
  const chamberRearZ = -chamberD * 0.5;
  const doorW = chamberW - 0.09 * S;
  const doorH = chamberH - 0.12 * S;
  const doorThick = 0.068 * S;
  const doorHingeX = -doorW * 0.5;
  const doorHingeZ = chamberFrontZ + 0.010 * S;
  const shelfTopY = chamberBotY + wallThick + 0.056 * S;
  const flueX = -chamberW * 0.24;
  const flueZ = -chamberD * 0.16;
  const flueH = 0.34 * S;
  const flueTopY = crownTopY + flueH;
  const flueDamperY = crownTopY + 0.15 * S;
  const rFlue = 0.068 * S;
  const ctrlBoxX = chamberW * 0.5 + 0.072 * S;
  const ctrlBoxY = chamberCenterY - 0.02 * S;
  const ctrlBoxZ = 0.08 * S;

  const L = strictLayout({
    S, chamberW, chamberH, chamberD, wallThick, cavityDepth, innerW, innerH,
    legH, footH, shelfY, chamberBotY, chamberCenterY, chamberTopY, crownH, crownTopY,
    chamberFrontZ, chamberRearZ, doorW, doorH, doorThick, doorHingeX, doorHingeZ,
    shelfTopY, flueX, flueZ, flueH, flueTopY, flueDamperY, rFlue,
    ctrlBoxX, ctrlBoxY, ctrlBoxZ, hasGlassware
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matShell = makeMat('mat_oven_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matIron = makeMat('mat_oven_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_oven_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrick = makeMat('mat_oven_brick', 'stone_mineral', {
    color: pal.brick, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matWood = makeMat('mat_oven_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matGlass = makeMat('mat_oven_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_oven_glow', 'emissive_core', {
    color: glowHex, roughness: 0.20, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.55,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_terracotta;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_oven_shell) matByName.mat_oven_shell.color.set(p.shell);
    if (matByName.mat_oven_iron) matByName.mat_oven_iron.color.set(p.iron);
    if (matByName.mat_oven_brass) matByName.mat_oven_brass.color.set(p.brass);
    if (matByName.mat_oven_brick) matByName.mat_oven_brick.color.set(p.brick);
    if (matByName.mat_oven_wood) matByName.mat_oven_wood.color.set(p.wood);
    if (matByName.mat_oven_glass) matByName.mat_oven_glass.color.set(p.glass);
    if (matByName.mat_oven_glow) {
      matByName.mat_oven_glow.color.set(gHex);
      setDayEmissive(matByName.mat_oven_glow, gHex, 0.55);
      setNightEmissive(matByName.mat_oven_glow, gHex, 1.55);
    }
  });

  const standGroup = [];
  const legInsetX = L.chamberW * 0.5 - 0.068 * S;
  const legInsetZ = L.chamberD * 0.5 - 0.068 * S;
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.legH + 0.02 * S, 0.064 * S, 0.011 * S, 2, 2.5, 1.12));
  const footGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.052 * S, L.footH * 0.55], [0.038 * S, L.footH], [0, L.footH]
  ], 12);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const lx = sx * legInsetX;
      const lz = sz * legInsetZ;
      const foot = makeMesh(`oven_foot_${tag}`, footGeo, matIron);
      foot.position.set(lx, 0, lz);
      animGroup.add(foot);
      standGroup.push(foot);

      const leg = makeMesh(`oven_leg_${tag}`, legGeo, matIron);
      leg.position.set(lx, L.footH + L.legH * 0.5, lz);
      animGroup.add(leg);
      standGroup.push(leg);
    }
  }
  legGeo.dispose();
  footGeo.dispose();

  const lowerShelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chamberW - 0.08 * S, 0.034 * S, L.chamberD - 0.08 * S, 0.009 * S, 2, 2.6));
  const lowerShelf = markNamedPart(makeMesh('oven_lower_shelf', lowerShelfGeo, matIron));
  lowerShelf.position.set(0, L.shelfY, 0);
  animGroup.add(lowerShelf);
  standGroup.push(lowerShelf);
  lowerShelfGeo.dispose();

  for (const sx of [-1, 1]) {
    const brace = makeStrutBetween(
      `oven_leg_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * legInsetX, L.shelfY + 0.02 * S, -legInsetZ],
      [sx * legInsetX, L.chamberBotY - 0.03 * S, legInsetZ * 0.25],
      0.014 * S, matIron, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
    standGroup.push(brace);
  }
  makeStrutBetween(
    'oven_rear_crossbar',
    [-legInsetX, L.shelfY + 0.18 * S, -legInsetZ],
    [legInsetX, L.shelfY + 0.18 * S, -legInsetZ],
    0.015 * S, matIron, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
  );

  const brickGeo = makeRoundedBox(0.16 * S, 0.062 * S, 0.095 * S, 0.008 * S, 1, 2.4);
  for (const [bi, bx, by, bz, ry] of [
    [1, -0.15, 0.048, -0.04, 0.06],
    [2, 0.04, 0.048, -0.02, -0.05],
    [3, -0.06, 0.111, -0.03, 0.12]
  ]) {
    const spareBrick = makeMesh(`oven_spare_brick_${bi}`, brickGeo, matBrick);
    spareBrick.position.set(bx * S, L.shelfY + by * S, bz * S);
    spareBrick.rotation.y = ry + (rand() - 0.5) * 0.06;
    animGroup.add(spareBrick);
  }
  brickGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chamberW + 0.036 * S, 0.048 * S, L.chamberD + 0.036 * S, 0.012 * S, 2, 2.6));
  const plinth = markNamedPart(makeMesh('oven_hearth_plinth', plinthGeo, matIron));
  plinth.position.set(0, L.chamberBotY + 0.012 * S, 0);
  animGroup.add(plinth);
  standGroup.push(plinth);
  plinthGeo.dispose();

  const chamberGeo = makeRecessedPanel(L.chamberW, L.chamberH, L.chamberD, L.wallThick, L.cavityDepth, 0.022 * S, { upAxis: '+z' });
  const chamberMesh = markNamedPart(makeMesh('oven_chamber_body', chamberGeo, matShell));
  chamberMesh.position.set(0, L.chamberCenterY, 0);
  animGroup.add(chamberMesh);
  standGroup.push(chamberMesh);
  chamberGeo.dispose();

  const linerThick = 0.018 * S;
  const backLinerGeo = makeRoundedBox(L.innerW - 0.012 * S, L.innerH - 0.012 * S, linerThick, 0.005 * S, 1, 2.4);
  const backLiner = makeMesh('oven_firebrick_back', backLinerGeo, matBrick);
  backLiner.position.set(0, L.chamberCenterY, L.chamberFrontZ - L.cavityDepth + linerThick * 0.5 + 0.006 * S);
  animGroup.add(backLiner);
  backLinerGeo.dispose();

  const sideLinerGeo = makeRoundedBox(linerThick, L.innerH - 0.016 * S, L.cavityDepth - 0.04 * S, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const sideLiner = makeMesh(`oven_firebrick_side_${sx > 0 ? 'l' : 'r'}`, sideLinerGeo, matBrick);
    sideLiner.position.set(sx * (L.innerW * 0.5 - linerThick * 0.5 - 0.006 * S), L.chamberCenterY, L.chamberFrontZ - L.cavityDepth * 0.5);
    animGroup.add(sideLiner);
  }
  sideLinerGeo.dispose();

  const kilnShelfGeo = makeRoundedBox(L.innerW - 0.068 * S, 0.024 * S, L.cavityDepth - 0.09 * S, 0.006 * S, 1, 2.5);
  const kilnShelf = markNamedPart(makeMesh('oven_annealing_shelf', kilnShelfGeo, matBrick));
  kilnShelf.position.set(0, L.shelfTopY - 0.012 * S, L.chamberFrontZ - L.cavityDepth * 0.52);
  animGroup.add(kilnShelf);
  kilnShelfGeo.dispose();

  const stiltGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.018 * S, 0.036 * S], [0, 0.036 * S]], 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stilt = makeMesh(`oven_shelf_stilt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stiltGeo, matBrick);
      stilt.position.set(sx * (L.innerW * 0.34), L.chamberBotY + L.wallThick - 0.004 * S, L.chamberFrontZ - L.cavityDepth * 0.52 + sz * (L.cavityDepth * 0.28));
      animGroup.add(stilt);
    }
  }
  stiltGeo.dispose();

  const rCoil = 0.011 * S;
  for (const sx of [-1, 1]) {
    const cx = sx * (L.innerW * 0.5 - linerThick - 0.022 * S);
    const coilPts = [
      [cx, L.chamberCenterY - L.innerH * 0.24, L.chamberFrontZ - L.cavityDepth + 0.05 * S],
      [cx, L.chamberCenterY - L.innerH * 0.24, L.chamberFrontZ - 0.08 * S],
      [cx, L.chamberCenterY, L.chamberFrontZ - 0.08 * S],
      [cx, L.chamberCenterY, L.chamberFrontZ - L.cavityDepth + 0.05 * S],
      [cx, L.chamberCenterY + L.innerH * 0.24, L.chamberFrontZ - L.cavityDepth + 0.05 * S],
      [cx, L.chamberCenterY + L.innerH * 0.24, L.chamberFrontZ - 0.08 * S]
    ];
    const coilGeo = makeTaperedTube(coilPts, rCoil, 24, 8, { profile: 'round' });
    const coil = makeMesh(`oven_heating_coil_${sx > 0 ? 'l' : 'r'}`, coilGeo, matGlow, false);
    animGroup.add(coil);
    coilGeo.dispose();
  }

  if (L.hasGlassware) {
    const vaseGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.056 * S, 0.02 * S], [0.082 * S, 0.095 * S],
      [0.068 * S, 0.165 * S], [0.036 * S, 0.205 * S], [0.048 * S, 0.235 * S],
      [0.040 * S, 0.238 * S], [0.026 * S, 0.20 * S], [0, 0.175 * S]
    ], 16);
    const vase = markNamedPart(makeMesh('oven_anneal_vase', vaseGeo, matGlass, false));
    vase.position.set(-L.innerW * 0.20, L.shelfTopY - 0.004 * S, L.chamberFrontZ - L.cavityDepth * 0.52);
    animGroup.add(vase);
    vaseGeo.dispose();

    const vaseCoreGeo = makeLatheProfile([
      [0, 0.02 * S], [0.046 * S, 0.085 * S], [0.036 * S, 0.145 * S], [0, 0.155 * S]
    ], 10);
    const vaseCore = makeMesh('oven_anneal_vase_core', vaseCoreGeo, matGlow, false);
    vaseCore.position.copy(vase.position);
    animGroup.add(vaseCore);
    vaseCoreGeo.dispose();

    const flaskGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.072 * S, 0.065 * S], [0.064 * S, 0.125 * S],
      [0.024 * S, 0.165 * S], [0.032 * S, 0.195 * S], [0, 0.195 * S]
    ], 14);
    const flask = makeMesh('oven_anneal_flask', flaskGeo, matGlass, false);
    flask.position.set(L.innerW * 0.20, L.shelfTopY - 0.004 * S, L.chamberFrontZ - L.cavityDepth * 0.44);
    animGroup.add(flask);
    flaskGeo.dispose();

    const gobletGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.012 * S, 0.016 * S], [0.011 * S, 0.078 * S],
      [0.056 * S, 0.112 * S], [0.062 * S, 0.168 * S], [0.054 * S, 0.170 * S],
      [0.044 * S, 0.118 * S], [0, 0.105 * S]
    ], 14);
    const goblet = makeMesh('oven_anneal_goblet', gobletGeo, matGlass, false);
    goblet.position.set(0.02 * S, L.shelfTopY - 0.004 * S, L.chamberFrontZ - L.cavityDepth * 0.68);
    animGroup.add(goblet);
    gobletGeo.dispose();
  }

  const cornerBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.chamberH + 0.018 * S, 0.056 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const band = makeMesh(`oven_corner_strap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBandGeo, matIron);
      band.position.set(sx * (L.chamberW * 0.5 - 0.014 * S), L.chamberCenterY, sz * (L.chamberD * 0.5 - 0.014 * S));
      animGroup.add(band);

      for (const ryFrac of [-0.36, 0, 0.36]) {
        const rv = makeMesh(`oven_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${Math.round((ryFrac + 1) * 10)}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.chamberW * 0.5 + 0.014 * S), L.chamberCenterY + L.chamberH * ryFrac, sz * (L.chamberD * 0.5 - 0.014 * S));
        animGroup.add(rv);
      }
    }
  }
  cornerBandGeo.dispose();
  rivetGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chamberW + 0.044 * S, L.crownH, L.chamberD + 0.044 * S, 0.014 * S, 2, smoothVal));
  const crownMesh = markNamedPart(makeMesh('oven_top_crown', crownGeo, matIron));
  crownMesh.position.set(0, L.chamberTopY + L.crownH * 0.5, 0);
  animGroup.add(crownMesh);
  standGroup.push(crownMesh);
  crownGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chamberW * 0.42, 0.018 * S, 0.046 * S, 0.005 * S, 1, 2.8));
  for (const [li, lzOff] of [[1, -0.14], [2, 0.0], [3, 0.14]]) {
    const louver = makeMesh(`oven_top_louver_${li}`, louverGeo, matShell);
    louver.position.set(L.chamberW * 0.16, L.crownTopY + 0.009 * S, lzOff * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const matNameplate = makeCanvasDecal('mat_oven_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2216';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2CF7E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ANNEAL LEHR · 515°C', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 80, roughness: 0.30, metalness: 0.36 });
  mountSurfaceDecal('oven_crown_nameplate', crownMesh, matNameplate, [0.34 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const flueCollarGeo = makeLatheProfile([
    [0, 0], [L.rFlue * 1.48, 0], [L.rFlue * 1.48, 0.036 * S],
    [L.rFlue * 1.15, 0.052 * S], [L.rFlue * 1.02, L.flueH - 0.05 * S],
    [L.rFlue * 1.16, L.flueH - 0.04 * S], [L.rFlue * 1.16, L.flueH - 0.015 * S],
    [0, L.flueH - 0.015 * S]
  ], 16);
  const flueMesh = markNamedPart(makeMesh('oven_chimney_flue', flueCollarGeo, matIron));
  flueMesh.position.set(L.flueX, L.crownTopY - 0.010 * S, L.flueZ);
  animGroup.add(flueMesh);
  flueCollarGeo.dispose();

  const flueCapGeo = makeLatheProfile([
    [0, 0], [L.rFlue * 1.55, 0], [L.rFlue * 1.38, 0.035 * S], [0.014 * S, 0.072 * S], [0, 0.076 * S]
  ], 14);
  const flueCap = makeMesh('oven_flue_cap', flueCapGeo, matBrass);
  flueCap.position.set(L.flueX, L.flueTopY + 0.028 * S, L.flueZ);
  animGroup.add(flueCap);
  flueCapGeo.dispose();

  for (let si = 0; si < 3; si++) {
    const ang = (si * Math.PI * 2) / 3 + 0.3;
    const sx = Math.cos(ang) * L.rFlue * 0.92;
    const sz = Math.sin(ang) * L.rFlue * 0.92;
    makeStrutBetween(
      `oven_flue_strut_${si + 1}`,
      [L.flueX + sx, L.flueTopY - 0.03 * S, L.flueZ + sz],
      [L.flueX + sx * 1.12, L.flueTopY + 0.036 * S, L.flueZ + sz * 1.12],
      0.008 * S, matIron, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );
  }

  const damperPivot = markNamedPart(mountPivotAtLocal('damper_pivot', animGroup, [L.flueX + L.rFlue + 0.012 * S, L.flueDamperY, L.flueZ], {
    role: 'flue_damper',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-45, 45] }
  }));
  const damperRodGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.075 * S], [0.022 * S, 0.088 * S], [0.022 * S, 0.115 * S], [0, 0.118 * S]], 10);
  const damperHandle = makeMesh('oven_damper_handle', damperRodGeo, matBrass);
  damperHandle.rotation.z = -Math.PI * 0.5;
  damperPivot.add(damperHandle);
  damperRodGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.chamberCenterY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.016 * S, 2, smoothVal));
  const doorSlab = markNamedPart(makeMesh('oven_door_slab', doorSlabGeo, matShell));
  doorSlab.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorSlab);
  doorSlabGeo.dispose();

  const doorPlugGeo = makeRoundedBox(L.innerW - 0.028 * S, L.innerH - 0.028 * S, 0.036 * S, 0.008 * S, 1, 2.4);
  const doorPlug = makeMesh('oven_door_brick_plug', doorPlugGeo, matBrick);
  doorPlug.position.set(L.doorW * 0.5, 0, -0.010 * S);
  doorOffset.add(doorPlug);
  doorPlugGeo.dispose();

  const doorFrameGeo = makeRecessedPanel(L.doorW - 0.04 * S, L.doorH - 0.04 * S, 0.024 * S, 0.036 * S, 0.014 * S, 0.007 * S, { upAxis: '+z' });
  const doorFrame = makeMesh('oven_door_trim_frame', doorFrameGeo, matIron);
  doorFrame.position.set(L.doorW * 0.5, 0, L.doorThick + 0.008 * S);
  doorOffset.add(doorFrame);
  doorFrameGeo.dispose();

  const rBezel = 0.095 * S;
  const peepBezelGeo = makeLatheProfile([
    [0, 0], [rBezel, 0], [rBezel, 0.026 * S], [rBezel * 0.84, 0.036 * S],
    [rBezel * 0.68, 0.036 * S], [rBezel * 0.68, 0.014 * S], [0, 0.014 * S]
  ], 18);
  const peepBezel = markNamedPart(makeMesh('oven_peephole_bezel', peepBezelGeo, matBrass));
  peepBezel.rotation.x = Math.PI * 0.5;
  peepBezel.position.set(L.doorW * 0.5, L.doorH * 0.08, L.doorThick + 0.006 * S);
  doorOffset.add(peepBezel);
  peepBezelGeo.dispose();

  const peepGlowGeo = makeLatheProfile([[0, 0], [rBezel * 0.66, 0], [rBezel * 0.66, 0.010 * S], [0, 0.010 * S]], 14);
  const peepGlow = makeMesh('oven_peephole_glow', peepGlowGeo, matGlow, false);
  peepGlow.rotation.x = Math.PI * 0.5;
  peepGlow.position.set(L.doorW * 0.5, L.doorH * 0.08, L.doorThick + 0.018 * S);
  doorOffset.add(peepGlow);
  peepGlowGeo.dispose();

  const peepGlassGeo = makeLatheProfile([[0, 0], [rBezel * 0.67, 0], [rBezel * 0.67, 0.008 * S], [0, 0.008 * S]], 14);
  const peepGlass = makeMesh('oven_peephole_glass', peepGlassGeo, matGlass, false);
  peepGlass.rotation.x = Math.PI * 0.5;
  peepGlass.position.set(L.doorW * 0.5, L.doorH * 0.08, L.doorThick + 0.030 * S);
  doorOffset.add(peepGlass);
  peepGlassGeo.dispose();

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0.028 * S], [0.16 * S, 0.022 * S], [0.19 * S, 0], [0.16 * S, -0.022 * S], [-0.026 * S, -0.028 * S]],
    0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const knuckleGeo = makeLatheProfile([[0, -0.036 * S], [0.020 * S, -0.036 * S], [0.020 * S, 0.036 * S], [0, 0.036 * S]], 10);
  for (const [hi, hyOff] of [[1, L.doorH * 0.28], [2, -L.doorH * 0.28]]) {
    const strap = makeMesh(`oven_hinge_strap_${hi}`, hingeStrapGeo, matIron);
    strap.position.set(0.012 * S, hyOff, L.doorThick + 0.016 * S);
    doorOffset.add(strap);

    const knuckle = makeMesh(`oven_hinge_knuckle_${hi}`, knuckleGeo, matBrass);
    knuckle.position.set(0, hyOff, 0);
    doorOffset.add(knuckle);
  }
  hingeStrapGeo.dispose();
  knuckleGeo.dispose();

  const handleGripGeo = makeLatheProfile([
    [0, -0.095 * S], [0.018 * S, -0.095 * S], [0.026 * S, -0.045 * S],
    [0.026 * S, 0.045 * S], [0.018 * S, 0.095 * S], [0, 0.095 * S]
  ], 12);
  const handleGrip = markNamedPart(makeMesh('oven_door_handle_grip', handleGripGeo, matWood));
  handleGrip.position.set(L.doorW - 0.068 * S, 0, L.doorThick + 0.072 * S);
  doorOffset.add(handleGrip);
  handleGripGeo.dispose();

  for (const sy of [-1, 1]) {
    makeStrutBetween(
      `oven_handle_standoff_${sy > 0 ? 'top' : 'bot'}`,
      [L.doorW - 0.068 * S, sy * 0.072 * S, L.doorThick - 0.005 * S],
      [L.doorW - 0.068 * S, sy * 0.072 * S, L.doorThick + 0.072 * S],
      0.012 * S, matBrass, { embed: 0.010 * S, radialSeg: 8, parent: doorOffset }
    );
  }

  const ctrlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.34 * S, 0.24 * S, 0.016 * S, 2, smoothVal));
  const ctrlBox = markNamedPart(makeMesh('oven_pyrometer_box', ctrlGeo, matIron));
  ctrlBox.position.set(L.ctrlBoxX, L.ctrlBoxY, L.ctrlBoxZ);
  animGroup.add(ctrlBox);
  ctrlGeo.dispose();

  const rGauge = 0.074 * S;
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [rGauge, 0], [rGauge, 0.026 * S], [rGauge * 0.88, 0.032 * S], [0, 0.032 * S]
  ], 18);
  const gaugeBezel = markNamedPart(makeMesh('oven_pyrometer_dial', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(L.ctrlBoxX + 0.008 * S, L.ctrlBoxY + 0.065 * S, L.ctrlBoxZ + 0.116 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matPyroDecal = makeCanvasDecal('mat_oven_pyrometer_face', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#383E47';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF7A1A';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.76, -Math.PI * 0.15, Math.PI * 0.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2A2F36';
    ctx2d.lineWidth = 5;
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.62, cy + Math.sin(a) * rad * 0.62);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.84, cy + Math.sin(a) * rad * 0.84);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(0.18) * rad * 0.70, cy + Math.sin(0.18) * rad * 0.70);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2A2F36';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('515°C', cx, cy + rad * 0.44, w * 0.55);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });
  mountSurfaceDecal('oven_pyrometer_face_decal', gaugeBezel, matPyroDecal, [rGauge * 1.68, rGauge * 1.68], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const pilotGeo = new THREE.SphereGeometry(0.017 * S, 10, 8);
  const pilotLed = makeMesh('oven_pilot_lamp', pilotGeo, matGlow, false);
  pilotLed.position.set(L.ctrlBoxX - 0.022 * S, L.ctrlBoxY - 0.095 * S, L.ctrlBoxZ + 0.122 * S);
  animGroup.add(pilotLed);
  pilotGeo.dispose();

  const switchGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.014 * S, 0.032 * S], [0, 0.036 * S]], 10);
  const toggleSwitch = makeMesh('oven_power_knob', switchGeo, matBrass);
  toggleSwitch.rotation.x = Math.PI * 0.5;
  toggleSwitch.position.set(L.ctrlBoxX + 0.032 * S, L.ctrlBoxY - 0.095 * S, L.ctrlBoxZ + 0.115 * S);
  animGroup.add(toggleSwitch);
  switchGeo.dispose();

  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chamberW * 0.44, 0.24 * S, 0.095 * S, 0.014 * S, 2, 2.5));
  const rearBox = markNamedPart(makeMesh('oven_rear_junction_box', rearBoxGeo, matIron));
  rearBox.position.set(0.06 * S, L.chamberCenterY - 0.04 * S, L.chamberRearZ - 0.042 * S);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const finGeo = makeRoundedBox(L.chamberW * 0.36, 0.012 * S, 0.032 * S, 0.004 * S, 1, 2.6);
  for (let fi = 0; fi < 4; fi++) {
    const fin = makeMesh(`oven_rear_fin_${fi + 1}`, finGeo, matBrass);
    fin.position.set(0.06 * S, L.chamberCenterY - 0.11 * S + fi * 0.046 * S, L.chamberRearZ - 0.092 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const conduitPts = [
    [L.ctrlBoxX, L.ctrlBoxY - 0.04 * S, L.ctrlBoxZ - 0.11 * S],
    [L.ctrlBoxX + 0.01 * S, L.ctrlBoxY - 0.04 * S, L.chamberRearZ - 0.03 * S],
    [L.chamberW * 0.34, L.chamberCenterY - 0.04 * S, L.chamberRearZ - 0.055 * S],
    [0.20 * S, L.chamberCenterY - 0.04 * S, L.chamberRearZ - 0.052 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.016 * S, 16, 8, { profile: 'round' });
  const conduit = makeMesh('oven_thermocouple_conduit', conduitGeo, matBrass);
  animGroup.add(conduit);
  conduitGeo.dispose();

  const rackX = -L.chamberW * 0.5 - 0.048 * S;
  const rackBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.036 * S, L.chamberD * 0.62, 0.008 * S, 1, 2.6));
  const rackBar = markNamedPart(makeMesh('oven_side_tool_rack', rackBarGeo, matIron));
  rackBar.position.set(rackX + 0.018 * S, L.chamberCenterY + 0.12 * S, 0);
  animGroup.add(rackBar);
  rackBarGeo.dispose();

  const rPipe = 0.013 * S;
  const blowpipeGeo = makeLatheProfile([
    [0, 0], [rPipe * 1.45, 0], [rPipe * 1.15, 0.04 * S], [rPipe, 0.72 * S], [rPipe * 1.35, 0.76 * S], [0, 0.76 * S]
  ], 10);
  const blowpipe = markNamedPart(makeMesh('oven_artisan_blowpipe', blowpipeGeo, matBrass));
  blowpipe.position.set(rackX - 0.012 * S, L.footH + 0.14 * S, 0.11 * S);
  blowpipe.rotation.z = 0.04;
  animGroup.add(blowpipe);
  blowpipeGeo.dispose();

  const tongHandleGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.018 * S, 0.14 * S], [0.011 * S, 0.16 * S], [0, 0.16 * S]], 10);
  const tongHandle = makeMesh('oven_tongs_handle', tongHandleGeo, matWood);
  tongHandle.position.set(rackX - 0.012 * S, L.chamberCenterY + 0.02 * S, -0.10 * S);
  animGroup.add(tongHandle);
  tongHandleGeo.dispose();

  for (const sz of [-1, 1]) {
    makeStrutBetween(
      `oven_tongs_jaw_${sz > 0 ? 'f' : 'b'}`,
      [rackX - 0.012 * S, L.chamberCenterY + 0.02 * S, -0.10 * S + sz * 0.008 * S],
      [rackX - 0.012 * S, L.chamberCenterY - 0.24 * S, -0.10 * S + sz * 0.028 * S],
      0.008 * S, matIron, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );
  }

  addSocket('interior_socket', animGroup, [0, L.shelfTopY + 0.008 * S, L.chamberFrontZ - L.cavityDepth * 0.52], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.chamberW * 0.16, L.crownTopY + 0.018 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('flue_exhaust', animGroup, [L.flueX, L.flueTopY + 0.08 * S, L.flueZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(standGroup, {
    name: 'col_oven_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([flueMesh, flueCap], {
    name: 'col_oven_flue',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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