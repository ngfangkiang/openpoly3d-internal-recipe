// Asset: library_book_slot | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Freestanding campus library book return kiosk with hinged drop flap, pull-out padded bin, rear service door & night status bar.

export const meta = {
  id: 'library_book_slot',
  name: 'Library Book Return Slot',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'book_drop_slot', 'campus_fixture', 'customizable_colorway'],
  sceneTags: ['library', 'book', 'slot', 'return', 'campus', 'school', 'cabinet', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front book-drop chute aperture for inserting returned books or tomes',
    interior_socket: 'Padded pull-out lower return bin cavity for collected books',
    top_stack: 'Top sorting deck for stacking books, signs, or small desk props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_oak',
      options: ['heritage_oak', 'campus_navy', 'sage_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 1.00,
      step: 0.04
    },
    hasStatusHeader: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Heritage Oak Return Kiosk',
      values: { colorway: 'heritage_oak', accentColor: '', cabinetWidth: 0.78, hasStatusHeader: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hallway Drop',
      values: { colorway: 'sage_enamel', accentColor: '', cabinetWidth: 0.62, hasStatusHeader: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Campus Return Bin',
      values: { colorway: 'campus_navy', accentColor: '', cabinetWidth: 1.00, hasStatusHeader: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: '24H Illuminated Return',
      values: { colorway: 'campus_navy', accentColor: '#00E5FF', cabinetWidth: 0.82, hasStatusHeader: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Flat-Top Counter Drop',
      values: { colorway: 'heritage_oak', accentColor: '#FF9E2C', cabinetWidth: 0.90, hasStatusHeader: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'campus_wooden_bookshelf',
    'library_study_carrel',
    'librarian_checkout_desk',
    'rolling_book_return_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_oak', 'campus_navy', 'sage_enamel'], 'heritage_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.62, 1.00, 0.78);
  const hasStatusHeader = options.hasStatusHeader !== undefined ? Boolean(options.hasStatusHeader) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasStatusHeader, openAmount, nightMode, scale: S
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
    heritage_oak: { body: '#8C5B34', trim: '#D4A24C', iron: '#363D47', pad: '#2E5E4E', bookA: '#C93B4B', bookB: '#2F6FD6', bookC: '#3B8C5A', glow: '#FF9E2C' },
    campus_navy:  { body: '#2B4263', trim: '#C6D1DC', iron: '#252B34', pad: '#8E3B46', bookA: '#E09F3E', bookB: '#3B8C5A', bookC: '#C93B4B', glow: '#00E5FF' },
    sage_enamel:  { body: '#587A68', trim: '#D6AE5C', iron: '#3A4240', pad: '#6E4726', bookA: '#C93B4B', bookB: '#2F6FD6', bookC: '#D4A24C', glow: '#FFF0A0' }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cabW = cabinetWidth * S;
  const cabD = 0.56 * S;
  const footH = 0.032 * S;
  const plinthH = 0.075 * S;
  const lowerH = 0.60 * S;
  const upperH = 0.44 * S;
  const topCapH = 0.044 * S;
  const baseStartY = footH + plinthH;
  const upperStartY = baseStartY + lowerH;
  const topDeckY = upperStartY + upperH + topCapH;
  const slotW = Math.min(cabW - 0.16 * S, 0.46 * S);
  const slotH = 0.115 * S;
  const slotCenterY = upperStartY + upperH * 0.54;
  const slotTopY = slotCenterY + slotH * 0.5 - 0.008 * S;
  const slotHingeZ = cabD * 0.5 - 0.018 * S;
  const binW = cabW - 0.13 * S;
  const binH = lowerH - 0.11 * S;
  const binD = cabD - 0.14 * S;
  const drawerStroke = 0.34 * S;
  const headerH = 0.25 * S;
  const sm = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, cabW, cabD, footH, plinthH, lowerH, upperH, topCapH,
    baseStartY, upperStartY, topDeckY,
    slotW, slotH, slotCenterY, slotTopY, slotHingeZ,
    binW, binH, binD, drawerStroke, headerH, sm
  });

  const isWood = colorway === 'heritage_oak';
  const matBody = makeMat('mat_slot_body', isWood ? 'wood_natural' : 'primary_surface', {
    color: pal.body,
    roughness: isWood ? 0.74 : 0.46,
    metalness: isWood ? 0.02 : 0.08,
    microKind: isWood ? 'wood' : 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_slot_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_slot_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matPad = makeMat('mat_slot_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBookA = makeMat('mat_slot_book_a', 'secondary_trim', {
    color: pal.bookA, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matBookB = makeMat('mat_slot_book_b', 'secondary_trim', {
    color: pal.bookB, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matBookC = makeMat('mat_slot_book_c', 'secondary_trim', {
    color: pal.bookC, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matPages = makeMat('mat_slot_pages', 'secondary_trim', {
    color: '#F4ECDC', roughness: 0.88, metalness: 0.01
  });
  const matGlow = makeMat('mat_slot_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_slot_body) matByName.mat_slot_body.color.set(p.body);
    if (matByName.mat_slot_trim) matByName.mat_slot_trim.color.set(p.trim);
    if (matByName.mat_slot_iron) matByName.mat_slot_iron.color.set(p.iron);
    if (matByName.mat_slot_pad) matByName.mat_slot_pad.color.set(p.pad);
    if (matByName.mat_slot_book_a) matByName.mat_slot_book_a.color.set(p.bookA);
    if (matByName.mat_slot_book_b) matByName.mat_slot_book_b.color.set(p.bookB);
    if (matByName.mat_slot_book_c) matByName.mat_slot_book_c.color.set(p.bookC);
    if (matByName.mat_slot_glow) {
      matByName.mat_slot_glow.color.set(g);
      setDayEmissive(matByName.mat_slot_glow, g, 0.22);
      setNightEmissive(matByName.mat_slot_glow, g, 1.55);
    }
  });

  // 1. Plinth & Leveling Feet
  const footGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.012 * S], [0.026 * S, L.footH], [0, L.footH]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const f = makeMesh(`slot_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      f.position.set(sx * (L.cabW * 0.5 - 0.065 * S), 0, sz * (L.cabD * 0.5 - 0.065 * S));
      animGroup.add(f);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.032 * S, L.plinthH, L.cabD - 0.032 * S, 0.012 * S, 2, L.sm));
  const plinthMesh = markNamedPart(makeMesh('slot_plinth_base', plinthGeo, matIron));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower Cabinet Carcass (recessed +Z cavity for pull-out return bin)
  const lowerGeo = makeRecessedPanel(L.cabW, L.lowerH, L.cabD, 0.048 * S, L.cabD * 0.78, 0.014 * S, { upAxis: '+z' });
  const lowerCarcass = markNamedPart(makeMesh('slot_lower_carcass', lowerGeo, matBody));
  lowerCarcass.position.set(0, L.baseStartY + L.lowerH * 0.5, 0);
  animGroup.add(lowerCarcass);
  lowerGeo.dispose();

  // 3. Upper Chute Housing (recessed +Z book-drop chute bay)
  const upperW = L.cabW - 0.016 * S;
  const upperD = L.cabD - 0.016 * S;
  const upperGeo = makeRecessedPanel(upperW, L.upperH, upperD, 0.052 * S, 0.16 * S, 0.014 * S, { upAxis: '+z' });
  const upperCarcass = markNamedPart(makeMesh('slot_upper_housing', upperGeo, matBody));
  upperCarcass.position.set(0, L.upperStartY + L.upperH * 0.5, 0);
  animGroup.add(upperCarcass);
  upperGeo.dispose();

  // Waist belt molding & chamfered top deck cap
  const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016 * S, 0.026 * S, L.cabD + 0.016 * S, 0.008 * S, 2, L.sm));
  const beltTrim = makeMesh('slot_waist_molding', beltGeo, matTrim);
  beltTrim.position.set(0, L.upperStartY, 0);
  animGroup.add(beltTrim);
  beltGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.028 * S, L.topCapH, L.cabD + 0.028 * S, 0.014 * S, 2, L.sm));
  const topCap = markNamedPart(makeMesh('slot_top_deck', topCapGeo, matBody));
  topCap.position.set(0, L.topDeckY - L.topCapH * 0.5, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  // Side recessed wainscoting panels & corner bumper guards
  const sidePanelGeo = makeRecessedPanel(0.026 * S, L.lowerH * 0.72, L.cabD * 0.68, 0.032 * S, 0.012 * S, 0.006 * S, { upAxis: '+x' });
  const sidePanelGeoNeg = makeRecessedPanel(0.026 * S, L.lowerH * 0.72, L.cabD * 0.68, 0.032 * S, 0.012 * S, 0.006 * S, { upAxis: '-x' });
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.lowerH + L.upperH - 0.04 * S, 0.034 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sp = makeMesh(`slot_side_panel_${tag}`, sx > 0 ? sidePanelGeo : sidePanelGeoNeg, matBody);
    sp.position.set(sx * (L.cabW * 0.5 + 0.004 * S), L.baseStartY + L.lowerH * 0.5, 0);
    animGroup.add(sp);

    for (const sz of [-1, 1]) {
      const cg = makeMesh(`slot_corner_guard_${tag}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matIron);
      cg.position.set(sx * (L.cabW * 0.5 - 0.006 * S), L.baseStartY + (L.lowerH + L.upperH) * 0.5, sz * (L.cabD * 0.5 - 0.006 * S));
      animGroup.add(cg);
    }
  }
  sidePanelGeo.dispose();
  sidePanelGeoNeg.dispose();
  cornerGuardGeo.dispose();

  // 4. Book Drop Slot Bezel, Hood & Hinged Flap (flap_pivot)
  const bezelGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.slotW + 0.085 * S, L.slotH + 0.072 * S, 0.056 * S, 0.034 * S, 0.044 * S, 0.010 * S, { upAxis: '+z' })
  );
  const slotBezel = markNamedPart(makeMesh('slot_chute_bezel', bezelGeo, matTrim));
  slotBezel.position.set(0, L.slotCenterY, upperD * 0.5 + 0.014 * S);
  animGroup.add(slotBezel);
  bezelGeo.dispose();

  // Sloped rain/dust brow hood above book slot
  const hoodPts = [
    [-0.01 * S, 0.0],
    [0.085 * S, -0.022 * S],
    [0.085 * S, 0.004 * S],
    [0.005 * S, 0.042 * S],
    [-0.01 * S, 0.042 * S]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.slotW + 0.095 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const slotHood = markNamedPart(makeMesh('slot_chute_hood', hoodGeo, matIron));
  slotHood.position.set(0, L.slotCenterY + L.slotH * 0.5 + 0.028 * S, upperD * 0.5 + 0.012 * S);
  animGroup.add(slotHood);
  hoodGeo.dispose();

  // Domed rivets around slot bezel
  const rRivet = 0.008 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`slot_bezel_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matIron);
      rv.position.set(sx * (L.slotW * 0.5 + 0.022 * S), L.slotCenterY + sy * (L.slotH * 0.5 + 0.018 * S), upperD * 0.5 + 0.042 * S);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // Dark inner chute throat liner so opening the flap reveals a deep cushioned chute
  const throatGeo = makeRoundedBox(L.slotW - 0.008 * S, L.slotH - 0.008 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  const throatBack = makeMesh('slot_chute_throat_pad', throatGeo, matPad);
  throatBack.position.set(0, L.slotCenterY, upperD * 0.5 - 0.145 * S);
  animGroup.add(throatBack);
  throatGeo.dispose();

  // Hinged book-drop flap: +X rotation swings hanging flap INWARD (-Z) into the 0.16m recessed chute cavity
  const flapPivot = markNamedPart(mountPivotAtLocal('flap_pivot', animGroup, [0, L.slotTopY, L.slotHingeZ], {
    role: 'flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 65] },
    defaultOpenRatio: openAmount
  }));
  const flapOff = makeOffsetGroup(flapPivot, 'flap_open_offset', { rot: [openAmount * 0.95, 0, 0] });

  const flapH = L.slotH - 0.014 * S;
  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slotW - 0.016 * S, flapH, 0.018 * S, 0.006 * S, 2, 2.5));
  const flapMesh = markNamedPart(makeMesh('slot_push_flap', flapGeo, matTrim));
  flapMesh.position.set(0, -flapH * 0.5, 0.008 * S);
  const flapGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slotW * 0.42, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const flapGrip = makeMesh('slot_flap_push_bar', flapGripGeo, matIron);
  flapGrip.position.set(0, -flapH * 0.68, 0.022 * S);
  flapOff.add(flapMesh, flapGrip);
  flapGeo.dispose();
  flapGripGeo.dispose();

  // Front Instructional Plaque mounted proud of upper housing above the slot
  const plaqueW = Math.min(L.cabW - 0.14 * S, 0.50 * S);
  const plaqueH = 0.105 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.020 * S, 0.006 * S, 2, 2.6));
  const plaqueFrame = markNamedPart(makeMesh('slot_front_plaque', plaqueGeo, matTrim));
  mountOnBounds(plaqueFrame, upperCarcass, '+z', 0.002 * S, [0, L.upperH * 0.34, 0], animGroup);
  plaqueGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_slot_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2A38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Open book icon on left
    ctx2d.fillStyle = '#F4ECDC';
    ctx2d.beginPath();
    ctx2d.moveTo(42, h * 0.68);
    ctx2d.quadraticCurveTo(68, h * 0.56, 88, h * 0.68);
    ctx2d.lineTo(88, h * 0.34);
    ctx2d.quadraticCurveTo(68, h * 0.24, 42, h * 0.34);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(134, h * 0.68);
    ctx2d.quadraticCurveTo(108, h * 0.56, 88, h * 0.68);
    ctx2d.lineTo(88, h * 0.34);
    ctx2d.quadraticCurveTo(108, h * 0.24, 134, h * 0.34);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOOK RETURN', w * 0.61, h * 0.42, w * 0.64);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('SLIDE BOOKS IN  ▼', w * 0.61, h * 0.74, w * 0.64);
  }, { width: 512, height: 128, roughness: 0.32, metalness: 0.15, transparent: false });

  mountSurfaceDecal('slot_plaque_decal', plaqueFrame, matSignDecal, [plaqueW * 0.92, plaqueH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Pull-Out Padded Collection Bin Drawer (prismatic_slide)
  const drawerY = L.baseStartY + L.lowerH * 0.5;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_bin_pivot', animGroup, [0, drawerY, L.cabD * 0.5 - 0.03 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerBinOff = makeOffsetGroup(drawerPivot, 'drawer_bin_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const binBoxGeo = makeRecessedPanel(L.binW, L.binH, L.binD, 0.024 * S, L.binH * 0.80, 0.008 * S, { upAxis: '+y' });
  const binBox = markNamedPart(makeMesh('slot_collection_bin', binBoxGeo, matIron));
  binBox.position.set(0, 0, -L.binD * 0.5);
  binBoxGeo.dispose();

  const binPadGeo = makeRoundedBox(L.binW - 0.056 * S, 0.028 * S, L.binD - 0.056 * S, 0.008 * S, 1, 2.4);
  const binPad = makeMesh('slot_bin_cushion_pad', binPadGeo, matPad);
  binPad.position.set(0, -L.binH * 0.34, -L.binD * 0.5);
  binPadGeo.dispose();

  const binFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW + 0.028 * S, L.binH + 0.022 * S, 0.028 * S, 0.009 * S, 2, L.sm));
  const binFront = markNamedPart(makeMesh('slot_bin_front_face', binFrontGeo, matBody));
  binFront.position.set(0, 0, 0.012 * S);
  binFrontGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.022 * S, 0.026 * S, 0.007 * S, 1, 2.6));
  const binHandle = makeMesh('slot_bin_pull_handle', handleBarGeo, matTrim);
  binHandle.position.set(0, L.binH * 0.30, 0.034 * S);
  handleBarGeo.dispose();

  const lockCylGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, 0.014 * S], [0, 0.014 * S]], 10);
  const binLock = makeMesh('slot_bin_key_lock', lockCylGeo, matTrim);
  binLock.rotation.x = Math.PI / 2;
  binLock.position.set(L.binW * 0.36, L.binH * 0.30, 0.022 * S);
  lockCylGeo.dispose();

  drawerBinOff.add(binBox, binPad, binFront, binHandle, binLock);

  // Stylized returned books resting inside the padded bin
  const bookMats = [matBookA, matBookB, matBookC];
  const bookSpecs = [
    { x: -0.10 * S, y: -L.binH * 0.27, z: -L.binD * 0.48, w: 0.19 * S, h: 0.038 * S, d: 0.25 * S, ry: 0.14 },
    { x: 0.09 * S,  y: -L.binH * 0.27, z: -L.binD * 0.52, w: 0.17 * S, h: 0.034 * S, d: 0.23 * S, ry: -0.18 },
    { x: -0.02 * S, y: -L.binH * 0.20, z: -L.binD * 0.50, w: 0.18 * S, h: 0.036 * S, d: 0.24 * S, ry: 0.36 }
  ];
  for (const [bi, bk] of bookSpecs.entries()) {
    const coverGeo = makeRoundedBox(bk.w, bk.h, bk.d, 0.006 * S, 1, 2.5);
    const pagesGeo = makeRoundedBox(bk.w - 0.014 * S, bk.h - 0.010 * S, bk.d - 0.014 * S, 0.003 * S, 1, 2.5);
    const cover = makeMesh(`slot_bin_book_${bi + 1}`, coverGeo, bookMats[bi % bookMats.length]);
    cover.position.set(bk.x, bk.y, bk.z);
    cover.rotation.set(0, bk.ry + (rand() - 0.5) * 0.06, 0);
    const pages = makeMesh(`slot_bin_book_pages_${bi + 1}`, pagesGeo, matPages);
    pages.position.set(0.009 * S, 0, 0);
    cover.add(pages);
    drawerBinOff.add(cover);
    coverGeo.dispose();
    pagesGeo.dispose();
  }

  // 6. Rear Service Access Panel & Outward-Swinging Service Door (-Z face)
  const rearAlcoveGeo = makeRecessedPanel(L.cabW * 0.72, L.lowerH * 0.76, 0.034 * S, 0.034 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' });
  const rearAlcove = markNamedPart(makeMesh('slot_rear_service_alcove', rearAlcoveGeo, matIron));
  rearAlcove.position.set(0, L.baseStartY + L.lowerH * 0.5, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(rearAlcove);
  rearAlcoveGeo.dispose();

  const rearDoorW = L.cabW * 0.62;
  const rearDoorH = L.lowerH * 0.66;
  const rearDoorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [rearDoorW * 0.5, L.baseStartY + L.lowerH * 0.5, -L.cabD * 0.5 - 0.018 * S], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: 0
  }));
  const rearDoorOff = makeOffsetGroup(rearDoorPivot, 'rear_door_offset', { rot: [0, 0, 0] });
  const rearDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearDoorW, rearDoorH, 0.020 * S, 0.006 * S, 2, 2.5));
  const rearDoorMesh = markNamedPart(makeMesh('slot_rear_service_door', rearDoorGeo, matBody));
  rearDoorMesh.position.set(-rearDoorW * 0.5, 0, -0.006 * S);
  const rearKnobGeo = makeRoundedBox(0.024 * S, 0.085 * S, 0.022 * S, 0.006 * S, 1, 2.6);
  const rearKnob = makeMesh('slot_rear_door_latch', rearKnobGeo, matTrim);
  rearKnob.position.set(-rearDoorW + 0.055 * S, 0, -0.020 * S);
  rearDoorOff.add(rearDoorMesh, rearKnob);
  rearDoorGeo.dispose();
  rearKnobGeo.dispose();

  // Rear upper ventilation louver slats (back 3/4 detail)
  const louverGeo = makeRoundedBox(L.cabW * 0.52, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.6);
  for (let vi = 0; vi < 4; vi++) {
    const slat = makeMesh(`slot_rear_louver_${vi + 1}`, louverGeo, matIron);
    slat.position.set(0, L.upperStartY + L.upperH * (0.28 + vi * 0.14), -upperD * 0.5 - 0.006 * S);
    slat.rotation.x = 0.25;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  // 7. Optional Illuminated Status Header Canopy & Top Stacked Books (Structure Knob)
  if (hasStatusHeader) {
    const postX = L.cabW * 0.36;
    const postZ = -L.cabD * 0.24;
    const postTopY = L.topDeckY + L.headerH - 0.02 * S;
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `slot_header_post_${sx > 0 ? 'l' : 'r'}`,
        [sx * postX, L.topDeckY - 0.015 * S, postZ],
        [sx * postX, postTopY, postZ],
        0.016 * S,
        matTrim,
        { parent: animGroup, embed: 0.015 * S }
      );
    }

    const headerW = L.cabW * 0.86;
    const headerPts = [
      [-headerW * 0.5, 0],
      [headerW * 0.5, 0],
      [headerW * 0.44, 0.115 * S],
      [0, 0.145 * S],
      [-headerW * 0.44, 0.115 * S]
    ];
    const headerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headerPts, 0.052 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }));
    const headerBoard = markNamedPart(makeMesh('slot_status_header_board', headerGeo, matBody));
    headerBoard.position.set(0, postTopY - 0.03 * S, postZ);
    animGroup.add(headerBoard);
    headerGeo.dispose();

    // Localized glowing 24H status LED bar mounted on front face of header
    const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(headerW * 0.66, 0.034 * S, 0.022 * S, 0.007 * S, 1, 2.6));
    const ledHousing = makeMesh('slot_status_led_housing', ledHousingGeo, matIron);
    ledHousing.position.set(0, postTopY + 0.036 * S, postZ + 0.028 * S);
    const ledStripGeo = makeRoundedBox(headerW * 0.58, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    const ledStrip = markNamedPart(makeMesh('slot_status_led_strip', ledStripGeo, matGlow, false));
    ledStrip.position.set(0, postTopY + 0.036 * S, postZ + 0.038 * S);
    animGroup.add(ledHousing, ledStrip);
    ledHousingGeo.dispose();
    ledStripGeo.dispose();

    // Asymmetric focal accent: 2 returned books stacked on top-left sorting ledge
    const topBook1Geo = makeRoundedBox(0.18 * S, 0.034 * S, 0.24 * S, 0.006 * S, 1, 2.5);
    const topBook1 = makeMesh('slot_top_book_1', topBook1Geo, matBookA);
    topBook1.position.set(-L.cabW * 0.24, L.topDeckY + 0.017 * S, 0.08 * S);
    topBook1.rotation.y = 0.12;
    const topBook2Geo = makeRoundedBox(0.16 * S, 0.030 * S, 0.22 * S, 0.006 * S, 1, 2.5);
    const topBook2 = makeMesh('slot_top_book_2', topBook2Geo, matBookB);
    topBook2.position.set(-L.cabW * 0.23, L.topDeckY + 0.049 * S, 0.075 * S);
    topBook2.rotation.y = -0.15;
    animGroup.add(topBook1, topBook2);
    topBook1Geo.dispose();
    topBook2Geo.dispose();
  } else {
    // Low-profile brass gallery rail on flat-top variant
    const railY = L.topDeckY + 0.034 * S;
    const rx = L.cabW * 0.44;
    const rz = L.cabD * 0.40;
    for (const sx of [-1, 1]) {
      makeStrutBetween(`slot_rail_post_${sx > 0 ? 'l' : 'r'}_b`, [sx * rx, L.topDeckY - 0.01 * S, -rz], [sx * rx, railY, -rz], 0.009 * S, matTrim, { parent: animGroup });
      makeStrutBetween(`slot_rail_post_${sx > 0 ? 'l' : 'r'}_f`, [sx * rx, L.topDeckY - 0.01 * S, rz * 0.45], [sx * rx, railY, rz * 0.45], 0.009 * S, matTrim, { parent: animGroup });
      makeStrutBetween(`slot_rail_side_${sx > 0 ? 'l' : 'r'}`, [sx * rx, railY, -rz], [sx * rx, railY, rz * 0.45], 0.008 * S, matTrim, { parent: animGroup });
    }
    makeStrutBetween('slot_rail_back', [-rx, railY, -rz], [rx, railY, -rz], 0.008 * S, matTrim, { parent: animGroup });
  }

  // Subtle under-hood downlight bar for night visibility even without top header
  const slotLightGeo = makeRoundedBox(L.slotW * 0.62, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const slotLight = makeMesh('slot_chute_night_strip', slotLightGeo, matGlow, false);
  slotLight.position.set(0, L.slotCenterY + L.slotH * 0.5 + 0.022 * S, upperD * 0.5 + 0.056 * S);
  animGroup.add(slotLight);
  slotLightGeo.dispose();

  // 8. Standard Sockets & Colliders
  addSocket('slot_1', animGroup, [0, L.slotCenterY, upperD * 0.5 + 0.035 * S], [0, 0, 0], {
    accepts: ['tome', 'pickup', 'prop_small']
  });
  addSocket('interior_socket', drawerBinOff, [0, -L.binH * 0.14, -L.binD * 0.5], [0, 0, 0], {
    accepts: ['tome', 'pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topDeckY, 0.06 * S], [0, 0, 0], {
    accepts: ['tome', 'prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_book_slot_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerBinOff, {
    name: 'col_book_slot_bin',
    type: 'box',
    parentNode: drawerBinOff,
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