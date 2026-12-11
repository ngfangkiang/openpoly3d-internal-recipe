// Asset: wheeled_linen_bin | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Ergonomic wheeled hospital/hotel linen bin with hollow canvas hamper, swivel casters, foot pedal & hinged vaulted lid.
export const meta = {
  id: 'wheeled_linen_bin',
  name: 'Wheeled Linen Bin',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'mobile_cart', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'linen', 'laundry', 'bin', 'cart', 'hamper', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside canvas hamper cavity for folded towels, gowns, or laundry bundles',
    top_stack: 'Top center of closed lid for placing clipboards or small medical supplies',
    side_caddy_slot: 'Side rail mount for sanitizer bottles or clipboard pouches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'surgical_teal', 'hotel_sand']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.52,
      max: 0.92,
      step: 0.04
    },
    hasLinenPile: {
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
      label: 'Clinical Ward Linen Cart',
      values: { colorway: 'clinical_white', accentColor: '', binWidth: 0.68, hasLinenPile: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Clinic Hamper',
      values: { colorway: 'surgical_teal', accentColor: '', binWidth: 0.52, hasLinenPile: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Loaded Laundry Cart',
      values: { colorway: 'hotel_sand', accentColor: '', binWidth: 0.92, hasLinenPile: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Shift Hygiene Bin',
      values: { colorway: 'surgical_teal', accentColor: '#00E5FF', binWidth: 0.72, hasLinenPile: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Hotel Hamper',
      values: { colorway: 'hotel_sand', accentColor: '#FF9E2C', binWidth: 0.84, hasLinenPile: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_crash_cart',
    'rolling_iv_stand',
    'medical_supply_cabinet',
    'clinic_exam_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'surgical_teal', 'hotel_sand'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 0.52, 0.92, 0.68);
  const hasLinenPile = options.hasLinenPile !== undefined ? Boolean(options.hasLinenPile) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, binWidth, hasLinenPile, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    clinical_white: { shell: '#E9EEF4', steel: '#B8C4D0', bag: '#2F6FD6', linen: '#EEF5FB', linenAlt: '#9EC5E8', rubber: '#333A44', accent: '#00E5FF' },
    surgical_teal:  { shell: '#D6ECEB', steel: '#B4C2CE', bag: '#2B7A78', linen: '#F2F9F8', linenAlt: '#7CC6C1', rubber: '#2C343D', accent: '#3FB950' },
    hotel_sand:     { shell: '#E6DCCB', steel: '#C8B08A', bag: '#7A634C', linen: '#FFF6E5', linenAlt: '#D8C3A5', rubber: '#3D352E', accent: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const binW = binWidth * S;
  const binD = 0.50 * S;
  const rCaster = 0.042 * S;
  const casterH = 0.105 * S;
  const baseThick = 0.044 * S;
  const frameH = 0.70 * S;
  const rimH = 0.052 * S;
  const deckTopY = casterH + baseThick;
  const topRimY = deckTopY + frameH;
  const bagW = binW - 0.088 * S;
  const bagD = binD - 0.088 * S;
  const bagH = frameH - 0.025 * S;
  const lidThick = 0.042 * S;
  const lidArchH = 0.044 * S;
  const lidHingeY = topRimY + 0.008 * S;
  const lidHingeZ = -binD * 0.5 + 0.024 * S;
  const rPost = 0.015 * S;
  const rHandle = 0.014 * S;

  const L = strictLayout({
    S, binW, binD, rCaster, casterH, baseThick, frameH, rimH,
    deckTopY, topRimY, bagW, bagD, bagH, lidThick, lidArchH,
    lidHingeY, lidHingeZ, rPost, rHandle
  });

  const smooth = roleProfile.smoothness || 2.5;
  const matShell = makeMat('mat_bin_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.04, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_bin_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBag = makeMat('mat_bin_bag', 'cloth_accent', {
    color: pal.bag, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matLinen = makeMat('mat_bin_linen', 'secondary_trim', {
    color: pal.linen, roughness: 0.88, metalness: 0.0, microKind: 'cloth'
  });
  const matLinenAlt = makeMat('mat_bin_linen_alt', 'secondary_trim', {
    color: pal.linenAlt, roughness: 0.86, metalness: 0.0, microKind: 'cloth'
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matAccent = makeMat('mat_bin_accent', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_bin_shell) matByName.mat_bin_shell.color.set(p.shell);
    if (matByName.mat_bin_steel) matByName.mat_bin_steel.color.set(p.steel);
    if (matByName.mat_bin_bag) matByName.mat_bin_bag.color.set(p.bag);
    if (matByName.mat_bin_linen) matByName.mat_bin_linen.color.set(p.linen);
    if (matByName.mat_bin_linen_alt) matByName.mat_bin_linen_alt.color.set(p.linenAlt);
    if (matByName.mat_bin_rubber) matByName.mat_bin_rubber.color.set(p.rubber);
    if (matByName.mat_bin_accent) {
      matByName.mat_bin_accent.color.set(aHex);
      setDayEmissive(matByName.mat_bin_accent, aHex, 0.22);
      setNightEmissive(matByName.mat_bin_accent, aHex, 1.45);
    }
  });

  const baseDeckGeo = makeRoundedBox(L.binW, L.baseThick, L.binD, 0.016 * S, 2, smooth);
  const baseDeck = markNamedPart(makeMesh('bin_base_deck', baseDeckGeo, matShell));
  baseDeck.position.set(0, L.casterH + L.baseThick * 0.5, 0);
  animGroup.add(baseDeck);
  baseDeckGeo.dispose();

  const bumperGeo = makeLatheProfile([
    [0, -0.016 * S], [0.036 * S, -0.016 * S], [0.044 * S, 0], [0.036 * S, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const casterPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.012 * S, 0.068 * S, 0.004 * S, 1, 2.8));
  const casterForkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.058 * S, 0.034 * S, 0.006 * S, 1, 2.6));
  const wheelGeo = makeLatheProfile([
    [0, -0.015 * S], [L.rCaster * 0.88, -0.015 * S], [L.rCaster, -0.008 * S],
    [L.rCaster, 0.008 * S], [L.rCaster * 0.88, 0.015 * S], [0, 0.015 * S]
  ], 14);
  const hubGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rCaster * 0.48, -0.018 * S], [L.rCaster * 0.48, 0.018 * S], [0, 0.018 * S]
  ], 10);

  const postX = L.binW * 0.5 - 0.046 * S;
  const postZ = L.binD * 0.5 - 0.046 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.binW * 0.5 - 0.064 * S);
      const cz = sz * (L.binD * 0.5 - 0.064 * S);

      const bumper = makeMesh(`bin_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.binW * 0.5 - 0.014 * S), L.casterH + L.baseThick * 0.5, sz * (L.binD * 0.5 - 0.014 * S));
      animGroup.add(bumper);

      const plate = makeMesh(`caster_plate_${tag}`, casterPlateGeo, matSteel);
      plate.position.set(cx, L.casterH - 0.002 * S, cz);
      const fork = makeMesh(`caster_fork_${tag}`, casterForkGeo, matSteel);
      fork.position.set(cx, L.rCaster + 0.032 * S, cz - 0.006 * S);
      const wheel = markNamedPart(makeMesh(`caster_wheel_${tag}`, wheelGeo, matRubber));
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rCaster, cz - 0.008 * S);
      const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matSteel);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rCaster, cz - 0.008 * S);
      animGroup.add(plate, fork, wheel, hub);

      makeStrutBetween(`frame_post_${tag}`, [sx * postX, L.deckTopY, sz * postZ], [sx * postX, L.topRimY - 0.01 * S, sz * postZ], L.rPost, matSteel, {
        parent: animGroup, embed: 0.016 * S, radialSeg: 10
      });
    }
  }
  bumperGeo.dispose(); casterPlateGeo.dispose(); casterForkGeo.dispose(); wheelGeo.dispose(); hubGeo.dispose();

  const midRailY = L.deckTopY + L.frameH * 0.44;
  makeStrutBetween('frame_rail_l', [postX, midRailY, -postZ], [postX, midRailY, postZ], 0.011 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
  makeStrutBetween('frame_rail_r', [-postX, midRailY, -postZ], [-postX, midRailY, postZ], 0.011 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
  makeStrutBetween('frame_rail_front', [-postX, midRailY, postZ], [postX, midRailY, postZ], 0.011 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
  makeStrutBetween('frame_rail_back', [-postX, midRailY, -postZ], [postX, midRailY, -postZ], 0.011 * S, matSteel, { parent: animGroup, embed: 0.012 * S });

  const topRimGeo = makeRecessedPanel(L.binW, L.rimH, L.binD, 0.046 * S, L.rimH * 0.85, 0.012 * S, { upAxis: '+y' });
  const topRim = markNamedPart(makeMesh('bin_top_rim', topRimGeo, matShell));
  topRim.position.set(0, L.topRimY - L.rimH * 0.5, 0);
  animGroup.add(topRim);
  topRimGeo.dispose();

  const bagGeo = makeRecessedPanel(L.bagW, L.bagH, L.bagD, 0.036 * S, L.bagH * 0.84, 0.016 * S, { upAxis: '+y' });
  const bagMesh = markNamedPart(makeMesh('bin_linen_bag', bagGeo, matBag));
  bagMesh.position.set(0, L.deckTopY + L.bagH * 0.5 + 0.004 * S, 0);
  animGroup.add(bagMesh);
  bagGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [si, sx] of [[1, -L.bagW * 0.28], [2, L.bagW * 0.28]]) {
    for (const sz of [-1, 1]) {
      const side = sz > 0 ? 'f' : 'b';
      const strap = makeMesh(`bag_strap_${side}_${si}`, strapGeo, matBag);
      strap.position.set(sx, L.topRimY - 0.044 * S, sz * (L.bagD * 0.5 + 0.008 * S));
      const stud = makeMesh(`bag_stud_${side}_${si}`, studGeo, matSteel);
      stud.position.set(sx, L.topRimY - 0.054 * S, sz * (L.bagD * 0.5 + 0.018 * S));
      animGroup.add(strap, stud);
    }
  }
  strapGeo.dispose(); studGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.13 * S, 0.016 * S, 0.006 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('bin_front_plaque', plaqueGeo, matShell));
  mountOnBounds(plaqueMesh, bagMesh, '+z', 0.004 * S, [0, 0.08 * S, 0], animGroup);
  plaqueGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_bin_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(24, 24, 72, h - 48);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(52, 46, 16, h - 92);
    ctx2d.fillRect(36, h * 0.5 - 8, 48, 16);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SOILED LINEN', 114, h * 0.38, w - 140);
    ctx2d.fillStyle = '#475569';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('WARD HYGIENE CART', 114, h * 0.68, w - 140);
  }, { width: 512, height: 224, roughness: 0.36, metalness: 0.05 });
  mountSurfaceDecal('bin_front_label', plaqueMesh, matLabelDecal, [0.25 * S, 0.108 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const handleY = L.topRimY - 0.072 * S;
  const handleBackZ = -L.binD * 0.5 - 0.078 * S;
  const handleHalfW = L.binW * 0.36;
  const handlePts = [
    [-handleHalfW, handleY, -L.binD * 0.5 + 0.015 * S],
    [-handleHalfW, handleY, handleBackZ],
    [handleHalfW, handleY, handleBackZ],
    [handleHalfW, handleY, -L.binD * 0.5 + 0.015 * S]
  ];
  const pushHandleGeo = makeTaperedTube(handlePts, L.rHandle, 20, 10, { capEnds: true });
  const pushHandle = markNamedPart(makeMesh('bin_push_handle', pushHandleGeo, matSteel));
  animGroup.add(pushHandle);
  pushHandleGeo.dispose();

  const gripGeo = makeRoundedBox(handleHalfW * 1.48, L.rHandle * 2.5, L.rHandle * 2.5, L.rHandle * 0.9, 2, 2.4);
  const pushGrip = makeMesh('bin_push_grip', gripGeo, matRubber);
  pushGrip.position.set(0, handleY, handleBackZ);
  animGroup.add(pushGrip);
  gripGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(L.bagW * 0.58, 0.16 * S, 0.022 * S, 0.018 * S, 0.010 * S, 0.005 * S);
  const rearPanel = makeMesh('bin_rear_service_plate', rearPanelGeo, matShell);
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, midRailY - 0.01 * S, -L.bagD * 0.5 - 0.008 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  makeStrutBetween('pedal_linkage_rod', [0, L.casterH + 0.02 * S, -L.binD * 0.5 + 0.028 * S], [0, L.lidHingeY - 0.012 * S, L.lidHingeZ], 0.009 * S, matSteel, {
    parent: animGroup, embed: 0.014 * S
  });

  const sideHookGeo = makeRoundedBox(0.036 * S, 0.14 * S, 0.22 * S, 0.008 * S, 2, 2.5);
  const sideCaddy = makeMesh('bin_side_caddy_rail', sideHookGeo, matShell);
  sideCaddy.position.set(-L.binW * 0.5 - 0.012 * S, L.topRimY - 0.14 * S, 0);
  animGroup.add(sideCaddy);
  sideHookGeo.dispose();

  const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.casterH * 0.52, L.binD * 0.5 - 0.02 * S], {
    role: 'foot_pedal', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [0, 18] }, defaultOpenRatio: openAmount
  }));
  const pedalOff = makeOffsetGroup(pedalPivot, 'pedal_press_offset', { rot: [openAmount * 0.24, 0, 0] });
  const pedalPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.024 * S, 0.072 * S, 0.008 * S, 2, 2.5));
  const pedalPad = markNamedPart(makeMesh('bin_foot_pedal', pedalPadGeo, matRubber));
  pedalPad.position.set(0, 0, 0.056 * S);
  pedalOff.add(pedalPad);
  pedalPadGeo.dispose();
  for (const sx of [-1, 1]) {
    makeStrutBetween(`pedal_arm_${sx > 0 ? 'l' : 'r'}`, [sx * 0.08 * S, 0, 0.052 * S], [sx * 0.08 * S, 0.024 * S, -0.06 * S], 0.009 * S, matSteel, {
      parent: pedalOff, embed: 0.01 * S
    });
  }

  if (hasLinenPile) {
    const pileBaseY = L.deckTopY + L.bagH * 0.58;
    const bundleGeo = makeSmoothBlob(Math.min(L.bagW, L.bagD) * 0.34, {
      wSeg: 12, hSeg: 8, amp: 0.07, freq: 2.8, scaleX: (L.bagW / L.bagD) * 0.88, scaleY: 0.56, scaleZ: 0.82, seed: 11
    });
    const bundle = markNamedPart(makeMesh('bin_linen_mound', bundleGeo, matLinen));
    bundle.position.set(0, pileBaseY, 0);
    animGroup.add(bundle);
    bundleGeo.dispose();

    const towelW = Math.min(L.bagW * 0.42, 0.26 * S);
    const towelD = Math.min(L.bagD * 0.48, 0.20 * S);
    const towelGeo = makeRoundedBox(towelW, 0.058 * S, towelD, 0.022 * S, 2, 2.2);
    const towels = [
      [-L.bagW * 0.16, pileBaseY + 0.08 * S, -0.04 * S, matLinenAlt],
      [L.bagW * 0.14, pileBaseY + 0.095 * S, 0.04 * S, matLinen],
      [-0.02 * S, pileBaseY + 0.145 * S, 0.01 * S, matLinenAlt]
    ];
    for (const [ti, [tx, ty, tz, tMat]] of towels.entries()) {
      const towel = makeMesh(`bin_folded_linen_${ti + 1}`, towelGeo, tMat);
      towel.position.set(tx, ty, tz);
      towel.rotation.set((rand() - 0.5) * 0.12, (rand() - 0.5) * 0.55, (rand() - 0.5) * 0.10);
      animGroup.add(towel);
    }
    towelGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.binW + 0.012 * S, L.binW * 0.92, L.lidThick, L.binD + 0.012 * S, L.binD * 0.92, L.lidArchH, {
    hollow: true, wallThickness: 0.018 * S
  });
  const lidMesh = markNamedPart(makeMesh('bin_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidThick * 0.5, L.binD * 0.5 - 0.024 * S);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matSteel);
    hinge.position.set(sx * L.binW * 0.30, 0, -0.012 * S);
    lidOffset.add(hinge);
  }
  hingeGeo.dispose();

  const ribGeo = makeRoundedBox(L.binW * 0.62, 0.012 * S, 0.026 * S, 0.005 * S, 1, 2.6);
  for (const [ri, rz] of [[1, L.binD * 0.34], [2, L.binD * 0.62]]) {
    const rib = makeMesh(`lid_top_rib_${ri}`, ribGeo, matSteel);
    rib.position.set(0, L.lidThick + L.lidArchH - 0.004 * S, rz);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.022 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const lidPull = makeMesh('lid_front_pull', pullGeo, matSteel);
  lidPull.position.set(0, 0.014 * S, L.binD - 0.008 * S);
  lidOffset.add(lidPull);
  pullGeo.dispose();

  const ledGeo = makeRoundedBox(0.10 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  const statusLed = makeMesh('lid_status_led', ledGeo, matAccent, false);
  statusLed.position.set(0, 0.032 * S, L.binD - 0.014 * S);
  lidOffset.add(statusLed);
  ledGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.deckTopY + L.bagH * 0.68, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + L.lidArchH, L.binD * 0.5 - 0.024 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('side_caddy_slot', animGroup, [-L.binW * 0.5 - 0.032 * S, L.topRimY - 0.14 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });
  addAutoCollider(animGroup, {
    name: 'col_linen_bin_body',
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