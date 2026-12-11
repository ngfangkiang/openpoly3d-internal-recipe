// Asset: air_conditioner_wall_unit | Pack: retro_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'air_conditioner_wall_unit',
  name: 'Air Conditioner Wall Unit',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'hinged_louver', 'powered_appliance', 'customizable_colorway'],
  sceneTags: ['appliance', 'hvac', 'air_conditioner', 'wall_mounted', 'interior', 'tech', 'cooling'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    airflow_fx: 'Lower front discharge vent for cool airflow or mist particle VFX',
    pipe_port: 'Rear-right insulated refrigerant and condensate pipe port',
    top_stack: 'Top intake bezel mount for optional air-quality sensor or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arctic_white',
      options: ['arctic_white', 'titanium_silver', 'retro_beige']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.72,
      max: 1.18,
      step: 0.04
    },
    hasSideConduit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.4,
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
      label: 'Arctic Split Unit',
      values: { colorway: 'arctic_white', accentColor: '', unitWidth: 0.90, hasSideConduit: true, openAmount: 0.4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Retro Unit',
      values: { colorway: 'retro_beige', accentColor: '', unitWidth: 0.72, hasSideConduit: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Wide Service Open',
      values: { colorway: 'titanium_silver', accentColor: '', unitWidth: 1.18, hasSideConduit: true, openAmount: 0.9, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Eco Mode',
      values: { colorway: 'arctic_white', accentColor: '#00E5FF', unitWidth: 0.94, hasSideConduit: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Flush Titanium',
      values: { colorway: 'titanium_silver', accentColor: '#3FB950', unitWidth: 1.06, hasSideConduit: false, openAmount: 0.5, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'ac_outdoor_condenser_unit',
    'smart_wall_thermostat',
    'ac_handheld_remote',
    'wall_ventilation_grille'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arctic_white', 'titanium_silver', 'retro_beige'], 'arctic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitWidth = clamp(options.unitWidth, 0.72, 1.18, 0.90);
  const hasSideConduit = options.hasSideConduit !== undefined ? Boolean(options.hasSideConduit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.4);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, unitWidth, hasSideConduit, openAmount, nightMode, scale: scaleVal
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
    arctic_white:    { shell: '#EEF2F6', trim: '#C4CED8', vent: '#2C333D', bracket: '#7D8794', conduit: '#DCE3EB', led: '#00E5FF' },
    titanium_silver: { shell: '#A9B4C0', trim: '#DCE4EC', vent: '#232830', bracket: '#5B6470', conduit: '#8C97A4', led: '#38BDF8' },
    retro_beige:     { shell: '#E6DCC8', trim: '#C4B395', vent: '#3A352E', bracket: '#7B7468', conduit: '#D4C8B2', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.arctic_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = unitWidth * S;
  const bodyH = 0.30 * S;
  const bodyD = 0.22 * S;
  const plateThick = 0.014 * S;
  const throatH = 0.068 * S;
  const throatD = 0.088 * S;
  const endCapW = 0.022 * S;
  const lidHingeY = bodyH - 0.006 * S;
  const lidHingeZ = plateThick + 0.026 * S;
  const louverHingeY = 0.022 * S;
  const louverHingeZ = bodyD * 0.78;
  const lidOpenRatio = openAmount > 0.6 ? (openAmount - 0.6) / 0.4 : 0;
  const L = strictLayout({
    S, bodyW, bodyH, bodyD, plateThick, throatH, throatD, endCapW,
    lidHingeY, lidHingeZ, louverHingeY, louverHingeZ, lidOpenRatio
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const matShell = makeMat('mat_ac_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.28, weathering: 'none'
  });
  const matTrim = makeMat('mat_ac_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matVent = makeMat('mat_ac_vent', 'secondary_trim', {
    color: pal.vent, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.25
  });
  const matBracket = makeMat('mat_ac_bracket', 'metal_hardware', {
    color: pal.bracket, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matConduit = makeMat('mat_ac_conduit', 'secondary_trim', {
    color: pal.conduit, roughness: 0.58, metalness: 0.04
  });
  const matCopper = makeMat('mat_ac_copper', 'metal_hardware', {
    color: '#C87D4B', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_ac_glass', 'glass_clear', {
    color: '#1A2430', roughness: 0.10, metalness: 0.18
  });
  const matLed = makeMat('mat_ac_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_ac_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D141C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#253545';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('22°C', w * 0.44, h * 0.52, w * 0.58);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = '#8FE8FF';
    ctx2d.fillText('COOL', w * 0.82, h * 0.34, w * 0.28);
    ctx2d.fillStyle = '#4ADE80';
    ctx2d.fillText('ECO', w * 0.82, h * 0.68, w * 0.26);
  }, {
    width: 256, height: 128, roughness: 0.16, metalness: 0.08, transparent: false,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matBrandDecal = makeCanvasDecal('mat_ac_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#4B5563';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AEROFLOW', w * 0.5, h * 0.52, w * 0.86);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arctic_white;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_ac_shell) matByName.mat_ac_shell.color.set(p.shell);
    if (matByName.mat_ac_trim) matByName.mat_ac_trim.color.set(p.trim);
    if (matByName.mat_ac_vent) matByName.mat_ac_vent.color.set(p.vent);
    if (matByName.mat_ac_bracket) matByName.mat_ac_bracket.color.set(p.bracket);
    if (matByName.mat_ac_conduit) matByName.mat_ac_conduit.color.set(p.conduit);
    if (matByName.mat_ac_led) {
      matByName.mat_ac_led.color.set(lHex);
      setDayEmissive(matByName.mat_ac_led, lHex, 0.22);
      setNightEmissive(matByName.mat_ac_led, lHex, 1.45);
    }
    if (matByName.mat_ac_display_decal) {
      setDayEmissive(matByName.mat_ac_display_decal, lHex, 0.25);
      setNightEmissive(matByName.mat_ac_display_decal, lHex, 1.25);
    }
  });

  // Sculpted side-profile chassis extrusion along X (2D u -> +Z, v -> +Y)
  const chassisPts = [
    [L.plateThick, 0.012 * S],
    [L.bodyD * 0.54, 0.012 * S],
    [L.bodyD * 0.62, L.throatH],
    [L.bodyD * 0.90, L.throatH + 0.022 * S],
    [L.bodyD, L.bodyH * 0.54],
    [L.bodyD * 0.96, L.bodyH * 0.88],
    [L.bodyD * 0.84, L.bodyH],
    [L.plateThick, L.bodyH]
  ];
  const chassisGeo = makeBeveledExtrude(chassisPts, L.bodyW - L.endCapW * 1.4, 0.012 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
  });
  const chassisMesh = markNamedPart(makeMesh('ac_chassis_body', chassisGeo, matShell));
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Left and right sculpted side end-caps stepped slightly proud for crisp seam lines
  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.endCapW, L.bodyH * 0.94, L.bodyD * 0.88, 0.008 * S, 2, smoothVal));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const cap = markNamedPart(makeMesh(`ac_endcap_${sideTag}`, endCapGeo, matShell));
    cap.position.set(sx * (L.bodyW * 0.5 - L.endCapW * 0.5), L.bodyH * 0.50, L.plateThick + L.bodyD * 0.45);
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  // Front brushed-metal horizontal accent bar + subtle seam groove
  const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - L.endCapW * 2.2, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const trimBar = markNamedPart(makeMesh('ac_front_trim_bar', trimBarGeo, matTrim));
  trimBar.position.set(0, L.bodyH * 0.34, L.bodyD + 0.004 * S);
  animGroup.add(trimBar);
  trimBarGeo.dispose();

  // Front LED display bezel + canvas readout + IR sensor + status LED
  const bezelW = 0.14 * S;
  const bezelH = 0.058 * S;
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(bezelW, bezelH, 0.014 * S, 0.006 * S, 1, 2.8));
  const displayBezel = markNamedPart(makeMesh('ac_display_bezel', bezelGeo, matGlass));
  displayBezel.position.set(L.bodyW * 0.28, L.bodyH * 0.54, L.bodyD + 0.006 * S);
  animGroup.add(displayBezel);
  bezelGeo.dispose();

  mountSurfaceDecal('ac_display_readout', displayBezel, matDisplayDecal, [bezelW * 0.84, bezelH * 0.76], {
    face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  const irGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.012 * S, 10);
  irGeo.rotateX(Math.PI / 2);
  const irSensor = makeMesh('ac_ir_sensor', irGeo, matGlass, false);
  irSensor.position.set(L.bodyW * 0.28 + bezelW * 0.64, L.bodyH * 0.54, L.bodyD + 0.006 * S);
  animGroup.add(irSensor);
  irGeo.dispose();

  const ledDotGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.012 * S, 10);
  ledDotGeo.rotateX(Math.PI / 2);
  const statusLed = markNamedPart(makeMesh('ac_status_led', ledDotGeo, matLed, false));
  statusLed.position.set(L.bodyW * 0.28 + bezelW * 0.80, L.bodyH * 0.54, L.bodyD + 0.006 * S);
  animGroup.add(statusLed);
  ledDotGeo.dispose();

  // Center front brand badge mounted on flat mid-fascia plate
  const badgeHostGeo = makeRoundedBox(0.14 * S, 0.026 * S, 0.008 * S, 0.003 * S, 1, 2.6);
  const badgeHost = makeMesh('ac_brand_plate', badgeHostGeo, matShell, false);
  badgeHost.position.set(0, L.bodyH * 0.58, L.bodyD + 0.004 * S);
  animGroup.add(badgeHost);
  badgeHostGeo.dispose();
  mountSurfaceDecal('ac_brand_logo', badgeHost, matBrandDecal, [0.125 * S, 0.022 * S], {
    face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  // Lower recessed airflow discharge throat, cross-flow blower drum & inner vanes
  const bayW = L.bodyW - L.endCapW * 3.0;
  const dischargeGeo = makeRecessedPanel(bayW, L.throatH, L.throatD, 0.014 * S, L.throatD * 0.72, 0.006 * S, { upAxis: '+z' });
  const dischargeBay = markNamedPart(makeMesh('ac_discharge_bay', dischargeGeo, matVent));
  dischargeBay.position.set(0, L.throatH * 0.52, L.bodyD * 0.58);
  animGroup.add(dischargeBay);
  dischargeGeo.dispose();

  const rDrum = 0.022 * S;
  const drumGeo = new THREE.CylinderGeometry(rDrum, rDrum, bayW * 0.90, 12);
  drumGeo.rotateZ(Math.PI / 2);
  const blowerDrum = markNamedPart(makeMesh('ac_blower_drum', drumGeo, matBracket));
  blowerDrum.position.set(0, L.throatH * 0.56, L.bodyD * 0.56);
  animGroup.add(blowerDrum);
  drumGeo.dispose();

  const innerVaneGeo = makeRoundedBox(0.006 * S, L.throatH * 0.58, 0.028 * S, 0.002 * S, 1, 2.4);
  const vaneCount = 5;
  for (let i = 0; i < vaneCount; i++) {
    const t = vaneCount > 1 ? i / (vaneCount - 1) - 0.5 : 0;
    const vane = makeMesh(`ac_inner_vane_${i + 1}`, innerVaneGeo, matVent, false);
    vane.position.set(t * bayW * 0.74, L.throatH * 0.52, L.bodyD * 0.72);
    animGroup.add(vane);
  }
  innerVaneGeo.dispose();

  const throatLedGeo = makeRoundedBox(bayW * 0.82, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const throatLed = makeMesh('ac_throat_led', throatLedGeo, matLed, false);
  throatLed.position.set(0, L.throatH * 0.84, L.bodyD * 0.76);
  animGroup.add(throatLed);
  throatLedGeo.dispose();

  // Motorized lower airflow swing louver pivot (Zeroed Rest Pose)
  const louverPivot = markNamedPart(mountPivotAtLocal('louver_pivot', animGroup, [0, L.louverHingeY, L.louverHingeZ], {
    role: 'airflow_louver',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 72] },
    defaultOpenRatio: openAmount
  }));
  const louverOffset = makeOffsetGroup(louverPivot, 'louver_open_offset', { rot: [openAmount * 0.95, 0, 0] });

  const louverBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(bayW * 0.96, 0.012 * S, 0.056 * S, 0.004 * S, 2, 2.6));
  const louverBlade = markNamedPart(makeMesh('ac_swing_louver', louverBladeGeo, matShell));
  louverBlade.position.set(0, 0.014 * S, 0.024 * S);
  louverOffset.add(louverBlade);
  louverBladeGeo.dispose();

  const rPin = 0.006 * S;
  const pinGeo = new THREE.CylinderGeometry(rPin, rPin, 0.024 * S, 8);
  pinGeo.rotateZ(Math.PI / 2);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const pin = makeMesh(`ac_louver_pin_${tag}`, pinGeo, matTrim, false);
    pin.position.set(sx * (bayW * 0.48), 0, 0);
    louverOffset.add(pin);
  }
  pinGeo.dispose();

  // Top recessed filter bay & evaporator coil fins (Top-Down detail)
  const topBayW = L.bodyW - L.endCapW * 3.4;
  const topBayD = L.bodyD * 0.56;
  const topBayGeo = makeRecessedPanel(topBayW, 0.032 * S, topBayD, 0.016 * S, 0.024 * S, 0.005 * S, { upAxis: '+y' });
  const topBay = markNamedPart(makeMesh('ac_top_intake_bay', topBayGeo, matVent));
  topBay.position.set(0, L.bodyH - 0.010 * S, L.plateThick + L.bodyD * 0.42);
  animGroup.add(topBay);
  topBayGeo.dispose();

  const coilGeo = makeRoundedBox(topBayW * 0.88, 0.012 * S, topBayD * 0.72, 0.003 * S, 1, 2.4);
  const evapCoil = makeMesh('ac_evap_coil', coilGeo, matTrim, false);
  evapCoil.position.set(0, L.bodyH - 0.014 * S, L.plateThick + L.bodyD * 0.42);
  animGroup.add(evapCoil);
  coilGeo.dispose();

  // Mandatory upper-rear hinged filter access lid (`lid_pivot` at Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: L.lidOpenRatio
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.lidOpenRatio * 0.92, 0, 0] });

  const lidFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(topBayW + 0.016 * S, 0.014 * S, topBayD + 0.014 * S, 0.005 * S, 1, 2.6));
  const lidFrame = markNamedPart(makeMesh('ac_top_filter_lid', lidFrameGeo, matShell));
  lidFrame.position.set(0, 0.010 * S, topBayD * 0.5 + 0.008 * S);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const slatGeo = makeRoundedBox(topBayW * 0.92, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`ac_top_slat_${i + 1}`, slatGeo, matVent, false);
    slat.position.set(0, 0.018 * S, 0.026 * S + i * (topBayD * 0.22));
    lidOffset.add(slat);
  }
  slatGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.036 * S, 8);
  hingeKnuckleGeo.rotateZ(Math.PI / 2);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const knuckle = makeMesh(`ac_lid_hinge_${tag}`, hingeKnuckleGeo, matBracket, false);
    knuckle.position.set(sx * (topBayW * 0.34), 0.004 * S, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // Rear galvanized wall mounting plate, cleat hooks, bolts & copper pipe stubs (Back 3/4 polish)
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.84, L.bodyH * 0.76, L.plateThick, 0.004 * S, 1, 2.8));
  const wallPlate = markNamedPart(makeMesh('ac_wall_bracket', plateGeo, matBracket));
  wallPlate.position.set(0, L.bodyH * 0.50, L.plateThick * 0.5);
  animGroup.add(wallPlate);
  plateGeo.dispose();

  const hookGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.6);
  const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.010 * S, 8);
  boltGeo.rotateX(Math.PI / 2);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const hook = makeMesh(`ac_bracket_hook_${tag}`, hookGeo, matTrim, false);
    hook.position.set(sx * (L.bodyW * 0.32), L.bodyH * 0.82, L.plateThick + 0.006 * S);
    animGroup.add(hook);

    for (const [vTag, sy] of [['t', 0.72], ['b', 0.28]]) {
      const bolt = makeMesh(`ac_mount_bolt_${tag}_${vTag}`, boltGeo, matTrim, false);
      bolt.position.set(sx * (L.bodyW * 0.36), L.bodyH * sy, 0.003 * S);
      animGroup.add(bolt);
    }
  }
  hookGeo.dispose();
  boltGeo.dispose();

  const rPipe = 0.011 * S;
  const pipeStubGeo = new THREE.CylinderGeometry(rPipe, rPipe, 0.048 * S, 10);
  pipeStubGeo.rotateZ(Math.PI / 2);
  for (const [idx, py] of [[1, L.bodyH * 0.30], [2, L.bodyH * 0.19]]) {
    const stub = makeMesh(`ac_copper_stub_${idx}`, pipeStubGeo, matCopper, false);
    stub.position.set(-L.bodyW * 0.36, py, L.plateThick + 0.020 * S);
    animGroup.add(stub);
  }
  pipeStubGeo.dispose();

  // Optional asymmetric side refrigerant conduit trunking & drain hose (structure knob)
  if (hasSideConduit) {
    const sideX = -L.bodyW * 0.5;
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.068 * S, 0.008 * S, 1, 2.6));
    const collar = markNamedPart(makeMesh('ac_conduit_collar', collarGeo, matConduit));
    collar.position.set(sideX - 0.012 * S, L.bodyH * 0.26, L.plateThick + 0.056 * S);
    animGroup.add(collar);
    collarGeo.dispose();

    const conduitPts = [
      [sideX - 0.010 * S, L.bodyH * 0.26, L.plateThick + 0.056 * S],
      [sideX - 0.052 * S, L.bodyH * 0.26, L.plateThick + 0.052 * S],
      [sideX - 0.068 * S, L.bodyH * 0.16, L.plateThick + 0.044 * S],
      [sideX - 0.070 * S, -0.065 * S, L.plateThick + 0.036 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, [0.024 * S, 0.024 * S, 0.022 * S, 0.022 * S], 14, 10, {
      profile: 'rect', squareness: 0.72, capEnds: true
    });
    const conduitTube = markNamedPart(makeMesh('ac_side_conduit', conduitGeo, matConduit));
    animGroup.add(conduitTube);
    conduitGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.058 * S, 0.004 * S, 1, 2.6));
    const clampMesh = makeMesh('ac_conduit_clamp', clampGeo, matBracket);
    clampMesh.position.set(sideX - 0.070 * S, 0.010 * S, L.plateThick + 0.034 * S);
    animGroup.add(clampMesh);
    clampGeo.dispose();

    const drainPts = [
      [sideX - 0.008 * S, L.bodyH * 0.14, L.plateThick + 0.042 * S],
      [sideX - 0.038 * S, L.bodyH * 0.08, L.plateThick + 0.032 * S],
      [sideX - 0.046 * S, -0.072 * S, L.plateThick + 0.026 * S]
    ];
    const drainGeo = makeTaperedTube(drainPts, 0.009 * S, 10, 8, { capEnds: true });
    const drainHose = makeMesh('ac_drain_hose', drainGeo, matVent);
    animGroup.add(drainHose);
    drainGeo.dispose();
  }

  addSocket('airflow_fx', louverOffset, [0, -0.018 * S, 0.038 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_breath']
  });
  addSocket('pipe_port', animGroup, [-L.bodyW * 0.36, L.bodyH * 0.24, 0], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', lidOffset, [0, 0.020 * S, topBayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_ac_wall_unit',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}