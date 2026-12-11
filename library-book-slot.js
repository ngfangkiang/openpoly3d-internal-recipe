// Asset: library_book_slot | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Freestanding library book return drop kiosk with hinged push-flap, sliding return bin, and optional RFID scanner pod.
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)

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
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'book_return_drop', 'customizable_colorway'],
  sceneTags: ['library', 'book_slot', 'book_drop', 'campus', 'school', 'furniture', 'kiosk'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front book return chute mouth for inserting books or tomes',
    interior_socket: 'Inside sliding return bin for collected books and pickups',
    top_stack: 'Rear crown terrace on top canopy for signage or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_oak',
      options: ['heritage_oak', 'civic_navy', 'campus_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.56,
      max: 0.86,
      step: 0.04
    },
    hasSmartScanner: {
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
      step: 0.2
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
      label: 'Heritage Oak Return Kiosk',
      values: { colorway: 'heritage_oak', accentColor: '', cabinetWidth: 0.68, hasSmartScanner: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Classic Drop Box',
      values: { colorway: 'campus_sage', accentColor: '', cabinetWidth: 0.56, hasSmartScanner: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Open Civic Return',
      values: { colorway: 'civic_navy', accentColor: '', cabinetWidth: 0.84, hasSmartScanner: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: '24H Illuminated Book Drop',
      values: { colorway: 'civic_navy', accentColor: '#00E5FF', cabinetWidth: 0.72, hasSmartScanner: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Heritage Mechanical Drop',
      values: { colorway: 'heritage_oak', accentColor: '#FF9E2C', cabinetWidth: 0.78, hasSmartScanner: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'library_study_desk',
    'campus_book_cart',
    'library_bookshelf_tall',
    'campus_reading_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_oak', 'civic_navy', 'campus_sage'], 'heritage_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.56, 0.86, 0.68);
  const hasSmartScanner = options.hasSmartScanner !== undefined ? Boolean(options.hasSmartScanner) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasSmartScanner, openAmount, nightMode, scale: S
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
    heritage_oak: { body: '#7C4F2C', trim: '#9C6B3F', hardware: '#D4A24C', frame: '#363C45', bumper: '#2A2F36', glow: '#FF9E2C', signBg: '#2B2118', signInk: '#FFF6E5' },
    civic_navy:   { body: '#2B4C7E', trim: '#3D6399', hardware: '#C4CED8', frame: '#262C36', bumper: '#1F242C', glow: '#00E5FF', signBg: '#192942', signInk: '#EEF5FB' },
    campus_sage:  { body: '#3F6E57', trim: '#8B5E34', hardware: '#D4A24C', frame: '#2E3632', bumper: '#232A27', glow: '#FFE082', signBg: '#223B2F', signInk: '#FFF6E5' }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smooth = roleProfile.smoothness || 2.45;
  const cabW = cabinetWidth * S;
  const cabD = 0.62 * S;
  const footH = 0.032 * S;
  const plinthH = 0.072 * S;
  const lowerH = 0.72 * S;
  const lowerY0 = footH + plinthH;
  const lowerCenterY = lowerY0 + lowerH * 0.5;
  const upperW = cabW - 0.020 * S;
  const upperH = 0.34 * S;
  const upperD = cabD - 0.020 * S;
  const upperY0 = lowerY0 + lowerH;
  const upperCenterY = upperY0 + upperH * 0.5;
  const canopyY0 = upperY0 + upperH;
  const canopyH = 0.11 * S;
  const canopyTopY = canopyY0 + canopyH;
  const binW = cabW - 0.136 * S;
  const binH = lowerH - 0.145 * S;
  const binD = cabD * 0.64;
  const binStroke = 0.34 * S;
  const slotW = upperW - 0.14 * S;
  const slotH = 0.115 * S;
  const slotCenterY = upperY0 + upperH * 0.44;
  const flapHingeY = slotCenterY + slotH * 0.5 - 0.008 * S;
  const flapHingeZ = upperD * 0.5 - 0.032 * S;

  const L = strictLayout({
    S, cabW, cabD, footH, plinthH, lowerH, lowerY0, lowerCenterY,
    upperW, upperH, upperD, upperY0, upperCenterY,
    canopyY0, canopyH, canopyTopY,
    binW, binH, binD, binStroke,
    slotW, slotH, slotCenterY, flapHingeY, flapHingeZ
  });

  const matBody = makeMat('mat_slot_body', 'primary_surface', {
    color: pal.body, roughness: 0.48, metalness: 0.06, microKind: 'panel_lines'
  });
  const matWood = makeMat('mat_slot_trim', 'wood_natural', {
    color: pal.trim, roughness: 0.74, metalness: 0.02
  });
  const matHardware = makeMat('mat_slot_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFrame = makeMat('mat_slot_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_slot_rubber', 'secondary_trim', {
    color: pal.bumper, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBookRed = makeMat('mat_book_red', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBookBlue = makeMat('mat_book_blue', 'cloth_accent', {
    color: '#2F6FD6', roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBookGreen = makeMat('mat_book_green', 'cloth_accent', {
    color: '#3B8C5A', roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPages = makeMat('mat_book_pages', 'secondary_trim', {
    color: '#F4ECD8', roughness: 0.86, metalness: 0.0
  });
  const matGlow = makeMat('mat_slot_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_slot_body) matByName.mat_slot_body.color.set(p.body);
    if (matByName.mat_slot_trim) matByName.mat_slot_trim.color.set(p.trim);
    if (matByName.mat_slot_hardware) matByName.mat_slot_hardware.color.set(p.hardware);
    if (matByName.mat_slot_frame) matByName.mat_slot_frame.color.set(p.frame);
    if (matByName.mat_slot_rubber) matByName.mat_slot_rubber.color.set(p.bumper);
    if (matByName.mat_slot_glow) {
      matByName.mat_slot_glow.color.set(gHex);
      setDayEmissive(matByName.mat_slot_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_slot_glow, gHex, 1.45);
    }
  });

  // 1. Leveling feet & kick-plinth base
  const rFoot = 0.036 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 1.06, L.footH * 0.45],
    [rFoot * 0.82, L.footH], [0, L.footH]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`slot_foot_${fTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.065 * S), 0, sz * (L.cabD * 0.5 - 0.065 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.032 * S, L.plinthH, L.cabD + 0.032 * S, 0.014 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('slot_plinth_base', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bumperGeo = makeRoundedBox(0.056 * S, L.plinthH * 0.62, 0.056 * S, 0.014 * S, 1, 2.3);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`slot_corner_bumper_${bTag}`, bumperGeo, matRubber);
      bumper.position.set(
        sx * (L.cabW * 0.5 + 0.008 * S),
        L.footH + L.plinthH * 0.5,
        sz * (L.cabD * 0.5 + 0.008 * S)
      );
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // 2. Main lower cabinet with true hollow front cavity for the pull-out return bin
  const lowerBodyGeo = makeRecessedPanel(L.cabW, L.lowerH, L.cabD, 0.056 * S, L.cabD * 0.74, 0.016 * S, { upAxis: '+z' });
  const lowerBody = markNamedPart(makeMesh('slot_lower_cabinet', lowerBodyGeo, matBody));
  lowerBody.position.set(0, L.lowerCenterY, 0);
  animGroup.add(lowerBody);
  lowerBodyGeo.dispose();

  // Side vertical pilasters & trim rails (stepped proud to avoid coplanar overlap)
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.lowerH - 0.05 * S, 0.068 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const pMesh = makeMesh(`slot_side_pilaster_${sTag}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matWood);
      pMesh.position.set(sx * (L.cabW * 0.5 + 0.006 * S), L.lowerCenterY, sz * (L.cabD * 0.5 - 0.085 * S));
      animGroup.add(pMesh);
    }
    const sideBand = makeMesh(
      `slot_side_trim_band_${sTag}`,
      makeRoundedBox(0.018 * S, 0.042 * S, L.cabD - 0.14 * S, 0.006 * S, 1, 2.5),
      matWood
    );
    sideBand.position.set(sx * (L.cabW * 0.5 + 0.005 * S), L.lowerY0 + L.lowerH * 0.84, 0);
    animGroup.add(sideBand);
  }
  pilasterGeo.dispose();

  // Rear (-Z) service panel, ventilation louvers & inventory plaque (rich back 3/4 polish)
  const rearPanelGeo = makeRecessedPanel(L.cabW * 0.78, L.lowerH * 0.76, 0.028 * S, 0.032 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' });
  const rearPanel = markNamedPart(makeMesh('slot_rear_service_panel', rearPanelGeo, matFrame));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.lowerCenterY, -L.cabD * 0.5 - 0.008 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.56, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`slot_rear_louver_${i + 1}`, louverGeo, matHardware);
    louver.position.set(0, L.lowerCenterY + (0.14 - i * 0.048) * S, -L.cabD * 0.5 - 0.012 * S);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const rearHandle = makeMesh('slot_rear_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matHardware);
  rearHandle.position.set(0, L.lowerCenterY - 0.16 * S, -L.cabD * 0.5 - 0.024 * S);
  animGroup.add(rearHandle);

  const matRearBadge = makeCanvasDecal('mat_slot_rear_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2E36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E5C6';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMPUS LIBRARY', w * 0.5, h * 0.36, w - 36);
    ctx2d.font = '20px monospace';
    ctx2d.fillText('UNIT #BD-042', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('slot_rear_serial_plate', rearPanel, matRearBadge, [0.22 * S, 0.10 * S], {
    face: '-z',
    offsetUV: [0, -0.06 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 3. Sliding Lower Return Bin Drawer (prismatic_slide) + Cushioned Mat + Stacked Returned Books
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_bin_pivot', animGroup, [0, L.lowerCenterY, L.cabD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.binStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_bin_offset', { pos: [0, 0, openAmount * L.binStroke] });

  const binBoxGeo = makeRecessedPanel(L.binW, L.binH, L.binD, 0.024 * S, L.binH * 0.82, 0.008 * S, { upAxis: '+y' });
  const binBox = markNamedPart(makeMesh('slot_return_bin_box', binBoxGeo, matFrame));
  binBox.position.set(0, 0, -L.binD * 0.5 - 0.008 * S);
  drawerOff.add(binBox);
  binBoxGeo.dispose();

  const binMatMesh = makeMesh('slot_bin_cushion_mat', makeRoundedBox(L.binW - 0.06 * S, 0.018 * S, L.binD - 0.06 * S, 0.006 * S, 1, 2.5), matRubber);
  binMatMesh.position.set(0, -L.binH * 0.5 + L.binH * 0.18 + 0.009 * S, -L.binD * 0.5 - 0.008 * S);
  drawerOff.add(binMatMesh);

  const binFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW + 0.044 * S, L.binH + 0.036 * S, 0.028 * S, 0.010 * S, 2, smooth));
  const binFront = markNamedPart(makeMesh('slot_bin_front_door', binFrontGeo, matWood));
  binFront.position.set(0, 0, 0.010 * S);
  drawerOff.add(binFront);
  binFrontGeo.dispose();

  const binPull = makeMesh('slot_bin_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.026 * S, 0.030 * S, 0.008 * S, 1, 2.6)), matHardware);
  binPull.position.set(0, L.binH * 0.30, 0.032 * S);
  const binLockGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.016 * S], [0, 0.016 * S]], 10);
  const binLock = makeMesh('slot_bin_keylock', binLockGeo, matHardware);
  binLock.rotation.x = Math.PI * 0.5;
  binLock.position.set(L.binW * 0.34, L.binH * 0.30, 0.022 * S);
  drawerOff.add(binPull, binLock);
  binLockGeo.dispose();

  // Returned hardcover books neatly resting inside the cushioned bin
  const bookFloorY = -L.binH * 0.5 + L.binH * 0.18 + 0.018 * S;
  const bookSpecs = [
    { id: '1', w: 0.21 * S, h: 0.038 * S, d: 0.15 * S, x: -0.06 * S, y: bookFloorY + 0.019 * S, z: -L.binD * 0.48, ry: 0.14 + (rand() - 0.5) * 0.08, mat: matBookRed },
    { id: '2', w: 0.19 * S, h: 0.034 * S, d: 0.14 * S, x: -0.05 * S, y: bookFloorY + 0.055 * S, z: -L.binD * 0.50, ry: -0.18 + (rand() - 0.5) * 0.08, mat: matBookBlue },
    { id: '3', w: 0.18 * S, h: 0.032 * S, d: 0.13 * S, x: -0.06 * S, y: bookFloorY + 0.088 * S, z: -L.binD * 0.49, ry: 0.08 + (rand() - 0.5) * 0.06, mat: matBookGreen },
    { id: '4', w: 0.16 * S, h: 0.036 * S, d: 0.14 * S, x: 0.11 * S, y: bookFloorY + 0.018 * S, z: -L.binD * 0.54, ry: -0.26 + (rand() - 0.5) * 0.08, mat: matBookBlue }
  ];
  for (const b of bookSpecs) {
    const cover = makeMesh(`slot_returned_book_${b.id}`, makeRoundedBox(b.w, b.h, b.d, 0.005 * S, 1, 2.5), b.mat);
    cover.position.set(b.x, b.y, b.z);
    cover.rotation.y = b.ry;
    const pages = makeMesh(`slot_book_pages_${b.id}`, makeRoundedBox(b.w - 0.014 * S, b.h - 0.010 * S, b.d - 0.012 * S, 0.003 * S, 1, 2.8), matPages);
    pages.position.set(b.x + Math.sin(b.ry) * 0.006 * S, b.y, b.z + Math.cos(b.ry) * 0.006 * S);
    pages.rotation.y = b.ry;
    drawerOff.add(cover, pages);
  }

  // 4. Upper Hooded Chute Housing with Hollow Recessed Book Drop Throat
  const upperHoodGeo = makeRecessedPanel(L.upperW, L.upperH, L.upperD, 0.058 * S, L.upperD * 0.56, 0.016 * S, { upAxis: '+z' });
  const upperHood = markNamedPart(makeMesh('slot_upper_hood', upperHoodGeo, matBody));
  upperHood.position.set(0, L.upperCenterY, 0);
  animGroup.add(upperHood);
  upperHoodGeo.dispose();

  // Brushed-metal recessed slot surround frame (stepped cleanly in front of throat rim)
  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.slotW + 0.056 * S, L.slotH + 0.052 * S, 0.034 * S, 0.026 * S, 0.028 * S, 0.008 * S, { upAxis: '+z', omitBack: true }));
  const slotBezel = markNamedPart(makeMesh('slot_throat_bezel', bezelGeo, matHardware));
  slotBezel.position.set(0, L.slotCenterY, L.upperD * 0.5 + 0.006 * S);
  animGroup.add(slotBezel);
  bezelGeo.dispose();

  // Lower brass book-rest sill lip below the throat
  const sillLip = makeMesh('slot_return_sill_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.slotW + 0.048 * S, 0.020 * S, 0.058 * S, 0.006 * S, 1, 2.5)), matHardware);
  sillLip.position.set(0, L.slotCenterY - L.slotH * 0.5 - 0.018 * S, L.upperD * 0.5 + 0.022 * S);
  animGroup.add(sillLip);

  // Articulated Push-In Book Drop Flap (hinged at top edge, swings inward +X into hollow throat)
  const flapPivot = markNamedPart(mountPivotAtLocal('flap_pivot', animGroup, [0, L.flapHingeY, L.flapHingeZ], {
    role: 'drop_flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 62] },
    defaultOpenRatio: openAmount
  }));
  const flapOff = makeOffsetGroup(flapPivot, 'flap_open_offset', { rot: [openAmount * 0.85, 0, 0] });

  const flapPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slotW - 0.012 * S, L.slotH - 0.014 * S, 0.016 * S, 0.005 * S, 2, 2.6));
  const flapPlate = markNamedPart(makeMesh('slot_push_flap', flapPlateGeo, matHardware));
  flapPlate.position.set(0, -(L.slotH * 0.5 - 0.008 * S), 0);
  flapOff.add(flapPlate);
  flapPlateGeo.dispose();

  const flapBar = makeMesh('slot_flap_push_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.slotW * 0.62, 0.018 * S, 0.014 * S, 0.005 * S, 1, 2.6)), matFrame);
  flapBar.position.set(0, -(L.slotH * 0.68), 0.011 * S);
  flapOff.add(flapBar);

  const knuckleGeo = makeLatheProfile([[0, -0.014 * S], [0.010 * S, -0.014 * S], [0.010 * S, 0.014 * S], [0, 0.014 * S]], 8);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`slot_flap_hinge_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matFrame);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.slotW * 0.36), L.flapHingeY, L.flapHingeZ + 0.008 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 5. Front Signage Plaque ("BOOK RETURN") mounted proudly above the slot mouth
  const signFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperW * 0.82, 0.088 * S, 0.020 * S, 0.007 * S, 1, 2.6));
  const signFrame = markNamedPart(makeMesh('slot_sign_plaque_frame', signFrameGeo, matFrame));
  mountOnBounds(signFrame, upperHood, '+z', 0.004 * S, [0, L.upperH * 0.30, 0], animGroup);
  signFrameGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_slot_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.hardware;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Open-book glyph on the left
    ctx2d.strokeStyle = pal.signInk;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(46, h * 0.34);
    ctx2d.quadraticCurveTo(72, h * 0.28, 92, h * 0.38);
    ctx2d.quadraticCurveTo(112, h * 0.28, 138, h * 0.34);
    ctx2d.lineTo(138, h * 0.72);
    ctx2d.quadraticCurveTo(112, h * 0.66, 92, h * 0.74);
    ctx2d.quadraticCurveTo(72, h * 0.66, 46, h * 0.72);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(92, h * 0.38);
    ctx2d.lineTo(92, h * 0.74);
    ctx2d.stroke();
    // Crisp text with explicit maxWidth
    ctx2d.fillStyle = pal.signInk;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOOK RETURN', 162, h * 0.42, w - 190);
    ctx2d.fillStyle = pal.hardware;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('24H LIBRARY DROP SLOT', 164, h * 0.72, w - 192);
  }, { width: 512, height: 160, roughness: 0.30, metalness: 0.15 });
  mountSurfaceDecal('slot_sign_decal', signFrame, matSignDecal, [L.upperW * 0.76, 0.072 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Sloped Weather-Shedding Canopy Roof & Localized Under-Hood LED Guide Strip
  const roofPts = [
    [-L.upperD * 0.54, 0],
    [L.upperD * 0.64, 0],
    [L.upperD * 0.64, 0.028 * S],
    [L.upperD * 0.12, L.canopyH],
    [-L.upperD * 0.54, L.canopyH]
  ];
  const canopyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(roofPts, L.cabW + 0.044 * S, 0.012 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const canopyMesh = markNamedPart(makeMesh('slot_canopy_roof', canopyGeo, matFrame));
  canopyMesh.position.set(0, L.canopyY0 - 0.006 * S, 0);
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const ledStrip = markNamedPart(makeMesh('slot_underhood_led', makeRoundedBox(L.slotW * 0.76, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlow, false));
  ledStrip.position.set(0, L.canopyY0 - 0.012 * S, L.upperD * 0.5 + 0.042 * S);
  animGroup.add(ledStrip);

  // Chunky 1.5x decorative brass rivets on upper hood cheeks
  const rRivet = 0.010 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const ry of [0.10, -0.10]) {
      const rMesh = makeMesh(`slot_hood_rivet_${sx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matHardware);
      rMesh.position.set(sx * (L.upperW * 0.5 - 0.022 * S), L.upperCenterY + ry * S, L.upperD * 0.5 + 0.004 * S);
      animGroup.add(rMesh);
    }
  }
  rivetGeo.dispose();

  // 7. Optional Asymmetric RFID Smart Scanner & Receipt Pod (hasSmartScanner structure knob)
  if (hasSmartScanner) {
    const podW = 0.092 * S;
    const podH = 0.22 * S;
    const podD = 0.16 * S;
    const podX = L.upperW * 0.5 + podW * 0.5 - 0.014 * S;
    const podY = L.upperCenterY - 0.02 * S;
    const podZ = 0.04 * S;

    const podMesh = markNamedPart(makeMesh('slot_rfid_scanner_pod', bakeConvexEdgeHighlight(makeRoundedBox(podW, podH, podD, 0.012 * S, 2, smooth)), matFrame));
    podMesh.position.set(podX, podY, podZ);
    animGroup.add(podMesh);

    const scanScreen = makeMesh('slot_rfid_screen_frame', makeRoundedBox(0.018 * S, 0.095 * S, 0.11 * S, 0.004 * S, 1, 2.6), matHardware);
    scanScreen.position.set(podX + podW * 0.5 - 0.002 * S, podY + 0.032 * S, podZ);
    animGroup.add(scanScreen);

    const matRfidDecal = makeCanvasDecal('mat_slot_rfid_screen', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#101A26';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 34px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('RFID OK', w * 0.5, h * 0.38, w - 32);
      ctx2d.fillStyle = '#DCE8F5';
      ctx2d.font = '22px sans-serif';
      ctx2d.fillText('TAP CARD', w * 0.5, h * 0.70, w - 32);
    }, { width: 256, height: 192, roughness: 0.18, metalness: 0.05, transparent: false });
    mountSurfaceDecal('slot_rfid_screen_decal', scanScreen, matRfidDecal, [0.096 * S, 0.082 * S], {
      face: '+x',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const receiptSlot = makeMesh('slot_receipt_bezel', makeRoundedBox(0.016 * S, 0.022 * S, 0.084 * S, 0.004 * S, 1, 2.5), matRubber);
    receiptSlot.position.set(podX + podW * 0.5 - 0.001 * S, podY - 0.058 * S, podZ);
    const statusLed = makeMesh('slot_rfid_status_led', new THREE.SphereGeometry(0.011 * S, 8, 6), matGlow, false);
    statusLed.position.set(podX + podW * 0.5 + 0.002 * S, podY - 0.024 * S, podZ + 0.036 * S);
    animGroup.add(receiptSlot, statusLed);
  }

  // 8. Standard Sockets & Physics Collider
  addSocket('slot_1', animGroup, [0, L.slotCenterY, L.upperD * 0.5 + 0.025 * S], [0, 0, 0], {
    accepts: ['tome', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, 0.04 * S, -L.binD * 0.5], [0, 0, 0], {
    accepts: ['tome', 'pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.canopyTopY, -L.upperD * 0.18], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_library_book_slot',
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