// Asset: teleprompter_glass | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Broadcast beamsplitter teleprompter with tripod pedestal, recessed monitor, articulated 45° glass hood, and sliding camera sled.

export const meta = {
  id: 'teleprompter_glass',
  name: 'Teleprompter Glass',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['studio_equipment', 'articulated_glass', 'adjustable_sled', 'night_emissive_tally'],
  sceneTags: ['teleprompter', 'glass', 'broadcast', 'creator_studio', 'camera', 'streaming', 'workstation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Prompter monitor deck center for tablet or script controller placement',
    top_stack: 'Top cold-shoe rail on the beamsplitter hood for tally lights or shotgun mics',
    slot_1: 'Rear 15mm rail quick-release sled plate for mounting a studio camera'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'broadcast_obsidian',
      options: ['broadcast_obsidian', 'studio_silver', 'creator_coral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 0.85,
      max: 1.68,
      step: 0.05
    },
    glassWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.62,
      step: 0.04
    },
    hasCameraSled: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.6,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Broadcast Obsidian Rig',
      values: { colorway: 'broadcast_obsidian', accentColor: '', standHeight: 1.38, glassWidth: 0.48, hasCameraSled: true, openAmount: 0.6, nightMode: false }
    },
    compact_min: {
      label: 'Compact Desk Prompter',
      values: { colorway: 'studio_silver', accentColor: '', standHeight: 0.85, glassWidth: 0.36, hasCameraSled: false, openAmount: 0.2, nightMode: false }
    },
    grand_max: {
      label: 'Studio Anchor Teleprompter',
      values: { colorway: 'broadcast_obsidian', accentColor: '#FF3B6B', standHeight: 1.68, glassWidth: 0.62, hasCameraSled: true, openAmount: 1.0, nightMode: false }
    },
    night_or_state: {
      label: 'On-Air Live Studio',
      values: { colorway: 'broadcast_obsidian', accentColor: '#00E5FF', standHeight: 1.42, glassWidth: 0.50, hasCameraSled: true, openAmount: 0.7, nightMode: true }
    },
    alt_silhouette: {
      label: 'Creator Coral Hood',
      values: { colorway: 'creator_coral', accentColor: '#FF9E2C', standHeight: 1.18, glassWidth: 0.44, hasCameraSled: false, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'studio_boom_microphone',
    'creator_ring_light',
    'broadcast_studio_camera',
    'audio_mixer_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['broadcast_obsidian', 'studio_silver', 'creator_coral'], 'broadcast_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.85, 1.68, 1.38);
  const glassWidth = clamp(options.glassWidth, 0.36, 0.62, 0.48);
  const hasCameraSled = options.hasCameraSled !== undefined ? Boolean(options.hasCameraSled) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.6);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, standHeight, glassWidth, hasCameraSled, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    broadcast_obsidian: { body: '#2B313B', trim: '#1E2229', metal: '#B8C4D0', brass: '#D4A24C', glass: '#A2DDF8', tally: '#FF3B4E', screen: '#00E5FF' },
    studio_silver:      { body: '#D4DCE5', trim: '#3A414C', metal: '#C6D1DC', brass: '#CFA052', glass: '#B2E4FA', tally: '#FF4F3B', screen: '#2F8CFF' },
    creator_coral:      { body: '#D95D52', trim: '#2E333D', metal: '#C2CDD8', brass: '#E2B45A', glass: '#A8E2FF', tally: '#FF9E2C', screen: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.broadcast_obsidian;
  const tallyHex = resolveHex(accentColor, pal.tally);
  const screenHex = resolveHex(accentColor, pal.screen);

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);
  const footSpread = clamp(0.28 + (standHeight - 0.85) * 0.14, 0.28, 0.40, 0.35);
  const hubY = 0.20;
  const collarY = hubY + (standHeight - hubY - 0.30) * 0.56;
  const headBaseY = standHeight - 0.28;
  const railY = headBaseY + 0.068;
  const railSpanX = 0.064;
  const railFrontZ = 0.24;
  const railRearZ = hasCameraSled ? -0.34 : -0.14;
  const monW = glassWidth;
  const monD = clamp(glassWidth * 0.62, 0.24, 0.36, 0.30);
  const monH = 0.044;
  const monCenterZ = 0.11;
  const monY = railY + 0.018 + monH * 0.5;
  const glassW = glassWidth;
  const glassH = clamp(glassWidth * 0.72, 0.26, 0.44, 0.345);
  const frameBar = 0.024;
  const frameThick = 0.022;
  const hingeY = monY + monH * 0.5 + 0.008;
  const hingeZ = monCenterZ - monD * 0.5 + 0.012;
  const openMaxRad = 1.047;
  const sledStroke = 0.12;
  const rColLower = 0.024;
  const rColUpper = 0.017;
  const rRod = 0.0085;
  const rFootPad = 0.036;

  const L = strictLayout({
    standHeight, footSpread, hubY, collarY, headBaseY, railY, railSpanX,
    railFrontZ, railRearZ, monW, monD, monH, monCenterZ, monY,
    glassW, glassH, frameBar, frameThick, hingeY, hingeZ, openMaxRad,
    sledStroke, rColLower, rColUpper, rRod, rFootPad, hasCameraSled
  });

  const matBody = makeMat('mat_prompter_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.14, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_prompter_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_prompter_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_prompter_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_beamsplitter_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.18,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matTally = makeMat('mat_tally_led', 'emissive_core', {
    color: tallyHex, roughness: 0.14, metalness: 0.08,
    emissive: tallyHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: tallyHex, dayEmissiveIntensity: 0.28,
    nightEmissive: tallyHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_status_led', 'emissive_core', {
    color: screenHex, roughness: 0.14, metalness: 0.08,
    emissive: screenHex, emissiveIntensity: nightMode ? 1.30 : 0.22,
    dayEmissive: screenHex, dayEmissiveIntensity: 0.22,
    nightEmissive: screenHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  const matMonitorScreen = makeCanvasDecal('mat_prompter_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B111A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#152233';
    ctx2d.fillRect(0, 0, w, 46);
    ctx2d.fillStyle = '#FF3B4E';
    ctx2d.beginPath();
    ctx2d.arc(28, 23, 8, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F2F7FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('ON AIR  CH-01', 46, 30, 210);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 19px monospace';
    ctx2d.fillText('00:14:28', w - 122, 30, 108);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.beginPath();
    ctx2d.moveTo(18, 128);
    ctx2d.lineTo(38, 140);
    ctx2d.lineTo(18, 152);
    ctx2d.closePath();
    ctx2d.fill();
    const lines = [
      'WELCOME BACK TO THE',
      'EVENING TECH BRIEFING.',
      'NEXT UP: STUDIO OPTICS',
      'AND LIVE DEMO CUE #4.'
    ];
    ctx2d.font = 'bold 28px sans-serif';
    lines.forEach((line, idx) => {
      ctx2d.fillStyle = idx === 1 ? '#FFFFFF' : '#9DC2DE';
      ctx2d.fillText(line, 50, 100 + idx * 52, w - 72);
    });
    ctx2d.fillStyle = '#1F344D';
    ctx2d.fillRect(24, h - 28, w - 48, 10);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(24, h - 28, (w - 48) * 0.62, 10);
  }, {
    width: 512, height: 320, transparent: false, roughness: 0.18, metalness: 0.06,
    emissive: screenHex, emissiveIntensity: nightMode ? 1.15 : 0.30,
    dayEmissive: screenHex, dayEmissiveIntensity: 0.30,
    nightEmissive: screenHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  const matGlassScript = makeCanvasDecal('mat_glass_script_reflection', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(130, 232, 255, 0.45)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = 'rgba(255, 210, 76, 0.92)';
    ctx2d.beginPath();
    ctx2d.moveTo(34, h * 0.44);
    ctx2d.lineTo(54, h * 0.50);
    ctx2d.lineTo(34, h * 0.56);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.font = 'bold 30px sans-serif';
    const cueLines = ['LIVE SCRIPT CUE', 'KEEP EYE CONTACT', 'SMILE ON CAMERA'];
    cueLines.forEach((txt, idx) => {
      ctx2d.fillStyle = idx === 1 ? 'rgba(240, 252, 255, 0.90)' : 'rgba(140, 224, 255, 0.62)';
      ctx2d.fillText(txt, 70, 102 + idx * 62, w - 98);
    });
  }, {
    width: 512, height: 320, transparent: true, roughness: 0.10, metalness: 0.05,
    renderOrder: 6,
    emissive: screenHex, emissiveIntensity: nightMode ? 1.05 : 0.24,
    dayEmissive: screenHex, dayEmissiveIntensity: 0.24,
    nightEmissive: screenHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
  });

  const matRearPlate = makeCanvasDecal('mat_rear_io_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6D7A8C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('OPTIC-70/30 PRO', 16, 32, w - 32);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('HDMI   SDI   12V DC', 16, 66, w - 32);
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.fillRect(16, 84, 38, 22);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(68, 84, 38, 22);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(120, 84, 22, 22);
  }, { width: 256, height: 128, transparent: false, roughness: 0.36, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.broadcast_obsidian;
    const tHex = rHex(applied.accentColor, p.tally);
    const sHex = rHex(applied.accentColor, p.screen);
    if (matByName.mat_prompter_body) matByName.mat_prompter_body.color.set(p.body);
    if (matByName.mat_prompter_trim) matByName.mat_prompter_trim.color.set(p.trim);
    if (matByName.mat_prompter_metal) matByName.mat_prompter_metal.color.set(p.metal);
    if (matByName.mat_prompter_brass) matByName.mat_prompter_brass.color.set(p.brass);
    if (matByName.mat_beamsplitter_glass) matByName.mat_beamsplitter_glass.color.set(p.glass);
    if (matByName.mat_tally_led) {
      matByName.mat_tally_led.color.set(tHex);
      setDayEmissive(matByName.mat_tally_led, tHex, 0.28);
      setNightEmissive(matByName.mat_tally_led, tHex, 1.50);
    }
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(sHex);
      setDayEmissive(matByName.mat_status_led, sHex, 0.22);
      setNightEmissive(matByName.mat_status_led, sHex, 1.30);
    }
    if (matByName.mat_prompter_screen) {
      setDayEmissive(matByName.mat_prompter_screen, sHex, 0.30);
      setNightEmissive(matByName.mat_prompter_screen, sHex, 1.15);
    }
    if (matByName.mat_glass_script_reflection) {
      setDayEmissive(matByName.mat_glass_script_reflection, sHex, 0.24);
      setNightEmissive(matByName.mat_glass_script_reflection, sHex, 1.05);
    }
  });

  // ---- 1. Tripod Pedestal Base & Spreader Struts ----
  const hubGeo = makeLatheProfile([
    [0, 0.14], [0.044, 0.14], [0.052, 0.165], [0.052, 0.225], [0.040, 0.245], [0, 0.245]
  ], 14);
  const tripodHub = markNamedPart(makeMesh('tripod_center_hub', hubGeo, matBody));
  animGroup.add(tripodHub);
  hubGeo.dispose();

  const lowerHubGeo = makeLatheProfile([
    [0, 0.082], [0.036, 0.082], [0.040, 0.098], [0.036, 0.122], [0, 0.122]
  ], 12);
  const lowerHub = makeMesh('tripod_spreader_hub', lowerHubGeo, matMetal);
  animGroup.add(lowerHub);
  lowerHubGeo.dispose();

  const footPadGeo = makeLatheProfile([
    [0, 0], [L.rFootPad, 0], [L.rFootPad, 0.016], [L.rFootPad * 0.72, 0.028], [0, 0.028]
  ], 12);
  const legAngles = [Math.PI / 6, (5 * Math.PI) / 6, -Math.PI / 2];
  for (let i = 0; i < legAngles.length; i++) {
    const ang = legAngles[i];
    const fx = Math.cos(ang) * L.footSpread;
    const fz = Math.sin(ang) * L.footSpread;
    const hx = Math.cos(ang) * 0.036;
    const hz = Math.sin(ang) * 0.036;
    const midX = fx * 0.56;
    const midZ = fz * 0.56;
    const midY = 0.022 + (L.hubY - 0.022) * 0.46;

    makeStrutBetween(`tripod_leg_${i + 1}`, [hx, L.hubY, hz], [fx, 0.020, fz], [0.015, 0.012], matBody, {
      parent: animGroup, embed: 0.016
    });
    makeStrutBetween(`tripod_spreader_${i + 1}`, [hx * 0.8, 0.102, hz * 0.8], [midX, midY, midZ], 0.008, matMetal, {
      parent: animGroup, embed: 0.014
    });
    const footPad = makeMesh(`tripod_foot_${i + 1}`, footPadGeo, matTrim);
    footPad.position.set(fx, 0, fz);
    animGroup.add(footPad);
  }
  footPadGeo.dispose();

  // ---- 2. Telescoping Center Column & Locking Collar ----
  const lowerColGeo = makeLatheProfile([
    [0, 0.088], [L.rColLower, 0.088], [L.rColLower, L.collarY + 0.015], [0, L.collarY + 0.015]
  ], 14);
  const lowerCol = markNamedPart(makeMesh('stand_column_lower', lowerColGeo, matBody));
  animGroup.add(lowerCol);
  lowerColGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, L.collarY - 0.024], [L.rColLower + 0.008, L.collarY - 0.024],
    [L.rColLower + 0.012, L.collarY - 0.012], [L.rColLower + 0.012, L.collarY + 0.014],
    [L.rColUpper + 0.010, L.collarY + 0.026], [0, L.collarY + 0.026]
  ], 14);
  const lockCollar = markNamedPart(makeMesh('stand_lock_collar', collarGeo, matBrass));
  animGroup.add(lockCollar);
  collarGeo.dispose();

  const clampKnobGeo = makeLatheProfile([
    [0, 0], [0.014, 0], [0.016, 0.018], [0.012, 0.026], [0, 0.026]
  ], 10);
  const clampKnob = makeMesh('stand_clamp_knob', clampKnobGeo, matTrim);
  clampKnob.rotation.z = -Math.PI / 2;
  clampKnob.position.set(L.rColLower + 0.008, L.collarY, 0);
  animGroup.add(clampKnob);
  clampKnobGeo.dispose();

  const upperColGeo = makeLatheProfile([
    [0, L.collarY], [L.rColUpper, L.collarY], [L.rColUpper, L.headBaseY + 0.02], [0, L.headBaseY + 0.02]
  ], 14);
  const upperCol = markNamedPart(makeMesh('stand_column_upper', upperColGeo, matMetal));
  animGroup.add(upperCol);
  upperColGeo.dispose();

  const cableClipGeo = makeRoundedBox(0.028, 0.026, 0.022, 0.006, 1, smooth);
  for (let c = 0; c < 2; c++) {
    const clip = makeMesh(`column_cable_clip_${c + 1}`, cableClipGeo, matTrim);
    clip.position.set(0, L.hubY + 0.14 + c * ((L.collarY - L.hubY) * 0.52), -L.rColLower - 0.006);
    animGroup.add(clip);
  }
  cableClipGeo.dispose();

  // ---- 3. Fluid Pan/Tilt Head & Twin 15mm Support Rails ----
  const yokeBase = markNamedPart(makeMesh('fluid_head_yoke', bakeConvexEdgeHighlight(
    makeRoundedBox(0.115, 0.072, 0.13, 0.014, 2, smooth)
  ), matBody));
  yokeBase.position.set(0, L.headBaseY + 0.026, -0.02);
  animGroup.add(yokeBase);

  const dialGeo = makeLatheProfile([
    [0, 0], [0.026, 0], [0.028, 0.016], [0.022, 0.024], [0, 0.024]
  ], 12);
  for (const sgn of [-1, 1]) {
    const dial = makeMesh(`head_tension_dial_${sgn > 0 ? 'l' : 'r'}`, dialGeo, matBrass);
    dial.rotation.z = sgn > 0 ? -Math.PI / 2 : Math.PI / 2;
    dial.position.set(sgn * 0.056, L.headBaseY + 0.028, -0.02);
    animGroup.add(dial);
  }
  dialGeo.dispose();

  const railBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railSpanX * 2 + 0.044, 0.032, 0.056, 0.008, 2, smooth));
  const railBlock = markNamedPart(makeMesh('rail_clamp_block', railBlockGeo, matMetal));
  railBlock.position.set(0, L.railY, -0.02);
  animGroup.add(railBlock);
  railBlockGeo.dispose();

  const endCapGeo = makeLatheProfile([[0, 0], [0.012, 0], [0.012, 0.014], [0.008, 0.018], [0, 0.018]], 10);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rx = sgn * L.railSpanX;
    makeStrutBetween(`support_rail_${tag}`, [rx, L.railY, L.railRearZ], [rx, L.railY, L.railFrontZ], L.rRod, matMetal, {
      parent: animGroup, embed: 0.006
    });
    const capF = makeMesh(`rail_cap_f_${tag}`, endCapGeo, matBrass);
    capF.rotation.x = Math.PI / 2;
    capF.position.set(rx, L.railY, L.railFrontZ - 0.002);
    const capB = makeMesh(`rail_cap_b_${tag}`, endCapGeo, matBrass);
    capB.rotation.x = -Math.PI / 2;
    capB.position.set(rx, L.railY, L.railRearZ + 0.002);
    animGroup.add(capF, capB);
  }
  endCapGeo.dispose();

  // ---- 4. Recessed Prompter Monitor Base & Rear I/O Box ----
  const monTrayGeo = makeRecessedPanel(L.monW, L.monH, L.monD, 0.024, L.monH * 0.48, 0.008, { upAxis: '+y' });
  const monTray = markNamedPart(makeMesh('prompter_monitor_tray', monTrayGeo, matBody));
  monTray.position.set(0, L.monY, L.monCenterZ);
  animGroup.add(monTray);
  monTrayGeo.dispose();

  const screenBackGeo = makeRoundedBox(L.monW - 0.056, 0.010, L.monD - 0.056, 0.003, 1, 2.8);
  const screenBack = makeMesh('prompter_screen_plate', screenBackGeo, matTrim);
  screenBack.position.set(0, L.monY + 0.003, L.monCenterZ);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('prompter_screen_decal', screenBack, matMonitorScreen, [L.monW - 0.064, L.monD - 0.064], {
    face: '+y', surfaceOffset: 0.004, parent: animGroup
  });

  const ioBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.monW * 0.46, 0.034, 0.044, 0.007, 1, smooth));
  const ioBox = markNamedPart(makeMesh('prompter_io_box', ioBoxGeo, matTrim));
  ioBox.position.set(0, L.monY - 0.004, L.monCenterZ - L.monD * 0.5 - 0.014);
  animGroup.add(ioBox);
  ioBoxGeo.dispose();

  mountSurfaceDecal('prompter_io_decal', ioBox, matRearPlate, [L.monW * 0.40, 0.026], {
    face: '-z', surfaceOffset: 0.004, parent: animGroup
  });

  const statusLed = makeMesh('prompter_status_led', new THREE.SphereGeometry(0.0075, 8, 6), matStatus, false);
  statusLed.position.set(L.monW * 0.5 - 0.016, L.monY + 0.006, L.monCenterZ + L.monD * 0.5 + 0.003);
  animGroup.add(statusLed);

  // ---- 5. Articulated Beamsplitter Glass Hood (lid_pivot — Zeroed Rest Pose) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'glass_tilt_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * L.openMaxRad, 0, 0] });

  const hingeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.glassW + 0.012, L.frameThick, L.frameBar, 0.006, 2, smooth));
  const hingeBar = markNamedPart(makeMesh('hood_frame_bottom', hingeBarGeo, matBody));
  hingeBar.position.set(0, 0, L.frameBar * 0.5);
  lidOffset.add(hingeBar);
  hingeBarGeo.dispose();

  const topBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.glassW + 0.012, L.frameThick, L.frameBar * 1.15, 0.006, 2, smooth));
  const topBar = markNamedPart(makeMesh('hood_frame_top', topBarGeo, matBody));
  topBar.position.set(0, 0, L.glassH - L.frameBar * 0.5);
  lidOffset.add(topBar);
  topBarGeo.dispose();

  const sideBarLen = L.glassH - L.frameBar * 1.4;
  const sideBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameBar, L.frameThick, sideBarLen, 0.006, 2, smooth));
  const bafflePts = [
    [0.01, 0.0],
    [L.glassH - 0.016, 0.0],
    [L.glassH - 0.036, 0.105],
    [0.025, 0.075]
  ];
  const baffleGeo = makeBeveledExtrude(bafflePts, 0.010, 0.003, { axis: 'x', cornerRadius: 0.008, bevelSegments: 1 });
  const hingeKnobGeo = makeLatheProfile([[0, 0], [0.016, 0], [0.018, 0.014], [0.012, 0.020], [0, 0.020]], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * (L.glassW * 0.5 - L.frameBar * 0.5 + 0.006);
    const sideBar = makeMesh(`hood_frame_side_${tag}`, sideBarGeo, matBody);
    sideBar.position.set(sx, 0, L.glassH * 0.5);
    lidOffset.add(sideBar);

    const baffle = makeMesh(`hood_glare_baffle_${tag}`, baffleGeo, matTrim);
    baffle.position.set(sgn * (L.glassW * 0.5 + 0.004), 0.006, 0);
    lidOffset.add(baffle);

    const knob = makeMesh(`hood_hinge_knob_${tag}`, hingeKnobGeo, matBrass);
    knob.rotation.z = sgn > 0 ? -Math.PI / 2 : Math.PI / 2;
    knob.position.set(sgn * (L.glassW * 0.5 + 0.006), 0, L.frameBar * 0.45);
    lidOffset.add(knob);
  }
  sideBarGeo.dispose();
  baffleGeo.dispose();
  hingeKnobGeo.dispose();

  const innerW = L.glassW - L.frameBar * 1.65;
  const innerH = L.glassH - L.frameBar * 1.75;
  const glassGeo = makeRoundedBox(innerW, 0.008, innerH, 0.002, 1, 2.8);
  const glassPane = markNamedPart(makeMesh('beamsplitter_glass_pane', glassGeo, matGlass, false));
  glassPane.position.set(0, 0, L.glassH * 0.5);
  lidOffset.add(glassPane);
  glassGeo.dispose();

  mountSurfaceDecal('beamsplitter_script_reflection', glassPane, matGlassScript, [innerW * 0.86, innerH * 0.82], {
    face: '-y', surfaceOffset: 0.0045, parent: lidOffset
  });

  const tallyHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.026, 0.024, 0.006, 1, smooth));
  const tallyHousing = markNamedPart(makeMesh('tally_light_housing', tallyHousingGeo, matTrim));
  tallyHousing.position.set(0, -0.012, L.glassH + 0.006);
  lidOffset.add(tallyHousing);
  tallyHousingGeo.dispose();

  const tallyBarGeo = makeRoundedBox(0.082, 0.012, 0.012, 0.004, 1, 2.8);
  const tallyBar = markNamedPart(makeMesh('tally_light_bar', tallyBarGeo, matTally, false));
  tallyBar.position.set(0, -0.014, L.glassH + 0.015);
  lidOffset.add(tallyBar);
  tallyBarGeo.dispose();

  // ---- 6. Optional Rear Camera Sled, Lens Shroud & Counterweight ----
  let cameraSocketParent = animGroup;
  let cameraSocketPos = [0, L.railY + 0.022, -0.10];

  if (L.hasCameraSled) {
    const sledPivot = markNamedPart(mountPivotAtLocal('drawer_sled_pivot', animGroup, [0, L.railY, -0.15], {
      role: 'camera_sled_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [-L.sledStroke, 0] },
      defaultOpenRatio: openAmount
    }));
    const sledOffset = makeOffsetGroup(sledPivot, 'sled_slide_offset', { pos: [0, 0, -openAmount * L.sledStroke] });

    const sledBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railSpanX * 2 + 0.052, 0.036, 0.115, 0.008, 2, smooth));
    const sledBase = markNamedPart(makeMesh('camera_sled_carriage', sledBaseGeo, matBody));
    sledBase.position.set(0, 0.004, 0);
    sledOffset.add(sledBase);
    sledBaseGeo.dispose();

    const qrPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092, 0.016, 0.096, 0.005, 1, smooth));
    const qrPlate = markNamedPart(makeMesh('camera_qr_plate', qrPlateGeo, matMetal));
    qrPlate.position.set(0, 0.028, 0);
    sledOffset.add(qrPlate);
    qrPlateGeo.dispose();

    const qrPadGeo = makeRoundedBox(0.072, 0.006, 0.076, 0.002, 1, 2.8);
    const qrPad = makeMesh('camera_qr_rubber_pad', qrPadGeo, matTrim);
    qrPad.position.set(0, 0.038, 0);
    sledOffset.add(qrPad);
    qrPadGeo.dispose();

    const sledLeverGeo = makeLatheProfile([[0, 0], [0.012, 0], [0.014, 0.016], [0.009, 0.022], [0, 0.022]], 10);
    const sledLever = makeMesh('camera_sled_lock', sledLeverGeo, matBrass);
    sledLever.rotation.z = -Math.PI / 2;
    sledLever.position.set(L.railSpanX + 0.024, 0.004, 0.012);
    sledOffset.add(sledLever);
    sledLeverGeo.dispose();

    const bootGeo = makeLatheProfile([
      [0, 0], [0.056, 0], [0.068, 0.028], [0.076, 0.068], [0.064, 0.088], [0, 0.088]
    ], 14);
    const lensBoot = markNamedPart(makeMesh('camera_lens_baffle', bootGeo, matTrim));
    lensBoot.rotation.x = Math.PI / 2;
    lensBoot.position.set(0, 0.115, 0.045);
    sledOffset.add(lensBoot);
    bootGeo.dispose();

    makeStrutBetween('lens_baffle_post', [0, 0.032, 0.056], [0, 0.098, 0.078], 0.011, matMetal, {
      parent: sledOffset, embed: 0.014
    });

    const cwGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railSpanX * 2 + 0.042, 0.052, 0.056, 0.010, 2, smooth));
    const counterweight = markNamedPart(makeMesh('rail_counterweight', cwGeo, matBody));
    counterweight.position.set(0, L.railY, L.railRearZ + 0.036);
    animGroup.add(counterweight);
    cwGeo.dispose();

    cameraSocketParent = sledOffset;
    cameraSocketPos = [0, 0.042, 0];
  }

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('tabletop_center', animGroup, [0, L.monY + L.monH * 0.5, L.monCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.frameThick * 0.5, L.glassH - L.frameBar * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', cameraSocketParent, cameraSocketPos, [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_teleprompter_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_teleprompter_hood',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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