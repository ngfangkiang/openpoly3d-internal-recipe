// Asset: button_switch_console | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'button_switch_console',
  name: 'Button Switch Console',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'hinged_safety_guard', 'customizable_colorway'],
  sceneTags: ['console', 'button', 'switch', 'trigger', 'control_panel', 'industrial', 'sci_fi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the flip-up arming switch bay for keycards, fuses, or status VFX',
    slot_1: 'Front-left diagnostic port for keycards, data modules, or small props',
    top_stack: 'Flat upper console shelf for stacking status props or small collectibles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_hazard',
      options: ['industrial_hazard', 'retro_lab', 'cyber_tactical']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.80,
      min: 0.64,
      max: 1.04,
      step: 0.04
    },
    buttonColumns: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasStatusTower: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggerRatio: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Industrial Hazard Console',
      values: { colorway: 'industrial_hazard', accentColor: '', consoleWidth: 0.80, buttonColumns: 3, hasStatusTower: true, triggerRatio: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Lab Switchbox',
      values: { colorway: 'retro_lab', accentColor: '', consoleWidth: 0.64, buttonColumns: 2, hasStatusTower: false, triggerRatio: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Tactical Command Deck',
      values: { colorway: 'cyber_tactical', accentColor: '', consoleWidth: 1.04, buttonColumns: 4, hasStatusTower: true, triggerRatio: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Armed Night Override',
      values: { colorway: 'cyber_tactical', accentColor: '#00E5FF', consoleWidth: 0.84, buttonColumns: 3, hasStatusTower: true, triggerRatio: 1.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Low-Profile Retro Bank',
      values: { colorway: 'retro_lab', accentColor: '#FF9E2C', consoleWidth: 0.92, buttonColumns: 4, hasStatusTower: false, triggerRatio: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'wall_power_breaker_box',
    'floor_pressure_plate',
    'security_keycard_terminal',
    'industrial_warning_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_hazard', 'retro_lab', 'cyber_tactical'], 'industrial_hazard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.64, 1.04, 0.80);
  const buttonColumns = clampInt(options.buttonColumns, 2, 4, 3);
  const hasStatusTower = options.hasStatusTower !== undefined ? Boolean(options.hasStatusTower) : true;
  const triggerRatio = clamp(options.triggerRatio, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, buttonColumns, hasStatusTower, triggerRatio, nightMode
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
    industrial_hazard: {
      body: '#4B5563',
      base: '#282E36',
      trim: '#E5A829',
      metal: '#B6C2CE',
      btnRed: '#D63838',
      btnAlt: '#2F6FD6',
      ledMain: '#00E5FF',
      ledStatus: '#3FB950',
      ledWarn: '#FF9E2C'
    },
    retro_lab: {
      body: '#D4CBB8',
      base: '#363C45',
      trim: '#C98A3A',
      metal: '#A9B4BF',
      btnRed: '#C93B4B',
      btnAlt: '#3B8C5A',
      ledMain: '#FF9E2C',
      ledStatus: '#00E5FF',
      ledWarn: '#FF5A36'
    },
    cyber_tactical: {
      body: '#313845',
      base: '#1D222A',
      trim: '#D94B38',
      metal: '#9AA8B8',
      btnRed: '#E63950',
      btnAlt: '#3B82F6',
      ledMain: '#00E5FF',
      ledStatus: '#FF3B6B',
      ledWarn: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_hazard;
  const mainLedHex = resolveHex(accentColor, pal.ledMain);
  const statusLedHex = triggerRatio > 0.5 ? pal.ledWarn : pal.ledStatus;

  const smooth = roleProfile.smoothness || 2.4;
  const footH = 0.036;
  const plinthH = 0.088;
  const pedH = 0.64;
  const pedW = consoleWidth * 0.84;
  const pedD = 0.44;
  const headW = consoleWidth;
  const headD = 0.54;
  const headBaseY = footH + plinthH + pedH;
  const headFrontH = 0.14;
  const headRearH = 0.30;
  const deckFlatRearZ = -headD * 0.5;
  const deckSlopeRearZ = -0.05;
  const deckSlopeFrontZ = headD * 0.5;
  const deckSpanZ = deckSlopeFrontZ - deckSlopeRearZ;
  const deckRiseY = headRearH - headFrontH;
  const deckSlopeLen = Math.hypot(deckSpanZ, deckRiseY);
  const deckTilt = Math.atan2(deckRiseY, deckSpanZ);
  const deckMidY = headBaseY + (headFrontH + headRearH) * 0.5;
  const deckMidZ = (deckSlopeRearZ + deckSlopeFrontZ) * 0.5;
  const lidHingeY = headBaseY + headRearH + 0.008;
  const lidHingeZ = deckSlopeRearZ - 0.006;
  const towerBaseY = headBaseY + headRearH;
  const towerZ = -headD * 0.5 + 0.095;
  const towerH = 0.28;
  const towerW = Math.min(headW * 0.56, 0.46);
  const leverY = headBaseY + headFrontH * 0.72;
  const leverX = headW * 0.5 + 0.048;

  const L = strictLayout({
    footH, plinthH, pedH, pedW, pedD,
    headW, headD, headBaseY, headFrontH, headRearH,
    deckFlatRearZ, deckSlopeRearZ, deckSlopeFrontZ, deckSpanZ, deckRiseY, deckSlopeLen, deckTilt,
    deckMidY, deckMidZ, lidHingeY, lidHingeZ,
    towerBaseY, towerZ, towerH, towerW, leverY, leverX,
    buttonColumns
  });

  const matBody = makeMat('mat_console_body', 'primary_surface', {
    color: pal.body, roughness: 0.54, metalness: 0.14, microKind: 'panel_lines'
  });
  const matBase = makeMat('mat_console_base', 'secondary_trim', {
    color: pal.base, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matTrim = makeMat('mat_console_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.28, hdrMetalness: 0.58
  });
  const matMetal = makeMat('mat_console_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matBtnRed = makeMat('mat_console_btn_red', 'cloth_accent', {
    color: pal.btnRed, roughness: 0.34, metalness: 0.06, surfaceFinish: 'satin'
  });
  const matBtnAlt = makeMat('mat_console_btn_alt', 'secondary_trim', {
    color: pal.btnAlt, roughness: 0.38, metalness: 0.08, surfaceFinish: 'satin'
  });
  const matGlass = makeMat('mat_console_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matLedMain = makeMat('mat_console_led_main', 'emissive_core', {
    color: mainLedHex, roughness: 0.12, metalness: 0.10,
    emissive: mainLedHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: mainLedHex, dayEmissiveIntensity: 0.28,
    nightEmissive: mainLedHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedStatus = makeMat('mat_console_led_status', 'emissive_core', {
    color: statusLedHex, roughness: 0.12, metalness: 0.10,
    emissive: statusLedHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
    dayEmissive: statusLedHex, dayEmissiveIntensity: 0.24,
    nightEmissive: statusLedHex, nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_hazard;
    const mHex = rHex(applied.accentColor, p.ledMain);
    const sHex = Number(applied.triggerRatio) > 0.5 ? p.ledWarn : p.ledStatus;
    if (matByName.mat_console_body) matByName.mat_console_body.color.set(p.body);
    if (matByName.mat_console_base) matByName.mat_console_base.color.set(p.base);
    if (matByName.mat_console_trim) matByName.mat_console_trim.color.set(p.trim);
    if (matByName.mat_console_metal) matByName.mat_console_metal.color.set(p.metal);
    if (matByName.mat_console_btn_red) matByName.mat_console_btn_red.color.set(p.btnRed);
    if (matByName.mat_console_btn_alt) matByName.mat_console_btn_alt.color.set(p.btnAlt);
    if (matByName.mat_console_led_main) {
      matByName.mat_console_led_main.color.set(mHex);
      setDayEmissive(matByName.mat_console_led_main, mHex, 0.28);
      setNightEmissive(matByName.mat_console_led_main, mHex, 1.45);
    }
    if (matByName.mat_console_led_status) {
      matByName.mat_console_led_status.color.set(sHex);
      setDayEmissive(matByName.mat_console_led_status, sHex, 0.24);
      setNightEmissive(matByName.mat_console_led_status, sHex, 1.35);
    }
  });

  // 1. Primary Pedestal Base & Rubber Leveling Feet
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.footH, 0.11, 0.012, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`console_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBase);
      foot.position.set(sx * (L.pedW * 0.5 - 0.06), L.footH * 0.5, sz * (L.pedD * 0.5 - 0.055));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.pedW + 0.05, L.plinthH, L.pedD + 0.05, 0.018, 2, smooth, 0.94)
  );
  const plinthMesh = markNamedPart(makeMesh('console_plinth', plinthGeo, matBase));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.pedW, L.pedH + 0.02, L.pedD, 0.026, 2, smooth, 0.95)
  );
  const pedMesh = markNamedPart(makeMesh('console_pedestal', pedGeo, matBody));
  pedMesh.position.set(0, L.footH + L.plinthH + L.pedH * 0.5, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  // Front Maintenance Hatch & Hazard Placard
  const hatchW = L.pedW * 0.72;
  const hatchH = L.pedH * 0.62;
  const hatchGeo = makeRecessedPanel(hatchW, hatchH, 0.036, 0.036, 0.018, 0.008, { upAxis: '+z' });
  const hatchMesh = markNamedPart(makeMesh('console_front_hatch', hatchGeo, matBase));
  hatchMesh.position.set(0, L.footH + L.plinthH + L.pedH * 0.44, L.pedD * 0.5 - 0.006);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.085, 0.022, 0.006, 1, 2.8));
  const latchMesh = makeMesh('console_hatch_latch', latchGeo, matMetal);
  latchMesh.position.set(hatchW * 0.36, L.footH + L.plinthH + L.pedH * 0.44, L.pedD * 0.5 + 0.014);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_console_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22272F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A829';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x - 10, 26);
      ctx2d.lineTo(x - 24, 26);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E5A829';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 30, w - 12, h - 36);
    ctx2d.fillStyle = '#F3F6FA';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CTRL-04 // HV', w * 0.5, h * 0.64, w - 28);
  }, { width: 256, height: 112, roughness: 0.42, metalness: 0.15 });

  mountSurfaceDecal('console_front_placard', hatchMesh, matHazardDecal, [hatchW * 0.68, 0.11], {
    face: '+z',
    offsetUV: [0, 0.02],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Side Bumper Rails & Corner Bolts
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.pedH * 0.84, 0.048, 0.010, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rail = makeMesh(`console_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, railGeo, matTrim);
      rail.position.set(sx * (L.pedW * 0.5 - 0.004), L.footH + L.plinthH + L.pedH * 0.48, sz * (L.pedD * 0.5 - 0.036));
      animGroup.add(rail);
    }
  }
  railGeo.dispose();

  // Rear Service Cooling Louvers & Armored Power Conduit (back_34 detail)
  const rearBayW = L.pedW * 0.68;
  const rearBayH = L.pedH * 0.52;
  const rearBayGeo = makeRecessedPanel(rearBayW, rearBayH, 0.036, 0.034, 0.020, 0.008, { upAxis: '-z' });
  const rearBayMesh = markNamedPart(makeMesh('console_rear_louver_bay', rearBayGeo, matBase));
  rearBayMesh.position.set(0, L.footH + L.plinthH + L.pedH * 0.56, -L.pedD * 0.5 + 0.006);
  animGroup.add(rearBayMesh);
  rearBayGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearBayW - 0.08, 0.018, 0.024, 0.004, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`console_rear_fin_${i + 1}`, louverGeo, matMetal);
    fin.position.set(0, L.footH + L.plinthH + L.pedH * 0.42 + i * 0.062, -L.pedD * 0.5 - 0.006);
    fin.rotation.x = 0.28;
    animGroup.add(fin);
  }
  louverGeo.dispose();

  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.11, 0.056, 0.010, 1, 2.8));
  const jBox = makeMesh('console_rear_jbox', jBoxGeo, matTrim);
  jBox.position.set(-L.pedW * 0.20, L.footH + L.plinthH + 0.10, -L.pedD * 0.5 - 0.016);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  const rearCableGeo = makeTaperedTube([
    [-L.pedW * 0.20, L.footH + L.plinthH + 0.12, -L.pedD * 0.5 - 0.02],
    [-L.pedW * 0.22, L.footH + L.plinthH + 0.28, -L.pedD * 0.5 - 0.085],
    [L.pedW * 0.08, L.footH + L.plinthH + 0.34, -L.pedD * 0.5 - 0.09],
    [L.pedW * 0.18, L.footH + L.plinthH + 0.14, -L.pedD * 0.5 - 0.065],
    [L.pedW * 0.18, L.footH + L.plinthH * 0.5, -L.pedD * 0.5 - 0.01]
  ], 0.018, 18, 8);
  const rearCable = makeMesh('console_rear_conduit', rearCableGeo, matBase);
  animGroup.add(rearCable);
  rearCableGeo.dispose();

  // 2. Sculpted Slanted Control Console Head (Extruded along X: 2D (u->+Z, v->+Y))
  const headProfile = [
    [-L.headD * 0.5, 0],
    [L.headD * 0.5, 0],
    [L.headD * 0.5, L.headFrontH],
    [L.deckSlopeRearZ, L.headRearH],
    [-L.headD * 0.5, L.headRearH]
  ];
  const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headProfile, L.headW, 0.022, {
    axis: 'x',
    cornerRadius: 0.022,
    cornerSegments: 2,
    bevelSegments: 2
  }));
  const headMesh = markNamedPart(makeMesh('console_head_housing', headGeo, matBody));
  headMesh.position.set(0, L.headBaseY, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Keycard Slot Accent on Front-Left Lip
  const cardSlotGeo = makeRecessedPanel(0.11, 0.054, 0.028, 0.014, 0.012, 0.005, { upAxis: '+z' });
  const cardSlot = markNamedPart(makeMesh('console_keycard_slot', cardSlotGeo, matMetal));
  cardSlot.position.set(-L.headW * 0.30, L.headBaseY + L.headFrontH * 0.48, L.headD * 0.5 + 0.004);
  animGroup.add(cardSlot);
  cardSlotGeo.dispose();

  const cardLedGeo = makeRoundedBox(0.016, 0.016, 0.012, 0.004, 1, 2.4);
  const cardLed = makeMesh('console_keycard_led', cardLedGeo, matLedStatus, false);
  cardLed.position.set(-L.headW * 0.30 + 0.040, L.headBaseY + L.headFrontH * 0.48, L.headD * 0.5 + 0.016);
  animGroup.add(cardLed);
  cardLedGeo.dispose();

  // 3. Slanted Control Deck Assembly (Buttons, Toggle Switches, Analog Dial & E-Stop)
  const deckGroup = makeGroup('console_slanted_deck');
  deckGroup.position.set(0, L.deckMidY, L.deckMidZ);
  deckGroup.rotation.x = L.deckTilt;
  animGroup.add(deckGroup);

  const plateW = L.headW - 0.08;
  const plateD = L.deckSlopeLen - 0.055;
  const plateThick = 0.024;
  const plateGeo = makeRecessedPanel(plateW, plateThick, plateD, 0.026, 0.010, 0.006, { upAxis: '+y' });
  const plateMesh = markNamedPart(makeMesh('console_deck_faceplate', plateGeo, matBase));
  plateMesh.position.set(0, plateThick * 0.35, 0);
  deckGroup.add(plateMesh);
  plateGeo.dispose();

  const deckSurfaceY = plateThick * 0.35;
  const boltGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.012, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`console_deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(sx * (plateW * 0.5 - 0.016), deckSurfaceY + 0.012, sz * (plateD * 0.5 - 0.016));
      deckGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // Dynamic Tactile Button & Toggle Switch Matrix (Left/Center zone)
  const matrixLeftX = -plateW * 0.5 + 0.055;
  const matrixRightX = plateW * 0.14;
  const colStep = L.buttonColumns > 1 ? (matrixRightX - matrixLeftX) / (L.buttonColumns - 1) : 0;

  const btnCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.020, 0.072, 0.008, 1, 2.6));
  const btnCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054, 0.026, 0.054, 0.010, 1, 2.4, 0.88));
  const btnRimGeo = makeRoundedBox(0.060, 0.008, 0.060, 0.004, 1, 2.4);
  const swNutGeo = new THREE.CylinderGeometry(0.016, 0.018, 0.014, 6);
  const swBatGeo = makeLatheProfile([
    [0, 0], [0.007, 0], [0.008, 0.012], [0.012, 0.044], [0.009, 0.052], [0, 0.054]
  ], 10);
  const ledBezelGeo = makeLatheProfile([
    [0, 0], [0.016, 0], [0.016, 0.010], [0.012, 0.014], [0, 0.014]
  ], 10);
  const ledDomeGeo = new THREE.SphereGeometry(0.011, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.6);

  for (let c = 0; c < L.buttonColumns; c++) {
    const cx = L.buttonColumns > 1 ? matrixLeftX + c * colStep : (matrixLeftX + matrixRightX) * 0.5;
    const pressedOffset = (c === 0 && triggerRatio > 0.5) ? -0.008 : 0;

    // Front Row: Illuminated Pushbutton
    const btnCollar = makeMesh(`console_btn_collar_${c + 1}`, btnCollarGeo, matMetal);
    btnCollar.position.set(cx, deckSurfaceY + 0.006, plateD * 0.24);
    deckGroup.add(btnCollar);

    const btnRim = makeMesh(`console_btn_rim_${c + 1}`, btnRimGeo, c === 0 ? matLedStatus : matLedMain, false);
    btnRim.position.set(cx, deckSurfaceY + 0.016, plateD * 0.24);
    deckGroup.add(btnRim);

    const btnCap = markNamedPart(makeMesh(`console_pushbutton_${c + 1}`, btnCapGeo, c === 0 ? matBtnRed : matBtnAlt));
    btnCap.position.set(cx, deckSurfaceY + 0.026 + pressedOffset, plateD * 0.24);
    deckGroup.add(btnCap);

    // Mid Row: Metallic Toggle Switch
    const swNut = makeMesh(`console_sw_nut_${c + 1}`, swNutGeo, matMetal);
    swNut.position.set(cx, deckSurfaceY + 0.008, -plateD * 0.04);
    deckGroup.add(swNut);

    const swBat = makeMesh(`console_sw_bat_${c + 1}`, swBatGeo, matMetal);
    swBat.position.set(cx, deckSurfaceY + 0.010, -plateD * 0.04);
    swBat.rotation.x = ((c % 2 === 0) !== (triggerRatio > 0.5)) ? -0.42 : 0.42;
    deckGroup.add(swBat);

    // Rear Row: Pilot Indicator Lamp
    const ledBezel = makeMesh(`console_led_bezel_${c + 1}`, ledBezelGeo, matMetal);
    ledBezel.position.set(cx, deckSurfaceY + 0.002, -plateD * 0.28);
    deckGroup.add(ledBezel);

    const ledDome = makeMesh(`console_led_dome_${c + 1}`, ledDomeGeo, c === L.buttonColumns - 1 ? matLedStatus : matLedMain, false);
    ledDome.position.set(cx, deckSurfaceY + 0.012, -plateD * 0.28);
    deckGroup.add(ledDome);
  }
  btnCollarGeo.dispose(); btnCapGeo.dispose(); btnRimGeo.dispose();
  swNutGeo.dispose(); swBatGeo.dispose(); ledBezelGeo.dispose(); ledDomeGeo.dispose();

  // Right-Front Hero Affordance: Emergency Stop Mushroom Button
  const eStopX = plateW * 0.34;
  const eStopZ = plateD * 0.20;
  const eStopBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125, 0.026, 0.125, 0.012, 1, 2.6));
  const eStopBase = markNamedPart(makeMesh('console_estop_collar', eStopBaseGeo, matTrim));
  eStopBase.position.set(eStopX, deckSurfaceY + 0.008, eStopZ);
  deckGroup.add(eStopBase);
  eStopBaseGeo.dispose();

  const eStopMushroomGeo = makeLatheProfile([
    [0, 0], [0.022, 0], [0.022, 0.028], [0.046, 0.032], [0.050, 0.046], [0.040, 0.060], [0.018, 0.066], [0, 0.067]
  ], 16);
  const eStopCap = markNamedPart(makeMesh('console_estop_button', eStopMushroomGeo, matBtnRed));
  eStopCap.position.set(eStopX, deckSurfaceY + 0.018 - triggerRatio * 0.010, eStopZ);
  deckGroup.add(eStopCap);
  eStopMushroomGeo.dispose();

  // Right-Rear Circular Analog Gauge Dial (clipCircle: true + shape: 'circle')
  const dialX = plateW * 0.34;
  const dialZ = -plateD * 0.22;
  const rDial = 0.058;
  const dialCupGeo = makeLatheProfile([
    [0, 0], [rDial, 0], [rDial, 0.026], [rDial * 0.90, 0.030], [0, 0.030]
  ], 18);
  const dialCup = markNamedPart(makeMesh('console_dial_gauge', dialCupGeo, matMetal));
  dialCup.position.set(dialX, deckSurfaceY + 0.002, dialZ);
  deckGroup.add(dialCup);
  dialCupGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_console_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F2EFE6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2A3038';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
      ctx2d.strokeStyle = i >= 6 ? '#D63838' : '#2A3038';
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#D63838';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.54, cy - r * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2A3038';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + r * 0.56, w * 0.52);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.05 });

  mountSurfaceDecal('console_dial_face', dialCup, matDialDecal, [rDial * 1.62, rDial * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0035,
    parent: deckGroup
  });

  // 4. Hinged Safety Cover (lid_pivot at upper-rear rim Z <= baseCenter.z, Zeroed Rest Pose)
  const lidW = plateW * 0.48;
  const lidD = 0.145;
  const lidH = 0.068;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [-plateW * 0.16, L.lidHingeY, L.lidHingeZ], {
    role: 'safety_cover_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: triggerRatio
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-triggerRatio * 1.32, 0, 0] });

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.044, 10);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`console_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(sx * (lidW * 0.34), 0, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const coverGroup = makeGroup('console_safety_cover_frame');
  coverGroup.rotation.x = L.deckTilt;
  lidOffset.add(coverGroup);

  const coverHoodGeo = makeRecessedPanel(lidW, lidH, lidD, 0.014, lidH - 0.014, 0.008, { upAxis: '-y' });
  const coverHood = markNamedPart(makeMesh('console_safety_cover', coverHoodGeo, matGlass, false));
  coverHood.position.set(0, lidH * 0.5 - 0.006, lidD * 0.5 + 0.006);
  coverGroup.add(coverHood);
  coverHoodGeo.dispose();

  const coverTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.014, 0.022, 0.004, 1, 2.6));
  const coverTab = makeMesh('console_safety_cover_tab', coverTabGeo, matTrim);
  coverTab.position.set(0, 0.012, lidD + 0.016);
  coverGroup.add(coverTab);
  coverTabGeo.dispose();

  // 5. Right-Side Heavy Throw Lever (Hero Asymmetry + lever_pivot, Zeroed Rest Pose)
  const quadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.145, 0.175, 0.014, 1, 2.6));
  const quadMesh = markNamedPart(makeMesh('console_lever_quadrant', quadGeo, matBase));
  quadMesh.position.set(L.headW * 0.5 + 0.014, L.leverY, 0.02);
  animGroup.add(quadMesh);
  quadGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, 0.02], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 48] },
    defaultOpenRatio: triggerRatio
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', {
    rot: [(triggerRatio * 2 - 1) * 0.62, 0, 0]
  });

  const hubGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.038, 12);
  hubGeo.rotateZ(Math.PI * 0.5);
  const leverHub = makeMesh('console_lever_hub', hubGeo, matMetal);
  leverHub.position.set(-0.012, 0, 0);
  leverOffset.add(leverHub);
  hubGeo.dispose();

  makeStrutBetween('console_lever_shaft', [0.004, 0, 0], [0.028, 0.24, 0], [0.014, 0.012], matMetal, {
    embedA: 0.018, embedB: 0.018, radialSeg: 10, parent: leverOffset
  });

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.044, 0.044, 0.016, 2, 2.2));
  const leverGrip = markNamedPart(makeMesh('console_lever_grip', gripGeo, matBtnRed));
  leverGrip.position.set(0.048, 0.245, 0);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // 6. Optional Telemetry Monitor Hood & 3-Tier Status Beacon Tower
  let towerGroup = null;
  if (hasStatusTower) {
    towerGroup = makeGroup('console_status_tower');
    animGroup.add(towerGroup);

    const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW * 0.58, 0.065, 0.11, 0.012, 1, 2.6));
    const neckMesh = makeMesh('console_tower_neck', neckGeo, matBase);
    neckMesh.position.set(0.03, L.towerBaseY + 0.024, L.towerZ);
    towerGroup.add(neckMesh);
    neckGeo.dispose();

    const monitorY = L.towerBaseY + 0.045 + L.towerH * 0.5;
    const monitorGeo = makeRecessedPanel(L.towerW, L.towerH, 0.145, 0.028, 0.026, 0.012, { upAxis: '+z' });
    const monitorMesh = markNamedPart(makeMesh('console_telemetry_hood', monitorGeo, matBody));
    monitorMesh.position.set(0.03, monitorY, L.towerZ);
    towerGroup.add(monitorMesh);
    monitorGeo.dispose();

    const screenW = L.towerW - 0.072;
    const screenH = L.towerH - 0.072;
    const matScreenDecal = makeCanvasDecal('mat_console_screen_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0D1721';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E3A4C';
      ctx2d.lineWidth = 2;
      for (let gx = 32; gx < w; gx += 32) {
        ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
      }
      for (let gy = 32; gy < h; gy += 32) {
        ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
      }
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('SYS: ONLINE', 24, 48, w - 48);
      ctx2d.fillStyle = '#3FB950';
      ctx2d.fillRect(24, 72, w * 0.52, 22);
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.fillRect(24, 108, w * 0.36, 22);
      ctx2d.strokeStyle = '#00E5FF';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      for (let i = 0; i <= 16; i++) {
        const px = 24 + (i / 16) * (w - 48);
        const py = h - 54 + Math.sin(i * 1.1) * 24;
        if (i === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.stroke();
    }, {
      width: 512,
      height: 256,
      transparent: false,
      roughness: 0.22,
      metalness: 0.05,
      dayEmissive: '#44D8FF',
      dayEmissiveIntensity: 0.25,
      nightEmissive: '#44D8FF',
      nightEmissiveIntensity: 0.95
    });

    mountSurfaceDecal('console_telemetry_screen', monitorMesh, matScreenDecal, [screenW, screenH], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.024,
      surfaceOffset: 0.004,
      parent: towerGroup
    });

    const screenGlassGeo = makeRoundedBox(screenW + 0.008, screenH + 0.008, 0.008, 0.003, 1, 2.4);
    const screenGlass = makeMesh('console_telemetry_glass', screenGlassGeo, matGlass, false);
    screenGlass.position.set(0.03, monitorY, L.towerZ + 0.145 * 0.5 - 0.012);
    towerGroup.add(screenGlass);
    screenGlassGeo.dispose();

    // Asymmetric Left Stack Light Beacon (-X side balances +X throw lever)
    const beaconX = -L.headW * 0.36;
    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [0.034, 0], [0.030, 0.018], [0.018, 0.026], [0.016, 0.11], [0.034, 0.12], [0, 0.12]
    ], 12);
    const beaconStalk = markNamedPart(makeMesh('console_beacon_stalk', beaconBaseGeo, matBase));
    beaconStalk.position.set(beaconX, L.towerBaseY - 0.006, L.towerZ);
    towerGroup.add(beaconStalk);
    beaconBaseGeo.dispose();

    const rBeacon = 0.033;
    const tierGeo = new THREE.CylinderGeometry(rBeacon, rBeacon, 0.044, 14);
    const tierMats = [matLedStatus, matLedMain, matBtnRed];
    for (let t = 0; t < 3; t++) {
      const tier = makeMesh(`console_beacon_tier_${t + 1}`, tierGeo, tierMats[t], t === 2);
      tier.position.set(beaconX, L.towerBaseY + 0.138 + t * 0.048, L.towerZ);
      towerGroup.add(tier);
    }
    tierGeo.dispose();

    const beaconCapGeo = makeLatheProfile([
      [0, 0], [rBeacon + 0.003, 0], [rBeacon + 0.003, 0.010], [rBeacon * 0.65, 0.022], [0, 0.026]
    ], 14);
    const beaconCap = makeMesh('console_beacon_cap', beaconCapGeo, matBase);
    beaconCap.position.set(beaconX, L.towerBaseY + 0.258, L.towerZ);
    towerGroup.add(beaconCap);
    beaconCapGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [-plateW * 0.16, L.headBaseY + L.headRearH - 0.015, L.deckSlopeRearZ + 0.06], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.headW * 0.30, L.headBaseY + L.headFrontH * 0.48, L.headD * 0.5 + 0.022], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0.03, hasStatusTower ? L.towerBaseY + L.towerH + 0.048 : L.towerBaseY + 0.006, L.towerZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, pedMesh, headMesh], {
    name: 'col_console_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (towerGroup) {
    addAutoCollider(towerGroup, {
      name: 'col_console_tower',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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