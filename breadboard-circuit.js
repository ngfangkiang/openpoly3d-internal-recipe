// Asset: breadboard_circuit | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Electronics prototyping breadboard showcase with DIP IC, LEDs, resistors, capacitors, jumper wires & modular lab add-ons.
export const meta = {
  id: 'breadboard_circuit',
  name: 'Breadboard Circuit',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'educational_model', 'customizable_colorway'],
  sceneTags: ['science', 'electronics', 'breadboard', 'circuit', 'stem', 'lab', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating annotation anchor above the breadboard circuit for UI callouts or STEM status labels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_ivory',
      options: ['classic_ivory', 'maker_dark', 'lab_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardLength: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    hasPowerModule: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOledModule: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Full STEM Lab Kit',
      values: { colorway: 'classic_ivory', accentColor: '', boardLength: 1.10, hasPowerModule: true, hasOledModule: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Pocket Breadboard',
      values: { colorway: 'lab_cobalt', accentColor: '', boardLength: 0.85, hasPowerModule: false, hasOledModule: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro Benchtop Prototype',
      values: { colorway: 'maker_dark', accentColor: '', boardLength: 1.35, hasPowerModule: true, hasOledModule: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Powered Night Circuit',
      values: { colorway: 'maker_dark', accentColor: '#00E5FF', boardLength: 1.15, hasPowerModule: true, hasOledModule: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Oscilloscope Test Rig',
      values: { colorway: 'lab_cobalt', accentColor: '#FF9E2C', boardLength: 1.05, hasPowerModule: false, hasOledModule: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'digital_multimeter_unit',
    'benchtop_soldering_station',
    'microcontroller_dev_board',
    'dc_lab_power_supply'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_ivory', 'maker_dark', 'lab_cobalt'], 'classic_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardLength = clamp(options.boardLength, 0.85, 1.35, 1.10);
  const hasPowerModule = options.hasPowerModule !== undefined ? Boolean(options.hasPowerModule) : true;
  const hasOledModule = options.hasOledModule !== undefined ? Boolean(options.hasOledModule) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardLength, hasPowerModule, hasOledModule, nightMode, scale: S
  });

  const PALETTES = {
    classic_ivory: { board: '#F5EFE2', plinth: '#2A303B', epoxy: '#232830', cap: '#1D4E89', glow: '#FF3B6B', pcb: '#246B45' },
    maker_dark:    { board: '#39414E', plinth: '#1E222B', epoxy: '#171B22', cap: '#2E3B4E', glow: '#00E5FF', pcb: '#1E3A5F' },
    lab_cobalt:    { board: '#E9F0F8', plinth: '#24344D', epoxy: '#1F2633', cap: '#2B5EA7', glow: '#FF9E2C', pcb: '#27598A' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_ivory;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.026 * S;
  const plinthW = boardLength * S;
  const plinthH = 0.115 * S;
  const plinthD = 0.66 * S;
  const plinthY = footH * 0.6 + plinthH * 0.5;
  const plinthTopY = footH * 0.6 + plinthH;
  const boardW = plinthW * 0.88;
  const boardH = 0.068 * S;
  const boardD = plinthD * 0.76;
  const boardY = plinthTopY + boardH * 0.5 - 0.008 * S;
  const boardTopY = plinthTopY + boardH - 0.008 * S;
  const rLed = 0.024 * S;
  const rCap = 0.026 * S;
  const rWire = 0.0068 * S;
  const rPin = 0.0036 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthY, plinthTopY,
    boardW, boardH, boardD, boardY, boardTopY,
    rLed, rCap, rWire, rPin,
    hasPowerModule, hasOledModule
  });

  const matPlinth = makeMat('mat_circuit_plinth', 'secondary_trim', { color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber' });
  const matBoard = makeMat('mat_circuit_board', 'primary_surface', { color: pal.board, roughness: 0.44, metalness: 0.02 });
  const matEpoxy = makeMat('mat_circuit_epoxy', 'secondary_trim', { color: pal.epoxy, roughness: 0.72, metalness: 0.05, microKind: 'panel_lines' });
  const matPcb = makeMat('mat_circuit_pcb', 'primary_surface', { color: pal.pcb, roughness: 0.38, metalness: 0.08 });
  const matMetal = makeMat('mat_circuit_metal', 'metal_hardware', { color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matBrass = makeMat('mat_circuit_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92 });
  const matCeramic = makeMat('mat_circuit_ceramic', 'primary_surface', { color: '#DFC59B', roughness: 0.52, metalness: 0.02 });
  const matCap = makeMat('mat_circuit_cap', 'secondary_trim', { color: pal.cap, roughness: 0.34, metalness: 0.14 });
  const matWireRed = makeMat('mat_wire_red', 'cloth_accent', { color: '#D63B3B', roughness: 0.48, metalness: 0.02 });
  const matWireBlue = makeMat('mat_wire_blue', 'cloth_accent', { color: '#2F6FD6', roughness: 0.48, metalness: 0.02 });
  const matWireYellow = makeMat('mat_wire_yellow', 'cloth_accent', { color: '#E6B83A', roughness: 0.48, metalness: 0.02 });
  const matWireGreen = makeMat('mat_wire_green', 'cloth_accent', { color: '#3B8C5A', roughness: 0.48, metalness: 0.02 });
  const matWireOrange = makeMat('mat_wire_orange', 'cloth_accent', { color: '#E87A2E', roughness: 0.48, metalness: 0.02 });
  const matGlass = makeMat('mat_circuit_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matLedHero = makeMat('mat_led_hero', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedStatus = makeMat('mat_led_status', 'emissive_core', {
    color: '#3FB950', roughness: 0.12, metalness: 0.08,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.35 : 0.25,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.25,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_ivory;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_circuit_board) matByName.mat_circuit_board.color.set(p.board);
    if (matByName.mat_circuit_plinth) matByName.mat_circuit_plinth.color.set(p.plinth);
    if (matByName.mat_circuit_epoxy) matByName.mat_circuit_epoxy.color.set(p.epoxy);
    if (matByName.mat_circuit_cap) matByName.mat_circuit_cap.color.set(p.cap);
    if (matByName.mat_circuit_pcb) matByName.mat_circuit_pcb.color.set(p.pcb);
    if (matByName.mat_led_hero) {
      matByName.mat_led_hero.color.set(g);
      setDayEmissive(matByName.mat_led_hero, g, 0.35);
      setNightEmissive(matByName.mat_led_hero, g, 1.55);
    }
    if (matByName.mat_led_status) {
      setDayEmissive(matByName.mat_led_status, '#3FB950', 0.25);
      setNightEmissive(matByName.mat_led_status, '#3FB950', 1.35);
    }
    if (matByName.mat_circuit_plaque_decal) {
      setDayEmissive(matByName.mat_circuit_plaque_decal, g, 0.25);
      setNightEmissive(matByName.mat_circuit_plaque_decal, g, 1.25);
    }
    if (matByName.mat_oled_screen_decal) {
      setDayEmissive(matByName.mat_oled_screen_decal, g, 0.45);
      setNightEmissive(matByName.mat_oled_screen_decal, g, 1.45);
    }
  });

  // 1. Lab Showcase Plinth, Rubber Feet, Front Spec Plaque & Rear Cooling Vent
  const plinth = markNamedPart(makeMesh('circuit_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness), matPlinth));
  plinth.position.set(0, L.plinthY, 0);
  animGroup.add(plinth);

  const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.010 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.plinthW * 0.41), L.footH * 0.5, sz * (L.plinthD * 0.39));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plaqueBezel = markNamedPart(makeMesh('circuit_plaque_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.072 * S, 0.036 * S, 0.010 * S, 2, 2.6)), matMetal));
  mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

  const matPlaque = makeCanvasDecal('mat_circuit_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2F6FC';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BB-830  5.0V DC', 34, h * 0.50, w - 120);
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w - 52, h * 0.50, 18, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512, height: 128, roughness: 0.22, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });
  mountSurfaceDecal('circuit_plaque_face', plaqueBezel, matPlaque, [0.31 * S, 0.052 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearVent = makeMesh('plinth_rear_vent', makeRecessedPanel(L.plinthW * 0.44, L.plinthH * 0.58, 0.032 * S, 0.018 * S, 0.020 * S, 0.006 * S), matEpoxy);
  rearVent.rotation.y = Math.PI;
  rearVent.position.set(0, L.plinthY, -L.plinthD * 0.5 + 0.006 * S);
  animGroup.add(rearVent);

  // 2. Solderless Breadboard Body, Interlocking Side Tabs & 512px Tie-Point Matrix Decal
  const boardMesh = markNamedPart(makeMesh('breadboard_body', makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.016 * S, 3, 2.5), matBoard));
  boardMesh.position.set(0, L.boardY, 0);
  animGroup.add(boardMesh);

  const tabGeo = makeRoundedBox(0.024 * S, L.boardH * 0.72, 0.055 * S, 0.006 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-0.26, 0.26]) {
      const tab = makeMesh(`board_tab_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tabGeo, matBoard);
      tab.position.set(sx * (L.boardW * 0.5 + 0.006 * S), L.boardY - 0.004 * S, sz * L.boardD);
      animGroup.add(tab);
    }
  }
  tabGeo.dispose();

  const matBoardGrid = makeCanvasDecal('mat_board_grid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.board;
    ctx2d.fillRect(0, 0, w, h);
    // Power rail stripes (top & bottom)
    ctx2d.fillStyle = '#D63B3B';
    ctx2d.fillRect(28, 22, w - 56, 7);
    ctx2d.fillRect(28, h - 54, w - 56, 7);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(28, 46, w - 56, 7);
    ctx2d.fillRect(28, h - 29, w - 56, 7);
    // Central DIP trench
    ctx2d.fillStyle = 'rgba(20, 26, 36, 0.22)';
    ctx2d.fillRect(24, h * 0.5 - 12, w - 48, 24);
    ctx2d.strokeStyle = 'rgba(20, 26, 36, 0.32)';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(24, h * 0.5 - 12, w - 48, 24);
    // Tie-point pinhole matrix
    ctx2d.fillStyle = '#1B2028';
    const cols = 24;
    const colStart = 44;
    const colStep = (w - 88) / (cols - 1);
    const railYs = [36, 60, h - 60, h - 36];
    for (const ry of railYs) {
      for (let c = 0; c < cols; c++) {
        if (c % 6 === 5) continue;
        ctx2d.fillRect(colStart + c * colStep - 3, ry - 3, 6, 6);
      }
    }
    const rowTopYs = [96, 118, 140, 162, 184];
    const rowBotYs = [h - 184, h - 162, h - 140, h - 118, h - 96];
    for (const ry of [...rowTopYs, ...rowBotYs]) {
      for (let c = 0; c < cols; c++) {
        ctx2d.fillRect(colStart + c * colStep - 3, ry - 3, 6, 6);
      }
    }
    ctx2d.fillStyle = '#525964';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'center';
    for (let c = 0; c < cols; c += 4) {
      ctx2d.fillText(String(c + 1), colStart + c * colStep, 82, 24);
      ctx2d.fillText(String(c + 1), colStart + c * colStep, h - 72, 24);
    }
  }, { width: 512, height: 512, roughness: 0.46, metalness: 0.02, transparent: false });
  mountSurfaceDecal('breadboard_matrix_face', boardMesh, matBoardGrid, [L.boardW * 0.94, L.boardD * 0.92], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. Central DIP-12 Microcontroller IC Chip & Gull-Wing Steel Legs
  const icW = 0.25 * S;
  const icH = 0.042 * S;
  const icD = 0.108 * S;
  const icCenterY = L.boardTopY + 0.020 * S + icH * 0.5;
  const icBody = markNamedPart(makeMesh('dip_ic_body', bakeConvexEdgeHighlight(makeRoundedBox(icW, icH, icD, 0.008 * S, 2, 2.6)), matEpoxy));
  icBody.position.set(0, icCenterY, 0);
  animGroup.add(icBody);

  const matIcLabel = makeCanvasDecal('mat_ic_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#C8D2DC';
    ctx2d.beginPath();
    ctx2d.arc(28, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NE555P-LAB', w * 0.55, h * 0.40, w - 72);
    ctx2d.font = '22px monospace';
    ctx2d.fillStyle = '#8FA0B2';
    ctx2d.fillText('CLK-TIMER', w * 0.55, h * 0.72, w - 72);
  }, { width: 256, height: 128, roughness: 0.65, metalness: 0.04, transparent: false });
  mountSurfaceDecal('dip_ic_silkscreen', icBody, matIcLabel, [icW * 0.86, icD * 0.78], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const pinVGeo = makeRoundedBox(0.010 * S, 0.048 * S, 0.007 * S, 0.002 * S, 1, 2.5);
  const pinHGeo = makeRoundedBox(0.010 * S, 0.007 * S, 0.024 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 6; i++) {
    const px = (-0.095 + i * 0.038) * S;
    for (const sz of [-1, 1]) {
      const sideTag = sz > 0 ? 'f' : 'b';
      const legV = makeMesh(`ic_pin_v_${i}_${sideTag}`, pinVGeo, matMetal);
      legV.position.set(px, L.boardTopY + 0.010 * S, sz * (icD * 0.5 + 0.012 * S));
      const legH = makeMesh(`ic_pin_h_${i}_${sideTag}`, pinHGeo, matMetal);
      legH.position.set(px, icCenterY - 0.006 * S, sz * (icD * 0.5 + 0.004 * S));
      animGroup.add(legV, legH);
    }
  }
  pinVGeo.dispose();
  pinHGeo.dispose();

  // 4. Hero & Status LEDs (Watertight Lathe Glass Domes + Emissive Cores + Leads)
  const ledDomeGeo = makeLatheProfile([
    [0, 0],
    [L.rLed * 1.12, 0],
    [L.rLed * 1.12, 0.014 * S],
    [L.rLed, 0.016 * S],
    [L.rLed, 0.056 * S],
    [L.rLed * 0.86, 0.070 * S],
    [L.rLed * 0.52, 0.080 * S],
    [0, 0.084 * S]
  ], 14);
  const ledCoreGeo = makeLatheProfile([
    [0, 0],
    [L.rLed * 0.55, 0],
    [L.rLed * 0.55, 0.044 * S],
    [L.rLed * 0.35, 0.056 * S],
    [0, 0.060 * S]
  ], 10);
  const ledLeadGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.064 * S, 6);

  const ledSpecs = [
    { name: 'led_hero', x: 0.22 * S, z: 0.09 * S, matCore: matLedHero, isHero: true },
    { name: 'led_status', x: 0.29 * S, z: 0.09 * S, matCore: matLedStatus, isHero: false }
  ];
  for (const ls of ledSpecs) {
    const domeY = L.boardTopY + 0.044 * S;
    const dome = markNamedPart(makeMesh(`${ls.name}_dome`, ledDomeGeo, matGlass, false));
    dome.position.set(ls.x, domeY, ls.z);
    animGroup.add(dome);

    if (ls.isHero) {
      const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [ls.x, domeY + 0.008 * S, ls.z], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
      }));
      corePivot.add(makeMesh(`${ls.name}_core`, ledCoreGeo, ls.matCore, false));
    } else {
      const core = makeMesh(`${ls.name}_core`, ledCoreGeo, ls.matCore, false);
      core.position.set(ls.x, domeY + 0.008 * S, ls.z);
      animGroup.add(core);
    }

    for (const [li, dx] of [[-0.010 * S], [0.010 * S]].map((v, idx) => [idx, v[0]])) {
      const lead = makeMesh(`${ls.name}_lead_${li}`, ledLeadGeo, matMetal);
      lead.position.set(ls.x + dx, L.boardTopY + 0.018 * S, ls.z);
      animGroup.add(lead);
    }
  }
  ledDomeGeo.dispose();
  ledCoreGeo.dispose();
  ledLeadGeo.dispose();

  // 5. Axial Carbon-Film Resistors (Ceramic Hourglass + Color Bands + Bent Wire Leads)
  const resBodyGeo = makeLatheProfile([
    [0, -0.042 * S],
    [0.014 * S, -0.042 * S],
    [0.015 * S, -0.026 * S],
    [0.012 * S, -0.016 * S],
    [0.012 * S, 0.016 * S],
    [0.015 * S, 0.026 * S],
    [0.014 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 12);
  const resBandGeo = new THREE.CylinderGeometry(0.0132 * S, 0.0132 * S, 0.008 * S, 12);
  const resBandMats = [matWireRed, matWireYellow, matBrass];
  const resistorSpots = [
    { name: 'resistor_1', x: 0.14 * S, z: 0.145 * S },
    { name: 'resistor_2', x: -0.02 * S, z: 0.145 * S },
    { name: 'resistor_3', x: 0.05 * S, z: -0.125 * S }
  ];
  for (const rs of resistorSpots) {
    const ry = L.boardTopY + 0.036 * S;
    const body = makeMesh(`${rs.name}_body`, resBodyGeo, matCeramic);
    body.rotation.z = Math.PI * 0.5;
    body.position.set(rs.x, ry, rs.z);
    animGroup.add(body);

    for (const [bi, bx] of [-0.016 * S, 0, 0.016 * S].entries()) {
      const band = makeMesh(`${rs.name}_band_${bi}`, resBandGeo, resBandMats[bi]);
      band.rotation.z = Math.PI * 0.5;
      band.position.set(rs.x + bx, ry, rs.z);
      animGroup.add(band);
    }

    const leadPts = [
      [rs.x - 0.062 * S, L.boardTopY - 0.014 * S, rs.z],
      [rs.x - 0.062 * S, ry, rs.z],
      [rs.x - 0.038 * S, ry, rs.z],
      [rs.x + 0.038 * S, ry, rs.z],
      [rs.x + 0.062 * S, ry, rs.z],
      [rs.x + 0.062 * S, L.boardTopY - 0.014 * S, rs.z]
    ];
    const leadGeo = makeTaperedTube(leadPts, L.rPin, 14, 6);
    animGroup.add(makeMesh(`${rs.name}_leads`, leadGeo, matMetal));
    leadGeo.dispose();
  }
  resBodyGeo.dispose();
  resBandGeo.dispose();

  // 6. Electrolytic Capacitors (Cylindrical Cans + Metallic Vent Cap + Leads)
  const capCanGeo = makeLatheProfile([
    [0, 0],
    [L.rCap, 0],
    [L.rCap, 0.012 * S],
    [L.rCap * 0.92, 0.016 * S],
    [L.rCap, 0.020 * S],
    [L.rCap, 0.088 * S],
    [L.rCap * 0.88, 0.094 * S],
    [0, 0.094 * S]
  ], 14);
  const capTopGeo = new THREE.CylinderGeometry(L.rCap * 0.80, L.rCap * 0.80, 0.006 * S, 12);
  const capLeadGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.044 * S, 6);
  const capSpots = [
    { name: 'capacitor_1', x: -0.19 * S, z: 0.115 * S },
    { name: 'capacitor_2', x: -0.15 * S, z: -0.125 * S }
  ];
  for (const cs of capSpots) {
    const cy = L.boardTopY + 0.022 * S;
    const can = markNamedPart(makeMesh(`${cs.name}_can`, capCanGeo, matCap));
    can.position.set(cs.x, cy, cs.z);
    const topCap = makeMesh(`${cs.name}_top`, capTopGeo, matMetal);
    topCap.position.set(cs.x, cy + 0.095 * S, cs.z);
    animGroup.add(can, topCap);
    for (const [li, dx] of [-0.010 * S, 0.010 * S].entries()) {
      const pin = makeMesh(`${cs.name}_lead_${li}`, capLeadGeo, matMetal);
      pin.position.set(cs.x + dx, L.boardTopY + 0.008 * S, cs.z);
      animGroup.add(pin);
    }
  }
  capCanGeo.dispose();
  capTopGeo.dispose();
  capLeadGeo.dispose();

  // 7. Tactile Pushbutton Switch & Rotary Trimmer Potentiometer
  const swX = -0.25 * S;
  const swZ = -0.01 * S;
  const swBase = markNamedPart(makeMesh('tactile_switch_base', makeRoundedBox(0.068 * S, 0.032 * S, 0.068 * S, 0.006 * S, 2, 2.5), matEpoxy));
  swBase.position.set(swX, L.boardTopY + 0.014 * S, swZ);
  const swCap = makeMesh('tactile_switch_cap', makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.022 * S], [0.016 * S, 0.026 * S], [0, 0.026 * S]], 12), matWireRed);
  swCap.position.set(swX, L.boardTopY + 0.028 * S, swZ);
  animGroup.add(swBase, swCap);

  const potX = 0.25 * S;
  const potZ = -0.08 * S;
  const potBase = markNamedPart(makeMesh('potentiometer_base', makeRoundedBox(0.082 * S, 0.044 * S, 0.082 * S, 0.010 * S, 2, 2.5), matWireBlue));
  potBase.position.set(potX, L.boardTopY + 0.020 * S, potZ);
  const potKnob = makeMesh('potentiometer_knob', makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.046 * S], [0.022 * S, 0.052 * S], [0, 0.052 * S]
  ], 14), matMetal);
  potKnob.position.set(potX, L.boardTopY + 0.040 * S, potZ);
  const potBar = makeMesh('potentiometer_marker', makeRoundedBox(0.008 * S, 0.010 * S, 0.024 * S, 0.002 * S, 1, 2.4), matBoard);
  potBar.position.set(potX, L.boardTopY + 0.092 * S, potZ + 0.008 * S);
  animGroup.add(potBase, potKnob, potBar);

  // 8. Arched Rainbow Jumper Wires with DuPont Crimp Sleeves
  const sleeveGeo = new THREE.CylinderGeometry(L.rWire * 1.85, L.rWire * 1.85, 0.026 * S, 8);
  const jumperDefs = [
    { name: 'jumper_red_vcc', mat: matWireRed,    p0: [-0.28 * S, -0.20 * S], p1: [-0.09 * S, -0.08 * S], arch: 0.125 * S },
    { name: 'jumper_blue_gnd', mat: matWireBlue,  p0: [0.09 * S, 0.08 * S],   p1: [0.22 * S, 0.20 * S],   arch: 0.115 * S },
    { name: 'jumper_yellow_clk', mat: matWireYellow, p0: [-0.05 * S, 0.08 * S], p1: [0.14 * S, 0.08 * S], arch: 0.095 * S },
    { name: 'jumper_green_sig', mat: matWireGreen, p0: [-0.21 * S, -0.02 * S], p1: [-0.05 * S, -0.08 * S], arch: 0.105 * S },
    { name: 'jumper_orange_out', mat: matWireOrange, p0: [0.09 * S, -0.08 * S], p1: [0.25 * S, -0.02 * S], arch: 0.110 * S }
  ];
  for (const jd of jumperDefs) {
    const mx = (jd.p0[0] + jd.p1[0]) * 0.5;
    const mz = (jd.p0[1] + jd.p1[1]) * 0.5;
    const pts = [
      [jd.p0[0], L.boardTopY - 0.012 * S, jd.p0[1]],
      [jd.p0[0], L.boardTopY + jd.arch * 0.48, jd.p0[1]],
      [mx, L.boardTopY + jd.arch, mz],
      [jd.p1[0], L.boardTopY + jd.arch * 0.48, jd.p1[1]],
      [jd.p1[0], L.boardTopY - 0.012 * S, jd.p1[1]]
    ];
    const wireGeo = makeTaperedTube(pts, L.rWire, 14, 8);
    animGroup.add(makeMesh(jd.name, wireGeo, jd.mat));
    wireGeo.dispose();

    const s0 = makeMesh(`${jd.name}_sleeve_a`, sleeveGeo, matEpoxy);
    s0.position.set(jd.p0[0], L.boardTopY + 0.011 * S, jd.p0[1]);
    const s1 = makeMesh(`${jd.name}_sleeve_b`, sleeveGeo, matEpoxy);
    s1.position.set(jd.p1[0], L.boardTopY + 0.011 * S, jd.p1[1]);
    animGroup.add(s0, s1);
  }
  sleeveGeo.dispose();

  // 9. Optional Structure Add-On #1: Clip-On 5V/3.3V Breadboard Power Supply Module (-X Edge)
  if (L.hasPowerModule) {
    const pwrX = -L.boardW * 0.44;
    const pwrGroup = makeGroup('power_module_group');
    const pwrBody = markNamedPart(makeMesh('power_module_body', bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.088 * S, L.boardD * 0.72, 0.014 * S, 2, 2.5)), matPcb));
    pwrBody.position.set(pwrX, L.boardTopY + 0.040 * S, 0);
    pwrGroup.add(pwrBody);

    const jackCollar = makeMesh('power_barrel_jack', makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.026 * S, 0.044 * S], [0.020 * S, 0.048 * S], [0, 0.048 * S]
    ], 12), matBrass);
    jackCollar.rotation.z = Math.PI * 0.5;
    jackCollar.position.set(pwrX - 0.056 * S, L.boardTopY + 0.048 * S, 0.06 * S);
    pwrGroup.add(jackCollar);

    const pwrSwitch = makeMesh('power_toggle_switch', makeRoundedBox(0.036 * S, 0.024 * S, 0.046 * S, 0.005 * S, 1, 2.4), matEpoxy);
    pwrSwitch.position.set(pwrX, L.boardTopY + 0.090 * S, -0.05 * S);
    const pwrLed = makeMesh('power_status_led', new THREE.SphereGeometry(0.012 * S, 8, 6), matLedStatus, false);
    pwrLed.position.set(pwrX + 0.026 * S, L.boardTopY + 0.086 * S, 0.09 * S);
    pwrGroup.add(pwrSwitch, pwrLed);

    for (const [ri, rz, wMat] of [[0, -0.18 * S, matWireRed], [1, 0.18 * S, matWireBlue]]) {
      const leadGeo = makeTaperedTube([
        [pwrX + 0.055 * S, L.boardTopY + 0.052 * S, rz],
        [pwrX + 0.095 * S, L.boardTopY + 0.072 * S, rz],
        [pwrX + 0.120 * S, L.boardTopY - 0.012 * S, rz]
      ], L.rWire, 10, 6);
      pwrGroup.add(makeMesh(`power_rail_lead_${ri}`, leadGeo, wMat));
      leadGeo.dispose();
    }
    animGroup.add(pwrGroup);
  }

  // 10. Optional Structure Add-On #2: Angled Mini OLED Oscilloscope Module (Rear-Right)
  if (L.hasOledModule) {
    const oledX = L.boardW * 0.24;
    const oledZ = -L.boardD * 0.34;
    const oledGroup = makeGroup('oled_module_group');
    const hdrPinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.058 * S, 6);
    for (let p = 0; p < 4; p++) {
      const px = oledX + (-0.045 + p * 0.030) * S;
      const pin = makeMesh(`oled_header_pin_${p}`, hdrPinGeo, matBrass);
      pin.position.set(px, L.boardTopY + 0.018 * S, oledZ);
      oledGroup.add(pin);
    }
    hdrPinGeo.dispose();

    const oledPivot = markNamedPart(mountPivotAtLocal('oled_hinge_pivot', oledGroup, [oledX, L.boardTopY + 0.046 * S, oledZ], {
      role: 'display_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 15] }
    }));
    const oledOffset = makeOffsetGroup(oledPivot, 'oled_tilt_offset', { rot: [-0.22, 0, 0] });

    const oledW = 0.27 * S;
    const oledH = 0.20 * S;
    const oledD = 0.036 * S;
    const oledPcb = markNamedPart(makeMesh('oled_pcb_carrier', bakeConvexEdgeHighlight(makeRoundedBox(oledW, oledH, oledD, 0.010 * S, 2, 2.5)), matPcb));
    oledPcb.position.set(0, oledH * 0.5, 0);
    oledOffset.add(oledPcb);

    const oledBezel = makeMesh('oled_display_bezel', makeRecessedPanel(oledW * 0.88, oledH * 0.78, 0.022 * S, 0.016 * S, 0.012 * S, 0.005 * S), matEpoxy);
    oledBezel.position.set(0, oledH * 0.52, oledD * 0.5 + 0.002 * S);
    oledOffset.add(oledBezel);

    const matOledScreen = makeCanvasDecal('mat_oled_screen_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#091018';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.18)';
      ctx2d.lineWidth = 2;
      for (let gx = 48; gx < w; gx += 48) {
        ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
      }
      for (let gy = 48; gy < h; gy += 48) {
        ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
      }
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      for (let x = 24; x <= w - 24; x += 6) {
        const t = ((x - 24) / (w - 48)) * Math.PI * 4;
        const y = h * 0.54 + (Math.sin(t) >= 0 ? -52 : 52);
        if (x === 24) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
      }
      ctx2d.stroke();
      ctx2d.fillStyle = '#E6F4FF';
      ctx2d.font = 'bold 26px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('PWM 1.0kHz  5.0V', 26, 36, w - 52);
    }, {
      width: 512, height: 320, roughness: 0.14, metalness: 0.05, transparent: false,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    mountSurfaceDecal('oled_screen_face', oledPcb, matOledScreen, [oledW * 0.74, oledH * 0.62], {
      face: '+z', surfaceOffset: 0.015 * S, parent: oledOffset
    });

    const rearChip = makeMesh('oled_rear_driver_ic', makeRoundedBox(0.095 * S, 0.075 * S, 0.016 * S, 0.004 * S, 1, 2.4), matEpoxy);
    rearChip.position.set(0, oledH * 0.52, -oledD * 0.5 - 0.005 * S);
    const rearStrip = makeMesh('oled_rear_solder_strip', makeRoundedBox(0.14 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.4), matBrass);
    rearStrip.position.set(0, oledH * 0.18, -oledD * 0.5 - 0.004 * S);
    oledOffset.add(rearChip, rearStrip);

    animGroup.add(oledGroup);
  }

  const labelY = L.boardTopY + (L.hasOledModule ? 0.32 * S : 0.20 * S);
  addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_breadboard_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}