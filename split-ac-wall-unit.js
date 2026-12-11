// Asset: split_ac_wall_unit | Pack: interior | OpenPoly3D V1.0 Recipe
// Wall-mounted inverter split AC indoor unit with motorized louver, top service hood, LED display & optional pipe trunking.
// Rig: hinge_mechanism (lid_pivot + louver_pivot) | Pivot: wall-back | Align: wall-back

export const meta = {
  id: 'split_ac_wall_unit',
  name: 'Split AC Wall Unit',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'motorized_louver', 'digital_display', 'customizable_colorway'],
  sceneTags: ['interior', 'appliance', 'air_conditioner', 'hvac', 'wall_mounted', 'modern', 'office'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Air-discharge outlet slot for cool-mist or airflow status VFX',
    top_stack: 'Top center of unit hood for lightweight sensors or dust-cover props',
    pipe_outlet: 'Right-side refrigerant and condensate drain port for wall conduit piping'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_white',
      options: ['alpine_white', 'matte_graphite', 'champagne_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.78,
      max: 1.18,
      step: 0.05
    },
    hasPipeTrunking: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    louverOpen: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine White Inverter',
      values: { colorway: 'alpine_white', accentColor: '', unitWidth: 0.94, hasPipeTrunking: true, louverOpen: 0.4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bedroom Unit',
      values: { colorway: 'alpine_white', accentColor: '', unitWidth: 0.78, hasPipeTrunking: false, louverOpen: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Champagne Inverter',
      values: { colorway: 'champagne_silver', accentColor: '', unitWidth: 1.18, hasPipeTrunking: true, louverOpen: 0.9, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Eco Cool Mode',
      values: { colorway: 'matte_graphite', accentColor: '#00E5FF', unitWidth: 0.96, hasPipeTrunking: true, louverOpen: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Graphite Flush',
      values: { colorway: 'matte_graphite', accentColor: '#3FB950', unitWidth: 1.08, hasPipeTrunking: false, louverOpen: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ac_outdoor_condenser',
    'wall_thermostat_panel',
    'standing_air_purifier',
    'modern_ceiling_fan'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_white', 'matte_graphite', 'champagne_silver'], 'alpine_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitWidth = clamp(options.unitWidth, 0.78, 1.18, 0.94);
  const hasPipeTrunking = options.hasPipeTrunking !== undefined ? Boolean(options.hasPipeTrunking) : true;
  const louverOpen = clamp(options.louverOpen, 0.0, 1.0, 0.4);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, unitWidth, hasPipeTrunking, louverOpen, nightMode, scale: S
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
    alpine_white:     { shell: '#F2F5F8', side: '#E2E7EE', trim: '#C6CFD9', pipe: '#E6EAEF', interior: '#272D36', led: '#00E5FF' },
    matte_graphite:   { shell: '#363D47', side: '#2A3038', trim: '#98A4B3', pipe: '#4B535E', interior: '#1A1E24', led: '#00E5FF' },
    champagne_silver: { shell: '#E7DFD3', side: '#D6CCBD', trim: '#C9A86A', pipe: '#DDD5C9', interior: '#292D34', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const unitW = unitWidth * S;
  const unitH = 0.30 * S;
  const plateThick = 0.012 * S;
  const coreD = 0.168 * S;
  const fasciaD = 0.042 * S;
  const frontZ = plateThick + coreD + fasciaD - 0.008 * S;
  const outletW = unitW - 0.10 * S;
  const outletH = 0.072 * S;
  const fasciaH = unitH - outletH - 0.012 * S;
  const louverH = 0.062 * S;
  const louverHingeY = 0.014 * S;
  const hoodHingeY = unitH - 0.010 * S;
  const hoodHingeZ = plateThick + coreD * 0.42;
  const rDrum = 0.024 * S;
  const rPipe = 0.024 * S;
  const rDrain = 0.011 * S;
  const rBolt = 0.008 * S;
  const rPin = 0.007 * S;

  const L = strictLayout({
    S, unitW, unitH, plateThick, coreD, fasciaD, frontZ,
    outletW, outletH, fasciaH, louverH, louverHingeY,
    hoodHingeY, hoodHingeZ, rDrum, rPipe, rDrain, rBolt, rPin
  });

  const smoothVal = roleProfile && roleProfile.smoothness ? roleProfile.smoothness : 2.45;

  const matShell = makeMat('mat_ac_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.04,
    clearcoat: 0.22, clearcoatRoughness: 0.28
  });
  const matSide = makeMat('mat_ac_side', 'secondary_trim', {
    color: pal.side, roughness: 0.54, metalness: 0.04
  });
  const matTrim = makeMat('mat_ac_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBracket = makeMat('mat_ac_bracket', 'metal_hardware', {
    color: '#8A94A0', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matInterior = makeMat('mat_ac_interior', 'secondary_trim', {
    color: pal.interior, roughness: 0.84, metalness: 0.04
  });
  const matPipe = makeMat('mat_ac_pipe', 'secondary_trim', {
    color: pal.pipe, roughness: 0.68, metalness: 0.02, microKind: 'rubber'
  });
  const matDrain = makeMat('mat_ac_drain', 'secondary_trim', {
    color: '#4E5661', roughness: 0.78, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_ac_glass', 'glass_clear', {
    color: '#18202B', roughness: 0.10, metalness: 0.16
  });
  const matGlow = makeMat('mat_ac_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_ac_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F151D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3A4D';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#E8FAFF';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('24°C', w * 0.44, h * 0.52, w * 0.62);
    ctx2d.fillStyle = '#38D9FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('COOL', w * 0.82, h * 0.36, w * 0.26);
    ctx2d.fillStyle = '#4ADE80';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('ECO', w * 0.82, h * 0.68, w * 0.24);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.14, metalness: 0.08,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.26,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matSpecDecal = makeCanvasDecal('mat_ac_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F9FC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E3A5F';
    ctx2d.fillRect(0, 0, w, h * 0.28);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('INVERTER R32', w * 0.5, h * 0.14, w - 16);
    ctx2d.fillStyle = '#22C55E';
    ctx2d.fillRect(14, h * 0.38, w * 0.52, 12);
    ctx2d.fillStyle = '#84CC16';
    ctx2d.fillRect(14, h * 0.54, w * 0.64, 12);
    ctx2d.fillStyle = '#FACC15';
    ctx2d.fillRect(14, h * 0.70, w * 0.76, 12);
    ctx2d.fillStyle = '#1F2937';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('A+++  230V~50Hz', 14, h * 0.90, w - 28);
  }, { width: 192, height: 160, transparent: false, roughness: 0.44, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_white;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_ac_shell) matByName.mat_ac_shell.color.set(p.shell);
    if (matByName.mat_ac_side) matByName.mat_ac_side.color.set(p.side);
    if (matByName.mat_ac_trim) matByName.mat_ac_trim.color.set(p.trim);
    if (matByName.mat_ac_pipe) matByName.mat_ac_pipe.color.set(p.pipe);
    if (matByName.mat_ac_interior) matByName.mat_ac_interior.color.set(p.interior);
    if (matByName.mat_ac_led) {
      matByName.mat_ac_led.color.set(gHex);
      setDayEmissive(matByName.mat_ac_led, gHex, 0.28);
      setNightEmissive(matByName.mat_ac_led, gHex, 1.45);
    }
    if (matByName.mat_ac_display_decal) {
      setDayEmissive(matByName.mat_ac_display_decal, gHex, 0.26);
      setNightEmissive(matByName.mat_ac_display_decal, gHex, 1.25);
    }
  });

  // 1. Rear galvanized steel wall mounting plate + anchor bolts (detailed back_34 view)
  const wallPlateGeo = makeRecessedPanel(L.unitW * 0.86, L.unitH * 0.76, L.plateThick, 0.024 * S, 0.005 * S, 0.003 * S, { upAxis: '-z' });
  const wallPlate = markNamedPart(makeMesh('ac_wall_plate', wallPlateGeo, matBracket));
  wallPlate.position.set(0, L.unitH * 0.50, L.plateThick * 0.5);
  animGroup.add(wallPlate);
  wallPlateGeo.dispose();

  const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.007 * S], [L.rBolt * 0.65, 0.010 * S], [0, 0.010 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`ac_wall_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matTrim);
      bolt.rotation.x = -Math.PI * 0.5;
      bolt.position.set(sx * L.unitW * 0.36, L.unitH * 0.50 + sy * L.unitH * 0.26, 0.004 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Main aerodynamic indoor unit chassis + sculpted side end-caps
  const chassisGeo = makeRoundedBox(L.unitW, L.unitH, L.coreD, 0.024 * S, 2, smoothVal, 0.97);
  const chassis = markNamedPart(makeMesh('ac_chassis_body', chassisGeo, matShell));
  chassis.position.set(0, L.unitH * 0.5, L.plateThick + L.coreD * 0.5 - 0.004 * S);
  animGroup.add(chassis);
  chassisGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.unitH - 0.022 * S, L.coreD + L.fasciaD - 0.024 * S, 0.010 * S, 2, 2.5));
  let leftCapMesh = null;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cap = markNamedPart(makeMesh(`ac_endcap_${tag}`, endCapGeo, matSide));
    cap.position.set(sgn * (L.unitW * 0.5 - 0.002 * S), L.unitH * 0.5, L.plateThick + (L.coreD + L.fasciaD) * 0.5 - 0.014 * S);
    animGroup.add(cap);
    if (sgn > 0) leftCapMesh = cap;
  }
  endCapGeo.dispose();

  if (leftCapMesh) {
    mountSurfaceDecal('ac_spec_label', leftCapMesh, matSpecDecal, [0.092 * S, 0.076 * S], {
      face: '+x',
      offsetUV: [0, -0.02 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // Rear knock-out service bridge plate on -Z chassis back
  const rearBridgeGeo = makeRoundedBox(L.unitW * 0.34, L.unitH * 0.22, 0.016 * S, 0.005 * S, 1, 2.6);
  const rearBridge = makeMesh('ac_rear_service_box', rearBridgeGeo, matSide);
  rearBridge.position.set(-L.unitW * 0.22, L.unitH * 0.24, L.plateThick + 0.004 * S);
  animGroup.add(rearBridge);
  rearBridgeGeo.dispose();

  // 3. Recessed lower air-discharge bay + internal cross-flow blower drum + directional vertical vanes
  const bayDepth = 0.048 * S;
  const bayGeo = makeRecessedPanel(L.outletW, L.outletH, bayDepth, 0.013 * S, 0.038 * S, 0.005 * S, { upAxis: '+z' });
  const outletBay = markNamedPart(makeMesh('ac_outlet_bay', bayGeo, matInterior));
  outletBay.position.set(0, L.outletH * 0.5 + 0.008 * S, L.plateThick + L.coreD + bayDepth * 0.5 - 0.012 * S);
  animGroup.add(outletBay);
  bayGeo.dispose();

  const drumGeo = makeLatheProfile([
    [0, -L.outletW * 0.44], [L.rDrum, -L.outletW * 0.44],
    [L.rDrum, L.outletW * 0.44], [0, L.outletW * 0.44]
  ], 12);
  const blowerDrum = markNamedPart(makeMesh('ac_blower_drum', drumGeo, matInterior));
  blowerDrum.rotation.z = -Math.PI * 0.5;
  blowerDrum.position.set(0, L.outletH * 0.55 + 0.008 * S, L.plateThick + L.coreD - 0.006 * S);
  animGroup.add(blowerDrum);
  drumGeo.dispose();

  const vaneGeo = makeRoundedBox(0.007 * S, L.outletH - 0.022 * S, 0.026 * S, 0.002 * S, 1, 2.4);
  const vaneCount = 5;
  for (let i = 0; i < vaneCount; i++) {
    const t = (i / (vaneCount - 1)) * 2 - 1;
    const vane = makeMesh(`ac_inner_vane_${i + 1}`, vaneGeo, matInterior);
    vane.position.set(t * L.outletW * 0.36, L.outletH * 0.5 + 0.008 * S, L.plateThick + L.coreD + 0.012 * S);
    vane.rotation.y = t * 0.18;
    animGroup.add(vane);
  }
  vaneGeo.dispose();

  // 4. Hinged top-rear service hood & front fascia panel (lid_pivot, strictly Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hoodHingeY, L.hoodHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: 0
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [0, 0, 0] });

  // Top recessed intake grille + longitudinal slats (top_down view detail)
  const grilleW = L.unitW - 0.09 * S;
  const grilleD = L.coreD * 0.62;
  const topGrilleGeo = makeRecessedPanel(grilleW, 0.022 * S, grilleD, 0.014 * S, 0.016 * S, 0.004 * S, { upAxis: '+y' });
  const topGrille = markNamedPart(makeMesh('ac_top_intake_grille', topGrilleGeo, matInterior));
  topGrille.position.set(0, 0.005 * S, 0.020 * S);
  lidOffset.add(topGrille);
  topGrilleGeo.dispose();

  const slatGeo = makeRoundedBox(grilleW - 0.030 * S, 0.006 * S, 0.009 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const zOff = (-0.34 + i * 0.225) * grilleD;
    const slat = makeMesh(`ac_top_slat_${i + 1}`, slatGeo, matSide);
    slat.position.set(0, 0.011 * S, 0.020 * S + zOff);
    lidOffset.add(slat);
  }
  slatGeo.dispose();

  // Sleek front fascia panel mounted to lidOffset
  const fasciaRelY = (L.outletH + 0.012 * S + L.fasciaH * 0.5) - L.hoodHingeY;
  const fasciaRelZ = (L.plateThick + L.coreD + L.fasciaD * 0.5 - 0.008 * S) - L.hoodHingeZ;
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.unitW - 0.018 * S, L.fasciaH, L.fasciaD, 0.016 * S, 2, smoothVal));
  const frontFascia = markNamedPart(makeMesh('ac_front_fascia', fasciaGeo, matShell));
  frontFascia.position.set(0, fasciaRelY, fasciaRelZ);
  lidOffset.add(frontFascia);
  fasciaGeo.dispose();

  // Horizontal brushed metallic accent trim bar across lower front fascia
  const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.unitW - 0.036 * S, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const trimBar = markNamedPart(makeMesh('ac_fascia_trim_bar', trimBarGeo, matTrim));
  trimBar.position.set(0, fasciaRelY - L.fasciaH * 0.5 + 0.012 * S, fasciaRelZ + L.fasciaD * 0.5 + 0.002 * S);
  lidOffset.add(trimBar);
  trimBarGeo.dispose();

  // Center brushed-metal brand badge
  const badgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, -0.010 * S], [0.044 * S, -0.010 * S], [0.040 * S, 0.010 * S], [-0.040 * S, 0.010 * S]],
    0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const brandBadge = makeMesh('ac_brand_badge', badgeGeo, matTrim);
  brandBadge.position.set(0, fasciaRelY - 0.018 * S, fasciaRelZ + L.fasciaD * 0.5 + 0.003 * S);
  lidOffset.add(brandBadge);
  badgeGeo.dispose();

  // Right-side digital LED temperature display bezel + canvas decal + localized status LED
  const dispX = -L.unitW * 0.27;
  const dispY = fasciaRelY + 0.004 * S;
  const dispBezelGeo = makeRoundedBox(0.145 * S, 0.068 * S, 0.010 * S, 0.004 * S, 1, 2.6);
  const dispBezel = markNamedPart(makeMesh('ac_display_bezel', dispBezelGeo, matGlass));
  dispBezel.position.set(dispX, dispY, fasciaRelZ + L.fasciaD * 0.5 + 0.002 * S);
  lidOffset.add(dispBezel);
  dispBezelGeo.dispose();

  mountSurfaceDecal('ac_display_screen', dispBezel, matDisplayDecal, [0.128 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const ledPillGeo = makeRoundedBox(0.026 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const statusLed = markNamedPart(makeMesh('ac_status_led', ledPillGeo, matGlow, false));
  statusLed.position.set(dispX - 0.095 * S, dispY - 0.018 * S, fasciaRelZ + L.fasciaD * 0.5 + 0.003 * S);
  lidOffset.add(statusLed);
  ledPillGeo.dispose();

  // Asymmetric infrared eco-sensor pod on lower-right front bezel
  const sensorPodGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.014 * S, 0.006 * S, 1, 2.4);
  const sensorPod = makeMesh('ac_eco_sensor_pod', sensorPodGeo, matSide);
  sensorPod.position.set(-L.unitW * 0.39, fasciaRelY - L.fasciaH * 0.5 + 0.024 * S, fasciaRelZ + L.fasciaD * 0.5 + 0.003 * S);
  lidOffset.add(sensorPod);
  sensorPodGeo.dispose();

  const sensorLensGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  const sensorLens = makeMesh('ac_eco_sensor_lens', sensorLensGeo, matGlass, false);
  sensorLens.position.set(-L.unitW * 0.39, fasciaRelY - L.fasciaH * 0.5 + 0.024 * S, fasciaRelZ + L.fasciaD * 0.5 + 0.010 * S);
  lidOffset.add(sensorLens);
  sensorLensGeo.dispose();

  // 5. Motorized bottom-front swing louver (louver_pivot, opens +X outward/downward)
  const louverPivot = markNamedPart(mountPivotAtLocal('louver_pivot', animGroup, [0, L.louverHingeY, L.frontZ - 0.010 * S], {
    role: 'louver_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 68] },
    defaultOpenRatio: louverOpen
  }));
  const louverOffset = makeOffsetGroup(louverPivot, 'louver_open_offset', { rot: [louverOpen * 1.08, 0, 0] });

  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.outletW - 0.016 * S, L.louverH, 0.012 * S, 0.005 * S, 2, 2.5));
  const louverBlade = markNamedPart(makeMesh('ac_louver_blade', bladeGeo, matShell));
  louverBlade.position.set(0, L.louverH * 0.5, 0);
  louverOffset.add(louverBlade);
  bladeGeo.dispose();

  const pinGeo = makeLatheProfile([[0, -0.014 * S], [L.rPin, -0.014 * S], [L.rPin, 0.014 * S], [0, 0.014 * S]], 8);
  for (const sgn of [-1, 1]) {
    const pin = makeMesh(`ac_louver_pin_${sgn > 0 ? 'l' : 'r'}`, pinGeo, matTrim);
    pin.rotation.z = -Math.PI * 0.5;
    pin.position.set(sgn * (L.outletW * 0.5 - 0.008 * S), 0.004 * S, 0);
    louverOffset.add(pin);
  }
  pinGeo.dispose();

  // 6. Optional right-side wall refrigerant pipe trunking & condensate drain hose
  if (hasPipeTrunking) {
    const exitX = -L.unitW * 0.5 + 0.012 * S;
    const elbowX = -L.unitW * 0.5 - 0.095 * S;
    const exitY = L.unitH * 0.26;
    const wallZ = L.plateThick + L.rPipe + 0.006 * S;

    const trunkPath = [
      [exitX, exitY, wallZ],
      [elbowX + 0.032 * S, exitY, wallZ],
      [elbowX, exitY - 0.032 * S, wallZ],
      [elbowX, -0.22 * S, wallZ]
    ];
    const trunkGeo = makeTaperedTube(trunkPath, L.rPipe, 14, 10, { profile: 'rect', squareness: 0.72, capEnds: true });
    const pipeTrunk = markNamedPart(makeMesh('ac_pipe_trunking', trunkGeo, matPipe));
    animGroup.add(pipeTrunk);
    trunkGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.rPipe * 2.5, L.rPipe * 2.5, 0.006 * S, 1, 2.5));
    const exitCollar = makeMesh('ac_pipe_exit_collar', collarGeo, matSide);
    exitCollar.position.set(-L.unitW * 0.5 - 0.006 * S, exitY, wallZ);
    animGroup.add(exitCollar);
    collarGeo.dispose();

    const flangeGeo = makeRoundedBox(L.rPipe * 3.1, 0.028 * S, L.rPipe * 2.9, 0.007 * S, 1, 2.5);
    const wallFlange = markNamedPart(makeMesh('ac_pipe_wall_flange', flangeGeo, matSide));
    wallFlange.position.set(elbowX, -0.21 * S, wallZ - 0.004 * S);
    animGroup.add(wallFlange);
    flangeGeo.dispose();

    const drainPath = [
      [exitX, exitY - 0.026 * S, wallZ - 0.008 * S],
      [elbowX + 0.016 * S, exitY - 0.036 * S, wallZ - 0.008 * S],
      [elbowX - 0.030 * S, exitY - 0.068 * S, wallZ - 0.008 * S],
      [elbowX - 0.032 * S, -0.20 * S, wallZ - 0.008 * S]
    ];
    const drainGeo = makeTaperedTube(drainPath, L.rDrain, 12, 8, { profile: 'round', capEnds: true });
    const drainHose = makeMesh('ac_condensate_drain', drainGeo, matDrain);
    animGroup.add(drainHose);
    drainGeo.dispose();
  }

  // 7. Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.outletH * 0.55 + 0.008 * S, L.frontZ - 0.006 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.016 * S, 0.020 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pipe_outlet', animGroup, [-L.unitW * 0.5, L.unitH * 0.26, L.plateThick + L.rPipe + 0.006 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_ac_main',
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