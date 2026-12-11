// Asset: wooden_crafting_workbench | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wooden_crafting_workbench',
  name: 'Wooden Crafting Workbench',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.96,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['crafting', 'workbench', 'wood', 'tools', 'artisan', 'workshop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Primary crafting work zone on the bench surface for items being built or repaired',
    interior_socket: 'Inside the sliding front tool drawer for small tools, nails, or pickups',
    slot_1: 'Right-hand tabletop tool rest beside the mini anvil for hammers or materials',
    top_stack: 'Top shelf of the pegboard rack (or rear tabletop ledge) for jars, lanterns, or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_oak',
      options: ['artisan_oak', 'forged_walnut', 'nordic_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    benchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.44,
      min: 1.14,
      max: 1.74,
      step: 0.10
    },
    hasToolRack: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Oak Workbench',
      values: { colorway: 'artisan_oak', accentColor: '', benchWidth: 1.44, hasToolRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pine Bench',
      values: { colorway: 'nordic_pine', accentColor: '', benchWidth: 1.14, hasToolRack: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Master Walnut Station',
      values: { colorway: 'forged_walnut', accentColor: '', benchWidth: 1.74, hasToolRack: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late Night Workshop',
      values: { colorway: 'artisan_oak', accentColor: '#FF9E2C', benchWidth: 1.54, hasToolRack: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Flat Bench',
      values: { colorway: 'nordic_pine', accentColor: '#00E5FF', benchWidth: 1.34, hasToolRack: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'blacksmith_stone_anvil',
    'wooden_tool_crate',
    'wall_mounted_tool_rack',
    'hanging_brass_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_oak', 'forged_walnut', 'nordic_pine'], 'artisan_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const benchWidth = clamp(options.benchWidth, 1.14, 1.74, 1.44);
  const hasToolRack = options.hasToolRack !== undefined ? Boolean(options.hasToolRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, benchWidth, hasToolRack, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    artisan_oak:   { wood: '#9C6B3F', darkWood: '#6E4726', iron: '#3A414A', brass: '#D4A24C', leather: '#5A3A22', cloth: '#3B6E52', glow: '#FF9E2C' },
    forged_walnut: { wood: '#6F4A2D', darkWood: '#482E1B', iron: '#2C313A', brass: '#E2B456', leather: '#462B19', cloth: '#8E3B46', glow: '#FF8A3D' },
    nordic_pine:   { wood: '#C9A272', darkWood: '#8E683E', iron: '#48525E', brass: '#B8C4D0', leather: '#6B482E', cloth: '#2F6FD6', glow: '#FFE08A' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const benchW = benchWidth * S;
  const benchH = 0.84 * S;
  const benchD = 0.74 * S;
  const topThick = 0.068 * S;
  const apronH = 0.16 * S;
  const legW = 0.082 * S;
  const legH = benchH - topThick;
  const legInsetX = benchW * 0.5 - 0.10 * S;
  const legInsetZ = benchD * 0.5 - 0.095 * S;
  const shelfY = 0.22 * S;
  const shelfThick = 0.034 * S;
  const drawerW = Math.min(0.56 * S, benchW * 0.40);
  const drawerH = 0.122 * S;
  const drawerD = 0.52 * S;
  const drawerStroke = 0.28 * S;
  const viseW = 0.27 * S;
  const viseH = 0.108 * S;
  const viseThick = 0.044 * S;
  const viseStroke = 0.105 * S;
  const rackH = 0.58 * S;
  const rackW = benchW - 0.12 * S;
  const rackD = 0.042 * S;

  const L = strictLayout({
    S, benchW, benchH, benchD, topThick, apronH, legW, legH,
    legInsetX, legInsetZ, shelfY, shelfThick,
    drawerW, drawerH, drawerD, drawerStroke,
    viseW, viseH, viseThick, viseStroke,
    rackH, rackW, rackD
  });

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.55, 2.40);

  const matWoodMain = makeMat('mat_bench_wood_main', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_bench_wood_dark', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_bench_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.82, metalness: 0.02, microKind: 'leather'
  });
  const matCloth = makeMat('mat_bench_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matBlueprintDecal = makeCanvasDecal('mat_bench_blueprint_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20497A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(215, 238, 255, 0.24)';
    ctx2d.lineWidth = 2;
    for (let gx = 24; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 14); ctx2d.lineTo(gx, h - 14); ctx2d.stroke();
    }
    for (let gy = 24; gy < h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(14, gy); ctx2d.lineTo(w - 14, gy); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#E8F6FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.32, h * 0.52, h * 0.24, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.32, h * 0.52, h * 0.10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeRect(w * 0.54, h * 0.28, w * 0.32, h * 0.34);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.54, h * 0.45); ctx2d.lineTo(w * 0.86, h * 0.45);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8F6FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('JOINERY SPEC', w * 0.54, h * 0.80, w * 0.36);
  }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bench_wood_main) matByName.mat_bench_wood_main.color.set(p.wood);
    if (matByName.mat_bench_wood_dark) matByName.mat_bench_wood_dark.color.set(p.darkWood);
    if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
    if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
    if (matByName.mat_bench_leather) matByName.mat_bench_leather.color.set(p.leather);
    if (matByName.mat_bench_cloth) matByName.mat_bench_cloth.color.set(p.cloth);
    if (matByName.mat_bench_glow) {
      matByName.mat_bench_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bench_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_bench_glow, gHex, 1.55);
    }
  });

  // 1. Butcher-block tabletop + side end-caps + inlaid leather work mat
  const topMesh = markNamedPart(makeMesh(
    'bench_tabletop',
    makeRoundedBox(L.benchW, L.topThick, L.benchD, 0.015 * S, 2, smooth),
    matWoodMain
  ));
  topMesh.position.set(0, L.benchH - L.topThick * 0.5, 0);
  animGroup.add(topMesh);

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.topThick - 0.010 * S, L.benchD - 0.024 * S, 0.008 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`bench_endcap_${sgn > 0 ? 'l' : 'r'}`, endCapGeo, matWoodDark);
    cap.position.set(sgn * (L.benchW * 0.5 + 0.004 * S), L.benchH - L.topThick * 0.5, 0);
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  const matW = L.benchW * 0.44;
  const matD = L.benchD * 0.56;
  const workMat = markNamedPart(makeMesh(
    'bench_work_mat',
    makeRoundedBox(matW, 0.010 * S, matD, 0.004 * S, 1, 2.6),
    matLeather
  ));
  workMat.position.set(-L.benchW * 0.08, L.benchH + 0.004 * S, 0.03 * S);
  animGroup.add(workMat);

  mountSurfaceDecal('bench_blueprint_sheet', workMat, matBlueprintDecal, [matW * 0.78, matD * 0.66], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    offsetUV: [-0.02 * S, 0.01 * S],
    parent: animGroup
  });

  // 2. Heavy tapered timber legs + iron foot shoes + brass rivets
  const legGeo = makeRoundedBox(L.legW, L.legH + 0.016 * S, L.legW, 0.013 * S, 2, smooth, 1.06);
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.012 * S, 0.056 * S, L.legW + 0.012 * S, 0.009 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const lx = sx * L.legInsetX;
      const lz = sz * L.legInsetZ;
      const leg = markNamedPart(makeMesh(`bench_leg_${tag}`, legGeo, matWoodMain));
      leg.position.set(lx, (L.legH + 0.016 * S) * 0.5, lz);
      const foot = makeMesh(`bench_foot_${tag}`, footGeo, matIron);
      foot.position.set(lx, 0.028 * S, lz);
      const rivet = makeMesh(`bench_foot_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(lx, 0.034 * S, lz + sz * (L.legW * 0.5 + 0.008 * S));
      animGroup.add(leg, foot, rivet);
    }
  }
  legGeo.dispose(); footGeo.dispose();

  // 3. Continuous apron rails, recessed drawer bay, back wainscoting & X-bracing
  const apronY = L.benchH - L.topThick - L.apronH * 0.5 + 0.006 * S;
  const sideApronGeo = makeRoundedBox(0.038 * S, L.apronH, L.legInsetZ * 2 - L.legW * 0.4, 0.008 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const sa = makeMesh(`bench_apron_side_${sgn > 0 ? 'l' : 'r'}`, sideApronGeo, matWoodDark);
    sa.position.set(sgn * L.legInsetX, apronY, 0);
    animGroup.add(sa);
  }
  sideApronGeo.dispose();

  const backApron = markNamedPart(makeMesh(
    'bench_apron_back',
    makeRecessedPanel(L.legInsetX * 2 - L.legW * 0.5, L.apronH, 0.040 * S, 0.026 * S, 0.016 * S, 0.006 * S),
    matWoodDark
  ));
  backApron.rotation.y = Math.PI;
  backApron.position.set(0, apronY, -L.legInsetZ);
  animGroup.add(backApron);

  // Rear diagonal timber X-brace (offset in Z to prevent coplanar intersection)
  makeStrutBetween(
    'bench_rear_brace_a',
    [-L.legInsetX + 0.02 * S, L.shelfY + 0.03 * S, -L.legInsetZ + 0.012 * S],
    [L.legInsetX - 0.02 * S, apronY - L.apronH * 0.32, -L.legInsetZ + 0.012 * S],
    0.017 * S, matWoodDark, { parent: animGroup, embed: 0.016 * S }
  );
  makeStrutBetween(
    'bench_rear_brace_b',
    [L.legInsetX - 0.02 * S, L.shelfY + 0.03 * S, -L.legInsetZ - 0.014 * S],
    [-L.legInsetX + 0.02 * S, apronY - L.apronH * 0.32, -L.legInsetZ - 0.014 * S],
    0.017 * S, matWoodDark, { parent: animGroup, embed: 0.016 * S }
  );

  // Front apron framing: left solid apron behind vise + right recessed drawer bay
  const drawerCenterX = L.legInsetX - L.legW * 0.5 - L.drawerW * 0.5 - 0.045 * S;
  const dividerX = drawerCenterX - L.drawerW * 0.5 - 0.032 * S;
  const frontLeftSpan = Math.max(0.18 * S, dividerX - (-L.legInsetX + L.legW * 0.4));
  const frontLeftApron = makeMesh(
    'bench_apron_front_l',
    makeRoundedBox(frontLeftSpan, L.apronH, 0.042 * S, 0.008 * S, 1, 2.5),
    matWoodDark
  );
  frontLeftApron.position.set(-L.legInsetX + L.legW * 0.4 + frontLeftSpan * 0.5, apronY, L.legInsetZ);
  animGroup.add(frontLeftApron);

  const drawerBayHousing = makeMesh(
    'bench_drawer_housing',
    makeRecessedPanel(L.drawerW + 0.044 * S, L.apronH, L.drawerD + 0.03 * S, 0.020 * S, L.drawerD * 0.85, 0.006 * S, { upAxis: '+z' }),
    matWoodDark
  );
  drawerBayHousing.userData.aoOccluder = false;
  drawerBayHousing.position.set(drawerCenterX, apronY, L.legInsetZ - (L.drawerD + 0.03 * S) * 0.5 + 0.016 * S);
  animGroup.add(drawerBayHousing);

  // Forged iron corner gusset brackets on front apron corners
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const br = makeMesh(`bench_front_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matIron);
    br.position.set(sx * (L.legInsetX - 0.01 * S), apronY + 0.035 * S, L.legInsetZ + L.legW * 0.5 + 0.006 * S);
    animGroup.add(br);
  }
  bracketGeo.dispose();

  // 4. Lower slatted storage shelf + stretchers + organized lumber & supply crate
  const sideStretcherGeo = makeRoundedBox(0.036 * S, 0.046 * S, L.legInsetZ * 2 - L.legW * 0.4, 0.008 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const st = makeMesh(`bench_stretcher_side_${sgn > 0 ? 'l' : 'r'}`, sideStretcherGeo, matWoodDark);
    st.position.set(sgn * L.legInsetX, L.shelfY, 0);
    animGroup.add(st);
  }
  sideStretcherGeo.dispose();

  const crossStretcherGeo = makeRoundedBox(L.legInsetX * 2 - L.legW * 0.4, 0.042 * S, 0.036 * S, 0.008 * S, 1, 2.5);
  for (const sz of [-1, 1]) {
    const cs = makeMesh(`bench_stretcher_cross_${sz > 0 ? 'f' : 'b'}`, crossStretcherGeo, matWoodDark);
    cs.position.set(0, L.shelfY - 0.004 * S, sz * L.legInsetZ);
    animGroup.add(cs);
  }
  crossStretcherGeo.dispose();

  const plankCount = 4;
  const plankSpanW = L.legInsetX * 2 - L.legW * 0.6;
  const plankD = (L.legInsetZ * 1.78) / plankCount - 0.016 * S;
  const plankGeo = makeRoundedBox(plankSpanW, L.shelfThick, plankD, 0.007 * S, 1, 2.5);
  const shelfTopY = L.shelfY + 0.016 * S + L.shelfThick;
  for (let i = 0; i < plankCount; i++) {
    const pz = -L.legInsetZ * 0.78 + i * ((L.legInsetZ * 1.56) / (plankCount - 1));
    const plank = makeMesh(`bench_shelf_plank_${i + 1}`, plankGeo, matWoodMain);
    plank.position.set(0, L.shelfY + 0.016 * S + L.shelfThick * 0.5, pz);
    animGroup.add(plank);
  }
  plankGeo.dispose();

  // Lower shelf right: open parts crate with timber billets
  const crateW = 0.34 * S, crateH = 0.14 * S, crateD = 0.28 * S;
  const crateX = L.legInsetX * 0.46;
  const supplyCrate = markNamedPart(makeMesh(
    'bench_supply_crate',
    makeRecessedPanel(crateW, crateH, crateD, 0.020 * S, crateH * 0.74, 0.006 * S, { upAxis: '+y' }),
    matWoodDark
  ));
  supplyCrate.position.set(crateX, shelfTopY + crateH * 0.5 - 0.004 * S, 0.02 * S);
  supplyCrate.rotation.y = -0.08 + (rand() - 0.5) * 0.04;
  animGroup.add(supplyCrate);

  const billetGeo = makeRoundedBox(0.056 * S, 0.044 * S, 0.19 * S, 0.006 * S, 1, 2.5);
  for (let bi = 0; bi < 3; bi++) {
    const billet = makeMesh(`bench_crate_billet_${bi + 1}`, billetGeo, matWoodMain);
    billet.position.set(crateX + (bi - 1) * 0.072 * S, shelfTopY + 0.068 * S, 0.02 * S);
    billet.rotation.set(0.18, -0.08 + (bi - 1) * 0.06, 0);
    animGroup.add(billet);
  }
  billetGeo.dispose();

  // Lower shelf left: pyramid-stacked turned oak logs (exact analytic spacing)
  const rLog = 0.042 * S;
  const logLen = 0.36 * S;
  const logX = -L.legInsetX * 0.44;
  const logGeo = makeLatheProfile([[0, -logLen * 0.5], [rLog, -logLen * 0.5], [rLog * 0.96, 0], [rLog, logLen * 0.5], [0, logLen * 0.5]], 10);
  const logPositions = [
    [logX, shelfTopY + rLog - 0.004 * S, -rLog * 1.04],
    [logX, shelfTopY + rLog - 0.004 * S, rLog * 1.04],
    [logX, shelfTopY + rLog + rLog * Math.sqrt(3) - 0.004 * S, 0]
  ];
  logPositions.forEach(([lx, ly, lz], idx) => {
    const logMesh = makeMesh(`bench_lumber_log_${idx + 1}`, logGeo, idx === 2 ? matWoodDark : matWoodMain);
    logMesh.rotation.z = Math.PI * 0.5;
    logMesh.position.set(lx, ly, lz);
    animGroup.add(logMesh);
  });
  logGeo.dispose();

  // 5. Articulated Sliding Tool Drawer (Zeroed Pivot + Prismatic Slide Offset)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [drawerCenterX, apronY, L.legInsetZ + 0.016 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh(
    'bench_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
    matWoodMain
  ));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);

  const drawerFront = makeMesh(
    'bench_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.008 * S, 2, smooth)),
    matWoodMain
  );
  drawerFront.position.set(0, 0, 0.008 * S);

  const drawerPull = makeMesh(
    'bench_drawer_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.024 * S, 0.026 * S, 0.007 * S, 1, 2.5)),
    matBrass
  );
  drawerPull.position.set(0, 0, 0.028 * S);

  // Interior drawer tools (visible when drawer slides open)
  const drawerChiselBlade = makeMesh('bench_drawer_chisel_blade', makeRoundedBox(0.022 * S, 0.008 * S, 0.14 * S, 0.003 * S, 1, 2.5), matIron);
  drawerChiselBlade.position.set(-0.08 * S, -0.024 * S, -0.22 * S);
  const drawerChiselHandle = makeMesh('bench_drawer_chisel_handle', makeRoundedBox(0.028 * S, 0.024 * S, 0.11 * S, 0.008 * S, 1, 2.4), matWoodDark);
  drawerChiselHandle.position.set(-0.08 * S, -0.020 * S, -0.11 * S);
  const drawerRuler = makeMesh('bench_drawer_ruler', makeRoundedBox(0.032 * S, 0.006 * S, 0.28 * S, 0.002 * S, 1, 2.6), matBrass);
  drawerRuler.position.set(0.09 * S, -0.026 * S, -0.24 * S);
  drawerRuler.rotation.y = 0.09;

  drawerOff.add(drawerBox, drawerFront, drawerPull, drawerChiselBlade, drawerChiselHandle, drawerRuler);

  // 6. Articulated Front-Left Woodworking Vise (Zeroed Pivot + Prismatic Slide Offset)
  const viseX = -L.legInsetX + 0.22 * S;
  const viseY = L.benchH - L.topThick * 0.5 - 0.028 * S;
  const viseAnchorZ = L.benchD * 0.5 + 0.006 * S;

  const viseCollar = makeMesh(
    'bench_vise_collar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.viseW * 0.86, L.viseH * 0.82, 0.018 * S, 0.005 * S, 1, 2.5)),
    matIron
  );
  viseCollar.position.set(viseX, viseY, viseAnchorZ - 0.004 * S);
  animGroup.add(viseCollar);

  const visePivot = markNamedPart(mountPivotAtLocal('vise_jaw_pivot', animGroup, [viseX, viseY, viseAnchorZ], {
    role: 'vise_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.viseStroke] },
    defaultOpenRatio: openAmount
  }));
  const viseOff = makeOffsetGroup(visePivot, 'vise_slide_offset', { pos: [0, 0, openAmount * L.viseStroke] });

  const viseJaw = markNamedPart(makeMesh(
    'bench_vise_jaw',
    bakeConvexEdgeHighlight(makeRoundedBox(L.viseW, L.viseH, L.viseThick, 0.010 * S, 2, smooth)),
    matWoodDark
  ));
  viseJaw.position.set(0, 0, L.viseThick * 0.5 + 0.008 * S);

  const viseBossGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.024 * S, 0.036 * S], [0.018 * S, 0.056 * S], [0, 0.056 * S]], 10);
  const viseBoss = makeMesh('bench_vise_boss', viseBossGeo, matIron);
  viseBoss.rotation.x = Math.PI * 0.5;
  viseBoss.position.set(0, 0, L.viseThick + 0.004 * S);
  viseBossGeo.dispose();

  const viseScrewLen = L.viseStroke + 0.14 * S;
  const viseScrewGeo = makeLatheProfile([[0, -viseScrewLen], [0.012 * S, -viseScrewLen], [0.012 * S, 0.04 * S], [0, 0.04 * S]], 8);
  const viseScrew = makeMesh('bench_vise_screw', viseScrewGeo, matIron);
  viseScrew.rotation.x = Math.PI * 0.5;
  viseScrew.position.set(0, 0, 0.01 * S);
  viseScrewGeo.dispose();

  const tommyBar = makeMesh('bench_vise_tommy_bar', makeRoundedBox(0.18 * S, 0.014 * S, 0.014 * S, 0.006 * S, 1, 2.5), matBrass);
  tommyBar.position.set(0, 0, L.viseThick + 0.048 * S);
  tommyBar.rotation.z = 0.24;

  const rCap = 0.014 * S;
  const capBallGeo = new THREE.SphereGeometry(rCap, 8, 6);
  for (const sgn of [-1, 1]) {
    const capBall = makeMesh(`bench_vise_cap_${sgn > 0 ? 'l' : 'r'}`, capBallGeo, matBrass);
    capBall.position.set(sgn * 0.088 * S * Math.cos(0.24), sgn * 0.088 * S * Math.sin(0.24), L.viseThick + 0.048 * S);
    viseOff.add(capBall);
    makeStrutBetween(
      `bench_vise_guide_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * L.viseW * 0.34, 0, 0.016 * S],
      [sgn * L.viseW * 0.34, 0, -(L.viseStroke + 0.10 * S)],
      0.008 * S, matIron, { parent: viseOff, embed: 0.012 * S }
    );
  }
  capBallGeo.dispose();
  viseOff.add(viseJaw, viseBoss, viseScrew, tommyBar);

  // 7. Tabletop Crafting Props (Mallet, Mini Anvil, Bench Dogs)
  const malletX = L.benchW * 0.25;
  const malletZ = 0.14 * S;
  const malletGroup = K.makeGroup('bench_mallet_group');
  malletGroup.position.set(malletX, L.benchH, malletZ);
  malletGroup.rotation.y = -0.38;
  const malletHead = markNamedPart(makeMesh(
    'bench_mallet_head',
    bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.072 * S, 0.078 * S, 0.011 * S, 2, smooth, 0.94)),
    matWoodDark
  ));
  malletHead.position.set(0, 0.036 * S, -0.09 * S);
  const malletHandle = makeMesh(
    'bench_mallet_handle',
    makeRoundedBox(0.026 * S, 0.022 * S, 0.24 * S, 0.008 * S, 1, 2.4),
    matWoodMain
  );
  malletHandle.position.set(0, 0.026 * S, 0.02 * S);
  malletHandle.rotation.x = 0.08;
  malletGroup.add(malletHead, malletHandle);
  animGroup.add(malletGroup);

  const anvilX = L.benchW * 0.36;
  const anvilZ = -0.10 * S;
  const anvilPts = [
    [-0.075 * S, 0], [0.075 * S, 0], [0.055 * S, 0.038 * S],
    [0.088 * S, 0.072 * S], [0.125 * S, 0.092 * S], [0.072 * S, 0.102 * S],
    [-0.088 * S, 0.102 * S], [-0.082 * S, 0.068 * S], [-0.052 * S, 0.038 * S]
  ];
  const anvilMesh = markNamedPart(makeMesh(
    'bench_mini_anvil',
    bakeConvexEdgeHighlight(makeBeveledExtrude(anvilPts, 0.076 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 })),
    matIron
  ));
  anvilMesh.position.set(anvilX, L.benchH - 0.004 * S, anvilZ);
  anvilMesh.rotation.y = 0.26;
  animGroup.add(anvilMesh);

  const dogGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.034 * S, 0.026 * S, 0.005 * S, 1, 2.5));
  for (let di = 0; di < 2; di++) {
    const dog = makeMesh(`bench_brass_dog_${di + 1}`, dogGeo, matBrass);
    dog.position.set(viseX + (di - 0.5) * 0.16 * S, L.benchH + 0.012 * S, L.benchD * 0.5 - 0.075 * S);
    animGroup.add(dog);
  }
  dogGeo.dispose();

  // Helper: build compact brass workshop lantern at a given anchor
  const buildLanternAt = (parentNode, posXYZ, isHanging) => {
    const lGroup = K.makeGroup('bench_lantern_group');
    lGroup.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
    const lBase = makeMesh('bench_lantern_base', makeLatheProfile([[0, 0], [0.058 * S, 0], [0.052 * S, 0.024 * S], [0.044 * S, 0.030 * S], [0, 0.030 * S]], 10), matBrass);
    const lGlass = makeMesh('bench_lantern_glass', makeLatheProfile([[0.040 * S, 0.028 * S], [0.048 * S, 0.086 * S], [0.040 * S, 0.144 * S]], 10), matGlass, false);
    const lCore = makeMesh('bench_lantern_core', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
    lCore.position.set(0, 0.086 * S, 0);
    const lHood = makeMesh('bench_lantern_hood', makeLatheProfile([[0, 0.140 * S], [0.064 * S, 0.142 * S], [0.042 * S, 0.172 * S], [0.018 * S, 0.190 * S], [0, 0.194 * S]], 10), matIron);
    lGroup.add(lBase, lGlass, lCore, lHood);
    for (let ci = 0; ci < 4; ci++) {
      const ang = ci * Math.PI * 0.5 + Math.PI * 0.25;
      const cx = Math.cos(ang) * 0.049 * S;
      const cz = Math.sin(ang) * 0.049 * S;
      makeStrutBetween(`bench_lantern_cage_${ci + 1}`, [cx, 0.024 * S, cz], [cx, 0.146 * S, cz], 0.004 * S, matBrass, { parent: lGroup, embed: 0.006 * S });
    }
    if (isHanging) {
      const ring = makeMesh('bench_lantern_ring', new THREE.TorusGeometry(0.018 * S, 0.004 * S, 6, 12), matBrass);
      ring.position.set(0, 0.206 * S, 0);
      lGroup.add(ring);
    }
    parentNode.add(lGroup);
  };

  // 8. Optional Rear Pegboard Tool Rack + Hanging Tools + Cantilevered Brass Lantern
  if (hasToolRack) {
    const rackZ = -L.benchD * 0.5 + 0.055 * S;
    const postGeo = makeRoundedBox(0.056 * S, L.rackH + 0.02 * S, 0.056 * S, 0.010 * S, 2, smooth);
    for (const sgn of [-1, 1]) {
      const rp = markNamedPart(makeMesh(`rack_post_${sgn > 0 ? 'l' : 'r'}`, postGeo, matWoodDark));
      rp.position.set(sgn * (L.rackW * 0.5 - 0.02 * S), L.benchH + L.rackH * 0.5 - 0.01 * S, rackZ);
      animGroup.add(rp);
    }
    postGeo.dispose();

    const pegboard = markNamedPart(makeMesh(
      'rack_pegboard',
      makeRecessedPanel(L.rackW - 0.08 * S, L.rackH - 0.10 * S, L.rackD, 0.026 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }),
      matWoodMain
    ));
    pegboard.position.set(0, L.benchH + L.rackH * 0.5 + 0.01 * S, rackZ);
    animGroup.add(pegboard);

    // Rear stiffening battens for BACK 3/4 detail
    const battenGeo = makeRoundedBox(L.rackW - 0.04 * S, 0.042 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    for (const [bi, by] of [[1, L.benchH + L.rackH * 0.28], [2, L.benchH + L.rackH * 0.74]]) {
      const batten = makeMesh(`rack_rear_batten_${bi}`, battenGeo, matWoodDark);
      batten.position.set(0, by, rackZ - L.rackD * 0.5 - 0.008 * S);
      animGroup.add(batten);
    }
    battenGeo.dispose();

    // Top shelf ledge + varnish jars
    const topShelf = markNamedPart(makeMesh(
      'rack_top_shelf',
      makeRoundedBox(L.rackW + 0.04 * S, 0.032 * S, 0.15 * S, 0.009 * S, 2, smooth),
      matWoodDark
    ));
    topShelf.position.set(0, L.benchH + L.rackH + 0.014 * S, rackZ + 0.042 * S);
    animGroup.add(topShelf);

    const jarGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.036 * S, 0.055 * S], [0.022 * S, 0.088 * S],
      [0.026 * S, 0.104 * S], [0, 0.104 * S]
    ], 10);
    for (const [ji, jx, jMat] of [[1, L.rackW * 0.24, matCloth], [2, L.rackW * 0.34, matBrass]]) {
      const jar = makeMesh(`rack_varnish_jar_${ji}`, jarGeo, jMat);
      jar.position.set(jx, L.benchH + L.rackH + 0.026 * S, rackZ + 0.055 * S);
      animGroup.add(jar);
    }
    jarGeo.dispose();

    // Hanging hand saw on pegboard
    const sawX = -L.rackW * 0.16;
    const sawY = L.benchH + L.rackH * 0.56;
    const sawZ = rackZ + L.rackD * 0.5 + 0.012 * S;
    const sawBlade = markNamedPart(makeMesh(
      'rack_handsaw_blade',
      bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.18 * S, -0.042 * S], [0.16 * S, -0.026 * S], [0.16 * S, 0.026 * S], [-0.18 * S, 0.042 * S]],
        0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
      )),
      matIron
    ));
    sawBlade.position.set(sawX, sawY, sawZ);
    const sawHandle = makeMesh('rack_handsaw_handle', makeRoundedBox(0.082 * S, 0.11 * S, 0.024 * S, 0.010 * S, 1, 2.4), matWoodDark);
    sawHandle.position.set(sawX - 0.19 * S, sawY, sawZ + 0.004 * S);
    animGroup.add(sawBlade, sawHandle);

    // Hanging steel hammer + brass pegs
    const hamX = L.rackW * 0.18;
    const hamY = L.benchH + L.rackH * 0.52;
    const hamHandle = makeMesh('rack_hammer_handle', makeRoundedBox(0.022 * S, 0.22 * S, 0.022 * S, 0.007 * S, 1, 2.4), matWoodDark);
    hamHandle.position.set(hamX, hamY - 0.06 * S, sawZ + 0.006 * S);
    const hamHead = makeMesh('rack_hammer_head', bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.036 * S, 0.034 * S, 0.007 * S, 1, 2.5)), matIron);
    hamHead.position.set(hamX, hamY + 0.045 * S, sawZ + 0.008 * S);
    animGroup.add(hamHandle, hamHead);

    const pegGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.5);
    for (const [pi, px, py] of [[1, sawX - 0.14 * S, sawY + 0.05 * S], [2, sawX + 0.12 * S, sawY + 0.035 * S], [3, hamX - 0.025 * S, hamY + 0.02 * S], [4, hamX + 0.025 * S, hamY + 0.02 * S]]) {
      const peg = makeMesh(`rack_tool_peg_${pi}`, pegGeo, matBrass);
      peg.position.set(px, py, rackZ + L.rackD * 0.5 + 0.008 * S);
      animGroup.add(peg);
    }
    pegGeo.dispose();

    // Cantilevered iron arm + hanging warm workshop lantern on upper-left rack post
    const armX = -L.rackW * 0.5 + 0.02 * S;
    const armBaseY = L.benchH + L.rackH - 0.04 * S;
    const armPts = [
      [armX, armBaseY, rackZ],
      [armX, armBaseY + 0.14 * S, rackZ + 0.08 * S],
      [armX + 0.04 * S, armBaseY + 0.17 * S, rackZ + 0.22 * S],
      [armX + 0.04 * S, armBaseY + 0.12 * S, rackZ + 0.26 * S]
    ];
    const lanternArm = makeMesh('rack_lantern_arm', makeTaperedTube(armPts, [0.012 * S, 0.010 * S, 0.009 * S, 0.008 * S], 12, 8), matIron);
    animGroup.add(lanternArm);
    buildLanternAt(animGroup, [armX + 0.04 * S, armBaseY - 0.088 * S, rackZ + 0.26 * S], true);
  } else {
    // Tabletop lantern fallback when tool rack is hidden so nightMode stays active
    buildLanternAt(animGroup, [-L.benchW * 0.36, L.benchH - 0.002 * S, -L.benchD * 0.28], false);
  }

  rivetGeo.dispose();

  // 9. Standard Sockets & Physics Collider
  addSocket('tabletop_center', animGroup, [0, L.benchH, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('slot_1', animGroup, [L.benchW * 0.34, L.benchH, 0.12 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addSocket(
    'top_stack',
    animGroup,
    [0, hasToolRack ? L.benchH + L.rackH + 0.030 * S : L.benchH, hasToolRack ? -L.benchD * 0.5 + 0.097 * S : -0.14 * S],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_workbench_body',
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