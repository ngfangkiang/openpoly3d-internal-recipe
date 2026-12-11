// Asset: airport_security_gate | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Walk-through airport metal detector archway with hinged barrier flap, zone LEDs, and optional side tray station.
export const meta = {
  id: 'airport_security_gate',
  name: 'Airport Security Gate',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.98,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'security_scanner', 'hinged_barrier', 'status_indicator', 'customizable_colorway'],
  sceneTags: ['airport', 'security', 'gate', 'metal_detector', 'checkpoint', 'scanner', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center floor passage inside the scanner archway for passenger trigger or status VFX',
    top_stack: 'Top center of the overhead scanner header for auxiliary camera, beacon, or signage',
    slot_1: 'Side inspection tray station surface for personal items bin, wand, or badge reader'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'intl_terminal',
      options: ['intl_terminal', 'aviation_navy', 'customs_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    passageWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.72,
      max: 1.12,
      step: 0.04
    },
    hasTraySideStation: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'International Terminal Gate',
      values: { colorway: 'intl_terminal', accentColor: '', passageWidth: 0.86, hasTraySideStation: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lane Archway',
      values: { colorway: 'aviation_navy', accentColor: '', passageWidth: 0.72, hasTraySideStation: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Accessible Checkpoint',
      values: { colorway: 'customs_amber', accentColor: '', passageWidth: 1.12, hasTraySideStation: true, openAmount: 0.4, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Alert Screening',
      values: { colorway: 'aviation_navy', accentColor: '#FF3B6B', passageWidth: 0.92, hasTraySideStation: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Express Lane',
      values: { colorway: 'intl_terminal', accentColor: '#00E5FF', passageWidth: 1.0, hasTraySideStation: false, openAmount: 0.9, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'baggage_xray_conveyor',
    'retractable_belt_stanchion',
    'security_tray_stack',
    'handheld_metal_wand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['intl_terminal', 'aviation_navy', 'customs_amber'], 'intl_terminal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const passageWidth = clamp(options.passageWidth, 0.72, 1.12, 0.86);
  const hasTraySideStation = options.hasTraySideStation !== undefined ? Boolean(options.hasTraySideStation) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, passageWidth, hasTraySideStation, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    intl_terminal: { body: '#DCE3EC', trim: '#3A4352', metal: '#B8C4D0', tray: '#2F6FD6', accent: '#3FB950', rubber: '#282D36' },
    aviation_navy: { body: '#2E4566', trim: '#1E2736', metal: '#C4D0DC', tray: '#4E5D73', accent: '#00E5FF', rubber: '#22262E' },
    customs_amber: { body: '#CFD6DF', trim: '#3B3F47', metal: '#D4A24C', tray: '#3B4A5E', accent: '#FF9E2C', rubber: '#262A30' }
  };
  const pal = PALETTES[colorway] || PALETTES.intl_terminal;
  const ledHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const passW = passageWidth * S;
  const pillarW = 0.22 * S;
  const pillarH = 1.98 * S;
  const pillarD = 0.62 * S;
  const pillarCenterX = passW * 0.5 + pillarW * 0.5;
  const totalW = passW + pillarW * 2;
  const headerH = 0.28 * S;
  const headerD = pillarD + 0.04 * S;
  const headerY = pillarH + headerH * 0.5 - 0.015 * S;
  const totalH = pillarH + headerH - 0.015 * S;
  const matH = 0.022 * S;
  const barrierY = 0.94 * S;
  const hingeX = passW * 0.5 - 0.01 * S;
  const hingeZ = pillarD * 0.5 + 0.04 * S;
  const armLen = passW - 0.055 * S;
  const tableW = 0.44 * S;
  const tableH = 0.80 * S;
  const tableD = 0.58 * S;
  const tableCenterX = -(pillarCenterX + pillarW * 0.5 + tableW * 0.5 + 0.01 * S);

  const L = strictLayout({
    S, passW, pillarW, pillarH, pillarD, pillarCenterX, totalW,
    headerH, headerD, headerY, totalH, matH,
    barrierY, hingeX, hingeZ, armLen,
    tableW, tableH, tableD, tableCenterX,
    smoothness: clamp(roleProfile.smoothness, 2.15, 2.6, 2.35)
  });

  const matBody = makeMat('mat_gate_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_gate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.22
  });
  const matMetal = makeMat('mat_gate_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_gate_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matTray = makeMat('mat_gate_tray', 'cloth_accent', {
    color: pal.tray, roughness: 0.46, metalness: 0.04
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: '#9AD8F5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matLed = makeMat('mat_gate_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.38,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.intl_terminal;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_gate_body) matByName.mat_gate_body.color.set(p.body);
    if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
    if (matByName.mat_gate_metal) matByName.mat_gate_metal.color.set(p.metal);
    if (matByName.mat_gate_tray) matByName.mat_gate_tray.color.set(p.tray);
    if (matByName.mat_gate_led) {
      matByName.mat_gate_led.color.set(gHex);
      setDayEmissive(matByName.mat_gate_led, gHex, 0.38);
      setNightEmissive(matByName.mat_gate_led, gHex, 1.55);
    }
    if (matByName.mat_gate_front_screen) {
      setDayEmissive(matByName.mat_gate_front_screen, gHex, 0.24);
      setNightEmissive(matByName.mat_gate_front_screen, gHex, 1.25);
    }
    if (matByName.mat_gate_rear_screen) {
      setDayEmissive(matByName.mat_gate_rear_screen, gHex, 0.20);
      setNightEmissive(matByName.mat_gate_rear_screen, gHex, 1.10);
    }
  });

  // Floor threshold mat + directional decal
  const floorMatGeo = makeRoundedBox(L.passW + 0.04 * S, L.matH, L.pillarD + 0.14 * S, 0.008 * S, 2, L.smoothness);
  const floorMatMesh = markNamedPart(makeMesh('gate_floor_mat', floorMatGeo, matRubber));
  floorMatMesh.position.set(0, L.matH * 0.5, 0);
  animGroup.add(floorMatMesh);
  floorMatGeo.dispose();

  const matFloorDecal = makeCanvasDecal('mat_gate_floor_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.20);
    ctx2d.lineTo(w * 0.72, h * 0.48);
    ctx2d.lineTo(w * 0.59, h * 0.48);
    ctx2d.lineTo(w * 0.59, h * 0.78);
    ctx2d.lineTo(w * 0.41, h * 0.78);
    ctx2d.lineTo(w * 0.41, h * 0.48);
    ctx2d.lineTo(w * 0.28, h * 0.48);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.78, metalness: 0.02 });
  mountSurfaceDecal('gate_floor_arrow_decal', floorMatMesh, matFloorDecal, [L.passW * 0.62, L.pillarD * 0.72], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Twin side scanner pillars + heavy floor feet + zone LED bars + inner coil panels
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.028 * S, 2, L.smoothness));
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.07 * S, 0.055 * S, L.pillarD + 0.10 * S, 0.014 * S, 2, 2.4));
  const cornerGuardGeo = makeRoundedBox(L.pillarW + 0.018 * S, 0.22 * S, 0.052 * S, 0.012 * S, 1, 2.4);
  const coilPanelGeo = makeRoundedBox(0.018 * S, L.pillarH * 0.78, L.pillarD * 0.68, 0.006 * S, 1, 2.5);
  const ledFrameGeo = makeRoundedBox(0.044 * S, L.pillarH * 0.74, 0.024 * S, 0.006 * S, 1, 2.5);
  const ledSegGeo = makeRoundedBox(0.024 * S, 0.24 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.018 * S, 6);

  const pillarMeshes = [];
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.pillarCenterX;

    const foot = makeMesh(`gate_foot_${tag}`, footGeo, matTrim);
    foot.position.set(px, 0.0275 * S, 0);
    animGroup.add(foot);

    const pillar = markNamedPart(makeMesh(`gate_pillar_${tag}`, pillarGeo, matBody));
    pillar.position.set(px, 0.045 * S + L.pillarH * 0.5, 0);
    animGroup.add(pillar);
    pillarMeshes.push(pillar);

    for (const sz of [-1, 1]) {
      const guard = makeMesh(`gate_bumper_${tag}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matRubber);
      guard.position.set(px, 0.18 * S, sz * (L.pillarD * 0.5 - 0.012 * S));
      animGroup.add(guard);

      const ledFrame = makeMesh(`gate_led_frame_${tag}_${sz > 0 ? 'f' : 'b'}`, ledFrameGeo, matTrim);
      ledFrame.position.set(px, 0.045 * S + L.pillarH * 0.52, sz * (L.pillarD * 0.5 + 0.006 * S));
      animGroup.add(ledFrame);

      for (let zi = 0; zi < 3; zi++) {
        const segY = 0.50 * S + zi * 0.44 * S;
        const ledSeg = makeMesh(`gate_zone_led_${tag}_${sz > 0 ? 'f' : 'b'}_${zi + 1}`, ledSegGeo, matLed, false);
        ledSeg.position.set(px, segY, sz * (L.pillarD * 0.5 + 0.015 * S));
        animGroup.add(ledSeg);
      }

      for (const bx of [-1, 1]) {
        const bolt = makeMesh(`gate_anchor_bolt_${tag}_${sz > 0 ? 'f' : 'b'}_${bx > 0 ? 'o' : 'i'}`, boltGeo, matMetal);
        bolt.position.set(px + bx * (L.pillarW * 0.48), 0.062 * S, sz * (L.pillarD * 0.48));
        animGroup.add(bolt);
      }
    }

    const coilPanel = makeMesh(`gate_coil_panel_${tag}`, coilPanelGeo, matTrim);
    coilPanel.position.set(px - sgn * (L.pillarW * 0.5 + 0.003 * S), 0.045 * S + L.pillarH * 0.5, 0);
    animGroup.add(coilPanel);
  }
  pillarGeo.dispose(); footGeo.dispose(); cornerGuardGeo.dispose();
  coilPanelGeo.dispose(); ledFrameGeo.dispose(); ledSegGeo.dispose(); boltGeo.dispose();

  // Overhead scanner header bridge + front/rear recessed displays + top beacon & service hatch
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.06 * S, L.headerH, L.headerD, 0.032 * S, 2, L.smoothness));
  const headerMesh = markNamedPart(makeMesh('gate_header_bridge', headerGeo, matBody));
  headerMesh.position.set(0, L.headerY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const collarGeo = makeRoundedBox(L.totalW + 0.08 * S, 0.038 * S, L.headerD + 0.02 * S, 0.012 * S, 1, 2.5);
  const collarMesh = makeMesh('gate_header_collar', collarGeo, matTrim);
  collarMesh.position.set(0, L.pillarH + 0.005 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const screenW = Math.min(L.passW * 0.84, 0.82 * S);
  const screenH = L.headerH * 0.62;
  const frontBezelGeo = makeRecessedPanel(screenW + 0.06 * S, screenH + 0.045 * S, 0.038 * S, 0.026 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
  const frontBezel = markNamedPart(makeMesh('gate_front_display_bezel', frontBezelGeo, matTrim));
  frontBezel.position.set(0, L.headerY + 0.005 * S, L.headerD * 0.5 + 0.006 * S);
  animGroup.add(frontBezel);
  frontBezelGeo.dispose();

  const matFrontScreen = makeCanvasDecal('mat_gate_front_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = ledHex;
    ctx2d.beginPath();
    ctx2d.arc(62, h * 0.5, 24, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SECURITY CHECK', 106, h * 0.36, w - 132);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('PROCEED / CLEAR', 106, h * 0.70, w - 132);
  }, {
    width: 512, height: 192, transparent: false, roughness: 0.22, metalness: 0.05,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  mountSurfaceDecal('gate_front_screen_decal', frontBezel, matFrontScreen, [screenW, screenH], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.020 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(screenW + 0.01 * S, screenH + 0.01 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const screenGlass = makeMesh('gate_front_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.headerY + 0.005 * S, L.headerD * 0.5 + 0.022 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // Rear recessed status panel & cooling louvers for back-3/4 detail
  const rearBezelGeo = makeRecessedPanel(screenW * 0.72, screenH + 0.03 * S, 0.034 * S, 0.022 * S, 0.018 * S, 0.007 * S, { upAxis: '-z' });
  const rearBezel = makeMesh('gate_rear_status_bezel', rearBezelGeo, matTrim);
  rearBezel.position.set(0, L.headerY + 0.005 * S, -(L.headerD * 0.5 + 0.004 * S));
  animGroup.add(rearBezel);
  rearBezelGeo.dispose();

  const matRearScreen = makeCanvasDecal('mat_gate_rear_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121926';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E7F96';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ZONE SCANNER 04', w * 0.5, h * 0.34, w - 40);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 36px sans-serif';
    ctx2d.fillText('ONLINE // 100%', w * 0.5, h * 0.70, w - 40);
  }, {
    width: 384, height: 160, transparent: false, roughness: 0.28, metalness: 0.06,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });
  mountSurfaceDecal('gate_rear_screen_decal', rearBezel, matRearScreen, [screenW * 0.64, screenH * 0.88], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.016 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Top beacon dome, service hatch & cable glands for top-down detail
  const rBeacon = 0.068 * S;
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [rBeacon * 1.18, 0], [rBeacon * 1.15, 0.032 * S], [rBeacon * 0.92, 0.052 * S], [0, 0.052 * S]
  ], 14);
  const beaconBase = makeMesh('gate_top_beacon_base', beaconBaseGeo, matTrim);
  beaconBase.position.set(L.pillarCenterX * 0.52, L.totalH - 0.008 * S, 0);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [rBeacon * 0.88, 0], [rBeacon * 0.88, 0.048 * S], [rBeacon * 0.62, 0.088 * S], [0, 0.102 * S]
  ], 14);
  const beaconDome = markNamedPart(makeMesh('gate_top_beacon_dome', beaconDomeGeo, matLed, false));
  beaconDome.position.set(L.pillarCenterX * 0.52, L.totalH + 0.036 * S, 0);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const topHatchGeo = makeRoundedBox(0.36 * S, 0.022 * S, 0.28 * S, 0.008 * S, 1, 2.5);
  const topHatch = makeMesh('gate_top_service_hatch', topHatchGeo, matMetal);
  topHatch.position.set(-L.pillarCenterX * 0.34, L.totalH + 0.004 * S, -0.02 * S);
  animGroup.add(topHatch);
  topHatchGeo.dispose();

  // Rear vertical power conduit down right pillar into floor junction box
  const conduitX = -(L.pillarCenterX + 0.01 * S);
  const conduitZ = -(L.pillarD * 0.5 + 0.024 * S);
  const conduitGeo = makeTaperedTube([
    [conduitX, L.pillarH - 0.04 * S, conduitZ + 0.02 * S],
    [conduitX, L.pillarH - 0.10 * S, conduitZ],
    [conduitX, 0.18 * S, conduitZ],
    [conduitX, 0.08 * S, conduitZ + 0.02 * S]
  ], 0.018 * S, 14, 8, { capEnds: true });
  const conduitMesh = makeMesh('gate_rear_conduit', conduitGeo, matMetal);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const jBoxGeo = makeRoundedBox(0.11 * S, 0.12 * S, 0.075 * S, 0.012 * S, 1, 2.5);
  const jBox = makeMesh('gate_rear_junction_box', jBoxGeo, matTrim);
  jBox.position.set(conduitX, 0.11 * S, -(L.pillarD * 0.5 + 0.022 * S));
  animGroup.add(jBox);
  jBoxGeo.dispose();

  // Hinged barrier arm / security swing flap (Zeroed Rest Pose + Offset Group)
  const hingeHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.18 * S, 0.11 * S, 0.018 * S, 2, 2.4));
  const hingeHousing = markNamedPart(makeMesh('gate_hinge_housing', hingeHousingGeo, matTrim));
  hingeHousing.position.set(L.hingeX + 0.03 * S, L.barrierY, L.pillarD * 0.5 + 0.025 * S);
  animGroup.add(hingeHousing);
  hingeHousingGeo.dispose();

  const barrierPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, L.barrierY, L.hingeZ], {
    role: 'barrier_gate',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 95] },
    defaultOpenRatio: openAmount
  }));
  const barrierOffset = makeOffsetGroup(barrierPivot, 'door_l_offset', { rot: [0, openAmount * 1.48, 0] });

  const knuckleGeo = makeLatheProfile([
    [0, -0.055 * S], [0.034 * S, -0.055 * S], [0.038 * S, -0.035 * S],
    [0.038 * S, 0.035 * S], [0.034 * S, 0.055 * S], [0, 0.055 * S]
  ], 12);
  const knuckle = makeMesh('gate_barrier_knuckle', knuckleGeo, matMetal);
  barrierOffset.add(knuckle);
  knuckleGeo.dispose();

  const boomGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armLen, 0.052 * S, 0.044 * S, 0.014 * S, 2, 2.4));
  const boomMesh = markNamedPart(makeMesh('gate_barrier_boom', boomGeo, matMetal));
  boomMesh.position.set(-L.armLen * 0.5, 0, 0);
  barrierOffset.add(boomMesh);
  boomGeo.dispose();

  const tipGeo = makeRoundedBox(0.055 * S, 0.060 * S, 0.052 * S, 0.018 * S, 2, 2.2);
  const tipMesh = makeMesh('gate_barrier_tip', tipGeo, matRubber);
  tipMesh.position.set(-L.armLen, 0, 0);
  barrierOffset.add(tipMesh);
  tipGeo.dispose();

  const flapW = L.armLen * 0.84;
  const flapH = 0.26 * S;
  const flapGeo = makeRoundedBox(flapW, flapH, 0.016 * S, 0.006 * S, 1, 2.4);
  const flapMesh = markNamedPart(makeMesh('gate_barrier_flap', flapGeo, matGlass, false));
  flapMesh.position.set(-L.armLen * 0.5, -(flapH * 0.5 + 0.020 * S), 0);
  barrierOffset.add(flapMesh);
  flapGeo.dispose();

  const matFlapDecal = makeCanvasDecal('mat_gate_flap_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#D93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, h * 0.36, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(w * 0.5 - h * 0.22, h * 0.5 - h * 0.06, h * 0.44, h * 0.12);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.04 });
  mountSurfaceDecal('gate_barrier_stop_decal', flapMesh, matFlapDecal, [flapW * 0.48, flapH * 0.72], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: barrierOffset
  });

  // Opposite-side magnetic receiver catch bumper
  const catchGeo = makeRoundedBox(0.075 * S, 0.13 * S, 0.085 * S, 0.014 * S, 1, 2.4);
  const catchMesh = makeMesh('gate_catch_bumper', catchGeo, matTrim);
  catchMesh.position.set(-L.hingeX - 0.018 * S, L.barrierY, L.hingeZ - 0.01 * S);
  animGroup.add(catchMesh);
  catchGeo.dispose();

  const catchLed = makeMesh('gate_catch_led', new THREE.SphereGeometry(0.016 * S, 8, 6), matLed, false);
  catchLed.position.set(-L.hingeX - 0.018 * S, L.barrierY + 0.042 * S, L.hingeZ + 0.032 * S);
  animGroup.add(catchLed);

  // Optional side inspection tray station + nested bins + operator console
  const trayNodes = [];
  if (hasTraySideStation) {
    const tableTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, 0.046 * S, L.tableD, 0.014 * S, 2, 2.4));
    const tableTop = markNamedPart(makeMesh('tray_station_top', tableTopGeo, matMetal));
    tableTop.position.set(L.tableCenterX, L.tableH, 0);
    animGroup.add(tableTop);
    trayNodes.push(tableTop);
    tableTopGeo.dispose();

    const lipGeo = makeRoundedBox(L.tableW - 0.04 * S, 0.024 * S, 0.020 * S, 0.006 * S, 1, 2.4);
    for (const sz of [-1, 1]) {
      const lip = makeMesh(`tray_station_rail_${sz > 0 ? 'f' : 'b'}`, lipGeo, matTrim);
      lip.position.set(L.tableCenterX, L.tableH + 0.028 * S, sz * (L.tableD * 0.5 - 0.022 * S));
      animGroup.add(lip);
      trayNodes.push(lip);
    }
    lipGeo.dispose();

    const legX = L.tableCenterX - L.tableW * 0.36;
    for (const sz of [-1, 1]) {
      const lz = sz * (L.tableD * 0.36);
      const leg = makeStrutBetween(`tray_leg_${sz > 0 ? 'f' : 'b'}`, [legX, 0.02 * S, lz], [legX, L.tableH - 0.01 * S, lz], 0.020 * S, matTrim, {
        embed: 0.015 * S, parent: animGroup
      });
      trayNodes.push(leg);

      const brace = makeStrutBetween(
        `tray_brace_${sz > 0 ? 'f' : 'b'}`,
        [-(L.pillarCenterX + L.pillarW * 0.45), L.tableH - 0.14 * S, lz],
        [legX, L.tableH - 0.02 * S, lz],
        0.015 * S,
        matTrim,
        { embed: 0.015 * S, parent: animGroup }
      );
      trayNodes.push(brace);
    }

    const binGeo = makeRecessedPanel(0.32 * S, 0.095 * S, 0.42 * S, 0.024 * S, 0.072 * S, 0.008 * S, { upAxis: '+y' });
    const bin1 = markNamedPart(makeMesh('security_tray_bin_1', binGeo, matTray));
    bin1.position.set(L.tableCenterX, L.tableH + 0.023 * S + 0.0475 * S, 0.02 * S);
    animGroup.add(bin1);
    trayNodes.push(bin1);

    const bin2 = makeMesh('security_tray_bin_2', binGeo, matTray);
    bin2.position.set(L.tableCenterX - 0.012 * S, L.tableH + 0.023 * S + 0.092 * S, -0.018 * S);
    bin2.rotation.y = 0.07;
    animGroup.add(bin2);
    trayNodes.push(bin2);
    binGeo.dispose();

    const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.24 * S, 0.18 * S, 0.012 * S, 1, 2.4));
    const opConsole = markNamedPart(makeMesh('operator_keypad_console', consoleGeo, matTrim));
    opConsole.position.set(-(L.pillarCenterX + L.pillarW * 0.5 + 0.022 * S), 1.32 * S, 0.04 * S);
    animGroup.add(opConsole);
    trayNodes.push(opConsole);
    consoleGeo.dispose();

    const matKeypadDecal = makeCanvasDecal('mat_gate_keypad_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#18202C';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = ledHex;
      ctx2d.fillRect(16, 16, w - 32, 34);
      ctx2d.fillStyle = '#B8C4D0';
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          ctx2d.fillRect(20 + c * 32, 66 + r * 30, 22, 20);
        }
      }
    }, { width: 128, height: 192, transparent: false, roughness: 0.34, metalness: 0.10 });
    mountSurfaceDecal('operator_keypad_decal', opConsole, matKeypadDecal, [0.14 * S, 0.19 * S], {
      face: '-x',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }

  // Standard sockets
  addSocket('interior_socket', animGroup, [0, L.matH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [
    hasTraySideStation ? L.tableCenterX : -(L.pillarCenterX + L.pillarW * 0.5 + 0.06 * S),
    hasTraySideStation ? L.tableH + 0.14 * S : 1.15 * S,
    0
  ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });

  // Analytical colliders (open passage archway + optional side tray station)
  addAutoCollider(pillarMeshes[0], { name: 'col_gate_pillar_r', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(pillarMeshes[1], { name: 'col_gate_pillar_l', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(headerMesh, { name: 'col_gate_header', type: 'box', parentNode: animGroup, layer: 'prop' });
  if (hasTraySideStation && trayNodes.length > 0) {
    addAutoCollider(trayNodes, { name: 'col_tray_station', type: 'box', parentNode: animGroup, layer: 'prop' });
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