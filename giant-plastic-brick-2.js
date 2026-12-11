// Asset: giant_plastic_brick | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Stylized Giant Interlocking Toy Brick
// Sculpted G2 ABS shell, chamfered stud array, recessed side grips, asymmetric stacked topper & glowing power stud.

export const meta = {
  id: 'giant_plastic_brick',
  name: 'Giant Plastic Brick',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'climbable_obstacle', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['toy', 'plastic', 'brick', 'block', 'minigame', 'obstacle', 'playroom', 'colorful'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Primary top stacking anchor on the brick or topper deck for props or pickups',
    slot_1: 'Right-front stud mount point for mini figures, flags, or powerups',
    slot_2: 'Right-rear stud mount point for secondary props or status effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'ocean_blue', 'sunburst_yellow', 'meadow_green']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brickHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.45,
      max: 0.95,
      step: 0.05
    },
    studCols: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 4,
      step: 1
    },
    hasStackedTopper: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic 2x4 Hero Brick',
      values: { colorway: 'classic_red', accentColor: '', brickHeight: 0.68, studCols: 4, hasStackedTopper: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2x2 Yellow Cube',
      values: { colorway: 'sunburst_yellow', accentColor: '', brickHeight: 0.48, studCols: 2, hasStackedTopper: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo 2x4 Blue Fortress Block',
      values: { colorway: 'ocean_blue', accentColor: '', brickHeight: 0.90, studCols: 4, hasStackedTopper: true, nightMode: false, scale: 1.40 }
    },
    night_or_state: {
      label: 'Neon Power-Stud 2x3 Brick',
      values: { colorway: 'ocean_blue', accentColor: '#00E5FF', brickHeight: 0.72, studCols: 3, hasStackedTopper: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Low 2x3 Meadow Platform',
      values: { colorway: 'meadow_green', accentColor: '#FF9E2C', brickHeight: 0.55, studCols: 3, hasStackedTopper: false, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'giant_foam_die',
    'toy_spring_bumper',
    'plastic_ramp_wedge',
    'oversized_domino_tile'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'ocean_blue', 'sunburst_yellow', 'meadow_green'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brickHeight = clamp(options.brickHeight, 0.45, 0.95, 0.68);
  const studCols = clampInt(options.studCols, 2, 4, 4);
  const hasStackedTopper = options.hasStackedTopper !== undefined ? Boolean(options.hasStackedTopper) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, brickHeight, studCols, hasStackedTopper, nightMode, scale: scaleVal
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
    classic_red:     { body: '#D9363E', topper: '#F2B830', rubber: '#323944', metal: '#B8C4D0', core: '#00E5FF', stampBg: '#A6242B', stampInk: '#FFF6E5' },
    ocean_blue:      { body: '#276BD6', topper: '#FF6B3D', rubber: '#2B323D', metal: '#C2CDD9', core: '#00E5FF', stampBg: '#1C4EA0', stampInk: '#EEF5FB' },
    sunburst_yellow: { body: '#F2B824', topper: '#2F6FD6', rubber: '#373D47', metal: '#B8C4D0', core: '#FF3B6B', stampBg: '#C48E14', stampInk: '#2B323D' },
    meadow_green:    { body: '#3B9E56', topper: '#F2B830', rubber: '#2F3834', metal: '#BCC8D4', core: '#FF9E2C', stampBg: '#2A753E', stampInk: '#FFF6E5' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const studRows = 2;
  const pitch = 0.46 * S;
  const brickW = studCols * pitch + 0.08 * S;
  const brickD = studRows * pitch + 0.08 * S;
  const lipH = 0.042 * S;
  const bodyH = brickHeight * S;
  const deckH = 0.022 * S;
  const edgeR = 0.036 * S;
  const rStud = 0.145 * S;
  const studH = 0.115 * S;
  const deckTopY = lipH + bodyH + deckH;

  const topperCols = Math.min(2, studCols);
  const topperW = topperCols * pitch - 0.02 * S;
  const topperD = studRows * pitch - 0.02 * S;
  const topperH = 0.28 * S;
  const topperX = studCols > 2 ? -((studCols - topperCols) * 0.5) * pitch : 0;
  const topperTopY = deckTopY + topperH;
  const rTopperStud = 0.135 * S;
  const topperStudH = 0.105 * S;
  const rBolt = 0.020 * S;
  const rCore = 0.072 * S;

  const L = strictLayout({
    S, studRows, studCols, pitch, brickW, brickD, lipH, bodyH, deckH, edgeR,
    rStud, studH, deckTopY, topperCols, topperW, topperD, topperH, topperX,
    topperTopY, rTopperStud, topperStudH, rBolt, rCore,
    hasStackedTopper: hasStackedTopper ? 1 : 0
  });

  const matBody = makeMat('mat_brick_abs', 'primary_surface', {
    color: pal.body,
    roughness: 0.26,
    metalness: 0.04,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18,
    hdrClearcoat: 0.68,
    surfaceFinish: 'glossy',
    aoMode: 'warm',
    weathering: 'none'
  });
  const matTopper = makeMat('mat_brick_topper', 'secondary_trim', {
    color: pal.topper,
    roughness: 0.28,
    metalness: 0.04,
    clearcoat: 0.42,
    clearcoatRoughness: 0.20,
    hdrClearcoat: 0.64,
    surfaceFinish: 'glossy',
    aoMode: 'warm',
    weathering: 'none'
  });
  const matRubber = makeMat('mat_brick_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.42,
    weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_brick_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCore = makeMat('mat_brick_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_brick_abs) matByName.mat_brick_abs.color.set(p.body);
    if (matByName.mat_brick_topper) matByName.mat_brick_topper.color.set(p.topper);
    if (matByName.mat_brick_rubber) matByName.mat_brick_rubber.color.set(p.rubber);
    if (matByName.mat_brick_metal) matByName.mat_brick_metal.color.set(p.metal);
    if (matByName.mat_brick_core) {
      matByName.mat_brick_core.color.set(cHex);
      setDayEmissive(matByName.mat_brick_core, cHex, 0.20);
      setNightEmissive(matByName.mat_brick_core, cHex, 1.40);
    }
  });

  const baseGroup = makeGroup('brick_main_group');
  animGroup.add(baseGroup);

  const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.brickW - 0.028 * S, L.lipH + 0.012 * S, L.brickD - 0.028 * S, 0.014 * S,
    { segments: 2, smoothness: 2.35 }
  ));
  const lipMesh = markNamedPart(makeMesh('brick_base_lip', lipGeo, matRubber));
  lipMesh.position.set(0, L.lipH * 0.5, 0);
  baseGroup.add(lipMesh);
  lipGeo.dispose();

  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.brickW, L.bodyH + 0.010 * S, L.brickD, L.edgeR,
    { segments: 2, smoothness: 2.35 }
  ));
  const bodyMesh = markNamedPart(makeMesh('brick_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.lipH + L.bodyH * 0.5, 0);
  baseGroup.add(bodyMesh);
  bodyGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.brickW - 0.044 * S, L.deckH + 0.016 * S, L.brickD - 0.044 * S, 0.012 * S,
    { segments: 2, smoothness: 2.40 }
  ));
  const deckMesh = markNamedPart(makeMesh('brick_top_deck', deckGeo, matBody));
  deckMesh.position.set(0, L.lipH + L.bodyH + L.deckH * 0.5 - 0.004 * S, 0);
  baseGroup.add(deckMesh);
  deckGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.098 * S, L.bodyH * 0.72, 0.098 * S, 0.018 * S,
    { segments: 2, smoothness: 2.45 }
  ));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`brick_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(
        sx * (L.brickW * 0.5 - 0.032 * S),
        L.lipH + L.bodyH * 0.5,
        sz * (L.brickD * 0.5 - 0.032 * S)
      );
      baseGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  const gripPanelW = 0.052 * S;
  const gripPanelH = L.bodyH * 0.44;
  const gripPanelD = L.brickD * 0.46;
  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.028 * S, 0.042 * S, gripPanelD * 0.58, 0.010 * S,
    { segments: 1, smoothness: 2.4 }
  ));
  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [L.rBolt, -0.012 * S],
    [L.rBolt, 0.012 * S],
    [L.rBolt * 0.72, 0.020 * S],
    [0, 0.020 * S]
  ], 6));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const gripGeo = makeRecessedPanel(
      gripPanelW, gripPanelH, gripPanelD, 0.038 * S, 0.028 * S, 0.010 * S,
      { upAxis: sx > 0 ? '+x' : '-x' }
    );
    const gripMesh = markNamedPart(makeMesh(`brick_grip_${sideTag}`, gripGeo, matRubber));
    gripMesh.position.set(sx * (L.brickW * 0.5 + 0.012 * S), L.lipH + L.bodyH * 0.52, 0);
    baseGroup.add(gripMesh);
    gripGeo.dispose();

    const handleMesh = makeMesh(`brick_handle_${sideTag}`, handleGeo, matMetal);
    handleMesh.position.set(sx * (L.brickW * 0.5 + 0.022 * S), L.lipH + L.bodyH * 0.52, 0);
    baseGroup.add(handleMesh);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`brick_bolt_${sideTag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      bolt.position.set(
        sx * (L.brickW * 0.5 + 0.028 * S),
        L.lipH + L.bodyH * 0.52,
        sz * (gripPanelD * 0.34)
      );
      baseGroup.add(bolt);
    }
  }
  handleGeo.dispose();
  boltGeo.dispose();

  const studSeg = lodSeg(16, 10);
  const studGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S],
    [L.rStud * 1.08, -0.016 * S],
    [L.rStud * 1.06, 0.008 * S],
    [L.rStud, 0.022 * S],
    [L.rStud * 0.98, L.studH - 0.018 * S],
    [L.rStud * 0.88, L.studH],
    [0, L.studH]
  ], studSeg));
  const studRingGeo = new THREE.TorusGeometry(L.rStud * 0.58, 0.009 * S, 6, studSeg);

  for (let c = 0; c < L.studCols; c++) {
    const cx = (c - (L.studCols - 1) * 0.5) * L.pitch;
    const coveredByTopper = hasStackedTopper && (c < L.topperCols);
    if (coveredByTopper) continue;

    for (let r = 0; r < L.studRows; r++) {
      const cz = (r - (L.studRows - 1) * 0.5) * L.pitch;
      const stud = makeMesh(`brick_stud_${c + 1}_${r + 1}`, studGeo, matBody);
      stud.position.set(cx, L.deckTopY, cz);
      baseGroup.add(stud);

      const ring = makeMesh(`brick_stud_ring_${c + 1}_${r + 1}`, studRingGeo, matBody);
      ring.rotation.x = Math.PI * 0.5;
      ring.position.set(cx, L.deckTopY + L.studH + 0.001 * S, cz);
      baseGroup.add(ring);
    }
  }
  studGeo.dispose();
  studRingGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_brick_decal_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stampBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stampInk;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = pal.stampInk;
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`BRK-2X${L.studCols}`, w * 0.5, h * 0.42, w - 56);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('MEGA BLOCK SERIES', w * 0.5, h * 0.76, w - 64);
  }, { width: 512, height: 192, roughness: 0.36, metalness: 0.04 });

  const decalW = Math.min(L.brickW * 0.58, 0.92 * S);
  const decalH = Math.min(L.bodyH * 0.48, 0.32 * S);
  mountSurfaceDecal('brick_front_plate', bodyMesh, matFrontDecal, [decalW, decalH], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: baseGroup
  });

  const matBackDecal = makeCanvasDecal('mat_brick_decal_back', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stampBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stampInk;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = pal.stampInk;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.24, h * 0.5, 34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ABS', w * 0.24, h * 0.5, 58);
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MOLD #04', w * 0.42, h * 0.40, w * 0.50);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('SNAP-LOCK FIT', w * 0.42, h * 0.68, w * 0.50);
  }, { width: 512, height: 192, roughness: 0.38, metalness: 0.04 });

  mountSurfaceDecal('brick_back_stamp', bodyMesh, matBackDecal, [decalW * 0.88, decalH * 0.88], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: baseGroup
  });

  let topperGroup = null;
  if (hasStackedTopper) {
    topperGroup = makeGroup('brick_topper_group');
    animGroup.add(topperGroup);

    const topperLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.topperW - 0.024 * S, 0.026 * S, L.topperD - 0.024 * S, 0.008 * S,
      { segments: 1, smoothness: 2.3 }
    ));
    const topperLip = makeMesh('topper_base_lip', topperLipGeo, matRubber);
    topperLip.position.set(L.topperX, L.deckTopY + 0.006 * S, 0);
    topperGroup.add(topperLip);
    topperLipGeo.dispose();

    const topperBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.topperW, L.topperH, L.topperD, 0.028 * S,
      { segments: 2, smoothness: 2.35 }
    ));
    const topperBody = markNamedPart(makeMesh('topper_brick_body', topperBodyGeo, matTopper));
    topperBody.position.set(L.topperX, L.deckTopY + L.topperH * 0.5 + 0.012 * S, 0);
    topperGroup.add(topperBody);
    topperBodyGeo.dispose();

    const tStudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.014 * S],
      [L.rTopperStud * 1.07, -0.014 * S],
      [L.rTopperStud, 0.016 * S],
      [L.rTopperStud * 0.97, L.topperStudH - 0.016 * S],
      [L.rTopperStud * 0.86, L.topperStudH],
      [0, L.topperStudH]
    ], studSeg));
    const tRingGeo = new THREE.TorusGeometry(L.rTopperStud * 0.56, 0.008 * S, 6, studSeg);

    for (let tc = 0; tc < L.topperCols; tc++) {
      const tx = L.topperX + (tc - (L.topperCols - 1) * 0.5) * L.pitch;
      for (let tr = 0; tr < L.studRows; tr++) {
        const tz = (tr - (L.studRows - 1) * 0.5) * L.pitch;
        const tStud = makeMesh(`topper_stud_${tc + 1}_${tr + 1}`, tStudGeo, matTopper);
        tStud.position.set(tx, L.topperTopY + 0.012 * S, tz);
        topperGroup.add(tStud);

        const tRing = makeMesh(`topper_stud_ring_${tc + 1}_${tr + 1}`, tRingGeo, matTopper);
        tRing.rotation.x = Math.PI * 0.5;
        tRing.position.set(tx, L.topperTopY + 0.012 * S + L.topperStudH + 0.001 * S, tz);
        topperGroup.add(tRing);
      }
    }
    tStudGeo.dispose();
    tRingGeo.dispose();
  }

  const coreBaseX = hasStackedTopper ? L.topperX : 0;
  const coreBaseY = hasStackedTopper ? (L.topperTopY + 0.012 * S) : L.deckTopY;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [coreBaseX, coreBaseY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [L.rCore * 1.28, -0.012 * S],
    [L.rCore * 1.24, 0.018 * S],
    [L.rCore * 1.06, 0.032 * S],
    [0, 0.032 * S]
  ], studSeg));
  const bezelMesh = makeMesh('power_stud_bezel', bezelGeo, matMetal);
  corePivot.add(bezelMesh);
  bezelGeo.dispose();

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rCore * 0.84, L.rCore * 0.94, 0.052 * S, 8)));
  const coreGemMesh = markNamedPart(makeMesh('power_stud_core', coreGemGeo, matCore, false));
  coreGemMesh.position.set(0, 0.038 * S, 0);
  corePivot.add(coreGemMesh);
  coreGemGeo.dispose();

  const topStackY = hasStackedTopper ? (L.topperTopY + 0.012 * S + L.topperStudH) : (L.deckTopY + L.studH);
  addSocket('top_stack', animGroup, [coreBaseX, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  const rightStudX = ((L.studCols - 1) * 0.5) * L.pitch;
  addSocket('slot_1', animGroup, [rightStudX, L.deckTopY + L.studH, L.pitch * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [rightStudX, L.deckTopY + L.studH, -L.pitch * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(baseGroup, {
    name: 'col_brick_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (topperGroup) {
    addAutoCollider(topperGroup, {
      name: 'col_brick_topper',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}