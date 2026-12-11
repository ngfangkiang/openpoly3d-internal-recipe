// Asset: retro_camcorder_tape | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Hinged clear clamshell + sculpted VHS-C/Hi8 cassette

export const meta = {
  id: 'retro_camcorder_tape',
  name: 'Retro Camcorder Tape',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'collectible_media', 'customizable_colorway'],
  sceneTags: ['retro', 'camcorder', 'tape', 'cassette', 'vhs', 'hi8', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside tape cradle cavity for index cards, cleaning swabs, or micro-prop pickups',
    top_stack: 'Top center of hinged clear clamshell lid for stacking additional tapes or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_vhs_c',
      options: ['retro_vhs_c', 'pro_hi8_gold', 'cyber_minidv']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tapeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.96,
      step: 0.04
    },
    hasFieldBumpers: {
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
      label: 'Retro VHS-C Field Tape',
      values: { colorway: 'retro_vhs_c', accentColor: '', tapeWidth: 0.78, hasFieldBumpers: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact MiniDV Cassette',
      values: { colorway: 'cyber_minidv', accentColor: '', tapeWidth: 0.62, hasFieldBumpers: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Pro Hi8 Master Archive',
      values: { colorway: 'pro_hi8_gold', accentColor: '', tapeWidth: 0.96, hasFieldBumpers: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Studio Master Tape',
      values: { colorway: 'cyber_minidv', accentColor: '#00E5FF', tapeWidth: 0.82, hasFieldBumpers: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slim Broadcast Hi8 Tape',
      values: { colorway: 'pro_hi8_gold', accentColor: '#FF9E2C', tapeWidth: 0.90, hasFieldBumpers: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_handheld_camcorder',
    'vhs_cassette_stack',
    'crt_studio_monitor',
    'tape_head_cleaner_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeCogPoints, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_vhs_c', 'pro_hi8_gold', 'cyber_minidv'], 'retro_vhs_c');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tapeWidth = clamp(options.tapeWidth, 0.62, 0.96, 0.78);
  const hasFieldBumpers = options.hasFieldBumpers !== undefined ? Boolean(options.hasFieldBumpers) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, tapeWidth, hasFieldBumpers, openAmount, nightMode, scale: scaleVal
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
    retro_vhs_c: {
      shell: '#353C47',
      tray: '#525B68',
      rubber: '#242930',
      spool: '#F2EBD9',
      tape: '#2B221E',
      metal: '#B8C4D0',
      glass: '#A8D8F0',
      accent: '#FF4B5C'
    },
    pro_hi8_gold: {
      shell: '#2F3238',
      tray: '#464A52',
      rubber: '#1F2227',
      spool: '#FFF6E5',
      tape: '#261E1A',
      metal: '#D4A24C',
      glass: '#BCE4F8',
      accent: '#FF9E2C'
    },
    cyber_minidv: {
      shell: '#2B3A52',
      tray: '#3F5270',
      rubber: '#1D2533',
      spool: '#EEF5FB',
      tape: '#221E28',
      metal: '#9FB4C8',
      glass: '#8FD3F4',
      accent: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_vhs_c;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const caseW = tapeWidth * S;
  const caseD = caseW * 0.66;
  const footH = 0.016 * S;
  const wallT = 0.028 * S;
  const trayH = 0.132 * S;
  const trayRecessD = trayH * 0.74;
  const trayFloorY = footH + trayH - trayRecessD;
  const hingeY = footH + trayH;
  const lidH = 0.068 * S;
  const lidBorder = 0.042 * S;
  const tapeW = caseW - wallT * 2 - 0.016 * S;
  const tapeD = caseD - wallT * 2 - 0.016 * S;
  const tapeH = 0.116 * S;
  const tapeCenterY = trayFloorY + tapeH * 0.5 - 0.004 * S;
  const tapeTopY = trayFloorY + tapeH - 0.004 * S;
  const reelOffsetX = tapeW * 0.17;
  const reelZ = -tapeD * 0.05;
  const rSpoolHub = tapeD * 0.088;
  const rTapeLeft = tapeD * 0.146;
  const rTapeRight = tapeD * 0.114;
  const rRoller = 0.014 * S;
  const rScrew = 0.011 * S;

  const L = strictLayout({
    S, smoothness, caseW, caseD, footH, wallT, trayH, trayRecessD, trayFloorY,
    hingeY, lidH, lidBorder, tapeW, tapeD, tapeH, tapeCenterY, tapeTopY,
    reelOffsetX, reelZ, rSpoolHub, rTapeLeft, rTapeRight, rRoller, rScrew,
    hasFieldBumpers
  });

  const matShell = makeMat('mat_tape_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTray = makeMat('mat_tape_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.56, metalness: 0.04, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_tape_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'rubber'
  });
  const matSpool = makeMat('mat_tape_spool', 'secondary_trim', {
    color: pal.spool, roughness: 0.44, metalness: 0.02
  });
  const matTape = makeMat('mat_tape_ribbon', 'primary_surface', {
    color: pal.tape, roughness: 0.24, metalness: 0.22
  });
  const matMetal = makeMat('mat_tape_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matGlass = makeMat('mat_tape_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matAccent = makeMat('mat_tape_accent', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.16,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_vhs_c;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_tape_shell) matByName.mat_tape_shell.color.set(p.shell);
    if (matByName.mat_tape_tray) matByName.mat_tape_tray.color.set(p.tray);
    if (matByName.mat_tape_rubber) matByName.mat_tape_rubber.color.set(p.rubber);
    if (matByName.mat_tape_spool) matByName.mat_tape_spool.color.set(p.spool);
    if (matByName.mat_tape_ribbon) matByName.mat_tape_ribbon.color.set(p.tape);
    if (matByName.mat_tape_metal) matByName.mat_tape_metal.color.set(p.metal);
    if (matByName.mat_tape_glass) matByName.mat_tape_glass.color.set(p.glass);
    if (matByName.mat_tape_accent) {
      matByName.mat_tape_accent.color.set(aHex);
      setDayEmissive(matByName.mat_tape_accent, aHex, 0.16);
      setNightEmissive(matByName.mat_tape_accent, aHex, 1.35);
    }
  });

  // 1. Hollow lower clamshell cradle tray + 4 anti-slip rubber feet
  const trayGeo = makeRecessedPanel(L.caseW, L.trayH, L.caseD, L.wallT, L.trayRecessD, 0.011 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('case_base_tray', trayGeo, matTray));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footGeo = makeRoundedBox(0.068 * S, L.footH + 0.006 * S, 0.068 * S, 0.008 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.caseW * 0.5 - 0.062 * S), L.footH * 0.5 + 0.003 * S, sz * (L.caseD * 0.5 - 0.056 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Sculpted Camcorder Tape Cassette Body seated inside the cradle
  const shellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tapeW, L.tapeH, L.tapeD, 0.012 * S, 2, L.smoothness));
  const shellMesh = markNamedPart(makeMesh('cassette_shell_body', shellGeo, matShell));
  shellMesh.position.set(0, L.tapeCenterY, 0);
  animGroup.add(shellMesh);
  shellGeo.dispose();

  // Recessed viewing window bezel on cassette top
  const winW = L.tapeW * 0.62;
  const winD = L.tapeD * 0.36;
  const winBezelGeo = makeRecessedPanel(winW, 0.020 * S, winD, 0.016 * S, 0.013 * S, 0.004 * S, { upAxis: '+y' });
  const winBezel = markNamedPart(makeMesh('cassette_window_bezel', winBezelGeo, matTray));
  winBezel.position.set(0, L.tapeTopY + 0.003 * S, L.reelZ);
  animGroup.add(winBezel);
  winBezelGeo.dispose();

  // Twin toothed tape spool hubs + asymmetric wound magnetic tape pancakes
  const hubGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(6, L.rSpoolHub, L.rSpoolHub * 0.72, 0.44),
    0.014 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const spindleGeo = new THREE.CylinderGeometry(L.rSpoolHub * 0.34, L.rSpoolHub * 0.34, 0.018 * S, 10);

  const makePancakeGeo = (rOuter) => makeLatheProfile([
    [0, -0.006 * S],
    [rOuter, -0.006 * S],
    [rOuter, 0.005 * S],
    [rOuter * 0.94, 0.006 * S],
    [0, 0.006 * S]
  ], 18);

  const pancakeGeoL = makePancakeGeo(L.rTapeLeft);
  const pancakeGeoR = makePancakeGeo(L.rTapeRight);

  for (const [side, sx, pGeo] of [['l', -1, pancakeGeoL], ['r', 1, pancakeGeoR]]) {
    const rx = sx * L.reelOffsetX;
    const pancake = markNamedPart(makeMesh(`tape_pancake_${side}`, pGeo, matTape));
    pancake.position.set(rx, L.tapeTopY + 0.001 * S, L.reelZ);
    animGroup.add(pancake);

    const hub = markNamedPart(makeMesh(`tape_spool_hub_${side}`, hubGeo, matSpool));
    hub.position.set(rx, L.tapeTopY + 0.003 * S, L.reelZ);
    animGroup.add(hub);

    const spindle = makeMesh(`tape_spindle_${side}`, spindleGeo, matMetal);
    spindle.position.set(rx, L.tapeTopY + 0.004 * S, L.reelZ);
    animGroup.add(spindle);
  }
  hubGeo.dispose(); spindleGeo.dispose(); pancakeGeoL.dispose(); pancakeGeoR.dispose();

  // Clear acrylic window lens over the twin spools
  const tapeGlassGeo = makeRoundedBox(winW - 0.026 * S, 0.006 * S, winD - 0.026 * S, 0.002 * S, 1, 2.2);
  const tapeGlass = makeMesh('cassette_window_glass', tapeGlassGeo, matGlass, false);
  tapeGlass.position.set(0, L.tapeTopY + 0.013 * S, L.reelZ);
  animGroup.add(tapeGlass);
  tapeGlassGeo.dispose();

  // Front magnetic tape guard bridge + twin steel guide rollers + exposed magnetic tape ribbon
  const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tapeW * 0.86, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const guardMesh = markNamedPart(makeMesh('cassette_front_guard', guardGeo, matMetal));
  guardMesh.position.set(0, L.tapeTopY - 0.004 * S, L.tapeD * 0.5 - 0.006 * S);
  animGroup.add(guardMesh);
  guardGeo.dispose();

  const rollerGeo = new THREE.CylinderGeometry(L.rRoller, L.rRoller, L.tapeH * 0.72, 10);
  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const roller = makeMesh(`tape_guide_roller_${side}`, rollerGeo, matMetal);
    roller.position.set(sx * L.tapeW * 0.37, L.tapeCenterY, L.tapeD * 0.5 + 0.002 * S);
    animGroup.add(roller);
  }
  rollerGeo.dispose();

  const ribbonGeo = makeRoundedBox(L.tapeW * 0.72, L.tapeH * 0.54, 0.006 * S, 0.0015 * S, 1, 2.2);
  const ribbonMesh = makeMesh('cassette_magnetic_ribbon', ribbonGeo, matTape);
  ribbonMesh.position.set(0, L.tapeCenterY, L.tapeD * 0.5 + 0.004 * S);
  animGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  // Side tactile grip ribs + 4 top corner micro-screws
  const gripGeo = makeRoundedBox(0.010 * S, L.tapeH * 0.62, 0.016 * S, 0.003 * S, 1, 2.2);
  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    for (const [gi, gz] of [[1, -0.055 * S], [2, 0], [3, 0.055 * S]]) {
      const rib = makeMesh(`cassette_grip_${side}_${gi}`, gripGeo, matRubber);
      rib.position.set(sx * (L.tapeW * 0.5 + 0.002 * S), L.tapeCenterY, gz);
      animGroup.add(rib);
    }
  }
  gripGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.008 * S, 8);
  for (const [tag, sx, sz] of [['fl', -1, 1], ['fr', 1, 1], ['bl', -1, -1], ['br', 1, -1]]) {
    const screw = makeMesh(`cassette_screw_${tag}`, screwGeo, matMetal);
    screw.position.set(sx * (L.tapeW * 0.5 - 0.036 * S), L.tapeTopY + 0.001 * S, sz * (L.tapeD * 0.5 - 0.032 * S));
    animGroup.add(screw);
  }
  screwGeo.dispose();

  // Sliding write-protect switch (prismatic_slide) + localized REC/Index status indicator LED
  const writeProtectPivot = markNamedPart(mountPivotAtLocal('write_protect_pivot', animGroup, [
    -L.tapeW * 0.34, L.tapeTopY + 0.004 * S, -L.tapeD * 0.36
  ], {
    role: 'write_protect_switch',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [0, 0.028 * S] },
    defaultOpenRatio: 0
  }));
  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.6));
  const tabMesh = makeMesh('write_protect_tab', tabGeo, matAccent, false);
  tabMesh.position.set(0, 0.002 * S, 0);
  writeProtectPivot.add(tabMesh);
  tabGeo.dispose();

  const ledGeo = new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.010 * S, 10);
  const ledMesh = markNamedPart(makeMesh('tape_status_led', ledGeo, matAccent, false));
  ledMesh.position.set(L.tapeW * 0.36, L.tapeTopY + 0.002 * S, -L.tapeD * 0.36);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // 3. Retro 90s Canvas Decals (Top Label, Front Spine Label, Rear Spec Plate)
  const matTopLabel = makeCanvasDecal('mat_tape_top_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F1E1';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF4B5C';
    ctx2d.fillRect(0, 0, w * 0.28, h * 0.34);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(0, h * 0.34, w * 0.28, h * 0.33);
    ctx2d.fillStyle = '#00B8D9';
    ctx2d.fillRect(0, h * 0.67, w * 0.28, h * 0.33);
    ctx2d.fillStyle = '#1E242E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('HI-8 • 60', 18, 42, w * 0.24);
    ctx2d.strokeStyle = '#C6BCA8';
    ctx2d.lineWidth = 3;
    for (let y = 52; y <= 132; y += 40) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.33, y);
      ctx2d.lineTo(w - 20, y);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#263248';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText("SUMMER '94", w * 0.34, 44, w * 0.60);
    ctx2d.fillStyle = '#526074';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('SP MODE • STEREO', w * 0.34, 86, w * 0.60);
  }, { width: 512, height: 160, roughness: 0.68, metalness: 0.02 });

  mountSurfaceDecal('cassette_top_label', shellMesh, matTopLabel, [L.tapeW * 0.78, L.tapeD * 0.24], {
    face: '+y',
    offsetUV: [0, -L.tapeD * 0.30],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matSpineLabel = makeCanvasDecal('mat_tape_spine_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#202630';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FF4B5C';
    ctx2d.fillRect(16, 16, 68, h - 32);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 36px sans-serif';
    ctx2d.fillText('REC', 20, h * 0.64, 60);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.fillText('VHS-C / HI-8 • 60M', 104, h * 0.65, w - 124);
  }, { width: 512, height: 112, roughness: 0.52, metalness: 0.08 });

  mountSurfaceDecal('case_front_spine_label', trayMesh, matSpineLabel, [L.caseW * 0.64, L.trayH * 0.56], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackSpec = makeCanvasDecal('mat_tape_back_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8E99A8';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#D8E2EC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('METAL-E • AUTO TRACK • 60 MIN', 20, h * 0.62, w - 40);
  }, { width: 512, height: 96, roughness: 0.58, metalness: 0.06 });

  mountSurfaceDecal('case_back_spec_plate', trayMesh, matBackSpec, [L.caseW * 0.52, L.trayH * 0.44], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Hinged Clear Clamshell Lid (lid_pivot at upper-rear rim Z <= baseCenter.z, opens -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, -L.caseD * 0.5], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidFrameGeo = makeRecessedPanel(L.caseW, L.lidH, L.caseD, L.lidBorder, L.lidH * 0.80, 0.011 * S, {
    upAxis: '-y',
    omitBack: true
  });
  const lidFrame = markNamedPart(makeMesh('case_lid_frame', lidFrameGeo, matTray));
  lidFrame.position.set(0, L.lidH * 0.5, L.caseD * 0.5);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const lidGlassGeo = makeRoundedBox(L.caseW - L.lidBorder * 1.72, 0.009 * S, L.caseD - L.lidBorder * 1.72, 0.003 * S, 1, 2.2);
  const lidGlass = markNamedPart(makeMesh('case_lid_glass', lidGlassGeo, matGlass, false));
  lidGlass.position.set(0, L.lidH - 0.009 * S, L.caseD * 0.5);
  lidOffset.add(lidGlass);
  lidGlassGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const frontClasp = markNamedPart(makeMesh('case_lid_clasp', claspGeo, matMetal));
  frontClasp.position.set(0, 0.006 * S, L.caseD + 0.006 * S);
  lidOffset.add(frontClasp);
  claspGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.072 * S, 10);
  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const knuckle = makeMesh(`case_hinge_pin_${side}`, hingePinGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.caseW * 0.30, 0, 0);
    lidOffset.add(knuckle);
  }
  hingePinGeo.dispose();

  // 5. Conditional Structure Knob: Field Shock-Bumpers, Side Clasp Latches & Rear Hinge Straps
  if (L.hasFieldBumpers) {
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.trayH + 0.012 * S, 0.064 * S, 0.014 * S, 1, 2.5));
    for (const [tag, sx, sz] of [['fl', -1, 1], ['fr', 1, 1], ['bl', -1, -1], ['br', 1, -1]]) {
      const bumper = markNamedPart(makeMesh(`field_bumper_${tag}`, bumperGeo, matRubber));
      bumper.position.set(
        sx * (L.caseW * 0.5 - 0.014 * S),
        L.footH + L.trayH * 0.5,
        sz * (L.caseD * 0.5 - 0.014 * S)
      );
      animGroup.add(bumper);
    }
    bumperGeo.dispose();

    const sideLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.056 * S, 0.092 * S, 0.005 * S, 1, 2.8));
    for (const [side, sx] of [['l', -1], ['r', 1]]) {
      const latch = markNamedPart(makeMesh(`side_clasp_latch_${side}`, sideLatchGeo, matMetal));
      latch.position.set(sx * (L.caseW * 0.5 + 0.006 * S), L.footH + L.trayH * 0.62, 0);
      animGroup.add(latch);
    }
    sideLatchGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.058 * S, 0.016 * S, 0.004 * S, 1, 2.8));
    for (const [side, sx] of [['l', -1], ['r', 1]]) {
      const strap = makeMesh(`rear_hinge_strap_${side}`, strapGeo, matMetal);
      strap.position.set(sx * L.caseW * 0.30, L.hingeY - 0.032 * S, -L.caseD * 0.5 - 0.006 * S);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.8));
    const indexClip = markNamedPart(makeMesh('lid_index_clip', clipGeo, matMetal));
    indexClip.position.set(L.caseW * 0.28, L.lidH + 0.002 * S, L.caseD - L.lidBorder * 0.5);
    lidOffset.add(indexClip);
    clipGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.tapeTopY + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.004 * S, L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_camcorder_tape',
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