// Asset: prison_steel_sink | Pack: interior | OpenPoly3D V1.0 Recipe
// Institutional stainless steel prison cell lavatory sink with recessed basin,
// hinged front plumbing service door, exposed P-trap, and optional steel mirror shelf.

export const meta = {
  id: 'prison_steel_sink',
  name: 'Prison Steel Sink',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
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
  affordances: ['public_fixture', 'openable_service_hatch', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['prison', 'cell', 'sink', 'steel', 'industrial', 'fixture', 'interior', 'plumbing'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Front-center stainless basin deck for soap, rags, or small cell props',
    interior_socket: 'Recessed under-sink plumbing cavity for stashing hidden contraband items',
    cup_slot: 'Left rim ledge for a steel drinking cup or toothbrush holder'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'weathered_cellblock', 'oxidized_brass_facility']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sinkWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.48,
      max: 0.72,
      step: 0.04
    },
    hasMirrorShelf: {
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
      label: 'Standard Cell Steel Sink',
      values: { colorway: 'brushed_steel', accentColor: '', sinkWidth: 0.58, hasMirrorShelf: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Lavatory',
      values: { colorway: 'brushed_steel', accentColor: '', sinkWidth: 0.48, hasMirrorShelf: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Open Maintenance Unit',
      values: { colorway: 'weathered_cellblock', accentColor: '', sinkWidth: 0.72, hasMirrorShelf: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Lockdown Night Inspection',
      values: { colorway: 'weathered_cellblock', accentColor: '#FF9E2C', sinkWidth: 0.60, hasMirrorShelf: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Old Wing Brass-Trim Basin',
      values: { colorway: 'oxidized_brass_facility', accentColor: '#00E5FF', sinkWidth: 0.64, hasMirrorShelf: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'prison_steel_toilet',
    'prison_bunk_bed',
    'cell_metal_locker',
    'wall_security_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'weathered_cellblock', 'oxidized_brass_facility'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sinkWidth = clamp(options.sinkWidth, 0.48, 0.72, 0.58);
  const hasMirrorShelf = options.hasMirrorShelf !== undefined ? Boolean(options.hasMirrorShelf) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, sinkWidth, hasMirrorShelf, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    brushed_steel:           { steel: '#B4C0CC', frame: '#444C56', hardware: '#D2DCE6', copper: '#B8734A', rubber: '#2B3038', soap: '#E6DEC8', led: '#00E5FF' },
    weathered_cellblock:     { steel: '#8E99A3', frame: '#363C44', hardware: '#AAB5C0', copper: '#8E5C3E', rubber: '#24282E', soap: '#D4CCB6', led: '#FF9E2C' },
    oxidized_brass_facility: { steel: '#9AA39B', frame: '#3B423D', hardware: '#C8A45D', copper: '#A86B43', rubber: '#262B28', soap: '#DDD5BE', led: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.5);

  const sinkW = sinkWidth * S;
  const sinkD = 0.46 * S;
  const sinkH = 0.82 * S;
  const gasketH = 0.020 * S;
  const plinthH = 0.056 * S;
  const basinH = 0.19 * S;
  const pedH = sinkH - gasketH - plinthH - basinH;
  const pedW = sinkW * 0.72;
  const pedD = sinkD * 0.76;
  const pedCenterY = gasketH + plinthH + pedH * 0.5;
  const pedTopY = gasketH + plinthH + pedH;
  const pedZ = -0.03 * S;
  const bayBorder = 0.046 * S;
  const bayW = pedW - bayBorder * 2;
  const bayH = pedH - bayBorder * 2;
  const splashH = 0.17 * S;
  const splashD = 0.055 * S;
  const mirrorW = sinkW * 0.84;
  const mirrorH = 0.46 * S;
  const mirrorY = sinkH + splashH + 0.34 * S;

  const L = strictLayout({
    S, sinkW, sinkD, sinkH, gasketH, plinthH, basinH,
    pedH, pedW, pedD, pedCenterY, pedTopY, pedZ,
    bayBorder, bayW, bayH, splashH, splashD,
    mirrorW, mirrorH, mirrorY,
    rPipe: 0.017 * S,
    rValve: 0.022 * S,
    rBolt: 0.010 * S
  });

  const matSteel = makeMat('mat_sink_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matFrame = makeMat('mat_sink_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.66, metalness: 0.32, hdrMetalness: 0.64, microKind: 'panel_lines'
  });
  const matHardware = makeMat('mat_sink_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCopper = makeMat('mat_sink_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_sink_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMirror = makeMat('mat_sink_mirror', 'glass_clear', {
    color: '#D8E6F0', roughness: 0.09, metalness: 0.45, hdrMetalness: 0.95, clearcoat: 0.75, clearcoatRoughness: 0.08
  });
  const matSoap = makeMat('mat_sink_soap', 'cloth_accent', {
    color: pal.soap, roughness: 0.80, metalness: 0.02
  });
  const matLed = makeMat('mat_sink_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_sink_steel) matByName.mat_sink_steel.color.set(p.steel);
    if (matByName.mat_sink_frame) matByName.mat_sink_frame.color.set(p.frame);
    if (matByName.mat_sink_hardware) matByName.mat_sink_hardware.color.set(p.hardware);
    if (matByName.mat_sink_copper) matByName.mat_sink_copper.color.set(p.copper);
    if (matByName.mat_sink_rubber) matByName.mat_sink_rubber.color.set(p.rubber);
    if (matByName.mat_sink_soap) matByName.mat_sink_soap.color.set(p.soap);
    if (matByName.mat_sink_led) {
      matByName.mat_sink_led.color.set(lHex);
      setDayEmissive(matByName.mat_sink_led, lHex, 0.22);
      setNightEmissive(matByName.mat_sink_led, lHex, 1.45);
    }
  });

  // 1. Floor Gasket & Heavy Bolted Plinth
  const gasketMesh = markNamedPart(makeMesh('sink_floor_gasket', makeRoundedBox(L.pedW + 0.055 * S, L.gasketH, L.pedD + 0.055 * S, 0.008 * S, 2, smooth), matRubber));
  gasketMesh.position.set(0, L.gasketH * 0.5, L.pedZ);
  animGroup.add(gasketMesh);

  const plinthMesh = markNamedPart(makeMesh('sink_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.032 * S, L.plinthH, L.pedD + 0.032 * S, 0.012 * S, 2, smooth)), matFrame));
  plinthMesh.position.set(0, L.gasketH + L.plinthH * 0.5, L.pedZ);
  animGroup.add(plinthMesh);

  const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.010 * S], [L.rBolt * 0.7, 0.015 * S], [0, 0.015 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
      bolt.position.set(sx * (L.pedW * 0.5 - 0.012 * S), L.gasketH + L.plinthH - 0.002 * S, L.pedZ + sz * (L.pedD * 0.5 - 0.012 * S));
      animGroup.add(bolt);
    }
  }

  // 2. Pedestal Body with Recessed Plumbing Bay (hollow +Z cavity)
  const pedGeo = makeRecessedPanel(L.pedW, L.pedH, L.pedD, L.bayBorder, L.pedD * 0.68, 0.014 * S, { upAxis: '+z' });
  const pedMesh = markNamedPart(makeMesh('sink_pedestal', pedGeo, matSteel));
  pedMesh.position.set(0, L.pedCenterY, L.pedZ);
  pedMesh.userData.aoOccluder = false;
  animGroup.add(pedMesh);
  pedGeo.dispose();

  // Internal P-Trap & Shutoff Valve inside recessed bay
  const tailYTop = L.pedTopY + 0.02 * S;
  const trapMidY = L.pedCenterY - 0.03 * S;
  const pTrapPts = [
    [0, tailYTop, L.pedZ + 0.02 * S],
    [0, trapMidY + 0.05 * S, L.pedZ + 0.02 * S],
    [0, trapMidY - 0.06 * S, L.pedZ + 0.02 * S],
    [0, trapMidY - 0.09 * S, L.pedZ - 0.03 * S],
    [0, trapMidY - 0.04 * S, L.pedZ - 0.08 * S],
    [0, trapMidY + 0.01 * S, L.pedZ - 0.12 * S]
  ];
  const pTrapGeo = makeTaperedTube(pTrapPts, L.rPipe, 16, 10, { capEnds: true });
  const pTrapMesh = markNamedPart(makeMesh('sink_plumbing_ptrap', pTrapGeo, matCopper));
  animGroup.add(pTrapMesh);
  pTrapGeo.dispose();

  const trapNutGeo = makeLatheProfile([[0, 0], [L.rPipe * 1.45, 0], [L.rPipe * 1.45, 0.024 * S], [0, 0.024 * S]], 6);
  const trapNut = makeMesh('sink_ptrap_union_nut', trapNutGeo, matHardware);
  trapNut.position.set(0, trapMidY + 0.04 * S, L.pedZ + 0.02 * S);
  animGroup.add(trapNut);
  trapNutGeo.dispose();

  const valveX = -L.bayW * 0.28;
  const valveY = L.pedCenterY + 0.04 * S;
  const valveZ = L.pedZ - L.pedD * 0.14;
  makeStrutBetween('sink_shutoff_supply', [valveX, L.gasketH + L.plinthH + 0.01 * S, valveZ], [valveX, L.pedTopY + 0.02 * S, valveZ], L.rPipe * 0.58, matCopper, { parent: animGroup, embed: 0.012 * S });
  makeStrutBetween('sink_shutoff_stem', [valveX, valveY, valveZ], [valveX, valveY, valveZ + 0.052 * S], L.rPipe * 0.42, matHardware, { parent: animGroup, embed: 0.008 * S });
  const wheelGeo = new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 12);
  const shutoffWheel = makeMesh('sink_shutoff_wheel', wheelGeo, matFrame);
  shutoffWheel.position.set(valveX, valveY, valveZ + 0.054 * S);
  animGroup.add(shutoffWheel);
  wheelGeo.dispose();

  // 3. Hinged Front Service Access Door (Zeroed Rest Pose, swings outward +Z via -Y)
  const doorHingeX = -L.bayW * 0.5 + 0.006 * S;
  const doorFrontZ = L.pedZ + L.pedD * 0.5 + 0.006 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, L.pedCenterY, doorFrontZ], {
    role: 'service_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.55, 0] });

  const doorW = L.bayW + 0.024 * S;
  const doorH = L.bayH + 0.024 * S;
  const doorThick = 0.022 * S;
  const doorPanel = markNamedPart(makeMesh('sink_service_door', bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorThick, 0.008 * S, 2, smooth)), matSteel));
  doorPanel.position.set(doorW * 0.5 - 0.012 * S, 0, doorThick * 0.5);
  doorOff.add(doorPanel);

  // Tamper-proof cam lock & louvers on service door
  const camGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.012 * S], [0.010 * S, 0.016 * S], [0, 0.016 * S]], 8);
  const camLock = makeMesh('sink_door_cam_lock', camGeo, matHardware);
  camLock.rotation.x = Math.PI * 0.5;
  camLock.position.set(doorW - 0.052 * S, 0.02 * S, doorThick + 0.002 * S);
  doorOff.add(camLock);
  camGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW * 0.56, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  for (let li = 0; li < 3; li++) {
    const louver = makeMesh(`sink_door_louver_${li + 1}`, louverGeo, matFrame);
    louver.position.set(doorW * 0.48 - 0.012 * S, -doorH * 0.22 + li * 0.032 * S, doorThick + 0.005 * S);
    louver.rotation.x = 0.22;
    doorOff.add(louver);
  }
  louverGeo.dispose();

  // Twin external barrel hinges on left edge
  const hingePinGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.048 * S], [0, 0.048 * S]], 8);
  for (const [hi, hy] of [[1, -doorH * 0.30], [2, doorH * 0.30]]) {
    const hPin = makeMesh(`sink_door_hinge_${hi}`, hingePinGeo, matHardware);
    hPin.position.set(-0.004 * S, hy - 0.024 * S, 0.008 * S);
    doorOff.add(hPin);
  }
  hingePinGeo.dispose();

  // 4. Recessed Stainless Basin Deck (+Y cavity) & Side Gusset Brackets
  const basinGeo = makeRecessedPanel(L.sinkW, L.basinH, L.sinkD, 0.056 * S, L.basinH * 0.72, 0.016 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('sink_basin_deck', basinGeo, matSteel));
  basinMesh.position.set(0, L.sinkH - L.basinH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const gussetShape = [
    [-L.pedD * 0.36, 0],
    [L.sinkD * 0.42, 0],
    [L.pedD * 0.34, -0.11 * S],
    [-L.pedD * 0.36, -0.11 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetShape, 0.026 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S }));
  for (const sgn of [-1, 1]) {
    const gusset = makeMesh(`sink_gusset_${sgn > 0 ? 'l' : 'r'}`, gussetGeo, matFrame);
    gusset.position.set(sgn * (L.pedW * 0.5 + 0.010 * S), L.pedTopY + 0.010 * S, 0);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // Drain strainer & overflow inside basin cavity
  const basinFloorY = L.sinkH - L.basinH * 0.72;
  const drainGeo = makeLatheProfile([[0, 0], [0.040 * S, 0], [0.044 * S, 0.010 * S], [0.026 * S, 0.012 * S], [0.024 * S, 0.004 * S], [0, 0.004 * S]], 14);
  const drainMesh = makeMesh('sink_drain_strainer', drainGeo, matHardware);
  drainMesh.position.set(0, basinFloorY - 0.002 * S, -0.02 * S);
  animGroup.add(drainMesh);
  drainGeo.dispose();

  const drainHoleMesh = makeMesh('sink_drain_aperture', new THREE.CylinderGeometry(0.023 * S, 0.023 * S, 0.008 * S, 10), matRubber);
  drainHoleMesh.position.set(0, basinFloorY + 0.002 * S, -0.02 * S);
  animGroup.add(drainHoleMesh);

  const overflowBezel = makeMesh('sink_overflow_slot', makeRoundedBox(0.056 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.5), matFrame);
  overflowBezel.position.set(0, L.sinkH - 0.046 * S, L.sinkD * 0.5 - 0.056 * S);
  animGroup.add(overflowBezel);

  // Institutional Asset Plate Decal on Front Basin Apron
  const matStencilDecal = makeCanvasDecal('mat_sink_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8D2DC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EEF5';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT B-04', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SECURITY FIXTURE', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 112, roughness: 0.38, metalness: 0.25 });
  mountSurfaceDecal('sink_front_id_plate', basinMesh, matStencilDecal, [0.18 * S, 0.075 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Anti-Ligature Backsplash, Gooseneck Spout, Push-Button Valves & Status LED
  const splashZ = -L.sinkD * 0.5 + L.splashD * 0.5 + 0.004 * S;
  const splashMesh = markNamedPart(makeMesh('sink_backsplash', bakeConvexEdgeHighlight(makeRoundedBox(L.sinkW, L.splashH, L.splashD, 0.014 * S, 2, smooth)), matSteel));
  splashMesh.position.set(0, L.sinkH + L.splashH * 0.5 - 0.015 * S, splashZ);
  animGroup.add(splashMesh);

  const faucetZ = -L.sinkD * 0.5 + 0.078 * S;
  const collarGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.025 * S, 0.022 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]], 12);
  const faucetCollar = makeMesh('sink_faucet_collar', collarGeo, matHardware);
  faucetCollar.position.set(0, L.sinkH - 0.004 * S, faucetZ);
  animGroup.add(faucetCollar);
  collarGeo.dispose();

  const spoutPts = [
    [0, L.sinkH + 0.018 * S, faucetZ],
    [0, L.sinkH + 0.125 * S, faucetZ + 0.008 * S],
    [0, L.sinkH + 0.165 * S, faucetZ + 0.055 * S],
    [0, L.sinkH + 0.145 * S, faucetZ + 0.112 * S],
    [0, L.sinkH + 0.105 * S, faucetZ + 0.124 * S]
  ];
  const spoutGeo = makeTaperedTube(spoutPts, [0.014 * S, 0.013 * S, 0.012 * S, 0.011 * S, 0.012 * S], 16, 10, { capEnds: true });
  const spoutMesh = markNamedPart(makeMesh('sink_faucet_spout', spoutGeo, matHardware));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const aeratorGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.016 * S, 0.020 * S], [0, 0.020 * S]], 10);
  const aeratorMesh = makeMesh('sink_faucet_aerator', aeratorGeo, matFrame);
  aeratorMesh.position.set(0, L.sinkH + 0.088 * S, faucetZ + 0.124 * S);
  animGroup.add(aeratorMesh);
  aeratorGeo.dispose();

  const valveBaseGeo = makeLatheProfile([[0, 0], [L.rValve, 0], [L.rValve * 0.94, 0.016 * S], [0, 0.016 * S]], 12);
  const valveBtnGeo = makeLatheProfile([[0, 0], [L.rValve * 0.68, 0], [L.rValve * 0.65, 0.014 * S], [0.008 * S, 0.018 * S], [0, 0.018 * S]], 12);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'cold' : 'hot';
    const vx = sgn * (L.sinkW * 0.24);
    const vBase = makeMesh(`sink_valve_base_${tag}`, valveBaseGeo, matFrame);
    vBase.position.set(vx, L.sinkH - 0.002 * S, faucetZ + 0.010 * S);
    const vBtn = markNamedPart(makeMesh(`sink_valve_btn_${tag}`, valveBtnGeo, matHardware));
    vBtn.position.set(vx, L.sinkH + 0.014 * S, faucetZ + 0.010 * S);
    animGroup.add(vBase, vBtn);
  }
  valveBaseGeo.dispose();
  valveBtnGeo.dispose();

  const ledBezel = makeMesh('sink_status_led_bezel', makeRoundedBox(0.056 * S, 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.6), matFrame);
  ledBezel.position.set(L.sinkW * 0.34, L.sinkH + L.splashH * 0.52, splashZ + L.splashD * 0.5 + 0.004 * S);
  const ledLens = makeMesh('sink_status_led_lens', makeRoundedBox(0.038 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4), matLed, false);
  ledLens.position.set(L.sinkW * 0.34, L.sinkH + L.splashH * 0.52, splashZ + L.splashD * 0.5 + 0.012 * S);
  animGroup.add(ledBezel, ledLens);

  // 6. Optional Security Steel Mirror & Welded Utility Shelf
  if (hasMirrorShelf) {
    const railZ = splashZ - 0.006 * S;
    for (const sgn of [-1, 1]) {
      const rx = sgn * (L.mirrorW * 0.38);
      makeStrutBetween(`sink_mirror_rail_${sgn > 0 ? 'l' : 'r'}`, [rx, L.sinkH + L.splashH - 0.04 * S, railZ], [rx, L.mirrorY - L.mirrorH * 0.35, railZ], 0.016 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
    }

    const mirrorFrameGeo = makeRecessedPanel(L.mirrorW, L.mirrorH, 0.036 * S, 0.032 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' });
    const mirrorFrame = markNamedPart(makeMesh('sink_mirror_frame', mirrorFrameGeo, matSteel));
    mirrorFrame.position.set(0, L.mirrorY, splashZ);
    animGroup.add(mirrorFrame);
    mirrorFrameGeo.dispose();

    const mirrorPlate = markNamedPart(makeMesh('sink_mirror_plate', makeRoundedBox(L.mirrorW - 0.068 * S, L.mirrorH - 0.068 * S, 0.010 * S, 0.003 * S, 1, 2.5), matMirror));
    mirrorPlate.position.set(0, L.mirrorY, splashZ + 0.006 * S);
    animGroup.add(mirrorPlate);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const mBolt = makeMesh(`mirror_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 't' : 'b'}`, boltGeo, matHardware);
        mBolt.rotation.x = Math.PI * 0.5;
        mBolt.position.set(sx * (L.mirrorW * 0.5 - 0.018 * S), L.mirrorY + sz * (L.mirrorH * 0.5 - 0.018 * S), splashZ + 0.018 * S);
        animGroup.add(mBolt);
      }
    }

    const shelfY = L.mirrorY - L.mirrorH * 0.5 - 0.032 * S;
    const shelfD = 0.11 * S;
    const shelfMesh = markNamedPart(makeMesh('sink_utility_shelf', bakeConvexEdgeHighlight(makeRoundedBox(L.mirrorW, 0.022 * S, shelfD, 0.006 * S, 2, smooth)), matSteel));
    shelfMesh.position.set(0, shelfY, splashZ + shelfD * 0.5 - 0.010 * S);
    animGroup.add(shelfMesh);

    const shelfLip = makeMesh('sink_shelf_lip', makeRoundedBox(L.mirrorW - 0.012 * S, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.6), matFrame);
    shelfLip.position.set(0, shelfY + 0.014 * S, splashZ + shelfD - 0.016 * S);
    animGroup.add(shelfLip);

    // Matte soap bar & stainless cell cup on utility shelf
    const soapBar = makeMesh('sink_soap_bar', makeRoundedBox(0.088 * S, 0.028 * S, 0.056 * S, 0.012 * S, 2, 2.2), matSoap);
    soapBar.position.set(-L.mirrorW * 0.22, shelfY + 0.024 * S, splashZ + shelfD * 0.45);
    soapBar.rotation.y = (rand() - 0.5) * 0.16;
    animGroup.add(soapBar);

    const cupGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.034 * S, 0.086 * S], [0.030 * S, 0.086 * S], [0.024 * S, 0.008 * S], [0, 0.008 * S]], 12);
    const cellCup = makeMesh('sink_steel_cup', cupGeo, matHardware);
    cellCup.position.set(L.mirrorW * 0.24, shelfY + 0.010 * S, splashZ + shelfD * 0.44);
    animGroup.add(cellCup);
    cupGeo.dispose();
  }

  // 7. Back 3/4 Polish: Rear Wall-Mount Flange, Supply Risers, Waste Stub & Inspection Louver
  const rearZ = L.pedZ - L.pedD * 0.5;
  const rearFlange = markNamedPart(makeMesh('sink_rear_wall_flange', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.04 * S, L.pedH * 0.88, 0.026 * S, 0.008 * S, 2, smooth)), matFrame));
  rearFlange.position.set(0, L.pedCenterY, rearZ - 0.008 * S);
  animGroup.add(rearFlange);

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rBolt = makeMesh(`rear_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matHardware);
      rBolt.rotation.x = -Math.PI * 0.5;
      rBolt.position.set(sx * (L.pedW * 0.5 - 0.004 * S), L.pedCenterY + sy * (L.pedH * 0.36), rearZ - 0.020 * S);
      animGroup.add(rBolt);
    }
    const riserX = sx * (L.pedW * 0.26);
    makeStrutBetween(`sink_rear_riser_${sgnTag(sx)}`, [riserX, L.gasketH + L.plinthH, rearZ - 0.034 * S], [riserX, L.sinkH - 0.04 * S, rearZ - 0.034 * S], L.rPipe * 0.65, matCopper, { parent: animGroup, embed: 0.012 * S });
  }
  function sgnTag(v) { return v > 0 ? 'l' : 'r'; }

  const wasteStubGeo = makeLatheProfile([[0, 0], [L.rPipe * 1.35, 0], [L.rPipe * 1.35, 0.018 * S], [L.rPipe * 1.05, 0.020 * S], [L.rPipe * 1.05, 0.068 * S], [0, 0.068 * S]], 12);
  const wasteStub = makeMesh('sink_rear_waste_stub', wasteStubGeo, matHardware);
  wasteStub.rotation.x = -Math.PI * 0.5;
  wasteStub.position.set(0, L.pedCenterY - 0.02 * S, rearZ - 0.018 * S);
  animGroup.add(wasteStub);
  wasteStubGeo.dispose();
  boltGeo.dispose();

  const rearVent = makeMesh('sink_rear_access_plate', makeRecessedPanel(L.pedW * 0.58, L.pedH * 0.38, 0.022 * S, 0.022 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }), matSteel);
  rearVent.rotation.y = Math.PI;
  rearVent.position.set(0, L.pedCenterY + L.pedH * 0.20, rearZ - 0.022 * S);
  animGroup.add(rearVent);

  // 8. Standard Sockets & Analytical Collider
  addSocket('tabletop_center', animGroup, [0, L.sinkH, L.sinkD * 0.14], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.bayW * 0.18, L.pedCenterY - L.bayH * 0.24, L.pedZ + 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('cup_slot', animGroup, [-L.sinkW * 0.36, L.sinkH, -L.sinkD * 0.18], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_prison_sink_main',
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