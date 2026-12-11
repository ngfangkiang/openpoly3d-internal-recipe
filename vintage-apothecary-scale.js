// Asset: vintage_apothecary_scale | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Tiered mahogany plinth + sliding weights drawer, turned brass pillar + graduated dial arc,
// zeroed fulcrum balance beam with gravity-plumb 3-chain hanging pans, calibration weights & alchemical vial.

export const meta = {
  id: 'vintage_apothecary_scale',
  name: 'Vintage Apothecary Scale',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'interactive_balance', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['apothecary', 'alchemy', 'scale', 'balance', 'vintage', 'brass', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left weighing pan center for herbs, vials, gems, or small ingredients',
    slot_2: 'Right weighing pan center for brass weights or counter-items',
    interior_socket: 'Inside sliding front drawer tray for spare calibration weights or notes',
    top_stack: 'Plinth deck surface for small bottles or apothecary tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'walnut_bronze', 'obsidian_alchemist']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.62,
      step: 0.02
    },
    hasWeightSet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltBalance: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: -1.0,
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
      label: 'Antique Brass Balance',
      values: { colorway: 'antique_brass', accentColor: '', beamSpan: 0.48, hasWeightSet: true, tiltBalance: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Scale',
      values: { colorway: 'walnut_bronze', accentColor: '', beamSpan: 0.36, hasWeightSet: false, tiltBalance: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Apothecary Master',
      values: { colorway: 'antique_brass', accentColor: '', beamSpan: 0.62, hasWeightSet: true, tiltBalance: -0.45, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Alchemist Arcane Balance',
      values: { colorway: 'obsidian_alchemist', accentColor: '#00E5FF', beamSpan: 0.50, hasWeightSet: true, tiltBalance: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Unloaded Bronze',
      values: { colorway: 'walnut_bronze', accentColor: '#FF9E2C', beamSpan: 0.56, hasWeightSet: false, tiltBalance: -0.30, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'apothecary_mortar_pestle',
    'alchemical_glass_alembic',
    'vintage_herb_cabinet',
    'brass_calibration_weight_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'walnut_bronze', 'obsidian_alchemist'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamSpan = clamp(options.beamSpan, 0.36, 0.62, 0.48);
  const hasWeightSet = options.hasWeightSet !== undefined ? Boolean(options.hasWeightSet) : true;
  const tiltBalance = clamp(options.tiltBalance, -1.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamSpan, hasWeightSet, tiltBalance, nightMode, scale: scaleVal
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
    antique_brass:      { wood: '#7D4B2B', velvet: '#6B1F2E', brass: '#D4A24C', iron: '#413B36', elixir: '#34D399', herb: '#4E7A42' },
    walnut_bronze:      { wood: '#5A3A24', velvet: '#27453A', brass: '#B88446', iron: '#35312E', elixir: '#FF9E2C', herb: '#6B8B47' },
    obsidian_alchemist: { wood: '#353844', velvet: '#3A234E', brass: '#C2B28F', iron: '#2A2E38', elixir: '#00E5FF', herb: '#7E57C2' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const elixirHex = resolveHex(accentColor, pal.elixir);

  const S = scaleVal;
  const baseW = Math.max(0.32, beamSpan * 0.72) * S;
  const baseH = 0.088 * S;
  const baseD = 0.215 * S;
  const footH = 0.026 * S;
  const capH = 0.018 * S;
  const deckY = footH + baseH + capH;
  const pillarH = 0.395 * S;
  const fulcrumY = deckY + pillarH;
  const beamHalfW = beamSpan * 0.5 * S;
  const panDropY = 0.205 * S;
  const rPan = 0.084 * S;
  const panDepth = 0.024 * S;
  const panFloorLocalY = 0.008 * S;
  const drawerW = baseW - 0.072 * S;
  const drawerH = baseH - 0.044 * S;
  const drawerD = baseD * 0.60;
  const tiltRad = tiltBalance * (15 * Math.PI / 180);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, capH, deckY, pillarH, fulcrumY,
    beamHalfW, panDropY, rPan, panDepth, panFloorLocalY,
    drawerW, drawerH, drawerD, tiltRad, smooth
  });

  const matWood = makeMat('mat_scale_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_scale_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_scale_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_scale_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_scale_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matElixir = makeMat('mat_scale_elixir', 'emissive_core', {
    color: elixirHex, roughness: 0.14, metalness: 0.15,
    emissive: elixirHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: elixirHex, dayEmissiveIntensity: 0.20,
    nightEmissive: elixirHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matHerb = makeMat('mat_scale_herb', 'organic_skin', {
    color: pal.herb, roughness: 0.82, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const eHex = rHex(applied.accentColor, p.elixir);
    if (matByName.mat_scale_wood) matByName.mat_scale_wood.color.set(p.wood);
    if (matByName.mat_scale_velvet) matByName.mat_scale_velvet.color.set(p.velvet);
    if (matByName.mat_scale_brass) matByName.mat_scale_brass.color.set(p.brass);
    if (matByName.mat_scale_iron) matByName.mat_scale_iron.color.set(p.iron);
    if (matByName.mat_scale_herb) matByName.mat_scale_herb.color.set(p.herb);
    if (matByName.mat_scale_elixir) {
      matByName.mat_scale_elixir.color.set(eHex);
      setDayEmissive(matByName.mat_scale_elixir, eHex, 0.20);
      setNightEmissive(matByName.mat_scale_elixir, eHex, 1.45);
    }
  });

  // 1. Tiered Wooden Plinth Base with Hollow Front Drawer Recess
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.028 * S, L.baseD * 0.66, 0.008 * S, { upAxis: '+z' });
  const baseMesh = markNamedPart(makeMesh('scale_plinth_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.022 * S, L.capH, L.baseD + 0.022 * S, 0.006 * S, 2, L.smooth));
  const capMesh = markNamedPart(makeMesh('scale_plinth_cap', capGeo, matWood));
  capMesh.position.set(0, L.footH + L.baseH + L.capH * 0.5, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.036 * S, 0.008 * S, L.baseD - 0.036 * S, 0.003 * S, 1, 2.5));
  const inlayMesh = makeMesh('scale_deck_inlay', inlayGeo, matVelvet);
  inlayMesh.position.set(0, L.deckY + 0.002 * S, 0);
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  // Turned brass bun feet, corner brackets, and rivets
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.022 * S, 0.009 * S],
    [0.024 * S, 0.017 * S],
    [0.017 * S, L.footH],
    [0.014 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 14));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.baseH * 0.86, 0.024 * S, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`scale_foot_${fTag}`, footGeo, matBrass);
      foot.position.set(sx * (L.baseW * 0.5 - 0.032 * S), 0, sz * (L.baseD * 0.5 - 0.032 * S));
      animGroup.add(foot);

      const brk = makeMesh(`scale_corner_${fTag}`, bracketGeo, matBrass);
      brk.position.set(sx * (L.baseW * 0.5 - 0.004 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.004 * S));
      animGroup.add(brk);

      const rv = makeMesh(`scale_rivet_${fTag}`, rivetGeo, matIron);
      rv.position.set(sx * (L.baseW * 0.5 - 0.002 * S), L.footH + L.baseH * 0.72, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(rv);
    }
  }
  footGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose();

  // Rear maker's plaque for back-3/4 detail
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.044 * S, 0.008 * S, 0.002 * S, 1, 2.5));
  const plaqueFrame = makeMesh('scale_rear_plaque', plaqueFrameGeo, matBrass);
  plaqueFrame.position.set(0, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_scale_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7DF9C';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APOTHECARY', w * 0.5, h * 0.38, w - 32);
    ctx2d.font = '20px serif';
    ctx2d.fillText('NO. 1842 · GRAMS', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.32 });
  mountSurfaceDecal('scale_rear_plaque_text', plaqueFrame, matPlaqueDecal, [0.102 * S, 0.036 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Spirit level bubble on front-left plinth deck
  const levelBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.012 * S], [0.013 * S, 0.014 * S], [0, 0.014 * S]
  ], 14));
  const levelBezel = makeMesh('scale_spirit_bezel', levelBezelGeo, matBrass);
  levelBezel.position.set(L.baseW * 0.30, L.deckY, L.baseD * 0.24);
  animGroup.add(levelBezel);
  levelBezelGeo.dispose();

  const levelBubble = makeMesh('scale_spirit_bubble', new THREE.SphereGeometry(0.010 * S, 10, 8), matElixir, false);
  levelBubble.scale.set(1, 0.55, 1);
  levelBubble.position.set(L.baseW * 0.30, L.deckY + 0.013 * S, L.baseD * 0.24);
  animGroup.add(levelBubble);

  // 2. Sliding Weights Drawer (Prismatic Slide Pivot)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_weights_pivot', animGroup, [0, L.footH + L.baseH * 0.5, L.baseD * 0.5 - L.drawerD * 0.5 - 0.006 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerD * 0.78] },
    defaultOpenRatio: 0
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, 0] });

  const drawerTrayGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.012 * S, L.drawerH * 0.72, 0.004 * S, { upAxis: '+y' });
  const drawerTray = makeMesh('scale_drawer_tray', drawerTrayGeo, matWood);
  drawerOffset.add(drawerTray);
  drawerTrayGeo.dispose();

  const drawerVelvetGeo = makeRoundedBox(L.drawerW - 0.028 * S, 0.006 * S, L.drawerD - 0.028 * S, 0.002 * S, 1, 2.2);
  const drawerVelvet = makeMesh('scale_drawer_velvet', drawerVelvetGeo, matVelvet);
  drawerVelvet.position.set(0, -L.drawerH * 0.22, 0);
  drawerOffset.add(drawerVelvet);
  drawerVelvetGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.008 * S, 0.016 * S, 0.004 * S, 2, L.smooth));
  const drawerFace = makeMesh('scale_drawer_face', drawerFaceGeo, matWood);
  drawerFace.position.set(0, 0, L.drawerD * 0.5 + 0.004 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.006 * S, 0.009 * S], [0.013 * S, 0.016 * S], [0.011 * S, 0.023 * S], [0, 0.025 * S]
  ], 12));
  const drawerKnob = markNamedPart(makeMesh('scale_drawer_knob', knobGeo, matBrass));
  drawerKnob.rotation.x = Math.PI * 0.5;
  drawerKnob.position.set(0, 0, L.drawerD * 0.5 + 0.010 * S);
  drawerOffset.add(drawerKnob);
  knobGeo.dispose();

  // 3. Central Turned Brass Pillar, Fulcrum Yoke & Graduated Dial Arc
  const pillarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S],
    [0.056 * S, -0.010 * S],
    [0.056 * S, 0.014 * S],
    [0.044 * S, 0.028 * S],
    [0.028 * S, 0.052 * S],
    [0.036 * S, 0.088 * S],
    [0.022 * S, 0.130 * S],
    [0.026 * S, 0.145 * S],
    [0.018 * S, 0.220 * S],
    [0.024 * S, 0.295 * S],
    [0.016 * S, 0.345 * S],
    [0.024 * S, L.pillarH - 0.018 * S],
    [0.018 * S, L.pillarH - 0.004 * S],
    [0, L.pillarH - 0.004 * S]
  ], 18));
  const pillarMesh = markNamedPart(makeMesh('scale_central_pillar', pillarGeo, matBrass));
  pillarMesh.position.set(0, L.deckY, 0);
  animGroup.add(pillarMesh);
  pillarGeo.dispose();

  // Fulcrum U-yoke cheeks + finial crown
  const yokeSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.048 * S, 0.034 * S, 0.003 * S, 1, 2.6));
  for (const [sIdx, sz] of [[1, 0.018 * S], [2, -0.018 * S]]) {
    const cheek = makeMesh(`scale_fulcrum_cheek_${sIdx}`, yokeSideGeo, matIron);
    cheek.position.set(0, L.fulcrumY + 0.008 * S, sz);
    animGroup.add(cheek);
  }
  yokeSideGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.022 * S, 0.012 * S],
    [0.011 * S, 0.024 * S],
    [0.016 * S, 0.038 * S],
    [0.007 * S, 0.056 * S],
    [0, 0.064 * S]
  ], 14));
  const finialMesh = markNamedPart(makeMesh('scale_top_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.fulcrumY + 0.024 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const finialGem = makeMesh('scale_finial_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0))), matElixir, false);
  finialGem.position.set(0, L.fulcrumY + 0.052 * S, 0);
  animGroup.add(finialGem);

  // Calibrated ivory/brass dial plate mounted on front of pillar
  const dialPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.058 * S, 0.018 * S],
    [0.058 * S, 0.018 * S],
    [0.048 * S, -0.024 * S],
    [0, -0.034 * S],
    [-0.048 * S, -0.024 * S]
  ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const dialPlate = markNamedPart(makeMesh('scale_dial_arc', dialPlateGeo, matBrass));
  dialPlate.position.set(0, L.fulcrumY - 0.105 * S, 0.022 * S);
  animGroup.add(dialPlate);
  dialPlateGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_scale_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4EAD2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A3620';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, -h * 0.35, h * 1.15, Math.PI * 0.34, Math.PI * 0.66);
    ctx2d.stroke();
    for (let i = -4; i <= 4; i++) {
      const ang = Math.PI * 0.5 + i * 0.075;
      const rIn = h * 1.02;
      const rOut = h * (i === 0 ? 1.24 : 1.16);
      ctx2d.lineWidth = i === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(ang) * rIn, -h * 0.35 + Math.sin(ang) * rIn);
      ctx2d.lineTo(w * 0.5 + Math.cos(ang) * rOut, -h * 0.35 + Math.sin(ang) * rOut);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#3B2814';
    ctx2d.font = 'bold 20px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('0', w * 0.5, h * 0.42, w - 40);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.05 });
  mountSurfaceDecal('scale_dial_ticks', dialPlate, matDialDecal, [0.088 * S, 0.036 * S], {
    face: '+z',
    offsetUV: [0, -0.002 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Articulated Balance Beam (Zeroed lever_pivot + offset group)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.fulcrumY, 0], {
    role: 'balance_beam',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-18, 18] },
    defaultOpenRatio: 0
  }));
  const beamOffset = makeOffsetGroup(leverPivot, 'beam_tilt_offset', { rot: [0, 0, L.tiltRad] });

  const bw = L.beamHalfW;
  const beamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-bw - 0.012 * S, 0.004 * S],
    [-bw + 0.016 * S, 0.016 * S],
    [-bw * 0.45, 0.014 * S],
    [0, 0.030 * S],
    [bw * 0.45, 0.014 * S],
    [bw - 0.016 * S, 0.016 * S],
    [bw + 0.012 * S, 0.004 * S],
    [bw - 0.006 * S, -0.010 * S],
    [bw * 0.45, -0.007 * S],
    [0, -0.018 * S],
    [-bw * 0.45, -0.007 * S],
    [-bw + 0.006 * S, -0.010 * S]
  ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }));
  const beamMesh = markNamedPart(makeMesh('scale_balance_beam', beamGeo, matBrass));
  beamOffset.add(beamMesh);
  beamGeo.dispose();

  // Center pivot boss & downward pointer needle
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S], [0.016 * S, -0.016 * S], [0.018 * S, 0], [0.016 * S, 0.016 * S], [0, 0.016 * S]
  ], 14));
  const beamBoss = makeMesh('scale_beam_boss', bossGeo, matIron);
  beamBoss.rotation.x = Math.PI * 0.5;
  beamOffset.add(beamBoss);
  bossGeo.dispose();

  const needleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.007 * S, 0],
    [0.007 * S, 0],
    [0.002 * S, -0.112 * S],
    [0, -0.122 * S],
    [-0.002 * S, -0.112 * S]
  ], 0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.001 * S, bevelSegments: 1 }));
  const needleMesh = markNamedPart(makeMesh('scale_pointer_needle', needleGeo, matIron));
  needleMesh.position.set(0, -0.006 * S, 0.016 * S);
  beamOffset.add(needleMesh);
  needleGeo.dispose();

  // Counterweight calibration nuts near beam ends
  const nutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S], [0.013 * S, -0.010 * S], [0.015 * S, 0], [0.013 * S, 0.010 * S], [0, 0.010 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    const nut = makeMesh(`scale_trim_nut_${sx > 0 ? 'l' : 'r'}`, nutGeo, matIron);
    nut.rotation.z = Math.PI * 0.5;
    nut.position.set(sx * (bw * 0.72), 0.004 * S, 0);
    beamOffset.add(nut);
  }
  nutGeo.dispose();

  // 5. Twin Gravity-Plumb Hanging Pans (Left = +X, Right = -X)
  const panGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.panDepth * 0.35],
    [L.rPan * 0.42, -L.panDepth * 0.32],
    [L.rPan * 0.85, -L.panDepth * 0.05],
    [L.rPan * 1.02, L.panDepth * 0.48],
    [L.rPan * 0.96, L.panDepth * 0.55],
    [L.rPan * 0.80, L.panDepth * 0.12],
    [L.rPan * 0.38, 0],
    [0, 0]
  ], 22));
  const ringGeo = new THREE.TorusGeometry(0.014 * S, 0.0038 * S, 8, 14);
  const lugGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  let panLOffset = null;
  let panROffset = null;

  for (const side of ['l', 'r']) {
    const sx = side === 'l' ? 1 : -1;
    const panPivot = markNamedPart(mountPivotAtLocal(`pan_${side}_pivot`, beamOffset, [sx * bw, -0.002 * S, 0], {
      role: 'pan_hang',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-22, 22] }
    }));
    const panOffset = makeOffsetGroup(panPivot, `pan_${side}_hang_offset`, { rot: [0, 0, -L.tiltRad] });
    if (side === 'l') panLOffset = panOffset; else panROffset = panOffset;

    const topRing = makeMesh(`scale_ring_${side}`, ringGeo, matIron);
    topRing.position.set(0, -0.012 * S, 0);
    panOffset.add(topRing);

    const panMesh = markNamedPart(makeMesh(`scale_pan_${side}`, panGeo, matBrass));
    panMesh.position.set(0, -L.panDropY, 0);
    panOffset.add(panMesh);

    // 3 radial chains bridging top ring to pan rim lugs
    const topAnchor = [0, -0.022 * S, 0];
    for (let c = 0; c < 3; c++) {
      const ang = (c * 2 * Math.PI) / 3 + Math.PI / 6;
      const rimX = Math.cos(ang) * L.rPan * 0.94;
      const rimZ = Math.sin(ang) * L.rPan * 0.94;
      const rimY = -L.panDropY + L.panDepth * 0.45;
      makeStrutBetween(
        `scale_chain_${side}_${c + 1}`,
        topAnchor,
        [rimX, rimY, rimZ],
        0.0032 * S,
        matIron,
        { embed: 0.006 * S, radialSeg: 6, parent: panOffset }
      );
      const lug = makeMesh(`scale_lug_${side}_${c + 1}`, lugGeo, matBrass);
      lug.position.set(rimX, rimY, rimZ);
      panOffset.add(lug);
    }
  }
  panGeo.dispose(); ringGeo.dispose(); lugGeo.dispose();

  // 6. Structure Knob: Apothecary Brass Weight Set, Elixir Vial & Deck Rack
  if (hasWeightSet) {
    const makeWeightGeo = (rW, hW) => bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rW, 0],
      [rW * 0.95, hW * 0.62],
      [rW * 0.45, hW * 0.72],
      [rW * 0.56, hW * 0.88],
      [rW * 0.32, hW],
      [0, hW]
    ], 14));

    // Graduated brass weights on right pan (-X)
    const wSpecs = [
      ['lg', 0.022 * S, 0.044 * S, -0.018 * S, 0.008 * S],
      ['md', 0.016 * S, 0.032 * S, 0.022 * S, -0.014 * S],
      ['sm', 0.012 * S, 0.024 * S, 0.014 * S, 0.022 * S]
    ];
    for (const [tag, rW, hW, wx, wz] of wSpecs) {
      const wg = makeWeightGeo(rW, hW);
      const wm = makeMesh(`scale_weight_pan_${tag}`, wg, matBrass);
      wm.position.set(wx, -L.panDropY + L.panFloorLocalY - 0.004 * S, wz);
      panROffset.add(wm);
      wg.dispose();
    }

    // Apothecary corked glass vial + glowing elixir core + crystal herb on left pan (+X)
    const vialOuterGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.028 * S, 0.026 * S],
      [0.020 * S, 0.052 * S],
      [0.011 * S, 0.062 * S],
      [0.013 * S, 0.076 * S],
      [0.010 * S, 0.078 * S],
      [0, 0.078 * S]
    ], 16);
    const vialGlass = markNamedPart(makeMesh('scale_elixir_vial', vialOuterGeo, matGlass, false));
    vialGlass.position.set(-0.014 * S, -L.panDropY + L.panFloorLocalY - 0.003 * S, 0.006 * S);
    panLOffset.add(vialGlass);
    vialOuterGeo.dispose();

    const elixirCoreGeo = makeLatheProfile([
      [0, 0.004 * S],
      [0.019 * S, 0.004 * S],
      [0.022 * S, 0.024 * S],
      [0.016 * S, 0.042 * S],
      [0, 0.042 * S]
    ], 14);
    const elixirCore = makeMesh('scale_elixir_core', elixirCoreGeo, matElixir, false);
    elixirCore.position.copy(vialGlass.position);
    panLOffset.add(elixirCore);
    elixirCoreGeo.dispose();

    const corkGeo = makeLatheProfile([
      [0, 0], [0.008 * S, 0], [0.010 * S, 0.016 * S], [0, 0.016 * S]
    ], 10);
    const cork = makeMesh('scale_vial_cork', corkGeo, matWood);
    cork.position.set(-0.014 * S, -L.panDropY + L.panFloorLocalY + 0.070 * S, 0.006 * S);
    panLOffset.add(cork);
    corkGeo.dispose();

    const herbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.018 * S, 0)));
    const herbA = makeMesh('scale_herb_clump_1', herbGeo, matHerb);
    herbA.scale.set(1.2, 0.72, 0.95);
    herbA.position.set(0.024 * S, -L.panDropY + L.panFloorLocalY + 0.008 * S, -0.012 * S);
    herbA.rotation.set(0.2, 0.5, -0.15);
    panLOffset.add(herbA);
    herbGeo.dispose();

    // Asymmetric wooden & brass calibration weight block on rear-right plinth deck
    const rackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.018 * S, 0.042 * S, 0.004 * S, 1, 2.5));
    const rackMesh = markNamedPart(makeMesh('scale_weight_rack', rackGeo, matIron));
    rackMesh.position.set(-L.baseW * 0.28, L.deckY + 0.008 * S, -L.baseD * 0.24);
    animGroup.add(rackMesh);
    rackGeo.dispose();

    for (const [rIdx, rx, rW, hW] of [[1, -0.028 * S, 0.011 * S, 0.026 * S], [2, 0, 0.009 * S, 0.021 * S], [3, 0.026 * S, 0.007 * S, 0.016 * S]]) {
      const wg = makeWeightGeo(rW, hW);
      const wm = makeMesh(`scale_rack_weight_${rIdx}`, wg, matBrass);
      wm.position.set(-L.baseW * 0.28 + rx, L.deckY + 0.014 * S, -L.baseD * 0.24);
      animGroup.add(wm);
      wg.dispose();
    }

    // Spare micro-weights nested inside the sliding drawer tray
    for (const [dIdx, dx] of [[1, -0.024 * S], [2, 0.024 * S]]) {
      const wg = makeWeightGeo(0.010 * S, 0.018 * S);
      const wm = makeMesh(`scale_drawer_weight_${dIdx}`, wg, matBrass);
      wm.position.set(dx, -L.drawerH * 0.19, 0);
      drawerOffset.add(wm);
      wg.dispose();
    }
  }

  // 7. Strongly-Bound Sockets & Low-Poly Analytical Colliders
  addSocket('slot_1', panLOffset, [0, -L.panDropY + L.panFloorLocalY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', panROffset, [0, -L.panDropY + L.panFloorLocalY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('interior_socket', drawerOffset, [0, -L.drawerH * 0.16, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [L.baseW * 0.28, L.deckY + 0.006 * S, -L.baseD * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_scale_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(pillarMesh, {
    name: 'col_scale_pillar',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(beamMesh, {
    name: 'col_scale_beam',
    type: 'box',
    parentNode: leverPivot,
    layer: 'mechanism'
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