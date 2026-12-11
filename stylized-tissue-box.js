// Asset: stylized_tissue_box | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'stylized_tissue_box',
  name: 'Stylized Tissue Box',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'customizable_colorway'],
  sceneTags: ['tissue_box', 'interior', 'home', 'decor', 'dispenser', 'tabletop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow tissue box cavity for refill tissue packs or small hidden items',
    top_stack: 'Top lid surface beside the dispensing slot for small tabletop trinkets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'pastel_ceramic', 'slate_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxLength: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.20,
      max: 0.32,
      step: 0.02
    },
    hasSideTray: {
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
      min: 0.80,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Walnut Caddy',
      values: { colorway: 'warm_walnut', accentColor: '', boxLength: 0.26, hasSideTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ceramic Box',
      values: { colorway: 'pastel_ceramic', accentColor: '', boxLength: 0.20, hasSideTray: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Studio Dispenser',
      values: { colorway: 'slate_studio', accentColor: '', boxLength: 0.32, hasSideTray: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Bedside Nightlight Box',
      values: { colorway: 'warm_walnut', accentColor: '#FF9E2C', boxLength: 0.26, hasSideTray: true, openAmount: 0.3, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Pastel Refill',
      values: { colorway: 'pastel_ceramic', accentColor: '#00E5FF', boxLength: 0.28, hasSideTray: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_table_lamp',
    'scandinavian_side_table',
    'aroma_reed_diffuser',
    'linen_storage_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_walnut', 'pastel_ceramic', 'slate_studio'], 'warm_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxLength = clamp(options.boxLength, 0.20, 0.32, 0.26);
  const hasSideTray = options.hasSideTray !== undefined ? Boolean(options.hasSideTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxLength, hasSideTray, openAmount, nightMode, scale: S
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
    warm_walnut:    { body: '#8B5A32', lid: '#F4EDE1', trim: '#D4A24C', rubber: '#323740', tissue: '#FCFBF7', oil: '#E6A84C', glow: '#FF9E2C' },
    pastel_ceramic: { body: '#DFD6CA', lid: '#9BB8A6', trim: '#D8A08E', rubber: '#5B626D', tissue: '#FFFDF8', oil: '#7DC4B5', glow: '#00E5FF' },
    slate_studio:   { body: '#454D5A', lid: '#C2CCD6', trim: '#B8C4D0', rubber: '#262A32', tissue: '#F7F9FC', oil: '#5B9BD5', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const boxW = boxLength * S;
  const boxH = 0.115 * S;
  const boxD = 0.145 * S;
  const footH = 0.012 * S;
  const wallT = 0.014 * S;
  const lidH = 0.018 * S;
  const lidHingeY = footH + boxH;
  const lidHingeZ = -boxD * 0.5;
  const trayW = 0.088 * S;
  const trayH = boxH * 0.72;
  const trayD = boxD * 0.92;
  const trayX = boxW * 0.5 + trayW * 0.5 - 0.006 * S;
  const rFoot = 0.012 * S;
  const rHinge = 0.007 * S;
  const rBottle = 0.024 * S;
  const rReed = 0.0022 * S;

  const L = strictLayout({
    S, boxW, boxH, boxD, footH, wallT, lidH, lidHingeY, lidHingeZ,
    trayW, trayH, trayD, trayX, rFoot, rHinge, rBottle, rReed,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matBody = makeMat('mat_box_body', 'wood_natural', {
    color: pal.body, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'none'
  });
  const matLid = makeMat('mat_box_lid', 'primary_surface', {
    color: pal.lid, roughness: 0.44, metalness: 0.04
  });
  const matTrim = makeMat('mat_box_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_box_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matTissue = makeMat('mat_tissue_paper', 'cloth_accent', {
    color: pal.tissue, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matOil = makeMat('mat_diffuser_oil', 'primary_surface', {
    color: pal.oil, roughness: 0.16, metalness: 0.08
  });
  const matGlass = makeMat('mat_diffuser_glass', 'glass_clear', {
    color: '#D8F1FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.45, depthWrite: false
  });
  const matGlow = makeMat('mat_box_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_box_body) matByName.mat_box_body.color.set(p.body);
    if (matByName.mat_box_lid) matByName.mat_box_lid.color.set(p.lid);
    if (matByName.mat_box_trim) matByName.mat_box_trim.color.set(p.trim);
    if (matByName.mat_box_rubber) matByName.mat_box_rubber.color.set(p.rubber);
    if (matByName.mat_tissue_paper) matByName.mat_tissue_paper.color.set(p.tissue);
    if (matByName.mat_diffuser_oil) matByName.mat_diffuser_oil.color.set(p.oil);
    if (matByName.mat_box_glow) {
      matByName.mat_box_glow.color.set(gHex);
      setDayEmissive(matByName.mat_box_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_box_glow, gHex, 1.40);
    }
  });

  const bodyGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.boxH * 0.80, 0.008 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('tissue_box_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.boxH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const plinthGeo = makeRoundedBox(L.boxW - 0.018 * S, 0.010 * S, L.boxD - 0.018 * S, 0.004 * S, 1, 2.5);
  const plinthMesh = markNamedPart(makeMesh('box_bottom_plinth', plinthGeo, matRubber));
  plinthMesh.position.set(0, L.footH + 0.003 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.85, 0], [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.92, L.footH + 0.005 * S], [0, L.footH + 0.005 * S]
  ], 10);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.boxH * 0.84, 0.016 * S, 0.005 * S, 1, 2.6));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`box_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.boxW * 0.5 - 0.026 * S), 0, sz * (L.boxD * 0.5 - 0.026 * S));
      animGroup.add(foot);

      const corner = makeMesh(`box_corner_${tag}`, cornerGeo, matTrim);
      corner.position.set(sx * (L.boxW * 0.5 - 0.004 * S), L.footH + L.boxH * 0.5, sz * (L.boxD * 0.5 - 0.004 * S));
      animGroup.add(corner);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();

  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.032 * S, 0.008 * S, 0.003 * S, 1, 2.5));
  const frontPlaque = markNamedPart(makeMesh('box_front_plaque', frontPlaqueGeo, matTrim));
  frontPlaque.position.set(0, L.footH + L.boxH * 0.54, L.boxD * 0.5 + 0.003 * S);
  animGroup.add(frontPlaque);
  frontPlaqueGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_box_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7EFE2';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SOFT PLY', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('box_front_decal', frontPlaque, matBrandDecal, [0.084 * S, 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const nightBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.5));
  const nightBezel = makeMesh('box_night_bezel', nightBezelGeo, matTrim);
  nightBezel.position.set(0, L.footH + 0.020 * S, L.boxD * 0.5 + 0.003 * S);
  const nightBarGeo = makeRoundedBox(0.056 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const nightBar = markNamedPart(makeMesh('box_night_bar', nightBarGeo, matGlow, false));
  nightBar.position.set(0, L.footH + 0.020 * S, L.boxD * 0.5 + 0.006 * S);
  animGroup.add(nightBezel, nightBar);
  nightBezelGeo.dispose();
  nightBarGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.5));
  const rearPlate = markNamedPart(makeMesh('box_rear_plate', rearPlateGeo, matTrim));
  rearPlate.position.set(0, L.footH + L.boxH * 0.48, -L.boxD * 0.5 - 0.003 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_box_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#332C26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9A258';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EDE4D3';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('REFILL LIFT', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('box_rear_decal', rearPlate, matRearDecal, [0.070 * S, 0.020 * S], {
    face: '-z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rHinge, -0.016 * S], [L.rHinge, 0.016 * S], [0, 0.016 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`box_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matTrim);
    knuckle.rotation.z = -Math.PI * 0.5;
    knuckle.position.set(sx * L.boxW * 0.28, L.lidHingeY, L.lidHingeZ - 0.003 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const innerW = L.boxW - L.wallT * 2.5;
  const innerD = L.boxD - L.wallT * 2.5;
  const stackLayerH = L.boxH * 0.22;
  const stackGeo = makeRoundedBox(innerW, stackLayerH, innerD, 0.006 * S, 2, 2.3);
  const stackNames = ['tissue_stack_base', 'tissue_stack_mid', 'tissue_stack_top'];
  for (let i = 0; i < 3; i++) {
    const layer = markNamedPart(makeMesh(stackNames[i], stackGeo, matTissue));
    layer.position.set(0, L.footH + L.boxH * 0.28 + i * (stackLayerH * 0.94), 0);
    layer.rotation.y = (rand() - 0.5) * 0.035;
    animGroup.add(layer);
  }
  stackGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const halfLidW = L.boxW * 0.505;
  const halfLidD = L.boxD * 0.505;
  const lidOuterPts = [
    [-halfLidW, -halfLidD],
    [halfLidW, -halfLidD],
    [halfLidW, halfLidD],
    [-halfLidW, halfLidD]
  ];
  const slotRx = L.boxW * 0.26;
  const slotRz = L.boxD * 0.145;
  const slotHolePts = [];
  const slotRimPts = [];
  const slotSegs = 20;
  for (let i = 0; i < slotSegs; i++) {
    const ang = -(i / slotSegs) * Math.PI * 2;
    slotHolePts.push([Math.cos(ang) * slotRx, Math.sin(ang) * slotRz]);
    const rimAng = (i / slotSegs) * Math.PI * 2;
    slotRimPts.push([Math.cos(rimAng) * (slotRx + 0.004 * S), 0, Math.sin(rimAng) * (slotRz + 0.004 * S)]);
  }

  const lidGeo = makeBeveledExtrude(lidOuterPts, L.lidH, 0.004 * S, {
    axis: 'y',
    cornerRadius: 0.014 * S,
    cornerSegments: 3,
    bevelSegments: 2,
    holes: [slotHolePts]
  });
  const lidMesh = markNamedPart(makeMesh('tissue_box_lid', lidGeo, matLid));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(slotRimPts, 0.0055 * S, 24, 8, {
    closed: true,
    profile: 'd_trim',
    normalHint: [0, 1, 0]
  }));
  const rimMesh = markNamedPart(makeMesh('lid_slot_rim', rimGeo, matTrim));
  rimMesh.position.set(0, L.lidH + 0.002 * S, L.boxD * 0.5);
  lidOffset.add(rimMesh);
  rimGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  const lidTab = markNamedPart(makeMesh('lid_front_tab', tabGeo, matTrim));
  lidTab.position.set(0, L.lidH * 0.45, L.boxD + 0.008 * S);
  lidOffset.add(lidTab);
  tabGeo.dispose();

  const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.006 * S, 0.022 * S, 0.002 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const leaf = makeMesh(`lid_hinge_leaf_${sx > 0 ? 'l' : 'r'}`, leafGeo, matTrim);
    leaf.position.set(sx * L.boxW * 0.28, L.lidH + 0.002 * S, 0.014 * S);
    lidOffset.add(leaf);
  }
  leafGeo.dispose();

  const sheetMainGeo = makeSubdividedSheet(L.boxW * 0.42, 0.086 * S, 0.0026 * S, {
    segX: 12,
    segY: 10,
    topWidthRatio: 1.32,
    bottomWidthRatio: 0.50,
    curveZ: 0.024 * S,
    slopeZ: 0.014 * S,
    wrapCurvX: 1.6,
    pleatAmp: 0.0045 * S,
    pleatCount: 3,
    centered: true
  });
  const sheetMain = markNamedPart(makeMesh('tissue_sheet_main', sheetMainGeo, matTissue));
  sheetMain.position.set(0, L.lidH + 0.036 * S, L.boxD * 0.5 + 0.002 * S);
  sheetMain.rotation.set(0.08, 0.06, -0.05);
  lidOffset.add(sheetMain);
  sheetMainGeo.dispose();

  const sheetFoldGeo = makeSubdividedSheet(L.boxW * 0.34, 0.064 * S, 0.0024 * S, {
    segX: 10,
    segY: 8,
    topWidthRatio: 1.24,
    bottomWidthRatio: 0.52,
    curveZ: -0.018 * S,
    slopeZ: -0.010 * S,
    wrapCurvX: -1.3,
    pleatAmp: 0.0038 * S,
    pleatCount: 2,
    centered: true
  });
  const sheetFold = markNamedPart(makeMesh('tissue_sheet_fold', sheetFoldGeo, matTissue));
  sheetFold.position.set(-0.006 * S, L.lidH + 0.026 * S, L.boxD * 0.5 - 0.006 * S);
  sheetFold.rotation.set(-0.14, -0.10, 0.06);
  lidOffset.add(sheetFold);
  sheetFoldGeo.dispose();

  if (hasSideTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.010 * S, L.trayH * 0.72, 0.006 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('side_caddy_tray', trayGeo, matBody));
    trayMesh.position.set(L.trayX, L.footH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const trayFootGeo = makeLatheProfile([
      [0, 0], [L.rFoot * 0.80, 0], [L.rFoot * 0.92, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
    ], 10);
    for (const sz of [-1, 1]) {
      const tFoot = makeMesh(`tray_foot_${sz > 0 ? 'f' : 'b'}`, trayFootGeo, matRubber);
      tFoot.position.set(L.trayX + L.trayW * 0.22, 0, sz * (L.trayD * 0.5 - 0.022 * S));
      animGroup.add(tFoot);
    }
    trayFootGeo.dispose();

    makeStrutBetween(
      'tray_brass_rail',
      [L.trayX + L.trayW * 0.5 + 0.003 * S, L.footH + L.trayH * 0.82, -L.trayD * 0.42],
      [L.trayX + L.trayW * 0.5 + 0.003 * S, L.footH + L.trayH * 0.82, L.trayD * 0.42],
      0.0035 * S,
      matTrim,
      { parent: animGroup, embed: 0.004 * S }
    );

    const bottleBaseY = L.footH + L.trayH * 0.28;
    const bottleZ = -L.trayD * 0.14;
    const bottleGeo = makeLatheProfile([
      [0, 0], [L.rBottle * 0.85, 0], [L.rBottle, 0.012 * S], [L.rBottle, 0.052 * S],
      [L.rBottle * 0.48, 0.068 * S], [L.rBottle * 0.48, 0.080 * S], [0, 0.080 * S]
    ], 14);
    const bottleMesh = markNamedPart(makeMesh('tray_diffuser_bottle', bottleGeo, matGlass, false));
    bottleMesh.position.set(L.trayX, bottleBaseY, bottleZ);
    animGroup.add(bottleMesh);
    bottleGeo.dispose();

    const oilGeo = makeLatheProfile([
      [0, 0.004 * S], [L.rBottle * 0.80, 0.004 * S], [L.rBottle * 0.84, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const oilMesh = makeMesh('tray_diffuser_oil', oilGeo, matOil);
    oilMesh.position.set(L.trayX, bottleBaseY, bottleZ);
    animGroup.add(oilMesh);
    oilGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, 0.066 * S], [L.rBottle * 0.55, 0.066 * S], [L.rBottle * 0.55, 0.082 * S], [0, 0.082 * S]
    ], 12);
    const collarMesh = makeMesh('tray_diffuser_collar', collarGeo, matTrim);
    collarMesh.position.set(L.trayX, bottleBaseY, bottleZ);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const reedEnds = [
      [L.trayX + 0.016 * S, bottleBaseY + 0.132 * S, bottleZ + 0.012 * S],
      [L.trayX - 0.012 * S, bottleBaseY + 0.138 * S, bottleZ - 0.014 * S],
      [L.trayX + 0.008 * S, bottleBaseY + 0.126 * S, bottleZ - 0.016 * S]
    ];
    for (let ri = 0; ri < reedEnds.length; ri++) {
      makeStrutBetween(
        `tray_diffuser_reed_${ri + 1}`,
        [L.trayX, bottleBaseY + 0.042 * S, bottleZ],
        reedEnds[ri],
        L.rReed,
        matBody,
        { parent: animGroup, embed: 0.004 * S }
      );
    }

    const dividerGeo = makeRoundedBox(L.trayW - 0.022 * S, L.trayH * 0.55, 0.007 * S, 0.002 * S, 1, 2.5);
    const dividerMesh = makeMesh('tray_inner_divider', dividerGeo, matTrim);
    dividerMesh.position.set(L.trayX, L.footH + L.trayH * 0.54, L.trayD * 0.16);
    animGroup.add(dividerMesh);
    dividerGeo.dispose();

    addAutoCollider(trayMesh, {
      name: 'col_side_tray',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  addSocket('interior_socket', animGroup, [0, L.footH + L.boxH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [L.boxW * 0.34, L.lidH, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(bodyMesh, {
    name: 'col_tissue_box_body',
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