// Asset: wire_panel | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted interactive electrical wire panel with hinged access door, color-coded routed cables, and breaker lever.

export const meta = {
  id: 'wire_panel',
  name: 'Interactive Wire Panel',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_container', 'puzzle_trigger', 'customizable_colorway'],
  sceneTags: ['electrical', 'wire', 'panel', 'junction_box', 'trigger', 'industrial', 'puzzle'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside wiring bay for attaching fuses, hacking modules, or spark VFX',
    top_stack: 'Top center of enclosure for warning beacons or conduit junction props',
    slot_1: 'Front outer door surface for magnetic keycards or diagnostic pads'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'industrial_steel', 'retro_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wireCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasConduitPipes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.7,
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
      label: 'Hazard Yellow Open Panel',
      values: { colorway: 'hazard_yellow', accentColor: '', wireCount: 4, hasConduitPipes: true, openAmount: 0.7, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sealed Steel Box',
      values: { colorway: 'industrial_steel', accentColor: '', wireCount: 3, hasConduitPipes: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy 5-Wire Junction Rig',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', wireCount: 5, hasConduitPipes: true, openAmount: 0.85, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Active Diagnostics',
      values: { colorway: 'industrial_steel', accentColor: '#00E5FF', wireCount: 4, hasConduitPipes: true, openAmount: 0.75, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Retro Olive Bare Panel',
      values: { colorway: 'retro_olive', accentColor: '#3FB950', wireCount: 5, hasConduitPipes: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wall_breaker_lever',
    'industrial_fuse_cartridge',
    'hazard_warning_beacon',
    'keycard_access_reader'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'industrial_steel', 'retro_olive'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wireCount = clampInt(options.wireCount, 3, 5, 4);
  const hasConduitPipes = options.hasConduitPipes !== undefined ? Boolean(options.hasConduitPipes) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.7);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, wireCount, hasConduitPipes, openAmount, nightMode, scale: scaleVal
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
    hazard_yellow:    { body: '#D9A438', trim: '#383F49', rubber: '#262B33', steel: '#A8B4C2', brass: '#D4A24C', led: '#00E5FF', lever: '#C93B4B' },
    industrial_steel: { body: '#6D7A8A', trim: '#2E343D', rubber: '#22262E', steel: '#BCC7D4', brass: '#CFA04E', led: '#FF9E2C', lever: '#D9433B' },
    retro_olive:      { body: '#5D6E4E', trim: '#343A32', rubber: '#232822', steel: '#9AA69E', brass: '#C89B42', led: '#3FB950', lever: '#E07A2F' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const panelW = 0.56 * S;
  const panelH = 0.68 * S;
  const panelD = 0.16 * S;
  const wallBorder = 0.044 * S;
  const recessDepth = 0.105 * S;
  const cavityBackZ = panelD - recessDepth;
  const boardThick = 0.010 * S;
  const boardFrontZ = cavityBackZ + boardThick + 0.002 * S;
  const innerHalfW = panelW * 0.5 - wallBorder;
  const innerHalfH = panelH * 0.5 - wallBorder;
  const doorThick = 0.028 * S;
  const rWire = 0.0085 * S;
  const rConduit = 0.022 * S;
  const rHinge = 0.013 * S;
  const rPost = 0.012 * S;
  const rLed = 0.012 * S;

  const L = strictLayout({
    S, panelW, panelH, panelD, wallBorder, recessDepth, cavityBackZ,
    boardThick, boardFrontZ, innerHalfW, innerHalfH, doorThick,
    rWire, rConduit, rHinge, rPost, rLed, wireCount, hasConduitPipes
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matHousing = makeMat('mat_panel_housing', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.18, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_panel_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.12
  });
  const matRubber = makeMat('mat_panel_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_panel_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_panel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLever = makeMat('mat_breaker_lever', 'cloth_accent', {
    color: pal.lever, roughness: 0.40, metalness: 0.06
  });
  const matLedAccent = makeMat('mat_led_accent', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedOk = makeMat('mat_led_ok', 'emissive_core', {
    color: '#3FB950', roughness: 0.12, metalness: 0.10,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.22,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.25
  });
  const matLedWarn = makeMat('mat_led_warn', 'emissive_core', {
    color: '#FF5A36', roughness: 0.14, metalness: 0.10,
    emissive: '#FF5A36', emissiveIntensity: nightMode ? 1.15 : 0.18,
    dayEmissive: '#FF5A36', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FF5A36', nightEmissiveIntensity: 1.15
  });

  const WIRE_COLORS = ['#D93B4B', '#2F6FD6', '#F2B83B', '#3FB950', '#B84CE6'];
  const wireMats = WIRE_COLORS.map((hex, idx) =>
    makeMat(`mat_wire_${idx + 1}`, 'cloth_accent', {
      color: hex, roughness: 0.42, metalness: 0.04
    })
  );

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_panel_housing) matByName.mat_panel_housing.color.set(p.body);
    if (matByName.mat_panel_trim) matByName.mat_panel_trim.color.set(p.trim);
    if (matByName.mat_panel_rubber) matByName.mat_panel_rubber.color.set(p.rubber);
    if (matByName.mat_panel_steel) matByName.mat_panel_steel.color.set(p.steel);
    if (matByName.mat_panel_brass) matByName.mat_panel_brass.color.set(p.brass);
    if (matByName.mat_breaker_lever) matByName.mat_breaker_lever.color.set(p.lever);
    if (matByName.mat_led_accent) {
      matByName.mat_led_accent.color.set(lHex);
      setDayEmissive(matByName.mat_led_accent, lHex, 0.28);
      setNightEmissive(matByName.mat_led_accent, lHex, 1.55);
    }
    if (matByName.mat_led_ok) {
      setDayEmissive(matByName.mat_led_ok, '#3FB950', 0.22);
      setNightEmissive(matByName.mat_led_ok, '#3FB950', 1.25);
    }
    if (matByName.mat_led_warn) {
      setDayEmissive(matByName.mat_led_warn, '#FF5A36', 0.18);
      setNightEmissive(matByName.mat_led_warn, '#FF5A36', 1.15);
    }
  });

  // 1. Primary recessed enclosure housing
  const housingGeo = makeRecessedPanel(L.panelW, L.panelH, L.panelD, L.wallBorder, L.recessDepth, 0.015 * S, { upAxis: '+z' });
  const housingMesh = markNamedPart(makeMesh('panel_housing', housingGeo, matHousing));
  housingMesh.position.set(0, 0, L.panelD * 0.5);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  // Rear mounting tabs, bolts, and recessed back heat-sink plate (back_34 polish)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW * 0.80, L.panelH * 0.82, 0.014 * S, 0.008 * S, 1, 2.6));
  const rearPlate = makeMesh('panel_rear_plate', rearPlateGeo, matTrim);
  rearPlate.position.set(0, 0, 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.022 * S, 0.008 * S, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.016 * S, 6);
  const bumperGeo = makeRoundedBox(0.058 * S, 0.058 * S, L.panelD * 0.72, 0.014 * S, 2, smoothVal);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const tab = makeMesh(`mount_tab_${tag}`, tabGeo, matSteel);
      tab.position.set(sx * (L.panelW * 0.5 + 0.018 * S), sy * (L.panelH * 0.5 - 0.095 * S), 0.014 * S);
      animGroup.add(tab);

      const bolt = makeMesh(`mount_bolt_${tag}`, boltGeo, matBrass);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * (L.panelW * 0.5 + 0.024 * S), sy * (L.panelH * 0.5 - 0.095 * S), 0.027 * S);
      animGroup.add(bolt);

      const bumper = makeMesh(`corner_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.panelW * 0.5 - 0.018 * S), sy * (L.panelH * 0.5 - 0.018 * S), L.panelD * 0.48);
      animGroup.add(bumper);
    }
  }
  tabGeo.dispose();
  boltGeo.dispose();
  bumperGeo.dispose();

  // Hinge knuckles on -X rim and latch catch on +X rim
  const knuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.068 * S, 10);
  for (const [idx, hy] of [-L.panelH * 0.30, L.panelH * 0.30].entries()) {
    const knuckle = makeMesh(`hinge_knuckle_${idx + 1}`, knuckleGeo, matSteel);
    knuckle.position.set(-L.panelW * 0.5 - 0.004 * S, hy, L.panelD - 0.004 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.076 * S, 0.032 * S, 0.006 * S, 1, 2.8));
  const latchCatch = makeMesh('panel_latch_catch', catchGeo, matSteel);
  latchCatch.position.set(L.panelW * 0.5 + 0.006 * S, 0, L.panelD - 0.018 * S);
  animGroup.add(latchCatch);
  catchGeo.dispose();

  // 2. Interior wiring bay: circuit backboard, DIN rail, terminals, and routed wires
  const boardGeo = makeRoundedBox(L.innerHalfW * 1.92, L.innerHalfH * 1.92, L.boardThick, 0.006 * S, 1, 2.8);
  const boardMesh = markNamedPart(makeMesh('interior_backboard', boardGeo, matTrim));
  boardMesh.position.set(0, 0, L.cavityBackZ + L.boardThick * 0.5 + 0.002 * S);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const dinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerHalfW * 1.72, 0.032 * S, 0.014 * S, 0.004 * S, 1, 3.0));
  const dinRail = makeMesh('interior_din_rail', dinGeo, matSteel);
  dinRail.position.set(0, L.panelH * 0.07, L.boardFrontZ + 0.007 * S);
  animGroup.add(dinRail);
  dinGeo.dispose();

  // Upper-left diagnostic display + status LEDs
  const screenW = L.innerHalfW * 0.96;
  const screenH = 0.115 * S;
  const screenX = -L.innerHalfW * 0.36;
  const screenY = L.panelH * 0.25;
  const bezelGeo = makeRecessedPanel(screenW, screenH, 0.026 * S, 0.012 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('diag_screen_bezel', bezelGeo, matRubber));
  bezelMesh.position.set(screenX, screenY, L.boardFrontZ + 0.013 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_diag_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1E26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#194A5A';
    ctx2d.lineWidth = 2;
    for (let gx = 24; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 8); ctx2d.lineTo(gx, h - 8); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(12, h * 0.62);
    ctx2d.lineTo(w * 0.24, h * 0.62);
    ctx2d.lineTo(w * 0.34, h * 0.28);
    ctx2d.lineTo(w * 0.46, h * 0.78);
    ctx2d.lineTo(w * 0.58, h * 0.44);
    ctx2d.lineTo(w * 0.72, h * 0.44);
    ctx2d.lineTo(w - 12, h * 0.52);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6F9FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('240V // BUS OK', 14, 30, w - 28);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.16, metalness: 0.05,
    dayEmissive: '#00B8D4', dayEmissiveIntensity: 0.25,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.10
  });
  mountSurfaceDecal('diag_screen_face', bezelMesh, matScreenDecal, [screenW - 0.026 * S, screenH - 0.026 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.012 * S,
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  const ledCollarGeo = new THREE.CylinderGeometry(L.rLed * 1.32, L.rLed * 1.42, 0.010 * S, 10);
  const ledSpecs = [
    { name: 'led_status_ok', dx: -0.055 * S, mat: matLedOk },
    { name: 'led_status_link', dx: 0.0, mat: matLedAccent },
    { name: 'led_status_warn', dx: 0.055 * S, mat: matLedWarn }
  ];
  for (const spec of ledSpecs) {
    const collar = makeMesh(`${spec.name}_collar`, ledCollarGeo, matSteel);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(screenX + spec.dx, screenY - screenH * 0.5 - 0.028 * S, L.boardFrontZ + 0.005 * S);
    animGroup.add(collar);

    const dome = makeMesh(spec.name, ledGeo, spec.mat, false);
    dome.position.set(screenX + spec.dx, screenY - screenH * 0.5 - 0.028 * S, L.boardFrontZ + 0.011 * S);
    animGroup.add(dome);
  }
  ledGeo.dispose();
  ledCollarGeo.dispose();

  // Upper-right master breaker housing + articulated lever_pivot
  const breakerX = L.innerHalfW * 0.52;
  const breakerY = L.panelH * 0.23;
  const breakerBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.145 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const breakerBox = markNamedPart(makeMesh('breaker_housing', breakerBoxGeo, matRubber));
  breakerBox.position.set(breakerX, breakerY, L.boardFrontZ + 0.016 * S);
  animGroup.add(breakerBox);
  breakerBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [breakerX, breakerY, L.boardFrontZ + 0.030 * S], {
    role: 'breaker_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: nightMode ? 1 : 0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [nightMode ? -0.45 : 0.45, 0, 0] });

  const leverStemGeo = makeRoundedBox(0.016 * S, 0.018 * S, 0.044 * S, 0.004 * S, 1, 2.8);
  const leverStem = makeMesh('breaker_lever_stem', leverStemGeo, matSteel);
  leverStem.position.set(0, 0, 0.020 * S);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.022 * S, 0.007 * S, 2, 2.4));
  const leverHandle = markNamedPart(makeMesh('breaker_lever_handle', leverHandleGeo, matLever));
  leverHandle.position.set(0, 0, 0.042 * S);
  leverOffset.add(leverHandle);
  leverHandleGeo.dispose();

  // Lower wiring bay: left & right terminal strips + screw posts + crossed color-coded cables
  const bayTopY = -0.015 * S;
  const bayBotY = -L.innerHalfH + 0.042 * S;
  const stripH = (bayTopY - bayBotY) + 0.052 * S;
  const stripMidY = (bayTopY + bayBotY) * 0.5;
  const stripX = L.innerHalfW - 0.036 * S;

  const stripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, stripH, 0.024 * S, 0.006 * S, 1, 2.8));
  const stripL = markNamedPart(makeMesh('terminal_strip_l', stripGeo, matRubber));
  stripL.position.set(-stripX, stripMidY, L.boardFrontZ + 0.012 * S);
  animGroup.add(stripL);
  const stripR = markNamedPart(makeMesh('terminal_strip_r', stripGeo, matRubber));
  stripR.position.set(stripX, stripMidY, L.boardFrontZ + 0.012 * S);
  animGroup.add(stripR);
  stripGeo.dispose();

  const postGeo = new THREE.CylinderGeometry(L.rPost, L.rPost, 0.016 * S, 8);
  const ferruleGeo = new THREE.CylinderGeometry(L.rWire * 1.38, L.rWire * 1.38, 0.022 * S, 8);

  const wirePermutations = {
    3: [1, 2, 0],
    4: [2, 0, 3, 1],
    5: [3, 1, 4, 0, 2]
  };
  const targetMap = wirePermutations[L.wireCount] || wirePermutations[4];

  const getTermY = (idx) => {
    const t = L.wireCount > 1 ? idx / (L.wireCount - 1) : 0.5;
    return bayTopY - t * (bayTopY - bayBotY);
  };

  for (let i = 0; i < L.wireCount; i++) {
    const yL = getTermY(i);
    const targetIdx = targetMap[i];
    const yR = getTermY(targetIdx);
    const wMat = wireMats[i % wireMats.length];

    const postL = makeMesh(`terminal_post_l_${i + 1}`, postGeo, matBrass);
    postL.rotation.x = Math.PI * 0.5;
    postL.position.set(-stripX, yL, L.boardFrontZ + 0.026 * S);
    animGroup.add(postL);

    const postR = makeMesh(`terminal_post_r_${i + 1}`, postGeo, matBrass);
    postR.rotation.x = Math.PI * 0.5;
    postR.position.set(stripX, yR, L.boardFrontZ + 0.026 * S);
    animGroup.add(postR);

    const ferL = makeMesh(`wire_ferrule_l_${i + 1}`, ferruleGeo, wMat);
    ferL.rotation.z = Math.PI * 0.5;
    ferL.position.set(-stripX + 0.022 * S, yL, L.boardFrontZ + 0.024 * S);
    animGroup.add(ferL);

    const ferR = makeMesh(`wire_ferrule_r_${i + 1}`, ferruleGeo, wMat);
    ferR.rotation.z = Math.PI * 0.5;
    ferR.position.set(stripX - 0.022 * S, yR, L.boardFrontZ + 0.024 * S);
    animGroup.add(ferR);

    const layerIdx = i % 3;
    const zArch = L.boardFrontZ + 0.026 * S + layerIdx * 0.017 * S;
    const midY = (yL + yR) * 0.5 - (0.016 + layerIdx * 0.008) * S;
    const pts = [
      [-stripX + 0.014 * S, yL, L.boardFrontZ + 0.024 * S],
      [-stripX * 0.52, yL * 0.72 + midY * 0.28, zArch],
      [0, midY, zArch + 0.006 * S],
      [stripX * 0.52, yR * 0.72 + midY * 0.28, zArch],
      [stripX - 0.014 * S, yR, L.boardFrontZ + 0.024 * S]
    ];
    const wireGeo = makeTaperedTube(pts, L.rWire, 18, 8, { profile: 'round', capEnds: true });
    const wireMesh = markNamedPart(makeMesh(`wire_cable_${i + 1}`, wireGeo, wMat));
    animGroup.add(wireMesh);
    wireGeo.dispose();
  }
  postGeo.dispose();
  ferruleGeo.dispose();

  // 3. Optional top & bottom armored conduit pipes routing into the wall plane
  if (L.hasConduitPipes) {
    const glandGeo = new THREE.CylinderGeometry(L.rConduit * 1.48, L.rConduit * 1.56, 0.026 * S, 6);
    const flangeGeo = new THREE.CylinderGeometry(L.rConduit * 1.65, L.rConduit * 1.65, 0.016 * S, 10);

    const topXs = [-L.panelW * 0.24, L.panelW * 0.24];
    for (const [ci, cx] of topXs.entries()) {
      const gland = makeMesh(`conduit_gland_top_${ci + 1}`, glandGeo, matBrass);
      gland.position.set(cx, L.panelH * 0.5 + 0.010 * S, L.panelD * 0.48);
      animGroup.add(gland);

      const pipePts = [
        [cx, L.panelH * 0.5 - 0.010 * S, L.panelD * 0.48],
        [cx, L.panelH * 0.5 + 0.085 * S, L.panelD * 0.48],
        [cx, L.panelH * 0.5 + 0.125 * S, L.panelD * 0.24],
        [cx, L.panelH * 0.5 + 0.125 * S, 0.006 * S]
      ];
      const pipeGeo = makeTaperedTube(pipePts, L.rConduit, 14, 10, { profile: 'round', capEnds: true });
      const pipeMesh = markNamedPart(makeMesh(`conduit_pipe_top_${ci + 1}`, pipeGeo, matSteel));
      animGroup.add(pipeMesh);
      pipeGeo.dispose();

      const flange = makeMesh(`conduit_flange_top_${ci + 1}`, flangeGeo, matTrim);
      flange.rotation.x = Math.PI * 0.5;
      flange.position.set(cx, L.panelH * 0.5 + 0.125 * S, 0.010 * S);
      animGroup.add(flange);
    }

    const botGland = makeMesh('conduit_gland_bot', glandGeo, matBrass);
    botGland.position.set(0, -L.panelH * 0.5 - 0.010 * S, L.panelD * 0.48);
    animGroup.add(botGland);

    const botPipePts = [
      [0, -L.panelH * 0.5 + 0.010 * S, L.panelD * 0.48],
      [0, -L.panelH * 0.5 - 0.075 * S, L.panelD * 0.48],
      [0, -L.panelH * 0.5 - 0.112 * S, L.panelD * 0.24],
      [0, -L.panelH * 0.5 - 0.112 * S, 0.006 * S]
    ];
    const botPipeGeo = makeTaperedTube(botPipePts, L.rConduit * 1.12, 14, 10, { profile: 'round', capEnds: true });
    const botPipeMesh = markNamedPart(makeMesh('conduit_pipe_bot', botPipeGeo, matSteel));
    animGroup.add(botPipeMesh);
    botPipeGeo.dispose();

    const botFlange = makeMesh('conduit_flange_bot', flangeGeo, matTrim);
    botFlange.rotation.x = Math.PI * 0.5;
    botFlange.position.set(0, -L.panelH * 0.5 - 0.112 * S, 0.010 * S);
    animGroup.add(botFlange);

    glandGeo.dispose();
    flangeGeo.dispose();
  }

  // 4. Hinged access door (door_l_pivot on -X edge, swings outward around -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.panelW * 0.5, 0, L.panelD], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.92, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW, L.panelH, L.doorThick, 0.012 * S, 2, smoothVal));
  const doorMesh = markNamedPart(makeMesh('panel_door', doorGeo, matHousing));
  doorMesh.position.set(L.panelW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  // Inner rubber gasket rim on door back (-Z face)
  const gasketGeo = makeRecessedPanel(L.panelW * 0.90, L.panelH * 0.90, 0.010 * S, 0.018 * S, 0.007 * S, 0.003 * S, { upAxis: '-z' });
  const gasketMesh = makeMesh('door_inner_gasket', gasketGeo, matRubber);
  gasketMesh.position.set(L.panelW * 0.5, 0, -0.002 * S);
  doorOffset.add(gasketMesh);
  gasketGeo.dispose();

  // Outer door rotary latch handle & stamped ventilation louvers
  const latchBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028 * S, 0.044 * S], [0.028 * S, 0.044 * S], [0.028 * S, -0.044 * S], [-0.028 * S, -0.044 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const latchBase = makeMesh('door_latch_base', latchBaseGeo, matTrim);
  latchBase.position.set(L.panelW - 0.062 * S, 0, L.doorThick + 0.006 * S);
  doorOffset.add(latchBase);
  latchBaseGeo.dispose();

  const latchBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.072 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const latchBar = markNamedPart(makeMesh('door_latch_handle', latchBarGeo, matSteel));
  latchBar.position.set(L.panelW - 0.062 * S, 0, L.doorThick + 0.022 * S);
  doorOffset.add(latchBar);
  latchBarGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW * 0.62, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  for (const [li, ly] of [-L.panelH * 0.34, -L.panelH * 0.28, L.panelH * 0.34].entries()) {
    const louver = makeMesh(`door_louver_${li + 1}`, louverGeo, matTrim);
    louver.position.set(L.panelW * 0.46, ly, L.doorThick + 0.005 * S);
    doorOffset.add(louver);
  }
  louverGeo.dispose();

  // Outer door high-voltage hazard stencil decal (+Z face)
  const matHazardDecal = makeCanvasDecal('mat_door_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, 34);
    ctx2d.fillRect(0, h - 34, w, 34);
    ctx2d.fillStyle = '#1E232A';
    for (let sx = -32; sx < w + 32; sx += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 20, 0); ctx2d.lineTo(sx + 6, 34); ctx2d.lineTo(sx - 14, 34);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - 34); ctx2d.lineTo(sx + 20, h - 34); ctx2d.lineTo(sx + 6, h); ctx2d.lineTo(sx - 14, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 56);
    ctx2d.lineTo(w * 0.72, 166);
    ctx2d.lineTo(w * 0.28, 166);
    ctx2d.closePath();
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fill();
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E232A';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.52, 82);
    ctx2d.lineTo(w * 0.44, 126);
    ctx2d.lineTo(w * 0.52, 126);
    ctx2d.lineTo(w * 0.47, 156);
    ctx2d.lineTo(w * 0.58, 116);
    ctx2d.lineTo(w * 0.50, 116);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, 206, w - 32);
  }, { width: 256, height: 256, roughness: 0.46, metalness: 0.06 });

  mountSurfaceDecal('door_hazard_placard', doorMesh, matHazardDecal, [L.panelW * 0.56, L.panelW * 0.56], {
    face: '+z',
    offsetUV: [-0.02 * S, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // Inner door wiring schematic decal (-Z face, visible when open)
  const matSchematicDecal = makeCanvasDecal('mat_door_schematic_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EAE4D3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A3038';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2A3038';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('WIRE MAP // BUS-04', 18, 36, w - 36);
    const rowColors = ['#D93B4B', '#2F6FD6', '#D49A24', '#2F9E44'];
    for (let r = 0; r < 4; r++) {
      const ry = 70 + r * 42;
      ctx2d.strokeStyle = rowColors[r];
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(26, ry);
      ctx2d.lineTo(w - 26, ry);
      ctx2d.stroke();
      ctx2d.fillStyle = '#2A3038';
      ctx2d.font = 'bold 16px monospace';
      ctx2d.fillText(`CH-${r + 1}`, 26, ry - 10, 72);
    }
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.02 });

  mountSurfaceDecal('door_inner_schematic', doorMesh, matSchematicDecal, [L.panelW * 0.62, L.panelH * 0.54], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // 5. Sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0, -0.06 * S, L.boardFrontZ + 0.025 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.panelH * 0.5, L.panelD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', doorOffset, [L.panelW * 0.5, 0, L.doorThick + 0.006 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(housingMesh, {
    name: 'col_panel_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(doorMesh, {
    name: 'col_panel_door',
    type: 'box',
    parentNode: doorOffset,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}