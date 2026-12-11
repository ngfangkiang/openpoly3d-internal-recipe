// Asset: retro_mainframe_tape_drive | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Standing retro mainframe magnetic tape drive with recessed dual-reel bay, vacuum columns,
// hinged smoked-glass door (door_l_pivot), spinning tape reels (reel_l/r_pivot), and optional top telemetry hood.

export const meta = {
  id: 'retro_mainframe_tape_drive',
  name: 'Retro Mainframe Tape Drive',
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
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'night_emissive'],
  sceneTags: ['retro_tech', 'tape_drive', 'mainframe', 'server', 'computer', 'scifi', 'vintage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top deck surface for stacking diagnostic oscilloscopes, manuals, or small props',
    interior_socket: 'Inside upper recessed reel bay for magnetic tape spools or status effects',
    slot_1: 'Rear mainframe data bus port facing -Z for cable or conduit hookups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ibm_blue',
      options: ['ibm_blue', 'cream_lab', 'graphite_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.66,
      max: 0.94,
      step: 0.04
    },
    hasTopTelemetry: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Mainframe Blue',
      values: { colorway: 'ibm_blue', accentColor: '', cabinetWidth: 0.78, hasTopTelemetry: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lab Unit',
      values: { colorway: 'cream_lab', accentColor: '', cabinetWidth: 0.66, hasTopTelemetry: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Wide Open Data Vault',
      values: { colorway: 'ibm_blue', accentColor: '#FF9E2C', cabinetWidth: 0.94, hasTopTelemetry: true, openAmount: 0.6, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Ops Terminal',
      values: { colorway: 'graphite_vault', accentColor: '#00E5FF', cabinetWidth: 0.82, hasTopTelemetry: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Cream Console',
      values: { colorway: 'cream_lab', accentColor: '#FF3B6B', cabinetWidth: 0.90, hasTopTelemetry: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_crt_terminal',
    'magnetic_tape_spool_rack',
    'punch_card_reader_desk',
    'analog_oscilloscope_unit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ibm_blue', 'cream_lab', 'graphite_vault'], 'ibm_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.66, 0.94, 0.78);
  const hasTopTelemetry = options.hasTopTelemetry !== undefined ? Boolean(options.hasTopTelemetry) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasTopTelemetry, openAmount, nightMode, scale: scaleVal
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
    ibm_blue:       { body: '#3B6EA5', trim: '#2E343D', bay: '#232830', steel: '#B8C4D0', spoolL: '#D9534F', spoolR: '#E6B84C', led: '#FF9E2C' },
    cream_lab:      { body: '#E5DEC9', trim: '#3D3A35', bay: '#2A2C30', steel: '#C2CCD6', spoolL: '#2F6FD6', spoolR: '#3B8C5A', led: '#00E5FF' },
    graphite_vault: { body: '#4A525E', trim: '#262A30', bay: '#1D2127', steel: '#A8B5C2', spoolL: '#E67E22', spoolR: '#00B8D4', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.ibm_blue;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabD = 0.56 * S;
  const footH = 0.032 * S;
  const plinthH = 0.078 * S;
  const lowerH = 0.70 * S;
  const consoleH = 0.14 * S;
  const bayH = 0.58 * S;
  const crownH = 0.068 * S;
  const recessD = 0.18 * S;

  const plinthY = footH + plinthH * 0.5;
  const lowerBotY = footH + plinthH;
  const lowerCenterY = lowerBotY + lowerH * 0.5;
  const consoleBotY = lowerBotY + lowerH;
  const consoleCenterY = consoleBotY + consoleH * 0.5;
  const bayBotY = consoleBotY + consoleH;
  const bayCenterY = bayBotY + bayH * 0.5;
  const crownBotY = bayBotY + bayH;
  const crownTopY = crownBotY + crownH;
  const hoodH = hasTopTelemetry ? 0.12 * S : 0;
  const topStackY = crownTopY + hoodH;

  const bayBackZ = cabD * 0.5 - recessD;
  const reelZ = bayBackZ + 0.062 * S;
  const rReel = Math.min(cabW * 0.21, 0.165 * S);
  const reelOffsetX = cabW * 0.235;
  const reelCenterY = bayCenterY + 0.055 * S;
  const rHub = rReel * 0.26;
  const rTapeSupply = rReel * 0.84;
  const rTapeTakeup = rReel * 0.58;
  const doorW = cabW - 0.068 * S;
  const doorH = bayH - 0.044 * S;
  const doorHingeX = -doorW * 0.5;
  const doorHingeZ = cabD * 0.5 + 0.012 * S;

  const L = strictLayout({
    S, cabW, cabD, footH, plinthH, lowerH, consoleH, bayH, crownH, recessD,
    plinthY, lowerBotY, lowerCenterY, consoleBotY, consoleCenterY, bayBotY, bayCenterY,
    crownBotY, crownTopY, hoodH, topStackY, bayBackZ, reelZ, rReel, reelOffsetX,
    reelCenterY, rHub, rTapeSupply, rTapeTakeup, doorW, doorH, doorHingeX, doorHingeZ,
    hasTopTelemetry
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_drive_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_drive_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.06,
    microTexture: true, microKind: 'rubber'
  });
  const matBay = makeMat('mat_drive_bay', 'secondary_trim', {
    color: pal.bay, roughness: 0.72, metalness: 0.10
  });
  const matSteel = makeMat('mat_drive_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSpoolL = makeMat('mat_spool_left', 'cloth_accent', {
    color: pal.spoolL, roughness: 0.36, metalness: 0.08
  });
  const matSpoolR = makeMat('mat_spool_right', 'cloth_accent', {
    color: pal.spoolR, roughness: 0.36, metalness: 0.08
  });
  const matTape = makeMat('mat_magnetic_tape', 'secondary_trim', {
    color: '#2B201A', roughness: 0.22, metalness: 0.26
  });
  const matGlass = makeMat('mat_drive_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_drive_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedReady = makeMat('mat_drive_led_ready', 'emissive_core', {
    color: '#3FB950', roughness: 0.14, metalness: 0.10,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.22,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ibm_blue;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_drive_body) matByName.mat_drive_body.color.set(p.body);
    if (matByName.mat_drive_trim) matByName.mat_drive_trim.color.set(p.trim);
    if (matByName.mat_drive_bay) matByName.mat_drive_bay.color.set(p.bay);
    if (matByName.mat_drive_steel) matByName.mat_drive_steel.color.set(p.steel);
    if (matByName.mat_spool_left) matByName.mat_spool_left.color.set(p.spoolL);
    if (matByName.mat_spool_right) matByName.mat_spool_right.color.set(p.spoolR);
    if (matByName.mat_drive_led) {
      matByName.mat_drive_led.color.set(lHex);
      setDayEmissive(matByName.mat_drive_led, lHex, 0.24);
      setNightEmissive(matByName.mat_drive_led, lHex, 1.45);
    }
    if (matByName.mat_drive_led_ready) {
      setDayEmissive(matByName.mat_drive_led_ready, '#3FB950', 0.22);
      setNightEmissive(matByName.mat_drive_led_ready, '#3FB950', 1.25);
    }
  });

  // 1. Leveling feet + recessed steel plinth
  const footGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.012 * S], [0.028 * S, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`drive_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.cabW * 0.5 - 0.075 * S), 0, sz * (L.cabD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.036 * S, L.plinthH + 0.012 * S, L.cabD - 0.036 * S, 0.012 * S, 2, smoothVal));
  const plinthMesh = markNamedPart(makeMesh('drive_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.plinthY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower vacuum-column chassis + recessed rear access bay
  const lowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.lowerH, L.cabD, 0.022 * S, 2, smoothVal));
  const lowerMesh = markNamedPart(makeMesh('drive_lower_cabinet', lowerGeo, matBody));
  lowerMesh.position.set(0, L.lowerCenterY, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  // Front twin vacuum column inspection troughs (signature IBM 729 silhouette)
  const vacW = L.cabW * 0.34;
  const vacH = L.lowerH * 0.62;
  const vacD = 0.042 * S;
  const vacGeo = makeRecessedPanel(vacW, vacH, vacD, 0.020 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' });
  const vacGlassGeo = makeRoundedBox(vacW - 0.044 * S, vacH - 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.6);
  const vacLoopGeo = makeTaperedTube([
    [-vacW * 0.14, vacH * 0.34, 0],
    [-vacW * 0.12, -vacH * 0.18, 0],
    [0, -vacH * 0.30, 0],
    [vacW * 0.12, -vacH * 0.18, 0],
    [vacW * 0.14, vacH * 0.34, 0]
  ], 0.007 * S, 14, 6, { profile: 'strap', aspect: 0.45 });

  for (const [idx, sx] of [[0, -1], [1, 1]]) {
    const vx = sx * (L.cabW * 0.22);
    const vy = L.lowerBotY + L.lowerH * 0.56;
    const vz = L.cabD * 0.5 + 0.006 * S;
    const vacFrame = makeMesh(`vacuum_column_${idx === 0 ? 'l' : 'r'}`, vacGeo, matTrim);
    vacFrame.position.set(vx, vy, vz);
    animGroup.add(vacFrame);

    const vacLoop = makeMesh(`vacuum_tape_loop_${idx === 0 ? 'l' : 'r'}`, vacLoopGeo, matTape, false);
    vacLoop.position.set(vx, vy, vz + 0.004 * S);
    animGroup.add(vacLoop);

    const vacGlass = makeMesh(`vacuum_glass_${idx === 0 ? 'l' : 'r'}`, vacGlassGeo, matGlass, false);
    vacGlass.position.set(vx, vy, vz + vacD * 0.5 - 0.003 * S);
    animGroup.add(vacGlass);
  }
  vacGeo.dispose(); vacGlassGeo.dispose(); vacLoopGeo.dispose();

  // Lower intake vent louver slats
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.76, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`front_intake_louver_${i + 1}`, louverGeo, matTrim);
    slat.position.set(0, L.lowerBotY + (0.048 + i * 0.028) * S, L.cabD * 0.5 + 0.008 * S);
    slat.rotation.x = 0.22;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  // Side steel rub-rails for 3/4 silhouette definition
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.lowerH + L.consoleH + L.bayH - 0.06 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rail = makeMesh(`side_trim_rail_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, sideRailGeo, matSteel);
      rail.position.set(sx * (L.cabW * 0.5 + 0.004 * S), L.lowerBotY + (L.lowerH + L.consoleH + L.bayH) * 0.5, sz * (L.cabD * 0.34));
      animGroup.add(rail);
    }
  }
  sideRailGeo.dispose();

  // 3. Operator control console strip + 512px status faceplate + tactile buttons
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.014 * S, L.consoleH, L.cabD + 0.028 * S, 0.016 * S, 2, smoothVal));
  const consoleMesh = markNamedPart(makeMesh('drive_control_console', consoleGeo, matTrim));
  consoleMesh.position.set(0, L.consoleCenterY, 0.012 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const matConsoleDecal = makeCanvasDecal('mat_console_faceplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6D7B8C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('UNIT 729 MAG-TAPE', 20, 38, w * 0.52);
    ctx2d.fillStyle = '#8FA3B8';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('READY   LOAD   REW   WRT-PROT', 20, 96, w * 0.68);
    ctx2d.fillStyle = '#2A333E';
    ctx2d.fillRect(w * 0.72, 18, w * 0.24, h - 36);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(w * 0.72, 18, w * 0.24, h - 36);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('1600 BPI', w * 0.74, 62, w * 0.20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('9-TRACK', w * 0.75, 92, w * 0.18);
  }, {
    width: 512, height: 128, roughness: 0.30, metalness: 0.18, transparent: false,
    dayEmissive: '#102028', dayEmissiveIntensity: 0.15,
    nightEmissive: '#00C8E0', nightEmissiveIntensity: 0.45
  });
  mountSurfaceDecal('console_faceplate_decal', consoleMesh, matConsoleDecal, [L.cabW * 0.86, L.consoleH * 0.68], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Chunky illuminated console push-buttons + rotary selector knob
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const btnMats = [matLedReady, matLed, matSpoolL, matSpoolR, matSteel];
  for (let i = 0; i < 5; i++) {
    const btn = makeMesh(`console_button_${i + 1}`, btnGeo, btnMats[i]);
    btn.position.set((-0.24 + i * 0.072) * S, L.consoleCenterY - 0.012 * S, L.cabD * 0.5 + 0.032 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.014 * S], [0.016 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const selectorDial = makeMesh('console_selector_dial', dialGeo, matSteel);
  selectorDial.rotation.x = Math.PI * 0.5;
  selectorDial.position.set(L.cabW * 0.16, L.consoleCenterY - 0.008 * S, L.cabD * 0.5 + 0.026 * S);
  animGroup.add(selectorDial);
  dialGeo.dispose();

  // 4. Upper recessed magnetic reel bay (true hollow recess facing +Z)
  const bayGeo = makeRecessedPanel(L.cabW, L.bayH, L.cabD, 0.048 * S, L.recessD, 0.016 * S, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('drive_reel_bay', bayGeo, matBody));
  bayMesh.position.set(0, L.bayCenterY, 0);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const backplateGeo = makeRoundedBox(L.cabW - 0.11 * S, L.bayH - 0.11 * S, 0.014 * S, 0.005 * S, 1, 2.6);
  const backplateMesh = makeMesh('reel_bay_backplate', backplateGeo, matBay);
  backplateMesh.position.set(0, L.bayCenterY, L.bayBackZ + 0.008 * S);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  // Helper to build a spoked magnetic tape reel centered at local [0, 0, 0]
  const buildTapeReel = (pivot, prefix, matFlange, rTapePack) => {
    const hubGeo = makeLatheProfile([
      [0, -0.022 * S], [L.rHub * 1.05, -0.022 * S], [L.rHub * 0.95, 0.016 * S],
      [L.rHub * 0.62, 0.028 * S], [0, 0.028 * S]
    ], 16);
    const hubMesh = makeMesh(`${prefix}_hub`, hubGeo, matSteel);
    hubMesh.rotation.x = Math.PI * 0.5;
    pivot.add(hubMesh);
    hubGeo.dispose();

    const packGeo = makeLatheProfile([
      [0, -0.014 * S], [rTapePack, -0.014 * S], [rTapePack, 0.014 * S], [0, 0.014 * S]
    ], 24);
    const packMesh = makeMesh(`${prefix}_tape_pack`, packGeo, matTape);
    packMesh.rotation.x = Math.PI * 0.5;
    pivot.add(packMesh);
    packGeo.dispose();

    // Outer flange rim ring + 3 radial spokes (chunky retro 3-window reel)
    const rimGeo = new THREE.TorusGeometry(L.rReel * 0.92, L.rReel * 0.095, 8, 24);
    const rimFront = makeMesh(`${prefix}_rim_front`, rimGeo, matFlange);
    rimFront.position.set(0, 0, 0.016 * S);
    pivot.add(rimFront);

    const rimBack = makeMesh(`${prefix}_rim_back`, rimGeo, matFlange);
    rimBack.position.set(0, 0, -0.016 * S);
    pivot.add(rimBack);
    rimGeo.dispose();

    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rReel * 0.22, L.rReel * 0.78, 0.008 * S, 0.003 * S, 1, 2.5));
    for (let k = 0; k < 3; k++) {
      const ang = (k * Math.PI * 2) / 3 + 0.35;
      const spoke = makeMesh(`${prefix}_spoke_${k + 1}`, spokeGeo, matFlange);
      spoke.rotation.z = ang;
      spoke.position.set(-Math.sin(ang) * L.rReel * 0.48, Math.cos(ang) * L.rReel * 0.48, 0.018 * S);
      pivot.add(spoke);
    }
    spokeGeo.dispose();
  };

  // Left supply reel (fuller tape pack) & right take-up reel (smaller tape pack for hero asymmetry)
  const spindleGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.068 * S], [0, 0.068 * S]
  ], 12);
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const spindle = makeMesh(`reel_spindle_${sideTag}`, spindleGeo, matSteel);
    spindle.rotation.x = Math.PI * 0.5;
    spindle.position.set(sx * L.reelOffsetX, L.reelCenterY, L.bayBackZ + 0.004 * S);
    animGroup.add(spindle);
  }
  spindleGeo.dispose();

  const reelLPivot = markNamedPart(mountPivotAtLocal('reel_l_pivot', animGroup, [-L.reelOffsetX, L.reelCenterY, L.reelZ], {
    role: 'tape_reel_supply',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 26, spinAxis: 'z' }
  }));
  buildTapeReel(reelLPivot, 'reel_l', matSpoolL, L.rTapeSupply);

  const reelRPivot = markNamedPart(mountPivotAtLocal('reel_r_pivot', animGroup, [L.reelOffsetX, L.reelCenterY, L.reelZ], {
    role: 'tape_reel_takeup',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 34, spinAxis: 'z' }
  }));
  buildTapeReel(reelRPivot, 'reel_r', matSpoolR, L.rTapeTakeup);

  // Center magnetic read/write head block + 4 tension rollers + continuous tape path
  const headBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.078 * S, 0.066 * S, 0.010 * S, 2, 2.6));
  const headBlock = markNamedPart(makeMesh('magnetic_read_write_head', headBlockGeo, matSteel));
  headBlock.position.set(0, L.bayBotY + 0.145 * S, L.bayBackZ + 0.044 * S);
  animGroup.add(headBlock);
  headBlockGeo.dispose();

  const headGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.032 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const headGuard = makeMesh('read_head_sensor_bar', headGuardGeo, matLed, false);
  headGuard.position.set(0, L.bayBotY + 0.145 * S, L.bayBackZ + 0.074 * S);
  animGroup.add(headGuard);
  headGuardGeo.dispose();

  const rRoller = 0.020 * S;
  const rollerGeo = makeLatheProfile([
    [0, -0.026 * S], [rRoller * 1.15, -0.026 * S], [rRoller, -0.018 * S],
    [rRoller, 0.018 * S], [rRoller * 1.15, 0.026 * S], [0, 0.026 * S]
  ], 12);
  const rollerCoords = [
    [-L.reelOffsetX * 0.92, L.bayBotY + 0.115 * S],
    [-0.088 * S, L.bayBotY + 0.185 * S],
    [0.088 * S, L.bayBotY + 0.185 * S],
    [L.reelOffsetX * 0.92, L.bayBotY + 0.115 * S]
  ];
  for (let i = 0; i < rollerCoords.length; i++) {
    const [rx, ry] = rollerCoords[i];
    const roller = makeMesh(`tension_roller_${i + 1}`, rollerGeo, matSteel);
    roller.rotation.x = Math.PI * 0.5;
    roller.position.set(rx, ry, L.reelZ - 0.012 * S);
    animGroup.add(roller);
  }
  rollerGeo.dispose();

  const tapePathGeo = makeTaperedTube([
    [-L.reelOffsetX - L.rTapeSupply * 0.72, L.reelCenterY - L.rTapeSupply * 0.45, L.reelZ],
    [rollerCoords[0][0], rollerCoords[0][1] - rRoller, L.reelZ],
    [rollerCoords[1][0], rollerCoords[1][1] + rRoller * 0.8, L.reelZ],
    [0, L.bayBotY + 0.185 * S, L.reelZ],
    [rollerCoords[2][0], rollerCoords[2][1] + rRoller * 0.8, L.reelZ],
    [rollerCoords[3][0], rollerCoords[3][1] - rRoller, L.reelZ],
    [L.reelOffsetX + L.rTapeTakeup * 0.72, L.reelCenterY - L.rTapeTakeup * 0.45, L.reelZ]
  ], 0.008 * S, 24, 6, { profile: 'strap', aspect: 0.35 });
  const tapeRibbon = makeMesh('magnetic_tape_ribbon', tapePathGeo, matTape, false);
  animGroup.add(tapeRibbon);
  tapePathGeo.dispose();

  // 5. Hinged smoked-glass reel bay door (door_l_pivot on -X viewer-left edge, opens outward via -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.bayCenterY, L.doorHingeZ], {
    role: 'reel_bay_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.55, 0] });

  const doorFrameGeo = makeRecessedPanel(L.doorW, L.doorH, 0.024 * S, 0.032 * S, 0.024 * S, 0.006 * S, { upAxis: '+z', omitBack: true });
  const doorFrame = markNamedPart(makeMesh('reel_door_frame', doorFrameGeo, matSteel));
  doorFrame.position.set(L.doorW * 0.5, 0, 0);
  doorOffset.add(doorFrame);
  doorFrameGeo.dispose();

  const doorGlassGeo = makeRoundedBox(L.doorW - 0.068 * S, L.doorH - 0.068 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const doorGlass = makeMesh('reel_door_glass', doorGlassGeo, matGlass, false);
  doorGlass.position.set(L.doorW * 0.5, 0, 0);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.028 * S], [0.012 * S, -0.028 * S], [0.012 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
    const knuckle = makeMesh(`door_hinge_knuckle_${hy > 0 ? 'top' : 'bot'}`, hingeKnuckleGeo, matTrim);
    knuckle.position.set(0, hy, -0.004 * S);
    doorOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -0.075 * S], [0.032 * S, -0.065 * S], [0.032 * S, 0.065 * S], [0, 0.075 * S],
    [0, 0.052 * S], [0.016 * S, 0.046 * S], [0.016 * S, -0.046 * S], [0, -0.052 * S]
  ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const doorHandle = makeMesh('reel_door_handle', handleBarGeo, matTrim);
  doorHandle.position.set(L.doorW - 0.016 * S, -0.04 * S, 0.012 * S);
  doorOffset.add(doorHandle);
  handleBarGeo.dispose();

  // 6. Top crown cap + optional telemetry louver hood & beacon (structure knob)
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.012 * S, L.crownH, L.cabD + 0.012 * S, 0.018 * S, 2, smoothVal));
  const crownMesh = markNamedPart(makeMesh('drive_top_crown', crownGeo, matTrim));
  crownMesh.position.set(0, L.crownBotY + L.crownH * 0.5, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  if (L.hasTopTelemetry) {
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.84, L.hoodH, L.cabD * 0.72, 0.018 * S, 2, smoothVal, 0.94));
    const hoodMesh = markNamedPart(makeMesh('top_telemetry_hood', hoodGeo, matBody));
    hoodMesh.position.set(0, L.crownTopY + L.hoodH * 0.5 - 0.008 * S, -0.02 * S);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.68, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.6));
    for (let f = 0; f < 4; f++) {
      const fin = makeMesh(`top_cooling_fin_${f + 1}`, finGeo, matSteel);
      fin.position.set(0, L.crownTopY + L.hoodH - 0.004 * S, (-0.11 + f * 0.068) * S);
      animGroup.add(fin);
    }
    finGeo.dispose();

    // Asymmetric right-side status beacon bar
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.036 * S, 0.056 * S, 0.008 * S, 1, 2.6));
    const beaconBase = makeMesh('top_beacon_housing', beaconBaseGeo, matTrim);
    beaconBase.position.set(L.cabW * 0.24, L.crownTopY + L.hoodH * 0.55, L.cabD * 0.34);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconLensGeo = makeRoundedBox(0.105 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.4);
    const beaconLens = makeMesh('top_beacon_lens', beaconLensGeo, matLed, false);
    beaconLens.position.set(L.cabW * 0.24, L.crownTopY + L.hoodH * 0.55, L.cabD * 0.34 + 0.024 * S);
    animGroup.add(beaconLens);
    beaconLensGeo.dispose();
  }

  // 7. Back-3/4 detailing: rear service panel, exhaust fan shroud, data bus port & nameplate decal
  const rearPanelGeo = makeRecessedPanel(L.cabW * 0.78, L.lowerH * 0.76, 0.032 * S, 0.028 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('rear_service_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.lowerCenterY, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const fanShroudGeo = makeLatheProfile([
    [0, 0], [0.115 * S, 0], [0.115 * S, 0.028 * S], [0.095 * S, 0.036 * S], [0, 0.036 * S]
  ], 18);
  const fanShroud = makeMesh('rear_exhaust_fan_shroud', fanShroudGeo, matSteel);
  fanShroud.rotation.x = -Math.PI * 0.5;
  fanShroud.position.set(-L.cabW * 0.16, L.bayCenterY, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(fanShroud);
  fanShroudGeo.dispose();

  const busPortGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.085 * S, 0.044 * S, 0.008 * S, 1, 2.6));
  const busPort = makeMesh('rear_data_bus_port', busPortGeo, matSteel);
  busPort.position.set(L.cabW * 0.20, L.lowerBotY + 0.22 * S, -L.cabD * 0.5 - 0.018 * S);
  animGroup.add(busPort);
  busPortGeo.dispose();

  const cableGeo = makeTaperedTube([
    [L.cabW * 0.20, L.lowerBotY + 0.22 * S, -L.cabD * 0.5 - 0.028 * S],
    [L.cabW * 0.24, L.lowerBotY + 0.12 * S, -L.cabD * 0.5 - 0.085 * S],
    [L.cabW * 0.14, L.plinthY + 0.01 * S, -L.cabD * 0.5 - 0.045 * S],
    [L.cabW * 0.10, L.plinthY + 0.01 * S, -L.cabD * 0.5 + 0.02 * S]
  ], 0.016 * S, 16, 8);
  const busCable = makeMesh('rear_umbilical_cable', cableGeo, matTrim);
  animGroup.add(busCable);
  cableGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_rear_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('CAUTION 240V AC', 22, 46, w - 44);
    ctx2d.fillStyle = '#D5DEE8';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('SER NO. OP3D-729', 22, 92, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24, transparent: false });
  mountSurfaceDecal('rear_spec_plate_decal', bayMesh, matRearDecal, [0.22 * S, 0.10 * S], {
    face: '-z',
    offsetUV: [L.cabW * 0.18, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Standard sockets + analytical collider
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.bayCenterY, L.bayBackZ + 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.cabW * 0.20, L.lowerBotY + 0.22 * S, -L.cabD * 0.5 - 0.036 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_tape_drive_body',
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