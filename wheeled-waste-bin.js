// Asset: wheeled_waste_bin | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wheeled_waste_bin',
  name: 'Wheeled Waste Bin',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'wheeled_prop', 'customizable_colorway'],
  sceneTags: ['urban', 'street', 'waste', 'bin', 'trash', 'recycling', 'prop', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside bin cavity for tied trash bags, loot pickups, or waste props',
    top_stack: 'Top center of closed lid for stacking cardboard boxes, flyers, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'municipal_green',
      options: ['municipal_green', 'recycle_blue', 'hazard_amber', 'charcoal_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.78,
      max: 1.18,
      step: 0.05
    },
    hasTrashBagAndPedal: {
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
      label: 'Municipal Green Bin',
      values: { colorway: 'municipal_green', accentColor: '', binHeight: 0.98, hasTrashBagAndPedal: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Slate Bin',
      values: { colorway: 'charcoal_slate', accentColor: '', binHeight: 0.78, hasTrashBagAndPedal: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Recycling Bin (Open)',
      values: { colorway: 'recycle_blue', accentColor: '', binHeight: 1.18, hasTrashBagAndPedal: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Smart Hazard Bin (Night)',
      values: { colorway: 'hazard_amber', accentColor: '#00E5FF', binHeight: 1.02, hasTrashBagAndPedal: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Empty Recycling Bin',
      values: { colorway: 'recycle_blue', accentColor: '#FF9E2C', binHeight: 1.10, hasTrashBagAndPedal: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_recycling_crate',
    'tied_garbage_bag_pile',
    'urban_traffic_cone',
    'metal_alley_dumpster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeSmoothBlob, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['municipal_green', 'recycle_blue', 'hazard_amber', 'charcoal_slate'], 'municipal_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.78, 1.18, 0.98);
  const hasTrashBagAndPedal = options.hasTrashBagAndPedal !== undefined ? Boolean(options.hasTrashBagAndPedal) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, binHeight, hasTrashBagAndPedal, openAmount, nightMode, scale: scaleVal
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
    municipal_green: { body: '#3B8C5A', lid: '#2F3640', trim: '#2A6B43', accent: '#FFB830', steel: '#A8B5C2', bag: '#22272F', tie: '#E5484D', label: 'WASTE 240L' },
    recycle_blue:    { body: '#2F6FD6', lid: '#273142', trim: '#2353A3', accent: '#00E5FF', steel: '#B2BFC9', bag: '#2B3544', tie: '#3FB950', label: 'RECYCLE' },
    hazard_amber:    { body: '#DF8B26', lid: '#323842', trim: '#B36B19', accent: '#FF4D3D', steel: '#9BA6B2', bag: '#23262C', tie: '#FFCA3A', label: 'SORTED' },
    charcoal_slate:  { body: '#4A525E', lid: '#2B3038', trim: '#383F49', accent: '#FF9E2C', steel: '#A3B0BC', bag: '#1F2329', tie: '#00E5FF', label: 'GENERAL' }
  };
  const pal = PALETTES[colorway] || PALETTES.municipal_green;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const totalH = binHeight * S;
  const footH = 0.042 * S;
  const lidSkirtH = 0.056 * S;
  const lidArchH = 0.052 * S;
  const bodyH = totalH - footH - lidSkirtH - lidArchH * 0.7;
  const bodyW = 0.54 * S;
  const bodyD = 0.56 * S;
  const wallT = 0.042 * S;
  const rimOverhang = 0.026 * S;
  const rimH = 0.052 * S;
  const bodyBotY = footH;
  const bodyTopY = footH + bodyH;
  const rWheel = 0.105 * S;
  const wheelW = 0.054 * S;
  const rAxle = 0.014 * S;
  const rHandle = 0.018 * S;
  const axleY = rWheel;
  const axleZ = -bodyD * 0.5 + 0.055 * S;
  const wheelX = bodyW * 0.5 + wheelW * 0.5 + 0.014 * S;
  const lidW = bodyW + rimOverhang * 2 + 0.012 * S;
  const lidD = bodyD + rimOverhang * 2 + 0.018 * S;
  const lidHingeY = bodyTopY + 0.008 * S;
  const lidHingeZ = -bodyD * 0.5 - rimOverhang - 0.008 * S;
  const handleY = lidHingeY - 0.056 * S;
  const handleZ = lidHingeZ - 0.072 * S;

  const L = strictLayout({
    S, totalH, footH, lidSkirtH, lidArchH, bodyH, bodyW, bodyD, wallT,
    rimOverhang, rimH, bodyBotY, bodyTopY, rWheel, wheelW, rAxle, rHandle,
    axleY, axleZ, wheelX, lidW, lidD, lidHingeY, lidHingeZ, handleY, handleZ,
    hasTrashBagAndPedal
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.28, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_bin_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.04
  });
  const matLid = makeMat('mat_bin_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.54, metalness: 0.05, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: '#252A31', roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.45, aoAxis: 'radial_y'
  });
  const matSteel = makeMat('mat_bin_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBag = makeMat('mat_bin_bag', 'cloth_accent', {
    color: pal.bag, roughness: 0.34, metalness: 0.05,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.42
  });
  const matTie = makeMat('mat_bin_tie', 'cloth_accent', {
    color: pal.tie, roughness: 0.62, metalness: 0.02
  });
  const matAccent = makeMat('mat_bin_accent', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.14,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.38 : 0.16,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.16,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.municipal_green;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_trim) matByName.mat_bin_trim.color.set(p.trim);
    if (matByName.mat_bin_lid) matByName.mat_bin_lid.color.set(p.lid);
    if (matByName.mat_bin_steel) matByName.mat_bin_steel.color.set(p.steel);
    if (matByName.mat_bin_bag) matByName.mat_bin_bag.color.set(p.bag);
    if (matByName.mat_bin_tie) matByName.mat_bin_tie.color.set(p.tie);
    if (matByName.mat_bin_accent) {
      matByName.mat_bin_accent.color.set(aHex);
      setDayEmissive(matByName.mat_bin_accent, aHex, 0.16);
      setNightEmissive(matByName.mat_bin_accent, aHex, 1.38);
    }
  });

  // --- Primary Hollow Bin Body ---
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.bodyH * 0.80, 0.018 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('bin_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Lower base plinth & twin front rubber leveling feet
  const baseSkirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.92, L.footH * 0.72, L.bodyD * 0.88, 0.012 * S, 2, smooth));
  const baseSkirt = makeMesh('bin_base_skirt', baseSkirtGeo, matTrim);
  baseSkirt.position.set(0, L.bodyBotY - L.footH * 0.18, 0.01 * S);
  animGroup.add(baseSkirt);
  baseSkirtGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH, 0.11 * S, 0.012 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const foot = makeMesh(`bin_front_foot_${sx > 0 ? 'l' : 'r'}`, footGeo, matRubber);
    foot.position.set(sx * (L.bodyW * 0.34), L.footH * 0.5, L.bodyD * 0.34);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // --- Upper Structural Rim Collar (4 non-overlapping rails preserving open cavity) ---
  const rimFrontBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + L.rimOverhang * 2, L.rimH, L.wallT + L.rimOverhang, 0.012 * S, 2, smooth));
  const rimFront = markNamedPart(makeMesh('bin_rim_front', rimFrontBackGeo, matTrim));
  rimFront.position.set(0, L.bodyTopY - L.rimH * 0.45, L.bodyD * 0.5 + L.rimOverhang * 0.5 - L.wallT * 0.48);
  animGroup.add(rimFront);

  const rimRear = makeMesh('bin_rim_rear', rimFrontBackGeo, matTrim);
  rimRear.position.set(0, L.bodyTopY - L.rimH * 0.45, -L.bodyD * 0.5 - L.rimOverhang * 0.5 + L.wallT * 0.48);
  animGroup.add(rimRear);
  rimFrontBackGeo.dispose();

  const rimSideLen = L.bodyD - L.wallT * 1.85;
  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + L.rimOverhang, L.rimH * 0.92, rimSideLen, 0.010 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    const rimSide = makeMesh(`bin_rim_side_${sx > 0 ? 'l' : 'r'}`, rimSideGeo, matTrim);
    rimSide.position.set(sx * (L.bodyW * 0.5 + L.rimOverhang * 0.5 - L.wallT * 0.48), L.bodyTopY - L.rimH * 0.48, 0);
    animGroup.add(rimSide);
  }
  rimSideGeo.dispose();

  // Front comb-lift apron (municipal lifter bar + vertical gussets)
  const combBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.86, 0.046 * S, 0.036 * S, 0.009 * S, 2, smooth));
  const combBar = markNamedPart(makeMesh('bin_comb_lift_bar', combBarGeo, matLid));
  combBar.position.set(0, L.bodyTopY - L.rimH - 0.018 * S, L.bodyD * 0.5 + 0.020 * S);
  animGroup.add(combBar);
  combBarGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.068 * S, 0.032 * S, 0.005 * S, 1, 2.8));
  for (const [gi, gx] of [-0.32, -0.11, 0.11, 0.32].entries()) {
    const gusset = makeMesh(`bin_comb_gusset_${gi + 1}`, gussetGeo, matTrim);
    gusset.position.set(gx * L.bodyW, L.bodyTopY - L.rimH - 0.052 * S, L.bodyD * 0.5 + 0.014 * S);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // Molded vertical reinforcing ribs on left, right, and rear walls
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.bodyH * 0.66, 0.040 * S, 0.007 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const [ri, rz] of [-0.24, 0.24].entries()) {
      const rib = makeMesh(`bin_side_rib_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, sideRibGeo, matTrim);
      rib.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.bodyBotY + L.bodyH * 0.48, rz * L.bodyD);
      animGroup.add(rib);
    }
  }
  sideRibGeo.dispose();

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.bodyH * 0.64, 0.026 * S, 0.007 * S, 1, 2.8));
  for (const [ri, rx] of [-0.26, 0.0, 0.26].entries()) {
    const rearRib = makeMesh(`bin_rear_rib_${ri + 1}`, rearRibGeo, matTrim);
    rearRib.position.set(rx * L.bodyW, L.bodyBotY + L.bodyH * 0.54, -L.bodyD * 0.5 - 0.006 * S);
    animGroup.add(rearRib);
  }
  rearRibGeo.dispose();

  // Smart fill-level sensor pod + glowing status strip on front + corner reflectors
  const sensorPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.042 * S, 0.026 * S, 0.007 * S, 2, smooth));
  const sensorPod = markNamedPart(makeMesh('bin_sensor_pod', sensorPodGeo, matLid));
  sensorPod.position.set(0, L.bodyTopY - L.rimH - 0.115 * S, L.bodyD * 0.5 + 0.010 * S);
  animGroup.add(sensorPod);
  sensorPodGeo.dispose();

  const sensorLedGeo = makeRoundedBox(0.11 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const sensorLed = markNamedPart(makeMesh('bin_sensor_led', sensorLedGeo, matAccent, false));
  sensorLed.position.set(0, L.bodyTopY - L.rimH - 0.115 * S, L.bodyD * 0.5 + 0.022 * S);
  animGroup.add(sensorLed);
  sensorLedGeo.dispose();

  const reflectorGeo = makeRoundedBox(0.014 * S, 0.064 * S, 0.036 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const refl = makeMesh(`bin_side_reflector_${sx > 0 ? 'l' : 'r'}`, reflectorGeo, matAccent, false);
    refl.position.set(sx * (L.bodyW * 0.5 + 0.007 * S), L.bodyTopY - L.rimH - 0.095 * S, L.bodyD * 0.34);
    animGroup.add(refl);
  }
  reflectorGeo.dispose();

  // --- Front Emblem Decal (256x256 Canvas) ---
  const matBinDecal = makeCanvasDecal('mat_bin_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(22, 28, 36, 0.88)';
    ctx2d.beginPath();
    ctx2d.roundRect(14, 14, w - 28, h - 28, 24);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    // Stylized 3-arrow recycling emblem
    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.42);
    ctx2d.strokeStyle = accentHex;
    ctx2d.fillStyle = accentHex;
    ctx2d.lineWidth = 11;
    ctx2d.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      ctx2d.save();
      ctx2d.rotate((i * Math.PI * 2) / 3);
      ctx2d.beginPath();
      ctx2d.moveTo(-26, -34);
      ctx2d.lineTo(18, -34);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(28, -34);
      ctx2d.lineTo(10, -47);
      ctx2d.lineTo(10, -21);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.restore();
    }
    ctx2d.restore();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.label, w * 0.5, h * 0.80, w - 56);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.08 });

  mountSurfaceDecal('bin_front_emblem', bodyMesh, matBinDecal, [0.28 * S, 0.28 * S], {
    face: '+z',
    offsetUV: [0, -0.04 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // --- Rear Push Handle Assembly (positioned below lidHingeY for full hinge clearance) ---
  const handleBar = markNamedPart(makeStrutBetween(
    'bin_push_handle',
    [-L.bodyW * 0.44, L.handleY, L.handleZ],
    [L.bodyW * 0.44, L.handleY, L.handleZ],
    L.rHandle,
    matLid,
    { embed: 0.008 * S, radialSeg: 12, parent: animGroup }
  ));
  void handleBar;

  const gripSleeveGeo = makeLatheProfile([
    [0, -0.14 * S], [L.rHandle * 1.28, -0.14 * S], [L.rHandle * 1.28, 0.14 * S], [0, 0.14 * S]
  ], 12);
  const gripSleeve = makeMesh('bin_handle_grip', gripSleeveGeo, matRubber);
  gripSleeve.rotation.z = Math.PI * 0.5;
  gripSleeve.position.set(0, L.handleY, L.handleZ);
  animGroup.add(gripSleeve);
  gripSleeveGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `bin_handle_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.bodyW * 0.40, L.handleY, -L.bodyD * 0.5 + 0.01 * S],
      [sx * L.bodyW * 0.40, L.handleY, L.handleZ],
      L.rHandle * 0.92,
      matTrim,
      { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );
  }

  // --- Rear Axle Housing & Articulated Wheels ---
  const axleHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.94, 0.072 * S, 0.088 * S, 0.014 * S, 2, smooth));
  const axleHousing = markNamedPart(makeMesh('bin_axle_housing', axleHousingGeo, matTrim));
  axleHousing.position.set(0, L.axleY, L.axleZ);
  animGroup.add(axleHousing);
  axleHousingGeo.dispose();

  makeStrutBetween(
    'bin_axle_shaft',
    [-L.wheelX, L.axleY, L.axleZ],
    [L.wheelX, L.axleY, L.axleZ],
    L.rAxle,
    matSteel,
    { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
  );

  const halfW = L.wheelW * 0.5;
  const tireGeo = makeLatheProfile([
    [0, -halfW * 0.85],
    [L.rWheel * 0.62, -halfW * 0.85],
    [L.rWheel * 0.88, -halfW],
    [L.rWheel, -halfW * 0.72],
    [L.rWheel, halfW * 0.72],
    [L.rWheel * 0.88, halfW],
    [L.rWheel * 0.62, halfW * 0.85],
    [0, halfW * 0.85]
  ], 18);
  const hubGeo = makeLatheProfile([
    [0, -halfW * 0.92],
    [L.rWheel * 0.58, -halfW * 0.92],
    [L.rWheel * 0.62, -halfW * 0.65],
    [L.rWheel * 0.62, halfW * 0.65],
    [L.rWheel * 0.58, halfW * 0.92],
    [0, halfW * 0.92]
  ], 14);
  const capGeo = makeLatheProfile([
    [0, -halfW * 1.06],
    [L.rWheel * 0.22, -halfW * 1.06],
    [L.rWheel * 0.25, -halfW * 0.82],
    [L.rWheel * 0.25, halfW * 0.82],
    [L.rWheel * 0.22, halfW * 1.06],
    [0, halfW * 1.06]
  ], 12);
  const spokeGeo = makeRoundedBox(0.016 * S, L.rWheel * 0.92, 0.018 * S, 0.004 * S, 1, 2.4);

  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sx * L.wheelX, L.axleY, L.axleZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    const tireMesh = makeMesh(`bin_tire_${tag}`, tireGeo, matRubber);
    tireMesh.rotation.z = Math.PI * 0.5;
    wheelPivot.add(tireMesh);

    const hubMesh = makeMesh(`bin_hub_${tag}`, hubGeo, matLid);
    hubMesh.rotation.z = Math.PI * 0.5;
    wheelPivot.add(hubMesh);

    const capMesh = makeMesh(`bin_hub_cap_${tag}`, capGeo, matSteel);
    capMesh.rotation.z = Math.PI * 0.5;
    wheelPivot.add(capMesh);

    for (let si = 0; si < 3; si++) {
      const spoke = makeMesh(`bin_spoke_${tag}_${si + 1}`, spokeGeo, matSteel);
      spoke.position.x = sx * (halfW * 0.68);
      spoke.rotation.x = (si * Math.PI) / 3;
      wheelPivot.add(spoke);
    }
  }
  tireGeo.dispose(); hubGeo.dispose(); capGeo.dispose(); spokeGeo.dispose();

  // --- Conditional Structure: Interior Tied Trash Bag, Foot Pedal & Fender Guards ---
  if (L.hasTrashBagAndPedal) {
    const bagGeo = makeSmoothBlob(L.bodyW * 0.36, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.8, scaleX: 1.02, scaleY: 0.92, scaleZ: 1.02, seed: 19
    });
    const bagMesh = markNamedPart(makeMesh('bin_trash_bag', bagGeo, matBag));
    bagMesh.position.set(0, L.bodyBotY + L.bodyH * 0.58, 0);
    animGroup.add(bagMesh);
    bagGeo.dispose();

    const knotY = L.bodyBotY + L.bodyH * 0.82;
    const tieRingGeo = new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 14);
    const tieRing = makeMesh('bin_bag_tie', tieRingGeo, matTie);
    tieRing.rotation.x = Math.PI * 0.5;
    tieRing.position.set(0, knotY, 0);
    animGroup.add(tieRing);
    tieRingGeo.dispose();

    const earGeo = makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.4, scaleY: 0.85, scaleZ: 0.65, seed: 31 });
    for (const sx of [-1, 1]) {
      const ear = makeMesh(`bin_bag_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matBag);
      ear.position.set(sx * 0.046 * S, knotY + 0.028 * S, 0);
      ear.rotation.z = -sx * 0.42;
      animGroup.add(ear);
    }
    earGeo.dispose();

    // Articulated front foot pedal
    const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.footH * 0.78, L.bodyD * 0.5 - 0.015 * S], {
      role: 'foot_pedal',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 22] }
    }));
    const pedalArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.088 * S, 0.004 * S, 1, 2.6));
    const pedalArm = makeMesh('bin_pedal_arm', pedalArmGeo, matSteel);
    pedalArm.position.set(0, 0, 0.042 * S);
    pedalPivot.add(pedalArm);
    pedalArmGeo.dispose();

    const pedalPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.056 * S, 0.006 * S, 1, 2.8));
    const pedalPad = markNamedPart(makeMesh('bin_pedal_pad', pedalPadGeo, matRubber));
    pedalPad.position.set(0, 0.006 * S, 0.095 * S);
    pedalPivot.add(pedalPad);
    pedalPadGeo.dispose();

    // Rear wheel arch mudguard shrouds (clear of tire by >= 0.028 * S)
    const fenderPts = [
      [-0.085 * S, 0],
      [-0.062 * S, 0.052 * S],
      [0.0, 0.068 * S],
      [0.062 * S, 0.052 * S],
      [0.085 * S, 0],
      [0.064 * S, -0.012 * S],
      [0.048 * S, 0.032 * S],
      [0.0, 0.046 * S],
      [-0.048 * S, 0.032 * S],
      [-0.064 * S, -0.012 * S]
    ];
    const fenderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fenderPts, L.wheelW + 0.022 * S, 0.005 * S, {
      axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    for (const sx of [-1, 1]) {
      const fender = makeMesh(`bin_wheel_fender_${sx > 0 ? 'l' : 'r'}`, fenderGeo, matLid);
      fender.position.set(sx * L.wheelX, L.axleY + L.rWheel * 0.72, L.axleZ);
      animGroup.add(fender);
    }
    fenderGeo.dispose();
  }

  // --- Articulated Hinged Lid (Zeroed Rest Pose + Hollow Vaulted Shell) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.lidW, L.lidW * 0.96, L.lidSkirtH, L.lidD, L.lidD * 0.96, L.lidArchH, {
    hollow: true, wallThickness: 0.026 * S
  });
  const lidMesh = markNamedPart(makeMesh('bin_lid', lidGeo, matLid));
  lidMesh.position.set(0, L.lidSkirtH * 0.38, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Molded top rain-shedding roof ribs (top-down silhouette detail)
  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.018 * S, L.lidD * 0.76, 0.006 * S, 1, 2.6));
  for (const [ri, rx] of [-0.26, 0.0, 0.26].entries()) {
    const lidRib = makeMesh(`bin_lid_rib_${ri + 1}`, lidRibGeo, matTrim);
    lidRib.position.set(rx * L.lidW, L.lidSkirtH * 0.88 + L.lidArchH * 0.86, L.lidD * 0.5);
    lidOffset.add(lidRib);
  }
  lidRibGeo.dispose();

  // Front lift lip tab & rear hinge knuckles
  const lidLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.48, 0.024 * S, 0.048 * S, 0.008 * S, 2, smooth));
  const lidLip = markNamedPart(makeMesh('bin_lid_front_lip', lidLipGeo, matBody));
  lidLip.position.set(0, 0.008 * S, L.lidD + 0.014 * S);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.036 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`bin_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matSteel);
    knuckle.position.set(sx * L.bodyW * 0.30, 0.004 * S, 0.012 * S);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.bodyBotY + L.bodyH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidSkirtH * 0.88 + L.lidArchH + 0.012 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_waste_bin_body',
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