// Asset: stamp_ink_pad | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'stamp_ink_pad',
  name: 'Stamp Ink Pad',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['office', 'stationery', 'ink_pad', 'stamp', 'retro', 'desk', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed felt ink cushion for stamping tools or ink refills',
    top_stack: 'Top center of the hinged enamel lid for stacking rubber stamps or desk props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_bureau',
      options: ['crimson_bureau', 'cobalt_archive', 'emerald_post']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasStampAccessory: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      label: 'Crimson Bureau Ink Pad',
      values: { colorway: 'crimson_bureau', accentColor: '', padWidth: 0.36, hasStampAccessory: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Pocket Tin',
      values: { colorway: 'cobalt_archive', accentColor: '', padWidth: 0.28, hasStampAccessory: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Post Office Pad',
      values: { colorway: 'emerald_post', accentColor: '', padWidth: 0.48, hasStampAccessory: true, openAmount: 0.75, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Archive Desk Night Mode',
      values: { colorway: 'cobalt_archive', accentColor: '#00E5FF', padWidth: 0.38, hasStampAccessory: true, openAmount: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Solo Enamel Case',
      values: { colorway: 'emerald_post', accentColor: '#FF9E2C', padWidth: 0.44, hasStampAccessory: false, openAmount: 0.20, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_rubber_stamp',
    'brass_desk_bell',
    'retro_rotary_telephone',
    'wooden_desk_organizer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_bureau', 'cobalt_archive', 'emerald_post'], 'crimson_bureau');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padWidth = clamp(options.padWidth, 0.28, 0.48, 0.36);
  const hasStampAccessory = options.hasStampAccessory !== undefined ? Boolean(options.hasStampAccessory) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, padWidth, hasStampAccessory, openAmount, nightMode, scale: scaleVal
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
    crimson_bureau: { caseHex: '#B8363E', feltHex: '#7E1824', trimHex: '#D4A24C', rubberHex: '#2C313A', woodHex: '#8E5A36', gemHex: '#FF5A5F', labelBg: '#FFF6E5' },
    cobalt_archive: { caseHex: '#2C5AA0', feltHex: '#183066', trimHex: '#C2CDD8', rubberHex: '#282E38', woodHex: '#7A4B2A', gemHex: '#00E5FF', labelBg: '#EEF5FB' },
    emerald_post:   { caseHex: '#2E7A52', feltHex: '#16462E', trimHex: '#D8A94E', rubberHex: '#2A3036', woodHex: '#9C6B3F', gemHex: '#FF9E2C', labelBg: '#F9F3DF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_bureau;
  const gemHex = resolveHex(accentColor, pal.gemHex);

  const S = scaleVal;
  const caseW = padWidth * S;
  const caseD = padWidth * 0.68 * S;
  const footH = 0.012 * S;
  const baseH = 0.056 * S;
  const wallT = 0.020 * S;
  const recessDepth = baseH * 0.74;
  const cavityBotY = footH + baseH - recessDepth;
  const lidW = caseW + 0.008 * S;
  const lidD = caseD + 0.008 * S;
  const lidH = 0.032 * S;
  const domeH = 0.016 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -caseD * 0.5;
  const innerW = caseW - wallT * 2.0;
  const innerD = caseD - wallT * 2.0;
  const cushionW = innerW - 0.018 * S;
  const cushionD = innerD - 0.018 * S;
  const cushionH = 0.034 * S;
  const padTopY = cavityBotY + 0.006 * S + cushionH;
  const rStamp = 0.046 * S;
  const rBottle = 0.028 * S;
  const stampX = caseW * 0.5 + rStamp + 0.042 * S;
  const stampZ = 0.036 * S;
  const bottleX = caseW * 0.5 + rBottle + 0.038 * S;
  const bottleZ = -caseD * 0.34;
  const L = strictLayout({
    S, caseW, caseD, footH, baseH, wallT, recessDepth, cavityBotY,
    lidW, lidD, lidH, domeH, lidHingeY, lidHingeZ,
    innerW, innerD, cushionW, cushionD, cushionH, padTopY,
    rStamp, rBottle, stampX, stampZ, bottleX, bottleZ
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matCase = makeMat('mat_inkpad_case', 'primary_surface', {
    color: pal.caseHex, roughness: 0.38, metalness: 0.24, hdrMetalness: 0.48,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_inkpad_trim', 'metal_hardware', {
    color: pal.trimHex, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matRubber = makeMat('mat_inkpad_rubber', 'secondary_trim', {
    color: pal.rubberHex, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matFelt = makeMat('mat_inkpad_felt', 'cloth_accent', {
    color: pal.feltHex, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_inkpad_wood', 'wood_natural', {
    color: pal.woodHex, roughness: 0.72, metalness: 0.02
  });
  const matGem = makeMat('mat_inkpad_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matLiquid = makeMat('mat_inkpad_liquid', 'primary_surface', {
    color: pal.feltHex, roughness: 0.14, metalness: 0.08
  });
  const matGlass = makeMat('mat_inkpad_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_bureau;
    const gHex = rHex(applied.accentColor, p.gemHex);
    if (matByName.mat_inkpad_case) matByName.mat_inkpad_case.color.set(p.caseHex);
    if (matByName.mat_inkpad_trim) matByName.mat_inkpad_trim.color.set(p.trimHex);
    if (matByName.mat_inkpad_rubber) matByName.mat_inkpad_rubber.color.set(p.rubberHex);
    if (matByName.mat_inkpad_felt) matByName.mat_inkpad_felt.color.set(p.feltHex);
    if (matByName.mat_inkpad_wood) matByName.mat_inkpad_wood.color.set(p.woodHex);
    if (matByName.mat_inkpad_liquid) matByName.mat_inkpad_liquid.color.set(p.feltHex);
    if (matByName.mat_inkpad_gem) {
      matByName.mat_inkpad_gem.color.set(gHex);
      setDayEmissive(matByName.mat_inkpad_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_inkpad_gem, gHex, 1.35);
    }
  });

  // 1. Hollow Base Tin Tray
  const baseGeo = makeRecessedPanel(L.caseW, L.baseH, L.caseD, L.wallT, L.recessDepth, 0.008 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('inkpad_base_tray', baseGeo, matCase));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. Non-Slip Corner Rubber Feet
  const rFoot = 0.022 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot * 0.92, 0], [rFoot, L.footH * 0.35], [rFoot * 0.86, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`inkpad_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.caseW * 0.5 - 0.036 * S), 0, sz * (L.caseD * 0.5 - 0.034 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 3. Rolled Brass Perimeter Trim Bands (Non-Overlapping Corners)
  const rimThick = 0.010 * S;
  const rimH = 0.014 * S;
  const rimY = L.lidHingeY - rimH * 0.65;
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + rimThick * 1.4, rimH, rimThick, 0.003 * S, 1, smooth));
  for (const sz of [-1, 1]) {
    const rim = makeMesh(`inkpad_base_rim_${sz > 0 ? 'f' : 'b'}`, rimFBGeo, matTrim);
    rim.position.set(0, rimY, sz * (L.caseD * 0.5 + rimThick * 0.35));
    animGroup.add(rim);
  }
  rimFBGeo.dispose();

  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimThick, rimH, L.caseD - rimThick * 0.6, 0.003 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    const rim = makeMesh(`inkpad_base_rim_${sx > 0 ? 'l' : 'r'}`, rimLRGeo, matTrim);
    rim.position.set(sx * (L.caseW * 0.5 + rimThick * 0.35), rimY, 0);
    animGroup.add(rim);
  }
  rimLRGeo.dispose();

  // 4. Inner Retaining Frame & Ink-Soaked Felt Cushion
  const bezelGeo = makeRecessedPanel(L.innerW - 0.006 * S, 0.016 * S, L.innerD - 0.006 * S, 0.010 * S, 0.012 * S, 0.003 * S, { upAxis: '+y' });
  const bezelMesh = makeMesh('inkpad_felt_bezel', bezelGeo, matTrim);
  bezelMesh.position.set(0, L.cavityBotY + 0.008 * S, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const cushionGeo = makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, 0.009 * S, 2, 2.25);
  const cushionMesh = markNamedPart(makeMesh('inkpad_felt_cushion', cushionGeo, matFelt));
  cushionMesh.position.set(0, L.cavityBotY + 0.006 * S + L.cushionH * 0.5, 0);
  animGroup.add(cushionMesh);
  cushionGeo.dispose();

  const matPadDecal = makeCanvasDecal('mat_inkpad_felt_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(0, 0, 0, 0.16)';
    for (let y = 12; y < h - 12; y += 16) {
      for (let x = 12; x < w - 12; x += 16) {
        ctx2d.fillRect(x, y, 4, 4);
      }
    }
    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, 18, w - 40, h - 36);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.26, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 160, roughness: 0.62, metalness: 0.04 });
  mountSurfaceDecal('inkpad_felt_pattern', cushionMesh, matPadDecal, [L.cushionW * 0.86, L.cushionD * 0.82], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 5. Front Thumb Latch Clasp & Emissive Status Indicator
  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.018 * S], [0.036 * S, 0.018 * S], [0.028 * S, -0.020 * S], [0, -0.028 * S], [-0.028 * S, -0.020 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('inkpad_clasp_plate', claspPlateGeo, matTrim));
  claspPlate.position.set(0, L.footH + L.baseH * 0.52, L.caseD * 0.5 + 0.006 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const claspBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, smooth));
  const claspBtn = makeMesh('inkpad_clasp_button', claspBtnGeo, matRubber);
  claspBtn.position.set(0, L.footH + L.baseH * 0.56, L.caseD * 0.5 + 0.014 * S);
  animGroup.add(claspBtn);
  claspBtnGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
  const claspGem = makeMesh('inkpad_clasp_gem', gemGeo, matGem, false);
  claspGem.position.set(0, L.footH + L.baseH * 0.34, L.caseD * 0.5 + 0.015 * S);
  animGroup.add(claspGem);
  gemGeo.dispose();

  // 6. Rear Twin Barrel Hinges & Stamped Serial Plate (Back-3/4 Polish)
  const rKnuckle = 0.011 * S;
  const knuckleGeo = new THREE.CylinderGeometry(rKnuckle, rKnuckle, 0.044 * S, 10);
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`inkpad_hinge_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matTrim);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(sx * L.caseW * 0.28, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const rPin = 0.006 * S;
  const pinGeo = new THREE.CylinderGeometry(rPin, rPin, L.caseW * 0.68, 8);
  const hingePin = makeMesh('inkpad_hinge_pin', pinGeo, matRubber);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ - 0.004 * S);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW * 0.34, L.baseH * 0.46, 0.008 * S, 0.002 * S, 1, smooth));
  const rearPlate = makeMesh('inkpad_rear_plate', rearPlateGeo, matTrim);
  rearPlate.position.set(0, L.footH + L.baseH * 0.45, -L.caseD * 0.5 - 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rv = makeMesh(`inkpad_rear_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matRubber);
    rv.position.set(sx * L.caseW * 0.13, L.footH + L.baseH * 0.45, -L.caseD * 0.5 - 0.009 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 7. Hinged Lid Assembly (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.60, 0, 0] });

  const lidShellGeo = makeRecessedPanel(L.lidW, L.lidH, L.lidD, L.wallT * 0.85, L.lidH * 0.62, 0.008 * S, { upAxis: '-y' });
  const lidShell = markNamedPart(makeMesh('inkpad_lid_shell', lidShellGeo, matCase));
  lidShell.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  const lidDomeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW - 0.026 * S, L.domeH, L.lidD - 0.026 * S, 0.007 * S, 2, smooth, 0.94));
  const lidDome = markNamedPart(makeMesh('inkpad_lid_dome', lidDomeGeo, matCase));
  lidDome.position.set(0, L.lidH + L.domeH * 0.5 - 0.003 * S, L.lidD * 0.5);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const matLidLabel = makeCanvasDecal('mat_inkpad_lid_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.caseHex;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = pal.trimHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = pal.caseHex;
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 1 INK PAD', w * 0.5, h * 0.40, w - 80);
    ctx2d.fillStyle = '#3A414A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('OFFICIAL ARCHIVE QUALITY', w * 0.5, h * 0.68, w - 96);
  }, { width: 512, height: 256, roughness: 0.46, metalness: 0.05 });
  mountSurfaceDecal('inkpad_lid_label', lidDome, matLidLabel, [L.lidW * 0.66, L.lidD * 0.56], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const lidLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.34, 0.010 * S, 0.018 * S, 0.004 * S, 1, smooth));
  const lidLip = makeMesh('inkpad_lid_lip_tab', lidLipGeo, matTrim);
  lidLip.position.set(0, 0.009 * S, L.lidD + 0.006 * S);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  const innerSealGeo = makeRecessedPanel(L.lidW - L.wallT * 1.9, 0.008 * S, L.lidD - L.wallT * 1.9, 0.010 * S, 0.006 * S, 0.002 * S, { upAxis: '-y' });
  const innerSeal = makeMesh('inkpad_lid_inner_seal', innerSealGeo, matRubber);
  innerSeal.position.set(0, 0.009 * S, L.lidD * 0.5);
  lidOffset.add(innerSeal);
  innerSealGeo.dispose();

  const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.022 * S, 0.003 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    const leaf = makeMesh(`inkpad_lid_hinge_leaf_${sx > 0 ? 'l' : 'r'}`, leafGeo, matTrim);
    leaf.position.set(sx * L.caseW * 0.28, 0.010 * S, 0.006 * S);
    lidOffset.add(leaf);
  }
  leafGeo.dispose();

  // 8. Optional Desk Accessories (Wooden Rubber Stamp + Ink Refill Dropper Bottle)
  let accessoryGroup = null;
  if (hasStampAccessory) {
    accessoryGroup = makeGroup('inkpad_accessories');
    animGroup.add(accessoryGroup);

    const dieH = 0.010 * S;
    const blockH = 0.024 * S;
    const stampDieGeo = makeRoundedBox(L.rStamp * 1.85, dieH, L.rStamp * 1.30, 0.003 * S, 1, smooth);
    const stampDie = markNamedPart(makeMesh('stamp_rubber_die', stampDieGeo, matRubber));
    stampDie.position.set(L.stampX, dieH * 0.5, L.stampZ);
    stampDie.rotation.y = -0.18;
    accessoryGroup.add(stampDie);
    stampDieGeo.dispose();

    const stampBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rStamp * 1.96, blockH, L.rStamp * 1.40, 0.006 * S, 2, smooth, 0.90));
    const stampBlock = markNamedPart(makeMesh('stamp_mount_block', stampBlockGeo, matWood));
    stampBlock.position.set(L.stampX, dieH + blockH * 0.5 - 0.002 * S, L.stampZ);
    stampBlock.rotation.y = -0.18;
    accessoryGroup.add(stampBlock);
    stampBlockGeo.dispose();

    const rFerrule = 0.016 * S;
    const ferruleGeo = makeLatheProfile([
      [0, 0], [rFerrule * 1.15, 0], [rFerrule, 0.014 * S], [rFerrule * 0.88, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const ferrule = makeMesh('stamp_ferrule', ferruleGeo, matTrim);
    ferrule.position.set(L.stampX, dieH + blockH - 0.004 * S, L.stampZ);
    accessoryGroup.add(ferrule);
    ferruleGeo.dispose();

    const handleH = 0.092 * S;
    const rKnob = 0.024 * S;
    const handleGeo = makeLatheProfile([
      [0, 0], [rFerrule * 0.85, 0], [rFerrule * 0.68, handleH * 0.28],
      [rKnob * 0.92, handleH * 0.64], [rKnob, handleH * 0.82],
      [rKnob * 0.68, handleH * 0.96], [0, handleH]
    ], 16);
    const stampHandle = markNamedPart(makeMesh('stamp_handle', handleGeo, matWood));
    stampHandle.position.set(L.stampX, dieH + blockH + 0.010 * S, L.stampZ);
    accessoryGroup.add(stampHandle);
    handleGeo.dispose();

    const indexPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.012 * S, 0.006 * S, 0.002 * S, 1, smooth));
    const indexPlate = makeMesh('stamp_index_badge', indexPlateGeo, matTrim);
    indexPlate.position.set(L.stampX + Math.sin(-0.18) * (L.rStamp * 0.72), dieH + blockH * 0.5, L.stampZ + Math.cos(-0.18) * (L.rStamp * 0.72));
    indexPlate.rotation.y = -0.18;
    accessoryGroup.add(indexPlate);
    indexPlateGeo.dispose();

    // Ink Refill Dropper Bottle
    const bottleH = 0.072 * S;
    const bottleGeo = makeLatheProfile([
      [0, 0], [L.rBottle * 0.86, 0], [L.rBottle, bottleH * 0.10],
      [L.rBottle, bottleH * 0.66], [L.rBottle * 0.50, bottleH * 0.84],
      [L.rBottle * 0.46, bottleH], [0, bottleH]
    ], 16);
    const bottleMesh = markNamedPart(makeMesh('refill_bottle_body', bottleGeo, matGlass));
    bottleMesh.position.set(L.bottleX, 0, L.bottleZ);
    accessoryGroup.add(bottleMesh);
    bottleGeo.dispose();

    const liquidGeo = makeLatheProfile([
      [0, 0], [L.rBottle * 0.78, 0], [L.rBottle * 0.80, bottleH * 0.54], [0, bottleH * 0.54]
    ], 14);
    const liquidMesh = makeMesh('refill_ink_liquid', liquidGeo, matLiquid, false);
    liquidMesh.position.set(L.bottleX, 0.006 * S, L.bottleZ);
    accessoryGroup.add(liquidMesh);
    liquidGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [L.rBottle * 0.56, 0], [L.rBottle * 0.56, 0.018 * S], [L.rBottle * 0.44, 0.020 * S], [0, 0.020 * S]
    ], 14);
    const capMesh = makeMesh('refill_bottle_cap', capGeo, matTrim);
    capMesh.position.set(L.bottleX, bottleH - 0.004 * S, L.bottleZ);
    accessoryGroup.add(capMesh);
    capGeo.dispose();

    const bulbGeo = makeLatheProfile([
      [0, 0], [L.rBottle * 0.34, 0], [L.rBottle * 0.38, 0.018 * S],
      [L.rBottle * 0.28, 0.032 * S], [0, 0.036 * S]
    ], 12);
    const bulbMesh = makeMesh('refill_dropper_bulb', bulbGeo, matRubber);
    bulbMesh.position.set(L.bottleX, bottleH + 0.014 * S, L.bottleZ);
    accessoryGroup.add(bulbMesh);
    bulbGeo.dispose();
  }

  // Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.padTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.domeH, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([baseMesh, lidShell, lidDome], {
    name: 'col_inkpad_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (accessoryGroup) {
    addAutoCollider(accessoryGroup, {
      name: 'col_inkpad_accessories',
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