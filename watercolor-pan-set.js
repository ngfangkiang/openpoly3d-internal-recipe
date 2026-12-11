// Asset: watercolor_pan_set | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Hinged enamel watercolor tin with half-pan array, mixing well lid, and travel brush.
export const meta = {
  id: 'watercolor_pan_set',
  name: 'Watercolor Pan Set',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['art', 'watercolor', 'palette', 'painting', 'crafting', 'stationery', 'studio', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the watercolor pan tray for attaching a brush, sponge, or pigment pickup',
    top_stack: 'Top center of the hinged tin lid for stacking sketchbooks or small art tools',
    slot_1: 'Front internal brush trough for docking a travel watercolor brush or pen'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'enamel_midnight',
      options: ['enamel_midnight', 'studio_cream', 'brass_atelier']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panRows: {
      type: 'select',
      group: 'structure',
      default: '12_pan',
      options: ['12_pan', '18_pan', '24_pan']
    },
    hasTravelBrush: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.7,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Midnight Enamel 12-Pan',
      values: { colorway: 'enamel_midnight', accentColor: '', panRows: '12_pan', hasTravelBrush: true, openAmount: 0.7, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Pocket Tin',
      values: { colorway: 'studio_cream', accentColor: '', panRows: '12_pan', hasTravelBrush: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Brass Atelier 24-Pan',
      values: { colorway: 'brass_atelier', accentColor: '', panRows: '24_pan', hasTravelBrush: true, openAmount: 0.8, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Iridescent Studio Night',
      values: { colorway: 'enamel_midnight', accentColor: '#00E5FF', panRows: '18_pan', hasTravelBrush: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Studio 24-Pan',
      values: { colorway: 'studio_cream', accentColor: '#FF9E2C', panRows: '24_pan', hasTravelBrush: false, openAmount: 0.9, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'artist_brush_jar',
    'wooden_tabletop_easel',
    'linen_sketchbook_open',
    'ceramic_water_cup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['enamel_midnight', 'studio_cream', 'brass_atelier'], 'enamel_midnight');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panRows = pick(options.panRows, ['12_pan', '18_pan', '24_pan'], '12_pan');
  const hasTravelBrush = options.hasTravelBrush !== undefined ? Boolean(options.hasTravelBrush) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.7);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, panRows, hasTravelBrush, openAmount, nightMode, scale: scaleVal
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
    enamel_midnight: { tin: '#253247', interior: '#F7F2E7', hardware: '#D4A24C', rubber: '#2F343D', wood: '#8B5430', accent: '#FF3B6B', labelBg: '#1B2536', labelInk: '#F2D28B' },
    studio_cream:    { tin: '#EDE4D3', interior: '#FFFDF7', hardware: '#B8C4D0', rubber: '#4B4843', wood: '#9C6B3F', accent: '#2F6FD6', labelBg: '#2C3E50', labelInk: '#FFF6E5' },
    brass_atelier:   { tin: '#6A4A2E', interior: '#F4ECDC', hardware: '#E2B456', rubber: '#3A322C', wood: '#5C3820', accent: '#FF9E2C', labelBg: '#3D2817', labelInk: '#F6D37A' }
  };
  const pal = PALETTES[colorway] || PALETTES.enamel_midnight;
  const accentHex = resolveHex(accentColor, pal.accent);

  const PAN_CONFIG = {
    '12_pan': { cols: 6, rows: 2, baseW: 0.44, baseD: 0.27 },
    '18_pan': { cols: 9, rows: 2, baseW: 0.56, baseD: 0.27 },
    '24_pan': { cols: 8, rows: 3, baseW: 0.52, baseD: 0.34 }
  };
  const cfg = PAN_CONFIG[panRows] || PAN_CONFIG['12_pan'];

  const S = scaleVal;
  const baseW = cfg.baseW * S;
  const baseD = cfg.baseD * S;
  const baseH = 0.064 * S;
  const footH = 0.014 * S;
  const wallThick = 0.018 * S;
  const recessDepth = baseH * 0.78;
  const cavityFloorY = footH + (baseH - recessDepth);
  const lidH = 0.036 * S;
  const lidW = baseW * 1.012;
  const lidD = baseD * 1.012;
  const lidRecessDepth = lidH * 0.72;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const brushChannelD = 0.044 * S;
  const innerW = baseW - wallThick * 2 - 0.012 * S;
  const innerD = baseD - wallThick * 2 - 0.012 * S;
  const panAreaD = innerD - brushChannelD;

  const L = strictLayout({
    S, cols: cfg.cols, rows: cfg.rows,
    baseW, baseD, baseH, footH, wallThick, recessDepth, cavityFloorY,
    lidH, lidW, lidD, lidRecessDepth, lidHingeY, lidHingeZ,
    brushChannelD, innerW, innerD, panAreaD
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matTin = makeMat('mat_tin_enamel', 'primary_surface', {
    color: pal.tin, roughness: 0.36, metalness: 0.34, hdrMetalness: 0.72, clearcoat: 0.35, clearcoatRoughness: 0.22
  });
  const matInterior = makeMat('mat_enamel_interior', 'secondary_trim', {
    color: pal.interior, roughness: 0.42, metalness: 0.04
  });
  const matHardware = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rubber_feet', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matBrushWood = makeMat('mat_brush_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.02
  });
  const matBristle = makeMat('mat_brush_bristle', 'cloth_accent', {
    color: '#4E3524', roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matSponge = makeMat('mat_sea_sponge', 'organic_skin', {
    color: '#D8B46C', roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matPanCup = makeMat('mat_pan_cup', 'secondary_trim', {
    color: '#FAF6EE', roughness: 0.46, metalness: 0.02
  });
  const matAccentCore = makeMat('mat_clasp_gem', 'emissive_core', {
    color: accentHex, roughness: 0.12, metalness: 0.16,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.25 : 0.16,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.16,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const PIGMENT_HEXES = [
    '#F4D03F', '#F39C12', '#E74C3C', '#C0392B',
    '#8E44AD', '#2980B9', '#1ABC9C', '#27AE60',
    '#7D9B38', '#C67D3B', '#8D4925', '#34495E'
  ];
  const pigmentMats = PIGMENT_HEXES.map((hex, idx) =>
    makeMat(`mat_pigment_${idx + 1}`, 'cloth_accent', {
      color: hex, roughness: 0.78, metalness: 0.02
    })
  );

  const WASH_HEXES = ['#4A90D9', '#E06B88', '#E5A84B'];
  const washMats = WASH_HEXES.map((hex, idx) =>
    makeMat(`mat_wash_puddle_${idx + 1}`, 'glass_clear', {
      color: hex, roughness: 0.12, metalness: 0.06, transparent: true, opacity: 0.84, depthWrite: false
    })
  );

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.enamel_midnight;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_tin_enamel) matByName.mat_tin_enamel.color.set(p.tin);
    if (matByName.mat_enamel_interior) matByName.mat_enamel_interior.color.set(p.interior);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.hardware);
    if (matByName.mat_rubber_feet) matByName.mat_rubber_feet.color.set(p.rubber);
    if (matByName.mat_brush_wood) matByName.mat_brush_wood.color.set(p.wood);
    if (matByName.mat_clasp_gem) {
      matByName.mat_clasp_gem.color.set(aHex);
      setDayEmissive(matByName.mat_clasp_gem, aHex, 0.16);
      setNightEmissive(matByName.mat_clasp_gem, aHex, 1.25);
    }
  });

  // 1. Primary Tin Base (Hollow upward cavity)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.recessDepth, 0.008 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('tin_base_body', baseGeo, matTin));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Inner porcelain enamel tray floor
  const linerH = 0.008 * S;
  const linerGeo = makeRoundedBox(L.innerW + 0.004 * S, linerH, L.innerD + 0.004 * S, 0.003 * S, 1, smoothVal);
  const linerMesh = markNamedPart(makeMesh('tin_inner_liner', linerGeo, matInterior));
  linerMesh.position.set(0, L.cavityFloorY + linerH * 0.5 - 0.001 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // 4 chunky rubberized corner feet resting flat on y = 0
  const footMeshH = L.footH + 0.006 * S;
  const footGeo = makeRoundedBox(0.036 * S, footMeshH, 0.036 * S, 0.007 * S, 1, 2.3);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tin_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.036 * S), footMeshH * 0.5, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Brass corner accent rivets on front & rear walls
  const rRivet = 0.0055 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rivet = makeMesh(`tin_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matHardware);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.024 * S), L.footH + L.baseH * 0.56, sz * (L.baseD * 0.5 + 0.002 * S));
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();

  // Front brass latch catch + faceted accent jewel
  const catchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0.018 * S], [0.032 * S, 0.018 * S], [0.026 * S, -0.020 * S], [0, -0.028 * S], [-0.026 * S, -0.020 * S]],
    0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const latchCatch = markNamedPart(makeMesh('tin_front_latch', catchGeo, matHardware));
  latchCatch.position.set(0, L.footH + L.baseH * 0.58, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(latchCatch);
  catchGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  const claspGem = markNamedPart(makeMesh('tin_clasp_gem', claspGemGeo, matAccentCore, false));
  claspGem.position.set(0, L.footH + L.baseH * 0.58, L.baseD * 0.5 + 0.013 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  // Back-3/4 craftsmanship: twin brass barrel hinge knuckles + folded thumb ring saddle
  const knuckleLen = 0.048 * S;
  const rKnuckle = 0.0085 * S;
  const knuckleGeo = makeLatheProfile([
    [0, -knuckleLen * 0.5],
    [rKnuckle * 0.72, -knuckleLen * 0.5],
    [rKnuckle, -knuckleLen * 0.42],
    [rKnuckle, knuckleLen * 0.42],
    [rKnuckle * 0.72, knuckleLen * 0.5],
    [0, knuckleLen * 0.5]
  ], 10);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(knuckleLen * 0.92, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.4));
  for (const [hi, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const knuckle = markNamedPart(makeMesh(`tin_hinge_knuckle_${hi}`, knuckleGeo, matHardware));
    knuckle.rotation.z = -Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(knuckle);

    const leaf = makeMesh(`tin_hinge_leaf_${hi}`, hingeLeafGeo, matHardware);
    leaf.position.set(hx, L.lidHingeY - 0.014 * S, L.lidHingeZ - 0.002 * S);
    animGroup.add(leaf);
  }
  knuckleGeo.dispose();
  hingeLeafGeo.dispose();

  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const thumbSaddle = makeMesh('tin_rear_thumb_saddle', saddleGeo, matHardware);
  thumbSaddle.position.set(0, L.footH + L.baseH * 0.46, L.lidHingeZ - 0.003 * S);
  animGroup.add(thumbSaddle);
  saddleGeo.dispose();

  const rThumbRing = 0.022 * S;
  const thumbRingGeo = new THREE.TorusGeometry(rThumbRing, 0.0048 * S, 8, 16);
  const thumbRing = markNamedPart(makeMesh('tin_thumb_ring', thumbRingGeo, matHardware));
  thumbRing.rotation.x = Math.PI * 0.44;
  thumbRing.position.set(0, L.footH + L.baseH * 0.42, L.lidHingeZ - rThumbRing * 0.85);
  animGroup.add(thumbRing);
  thumbRingGeo.dispose();

  // 2. Watercolor Half-Pan Array & Brass Retaining Rails
  const panFloorY = L.cavityFloorY + linerH - 0.002 * S;
  const panGapX = 0.006 * S;
  const panGapZ = 0.008 * S;
  const panW = (L.innerW - panGapX * (L.cols + 1)) / L.cols;
  const panD = (L.panAreaD - panGapZ * (L.rows + 1)) / L.rows;
  const panCupH = 0.028 * S;

  const panCupGeo = makeRoundedBox(panW, panCupH, panD, 0.0045 * S, 1, 2.35, 1.05);
  const cakeW = panW - 0.009 * S;
  const cakeD = panD - 0.009 * S;
  const cakeH = 0.014 * S;
  const cakeGeo = makeRoundedBox(cakeW, cakeH, cakeD, 0.005 * S, 2, 2.15, 0.94);

  const panStartZ = -L.innerD * 0.5 + panGapZ;
  const shimmerIndex = L.cols - 1;

  for (let r = 0; r < L.rows; r++) {
    const pz = panStartZ + r * (panD + panGapZ) + panD * 0.5;
    for (let c = 0; c < L.cols; c++) {
      const px = -L.innerW * 0.5 + panGapX + c * (panW + panGapX) + panW * 0.5;
      const flatIdx = r * L.cols + c;

      const cup = makeMesh(`pan_cup_${r + 1}_${c + 1}`, panCupGeo, matPanCup);
      cup.position.set(px, panFloorY + panCupH * 0.5, pz);
      animGroup.add(cup);

      const isShimmer = (r === 0 && c === shimmerIndex);
      const cakeMat = isShimmer ? matAccentCore : pigmentMats[flatIdx % pigmentMats.length];
      const dipDelta = (rand() - 0.5) * 0.0026 * S;
      const cake = makeMesh(`pan_pigment_${r + 1}_${c + 1}`, cakeGeo, cakeMat, !isShimmer);
      cake.position.set(px, panFloorY + panCupH - cakeH * 0.36 + dipDelta, pz);
      animGroup.add(cake);
    }
  }
  panCupGeo.dispose();
  cakeGeo.dispose();

  // Retaining divider rails separating pan rows & brush channel
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.008 * S, 0.016 * S, 0.0055 * S, 0.0018 * S, 1, 2.5));
  for (let r = 1; r <= L.rows; r++) {
    const rz = panStartZ + r * (panD + panGapZ) - panGapZ * 0.5;
    const rail = markNamedPart(makeMesh(`pan_retaining_rail_${r}`, railGeo, matHardware));
    rail.position.set(0, panFloorY + 0.011 * S, rz);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // 3. Conditional Structure: Travel Watercolor Brush & Natural Sea Sponge in front channel
  const brushChannelZ = L.innerD * 0.5 - L.brushChannelD * 0.5;
  if (hasTravelBrush) {
    const brushTotalLen = Math.min(L.innerW * 0.72, 0.34 * S);
    const rBrush = 0.0085 * S;
    const handleLen = brushTotalLen * 0.64;
    const ferruleLen = brushTotalLen * 0.18;
    const bristleLen = brushTotalLen * 0.18;
    const brushY = panFloorY + rBrush + 0.001 * S;
    const brushStartX = -L.innerW * 0.44;

    const handleGeo = makeLatheProfile([
      [0, 0],
      [rBrush * 0.38, 0.004 * S],
      [rBrush * 0.65, handleLen * 0.35],
      [rBrush * 1.0, handleLen * 0.85],
      [rBrush * 0.92, handleLen],
      [0, handleLen]
    ], 12);
    const brushHandle = markNamedPart(makeMesh('travel_brush_handle', handleGeo, matBrushWood));
    brushHandle.rotation.z = -Math.PI * 0.5;
    brushHandle.position.set(brushStartX, brushY, brushChannelZ);
    animGroup.add(brushHandle);
    handleGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, 0],
      [rBrush * 0.96, 0],
      [rBrush * 0.98, ferruleLen * 0.5],
      [rBrush * 0.82, ferruleLen],
      [0, ferruleLen]
    ], 12);
    const brushFerrule = markNamedPart(makeMesh('travel_brush_ferrule', ferruleGeo, matHardware));
    brushFerrule.rotation.z = -Math.PI * 0.5;
    brushFerrule.position.set(brushStartX + handleLen - 0.002 * S, brushY, brushChannelZ);
    animGroup.add(brushFerrule);
    ferruleGeo.dispose();

    const bristleGeo = makeLatheProfile([
      [0, 0],
      [rBrush * 0.78, 0],
      [rBrush * 0.86, bristleLen * 0.28],
      [rBrush * 0.52, bristleLen * 0.68],
      [0, bristleLen]
    ], 10);
    const brushBristle = markNamedPart(makeMesh('travel_brush_tip', bristleGeo, matBristle));
    brushBristle.rotation.z = -Math.PI * 0.5;
    brushBristle.position.set(brushStartX + handleLen + ferruleLen - 0.003 * S, brushY, brushChannelZ);
    animGroup.add(brushBristle);
    bristleGeo.dispose();

    // Miniature natural sea sponge nestled at the right end of the brush channel
    const spongeGeo = makeSmoothBlob(0.017 * S, {
      wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.4, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.95, seed: 19
    });
    const seaSponge = markNamedPart(makeMesh('artist_sea_sponge', spongeGeo, matSponge));
    seaSponge.position.set(L.innerW * 0.39, panFloorY + 0.011 * S, brushChannelZ);
    seaSponge.rotation.y = 0.25;
    animGroup.add(seaSponge);
    spongeGeo.dispose();
  }

  // 4. Hinged Lid with Mixing Wells & Artisan Label Decal
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-145, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 2.15, 0, 0] });

  const lidGeo = makeRecessedPanel(L.lidW, L.lidH, L.lidD, L.wallThick, L.lidRecessDepth, 0.008 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('tin_lid_shell', lidGeo, matTin));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Inner enamel mixing tray lining & raised well dividers
  const lidInnerCeilY = L.lidRecessDepth;
  const mixPlateH = 0.005 * S;
  const mixPlateGeo = makeRoundedBox(L.innerW + 0.004 * S, mixPlateH, L.innerD + 0.004 * S, 0.002 * S, 1, 2.3);
  const mixPlate = markNamedPart(makeMesh('lid_mixing_tray', mixPlateGeo, matInterior));
  mixPlate.position.set(0, lidInnerCeilY - mixPlateH * 0.5 + 0.001 * S, L.baseD * 0.5);
  lidOffset.add(mixPlate);
  mixPlateGeo.dispose();

  const mixRibH = 0.011 * S;
  const mixRibGeo = makeRoundedBox(0.008 * S, mixRibH, L.innerD - 0.012 * S, 0.003 * S, 1, 2.2);
  const wellCount = 4;
  for (let wi = 1; wi < wellCount; wi++) {
    const wx = -L.innerW * 0.5 + (L.innerW / wellCount) * wi;
    const rib = makeMesh(`lid_mixing_divider_${wi}`, mixRibGeo, matInterior);
    rib.position.set(wx, lidInnerCeilY - mixPlateH - mixRibH * 0.5 + 0.002 * S, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  mixRibGeo.dispose();

  // Glossy translucent watercolor wash puddles inside 3 mixing wells
  const puddleGeo = makeSmoothBlob(0.028 * S, {
    wSeg: 10, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.15, scaleY: 0.12, scaleZ: 1.25, seed: 31
  });
  for (let wi = 0; wi < 3; wi++) {
    const wx = -L.innerW * 0.5 + (L.innerW / wellCount) * (wi + 0.5);
    const wz = L.baseD * 0.5 + (wi % 2 === 0 ? -0.016 : 0.014) * S;
    const puddle = makeMesh(`lid_wash_puddle_${wi + 1}`, puddleGeo, washMats[wi], false);
    puddle.position.set(wx, lidInnerCeilY - mixPlateH - 0.0025 * S, wz);
    puddle.rotation.y = wi * 0.9;
    lidOffset.add(puddle);
  }
  puddleGeo.dispose();

  // Front lid clasp lip tab
  const lipTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  const lipTab = makeMesh('tin_lid_clasp_tab', lipTabGeo, matHardware);
  lipTab.position.set(0, 0.008 * S, L.baseD + 0.005 * S);
  lidOffset.add(lipTab);
  lipTabGeo.dispose();

  // Embossed Artisan Atelier Label Decal on outer lid top
  const matLidLabel = makeCanvasDecal('mat_lid_atelier_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER AQUARELLE', w * 0.5, h * 0.42, w - 80);

    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('FINE ARTIST WATERCOLOR', w * 0.5, h * 0.68, w - 96);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('tin_lid_brand_decal', lidMesh, matLidLabel, [L.lidW * 0.66, L.lidD * 0.54], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 5. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, panFloorY + panCupH + 0.004 * S, -L.brushChannelD * 0.4], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.004 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, panFloorY + 0.012 * S, brushChannelZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_watercolor_tin',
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