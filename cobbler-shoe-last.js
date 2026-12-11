// Asset: cobbler_shoe_last | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted hinged hardwood cobbler shoe last on cast-iron anvil post & oak tack-drawer plinth.
export const meta = {
  id: 'cobbler_shoe_last',
  name: 'Cobbler Shoe Last',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'openable_drawer', 'hinged_mechanism', 'customizable_colorway'],
  sceneTags: ['cobbler', 'shoe_last', 'leathercraft', 'workshop', 'crafting', 'anvil', 'woodworking'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Brass thimble socket atop the hinged heel comb for mounting extensions or small tools',
    interior_socket: 'Inside the sliding oak tack drawer for nails, wax, or small crafting pickups',
    slot_1: 'Right workbench deck slot for placing cobbler tools or leatherwork props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_maple',
      options: ['artisan_maple', 'forge_iron', 'heritage_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lastLength: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.54,
      step: 0.02
    },
    hasToolKit: {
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
      label: 'Artisan Maple Cobbler Last',
      values: { colorway: 'artisan_maple', accentColor: '', lastLength: 0.44, hasToolKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Forge Last',
      values: { colorway: 'forge_iron', accentColor: '', lastLength: 0.34, hasToolKit: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Master Walnut Station',
      values: { colorway: 'heritage_walnut', accentColor: '', lastLength: 0.54, hasToolKit: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Lamplit Bench',
      values: { colorway: 'heritage_walnut', accentColor: '#FF9E2C', lastLength: 0.46, hasToolKit: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Broken-Heel Iron Last',
      values: { colorway: 'forge_iron', accentColor: '#00E5FF', lastLength: 0.48, hasToolKit: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'leatherworker_stitching_pony',
    'cobbler_waxed_thread_rack',
    'anvil_bench_vise',
    'artisan_leather_tool_roll'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_maple', 'forge_iron', 'heritage_walnut'], 'artisan_maple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lastLength = clamp(options.lastLength, 0.34, 0.54, 0.44);
  const hasToolKit = options.hasToolKit !== undefined ? Boolean(options.hasToolKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lastLength, hasToolKit, openAmount, nightMode, scale: scaleVal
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
    artisan_maple:   { plinth: '#8C5B32', last: '#C89252', iron: '#3A414A', brass: '#D4A24C', leather: '#6B3E26', thread: '#E8D6B3', ember: '#FF9E2C' },
    forge_iron:      { plinth: '#5C4330', last: '#9C7348', iron: '#2F3540', brass: '#C7A052', leather: '#4A2C1D', thread: '#D6C9B0', ember: '#FF9E2C' },
    heritage_walnut: { plinth: '#633C22', last: '#8D552E', iron: '#363C45', brass: '#E2B354', leather: '#7A3529', thread: '#F0E2C6', ember: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_maple;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const plinthW = Math.max(0.62, lastLength * 1.42) * S;
  const plinthH = 0.16 * S;
  const plinthD = 0.44 * S;
  const footH = 0.028 * S;
  const plinthTopY = footH + plinthH;
  const colH = 0.24 * S;
  const lastLen = lastLength * S;
  const lastBaseY = plinthTopY + colH;
  const hingeX = -lastLen * 0.05;
  const hingeY = lastBaseY + 0.088 * S;
  const drawerW = plinthW * 0.56;
  const drawerH = plinthH * 0.54;
  const drawerD = plinthD * 0.58;
  const drawerZ = plinthD * 0.5 - drawerD * 0.5 + 0.008 * S;
  const rFlange = 0.102 * S;
  const rColumn = 0.032 * S;
  const rLamp = 0.048 * S;
  const rSpool = 0.032 * S;
  const rThimble = 0.018 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, footH, plinthTopY,
    colH, lastLen, lastBaseY, hingeX, hingeY,
    drawerW, drawerH, drawerD, drawerZ,
    rFlange, rColumn, rLamp, rSpool, rThimble
  });

  const matPlinth = makeMat('mat_cobbler_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matLast = makeMat('mat_cobbler_last', 'wood_natural', {
    color: pal.last, roughness: 0.48, metalness: 0.04,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_cobbler_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_cobbler_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matLeather = makeMat('mat_cobbler_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matThread = makeMat('mat_cobbler_thread', 'cloth_accent', {
    color: pal.thread, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_cobbler_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matEmber = makeMat('mat_cobbler_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.10,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.20,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_maple;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_cobbler_plinth) matByName.mat_cobbler_plinth.color.set(p.plinth);
    if (matByName.mat_cobbler_last) matByName.mat_cobbler_last.color.set(p.last);
    if (matByName.mat_cobbler_iron) matByName.mat_cobbler_iron.color.set(p.iron);
    if (matByName.mat_cobbler_brass) matByName.mat_cobbler_brass.color.set(p.brass);
    if (matByName.mat_cobbler_leather) matByName.mat_cobbler_leather.color.set(p.leather);
    if (matByName.mat_cobbler_thread) matByName.mat_cobbler_thread.color.set(p.thread);
    if (matByName.mat_cobbler_ember) {
      matByName.mat_cobbler_ember.color.set(eHex);
      setDayEmissive(matByName.mat_cobbler_ember, eHex, 0.20);
      setNightEmissive(matByName.mat_cobbler_ember, eHex, 1.45);
    }
  });

  // --- Primary 1: Oak Workbench Plinth with Recessed Front Drawer Bay ---
  const plinthGeo = makeRecessedPanel(
    L.plinthW, L.plinthH, L.plinthD,
    (L.plinthW - L.drawerW) * 0.46, L.drawerD, 0.012 * S,
    { face: '+z' }
  );
  const plinthMesh = markNamedPart(makeMesh('workbench_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.022 * S, 0.024 * S, L.plinthD + 0.022 * S, 0.008 * S, 2, roleProfile.smoothness));
  const plinthCap = markNamedPart(makeMesh('workbench_top_slab', plinthCapGeo, matPlinth));
  plinthCap.position.set(0, L.plinthTopY - 0.008 * S, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.footH + 0.006 * S, 0.072 * S, 0.009 * S, 1, 2.5));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.plinthH - 0.016 * S, 0.036 * S, 0.007 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`plinth_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.044 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.044 * S));
      animGroup.add(foot);

      const brk = makeMesh(`plinth_bracket_${tag}`, bracketGeo, matBrass);
      brk.position.set(sx * (L.plinthW * 0.5 - 0.010 * S), L.footH + L.plinthH * 0.48, sz * (L.plinthD * 0.5 - 0.010 * S));
      animGroup.add(brk);

      const riv = makeMesh(`plinth_rivet_${tag}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.plinthW * 0.5 - 0.008 * S), L.footH + L.plinthH * 0.72, sz * (L.plinthD * 0.5 + 0.009 * S));
      animGroup.add(riv);
    }
  }
  footGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose();

  // --- Articulated Joint 1: Prismatic Sliding Tack & Wax Drawer ---
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.footH + L.plinthH * 0.44, L.drawerZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.14 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * 0.12 * S] });

  const trayGeo = makeRecessedPanel(L.drawerW - 0.014 * S, L.drawerH, L.drawerD - 0.012 * S, 0.016 * S, L.drawerH * 0.74, 0.006 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('tack_drawer_box', trayGeo, matLast));
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  const linerGeo = makeRoundedBox(L.drawerW - 0.048 * S, 0.008 * S, L.drawerD - 0.046 * S, 0.002 * S, 1, 2.4);
  const liner = makeMesh('tack_drawer_liner', linerGeo, matThread);
  liner.position.set(0, -L.drawerH * 0.22, 0);
  drawerOffset.add(liner);
  linerGeo.dispose();

  const handleGeo = makeTaperedTube(
    [[-0.042 * S, 0, 0], [-0.036 * S, 0, 0.022 * S], [0, 0, 0.028 * S], [0.036 * S, 0, 0.022 * S], [0.042 * S, 0, 0]],
    0.0075 * S, 12, 8
  );
  const drawerHandle = markNamedPart(makeMesh('tack_drawer_handle', handleGeo, matBrass));
  drawerHandle.position.set(0, 0.004 * S, L.drawerD * 0.5 - 0.004 * S);
  drawerOffset.add(drawerHandle);
  handleGeo.dispose();

  const waxGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.028 * S, 0.009 * S], [0.024 * S, 0.018 * S], [0, 0.018 * S]], 14);
  const waxPuck = makeMesh('drawer_beeswax_puck', waxGeo, matBrass);
  waxPuck.position.set(-L.drawerW * 0.22, -L.drawerH * 0.16, 0.01 * S);
  drawerOffset.add(waxPuck);
  waxGeo.dispose();

  const tackGeo = makeLatheProfile([[0, 0], [0.003 * S, 0.002 * S], [0.003 * S, 0.014 * S], [0.008 * S, 0.016 * S], [0, 0.018 * S]], 8);
  for (let ti = 0; ti < 4; ti++) {
    const tack = makeMesh(`drawer_shoe_tack_${ti + 1}`, tackGeo, matIron);
    tack.position.set((0.02 + ti * 0.022) * S, -L.drawerH * 0.16, ((ti % 2 === 0 ? 1 : -1) * 0.025) * S);
    tack.rotation.set(0.35 + rand() * 0.2, ti * 1.1, 1.38);
    drawerOffset.add(tack);
  }
  tackGeo.dispose();

  // --- Primary 2: Cast-Iron Cobbler's Stand & Column ---
  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange * 0.96, 0.018 * S],
    [L.rFlange * 0.72, 0.032 * S],
    [L.rColumn * 1.48, 0.056 * S],
    [L.rColumn * 1.32, 0.072 * S],
    [0, 0.072 * S]
  ], 20);
  const flangeMesh = markNamedPart(makeMesh('iron_stand_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, L.plinthTopY - 0.004 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.012 * S], [0, 0.014 * S]], 6);
  for (let bi = 0; bi < 4; bi++) {
    const ang = (bi * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`flange_bolt_${bi + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * L.rFlange * 0.74, L.plinthTopY + 0.016 * S, Math.sin(ang) * L.rFlange * 0.74);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const colGeo = makeLatheProfile([
    [0, 0],
    [L.rColumn * 1.18, 0],
    [L.rColumn * 0.94, L.colH * 0.24],
    [L.rColumn * 1.24, L.colH * 0.42],
    [L.rColumn * 0.90, L.colH * 0.62],
    [L.rColumn * 1.15, L.colH * 0.88],
    [L.rColumn * 1.38, L.colH + 0.025 * S],
    [0, L.colH + 0.025 * S]
  ], 18);
  const colMesh = markNamedPart(makeMesh('iron_anvil_column', colGeo, matIron));
  colMesh.position.set(0, L.plinthTopY + 0.036 * S, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rColumn * 1.44, 0],
    [L.rColumn * 1.48, 0.016 * S],
    [L.rColumn * 1.36, 0.028 * S],
    [0, 0.028 * S]
  ], 18);
  const collarMesh = makeMesh('iron_column_collar', collarGeo, matBrass);
  collarMesh.position.set(0, L.plinthTopY + L.colH * 0.42 + 0.022 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // --- Primary 3: Sculpted Hardwood Cobbler Shoe Last (Forefoot + Hinged Heel Block) ---
  const lastProfile = [
    [0.0, -0.58], [0.58, -0.56], [0.88, -0.34], [0.98, 0.04],
    [0.84, 0.50], [0.46, 0.86], [0.0, 0.98],
    [-0.46, 0.86], [-0.84, 0.50], [-0.98, 0.04], [-0.88, -0.34], [-0.58, -0.56]
  ];

  const forePath = [
    [L.hingeX, L.lastBaseY + 0.056 * S, 0],
    [L.lastLen * 0.10, L.lastBaseY + 0.044 * S, 0],
    [L.lastLen * 0.28, L.lastBaseY + 0.034 * S, 0],
    [L.lastLen * 0.44, L.lastBaseY + 0.042 * S, 0],
    [L.lastLen * 0.53, L.lastBaseY + 0.056 * S, 0]
  ];
  const foreStations = [
    { t: 0.00, profile: lastProfile, scaleX: 0.056 * S, scaleY: 0.070 * S },
    { t: 0.28, profile: lastProfile, scaleX: 0.068 * S, scaleY: 0.076 * S },
    { t: 0.62, profile: lastProfile, scaleX: 0.074 * S, scaleY: 0.056 * S },
    { t: 0.86, profile: lastProfile, scaleX: 0.056 * S, scaleY: 0.036 * S },
    { t: 1.00, profile: lastProfile, scaleX: 0.022 * S, scaleY: 0.018 * S }
  ];
  const foreGeo = makeLoftSurface(forePath, foreStations, {
    tubularSeg: 18, radialSeg: 16,
    normalHint: [0, 0, -1], binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const foreMesh = markNamedPart(makeMesh('shoe_last_forefoot', foreGeo, matLast));
  animGroup.add(foreMesh);
  foreGeo.dispose();

  const solePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lastLen * 0.44, 0.012 * S, 0.112 * S, 0.005 * S, 1, 2.6));
  const solePlate = markNamedPart(makeMesh('last_brass_sole_plate', solePlateGeo, matBrass));
  solePlate.position.set(L.lastLen * 0.20, L.lastBaseY + 0.004 * S, 0);
  solePlate.rotation.z = 0.04;
  animGroup.add(solePlate);
  solePlateGeo.dispose();

  // --- Articulated Joint 2: Hinged Split-Last Heel & Ankle Comb Block ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.hingeX, L.hingeY, 0], {
    role: 'hinge_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 32] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'heel_hinge_offset', { rot: [0, 0, openAmount * 0.48] });

  const heelPath = [
    [0.008 * S, -0.032 * S, 0],
    [-L.lastLen * 0.14, -0.028 * S, 0],
    [-L.lastLen * 0.28, -0.012 * S, 0],
    [-L.lastLen * 0.40, 0.014 * S, 0],
    [-L.lastLen * 0.45, 0.034 * S, 0]
  ];
  const heelStations = [
    { t: 0.00, profile: lastProfile, scaleX: 0.055 * S, scaleY: 0.068 * S },
    { t: 0.35, profile: lastProfile, scaleX: 0.058 * S, scaleY: 0.074 * S },
    { t: 0.72, profile: lastProfile, scaleX: 0.054 * S, scaleY: 0.064 * S },
    { t: 0.90, profile: lastProfile, scaleX: 0.044 * S, scaleY: 0.048 * S },
    { t: 1.00, profile: lastProfile, scaleX: 0.022 * S, scaleY: 0.024 * S }
  ];
  const heelGeo = makeLoftSurface(heelPath, heelStations, {
    tubularSeg: 14, radialSeg: 14,
    normalHint: [0, 0, 1], binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const heelMesh = markNamedPart(makeMesh('shoe_last_heel_block', heelGeo, matLast));
  leverOffset.add(heelMesh);
  heelGeo.dispose();

  const combGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lastLen * 0.26, 0.115 * S, 0.088 * S, 0.022 * S, 2, 2.35, 0.88));
  const combMesh = markNamedPart(makeMesh('shoe_last_ankle_comb', combGeo, matLast));
  combMesh.position.set(-L.lastLen * 0.22, 0.072 * S, 0);
  combMesh.rotation.z = 0.14;
  leverOffset.add(combMesh);
  combGeo.dispose();

  const thimbleGeo = makeLatheProfile([
    [0, 0], [L.rThimble * 1.18, 0], [L.rThimble * 1.24, 0.018 * S],
    [L.rThimble * 1.10, 0.026 * S], [0, 0.026 * S]
  ], 16);
  const thimbleMesh = markNamedPart(makeMesh('last_brass_thimble', thimbleGeo, matBrass));
  thimbleMesh.position.set(-L.lastLen * 0.24, 0.122 * S, 0);
  thimbleMesh.rotation.z = 0.14;
  leverOffset.add(thimbleMesh);
  thimbleGeo.dispose();

  const heelPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lastLen * 0.24, 0.011 * S, 0.088 * S, 0.004 * S, 1, 2.6));
  const heelPlate = makeMesh('last_heel_iron_plate', heelPlateGeo, matIron);
  heelPlate.position.set(-L.lastLen * 0.24, -0.068 * S, 0);
  heelPlate.rotation.z = -0.10;
  leverOffset.add(heelPlate);
  heelPlateGeo.dispose();

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.018 * S, 0.122 * S, 0.005 * S, 1, 2.6));
  const hingeStrap = markNamedPart(makeMesh('last_hinge_knuckle', hingeStrapGeo, matBrass));
  hingeStrap.position.set(L.hingeX, L.hingeY + 0.008 * S, 0);
  animGroup.add(hingeStrap);
  hingeStrapGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.136 * S, 10);
  const hingePin = makeMesh('last_hinge_pin', pinGeo, matIron);
  hingePin.rotation.x = Math.PI * 0.5;
  hingePin.position.set(L.hingeX, L.hingeY + 0.008 * S, 0);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // --- Secondary: Brass Cobbler's Oil Lamp (Night Mode Focal Affordance) ---
  const lampX = -L.plinthW * 0.34;
  const lampZ = -L.plinthD * 0.28;
  const lampBaseGeo = makeLatheProfile([
    [0, 0], [L.rLamp, 0], [L.rLamp * 0.94, 0.016 * S],
    [L.rLamp * 0.78, 0.036 * S], [L.rLamp * 0.62, 0.044 * S], [0, 0.044 * S]
  ], 16);
  const lampBase = markNamedPart(makeMesh('workshop_lamp_base', lampBaseGeo, matBrass));
  lampBase.position.set(lampX, L.plinthTopY - 0.002 * S, lampZ);
  animGroup.add(lampBase);
  lampBaseGeo.dispose();

  const emberGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0.006 * S], [0.016 * S, 0.022 * S], [0.008 * S, 0.042 * S], [0, 0.052 * S]
  ], 12);
  const lampEmber = markNamedPart(makeMesh('workshop_lamp_flame', emberGeo, matEmber, false));
  lampEmber.position.set(lampX, L.plinthTopY + 0.040 * S, lampZ);
  animGroup.add(lampEmber);
  emberGeo.dispose();

  const chimneyGeo = makeLatheProfile([
    [0, 0], [L.rLamp * 0.64, 0], [L.rLamp * 0.72, 0.032 * S],
    [L.rLamp * 0.56, 0.072 * S], [L.rLamp * 0.52, 0.088 * S], [0, 0.088 * S]
  ], 16);
  const lampGlass = makeMesh('workshop_lamp_glass', chimneyGeo, matGlass, false);
  lampGlass.position.set(lampX, L.plinthTopY + 0.040 * S, lampZ);
  animGroup.add(lampGlass);
  chimneyGeo.dispose();

  const lampCapGeo = makeLatheProfile([
    [0, 0], [L.rLamp * 0.68, 0], [L.rLamp * 0.52, 0.018 * S], [0.012 * S, 0.028 * S], [0, 0.030 * S]
  ], 14);
  const lampCap = makeMesh('workshop_lamp_cap', lampCapGeo, matBrass);
  lampCap.position.set(lampX, L.plinthTopY + 0.124 * S, lampZ);
  animGroup.add(lampCap);
  lampCapGeo.dispose();

  // --- Structure Toggle: Cobbler's Tool Kit, Side Iron Heel Horn & Leather Vamp Strap ---
  if (hasToolKit) {
    // Secondary cast-iron heel-anvil horn branching from column
    makeStrutBetween(
      'iron_side_horn_arm',
      [0, L.plinthTopY + L.colH * 0.52, 0],
      [-L.lastLen * 0.24, L.plinthTopY + L.colH * 0.62, -0.115 * S],
      [0.016 * S, 0.014 * S],
      matIron,
      { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );
    const hornHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.032 * S, 0.068 * S, 0.010 * S, 2, 2.35, 0.86));
    const hornHead = markNamedPart(makeMesh('iron_heel_anvil_horn', hornHeadGeo, matIron));
    hornHead.position.set(-L.lastLen * 0.26, L.plinthTopY + L.colH * 0.64, -0.122 * S);
    hornHead.rotation.y = 0.35;
    animGroup.add(hornHead);
    hornHeadGeo.dispose();

    // Leather fitting strap draped across the forefoot instep + brass buckle
    const strapGeo = makeTaperedTube([
      [L.lastLen * 0.16, L.lastBaseY + 0.008 * S, 0.072 * S],
      [L.lastLen * 0.16, L.lastBaseY + 0.072 * S, 0.074 * S],
      [L.lastLen * 0.16, L.lastBaseY + 0.122 * S, 0.000],
      [L.lastLen * 0.16, L.lastBaseY + 0.072 * S, -0.074 * S],
      [L.lastLen * 0.16, L.lastBaseY + 0.008 * S, -0.072 * S]
    ], 0.016 * S, 16, 8, { profile: 'strap', aspect: 0.35, normalHint: [1, 0, 0] });
    const leatherStrap = markNamedPart(makeMesh('last_leather_strap', strapGeo, matLeather));
    animGroup.add(leatherStrap);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.012 * S, 0.004 * S, 1, 2.5));
    const strapBuckle = makeMesh('last_strap_buckle', buckleGeo, matBrass);
    strapBuckle.position.set(L.lastLen * 0.16, L.lastBaseY + 0.072 * S, 0.078 * S);
    animGroup.add(strapBuckle);
    buckleGeo.dispose();

    // Cobbler's Tack Hammer on right-front plinth deck
    const hammerGroup = new THREE.Group();
    hammerGroup.name = 'cobbler_tack_hammer';
    const hHandleGeo = makeLatheProfile([
      [0, 0], [0.011 * S, 0.004 * S], [0.013 * S, 0.045 * S],
      [0.009 * S, 0.120 * S], [0.011 * S, 0.175 * S], [0, 0.178 * S]
    ], 12);
    const hHandle = makeMesh('hammer_wood_handle', hHandleGeo, matLast);
    hHandle.rotation.z = Math.PI * 0.5;
    hHandle.position.set(0.07 * S, 0.014 * S, 0);
    hammerGroup.add(hHandle);
    hHandleGeo.dispose();

    const hHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.082 * S, 0.006 * S, 1, 2.5));
    const hHead = makeMesh('hammer_iron_head', hHeadGeo, matIron);
    hHead.position.set(-0.088 * S, 0.016 * S, 0);
    hammerGroup.add(hHead);
    hHeadGeo.dispose();

    hammerGroup.position.set(L.plinthW * 0.32, L.plinthTopY - 0.002 * S, L.plinthD * 0.25);
    hammerGroup.rotation.y = 0.58 + (rand() - 0.5) * 0.06;
    animGroup.add(hammerGroup);

    // Waxed Linen Thread Spool on left-front plinth deck
    const spoolX = -L.plinthW * 0.34;
    const spoolZ = L.plinthD * 0.24;
    const spoolGeo = makeLatheProfile([
      [0, 0], [L.rSpool, 0], [L.rSpool, 0.009 * S],
      [L.rSpool * 0.55, 0.011 * S], [L.rSpool * 0.55, 0.056 * S],
      [L.rSpool, 0.058 * S], [L.rSpool, 0.067 * S], [0, 0.067 * S]
    ], 16);
    const spoolBody = markNamedPart(makeMesh('waxed_thread_spool', spoolGeo, matPlinth));
    spoolBody.position.set(spoolX, L.plinthTopY - 0.002 * S, spoolZ);
    animGroup.add(spoolBody);
    spoolGeo.dispose();

    const threadWrapGeo = makeLatheProfile([
      [0, 0], [L.rSpool * 0.86, 0.002 * S], [L.rSpool * 0.90, 0.022 * S],
      [L.rSpool * 0.86, 0.044 * S], [0, 0.045 * S]
    ], 16);
    const threadWrap = makeMesh('waxed_thread_wrap', threadWrapGeo, matThread);
    threadWrap.position.set(spoolX, L.plinthTopY + 0.009 * S, spoolZ);
    animGroup.add(threadWrap);
    threadWrapGeo.dispose();

    // Curved Leather Awl on right-rear plinth deck
    const awlHandleGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0.008 * S], [0.016 * S, 0.032 * S],
      [0.010 * S, 0.064 * S], [0, 0.068 * S]
    ], 12);
    const awlHandle = makeMesh('cobbler_awl_handle', awlHandleGeo, matLeather);
    awlHandle.position.set(L.plinthW * 0.34, L.plinthTopY + 0.013 * S, -L.plinthD * 0.26);
    awlHandle.rotation.set(0, -0.45, Math.PI * 0.5);
    animGroup.add(awlHandle);
    awlHandleGeo.dispose();

    const awlBladeGeo = makeLatheProfile([[0, 0], [0.005 * S, 0], [0.0025 * S, 0.045 * S], [0, 0.065 * S]], 8);
    const awlBlade = makeMesh('cobbler_awl_blade', awlBladeGeo, matIron);
    awlBlade.position.set(L.plinthW * 0.34 - 0.056 * S, L.plinthTopY + 0.013 * S, -L.plinthD * 0.26 - 0.027 * S);
    awlBlade.rotation.set(0, -0.45, Math.PI * 0.5);
    animGroup.add(awlBlade);
    awlBladeGeo.dispose();
  }

  // --- Tertiary: Crisp Workshop Decals (Front Drawer Plaque & Rear Maker's Stamp) ---
  const matDrawerTag = makeCanvasDecal('mat_drawer_size_tag', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 42 · LAST', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('drawer_size_plaque', trayMesh, matDrawerTag, [0.115 * S, 0.028 * S], {
    face: '+z',
    offsetUV: [0, 0.024 * S],
    surfaceOffset: 0.0045 * S,
    parent: drawerOffset
  });

  const matRearCrest = makeCanvasDecal('mat_rear_maker_crest', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A311B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6BD6A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COBBLER GUILD', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 80, roughness: 0.36, metalness: 0.28 });

  mountSurfaceDecal('plinth_rear_plaque', plinthMesh, matRearCrest, [0.22 * S, 0.068 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Standard Sockets & Colliders ---
  addSocket('top_stack', leverOffset, [-L.lastLen * 0.24, 0.148 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('interior_socket', drawerOffset, [0, 0.005 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.32, L.plinthTopY, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, plinthCap], {
    name: 'col_cobbler_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([colMesh, foreMesh, heelMesh, combMesh], {
    name: 'col_shoe_last_assembly',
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