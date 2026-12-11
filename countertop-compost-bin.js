// Asset: countertop_compost_bin | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan countertop compost caddy with hollow cavity, hinged charcoal-filter dome lid, and swing bail handle

export const meta = {
  id: 'countertop_compost_bin',
  name: 'Countertop Compost Bin',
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
  sceneTags: ['kitchen', 'countertop', 'compost', 'bin', 'interior', 'cozy', 'eco', 'caddy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside compost canister cavity for organic scrap clusters or inner liner inserts',
    top_stack: 'Top center of closed compost lid for stacking small kitchen timers or charcoal filter packs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sage_ceramic',
      options: ['sage_ceramic', 'matte_cream', 'copper_farmhouse']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.20,
      max: 0.34,
      step: 0.02
    },
    hasCompostScraps: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sage Ceramic Caddy',
      values: { colorway: 'sage_ceramic', accentColor: '', binWidth: 0.26, hasCompostScraps: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Cream',
      values: { colorway: 'matte_cream', accentColor: '', binWidth: 0.20, hasCompostScraps: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Copper Farmhouse',
      values: { colorway: 'copper_farmhouse', accentColor: '', binWidth: 0.34, hasCompostScraps: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Kitchen Open',
      values: { colorway: 'sage_ceramic', accentColor: '#00E5FF', binWidth: 0.28, hasCompostScraps: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Clean Cream Caddy',
      values: { colorway: 'matte_cream', accentColor: '#FF9E2C', binWidth: 0.32, hasCompostScraps: false, openAmount: 0.3, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'kitchen_cutting_board_set',
    'ceramic_herb_planter',
    'wooden_utensil_crock',
    'linen_kitchen_dish_towel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sage_ceramic', 'matte_cream', 'copper_farmhouse'], 'sage_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 0.20, 0.34, 0.26);
  const hasCompostScraps = options.hasCompostScraps !== undefined ? Boolean(options.hasCompostScraps) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, binWidth, hasCompostScraps, openAmount, nightMode, scale: scaleVal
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
    sage_ceramic:     { body: '#8AA896', wood: '#B38352', hardware: '#D4A24C', rubber: '#363C44', liner: '#4B545E', indicator: '#4CD97B' },
    matte_cream:      { body: '#EFE7D6', wood: '#9C6B3F', hardware: '#B8C4D0', rubber: '#40454C', liner: '#555C66', indicator: '#3FB950' },
    copper_farmhouse: { body: '#C67B53', wood: '#6E4726', hardware: '#E2B45C', rubber: '#2F3338', liner: '#3D4249', indicator: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.sage_ceramic;
  const indHex = resolveHex(accentColor, pal.indicator);

  const S = scaleVal;
  const binW = binWidth * S;
  const binD = Math.max(0.18, binWidth * 0.84) * S;
  const footH = 0.012 * S;
  const plinthH = 0.026 * S;
  const bodyH = 0.255 * S;
  const wallT = 0.018 * S;
  const cavityDepth = bodyH * 0.76;
  const lidRimH = 0.026 * S;
  const lidArchH = 0.058 * S;
  const lidHingeY = footH + plinthH + bodyH;
  const lidHingeZ = -binD * 0.5;
  const handleY = footH + plinthH + bodyH * 0.68;
  const plaqueW = Math.min(binW * 0.58, 0.145 * S);
  const plaqueH = 0.068 * S;
  const cavityFloorY = footH + plinthH + bodyH - cavityDepth;
  const rFilter = Math.min(binW, binD) * 0.22;
  const rKnob = 0.021 * S;
  const rRearDial = 0.028 * S;
  const rFoot = 0.018 * S;
  const L = strictLayout({
    S, binW, binD, footH, plinthH, bodyH, wallT, cavityDepth,
    lidRimH, lidArchH, lidHingeY, lidHingeZ, handleY,
    plaqueW, plaqueH, cavityFloorY, rFilter, rKnob, rRearDial, rFoot
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matBody = makeMat('mat_compost_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.06, hdrClearcoat: 0.25, hdrClearcoatRoughness: 0.35
  });
  const matWood = makeMat('mat_compost_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matHardware = makeMat('mat_compost_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
  });
  const matRubber = makeMat('mat_compost_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matLiner = makeMat('mat_compost_liner', 'secondary_trim', {
    color: pal.liner, roughness: 0.62, metalness: 0.08
  });
  const matSoil = makeMat('mat_compost_soil', 'stone_mineral', {
    color: '#4E3829', roughness: 0.92, metalness: 0.0, microTexture: true, microKind: 'stone'
  });
  const matLeaf = makeMat('mat_scrap_leaf', 'organic_skin', {
    color: '#56A846', roughness: 0.56, metalness: 0.02
  });
  const matCarrot = makeMat('mat_scrap_carrot', 'organic_skin', {
    color: '#E87A35', roughness: 0.52, metalness: 0.02
  });
  const matEggshell = makeMat('mat_scrap_eggshell', 'organic_skin', {
    color: '#F6EDE0', roughness: 0.66, metalness: 0.01
  });
  const matApple = makeMat('mat_scrap_apple', 'organic_skin', {
    color: '#C9444B', roughness: 0.46, metalness: 0.03
  });
  const matIndicator = makeMat('mat_compost_indicator', 'emissive_core', {
    color: indHex, roughness: 0.14, metalness: 0.15,
    emissive: indHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: indHex, dayEmissiveIntensity: 0.22,
    nightEmissive: indHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sage_ceramic;
    const iHex = rHex(applied.accentColor, p.indicator);
    if (matByName.mat_compost_body) matByName.mat_compost_body.color.set(p.body);
    if (matByName.mat_compost_wood) matByName.mat_compost_wood.color.set(p.wood);
    if (matByName.mat_compost_hardware) matByName.mat_compost_hardware.color.set(p.hardware);
    if (matByName.mat_compost_rubber) matByName.mat_compost_rubber.color.set(p.rubber);
    if (matByName.mat_compost_liner) matByName.mat_compost_liner.color.set(p.liner);
    if (matByName.mat_compost_indicator) {
      matByName.mat_compost_indicator.color.set(iHex);
      setDayEmissive(matByName.mat_compost_indicator, iHex, 0.22);
      setNightEmissive(matByName.mat_compost_indicator, iHex, 1.35);
    }
  });

  // 1. Grounded Rubber Feet & Warm Bamboo Plinth
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.88, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`compost_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.binW * 0.5 - 0.036 * S), 0, sz * (L.binD * 0.5 - 0.034 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.binW + 0.014 * S, L.plinthH + 0.004 * S, L.binD + 0.014 * S, 0.014 * S, 2, smoothVal
  ));
  const plinthMesh = markNamedPart(makeMesh('compost_bamboo_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Hollow Canister Body (True Upward Cavity via makeRecessedPanel)
  const bodyGeo = makeRecessedPanel(L.binW, L.bodyH + 0.006 * S, L.binD, L.wallT, L.cavityDepth, 0.018 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('compost_canister_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.plinthH + L.bodyH * 0.5 - 0.003 * S, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Upper rolled rim trim ring & removable inner liner collar
  const rimLoopPts = [
    [-L.binW * 0.46, 0,  L.binD * 0.46],
    [ L.binW * 0.46, 0,  L.binD * 0.46],
    [ L.binW * 0.46, 0, -L.binD * 0.46],
    [-L.binW * 0.46, 0, -L.binD * 0.46]
  ];
  const rimCollarGeo = makeTaperedTube(rimLoopPts, 0.009 * S, 28, 8, { closed: true, profile: 'd_trim' });
  const rimCollar = markNamedPart(makeMesh('compost_rim_collar', rimCollarGeo, matHardware));
  rimCollar.position.set(0, L.lidHingeY - 0.006 * S, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const linerLoopPts = [
    [-(L.binW * 0.5 - L.wallT - 0.005 * S), 0,  (L.binD * 0.5 - L.wallT - 0.005 * S)],
    [ (L.binW * 0.5 - L.wallT - 0.005 * S), 0,  (L.binD * 0.5 - L.wallT - 0.005 * S)],
    [ (L.binW * 0.5 - L.wallT - 0.005 * S), 0, -(L.binD * 0.5 - L.wallT - 0.005 * S)],
    [-(L.binW * 0.5 - L.wallT - 0.005 * S), 0, -(L.binD * 0.5 - L.wallT - 0.005 * S)]
  ];
  const linerCollarGeo = makeTaperedTube(linerLoopPts, 0.006 * S, 24, 8, { closed: true, profile: 'round' });
  const linerCollar = makeMesh('compost_inner_liner_rim', linerCollarGeo, matLiner);
  linerCollar.position.set(0, L.lidHingeY - 0.012 * S, 0);
  animGroup.add(linerCollar);
  linerCollarGeo.dispose();

  // 3. Front Enamel Plaque, Decal & Freshness Latch Catch
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.010 * S, 0.004 * S, 2, 2.5));
  const frontPlaque = markNamedPart(makeMesh('compost_front_plaque', plaqueGeo, matHardware));
  mountOnBounds(frontPlaque, bodyMesh, '+z', 0.004 * S, [0, 0.022 * S, 0], animGroup);
  plaqueGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_compost_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF5EA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E8F7B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#4B8B5E';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5 - 10, h * 0.34, 16, 8, -0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5 + 10, h * 0.34, 16, 8, 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2E3B33';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COMPOST', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.05 });
  mountSurfaceDecal('compost_front_label_decal', frontPlaque, matLabelDecal, [L.plaqueW * 0.88, L.plaqueH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.5));
  const frontCatch = markNamedPart(makeMesh('compost_front_catch', catchGeo, matHardware));
  frontCatch.position.set(0, L.lidHingeY - 0.020 * S, L.binD * 0.5 + 0.004 * S);
  animGroup.add(frontCatch);
  catchGeo.dispose();

  const indLensGeo = new THREE.SphereGeometry(0.0065 * S, 10, 8);
  const indLens = markNamedPart(makeMesh('compost_freshness_led', indLensGeo, matIndicator, false));
  indLens.position.set(0, L.lidHingeY - 0.020 * S, L.binD * 0.5 + 0.012 * S);
  animGroup.add(indLens);
  indLensGeo.dispose();

  // 4. Rear Service Panel, Filter-Change Date Dial & Hinge Knuckles (-Z Polish)
  const rearPanelGeo = makeRecessedPanel(L.binW * 0.56, L.bodyH * 0.46, 0.012 * S, 0.012 * S, 0.005 * S, 0.004 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('compost_rear_panel', rearPanelGeo, matBody));
  rearPanel.position.set(0, L.footH + L.plinthH + L.bodyH * 0.48, -L.binD * 0.5 - 0.002 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const rearDialGeo = makeLatheProfile([
    [0, 0], [L.rRearDial, 0], [L.rRearDial, 0.007 * S], [L.rRearDial * 0.88, 0.010 * S], [0, 0.010 * S]
  ], 16);
  const rearDial = makeMesh('compost_rear_filter_dial', rearDialGeo, matHardware);
  rearDial.rotation.x = -Math.PI * 0.5;
  rearDial.position.set(0, L.footH + L.plinthH + L.bodyH * 0.48, -L.binD * 0.5 - 0.003 * S);
  animGroup.add(rearDial);
  rearDialGeo.dispose();

  const matRearDialDecal = makeCanvasDecal('mat_rear_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#333A42';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2EAD9';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FILTER', w * 0.5, h * 0.38, w * 0.68);
    ctx2d.fillStyle = '#7ED99A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('60d', w * 0.5, h * 0.66, w * 0.68);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.35, metalness: 0.12 });
  mountSurfaceDecal('compost_rear_dial_decal', rearDial, matRearDialDecal, [L.rRearDial * 1.78, L.rRearDial * 1.78], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, 0.022 * S, 0.006 * S, 2, 2.5));
  for (const [hIdx, hx] of [[1, -L.binW * 0.28], [2, L.binW * 0.28]]) {
    const knuckle = makeMesh(`compost_hinge_knuckle_${hIdx}`, hingeKnuckleGeo, matHardware);
    knuckle.position.set(hx, L.lidHingeY - 0.002 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -L.binW * 0.34], [0.0055 * S, -L.binW * 0.34], [0.0055 * S, L.binW * 0.34], [0, L.binW * 0.34]
  ], 10);
  const hingePin = makeMesh('compost_hinge_pin', hingePinGeo, matRubber);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ - 0.006 * S);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // 5. Side Bail Lugs & Articulated Swing Carry Bail Handle (handle_pivot)
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.036 * S, 0.034 * S, 0.007 * S, 2, 2.4));
  const boltGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.012 * S, 8);
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`compost_bail_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matHardware);
    lug.position.set(sx * (L.binW * 0.5 + 0.004 * S), L.handleY, 0);
    animGroup.add(lug);

    const bolt = makeMesh(`compost_bail_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matRubber);
    bolt.rotation.z = Math.PI * 0.5;
    bolt.position.set(sx * (L.binW * 0.5 + 0.014 * S), L.handleY, 0);
    animGroup.add(bolt);
  }
  lugGeo.dispose();
  boltGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.handleY, 0], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-80, 80] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_rest_offset', { rot: [2.02, 0, 0] });

  const bailHalfW = L.binW * 0.5 + 0.018 * S;
  const bailReach = L.binD * 0.5 + 0.056 * S;
  const bailPts = [
    [-bailHalfW, 0, 0],
    [-bailHalfW, bailReach * 0.52, 0],
    [-bailHalfW * 0.86, bailReach * 0.90, 0],
    [-bailHalfW * 0.42, bailReach, 0],
    [ bailHalfW * 0.42, bailReach, 0],
    [ bailHalfW * 0.86, bailReach * 0.90, 0],
    [ bailHalfW, bailReach * 0.52, 0],
    [ bailHalfW, 0, 0]
  ];
  const bailWireGeo = makeTaperedTube(bailPts, 0.0052 * S, 28, 8, { profile: 'round', capEnds: true });
  const bailWire = markNamedPart(makeMesh('compost_bail_wire', bailWireGeo, matHardware));
  handleOffset.add(bailWire);
  bailWireGeo.dispose();

  const gripHalfL = bailHalfW * 0.42;
  const gripGeo = makeLatheProfile([
    [0, -gripHalfL], [0.009 * S, -gripHalfL], [0.0135 * S, -gripHalfL * 0.72],
    [0.0155 * S, 0], [0.0135 * S, gripHalfL * 0.72], [0.009 * S, gripHalfL], [0, gripHalfL]
  ], 14);
  const bailGrip = markNamedPart(makeMesh('compost_bail_wood_grip', gripGeo, matWood));
  bailGrip.rotation.z = Math.PI * 0.5;
  bailGrip.position.set(0, bailReach, 0);
  handleOffset.add(bailGrip);
  gripGeo.dispose();

  // 6. Optional Interior Compost Soil & Stylized Organic Scraps (structure knob)
  if (hasCompostScraps) {
    const innerHalfW = L.binW * 0.5 - L.wallT - 0.010 * S;
    const innerHalfD = L.binD * 0.5 - L.wallT - 0.010 * S;
    const soilY = L.cavityFloorY + L.cavityDepth * 0.48;

    const soilGeo = makeSmoothBlob(innerHalfW * 0.92, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.4, scaleX: 1.0, scaleY: 0.36, scaleZ: innerHalfD / innerHalfW, seed: 19
    });
    const soilBed = markNamedPart(makeMesh('compost_soil_mound', soilGeo, matSoil));
    soilBed.position.set(0, soilY, 0);
    animGroup.add(soilBed);
    soilGeo.dispose();

    const leafPts = [
      [0, -0.026 * S], [0.016 * S, -0.012 * S], [0.018 * S, 0.012 * S],
      [0, 0.030 * S], [-0.018 * S, 0.012 * S], [-0.016 * S, -0.012 * S]
    ];
    const leafGeo = makeBeveledExtrude(leafPts, 0.005 * S, 0.0018 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 });
    for (const [li, lx, lz, ry, rx] of [[1, -0.032, 0.016, 0.4, 0.18], [2, 0.028, -0.018, -0.7, -0.14]]) {
      const leaf = makeMesh(`compost_scrap_leaf_${li}`, leafGeo, matLeaf);
      leaf.position.set(lx * S, soilY + 0.026 * S, lz * S);
      leaf.rotation.set(rx + (rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.12);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const rCarrot = 0.016 * S;
    const carrotGeo = makeLatheProfile([
      [0, 0], [rCarrot, 0], [rCarrot * 0.96, 0.010 * S], [0, 0.010 * S]
    ], 12);
    for (const [ci, cx, cz, tilt] of [[1, 0.024, 0.022, 0.25], [2, -0.012, -0.026, -0.22]]) {
      const slice = makeMesh(`compost_scrap_carrot_${ci}`, carrotGeo, matCarrot);
      slice.position.set(cx * S, soilY + 0.022 * S, cz * S);
      slice.rotation.set(tilt, ci * 0.9, tilt * 0.6);
      animGroup.add(slice);
    }
    carrotGeo.dispose();

    const eggGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.95, seed: 5 });
    const eggshell = makeMesh('compost_scrap_eggshell', eggGeo, matEggshell);
    eggshell.position.set(-0.026 * S, soilY + 0.025 * S, -0.012 * S);
    eggshell.rotation.set(0.2, 0.6, -0.18);
    animGroup.add(eggshell);
    eggGeo.dispose();

    const appleGeo = makeSmoothBlob(0.019 * S, { wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.8, scaleX: 0.96, scaleY: 0.92, scaleZ: 0.96, seed: 11 });
    const appleScrap = makeMesh('compost_scrap_apple', appleGeo, matApple);
    appleScrap.position.set(0.008 * S, soilY + 0.028 * S, 0.004 * S);
    animGroup.add(appleScrap);
    appleGeo.dispose();
  }

  // 7. Hinged Hollow Domed Lid with Charcoal Filter Crown & Lift Knob (lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.binW * 1.01, L.binW * 0.93, L.lidRimH, L.binD * 1.01, L.binD * 0.93, L.lidArchH,
    { hollow: true, wallThickness: 0.014 * S }
  );
  const lidMesh = markNamedPart(makeMesh('compost_lid_dome', lidGeo, matBody));
  lidMesh.position.set(0, L.lidRimH * 0.5, L.binD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const gasketPts = [
    [-L.binW * 0.45, 0,  L.binD * 0.45],
    [ L.binW * 0.45, 0,  L.binD * 0.45],
    [ L.binW * 0.45, 0, -L.binD * 0.45],
    [-L.binW * 0.45, 0, -L.binD * 0.45]
  ];
  const gasketGeo = makeTaperedTube(gasketPts, 0.0055 * S, 24, 8, { closed: true, profile: 'round' });
  const lidGasket = makeMesh('compost_lid_gasket', gasketGeo, matRubber);
  lidGasket.position.set(0, 0.002 * S, L.binD * 0.5);
  lidOffset.add(lidGasket);
  gasketGeo.dispose();

  const thumbTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.014 * S, 0.022 * S, 0.005 * S, 2, 2.5));
  const lidTab = markNamedPart(makeMesh('compost_lid_thumb_tab', thumbTabGeo, matHardware));
  lidTab.position.set(0, L.lidRimH * 0.35, L.binD + 0.009 * S);
  lidOffset.add(lidTab);
  thumbTabGeo.dispose();

  const lidCrownY = L.lidRimH + L.lidArchH;
  const filterBezelGeo = makeLatheProfile([
    [0, -0.008 * S], [L.rFilter * 1.12, -0.008 * S], [L.rFilter * 1.12, 0.005 * S],
    [L.rFilter * 1.02, 0.010 * S], [L.rFilter * 0.90, 0.006 * S], [0, 0.006 * S]
  ], 20);
  const filterBezel = markNamedPart(makeMesh('compost_filter_bezel', filterBezelGeo, matHardware));
  filterBezel.position.set(0, lidCrownY - 0.004 * S, L.binD * 0.5);
  lidOffset.add(filterBezel);
  filterBezelGeo.dispose();

  const filterDiscGeo = makeLatheProfile([
    [0, 0], [L.rFilter * 0.92, 0], [L.rFilter * 0.92, 0.006 * S], [0, 0.006 * S]
  ], 18);
  const filterDisc = makeMesh('compost_charcoal_filter', filterDiscGeo, matRubber);
  filterDisc.position.set(0, lidCrownY + 0.001 * S, L.binD * 0.5);
  lidOffset.add(filterDisc);
  filterDiscGeo.dispose();

  const matFilterDecal = makeCanvasDecal('mat_filter_vent_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3036';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6C7580';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#14171A';
    for (const [ringR, count] of [[0.32, 12], [0.18, 6]]) {
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5 + Math.cos(ang) * w * ringR, h * 0.5 + Math.sin(ang) * h * ringR, 9, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.78, metalness: 0.06 });
  mountSurfaceDecal('compost_filter_vent_decal', filterDisc, matFilterDecal, [L.rFilter * 1.66, L.rFilter * 1.66], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const knobCollarGeo = makeLatheProfile([
    [0, -0.004 * S], [L.rKnob * 0.72, -0.004 * S], [L.rKnob * 0.62, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const knobCollar = makeMesh('compost_knob_collar', knobCollarGeo, matHardware);
  knobCollar.position.set(0, lidCrownY + 0.006 * S, L.binD * 0.5);
  lidOffset.add(knobCollar);
  knobCollarGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.50, 0], [L.rKnob * 0.55, 0.014 * S],
    [L.rKnob, 0.024 * S], [L.rKnob * 0.94, 0.036 * S], [L.rKnob * 0.45, 0.042 * S], [0, 0.043 * S]
  ], 16);
  const lidKnob = markNamedPart(makeMesh('compost_lid_knob', knobGeo, matWood));
  lidKnob.position.set(0, lidCrownY + 0.012 * S, L.binD * 0.5);
  lidOffset.add(lidKnob);
  knobGeo.dispose();

  // 8. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityDepth * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, lidCrownY + 0.055 * S, L.binD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_compost_bin_body',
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