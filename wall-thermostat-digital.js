// Asset: wall_thermostat_digital | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back (+Z front)
// Features: Recessed 512px LCD + glass, rotary dial/button switch, hinged keypad cover, side mode lever, optional conduit

export const meta = {
  id: 'wall_thermostat_digital',
  name: 'Digital Wall Thermostat',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_control', 'openable_panel', 'night_backlit', 'customizable_colorway'],
  sceneTags: ['thermostat', 'digital', 'hvac', 'wall', 'smart_home', 'tech', 'control_panel', 'retro_tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top conduit or sensor attachment point on upper chassis rim',
    slot_1: 'Front status indicator anchor for HVAC telemetry VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arctic_smart',
      options: ['arctic_smart', 'slate_pro', 'retro_beige']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasRotaryDial: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasConduitMount: {
      type: 'boolean',
      group: 'structure',
      default: false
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
    }
  },
  presets: {
    default_hero: {
      label: 'Arctic Smart Thermostat',
      values: {
        colorway: 'arctic_smart', accentColor: '', bodyWidth: 0.36,
        hasRotaryDial: true, hasConduitMount: false, openAmount: 0.0, nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Slate Controller',
      values: {
        colorway: 'slate_pro', accentColor: '', bodyWidth: 0.28,
        hasRotaryDial: false, hasConduitMount: false, openAmount: 0.0, nightMode: false
      }
    },
    grand_max: {
      label: 'Industrial Conduit Unit',
      values: {
        colorway: 'retro_beige', accentColor: '', bodyWidth: 0.46,
        hasRotaryDial: true, hasConduitMount: true, openAmount: 0.6, nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Glow Eco Mode',
      values: {
        colorway: 'slate_pro', accentColor: '#00E5FF', bodyWidth: 0.38,
        hasRotaryDial: true, hasConduitMount: false, openAmount: 0.4, nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Wide Keypad Conduit',
      values: {
        colorway: 'retro_beige', accentColor: '#FF9E2C', bodyWidth: 0.42,
        hasRotaryDial: false, hasConduitMount: true, openAmount: 0.8, nightMode: false
      }
    }
  },
  relatedAssets: [
    'wall_circuit_breaker_panel',
    'smart_wall_light_switch',
    'wall_mounted_intercom',
    'hvac_air_vent_grille'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arctic_smart', 'slate_pro', 'retro_beige'], 'arctic_smart');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.28, 0.46, 0.36);
  const hasRotaryDial = options.hasRotaryDial !== undefined ? Boolean(options.hasRotaryDial) : true;
  const hasConduitMount = options.hasConduitMount !== undefined ? Boolean(options.hasConduitMount) : false;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasRotaryDial, hasConduitMount, openAmount, nightMode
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
    arctic_smart: {
      shell: '#EAEFF4',
      backplate: '#4A525E',
      metal: '#B8C4D0',
      button: '#3A414A',
      accent: '#00E5FF',
      leverTip: '#2F6FD6',
      lcdBg: '#102430',
      lcdInk: '#7DF3FF'
    },
    slate_pro: {
      shell: '#3D444E',
      backplate: '#242930',
      metal: '#98A4B3',
      button: '#555E6B',
      accent: '#38E8A8',
      leverTip: '#FF6B4A',
      lcdBg: '#0D1E1D',
      lcdInk: '#6FFFD2'
    },
    retro_beige: {
      shell: '#DED4BE',
      backplate: '#6A6154',
      metal: '#C9A86A',
      button: '#52493F',
      accent: '#FF9E2C',
      leverTip: '#C93B4B',
      lcdBg: '#232B1E',
      lcdInk: '#B8E874'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arctic_smart;
  const accentHex = resolveHex(accentColor, pal.accent);

  const bodyW = bodyWidth;
  const bodyH = 0.27;
  const bodyD = 0.064;
  const plateW = bodyW + 0.036;
  const plateH = bodyH + 0.032;
  const plateD = 0.014;
  const bodyCenterZ = plateD + bodyD * 0.5 - 0.004;
  const frontFaceZ = plateD + bodyD - 0.004;

  const ctrlColW = hasRotaryDial ? 0.112 : 0.072;
  const screenBayW = bodyW - ctrlColW - 0.044;
  const screenBayH = 0.132;
  const screenBayD = 0.018;
  const screenCenterX = -bodyW * 0.5 + 0.022 + screenBayW * 0.5;
  const screenCenterY = 0.042;
  const ctrlCenterX = bodyW * 0.5 - 0.018 - ctrlColW * 0.5;

  const keypadBayW = screenBayW;
  const keypadBayH = 0.068;
  const keypadBayD = 0.016;
  const keypadCenterY = -0.074;

  const rDial = 0.044;
  const rPipe = 0.017;
  const conduitH = 0.115;

  const L = strictLayout({
    bodyW, bodyH, bodyD, plateW, plateH, plateD, bodyCenterZ, frontFaceZ,
    ctrlColW, screenBayW, screenBayH, screenBayD, screenCenterX, screenCenterY, ctrlCenterX,
    keypadBayW, keypadBayH, keypadBayD, keypadCenterY,
    rDial, rPipe, conduitH
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const matShell = makeMat('mat_thermo_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.04, weathering: 'subtle'
  });
  const matBackplate = makeMat('mat_thermo_backplate', 'secondary_trim', {
    color: pal.backplate, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_thermo_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
  });
  const matMetalSmooth = makeMat('mat_thermo_metal_smooth', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matButton = makeMat('mat_thermo_button', 'cloth_accent', {
    color: pal.button, roughness: 0.72, metalness: 0.02
  });
  const matLeverTip = makeMat('mat_thermo_lever_tip', 'cloth_accent', {
    color: pal.leverTip, roughness: 0.52, metalness: 0.04
  });
  const matGlass = makeMat('mat_thermo_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false
  });
  const matLed = makeMat('mat_thermo_led', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.24,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_thermo_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.lcdBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.lcdInk;
    ctx2d.globalAlpha = 0.28;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.beginPath();
    ctx2d.moveTo(16, 54);
    ctx2d.lineTo(w - 16, 54);
    ctx2d.moveTo(16, h - 52);
    ctx2d.lineTo(w - 16, h - 52);
    ctx2d.stroke();
    ctx2d.globalAlpha = 1.0;

    ctx2d.fillStyle = pal.lcdInk;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('AUTO  COOL', 22, 40, 210);

    ctx2d.textAlign = 'right';
    ctx2d.fillText('21:30', w - 22, 40, 120);

    ctx2d.font = 'bold 104px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('22.5°', 22, 162, 310);

    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('C', 332, 108, 42);

    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('SET 21.0°', w - 22, 118, 150);
    ctx2d.fillText('HUM 48%', w - 22, 156, 150);

    ctx2d.textAlign = 'left';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('FAN', 22, h - 20, 64);
    for (let i = 0; i < 4; i++) {
      ctx2d.fillStyle = i < 3 ? pal.lcdInk : '#32505A';
      ctx2d.fillRect(88 + i * 24, h - 38 + (3 - i) * 3, 16, 22 - (3 - i) * 3);
    }

    ctx2d.fillStyle = pal.lcdInk;
    ctx2d.textAlign = 'right';
    ctx2d.fillText('ECO READY', w - 22, h - 20, 170);
  }, {
    width: 512, height: 256,
    transparent: false,
    roughness: 0.18, metalness: 0.05,
    emissive: pal.lcdInk, emissiveIntensity: nightMode ? 1.05 : 0.22,
    dayEmissive: pal.lcdInk, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.lcdInk, nightEmissiveIntensity: 1.05,
    nightUseAccent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arctic_smart;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_thermo_shell) matByName.mat_thermo_shell.color.set(p.shell);
    if (matByName.mat_thermo_backplate) matByName.mat_thermo_backplate.color.set(p.backplate);
    if (matByName.mat_thermo_metal) matByName.mat_thermo_metal.color.set(p.metal);
    if (matByName.mat_thermo_metal_smooth) matByName.mat_thermo_metal_smooth.color.set(p.metal);
    if (matByName.mat_thermo_button) matByName.mat_thermo_button.color.set(p.button);
    if (matByName.mat_thermo_lever_tip) matByName.mat_thermo_lever_tip.color.set(p.leverTip);
    if (matByName.mat_thermo_led) {
      matByName.mat_thermo_led.color.set(aHex);
      setDayEmissive(matByName.mat_thermo_led, aHex, 0.24);
      setNightEmissive(matByName.mat_thermo_led, aHex, 1.55);
    }
    if (matByName.mat_thermo_lcd_decal) {
      setDayEmissive(matByName.mat_thermo_lcd_decal, p.lcdInk, 0.22);
      setNightEmissive(matByName.mat_thermo_lcd_decal, p.lcdInk, 1.05);
    }
  });

  // 1. Wall-mount backplate + rear wire terminal cover + 4 corner screw bosses
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.010, 2, smoothVal));
  const plateMesh = markNamedPart(makeMesh('wall_backplate', plateGeo, matBackplate));
  plateMesh.position.set(0, 0, L.plateD * 0.5);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const screwGeo = makeLatheProfile([
    [0, 0], [0.0065, 0], [0.0065, 0.004], [0.0045, 0.0065], [0, 0.0065]
  ], 10);
  const rearPadGeo = makeRoundedBox(0.028, 0.028, 0.006, 0.003, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`plate_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetalSmooth);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(sx * (L.plateW * 0.5 - 0.012), sy * (L.plateH * 0.5 - 0.012), L.plateD - 0.002);
      animGroup.add(screw);

      const pad = makeMesh(`rear_pad_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rearPadGeo, matButton);
      pad.position.set(sx * (L.plateW * 0.5 - 0.036), sy * (L.plateH * 0.5 - 0.034), 0.002);
      animGroup.add(pad);
    }
  }
  screwGeo.dispose();
  rearPadGeo.dispose();

  const wireBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.056, 0.010, 0.004, 1, 2.5));
  const wireBlock = makeMesh('rear_wire_terminal_block', wireBlockGeo, matButton);
  wireBlock.position.set(0, 0, 0.004);
  animGroup.add(wireBlock);
  wireBlockGeo.dispose();

  // 2. Main sculpted thermostat housing
  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.018, 2, smoothVal, 0.98));
  const housingMesh = markNamedPart(makeMesh('thermostat_housing', housingGeo, matShell));
  housingMesh.position.set(0, 0, L.bodyCenterZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  // Front accent trim bezel collar around perimeter
  const rimFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.bodyW - 0.012, L.bodyH - 0.012, 0.010, 0.010, 0.006, 0.003, { upAxis: '+z', omitBack: true }
  ));
  const rimFrame = markNamedPart(makeMesh('front_bezel_frame', rimFrameGeo, matMetalSmooth));
  rimFrame.position.set(0, 0, L.frontFaceZ + 0.001);
  animGroup.add(rimFrame);
  rimFrameGeo.dispose();

  // Top & bottom airflow vent louvers (visible in top_down & back_34)
  const ventCount = 6;
  const ventSpanW = L.bodyW * 0.62;
  const louverGeo = makeRoundedBox(0.012, 0.008, L.bodyD * 0.54, 0.002, 1, 2.4);
  for (let i = 0; i < ventCount; i++) {
    const vx = -ventSpanW * 0.5 + (ventSpanW / (ventCount - 1)) * i;
    const topFin = makeMesh(`top_vent_fin_${i + 1}`, louverGeo, matBackplate);
    topFin.position.set(vx, L.bodyH * 0.5 + 0.001, L.bodyCenterZ + 0.002);
    animGroup.add(topFin);

    const botFin = makeMesh(`bot_vent_fin_${i + 1}`, louverGeo, matBackplate);
    botFin.position.set(vx, -L.bodyH * 0.5 - 0.001, L.bodyCenterZ + 0.002);
    animGroup.add(botFin);
  }
  louverGeo.dispose();

  // Left-flank thermistor grille
  const grilleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010, 0.095, 0.028, 0.003, 1, 2.4));
  const leftGrille = makeMesh('side_sensor_grille', grilleGeo, matMetal);
  leftGrille.position.set(-L.bodyW * 0.5 - 0.002, 0.012, L.bodyCenterZ + 0.004);
  animGroup.add(leftGrille);
  grilleGeo.dispose();

  // 3. Recessed LCD display bay + backing + 512px decal + glass cover + status LED strip
  const displayBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.screenBayW, L.screenBayH, L.screenBayD, 0.011, 0.011, 0.004, { upAxis: '+z' }
  ));
  const displayBay = markNamedPart(makeMesh('display_bezel_bay', displayBayGeo, matBackplate));
  displayBay.position.set(L.screenCenterX, L.screenCenterY, L.frontFaceZ + L.screenBayD * 0.5 - 0.003);
  animGroup.add(displayBay);
  displayBayGeo.dispose();

  const innerScreenW = L.screenBayW - 0.024;
  const innerScreenH = L.screenBayH - 0.024;
  const screenBackGeo = makeRoundedBox(innerScreenW, innerScreenH, 0.006, 0.001, 1, 2.2);
  const screenBack = markNamedPart(makeMesh('display_lcd_backing', screenBackGeo, matBackplate));
  screenBack.position.set(L.screenCenterX, L.screenCenterY, L.frontFaceZ + 0.004);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('display_lcd_screen', screenBack, matScreenDecal, [innerScreenW * 0.96, innerScreenH * 0.94], {
    face: '+z',
    surfaceOffset: 0.002,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(innerScreenW + 0.004, innerScreenH + 0.004, 0.004, 0.0015, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('display_glass_lens', glassGeo, matGlass, false));
  glassMesh.position.set(L.screenCenterX, L.screenCenterY, L.frontFaceZ + L.screenBayD - 0.004);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.screenBayW * 0.64, 0.008, 0.008, 0.003, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('status_led_strip', ledStripGeo, matLed, false));
  ledStrip.position.set(L.screenCenterX, L.screenCenterY + L.screenBayH * 0.5 + 0.011, L.frontFaceZ + 0.004);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // 4. Right-column control module: Rotary Dial OR Tactile Push-Button Column
  if (hasRotaryDial) {
    const collarGeo = makeLatheProfile([
      [0, 0], [L.rDial + 0.008, 0], [L.rDial + 0.008, 0.006],
      [L.rDial + 0.004, 0.011], [0, 0.011]
    ], 24);
    const dialCollar = makeMesh('dial_base_collar', collarGeo, matBackplate);
    dialCollar.rotation.x = Math.PI * 0.5;
    dialCollar.position.set(L.ctrlCenterX, 0.008, L.frontFaceZ - 0.002);
    animGroup.add(dialCollar);
    collarGeo.dispose();

    const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [L.ctrlCenterX, 0.008, L.frontFaceZ + 0.008], {
      role: 'rotary_dial',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-150, 150] }
    }));

    const knobGeo = makeLatheProfile([
      [0, 0], [L.rDial, 0], [L.rDial, 0.022],
      [L.rDial * 0.88, 0.028], [L.rDial * 0.72, 0.026], [0, 0.025]
    ], 24);
    const knobMesh = markNamedPart(makeMesh('rotary_dial_knob', knobGeo, matMetal));
    knobMesh.rotation.x = Math.PI * 0.5;
    dialPivot.add(knobMesh);
    knobGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [L.rDial * 0.68, 0], [L.rDial * 0.66, 0.006], [0, 0.008]
    ], 20);
    const capMesh = makeMesh('rotary_dial_cap', capGeo, matButton);
    capMesh.rotation.x = Math.PI * 0.5;
    capMesh.position.set(0, 0, 0.024);
    dialPivot.add(capMesh);
    capGeo.dispose();

    const pipGeo = makeRoundedBox(0.006, 0.014, 0.006, 0.002, 1, 2.4);
    const pipMesh = makeMesh('rotary_dial_pip', pipGeo, matLed, false);
    pipMesh.position.set(0, L.rDial * 0.44, 0.030);
    dialPivot.add(pipMesh);
    pipGeo.dispose();
  } else {
    const colBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.034, 0.014, 0.006, 1, 2.6));
    const colY = [0.068, 0.016, -0.036];
    for (const [idx, by] of colY.entries()) {
      const btn = makeMesh(`tactile_col_btn_${idx + 1}`, colBtnGeo, idx === 1 ? matMetalSmooth : matButton);
      btn.position.set(L.ctrlCenterX, by, L.frontFaceZ + 0.005);
      animGroup.add(btn);
    }
    colBtnGeo.dispose();

    const upChevronGeo = makeBeveledExtrude(
      [[-0.011, -0.006], [0, 0.008], [0.011, -0.006]],
      0.005, 0.0015, { axis: 'z', cornerRadius: 0.002, bevelSegments: 1 }
    );
    const upChevron = makeMesh('btn_chevron_up', upChevronGeo, matLed, false);
    upChevron.position.set(L.ctrlCenterX, colY[0], L.frontFaceZ + 0.013);
    animGroup.add(upChevron);

    const dnChevron = makeMesh('btn_chevron_down', upChevronGeo, matLed, false);
    dnChevron.rotation.z = Math.PI;
    dnChevron.position.set(L.ctrlCenterX, colY[2], L.frontFaceZ + 0.013);
    animGroup.add(dnChevron);
    upChevronGeo.dispose();
  }

  // 5. Lower recessed programming keypad bay + hinged protective door (door_l_pivot)
  const keypadBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.keypadBayW, L.keypadBayH, L.keypadBayD, 0.008, 0.010, 0.003, { upAxis: '+z' }
  ));
  const keypadBay = markNamedPart(makeMesh('keypad_recess_bay', keypadBayGeo, matBackplate));
  keypadBay.position.set(L.screenCenterX, L.keypadCenterY, L.frontFaceZ + L.keypadBayD * 0.5 - 0.003);
  animGroup.add(keypadBay);
  keypadBayGeo.dispose();

  const progCount = 4;
  const progSpan = L.keypadBayW - 0.036;
  const progBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(progSpan / progCount - 0.008, 0.024, 0.010, 0.004, 1, 2.5));
  for (let i = 0; i < progCount; i++) {
    const bx = L.screenCenterX - progSpan * 0.5 + (progSpan / (progCount - 1)) * i;
    const pBtn = makeMesh(`keypad_btn_${i + 1}`, progBtnGeo, i === 0 ? matLeverTip : matButton);
    pBtn.position.set(bx, L.keypadCenterY, L.frontFaceZ + 0.006);
    animGroup.add(pBtn);
  }
  progBtnGeo.dispose();

  const hingeX = L.screenCenterX - L.keypadBayW * 0.5 - 0.002;
  const hingeZ = L.frontFaceZ + L.keypadBayD - 0.002;
  const hingePinGeo = makeLatheProfile([
    [0, -0.024], [0.005, -0.024], [0.005, 0.024], [0, 0.024]
  ], 10);
  const hingePin = makeMesh('keypad_hinge_pin', hingePinGeo, matMetalSmooth);
  hingePin.position.set(hingeX, L.keypadCenterY, hingeZ - 0.003);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, L.keypadCenterY, hingeZ], {
    role: 'keypad_cover_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorLPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const coverW = L.keypadBayW + 0.006;
  const coverH = L.keypadBayH + 0.004;
  const coverGeo = bakeConvexEdgeHighlight(makeRoundedBox(coverW, coverH, 0.009, 0.003, 1, 2.5));
  const coverMesh = markNamedPart(makeMesh('keypad_cover_door', coverGeo, matShell));
  coverMesh.position.set(coverW * 0.5, 0, 0.005);
  doorOffset.add(coverMesh);
  coverGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008, 0.028, 0.008, 0.002, 1, 2.4));
  const coverTab = makeMesh('keypad_cover_tab', tabGeo, matMetalSmooth);
  coverTab.position.set(coverW - 0.006, 0, 0.010);
  doorOffset.add(coverTab);
  tabGeo.dispose();

  // 6. Right-flank HVAC Mode Toggle Lever (lever_pivot)
  const leverSlotGeo = makeRecessedPanel(0.014, 0.064, 0.026, 0.005, 0.008, 0.002, { upAxis: '+x' });
  const leverSlot = makeMesh('mode_lever_slot', leverSlotGeo, matBackplate);
  leverSlot.position.set(L.bodyW * 0.5 + 0.001, -0.024, L.bodyCenterZ + 0.004);
  animGroup.add(leverSlot);
  leverSlotGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bodyW * 0.5 + 0.002, -0.024, L.bodyCenterZ + 0.004], {
    role: 'mode_toggle_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [nightMode ? -0.35 : 0.25, 0, 0] });

  const leverStemGeo = makeRoundedBox(0.018, 0.012, 0.012, 0.003, 1, 2.4);
  const leverStem = makeMesh('mode_lever_stem', leverStemGeo, matMetalSmooth);
  leverStem.position.set(0.009, 0, 0);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014, 0.026, 0.018, 0.005, 1, 2.5));
  const leverTip = markNamedPart(makeMesh('mode_lever_grip', leverTipGeo, matLeverTip));
  leverTip.position.set(0.019, 0, 0);
  leverOffset.add(leverTip);
  leverTipGeo.dispose();

  // 7. Optional top metal conduit mount (structure knob)
  if (hasConduitMount) {
    const nutGeo = makeLatheProfile([
      [0, 0], [L.rPipe + 0.009, 0], [L.rPipe + 0.009, 0.016], [L.rPipe + 0.004, 0.022], [0, 0.022]
    ], 6);
    const nutMesh = markNamedPart(makeMesh('conduit_lock_nut', nutGeo, matMetalSmooth));
    nutMesh.position.set(0, L.bodyH * 0.5 - 0.004, L.bodyCenterZ - 0.006);
    animGroup.add(nutMesh);
    nutGeo.dispose();

    const pipeGeo = makeLatheProfile([
      [0, 0], [L.rPipe, 0], [L.rPipe, L.conduitH], [0, L.conduitH]
    ], 14);
    const pipeMesh = markNamedPart(makeMesh('conduit_riser_pipe', pipeGeo, matMetal));
    pipeMesh.position.set(0, L.bodyH * 0.5 + 0.010, L.bodyCenterZ - 0.006);
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.018, 0.036, 0.004, 1, 2.5));
    const clampMesh = makeMesh('conduit_wall_clamp', clampGeo, matBackplate);
    clampMesh.position.set(0, L.bodyH * 0.5 + L.conduitH * 0.62, L.bodyCenterZ - 0.014);
    animGroup.add(clampMesh);
    clampGeo.dispose();
  }

  // 8. Standard sockets & analytical collider
  addSocket('top_stack', animGroup, [0, L.bodyH * 0.5 + (hasConduitMount ? L.conduitH + 0.010 : 0.002), L.bodyCenterZ - 0.006], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.screenCenterX, L.screenCenterY + L.screenBayH * 0.5 + 0.011, L.frontFaceZ + 0.010], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_thermostat_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}