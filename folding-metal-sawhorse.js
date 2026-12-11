// Asset: folding_metal_sawhorse | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Folding steel jobsite sawhorse with articulated A-frame legs, quick-release latch lever,
// scissor spreader stays, top metric ruler pad, and optional folding tool tray with C-clamp.

export const meta = {
  id: 'folding_metal_sawhorse',
  name: 'Folding Metal Sawhorse',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'foldable_frame', 'workbench_support', 'customizable_colorway'],
  sceneTags: ['workshop', 'construction', 'sawhorse', 'metal', 'folding', 'crafting', 'tool'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of steel work beam for resting lumber, plywood, or tools',
    slot_1: 'Left clamping zone on top beam',
    slot_2: 'Right clamping zone on top beam',
    interior_socket: 'Center lower tool tray and between-leg storage area'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'workshop_red', 'galvanized_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamLength: {
      type: 'number',
      group: 'proportion',
      default: 1.06,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    hasToolTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    foldAmount: {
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
      label: 'Jobsite Yellow Sawhorse',
      values: { colorway: 'safety_yellow', accentColor: '', beamLength: 1.06, hasToolTray: true, foldAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Folded Sawhorse',
      values: { colorway: 'galvanized_steel', accentColor: '', beamLength: 0.85, hasToolTray: false, foldAmount: 0.8, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Wide Workbench Stand',
      values: { colorway: 'workshop_red', accentColor: '', beamLength: 1.35, hasToolTray: true, foldAmount: 0.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift LED Sawhorse',
      values: { colorway: 'safety_yellow', accentColor: '#FF9E2C', beamLength: 1.10, hasToolTray: true, foldAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Steel Frame Stand',
      values: { colorway: 'galvanized_steel', accentColor: '#00E5FF', beamLength: 1.15, hasToolTray: false, foldAmount: 0.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cordless_circular_saw',
    'heavy_steel_toolbox',
    'stacked_timber_planks',
    'portable_work_floodlight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'workshop_red', 'galvanized_steel'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamLength = clamp(options.beamLength, 0.85, 1.35, 1.06);
  const hasToolTray = options.hasToolTray !== undefined ? Boolean(options.hasToolTray) : true;
  const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamLength, hasToolTray, foldAmount, nightMode, scale: scaleVal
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
    safety_yellow:    { primary: '#E5A823', darkSteel: '#3A414A', hardware: '#B8C4D0', rubber: '#262B31', accent: '#D6453A', glow: '#FF9E2C' },
    workshop_red:     { primary: '#C93B4B', darkSteel: '#323842', hardware: '#C2CCD6', rubber: '#24282E', accent: '#E5A823', glow: '#00E5FF' },
    galvanized_steel: { primary: '#98A4B2', darkSteel: '#434B56', hardware: '#D4A24C', rubber: '#2A2F36', accent: '#E07A2E', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const beamLen = beamLength * S;
  const standH = 0.78 * S;
  const beamD = 0.118 * S;
  const beamH = 0.092 * S;
  const padH = 0.014 * S;
  const beamY = standH - beamH * 0.5;
  const beamBotY = standH - beamH;
  const legX = beamLen * 0.40;
  const hingeY = beamBotY - 0.022 * S;
  const hingeZ = 0.032 * S;
  const footH = 0.028 * S;
  const openSplayRad = 18 * Math.PI / 180;
  const closedSplayRad = 2.5 * Math.PI / 180;
  const activeSplayRad = openSplayRad + (closedSplayRad - openSplayRad) * foldAmount;
  const legLen = (hingeY - footH * 0.5) / Math.cos(openSplayRad);
  const upperLegLen = legLen * 0.54;
  const lowerLegLen = legLen - upperLegLen;
  const legW = 0.042 * S;
  const legD = 0.034 * S;
  const braceDrop = legLen * 0.56;
  const stayDrop = legLen * 0.46;
  const trayY = hingeY - braceDrop * Math.cos(activeSplayRad);
  const smoothness = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const L = strictLayout({
    S, beamLen, standH, beamD, beamH, padH, beamY, beamBotY,
    legX, hingeY, hingeZ, footH, openSplayRad, activeSplayRad,
    legLen, upperLegLen, lowerLegLen, legW, legD, braceDrop, stayDrop, trayY, smoothness
  });

  const matPrimary = makeMat('mat_sawhorse_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.58,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matDarkSteel = makeMat('mat_sawhorse_dark_steel', 'secondary_trim', {
    color: pal.darkSteel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matHardware = makeMat('mat_sawhorse_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_sawhorse_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_sawhorse_accent', 'primary_surface', {
    color: pal.accent, roughness: 0.44, metalness: 0.14
  });
  const matGlow = makeMat('mat_sawhorse_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sawhorse_primary) matByName.mat_sawhorse_primary.color.set(p.primary);
    if (matByName.mat_sawhorse_dark_steel) matByName.mat_sawhorse_dark_steel.color.set(p.darkSteel);
    if (matByName.mat_sawhorse_hardware) matByName.mat_sawhorse_hardware.color.set(p.hardware);
    if (matByName.mat_sawhorse_rubber) matByName.mat_sawhorse_rubber.color.set(p.rubber);
    if (matByName.mat_sawhorse_accent) matByName.mat_sawhorse_accent.color.set(p.accent);
    if (matByName.mat_sawhorse_glow) {
      matByName.mat_sawhorse_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sawhorse_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_sawhorse_glow, gHex, 1.45);
    }
  });

  // ---- Primary Top Steel Beam Assembly ----
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamLen, L.beamH, L.beamD, 0.012 * S, 2, L.smoothness));
  const beamMesh = markNamedPart(makeMesh('sawhorse_top_beam', beamGeo, matPrimary));
  beamMesh.position.set(0, L.beamY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const padGeo = makeRoundedBox(L.beamLen - 0.036 * S, L.padH, L.beamD - 0.022 * S, 0.005 * S, 2, 2.3);
  const padMesh = markNamedPart(makeMesh('sawhorse_grip_pad', padGeo, matRubber));
  padMesh.position.set(0, L.standH + L.padH * 0.5 - 0.003 * S, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamLen - 0.08 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  for (const [rTag, sz] of [['front', 1], ['rear', -1]]) {
    const rib = makeMesh(`beam_stiffener_${rTag}`, ribGeo, matDarkSteel);
    rib.position.set(0, L.beamBotY + 0.016 * S, sz * (L.beamD * 0.5 + 0.002 * S));
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.beamH + 0.008 * S, L.beamD + 0.008 * S, 0.007 * S, 2, L.smoothness));
  for (const [sTag, sx] of [['l', -1], ['r', 1]]) {
    const cap = makeMesh(`beam_end_cap_${sTag}`, endCapGeo, matDarkSteel);
    cap.position.set(sx * (L.beamLen * 0.5 - 0.004 * S), L.beamY, 0);
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  // Front & Rear Hazard Load-Rating Decals + Top Metric Ruler Decal
  const matSpecDecal = makeCanvasDecal('mat_sawhorse_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2329';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A823';
    for (let x = -h; x < 42; x += 16) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 8, h);
      ctx2d.lineTo(x + 24, 0);
      ctx2d.lineTo(x + 16, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    for (let x = w - 42; x < w + h; x += 16) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 8, h);
      ctx2d.lineTo(x + 24, 0);
      ctx2d.lineTo(x + 16, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX LOAD 500 KG', w * 0.5, h * 0.52, w - 96);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.15 });

  mountSurfaceDecal('beam_spec_plate_front', beamMesh, matSpecDecal, [0.24 * S, 0.044 * S], {
    face: '+z',
    offsetUV: [L.beamLen * 0.22, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('beam_spec_plate_rear', beamMesh, matSpecDecal, [0.24 * S, 0.044 * S], {
    face: '-z',
    offsetUV: [-L.beamLen * 0.22, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRulerDecal = makeCanvasDecal('mat_sawhorse_ruler_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#D8DEE6';
    const ticks = 40;
    for (let i = 1; i < ticks; i++) {
      const tx = (i / ticks) * w;
      const major = i % 5 === 0;
      ctx2d.fillRect(tx - 1, 0, major ? 3 : 1.5, major ? h * 0.42 : h * 0.22);
      ctx2d.fillRect(tx - 1, h - (major ? h * 0.42 : h * 0.22), major ? 3 : 1.5, major ? h * 0.42 : h * 0.22);
    }
    ctx2d.fillStyle = '#E5A823';
    ctx2d.fillRect(w * 0.5 - 2, 4, 4, h - 8);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('0', w * 0.5, h * 0.52, 40);
  }, { width: 512, height: 64, roughness: 0.55, metalness: 0.05 });

  mountSurfaceDecal('beam_top_ruler', padMesh, matRulerDecal, [L.beamLen * 0.84, L.beamD * 0.62], {
    face: '+y',
    surfaceOffset: 0.0038 * S,
    parent: animGroup
  });

  // Recessed Carry Handle under Center of Top Beam
  const handlePts = [
    [-0.085 * S, L.beamBotY + 0.008 * S, 0],
    [-0.072 * S, L.beamBotY - 0.042 * S, 0],
    [0.072 * S, L.beamBotY - 0.042 * S, 0],
    [0.085 * S, L.beamBotY + 0.008 * S, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 18, 10, { capEnds: true });
  const handleMesh = markNamedPart(makeMesh('beam_carry_handle', handleGeo, matRubber));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // Front Quick-Release Latch Bezel + Articulated lever_pivot + LED Work-Light Bar
  const latchBezelGeo = makeRecessedPanel(0.11 * S, 0.056 * S, 0.022 * S, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' });
  const latchBezel = markNamedPart(makeMesh('release_latch_bezel', latchBezelGeo, matDarkSteel));
  latchBezel.position.set(0, L.beamY + 0.004 * S, L.beamD * 0.5 + 0.005 * S);
  animGroup.add(latchBezel);
  latchBezelGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.beamY + 0.016 * S, L.beamD * 0.5 + 0.012 * S], {
    role: 'release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: foldAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-foldAmount * 0.72, 0, 0] });

  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, 0.016 * S, 0.005 * S, 1, 2.4));
  const leverMesh = makeMesh('release_lever_paddle', leverGeo, matAccent);
  leverMesh.position.set(0, -0.012 * S, 0.008 * S);
  leverOffset.add(leverMesh);
  leverGeo.dispose();

  const leverPinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.082 * S, 8);
  leverPinGeo.rotateZ(Math.PI * 0.5);
  const leverPin = makeMesh('release_lever_pin', leverPinGeo, matHardware);
  leverOffset.add(leverPin);
  leverPinGeo.dispose();

  // Localized LED Work-Light Strip (Front & Rear, <= 10% accent rule)
  const ledHousingGeo = makeRoundedBox(0.12 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const ledStripGeo = makeRoundedBox(0.092 * S, 0.011 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  for (const [tag, sz, xOff] of [['front', 1, -L.beamLen * 0.22], ['rear', -1, L.beamLen * 0.22]]) {
    const housing = makeMesh(`worklight_housing_${tag}`, ledHousingGeo, matDarkSteel);
    housing.position.set(xOff, L.beamY + 0.008 * S, sz * (L.beamD * 0.5 + 0.004 * S));
    animGroup.add(housing);

    const strip = makeMesh(`worklight_led_${tag}`, ledStripGeo, matGlow, false);
    strip.position.set(xOff, L.beamY + 0.008 * S, sz * (L.beamD * 0.5 + 0.011 * S));
    animGroup.add(strip);
  }
  ledHousingGeo.dispose();
  ledStripGeo.dispose();

  // Heavy Under-Beam Hinge Clevis Brackets & Pins
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, L.beamD - 0.010 * S, 0.008 * S, 2, L.smoothness));
  const hingePinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.088 * S, 8);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  for (const [sTag, sx] of [['l', -1], ['r', 1]]) {
    const clevis = markNamedPart(makeMesh(`hinge_clevis_${sTag}`, clevisGeo, matDarkSteel));
    clevis.position.set(sx * L.legX, L.beamBotY - 0.014 * S, 0);
    animGroup.add(clevis);

    for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
      const pin = makeMesh(`hinge_pin_${sTag}_${zTag}`, hingePinGeo, matHardware);
      pin.position.set(sx * L.legX, L.hingeY, sz * L.hingeZ);
      animGroup.add(pin);
    }
  }
  clevisGeo.dispose();
  hingePinGeo.dispose();

  // ---- Articulated Front & Rear A-Frame Folding Leg Assemblies ----
  const legFrontPivot = markNamedPart(mountPivotAtLocal('leg_front_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'folding_leg_front',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 18] },
    defaultOpenRatio: foldAmount
  }));
  const legFrontOffset = makeOffsetGroup(legFrontPivot, 'leg_front_offset', { rot: [-L.activeSplayRad, 0, 0] });

  const legRearPivot = markNamedPart(mountPivotAtLocal('leg_rear_pivot', animGroup, [0, L.hingeY, -L.hingeZ], {
    role: 'folding_leg_rear',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 24] },
    defaultOpenRatio: foldAmount
  }));
  const legRearOffset = makeOffsetGroup(legRearPivot, 'leg_rear_offset', { rot: [L.activeSplayRad, 0, 0] });

  const upperLegGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, L.upperLegLen + 0.020 * S, L.legD, 0.007 * S, 2, L.smoothness));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.012 * S, 0.036 * S, L.legD + 0.012 * S, 0.006 * S, 1, 2.4));
  const lowerLegGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW * 0.78, L.lowerLegLen + 0.030 * S, L.legD * 0.78, 0.006 * S, 2, L.smoothness));
  const footGeo = makeRoundedBox(L.legW * 1.48, L.footH, L.legD * 1.75, 0.007 * S, 2, 2.3);
  const crossBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legX * 2 - L.legW * 0.4, 0.030 * S, 0.022 * S, 0.005 * S, 1, 2.5));
  const buttonPinGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  function buildLegFrame(frameTag, hostGroup, footTiltX) {
    for (const [sTag, sx] of [['l', -1], ['r', 1]]) {
      const lx = sx * L.legX;
      const upper = makeMesh(`leg_upper_${frameTag}_${sTag}`, upperLegGeo, matPrimary);
      upper.position.set(lx, -L.upperLegLen * 0.5 + 0.008 * S, 0);
      hostGroup.add(upper);

      const collar = makeMesh(`leg_collar_${frameTag}_${sTag}`, collarGeo, matDarkSteel);
      collar.position.set(lx, -L.upperLegLen, 0);
      hostGroup.add(collar);

      const lockBtn = makeMesh(`leg_lock_btn_${frameTag}_${sTag}`, buttonPinGeo, matHardware);
      lockBtn.position.set(lx + sx * (L.legW * 0.5 + 0.006 * S), -L.upperLegLen, 0);
      hostGroup.add(lockBtn);

      const lower = makeMesh(`leg_lower_${frameTag}_${sTag}`, lowerLegGeo, matDarkSteel);
      lower.position.set(lx, -L.upperLegLen - L.lowerLegLen * 0.5 + 0.010 * S, 0);
      hostGroup.add(lower);

      const foot = makeMesh(`leg_foot_${frameTag}_${sTag}`, footGeo, matRubber);
      foot.position.set(lx, -L.legLen, 0);
      foot.rotation.x = footTiltX;
      hostGroup.add(foot);

      makeStrutBetween(
        `leg_gusset_${frameTag}_${sTag}`,
        [lx - sx * 0.014 * S, -L.braceDrop + 0.095 * S, 0],
        [lx - sx * 0.115 * S, -L.braceDrop, 0],
        0.0085 * S,
        matHardware,
        { embed: 0.012 * S, parent: hostGroup }
      );
    }

    const brace = markNamedPart(makeMesh(`leg_cross_brace_${frameTag}`, crossBraceGeo, matDarkSteel));
    brace.position.set(0, -L.braceDrop, 0);
    hostGroup.add(brace);
  }

  buildLegFrame('front', legFrontOffset, L.activeSplayRad);
  buildLegFrame('rear', legRearOffset, -L.activeSplayRad);

  upperLegGeo.dispose();
  collarGeo.dispose();
  lowerLegGeo.dispose();
  footGeo.dispose();
  crossBraceGeo.dispose();
  buttonPinGeo.dispose();

  // Side Articulated Scissor Spreader Stays (Analytically coupled to activeSplayRad)
  const stayY = L.hingeY - L.stayDrop * Math.cos(L.activeSplayRad);
  const stayZ = L.hingeZ + L.stayDrop * Math.sin(L.activeSplayRad);
  const stayKneeY = stayY + foldAmount * 0.115 * S;
  const rivetGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.018 * S, 10);
  rivetGeo.rotateZ(Math.PI * 0.5);

  for (const [sTag, sx] of [['l', -1], ['r', 1]]) {
    const stayX = sx * (L.legX + L.legW * 0.5 + 0.008 * S);
    const pFront = [stayX, stayY, stayZ];
    const pMid = [stayX, stayKneeY, 0];
    const pRear = [stayX, stayY, -stayZ];

    makeStrutBetween(`scissor_stay_${sTag}_f`, pFront, pMid, 0.0085 * S, matHardware, { embed: 0.008 * S, parent: animGroup });
    makeStrutBetween(`scissor_stay_${sTag}_b`, pRear, pMid, 0.0085 * S, matHardware, { embed: 0.008 * S, parent: animGroup });

    const kneeRivet = makeMesh(`scissor_pivot_rivet_${sTag}`, rivetGeo, matAccent);
    kneeRivet.position.set(stayX, stayKneeY, 0);
    animGroup.add(kneeRivet);
  }
  rivetGeo.dispose();

  // ---- Optional Structure: End 2x4 Timber Cradles + Lower Folding Tool Tray & C-Clamp ----
  if (hasToolTray) {
    const cradlePts = [
      [-0.044 * S, 0.036 * S],
      [-0.028 * S, 0.036 * S],
      [-0.028 * S, -0.018 * S],
      [0.028 * S, -0.018 * S],
      [0.028 * S, 0.036 * S],
      [0.044 * S, 0.036 * S],
      [0.044 * S, -0.036 * S],
      [-0.044 * S, -0.036 * S]
    ];
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.054 * S, 0.005 * S, {
      axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    const pegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.3));

    for (const [sTag, sx] of [['l', -1], ['r', 1]]) {
      const cradle = markNamedPart(makeMesh(`timber_cradle_${sTag}`, cradleGeo, matDarkSteel));
      cradle.position.set(sx * (L.beamLen * 0.5 + 0.022 * S), L.beamY + 0.006 * S, 0);
      animGroup.add(cradle);

      const peg = makeMesh(`sheet_support_peg_${sTag}`, pegGeo, matAccent);
      peg.position.set(sx * (L.legX + L.legW * 0.5 + 0.012 * S), -L.legLen * 0.78, 0);
      legFrontOffset.add(peg);
    }
    cradleGeo.dispose();
    pegGeo.dispose();

    const spanZ = 2 * (L.hingeZ + L.braceDrop * Math.sin(L.openSplayRad));
    const trayW = L.legX * 1.72;
    const trayD = Math.min(0.28 * S, spanZ - 0.02 * S);
    const trayH = 0.032 * S;
    const trayGroup = markNamedPart(makeOffsetGroup(legRearOffset, 'folding_tray_offset', {
      rot: [-L.activeSplayRad + foldAmount * 1.25, 0, 0],
      pos: [0, -L.braceDrop + 0.016 * S, 0]
    }));

    const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.018 * S, 0.020 * S, 0.005 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('folding_tool_tray', trayGeo, matDarkSteel));
    trayMesh.position.set(0, trayH * 0.5, trayD * 0.5 - 0.012 * S);
    trayGroup.add(trayMesh);
    trayGeo.dispose();

    // Workshop C-Clamp resting inside tool tray
    const clampPts = [
      [-0.045 * S, 0.038 * S],
      [0.038 * S, 0.038 * S],
      [0.038 * S, 0.022 * S],
      [-0.028 * S, 0.022 * S],
      [-0.028 * S, -0.022 * S],
      [0.038 * S, -0.022 * S],
      [0.038 * S, -0.038 * S],
      [-0.045 * S, -0.038 * S]
    ];
    const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clampPts, 0.016 * S, 0.003 * S, {
      axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    const cClamp = makeMesh('tray_c_clamp_body', clampGeo, matAccent);
    cClamp.position.set(-trayW * 0.24, 0.020 * S, trayD * 0.52);
    cClamp.rotation.y = 0.22;
    trayGroup.add(cClamp);
    clampGeo.dispose();

    const screwGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.088 * S, 8);
    screwGeo.rotateX(Math.PI * 0.5);
    const cScrew = makeMesh('tray_c_clamp_screw', screwGeo, matHardware);
    cScrew.position.set(-trayW * 0.24 + 0.028 * S, 0.020 * S, trayD * 0.52);
    cScrew.rotation.y = 0.22;
    trayGroup.add(cScrew);
    screwGeo.dispose();

    // Tape measure resting in right side of tray
    const tapeBodyGeo = makeRoundedBox(0.072 * S, 0.034 * S, 0.068 * S, 0.010 * S, 2, 2.3);
    const tapeBody = makeMesh('tray_tape_measure', tapeBodyGeo, matPrimary);
    tapeBody.position.set(trayW * 0.26, 0.028 * S, trayD * 0.50);
    tapeBody.rotation.y = -0.35;
    trayGroup.add(tapeBody);
    tapeBodyGeo.dispose();

    const tapeGripGeo = makeRoundedBox(0.056 * S, 0.038 * S, 0.046 * S, 0.008 * S, 1, 2.2);
    const tapeGrip = makeMesh('tray_tape_grip', tapeGripGeo, matRubber);
    tapeGrip.position.set(trayW * 0.26, 0.028 * S, trayD * 0.50);
    tapeGrip.rotation.y = -0.35;
    trayGroup.add(tapeGrip);
    tapeGripGeo.dispose();
  }

  // ---- Standard Sockets & Colliders ----
  addSocket('top_stack', animGroup, [0, L.standH + L.padH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.beamLen * 0.32, L.standH + L.padH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addSocket('slot_2', animGroup, [L.beamLen * 0.32, L.standH + L.padH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addSocket('interior_socket', animGroup, [0, L.trayY + 0.032 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });

  addAutoCollider(beamMesh, {
    name: 'col_sawhorse_beam',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(legFrontOffset, {
    name: 'col_sawhorse_legs_front',
    type: 'box',
    parentNode: legFrontOffset,
    layer: 'prop'
  });
  addAutoCollider(legRearOffset, {
    name: 'col_sawhorse_legs_rear',
    type: 'box',
    parentNode: legRearOffset,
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