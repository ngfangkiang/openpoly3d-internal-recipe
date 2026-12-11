// Asset: thermal_receipt_printer | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Thermal POS receipt printer with hollow paper bay, drop-in roll, hinged lid, serrated tear bar & curling receipt

export const meta = {
  id: 'thermal_receipt_printer',
  name: 'Thermal Receipt Printer',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.18,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['retail', 'pos', 'printer', 'receipt', 'checkout', 'shop', 'thermal', 'office'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow thermal paper bay for drop-in receipt paper roll',
    top_stack: 'Top center of closed printer lid for small POS accessories or stickers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_graphite',
      options: ['matte_graphite', 'porcelain_white', 'retro_beige']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    printerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.18,
      min: 0.14,
      max: 0.24,
      step: 0.01
    },
    hasPrintedReceipt: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Matte Graphite POS Printer',
      values: {
        colorway: 'matte_graphite',
        accentColor: '',
        printerWidth: 0.18,
        hasPrintedReceipt: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Porcelain Counter Unit',
      values: {
        colorway: 'porcelain_white',
        accentColor: '',
        printerWidth: 0.14,
        hasPrintedReceipt: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Wide Retro Beige Open Bay',
      values: {
        colorway: 'retro_beige',
        accentColor: '',
        printerWidth: 0.24,
        hasPrintedReceipt: true,
        openAmount: 0.7,
        nightMode: false,
        scale: 1.35
      }
    },
    night_or_state: {
      label: 'Night Shift Illuminated POS',
      values: {
        colorway: 'matte_graphite',
        accentColor: '#00E5FF',
        printerWidth: 0.19,
        hasPrintedReceipt: true,
        openAmount: 0.5,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Service Reload Open Cover',
      values: {
        colorway: 'porcelain_white',
        accentColor: '#FF9E2C',
        printerWidth: 0.21,
        hasPrintedReceipt: false,
        openAmount: 0.8,
        nightMode: false,
        scale: 1.1
      }
    }
  },
  relatedAssets: [
    'pos_cash_drawer',
    'barcode_scanner_stand',
    'contactless_card_terminal',
    'retail_checkout_counter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_graphite', 'porcelain_white', 'retro_beige'], 'matte_graphite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const printerWidth = clamp(options.printerWidth, 0.14, 0.24, 0.18);
  const hasPrintedReceipt = options.hasPrintedReceipt !== undefined ? Boolean(options.hasPrintedReceipt) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, printerWidth, hasPrintedReceipt, openAmount, nightMode, scale: scaleVal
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
    matte_graphite: {
      body: '#343A42',
      trim: '#22262C',
      skirt: '#1B1E24',
      steel: '#B8C4D0',
      rubber: '#1E2126',
      paper: '#F7F5EE',
      core: '#9C7A52',
      ledMain: '#38E58C',
      ledStatus: '#FF9E2C',
      switchRed: '#D9434E'
    },
    porcelain_white: {
      body: '#ECEEF2',
      trim: '#4A525E',
      skirt: '#333942',
      steel: '#C4CFD9',
      rubber: '#262A30',
      paper: '#FFFDF7',
      core: '#A68358',
      ledMain: '#00C8FF',
      ledStatus: '#FF9E2C',
      switchRed: '#D9434E'
    },
    retro_beige: {
      body: '#DDD3BE',
      trim: '#7D7260',
      skirt: '#4F473B',
      steel: '#B5BCC4',
      rubber: '#2C2824',
      paper: '#FAF6E8',
      core: '#8C6842',
      ledMain: '#52D15A',
      ledStatus: '#FF8A2B',
      switchRed: '#C93B4B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_graphite;
  const ledMainHex = resolveHex(accentColor, pal.ledMain);

  const S = scaleVal;
  const bodyW = printerWidth * S;
  const bodyD = 0.215 * S;
  const footH = 0.009 * S;
  const skirtH = 0.022 * S;
  const bodyH = 0.112 * S;
  const wallThick = 0.016 * S;
  const bayDepth = bodyH * 0.76;
  const bayInnerW = bodyW - wallThick * 2;
  const bayInnerD = bodyD - wallThick * 2;
  const lidH = 0.032 * S;
  const lidArchH = 0.016 * S;
  const lidD = bodyD * 0.90;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = -bodyD * 0.48;
  const rRoll = Math.min(bayInnerD * 0.34, bayDepth * 0.44);
  const rCore = rRoll * 0.28;
  const rPlaten = 0.009 * S;
  const rHinge = 0.0075 * S;
  const rLed = 0.0042 * S;
  const smoothVal = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S,
    bodyW,
    bodyD,
    footH,
    skirtH,
    bodyH,
    wallThick,
    bayDepth,
    bayInnerW,
    bayInnerD,
    lidH,
    lidArchH,
    lidD,
    lidHingeY,
    lidHingeZ,
    rRoll,
    rCore,
    rPlaten,
    rHinge,
    rLed,
    smoothVal,
    hasPrintedReceipt
  });

  const matBody = makeMat('mat_printer_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.04,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_printer_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.56,
    metalness: 0.06
  });
  const matSkirt = makeMat('mat_printer_skirt', 'secondary_trim', {
    color: pal.skirt,
    roughness: 0.64,
    metalness: 0.05
  });
  const matRubber = makeMat('mat_printer_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_printer_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_receipt_paper', 'cloth_accent', {
    color: pal.paper,
    roughness: 0.82,
    metalness: 0.0
  });
  const matCore = makeMat('mat_roll_core', 'wood_natural', {
    color: pal.core,
    roughness: 0.80,
    metalness: 0.0
  });
  const matSwitch = makeMat('mat_power_switch', 'cloth_accent', {
    color: pal.switchRed,
    roughness: 0.38,
    metalness: 0.04
  });
  const matLedMain = makeMat('mat_led_power', 'emissive_core', {
    color: ledMainHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: ledMainHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledMainHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: ledMainHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedStatus = makeMat('mat_led_status', 'emissive_core', {
    color: pal.ledStatus,
    roughness: 0.14,
    metalness: 0.10,
    emissive: pal.ledStatus,
    emissiveIntensity: nightMode ? 1.15 : 0.12,
    dayEmissive: pal.ledStatus,
    dayEmissiveIntensity: 0.12,
    nightEmissive: pal.ledStatus,
    nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_graphite;
    const lHex = rHex(applied.accentColor, p.ledMain);
    if (matByName.mat_printer_body) matByName.mat_printer_body.color.set(p.body);
    if (matByName.mat_printer_trim) matByName.mat_printer_trim.color.set(p.trim);
    if (matByName.mat_printer_skirt) matByName.mat_printer_skirt.color.set(p.skirt);
    if (matByName.mat_printer_steel) matByName.mat_printer_steel.color.set(p.steel);
    if (matByName.mat_printer_rubber) matByName.mat_printer_rubber.color.set(p.rubber);
    if (matByName.mat_receipt_paper) matByName.mat_receipt_paper.color.set(p.paper);
    if (matByName.mat_roll_core) matByName.mat_roll_core.color.set(p.core);
    if (matByName.mat_power_switch) matByName.mat_power_switch.color.set(p.switchRed);
    if (matByName.mat_led_power) {
      matByName.mat_led_power.color.set(lHex);
      setDayEmissive(matByName.mat_led_power, lHex, 0.28);
      setNightEmissive(matByName.mat_led_power, lHex, 1.45);
    }
    if (matByName.mat_led_status) {
      matByName.mat_led_status.color.set(p.ledStatus);
      setDayEmissive(matByName.mat_led_status, p.ledStatus, 0.12);
      setNightEmissive(matByName.mat_led_status, p.ledStatus, 1.15);
    }
  });

  // 1. Rubber Anti-Slip Feet (4x)
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.015 * S, L.footH * 0.4],
    [0.013 * S, L.footH + 0.004 * S],
    [0, L.footH + 0.004 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`printer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.026 * S), 0, sz * (L.bodyD * 0.5 - 0.028 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Lower Plinth Skirt & Main Hollow Chassis Bay
  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW - 0.008 * S, L.skirtH, L.bodyD - 0.008 * S, 0.006 * S, 2, L.smoothVal
  ));
  const skirtMesh = markNamedPart(makeMesh('printer_base_skirt', skirtGeo, matSkirt));
  skirtMesh.position.set(0, L.footH + L.skirtH * 0.5, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const bodyGeo = makeRecessedPanel(
    L.bodyW, L.bodyH, L.bodyD, L.wallThick, L.bayDepth, 0.009 * S, { upAxis: '+y' }
  );
  const bodyMesh = markNamedPart(makeMesh('printer_chassis', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Side Sculpted Grip Ribs (+X / -X)
  const sideStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.010 * S, L.bodyD * 0.68, 0.0025 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (const [ri, ry] of [0, 1].entries()) {
      const rib = makeMesh(`side_grip_rib_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, sideStripGeo, matTrim);
      rib.position.set(sx * (L.bodyW * 0.5 + 0.0015 * S), L.footH + 0.036 * S + ry * 0.020 * S, -0.006 * S);
      animGroup.add(rib);
    }
  }
  sideStripGeo.dispose();

  // 3. Interior Paper Bay Mechanics (Cradle Guides, Paper Roll, Core, Platen & Print Head)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, L.bayDepth * 0.45, L.bayInnerD * 0.72, 0.002 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`bay_cradle_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matTrim);
    rail.position.set(sx * (L.bayInnerW * 0.5 - 0.004 * S), L.footH + L.bodyH - L.bayDepth + L.bayDepth * 0.24, -0.008 * S);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const rollW = L.bayInnerW - 0.014 * S;
  const rollGeo = makeLatheProfile([
    [0, -rollW * 0.5],
    [L.rRoll * 0.96, -rollW * 0.5],
    [L.rRoll, -rollW * 0.46],
    [L.rRoll, rollW * 0.46],
    [L.rRoll * 0.96, rollW * 0.5],
    [0, rollW * 0.5]
  ], 20);
  const paperRoll = markNamedPart(makeMesh('thermal_paper_roll', rollGeo, matPaper));
  paperRoll.rotation.z = Math.PI * 0.5;
  paperRoll.position.set(0, L.footH + L.bodyH - L.bayDepth + L.rRoll + 0.004 * S, -0.012 * S);
  animGroup.add(paperRoll);
  rollGeo.dispose();

  const coreGeo = makeLatheProfile([
    [0, -(rollW + 0.004 * S) * 0.5],
    [L.rCore, -(rollW + 0.004 * S) * 0.5],
    [L.rCore, (rollW + 0.004 * S) * 0.5],
    [0, (rollW + 0.004 * S) * 0.5]
  ], 14);
  const paperCore = makeMesh('thermal_roll_core', coreGeo, matCore);
  paperCore.rotation.z = Math.PI * 0.5;
  paperCore.position.copy(paperRoll.position);
  animGroup.add(paperCore);
  coreGeo.dispose();

  const platenW = L.bayInnerW - 0.008 * S;
  const platenGeo = makeLatheProfile([
    [0, -platenW * 0.5],
    [L.rPlaten, -platenW * 0.5],
    [L.rPlaten, platenW * 0.5],
    [0, platenW * 0.5]
  ], 14);
  const platenMesh = markNamedPart(makeMesh('platen_roller', platenGeo, matRubber));
  platenMesh.rotation.z = Math.PI * 0.5;
  platenMesh.position.set(0, L.lidHingeY - 0.012 * S, L.bodyD * 0.5 - L.wallThick - 0.014 * S);
  animGroup.add(platenMesh);
  platenGeo.dispose();

  const printHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(platenW, 0.010 * S, 0.014 * S, 0.002 * S, 1, 2.4));
  const printHead = makeMesh('thermal_print_head', printHeadGeo, matSteel);
  printHead.position.set(0, L.lidHingeY - 0.006 * S, L.bodyD * 0.5 - L.wallThick * 0.65);
  animGroup.add(printHead);
  printHeadGeo.dispose();

  // 4. Front Control Panel Bezel, Feed Button, Lid Latch & Status LEDs (+Z Face)
  const frontBezelW = L.bodyW * 0.84;
  const frontBezelH = 0.036 * S;
  const frontBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(frontBezelW, frontBezelH, 0.012 * S, 0.004 * S, 2, 2.5));
  const frontBezel = markNamedPart(makeMesh('front_control_bezel', frontBezelGeo, matTrim));
  frontBezel.position.set(0, L.footH + L.bodyH - 0.028 * S, L.bodyD * 0.5 + 0.002 * S);
  animGroup.add(frontBezel);
  frontBezelGeo.dispose();

  const feedBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.010 * S, 0.004 * S, 2, 2.4));
  const feedBtn = markNamedPart(makeMesh('btn_paper_feed', feedBtnGeo, matSteel));
  feedBtn.position.set(frontBezelW * 0.30, frontBezel.position.y, L.bodyD * 0.5 + 0.008 * S);
  animGroup.add(feedBtn);
  feedBtnGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const latchBtn = markNamedPart(makeMesh('lever_lid_release', latchGeo, matSteel));
  latchBtn.position.set(-L.bodyW * 0.5 - 0.002 * S, L.lidHingeY - 0.022 * S, L.bodyD * 0.5 - 0.030 * S);
  animGroup.add(latchBtn);
  latchGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  const ledSpecs = [
    ['led_power_indicator', -frontBezelW * 0.34, matLedMain],
    ['led_paper_indicator', -frontBezelW * 0.22, matLedStatus],
    ['led_error_indicator', -frontBezelW * 0.10, matLedStatus]
  ];
  for (const [ledName, lx, lMat] of ledSpecs) {
    const led = markNamedPart(makeMesh(ledName, ledGeo, lMat, false));
    led.position.set(lx, frontBezel.position.y, L.bodyD * 0.5 + 0.0085 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_printer_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(20, 24, 30, 0.85)';
    ctx2d.fillRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#9BA8B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POS-80 THERMAL', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 64, roughness: 0.35, metalness: 0.20 });
  mountSurfaceDecal('front_brand_badge', bodyMesh, matBrandDecal, [L.bodyW * 0.58, 0.024 * S], {
    face: '+z',
    offsetUV: [0, -0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rear I/O Service Panel, Ports, Rocker Switch & Louvers (-Z Face for Back 3/4 Polish)
  const rearBayW = L.bodyW * 0.78;
  const rearBayH = 0.044 * S;
  const rearBayGeo = makeRecessedPanel(rearBayW, rearBayH, 0.014 * S, 0.007 * S, 0.009 * S, 0.0025 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_io_bay', rearBayGeo, matSkirt));
  rearBay.position.set(0, L.footH + 0.038 * S, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const dcPortGeo = makeLatheProfile([
    [0, -0.006 * S],
    [0.0065 * S, -0.006 * S],
    [0.0065 * S, 0.004 * S],
    [0, 0.004 * S]
  ], 12);
  const dcPort = makeMesh('port_dc_power', dcPortGeo, matSteel);
  dcPort.rotation.x = Math.PI * 0.5;
  dcPort.position.set(-rearBayW * 0.30, rearBay.position.y, -L.bodyD * 0.5 - 0.005 * S);
  animGroup.add(dcPort);
  dcPortGeo.dispose();

  const usbPortGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.013 * S, 0.012 * S, 0.008 * S, 0.002 * S, 1, 2.4));
  const usbPort = makeMesh('port_usb_b', usbPortGeo, matSteel);
  usbPort.position.set(-rearBayW * 0.08, rearBay.position.y, -L.bodyD * 0.5 - 0.005 * S);
  animGroup.add(usbPort);
  usbPortGeo.dispose();

  const rjPortGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.014 * S, 0.008 * S, 0.002 * S, 1, 2.4));
  const rjPort = makeMesh('port_rj11_drawer', rjPortGeo, matTrim);
  rjPort.position.set(rearBayW * 0.14, rearBay.position.y, -L.bodyD * 0.5 - 0.005 * S);
  animGroup.add(rjPort);
  rjPortGeo.dispose();

  const rockerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.020 * S, 0.010 * S, 0.0025 * S, 1, 2.4));
  const rockerSwitch = markNamedPart(makeMesh('rear_power_switch', rockerGeo, matSwitch));
  rockerSwitch.position.set(rearBayW * 0.34, rearBay.position.y, -L.bodyD * 0.5 - 0.006 * S);
  rockerSwitch.rotation.x = 0.22;
  animGroup.add(rockerSwitch);
  rockerGeo.dispose();

  const ventGeo = makeRoundedBox(L.bodyW * 0.62, 0.005 * S, 0.006 * S, 0.0015 * S, 1, 2.4);
  for (let vi = 0; vi < 3; vi++) {
    const vent = makeMesh(`rear_vent_slat_${vi + 1}`, ventGeo, matTrim);
    vent.position.set(0, L.footH + 0.072 * S + vi * 0.010 * S, -L.bodyD * 0.5 - 0.001 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  // Rear Hinge Knuckles bridging Chassis to Lid
  const hingeGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rHinge, -0.014 * S],
    [L.rHinge, 0.014 * S],
    [0, 0.014 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`rear_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matSteel);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.bodyW * 0.32), L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  // 6. Hinged Top Cover (Zeroed Rest Pose + Hollow Vaulted Lid + Serrated Tear Bar)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.bodyW, L.bodyW * 0.94, L.lidH, L.lidD, L.lidD * 0.92, L.lidArchH,
    { hollow: true, wallThickness: 0.012 * S }
  );
  const lidMesh = markNamedPart(makeMesh('printer_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top Decorative Recessed Accent Band (Top-Down Visual Polish)
  const topTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW * 0.82, 0.008 * S, L.lidD * 0.52, 0.003 * S, 2, 2.4
  ));
  const topTrim = makeMesh('lid_top_trim_plate', topTrimGeo, matTrim);
  topTrim.position.set(0, L.lidH + L.lidArchH * 0.72, L.lidD * 0.48);
  lidOffset.add(topTrim);
  topTrimGeo.dispose();

  // Front Paper Exit Lip & Brushed Steel Serrated Tear Bar
  const exitLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bayInnerW + 0.006 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.4
  ));
  const exitLip = markNamedPart(makeMesh('paper_exit_lip', exitLipGeo, matTrim));
  exitLip.position.set(0, L.lidH * 0.42, L.lidD + 0.003 * S);
  lidOffset.add(exitLip);
  exitLipGeo.dispose();

  const tearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bayInnerW - 0.004 * S, 0.0045 * S, 0.010 * S, 0.0012 * S, 1, 2.6
  ));
  const tearBar = markNamedPart(makeMesh('serrated_tear_bar', tearBarGeo, matSteel));
  tearBar.position.set(0, L.lidH * 0.48 + 0.004 * S, L.lidD + 0.009 * S);
  lidOffset.add(tearBar);
  tearBarGeo.dispose();

  // 7. Curling Printed Thermal Receipt (Structure Knob: hasPrintedReceipt)
  if (L.hasPrintedReceipt) {
    const receiptW = L.bayInnerW * 0.74;
    const receiptH = 0.145 * S;
    const receiptGeo = makeSubdividedSheet(receiptW, receiptH, 0.0022 * S, {
      segX: 6,
      segY: 14,
      topWidthRatio: 1.0,
      bottomWidthRatio: 1.0,
      curveZ: 0.042 * S,
      slopeZ: 0.036 * S,
      centered: false
    });
    const receiptMesh = markNamedPart(makeMesh('printed_receipt_sheet', receiptGeo, matPaper));
    receiptMesh.position.set(0, L.lidHingeY - 0.004 * S, L.bodyD * 0.5 - L.wallThick - 0.006 * S);
    animGroup.add(receiptMesh);
    receiptGeo.dispose();

    const matReceiptDecal = makeCanvasDecal('mat_receipt_text_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FAF8F2';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#22262C';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('METRO MARKET', w * 0.5, 42, w - 32);
      ctx2d.font = '18px monospace';
      ctx2d.fillText('--------------------------------', w * 0.5, 72, w - 24);
      ctx2d.textAlign = 'left';
      ctx2d.fillText('1x ESPRESSO      8.50', 22, 114, w - 44);
      ctx2d.fillText('2x CROISSANT    11.00', 22, 152, w - 44);
      ctx2d.fillText('1x OAT MILK      5.00', 22, 190, w - 44);
      ctx2d.textAlign = 'center';
      ctx2d.fillText('--------------------------------', w * 0.5, 228, w - 24);
      ctx2d.font = 'bold 24px monospace';
      ctx2d.fillText('TOTAL       24.50', w * 0.5, 268, w - 32);
      ctx2d.font = '16px monospace';
      ctx2d.fillText('THANK YOU FOR SHOPPING', w * 0.5, 314, w - 32);
      // Barcode bars
      const barY = 344;
      const barH = 92;
      for (let bx = 36; bx < w - 36; bx += 9) {
        const bw = ((bx * 7) % 5 === 0) ? 5 : 2;
        ctx2d.fillRect(bx, barY, bw, barH);
      }
      ctx2d.font = '15px monospace';
      ctx2d.fillText('0 84920 11942 7', w * 0.5, 464, w - 36);
    }, { width: 256, height: 512, roughness: 0.84, metalness: 0.0, transparent: false });

    mountSurfaceDecal('receipt_print_decal', receiptMesh, matReceiptDecal, [receiptW * 0.90, receiptH * 0.86], {
      face: '+z',
      surfaceOffset: 0.0025 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 8. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.bodyH * 0.55, -0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.004 * S, L.lidD * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_printer_body',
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