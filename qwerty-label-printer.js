// Asset: qwerty_label_printer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Desktop QWERTY Thermal Label Printer with Hinged Cassette Bay, Cutter Lever & Backlit LCD
// Rig: hinge_mechanism (lid_pivot, lever_pivot) | Sockets: interior_socket, top_stack, slot_1

export const meta = {
  id: 'qwerty_label_printer',
  name: 'QWERTY Label Printer',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'office', 'label_printer', 'qwerty', 'keyboard', 'gadget', 'desktop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside thermal tape cassette bay for swapping label cartridges',
    top_stack: 'Top center of hinged cassette cover for stacking spare tape rolls or small notes',
    slot_1: 'Side tape exit chute where freshly printed label strips emerge'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_beige',
      options: ['retro_beige', 'studio_graphite', 'industrial_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.44,
      max: 0.62,
      step: 0.02
    },
    hasTapeCassette: {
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
      label: 'Classic Retro Beige',
      values: { colorway: 'retro_beige', accentColor: '', bodyWidth: 0.52, hasTapeCassette: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Graphite',
      values: { colorway: 'studio_graphite', accentColor: '', bodyWidth: 0.44, hasTapeCassette: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Industrial Heavy Open',
      values: { colorway: 'industrial_amber', accentColor: '', bodyWidth: 0.62, hasTapeCassette: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Backlit Studio',
      values: { colorway: 'studio_graphite', accentColor: '#00E5FF', bodyWidth: 0.54, hasTapeCassette: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Service Bay Open',
      values: { colorway: 'industrial_amber', accentColor: '#FF9E2C', bodyWidth: 0.58, hasTapeCassette: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'thermal_tape_cassette_pack',
    'retro_mechanical_calculator',
    'desktop_barcode_scanner',
    'modular_desk_organizer_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_beige', 'studio_graphite', 'industrial_amber'], 'retro_beige');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.44, 0.62, 0.52);
  const hasTapeCassette = options.hasTapeCassette !== undefined ? Boolean(options.hasTapeCassette) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasTapeCassette, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    retro_beige: {
      body: '#DFD6C5',
      trim: '#545B66',
      rubber: '#343942',
      key: '#F4EFE4',
      keyFunc: '#7A8390',
      accent: '#E05A3A',
      metal: '#B8C4D0',
      cassette: '#3C4654',
      tape: '#FFFDF5',
      lcdBg: '#8AA47E',
      lcdGlow: '#7CE8A8',
      led: '#2EE676'
    },
    studio_graphite: {
      body: '#434A56',
      trim: '#2B303A',
      rubber: '#1E222A',
      key: '#5A6372',
      keyFunc: '#383F4C',
      accent: '#2F88FF',
      metal: '#C0CCD8',
      cassette: '#262C36',
      tape: '#F2F6FA',
      lcdBg: '#5C8EA6',
      lcdGlow: '#00E5FF',
      led: '#00E5FF'
    },
    industrial_amber: {
      body: '#E09F2D',
      trim: '#363C46',
      rubber: '#23272F',
      key: '#454C58',
      keyFunc: '#2D323B',
      accent: '#D94336',
      metal: '#AEB9C6',
      cassette: '#2E343E',
      tape: '#FFE566',
      lcdBg: '#9AA876',
      lcdGlow: '#FFB74D',
      led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_beige;
  const activeAccent = resolveHex(accentColor, pal.accent);
  const activeLed = resolveHex(accentColor, pal.led);
  const activeLcdGlow = resolveHex(accentColor, pal.lcdGlow);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyD = 0.60 * S;
  const footH = 0.018 * S;
  const lowerH = 0.088 * S;
  const upperH = 0.068 * S;
  const bayW = bodyW * 0.88;
  const bayD = 0.22 * S;
  const bayZ = -bodyD * 0.5 + bayD * 0.5 + 0.022 * S;
  const bayBaseY = footH + lowerH - 0.008 * S;
  const lidThick = 0.022 * S;
  const lidHingeY = bayBaseY + upperH;
  const lidHingeZ = bayZ - bayD * 0.5;
  const kbW = bodyW * 0.88;
  const kbD = 0.255 * S;
  const kbZ = bodyD * 0.5 - kbD * 0.5 - 0.024 * S;
  const lcdW = bodyW * 0.64;
  const lcdH = 0.095 * S;
  const lcdD = 0.028 * S;
  const lcdZ = bayZ + bayD * 0.5 + 0.044 * S;
  const lcdY = footH + lowerH + 0.036 * S;
  const rRoller = 0.013 * S;
  const rSpool = 0.034 * S;
  const rGear = 0.016 * S;
  const rLed = 0.0065 * S;
  const rPort = 0.009 * S;

  const L = strictLayout({
    S, bodyW, bodyD, footH, lowerH, upperH, bayW, bayD, bayZ, bayBaseY,
    lidThick, lidHingeY, lidHingeZ, kbW, kbD, kbZ, lcdW, lcdH, lcdD, lcdZ, lcdY,
    rRoller, rSpool, rGear, rLed, rPort
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_printer_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_printer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.05, microTexture: true, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_printer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matKey = makeMat('mat_printer_key', 'primary_surface', {
    color: pal.key, roughness: 0.62, metalness: 0.02
  });
  const matKeyFunc = makeMat('mat_printer_key_func', 'secondary_trim', {
    color: pal.keyFunc, roughness: 0.58, metalness: 0.03
  });
  const matAccent = makeMat('mat_printer_accent', 'cloth_accent', {
    color: activeAccent, roughness: 0.42, metalness: 0.04
  });
  const matMetal = makeMat('mat_printer_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_printer_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false
  });
  const matCassette = makeMat('mat_printer_cassette', 'primary_surface', {
    color: pal.cassette, roughness: 0.38, metalness: 0.05
  });
  const matTape = makeMat('mat_printer_tape', 'primary_surface', {
    color: pal.tape, roughness: 0.32, metalness: 0.02
  });
  const matLed = makeMat('mat_printer_led', 'emissive_core', {
    color: activeLed, roughness: 0.14, metalness: 0.10,
    emissive: activeLed, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: activeLed, dayEmissiveIntensity: 0.28,
    nightEmissive: activeLed, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matLcdDecal = makeCanvasDecal('mat_printer_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.lcdBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(20,34,26,0.18)';
    ctx2d.lineWidth = 1;
    for (let x = 0; x < w; x += 16) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 0); ctx2d.lineTo(x, h); ctx2d.stroke();
    }
    for (let y = 0; y < h; y += 16) {
      ctx2d.beginPath(); ctx2d.moveTo(0, y); ctx2d.lineTo(w, y); ctx2d.stroke();
    }
    ctx2d.fillStyle = '#1B2A22';
    ctx2d.fillRect(18, 16, w - 36, 28);
    ctx2d.fillStyle = pal.lcdBg;
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('12mm  CAPS  AUTO-CUT', 28, 36, w - 130);
    ctx2d.fillText('BAT 94%', w - 108, 36, 86);
    ctx2d.strokeStyle = '#1B2A22';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, 58, w - 40, h - 82);
    ctx2d.fillStyle = '#15231C';
    ctx2d.font = 'bold 44px monospace';
    ctx2d.fillText('OPENPOLY-3D', 38, 126, w - 76);
    ctx2d.fillStyle = '#1B2A22';
    ctx2d.fillRect(w - 64, 90, 14, 42);
  }, {
    width: 512, height: 192,
    roughness: 0.28, metalness: 0.04,
    transparent: false,
    emissive: activeLcdGlow,
    emissiveIntensity: nightMode ? 0.92 : 0.14,
    dayEmissive: pal.lcdBg,
    dayEmissiveIntensity: 0.14,
    nightEmissive: activeLcdGlow,
    nightEmissiveIntensity: 0.92,
    nightUseAccent: true
  });

  const matBrandDecal = makeCanvasDecal('mat_printer_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242932';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E05A3A';
    ctx2d.fillRect(10, 14, 24, h - 28);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('P-LABEL PRO 240', 46, 42, w - 60);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.15, transparent: false });

  const matSpecDecal = makeCanvasDecal('mat_printer_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9EA8B6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MODEL: LP-QWERTY-240', 22, 42, w - 44);
    ctx2d.font = '16px monospace';
    ctx2d.fillText('DC 9V 1.6A  TAPE: 6-24mm', 22, 74, w - 44);
    ctx2d.fillText('THERMAL TRANSFER  CE FC', 22, 102, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18, transparent: false });

  const matLabelStripDecal = makeCanvasDecal('mat_printer_strip_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.tape;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#181C22';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('ASSET-01 // LAB', 18, 44, w - 36);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.02, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_beige;
    const acc = rHex(applied.accentColor, p.accent);
    const ledHex = rHex(applied.accentColor, p.led);
    const lcdGlow = rHex(applied.accentColor, p.lcdGlow);
    if (matByName.mat_printer_body) matByName.mat_printer_body.color.set(p.body);
    if (matByName.mat_printer_trim) matByName.mat_printer_trim.color.set(p.trim);
    if (matByName.mat_printer_rubber) matByName.mat_printer_rubber.color.set(p.rubber);
    if (matByName.mat_printer_key) matByName.mat_printer_key.color.set(p.key);
    if (matByName.mat_printer_key_func) matByName.mat_printer_key_func.color.set(p.keyFunc);
    if (matByName.mat_printer_accent) matByName.mat_printer_accent.color.set(acc);
    if (matByName.mat_printer_metal) matByName.mat_printer_metal.color.set(p.metal);
    if (matByName.mat_printer_cassette) matByName.mat_printer_cassette.color.set(p.cassette);
    if (matByName.mat_printer_tape) matByName.mat_printer_tape.color.set(p.tape);
    if (matByName.mat_printer_led) {
      matByName.mat_printer_led.color.set(ledHex);
      setDayEmissive(matByName.mat_printer_led, ledHex, 0.28);
      setNightEmissive(matByName.mat_printer_led, ledHex, 1.55);
    }
    if (matByName.mat_printer_lcd_decal) {
      setDayEmissive(matByName.mat_printer_lcd_decal, p.lcdBg, 0.14);
      setNightEmissive(matByName.mat_printer_lcd_decal, lcdGlow, 0.92);
    }
  });

  // 1. Primary Chassis Lower Deck & Rubber Feet
  const lowerGeo = makeRoundedBox(L.bodyW, L.lowerH, L.bodyD, 0.022 * S, 2, smoothVal, 0.96);
  const chassisLower = markNamedPart(makeMesh('printer_chassis_lower', lowerGeo, matBody));
  chassisLower.position.set(0, L.footH + L.lowerH * 0.5, 0);
  animGroup.add(chassisLower);
  lowerGeo.dispose();

  const footGeo = makeLatheProfile(
    [[0, 0], [0.026 * S, 0], [0.029 * S, L.footH * 0.5], [0.025 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]],
    12
  );
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`printer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.055 * S), 0, sz * (L.bodyD * 0.5 - 0.058 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Side rubber grip bumpers
  const bumperGeo = makeRoundedBox(0.020 * S, L.lowerH * 0.64, L.bodyD * 0.62, 0.008 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`printer_side_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
    bumper.position.set(sx * (L.bodyW * 0.5 - 0.004 * S), L.footH + L.lowerH * 0.48, 0.04 * S);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // 2. Rear Upper Housing & Hollow Tape Cassette Bay
  const bayGeo = makeRecessedPanel(L.bayW, L.upperH, L.bayD, 0.028 * S, L.upperH * 0.78, 0.010 * S, { upAxis: '+y' });
  const cassetteBay = markNamedPart(makeMesh('tape_cassette_bay', bayGeo, matTrim));
  cassetteBay.position.set(0, L.bayBaseY + L.upperH * 0.5, L.bayZ);
  animGroup.add(cassetteBay);
  bayGeo.dispose();

  // Rear battery door, vents & rating nameplate (back_34 polish)
  const rearDoorGeo = makeRecessedPanel(L.bodyW * 0.54, L.lowerH * 0.66, 0.016 * S, 0.014 * S, 0.006 * S, 0.004 * S, { upAxis: '-z' });
  const rearDoor = markNamedPart(makeMesh('rear_battery_door', rearDoorGeo, matTrim));
  rearDoor.position.set(-L.bodyW * 0.14, L.footH + L.lowerH * 0.52, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(rearDoor);
  rearDoorGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', chassisLower, matSpecDecal, [L.bodyW * 0.28, L.lowerH * 0.54], {
    face: '-z',
    offsetUV: [L.bodyW * 0.26, 0.002 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Right-side (-X) DC power & USB-C recessed port panel
  const portPanelGeo = makeRecessedPanel(0.016 * S, L.lowerH * 0.52, 0.11 * S, 0.010 * S, 0.007 * S, 0.003 * S, { upAxis: '-x' });
  const portPanel = markNamedPart(makeMesh('side_port_panel', portPanelGeo, matTrim));
  portPanel.position.set(-L.bodyW * 0.5 - 0.001 * S, L.footH + L.lowerH * 0.52, L.bayZ);
  animGroup.add(portPanel);
  portPanelGeo.dispose();

  const dcJackGeo = makeLatheProfile(
    [[0, 0], [L.rPort, 0], [L.rPort, 0.012 * S], [0, 0.012 * S]],
    10
  );
  const dcJack = makeMesh('dc_power_jack', dcJackGeo, matMetal);
  dcJack.rotation.z = Math.PI * 0.5;
  dcJack.position.set(-L.bodyW * 0.5 - 0.004 * S, L.footH + L.lowerH * 0.52, L.bayZ - 0.024 * S);
  animGroup.add(dcJack);
  dcJackGeo.dispose();

  const usbGeo = makeRoundedBox(0.010 * S, 0.010 * S, 0.024 * S, 0.003 * S, 1, 2.4);
  const usbPort = makeMesh('usb_data_port', usbGeo, matMetal);
  usbPort.position.set(-L.bodyW * 0.5 - 0.003 * S, L.footH + L.lowerH * 0.52, L.bayZ + 0.024 * S);
  animGroup.add(usbPort);
  usbGeo.dispose();

  // Left-side (+X) Tape Exit Chute & Metallic Tear Bar
  const chuteGeo = makeRecessedPanel(0.022 * S, 0.044 * S, 0.072 * S, 0.009 * S, 0.012 * S, 0.004 * S, { upAxis: '+x' });
  const exitChute = markNamedPart(makeMesh('tape_exit_chute', chuteGeo, matTrim));
  exitChute.position.set(L.bodyW * 0.5 + 0.001 * S, L.bayBaseY + L.upperH * 0.34, L.bayZ + 0.018 * S);
  animGroup.add(exitChute);
  chuteGeo.dispose();

  const tearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.030 * S, 0.008 * S, 0.002 * S, 1, 2.5));
  const tearBar = makeMesh('tape_tear_bar', tearBarGeo, matMetal);
  tearBar.position.set(L.bodyW * 0.5 + 0.008 * S, L.bayBaseY + L.upperH * 0.34, L.bayZ + 0.042 * S);
  animGroup.add(tearBar);
  tearBarGeo.dispose();

  // 3. Internal Thermal Printhead, Platen Roller & Drive Gears (Inside Hollow Bay)
  const bayFloorY = L.bayBaseY + L.upperH * 0.22;
  const printheadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.038 * S, 0.064 * S, 0.005 * S, 1, 2.6));
  const printhead = markNamedPart(makeMesh('thermal_printhead', printheadGeo, matMetal));
  printhead.position.set(L.bayW * 0.30, bayFloorY + 0.019 * S, L.bayZ + 0.016 * S);
  animGroup.add(printhead);
  printheadGeo.dispose();

  const rollerGeo = makeLatheProfile(
    [[0, 0], [L.rRoller, 0], [L.rRoller, 0.042 * S], [0, 0.042 * S]],
    12
  );
  const platenRoller = makeMesh('platen_pinch_roller', rollerGeo, matRubber);
  platenRoller.position.set(L.bayW * 0.22, bayFloorY, L.bayZ + 0.022 * S);
  animGroup.add(platenRoller);
  rollerGeo.dispose();

  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, L.rGear, L.rGear * 0.72, 0.45),
    0.012 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }
  ));
  for (const [gIdx, gx] of [[1, -L.bayW * 0.18], [2, L.bayW * 0.06]]) {
    const gear = makeMesh(`drive_spindle_gear_${gIdx}`, gearGeo, matMetal);
    gear.position.set(gx, bayFloorY + 0.006 * S, L.bayZ - 0.012 * S);
    animGroup.add(gear);
  }
  gearGeo.dispose();

  // Optional Structure Knob: Tape Cassette Cartridge + Peeking Printed Label Strip
  if (hasTapeCassette) {
    const cassW = L.bayW * 0.74;
    const cassH = L.upperH * 0.52;
    const cassD = L.bayD * 0.66;
    const cassGeo = makeRoundedBox(cassW, cassH, cassD, 0.010 * S, 1, 2.5);
    const cassette = markNamedPart(makeMesh('tape_cassette_cartridge', cassGeo, matCassette));
    cassette.position.set(-L.bayW * 0.03, bayFloorY + cassH * 0.5 + 0.004 * S, L.bayZ - 0.006 * S);
    animGroup.add(cassette);
    cassGeo.dispose();

    const spoolGeo = makeLatheProfile(
      [[0, 0], [L.rSpool, 0], [L.rSpool, cassH + 0.006 * S], [0, cassH + 0.006 * S]],
      14
    );
    const spoolSupply = makeMesh('cassette_supply_spool', spoolGeo, matTape);
    spoolSupply.position.set(-L.bayW * 0.18, bayFloorY + 0.004 * S, L.bayZ - 0.012 * S);
    animGroup.add(spoolSupply);

    const spoolRibbon = makeMesh('cassette_ribbon_spool', spoolGeo, matRubber);
    spoolRibbon.scale.set(0.76, 1, 0.76);
    spoolRibbon.position.set(L.bayW * 0.06, bayFloorY + 0.004 * S, L.bayZ - 0.012 * S);
    animGroup.add(spoolRibbon);
    spoolGeo.dispose();

    const stripW = 0.095 * S;
    const stripH = 0.024 * S;
    const stripGeo = makeRoundedBox(stripW, stripH, 0.003 * S, 0.001 * S, 1, 2.2);
    const labelStrip = markNamedPart(makeMesh('printed_label_strip', stripGeo, matTape));
    labelStrip.position.set(L.bodyW * 0.5 + stripW * 0.5 - 0.010 * S, L.bayBaseY + L.upperH * 0.34, L.bayZ + 0.018 * S);
    animGroup.add(labelStrip);
    stripGeo.dispose();

    mountSurfaceDecal('printed_label_text', labelStrip, matLabelStripDecal, [stripW * 0.90, stripH * 0.86], {
      face: '+z',
      surfaceOffset: 0.002 * S,
      parent: animGroup
    });
  }

  // 4. Angled Backlit LCD Display Console & Status LED
  const lcdGroup = makeGroup('lcd_console_group');
  lcdGroup.position.set(0, L.lcdY, L.lcdZ);
  animGroup.add(lcdGroup);

  const lcdBezelGeo = makeRecessedPanel(L.lcdW, L.lcdH, L.lcdD, 0.016 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' });
  const lcdBezel = markNamedPart(makeMesh('lcd_display_bezel', lcdBezelGeo, matTrim));
  lcdGroup.add(lcdBezel);
  lcdBezelGeo.dispose();

  const lcdScreenW = L.lcdW - 0.038 * S;
  const lcdScreenH = L.lcdH - 0.036 * S;
  mountSurfaceDecal('lcd_screen_display', lcdBezel, matLcdDecal, [lcdScreenW, lcdScreenH], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.009 * S,
    surfaceOffset: 0.002 * S,
    parent: lcdGroup
  });

  const lcdGlassGeo = makeRoundedBox(lcdScreenW + 0.006 * S, lcdScreenH + 0.006 * S, 0.003 * S, 0.0015 * S, 1, 2.4);
  const lcdGlass = makeMesh('lcd_acrylic_lens', lcdGlassGeo, matGlass, false);
  lcdGlass.position.set(0, 0, L.lcdD * 0.5 - 0.002 * S);
  lcdGroup.add(lcdGlass);
  lcdGlassGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  const statusLed = markNamedPart(makeMesh('power_status_led', ledGeo, matLed, false));
  statusLed.position.set(-L.lcdW * 0.5 - 0.026 * S, 0.012 * S, 0.004 * S);
  lcdGroup.add(statusLed);
  ledGeo.dispose();

  const brandPlateGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const brandPlate = makeMesh('brand_badge_plate', brandPlateGeo, matTrim);
  brandPlate.position.set(0, L.lcdH * 0.5 + 0.010 * S, -0.004 * S);
  lcdGroup.add(brandPlate);
  brandPlateGeo.dispose();

  mountSurfaceDecal('brand_badge_decal', brandPlate, matBrandDecal, [0.102 * S, 0.019 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: lcdGroup
  });

  lcdGroup.rotation.x = -0.34;

  // 5. Recessed QWERTY Keyboard Deck & Sculpted Tactile Keycaps
  const kbWellGeo = makeRecessedPanel(L.kbW, 0.022 * S, L.kbD, 0.014 * S, 0.009 * S, 0.005 * S, { upAxis: '+y' });
  const kbWell = markNamedPart(makeMesh('qwerty_keyboard_tray', kbWellGeo, matTrim));
  kbWell.position.set(0, L.footH + L.lowerH - 0.004 * S, L.kbZ);
  animGroup.add(kbWell);
  kbWellGeo.dispose();

  const innerKbW = L.kbW - 0.042 * S;
  const innerKbD = L.kbD - 0.036 * S;
  const keyBaseY = L.footH + L.lowerH + 0.006 * S;
  const rowCount = 5;
  const rowStepZ = innerKbD / rowCount;
  const rowStartZ = L.kbZ - innerKbD * 0.5 + rowStepZ * 0.5;

  const keyH = 0.016 * S;
  const keyStdGeo = makeRoundedBox(innerKbW / 11.4, keyH, rowStepZ * 0.72, 0.0035 * S, 1, 2.3, 0.88);
  const keyFuncGeo = makeRoundedBox(innerKbW / 7.2, keyH * 0.90, rowStepZ * 0.64, 0.0035 * S, 1, 2.3, 0.90);
  const keySpaceGeo = makeRoundedBox(innerKbW * 0.38, keyH, rowStepZ * 0.72, 0.0035 * S, 1, 2.3, 0.92);
  const keyWideGeo = makeRoundedBox(innerKbW * 0.145, keyH, rowStepZ * 0.72, 0.0035 * S, 1, 2.3, 0.90);

  // Row 0: Function strip (Power, Font, Frame, Symbol, Feed, PRINT)
  const funcCols = 6;
  const funcStepX = innerKbW / funcCols;
  for (let i = 0; i < funcCols; i++) {
    const isPrint = i === funcCols - 1;
    const isPower = i === 0;
    const kMat = isPrint ? matAccent : (isPower ? matRubber : matKeyFunc);
    const kMesh = makeMesh(`key_func_${i + 1}`, keyFuncGeo, kMat);
    kMesh.position.set(-innerKbW * 0.5 + funcStepX * (i + 0.5), keyBaseY, rowStartZ);
    animGroup.add(kMesh);
  }

  // Rows 1..3: QWERTYUIOP (10), ASDFGHJKL (9), ZXCVBNM + BKSP (8)
  const alphaRows = [
    { count: 10, offsetX: 0 },
    { count: 9, offsetX: -innerKbW * 0.015 },
    { count: 8, offsetX: -innerKbW * 0.025 }
  ];
  const alphaStepX = innerKbW / 10;
  for (let r = 0; r < alphaRows.length; r++) {
    const cfg = alphaRows[r];
    const rowW = cfg.count * alphaStepX;
    const startX = -rowW * 0.5 + alphaStepX * 0.5 + cfg.offsetX;
    const rz = rowStartZ + rowStepZ * (r + 1);
    for (let c = 0; c < cfg.count; c++) {
      const isBksp = r === 2 && c === cfg.count - 1;
      const kMesh = makeMesh(`key_r${r + 1}_${c + 1}`, keyStdGeo, isBksp ? matKeyFunc : matKey);
      kMesh.position.set(startX + c * alphaStepX, keyBaseY, rz);
      animGroup.add(kMesh);
    }
  }

  // Row 4: Shift, Caps, Spacebar, Arrow, Enter
  const botZ = rowStartZ + rowStepZ * 4;
  const botKeys = [
    { name: 'key_shift', geo: keyWideGeo, mat: matKeyFunc, x: -innerKbW * 0.41 },
    { name: 'key_caps', geo: keyStdGeo, mat: matKeyFunc, x: -innerKbW * 0.27 },
    { name: 'key_spacebar', geo: keySpaceGeo, mat: matKey, x: 0.0 },
    { name: 'key_arrow', geo: keyStdGeo, mat: matKeyFunc, x: innerKbW * 0.27 },
    { name: 'key_enter', geo: keyWideGeo, mat: matAccent, x: innerKbW * 0.41 }
  ];
  for (const bk of botKeys) {
    const kMesh = makeMesh(bk.name, bk.geo, bk.mat);
    kMesh.position.set(bk.x, keyBaseY, botZ);
    animGroup.add(kMesh);
  }
  keyStdGeo.dispose(); keyFuncGeo.dispose(); keySpaceGeo.dispose(); keyWideGeo.dispose();

  // 6. Articulated Hinged Tape Cassette Cover (lid_pivot — Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidFrameGeo = makeRecessedPanel(L.bayW + 0.012 * S, L.lidThick, L.bayD + 0.010 * S, 0.036 * S, L.lidThick * 0.56, 0.006 * S, { upAxis: '+y' });
  const lidFrame = markNamedPart(makeMesh('cassette_bay_lid', lidFrameGeo, matBody));
  lidFrame.position.set(0, L.lidThick * 0.5, L.bayD * 0.5);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const lidWinGeo = makeRoundedBox(L.bayW - 0.072 * S, 0.005 * S, L.bayD - 0.070 * S, 0.002 * S, 1, 2.4);
  const lidWindow = makeMesh('cassette_viewing_window', lidWinGeo, matGlass, false);
  lidWindow.position.set(0, L.lidThick * 0.66, L.bayD * 0.5);
  lidOffset.add(lidWindow);
  lidWinGeo.dispose();

  const hingePinGeo = makeLatheProfile(
    [[0, 0], [0.009 * S, 0], [0.009 * S, 0.056 * S], [0, 0.056 * S]],
    10
  );
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingePinGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.bayW * 0.30 + 0.028 * S, 0, 0.004 * S);
    lidOffset.add(knuckle);
  }
  hingePinGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4));
  const lidLatch = makeMesh('lid_thumb_latch', latchGeo, matTrim);
  lidLatch.position.set(0, L.lidThick * 0.45, L.bayD + 0.006 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  // 7. Articulated Manual Tape Cutter Lever (lever_pivot — Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    L.bodyW * 0.5 - 0.012 * S,
    L.bayBaseY + L.upperH * 0.72,
    L.bayZ + L.bayD * 0.32
  ], {
    role: 'cutter_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-28, 0] },
    defaultOpenRatio: 0
  }));

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.054 * S, 0.006 * S, 1, 2.5));
  const leverArm = markNamedPart(makeMesh('manual_cutter_lever', leverArmGeo, matAccent));
  leverArm.position.set(0.018 * S, 0.006 * S, 0);
  leverPivot.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = makeRoundedBox(0.016 * S, 0.026 * S, 0.042 * S, 0.005 * S, 1, 2.4);
  const leverGrip = makeMesh('cutter_lever_grip', leverGripGeo, matRubber);
  leverGrip.position.set(0.036 * S, 0.008 * S, 0);
  leverPivot.add(leverGrip);
  leverGripGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, bayFloorY + 0.024 * S, L.bayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.bayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + 0.012 * S, L.bayBaseY + L.upperH * 0.34, L.bayZ + 0.018 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_label_printer_body',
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