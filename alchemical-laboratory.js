// Asset: alchemical_laboratory | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Role: Interactive alchemical crafting workbench with alembic distillation rig, sliding reagent drawer & hinged coffer

export const meta = {
  id: 'alchemical_laboratory',
  name: 'Alchemical Laboratory',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'openable_container', 'customizable_colorway'],
  sceneTags: ['alchemy', 'laboratory', 'crafting', 'potion', 'brewing', 'fantasy', 'station'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front-left slate work area for placing grimoires, bowls, or active ingredients',
    slot_2: 'Front-right work area beside the receiving flask for freshly brewed potions',
    interior_socket: 'Inside the sliding apothecary drawer for storing rare reagents',
    top_stack: 'Top center of the hinged reagent coffer lid for small props or candles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_elixir',
      options: ['emerald_elixir', 'crimson_philosopher', 'sapphire_arcane']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    benchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.15,
      max: 1.65,
      step: 0.05
    },
    hasReagentRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    drawerOpen: {
      type: 'number',
      group: 'state',
      default: 0.15,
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Emerald Alembic Bench',
      values: { colorway: 'emerald_elixir', accentColor: '', benchWidth: 1.38, hasReagentRack: true, drawerOpen: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Table',
      values: { colorway: 'crimson_philosopher', accentColor: '', benchWidth: 1.15, hasReagentRack: false, drawerOpen: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Arcane Apothecary',
      values: { colorway: 'sapphire_arcane', accentColor: '', benchWidth: 1.65, hasReagentRack: true, drawerOpen: 0.6, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Midnight Distillation',
      values: { colorway: 'sapphire_arcane', accentColor: '#00E5FF', benchWidth: 1.42, hasReagentRack: true, drawerOpen: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Crimson Workstation',
      values: { colorway: 'crimson_philosopher', accentColor: '#FF9E2C', benchWidth: 1.50, hasReagentRack: false, drawerOpen: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'alchemical_potion_rack',
    'brass_distillation_alembic',
    'apothecary_herb_grinder',
    'arcane_reagent_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_elixir', 'crimson_philosopher', 'sapphire_arcane'], 'emerald_elixir');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const benchWidth = clamp(options.benchWidth, 1.15, 1.65, 1.38);
  const hasReagentRack = options.hasReagentRack !== undefined ? Boolean(options.hasReagentRack) : true;
  const drawerOpen = clamp(options.drawerOpen, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, benchWidth, hasReagentRack, drawerOpen, nightMode, scale: scaleVal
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
    emerald_elixir:      { wood: '#7D5130', slate: '#4B525E', brass: '#D4A24C', iron: '#383F4A', leather: '#5A3624', elixir: '#2EE67A', altElixir: '#FF9E2C', ember: '#FF8C24' },
    crimson_philosopher: { wood: '#6B3E26', slate: '#504A54', brass: '#E0AC48', iron: '#3A353D', leather: '#4D232A', elixir: '#FF3B6B', altElixir: '#FFCA3A', ember: '#FF6B2B' },
    sapphire_arcane:     { wood: '#58443A', slate: '#444E61', brass: '#C8A862', iron: '#2F3747', leather: '#2E3B59', elixir: '#00D9FF', altElixir: '#B85CFF', ember: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_elixir;
  const elixirHex = resolveHex(accentColor, pal.elixir);

  const S = scaleVal;
  const benchW = benchWidth * S;
  const benchD = 0.72 * S;
  const benchH = 0.84 * S;
  const topThick = 0.066 * S;
  const apronH = 0.20 * S;
  const apronTopY = benchH - topThick;
  const apronBotY = apronTopY - apronH;
  const shelfY = 0.20 * S;
  const shelfThick = 0.040 * S;
  const legW = 0.072 * S;
  const footH = 0.040 * S;
  const drawerW = benchW * 0.42;
  const drawerH = apronH * 0.66;
  const drawerD = benchD * 0.58;
  const drawerSlideMax = 0.22 * S;
  const cofferW = 0.25 * S;
  const cofferD = 0.18 * S;
  const cofferH = 0.092 * S;
  const cofferX = -benchW * 0.34;
  const cofferZ = benchD * 0.19;
  const rackD = 0.17 * S;
  const rackH = 0.56 * S;
  const rackZ = -benchD * 0.5 + rackD * 0.5 + 0.020 * S;
  const alembicX = 0.05 * S;
  const alembicZ = 0.02 * S;
  const receiverX = benchW * 0.31;
  const receiverZ = 0.06 * S;

  const L = strictLayout({
    S, benchW, benchD, benchH, topThick, apronH, apronTopY, apronBotY,
    shelfY, shelfThick, legW, footH, drawerW, drawerH, drawerD, drawerSlideMax,
    cofferW, cofferD, cofferH, cofferX, cofferZ, rackD, rackH, rackZ,
    alembicX, alembicZ, receiverX, receiverZ, hasReagentRack
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matWood = makeMat('mat_lab_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matSlate = makeMat('mat_lab_slate', 'stone_mineral', {
    color: pal.slate, roughness: 0.86, metalness: 0.03, microTexture: true, microKind: 'stone'
  });
  const matBrass = makeMat('mat_lab_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_lab_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matLeather = makeMat('mat_lab_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matCork = makeMat('mat_lab_cork', 'cloth_accent', {
    color: '#D9B98B', roughness: 0.84, metalness: 0.01, microTexture: true, microKind: 'cork'
  });
  const matGlass = makeMat('mat_lab_glass', 'glass_clear', {
    color: '#B8ECFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matElixir = makeMat('mat_lab_elixir', 'emissive_core', {
    color: elixirHex, roughness: 0.14, metalness: 0.10,
    emissive: elixirHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
    dayEmissive: elixirHex, dayEmissiveIntensity: 0.28,
    nightEmissive: elixirHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matElixirAlt = makeMat('mat_lab_elixir_alt', 'emissive_core', {
    color: pal.altElixir, roughness: 0.16, metalness: 0.08,
    emissive: pal.altElixir, emissiveIntensity: nightMode ? 0.95 : 0.18,
    dayEmissive: pal.altElixir, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.altElixir, nightEmissiveIntensity: 0.95
  });
  const matEmber = makeMat('mat_lab_ember', 'emissive_core', {
    color: pal.ember, roughness: 0.20, metalness: 0.05,
    emissive: pal.ember, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.35,
    nightEmissive: pal.ember, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_elixir;
    const eHex = rHex(applied.accentColor, p.elixir);
    if (matByName.mat_lab_wood) matByName.mat_lab_wood.color.set(p.wood);
    if (matByName.mat_lab_slate) matByName.mat_lab_slate.color.set(p.slate);
    if (matByName.mat_lab_brass) matByName.mat_lab_brass.color.set(p.brass);
    if (matByName.mat_lab_iron) matByName.mat_lab_iron.color.set(p.iron);
    if (matByName.mat_lab_leather) matByName.mat_lab_leather.color.set(p.leather);
    if (matByName.mat_lab_elixir) {
      matByName.mat_lab_elixir.color.set(eHex);
      setDayEmissive(matByName.mat_lab_elixir, eHex, 0.28);
      setNightEmissive(matByName.mat_lab_elixir, eHex, 1.35);
    }
    if (matByName.mat_lab_elixir_alt) {
      matByName.mat_lab_elixir_alt.color.set(p.altElixir);
      setDayEmissive(matByName.mat_lab_elixir_alt, p.altElixir, 0.18);
      setNightEmissive(matByName.mat_lab_elixir_alt, p.altElixir, 0.95);
    }
    if (matByName.mat_lab_ember) {
      matByName.mat_lab_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_lab_ember, p.ember, 0.35);
      setNightEmissive(matByName.mat_lab_ember, p.ember, 1.45);
    }
  });

  // 1. Primary Workbench Frame, Slate Slab, Legs & Back Bracing
  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.topThick, L.benchD, 0.015 * S, 2, smoothVal));
  const slabMesh = markNamedPart(makeMesh('bench_slate_top', slabGeo, matSlate));
  slabMesh.position.set(0, L.benchH - L.topThick * 0.5, 0);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  const apronW = L.benchW - L.legW * 1.1;
  const apronD = L.benchD - L.legW * 1.1;
  const apronGeo = makeRecessedPanel(apronW, L.apronH, apronD, 0.052 * S, L.drawerD * 0.82, 0.012 * S, { upAxis: '+z' });
  const apronMesh = markNamedPart(makeMesh('bench_apron_body', apronGeo, matWood));
  apronMesh.position.set(0, L.apronBotY + L.apronH * 0.5, 0);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const shelfGeo = makeRoundedBox(apronW - 0.016 * S, L.shelfThick, apronD - 0.016 * S, 0.010 * S, 2, smoothVal);
  const shelfMesh = markNamedPart(makeMesh('bench_lower_shelf', shelfGeo, matWood));
  shelfMesh.position.set(0, L.shelfY, 0);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const legH = L.apronTopY - L.footH + 0.014 * S;
  const legGeo = makeRoundedBox(L.legW, legH, L.legW, 0.012 * S, 2, smoothVal, 1.06);
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW * 1.24, L.footH, L.legW * 1.24, 0.010 * S, 2, 2.5, 0.88));
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.topThick + 0.014 * S, 0.088 * S, 0.012 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  const legX = L.benchW * 0.5 - L.legW * 0.65;
  const legZ = L.benchD * 0.5 - L.legW * 0.65;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`bench_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * legX, L.footH * 0.5, sz * legZ);
      animGroup.add(foot);

      const leg = makeMesh(`bench_leg_${tag}`, legGeo, matWood);
      leg.position.set(sx * legX, L.footH + legH * 0.5 - 0.004 * S, sz * legZ);
      animGroup.add(leg);

      const cap = makeMesh(`bench_corner_cap_${tag}`, cornerCapGeo, matBrass);
      cap.position.set(sx * (L.benchW * 0.5 - 0.036 * S), L.benchH - L.topThick * 0.5, sz * (L.benchD * 0.5 - 0.036 * S));
      animGroup.add(cap);

      const rivet = makeMesh(`bench_corner_rivet_${tag}`, rivetGeo, matIron);
      rivet.position.set(sx * (L.benchW * 0.5 - 0.018 * S), L.benchH - L.topThick * 0.5, sz * (L.benchD * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }
  }
  legGeo.dispose(); footGeo.dispose(); cornerCapGeo.dispose(); rivetGeo.dispose();

  // Back structural X-brace & rear carved panel for back_34 richness
  animGroup.add(makeStrutBetween('bench_back_brace_1', [-legX, L.shelfY + 0.02 * S, -legZ], [legX, L.apronBotY + 0.02 * S, -legZ], 0.014 * S, matIron, { embed: 0.015 * S }));
  animGroup.add(makeStrutBetween('bench_back_brace_2', [legX, L.shelfY + 0.02 * S, -legZ], [-legX, L.apronBotY + 0.02 * S, -legZ], 0.014 * S, matIron, { embed: 0.015 * S }));
  const backPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW * 0.36, L.apronH * 0.56, 0.018 * S, 0.005 * S, 1, 2.5));
  const backPlaque = makeMesh('bench_back_plaque', backPlaqueGeo, matBrass);
  backPlaque.position.set(0, L.apronBotY + L.apronH * 0.5, -apronD * 0.5 - 0.008 * S);
  animGroup.add(backPlaque);
  backPlaqueGeo.dispose();

  // Circular transmutation rune decal on slate tabletop
  const matRuneDecal = makeCanvasDecal('mat_lab_rune_circle', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const x = cx + Math.cos(a) * rad * 0.76;
      const y = cy + Math.sin(a) * rad * 0.76;
      if (i === 0) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
    }
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE08A';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AETHER', cx, cy, rad * 1.2);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.32 });

  mountSurfaceDecal('bench_transmutation_circle', slabMesh, matRuneDecal, [0.34 * S, 0.34 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [L.alembicX, -L.alembicZ],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Articulated Sliding Apothecary Drawer (prismatic_slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_reagent_pivot',
    animGroup,
    [0, L.apronBotY + L.apronH * 0.5, apronD * 0.5],
    {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.drawerSlideMax] },
      defaultOpenRatio: drawerOpen
    }
  ));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, drawerOpen * L.drawerSlideMax]
  });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.72, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('drawer_reagent_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5 + 0.012 * S);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.016 * S, 0.024 * S, 0.006 * S, 2, 2.4));
  const drawerFront = makeMesh('drawer_front_face', drawerFrontGeo, matWood);
  drawerFront.position.set(0, 0, 0.012 * S);
  drawerOffset.add(drawerFront);
  drawerFrontGeo.dispose();

  const pullPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const pullPlate = makeMesh('drawer_pull_plate', pullPlateGeo, matBrass);
  pullPlate.position.set(0, 0, 0.024 * S);
  drawerOffset.add(pullPlate);
  pullPlateGeo.dispose();

  const pullRing = makeMesh('drawer_pull_ring', new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 14), matBrass);
  pullRing.position.set(0, -0.008 * S, 0.036 * S);
  pullRing.rotation.x = 0.25;
  drawerOffset.add(pullRing);

  // Reagent vials nestled inside the sliding drawer
  const miniVialGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.055 * S], [0.012 * S, 0.072 * S], [0.014 * S, 0.088 * S], [0, 0.088 * S]
  ], 10);
  const miniCorkGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.012 * S, 0.018 * S], [0, 0.018 * S]], 8);
  for (const [vIdx, vx] of [[-0.085, 1], [0, 2], [0.085, 3]]) {
    const vial = makeMesh(`drawer_vial_${vx}`, miniVialGeo, vx === 2 ? matElixir : matElixirAlt);
    vial.position.set(vIdx * S, -L.drawerH * 0.14, -0.095 * S);
    vial.rotation.z = Math.PI * 0.48;
    vial.rotation.y = (rand() - 0.5) * 0.25;
    drawerOffset.add(vial);
    const cork = makeMesh(`drawer_vial_cork_${vx}`, miniCorkGeo, matCork);
    cork.position.set(vIdx * S - 0.088 * S, -L.drawerH * 0.14, -0.095 * S);
    cork.rotation.z = Math.PI * 0.48;
    drawerOffset.add(cork);
  }
  miniVialGeo.dispose(); miniCorkGeo.dispose();

  // 3. Articulated Hinged Reagent Coffer (left-front wing, clear of rear rack)
  const cofferBaseGeo = makeRecessedPanel(L.cofferW, L.cofferH, L.cofferD, 0.018 * S, L.cofferH * 0.72, 0.006 * S, { upAxis: '+y' });
  const cofferBase = markNamedPart(makeMesh('reagent_coffer_base', cofferBaseGeo, matLeather));
  cofferBase.position.set(L.cofferX, L.benchH + L.cofferH * 0.5 - 0.005 * S, L.cofferZ);
  animGroup.add(cofferBase);
  cofferBaseGeo.dispose();

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  for (const [ci, cx, cz] of [[1, -0.048, 0.01], [2, 0.042, -0.015]]) {
    const shard = makeMesh(`coffer_crystal_${ci}`, crystalGeo, ci === 1 ? matElixir : matElixirAlt, false);
    shard.position.set(L.cofferX + cx * S, L.benchH + L.cofferH * 0.52, L.cofferZ + cz * S);
    shard.rotation.set(0.35 * ci, 0.6 * ci, 0.2 * ci);
    animGroup.add(shard);
  }
  crystalGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal(
    'lid_pivot',
    animGroup,
    [L.cofferX, L.benchH + L.cofferH - 0.005 * S, L.cofferZ - L.cofferD * 0.5],
    {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-85, 0] },
      defaultOpenRatio: drawerOpen
    }
  ));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-drawerOpen * 1.25, 0, 0] });

  const lidH = 0.032 * S;
  const lidArch = 0.026 * S;
  const cofferLidGeo = makeVaultedChestBox(L.cofferW, L.cofferW * 1.02, lidH, L.cofferD, L.cofferD * 1.02, lidArch, {
    hollow: true, wallThickness: 0.012 * S
  });
  const cofferLid = markNamedPart(makeMesh('reagent_coffer_lid', cofferLidGeo, matLeather));
  cofferLid.position.set(0, lidH * 0.5, L.cofferD * 0.5);
  lidOffset.add(cofferLid);
  cofferLidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.022 * S, 0.024 * S, lidH + 0.008 * S, L.cofferD + 0.010 * S, L.cofferD + 0.012 * S, lidArch + 0.007 * S,
    { hollow: true, wallThickness: 0.010 * S }
  ));
  for (const [bi, bx] of [[1, -L.cofferW * 0.28], [2, L.cofferW * 0.28]]) {
    const band = makeMesh(`coffer_lid_band_${bi}`, lidBandGeo, matBrass);
    band.position.set(bx, lidH * 0.5, L.cofferD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // 4. Hero Centerpiece: Alembic Distillation Rig, Spirit Burner & Receiving Flask
  const rTripod = 0.095 * S;
  const tripodTopY = L.benchH + 0.145 * S;
  const tripodRing = markNamedPart(makeMesh('alembic_tripod_ring', new THREE.TorusGeometry(rTripod, 0.011 * S, 8, 18), matIron));
  tripodRing.rotation.x = Math.PI * 0.5;
  tripodRing.position.set(L.alembicX, tripodTopY, L.alembicZ);
  animGroup.add(tripodRing);

  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + 0.4;
    const pTop = [L.alembicX + Math.cos(ang) * rTripod, tripodTopY, L.alembicZ + Math.sin(ang) * rTripod];
    const pBot = [L.alembicX + Math.cos(ang) * (rTripod * 1.28), L.benchH - 0.006 * S, L.alembicZ + Math.sin(ang) * (rTripod * 1.28)];
    animGroup.add(makeStrutBetween(`alembic_tripod_leg_${i + 1}`, pBot, pTop, 0.010 * S, matIron, { embed: 0.008 * S }));
  }

  // Spirit burner & glowing ember flame beneath boiler
  const burnerGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.072 * S, 0.016 * S], [0.056 * S, 0.048 * S], [0.036 * S, 0.056 * S], [0, 0.056 * S]
  ], 14);
  const burnerMesh = markNamedPart(makeMesh('alembic_spirit_burner', burnerGeo, matBrass));
  burnerMesh.position.set(L.alembicX, L.benchH - 0.004 * S, L.alembicZ);
  animGroup.add(burnerMesh);
  burnerGeo.dispose();

  const flameGeo = makeFaceted(makeLatheProfile([
    [0, 0], [0.026 * S, 0.012 * S], [0.030 * S, 0.030 * S], [0.014 * S, 0.056 * S], [0, 0.072 * S]
  ], 8));
  const flameMesh = makeMesh('alembic_burner_flame', flameGeo, matEmber, false);
  flameMesh.position.set(L.alembicX, L.benchH + 0.048 * S, L.alembicZ);
  animGroup.add(flameMesh);
  flameGeo.dispose();

  // Boiling flask (glass outer shell + glowing elixir core_pivot)
  const boilerBaseY = tripodTopY - 0.018 * S;
  const boilerGlassGeo = makeLatheProfile([
    [0, 0], [0.065 * S, 0.012 * S], [0.112 * S, 0.068 * S], [0.116 * S, 0.124 * S],
    [0.088 * S, 0.175 * S], [0.046 * S, 0.210 * S], [0.046 * S, 0.246 * S], [0, 0.246 * S]
  ], 18);
  const boilerGlass = markNamedPart(makeMesh('alembic_boiler_glass', boilerGlassGeo, matGlass, false));
  boilerGlass.position.set(L.alembicX, boilerBaseY, L.alembicZ);
  animGroup.add(boilerGlass);
  boilerGlassGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.alembicX, boilerBaseY + 0.075 * S, L.alembicZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
  }));
  const boilerLiquidGeo = makeLatheProfile([
    [0, -0.064 * S], [0.058 * S, -0.054 * S], [0.098 * S, -0.005 * S], [0.100 * S, 0.036 * S], [0, 0.036 * S]
  ], 16);
  const boilerLiquid = markNamedPart(makeMesh('alembic_elixir_core', boilerLiquidGeo, matElixir, false));
  corePivot.add(boilerLiquid);
  boilerLiquidGeo.dispose();

  // Brass alembic helmet dome atop boiling flask
  const domeBaseY = boilerBaseY + 0.232 * S;
  const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.060 * S, 0.022 * S], [0.050 * S, 0.036 * S],
    [0.088 * S, 0.085 * S], [0.078 * S, 0.145 * S], [0.034 * S, 0.188 * S], [0, 0.200 * S]
  ], 16));
  const domeMesh = markNamedPart(makeMesh('alembic_brass_dome', domeGeo, matBrass));
  domeMesh.position.set(L.alembicX, domeBaseY, L.alembicZ);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  // Sweeping copper/brass swan-neck condenser coil to receiving flask
  const rx = L.receiverX;
  const rz = L.receiverZ;
  const coilPts = [
    [L.alembicX, domeBaseY + 0.175 * S, L.alembicZ],
    [L.alembicX + 0.08 * S, domeBaseY + 0.245 * S, L.alembicZ],
    [(L.alembicX + rx) * 0.52, domeBaseY + 0.210 * S, (L.alembicZ + rz) * 0.5 - 0.04 * S],
    [rx - 0.05 * S, domeBaseY + 0.095 * S, rz - 0.05 * S],
    [rx + 0.04 * S, domeBaseY + 0.020 * S, rz + 0.03 * S],
    [rx - 0.03 * S, L.benchH + 0.265 * S, rz + 0.04 * S],
    [rx, L.benchH + 0.190 * S, rz]
  ];
  const coilGeo = makeTaperedTube(coilPts, [0.022 * S, 0.018 * S, 0.015 * S, 0.014 * S, 0.013 * S, 0.012 * S, 0.011 * S], 28, 10);
  const coilMesh = markNamedPart(makeMesh('alembic_condenser_coil', coilGeo, matBrass));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  // Receiving Erlenmeyer flask + iron retort stand clamp
  const recvGlassGeo = makeLatheProfile([
    [0, 0], [0.078 * S, 0], [0.082 * S, 0.018 * S], [0.032 * S, 0.145 * S],
    [0.028 * S, 0.195 * S], [0.034 * S, 0.205 * S], [0, 0.205 * S]
  ], 16);
  const recvGlass = markNamedPart(makeMesh('receiver_flask_glass', recvGlassGeo, matGlass, false));
  recvGlass.position.set(rx, L.benchH - 0.004 * S, rz);
  animGroup.add(recvGlass);
  recvGlassGeo.dispose();

  const recvLiqGeo = makeLatheProfile([
    [0, 0.006 * S], [0.068 * S, 0.008 * S], [0.056 * S, 0.068 * S], [0, 0.068 * S]
  ], 14);
  const recvLiq = makeMesh('receiver_flask_liquid', recvLiqGeo, matElixirAlt, false);
  recvLiq.position.set(rx, L.benchH - 0.004 * S, rz);
  animGroup.add(recvLiq);
  recvLiqGeo.dispose();

  const standX = rx + 0.105 * S;
  const standZ = rz - 0.055 * S;
  const standBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.11 * S, 0.005 * S, 1, 2.5));
  const standBase = makeMesh('retort_stand_base', standBaseGeo, matIron);
  standBase.position.set(standX, L.benchH + 0.006 * S, standZ);
  animGroup.add(standBase);
  standBaseGeo.dispose();
  animGroup.add(makeStrutBetween('retort_stand_rod', [standX, L.benchH + 0.012 * S, standZ], [standX, L.benchH + 0.36 * S, standZ], 0.009 * S, matIron, { embed: 0.008 * S }));
  animGroup.add(makeStrutBetween('retort_clamp_arm', [standX, L.benchH + 0.175 * S, standZ], [rx, L.benchH + 0.175 * S, rz], 0.008 * S, matBrass, { embed: 0.008 * S }));

  // 5. Tabletop Mortar & Pestle + Lower Shelf Carboy Jugs & Supply Crate
  const mortarX = benchW * 0.36;
  const mortarZ = benchD * 0.26;
  const mortarGeo = makeLatheProfile([
    [0, 0], [0.054 * S, 0], [0.072 * S, 0.048 * S], [0.068 * S, 0.078 * S],
    [0.054 * S, 0.078 * S], [0.048 * S, 0.026 * S], [0, 0.022 * S]
  ], 14);
  const mortarMesh = markNamedPart(makeMesh('alchemy_mortar', mortarGeo, matSlate));
  mortarMesh.position.set(mortarX, L.benchH - 0.004 * S, mortarZ);
  animGroup.add(mortarMesh);
  mortarGeo.dispose();

  const pestleGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0.010 * S], [0.014 * S, 0.055 * S], [0.011 * S, 0.115 * S], [0, 0.125 * S]
  ], 10);
  const pestleMesh = makeMesh('alchemy_pestle', pestleGeo, matSlate);
  pestleMesh.position.set(mortarX - 0.010 * S, L.benchH + 0.018 * S, mortarZ);
  pestleMesh.rotation.set(0.18, 0.4, -0.52);
  animGroup.add(pestleMesh);
  pestleGeo.dispose();

  // Lower shelf carboys & reagent crate (sum-of-radii spaced)
  const shelfTopY = L.shelfY + L.shelfThick * 0.5 - 0.004 * S;
  const carboyGeo = makeLatheProfile([
    [0, 0], [0.105 * S, 0], [0.118 * S, 0.075 * S], [0.102 * S, 0.175 * S],
    [0.036 * S, 0.225 * S], [0.038 * S, 0.268 * S], [0, 0.268 * S]
  ], 16);
  const carboyLiqGeo = makeLatheProfile([
    [0, 0.010 * S], [0.095 * S, 0.012 * S], [0.104 * S, 0.075 * S], [0.092 * S, 0.135 * S], [0, 0.135 * S]
  ], 14);
  const carboyCorkGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.030 * S, 0.032 * S], [0, 0.032 * S]], 10);

  for (const [ci, cx, cz, useAlt] of [[1, -L.benchW * 0.28, 0.04 * S, false], [2, -L.benchW * 0.06, -0.04 * S, true]]) {
    const jug = markNamedPart(makeMesh(`shelf_carboy_${ci}`, carboyGeo, matGlass, false));
    jug.position.set(cx, shelfTopY, cz);
    animGroup.add(jug);
    const liq = makeMesh(`shelf_carboy_liq_${ci}`, carboyLiqGeo, useAlt ? matElixirAlt : matElixir, false);
    liq.position.set(cx, shelfTopY, cz);
    animGroup.add(liq);
    const ck = makeMesh(`shelf_carboy_cork_${ci}`, carboyCorkGeo, matCork);
    ck.position.set(cx, shelfTopY + 0.258 * S, cz);
    animGroup.add(ck);
  }
  carboyGeo.dispose(); carboyLiqGeo.dispose(); carboyCorkGeo.dispose();

  const crateW = 0.30 * S;
  const crateH = 0.20 * S;
  const crateD = 0.24 * S;
  const crateGeo = makeRoundedBox(crateW, crateH, crateD, 0.010 * S, 2, 2.4);
  const crateMesh = markNamedPart(makeMesh('shelf_reagent_crate', crateGeo, matWood));
  crateMesh.position.set(L.benchW * 0.25, shelfTopY + crateH * 0.5, 0.02 * S);
  crateMesh.rotation.y = -0.14;
  animGroup.add(crateMesh);
  crateGeo.dispose();

  // 6. Optional Tiered Apothecary Reagent Rack (structure knob)
  const rackGroup = makeGroup('reagent_rack_group');
  if (L.hasReagentRack) {
    animGroup.add(rackGroup);
    const rackW = L.benchW * 0.88;
    const postW = 0.048 * S;
    const postGeo = makeRoundedBox(postW, L.rackH, L.rackD, 0.008 * S, 2, smoothVal, 0.94);
    for (const [si, sx] of [['l', -1], ['r', 1]]) {
      const post = makeMesh(`rack_post_${si}`, postGeo, matWood);
      post.position.set(sx * (rackW * 0.5 - postW * 0.5), L.benchH + L.rackH * 0.5 - 0.006 * S, L.rackZ);
      rackGroup.add(post);

      const finial = makeMesh(`rack_finial_${si}`, new THREE.SphereGeometry(0.026 * S, 10, 8), matBrass);
      finial.position.set(sx * (rackW * 0.5 - postW * 0.5), L.benchH + L.rackH + 0.012 * S, L.rackZ);
      rackGroup.add(finial);
    }
    postGeo.dispose();

    const backBoardGeo = makeRoundedBox(rackW - postW * 1.9, L.rackH - 0.03 * S, 0.024 * S, 0.005 * S, 1, 2.4);
    const backBoard = markNamedPart(makeMesh('rack_backboard', backBoardGeo, matWood));
    backBoard.position.set(0, L.benchH + L.rackH * 0.5 - 0.006 * S, L.rackZ - L.rackD * 0.5 + 0.018 * S);
    rackGroup.add(backBoard);
    backBoardGeo.dispose();

    const rShelfGeo = makeRoundedBox(rackW - postW * 1.8, 0.028 * S, L.rackD - 0.022 * S, 0.006 * S, 1, 2.4);
    const railGeo = makeRoundedBox(rackW - postW * 1.8, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.4);
    const shelfYs = [L.benchH + 0.21 * S, L.benchH + 0.40 * S];
    for (const [idx, sy] of shelfYs.entries()) {
      const sh = makeMesh(`rack_shelf_${idx + 1}`, rShelfGeo, matWood);
      sh.position.set(0, sy, L.rackZ + 0.008 * S);
      rackGroup.add(sh);

      const rail = makeMesh(`rack_brass_rail_${idx + 1}`, railGeo, matBrass);
      rail.position.set(0, sy + 0.034 * S, L.rackZ + L.rackD * 0.5 - 0.014 * S);
      rackGroup.add(rail);
    }
    rShelfGeo.dispose(); railGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(rackW + 0.036 * S, 0.056 * S, L.rackD + 0.026 * S, 0.010 * S, 2, 2.5));
    const crownMesh = markNamedPart(makeMesh('rack_crown_header', crownGeo, matWood));
    crownMesh.position.set(0, L.benchH + L.rackH - 0.006 * S, L.rackZ);
    rackGroup.add(crownMesh);
    crownGeo.dispose();

    const matBannerDecal = makeCanvasDecal('mat_lab_banner_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B1F16';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F5D07A';
      ctx2d.font = 'bold 44px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('APOTHECARY', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.28 });

    mountSurfaceDecal('rack_crown_banner', crownMesh, matBannerDecal, [0.42 * S, 0.042 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: rackGroup
    });

    // Bottled elixirs arranged across the 2 shelves
    const bottleRoundGeo = makeLatheProfile([
      [0, 0], [0.034 * S, 0], [0.040 * S, 0.038 * S], [0.034 * S, 0.075 * S],
      [0.014 * S, 0.095 * S], [0.016 * S, 0.118 * S], [0, 0.118 * S]
    ], 12);
    const bottleTallGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.028 * S, 0.088 * S], [0.013 * S, 0.108 * S],
      [0.015 * S, 0.128 * S], [0, 0.128 * S]
    ], 12);
    const bCorkGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.013 * S, 0.018 * S], [0, 0.018 * S]], 8);

    const bottleSlots = [
      { sx: -0.34, sy: shelfYs[0], tall: false, mat: matElixir },
      { sx: -0.18, sy: shelfYs[0], tall: true, mat: matElixirAlt },
      { sx: 0.20, sy: shelfYs[0], tall: false, mat: matElixirAlt },
      { sx: 0.35, sy: shelfYs[0], tall: true, mat: matElixir },
      { sx: -0.28, sy: shelfYs[1], tall: true, mat: matElixirAlt },
      { sx: 0.00, sy: shelfYs[1], tall: false, mat: matElixir },
      { sx: 0.28, sy: shelfYs[1], tall: true, mat: matElixirAlt }
    ];
    for (const [bIdx, b] of bottleSlots.entries()) {
      const bx = b.sx * rackW;
      const by = b.sy + 0.012 * S;
      const bz = L.rackZ + 0.014 * S;
      const bMesh = makeMesh(`rack_potion_${bIdx + 1}`, b.tall ? bottleTallGeo : bottleRoundGeo, b.mat, false);
      bMesh.position.set(bx, by, bz);
      bMesh.rotation.y = (rand() - 0.5) * 0.6;
      bMesh.rotation.z = (rand() - 0.5) * 0.05;
      rackGroup.add(bMesh);

      const bCork = makeMesh(`rack_potion_cork_${bIdx + 1}`, bCorkGeo, matCork);
      bCork.position.set(bx, by + (b.tall ? 0.124 * S : 0.114 * S), bz);
      rackGroup.add(bCork);
    }
    bottleRoundGeo.dispose(); bottleTallGeo.dispose(); bCorkGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [-L.benchW * 0.14, L.benchH, L.benchD * 0.24], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });
  addSocket('slot_2', animGroup, [L.benchW * 0.20, L.benchH, L.benchD * 0.26], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', drawerOffset, [0, -L.drawerH * 0.08, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, lidH + lidArch, L.cofferD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([slabMesh, apronMesh, shelfMesh], {
    name: 'col_lab_bench',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasReagentRack) {
    addAutoCollider(rackGroup, {
      name: 'col_lab_rack',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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