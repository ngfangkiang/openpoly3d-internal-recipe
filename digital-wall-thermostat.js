// Asset: digital_wall_thermostat | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Wall-mounted digital HVAC thermostat with backlit LCD, tactile controls, hinged programmer cover & side mode lever
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back

export const meta = {
  id: 'digital_wall_thermostat',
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
  affordances: ['placeable_wall', 'openable_panel', 'toggle_switch', 'customizable_colorway'],
  sceneTags: ['thermostat', 'hvac', 'wall', 'digital', 'smart_home', 'retro_tech', 'electronics', 'panel'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall-contact anchor plane for flush vertical wall mounting',
    interior_socket: 'Inside lower recessed programmer bay behind the hinged cover door',
    top_stack: 'Top center rim of thermostat housing for status indicators or small wall sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_white',
      options: ['nordic_white', 'slate_pro', 'retro_beige']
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
    hasWallTrimPlate: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic Smart Thermostat',
      values: { colorway: 'nordic_white', accentColor: '', bodyWidth: 0.36, hasWallTrimPlate: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Unit',
      values: { colorway: 'slate_pro', accentColor: '', bodyWidth: 0.28, hasWallTrimPlate: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Retro HVAC Controller',
      values: { colorway: 'retro_beige', accentColor: '', bodyWidth: 0.46, hasWallTrimPlate: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Backlit Night Display',
      values: { colorway: 'slate_pro', accentColor: '#00E5FF', bodyWidth: 0.38, hasWallTrimPlate: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Flush Amber Commercial Unit',
      values: { colorway: 'retro_beige', accentColor: '#FF9E2C', bodyWidth: 0.42, hasWallTrimPlate: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wall_light_switch_panel',
    'breaker_fuse_box',
    'wall_intercom_unit',
    'digital_alarm_clock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_white', 'slate_pro', 'retro_beige'], 'nordic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.28, 0.46, 0.36);
  const hasWallTrimPlate = options.hasWallTrimPlate !== undefined ? Boolean(options.hasWallTrimPlate) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasWallTrimPlate, openAmount, nightMode, scale: scaleVal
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
    nordic_white: {
      body: '#EEF2F5',
      trim: '#3C4654',
      plate: '#DCE2E8',
      metal: '#B8C4D0',
      darkMetal: '#3A414A',
      led: '#00E5FF',
      lcdBg: '#122938',
      lcdFg: '#6BF0FF',
      btnWarm: '#E86A50',
      btnCool: '#2F8BE6'
    },
    slate_pro: {
      body: '#3C444F',
      trim: '#232830',
      plate: '#2E343E',
      metal: '#A6B2C0',
      darkMetal: '#1F242B',
      led: '#00E5FF',
      lcdBg: '#0E1F2A',
      lcdFg: '#4DF2FF',
      btnWarm: '#F0714F',
      btnCool: '#33A1FD'
    },
    retro_beige: {
      body: '#E4D8C1',
      trim: '#5A4F42',
      plate: '#D2C4A8',
      metal: '#D4A24C',
      darkMetal: '#484038',
      led: '#FF9E2C',
      lcdBg: '#233228',
      lcdFg: '#9CE8A6',
      btnWarm: '#D95D39',
      btnCool: '#3E7CB1'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_white;
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.25 * S;
  const bodyD = 0.064 * S;
  const plateW = bodyW + 0.076 * S;
  const plateH = bodyH + 0.058 * S;
  const plateD = hasWallTrimPlate ? 0.014 * S : 0.0;
  const subBaseW = bodyW * 0.86;
  const subBaseH = bodyH * 0.84;
  const subBaseD = 0.016 * S;
  const chassisBackZ = plateD + subBaseD * 0.65;
  const bodyZ = chassisBackZ + bodyD * 0.5;
  const bodyFrontZ = chassisBackZ + bodyD;

  const lcdBezelW = bodyW * 0.60;
  const lcdBezelH = bodyH * 0.44;
  const lcdBezelD = 0.016 * S;
  const lcdRecessD = 0.010 * S;
  const lcdCenterX = -bodyW * 0.135;
  const lcdCenterY = bodyH * 0.165;
  const lcdScreenW = lcdBezelW - 0.028 * S;
  const lcdScreenH = lcdBezelH - 0.026 * S;

  const ctrlX = bodyW * 0.315;
  const ctrlW = bodyW * 0.22;
  const ctrlH = lcdBezelH;

  const bayW = bodyW * 0.84;
  const bayH = bodyH * 0.28;
  const bayD = 0.016 * S;
  const bayRecessD = 0.010 * S;
  const bayCenterY = -bodyH * 0.265;
  const bayFrontZ = bodyFrontZ + bayD - 0.006 * S;

  const doorW = bayW + 0.008 * S;
  const doorH = bayH + 0.006 * S;
  const doorThick = 0.010 * S;
  const doorHingeX = -doorW * 0.5;
  const doorHingeZ = bayFrontZ + 0.002 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, plateW, plateH, plateD,
    subBaseW, subBaseH, subBaseD, chassisBackZ, bodyZ, bodyFrontZ,
    lcdBezelW, lcdBezelH, lcdBezelD, lcdRecessD, lcdCenterX, lcdCenterY, lcdScreenW, lcdScreenH,
    ctrlX, ctrlW, ctrlH,
    bayW, bayH, bayD, bayRecessD, bayCenterY, bayFrontZ,
    doorW, doorH, doorThick, doorHingeX, doorHingeZ
  });

  const matBody = makeMat('mat_thermostat_body', 'primary_surface', {
    color: pal.body, roughness: 0.48, metalness: 0.04, microKind: 'panel_lines', normalScale: 0.12
  });
  const matTrim = makeMat('mat_thermostat_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.06
  });
  const matPlate = makeMat('mat_thermostat_plate', 'secondary_trim', {
    color: pal.plate, roughness: 0.82, metalness: 0.02
  });
  const matMetal = makeMat('mat_thermostat_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_thermostat_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBtnWarm = makeMat('mat_thermostat_btn_warm', 'secondary_trim', {
    color: pal.btnWarm, roughness: 0.42, metalness: 0.05
  });
  const matBtnCool = makeMat('mat_thermostat_btn_cool', 'secondary_trim', {
    color: pal.btnCool, roughness: 0.42, metalness: 0.05
  });
  const matGlass = makeMat('mat_thermostat_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_thermostat_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matLcdDecal = makeCanvasDecal('mat_thermostat_lcd', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.lcdBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = 'rgba(255,255,255,0.08)';
    ctx2d.fillRect(18, 18, w - 36, 40);

    ctx2d.fillStyle = pal.lcdFg;
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AUTO  COOL', 28, 38, 220);

    ctx2d.textAlign = 'right';
    ctx2d.fillText('TUE 09:42', w - 28, 38, 180);

    ctx2d.font = 'bold 112px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('72°', 28, 134, 240);

    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('F', 242, 104, 44);

    ctx2d.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(310, 74);
    ctx2d.lineTo(310, 186);
    ctx2d.stroke();

    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SET 70°', 328, 98, 155);
    ctx2d.fillText('RH  45%', 328, 136, 155);
    ctx2d.fillText('FAN AUTO', 328, 174, 155);

    for (let i = 0; i < 12; i++) {
      ctx2d.fillStyle = i < 8 ? pal.lcdFg : 'rgba(255,255,255,0.18)';
      ctx2d.fillRect(28 + i * 38, h - 42, 28, 16);
    }
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.22,
    metalness: 0.05,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 0.85 : 0.14,
    dayEmissive: pal.lcdFg,
    dayEmissiveIntensity: 0.14,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matRearSpecDecal = makeCanvasDecal('mat_thermostat_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B5';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HVAC 24VAC  MODEL RT-40', w * 0.5, 36, w - 28);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('R   C   Y   W   G   OB', w * 0.5, 76, w - 28);
    ctx2d.fillStyle = '#9AA6B5';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('CLASS 2 LOW VOLTAGE ONLY', w * 0.5, 106, w - 28);
  }, {
    width: 256,
    height: 128,
    transparent: false,
    roughness: 0.62,
    metalness: 0.08
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_white;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_thermostat_body) matByName.mat_thermostat_body.color.set(p.body);
    if (matByName.mat_thermostat_trim) matByName.mat_thermostat_trim.color.set(p.trim);
    if (matByName.mat_thermostat_plate) matByName.mat_thermostat_plate.color.set(p.plate);
    if (matByName.mat_thermostat_metal) matByName.mat_thermostat_metal.color.set(p.metal);
    if (matByName.mat_thermostat_dark_metal) matByName.mat_thermostat_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_thermostat_btn_warm) matByName.mat_thermostat_btn_warm.color.set(p.btnWarm);
    if (matByName.mat_thermostat_btn_cool) matByName.mat_thermostat_btn_cool.color.set(p.btnCool);
    if (matByName.mat_thermostat_led) {
      matByName.mat_thermostat_led.color.set(lHex);
      setDayEmissive(matByName.mat_thermostat_led, lHex, 0.24);
      setNightEmissive(matByName.mat_thermostat_led, lHex, 1.45);
    }
    if (matByName.mat_thermostat_lcd) {
      setDayEmissive(matByName.mat_thermostat_lcd, p.lcdFg, 0.14);
      setNightEmissive(matByName.mat_thermostat_lcd, lHex, 0.85);
    }
  });

  if (hasWallTrimPlate) {
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.008 * S, 2, 2.5));
    const plateMesh = markNamedPart(makeMesh('wall_trim_plate', plateGeo, matPlate));
    plateMesh.position.set(0, 0, L.plateD * 0.5);
    animGroup.add(plateMesh);
    plateGeo.dispose();

    const rScrew = 0.0075 * S;
    const screwGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rScrew, 0],
      [rScrew, 0.004 * S],
      [rScrew * 0.68, 0.007 * S],
      [0, 0.0075 * S]
    ], 10));
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const screw = makeMesh(`wall_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
        screw.rotation.x = Math.PI * 0.5;
        screw.position.set(
          sx * (L.plateW * 0.5 - 0.020 * S),
          sy * (L.plateH * 0.5 - 0.018 * S),
          L.plateD - 0.002 * S
        );
        animGroup.add(screw);
      }
    }
    screwGeo.dispose();

    const rConduit = 0.015 * S;
    const conduitGeo = makeLatheProfile([
      [0, 0],
      [rConduit * 0.82, 0],
      [rConduit * 0.82, 0.036 * S],
      [rConduit * 1.18, 0.038 * S],
      [rConduit * 1.18, 0.052 * S],
      [rConduit * 0.96, 0.056 * S],
      [0, 0.056 * S]
    ], 12);
    const conduitMesh = markNamedPart(makeMesh('bottom_conduit_port', conduitGeo, matDarkMetal));
    conduitMesh.position.set(0, -L.plateH * 0.5 - 0.034 * S, L.plateD + 0.014 * S);
    animGroup.add(conduitMesh);
    conduitGeo.dispose();
  }

  const subBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.subBaseW, L.subBaseH, L.subBaseD, 0.008 * S, 1, 2.6));
  const subBaseMesh = markNamedPart(makeMesh('rear_sub_chassis', subBaseGeo, matTrim));
  subBaseMesh.position.set(0, 0, L.plateD + L.subBaseD * 0.5);
  animGroup.add(subBaseMesh);
  subBaseGeo.dispose();

  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.016 * S, 2, smooth));
  const bodyMesh = markNamedPart(makeMesh('thermostat_housing', bodyGeo, matBody));
  bodyMesh.position.set(0, 0, L.bodyZ);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  mountSurfaceDecal('thermostat_rear_spec_decal', subBaseMesh, matRearSpecDecal, [L.subBaseW * 0.54, L.subBaseH * 0.34], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const lcdBezelGeo = makeRecessedPanel(L.lcdBezelW, L.lcdBezelH, L.lcdBezelD, 0.014 * S, L.lcdRecessD, 0.005 * S, { face: '+z' });
  const lcdBezel = markNamedPart(makeMesh('lcd_display_bezel', lcdBezelGeo, matTrim));
  lcdBezel.position.set(L.lcdCenterX, L.lcdCenterY, L.bodyFrontZ + L.lcdBezelD * 0.5 - 0.006 * S);
  animGroup.add(lcdBezel);
  lcdBezelGeo.dispose();

  const lcdBackGeo = makeRoundedBox(L.lcdScreenW, L.lcdScreenH, 0.004 * S, 0.002 * S, 1, 2.8);
  const lcdBack = markNamedPart(makeMesh('lcd_screen_backplate', lcdBackGeo, matDarkMetal));
  const lcdRecessFloorZ = L.bodyFrontZ + L.lcdBezelD - 0.006 * S - L.lcdRecessD;
  lcdBack.position.set(L.lcdCenterX, L.lcdCenterY, lcdRecessFloorZ + 0.002 * S);
  animGroup.add(lcdBack);
  lcdBackGeo.dispose();

  mountSurfaceDecal('thermostat_lcd_decal', lcdBack, matLcdDecal, [L.lcdScreenW * 0.96, L.lcdScreenH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0018 * S,
    parent: animGroup
  });

  const lcdGlassGeo = makeRoundedBox(L.lcdScreenW * 0.99, L.lcdScreenH * 0.98, 0.003 * S, 0.0015 * S, 1, 2.8);
  const lcdGlass = markNamedPart(makeMesh('lcd_protective_glass', lcdGlassGeo, matGlass, false));
  lcdGlass.position.set(L.lcdCenterX, L.lcdCenterY, L.bodyFrontZ + L.lcdBezelD - 0.008 * S);
  animGroup.add(lcdGlass);
  lcdGlassGeo.dispose();

  const statusBarGeo = makeRoundedBox(L.lcdBezelW * 0.52, 0.0065 * S, 0.006 * S, 0.0025 * S, 1, 2.4);
  const statusBar = markNamedPart(makeMesh('status_led_bar', statusBarGeo, matLed, false));
  statusBar.position.set(L.lcdCenterX, L.lcdCenterY + L.lcdBezelH * 0.5 + 0.011 * S, L.bodyFrontZ + 0.001 * S);
  animGroup.add(statusBar);
  statusBarGeo.dispose();

  const ctrlPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW, L.ctrlH, 0.010 * S, 0.008 * S, 1, 2.5));
  const ctrlPad = markNamedPart(makeMesh('control_button_pad', ctrlPadGeo, matPlate));
  ctrlPad.position.set(L.ctrlX, L.lcdCenterY, L.bodyFrontZ + 0.002 * S);
  animGroup.add(ctrlPad);
  ctrlPadGeo.dispose();

  const btnMainGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW * 0.68, L.ctrlH * 0.24, 0.012 * S, 0.005 * S, 1, 2.4));
  const btnUp = markNamedPart(makeMesh('btn_temp_up', btnMainGeo, matBtnWarm));
  btnUp.position.set(L.ctrlX, L.lcdCenterY + L.ctrlH * 0.27, L.bodyFrontZ + 0.008 * S);
  animGroup.add(btnUp);

  const btnDown = markNamedPart(makeMesh('btn_temp_down', btnMainGeo, matBtnCool));
  btnDown.position.set(L.ctrlX, L.lcdCenterY - L.ctrlH * 0.02, L.bodyFrontZ + 0.008 * S);
  animGroup.add(btnDown);
  btnMainGeo.dispose();

  const btnSubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW * 0.30, L.ctrlH * 0.18, 0.010 * S, 0.004 * S, 1, 2.4));
  const btnMode = makeMesh('btn_mode_select', btnSubGeo, matMetal);
  btnMode.position.set(L.ctrlX - L.ctrlW * 0.19, L.lcdCenterY - L.ctrlH * 0.30, L.bodyFrontZ + 0.007 * S);
  animGroup.add(btnMode);

  const btnFan = makeMesh('btn_fan_select', btnSubGeo, matMetal);
  btnFan.position.set(L.ctrlX + L.ctrlW * 0.19, L.lcdCenterY - L.ctrlH * 0.30, L.bodyFrontZ + 0.007 * S);
  animGroup.add(btnFan);
  btnSubGeo.dispose();

  const rLedPip = 0.006 * S;
  const ledPipGeo = new THREE.SphereGeometry(rLedPip, 10, 8);
  const ledPip = makeMesh('status_power_led', ledPipGeo, matLed, false);
  ledPip.position.set(L.ctrlX, L.lcdCenterY + L.ctrlH * 0.5 + 0.011 * S, L.bodyFrontZ + 0.001 * S);
  animGroup.add(ledPip);
  ledPipGeo.dispose();

  const progBayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.011 * S, L.bayRecessD, 0.004 * S, { face: '+z' });
  const progBay = markNamedPart(makeMesh('programmer_recess_bay', progBayGeo, matTrim));
  progBay.position.set(0, L.bayCenterY, L.bodyFrontZ + L.bayD * 0.5 - 0.006 * S);
  animGroup.add(progBay);
  progBayGeo.dispose();

  const bayFloorZ = L.bayFrontZ - L.bayRecessD;
  const microKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.14, L.bayH * 0.36, 0.008 * S, 0.003 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const kx = -L.bayW * 0.30 + i * (L.bayW * 0.175);
    const key = makeMesh(`programmer_key_${i + 1}`, microKeyGeo, matMetal);
    key.position.set(kx, L.bayCenterY, bayFloorZ + 0.003 * S);
    animGroup.add(key);
  }
  microKeyGeo.dispose();

  const rReset = 0.008 * S;
  const resetCollarGeo = makeLatheProfile([
    [0, 0],
    [rReset, 0],
    [rReset, 0.005 * S],
    [rReset * 0.45, 0.005 * S],
    [0, 0.002 * S]
  ], 10);
  const resetCollar = makeMesh('programmer_reset_port', resetCollarGeo, matDarkMetal);
  resetCollar.rotation.x = Math.PI * 0.5;
  resetCollar.position.set(L.bayW * 0.36, L.bayCenterY, bayFloorZ + 0.001 * S);
  animGroup.add(resetCollar);
  resetCollarGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.bayCenterY, L.doorHingeZ], {
    role: 'panel_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.005 * S, 2, smooth));
  const doorMesh = markNamedPart(makeMesh('programmer_cover_door', doorGeo, matBody));
  doorMesh.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const doorTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW * 0.86, 0.007 * S, 0.005 * S, 0.002 * S, 1, 2.5));
  const doorTrim = makeMesh('door_accent_strip', doorTrimGeo, matMetal);
  doorTrim.position.set(L.doorW * 0.5, 0, L.doorThick + 0.001 * S);
  doorOffset.add(doorTrim);
  doorTrimGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.doorH * 0.56, 0.008 * S, 0.003 * S, 1, 2.4));
  const pullTab = makeMesh('door_finger_pull', pullGeo, matTrim);
  pullTab.position.set(L.doorW - 0.012 * S, 0, L.doorThick + 0.002 * S);
  doorOffset.add(pullTab);
  pullGeo.dispose();

  const knuckleGeo = makeRoundedBox(0.012 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (const [kIdx, ky] of [[1, L.doorH * 0.28], [2, -L.doorH * 0.28]]) {
    const knuckle = makeMesh(`door_hinge_knuckle_${kIdx}`, knuckleGeo, matMetal);
    knuckle.position.set(0.002 * S, ky, 0.002 * S);
    doorOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  const switchBayGeo = makeRecessedPanel(0.012 * S, 0.068 * S, 0.028 * S, 0.006 * S, 0.006 * S, 0.003 * S, { upAxis: '+x' });
  const switchBay = markNamedPart(makeMesh('side_mode_switch_housing', switchBayGeo, matTrim));
  switchBay.position.set(L.bodyW * 0.5 + 0.001 * S, L.lcdCenterY, L.bodyZ + 0.004 * S);
  animGroup.add(switchBay);
  switchBayGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bodyW * 0.5 + 0.003 * S, L.lcdCenterY, L.bodyZ + 0.004 * S], {
    role: 'mode_toggle_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] }
  }));

  const leverCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  const leverCollar = makeMesh('mode_lever_collar', leverCollarGeo, matMetal);
  leverCollar.position.set(0.005 * S, 0, 0);
  leverPivot.add(leverCollar);
  leverCollarGeo.dispose();

  const leverBatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.4));
  const leverBat = markNamedPart(makeMesh('mode_toggle_lever', leverBatGeo, matBtnWarm));
  leverBat.position.set(0.016 * S, 0.004 * S, 0);
  leverPivot.add(leverBat);
  leverBatGeo.dispose();

  const sensorBayGeo = makeRecessedPanel(0.012 * S, 0.088 * S, 0.032 * S, 0.006 * S, 0.007 * S, 0.003 * S, { upAxis: '-x' });
  const sensorBay = markNamedPart(makeMesh('left_thermal_sensor_bay', sensorBayGeo, matTrim));
  sensorBay.position.set(-L.bodyW * 0.5 - 0.001 * S, L.lcdCenterY, L.bodyZ + 0.002 * S);
  animGroup.add(sensorBay);
  sensorBayGeo.dispose();

  const sideSlatGeo = makeRoundedBox(0.008 * S, 0.005 * S, 0.022 * S, 0.0015 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const sy = L.lcdCenterY - 0.024 * S + i * 0.016 * S;
    const slat = makeMesh(`sensor_grille_slat_${i + 1}`, sideSlatGeo, matDarkMetal);
    slat.position.set(-L.bodyW * 0.5 - 0.001 * S, sy, L.bodyZ + 0.002 * S);
    animGroup.add(slat);
  }
  sideSlatGeo.dispose();

  const ventFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.012 * S, L.bodyD * 0.58, 0.0025 * S, 1, 2.5));
  const ventCount = 6;
  const ventSpan = L.bodyW * 0.66;
  for (let i = 0; i < ventCount; i++) {
    const vx = -ventSpan * 0.5 + (i / (ventCount - 1)) * ventSpan;
    const topFin = makeMesh(`top_vent_fin_${i + 1}`, ventFinGeo, matDarkMetal);
    topFin.position.set(vx, L.bodyH * 0.5 - 0.002 * S, L.bodyZ);
    animGroup.add(topFin);

    const botFin = makeMesh(`bot_vent_fin_${i + 1}`, ventFinGeo, matDarkMetal);
    botFin.position.set(vx, -L.bodyH * 0.5 + 0.002 * S, L.bodyZ);
    animGroup.add(botFin);
  }
  ventFinGeo.dispose();

  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.bayCenterY, bayFloorZ + 0.005 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bodyH * 0.5, L.bodyZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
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