// Asset: library_book_drop | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (campus_public_fixture) | Rig: hinge_mechanism
// Features: Recessed front book-return hopper with hinged pull-flap, rear outward service door, and optional illuminated 24/7 header sign.

export const meta = {
  id: 'library_book_drop',
  name: 'Library Book Drop',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'openable_chute', 'campus_public_fixture', 'customizable_colorway'],
  sceneTags: ['library', 'campus', 'school', 'book_drop', 'civic', 'fixture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the book-return hopper cavity for returned books, tomes, or small media parcels',
    top_stack: 'Center of the weatherproof roof cap for stacking signage, potted plants, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civic_navy',
      options: ['civic_navy', 'heritage_green', 'crimson_campus']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.82,
      min: 0.72,
      max: 0.96,
      step: 0.06
    },
    hasTopSignage: {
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
      label: 'Civic Navy Book Drop',
      values: { colorway: 'civic_navy', accentColor: '', cabinetWidth: 0.82, hasTopSignage: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Curbside Drop',
      values: { colorway: 'heritage_green', accentColor: '', cabinetWidth: 0.72, hasTopSignage: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Campus Return',
      values: { colorway: 'crimson_campus', accentColor: '', cabinetWidth: 0.96, hasTopSignage: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: '24/7 Night Return',
      values: { colorway: 'civic_navy', accentColor: '#FF9E2C', cabinetWidth: 0.86, hasTopSignage: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Heritage Box',
      values: { colorway: 'heritage_green', accentColor: '#00E5FF', cabinetWidth: 0.90, hasTopSignage: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'campus_wooden_bench',
    'library_reading_table',
    'campus_notice_kiosk',
    'hardcover_book_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civic_navy', 'heritage_green', 'crimson_campus'], 'civic_navy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.72, 0.96, 0.82);
  const hasTopSignage = options.hasTopSignage !== undefined ? Boolean(options.hasTopSignage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasTopSignage, openAmount, nightMode, scale: S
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
    civic_navy:     { body: '#2B4C7E', trim: '#253142', metal: '#C6D0DA', plinth: '#6B737E', book: '#C93B4B', glow: '#00E5FF', decalBg: '#1B3358', decalFg: '#FFF6E5' },
    heritage_green: { body: '#2E6248', trim: '#24362D', metal: '#D4A24C', plinth: '#6E7478', book: '#D48A3B', glow: '#FF9E2C', decalBg: '#1E4432', decalFg: '#FFF6E5' },
    crimson_campus: { body: '#9B2C3B', trim: '#34262B', metal: '#C8CFD8', plinth: '#686D76', book: '#2F6FD6', glow: '#FF9E2C', decalBg: '#6B1C28', decalFg: '#FFF6E5' }
  };
  const pal = PALETTES[colorway] || PALETTES.civic_navy;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bodyW = cabinetWidth * S;
  const bodyH = 0.88 * S;
  const bodyD = 0.64 * S;
  const plinthH = 0.08 * S;
  const skirtH = 0.045 * S;
  const bodyBaseY = plinthH + skirtH - 0.010 * S;
  const bodyTopY = bodyBaseY + bodyH;
  const roofH = 0.13 * S;
  const chuteW = bodyW * 0.72;
  const chuteH = 0.24 * S;
  const chuteD = 0.17 * S;
  const chuteCenterY = bodyTopY - 0.19 * S;
  const chuteFrontZ = bodyD * 0.5 + chuteD - 0.025 * S;
  const rearDoorW = bodyW * 0.68;
  const rearDoorH = bodyH * 0.66;
  const rearBayD = 0.065 * S;
  const signW = bodyW * 0.86;
  const signH = 0.22 * S;
  const signD = 0.068 * S;

  const L = strictLayout({
    S,
    bodyW,
    bodyH,
    bodyD,
    plinthW: bodyW + 0.10 * S,
    plinthD: bodyD + 0.10 * S,
    plinthH,
    skirtW: bodyW + 0.024 * S,
    skirtD: bodyD + 0.024 * S,
    skirtH,
    bodyBaseY,
    bodyTopY,
    roofW: bodyW + 0.075 * S,
    roofD: bodyD + 0.09 * S,
    roofH,
    chuteW,
    chuteH,
    chuteD,
    chuteCenterY,
    chuteFrontZ,
    flapW: chuteW - 0.064 * S,
    flapH: chuteH - 0.064 * S,
    flapThick: 0.024 * S,
    rearDoorW,
    rearDoorH,
    rearBayD,
    rearCenterY: bodyBaseY + bodyH * 0.44,
    signW,
    signH,
    signD,
    signCenterY: bodyTopY + roofH + 0.19 * S,
    rBolt: 0.015 * S,
    rRivet: 0.009 * S,
    rHinge: 0.014 * S,
    rBeacon: 0.022 * S,
    hasTopSignage
  });

  const smooth = clamp(roleProfile && roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matBody = makeMat('mat_drop_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.52, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_drop_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.16, hdrMetalness: 0.40
  });
  const matMetal = makeMat('mat_drop_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPlinth = makeMat('mat_drop_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matRubber = makeMat('mat_drop_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matInterior = makeMat('mat_drop_interior', 'secondary_trim', {
    color: '#1C222B', roughness: 0.84, metalness: 0.04
  });
  const matBook = makeMat('mat_drop_book', 'cloth_accent', {
    color: pal.book, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPages = makeMat('mat_drop_pages', 'wood_natural', {
    color: '#F5EBD6', roughness: 0.82, metalness: 0.0
  });
  const matGlass = makeMat('mat_drop_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_drop_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civic_navy;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_drop_body) matByName.mat_drop_body.color.set(p.body);
    if (matByName.mat_drop_trim) matByName.mat_drop_trim.color.set(p.trim);
    if (matByName.mat_drop_metal) matByName.mat_drop_metal.color.set(p.metal);
    if (matByName.mat_drop_plinth) matByName.mat_drop_plinth.color.set(p.plinth);
    if (matByName.mat_drop_book) matByName.mat_drop_book.color.set(p.book);
    if (matByName.mat_drop_glow) {
      matByName.mat_drop_glow.color.set(gHex);
      setDayEmissive(matByName.mat_drop_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_drop_glow, gHex, 1.45);
    }
  });

  // 1. Concrete Plinth, Rubber Scuff Skirt & Corner Anchor Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, 2.45));
  const plinthMesh = markNamedPart(makeMesh('drop_plinth_base', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const skirtGeo = makeRoundedBox(L.skirtW, L.skirtH, L.skirtD, 0.010 * S, 2, 2.4);
  const skirtMesh = markNamedPart(makeMesh('drop_rubber_skirt', skirtGeo, matRubber));
  skirtMesh.position.set(0, L.plinthH + L.skirtH * 0.5 - 0.006 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.15, 0.022 * S, 6));
  for (const [bxIdx, sx] of [-1, 1].entries()) {
    for (const [bzIdx, sz] of [-1, 1].entries()) {
      const bolt = makeMesh(`drop_anchor_bolt_${bxIdx * 2 + bzIdx + 1}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.032 * S), L.plinthH + 0.006 * S, sz * (L.plinthD * 0.5 - 0.032 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Main Tapered Steel Cabinet Body & Weatherproof Sloped Roof Cap
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.036 * S, {
    segments: 2, smoothness: smooth, taper: 0.96, taperAnchor: 'bottom'
  });
  const bodyMesh = markNamedPart(makeMesh('drop_cabinet_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const roofProfile = [
    [-L.roofD * 0.5, 0],
    [L.roofD * 0.5, 0],
    [L.roofD * 0.46, L.roofH * 0.92],
    [0.06 * S, L.roofH],
    [-L.roofD * 0.46, L.roofH * 0.62]
  ];
  const roofGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(roofProfile, L.roofW, 0.016 * S, {
    axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const roofMesh = markNamedPart(makeMesh('drop_roof_cap', roofGeo, matTrim));
  roofMesh.position.set(0, L.bodyTopY - 0.014 * S, 0.010 * S);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, L.roofD * 0.82, 0.008 * S, 1, 2.5));
  for (const [rIdx, rx] of [-L.roofW * 0.30, 0, L.roofW * 0.30].entries()) {
    const rib = makeMesh(`drop_roof_rib_${rIdx + 1}`, ribGeo, matMetal);
    rib.position.set(rx, L.bodyTopY + L.roofH * 0.74, 0.005 * S);
    rib.rotation.x = -0.095;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 3. Front Cantilevered Chute Hood, Recessed Hopper Cavity & Hinged Pull-Flap (lever_pivot)
  const chuteCavityGeo = makeRecessedPanel(L.chuteW, L.chuteH, L.chuteD, 0.030 * S, L.chuteD * 0.76, 0.010 * S, {
    upAxis: '+z'
  });
  const chuteCavity = markNamedPart(makeMesh('drop_chute_cavity', chuteCavityGeo, matTrim));
  chuteCavity.position.set(0, L.chuteCenterY, L.bodyD * 0.5 + L.chuteD * 0.5 - 0.026 * S);
  animGroup.add(chuteCavity);
  chuteCavityGeo.dispose();

  const chuteBacklinerGeo = makeRoundedBox(L.chuteW - 0.068 * S, L.chuteH - 0.068 * S, 0.018 * S, 0.004 * S, 1, 2.5);
  const chuteBackliner = makeMesh('drop_chute_liner', chuteBacklinerGeo, matInterior);
  chuteBackliner.position.set(0, L.chuteCenterY, L.bodyD * 0.5 + 0.010 * S);
  animGroup.add(chuteBackliner);
  chuteBacklinerGeo.dispose();

  const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW + 0.056 * S, 0.036 * S, L.chuteD + 0.085 * S, 0.012 * S, 2, 2.4));
  const visorMesh = markNamedPart(makeMesh('drop_chute_visor', visorGeo, matBody));
  visorMesh.position.set(0, L.chuteCenterY + L.chuteH * 0.5 + 0.012 * S, L.bodyD * 0.5 + L.chuteD * 0.5 + 0.014 * S);
  visorMesh.rotation.x = 0.14;
  animGroup.add(visorMesh);
  visorGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.chuteW - 0.08 * S, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.5);
  const ledBar = markNamedPart(makeMesh('drop_chute_led_bar', ledBarGeo, matGlow, false));
  ledBar.position.set(0, L.chuteCenterY + L.chuteH * 0.5 - 0.010 * S, L.chuteFrontZ + 0.018 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  // Hinged Pull-Down Chute Flap (Zeroed Rest Pose; opens outward toward +Z around +X)
  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot',
    animGroup,
    [0, L.chuteCenterY - L.flapH * 0.5 + 0.006 * S, L.chuteFrontZ - 0.012 * S],
    {
      role: 'chute_flap_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 48] },
      defaultOpenRatio: openAmount
    }
  ));
  const chuteOpenOffset = makeOffsetGroup(leverPivot, 'chute_open_offset', { rot: [openAmount * 0.74, 0, 0] });

  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flapW, L.flapH, L.flapThick, 0.008 * S, 2, 2.45));
  const flapMesh = markNamedPart(makeMesh('drop_chute_flap', flapGeo, matMetal));
  flapMesh.position.set(0, L.flapH * 0.5, 0);
  chuteOpenOffset.add(flapMesh);
  flapGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flapW * 0.62, 0.024 * S, 0.026 * S, 0.009 * S, 2, 2.4));
  const handleBar = markNamedPart(makeMesh('drop_chute_handle_bar', handleBarGeo, matMetal));
  handleBar.position.set(0, L.flapH * 0.78, 0.044 * S);
  chuteOpenOffset.add(handleBar);
  handleBarGeo.dispose();

  const bracketGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.044 * S, 0.005 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const brk = makeMesh(`drop_chute_handle_mount_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matTrim);
    brk.position.set(sgn * (L.flapW * 0.25), L.flapH * 0.78, 0.022 * S);
    chuteOpenOffset.add(brk);
  }
  bracketGeo.dispose();

  const matPullDecal = makeCanvasDecal('mat_drop_pull_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalFg;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.decalFg;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PULL TO RETURN', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('drop_flap_pull_label', flapMesh, matPullDecal, [L.flapW * 0.78, 0.042 * S], {
    face: '+z',
    offsetUV: [0, -0.032 * S],
    surfaceOffset: 0.0045 * S,
    parent: chuteOpenOffset
  });

  // Returned Hardcover Book resting inside the hopper cradle (moves with chute tray)
  const bookW = L.flapW * 0.44;
  const bookH = 0.034 * S;
  const bookD = 0.14 * S;
  const bookCoverGeo = makeRoundedBox(bookW, bookH, bookD, 0.006 * S, 1, 2.5);
  const bookCover = markNamedPart(makeMesh('drop_returned_book_cover', bookCoverGeo, matBook));
  bookCover.position.set(-0.02 * S, 0.042 * S, -0.068 * S);
  bookCover.rotation.set(0.28, 0.08, -0.04);
  chuteOpenOffset.add(bookCover);
  bookCoverGeo.dispose();

  const bookPagesGeo = makeRoundedBox(bookW - 0.012 * S, bookH - 0.010 * S, bookD - 0.010 * S, 0.003 * S, 1, 2.5);
  const bookPages = makeMesh('drop_returned_book_pages', bookPagesGeo, matPages);
  bookPages.position.set(-0.016 * S, 0.042 * S, -0.064 * S);
  bookPages.rotation.set(0.28, 0.08, -0.04);
  chuteOpenOffset.add(bookPages);
  bookPagesGeo.dispose();

  // 4. Front Graphic Placard ("BOOK DROP") mounted cleanly on +Z face
  const plaqueW = L.bodyW * 0.74;
  const plaqueH = 0.36 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.020 * S, 0.010 * S, 2, 2.45));
  const plaqueFrame = markNamedPart(makeMesh('drop_front_plaque_frame', plaqueGeo, matTrim));
  mountOnBounds(plaqueFrame, bodyMesh, '+z', 0.004 * S, [0, -0.15 * S, 0], animGroup);
  plaqueGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_drop_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalFg;
    ctx2d.lineWidth = 12;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    // Stylized open book icon
    ctx2d.fillStyle = pal.decalFg;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.quadraticCurveTo(w * 0.36, h * 0.16, w * 0.24, h * 0.22);
    ctx2d.lineTo(w * 0.24, h * 0.44);
    ctx2d.quadraticCurveTo(w * 0.36, h * 0.38, w * 0.5, h * 0.44);
    ctx2d.quadraticCurveTo(w * 0.64, h * 0.38, w * 0.76, h * 0.44);
    ctx2d.lineTo(w * 0.76, h * 0.22);
    ctx2d.quadraticCurveTo(w * 0.64, h * 0.16, w * 0.5, h * 0.22);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.decalBg;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.5, h * 0.44);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.decalFg;
    ctx2d.font = 'bold 68px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOOK DROP', w * 0.5, h * 0.64, w - 72);
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('24/7 LIBRARY RETURN', w * 0.5, h * 0.80, w - 80);
  }, { width: 512, height: 384, roughness: 0.38, metalness: 0.08 });
  mountSurfaceDecal('drop_front_plaque_decal', plaqueFrame, matFrontDecal, [plaqueW * 0.90, plaqueH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [rxIdx, sx] of [-1, 1].entries()) {
    for (const [ryIdx, sy] of [-1, 1].entries()) {
      const rvt = makeMesh(`drop_front_rivet_${rxIdx * 2 + ryIdx + 1}`, rivetGeo, matMetal);
      rvt.position.set(
        sx * (plaqueW * 0.5 - 0.018 * S),
        plaqueFrame.position.y + sy * (plaqueH * 0.5 - 0.018 * S),
        plaqueFrame.position.z + 0.012 * S
      );
      animGroup.add(rvt);
    }
  }
  rivetGeo.dispose();

  // 5. Rear Recessed Service Bay & Outward-Swinging Collection Door (-Z Face, Back-3/4 Polish)
  const rearBayGeo = makeRecessedPanel(L.rearDoorW + 0.048 * S, L.rearDoorH + 0.048 * S, L.rearBayD, 0.024 * S, L.rearBayD * 0.72, 0.008 * S, {
    upAxis: '-z'
  });
  const rearBay = markNamedPart(makeMesh('drop_rear_service_bay', rearBayGeo, matTrim));
  rearBay.position.set(0, L.rearCenterY, -L.bodyD * 0.5 - L.rearBayD * 0.5 + 0.014 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rearInteriorGeo = makeRoundedBox(L.rearDoorW - 0.02 * S, L.rearDoorH - 0.02 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  const rearInterior = makeMesh('drop_rear_bin_liner', rearInteriorGeo, matInterior);
  rearInterior.position.set(0, L.rearCenterY, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(rearInterior);
  rearInteriorGeo.dispose();

  const rearDoorHingeZ = -L.bodyD * 0.5 - L.rearBayD + 0.012 * S;
  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.rearDoorW * 0.5, L.rearCenterY, rearDoorHingeZ], {
    role: 'rear_service_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: 0
  }));

  const rearDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rearDoorW, L.rearDoorH, 0.022 * S, 0.008 * S, 2, 2.45));
  const rearDoorMesh = markNamedPart(makeMesh('drop_rear_door', rearDoorGeo, matBody));
  rearDoorMesh.position.set(L.rearDoorW * 0.5, 0, -0.006 * S);
  doorRPivot.add(rearDoorMesh);
  rearDoorGeo.dispose();

  const lockHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.088 * S, 0.024 * S, 0.008 * S, 1, 2.5));
  const lockHousing = makeMesh('drop_rear_lock_plate', lockHousingGeo, matMetal);
  lockHousing.position.set(L.rearDoorW - 0.062 * S, 0.02 * S, -0.020 * S);
  doorRPivot.add(lockHousing);
  lockHousingGeo.dispose();

  const lockHandleGeo = makeRoundedBox(0.064 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  const lockHandle = makeMesh('drop_rear_t_handle', lockHandleGeo, matTrim);
  lockHandle.position.set(L.rearDoorW - 0.062 * S, 0.02 * S, -0.036 * S);
  doorRPivot.add(lockHandle);
  lockHandleGeo.dispose();

  const hingeGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.064 * S, 8);
  for (const [hIdx, hy] of [-L.rearDoorH * 0.30, L.rearDoorH * 0.30].entries()) {
    const hinge = makeMesh(`drop_rear_hinge_${hIdx + 1}`, hingeGeo, matMetal);
    hinge.position.set(0, hy, -0.012 * S);
    doorRPivot.add(hinge);
  }
  hingeGeo.dispose();

  const louverGeo = makeRoundedBox(L.rearDoorW * 0.62, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5);
  for (const [lIdx, ly] of [-0.14 * S, -0.18 * S, -0.22 * S].entries()) {
    const louver = makeMesh(`drop_rear_louver_${lIdx + 1}`, louverGeo, matTrim);
    louver.position.set(L.rearDoorW * 0.5, ly, -0.018 * S);
    louver.rotation.x = 0.25;
    doorRPivot.add(louver);
  }
  louverGeo.dispose();

  // 6. Hero Asymmetric Side Accents (+X Hours Notice Box, -X Curbside Bumper Rail & 24/7 Beacon)
  const noticeW = 0.22 * S;
  const noticeH = 0.28 * S;
  const noticeBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, noticeH, noticeW, 0.008 * S, 2, 2.4));
  const noticeBox = markNamedPart(makeMesh('drop_side_notice_box', noticeBoxGeo, matTrim));
  mountOnBounds(noticeBox, bodyMesh, '+x', 0.006 * S, [0, 0.06 * S, 0.04 * S], animGroup);
  noticeBoxGeo.dispose();

  const matHoursDecal = makeCanvasDecal('mat_drop_hours_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h * 0.26);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LIBRARY HOURS', w * 0.5, h * 0.13, w - 24);
    ctx2d.fillStyle = '#253142';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('MON-FRI 08-21', w * 0.5, h * 0.44, w - 28);
    ctx2d.fillText('SAT-SUN 09-18', w * 0.5, h * 0.62, w - 28);
    ctx2d.fillStyle = pal.body;
    ctx2d.fillText('DROP OPEN 24/7', w * 0.5, h * 0.82, w - 28);
  }, { width: 256, height: 320, roughness: 0.45, metalness: 0.05 });
  mountSurfaceDecal('drop_side_hours_decal', noticeBox, matHoursDecal, [noticeW * 0.84, noticeH * 0.84], {
    face: '+x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const bumperX = -L.bodyW * 0.5 - 0.036 * S;
  const bumperY = L.bodyBaseY + 0.22 * S;
  makeStrutBetween('drop_side_bumper_rail', [bumperX, bumperY, -L.bodyD * 0.34], [bumperX, bumperY, L.bodyD * 0.34], 0.018 * S, matMetal, {
    parent: animGroup, embed: 0.010 * S
  });
  for (const [bIdx, bz] of [-L.bodyD * 0.28, L.bodyD * 0.28].entries()) {
    makeStrutBetween(`drop_side_bumper_stand_${bIdx + 1}`, [-L.bodyW * 0.5 + 0.014 * S, bumperY, bz], [bumperX, bumperY, bz], 0.015 * S, matRubber, {
      parent: animGroup, embed: 0.012 * S
    });
  }

  const beaconHousingGeo = new THREE.CylinderGeometry(L.rBeacon * 1.28, L.rBeacon * 1.38, 0.026 * S, 10);
  const beaconHousing = makeMesh('drop_status_beacon_housing', beaconHousingGeo, matTrim);
  beaconHousing.rotation.z = Math.PI * 0.5;
  beaconHousing.position.set(-L.bodyW * 0.5 - 0.006 * S, L.bodyTopY - 0.14 * S, L.bodyD * 0.24);
  animGroup.add(beaconHousing);
  beaconHousingGeo.dispose();

  const beaconLensGeo = new THREE.SphereGeometry(L.rBeacon, 10, 8);
  const beaconLens = markNamedPart(makeMesh('drop_status_beacon_lens', beaconLensGeo, matGlow, false));
  beaconLens.scale.set(0.55, 1.0, 1.0);
  beaconLens.position.set(-L.bodyW * 0.5 - 0.018 * S, L.bodyTopY - 0.14 * S, L.bodyD * 0.24);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // 7. Optional Roof-Mounted Illuminated 24/7 Header Signage (Structure Knob)
  if (L.hasTopSignage) {
    for (const sgn of [-1, 1]) {
      const sx = sgn * (L.signW * 0.34);
      makeStrutBetween(`drop_sign_post_${sgn > 0 ? 'l' : 'r'}`, [sx, L.bodyTopY + L.roofH * 0.45, 0.02 * S], [sx, L.signCenterY - L.signH * 0.42, 0.02 * S], 0.018 * S, matMetal, {
        parent: animGroup, embed: 0.018 * S
      });
    }

    const signFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.016 * S, 2, 2.4));
    const signFrame = markNamedPart(makeMesh('drop_top_sign_frame', signFrameGeo, matTrim));
    signFrame.position.set(0, L.signCenterY, 0.02 * S);
    animGroup.add(signFrame);
    signFrameGeo.dispose();

    const matTopSignDecal = makeCanvasDecal('mat_drop_top_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.decalBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.decalFg;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = pal.decalFg;
      ctx2d.font = 'bold 64px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('LIBRARY RETURN', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.10 });

    mountSurfaceDecal('drop_top_sign_front_decal', signFrame, matTopSignDecal, [L.signW * 0.90, L.signH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('drop_top_sign_back_decal', signFrame, matTopSignDecal, [L.signW * 0.90, L.signH * 0.78], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const signGlassGeo = makeRoundedBox(L.signW * 0.92, L.signH * 0.80, 0.006 * S, 0.003 * S, 1, 2.5);
    const signGlassFront = makeMesh('drop_top_sign_glass', signGlassGeo, matGlass, false);
    signGlassFront.position.set(0, L.signCenterY, 0.02 * S + L.signD * 0.5 + 0.008 * S);
    animGroup.add(signGlassFront);
    signGlassGeo.dispose();

    const signGlowStripGeo = makeRoundedBox(L.signW * 0.84, 0.014 * S, L.signD * 0.42, 0.005 * S, 1, 2.5);
    const signGlowStrip = makeMesh('drop_top_sign_led', signGlowStripGeo, matGlow, false);
    signGlowStrip.position.set(0, L.signCenterY + L.signH * 0.5 + 0.004 * S, 0.02 * S);
    animGroup.add(signGlowStrip);
    signGlowStripGeo.dispose();
  }

  // 8. Strongly-Bound Sockets & Analytical Collider
  addSocket('interior_socket', chuteOpenOffset, [0, 0.055 * S, -0.055 * S], [0, 0, 0], {
    accepts: ['tome', 'pickup', 'prop_small']
  });
  addSocket(
    'top_stack',
    animGroup,
    [0, L.hasTopSignage ? L.signCenterY + L.signH * 0.5 + 0.012 * S : L.bodyTopY + L.roofH - 0.010 * S, 0.02 * S],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup', 'vfx_status'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_book_drop_body',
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