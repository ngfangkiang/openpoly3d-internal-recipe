// Asset: tactical_ration_box | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'tactical_ration_box',
  name: 'Tactical Ration Box',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['tactical', 'ration', 'box', 'mre', 'survival', 'military', 'crate', 'camping', 'outdoor', 'supply'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside ration box cavity for extra field supplies or pickups',
    slot_1: 'Left interior ration bay slot for MRE pouches or compact kits',
    slot_2: 'Right interior ration bay slot for tins, canteens, or tools',
    top_stack: 'Top center of lid for stacking additional ration boxes or small gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'arctic_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.52,
      max: 0.90,
      step: 0.04
    },
    hasRationPack: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Olive Drab Field Ration',
      values: { colorway: 'olive_drab', accentColor: '', boxWidth: 0.68, hasRationPack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Case',
      values: { colorway: 'arctic_slate', accentColor: '', boxWidth: 0.52, hasRationPack: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Squad Ration Crate',
      values: { colorway: 'olive_drab', accentColor: '#FF9E2C', boxWidth: 0.90, hasRationPack: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Supply Box',
      values: { colorway: 'arctic_slate', accentColor: '#00E5FF', boxWidth: 0.72, hasRationPack: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Desert Tan Wide Case',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', boxWidth: 0.84, hasRationPack: false, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'field_water_canteen',
    'tactical_ammo_crate',
    'portable_camp_stove',
    'emergency_medkit_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'arctic_slate'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.52, 0.90, 0.68);
  const hasRationPack = options.hasRationPack !== undefined ? Boolean(options.hasRationPack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasRationPack, openAmount, nightMode, scale: scaleVal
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
    olive_drab:   { body: '#4C5B42', rubber: '#282C31', metal: '#434B54', brass: '#D4A24C', pouch: '#C7A97E', accent: '#D95B38', led: '#3FB950', stencil: '#E6DFC5' },
    desert_tan:   { body: '#B59B74', rubber: '#332F2B', metal: '#4A4642', brass: '#C9963F', pouch: '#8F7754', accent: '#C94B32', led: '#FF9E2C', stencil: '#2C2824' },
    arctic_slate: { body: '#5A6775', rubber: '#262B33', metal: '#3B4450', brass: '#B8C4D0', pouch: '#9AA8B5', accent: '#2F6FD6', led: '#00E5FF', stencil: '#EEF5FB' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.led);
  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.6, 2.45);
  const weatherMode = roleProfile.weatheringPreset === 'none' ? 'none' : 'subtle';

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.28 * S;
  const baseD = 0.44 * S;
  const footH = 0.024 * S;
  const wallT = 0.036 * S;
  const cavityDepth = baseH * 0.78;
  const lidH = 0.092 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const cavityFloorY = footH + baseH - cavityDepth;
  const latchOffsetX = baseW * 0.29;
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, cavityDepth,
    lidH, lidHingeY, lidHingeZ, innerW, innerD, cavityFloorY, latchOffsetX
  });

  const matBody = makeMat('mat_box_body', 'primary_surface', {
    color: pal.body, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', weathering: weatherMode
  });
  const matRubber = makeMat('mat_box_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: weatherMode
  });
  const matMetal = makeMat('mat_box_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, weathering: weatherMode
  });
  const matBrass = makeMat('mat_box_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matFoam = makeMat('mat_box_foam', 'cloth_accent', {
    color: '#31363D', roughness: 0.88, metalness: 0.0
  });
  const matPouch = makeMat('mat_ration_pouch', 'cloth_accent', {
    color: pal.pouch, roughness: 0.54, metalness: 0.06,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matTin = makeMat('mat_ration_tin', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_ration_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.46, metalness: 0.04
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_box_body) matByName.mat_box_body.color.set(p.body);
    if (matByName.mat_box_rubber) matByName.mat_box_rubber.color.set(p.rubber);
    if (matByName.mat_box_metal) matByName.mat_box_metal.color.set(p.metal);
    if (matByName.mat_box_brass) matByName.mat_box_brass.color.set(p.brass);
    if (matByName.mat_ration_pouch) matByName.mat_ration_pouch.color.set(p.pouch);
    if (matByName.mat_ration_accent) matByName.mat_ration_accent.color.set(p.accent);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(gHex);
      setDayEmissive(matByName.mat_status_led, gHex, 0.20);
      setNightEmissive(matByName.mat_status_led, gHex, 1.45);
    }
  });

  // Primary hollow case base
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('ration_box_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Waterproof rubber perimeter gasket lip at upper rim
  const gasketGeo = makeRecessedPanel(
    L.baseW + 0.010 * S, 0.014 * S, L.baseD + 0.010 * S,
    L.wallT * 0.68, 0.014 * S, 0.004 * S,
    { upAxis: '+y', omitBack: true }
  );
  const gasketMesh = markNamedPart(makeMesh('ration_box_gasket', gasketGeo, matRubber));
  gasketMesh.position.set(0, L.lidHingeY - 0.005 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // Rubber feet, corner bumper armor, and domed rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH + 0.006 * S, 0.095 * S, 0.010 * S, 2, smoothVal));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH - 0.018 * S, 0.056 * S, 0.012 * S, 2, smoothVal));
  const rRivet = 0.009 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`ration_foot_${sTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.058 * S), (L.footH + 0.006 * S) * 0.5, sz * (L.baseD * 0.5 - 0.058 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`ration_bumper_${sTag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`ration_rivet_${sTag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.80, sz * (L.baseD * 0.5 + 0.012 * S));
      animGroup.add(rivet);
    }

    // Side structural reinforcing ribs
    const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.baseH * 0.68, 0.036 * S, 0.006 * S, 1, smoothVal));
    for (const [rIdx, rz] of [[-L.baseD * 0.22], [L.baseD * 0.22]].entries()) {
      const sideRib = makeMesh(`ration_side_rib_${sx > 0 ? 'l' : 'r'}_${rIdx + 1}`, sideRibGeo, matBody);
      sideRib.position.set(sx * (L.baseW * 0.5 + 0.003 * S), L.footH + L.baseH * 0.48, rz[0]);
      animGroup.add(sideRib);
    }
    sideRibGeo.dispose();

    // Side tie-down D-ring handles
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.044 * S, 0.095 * S, 0.005 * S, 1, smoothVal));
    const plate = makeMesh(`ration_side_plate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matMetal);
    plate.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(plate);
    plateGeo.dispose();

    const sideLoopGeo = makeTaperedTube([
      [0, 0.014 * S, -0.034 * S],
      [sx * 0.022 * S, -0.012 * S, -0.030 * S],
      [sx * 0.026 * S, -0.024 * S, 0],
      [sx * 0.022 * S, -0.012 * S, 0.030 * S],
      [0, 0.014 * S, 0.034 * S]
    ], 0.008 * S, 14, 8);
    const sideHandle = makeMesh(`ration_side_handle_${sx > 0 ? 'l' : 'r'}`, sideLoopGeo, matMetal);
    sideHandle.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(sideHandle);
    sideLoopGeo.dispose();
  }
  footGeo.dispose(); bumperGeo.dispose(); rivetGeo.dispose();

  // Rear structural ribs & dual steel hinge knuckles (back_34 detail)
  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.baseH * 0.72, 0.016 * S, 0.006 * S, 1, smoothVal));
  const rHinge = 0.015 * S;
  const hingeGeo = makeLatheProfile([
    [0, -0.045 * S], [rHinge, -0.045 * S], [rHinge, 0.045 * S], [0, 0.045 * S]
  ], 12);
  hingeGeo.rotateZ(-Math.PI * 0.5);

  for (const [hIdx, hx] of [-L.latchOffsetX, L.latchOffsetX].entries()) {
    const tag = hIdx === 0 ? 'r' : 'l';
    const rearRib = makeMesh(`ration_rear_rib_${tag}`, rearRibGeo, matBody);
    rearRib.position.set(hx, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.003 * S);
    animGroup.add(rearRib);

    const hinge = markNamedPart(makeMesh(`ration_hinge_${tag}`, hingeGeo, matMetal));
    hinge.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(hinge);
  }
  rearRibGeo.dispose(); hingeGeo.dispose();

  // Front lower latch catch plates
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.072 * S, 0.022 * S, 0.007 * S, 2, smoothVal));
  const catchPinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.016 * S, 0.028 * S, 0.005 * S, 1, smoothVal));
  for (const [cIdx, cx] of [-L.latchOffsetX, L.latchOffsetX].entries()) {
    const tag = cIdx === 0 ? 'r' : 'l';
    const catchPlate = markNamedPart(makeMesh(`ration_latch_catch_${tag}`, catchGeo, matMetal));
    catchPlate.position.set(cx, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.009 * S);
    animGroup.add(catchPlate);

    const pin = makeMesh(`ration_latch_pin_${tag}`, catchPinGeo, matBrass);
    pin.position.set(cx, L.lidHingeY - 0.032 * S, L.baseD * 0.5 + 0.014 * S);
    animGroup.add(pin);
  }
  catchGeo.dispose(); catchPinGeo.dispose();

  // Front carry handle (lower center)
  const hMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.032 * S, 0.026 * S, 0.005 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    const hMount = makeMesh(`ration_front_handle_mount_${sx > 0 ? 'l' : 'r'}`, hMountGeo, matMetal);
    hMount.position.set(sx * 0.085 * S, L.footH + L.baseH * 0.25, L.baseD * 0.5 + 0.008 * S);
    animGroup.add(hMount);
  }
  hMountGeo.dispose();

  const frontHandleGeo = makeTaperedTube([
    [-0.085 * S, 0, 0],
    [-0.082 * S, -0.006 * S, 0.034 * S],
    [0, -0.010 * S, 0.040 * S],
    [0.082 * S, -0.006 * S, 0.034 * S],
    [0.085 * S, 0, 0]
  ], [0.009 * S, 0.011 * S, 0.014 * S, 0.011 * S, 0.009 * S], 18, 10);
  const frontHandle = markNamedPart(makeMesh('ration_front_handle', frontHandleGeo, matRubber));
  frontHandle.position.set(0, L.footH + L.baseH * 0.25, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(frontHandle);
  frontHandleGeo.dispose();

  // Pressure equalization valve (front left-of-center)
  const rValve = 0.018 * S;
  const valveGeo = makeLatheProfile([
    [0, 0], [rValve, 0], [rValve, 0.010 * S],
    [rValve * 0.72, 0.012 * S], [rValve * 0.72, 0.020 * S], [0, 0.020 * S]
  ], 14);
  valveGeo.rotateX(Math.PI * 0.5);
  const valveMesh = markNamedPart(makeMesh('ration_pressure_valve', valveGeo, matBrass));
  valveMesh.position.set(-L.baseW * 0.14, L.footH + L.baseH * 0.25, L.baseD * 0.5 - 0.002 * S);
  animGroup.add(valveMesh);
  valveGeo.dispose();

  // Localized tactical status beacon LED (front right-of-center, high-contrast affordance)
  const beaconHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.018 * S, 0.006 * S, 1, smoothVal));
  const beaconHousing = markNamedPart(makeMesh('ration_beacon_housing', beaconHousingGeo, matMetal));
  beaconHousing.position.set(L.baseW * 0.15, L.footH + L.baseH * 0.25, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(beaconHousing);
  beaconHousingGeo.dispose();

  const ledLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const ledLens = markNamedPart(makeMesh('ration_status_led', ledLensGeo, matLed, false));
  ledLens.scale.set(1.3, 0.75, 0.65);
  ledLens.position.set(L.baseW * 0.15, L.footH + L.baseH * 0.25, L.baseD * 0.5 + 0.015 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // Front military stencil decal (upper center panel, unobstructed)
  const matFrontStencil = makeCanvasDecal('mat_ration_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = pal.accent;
    ctx2d.fillRect(24, 24, 28, h - 48);
    ctx2d.fillStyle = pal.stencil;
    ctx2d.font = 'bold 76px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MRE-04', 72, h * 0.38, w - 104);
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('TACTICAL RATION // 6.5KG', 72, h * 0.72, w - 104);
  }, { width: 512, height: 224, roughness: 0.58, metalness: 0.04 });

  mountSurfaceDecal('ration_front_stencil', baseMesh, matFrontStencil, [L.baseW * 0.34, L.baseH * 0.36], {
    face: '+z',
    offsetUV: [0, 0.038 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Interior EVA foam liner & divider
  const foamFloorGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.018 * S, L.innerD - 0.008 * S, 0.004 * S, 1, smoothVal);
  const foamFloor = makeMesh('ration_foam_liner', foamFloorGeo, matFoam);
  foamFloor.position.set(0, L.cavityFloorY + 0.009 * S, 0);
  animGroup.add(foamFloor);
  foamFloorGeo.dispose();

  const foamDivGeo = makeRoundedBox(0.020 * S, L.cavityDepth * 0.76, L.innerD - 0.010 * S, 0.004 * S, 1, smoothVal);
  const foamDiv = markNamedPart(makeMesh('ration_foam_divider', foamDivGeo, matFoam));
  foamDiv.position.set(0, L.cavityFloorY + L.cavityDepth * 0.38, 0);
  animGroup.add(foamDiv);
  foamDivGeo.dispose();

  // Interior tactical rations (MRE pouches, ration tins & field canteen)
  if (hasRationPack) {
    const bayW = L.innerW * 0.5 - 0.022 * S;
    const pouchW = bayW * 0.84;
    const pouchH = 0.044 * S;
    const pouchD = L.innerD * 0.78;
    const pouchGeo = makeRoundedBox(pouchW, pouchH, pouchD, 0.012 * S, 2, 2.2);
    const crimpGeo = makeRoundedBox(pouchW * 0.96, 0.008 * S, 0.020 * S, 0.003 * S, 1, 2.4);

    for (let i = 0; i < 3; i++) {
      const py = L.cavityFloorY + 0.018 * S + pouchH * 0.5 + i * (pouchH + 0.004 * S);
      const tiltY = (rand() - 0.5) * 0.06;
      const pouch = markNamedPart(makeMesh(`ration_mre_pouch_${i + 1}`, pouchGeo, i === 2 ? matAccent : matPouch));
      pouch.position.set(-L.innerW * 0.25 - 0.004 * S, py, (rand() - 0.5) * 0.012 * S);
      pouch.rotation.y = tiltY;
      animGroup.add(pouch);

      const crimp = makeMesh(`ration_mre_crimp_${i + 1}`, crimpGeo, matPouch);
      crimp.position.set(-L.innerW * 0.25 - 0.004 * S, py, pouchD * 0.5 + 0.004 * S);
      crimp.rotation.y = tiltY;
      animGroup.add(crimp);
    }
    pouchGeo.dispose(); crimpGeo.dispose();

    // Right-rear stacked ration tins
    const rTin = Math.min(bayW * 0.38, L.innerD * 0.21);
    const tinH = 0.068 * S;
    const tinGeo = makeLatheProfile([
      [0, 0], [rTin * 0.94, 0], [rTin, 0.006 * S],
      [rTin, tinH - 0.006 * S], [rTin * 1.04, tinH - 0.003 * S],
      [rTin * 0.92, tinH], [0, tinH]
    ], 16);
    for (let t = 0; t < 2; t++) {
      const tin = markNamedPart(makeMesh(`ration_tin_${t + 1}`, tinGeo, matTin));
      tin.position.set(L.innerW * 0.25 + 0.004 * S, L.cavityFloorY + 0.018 * S + t * tinH, -L.innerD * 0.22);
      animGroup.add(tin);
    }
    tinGeo.dispose();

    // Right-front field water canteen
    const rCanteen = Math.min(bayW * 0.36, L.innerD * 0.18);
    const canteenH = 0.145 * S;
    const canteenGeo = makeLatheProfile([
      [0, 0], [rCanteen * 0.92, 0], [rCanteen, 0.014 * S],
      [rCanteen, canteenH * 0.78], [rCanteen * 0.52, canteenH * 0.92],
      [rCanteen * 0.42, canteenH], [0, canteenH]
    ], 16);
    const canteen = markNamedPart(makeMesh('ration_canteen', canteenGeo, matBody));
    canteen.scale.set(1.12, 1.0, 0.82);
    canteen.position.set(L.innerW * 0.25 + 0.004 * S, L.cavityFloorY + 0.018 * S, L.innerD * 0.22);
    animGroup.add(canteen);
    canteenGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [rCanteen * 0.46, 0], [rCanteen * 0.48, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const cap = makeMesh('ration_canteen_cap', capGeo, matAccent);
    cap.position.set(L.innerW * 0.25 + 0.004 * S, L.cavityFloorY + 0.018 * S + canteenH - 0.003 * S, L.innerD * 0.22);
    animGroup.add(cap);
    capGeo.dispose();
  }

  // Zeroed lid pivot & preview open offset
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  // Hollow downward-opening lid shell
  const lidGeo = makeRecessedPanel(
    L.baseW + 0.006 * S, L.lidH, L.baseD + 0.006 * S,
    L.wallT * 0.82, L.lidH * 0.68, 0.014 * S,
    { upAxis: '-y' }
  );
  const lidMesh = markNamedPart(makeMesh('ration_box_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top-down stacking ribs & corner pads (leaving center clear for top stencil decal)
  const topRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, L.baseD * 0.78, 0.006 * S, 1, smoothVal));
  const topPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, 0.068 * S, 0.008 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    const topRib = makeMesh(`ration_lid_rib_${sx > 0 ? 'l' : 'r'}`, topRibGeo, matBody);
    topRib.position.set(sx * L.baseW * 0.34, L.lidH + 0.004 * S, L.baseD * 0.5);
    lidOffset.add(topRib);

    for (const sz of [-1, 1]) {
      const pad = makeMesh(`ration_lid_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, topPadGeo, matRubber);
      pad.position.set(sx * (L.baseW * 0.5 - 0.048 * S), L.lidH + 0.003 * S, L.baseD * 0.5 + sz * (L.baseD * 0.5 - 0.048 * S));
      lidOffset.add(pad);
    }
  }
  topRibGeo.dispose(); topPadGeo.dispose();

  // Articulated upper latch clasps mounted on lid front edge
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.062 * S, 0.022 * S, 0.006 * S, 2, smoothVal));
  for (const [lIdx, lx] of [-L.latchOffsetX, L.latchOffsetX].entries()) {
    const tag = lIdx === 0 ? 'r' : 'l';
    const clasp = markNamedPart(makeMesh(`ration_lid_clasp_${tag}`, claspGeo, matMetal));
    clasp.position.set(lx, 0.014 * S, L.baseD + 0.012 * S);
    lidOffset.add(clasp);
  }
  claspGeo.dispose();

  // Top-down stencil decal on center lid deck
  const matTopStencil = makeCanvasDecal('mat_ration_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = pal.accent;
    ctx2d.fillRect(w * 0.5 - 32, 34, 64, 16);
    ctx2d.fillRect(w * 0.5 - 8, 10, 16, 64);
    ctx2d.fillStyle = pal.stencil;
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIELD RATIONS', w * 0.5, h * 0.56, w - 64);
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('TYPE-C // WATERPROOF', w * 0.5, h * 0.80, w - 64);
  }, { width: 512, height: 256, roughness: 0.58, metalness: 0.04 });

  mountSurfaceDecal('ration_top_stencil', lidMesh, matTopStencil, [L.baseW * 0.44, L.baseD * 0.50], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Strongly-bound sockets
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.25, L.cavityFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.25, L.cavityFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.012 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  // Analytical colliders
  addAutoCollider(animGroup, {
    name: 'col_ration_box_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_ration_box_lid',
    type: 'box',
    parentNode: lidOffset,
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