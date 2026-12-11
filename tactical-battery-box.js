// Asset: tactical_battery_box | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Rugged hinged mil-spec field battery case with hollow cell bay, telemetry OLED, and terminal posts.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'tactical_battery_box',
  name: 'Tactical Battery Box',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'power_source', 'customizable_colorway'],
  sceneTags: ['tactical', 'battery', 'power', 'military', 'case', 'prop', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside battery bay for replacement power cores or diagnostic tools',
    top_stack: 'Top center of closed lid for stacking field radios or auxiliary packs',
    slot_1: 'Right-side high-voltage output terminal port for power cable attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'stealth_ops']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.48,
      max: 0.84,
      step: 0.04
    },
    cellCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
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
      label: 'Olive Drab Field Pack',
      values: { colorway: 'olive_drab', accentColor: '', boxWidth: 0.64, cellCount: 3, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Cell Unit',
      values: { colorway: 'desert_tan', accentColor: '', boxWidth: 0.48, cellCount: 2, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy 4-Cell Depot',
      values: { colorway: 'olive_drab', accentColor: '#FF9E2C', boxWidth: 0.84, cellCount: 4, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Active',
      values: { colorway: 'stealth_ops', accentColor: '#00E5FF', boxWidth: 0.68, cellCount: 3, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Desert Open Array',
      values: { colorway: 'desert_tan', accentColor: '#3FB950', boxWidth: 0.76, cellCount: 4, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_power_cable_reel',
    'rugged_field_radio',
    'foldable_solar_charger',
    'spare_power_cell_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'stealth_ops'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.48, 0.84, 0.64);
  const cellCount = clampInt(options.cellCount, 2, 4, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, cellCount, openAmount, nightMode, scale: scaleVal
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
    olive_drab:  { shell: '#4E5D42', rubber: '#262B30', metal: '#8E99A6', copper: '#D49A42', cell: '#C96A2B', led: '#3FB950' },
    desert_tan:  { shell: '#B59B72', rubber: '#332E29', metal: '#98A1AC', copper: '#D4A24C', cell: '#3B6E8C', led: '#FF9E2C' },
    stealth_ops: { shell: '#363D47', rubber: '#1F2329', metal: '#798594', copper: '#C48A3B', cell: '#2E6F7E', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.30 * S;
  const baseD = 0.40 * S;
  const footH = 0.028 * S;
  const lidH = 0.084 * S;
  const archH = 0.022 * S;
  const wallT = 0.038 * S;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + baseH * 0.26;
  const rCell = Math.min(0.054 * S, (innerW * 0.86) / (cellCount * 2.24));
  const cellH = baseH * 0.62;
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, lidH, archH, wallT,
    innerW, innerD, lidHingeY, lidHingeZ, cavityFloorY, rCell, cellH, cellCount
  });

  const matShell = makeMat('mat_case_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.62,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRubber = makeMat('mat_rubber_bumper', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCopper = makeMat('mat_copper_terminal', 'metal_hardware', {
    color: pal.copper,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCell = makeMat('mat_cell_casing', 'cloth_accent', {
    color: pal.cell,
    roughness: 0.44,
    metalness: 0.14,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_meter_glass', 'glass_clear', {
    color: '#9ED8F5',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_telemetry_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D171C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A4E59';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#3FB950';
    for (let i = 0; i < 5; i++) {
      ctx2d.fillRect(18 + i * 24, 24, 18, 30);
    }
    ctx2d.fillStyle = '#8FE8FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('24.8V', 148, 48, 96);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CHRG 98% // OK', 18, 98, w - 36);
  }, {
    width: 256,
    height: 128,
    roughness: 0.22,
    metalness: 0.08,
    transparent: false,
    dayEmissive: '#1D4D54',
    dayEmissiveIntensity: 0.28,
    nightEmissive: '#3BE8FF',
    nightEmissiveIntensity: 0.95
  });

  const matStencilDecal = makeCanvasDecal('mat_hazard_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2328';
    ctx2d.fillRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('24V DC POWER', 24, 58, w - 48);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('MIL-SPEC // BATT-04', 24, 98, w - 48);
  }, {
    width: 256,
    height: 128,
    roughness: 0.48,
    metalness: 0.12
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.shell);
    if (matByName.mat_rubber_bumper) matByName.mat_rubber_bumper.color.set(p.rubber);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.metal);
    if (matByName.mat_copper_terminal) matByName.mat_copper_terminal.color.set(p.copper);
    if (matByName.mat_cell_casing) matByName.mat_cell_casing.color.set(p.cell);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(gHex);
      setDayEmissive(matByName.mat_status_led, gHex, 0.24);
      setNightEmissive(matByName.mat_status_led, gHex, 1.45);
    }
    if (matByName.mat_telemetry_screen) {
      setDayEmissive(matByName.mat_telemetry_screen, '#1D4D54', 0.28);
      setNightEmissive(matByName.mat_telemetry_screen, gHex, 0.95);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.74, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('tactical_case_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, L.footH + 0.008 * S, 0.088 * S, 0.010 * S, 2, 2.5));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH * 0.88, 0.056 * S, 0.012 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.5 - 0.054 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`bumper_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.84, sz * (L.baseD * 0.5 + 0.012 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();

  const gasketBarXGeo = makeRoundedBox(L.baseW - 0.024 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  const gasketBarZGeo = makeRoundedBox(0.018 * S, 0.012 * S, L.baseD - 0.052 * S, 0.004 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const gb = makeMesh(`case_gasket_x_${sz > 0 ? 'f' : 'b'}`, gasketBarXGeo, matRubber);
    gb.position.set(0, L.lidHingeY + 0.002 * S, sz * (L.baseD * 0.5 - 0.019 * S));
    animGroup.add(gb);
  }
  for (const sx of [-1, 1]) {
    const gb = makeMesh(`case_gasket_z_${sx > 0 ? 'l' : 'r'}`, gasketBarZGeo, matRubber);
    gb.position.set(sx * (L.baseW * 0.5 - 0.019 * S), L.lidHingeY + 0.002 * S, 0);
    animGroup.add(gb);
  }
  gasketBarXGeo.dispose();
  gasketBarZGeo.dispose();

  const frontPanelX = -L.baseW * 0.14;
  const frontPanelY = L.footH + L.baseH * 0.54;
  const bezelW = Math.min(0.21 * S, L.baseW * 0.36);
  const bezelH = 0.115 * S;
  const bezelD = 0.028 * S;
  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(bezelW, bezelH, bezelD, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }));
  const bezelMesh = markNamedPart(makeMesh('front_telemetry_bezel', bezelGeo, matRubber));
  bezelMesh.position.set(frontPanelX, frontPanelY, L.baseD * 0.5 + bezelD * 0.5 - 0.008 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  mountSurfaceDecal('telemetry_display_decal', bezelMesh, matDisplayDecal, [bezelW - 0.038 * S, bezelH - 0.038 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.013 * S,
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(bezelW - 0.032 * S, bezelH - 0.032 * S, 0.005 * S, 0.002 * S, 1, 2.2);
  const glassMesh = makeMesh('telemetry_glass_lens', glassGeo, matGlass, false);
  glassMesh.position.set(frontPanelX, frontPanelY, L.baseD * 0.5 + bezelD - 0.012 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const switchX = L.baseW * 0.21;
  const switchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.118 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const switchPlate = markNamedPart(makeMesh('front_breaker_plate', switchPlateGeo, matRubber));
  switchPlate.position.set(switchX, frontPanelY, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(switchPlate);
  switchPlateGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.014 * S], [0.021 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const dialMesh = markNamedPart(makeMesh('master_power_knob', dialGeo, matCopper));
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(switchX - 0.022 * S, frontPanelY - 0.006 * S, L.baseD * 0.5 + 0.014 * S);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const knobBarGeo = makeRoundedBox(0.010 * S, 0.036 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const knobBar = makeMesh('master_power_pointer', knobBarGeo, matMetal);
  knobBar.position.set(switchX - 0.022 * S, frontPanelY - 0.006 * S, L.baseD * 0.5 + 0.034 * S);
  knobBar.rotation.z = -0.35;
  animGroup.add(knobBar);
  knobBarGeo.dispose();

  const ledGeo = makeRoundedBox(0.016 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 3; i++) {
    const led = makeMesh(`charge_status_led_${i + 1}`, ledGeo, matLed, false);
    led.position.set(switchX + 0.032 * S, frontPanelY + (1 - i) * 0.024 * S, L.baseD * 0.5 + 0.015 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  const termBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.135 * S, 0.165 * S, 0.008 * S, 2, 2.5));
  const termBlock = markNamedPart(makeMesh('side_terminal_block', termBlockGeo, matRubber));
  termBlock.position.set(L.baseW * 0.5 + 0.010 * S, L.footH + L.baseH * 0.54, 0);
  animGroup.add(termBlock);
  termBlockGeo.dispose();

  const postGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.014 * S], [0.015 * S, 0.016 * S],
    [0.015 * S, 0.032 * S], [0.020 * S, 0.035 * S], [0.020 * S, 0.048 * S],
    [0.014 * S, 0.054 * S], [0, 0.054 * S]
  ], 12);
  for (const [pIdx, pz, pMat] of [[1, 0.042 * S, matCopper], [2, -0.042 * S, matMetal]]) {
    const post = markNamedPart(makeMesh(`output_terminal_post_${pIdx}`, postGeo, pMat));
    post.rotation.z = -Math.PI * 0.5;
    post.position.set(L.baseW * 0.5 + 0.018 * S, L.footH + L.baseH * 0.56, pz);
    animGroup.add(post);
  }
  postGeo.dispose();

  const cableGeo = makeTaperedTube([
    [L.baseW * 0.5 + 0.022 * S, L.footH + L.baseH * 0.36, 0.052 * S],
    [L.baseW * 0.5 + 0.058 * S, L.footH + L.baseH * 0.28, 0.036 * S],
    [L.baseW * 0.5 + 0.062 * S, L.footH + L.baseH * 0.24, -0.028 * S],
    [L.baseW * 0.5 + 0.022 * S, L.footH + L.baseH * 0.36, -0.052 * S]
  ], 0.011 * S, 14, 8);
  const cableMesh = markNamedPart(makeMesh('side_jumper_cable', cableGeo, matRubber));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  const ventGeo = makeRecessedPanel(0.026 * S, 0.13 * S, 0.17 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '-x' });
  const ventMesh = markNamedPart(makeMesh('side_vent_housing', ventGeo, matRubber));
  ventMesh.position.set(-L.baseW * 0.5 - 0.008 * S, L.footH + L.baseH * 0.54, 0);
  animGroup.add(ventMesh);
  ventGeo.dispose();

  const louverGeo = makeRoundedBox(0.014 * S, 0.012 * S, 0.125 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const lv = makeMesh(`side_vent_louver_${i + 1}`, louverGeo, matMetal);
    lv.position.set(-L.baseW * 0.5 - 0.014 * S, L.footH + L.baseH * 0.40 + i * 0.028 * S, 0);
    lv.rotation.z = 0.25;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const heatsinkPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.52, 0.13 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const heatsinkPlate = markNamedPart(makeMesh('rear_heatsink_plate', heatsinkPlateGeo, matRubber));
  heatsinkPlate.position.set(0, L.footH + L.baseH * 0.50, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(heatsinkPlate);
  heatsinkPlateGeo.dispose();

  const finGeo = makeRoundedBox(L.baseW * 0.46, 0.012 * S, 0.020 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`rear_cooling_fin_${i + 1}`, finGeo, matMetal);
    fin.position.set(0, L.footH + L.baseH * 0.36 + i * 0.028 * S, -L.baseD * 0.5 - 0.014 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.032 * S, 0.010 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const hk = markNamedPart(makeMesh(`rear_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal));
    hk.position.set(sx * (L.baseW * 0.30), L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(hk);
  }
  hingeKnuckleGeo.dispose();

  const trayGeo = makeRoundedBox(L.innerW - 0.012 * S, 0.016 * S, L.innerD - 0.012 * S, 0.004 * S, 1, 2.2);
  const trayMesh = makeMesh('interior_shock_liner', trayGeo, matRubber);
  trayMesh.position.set(0, L.cavityFloorY + 0.006 * S, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cavityFloorY + L.cellH * 0.5, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-15, 15] }
  }));

  const cellGeo = makeLatheProfile([
    [0, 0], [L.rCell * 0.92, 0], [L.rCell, 0.010 * S],
    [L.rCell, L.cellH * 0.42], [L.rCell * 0.92, L.cellH * 0.48],
    [L.rCell, L.cellH * 0.54], [L.rCell, L.cellH * 0.88],
    [L.rCell * 0.84, L.cellH * 0.94], [L.rCell * 0.84, L.cellH], [0, L.cellH]
  ], 14);
  const capGeo = makeLatheProfile([
    [0, 0], [L.rCell * 0.42, 0], [L.rCell * 0.42, 0.018 * S],
    [L.rCell * 0.34, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const ringGeo = new THREE.TorusGeometry(L.rCell * 0.86, 0.0055 * S, 6, 16);

  const spanX = L.innerW * 0.82;
  const firstCellX = L.cellCount > 1 ? -spanX * 0.5 + L.rCell : 0;
  const lastCellX = L.cellCount > 1 ? spanX * 0.5 - L.rCell : 0;
  const cellStepX = L.cellCount > 1 ? (lastCellX - firstCellX) / (L.cellCount - 1) : 0;

  for (let i = 0; i < L.cellCount; i++) {
    const cx = firstCellX + i * cellStepX;
    for (const [rIdx, cz] of [[1, -L.innerD * 0.24], [2, L.innerD * 0.24]]) {
      const cell = markNamedPart(makeMesh(`battery_cell_${i + 1}_${rIdx}`, cellGeo, matCell));
      cell.position.set(cx, -L.cellH * 0.5, cz);
      corePivot.add(cell);

      const cap = makeMesh(`battery_cap_${i + 1}_${rIdx}`, capGeo, rIdx === 1 ? matCopper : matMetal);
      cap.position.set(cx, L.cellH * 0.5 - 0.002 * S, cz);
      corePivot.add(cap);

      const ring = makeMesh(`battery_glow_ring_${i + 1}_${rIdx}`, ringGeo, matLed, false);
      ring.rotation.x = Math.PI * 0.5;
      ring.position.set(cx, L.cellH * 0.36, cz);
      corePivot.add(ring);
    }
    makeStrutBetween(
      `cell_busbar_${i + 1}`,
      [cx, L.cellH * 0.5 + 0.010 * S, -L.innerD * 0.24],
      [cx, L.cellH * 0.5 + 0.010 * S, L.innerD * 0.24],
      0.007 * S,
      matCopper,
      { embed: 0.006 * S, radialSeg: 6, parent: corePivot }
    );
  }
  cellGeo.dispose();
  capGeo.dispose();
  ringGeo.dispose();

  if (L.cellCount > 1) {
    makeStrutBetween(
      'main_collector_busbar',
      [firstCellX, L.cellH * 0.5 + 0.012 * S, 0],
      [lastCellX, L.cellH * 0.5 + 0.012 * S, 0],
      0.0085 * S,
      matCopper,
      { embed: 0.010 * S, radialSeg: 6, parent: corePivot }
    );
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.96, L.archH, {
    hollow: true,
    wallThickness: 0.026 * S
  });
  const lidMesh = markNamedPart(makeMesh('tactical_case_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, L.baseD * 0.78, 0.006 * S, 1, 2.6));
  for (const [rIdx, rx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const rib = makeMesh(`lid_reinforce_rib_${rIdx}`, lidRibGeo, matRubber);
    rib.position.set(rx, L.lidH + L.archH * 0.72, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  const stackPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.016 * S, 0.064 * S, 0.006 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`lid_stack_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stackPadGeo, matRubber);
      pad.position.set(sx * (L.baseW * 0.5 - 0.060 * S), L.lidH + L.archH * 0.42, L.baseD * 0.5 + sz * (L.baseD * 0.5 - 0.060 * S));
      lidOffset.add(pad);
    }
  }
  stackPadGeo.dispose();

  const handleHalfW = Math.min(0.145 * S, L.baseW * 0.24);
  const handleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.044 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const hb = makeMesh(`lid_handle_bracket_${sx > 0 ? 'l' : 'r'}`, handleBracketGeo, matMetal);
    hb.position.set(sx * handleHalfW, L.lidH + L.archH + 0.006 * S, L.baseD * 0.5);
    lidOffset.add(hb);
  }
  handleBracketGeo.dispose();

  const topHandleGeo = makeTaperedTube([
    [-handleHalfW, L.lidH + L.archH + 0.010 * S, L.baseD * 0.5],
    [-handleHalfW * 0.86, L.lidH + L.archH + 0.062 * S, L.baseD * 0.5],
    [handleHalfW * 0.86, L.lidH + L.archH + 0.062 * S, L.baseD * 0.5],
    [handleHalfW, L.lidH + L.archH + 0.010 * S, L.baseD * 0.5]
  ], 0.013 * S, 16, 8);
  const topHandleMesh = markNamedPart(makeMesh('lid_carry_handle', topHandleGeo, matRubber));
  lidOffset.add(topHandleMesh);
  topHandleGeo.dispose();

  const latchBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.088 * S, 0.026 * S, 0.007 * S, 2, 2.6));
  const latchCatchGeo = makeRoundedBox(0.034 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const lx = sx * (L.baseW * 0.30);
    const latch = markNamedPart(makeMesh(`front_draw_latch_${sx > 0 ? 'l' : 'r'}`, latchBodyGeo, matMetal));
    latch.position.set(lx, 0.006 * S, L.baseD + 0.010 * S);
    lidOffset.add(latch);

    const catchLug = makeMesh(`front_latch_catch_${sx > 0 ? 'l' : 'r'}`, latchCatchGeo, matCopper);
    catchLug.position.set(lx, -0.028 * S, L.baseD + 0.018 * S);
    lidOffset.add(catchLug);

    const lRivet = makeMesh(`latch_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matCopper);
    lRivet.position.set(lx, 0.026 * S, L.baseD + 0.024 * S);
    lidOffset.add(lRivet);
  }
  latchBodyGeo.dispose();
  latchCatchGeo.dispose();
  rivetGeo.dispose();

  mountSurfaceDecal('lid_spec_stencil', lidMesh, matStencilDecal, [Math.min(0.24 * S, L.baseW * 0.42), 0.105 * S], {
    face: '+y',
    offsetUV: [0, -0.095 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cellH * 0.65, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.068 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.056 * S, L.footH + L.baseH * 0.56, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_tactical_battery_box',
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