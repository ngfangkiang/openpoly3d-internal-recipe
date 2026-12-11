// Asset: electrical_breaker_box | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted industrial breaker panel with hinged inspection door, main disconnect lever, and conduit kit.

export const meta = {
  id: 'electrical_breaker_box',
  name: 'Electrical Breaker Box',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_wall',
    'openable_container',
    'switchable_trigger',
    'power_source',
    'customizable_colorway'
  ],
  sceneTags: ['electrical', 'breaker', 'panel', 'switch', 'industrial', 'trigger', 'utility', 'power'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside breaker panel cavity for fuse cartridges, jumper modules, or fault VFX',
    top_stack: 'Upper conduit entry port for overhead electrical pipe routing',
    slot_1: 'Lower conduit gland port for bottom feeder cable or pipe connection'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_slate',
      options: ['industrial_slate', 'safety_yellow', 'emergency_red']
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.46,
      max: 0.66,
      step: 0.04
    },
    breakerRows: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasConduitPipes: {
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
      label: 'Industrial Service Panel',
      values: {
        colorway: 'industrial_slate',
        boxWidth: 0.54,
        breakerRows: 6,
        hasConduitPipes: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Sub-Panel',
      values: {
        colorway: 'industrial_slate',
        boxWidth: 0.46,
        breakerRows: 4,
        hasConduitPipes: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Heavy Utility Mainframe',
      values: {
        colorway: 'safety_yellow',
        boxWidth: 0.66,
        breakerRows: 8,
        hasConduitPipes: true,
        openAmount: 0.7,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Live Fault Inspection',
      values: {
        colorway: 'emergency_red',
        boxWidth: 0.58,
        breakerRows: 6,
        hasConduitPipes: true,
        openAmount: 0.8,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Flush Hazard Box',
      values: {
        colorway: 'safety_yellow',
        boxWidth: 0.62,
        breakerRows: 4,
        hasConduitPipes: false,
        openAmount: 0.4,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'wall_conduit_junction',
    'industrial_power_lever',
    'emergency_strobe_beacon',
    'heavy_insulated_cable_reel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_slate', 'safety_yellow', 'emergency_red'], 'industrial_slate');
  const boxWidth = clamp(options.boxWidth, 0.46, 0.66, 0.54);
  const breakerRows = clampInt(options.breakerRows, 4, 8, 6);
  const hasConduitPipes = options.hasConduitPipes !== undefined ? Boolean(options.hasConduitPipes) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    boxWidth,
    breakerRows,
    hasConduitPipes,
    openAmount,
    nightMode,
    scale: scaleVal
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
    industrial_slate: {
      body: '#68737E',
      trim: '#353C45',
      steel: '#B2BECB',
      danger: '#D63B3B',
      ledOk: '#3FB950',
      ledWarn: '#FF9E2C'
    },
    safety_yellow: {
      body: '#D9A630',
      trim: '#343A42',
      steel: '#AEB9C4',
      danger: '#C93B3B',
      ledOk: '#3FB950',
      ledWarn: '#FF4D3D'
    },
    emergency_red: {
      body: '#B83A3A',
      trim: '#2E343C',
      steel: '#BCC6D1',
      danger: '#E8B838',
      ledOk: '#00E5FF',
      ledWarn: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_slate;

  const S = scaleVal;
  const backplateD = 0.016 * S;
  const boxW = boxWidth * S;
  const boxH = (0.64 + (breakerRows - 4) * 0.048) * S;
  const boxD = 0.21 * S;
  const wallThick = 0.030 * S;
  const recessDepth = boxD - 0.036 * S;
  const cavityBackZ = backplateD + boxD - recessDepth;
  const doorThick = 0.026 * S;
  const doorHingeX = boxW * 0.5;
  const doorHingeZ = backplateD + boxD;
  const rConduit = 0.026 * S;
  const rHinge = 0.013 * S;
  const rLed = 0.012 * S;
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S,
    backplateD,
    boxW,
    boxH,
    boxD,
    wallThick,
    recessDepth,
    cavityBackZ,
    doorThick,
    doorHingeX,
    doorHingeZ,
    rConduit,
    rHinge,
    rLed,
    smooth,
    breakerRows,
    hasConduitPipes
  });

  const matBody = makeMat('mat_breaker_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.28,
    hdrMetalness: 0.54,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_breaker_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.58,
    metalness: 0.34,
    hdrMetalness: 0.64
  });
  const matSteel = makeMat('mat_breaker_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matCopper = makeMat('mat_breaker_copper', 'metal_hardware', {
    color: '#D48A4C',
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_breaker_rubber', 'secondary_trim', {
    color: '#252930',
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matPlastic = makeMat('mat_breaker_plastic', 'secondary_trim', {
    color: '#2B313B',
    roughness: 0.48,
    metalness: 0.04
  });
  const matDanger = makeMat('mat_breaker_danger', 'cloth_accent', {
    color: pal.danger,
    roughness: 0.36,
    metalness: 0.06
  });
  const matWireGreen = makeMat('mat_breaker_wire_ground', 'cloth_accent', {
    color: '#3B8C5A',
    roughness: 0.62,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_breaker_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLedOk = makeMat('mat_breaker_led_ok', 'emissive_core', {
    color: pal.ledOk,
    roughness: 0.12,
    metalness: 0.10,
    emissive: pal.ledOk,
    emissiveIntensity: nightMode ? 1.50 : 0.32,
    dayEmissive: pal.ledOk,
    dayEmissiveIntensity: 0.32,
    nightEmissive: pal.ledOk,
    nightEmissiveIntensity: 1.50
  });
  const matLedWarn = makeMat('mat_breaker_led_warn', 'emissive_core', {
    color: pal.ledWarn,
    roughness: 0.12,
    metalness: 0.10,
    emissive: pal.ledWarn,
    emissiveIntensity: nightMode ? 1.65 : 0.20,
    dayEmissive: pal.ledWarn,
    dayEmissiveIntensity: 0.20,
    nightEmissive: pal.ledWarn,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_slate;
    if (matByName.mat_breaker_body) matByName.mat_breaker_body.color.set(p.body);
    if (matByName.mat_breaker_trim) matByName.mat_breaker_trim.color.set(p.trim);
    if (matByName.mat_breaker_steel) matByName.mat_breaker_steel.color.set(p.steel);
    if (matByName.mat_breaker_danger) matByName.mat_breaker_danger.color.set(p.danger);
    if (matByName.mat_breaker_led_ok) {
      matByName.mat_breaker_led_ok.color.set(p.ledOk);
      setDayEmissive(matByName.mat_breaker_led_ok, p.ledOk, 0.32);
      setNightEmissive(matByName.mat_breaker_led_ok, p.ledOk, 1.50);
    }
    if (matByName.mat_breaker_led_warn) {
      matByName.mat_breaker_led_warn.color.set(p.ledWarn);
      setDayEmissive(matByName.mat_breaker_led_warn, p.ledWarn, 0.20);
      setNightEmissive(matByName.mat_breaker_led_warn, p.ledWarn, 1.65);
    }
  });

  // --- Back Wall Mounting Plate & Corner Anchor Ears (z = 0 flush) ---
  const backplateGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.boxW + 0.036 * S, L.boxH + 0.036 * S, L.backplateD, 0.006 * S, 1, 2.8)
  );
  const backplateMesh = markNamedPart(makeMesh('breaker_backplate', backplateGeo, matTrim));
  backplateMesh.position.set(0, 0, L.backplateD * 0.5);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, L.backplateD + 0.008 * S, 0.008 * S, 1, 2.6));
  const boltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const ear = makeMesh(`mount_ear_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, earGeo, matSteel);
      ear.position.set(sx * (L.boxW * 0.5 + 0.022 * S), sy * (L.boxH * 0.5 - 0.042 * S), (L.backplateD + 0.008 * S) * 0.5);
      animGroup.add(ear);

      const bolt = makeMesh(`mount_bolt_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(sx * (L.boxW * 0.5 + 0.028 * S), sy * (L.boxH * 0.5 - 0.042 * S), L.backplateD + 0.010 * S);
      animGroup.add(bolt);
    }
  }
  earGeo.dispose();

  // Rear ventilation stiffening ribs for back_34 detail
  const rearRibGeo = makeRoundedBox(L.boxW * 0.72, 0.024 * S, 0.008 * S, 0.003 * S, 1, 2.8);
  for (const [ri, ry] of [-0.24, 0, 0.24].entries()) {
    const rib = makeMesh(`rear_stiffener_${ri + 1}`, rearRibGeo, matSteel);
    rib.position.set(0, L.boxH * ry, 0.004 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  // --- Main Hollow Enclosure Cabinet (+Z Recessed Cavity) ---
  const cabinetGeo = makeRecessedPanel(
    L.boxW, L.boxH, L.boxD,
    L.wallThick, L.recessDepth, 0.014 * S,
    { upAxis: '+z' }
  );
  const cabinetMesh = markNamedPart(makeMesh('breaker_cabinet', cabinetGeo, matBody));
  cabinetMesh.position.set(0, 0, L.backplateD + L.boxD * 0.5);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  // Rubber perimeter gasket inset inside front lip
  const gasketW = L.boxW - L.wallThick * 0.85;
  const gasketH = L.boxH - L.wallThick * 0.85;
  const gasketPts = [
    [-gasketW * 0.5, -gasketH * 0.5, 0],
    [gasketW * 0.5, -gasketH * 0.5, 0],
    [gasketW * 0.5, gasketH * 0.5, 0],
    [-gasketW * 0.5, gasketH * 0.5, 0]
  ];
  const gasketGeo = makeTaperedTube(gasketPts, 0.006 * S, 16, 6, { closed: true, profile: 'rect' });
  const gasketMesh = makeMesh('cabinet_rubber_gasket', gasketGeo, matRubber);
  gasketMesh.position.set(0, 0, L.doorHingeZ - 0.002 * S);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // --- Interior Electrical Chassis, Busbars & Circuit Breakers ---
  const innerW = L.boxW - L.wallThick * 2.15;
  const innerH = L.boxH - L.wallThick * 2.15;
  const backplaneInnerGeo = makeRoundedBox(innerW, innerH, 0.014 * S, 0.004 * S, 1, 2.8);
  const backplaneInner = markNamedPart(makeMesh('interior_chassis_plate', backplaneInnerGeo, matTrim));
  backplaneInner.position.set(0, 0, L.cavityBackZ + 0.010 * S);
  animGroup.add(backplaneInner);
  backplaneInnerGeo.dispose();

  const busbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, innerH * 0.72, 0.014 * S, 0.003 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const bar = makeMesh(`copper_busbar_${sx > 0 ? 'r' : 'l'}`, busbarGeo, matCopper);
    bar.position.set(sx * 0.024 * S, -0.025 * S, L.cavityBackZ + 0.024 * S);
    animGroup.add(bar);
  }
  busbarGeo.dispose();

  // Main upper breaker block
  const mainY = innerH * 0.34;
  const mainBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW * 0.56, 0.095 * S, 0.056 * S, 0.008 * S, 1, 2.5));
  const mainBody = markNamedPart(makeMesh('main_breaker_block', mainBodyGeo, matPlastic));
  mainBody.position.set(0, mainY, L.cavityBackZ + 0.044 * S);
  animGroup.add(mainBody);
  mainBodyGeo.dispose();

  const mainToggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW * 0.24, 0.032 * S, 0.034 * S, 0.006 * S, 1, 2.4));
  const mainToggle = makeMesh('main_breaker_switch', mainToggleGeo, matDanger);
  mainToggle.position.set(0, mainY + 0.004 * S, L.cavityBackZ + 0.082 * S);
  mainToggle.rotation.x = nightMode ? 0.36 : -0.34;
  animGroup.add(mainToggle);
  mainToggleGeo.dispose();

  // Heavy feeder cables curving from top bulkhead into main breaker
  for (const [ci, cx] of [-0.045, 0, 0.045].entries()) {
    const feederPts = [
      [cx * S, innerH * 0.5 + 0.012 * S, L.cavityBackZ + 0.034 * S],
      [cx * S, mainY + 0.072 * S, L.cavityBackZ + 0.050 * S],
      [cx * S, mainY + 0.036 * S, L.cavityBackZ + 0.046 * S]
    ];
    const fGeo = makeTaperedTube(feederPts, 0.010 * S, 8, 6);
    const fMesh = makeMesh(`main_feeder_cable_${ci + 1}`, fGeo, ci === 1 ? matRubber : matCopper);
    animGroup.add(fMesh);
    fGeo.dispose();
  }

  // Breaker switch columns (structure knob: breakerRows = 4, 6, 8)
  const colCount = Math.floor(L.breakerRows / 2);
  const bankTopY = innerH * 0.14;
  const bankBotY = -innerH * 0.34;
  const rowStep = colCount > 1 ? (bankTopY - bankBotY) / (colCount - 1) : 0;
  const moduleW = innerW * 0.38;
  const moduleH = Math.min(0.052 * S, rowStep * 0.78);
  const modGeo = bakeConvexEdgeHighlight(makeRoundedBox(moduleW, moduleH, 0.046 * S, 0.006 * S, 1, 2.6));
  const swGeo = makeRoundedBox(0.026 * S, moduleH * 0.44, 0.026 * S, 0.004 * S, 1, 2.4);

  for (let r = 0; r < colCount; r++) {
    const ry = bankTopY - r * rowStep;
    for (const sx of [-1, 1]) {
      const mx = sx * (innerW * 0.24);
      const isTripped = (r === 1 && sx === 1);
      const mod = makeMesh(`breaker_mod_${sx > 0 ? 'r' : 'l'}_${r + 1}`, modGeo, matPlastic);
      mod.position.set(mx, ry, L.cavityBackZ + 0.040 * S);
      animGroup.add(mod);

      const sw = makeMesh(`breaker_sw_${sx > 0 ? 'r' : 'l'}_${r + 1}`, swGeo, isTripped ? matDanger : matSteel);
      sw.position.set(mx - sx * (moduleW * 0.22), ry, L.cavityBackZ + 0.070 * S);
      sw.rotation.y = isTripped ? -sx * 0.42 : sx * 0.38;
      animGroup.add(sw);
    }
  }
  modGeo.dispose();
  swGeo.dispose();

  // Grounding terminal bar & coiled ground wire at bottom cavity
  const groundBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW * 0.62, 0.024 * S, 0.022 * S, 0.004 * S, 1, 2.8));
  const groundBar = makeMesh('interior_ground_bar', groundBarGeo, matCopper);
  groundBar.position.set(0, -innerH * 0.43, L.cavityBackZ + 0.028 * S);
  animGroup.add(groundBar);
  groundBarGeo.dispose();

  const groundWirePts = [
    [-innerW * 0.28, -innerH * 0.43, L.cavityBackZ + 0.032 * S],
    [-innerW * 0.16, -innerH * 0.47, L.cavityBackZ + 0.046 * S],
    [0, -innerH * 0.50 - 0.008 * S, L.cavityBackZ + 0.036 * S]
  ];
  const groundWireGeo = makeTaperedTube(groundWirePts, 0.007 * S, 8, 6);
  animGroup.add(makeMesh('interior_ground_wire', groundWireGeo, matWireGreen));
  groundWireGeo.dispose();

  // Interior status LEDs visible through upper door inspection window
  const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  const ledOk = markNamedPart(makeMesh('status_led_power', ledGeo, matLedOk, false));
  ledOk.position.set(-0.048 * S, mainY + 0.012 * S, L.cavityBackZ + 0.074 * S);
  animGroup.add(ledOk);

  const ledWarn = markNamedPart(makeMesh('status_led_fault', ledGeo, matLedWarn, false));
  ledWarn.position.set(0.048 * S, mainY + 0.012 * S, L.cavityBackZ + 0.074 * S);
  animGroup.add(ledWarn);
  ledGeo.dispose();

  // --- Articulated Front Door (Hinged at -X Left Edge, Opens Outward around -Y) ---
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorHingeX, 0, L.doorHingeZ], {
    role: 'cabinet_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-125, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', {
    rot: [0, -openAmount * 1.85, 0]
  });

  // External steel barrel hinges straddling the hinge axis
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rHinge, -0.028 * S],
    [L.rHinge, 0.028 * S],
    [0, 0.028 * S]
  ], 10);
  for (const [hi, hy] of [-L.boxH * 0.30, L.boxH * 0.30].entries()) {
    const hMesh = makeMesh(`door_barrel_hinge_${hi + 1}`, hingeBarrelGeo, matSteel);
    hMesh.position.set(0, hy, 0);
    doorOffset.add(hMesh);
  }
  hingeBarrelGeo.dispose();

  // Main door leaf
  const doorGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.boxW, L.boxH, L.doorThick, 0.012 * S, 2, L.smooth)
  );
  const doorMesh = markNamedPart(makeMesh('breaker_door_panel', doorGeo, matBody));
  doorMesh.position.set(L.boxW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  // Upper recessed inspection window bezel + clear glass
  const winW = L.boxW * 0.52;
  const winH = 0.115 * S;
  const winY = L.boxH * 0.27;
  const winFrameGeo = makeRecessedPanel(winW, winH, 0.020 * S, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
  const winFrame = markNamedPart(makeMesh('door_window_bezel', winFrameGeo, matTrim));
  winFrame.position.set(L.boxW * 0.5, winY, L.doorThick + 0.006 * S);
  doorOffset.add(winFrame);
  winFrameGeo.dispose();

  const winGlassGeo = makeRoundedBox(winW - 0.036 * S, winH - 0.036 * S, 0.006 * S, 0.002 * S, 1, 2.8);
  const winGlass = makeMesh('door_window_glass', winGlassGeo, matGlass, false);
  winGlass.position.set(L.boxW * 0.5, winY, L.doorThick + 0.012 * S);
  doorOffset.add(winGlass);
  winGlassGeo.dispose();

  // Lower louvered vent slats on front door
  const ventW = L.boxW * 0.58;
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(ventW, 0.014 * S, 0.018 * S, 0.003 * S, 1, 2.8));
  for (let vi = 0; vi < 4; vi++) {
    const louver = makeMesh(`door_vent_louver_${vi + 1}`, louverGeo, matTrim);
    louver.position.set(L.boxW * 0.5, -L.boxH * 0.24 - vi * 0.026 * S, L.doorThick + 0.007 * S);
    louver.rotation.x = 0.42;
    doorOffset.add(louver);
  }
  louverGeo.dispose();

  // Quarter-turn cam latch & padlock hasp on right door edge
  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.105 * S, 0.016 * S, 0.006 * S, 1, 2.5));
  const latchPlate = markNamedPart(makeMesh('door_latch_plate', latchPlateGeo, matSteel));
  latchPlate.position.set(L.boxW - 0.042 * S, 0, L.doorThick + 0.008 * S);
  doorOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const latchHandleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014 * S, -0.036 * S], [0.014 * S, -0.036 * S], [0.018 * S, 0.028 * S], [-0.018 * S, 0.028 * S]],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const latchHandle = makeMesh('door_latch_handle', latchHandleGeo, matRubber);
  latchHandle.position.set(L.boxW - 0.042 * S, 0, L.doorThick + 0.024 * S);
  doorOffset.add(latchHandle);
  latchHandleGeo.dispose();

  // Door corner rivets
  for (const [ri, rx] of [0.042 * S, L.boxW - 0.042 * S].entries()) {
    for (const [ryi, ry] of [-L.boxH * 0.42, L.boxH * 0.42].entries()) {
      const rv = makeMesh(`door_rivet_${ri}_${ryi}`, boltGeo, matSteel);
      rv.position.set(rx, ry, L.doorThick + 0.004 * S);
      doorOffset.add(rv);
    }
  }
  boltGeo.dispose();

  // High-Voltage Warning Stencil Decal on front door (+Z)
  const matHazardDecal = makeCanvasDecal('mat_breaker_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(10, 10, w - 20, h * 0.28);
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DANGER', w * 0.5, 10 + h * 0.14, w - 44);
    // Lightning bolt triangle
    ctx2d.fillStyle = '#1E2228';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.52, h * 0.40);
    ctx2d.lineTo(w * 0.38, h * 0.62);
    ctx2d.lineTo(w * 0.49, h * 0.62);
    ctx2d.lineTo(w * 0.44, h * 0.80);
    ctx2d.lineTo(w * 0.63, h * 0.55);
    ctx2d.lineTo(w * 0.52, h * 0.55);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('480V · MAIN', w * 0.5, h * 0.89, w - 44);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.08 });

  mountSurfaceDecal('door_hazard_stencil', doorMesh, matHazardDecal, [L.boxW * 0.42, L.boxW * 0.36], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // Interior Circuit Directory Chart Decal (-Z inside door)
  const matDirectoryDecal = makeCanvasDecal('mat_breaker_directory_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2EFE6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A3038';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2A3038';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CIRCUIT SCHEDULE', w * 0.5, 42, w - 36);
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 6; i++) {
      const y = 70 + i * 44;
      ctx2d.beginPath();
      ctx2d.moveTo(20, y);
      ctx2d.lineTo(w - 20, y);
      ctx2d.stroke();
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(`0${i * 2 + 1}  ZONE ${String.fromCharCode(65 + i)}`, 28, y + 28, w * 0.44);
      ctx2d.fillText(`0${i * 2 + 2}  AUX ${i + 1}`, w * 0.54, y + 28, w * 0.40);
    }
  }, { width: 256, height: 352, roughness: 0.68, metalness: 0.02 });

  mountSurfaceDecal('door_circuit_directory', doorMesh, matDirectoryDecal, [L.boxW * 0.56, L.boxH * 0.54], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // --- Right-Flank Articulated Main Disconnect Throw Lever (Hero Asymmetry) ---
  const leverBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.14 * S, 0.088 * S, 0.008 * S, 1, 2.5));
  const leverBoss = markNamedPart(makeMesh('disconnect_lever_boss', leverBossGeo, matTrim));
  leverBoss.position.set(L.boxW * 0.5 + 0.008 * S, L.boxH * 0.14, L.backplateD + L.boxD * 0.56);
  animGroup.add(leverBoss);
  leverBossGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    L.boxW * 0.5 + 0.024 * S,
    L.boxH * 0.14,
    L.backplateD + L.boxD * 0.56
  ], {
    role: 'disconnect_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] },
    defaultOpenRatio: nightMode ? 1.0 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_throw_offset', {
    rot: [nightMode ? -0.58 : 0.42, 0, 0]
  });

  const leverArmGeo = makeTaperedTube([
    [-0.010 * S, 0, 0],
    [0.034 * S, 0, 0],
    [0.044 * S, 0.095 * S, 0.014 * S]
  ], [0.011 * S, 0.010 * S, 0.009 * S], 10, 8);
  const leverArm = makeMesh('disconnect_lever_arm', leverArmGeo, matSteel);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = makeLatheProfile([
    [0, -0.042 * S],
    [0.015 * S, -0.042 * S],
    [0.019 * S, -0.026 * S],
    [0.019 * S, 0.026 * S],
    [0.015 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 12);
  const leverGrip = markNamedPart(makeMesh('disconnect_lever_grip', leverGripGeo, matDanger));
  leverGrip.rotation.z = Math.PI * 0.5;
  leverGrip.position.set(0.068 * S, 0.095 * S, 0.014 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // --- Top & Bottom Conduit Pipes OR Flush Knockout Plugs (`hasConduitPipes`) ---
  const collarGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rConduit * 1.45, -0.012 * S],
    [L.rConduit * 1.45, 0.018 * S],
    [L.rConduit * 1.15, 0.026 * S],
    [0, 0.026 * S]
  ], 12);

  if (L.hasConduitPipes) {
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rConduit * 2.8, 0.026 * S, 0.032 * S, 0.005 * S, 1, 2.6));
    for (const [ci, cx] of [-L.boxW * 0.24, L.boxW * 0.24].entries()) {
      const topCollar = makeMesh(`conduit_top_collar_${ci + 1}`, collarGeo, matSteel);
      topCollar.position.set(cx, L.boxH * 0.5 + 0.006 * S, L.backplateD + L.boxD * 0.44);
      animGroup.add(topCollar);

      const topPipePts = [
        [cx, L.boxH * 0.5 - 0.010 * S, L.backplateD + L.boxD * 0.44],
        [cx, L.boxH * 0.5 + 0.11 * S, L.backplateD + L.boxD * 0.44],
        [cx, L.boxH * 0.5 + 0.16 * S, L.backplateD + 0.032 * S],
        [cx, L.boxH * 0.5 + 0.16 * S, 0.004 * S]
      ];
      const topPipeGeo = makeTaperedTube(topPipePts, L.rConduit, 14, 10);
      animGroup.add(makeMesh(`conduit_top_pipe_${ci + 1}`, topPipeGeo, matSteel));
      topPipeGeo.dispose();

      const clampMesh = makeMesh(`conduit_top_clamp_${ci + 1}`, clampGeo, matTrim);
      clampMesh.position.set(cx, L.boxH * 0.5 + 0.16 * S, 0.018 * S);
      animGroup.add(clampMesh);
    }

    const botCollar = makeMesh('conduit_bot_collar', collarGeo, matRubber);
    botCollar.rotation.x = Math.PI;
    botCollar.position.set(0, -L.boxH * 0.5 - 0.006 * S, L.backplateD + L.boxD * 0.46);
    animGroup.add(botCollar);

    const botPipePts = [
      [0, -L.boxH * 0.5 + 0.010 * S, L.backplateD + L.boxD * 0.46],
      [0, -L.boxH * 0.5 - 0.095 * S, L.backplateD + L.boxD * 0.46],
      [0, -L.boxH * 0.5 - 0.135 * S, L.backplateD + 0.030 * S],
      [0, -L.boxH * 0.5 - 0.135 * S, 0.004 * S]
    ];
    const botPipeGeo = makeTaperedTube(botPipePts, L.rConduit * 1.08, 14, 10);
    animGroup.add(makeMesh('conduit_bot_feeder', botPipeGeo, matRubber));
    botPipeGeo.dispose();

    const botClamp = makeMesh('conduit_bot_clamp', clampGeo, matTrim);
    botClamp.position.set(0, -L.boxH * 0.5 - 0.135 * S, 0.018 * S);
    animGroup.add(botClamp);
    clampGeo.dispose();
  } else {
    const plugGeo = makeLatheProfile([
      [0, -0.008 * S],
      [L.rConduit * 1.15, -0.008 * S],
      [L.rConduit * 1.15, 0.010 * S],
      [0, 0.012 * S]
    ], 10);
    for (const [pi, px] of [-L.boxW * 0.24, L.boxW * 0.24].entries()) {
      const topPlug = makeMesh(`knockout_top_plug_${pi + 1}`, plugGeo, matRubber);
      topPlug.position.set(px, L.boxH * 0.5 + 0.002 * S, L.backplateD + L.boxD * 0.44);
      animGroup.add(topPlug);
    }
    const botPlug = makeMesh('knockout_bot_plug', plugGeo, matRubber);
    botPlug.rotation.x = Math.PI;
    botPlug.position.set(0, -L.boxH * 0.5 - 0.002 * S, L.backplateD + L.boxD * 0.46);
    animGroup.add(botPlug);
    plugGeo.dispose();
  }
  collarGeo.dispose();

  // --- Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, -L.boxH * 0.04, L.cavityBackZ + 0.055 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.boxH * 0.5 + (L.hasConduitPipes ? 0.16 * S : 0.014 * S), L.backplateD + L.boxD * 0.44], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, -L.boxH * 0.5 - (L.hasConduitPipes ? 0.135 * S : 0.014 * S), L.backplateD + L.boxD * 0.46], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_breaker_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_breaker_door',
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