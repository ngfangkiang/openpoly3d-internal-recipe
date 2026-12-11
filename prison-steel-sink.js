// Asset: prison_steel_sink | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Floor-mounted institutional stainless steel prison sink with hollow washbasin,
// push-button valves, anti-ligature faucet, openable plumbing access door, and optional steel security mirror.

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
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_cabinet', 'water_fixture', 'surface_placement'],
  sceneTags: ['prison', 'cell', 'sink', 'stainless_steel', 'industrial', 'institutional', 'fixture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Washbasin deck center for soap, toothbrush, or small institutional props',
    interior_socket: 'Inside lower plumbing access bay for hidden escape tools or maintenance items',
    top_stack: 'Upper shelf or backsplash ledge for rinse cup and toiletries'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'weathered_cellblock', 'dark_gunmetal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sinkWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.60,
      min: 0.48,
      max: 0.76,
      step: 0.04
    },
    hasSecurityMirror: {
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
      max: 1.05,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Cellblock Sink',
      values: { colorway: 'brushed_steel', accentColor: '', sinkWidth: 0.60, hasSecurityMirror: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Basin',
      values: { colorway: 'weathered_cellblock', accentColor: '', sinkWidth: 0.48, hasSecurityMirror: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Open Maintenance',
      values: { colorway: 'brushed_steel', accentColor: '', sinkWidth: 0.76, hasSecurityMirror: true, openAmount: 0.7, nightMode: false, scale: 1.05 }
    },
    night_or_state: {
      label: 'Lockdown Night Bay',
      values: { colorway: 'dark_gunmetal', accentColor: '#00E5FF', sinkWidth: 0.64, hasSecurityMirror: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Mirror-Free Unit',
      values: { colorway: 'weathered_cellblock', accentColor: '#FF9E2C', sinkWidth: 0.72, hasSecurityMirror: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'prison_steel_toilet',
    'prison_bunk_bed',
    'cell_bar_door',
    'institutional_metal_locker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'weathered_cellblock', 'dark_gunmetal'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sinkWidth = clamp(options.sinkWidth, 0.48, 0.76, 0.60);
  const hasSecurityMirror = options.hasSecurityMirror !== undefined ? Boolean(options.hasSecurityMirror) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.05, 1.0);

  setAppliedOptions({
    colorway, accentColor, sinkWidth, hasSecurityMirror, openAmount, nightMode, scale: S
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
    brushed_steel:       { steel: '#B8C4D0', darkSteel: '#525B66', chrome: '#D9E3EC', rubber: '#2C3138', brass: '#C89B4B', soap: '#E8DFCF', cup: '#D96B27', led: '#00E5FF' },
    weathered_cellblock: { steel: '#9AA4AE', darkSteel: '#474E57', chrome: '#C5CFD8', rubber: '#262A30', brass: '#B68842', soap: '#DDD4C2', cup: '#C95A2B', led: '#FF9E2C' },
    dark_gunmetal:       { steel: '#6F7A86', darkSteel: '#343B44', chrome: '#A8B5C2', rubber: '#1F2329', brass: '#C29346', soap: '#CFD6DE', cup: '#2F6FD6', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const ledHex = resolveHex(accentColor, pal.led);

  const sinkW = sinkWidth * S;
  const sinkD = 0.48 * S;
  const deckY = 0.80 * S;
  const plinthH = 0.052 * S;
  const basinH = 0.21 * S;
  const pedW = sinkW * 0.76;
  const pedD = sinkD * 0.74;
  const pedH = deckY - basinH - plinthH + 0.024 * S;
  const backZ = -sinkD * 0.5;
  const pedFrontZ = backZ + 0.016 * S + pedD;
  const splashH = 0.24 * S;
  const splashD = 0.095 * S;
  const splashFrontZ = backZ + 0.010 * S + splashD;
  const mirrorW = sinkW * 0.86;
  const mirrorH = 0.44 * S;
  const doorW = pedW - 0.064 * S;
  const doorH = pedH - 0.088 * S;
  const basinFloorY = deckY - basinH * 0.72;

  const L = strictLayout({
    S, sinkW, sinkD, deckY, plinthH, basinH, pedW, pedD, pedH,
    backZ, pedFrontZ, splashH, splashD, splashFrontZ,
    mirrorW, mirrorH, doorW, doorH, basinFloorY,
    hasSecurityMirror
  });

  const matSteel = makeMat('mat_sink_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matDarkSteel = makeMat('mat_sink_dark_steel', 'secondary_trim', {
    color: pal.darkSteel, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matChrome = makeMat('mat_sink_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.14, metalness: 0.58, hdrMetalness: 0.94
  });
  const matMirror = makeMat('mat_sink_mirror', 'metal_hardware', {
    color: '#E6EEF5', roughness: 0.08, metalness: 0.58, hdrMetalness: 0.96
  });
  const matRubber = makeMat('mat_sink_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_sink_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matHot = makeMat('mat_sink_hot', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.42, metalness: 0.15
  });
  const matCold = makeMat('mat_sink_cold', 'cloth_accent', {
    color: '#2F6FD6', roughness: 0.42, metalness: 0.15
  });
  const matSoap = makeMat('mat_sink_soap', 'organic_skin', {
    color: pal.soap, roughness: 0.78, metalness: 0.02
  });
  const matCup = makeMat('mat_sink_cup', 'secondary_trim', {
    color: pal.cup, roughness: 0.46, metalness: 0.04
  });
  const matLed = makeMat('mat_sink_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_sink_steel) matByName.mat_sink_steel.color.set(p.steel);
    if (matByName.mat_sink_dark_steel) matByName.mat_sink_dark_steel.color.set(p.darkSteel);
    if (matByName.mat_sink_chrome) matByName.mat_sink_chrome.color.set(p.chrome);
    if (matByName.mat_sink_rubber) matByName.mat_sink_rubber.color.set(p.rubber);
    if (matByName.mat_sink_brass) matByName.mat_sink_brass.color.set(p.brass);
    if (matByName.mat_sink_soap) matByName.mat_sink_soap.color.set(p.soap);
    if (matByName.mat_sink_cup) matByName.mat_sink_cup.color.set(p.cup);
    if (matByName.mat_sink_led) {
      matByName.mat_sink_led.color.set(lHex);
      setDayEmissive(matByName.mat_sink_led, lHex, 0.22);
      setNightEmissive(matByName.mat_sink_led, lHex, 1.45);
    }
  });

  // 1. Floor plinth & rubber gasket
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.048 * S, L.plinthH, L.pedD + 0.036 * S, 0.010 * S, 2, 2.5));
  const plinthMesh = markNamedPart(makeMesh('sink_floor_plinth', plinthGeo, matRubber));
  plinthMesh.position.set(0, L.plinthH * 0.5, L.backZ + 0.016 * S + L.pedD * 0.5);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Hollow stainless pedestal cabinet (true recessed plumbing chase)
  const pedGeo = makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.042 * S, L.pedD * 0.68, 0.012 * S, { upAxis: '+z' });
  const pedMesh = markNamedPart(makeMesh('sink_pedestal_body', pedGeo, matSteel));
  pedMesh.position.set(0, L.plinthH + L.pedH * 0.5 - 0.010 * S, L.backZ + 0.016 * S + L.pedD * 0.5);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  // Pedestal side reinforcement ribs
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.pedH - 0.04 * S, 0.032 * S, 0.006 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rib = makeMesh(`sink_ped_rib_${tag}`, ribGeo, matDarkSteel);
    rib.position.set(sgn * (L.pedW * 0.5 + 0.004 * S), L.plinthH + L.pedH * 0.5 - 0.005 * S, L.pedFrontZ - 0.045 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 3. Interior plumbing inside recessed pedestal bay (P-trap, supply risers, shutoff valves)
  const bayCenterZ = L.pedFrontZ - L.pedD * 0.42;
  const rPipe = 0.022 * S;
  const pTrapPts = [
    [0, L.deckY - L.basinH + 0.025 * S, bayCenterZ + 0.02 * S],
    [0, L.plinthH + L.pedH * 0.48, bayCenterZ + 0.02 * S],
    [0, L.plinthH + L.pedH * 0.30, bayCenterZ + 0.02 * S],
    [0, L.plinthH + L.pedH * 0.28, bayCenterZ - 0.04 * S],
    [0, L.plinthH + L.pedH * 0.42, bayCenterZ - 0.06 * S],
    [0, L.plinthH + L.pedH * 0.44, L.backZ + 0.03 * S]
  ];
  const pTrapGeo = makeTaperedTube(pTrapPts, rPipe, 18, 10, { profile: 'round' });
  const pTrapMesh = markNamedPart(makeMesh('sink_interior_ptrap', pTrapGeo, matChrome));
  animGroup.add(pTrapMesh);
  pTrapGeo.dispose();

  const valveWheelGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 6, 12);
  for (const [tag, sgn, vMat] of [['hot', -1, matHot], ['cold', 1, matCold]]) {
    const px = sgn * (L.pedW * 0.24);
    makeStrutBetween(`sink_riser_${tag}`, [px, L.plinthH + 0.03 * S, bayCenterZ - 0.03 * S], [px, L.deckY - L.basinH + 0.03 * S, bayCenterZ - 0.03 * S], 0.011 * S, matBrass, { parent: animGroup, embed: 0.01 * S });
    const valveBody = makeMesh(`sink_shutoff_${tag}`, makeRoundedBox(0.032 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 2.6), matBrass);
    valveBody.position.set(px, L.plinthH + L.pedH * 0.46, bayCenterZ - 0.02 * S);
    const wheel = makeMesh(`sink_valve_wheel_${tag}`, valveWheelGeo, vMat);
    wheel.position.set(px, L.plinthH + L.pedH * 0.46, bayCenterZ + 0.004 * S);
    animGroup.add(valveBody, wheel);
  }
  valveWheelGeo.dispose();

  // 4. Hinged front plumbing access door (door_l_pivot)
  const doorCenterY = L.plinthH + L.pedH * 0.5 - 0.008 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5, doorCenterY, L.pedFrontZ + 0.008 * S], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, 0.020 * S, 0.006 * S, 2, 2.6));
  const doorMesh = markNamedPart(makeMesh('sink_service_door', doorGeo, matSteel));
  doorMesh.position.set(L.doorW * 0.5, 0, 0);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  // Door hinge knuckles, tamper bolts, vents & pull recess
  const knuckleGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.044 * S, 8);
  for (const [ki, ky] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
    const knuckle = makeMesh(`sink_hinge_knuckle_${ki}`, knuckleGeo, matDarkSteel);
    knuckle.position.set(0.004 * S, ky, 0.006 * S);
    doorOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  const louverGeo = makeRoundedBox(L.doorW * 0.56, 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const louver = makeMesh(`sink_door_louver_${i + 1}`, louverGeo, matDarkSteel);
    louver.position.set(L.doorW * 0.5, -L.doorH * 0.24 - i * 0.024 * S, 0.011 * S);
    doorOffset.add(louver);
  }
  louverGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.064 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const doorLatch = makeMesh('sink_door_latch', latchGeo, matDarkSteel);
  doorLatch.position.set(L.doorW - 0.032 * S, 0.02 * S, 0.011 * S);
  doorOffset.add(doorLatch);
  latchGeo.dispose();

  // Institutional stencil placard on front service door
  const matPlacardDecal = makeCanvasDecal('mat_sink_placard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C89B4B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('UNIT 04-B', w * 0.5, h * 0.44, w - 32);
    ctx2d.fillStyle = '#C89B4B';
    ctx2d.font = 'bold 17px monospace';
    ctx2d.fillText('SERVICE ACCESS', w * 0.5, h * 0.74, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('sink_door_placard', doorMesh, matPlacardDecal, [L.doorW * 0.58, 0.075 * S], {
    face: '+z',
    offsetUV: [0, 0.11 * S],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // 5. Deep hollow stainless steel washbasin deck + tapered under-skirt
  const apronGeo = makeRoundedBox(L.sinkW * 0.90, 0.055 * S, L.sinkD * 0.86, 0.014 * S, { segments: 2, smoothness: 2.5, taper: 1.10 });
  const underApron = makeMesh('sink_under_apron', apronGeo, matDarkSteel);
  underApron.position.set(0, L.deckY - L.basinH - 0.012 * S, -0.012 * S);
  animGroup.add(underApron);
  apronGeo.dispose();

  const basinGeo = makeRecessedPanel(L.sinkW, L.basinH, L.sinkD, 0.058 * S, L.basinH * 0.72, 0.018 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('sink_basin_deck', basinGeo, matSteel));
  basinMesh.position.set(0, L.deckY - L.basinH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Basin drain strainer & rear overflow grille
  const drainGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.007 * S], [0.026 * S, 0.009 * S], [0, 0.006 * S]
  ], 14);
  const drainMesh = markNamedPart(makeMesh('sink_drain_strainer', drainGeo, matChrome));
  drainMesh.position.set(0, L.basinFloorY + 0.002 * S, -0.015 * S);
  animGroup.add(drainMesh);
  drainGeo.dispose();

  const drainHole = makeMesh('sink_drain_throat', new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.008 * S, 10), matRubber);
  drainHole.position.set(0, L.basinFloorY + 0.006 * S, -0.015 * S);
  animGroup.add(drainHole);

  const overflowMesh = makeMesh('sink_overflow_grille', makeRoundedBox(0.072 * S, 0.024 * S, 0.010 * S, 0.004 * S, 1, 2.5), matDarkSteel);
  overflowMesh.position.set(0, L.deckY - 0.052 * S, L.backZ + 0.062 * S);
  animGroup.add(overflowMesh);

  // 6. Integrated stainless steel backsplash shroud
  const splashGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sinkW - 0.012 * S, L.splashH, L.splashD, 0.014 * S, 2, 2.5));
  const splashMesh = markNamedPart(makeMesh('sink_backsplash', splashGeo, matSteel));
  splashMesh.position.set(0, L.deckY + L.splashH * 0.5 - 0.012 * S, L.backZ + 0.010 * S + L.splashD * 0.5);
  animGroup.add(splashMesh);
  splashGeo.dispose();

  // 7. Anti-ligature hooded faucet spout, bubbler nozzle & hot/cold push-button metering valves
  const hoodPts = [
    [-0.038 * S, -0.028 * S], [0.038 * S, -0.028 * S],
    [0.030 * S, 0.028 * S], [-0.030 * S, 0.028 * S]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, 0.082 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }));
  const faucetHood = markNamedPart(makeMesh('sink_faucet_hood', hoodGeo, matChrome));
  faucetHood.position.set(0, L.deckY + 0.118 * S, L.splashFrontZ + 0.030 * S);
  animGroup.add(faucetHood);
  hoodGeo.dispose();

  const spoutGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.016 * S, 0.016 * S], [0.019 * S, 0.036 * S], [0, 0.036 * S]
  ], 10);
  const spoutMesh = makeMesh('sink_faucet_spout', spoutGeo, matDarkSteel);
  spoutMesh.position.set(0, L.deckY + 0.072 * S, L.splashFrontZ + 0.056 * S);
  spoutMesh.rotation.x = 0.24;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const bubblerGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.015 * S, 0.026 * S], [0.009 * S, 0.042 * S], [0, 0.042 * S]
  ], 10);
  const bubblerMesh = markNamedPart(makeMesh('sink_bubbler_nozzle', bubblerGeo, matChrome));
  bubblerMesh.position.set(0.095 * S, L.deckY + 0.046 * S, L.splashFrontZ + 0.024 * S);
  bubblerMesh.rotation.set(0.55, 0, 0.25);
  animGroup.add(bubblerMesh);
  bubblerGeo.dispose();

  const rBtn = 0.024 * S;
  const collarGeo = makeLatheProfile([
    [0, 0], [rBtn * 1.18, 0], [rBtn * 1.10, 0.012 * S], [rBtn * 0.85, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const capGeo = makeLatheProfile([
    [0, 0], [rBtn * 0.78, 0], [rBtn * 0.78, 0.016 * S], [rBtn * 0.56, 0.022 * S], [0, 0.023 * S]
  ], 12);
  const ledGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const [tag, bx, ringMat] of [['hot', -0.115 * S, matHot], ['cold', 0.115 * S, matCold]]) {
    const collar = makeMesh(`sink_btn_collar_${tag}`, collarGeo, ringMat);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(bx, L.deckY + 0.118 * S, L.splashFrontZ - 0.002 * S);
    const cap = markNamedPart(makeMesh(`sink_btn_cap_${tag}`, capGeo, matChrome));
    cap.rotation.x = Math.PI * 0.5;
    cap.position.set(bx, L.deckY + 0.118 * S, L.splashFrontZ + 0.005 * S);
    const led = makeMesh(`sink_status_led_${tag}`, ledGeo, matLed, false);
    led.position.set(bx, L.deckY + 0.162 * S, L.splashFrontZ + 0.003 * S);
    animGroup.add(collar, cap, led);
  }
  collarGeo.dispose();
  capGeo.dispose();
  ledGeo.dispose();

  // 8. Asymmetric side anti-ligature towel hook & soap rest (+X flank)
  const hookPlate = makeMesh('sink_side_hook_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.11 * S, 0.072 * S, 0.004 * S, 1, 2.6)), matDarkSteel);
  hookPlate.position.set(L.sinkW * 0.5 + 0.003 * S, L.deckY - 0.095 * S, 0.03 * S);
  const hookPeg = makeMesh('sink_side_hook_peg', makeRoundedBox(0.042 * S, 0.022 * S, 0.024 * S, 0.008 * S, 2, 2.4), matChrome);
  hookPeg.position.set(L.sinkW * 0.5 + 0.022 * S, L.deckY - 0.095 * S, 0.03 * S);
  hookPeg.rotation.z = -0.32;
  animGroup.add(hookPlate, hookPeg);

  // 9. Optional bolted steel security mirror, upper toiletries shelf, soap bar & rinse cup
  if (hasSecurityMirror) {
    const mirrorBaseY = L.deckY + L.splashH - 0.018 * S;
    const mirrorCenterY = mirrorBaseY + L.mirrorH * 0.5 + 0.04 * S;
    const mirrorCenterZ = L.backZ + 0.032 * S;

    for (const sgn of [-1, 1]) {
      const rail = makeMesh(`sink_mirror_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.10 * S, 0.036 * S, 0.006 * S, 1, 2.5), matDarkSteel);
      rail.position.set(sgn * (L.mirrorW * 0.34), mirrorBaseY + 0.02 * S, mirrorCenterZ);
      animGroup.add(rail);
    }

    const frameGeo = makeRecessedPanel(L.mirrorW, L.mirrorH, 0.040 * S, 0.034 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
    const mirrorFrame = markNamedPart(makeMesh('sink_mirror_frame', frameGeo, matSteel));
    mirrorFrame.position.set(0, mirrorCenterY, mirrorCenterZ);
    animGroup.add(mirrorFrame);
    frameGeo.dispose();

    const plateGeo = makeRoundedBox(L.mirrorW - 0.074 * S, L.mirrorH - 0.074 * S, 0.010 * S, 0.003 * S, 1, 2.6);
    const mirrorPlate = markNamedPart(makeMesh('sink_mirror_plate', plateGeo, matMirror));
    mirrorPlate.position.set(0, mirrorCenterY, mirrorCenterZ + 0.004 * S);
    animGroup.add(mirrorPlate);
    plateGeo.dispose();

    const rBolt = 0.008 * S;
    const boltGeo = new THREE.SphereGeometry(rBolt, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 0, 1]) {
        const bolt = makeMesh(`sink_mirror_bolt_${sx > 0 ? 'l' : 'r'}_${sy + 2}`, boltGeo, matDarkSteel);
        bolt.position.set(sx * (L.mirrorW * 0.5 - 0.017 * S), mirrorCenterY + sy * (L.mirrorH * 0.38), mirrorCenterZ + 0.020 * S);
        animGroup.add(bolt);
      }
    }
    boltGeo.dispose();

    const shelfY = mirrorBaseY + 0.032 * S;
    const shelfD = 0.105 * S;
    const shelfMesh = markNamedPart(makeMesh('sink_mirror_shelf', bakeConvexEdgeHighlight(makeRoundedBox(L.mirrorW - 0.02 * S, 0.018 * S, shelfD, 0.005 * S, 1, 2.6)), matDarkSteel));
    shelfMesh.position.set(0, shelfY, mirrorCenterZ + shelfD * 0.5 + 0.010 * S);
    const shelfLip = makeMesh('sink_shelf_lip', makeRoundedBox(L.mirrorW - 0.024 * S, 0.020 * S, 0.010 * S, 0.003 * S, 1, 2.5), matSteel);
    shelfLip.position.set(0, shelfY + 0.012 * S, mirrorCenterZ + shelfD + 0.006 * S);
    animGroup.add(shelfMesh, shelfLip);

    const soapMesh = makeMesh('sink_soap_bar', makeRoundedBox(0.082 * S, 0.024 * S, 0.052 * S, 0.009 * S, 2, 2.2), matSoap);
    soapMesh.position.set(-L.mirrorW * 0.24, shelfY + 0.020 * S, mirrorCenterZ + shelfD * 0.55);
    soapMesh.rotation.y = 0.06;
    animGroup.add(soapMesh);

    const rCup = 0.030 * S;
    const cupGeo = makeLatheProfile([
      [0, 0], [rCup * 0.80, 0], [rCup, 0.086 * S], [rCup * 0.88, 0.088 * S], [rCup * 0.72, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const cupMesh = makeMesh('sink_rinse_cup', cupGeo, matCup);
    cupMesh.position.set(L.mirrorW * 0.22, shelfY + 0.008 * S, mirrorCenterZ + shelfD * 0.55);
    animGroup.add(cupMesh);
    cupGeo.dispose();
  }

  // 10. Back 3/4 detail (-Z wall-mount flange, rear chase cover & plumbing stubs)
  const flangeH = L.deckY + L.splashH - L.plinthH - 0.04 * S;
  const rearFlange = markNamedPart(makeMesh('sink_rear_flange', makeRoundedBox(L.sinkW - 0.024 * S, flangeH, 0.016 * S, 0.006 * S, 1, 2.6), matDarkSteel));
  rearFlange.position.set(0, L.plinthH + flangeH * 0.5 + 0.01 * S, L.backZ + 0.008 * S);
  animGroup.add(rearFlange);

  const rearChase = makeMesh('sink_rear_chase_panel', makeRecessedPanel(L.pedW * 0.78, L.pedH * 0.74, 0.024 * S, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matSteel);
  rearChase.position.set(0, L.plinthH + L.pedH * 0.5, L.backZ - 0.002 * S);
  animGroup.add(rearChase);

  const stubGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.046 * S, 10);
  const wasteStubGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.052 * S, 12);
  for (const [tag, sx, sMat] of [['hot', -0.095 * S, matBrass], ['cold', 0.095 * S, matBrass]]) {
    const stub = makeMesh(`sink_rear_stub_${tag}`, stubGeo, sMat);
    stub.rotation.x = Math.PI * 0.5;
    stub.position.set(sx, L.plinthH + L.pedH * 0.60, L.backZ - 0.022 * S);
    animGroup.add(stub);
  }
  const wasteStub = makeMesh('sink_rear_stub_waste', wasteStubGeo, matRubber);
  wasteStub.rotation.x = Math.PI * 0.5;
  wasteStub.position.set(0, L.plinthH + L.pedH * 0.44, L.backZ - 0.024 * S);
  animGroup.add(wasteStub);
  stubGeo.dispose();
  wasteStubGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('tabletop_center', animGroup, [0, L.deckY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthH + L.pedH * 0.34, bayCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, hasSecurityMirror ? L.deckY + L.splashH + 0.032 * S : L.deckY + L.splashH - 0.012 * S, L.backZ + 0.065 * S], [0, 0, 0], {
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