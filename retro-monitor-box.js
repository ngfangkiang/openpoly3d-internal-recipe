// Asset: retro_monitor_box | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Ruggedized retro field CRT monitor box with recessed screen, rear I/O bay, hinged top hatch, and optional whip antenna.
// Rig: hinge_mechanism (lid_pivot at upper-rear rim) | Sockets: interior_socket, top_stack.

export const meta = {
  id: 'retro_monitor_box',
  name: 'Retro Field Monitor Box',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'telemetry_display', 'customizable_colorway'],
  sceneTags: ['retro', 'monitor', 'crt', 'box', 'tech', 'industrial', 'telemetry', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top diagnostic hatch for data cartridges, chips, or status effects',
    top_stack: 'Top center of closed diagnostic lid for stacking gauges, tapes, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_olive',
      options: ['studio_olive', 'broadcast_slate', 'amber_crt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasAntennaRig: {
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
      label: 'Studio Olive Field Monitor',
      values: { colorway: 'studio_olive', accentColor: '', boxWidth: 0.56, hasAntennaRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Monitor',
      values: { colorway: 'broadcast_slate', accentColor: '', boxWidth: 0.44, hasAntennaRig: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Wide Amber Broadcast Box',
      values: { colorway: 'amber_crt', accentColor: '', boxWidth: 0.72, hasAntennaRig: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Telemetry Station',
      values: { colorway: 'broadcast_slate', accentColor: '#00E5FF', boxWidth: 0.60, hasAntennaRig: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Low-Profile Monitor',
      values: { colorway: 'amber_crt', accentColor: '#FF9E2C', boxWidth: 0.68, hasAntennaRig: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'retro_cassette_deck',
    'portable_oscilloscope',
    'industrial_cable_reel',
    'field_radio_transceiver'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_olive', 'broadcast_slate', 'amber_crt'], 'studio_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.44, 0.72, 0.56);
  const hasAntennaRig = options.hasAntennaRig !== undefined ? Boolean(options.hasAntennaRig) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasAntennaRig, openAmount, nightMode, scale: scaleVal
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
    studio_olive:    { body: '#5D6B58', bezel: '#353C38', rubber: '#272C2F', metal: '#B8C4D0', brass: '#D4A24C', glow: '#38E58C' },
    broadcast_slate: { body: '#4C5666', bezel: '#2C323B', rubber: '#22262E', metal: '#C0CCD8', brass: '#D4A24C', glow: '#00E5FF' },
    amber_crt:       { body: '#C7B89E', bezel: '#4A433B', rubber: '#2F2A26', metal: '#A8B2BC', brass: '#D9A043', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.032 * S;
  const boxW = boxWidth * S;
  const boxH = 0.40 * S;
  const boxD = 0.42 * S;
  const bodyCenterY = footH + boxH * 0.5;
  const topY = footH + boxH;

  const bezelW = boxW * 0.66;
  const bezelH = boxH * 0.78;
  const bezelD = 0.048 * S;
  const bezelRecess = 0.024 * S;
  const bezelCenterX = -boxW * 0.12;
  const bezelCenterY = bodyCenterY + 0.008 * S;
  const bezelCenterZ = boxD * 0.5 + bezelD * 0.5 - 0.010 * S;
  const screenW = bezelW - 0.068 * S;
  const screenH = bezelH - 0.068 * S;

  const ctrlX = boxW * 0.34;
  const topBayW = boxW * 0.76;
  const topBayH = 0.064 * S;
  const topBayD = boxD * 0.68;
  const topBayCenterY = topY + topBayH * 0.5 - 0.010 * S;
  const lidThick = 0.026 * S;
  const lidHingeY = topY + topBayH - 0.010 * S;
  const lidHingeZ = -topBayD * 0.5;

  const rearBayW = boxW * 0.74;
  const rearBayH = boxH * 0.56;
  const rearBayD = 0.042 * S;
  const rearBayCenterZ = -boxD * 0.5 - rearBayD * 0.5 + 0.010 * S;

  const L = strictLayout({
    S, footH, boxW, boxH, boxD, bodyCenterY, topY,
    bezelW, bezelH, bezelD, bezelRecess, bezelCenterX, bezelCenterY, bezelCenterZ, screenW, screenH,
    ctrlX, topBayW, topBayH, topBayD, topBayCenterY, lidThick, lidHingeY, lidHingeZ,
    rearBayW, rearBayH, rearBayD, rearBayCenterZ,
    hasAntennaRig: hasAntennaRig ? 1 : 0
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matBody = makeMat('mat_monitor_body', 'primary_surface', {
    color: pal.body, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matBezel = makeMat('mat_monitor_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.64, metalness: 0.10, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_monitor_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_monitor_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_monitor_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_monitor_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false
  });
  const matLed = makeMat('mat_monitor_led', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matPcb = makeMat('mat_monitor_pcb', 'secondary_trim', {
    color: '#2A5B42', roughness: 0.48, metalness: 0.16, microKind: 'panel_lines'
  });

  const matScreenDecal = makeCanvasDecal('mat_monitor_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1618';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(120, 235, 200, 0.22)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 20); ctx2d.lineTo(gx, h - 20); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(20, gy); ctx2d.lineTo(w - 20, gy); ctx2d.stroke();
    }

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    for (let i = 0; i <= 48; i++) {
      const px = 28 + (i / 48) * (w - 56);
      const py = h * 0.52 + Math.sin(i * 0.45) * h * 0.17 + Math.cos(i * 1.15) * h * 0.06;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('CH-01 TELEMETRY', 28, 48, w - 56);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('SIG 98.4%  LOCK OK', 28, h - 30, w - 56);

    for (let b = 0; b < 6; b++) {
      ctx2d.fillStyle = b < 5 ? glowHex : '#FF5A5F';
      ctx2d.fillRect(w - 110 + b * 14, 24, 9, 26);
    }
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
  }, {
    width: 512, height: 384, roughness: 0.24, metalness: 0.06,
    transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.92 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.92,
    nightUseAccent: true
  });

  const matRearPlate = makeCanvasDecal('mat_monitor_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#23282E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('MODEL RMB-84 FIELD', 18, 40, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('24V DC  CAUTION HIGH V', 18, 74, w - 36);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('SN-0492-MY  IP65 SEALED', 18, 104, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.28, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_olive;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_monitor_body) matByName.mat_monitor_body.color.set(p.body);
    if (matByName.mat_monitor_bezel) matByName.mat_monitor_bezel.color.set(p.bezel);
    if (matByName.mat_monitor_rubber) matByName.mat_monitor_rubber.color.set(p.rubber);
    if (matByName.mat_monitor_metal) matByName.mat_monitor_metal.color.set(p.metal);
    if (matByName.mat_monitor_brass) matByName.mat_monitor_brass.color.set(p.brass);
    if (matByName.mat_monitor_led) {
      matByName.mat_monitor_led.color.set(gHex);
      setDayEmissive(matByName.mat_monitor_led, gHex, 0.28);
      setNightEmissive(matByName.mat_monitor_led, gHex, 1.45);
    }
    if (matByName.mat_monitor_screen) {
      setDayEmissive(matByName.mat_monitor_screen, gHex, 0.24);
      setNightEmissive(matByName.mat_monitor_screen, gHex, 0.92);
    }
  });

  // 1. Primary Chassis & Shock Feet
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.024 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.97
  }));
  const chassisMesh = markNamedPart(makeMesh('monitor_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const footGeo = makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.012 * S, 1, 2.6);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.056 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`monitor_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.boxW * 0.5 - 0.058 * S), L.footH * 0.5, sz * (L.boxD * 0.5 - 0.058 * S));
      animGroup.add(foot);

      for (const [bIdx, by] of [[0, L.footH + 0.026 * S], [1, L.topY - 0.026 * S]]) {
        const bump = makeMesh(`monitor_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${bIdx}`, bumperGeo, matRubber);
        bump.position.set(sx * (L.boxW * 0.5 - 0.014 * S), by, sz * (L.boxD * 0.5 - 0.014 * S));
        animGroup.add(bump);

        const riv = makeMesh(`monitor_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${bIdx}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.boxW * 0.5 + 0.014 * S), by, sz * (L.boxD * 0.5 - 0.018 * S));
        animGroup.add(riv);
      }
    }
  }
  footGeo.dispose(); bumperGeo.dispose(); rivetGeo.dispose();

  // 2. Front Recessed CRT Bezel, Screen Decal & Glass Lens
  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.bezelW, L.bezelH, L.bezelD, 0.032 * S, L.bezelRecess, 0.010 * S, { upAxis: '+z' }
  ));
  const bezelMesh = markNamedPart(makeMesh('monitor_front_bezel', bezelGeo, matBezel));
  bezelMesh.position.set(L.bezelCenterX, L.bezelCenterY, L.bezelCenterZ);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const screenPlateGeo = makeRoundedBox(L.screenW, L.screenH, 0.006 * S, 0.002 * S, 1, 2.2);
  const screenPlate = markNamedPart(makeMesh('monitor_crt_backing', screenPlateGeo, matBezel, false));
  screenPlate.position.set(L.bezelCenterX, L.bezelCenterY, L.boxD * 0.5 + 0.017 * S);
  animGroup.add(screenPlate);
  screenPlateGeo.dispose();

  mountSurfaceDecal('monitor_crt_screen', screenPlate, matScreenDecal, [L.screenW * 0.96, L.screenH * 0.96], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.screenW * 0.98, L.screenH * 0.98, 0.008 * S, 0.003 * S, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('monitor_crt_glass', glassGeo, matGlass, false));
  glassMesh.position.set(L.bezelCenterX, L.bezelCenterY, L.boxD * 0.5 + 0.030 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 3. Front Right Control Cluster (Knobs, Buttons, Power LED, Speaker Grille)
  const ctrlPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.22, L.bezelH, 0.018 * S, 0.006 * S, 1, 2.6));
  const ctrlPlate = markNamedPart(makeMesh('monitor_ctrl_panel', ctrlPlateGeo, matBezel));
  ctrlPlate.position.set(L.ctrlX, L.bezelCenterY, L.boxD * 0.5 + 0.006 * S);
  animGroup.add(ctrlPlate);
  ctrlPlateGeo.dispose();

  const rKnob = 0.022 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob, 0], [rKnob * 1.04, 0.006 * S], [rKnob * 0.92, 0.022 * S], [rKnob * 0.78, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(14, 10));
  const knobCapGeo = makeRoundedBox(0.005 * S, 0.018 * S, 0.006 * S, 0.0015 * S, 1, 2.2);
  for (const [kIdx, ky] of [[1, L.bezelCenterY + 0.095 * S], [2, L.bezelCenterY + 0.032 * S], [3, L.bezelCenterY - 0.031 * S]]) {
    const knob = makeMesh(`monitor_dial_${kIdx}`, knobGeo, matMetal);
    knob.rotation.x = Math.PI / 2;
    knob.position.set(L.ctrlX, ky, L.boxD * 0.5 + 0.014 * S);
    animGroup.add(knob);

    const pointer = makeMesh(`monitor_dial_mark_${kIdx}`, knobCapGeo, matBrass, false);
    pointer.position.set(L.ctrlX, ky + 0.006 * S, L.boxD * 0.5 + 0.041 * S);
    animGroup.add(pointer);
  }
  knobGeo.dispose(); knobCapGeo.dispose();

  const rLed = 0.011 * S;
  const ledBezelGeo = new THREE.CylinderGeometry(rLed * 1.45, rLed * 1.55, 0.010 * S, 10);
  const ledBezel = makeMesh('monitor_led_bezel', ledBezelGeo, matBrass);
  ledBezel.rotation.x = Math.PI / 2;
  ledBezel.position.set(L.ctrlX - 0.024 * S, L.bezelCenterY - 0.088 * S, L.boxD * 0.5 + 0.016 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(rLed, 10, 8);
  const ledMesh = markNamedPart(makeMesh('monitor_power_led', ledGeo, matLed, false));
  ledMesh.position.set(L.ctrlX - 0.024 * S, L.bezelCenterY - 0.088 * S, L.boxD * 0.5 + 0.022 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.016 * S, 0.014 * S, 0.003 * S, 1, 2.4));
  for (const [bIdx, by] of [[1, L.bezelCenterY - 0.078 * S], [2, L.bezelCenterY - 0.104 * S]]) {
    const btn = makeMesh(`monitor_switch_${bIdx}`, btnGeo, bIdx === 1 ? matBrass : matMetal);
    btn.position.set(L.ctrlX + 0.020 * S, by, L.boxD * 0.5 + 0.018 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const slatGeo = makeRoundedBox(L.boxW * 0.17, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.0);
  for (let si = 0; si < 3; si++) {
    const slat = makeMesh(`monitor_speaker_slat_${si + 1}`, slatGeo, matRubber, false);
    slat.position.set(L.ctrlX, L.bezelCenterY - 0.132 * S + si * 0.011 * S, L.boxD * 0.5 + 0.016 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 4. Side Grab Handles
  const rHandle = 0.011 * S;
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.16 * S, 0.068 * S, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`monitor_handle_plate_${tag}`, handlePlateGeo, matBezel);
    plate.position.set(sx * (L.boxW * 0.5 + 0.004 * S), L.bodyCenterY, 0.02 * S);
    animGroup.add(plate);

    const barGeo = makeTaperedTube([
      [sx * (L.boxW * 0.5 - 0.006 * S), L.bodyCenterY - 0.055 * S, 0.02 * S],
      [sx * (L.boxW * 0.5 + 0.044 * S), L.bodyCenterY - 0.048 * S, 0.02 * S],
      [sx * (L.boxW * 0.5 + 0.044 * S), L.bodyCenterY + 0.048 * S, 0.02 * S],
      [sx * (L.boxW * 0.5 - 0.006 * S), L.bodyCenterY + 0.055 * S, 0.02 * S]
    ], rHandle, 14, 8, { capEnds: true });
    const bar = markNamedPart(makeMesh(`monitor_grab_handle_${tag}`, barGeo, matMetal));
    animGroup.add(bar);
    barGeo.dispose();
  }
  handlePlateGeo.dispose();

  // 5. Rear Recessed I/O Bay, BNC Jacks, Cooling Fins & Spec Plate (Back-3/4 Polish)
  const rearBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.rearBayW, L.rearBayH, L.rearBayD, 0.026 * S, 0.020 * S, 0.008 * S, { upAxis: '-z' }
  ));
  const rearBay = markNamedPart(makeMesh('monitor_rear_io_bay', rearBayGeo, matBezel));
  rearBay.position.set(0, L.bodyCenterY - 0.032 * S, L.rearBayCenterZ);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rJack = 0.013 * S;
  const jackGeo = makeLatheProfile([
    [0, 0], [rJack * 1.2, 0], [rJack * 1.2, 0.010 * S], [rJack * 0.85, 0.012 * S], [rJack * 0.85, 0.026 * S], [0, 0.026 * S]
  ], 10);
  for (let ji = 0; ji < 4; ji++) {
    const jx = -L.rearBayW * 0.30 + ji * (L.rearBayW * 0.20);
    const jack = makeMesh(`monitor_bnc_jack_${ji + 1}`, jackGeo, ji % 2 === 0 ? matBrass : matMetal);
    jack.rotation.x = -Math.PI / 2;
    jack.position.set(jx, L.bodyCenterY - 0.058 * S, -L.boxD * 0.5 - 0.010 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  const finGeo = makeRoundedBox(0.012 * S, L.boxH * 0.22, 0.024 * S, 0.003 * S, 1, 2.2);
  for (let fi = -3; fi <= 3; fi++) {
    const fin = makeMesh(`monitor_rear_fin_${fi + 4}`, finGeo, matRubber);
    fin.position.set(fi * (L.boxW * 0.095), L.topY - 0.072 * S, -L.boxD * 0.5 - 0.006 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const specBackingGeo = makeRoundedBox(L.rearBayW * 0.62, 0.064 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const specBacking = makeMesh('monitor_rear_spec_plate', specBackingGeo, matBezel, false);
  specBacking.position.set(0, L.bodyCenterY + 0.012 * S, -L.boxD * 0.5 - 0.014 * S);
  animGroup.add(specBacking);
  specBackingGeo.dispose();

  mountSurfaceDecal('monitor_rear_spec_decal', specBacking, matRearPlate, [L.rearBayW * 0.58, 0.058 * S], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 6. Top Recessed Diagnostic Cavity + Interior Signal Module
  const topBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.topBayW, L.topBayH, L.topBayD, 0.028 * S, 0.042 * S, 0.008 * S, { upAxis: '+y' }
  ));
  const topBay = markNamedPart(makeMesh('monitor_top_bay', topBayGeo, matBezel));
  topBay.position.set(0, L.topBayCenterY, 0);
  animGroup.add(topBay);
  topBayGeo.dispose();

  const pcbGeo = makeRoundedBox(L.topBayW - 0.076 * S, 0.012 * S, L.topBayD - 0.076 * S, 0.003 * S, 1, 2.2);
  const pcbMesh = markNamedPart(makeMesh('monitor_interior_pcb', pcbGeo, matPcb));
  pcbMesh.position.set(0, L.topY + 0.018 * S, 0);
  animGroup.add(pcbMesh);
  pcbGeo.dispose();

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const coreMesh = markNamedPart(makeMesh('monitor_signal_core', coreGeo, matLed, false));
  coreMesh.position.set(-L.topBayW * 0.16, L.topY + 0.036 * S, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const capGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.028 * S, 10);
  for (const [ci, cx, cz] of [[1, L.topBayW * 0.14, -0.04 * S], [2, L.topBayW * 0.14, 0.04 * S]]) {
    const cap = makeMesh(`monitor_capacitor_${ci}`, capGeo, matBrass);
    cap.position.set(cx, L.topY + 0.034 * S, cz);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // 7. Hinged Top Diagnostic Lid (Zeroed Rest Pose at Upper-Rear Rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topBayW + 0.016 * S, L.lidThick, L.topBayD + 0.016 * S, 0.008 * S, 1, 2.6));
  const lidMesh = markNamedPart(makeMesh('monitor_top_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidThick * 0.5, L.topBayD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ribGeo = makeRoundedBox(L.topBayW * 0.82, 0.010 * S, 0.024 * S, 0.003 * S, 1, 2.4);
  for (const [rIdx, rz] of [[1, L.topBayD * 0.25], [2, L.topBayD * 0.50], [3, L.topBayD * 0.75]]) {
    const rib = makeMesh(`monitor_lid_rib_${rIdx}`, ribGeo, matBezel);
    rib.position.set(0, L.lidThick + 0.003 * S, rz);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.044 * S, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`monitor_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(sx * (L.topBayW * 0.34), 0, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028 * S, 0.014 * S], [0.028 * S, 0.014 * S], [0.022 * S, -0.024 * S], [-0.022 * S, -0.024 * S]],
    0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const latch = markNamedPart(makeMesh('monitor_lid_latch', latchGeo, matBrass));
  latch.position.set(0, 0.004 * S, L.topBayD + 0.012 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  // 8. Optional Side Telescoping Whip Antenna Rig (Structure Knob)
  if (hasAntennaRig) {
    const antX = L.boxW * 0.5 + 0.022 * S;
    const antZ = -L.boxD * 0.22;

    const mountBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.068 * S, 0.056 * S, 0.008 * S, 1, 2.6));
    const mountBlock = markNamedPart(makeMesh('monitor_antenna_mount', mountBlockGeo, matBezel));
    mountBlock.position.set(L.boxW * 0.5 + 0.008 * S, L.topY - 0.075 * S, antZ);
    animGroup.add(mountBlock);
    mountBlockGeo.dispose();

    const rAntBase = 0.016 * S;
    const coilGeo = makeLatheProfile([
      [0, 0], [rAntBase, 0], [rAntBase * 1.15, 0.012 * S], [rAntBase * 0.88, 0.026 * S],
      [rAntBase * 1.12, 0.040 * S], [rAntBase * 0.85, 0.056 * S], [0, 0.056 * S]
    ], 12);
    const coilMesh = makeMesh('monitor_antenna_coil', coilGeo, matBrass);
    coilMesh.position.set(antX, L.topY - 0.044 * S, antZ);
    animGroup.add(coilMesh);
    coilGeo.dispose();

    const mastGeo = makeTaperedTube([
      [antX, L.topY + 0.008 * S, antZ],
      [antX + 0.006 * S, L.topY + 0.22 * S, antZ - 0.012 * S],
      [antX + 0.012 * S, L.topY + 0.42 * S, antZ - 0.024 * S]
    ], [0.008 * S, 0.0055 * S, 0.0035 * S], 12, 8, { capEnds: true });
    const mastMesh = markNamedPart(makeMesh('monitor_antenna_mast', mastGeo, matMetal));
    animGroup.add(mastMesh);
    mastGeo.dispose();

    const tipGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
    const tipMesh = makeMesh('monitor_antenna_beacon', tipGeo, matLed, false);
    tipMesh.position.set(antX + 0.012 * S, L.topY + 0.424 * S, antZ - 0.024 * S);
    animGroup.add(tipMesh);
    tipGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.topY + 0.032 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.008 * S, L.topBayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_monitor_box',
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