// Asset: retro_tape_unit | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Floor-standing vintage mainframe magnetic tape drive with recessed dual-reel bay,
// hinged acrylic access door, vacuum tape columns, tactile control strip, and top status bridge.

export const meta = {
  id: 'retro_tape_unit',
  name: 'Retro Mainframe Tape Unit',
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
  affordances: ['placeable_floor', 'openable_container', 'interactive_console', 'customizable_colorway'],
  sceneTags: ['retro', 'tech', 'mainframe', 'tape', 'computer', 'server', 'vintage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the recessed upper tape bay between the dual reels for canisters or diagnostic pickups',
    top_stack: 'Top crown deck for stacking oscilloscopes, manuals, or small lab props',
    slot_1: 'Front control-ledge slot for tape reels, tools, or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ibm_blue',
      options: ['ibm_blue', 'beige_lab', 'crimson_mainframe']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.68,
      min: 1.35,
      max: 1.95,
      step: 0.05
    },
    hasTopStatusBridge: {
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
      label: 'Classic Blue Mainframe',
      values: { colorway: 'ibm_blue', accentColor: '', unitHeight: 1.68, hasTopStatusBridge: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lab Drive',
      values: { colorway: 'beige_lab', accentColor: '', unitHeight: 1.35, hasTopStatusBridge: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crimson Data Tower',
      values: { colorway: 'crimson_mainframe', accentColor: '', unitHeight: 1.95, hasTopStatusBridge: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Active Drive',
      values: { colorway: 'ibm_blue', accentColor: '#00E5FF', unitHeight: 1.70, hasTopStatusBridge: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Service Unit',
      values: { colorway: 'beige_lab', accentColor: '#FF9E2C', unitHeight: 1.50, hasTopStatusBridge: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_crt_terminal',
    'magnetic_tape_reel_rack',
    'vintage_punch_card_reader',
    'mainframe_power_conduit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ibm_blue', 'beige_lab', 'crimson_mainframe'], 'ibm_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitHeight = clamp(options.unitHeight, 1.35, 1.95, 1.68);
  const hasTopStatusBridge = options.hasTopStatusBridge !== undefined ? Boolean(options.hasTopStatusBridge) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, unitHeight, hasTopStatusBridge, openAmount, nightMode, scale: scaleVal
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
    ibm_blue: {
      body: '#2F6FD6',
      panel: '#DCE4EE',
      trim: '#353C47',
      chrome: '#B8C4D0',
      iron: '#2E343E',
      reel: '#F2EFE6',
      tape: '#4B3226',
      accent: '#00E5FF',
      amber: '#FF9E2C'
    },
    beige_lab: {
      body: '#D8CDB8',
      panel: '#EFE8DA',
      trim: '#4A4640',
      chrome: '#B6C0CA',
      iron: '#36393F',
      reel: '#D4A24C',
      tape: '#4A3124',
      accent: '#3FB950',
      amber: '#FF9E2C'
    },
    crimson_mainframe: {
      body: '#B83945',
      panel: '#E5DDD5',
      trim: '#2F333B',
      chrome: '#C2CCD6',
      iron: '#282C34',
      reel: '#E8E3D5',
      tape: '#3E2920',
      accent: '#FF9E2C',
      amber: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ibm_blue;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const cabW = 0.78 * S;
  const cabD = 0.60 * S;
  const footH = 0.055 * S;
  const plinthH = 0.075 * S;
  const totalCabH = unitHeight * S;
  const bodySpanH = totalCabH - footH - plinthH;
  const lowerH = bodySpanH * 0.43;
  const ctrlH = bodySpanH * 0.10;
  const upperH = bodySpanH * 0.43;
  const capH = bodySpanH * 0.04;
  const bridgeH = hasTopStatusBridge ? 0.145 * S : 0;

  const plinthY = footH + plinthH * 0.5;
  const lowerCenterY = footH + plinthH + lowerH * 0.5;
  const ctrlCenterY = footH + plinthH + lowerH + ctrlH * 0.5;
  const upperCenterY = footH + plinthH + lowerH + ctrlH + upperH * 0.5;
  const capCenterY = footH + plinthH + lowerH + ctrlH + upperH + capH * 0.5;
  const topDeckY = footH + plinthH + lowerH + ctrlH + upperH + capH;

  const bayRecessD = 0.155 * S;
  const bayBackZ = cabD * 0.5 - bayRecessD;
  const rReel = Math.min(cabW * 0.215, upperH * 0.295);
  const rHub = rReel * 0.30;
  const reelOffsetX = cabW * 0.23;
  const reelCenterY = upperCenterY + upperH * 0.10;
  const reelCenterZ = bayBackZ + 0.052 * S;
  const doorHingeX = -cabW * 0.5 + 0.020 * S;
  const doorHingeZ = cabD * 0.5 + 0.008 * S;
  const smooth = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, cabW, cabD, footH, plinthH, totalCabH, lowerH, ctrlH, upperH, capH, bridgeH,
    plinthY, lowerCenterY, ctrlCenterY, upperCenterY, capCenterY, topDeckY,
    bayRecessD, bayBackZ, rReel, rHub, reelOffsetX, reelCenterY, reelCenterZ,
    doorHingeX, doorHingeZ, smooth
  });

  const matBody = makeMat('mat_tape_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matPanel = makeMat('mat_tape_panel', 'secondary_trim', {
    color: pal.panel, roughness: 0.50, metalness: 0.08
  });
  const matTrim = makeMat('mat_tape_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.06,
    microTexture: true, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_tape_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_tape_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matReel = makeMat('mat_tape_reel', 'secondary_trim', {
    color: pal.reel, roughness: 0.38, metalness: 0.18
  });
  const matTape = makeMat('mat_tape_media', 'cloth_accent', {
    color: pal.tape, roughness: 0.84, metalness: 0.04
  });
  const matGlass = makeMat('mat_tape_glass', 'glass_clear', {
    color: '#9AD8F5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false
  });
  const matLedAccent = makeMat('mat_tape_led_accent', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.28,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedAmber = makeMat('mat_tape_led_amber', 'emissive_core', {
    color: pal.amber, roughness: 0.16, metalness: 0.10,
    emissive: pal.amber, emissiveIntensity: nightMode ? 1.30 : 0.22,
    dayEmissive: pal.amber, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.amber, nightEmissiveIntensity: 1.30
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ibm_blue;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_tape_body) matByName.mat_tape_body.color.set(p.body);
    if (matByName.mat_tape_panel) matByName.mat_tape_panel.color.set(p.panel);
    if (matByName.mat_tape_trim) matByName.mat_tape_trim.color.set(p.trim);
    if (matByName.mat_tape_chrome) matByName.mat_tape_chrome.color.set(p.chrome);
    if (matByName.mat_tape_iron) matByName.mat_tape_iron.color.set(p.iron);
    if (matByName.mat_tape_reel) matByName.mat_tape_reel.color.set(p.reel);
    if (matByName.mat_tape_media) matByName.mat_tape_media.color.set(p.tape);
    if (matByName.mat_tape_led_accent) {
      matByName.mat_tape_led_accent.color.set(aHex);
      setDayEmissive(matByName.mat_tape_led_accent, aHex, 0.28);
      setNightEmissive(matByName.mat_tape_led_accent, aHex, 1.55);
    }
    if (matByName.mat_tape_led_amber) {
      matByName.mat_tape_led_amber.color.set(p.amber);
      setDayEmissive(matByName.mat_tape_led_amber, p.amber, 0.22);
      setNightEmissive(matByName.mat_tape_led_amber, p.amber, 1.30);
    }
  });

  // 1. Leveling Caster Feet & Heavy Plinth
  const rFoot = 0.036 * S;
  const footGeo = makeLatheProfile([
    [0, 0],
    [rFoot, 0],
    [rFoot * 1.04, L.footH * 0.45],
    [rFoot * 0.72, L.footH * 0.72],
    [rFoot * 0.58, L.footH + 0.012 * S],
    [0, L.footH + 0.012 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tape_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.cabW * 0.5 - 0.085 * S), 0, sz * (L.cabD * 0.5 - 0.085 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.96, L.plinthH, L.cabD * 0.95, 0.014 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('tape_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.plinthY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower Cabinet & Twin Vacuum Columns
  const lowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.lowerH, L.cabD, 0.022 * S, 2, L.smooth));
  const lowerMesh = markNamedPart(makeMesh('tape_lower_cabinet', lowerGeo, matBody));
  lowerMesh.position.set(0, L.lowerCenterY, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const vacPanelW = L.cabW * 0.84;
  const vacPanelH = L.lowerH * 0.78;
  const vacFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(vacPanelW, vacPanelH, 0.048 * S, 0.026 * S, 0.032 * S, 0.008 * S, { upAxis: '+z' }));
  const vacFrame = markNamedPart(makeMesh('tape_vacuum_bay_frame', vacFrameGeo, matPanel));
  vacFrame.position.set(0, L.lowerCenterY + L.lowerH * 0.02, L.cabD * 0.5 - 0.008 * S);
  animGroup.add(vacFrame);
  vacFrameGeo.dispose();

  const colW = vacPanelW * 0.34;
  const colH = vacPanelH * 0.82;
  const colBackGeo = makeRoundedBox(colW, colH, 0.014 * S, 0.005 * S, 1, 2.2);
  const colGlassGeo = makeRoundedBox(colW + 0.008 * S, colH + 0.008 * S, 0.008 * S, 0.004 * S, 1, 2.2);
  for (const [ci, sx] of [-1, 1].entries()) {
    const cx = sx * (vacPanelW * 0.22);
    const colBack = makeMesh(`tape_vac_col_bg_${ci + 1}`, colBackGeo, matTrim);
    colBack.position.set(cx, L.lowerCenterY + L.lowerH * 0.02, L.cabD * 0.5 - 0.004 * S);
    animGroup.add(colBack);

    const loopPts = [
      [cx - colW * 0.24, L.lowerCenterY + colH * 0.44, L.cabD * 0.5 + 0.006 * S],
      [cx - colW * 0.20, L.lowerCenterY - colH * (ci === 0 ? 0.18 : 0.28), L.cabD * 0.5 + 0.006 * S],
      [cx, L.lowerCenterY - colH * (ci === 0 ? 0.28 : 0.36), L.cabD * 0.5 + 0.006 * S],
      [cx + colW * 0.20, L.lowerCenterY - colH * (ci === 0 ? 0.18 : 0.28), L.cabD * 0.5 + 0.006 * S],
      [cx + colW * 0.24, L.lowerCenterY + colH * 0.44, L.cabD * 0.5 + 0.006 * S]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.0075 * S, 14, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1] });
    const loopMesh = makeMesh(`tape_vac_loop_${ci + 1}`, loopGeo, matTape, false);
    animGroup.add(loopMesh);
    loopGeo.dispose();

    const colGlass = makeMesh(`tape_vac_glass_${ci + 1}`, colGlassGeo, matGlass, false);
    colGlass.position.set(cx, L.lowerCenterY + L.lowerH * 0.02, L.cabD * 0.5 + 0.015 * S);
    animGroup.add(colGlass);
  }
  colBackGeo.dispose();
  colGlassGeo.dispose();

  const lowerVentGeo = makeRoundedBox(L.cabW * 0.72, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.2);
  for (let vi = 0; vi < 3; vi++) {
    const slat = makeMesh(`tape_lower_vent_${vi + 1}`, lowerVentGeo, matIron);
    slat.position.set(0, L.lowerCenterY - L.lowerH * 0.43 + vi * 0.022 * S, L.cabD * 0.5 + 0.006 * S);
    animGroup.add(slat);
  }
  lowerVentGeo.dispose();

  // 3. Central Control Strip Bezel, Buttons & Status Strip Decal
  const ctrlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.014 * S, L.ctrlH, L.cabD + 0.026 * S, 0.016 * S, 2, L.smooth));
  const ctrlMesh = markNamedPart(makeMesh('tape_control_strip', ctrlGeo, matTrim));
  ctrlMesh.position.set(0, L.ctrlCenterY, 0.008 * S);
  animGroup.add(ctrlMesh);
  ctrlGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  const btnColors = [matLedAccent, matLedAmber, matPanel, matPanel, matChrome];
  for (let bi = 0; bi < 5; bi++) {
    const bx = -L.cabW * 0.34 + bi * 0.062 * S;
    const btn = makeMesh(`tape_ctrl_btn_${bi + 1}`, btnGeo, btnColors[bi]);
    btn.position.set(bx, L.ctrlCenterY, L.cabD * 0.5 + 0.024 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const matCtrlDecal = makeCanvasDecal('mat_tape_ctrl_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18202A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6A7B8E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    const labels = ['LOAD', 'READY', 'WRITE', 'REW'];
    const segW = (w - 24) / labels.length;
    labels.forEach((lbl, idx) => {
      const x0 = 12 + idx * segW;
      ctx2d.fillStyle = idx === 1 ? '#00E5FF' : (idx === 2 ? '#FF9E2C' : '#2C3847');
      ctx2d.fillRect(x0 + 4, 10, segW - 8, h - 20);
      ctx2d.fillStyle = idx === 1 || idx === 2 ? '#0E151D' : '#C8D6E5';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(lbl, x0 + segW * 0.5, h * 0.5, segW - 14);
    });
  }, {
    width: 256, height: 64, roughness: 0.22, metalness: 0.12, transparent: false,
    dayEmissive: '#3C546A', dayEmissiveIntensity: 0.22,
    nightEmissive: '#9CEBFF', nightEmissiveIntensity: 1.05
  });
  mountSurfaceDecal('tape_ctrl_status_strip', ctrlMesh, matCtrlDecal, [L.cabW * 0.38, L.ctrlH * 0.56], {
    face: '+z',
    offsetUV: [L.cabW * 0.22, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Upper Recessed Magnetic Tape Bay (True Hollow Cavity)
  const upperGeo = makeRecessedPanel(L.cabW, L.upperH, L.cabD, 0.046 * S, L.bayRecessD, 0.018 * S, { upAxis: '+z' });
  const upperMesh = markNamedPart(makeMesh('tape_upper_bay', upperGeo, matBody));
  upperMesh.position.set(0, L.upperCenterY, 0);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  const backPlateGeo = makeRoundedBox(L.cabW - 0.105 * S, L.upperH - 0.105 * S, 0.016 * S, 0.008 * S, 1, 2.2);
  const backPlate = makeMesh('tape_bay_backplate', backPlateGeo, matPanel);
  backPlate.position.set(0, L.upperCenterY, L.bayBackZ + 0.008 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  // 5. Twin Articulated Magnetic Tape Reels (Autonomous Rotary Joints)
  const buildReelAssembly = (sideTag, sx) => {
    const reelPivot = markNamedPart(mountPivotAtLocal(`reel_${sideTag}_pivot`, animGroup, [
      sx * L.reelOffsetX, L.reelCenterY, L.reelCenterZ
    ], {
      role: 'reel_spin',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 22, spinAxis: 'z' }
    }));

    const spoolThick = 0.030 * S;
    const flangeThick = 0.008 * S;
    const tapeOuterR = L.rReel * (sideTag === 'l' ? 0.84 : 0.66);

    const flangeGeo = makeLatheProfile([
      [0, -flangeThick * 0.5],
      [L.rReel, -flangeThick * 0.5],
      [L.rReel, flangeThick * 0.5],
      [0, flangeThick * 0.5]
    ], lodSeg(22, 14));
    flangeGeo.rotateX(Math.PI / 2);

    const backFlange = makeMesh(`tape_reel_${sideTag}_back`, flangeGeo, matReel);
    backFlange.position.set(0, 0, -spoolThick * 0.5);
    reelPivot.add(backFlange);

    const frontFlange = makeMesh(`tape_reel_${sideTag}_front`, flangeGeo, matReel);
    frontFlange.position.set(0, 0, spoolThick * 0.5);
    reelPivot.add(frontFlange);
    flangeGeo.dispose();

    const tapePackGeo = makeLatheProfile([
      [0, -spoolThick * 0.48],
      [tapeOuterR, -spoolThick * 0.48],
      [tapeOuterR, spoolThick * 0.48],
      [0, spoolThick * 0.48]
    ], lodSeg(20, 12));
    tapePackGeo.rotateX(Math.PI / 2);
    const tapePack = makeMesh(`tape_reel_${sideTag}_pack`, tapePackGeo, matTape);
    reelPivot.add(tapePack);
    tapePackGeo.dispose();

    const hubGeo = makeLatheProfile([
      [0, -spoolThick * 0.62],
      [L.rHub, -spoolThick * 0.62],
      [L.rHub * 1.04, spoolThick * 0.58],
      [L.rHub * 0.78, spoolThick * 0.92],
      [0, spoolThick * 0.95]
    ], lodSeg(16, 10));
    hubGeo.rotateX(Math.PI / 2);
    const hub = makeMesh(`tape_reel_${sideTag}_hub`, hubGeo, matChrome);
    reelPivot.add(hub);
    hubGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rReel * 0.56, 0.016 * S, 0.008 * S, 0.003 * S, 1, 2.2);
    for (let si = 0; si < 3; si++) {
      const ang = (si * Math.PI * 2) / 3 + (sideTag === 'l' ? 0.25 : 0.75);
      const spoke = makeMesh(`tape_reel_${sideTag}_spoke_${si + 1}`, spokeGeo, matTrim);
      spoke.position.set(Math.cos(ang) * L.rReel * 0.58, Math.sin(ang) * L.rReel * 0.58, spoolThick * 0.5 + 0.006 * S);
      spoke.rotation.z = ang;
      reelPivot.add(spoke);
    }
    spokeGeo.dispose();

    const axleGeo = makeLatheProfile([
      [0, -0.055 * S],
      [L.rHub * 0.52, -0.055 * S],
      [L.rHub * 0.52, 0],
      [0, 0]
    ], lodSeg(10, 8));
    axleGeo.rotateX(Math.PI / 2);
    const axle = makeMesh(`tape_reel_${sideTag}_axle`, axleGeo, matIron);
    reelPivot.add(axle);
    axleGeo.dispose();

    return reelPivot;
  };
  buildReelAssembly('l', -1);
  buildReelAssembly('r', 1);

  // 6. Read/Write Magnetic Head Block, Guide Rollers & Continuous Tape Ribbon
  const headY = L.upperCenterY - L.upperH * 0.22;
  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.068 * S, 0.010 * S, 1, 2.6));
  const headMesh = markNamedPart(makeMesh('tape_rw_head_block', headGeo, matChrome));
  headMesh.position.set(0, headY, L.reelCenterZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  const headSensorGeo = makeRoundedBox(0.052 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.0);
  const headSensor = makeMesh('tape_rw_head_led', headSensorGeo, matLedAccent, false);
  headSensor.position.set(0, headY + 0.012 * S, L.reelCenterZ + 0.034 * S);
  animGroup.add(headSensor);
  headSensorGeo.dispose();

  const rRoller = 0.018 * S;
  const rollerGeo = makeLatheProfile([
    [0, -0.026 * S],
    [rRoller * 1.15, -0.026 * S],
    [rRoller, -0.018 * S],
    [rRoller, 0.018 * S],
    [rRoller * 1.15, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(12, 8));
  rollerGeo.rotateX(Math.PI / 2);
  const rollerPositions = [
    [-L.reelOffsetX * 1.05, headY + 0.032 * S],
    [-0.082 * S, headY - 0.018 * S],
    [0.082 * S, headY - 0.018 * S],
    [L.reelOffsetX * 1.05, headY + 0.032 * S]
  ];
  rollerPositions.forEach(([rx, ry], idx) => {
    const roller = makeMesh(`tape_guide_roller_${idx + 1}`, rollerGeo, matChrome);
    roller.position.set(rx, ry, L.reelCenterZ);
    animGroup.add(roller);
  });
  rollerGeo.dispose();

  const tapePathPts = [
    [-L.reelOffsetX - L.rReel * 0.45, L.reelCenterY - L.rReel * 0.58, L.reelCenterZ],
    [-L.reelOffsetX * 1.05, headY + 0.032 * S, L.reelCenterZ],
    [-0.082 * S, headY - 0.026 * S, L.reelCenterZ],
    [0, headY - 0.036 * S, L.reelCenterZ],
    [0.082 * S, headY - 0.026 * S, L.reelCenterZ],
    [L.reelOffsetX * 1.05, headY + 0.032 * S, L.reelCenterZ],
    [L.reelOffsetX + L.rReel * 0.35, L.reelCenterY - L.rReel * 0.48, L.reelCenterZ]
  ];
  const tapePathGeo = makeTaperedTube(tapePathPts, 0.0085 * S, 24, 6, { profile: 'ribbon', aspect: 0.28, normalHint: [0, 0, 1] });
  const tapePathMesh = makeMesh('tape_threaded_ribbon', tapePathGeo, matTape, false);
  animGroup.add(tapePathMesh);
  tapePathGeo.dispose();

  // 7. Hinged Front Acrylic Access Door (Zeroed Rest Pose + Offset Sink)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    L.doorHingeX, L.upperCenterY, L.doorHingeZ
  ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorW = L.cabW - 0.040 * S;
  const doorH = L.upperH - 0.036 * S;
  const doorRail = 0.034 * S;
  const doorThick = 0.024 * S;

  const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorRail, doorThick, 0.007 * S, 1, 2.5));
  for (const [ri, sy] of [-1, 1].entries()) {
    const rail = makeMesh(`tape_door_hrail_${ri + 1}`, hRailGeo, matChrome);
    rail.position.set(doorW * 0.5, sy * (doorH * 0.5 - doorRail * 0.5), doorThick * 0.5);
    doorOffset.add(rail);
  }
  hRailGeo.dispose();

  const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorRail, doorH - doorRail * 2 + 0.008 * S, doorThick, 0.007 * S, 1, 2.5));
  for (const [ri, vx] of [doorRail * 0.5, doorW - doorRail * 0.5].entries()) {
    const rail = makeMesh(`tape_door_vrail_${ri + 1}`, vRailGeo, matChrome);
    rail.position.set(vx, 0, doorThick * 0.5);
    doorOffset.add(rail);
  }
  vRailGeo.dispose();

  const doorGlassGeo = makeRoundedBox(doorW - doorRail * 1.85, doorH - doorRail * 1.85, 0.008 * S, 0.004 * S, 1, 2.0);
  const doorGlass = markNamedPart(makeMesh('tape_door_glass', doorGlassGeo, matGlass, false));
  doorGlass.position.set(doorW * 0.5, 0, doorThick * 0.52);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.145 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const handleBar = makeMesh('tape_door_handle_bar', handleBarGeo, matChrome);
  handleBar.position.set(doorW - doorRail * 0.5, 0, doorThick + 0.024 * S);
  doorOffset.add(handleBar);
  handleBarGeo.dispose();

  for (const [hi, sy] of [-1, 1].entries()) {
    makeStrutBetween(`tape_door_handle_post_${hi + 1}`,
      [doorW - doorRail * 0.5, sy * 0.056 * S, doorThick * 0.65],
      [doorW - doorRail * 0.5, sy * 0.056 * S, doorThick + 0.024 * S],
      0.0075 * S, matIron, { embed: 0.006 * S, parent: doorOffset }
    );
  }

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.024 * S],
    [0.013 * S, -0.024 * S],
    [0.013 * S, 0.024 * S],
    [0, 0.024 * S]
  ], lodSeg(10, 8));
  for (const [ki, sy] of [-1, 1].entries()) {
    const knuckle = makeMesh(`tape_door_hinge_${ki + 1}`, hingeKnuckleGeo, matIron);
    knuckle.position.set(L.doorHingeX, L.upperCenterY + sy * (doorH * 0.34), L.doorHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 8. Top Crown Cap & Optional Status Bridge + Side Conduit + Rear Fan Shroud
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 1.01, L.capH, L.cabD * 1.01, 0.014 * S, 2, L.smooth));
  const capMesh = markNamedPart(makeMesh('tape_top_cap', capGeo, matTrim));
  capMesh.position.set(0, L.capCenterY, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const topSlotGeo = makeRoundedBox(L.cabW * 0.24, 0.010 * S, 0.036 * S, 0.004 * S, 1, 2.2);
  for (const [ti, sx] of [-1, 1].entries()) {
    const topVent = makeMesh(`tape_top_vent_${ti + 1}`, topSlotGeo, matIron);
    topVent.position.set(sx * L.cabW * 0.26, L.topDeckY + 0.002 * S, -L.cabD * 0.20);
    animGroup.add(topVent);
  }
  topSlotGeo.dispose();

  if (hasTopStatusBridge) {
    const bridgeW = L.cabW * 0.88;
    const bridgeD = L.cabD * 0.54;
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(bridgeW, L.bridgeH, bridgeD, 0.018 * S, 2, L.smooth, 0.92));
    const bridgeMesh = markNamedPart(makeMesh('tape_status_bridge', bridgeGeo, matBody));
    bridgeMesh.position.set(0, L.topDeckY + L.bridgeH * 0.5 - 0.008 * S, L.cabD * 0.12);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    const matMarqueeDecal = makeCanvasDecal('mat_tape_marquee_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141B24';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#9FB4C7';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.fillRect(24, 24, 26, h - 48);
      ctx2d.fillStyle = '#E8F2FA';
      ctx2d.font = 'bold 34px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('MAG-TAPE 729', 68, h * 0.38, w - 92);
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.fillText('UNIT 01 · DENSITY 1600 BPI', 68, h * 0.72, w - 92);
    }, {
      width: 512, height: 128, roughness: 0.20, metalness: 0.10, transparent: false,
      dayEmissive: '#385068', dayEmissiveIntensity: 0.24,
      nightEmissive: '#94EBFF', nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('tape_marquee_plate', bridgeMesh, matMarqueeDecal, [bridgeW * 0.80, L.bridgeH * 0.64], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.11 * S, 0.095 * S, 0.010 * S, 1, 2.4));
    const jBox = makeMesh('tape_side_junction_box', jBoxGeo, matIron);
    jBox.position.set(L.cabW * 0.5 + 0.020 * S, L.ctrlCenterY + 0.04 * S, -L.cabD * 0.18);
    animGroup.add(jBox);
    jBoxGeo.dispose();

    const conduitPts = [
      [L.cabW * 0.5 + 0.028 * S, L.ctrlCenterY, -L.cabD * 0.18],
      [L.cabW * 0.5 + 0.058 * S, L.lowerCenterY + L.lowerH * 0.12, -L.cabD * 0.22],
      [L.cabW * 0.5 + 0.048 * S, L.plinthY + 0.08 * S, -L.cabD * 0.26],
      [L.cabW * 0.5 - 0.020 * S, L.plinthY, -L.cabD * 0.26]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.017 * S, 16, 8);
    const conduitMesh = markNamedPart(makeMesh('tape_side_conduit', conduitGeo, matTrim));
    animGroup.add(conduitMesh);
    conduitGeo.dispose();

    const fanShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.42, L.cabW * 0.42, 0.048 * S, 0.014 * S, 1, 2.5));
    const fanShroud = makeMesh('tape_rear_fan_shroud', fanShroudGeo, matIron);
    fanShroud.position.set(0, L.upperCenterY, -L.cabD * 0.5 - 0.016 * S);
    animGroup.add(fanShroud);
    fanShroudGeo.dispose();
  }

  // 9. Back-3/4 Service Detail (Rear Panel, Louvers, Grab Handles & Spec Plate)
  const rearDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.78, L.lowerH * 0.76, 0.020 * S, 0.010 * S, 1, 2.4));
  const rearDoor = markNamedPart(makeMesh('tape_rear_service_panel', rearDoorGeo, matPanel));
  rearDoor.position.set(0, L.lowerCenterY, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(rearDoor);
  rearDoorGeo.dispose();

  const rearSlatGeo = makeRoundedBox(L.cabW * 0.58, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.2);
  for (let ri = 0; ri < 4; ri++) {
    const slat = makeMesh(`tape_rear_louver_${ri + 1}`, rearSlatGeo, matTrim);
    slat.position.set(0, L.lowerCenterY - L.lowerH * 0.24 + ri * 0.036 * S, -L.cabD * 0.5 - 0.012 * S);
    animGroup.add(slat);
  }
  rearSlatGeo.dispose();

  const matRearPlateDecal = makeCanvasDecal('mat_tape_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2EFE6';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL 729-IV', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('240V · 60HZ · 12A', w * 0.5, h * 0.68, w - 28);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.35, transparent: false });
  mountSurfaceDecal('tape_rear_spec_plate', rearDoor, matRearPlateDecal, [L.cabW * 0.34, 0.11 * S], {
    face: '-z',
    offsetUV: [0, L.lowerH * 0.18],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.upperCenterY - L.upperH * 0.04, L.reelCenterZ + 0.035 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topDeckY + L.bridgeH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.ctrlCenterY + L.ctrlH * 0.5, L.cabD * 0.5 + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_tape_unit_body',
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