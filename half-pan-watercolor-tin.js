// Asset: half_pan_watercolor_tin | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Hinged enameled 12-pan watercolor tin with mixing wells, fold-out palette flap, and travel brush.

export const meta = {
  id: 'half_pan_watercolor_tin',
  name: 'Half Pan Watercolor Tin',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'openable_container', 'crafting_tool', 'customizable_colorway'],
  sceneTags: ['watercolor', 'art', 'palette', 'painting', 'crafting', 'studio', 'tin'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center interior cavity of the watercolor tin for pigment pans or small tools',
    slot_1: 'Center channel slot for resting a travel watercolor brush or water pen',
    top_stack: 'Outer top surface of the enameled lid for stacking sketchbooks or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_enamel',
      options: ['cobalt_enamel', 'sage_studio', 'crimson_atelier']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tinWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.42,
      max: 0.68,
      step: 0.02
    },
    hasTravelBrush: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cobalt Studio Tin (Open)',
      values: { colorway: 'cobalt_enamel', accentColor: '', tinWidth: 0.54, hasTravelBrush: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sage Pocket Tin (Closed)',
      values: { colorway: 'sage_studio', accentColor: '', tinWidth: 0.42, hasTravelBrush: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Crimson Atelier Master Set',
      values: { colorway: 'crimson_atelier', accentColor: '', tinWidth: 0.68, hasTravelBrush: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Nocturne Palette',
      values: { colorway: 'cobalt_enamel', accentColor: '#00E5FF', tinWidth: 0.56, hasTravelBrush: true, openAmount: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Sage Refill Tray',
      values: { colorway: 'sage_studio', accentColor: '#FF9E2C', tinWidth: 0.60, hasTravelBrush: false, openAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'artist_water_jar',
    'linen_watercolor_sketchbook',
    'wooden_brush_rest',
    'brass_palette_knife'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_enamel', 'sage_studio', 'crimson_atelier'], 'cobalt_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tinWidth = clamp(options.tinWidth, 0.42, 0.68, 0.54);
  const hasTravelBrush = options.hasTravelBrush !== undefined ? Boolean(options.hasTravelBrush) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, tinWidth, hasTravelBrush, openAmount, nightMode, scale: scaleVal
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
    cobalt_enamel:   { enamel: '#264B7A', brass: '#D4A24C', enamelTrim: '#1B3659', brushWood: '#7A4B2A', accent: '#38D9F5', crestBg: '#1C395E' },
    sage_studio:     { enamel: '#466B5A', brass: '#C99B4E', enamelTrim: '#314D40', brushWood: '#8B5E3C', accent: '#FFAE42', crestBg: '#2F4A3D' },
    crimson_atelier: { enamel: '#8E2A36', brass: '#DEB155', enamelTrim: '#631C25', brushWood: '#5A341E', accent: '#FFD166', crestBg: '#661D26' }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_enamel;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const baseW = tinWidth * S;
  const baseD = 0.25 * S;
  const baseH = 0.056 * S;
  const footH = 0.012 * S;
  const wallT = 0.014 * S;
  const lidH = 0.028 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const cavityFloorY = footH + baseH * 0.24;
  const panCols = 6;
  const panGap = 0.008 * S;
  const panW = (innerW - panGap * (panCols + 1)) / panCols;
  const panD = 0.064 * S;
  const panH = 0.032 * S;
  const panRowZ = innerD * 0.5 - panD * 0.5 - 0.010 * S;
  const flapD = innerD * 0.72;
  const flapT = 0.010 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, wallT, lidH,
    lidHingeY, lidHingeZ, innerW, innerD, cavityFloorY,
    panCols, panGap, panW, panD, panH, panRowZ,
    flapD, flapT, smoothVal
  });

  const matEnamel = makeMat('mat_tin_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.34,
    metalness: 0.24,
    hdrMetalness: 0.45,
    microKind: 'panel_lines'
  });
  const matEnamelDark = makeMat('mat_tin_enamel_trim', 'secondary_trim', {
    color: pal.enamelTrim,
    roughness: 0.38,
    metalness: 0.22,
    hdrMetalness: 0.42
  });
  const matPorcelain = makeMat('mat_interior_porcelain', 'secondary_trim', {
    color: '#F7F4EC',
    roughness: 0.16,
    metalness: 0.04
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rubber_feet', 'secondary_trim', {
    color: '#2A2E35',
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matPanCup = makeMat('mat_pan_cup', 'secondary_trim', {
    color: '#EFECE2',
    roughness: 0.44,
    metalness: 0.02
  });
  const matBrushWood = makeMat('mat_brush_wood', 'wood_natural', {
    color: pal.brushWood,
    roughness: 0.52,
    metalness: 0.04
  });
  const matBrushBristle = makeMat('mat_brush_bristle', 'cloth_accent', {
    color: '#3B2A20',
    roughness: 0.72,
    metalness: 0.02
  });
  const matGlowAccent = makeMat('mat_tin_glow_accent', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const PIGMENT_HEXES = [
    '#F5D547', '#F2A922', '#E04F33', '#B82942', '#9E5434', '#C9963B',
    '#2850A8', '#2A8EC7', '#1E7A56', '#568C3B', '#3E4B5C', glowHex
  ];
  const pigmentMats = PIGMENT_HEXES.map((hex, idx) => {
    if (idx === 11) return matGlowAccent;
    return makeMat(`mat_pigment_${idx + 1}`, 'stone_mineral', {
      color: hex,
      roughness: 0.82,
      metalness: 0.02,
      microKind: 'stone'
    });
  });

  const washColors = ['#7AB8E8', '#E88C7A', '#E8C97A'];
  const washMats = washColors.map((hex, idx) => makeMat(`mat_well_wash_${idx + 1}`, 'primary_surface', {
    color: hex,
    roughness: 0.14,
    metalness: 0.02
  }));

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_enamel;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_tin_enamel) matByName.mat_tin_enamel.color.set(p.enamel);
    if (matByName.mat_tin_enamel_trim) matByName.mat_tin_enamel_trim.color.set(p.enamelTrim);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_brush_wood) matByName.mat_brush_wood.color.set(p.brushWood);
    if (matByName.mat_tin_glow_accent) {
      matByName.mat_tin_glow_accent.color.set(gHex);
      setDayEmissive(matByName.mat_tin_glow_accent, gHex, 0.12);
      setNightEmissive(matByName.mat_tin_glow_accent, gHex, 1.35);
    }
  });

  // --- Primary Base Tray (True Hollow Upward Cavity) ---
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.76, 0.008 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('tin_base', baseGeo, matEnamel));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Interior glossy porcelain liner + twin spring-steel pan rails
  const linerGeo = makeRoundedBox(L.innerW - 0.006 * S, 0.005 * S, L.innerD - 0.006 * S, 0.002 * S, 1, L.smoothVal);
  const linerMesh = makeMesh('tin_interior_liner', linerGeo, matPorcelain);
  linerMesh.position.set(0, L.cavityFloorY + 0.003 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.012 * S, 0.014 * S, 0.007 * S, 0.002 * S, 1, 2.5));
  for (const [rIdx, rz] of [[1, -(L.panRowZ - L.panD * 0.5 - 0.006 * S)], [2, L.panRowZ - L.panD * 0.5 - 0.006 * S]]) {
    const rail = makeMesh(`tin_pan_rail_${rIdx}`, railGeo, matBrass);
    rail.position.set(0, L.cavityFloorY + 0.010 * S, rz);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // 4 corner rubber feet + underside folded brass thumb ring (tucked above y=0)
  const footGeo = makeRoundedBox(0.036 * S, L.footH, 0.036 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tin_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.036 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const thumbBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.006 * S, 0.022 * S, 0.002 * S, 1, 2.4));
  const thumbBracket = makeMesh('tin_thumb_bracket', thumbBracketGeo, matBrass);
  thumbBracket.position.set(0, L.footH - 0.002 * S, 0);
  animGroup.add(thumbBracket);
  thumbBracketGeo.dispose();

  const thumbRingGeo = new THREE.TorusGeometry(0.036 * S, 0.0042 * S, 8, 18);
  const thumbRing = markNamedPart(makeMesh('tin_thumb_ring', thumbRingGeo, matBrass));
  thumbRing.rotation.x = Math.PI * 0.5;
  thumbRing.position.set(0, L.footH - 0.005 * S, 0.024 * S);
  animGroup.add(thumbRing);
  thumbRingGeo.dispose();

  // Front brass thumb clasp & luminous enamel cabochon affordance
  const claspBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.034 * S, 0.016 * S], [0.034 * S, 0.016 * S], [0.026 * S, -0.018 * S], [-0.026 * S, -0.018 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const claspBase = markNamedPart(makeMesh('tin_front_clasp', claspBaseGeo, matBrass));
  claspBase.position.set(0, L.footH + L.baseH * 0.62, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(claspBase);
  claspBaseGeo.dispose();

  const claspStudGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const claspStud = makeMesh('tin_clasp_gem', claspStudGeo, matGlowAccent, false);
  claspStud.position.set(0, L.footH + L.baseH * 0.62, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(claspStud);
  claspStudGeo.dispose();

  // Rear brass barrel hinge knuckles + continuous pin (Back-3/4 Polish)
  const rHinge = 0.009 * S;
  const knuckleGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.044 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [hIdx, hx] of [[1, -L.baseW * 0.32], [2, 0], [3, L.baseW * 0.32]]) {
    const knuckle = makeMesh(`tin_hinge_knuckle_${hIdx}`, knuckleGeo, matBrass);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, L.baseW * 0.76, 8);
  pinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('tin_hinge_pin', pinGeo, matEnamelDark);
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ - 0.004 * S);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // --- 12 Sculpted Half-Pans (2 Rows x 6 Columns) ---
  const cupGeo = makeRoundedBox(L.panW, L.panH, L.panD, 0.005 * S, 1, 2.3);
  const cakeGeo = makeRoundedBox(L.panW * 0.84, L.panH * 0.56, L.panD * 0.82, 0.006 * S, 1, 2.2);
  const startX = -L.innerW * 0.5 + L.panGap + L.panW * 0.5;
  let panIndex = 0;

  for (const rowZ of [-L.panRowZ, L.panRowZ]) {
    for (let c = 0; c < L.panCols; c++) {
      const px = startX + c * (L.panW + L.panGap);
      const jitterYaw = (rand() - 0.5) * 0.045;
      const cup = makeMesh(`half_pan_cup_${panIndex + 1}`, cupGeo, matPanCup);
      cup.position.set(px, L.cavityFloorY + 0.005 * S + L.panH * 0.5, rowZ);
      cup.rotation.y = jitterYaw;
      animGroup.add(cup);

      const cake = makeMesh(`half_pan_pigment_${panIndex + 1}`, cakeGeo, pigmentMats[panIndex], panIndex !== 11);
      cake.position.set(px, L.cavityFloorY + 0.005 * S + L.panH * 0.78, rowZ);
      cake.rotation.y = jitterYaw;
      animGroup.add(cake);
      panIndex++;
    }
  }
  cupGeo.dispose();
  cakeGeo.dispose();

  // --- Optional Travel Watercolor Brush & Articulated Fold-Out Mixing Flap ---
  if (hasTravelBrush) {
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.016 * S, 0.024 * S, 0.003 * S, 1, 2.4));
    for (const [cIdx, cx] of [[1, -L.innerW * 0.24], [2, L.innerW * 0.24]]) {
      const clip = makeMesh(`brush_clip_${cIdx}`, clipGeo, matBrass);
      clip.position.set(cx, L.cavityFloorY + 0.012 * S, 0);
      animGroup.add(clip);
    }
    clipGeo.dispose();

    const brushY = L.cavityFloorY + 0.020 * S;
    const brushTotalW = L.innerW * 0.84;
    const handleLen = brushTotalW * 0.64;
    const ferruleLen = brushTotalW * 0.18;
    const tipLen = brushTotalW * 0.18;
    const rBrush = 0.0105 * S;

    const handleGeo = makeLatheProfile([
      [0, 0], [rBrush * 0.45, 0.004 * S], [rBrush * 0.72, handleLen * 0.35],
      [rBrush * 1.0, handleLen * 0.82], [rBrush * 0.92, handleLen], [0, handleLen]
    ], 12);
    handleGeo.rotateZ(-Math.PI * 0.5);
    const brushHandle = markNamedPart(makeMesh('travel_brush_handle', handleGeo, matBrushWood));
    brushHandle.position.set(-brushTotalW * 0.5, brushY, 0);
    animGroup.add(brushHandle);
    handleGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, 0], [rBrush * 0.96, 0], [rBrush * 0.96, ferruleLen * 0.45],
      [rBrush * 0.82, ferruleLen], [0, ferruleLen]
    ], 12);
    ferruleGeo.rotateZ(-Math.PI * 0.5);
    const brushFerrule = makeMesh('travel_brush_ferrule', ferruleGeo, matBrass);
    brushFerrule.position.set(-brushTotalW * 0.5 + handleLen - 0.004 * S, brushY, 0);
    animGroup.add(brushFerrule);
    ferruleGeo.dispose();

    const tipGeo = makeLatheProfile([
      [0, 0], [rBrush * 0.76, 0], [rBrush * 0.72, tipLen * 0.35],
      [rBrush * 0.38, tipLen * 0.75], [0, tipLen]
    ], 12);
    tipGeo.rotateZ(-Math.PI * 0.5);
    const brushTip = makeMesh('travel_brush_bristle', tipGeo, matBrushBristle);
    brushTip.position.set(-brushTotalW * 0.5 + handleLen + ferruleLen - 0.008 * S, brushY, 0);
    animGroup.add(brushTip);
    tipGeo.dispose();

    // Articulated front fold-out mixing flap (folds inward when closed, swings out forward when open)
    const flapRatio = openAmount >= 0.30 ? Math.min(1.0, (openAmount - 0.25) / 0.55) : 0.0;
    const flapPivot = markNamedPart(mountPivotAtLocal('mixing_flap_pivot', animGroup, [0, L.lidHingeY - 0.004 * S, L.baseD * 0.5 - L.wallT * 0.55], {
      role: 'flap_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 168] },
      defaultOpenRatio: flapRatio
    }));
    const flapOffset = makeOffsetGroup(flapPivot, 'mixing_flap_offset', { rot: [flapRatio * 2.86, 0, 0] });

    const flapGeo = makeRecessedPanel(L.innerW - 0.008 * S, L.flapT, L.flapD, 0.012 * S, L.flapT * 0.55, 0.003 * S, { upAxis: '-y' });
    const flapMesh = markNamedPart(makeMesh('tin_mixing_flap', flapGeo, matPorcelain));
    flapMesh.position.set(0, 0, -L.flapD * 0.5);
    flapOffset.add(flapMesh);
    flapGeo.dispose();

    const flapRibGeo = makeRoundedBox(0.008 * S, L.flapT * 0.45, L.flapD - 0.022 * S, 0.002 * S, 1, 2.2);
    for (const [fIdx, fx] of [[1, -L.innerW * 0.16], [2, L.innerW * 0.16]]) {
      const fRib = makeMesh(`mixing_flap_rib_${fIdx}`, flapRibGeo, matPorcelain);
      fRib.position.set(fx, -L.flapT * 0.22, -L.flapD * 0.5);
      flapOffset.add(fRib);
    }
    flapRibGeo.dispose();
  }

  // --- Hinged Enameled Lid (Hollow Mixing Well Interior + Stamped Crest Exterior) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-165, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 2.05, 0, 0] });

  const lidW = L.baseW + 0.006 * S;
  const lidD = L.baseD + 0.006 * S;
  const lidGeo = makeRecessedPanel(lidW, L.lidH, lidD, L.wallT * 0.9, L.lidH * 0.72, 0.007 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('tin_lid', lidGeo, matEnamel));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // White porcelain mixing palette insert inside hollow lid
  const lidPalGeo = makeRoundedBox(lidW - L.wallT * 2.1, 0.005 * S, lidD - L.wallT * 2.1, 0.002 * S, 1, 2.3);
  const lidPal = makeMesh('lid_mixing_plate', lidPalGeo, matPorcelain);
  lidPal.position.set(0, L.lidH * 0.72, L.baseD * 0.5);
  lidOffset.add(lidPal);
  lidPalGeo.dispose();

  // 2 raised mixing well dividers + 3 glossy watercolor wash puddles
  const divGeo = makeRoundedBox(0.010 * S, 0.011 * S, lidD - L.wallT * 2.6, 0.003 * S, 1, 2.3);
  for (const [dIdx, dx] of [[1, -L.baseW * 0.16], [2, L.baseW * 0.16]]) {
    const div = makeMesh(`lid_well_divider_${dIdx}`, divGeo, matPorcelain);
    div.position.set(dx, L.lidH * 0.56, L.baseD * 0.5);
    lidOffset.add(div);
  }
  divGeo.dispose();

  const wellW = L.baseW * 0.24;
  const washGeo = makeRoundedBox(wellW * 0.72, 0.0035 * S, lidD * 0.52, 0.012 * S, 1, 2.2);
  for (const [wIdx, wx] of [[0, -L.baseW * 0.31], [1, 0], [2, L.baseW * 0.31]]) {
    const wash = makeMesh(`lid_wash_puddle_${wIdx + 1}`, washGeo, washMats[wIdx]);
    wash.position.set(wx, L.lidH * 0.65, L.baseD * 0.5);
    lidOffset.add(wash);
  }
  washGeo.dispose();

  // Exterior top decorative rim rib + front lid clasp lip
  const topRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW * 0.86, 0.006 * S, lidD * 0.76, 0.003 * S, 1, 2.4));
  const topRim = makeMesh('lid_top_emboss', topRimGeo, matEnamelDark);
  topRim.position.set(0, L.lidH + 0.001 * S, L.baseD * 0.5);
  lidOffset.add(topRim);
  topRimGeo.dispose();

  const lidLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.4));
  const lidLip = makeMesh('lid_clasp_lip', lidLipGeo, matBrass);
  lidLip.position.set(0, 0.004 * S, L.baseD + 0.008 * S);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  // Top enamel brand crest decal (512x256 with explicit maxWidth on fillText)
  const matCrestDecal = makeCanvasDecal('mat_lid_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.crestBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB459';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = '#F7F4EC';
    ctx2d.font = 'bold 44px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER 12', w * 0.5, h * 0.40, w - 96);
    ctx2d.fillStyle = '#DFB459';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('HALF-PAN WATERCOLOR', w * 0.5, h * 0.68, w - 104);
  }, { width: 512, height: 256, roughness: 0.28, metalness: 0.18 });

  mountSurfaceDecal('lid_top_crest_decal', topRim, matCrestDecal, [lidW * 0.72, lidD * 0.58], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // --- Standard Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.panH * 0.85, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.cavityFloorY + 0.022 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.005 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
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