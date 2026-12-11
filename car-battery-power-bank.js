// Asset: car_battery_power_bank | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Rugged 12V jump-starter power bank with recessed LCD console, hinged terminal bay lid,
// brass polarity posts, emergency LED worklight, rear cooling grille, and optional holstered jumper cables.

export const meta = {
  id: 'car_battery_power_bank',
  name: 'Car Battery Power Bank',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'power_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'battery', 'power_bank', 'jump_starter', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top terminal bay for attaching jumper adapters or status VFX',
    top_stack: 'Top center of closed lid for stacking flashlights, toolkits, or small camp gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_amber',
      options: ['hazard_amber', 'tactical_olive', 'rescue_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.38,
      max: 0.56,
      step: 0.02
    },
    hasJumperCables: {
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
      label: 'Hazard Amber Jump Pack',
      values: { colorway: 'hazard_amber', accentColor: '', unitWidth: 0.46, hasJumperCables: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Pack',
      values: { colorway: 'tactical_olive', accentColor: '', unitWidth: 0.38, hasJumperCables: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Rescue Station',
      values: { colorway: 'rescue_red', accentColor: '', unitWidth: 0.56, hasJumperCables: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Emergency Boost',
      values: { colorway: 'hazard_amber', accentColor: '#00E5FF', unitWidth: 0.48, hasJumperCables: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Basecamp Power Box',
      values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', unitWidth: 0.52, hasJumperCables: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'folding_solar_panel',
    'camp_led_lantern',
    'portable_tire_inflator',
    'rugged_tool_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_amber', 'tactical_olive', 'rescue_red'], 'hazard_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitWidth = clamp(options.unitWidth, 0.38, 0.56, 0.46);
  const hasJumperCables = options.hasJumperCables !== undefined ? Boolean(options.hasJumperCables) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, unitWidth, hasJumperCables, openAmount, nightMode, scale: scaleVal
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
    hazard_amber:   { body: '#E09B2D', trim: '#2E333B', metal: '#A8B4C2', copper: '#D49A42', led: '#00E5FF' },
    tactical_olive: { body: '#4D6144', trim: '#282D32', metal: '#8E99A8', copper: '#C99346', led: '#39E58C' },
    rescue_red:     { body: '#C93B4B', trim: '#2A2F37', metal: '#B8C4D0', copper: '#D9A24C', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_amber;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.024 * S;
  const bodyW = unitWidth * S;
  const lowerH = 0.24 * S;
  const bayH = 0.072 * S;
  const bodyD = 0.28 * S;
  const bayW = bodyW - 0.028 * S;
  const bayD = bodyD - 0.026 * S;
  const bodyTopY = footH + lowerH + bayH - 0.006 * S;
  const lidH = 0.044 * S;
  const lidHingeY = bodyTopY;
  const lidHingeZ = -bayD * 0.5;
  const bumperW = 0.036 * S;
  const rPost = 0.015 * S;
  const rCable = 0.009 * S;
  const rLamp = 0.022 * S;

  const L = strictLayout({
    S, footH, bodyW, lowerH, bayH, bodyD, bayW, bayD, bodyTopY,
    lidH, lidHingeY, lidHingeZ, bumperW, rPost, rCable, rLamp,
    hasJumperCables: hasJumperCables ? 1 : 0
  });

  const matBody = makeMat('mat_powerbank_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.46,
    metalness: 0.06,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_powerbank_rubber', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matPosRed = makeMat('mat_powerbank_pos_red', 'secondary_trim', {
    color: '#D63638',
    roughness: 0.48,
    metalness: 0.04
  });
  const matMetal = makeMat('mat_powerbank_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matCopper = makeMat('mat_powerbank_copper', 'metal_hardware', {
    color: pal.copper,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_powerbank_glass', 'glass_clear', {
    color: '#A8DCFA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.30,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_powerbank_led', 'emissive_core', {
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
  const matWorklight = makeMat('mat_powerbank_worklight', 'emissive_core', {
    color: '#FFF6E5',
    roughness: 0.12,
    metalness: 0.08,
    emissive: '#FFF2D6',
    emissiveIntensity: nightMode ? 1.55 : 0.14,
    dayEmissive: '#FFF2D6',
    dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFF2D6',
    nightEmissiveIntensity: 1.55
  });

  const matLcdDecal = makeCanvasDecal('mat_powerbank_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1721';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A52';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 64px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('12.8V', 28, 92, 230);

    ctx2d.fillStyle = '#39E58C';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('98% CHG', 28, 146, 220);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('1200A JUMP READY', 28, 212, w - 56);

    ctx2d.strokeStyle = '#39E58C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(306, 36, 166, 98);
    ctx2d.fillStyle = '#39E58C';
    ctx2d.fillRect(472, 64, 14, 42);
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(318 + i * 38, 48, 28, 74);
    }
  }, {
    width: 512,
    height: 256,
    roughness: 0.22,
    metalness: 0.08,
    transparent: false,
    dayEmissive: '#3BD6FF',
    dayEmissiveIntensity: 0.20,
    nightEmissive: '#4CE0FF',
    nightEmissiveIntensity: 1.15
  });

  const matSpecDecal = makeCanvasDecal('mat_powerbank_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E09B2D';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E09B2D';
    ctx2d.fillRect(14, 14, w - 28, 28);
    ctx2d.fillStyle = '#181C22';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('12V LiFePO4 POWER STATION', w * 0.5, 34, w - 36);
    ctx2d.fillStyle = '#D6DEE8';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('PEAK: 1200A | CAP: 24000mAh', w * 0.5, 72, w - 36);
    ctx2d.fillText('VERIFY POLARITY BEFORE BOOST', w * 0.5, 102, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.14 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_powerbank_body) matByName.mat_powerbank_body.color.set(p.body);
    if (matByName.mat_powerbank_rubber) matByName.mat_powerbank_rubber.color.set(p.trim);
    if (matByName.mat_powerbank_metal) matByName.mat_powerbank_metal.color.set(p.metal);
    if (matByName.mat_powerbank_copper) matByName.mat_powerbank_copper.color.set(p.copper);
    if (matByName.mat_powerbank_led) {
      matByName.mat_powerbank_led.color.set(gHex);
      setDayEmissive(matByName.mat_powerbank_led, gHex, 0.24);
      setNightEmissive(matByName.mat_powerbank_led, gHex, 1.45);
    }
    if (matByName.mat_powerbank_worklight) {
      setDayEmissive(matByName.mat_powerbank_worklight, '#FFF2D6', 0.14);
      setNightEmissive(matByName.mat_powerbank_worklight, '#FFF2D6', 1.55);
    }
    if (matByName.mat_powerbank_lcd_decal) {
      setDayEmissive(matByName.mat_powerbank_lcd_decal, '#3BD6FF', 0.20);
      setNightEmissive(matByName.mat_powerbank_lcd_decal, '#4CE0FF', 1.15);
    }
  });

  // 1. Primary Chassis + Rubber Feet + Upper Hollow Terminal Bay
  const lowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.lowerH, L.bodyD, 0.026 * S, {
    segments: 2, smoothness: 2.35, taper: 0.97
  }));
  const lowerMesh = markNamedPart(makeMesh('powerbank_chassis', lowerGeo, matBody));
  lowerMesh.position.set(0, L.footH + L.lowerH * 0.5, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.026 * S, L.bayH * 0.72, 0.010 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('terminal_bay', bayGeo, matRubber));
  bayMesh.position.set(0, L.bodyTopY - L.bayH * 0.5, 0);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const footGeo = makeRoundedBox(0.072 * S, L.footH + 0.008 * S, 0.068 * S, 0.010 * S, 1, 2.6);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bumperW, L.lowerH + 0.016 * S, L.bodyD + 0.018 * S, 0.014 * S, {
    segments: 2, smoothness: 2.4
  }));
  const boltGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.010 * S, 6);

  for (const sx of [-1, 1]) {
    const bumper = markNamedPart(makeMesh(`side_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber));
    bumper.position.set(sx * (L.bodyW * 0.5 - L.bumperW * 0.28), L.footH + L.lowerH * 0.5, 0);
    animGroup.add(bumper);

    // Side recessed steel carry bail
    const bailX = sx * (L.bodyW * 0.5 + 0.024 * S);
    const bailY = L.footH + L.lowerH * 0.66;
    const bailTopF = makeStrutBetween(`side_bail_f_${sx > 0 ? 'l' : 'r'}`, [sx * (L.bodyW * 0.5 - 0.006 * S), bailY, 0.062 * S], [bailX, bailY, 0.056 * S], 0.007 * S, matMetal, { embed: 0.006 * S, parent: animGroup });
    const bailTopB = makeStrutBetween(`side_bail_b_${sx > 0 ? 'l' : 'r'}`, [sx * (L.bodyW * 0.5 - 0.006 * S), bailY, -0.062 * S], [bailX, bailY, -0.056 * S], 0.007 * S, matMetal, { embed: 0.006 * S, parent: animGroup });
    const bailGrip = makeStrutBetween(`side_bail_bar_${sx > 0 ? 'l' : 'r'}`, [bailX, bailY, -0.058 * S], [bailX, bailY, 0.058 * S], 0.010 * S, matRubber, { embed: 0.006 * S, parent: animGroup });
    void bailTopF; void bailTopB; void bailGrip;

    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.052 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.bodyD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const bolt = makeMesh(`bumper_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * (L.bodyW * 0.5 - 0.010 * S), L.footH + L.lowerH * 0.80, sz * (L.bodyD * 0.5 + 0.008 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();
  boltGeo.dispose();

  // 2. Front Instrument Console (+Z): Recessed Panel, LCD Screen, Glass Lens, Worklight, Ports & Power Switch
  const panelW = L.bodyW - L.bumperW * 2.15;
  const panelH = L.lowerH * 0.78;
  const panelD = 0.024 * S;
  const panelZ = L.bodyD * 0.5 + 0.004 * S;
  const panelY = L.footH + L.lowerH * 0.52;

  const frontPanelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.016 * S, 0.012 * S, 0.006 * S, { face: '+z' });
  const frontPanel = markNamedPart(makeMesh('front_console_bezel', frontPanelGeo, matRubber));
  frontPanel.position.set(0, panelY, panelZ);
  animGroup.add(frontPanel);
  frontPanelGeo.dispose();

  const lcdW = panelW * 0.56;
  const lcdH = panelH * 0.44;
  const lcdX = -panelW * 0.14;
  const lcdY = panelY + panelH * 0.14;
  const lcdBackGeo = makeRoundedBox(lcdW, lcdH, 0.008 * S, 0.003 * S, 1, 2.4);
  const lcdBack = makeMesh('lcd_screen_backing', lcdBackGeo, matRubber);
  lcdBack.position.set(lcdX, lcdY, panelZ + 0.003 * S);
  animGroup.add(lcdBack);
  lcdBackGeo.dispose();

  mountSurfaceDecal('lcd_status_display', lcdBack, matLcdDecal, [lcdW * 0.94, lcdH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const lcdGlassGeo = makeRoundedBox(lcdW * 0.98, lcdH * 0.94, 0.004 * S, 0.002 * S, 1, 2.2);
  const lcdGlass = makeMesh('lcd_glass_lens', lcdGlassGeo, matGlass, false);
  lcdGlass.position.set(lcdX, lcdY, panelZ + 0.010 * S);
  animGroup.add(lcdGlass);
  lcdGlassGeo.dispose();

  // Asymmetric Emergency LED Worklight on Upper-Right (+X viewer left) of Front Console
  const lampX = panelW * 0.30;
  const lampY = panelY + panelH * 0.15;
  const lampBezelGeo = makeLatheProfile([
    [0, 0], [L.rLamp * 1.18, 0], [L.rLamp * 1.18, 0.014 * S],
    [L.rLamp * 0.92, 0.014 * S], [L.rLamp * 0.85, 0.004 * S], [0, 0.004 * S]
  ], 16);
  const lampBezel = markNamedPart(makeMesh('worklight_bezel', lampBezelGeo, matMetal));
  lampBezel.rotation.x = Math.PI * 0.5;
  lampBezel.position.set(lampX, lampY, panelZ + 0.001 * S);
  animGroup.add(lampBezel);
  lampBezelGeo.dispose();

  const lampCoreGeo = new THREE.CylinderGeometry(L.rLamp * 0.84, L.rLamp * 0.84, 0.008 * S, 14);
  const lampCore = makeMesh('worklight_led_core', lampCoreGeo, matWorklight, false);
  lampCore.rotation.x = Math.PI * 0.5;
  lampCore.position.set(lampX, lampY, panelZ + 0.008 * S);
  animGroup.add(lampCore);
  lampCoreGeo.dispose();

  // Power Button with Glowing LED Ring
  const btnX = -panelW * 0.31;
  const btnY = panelY - panelH * 0.23;
  const btnRing = makeMesh('power_led_ring', new THREE.TorusGeometry(0.017 * S, 0.0045 * S, 8, 16), matLed, false);
  btnRing.position.set(btnX, btnY, panelZ + 0.008 * S);
  animGroup.add(btnRing);

  const btnCapGeo = new THREE.CylinderGeometry(0.013 * S, 0.014 * S, 0.010 * S, 12);
  const btnCap = markNamedPart(makeMesh('power_button', btnCapGeo, matMetal));
  btnCap.rotation.x = Math.PI * 0.5;
  btnCap.position.set(btnX, btnY, panelZ + 0.008 * S);
  animGroup.add(btnCap);
  btnCapGeo.dispose();

  // DC 12V Socket + Dual USB Output Ports
  const dcX = panelW * 0.02;
  const dcSocketGeo = makeLatheProfile([
    [0, 0], [0.019 * S, 0], [0.019 * S, 0.012 * S],
    [0.013 * S, 0.012 * S], [0.013 * S, 0.004 * S], [0, 0.004 * S]
  ], 14);
  const dcSocket = markNamedPart(makeMesh('dc_12v_socket', dcSocketGeo, matMetal));
  dcSocket.rotation.x = Math.PI * 0.5;
  dcSocket.position.set(dcX, btnY, panelZ + 0.001 * S);
  animGroup.add(dcSocket);
  dcSocketGeo.dispose();

  const usbFrameGeo = makeRoundedBox(0.028 * S, 0.014 * S, 0.009 * S, 0.002 * S, 1, 2.2);
  for (const [uIdx, uy] of [[1, btnY + 0.012 * S], [2, btnY - 0.012 * S]]) {
    const usbPort = makeMesh(`usb_port_${uIdx}`, usbFrameGeo, matMetal);
    usbPort.position.set(panelW * 0.28, uy, panelZ + 0.005 * S);
    animGroup.add(usbPort);
  }
  usbFrameGeo.dispose();

  // 3. Rear Cooling Grille & Spec Nameplate (-Z)
  const ventW = panelW * 0.62;
  const ventH = L.lowerH * 0.36;
  const rearVentGeo = makeRecessedPanel(ventW, ventH, 0.020 * S, 0.012 * S, 0.010 * S, 0.005 * S, { face: '-z' });
  const rearVent = markNamedPart(makeMesh('rear_cooling_grille', rearVentGeo, matRubber));
  rearVent.position.set(0, L.footH + L.lowerH * 0.68, -L.bodyD * 0.5 - 0.003 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const slatGeo = makeRoundedBox(ventW - 0.032 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.0);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`rear_louver_${i + 1}`, slatGeo, matMetal);
    slat.position.set(0, L.footH + L.lowerH * 0.57 + i * 0.017 * S, -L.bodyD * 0.5 - 0.007 * S);
    slat.rotation.x = 0.25;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', lowerMesh, matSpecDecal, [panelW * 0.56, L.lowerH * 0.24], {
    face: '-z',
    offsetUV: [0, -L.lowerH * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Inside Top Terminal Bay: Heavy Copper Battery Posts (+ / -) & ANL Fuse Block
  const bayFloorY = L.bodyTopY - L.bayH * 0.72;
  const postGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.25, 0], [L.rPost * 1.25, 0.012 * S],
    [L.rPost * 0.90, 0.014 * S], [L.rPost * 0.78, 0.044 * S],
    [L.rPost * 0.52, 0.048 * S], [0, 0.048 * S]
  ], 14);
  const collarGeo = new THREE.CylinderGeometry(L.rPost * 1.55, L.rPost * 1.65, 0.012 * S, 14);
  const nutGeo = new THREE.CylinderGeometry(L.rPost * 1.15, L.rPost * 1.15, 0.010 * S, 6);

  for (const [tag, sx, matCollar] of [['pos', 1, matPosRed], ['neg', -1, matRubber]]) {
    const px = sx * (L.bayW * 0.28);
    const collar = makeMesh(`terminal_collar_${tag}`, collarGeo, matCollar);
    collar.position.set(px, bayFloorY + 0.006 * S, 0.012 * S);
    animGroup.add(collar);

    const post = markNamedPart(makeMesh(`battery_post_${tag}`, postGeo, matCopper));
    post.position.set(px, bayFloorY + 0.006 * S, 0.012 * S);
    animGroup.add(post);

    const nut = makeMesh(`terminal_nut_${tag}`, nutGeo, matMetal);
    nut.position.set(px, bayFloorY + 0.036 * S, 0.012 * S);
    animGroup.add(nut);
  }
  postGeo.dispose();
  collarGeo.dispose();
  nutGeo.dispose();

  // Center Fuse Block inside Terminal Bay
  const fuseBaseGeo = makeRoundedBox(0.082 * S, 0.022 * S, 0.056 * S, 0.005 * S, 1, 2.2);
  const fuseBase = markNamedPart(makeMesh('anl_fuse_block', fuseBaseGeo, matBody));
  fuseBase.position.set(0, bayFloorY + 0.011 * S, -0.014 * S);
  animGroup.add(fuseBase);
  fuseBaseGeo.dispose();

  const fuseCoverGeo = makeRoundedBox(0.072 * S, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.2);
  const fuseCover = makeMesh('anl_fuse_cover', fuseCoverGeo, matGlass, false);
  fuseCover.position.set(0, bayFloorY + 0.025 * S, -0.014 * S);
  animGroup.add(fuseCover);
  fuseCoverGeo.dispose();

  // 5. Optional Holstered Heavy-Duty Jumper Cables & Sculpted Alligator Clamps (Structure Knob)
  if (hasJumperCables) {
    const clampJawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.012 * S, 0.028 * S], [0.012 * S, 0.028 * S], [0.009 * S, -0.026 * S], [-0.009 * S, -0.026 * S]],
      0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
    ));
    const clampGripGeo = makeRoundedBox(0.026 * S, 0.052 * S, 0.022 * S, 0.006 * S, 1, 2.4);
    const pegGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.028 * S, 10);

    for (const [tag, sx, matCable] of [['pos', 1, matPosRed], ['neg', -1, matRubber]]) {
      const sideX = sx * (L.bodyW * 0.5 + 0.018 * S);
      const peg = makeMesh(`clamp_holster_peg_${tag}`, pegGeo, matMetal);
      peg.rotation.z = Math.PI * 0.5;
      peg.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.footH + L.lowerH * 0.34, 0.036 * S);
      animGroup.add(peg);

      const cablePts = [
        [sx * (L.bodyW * 0.5 - 0.008 * S), L.footH + L.lowerH * 0.50, -0.068 * S],
        [sideX + sx * 0.018 * S, L.footH + L.lowerH * 0.42, -0.088 * S],
        [sideX + sx * 0.024 * S, L.footH + L.lowerH * 0.16, -0.042 * S],
        [sideX + sx * 0.024 * S, L.footH + L.lowerH * 0.14, 0.036 * S],
        [sideX + sx * 0.010 * S, L.footH + L.lowerH * 0.24, 0.036 * S]
      ];
      const cableGeo = makeTaperedTube(cablePts, L.rCable, 18, 8, { profile: 'round' });
      const cableMesh = markNamedPart(makeMesh(`jumper_cable_${tag}`, cableGeo, matCable));
      animGroup.add(cableMesh);
      cableGeo.dispose();

      const clampGrip = markNamedPart(makeMesh(`alligator_clamp_${tag}`, clampGripGeo, matCable));
      clampGrip.position.set(sideX + sx * 0.008 * S, L.footH + L.lowerH * 0.27, 0.036 * S);
      animGroup.add(clampGrip);

      const clampJaw = makeMesh(`alligator_jaw_${tag}`, clampJawGeo, matCopper);
      clampJaw.position.set(sideX + sx * 0.008 * S, L.footH + L.lowerH * 0.37, 0.036 * S);
      animGroup.add(clampJaw);
    }
    clampJawGeo.dispose();
    clampGripGeo.dispose();
    pegGeo.dispose();
  }

  // 6. Hinged Top Protective Lid (Zeroed Rest Pose + Offset Group) & Top Carry Handle
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.016 * S, L.lidH, L.bayD + 0.016 * S, 0.014 * S, {
    segments: 2, smoothness: 2.35, taper: 0.94
  }));
  const lidMesh = markNamedPart(makeMesh('terminal_lid', lidShellGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.bayD * 0.5);
  lidOffset.add(lidMesh);
  lidShellGeo.dispose();

  // Twin Rear Hinge Knuckles
  const hingeGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.044 * S, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.bayW * 0.30), 0.004 * S, 0.002 * S);
    lidOffset.add(knuckle);
  }
  hingeGeo.dispose();

  // Front Rubber Latch Clasp
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.056 * S, 0.018 * S, 0.005 * S, 1, 2.4));
  const latch = markNamedPart(makeMesh('lid_front_latch', latchGeo, matRubber));
  latch.position.set(0, 0.006 * S, L.bayD + 0.010 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  // Molded Top Carry Handle Mounted Cleanly on Lid
  const handleH = 0.058 * S;
  const handleSpan = L.bayW * 0.34;
  const handleZ = L.bayD * 0.5;
  const postL = makeStrutBetween('top_handle_post_l', [handleSpan, L.lidH - 0.006 * S, handleZ], [handleSpan, L.lidH + handleH, handleZ], 0.013 * S, matRubber, { embed: 0.006 * S, parent: lidOffset });
  const postR = makeStrutBetween('top_handle_post_r', [-handleSpan, L.lidH - 0.006 * S, handleZ], [-handleSpan, L.lidH + handleH, handleZ], 0.013 * S, matRubber, { embed: 0.006 * S, parent: lidOffset });
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleSpan * 2.18, 0.026 * S, 0.032 * S, 0.011 * S, 2, 2.4));
  const handleBar = markNamedPart(makeMesh('top_carry_handle', handleBarGeo, matRubber));
  handleBar.position.set(0, L.lidH + handleH, handleZ);
  lidOffset.add(handleBar);
  handleBarGeo.dispose();
  void postL; void postR;

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, bayFloorY + 0.036 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + handleH + 0.013 * S, handleZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_power_bank_body',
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