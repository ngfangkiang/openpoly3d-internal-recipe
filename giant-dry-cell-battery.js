// Asset: giant_dry_cell_battery | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'giant_dry_cell_battery',
  name: 'Giant Dry Cell Battery',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'power_source', 'openable_cover', 'customizable_colorway'],
  sceneTags: ['retro', 'tech', 'battery', 'dry_cell', 'power', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the hinged safety cover for stacking small meters or props',
    interior_socket: 'Positive brass terminal cap under the safety cover for power taps or spark VFX',
    slot_1: 'Front-left heavy busbar terminal lug for power cable or status attachments',
    slot_2: 'Front-right heavy busbar terminal lug for power cable or status attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_copper',
      options: ['classic_copper', 'heavy_duty_red', 'vintage_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cellHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.68,
      min: 1.20,
      max: 2.20,
      step: 0.10
    },
    hasProtectiveCage: {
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
      label: 'Classic Copper Dry Cell',
      values: { colorway: 'classic_copper', accentColor: '', cellHeight: 1.68, hasProtectiveCage: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Cell',
      values: { colorway: 'heavy_duty_red', accentColor: '', cellHeight: 1.20, hasProtectiveCage: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Mega Industrial Tower Cell',
      values: { colorway: 'vintage_teal', accentColor: '', cellHeight: 2.20, hasProtectiveCage: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Night Power Cell',
      values: { colorway: 'classic_copper', accentColor: '#00E5FF', cellHeight: 1.80, hasProtectiveCage: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Uncaged Red Cell',
      values: { colorway: 'heavy_duty_red', accentColor: '#FF9E2C', cellHeight: 1.50, hasProtectiveCage: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_voltmeter_console',
    'heavy_jumper_cable_coil',
    'industrial_power_switchbox',
    'giant_lightbulb_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_copper', 'heavy_duty_red', 'vintage_teal'], 'classic_copper');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cellHeight = clamp(options.cellHeight, 1.20, 2.20, 1.68);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cellHeight, hasProtectiveCage, openAmount, nightMode, scale: scaleVal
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
    classic_copper: { body: '#232830', band: '#C97A3E', steel: '#B4C0CC', brass: '#D8A84E', rubber: '#2C3138', lever: '#C93B4B', led: '#00E5FF', labelBg: '#1D2229', labelFg: '#F5C469' },
    heavy_duty_red: { body: '#B8343E', band: '#E8B84B', steel: '#BAC5D0', brass: '#DFB054', rubber: '#2B2F36', lever: '#FF9E2C', led: '#3FB950', labelBg: '#8E232C', labelFg: '#FFF4DA' },
    vintage_teal:   { body: '#2E7D78', band: '#E2C285', steel: '#AEB9C4', brass: '#D4A24C', rubber: '#2E333A', lever: '#D64550', led: '#FF9E2C', labelBg: '#205A56', labelFg: '#FFF6E5' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_copper;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rBody = 0.42 * S;
  const footH = 0.048 * S;
  const bodyH = cellHeight * S;
  const topCapY = footH + bodyH;
  const rSeal = rBody * 0.83;
  const rTerminal = 0.135 * S;
  const terminalH = 0.135 * S;
  const rLid = rBody * 0.74;
  const lidH = terminalH + 0.095 * S;
  const lidHingeY = topCapY + 0.018 * S;
  const lidHingeZ = -rBody * 0.78;
  const bandBotY = footH + bodyH * 0.72;
  const bandTopY = footH + bodyH * 0.955;
  const panelW = 0.36 * S;
  const panelH = 0.40 * S;
  const panelD = 0.082 * S;
  const panelY = footH + bodyH * 0.28;
  const panelZ = rBody + 0.018 * S;
  const rDial = 0.068 * S;
  const rCage = rBody + 0.056 * S;
  const cageBotY = footH + bodyH * 0.13;
  const cageTopY = footH + bodyH * 0.70;
  const rearPlateY = footH + bodyH * 0.44;
  const L = strictLayout({
    S, rBody, footH, bodyH, topCapY, rSeal, rTerminal, terminalH,
    rLid, lidH, lidHingeY, lidHingeZ, bandBotY, bandTopY,
    panelW, panelH, panelD, panelY, panelZ, rDial, rCage, cageBotY, cageTopY, rearPlateY
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const latheSeg = lodSeg(28, 16);

  const matBody = makeMat('mat_cell_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines'
  });
  const matBand = makeMat('mat_cell_band', 'secondary_trim', {
    color: pal.band, roughness: 0.34, metalness: 0.36, hdrMetalness: 0.78
  });
  const matSteel = makeMat('mat_cell_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_cell_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_cell_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matDarkIron = makeMat('mat_cell_dark', 'metal_hardware', {
    color: '#363D47', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
  });
  const matLever = makeMat('mat_cell_lever', 'secondary_trim', {
    color: pal.lever, roughness: 0.42, metalness: 0.05
  });
  const matGlass = makeMat('mat_cell_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matLed = makeMat('mat_cell_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_copper;
    const eHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cell_body) matByName.mat_cell_body.color.set(p.body);
    if (matByName.mat_cell_band) matByName.mat_cell_band.color.set(p.band);
    if (matByName.mat_cell_steel) matByName.mat_cell_steel.color.set(p.steel);
    if (matByName.mat_cell_brass) matByName.mat_cell_brass.color.set(p.brass);
    if (matByName.mat_cell_rubber) matByName.mat_cell_rubber.color.set(p.rubber);
    if (matByName.mat_cell_lever) matByName.mat_cell_lever.color.set(p.lever);
    if (matByName.mat_cell_led) {
      matByName.mat_cell_led.color.set(eHex);
      setDayEmissive(matByName.mat_cell_led, eHex, 0.24);
      setNightEmissive(matByName.mat_cell_led, eHex, 1.45);
    }
  });

  // 1. Heavy Rubberized Base Plinth & 4 Bolted Floor Feet
  const baseRingGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rBody + 0.032 * S, 0.008 * S],
    [L.rBody + 0.042 * S, 0.022 * S],
    [L.rBody + 0.042 * S, L.footH + 0.026 * S],
    [L.rBody + 0.024 * S, L.footH + 0.044 * S],
    [0, L.footH + 0.044 * S]
  ], latheSeg, null, 35);
  const baseRing = markNamedPart(makeMesh('battery_base_plinth', baseRingGeo, matRubber));
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.footH + 0.018 * S, 0.14 * S, 0.014 * S, 2, smoothVal));
  const lugBoltGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.022 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const fx = Math.sin(ang) * (L.rBody + 0.014 * S);
    const fz = Math.cos(ang) * (L.rBody + 0.014 * S);
    const foot = makeMesh(`battery_foot_${i + 1}`, footGeo, matDarkIron);
    foot.position.set(fx, (L.footH + 0.018 * S) * 0.5, fz);
    foot.rotation.y = ang;
    animGroup.add(foot);

    const bolt = makeMesh(`battery_foot_bolt_${i + 1}`, lugBoltGeo, matBrass);
    bolt.position.set(Math.sin(ang) * (L.rBody + 0.048 * S), L.footH + 0.020 * S, Math.cos(ang) * (L.rBody + 0.048 * S));
    animGroup.add(bolt);
  }
  footGeo.dispose();
  lugBoltGeo.dispose();

  // 2. Main Dry Cell Cylinder Body (Watertight Lathe)
  const bodyGeo = makeLatheProfile([
    [0, L.footH + 0.01 * S],
    [L.rBody * 0.96, L.footH + 0.01 * S],
    [L.rBody, L.footH + 0.045 * S],
    [L.rBody, L.footH + L.bodyH * 0.50],
    [L.rBody, L.topCapY - 0.036 * S],
    [L.rBody * 0.96, L.topCapY - 0.008 * S],
    [L.rSeal, L.topCapY - 0.008 * S],
    [L.rSeal, L.topCapY - 0.032 * S],
    [0, L.topCapY - 0.032 * S]
  ], latheSeg, null, 38);
  const bodyMesh = markNamedPart(makeMesh('battery_cell_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Lower & Upper Rolled Steel Crimp Lips + Iconic Stepped Copper/Contrast Top Band
  const lowerCrimpGeo = makeLatheProfile([
    [0, L.footH + 0.030 * S],
    [L.rBody + 0.016 * S, L.footH + 0.030 * S],
    [L.rBody + 0.022 * S, L.footH + 0.056 * S],
    [L.rBody + 0.022 * S, L.footH + 0.110 * S],
    [L.rBody + 0.009 * S, L.footH + 0.128 * S],
    [0, L.footH + 0.128 * S]
  ], latheSeg, null, 35);
  const lowerCrimp = markNamedPart(makeMesh('battery_lower_crimp', lowerCrimpGeo, matSteel));
  animGroup.add(lowerCrimp);
  lowerCrimpGeo.dispose();

  const bandGeo = makeLatheProfile([
    [0, L.bandBotY],
    [L.rBody + 0.009 * S, L.bandBotY],
    [L.rBody + 0.011 * S, L.bandBotY + 0.014 * S],
    [L.rBody + 0.011 * S, L.bandTopY - 0.014 * S],
    [L.rBody + 0.008 * S, L.bandTopY],
    [0, L.bandTopY]
  ], latheSeg, null, 35);
  const bandMesh = markNamedPart(makeMesh('battery_copper_band', bandGeo, matBand));
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const upperLipGeo = new THREE.TorusGeometry(L.rBody * 0.915, 0.036 * S, 10, latheSeg);
  const upperLip = markNamedPart(makeMesh('battery_upper_crimp', upperLipGeo, matSteel));
  upperLip.rotation.x = Math.PI * 0.5;
  upperLip.position.set(0, L.topCapY - 0.004 * S, 0);
  animGroup.add(upperLip);
  upperLipGeo.dispose();

  // 4. Recessed Dark Insulator Pitch Seal, Vent Plugs & Positive Brass Terminal (+)
  const sealGeo = makeLatheProfile([
    [0, L.topCapY - 0.042 * S],
    [L.rSeal + 0.01 * S, L.topCapY - 0.042 * S],
    [L.rSeal + 0.01 * S, L.topCapY - 0.012 * S],
    [L.rTerminal * 1.45, L.topCapY - 0.008 * S],
    [0, L.topCapY - 0.008 * S]
  ], latheSeg, null, 35);
  const sealMesh = markNamedPart(makeMesh('battery_insulator_seal', sealGeo, matRubber));
  animGroup.add(sealMesh);
  sealGeo.dispose();

  const ventGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.026 * S, 0.018 * S],
    [0.018 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 10, null, 35);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI * 0.5 + Math.PI * 0.25;
    const vent = makeMesh(`battery_vent_plug_${i + 1}`, ventGeo, matSteel);
    vent.position.set(Math.sin(a) * L.rBody * 0.56, L.topCapY - 0.016 * S, Math.cos(a) * L.rBody * 0.56);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const termGeo = makeLatheProfile([
    [0, L.topCapY - 0.022 * S],
    [L.rTerminal * 1.24, L.topCapY - 0.022 * S],
    [L.rTerminal * 1.24, L.topCapY + 0.020 * S],
    [L.rTerminal * 1.02, L.topCapY + 0.032 * S],
    [L.rTerminal * 1.02, L.topCapY + L.terminalH - 0.018 * S],
    [L.rTerminal * 0.88, L.topCapY + L.terminalH],
    [0, L.topCapY + L.terminalH]
  ], latheSeg, null, 35);
  const terminalMesh = markNamedPart(makeMesh('battery_positive_terminal', termGeo, matBrass));
  animGroup.add(terminalMesh);
  termGeo.dispose();

  const plusBarHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTerminal * 1.05, 0.018 * S, 0.028 * S, 0.005 * S, 1, 2.8));
  const plusBarVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, L.rTerminal * 1.05, 0.005 * S, 1, 2.8));
  const plusH = makeMesh('battery_plus_bar_h', plusBarHGeo, matDarkIron);
  plusH.position.set(0, L.topCapY + L.terminalH + 0.005 * S, 0);
  animGroup.add(plusH);
  const plusV = makeMesh('battery_plus_bar_v', plusBarVGeo, matDarkIron);
  plusV.position.set(0, L.topCapY + L.terminalH + 0.007 * S, 0);
  animGroup.add(plusV);
  plusBarHGeo.dispose();
  plusBarVGeo.dispose();

  // 5. Front Recessed Voltmeter & Power Breaker Console (+Z)
  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW + 0.036 * S, L.panelH + 0.036 * S, 0.12 * S, 0.018 * S, 2, smoothVal));
  const consoleSaddle = makeMesh('battery_console_saddle', saddleGeo, matDarkIron);
  consoleSaddle.position.set(0, L.panelY, L.rBody - 0.026 * S);
  animGroup.add(consoleSaddle);
  saddleGeo.dispose();

  const consoleGeo = makeRecessedPanel(L.panelW, L.panelH, L.panelD, 0.028 * S, 0.034 * S, 0.010 * S, { upAxis: '+z' });
  const consoleMesh = markNamedPart(makeMesh('battery_control_console', consoleGeo, matSteel));
  consoleMesh.position.set(0, L.panelY, L.panelZ);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  // Circular Analog Voltmeter Gauge
  const dialRimGeo = new THREE.TorusGeometry(L.rDial, 0.011 * S, 8, 18);
  const dialRim = makeMesh('battery_voltmeter_rim', dialRimGeo, matBrass);
  dialRim.position.set(-L.panelW * 0.18, L.panelY + L.panelH * 0.16, L.panelZ + L.panelD * 0.5 - 0.018 * S);
  animGroup.add(dialRim);
  dialRimGeo.dispose();

  const dialFaceGeo = new THREE.CylinderGeometry(L.rDial * 0.94, L.rDial * 0.94, 0.014 * S, 18);
  dialFaceGeo.rotateX(Math.PI * 0.5);
  const dialFace = makeMesh('battery_voltmeter_face', dialFaceGeo, matDarkIron);
  dialFace.position.set(-L.panelW * 0.18, L.panelY + L.panelH * 0.16, L.panelZ + L.panelD * 0.5 - 0.024 * S);
  animGroup.add(dialFace);
  dialFaceGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_voltmeter_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#F7F1E1';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#262C35';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    for (let t = 0; t <= 8; t++) {
      const a = Math.PI * 0.8 + (t / 8) * Math.PI * 1.4;
      ctx2d.strokeStyle = t >= 6 ? '#C93B4B' : '#262C35';
      ctx2d.lineWidth = t % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.66, cy + Math.sin(a) * r * 0.66);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.54, cy - r * 0.44);
    ctx2d.stroke();
    ctx2d.fillStyle = '#262C35';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('1.5V', cx, cy + r * 0.54, w * 0.52);
  }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.08 });
  mountSurfaceDecal('battery_voltmeter_dial', dialFace, matDialDecal, [L.rDial * 1.72, L.rDial * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4-Segment Illuminated Charge Level LED Bar
  const ledBarGeo = makeRoundedBox(0.064 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const led = makeMesh(`battery_charge_led_${i + 1}`, ledBarGeo, matLed, false);
    led.position.set(
      L.panelW * 0.24,
      L.panelY + L.panelH * 0.05 + i * 0.036 * S,
      L.panelZ + L.panelD * 0.5 - 0.020 * S
    );
    animGroup.add(led);
  }
  ledBarGeo.dispose();

  // Articulated Breaker Switch Lever (lever_pivot, Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.panelY - L.panelH * 0.20, L.panelZ + L.panelD * 0.5 - 0.016 * S], {
    role: 'switch_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [openAmount > 0.25 ? -0.46 : 0.46, 0, 0] });
  const leverBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const leverBase = makeMesh('battery_lever_hub', leverBaseGeo, matDarkIron);
  leverBase.position.set(0, 0, 0.004 * S);
  leverPivot.add(leverBase);
  leverBaseGeo.dispose();

  const leverArmGeo = new THREE.CylinderGeometry(0.010 * S, 0.012 * S, 0.082 * S, 8);
  leverArmGeo.rotateX(Math.PI * 0.5);
  const leverArm = makeMesh('battery_lever_shaft', leverArmGeo, matSteel);
  leverArm.position.set(0, 0, 0.040 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.034 * S, 0.034 * S, 0.012 * S, 2, 2.4));
  const leverGrip = markNamedPart(makeMesh('battery_lever_grip', leverGripGeo, matLever));
  leverGrip.position.set(0, 0, 0.082 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // Twin Heavy Brass Busbar Terminal Lugs Flanking Lower Console
  const lugBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.062 * S, 0.010 * S, 1, 2.8));
  const wingNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.034 * S, -0.010 * S], [0.034 * S, -0.010 * S], [0.026 * S, 0.014 * S], [-0.026 * S, 0.014 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = makeMesh(`battery_busbar_${tag}`, lugBodyGeo, matBrass);
    lug.position.set(sx * (L.panelW * 0.5 + 0.022 * S), L.panelY - L.panelH * 0.24, L.panelZ - 0.012 * S);
    animGroup.add(lug);

    const wing = makeMesh(`battery_busbar_nut_${tag}`, wingNutGeo, matBrass);
    wing.position.set(sx * (L.panelW * 0.5 + 0.022 * S), L.panelY - L.panelH * 0.24, L.panelZ + 0.026 * S);
    animGroup.add(wing);
  }
  lugBodyGeo.dispose();
  wingNutGeo.dispose();

  // 6. Front Dry Cell Brand Wrapper Decal (Mounted on Unobstructed Upper-Mid +Z Face)
  const matBrandDecal = makeCanvasDecal('mat_cell_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.labelFg;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.labelFg;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('GIANT DRY CELL', w * 0.5, 72, w - 64);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.52, 92);
    ctx2d.lineTo(w * 0.44, 152);
    ctx2d.lineTo(w * 0.51, 152);
    ctx2d.lineTo(w * 0.47, 206);
    ctx2d.lineTo(w * 0.57, 138);
    ctx2d.lineTo(w * 0.50, 138);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = pal.labelFg;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.fillText('+ 1.5V', w * 0.23, 166, w * 0.34);
    ctx2d.fillText('HEAVY', w * 0.77, 150, w * 0.34);
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('DUTY D-MAX', w * 0.77, 188, w * 0.34);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('OPENPOLY3D POWER WORKS', w * 0.5, 232, w - 64);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('battery_front_brand_label', bodyMesh, matBrandDecal, [L.rBody * 1.18, L.bodyH * 0.26], {
    face: '+z',
    offsetUV: [0, L.bodyH * 0.09],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 7. Rear Stamped Spec Plate & Grounding Bus Strap (-Z for Back-3/4 Polish)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.34 * S, 0.048 * S, 0.012 * S, 2, smoothVal));
  const rearPlate = markNamedPart(makeMesh('battery_rear_spec_plate', rearPlateGeo, matSteel));
  rearPlate.position.set(0, L.rearPlateY, -L.rBody + 0.008 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_cell_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8B84B';
    ctx2d.fillRect(14, 14, w - 28, 46);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION · HIGH AMP', w * 0.5, 46, w - 40);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('TYPE: ZINC-CARBON', w * 0.5, 106, w - 40);
    ctx2d.fillText('NOMINAL: 1.5V DC', w * 0.5, 144, w - 40);
    ctx2d.fillText('DO NOT SHORT +/-', w * 0.5, 182, w - 40);
    ctx2d.fillStyle = '#8B949E';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('MODEL OP3D-DC900', w * 0.5, 224, w - 40);
  }, { size: 256, roughness: 0.36, metalness: 0.14 });
  mountSurfaceDecal('battery_rear_spec_decal', rearPlate, matRearDecal, [0.28 * S, 0.28 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const groundStrapGeo = makeTaperedTube([
    [0, L.rearPlateY - 0.15 * S, -L.rBody - 0.012 * S],
    [0, L.rearPlateY - 0.24 * S, -L.rBody - 0.030 * S],
    [0, L.footH + 0.11 * S, -L.rBody - 0.028 * S],
    [0, L.footH + 0.07 * S, -L.rBody - 0.008 * S]
  ], 0.018 * S, 12, 8, { profile: 'strap', aspect: 0.35, normalHint: [0, 0, -1] });
  const groundStrap = makeMesh('battery_ground_strap', groundStrapGeo, matBrass);
  animGroup.add(groundStrap);
  groundStrapGeo.dispose();

  // 8. Decorative 1.5x Rivets Around Copper Band & Lower Crimp
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rx = Math.sin(a) * (L.rBody + 0.011 * S);
    const rz = Math.cos(a) * (L.rBody + 0.011 * S);
    const rvTop = makeMesh(`battery_rivet_top_${i + 1}`, rivetGeo, matBrass);
    rvTop.position.set(rx, L.bandBotY + 0.022 * S, rz);
    animGroup.add(rvTop);

    const rvBot = makeMesh(`battery_rivet_bot_${i + 1}`, rivetGeo, matBrass);
    rvBot.position.set(Math.sin(a) * (L.rBody + 0.020 * S), L.footH + 0.082 * S, Math.cos(a) * (L.rBody + 0.020 * S));
    animGroup.add(rvBot);
  }
  rivetGeo.dispose();

  // 9. Hinged Top Terminal Safety Cover (lid_pivot at Upper-Rear Rim, Zeroed Rest Pose)
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.060 * S, 0.072 * S, 0.012 * S, 1, 2.8));
  const hingeBase = makeMesh('battery_lid_hinge_base', hingeBaseGeo, matDarkIron);
  hingeBase.position.set(0, L.lidHingeY - 0.014 * S, L.lidHingeZ);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const hingeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.032 * S, 0.085 * S, 0.008 * S, 1, 2.8));
  const hingeArm = makeMesh('battery_lid_hinge_arm', hingeArmGeo, matSteel);
  hingeArm.position.set(0, 0.012 * S, 0.035 * S);
  lidOffset.add(hingeArm);
  hingeArmGeo.dispose();

  const lidRimGeo = new THREE.TorusGeometry(L.rLid, 0.022 * S, 8, latheSeg);
  const lidRim = markNamedPart(makeMesh('battery_safety_lid_rim', lidRimGeo, matSteel));
  lidRim.rotation.x = Math.PI * 0.5;
  lidRim.position.set(0, 0.018 * S, lidCenterZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, L.lidH],
    [L.rLid * 0.45, L.lidH - 0.010 * S],
    [L.rLid * 0.80, L.lidH * 0.74],
    [L.rLid * 0.96, 0.024 * S],
    [L.rLid * 0.90, 0.024 * S],
    [L.rLid * 0.74, L.lidH * 0.70],
    [L.rLid * 0.40, L.lidH - 0.024 * S],
    [0, L.lidH - 0.024 * S]
  ], latheSeg, null, 35);
  const domeMesh = markNamedPart(makeMesh('battery_safety_dome', domeGeo, matGlass, false));
  domeMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(domeMesh);
  domeGeo.dispose();

  for (const [rIdx, rotY] of [[1, 0], [2, Math.PI * 0.5]]) {
    const ribPts = [];
    for (let k = 0; k <= 8; k++) {
      const a = -Math.PI * 0.48 + (k / 8) * Math.PI * 0.96;
      ribPts.push([Math.sin(a) * (L.rLid + 0.008 * S), Math.cos(a) * L.lidH + 0.014 * S, 0]);
    }
    const ribGeo = makeTaperedTube(ribPts, 0.013 * S, 12, 8, { profile: 'round' });
    const rib = makeMesh(`battery_lid_rib_${rIdx}`, ribGeo, matBrass);
    rib.rotation.y = rotY;
    rib.position.set(0, 0, lidCenterZ);
    lidOffset.add(rib);
    ribGeo.dispose();
  }

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const lidLatch = makeMesh('battery_lid_latch', latchGeo, matBrass);
  lidLatch.position.set(0, 0.004 * S, lidCenterZ + L.rLid + 0.016 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  // 10. Optional Protective Steel Roll-Cage & Side Carry Handles (Structure Knob)
  if (hasProtectiveCage) {
    const ringGeo = new THREE.TorusGeometry(L.rCage, 0.020 * S, 8, latheSeg);
    for (const [cIdx, cy] of [[1, L.cageBotY], [2, L.cageTopY]]) {
      const ring = markNamedPart(makeMesh(`battery_cage_ring_${cIdx}`, ringGeo, matSteel));
      ring.rotation.x = Math.PI * 0.5;
      ring.position.set(0, cy, 0);
      animGroup.add(ring);
    }
    ringGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.056 * S, 0.072 * S, 0.008 * S, 1, 2.8));
    const cageAngles = [0.84, -0.84, Math.PI - 0.84, -(Math.PI - 0.84)];
    for (let i = 0; i < cageAngles.length; i++) {
      const a = cageAngles[i];
      const sx = Math.sin(a);
      const sz = Math.cos(a);
      const pBot = [sx * L.rCage, L.cageBotY, sz * L.rCage];
      const pTop = [sx * L.rCage, L.cageTopY, sz * L.rCage];
      makeStrutBetween(`battery_cage_strut_${i + 1}`, pBot, pTop, 0.018 * S, matSteel, {
        embed: 0.016 * S, radialSeg: 10, parent: animGroup
      });

      for (const [bIdx, cy] of [[1, L.cageBotY], [2, L.cageTopY]]) {
        const blk = makeMesh(`battery_cage_clamp_${i + 1}_${bIdx}`, clampGeo, matDarkIron);
        blk.position.set(sx * (L.rBody + 0.026 * S), cy, sz * (L.rBody + 0.026 * S));
        blk.rotation.y = a;
        animGroup.add(blk);
      }
    }
    clampGeo.dispose();

    const handleGripGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.14 * S, 10);
    handleGripGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const hY = L.footH + L.bodyH * 0.54;
      const bailGeo = makeTaperedTube([
        [sx * (L.rBody - 0.010 * S), hY, -0.09 * S],
        [sx * (L.rCage + 0.048 * S), hY, -0.08 * S],
        [sx * (L.rCage + 0.048 * S), hY, 0.08 * S],
        [sx * (L.rBody - 0.010 * S), hY, 0.09 * S]
      ], 0.015 * S, 14, 8, { profile: 'round' });
      const bail = markNamedPart(makeMesh(`battery_side_handle_${tag}`, bailGeo, matSteel));
      animGroup.add(bail);
      bailGeo.dispose();

      const grip = makeMesh(`battery_side_grip_${tag}`, handleGripGeo, matRubber);
      grip.position.set(sx * (L.rCage + 0.048 * S), hY, 0);
      animGroup.add(grip);
    }
    handleGripGeo.dispose();
  }

  // 11. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.topCapY + L.terminalH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.022 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.panelW * 0.5 + 0.022 * S, L.panelY - L.panelH * 0.24, L.panelZ + 0.042 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-(L.panelW * 0.5 + 0.022 * S), L.panelY - L.panelH * 0.24, L.panelZ + 0.042 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_battery_body',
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